/* Select all that apply. Authored indices remain stable when options shuffle.
 * Items: {id, context?, prompt, figure?, options, answer:[indices], why,
 *         option_why:[text per option], option_misconceptions?:[tags]}
 */
(function (PP) {
  "use strict";
  const { esc, order } = PP.util;
  PP.register("multiselect", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items || [];
      let markedFor = null;
      if (!items.length) {
        host.innerHTML = '<div class="pp-feedback pp-bad" role="alert">This activity has no items yet.</div>';
        return;
      }
      function fixed(it) { return it.shuffle_options === false || (it.figure && it.figure.kind === "panels"); }
      function optionOrder(it) { return fixed(it) ? it.options.map((_, i) => i) : order(it.options.length); }
      function newItem() {
        st.cur = PP.deal(st, "items", items.length, 1)[0];
        st.unit = items[st.cur].id;
        st.unit_v = items[st.cur]._v || null;
        st.ord = optionOrder(items[st.cur]);
        st.picked = [];
        st.checked = false;
        markedFor = null;
        ctx.save();
      }
      // A bank can reorder or revise items while keeping its storage version.
      // Resume by permanent ID, and discard answers to changed content.
      if (st.unit) st.cur = items.findIndex(it => it.id === st.unit);
      if (!Number.isInteger(st.cur) || st.cur < 0 || st.cur >= items.length) newItem();
      else {
        const it = items[st.cur], n = it.options.length;
        if (st.unit && st.unit_v !== (it._v || null)) {
          st.picked = []; st.checked = false; st.ord = optionOrder(it);
        }
        st.unit = it.id; st.unit_v = it._v || null;
        if (!Array.isArray(st.ord) || st.ord.length !== n || new Set(st.ord).size !== n ||
            !st.ord.every((v, i) => Number.isInteger(v) && v >= 0 && v < n && (!fixed(it) || v === i))) st.ord = optionOrder(it);
        st.picked = [...new Set((Array.isArray(st.picked) ? st.picked : []).filter(i => Number.isInteger(i) && i >= 0 && i < n))].sort((a, b) => a - b);
        st.checked = st.checked === true && st.picked.length > 0;
        ctx.save();
      }
      function draw() {
        const it = items[st.cur];
        if (markedFor !== st.cur && !st.checked) { ctx.shown(it.id); markedFor = st.cur; }
        const key = new Set(it.answer), picked = new Set(st.picked);
        const decisions = it.options.map((_, i) => picked.has(i) === key.has(i));
        const exact = decisions.every(Boolean);
        let h = it.context ? '<div class="pp-card pp-item-context">' + esc(it.context) + '</div>' : '';
        h += '<div class="pp-card"><div class="pp-prompt">' + esc(it.prompt) + '</div></div>' + PP.figure(it.figure);
        h += '<div class="pp-choices pp-multiselect-choices" role="group" aria-label="Select all that apply">';
        h += st.ord.map(i => {
          const selected = picked.has(i);
          let cls = 'pp-choice', status = '';
          if (st.checked) {
            if (key.has(i) && selected) { cls += ' pp-is-right'; status = 'Correctly selected'; }
            else if (key.has(i)) { cls += ' pp-is-missed'; status = 'Missed correct option'; }
            else if (selected) { cls += ' pp-is-wrong'; status = 'Incorrect selection'; }
            else status = 'Correctly left unselected';
          }
          return '<button type="button" class="' + cls + '" data-opt="' + i + '" aria-pressed="' + selected + '"' +
            (st.checked ? ' disabled' : '') + '><span>' + esc(it.options[i]) + '</span>' +
            (st.checked ? '<span class="pp-choice-status">' + status + '</span><span class="pp-option-why">' + esc(it.option_why[i]) + '</span>' : '') + '</button>';
        }).join('') + '</div>';
        if (st.checked) h += '<div class="pp-feedback' + (exact ? '' : ' pp-bad') + '" role="status"><b>' +
          (exact ? 'Correct.' : 'Review your choices.') + '</b><p>' + esc(it.why) + '</p></div>';
        h += '<div class="pp-actions"><button type="button" class="pp-primary" id="pp-go"' +
          (!st.checked && !picked.size ? ' disabled' : '') + '>' + (st.checked ? (activity.next_label || 'Next question') : 'Check selections') + '</button></div>';
        host.innerHTML = h;
        host.querySelectorAll('[data-opt]').forEach(button => {
          button.onclick = () => {
            if (st.checked) return;
            const i = Number(button.dataset.opt), next = new Set(st.picked);
            if (next.has(i)) next.delete(i); else next.add(i);
            st.picked = [...next].sort((a, b) => a - b);
            ctx.save(); draw();
            host.querySelector('[data-opt="' + i + '"]').focus();
          };
        });
        host.querySelector('#pp-go').onclick = () => {
          if (!st.checked) {
            if (!picked.size) return;
            const opts = [...picked].sort((a, b) => a - b);
            st.checked = true;
            ctx.record(it, {
              correct: exact,
              resp: { opts, pos: opts.map(i => st.ord.indexOf(i)) },
              misc: [...new Set(opts.filter(i => !key.has(i)).map(i => (it.option_misconceptions || [])[i]).filter(Boolean))],
              extra: { decision_score: decisions.filter(Boolean).length, decision_count: decisions.length,
                missed: it.answer.filter(i => !picked.has(i)).sort((a, b) => a - b), incorrect: opts.filter(i => !key.has(i)) }
            });
            ctx.count(); ctx.save(); draw();
            host.querySelector('#pp-go').focus();
            return;
          }
          // Prepare this activity's next item before the shell changes style.
          // roundDone can synchronously replace the host in Mix it up mode.
          newItem();
          if (!ctx.roundDone()) {
            draw();
            host.querySelector('[data-opt]').focus();
          }
        };
        ctx.resized();
      }
      draw();
    }
  });
})(window.PP);
