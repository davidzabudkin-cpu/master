---
name: remira-erklaervideo
description: Hausregeln für Remira-Motion- und Erklärvideos (Glossar-Videos, Produkt-Erklärer, Plattform-Animationen) aus fünf Feedback-Runden zum OMS-Video (David + Marketing-Team, Nov. 2026). Nutzen bei jedem neuen oder geänderten Remira-Video, wenn David ein Video zu einem Remira-Glossarartikel, Modul oder Thema will, „wie das OMS-Video“ sagt oder Kolleginnen Feedback zu einem Remira-Video geben. Ergänzt storyboard + code-animation (Ablauf) und remira-phosphor-icons (Icons); dieser Skill sagt, wie es für Remira aussehen und klingen muss.
---

# Remira-Erklärvideo – Hausregeln

Vorlage und Pipeline: `remira/projekte/oms-video/` (Canvas-Code, Playwright-Render, Musik/SFX per Code). Neues Video = Ordner kopieren, `src/data.js` + `src/timeline.js` + Szenen in `src/main.js` anpassen. Befehle in dessen `PROMPTS.md`. Ablauf: erst Storyboard (Skill `storyboard`), dann bauen, Stichproben-Standbilder, Prüfungen unten. Einmalig im Projektordner: `npm install` und `npx playwright install chromium`; dazu ffmpeg und Python mit numpy/scipy/Pillow.

