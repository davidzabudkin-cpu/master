// motion-core.js  (eigener Code, keine Abhängigkeiten, läuft im Browser und in Node)
// Alles ist eine reine Funktion von der Zeit t (Sekunden): deterministisch, damit Standbild und Render identisch sind.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, start, dur) => clamp((t - start) / dur);          // 0..1 im Fenster

// Cubic-Bezier wie CSS, per Newton-Verfahren
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t, Y = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    let t = x;
    for (let i = 0; i < 8; i++) { const e = X(t) - x; if (Math.abs(e) < 1e-5) break; t -= e / (dX(t) || 1); }
    return Y(clamp(t));
  };
}
export const ease = {
  expoOut: bezier(0.16, 1, 0.3, 1),        // weicher Eintritt (Standard für alles Sichtbare)
  expoIn: bezier(0.7, 0, 0.84, 0),         // Austritt, 50 bis 100 ms kürzer als Eintritt
  inOut: bezier(0.65, 0, 0.35, 1),         // Kamera, Wischer
  needle: bezier(0.95, 0, 0.05, 1),        // Nadel-Zoom (sehr schnell in der Mitte)
};
// Overshoot nur für Chips, Pillen, Knöpfe. d = Dämpfungsgrad: Überschwinger = exp(-pi*d/sqrt(1-d^2)), d=0.7 -> 4.6 %, d=0.75 -> 2.8 %, d=0.6 -> 9.5 % (zu viel).
export function spring(t, k = 14, d = 0.7) {
  if (t <= 0) return 0;
  const w = k, z = d;
  return 1 - Math.exp(-z * w * t) * (Math.cos(w * Math.sqrt(1 - z * z) * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(w * Math.sqrt(1 - z * z) * t));
}
// Staffel: Start-Zeit für Element i (30 bis 100 ms Abstand, nie alles gleichzeitig)
export const stagger = (i, base, step = 0.06) => base + i * step;

// Zähler: easen, auf ganze Zahlen runden, Tabellenziffern im CSS (font-variant-numeric: tabular-nums)
export const counter = (t, start, dur, from, to) => Math.round(lerp(from, to, ease.expoOut(prog(t, start, dur))));

// Frame-Raster: auf ganze Frames runden, damit Standbild = Render
export const snapT = (t, fps = 60) => Math.round(t * fps) / fps;
