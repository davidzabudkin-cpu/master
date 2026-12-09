// REMIRA Marketing Wrapped 2026 als Video (intern). Alles Vektor in Canvas, jedes Bild hängt nur von t ab.
// Formate über ?variant=9x16|16x9 (eigenes Layout je Format). Zeiten am Beat-Raster aus data.js.
import { FPS, BEAT, T0, SCENES, DURATION, OUTRO, P, W, H, SAFE, PAL, INK, RINGC, COLOR } from './data.js';
import { X } from './texte.js';
import { phosphorPath } from './phosphor-icons.js';
import { phosphorPathBold } from './phosphor-icons-bold.js';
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

// ---------- Zeitraster ----------
const SC = []; { let t = T0; for (const [id, bars] of SCENES) { SC.push({ id, t0: t, t1: t + bars * 4 * BEAT, bars, col: COLOR[id] }); t += bars * 4 * BEAT; } }
SC[0].t0 = 0; SC[SC.length - 1].t1 = DURATION;
const LAST = SC[SC.length - 1];
const END_MUSIC = LAST.t0 + LAST.bars * 4 * BEAT;   // letzte Eins nach dem Schlussbild
window.__timing = { BEAT, DURATION };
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

S.intro = () => {
  const lw = P ? 520 : 430, lh = lw * LOGO_AR, ly = P ? 470 : 150;
  withA(prog(tNow, .15, .9), () => { g.drawImage(LOGO, Math.round(W / 2 - lw / 2), ly, lw, lh); reg(W / 2 - lw / 2, ly, W / 2 + lw / 2, ly + lh, 'logo'); });
  const out1 = 1 - prog(tNow, bt(5), bt(5) + .3);
  withA(out1, () => {
    if (P) { txt(X.titleA, W / 2, 860, { px: 150, w: 900, align: 'center', at: 0 }); txt(X.titleB, W / 2, 1020, { px: 150, w: 900, align: 'center', at: .5 }); txt(X.sub, W / 2, 1210, { px: 64, w: 300, align: 'center', at: 1 }); }
    else { txt(X.titleA, W / 2, 440, { px: 150, w: 900, align: 'center', at: 0 }); txt(X.titleB, W / 2, 610, { px: 150, w: 900, align: 'center', at: .5 }); txt(X.sub, W / 2, 790, { px: 60, w: 300, align: 'center', at: 1 }); }
  });
  if (P) { const r = txt(X.year1, W / 2, 900, { px: 112, w: 900, align: 'center', at: 5.5, maxW: CW }); txt(X.year2, W / 2, r.bottom + 110, { px: 64, w: 300, align: 'center', at: 6.5 }); }
  else { txt(X.year1, W / 2, 500, { px: 110, w: 900, align: 'center', at: 5.5 }); txt(X.year2, W / 2, 680, { px: 64, w: 300, align: 'center', at: 6.5 }); }
};

