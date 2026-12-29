/* Shared chapter reader, used on the four pilot pages. */
(() => {
  const config = document.currentScript.dataset;
  const chapter = document.querySelector('.etb');
  const card = chapter?.querySelector('.etb-title-card');
  if (!card) return;

  const root = document.documentElement;
  const layout = document.createElement('div');
  const controls = document.createElement('template');
  controls.innerHTML = `
<header class="topbar">
<div class="header-start">
<button type="button" class="action" id="outline-toggle" aria-label="Reader navigation" aria-controls="outline" aria-expanded="true" title="Reader navigation"><svg viewbox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"></path></svg></button>
<span class="brand"></span>
</div>
<nav class="tabs" aria-label="Reader views">
<a href="#textbook" data-view-link="textbook" aria-current="page">Textbook</a>
<a href="#practice" data-view-link="practice">Practice</a>
<a href="#resources" data-view-link="resources">Resources</a>
</nav>
<div class="tools">
<button type="button" class="feedback-action" aria-label="Report a problem" title="Report a problem" data-reader-report=""><svg viewbox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="8" width="9" height="12" rx="4.5"></rect><path d="M9 8V6a3 3 0 0 1 6 0v2M9 3l1 1m5-1-1 1M4 8l3.5 2.5M4 13h3.5M4 18l3.5-2m9-5.5L20 8m-3.5 5H20m-3.5 3 3.5 2M12 11v8"></path></svg><span class="feedback-label" aria-hidden="true">Report</span></button>
<button type="button" class="feedback-action" aria-label="Rate this page" title="Rate this page" data-reader-rate=""><svg viewbox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"></path></svg><span class="feedback-label" aria-hidden="true">Rate</span></button>
<button type="button" class="feedback-action" id="search-toggle" aria-label="Search the book" title="Search the book"><svg viewbox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5"></circle><path d="m14.5 14.5 4 4"></path></svg><span class="search-label" aria-hidden="true">Search</span></button>
<button type="button" id="panini-toggle" data-open-dialog="paninis" aria-haspopup="dialog" aria-controls="paninis" aria-label="Pacini’s Deli" title="Pacini’s Deli"><svg viewbox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 6.6 7a4 4 0 0 1 2.8-1.1h7.2a4 4 0 0 1 3.8 2.8l.6 1.8H3ZM8 9l1.5-1.5M11.5 9 13 7.5M15 9l1.5-1.5M3 13.3l3 1.1 3-1.1 3 1.1 3-1.1 3 1.1 3-1.1M3.5 16.8h17v.4a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-.4Z"></path></svg></button>
<button type="button" id="settings-toggle" data-open-dialog="settings" aria-label="Reader settings" title="Reader settings">Aa</button>
</div>
<div class="read-progress" aria-hidden="true"><span></span></div>
</header>
<aside class="outline" id="outline" aria-label="Reader navigation">
<a class="book-back" href="https://econ.benjaminpacini.com/contents/index.html"><img class="book-thumbnail" alt="" width="44" height="56"><span class="book-back-label"><svg viewbox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"></path></svg> Book contents</span></a>
<p class="side-unit"></p>
<h2 class="side-title"></h2>
<p class="side-label">In this chapter</p>
<ul></ul>
<div class="book-links"></div>
</aside>
<dialog class="settings" id="settings" aria-labelledby="settings-title">
<div class="dialog-head"><h2 id="settings-title">Reader Settings</h2><button type="button" class="icon-close" data-close-dialog aria-label="Close reader settings">×</button></div>
<label>Text size <input id="text-size" aria-label="Text size" type="range" min="15" max="26" value="18"><output for="text-size">18 px</output></label>
<label>Font <select id="font" aria-label="Font"><option value="book">Book default</option><option value="sans">Sans serif</option><option value="mono">Monospace</option></select></label>
<label>Theme <select id="theme" aria-label="Theme"><option value="day">Day</option><option value="night">Night</option><option value="sepia">Sepia</option><option value="cyan">Cyan</option></select></label>
<label><input id="contrast" type="checkbox"> High contrast</label>
<label><input id="focus-mode" type="checkbox" aria-describedby="focus-description"> Focus mode</label>
<p class="setting-hint" id="focus-description">Hides videos and practice panels and turns callout boxes into plain text.</p>
<div class="settings-text-only" data-text-only-setting hidden>
<p class="setting-hint" id="text-only-description">Opens a separate view of the chapter’s text.</p>
</div>
<button type="button" class="dialog-done" data-close-dialog>Done</button>
</dialog>
<dialog id="search" aria-labelledby="search-title">
<div class="dialog-head"><h2 id="search-title">Search the Book</h2><button type="button" class="icon-close" data-close-dialog aria-label="Close search">×</button></div>
<input class="search-input" type="search" aria-label="Search the whole book" placeholder="Search for a term, idea, or name" autocomplete="off" enterkeyhint="search">
<p class="search-status" aria-live="polite" hidden></p>
<div class="search-groups"></div>
</dialog>
<dialog id="paninis" aria-labelledby="paninis-title">
<div class="dialog-head"><h2 id="paninis-title">Pacini’s Deli</h2><button type="button" class="icon-close" data-close-dialog aria-label="Close the deli">×</button></div>
<div data-panini-case></div>
<p class="progress-summary">Everything you’ve earned in the whole book. Panini are for fun. They don’t change your progress or your grade.</p>
</dialog>  `;
  const setup = controls.content;
  const header = setup.querySelector('.topbar');
  const drawer = setup.querySelector('#outline');
  const settings = setup.querySelector('#settings');
  const search = setup.querySelector('#search');
  const wallet = setup.querySelector('#paninis');
  wallet.querySelector('[data-panini-case]').dataset.paniniCase = config.book; // panini/etb-panini.js fills it
  const views = header.querySelectorAll('[data-view-link]');
  const chapterLabel = card.querySelector('.etb-title-main, h1, h2');
  const formerUnit = card.querySelector('.etb-title-unit');
  const metadata = card.querySelector('.etb-title-meta');
  const readingTime = [...(metadata?.children || [])]
    .map(item => item.textContent.trim()).find(item => /\d+\s+min read/i.test(item));
  const chapterNumber = config.chapter;
  const narrow = matchMedia('(max-width: 850px)');
  const originalEdit = document.querySelector('.etb-author-edit, .etb-site-nav a[href^="/editor/"]');

  header.querySelector('.brand').textContent = config.bookTitle;
  drawer.querySelector('.book-thumbnail').src = '/assets/cover.jpg';
  drawer.querySelector('.book-back').href = '/contents/';
  drawer.querySelector('.side-unit').textContent = formerUnit?.textContent.trim() || '';
  drawer.querySelector('.side-title').textContent = `Chapter ${chapterNumber} · ${chapterLabel?.textContent.trim() || config.chapterTitle}`;
  for (const [url, label] of [[config.previous, '← Previous chapter'], [config.next, 'Next chapter →']]) {
    if (url) drawer.querySelector('.book-links').append(link(label, url));
  }
  if (originalEdit) {
    originalEdit.className = 'reader-edit';
    drawer.append(originalEdit);
  }

  const summary = document.createElement('div');
  summary.className = 'etb-title-unit';
  const number = document.createElement('span');
  number.textContent = `Chapter ${chapterNumber}`;
  summary.append(number);
  if (readingTime && /min/.test(readingTime)) {
    const estimate = document.createElement('span');
    estimate.className = 'chapter-reading-time';
    estimate.textContent = readingTime.replace(/^~\s+/, '~');
    summary.append(estimate);
  }
  if (formerUnit) formerUnit.replaceWith(summary);
  else card.prepend(summary);
  metadata?.remove();
  if (chapterLabel && chapterLabel.tagName !== 'H1') {
    const heading = document.createElement('h1');
    heading.className = chapterLabel.className;
    heading.classList.add('etb-title-main');
    heading.replaceChildren(...chapterLabel.childNodes);
    chapterLabel.replaceWith(heading);
  }

  const opening = document.createElement('figure');
  opening.className = 'reader-banner';
  const banner = document.createElement('div');
  banner.className = 'chapter-banner read-anchor';
  banner.id = 'chapter-opening';
  const opener = chapter.querySelector('img[src*="chapter-anchors/"]');
  const originalFigure = opener?.closest('figure');
  const pair = originalFigure?.closest('.etb-mental-anchor-pair');
  const caption = originalFigure?.querySelector('figcaption');
  card.before(opening);
  banner.append(card);
  opening.append(banner);
  if (opener) {
    const imageFrame = document.createElement('div');
    imageFrame.className = 'chapter-banner-art';
    opener.removeAttribute('style');
    opener.loading = 'eager';
    imageFrame.append(opener.closest('picture') || opener);
    banner.append(imageFrame);
    if (caption) {
      caption.removeAttribute('style');
      opening.append(caption);
      const captionWords = caption.textContent.trim().split(/\s+/).filter(Boolean).length;
      if (captionWords > 45) console.warn(`Chapter ${chapterNumber} image context: ${captionWords} words. Review for length.`);
    }
    originalFigure?.remove();
    if (pair) {
      const returned = pair.querySelector('figure');
      if (returned) {
        returned.removeAttribute('style');
        returned.classList.add('reader-banner', 'chapter-return');
        chapter.querySelector('.etb-hook')?.after(returned);
      }
      pair.remove();
    }
  }
  chapter.id = 'textbook';
  chapter.classList.add('reader');
  chapter.before(layout);
  layout.className = 'workspace';
  const stack = document.createElement('div');
  stack.className = 'view-stack';
  layout.append(drawer, stack);
  stack.append(chapter);
  layout.before(header);
  layout.after(settings, search, wallet);
  root.classList.add('reader-enabled');
  root.dataset.book = config.book;

  function link(label, url) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    return a;
  }

  function outlineItem(title, element, id) {
    if (!element) return;
    element.id ||= id;
    element.classList.add('read-anchor');
    const li = document.createElement('li');
    li.append(link(title, '#' + element.id));
    drawer.querySelector('ul').append(li);
  }
  outlineItem('Chapter Opening', banner, 'chapter-opening');
  outlineItem('The Big Picture', chapter.querySelector('.etb-bigidea'), 'big-picture');
  const concepts = [...chapter.querySelectorAll('.etb-concept')].flatMap((node, index) => {
    const title = node.querySelector('h2,h3')?.textContent.trim();
    if (!title) return [];
    outlineItem(`${index + 1}. ${title}`, node, `concept-${index + 1}`);
    return [{node, title}];
  });

  function pane(id, label) {
    const section = document.createElement('section');
    section.id = id;
    section.className = 'panel';
    section.hidden = true;
    const h = document.createElement('h1');
    h.textContent = label;
    section.append(h);
    stack.append(section);
    return section;
  }

  function panel(parent, heading) {
    const section = document.createElement('section');
    section.className = 'panel-block';
    const h = document.createElement('h2');
    h.textContent = heading;
    section.append(h);
    parent.append(section);
    return section;
  }

  const practice = pane('practice', `Chapter ${chapterNumber} Practice`);
  const resources = pane('resources', `Chapter ${chapterNumber} Resources`);
  const resourceColumns = document.createElement('div');
  resourceColumns.className = 'cards';
  resources.append(resourceColumns);
  const videos = [...chapter.querySelectorAll('.etb-learnmore :is(.etb-video,.etb-yt)')].flatMap(video => {
    const title = video.querySelector('.etb-yt-title')?.textContent.trim();
    const youtubeId = video.querySelector('[data-youtube-id]')?.dataset.youtubeId;
    const href = video.querySelector('a[href]')?.href || (youtubeId && 'https://www.youtube.com/watch?v=' + encodeURIComponent(youtubeId));
    return title && href ? [link(title, href)] : [];
  });
  const examples = [...chapter.querySelectorAll('.etb-worked')].flatMap((example, index) => {
    const title = example.querySelector('.etb-worked-title')?.textContent.trim();
    if (!title) return [];
    example.id ||= `worked-example-${index + 1}`;
    example.classList.add('read-anchor');
    return [link(title, '#' + example.id)];
  });
  for (const [name, items] of [['Videos', videos], ['Worked Examples', examples]]) {
    if (!items.length) continue;
    const ul = document.createElement('ul');
    ul.className = 'resource-list';
    for (const item of items) {
      const li = document.createElement('li');
      li.append(item);
      ul.append(li);
    }
    panel(resourceColumns, name).append(ul);
  }
  if (!videos.length && !examples.length) {
    const notes = chapter.querySelector('.etb-references');
    if (notes) {
      notes.id ||= 'references';
      panel(resourceColumns, 'Sources').append(link('Sources and References', '#' + notes.id));
    } else {
      const empty = document.createElement('p');
      empty.textContent = 'This chapter’s figures and examples are in the textbook.';
      resources.append(empty);
    }
  }

  const practiceList = panel(practice, 'Concept Checks');
  const list = document.createElement('ul');
  list.className = 'practice-list';
  practiceList.append(list);
  const selection = document.createElement('div');
  selection.className = 'etb reader-practice-selection read-anchor';
  practice.append(selection);
  const panels = [...chapter.querySelectorAll('details.pp-panel, .pp-ready')].filter(node => node.querySelector('iframe'));
  let activePanel = null;
  function restorePractice() {
    if (!activePanel) return;
    activePanel.marker.replaceWith(activePanel.node);
    activePanel = null;
  }

  for (const [index, node] of panels.entries()) {
    const title = node.querySelector('.pp-name')?.textContent.trim() || 'Readiness Check';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    if (window.ETBChapterMastery) {
      button.dataset.practiceConcept = new URL(node.querySelector('iframe').src).searchParams.get('concept');
    }
    const li = document.createElement('li');
    li.append(button);
    list.append(li);
    button.addEventListener('click', () => {
      if (activePanel?.node !== node) {
        restorePractice();
        const marker = document.createComment('original practice position ' + index);
        node.before(marker);
        selection.append(node);
        activePanel = {node, marker};
      }
      if (node.matches('details')) node.open = true;
      selection.scrollIntoView({block:'start'});
    });
  }
  if (!panels.length) {
    const empty = document.createElement('p');
    empty.textContent = 'Use the self-checks in the chapter.';
    practiceList.append(empty);
  }
  const frq = (chapter.querySelector('#pp-frq-wrap') || chapter.querySelector('.etb-frq'));
  if (frq) {
    frq.id ||= 'free-response';
    frq.classList.add('read-anchor');
    const li = document.createElement('li');
    li.append(link('Free-Response Practice', '#' + frq.id));
    list.append(li);
  }

  addEventListener('message', event => {
    if (!frq || !activePanel || event.origin !== location.origin ||
        event.source !== activePanel.node.querySelector('iframe')?.contentWindow ||
        event.data?.kind !== 'etb-precise-go-frq') return;
    openTarget(frq.id);
  });

  const stats = panel(practice, 'Practice Progress');
  practice.insertBefore(stats, practiceList);
  const progressSummary = document.createElement('p');
  progressSummary.className = 'progress-summary';
  const walletButton = document.createElement('button');
  walletButton.className = 'dialog-done';
  walletButton.type = 'button';
  walletButton.textContent = 'Pacini’s Deli';
  walletButton.addEventListener('click', () => wallet.showModal());
  stats.append(progressSummary, walletButton);
  const mastery = window.ETBChapterMastery?.mount({chapter, practiceList, list, progressSummary, frq, book: config.book, number: chapterNumber});
  const statsKey = `textbook-reader-progress:${config.book}:${chapterNumber}`;
  const scores = [1, 2, 3].map(() => ({right:0, wrong:0}));
  try {
    const saved = JSON.parse(localStorage.getItem(statsKey));
    for (const [i, score] of scores.entries()) {
      if (saved?.[i]) Object.assign(score, saved[i]);
    }
  } catch {}
  function showScores() {
    const total = scores.reduce((sum, score) => sum + score.right + score.wrong, 0);
    progressSummary.textContent = total === 1 ? '1 scored answer on this device.' : `${total} scored answers on this device.`;
  }
  const observed = new WeakSet();
  function watchAttempts(frame) {
    if (new URL(frame.src, location.href).origin !== location.origin) return;
    let engine;
    try { engine = frame.contentWindow.PP; } catch { return; }
    if (!engine?.recordEvent || observed.has(engine)) return;
    observed.add(engine);
    const record = engine.recordEvent;
    engine.recordEvent = function (...args) {
      const event = record.apply(this, args);
      if (mastery) {
        mastery.record(event);
        return event;
      }
      const score = scores[Number(event?.tier) - 1];
      if (score && typeof event.correct === 'boolean' && Number(event.concept) > 0) {
        score[event.correct ? 'right' : 'wrong']++;
        try { localStorage.setItem(statsKey, JSON.stringify(scores)); } catch {}
        showScores();
      }
      return event;
    };
  }
  for (const node of panels) {
    if (!node.isConnected) continue;
    const frame = node.querySelector('iframe');
    frame.addEventListener('load', () => watchAttempts(frame));
    watchAttempts(frame);
  }
  if (!mastery) showScores();

  const drawerToggle = header.querySelector('#outline-toggle');
  const settingsToggle = header.querySelector('#settings-toggle');
  const focus = settings.querySelector('#focus-mode');
  const size = settings.querySelector('#text-size');
  const font = settings.querySelector('#font');
  const theme = settings.querySelector('#theme');
  const contrast = settings.querySelector('#contrast');
  const preferenceKey = 'textbook-reader-settings';
  function setDrawer(open) {
    drawer.hidden = !open;
    document.body.dataset.outline = open ? 'open' : 'closed';
    drawerToggle.setAttribute('aria-expanded', String(open));
  }

  function applySettings() {
    root.style.setProperty('--reader-size', `${size.value}px`);
    const fonts = {sans:'Arial, sans-serif',mono:'monospace'};
    if (fonts[font.value]) root.style.setProperty('--reader-font', fonts[font.value]);
    else root.style.removeProperty('--reader-font');
    root.dataset.theme = theme.value;
    root.dataset.contrast = String(contrast.checked);
    settings.querySelector('output').value = `${size.value} px`;
    try { localStorage.setItem(preferenceKey, JSON.stringify([size.value,font.value,theme.value,contrast.checked,focus.checked])); } catch {}
  }
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (Array.isArray(saved)) [size.value,font.value,theme.value,contrast.checked,focus.checked] = saved;
  } catch {}
  applySettings();

  function showView(view, scroll = true) {
    if (view !== 'practice') restorePractice();
    chapter.hidden = view !== 'textbook';
    practice.hidden = view !== 'practice';
    resources.hidden = view !== 'resources';
    document.body.dataset.view = view === 'textbook' && focus.checked ? 'focus' : view;
    for (const a of views) {
      if (a.dataset.viewLink === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    header.querySelector('.read-progress').hidden = chapter.hidden;
    if (scroll) window.scrollTo(0, 0);
    if (narrow.matches || (view === 'textbook' && focus.checked)) setDrawer(false);
    paintScroll();
  }
  function openTarget(id) {
    const target = document.getElementById(id);
    if (!target || !chapter.contains(target)) return;
    showView('textbook', false);
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView();
    for (const a of drawer.querySelectorAll('li a')) {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  function navigate() {
    const id = location.hash.slice(1);
    if (!id || ['textbook','practice','resources'].includes(id)) showView(id || 'textbook');
    else openTarget(id);
  }
  addEventListener('hashchange', navigate);
  for (const a of views) a.addEventListener('click', event => {
    if (a.hash === location.hash) { event.preventDefault(); showView(a.dataset.viewLink); }
  });
  drawerToggle.addEventListener('click', () => setDrawer(drawer.hidden));
  narrow.addEventListener('change', () => setDrawer(!narrow.matches && document.body.dataset.view !== 'focus'));
  setDrawer(!narrow.matches);
  settings.addEventListener('input', applySettings);
  focus.addEventListener('change', () => {
    if (chapter.hidden) return;
    showView('textbook', false);
    if (!focus.checked && !narrow.matches) setDrawer(true);
  });
  for (const b of header.querySelectorAll('[data-open-dialog]')) b.addEventListener('click', () => {
    document.getElementById(b.dataset.openDialog)?.showModal();
  });
  for (const b of document.querySelectorAll('[data-close-dialog]')) b.addEventListener('click', () => b.closest('dialog')?.close());
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || drawer.hidden || document.querySelector('dialog[open],.etb-rv:not([hidden])')) return;
    if (event.target.closest('.etb-rv,.efb-overlay,.etb-page-rating-overlay')) return;
    setDrawer(false);
    drawerToggle.focus();
  });
  function placeTextOnly() {
    const button = card.querySelector('.etb-textonly');
    if (!button) return;
    const slot = settings.querySelector('[data-text-only-setting]');
    const row = button.parentElement;
    slot.prepend(button);
    slot.hidden = false;
    button.setAttribute('aria-describedby','text-only-description');
    if (!row.childElementCount) row.remove();
    button.addEventListener('click', () => {
      if (settings.open) settings.close();
      settingsToggle.focus({preventScroll:true});
    }, {capture:true});
  }
  placeTextOnly();

  /* Search: the whole book, by section (search/book-search.js). This chapter's matches come first. */
  const input = search.querySelector('input');
  const groups = search.querySelector('.search-groups');
  const searchStatus = search.querySelector('.search-status');
  let searchTurn = 0;
  function say(text) {
    searchStatus.hidden = !text;
    searchStatus.textContent = text;
  }
  function chapterMatches(terms) {
    // Used only if the book's index can't load: this chapter's sections, by title and text.
    return concepts.filter(({node}) => {
      const text = node.textContent.toLowerCase().replace(/\s+/g, ' ');
      return terms.every(term => text.includes(term));
    });
  }
  function resultList(label, items, query, terms) {
    const section = document.createElement('section');
    section.className = 'search-group';
    const h = document.createElement('h3');
    h.textContent = label;
    const ul = document.createElement('ul');
    ul.className = 'search-results';
    for (const result of items) {
      const li = document.createElement('li');
      const a = link('', window.ETBSearch.href(result, query));
      const where = document.createElement('span');
      where.className = 'search-where';
      where.textContent = label === 'In this chapter' ? result.section.h : `${result.page.t} · ${result.section.h}`;
      const text = document.createElement('span');
      text.className = 'search-snippet';
      text.append(window.ETBSearch.snippet(result, terms));
      a.replaceChildren(where, text);
      a.addEventListener('click', event => {
        event.preventDefault();
        search.close();
        window.ETBSearch.go(result, query);
      });
      li.append(a);
      ul.append(li);
    }
    section.append(h, ul);
    return section;
  }
  async function find() {
    const turn = ++searchTurn;
    const query = input.value;
    groups.replaceChildren();
    if (query.trim().length < 2) { say(''); return; }
    if (!window.ETBSearch) { fallback(query); return; }
    say('Searching…');
    let found;
    try {
      found = await window.ETBSearch.find(query);
    } catch {
      if (turn === searchTurn) fallback(query);
      return;
    }
    if (turn !== searchTurn) return;
    const {terms, thisChapter, elsewhere} = found;
    if (thisChapter.length) groups.append(resultList('In this chapter', thisChapter, query, terms));
    if (elsewhere.length) groups.append(resultList('Elsewhere in the book', elsewhere, query, terms));
    say(thisChapter.length || elsewhere.length ? '' : 'No matches in the book. Try fewer or different words.');
  }
  function fallback(query) {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const ul = document.createElement('ul');
    ul.className = 'search-results';
    for (const {node, title} of chapterMatches(terms)) {
      const li = document.createElement('li');
      const a = link(title, '#' + node.id);
      a.addEventListener('click', event => {
        search.close();
        if (a.hash === location.hash) { event.preventDefault(); openTarget(node.id); }
      });
      li.append(a);
      ul.append(li);
    }
    groups.replaceChildren(ul);
    say(ul.childElementCount ? 'The rest of the book couldn’t be searched just now. These are this chapter’s matches.'
      : 'No matches in this chapter, and the rest of the book couldn’t be searched just now.');
  }
  let searchTimer = 0;
  header.querySelector('#search-toggle').addEventListener('click', () => {
    window.ETBSearch?.load().catch(() => {});
    find();
    search.showModal();
    input.focus();
    input.select();
  });
  input.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(find, 120); });
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    clearTimeout(searchTimer);
    find().then(() => search.querySelector('.search-results a')?.focus());
  });

  let pending = false;
  function paintScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const bodyHeight = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      header.querySelector('.read-progress span').style.transform = `scaleX(${Math.min(1, scrollY / bodyHeight)})`;
    });
  }
  addEventListener('scroll', paintScroll, {passive:true});
  new ResizeObserver(() => {
    root.style.setProperty('--header-height', header.offsetHeight + 'px');
    paintScroll();
  }).observe(header);
  navigate();
})();

