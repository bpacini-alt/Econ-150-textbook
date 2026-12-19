(() => {
  'use strict';

  // The reader chapters on the mastery model, by book and chapter (the reader's data-book and data-chapter).
  // Each needs its Precise Practice bank loaded on the page. A chapter with a "blueprint" uses that hand-built
  // Practice Quiz; the others draw one from their bank (drawQuiz). Spiral review questions come from the
  // earlier chapters listed here for the same book. This file is shared by both textbook repositories.
  const chapters = {
    'learning:1': {
      bank: 'edcor-310-ch01', blueprint: 'ETBChapterOneQuiz', frqReward: 'chapter1-reasoning-self-check',
      canvas: {label: 'Week 1 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051504'}
    },
    'learning:2': {
      bank: 'edcor-310-ch02',
      canvas: {label: 'Week 1 Quiz in Canvas', href: 'https://byui.instructure.com/courses/423438/modules/items/45051504'},
      note: 'Once every concept in Chapters 1 and 2 is Proficient or Mastered, we think you’re ready to try the Week 1 quiz in Canvas. You may still need to study more.',
      prep: {
        title: 'Prepare for the Week 1 Quiz',
        text: 'The Week 1 quiz in Canvas covers Chapters 1 and 2. Rehearse the concepts from both chapters, plus Chapter 2’s short review on evidence, values, and brain myths.',
        links: [['Chapter 1 concept practice', '/chapter1#practice'], ['Chapter 2 concept practice', '#practice'],
          ['Chapter 2 review on evidence, values, and brain myths', '#week1-quiz-bridge']]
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
    'econ:0': {bank: 'econ-150-ch00'},
    'econ:1': {bank: 'econ-150-ch01'}
  };
  const quizLength = 10;
  const spiralSlots = 3;
  // Levels and how full each one makes a concept's circle (decided December 10, 2026; see PROJECT-PRIORITIES.md,
  // "Progress circles, the Mastery Tracker, and how practice counts"). Proficient and Mastered are both full;
  // Mastered turns the circle blue.
  const levels = ['Not Started', 'Practiced', 'Familiar', 'Proficient', 'Mastered'];
  const masteryTones = ['unstarted', 'started', 'familiar', 'practiced', 'mastered'];
  const fills = [0, 1 / 3, 2 / 3, 1, 1];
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
    return state.concepts[concept] ||= {attempted: false, familiar: false, quiz: false, independent: [], advanced: []};
  }

  // What concept practice alone can earn. Only first tries on questions the student hasn't seen count.
  // Tier 1 can reach Familiar; two first-try successes at Tier 2 or 3 reach Proficient. Practice never
  // reaches Mastered: only the Practice Quiz does (see checkQuestion).
  function practiceLevel(evidence) {
    if (evidence.independent.length >= 2) return 3;
    if (evidence.familiar) return 2;
    return evidence.attempted ? 1 : 0;
  }

  // The rule before December 10, 2026. Used once, so nobody loses a level they had already earned.
  function legacyLevel(evidence) {
    if (evidence.advanced.length >= 2) return 4;
    if (evidence.quiz || (evidence.foundation && evidence.application) || evidence.independent.length >= 2) return 3;
    if (evidence.familiar || evidence.independent.length) return 2;
    return evidence.attempted ? 1 : 0;
  }

  // Version 2 (December 10, 2026) stores each concept's level and a Panini count. Earlier progress keeps
  // the level it had, and its Panini balance carries over.
  function upgrade(saved) {
    saved.concepts ||= {};
    saved.seen ||= [];
    saved.paninis ||= [];
    if (saved.v === 2) return saved;
    saved.levels ||= {};
    for (const [number, evidence] of Object.entries(saved.concepts)) {
      saved.levels[number] = Math.max(saved.levels[number] || 0, legacyLevel({independent: [], advanced: [], ...evidence}));
    }
    saved.energy = (saved.energy || 0) + saved.paninis.length;
    saved.v = 2;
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
     where kind is "p" chapter practice, "q" Practice Quiz, "s" spiral review (logged under the earlier
     chapter it reviews), or "f" the written self-check. The oldest entries drop off past LOG_LIMIT. */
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

  // Tier 2 and Tier 3 multiple-choice items for a concept: what a drawn Practice Quiz and spiral review use.
  function choiceItems(concept, tier) {
    return concept.activities
      .filter(activity => activity.tier === tier && (activity.type || activity.kind) === 'choice')
      .flatMap(activity => activity.items || [])
      .filter(item => Array.isArray(item.options) && Number.isInteger(item.answer));
  }

  // A Practice Quiz drawn from the chapter's bank: one question per concept (Tier 3 for a concept that is
  // already Proficient, otherwise Tier 2), then more Tier 3 questions to fill, all mixed together with any
  // spiral review questions. Questions the student hasn't tried come first.
  function drawQuiz(bank, tried, shuffle, levelOf, slots) {
    const used = new Set();
    const questions = [];
    function take(concept, tier) {
      const pool = choiceItems(concept, tier).filter(item => !used.has(item.id));
      const fresh = pool.filter(item => !tried(item.id));
      const item = shuffle(fresh.length ? fresh : pool)[0];
      if (!item) return false;
      used.add(item.id);
      const number = Number(concept.number);
      questions.push({title: concept.name, tier, parts: [{...item, concept: number, tier, kind: 'choice'}]});
      return true;
    }
    for (const concept of shuffle(bank.concepts)) {
      if (questions.length >= slots) break;
      if (levelOf(Number(concept.number)) >= 3) take(concept, 3) || take(concept, 2);
      else take(concept, 2) || take(concept, 3);
    }
    for (let pass = 0; questions.length < slots && pass < 6; pass++) {
      for (const concept of shuffle(bank.concepts)) {
        if (questions.length >= slots) break;
        take(concept, 3) || take(concept, 2);
      }
    }
    return questions;
  }

  // Load another chapter's bank (for spiral review) from the same folder as this chapter's bank.
  function loadBank(id, nextTo) {
    if (window.PP_BANKS?.[id]) return Promise.resolve(window.PP_BANKS[id]);
    const here = document.querySelector(`script[src*="banks/${nextTo}.js"]`);
    const src = here ? new URL(`${id}.js`, here.src).href : `/practice/banks/${id}.js`;
    return new Promise(resolve => {
      const tag = element('script', '', {src});
      tag.onload = () => resolve(window.PP_BANKS?.[id] || null);
      tag.onerror = () => resolve(null);
      document.head.append(tag);
    });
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
    if (!concepts?.length || (config.blueprint && !window[config.blueprint])) return null;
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
      element('p', 'Only first tries on questions you haven’t seen count. Tier 1 can take a concept to Familiar. Two first-try successes at Tier 2 or 3 make it Proficient.'),
      element('p', 'A first-try correct answer on the Practice Quiz moves that concept up one level, once per quiz. The quiz is the only way to Mastered.'),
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
    const tierNote = element('p', 'Tier 1 practice can take a concept to Familiar (two thirds). Two first-try successes at Tier 2 or 3 make it Proficient (full). The Practice Quiz takes a Proficient concept to Mastered.');
    progressDetails.append(progressSummary, quizStanding, table, tierNote, guide);
    panel.append(progressToggle, masteryLabel, chapterMeter.wrapper, progressDetails);
    const placeProgress = () => {
      const locationForPanel = location.hash === '#practice' ? practiceProgress : quizProgress;
      if (panel.parentElement !== locationForPanel) locationForPanel.prepend(panel);
    };
    addEventListener('hashchange', placeProgress);
    placeProgress();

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
        correct.textContent = total ? `${total} distinct correct` : '';
        correct.hidden = !total;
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
      save();
    }

    function recordResult(evidence, tier, unit, correct, fresh) {
      evidence.attempted = true;
      let credited = false;
      if (correct) state.energy = (state.energy || 0) + (paniniForTier[tier] || 0);
      if (correct && fresh) evidence.familiar = true;
      if (correct) {
        evidence.correct ||= [...evidence.independent];
        if (!evidence.correct.includes(unit)) {
          evidence.correct.push(unit);
          credited = true;
        }
      }
      if (correct && fresh && tier >= 2) evidence.independent.push(unit);
      if (correct && tier === 3 && fresh) evidence.advanced.push(unit);
      if (!state.seen.includes(unit)) state.seen.push(unit);
      return credited;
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
        element('p', 'Each concept you get right on the first try moves up one level. Some questions may review earlier chapters; missing one of those moves a Mastered concept back to Proficient.'),
        start
      );
    }

    let starting = false;
    async function startQuiz() {
      if (starting) return;
      starting = true;
      currentState();
      let review = [];
      try { review = await spiralQuestions(); } catch { /* No review questions this time. */ }
      starting = false;
      const questions = config.blueprint
        ? [...window[config.blueprint].draw(bank, alreadyTried(), shuffle), ...review]
        : shuffle([...drawQuiz(bank, alreadyTried(), shuffle, levelOf, quizLength - review.length), ...review]);
      const choices = new Map(questions.flatMap(question => question.parts)
        .filter(part => part.kind === 'choice')
        .map(part => [part.id, shuffle(part.options.map((_, index) => index))]));
      round = {questions, choices, results: [], answers: [], index: -1, finished: false, raised: new Set()};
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
      fieldset.append(element('legend', question.title));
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
      const seen = question.review ? question.review.tried : alreadyTried();
      const parts = question.parts.map(part => {
        const option = Number(answers.get(part.id));
        return {...part, option, correct: option === part.answer, fresh: !seen(part.id)};
      });
      if (question.review) {
        logAnswer(book, question.review.chapter, question.review.concept, parts[0].tier, parts[0].id,
          parts[0].correct, parts[0].fresh, 's');
        const change = applyReview(parts[0], question.review);
        return {parts, correct: parts[0].correct, credited: new Set(), raised: new Map(), review: {...question.review, change}};
      }
      const credited = new Set();
      const raised = new Map();
      const before = new Map(parts.map(part => [part.concept, levelOf(part.concept)]));
      for (const {concept, tier, id, correct, fresh} of parts) {
        logAnswer(book, number, concept, tier, id, correct, fresh, 'q');
        const evidence = stateFor(state, concept);
        if (recordResult(evidence, tier, id, correct, fresh)) credited.add(concept);
        if (tier === 2 && correct && fresh) evidence.application = true;
      }
      if (question.tier === 1 && parts.every(part => part.correct && part.fresh)) {
        stateFor(state, parts[0].concept).foundation = true;
      }
      // The quiz moves a concept up one level for a first-try correct answer, once per quiz. Tier 1 parts
      // can raise a concept only as far as Familiar; Tier 2 and 3 can take a Proficient concept to Mastered.
      for (const {concept, tier, correct, fresh} of parts) {
        if (!correct || !fresh || round.raised.has(concept)) continue;
        const target = Math.min(tier >= 2 ? 4 : 2, before.get(concept) + 1);
        if (target <= levelOf(concept)) continue;
        state.levels[concept] = target;
        round.raised.add(concept);
        raised.set(concept, target);
      }
      return {parts, correct: parts.every(part => part.correct), credited, raised};
    }

    /* Spiral review: up to three questions from earlier chapters on the mastery model, from concepts the
       student already has at Proficient or better, longest-unreviewed first, using questions they haven't
       tried. A first-try right answer moves that concept up one level (once per quiz); a miss moves a
       Mastered concept back to Proficient. Nothing else in practice lowers a level. The result is saved in
       that chapter's own progress, and its Mastery Tracker summary is updated. */
    async function spiralQuestions() {
      const earlier = Object.entries(chapters)
        .filter(([id]) => id.startsWith(book + ':') && Number(id.split(':')[1]) < Number(number))
        .map(([id, chapterConfig]) => ({chapter: id.split(':')[1], config: chapterConfig}));
      const candidates = [];
      for (const {chapter: earlierNumber, config: earlierConfig} of earlier) {
        const key = storageKeyFor(book, earlierNumber);
        const saved = read(key);
        if (!saved) continue;
        upgrade(saved);
        const numbers = new Set([...Object.keys(saved.concepts), ...Object.keys(saved.levels || {})]);
        for (const concept of numbers) {
          if (levelIn(saved, concept) < 3) continue;
          candidates.push({chapter: earlierNumber, config: earlierConfig, key, concept: Number(concept), reviewed: saved.reviewed?.[concept] || ''});
        }
      }
      const picks = shuffle(candidates).sort((a, b) => a.reviewed.localeCompare(b.reviewed)).slice(0, spiralSlots);
      const questions = [];
      for (const pick of picks) {
        const earlierBank = await loadBank(pick.config.bank, bankId);
        const concept = earlierBank?.concepts.find(c => Number(c.number) === pick.concept);
        if (!concept) continue;
        const saved = upgrade(read(pick.key) || {});
        const attempts = read(`pp:${pick.config.bank}:${earlierBank.storage_version || 1}`)?.attempts || {};
        const tried = id => saved.seen.includes(id) || attempts[id] > 0;
        const pool = [...choiceItems(concept, 3), ...choiceItems(concept, 2)];
        const fresh = pool.filter(item => !tried(item.id));
        const item = shuffle(fresh.length ? fresh : pool)[0];
        if (!item) continue;
        const tier = choiceItems(concept, 3).includes(item) ? 3 : 2;
        questions.push({
          title: `Review from Chapter ${pick.chapter}: ${concept.name}`, tier,
          review: {chapter: pick.chapter, concept: pick.concept, name: concept.name, key: pick.key, bank: earlierBank, config: pick.config, tried},
          parts: [{...item, concept: pick.concept, tier, kind: 'choice'}]
        });
      }
      return questions;
    }

    function applyReview(part, review) {
      const saved = upgrade(read(review.key) || {});
      const evidence = stateFor(saved, review.concept);
      const before = levelIn(saved, review.concept);
      evidence.attempted = true;
      if (part.correct && part.fresh) evidence.familiar = true;
      if (part.correct && part.fresh && part.tier >= 2) evidence.independent.push(part.id);
      if (!saved.seen.includes(part.id)) saved.seen.push(part.id);
      saved.reviewed ||= {};
      saved.reviewed[review.concept] = new Date().toISOString();
      let change = null;
      const raisedKey = `${review.chapter}:${review.concept}`;
      if (part.correct && part.fresh && !round.raised.has(raisedKey) && before < 4) {
        saved.levels[review.concept] = before + 1;
        round.raised.add(raisedKey);
        change = before + 1;
      } else if (!part.correct && before === 4) {
        saved.levels[review.concept] = 3;
        change = 3;
      }
      // Mini Paninis go to this chapter, where the work was done.
      if (part.correct) state.energy = (state.energy || 0) + (paniniForTier[part.tier] || 0);
      try { localStorage.setItem(review.key, JSON.stringify(saved)); } catch { /* Progress stays in this page. */ }
      // Keep that chapter's Mastery Tracker summary current.
      const summaryKey = `etb:summary:${book}:${review.chapter}`;
      const summary = read(summaryKey);
      if (summary?.practice) {
        const list = review.bank.concepts.map(concept => levelIn(saved, Number(concept.number)));
        const all4 = list.every(level => level === 4);
        summary.practice.share = Number((list.reduce((sum, level) => sum + fills[level], 0) / list.length).toFixed(3));
        summary.practice.tone = ['none', 'started', 'familiar', 'proficient', 'mastered'][all4 ? 4 : Math.min(3, Math.max(...list))];
        summary.practice.done = list.every(level => level >= 3);
        summary.practice.mastered = all4 && saved.paninis.includes(frqRewardFor(book, review.chapter));
        summary.practice.label = `${list.filter(level => level >= 3).length} of ${list.length} concepts proficient`;
        try { localStorage.setItem(summaryKey, JSON.stringify(summary)); } catch { /* Progress stays in this page. */ }
      }
      return change;
    }

    function questionFeedback(result) {
      const feedback = element('div', '', {class: 'chapter-quiz-feedback', role: 'status', tabindex: '-1', 'data-result': result.correct ? 'correct' : 'missed'});
      feedback.append(element('strong', result.correct ? 'Correct.' : 'Review the parts you missed.'));
      const moved = concepts.filter(concept => result.raised?.has(concept.number))
        .map(concept => `${concept.name} is now ${levels[result.raised.get(concept.number)]}`);
      if (moved.length) feedback.append(element('p', `Moved up: ${moved.join('; ')}.`));
      const review = result.review;
      if (review?.change && result.correct) {
        feedback.append(element('p', `Review: ${review.name} (Chapter ${review.chapter}) is now ${levels[review.change]}.`));
      } else if (review?.change === 3) {
        feedback.append(element('p', `Review: ${review.name} (Chapter ${review.chapter}) moved back to Proficient. A first-try right answer on a later quiz brings it back to Mastered.`));
      } else if (review) {
        feedback.append(element('p', `Review from Chapter ${review.chapter}: ${review.name}.`));
      }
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
      quizStage.replaceChildren(heading, element('p', progressSummary.textContent));
      if (frq) quizStage.append(element('p', 'Next, try the draft free-response question below.'));
      if (results.some(result => result.parts.some(part => !part.fresh))) {
        quizStage.append(element('p', 'This round included review questions. Fresh answers can add new proficiency evidence.'));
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
