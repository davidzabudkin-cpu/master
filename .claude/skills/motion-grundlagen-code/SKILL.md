---
name: motion-grundlagen-code
description: Motion-Design-Handwerk als Code (60 fps, echte Bewegungsunschärfe, Cursor, Glow) für Werbespots (Canvas/Playwright/ffmpeg) und Website-Animationen: Easing mit Zahlen, Overshoot, Staffelung, Zähler, Kinetic Typography bei der der Text danach still steht, Masken- und Wischübergänge, Iris, Match-Cuts, 2D-Parallax. Nutzen, wenn eine Szene "billig", "starr", "wie eine Infografik" oder "zu hektisch" wirkt, bevor eine Animation gebaut oder bewertet wird, und bei jedem Übergang zwischen zwei Szenen.
---
# Motion-Grundlagen als Code

Ergänzt `storyboard`, `code-animation` (motion-kit) und `remira-erklaervideo`. Dieser Skill liefert Zahlen und lauffähigen Code; die Reihenfolge der Arbeit steht in `AUFTRAG.md`. Code in `code/` (ES-Module, ohne Abhängigkeiten): `motion-core.js`, `kinetic-type.js`, `transitions.js` und neu in v2 `render-frames.js` (60 fps, Bewegungsunschärfe aus Teilbildern), `cursor.js` (Zeiger mit Zögern), `glow.js`. Zahlen dazu in `references/bewegung-v2.md` (Text-Timing, Cursor, Glow, UI-Aufbau, Übergänge, Kamera, bekannte Fehler).

**v2: Renderrate ist 60 fps.** Frame-Angaben in diesem Skill sind Zeiten (2 Frames = 33 ms bei 60 fps). Unschärfe nie per CSS, sondern aus Teilbildern (Weg je Bild geteilt durch Teilbilder höchstens 6 px).

## 1. Grundsatz: alles ist eine Funktion der Zeit
`draw(ctx, t)` zeichnet das Bild für Sekunde `t`, ohne Zustand aus dem Vorbild. Dann ist Standbild gleich Renderbild, jede Szene lässt sich bei beliebigem `t` prüfen und der Render kann parallel laufen. Zeiten auf Frames runden (`snapT`). Kein `Math.random()` ohne feste Seed, kein CSS-Blur auf Text für Bewegungsunschärfe (3 bis 8 Zwischenbilder mitteln).

## 2. Easing und Dauer (Zahlen)
| Was | Kurve | Dauer |
|---|---|---|
| Eintritt sichtbarer Elemente | `expoOut` (.16,1,.3,1) | 0,45 bis 0,7 s |
| Austritt | `expoIn`, 50 bis 100 ms kürzer als der Eintritt | 0,35 bis 0,6 s |
| Text-Eintritt | `expoOut` | 0,2 bis 0,45 s, Austritt 0,15 bis 0,25 s |
| Kamera, Wischer | `inOut` (.65,0,.35,1) | 0,5 bis 0,9 s |
| Harter Zoom am Schnitt | `needle` (.95,0,.05,1) | 0,25 bis 0,4 s |
Nichts erscheint in unter 0,2 s. Nichts linear außer Rotation von Uhren und Ladekreisen. Ein Film nutzt höchstens zwei Übergangsarten.

## 3. Overshoot, Federn, Staffel
- Overshoot nur auf Chips, Pillen, Knöpfen, Häkchen: 2 bis 6 Prozent (`spring` mit Dämpfungsgrad 0,7 gibt 4,6 Prozent, 0,75 gibt 2,8). Nie auf Logo, Headline, Ring, Hero-Bild.
- Staffel 30 bis 100 ms zwischen Elementen (Wörter 60 ms, Karten 100 ms). Nie eine Gruppe gleichzeitig. Die nächste Bewegung startet bei etwa 45 Prozent der laufenden, damit nichts zwischendurch steht.
- Zähler: über mindestens 1 s easen (`counter`), Tabellenziffern, Endwert mindestens 1,5 s stehen lassen. Beim Hochzählen nur sinnvolle Sprünge, auf den Beat gelegt (siehe `b2b-ad-hooks-schnitt`).

