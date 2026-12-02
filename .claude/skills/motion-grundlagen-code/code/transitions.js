// transitions.js  Masken-, Wisch-, Iris- und Match-Cut-Hilfen für Canvas 2D (Szene A und B als Funktionen drawA(ctx,t), drawB(ctx,t)).
import { ease, prog, lerp } from './motion-core.js';

// Maximal 2 Übergangsarten pro Film. Jeder Übergang braucht eine sichtbare Ursache in Szene A.
export function wipe(ctx, W, H, drawA, drawB, tA, tB, p, angle = 0.0) {
  // Kante bewegt sich mit expoInOut; weiche Kante 40 px; Richtung bleibt wie die Bewegung in A
  const e = ease.inOut(p), edge = lerp(-60, W + 60, e);
  drawA(ctx, tA);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, edge, H); ctx.clip();
  drawB(ctx, tB);
  ctx.restore();
}

export function iris(ctx, W, H, drawA, drawB, tA, tB, p, cx = W / 2, cy = H / 2) {
  // Kreis aus einem Objekt in A öffnen (cx,cy = Mitte dieses Objekts); B skaliert 93 -> 100 Prozent
  const e = ease.needle(p), maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
  drawA(ctx, tA);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, e * maxR, 0, Math.PI * 2); ctx.clip();
  const s = lerp(0.93, 1, e); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy);
  drawB(ctx, tB); ctx.restore();
}

/** Match-Cut: Form in A und Form in B haben gleiche Position und Größe; Schnitt auf dem Frame, auf dem beide deckungsgleich sind.
 *  Vorher in A die Form auf die Zielgeometrie von B morphen (rectLerp), dann hart schneiden. */
export const rectLerp = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
export function matchCutReady(a, b, tol = 1) { return ['x', 'y', 'w', 'h'].every((k) => Math.abs(a[k] - b[k]) <= tol); } // Abnahme: ≤ 1 px

/** 2D-Parallax: Ebenen mit Tiefe z (0 hinten .. 1 vorn). Kamera-Versatz cam in px, Ebene bewegt sich mit z * Faktor.
 *  Vordergrund größer und leicht unscharf, Hintergrund klein und scharf. Nur in Szenen ohne Text (Text steht still). */
export function parallaxLayer(ctx, drawLayer, z, cam, { blurMax = 3, scaleMax = 1.08 } = {}) {
  ctx.save();
  ctx.translate(-cam.x * z, -cam.y * z);
  const s = lerp(1, scaleMax, z); ctx.scale(s, s);
  ctx.filter = z > 0.7 ? `blur(${(z - 0.7) / 0.3 * blurMax}px)` : 'none';
  drawLayer(ctx); ctx.restore();
}
