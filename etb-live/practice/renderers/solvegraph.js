/* Solve the Whole Graph: one graph, every question it can answer, in any order.
 *
 * Design: docs/briefs/solve-the-graph.md. Students see a checklist of every
 * task for the graph and can work them in any order, so they can solve what
 * they know before they get stuck. When the story changes the graph (entry
 * shifts demand), the item has stages: each stage has its own graph and its
 * own checklist, and finishing a stage opens the next. "Show me" marks an
 * answer the student is stuck on; it is recorded and doesn't count as solved.
 *
 * activity.items: [{id, prompt, why, stages: [STAGE]}]
 * STAGE: {title?, intro?, figure (one graph), tasks: [TASK]}
 * TASK: {id, label, ask, kind, show, ok?, miss?, mark?, role?, ...}
 *   kind x | y | point | region   a click, as in Graph Click (target, tol?, span?, near?)
 *   kind choose                    options[], answer, option_why?, option_misconceptions?, shuffle_options?
 *   kind number                    answer: {value, tolerance}, prefix?, unit?,
 *                                  common_errors?: [{value, tolerance, label, feedback, misconception?}]
 *   mark    label drawn once the task is done (Qm, Pm, DWL)
 *   role    for a region: the shading once it's done (dwl | buyer | seller | neutral)
 *   mark_side for x: "left" (default) or "right" of the dotted line
 *   mark_at for a region: [x, y] for its label, when the middle of the area sits on a curve
 *   show    what "Show me" explains
 * Every right or shown answer stays marked on the graph, so later tasks build on it.
 */