S.leads = () => {
  const N = 490, cols = P ? 23 : 25, pitch = P ? 36 : 30, r = P ? 10.5 : 9, gw = cols * pitch, rows = Math.ceil(N / cols);
  const gx = P ? (W - gw) / 2 : W - MX - gw, gy = P ? 700 : (H - rows * pitch) / 2;
  if (P) {
    countTxt('>', 490, '', W / 2, 330, { px: F.num, w: 900, align: 'center' }, 0, 2); txt(X.leadsLab, W / 2, 520, { px: F.lab, w: 600, align: 'center', at: 0 });
    txt(X.custNum + ' ' + X.custLab, W / 2, 1600, { px: 96, w: 900, align: 'center', at: 6 });
    txt(X.leadsSent, W / 2, 1715, { px: F.sent, w: 600, align: 'center', at: 9, maxW: CW });
  } else {
    countTxt('>', 490, '', MX, 290, { px: F.num, w: 900 }, 0, 2); txt(X.leadsLab, MX, 440, { px: F.lab, w: 600, at: 0 });
    txt(X.custNum + ' ' + X.custLab, MX, 620, { px: 96, w: 900, at: 6 });
    txt(X.leadsSent, MX, 770, { px: F.sent, w: 600, at: 9, maxW: 760 });
  }
  // Punkteraster: baut sich als Welle auf (Schlag 3 → 4,5); jeder elfte Punkt wird weiß (Schlag 7)
  const tA = bt(3), tB = bt(4.5), tW = bt(7);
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

function browser(x, y, w, h, at) {
  const u = outBack(prog(tNow, bt(at), bt(at) + .4), 1.4); if (u <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(u, u); g.translate(-x - w / 2, -y - h / 2); g.globalAlpha *= clamp(u * 2);
  rr(x, y, w, h, 28); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
  const bar = P ? 86 : 78; g.beginPath(); g.moveTo(x, y + bar); g.lineTo(x + w, y + bar); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke();
  for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x + 40 + k * 30, y + bar / 2, 9, 0, 7); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill(); }
  const pw = P ? 430 : 420, px0 = x + w / 2 - pw / 2 + 30; rr(px0, y + bar / 2 - 24, pw, 48, 24); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill();
  g.restore();
  if (u >= 1) { icon('globe', px0 + 34, y + bar / 2, 30, at); txt(X.url, px0 + 60, y + bar / 2, { px: 34, w: 600, at }); }
}
S.web = () => {
  const bx = MX, by = P ? 330 : 170, bw = P ? CW : 900, bh = P ? 820 : 740, cx = bx + bw / 2, cy = by + bh / 2 + 40;
  browser(bx, by, bw, bh, 0);
  const o1 = 1 - prog(tNow, bt(8), bt(8) + .3);
  withA(o1, () => {
    countTxt('>', 230000, '', cx, cy - 60, { px: P ? 190 : 170, w: 900, align: 'center' }, .5, 2.5);
    txt(X.viewsLab, cx, cy + 90, { px: F.lab, w: 600, align: 'center', at: .5 });
    if (P) txt(X.viewsSent, W / 2, 1330, { px: F.sent, w: 600, align: 'center', at: 2.5, maxW: CW });
    else txt(X.viewsSent, 1170, cy - 20, { px: F.sent, w: 600, at: 2.5, maxW: 600 });
  });
  countTxt('>', 5600, '', cx, cy - 60, { px: P ? 190 : 170, w: 900, align: 'center' }, 8.5, 10);
  txt(X.convLab, cx, cy + 90, { px: F.lab, w: 600, align: 'center', at: 8.5 });
  if (P) txt(X.convSent, W / 2, 1330, { px: F.sent, w: 600, align: 'center', at: 10.5, maxW: CW });
  else txt(X.convSent, 1170, cy - 20, { px: F.sent, w: 600, at: 10.5, maxW: 600 });
};

// Rangliste (Top 3 Seiten / Whitepaper): große Platznummer + Text, Punkt für Punkt
function ranking(head, sub, items, ats) {
  let y;
  if (P) { txt(head, MX, 330, { px: F.head + 8, w: 900, at: 0 }); if (sub) txt(sub, MX, 440, { px: F.sub, w: 300, at: 0 }); y = 700; }
  else { txt(head, MX, 210, { px: F.head, w: 900, at: 0 }); if (sub) txt(sub, MX, 305, { px: F.sub, w: 300, at: 0 }); y = 480; }
  const numPx = P ? 150 : 120, tx = MX + (P ? 140 : 130), maxW = P ? W - MX - tx : 1300, slot = P ? 300 : 170;
  items.forEach((s, i) => {
    const yy = y + i * slot;
    txt(String(i + 1), MX, yy, { px: numPx, w: 900, at: ats[i] });
    txt(s, tx, yy, { px: F.item + (P ? 4 : 4), w: 600, at: ats[i], maxW });
  });
}
S.pages = () => ranking(X.pagesHead, X.pagesSub, X.pages, [1.5, 3.5, 5.5]);
S.paper = () => ranking(X.paperHead, '', X.papers, [1, 3, 5]);

