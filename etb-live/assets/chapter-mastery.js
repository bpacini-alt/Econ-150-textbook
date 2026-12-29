(() => {
  'use strict';

  // The reader chapters on the mastery model, by book and chapter (the reader's data-book and data-chapter).
  // Each needs its Precise Practice bank loaded on the page; the Chapter Review and the
  // Mastery Challenge are drawn from it (drawReview, drawChallenge).
  // This file is shared by both textbook repositories.
  const chapters = {
    'learning:1': {
      bank: 'edcor-310-ch01', frqReward: 'chapter1-reasoning-self-check',
      canvas: {label: 'Week 1 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051504'}
    },
    'learning:2': {
      bank: 'edcor-310-ch02',
      canvas: {label: 'Week 1 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051504'},
      note: 'Once every concept in Chapters 1 and 2 is Proficient or Mastered, we think you’re ready to try the Week 1 quiz in Canvas. You may still need to study more.',
      prep: {
        title: 'Prepare for the Week 1 Quiz',
        text: 'The Week 1 quiz in Canvas covers Chapters 1 and 2. Rehearse the concepts from both chapters. Don’t skip the parts of Chapter 2 on brain myths and on facts and values.',
        links: [['Chapter 1 concept practice', '/chapter1#practice'], ['Chapter 2 concept practice', '#practice'],
          ['Chapter 2: brain myths, facts, and values', '#brain-myths']]
      }
    },
    'learning:3': {
      bank: 'edcor-310-ch03',
      canvas: {label: 'Week 2 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051536'}
    },
    'learning:4': {
      bank: 'edcor-310-ch04',
      canvas: {label: 'Week 2 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051536'}
    },
    'learning:5': {
      bank: 'edcor-310-ch05',
      canvas: {label: 'Week 3 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051568'}
    },
    'learning:6': {
      bank: 'edcor-310-ch06',
      canvas: {label: 'Week 3 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051568'}
    },
    'learning:7': {
      bank: 'edcor-310-ch07',
      canvas: {label: 'Week 4 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051594'}
    },
    'learning:8': {
      bank: 'edcor-310-ch08',
      canvas: {label: 'Week 4 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051594'}
    },
    'learning:9': {bank: 'edcor-310-ch09'},
    'learning:10': {bank: 'edcor-310-ch10'},
    'learning:11': {bank: 'edcor-310-ch11'},
    'learning:12': {bank: 'edcor-310-ch12'},
    'learning:13': {bank: 'edcor-310-ch13'},
    'learning:14': {bank: 'edcor-310-ch14'},
    'learning:15': {bank: 'edcor-310-ch15'},
    'learning:16': {bank: 'edcor-310-ch16'},
    'learning:17': {bank: 'edcor-310-ch17'},
    'learning:18': {bank: 'edcor-310-ch18'},
    'learning:19': {bank: 'edcor-310-ch19'},
    'learning:20': {bank: 'edcor-310-ch20'},
    'learning:21': {bank: 'edcor-310-ch21'},
    'learning:22': {bank: 'edcor-310-ch22'},
    'learning:23': {bank: 'edcor-310-ch23'},
    'learning:24': {bank: 'edcor-310-ch24'},
    'learning:25': {bank: 'edcor-310-ch25'},
    'learning:26': {bank: 'edcor-310-ch26'},
    'econ:0': {bank: 'econ-150-ch00'},
    'econ:1': {bank: 'econ-150-ch01'},
    'econ:2': {bank: 'econ-150-ch02'},
    'econ:3': {bank: 'econ-150-ch03'},
    'econ:4': {bank: 'econ-150-ch04'},
    'econ:5': {bank: 'econ-150-ch05'},
    'econ:6': {bank: 'econ-150-ch06'},
    'econ:7': {bank: 'econ-150-ch07'},
    'econ:8': {bank: 'econ-150-ch08'},
    'econ:9': {bank: 'econ-150-ch09'},
    'econ:10': {bank: 'econ-150-ch10'},
    'econ:11': {bank: 'econ-150-ch11'},
    'econ:12': {bank: 'econ-150-ch12'},
    'econ:13': {bank: 'econ-150-ch13'},
    'econ:14': {bank: 'econ-150-ch14'},
    'econ:15': {bank: 'econ-150-ch15'},
    'econ:16': {bank: 'econ-150-ch16'},
    'econ:17': {bank: 'econ-150-ch17'},
    'econ:18': {bank: 'econ-150-ch18'},
    'econ:19': {bank: 'econ-150-ch19'},
    'econ:20': {bank: 'econ-150-ch20'},
    'econ:21': {bank: 'econ-150-ch21'},
    'econ:22': {bank: 'econ-150-ch22'},
    'econ:23': {bank: 'econ-150-ch23'},
    'econ:24': {bank: 'econ-150-ch24'},
    'econ:25': {bank: 'econ-150-ch25'},
    'econ:26': {bank: 'econ-150-ch26'}
  };
  const quizLength = 10;
  const quizPass = 9;
  const streakNeeded = 4;
  // Levels and how full each one makes a concept's circle (decided December 24, 2026; see PROJECT-PRIORITIES.md,
  // "The ladder and Legendary: revised"). Proficient and Mastered are both full; Mastered turns the circle blue.
  // Level 1 is retired (it meant "attempted"). The numbers stay put so saved progress and exports keep working.
  const levels = ['Not Practiced', 'Not Practiced', 'Practiced', 'Proficient', 'Mastered'];
  const masteryTones = ['unstarted', 'unstarted', 'started', 'practiced', 'mastered'];
  const fills = [0, 0, 1 / 2, 1, 1];
  const masteryCap = 100;
  // Mini panini are effort points: they never move a circle. A right answer pays by tier, repeats included. A miss
  // pays one the first time a question is tried. panini/etb-panini.js adds them up with the other kinds.
  const paniniForTier = {1: 1, 2: 3, 3: 5};
  const frqPaninis = 20;
  const perfectQuizPaninis = 25;

  function element(tag, text, attributes = {}) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function shuffle(items) {
    const order = [...items];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function stateFor(state, concept) {
    return state.concepts[concept] ||= {tries: 0, streak: {count: 0, tiers: []}, independent: [], advanced: []};
  }

  // What practice alone can earn. Practiced: at least two tries and one right answer. Proficient: a streak in
  // concept practice (see recordStreak). Practice never reaches Mastered: only passing the Mastery Challenge does.
  function practiceLevel(evidence) {
    if (evidence.proficient) return 3;
    return evidence.tries >= 2 && evidence.correct?.length ? 2 : 0;
  }

  // Proficient takes four right in a row on questions the student hasn't seen, including at least one at
  // Tier 2 and one at Tier 3 (or whichever of those the concept has). A miss starts the streak over.
  function recordStreak(evidence, tier, correct, needed) {
    const streak = evidence.streak ||= {count: 0, tiers: []};
    if (!correct) {
      evidence.streak = {count: 0, tiers: []};
      return;
    }
    streak.count++;
    if (!streak.tiers.includes(tier)) streak.tiers.push(tier);
    if (streak.count >= streakNeeded && needed.every(t => streak.tiers.includes(t))) evidence.proficient = true;
  }

  // The rule from December 10 to 24, 2026. Used once, so nobody loses a level they had already earned.
  function levelBeforeStreaks(evidence) {
    if (evidence.independent?.length >= 2) return 3;
    return evidence.familiar ? 2 : 0;
  }

  // The rule before December 10, 2026. Used once, so nobody loses a level they had already earned.
  function legacyLevel(evidence) {
    if (evidence.advanced.length >= 2) return 4;
    if (evidence.quiz || (evidence.foundation && evidence.application) || evidence.independent.length >= 2) return 3;
    if (evidence.familiar || evidence.independent.length) return 2;
    return evidence.attempted ? 1 : 0;
  }

  // Version 2 (December 10, 2026) stores each concept's level and a Panini count. Version 3 (December 24,
  // 2026) moves to the streak rule. Earlier progress keeps the level it had, and its Panini balance carries over.
  function upgrade(saved) {
    saved.concepts ||= {};
    saved.seen ||= [];
    saved.paninis ||= [];
    saved.levels ||= {};
    if (saved.v === 4) return saved;
    if (saved.v === 3) return openStarted(saved);
    if (saved.v !== 2) {
      for (const [number, evidence] of Object.entries(saved.concepts)) {
        saved.levels[number] = Math.max(saved.levels[number] || 0, legacyLevel({independent: [], advanced: [], ...evidence}));
      }
      saved.energy = (saved.energy || 0) + saved.paninis.length;
    }
    for (const [number, evidence] of Object.entries(saved.concepts)) {
      const level = Math.max(saved.levels[number] || 0, levelBeforeStreaks(evidence));
      saved.levels[number] = level >= 2 ? level : 0;
      evidence.independent ||= [];
      evidence.advanced ||= [];
      evidence.correct ||= [...evidence.independent];
      evidence.tries = evidence.correct.length ? 2 : evidence.attempted ? 1 : 0;
    }
    return openStarted(saved);
  }

  // Version 4 (December 24, 2026) adds the reading locks. A chapter the student had already started stays open.
  function openStarted(saved) {
    saved.readingOpen = Object.values(saved.concepts).some(evidence => evidence.tries > 0)
      || Object.values(saved.levels).some(level => level >= 2);
    saved.v = 4;
    return saved;
  }

  function levelIn(saved, number) {
    return Math.max(saved.levels?.[number] || 0, practiceLevel(stateFor(saved, number)));
  }

  const storageKeyFor = (book, number) => `etb:chapter-mastery:${book}:${number}:v1`;

  /* Practice log (December 2026): one line per answer, kept in this browser beside the progress it
     explains. My Data exports it with the progress, so a progress file shows when and how the work was
     done, and import can tell which device practiced a chapter most recently. Each entry is
       [time (ms), chapter, concept, tier, question id, right (1/0), first try (1/0), kind]
     where kind is "p" concept practice, "r" Chapter Review, "q" Mastery Challenge, "b" the
     Mastery Challenge taken as a no-credit pre-quiz, "l" a Legendary run, or "f" the written self-check. ("s", spiral
     review inside the Practice Quiz, was used until December 24, 2026.) The oldest entries drop off past LOG_LIMIT. */
  const LOG_FIELDS = ['time', 'chapter', 'concept', 'tier', 'question', 'right', 'firstTry', 'kind'];
  const LOG_LIMIT = 6000;
  const logKeyFor = book => `etb:log:${book}:v1`;
  function logAnswer(book, chapter, concept, tier, question, right, firstTry, kind) {
    try {
      const key = logKeyFor(book);
      const saved = read(key);
      const log = saved?.v === 1 && Array.isArray(saved.entries) ? saved : {v: 1, fields: LOG_FIELDS, entries: []};
      log.entries.push([Date.now(), Number(chapter), Number(concept) || 0, Number(tier) || 0, String(question || ''),
        right ? 1 : 0, firstTry ? 1 : 0, kind]);
      if (log.entries.length > LOG_LIMIT) log.entries.splice(0, log.entries.length - LOG_LIMIT);
      localStorage.setItem(key, JSON.stringify(log));
    } catch { /* The log is a record, never a reason for practice to fail. */ }
  }
  const frqRewardFor = (book, number) => chapters[`${book}:${number}`]?.frqReward || `${book}-chapter${number}-reasoning-self-check`;

  // Tier 2 and Tier 3 multiple-choice items for a concept: what the Chapter Review and Mastery Challenge use.
  function choiceItems(concept, tier) {
    return concept.activities
      .filter(activity => activity.tier === tier && (activity.type || activity.kind) === 'choice')
      .flatMap(activity => activity.items || [])
      .filter(item => Array.isArray(item.options) && Number.isInteger(item.answer));
  }

  function picker(tried) {
    const used = new Set();
    // A question of this tier the student hasn't tried, or null. With `repeat`, an old one if there's no new one.
    return (concept, tier, repeat) => {
      const pool = choiceItems(concept, tier).filter(item => !used.has(item.id));
      const fresh = pool.filter(item => !tried(item.id));
      const item = shuffle(fresh.length || !repeat ? fresh : pool)[0];
      if (!item) return null;
      used.add(item.id);
      return {tier, parts: [{...item, concept: Number(concept.number), tier, kind: 'choice'}]};
    };
  }

  // The Mastery Challenge: all Tier 3, spread evenly so every concept has a question, then mixed together.
  // (A concept with no Tier 3 choice items uses Tier 2.) Questions the student hasn't tried come first.
  // The concept isn't named until the answer is checked, since naming it is a hint.
  function drawChallenge(bank, tried) {
    const pick = picker(tried);
    const questions = [];
    for (let pass = 0; questions.length < quizLength && pass < quizLength; pass++) {
      for (const concept of shuffle(bank.concepts)) {
        if (questions.length >= quizLength) break;
        const question = pick(concept, 3, true) || pick(concept, 2, true);
        if (question) questions.push(question);
      }
    }
    return shuffle(questions);
  }

  // The Chapter Review: Tier 2 and Tier 3 questions mixed across the chapter. Concepts that aren't Proficient
  // yet get up to four each, and the rest fill in, so it stays mixed even when one concept is left.
  function drawReview(bank, tried, levelOf) {
    const pick = picker(tried);
    const questions = [];
    const rounds = [
      ...Array.from({length: streakNeeded}, () => shuffle(bank.concepts.filter(concept => levelOf(concept.number) < 3))),
      ...Array.from({length: quizLength}, () => shuffle(bank.concepts.filter(concept => levelOf(concept.number) >= 3))),
      ...Array.from({length: quizLength}, () => shuffle(bank.concepts))
    ];
    for (const [pass, concepts] of rounds.entries()) {
      for (const concept of concepts) {
        if (questions.length >= quizLength) return shuffle(questions);
        const tiers = pass % 2 ? [3, 2] : [2, 3];
        // Alternate tiers even when only old questions are left at one of them: a streak needs both.
        const question = pick(concept, tiers[0], true) || pick(concept, tiers[1], true) || pick(concept, 1, true);
        if (question) questions.push(question);
      }
    }
    return shuffle(questions);
  }

  function makeMasteryMeter(label, max) {
    const wrapper = element('div', '', {class: 'chapter-readiness-meter'});
    const bar = element('progress', '', {class: 'chapter-readiness-bar', max, value: 0, 'aria-label': label});
    const percent = element('span', '0%', {class: 'chapter-readiness-percent', 'aria-hidden': 'true'});
    wrapper.append(bar, percent);
    return {wrapper, bar, percent};
  }

  function updateMasteryMeter({wrapper, bar, percent}, value, level) {
    const label = `${Math.floor(100 * value / bar.max)}%`;
    wrapper.dataset.tone = masteryTones[level];
    bar.value = value;
    bar.setAttribute('aria-valuetext', `${label} toward mastery`);
    percent.textContent = label;
  }

  function mount({chapter, practiceList, list, progressSummary, frq, book, number}) {
    const config = chapters[`${book}:${number}`];
    if (!config) return null;
    const bankId = config.bank;
    const bank = window.PP_BANKS?.[bankId];
    const concepts = bank?.concepts;
    if (!concepts?.length) return null;
    const storageKey = storageKeyFor(book, number);
    const frqReward = frqRewardFor(book, number);

    let state = upgrade(read(storageKey) || {});
    let round = null;
    const roundNames = {review: 'Chapter Review', challenge: 'Mastery Challenge', pre: 'Pre-quiz'};
    // What the reader knows about reading (reader.js calls setReading).
    let reading = {done: true, left: 0, mark: null};
    const currentState = () => { state = upgrade(read(storageKey) || state); };
    const levelOf = concept => levelIn(state, concept);
    const engineKey = `pp:${bankId}:${bank.storage_version || 1}`;
    const unitTiers = new Map();
    for (const concept of concepts) {
      for (const activity of concept.activities) {
        for (const unit of [...(activity.items || []), ...(activity.cards || []), ...(activity.rounds || [])]) {
          unitTiers.set(unit.id, activity.tier);
        }
      }
    }
    const tiersNeeded = new Map(concepts.map(concept =>
      [Number(concept.number), [2, 3].filter(tier => concept.activities.some(activity => activity.tier === tier))]));
    // Only new questions count toward the four in a row, until a concept has none left at that tier. Then old
    // ones count too, so nobody gets stuck. An immediate retry of the same question never counts.
    function counts(concept, tier, unit, fresh, ids) {
      if (fresh) return true;
      const tried = alreadyTried();
      return stateFor(state, concept).last !== unit && ids.length > 0 && ids.every(tried);
    }
    const unitsAt = (concept, tier) => concepts.find(entry => Number(entry.number) === Number(concept)).activities
      .filter(activity => activity.tier === tier)
      .flatMap(activity => [...(activity.items || []), ...(activity.cards || []), ...(activity.rounds || [])].map(unit => unit.id));
    const practiceButtons = new Map();
    for (const concept of concepts) {
      const button = list.querySelector(`button[data-practice-concept="${concept.number}"]`);
      if (!button) return null;
      const evidence = element('span', '', {class: 'concept-practice-evidence', id: `concept-practice-status-${concept.number}`});
      const badge = element('span', '', {class: 'concept-practice-status'});
      const correct = element('span', '', {class: 'concept-practice-count'});
      button.setAttribute('aria-label', button.textContent);
      button.setAttribute('aria-describedby', evidence.id);
      evidence.append(badge, correct);
      button.append(evidence);
      practiceButtons.set(concept.number, {button, badge, correct});
    }

    const guide = element('details', '', {class: 'mastery-note'});
    guide.append(element('summary', 'How progress works'),
      element('p', 'Homework is complete when every concept is Proficient or Mastered.'),
      element('p', 'A concept is Practiced after at least two tries and one right answer.'),
      element('p', 'It’s Proficient when you get four new questions right in a row, with at least one from Tier 2 and one from Tier 3. A miss starts the count over. Questions you’ve already seen don’t count either way, unless you’ve used up the new ones.'),
      element('p', 'The Chapter Review at the end of the chapter counts toward the same four in a row.'),
      element('p', 'When every concept is Proficient, the Mastery Challenge opens. Get 9 or 10 out of 10, and every concept becomes Mastered, except one you missed.'),
      element('p', 'You never lose a level you’ve earned.'),
      element('p', 'Progress is saved in this browser from practice done in the chapter.'));
    progressSummary.setAttribute('role', 'status');

    const practiceProgress = progressSummary.parentElement;
    practiceProgress.querySelector('h2')?.remove();
    const quizProgress = element('div', '', {class: 'chapter-quiz-progress'});
    const panel = element('section', '', {class: 'chapter-progress-panel'});
    const progressDetails = element('div', '', {id: 'chapter-progress', class: 'chapter-progress-details', hidden: ''});
    const progressCount = element('span', '', {id: 'chapter-progress-count', class: 'chapter-progress-count'});
    const masteryLabel = element('p', 'Progress Toward Mastery', {class: 'chapter-mastery-label'});
    const chapterMeter = makeMasteryMeter('Chapter progress toward mastery', concepts.length * masteryCap);
    const progressToggle = element('button', '', {
      class: 'chapter-progress-toggle', type: 'button', 'aria-expanded': 'false',
      'aria-controls': progressDetails.id, 'aria-label': 'Homework Progress', 'aria-describedby': progressCount.id
    });
    progressToggle.append(element('span', 'Homework Progress'), progressCount);
    progressToggle.addEventListener('click', () => {
      const open = progressDetails.hidden;
      progressDetails.hidden = !open;
      progressToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        currentState();
        renderProgress();
      }
    });
    const quizStanding = element('p', '', {class: 'chapter-progress-score'});
    const table = element('table', '', {class: 'chapter-progress-table'});
    const tableHead = element('thead');
    const headers = element('tr');
    for (const label of ['Concept', 'Status', 'Tier 1', 'Tier 2', 'Tier 3']) {
      headers.append(element('th', label, {scope: 'col'}));
    }
    tableHead.append(headers);
    const tableBody = element('tbody');
    const progressRows = new Map();
    for (const concept of concepts) {
      const row = element('tr');
      const name = element('span', concept.name, {id: `chapter-progress-concept-${concept.number}`});
      const header = element('th', '', {scope: 'row', 'aria-labelledby': name.id});
      const meter = makeMasteryMeter(`${concept.name} progress toward mastery`, masteryCap);
      meter.wrapper.classList.add('concept-readiness-meter');
      meter.bar.classList.add('concept-readiness-bar');
      const cells = Array.from({length: 4}, () => element('td'));
      header.append(name, meter.wrapper);
      row.append(header, ...cells);
      tableBody.append(row);
      progressRows.set(concept.number, {meter, cells});
    }
    table.append(element('caption', 'Distinct correct responses by tier'), tableHead, tableBody);
    const tierNote = element('p', 'Four new questions right in a row, with at least one from Tier 2 and one from Tier 3, make a concept Proficient. Passing the Mastery Challenge makes it Mastered.');
    progressDetails.append(progressSummary, quizStanding, table, tierNote, guide);
    panel.append(progressToggle, masteryLabel, chapterMeter.wrapper, progressDetails);
    const placeProgress = () => {
      // The details live in the Practice view. The end of the chapter shows the path instead.
      if (panel.parentElement !== practiceProgress) practiceProgress.prepend(panel);
    };
    addEventListener('hashchange', placeProgress);
    placeProgress();

    // The streak toward Proficient, and which tier it still needs once it's long enough.
    function streakText(evidence, number) {
      const {count = 0, tiers = []} = evidence.streak || {};
      if (!count) return '';
      const missing = tiersNeeded.get(Number(number)).filter(tier => !tiers.includes(tier));
      return count >= streakNeeded && missing.length
        ? `${count} in a row; still needs Tier ${missing.join(' and Tier ')}`
        : `${count} of ${streakNeeded} in a row`;
    }

    function renderProgress() {
      let chapterMastery = 0;
      const scores = concepts.map(concept => {
        const evidence = stateFor(state, concept.number);
        const score = levelOf(concept.number);
        const {badge, correct} = practiceButtons.get(concept.number);
        const units = evidence.correct || evidence.independent;
        const total = units.length;
        const counts = [0, 0, 0];
        for (const unit of units) {
          const tier = unitTiers.get(unit);
          if (tier) counts[tier - 1]++;
        }
        const conceptMastery = Math.round(fills[score] * masteryCap);
        chapterMastery += conceptMastery;
        badge.textContent = levels[score];
        badge.dataset.level = score;
        correct.textContent = score < 3 ? streakText(evidence, concept.number) : total ? `${total} distinct correct` : '';
        correct.hidden = !correct.textContent;
        const {meter, cells} = progressRows.get(concept.number);
        updateMasteryMeter(meter, conceptMastery, score);
        cells[0].textContent = levels[score];
        counts.forEach((count, tier) => { cells[tier + 1].textContent = count; });
        return score;
      });
      const ready = scores.filter(score => score >= 3).length;
      const mastered = scores.filter(score => score === 4).length;
      const homeworkComplete = ready === concepts.length;
      const status = mastered === concepts.length ? (!frq || state.paninis.includes(frqReward) ? 'Chapter mastered. Homework complete.' : 'Every concept is Mastered. The written question is the last step.')
        : homeworkComplete ? 'Homework complete.' : 'Homework in progress.';
      progressSummary.textContent = `${status} ${ready} of ${concepts.length} concepts proficient or mastered.`;
      progressCount.textContent = homeworkComplete ? 'Homework Complete' : `${ready} of ${concepts.length} concepts ready`;
      const chapterLevel = mastered === concepts.length ? 4 : Math.min(3, Math.max(...scores));
      updateMasteryMeter(chapterMeter, chapterMastery, chapterLevel);
      if (round && !round.finished) {
        const checked = round.results.filter(Boolean);
        const correct = checked.filter(result => result.correct).length;
        quizStanding.textContent = `${roundNames[round.mode]}: ${checked.length} of ${round.questions.length} checked, ${correct} correct.`;
      } else {
        quizStanding.textContent = state.latestQuiz ? `Latest Mastery Challenge: ${state.latestQuiz.correct} of ${state.latestQuiz.total} correct.` : '';
      }
      quizStanding.hidden = !quizStanding.textContent;
      if (!round && quizStage.childElementCount && !document.activeElement?.closest('.gate-ready')) showCards();
      document.dispatchEvent(new CustomEvent('etb:progress'));
    }

    function save() {
      try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Progress stays in this page. */ }
      renderProgress();
    }

    function record(event) {
      const {concept, tier, unit, correct, attempt} = event || {};
      if (event?.bank !== bankId || !practiceButtons.has(concept) || !unit || typeof correct !== 'boolean') return;
      currentState();
      const evidence = stateFor(state, concept);
      const fresh = attempt === 1 && !state.seen.includes(unit);
      const counted = counts(concept, tier, unit, fresh, unitsAt(concept, tier));
      logAnswer(book, number, concept, tier, unit, correct, fresh, 'p');
      recordResult(evidence, tier, unit, correct, fresh);
      if (counted) recordStreak(evidence, tier, correct, tiersNeeded.get(Number(concept)));
      save();
    }

    function recordResult(evidence, tier, unit, correct, fresh) {
      evidence.tries = (evidence.tries || 0) + 1;
      evidence.correct ||= [...evidence.independent];
      if (!correct && fresh) state.energy = (state.energy || 0) + 1;
      if (correct) {
        state.energy = (state.energy || 0) + (paniniForTier[tier] || 0);
        if (!evidence.correct.includes(unit)) evidence.correct.push(unit);
        if (fresh && tier >= 2) evidence.independent.push(unit);
        if (fresh && tier === 3) evidence.advanced.push(unit);
      }
      if (!state.seen.includes(unit)) state.seen.push(unit);
      evidence.last = unit;
    }

    const quiz = element('section', '', {id: 'chapter-practice-quiz', class: 'panel-block chapter-practice-quiz read-anchor'});
    const quizHeading = element('h2', `Finish Chapter ${number}`);
    const quizBody = element('div', '', {class: 'chapter-quiz-flow'});
    const markers = element('ol', '', {class: 'chapter-quiz-markers', 'aria-label': 'Questions'});
    const quizStage = element('div');
    quizBody.append(markers, quizStage);
    const followUp = element('div');
    const frqShortcut = frq ? list.querySelector(`a[href="#${frq.id}"]`)?.closest('li') : null;
    let quizActive = false;
    const explain = element('details', '', {class: 'finish-explain'}); // the written task, folded up
    // A box to prepare for the Canvas quiz, for chapters that have one (config.prep).
    const week = element('section', '', {class: 'etb-note week-one-prep', 'aria-labelledby': 'week-one-prep-title'});
    if (config.prep) {
      const weekBody = element('div', '', {class: 'etb-note-body'});
      const weekLinks = element('ul');
      for (const [label, href] of [...config.prep.links, ...(config.canvas ? [[config.canvas.label, config.canvas.href]] : [])]) {
        const row = element('li');
        row.append(element('a', label, {href}));
        weekLinks.append(row);
      }
      weekBody.append(element('p', config.prep.text));
      if (config.note) weekBody.append(element('p', config.note));
      weekBody.append(weekLinks);
      week.append(element('h3', config.prep.title, {id: 'week-one-prep-title', class: 'etb-note-label'}), weekBody);
    } else {
      week.hidden = true;
    }
    quiz.append(quizHeading, quizProgress, week, quizBody, followUp);
    /* A round fills the screen, so the chapter isn't beside it (Benjamin, December 26, 2026). Leaving keeps the
       round, and the end of the chapter offers it again. */
    const full = element('dialog', '', {class: 'round-full'});
    const fullName = element('b');
    const fullLeave = element('button', 'Leave', {type: 'button'});
    const fullBar = element('div', '', {class: 'round-bar'});
    const fullIn = element('div', '', {class: 'round-in'});
    fullBar.append(fullName, fullLeave);
    full.append(fullBar, fullIn);
    function fillScreen() {
      fullName.textContent = `${roundNames[round.mode]} · Chapter ${number}`;
      full.setAttribute('aria-label', fullName.textContent);
      document.documentElement.toggleAttribute('data-round', !round.finished); // panini wait for the score
      if (full.open) return;
      fullIn.append(quizBody, followUp);
      quiz.append(full);
      full.showModal();
    }
    function emptyScreen() {
      document.documentElement.removeAttribute('data-round');
      if (!full.isConnected) return;
      week.after(quizBody, followUp);
      full.close();
      full.remove();
      document.dispatchEvent(new Event('etb:panini'));
    }
    function leaveRound() {
      if (!round) return;
      if (round.mode === 'pre') { endPreQuiz(); return; }
      if (round.finished) { showQuizStart('[data-step="now"] h3, h3'); return; }
      const form = quizStage.querySelector('form');
      if (form && !round.results[round.index]) round.answers[round.index] = new FormData(form);
      emptyScreen();
      quizActive = false;
      markers.hidden = true;
      showCards();
      const back = element('div', '', {class: 'finish-resume'});
      back.append(element('p', `Your ${roundNames[round.mode]} is on question ${round.index + 1} of ${round.questions.length}.`),
        action('Keep going', () => { markers.hidden = false; round.index = round.index < 0 ? 0 : round.index; quizStage.replaceChildren(); showQuestion(round.index); }));
      quizStage.prepend(back);
      back.querySelector('button').focus();
    }
    fullLeave.addEventListener('click', leaveRound);
    full.addEventListener('cancel', event => { event.preventDefault(); leaveRound(); });
    const synthesis = chapter.querySelector('.etb-synthesis');
    if (synthesis) synthesis.after(quiz);
    else chapter.append(quiz);

    function alreadyTried() {
      const prior = read(engineKey)?.attempts || {};
      return id => state.seen.includes(id) || prior[id] > 0;
    }

    const ready = () => concepts.every(concept => levelOf(concept.number) >= 3);
    const reviewOpen = () => reading.done || state.readingOpen;
    const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

    // The two cards at the end of the chapter, before a round starts.
    function showQuizStart(focus) {
      currentState();
      emptyScreen();
      round = null;
      quizActive = false;
      showFrq();
      markers.hidden = true;
      followUp.hidden = true;
      showCards();
      if (focus) quizStage.querySelector(focus)?.focus();
    }
    const allMastered = () => concepts.every(concept => levelOf(concept.number) === 4);
    const written = () => !frq || state.paninis.includes(frqReward);
    /* The end of the chapter is one path (Benjamin, December 26, 2026): read, get every concept to Proficient, take
       the Mastery Challenge, answer the written question (required again December 28, in chapters that have one).
       Only the step the student is on is open. The last step is a question mark until the whole unit is Mastered,
       and nothing on the page explains it. */
    function showCards() {
      showFrq();
      const passed = allMastered();
      const done = [reviewOpen(), ready(), passed, ...(frq ? [written()] : [])];
      done[1] &&= done[0];
      const first = done.indexOf(false);
      const now = first < 0 ? done.length : first;
      const path = element('ol', '', {class: 'finish-path'});
      const step = (index, title, ...body) => {
        const status = done[index] ? 'done' : index === now ? 'now' : 'later';
        const node = element('li', '', {class: 'finish-step', 'data-step': status});
        node.append(element('span', status === 'done' ? '✓' : String(index + 1), {class: 'finish-dot', 'aria-hidden': 'true'}));
        const words = element('div');
        const heading = element('h3', title, {tabindex: '-1'});
        if (status === 'done') heading.append(element('span', ' (done)', {class: 'finish-sr'}));
        words.append(heading, ...body.filter(Boolean));
        node.append(words);
        path.append(node);
      };
      const row = (...kids) => { const node = element('div', '', {class: 'gate-actions'}); node.append(...kids.filter(Boolean)); return node; };
      step(0, 'Read the chapter', ...(now === 0 ? [
        element('p', `${count(reading.left, 'concept', 'concepts')} left.`),
        row(reading.resume && action('Pick up where I left off', reading.resume),
          action('I’ve already read it', () => { reading.mark?.(); showQuizStart('[data-step="now"] h3'); }, Boolean(reading.resume)))] : []));
      step(1, now > 1 ? 'Every concept is Proficient' : 'Get every concept to Proficient',
        element('p', now > 1 ? 'Your homework is finished.' : 'This finishes your homework.'), now === 1 && conceptChips(), now === 1 && practiceRow());
      step(2, passed ? 'Every concept is Mastered' : 'Take the Mastery Challenge',
        now < 2 && element('p', `Ten questions, mixed across the chapter. Get ${quizPass} or 10 right to master it.`),
        now === 2 && challengeForm(),
        passed && row(action('Take it again for practice', event => event.currentTarget.parentElement.replaceWith(challengeForm()), true)));
      if (frq) step(3, 'Answer the written question',
        !written() && element('p', 'Work through one bigger problem in your own words. Then grade yourself, or have an AI grade it.'),
        ready() && row(action(written() ? 'See my answer' : 'Go to the question', () => { explain.open = true; explain.scrollIntoView({block: 'start'}); explain.querySelector('summary').focus({preventScroll: true}); }, now !== 3)));
      const over = first < 0;
      const door = secret();
      if (door) step(done.length, door.earned ? 'Legendary' : '?', over && door.open && !door.earned && row(action('Something’s open', () => { location.href = door.href; })));
      quizStage.replaceChildren(...(over ? [element('p', 'Chapter Mastered', {class: 'finish-crown'})] : []), path);
    }
    function conceptChips() {
      const list = element('ul', '', {class: 'finish-chips'});
      for (const concept of concepts) {
        const level = levelOf(concept.number);
        const chip = element('li', '', {'data-ready': String(level >= 3)});
        const streak = level < 3 ? streakText(stateFor(state, concept.number), concept.number) : '';
        chip.append(element('span', level >= 3 ? '✓' : '○', {'aria-hidden': 'true'}), concept.name, element('small', level >= 3 ? 'Proficient' : streak || levels[level]));
        list.append(chip);
      }
      return list;
    }
    function openConcept(concept) {
      if (full.open) showQuizStart();
      addEventListener('hashchange', () => practiceButtons.get(concept.number).button.click(), {once: true});
      location.hash = 'practice';
    }
    function practiceRow() {
      const next = concepts.find(concept => levelOf(concept.number) < 3);
      const row = element('div', '', {class: 'gate-actions'});
      row.append(action(`Practice ${next.name}`, () => openConcept(next)), action('Mix it up: Chapter Review', () => startRound('review'), true));
      return row;
    }
    // The unit's last secret: {href, open, earned}, or null when the unit doesn't have one yet.
    function secret() {
      const [first, last, href] = {learning: [1, 8, '/unit-1-review#legendary'], econ: [0, 8, '/unit-1-review#legendary']}[book] || [];
      if (!href || Number(number) < first || Number(number) > last) return null;
      let open = Boolean(read(`etb:legendary-units:${book}`)?.open?.[1]);
      if (!open) {
        open = true;
        for (let n = first; n <= last; n++) {
          open &&= n === Number(number) ? allMastered() && written() : Boolean(read(`etb:summary:${book}:${n}`)?.practice?.mastered);
        }
      }
      return {href, open, earned: Boolean(read(`etb:legendary:${book}:${number}`)?.earned)};
    }
    function action(text, run, quiet) {
      const button = element('button', text, {type: 'button', class: quiet ? 'dialog-done gate-quiet' : 'dialog-done'});
      button.addEventListener('click', run);
      return button;
    }
    function challengeForm() {
      const form = element('form', '', {class: 'gate-ready'});
      const id = `chapter${number}-prediction`;
      const select = element('select', '', {id, 'aria-describedby': `${id}-note`});
      select.append(element('option', 'Pick a number', {value: ''}));
      for (let n = quizLength; n >= 0; n--) select.append(element('option', String(n), {value: n}));
      const note = element('p', '', {id: `${id}-note`, class: 'gate-note', role: 'status'});
      const buttons = element('div', '', {class: 'gate-actions'});
      buttons.append(element('button', 'I’m ready', {type: 'submit', class: 'dialog-done'}), action('Not yet, give me a review', () => startRound('review'), true));
      form.append(element('p', 'Do you feel ready to show your mastery?', {class: 'gate-question'}),
        element('p', `Ten questions, mixed across the chapter. Get ${quizPass} or 10 right, and every concept becomes Mastered, except one you missed.`),
        element('label', 'Without looking back, how many of the 10 do you think you’ll get right?', {for: id}), select, buttons, note);
      select.addEventListener('change', () => { note.textContent = ''; });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (select.value === '') {
          note.textContent = 'Pick a number first.';
          select.focus();
          return;
        }
        startRound('challenge', Number(select.value));
      });
      return form;
    }

    /* The pre-quiz sits before the first concept, where it can still help. The quiz moves up there for the
       round and back to the end of the chapter afterward. */
    const quizHome = document.createComment('the end of the chapter');
    const preQuiz = element('aside', '', {class: 'pre-quiz', 'data-narrate': 'skip', 'aria-label': 'Pre-quiz'});
    function showPreQuiz() {
      preQuiz.replaceChildren(element('p', 'Want to see what’s coming? Try ten questions before you read. It’s fine to miss a lot. Your score doesn’t count, but you’ll still earn mini panini.'),
        action('Take the pre-quiz', () => { quiz.before(quizHome); preQuiz.replaceChildren(quiz); startRound('pre'); }, true));
      preQuiz.hidden = concepts.some(concept => levelOf(concept.number) >= 3);
    }
    function endPreQuiz() {
      quizHome.replaceWith(quiz);
      showQuizStart();
      showPreQuiz();
      preQuiz.scrollIntoView({block: 'center'});
      preQuiz.querySelector('button')?.focus({preventScroll: true});
    }

    function startRound(mode, predicted) {
      currentState();
      if (mode === 'challenge' && !ready()) { showQuizStart(); return; }
      const questions = mode === 'review' ? drawReview(bank, alreadyTried(), levelOf) : drawChallenge(bank, alreadyTried());
      const choices = new Map(questions.flatMap(question => question.parts)
        .filter(part => part.kind === 'choice')
        .map(part => [part.id, shuffle(part.options.map((_, index) => index))]));
      round = {mode, predicted, before: new Map(concepts.map(concept => [concept.number, levelOf(concept.number)])),
        questions, choices, results: [], answers: [], index: -1, finished: false};
      week.hidden = true;
      markers.hidden = false;
      renderProgress();
      showQuestion(0);
    }

    function showMarkers(current = -1) {
      const total = round?.questions.length || quizLength;
      const items = Array.from({length: total}, (_, index) => {
        const result = round?.results[index];
        const status = result ? (result.correct ? 'Correct' : 'Missed') : 'Unanswered';
        const marker = element('li', '', {'data-result': status.toLowerCase()});
        const button = element('button', result ? (result.correct ? '✓' : '×') : String(index + 1), {
          type: 'button', 'aria-label': `Question ${index + 1}: ${status}`
        });
        button.disabled = !round;
        if (index === current) button.setAttribute('aria-current', 'step');
        button.addEventListener('click', () => showQuestion(index));
        marker.append(button);
        return marker;
      });
      markers.replaceChildren(...items);
    }

    function showQuestion(index) {
      const previous = quizStage.querySelector('form');
      if (previous && round.index >= 0 && !round.results[round.index]) {
        round.answers[round.index] = new FormData(previous);
      }
      round.index = index;
      quizActive = true;
      fillScreen();
      showFrq();
      followUp.hidden = true;
      const question = round.questions[index];
      showMarkers(index);
      const position = element('p', `${roundNames[round.mode]} · Question ${index + 1} of ${round.questions.length}`, {class: 'chapter-quiz-step', tabindex: '-1'});
      const form = element('form');
      const fieldset = element('fieldset', '', {class: 'chapter-quiz-question', 'data-tier': question.tier});
      for (const part of question.parts) {
        fieldset.append(renderPart(part, round.choices.get(part.id)));
      }
      form.append(fieldset);
      const saved = round.answers[index];
      if (saved) {
        for (const input of form.elements) {
          if (input.type === 'radio' || input.type === 'checkbox') input.checked = saved.get(input.name) === input.value;
          if (input.tagName === 'SELECT' && saved.has(input.name)) input.value = saved.get(input.name);
        }
      }

      function showChecked(result) {
        fieldset.disabled = true;
        const after = round.questions.findIndex((_, i) => i > index && !round.results[i]);
        const nextIndex = after < 0 ? round.questions.findIndex((_, i) => !round.results[i]) : after;
        const label = nextIndex < 0 ? 'See your score' : 'Next unanswered question';
        const next = element('button', label, {type: 'button', class: 'dialog-done'});
        next.addEventListener('click', () => nextIndex < 0 ? finishQuiz() : showQuestion(nextIndex));
        const feedback = questionFeedback(result);
        form.append(feedback, next);
        return feedback;
      }

      const notice = element('p', '', {role: 'status'});
      const check = element('button', 'Check answer', {type: 'submit', class: 'dialog-done'});
      if (round.results[index]) showChecked(round.results[index]);
      else form.append(check, notice);
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (round.results[index]) return;
        const answers = new FormData(form);
        if (question.parts[0].kind === 'check' && !question.parts.some(part => answers.has(part.id))) {
          notice.textContent = 'Select at least one answer before checking.';
          form.elements.namedItem(question.parts[0].id).focus();
          return;
        }
        round.answers[index] = answers;
        round.results[index] = checkQuestion(question, answers);
        if (round.questions.every((_, i) => round.results[i])) {
          round.finished = true;
          round.right = round.results.filter(result => result.correct).length;
          if (round.mode !== 'pre') state.quizFinished = true;
          if (round.mode === 'challenge') finishChallenge();
        }
        save();
        showMarkers(index);
        notice.remove();
        check.remove();
        showChecked(round.results[index]).focus();
      });
      quizStage.replaceChildren(position, form);
      full.scrollTop = 0;
      position.focus({preventScroll: true});
    }

    function renderPart(part, order) {
      if (part.kind === 'match') {
        const label = element('label', part.prompt, {class: 'chapter-quiz-match'});
        const select = element('select', '', {name: part.id, required: ''});
        select.append(element('option', 'Choose a category', {value: ''}));
        part.options.forEach((label, index) => select.append(element('option', label, {value: index})));
        label.append(select);
        return label;
      }
      if (part.kind === 'check') {
        const label = element('label');
        label.append(element('input', '', {type: 'checkbox', name: part.id, value: '1'}), document.createTextNode(part.prompt));
        return label;
      }
      const group = element('fieldset', '', {class: 'chapter-quiz-choice'});
      group.append(element('legend', part.prompt));
      for (const index of order) {
        const label = element('label');
        label.append(element('input', '', {type: 'radio', name: part.id, value: index, required: ''}),
          document.createTextNode(part.options[index]));
        group.append(label);
      }
      return group;
    }

    function checkQuestion(question, answers) {
      currentState();
      const seen = alreadyTried();
      const parts = question.parts.map(part => {
        const option = Number(answers.get(part.id));
        return {...part, option, correct: option === part.answer, fresh: !seen(part.id)};
      });
      for (const {concept, tier, id, correct, fresh} of parts) {
        logAnswer(book, number, concept, tier, id, correct, fresh, {review: 'r', challenge: 'q', pre: 'b'}[round.mode]);
        if (round.mode === 'pre') { // no credit toward a level, but it pays minis, once for each question (Benjamin, December 28, 2026)
          if (fresh) state.energy = (state.energy || 0) + (correct ? paniniForTier[tier] || 0 : 1);
          if (!state.seen.includes(id)) state.seen.push(id);
          continue;
        }
        const evidence = stateFor(state, concept);
        const counted = round.mode === 'review' && counts(concept, tier, id, fresh,
          choiceItems(concepts.find(entry => Number(entry.number) === concept), tier).map(item => item.id));
        recordResult(evidence, tier, id, correct, fresh);
        if (counted) recordStreak(evidence, tier, correct, tiersNeeded.get(concept));
      }
      return {parts, correct: parts.every(part => part.correct)};
    }

    // Passing the Mastery Challenge (9 or 10 of 10) moves every Proficient concept to Mastered, except one the
    // student missed. Nothing in it lowers a level. The student's prediction is saved beside the score.
    function finishChallenge() {
      const {results, right, predicted, questions} = round;
      state.latestQuiz = {correct: right, total: questions.length};
      state.predictions = [...(state.predictions || []), {at: new Date().toISOString(), predicted, right, total: questions.length}].slice(-50);
      if (right === questions.length) {
        state.energy = (state.energy || 0) + perfectQuizPaninis;
        state.perfectQuizzes = (state.perfectQuizzes || 0) + 1;
      }
      const missed = new Set(results.filter(result => !result.correct).flatMap(result => result.parts.map(part => part.concept)));
      const asked = new Set(results.flatMap(result => result.parts.map(part => part.concept)));
      round.passed = right >= quizPass;
      round.mastered = [];
      if (!round.passed) return;
      state.quizzesPassed = (state.quizzesPassed || 0) + 1;
      for (const concept of concepts) {
        const id = Number(concept.number);
        // Some concepts (Key Aphorisms) have no questions the challenge can ask, so a pass covers them.
        const askable = [2, 3].some(tier => choiceItems(concept, tier).length);
        if ((askable && !asked.has(id)) || missed.has(id) || levelOf(id) !== 3) continue;
        state.levels[id] = 4;
        round.mastered.push(concept.name);
      }
    }

    function questionFeedback(result) {
      const feedback = element('div', '', {class: 'chapter-quiz-feedback', role: 'status', tabindex: '-1', 'data-result': result.correct ? 'correct' : 'missed'});
      feedback.append(element('strong', result.correct ? 'Correct.' : 'Review the parts you missed.'));
      const names = concepts.filter(concept => result.parts.some(part => part.concept === Number(concept.number))).map(concept => concept.name);
      feedback.append(element('p', `Concept: ${names.join('; ')}`));
      const notes = element('ul');
      for (const {prompt, options, answer, why, correct, kind} of result.parts) {
        if (correct) continue;
        const row = element('li');
        const labels = kind === 'check' ? ['Leave unchecked', 'Select this example'] : options;
        row.append(element('strong', prompt), element('p', `Best answer: ${labels[answer]}`), element('p', why));
        notes.append(row);
      }
      if (notes.childElementCount) feedback.append(notes);
      else if (result.parts.length === 1) feedback.append(element('p', result.parts[0].why));
      return feedback;
    }

    function showFrq() {
      const show = !quizActive && (ready() || state.paninis.includes(frqReward));
      explain.hidden = !show;
      if (frqShortcut) frqShortcut.hidden = !show;
    }

    function finishQuiz() {
      currentState();
      const {mode, questions, results, right, predicted, before} = round;
      renderProgress();
      quizActive = false;
      fillScreen();
      document.dispatchEvent(new Event('etb:panini'));
      showFrq();
      showMarkers();
      const heading = element('h3', `${right} of ${questions.length} correct`, {tabindex: '-1'});
      quizStage.replaceChildren(heading);
      const say = text => quizStage.append(element('p', text));
      const missedNames = concepts.filter(concept => results.some(result => !result.correct && result.parts.some(part => part.concept === Number(concept.number)))).map(concept => concept.name);
      if (mode === 'pre') {
        say('That was a pre-quiz, so it didn’t change your progress.');
        if (missedNames.length) say(`Watch for these as you read and practice: ${missedNames.join('; ')}.`);
      } else if (mode === 'review') {
        const up = concepts.filter(concept => before.get(concept.number) < 3 && levelOf(concept.number) >= 3).map(concept => concept.name);
        if (up.length) say(`Now Proficient: ${up.join('; ')}.`);
        if (ready() && up.length) say('Every concept is Proficient, so the Mastery Challenge is open.');
        say(progressSummary.textContent);
      } else {
        say(round.passed ? 'You passed.' : `You need ${quizPass} of ${questions.length} to pass. You keep everything you’ve earned, so try again when you’re ready.`);
        const gap = right - predicted;
        say(`You predicted ${predicted}. You got ${right}. ${gap === 0 ? 'You know what you know.'
          : gap > 0 ? 'You know more than you thought.'
          : gap === -1 ? 'That’s close.' : 'Feeling ready and being ready can be different. Look at the ones you missed before you try again.'}`);
        if (round.mastered.length) say(`Now Mastered: ${round.mastered.join('; ')}.`);
        say(progressSummary.textContent);
      }
      
      if (mode !== 'pre' && results.some(result => result.parts.some(part => !part.fresh))) say('Some of these were questions you’ve seen before.');
      const next = element('ul', '', {class: 'practice-list'});
      for (const concept of concepts) {
        if (levelOf(concept.number) >= 3) continue;
        const button = element('button', `Practice ${concept.name}`, {type: 'button'});
        const streak = streakText(stateFor(state, concept.number), concept.number);
        if (streak) button.append(element('span', streak));
        button.addEventListener('click', () => openConcept(concept));
        const row = element('li');
        row.append(button);
        next.append(row);
      }
      followUp.replaceChildren();
      followUp.hidden = false;
      if (next.childElementCount && mode !== 'pre') followUp.append(element('p', 'Keep practicing these concepts:'), next);
      followUp.append(mode === 'pre' ? action('Start reading', endPreQuiz) : action('Back to your progress', () => showQuizStart('[data-step="now"] h3, h3')));
      if (config.canvas && mode !== 'pre') {
        const canvasLink = element('p');
        canvasLink.append(element('a', config.canvas.label, {href: config.canvas.href}));
        followUp.append(canvasLink);
      }
      heading.focus();
    }

    const invitation = element('p', '', {class: 'panel-block'});
    invitation.append(element('a', 'Go to the end of the chapter', {href: '#chapter-practice-quiz'}));
    practiceList.before(invitation);
    chapter.querySelector('.pp-ready')?.remove();
    list.querySelector('button[data-practice-concept="ready"]')?.closest('li').remove();
    showQuizStart();

    if (frq) {
      const task = frq.querySelector('.etb-frq') || frq;
      // The rubric: a details box holding .etb-rubric, or one whose summary names a rubric, criteria, or
      // scoring guide (some chapters also have a sample answer in a details box before it).
      const boxes = [...task.querySelectorAll('details')];
      const rubric = boxes.find(box => box.querySelector('.etb-rubric'))
        || boxes.find(box => /rubric|criteria|scoring/i.test(box.querySelector('summary')?.textContent || ''))
        || boxes.find(box => box.querySelector('li'));
      const criteria = [...(rubric?.querySelectorAll('li') || [])];
      frq.classList.add('chapter-quiz-frq');
      explain.append(element('summary', 'The Written Question'), frq);
      quiz.insertBefore(explain, followUp);
      document.addEventListener('DOMContentLoaded', () => {
        frq.classList.remove('pp-frq-locked');
        frq.querySelector('.pp-frq-lock')?.remove();
      }, {once: true});
      if (task.lastElementChild?.textContent.startsWith("Your homework isn't done")) task.lastElementChild.remove();
      addWritten(task, boxes, rubric, criteria);
    }
    showFrq();
    const firstConcept = document.getElementById('concept-1');
    if (firstConcept) { firstConcept.before(preQuiz); showPreQuiz(); }

    /* The written question (Benjamin, December 28, 2026). A chapter isn't mastered until the student has worked at
       this level: write first, then get it graded, by themselves with the rubric or by an AI they already use. The
       sample answer and rubric stay put away until there's an answer to compare. No score is required, so an honest
       grade costs nothing. An AI grader built into the book is planned; it would replace the copy-and-paste step. */
    function addWritten(task, boxes, rubric, criteria) {
      const key = `etb:written:${book}:${number}`;
      const enough = 30; // words
      const words = text => text.trim().split(/\s+/).filter(Boolean).length;
      let mine = read(key) || {};
      const keep = change => { mine = {...mine, v: 1, ...change}; try { localStorage.setItem(key, JSON.stringify(mine)); } catch { /* it stays on this page */ } };
      const question = plain(task, boxes);
      const rubricText = rubric ? plain(rubric.querySelector('.etb-reveal-body') || rubric, []) : '';
      const others = boxes.filter(box => box !== rubric);
      const box = element('div', '', {class: 'written'});
      const response = element('textarea', '', {id: `chapter${number}-written`, rows: '8'});
      response.value = mine.text || '';
      const tally = element('p', '', {class: 'written-count'});
      const note = element('p', '', {class: 'written-note', role: 'status'});
      const next = element('button', 'I’m done writing', {type: 'button', class: 'dialog-done'});
      const grade = element('div', '', {class: 'written-grade'});
      box.append(element('label', 'Your answer', {for: response.id}), response, tally, next, note, grade);
      if (/\b(graph|diagram|draw)\b/i.test(question.replace(/no graph/gi, ''))) tally.before(element('p', 'If the question asks for a graph, draw it on paper and describe it here: what’s on each axis, what shifts, and where things end up.'));
      if (rubric) rubric.replaceWith(box); else task.append(box);
      [...others].reverse().forEach(other => box.after(other));

      const countWords = () => { tally.textContent = `${words(response.value)} words. Saved in this browser as you type, and included if you download your progress.`; };
      response.addEventListener('input', () => { keep({text: response.value}); countWords(); note.textContent = ''; });
      next.addEventListener('click', () => {
        const have = words(response.value);
        if (have < enough) { note.textContent = `Write a little more first. You have ${have} words, and you need at least ${enough}.`; response.focus(); return; }
        keep({text: response.value, ready: true});
        show();
        grade.querySelector('h4')?.focus();
      });

      function finish(how, extra) {
        currentState();
        keep({how, ...extra, done: new Date().toISOString()});
        if (!state.paninis.includes(frqReward)) {
          logAnswer(book, number, 0, 3, frqReward, true, true, 'f');
          state.paninis.push(frqReward);
          state.energy = (state.energy || 0) + frqPaninis;
        }
        save();
        show();
        if (!round) showCards();
        grade.querySelector('.written-done')?.focus();
      }
      function self() {
        const form = element('form', '', {class: 'written-self'});
        form.append(element('p', 'Read each line of the rubric, then look for it in your answer. Be honest. You don’t need a perfect score to finish.'));
        criteria.forEach((criterion, index) => {
          const row = element('fieldset');
          const legend = element('legend');
          legend.append(...[...criterion.cloneNode(true).childNodes]);
          row.append(legend);
          for (const [value, text] of [['yes', 'It’s in my answer'], ['no', 'Not yet']]) {
            const label = element('label');
            label.append(element('input', '', {type: 'radio', name: `written-${index}`, value, required: ''}), text);
            row.append(label);
          }
          form.append(row);
        });
        form.append(element('button', 'Finish grading', {type: 'submit', class: 'dialog-done'}));
        form.addEventListener('submit', event => {
          event.preventDefault();
          const marks = [...new FormData(form).values()];
          finish('self', {got: marks.filter(mark => mark === 'yes').length, of: marks.length});
        });
        return form;
      }
      function ai() {
        const form = element('form', '', {class: 'written-ai'});
        const prompt = element('textarea', '', {rows: '6', readonly: '', 'aria-label': 'What to paste'});
        prompt.value = `I'm a college student. Please grade my answer to the question below, using the rubric.\n\nFor each line of the rubric, tell me whether my answer has it, partly has it, or is missing it, and quote the part of my answer you're judging. Then tell me the one thing that would improve my answer most. Be honest and specific, and don't rewrite the answer for me.\n\nQUESTION\n${question}\n\nRUBRIC\n${rubricText || 'There is no rubric. Judge whether the reasoning is correct, complete, and clear.'}\n\nMY ANSWER\n${response.value.trim()}`;
        const copied = element('p', '', {class: 'written-note', role: 'status'});
        const copy = element('button', 'Copy the question, rubric, and my answer', {type: 'button', class: 'dialog-done'});
        copy.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(prompt.value); copied.textContent = 'Copied. Open an AI below and paste it in.'; }
          catch { prompt.focus(); prompt.select(); copied.textContent = 'Your browser wouldn’t copy it. The text is selected, so copy it yourself.'; }
        });
        const links = element('p', '', {class: 'written-links'});
        links.append('Then open ');
        [['ChatGPT', 'https://chatgpt.com/'], ['Claude', 'https://claude.ai/new'], ['Gemini', 'https://gemini.google.com/app']].forEach(([name, href], index) => {
          links.append(index === 0 ? '' : index === 2 ? ', or ' : ', ', element('a', name, {href, target: '_blank', rel: 'noopener'}));
        });
        links.append(' and paste it in.');
        const look = element('details');
        look.append(element('summary', 'See what gets copied'), prompt);
        const id = `chapter${number}-written-fix`;
        const fix = element('textarea', '', {id, rows: '2', required: ''});
        fix.value = mine.fix || '';
        form.append(copy, copied, links,
          element('p', 'Leave your name out. An AI can get this wrong, so if it disagrees with the rubric, go with the rubric. If the question asks for a graph, describe yours in words or give the AI a photo of it.'), look,
          element('label', 'What’s one thing it told you to improve?', {for: id}), fix,
          element('button', 'Finish', {type: 'submit', class: 'dialog-done'}));
        form.addEventListener('submit', event => {
          event.preventDefault();
          if (words(fix.value) < 4) { fix.setCustomValidity('Say it in a short sentence.'); fix.reportValidity(); return; }
          finish('ai', {fix: fix.value.trim()});
        });
        fix.addEventListener('input', () => fix.setCustomValidity(''));
        return form;
      }
      function choose() {
        const heading = element('h4', written() ? 'Grade It Again' : 'Now Get It Graded', {tabindex: '-1'});
        const pick = element('div', '', {class: 'gate-actions'});
        const spot = element('div');
        const open = build => { spot.replaceChildren(build()); spot.querySelector('button, input, textarea')?.focus(); };
        if (criteria.length) pick.append(action('Grade it myself', () => open(self)));
        pick.append(action('Have an AI grade it', () => open(ai), Boolean(criteria.length)));
        return [heading, pick, spot];
      }
      function show() {
        const started = Boolean(mine.ready) || written();
        others.forEach(other => { other.hidden = !started; });
        next.hidden = started;
        const kids = [];
        if (written()) {
          const done = element('div', '', {class: 'written-done', tabindex: '-1'});
          done.append(element('p', `Done. You earned ${frqPaninis} mini panini.`));
          if (mine.how === 'self') done.append(element('p', mine.got === mine.of ? `You found all ${mine.of} parts of the rubric in your answer.` : `You found ${mine.got} of ${mine.of} parts of the rubric in your answer. Add what’s missing while it’s fresh.`));
          if (mine.how === 'ai') done.append(element('p', `To improve: ${mine.fix}`));
          kids.push(done);
        }
        if (started) kids.push(...choose());
        grade.replaceChildren(...kids);
        countWords();
      }
      show();
    }
    // A question as plain text, to paste somewhere else.
    function plain(node, skip) {
      const lines = [];
      let line = '';
      const flush = () => { if (line.trim()) lines.push(line.replace(/\s+/g, ' ').trim()); line = ''; };
      const walk = item => {
        if (item.nodeType === 3) { line += item.data; return; }
        if (item.nodeType !== 1 || skip.includes(item) || item.matches('style, script, form, button, summary, .pp-frq-lock, .etb-frq-badge')) return;
        if (item.matches('img, svg')) { const said = item.getAttribute('alt') || item.getAttribute('aria-label') || item.querySelector('title')?.textContent; if (said) line += ` [Picture: ${said}] `; return; }
        const block = /^(P|DIV|LI|UL|OL|H[1-6]|TR|TABLE|SECTION|FIGURE|FIGCAPTION|BLOCKQUOTE)$/.test(item.tagName);
        if (block) flush();
        if (item.tagName === 'LI') line = item.parentElement.tagName === 'OL' ? `${[...item.parentElement.children].indexOf(item) + 1}. ` : '- ';
        if (item.tagName === 'TD' || item.tagName === 'TH') line += ' | ';
        item.childNodes.forEach(walk);
        if (item.matches('.pt, .tag')) line += ' ';
        if (block) flush();
      };
      node.childNodes.forEach(walk);
      flush();
      return lines.join('\n');
    }

    addEventListener('storage', event => {
      if (event.key !== storageKey) return;
      currentState();
      renderProgress();
      showFrq();
    });
    // What the Progress drawer and the Mastery Tracker show (reader.js reads this).
    function snapshot() {
      currentState();
      const list = concepts.map(concept => ({number: Number(concept.number), name: concept.name, level: levelOf(concept.number)}));
      const frqDone = state.paninis.includes(frqReward);
      return {
        mode: 'mastery', levels, fills, concepts: list, frq: Boolean(frq), frqDone,
        homeworkComplete: list.every(concept => concept.level >= 3),
        mastered: list.every(concept => concept.level === 4) && (!frq || frqDone),
        energy: state.energy || 0, readingOpen: Boolean(state.readingOpen)
      };
    }
    // reader.js reports reading here: {done, left (concepts not read yet), mark (marks them all read)}.
    function setReading(next) {
      const changed = next.done !== reading.done || next.left !== reading.left;
      reading = next;
      if (changed && !round && !document.activeElement?.closest('.gate-ready')) showCards();
    }
    renderProgress();
    const api = {record, snapshot, setReading};
    window.ETBChapterMastery.active = api;
    return api;
  }

  window.ETBChapterMastery = {mount};
})();
