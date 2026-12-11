# REMIRA Marketing Wrapped 2026 – Video (intern)

Canvas-Szenen (`src/main.js`), Texte `src/texte.js`, Takt-Raster und Szenenlängen `src/data.js` (BPM, T0, SCENES in Takten).
Formate über `--variant 9x16|16x9` (eigenes Layout je Format). Renderer `src/render.js` (eigener Code, aus `oms-video`).
In der Cloud: `PLAYWRIGHT_DIR=/opt/node22/lib` vor die node-Befehle setzen. Lokal einmal `npm install` und `npx playwright install chromium`.

## Ablauf
```
python tools/beats.py ../musik/<song>.mp3 plan/beats.json            # BPM, Downbeats, Energie je Takt
# → BPM in src/data.js eintragen, Refrain/Drop auf Szene „camp“ legen (Takt-Summe davor), Schnittbereiche wählen
python tools/cut.py ../musik/jonasblakewood-pop-upbeat-pop-upbeat-music-557611.mp3 plan/beats-jonas.json "1-39" 38 2.5 cache/audio/mix.wav   # v3: Song ungeschnitten
python tools/master.py cache/audio/mix.wav cache/audio/master.wav     # −16 LUFS, Limiter, kein loudnorm
node tools/check.mjs 9x16 0.1 && node tools/check.mjs 16x9 0.1      # Text über Text / Grafik, Safe Area 5 %, Lesezeit
node tools/stills.mjs cache/stills 9x16 scenes 0.5                   # Standbild je Szene (kurz vor dem Wechsel)
node src/render.js --variant 9x16 --out . --name "REMIRA-Marketing-Wrapped-2026-9x16" --audio cache/audio/master.wav
node src/render.js --variant 16x9 --out . --name "REMIRA-Marketing-Wrapped-2026-16x9" --audio cache/audio/master.wav
python tools/montage.py Kontaktbogen-9x16.jpg 7 300 cache/stills/9x16-0*.png
```
