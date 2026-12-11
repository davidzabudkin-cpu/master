// REMIRA Marketing Wrapped 2026 als Video (intern). Alles Vektor in Canvas, jedes Bild hängt nur von t ab.
// Formate über ?variant=9x16|16x9 (eigenes Layout je Format). Zeiten am Beat-Raster aus data.js.
import { FPS, BEAT, T0, SCENES, DURATION, OUTRO, P, W, H, SAFE, PAL, INK, RINGC, COLOR } from './data.js';
import { X } from './texte.js';
import { phosphorPath } from './phosphor-icons.js';
import { phosphorPathBold } from './phosphor-icons-bold.js';
import { phosphorPathFill } from './phosphor-icons-fill.js';
import { prog, clamp, lerp, outCubic, inOutCubic, outBack, outExpo, rng } from './lib/ease.js';

const qs = new URLSearchParams(location.search);
// Einbettung (Story-Seite): globalThis.WRAPPED_SCALE / WRAPPED_ASSETS überschreiben Auflösung und Asset-Pfad
const scale = globalThis.WRAPPED_SCALE || Number(qs.get('scale')) || 1;
const AS = globalThis.WRAPPED_ASSETS || '../assets/';
const canvas = document.getElementById('c');
canvas.width = Math.max(2, 2 * Math.round(W * scale / 2)); canvas.height = Math.max(2, 2 * Math.round(H * scale / 2));
const g = canvas.getContext('2d');

// ---------- Assets ----------
{ const f = new FontFace('Source Sans 3', `url(${globalThis.WRAPPED_FONT || AS + 'fonts/SourceSans3/SourceSans3-wght-latin.woff2'})`, { weight: '200 900' }); await f.load(); document.fonts.add(f); await document.fonts.ready; }
const font = (px, w = 600) => `${w} ${px}px "Source Sans 3"`;
// Logo: Original-Datei unverändert als Bild (nie nachzeichnen)
const LOGO = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = globalThis.WRAPPED_LOGO || AS + 'brand/remira-logo-claim-white.svg'; });
const LOGO_AR = 291.87 / 1260.92;
const ICON = new Proxy({}, { get: (c, n) => c[n] || (c[n] = phosphorPath(n)) });
const BOLD = new Proxy({}, { get: (c, n) => c[n] || (c[n] = phosphorPathBold(n)) });
const FILL = new Proxy({}, { get: (c, n) => c[n] || (c[n] = phosphorPathFill(n)) });
// Bilder: Screenshots/Cover von remira.com, Heroes aus brand/heroes-hq, Bildmarke aus brand/logo-pack (globalThis.WRAPPED_IMGS = data-URIs in der Team-Datei)
const IMG = {};
await Promise.all(['d-home.jpg', 'm-home.jpg', 'd-web.jpg', 'm-web.jpg', 'd-prog.jpg', 'm-prog.jpg', 'd-omni.jpg', 'm-omni.jpg', 'wp-sop.jpg', 'wp-ki.jpg', 'wp-commerce.jpg', 'held.png', 'heldin.png', 'mark.png']
  .map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[n] = i; ok(); }; i.onerror = () => no(new Error('Bild fehlt: ' + n)); i.src = (globalThis.WRAPPED_IMGS && globalThis.WRAPPED_IMGS[n]) || AS + 'web/' + n; })));

// ---------- Zeitraster ----------
const SC = []; { let t = T0; for (const [id, bars] of SCENES) { SC.push({ id, t0: t, t1: t + bars * 4 * BEAT, bars, col: COLOR[id] }); t += bars * 4 * BEAT; } }
SC[0].t0 = 0; SC[SC.length - 1].t1 = DURATION;
const LAST = SC[SC.length - 1];
const END_MUSIC = LAST.t0 + LAST.bars * 4 * BEAT;   // letzte Eins nach dem Schlussbild
window.__timing = { BEAT, DURATION };
window.__quizAt = () => ({ i: SC.findIndex(s => s.id === 'quiz'), wait: QUIZ.wait, reveal: QUIZ.reveal });
window.__scenes = SC.map(s => ({ id: s.id, t0: s.t0, t1: s.t1, bars: s.bars }));

// ---------- Prüf-Boxen (Text/Grafik), für tools/check.mjs ----------
let BOX = [], SCN = '';
const reg = (x0, y0, x1, y1, kind, s = '', full = s) => BOX.push({ x0, y0, x1, y1, kind, s, full, a: g.globalAlpha, scene: SCN });

// ---------- Text ----------
let tNow = 0, sc = null;
const bt = b => sc.t0 + b * BEAT;                 // Szenen-Schlag → Sekunden
function wrap(s, px, w, maxW) {
  g.font = font(px, w); if (!maxW) return s.split('\n');
  const out = [];
  // zu lange Wörter an Bindestrichen trennen (Bindestrich bleibt am Zeilenende)
  const words = para => para.split(' ').flatMap(wd => g.measureText(wd).width <= maxW ? [wd] : wd.split(/(?<=-)/));
  for (const para of s.split('\n')) { let line = ''; for (const wd of words(para)) { const c = line ? line + (line.endsWith('-') ? '' : ' ') + wd : wd; if (line && g.measureText(c).width > maxW) { out.push(line); line = wd; } else line = c; } out.push(line); }
  return out;
}
// Text erscheint einmal (kurz steigen + einblenden, 0,35 s) und steht danach still auf ganzen Pixeln.
// y = Mitte der Großbuchstaben der ersten Zeile. Rückgabe: Maße für Folge-Layout.
function txt(s, x, y, o = {}) {
  const { px = 60, w = 600, col = ink(), align = 'left', at = 0, maxW = 0, lh = 1.12, a = 1, pop = false } = o;
  const lines = wrap(s, px, w, maxW), t0 = bt(at);
  const res = { lines: lines.length, h: px * lh * (lines.length - 1) + px * .72, w: 0, bottom: y + px * lh * (lines.length - 1) + px * .36 };
  g.font = font(px, w); for (const l of lines) res.w = Math.max(res.w, g.measureText(l).width);
  if (tNow < t0) return res;
  const u = outCubic(prog(tNow, t0, t0 + .35)); if (u <= 0 || a <= 0) return res;
  g.save(); g.globalAlpha *= u * a; g.font = font(px, w); g.fillStyle = col; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const cap = px * .33;   // Source Sans 3: Versalhöhe ≈ 0,66 em → Mitte = Grundlinie − 0,33 em
  let sx = 1, ox = 0, oy = (1 - u) * px * .28;
  if (pop) { sx = 1 + .22 * (1 - outBack(prog(tNow, t0, t0 + .3), 2)); oy = 0; }
  lines.forEach((l, i) => {
    const m = g.measureText(l), lw = m.width;
    const lx = Math.round(align === 'center' ? x - lw / 2 : align === 'right' ? x - lw : x), ly = Math.round(y + i * px * lh + cap);
    if (sx !== 1) { g.save(); g.translate(lx + lw / 2, ly - cap); g.scale(sx, sx); g.fillText(l, -lw / 2, cap); g.restore(); }
    else g.fillText(l, lx + ox, ly + oy);
    if (u >= 1) reg(lx - m.actualBoundingBoxLeft, ly - m.actualBoundingBoxAscent, lx + m.actualBoundingBoxRight, ly + m.actualBoundingBoxDescent, 'text', l, s);
  });
  g.restore(); return res;
}
const deNum = n => Math.round(n).toLocaleString('de-DE');
// Zahl zählt von 0 hoch und landet genau auf Schlag `land`
function countTxt(pre, val, suf, x, y, o, from, land) {
  const v = val * outExpo(prog(tNow, bt(from), bt(land)));
  return txt(pre + deNum(tNow >= bt(land) ? val : v) + suf, x, y, { ...o, at: from });
}
function ink(c = sc?.col) { return INK[c] || '#fff'; }
function withA(a, fn) { if (a <= 0) return; g.save(); g.globalAlpha *= a; try { fn(); } finally { g.restore(); } }
function icon(name, cx, cy, size, at, col = ink(), path = ICON[name]) {
  const u = prog(tNow, bt(at), bt(at) + .35); if (u <= 0) return;
  const e = outBack(u, 1.6);
  g.save(); g.globalAlpha *= clamp(u * 2); g.translate(cx, cy); g.scale(e * size / 256, e * size / 256); g.translate(-128, -128); g.fillStyle = col; g.fill(path); g.restore();
  if (u >= 1) reg(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2, 'icon', name);
}
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
const dimTo = (from, a = .35) => 1 - (1 - a) * prog(tNow, bt(from), bt(from) + .3);

