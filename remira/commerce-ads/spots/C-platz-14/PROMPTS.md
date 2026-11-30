# Spot C „Platz 14“ (Prototyp v1, 26.11.2026)

Kassenschlange: Wer warten muss, geht. Produkt: REMIRA POS Check-out mit Tap2Pay, REMIRA PAYMENT. CTA: persönliche Demo. 16,1 s, ohne Stimme, DE + EN, Formate 9:16, 16:9, 1:1. Plan vor dem Bau: `STORYBOARD.md`.

## Storyboard (Ist-Stand)
| Zeit | Zweck | Bild | Text im Bild | Ton |
|---|---|---|---|---|
| 0,1–3,1 | Hook | Kasse (9:16 oben, 16:9/1:1 links), Schlange aus 14 Personen-Icons baut sich auf; letztes Icon („Sie“) wird weiß, roter Chip „14“ | „Sie sind Platz 14.“ / „You’re number 14.“ | leise gefilterte Stabs A-Moll, leise Hats (≈ −21 LUFS) |
| 3,28–6,0 | Agitation | auf Beat 2, 3, 4 legt je ein Wartender eine rote Tasche ab und geht; am ersten roter Chip „Kauf abgebrochen“ / „Sale lost“ | „Wer warten muss, geht.“ / „Waiting customers walk away.“ | Groove A-Moll (Kick, Rimshot, Offbeat-Bass, Stabs), je Abgang dumpfer Ton + Fall-Ton |
| 6,0–6,56 | Wendung | Schlange abgedunkelt (28 %), Kasse blendet aus, Ring fliegt ein und landet an ihrer Stelle (Beat 7) | | Drums stoppen, Riser |
| 6,56–11,4 | Auflösung | Zitat steht; Beat 9: Smartphone (Linie vom Ring); Beat 10: wird Kartenterminal (kontaktlos-Symbol, Chip „Tap2Pay“); Beat 11: Karte ohne Logo tippt, grünes Häkchen „Bezahlt“; Beat 12–14: Schlange löst sich in drei Stufen auf, Personen verteilen sich, je grünes Häkchen | „Der Verkauf wird dort abgeschlossen, wo die Kaufentscheidung fällt.“ (wörtlich remira.com/de/produkte/pos) / EN „The sale closes where the buying decision is made.“ | Einsatz C-Dur auf der Landung, Blip, Tipp-Piep, Ding, je Stufe ein Tick |
| 11,72–16,1 | CTA | Ring fährt ins Original-Logo, Kampagnenzeile, Button | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ / „Book your personal demo“ · remira.com | Drums stoppen, C-Dur-Stab klingt aus |

## Befehle (im Spot-Ordner)
```
export PLAYWRIGHT_DIR=/opt/node22/lib            # nur in der Cloud; lokal: npm install
node tools/dump_cues.mjs && VIDEO_LANG=en node tools/dump_cues.mjs && node tools/dump_cues.mjs   # Lesezeit DE/EN, zuletzt DE → plan/cues.json
python tools/mix.py cache/audio/mix.wav && python tools/master.py cache/audio/mix.wav cache/audio/master.wav
VARIANT=9x16 VIDEO_LANG=de node tools/stills.mjs cache/stills 1 2.9 4.5 5.8 6.4 7.3 8.2 8.8 9.3 10.6 11.2 15.9 && python tools/sheet.py cache/sheet-9x16.jpg cache/stills/9x16-de-*.jpg
node src/render.js --variant 9x16 --lang de --out . --name "REMIRA-Commerce-Spot-C-Platz-14-DE-9x16-v1" --audio cache/audio/master.wav
```
Formate: `--variant 9x16 | 16x9 | 1x1`. Sprache: `--lang de | en`. Icons (Phosphor light): user, cash-register, shopping-bag, contactless-payment, credit-card, t-shirt; bold: check, x.

## Musik
Eigener Track (`tools/mix.py`): 128 BPM, A-Moll (Am F G Em) → C-Dur (C G Am F), Leitinstrument kurze Sägezahn-Stabs, Synth-Bass auf den Offbeats, Kick/Rimshot/Hats, keine Claps, keine Flächen. Intro-Pegel über `GI` (dB) eingestellt.

## Messwerte v1
- Lesezeit (2,5 Wörter/s + 1 s): DE und EN ok (Zitat 9 Wörter: 4,84 s sichtbar, nötig 4,60 s; knapp)
- Ton (gemessen, nicht angehört): gesamt −16,2 LUFS, True Peak −1,2 dBFS; Intro −20,8, Problem −15,4, Lösung −15,2, Ausklang −20,2 LUFS
- Standbilder geprüft: DE alle 3 Formate (12 Zeitpunkte), EN alle 3 Formate (5 Zeitpunkte); behoben: Taschen zu klein, Person auf der Ring-Linie (1:1), EN-Problem-Satz in 1:1 zu breit (jetzt 113 px Rand)
- Reels-Sicherheitszone 9:16: alles Wichtige zwischen y 230 und 1660 („Sie“ unten bei y 1603)

## Offen / schwach
- Freigabe Marketing: Problem-Satz „Wer warten muss, geht.“ (Vorschlag, angelehnt an die BuyBye-Seite, kein Wortlaut), EN-Übersetzung des Zitats und aller Texte (vor Freigabe prüfen), Kampagnenzeile
- Personen-Icons in 9:16 klein (62 px, 14 Stück untereinander); die Lösung bringt viele Ereignisse in 4,8 s, Zitat ist lang: Alternative „Kassieren, wo gekauft wird.“ (Vorschlag) würde Luft schaffen
- Musik nur gemessen, nicht angehört
