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

  const drawAll = () => document.querySelectorAll('[data-panini-case]').forEach(draw);
  drawAll();
  // The chapter's summary is saved a moment after a change, so draw again when the dialog opens.
  const dialog = document.getElementById('paninis');
  if (dialog) new MutationObserver(() => { if (dialog.open) requestAnimationFrame(() => requestAnimationFrame(drawAll)); }).observe(dialog, {attributes: true, attributeFilter: ['open']});
  document.addEventListener('etb:progress', () => setTimeout(drawAll, 100));
  addEventListener('storage', drawAll);
  addEventListener('pageshow', drawAll);
  window.ETBPanini = {counts, draw: drawAll};
})();
