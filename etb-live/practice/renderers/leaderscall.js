/* Leader's Call: one school decision, worked in three graded steps.
 * activity.worked_example: {title, scenario, sections:[{heading, text}]}   (optional "See a worked example")
 * activity.items: [{id, title, scenario,
 *                   steps:[{id, kind:"choice"|"multiselect", prompt, options, answer, why, option_why, option_misconceptions?}],
 *                   model:[{heading, text}]}]
 * Each step is drawn by the shared choice or multiselect renderer. The case is the
 * scored unit: one event at the end, correct only if every step was right the
 * first time (see docs/LEADERS-CALL.md).
 */
(function (PP) {
  "use strict";
  const { esc } = PP.util;
  const STEP_HEADINGS = { happening: "What’s happening?", principles: "Which principles apply?", call: "What would you do?" };

  PP.register("leaderscall", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const cases = activity.items;
      let cleanup = null;

      function startCase() {
        const c = cases[PP.deal(st, "items", cases.length, 1)[0]];
        st.caseId = c.id; st.version = c._v || null;
        st.stepIndex = 0; st.step = {}; st.results = {}; st.done = false;
        ctx.save();
        return c;
      }

      let item = cases.find(c => c.id === st.caseId);
      // Resume by permanent ID; discard progress on a case whose content changed.
      if (!item || st.version !== (item._v || null)) item = startCase();
      st.results = st.results || {};
      st.step = st.step || {};

      function workedExample() {
        const w = activity.worked_example;
        if (!w) return "";
        return '<details class="pp-lc-example"><summary>See a worked example</summary>' +
          '<div class="pp-lc-example-body"><p class="pp-lc-example-title">' + esc(w.title) + '</p>' +
          '<p>' + esc(w.scenario) + '</p>' +
          w.sections.map(s => '<h4>' + esc(s.heading) + '</h4><p>' + esc(s.text) + '</p>').join("") +
          '</div></details>';
      }

      function header() {
        return '<div class="pp-lc-case"><div class="pp-lc-eyebrow">Leader’s call</div>' +
          '<h3 class="pp-lc-title" tabindex="-1">' + esc(item.title) + '</h3>' +
          '<p class="pp-lc-scenario">' + esc(item.scenario) + '</p></div>' + workedExample();
      }

      function finish() {
        const steps = item.steps;
        const first = steps.map(s => st.results[s.id] && st.results[s.id].correct === true);
        const misc = [...new Set(steps.flatMap(s => (st.results[s.id] && st.results[s.id].misc) || []))];
        const right = first.filter(Boolean).length;
        ctx.record(item, {
          correct: first.every(Boolean),
          resp: { first_correct: first, steps: Object.fromEntries(steps.map(s => [s.id, (st.results[s.id] || {}).resp || null])) },
          misc,
          extra: { phase: "case" },
          review: { q: item.title + ": " + item.scenario, y: right + " of " + steps.length + " steps right the first time",
            r: "All three steps", w: item.model.map(m => m.heading + ": " + m.text).join(" ") }
        });
        ctx.count();
        st.done = true; ctx.save();
      }

      function drawModel(focus) {
        const steps = item.steps;
        const right = steps.filter(s => st.results[s.id] && st.results[s.id].correct === true).length;
        let h = header();
        h += '<div class="pp-lc-model" role="region" aria-label="How a leader might handle it">' +
          '<h4 class="pp-lc-model-title" tabindex="-1">How a leader might handle it</h4>' +
          item.model.map(m => '<p><b>' + esc(m.heading) + ':</b> ' + esc(m.text) + '</p>').join("") + '</div>';
        h += '<p class="pp-lc-score" role="status">' + right + ' of ' + steps.length + ' steps right the first time.</p>';
        h += '<div class="pp-actions"><button type="button" class="pp-primary" id="pp-lc-next">' +
          (cases.length > 1 ? "Next case" : "Try it again") + '</button></div>';
        host.innerHTML = h;
        host.querySelector("#pp-lc-next").onclick = () => {
          item = startCase();
          if (!ctx.roundDone()) draw(true);
        };
        if (focus) host.querySelector(".pp-lc-model-title").focus();
        ctx.resized();
      }

      function draw(focus) {
        if (cleanup) { cleanup(); cleanup = null; }
        if (st.done) { drawModel(focus); return; }
        if (st.stepIndex === 0 && !Object.keys(st.results).length) ctx.shown(item.id);
        const step = item.steps[st.stepIndex];
        const last = st.stepIndex === item.steps.length - 1;
        let h = header();
        h += '<div class="pp-lc-step"><p class="pp-lc-stepnum">Step ' + (st.stepIndex + 1) + ' of ' + item.steps.length + '</p>' +
          '<h4 class="pp-lc-stephead" tabindex="-1">' + esc(STEP_HEADINGS[step.id] || "") + '</h4></div>' +
          '<div class="pp-lc-question"></div>';
        host.innerHTML = h;
        const child = host.querySelector(".pp-lc-question");
        const unit = Object.assign({}, step, { id: item.id + "#" + step.id });
        cleanup = PP.renderers[step.kind].render(child, {
          items: [unit], pause_after_check: true,
          next_label: last ? "See how a leader might handle it" : "Next step"
        }, {
          state: st.step,
          save: ctx.save, resized: ctx.resized,
          count: () => {},
          shown: () => {},
          // A step records only into the case; the case is the scored unit.
          record: (_, fields) => {
            if (!st.results[step.id]) st.results[step.id] = { correct: !!fields.correct, resp: fields.resp || null, misc: (fields.misc || []).filter(Boolean) };
            ctx.save();
          },
          roundDone: () => {
            if (!last) { st.stepIndex += 1; st.step = {}; ctx.save(); draw(true); }
            else { finish(); drawModel(true); }
            return true;
          }
        }) || null;
        if (focus) host.querySelector(".pp-lc-stephead").focus();
        ctx.resized();
      }

      draw(false);
      return () => { if (cleanup) cleanup(); };
    }
  });
})(window.PP);
