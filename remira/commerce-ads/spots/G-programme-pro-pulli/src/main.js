// Spot G „Wie viele Programme braucht ein Pulli?“ (Insellösungen, Omnichannel Commerce Plattform), Prototyp v1, 26.11.2026. 20,0 s, ohne Stimme.
// Der Pulli geht seinen Weg durch 7 Programmfenster (Bestellung per EDI → Wareneingang → Etiketten → Kasse → Onlineshop → Retoure → Abgleich),
// Zähler oben steigt auf 7. Fenster überlappen bewusst, aber jede Titelleiste bleibt frei (Versatz je Fenster > Titelleistenhöhe).
// Wendung: REMIRA-Ring zieht alle Fenster ein, Zähler fällt auf 1, ein Fenster mit den Stationen rund um den Ring.
import { g, W, H, FMT, BLUE, PETROL, GREEN, YELLOW, ORANGE, RED, GREY, SOFT, begin, withA, text, textW, capMid, icon, iconPath, line, ring, softGlow, endCard, font } from './kit.js';
import { mount } from './kit.js';
import { T, DURATION } from './data.js';
import { S } from './texte.js';
import { phosphorPath } from './phosphor-icons.js';
import { phosphorPathBold } from './phosphor-icons-bold.js';
import { prog, clamp, lerp, outCubic, inOutCubic, inCubic, outBack } from './lib/ease.js';

// ---------- Layout je Format ----------
// win: Fenstergröße [w, h], tb = Titelleiste, xs = Fenstermitten x (Zickzack), y0/step = Mitte erstes Fenster und Versatz (step > tb: Titel bleiben frei)
const LAYOUTS = {
  '9x16': { cntY: 280, cntPx: 50, txtY: 420, txtPx: 92, win: [600, 340], tb: 64, tPx: 35, xs: [400, 680, 430, 650, 410, 670, 540], y0: 820, step: 105,
    pulli: [540, 1150], pulliS: 340, one: [540, 1130], oneWH: [840, 720], ringR: 100, iconR: 250, iconS: 84 },
  '16x9': { cntY: 80, cntPx: 40, txtY: 182, txtPx: 76, win: [620, 320], tb: 60, tPx: 32, xs: [680, 1240, 760, 1160, 700, 1220, 960], y0: 430, step: 74,
    pulli: [960, 650], pulliS: 300, one: [960, 640], oneWH: [900, 620], ringR: 80, iconR: 200, iconS: 64 },
  '1x1': { cntY: 70, cntPx: 34, txtY: 160, txtPx: 58, win: [500, 270], tb: 52, tPx: 26, xs: [380, 700, 420, 660, 400, 680, 540], y0: 385, step: 64,
    pulli: [540, 630], pulliS: 260, one: [540, 650], oneWH: [760, 540], ringR: 70, iconR: 175, iconS: 56 }
};
const L = LAYOUTS[FMT] || LAYOUTS['9x16'];
const oneLine = s => FMT === '9x16' ? s : s.replace('\n', ' ');
const N = 7, [WW, WH] = L.win, TB = L.tb;
const ICONS = ['clipboard-text', 'package', 'barcode', 'cash-register', 'shopping-cart', 'arrow-u-up-left', 'table'];
const ACC = [BLUE, PETROL, GREEN, YELLOW, ORANGE, RED, GREY];     // Akzentstreifen je Programm (Ringfarben, Abgleich grau)
const STOCK = ['12', '9', '11', '10', '8', '13', '?'];               // Problem: jedes Programm zeigt einen anderen Bestand
const TITLES = [S.w0, S.w1, S.w2, S.w3, S.w4, S.w5, S.w6];
const HOOD = phosphorPath('hoodie'), CHECK = phosphorPathBold('check');
const winX = k => L.xs[k], winY = k => L.y0 + k * L.step;
const ringC = [L.one[0], L.one[1] + TB / 2];
// Platz des Pullis im Fensterkörper (rechts)
const slot = k => [winX(k) + WW * .27, winY(k) + TB / 2 + 4];
const slotS = (WH - TB) * .5;
const HOLE = .42;   // Pulli in der Ringmitte: Größe relativ zum Ringradius (am Standbild geprüft)

