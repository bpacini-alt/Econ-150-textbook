/* Key Thinker card animation. One script for both books (identical copies in
   edcor-310-textbook and Econ-150-textbook; change both in matching pull requests).

   The card (portrait, medal) plays when it scrolls into view. The "How to remember"
   sketch draws itself later, when the reader reaches it. Tap the sketch to replay it.
   With reduced motion, or without IntersectionObserver, everything shows at once.
   Without this script the card still shows in full: nothing is hidden until the
   script arms it. */
(function () {
  function start() {
    var cards = [].slice.call(document.querySelectorAll(".etb-thinker"));
    if (!cards.length) return;
    var sketches = [].slice.call(document.querySelectorAll(".etb-thinker-anchor-sketch"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function replay(el, on) {
      el.classList.remove(on); void el.offsetWidth;
      requestAnimationFrame(function () { el.classList.add(on); });
    }
    sketches.forEach(function (k) {
      k.addEventListener("click", function () { replay(k, "sk-drawn"); });
    });
    // Split cards: the medal plays each time the reader opens "More about ...".
    [].slice.call(document.querySelectorAll(".etb-thinker-more")).forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (d.open && !reduce) replay(d, "is-opening"); else d.classList.remove("is-opening");
      });
    });
    if (reduce || !("IntersectionObserver" in window)) {
      cards.forEach(function (c) { c.classList.add("is-drawn"); });
      sketches.forEach(function (k) { k.classList.add("sk-drawn"); });
      return;
    }
    cards.forEach(function (c) { c.classList.add("is-armed"); });
    sketches.forEach(function (k) { k.classList.add("sk-armed"); });
    function watch(list, on, threshold) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { replay(e.target, on); io.unobserve(e.target); }
        });
      }, { threshold: threshold });
      list.forEach(function (el) { io.observe(el); });
    }
    watch(cards, "is-drawn", .3);
    watch(sketches, "sk-drawn", .6);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
