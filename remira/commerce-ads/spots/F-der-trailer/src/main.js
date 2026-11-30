// Spot F „Der Trailer“ (Click & Collect; OMS + Store App), Motion-Fassung v1, 26.11.2026. 25,6 s, ohne Stimme.
// Kinotrailer-Parodie: schwarze Tafeln, je eine mit Lesezeit, danach genau ein Bild-Ereignis. 16:9 mit Letterbox-Balken.
import { g, W, H, FMT, BLUE, RED, SOFT, begin, withA, text, textW, chip, icon, softGlow, ring, endCard, mount } from './kit.js';
import { T, BEAT } from './data.js';
import { S } from './texte.js';
import { prog, clamp, lerp, outCubic, inOutCubic, outBack } from './lib/ease.js';

// ---------- Layout je Format ----------
const LAYOUTS = {
  '9x16': {
    px: 116, margin: 90, t1Y: 800, person: [540, 1300], personS: 300, t2Y: 880, flowY: 1200, flowX: [300, 540, 780], flowS: 190,
    t3Y: 360, rows: [740, 1030, 1320], cols: [210, 430, 650, 870], boxS: 170, empty: [1, 2], src: [540, 2080], spotR: 150,
    t4Y: 800, customer: [380, 1290], custS: 270, clock: [730, 1290], clockR: 125,
    ring: [540, 440], ringR: 92, tablet: [540, 930], tabletWH: [820, 500],
    handY: 1420, handX: [250, 830], handS: 230, pkgS: 110, chipY: 1600, chipPx: 40, t5Y: 960
  },
  '16x9': {
    px: 104, margin: 180, t1Y: 420, person: [960, 715], personS: 230, t2Y: 440, flowY: 720, flowX: [760, 960, 1160], flowS: 170,
    t3Y: 245, rows: [440, 625, 810], cols: [385, 615, 845, 1075, 1305, 1535], boxS: 135, empty: [1, 3], src: [960, 1180], spotR: 125,
    t4Y: 420, customer: [820, 715], custS: 230, clock: [1100, 715], clockR: 105,
    ring: [960, 255], ringR: 72, tablet: [700, 610], tabletWH: [760, 420],
    handY: 585, handX: [1260, 1680], handS: 220, pkgS: 100, chipY: 790, chipPx: 36, t5Y: 600
  },
  '1x1': {
    px: 92, margin: 80, t1Y: 380, person: [540, 775], personS: 240, t2Y: 420, flowY: 740, flowX: [340, 540, 740], flowS: 170,
    t3Y: 175, rows: [450, 660, 870], cols: [195, 425, 655, 885], boxS: 140, empty: [1, 2], src: [540, 1200], spotR: 125,
    t4Y: 380, customer: [400, 770], custS: 230, clock: [690, 770], clockR: 105,
    ring: [540, 168], ringR: 62, tablet: [540, 475], tabletWH: [760, 330],
    handY: 795, handX: [220, 860], handS: 200, pkgS: 95, chipY: 968, chipPx: 32, t5Y: 560
  }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const BAR = FMT === '16x9' ? 138 : 0;   // Letterbox (2,39:1) nur in 16:9

// ---------- Tafel: großer, stillstehender Text, Schriftgröße auf die Breite begrenzt, mehrzeilig um Y zentriert ----------
function tafel(str, Y, t, t0, o = {}) {
  if (t < t0) return;
  const s = FMT === '16x9' ? str.replace('\n', ' ') : str, lines = s.split('\n');
  const widest = Math.max(...lines.map(l => textW(l, L.px, 800))), px = Math.min(L.px, Math.floor(L.px * (W - 2 * L.margin) / widest));
  const lh = Math.round(px * 1.12);
  text(s, W / 2, Y - (lines.length - 1) * lh / 2, px, t, t0, { w: 800, lh, st: .08, ...o });
}

// ---------- Tafel 1: Silhouette im Lichtkegel ----------
function spotPerson(t, a) {
  const u = prog(t, T.person, T.person + .6); if (u <= 0 || a <= 0) return;
  const [x, y] = L.person, s = L.personS;
  withA(a * u, () => {
    const top = y - s * 1.05, fy = y + s * .47;
    g.save(); const gr = g.createLinearGradient(0, top, 0, fy); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,.13)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - s * .1, top); g.lineTo(x + s * .1, top); g.lineTo(x + s * .55, fy); g.lineTo(x - s * .55, fy); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(x, fy, s * .55, s * .09, 0, 0, 7); g.fill(); g.restore();
  });
  icon('person', x, y, s, u, '#fff');
}
// ---------- Tafel 2: Handy → Laden ----------
function flow(t, a) {
  const u = prog(t, T.flow, T.flow + .5); if (u <= 0 || a <= 0) return;
  withA(a, () => {
    icon('device-mobile', L.flowX[0], L.flowY, L.flowS, u, '#fff');
    icon('arrow-right', L.flowX[1], L.flowY, L.flowS * .55, u, BLUE);
    icon('storefront', L.flowX[2], L.flowY, L.flowS, u, '#fff');
  });
}
// ---------- Tafel 3: Lager mit Kartons, Taschenlampe sucht ----------
const slot = (r, c) => [L.cols[c], L.rows[r]];
function shelves(col, emptyCol) {
  const s = L.boxS, x0 = L.cols[0] - s * .7, x1 = L.cols[L.cols.length - 1] + s * .7;
  L.rows.forEach((ry, r) => {
    g.save(); g.strokeStyle = col; g.globalAlpha *= .5; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, ry + s * .58); g.lineTo(x1, ry + s * .58); g.stroke(); g.restore();
    L.cols.forEach((cx, c) => {
      if (r === L.empty[0] && c === L.empty[1]) {   // leeres Fach: gestrichelter Rahmen
        g.save(); g.setLineDash([12, 10]); g.lineWidth = 3; g.strokeStyle = emptyCol; g.beginPath(); g.roundRect(Math.round(cx - s * .4), Math.round(ry - s * .4), Math.round(s * .8), Math.round(s * .8), 12); g.stroke(); g.restore();
      } else icon('package', cx, ry, s, 1, col);
    });
  });
}
// Suchpfad des Lichtkegels: Haltepunkte (Lampe „sucht“), endet auf dem leeren Fach
function beamTarget(u) {
  const nc = L.cols.length, P = [slot(0, 0), slot(0, nc - 1), slot(2, 0), slot(L.empty[0], L.empty[1])];
  const f = clamp(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), q = inOutCubic(f - i);
  return [lerp(P[i][0], P[i + 1][0], q), lerp(P[i][1], P[i + 1][1], q) - Math.sin(q * Math.PI) * L.boxS * .25];
}
function warehouse(t, a) {
  const su = prog(t, T.shelves, T.shelves + .5); if (su <= 0 || a <= 0) return;
  const er = prog(t, T.empty, T.empty + .25);
  withA(a * su, () => shelves('rgba(255,255,255,.2)', 'rgba(255,255,255,.18)'));
  const bu = prog(t, T.beam[0], T.beam[0] + .12); if (bu <= 0) return;
  const [tx, ty] = beamTarget(prog(t, ...T.beam)), [sx, sy] = L.src, R = L.spotR, ang = Math.atan2(ty - sy, tx - sx);
  const cone = new Path2D(); cone.moveTo(sx, sy); cone.lineTo(tx - Math.sin(ang) * R, ty + Math.cos(ang) * R); cone.arc(tx, ty, R, ang + Math.PI / 2, ang - Math.PI / 2, true); cone.closePath();
  withA(a * bu, () => {
    g.save(); const lg = g.createLinearGradient(sx, sy, tx, ty); lg.addColorStop(0, 'rgba(255,255,255,.02)'); lg.addColorStop(1, 'rgba(255,255,255,.10)'); g.fillStyle = lg; g.fill(cone); g.restore();
    softGlow(tx, ty, R * 1.1, '255,255,255', .16);
    g.save(); g.clip(cone); shelves('#fff', er > 0 ? `rgba(245,61,71,${.4 + .6 * er})` : 'rgba(255,255,255,.7)'); g.restore();
  });
}
// ---------- Tafel 4: Kundin + Uhr (Zeiger tickt im Beat) ----------
function clockScene(t, a) {
  const u = prog(t, T.clock, T.clock + .5); if (u <= 0 || a <= 0) return;
  icon('person', L.customer[0], L.customer[1], L.custS, u, '#fff');
  const [x, y] = L.clock, r = L.clockR, e = u >= 1 ? 1 : outBack(u, 1.4);
  withA(a * clamp(u * 2), () => {
    g.save(); g.translate(x, y); g.scale(e, e); g.strokeStyle = '#fff'; g.lineCap = 'round';
    g.lineWidth = 6; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
    g.lineWidth = 4; for (let k = 0; k < 12; k++) { const w = k * Math.PI / 6; g.beginPath(); g.moveTo(Math.cos(w) * r * .78, Math.sin(w) * r * .78); g.lineTo(Math.cos(w) * r * .88, Math.sin(w) * r * .88); g.stroke(); }
    g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-Math.PI / 2 - .5) * r * .45, Math.sin(-Math.PI / 2 - .5) * r * .45); g.stroke();
    // Sekundenzeiger (rot): springt auf jedem Beat einen Schritt weiter
    const n = Math.max(0, (t - T.clock - .5) / BEAT), step = Math.floor(n) + outCubic(clamp((n % 1) / .12)), w = -Math.PI / 2 + step * Math.PI / 6;
    g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(w) * r * .72, Math.sin(w) * r * .72); g.stroke();
    g.fillStyle = RED; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore();
  });
}
// ---------- Lösung: Tablet mit Lagerplatz ----------
function tablet(t, a) {
  const u = prog(t, T.tablet, T.tablet + .5); if (u <= 0 || a <= 0) return;
  const [x, y] = L.tablet, [w, h] = L.tabletWH, pu = prog(t, T.pin, T.pin + .35);
  withA(a * clamp(u * 2), () => {
    const e = u >= 1 ? 1 : outBack(u, 1.3); g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    g.beginPath(); g.roundRect(Math.round(x - w / 2), Math.round(y - h / 2), w, h, 34); g.fillStyle = '#0B1522'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
    const hp = Math.round(h * .085), hx = Math.round(x - w / 2 + w * .08), hy = Math.round(y - h / 2 + h * .19);
    icon('package', hx + hp * .6, hy, hp * 1.4, 1, SOFT);
    text(S.pickup, hx + hp * 1.6, hy, hp, t, T.tablet, { align: 'left', st: 0, col: SOFT, w: 600 });
    g.save(); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - w / 2 + w * .06, y - h / 2 + h * .34); g.lineTo(x + w / 2 - w * .06, y - h / 2 + h * .34); g.stroke(); g.restore();
    // Lagerplatz: Pin im Kreis, Beschriftung + Wert; leuchtet blau ab T.pin
    const by = Math.round(y + h * .15), cx = Math.round(x - w / 2 + w * .2), cr = Math.round(h * .19);
    softGlow(cx, by, cr * 2.2, '65,182,230', .35 * pu);
    g.save(); g.beginPath(); g.arc(cx, by, cr, 0, 7); g.fillStyle = `rgba(65,182,230,${.12 + .88 * pu})`; g.fill(); g.lineWidth = 3; g.strokeStyle = BLUE; g.stroke(); g.restore();
    icon('map-pin', cx, by, cr * 1.15, 1, '#fff');
    const tx = Math.round(x - w / 2 + w * .37), lp = Math.round(h * .075), vp = Math.round(h * .15);
    text(S.location, tx, by - Math.round(h * .1), lp, t, T.tablet, { align: 'left', st: 0, col: SOFT, w: 600 });
    text(S.shelf, tx, by + Math.round(h * .05), vp, t, T.tablet, { align: 'left', st: 0, col: pu > .5 ? BLUE : '#fff', w: 800 });
    g.restore();
  });
}
// ---------- Lösung: Übergabe ----------
function handover(t, a) {
  const u = prog(t, T.hand, T.hand + .4); if (u <= 0 || a <= 0) return;
  const [ex, cx] = L.handX, y = L.handY;
  withA(a, () => {
    icon('person', ex, y, L.handS, u, '#fff');
    icon('person', cx, y, L.handS, u, '#fff');
    const m = inOutCubic(prog(t, ...T.pass)), s = L.pkgS, x0 = ex + L.handS * .36 + s * .6, x1 = cx - L.handS * .36 - s * .6;   // Paket endet vor der Silhouette, nicht darin
    icon('package', lerp(x0, x1, m), y + L.handS * .08 - Math.sin(m * Math.PI) * L.handS * .22, s, u, BLUE);
    chip(S.done, (ex + cx) / 2, L.chipY, L.chipPx, prog(t, T.done, T.done + .35), { fill: BLUE, iconName: 'check', bold: true });
  });
}

