# Spot D „Ehrliche Stellenanzeige“ (Prototyp v1, 26.11.2026)

Plattform gesamt (Kasse, Warenwirtschaft, Filial-App), LinkedIn-nativ, Humor. Eine generische Stellenanzeige „Gesucht: Filialleitung (m/w/d)“ listet ehrlich den Filialalltag auf, die Aufgaben werden durchgestrichen, der REMIRA-Ring übernimmt das Logo-Feld der Anzeige: „Oder ihr gebt eurem Team ein System.“ CTA: Webinar „Vom Warenchaos zur Klarheit“ (25.02.2027, 10–11 Uhr, kostenfrei, laut `/de/webinar-vom-warenchaos-zur-klarheit`; Startseiten-Teaser nennt noch den 26.11., veraltet). 22,7 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1.

## Storyboard (Ist-Stand)
Siehe `STORYBOARD.md` (Tabelle mit Zeiten, Bild, Text, Ton). Kurz:
| Zeit | Zweck | Bild / Text |
|---|---|---|
| 0,1–2,4 | Hook | Anzeigen-Karte „Gesucht: Filialleitung (m/w/d)“ |
| 2,4–12,6 | Aufgaben | „Deine Aufgaben:“ + 4 Zeilen nacheinander, jede erst lesen lassen |
| 12,6–13,55 | Streichung | Zeilen nacheinander rot durchgestrichen, Kästchen → rotes Kreuz |
| 13,55–14,4 | Wendung | Karte abgedunkelt, Ring fliegt ins Logo-Feld der Anzeige |
| 14,4–18,2 | Auflösung | „Oder ihr gebt eurem Team ein System.“, danach Icons Kasse, Warenwirtschaft, Filial-App mit grünem Häkchen |
| 18,4–22,7 | CTA | Ring → Original-Logo, Kampagnenzeile, „Vom Warenchaos zur Klarheit · 25.02.2027“, Button „Zum Webinar anmelden“, remira.com |

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs     # Zeiten → plan/cues.json + Lesezeit DE/EN (Blöcke + Listen-Folge)
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1.5 10.8 13 16.5 18 22.6 && python tools/sheet.py cache/sheet-9x16-de.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-D-Ehrliche-Stellenanzeige-DE-9x16-v1" --audio cache/audio/master.wav
```
Formate: `--variant 9x16 | 16x9 | 1x1`. Sprache: `--lang de | en`.

## Unterschiede zur Vorlage A
- `src/main.js`: Anzeigen-Karte mit gemessenem Layout (Zeilenumbruch nach Textbreite, Titel und Lösungssatz auf Kartenbreite eingepasst, Block in der sicheren Zone zentriert); eigene Endkarte `endCardD()` = Aufbau von `kit.endCard` plus Webinar-Zeile über dem Button (lädt das Original-Logo-PNG selbst; `kit.js` unverändert)
- `src/data.js`: zusätzlich `E` (Endkarten-Zeiten) und `SEQ` (Listen-Folge); `tools/dump_cues.mjs` prüft auch, dass jede Aufgabe ihre Lesezeit bekommt, bevor die nächste kommt, und zählt „·“ nicht als Wort
- `tools/mix.py`: eigener Track 100 BPM, F-Dur, Klavier-Stabs, gebrochener Beat, Marker-Striche
- Icons light: storefront, square, cash-register, warehouse, device-mobile; bold: x, check (Plättchen)

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (Hook 2,25/2,20 s; Liste 10,2/10,2 s; Satz DE 3,8/3,8 s; Kampagnenzeile 3,6/3,4 s; Webinar-Zeile 3,05/3,0 s; jede Aufgabe vor der nächsten gelesen). Knapp auf Kante, keine Reserve
- Ton (gemessen, nicht angehört): gesamt −16,4 LUFS, True Peak −1,3 dBFS; Intro −21,5, Aufgaben −16,6, Break −17,7, Lösung −15,7, Endkarte −17,9 LUFS
- Bild: Standbilder aller 3 Formate DE und EN geprüft (Kontaktbögen `cache/sheet-<format>-<de|en>.jpg`), keine Überlappungen, nichts ragt aus Karte/Button; 9:16 alles zwischen y 230 und 1660

## Offen
- Texte DE/EN freigeben (Marketing), v. a. „Erklären, warum online noch verfügbar stand“ (Umgangssprache), „(m/w/d)“, EN „Store manager“, „Explain why online said “in stock””
- Webinar ist nur auf Deutsch: EN-Fassung mit „Register for the webinar“ führt auf ein deutsches Webinar; EN-Titel „From chaos to clarity“ ist eigene Übersetzung. Empfehlung: EN-Fassung erst mit EN-Termin oder mit Demo-CTA
- Zahl „122.000 offene Stellen im Einzelhandel ohne Bewerber“ (KOFA/HDE 2024) bewusst nicht im Spot (Lesezeit), Vorschlag: im Post-Text mit Quelle
- Länge 22,7 s (Wunsch 18–22 s): die Lesezeit der vier Aufgaben bestimmt die Länge; kürzer nur mit kürzeren Aufgaben-Texten
- Plattform-Icons ohne Beschriftung (Beschriftung bräuchte weitere 2,6 s Lesezeit)
- Konzept nennt auch 4:5 und Karussell: nicht gebaut
