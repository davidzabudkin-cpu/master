// Spot E „Freitag, 17:55“ (Preisänderung, Warenwirtschaft + REMIRA POS), Prototyp v1, 26.11.2026. 17,6 s, ohne Stimme.
// Bild: 12 Filial-Kacheln als Raster 4 × 4 ohne Mitte; die Mitte ist die Bühne (Etikett → Kasse → Ring = Zentrale).
import { g, W, H, FMT, BLUE, GREEN, RED, SOFT, begin, withA, text, textW, glass, chip, icon, iconPath, ring, softGlow, endCard, mount, font } from './kit.js';
import { T } from './data.js';
import { S } from './texte.js';
import { prog, clamp, lerp, outCubic, outBack } from './lib/ease.js';

// ---------- Layout je Format ----------
// col = Textspalte (Mitte x, max. Breite), clock = Digitaluhr, grid = Kachel-Raster (Mitte, Kachelgröße, Abstand)
const LAYOUTS = {
  '9x16': { col: [540, 940], clock: [540, 330], clockWH: [480, 200], dayPx: 34, timePx: 128, textY: 560, textPx: 84, grid: [540, 1237, 180, 18] },
  '16x9': { col: [520, 820], clock: [520, 350], clockWH: [440, 190], dayPx: 32, timePx: 120, textY: 560, textPx: 72, grid: [1380, 540, 190, 20] },
  '1x1': { col: [228, 390], clock: [228, 360], clockWH: [330, 150], dayPx: 26, timePx: 92, textY: 520, textPx: 54, grid: [742, 540, 136, 14] }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const [GX, GY, TILE, GAP] = L.grid, STEP = TILE + GAP, HOLE = 2 * TILE + GAP;
const DIM = .28;
const dimAt = t => 1 - (1 - DIM) * (prog(t, T.dim, T.dim + .35) - prog(t, T.undim, T.undim + .4));

// ---------- Text einpassen ----------
// 9:16 und 16:9: Umbrüche aus texte.js (nur verkleinern); 1:1: zusätzlich auf die Spaltenbreite umbrechen. Akzente (*…*) über Zeilen hinweg erhalten.
function fit(str, px, maxW = L.col[1]) {
  const wrap = p => {
    const out = [];
    for (const line of str.split('\n')) {
      if (FMT !== '1x1') { out.push(line); continue; }
      let cur = '';
      for (const wd of line.split(' ')) { const tryL = cur ? cur + ' ' + wd : wd; if (cur && textW(tryL, p) > maxW) { out.push(cur); cur = wd; } else cur = tryL; }
      out.push(cur);
    }
    // offener Akzent am Zeilenende → schließen und in der nächsten Zeile wieder öffnen
    for (let i = 0; i < out.length - 1; i++) if ((out[i].split('*').length - 1) % 2) { out[i] += '*'; out[i + 1] = '*' + out[i + 1]; }
    return out;
  };
  let p = px, lines = wrap(p);
  while (Math.max(...lines.map(l => textW(l, p))) > maxW && p > 20) { p -= 2; lines = wrap(p); }
  return { s: lines.join('\n'), px: p, n: lines.length };
}
// Hook: drei Zeilen mit gemeinsamer Größe, jede erscheint einzeln
const HOOK = (() => { const ls = [S.hook1, S.hook2, S.hook3]; let p = L.textPx; while (Math.max(...ls.map(l => textW(l, p))) > L.col[1]) p -= 2; return { ls, px: p }; })();
const AGIT = fit(S.agit, L.textPx), SOL = fit(S.sol, L.textPx);

// ---------- Kacheln ----------
// Uhrzeigersinn ab oben links (Zeile, Spalte); die 2 × 2 in der Mitte bleiben frei
const CW = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0]];
const POS = CW.map(([r, c]) => [GX + (c - 1.5) * STEP, GY + (r - 1.5) * STEP]);
const APPEAR = CW.map(([r, c]) => [0, 1, 2, 3, 4, 7, 11, 10, 9, 8, 6, 5][CW.findIndex(([rr, cc]) => rr === r && cc === c)]); // Lesereihenfolge (zeilenweise)
const PHONE = [5, 0, 9, 2, 7, 11, 3, 10, 1, 6, 4, 8];   // Telefone klingeln ungeordnet
const at = (span, k) => span[0] + k * (span[1] - span[0]) / 12;

