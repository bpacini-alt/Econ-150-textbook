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
  // The last one takes every other panino in the book. Minis never run out, so they get a finish line instead.
  const enoughMinis = 3000;
  const allPurple = {learning: 31, econ: 32}; // one for each chapter, and five outside the chapters
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };

  function counts(book) {
    const total = {mini: 0, bronze: 0, silver: 0, gold: 0, purple: 0};
    let every = Boolean(units[book]);
    for (const [first, last] of units[book] || []) {
      let legendary = 0;
      for (let n = first; n <= last; n++) {
        const practice = read(`etb:summary:${book}:${n}`)?.practice;
        total.mini += practice?.paninis || 0;
        const levels = (practice?.concepts || []).map(concept => concept.level);
        for (const [kind, enough] of [['bronze', ['Proficient', 'Mastered']], ['silver', ['Mastered']]]) {
          const earned = levels.filter(level => enough.includes(level)).length;
          const whole = earned && earned === levels.length && (kind === 'bronze' || practice.mastered); // a Mastered chapter needs its written question too
          total[kind] += earned + (whole ? bonus : 0);
        }
        if (read(`etb:legendary:${book}:${n}`)?.earned) legendary++;
        else every = false;
        every &&= Boolean(practice?.mastered);
      }
      total.gold += legendary + (legendary === last - first + 1 ? bonus : 0);
    }
    const purple = read(`etb:purple:${book}`);
    total.purple = Object.keys(purple?.found || {}).length;
    total.gold += Object.keys(purple?.extra || {}).length;
    total.every = every && total.mini >= enoughMinis && total.purple >= allPurple[book];
    return total;
  }

  const sandwich = `<svg viewBox="0 0 48 34" aria-hidden="true"><path class="pd-bread" d="M4 15C4 7.5 12 3 24 3s20 4.5 20 12v1H4z"/><path class="pd-grill" d="m13 13 6-7M22 13l6.5-8M31 13l5-6"/><path class="pd-green" d="M3 18q3.5 4 7 0t7 0 7 0 7 0 7 0 7 0v2H3z"/><path class="pd-fill" d="M4 20.5h40v3H4z"/><path class="pd-bread" d="M4 24.5h40V27a4.5 4.5 0 0 1-4.5 4.5h-31A4.5 4.5 0 0 1 4 27z"/></svg>`;
  const swirl = '<svg class="pd-swirl" viewBox="0 0 64 58" aria-hidden="true"><path class="ps-poo" d="M33 2c5 3 8 7 6 11 7 1 11 5 9 10 7 1 11 6 9 12H7c-2-6 2-11 9-12-2-5 2-9 8-10 7-1 10-5 9-11z"/><path class="ps-line" d="M24 14c5 3 11 2 15-1M16 24c9 4 24 4 32-1M17 31l5-5M30 32l5-5M43 31l5-5"/><path class="ps-shine" d="M26 18c-3 0-5 2-5 4"/><path fill="#7fae5b" d="M4 36q4.7 5 9.3 0t9.3 0 9.3 0 9.3 0 9.3 0 9.3 0v3H4z"/><path fill="#c8553d" d="M6 40h52v4H6z"/><path class="ps-poo" d="M6 45h52v3a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7z"/></svg>';
  const feathers = '<path d="M52 50C40 20 20 8 2 10c4 6 8 9 13 11-5 0-8-1-12-2 4 7 9 11 15 13-4 1-7 1-11 0 5 7 12 11 19 12-3 2-6 2-9 2 9 8 24 11 35 8z"/><path class="pv-quill" d="M16 21c10 3 20 11 27 22M19 32c8 2 15 7 21 14"/>';
  const divine = `<svg class="pd-divine" viewBox="0 0 160 84" aria-hidden="true"><ellipse class="pv-halo" cx="80" cy="11" rx="20" ry="6"/><g class="pv-wing">${feathers}</g><g transform="matrix(-1 0 0 1 160 0)"><g class="pv-wing">${feathers}</g></g><g transform="translate(47 26) scale(1.375)">${sandwich.replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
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
    if (total.gold >= goldGoal) list.insertAdjacentHTML('afterbegin', `<li data-kind="divine"><span class="pd-tray">${divine}</span><span class="pd-name"><b>Divine</b></span><span class="pd-count">1</span></li>`);
    if (total.every) list.insertAdjacentHTML('afterbegin', `<li data-kind="poopnino"><span class="pd-tray">${swirl}</span><span class="pd-name"><b>The Poopnino</b><i>Go touch grass</i></span><span class="pd-count">1</span></li>`);
    box.replaceChildren(list);
  }

  /* ---------- winning one ----------
     Each color has its own animation, the same every time, so students learn to know it (Benjamin, December 26, 2026):
       mini     little ones pop up where they were earned, and the deli button wiggles
       bronze   an order ticket prints in the corner, gets stamped, and slides into the deli. Small and quick,
                because students see it several times a chapter.
       silver   a silver dome lifts off a tray. One dome holds everything earned at once.
       gold     the lights go down and the press opens. Then only the count changes. Nothing explains it.
     Purple has its own, in etb-purple.js. Nothing here gets in the way of a click except gold, which can be skipped. */
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const names = {bronze: ['A bronze panino', 'bronze panini'], silver: ['A silver panino', 'silver panini'], gold: ['A golden panino', 'golden panini']};
  const label = (kind, n) => n === 1 ? names[kind][0] : `${n} ${names[kind][1]}`;
  const big = ['gold', 'divine', 'poopnino']; // these fill the screen
  function layer(kind, html) {
    const node = document.createElement(big.includes(kind) ? 'dialog' : 'div');
    node.className = `pw pw-${kind}`;
    node.dataset.still = String(still());
    node.innerHTML = html;
    if (!big.includes(kind)) { node.setAttribute('popover', 'manual'); node.setAttribute('role', 'status'); }
    document.body.append(node);
    if (big.includes(kind)) node.showModal(); else node.showPopover?.();
    return node;
  }
  const wait = ms => new Promise(done => setTimeout(done, ms));
  function wiggle() {
    const deli = document.getElementById('panini-toggle');
    if (deli?.offsetParent) deli.animate([{rotate: '0deg'}, {rotate: '-14deg', scale: 1.2}, {rotate: '14deg', scale: 1.2}, {rotate: '0deg'}], {duration: 260, iterations: 2});
  }
  // Slide a node into the deli button, if it's on screen, and give the button a nudge.
  async function toDeli(node) {
    const deli = document.getElementById('panini-toggle');
    const to = deli?.offsetParent && deli.getBoundingClientRect(), from = node.getBoundingClientRect();
    await node.animate([{}, to ? {transform: `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height / 2 - from.top - from.height / 2}px) scale(.12)`, opacity: .4}
      : {transform: 'translateY(30px)', opacity: 0}], {duration: 520, easing: 'cubic-bezier(.5,-.1,.7,1)', fill: 'forwards'}).finished.catch(() => {});
    wiggle();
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
    },
    /* For earning every golden panino. Benjamin's son thought it up (December 28, 2026). It comes down from above on
       angel wings. Tap it, and it bursts into every other kind until they fill the screen. Collect them, and they all
       go in the deli. It's a show: the counts don't change. */
    async divine() {
      const node = layer('divine', `<i class="pv-light"></i><canvas aria-hidden="true"></canvas><button type="button" class="pv-hero" aria-label="A divine panino. Tap it.">${divine}</button>
        <p class="pv-hint">Go ahead. Tap it.</p><button type="button" class="pv-collect" hidden>Collect all panini</button>
        <div class="pv-end" hidden><span class="pv-deli">${sandwich}</span><p role="status">The only kind left is the ultimate panino. Good luck.</p><button type="button">Close</button></div>`);
      node.setAttribute('aria-label', 'A divine panino');
      node.tabIndex = -1;
      node.focus(); // so the panino doesn't open with an outline around it
      const find = name => node.querySelector(name);
      const tapped = target => new Promise(done => target.addEventListener('click', done, {once: true}));
      const closed = new Promise(done => node.addEventListener('close', () => done('closed')));
      const quiet = still();
      const canvas = find('canvas'), pen = canvas.getContext('2d');
      const sharp = Math.min(2, devicePixelRatio || 1);
      // One small picture for each color, drawn once and stamped many times.
      const stamps = Promise.all([['#e9d3a8', '#b98a4c'], ['#dc9f6a', '#8a5126'], ['#dfe5ea', '#84909a'], ['#f7cf5a', '#a87706'], ['#b79bea', '#5e3fa3']].map(async ([light, dark]) => {
        const picture = new Image();
        picture.src = 'data:image/svg+xml,' + encodeURIComponent(sandwich.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="136" ')
          .replaceAll('class="pd-bread"', `fill="${light}" stroke="${dark}" stroke-width="1.6"`).replaceAll('class="pd-grill"', `fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"`)
          .replaceAll('class="pd-green"', 'fill="#7fae5b"').replaceAll('class="pd-fill"', 'fill="#c8553d"'));
        await picture.decode();
        const stamp = document.createElement('canvas');
        stamp.width = 64 * sharp; stamp.height = 46 * sharp;
        stamp.getContext('2d').drawImage(picture, 0, 0, stamp.width, stamp.height);
        return stamp;
      }));
      if (await Promise.race([tapped(find('.pv-hero')), closed]) === 'closed') { node.remove(); return; }
      const pictures = await stamps;
      const wide = innerWidth, high = innerHeight;
      canvas.width = wide * sharp; canvas.height = high * sharp;
      const box = find('.pv-hero').getBoundingClientRect();
      const [fromX, fromY] = [box.left + box.width / 2, box.top + box.height / 2];
      // Each one has its own place to land, close enough together to cover the screen.
      const all = [];
      for (let y = 0; y < high + 30; y += 28) for (let x = 0; x < wide + 40; x += 40) {
        all.push({x: x + jitter(16), y: y + jitter(12), turn: jitter(.7), spin: jitter(9), start: Math.random() ** .6 * 1900, lift: 60 + Math.random() * 240, picture: pictures[Math.floor(Math.random() * pictures.length)]});
      }
      all.sort((a, b) => a.start - b.start);
      function stamp(one, x, y, turn, size) {
        pen.setTransform(Math.cos(turn) * size, Math.sin(turn) * size, -Math.sin(turn) * size, Math.cos(turn) * size, x * sharp, y * sharp);
        pen.drawImage(one.picture, -32 * sharp, -23 * sharp);
      }
      // Run one stretch of the show; `each` draws one panino, given its own progress from 0 to 1.
      const run = (length, last, each) => new Promise(done => {
        const began = performance.now();
        const frame = now => {
          const time = quiet ? last : now - began;
          pen.setTransform(1, 0, 0, 1, 0, 0);
          pen.clearRect(0, 0, canvas.width, canvas.height);
          for (const one of all) { const t = Math.min(1, (time - one.start) / length); if (t > 0) each(one, t); }
          if (time < last && node.isConnected && node.open) requestAnimationFrame(frame); else done();
        };
        requestAnimationFrame(frame);
      });
      node.dataset.burst = 'true';
      find('.pv-hero').disabled = true;
      await run(900, 2900, (one, t) => {
        const ease = 1 - (1 - t) ** 3;
        stamp(one, fromX + (one.x - fromX) * ease, fromY + (one.y - fromY) * ease - Math.sin(Math.PI * t) * one.lift, one.turn + one.spin * (1 - ease), .3 + .7 * ease);
      });
      const collect = find('.pv-collect');
      collect.hidden = false;
      collect.focus();
      if (await Promise.race([tapped(collect), closed]) === 'closed') { node.remove(); return; }
      collect.hidden = true;
      const end = find('.pv-end');
      end.hidden = false;
      const deli = find('.pv-deli').getBoundingClientRect();
      const [toX, toY] = [deli.left + deli.width / 2, deli.top + deli.height / 2];
      for (const one of all) one.start = Math.random() * 1300;
      node.dataset.collecting = 'true';
      // Until its turn comes, each one waits where it landed.
      await new Promise(done => {
        const began = performance.now();
        const frame = now => {
          pen.setTransform(1, 0, 0, 1, 0, 0);
          pen.clearRect(0, 0, canvas.width, canvas.height);
          const time = quiet ? 9999 : now - began;
          for (const one of all) {
            const t = Math.max(0, (time - one.start) / 700);
            if (t < 1) stamp(one, one.x + (toX - one.x) * t * t, one.y + (toY - one.y) * t * t, one.turn + one.spin * t * t, 1 - .75 * t * t);
          }
          if (time < 2000 && node.isConnected && node.open) requestAnimationFrame(frame); else done();
        };
        requestAnimationFrame(frame);
      });
      node.dataset.done = 'true';
      const close = end.querySelector('button');
      close.focus();
      await Promise.race([tapped(close), closed]);
      node.remove();
    },
    // For earning every other panino in the book (Benjamin, December 28, 2026). The words are his.
    async poopnino() {
      const blades = Array.from({length: 70}, (_, i) => {
        const x = i * 10 + jitter(5), tall = 45 + Math.random() * 65, lean = jitter(16);
        return `<path d="M${x - 5} 122Q${x + lean / 3} ${122 - tall * .6} ${x + lean} ${122 - tall}Q${x + 4 + lean / 3} ${122 - tall * .5} ${x + 6} 122z" fill="${['#3f8f3a', '#57a944', '#2f7431'][i % 3]}"/>`;
      }).join('');
      const node = layer('poopnino', `<p class="pp-first">You’ve earned every last panino.</p>
        <div class="pp-stage"><i class="pp-beam"></i><div class="pw-steam"><i></i><i></i><i></i></div><div class="pp-star">${swirl}</div><i class="pp-fly"></i><i class="pp-fly"></i>
        <svg class="pw-dome" viewBox="0 0 240 130" aria-hidden="true"><circle cx="120" cy="11" r="9"/><path d="M12 128C12 62 58 22 120 22s108 40 108 106z"/><path class="pw-shine" d="M42 104c4-34 26-56 56-64"/></svg><div class="pw-plate"></div></div>
        <h2>The Poopnino</h2><p class="pp-words"><span>You need hobbies, homie.</span> <span>I love you, but you have to get out and touch grass.</span></p>
        <button type="button">Go touch grass</button><svg class="pp-grass" viewBox="0 0 700 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${blades}</svg>`);
      node.setAttribute('aria-label', 'The Poopnino');
      const button = node.querySelector('button');
      await new Promise(done => { button.addEventListener('click', done); node.addEventListener('close', done); });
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
  // The two one-of-a-kinds: divine for every golden one, then the poopnino for everything. Each plays once in each
  // browser, on whatever page finishes the set.
  function crown(book) {
    if (document.visibilityState !== 'visible') return; // don't play it in a tab nobody's looking at
    const now = counts(book);
    for (const [kind, earned] of [['divine', now.gold >= goldGoal], ['poopnino', now.every]]) {
      const key = `etb:${kind}:${book}`;
      if (!earned || read(key)) continue;
      try { localStorage.setItem(key, JSON.stringify({earned: new Date().toISOString()})); } catch { /* it can play again */ }
      win(kind);
    }
  }
  function win(kind, n = 1, before = 0) { if (n > 0) { line.push([kind, n, before]); play(); } }

  /* Minis pop up where they were earned, scattered, one for each; more than five show as one with a number. As they
     fade, the deli button wiggles to say they've landed (Benjamin, December 27, 2026). They come with nearly every
     answer, so they're quick, silent for screen readers, and never wait in line. */
  let touch = null; // where the student last clicked or pressed a key, here or in a practice frame
  function track(page, frame) {
    const mark = (x, y) => {
      const box = frame?.getBoundingClientRect() || {left: 0, top: 0};
      touch = {x: box.left + x, y: box.top + y, at: performance.now()};
    };
    page.addEventListener('pointerup', event => mark(event.clientX, event.clientY), true);
    page.addEventListener('keydown', event => {
      const box = event.target.getBoundingClientRect?.();
      if (box) mark(box.left + Math.min(box.width / 2, 160), box.top + box.height / 2);
    }, true);
  }
  const trackFrame = frame => { try { if (frame.contentDocument) track(frame.contentDocument, frame); } catch { /* another site's frame */ } };
  // Nothing clicked just now means the minis came from reading, so they show at the edge of the text.
  function earnedAt() {
    if (touch && performance.now() - touch.at < 1500) return touch;
    const text = document.querySelector('.reader')?.getBoundingClientRect();
    return {x: text ? text.right - 60 : innerWidth / 2, y: innerHeight * .55};
  }
  const scatter = {1: [[0, 0]], 2: [[-26, 6], [24, -14]], 3: [[-42, 6], [2, -28], [44, 0]], 4: [[-58, -4], [-18, -34], [22, 8], [60, -24]], 5: [[-74, 0], [-38, -38], [2, 6], [38, -44], [76, -8]]};
  const jitter = size => (Math.random() - .5) * 2 * size;
  async function minis(n) {
    const spots = scatter[n > 5 ? 1 : n];
    const node = document.createElement('div');
    node.className = 'pw pw-mini';
    node.setAttribute('aria-hidden', 'true');
    node.setAttribute('popover', 'manual');
    node.innerHTML = spots.map(() => `<span>${sandwich}${n > 5 ? `<b>+${n.toLocaleString()}</b>` : ''}</span>`).join('');
    const at = earnedAt(), side = n > 5 ? 75 : 110;
    node.style.left = `${Math.max(side, Math.min(innerWidth - side, at.x))}px`;
    node.style.top = `${Math.max(100, Math.min(innerHeight - 40, at.y - 52))}px`; // above the finger
    document.body.append(node);
    node.showPopover?.();
    const quiet = still();
    const done = [...node.children].map((one, i) => {
      const x = spots[i][0] + jitter(7), y = spots[i][1] + jitter(7), turn = n > 5 ? 0 : jitter(20);
      const place = (up, size) => `translate(-50%, -50%) translate(${x}px, ${y + up}px) rotate(${turn}deg) scale(${size})`;
      one.style.transform = place(0, 1);
      return quiet ? wait(1000) : one.animate(
        [{transform: place(14, .2), opacity: 0}, {transform: place(0, 1.25), opacity: 1, offset: .16}, {transform: place(0, 1), opacity: 1, offset: .28}, {transform: place(-6, 1), opacity: 1, offset: .65}, {transform: place(-34, .8), opacity: 0}],
        {duration: 1150, delay: Math.random() * 40 + i * 50, easing: 'ease-out', fill: 'both'}).finished.catch(() => {});
    });
    if (!quiet) setTimeout(wiggle, 900);
    await Promise.all(done);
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
    crown(page.book);
    play();
  }
  if (page && document.getElementById('paninis')) {
    track(document);
    document.querySelectorAll('iframe').forEach(trackFrame);
    document.addEventListener('load', event => { if (event.target.tagName === 'IFRAME') trackFrame(event.target); }, true);
    setTimeout(() => {
      last = counts(page.book);
      const try_ = new URLSearchParams(location.search).get('deli'); // ?deli=mini, bronze, silver, gold, divine, or poopnino plays one and saves nothing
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
  window.ETBPanini = {counts, draw: drawAll, win, crown};
  const home = page?.book || document.querySelector('[data-panini-case]')?.dataset.paniniCase;
  if (home) {
    setTimeout(() => crown(home), 1500);
    document.addEventListener('visibilitychange', () => setTimeout(() => crown(home), 600));
  }
})();
