# Arbeitsauftrag: REMIRA Commerce, Motion-Spots und Website-Relaunch

Dieser Auftrag ist für die Claude-Sitzung im REMIRA-Firmenkonto. Er ersetzt keine vorhandenen Skills, sondern legt fest, in welcher Reihenfolge, mit welchen Skills und nach welchen Kriterien gearbeitet wird. Lies ihn vollständig, bevor du etwas baust.

## 1. Ziel und Maßstab
- **Ads:** Premium-SaaS-Niveau. Spots, die im B2B-Feed stoppen, ohne Ton verständlich sind und nach Werbung aussehen, nicht nach erklärender Infografik.
- **Website:** eine Seite, die nach 10.000 € aussieht, bleibt dabei schnell (Lighthouse mobil mindestens 90) und ist als HubSpot-Modul im CLEAN-Pro-Child-Theme lieferbar.
- **Marke:** REMIRA-Branding streng, alle Regeln aus Abschnitt 2 ohne Ausnahme.
- **Entscheidungsregel:** Bei Konflikt gewinnt in dieser Reihenfolge: Lesbarkeit, Marke und Wahrheit der Aussagen, Ruhe im Bild, Effekt.

## 2. Regeln, die immer gelten
**Bild**
- Ein Blickfang pro Moment: erst Text lesen lassen (2,5 Wörter je Sekunde plus 1 s), dann ein Bildereignis, nie zwei Bewegungen gleichzeitig.
- Text steht still, sobald er da ist: kein Wackeln, keine Kamerafahrt unter Text.
- Alles exakt ausgerichtet und nachgemessen (Werte aus dem Code, nicht nach Augenmaß).
- Ads: Hook in 2 s mit einem Bild und höchstens 5 Wörtern, ohne Ton verständlich, kein Logo am Anfang.
- Website: flüssig vor Effekt, Handy zuerst, wenig Text, Fotos nie verzerrt, `prefers-reduced-motion` beachten, Lighthouse mobil mindestens 90.

**Ton**
- Dynamische Musik (Drums, Bass, kurze Synths), eigene Musik pro Spot, per Code erzeugt. Musik hat Zustände mit Lücken (mindestens 2 je 15 s vor den Pointen), läuft nicht durchgehend und liegt nur in Show-Momenten voll an.
- Effekte sparsam: höchstens 0,8 je Sekunde, eine Geste ein Klang, Abstand zur Musik gemessen. Jede Tonaussage ist eine Zahl.
- Keine Claps, keine Flächen, kein Kirchen- oder Weltall-Klang. Intro leise, Effekte leise. Keine Stimme.

**Marke und Inhalt**
- Ring und Logo nur aus den Originaldateien. Keine echten Personen, Namen, Kundenlogos oder fremde Marken. Personen nur als Icons.
- Aussagen nur von remira.com, Zahlen nur mit Quelle. Die Zahl „7 Programme“ ist nicht belegt: entfernen oder mit Quelle versehen, bis dahin im Spot als zu belegen markieren.
- Schrift Source Sans 3 lokal, keine Google Fonts. Schwarz/Weiß, Akzent #41B6E6. Ringfarben #41B6E6 #28ABBA #61BD47 #FCDA34 #FF9524 #F53D47 nur für Ring, Punkte, Flächen. Problem #F53D47, Lösung #41B6E6, Häkchen #61BD47. Icons Phosphor light 2.1.1, bold nur auf kleinen Plaketten.
- REMIRA immer in Großbuchstaben. Stichpunkte ohne Punkt, vor Listen ein Doppelpunkt, keine Gedankenstriche als Satzverbindung.
- Kampagnenzeile „Ein Laden. Ein Bestand. Ein System.“ ist noch nicht freigegeben: als Platzhalter einsetzen und als solchen kennzeichnen.

**Technik**
- Spots werden mit 60 fps und echter Bewegungsunschärfe aus Teilbildern gerendert.
- Alles per Code: Canvas, WebGL, Three.js, Python, ffmpeg, Playwright. Bibliotheken nur mit MIT, ISC oder Apache-Lizenz und fester Version. Kein Higgsfield, kein ElevenLabs, kein KI-Video, keine Stimme ohne Freigabe.
- Effizienz: Standbilder zuerst prüfen, dann rendern. Kein Vollrender ohne bestandene Standbild-Prüfung.

