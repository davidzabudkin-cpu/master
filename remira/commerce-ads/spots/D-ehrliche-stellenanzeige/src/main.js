// Spot D „Ehrliche Stellenanzeige“ (Plattform gesamt: Kasse, Warenwirtschaft, Filial-App), Prototyp v1, 26.11.2026. 22,7 s, ohne Stimme.
// Eigene, generische Anzeigen-Karte (kein Layout einer echten Plattform). Endkarte: eigene Fassung mit Webinar-Zeile (kit.js unverändert).
import { g, W, H, FMT, BLUE, GREEN, RED, SOFT, begin, withA, text, textW, capMid, glass, icon, ring, softGlow, mount, font, LOGO_PNG } from './kit.js';
import { T, E, DURATION } from './data.js';
import { S } from './texte.js';
import { prog, clamp, lerp, outCubic, outBack } from './lib/ease.js';

const LOGO = await createImageBitmap(await (await fetch('../assets/brand/REMIRA_Logo_white.png')).blob());
const DIM = .28;

// ---------- Layout je Format (Karte oben, Lösungssatz darunter; Block senkrecht in der sicheren Zone zentriert) ----------
const F = {
  '9x16': { cw: 980, zone: [230, 1660], pad: 54, tile: 148, tgap: 34, wPx: 46, hPx: 80, sepGap: 42, lPx: 44, rPx: 50, rGap: 36, box: 50, bGap: 26, solPx: 92, solGap: 96, modSz: 150 },
  '16x9': { cw: 1320, zone: [50, 1030], pad: 50, tile: 136, tgap: 34, wPx: 42, hPx: 78, sepGap: 32, lPx: 40, rPx: 52, rGap: 22, box: 46, bGap: 26, solPx: 82, solGap: 52, modSz: 128 },
  '1x1': { cw: 980, zone: [50, 1030], pad: 44, tile: 118, tgap: 30, wPx: 38, hPx: 66, sepGap: 28, lPx: 36, rPx: 40, rGap: 20, box: 40, bGap: 22, solPx: 66, solGap: 44, modSz: 112 }
}[FMT] || null;
const P = F || {};
const lh = px => px * 1.14;
// Zeilenumbruch nach gemessener Breite
function wrap(str, px, maxW) {
  const out = []; let cur = '';
  for (const w of str.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (cur && textW(nx, px) > maxW) { out.push(cur); cur = w; } else cur = nx; }
  out.push(cur); return out.join('\n');
}
const L = (() => {
  const x0 = W / 2 - P.cw / 2, inner = P.cw - 2 * P.pad;
  const titleAvail = inner - P.tile - P.tgap, hPx = Math.min(P.hPx, Math.floor(P.hPx * titleAvail / textW(S.hook, P.hPx, 800)));
  const rowAvail = inner - P.box - P.bGap;
  const rows = ['row1', 'row2', 'row3', 'row4'].map(k => wrap(S[k], P.rPx, rowAvail));
  const sol = FMT === '16x9' ? S.sol.replace('\n', ' ') : S.sol, solLines = sol.split('\n').length;
  // Lösungssatz auf die Kartenbreite einpassen (lange Zeilen, Übersetzungen)
  const solPx = Math.min(P.solPx, Math.floor(P.solPx * (P.cw - 20) / Math.max(...sol.split('\n').map(l => textW(l, P.solPx, 800)))));
  // Höhen (relativ zur Kartenoberkante)
  let y = P.pad; const tileY = y + P.tile / 2; y += P.tile + P.sepGap; const sepY = y; y += P.sepGap;
  const labelY = y + P.lPx * .5; y += P.lPx + P.rGap;
  const rowY = rows.map(r => { const ry = y + P.rPx * .5, n = r.split('\n').length; y += lh(P.rPx) * (n - 1) + P.rPx + P.rGap * 1.25; return ry; });
  const ch = y - P.rGap * 1.25 + P.pad;
  const total = ch + P.solGap + lh(solPx) * (solLines - 1) + solPx;
  const top = Math.round((P.zone[0] + P.zone[1]) / 2 - total / 2);
  const tileX = x0 + P.pad + P.tile / 2, tx = x0 + P.pad + P.tile + P.tgap;
  return {
    x0, top, ch, cy: top + ch / 2, tileX, tileY: top + tileY, tx, hPx,
    wantedY: top + tileY - hPx * .62, hookY: top + tileY + P.wPx * .38,
    sepY: top + sepY, labelY: top + labelY, rows, rowY: rowY.map(v => top + v),
    rowX: x0 + P.pad + P.box + P.bGap, boxX: x0 + P.pad + P.box / 2,
    sol, solPx, solY: top + ch + P.solGap + solPx * .5,
    modY: (top + sepY + top + ch) / 2, ringR: P.tile * .46
  };
})();

