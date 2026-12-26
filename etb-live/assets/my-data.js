/* My Data (December 2026): students keep their own progress.

   Progress lives only in the student's browser. This panel, on the Mastery Tracker page, lets them
     Export  download one file with their progress, a readable summary, the practice log, and a seal
     Combine bring in one or more files (from another device, or a backup), merging chapter by chapter
     Delete  clear this book's progress from this browser
   Nothing is sent anywhere. Students turn files in through Canvas.

   Shared by both textbooks: mydata/ is the one place to edit it, identical in both repositories and
   changed in matching pull requests. The builds copy it into the published assets folder, and the
   Mastery Tracker page (frontmatter/frontmatter.py) loads it with data-book and data-title.

   The seal is a SHA-256 of the file's contents (with a fixed salt), so a file edited by hand shows as
   edited on the check page. Someone who reads this code could rebuild a seal; it only has to cost more
   than doing the practice. Importing an edited file marks this browser's progress ("includes an edited
   import") until Delete, so editing, importing, and re-exporting can't wash a file clean.

   Merging: for each chapter, whichever side (this device or the file) has the more recent activity
   wins that chapter whole. Activity is the latest practice-log entry for the chapter or the time the
   chapter's summary was saved. The practice logs are combined. Nothing changes until the student
   reviews the list and selects Apply. Legendary medals and unlocks are the exception: they're permanent,
   so any side that has one keeps it. */