// Fortschritt, mit dem Fenster k in den Ring gezogen wird (neuestes zuerst)
const pullStart = k => T.pull[0] + (N - 1 - k) * .07;
const pullU = (t, k) => prog(t, pullStart(k), pullStart(k) + .3);
// Abdunkeln: ältere Fenster nach dem nächsten Fenster leicht, alle zum Ring stark (28 %)
function dimOf(t, k) {
  const older = k < N - 1 ? prog(t, T.win[k + 1] + .1, T.win[k + 1] + .4) * .45 : 0;
  const agitUndim = 1 - prog(t, T.agit, T.agit + .4);
  const ringDim = prog(t, T.dim, T.dim + .35) * .72;
  return Math.max(older * agitUndim, ringDim);
}

// ---------- Programmfenster (generisch, eigenes Design) ----------
function badgeW(px) { return textW(STOCK[0].length > 1 ? '13' : '13', px) + px * 1.15 + px * .35 + px * 1.2; }
function programWindow(t, k) {
  const s = T.win[k], u = prog(t, s, s + .3); if (u <= 0) return;
  const pu = pullU(t, k); if (pu >= 1) return;
  const pe = inCubic(pu);
  const x = lerp(winX(k), ringC[0], pe), y = lerp(winY(k), ringC[1], pe);
  const sc = (u >= 1 ? 1 : lerp(.7, 1, outBack(u, 1.4))) * lerp(1, .06, pe);
  g.save(); g.globalAlpha *= clamp(u * 2.5) * (1 - prog(pu, .75, 1));
  g.translate(Math.round(x), Math.round(y)); g.scale(sc, sc);
  const x0 = -WW / 2, y0 = -WH / 2, r = 16;
  // Schatten + Körper
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 36; g.shadowOffsetY = 10;
  g.beginPath(); g.roundRect(x0, y0, WW, WH, r); g.fillStyle = '#0F1A28'; g.fill(); g.restore();
  // Titelleiste mit Akzentstreifen
  g.save(); g.beginPath(); g.roundRect(x0, y0, WW, WH, r); g.clip();
  g.fillStyle = '#1B2A3C'; g.fillRect(x0, y0, WW, TB); g.fillStyle = ACC[k]; g.fillRect(x0, y0, WW, 5);
  g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x0, y0 + TB, WW, 1);
  g.restore();
  g.beginPath(); g.roundRect(x0, y0, WW, WH, r); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.22)'; g.stroke();
  // drei Punkte (generisch, grau) + Titel
  const ty = y0 + TB / 2 + 2, dr = TB * .085;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x0 + TB * .42 + i * dr * 3.2, ty, dr, 0, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); }
  const tx = x0 + TB * .42 + dr * 6.4 + TB * .45, bw = badgeW(L.tPx * .9), maxW = WW - (tx - x0) - bw - TB * .5;
  let px = L.tPx; while (textW(TITLES[k], px) > maxW && px > 14) px--;
  // Vor dem Ring: Fenstertitel ausblenden, damit der landende Ring nie lesbaren Text verdeckt
  const textA = 1 - prog(t, T.dim, T.dim + .35);
  g.save(); g.globalAlpha *= textA; g.font = font(px, 700); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText(TITLES[k], Math.round(tx), Math.round(ty)); g.restore();
  // Körper: Stations-Icon links, Datenzeilen in der Mitte (Platz rechts für den Pulli)
  const by = y0 + TB + (WH - TB) / 2, isz = (WH - TB) * .5;
  iconPath(phosphorPath(ICONS[k]), x0 + WW * .2, by, isz, '#fff');
  const lx = x0 + WW * .36, lw = WW * .2;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.roundRect(lx, by - isz * .36 + i * isz * .36 - 5, lw * [1, .75, .9][i], 10, 5); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill(); }
  // Problem: rote Plakette mit Bestand in der Titelleiste (Titelleisten bleiben immer frei)
  const bu = prog(t, T.badges + k * .1, T.badges + k * .1 + .3) * textA;
  if (bu > 0) {
    const bpx = L.tPx * .9, w = badgeW(bpx), h = TB * .62, bx = x0 + WW - TB * .3 - w, e = bu >= 1 ? 1 : outBack(bu, 1.6);
    g.save(); g.translate(Math.round(bx + w / 2), Math.round(ty)); g.scale(e, e); g.globalAlpha *= clamp(bu * 2.5);
    g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = RED; g.fill();
    iconPath(HOOD, -w / 2 + bpx * .6 + bpx * .575, capMid(bpx), bpx * 1.15, '#fff');
    g.font = font(bpx, 800); g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff';
    g.fillText(STOCK[k], Math.round(-w / 2 + bpx * .6 + bpx * 1.15 + bpx * .35 + textW('13', bpx) / 2), 0); g.restore();
  }
  // Abdunkeln (deckend gezeichnet, darunter liegende Fenster scheinen nicht durch)
  const d = dimOf(t, k);
  if (d > 0) { g.beginPath(); g.roundRect(x0, y0, WW, WH, r); g.fillStyle = `rgba(3,6,11,${d})`; g.fill(); }
  g.restore();
}