## 4. Kinetic Typography, die still steht
Regel aus C1: sobald der Text da ist, bewegt sich nichts mehr an ihm. Das heißt:
- Eintritt: Wort für Wort, 60 ms Versatz, Blur 8 → 0 px, Aufstieg 18 → 0 px, endet exakt bei 0 (`drawLine`). Danach ganze Pixel, kein Zoom, keine Kamerafahrt unter dem Text.
- Eine Zeile erscheint, wird gelesen, dann passiert ein Bildereignis (nie beides gleichzeitig).
- Lesezeit: Zeile steht mindestens `max(1,0 s; 0,35 s × Wörter + 0,5 s)`, das entspricht 2,5 Wörtern je Sekunde plus 1 s. Bei 4 Wörtern also 1,9 s.
- Ein Schlüsselwort darf den Keyword-Flip (2 Frames zu, 2 Frames auf, Farbe wechselt) bekommen, nur einmal pro Spot.
- Textgröße im Hochformat 1080 breit: Headline 96 bis 140 px, Zeile ≥ 64 px, Chips ≥ 36 px. Hook 1 bis 5 Wörter.
- Prüfung „Text steht still“: Zeile bei `t` und `t + 0,5 s` rendern (beide nach `settledAt`), Differenz im Textrechteck muss 0 sein (Playwright `toDataURL`, Pixelvergleich).
- Kein Buchstaben-Fade, kein Bounce, kein Wackeln, kein Scramble im Ad (im Web nur bei Hover).

## 5. Übergänge (jeder braucht eine sichtbare Ursache in der alten Szene)
- **Wisch** (`wipe`): Kante in Bewegungsrichtung des Objekts in A, weiche Kante 40 px.
- **Iris** (`iris`): Kreis öffnet sich aus einem Objekt (Knopf, Ring, Punkt); B skaliert 93 → 100 Prozent. Ideal für Problem → Lösung.
- **Match-Cut** (`matchCutReady`): Form in A morpht auf Ort und Größe einer Form in B (Abweichung ≤ 1 px), dann harter Schnitt. Beispiele: Etikett → Preisschild, Karton → App-Kachel, Kreis → Ring.
- **Tragen/Schieben**: Objekt A wird zum Träger von B (Karte schiebt Liste ins Bild).
- Richtungs-Erhalt: zoomt A hinein, startet B bei etwa 0,3 und wächst weiter; Bewegung nach rechts raus heißt von links rein.
- Tempo-Spitze liegt auf dem Schnittframe, nie Geschwindigkeit 0 am Schnitt. Keine Überblendung (Deckkraft) für Wichtiges.
- Prüfen: Frames −1, 0, +1 am Schnitt in voller Größe ansehen, Pixel-Pop-Scan nach dem Render.

## 6. Tiefe in 2D (Parallax)
`parallaxLayer`: 3 bis 4 Ebenen, Versatz proportional zur Tiefe, Vordergrund 1,08 groß und bis 3 px unscharf, Hintergrund scharf. Kamera-Push nur ×1,02 bis ×1,09, mit Ease-out, nie zwei Kamerabewegungen gleichzeitig, nie unter stehendem Text. Kamera-Regel v2: Mikro-Push nur auf Ebenen ohne Text, nie zwei Kamerabewegungen gleichzeitig. Auf der Website gilt dasselbe mit `transform` in `requestAnimationFrame`, siehe `web-motion-3d-leicht`.

## 7. Das Leitobjekt: der REMIRA-Ring
Der Ring erscheint im Moment der Lösung und ordnet das Chaos. Vorher kommt er nicht vor. Er entsteht aus der Original-SVG (nie nachzeichnen), die sechs Farben wandern nacheinander ein (60 ms Staffel), dreht sich einmal um 60° mit `expoOut` und rastet ein. Danach ruhig. Chaos-Objekte (Zettel, Kartons, Etiketten) werden vom Ring angezogen und richten sich im Raster aus: Bewegung 0,6 bis 0,9 s, Staffel 40 ms.

## 8. Standbild-Pflicht vor dem Rendern
Je Szene Standbilder bei 0 %, 50 % und 100 % der Szene sowie am Textende. Prüfen: Lesbarkeit, Ausrichtung gemessen (Kanten in px aus dem Code lesen, nicht schätzen), Safe-Zone, Kontrast am schlechtesten Pixel (Text auf Hintergrund ≥ 4,5 : 1). Erst danach Vollrender.