(() => {
  'use strict';
  const script = document.currentScript;
  const panel = document.getElementById('my-data');
  if (!script || !panel) return;

  const book = script.dataset.book || 'book';
  const bookTitle = script.dataset.title || 'this book';
  const FORMAT = 'pacini-textbook-progress';
  const VERSION = 1;
  const SALT = 'pacini-textbooks|my-data-seal|v1';
  const NAME_KEY = 'etb-mydata-name'; // remembered on this device; goes into exports, not imported
  /* A random ID for this browser, made once and kept even through Delete, plus every device whose
     file has been combined in. Exports carry both, so the check page can see when two students'
     files include work from the same device (a friend's file turned in or combined). */
  const DEVICE_KEY = 'etb-mydata-device';
  const DEVICES_KEY = `etb-mydata-devices:${book}`;
  const LOG_KEY = `etb:log:${book}:v1`;
  const TAINT_KEY = `etb:edited-import:${book}`;
  const LOG_LIMIT = 6000;
  const LOG_FIELDS = ['time', 'chapter', 'concept', 'tier', 'question', 'right', 'firstTry', 'kind'];
  // Which saved items are progress. Reader settings, audio positions, and open/closed panels stay per device.
  const INCLUDE = ['etb:', 'textbook-reader-progress:', 'pp:', 'joy-of-'];
  const EXCLUDE = new Set(['pp:session']);

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = script.src.replace(/my-data\.js(\?.*)?$/, 'my-data.css');
  document.head.append(link);

  /* ---------- reading and grouping what's saved ---------- */

  const isData = key => !EXCLUDE.has(key) && key !== LOG_KEY && key !== TAINT_KEY && INCLUDE.some(p => key.startsWith(p));

  // Which chapter a saved item belongs to, or "book" for book-wide items (like the reading menu).
  function groupOf(key) {
    let match = key.match(/^etb:[a-z-]+:[^:]+:(\d+)(?::|$)/);
    if (match) return String(Number(match[1]));
    match = key.match(/^textbook-reader-progress:[^:]+:(\d+)$/);
    if (match) return String(Number(match[1]));
    match = key.match(/^pp:[^:]*?ch(?:apter)?-?0*(\d+)(?![0-9])/i);
    if (match) return String(Number(match[1]));
    return 'book';
  }

  function readLocal() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && isData(key)) data[key] = localStorage.getItem(key);
      }
    } catch { /* storage blocked */ }
    return data;
  }

  function parse(text) { try { return JSON.parse(text); } catch { return null; } }

  function readLog() {
    const saved = parse(localStorage.getItem(LOG_KEY));
    return saved?.v === 1 && Array.isArray(saved.entries) ? saved.entries : [];
  }

  function readTaint() { return parse(localStorage.getItem(TAINT_KEY)); }

  function deviceId() {
    let id = null;
    try { id = localStorage.getItem(DEVICE_KEY); } catch { /* storage blocked */ }
    if (!/^[a-f0-9]{16}$/.test(id || '')) {
      id = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('');
      try { localStorage.setItem(DEVICE_KEY, id); } catch { /* storage blocked */ }
    }
    return id;
  }
  function knownDevices() {
    const saved = parse(localStorage.getItem(DEVICES_KEY));
    return [...new Set([deviceId(), ...(Array.isArray(saved) ? saved : [])])].filter(d => /^[a-f0-9]{16}$/.test(d));
  }

  // Chapters as the Mastery Tracker lists them: number and title.
  const chapters = [...document.querySelectorAll('.tk-table tbody tr')]
    .map(row => ({n: String(Number(row.dataset.ch)), title: row.dataset.title || ''}));
  const titleOf = n => chapters.find(c => c.n === n)?.title || '';

  // The most recent activity for a group: its latest log entry or the time its summary was saved.
  function groupTime(data, log, group) {
    let latest = 0;
    for (const entry of log) {
      if (entry[7] === 'i') continue;
      if (group === 'book' || String(entry[1]) === group) latest = Math.max(latest, Number(entry[0]) || 0);
    }
    for (const [key, value] of Object.entries(data)) {
      if (!key.startsWith(`etb:summary:${book}:`)) continue;
      if (group !== 'book' && groupOf(key) !== group) continue;
      const updated = Date.parse(parse(value)?.updated || '');
      if (updated) latest = Math.max(latest, updated);
    }
    return latest;
  }

  /* ---------- the seal ---------- */

  function canonical(value) {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
    if (value && typeof value === 'object') {
      return '{' + Object.keys(value).sort().filter(k => value[k] !== undefined)
        .map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
    }
    return JSON.stringify(value === undefined ? null : value);
  }

  async function sealOf(file) {
    const {seal, ...rest} = file;
    const bytes = new TextEncoder().encode(SALT + canonical(rest));
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  }

  async function sealIntact(file) {
    try { return typeof file.seal === 'string' && file.seal === await sealOf(file); } catch { return false; }
  }

  /* ---------- export ---------- */

  function summaryFrom(data, allLog) {
    const log = allLog.filter(entry => entry[7] !== 'i');
    let paninis = 0, complete = 0, mastered = 0, practiceSum = 0, readSum = 0;
    const list = chapters.map(({n, title}) => {
      const sum = parse(data[`etb:summary:${book}:${n}`]);
      const marked = parse(data[`etb:chapter-read:${book}:${n}`]) === true;
      const r = sum?.reading;
      const read = marked || Boolean(r && r.total > 0 && r.done >= r.total);
      const readShare = read ? 1 : (r?.share || 0);
      const p = sum?.practice;
      const practiceShare = p?.share || 0;
      const entries = log.filter(entry => String(entry[1]) === n);
      const last = groupTime(data, log, n);
      paninis += p?.paninis || 0;
      if (p?.done) complete += 1;
      if (p?.mastered) mastered += 1;
      practiceSum += practiceShare;
      readSum += readShare;
      const chapter = {
        chapter: Number(n), title,
        reading: {percent: Math.round(100 * readShare), sectionsRead: r?.done || 0, sections: r?.total || 0, markedRead: marked},
        practice: {percent: Math.floor(100 * practiceShare), status: p?.label || (p ? '' : 'Not started'),
          homeworkComplete: Boolean(p?.done), mastered: Boolean(p?.mastered)},
        answersLogged: entries.length,
        firstTryRight: entries.filter(entry => entry[5] === 1 && entry[6] === 1).length,
        lastActivity: last ? new Date(last).toISOString() : null
      };
      if (Array.isArray(p?.concepts)) chapter.concepts = p.concepts.map(c => ({number: c.n, name: c.name, level: c.level}));
      if (parse(data[`etb:legendary:${book}:${n}`])?.earned) chapter.legendary = true;
      if (p?.paninis) chapter.miniPaninis = p.paninis;
      return chapter;
    });
    const count = chapters.length || 1;
    return {
      practicePercent: Math.round(100 * practiceSum / count),
      readingPercent: Math.round(100 * readSum / count),
      chaptersHomeworkComplete: complete,
      chaptersMastered: mastered,
      miniPaninis: paninis,
      answersLogged: log.length,
      chapters: list
    };
  }

  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function fileName(name) {
    const short = {learning: 'Learning', econ: 'Econ'}[book] || bookTitle;
    const clean = String(name || '').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    return `${short} progress${clean ? ' - ' + clean : ''} ${today()}.json`;
  }

  async function buildExport() {
    const data = readLocal();
    const log = readLog();
    const name = (localStorage.getItem(NAME_KEY) || '').trim().slice(0, 80);
    const file = {
      format: FORMAT,
      version: VERSION,
      book,
      bookTitle,
      site: location.origin,
      name: name || null,
      exportedAt: new Date().toISOString(),
      device: deviceId(),
      devices: knownDevices(),
      readMe: `This file holds your progress in ${bookTitle}. To load it on another device or browser, open the book's Mastery Tracker, go to My Data, and choose Combine progress from a file. If this file is edited by hand, its seal breaks and it shows as edited.`,
      includesEditedImport: readTaint() || null,
      summary: summaryFrom(data, log),
      log: {fields: LOG_FIELDS, entries: log},
      data
    };
    file.seal = await sealOf(file);
    return file;
  }

  async function doExport() {
    try {
      const file = await buildExport();
      const blob = new Blob([JSON.stringify(file, null, 1)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName(file.name);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      say(`Downloaded “${a.download}”. Keep it somewhere you can find it, or upload it to Canvas if an assignment asks for it.`);
    } catch (error) {
      console.error(error);
      say('That didn’t work. Try again, or use the Report a Problem button.', true);
    }
  }

  /* ---------- import ---------- */

  function sameEntries(a, b) {
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every(k => b[k] === a[k]);
  }

  function pick(data, group) {
    const out = {};
    for (const [key, value] of Object.entries(data)) if (groupOf(key) === group) out[key] = value;
    return out;
  }

  /* Legendary medals (etb:legendary:<book>:<chapter>) and unit unlocks (etb:legendary-units:<book>) are never
     taken back, so whatever `from` has is added to `to`, and the earliest date stays. */
  function keepLegendary(to, from) {
    for (const [key, value] of Object.entries(from)) {
      const theirs = parse(value), mine = parse(to[key] ?? 'null');
      if (key.startsWith(`etb:legendary:${book}:`)) {
        if (theirs?.earned && !(mine?.earned <= theirs.earned)) to[key] = value;
      } else if (key === `etb:legendary-units:${book}` && theirs?.open) {
        to[key] = JSON.stringify({v: 1, open: {...theirs.open, ...mine?.open}});
      } else if (key === `etb:purple:${book}` && theirs) {
        // Purple panini stay found, too.
        const both = name => ({...theirs[name], ...mine?.[name]});
        to[key] = JSON.stringify({...theirs, ...mine, found: both('found'), extra: both('extra'), memo: both('memo')});
      }
    }
    return to;
  }

  function mergeLogs(a, b) {
    const seen = new Set();
    const merged = [];
    for (const entry of [...a, ...b]) {
      if (!Array.isArray(entry)) continue;
      const id = JSON.stringify(entry);
      if (seen.has(id)) continue;
      seen.add(id);
      merged.push(entry);
    }
    merged.sort((x, y) => (Number(x[0]) || 0) - (Number(y[0]) || 0));
    return merged.slice(-LOG_LIMIT);
  }

  // Several files become one: for each chapter, the file with the most recent work for it wins.
  function combineFiles(files) {
    const sources = files.map(file => {
      const data = {};
      for (const [key, value] of Object.entries(file.data || {})) {
        if (typeof value === 'string' && isData(key)) data[key] = value;
      }
      const devices = [file.device, ...(Array.isArray(file.devices) ? file.devices : [])].filter(d => /^[a-f0-9]{16}$/.test(d || ''));
      return {data, log: Array.isArray(file.log?.entries) ? file.log.entries : [], name: file.name || null, exportedAt: file.exportedAt || null,
        device: /^[a-f0-9]{16}$/.test(file.device || '') ? file.device : null, devices};
    }).sort((a, b) => (Date.parse(a.exportedAt) || 0) - (Date.parse(b.exportedAt) || 0));
    const data = {};
    const groups = new Set(sources.flatMap(source => Object.keys(source.data).map(groupOf)));
    for (const group of groups) {
      let best = null, bestTime = -1;
      for (const source of sources) {
        const part = pick(source.data, group);
        if (!Object.keys(part).length) continue;
        const time = groupTime(source.data, source.log, group);
        if (time >= bestTime) { best = part; bestTime = time; }
      }
      Object.assign(data, best);
    }
    for (const source of sources) keepLegendary(data, source.data);
    const log = sources.reduce((all, source) => mergeLogs(all, source.log), []);
    return {data, log, sources: sources.map(({name, exportedAt, device, devices}) => ({name, exportedAt, device, devices}))};
  }

  function planImport(combined) {
    const local = readLocal();
    const localLog = readLog();
    const fileData = combined.data;
    const fileLog = combined.log;
    const many = combined.sources.length > 1;
    const groups = new Set([...Object.keys(local), ...Object.keys(fileData)].map(groupOf));
    const order = [...chapters.map(c => c.n).filter(n => groups.has(n)),
      ...[...groups].filter(g => g !== 'book' && !chapters.some(c => c.n === g)).sort((a, b) => a - b),
      ...(groups.has('book') ? ['book'] : [])];
    const rows = order.map(group => {
      const mine = pick(local, group);
      const theirs = pick(fileData, group);
      const label = group === 'book' ? 'Book-wide (reading menu and other)' : `Chapter ${group}${titleOf(group) ? ' · ' + titleOf(group) : ''}`;
      if (sameEntries(mine, theirs)) return {group, label, action: 'same'};
      if (!Object.keys(theirs).length) return {group, label, action: 'keep', why: many ? 'not in your files' : 'not in the file'};
      if (!Object.keys(mine).length) return {group, label, action: 'add', theirs};
      const tMine = groupTime(local, localLog, group);
      const tTheirs = groupTime(fileData, fileLog, group);
      if (tTheirs > tMine) return {group, label, action: 'update', mine, theirs, tMine, tTheirs};
      return {group, label, action: 'keep', why: tMine ? 'this device is newer' : 'no dates to compare, so this device’s copy stays', tMine, tTheirs};
    });
    const mergedLog = mergeLogs(localLog, fileLog);
    const newLogEntries = mergedLog.filter(entry => entry[7] !== 'i').length - localLog.filter(entry => entry[7] !== 'i').length;
    return {rows, mergedLog, newLogEntries, sources: combined.sources, many, fileData, local};
  }

  function applyImport(plan, edited) {
    const legendary = keepLegendary(keepLegendary({}, plan.local), plan.fileData);
    for (const row of plan.rows) {
      if (row.action !== 'add' && row.action !== 'update') continue;
      for (const key of Object.keys(row.mine || {})) if (!(key in row.theirs)) localStorage.removeItem(key);
      for (const [key, value] of Object.entries(row.theirs)) localStorage.setItem(key, value);
    }
    for (const [key, value] of Object.entries(legendary)) localStorage.setItem(key, value);
    /* A line in the log for each file combined (kind "i", chapter -1), so the instructor check page can
       tell older-dated answers that arrived from another device from backdated ones. */
    const now = Date.now();
    const marks = plan.sources.map(source => [now, -1, 0, 0,
      `combined file exported ${source.exportedAt || 'at an unknown time'} from device ${source.device || 'unknown'}`, 0, 0, 'i']);
    const devices = new Set(knownDevices());
    for (const source of plan.sources) for (const d of source.devices) devices.add(d);
    localStorage.setItem(DEVICES_KEY, JSON.stringify([...devices]));
    localStorage.setItem(LOG_KEY, JSON.stringify({v: 1, fields: LOG_FIELDS, entries: mergeLogs(plan.mergedLog, marks)}));
    if (edited && !readTaint()) {
      localStorage.setItem(TAINT_KEY, JSON.stringify({since: new Date().toISOString(), reason: edited}));
    }
  }

  const when = (time, seconds = false) => time ? new Date(time).toLocaleString([], {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', ...(seconds ? {second: '2-digit'} : {})}) : '';
  // Two times for comparison, with seconds when the minutes match.
  const pair = (a, b) => when(a) === when(b) ? [when(a, true), when(b, true)] : [when(a), when(b)];

  async function startImport(fileInput) {
    const chosen = [...(fileInput.files || [])];
    fileInput.value = '';
    if (!chosen.length) return;
    say('');
    work.replaceChildren();
    const files = [], problems = [], edited = [];
    for (const item of chosen) {
      let file;
      try { file = JSON.parse(await item.text()); } catch { file = null; }
      if (!file || file.format !== FORMAT) { problems.push(`“${item.name}” isn’t a progress file from My Data.`); continue; }
      if (file.book !== book) { problems.push(`“${item.name}” is from ${file.bookTitle || 'another book'}. Open that book’s Mastery Tracker to combine it.`); continue; }
      if (Number(file.version) > VERSION) { problems.push(`“${item.name}” was made by a newer version of the book. Reload this page and try again.`); continue; }
      if (!(await sealIntact(file))) edited.push(`“${item.name}” was edited after it was exported (its seal is broken).`);
      else if (file.includesEditedImport) edited.push(`“${item.name}” already includes an edited import.`);
      files.push(file);
    }
    if (!files.length) { say(problems.join(' '), true); return; }
    showPreview(planImport(combineFiles(files)), edited.length ? edited.join(' ') : null, problems);
  }

  /* ---------- the panel ---------- */

  const h = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    }
    node.append(...children.filter(c => c !== null && c !== undefined));
    return node;
  };

  const status = h('p', {class: 'md-status', role: 'status', 'aria-live': 'polite'});
  function say(text, problem = false) {
    status.textContent = text;
    status.classList.toggle('md-problem', problem);
  }

  const nameInput = h('input', {type: 'text', id: 'md-name', maxlength: '80', autocomplete: 'name', placeholder: 'First and last name'});
  try { nameInput.value = localStorage.getItem(NAME_KEY) || ''; } catch { /* storage blocked */ }
  nameInput.addEventListener('input', () => {
    try { localStorage.setItem(NAME_KEY, nameInput.value.trim()); } catch { /* storage blocked */ }
  });

  const fileInput = h('input', {type: 'file', accept: '.json,application/json', multiple: '', class: 'md-file', id: 'md-file', tabindex: '-1', 'aria-hidden': 'true'});
  fileInput.addEventListener('change', () => startImport(fileInput));

  const exportButton = h('button', {type: 'button', class: 'md-button md-primary', text: 'Export my progress'});
  exportButton.addEventListener('click', doExport);
  const importButton = h('button', {type: 'button', class: 'md-button', text: 'Combine progress from a file'});
  importButton.addEventListener('click', () => fileInput.click());
  const deleteButton = h('button', {type: 'button', class: 'md-button md-danger-quiet', text: 'Delete my progress'});
  deleteButton.addEventListener('click', showDelete);

  const work = h('div', {class: 'md-work'});

  function action(button, text) {
    return h('div', {class: 'md-action'}, button, h('p', {class: 'md-help', text}));
  }

  const taint = readTaint();
  panel.append(...[
    h('div', {class: 'md-head'},
      h('p', {class: 'fm-label', text: 'Your progress, your file'}),
      h('h2', {class: 'fm-panel-title', id: 'md-title', text: 'My Data'})),
    h('p', {class: 'md-intro', text: 'Your progress in this book is saved in this browser, on this device, and nowhere else. Use My Data to keep a copy, move your progress to another device, or turn it in.'}),
    h('div', {class: 'md-name'},
      h('label', {for: 'md-name', text: 'Your name (optional)'}),
      nameInput,
      h('p', {class: 'md-help', text: 'Added to files you export, so they’re easy to tell apart.'})),
    h('div', {class: 'md-actions'},
      action(exportButton, 'Downloads one file with your progress. Upload it to Canvas when an assignment asks for it, or keep it as a backup.'),
      action(importButton, 'Brings together progress from your phone, laptop, or a backup. Choose one file or several. You’ll see what will change before anything is saved.'),
      action(deleteButton, 'Clears this book’s progress from this browser.')),
    fileInput,
    work,
    status,
    taint ? h('p', {class: 'md-note md-flag', text: 'This browser’s progress includes a file that was edited after it was exported. Files you export from here will say so. Deleting your progress clears this.'}) : null,
    h('p', {class: 'md-note', text: 'Each file has a seal. If a file is edited by hand, the seal breaks, and your instructor will see that it was changed.'})
  ].filter(Boolean));

  const outcome = {
    same: 'Same on both',
    keep: 'Kept from this device',
    add: 'Will be added from the file',
    update: 'Will be updated from the file'
  };

  function showPreview(plan, edited, problems) {
    work.replaceChildren();
    const fromWhere = plan.many ? 'from your files' : 'from the file';
    const changing = plan.rows.filter(row => row.action === 'add' || row.action === 'update');
    const list = h('ul', {class: 'md-plan'});
    for (const row of plan.rows) {
      const [fileTime, deviceTime] = pair(row.tTheirs, row.tMine);
      const detail = row.action === 'update' ? `${plan.many ? 'your files have newer work' : 'the file’s work is newer'} (${fileTime} vs. ${deviceTime} here)`
        : row.action === 'keep' ? row.why : '';
      list.append(h('li', {class: `md-${row.action}`},
        h('span', {class: 'md-plan-label', text: row.label}),
        h('span', {class: 'md-plan-what', text: outcome[row.action].replace('from the file', fromWhere) + (detail ? ` · ${detail}` : '')})));
    }
    const from = plan.sources.map(source => [source.name, source.exportedAt ? `exported ${when(Date.parse(source.exportedAt))}` : ''].filter(Boolean).join(', ') || 'a file').join('; ');
    const box = h('div', {class: 'md-box', role: 'region', 'aria-label': 'Combine preview'},
      h('h3', {text: 'Here’s what combining will do'}),
      h('p', {class: 'md-help', text: `${plan.many ? 'Files' : 'File'}: ${from}`}),
      problems.length ? h('p', {class: 'md-flag', text: `Left out: ${problems.join(' ')}`}) : null,
      plan.rows.length ? list : h('p', {text: 'The file has no progress in it.'}),
      plan.newLogEntries > 0 ? h('p', {class: 'md-help', text: `Your practice log will gain ${plan.newLogEntries} answer${plan.newLogEntries === 1 ? '' : 's'} ${fromWhere}.`}) : null,
      edited ? h('p', {class: 'md-flag', text: `${edited} If you combine it, files you export from this browser will say they include an edited import.`}) : null);
    const cancel = h('button', {type: 'button', class: 'md-button', text: 'Cancel'});
    cancel.addEventListener('click', () => { work.replaceChildren(); say('Nothing was changed.'); });
    if (!changing.length && plan.newLogEntries <= 0) {
      box.append(h('p', {text: `Nothing to bring in. This device already has everything ${plan.many ? 'in your files' : 'in the file'}.`}), cancel);
      cancel.textContent = 'Close';
    } else {
      const apply = h('button', {type: 'button', class: 'md-button md-primary', text: edited ? 'Combine anyway' : 'Apply these changes'});
      apply.addEventListener('click', () => {
        try {
          applyImport(plan, edited);
          work.replaceChildren();
          say('Combined. Updating the Mastery Tracker…');
          setTimeout(() => location.reload(), 600);
        } catch (error) {
          console.error(error);
          say('That didn’t finish. Your browser may be out of space. Nothing else was changed.', true);
        }
      });
      box.append(h('div', {class: 'md-row'}, apply, cancel));
    }
    work.append(box);
    box.querySelector('h3').setAttribute('tabindex', '-1');
    box.querySelector('h3').focus();
  }

  function showDelete() {
    work.replaceChildren();
    const exportFirst = h('button', {type: 'button', class: 'md-button', text: 'Export first'});
    exportFirst.addEventListener('click', doExport);
    const confirm = h('button', {type: 'button', class: 'md-button md-danger', text: 'Delete everything'});
    const cancel = h('button', {type: 'button', class: 'md-button', text: 'Cancel'});
    cancel.addEventListener('click', () => { work.replaceChildren(); say('Nothing was deleted.'); });
    confirm.addEventListener('click', () => {
      try {
        for (const key of Object.keys(readLocal())) localStorage.removeItem(key);
        localStorage.removeItem(LOG_KEY);
        localStorage.removeItem(TAINT_KEY);
        localStorage.removeItem(DEVICES_KEY);
      } catch { /* storage blocked */ }
      work.replaceChildren();
      say('Deleted. Updating the Mastery Tracker…');
      setTimeout(() => location.reload(), 600);
    });
    const box = h('div', {class: 'md-box md-box-danger', role: 'region', 'aria-label': 'Delete progress'},
      h('h3', {text: 'Delete your progress in this book?'}),
      h('p', {text: `This removes your reading, practice, panini, and practice log for every chapter of ${bookTitle} from this browser. It can’t be undone. If you might need it later, export a copy first.`}),
      h('p', {class: 'md-help', text: 'Your reader settings (text size, font, theme) stay.'}),
      h('div', {class: 'md-row'}, exportFirst, confirm, cancel));
    work.append(box);
    box.querySelector('h3').setAttribute('tabindex', '-1');
    box.querySelector('h3').focus();
  }

  if (location.hash === '#my-data') requestAnimationFrame(() => panel.scrollIntoView({block: 'start'}));

  // For tests and the instructor check page.
  window.ETBMyData = {buildExport, sealOf, sealIntact, canonical, planImport, combineFiles, groupOf};
})();