// ---------- Layout-Größen je Format ----------
const MX = P ? 96 : 150, CW = W - 2 * MX;
const F = P ? { num: 250, lab: 64, sent: 58, head: 92, sub: 56, item: 54 } : { num: 230, lab: 58, sent: 52, head: 80, sub: 50, item: 48 };

// ---------- Hintergrund: bewegter Verlauf aus einer Ringfarbe ----------
function bg(col, t) {
  g.save();
  if (col === 'black') {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    RINGC.forEach((c, k) => {   // sechs Ringfarben als getrennte, weiche Lichter am Rand (Mitte bleibt schwarz, keine Mischfarben)
      const ang = k / 6 * Math.PI * 2 + t * .1, R = Math.min(W, H) * .62;
      const cx = W / 2 + Math.cos(ang) * W * .62, cy = H / 2 + Math.sin(ang) * H * .58;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R);
      gr.addColorStop(0, c + '66'); gr.addColorStop(.45, c + '22'); gr.addColorStop(1, c + '00'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    });
  } else {
    const [l, m, d] = PAL[col], ang = -0.9 + .18 * Math.sin(t * .35), L = Math.hypot(W, H) / 2;
    const gr = g.createLinearGradient(W / 2 - Math.cos(ang) * L, H / 2 - Math.sin(ang) * L, W / 2 + Math.cos(ang) * L, H / 2 + Math.sin(ang) * L);
    gr.addColorStop(0, d); gr.addColorStop(.55, m); gr.addColorStop(1, l);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // zwei weiche Lichter, langsam wandernd
    for (const [c, ph, rr_, al] of [[l, 0, .7, 'aa'], [d, 2.4, .6, '99']]) {
      const cx = W * (.5 + .38 * Math.cos(t * .21 + ph)), cy = H * (.5 + .36 * Math.sin(t * .17 + ph)), R = Math.max(W, H) * rr_;
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, R); rg.addColorStop(0, c + al); rg.addColorStop(1, c + '00'); g.fillStyle = rg; g.fillRect(0, 0, W, H);
    }
  }
  g.restore();
}

// ---------- Szenen ----------
const S = {};

// Konfetti in den Ringfarben: zwei Kanonen unten links/rechts, Schlag `at`. Rein aus t berechnet (kein Zustand).
const CONF = (() => { const r = rng(11), a = []; for (let i = 0; i < 170; i++) { const side = i % 2 ? 1 : -1;
  a.push({ side, vx: (.25 + r() * .55) * -side, vy: -(1.0 + r() * .75), spin: (r() - .5) * 14, ph: r() * 6.3, c: RINGC[i % 6], w: 14 + r() * 14, h: 8 + r() * 6, d: r() * .12, sway: r() * 2 + 1 }); } return a; })();