S.camp = () => {
  if (P) { txt('240+', W / 2, 300, { px: 280, w: 900, align: 'center', at: 0, pop: true }); txt(X.campLab, W / 2, 500, { px: F.lab, w: 600, align: 'center', at: 0 }); txt(X.campSub, W / 2, 580, { px: 50, w: 300, align: 'center', at: 2 }); }
  else { txt('240+', MX, 290, { px: 250, w: 900, at: 0, pop: true }); txt(X.campLab, MX, 470, { px: F.lab, w: 600, at: 0 }); txt(X.campSub, MX, 545, { px: 46, w: 300, at: 2 }); }
  const x0 = P ? MX : 1010, x1 = P ? W - MX : W - MX, y0 = P ? 790 : 200, pitch = P ? 150 : 140;
  X.channels.forEach(([name, val, ic], i) => {
    const at = 3 + .75 * i, y = y0 + i * pitch, hi = i === 0 ? 1 : dimTo(7.5, .45);
    withA(hi, () => {
      icon(ic, x0 + 22, y, 44, at); txt(name, x0 + 62, y, { px: 44, w: 600, at });
      const by = y + 46, bh = 26, maxBw = x1 - x0 - 150;
      if (val == null) { // Bing: ohne Zahl, Chip „auch dabei“
        const u = prog(tNow, bt(at) + .1, bt(at) + .45); if (u > 0) { g.save(); g.font = font(36, 600); const cw = g.measureText(X.bingChip).width + 44; g.globalAlpha *= u; rr(x0, by - 6, cw, 46, 23); g.lineWidth = 2.5; g.strokeStyle = ink(); g.stroke(); g.restore(); txt(X.bingChip, x0 + 22, by + 17, { px: 36, w: 600, at: at + .1 }); }
        return;
      }
      const bw = maxBw * val / 170 * outCubic(prog(tNow, bt(at) + .1, bt(at) + .7));
      if (bw > 0) { g.save(); rr(x0, by, Math.max(bh, bw), bh, bh / 2); g.fillStyle = ink(); g.fill(); g.restore(); }
      if (tNow >= bt(at) + .1) countTxt('', val, '', x0 + Math.max(bh, bw) + 22, by + bh / 2, { px: 44, w: 900 }, at + .1, at + .7);
      if (tNow >= bt(at) + .7) reg(x0, by, x0 + maxBw * val / 170, by + bh, 'bar');
    });
  });
  if (P) txt(X.mailSent, W / 2, 1600, { px: F.sent, w: 600, align: 'center', at: 8, maxW: CW });
  else txt(X.mailSent, MX, 700, { px: F.sent, w: 600, at: 8, maxW: 720 });
};

S.quiz = () => {
  const q = P ? txt(X.quizQ, W / 2, 470, { px: 92, w: 900, align: 'center', at: 0, maxW: CW }) : txt(X.quizQ, W / 2, 260, { px: 84, w: 900, align: 'center', at: 0, maxW: 1400 });
  X.quizA.forEach((v, i) => {
    const at = 2 + i, right = i === X.quizRight, rev = prog(tNow, bt(8), bt(8) + .3);
    const pw = P ? 560 : 400, ph = P ? 150 : 160, cx = P ? W / 2 : W / 2 + (i - 1) * 470, cy = P ? 1000 + i * 200 : 680;
    const u = outBack(prog(tNow, bt(at), bt(at) + .35), 1.6); if (u <= 0) return;
    const a = right ? 1 : 1 - .62 * rev;
    g.save(); g.globalAlpha *= a * clamp(u * 2); g.translate(cx, cy); g.scale(u, u);
    rr(-pw / 2, -ph / 2, pw, ph, ph / 2); g.lineWidth = 4; g.strokeStyle = '#000'; g.stroke();
    if (right && rev > 0) { g.globalAlpha *= rev; g.fillStyle = '#000'; g.fill(); }
    g.restore();
    withA(a, () => {
      if (right && rev > 0) {
        withA(1 - rev, () => txt(String(v), cx, cy, { px: 96, w: 900, align: 'center', at }));
        withA(rev, () => { txt(String(v), cx - 30, cy, { px: 96, w: 900, align: 'center', at, col: '#fff' }); icon('check', cx + 90, cy, 56, 8, PAL.green[0], BOLD.check); });
      } else txt(String(v), cx, cy, { px: 96, w: 900, align: 'center', at });
    });
    if (u >= 1) reg(cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2, 'pill');
  });
};

