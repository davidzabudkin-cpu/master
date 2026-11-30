# Spot H „Webinar · Vom Warenchaos zur Klarheit“: Storyboard (Ist-Stand v2)

> v2: Infokarte steht länger (Titel + Termin + Unterzeile zusammen lesbar). Zeiten unten bis 5,7 s gleich; danach DE: Karte bis 12,1 s, Logo 12,57 s, Ende 16,9 s; EN: Karte bis 13,3 s, Logo 13,71 s, Ende 18,1 s. Tabelle zeigt v1 (15,3 s).

Zweck: Anmeldungen zum kostenlosen Webinar (Warenwirtschaft + POS). Baukasten für jedes künftige Webinar. Ohne Stimme, ohne Ton verständlich.
Fakten (remira.com/de/webinar-vom-warenchaos-zur-klarheit, am 26.11.2026 per curl geprüft): „Kostenfreies Webinar: Vom Warenchaos zur Klarheit“, „Donnerstag, 25. Februar 2027 | 10:00 - 11:00 h“, „Online-Webinar“. Referenten werden bewusst nicht genannt.

## Langfassung 15,3 s (105 BPM, Beat 0 = 2,29 s)
| Zeit | Zweck | Bild | Text im Bild | Ton |
|---|---|---|---|---|
| 0,05–1,0 | Hook | 6 Kartons (Phosphor light: T-Shirt, Sneaker, Tasche, Hoodie, Uhr, Cap) fallen nacheinander schief auf einen Haufen | ab 1,0: „Waren*chaos?*“ (Akzent Rot) | Gitarren-Arpeggio G-Moll leise, 6 leise Klonks |
| 2,31–4,0 | Ordnung | Kartons springen einzeln ins 3×2-Raster, je einer pro Achtel (nie zwei gleichzeitig) | „Warenchaos?“ steht still | Groove G-Moll, je Karton ein Klonk (steigende Tonhöhe) |
| 4,0–4,57 | Wendung | Hook blendet aus, REMIRA-Ring fliegt ein, landet über dem Raster; Raster-Ränder werden blau | | Drums stoppen, Riser |
| 4,6–5,7 | Titel | Ring + blaues Raster | Webinar-Titel „Vom Warenchaos zur *Klarheit*“ | Einsatz B-Dur (Gitarren-Strum) |
| 5,7–10,4 | Infokarte | Raster tritt zurück (Dimmen), Glas-Karte | „Webinar · 25.02.2027 · 10 Uhr · kostenlos“ (6,0), dann „Warenwirtschaft und Kasse in einem System“ (6,55) | Groove B-Dur, leiser Karten-Ton |
| 10,86–15,3 | CTA | Ring fährt deckungsgleich ins Original-Logo (`endCard()`) | „Ein Laden. Ein Bestand. *Ein System.*“ · Button „Jetzt Platz sichern“ · remira.com | Drums stoppen, Akkord klingt aus |

## Kurzfassung 6,0 s (`--cut 6`, YouTube-Bumper / Erinnerung 1 Woche vorher)
| Zeit | Bild | Text | Ton |
|---|---|---|---|
| 0,05–0,8 | Kartons fallen | ab 0,3 „Warenchaos?“ | Arpeggio leise, Klonks |
| 1,0–2,0 | Kartons ins Raster, je einer pro Sechzehntel | | Groove G-Moll |
| 2,0–2,7 | Ring fliegt von oben direkt ins Logo | | Einsatz B-Dur |
| 2,9–6,0 | Endkarte | statt Kampagnenzeile der Termin: „Webinar 25.02. *10 Uhr*“ · „Jetzt Platz sichern“ · remira.com | Drums stoppen ab 4,3, Akkord klingt aus |

## Layout je Format (Werte in `src/main.js` → `LAYOUTS`)
- 9:16: Titel oben (y 290), Ring y 585, Raster y 925, Karte y 1400 (alles zwischen y 230 und 1660)
- 16:9: Titel oben, Ring + Raster links (x 520), Infokarte rechts (x 1420, max. 760 px breit)
- 1:1: Titel oben, Ring, Raster, Karte untereinander