// ---------- Pulli: Hook → springt von Fenster zu Fenster → wird zuletzt in die Ringmitte gezogen ----------
function pulliState(t) {
  const hopT = k => [T.win[k] + .5, T.win[k] + .85];
  let pos = L.pulli, size = L.pulliS, layer = -1;
  for (let k = 0; k < N; k++) {
    const [a, b] = hopT(k); if (t < a) break;
    const u = inOutCubic(prog(t, a, b)), from = k ? slot(k - 1) : L.pulli, fs = k ? slotS : L.pulliS, to = slot(k);
    const lift = Math.sin(Math.PI * u) * L.step * .9;
    pos = [lerp(from[0], to[0], u), lerp(from[1], to[1], u) - lift]; size = lerp(fs, slotS, u); layer = k;
  }
  const pStart = T.pull[0] + N * .07, pu = inOutCubic(prog(t, pStart, T.pull[1]));
  if (pu > 0) { pos = [lerp(pos[0], ringC[0], pu), lerp(pos[1], ringC[1], pu)]; size = lerp(size, L.ringR * HOLE * 2, pu); layer = N; }
  return { pos, size, layer };
}
function drawPulli(t, st) {
  const a = prog(t, T.pulli, T.pulli + .4) * (1 - prog(t, T.solOut, T.solOut + .4)); if (a <= 0) return;
  const e = t >= T.pulli + .4 ? 1 : outBack(prog(t, T.pulli, T.pulli + .4), 1.5);
  withA(a, () => iconPath(HOOD, st.pos[0], st.pos[1], st.size * e, '#fff'));
}

// ---------- Zähler oben: „Programme: n“ (Breite fest aus „7“, Zahl wechselt ohne Bewegung) ----------
function counterN(t) {
  let n = 0; for (let k = 0; k < N; k++) if (t >= T.win[k] + .3) n = k + 1;
  for (let k = 0; k < N; k++) if (t >= pullStart(k) + .3) n = Math.max(1, n - 1);
  return n;
}
function counter(t) {
  const a = prog(t, T.win[0] + .3, T.win[0] + .55) * (1 - prog(t, T.solOut, T.solOut + .4)); if (a <= 0) return;
  const n = counterN(t), px = L.cntPx, lab = `${S.counter}: `, lw = textW(lab, px), nw = textW('7', px, 800);
  const fixed = t >= T.pull[1];                              // nach der Wendung: blau mit grünem Häkchen
  const iw = px * .95, gap = px * .4, tot = lw + nw + iw + gap, h = px * 1.8, w = tot + px * 1.4;
  withA(a, () => {
    g.save(); g.beginPath(); g.roundRect(Math.round(W / 2 - w / 2), Math.round(L.cntY - h / 2), Math.round(w), Math.round(h), h / 2);
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fill(); g.lineWidth = 2; g.strokeStyle = fixed ? 'rgba(65,182,230,.7)' : t >= T.agit && t < T.pull[0] ? 'rgba(245,61,71,.7)' : 'rgba(255,255,255,.22)'; g.stroke(); g.restore();
    const x0 = Math.round(W / 2 - tot / 2);
    // Icon links: Fenster-Icon (Programme), nach der Wendung grünes Häkchen
    if (fixed) iconPath(CHECK, x0 + iw / 2, L.cntY + capMid(px), iw, GREEN);
    else iconPath(phosphorPath('table'), x0 + iw / 2, L.cntY + capMid(px), iw, SOFT);
    g.save(); g.font = font(px, 700); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#fff';
    g.fillText(lab, x0 + iw + gap, Math.round(L.cntY));
    g.font = font(px, 800); g.fillStyle = fixed ? BLUE : t >= T.agit ? RED : '#fff';
    g.fillText(String(n), Math.round(x0 + iw + gap + lw), Math.round(L.cntY)); g.restore();
  });
}