(function (PP) {
  "use strict";
  const { esc, order, parseNumber } = PP.util;
  const NS = "http://www.w3.org/2000/svg";
  const CLICKS = ["x", "y", "point", "region"];

  /* The stage's figure plus a mark for every task already solved or shown. */
  function figureFor(stage, isDone) {
    const g = JSON.parse(JSON.stringify(stage.figure));
    g.lines = g.lines || []; g.notes = g.notes || []; g.points = g.points || []; g.areas = g.areas || [];
    const x0 = g.x.min || 0, y0 = g.y.min || 0;
    const xspan = g.x.max - x0, yspan = g.y.max - y0;
    stage.tasks.forEach((t) => {
      if (!isDone(t)) return;
      const span = t.span || null;
      if (t.kind === "x") {
        g.lines.push({ points: [[t.target, span ? span[0] : y0], [t.target, span ? span[1] : g.y.max]], role: "mark", style: "dotted" });
        // Inside the plot, just above the axis and left of the line, so the guide numbers below the axis stay readable.
        const right = t.mark_side === "right";
        if (t.mark) g.notes.push({ at: [t.target + (right ? 1 : -1) * xspan * 0.012, y0 + yspan * 0.03], text: t.mark, anchor: right ? "start" : "end", bold: true, role: "mark" });
      } else if (t.kind === "y") {
        g.lines.push({ points: [[span ? span[0] : x0, t.target], [span ? span[1] : g.x.max, t.target]], role: "mark", style: "dotted" });
        if (t.mark) g.notes.push({ at: [x0 + xspan * 0.015, t.target + yspan * 0.025], text: t.mark, bold: true, role: "mark" });
      } else if (t.kind === "point") {
        g.points.push({ at: t.target, label: t.mark || "" });
      } else if (t.kind === "region") {
        // mark_at places the label where the centroid would sit on a curve.
        g.areas.push({ polygon: t.target, role: t.role || "dwl", label: t.mark_at ? "" : (t.mark || "") });
        if (t.mark && t.mark_at) g.notes.push({ at: t.mark_at, text: t.mark, anchor: "middle", bold: true });
      }
    });
    return g;
  }

  PP.register("solvegraph", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items;
      const T = PP.graphTargets;

      const item = () => items[st.cur];
      const stage = () => item().stages[st.stage];
      const key = (t) => st.stage + ":" + t.id;
      const rec = (t) => st.tasks[key(t)];
      const isDone = (t) => !!rec(t);
      const stageDone = () => stage().tasks.every(isDone);
      const allDone = () => st.stage === item().stages.length - 1 && stageDone();

      function resetTask() { st.msg = null; st.wrong = null; st.tried = []; st.ord = null; st.cursor = null; st.entry = ""; }
      function newItem() {
        st.cur = PP.deal(st, "items", items.length, 1)[0];
        st.stage = 0; st.tasks = {}; st.misses = {}; st.active = 0; st.good = null; st.finished = false;
        resetTask();
        ctx.save();
      }
      const valid = () => st.cur != null && st.cur < items.length && st.tasks && st.misses && item().stages[st.stage] &&
        st.active != null && stage().tasks[st.active];
      if (!valid()) newItem();

      /* The next task still open after this one, in checklist order. */
      function nextOpen(from) {
        const ts = stage().tasks;
        for (let k = 1; k <= ts.length; k++) {
          const j = (from + k) % ts.length;
          if (!isDone(ts[j])) return j;
        }
        return from;
      }

      function finish(t, how) {
        st.tasks[key(t)] = { s: how, clean: how === "solved" && !st.misses[key(t)] };
        st.good = { label: t.label, text: how === "solved" ? (t.ok || "") : (t.show || t.ok || ""), shown: how === "shown" };
        resetTask();
        if (allDone() && !st.finished) { st.finished = true; ctx.count(); }
        else if (!stageDone()) st.active = nextOpen(st.active);
        ctx.save();
        draw();
      }

      function wrong(t, msg, at) {
        st.misses[key(t)] = true; st.good = null;
        st.msg = msg || t.miss || "Not quite. Try again.";
        if (at) st.wrong = at;
        ctx.save();
        draw();
      }

      const base = (t) => ({ stage: st.stage, task: t.id, kind: t.kind });

      function submitClick(t, svg, vx, vy) {
        const f = T.frame(svg);
        const data = { x: Math.round(f.dx(vx) * 100) / 100, y: Math.round(f.dy(vy) * 100) / 100 };
        const res = T.hits(t.kind, t.target, t.tol, f, vx, vy);
        if (res === "yes") {
          ctx.record(item(), { key: item().id + "#" + key(t), correct: true, resp: Object.assign(base(t), data, { hit: "target" }) });
          return finish(t, "solved");
        }
        let why = null, misc = null, hit = "miss";
        (t.near || []).some((n, i) => {
          if (T.hits(t.kind, n.at, t.tol, f, vx, vy) === "yes") { why = n.why; misc = n.misconception || null; hit = "near" + i; return true; }
          return false;
        });
        if (!why && res === "axis") {
          why = t.kind === "x" ? "Right quantity, but click on the quantity axis itself (the horizontal axis)." : "Right price, but click on the price axis itself (the vertical axis).";
          hit = "off-axis";
        }
        ctx.record(item(), { key: item().id + "#" + key(t), correct: false, resp: Object.assign(base(t), data, { hit }), misc: [misc] });
        wrong(t, why, { vx, vy });
      }

      function submitChoice(t, opt) {
        const right = opt === t.answer;
        ctx.record(item(), { key: item().id + "#" + key(t), correct: right, resp: Object.assign(base(t), { opt, pos: st.ord.indexOf(opt) }),
          misc: [right ? null : t.option_misconceptions && t.option_misconceptions[opt]] });
        if (right) return finish(t, "solved");
        st.tried.push(opt);
        wrong(t, t.option_why && t.option_why[opt]);
      }

      function submitNumber(t, raw) {
        st.entry = raw;
        const v = parseNumber(raw);
        const refocus = () => { const el = host.querySelector("#pp-sg-in"); if (el) el.focus(); };
        if (Number.isNaN(v)) { st.msg = "Enter a number."; st.good = null; ctx.save(); draw(); return refocus(); }
        const right = Math.abs(v - t.answer.value) <= t.answer.tolerance + 1e-9;
        const err = right ? null : (t.common_errors || []).find((e) => Math.abs(v - e.value) <= e.tolerance + 1e-9);
        ctx.record(item(), { key: item().id + "#" + key(t), correct: right,
          resp: Object.assign(base(t), { raw: PP.clip(raw, 24), value: v, error: err ? err.label : null }), misc: [err && err.misconception] });
        if (right) return finish(t, "solved");
        wrong(t, err ? err.feedback : null);
        refocus();
      }

      function showMe(t) {
        ctx.record(item(), { key: item().id + "#" + key(t), correct: false, resp: Object.assign(base(t), { hit: "shown" }) });
        finish(t, "shown");
      }

      function drawOverlay(svg) {
        svg.querySelectorAll(".pp-gc-over").forEach((n) => n.remove());
        const add = (tag, attrs) => {
          const n = document.createElementNS(NS, tag);
          n.setAttribute("class", "pp-gc-over");
          Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
          svg.appendChild(n);
        };
        if (st.wrong) {
          const { vx, vy } = st.wrong;
          add("path", { d: `M${vx - 6} ${vy - 6}L${vx + 6} ${vy + 6}M${vx + 6} ${vy - 6}L${vx - 6} ${vy + 6}`, stroke: "#a33030", "stroke-width": "3", "stroke-linecap": "round" });
        }
        if (st.cursor) {
          const { vx, vy } = st.cursor;
          add("circle", { cx: vx, cy: vy, r: 7, fill: "none", stroke: "#21313e", "stroke-width": "2" });
          add("path", { d: `M${vx - 12} ${vy}H${vx + 12}M${vx} ${vy - 12}V${vy + 12}`, stroke: "#21313e", "stroke-width": "1.5" });
        }
      }

      function checklist() {
        const ts = stage().tasks;
        return '<ol class="pp-sg-list" aria-label="Questions about this graph">' + ts.map((t, j) => {
          const r = rec(t);
          const state = r ? (r.s === "shown" ? "shown" : "solved") : "open";
          const icon = state === "solved" ? "✓" : state === "shown" ? "•" : "";
          const sr = state === "solved" ? " (solved)" : state === "shown" ? " (shown)" : "";
          return '<li><button type="button" class="pp-sg-task pp-sg-' + state + (j === st.active && !st.finished ? " pp-sg-on" : "") + '" data-task="' + j + '"' +
            (j === st.active && !st.finished ? ' aria-current="true"' : "") + '><span class="pp-sg-icon" aria-hidden="true">' + icon + "</span>" +
            esc(t.label) + '<span class="pp-sr">' + sr + "</span></button></li>";
        }).join("") + "</ol>";
      }

      function summary() {
        const all = [];
        item().stages.forEach((sg, si) => sg.tasks.forEach((t) => all.push({ t, r: st.tasks[si + ":" + t.id] })));
        const solved = all.filter((x) => x.r && x.r.s === "solved");
        const first = solved.filter((x) => x.r.clean).length;
        const shown = all.filter((x) => x.r && x.r.s === "shown").map((x) => x.t.label);
        let h = '<div class="pp-feedback pp-sg-summary" role="status"><b>Graph solved.</b><p>You answered ' + solved.length + " of " + all.length +
          " on your own" + (solved.length ? " (" + first + " on the first try)" : "") + ".</p>";
        if (shown.length) h += "<p>Shown: " + esc(shown.join(", ")) + ". Those are worth another look.</p>";
        return h + "<p>" + esc(item().why) + "</p></div>";
      }

      function draw() {
        const it = item(), sg = stage(), t = sg.tasks[st.active];
        const open = !isDone(t) && !st.finished;
        const k = it.id + "#" + key(t);
        if (open && st.shownKey !== k) { ctx.shown(k); st.shownKey = k; }
        const total = sg.tasks.length, done = sg.tasks.filter(isDone).length;
        let h = '<div class="pp-card"><div class="pp-prompt">' + esc(it.prompt) + "</div>";
        if (it.stages.length > 1) {
          h += '<div class="pp-stage pp-sg-stages">' + it.stages.map((s, i) => "<span" + (i === st.stage ? ' class="pp-on"' : "") + ">Stage " + (i + 1) + (s.title ? ": " + esc(s.title) : "") + "</span>").join("") + "</div>";
        }
        if (sg.intro) h += '<p class="pp-sg-intro">' + esc(sg.intro) + "</p>";
        h += "</div>";
        h += '<div class="pp-sg-wrap"><div class="pp-sg-main">';
        if (st.good && !st.finished) {
          h += '<div class="pp-feedback pp-gc-good' + (st.good.shown ? " pp-sg-shown" : "") + '" role="status"><b>' + (st.good.shown ? "Shown: " : "Yes: ") + esc(st.good.label) + ".</b> " + esc(st.good.text) + "</div>";
        }
        if (!st.finished) {
          h += '<div class="pp-gc-ask"><span class="pp-gc-step">' + esc(t.label) + "</span><br>" + esc(t.ask) + "</div>";
          if (!open) {
            const r = rec(t);
            h += '<p class="pp-tiny pp-muted">' + (r.s === "shown" ? "Shown. " + esc(t.show || "") : "Solved. " + esc(t.ok || "")) + "</p>";
          }
        }
        const live = open && CLICKS.includes(t.kind);
        const fig = figureFor(sg, isDone);
        if (live) fig.interactive = true;
        h += '<div class="pp-gc-fig">' + PP.figure(fig) + "</div>";
        if (open && t.kind === "choose") {
          if (!st.ord) st.ord = t.shuffle_options === false ? t.options.map((_, i) => i) : order(t.options.length);
          h += '<div class="pp-choices" role="group" aria-label="Answer choices">' + st.ord.map((i) =>
            '<button type="button" class="pp-choice' + (st.tried.includes(i) ? " pp-is-wrong" : "") + '" data-opt="' + i + '"' + (st.tried.includes(i) ? " disabled" : "") + ">" + esc(t.options[i]) + "</button>").join("") + "</div>";
        } else if (open && t.kind === "number") {
          // Not a <form>: the books embed practice in a sandboxed iframe without allow-forms, where submit never fires.
          h += '<div class="pp-sg-num"><label class="pp-sr" for="pp-sg-in">' + esc(t.label) + "</label>" +
            (t.prefix ? '<span aria-hidden="true">' + esc(t.prefix) + "</span>" : "") +
            '<input id="pp-sg-in" inputmode="decimal" autocomplete="off" value="' + esc(st.entry || "") + '">' +
            (t.unit ? "<span>" + esc(t.unit) + "</span>" : "") + '<button type="button" class="pp-primary" id="pp-sg-check">Check</button></div>';
        } else if (live) {
          h += '<p class="pp-tiny pp-muted pp-gc-help">Click or tap the graph. Keyboard: focus the graph, move the crosshair with the arrow keys (Shift for bigger steps), and press Enter.</p>';
        }
        if (st.msg && open) h += '<div class="pp-feedback pp-bad" role="status"><b>Not quite.</b><p>' + esc(st.msg) + "</p></div>";
        if (open) h += '<div class="pp-sg-help"><button type="button" class="pp-sg-showme" id="pp-sg-show">Show me this one</button><span class="pp-tiny pp-muted">Stuck? Pick another question from the list, or see this answer.</span></div>';
        if (st.finished) h += summary();
        h += '</div><div class="pp-sg-side"><div class="pp-sg-count pp-tiny pp-muted">' + done + " of " + total + " done" + (it.stages.length > 1 ? " in this stage" : "") +
          '. Work them in any order.</div>' + checklist() + "</div></div>";
        if (stageDone() && !st.finished) {
          const nx = it.stages[st.stage + 1];
          h += '<div class="pp-feedback pp-sg-next" role="status"><b>Stage ' + (st.stage + 1) + " done.</b> Next: " + esc(nx.title || "the next stage") + '.</div><div class="pp-actions"><button type="button" class="pp-primary" id="pp-sg-stage">Go to stage ' + (st.stage + 2) + "</button></div>";
        }
        if (st.finished) h += '<div class="pp-actions"><button type="button" class="pp-primary" id="pp-go">Next graph</button></div>';
        host.innerHTML = h;
        host.dataset.item = it.id;
        host.dataset.stage = String(st.stage);
        host.dataset.task = st.finished ? "done" : t.id;

        const svg = host.querySelector('svg[role="application"]');
        if (svg && live) {
          svg.setAttribute("aria-label", "Interactive graph. " + t.ask);
          drawOverlay(svg);
          const toView = (e) => {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX; pt.y = e.clientY;
            return pt.matrixTransform(svg.getScreenCTM().inverse());
          };
          svg.addEventListener("click", (e) => { const v = toView(e); st.cursor = null; submitClick(t, svg, v.x, v.y); });
          svg.addEventListener("keydown", (e) => {
            const f = T.frame(svg);
            if (!st.cursor) st.cursor = { vx: (f.L + f.R) / 2, vy: (f.T + f.B) / 2 };
            const stepX = (f.R - f.L) / (e.shiftKey ? 12 : 60), stepY = (f.B - f.T) / (e.shiftKey ? 10 : 45);
            const c = st.cursor;
            if (e.key === "ArrowLeft") c.vx = Math.max(f.L - 30, c.vx - stepX);
            else if (e.key === "ArrowRight") c.vx = Math.min(f.R, c.vx + stepX);
            else if (e.key === "ArrowUp") c.vy = Math.max(f.T, c.vy - stepY);
            else if (e.key === "ArrowDown") c.vy = Math.min(f.B + 20, c.vy + stepY);
            else if (e.key === "Enter" || e.key === " ") {
              e.preventDefault(); submitClick(t, svg, c.vx, c.vy);
              const again = host.querySelector('svg[role="application"]'); if (again) again.focus(); return;
            } else return;
            e.preventDefault(); drawOverlay(svg);
          });
        }
        host.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => submitChoice(t, Number(b.dataset.opt))));
        const inp = host.querySelector("#pp-sg-in");
        if (inp) {
          host.querySelector("#pp-sg-check").onclick = () => submitNumber(t, inp.value);
          inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submitNumber(t, inp.value); } };
          inp.oninput = () => { st.entry = inp.value; };
        }
        const show = host.querySelector("#pp-sg-show");
        if (show) show.onclick = () => showMe(t);
        host.querySelectorAll("[data-task]").forEach((b) => (b.onclick = () => {
          const j = Number(b.dataset.task);
          if (j === st.active) return;
          st.active = j; st.good = null; resetTask(); ctx.save(); draw();
          const ask = host.querySelector(".pp-gc-ask"); if (ask && ask.scrollIntoView && window.matchMedia("(max-width: 679px)").matches) ask.scrollIntoView({ block: "nearest" });
        }));
        const nextStage = host.querySelector("#pp-sg-stage");
        if (nextStage) nextStage.onclick = () => {
          st.stage += 1; st.active = 0; st.good = null; resetTask(); ctx.save(); draw();
          PP.revealAfterResize(host.querySelector(".pp-card"));
        };
        const go = host.querySelector("#pp-go");
        if (go) go.onclick = () => { newItem(); if (!ctx.roundDone()) { draw(); PP.revealAfterResize(host.querySelector(".pp-card")); } };
        ctx.resized();
      }
      draw();
    }
  });
})(window.PP);
