// render-frames.js (eigener Code, keine Abhängigkeiten). Bewegungsunschärfe aus Teilbildern statt CSS-Blur.
// Prinzip: pro Ausgabebild mehrere Zeitpunkte innerhalb des Verschlusses zeichnen und zum Mittel verrechnen.
// Alle Zeiten sind Sekunden; draw(ctx, t) muss eine reine Funktion der Zeit sein (siehe motion-core.js).

export const FPS = 60;

// Anzahl Teilbilder nach Tempo: Weg je Ausgabebild (px) / Teilbilder soll höchstens 6 px sein,
// sonst entstehen Geisterkopien. Untergrenze 5 (auch im Halt, glättet Kanten), Obergrenze 32.
export function subframeCount(pxPerFrame, maxStep = 6, min = 5, max = 32) {
  return Math.min(max, Math.max(min, Math.ceil(Math.abs(pxPerFrame) / maxStep)));
}

// Zeitpunkte der Teilbilder um die Bildzeit t. shutter = Anteil der Bilddauer, in dem belichtet wird (0.85 ist ein guter Start).
export function subframeTimes(t, n, fps = FPS, shutter = 0.85) {
  const span = shutter / fps, out = [];
  for (let i = 0; i < n; i++) out.push(t + ((i + 0.5) / n - 0.5) * span);
  return out;
}

// Läuft in Canvas 2D: zeichnet n Teilbilder in einen Hilfs-Canvas und mittelt sie laufend in ctx.
// Laufendes Mittel per drawImage mit globalAlpha 1/(i+1) (setzt deckende Teilbilder voraus, also Hintergrund mitzeichnen).
export function renderBlurred(ctx, scratch, draw, t, n, fps = FPS, shutter = 0.85) {
  const sctx = scratch.getContext('2d');
  subframeTimes(t, n, fps, shutter).forEach((tt, i) => {
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    draw(sctx, tt);
    ctx.globalAlpha = 1 / (i + 1);
    ctx.drawImage(scratch, 0, 0);
  });
  ctx.globalAlpha = 1;
}

// Zeitanzeigen (Uhr, Zähler) nie aus der Teilbild-Zeit lesen, sonst verschmieren die Ziffern: Bildzeit durchreichen.
export const frameTime = (frame, fps = FPS) => frame / fps;