## 3. Bausteine (Skills im Paket und im Repo)
Neu in v2: `motion-ablauf` (Einstieg, Reihenfolge, Stopps). Im Paket (ergänzt, ersetzt nichts): `motion-grundlagen-code`, `b2b-ad-hooks-schnitt`, `sounddesign-code`, `saas-produkt-motion`, `web-motion-3d-leicht`, `hubspot-modul-clean-pro`, `teuer-check`.
Schon vorhanden und weiter zu nutzen: `storyboard`, `code-animation` (motion-kit), `remira-erklaervideo`, `remira-phosphor-icons`, `produktfilm`, `website` mit seinen Referenzen, `erklaer-grafik`, `auftrag-verstehen`, `skill-schmiede`.

| Wann | Skill |
|---|---|
| Bei jedem Spot zuerst: Reihenfolge, Stopps, Abnahme | `motion-ablauf` |
| Vor jedem Spot: Hook, Länge, Beat-Raster, Safe-Zones, Beat-Sheet | `b2b-ad-hooks-schnitt`, dann `storyboard` |
| Bewegung, Übergang, Text einlaufen lassen, Cursor, Glow, Kamera, Unschärfe | `motion-grundlagen-code` |
| Oberflächen, Dashboards, Karten, Zahlen zeigen | `saas-produkt-motion` |
| Musik, Effekte, Mix, Messung (Musik gegen Effekte) | `sounddesign-code` |
| Seitenabschnitt mit Bewegung oder 3D | `web-motion-3d-leicht` |
| Abschnitt als HubSpot-Modul liefern | `hubspot-modul-clean-pro` |
| Vor jeder Abgabe: Messen, Seite an Seite, Bericht | `teuer-check` (mit `references/abnahme-v2.md`) |
| Icons | `remira-phosphor-icons` |

## 4. Reihenfolge der Arbeit
### 4.0 Ablauf je Spot (v2, gilt für jeden Spot und jede Korrektur)
Einstieg ist `motion-ablauf`. Kurzfassung:
1. Auftrag in einem Satz, Textbudget (6 s höchstens 10 Wörter, 15 s höchstens 25, 30 s höchstens 50), Hook und Struktur (`b2b-ad-hooks-schnitt`).
2. **Beat-Sheet** (Faden, Ursache je Übergang, Ton-Zustand je Zeile) und **Bau-Prompt** (`motion-ablauf/references/bau-prompt.md`).
3. **3 bis 6 Schlüsselbilder aus dem echten Renderer. Stopp: Freigabe.**
4. Bau stumm mit 60 fps, nach jeder Änderung Kontaktbogen; stumm abnehmen.
5. Ton aus `EVENTS.json` (Musik in Zuständen mit Lücken, Effekte begrenzt), danach messen (`stem_messen.py`, `pruefen.sh`).
6. **Abnahme** nach `teuer-check/references/abnahme-v2.md`: Feinbilder aus dem fertigen MP4, Seite an Seite mit einer Referenz und der Vorfassung, frischer Prüfer, Bericht. **Kein Versand ohne Bericht.**
7. Korrekturen als einzeilige Notizen (Element, Zahl, Grund), nur Betroffenes neu rendern.

### 4.1 Ads
1. **Spot A „Das letzte Paar“ auf v2**, danach **Spot B „Haben Sie den in M?“ auf v2**. Beide sind die Vorlagen für alle weiteren Spots.
2. **Baukasten `kit.js` verbessern**, sobald A und B v2 abgenommen sind: Inhalte aus `motion-core.js`, `kinetic-type.js`, `transitions.js`, `render-frames.js`, `cursor.js`, `glow.js` (Skill `motion-grundlagen-code`) einarbeiten, `texte.js` und Safe-Zonen-Prüfung ergänzen, Ton-Pipeline (`EVENTS.json`, `sfx.py`, `mix.py`, `pruefen.sh`, `stem_messen.py`) anbinden. Danach A und B mit dem neuen Kit nachrendern und auf Identität der Bilder prüfen.
3. **Übrige Spots** in der Reihenfolge C, E, G, D, H, F.
4. Pro Spot: Beat-Sheet, Schlüsselbilder (Standbilder je Szene), Freigabe der Bildfolge, Bau, Ton, Messung, Lieferung in 9:16, 1:1 und 16:9, Deutsch und Englisch (Englisch erst nach Freigabe der Texte).

