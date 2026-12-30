/* Blunder or Fact? Each item is a sentence with one blunder (a common
   misconception) and one fact, plus plain parts that are fine. Three rounds
   run in order: find the blunder (then pick the fix, when the item has fixes),
   find the fact, then both at once with a cue that changes from item to item.
   The first tap is what's scored; students can keep looking after a miss. */
(function (PP) {
  "use strict";
  const { esc, shuffle } = PP.util;
  const PHASES = [
    { cue: "blunder", label: "Round 1 of 3: Find the blunder", tip: "Tap the part that gets it wrong." },
    { cue: "fact", label: "Round 2 of 3: Find the fact", tip: "Tap the part that’s true." },
    { cue: null, label: "Round 3 of 3: Both at once", tip: "Watch the label. It changes from sentence to sentence." }
  ];
  const CUE_WORD = { blunder: "Blunder", fact: "Fact" };
  const plainText = (parts) => parts.map((p) => (typeof p === "string" ? p : p.t)).join("");

  PP.register("blunder", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items;
      const per = activity.round || 4;
      if (st.phase == null) { st.phase = 0; st.inPhase = 0; }

      function mixedCue() {
        /* No more than two of the same cue in a row in the mixed round. */
        const last = st.cues || [];
        let cue = Math.random() < 0.5 ? "blunder" : "fact";
        if (last.length >= 2 && last[last.length - 1] === cue && last[last.length - 2] === cue) cue = cue === "fact" ? "blunder" : "fact";
        st.cues = last.concat(cue).slice(-2);
        return cue;
      }
      function next() {
        const item = items[PP.deal(st, "items", items.length, 1)[0]];
        st.unit = item.id; st.version = item._v;
        st.cue = PHASES[st.phase].cue || mixedCue();
        st.taps = []; st.found = false; st.first = null;
        st.fixOrd = item.fixes && st.cue === "blunder" && st.phase === 0 ? shuffle(item.fixes.map((_, i) => i)) : null;
        st.fixPick = null; st.fixFirst = null; st.done = false;
        ctx.save();
        return item;
      }
      let unit = items.find((it) => it.id === st.unit && it._v === st.version) || next();

      function finish() {
        st.done = true;
        const tapOk = st.first === st.cue;
        const fixOk = st.fixOrd ? !!(unit.fixes[st.fixFirst] || {}).right : true;
        const target = unit.parts.find((p) => typeof p !== "string" && p.role === st.cue);
        ctx.record(unit, {
          correct: tapOk && fixOk,
          resp: { round: st.phase + 1, cue: st.cue, tap: st.first, fix: st.fixOrd ? st.fixFirst : null },
          misc: !tapOk || !fixOk ? [unit.misconception] : [],
          review: { q: plainText(unit.parts), r: CUE_WORD[st.cue] + ": " + target.t, w: st.cue === "blunder" ? unit.blunder_why : unit.fact_why }
        });
        ctx.count();
        st.inPhase += 1;
        ctx.save();
      }

      function advance() {
        let ended = false;
        if (st.inPhase >= per) {
          st.inPhase = 0;
          if (st.phase < 2) st.phase += 1;
          ended = true;
        }
        unit = next();
        // In the mix, one sentence and then another type.
        if ((ended || ctx.mix) && ctx.roundDone()) return;
        draw(true);
      }

      function tapMessage(role) {
        if (role === "plain") return "That part is fine. Keep looking.";
        if (st.cue === "blunder") return "That part is true. It’s the fact. Keep looking for the blunder.";
        return "That’s the blunder. Look for the part that’s true.";
      }

      function draw(focus) {
        const phase = PHASES[st.phase];
        if (st.first == null && !st.done) ctx.shown(unit.id);
        let h = '<p class="pp-bf-round">' + (ctx.mix ? "" : "<b>" + esc(phase.label) + "</b> ") + esc(phase.tip) + "</p>";
        h += '<div class="pp-bf-cue pp-bf-' + st.cue + '" aria-live="polite">Find the <span>' + esc(CUE_WORD[st.cue].toLowerCase()) + "</span></div>";
        h += '<div class="pp-card pp-bf-card">';
        if (unit.lead) h += '<p class="pp-bf-lead">' + esc(unit.lead) + "</p>";
        h += '<p class="pp-bf-text">' + unit.parts.map((p, i) => {
          const role = typeof p === "string" ? "plain" : p.role;
          const text = typeof p === "string" ? p : p.t;
          /* Short connectors (", and", "so") stay plain text: too small to tap. */
          if (role === "plain" && text.trim().split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length < 3) return esc(text);
          let cls = "pp-bf-seg";
          if (st.found && role === st.cue) cls += " pp-bf-hit-" + role;
          else if (st.taps.includes(i)) cls += " pp-bf-miss";
          /* Spans, not buttons, so a long phrase wraps with the sentence. */
          return '<span role="button" class="' + cls + '" data-seg="' + i + '" tabindex="' + (st.found ? "-1" : "0") + '" aria-disabled="' + st.found + '">' + esc(text) + "</span>";
        }).join("") + "</p></div>";

        const lastTap = st.taps.length ? st.taps[st.taps.length - 1] : null;
        if (!st.found && lastTap != null) {
          const p = unit.parts[lastTap];
          h += '<div class="pp-feedback pp-bad" role="status"><b>Not that one.</b><p>' + esc(tapMessage(typeof p === "string" ? "plain" : p.role)) + "</p></div>";
        }
        if (st.found) {
          const why = st.cue === "blunder" ? unit.blunder_why : unit.fact_why;
          h += '<div class="pp-feedback' + (st.first === st.cue ? "" : " pp-bad") + '" role="status"><b>' +
            (st.first === st.cue ? "Got it." : "Found it.") + "</b><p>" + esc(why) + "</p></div>";
          if (st.fixOrd) {
            h += '<p class="pp-bf-fixq"><b>Now fix it.</b> ' + esc(unit.fix_prompt || "Which version gets it right?") + "</p>";
            h += '<div class="pp-choices" role="group" aria-label="Fixes">' + st.fixOrd.map((i) => {
              const f = unit.fixes[i];
              let cls = "pp-choice";
              const picked = st.fixPick === i || (st.fixTried || []).includes(i);
              if (picked) cls += f.right ? " pp-is-right" : " pp-is-wrong";
              let inner = esc(f.text);
              if (picked) inner += '<span class="pp-option-why">' + esc(f.why) + "</span>";
              return '<button type="button" class="' + cls + '" data-fix="' + i + '"' + (st.done ? " disabled" : "") + ">" + inner + "</button>";
            }).join("") + "</div>";
          }
        }
        if (st.done) h += '<div class="pp-actions"><button id="pp-go" type="button" class="pp-primary">Next sentence</button></div>';
        host.innerHTML = h;

        host.querySelectorAll("[data-seg]").forEach((b) => (b.onkeydown = (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); }
        }));
        host.querySelectorAll("[data-seg]").forEach((b) => (b.onclick = () => {
          if (st.found) return;
          const i = Number(b.dataset.seg);
          const p = unit.parts[i];
          const role = typeof p === "string" ? "plain" : p.role;
          if (st.first == null) st.first = role;
          st.taps.push(i);
          if (role === st.cue) {
            st.found = true;
            if (!st.fixOrd) finish();
          }
          ctx.save(); draw(false);
          const go = host.querySelector("#pp-go") || host.querySelector("[data-fix]");
          if (go) go.focus();
        }));
        host.querySelectorAll("[data-fix]").forEach((b) => (b.onclick = () => {
          const i = Number(b.dataset.fix);
          if (st.fixFirst == null) st.fixFirst = i;
          st.fixTried = (st.fixTried || []).concat(i);
          if (unit.fixes[i].right) { st.fixPick = i; finish(); }
          ctx.save(); draw(false);
          const go = host.querySelector("#pp-go");
          if (go) go.focus();
        }));
        const go = host.querySelector("#pp-go");
        if (go) go.onclick = () => { st.fixTried = []; advance(); };
        if (focus) { const first = host.querySelector("[data-seg]"); if (first) first.focus(); }
        ctx.resized();
      }
      draw(false);
    }
  });
})(window.PP);
