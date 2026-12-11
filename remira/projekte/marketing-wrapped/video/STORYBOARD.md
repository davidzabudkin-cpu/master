# REMIRA Marketing Wrapped 2026 – Storyboard v1 (vorläufig)

**09.12.2026, Stand: gebaut mit Musik.** Hauptsong gemessen: **120,01 BPM**, E-Dur, erste Eins 1,535 s. Aufbau: Takt 1–4 Intro (ohne Bass), 5–7 Bass setzt ein, 8 Break, 9 Drop, ab 17 Refrain, 41–44 ruhiger, 45–48 Outro (ohne Bass). Schnitt: Takte 2–14 + 16–47 → Leads beginnen auf dem Basseinsatz, Website auf dem Drop, „240+ Kampagnen“ auf der Eins des Refrains, die Endkarte im ruhigen Outro.
 Gebaute Takte je Szene (src/data.js): Intro 3 · Leads 4 · Website 4 · Top-Seiten 3 · Kampagnen 5 · Quiz 3 · Webinare 3 · Podest 5 · Whitepaper 3 · LinkedIn 2 · Posts 4 · Typ 3 · Ende 3 = **45 Takte** + 1,8 s Ausklang (bei 120 BPM 91,8 s, bei 128 BPM 86 s). Mehr Takte als geplant, weil sonst die Lesezeit nicht reicht (Prüfung `tools/check.mjs`). Titel von Webinar 1 und 3 gekürzt (Freigabe David 09.12.).

**Planung (Ursprung):** Die Vorlagen (`../REMIRA-Marketing-Wrapped-2026.html`, `../wrapped.src.html`, `../icons/`, `../musik/`) sind noch nicht im Repo. Deshalb ist das Raster unten in **Takten** geplant (4/4) mit einem Platzhalter-Tempo von 120 BPM (1 Takt = 2,0 s). Sobald der Song da ist: BPM, Downbeats und Energieverlauf messen, Takte auf echte Zeiten legen, Farben und Grafiken mit der HTML-Story abgleichen.

- **Intern**, wird nicht veröffentlicht. Zahlen vom Chef, nichts dazu erfinden, keine Zahl ändern oder weglassen. Keine Personennamen.
- **Formate:** 9:16 (1080×1920) und 16:9 (1920×1080), 30 fps, gleiche Zeiten, eigenes Layout je Format (`--variant 9x16|16x9`). 9:16: Zahl oben, Grafik darunter. 16:9: Zahl/Text links, Grafik rechts. Safe Area 5 % (9:16: 54/96 px, 16:9: 96/54 px).
- **Ziel-Länge:** 60–75 s. Plan = 39 Takte (bei 120 BPM 78 s, bei 128 BPM 73 s). Ist der Song langsamer als ca. 125 BPM, werden Szenen in halben Takten gekürzt (siehe „Kürzungsreserve“).

**Ein Satz:** Das Team sieht in gut einer Minute, was es 2026 geschafft hat, Zahl für Zahl im Takt, und geht mit „Auf 2027“ raus.
**Ende zuerst:** schwarz, REMIRA-Logo (Original-SVG), „Danke, Team. Auf 2027.“, darunter die Kennzahlen-Karte, Musik klingt 1,5–2 s aus.
**Hook:** Kein Logo-Intro im klassischen Sinn, sondern Wrapped-Prinzip: schwarzer Grund, weiche Ringfarben bewegen sich, „Marketing Wrapped 2026“ knallt auf dem ersten Downbeat rein. Logo klein darüber (Original-SVG).

