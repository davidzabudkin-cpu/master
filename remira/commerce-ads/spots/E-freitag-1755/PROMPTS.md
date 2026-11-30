# Spot E „Freitag, 17:55“ (Prototyp v1, 26.11.2026)

Preisänderung kurz vor Feierabend. Produkt: Warenwirtschaft + REMIRA POS (remira.com/de/produkte/pos: „neu angelegte Artikeldaten und Preise in Echtzeit an der Kasse verfügbar“, „alle Drucklayouts bequem von der Zentrale aus gesteuert“). CTA: persönliche Demo. 17,6 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1. Plan vor dem Bau: `STORYBOARD.md`.

## Storyboard (Ist-Stand)
| Zeit | Zweck | Bild | Text im Bild | Ton |
|---|---|---|---|---|
| 0,1–2,1 | Hook | Digitaluhr „Freitag 17:55“; Satz Zeile für Zeile; nach „12 Filialen.“ ploppen 12 Filial-Kacheln (Raster 4 × 4 ohne Mitte) | „Neue Preise. 12 Filialen.“ (4 Wörter in den ersten 2 s) | Uhr-Ticken auf jedem Schlag, Pizzicato H-Moll, leise |
| 2,1–4,0 | Hook (Schluss) | | „Ab morgen.“ (rot) | Groove setzt ein: Kick, Rimshot, Ticken in Achteln statt Hi-Hat, Bass |
| 4,25–7,45 | Agitation | Mitte: Etikett 49,99 € → Rotstift-Kreis → handschriftlich 39,99 → Stapel „× 12“; Telefon-Plaketten (rot) ungeordnet auf den Kacheln; Kasse in der Mitte zeigt den alten Preis rot | „Per Hand. In jeder Filiale.“ | Papier, Stift, Telefon-Trillern, Kassen-Fehler |
| 7,45–8,2 | Wendung | Rest auf 28 % abgedunkelt, Kasse blendet aus, REMIRA-Ring fliegt in die Mitte | | Drums stoppen, nur Ticken + Riser |
| 8,2–12,85 | Auflösung | Ring = Zentrale; Preis-Chip 49,99 € wird einmal durchgestrichen → 39,99 € (blau); Kacheln werden im Uhrzeigersinn nacheinander blau (grünes Häkchen, neuer Preis) | „Preise aus der Zentrale. In Echtzeit an jeder Kasse.“ | Einsatz D-Dur auf der Landung, Preis-Ding, Welle = Pizzicato-Lauf aufwärts |
| 13,29–17,6 | CTA | Ring fährt ins Original-Logo, Kampagnenzeile, Button, remira.com | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ · remira.com | Drums stoppen, D-Dur klingt aus |

EN: „New prices. 12 stores. By tomorrow.“ · „By hand. In every store.“ · „Prices from HQ. Real time at every checkout.“ · „Book your personal demo“ (vor Freigabe prüfen).

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs     # Zeiten → plan/cues.json + Lesezeit DE/EN
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 0.4 1.2 2.6 3.9 5.0 5.6 6.3 7.2 8.3 9.5 10.0 11.7 12.6 13.6 17.4 && python tools/sheet.py cache/sheet-9x16.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-E-Freitag-1755-DE-9x16-v1" --audio cache/audio/master.wav
```
Formate: `--variant 9x16 | 16x9 | 1x1`. Sprache: `--lang de | en`.

## Aufbau
- `src/kit.js` unverändert aus Spot A (Rahmen, Ring, Endkarte)
- `src/main.js`: Uhr, Kachel-Raster (Uhrzeigersinn-Reihenfolge `CW`), Bühne in der Mitte (Etikett, Kasse), Ring + Preis-Chip; Layout je Format in `LAYOUTS`. 9:16 und 16:9 nutzen die Umbrüche aus `texte.js` (nur verkleinern, falls zu breit), 1:1 bricht zusätzlich auf die Spaltenbreite um
- `src/data.js`: Zeiten, 118 BPM, Ring landet auf Beat 12 (8,2 s), Logo auf Beat 22 (13,29 s)
- `tools/mix.py`: eigene Musik (Pizzicato per Karplus-Strong, Uhr-Ticken als Hi-Hat-Ersatz, H-Moll → D-Dur), Sounddesign
- Icons Phosphor light: storefront, phone-call, cash-register, warning-circle; bold: check (Plaketten)

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (DE-Lösungssatz 9 Wörter: 4,65 s bei 4,60 s nötig, knapp)
- Ton (gemessen, nicht angehört): gesamt −16,2 LUFS, True Peak −1,2 dBFS; Intro −20,6, Problem −15,8, Break −28,3, Lösung −15,4, Ausklang −23,1 LUFS
- Standbilder geprüft: DE alle 3 Formate, EN 9:16 und 1:1 (Kontaktbögen in `cache/`); 9:16 Inhalte zwischen y 230 und 1625

## Offen
- Texte DE/EN freigeben (Marketing), v. a. „Per Hand. In jeder Filiale.“ (Problem-Zuspitzung aus dem Konzept, keine Aussage von remira.com), EN „HQ“/„checkout“
- 12 Filialen und Preise 49,99/39,99 € sind fiktive Beispiele
- Etikettendruck aus der Zentrale (Drucklayouts) kommt im Bild nicht explizit vor, nur als Etikett im Problem
- Telefon-Plaketten bleiben bis zur Welle rot sichtbar (gewollt als „Vorher“), ggf. schon bei der Landung ausblenden