/* ── Chapter opening, hook sequence, progress and practice drawers (December 2026) ──
   From the Learning Chapter 1 trial (PR #240); the styles are at the end of reader.css.
   Runs after the reader above has built the page. Adds: the hook sequence (the page
   darkens for the opening story and comes back after it), an outline that follows the
   reader, a one-row phone header, a Progress drawer, and practice in a side sheet.
   Reading progress is saved on this browser only. */
(() => {
  'use strict';
  const root = document.documentElement;
  const chapter = document.querySelector('.etb.reader');
  const header = document.querySelector('.topbar');
  const outline = document.querySelector('#outline');
  if (!chapter || !header || !outline) return;

  const script = document.querySelector('script[src*="reader.js"]');
  const chapterNumber = script?.dataset.chapter || '1';
  const readingKey = `etb:reading:${script?.dataset.book || 'book'}:${chapterNumber}:v1`;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stays in this page */ } };
  const el = (tag, attrs = {}, text = '') => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text) node.textContent = text;
    return node;
  };

  /* ── Reader setting: the dark opening can be turned off in Aa ─────── */
  const settingsDialog = document.querySelector('#settings');
  const darkKey = 'textbook-reader-dark-opening';
  const darkLabel = el('label');
  const darkBox = el('input', {type: 'checkbox', id: 'dark-opening'});
  darkLabel.append(darkBox, ' Dark opening for the story');
  const focusHint = settingsDialog?.querySelector('#focus-description');
  focusHint?.after(darkLabel);
  darkBox.checked = read(darkKey, true) !== false;
  darkBox.addEventListener('change', () => { write(darkKey, darkBox.checked); applyHook(); });

  /* ── Sections: the same list the outline shows ───────────────────── */
  const links = [...outline.querySelectorAll('li a[href^="#"]')];
  const sections = links.map(link => ({link, id: link.hash.slice(1), node: document.getElementById(link.hash.slice(1))}))
    .filter(section => section.node && chapter.contains(section.node));
  for (const [i, section] of sections.entries()) {
    const range = document.createRange();
    range.setStartBefore(section.node);
    const next = sections[i + 1]?.node;
    if (next) range.setEndBefore(next); else range.setEndAfter(section.node);
    const words = range.toString().trim().split(/\s+/).filter(Boolean).length;
    section.words = words;
    section.minutes = Math.max(1, Math.round(words / 180));            // the book's reading-time rule
    section.goal = Math.max(15, Math.round(words / 180 * 60 / 3));     // a check after a third of that time
  }
  const reading = Object.assign({active: 0, sections: {}}, read(readingKey, {}));

  function currentSection() {
    const line = innerHeight * 0.35;
    let current = null;
    for (const section of sections) {
      if (section.node.getBoundingClientRect().top <= line) current = section;
    }
    return current || sections[0];
  }

  /* ── The hook sequence ───────────────────────────────────────────
     Everything is driven by scroll position, so it plays the same forward and back:
     1. The opening image holds near the top while the title card slides over it.
     2. The page darkens gradually, finishing before the hook reaches reading height.
     3. The hook is read on black. No image ever sits behind its text.
     4. The "Returning" image comes up and holds, still on black.
     5. The page lightens back to white during that hold; the chapter fades back in. */
  const hook = chapter.querySelector('.etb-hook');
  const opening = chapter.querySelector('.reader-banner:not(.chapter-return)');
  const banner = opening?.querySelector('.chapter-banner');
  const ret = chapter.querySelector('.chapter-return');
  const hasImage = Boolean(banner?.querySelector('.chapter-banner-art'));
  // A chapter can leave the dark opening off (data-dark-opening="off" on the reader script). Benjamin turns it
  // on for a chapter only after he has reviewed the whole chapter (December 14, 2026).
  const chapterFade = script?.dataset.darkOpening !== 'off';
  darkLabel.hidden = !hook || !chapterFade;
  function applyHook() {
    root.dataset.hook = hook && chapterFade && darkBox.checked ? 'dark' : 'plain';
    sizeHold();
    paint();
  }
  // Without an opening image, the title card stands alone like a title page: the hold
  // after it is sized so the hook starts just below the screen and the page can darken
  // before any of the hook shows.
  function sizeHold() {
    if (hasImage || root.dataset.hook !== 'dark') { openHold.style.height = ''; return; }
    openHold.style.height = '0px';
    const hookTop = hook.getBoundingClientRect().top + scrollY;
    openHold.style.height = `${Math.max(0.35 * innerHeight, 1.15 * innerHeight - hookTop)}px`;
  }
  addEventListener('resize', sizeHold);
  const openHold = el('div', {class: 'hold-spacer open-hold', 'aria-hidden': 'true'});
  banner?.append(openHold);
  let retHold = null;
  const retLead = ret ? Math.min(2, Math.max(0, parseFloat(ret.dataset.lead) || 0)) : 0;
  if (ret) {
    const pin = el('div', {class: 'linger-pin'});
    pin.append(...ret.childNodes);
    retHold = el('div', {class: 'hold-spacer return-hold', 'aria-hidden': 'true'});
    // A returning image can ask for a longer still moment on black before the lights come
    // up (data-lead, in screen heights), for a reveal that plays out while it holds.
    if (retLead) retHold.style.height = `calc(55vh + ${retLead * 100}vh)`;
    ret.append(pin, retHold);
    ret.classList.add('linger');
    new ResizeObserver(() => {
      ret.style.setProperty('--pin-top', `${Math.max(header.offsetHeight + 16, (innerHeight - pin.offsetHeight) / 2)}px`);
    }).observe(pin);
  }
  // Without a returning image, a dark pause after the hook gives the lights time to come
  // back before the Big Picture reaches the screen.
  let endHold = null;
  if (hook && !ret) {
    endHold = el('div', {class: 'hold-spacer end-hold', 'aria-hidden': 'true'});
    hook.after(endHold);
  }
  // Everything after the returning image (or the pause) fades back in as the lights come up.
  for (let after = (ret || endHold || hook)?.nextElementSibling; after; after = after.nextElementSibling) after.classList.add('after-hook');
  // The Big Picture (its label and box) comes back first, on its own: it holds in the
  // middle of the screen while the lights come up, then moves on as the rest returns.
  const bigPicture = chapter.querySelector('.etb-bigidea.after-hook');
  const bigLabel = bigPicture?.previousElementSibling?.matches('.etb-slbl') ? bigPicture.previousElementSibling : null;
  let bigStage = null;
  let bigHold = null;
  if (bigPicture) {
    bigStage = el('div', {class: 'big-stage after-hook big-picture'});
    const bigPin = el('div', {class: 'big-pin'});
    bigHold = el('div', {class: 'hold-spacer big-hold', 'aria-hidden': 'true'});
    (bigLabel || bigPicture).before(bigStage);
    for (const node of [bigLabel, bigPicture]) if (node) { node.classList.remove('after-hook'); bigPin.append(node); }
    bigStage.append(bigPin, bigHold);
    endHold?.classList.add('short');
    new ResizeObserver(() => {
      const room = innerHeight - header.offsetHeight - 32;
      bigStage.classList.toggle('too-tall', bigPin.offsetHeight > room);
      bigStage.style.setProperty('--big-top', `${Math.max(header.offsetHeight + 16, (innerHeight - bigPin.offsetHeight) / 2)}px`);
    }).observe(bigPin);
  }
  const bigPast = vh => {
    // How far the Big Picture has travelled since it settled in the middle of the screen.
    const top = parseFloat(getComputedStyle(bigStage).getPropertyValue('--big-top')) || vh * 0.25;
    return top - bigStage.getBoundingClientRect().top;
  };

  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => value * value * (3 - 2 * value);
  function sequence() {
    let dark = 0;
    let rest = 1;
    if (root.dataset.hook === 'dark' && !chapter.hidden) {
      const vh = innerHeight;
      const hookTop = hook.getBoundingClientRect().top;
      const into = ease(clamp((1.2 * vh - hookTop) / (0.65 * vh))) * clamp(scrollY / (0.1 * vh));
      let back = 0;
      if (ret && retHold) {
        const pinTop = parseFloat(getComputedStyle(ret).getPropertyValue('--pin-top')) || vh * 0.2;
        const lead = retLead * vh;
        const hold = retHold.offsetHeight - lead;
        const past = pinTop - ret.getBoundingClientRect().top - lead;
        back = ease(clamp((past - 0.35 * hold) / (0.65 * hold + 0.2 * vh)));
      } else if (bigStage) {
        // No returning image: the lights come up on the Big Picture, held in the middle
        // of the screen, during the first part of its hold.
        back = ease(clamp(bigPast(vh) / (0.5 * bigHold.offsetHeight)));
      } else {
        // No returning image and no Big Picture: the lights come up during the pause.
        const pauseTop = endHold.getBoundingClientRect().top;
        back = ease(clamp((0.5 * vh - pauseTop) / (0.4 * vh)));
      }
      if (back > 0) root.dataset.phase = 'out'; else delete root.dataset.phase;
      dark = into * (1 - back);
      // Once the hook is over, everything but the Big Picture waits; it fades back in
      // over the end of the Big Picture's hold and as the Big Picture moves up.
      if (bigStage && hook.getBoundingClientRect().bottom < 0.5 * vh) {
        const hold = bigHold.offsetHeight;
        rest = ease(clamp((bigPast(vh) - 0.65 * hold) / (0.35 * hold + 0.25 * vh)));
      }
    }
    root.style.setProperty('--r', rest.toFixed(3));
    if (rest < 0.995) root.dataset.staged = ''; else delete root.dataset.staged;
    root.style.setProperty('--d', dark.toFixed(3));
    root.style.setProperty('--dl', clamp((dark - 0.25) / 0.5).toFixed(3));
    root.style.setProperty('--dc', clamp(dark * 2.2).toFixed(3));
    root.style.setProperty('--dh', clamp((dark - 0.9) / 0.1).toFixed(3));
    // On the way out, the hook fades with the dark instead of switching ink.
    root.style.setProperty('--dho', clamp((dark - 0.55) / 0.35).toFixed(3));
    // Type switches from dark to light only while it is faded out, so it never sits gray on gray.
    if (dark >= 0.48) root.dataset.ink = 'light'; else delete root.dataset.ink;
    if (dark > 0.02) root.dataset.dark = ''; else delete root.dataset.dark;
  }

  /* ── Outline follows the reader ──────────────────────────────────── */
  let shown = null;
  function follow() {
    const section = chapter.hidden ? null : currentSection();
    if (section === shown) return;
    shown = section;
    for (const {link} of sections) {
      if (link === section?.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  /* ── Phone header: one row, extra tools in a menu, tucks away on scroll ── */
  const tools = header.querySelector('.tools');
  const moveable = [...tools.children];
  const more = el('button', {type: 'button', id: 'more-tools', class: 'feedback-action', 'aria-label': 'More tools', 'aria-expanded': 'false', title: 'More tools'});
  more.innerHTML = '<svg viewbox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"></circle><circle cx="12" cy="12" r="1.6"></circle><circle cx="19" cy="12" r="1.6"></circle></svg>';
  const menu = el('div', {class: 'more-menu', role: 'group', 'aria-label': 'More tools'});
  const phone = matchMedia('(max-width: 680px)');
  function placeTools() {
    if (phone.matches) {
      for (const node of moveable) menu.append(node);
      for (const node of moveable) if (node.id === 'panini-toggle') node.dataset.moreLabel = 'Pacini’s Deli';
      for (const node of moveable) if (node.id === 'settings-toggle') node.dataset.moreLabel = ' Reader settings';
      tools.append(progressWrap, more, menu);
    } else {
      header.classList.remove('more-open');
      for (const node of moveable) { delete node.dataset.moreLabel; tools.append(node); }
      tools.prepend(progressWrap);
      more.remove(); menu.remove();
    }
  }
  more.addEventListener('click', () => {
    const open = !header.classList.contains('more-open');
    header.classList.toggle('more-open', open);
    more.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('button')) { header.classList.remove('more-open'); more.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('click', event => {
    if (!header.classList.contains('more-open') || header.contains(event.target)) return;
    header.classList.remove('more-open');
    more.setAttribute('aria-expanded', 'false');
  });
  let lastY = scrollY;
  function tuck() {
    const down = scrollY > lastY + 6;
    const up = scrollY < lastY - 6;
    if (phone.matches && down && scrollY > 160 && !header.classList.contains('more-open') && sheet.hidden && practiceSheet.hidden) root.dataset.headerTucked = '';
    if (!phone.matches || up || scrollY < 160) delete root.dataset.headerTucked;
    if (down || up) lastY = scrollY;
  }

  /* ── Progress: circles, hover card, drawer (December 10, 2026) ──────
     The header circle shows practice. Hovering it (wide screens) shows a small card with practice and
     reading; clicking opens the drawer: "Chapter progress" with two large circles, then each concept once
     with a practice circle and a reading circle. The rules for what counts are in PROJECT-PRIORITIES.md
     ("Progress circles, the Mastery Tracker, and how practice counts"). Everything is saved on this browser.
     A short summary of each chapter is saved too, for the Mastery Tracker page (/tracker/). */
  const bookKey = script?.dataset.book || 'book';
  const chapterTitle = script?.dataset.chapterTitle || '';
  const chapterReadKey = `etb:chapter-read:${bookKey}:${chapterNumber}`;
  const summaryKey = `etb:summary:${bookKey}:${chapterNumber}`;
  const trackerHref = '/tracker/';
  const svgNS = 'http://www.w3.org/2000/svg';
  // A progress circle. set(fill, tone, done): fill 0–1; tone names a color in reader.css; done shows a filled
  // disk with a check (used for reading).
  function makeRing(size, stroke, className = '') {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', `pring ${className}`);
    const circle = cls => {
      const node = document.createElementNS(svgNS, 'circle');
      for (const [k, v] of Object.entries({cx: size / 2, cy: size / 2, r, class: cls})) node.setAttribute(k, v);
      return node;
    };
    const track = circle('pring-track');
    const fill = circle('pring-fill');
    fill.setAttribute('stroke-dasharray', c.toFixed(2));
    fill.setAttribute('transform', `rotate(-90 ${size / 2} ${size / 2})`);
    const disk = circle('pring-disk');
    disk.setAttribute('r', (size / 2 - 1).toFixed(2));
    const check = document.createElementNS(svgNS, 'path');
    const s = size / 40;
    check.setAttribute('d', `M${13.5 * s} ${20.5 * s}l${4.2 * s} ${4 * s}L${26.5 * s} ${15.5 * s}`);
    check.setAttribute('class', 'pring-check');
    for (const node of [track, fill, disk, check]) node.style.setProperty('stroke-width', node === check ? Math.max(2, 2.6 * s) : stroke);
    svg.append(track, fill, disk, check);
    return {
      svg,
      set(value, tone, done = false) {
        svg.dataset.tone = tone || 'none';
        svg.dataset.done = String(done);
        fill.setAttribute('stroke-dashoffset', (c * (1 - Math.min(1, Math.max(0, value || 0)))).toFixed(2));
      }
    };
  }

  const progressButton = el('button', {type: 'button', id: 'progress-toggle', class: 'feedback-action', 'aria-controls': 'progress-sheet', 'aria-expanded': 'false'});
  const headerRing = makeRing(26, 3.4, 'ring');
  progressButton.append(headerRing.svg, el('span', {class: 'label'}, 'Progress'));
  // The hover card: wide screens with a mouse only. Phones and touch go straight to the drawer.
  const progressWrap = el('span', {class: 'progress-wrap'});
  const peek = el('div', {class: 'progress-peek', id: 'progress-peek'});
  peek.innerHTML = `<p class="peek-kicker">Chapter progress</p>
<div class="peek-rings"><div class="peek-item" data-peek="practice"><span class="peek-ring"></span><span><b></b><small>Practice</small></span></div>
<div class="peek-item" data-peek="reading"><span class="peek-ring"></span><span><b></b><small>Sections read</small></span></div></div>
<p class="peek-next"></p>
<p class="peek-foot"><span>Click for details</span><a href="${trackerHref}">Mastery Tracker →</a></p>`;
  const peekPractice = makeRing(44, 5);
  const peekReading = makeRing(44, 5);
  peek.querySelector('[data-peek="practice"] .peek-ring').append(peekPractice.svg);
  peek.querySelector('[data-peek="reading"] .peek-ring').append(peekReading.svg);
  progressWrap.append(progressButton, peek);

  const sheet = el('aside', {class: 'reader-sheet', id: 'progress-sheet', 'aria-labelledby': 'progress-sheet-title', hidden: ''});
  sheet.innerHTML = `
<div class="sheet-head"><div><h2 id="progress-sheet-title">Chapter progress</h2><p class="sheet-sub"></p></div><button type="button" class="sheet-close" aria-label="Close progress">×</button></div>
<div class="big-rings">
<div class="big-ring" data-big="practice"><span class="big-art"><b></b></span><span class="big-label">Practice</span><span class="big-sub"></span></div>
<div class="big-ring" data-big="reading"><span class="big-art"><b></b></span><span class="big-label">Reading</span><span class="big-sub"></span></div>
</div>
<p class="sheet-status" role="status"></p>
<button type="button" class="next-up" hidden></button>
<div class="by-head"><div><h3>By concept</h3><p class="by-hint">Tap a reading circle to mark a section read.</p></div><div class="by-cols" aria-hidden="true"><span>Practice</span><span>Reading</span></div></div>
<ul class="by-concept"></ul>
<p class="ring-key"></p>
<button type="button" class="mark-chapter"></button>
<p class="sheet-note">Reading circles fill on their own as you read (about a third of a section’s reading time, counted only while you’re scrolling, reading, or listening). If you read a section somewhere else, like print or audio, mark it yourself. Saved on this browser, on your honor.</p>
<div class="sheet-guides"></div>
<a class="tracker-link" href="${trackerHref}"><span><b>Mastery Tracker</b><small>Every chapter in the book</small></span><span aria-hidden="true">→</span></a>
<a class="tracker-link" href="${trackerHref}#my-data"><span><b>My Data</b><small>Save, move, or turn in your progress</small></span><span aria-hidden="true">→</span></a>`;
  sheet.querySelector('.sheet-sub').textContent = `Chapter ${chapterNumber}${chapterTitle ? ' · ' + chapterTitle : ''}`;
  document.querySelector('.workspace').append(sheet);
  const bigPractice = makeRing(84, 9);
  const bigReading = makeRing(84, 9);
  sheet.querySelector('[data-big="practice"] .big-art').prepend(bigPractice.svg);
  sheet.querySelector('[data-big="reading"] .big-art').prepend(bigReading.svg);
  const conceptList = sheet.querySelector('.by-concept');
  const nextUp = sheet.querySelector('.next-up');
  const status = sheet.querySelector('.sheet-status');
  const markChapterButton = sheet.querySelector('.mark-chapter');

  function setSheet(open) {
    sheet.hidden = !open;
    document.body.dataset.progress = open ? 'open' : 'closed';
    progressButton.setAttribute('aria-expanded', String(open));
    if (open) { render(); delete root.dataset.headerTucked; }
  }
  progressButton.addEventListener('click', () => setSheet(sheet.hidden));
  progressWrap.addEventListener('mouseenter', () => render());
  sheet.querySelector('.sheet-close').addEventListener('click', () => { setSheet(false); progressButton.focus(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !sheet.hidden && !document.querySelector('dialog[open]')) { setSheet(false); progressButton.focus(); }
  });

  function goPractice(number) {
    setSheet(window.matchMedia('(min-width: 1280px)').matches && !sheet.hidden);
    if (location.hash !== '#practice') location.hash = 'practice';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelector(`.practice-list button[data-practice-concept="${number}"]`)?.click();
    }));
  }

  /* ── Reading: what's read, and marking it read yourself ─────────────
     A section counts as read after about a third of its reading time, or when the student marks it.
     "I read this chapter" (here, at the end of the chapter, or on the Mastery Tracker) marks them all. */
  reading.marked ||= {};
  const secondsIn = section => reading.sections[section.id] || 0;
  const autoRead = section => secondsIn(section) >= section.goal;
  const chapterMarked = () => read(chapterReadKey, false) === true;
  const isRead = section => autoRead(section) || Boolean(reading.marked[section.id]) || chapterMarked();
  const readShare = section => isRead(section) ? 1 : Math.min(1, secondsIn(section) / section.goal);
  function setRead(list, on) {
    if (!on && chapterMarked()) {
      // Unmarking one section of a chapter marked read as a whole: keep the others marked.
      for (const section of sections) reading.marked[section.id] = true;
      write(chapterReadKey, false);
    }
    for (const section of list) {
      if (on) reading.marked[section.id] = true;
      else delete reading.marked[section.id];
    }
    reading.updated = new Date().toISOString();
    write(readingKey, reading);
    refreshReading();
  }
  function markChapter(on) {
    write(chapterReadKey, on);
    if (!on) reading.marked = {};
    write(readingKey, reading);
    refreshReading();
  }
  markChapterButton.addEventListener('click', () => markChapter(!chapterMarked()));

  // Rows: the chapter opening and Big Picture together, then each concept once.
  const intro = sections.filter(section => !/^concept-\d+$/.test(section.id));
  const rows = [];
  if (intro.length) rows.push({name: intro.length > 1 ? 'Opening & Big Picture' : intro[0].link.textContent.trim(), sections: intro, href: '#' + intro[0].id});
  // A section's practice is the first practice panel after it and before the next section. Some sections have
  // none, and practice numbers don't always match section numbers (Econ 0, 19, and 20).
  const practiceFor = new Map();
  const conceptSections = sections.filter(section => /^concept-\d+$/.test(section.id));
  for (const panel of chapter.querySelectorAll('details.pp-panel')) {
    const number = Number(new URL(panel.querySelector('iframe')?.getAttribute('src') || '', location.href).searchParams.get('concept'));
    const owner = conceptSections.filter(({node}) => node.compareDocumentPosition(panel) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
    if (number && owner && !practiceFor.has(owner.id)) practiceFor.set(owner.id, number);
  }
  for (const section of conceptSections) {
    rows.push({name: section.link.textContent.trim().replace(/^\d+\.\s*/, ''), sections: [section], href: '#' + section.id, number: Number(section.id.split('-')[1])});
  }
  for (const row of rows) {
    const li = el('li', {class: 'by-row'});
    const text = el('div', {class: 'by-text'});
    const name = el('a', {href: row.href, class: 'by-name'}, row.name);
    name.addEventListener('click', () => { if (!window.matchMedia('(min-width: 1280px)').matches) setSheet(false); });
    const sub = el('span', {class: 'by-sub'});
    text.append(name, sub);
    const practiceButton = el('button', {type: 'button', class: 'ring-btn'});
    row.practiceRing = makeRing(40, 4.5);
    practiceButton.append(row.practiceRing.svg);
    if (practiceFor.has(row.sections[0].id)) practiceButton.addEventListener('click', () => row.openPractice?.());
    const practiceSlot = el('span', {class: 'ring-slot'});
    practiceSlot.append(practiceButton);
    const readButton = el('button', {type: 'button', class: 'ring-btn'});
    row.readRing = makeRing(40, 4.5);
    readButton.append(row.readRing.svg);
    readButton.addEventListener('click', () => {
      const auto = row.sections.every(autoRead);
      if (auto) return;
      setRead(row.sections, !row.sections.every(isRead));
    });
    li.append(text, practiceSlot, readButton);
    conceptList.append(li);
    Object.assign(row, {sub, practiceButton, readButton});
  }

  // "I read this" at the end of each concept, and a progress card at the end of the chapter.
  const endMarks = [];
  for (const row of rows.filter(row => row.number)) {
    const node = row.sections[0].node;
    const mark = el('div', {class: 'read-mark', 'data-section': row.sections[0].id});
    const ring = makeRing(40, 4.5);
    const words = el('div', {class: 'read-mark-text'});
    const title = el('b');
    const note = el('span');
    words.append(title, note);
    const button = el('button', {type: 'button', class: 'read-mark-button'});
    button.addEventListener('click', () => setRead(row.sections, !row.sections.every(isRead)));
    mark.append(ring.svg, words, button);
    if (node.classList.contains('after-hook')) mark.classList.add('after-hook');
    node.after(mark);
    endMarks.push({row, ring, title, note, button});
  }
  const endCard = el('section', {class: 'read-end', 'aria-labelledby': 'read-end-title'});
  endCard.innerHTML = `<p class="read-end-kicker">End of Chapter ${chapterNumber}</p>
<h2 id="read-end-title">Your Chapter Progress</h2>
<div class="read-end-rings"><div data-end="practice"><span></span><span><b></b><small>Practice</small></span></div><div data-end="reading"><span></span><span><b></b><small>Sections read</small></span></div></div>
<div class="read-end-actions"><button type="button" class="read-end-mark"></button><a class="read-end-go" href="#practice">Go to practice →</a></div>`;
  const endPractice = makeRing(56, 6);
  const endReading = makeRing(56, 6);
  endCard.querySelector('[data-end="practice"] span').append(endPractice.svg);
  endCard.querySelector('[data-end="reading"] span').append(endReading.svg);
  const endMark = endCard.querySelector('.read-end-mark');
  endMark.addEventListener('click', () => markChapter(!chapterMarked()));
  const endBefore = document.getElementById('chapter-practice-quiz')
    || [...chapter.children].find(node => node.matches('.etb-references, .etb-sources, .etb-page-rating, [data-page-rating]'));
  // Chapters with the mastery model end with one path instead (chapter-mastery.js).
  if (!window.ETBChapterMastery?.active) { if (endBefore) endBefore.before(endCard); else chapter.append(endCard); }
  if (endCard.previousElementSibling?.classList.contains('after-hook')) endCard.classList.add('after-hook');
  const quizAnchor = document.getElementById('chapter-practice-quiz');
  if (quizAnchor) endCard.querySelector('.read-end-go').href = '#chapter-practice-quiz';
  if (script?.dataset.next) endCard.querySelector('.read-end-actions').append(el('a', {class: 'read-end-next', href: script.dataset.next}, 'Next chapter →'));

  function readingTotals() {
    const done = sections.filter(isRead).length;
    const share = sections.length ? sections.reduce((sum, section) => sum + readShare(section), 0) / sections.length : 0;
    return {done, total: sections.length, share};
  }
  /* Reading unlocks practice (December 24, 2026). A concept's practice opens once its section is read, by time
     or because the student says so. Chapters started before the locks stay open (readingOpen, in
     chapter-mastery.js), and chapters without the mastery model have no locks. */
  const mastery = () => window.ETBChapterMastery?.active;
  let waitingPanel = null; // the locked practice showing in the side sheet
  const lockable = [];
  for (const panel of chapter.querySelectorAll('details.pp-panel')) {
    const owner = conceptSections.filter(({node}) => node.compareDocumentPosition(panel) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
    if (owner && panel.querySelector('iframe')) lockable.push({panel, owner});
  }
  const lockFor = panel => {
    const entry = lockable.find(entry => entry.panel === panel);
    return entry && mastery() && !mastery().snapshot().readingOpen && !isRead(entry.owner) ? entry : null;
  };
  function lockCard(entry, open) {
    const card = el('div', {class: 'practice-lock'});
    const title = el('p', {class: 'practice-lock-title', tabindex: '-1'}, 'Read this section first');
    const go = el('button', {type: 'button', class: 'dialog-done'}, 'Go to the section');
    go.addEventListener('click', () => {
      closePractice();
      if (location.hash === '#' + entry.owner.id) entry.owner.node.scrollIntoView();
      else location.hash = entry.owner.id;
    });
    const already = el('button', {type: 'button', class: 'dialog-done practice-lock-already'}, 'I’ve already read it');
    already.addEventListener('click', () => { setRead([entry.owner], true); open(); });
    const actions = el('div', {class: 'practice-lock-actions'});
    actions.append(go, already);
    card.append(title, el('p', {}, 'This practice opens once you’ve read about the idea. If you read it on paper or listened to it, just say so.'), actions);
    return card;
  }
  function refreshLocks() {
    const active = mastery();
    if (!active) return;
    for (const {panel} of lockable) {
      const lock = lockFor(panel);
      panel.toggleAttribute('data-locked', Boolean(lock));
      const show = panel.querySelector('.pp-show');
      if (show) show.textContent = lock ? 'Read to unlock' : 'Practice ▸';
      const card = panel.querySelector(':scope > .practice-lock');
      if (lock && !card) panel.querySelector('summary').after(lockCard(lock, () => {}));
      else if (!lock) card?.remove();
    }
    if (waitingPanel && !lockFor(waitingPanel)) openPractice(waitingPanel);
    const left = conceptSections.filter(section => !isRead(section));
    active.setReading({done: !left.length, left: left.length, mark: () => setRead(left, true),
      resume: left.length ? () => { if (location.hash === '#' + left[0].id) left[0].node.scrollIntoView(); else location.hash = left[0].id; } : null});
  }

  function refreshReading() {
    refreshLocks();
    const {done, total, share} = readingTotals();
    const minutes = Math.floor(reading.active / 60);
    bigReading.set(share, 'reading');
    sheet.querySelector('[data-big="reading"] b').textContent = `${Math.round(100 * share)}%`;
    sheet.querySelector('[data-big="reading"] .big-sub').textContent = `${done} of ${total} sections · ${minutes} min`;
    peekReading.set(share, 'reading');
    peek.querySelector('[data-peek="reading"] b').textContent = `${done} of ${total}`;
    endReading.set(share, 'reading');
    endCard.querySelector('[data-end="reading"] b').textContent = `${done} of ${total}`;
    const allRead = done === total;
    markChapterButton.textContent = allRead && chapterMarked() ? 'Chapter marked read ✓ · Undo' : allRead ? 'Chapter read ✓' : 'Mark the whole chapter read';
    markChapterButton.disabled = allRead && !chapterMarked();
    endMark.textContent = allRead && chapterMarked() ? 'Chapter marked read ✓ · Undo' : allRead ? 'Chapter read ✓' : 'I read this chapter';
    endMark.disabled = allRead && !chapterMarked();
    for (const row of rows) {
      const auto = row.sections.every(autoRead);
      const readNow = row.sections.every(isRead);
      const shareNow = row.sections.reduce((sum, section) => sum + readShare(section), 0) / row.sections.length;
      row.readRing.set(shareNow, 'reading', readNow);
      row.readNote = auto ? 'Read' : readNow ? 'Marked read' : shareNow > 0 ? 'Reading' : 'Not read';
      row.readButton.disabled = auto;
      row.readButton.setAttribute('aria-label', `${row.name}: ${auto ? 'read' : readNow ? 'marked read. Tap to unmark.' : 'not read yet. Tap to mark it read.'}`);
    }
    for (const {row, ring, title, note, button} of endMarks) {
      const auto = row.sections.every(autoRead);
      const readNow = row.sections.every(isRead);
      ring.set(row.sections.reduce((sum, section) => sum + readShare(section), 0) / row.sections.length, 'reading', readNow);
      title.textContent = readNow ? `${row.name} · ${auto ? 'Read' : 'Marked read'}` : `Done reading ${row.name}?`;
      note.textContent = readNow ? 'Next: practice this concept, or keep reading.' : 'The circle fills on its own as you read. You can also mark it yourself.';
      button.hidden = auto;
      button.textContent = readNow ? 'Undo' : 'I read this';
      button.classList.toggle('quiet', readNow);
    }
    for (const row of rows) row.sub.textContent = [row.practiceLabel, row.readNote].filter(Boolean).join(' · ');
    saveSummary();
  }

  /* ── Night mode: keep chapter text readable ─────────────────────────
     Chapters set many of their own colors (dark headings, light table rows, colored boxes), and those
     were chosen for a white page. In Night mode, any chapter text below normal reading contrast (4.5:1)
     gets a light or dark color to match what is behind it. Switching themes puts the original back. */
  const nightFixes = [];
  const rgba = value => {
    // Computed colors come as rgb()/rgba(), or as color(srgb r g b / a) with 0–1 channels (color-mix).
    const m = value?.match(/rgba?\(([^)]+)\)/) || value?.match(/color\(srgb ([^)]+)\)/);
    if (!m) return null;
    const scale = m[0].startsWith('color') ? 255 : 1;
    const [r, g, b, a = 1] = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return a < 0.5 ? null : [r * scale, g * scale, b * scale];
  };
  const lum = ([r, g, b]) => [r, g, b].map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  function behind(node) {
    for (let e = node; e && e !== document.documentElement; e = e.parentElement) {
      const style = getComputedStyle(e);
      const color = rgba(style.backgroundColor) || (/gradient/.test(style.backgroundImage) ? rgba(style.backgroundImage) : null);
      if (color) return lum(color);
    }
    return lum(rgba(getComputedStyle(document.body).backgroundColor) || [28, 41, 51]);
  }
  function fixNight() {
    for (const [node, value, priority] of nightFixes.splice(0)) {
      if (value) node.style.setProperty('color', value, priority);
      else node.style.removeProperty('color');
    }
    if (root.dataset.theme !== 'night') return;
    for (const node of chapter.querySelectorAll('*')) {
      if (node.closest('svg, iframe, .chapter-banner-art, .etb-title-watermark, .etb-hook, mark')) continue;
      if (![...node.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) continue;
      const fg = rgba(getComputedStyle(node).color);
      if (!fg) continue;
      const a = lum(fg);
      const b = behind(node);
      if ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5) continue;
      nightFixes.push([node, node.style.getPropertyValue('color'), node.style.getPropertyPriority('color')]);
      node.style.setProperty('color', b < 0.18 ? '#eef4f4' : '#1d2730', 'important');
    }
  }
  new MutationObserver(() => requestAnimationFrame(fixNight)).observe(root, {attributes: true, attributeFilter: ['data-theme']});
  requestAnimationFrame(fixNight);

  /* ── How the Homework Works ───────────────────────────────────────
     One guide (it replaced "How to Finish the Homework" and "How to Get a Perfect Score" on December 10,
     2026). Students who optimize for the Canvas score should find that the quickest path to it is the path
     through learning. Keep it true to what the code does: the mastery rules are in reader/chapter-mastery.js
     (EDCOR 310 Chapter 1) and the readiness check is engine/readiness.js in practice-engines. When either
     changes, change this text with it. */
  const guides = sheet.querySelector('.sheet-guides');
  const readyFrame = () => document.querySelector('iframe[src*="precise-practice.html"][src*="concept=ready"]');
  const studyTips = `<h4>How to Study So It Sticks</h4><ul>
<li><b>Answer before you look.</b> A guess made just to see the answer uses up your first try and teaches you less than a real attempt.</li>
<li><b>When you miss one, stop.</b> Read the explanation and say to yourself why the right answer is right before you go on.</li>
<li><b>Mix it up.</b> Once a concept feels easy, switch to another one and come back to it later. Mixing feels harder than drilling one thing, and it’s what the quiz does.</li>
<li><b>Come back another day.</b> Do a few questions tomorrow. What you can still do a day later is what you’ll be able to do on the quiz.</li></ul>`;
  const why = `<h4>Why It Works This Way</h4><p>This book does not communicate with Canvas, but you may be required to complete the homework and submit it to Canvas. Your progress here is saved on this browser, and it runs on your honor.</p>
<p>Your quizzes in Canvas ask you to use these ideas on cases you haven’t seen before, so memorizing answers won’t get you a perfect score. Being able to think through a new case will. The practice is set up so the quickest way to finish is also the way that builds that skill.</p>
<p><b>Panini</b> are for fun, and they never change your circles. You earn minis for reading and practicing, bronze for Proficient, and silver for Mastered. They’re all in Pacini’s Deli, the sandwich at the top of the page.</p>`;
  function writeGuides(mode, need = 5) {
    if (!mode) { guides.replaceChildren(); return; }
    const steps = mode === 'mastery' ? `<ol>
<li><b>Read the chapter.</b> Reading a concept unlocks its practice. If you read it somewhere else, say so and the practice opens.</li>
<li><b>Practice each concept.</b> Get four new questions right in a row, with at least one from Tier 2 and one from Tier 3, and the concept is Proficient (green). A miss starts the count over. The Chapter Review at the end of the chapter mixes every concept and counts the same way.</li>
<li><b>Homework is complete when every concept is Proficient.</b> Every circle is green.</li>
<li><b>Take the Mastery Challenge.</b> It opens when every concept is Proficient. It’s ten Tier 3 questions. Get 9 or 10 right, and every concept becomes Mastered (blue), except one you missed. There’s also a pre-quiz before the first concept. It’s for no credit, so try it if you want to see what’s coming.</li></ol>
<p>Many chapters also have a written question at the end. Answer it in your own words, then grade yourself or have an AI grade it. If a chapter has one, you need it to finish mastering the chapter. You don’t need it for homework.</p>
<h4>What Counts</h4><ul>
<li><b>First tries on new questions.</b> Trying a question again still helps you learn, but it doesn’t add to your count or break it.</li>
<li><b>Harder questions.</b> Tier 1 alone can’t make a concept Proficient. Move up to Tiers 2 and 3 when Tier 1 feels easy.</li>
<li><b>You keep what you earn.</b> A wrong answer can start your count over, but it never lowers a level.</li></ul>` : `<ol>
<li><b>Read the chapter.</b> Each concept’s reading circle fills as you read. If you read a section somewhere else, mark it read.</li>
<li><b>Practice each concept.</b> Each concept’s practice suggests how many questions to do at each tier. Move up a tier when the one you’re on feels easy.</li>
<li><b>Pass the readiness check near the end of the chapter.</b> Get ${need} right in a row, and after each one, say honestly whether you could explain it without looking. A miss or a “Not yet” starts the count over.</li>
<li><b>Write the final reasoning task.</b> Passing the readiness check opens it. Check your answer against its rubric.</li></ol>
<h4>What Counts</h4><ul>
<li><b>Answers you could explain.</b> The readiness check counts a right answer only when you say you could explain it. Saying yes when you couldn’t gets you to the reasoning task sooner, but no closer to being ready for the quiz.</li>
<li><b>A real streak.</b> One miss starts the count over, so ${need} in a row is good evidence and not luck.</li>
<li><b>Earlier chapters.</b> When a chapter offers them, every other readiness question comes from an earlier chapter. Leave them switched on.</li>
<li><b>Suggested amounts.</b> The counts in each concept’s practice are a guide, not a grade.</li></ul>`;
    guides.innerHTML = `<details class="sheet-guide"><summary>How the Homework Works</summary>${steps}${why}${studyTips}</details>`;
  }

  // Practice as the drawer shows it. Every mode returns the same shape:
  // {mode, share 0–1, tone, status, done, next: {label, go} | null, concepts: Map(number → {share, tone, label, open})}
  // By level number; level 1 is retired (see chapter-mastery.js).
  const levelTones = ['none', 'none', 'started', 'proficient', 'mastered'];
  function practiceFromMastery(snap) {
    const concepts = new Map();
    let total = 0;
    for (const concept of snap.concepts) {
      const share = snap.fills[concept.level];
      total += share;
      concepts.set(concept.number, {share, tone: levelTones[concept.level], label: snap.levels[concept.level], open: () => goPractice(concept.number)});
    }
    const count = snap.concepts.length || 1;
    const ready = snap.concepts.filter(concept => concept.level >= 3).length;
    const allMastered = snap.concepts.every(concept => concept.level === 4);
    const top = allMastered ? 4 : Math.min(3, Math.max(0, ...snap.concepts.map(concept => concept.level)));
    const legendary = Boolean(read(`etb:legendary:${script?.dataset.book}:${chapterNumber}`, null)?.earned);
    const statusText = legendary ? 'This chapter is Legendary'
      : snap.mastered ? 'Chapter mastered'
      : snap.homeworkComplete ? 'Homework complete · the Mastery Challenge is open'
      : `Homework in progress · ${ready} of ${snap.concepts.length} concepts proficient`;
    let next = null;
    const behind = snap.concepts.find(concept => concept.level < 3);
    const quiz = document.getElementById('chapter-practice-quiz');
    const frq = (document.querySelector('#pp-frq-wrap') || document.querySelector('.etb-frq'));
    if (behind) next = {label: `Next up: ${behind.name} practice →`, go: () => goPractice(behind.number)};
    else if (!allMastered && quiz) next = {label: 'Next up: the Mastery Challenge →', go: () => { setSheet(window.matchMedia('(min-width: 1280px)').matches); location.hash = 'chapter-practice-quiz'; }};
    return {
      mode: 'mastery', share: legendary ? 1 : total / count, tone: legendary ? 'legendary' : levelTones[top], status: statusText,
      done: snap.homeworkComplete, mastered: snap.mastered, next, concepts,
      label: `${ready} of ${snap.concepts.length} concepts proficient`, key: true,
      // For the Mastery Tracker summary, so a My Data export can list each concept's level.
      list: snap.concepts.map(concept => ({n: concept.number, name: concept.name, level: snap.levels[concept.level]})),
      paninis: snap.energy || 0
    };
  }

  /* Chapters without the mastery pilot: read the practice engine's own saved state for this bank,
     so the drawer can show the readiness check and how much suggested practice is done. */
  let practiceInfo = null;
  let practiceLoading = null;
  function loadPractice() {
    const frame = readyFrame() || document.querySelector('iframe[src*="precise-practice.html"]');
    if (!frame || practiceLoading) return practiceLoading;
    const src = new URL(frame.getAttribute('src'), location.href);
    const bankId = src.searchParams.get('bank');
    if (!/^[a-z0-9-]+$/.test(bankId || '')) return null;
    practiceLoading = new Promise((resolve, reject) => {
      if (window.PP_BANKS?.[bankId]) { resolve(); return; }
      window.PP_BANKS ||= {};
      const tag = el('script', {src: new URL(`banks/${bankId}.js`, src).href});
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.append(tag);
    }).then(() => {
      const bank = window.PP_BANKS[bankId];
      if (!bank) return;
      practiceInfo = {bankId, bank, key: `pp:${bankId}:${bank.storage_version || 1}`};
      render();
    }).catch(() => {});
    return practiceLoading;
  }
  function openPanelFor(frame) {
    const name = frame?.closest('details.pp-panel, .pp-ready')?.querySelector('.pp-name')?.textContent.trim() || 'Readiness Check';
    setSheet(window.matchMedia('(min-width: 1280px)').matches && !sheet.hidden);
    if (location.hash !== '#practice') location.hash = 'practice';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      [...document.querySelectorAll('.practice-list button')].find(b => b.textContent.trim() === name)?.click();
    }));
  }
  function practiceFromEngine() {
    const {bank, key} = practiceInfo;
    const data = read(key, {});
    const goals = bank.settings?.goals || {1: 10, 2: 5, 3: 3};
    const need = bank.readiness?.streak || 5;
    const ready = data.ready || {};
    const hasReady = !!readyFrame();
    const concepts = new Map();
    let total = 0;
    let first = null;
    for (const frame of document.querySelectorAll('iframe[src*="precise-practice.html"]')) {
      const number = Number(new URL(frame.getAttribute('src'), location.href).searchParams.get('concept'));
      const concept = bank.concepts?.find(c => Number(c.number) === number);
      if (!concept) continue;
      const tiers = [1, 2, 3, 4].filter(t => concept.activities?.some(a => a.tier === t));
      const done = data.concepts?.[concept.id]?.counts || {};
      const shares = tiers.map(t => Math.min(1, (done[t] || 0) / (goals[t] || 5)));
      const share = shares.length ? shares.reduce((a, b) => a + b, 0) / shares.length : 0;
      total += share;
      if (!first && share < 1) first = {frame, name: concept.name};
      const detail = tiers.map(t => `T${t} ${Math.min(done[t] || 0, goals[t] || 5)}/${goals[t] || 5}`).join(' · ');
      concepts.set(number, {share, tone: share >= 1 ? 'proficient' : share > 0 ? 'started' : 'none', label: detail, open: () => openPanelFor(frame)});
    }
    // Suggested practice until the readiness check is passed; passing it fills the circle.
    const share = ready.unlocked ? 1 : concepts.size ? total / concepts.size : 0;
    const percent = Math.floor(100 * share);
    const statusText = !hasReady ? `Suggested practice: ${percent}% done`
      : ready.unlocked ? 'Readiness check passed · the final reasoning task is open'
      : ready.started || ready.streak ? `Readiness check: ${ready.streak || 0} of ${need} in a row`
      : `Readiness check not started · suggested practice ${percent}% done`;
    const frq = (document.querySelector('#pp-frq-wrap') || document.querySelector('.etb-frq'));
    let next = null;
    if (ready.unlocked && frq) next = {label: 'Next up: the final reasoning task →', go: () => { setSheet(window.matchMedia('(min-width: 1280px)').matches); location.hash = frq.id || 'free-response'; }};
    else if (hasReady && !ready.unlocked && (ready.started || ready.streak || !first)) next = {label: 'Next up: the readiness check →', go: () => openPanelFor(readyFrame())};
    else if (first) next = {label: `Next up: ${first.name} practice →`, go: () => openPanelFor(first.frame)};
    return {
      mode: 'readiness', share, tone: share >= 1 ? 'proficient' : share > 0 ? 'started' : 'none', status: statusText,
      done: Boolean(ready.unlocked), mastered: false, next, concepts, need,
      label: hasReady ? (ready.unlocked ? 'Readiness check passed' : `${percent}% of suggested practice`) : `${percent}% of suggested practice`
    };
  }
  function practiceNow() {
    const mastery = window.ETBChapterMastery?.active;
    if (mastery) return practiceFromMastery(mastery.snapshot());
    if (practiceInfo) return practiceFromEngine();
    const hasPractice = Boolean(document.querySelector('iframe[src*="precise-practice.html"]'));
    if (hasPractice) loadPractice();
    return {
      mode: hasPractice ? 'loading' : 'none', share: 0, tone: 'none', concepts: new Map(), next: null, done: false, mastered: false,
      status: hasPractice ? 'Loading your practice…' : 'This chapter’s practice isn’t set up yet. Use the self-checks in the chapter.',
      label: hasPractice ? 'Loading…' : 'No practice yet'
    };
  }

  let guideMode;
  let latest = null;
  function render() {
    const practice = practiceNow();
    latest = practice;
    const percent = Math.floor(100 * practice.share);
    headerRing.set(practice.share, practice.tone);
    bigPractice.set(practice.share, practice.tone);
    peekPractice.set(practice.share, practice.tone);
    endPractice.set(practice.share, practice.tone);
    sheet.querySelector('[data-big="practice"] b').textContent = practice.mode === 'none' ? '—' : `${percent}%`;
    sheet.querySelector('[data-big="practice"] .big-sub').textContent = practice.label;
    peek.querySelector('[data-peek="practice"] b').textContent = practice.mode === 'none' ? '—' : `${percent}%`;
    endCard.querySelector('[data-end="practice"] b').textContent = practice.mode === 'none' ? '—' : `${percent}%`;
    status.textContent = practice.status;
    status.dataset.done = String(practice.done);
    nextUp.hidden = !practice.next;
    if (practice.next) { nextUp.textContent = practice.next.label; nextUp.onclick = practice.next.go; }
    peek.querySelector('.peek-next').textContent = practice.next ? practice.next.label.replace(/ →$/, '') : practice.status;
    const ringLabel = practice.mode === 'mastery' ? `${percent}% of practice, ${practice.label}`
      : practice.mode === 'readiness' ? practice.label : practice.status;
    progressButton.setAttribute('aria-label', `Your progress: ${ringLabel}`);
    progressButton.title = `Your progress: ${ringLabel}`;
    for (const row of rows) {
      const concept = practice.concepts.get(practiceFor.get(row.sections[0].id)) || null;
      row.practiceButton.hidden = !concept;
      row.practiceLabel = concept ? concept.label : '';
      if (concept) {
        row.practiceRing.set(concept.share, concept.tone);
        row.openPractice = concept.open;
        row.practiceButton.setAttribute('aria-label', `${row.name} practice: ${concept.label}. Open its practice.`);
      }
    }
    sheet.querySelector('.by-cols').hidden = !practice.concepts.size;
    const key = sheet.querySelector('.ring-key');
    key.hidden = practice.mode !== 'mastery' && practice.mode !== 'readiness';
    if (guideMode !== practice.mode) {
      guideMode = practice.mode;
      key.innerHTML = practice.mode === 'mastery'
        ? ['none|Not Practiced', 'started|Practiced', 'proficient|Proficient', 'mastered|Mastered', ...(read(`etb:legendary:${script?.dataset.book}:${chapterNumber}`, null)?.earned ? ['legendary|Legendary'] : [])].map(item => `<span data-tone="${item.split('|')[0]}">${item.split('|')[1]}</span>`).join('')
        : ['none|Not started', 'started|In progress', 'proficient|Suggested practice done'].map(item => `<span data-tone="${item.split('|')[0]}">${item.split('|')[1]}</span>`).join('');
      writeGuides(practice.mode === 'mastery' ? 'mastery' : practice.mode === 'readiness' ? 'readiness' : null, practice.need);
    }
    refreshReading();
  }

  // The chapter's summary for the Mastery Tracker page.
  let readBefore = null;
  function saveSummary() {
    if (!latest) return;
    const {done, total, share} = readingTotals();
    write(summaryKey, {
      v: 1, title: chapterTitle, updated: new Date().toISOString(), active: reading.active,
      reading: {done, total, share: Number(share.toFixed(3))},
      practice: {mode: latest.mode, share: Number(latest.share.toFixed(3)), tone: latest.tone, label: latest.label, done: latest.done, mastered: latest.mastered,
        // Minis: what practice earned, plus three for each section read.
        ...(latest.list ? {concepts: latest.list, paninis: latest.paninis + 3 * done} : {})}
    });
    if (done !== readBefore) { readBefore = done; document.dispatchEvent(new Event('etb:panini')); } // reading earns minis
  }

  document.addEventListener('etb:progress', () => requestAnimationFrame(render));
  // The practice panels are frames on this site, so their saves reach this page as storage events.
  addEventListener('storage', event => {
    if (event.key === chapterReadKey) { refreshReading(); return; }
    if (!practiceInfo || event.key !== practiceInfo.key) return;
    if (peeking && borrowed) { peeking = false; setRecall(); }
    requestAnimationFrame(render);
  });

  /* ── Practice in a side sheet: small by default, with Expand ─────── */
  const practiceSheet = el('aside', {class: 'reader-sheet practice-sheet', id: 'practice-sheet', 'aria-labelledby': 'practice-sheet-title', hidden: ''});
  practiceSheet.innerHTML = `
<div class="sheet-head"><div><p class="sheet-kicker"></p><h2 id="practice-sheet-title"></h2></div>
<div class="sheet-actions"><button type="button" class="sheet-expand" aria-pressed="false">Expand</button><button type="button" class="sheet-close" aria-label="Close practice">×</button></div></div>
<div class="sheet-frame"></div>`;
  document.querySelector('.workspace').append(practiceSheet);
  const scrim = el('div', {class: 'sheet-scrim', hidden: ''});
  document.body.append(scrim);
  const expand = practiceSheet.querySelector('.sheet-expand');
  let borrowed = null;
  function setExpanded(on) {
    practiceSheet.classList.toggle('expanded', on);
    expand.setAttribute('aria-pressed', String(on));
    expand.textContent = on ? 'Shrink' : 'Expand';
    scrim.hidden = !on;
    if (!practiceSheet.hidden) document.body.dataset.progress = on ? 'expanded' : 'open';
  }
  /* Remember first (Benjamin, December 26, 2026). While practice is open beside the chapter, the chapter fades, so
     students try to remember before they look. It comes back when they miss one, because that's when rereading
     helps, or when they ask for it. If they asked, it fades again after their next answer. On a phone, practice
     fills the screen, so there's nothing to fade. */
  const recall = el('button', {type: 'button', class: 'recall-peek', hidden: ''});
  recall.innerHTML = 'Try to remember first. <b>Show the chapter</b>';
  document.body.append(recall);
  let peeking = false;
  let watching = null;
  function setRecall() {
    let missed = false;
    try { missed = Boolean(borrowed?.frame.contentDocument?.querySelector('#pp-activity :is(.pp-bad, .pp-no)')); } catch { /* frame not ready */ }
    const on = Boolean(borrowed) && !peeking && !missed;
    document.body.toggleAttribute('data-recall', on);
    recall.hidden = !on;
    if (!on) return;
    const {left, width} = chapter.getBoundingClientRect(); // centered on the part of the chapter still showing
    recall.style.left = `${(left + Math.min(left + width, practiceSheet.getBoundingClientRect().left)) / 2}px`;
  }
  function watchPractice() {
    watching?.disconnect();
    const page = borrowed?.frame.contentDocument;
    if (!page?.body) return;
    watching = new MutationObserver(setRecall);
    watching.observe(page.body, {childList: true, subtree: true});
    setRecall();
  }
  function lookBack(event) {
    if (!document.body.hasAttribute('data-recall')) return;
    event.preventDefault();
    event.stopPropagation();
    peeking = true;
    setRecall();
  }
  recall.addEventListener('click', lookBack);
  chapter.addEventListener('click', lookBack, {capture: true}); // the faded text is one big button
  function closePractice() {
    waitingPanel = null;
    practiceSheet.querySelector('.practice-lock')?.remove();
    if (borrowed) { borrowed.marker.replaceWith(borrowed.frame); borrowed.opener.focus({preventScroll: true}); borrowed = null; }
    watching?.disconnect();
    setRecall();
    setExpanded(false);
    practiceSheet.hidden = true;
    if (sheet.hidden) document.body.dataset.progress = 'closed';
  }
  function openPractice(panel) {
    const iframe = panel.querySelector('iframe');
    if (!iframe) return;
    closePractice();
    setSheet(false);
    practiceSheet.querySelector('.sheet-kicker').textContent = panel.querySelector('.pp-kicker')?.textContent.trim() || 'Practice';
    practiceSheet.querySelector('h2').textContent = panel.querySelector('.pp-name')?.textContent.trim() || '';
    const lock = lockFor(panel);
    if (lock) {
      waitingPanel = panel;
      practiceSheet.querySelector('.sheet-frame').append(lockCard(lock, () => {}));
      practiceSheet.hidden = false;
      document.body.dataset.progress = 'open';
      practiceSheet.querySelector('.practice-lock-title').focus({preventScroll: true});
      return;
    }
    const marker = document.createComment('practice frame');
    iframe.before(marker);
    iframe.loading = 'eager';
    practiceSheet.querySelector('.sheet-frame').append(iframe);
    borrowed = {frame: iframe, marker, opener: panel.querySelector('summary')};
    peeking = false;
    iframe.addEventListener('load', watchPractice, {once: true});
    setRecall();
    practiceSheet.hidden = false;
    document.body.dataset.progress = 'open';
    practiceSheet.querySelector('.sheet-close').focus({preventScroll: true});
  }
  for (const panel of chapter.querySelectorAll('details.pp-panel')) {
    const summary = panel.querySelector('summary');
    const show = summary?.querySelector('.pp-show');
    if (show) show.textContent = 'Practice ▸';
    summary?.addEventListener('click', event => {
      if (chapter.hidden || !panel.closest('.etb.reader')) return; // the Practice tab keeps its own view
      event.preventDefault();
      openPractice(panel);
    });
  }
  expand.addEventListener('click', () => setExpanded(!practiceSheet.classList.contains('expanded')));
  scrim.addEventListener('click', () => setExpanded(false));
  practiceSheet.querySelector('.sheet-close').addEventListener('click', closePractice);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || practiceSheet.hidden || document.querySelector('dialog[open]')) return;
    if (practiceSheet.classList.contains('expanded')) setExpanded(false); else closePractice();
  });
  addEventListener('hashchange', () => { if (location.hash === '#practice' || location.hash === '#resources') closePractice(); });
  progressButton.addEventListener('click', () => { if (!practiceSheet.hidden) closePractice(); }, {capture: true});

  /* Active reading time: counts only while the page is visible and the reader has
     scrolled, typed, pointed, or touched in the last two minutes, or audio is playing. */
  let lastActivity = Date.now();
  for (const type of ['scroll', 'keydown', 'pointermove', 'pointerdown', 'touchstart', 'wheel']) {
    addEventListener(type, () => { lastActivity = Date.now(); }, {passive: true});
  }
  let ticks = 0;
  setInterval(() => {
    const listening = [...document.querySelectorAll('audio')].some(audio => !audio.paused);
    const active = document.visibilityState === 'visible' && !chapter.hidden &&
      (listening || Date.now() - lastActivity < 120000);
    if (!active) return;
    reading.active += 1;
    const section = currentSection();
    if (section) reading.sections[section.id] = (reading.sections[section.id] || 0) + 1;
    reading.updated = new Date().toISOString();
    if (++ticks % 10 === 0) write(readingKey, reading);
    if (ticks % 5 === 0) { if (!sheet.hidden) render(); else refreshReading(); }
  }, 1000);
  addEventListener('pagehide', () => { write(readingKey, reading); saveSummary(); });

  /* ── Chapter pill: Previous / this chapter / Next (December 24, 2026) ──
     Hidden while the reader scrolls down, so it never sits on the text being read. It comes back on
     scrolling up and at the bottom of the page. It stays away from the title card, the dark opening,
     the Practice and Resources tabs, and anything open on top. See docs/CHAPTER-NAVIGATION-STANDARD.md. */
  const pill = el('nav', {class: 'chapter-pill', 'aria-label': 'Previous and next chapter'});
  const {previous: previousUrl, next: nextUrl} = script?.dataset || {};
  if (previousUrl) pill.append(el('a', {href: previousUrl, 'aria-label': 'Previous chapter'}, '‹ Previous'));
  pill.append(el('span', {}, /^\d+$/.test(chapterNumber) ? `Chapter ${chapterNumber}` : 'Introduction'));
  if (nextUrl) pill.append(el('a', {href: nextUrl, 'aria-label': 'Next chapter'}, 'Next ›'));
  if (previousUrl || nextUrl) document.body.append(pill);
  const titleCard = chapter.querySelector('.etb-title-card');
  const smallScreen = matchMedia('(max-width: 850px)');
  let pillY = scrollY;
  let pillWanted = false;
  function placePill() {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
    if (atEnd || scrollY < pillY - 12) pillWanted = true;
    else if (scrollY > pillY + 6) pillWanted = false;
    if (Math.abs(scrollY - pillY) > 12 || (scrollY > pillY + 6)) pillY = scrollY;
    const blocked = chapter.hidden || titleCard.getBoundingClientRect().bottom > 0
      || 'dark' in root.dataset || 'staged' in root.dataset
      || !sheet.hidden || !practiceSheet.hidden || header.classList.contains('more-open')
      || (smallScreen.matches && !outline.hidden) || document.querySelector('dialog[open]');
    // Sit just above the audio player when it is open.
    const player = document.querySelector('.etb-ap.is-open');
    pill.style.setProperty('--pill-lift', `${player ? player.offsetHeight : 0}px`);
    pill.classList.toggle('is-shown', !blocked && (pillWanted || pill.contains(document.activeElement)));
  }
  // Opening a sheet, the outline, a dialog, or the audio player changes the page without a scroll.
  new MutationObserver(records => { if (records.some(record => !pill.contains(record.target))) paint(); })
    .observe(document.body, {subtree: true, attributes: true, attributeFilter: ['hidden', 'open', 'class']});

  /* ── Wire up ─────────────────────────────────────────────────────── */
  let pending = false;
  function paint() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; sequence(); follow(); tuck(); placePill(); });
  }
  addEventListener('scroll', paint, {passive: true});
  addEventListener('resize', paint);
  addEventListener('hashchange', () => { shown = undefined; paint(); });
  phone.addEventListener('change', placeTools);
  placeTools();
  applyHook();
  render();
})();
