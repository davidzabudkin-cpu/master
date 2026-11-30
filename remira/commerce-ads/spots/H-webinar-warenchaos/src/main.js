// Spot H „Webinar · Vom Warenchaos zur Klarheit“ (Warenwirtschaft + POS), Prototyp v1, 26.11.2026. Ohne Stimme.
// Baukasten: Titel, Termin, Unterzeile, CTA nur in texte.js; Titel, Infokarte und Umbrüche richten sich nach gemessenen Textbreiten.
// Langfassung 15,3 s, Kurzfassung 6,0 s über ?cut=6 (data.js).
import { g, W, H, FMT, BLUE, RED, ORANGE, SOFT, begin, withA, text, textW, glass, icon, ring, softGlow, endCard, endRing, mount } from './kit.js';
import { T, CUT, N_BOX } from './data.js';
import { S } from './texte.js';
import { prog, clamp, lerp, outCubic, inOutCubic, outBack } from './lib/ease.js';

// ---------- Layout je Format ----------
// grid = Mitte des Rasters, s = Kartonbreite, gap = Abstände, chaos = Mitte und Streuung des Haufens, ring = Landepunkt,
// card = Mitte der Infokarte + Höchstbreite, title = Titelzeile oben (y, Startgröße, Höchstbreite, Höchstzeilen)
const LAYOUTS = {
  '9x16': { hookY: 330, hookPx: 130, title: { y: 290, px: 100, maxW: 940, lines: 3 }, grid: [540, 925], s: 230, gap: [36, 30], chaos: [540, 920, 1], ring: [540, 585], ringR: 86,
    card: { y: 1400, maxW: 960, metaPx: 52, subPx: 62, pad: [52, 44] } },
  '16x9': { hookY: 160, hookPx: 120, title: { y: 150, px: 88, maxW: 1700, lines: 2 }, grid: [520, 665], s: 220, gap: [30, 26], chaos: [960, 600, 1.3], ring: [520, 355], ringR: 80,
    card: { x: 1420, y: 640, maxW: 760, metaPx: 48, subPx: 60, pad: [48, 44] } },
  '1x1': { hookY: 140, hookPx: 120, title: { y: 112, px: 68, maxW: 980, lines: 2 }, grid: [540, 500], s: 150, gap: [24, 20], chaos: [540, 570, 1.2], ring: [540, 290], ringR: 54,
    card: { y: 815, maxW: 960, metaPx: 42, subPx: 50, pad: [44, 34] } }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const BH = .8;                       // Kartonhöhe / -breite
const ICONS = ['t-shirt', 'sneaker', 'handbag', 'hoodie', 'watch', 'baseball-cap'];
// Haufen: Versatz in Kartonbreiten (x, y) und Drehung (rad); Reihenfolge = Sortier-Reihenfolge
const CHAOS = [[-.95, .55, -.38], [.92, .72, .26], [.05, .02, .62], [-1.05, -.4, -.16], [1.0, -.45, -.52], [.12, 1.12, .14]];

// ---------- Text-Baukasten: Umbruch nach gemessener Breite, Akzent *…* bleibt über Zeilen erhalten ----------
function balanced(words, ws, sp, n) {       // Wörter in n Zeilen, kleinste größte Zeilenbreite (alle Trennstellen probieren)
  let best = null;
  const rec = (i, k, acc) => {
    if (k === 1) { const line = [i, words.length]; const all = [...acc, line]; const m = Math.max(...all.map(([a, b]) => ws.slice(a, b).reduce((x, y) => x + y, 0) + sp * (b - a - 1))); if (!best || m < best.m) best = { m, all }; return; }
    for (let j = i + 1; j <= words.length - k + 1; j++) rec(j, k - 1, [...acc, [i, j]]);
  };
  if (n <= words.length) rec(0, n, []);
  return best;
}
export function fitLines(str, px, maxW, maxLines, w = 800) {
  for (let p = px; p >= 20; p -= 2) {
    const words = str.split(' '), ws = words.map(x => textW(x, p, w)), sp = textW(' ', p, w);
    for (let n = 1; n <= Math.min(maxLines, words.length); n++) {
      const b = balanced(words, ws, sp, n); if (!b || b.m > maxW) continue;
      // Akzent über Zeilengrenzen schließen und neu öffnen
      let acc = false; const lines = b.all.map(([a, e]) => {
        const open = acc; const seg = words.slice(a, e).join(' '); acc = (seg.split('*').length - 1) % 2 ? !acc : acc;
        return (open ? '*' : '') + seg + (acc ? '*' : '');
      });
      return { px: p, lines, w: b.m, lh: Math.round(p * 1.14) };
    }
  }
  return { px: 20, lines: [str], w: textW(str, 20, w), lh: 23 };
}
// Termin-Zeile: Punkte mit „ · “. Erst einzeilig (Schrift bis 85 % verkleinern), sonst zwei ausgeglichene Zeilen, Umbruch nur zwischen Punkten
function metaLines(items, px, maxW) {
  const sep = textW(' · ', px), ws = items.map(it => textW(it, px));
  for (let n = 1; n <= items.length; n++) {
    const b = balanced(items, ws, sep, n); if (!b || b.m > maxW) continue;
    return { lines: b.all.map(([a, e]) => items.slice(a, e)), wid: b.all.map(([a, e]) => ws.slice(a, e).reduce((x, y) => x + y, 0) + sep * (e - a - 1)), sep };
  }
  return { lines: items.map(i => [i]), wid: ws, sep };
}
function cardLayout() {
  const C = L.card, inner = C.maxW - 2 * C.pad[0];
  let mp = C.metaPx, m; for (; mp >= C.metaPx * .85; mp -= 1) { m = metaLines(S.meta, mp, inner); if (m.lines.length === 1) break; }
  if (m.lines.length > 1) { mp = C.metaPx; m = metaLines(S.meta, mp, inner); }
  const sub = fitLines(S.sub, C.subPx, inner, 2, 600), mlh = Math.round(mp * 1.3), gap = Math.round(mp * .55);
  const cw = Math.max(...m.wid, sub.w) + 2 * C.pad[0], ch = 2 * C.pad[1] + m.lines.length * mlh + gap + sub.lines.length * sub.lh;
  return { x: C.x ?? W / 2, y: C.y, w: Math.round(cw), h: Math.round(ch), mp, m, mlh, gap, sub };
}
const CARD = cardLayout();
const TITLE = fitLines(S.title, L.title.px, L.title.maxW, L.title.lines);

// ---------- Karton (Vektor) ----------
function box(x, y, s, rot, a, iconName, lit = 0) {
  if (a <= 0) return;
  const w = s, h = s * BH, lid = h * .24;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot);
  g.beginPath(); g.roundRect(-w / 2, -h / 2 + lid * .5, w, h - lid * .5, s * .045); g.fillStyle = '#16263A'; g.fill();
  g.lineWidth = Math.max(2, s * .014); g.strokeStyle = lit > 0 ? `rgba(${Math.round(lerp(255, 65, lit))},${Math.round(lerp(255, 182, lit))},${Math.round(lerp(255, 230, lit))},${lerp(.75, 1, lit)})` : 'rgba(255,255,255,.75)'; g.stroke();
  g.beginPath(); g.roundRect(-w / 2 - s * .035, -h / 2, w + s * .07, lid, s * .035); g.fillStyle = ORANGE; g.fill();
  g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-s * .06, -h / 2, s * .12, lid);      // Klebeband
  g.restore();
  // Icon dreht mit (eigene Transformation, damit kit.icon unverändert bleibt)
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); icon(iconName, 0, lid * .32, s * .38, 1, '#fff'); g.restore();
}
const cell = k => { const c = k % 3, r = Math.floor(k / 3), s = L.s, h = s * BH; return [Math.round(L.grid[0] + (c - 1) * (s + L.gap[0])), Math.round(L.grid[1] + (r - .5) * (h + L.gap[1]))]; };
const pile = k => { const [ox, oy, rot] = CHAOS[k], f = L.chaos[2]; return [L.chaos[0] + ox * L.s * f, L.chaos[1] + oy * L.s * f, rot]; };
// Fallkurve: beschleunigt, dann ein kleiner Nachfedern
const fallE = u => u < .72 ? (u / .72) ** 2 : 1 - .07 * Math.sin(Math.PI * (u - .72) / .28);

