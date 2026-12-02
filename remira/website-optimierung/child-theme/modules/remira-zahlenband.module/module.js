/* remira-zb  Zähler: einmal beim Einblenden, 1,4 s easeOut, Tabellenziffern, Endwert bleibt stehen. Mehrere Instanzen. */
(function () {
  'use strict';
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fmt = new Intl.NumberFormat('de-DE');
  function run(el) {
    var to = parseFloat(el.getAttribute('data-count')) || 0, t0 = 0, dur = 1400;
    el.style.setProperty('--w', el.getBoundingClientRect().width + 'px'); // Breite halten, nichts springt
    function f(now) {
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt.format(Math.round(to * e));
      if (k < 1) requestAnimationFrame(f); else el.textContent = fmt.format(to);
    }
    el.textContent = fmt.format(0); requestAnimationFrame(f);
  }
  function setup(sec) {
    if (sec.__remira) return; sec.__remira = true;
    var nums = sec.querySelectorAll('[data-count]');
    nums.forEach(function (n) { n.textContent = fmt.format(parseFloat(n.getAttribute('data-count')) || 0); });
    if (mqReduce.matches || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      nums.forEach(function (n, i) { setTimeout(function () { run(n); }, i * 120); });
    }, { threshold: 0.4 });
    io.observe(sec.querySelector('.remira-zb__list'));
  }
  function init() { document.querySelectorAll('[data-remira-zb]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
