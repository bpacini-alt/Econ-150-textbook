(() => {
  'use strict';

  // The reader chapters on the mastery model, by book and chapter (the reader's data-book and data-chapter).
  // Each needs its Precise Practice bank loaded on the page; the Practice Quiz is drawn from it (drawQuiz).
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
  // Mini Paninis are effort points: they never move a circle.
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
  // concept practice (see recordStreak). Practice never reaches Mastered: only passing the Practice Quiz does.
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
    if (saved.v === 3) return saved;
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
    saved.v = 3;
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
     where kind is "p" chapter practice, "q" Practice Quiz, or "f" the written self-check. ("s", spiral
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

  // Tier 2 and Tier 3 multiple-choice items for a concept: what the Practice Quiz uses.
  function choiceItems(concept, tier) {
    return concept.activities
      .filter(activity => activity.tier === tier && (activity.type || activity.kind) === 'choice')
      .flatMap(activity => activity.items || [])
      .filter(item => Array.isArray(item.options) && Number.isInteger(item.answer));
  }

  // The Practice Quiz, drawn from the chapter's bank: all Tier 3, spread evenly so every concept has a
  // question, then mixed together. The concept isn't named until the answer is checked, since naming it is a hint. (A concept with no Tier 3 choice items uses Tier 2.) Questions the student
  // hasn't tried come first.
  function drawQuiz(bank, tried) {
    const used = new Set();
    const questions = [];
    function take(concept, tier) {
      const pool = choiceItems(concept, tier).filter(item => !used.has(item.id));
      const fresh = pool.filter(item => !tried(item.id));
      const item = shuffle(fresh.length ? fresh : pool)[0];
      if (!item) return false;
      used.add(item.id);
      questions.push({tier, parts: [{...item, concept: Number(concept.number), tier, kind: 'choice'}]});
      return true;
    }
    for (let pass = 0; questions.length < quizLength && pass < quizLength; pass++) {
      for (const concept of shuffle(bank.concepts)) {
        if (questions.length >= quizLength) break;
        take(concept, 3) || take(concept, 2);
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

  function mount({chapter, practiceList, list, progressSummary, wallet, frq, book, number}) {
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
      element('p', 'It’s Proficient when you get four new questions right in a row, with at least one from Tier 2 and one from Tier 3. A miss starts the count over. Questions you’ve already seen don’t count either way.'),
      element('p', 'To reach Mastered, get 9 or 10 out of 10 on the Practice Quiz. Every Proficient concept moves up, except one you missed.'),
      element('p', 'You never lose a level you’ve earned.'),
      element('p', 'Progress is saved in this browser from practice done in the chapter.'));
    progressSummary.setAttribute('role', 'status');
    const oldWalletCopy = wallet.querySelector('.progress-summary');
    oldWalletCopy.textContent = `Mini Paninis are for effort. Earn ${paniniForTier[1]} for each correct Tier 1 answer, ${paniniForTier[2]} for Tier 2, and ${paniniForTier[3]} for Tier 3, repeats included; ${frqPaninis} for the free-response self-check; and ${perfectQuizPaninis} for a perfect Practice Quiz. Wrong answers don’t cost any, and Paninis don’t change your progress.`;
    wallet.querySelector('.paninis-counts').remove();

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
    const tierNote = element('p', 'Four new questions right in a row, with at least one from Tier 2 and one from Tier 3, make a concept Proficient. Passing the Practice Quiz makes it Mastered.');
    progressDetails.append(progressSummary, quizStanding, table, tierNote, guide);
    panel.append(progressToggle, masteryLabel, chapterMeter.wrapper, progressDetails);
    const placeProgress = () => {
      const locationForPanel = location.hash === '#practice' ? practiceProgress : quizProgress;
      if (panel.parentElement !== locationForPanel) locationForPanel.prepend(panel);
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
      const status = mastered === concepts.length && state.paninis.includes(frqReward) ? 'Chapter mastered. Homework complete.'
        : homeworkComplete ? 'Homework complete.' : 'Homework in progress.';
      progressSummary.textContent = `${status} ${ready} of ${concepts.length} concepts proficient or mastered.`;
      progressCount.textContent = homeworkComplete ? 'Homework Complete' : `${ready} of ${concepts.length} concepts ready`;
      const chapterLevel = mastered === concepts.length ? 4 : Math.min(3, Math.max(...scores));
      updateMasteryMeter(chapterMeter, chapterMastery, chapterLevel);
      if (round && !round.finished) {
        const checked = round.results.filter(Boolean);
        const correct = checked.filter(result => result.correct).length;
        quizStanding.textContent = `Current quiz: ${checked.length} of ${round.questions.length} checked, ${correct} correct.`;
      } else {
        quizStanding.textContent = state.latestQuiz ? `Latest quiz: ${state.latestQuiz.correct} of ${state.latestQuiz.total} correct.` : '';
      }
      quizStanding.hidden = !quizStanding.textContent;
      wallet.querySelector('[data-panini-balance]').textContent = state.energy || 0;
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
      logAnswer(book, number, concept, tier, unit, correct, fresh, 'p');
      recordResult(evidence, tier, unit, correct, fresh);
      if (fresh) recordStreak(evidence, tier, correct, tiersNeeded.get(Number(concept)));
      save();
    }

    function recordResult(evidence, tier, unit, correct, fresh) {
      evidence.tries = (evidence.tries || 0) + 1;
      evidence.correct ||= [...evidence.independent];
      if (correct) {
        state.energy = (state.energy || 0) + (paniniForTier[tier] || 0);
        if (!evidence.correct.includes(unit)) evidence.correct.push(unit);
        if (fresh && tier >= 2) evidence.independent.push(unit);
        if (fresh && tier === 3) evidence.advanced.push(unit);
      }
      if (!state.seen.includes(unit)) state.seen.push(unit);
    }

    const quiz = element('section', '', {id: 'chapter-practice-quiz', class: 'panel-block chapter-practice-quiz read-anchor'});
    const quizHeading = element('h2', `Chapter ${number} Practice Quiz`);
    const quizBody = element('div', '', {class: 'chapter-quiz-flow'});
    const markers = element('ol', '', {class: 'chapter-quiz-markers', 'aria-label': 'Quiz questions'});
    const quizStage = element('div');
    quizBody.append(markers, quizStage);
    const followUp = element('div');
    const frqShortcut = frq ? list.querySelector(`a[href="#${frq.id}"]`)?.closest('li') : null;
    let quizActive = false;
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
    const synthesis = chapter.querySelector('.etb-synthesis');
    if (synthesis) synthesis.after(quiz);
    else chapter.append(quiz);

    function alreadyTried() {
      const prior = read(engineKey)?.attempts || {};
      return id => state.seen.includes(id) || prior[id] > 0;
    }

    function showQuizStart() {
      const start = element('button', 'Start the Practice Quiz', {type: 'button', class: 'dialog-done'});
      start.addEventListener('click', startQuiz);
      showMarkers();
      quizStage.replaceChildren(
        element('p', 'Check each answer for feedback. You can start anywhere and come back to any question using the numbered markers.'),
        element('p', 'Ten Tier 3 questions, mixed across the chapter. Get 9 or 10 right, and every Proficient concept becomes Mastered, except one you missed.'),
        element('p', 'If you don’t pass, you keep everything you’ve earned. Each new try favors questions you haven’t seen.'),
        start
      );
    }

    function startQuiz() {
      currentState();
      const questions = drawQuiz(bank, alreadyTried());
      const choices = new Map(questions.flatMap(question => question.parts)
        .filter(part => part.kind === 'choice')
        .map(part => [part.id, shuffle(part.options.map((_, index) => index))]));
      round = {questions, choices, results: [], answers: [], index: -1, finished: false};
      week.hidden = true;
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
      showFrq();
      followUp.hidden = true;
      const question = round.questions[index];
      showMarkers(index);
      const position = element('p', `Question ${index + 1} of ${round.questions.length}`, {class: 'chapter-quiz-step', tabindex: '-1'});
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
        const label = nextIndex < 0 ? 'See score and FRQ' : 'Next unanswered question';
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
          state.quizFinished = true;
          state.latestQuiz = {correct: round.results.filter(result => result.correct).length, total: round.questions.length};
          if (state.latestQuiz.correct === state.latestQuiz.total) {
            state.energy = (state.energy || 0) + perfectQuizPaninis;
            state.perfectQuizzes = (state.perfectQuizzes || 0) + 1;
          }
          applyQuiz();
        }
        save();
        showMarkers(index);
        notice.remove();
        check.remove();
        showChecked(round.results[index]).focus();
      });
      quizStage.replaceChildren(position, form);
      position.focus();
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
        logAnswer(book, number, concept, tier, id, correct, fresh, 'q');
        recordResult(stateFor(state, concept), tier, id, correct, fresh);
      }
      return {parts, correct: parts.every(part => part.correct)};
    }

    // Passing the quiz (9 or 10 of 10) moves every Proficient concept to Mastered, except one the student
    // missed. Nothing in the quiz lowers a level.
    function applyQuiz() {
      const {results} = round;
      const right = results.filter(result => result.correct).length;
      const missed = new Set(results.filter(result => !result.correct).flatMap(result => result.parts.map(part => part.concept)));
      const asked = new Set(results.flatMap(result => result.parts.map(part => part.concept)));
      round.passed = right >= quizPass;
      round.mastered = [];
      if (!round.passed) return;
      state.quizzesPassed = (state.quizzesPassed || 0) + 1;
      for (const concept of concepts) {
        const id = Number(concept.number);
        if (!asked.has(id) || missed.has(id) || levelOf(id) !== 3) continue;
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
      const show = !quizActive && (state.quizFinished || state.paninis.includes(frqReward));
      if (frq) frq.hidden = !show;
      if (frqShortcut) frqShortcut.hidden = !show;
    }

    function finishQuiz() {
      currentState();
      const {questions, results} = round;
      const correctCount = results.filter(result => result.correct).length;
      renderProgress();
      quizActive = false;
      showFrq();
      showMarkers();
      const heading = element('h3', `${correctCount} of ${questions.length} correct`, {tabindex: '-1'});
      const outcome = round.passed ? 'You passed.' : `You need ${quizPass} of ${questions.length} to pass. You keep everything you’ve earned, so try again when you’re ready.`;
      quizStage.replaceChildren(heading, element('p', outcome));
      if (round.mastered.length) quizStage.append(element('p', `Now Mastered: ${round.mastered.join('; ')}.`));
      const notYet = concepts.filter(concept => levelOf(concept.number) < 3);
      if (round.passed && notYet.length) quizStage.append(element('p', 'Concepts that aren’t Proficient yet don’t move up. Finish their practice, then take the quiz again.'));
      quizStage.append(element('p', progressSummary.textContent));
      if (frq) quizStage.append(element('p', 'Next, try the draft free-response question below.'));
      if (results.some(result => result.parts.some(part => !part.fresh))) {
        quizStage.append(element('p', 'Some of these were questions you’ve seen before.'));
      }
      const next = element('ul', '', {class: 'practice-list'});
      for (const concept of concepts) {
        if (levelOf(concept.number) >= 3) continue;
        const button = element('button', `Practice ${concept.name}`, {type: 'button'});
        button.addEventListener('click', () => {
          addEventListener('hashchange', () => practiceButtons.get(concept.number).button.click(), {once: true});
          location.hash = 'practice';
        });
        const row = element('li');
        row.append(button);
        next.append(row);
      }
      const restart = element('button', 'Try another Practice Quiz', {type: 'button', class: 'dialog-done'});
      restart.addEventListener('click', startQuiz);
      followUp.replaceChildren();
      followUp.hidden = false;
      if (next.childElementCount) followUp.append(element('p', 'Keep practicing these concepts:'), next);
      followUp.append(restart);
      if (config.canvas) {
        const canvasLink = element('p');
        canvasLink.append(element('a', config.canvas.label, {href: config.canvas.href}));
        followUp.append(canvasLink);
      }
      heading.focus();
    }

    const invitation = element('p', '', {class: 'panel-block'});
    invitation.append(element('a', 'Take the chapter-end Practice Quiz', {href: '#chapter-practice-quiz'}));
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
      quiz.insertBefore(frq, followUp);
      task.prepend(element('p', 'Draft free-response question', {class: 'chapter-quiz-step'}));
      document.addEventListener('DOMContentLoaded', () => {
        frq.classList.remove('pp-frq-locked');
        frq.querySelector('.pp-frq-lock')?.remove();
      }, {once: true});
      if (task.lastElementChild?.textContent.startsWith("Your homework isn't done")) task.lastElementChild.remove();
      if (criteria.length) addReasoningSelfCheck(task, rubric, criteria);
    }
    showFrq();

    function addReasoningSelfCheck(task, rubric, criteria) {
      const form = element('form', '', {class: 'chapter-practice-quiz chapter-frq-check'});
      const response = element('textarea', '', {id: `chapter${number}-reasoning-response`, rows: '6', required: ''});
      form.append(element('label', 'Draft your recommendation', {for: response.id}), response,
        element('p', 'Copy your response before leaving the page. The browser saves your Panini, and the self-check is for practice.'));
      const fieldset = element('fieldset');
      fieldset.append(element('legend', 'Check each criterion you can point to in your response'));
      for (const criterion of criteria) {
        const label = element('label');
        label.append(element('input', '', {type: 'checkbox', required: ''}), document.createTextNode(criterion.textContent));
        fieldset.append(label);
      }
      const submit = element('button', 'Finish the rubric self-check', {type: 'submit', class: 'dialog-done'});
      const message = element('p', '', {role: 'status'});
      function showEarned() {
        if (!state.paninis.includes(frqReward)) return;
        submit.disabled = true;
        message.textContent = `Self-check done. You earned ${frqPaninis} Mini Paninis.`;
      }
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!response.value.trim()) {
          message.textContent = 'Write your recommendation before finishing the self-check.';
          response.focus();
          return;
        }
        currentState();
        if (!state.paninis.includes(frqReward)) {
          logAnswer(book, number, 0, 3, frqReward, true, true, 'f');
          state.paninis.push(frqReward);
          state.energy = (state.energy || 0) + frqPaninis;
        }
        save();
        showEarned();
      });
      rubric.querySelector('ol, ul').replaceWith(fieldset);
      rubric.before(form);
      rubric.append(submit, message);
      form.append(rubric);
      showEarned();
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
        energy: state.energy || 0
      };
    }
    renderProgress();
    const api = {record, snapshot};
    window.ETBChapterMastery.active = api;
    return api;
  }

  window.ETBChapterMastery = {mount};
})();
