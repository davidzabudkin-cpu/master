// glow.js (eigener Code). Glow als additive Radialverläufe in drei Größen, nie als shadowBlur auf Text.
// Farbe nur Akzent #41B6E6 oder eine Ringfarbe; Intensität 0..1. Hintergrund bleibt dunkel, der Held bleibt hell.
function rgba(hex, a) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
export function glow(ctx, x, y, r, color = '#41B6E6', k = 1) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  [[1.0, 0.10], [0.55, 0.16], [0.22, 0.30]].forEach(([s, a]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * s);
    g.addColorStop(0, rgba(color, a * k));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  });
  ctx.restore();
}
// Atmen: Faktor 1 +- 6 Prozent, Periode 2 bis 3 s: k = 1 + 0.06 * Math.sin(t * 2 * Math.PI / 2.5)