function confetti(at) {
  const t = tNow - bt(at); if (t <= 0 || t > 5) return;
  const sp = Math.max(W, H) * 1.05, grav = H * .55;
  g.save();
  for (const p of CONF) {
    const tt = t - p.d; if (tt <= 0) continue;
    const k = 2.2, dr = (1 - Math.exp(-k * tt)) / k;          // Luftwiderstand
    const x = (p.side < 0 ? -20 : W + 20) + p.vx * sp * dr + Math.sin(tt * p.sway * 2 + p.ph) * 30 * clamp(tt - .6);
    const y = H + 20 + p.vy * sp * dr + .5 * grav * Math.max(0, tt - .35) ** 2 * .9;
    if (y > H + 60) continue;
    g.save(); g.globalAlpha *= clamp(4 - tt * .8); g.translate(x, y); g.rotate(p.ph + p.spin * tt); g.scale(Math.cos(tt * p.sway * 4 + p.ph), 1);
    g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
  }
  g.restore();
}
// Held/Heldin fliegt durchs Bild (Original-Datei aus brand/heroes-hq, nur skaliert), mit kurzem Bewegungsschleier
// Rein – kurz schweben – raus: (x0,y0) → (x1,y1) Schlag a→b, schwebt bis c, fliegt bis d nach (x2,y2)
function swoop(img, [x0, y0], [x1, y1], [x2, y2], a, b, c, d, wpx, rot = 0) {
  if (tNow < bt(a) || tNow > bt(d)) return;
  const i = outCubic(prog(tNow, bt(a), bt(b))), o = prog(tNow, bt(c), bt(d)) ** 2, h = wpx * img.height / img.width;
  const pos = (ii, oo) => [lerp(lerp(x0, x1, ii), x2, oo), lerp(lerp(y0, y1, ii), y2, oo) + Math.sin(tNow * 3.2) * 12 * (ii >= 1 ? 1 : ii)];
  const moving = i < 1 || o > 0;
  for (let k = moving ? 3 : 0; k >= 0; k--) {
    const [x, y] = pos(Math.max(0, outCubic(prog(tNow - k * .03, bt(a), bt(b)))), Math.max(0, prog(tNow - k * .03, bt(c), bt(d)) ** 2));
    g.save(); g.globalAlpha *= k ? .12 : 1; g.translate(x, y); g.rotate(rot); g.drawImage(img, -wpx / 2, -h / 2, wpx, h); g.restore();
  }
}
function flyer(img, x0, y0, x1, y1, a, b, wpx, rot = 0) {
  const u = prog(tNow, bt(a), bt(b)); if (u <= 0 || u >= 1) return;
  const e = inOutCubic(u), h = wpx * img.height / img.width;
  for (let k = 3; k >= 0; k--) {
    const ek = Math.max(0, e - k * .025), x = lerp(x0, x1, ek), y = lerp(y0, y1, ek) - Math.sin(ek * Math.PI) * 60;
    g.save(); g.globalAlpha *= k ? .14 : 1; g.translate(x, y); g.rotate(rot); g.drawImage(img, -wpx / 2, -h / 2, wpx, h); g.restore();
  }
}
S.intro = () => {
  const lw = P ? 520 : 430, lh = lw * LOGO_AR, ly = P ? 470 : 150;
  confetti(4);
  // Held steigt hinter dem Text nach oben (rechts)
  // Held: fliegt von unten herein, bleibt gut 1 s sichtbar unter/neben dem Satz stehen, steigt dann nach oben weg (Runde 3: vorher zu schnell)
  if (P) swoop(IMG['held.png'], [W * .5, H + 450], [W * .5, 1480], [W + 500, 1250], 5.5, 7.5, 9.5, 11.5, 400, .04);
  else swoop(IMG['held.png'], [W * .86, H + 400], [W * .86, 800], [W + 400, 250], 5.5, 7.5, 9.5, 11.5, 270, .04);
  withA(prog(tNow, .15, .9), () => { g.drawImage(LOGO, Math.round(W / 2 - lw / 2), ly, lw, lh); reg(W / 2 - lw / 2, ly, W / 2 + lw / 2, ly + lh, 'logo'); });
  const out1 = 1 - prog(tNow, bt(4.6), bt(4.6) + .3);
  withA(out1, () => {
    if (P) { txt(X.titleA, W / 2, 860, { px: 150, w: 900, align: 'center', at: 0 }); txt(X.titleB, W / 2, 1020, { px: 150, w: 900, align: 'center', at: .5 }); txt(X.sub, W / 2, 1210, { px: 64, w: 300, align: 'center', at: .25 }); }
    else { txt(X.titleA, W / 2, 440, { px: 150, w: 900, align: 'center', at: 0 }); txt(X.titleB, W / 2, 610, { px: 150, w: 900, align: 'center', at: .5 }); txt(X.sub, W / 2, 790, { px: 60, w: 300, align: 'center', at: .25 }); }
  });
  if (P) { const r = txt(X.year1, W / 2, 900, { px: 112, w: 900, align: 'center', at: 5, maxW: CW, pop: true }); txt(X.year2, W / 2, r.bottom + 110, { px: 64, w: 300, align: 'center', at: 6.5 }); }
  else { txt(X.year1, W / 2, 500, { px: 110, w: 900, align: 'center', at: 5, pop: true }); txt(X.year2, W / 2, 680, { px: 64, w: 300, align: 'center', at: 6.5 }); }
  // Heldin fliegt vor allem quer durchs Bild und nimmt den Titel mit
  if (P) flyer(IMG['heldin.png'], -500, 1150, W + 520, 820, 3, 6, 760); else flyer(IMG['heldin.png'], -520, 640, W + 520, 420, 3, 6, 700);
};

S.leads = () => {
  const N = 490, cols = P ? 23 : 25, pitch = P ? 36 : 30, r = P ? 10.5 : 9, gw = cols * pitch, rows = Math.ceil(N / cols);
  const gx = P ? (W - gw) / 2 : W - MX - gw, gy = P ? 700 : (H - rows * pitch) / 2;
  if (P) {
    countTxt('', 45, '', W / 2, 330, { px: F.num, w: 900, align: 'center' }, 0, 1.5); txt(X.custLab, W / 2, 520, { px: F.lab, w: 600, align: 'center', at: 0 });
    countTxt('> ', 490, ' ' + X.leadsLab, W / 2, 1600, { px: 96, w: 900, align: 'center' }, 1, 2.5);
    txt(X.leadsSent, W / 2, 1715, { px: F.sent, w: 600, align: 'center', at: 3.5, maxW: CW });
  } else {
    countTxt('', 45, '', MX, 290, { px: F.num, w: 900 }, 0, 1.5); txt(X.custLab, MX, 440, { px: F.lab, w: 600, at: 0 });
    countTxt('> ', 490, ' ' + X.leadsLab, MX, 620, { px: 96, w: 900 }, 1, 2.5);
    txt(X.leadsSent, MX, 770, { px: F.sent, w: 600, at: 3.5, maxW: 760 });
  }
  // Punkteraster (490 Leads) baut sich als Welle auf (Schlag 1 → 2,5); jeder elfte Punkt wird weiß (Schlag 3,5) = die 45 neuen Kunden
  const tA = bt(1), tB = bt(2.5), tW = bt(3.5);
  if (tNow >= tA) {
    g.save();
    for (let i = 0; i < N; i++) {
      const cx = gx + (i % cols + .5) * pitch, cy = gy + (Math.floor(i / cols) + .5) * pitch;
      const d = (i % cols + Math.floor(i / cols)) / (cols + rows), u = outBack(prog(tNow, lerp(tA, tB - .3, d), lerp(tA, tB - .3, d) + .3), 2);
      if (u <= 0) continue;
      const win = i % 11 === 0, w = win ? outCubic(prog(tNow, tW + i / N * .6, tW + i / N * .6 + .25)) : 0;
      g.globalAlpha = 1; g.fillStyle = w > 0 ? `rgba(255,255,255,${.28 + .72 * w})` : 'rgba(255,255,255,.28)';
      g.beginPath(); g.arc(cx, cy, r * u * (1 + .25 * w * (1 - prog(tNow, tW + i / N * .6 + .25, tW + i / N * .6 + .5))), 0, 7); g.fill();
    }
    g.restore();
    if (tNow >= tB) reg(gx, gy, gx + gw, gy + rows * pitch, 'grid');
  }
};