function badge(x, y, r, u, fill, draw) {
  if (u <= 0) return; const e = u >= 1 ? 1 : outBack(clamp(u), 1.6);
  g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(e, e); g.globalAlpha *= clamp(u * 2);
  g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = fill; g.fill(); draw(); g.restore();
}
function tile(i, t) {
  const [x, y] = POS[i], ta = at(T.tiles, APPEAR[i]), u = prog(t, ta, ta + .3);
  if (u <= 0) return;
  const tw = at(T.wave, i), blue = prog(t, tw, tw + .25), tp = at(T.phones, PHONE.indexOf(i)), ph = prog(t, tp, tp + .25);
  const e = u >= 1 ? 1 + .07 * Math.sin(Math.PI * blue) : outBack(u, 1.5);
  withA(clamp(u * 2), () => {
    g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    glass(x, y, TILE, TILE, TILE * .14, 1);
    if (blue > 0) {
      g.save(); g.beginPath(); g.roundRect(Math.round(x - TILE / 2), Math.round(y - TILE / 2), TILE, TILE, TILE * .14);
      g.fillStyle = `rgba(65,182,230,${.22 * blue})`; g.fill(); g.globalAlpha *= blue; g.lineWidth = 3; g.strokeStyle = BLUE; g.stroke(); g.restore();
    }
    icon('storefront', x, y - TILE * .1, TILE * .42, 1, '#fff');
    if (blue > 0) text(S.priceNew, x, y + TILE * .28, Math.round(TILE * .15), t, tw, { st: 0, col: '#fff' });
    g.restore();
  });
  // Plaketten oben rechts: Telefon (rot, Problem) → Häkchen (grün, Lösung)
  const bx = x + TILE * .36, by = y - TILE * .36, br = TILE * .13;   // Plakette in der Ecke, berührt das Ladensymbol nicht
  withA(1 - blue, () => {
    badge(bx, by, br, ph, RED, () => iconPath(ICON_PHONE, 0, 0, br * 1.25, '#fff'));
    const rr = prog(t, tp, tp + .5);
    if (rr > 0 && rr < 1) { g.save(); g.globalAlpha *= (1 - rr) * .8; g.strokeStyle = RED; g.lineWidth = 3; g.beginPath(); g.arc(bx, by, br * (1 + .9 * outCubic(rr)), 0, 7); g.stroke(); g.restore(); }
  });
  badge(bx, by, br, blue, GREEN, () => icon('check', 0, 0, br * 1.15, 1, '#fff', true));
}
let ICON_PHONE = null;
{ const { phosphorPath } = await import('./phosphor-icons.js'); ICON_PHONE = phosphorPath('phone-call'); }