S.webinar = () => {
  if (P) {
    countTxt('>', 550, '', W / 2, 330, { px: F.num, w: 900, align: 'center' }, 0, 2); txt(X.webLab, W / 2, 520, { px: F.lab, w: 600, align: 'center', at: 0 });
  } else { countTxt('>', 550, '', MX, 270, { px: F.num - 20, w: 900 }, 0, 2); txt(X.webLab, MX, 420, { px: F.lab, w: 600, at: 0 }); }
  const cols = 11, rowsN = 5, sz = P ? 66 : 54, pitch = P ? 78 : 66, gw = cols * pitch, gx = P ? (W - gw) / 2 : W - MX - gw, gy = P ? 650 : 330;
  const tA = bt(3), tB = bt(4.5), hi = prog(tNow, bt(7.5), bt(7.5) + .4);
  for (let i = 0; i < 55; i++) {
    const cx = gx + (i % cols + .5) * pitch, cy = gy + (Math.floor(i / cols) + .5) * pitch, d = i / 55, t0 = lerp(tA, tB - .3, d);
    const u = outBack(prog(tNow, t0, t0 + .3), 1.8); if (u <= 0) continue;
    const a = i < 30 ? 1 : 1 - .65 * hi, base = .55 + .45 * (i < 30 ? hi : 0);
    g.save(); g.globalAlpha *= clamp(u * 2) * a * base; g.translate(cx, cy); g.scale(u * sz / 256, u * sz / 256); g.translate(-128, -128); g.fillStyle = '#fff'; g.fill(ICON.user); g.restore();
  }
  if (tNow >= tB) reg(gx, gy, gx + gw, gy + rowsN * pitch, 'grid');
  if (P) {
    txt(X.legend, W / 2, gy + rowsN * pitch + 60, { px: 42, w: 300, align: 'center', at: 4.5, maxW: CW });
    txt('~300', W / 2, 1300, { px: 170, w: 900, align: 'center', at: 6.5 }); txt(X.liveLab, W / 2, 1450, { px: F.lab, w: 600, align: 'center', at: 6.5 });
  } else {
    txt(X.legend, gx, gy + rowsN * pitch + 50, { px: 40, w: 300, at: 4.5, maxW: gw });
    txt('~300', MX, 640, { px: 150, w: 900, at: 6.5 }); txt(X.liveLab, MX, 770, { px: F.lab, w: 600, at: 6.5 });
  }
};

S.podium = () => {
  if (P) { txt(X.podHead, W / 2, 260, { px: F.head, w: 900, align: 'center', at: 0 }); txt(X.podSub, W / 2, 360, { px: F.sub, w: 300, align: 'center', at: 0 }); }
  else { txt(X.podHead, MX, 180, { px: F.head, w: 900, at: 0 }); txt(X.podSub, MX, 270, { px: F.sub, w: 300, at: 0 }); }
  const bw = P ? 270 : 230, gap = P ? 24 : 22, base = P ? 1120 : 930, hs = P ? [400, 290, 220] : [330, 240, 180];
  const mid = P ? W / 2 : MX + (3 * bw + 2 * gap) / 2, xs = [mid, mid - bw - gap, mid + bw + gap];   // Platz 1 Mitte, 2 links, 3 rechts
  const ats = [1.5, 1, .5], active = tNow < bt(3) ? -1 : tNow < bt(10) ? 0 : tNow < bt(13.5) ? 1 : 2;
  for (let k = 0; k < 3; k++) {
    const u = outCubic(prog(tNow, bt(ats[k]), bt(ats[k]) + .4)); if (u <= 0) continue;
    const a = active < 0 || active === k ? 1 : .4, h = hs[k] * u;
    withA(a, () => {
      g.save(); rr(xs[k] - bw / 2, base - h, bw, h + 18, 18); g.fillStyle = '#000'; g.fill(); g.restore();
      g.save(); g.beginPath(); g.rect(xs[k] - bw / 2, base - h, bw, h); g.clip();
      txt(String(k + 1), xs[k], base - hs[k] + (P ? 100 : 85) + (hs[k] - h), { px: P ? 120 : 100, w: 900, align: 'center', col: PAL.orange[1], at: ats[k] }); g.restore();
      countTxt('', X.podVals[k], '', xs[k], base - hs[k] - (P ? 64 : 56), { px: P ? 96 : 84, w: 900, align: 'center' }, ats[k], ats[k] + .9);
    });
    if (u >= 1) reg(xs[k] - bw / 2, base - hs[k], xs[k] + bw / 2, base, 'block');
  }
  // Titel einzeln, nacheinander (kein Text über Text): 1 ab Schlag 3, 2 ab 10, 3 ab 13
  const T = [[3, 9.6], [10, 13.1], [13.5, 99]];
  T.forEach(([a, b], k) => {
    const o = 1 - prog(tNow, bt(b), bt(b) + .25); if (o <= 0) return;
    withA(o, () => {
      if (P) { txt(X.place(k + 1), W / 2, 1270, { px: 48, w: 300, align: 'center', at: a }); txt(X.webinars[k], W / 2, 1380, { px: 64, w: 900, align: 'center', at: a, maxW: CW }); }
      else { txt(X.place(k + 1), 1130, 600, { px: 46, w: 300, at: a }); txt(X.webinars[k], 1130, 700, { px: 64, w: 900, at: a, maxW: 640 }); }
    });
  });
};