// Browserfenster. o.img: Screenshot (oben bündig, deckend), o.dark: dunkle Leiste (für helle Hintergründe)
function browser(x, y, w, h, at, o = {}) {
  const { url = X.url, dark = false, img = null, imgA = 1, zoom = 1 } = o;
  const u = outBack(prog(tNow, bt(at), bt(at) + .4), 1.4); if (u <= 0) return;
  const bar = P ? 86 : 78, tc = dark ? '#fff' : ink();
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(u, u); g.translate(-x - w / 2, -y - h / 2); g.globalAlpha *= clamp(u * 2);
  if (dark) { g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 60; g.shadowOffsetY = 20; rr(x, y, w, h, 28); g.fillStyle = '#0c0c0c'; g.fill(); g.restore(); }
  else { rr(x, y, w, h, 28); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); }
  if (img && imgA > 0) {
    g.save(); g.beginPath(); g.roundRect(x, y + bar, w, h - bar, [0, 0, 28, 28]); g.clip(); g.globalAlpha *= imgA;
    const s = w / img.width * zoom;
    g.drawImage(img, x + (w - img.width * s) / 2, y + bar, img.width * s, img.height * s); g.restore();
  }
  rr(x, y, w, h, 28); g.lineWidth = 3; g.strokeStyle = dark ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.55)'; g.stroke();
  g.beginPath(); g.moveTo(x, y + bar); g.lineTo(x + w, y + bar); g.lineWidth = 2; g.strokeStyle = dark ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.35)'; g.stroke();
  for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x + 40 + k * 30, y + bar / 2, 9, 0, 7); g.fillStyle = dark ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.6)'; g.fill(); }
  g.font = font(32, 600); const tw = g.measureText(url).width;
  const pw = Math.min(w - 170, tw + 110), px0 = x + 130 + (w - 160 - pw) / 2; rr(px0, y + bar / 2 - 24, pw, 48, 24); g.fillStyle = dark ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.16)'; g.fill();
  g.restore();
  if (u >= 1) {
    icon('globe', px0 + 34, y + bar / 2, 30, at, tc); txt(url, px0 + 60, y + bar / 2, { px: 32, w: 600, at, col: tc, maxW: 0 });
    if (img) reg(x, y + bar, x + w, y + h, 'shot');
  }
  return { x, y: y + bar, w, h: h - bar };
}
// Mauszeiger (Phosphor cursor fill, bewegter Gegenstand = gefüllte Form). (x, y) = Spitze.
function cursor(x, y, s = 1) {
  const sz = (P ? 96 : 80) * s;
  g.save(); g.translate(x, y); g.scale(sz / 256, sz / 256); g.translate(-40, -40);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 24; g.shadowOffsetY = 8; g.fillStyle = '#fff'; g.fill(FILL.cursor); g.restore();
}
S.web = () => {
  const bx0 = MX, by0 = P ? 330 : 170, bw0 = P ? CW : 900, bh0 = P ? 820 : 740, cx = bx0 + bw0 / 2, cy = by0 + bh0 / 2 + 40;
  // ab Schlag 13,5: Zahlen weg, die REMIRA-Website erscheint im Fenster, Maus klickt auf „Zu unseren Lösungen“
  const sT = 13, grow = inOutCubic(prog(tNow, bt(sT), bt(sT) + .6));
  // 9:16: Fenster wächst nach unten; 16:9: Fenster wächst zur Bildmitte (Website groß)
  const bh = P ? lerp(bh0, 1290, grow) : lerp(bh0, 880, grow), bw = P ? bw0 : lerp(bw0, 1380, grow), bx = P ? bx0 : lerp(bx0, (W - 1380) / 2, grow), by = P ? by0 : lerp(by0, 100, grow);
  const img = IMG[P ? 'm-home.jpg' : 'd-home.jpg'], bar = P ? 86 : 78;
  const zoom = P ? 1 : (bh - bar) / (img.height * bw / img.width);   // 16:9: Bild füllt die Höhe (Seiten leicht beschnitten)
  const shotA = outCubic(prog(tNow, bt(sT) + .3, bt(sT) + .8));
  browser(bx, by, bw, bh, 0, { img, imgA: shotA, zoom });
  const o1 = 1 - prog(tNow, bt(7.2), bt(7.2) + .2);
  withA(o1, () => {
    countTxt('> ', 230000, '', cx, cy - 60, { px: P ? 190 : 170, w: 900, align: 'center' }, .5, 2);
    txt(X.viewsLab, cx, cy + 90, { px: F.lab, w: 600, align: 'center', at: .5 });
    if (P) txt(X.viewsSent, W / 2, 1330, { px: F.sent, w: 600, align: 'center', at: 1.2, maxW: CW });
    else txt(X.viewsSent, 1170, cy - 20, { px: F.sent, w: 600, at: 1.2, maxW: 600 });
  });
  const o2 = 1 - prog(tNow, bt(sT), bt(sT) + .3);
  withA(o2, () => {
    countTxt('> ', 5600, '', cx, cy - 60, { px: P ? 190 : 170, w: 900, align: 'center' }, 7.5, 8.5);
    txt(X.convLab, cx, cy + 90, { px: F.lab, w: 600, align: 'center', at: 7.5 });
    if (P) txt(X.convSent, W / 2, 1330, { px: F.sent, w: 600, align: 'center', at: 8.5, maxW: CW });
    else txt(X.convSent, 1170, cy - 20, { px: F.sent, w: 600, at: 8.5, maxW: 600 });
  });
  if (shotA >= 1) {
    // Knopf „Zu unseren Lösungen“ im Screenshot (Quellpixel), umgerechnet ins Fenster
    const s = bw / img.width * zoom, ox = bx + (bw - img.width * s) / 2, oy = by + bar;
    const btn = P ? [30, 908, 542, 1004] : [84, 736, 352, 786];
    const kx = ox + (btn[0] + btn[2]) / 2 * s, ky = oy + (btn[1] + btn[3]) / 2 * s;
    const m = inOutCubic(prog(tNow, bt(14), bt(15.2))), click = bt(15.4);
    const px = lerp(bx + bw * .92, kx + 30, m), py = lerp(by + bh * .95, ky + 12, m);
    const press = tNow < click ? 1 : 1 - .15 * Math.sin(Math.PI * prog(tNow, click, click + .25));
    // Klick: Ring um den Knopf + Welle
    const c = prog(tNow, click, click + .5);
    if (c > 0) {
      g.save(); rr(ox + btn[0] * s - 6, oy + btn[1] * s - 6, (btn[2] - btn[0]) * s + 12, (btn[3] - btn[1]) * s + 12, ((btn[3] - btn[1]) * s + 12) / 2);
      g.lineWidth = 5; g.strokeStyle = `rgba(255,255,255,${clamp(c * 3)})`; g.stroke();
      g.globalAlpha = 1 - c; g.beginPath(); g.arc(px - 30, py - 12, 20 + 90 * outCubic(c), 0, 7); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); g.restore();
    }
    if (tNow >= bt(14)) cursor(px, py, press);
  }
};

// Top 3 Seiten: je Platz eine Folie mit Screenshot (Countdown 3 → 1)
function page(n) {
  const [name, url, dImg, mImg] = X.pages[n - 1], zoom = 1 + .05 * prog(tNow, bt(1), sc.t1);
  if (P) {
    txt(X.pagesHead, W / 2, 250, { px: 56, w: 300, align: 'center', at: 0 });
    txt(X.place(n), W / 2, 380, { px: 120, w: 900, align: 'center', at: 0, pop: true });
    const r = txt(name, W / 2, 530, { px: 68, w: 600, align: 'center', at: .5, maxW: CW });
    const fy = Math.round(r.bottom + 80); browser(MX, fy, CW, H - SAFE.y - 10 - fy, 1, { url, dark: true, img: IMG[mImg], zoom });
  } else {
    txt(X.pagesHead, MX, 300, { px: 52, w: 300, at: 0 });
    txt(X.place(n), MX, 430, { px: 110, w: 900, at: 0, pop: true });
    txt(name, MX, 580, { px: 60, w: 600, at: .5, maxW: 560 });
    const fw = 980, fh = 78 + Math.round(fw * 900 / 1440), fx = W - MX - fw;
    browser(fx, Math.round((H - fh) / 2), fw, fh, 1, { url, dark: true, img: IMG[dImg], zoom });
  }
}
S.page3 = () => page(3); S.page2 = () => page(2); S.page1 = () => page(1);