// ---------- Bild ----------
function draw(t) {
  begin();
  // Tafeln (je einzeln; Text steht still)
  tafel(S.t1, L.t1Y, t, T.t1, { tOut: T.t1Out });
  withA(1 - prog(t, T.t1Out, T.t1Out + .3), () => spotPerson(t, 1));
  tafel(S.t2, L.t2Y, t, T.t2, { tOut: T.t2Out, acc: BLUE });
  withA(1 - prog(t, T.t2Out, T.t2Out + .3), () => flow(t, 1));
  tafel(S.t3, L.t3Y, t, T.t3, { tOut: T.t3Out, acc: RED });
  withA(1 - prog(t, T.t3Out, T.t3Out + .3), () => warehouse(t, 1));
  if (t < T.cut) { tafel(S.t4, L.t4Y, t, T.t4, { acc: RED }); clockScene(t, 1); }   // harter Schnitt
  // Wendung + Lösung
  const sceneA = 1 - prog(t, T.solOut, T.solOut + .4);
  tablet(t, sceneA); handover(t, sceneA);
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .6);
    ring(L.ring[0], lerp(L.ring[1] - H * .1, L.ring[1], ru), L.ringR * (1 + .2 * (1 - ru)), { intro: prog(t, r0, r0 + .55), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  tafel(S.t5, L.t5Y, t, T.t5, { tOut: T.t5Out, acc: BLUE });
  if (t >= T.end) endCard(t, T.end, S, { x: L.ring[0], y: L.ring[1], r: L.ringR });
  if (BAR) { g.fillStyle = '#000'; g.fillRect(0, 0, W, BAR); g.fillRect(0, H - BAR, W, BAR); }
}
mount(draw);
