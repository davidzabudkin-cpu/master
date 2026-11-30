# Spot H „Webinar · Vom Warenchaos zur Klarheit“ (Prototyp v1, 26.11.2026)

Webinar-Spot für REMIRA Commerce (Warenwirtschaft + POS) und **Baukasten für jedes künftige Webinar**. Langfassung v2: DE 16,9 s, EN 18,1 s (v1: 15,3 s); Kurzfassung 6,0 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1. Storyboard (Ist-Stand): `STORYBOARD.md`.

Fakten (remira.com/de/webinar-vom-warenchaos-zur-klarheit, per curl am 26.11.2026 geprüft): „Kostenfreies Webinar: Vom Warenchaos zur Klarheit“, „Donnerstag, 25. Februar 2027 | 10:00 - 11:00 h“, Online-Webinar, Kern: „schlanke, vernetzte Warenwirtschaft und ein benutzerfreundlicher POS“. Achtung: die Seite sagt „für die o.g. Zielgruppe kostenfrei“, die Startseite nannte am 26.11. noch einen alten Termin (26. November).

## Dateien
| Datei | Dauer |
|---|---|
| `REMIRA-Commerce-Spot-H-Webinar-Warenchaos-<DE|EN>-<9x16|16x9|1x1>-v2.mp4` | **aktuell:** DE 16,9 s, EN 18,1 s |
| `REMIRA-Commerce-Spot-H-Webinar-Warenchaos-<DE|EN>-<9x16|16x9|1x1>-v1.mp4` | 15,3 s (Infokarte zu kurz lesbar, ersetzt durch v2) |
| `REMIRA-Commerce-Spot-H-Webinar-Warenchaos-<DE|EN>-<9x16|16x9|1x1>-6s-v1.mp4` | 6,0 s (Bumper/Erinnerung) |

