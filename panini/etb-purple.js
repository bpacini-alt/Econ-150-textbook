/* Panini, part two. Built by practice-engines/tools/build_purple.py. Don't edit this copy.
   Curious? Good. But the fun part is out there in the chapters, not in here. */
(() => {
  'use strict';
  const tag = document.querySelector('script[data-book][data-chapter], script[data-book][data-page]');
  if (!tag) return;
  const {book, chapter: number = tag.dataset.page} = tag.dataset;
  const chapter = document.querySelector('.etb') || document.querySelector('main') || document.body;
  const all = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('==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'.split('').reverse().join('')), c => c.charCodeAt(0))));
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
    let h = store.seed ^ (salt * 2654435761 >>> 0) ^ ([...number].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 7) * 40503);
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

  /* Where they hide: always inside something a curious reader opens. */
  const order = new Map([...chapter.querySelectorAll('*')].map((node, i) => [node, i]));
  const closed = '.pp-panel, .etb-practice, .etb-exam, .pq-panel, nav, dialog, #chapter-practice-quiz, #legendary, .etb-frq, #pp-frq-wrap';
  const nooks = [...chapter.querySelectorAll('details, .etb-flip')]
    .filter(node => !node.closest(closed) && !node.querySelector('details, iframe, .pp-panel'));
  // Some answers open one step at a time, so skip the steps that are still put away.
  const shows = (node, nook) => { for (; node && node !== nook; node = node.parentElement) if (getComputedStyle(node).display === 'none') return false; return true; };
  const lastLine = nook => nook.matches('.etb-flip') ? nook.querySelector('.etb-flip-back-def')
    : [...nook.querySelectorAll('p, li, dd, figcaption')].filter(node => !node.closest('summary') && node.textContent.trim() && shows(node, nook)).pop() || nook;
  const near = texts => {
    const seen = [...order.keys()].filter(node => texts.some(text => node.textContent.replace(/\s+/g, ' ').includes(text))).pop();
    if (!seen) return nooks;
    return [...nooks].sort((x, y) => Math.abs(order.get(x) - order.get(seen)) - Math.abs(order.get(y) - order.get(seen))).slice(0, 4);
  };
  // A button on the back of a card can't be reached until the card is turned over.
  function tuck(nook, button) {
    lastLine(nook).append(' ', button);
    button.addEventListener('keydown', event => event.stopPropagation());
    if (!nook.matches('.etb-flip')) return;
    const turn = () => { button.hidden = !nook.classList.contains('flipped'); };
    new MutationObserver(turn).observe(nook, {attributes: true, attributeFilter: ['class']});
    turn();
  }

  function bubble(button, text) {
    document.querySelectorAll('.pq-bubble').forEach(node => node.remove());
    const note = el('span', {class: 'pq-bubble', role: 'status', 'data-narrate': 'skip', text});
    button.after(note);
    setTimeout(() => note.remove(), 3500);
  }
  function scatter(taken) {
    const spots = nooks.filter(node => node !== taken);
    const parts = Math.min(3, spots.length);
    for (let i = 0; i < parts; i++) {
      const from = Math.floor(i * spots.length / parts);
      const spot = spots[from + pick(50 + i, Math.floor((i + 1) * spots.length / parts) - from)];
      const button = icon(false, event => {
        event.stopPropagation();
        wiggle(button);
        bubble(button, all.hello[pick(70 + i, all.hello.length)]);
      });
      tuck(spot, button);
    }
  }

  /* The same little show every time one is won. */
  function party(from) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = el('div', {class: 'pq-hero'});
    hero.innerHTML = art(true) + art(false);
    const show = el('div', {class: 'pq-show', 'aria-hidden': 'true', 'data-still': String(still)},
      ...Array.from({length: 14}, (_, i) => el('i', {style: `--turn:${i * 360 / 14}deg;--far:${i % 2 ? 150 : 110}px`})), hero, el('p', {text: 'A purple panino!'}));
    show.setAttribute('popover', 'manual'); // above any open window
    document.body.append(show);
    show.showPopover?.();
    const end = () => {
      show.remove();
      document.dispatchEvent(new Event('etb:panini')); // a secret gold may have come with it
      const toggle = document.getElementById('panini-toggle');
      if (toggle?.offsetParent) wiggle(toggle);
    };
    if (still) { setTimeout(end, 1800); return; }
    setTimeout(() => {
      const goal = [document.getElementById('panini-toggle'), document.querySelector('[data-panini-case] [data-kind="purple"]'), from]
        .find(node => node?.offsetParent)?.getBoundingClientRect();
      const here = hero.getBoundingClientRect();
      show.dataset.leaving = 'true';
      hero.animate([{transform: 'none'}, {transform: goal
        ? `translate(${goal.left + goal.width / 2 - here.left - here.width / 2}px, ${goal.top + goal.height / 2 - here.top - here.height / 2}px) scale(.18) rotate(360deg)` : 'scale(0)'}],
      {duration: 700, easing: 'cubic-bezier(.5,-.2,.7,1)', fill: 'forwards'}).finished.then(end, end);
    }, 1900);
  }

  /* The side quests. Each one gets a panel under its panino. `id` is the chapter, or a name for a quest that
     isn't in a chapter. `put` places the button and the panel. */
  function start(id, quest, put) {
  let button, panel;
  const memo = () => store.memo[id] || {};
  const remember = change => save(s => { s.memo[id] = {...s.memo[id], ...change}; });
  const say = (...kids) => panel.replaceChildren(...kids.map(kid => typeof kid === 'string' ? el('p', {text: kid}) : kid));
  const act = (label, onclick, extra = {}) => el('button', {type: 'button', class: 'pq-act', text: label, onclick, ...extra});
  const row = (...kids) => el('div', {class: 'pq-row'}, ...kids);
  const status = () => el('p', {class: 'pq-status', role: 'status'});
  const focus = () => { panel.setAttribute('tabindex', '-1'); panel.focus({preventScroll: true}); };

  function win(text) {
    save(s => {
      s.found[id] ||= new Date().toISOString();
      for (const [first, last] of units[book]) {
        let whole = true;
        for (let n = first; n <= last; n++) whole &&= Boolean(s.found[n]);
        if (whole) (s.extra ||= {})[first] ||= new Date().toISOString();
      }
    });
    dress(button, false);
    button.style.removeProperty('--pq-size');
    party(button);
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
      type(quest.ask, value => quest.least ? numeric(value) >= quest.least : Math.abs(numeric(value) - quest.answer) <= quest.near, quest.hint, () => win(quest.win), {inputmode: 'decimal'});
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
    away() {
      say(quest.ask);
      remember({started: true});
    },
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
      const check = () => { if (root.dataset.theme === 'night' && !panel.hidden && !store.found[id]) { watch.disconnect(); win(quest.win); } };
      const watch = new MutationObserver(check);
      watch.observe(root, {attributes: true, attributeFilter: ['data-theme']});
      check();
    }
  };
  function lines() {
    return Object.assign(el('div', {class: 'pq-lines', role: 'img', 'aria-label': 'Two lines. The bottom one is about a third longer than the top one.'}), {innerHTML: '<i style="width:48%"></i><i style="width:64%"></i>'});
  }
  const grow = () => button.style.setProperty('--pq-size', 1 + .35 * Math.min(6, memo().no || 0));


  button = icon(!store.found[id], event => {
    event.stopPropagation();
    wiggle(button);
    if (store.found[id] && !trying) { bubble(button, all.again[pick(80, all.again.length)]); return; }
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) { kinds[quest.kind](); focus(); }
  });
  panel = el('div', {class: 'pq-panel', role: 'group', 'aria-label': 'Side quest', 'data-narrate': 'skip', onclick: event => event.stopPropagation()});
  panel.hidden = true;
  put(button, panel);
  if (quest.kind === 'press' && !store.found[id]) grow();
  if (['sources', 'away'].includes(quest.kind)) chapter.addEventListener('click', event => {
    if (!event.target.closest('a[href^="http"]') || store.found[id] || !memo().started) return;
    if (quest.kind === 'sources') {
      const days = memo().days || [];
      if (!days.includes(today())) remember({days: [...days, today()]});
      if (memo().days.length < 2) return;
    }
    panel.hidden = false;
    win(quest.win);
  }, true); // the reading menus stop link clicks from bubbling
  return {button, panel, open: () => { panel.hidden = false; kinds[quest.kind](); focus(); }, win};
  }

  function worn() {
    // The section this reader has come back to most.
    const heads = [...chapter.querySelectorAll('h2, h3')].filter(node => node.offsetParent && !node.closest(closed));
    const visits = {...store.memo[number]?.visits};
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          const at = heads.indexOf(entry.target);
          visits[at] = (visits[at] || 0) + 1;
          save(s => { s.memo[number] = {...s.memo[number], visits: {...visits}}; });
        } else if (!entry.isIntersecting) seen.delete(entry.target);
      }
    }, {threshold: 1});
    heads.forEach(head => observer.observe(head));
    const [at, times] = Object.entries(store.memo[number]?.visits || {}).sort((a, b) => b[1] - a[1])[0] || [];
    if (!(times > 2)) return null;
    const from = order.get(heads[at]);
    return [...nooks].sort((x, y) => Math.abs(order.get(x) - from) - Math.abs(order.get(y) - from)).slice(0, 1);
  }

  const own = all[book]?.[number];
  let nook = null;
  if (own?.mark) {
    // Behind a word that doesn't look like anything.
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let text;
    while ((text = walk.nextNode()) && !(text.data.includes(own.mark) && !text.parentElement.closest('script, style')));
    if (text) {
      const at = text.splitText(text.data.indexOf(own.mark));
      at.data = at.data.slice(own.mark.length);
      const word = el('button', {type: 'button', class: 'pq-word', text: own.mark, 'aria-expanded': 'false'});
      at.before(word);
      const {button, panel} = start(number, own, (button, panel) => {
        button.hidden = true;
        word.after(button);
        (word.closest('p, li') || word).after(panel);
      });
      word.addEventListener('click', () => { button.hidden = !button.hidden; word.setAttribute('aria-expanded', String(!button.hidden)); if (button.hidden) panel.hidden = true; else wiggle(button); });
      if (trying) setTimeout(() => { word.scrollIntoView({block: 'center'}); word.click(); }, 900);
    }
  } else if (own && nooks.length) {
    const places = own.kind === 'path' && worn() || near(own.after || []);
    nook = places[pick(9, places.length)];
    const made = start(number, own, (button, panel) => {
      tuck(nook, button);
      (nook.matches('.etb-flip') ? nook.closest('.etb-flipgrid') || nook : lastLine(nook)).after(panel);
      if (lastLine(nook) === nook) nook.append(panel);
    });
    if (trying) setTimeout(() => {
      if (nook.matches('.etb-flip')) nook.classList.add('flipped'); else nook.open = true;
      made.button.hidden = false;
      made.button.scrollIntoView({block: 'center'});
      made.button.click();
    }, 900);
  }
  scatter(nook);

  /* Two that aren't tied to a page */
  const glass = document.querySelector('[data-panini-case]');
  if (glass && !store.found.glass) {
    let taps = 0;
    const words = all.glass;
    const note = el('p', {class: 'pq-tap', role: 'status', 'data-narrate': 'skip'});
    glass.after(note);
    glass.tabIndex = 0;
    const tap = () => {
      if (store.found.glass) return;
      note.textContent = words[Math.min(taps++, words.length - 1)];
      if (taps < words.length) return;
      note.remove();
      start('glass', {}, (button, panel) => { glass.after(button, panel); panel.hidden = false; }).win(all.glassWin);
    };
    glass.addEventListener('click', tap);
    glass.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); tap(); } });
  }
  document.addEventListener('input', event => {
    const field = event.target;
    if (store.found.search || document.querySelector('.pq-found-search') || !field.matches?.('input[type="search"]') || !new RegExp(all.search, 'i').test(field.value.trim())) return;
    const made = start('search', all.searchQuest, (button, panel) => {
      const box = el('div', {class: 'pq-found-search'}, button, panel);
      (field.closest('form, label, [class*="field"], [class*="bar"]') || field).after(box);
    });
    wiggle(made.button);
  });
})();
