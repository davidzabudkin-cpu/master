/* remira-pk  Produktkarten: Szenen spielen nacheinander (nie zwei gleichzeitig), Hover spielt erneut, Tilt nur auf der Szene.
   Endzustand ohne JS und bei reduzierter Bewegung. Mehrere Instanzen je Seite. */
(function () {
  'use strict';
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var GAP = 1100; // ms zwischen zwei Szenen

  function anims(scene) { return scene.getAnimations ? scene.getAnimations({ subtree: true }) : []; }
  function arm(scene) { anims(scene).forEach(function (a) { a.pause(); a.currentTime = 0; }); }
  function play(scene) {
    if (scene.__busy) return; scene.__busy = true;
    var list = anims(scene), longest = 0;
    list.forEach(function (a) {
      a.currentTime = 0; a.play();
      var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming().endTime : 0; longest = Math.max(longest, t || 0);
    });
    setTimeout(function () { scene.__busy = false; }, longest + 50);
  }

  function tilt(card) {
    var stage = card.querySelector('.remira-pk__stage'); if (!stage) return;
    var raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, gx = 50, gy = 0, on = 0, ga = 0;
    function frame() {
      raf = 0;
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; ga += (on - ga) * 0.12;
      stage.style.setProperty('--rx', cx.toFixed(2) + 'deg'); stage.style.setProperty('--ry', cy.toFixed(2) + 'deg');
      stage.style.setProperty('--gx', gx.toFixed(1) + '%'); stage.style.setProperty('--gy', gy.toFixed(1) + '%');
      stage.style.setProperty('--ga', ga.toFixed(3));
      if (Math.abs(tx - cx) + Math.abs(ty - cy) + Math.abs(on - ga) > 0.01) raf = requestAnimationFrame(frame);
    }
    card.addEventListener('pointermove', function (e) {
      if (!mqFine.matches || mqReduce.matches) return;
      var r = stage.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
      ty = (nx - 0.5) * 12; tx = -(Math.min(1.2, ny) - 0.5) * 12; // ±6 Grad
      gx = nx * 100; gy = ny * 100; on = 1;
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
    card.addEventListener('pointerleave', function () { tx = 0; ty = 0; on = 0; if (!raf) raf = requestAnimationFrame(frame); });
  }

  function setup(sec) {
    if (sec.__remira) return; sec.__remira = true;
    var cards = Array.prototype.slice.call(sec.querySelectorAll('.remira-pk__card'));
    cards.forEach(tilt);
    if (mqReduce.matches || !('IntersectionObserver' in window)) return;
    sec.classList.add('is-motion');
    var scenes = cards.map(function (c) { return c.querySelector('.remira-pk__scene'); });
    scenes.forEach(function (s) { if (s) arm(s); });
    var played = new Set();
    function playOnce(s) { if (!s || played.has(s)) return; played.add(s); play(s); }

    if (mqFine.matches && window.innerWidth >= 900) {
      // Desktop: Raster kommt ins Bild, Szenen nacheinander
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; io.disconnect();
        scenes.forEach(function (s, i) { setTimeout(function () { playOnce(s); }, 350 + i * GAP); });
      }, { threshold: 0.3 });
      io.observe(sec.querySelector('.remira-pk__grid'));
      cards.forEach(function (c, i) {
        c.addEventListener('pointerenter', function () { var s = scenes[i]; if (s && played.has(s)) play(s); });
      });
    } else {
      // Handy: jede Karte spielt, wenn sie zu 60 % sichtbar ist (eine nach der anderen beim Scrollen)
      var io2 = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { var s = e.target.querySelector('.remira-pk__scene'); playOnce(s); io2.unobserve(e.target); } });
      }, { threshold: 0.6 });
      cards.forEach(function (c) { io2.observe(c); });
    }
  }
  function init() { document.querySelectorAll('[data-remira-pk]').forEach(setup); }
  mqReduce.addEventListener && mqReduce.addEventListener('change', function () {
    if (mqReduce.matches) document.querySelectorAll('[data-remira-pk]').forEach(function (sec) {
      sec.classList.remove('is-motion');
    });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
