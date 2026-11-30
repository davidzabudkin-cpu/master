// Spot B „Haben Sie den noch in M?“ (App für Mobile Store Management: Bestandsabfrage anderer Filialen, Click & Reserve), Prototyp v1, 26.11.2026. 17,9 s, ohne Stimme.
import { g, W, H, FMT, BLUE, GREEN, RED, GREY, SOFT, begin, withA, text, textW, capMid, glass, icon, iconPath, ring, softGlow, endCard, mount, font } from './kit.js';
import { T } from './data.js';
import { S } from './texte.js';
import { phosphorPath } from './phosphor-icons.js';
import { phosphorPathBold } from './phosphor-icons-bold.js';
import { prog, clamp, lerp, outCubic, inOutCubic, outBack } from './lib/ease.js';

const CHECK = phosphorPathBold('check'), TIMER = phosphorPath('timer'), PIN = phosphorPath('map-pin');
const INK = '#0B1522';
// ---------- Layout je Format ----------
const LAYOUTS = {
  // 9:16: oben Blase/Satz, darunter Lager-Weg, Kunde + Stoppuhr, unten die Programmfenster; Lösung: Handy mittig, Timer darunter
  '9x16': { bubble: [540, 470], hookPx: 104, cust: [250, 905], custS: 230, sw: [790, 905], swR: 138, agitY: 300, agitPx: 96,
    walk0: [200, 600], wh: [880, 600], whS: 210, staffS: 190, wins: [[460, 1290], [540, 1372], [620, 1454]], winWH: [460, 250], winPx: 36,
    phone: [540, 1085], phoneWH: [520, 860], timer: [540, 1590], timerPx: 44, ask2Y: 330, ask2Px: 96, solY: 300, solPx: 92 },
  '16x9': { bubble: [960, 330], hookPx: 100, cust: [520, 830], custS: 250, sw: [1400, 830], swR: 140, agitY: 130, agitPx: 84,
    walk0: [220, 420], wh: [760, 420], whS: 210, staffS: 190, wins: [[1240, 330], [1320, 404], [1400, 478]], winWH: [420, 230], winPx: 32,
    phone: [960, 615], phoneWH: [430, 760], timer: [1420, 615], timerPx: 40, ask2Y: 130, ask2Px: 76, solY: 130, solPx: 80 },
  '1x1': { bubble: [540, 300], hookPx: 80, cust: [230, 610], custS: 180, sw: [830, 610], swR: 100, agitY: 105, agitPx: 62,
    walk0: [170, 320], wh: [880, 320], whS: 160, staffS: 150, wins: [[470, 806], [540, 866], [610, 926]], winWH: [400, 150], winPx: 28,
    phone: [540, 628], phoneWH: [380, 690], timer: [870, 628], timerPx: 34, ask2Y: 120, ask2Px: 64, solY: 110, solPx: 56 }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const oneLine = s => FMT === '9x16' ? s : s.replace('\n', ' ');
const DIM = .28;
const dimAt = t => 1 - (1 - DIM) * prog(t, T.dim, T.dim + .35);
const pop = (u, s = 1.5) => u >= 1 ? 1 : outBack(clamp(u), s);

// Ziffern in festen Zellen: wechselnde Zahlen verschieben den Rest nicht (Text steht still)
function digits(str, x, y, px, col, w = 800) {
  g.save(); g.font = font(px, w); g.textBaseline = 'middle'; g.fillStyle = col; g.textAlign = 'center';
  const cell = g.measureText('0').width, colon = g.measureText(':').width * 1.1;
  const ws = [...str].map(c => c === ':' ? colon : cell), tot = ws.reduce((a, b) => a + b, 0);
  let cx = Math.round(x - tot / 2);
  [...str].forEach((c, i) => { g.fillText(c, Math.round(cx + ws[i] / 2), Math.round(y)); cx += ws[i]; });
  g.restore();
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// Sekunden auf der Stoppuhr: im Hook ein Tick pro Beat, dann Zeitraffer bis 2:40
function swSecs(t) {
  if (t < T.race[0]) return clamp(Math.floor((t - T.sw) / (60 / 112)), 0, 99);
  const k0 = Math.floor((T.race[0] - T.sw) / (60 / 112));
  return Math.floor(lerp(k0, 160, inOutCubic(prog(t, ...T.race))));
}
// ---------- Stoppuhr (Vektor) ----------
function stopwatch(t, a) {
  const u = prog(t, T.sw - .3, T.sw + .1); if (u <= 0 || a <= 0) return;
  const [x, y] = L.sw, r = L.swR, s = swSecs(t), raced = prog(t, T.race[0], T.race[0] + .6), col = raced > 0 ? RED : '#fff';
  withA(a * clamp(u * 2), () => {
    const e = pop(u); g.save(); g.translate(x, y); g.scale(e, e);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(-r * .14, -r * 1.24, r * .28, r * .16, 4); g.fill(); g.fillRect(-r * .05, -r * 1.1, r * .1, r * .12);
    g.save(); g.rotate(Math.PI / 4); g.beginPath(); g.roundRect(-r * .07, -r * 1.14, r * .14, r * .16, 3); g.fill(); g.restore();
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fillStyle = 'rgba(11,21,34,.9)'; g.fill(); g.lineWidth = r * .05; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke();
    for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; g.beginPath(); g.moveTo(Math.sin(an) * r * .78, -Math.cos(an) * r * .78); g.lineTo(Math.sin(an) * r * .86, -Math.cos(an) * r * .86); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); }
    // Fortschritt der laufenden Minute als Bogen
    const frac = s >= 160 ? (160 % 60) / 60 : (s % 60) / 60;
    if (frac > 0) { g.beginPath(); g.arc(0, 0, r * .66, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); g.lineWidth = r * .1; g.lineCap = 'round'; g.strokeStyle = raced > 0 ? RED : BLUE; g.stroke(); }
    g.restore();
    if (e >= 1) digits(mmss(s), x, y, Math.round(r * .4), col);
  });
}
// ---------- Sprechblase (weiß, Schwanz zum Sprecher) ----------
function bubble(cx, cy, str, px, u, t, t0, tOut, tail) {
  if (u <= 0) return;
  const lines = str.split('\n'), lh = Math.round(px * 1.14), tw = Math.max(...lines.map(l => textW(l, px, 800)));
  const padX = Math.round(px * .62), padY = Math.round(px * .42), w = Math.round(tw + padX * 2), h = Math.round(lines.length * lh + padY * 2 - (lh - px) * .4);
  const outA = 1 - prog(t, tOut, tOut + .3); if (outA <= 0) return;
  withA(outA, () => {
    const e = pop(u, 1.4); g.save(); g.translate(cx, cy); g.scale(e, e); g.globalAlpha *= clamp(u * 2.5);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, Math.min(48, h / 3)); g.fill();
    if (tail) { const [bx, tx, ty] = tail; g.beginPath(); g.moveTo(bx - 34, h / 2 - 2); g.lineTo(tx - cx, ty - cy); g.lineTo(bx + 34, h / 2 - 2); g.closePath(); g.fill(); }
    g.restore();
    text(str, cx, cy - (lines.length - 1) * lh / 2, px, t, t0, { w: 800, col: INK, acc: BLUE, lh, st: .08 });
  });
}
// ---------- Programmfenster (generisch, keine fremden Marken) ----------
function windowCard(x, y, w, h, iconName, label, u, t, t0) {
  if (u <= 0) return;
  const e = pop(u, 1.4);
  withA(clamp(u * 2.5), () => {
    g.save(); g.translate(x, y); g.scale(e, e); g.translate(-x, -y);
    g.beginPath(); g.roundRect(Math.round(x - w / 2), Math.round(y - h / 2), w, h, 16); g.fillStyle = '#101C2B'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.4)'; g.stroke();
    // Titelleiste trägt Icon + Name: beim Stapeln bleibt jede Leiste sichtbar (Versatz > Leistenhöhe)
    const px = L.winPx, bar = Math.round(px * 1.9), ty = Math.round(y - h / 2 + bar / 2);
    g.save(); g.beginPath(); g.roundRect(Math.round(x - w / 2), Math.round(y - h / 2), w, bar, [16, 16, 0, 0]); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); g.restore();
    for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - w / 2 + bar * .45 + k * bar * .32, ty, bar * .08, 0, 7); g.fillStyle = k === 0 ? RED : 'rgba(255,255,255,.35)'; g.fill(); }
    const is = px * 1.2, x0 = Math.round(x - w / 2 + bar * 1.35);
    icon(iconName, x0 + is / 2, ty + capMid(px), is, 1, '#fff');
    text(label, x0 + is + px * .4, ty, px, t, t0, { align: 'left', st: 0 });
    // Inhalt: angedeutete Zeilen
    for (let k = 0; k < 3; k++) { const ly = Math.round(y - h / 2 + bar + (h - bar) * (k + 1) / 4); g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(Math.round(x - w / 2 + bar * .45), ly - 4, Math.round((w - bar * .9) * [1, .7, .85][k]), 8); }
    g.restore();
  });
}
// ---------- Smartphone mit Antwort ----------
function phone(t, a) {
  const u = prog(t, ...T.phone); if (u <= 0 || a <= 0) return;
  const [x, y] = L.phone, [w, h] = L.phoneWH;
  withA(a * clamp(u * 2), () => {
    const e = pop(u, 1.3); g.save(); g.translate(x, y - h * .36); g.scale(e, e); g.translate(-x, -(y - h * .36));
    g.beginPath(); g.roundRect(Math.round(x - w / 2), Math.round(y - h / 2), w, h, 40); g.fillStyle = '#0B1522'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
    g.beginPath(); g.roundRect(Math.round(x - w * .12), Math.round(y - h / 2 + 16), Math.round(w * .24), 10, 5); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill();
    // Produktzeile: Kapuzenpulli + Größe M
    const ry = Math.round(y - h * .15), is = Math.round(w * .24);
    glass(x, ry, w * .8, is * 1.3, 22, 1);
    icon('hoodie', x - w * .17, ry, is, 1, '#fff');
    const mpx = Math.round(w * .13); g.save(); g.beginPath(); g.arc(Math.round(x + w * .17), ry, mpx * .85, 0, 7); g.lineWidth = 4; g.strokeStyle = BLUE; g.stroke(); g.restore();
    text(S.size, x + w * .17, ry, mpx, t, T.phone[0], { st: 0, w: 800 });
    // Antwort: Platzhalter-Balken → „M: 2 Stück“ + „Filiale Nord“
    const ay = Math.round(y + h * .03), by = Math.round(y + h * .13), apx = Math.round(w * .1), bpx = Math.round(w * .072);
    const an = prog(t, T.answer, T.answer + .25);
    withA(1 - an, () => { g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.roundRect(Math.round(x - w * .3), ay - apx * .35, Math.round(w * .6), Math.round(apx * .7), 10); g.fill(); g.beginPath(); g.roundRect(Math.round(x - w * .22), by - bpx * .35, Math.round(w * .44), Math.round(bpx * .7), 8); g.fill(); });
    if (t >= T.answer) {
      text(S.answer, x, ay, apx, t, T.answer, { st: .06, w: 800 });
      const tw = textW(S.branch, bpx, 600), ps = bpx * 1.2, gap = bpx * .3, x0 = Math.round(x - (ps + gap + tw) / 2);
      withA(prog(t, T.answer, T.answer + .3), () => iconPath(PIN, x0 + ps / 2, by + capMid(bpx, 600), ps, BLUE));
      text(S.branch, x0 + ps + gap, by, bpx, t, T.answer, { align: 'left', st: 0, w: 600, col: SOFT });
    }
    // Button: „Reservieren?“ → Tipp → grün „Reserviert“ mit Häkchen
    const btY = Math.round(y + h * .32), bw = Math.round(w * .8), bh = Math.round(w * .17), bu = prog(t, T.answer + .2, T.answer + .5);
    if (bu > 0) {
      const press = prog(t, T.tap - .12, T.tap) - prog(t, T.tap, T.tap + .15), done = prog(t, T.reserved, T.reserved + .2), px = Math.round(w * .075);
      withA(clamp(bu * 2), () => {
        g.save(); g.translate(x, btY); const sc = (1 - .06 * press) * pop(bu, 1.3); g.scale(sc, sc);
        g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = done > .5 ? GREEN : BLUE; g.fill(); g.restore();
        if (done <= .5) { const fp = Math.min(px, Math.floor(px * bw * .84 / textW(S.reserve, px))); text(S.reserve, x, btY, fp, t, T.answer + .3, { st: 0 }); }
        else {
          const tw = textW(S.reserved, px), cs = px * 1.1, gap = px * .35, x0 = Math.round(x - (cs + gap + tw) / 2);
          iconPath(CHECK, x0 + cs / 2, btY + capMid(px), cs, '#fff'); text(S.reserved, x0 + cs + gap, btY, px, t, T.reserved, { align: 'left', st: 0 });
        }
        const r = prog(t, T.tap, T.tap + .45);
        if (r > 0 && r < 1) { g.save(); g.globalAlpha *= (1 - r) * .8; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(x + bw * .2, btY, 18 + 60 * outCubic(r), 0, 7); g.stroke(); g.restore(); }
      });
    }
    g.restore();
  });
}
// Timer-Chip neben/unter dem Handy: 0:00 → 0:03, Breite fest (aus „0:00“ gemessen)
function timerChip(t, a) {
  const u = prog(t, T.chip, T.chip + .35); if (u <= 0 || a <= 0) return;
  const [x, y] = L.timer, px = L.timerPx, s = Math.floor(3 * prog(t, ...T.timer) + 1e-6), stopped = t >= T.answer;
  const tw = textW('0:00', px, 800) * 1.08, is = px * 1.15, gap = px * .4, pad = px * .7, w = Math.round(tw + is + gap + pad * 2), h = Math.round(px * 1.9);
  withA(a * clamp(u * 2), () => {
    const e = pop(u); g.save(); g.translate(x, y); g.scale(e, e);
    g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = stopped ? BLUE : 'rgba(255,255,255,.12)'; g.fill(); g.lineWidth = 2; g.strokeStyle = BLUE; g.stroke(); g.restore();
    if (e >= 1) { iconPath(TIMER, x - w / 2 + pad + is / 2, y + capMid(px), is, '#fff'); digits(`0:0${s}`, x - w / 2 + pad + is + gap + tw / 2, y, px, '#fff'); }
  });
}

