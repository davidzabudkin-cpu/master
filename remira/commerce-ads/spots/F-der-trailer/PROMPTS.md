# Spot F „Der Trailer“ (Motion-Prototyp v1, 26.11.2026)

Kinotrailer-Parodie über Click & Collect: schwarze Tafeln, Booms, ein verlegtes Paket. Produkt: Order Management (OMS) + App für Mobile Store Management (Store App). CTA: „Persönliche Demo sichern“ / „Book your personal demo“. 25,6 s, ohne Stimme, DE + EN, 9:16, 16:9 (mit Letterbox 2,39:1), 1:1. Darsteller-Fassung (Shotliste): `STORYBOARD.md`.

## Storyboard (Ist-Stand)
| Zeit (s) | Zweck | Bild | Text im Bild (DE / EN) | Ton |
|---|---|---|---|---|
| 0,2–3,25 | Hook | Tafel, ab 1,1 s Silhouette im Lichtkegel | „Sie hatte nur einen Auftrag.“ / „She had one job.“ | leiser Boom, Bass-Ostinato C-Moll |
| 3,53–5,85 | Tafel 2 | Tafel, ab 4,35 s Handy → Laden | „Click & Collect.“ | Boom, Half-Time-Groove 90 BPM (Kick, Rim, tiefe Toms) |
| 6,2–9,85 | Problem | Tafel oben, ab 6,95 s dunkle Regale (Phosphor `package`), 7,3–9,6 s Taschenlampe sucht, landet auf leerem Fach (rot) | „Das Paket: unauffindbar.“ / „The parcel: missing.“ | Boom, Klick, tiefer Tom |
| 10,2–12,87 | Problem | Tafel, ab 10,9 s Kundin + Uhr, roter Zeiger springt im Beat | „Die Kundin: wartet.“ / „The customer: waiting.“ | Boom, Uhr-Ticks, Tom-Wirbel |
| 12,87–13,5 | Schnitt | Schwarz | | digitale Stille (gemessen: Sample-Maximum 0) |
| 13,5–14,2 | Wendung | Ring fliegt ein, landet | | leiser Aufzug, Einschlag, Groove 120 BPM Es-Dur |
| 14,5–17,2 | Lösung | Tablet „Abholung / Lagerplatz / Regal B3“, Pin leuchtet ab 15,2 s; 15,7 s zwei Silhouetten, Paket wandert hinüber, Chip „Abgeholt“ | „Abholung · Lagerplatz · Regal B3 · Abgeholt“ / „Pickup · Location · Shelf B3 · Collected“ | Marimba-Plucks, Ding, Whoosh, Bestätigung |
| 17,7–20,8 | Pointe | Ring oben, Schlusstafel | „Click & Collect, das funktioniert.“ / „Click & Collect, done right.“ | Groove |
| 21,2–25,6 | CTA | `endCard()` (Ring → Original-Logo, Kampagnenzeile, Button, remira.com) | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ | Drums stoppen, Es-Dur klingt aus |

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs     # Zeiten → plan/cues.json + Lesezeit DE/EN
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1.6 4.9 6.9 8.2 9.7 11.5 13.9 15.4 16.2 17.0 19.5 21.6 24.5 && python tools/sheet.py cache/sheet-9x16.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-F-Der-Trailer-DE-9x16-v1" --audio cache/audio/master.wav
```
Formate `--variant 9x16 | 16x9 | 1x1`, Sprache `--lang de | en`. `src/kit.js` ist unverändert aus Spot A. Eigene Bausteine in `main.js`: `tafel()` (Schriftgröße auf Breite begrenzt), Lichtkegel/Regal, Uhr, Tablet, Übergabe; Letterbox nur 16:9 (138 px).

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (knappste: Tafel 1 DE 3,05/3,00 s, Schlusstafel 3,10/3,00 s, Tablet 2,70/2,60 s, Claim 3,50/3,40 s)
- Ton (gemessen, nicht angehört): gesamt −16,1 LUFS, True Peak −1,3 dBFS; Intro −22, Trailer-Teil −16, Lösung −15,3, Ausklang −20,9 LUFS; Stille 12,87–13,5 s digital null
- Standbilder geprüft: DE 9:16, 16:9, 1:1 (13 Zeitpunkte), EN 9:16 und 1:1 (8 Zeitpunkte); behoben: Paket landete in der Kunden-Silhouette
- Fertige MP4s: 6 × 25,6 s; je ein Frame bei 16,9 s (Übergabe) aus allen 6 MP4s + Endkarte EN 16:9 geprüft; MP4 DE 9:16 −16,1 LUFS, Spitze −1,2 dBFS
- Musik-Eintrag für `../SPOT-REGELN.md` (Tabelle „Spot-Tempo“, vom Hauptagenten nachzutragen): F Der Trailer · 90 BPM Half-Time C-Moll → 120 BPM Es-Dur, Toms/Booms + Marimba-Plucks
- 9:16: alles Wichtige zwischen y 230 und 1660; 16:9: alles innerhalb der Letterbox (y 138–942)

## Offen
- Texte DE/EN freigeben (Marketing), v. a. „Sie hatte nur einen Auftrag.“ (Trailer-Ton), EN „She had one job.“ (Meme-Anspielung), „done right“
- Produktaussage prüfen: zeigt die Store App bzw. das OMS bei Click & Collect den Lagerplatz an? remira.com belegt nur Click & Collect in der App und „Integriertes Lagerverwaltungssystem“ im OMS; „Regal B3“ ist ein Bildbeispiel
- 25,6 s (Ziel ca. 20–25 s); Kürzung möglich über die Lager-Szene (−0,67 s) oder kürzere Schlusstafel nur in EN
- Darsteller-Fassung: Casting, Drehort, Model-Releases (siehe `STORYBOARD.md`)
