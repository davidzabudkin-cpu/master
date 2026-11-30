# Spot H „Webinar · Vom Warenchaos zur Klarheit“ (Prototyp v1, 26.11.2026)

Webinar-Spot für REMIRA Commerce (Warenwirtschaft + POS) und **Baukasten für jedes künftige Webinar**. 15,3 s Langfassung + 6,0 s Kurzfassung, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1. Storyboard (Ist-Stand): `STORYBOARD.md`.

Fakten (remira.com/de/webinar-vom-warenchaos-zur-klarheit, per curl am 26.11.2026 geprüft): „Kostenfreies Webinar: Vom Warenchaos zur Klarheit“, „Donnerstag, 25. Februar 2027 | 10:00 - 11:00 h“, Online-Webinar, Kern: „schlanke, vernetzte Warenwirtschaft und ein benutzerfreundlicher POS“. Achtung: die Seite sagt „für die o.g. Zielgruppe kostenfrei“, die Startseite nannte am 26.11. noch einen alten Termin (26. November).

## Dateien
| Datei | Dauer |
|---|---|
| `REMIRA-Commerce-Spot-H-Webinar-Warenchaos-<DE|EN>-<9x16|16x9|1x1>-v1.mp4` | 15,3 s |
| `REMIRA-Commerce-Spot-H-Webinar-Warenchaos-<DE|EN>-<9x16|16x9|1x1>-6s-v1.mp4` | 6,0 s (Bumper/Erinnerung) |

## Neues Webinar = nur `src/texte.js` ändern
Block `WEBINAR`: `meta` (Punkte der Termin-Zeile: Webinar, Datum, Uhrzeit, kostenlos), `title` (Akzent mit `*…*`), `sub` (Unterzeile), `cta` (Button), `cutClaim` (Termin für die 6-s-Endkarte, höchstens 5 Wörter). Optional `hook`.
Das Layout passt sich an: Titel wird nach gemessener Breite ausgeglichen umbrochen (9:16 bis 3 Zeilen, sonst 2) und notfalls verkleinert; Termin-Zeile erst einzeilig (Schrift bis 85 %), sonst zwei ausgeglichene Zeilen, Umbruch nur zwischen Punkten; Unterzeile bis 2 Zeilen; Kartenbreite = gemessene Textbreite + Rand. Danach Lesezeit prüfen (unten): bei langen Titeln ggf. `T.end` in `src/data.js` um einen Beat (0,571 s) und `DURATION` mit verschieben.

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs                     # Langfassung → plan/cues.json + Lesezeit
VIDEO_CUT=6 node tools/dump_cues.mjs && VIDEO_CUT=6 VIDEO_LANG=en node tools/dump_cues.mjs   # Kurzfassung → plan/cues-6.json
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
python tools/mix.py cache/audio/mix-6.wav plan/cues-6.json && python tools/master.py cache/audio/mix-6.wav cache/audio/master-6.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1.4 3.3 5.0 8.0 15.2 && python tools/sheet.py cache/sheet.jpg cache/stills/9x16-de-*.jpg
VARIANT=9x16 VIDEO_CUT=6 node tools/stills.mjs cache/stills .9 1.7 3.0 5.9           # Kurzfassung (Dateien *-c6-*)
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-H-Webinar-Warenchaos-DE-9x16-v1" --audio cache/audio/master.wav
node src/render.js --variant 9x16 --lang de --cut 6 --out . --name "REMIRA-Commerce-Spot-H-Webinar-Warenchaos-DE-9x16-6s-v1" --audio cache/audio/master-6.wav
```
Kurzfassung: eigene Zeittabelle `cut6()` in `src/data.js`, im Browser über `?cut=6`, im Renderer `--cut 6` (kleine Ergänzung in `src/render.js`, Rest der Vorlage unverändert; `src/kit.js` unverändert).

## Musik
Eigener Track: 105 BPM, G-Moll → B-Dur, Leitinstrument gezupfte Gitarren-Plucks (Karplus-Strong), Kick, Rimshot, Hats, Bass; keine Claps, keine Flächen. Karton-Klonks leise (Fallen und Einrasten, beim Sortieren mit steigender Tonhöhe). Riser vor dem Ring, B-Dur-Strum auf der Landung, Drums stoppen beim Logo.

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s, je Textfenster): DE und EN ok, Langfassung und Kurzfassung
- Hinweis streng gerechnet: Titel + Termin + Unterzeile zusammen 15 Wörter (EN 19) in 5,8 s; nötig wären 7,0 s (EN 8,6 s). Wirkt eher knapp, vor allem EN. Lösung bei Bedarf: Spot um 1–2 Beats verlängern (16–16,5 s)
- Ton (gemessen, nicht angehört): Langfassung −16,2 LUFS integriert, True Peak −1,4 dBFS; Intro −21,4, Sortieren −14,9, Riser-Pause −24,7, Lösung/Karte −15,3, Endkarte −22,4 LUFS. Kurzfassung −16,2 LUFS, True Peak −1,2 dBFS; Intro −21,5, Groove −15,2, Ausklang −17,5 LUFS
- Reels-Sicherheitszone 9:16: Inhalt zwischen y 230 und 1660

## Offen
- Freigabe Marketing: Hook „Warenchaos?“, Unterzeile „Warenwirtschaft und Kasse in einem System“ (eigene Verdichtung, auf der Seite: „vernetzte Warenwirtschaft und benutzerfreundlicher POS“), „kostenlos“ (Seite: kostenfrei für die genannte Zielgruppe), Kampagnenzeile
- Kurzfassung weicht von der Spot-Regel ab: Endkarte zeigt den Termin statt der Kampagnenzeile (in 6 s passt beides nicht lesbar)
- **EN nur sinnvoll, wenn es einen EN-Termin gibt**: auf remira.com gibt es keine EN-Webinare, das Webinar ist deutsch. EN ist reiner Übersetzungs-Vorschlag („From stock chaos to clarity“, „Merchandise management and POS in one system“, „10:00 CET“, „free“, „Save your seat“)
- Startseite remira.com zeigt einen alten Termin für dieses Webinar (klären)
