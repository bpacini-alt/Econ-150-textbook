/* Closed-answer retrieval. Events carry only match flags and the score, never the typed words;
 * the words are kept only in this browser's "Review your answers" list.
 *
 * A typed answer that matches one of the item's accepted answers is scored correct right away.
 * Otherwise the student sees the expected answer and checks their own: "Was yours the same idea?"
 * Their yes or no is the score, and the event says it was self-checked (resp.self_check: true),
 * so a correct paraphrase the answer list didn't anticipate isn't marked wrong (Benjamin,
 * December 16, 2026: "self-check on any generated items").
 */
(function (PP) {
  "use strict";
  const { esc } = PP.util;
  // Case, dashes, spacing, outer punctuation, and a leading "the", "a", or "an" don't count against a match.
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[-–—]/g, " ").replace(/\s+/g, " ").trim()
    .replace(/^["'“‘(]+|[.,;:!?"'”’)]+$/g, "").replace(/^(the|a|an) /, "").trim();

  PP.register("recall", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items;
      function next() {
        const item = items[PP.deal(st, "items", items.length, 1)[0]];
        st.unit = item.id; st.version = item._v; st.result = null; st.pending = null; st.typed = null; st.self = null;
        ctx.save();
        return item;
      }
      let unit = items.find(item => item.id === st.unit) || next();
      if (st.version !== unit._v) {
        st.version = unit._v; st.result = null; st.pending = null; st.typed = null; st.self = null;
        ctx.save();
      }

      function draw(focus) {
        const list = unit.answers.length > 1, done = st.result !== null;
        const model = unit.answers.map(group => group[0]).join(", ");
        const typed = (st.typed || []).filter(Boolean).join(", ");
        let h = '<div class="pp-card"><div class="pp-prompt" tabindex="-1">' + esc(unit.prompt) + '</div></div>';
        if (done) {
          const correct = st.result.every(Boolean) || st.self === true;
          const label = st.self === true ? "Counted as correct." : correct ? "Correct." : "Review the answer.";
          h += '<div class="pp-feedback' + (correct ? '' : ' pp-bad') + '" role="status"><b>' + label + '</b>' +
            (st.self != null && typed ? '<p>Your answer: ' + esc(typed) + '</p>' : '') +
            '<p>' + esc(model) + '</p><p>' + esc(unit.why) + '</p></div>';
          h += '<div class="pp-actions"><button id="pp-go" type="button" class="pp-primary">Next question</button></div>';
        } else if (st.pending) {
          h += '<div class="pp-feedback pp-selfcheck" role="status"><b>Check your answer.</b>' +
            '<p>Your answer: ' + esc(typed || "(blank)") + '</p>' +
            '<p>Expected: ' + esc(model) + '</p><p>' + esc(unit.why) + '</p></div>';
          h += '<fieldset class="pp-self"><legend>' + (list ? "Did yours cover the same ideas?" : "Was yours the same idea, even in different words?") + '</legend>' +
            '<div class="pp-actions" style="margin-top:4px"><button type="button" class="pp-primary" data-self="1">Yes, same idea</button>' +
            '<button type="button" data-self="0">No, I missed it</button></div></fieldset>';
        } else {
          ctx.shown(unit.id);
          h += '<div class="pp-recall">' + (list ? '<p>Enter the answers in any order, one per box.</p>' : '') +
            unit.answers.map((_, i) => '<label class="pp-sortrow">' + (list ? 'Answer ' + (i + 1) : 'Your answer') +
              '<input type="text" maxlength="80" autocomplete="off" spellcheck="false" required></label>').join("") + '</div>';
          h += '<div class="pp-actions"><button id="pp-go" type="button" class="pp-primary">Check answer</button></div>';
        }
        host.innerHTML = h;
        if (done) {
          host.querySelector("#pp-go").onclick = () => {
            unit = next();
            if (!ctx.roundDone()) draw(true);
          };
        } else if (st.pending) {
          host.querySelectorAll("[data-self]").forEach(b => (b.onclick = () => {
            const same = b.dataset.self === "1";
            st.self = same; st.result = st.pending; st.pending = null;
            ctx.record(unit, {
              correct: same, resp: { matched: st.result.slice(), self_check: true },
              review: { q: unit.prompt, y: typed, r: model, w: unit.why }
            });
            ctx.count(); ctx.save(); draw(false);
            host.querySelector("#pp-go").focus();
          }));
        } else {
          const inputs = [...host.querySelectorAll("input")];
          function check() {
            if (inputs.some(input => !input.reportValidity())) return;
            const values = new Set(inputs.map(input => normalize(input.value)));
            const matched = unit.answers.map(group => group.some(answer => values.has(normalize(answer))));
            st.typed = inputs.map(input => input.value.trim().slice(0, 80));
            if (matched.every(Boolean)) {
              st.result = matched; st.self = null;
              ctx.record(unit, {
                correct: true, resp: { matched: matched.slice() },
                review: { q: unit.prompt, r: model, w: unit.why }
              });
              ctx.count(); ctx.save(); draw(false);
              host.querySelector("#pp-go").focus();
            } else {
              st.pending = matched; ctx.save(); draw(false);
              host.querySelector('[data-self="1"]').focus();
            }
          }
          host.querySelector("#pp-go").onclick = check;
          for (const input of inputs) input.onkeydown = e => {
            if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); check(); }
          };
        }
        if (focus) host.querySelector(".pp-prompt").focus();
        ctx.resized();
      }
      draw(false);
    }
  });
})(window.PP);
