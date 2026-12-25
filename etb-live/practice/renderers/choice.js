/* Single choice: applied questions, anchors ("which story?"), AP-style items.
 * activity.items: [{id, prompt, figure?, options:[...], answer:index, why, option_why?:[...]}]
 * Options are shuffled per attempt; the key always refers to the authored order.
 */
(function (PP) {
  "use strict";
  const { esc, order } = PP.util;

  PP.register("choice", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items;
      let advanceTimer = null;
      let revealTimer = null;

      function optionOrder(it) {
        // Graph panels are a visual reference system: Panel A is always first,
        // Panel B second, and so on. Ordinary answer choices still shuffle.
        if (it.shuffle_options === false || (it.figure && it.figure.kind === "panels")) {
          return it.options.map((_, i) => i);
        }
        return order(it.options.length);
      }

      function newItem() {
        if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; }
        st.cur = PP.deal(st, "items", items.length, 1)[0];
        st.unitId = items[st.cur].id; st.unitVersion = items[st.cur]._v || null;
        st.ord = optionOrder(items[st.cur]);
        st.picked = null;
        st.checked = false;
        st.revealed = false;
        ctx.save();
      }

      if (st.unitId) {
        const found = items.findIndex(it => it.id === st.unitId);
        st.cur = found < 0 ? null : found;
      }
      if (st.cur == null || st.cur >= items.length) newItem();
      else {
        const it = items[st.cur];
        if (st.unitId && st.unitVersion !== (it._v || null)) {
          st.ord = optionOrder(it); st.picked = null; st.checked = false; st.revealed = false;
        }
        st.unitId = it.id; st.unitVersion = it._v || null;
        ctx.save();
        const n = items[st.cur].options.length;
        const fixed = items[st.cur].shuffle_options === false || (items[st.cur].figure && items[st.cur].figure.kind === "panels");
        if (!Array.isArray(st.ord) || st.ord.length !== n || new Set(st.ord).size !== n ||
            !st.ord.every((v, i) => Number.isInteger(v) && v >= 0 && v < n && (!fixed || v === i))) {
          st.ord = optionOrder(items[st.cur]);
          ctx.save();
        }
      }

      let markedFor = null;
      function draw() {
        const it = items[st.cur];
        if (markedFor !== st.cur && !st.checked) { ctx.shown(it.id); markedFor = st.cur; }
        let h = it.guide ? '<aside class="pp-guide" aria-label="Learn the distinction"><p><b>Common misconception:</b> ' + esc(it.guide.misconception) + '</p><p><b>Notice this:</b> ' + esc(it.guide.notice) + '</p></aside>' : '';
        h += '<div class="pp-card"><div class="pp-prompt">' + esc(it.prompt) + "</div></div>" + PP.figure(it.figure);
        if (activity.think_first && !st.revealed && !st.checked && st.picked == null) {
          host.innerHTML = h + '<p>Try to say your answer before you see the choices.</p>' +
            '<button type="button" id="pp-reveal" class="pp-primary" disabled>Show choices</button>';
          const reveal = host.querySelector("#pp-reveal");
          revealTimer = setTimeout(() => { reveal.disabled = false; }, 3000);
          reveal.onclick = () => {
            st.revealed = true; ctx.save(); draw();
            host.querySelector("[data-opt]").focus();
          };
          ctx.resized();
          return;
        }
        h += '<div class="pp-choices" role="group" aria-label="Answer choices">' + st.ord.map((i) => {
          let cls = "pp-choice";
          if (st.checked && i === it.answer) cls += " pp-is-right";
          else if (st.checked && i === st.picked) cls += " pp-is-wrong";
          return '<button type="button" class="' + cls + '" data-opt="' + i + '" aria-pressed="' + (st.picked === i) + '"' + (st.checked ? " disabled" : "") + ">" + esc(it.options[i]) + "</button>";
        }).join("") + "</div>";
        if (st.checked) {
          const ok = st.picked === it.answer;
          const specific = !ok && it.option_why && it.option_why[st.picked];
          h += '<div class="pp-feedback' + (ok ? "" : " pp-bad") + '" role="status"><b>' + (ok ? "Correct." : "Not quite.") + "</b>" +
            (specific ? "<p>" + esc(specific) + "</p>" : "") + "<p>" + esc(it.why) + "</p></div>";
        }
        h += '<div class="pp-actions"><button type="button" class="pp-primary" id="pp-go"' + (!st.checked && st.picked == null ? " disabled" : "") + ">" +
          (st.checked ? (activity.next_label || "Next question") : "Check answer") + "</button></div>";
        host.innerHTML = h;
        host.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => {
          if (st.checked) return;
          st.picked = Number(b.dataset.opt); ctx.save(); draw();
          host.querySelector('[data-opt="' + st.picked + '"]').focus();
        }));
        host.querySelector("#pp-go").onclick = () => {
          if (!st.checked) {
            st.checked = true;
            ctx.record(it, {
              correct: st.picked === it.answer,
              resp: { opt: st.picked, pos: st.ord.indexOf(st.picked) },
              misc: [it.option_misconceptions && it.option_misconceptions[st.picked]]
            });
            ctx.count(); ctx.save(); draw();
            host.querySelector("#pp-go").focus();
            if (st.picked === it.answer && activity.pause_after_check !== true) {
              const itemIndex = st.cur;
              advanceTimer = setTimeout(() => {
                if (st.cur !== itemIndex || !st.checked) return;
                newItem();
                if (!ctx.roundDone()) draw();
              }, 850);
            }
            return;
          }
          newItem();
          if (!ctx.roundDone()) draw();
        };
        ctx.resized();
      }
      draw();
      return () => { clearTimeout(advanceTimer); clearTimeout(revealTimer); };
    }
  });
})(window.PP);

