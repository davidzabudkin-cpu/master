/* remira-buehne  Scroll-Bühne „Chaos zu Ordnung“ mit drei Zuständen. Mehrere Instanzen je Seite möglich.
   Nur transform/opacity, eine rAF-Schleife je Bühne, die nur läuft, solange sich der geglättete Fortschritt ändert.
   Nicht live bei reduzierter Bewegung, im HubSpot-Editor und ohne JS: dann Endzustand und alle Texte. */
(function () {
  'use strict';
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function out(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rnd(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }

  function Stage(el) {
    this.el = el;
    this.sticky = el.querySelector('.remira-buehne__sticky');
    this.box = el.querySelector('.remira-buehne__box');
    this.allTags = Array.prototype.slice.call(el.querySelectorAll('.remira-buehne__tag'));
    this.ring = el.querySelector('.remira-buehne__ring');
    this.card = el.querySelector('.remira-buehne__card');
    this.states = Array.prototype.slice.call(el.querySelectorAll('.remira-buehne__state'));
    this.steps = Array.prototype.slice.call(el.querySelectorAll('.remira-buehne__step'));
    this.P = -1; this.target = 0; this.raf = 0; this.last = 0; this.state = -1; this.live = false; this.cache = new Map();
    var self = this;
    this.onScroll = function () { self.measure(); self.kick(); };
    this.onResize = function () { self.layout(); self.measure(); self.P = -1; self.kick(); };
    this.tick = function (now) { self.frame(now); };
  }
  Stage.prototype.set = function (node, key, val) {
    var c = this.cache.get(node); if (!c) { c = {}; this.cache.set(node, c); }
    if (c[key] !== val) { c[key] = val; node.style[key] = val; }
  };
  Stage.prototype.start = function () {
    if (this.live) return; this.live = true;
    var mobile = window.innerWidth < 900;
    this.el.style.setProperty('--h', mobile ? '220' : (this.el.getAttribute('data-hoehe') || '320'));
    this.el.classList.add('is-live');
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    this.layout(); this.measure(); this.P = this.target; this.render(this.P); this.kick();
  };
  Stage.prototype.stop = function () {
    if (!this.live) return; this.live = false;
    window.removeEventListener('scroll', this.onScroll); window.removeEventListener('resize', this.onResize);
    this.el.classList.remove('is-live'); this.el.style.removeProperty('--h');
    var nodes = this.allTags.concat([this.ring, this.card], this.states, this.steps);
    nodes.forEach(function (n) { n.removeAttribute('style'); n.classList.remove('is-on'); });
    this.cache.clear();
  };
  // Positionen in px relativ zur Mitte der Bühne
  Stage.prototype.layout = function () {
    var w = this.box.clientWidth, h = this.box.clientHeight;
    this.w = w; this.h = h;
    this.el.style.setProperty('--h', window.innerWidth < 900 ? '220' : (this.el.getAttribute('data-hoehe') || '320'));
    var tags = this.allTags.filter(function (t) { return t.offsetParent !== null; });
    this.tags = tags;
    var n = tags.length, keep = tags.filter(function (t) { return t.getAttribute('data-g') !== 'problem'; }), m = keep.length;
    var maxHalf = 0; tags.forEach(function (t) { maxHalf = Math.max(maxHalf, t.offsetWidth / 2); });
    // Ergebnis: Ring über der Karte, Abstand 16 px, Gruppe senkrecht mittig
    // Umlaufbahn: so groß wie möglich, ohne dass ein Etikett die Bühne verlässt (je Etikett mit seinem Winkel geprüft)
    var start = -90 + (m <= 6 ? 180 / m : 0), rx = 0.42, ry = Math.min(0.36, (h / 2 - 28) / h);
    keep.forEach(function (t, j) {
      var c = Math.abs(Math.cos((start + j * 360 / m) * Math.PI / 180));
      if (c > 0.01) rx = Math.min(rx, (w / 2 - t.offsetWidth / 2 - 4) / (c * w));
    });
    var ringH = this.ring.offsetHeight * 0.7, cardH = this.card.offsetHeight, gap = 16, top = -(ringH + gap + cardH) / 2;
    this.ringY = top + ringH / 2; this.cardY = top + ringH + gap + cardH / 2;
    this.items = tags.map(function (t, i) {
      var half = t.offsetWidth / 2;
      // Chaos: Sonnenblumen-Spirale, verdreht und unterschiedlich groß, immer ganz in der Bühne
      var a = i * 2.39996 + 0.6, r = Math.sqrt((i + 0.5) / n) * 0.46;
      var cx = clamp(Math.cos(a) * r * w, -w / 2 + half + 4, w / 2 - half - 4);
      var cy = clamp(Math.sin(a) * r * h, -h / 2 + 24, h / 2 - 24);
      var j = keep.indexOf(t), problem = j < 0;
      var ang = problem ? 0 : (start + j * 360 / m) * Math.PI / 180;
      return {
        el: t, problem: problem,
        c: { x: cx, y: cy, r: (rnd(i, 1) - 0.5) * 30, s: 0.92 + rnd(i, 2) * 0.14 },
        depth: rnd(i, 3) - 0.5,
        o: problem ? { x: cx * 0.15, y: cy * 0.15, r: 0, s: 0.3 } : { x: Math.cos(ang) * rx * w, y: Math.sin(ang) * ry * h, r: 0, s: 1 },
      };
    });
  };
  Stage.prototype.measure = function () {
    var r = this.el.getBoundingClientRect();
    var top = this.sticky.offsetTop || 0, hh = parseFloat(getComputedStyle(this.sticky).top) || 0;
    var total = this.el.offsetHeight - this.sticky.offsetHeight;
    this.target = total > 0 ? clamp((hh - r.top) / total, 0, 1) : 0;
    return top;
  };
  Stage.prototype.kick = function () { if (!this.raf && this.live) { this.last = 0; this.raf = requestAnimationFrame(this.tick); } };
  Stage.prototype.frame = function (now) {
    this.raf = 0; if (!this.live) return;
    var dt = this.last ? Math.min(64, now - this.last) : 16.7; this.last = now;
    var a = 1 - Math.pow(1 - 0.16, dt / 16.7);
    var P = this.P < 0 ? this.target : this.P + (this.target - this.P) * a;
    if (Math.abs(this.target - P) < 0.0004) P = this.target;
    var changed = P !== this.P; this.P = P;
    if (changed) this.render(P);
    if (P !== this.target) this.raf = requestAnimationFrame(this.tick);
  };
  Stage.prototype.render = function (P) {
    var self = this, h = this.h, n = this.items.length;
    var t1 = smooth((P - 0.24) / 0.24), t2 = smooth((P - 0.6) / 0.24), drift = clamp(P / 0.24, 0, 1);
    var st = 0.035;
    this.items.forEach(function (it, i) {
      var k1 = out((t1 - i * st) / (1 - (n - 1) * st));
      var k2 = out((t2 - i * st * 0.6) / (1 - (n - 1) * st * 0.6) * 1.6);
      var cx = it.c.x, cy = it.c.y + it.depth * 36 * drift;
      var x = lerp(cx, it.o.x, k1), y = lerp(cy, it.o.y, k1), r = lerp(it.c.r, it.o.r, k1), s = lerp(it.c.s, it.o.s, k1);
      var o = it.problem ? 1 - smooth(k1 * 1.4) : 1;
      x = lerp(x, 0, k2); y = lerp(y, 0, k2); s = lerp(s, 0.3, k2); o = o * (1 - smooth(k2 * 1.25));
      self.set(it.el, 'transform', 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + r.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')');
      self.set(it.el, 'opacity', o.toFixed(3));
    });
    // Ring erscheint im Moment der Lösung, rastet ein, wandert im Ergebnis nach oben
    var kr = out((P - 0.3) / 0.16), kru = smooth((t2 - 0.25) / 0.6);
    var ry = lerp(0, this.ringY, kru), rs = lerp(lerp(0.6, 1, kr), 0.7, kru), rr = lerp(-60, 0, kr);
    this.set(this.ring, 'transform', 'translate3d(0,' + ry.toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + rr.toFixed(2) + 'deg) scale(' + rs.toFixed(3) + ')');
    this.set(this.ring, 'opacity', kr.toFixed(3));
    var kc = out((t2 - 0.45) / 0.55);
    var cy = lerp(this.cardY + 0.06 * h, this.cardY, kc);
    this.set(this.card, 'transform', 'translate3d(0,' + cy.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + lerp(0.96, 1, kc).toFixed(3) + ')');
    this.set(this.card, 'opacity', kc.toFixed(3));
    // Text: ein Zustand, steht still (Wechsel zeitgesteuert per CSS)
    var s = P < 0.4 ? 0 : P < 0.74 ? 1 : 2;
    if (s !== this.state) {
      this.state = s;
      this.states.forEach(function (n, i) { n.classList.toggle('is-on', i === s); n.setAttribute('aria-hidden', i === s ? 'false' : 'true'); });
      this.steps.forEach(function (n, i) { n.classList.toggle('is-on', i <= s); });
    }
  };

  var list = [];
  function sync() {
    list.forEach(function (st) {
      var ok = !mqReduce.matches && !st.el.hasAttribute('data-editor') && 'IntersectionObserver' in window && CSS.supports('container-type: size');
      if (ok) st.start(); else st.stop();
    });
  }
  function init() {
    document.querySelectorAll('[data-remira-buehne]').forEach(function (el) {
      if (el.__remira) return; el.__remira = true; list.push(new Stage(el));
    });
    sync();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { list.forEach(function (st) { if (st.live) st.onResize(); }); });
  }
  if (mqReduce.addEventListener) mqReduce.addEventListener('change', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
