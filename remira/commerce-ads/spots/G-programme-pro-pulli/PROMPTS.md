# Spot G „Wie viele Programme braucht ein Pulli?“ (Prototyp v1, 26.11.2026)

Insellösungen: Ein Pulli braucht 7 Programme, REMIRA macht eines daraus. Zielgruppe IT-Leitung, Geschäftsführung. Produkt: Omnichannel Commerce Plattform. CTA: Whitepaper „Connected Commerce im stationären Handel“ (remira.com/de/whitepaper-omnichannel-commerce, EN „Connected commerce in brick-and-mortar stores“). 20,0 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1. Vorlage: `../A-das-letzte-paar`, Regeln `../SPOT-REGELN.md`.

## Storyboard (Ist-Stand)
Siehe `STORYBOARD.md` (deckt sich mit v1).

## Dateien
- `REMIRA-Commerce-Spot-G-Programme-pro-Pulli-<DE|EN>-<9x16|16x9|1x1>-v1.mp4` (je 20,0 s)
- `src/main.js`: Programmfenster (eigenes, generisches Design, keine echten Software-Logos), Pulli-Sprünge, Zähler, Ein-Fenster-Lösung, Endkarten-Ergänzung (Whitepaper-Titel unter dem Button; `kit.js` unverändert, `endCard` bekommt `url: ''`, URL wird darunter selbst gesetzt)
- `src/data.js`: Zeiten, `src/texte.js`: Texte DE/EN, `tools/mix.py`: eigene Musik

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs     # Zeiten → plan/cues.json + Lesezeit DE/EN
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1 2.4 4.4 7.9 10.2 12.1 13.2 14.2 16.2 19.9 && python tools/sheet.py cache/sheet.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-G-Programme-pro-Pulli-DE-9x16-v1" --audio cache/audio/master.wav
```

## Regeln aus diesem Spot
- Überlappende Fenster: Versatz je Fenster größer als die Titelleiste (9:16: 105 > 64 px, 16:9: 74 > 60, 1:1: 64 > 52), dann bleibt jeder Titel frei. Abdunkeln deckend (schwarze Fläche), nicht per Transparenz, sonst scheinen Fenster durcheinander
- Bevor der Ring über die Fenster fliegt, Fenstertitel und Plaketten ausblenden (sonst verdeckt der Ring Text)

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (Problem- und Lösungssatz genau auf Mindestzeit 2,6 s)
- Ton (gemessen, nicht angehört): gesamt −16,0 LUFS, True Peak −1,4 dBFS; Intro −21,5, Problem −15,6, Break −22,3, Lösung −14,9, Ausklang −18,3 LUFS
- Standbilder: alle 3 Formate DE, alle 3 Formate EN angesehen; 9:16 Inhalte zwischen y 230 und 1660

## Offen
- Texte DE/EN freigeben (Marketing): Hook „Ein Pulli. Wie viele Programme?“, „7 Programme. 7 Wahrheiten.“, „Ein Pulli. Ein System.“, Fenstertitel; EN „sweater“ (US) oder „jumper“ (UK)
- CTA EN: Vorgabe „Download the white paper“, remira.com schreibt „whitepaper“ in einem Wort; vereinheitlichen
- Bestandszahlen in den Plaketten (12, 9, 11 …) sind reine Illustration, keine Messwerte
- Zahl 7 ist dramaturgisch (6 Stationen + Abgleich), nicht belegt
- „98 % der Lieferanten per EDI“ bewusst nicht verwendet (nur mit Kundenfreigabe)
- Spot dauert 20,0 s (obere Grenze); kürzere Fassung: Abgleich-Fenster streichen (−1 s)