// ---------- Anzeigen-Karte ----------
function card(t) {
  const u = prog(t, T.card, T.card + .5); if (u <= 0) return;
  const e = u >= 1 ? 1 : outBack(u, 1.3), dim = 1 - (1 - DIM) * prog(t, T.dim, T.dim + .35);
  withA(clamp(u * 2), () => {
    g.save(); g.translate(W / 2, L.cy); g.scale(e, e); g.translate(-W / 2, -L.cy);
    glass(W / 2, L.cy, P.cw, L.ch, 28, 1);
    // Logo-Feld der Anzeige: Laden-Icon, ab der Ring-Landung übernimmt der REMIRA-Ring
    glass(L.tileX, L.tileY, P.tile, P.tile, 22, dim, 'rgba(255,255,255,.22)');
    withA(dim * (1 - prog(t, T.ring[1] - .3, T.ring[1])), () => icon('storefront', L.tileX, L.tileY, P.tile * .58, 1, '#fff'));
    // Trennlinie
    g.save(); g.globalAlpha *= .22 * dim; g.fillStyle = '#fff'; g.fillRect(Math.round(L.x0 + P.pad), Math.round(L.sepY), Math.round(P.cw - 2 * P.pad), 2); g.restore();
    g.restore();
  });
}
// Kopf und Aufgaben (Text steht still, nur einmaliges Einblenden)
function content(t) {
  const dim = 1 - (1 - DIM) * prog(t, T.dim, T.dim + .35);
  withA(dim, () => {
    text(S.wanted, L.tx, L.wantedY, P.wPx, t, T.hook, { align: 'left', col: SOFT, st: 0 });
    text(S.hook, L.tx, L.hookY, L.hPx, t, T.hook + .12, { align: 'left', w: 800, st: .08 });
  });
  // Aufgaben: gestrichen und abgedunkelt, verschwinden kurz vor den Plattform-Icons
  const listA = dim * (1 - prog(t, T.mods[0] - .4, T.mods[0] - .1));
  withA(listA, () => {
    text(S.label, L.x0 + P.pad, L.labelY, P.lPx, t, T.label, { align: 'left', col: SOFT, st: .05 });
    L.rows.forEach((str, i) => {
      const t0 = T.rows[i]; if (t < t0) return;
      const s0 = T.strike[i], su = prog(t, s0, s0 + T.strikeDur), y = L.rowY[i], cm = capMid(P.rPx);
      // Kästchen → rotes Kreuz-Plättchen
      const bu = prog(t, t0, t0 + .35);
      if (su <= 0) icon('square', L.boxX, y + cm, P.box * 1.12, bu, '#fff');
      else {
        const pu = prog(t, s0, s0 + .25), e = pu >= 1 ? 1 : outBack(pu, 1.6);
        g.save(); g.translate(Math.round(L.boxX), Math.round(y + cm)); g.scale(e, e);
        g.beginPath(); g.roundRect(-P.box / 2, -P.box / 2, P.box, P.box, P.box * .22); g.fillStyle = RED; g.fill(); g.restore();
        icon('x', L.boxX, y + cm, P.box * .62, 1, '#fff', true);
      }
      text(str, L.rowX, y, P.rPx, t, t0, { align: 'left', st: .05, col: su > 0 ? 'rgba(255,255,255,.62)' : '#fff' });
      // Durchstreichen: Zeile für Zeile von links nach rechts
      if (su > 0) {
        const lines = str.split('\n'), tot = lines.reduce((a, l) => a + textW(l, P.rPx), 0); let done = su * tot;
        g.save(); g.strokeStyle = RED; g.lineWidth = Math.max(4, Math.round(P.rPx * .09)); g.lineCap = 'round';
        lines.forEach((l, li) => {
          const lw = textW(l, P.rPx), d = Math.min(lw, done); done -= lw; if (d <= 0) return;
          const ly = Math.round(y + li * lh(P.rPx) + cm * .55);
          g.beginPath(); g.moveTo(L.rowX - 6, ly); g.lineTo(L.rowX - 6 + d + 12 * (d / lw), ly); g.stroke();
        });
        g.restore();
      }
    });
  });
}
// Plattform: Kasse, Warenwirtschaft, Filial-App (Icons mit grünem Häkchen-Plättchen), nacheinander
function modules(t) {
  const names = ['cash-register', 'warehouse', 'device-mobile'], gap = P.modSz * 2.0;
  names.forEach((n, i) => {
    const u = prog(t, T.mods[i], T.mods[i] + .4); if (u <= 0) return;
    const x = W / 2 + (i - 1) * gap, y = L.modY;
    icon(n, x, y, P.modSz, u, '#fff');
    const pu = prog(t, T.mods[i] + .12, T.mods[i] + .42); if (pu <= 0) return;
    const r = P.modSz * .2, px = x + P.modSz * .42, py = y - P.modSz * .36, e = pu >= 1 ? 1 : outBack(pu, 1.6);
    g.save(); g.translate(Math.round(px), Math.round(py)); g.scale(e, e); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = GREEN; g.fill(); g.restore();
    icon('check', px, py, r * 1.25, pu >= 1 ? 1 : pu, '#fff', true);
  });
}