## Look (gilt für alle Szenen)
- Jede Szene = bewegter Verlauf aus **einer** Ringfarbe (hell/mittel/dunkel aus der Logo-SVG), leichtes statisches Korn. Text weiß auf Blau/Petrol/Rot, schwarz auf Grün/Gelb/Orange. Titel und Ende schwarz mit weichen Ringfarben.
- Source Sans 3: Zahlen/Headlines 900, Unterzeilen 300, Text 600. Icons Phosphor light (Original-SVGs aus `../icons/`).
- **Szenenwechsel auf den Downbeat:** alter Text blendet im letzten Achtel aus, neue Farbfläche wischt in 1 Schlag herein (diagonaler Keil, Kante weich), landet auf der Eins. Keine Schwarzbilder.
- **Zahlen zählen hoch** (ease-out) und **landen auf einem Schlag**; danach steht die Zahl still (ganze Pixel, keine Drift).
- **Reihenfolge je Szene:** erst Text lesbar, dann Grafik. Aufzählungen Punkt für Punkt auf Schläge. Nie zwei Bewegungen gleichzeitig.
- Die Verlaufsfarbe darf sich langsam bewegen (Hintergrund), Text und Grafik nicht.

## Beats (T = Takt, S = Schlag; Zeiten bei 120 BPM, werden nach Messung angepasst)
| # | Takte | Zeit (s) | Farbe | Text im Bild | Grafik / Bewegung | Musik |
|---|---|---|---|---|---|---|
| 1 | T1–T3 (3) | 0–6 | schwarz + Ringfarben | REMIRA-Logo · „Marketing Wrapped 2026“ · „Unser Jahr in Zahlen“ → T3: „2026 war ein großes Jahr.“ „Wir haben nachgezählt.“ | T1/1 Titel steht, T2/1 Unterzeile; T3/1 Titel weg, Satz 1, T3/3 Satz 2 | Intro, leiser Einstieg |
| 2 | T4–T6 (3) | 6–12 | Blau | „>490“ „neue Leads“ → „45 Kunden“ → „Jeder elfte Lead hat unterschrieben.“ | >490 zählt hoch, landet T4/3. T5/1 Punkteraster (490 Punkte) baut sich in einer Welle auf; T5/3 45 Punkte werden weiß + „45 Kunden“. T6/1 Satz | |
| 3 | T7–T9 (3) | 12–18 | Petrol | „remira.com“ · „>230.000“ „Seitenaufrufe“ · „Rund 630 am Tag, auch sonntags.“ → „>5.600“ „Conversions“ · „Rund 15 jeden Tag.“ | Browserfenster (remira.com in der Adresszeile), Zahl zählt hoch in T7. T8/1 Satz. T9/1 Zahl wechselt zu >5.600 (zählt in 1 Schlag), T9/3 Satz | |
| 4 | T10–T12 (3) | 18–24 | Gelb | „Top 3 Seiten auf remira.com:“ 1 Webinar-Übersichtsseite · 2 KI-Prognose · 3 Omnichannel Commerce Hauptlösungsseite | je Takt ein Platz, Nummer groß, Text daneben | |
| 5 | T13–T16 (4) | 24–32 | Rot | „240+“ „Kampagnen“ + „Bing“ → Balken: Mailings 170 · Google Ads 40 · LinkedIn 20 · ChatGPT 10 · Bing (auch dabei, ohne Zahl) → „170 Mailings: An zwei von drei Arbeitstagen ging eins raus.“ | **Höhepunkt auf den Refrain/Drop:** 240+ landet auf der Eins von T13. T14 Balken einzeln je Schlag (5 Schläge über T14–T15/1), Bing als Chip ohne Balken. T15/3 Mailings-Balken hell, Rest dunkel. T16/1 Satz | Drop |
| 6 | T17–T19 (3) | 32–38 | Grün | „Wie viele Anmeldungen hatte unser Top-Webinar?“ · 49 / 111 / 230 | T17/1 Frage, T18/1 drei Antworten (je Schlag eine), T18 bleibt stehen (Spannung), T19/1 111 deckt auf (Häkchen), 49 und 230 dunkeln ab | Break vor dem Aufdecken |
| 7 | T20–T21 (2) | 38–42 | Blau | „>550“ „Webinar-Anmeldungen“ · „~300“ „live dabei“ · „Jedes Symbol steht für 10 Anmeldungen.“ | >550 landet T20/3, Raster 55 Personen-Icons (Phosphor light), T21/1 30 davon hell + „~300 live“, T21/3 Legende | |
| 8 | T22–T25 (4) | 42–50 | Orange | Podest 111 / 57 / 49 → Platz 1–3 Webinar-Titel (siehe Kürzung unten) | T22 Podest wächst (3 → 2 → 1, je Schlag), Zahlen landen; T23/T24/T25 je ein Titel unter seinem Platz, aktiver hell | |
| 9 | T26–T28 (3) | 50–56 | Petrol | „Top 3 Whitepaper:“ 1 Integriertes Sales & Operations Planning · 2 KI als neuer Standard für Absatzprognose & Bestandsmanagement · 3 Connected Commerce im stationären Handel | je Takt ein Platz (Dokument-Icon) | |
| 10 | T29–T30 (2) | 56–60 | Blau | „>500.000“ „LinkedIn-Impressions“ · „Rund 1.370 am Tag.“ | Zahl zählt hoch, landet T29/3; T30/1 Satz | |
| 11 | T31–T34 (4) | 60–68 | Rot | „Top 3 LinkedIn-Posts:“ bio familia Torte >3.500 · Jubiläums-Post >2.600 · Kickstart 4 Local Heroes >2.300 → „Torte schlägt Technik.“ „Vorsatz für 2027 steht.“ | T31–T33 je Takt ein Post als Karte mit Zahl (Platz 1 zuerst); T34/1 Karten weg, Satz 1, T34/3 Satz 2 | |
| 12 | T35–T36 (2) | 68–72 | Gelb | „Unser Marketing-Typ:“ „Die Lead-Maschine“ · Webinar-Profis · Mailing-Marathon · KI-Vorreiter · Torten-Fans | T35/1 Typ groß; T36 vier Tags je Schlag | |
| 13 | T37–T39 (3) | 72–78 | schwarz + Ringfarben | REMIRA-Logo · „Danke, Team. Auf 2027.“ · Karte: >490 Leads, 45 Kunden · >230k Aufrufe · 240+ Kampagnen · >550 Webinar-Anmeldungen · >500k LinkedIn-Impressions · 1 Torte, die alles schlug | T37/1 Logo + Satz, T38 Karte zeilenweise (je Schlag), T39 steht, Musik blendet 1,5–2 s aus | Ausklang |

