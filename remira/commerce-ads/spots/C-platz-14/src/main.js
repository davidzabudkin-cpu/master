// Spot C „Platz 14“ (Kassenschlange, REMIRA POS Check-out mit Tap2Pay, REMIRA PAYMENT), Prototyp v1, 26.11.2026. 16,1 s, ohne Stimme.
import { g, W, H, FMT, BLUE, GREEN, RED, SOFT, begin, withA, text, textW, glass, chip, icon, line, ring, softGlow, endCard, mount } from './kit.js';
import { T } from './data.js';
import { S } from './texte.js';
import { prog, clamp, lerp, outCubic, inOutCubic, outBack } from './lib/ease.js';

// ---------- Layout je Format ----------
// queue(i): Platz i+1 (i = 0 vorn an der Kasse, i = 13 „Sie“). leave: Richtung, in die Abbrecher gehen. lost: Chip „Kauf abgebrochen“ relativ zum ersten Abbrecher.
// scatter: Zielpunkte, an denen sich die Wartenden nach dem Bezahlen im Laden verteilen (je Stufe).
const N = 14, LEAVERS = [11, 7, 4], STAGES = [[13, 12, 10, 9], [8, 6, 5, 3], [2, 1, 0]];
const LAYOUTS = {
  '9x16': {
    hookY: 300, hookPx: 104, solY: 300, solPx: 72, sol: 'sol',
    reg: [540, 612], regS: 116, ringR: 84,
    queue: i => [540 + Math.round(20 * Math.sin(i * 1.3)), 712 + Math.round(i * 68.5)], ico: 62,
    you: [96, 0], youPx: 40, leave: [-230, 0], lost: [250, 0], lostPx: 34,
    phone: [820, 1050], phoneWH: [250, 450], tapChip: [820, 1340], tapPx: 36,
    scatter: { 13: [700, 1600], 12: [880, 1600], 10: [760, 1460], 9: [940, 1460], 8: [190, 1270], 6: [330, 1170], 5: [180, 1060], 3: [340, 960], 2: [190, 850], 1: [330, 760], 0: [180, 660] }
  },
  '16x9': {
    hookY: 170, hookPx: 96, solY: 150, solPx: 68, sol: 'solWide',
    reg: [210, 700], regS: 116, ringR: 80,
    queue: i => [350 + Math.round(i * 104), 700 + Math.round(12 * Math.sin(i * 1.3))], ico: 74,
    you: [0, -90], youPx: 38, leave: [0, -200], lost: [0, 92], lostPx: 32,
    phone: [960, 450], phoneWH: [190, 340], tapChip: [1185, 450], tapPx: 32,
    scatter: { 13: [1720, 900], 12: [1560, 950], 10: [1400, 890], 9: [1240, 950], 8: [1360, 420], 6: [1560, 470], 5: [560, 470], 3: [380, 410], 2: [420, 920], 1: [600, 960], 0: [780, 900] }
  },
  '1x1': {
    hookY: 120, hookPx: 76, solY: 104, solPx: 54, sol: 'sol',
    reg: [104, 690], regS: 88, ringR: 58,
    queue: i => [205 + Math.round(i * 62), 690 + Math.round(8 * Math.sin(i * 1.3))], ico: 54,
    you: [0, -66], youPx: 30, leave: [0, -160], lost: [0, 70], lostPx: 28,
    phone: [540, 430], phoneWH: [150, 270], tapChip: [540, 610], tapPx: 28,
    scatter: { 13: [990, 880], 12: [860, 950], 10: [760, 830], 9: [640, 920], 8: [830, 420], 6: [960, 510], 5: [230, 420], 3: [380, 380], 2: [190, 880], 1: [330, 950], 0: [470, 860] }
  }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const oneLine = s => FMT === '9x16' ? s : s.replace('\n', ' ');
const DIM = .28;
const stageOf = i => STAGES.findIndex(s => s.includes(i));

// ---------- Personen ----------
function person(t, i) {
  const [qx, qy] = L.queue(i), s = L.ico;
  // Aufbau: von vorn nach hinten gestaffelt
  const [q0, q1] = T.queue, u = prog(t, q0 + (q1 - q0) * i / N, q0 + (q1 - q0) * i / N + .3);
  if (u <= 0) return;
  const isYou = i === N - 1, hi = isYou ? prog(t, T.you, T.you + .3) : 0;
  let x = qx, y = qy, a = isYou ? lerp(.7, 1, hi) : .7, col = hi > .5 ? '#fff' : SOFT;
  // Abbrecher: Ware ablegen (rote Tasche fällt), dann seitlich weggehen
  const li = LEAVERS.indexOf(i);
  if (li >= 0) {
    const tl = T.leave[li], bu = prog(t, tl, tl + .2), wu = inOutCubic(prog(t, tl + .15, tl + .45));
    if (bu > 0) {
      const bagA = (1 - (1 - DIM) * prog(t, T.dim, T.dim + .35)) * (1 - prog(t, T.ring[0], T.ring[1]));
      withA(bagA, () => icon('shopping-bag', qx + s * .15, Math.round(lerp(qy - s * .35, qy + s * .08, outCubic(bu))), s * .78, bu, RED));
    }
    x += L.leave[0] * wu; y += L.leave[1] * wu; a *= 1 - prog(t, tl + .2, tl + .45);
    if (a <= 0) return;
  }
  // Abdunkeln in der Wendung, wieder hell, sobald die eigene Stufe dran ist
  const st = stageOf(i);
  let d = 1 - (1 - DIM) * prog(t, T.dim, T.dim + .35);
  let mu = 0;
  if (st >= 0) {
    const ts = T.diss[st]; d = lerp(d, 1, prog(t, ts - .1, ts + .15)); mu = inOutCubic(prog(t, ts, ts + .45));
    if (mu > 0) { const [tx, ty] = L.scatter[i]; x = lerp(qx, tx, mu); y = lerp(qy, ty, mu) - Math.sin(mu * Math.PI) * s * .35; col = '#fff'; a = 1; }
  }
  withA(a * d, () => {
    if (isYou && hi > 0) softGlow(x, y, s * 1.1, '255,255,255', .18 * hi);
    const sz = s * (1 + .2 * mu); icon('user', x, y, sz, u, col);
    if (st >= 0) { const ts = T.diss[st]; icon('check', x + sz * .42, y - sz * .5, sz * .42, prog(t, ts + .4, ts + .65), GREEN, true); }
  });
}

// ---------- Smartphone → Kartenterminal ----------
function phone(t) {
  const [x, y] = L.phone, [w, h] = L.phoneWH, u = prog(t, T.phone, T.phone + .45);
  if (u <= 0) return;
  withA(clamp(u * 2), () => {
    const e = u >= 1 ? 1 : outBack(u, 1.4); g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    g.beginPath(); g.roundRect(Math.round(x - w / 2), Math.round(y - h / 2), w, h, Math.round(w * .14)); g.fillStyle = '#0B1522'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
    g.beginPath(); g.roundRect(Math.round(x - w * .12), Math.round(y - h / 2 + h * .03), Math.round(w * .24), Math.max(6, Math.round(h * .02)), 4); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill();
    const m = prog(t, T.term, T.term + .3), paid = prog(t, T.tap + .28, T.tap + .5), sy = y - h * .06;
    // vorher: Einkaufstasche (Ware), dann Terminal: kontaktlos-Symbol in Blau, nach dem Tippen grünes Häkchen
    withA(1 - m, () => icon('shopping-bag', x, sy, w * .46, 1, '#fff'));
    withA(m * (1 - paid), () => { softGlow(x, sy, w * .55, '65,182,230', .35); icon('contactless-payment', x, sy, w * .56, 1, BLUE); });
    if (paid > 0) {
      withA(paid, () => { softGlow(x, sy, w * .55, '97,189,71', .3); icon('check', x, sy, w * .44, paid, GREEN, true); });
      text(S.paid, x, y + h * .3, Math.round(w * .13), t, T.tap + .3, { st: 0, col: GREEN });
    }
    g.restore();
  });
  // Chip „Tap2Pay“ mit dem Wechsel zum Terminal
  chip(S.tap, L.tapChip[0], L.tapChip[1], L.tapPx, prog(t, T.term + .1, T.term + .45), { fill: BLUE });
  // Karte (ohne Logo) tippt ans Smartphone, Welle bei Kontakt
  const cu = prog(t, T.tap, T.tap + .28), ca = 1 - prog(t, T.tap + .6, T.tap + .85);
  if (cu > 0 && ca > 0) {
    const cx = lerp(x + w * 1.05, x + w * .32, outCubic(cu)), cy = lerp(y + h * .25, y - h * .02, outCubic(cu));
    withA(ca, () => { g.save(); g.translate(Math.round(cx), Math.round(cy)); g.rotate(lerp(.35, -.15, outCubic(cu))); g.translate(-Math.round(cx), -Math.round(cy)); icon('credit-card', cx, cy, w * .62, 1, '#fff'); g.restore(); });
    const r = prog(t, T.tap + .25, T.tap + .7);
    if (r > 0 && r < 1) { g.save(); g.globalAlpha *= (1 - r) * .8; g.strokeStyle = BLUE; g.lineWidth = 3; g.beginPath(); g.arc(x, y - h * .06, w * .3 + w * .4 * outCubic(r), 0, 7); g.stroke(); g.restore(); }
  }
}

// ---------- Bild ----------
function draw(t) {
  begin();
  const sceneA = 1 - prog(t, T.solOut, T.solOut + .4);
  // Hook-Satz → Problem-Satz → Zitat (je einzeln, Satz steht still)
  text(oneLine(S.hook), W / 2, L.hookY, L.hookPx, t, T.hook, { w: 800, tOut: T.hookOut, st: .09, acc: RED });
  text(oneLine(S.agit), W / 2, L.hookY, L.hookPx * (FMT === '9x16' ? .9 : FMT === '1x1' ? .84 : 1), t, T.agit, { w: 800, tOut: T.agitOut, st: .06, acc: RED });
  text(S[L.sol], W / 2, L.solY, L.solPx, t, T.sol, { w: 800, tOut: T.solOut, st: .05, acc: BLUE, lh: L.solPx * 1.16 });

  withA(sceneA, () => {
    // Kasse: steht vorn an der Schlange, blendet in der Wendung aus (der Ring übernimmt ihren Platz)
    const ru = prog(t, T.reg, T.reg + .4), ro = 1 - prog(t, T.dim, T.dim + .3);
    if (ro > 0) withA(ro, () => icon('cash-register', L.reg[0], L.reg[1], L.regS, ru, '#fff'));
    for (let i = 0; i < N; i++) person(t, i);
    // Chip „14“ neben „Sie“
    const [yx, yy] = L.queue(N - 1);
    withA(1 - prog(t, T.hookOut, T.hookOut + .3), () => chip(S.you, yx + L.you[0], yy + L.you[1], L.youPx, prog(t, T.you, T.you + .35), { fill: RED }));
    // Chip „Kauf abgebrochen“ am ersten Abbrecher
    const [lx, ly] = L.queue(LEAVERS[0]);
    withA(1 - prog(t, T.agitOut - .3, T.agitOut), () => chip(S.lost, lx + L.lost[0], ly + L.lost[1], L.lostPx, prog(t, T.leave[0] + .1, T.leave[0] + .45), { fill: RED }));
    // Linie vom Ring zum Smartphone, dann Smartphone → Terminal
    const lu = prog(t, T.phone + .1, T.phone + .4);
    if (lu > 0) {
      const [rx, ry] = L.reg, [px, py] = L.phone, [pw, ph] = L.phoneWH;
      // Ziel: nächster Punkt am Smartphone-Rand (links bzw. oben), Start: Ringrand + 12 px
      const tx = FMT === '9x16' ? px - pw / 2 - 14 : px - pw / 2 - 14, ty = FMT === '9x16' ? py - ph / 2 + 40 : py;
      const dx = tx - rx, dy = ty - ry, dd = Math.hypot(dx, dy), sx = rx + dx / dd * (L.ringR + 12), sy = ry + dy / dd * (L.ringR + 12);
      line(sx, sy, tx, ty, lu, BLUE, 5);
    }
    phone(t);
  });
  // Ring außerhalb der Szenen-Blende: landet auf der Kasse und bleibt, bis er in der Endkarte ins Logo fährt
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(L.reg[0], lerp(L.reg[1] - H * .3, L.reg[1], ru), L.ringR * (1 + .15 * (1 - ru)), { intro: prog(t, r0, r0 + .4), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  if (t >= T.end) endCard(t, T.end, S, { x: L.reg[0], y: L.reg[1], r: L.ringR });
}
mount(draw);
