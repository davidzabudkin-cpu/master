/* remira-base.js  Mikro-Interaktionen, die überall gleich funktionieren (einmal je Seite im Layout):
   1. Einblenden mit Staffel [data-reveal]  2. Magnetischer Knopf [data-magnet] (nur Maus)
   Endzustand ist ohne JS sichtbar. Reduzierte Bewegung: nichts wird gestartet, live umschaltbar. */
(function () {
  'use strict';
  var root = document.documentElement;
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var io = null;

  function revealAll() {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }

  function startReveal() {
    if (mqReduce.matches || !('IntersectionObserver' in window)) { revealAll(); return; }
    root.classList.add('remira-js');
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(function (el) { io.observe(el); });
  }

  // Magnetischer Knopf: Zug 10 px, Inhalt doppelt (über CSS-Variablen, nur transform)
  function bindMagnet(btn) {
    if (btn.__remiraMagnet) return; btn.__remiraMagnet = true;
    var raf = 0, tx = 0, ty = 0;
    function apply() { raf = 0; btn.style.setProperty('--mx', tx.toFixed(2) + 'px'); btn.style.setProperty('--my', ty.toFixed(2) + 'px'); }
    btn.addEventListener('pointermove', function (e) {
      if (!mqFine.matches || mqReduce.matches) return;
      var r = btn.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2 * 10 * 0.5;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2 * 10 * 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    btn.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(apply); });
  }

  function init() {
    startReveal();
    document.querySelectorAll('[data-magnet]').forEach(bindMagnet);
  }

  if (mqReduce.addEventListener) mqReduce.addEventListener('change', function () {
    if (mqReduce.matches) { if (io) io.disconnect(); root.classList.remove('remira-js'); revealAll(); }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.RemiraBase = { reveal: startReveal, magnet: bindMagnet };
})();