### 4.2 Website
Reihenfolge der Seiten: **Startseite, dann Commerce, dann Produkt-Template, dann Kontakt/Demo.** Jede Seite wird aus eigenen Modulen im Child-Theme gebaut (`module.html`, `module.css`, `module.js`, `fields.json`, `meta.json`, Präfix `remira-`). Zuerst das Signature-Element (Ring) als Modul, dann Abschnitte. Nichts in HubSpot verändern, nichts veröffentlichen ohne Freigabe der Marketingleitung. Das neue Hauptmenü: Commerce, Supply Chain, Plattform, Branchen, Referenzen, Wissen, Unternehmen, Button „Demo anfragen“.

## 5. Spots A bis H: Motion-Ideen und Abnahme
Gemeinsam für alle: Hintergrund Schwarz, große fette Schrift, flache Grafiken mit Phosphor-Icons, Personen nur als Icons, Ring erst im Moment der Lösung, gleiches Ende (Logo, Kampagnenzeile, CTA, mindestens 1,5 s), Schnitt auf dem Beat (112 bis 124 BPM), mindestens eine Ruhe vor dem Höhepunkt.

| Spot | Hook (bis 2 s) | Kernbewegung | Lösung mit Ring |
|---|---|---|---|
| **A** Das letzte Paar (17 s) | Ein Schuh-Icon, links „1 Paar.“, rechts „2 Käufer.“ als zwei Zähler, die auf 1 und 2 springen (Pattern Interrupt: zwei Hände greifen nach demselben Objekt) | Laden-Karte und Shop-Karte zeigen beide „1 verfügbar“, beide Käufer klicken, beide Karten kippen auf rot und kollidieren; Match-Cut vom roten Kreuz auf den Ring | Beide Karten fahren zu einer zusammen (Maße auf 1 px angleichen), Ring rastet ein, Bestandszahl 0 grün, ein Käufer bekommt „Bestellung bestätigt“ |
| **B** Haben Sie den in M? (18 s) | Frage in der Sprechblase „In M?“, Uhr läuft | Lauf ins Lager als seitlicher Parallax mit 3 Ebenen, drei Programm-Karten (zählen, nicht benennen) öffnen sich nacheinander mit Staffel, Zeit läuft 3-mal hoch | Ring ordnet die drei Karten zu einer App-Karte, Antwort „Ja, 2 Stück“ in 1 s; Zahl der Programme nur mit Beleg, sonst „mehrere“ |
| **C** Platz 14 (16 s) | Menschen-Icons in Schlange, Zähler „Platz 14“ | Kasse läuft langsam, Zähler zählt rückwärts zu langsam; Smartphone-Karte schiebt von rechts, wird zum Kartenterminal (Morph) | Ring rastet auf dem Terminal ein, die Schlange löst sich in Staffel auf, „bezahlt“-Pille |
| **D** Ehrliche Stellenanzeige (23 s) | „Gesucht: Filialleitung“ als Anzeige, Aufgaben füllen sich | Aufgabenliste wächst auf 8 Zeilen, Zeilen kippen nacheinander auf ein System-Fenster | Ring sortiert die Liste auf 3 Zeilen, restliche Zeilen entfallen mit Staffel |
| **E** Freitag 17:55 (18 s) | Uhr „17:55“, Preisschild-Chaos in vielen Filialen | Filialen als Kachelraster, Preise flackern ungleich; ein Preis wird geändert | Eine Änderung läuft per Welle an alle Kassen, Preise werden einheitlich, Ring im Zentrum |
| **F** Der Trailer (26 s) | Kinotrailer-Parodie, Titel „Click & Collect“ als Slam | Typo-getriebener Spot, harte Schnitte, 2 Kamera-Stöße, Zählerdramaturgie | Ring als „Held“-Moment, kurze Stille davor |
| **G** Programme pro Pulli (20 s) | Pulli-Icon, Zähler rechts oben | Zähler steigt (Zahl nur mit Beleg), Programm-Etiketten fliegen an den Pulli | Etiketten laufen zum Ring zusammen, Zähler fällt auf 1 |
| **H** Webinar Warenchaos (17 s plus 6 s) | Kartons im Chaos | Kartons sortieren sich zum Raster; Webinar-Termin als Karte | Ring im Raster, 6-s-Fassung nur Hook, Lösung, Termin |

