/* Pacini's Deli: the panini a student has earned across the whole book (December 25, 2026).

   Panini are for fun. They never change a level, a circle, or a grade.

   Nothing here is saved. Every count is worked out from what the chapter and unit pages already save in this
   browser, so a count can't drift from the progress behind it:
     Mini     energy points, summed from each chapter's summary (reader/chapter-mastery.js and reader.js add them up)
     Bronze   one for each Proficient concept, and five more when every concept in the chapter is
     Silver   one for each Mastered concept, and five more when every concept in the chapter is
     Gold     one for each Legendary chapter, and five more when every chapter in the unit is
     Purple   etb:purple:<book> {v, found: {id: date}}

   It fills any element with data-panini-case="learning" or "econ": the deli dialog in the reader, and the
   Mastery Tracker. panini/ is the one place to edit this, and both textbooks carry identical copies. */
(() => {
  'use strict';
  const units = {learning: [[1, 8], [9, 14], [15, 20], [21, 26]], econ: [[0, 8], [9, 14], [15, 20], [21, 26]]};
  const goldGoal = 50;
  const bonus = 5;
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };

  function counts(book) {
    const total = {mini: 0, bronze: 0, silver: 0, gold: 0, purple: 0};
    for (const [first, last] of units[book] || []) {
      let legendary = 0;
      for (let n = first; n <= last; n++) {
        const practice = read(`etb:summary:${book}:${n}`)?.practice;
        total.mini += practice?.paninis || 0;
        const levels = (practice?.concepts || []).map(concept => concept.level);
        for (const [kind, enough] of [['bronze', ['Proficient', 'Mastered']], ['silver', ['Mastered']]]) {
          const earned = levels.filter(level => enough.includes(level)).length;
          total[kind] += earned + (earned && earned === levels.length ? bonus : 0);
        }
        if (read(`etb:legendary:${book}:${n}`)?.earned) legendary++;
      }
      total.gold += legendary + (legendary === last - first + 1 ? bonus : 0);
    }
    const purple = read(`etb:purple:${book}`);
    total.purple = Object.keys(purple?.found || {}).length;
    total.gold += Object.keys(purple?.extra || {}).length;
    return total;
  }

  const sandwich = `<svg viewBox="0 0 48 34" aria-hidden="true"><path class="pd-bread" d="M4 15C4 7.5 12 3 24 3s20 4.5 20 12v1H4z"/><path class="pd-grill" d="m13 13 6-7M22 13l6.5-8M31 13l5-6"/><path class="pd-green" d="M3 18q3.5 4 7 0t7 0 7 0 7 0 7 0 7 0v2H3z"/><path class="pd-fill" d="M4 20.5h40v3H4z"/><path class="pd-bread" d="M4 24.5h40V27a4.5 4.5 0 0 1-4.5 4.5h-31A4.5 4.5 0 0 1 4 27z"/></svg>`;
  const shelves = [
    ['gold', 'Golden', ''],
    ['purple', 'Purple', ''],
    ['silver', 'Silver', 'For Mastered concepts and chapters'],
    ['bronze', 'Bronze', 'For Proficient concepts and chapters'],
    ['mini', 'Mini', 'For reading and practicing']
  ];

  function draw(box) {
    const total = counts(box.dataset.paniniCase);
    box.classList.add('pd-case');
    const list = document.createElement('ul');
    for (const [kind, name, note] of shelves) {
      const count = total[kind];
      const row = document.createElement('li');
      row.dataset.kind = kind;
      row.dataset.empty = String(!count);
      const shown = kind === 'gold' ? `${count}/${goldGoal}` : kind === 'purple' && !count ? '?' : count.toLocaleString();
      // A few sandwiches stand for the count, so a full shelf looks full.
      const tray = Math.min(4, Math.max(1, Math.ceil(count / (kind === 'gold' ? 12 : kind === 'purple' ? 3 : kind === 'mini' ? 500 : 60))));
      row.innerHTML = `<span class="pd-tray">${sandwich.repeat(tray)}</span><span class="pd-name"><b>${name}</b>${note ? `<i>${note}</i>` : ''}</span><span class="pd-count"></span>`;
      row.querySelector('.pd-count').textContent = shown;
      list.append(row);
    }
    box.replaceChildren(list);
  }

  /* ---------- winning one ----------
     Each color has its own animation, the same every time, so students learn to know it (Benjamin, December 26, 2026):
       mini     little ones float up to the deli button
       bronze   an order ticket prints in the corner, gets stamped, and slides into the deli. Small and quick,
                because students see it several times a chapter.
       silver   a silver dome lifts off a tray. One dome holds everything earned at once.
       gold     the lights go down and the press opens. Then only the count changes. Nothing explains it.
     Purple has its own, in etb-purple.js. Nothing here gets in the way of a click except gold, which can be skipped. */
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const names = {bronze: ['A bronze panino', 'bronze panini'], silver: ['A silver panino', 'silver panini'], gold: ['A golden panino', 'golden panini']};
  const label = (kind, n) => n === 1 ? names[kind][0] : `${n} ${names[kind][1]}`;
  function layer(kind, html) {
    const node = document.createElement(kind === 'gold' ? 'dialog' : 'div');
    node.className = `pw pw-${kind}`;
    node.dataset.still = String(still());
    node.innerHTML = html;
    if (kind !== 'gold') { node.setAttribute('popover', 'manual'); node.setAttribute('role', 'status'); }
    document.body.append(node);
    if (kind === 'gold') node.showModal(); else node.showPopover?.();
    return node;
  }
  const wait = ms => new Promise(done => setTimeout(done, ms));
  // Slide a node into the deli button, if it's on screen, and give the button a nudge.
  async function toDeli(node) {
    const deli = document.getElementById('panini-toggle');
    const to = deli?.offsetParent && deli.getBoundingClientRect(), from = node.getBoundingClientRect();
    await node.animate([{}, to ? {transform: `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height / 2 - from.top - from.height / 2}px) scale(.12)`, opacity: .4}
      : {transform: 'translateY(30px)', opacity: 0}], {duration: 520, easing: 'cubic-bezier(.5,-.1,.7,1)', fill: 'forwards'}).finished.catch(() => {});
    if (to) deli.animate([{rotate: '0deg'}, {rotate: '-10deg'}, {rotate: '10deg'}, {rotate: '0deg'}], {duration: 240, iterations: 2});
  }
  const shows = {
    async bronze(n) {
      const node = layer('bronze', `<div class="pw-ticket"><b>Pacini’s Deli</b><span class="pw-line">${sandwich}<span>${label('bronze', n)}</span></span><i class="pw-stamp">Order up!</i></div>`);
      const ticket = node.firstChild;
      if (still()) await wait(1800);
      else { await wait(1500); await toDeli(ticket); }
      node.remove();
    },
    async silver(n) {
      const node = layer('silver', `<div class="pw-tray"><div class="pw-steam"><i></i><i></i><i></i></div><div class="pw-food">${sandwich.repeat(Math.min(3, n))}</div>`
        + '<svg class="pw-dome" viewBox="0 0 240 130" aria-hidden="true"><circle cx="120" cy="11" r="9"/><path d="M12 128C12 62 58 22 120 22s108 40 108 106z"/><path class="pw-shine" d="M42 104c4-34 26-56 56-64"/></svg>'
        + `<div class="pw-plate"></div></div><p>${label('silver', n)}</p>`);
      if (still()) await wait(2200);
      else { await wait(2600); node.dataset.leaving = 'true'; await toDeli(node.querySelector('.pw-tray')); }
      node.remove();
    },
    async gold(n, before) {
      const node = layer('gold', `<div class="pw-press"><i class="pw-rays"></i><i class="pw-lid"></i><span class="pw-hot">${sandwich}</span><i class="pw-base"></i></div>`
        + `<p class="pw-count" role="status"><span>${before}</span>/${goldGoal}</p><button type="button">Continue</button>`);
      node.setAttribute('aria-label', label('gold', n));
      const button = node.querySelector('button');
      const count = node.querySelector('.pw-count');
      const over = new Promise(done => { button.addEventListener('click', done); node.addEventListener('close', done); });
      if (!still()) await Promise.race([wait(3300), over]);
      count.firstChild.textContent = before + n;
      count.classList.add('pw-up');
      await over;
      node.remove();
    }
  };
  // One at a time, and never during a quiz round or over the purple one.
  const line = [];
  let playing = false;
  async function play() {
    if (playing) return;
    playing = true;
    while (line.length && !document.documentElement.hasAttribute('data-round')) {
      if (document.querySelector('.pq-show')) { await wait(300); continue; }
      const [kind, n, before] = line.shift();
      try { await shows[kind](n, before); } catch (error) { console.error(error); }
      await wait(150);
    }
    playing = false;
  }
  function win(kind, n = 1, before = 0) { if (n > 0) { line.push([kind, n, before]); play(); } }

  // Minis float up to the deli button, one for each earned. More than five show as one with a number.
  // They come with nearly every answer, so they're quick, silent for screen readers, and never wait in line.
  async function minis(n) {
    const node = document.createElement('div');
    node.className = 'pw pw-mini';
    node.setAttribute('aria-hidden', 'true');
    node.setAttribute('popover', 'manual');
    node.innerHTML = n > 5 ? `<span>${sandwich}<b>+${n.toLocaleString()}</b></span>` : `<span>${sandwich}</span>`.repeat(n);
    const deli = document.getElementById('panini-toggle');
    const at = deli?.offsetParent && deli.getBoundingClientRect(); // hidden on small screens, so use the corner
    document.body.append(node);
    node.showPopover?.();
    const middle = at ? at.left + at.width / 2 : innerWidth - 70;
    node.style.left = `${Math.max(8, Math.min(innerWidth - node.offsetWidth - 8, middle - node.offsetWidth / 2))}px`;
    node.style.top = `${at ? at.bottom + 34 : 90}px`;
    if (still()) await wait(900);
    else await Promise.all([...node.children].map((one, i) => one.animate(
      [{transform: 'translateY(16px) scale(.6)', opacity: 0}, {transform: 'none', opacity: 1, offset: .25}, {transform: 'none', opacity: 1, offset: .5}, {transform: 'translateY(-48px) scale(.5)', opacity: 0}],
      {duration: 750, delay: i * 45, easing: 'ease-in-out', fill: 'both'}).finished.catch(() => {})));
    node.remove();
  }

  // On a chapter page, notice new panini by comparing the counts with the last time we looked.
  const page = document.querySelector('script[data-book][data-chapter]')?.dataset;
  let last = null;
  let owed = 0; // minis earned during a quiz round, shown when it ends
  function look() {
    if (!last) return;
    const now = counts(page.book);
    if (document.visibilityState === 'visible') for (const kind of ['bronze', 'silver', 'gold']) win(kind, now[kind] - last[kind], last[kind]);
    owed = document.visibilityState === 'visible' ? owed + Math.max(0, now.mini - last.mini) : 0;
    last = now;
    if (owed && !document.documentElement.hasAttribute('data-round')) { minis(owed); owed = 0; }
    play();
  }
  if (page && document.getElementById('paninis')) {
    setTimeout(() => {
      last = counts(page.book);
      const try_ = new URLSearchParams(location.search).get('deli'); // ?deli=mini, bronze, silver, or gold plays one and saves nothing
      if (/^mini\d*$/.test(try_ || '')) minis(Number(try_.slice(4)) || 3); // ?deli=mini, or mini20 for a number
      if (Object.hasOwn(shows, try_)) win(try_, try_ === 'silver' ? 11 : 1, last[try_]);
    }, 1200);
    for (const type of ['etb:progress', 'etb:panini']) document.addEventListener(type, () => setTimeout(look, 150));
    addEventListener('storage', event => { if (/^etb:(summary|chapter-mastery|purple):/.test(event.key || '')) setTimeout(look, 150); });
  }

  const drawAll = () => document.querySelectorAll('[data-panini-case]').forEach(draw);
  drawAll();
  // The chapter's summary is saved a moment after a change, so draw again when the dialog opens.
  const dialog = document.getElementById('paninis');
  if (dialog) new MutationObserver(() => { if (dialog.open) requestAnimationFrame(() => requestAnimationFrame(drawAll)); }).observe(dialog, {attributes: true, attributeFilter: ['open']});
  document.addEventListener('etb:progress', () => setTimeout(drawAll, 100));
  addEventListener('storage', drawAll);
  addEventListener('pageshow', drawAll);
  window.ETBPanini = {counts, draw: drawAll, win};
})();
