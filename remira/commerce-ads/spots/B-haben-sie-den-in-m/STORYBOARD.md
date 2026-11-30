# Spot B „Haben Sie den noch in M?“ – Storyboard v1 (26.11.2026)

Produkt: App für Mobile Store Management (Filial-App). Belege (`../../recherche/01-remira-website.md`, 1.4 und 2.1):
- Problem wörtlich: „Mitarbeitende zwischen verschiedenen Anwendungen wechseln, Informationen manuell prüfen“ (`/de/produkte/mobile-store-management`)
- Lösung wörtlich: „Omnichannel-Services (Bestandsabfrage anderer Filialen, Click & Reserve, Click & Collect)“, „Umfassende Beratung“, „All-in-One-Tool für das Personal“

Ohne Stimme, ca. 17,9 s, 9:16 / 16:9 / 1:1, DE + EN. Musik 112 BPM, H-Moll → D-Dur, Marimba-Plucks + Rimshot, Stoppuhr-Ticks im Rhythmus. Raster: Beat k = 3,30 s + k × 0,536 s.

| Zeit (s) | Zweck | Bild | Text im Bild | Ton |
|---|---|---|---|---|
| 0,05–3,32 | Hook | Riesige weiße Sprechblase, Kunden-Icon darunter; ab 0,62 Stoppuhr (startet, zählt 0:01, 0:02 … auf jedem Beat) | „Haben Sie den noch in M?“ / „Got this one in M?“ | Stoppuhr-Ticks auf dem Beat, leises Marimba-Arpeggio H-Moll |
| 3,42–6,7 | Agitation | Satz → Lager erscheint, Mitarbeiter-Icon läuft ins Lager, Stoppuhr rast (Zeitraffer) bis 2:40 (rot) → drei Programmfenster stapeln sich (Kasse, Warenwirtschaft, Tabelle) → Kunde wird blass und geht, rote Tür | „3 Programme. Kunde wartet.“ / „3 programs. Customer waits.“ | Groove setzt ein (Kick, Rimshot, Ticks als Hi-Hat), Fenster-Plopps, Türglocke |
| 6,7–7,59 | Wendung | Rest abgedunkelt (28 %), REMIRA-Ring fliegt ein und landet auf Beat 8 | | Drums stoppen, Riser |
| 7,59–13,15 | Auflösung | Alte Szene weg, Smartphone baut sich um den Ring auf (Ring = App-Kopf) → kleine Blase „In M?“ → Timer-Chip zählt 0:00 → 0:03 → Antwort auf dem Handy „M: 2 Stück · Filiale Nord“ → Satz → Tipp auf „Reservieren?“ → grün „Reserviert“ | „In M?“ · „M: 2 Stück“ · „Filiale Nord“ · „Bestand jeder Filiale. Eine App.“ / „Every store's stock. One app.“ | Einsatz D-Dur auf der Landung, drei schnelle Ticks, Antwort-Ding, Tipp, Bestätigungston |
| 13,48–17,9 | CTA | Ring fährt deckungsgleich ins Original-Logo, Kampagnenzeile, Button, remira.com | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ · remira.com | Drums stoppen, D-Dur-Akkord und Marimba klingen aus |

## Gates
- Hook ≤ 5 Wörter, ohne Ton verständlich (Sprechblase + laufende Stoppuhr): DE 5, EN 4 Wörter
- Kein Logo am Anfang, Ring erst in der Wendung, Ende `endCard()`
- Ein Blickfang pro Moment: Text → Lesezeit → Bild-Ereignis (Prüfung `tools/dump_cues.mjs`)
- Personen nur als Phosphor-Icons, keine Namen, keine fremden Marken (Tabelle = generisches Icon, Handy ohne echtes App-Design)
- Gekürzt gegenüber Konzept: Lösungssatz „Beratung am Regal. Bestand jeder Filiale. Eine App.“ (8 Wörter, 4,2 s Lesezeit) auf „Bestand jeder Filiale. Eine App.“ (5 Wörter), sonst wäre der Spot über 19 s
