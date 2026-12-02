// kinetic-type.js  Canvas-Text, der einläuft und dann STEHT (kein Drift, kein Zoom, ganze Pixel).
import { ease, prog, clamp } from './motion-core.js';

/** Wortweise Blur-Einblendung: jedes Wort startet 60 ms nach dem vorigen, 0.45 s Eintritt, danach unverändert.
 *  words: ['Ein','Laden.']; layout: {x,y,size,font,color}. t in Sekunden relativ zum Start der Zeile. */
export function drawLine(ctx, words, t, { x, y, size, font = '700 {s}px "Source Sans 3"', color = '#fff', accentIndex = -1, accent = '#41B6E6', step = 0.06, dur = 0.45, rise = 18 }) {
  ctx.save();
  ctx.font = font.replace('{s}', size); ctx.textBaseline = 'alphabetic';
  const gap = ctx.measureText(' ').width;
  const widths = words.map((w) => ctx.measureText(w).width);
  let cx = Math.round(x);
  words.forEach((w, i) => {
    const p = ease.expoOut(prog(t, i * step, dur));        // 0..1, danach exakt 1
    if (p > 0) {
      ctx.globalAlpha = p;
      ctx.filter = p < 1 ? `blur(${(1 - p) * 8}px)` : 'none';
      ctx.fillStyle = i === accentIndex ? accent : color;
      // Endposition ist ganzzahlig, Versatz verschwindet vollständig (p = 1 -> 0 px)
      ctx.fillText(w, cx, Math.round(y) + (1 - p) * rise);
    }
    cx += Math.round(widths[i] + gap);
  });
  ctx.restore();
}

/** "Text steht still"-Test: gleiche Zeile an t und t+Δ rendern, Pixeldifferenz muss 0 sein, sobald alles eingelaufen ist.
 *  Aufruf im Playwright-Test: const d = diff(ctxA, ctxB) === 0 */
export function settledAt(wordCount, step = 0.06, dur = 0.45) { return (wordCount - 1) * step + dur; }

/** Keyword-Flip: Wort staucht in 2 Frames auf 0 Höhe, Farbwechsel, öffnet in 2 Frames. Nur für ein Schlüsselwort pro Spot. */
export function flipScale(t, at, fps = 60) {
  const f = 2 / fps, d = t - at;
  if (d < 0) return 1; if (d < f) return 1 - d / f; if (d < 2 * f) return (d - f) / f; return 1;
}