function boxes(t, a) {
  const [f0, fd, fdur] = T.fall, lit = T.lit ? prog(t, T.lit, T.lit + .35) : 0, list = [];
  for (let k = 0; k < N_BOX; k++) {
    const [px, py, pr] = pile(k), [gx, gy] = cell(k), [s0, s1] = T.sort[k];
    const fu = prog(t, f0 + k * fd, f0 + k * fd + fdur), su = inOutCubic(prog(t, s0, s1));
    if (fu <= 0) continue;
    let x = px, y = lerp(py - H * .75, py, fallE(fu)), r = lerp(pr + .9 * (k % 2 ? 1 : -1), pr, outCubic(fu));
    if (su > 0) { x = lerp(px, gx, su); y = lerp(py, gy, su) - L.s * .22 * Math.sin(Math.PI * su); r = lerp(pr, 0, su); }
    if (su >= 1) { x = gx; y = gy; r = 0; }
    list.push({ k, x, y, r, z: su >= 1 ? 1 : su > 0 ? 2 : 0 });
  }
  list.sort((p, q) => p.z - q.z || p.k - q.k);
  for (const b of list) box(b.z === 1 ? Math.round(b.x) : b.x, b.z === 1 ? Math.round(b.y) : b.y, L.s, b.r, a, ICONS[b.k], b.z === 1 ? lit : 0);
}

