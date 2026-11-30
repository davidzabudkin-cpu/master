# Spot B „Haben Sie den noch in M?“ (Prototyp v1, 26.11.2026)

Filial-App: einfache Kundenfrage, langer Weg (Lager, 3 Programme), Kunde geht; mit der App steht der Bestand jeder Filiale in Sekunden auf dem Handy, Click & Reserve. Produkt: App für Mobile Store Management. CTA: persönliche Demo. 17,9 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1.

## Storyboard (Ist-Stand)
| Zeit (s) | Zweck | Bild | Text im Bild | Ton |
|---|---|---|---|---|
| 0,05–3,56 | Hook | Weiße Sprechblase, Kunden-Icon, ab 0,62 Stoppuhr (zählt 0:01 … 0:05 auf dem Beat) | „Haben Sie den noch in M?“ / „Got this one in M?“ | Stoppuhr-Ticks auf dem Beat, leises Marimba-Arpeggio H-Moll |
| 3,66–6,7 | Agitation | Satz → Lager → Mitarbeiter läuft ins Lager, Stoppuhr rast rot bis 2:40 → Fenster Kasse, Warenwirtschaft, Tabelle stapeln sich → Kunde wird blass, geht, rote Tür | „3 Programme. Kunde wartet.“ / „3 programs. Customer waits.“ | Groove (Kick, Rimshot, Ticks als 16tel im Zeitraffer), Fenster-Plopps, Türglocke |
| 6,7–7,59 | Wendung | Rest auf 28 % abgedunkelt, REMIRA-Ring fliegt ein, landet auf Beat 8 | | Drums stoppen, Riser |
| 7,59–13,15 | Auflösung | Handy baut sich um den Ring auf (Ring = App-Kopf), Kapuzenpulli + „M“ → Blase „In M?“ → Timer-Chip 0:00 → 0:03 → „M: 2 Stück · Filiale Nord“ → Satz → Tipp „Reservieren?“ → grün „Reserviert“ | „In M?“ · „Bestand jeder Filiale. Eine App.“ / „Every store's stock. One app.“ | Einsatz D-Dur auf der Landung, 3 Timer-Ticks, Antwort-Ding, Tipp, Bestätigung |
| 13,48–17,9 | CTA | Ring fährt deckungsgleich ins Original-Logo, Kampagnenzeile, Button, remira.com | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ / „Book your personal demo“ | Drums stoppen, D-Dur + Marimba-Lauf klingen aus |

Planung und Gates: `STORYBOARD.md`. Belege: `../../recherche/01-remira-website.md` 1.4 und 2.1 („Bestandsabfrage anderer Filialen, Click & Reserve“, „Mitarbeitende zwischen verschiedenen Anwendungen wechseln“).

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs     # Zeiten → plan/cues.json + Lesezeit DE/EN
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 0.6 4.9 6.65 7.4 9.6 11.8 16.5 && python tools/sheet.py cache/sheet-9x16.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-B-Haben-Sie-den-in-M-DE-9x16-v1" --audio cache/audio/master.wav
```
Formate: `--variant 9x16 | 16x9 | 1x1`. Sprache: `--lang de | en`. `src/kit.js` unverändert aus A; eigene Bausteine in `src/main.js` (Sprechblase, Stoppuhr mit festen Ziffernzellen, Programmfenster, Handy, Timer-Chip).

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (Hook DE 6 Wörter 3,41 s, Lösung 5 Wörter 3,0 s knapp)
- Ton (gemessen, nicht angehört): gesamt −16,5 LUFS, True Peak −1,4 dBFS; Intro −21,0, Problem −16,3, Break −28,0, Lösung −15,2, Ausklang −21,9 LUFS
- Standbilder: DE 9:16, 16:9, 1:1 und EN 9:16, 1:1, 16:9 angesehen; gestapelte Fenster verdeckten ihre Namen → Namen in die Titelleiste, Versatz > Leistenhöhe; Mitarbeiter hält vor dem Lager an
- Reels-Sicherheitszone 9:16: alles Wichtige zwischen y 230 und 1660

## Offen
- Hook hat 6 Wörter (Regel: höchstens 5). Wortlaut aus dem Konzept beibehalten; kürzere Variante „Den noch in M?“ möglich
- Lösungssatz gekürzt: „Beratung am Regal.“ fehlt (8 Wörter hätten den Spot auf über 19 s gebracht)
- „0:03“ gegen „2:40“ ist Inszenierung, keine belegte Zahl; „M: 2 Stück“, „Filiale Nord“ sind erfundene Bildbeispiele. Freigabe durch Marketing
- CTA: Demo gewählt. Alternative belegt (nur DE): Webinar-Aufzeichnung „Digitales Filialmanagement im Einzelhandel: Kundenzufriedenheit dank App“ (24.11.2025, `/de/webinar-digitales-filialmanagement`)
- EN-Texte („Got this one in M?“, „3 programs. Customer waits.“, „Inventory“, „North store“) vor Freigabe prüfen
- 16:9 wirkt im Problem-Teil etwas leer in der Mitte; Handy dort eher klein