S.camp = () => {
  if (P) { txt('240+', W / 2, 300, { px: 280, w: 900, align: 'center', at: 0, pop: true }); txt(X.campLab, W / 2, 500, { px: F.lab, w: 600, align: 'center', at: 0 }); }
  else { txt('240+', MX, 360, { px: 250, w: 900, at: 0, pop: true }); txt(X.campLab, MX, 540, { px: F.lab, w: 600, at: 0 }); }
  const x0 = P ? MX : 1010, x1 = P ? W - MX : W - MX, y0 = P ? 760 : 200, pitch = P ? 180 : 165;
  X.channels.forEach(([name, val, ic], i) => {
    const at = 1.5 + .6 * i, y = y0 + i * pitch;
    icon(ic, x0 + 22, y, 44, at); txt(name, x0 + 62, y, { px: 44, w: 600, at });
    const by = y + 46, bh = 26, maxBw = x1 - x0 - 150;
    const bw = maxBw * val / 170 * outCubic(prog(tNow, bt(at) + .1, bt(at) + .7));
    if (bw > 0) { g.save(); rr(x0, by, Math.max(bh, bw), bh, bh / 2); g.fillStyle = ink(); g.fill(); g.restore(); }
    if (tNow >= bt(at) + .1) countTxt('', val, '', x0 + Math.max(bh, bw) + 22, by + bh / 2, { px: 44, w: 900 }, at + .1, at + .7);
    if (tNow >= bt(at) + .7) reg(x0, by, x0 + maxBw * val / 170, by + bh, 'bar');
  });
};

// Mailings: eigene Folie, eine Brieftaube bringt den Brief (Phosphor bird + envelope, gefüllt)
S.mail = () => {
  const band = P ? 1010 : 650;
  if (P) { countTxt('', 170, '', W / 2, 420, { px: 280, w: 900, align: 'center' }, 0, 1.5); txt(X.mailLab, W / 2, 640, { px: F.lab + 8, w: 600, align: 'center', at: 0 }); }
  else { countTxt('', 170, '', W / 2, 250, { px: 250, w: 900, align: 'center' }, 0, 1.5); txt(X.mailLab, W / 2, 430, { px: F.lab + 8, w: 600, align: 'center', at: 0 }); }
  // Taube fliegt von links zur Mitte (Schlag 0,5 → 3), schwebt dort mit dem Brief, fliegt im letzten Schlag rechts hinaus
  const end = sc.bars * 4, u = .5 * inOutCubic(prog(tNow, bt(.5), bt(3))) + .5 * inOutCubic(prog(tNow, bt(end - 1.6), bt(end - .2))), sz = P ? 230 : 190, col = ink();
  if (u > 0 && u < 1) {
    const xAt = v => lerp(-sz, W + sz, v), yAt = v => band + Math.sin(v * Math.PI * 2.2) * (P ? 70 : 50) + Math.sin(tNow * 3) * 14;
    // Flugspur aus Punkten
    g.save(); g.fillStyle = col;
    for (let k = 1; k < 26; k++) { const v = u - k * .012; if (v < 0) break; g.globalAlpha = .5 * (1 - k / 26); g.beginPath(); g.arc(xAt(v) - sz * .35, yAt(v) + sz * .12, 6, 0, 7); g.fill(); }
    g.restore();
    const x = xAt(u), y = yAt(u), flap = 1 + .1 * Math.sin(tNow * 2 * Math.PI * 5), tilt = Math.cos(u * Math.PI * 2.2) * .18;
    g.save(); g.translate(x, y); g.rotate(-tilt);
    g.save(); g.scale(sz / 256, sz / 256 * flap); g.translate(-128, -128); g.fillStyle = col; g.fill(FILL.bird); g.restore();
    // Brief im Schnabel
    g.save(); g.translate(sz * .5, sz * -.02); g.rotate(.12); g.scale(sz * .42 / 256, sz * .42 / 256); g.translate(-128, -128);
    g.fillStyle = col; g.fill(FILL['envelope-simple']); g.restore();
    g.restore();
  }
  if (P) txt(X.mailSent, W / 2, 1380, { px: F.sent + 4, w: 600, align: 'center', at: 1.5, maxW: CW });
  else txt(X.mailSent, W / 2, 880, { px: F.sent + 4, w: 600, align: 'center', at: 1.5, maxW: 1400 });
};