## Zusammengefasst (gegenüber den 22 Folien)
- Titel + „2026 war ein großes Jahr …“ → eine Szene
- Seitenaufrufe + Conversions → eine Szene (ein Browserfenster)
- Kampagnen + Balken + „170 Mailings …“ → eine Szene (Höhepunkt)
- Podest + Webinar-Titel → eine Szene
- Top-Posts + „Torte schlägt Technik …“ → eine Szene
Alle Zahlen bleiben drin (Abgleich vor dem Rendern per Skript gegen diese Liste).

## Kürzung langer Titel (zur Freigabe)
Lesezeit-Regel (2,5 Wörter/s + 1 s) ist bei 1 Takt je Titel nicht zu halten. Vorschlag:
- Webinar 1: „KI als zuverlässiger Partner im Bestandsmanagement“ (ohne „Nachhaltig & krisensicher:“)
- Webinar 2: „Stichprobeninventur-as-a-Service“ (unverändert)
- Webinar 3: „Inventur in der Cloud mit Fynch-Hatton“ (statt „Schnelle & Stichprobeninventur in der Cloud für große Modeketten mit Fynch-Hatton“)
- Whitepaper 2: „KI als neuer Standard für Absatzprognose & Bestandsmanagement“ bleibt, bekommt dafür 1,5 Takte
Alternative ohne Kürzung: Szene 8 auf 6 Takte, Video dann ca. 4 s länger.

## Musik und Schnitt (nach Upload)
1. Hauptsong messen: BPM (Onset-Hüllkurve + Autokorrelation), Beat-Raster, Downbeats (Bass-Energie je Schlag), Energieverlauf je Takt, Refrain/Drop.
2. Takt 13 (Kampagnen) auf den Refrain/Drop legen. Fehlende/überzählige Takte: einen ruhigen Teil überspringen (Schnitt auf Downbeat, 30–50 ms Crossfade).
3. Ende: am Taktende, 1,5–2 s Ausblende. Mastering `tools/master.py` (−16 LUFS, Limiter), kein `loudnorm`.
4. Quelle in `../musik/MUSIK-LIZENZ.md` (Pixabay-Lizenz).