// ---------- Bild ----------
function draw(t) {
  begin();
  const dim = dimAt(t), agA = 1 - prog(t, ...T.sceneOut), solA = 1 - prog(t, T.solOut, T.solOut + .4);
  const ringPos = [L.phone[0], Math.round(L.phone[1] - L.phoneWH[1] * .36)], ringR = Math.round(L.phoneWH[0] * .1);

  // Hook: Sprechblase mit Schwanz zum Kunden
  bubble(L.bubble[0], L.bubble[1], oneLine(S.hook).includes('\n') ? S.hook : S.hook, L.hookPx, prog(t, T.bubble, T.bubble + .4), t, T.hook, T.hookOut,
    [L.cust[0] - L.bubble[0] + 40, L.cust[0] + 10, L.cust[1] - L.custS * .55]);
  text(oneLine(S.agit), W / 2, L.agitY - (FMT === '9x16' ? 55 : 0), L.agitPx, t, T.agit, { w: 800, tOut: T.agitOut, st: .06, acc: RED });

  withA(agA, () => withA(dim, () => {
    // Kunde: da ab Beginn, wird blass, geht nach links ab → rote Tür bleibt
    const pale = prog(t, T.pale, T.pale + .25), lv = prog(t, ...T.leave), cu = prog(t, T.bubble, T.bubble + .4);
    withA((1 - lv) * (1 - .45 * pale), () => icon('person', L.cust[0] - 60 * outCubic(lv), L.cust[1], L.custS, cu, pale > .5 ? GREY : '#fff'));
    icon('door-open', L.cust[0], L.cust[1], L.custS * .7, prog(t, T.door, T.door + .35), RED);
    stopwatch(t, 1);
    // Lager + Mitarbeiter läuft hin und verschwindet darin
    icon('warehouse', L.wh[0], L.wh[1], L.whS, prog(t, T.wh, T.wh + .35), '#fff');
    const su = prog(t, T.wh + .15, T.wh + .4), wk = inOutCubic(prog(t, ...T.walk)), gone = prog(t, T.walk[1] - .1, T.walk[1] + .15);
    const sx = lerp(L.walk0[0], L.wh[0] - L.whS * .85, wk), bob = wk > 0 && wk < 1 ? Math.abs(Math.sin(wk * Math.PI * 6)) * -8 : 0;
    withA(1 - gone, () => icon('person-simple-walk', sx, L.walk0[1] + bob, L.staffS, su, '#fff'));
    // Programmfenster stapeln sich
    const [ww, wh] = L.winWH, labels = [['cash-register', S.winPos], ['package', S.winWws], ['table', S.winTab]];
    T.win.forEach((t0, k) => windowCard(L.wins[k][0], L.wins[k][1], ww, wh, labels[k][0], labels[k][1], prog(t, t0, t0 + .3), t, t0));
  }));

  // Lösung: Handy um den Ring, „In M?“, Timer, Antwort, Satz
  withA(solA, () => {
    phone(t, 1);
    timerChip(t, 1);
    bubble(W / 2, L.ask2Y, S.ask2, L.ask2Px, prog(t, T.ask2 - .1, T.ask2 + .25), t, T.ask2, T.ask2Out, null);
    text(oneLine(S.sol), W / 2, L.solY - (FMT !== '16x9' ? Math.round(L.solPx * .57) : 0), L.solPx, t, T.sol, { w: 800, tOut: T.solOut, st: .06, acc: BLUE });
  });
  // Ring: fliegt ein, landet im Kopf des Handys, fährt in der Endkarte ins Logo
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(ringPos[0], lerp(ringPos[1] - H * .35, ringPos[1], ru), ringR * (1 + .3 * (1 - ru)), { intro: prog(t, r0, r0 + .5), spin: (1 - ru) * 3.2, glow: .2 + .5 * (1 - landed) });
  }
  if (t >= T.end) endCard(t, T.end, S, { x: ringPos[0], y: ringPos[1], r: ringR });
}
mount(draw);