// ---------- Lösung: ein Fenster, Stationen rund um den Ring ----------
function oneWindow(t) {
  const u = prog(t, ...T.one), a = 1 - prog(t, T.solOut, T.solOut + .4); if (u <= 0 || a <= 0) return;
  const [w, h] = L.oneWH, e = u >= 1 ? 1 : outBack(u, 1.3), sc = lerp(.15, 1, e);
  withA(a * clamp(u * 2.5), () => {
    g.save(); g.translate(Math.round(ringC[0]), Math.round(ringC[1])); g.scale(sc, sc); g.translate(-ringC[0], -ringC[1]);
    const x0 = Math.round(L.one[0] - w / 2), y0 = Math.round(L.one[1] - h / 2), r = 20;
    g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.beginPath(); g.roundRect(x0, y0, w, h, r); g.fillStyle = '#0F1A28'; g.fill(); g.restore();
    g.save(); g.beginPath(); g.roundRect(x0, y0, w, h, r); g.clip(); g.fillStyle = '#1B2A3C'; g.fillRect(x0, y0, w, TB); g.fillStyle = BLUE; g.fillRect(x0, y0, w, 5); g.restore();
    g.beginPath(); g.roundRect(x0, y0, w, h, r); g.lineWidth = 2; g.strokeStyle = 'rgba(65,182,230,.55)'; g.stroke();
    const ty = y0 + TB / 2 + 2, dr = TB * .085;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x0 + TB * .42 + i * dr * 3.2, ty, dr, 0, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); }
    g.font = font(L.tPx, 700); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText(S.one, Math.round(x0 + TB * .42 + dr * 6.4 + TB * .45), Math.round(ty));
    iconPath(CHECK, x0 + w - TB * .6, ty + capMid(L.tPx), L.tPx * 1.1, GREEN);
    g.restore();
  });
  // Stationen (ohne Abgleich: den braucht es nicht mehr) rund um den Ring, Speichen vom Ringrand bis vor das Icon
  for (let k = 0; k < 6; k++) {
    const iu = prog(t, T.icons[0] + k * .07, T.icons[0] + k * .07 + .3); if (iu <= 0) continue;
    const ang = -Math.PI / 2 + k * Math.PI / 3, cx = ringC[0] + Math.cos(ang) * L.iconR, cy = ringC[1] + Math.sin(ang) * L.iconR;
    withA(a, () => {
      const r0 = L.ringR + 14, r1 = L.iconR - L.iconS * .85;
      line(ringC[0] + Math.cos(ang) * r0, ringC[1] + Math.sin(ang) * r0, ringC[0] + Math.cos(ang) * r1, ringC[1] + Math.sin(ang) * r1, outCubic(iu), BLUE, 3);
      icon(ICONS[k], cx, cy, L.iconS, iu, '#fff');
    });
  }
}

// ---------- Bild ----------
function draw(t) {
  begin();
  // Hook-Frage → Problem-Satz → Lösungs-Satz (je einzeln, Satz steht still)
  text(oneLine(S.hook), W / 2, L.txtY, L.txtPx, t, T.hook, { w: 800, tOut: T.hookOut, st: .08 });
  text(oneLine(S.agit), W / 2, L.txtY, L.txtPx, t, T.agit, { w: 800, tOut: T.agitOut, st: .07, acc: RED });
  text(oneLine(S.sol), W / 2, L.txtY, L.txtPx, t, T.sol, { w: 800, tOut: T.solOut, st: .07, acc: BLUE });
  counter(t);
  const st = pulliState(t);
  if (st.layer < 0) { for (let k = 0; k < N; k++) programWindow(t, k); drawPulli(t, st); }
  else if (st.layer >= N) { for (let k = 0; k < N; k++) programWindow(t, k); }
  else for (let k = 0; k < N; k++) { programWindow(t, k); if (k === st.layer) drawPulli(t, st); }
  oneWindow(t);
  // Ring: fliegt von oben ein, landet in der Mitte, bleibt stehen, bis er in der Endkarte ins Logo fährt
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(ringC[0], lerp(ringC[1] - H * .35, ringC[1], ru), L.ringR * (1 + .15 * (1 - ru)), { intro: prog(t, r0, r0 + .5), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  if (st.layer >= N) drawPulli(t, st);     // Pulli sitzt in der Ringmitte
  if (t >= T.end) {
    endCard(t, T.end, { ...S, url: '' }, { x: ringC[0], y: ringC[1], r: L.ringR });
    // Ergänzung Spot G: Whitepaper-Titel klein unter dem Button, remira.com darunter
    const E = { '9x16': [1240, 32], '16x9': [818, 30], '1x1': [790, 28] }[FMT] || [1240, 32];
    text(S.sub, W / 2, E[0], Math.round(E[1] * .95), t, T.end + 2.0, { w: 600, col: '#fff', st: 0 });
    text(S.url, W / 2, Math.round(E[0] + E[1] * 1.75), E[1], t, T.end + 2.3, { w: 600, col: SOFT, st: 0 });
  }
}
mount(draw);