// ---------- Endkarte mit Webinar-Zeile (Aufbau wie kit.endCard, eine Zeile mehr) ----------
const EL = {
  '16x9': { logoW: 620, logoY: 330, claimY: 510, claimPx: 64, webY: 622, webPx: 32, ctaY: 730, ctaPx: 34, urlY: 834, urlPx: 30 },
  '1x1': { logoW: 560, logoY: 300, claimY: 478, claimPx: 56, webY: 580, webPx: 29, ctaY: 682, ctaPx: 32, urlY: 782, urlPx: 28 },
  '9x16': { logoW: 640, logoY: 660, claimY: 850, claimPx: 70, webY: 1052, webPx: 37, ctaY: 1170, ctaPx: 38, urlY: 1284, urlPx: 32 }
}[FMT];
function endCardD(t, T0, from) {
  const lw = EL.logoW, k = lw / LOGO_PNG.w, lx = W / 2 - lw / 2, ly = EL.logoY - LOGO_PNG.h * k / 2;
  const target = { x: lx + LOGO_PNG.rx * k, y: ly + LOGO_PNG.ry * k, r: LOGO_PNG.rr * k };
  const m = outCubic(prog(t, T0, T0 + .7));
  if (m < 1) ring(lerp(from.x, target.x, m), lerp(from.y, target.y, m), lerp(from.r, target.r, m), { spin: (1 - m) * -1.2, glow: .25 * (1 - m) });
  const a = prog(t, T0 + .45, T0 + .8);
  if (a > 0) { g.save(); g.globalAlpha *= a; g.drawImage(LOGO, 0, 0, LOGO_PNG.w, LOGO_PNG.h, Math.round(lx), Math.round(ly), Math.round(lw), Math.round(LOGO_PNG.h * k)); g.restore(); }
  text(FMT === '9x16' ? S.claim : S.claim.replace('\n', ' '), W / 2, EL.claimY, EL.claimPx, t, T0 + E.claim, { w: 800, st: .07 });
  text(S.webinar, W / 2, EL.webY, EL.webPx, t, T0 + E.webinar, { col: SOFT, st: .03 });
  const cu = prog(t, T0 + E.cta, T0 + E.cta + .5);
  if (cu > 0) {
    const bw = Math.round(textW(S.cta, EL.ctaPx) + EL.ctaPx * 2.2), bh = Math.round(EL.ctaPx * 2.3), e = cu >= 1 ? 1 : outBack(cu, 1.4);
    g.save(); g.translate(W / 2, EL.ctaY); g.scale(e, e); g.globalAlpha *= clamp(cu * 2);
    g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = BLUE; g.fill(); g.restore();
    text(S.cta, W / 2, EL.ctaY, EL.ctaPx, t, T0 + E.cta + .1, { st: 0 });
  }
  text(S.url, W / 2, EL.urlY, EL.urlPx, t, T0 + E.url, { w: 600, col: SOFT, st: 0 });
}

// ---------- Bild ----------
function draw(t) {
  begin();
  const sceneA = 1 - prog(t, T.solOut, T.solOut + .4);
  withA(sceneA, () => {
    card(t); content(t); modules(t);
    text(L.sol, W / 2, L.solY, L.solPx, t, T.sol, { w: 800, st: .06, tOut: T.solOut, acc: BLUE });
  });
  // Ring: fliegt von oben ins Logo-Feld der Anzeige, bleibt bis zur Endkarte stehen
  if (t >= T.ring[0] && t < T.end) {
    const [r0, r1] = T.ring, ru = outCubic(prog(t, r0, r1)), landed = prog(t, r1, r1 + .5);
    ring(L.tileX, lerp(L.tileY - H * .4, L.tileY, ru), L.ringR * (1 + .6 * (1 - ru)), { intro: prog(t, r0, r0 + .5), spin: (1 - ru) * 3.2, glow: .3 + .5 * (1 - landed) });
  }
  if (t >= T.end) endCardD(t, T.end, { x: L.tileX, y: L.tileY, r: L.ringR });
}
mount(draw);