// Quiz: Marke „Quiz“, Frage, Antworten A/B/C, Countdown 3-2-1, Auflösung. Story: globalThis.WRAPPED_QUIZ = gewählte Antwort.
const QUIZ = { wait: 3, reveal: 5.5 };
S.quiz = () => {
  const pick = globalThis.WRAPPED_QUIZ, rev = prog(tNow, bt(QUIZ.reveal), bt(QUIZ.reveal) + .3);
  // Marke
  { const tw = P ? 260 : 230, th = P ? 92 : 80, tx = W / 2 - tw / 2, ty = P ? 290 : 110, u = outBack(prog(tNow, bt(0), bt(0) + .35), 1.8);
    if (u > 0) { g.save(); g.translate(W / 2, ty + th / 2); g.scale(u, u); rr(-tw / 2, -th / 2, tw, th, th / 2); g.fillStyle = '#000'; g.fill(); g.restore(); }
    icon('question', tx + th * .62, ty + th / 2, th * .55, 0, '#fff'); txt(X.quizTag.toUpperCase(), tx + th * 1.05, ty + th / 2, { px: P ? 50 : 44, w: 900, at: 0, col: '#fff' }); }
  if (P) txt(X.quizQ, W / 2, 500, { px: 88, w: 900, align: 'center', at: .3, maxW: CW }); else txt(X.quizQ, W / 2, 280, { px: 80, w: 900, align: 'center', at: .3, maxW: 1400 });
  X.quizA.forEach((v, i) => {
    const at = 1.5 + .5 * i, right = i === X.quizRight;
    const pw = P ? 640 : 440, ph = P ? 150 : 150, cx = P ? W / 2 : W / 2 + (i - 1) * 500, cy = P ? 950 + i * 200 : 600;
    const u = outBack(prog(tNow, bt(at), bt(at) + .35), 1.6); if (u <= 0) return;
    const a = right ? 1 : 1 - .62 * rev;
    g.save(); g.globalAlpha *= a * clamp(u * 2); g.translate(cx, cy); g.scale(u, u);
    rr(-pw / 2, -ph / 2, pw, ph, ph / 2); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#000'; g.stroke();
    if (right && rev > 0) { g.globalAlpha *= rev; g.fillStyle = '#000'; g.fill(); }
    if (pick === i && rev > 0) { g.globalAlpha = rev; rr(-pw / 2 - 14, -ph / 2 - 14, pw + 28, ph + 28, ph / 2 + 14); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); }
    // Buchstabe im Kreis
    g.globalAlpha = a * clamp(u * 2); g.beginPath(); g.arc(-pw / 2 + ph / 2, 0, ph * .32, 0, 7); g.fillStyle = right && rev > 0 ? '#fff' : '#000'; g.fill();
    g.restore();
    withA(a, () => {
      const lx = cx - pw / 2 + ph / 2, wc = right && rev > 0;
      txt(X.quizL[i], lx, cy, { px: 52, w: 900, align: 'center', at, col: wc ? '#000' : PAL.green[0] });
      if (wc) { withA(1 - rev, () => txt(String(v), cx + 30, cy, { px: 96, w: 900, align: 'center', at }));
        withA(rev, () => { txt(String(v), cx + 10, cy, { px: 96, w: 900, align: 'center', at, col: '#fff' }); icon('check', cx + 150, cy, 60, QUIZ.reveal, PAL.green[0], BOLD.check); }); }
      else txt(String(v), cx + 30, cy, { px: 96, w: 900, align: 'center', at });
    });
    if (u >= 1) reg(cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2, 'pill', String(i));
  });
  // Countdown (nur ohne Auswahl): Kreis, der sich leert, Zahl 3-2-1 je Schlag
  if (pick == null) {
    const ccx = W / 2, ccy = P ? 1600 : 860, R = P ? 90 : 72, c0 = bt(QUIZ.wait), c1 = bt(QUIZ.reveal);
    const a = clamp(prog(tNow, c0, c0 + .2)) * (1 - prog(tNow, c1, c1 + .25));
    if (a > 0) withA(a, () => {
      g.save(); g.beginPath(); g.arc(ccx, ccy, R, 0, 7); g.fillStyle = '#000'; g.fill();
      const f = clamp(1 - (tNow - c0) / (c1 - c0)); g.beginPath(); g.arc(ccx, ccy, R + 12, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); g.lineWidth = 8; g.strokeStyle = '#000'; g.stroke(); g.restore();
      const n = 3 - Math.min(2, Math.floor((tNow - c0) / ((c1 - c0) / 3)));
      if (tNow >= c0) { g.save(); g.font = font(P ? 110 : 90, 900); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(String(n), ccx, ccy + (P ? 110 : 90) * .33); g.restore(); }
    });
  }
};

S.webinar = () => {
  if (P) {
    countTxt('> ', 550, '', W / 2, 330, { px: F.num, w: 900, align: 'center' }, 0, 1.5); txt(X.webLab, W / 2, 520, { px: F.lab, w: 600, align: 'center', at: 0 });
  } else { countTxt('> ', 550, '', MX, 270, { px: F.num - 20, w: 900 }, 0, 1.5); txt(X.webLab, MX, 420, { px: F.lab, w: 600, at: 0 }); }
  const cols = 11, rowsN = 5, sz = P ? 66 : 54, pitch = P ? 78 : 66, gw = cols * pitch, gx = P ? (W - gw) / 2 : W - MX - gw, gy = P ? 650 : 330;
  const tA = bt(1.5), tB = bt(3), hi = prog(tNow, bt(4.5), bt(4.5) + .4);
  for (let i = 0; i < 55; i++) {
    const cx = gx + (i % cols + .5) * pitch, cy = gy + (Math.floor(i / cols) + .5) * pitch, d = i / 55, t0 = lerp(tA, tB - .3, d);
    const u = outBack(prog(tNow, t0, t0 + .3), 1.8); if (u <= 0) continue;
    const a = i < 30 ? 1 : 1 - .65 * hi, base = .55 + .45 * (i < 30 ? hi : 0);
    g.save(); g.globalAlpha *= clamp(u * 2) * a * base; g.translate(cx, cy); g.scale(u * sz / 256, u * sz / 256); g.translate(-128, -128); g.fillStyle = '#fff'; g.fill(ICON.user); g.restore();
  }
  if (tNow >= tB) reg(gx, gy, gx + gw, gy + rowsN * pitch, 'grid');
  if (P) {
    txt(X.legend, W / 2, gy + rowsN * pitch + 60, { px: 42, w: 300, align: 'center', at: 2, maxW: CW });
    txt('~ 300', W / 2, 1300, { px: 170, w: 900, align: 'center', at: 4.5 }); txt(X.liveLab, W / 2, 1450, { px: F.lab, w: 600, align: 'center', at: 4.5 });
  } else {
    txt(X.legend, gx, gy + rowsN * pitch + 50, { px: 40, w: 300, at: 2, maxW: gw });
    txt('~ 300', MX, 640, { px: 150, w: 900, at: 4.5 }); txt(X.liveLab, MX, 770, { px: F.lab, w: 600, at: 4.5 });
  }
};

S.podium = () => {
  if (P) { txt(X.podHead, W / 2, 260, { px: F.head, w: 900, align: 'center', at: 0 }); txt(X.podSub, W / 2, 360, { px: F.sub, w: 300, align: 'center', at: 0 }); }
  else { txt(X.podHead, MX, 180, { px: F.head, w: 900, at: 0 }); txt(X.podSub, MX, 270, { px: F.sub, w: 300, at: 0 }); }
  const bw = P ? 250 : 230, gap = P ? 24 : 22, base = P ? 930 : 930, hs = P ? [300, 220, 160] : [330, 240, 180];
  const mid = P ? W / 2 : MX + (3 * bw + 2 * gap) / 2, xs = [mid, mid - bw - gap, mid + bw + gap];   // Platz 1 Mitte, 2 links, 3 rechts
  const ats = [1.5, 1, .5];
  for (let k = 0; k < 3; k++) {
    const u = outCubic(prog(tNow, bt(ats[k]), bt(ats[k]) + .4)); if (u <= 0) continue;
    const h = hs[k] * u;
    g.save(); rr(xs[k] - bw / 2, base - h, bw, h + 18, 18); g.fillStyle = '#000'; g.fill(); g.restore();
    g.save(); g.beginPath(); g.rect(xs[k] - bw / 2, base - h, bw, h); g.clip();
    txt(String(k + 1), xs[k], base - hs[k] + (P ? 95 : 85) + (hs[k] - h), { px: P ? 110 : 100, w: 900, align: 'center', col: PAL.orange[1], at: ats[k] }); g.restore();
    countTxt('', X.podVals[k], '', xs[k], base - hs[k] - (P ? 60 : 56), { px: P ? 90 : 84, w: 900, align: 'center' }, ats[k], ats[k] + .9);
    if (u >= 1) reg(xs[k] - bw / 2, base - hs[k], xs[k] + bw / 2, base, 'block');
  }
  // Titel als Liste, schnell nacheinander
  const lx = P ? MX : 1060, ly = P ? 1090 : 400, slot = P ? 235 : 210, tx = lx + (P ? 90 : 90), maxW = P ? W - MX - tx : W - MX - tx;
  X.webinars.forEach((s, k) => {
    const at = 2 + .5 * k, y = ly + k * slot;
    txt(String(k + 1), lx, y, { px: P ? 80 : 76, w: 900, at });
    txt(s, tx, y, { px: P ? 52 : 50, w: 600, at, maxW });
  });
};