**Abnahmekriterien je Spot (alle Messwerte in den Bericht)**
1. Standbilder: je Szene bei 0 %, 50 %, 100 % und am Textende; Kontaktbogen 1 Bild je Sekunde (zur Bewegungsdichte 3 bis 4 je Sekunde); Hook-Standbilder bei 0,5 s und 1,8 s. Feinbilder (18 Bilder je 0,6 s) aus dem fertigen MP4 an jedem Übergang und jeder schnellen Fahrt.
2. Lesezeit: Tabelle Zeile, Wörter, Soll `max(1 s; 0,35 s × Wörter + 0,5 s)`, Ist; kein Wert unter Soll.
3. Hook: höchstens 5 Wörter, Ereignis in 0,5 s, kein Logo vor 5 s.
4. Text steht still: Pixeldifferenz 0 über 0,5 s im Textrechteck nach dem Einlaufen.
5. Safe-Zones (Pixel siehe `b2b-ad-hooks-schnitt`): 9:16 x 72 bis 888, y 288 bis 1248; 1:1 Rand 90 px; 16:9 Rand 96 px; Prüfung per Code.
6. Ton: −16 LUFS ± 1, True Peak höchstens −1 dBTP, LRA höchstens 8 LU, Stille vor dem Höhepunkt, keine Fläche über 2 s, Sync höchstens 1 Frame (17 ms bei 60 fps), Mono-Test. Dazu (`stem_messen.py`): Musik-Lücken mindestens 2 je 15 s, Spanne mindestens 8 dB, Effekte höchstens 0,8 je s (stark höchstens 0,3), Effekt minus Musik im Fenster höchstens +6 dB. Fassung ohne Musik und Effekt-Spur allein liegen bei.
7. Übergänge: jeder mit sichtbarer Ursache, höchstens 2 Arten, Frames −1, 0, +1 geprüft.
8. Tote Luft: keine Strecke über 0,6 s (36 Frames bei 60 fps) ohne Ereignis außer Endkarte und Lesezeit.
8a. Bildrate 60, Bilderzahl gleich Dauer × 60, Bewegungsunschärfe aus Teilbildern (Weg je Bild ÷ Teilbilder höchstens 6 px), keine Geisterkopien in den Feinbildern.
9. Marke: Ring und Logo aus Originaldateien, Farben nach Tabelle, REMIRA in Großbuchstaben.
10. `teuer-check` Teile A, B und E ohne Nein.
11. Seite an Seite mit einer Referenz und der Vorfassung: die drei Fragen aus `abnahme-v2.md` §5 schriftlich beantwortet, dritte Frage mit Ja.

## 6. Seiten: Motion-Ideen und Abnahme
Gemeinsam: Hauptmenü wie oben, Signature-Element Ring, eine große Idee je Seite plus 3 bis 5 Mikro-Interaktionen, die überall gleich funktionieren (magnetischer Knopf, Tilt-Karte, Einblenden mit Staffel, Zähler, Spotlight), Wortlaut des Knopfes einheitlich „Demo anfragen“, jede Seite mit einem H1.

| Seite | Große Idee | Abschnitte (Module) |
|---|---|---|
| **Start** | Hero: H1 mit einer Zeile, Ring in 3D mit Handy-Fallback, ein Knopf. Beim Scrollen ordnet sich ein Chaos aus Etiketten zum Ring (Scroll-Bühne mit 3 Zuständen) | Hero-Ring, Bühne „Chaos zu Ordnung“, Produktkarten Commerce (Kasse, Warenwirtschaft, Order Management, Filial-App, Payment, Customer Hub) als Tilt-Karten, Zahlenband (nur belegte Zahlen), Referenz-Platzhalter, Demo-Banner |
| **Commerce** | Eine Seite statt 40 Bildschirme: Produkt-Navigator als Kartenstapel, der sich beim Scrollen umlegt | Hero, Navigator, je Produkt ein Block mit Mini-Motion (`saas-produkt-motion`), Branchen-Verweis, Demo-Banner |
| **Produkt-Template** | Ein Template für alle Commerce-Produkte: Titel, Kernnutzen, animierte Oberfläche, 3 Vorteile, Verbindung zu anderen Produkten | Hero kompakt, Produkt-Motion-Modul (Felder: Szene, Texte, Zahlen), Vorteile, Verwandte Produkte, Demo |
| **Kontakt/Demo** | Ruhige Seite: Formular zuerst, kleine Ring-Animation beim Absenden | Formularmodul (nur HubSpot-Formular), Vertrauensleiste ohne Kundenlogos, Terminhinweis |