## Branding
- Schrift Source Sans 3 (Headlines 700–800, Bildtexte 700; seit 23.11. keine Bildtexte mehr in 500, nur kleine Unterzeilen/Labels 600). Hintergrund dunkles Navy (#0F1D2F → #03060B), Text weiß, Akzent #41B6E6, Ringfarben #41B6E6 #28ABBA #61BD47 #FCDA34 #FF9524 #F53D47 nur für Bildmarke, Punkte, Balken.
- Bildmarke (bunter Ring) aus der Original-Logo-SVG als roter Faden; nie nachzeichnen.
- Icons: Phosphor **light** (schmal, seit Marketing-Feedback 23.11.2026; bold wirkte „knubbelig“), Original-SVGs, siehe Skill `remira-phosphor-icons`.
- Heroes (KI-Nachzeichnungen) nur sparsam und vor Veröffentlichung mit Marketing abstimmen.

## Ruhe im Bild
- **Text steht still:** Kamera im Stand ohne Drift/Zoom (Zoom 1, ganze Pixel), Text auf ganze Pixel runden, Korn statisch. Erlaubt: einmaliges Einblenden mit kurzem, monotonem Versatz (ease-out). Prüfen: 15 Folgeframes im Textbereich, Pixeldifferenz ≈ 0.
- **Ein Blickfang pro Moment.** Vor jeder Kamerafahrt blendet die Szene ruhig aus (0,4 s), in der Fahrt nur Bildmarke + Hintergrund, danach baut sich die neue Szene auf. Lichtstreifen höchstens wenige und dezent, beim Wendepunkt keine. Kein Motion Blur auf Text.
- **Linien-Ketten** laufen nur zwischen den Kreisen: Start und Ende am Kreisrand + 6 px, nie unter/über einem Kreis, nicht über den letzten hinaus.
- **Kreis unter der Bildmarke ausblenden:** Sitzt der Ring auf einem Icon-Kreis, verschwindet der Kreis dahinter; beim Weiterwandern kommt er als „erledigt“ (leicht blau gefüllt) zurück.
- **Badges/Bullets optisch mittig zur Zeile:** Nummernkreise, Häkchen-Kreise und Aufzählungspunkte sitzen mit ihrer Mitte auf der Mitte der Großbuchstaben der ersten Zeile (nicht auf der Mitte der Textbox mit Unterlängen). Im Code `capMid(px, w)` in `src/main.js`; prüfen mit `tools/measure_badges.py` (±1 px, Marketing 16.11.).
- Widgets/Chips: Breite aus gemessener Textbreite + Padding. Fortschrittsbalken: eine monotone Füllung, kein Hin und Her.
- Keine dunklen Frames zwischen Szenen (durchgehende Welt, Kamerafahrten).

## Text und Zeichensetzung (Text-Feedback Marketing)
- Listen-/Stichpunkte **ohne Punkt** (Kacheln, Häkchen, Schlagworte, Labels).
- Einleitung einer Liste **mit Doppelpunkt** („… sorgt für:“, „… an den besten Lieferort:“).
- **Keine Gedankenstriche** als Satzverbindung; Komma oder neuer Satz.
- **REMIRA immer in Großbuchstaben**, im Bild wie im Fließtext und auch in Dateinamen (`REMIRA-OMS-Erklaervideo.mp4`); Ausnahme nur technische Ordner-/Skill-Namen in Kleinbuchstaben.
- Nichts erfinden: nur Aussagen aus Skript bzw. Remira-Artikel, keine Zahlen ohne Quelle.
- Lesezeit: mind. 1 s pro 2,5 Wörter + 1 s (seit WWS-Feedback 23.11.; wird von `tools/dump_cues.mjs` geprüft).

## Musik und Ton
- Musik **dynamisch statt Flächen**: modern, Corporate/Tech, ca. 110–120 BPM, klare Drums (Kick, Clap, Hi-Hats), Bass, kurze Plucks; keine langen Pads, Chor, Orgel, viel Hall („klingt nach Kirche/Weltall“ abgelehnt).
- **Intro leise und weich** (David 16.11.): erste ca. 13 s ohne Claps, Kick/Hats zurückgenommen, ca. 3 dB unter dem Hauptteil (Intro ≈ −20 LUFS, Hauptteil ≈ −17); in den letzten 2 s vor dem ersten großen Szenenwechsel sanft hochfahren, kein Sprung.
- Auf die Szenen getimt: Fill vor Ankunft, Crash bei Ankunft, Intro leiser, Steigerung zur Lösung, Drums stoppen beim Logo, ruhiger Ausklang.
- SFX weich und eher leise (Runde 2: −2,5 dB), Ton −16 LUFS, Spitze < −1 dBFS. Alles per Code (`tools/mix.py`), kein Stockmaterial. Claude misst nur, anhören muss ein Mensch.

## Endkarte (Variante B, gewählt)
Ring links, rechts daneben linksbündig an der linken Tintenkante von „REMIRA“: REMIRA (Original-Pfade), darunter statt des Claims „Order Management System“ bzw. das Thema (Source Sans 3 Light, gleiche x-Höhe/Grundlinie), dann der Satz (Tinten-Breite = Breite von REMIRA), dann kleiner Button „Jetzt mehr erfahren auf REMIRA.COM“. Ganzer Block horizontal und vertikal mittig. Messen mit `tools/measure_end.py` (Tinte, nicht Textboxen).

## Prüfen vor Abgabe
Standbilder an jeder Szene + Endkarte in voller Auflösung, Übergänge als Frame-Folge (ruhig?), Lesezeit-Prüfung, Schwarzbild-Prüfung (nur gewollter Start), LUFS/True Peak. Alte Fassung vor dem Überschreiben als `REMIRA-…-vN.mp4` sichern. Bei kleinen Änderungen nur die betroffenen Szenen neu rendern (`--from/--to`) und per Frame-genauem Schnitt einsetzen, Ton unverändert übernehmen.

## Plattform-Grafik und andere Schaubilder (Feedback 16.11.2026)
Vorlage: `remira/projekte/plattform-animation/` (Messung: `tools/measure.py`).
- **Sechsecke immer regelmäßig:** aus dem Umkreisradius bauen (Breite 2R, Höhe √3·R), Rundung als fester Anteil von R. Bei Platzmangel kleiner skalieren, nie eine Achse stauchen. Im Endbild nachmessen (mit Rundung ca. 1,13, Ecken ohne Rundung 1,1547).
- **Icon + Label sind eine Gruppe:** überall gleich aufgebaut, gleiche Größe, gleicher Abstand. Auf Bögen: Icon direkt vor dem Wort, Gruppe mittig im Segment, auf der Mittellinie des Bogens. In Kacheln/Modulen: Icon mittig über dem Label.
- **REMIRA immer in Großbuchstaben**, auch in Dateinamen. Achtung Windows: `Remira-x.mp4` und `REMIRA-x.mp4` sind dieselbe Datei, alte Fassung erst als `-vN` wegsichern und umbenennen.
- **Sechseck-Ecken weich wie im Original** (Marketing 17.11.): Eckenradius ca. 0,36 × Umkreisradius, bei allen Sechsecken derselbe Anteil; gepunktete Ränder folgen der Rundung.
- **Hintergrund = Sechseck-Schwarz** (#000): das große schwarze Sechseck verschmilzt mit dem Grund wie im Original, keine Partikel, keine Vignette, keine Kontur ums Sechseck. Blaue Seitenflächen bleiben.

## Rendern (eigener Renderer, seit 18.11.2026)
- **Immer `node src/render.js`** aus dem Projektordner (eigener Code, kein Teil eines gekauften Skills). Neues Video = Ordner `remira/projekte/oms-video` kopieren, der Renderer kommt mit. Nie Code oder Vorlagen aus dem Motion Video Director ins Kit oder auf Firmengeräte holen.
- Ablauf: `node tools/dump_cues.mjs` → `python tools/mix.py cache/audio/mix.wav` → `python tools/master.py cache/audio/mix.wav cache/audio/master.wav` → `node src/render.js --out . --name "REMIRA-…-vN" --audio cache/audio/master.wav`. Schnelltest vorher: `--from A --to B --fps 10 --scale 0.5 --out cache/probe --jpg`.
- **Ton einer freigegebenen Fassung unverändert übernehmen:** `--audio ALT.mp4` kopiert die Tonspur bitgenau (nur ab `--from 0`). Nutzen, wenn nur das Bild geändert wird.
- **Browser-unabhängig bauen:** Schriftgrößen nie aus gemessenen Glyphenhöhen ableiten (`measureText('x')` liefert je nach Chromium-Version andere Werte, Endkarte OMS war dadurch 9 px zu kurz). Feste px-Größe oder auf eine feste Breite einpassen. Playwright-Version in `package.json` fest lassen (1.47.2), damit Kantenglättung gleich bleibt.
- **Neu-Render prüfen:** Ton `ffmpeg -v error -i X.mp4 -map 0:a -c copy -f data - | md5sum` (alt = neu), Bild `ffmpeg -i ALT.mp4 -i NEU.mp4 -lavfi "[0:v][1:v]ssim" -f null -` (≥ 0,99) plus Standbild der Endkarte nebeneinander.

## Zwei Sprachen (seit 18.11.2026)
- Jedes Video **DE und EN**. Alle Bildtexte in `src/texte.js` (bzw. `pick({de, en})` in `data.js`), nie fest im Szenencode. Rendern: `node src/render.js --lang en …`; Standbilder `VIDEO_LANG=en node tools/stills.mjs …`; Lesezeit beider Sprachen mit `VIDEO_LANG=en node tools/dump_cues.mjs` prüfen.
- Timing bleibt in beiden Sprachen gleich, der Ton wird bitgenau übernommen (`--audio <andere Fassung>.mp4`). Zu lange Übersetzungen kürzen statt Timing ändern.
- Breiten aus Text ableiten (Chips, Abstände), nie feste x-Positionen hinter Text. Danach jede Szene in beiden Sprachen als Standbild prüfen (Überlauf, Zeilenumbruch, Ausrichtung).
- Dateinamen mit Sprachkürzel: `REMIRA-…-DE.mp4`, `REMIRA-…-EN.mp4`. Übersetzungen als „vor Freigabe prüfen“ kennzeichnen, offizielle Begriffe der jeweiligen remira.com-Seite haben Vorrang.

## Ton-Mastering (18.11.2026)
- Kein `loudnorm` für das Endmastering: fällt bei großem Dynamikumfang (leises Intro) in den dynamischen Modus und drückt das Intro hoch. Stattdessen `tools/master.py` aus `warenwirtschaft-video` (messen → linear auf −16 LUFS → Limiter −1,5 dBFS).
- Intro-Pegel gegen das freigegebene OMS-Video messen (RMS 0–5 s ≈ −29, 5–10 s ≈ −21, Hauptteil ≈ −16 dB). Keine Claps.

## Neues Video, nicht Kopie (18.11.2026)
- Von `oms-video` übernehmen: Technik (Renderer, Text-Helfer, Ring, Kamera-Fahrten, Ton-Pipeline), Ring als roten Faden, Endkarte B. **Neu erfinden:** Szenen, Key Visuals, Kamerapfad und Ring-Rollen passend zum Thema (Beispiel WWS: Regal, Warenstrom, Kreislauf, Bestands-Dashboard, Datendrehscheibe, Bestandslinie). Vorher Storyboard nach Skill `storyboard` mit Gates.

## Tempo und Musik (Feedback 23.11.2026, WWS)
- **Nicht zu viel auf einmal:** Szene in Stufen bauen. Erst den Satz allein stehen lassen (≈ Lesezeit), dann Bildelemente nacheinander (Kacheln, dann Bewegung). Bei nummerierten Schritten ①②③ zeigt jede Stufe nur ihr eigenes Ereignis; vorherige Bewegung ruht (z. B. Datenstrom endet, wenn das Dashboard kommt). Unterzeilen erst mit ihrem Bild-Ereignis einblenden. Keine langen Leerlauf-Pausen.
- Bewegte Mengen halbieren: lieber 4 Kartons/Datenpunkte als 9.
- **Eigene Musik je Video:** nicht den Track eines anderen Videos wiederverwenden. Tempo, Tonart, Groove und Leitinstrument ändern (WWS: 100 BPM, G-Dur/E-Moll, Marimba, Shaker, gebrochener Beat; OMS: 116 BPM, F-Dur, Plucks, Hats).
- **Inhalt bleibt im Widget:** Zeilen in Karten/Panels immer in lokalen Koordinaten zur Kartenmitte angeben und vor dem Rendern prüfen, dass jede Zeile innerhalb ±h/2 − Rand liegt (WWS 23.11.: dritte Bestandszeile lag unter dem Rechteck). Chips/Badges mit Abstand zum Balkenende.

## Reihenfolge und Blickführung (Feedback Auftraggeber + Marketing 23.11.2026, WWS v4)
- **Muster je Schritt:** (1) Text zeigen und Lesezeit lassen (Satz ca. 1,5–2,5 s allein), (2) erst dann die passende Animation, (3) dann der nächste Schritt mit seinem Text. Aufzählungen und Knoten erscheinen einzeln (≥ 0,4 s Abstand, bei Knoten mit Text ≈ 1 s), nie mehrere Bewegungen gleichzeitig.
- **Blick führen:** Was gerade erklärt wird, ist hell; der Rest wird auf ca. 30 % abgedunkelt (`dimAt()` in `warenwirtschaft-video/src/main.js`), aktives Widget mit blauem Rahmen/Glow, nur der neue Knoten leuchtet. Kamera bleibt im Stand still (Text-Regel), Fokus also über Helligkeit, nicht über Zoom.
- Abdunkeln funktioniert nur, wenn Zeichenfunktionen `globalAlpha` **multiplizieren** (`*=`) statt setzen; `text()` nimmt die Grund-Deckkraft mit.
- **Schritt-Nummern ①②③** groß und mittig zwischen Headline und Satz (nicht klein links vor dem Text): alle drei als Reihe sichtbar, aktueller blau gefüllt, erledigte mit Häkchen.
- **Problem-Szene als Frage einleiten** („Was ist das Problem ohne zentrales System?“ groß, Problemtext kleiner darunter), damit sie nicht überrascht.
- **Intro kurz:** Titel + Key Visual in ≈ 4–5 s, dann erste Fahrt. Szenen ohne Leerlauf: Wiederholungen (Kartons, Datenpunkte) auf 2 begrenzen.
- Rechtschreibung „selbstständig“ (nicht „selbständig“, Hausschreibweise).

## Feedback 24.11.2026 (Marketing zu WWS v4)
- **Aufzählungen einheitlich:** Wer im Video schon eine Checkliste links hat (Vorteile), baut andere Aufzählungen genauso auf (Problem-Schlagworte als Liste links, roter Kreis mit Kreuz). Grafik rückt dafür vorher ruhig zur Seite, nicht gleichzeitig mit einer anderen Bewegung.
- **Heldin erkennbar:** mind. 3,5 s im Bild, in der Bildmitte am langsamsten (`e = u + 0,8·sin(2πu)/2π`), Einflug aus der Ecke unten links. Die Kamerafahrt darunter entsprechend länger (≈ 2,4 s).
- **Zusatzzeile zu einer Headline** steht direkt unter der Headline (kleiner, SOFT), nicht unten im Bild.
- **Logo oben rechts (Stand 25.11., v7):** die offizielle Datei `remira/brand/logo-pack/REMIRA_Logo_white.png` (Logo ohne Claim, aus dem Logo-Pack von Marketing) unverändert skaliert, ca. 290 px breit, 40 px oben / 44 px rechts, mit ≥ 20 px Abstand zu jeder Headline (messen). **Nie selbst aus der Claim-SVG zusammensetzen:** im Original ist die Bildmarke viel kleiner im Verhältnis zum Schriftzug (v6 wurde abgelehnt: Bildmarke zu groß, Logo zu groß, berührte fast die Überschrift).
- *Überholt (v6):* wie in früheren REMIRA-Videos: Ring links, „REMIRA“ **vertikal mittig zum Ring**, Ring-Höhe ≈ 1,6 × Versalhöhe, Abstand ≈ 0,15 × Ringbreite, ≈ 360 px breit, 36 px vom oberen und rechten Rand, volle Deckkraft. Aus den Original-Pfaden der Logo-SVG neu angeordnet (die Claim-Datei setzt „REMIRA“ zu hoch, weil darunter der Claim steht; so wirkte es schief). Headlines dafür 50 px tiefer (`TOP` in `main.js`). Nicht im Intro und nicht auf der Endkarte. Code: `LOGO_BUG` in `warenwirtschaft-video/src/main.js`.

## Neues Video aus der WWS-Vorlage (POS, 25.11.2026)
- Vorlage ist jetzt `remira/projekte/warenwirtschaft-video` (alle Regeln bis v7 eingebaut: Logo-Pack oben rechts, `TOP`-Versatz der Headlines, Schritt-Nummern, `dimAt`, Checklisten links mit bold-Häkchen, langsame Heldin, lineares Mastering). Kopieren: `src`, `assets`, `tools`, `plan`, `package.json`; in `main.js` alles bis zu den Szenen-Helfern übernehmen, ab `const scenes` neu schreiben, `end`-Szene und Rahmen (Hintergrund, Logo, Heldin, Frame) übernehmen.
- Feste Bausteine je Video: Hook ≤ 5 s → Definition → Bestandteile (Checkliste links + Grafik rechts) → Problem als Frage (Grafik rückt nach rechts, Liste links) → Heldin → „So funktioniert REMIRA …“ mit ①②③ → Zusatz-Szene zum Produkt → Vorteile (Checkliste links) → Endkarte B. Bildsprache, Kamerapfad (POS: Spirale) und Musik (POS: 108 BPM A-Dur E-Piano) je Thema neu.
- `T`-Objekt: keine doppelten Schlüssel (POS v1: zweites `sale` überschrieb das erste); je Szene eigene Namen (`sale`, `sale2`).
- DOTS-Hintergrund an die Weltgröße anpassen (x/y-Bereich der Szenen-Positionen `SC`).
- Lange EN-Übersetzungen kürzen statt Timing zu ändern (POS: „Double sales online“, „Changes store by store“).

## Plattform-Grafiken animieren (Commerce-Fassung, Stand 26.11.2026)
- Vorlage: `remira/projekte/commerce-animation` (aus `plattform-animation` abgeleitet). Neue Grafik = Texte, Module, Ringtexte und Chip in `src/data.js`, Modulzahl über `NMOD` (Winkel = k·360/NMOD, Trenner dazwischen).
- **Plattform-Grafiken sind Loops, keine Erklärvideos (David 26.11.):** Tempo und Musik der freigegebenen Plattform-Animation übernehmen (keine zusätzlichen Lese-Pausen, kein Dimmen, keine neue Musik). Am Ende Schlussbild ~2,5 s halten, dann **Kamerafahrt ins Zentrum** auf genau die Nähe/Neigung von Bild 0, dabei lösen sich die Ebenen von außen nach innen (Texte → blaue Fläche → Ring blendet weich nach außen aus → Module → innerer Kreis dreht sich heraus → Sechseck → Ringblätter drehen sich heraus) bis ins Schwarz; Ton während der Fahrt weich auf Stille (`out()`-Faktoren in `timeline.js`). Nicht einfach rückwärts abspielen: wirkte wie Zurückspulen (David 26.11.). Abbau-Faktoren immer multiplizieren (`globalAlpha *=`), sonst überschreibt z. B. `typeText` die Ausblendung. Die Lesezeit-Regel gilt hier nicht (v1 mit Lesezeit war „deutlich zu langsam“).
- Modul-Labels nach gemessener Breite platzieren: ≥ 16 px zur Sechseck-Kante, ≥ 10 px zum inneren Kreis (lange Wörter wie „Merchandise Management“ berührten sonst eine Kante). In beiden Sprachen per Standbild-Ausschnitt prüfen.
- Texte wörtlich aus der gelieferten Grafik der jeweiligen Sprache übernehmen; offensichtliche Tippfehler korrigieren und zur Freigabe melden (z. B. „automatition“, „Markeneintritt“).
- Renderer überschreibt keine vorhandene Datei: neue Fassung immer als `-vN+1` rendern.

## Feedback 26.11.2026 (Marketing zu POS v1 und Commerce v3)
- Auch Unterzeilen: erst Text, dann die zugehörige Bewegung (POS: zweiter Tap erst nach „Der Verkauf wird dort abgeschlossen …“). Lange Leerlauf-Pausen vor Szenenwechseln kürzen (Haltezeit nach der letzten Animation ≈ 1 s, sofern die Lesezeit reicht).
- Grafik neben einer Liste in voller Größe lassen: Kästchen hoch und schmal statt breit und klein skalieren; Zahlen/Chips darin groß.
- Bewegte Gegenstände (Bezahlkarte) als gefüllte Form zeichnen, nicht als Outline-Icon, und nie über ein anderes Icon schieben.
- Kamera ohne Neigung, wenn Sechsecke groß im Bild stehen (wirkte „schief“).
- Texte auf den blauen Flächen müssen zum Thema der Grafik passen (Commerce-Grafik braucht Commerce-Punkte, nicht die der allgemeinen Plattform). Neue Punkte erst vorschlagen, dann einbauen.
- Produktfunktionen im Video vor Veröffentlichung von Produkt/Commerce fachlich bestätigen lassen.

## Feedback 30.11.2026 (Marketing, Plattform-Animationen)
- Das Loop-Ende „Fahrt ins Zentrum, Ebenen lösen sich von außen nach innen“ ist abgenommen und gilt für alle Plattform-Animationen (umgesetzt in `commerce-animation` und `plattform-animation` v2; Patch = `out()`-Faktoren in `timeline.js` + Multiplikation in `main.js`, Ton während der Fahrt ausblenden).
- Texte auf den blauen Flächen: ≥ 40 px Abstand zur schwarzen Sechseck-Kante (an der breitesten Stelle um y ≈ ±100 ist es am engsten). Lange Zeilen dort lieber dreizeilig umbrechen. Rechnung: Kante bei |y| < 90 ≈ 292 + √(180² − y²), sonst 500 − |y|/√3.
- Liste links + Grafik rechts: beide auf **dieselbe vertikale Mitte** setzen (POS v3: Liste runter, Grafik hoch; vorher wirkte es versetzt). Prüfen: Mitte des Listenblocks vs. Mitte der Grafik im Standbild, ±10 px.
- Kurze Aufzählungen mit Bild-Ereignis (z. B. „Ein POS-System verbindet:“ mit Andocken) zügig takten: ≈ 1,2 s je Punkt, Andocken 0,6 s nach dem Text; 1,8 s je Punkt war „zu langsam“ (Marketing 30.11.).
- Sprachabhängige Kürzel im Bild (Chip im Zentrum: DE „KI“, EN „AI“) nie fest in `main.js` schreiben, sondern über `pick()` in `data.js`/`texte.js` (Plattform DE v2 zeigte „AI“, Marketing 30.11.).
- Längere Argumentationen (Problem → Folgen) als zweistufige Liste bauen: Hauptpunkt fett mit rotem Kreuz, Folgen eingerückt, kleiner, mit Pfeil („daraus folgt“), jede Zeile einzeln mit Lesezeit; lange Folgen zweizeilig statt in die Grafik zu laufen (POS v4, 08.12.).
- Beim Verschieben ganzer Zeitbereiche (Schnitt-/Einfüge-Skript) Paare wie `hero: [a, b]` immer gemeinsam verschieben und danach den Übergang als Standbild prüfen (POS v4: Start der Heldin lag knapp vor dem Schnitt und blieb stehen → Heldin flog durch die Liste).
- **Nie mehr als ein Problem/Gedanke pro Bild:** Mehrere Hauptpunkte mit Folgen nicht auf eine Folie packen („sehr viel Text“, David 08.12.), sondern nacheinander zeigen: Liste A + Grafik A → weich wechseln → Liste B + eigene Grafik B. Pro Schritt Liste größer (Hauptpunkt 44 px, Folgen 34 px), Liste und Grafik auf gleicher Mitte.

## Zahlen-Rückblick auf Musik (Marketing Wrapped 2026, 09.12.2026)
- Vorlage: `remira/projekte/marketing-wrapped/video/` (nicht aus WWS/OMS abgeleitet, nur Renderer und `master.py` übernommen). Zeiten hängen an einem **Beat-Raster**: `BPM`, `T0` und Szenenlängen **in Takten** in `src/data.js`; Szenen rechnen in Schlägen (`bt(b)`). Nach der Song-Messung nur `BPM`/Takte ändern, alles rutscht mit.
- **Ein Code, zwei Formate:** `--variant 9x16|16x9`, eigenes Layout je Format (9:16 Zahl oben/Grafik darunter, 16:9 Zahl links/Grafik rechts), keine Balken.
- **Automatisch prüfen statt Augenmaß:** `tools/check.mjs` sammelt pro Frame die Tinten-Boxen aller Texte und Grafiken (`reg()` in `txt()`) und meldet Text über Text, Text über Grafik, Rand außerhalb der Safe Area (5 %) und zu kurze Lesezeit je Text. Vor jedem Render für beide Formate laufen lassen.
- Song messen mit `tools/beats.py` (Onset + Autokorrelation; POS 108 BPM und Wrapped-Hauptsong 120 BPM richtig). **Phase an der Bassdrum (30–120 Hz) ausrichten**, nicht an allen Onsets: beim Wrapped-Song rastete das Raster auf die Hi-Hats zwischen den Schlägen ein (0,23 s daneben). **Eins = Taktposition mit den größten Bass-Einsätzen** (Basseinsatz, Drop nach Break), nicht die lauteste Position. Ausgabe `downbeat_jump_share` < ca. 0,6 → unsicher, Teile (Intro/Break/Drop) im Bass-Verlauf je Schlag nachsehen. Danach den geschnittenen Mix erneut messen: Eins bei ≈ 0 s, Raster-Abweichung < 5 ms. Schneiden nur auf Downbeats mit `tools/cut.py` (40 ms Crossfade, Ausklang mit cos-Blende).
- **Länge vs. Lesezeit:** Bei vielen Zahlen + Titeln reichen 60–75 s nicht für 2,5 Wörter/s + 1 s (Wrapped: ca. 45 Takte ≈ 85–92 s). Lange Titel kürzen (nach Freigabe), Listen stehen lassen statt ersetzen (die Lesezeit läuft weiter), Konflikt dem Auftraggeber offen nennen.
- **Teilen ohne Claude-Konto (David 09.12.):** Kollegen ohne Konto bekommen keinen Artifact-Link (der ist privat bzw. nur für die Organisation; öffentlich wäre bei internen Zahlen eine Veröffentlichung), sondern **eine eigenständige HTML-Datei** per Teams/SharePoint: `marketing-wrapped/seite/datei-bauen.py` bündelt den Szenen-Code (esbuild), bettet Schrift, Logo, Poster und Videos (Base64 → Blob-URL) ein, öffnet offline per Doppelklick. Einstellungen (`WRAPPED_FONT/LOGO/SCALE`) in einem klassischen Skript **vor** dem gebündelten Modul setzen, sonst lädt die Story Dateien, die es nicht gibt. Test: Playwright `offline: true`, `file://`, keine Netzanfragen.
- **Videos auf Teilen-Seiten mit Ton (David 09.12.):** Videos im eingebetteten Rahmen (Claude-Ansicht, Teams) eigenen Button „Abspielen mit Ton“ geben, der im Klick `muted = false; volume = 1; play()` aufruft (Autoplay ist im Rahmen gesperrt), plus Link „Video in neuem Tab öffnen“. CSS-Falle: `.play{display:grid}` hebelt das `hidden`-Attribut aus → `.play[hidden]{display:none}`. Prüfen: `webkitAudioDecodedByteCount > 0` nach dem Klick (im Viewer und per `file://`).

## Wrapped/Rückblick Runde 2 (Marketing, 10.12.2026)
- „Schneller“ heißt: jede Folie nur so lang wie die Mindest-Lesezeit (3 W/s + 0,8 s), nächste Animation direkt anschließen. Neue Folien machen das Video trotzdem länger, das offen melden.
- Wow-Start: Konfetti in Ringfarben (rein aus t berechnet) + Heroes aus `brand/heroes-hq` fliegen durch, Konfetti genau auf den Bass-Einsatz legen.
- Echte Seiten zeigen: Screenshots von remira.com per Playwright (9:16 Handy-Ansicht 390 px @2x, 16:9 Desktop 1440 px), nur Kopfbereich zuschneiden, keine Referenten-/Personenfotos. Ein „Klick“ = Phosphor `cursor` fill + Ring um den echten Knopf (Koordinaten aus dem Screenshot).
- „Keiner checkt das Quiz“: Quiz braucht sichtbare Marke „QUIZ“, Antwort-Buchstaben A/B/C und Countdown 3-2-1 vor der Auflösung; in der HTML-Story wartet die Folie auf einen Tipp (Treffer über die Prüf-Boxen).
- Rangliste mit Bildern (Whitepaper-Cover von remira.com/de/ressourcen, Post-Karten) statt reiner Textliste; Zeichensetzung: „> 490“, „~ 300“ mit Leerzeichen, „Top 3: …“ mit Doppelpunkt.
- Der Renderer überschreibt keine Datei: alte Fassung als `-v1` sichern, dann die Hauptdatei löschen und neu rendern.
- Runde 3 (David, 11.12.): Figuren, die „vorbeifliegen“, nie in 1 s durchs ganze Bild jagen: reinfliegen, ≥ 1 s sichtbar schweben, dann seitlich raus (nicht über Text). „Keine Pausen“ = Szenenlänge in Schlägen statt ganzen Takten; Musik muss dafür nicht geschnitten werden, Wechsel nur auf einen Schlag legen.