## Neues Webinar = nur `src/texte.js` ändern
Block `WEBINAR`: `meta` (Punkte der Termin-Zeile: Webinar, Datum, Uhrzeit, kostenlos), `title` (Akzent mit `*…*`), `sub` (Unterzeile), `cta` (Button), `cutClaim` (Termin für die 6-s-Endkarte, höchstens 5 Wörter). Optional `hook`.
Das Layout passt sich an: Titel wird nach gemessener Breite ausgeglichen umbrochen (9:16 bis 3 Zeilen, sonst 2) und notfalls verkleinert; Termin-Zeile erst einzeilig (Schrift bis 85 %), sonst zwei ausgeglichene Zeilen, Umbruch nur zwischen Punkten; Unterzeile bis 2 Zeilen; Kartenbreite = gemessene Textbreite + Rand. Danach Lesezeit prüfen (unten). Muss die Karte länger stehen: in `src/data.js` → `full()` die Beat-Zahl für `end` je Sprache erhöhen (1 Beat = 0,571 s), `DURATION` rechnet sich mit; Musik folgt automatisch aus den Cues.

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs                     # Langfassung → plan/cues.json (DE), plan/cues-en.json (EN) + Lesezeit inkl. Fenster „card“
VIDEO_CUT=6 node tools/dump_cues.mjs && VIDEO_CUT=6 VIDEO_LANG=en node tools/dump_cues.mjs   # Kurzfassung → plan/cues-6.json
python tools/mix.py cache/audio/mix-v2-de.wav plan/cues.json && python tools/master.py cache/audio/mix-v2-de.wav cache/audio/master-v2-de.wav
python tools/mix.py cache/audio/mix-v2-en.wav plan/cues-en.json && python tools/master.py cache/audio/mix-v2-en.wav cache/audio/master-v2-en.wav   # EN ist länger: eigener Master
python tools/mix.py cache/audio/mix-6.wav plan/cues-6.json && python tools/master.py cache/audio/mix-6.wav cache/audio/master-6.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1.4 3.3 5.0 8.0 15.2 && python tools/sheet.py cache/sheet.jpg cache/stills/9x16-de-*.jpg
VARIANT=9x16 VIDEO_CUT=6 node tools/stills.mjs cache/stills .9 1.7 3.0 5.9           # Kurzfassung (Dateien *-c6-*)
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-H-Webinar-Warenchaos-DE-9x16-v2" --audio cache/audio/master-v2-de.wav
node src/render.js --variant 9x16 --lang en --out . --name "REMIRA-Commerce-Spot-H-Webinar-Warenchaos-EN-9x16-v2" --audio cache/audio/master-v2-en.wav
node src/render.js --variant 9x16 --lang de --cut 6 --out . --name "REMIRA-Commerce-Spot-H-Webinar-Warenchaos-DE-9x16-6s-v1" --audio cache/audio/master-6.wav
```
Kurzfassung: eigene Zeittabelle `cut6()` in `src/data.js`, im Browser über `?cut=6`, im Renderer `--cut 6` (kleine Ergänzung in `src/render.js`, Rest der Vorlage unverändert; `src/kit.js` unverändert).

## Musik
Eigener Track: 105 BPM, G-Moll → B-Dur, Leitinstrument gezupfte Gitarren-Plucks (Karplus-Strong), Kick, Rimshot, Hats, Bass; keine Claps, keine Flächen. Karton-Klonks leise (Fallen und Einrasten, beim Sortieren mit steigender Tonhöhe). Riser vor dem Ring, B-Dur-Strum auf der Landung, Drums stoppen beim Logo.

## Messwerte v2 (Langfassung)
- Lesezeit (2,5 Wörter/s + 1 s): alle Fenster ok, DE und EN, neu auch das gemeinsame Fenster „card“ (Titel + Termin + Unterzeile stehen zusammen): DE 15 Wörter, 7,52 s sichtbar, nötig 7,0 s; EN 19 Wörter, 8,66 s sichtbar, nötig 8,6 s
- Länge in ganzen Beats: Logo DE auf Beat 18 (12,57 s), EN auf Beat 20 (13,71 s); Musik gleicher Track, B-Dur-Groove läuft entsprechend länger
- Ton (gemessen, nicht angehört): DE −16,1 LUFS, True Peak −1,4 dBFS; Intro −21,5, Sortieren −15,0, Karte −15,5, Endkarte −22,4 LUFS. EN −16,1 LUFS, True Peak −1,5 dBFS; Intro −21,7, Sortieren −15,2, Karte −15,5, Endkarte −23,5 LUFS. Riser-Pause vor dem Ring ca. −28 dB RMS (bewusst leise)

## Messwerte v1 / Kurzfassung (unverändert)
- v1 (15,3 s): Lesezeit je Fenster ok, Karte gesamt zu knapp (DE und EN 5,8 s sichtbar, nötig DE 7,0 s, EN 8,6 s), deshalb v2
- Ton v1 (gemessen, nicht angehört): −16,2 LUFS, True Peak −1,4 dBFS
- Kurzfassung 6 s: Lesezeit DE/EN ok; −16,2 LUFS, True Peak −1,2 dBFS; Intro −21,5, Groove −15,2, Ausklang −17,5 LUFS
- Reels-Sicherheitszone 9:16: Inhalt zwischen y 230 und 1660

## Offen
- EN-Langfassung ist mit 18,1 s länger als gewünscht (16,5–17 s): bei 19 Wörtern auf der Karte geht es mit der Lesezeit-Regel nicht kürzer. Kürzere EN-Texte (z. B. Unterzeile „Inventory and POS in one system“) würden ca. 1 s sparen
- Freigabe Marketing: Hook „Warenchaos?“, Unterzeile „Warenwirtschaft und Kasse in einem System“ (eigene Verdichtung, auf der Seite: „vernetzte Warenwirtschaft und benutzerfreundlicher POS“), „kostenlos“ (Seite: kostenfrei für die genannte Zielgruppe), Kampagnenzeile
- Kurzfassung weicht von der Spot-Regel ab: Endkarte zeigt den Termin statt der Kampagnenzeile (in 6 s passt beides nicht lesbar)
- **EN nur sinnvoll, wenn es einen EN-Termin gibt**: auf remira.com gibt es keine EN-Webinare, das Webinar ist deutsch. EN ist reiner Übersetzungs-Vorschlag („From stock chaos to clarity“, „Merchandise management and POS in one system“, „10:00 CET“, „free“, „Save your seat“)
- Startseite remira.com zeigt einen alten Termin für dieses Webinar (klären)