**Abnahmekriterien je Seite**
1. Viewports 1440, 390 und 360 px: Screenshots oben, Mitte, unten; kein horizontaler Überstand; Touch-Ziele mindestens 44 px; Fließtext mindestens 16 px.
2. Lighthouse mobil: Performance mindestens 90, Barrierefreiheit mindestens 95; LCP höchstens 2,5 s, CLS unter 0,1, INP unter 200 ms; Werte als Tabelle.
3. Reduzierte Bewegung: mit Emulation `prefers-reduced-motion: reduce` zeigt jede Seite Endzustand, keine Animation, kein Three.js.
4. Handy: Three.js wird nicht geladen (Netzwerk-Tab), Ring zeigt Standbild.
5. Bildrate mit 4-facher CPU-Drosselung: Median höchstens 17 ms, keine Frames über 34 ms.
6. Module: zwei Instanzen derselben Sorte auf einer Seite funktionieren; Felder vollständig; Dateinamen mit `remira-` Präfix; Konsole fehlerfrei.
7. Eine H1, Texte als Felder, keine Gedankenstriche, REMIRA in Großbuchstaben.
8. `teuer-check` Teile A und C.

## 7. Grenzen
- Keine Änderung in HubSpot, keine Veröffentlichung ohne Freigabe der Marketingleitung.
- Nur öffentliche Informationen von remira.com. Keine Kundenzitate, keine Personennamen, keine echten Kundenlogos.
- Keine Bibliotheken ohne passende Lizenz, keine Google Fonts, keine KI-Bilder, KI-Videos oder Stimmen.
- Der Ton kann nicht angehört werden: jede Tonaussage ist eine Messung (ffmpeg, Spektrogramm).
- Kein Nachbau echter App-Oberflächen oder fremder Designs.

## 8. Ausgabeformat und Rückmeldung
Nach jedem abgeschlossenen Schritt (Spot, Kit, Seite) eine kurze Meldung:
1. Was ist fertig (Dateipfade, Auflösungen, Längen).
2. Messwerte in Tabellen: Lesezeiten, Lautheit, True Peak, Lighthouse je Seite und Viewport, Frame-Zeiten.
3. Was wurde nur in Standbildern geprüft, was in Bewegung, was nicht geprüft (Ton als „gemessen, nicht gehört“). Form: angesehen, gemessen, nicht geprüft (siehe `abnahme-v2.md` §7).
4. Die drei schwächsten Stellen laut `teuer-check` und ob behoben; Ergebnis des frischen Prüfers; die drei Antworten des Vergleichs Seite an Seite.
5. Offene Entscheidungen, höchstens drei, mit Empfehlung.
6. Was sich im Vergleich zur Vorgängerfassung geändert hat (nummeriert, mit Zahl: px, Frames, Sekunden).
7. Lizenzliste der verwendeten Bibliotheken mit Version.
8. Annahmen und Platzhalter (Kampagnenzeile, Englisch, Zahlen mit fehlender Quelle).
Verweise für Rückfragen: höchstens eine offene Frage am Ende.

## 9. Prüfkriterien für den Auftrag selbst
Der Auftrag ist erfüllt, wenn A und B v2 nach dem Ablauf aus 4.0 abgenommen sind (Schlüsselbilder freigegeben, Bericht mit Vergleich Seite an Seite), `kit.js` die Bausteine aus dem Paket nutzt, die vier Seiten als Module vorliegen und für jede Messzeile ein Wert im Bericht steht.
