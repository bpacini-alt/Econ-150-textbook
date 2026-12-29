/* Legendary runs (December 24, 2026). The rules are in PROJECT-PRIORITIES.md, "The ladder and Legendary: revised."

   A unit review page with <section id="legendary" data-book="learning" data-unit="1"> gets a board of the
   unit's chapters. Runs open once every concept in the unit is Mastered, and stay open. A run is for one
   chapter: nine Tier 3 questions mixed across the unit, then one Tier 4 case from that chapter. The nine have to
   be perfect (the run ends at the first miss, with the explanation), and the case needs 9 of its 10 points.
   A medal is permanent. Chapters can be done in any order.

   Between the nine and the case comes the boss intro (Benjamin approved it December 24, 2026). About one run in
   four, the ninth right answer first pretends to be wrong. That only ever happens on a right answer to the last
   question. A real miss shows the right answer immediately, so nobody waits for a joke that isn't coming.

   The cases, chapters, and concept numbers come from practice/banks/<unit bank>.js (window.PP_LEGENDARY), built by
   practice-engines/tools/build_legendary.py. The Tier 3 questions come from the chapter banks.

   Saved in this browser (My Data exports all of it):
     etb:legendary:<book>:<chapter>   {v, earned}   the medal, kept with its chapter
     etb:legendary-units:<book>       {v, open}     when each unit's runs opened
     etb:chapter-mastery:...          run questions are added to the chapter's "seen" list
     etb:log:<book>:v1                one line per answer, kind "l"
   A run in progress is in sessionStorage, so a reload doesn't lose it.

   ?try=1 opens every run without the unlock and saves nothing. It's for checking the page. */
