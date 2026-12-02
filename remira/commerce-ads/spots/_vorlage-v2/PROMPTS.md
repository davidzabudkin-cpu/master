# Vorlage v2 für Commerce-Spots (02.12.2026)

Kopie von Spot A v1 (`main.js` ist nur Beispiel) mit Kit v2. Neuer Spot: Ordner kopieren (`tar` ohne `*.mp4`, `cache`), dann `src/main.js`, `src/data.js`, `src/texte.js`, `tools/mix.py`, `plan/` neu.

## Neu im Kit v2 (`src/kit.js`)
- **60 fps** (`FPS`), rendern mit `--fps 60`
- **Bewegungsunschärfe aus Teilbildern:** `mount(draw, { sub })` zeichnet je Ausgabebild `sub` Zeitpunkte (Standard 10, URL `?sub=`) und mittelt sie. `draw(t)` muss eine reine Funktion der Zeit sein
- **`FRAME_T`:** Bildzeit für Uhren und Zähler (nicht die Teilbild-Zeit), sonst verschmieren Ziffern
- **Text-Einlauf:** Wort für Wort (60 ms), Unschärfe 10 → 0 px, Anstieg 18 px, `expoOut` 0,42 s, danach steht der Text auf ganzen Pixeln
- **`cursor(t, stations)`:** Zeiger im Bogen, Hover, Zögern (`hesitate`), Klick mit Druck und Welle; gibt den Zustand zurück, damit das Bild auf den Klick antwortet
- **`glow(x, y, r, color, k)`:** drei additive Radialverläufe (nur Akzent oder Ringfarbe)
- **Kurven:** `expoOut`, `expoIn`, `inOut`, `spring` (≈ 4 % Überschwingen, nur Karten, Chips, Knöpfe)
- **Safe-Zonen:** `SAFE` je Format, `window.safeCheck()` meldet Textrechtecke außerhalb; Standbilder mit `SAFE=1` zeigen die Zone rot

## Befehle
```
export PLAYWRIGHT_DIR=/opt/node22/lib
VARIANT=16x9 node tools/stills.mjs cache/board 0.5 1.8 4 8 10 15        # Standbilder (SUB=10 Standard, SAFE=1 zeigt Zone)
python tools/board.py plan/board-16x9.json plan/STORYBOARD-16x9.png      # visuelles Storyboard aus Standbildern
node tools/dump_cues.mjs                                                 # Zeiten → plan/cues.json + Lesezeit
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
node src/render.js --fps 60 --variant 16x9 --lang de --out . --name "REMIRA-Commerce-Spot-X-…-DE-16x9-v2" --audio cache/audio/master.wav
```
Ablauf und Abnahme: Skill `motion-ablauf`, `teuer-check/references/abnahme-v2.md`, Storyboards `../../STORYBOARDS-v2.md`, Regeln `../SPOT-REGELN.md`.
