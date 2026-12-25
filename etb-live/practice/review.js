/* Unit review: short spiral rounds across a unit's chapters, then a report.
 * Opened with ?concept=review. The bank is a normal precise-practice/1 bank built by
 * tools/build_unit_review.py: one "concept" per chapter, holding that chapter's choice
 * and recall activities (items copied from the chapter banks under their own IDs), each
 * activity carrying source: {chapter, concept, concept_name}. Formats: choice, multiselect,
 * and recall (which self-checks when no accepted answer matches). bank.review holds:
 *   {unit, title, round_size:10, max_recall:3, window:6, link_base:"../", note,
 *    chapters:[{n, chapter, title, page}]}
 *
 * Each question is shown by the chapter's own renderer (choice, multiselect, or recall), one item at a
 * time. A round has at least one question per chapter; extra slots go to chapters the
 * student is weakest on or hasn't seen. Within a chapter: items missed at least two rounds
 * ago first, then unseen items, then the least recently seen.
 *
 * The report labels each chapter from the student's last `window` answers there:
 * Solid (75%+), Review (50-74%), Relearn (under 50%), or "Not enough yet" (under 2).
 * Everything stays in this browser, like the rest of the practice.
 */
(function (PP) {
  "use strict";
  const { esc, shuffle } = PP.util;
  const REVIEW_MAX = 200;
  /* Formats a computer scores cleanly. Recall self-checks when no accepted answer matches. */
  const REVIEW_TYPES = ["choice", "multiselect", "recall"];

  PP.mountReview = (el, bank, store) => {
    const cfg = bank.review || {};
    const size = cfg.round_size || 10;
    const maxRecall = cfg.max_recall == null ? 3 : cfg.max_recall;
    const win = cfg.window || 6;
    const base = cfg.link_base == null ? "../" : cfg.link_base;
    const unitName = cfg.title || bank.title || "Unit review";

    const chapters = (bank.concepts || []).map((c) => {
      const meta = (cfg.chapters || []).find((x) => Number(x.n) === Number(c.number)) || {};
      const entries = [];
      for (const a of c.activities || []) {
        if (REVIEW_TYPES.includes(a.type) && PP.renderers[a.type]) {
          for (const it of a.items || []) entries.push({ act: a, item: it });
        }
      }
      return { n: Number(c.number), chapter: meta.chapter || c.number, title: meta.title || c.name, page: meta.page || null, entries };
    }).filter((c) => c.entries.length);
    if (!chapters.length) { el.innerHTML = '<div class="pp-panel">No review questions yet.</div>'; return; }
    const byN = (n) => chapters.find((c) => c.n === n);

    const S = store.data;
    const fresh = () => ({ round: 0, phase: "start", queue: [], pos: 0, cur: [], qstate: {}, recorded: false, seen: {}, missed: {}, hist: {}, right: 0, total: 0 });
    const R = S.unit_review = S.unit_review || fresh();
    const save = () => store.save();
    let cleanup = null, reviewOpen = false, missedOnly = false, confirmClear = false, shownAt = null;

    /* ---------- building a round ---------- */
    function recent(n) { return (R.hist[n] || []).slice(-win); }
    function status(n) {
      const h = recent(n);
      if (h.length < 2) return { k: "none", label: "Not enough yet", h };
      const r = h.filter((x) => x.ok).length / h.length;
      if (r >= 0.75) return { k: "solid", label: "Solid", h };
      if (r >= 0.5) return { k: "review", label: "Review", h };
      return { k: "relearn", label: "Relearn", h };
    }
    function need(c, extra) {
      const h = recent(c.n);
      const base = h.length === 0 ? 2 : (1 - h.filter((x) => x.ok).length / h.length) * 2 + (h.length < 3 ? 0.5 : 0);
      return base / (1 + extra) + Math.random() * 0.01;
    }
    function pickItem(c, round, used, noRecall) {
      const cands = c.entries.filter((e) => !used.has(e.item.id) && !(noRecall && e.act.type === "recall"));
      if (!cands.length) return null;
      const due = cands.filter((e) => R.missed[e.item.id] != null && R.missed[e.item.id] < round - 1);
      if (due.length) return shuffle(due.slice())[0];
      const unseen = cands.filter((e) => R.seen[e.item.id] == null);
      if (unseen.length) return shuffle(unseen.slice())[0];
      return cands.slice().sort((a, b) => R.seen[a.item.id] - R.seen[b.item.id])[0];
    }
    function buildRound() {
      const round = R.round + 1;
      const picks = shuffle(chapters.slice()).slice(0, size).map((c) => c.n);
      while (picks.length < size) {
        const ranked = chapters.map((c) => ({ c, w: need(c, picks.filter((x) => x === c.n).length) })).sort((a, b) => b.w - a.w);
        picks.push(ranked[0].c.n);
      }
      const used = new Set(), queue = [];
      let recalls = 0;
      for (const n of picks) {
        const e = pickItem(byN(n), round, used, recalls >= maxRecall);
        if (!e) continue;
        used.add(e.item.id);
        if (e.act.type === "recall") recalls++;
        queue.push({ ch: n, a: e.act.id, id: e.item.id });
      }
      R.queue = shuffle(queue); R.pos = 0; R.cur = []; R.qstate = {}; R.recorded = false; R.phase = "q";
      save();
    }
    function entryOf(q) {
      const c = q && byN(q.ch);
      return c ? c.entries.find((e) => e.act.id === q.a && e.item.id === q.id) || null : null;
    }

    /* ---------- answering ---------- */
    function record(e, q, fields) {
      if (R.recorded) return null;
      R.recorded = true;
      const ok = !!fields.correct, round = R.round + 1, src = e.act.source || {};
      R.cur.push({ ch: q.ch, c: src.concept || null, id: e.item.id, ok });
      (R.hist[q.ch] = R.hist[q.ch] || []).push({ ok, c: src.concept || null });
      if (R.hist[q.ch].length > 20) R.hist[q.ch].splice(0, R.hist[q.ch].length - 20);
      R.seen[e.item.id] = round;
      if (ok) delete R.missed[e.item.id]; else R.missed[e.item.id] = round;
      let line = null;
      try { line = fields.review || PP.reviewLine(e.act, e.item, fields); } catch (err) { line = null; }
      if (line && line.q) {
        const cut = (x) => String(x == null ? "" : x).slice(0, 600);
        S.review = S.review || [];
        S.review.push({ ch: byN(q.ch).chapter, ok, t: Date.now(), q: cut(line.q), y: cut(line.y), r: cut(line.r), w: cut(line.w) });
        if (S.review.length > REVIEW_MAX) S.review.splice(0, S.review.length - REVIEW_MAX);
      }
      S.attempts = S.attempts || {};
      const n = S.attempts[e.item.id] = (S.attempts[e.item.id] || 0) + 1;
      save();
      return PP.recordEvent({
        concept: "review", act: e.act.id, type: e.act.type, tier: e.act.tier, mode: "unit-review",
        unit: e.item.id, unit_v: e.item._v || null, attempt: n,
        ms: shownAt != null ? Math.round(performance.now() - shownAt) : null,
        correct: ok, resp: Object.assign({ from_ch: byN(q.ch).chapter, round }, fields.resp || {}),
        misc: (fields.misc || []).filter(Boolean)
      });
    }
    function advance() {
      if (!R.recorded) return;
      R.pos++; R.qstate = {}; R.recorded = false;
      if (R.pos >= R.queue.length) {
        R.round++;
        R.right += R.cur.filter((x) => x.ok).length; R.total += R.cur.length;
        R.phase = "report";
      }
      save(); render();
      PP.revealAfterResize && PP.revealAfterResize(el.querySelector(".pp-panel"));
    }

    /* ---------- screens ---------- */
    function head(sub) {
      return '<div class="pp-eyebrow">' + esc(unitName) + (sub ? " · " + esc(sub) : "") + "</div>";
    }
    function renderStart() {
      let h = '<div class="pp-panel">' + head("Review") + '<div class="pp-title">Spiral review across the unit</div>';
      h += "<p>Each round is " + size + " questions drawn from all " + chapters.length + " chapters, mixed together. After each round you’ll see which chapters look solid and which to review or relearn, with links back to the concepts you missed.</p>";
      h += '<p class="pp-tiny pp-muted">Practice here is always optional. Your results are saved in this browser only.</p>';
      h += '<div class="pp-actions"><button type="button" class="pp-primary" id="ppr-start">Start a round</button></div></div>';
      el.innerHTML = h;
      el.querySelector("#ppr-start").onclick = () => { buildRound(); render(); };
    }
    function renderQuestion() {
      let q = R.queue[R.pos], e = entryOf(q);
      while (q && !e) { R.pos++; q = R.queue[R.pos]; e = entryOf(q); } // an item removed by a rebuild
      if (!q) { R.phase = R.cur.length ? "report" : "start"; if (R.cur.length) { R.round++; R.right += R.cur.filter((x) => x.ok).length; R.total += R.cur.length; } save(); render(); return; }
      const c = byN(q.ch);
      let h = '<div class="pp-panel">' + head("Round " + (R.round + 1));
      h += '<div class="pp-title">Question ' + (R.pos + 1) + " of " + R.queue.length + "</div>";
      h += '<div class="pp-dots" role="img" aria-label="Question ' + (R.pos + 1) + " of " + R.queue.length + '">' +
        R.queue.map((_, i) => '<span class="' + (i < R.pos ? "pp-on" : "") + '"></span>').join("") + "</div>";
      h += '<p class="pp-tiny pp-muted ppr-from">From Chapter ' + esc(c.chapter) + " · " + esc(c.title) + "</p>";
      h += '<div id="ppr-q" aria-live="polite"></div></div>';
      el.innerHTML = h;
      const activity = { id: e.act.id, type: e.act.type, tier: e.act.tier, title: e.act.title, instructions: e.act.instructions, think_first: e.act.think_first, items: [e.item] };
      const ctx = {
        state: R.qstate,
        save,
        count: () => {},
        roundDone: () => { advance(); return true; },
        rerender: () => render(),
        resized: () => PP.resized && PP.resized(),
        mix: false,
        shown: () => { shownAt = performance.now(); },
        record: (unit, fields) => record(e, q, fields)
      };
      cleanup = PP.renderers[e.act.type].render(el.querySelector("#ppr-q"), activity, ctx) || null;
    }
    function renderReport() {
      const got = R.cur.filter((x) => x.ok).length;
      let h = '<div class="pp-panel">' + head("Round " + R.round);
      h += '<div class="pp-title">' + got + " of " + R.cur.length + " this round</div>";
      h += '<p class="pp-tiny pp-muted">Across all your rounds so far: ' + R.right + " of " + R.total + ". Each chapter’s label comes from your last " + win + " answers in that chapter.</p>";
      const unseen = [];
      h += '<div class="ppr-rows">';
      for (const c of chapters) {
        const s = status(c.n);
        if (!s.h.length) { unseen.push(c.chapter); continue; }
        const right = s.h.filter((x) => x.ok).length;
        h += '<div class="ppr-row ppr-' + s.k + '"><span class="ppr-ch">Ch ' + esc(c.chapter) + " · " + esc(c.title) + '</span><span class="ppr-label">' +
          esc(s.label) + ' <span class="ppr-count">(' + right + " of " + s.h.length + ")</span></span></div>";
        if (s.k === "review" || s.k === "relearn") {
          const cs = [];
          for (const x of s.h) if (!x.ok && x.c != null && !cs.includes(x.c)) cs.push(x.c);
          if (cs.length) {
            h += '<div class="ppr-missed">Missed: ' + cs.map((n) => {
              const name = conceptName(c, n);
              const label = "Concept " + n + (name ? ": " + name : "");
              return c.page ? '<a href="' + esc(base + c.page + "#concept-" + n) + '" target="_top">' + esc(label) + "</a>" : esc(label);
            }).join(" · ") + "</div>";
          }
        }
      }
      h += "</div>";
      if (unseen.length) h += '<p class="pp-tiny pp-muted">Not seen yet: ' + unseen.map((n) => "Ch " + esc(n)).join(", ") + ". The next round includes them.</p>";
      if (cfg.note) h += '<p class="pp-tiny">' + esc(cfg.note) + "</p>";
      const lines = S.review || [];
      h += '<div class="pp-actions"><button type="button" class="pp-primary" id="ppr-again">Start another round</button>' +
        (lines.length ? '<button type="button" id="ppr-review-btn" aria-expanded="' + reviewOpen + '" aria-controls="ppr-review">' + (reviewOpen ? "Hide your answers" : "Review your answers") + " (" + lines.length + ")</button>" : "") + "</div>";
      if (lines.length) h += '<div class="ppq-review" id="ppr-review"' + (reviewOpen ? "" : " hidden") + ">" + (reviewOpen ? reviewList(lines) : "") + "</div>";
      h += '<p class="pp-tiny">' + (confirmClear
        ? 'This clears your unit review history in this browser. <button type="button" class="pp-link" id="ppr-clear-yes">Yes, clear it</button> · <button type="button" class="pp-link" id="ppr-clear-no">Keep it</button>'
        : '<button type="button" class="pp-link" id="ppr-clear">Clear my review history</button>') + "</p></div>";
      el.innerHTML = h;
      el.querySelector("#ppr-again").onclick = () => { reviewOpen = false; buildRound(); render(); PP.revealAfterResize && PP.revealAfterResize(el.querySelector(".pp-panel")); };
      const rb = el.querySelector("#ppr-review-btn");
      if (rb) rb.onclick = () => { reviewOpen = !reviewOpen; render(); };
      const mo = el.querySelector("#ppr-missed-only");
      if (mo) mo.onchange = (ev) => { missedOnly = ev.target.checked; render(); };
      const clr = el.querySelector("#ppr-clear");
      if (clr) clr.onclick = () => { confirmClear = true; render(); };
      const yes = el.querySelector("#ppr-clear-yes");
      if (yes) yes.onclick = () => { confirmClear = false; reviewOpen = false; Object.keys(R).forEach((k) => delete R[k]); Object.assign(R, fresh()); S.review = []; save(); render(); };
      const no = el.querySelector("#ppr-clear-no");
      if (no) no.onclick = () => { confirmClear = false; render(); };
    }
    function conceptName(c, n) {
      for (const e of c.entries) if (e.act.source && Number(e.act.source.concept) === Number(n)) return e.act.source.concept_name || "";
      return "";
    }
    function reviewList(all) {
      const missed = all.filter((x) => !x.ok).length;
      const list = all.filter((x) => !missedOnly || !x.ok).slice().reverse();
      let h = '<p class="ppm-review-head"><b>Your unit review answers</b> <span class="pp-tiny pp-muted">newest first · ' + missed + " missed · saved in this browser only</span></p>";
      h += '<label class="pp-tiny"><input type="checkbox" id="ppr-missed-only"' + (missedOnly ? " checked" : "") + "> Missed only</label>";
      h += list.length ? '<ol class="ppq-items">' + list.map((x) =>
        '<li class="pp-result ' + (x.ok ? "pp-ok" : "pp-no") + '"><span aria-hidden="true">' + (x.ok ? "✓ " : "✗ ") + "</span>" +
        '<span class="pp-sr">' + (x.ok ? "Correct: " : "Missed: ") + '</span><b class="ppq-prompt">' + esc(x.q) + "</b><br>" +
        (x.y ? "Your answer: " + esc(x.y) + ". " : x.ok ? "" : "No answer given. ") +
        (!x.ok && x.r ? "Best answer: " + esc(x.r) + ". " : "") + esc(x.w) +
        ' <span class="pp-tiny pp-muted">(Chapter ' + esc(x.ch) + ")</span></li>").join("") + "</ol>"
        : '<p class="pp-tiny pp-muted">Nothing missed yet.</p>';
      return h;
    }

    function render() {
      if (cleanup) { try { cleanup(); } catch (err) {} cleanup = null; }
      if (R.phase === "q") renderQuestion();
      else if (R.phase === "report" && R.round > 0) renderReport();
      else renderStart();
      PP.resized && PP.resized();
    }
    render();
  };
})(window.PP);
