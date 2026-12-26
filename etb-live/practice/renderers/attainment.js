/* Concept attainment: compare labeled examples, choose a rule, test fresh cases.
 * The shared choice renderer handles every response, feedback, and keyboard input.
 * A round is a versioned unit; each response records its permanent step ID.
 */
(function (PP) {
  "use strict";
  const { esc, order } = PP.util;

  PP.register("attainment", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const rounds = activity.rounds;
      let cleanup = null;
      const scoreRound = activity.score_round === true;

      function startRound() {
        const r = rounds[PP.deal(st, "rounds", rounds.length, 1)[0]];
        st.roundId = r.id; st.version = r._v;
        st.stepId = r.steps[0].id; st.question = {};
        st.stageId = r.elimination ? r.elimination.stages[0].id : null;
        st.phase = activity.staged ? "eliminate" : "choice";
        st.ruleOrder = r.elimination ? order(r.elimination.rules.length) : [];
        st.committed = []; st.cuts = []; st.none = false; st.checked = false; st.counted = [];
        st.roundChecks = {};
        ctx.save();
        return r;
      }

      let round = rounds.find(r => r.id === st.roundId);
      if (!round) round = startRound();
      else if (st.version !== round._v || !round.steps.some(s => s.id === st.stepId)) {
        st.version = round._v; st.stepId = round.steps[0].id; st.question = {};
        st.stageId = round.elimination ? round.elimination.stages[0].id : null;
        st.phase = activity.staged ? "eliminate" : "choice";
        st.ruleOrder = round.elimination ? order(round.elimination.rules.length) : [];
        st.committed = []; st.cuts = []; st.none = false; st.checked = false; st.counted = [];
        st.roundChecks = {};
        ctx.save();
      }
      st.question = st.question || {};
      st.roundChecks = st.roundChecks || {};

      function recordCheck(id, fields, final) {
        if (!scoreRound) { ctx.record(round, fields); return; }
        st.roundChecks[id] ??= fields.correct;
        if (!final) return;
        const ids = [...round.elimination.stages, ...round.steps.slice(1)].map(part => part.id);
        const first = ids.map(key => st.roundChecks[key] === true);
        ctx.record(round, {
          key: round.id, correct: first.every(Boolean), resp: { first_correct: first }, extra: {phase: "round"},
          review: { q: round.concept, r: round.steps[0].why,
            w: first.filter(Boolean).length + ' of ' + first.length + ' checks correct on the first try.' }
        });
        ctx.count();
      }

      function examples(visible) {
        return '<div class="pp-example-grid">' + [true, false].map(yes =>
          '<section class="pp-example-group"><h4>' + (yes ? "Yes — examples" : "No — nonexamples") + '</h4><ul>' +
          round.examples.filter((e, i) => e.yes === yes && (!visible || visible.includes(i))).map(e => '<li>' + esc(e.text) + '</li>').join("") +
          '</ul></section>').join("") + '</div>';
      }

      function draw(focus) {
        if (cleanup) { cleanup(); cleanup = null; }
        if (activity.staged && st.phase === "eliminate") { drawElimination(focus); return; }
        const index = round.steps.findIndex(s => s.id === st.stepId);
        const step = round.steps[index];
        const rule = index === 0;
        const key = round.id + "#" + step.id;
        let h = '<div class="pp-attainment-stage"><h3>' + (rule ? "What do the yeses share?" : esc(round.concept)) + '</h3>' +
          '<p class="pp-muted">' + (rule ? "First, compare the labeled cases." : 'Fresh case ' + index + ' of ' + (round.steps.length - 1) + '. Decide whether it fits the concept.') + '</p></div>';
        if (rule) h += examples();
        else h += '<details class="pp-attainment-reference"><summary>Review the rule and examples</summary><p>' +
          esc(round.steps[0].why) + '</p>' + examples() + '</details>';
        h += '<div class="pp-attainment-question"></div>';
        host.innerHTML = h;
        const child = host.querySelector('.pp-attainment-question');
        // Force manual Next even when an author forgets the optional choice flag.
        cleanup = PP.renderers.choice.render(child, { items: [Object.assign({}, step, {id: key})], pause_after_check: true }, {
          state: st.question,
          save: ctx.save, count: scoreRound ? () => {} : ctx.count, resized: ctx.resized,
          shown: () => ctx.shown(key),
          record: (_, fields) => recordCheck(step.id, Object.assign({}, fields, {
            key,
            review: PP.reviewLine({ type: "choice" }, step, fields),
            resp: Object.assign({step: step.id}, fields.resp),
            extra: {phase: rule ? "rule" : "transfer"}
          }), index + 1 === round.steps.length),
          roundDone: () => {
            if (index + 1 < round.steps.length) {
              st.stepId = round.steps[index + 1].id; st.question = {}; ctx.save(); draw(true);
            } else if (!ctx.roundDone()) {
              round = startRound(); draw(true);
            }
            return true;
          }
        });
        if (focus) {
          const prompt = child.querySelector('.pp-prompt');
          prompt.setAttribute('tabindex', '-1'); prompt.focus();
        }
        ctx.resized();
      }

      let markedStage = null;
      function drawElimination(focus) {
        const data = round.elimination;
        const stageIndex = data.stages.findIndex(s => s.id === st.stageId);
        const stage = data.stages[stageIndex];
        const visible = data.stages.slice(0, stageIndex + 1).flatMap(s => s.examples);
        const inconsistent = data.rules.map((r, i) => i).filter(i => visible.some(j => data.rules[i].predicts_yes[j] !== round.examples[j].yes));
        const expected = inconsistent.filter(i => !st.committed.includes(i));
        const correct = expected.length === st.cuts.length && expected.every(i => st.cuts.includes(i));
        const key = round.id + "#" + stage.id;
        if (markedStage !== key && !st.checked) {
          ctx.shown(key);
          if (scoreRound && stageIndex === 0 && !(stage.id in st.roundChecks)) ctx.shown(round.id);
          markedStage = key;
        }
        let h = '<div class="pp-attainment-stage"><h3 tabindex="-1">Which rules still fit?</h3><p class="pp-muted">Example set ' + (stageIndex + 1) + ' of ' + data.stages.length + '. Only the cases shown below can justify eliminating a rule.</p></div>';
        h += examples(visible);
        h += '<p class="pp-prompt">Cross out every additional rule contradicted by these cases. Keep each rule that still fits.</p>';
        h += '<div class="pp-rule-list" role="group" aria-label="Candidate rules">' + st.ruleOrder.map(i => {
          const earlier = st.committed.includes(i), selected = st.cuts.includes(i), cut = earlier || selected;
          let cls = 'pp-rule';
          if (st.checked && !earlier) cls += selected === expected.includes(i) ? ' pp-is-right' : ' pp-is-wrong';
          return '<button type="button" class="' + cls + '" data-rule="' + i + '" aria-pressed="' + cut + '"' + (earlier || st.checked ? ' disabled' : '') + '><span class="pp-rule-text">' + esc(data.rules[i].text) + '</span><span>' + (earlier ? 'Ruled out earlier' : cut ? 'Crossed out' : 'Still possible') + '</span></button>';
        }).join('') + '</div>';
        h += '<label class="pp-no-new"><input type="checkbox" id="pp-no-new"' + (st.none ? ' checked' : '') + (st.checked ? ' disabled' : '') + '>No additional rule is contradicted by these cases.</label>';
        if (st.checked) {
          const missed = expected.filter(i => !st.cuts.includes(i));
          const premature = st.cuts.filter(i => !expected.includes(i));
          h += '<div class="pp-feedback pp-elimination-feedback' + (correct ? '' : ' pp-bad') + '" role="status"><b>' + (correct ? 'Correct.' : 'Not quite.') + '</b>';
          if (correct) {
            h += '<p>' + (expected.length ? 'Those rules disagree with a revealed case.' : 'Every remaining rule still fits the cases shown. Keep them for now.') + '</p>';
            if (stageIndex === data.stages.length - 1) h += '<p>' + esc(round.steps[0].why) + '</p>';
          }
          const explain = i => {
            const witness = visible.find(j => data.rules[i].predicts_yes[j] !== round.examples[j].yes);
            return '<li><b>' + esc(data.rules[i].text) + '</b><br>Case: “' + esc(round.examples[witness].text) + '” is labeled ' + (round.examples[witness].yes ? 'Yes' : 'No') + ', but this rule predicts ' + (data.rules[i].predicts_yes[witness] ? 'Yes' : 'No') + '.</li>';
          };
          if (missed.length || (correct && expected.length)) h += '<ul>' + (correct ? expected : missed).map(explain).join('') + '</ul>';
          if (premature.length) h += '<ul>' + premature.map(i => '<li><b>' + esc(data.rules[i].text) + '</b><br>This rule still fits every revealed case. Keep it until evidence contradicts it.</li>').join('') + '</ul>';
          h += '</div>';
        }
        const label = !st.checked ? 'Check eliminations' : !correct ? 'Try again' : stageIndex + 1 < data.stages.length ? 'Reveal next set' : 'Test the rule';
        h += '<div class="pp-actions"><button type="button" id="pp-go" class="pp-primary"' + (!st.checked && !st.cuts.length && !st.none ? ' disabled' : '') + '>' + label + '</button></div>';
        host.innerHTML = h;
        host.querySelectorAll('[data-rule]').forEach(b => b.onclick = () => {
          const i = Number(b.dataset.rule); st.none = false;
          st.cuts = st.cuts.includes(i) ? st.cuts.filter(x => x !== i) : st.cuts.concat(i);
          ctx.save(); drawElimination(false); host.querySelector('[data-rule="' + i + '"]').focus();
        });
        host.querySelector('#pp-no-new').onchange = e => {
          st.none = e.target.checked; if (st.none) st.cuts = [];
          ctx.save(); drawElimination(false); host.querySelector('#pp-no-new').focus();
        };
        host.querySelector('#pp-go').onclick = () => {
          if (!st.checked) {
            st.checked = true;
            recordCheck(stage.id, {key, correct, resp:{stage:stage.id, eliminated:st.cuts.slice().sort((a,b)=>a-b), pos:st.cuts.slice().sort((a,b)=>a-b).map(i=>st.ruleOrder.indexOf(i))},
              misc:[], extra:{phase:'eliminate', missed:expected.filter(i=>!st.cuts.includes(i)), premature:st.cuts.filter(i=>!expected.includes(i)), visible:visible.slice()}});
            if (!scoreRound && !st.counted.includes(stage.id)) { st.counted.push(stage.id); ctx.count(); }
            ctx.save(); drawElimination(false); host.querySelector('#pp-go').focus(); return;
          }
          if (!correct) { st.checked = false; ctx.save(); drawElimination(false); return; }
          st.committed = inconsistent; st.cuts = []; st.none = false; st.checked = false;
          if (stageIndex + 1 < data.stages.length) st.stageId = data.stages[stageIndex + 1].id;
          else { st.phase = 'choice'; st.stepId = round.steps[1].id; st.question = {}; }
          ctx.save(); draw(true);
        };
        if (focus) host.querySelector('h3').focus();
        ctx.resized();
      }
      draw(false);
      return () => { if (cleanup) cleanup(); };
    }
  });
})(window.PP);
