/* Panini, part two. Built by practice-engines/tools/build_purple.py. Don't edit this copy.
   Curious? Good. But the fun part is out there in the chapters, not in here. */
(() => {
  'use strict';
  const chapter = document.querySelector('.etb');
  const book = document.querySelector('[data-panini-case]')?.dataset.paniniCase;
  const number = document.querySelector('script[data-chapter]')?.dataset.chapter;
  if (!chapter || !book || number === undefined) return;
  const all = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('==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'.split('').reverse().join('')), c => c.charCodeAt(0))));
  const quest = all[book]?.[number];
  const trying = new URLSearchParams(location.search).get('deli') === 'open';
  const key = `etb:purple:${book}`;
  const hour = 3600e3;
  const units = {learning: [[1, 8], [9, 14], [15, 20], [21, 26]], econ: [[0, 8], [9, 14], [15, 20], [21, 26]]};

  const load = () => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
  let store = trying ? {} : load();
  const save = change => {
    if (!trying) store = load();
    store.v = 1;
    store.seed ||= 1 + Math.floor(Math.random() * 1e6);
    store.found ||= {};
    store.memo ||= {};
    change?.(store);
    if (!trying) try { localStorage.setItem(key, JSON.stringify(store)); } catch { /* private browsing: it still works until the page closes */ }
  };
  save();
  const today = () => new Date().toDateString();
  // The same reader always gets the same number for the same question, and other readers get others.
  const pick = (salt, size) => {
    let h = store.seed ^ (salt * 2654435761 >>> 0) ^ (Number(number) * 40503);
    h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917);
    return ((h ^ h >>> 16) >>> 0) % size;
  };

  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (name === 'text') node.textContent = value;
      else if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
      else node.setAttribute(name, value);
    }
    node.append(...kids.filter(kid => kid != null));
    return node;
  };
  let masks = 0;
  const art = bitten => {
    const id = `pq-m${masks++}`;
    const mask = bitten ? `<mask id="${id}"><path fill="#fff" d="M0 0h48v34H0z"/><circle cx="45" cy="6" r="6"/><circle cx="41" cy="13" r="5.5"/><circle cx="46" cy="19" r="6"/></mask>` : '';
    return `<svg viewBox="0 0 48 34" aria-hidden="true">${mask}<g${bitten ? ` mask="url(#${id})"` : ''}><path class="pq-bread" d="M4 15C4 7.5 12 3 24 3s20 4.5 20 12v1H4z"/><path class="pq-grill" d="m13 13 6-7M22 13l6.5-8M31 13l5-6"/><path fill="#7fae5b" d="M3 18q3.5 4 7 0t7 0 7 0 7 0 7 0 7 0v2H3z"/><path fill="#c8553d" d="M4 20.5h40v3H4z"/><path class="pq-bread" d="M4 24.5h40V27a4.5 4.5 0 0 1-4.5 4.5h-31A4.5 4.5 0 0 1 4 27z"/></g></svg>`;
  };
  const icon = (bitten, onclick) => {
    const button = el('button', {type: 'button', class: 'pq-icon', 'data-narrate': 'skip', onclick});
    dress(button, bitten);
    return button;
  };
  function dress(button, bitten) {
    button.innerHTML = art(bitten);
    button.setAttribute('aria-label', bitten ? 'A purple panino with a bite out of it' : 'A purple panino');
  }
  const wiggle = node => { node.classList.remove('pq-wiggle'); void node.offsetWidth; node.classList.add('pq-wiggle'); };

  /* Where they sit */
  const shown = node => node.offsetParent && !node.closest('details:not([open]), .etb-title-card, .pp-panel, .pq-panel, nav, table, #chapter-practice-quiz, .read-end, [hidden]');
  const paragraphs = [...chapter.querySelectorAll('p, figcaption, .etb-photo-cap, .etb-figcaption, .etb-aphorism-line, .etb-aphorism-text')].filter(shown);
  const withText = text => paragraphs.find(node => node.textContent.replace(/\s+/g, ' ').includes(text));
  const plainSpots = paragraphs.filter(node => node.matches('p') && node.textContent.trim().length > 160 && !node.closest('[class*="box"], [class*="aphorism"], [class*="vocab"], [class*="callout"], blockquote, aside, figure, li'));

  function bubble(button, text) {
    chapter.querySelectorAll('.pq-bubble').forEach(node => node.remove());
    const note = el('span', {class: 'pq-bubble', role: 'status', 'data-narrate': 'skip', text});
    button.after(note);
    setTimeout(() => note.remove(), 3500);
  }
  function scatter(home) {
    const spots = plainSpots.filter(node => node !== home);
    const parts = Math.min(3, Math.floor(spots.length / 4));
    for (let i = 0; i < parts; i++) {
      const from = Math.floor(i * spots.length / parts);
      const spot = spots[from + pick(50 + i, Math.max(1, Math.floor(spots.length / parts) - 1))];
      const lines = all.hello;
      const button = icon(false, () => { wiggle(button); bubble(button, lines[pick(70 + i, lines.length)]); });
      spot.append(' ', button);
    }
  }

  /* The side quests. Each one gets a panel under its panino. */
  let button, panel;
  const memo = () => store.memo[number] || {};
  const remember = change => save(s => { s.memo[number] = {...s.memo[number], ...change}; });
  const say = (...kids) => panel.replaceChildren(...kids.map(kid => typeof kid === 'string' ? el('p', {text: kid}) : kid));
  const act = (label, onclick, extra = {}) => el('button', {type: 'button', class: 'pq-act', text: label, onclick, ...extra});
  const row = (...kids) => el('div', {class: 'pq-row'}, ...kids);
  const status = () => el('p', {class: 'pq-status', role: 'status'});
  const focus = () => { panel.setAttribute('tabindex', '-1'); panel.focus({preventScroll: true}); };

  function win(text) {
    save(s => {
      s.found[number] ||= new Date().toISOString();
      for (const [first, last] of units[book]) {
        let whole = true;
        for (let n = first; n <= last; n++) whole &&= Boolean(s.found[n]);
        if (whole) (s.extra ||= {})[first] ||= new Date().toISOString();
      }
    });
    dress(button, false);
    button.style.removeProperty('--pq-size');
    wiggle(button);
    say(text, el('p', {class: 'pq-won', text: 'That one’s yours. It’s in Pacini’s Deli.'}), row(act('Close', () => { panel.hidden = true; button.focus(); })));
    focus();
    window.ETBPanini?.draw();
  }
  function ask(prompt, options, then) {
    const note = status();
    say(prompt, row(...options.map(([label, reply, right]) => act(label, () => {
      if (right) then(reply);
      else note.textContent = reply;
    }))), note);
  }
  function type(prompt, check, hint, then, attrs = {}) {
    const note = status();
    const field = el('input', {type: 'text', 'aria-label': 'Your answer', autocomplete: 'off', ...attrs});
    const form = el('form', {class: 'pq-row', onsubmit: event => {
      event.preventDefault();
      const value = field.value.trim();
      if (!value) note.textContent = 'Type something first.';
      else if (check(value)) then(value);
      else note.textContent = typeof hint === 'function' ? hint(value) : hint;
    }}, field, el('button', {type: 'submit', class: 'pq-act', text: 'Try it'}));
    say(...[].concat(prompt), form, note);
  }
  const skipWait = then => trying ? row(act('Skip the wait (testing)', then)) : null;
  const numeric = text => Number(text.replace(/[^0-9.-]/g, ''));

  const kinds = {
    choice() {
      const steps = quest.steps;
      const step = i => {
        const {ask: prompt, options, any, hint} = steps[i];
        const next = reply => i + 1 < steps.length ? step(i + 1) : win(reply || quest.win);
        if (any) type(prompt, value => value.length > 2, hint, () => next());
        else ask(prompt, options, next);
        if (quest.lines && i === 0) panel.querySelector('p').after(lines());
        if (i) focus();
      };
      step(0);
    },
    number() {
      type(quest.ask, value => Math.abs(numeric(value) - quest.answer) <= quest.near, quest.hint, () => win(quest.win), {inputmode: 'decimal'});
    },
    home() {
      let read = {};
      try { read = JSON.parse(localStorage.getItem(`etb:summary:${book}:${number}`))?.reading || {}; } catch { /* nothing saved */ }
      if (read.total && read.done >= read.total) win(quest.win);
      else say(quest.ask, skipWait(() => win(quest.win)) || '');
    },
    blind() {
      const note = status();
      say(quest.ask, el('div', {class: 'pq-blind', 'aria-hidden': 'true'}, el('b', {text: '+'}), Object.assign(el('span'), {innerHTML: art(true)})),
        row(...quest.options.map(([label, reply, right]) => act(label, () => right ? win(reply) : note.textContent = reply)),
          act(quest.other[0], () => ask(quest.other[1], quest.other[2], win))), note);
    },
    sources() {
      const days = memo().days || [];
      remember({started: true});
      say(days.length ? quest.again : quest.ask, skipWait(() => win(quest.win)) || '');
    },
    rerun() {
      const enough = 3 + pick(1, 3);
      const results = [];
      const note = status();
      const flip = () => {
        results.push(Array.from({length: 10}, () => Math.random() < .5).filter(Boolean).length);
        const text = results.map(n => `${n} of 10`).join(', ');
        if (results.length >= enough) { win(quest.win.replace('#', text)); return; }
        say(`Heads so far: ${text}.`, quest.ask, row(act('Yes, it’s rigged', () => { note.textContent = quest.nope[Math.min(results.length, quest.nope.length) - 1]; }), act('Run it again', flip)), note);
        note.textContent = '';
        focus();
      };
      say(quest.start, row(act('Flip a coin 10 times', flip)));
    },
    press() {
      say(row(act(quest.label, () => win(quest.win), {style: `font-size:${16 + 5 * Math.min(6, memo().no || 0)}px`}),
        act('Not now', () => {
          remember({no: (memo().no || 0) + 1});
          if (trying) { grow(); kinds.press(); return; }
          panel.hidden = true;
          button.hidden = true;
        })));
    },
    honor() {
      const note = status();
      say(quest.ask, row(act('I did it', () => win(quest.win)), act('Not yet', () => { note.textContent = quest.later; })), note);
    },
    cross() {
      const x = 2 + pick(1, 6), up = 1 + pick(2, 3), down = 1 + pick(3, 3), start = 1 + pick(4, 5);
      const top = start + up * x + down * x;
      const term = n => n === 1 ? 'X' : `${n}X`;
      type([quest.ask, el('p', {class: 'pq-math', text: `Y = ${start} + ${term(up)}`}), el('p', {class: 'pq-math', text: `Y = ${top} − ${term(down)}`}), 'What is X where they cross?'],
        value => numeric(value) === x, quest.hint, () => win(quest.win), {inputmode: 'numeric'});
    },
    stand() {
      if (memo().closed === today() && !trying) { say(quest.closed); return; }
      const drop = 3 + pick(1, 3), first = drop * (3 + pick(2, 3));
      let eaten = 0;
      const note = status();
      const value = n => first - drop * (n - 1);
      const draw = () => {
        say(eaten ? `Hot dog ${eaten} added ${value(eaten)} utils.` : quest.ask, row(
          act(eaten ? 'Have another' : 'Have one', () => {
            eaten++;
            if (value(eaten) < 0) { remember({closed: today()}); say(quest.over, trying ? row(act('Start over (testing)', () => kinds.stand())) : ''); focus(); return; }
            draw(); focus();
          }), eaten ? act('I’m done', () => {
            if (value(eaten + 1) <= 0) win(quest.win.replace('#', eaten));
            else note.textContent = quest.early;
          }) : null), note);
        note.textContent = '';
      };
      draw();
    },
    path() { kinds.choice(); },
    queue() {
      const answered = () => { try { return JSON.parse(localStorage.getItem(`etb:log:${book}:v1`))?.entries?.length || 0; } catch { return 0; } };
      if (!memo().since) remember({since: Date.now(), had: answered()});
      const {since, had} = memo();
      const place = 14 - Math.floor((Date.now() - since) / hour * .6) - 3 * Math.max(0, answered() - had);
      if (place <= 0) win(quest.win);
      else say(quest.ask.replace('#', place), quest.how, skipWait(() => win(quest.win)) || '');
    },
    trade() {
      const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
      const sign = body => letters[[...body].reduce((sum, c, i) => sum + letters.indexOf(c) * (3 + 2 * i), 7) % letters.length];
      const make = seed => { let body = '', n = seed * 7919 + 13; for (let i = 0; i < 4; i++) { body += letters[n % letters.length]; n = Math.floor(n / letters.length); } return body + sign(body); };
      const mine = make(store.seed);
      if (!memo().since) remember({since: Date.now()});
      const clean = text => text.toUpperCase().replace(/[^A-Z]/g, '');
      type([quest.ask, el('p', {class: 'pq-code', text: mine}), quest.enter],
        text => { const code = clean(text); return code.length === 5 && code !== mine && code[4] === sign(code.slice(0, 4)); },
        text => clean(text) === mine ? quest.own : quest.bad, () => win(quest.win), {autocapitalize: 'characters', spellcheck: 'false'});
      if (trying || Date.now() - memo().since > 24 * hour) panel.append(row(act(quest.alone, () => win(quest.solo))));
    },
    escape() {
      const note = status();
      let side = 0;
      const runner = act('This one', () => { side = 1 - side; stage.style.flexDirection = side ? 'row-reverse' : 'row'; note.textContent = quest.gone; });
      const stuck = act('This one', () => ask(quest.then, quest.options, win));
      runner.innerHTML = stuck.innerHTML = art(false);
      runner.setAttribute('aria-label', 'A purple panino, near the door');
      stuck.setAttribute('aria-label', 'A purple panino, stuck in the corner');
      const stage = el('div', {class: 'pq-stage'}, runner, stuck);
      runner.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { side = 1 - side; stage.style.flexDirection = side ? 'row-reverse' : 'row'; } });
      say(quest.ask, stage, note);
    },
    shutters() {
      say(quest.ask);
      const root = document.documentElement;
      const check = () => { if (root.dataset.theme === 'night' && !panel.hidden && !store.found[number]) { watch.disconnect(); win(quest.win); } };
      const watch = new MutationObserver(check);
      watch.observe(root, {attributes: true, attributeFilter: ['data-theme']});
      check();
    }
  };
  function lines() {
    return Object.assign(el('div', {class: 'pq-lines', role: 'img', 'aria-label': 'Two lines. The bottom one is about a third longer than the top one.'}), {innerHTML: '<i style="width:48%"></i><i style="width:64%"></i>'});
  }
  const grow = () => button.style.setProperty('--pq-size', 1 + .35 * Math.min(6, memo().no || 0));

  let home = null;
  if (quest) {
    const places = quest.after.map(withText).filter(Boolean);
    home = places[pick(9, places.length)] || plainSpots[pick(9, plainSpots.length)];
    if (quest.kind === 'path') home = worn() || home;
  }
  function worn() {
    // The section this reader has come back to most.
    const heads = [...chapter.querySelectorAll('h2, h3')].filter(shown);
    const visits = {...memo().visits};
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          const at = heads.indexOf(entry.target);
          visits[at] = (visits[at] || 0) + 1;
          remember({visits: {...visits}});
        } else if (!entry.isIntersecting) seen.delete(entry.target);
      }
    }, {threshold: 1});
    heads.forEach(head => observer.observe(head));
    const [at, times] = Object.entries(memo().visits || {}).sort((a, b) => b[1] - a[1])[0] || [];
    if (!(times > 2)) return null;
    return plainSpots.find(node => heads[at].compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING);
  }
  scatter(home);
  if (!home) return;

  button = icon(!store.found[number], () => {
    wiggle(button);
    if (store.found[number] && !trying) { bubble(button, all.again[pick(80, all.again.length)]); return; }
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) { kinds[quest.kind](); focus(); }
  });
  panel = el('div', {class: 'pq-panel', role: 'group', 'aria-label': 'Side quest', 'data-narrate': 'skip'});
  panel.hidden = true;
  home.append(' ', button);
  (home.closest('figure, .etb-photo, blockquote, [class*="aphorism"]:not([class*="aphorism-"])') || home).after(panel);
  if (quest.kind === 'press' && !store.found[number]) grow();
  if (quest.kind === 'sources') chapter.addEventListener('click', event => {
    if (!event.target.closest('a[href^="http"]') || store.found[number] || !memo().started) return;
    const days = memo().days || [];
    if (!days.includes(today())) remember({days: [...days, today()]});
    if (memo().days.length > 1) { panel.hidden = false; win(quest.win); }
  });
  if (trying) setTimeout(() => { button.scrollIntoView({block: 'center'}); button.click(); }, 900);
})();