S.linkedin = () => {
  const cy = P ? 560 : 300;
  icon('linkedin-logo', W / 2, cy, P ? 150 : 120, 0);
  countTxt('>', 500000, '', W / 2, cy + (P ? 290 : 230), { px: P ? 210 : 200, w: 900, align: 'center' }, 0, 2);
  txt(X.liLab, W / 2, cy + (P ? 460 : 390), { px: F.lab, w: 600, align: 'center', at: 0 });
  txt(X.liSent, W / 2, cy + (P ? 600 : 510), { px: F.sent, w: 600, align: 'center', at: 2.5 });
};

S.posts = () => {
  const o = 1 - prog(tNow, bt(8.5), bt(8.5) + .3);
  withA(o, () => {
    if (P) txt(X.postsHead, MX, 330, { px: F.head - 8, w: 900, at: 0, maxW: CW }); else txt(X.postsHead, W / 2, 190, { px: F.head, w: 900, align: 'center', at: 0 });
    const cw = P ? CW : 1240, ch = P ? 230 : 160, cx0 = P ? MX : (W - cw) / 2, y0 = P ? 620 : 320, pitch = P ? 280 : 190;
    X.posts.forEach(([name, pre, val], i) => {
      const at = 1 + 1.5 * i, y = y0 + i * pitch, u = outBack(prog(tNow, bt(at), bt(at) + .4), 1.3); if (u <= 0) return;
      g.save(); g.globalAlpha *= clamp(u * 2); g.translate(cx0 + cw / 2, y + ch / 2); g.scale(lerp(.92, 1, clamp(u)), lerp(.92, 1, clamp(u))); g.translate(-cx0 - cw / 2, -y - ch / 2);
      rr(cx0, y, cw, ch, 26); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.45)'; g.stroke(); g.restore();
      if (u >= 1) reg(cx0, y, cx0 + cw, y + ch, 'card');
      const m = y + ch / 2;
      txt(String(i + 1), cx0 + 40, m, { px: P ? 110 : 96, w: 900, at });
      if (P) { txt(name, cx0 + 140, m - 42, { px: 50, w: 600, at, maxW: cw - 180 }); countTxt(pre, val, '', cx0 + 140, m + 52, { px: 72, w: 900 }, at, at + 1); }
      else { txt(name, cx0 + 140, m, { px: 52, w: 600, at }); countTxt(pre, val, '', cx0 + cw - 40, m, { px: 80, w: 900, align: 'right' }, at, at + 1); }
    });
  });
  const cy = P ? 820 : 400;
  icon('cake', W / 2, cy - (P ? 200 : 170), P ? 150 : 120, 9);
  txt(X.cake1, W / 2, cy, { px: P ? 108 : 110, w: 900, align: 'center', at: 9, maxW: CW });
  txt(X.cake2, W / 2, cy + (P ? 290 : 170), { px: 64, w: 300, align: 'center', at: 10.5 });
};

S.type = () => {
  if (P) {
    txt(X.typeLab, W / 2, 520, { px: 60, w: 300, align: 'center', at: 0 });
    const r = txt(X.typeName, W / 2, 700, { px: 140, w: 900, align: 'center', at: .5, maxW: CW });
    pills(X.tags, r.bottom + 170, [2.5, 3.5, 4.5, 5.5], 2);
  } else {
    txt(X.typeLab, W / 2, 260, { px: 56, w: 300, align: 'center', at: 0 });
    txt(X.typeName, W / 2, 440, { px: 150, w: 900, align: 'center', at: .5 });
    pills(X.tags, 700, [2.5, 3.5, 4.5, 5.5], 4);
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
  const u = outCubic(prog(tNow, bt(3), bt(3) + .4));
  if (u > 0) { g.save(); g.globalAlpha *= u; rr(cx0, cy0, cw, ch, 32); g.fillStyle = 'rgba(255,255,255,.07)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.28)'; g.stroke(); g.restore(); }
  X.card.forEach((parts, i) => {
    const at = 3.5 + i * .75, y = cy0 + 30 + rowH * (i + .5), px = P ? 46 : 46;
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