// Whitepaper: die drei Cover-Bilder von remira.com/de/ressourcen
S.paper = () => {
  if (P) txt(X.paperHead, MX, 300, { px: F.head + 8, w: 900, at: 0 }); else txt(X.paperHead, MX, 180, { px: F.head, w: 900, at: 0 });
  X.papers.forEach(([s, f], i) => {
    const at = 1 + i, img = IMG[f];
    const iw = P ? 440 : 520, ih = Math.round(iw * 9 / 16);
    const ix = P ? MX : MX + i * (iw + 30), iy = P ? 480 + i * 380 : 330;
    const u = outBack(prog(tNow, bt(at), bt(at) + .4), 1.4);
    if (u > 0) {
      g.save(); g.globalAlpha *= clamp(u * 2); g.translate(ix + iw / 2, iy + ih / 2); g.scale(lerp(.85, 1, clamp(u)), lerp(.85, 1, clamp(u)));
      g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 40; g.shadowOffsetY = 14; rr(-iw / 2, -ih / 2, iw, ih, 22); g.fillStyle = '#000'; g.fill(); g.shadowColor = 'transparent';
      g.save(); rr(-iw / 2, -ih / 2, iw, ih, 22); g.clip(); g.drawImage(img, -iw / 2, -ih / 2, iw, ih); g.restore();
      g.beginPath(); g.arc(-iw / 2 + 50, -ih / 2 + 50, 34, 0, 7); g.fillStyle = '#fff'; g.fill();
      g.restore();
      if (u >= 1) reg(ix, iy, ix + iw, iy + ih, 'img');
    }
    txt(String(i + 1), ix + 50, iy + 50, { px: 48, w: 900, align: 'center', at: at + .1, col: PAL.petrol[2] });
    if (P) { const tx = ix + iw + 40, mw = W - MX - tx, n = wrap(s, 44, 600, mw).length; txt(s, tx, iy + ih / 2 - (n - 1) * 44 * 1.12 / 2, { px: 44, w: 600, at, maxW: mw }); }
    else txt(s, ix, iy + ih + 70, { px: 44, w: 600, at, maxW: iw });
  });
};

S.linkedin = () => {
  const cy = P ? 560 : 300;
  icon('linkedin-logo', W / 2, cy, P ? 150 : 120, 0);
  countTxt('> ', 500000, '', W / 2, cy + (P ? 290 : 230), { px: P ? 210 : 200, w: 900, align: 'center' }, 0, 1.5);
  txt(X.liLab, W / 2, cy + (P ? 460 : 390), { px: F.lab, w: 600, align: 'center', at: 0 });
  txt(X.liSent, W / 2, cy + (P ? 600 : 510), { px: F.sent, w: 600, align: 'center', at: 1.2 });
};

// LinkedIn-Posts als Beitragskarten (Absender REMIRA, Bildfläche mit Icon, Daumen + Zahl), danach die Torte
S.posts = () => {
  const o = 1 - prog(tNow, bt(8), bt(8) + .3);
  withA(o, () => {
    if (P) txt(X.postsHead, MX, 290, { px: F.head - 8, w: 900, at: 0, maxW: CW }); else txt(X.postsHead, W / 2, 170, { px: F.head, w: 900, align: 'center', at: 0 });
    X.posts.forEach(([name, val, ic, col], i) => {
      const at = 1 + .9 * i;
      const cw = P ? CW : 500, ch = P ? 400 : 680, cx0 = P ? MX : 150 + i * 560, cy0 = P ? 430 + i * 440 : 270;
      const u = outBack(prog(tNow, bt(at), bt(at) + .4), 1.3); if (u <= 0) return;
      // Karte + Bildfläche
      const tw_ = P ? 320 : cw - 40, th_ = P ? ch - 40 : 300, tx_ = cx0 + 20, ty_ = cy0 + 20;
      g.save(); g.globalAlpha *= clamp(u * 2); g.translate(cx0 + cw / 2, cy0 + ch / 2); g.scale(lerp(.92, 1, clamp(u)), lerp(.92, 1, clamp(u))); g.translate(-cx0 - cw / 2, -cy0 - ch / 2);
      rr(cx0, cy0, cw, ch, 28); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.45)'; g.stroke();
      const [l, m, d] = PAL[col], gr = g.createLinearGradient(tx_, ty_ + th_, tx_ + tw_, ty_); gr.addColorStop(0, d); gr.addColorStop(1, l);
      rr(tx_, ty_, tw_, th_, 20); g.fillStyle = gr; g.fill();
      g.restore();
      if (u >= 1) reg(cx0, cy0, cx0 + cw, cy0 + ch, 'card');
      icon(ic, tx_ + tw_ / 2, ty_ + th_ / 2, P ? 150 : 140, at, INK[col]);
      // Platz-Plakette auf der Bildfläche
      const bu = outBack(prog(tNow, bt(at) + .1, bt(at) + .4), 2);
      if (bu > 0) { g.save(); g.beginPath(); g.arc(tx_ + 44, ty_ + 44, 30 * bu, 0, 7); g.fillStyle = '#000'; g.fill(); g.restore(); }
      txt(String(i + 1), tx_ + 44, ty_ + 44, { px: 40, w: 900, align: 'center', at: at + .1, col: '#fff' });
      // Kopf: Bildmarke + REMIRA
      const hx = P ? tx_ + tw_ + 30 : cx0 + 30, hy = P ? cy0 + 62 : ty_ + th_ + 56, mw = P ? cx0 + cw - 30 - hx : cw - 60;
      const au = prog(tNow, bt(at) + .1, bt(at) + .4);
      if (au > 0) withA(au, () => { g.save(); g.beginPath(); g.arc(hx + 26, hy, 26, 0, 7); g.fillStyle = '#fff'; g.fill(); const mk = IMG['mark.png'], ms = 36; g.drawImage(mk, hx + 26 - ms / 2, hy - ms / 2, ms, ms * mk.height / mk.width); g.restore(); });
      txt(X.postBy, hx + 66, hy - 12, { px: 34, w: 900, at: at + .1 }); txt(X.postKind, hx + 66, hy + 22, { px: 26, w: 300, at: at + .1 });
      // Titel und Zahl
      const ty2 = hy + (P ? 95 : 90);
      txt(name, hx, ty2, { px: P ? 40 : 40, w: 600, at, maxW: mw });
      const fy = P ? cy0 + ch - 58 : cy0 + ch - 56;
      icon('thumbs-up', hx + 22, fy, 44, at + .2); countTxt('> ', val, '', hx + 62, fy, { px: 52, w: 900 }, at + .2, at + 1.2);
    });
  });
  const cy = P ? 820 : 400;
  icon('cake', W / 2, cy - (P ? 200 : 170), P ? 150 : 120, 8.4);
  txt(X.cake1, W / 2, cy, { px: P ? 108 : 110, w: 900, align: 'center', at: 8.4, maxW: CW });
  txt(X.cake2, W / 2, cy + (P ? 290 : 170), { px: 64, w: 300, align: 'center', at: 8.4 });
};

