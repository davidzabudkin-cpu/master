---
name: web-motion-3d-leicht
description: Leichtgewichtige Web-Motion für REMIRA-Seiten: Scroll-Bühnen, Einblend-Animationen, der REMIRA-Ring in Three.js mit Handy-Fallback, Performance-Budget und prefers-reduced-motion. Nutzen, wenn eine Seite oder ein HubSpot-Modul Scroll-Effekte, 3D, Maus-Reaktion oder ein Signature-Element bekommt, bei Ruckeln, schlechtem Lighthouse-Wert oder wenn 3D auf dem Handy zu schwer ist.
---
# Web-Motion und 3D, leicht

Ergänzt `website` (premium-interaktion, buehnen-scroll, mobile-und-tempo). Neu hier: Budget, ein fertiges Ring-Modul mit Fallback, Scroll-Muster ohne schwere Bibliothek. Code in `code/`: `reveal.js`, `ring3d.js`, `ring-fallback.css`.

## 1. Rangfolge der Technik (immer die leichteste, die reicht)
1. CSS (`transform`, `opacity`, `animation-timeline: view()` mit `@supports`), 0 KB.
2. `IntersectionObserver` plus CSS-Klassen (`reveal.js`), unter 1 KB.
3. Canvas 2D für Partikel, Raster, Linien.
4. Three.js nur für das Signature-Element (Ring), geladen erst nach dem ersten Bild.
5. Scroll-Bibliothek (Lenis) nur für Bühnen mit gekoppelter Kamera, nie als Pflicht. Kein Scroll-Hijacking, kein erzwungenes Einrasten am Handy.
Keine Animationsbibliothek ohne klare MIT/ISC/Apache-Lizenz und feste Version. GSAP steht nicht unter MIT, deshalb hier nicht verwendet (bei Bedarf Lizenz mit der Rechtsabteilung klären).

## 2. Performance-Budget (Seite mit Motion)
| Wert | Grenze |
|---|---|
| Lighthouse mobil Performance | ≥ 90 (Start, Commerce, Produkt, Kontakt) |
| LCP mobil | ≤ 2,5 s; Hero-Bild mit `fetchpriority="high"`, Größe ≤ 250 KB |
| CLS | < 0,1 (Platz für Canvas und Bilder per `aspect-ratio` reservieren) |
| INP | < 200 ms |
| JS gesamt für Motion | ≤ 60 KB gzip ohne Three.js; Three.js (Modul, nur Ring) ≤ 140 KB gzip, lazy |
| Gesamtgewicht Erstaufruf mobil | ≤ 1,5 MB |
| Bildrate | Median ≤ 17 ms je Frame mit 4-fach CPU-Drossel, 0 Frames über 34 ms |
| Animierte Eigenschaften | nur `transform`, `opacity`, `filter` auf kleinen Flächen |
Messen: Lighthouse mobil (Playwright oder CLI), Performance-Trace mit CPU-Drosselung. Messwerte in den Bericht.

## 3. Einblenden und Staffeln
`reveal.js`: Elemente mit `data-reveal` erhalten `.is-in`, sobald 15 % sichtbar sind, und Staffel per `--i`. Der Endzustand ist ohne JavaScript und bei reduzierter Bewegung sichtbar. Eintritt 0,6 s `cubic-bezier(.16,1,.3,1)`, Aufstieg 24 px, Staffel 70 ms, einmal ausgelöst, kein Rückspiel beim Hochscrollen.

## 4. Scroll-Bühne (sticky)
- Bühne = Abschnitt mit `height: 300svh`, innen `position: sticky; top: 0; height: 100svh`. Fortschritt `p = clamp(scrollY - top, 0, h - vh) / (h - vh)`, per `requestAnimationFrame` und passivem Scroll-Listener.
- Pro Bühne 3 Zustände (Chaos, Ordnung, Ergebnis), Text steht still in seinem Zustand, nur das Bild wandert. Höhen mit `svh`, nie `vh` (Adressleiste am iPhone).
- Am Handy höchstens eine Bühne pro Seite und nur 2 Wischer lang; ohne Scroll-Kopplung, wenn `prefers-reduced-motion`.
- Zwischen Zuständen nie mehr als zwei Ebenen gleichzeitig sichtbar.

## 5. REMIRA-Ring in 3D (`ring3d.js`)
- Sechs Segmente in den Ringfarben, flach extrudiert, Licht: ein Key-Light plus Umgebungslicht, ohne Schatten, ohne Nachbearbeitung (kein Bloom).
- Reaktion: Neigung zur Maus ±8° mit Lerp 0,08; am Handy Neigung durch Scroll-Fortschritt (Rotation um die Z-Achse bis 60°).
- Start erst nach dem ersten Bild (`requestIdleCallback`), nur wenn sichtbar (`IntersectionObserver`), pausiert bei Tab-Wechsel und aus dem Blick.
- Pixelverhältnis `min(devicePixelRatio, 2)` am Desktop, 1,5 am Handy; Canvas-Größe nur bei echter Breitenänderung neu setzen.
- Die Geometrie im Code ist ein Platzhalter. Die endgültige Form kommt aus der Original-Logo-SVG (SVGLoader, `ExtrudeGeometry`); Ring und Logo nie nachzeichnen.

## 6. Handy-Fallback (Pflicht)
`ring3d.js` startet nur, wenn alle Bedingungen gelten: WebGL verfügbar, Breite ≥ 768 px, `deviceMemory` fehlt oder ≥ 4, kein `saveData`, keine reduzierte Bewegung. Sonst bleibt das vorhandene Bild (`<picture>` mit AVIF/WebP-Ring-Standbild) oder die CSS-Animation aus `ring-fallback.css` (Segmente drehen einmal beim Einblenden, danach Stand). Am Handy entscheidet die Kontrolle in Lighthouse: Three.js darf dort nie geladen werden.

## 7. Reduzierte Bewegung
`@media (prefers-reduced-motion: reduce)`: alle Animationen und Übergänge aus, Endzustand, keine Videos, kein Three.js. Auch live umschaltbar (Change-Event auf `matchMedia`).

## 8. Maus-Effekte (nur Desktop, `@media (hover: hover) and (pointer: fine)`)
Magnetischer Knopf 6 bis 12 px Zug (Inhalt doppelt), Tilt-Karte ±6°, Spotlight-Verlauf folgt der Maus mit Lerp 0,08. Jeder Effekt hat am Handy einen ruhigen Zustand; Fließtext wird nie bewegt.

## 9. Prüfen (je Seite)
- Viewport 1440, 390, 360: keine seitliche Scrollbar, kein abgeschnittener Text, Touch-Ziele ≥ 44 px.
- Lighthouse mobil und Desktop; `prefers-reduced-motion` per Emulation; Konsole fehlerfrei.
- Frame-Zeiten mit CPU-Drossel; Three.js im Netzwerk-Tab am Handy nicht geladen.
- Lizenzen im README der Seite: three (MIT), lenis (MIT), jeweils feste Version.
