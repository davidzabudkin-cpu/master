/* remira-hero  Lädt den 3D-Ring nur am Desktop, nach dem ersten Bild und im Leerlauf.
   Bedingungen: Breite >= 768 px, keine reduzierte Bewegung, kein Datensparmodus, deviceMemory fehlt oder >= 4, WebGL vorhanden.
   Sonst bleibt das Standbild (Original-Bildmarke) stehen und Three.js wird nie angefragt. */
(function () {
  'use strict';
  var loading = null;
  function canRun() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.innerWidth < 768) return false;
    var c = navigator.connection; if (c && c.saveData) return false;
    if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
    try { var cv = document.createElement('canvas'); if (!(cv.getContext('webgl2') || cv.getContext('webgl'))) return false; } catch (e) { return false; }
    return true;
  }
  function load(src) {
    if (window.RemiraRing3D) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    return loading;
  }
  function boot() {
    document.querySelectorAll('[data-remira-ring][data-ring3d-src]').forEach(function (host) {
      if (host.__remira) return; host.__remira = true;
      if (!canRun()) return;
      load(host.getAttribute('data-ring3d-src')).then(function () {
        if (window.RemiraRing3D && canRun()) window.RemiraRing3D.mount(host, host.closest('[data-remira-hero]') || host);
      }).catch(function () { /* Standbild bleibt */ });
    });
  }
  function later() { (window.requestIdleCallback || function (f) { return setTimeout(f, 300); })(boot, { timeout: 2500 }); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();