// ---------- Infokarte ----------
function card(t, a) {
  if (!T.card || t < T.card) return;
  const C = CARD, u = prog(t, T.card, T.card + .3), e = u >= 1 ? 1 : outBack(u, 1.4);
  withA(a, () => {
    g.save(); g.translate(C.x, C.y); g.scale(e, e); g.translate(-C.x, -C.y); glass(C.x, C.y, C.w, C.h, 28, clamp(u * 2), 'rgba(65,182,230,.45)', 2); g.restore();
    const top = Math.round(C.y - C.h / 2 + L.card.pad[1]);
    let idx = 0;
    C.m.lines.forEach((items, li) => {
      let x = Math.round(C.x - C.m.wid[li] / 2); const y = top + Math.round(C.mlh / 2) + li * C.mlh;
      items.forEach((it, i) => {
        if (i) { text('·', x + C.m.sep / 2, y, C.mp, t, T.meta + idx * .1, { col: SOFT, st: 0 }); x += C.m.sep; }
        const first = li === 0 && i === 0;   // erster Punkt („Webinar“) in Blau
        text(it, x, y, C.mp, t, T.meta + idx * .1, { align: 'left', col: first ? BLUE : '#fff', st: 0 });
        x += textW(it, C.mp); idx++;
      });
    });
    const sy = top + C.m.lines.length * C.mlh + C.gap + Math.round(C.sub.lh / 2);
    text(C.sub.lines.join('\n'), C.x, sy, C.sub.px, t, T.sub, { w: 600, col: SOFT, lh: C.sub.lh, st: .05 });
  });
}

// ---------- Bild ----------
function draw(t) {
  begin();
  const fadeOut = CUT ? prog(t, T.end, T.end + .35) : prog(t, T.sceneOut, T.sceneOut + .4), sceneA = 1 - fadeOut;
  text(S.hook, W / 2, L.hookY, L.hookPx, t, T.hook, { w: 800, tOut: T.hookOut, acc: RED, st: .09 });
  withA(sceneA, () => {
    if (T.title) text(TITLE.lines.join('\n'), W / 2, L.title.y, TITLE.px, t, T.title, { w: 800, lh: TITLE.lh, st: .06, acc: BLUE });
    // Raster tritt zurück, sobald die Infokarte dran ist
    const dimB = T.card ? 1 - .55 * prog(t, T.card, T.card + .35) : 1;
    if (T.lit) softGlow(L.grid[0], L.grid[1], L.s * 2.4, '65,182,230', .16 * prog(t, T.lit, T.lit + .4) * dimB);
    boxes(t, dimB);
    card(t, 1);
  });
  // Ring (Langfassung): fliegt nach dem Sortieren ein, landet über dem Raster, bleibt bis zur Endkarte
  if (!CUT && t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(L.ring[0], lerp(L.ring[1] - H * .35, L.ring[1], ru), L.ringR * (1 + .15 * (1 - ru)), { intro: prog(t, r0, r0 + .4), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  if (t >= T.end) {
    if (CUT) { const e = endRing(); endCard(t, T.end, { ...S, claim: S.cutClaim }, { x: W / 2, y: -e.r * 3, r: e.r * 2.2 }); }
    else endCard(t, T.end, S, { x: L.ring[0], y: L.ring[1], r: L.ringR });
  }
}
mount(draw);