S.type = () => {
  if (P) {
    txt(X.typeLab, W / 2, 520, { px: 60, w: 300, align: 'center', at: 0 });
    const r = txt(X.typeName, W / 2, 700, { px: 140, w: 900, align: 'center', at: .5, maxW: CW, pop: true });
    pills(X.tags, r.bottom + 170, [1.5, 2, 2.5, 3], 2);
  } else {
    txt(X.typeLab, W / 2, 260, { px: 56, w: 300, align: 'center', at: 0 });
    txt(X.typeName, W / 2, 440, { px: 150, w: 900, align: 'center', at: .5, pop: true });
    pills(X.tags, 700, [1.5, 2, 2.5, 3], 4);
  }
};
function pills(tags, y, ats, perRow) {
  const px = P ? 46 : 44, ph = P ? 92 : 88, gap = 28; g.font = font(px, 600);
  const ws = tags.map(s => g.measureText(s).width + 64), rows = [];
  for (let i = 0; i < tags.length; i += perRow) rows.push([...Array(Math.min(perRow, tags.length - i)).keys()].map(k => i + k));
  rows.forEach((row, ri) => {
    const tot = row.reduce((a, i) => a + ws[i], 0) + gap * (row.length - 1); let x = W / 2 - tot / 2; const cy = y + ri * (ph + gap);
    row.forEach(i => {
      const u = outBack(prog(tNow, bt(ats[i]), bt(ats[i]) + .35), 1.6);
      if (u > 0) { g.save(); g.globalAlpha *= clamp(u * 2); g.translate(x + ws[i] / 2, cy); g.scale(u, u); rr(-ws[i] / 2, -ph / 2, ws[i], ph, ph / 2); g.fillStyle = '#000'; g.fill(); g.restore(); }
      txt(tags[i], x + ws[i] / 2, cy, { px, w: 600, align: 'center', col: PAL.yellow[1], at: ats[i] + .05 });
      x += ws[i] + gap;
    });
  });
}

S.end = () => {
  const lw = P ? 520 : 430, lh = lw * LOGO_AR, lx = P ? W / 2 : 540, ly = P ? 250 : 260;
  withA(prog(tNow, bt(0), bt(0) + .5), () => { g.drawImage(LOGO, Math.round(lx - lw / 2), ly, lw, lh); reg(lx - lw / 2, ly, lx + lw / 2, ly + lh, 'logo'); });
  txt(X.thanks1, lx, ly + lh + (P ? 150 : 150), { px: P ? 120 : 104, w: 900, align: 'center', at: .5 });
  txt(X.thanks2, lx, ly + lh + (P ? 290 : 275), { px: P ? 120 : 104, w: 900, align: 'center', at: 1.5 });
  // Kennzahlen-Karte, Zeile für Zeile
  const cx0 = P ? MX : 1000, cw = P ? CW : W - MX - 1000, cy0 = P ? 900 : 170, rowH = P ? 112 : 118, ch = rowH * 6 + 60;
  const u = outCubic(prog(tNow, bt(1.6), bt(1.6) + .4));
  if (u > 0) { g.save(); g.globalAlpha *= u; rr(cx0, cy0, cw, ch, 32); g.fillStyle = 'rgba(255,255,255,.07)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.28)'; g.stroke(); g.restore(); }
  X.card.forEach((parts, i) => {
    const at = 2 + i * .5, y = cy0 + 30 + rowH * (i + .5), px = P ? 46 : 46;
    const d = outBack(prog(tNow, bt(at), bt(at) + .3), 2); if (d > 0) { g.save(); g.fillStyle = RINGC[i]; g.beginPath(); g.arc(cx0 + 52, y, 12 * d, 0, 7); g.fill(); g.restore(); }
    let x = cx0 + 92;
    parts.forEach((p, k) => { const w = k % 2 === 0 ? 900 : 300; txt(p, x, y, { px, w, at }); g.font = font(px, w); x += g.measureText(p).width; });
  });
};

// ---------- Übergang: neue Farbfläche wischt in einem Schlag herein (diagonaler Keil), landet auf der Eins ----------
function wedgeClip(u) {
  const slope = .38, ex = lerp(W + H * slope + 40, -H * slope - 40, u);
  g.beginPath(); g.moveTo(ex + (0 - H / 2) * slope, 0); g.lineTo(W + H, 0); g.lineTo(W + H, H); g.lineTo(ex + (H / 2) * slope, H); g.closePath();
  return ex;
}
function drawScene(s, alpha) { sc = s; SCN = s.id; withA(alpha, () => S[s.id]()); }

window.renderFrame = async t => {
  tNow = t; BOX = [];
  g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  let i = SC.findIndex(s => t < s.t1); if (i < 0) i = SC.length - 1;
  const cur = SC[i], nxt = SC[i + 1], w0 = cur.t1 - BEAT;
  bg(cur.col, t);
  const fade = nxt ? 1 - prog(t, w0, w0 + BEAT * .5) : 1;
  drawScene(cur, fade);
  if (nxt && t >= w0) {
    const u = inOutCubic(prog(t, w0, cur.t1));
    g.save(); const ex = wedgeClip(u);
    g.clip(); bg(nxt.col, t); g.restore();
    g.save(); g.globalAlpha = .18 * Math.sin(Math.PI * u); g.lineWidth = 60; g.strokeStyle = '#000'; g.filter = 'blur(20px)';
    g.beginPath(); g.moveTo(ex - H / 2 * .38 + 30, 0); g.lineTo(ex + H / 2 * .38 + 30, H); g.stroke(); g.restore();
  }
  // Schluss: nach der letzten Eins langsam ins Schwarz
  const f = prog(t, DURATION - .9, DURATION - 1 / FPS);
  if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  // Start aus Schwarz (0,3 s)
  const s0 = 1 - prog(t, 0, .3); if (s0 > 0) { g.fillStyle = `rgba(0,0,0,${s0})`; g.fillRect(0, 0, W, H); }
  // Korn (steht still, sonst flimmert stehender Text)
  g.save(); g.fillStyle = g.createPattern(grain, 'repeat'); g.globalCompositeOperation = 'overlay'; g.fillRect(0, 0, W, H); g.restore();
  window.__boxes = BOX; window.__scene = cur.id;
};
const grain = new OffscreenCanvas(256, 256); { const c = grain.getContext('2d'), id = c.createImageData(256, 256), r = rng(7); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 22; } c.putImageData(id, 0, 0); }
window.grab = (type, quality = .93) => canvas.toDataURL(type, quality);
window.__ready = true;