(() => {
  'use strict';
  const root = document.getElementById('legendary');
  if (!root) return;
  const {book, unit} = root.dataset;
  const data = window.PP_LEGENDARY?.[`${book}:${unit}`];
  if (!data) { root.hidden = true; return; }

  const runLength = 9;
  const casePass = 9;
  const jokeOdds = 1 / 4;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The boss intro's last line. One is picked at random.
  const sendOffs = [
    'May your p-values be small and your courage statistically significant.',
    'Text your mother. Tell her you were brave.',
    'Many have entered. Most of them needed a snack afterward.',
    'Somewhere, a tiny violin is warming up. Prove it wrong.',
    'Your group project partners can’t help you now. To be fair, they never could.',
    'May your first instinct be right, and may you leave it alone.',
    'Breathe in. Breathe out. Stop rereading this sentence.',
    'If you fail, we’ll tell people it was the Wi-Fi.',
    'Somewhere, a freshman is telling your story by candlelight.',
    'Your ancestors are watching. They have notes.',
    'You trained for this. Or you clicked really fast. We’re about to find out.'
  ];
  const trying = new URLSearchParams(location.search).get('try') === '1';
  const medalKey = n => `etb:legendary:${book}:${n}`;
  const unitsKey = `etb:legendary-units:${book}`;
  const masteryKey = n => `etb:chapter-mastery:${book}:${n}:v1`;
  const logKey = `etb:log:${book}:v1`;
  const runKey = `legendary-run:${book}:${unit}${trying ? ':try' : ''}`;
  const tried = {}; // medals earned while trying the page out; never saved

  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ } };
  // Each book names its chapter pages its own way.
  const chapterPage = n => book === 'econ' ? `/Chapter${n}` : `/chapter${n}`;
  const chapterOf = n => data.chapters.find(chapter => chapter.n === Number(n));

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'text') node.textContent = value;
      else if (key === 'on') for (const [name, fn] of Object.entries(value)) node.addEventListener(name, fn);
      else if (key.startsWith('data-')) node.setAttribute(key, String(value));
      else if (value === true) node.setAttribute(key, '');
      else if (value !== false && value != null) node.setAttribute(key, value);
    }
    node.append(...children.filter(child => child != null));
    return node;
  }
  function shuffle(items) {
    const order = [...items];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  /* ---------- what the student has earned ---------- */

  function masteredIn(chapter) {
    const levels = read(masteryKey(chapter.n))?.levels || {};
    return chapter.concepts.filter(concept => levels[concept] === 4).length;
  }
  const proficientIn = chapter => {
    const levels = read(masteryKey(chapter.n))?.levels || {};
    return chapter.concepts.every(concept => levels[concept] >= 3);
  };
  const hasMedal = n => trying ? Boolean(tried[n]) : Boolean(read(medalKey(n))?.earned);
  function isOpen() {
    if (trying) return true;
    const saved = read(unitsKey);
    if (saved?.open?.[unit]) return true;
    // A chapter counts once its concepts are Mastered and its written question is answered, if it has one.
    if (!data.chapters.every(chapter => masteredIn(chapter) === chapter.concepts.length && read(`etb:summary:${book}:${chapter.n}`)?.practice?.mastered)) return false;
    write(unitsKey, {v: 1, open: {...saved?.open, [unit]: new Date().toISOString()}});
    return true;
  }
  function award(n) {
    if (trying) { tried[n] = true; return; }
    if (!hasMedal(n)) write(medalKey(n), {v: 1, earned: new Date().toISOString()});
  }
  function logAnswer(chapter, concept, tier, id, right, first) {
    if (trying) return;
    const saved = read(logKey);
    const log = saved?.v === 1 && Array.isArray(saved.entries) ? saved
      : {v: 1, fields: ['time', 'chapter', 'concept', 'tier', 'question', 'right', 'firstTry', 'kind'], entries: []};
    log.entries.push([Date.now(), chapter, concept, tier, id, right ? 1 : 0, first ? 1 : 0, 'l']);
    if (log.entries.length > 6000) log.entries.splice(0, log.entries.length - 6000);
    write(logKey, log);
  }
  function markSeen(n, id) {
    if (trying) return;
    const state = read(masteryKey(n));
    if (!state || !Array.isArray(state.seen) || state.seen.includes(id)) return;
    state.seen.push(id);
    write(masteryKey(n), state);
  }

  /* ---------- drawing a run ---------- */

  function loadBank(id) {
    window.PP_BANKS ||= {};
    if (window.PP_BANKS[id]) return Promise.resolve(window.PP_BANKS[id]);
    return new Promise((resolve, reject) => {
      const tag = el('script', {src: `/practice/banks/${id}.js`});
      tag.onload = () => window.PP_BANKS[id] ? resolve(window.PP_BANKS[id]) : reject(new Error(id));
      tag.onerror = () => { tag.remove(); reject(new Error(id)); };
      document.head.append(tag);
    });
  }
  const loadBanks = () => Promise.all(data.chapters.map(chapter => loadBank(chapter.bank)));

  function tierThree(chapter) {
    return window.PP_BANKS[chapter.bank].concepts.flatMap(concept => concept.activities
      .filter(activity => activity.tier === 3 && (activity.type || activity.kind) === 'choice')
      .flatMap(activity => activity.items || [])
      .filter(item => Array.isArray(item.options) && Number.isInteger(item.answer))
      .map(item => ({chapter: chapter.n, concept: Number(concept.number), item})));
  }
  function wasTried(chapter) {
    const bank = window.PP_BANKS[chapter.bank];
    const seen = read(masteryKey(chapter.n))?.seen || [];
    const attempts = read(`pp:${chapter.bank}:${bank.storage_version || 1}`)?.attempts || {};
    return id => seen.includes(id) || attempts[id] > 0;
  }
  // One question from every chapter, then extras from the chapter being earned. New questions come first.
  function draw(n) {
    const slots = data.chapters.map(chapter => chapter.n);
    while (slots.length < runLength) slots.push(n);
    const used = new Set();
    const questions = slots.slice(0, runLength).map(number => {
      const chapter = chapterOf(number);
      const old = wasTried(chapter);
      const pool = tierThree(chapter).filter(question => !used.has(question.item.id));
      const fresh = pool.filter(question => !old(question.item.id));
      const pick = shuffle(fresh.length ? fresh : pool)[0];
      used.add(pick.item.id);
      return {chapter: number, id: pick.item.id, order: shuffle(pick.item.options.map((_, i) => i))};
    });
    const lastCase = run?.chapter === n ? run.caseId : null;
    const cases = data.cases.filter(item => item.chapter === n);
    const others = cases.filter(item => item.id !== lastCase);
    const chosen = shuffle(others.length ? others : cases)[0];
    return {chapter: n, questions: shuffle(questions), at: 0, caseId: chosen.id,
      orders: chosen.steps.map(step => step.options ? shuffle(step.options.map((_, i) => i)) : null)};
  }

  let run = null;
  function saveRun() {
    try {
      if (run) sessionStorage.setItem(runKey, JSON.stringify(run));
      else sessionStorage.removeItem(runKey);
    } catch { /* the run stays in this page */ }
  }
  function savedRun() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(runKey));
      return saved && chapterOf(saved.chapter) && data.cases.some(item => item.id === saved.caseId) ? saved : null;
    } catch { return null; }
  }

  /* ---------- pieces ---------- */

  const cup = '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5.5H4.2c0 3 1.2 4.6 3.4 5M17 5.5h2.8c0 3-1.2 4.6-3.4 5M12 14v3M8.5 20h7M10 17h4l.8 3H9.2L10 17Z"/>';
  function medal(chapter, large) {
    const earned = hasMedal(chapter.n);
    const span = el('span', {class: `lg-medal${earned ? ' lg-earned' : ''}${large ? ' lg-large' : ''}`, 'aria-hidden': 'true'});
    if (earned) span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${cup}</svg>`;
    else {
      const share = trying ? 1 : masteredIn(chapter) / chapter.concepts.length;
      span.innerHTML = `<svg viewBox="0 0 44 44"><circle class="lg-track" cx="22" cy="22" r="19"/><circle class="lg-fill" cx="22" cy="22" r="19" pathLength="100" stroke-dasharray="${100 * share} 100" transform="rotate(-90 22 22)"/></svg>`;
      span.append(el('b', {text: chapter.n}));
    }
    return span;
  }
  const button = (text, fn, quiet) => el('button', {type: 'button', class: quiet ? 'lg-quiet' : 'lg-go', text, on: {click: fn}});
  const heading = text => el('h3', {class: 'lg-h', tabindex: '-1', text});
  function show(...nodes) {
    if (full.open) full.close();
    root.replaceChildren(...(trying ? [el('p', {class: 'lg-try', text: 'Trying it out: every run is open, and nothing is saved.'})] : []), ...nodes);
  }
  /* A run fills the screen (Benjamin, December 26, 2026). It stays in one dialog from the first question to the end. */
  const full = el('dialog', {class: 'lg-full'});
  const inside = el('div', {class: 'lg-full-in'});
  full.append(inside);
  full.addEventListener('cancel', event => { event.preventDefault(); board(true); });
  function showRun(...nodes) {
    inside.replaceChildren(...nodes);
    full.scrollTop = 0;
    if (full.open) return;
    root.replaceChildren(full);
    full.showModal();
  }
  function focusOn(node) {
    node.focus({preventScroll: true});
    if (!full.open) root.scrollIntoView({block: 'start'});
  }

  /* ---------- the board ---------- */

  function board(focus) {
    const open = isOpen();
    // It's a mystery until it opens (Benjamin, December 26, 2026). The page says nothing about what's inside.
    if (!open) {
      show(el('h2', {class: 'lg-title lg-mystery', id: 'legendary-title', tabindex: '-1', 'aria-label': 'Something is locked'}, el('span', {'aria-hidden': 'true', text: '?'})),
        el('p', {class: 'lg-lead', text: 'Not yet.'}));
      return;
    }
    const count = data.chapters.filter(chapter => hasMedal(chapter.n)).length;
    const title = el('h2', {class: 'lg-title', id: 'legendary-title', tabindex: '-1', text: 'Legendary'});
    const status = count === data.chapters.length ? 'Every chapter in this unit is Legendary.'
      : `${count} of ${data.chapters.length} chapters are Legendary. Pick a chapter to start a run.`;
    const list = el('ul', {class: 'lg-board'});
    for (const chapter of data.chapters) {
      const earned = hasMedal(chapter.n);
      const detail = earned ? 'Legendary' : 'Start a run';
      const body = [medal(chapter), el('span', {class: 'lg-name'}, el('b', {text: `Chapter ${chapter.n}`}), el('span', {text: chapter.title}), el('i', {text: detail}))];
      list.append(el('li', {}, el('button', {type: 'button', class: 'lg-chapter', on: {click: () => intro(chapter)}}, ...body)));
    }
    const left = savedRun();
    show(title, el('p', {class: 'lg-lead', text: 'The hardest medal in the book. It doesn’t count toward your homework, and most runs won’t make it.'}),
      left ? el('p', {class: 'lg-actions lg-waiting'}, button(`Go back to your Chapter ${left.chapter} run`, () => { run = left; loadBanks().then(question); })) : null,
      el('p', {class: 'lg-status', text: status}), list,
      el('details', {class: 'lg-rules'}, el('summary', {text: 'How a Run Works'}), el('ul', {},
        el('li', {text: `Answer nine Tier 3 questions from across the unit. One miss ends the run.`}),
        el('li', {text: `Then solve one long case from the chapter you picked. You need ${casePass} of its 10 points.`}),
        el('li', {text: 'If you don’t make it, you lose nothing. Try again as often as you like.'}),
        el('li', {text: 'Once you earn a medal, it’s yours for good.'}))));
    if (focus) focusOn(title);
  }

  function intro(chapter) {
    const h = heading(`Chapter ${chapter.n}: ${chapter.title}`);
    const note = el('p', {role: 'status'});
    const start = button('Start the run', async () => {
      start.disabled = true;
      note.textContent = 'Getting your questions…';
      try {
        await loadBanks();
        run = draw(chapter.n);
        saveRun();
        question();
      } catch (error) {
        console.error(error);
        start.disabled = false;
        note.textContent = 'The questions didn’t load. Check your connection and try again.';
      }
    });
    show(medal(chapter, true), h,
      el('p', {text: `Nine Tier 3 questions from across the unit, then one case from this chapter. Get all nine right and at least ${casePass} of 10 points on the case.`}),
      hasMedal(chapter.n) ? el('p', {text: 'You already have this medal. Running it again can’t take it away.'}) : null,
      el('div', {class: 'lg-actions'}, start, button('Back', () => board(true), true)), note);
    focusOn(h);
  }

  /* ---------- the nine questions ---------- */

  function progress(at) {
    const list = el('ol', {class: 'lg-dots', 'aria-hidden': 'true'});
    for (let i = 0; i <= runLength; i++) list.append(el('li', {class: `${i < at ? 'lg-on' : i === at ? 'lg-now' : ''}${i === runLength ? ' lg-case-dot' : ''}`}));
    return list;
  }
  function quit() {
    return button('Quit this run', () => { run = null; saveRun(); board(true); }, true);
  }

  function question() {
    if (run.at >= runLength) { if (run.met) theCase(); else boss(); return; }
    const {chapter, id, order} = run.questions[run.at];
    const found = tierThree(chapterOf(chapter)).find(entry => entry.item.id === id);
    if (!found) { run = null; saveRun(); board(true); return; } // the question was removed from its bank
    const {item, concept} = found;
    const h = heading(`Question ${run.at + 1} of ${runLength}`);
    const fields = el('fieldset', {class: 'lg-q'}, el('legend', {text: item.prompt}));
    for (const i of order) fields.append(el('label', {}, el('input', {type: 'radio', name: 'q', value: i, required: true}), el('span', {text: item.options[i]})));
    const check = el('button', {type: 'submit', class: 'lg-go', text: 'Lock it in'});
    const actions = el('div', {class: 'lg-actions'}, check, quit());
    const form = el('form', {}, fields, actions);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (fields.disabled) return;
      const right = Number(new FormData(form).get('q')) === item.answer;
      logAnswer(chapter, concept, 3, id, right, !wasTried(chapterOf(chapter))(id));
      markSeen(chapter, id);
      fields.disabled = true;
      if (right) {
        run.at++;
        saveRun();
        const last = run.at === runLength;
        const reveal = joked => {
          const next = button(last ? 'Go to the case' : 'Next question', question);
          const words = joked ? [el('b', {class: 'lg-joke', text: 'Nah, jk bro. You’re killing it.'}), el('p', {text: `Nine for nine. ${item.why || ''}`})]
            : [el('b', {text: last ? 'Correct. That’s nine for nine.' : 'Correct.'}), el('p', {text: item.why || ''})];
          feedback.dataset.right = 'true';
          feedback.replaceChildren(...words);
          feedback.after(el('div', {class: 'lg-actions'}, next));
          next.focus();
        };
        const feedback = el('div', {class: 'lg-feedback', role: 'status'});
        actions.replaceWith(feedback);
        // Trying the page out, the first run always gets the joke, so it's easy to see.
        const joke = last && (trying && !tried.joke || Math.random() < jokeOdds);
        if (!joke) { reveal(false); return; }
        tried.joke = true;
        feedback.dataset.right = 'false';
        feedback.append(el('b', {text: 'Ooh. Not quite.'}), el('p', {text: 'The run ends here. You got 8 right before this one.'}));
        setTimeout(() => { if (feedback.isConnected) reveal(true); }, 2200);
        return;
      }
      const n = run.chapter;
      const reached = run.at;
      saveRunEnd();
      const title = heading('The run ends here');
      const where = chapterOf(chapter);
      actions.replaceWith(el('div', {class: 'lg-feedback', 'data-right': 'false'}, title,
        el('p', {text: `You got ${reached} right before this one.`}),
        el('p', {}, el('b', {text: 'Best answer: '}), item.options[item.answer]), el('p', {text: item.why || ''}),
        el('p', {}, el('a', {href: `${chapterPage(where.n)}#concept-${concept}`, text: `Review this idea in Chapter ${where.n}`}))),
        el('div', {class: 'lg-actions'}, button('Try another run', () => intro(chapterOf(n))), button('Back to the medals', () => board(true), true)));
      title.focus();
    });
    showRun(progress(run.at), h, form);
    focusOn(h);
  }
  // Keep the last case ID so the next run in the same chapter can use a different one.
  function saveRunEnd() {
    try { sessionStorage.removeItem(runKey); } catch { /* nothing saved */ }
  }

  /* ---------- the boss intro ---------- */

  // A full-screen dialog. The motion is all in the stylesheet, and every animation runs from hidden to the
  // finished screen, so with motion off (or after Skip) the finished screen is simply there.
  function boss() {
    const begin = button('Begin the case', () => dialog.close());
    const skip = el('button', {type: 'button', class: 'lg-skip', text: 'Skip', on: {click: () => {
      dialog.classList.add('lg-still');
      skip.hidden = true;
      begin.focus();
    }}});
    const title = el('h3', {id: 'lg-boss-title', class: 'lg-boss-title', tabindex: '-1', text: 'The Ultimate Challenge of Legendary Epicness'});
    const cupBox = el('div', {class: 'lg-boss-cup', 'aria-hidden': 'true'});
    cupBox.innerHTML = `<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${cup}</svg>`;
    const dialog = el('dialog', {class: 'lg-boss', 'aria-labelledby': 'lg-boss-title'},
      el('div', {class: 'lg-fuse', 'aria-hidden': 'true'}, ...Array.from({length: runLength}, () => el('i'))),
      el('div', {class: 'lg-embers', 'aria-hidden': 'true'}, ...Array.from({length: 10}, () => el('i'))),
      el('div', {class: 'lg-boss-in'}, cupBox, el('p', {class: 'lg-b1', text: 'Nine down.'}), el('p', {class: 'lg-b2', text: 'One case left.'}), title,
        el('p', {class: 'lg-b3', text: `In order to succeed, you will have to get ${casePass}/10 correct on the final scenario.`}),
        el('p', {class: 'lg-b4', text: sendOffs[Math.floor(Math.random() * sendOffs.length)]}),
        el('div', {class: 'lg-b5'}, begin)),
      skip);
    if (calm()) { dialog.classList.add('lg-still'); skip.hidden = true; }
    else setTimeout(() => { skip.hidden = true; if (document.activeElement === document.body || document.activeElement === skip) begin.focus(); }, 6400);
    dialog.addEventListener('close', () => {
      dialog.remove();
      if (!run) return;
      run.met = true;
      saveRun();
      theCase();
    });
    root.append(dialog);
    dialog.showModal(); // on top of the run
    title.focus();
  }

  /* ---------- the case ---------- */

  // A line graph for a case (practice-engines' "graph" field). The alt text carries the same numbers.
  function graph({x, y, lines, alt}) {
    const [width, height, left, top, right, bottom] = [560, 380, 68, 14, 14, 50];
    const px = v => left + v / x.max * (width - left - right);
    const py = v => height - bottom - v / y.max * (height - top - bottom);
    const figure = el('figure', {class: 'lg-graph'});
    const parts = [];
    for (let v = 0; v <= x.max; v += x.step) parts.push(`<path class="lg-grid" d="M${px(v)} ${top}V${height - bottom}"/><text x="${px(v)}" y="${height - bottom + 18}" text-anchor="middle">${v}</text>`);
    for (let v = 0; v <= y.max; v += y.step) parts.push(`<path class="lg-grid" d="M${left} ${py(v)}H${width - right}"/><text x="${left - 8}" y="${py(v) + 5}" text-anchor="end">${v}</text>`);
    parts.push(`<path class="lg-axis" d="M${left} ${top}V${height - bottom}H${width - right}"/>`);
    lines.forEach((line, i) => parts.push(`<path d="M${px(line.from[0])} ${py(line.from[1])}L${px(line.to[0])} ${py(line.to[1])}" fill="none" stroke="${line.color}" stroke-width="3" stroke-dasharray="${['none', '10 5', '3 4'][i]}"/>`));
    parts.push(`<text class="lg-label" x="${(left + width - right) / 2}" y="${height - 8}" text-anchor="middle">${x.label}</text>`,
      `<text class="lg-label" transform="translate(15 ${(top + height - bottom) / 2}) rotate(-90)" text-anchor="middle">${y.label}</text>`);
    figure.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img">${parts.join('')}</svg>`;
    figure.firstChild.setAttribute('aria-label', alt);
    const key = el('figcaption', {'aria-hidden': 'true'});
    lines.forEach((line, i) => {
      const item = el('span', {text: line.name});
      item.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 34 8"><path d="M0 4h34" stroke="${line.color}" stroke-width="3" stroke-dasharray="${['none', '10 5', '3 4'][i]}"/></svg>`);
      key.append(item);
    });
    figure.append(key);
    return figure;
  }

  const caseTests = item => `This case tests ${item.tests}.`;

  function stepFields(step, k, order) {
    const box = el('fieldset', {class: 'lg-step', 'data-kind': step.kind},
      el('legend', {}, el('b', {text: `${k + 1}. ${step.move}.`}), ' ', step.prompt));
    if (step.kind === 'mc' || step.kind === 'sata') {
      for (const i of order) {
        box.append(el('label', {}, el('input', {type: step.kind === 'mc' ? 'radio' : 'checkbox', name: `s${k}`, value: i}), el('span', {text: step.options[i]})));
      }
    } else if (step.kind === 'sort') {
      step.parts.forEach((part, j) => {
        const id = `lg-${k}-${j}`;
        const group = el('div', {class: 'lg-line', role: 'radiogroup', 'aria-labelledby': id}, el('p', {id, text: part.text}));
        const choices = el('div', {class: 'lg-pills'});
        step.labels.forEach((label, i) => choices.append(el('label', {}, el('input', {type: 'radio', name: `s${k}p${j}`, value: i}), el('span', {text: label}))));
        group.append(choices);
        box.append(group);
      });
    } else if (step.kind === 'order') {
      step.parts.forEach((part, j) => {
        const select = el('select', {name: `s${k}p${j}`}, el('option', {value: '', text: '–'}));
        step.labels.forEach((label, i) => select.append(el('option', {value: i, text: label})));
        box.append(el('label', {class: 'lg-order'}, select, el('span', {text: part.text})));
      });
    } else {
      box.append(el('label', {class: 'lg-order'}, el('input', {type: 'text', inputmode: 'decimal', name: `s${k}`, autocomplete: 'off'}), el('span', {text: 'Type a number'})));
    }
    return box;
  }
  function answered(step, k, form) {
    if (step.parts) return step.parts.every((_, j) => (form.get(`s${k}p${j}`) ?? '') !== '');
    return form.getAll(`s${k}`).some(value => String(value).trim() !== '');
  }
  // The share of a step's 2 points. Select-all: right picks minus wrong picks, never below zero
  // (the same rule tools/tier4.py uses).
  function score(step, k, form) {
    if (step.parts) return step.parts.filter((part, j) => Number(form.get(`s${k}p${j}`)) === part.answer).length / step.parts.length;
    if (step.kind === 'num') return Math.abs(Number(String(form.get(`s${k}`)).replace(/[^0-9.-]/g, '')) - step.numeric) < 0.005 ? 1 : 0;
    const picks = form.getAll(`s${k}`).map(Number);
    if (step.kind === 'mc') return picks[0] === step.answer ? 1 : 0;
    const hits = picks.filter(i => step.answer.includes(i)).length;
    return Math.max(0, 2 * hits - picks.length) / step.answer.length;
  }
  const points = value => String(Math.round(value * 10) / 10);

  function stepFeedback(step, k, form, share) {
    const list = el('ul');
    if (step.parts) {
      step.parts.forEach((part, j) => {
        const ok = Number(form.get(`s${k}p${j}`)) === part.answer;
        list.append(el('li', {'data-right': ok}, el('b', {text: `${ok ? '✓' : '✗'} ${step.labels[part.answer]}: `}), part.text, part.why ? el('span', {class: 'lg-why', text: part.why}) : null));
      });
    } else if (step.kind === 'num') {
      list.append(el('li', {'data-right': share === 1}, `Answer: ${step.numeric}`));
    } else {
      const key = [].concat(step.answer);
      const picks = form.getAll(`s${k}`).map(Number);
      step.options.forEach((option, i) => {
        const keyed = key.includes(i), picked = picks.includes(i);
        if (!keyed && !picked) return;
        list.append(el('li', {'data-right': keyed && picked}, el('b', {text: keyed ? (picked ? '✓ Right: ' : '✗ You missed: ') : '✗ Not this one: '}), option));
      });
    }
    return el('div', {class: 'lg-feedback', 'data-right': share === 1},
      el('p', {}, el('b', {text: `${points(2 * share)} of 2 points. `}), step.why), list);
  }

  function theCase() {
    const item = data.cases.find(entry => entry.id === run.caseId);
    const chapter = chapterOf(run.chapter);
    const h = heading(`The case: ${item.title}`);
    const scene = el('div', {class: 'lg-scene'}, ...item.scenario.map(text => el('p', {text})),
      item.data ? el('ul', {}, ...item.data.map(text => el('li', {text}))) : null,
      item.graph ? graph(item.graph) : null);
    const steps = item.steps.map((step, k) => stepFields(step, k, run.orders[k]));
    const notice = el('p', {role: 'status', class: 'lg-notice'});
    const actions = el('div', {class: 'lg-actions'}, el('button', {type: 'submit', class: 'lg-go', text: 'Lock in the case'}), quit());
    const form = el('form', {novalidate: true}, ...steps, notice, actions);
    let locked = false;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (locked) return;
      const answers = new FormData(form);
      const missing = item.steps.map((step, k) => answered(step, k, answers) ? 0 : k + 1).filter(Boolean);
      if (missing.length) {
        notice.textContent = `Finish ${missing.length === 1 ? 'step' : 'steps'} ${missing.join(', ')} first.`;
        steps[missing[0] - 1].querySelector('input, select').focus();
        return;
      }
      locked = true;
      const shares = item.steps.map((step, k) => score(step, k, answers));
      const total = 2 * shares.reduce((sum, share) => sum + share, 0);
      const passed = total >= casePass - 1e-9;
      logAnswer(chapter.n, 0, 4, item.id, passed, true);
      const golds = window.ETBPanini?.counts(book).gold || 0;
      if (passed) award(chapter.n);
      saveRunEnd();
      notice.remove();
      steps.forEach((box, k) => { box.disabled = true; box.append(stepFeedback(item.steps[k], k, answers, shares[k])); });
      const title = heading(passed ? `Chapter ${chapter.n} is Legendary` : `${points(total)} of 10 points`);
      const result = el('div', {class: `lg-result${passed ? ' lg-won' : ''}`}, medal(chapter, true), title,
        el('p', {text: passed ? `Nine for nine, and ${points(total)} of 10 on the case. This medal is yours for good. There’s a golden panino waiting in Pacini’s Deli.`
          : `You went nine for nine, but the case needs ${casePass} of 10. Read the feedback below, then try again.`}),
        el('div', {class: 'lg-actions'}, passed ? null : button('Try another run', () => intro(chapter)), button('Back to the medals', () => board(true), !passed)));
      actions.remove();
      root.querySelector('.lg-dots').replaceWith(result);
      full.scrollTop = 0;
      focusOn(title);
      if (passed) window.ETBPanini?.win('gold', trying ? 1 : window.ETBPanini.counts(book).gold - golds, golds);
      if (passed && !trying) window.ETBPanini?.crown(book);
    });
    showRun(progress(runLength), h, el('p', {class: 'lg-tests', text: caseTests(item)}), scene, form);
    focusOn(h);
  }

  /* ---------- start ---------- */

  root.setAttribute('aria-labelledby', 'legendary-title');
  board(false);
  const waiting = savedRun();
  if (waiting && isOpen()) {
    loadBanks().then(() => { run = waiting; question(); }).catch(() => { /* the board is already up */ });
  }
  // Coming back from a chapter: show new progress, unless a run is on screen.
  addEventListener('pageshow', event => { if (event.persisted && root.querySelector('.lg-board')) board(false); });
})();