## Kürzungsreserve (falls der Song langsam ist)
Szene 1 auf 2,5 Takte, Szene 4 und 9 auf 2,5 Takte, Szene 13 auf 2,5 Takte (= −2 Takte).

## Gates
- Hook: Thema („Marketing Wrapped 2026“) auf der ersten Eins sichtbar, ohne Ton verständlich ✓
- Verlauf: auf jedem Takt ein sichtbares neues Ereignis, keine Szene wiederholt eine Grafik ✓ (Raster Leads = Punkte, Raster Webinare = Personen-Icons, unterscheidbar)
- Lesezeit: per Skript prüfen; Ausnahmen (lange Titel) oben zur Freigabe ✓
- Machbarkeit: alles per Code; Icons aus `../icons/` (Phosphor light 2.1.1); Logo nur aus `remira/brand/remira-logo-claim-white.svg` (bzw. Logo-Pack) ✓
- Datenschutz: keine Personennamen, Jubiläums-Post ohne Initialen ✓

## Runde 2 (10.12., David + Marketing) – v2
- 16 Folien, 50 Takte = 101,8 s (vorher 13 Folien, 91,8 s). Jede Folie kürzer, Animation folgt direkt auf Animation; länger nur, weil 4 Folien dazukamen.
- Schnitt Musik: `"4-14,16-40,34-47"` (Video startet bei Song-Takt 4, Bass setzt mit dem Konfetti auf Intro-Schlag 4 ein; Takte 34–40 einmal wiederholt).
- Intro: Heldin fliegt quer durch und nimmt den Titel mit, Konfetti-Kanonen in Ringfarben, „2026 war ein gutes Jahr.“, Held steigt hinter dem Text auf.
- Leads: oben „45 neue Kunden“, unten „> 490 neue Leads“ (getauscht).
- Website: nach den Conversions erscheint remira.com im Fenster, Mauszeiger klickt „Zu unseren Lösungen“.
- Top 3: Seiten = drei Folien (Platz 3 → 1) mit Screenshot der Seite (Handy-Ansicht in 9:16, Desktop in 16:9).
- Kampagnen: Google Ads 40 und Bing 40 getrennt, Bing-Chip weg. „240+“ bleibt (Summe der Kanäle jetzt 280; offen).
- Mailings: eigene Folie, Brieftaube (Phosphor bird + envelope, gefüllt) bringt den Brief.
- Quiz: Marke „QUIZ“, Antworten A/B/C, Countdown 3-2-1, Auflösung. In der Story wartet die Folie, bis man antippt.
- Whitepaper mit Cover-Bildern von remira.com/de/ressourcen; LinkedIn-Posts als Beitragskarten (Absender REMIRA, Icon-Fläche, Daumen + Zahl).
- Bilder in `assets/web/`: Screenshots remira.com (10.12., nur Kopfbereich, keine Referenten-Fotos), Whitepaper-Mockups, Heroes (KI-Nachzeichnungen aus brand/heroes-hq), Bildmarke aus brand/logo-pack.
- Offen: Platz 2 heißt jetzt „KI-Absatzprognose (Produktseite)“ (Link von David) – mit dem zuständigen Kollegen bestätigen.

## Runde 3 (11.12., David) – v3
- Musik: jonasblakewood „Upbeat Pop“ (120 BPM, 78,6 s), läuft ungeschnitten; Video 78,5 s (vorher 101,8 s).
- Keine Pausen: Szenenlängen in Schlägen (`BEATS` in data.js), jede Folie endet direkt nach ihrer letzten Animation plus der knappsten Lesezeit (3 W/s + 0,8 s); Wechsel immer auf einem Schlag.
- Held (zweiter Superhero) fliegt von unten ein, schwebt gut 1 s unter dem Satz (9:16) bzw. rechts daneben (16:9) und fliegt dann seitlich hinaus; Heldin fliegt etwas langsamer (1,5 s).