// ---------- Bühne in der Mitte ----------
const TAG = { x: GX + HOLE * .03, y: GY - HOLE * .08, w: HOLE * .74, h: HOLE * .38 };
function tagShape(x, y, w, h) {
  const n = h * .38; g.beginPath();
  g.moveTo(x - w / 2 + n, y - h / 2); g.lineTo(x + w / 2 - 10, y - h / 2); g.quadraticCurveTo(x + w / 2, y - h / 2, x + w / 2, y - h / 2 + 10);
  g.lineTo(x + w / 2, y + h / 2 - 10); g.quadraticCurveTo(x + w / 2, y + h / 2, x + w / 2 - 10, y + h / 2); g.lineTo(x - w / 2 + n, y + h / 2); g.lineTo(x - w / 2, y); g.closePath();
}
function priceTag(x, y, a) {
  if (a <= 0) return; const { w, h } = TAG;
  g.save(); g.globalAlpha *= a; tagShape(x, y, w, h); g.fillStyle = '#16263A'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  g.beginPath(); g.arc(x - w / 2 + h * .36, y, h * .075, 0, 7); g.stroke(); g.restore();
}
function stage(t) {
  const { x, y, w, h } = TAG, px = Math.round(h * .3);
  // Etikett: erscheint → Rotstift-Kreis → neuer Preis per Hand → Stapel „× 12“; blendet vor der Kasse aus
  const u = prog(t, T.tag, T.tag + .35), out = 1 - prog(t, T.till - .3, T.till - .05);
  const focus = 1 - (1 - DIM) * prog(t, T.phones[0] - .15, T.phones[0] + .1);
  withA(out * focus, () => {
    const su = prog(t, T.stack, T.stack + .3), d = HOLE * .035;
    for (const k of [2, 1]) withA(su * (k === 2 ? .55 : .8), () => priceTag(x - d * k, y - d * k, 1));
    const e = u >= 1 ? 1 : outBack(u, 1.4);
    g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    priceTag(x, y, clamp(u * 2));
    const ox = x + h * .16;
    if (u > 0) text(S.priceOld, ox, y, px, t, T.tag, { st: 0 });
    g.restore();
    // Rotstift-Kreis um den alten Preis (einmal gezeichnet, steht dann still)
    const pe = prog(t, ...T.pen);
    if (pe > 0) {
      const rx = textW(S.priceOld, px) / 2 + h * .14, ry = h * .36, a0 = -2.2, a1 = a0 + Math.PI * 2.12 * outCubic(pe);
      g.save(); g.strokeStyle = RED; g.lineWidth = Math.max(4, HOLE * .014); g.lineCap = 'round'; g.beginPath();
      for (let a = a0; a <= a1; a += .04) { const k = 1 + .045 * Math.sin(3 * a + .7); const xx = ox + Math.cos(a) * rx * k, yy = y + Math.sin(a) * ry * k - .5 * (a - a0); a === a0 ? g.moveTo(xx, yy) : g.lineTo(xx, yy); }
      g.stroke(); g.restore();
    }
    // neuer Preis per Hand (rot, leicht schräg) unter dem Etikett
    const nu = prog(t, T.penNew, T.penNew + .25);
    if (nu > 0) { g.save(); g.translate(Math.round(x + w * .1), Math.round(y + h / 2 + px * .95)); g.rotate(-.07); text(S.penNew, 0, 0, Math.round(px * 1.05), t, T.penNew, { st: 0, col: RED, w: 800 }); g.restore(); }
    // Stapel: Chip „× 12“ oben rechts
    chip('× 12', x + w * .4, y - h / 2 - d * 2 - Math.max(22, HOLE * .068) * .55, Math.max(22, Math.round(HOLE * .068)), su, { fill: RED });
  });
  // Kasse: zeigt den alten Preis → wird rot (Fehler); blendet aus, wenn der Ring kommt
  const ku = prog(t, T.till, T.till + .35), kout = 1 - prog(t, T.ring[0], T.ring[0] + .3);
  if (ku > 0 && kout > 0) withA(kout * clamp(ku * 2), () => {
    const cw = HOLE * .64, ch = HOLE * .62, cy = GY, e = ku >= 1 ? 1 : outBack(ku, 1.4), err = prog(t, T.tillErr, T.tillErr + .2);
    g.save(); g.translate(GX, cy); g.scale(e, e); g.translate(-GX, -cy);
    glass(GX, cy, cw, ch, 22, 1);
    icon('cash-register', GX, cy - ch * .17, ch * .4, 1, '#fff');
    const dw = cw * .8, dh = ch * .28, dy = cy + ch * .23;
    g.beginPath(); g.roundRect(Math.round(GX - dw / 2), Math.round(dy - dh / 2), Math.round(dw), Math.round(dh), 10); g.fillStyle = '#0B1522'; g.fill();
    g.lineWidth = 3; g.strokeStyle = err > 0 ? `rgba(245,61,71,${err})` : 'rgba(255,255,255,.3)'; g.stroke();
    const ppx = Math.min(Math.round(ch * .16), Math.floor(Math.round(ch * .16) * dw * .82 / textW(S.priceOld, Math.round(ch * .16))));
    withA(1 - err, () => text(S.priceOld, GX, dy, ppx, t, T.till, { st: 0 }));
    withA(err, () => text(S.priceOld, GX, dy, ppx, t, T.till, { st: 0, col: RED }));
    g.restore();
    const br = HOLE * .065;
    badge(GX + cw / 2 - br * .3, cy - ch / 2 + br * .3, br, err, RED, () => iconPath(ICON_WARN, 0, 0, br * 1.4, '#fff'));
  });
}
let ICON_WARN = null;
{ const { phosphorPath } = await import('./phosphor-icons.js'); ICON_WARN = phosphorPath('warning-circle'); }

// ---------- Ring (Zentrale) + Preis-Chip ----------
const RING = { x: GX, y: GY - HOLE * .1, r: Math.round(HOLE * .2) };
function priceChip(t) {
  const y = GY + HOLE * .3, px = Math.max(24, Math.round(HOLE * .085));
  const u = prog(t, T.price, T.price + .3), sp = prog(t, T.change, T.change + .15), sw = prog(t, T.change + .15, T.change + .4);
  withA(1 - sw, () => {
    const w = chip(S.priceOld, GX, y, px, u, { fill: 'rgba(255,255,255,.16)' });
    if (sp > 0 && w) { g.save(); g.strokeStyle = RED; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(GX - w * .36, y); g.lineTo(GX - w * .36 + w * .72 * sp, y); g.stroke(); g.restore(); }
  });
  chip(S.priceNew, GX, y, px, sw, { fill: BLUE });
  // kurzer Lichtimpuls am Ring bei der Änderung
  const f = prog(t, T.change + .15, T.change + .6); if (f > 0 && f < 1) softGlow(RING.x, RING.y, RING.r * 2.6, '65,182,230', .5 * (1 - f));
}

// ---------- Uhr ----------
function clock(t) {
  const [x, y] = L.clock, [w, h] = L.clockWH, u = prog(t, T.clock, T.clock + .4);
  if (u <= 0) return; const e = u >= 1 ? 1 : outBack(u, 1.4);
  withA(clamp(u * 2), () => {
    g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    glass(x, y, w, h, 26, 1);
    text(S.day, x, y - h * .29, L.dayPx, t, T.clock, { st: 0, col: SOFT, w: 700, ls: Math.round(L.dayPx * .18) });
    text(S.time, x, y + h * .1, L.timePx, t, T.clock, { st: 0, w: 800 });
    g.restore();
  });
}

// ---------- Bild ----------
function draw(t) {
  begin();
  const dim = dimAt(t), sceneA = 1 - prog(t, T.solOut, T.solOut + .4), [cx] = L.col, lh = p => Math.round(p * 1.14);
  // Texte (je einzeln, stehen still)
  withA(sceneA, () => {
    const hp = HOOK.px;
    text(HOOK.ls[0], cx, L.textY, hp, t, T.hook1, { w: 800, tOut: T.hookOut, st: .09 });
    text(HOOK.ls[1], cx, L.textY + lh(hp), hp, t, T.hook2, { w: 800, tOut: T.hookOut, st: .09 });
    text(HOOK.ls[2], cx, L.textY + 2 * lh(hp), hp, t, T.hook3, { w: 800, tOut: T.hookOut, st: .09, acc: RED });
    text(AGIT.s, cx, L.textY, AGIT.px, t, T.agit, { w: 800, tOut: T.agitOut, st: .06, acc: RED });
    text(SOL.s, cx, L.textY, SOL.px, t, T.sol, { w: 800, tOut: T.solOut, st: .06, acc: BLUE });
    withA(dim, () => {
      clock(t);
      for (let i = 0; i < 12; i++) tile(i, t);
      stage(t);
    });
    if (t >= T.undim) priceChip(t);
  });
  // Ring fliegt von oben in die Mitte (Zentrale) und bleibt, bis er in der Endkarte ins Logo fährt
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(RING.x, lerp(RING.y - H * .35, RING.y, ru), RING.r * (1 + .15 * (1 - ru)), { intro: prog(t, r0, r0 + .5), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  if (t >= T.end) endCard(t, T.end, S, RING);
}
mount(draw);
