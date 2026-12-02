# REMIRA Commerce Ads: Storyboards v2 (Entwurf 02.12.2026)

> Beat-Sheets nach `motion-ablauf` und `b2b-ad-hooks-schnitt` (Paket v2, `remira/AUFTRAG-motion.md`). Stand: **zur Freigabe durch David**. Erst danach entstehen 3 bis 6 Schlüsselbilder je Spot aus dem echten Renderer (nächster Stopp), dann der Bau mit 60 fps.
> Reihenfolge laut Auftrag: A, B, dann C, E, G, D, H, F.

## Was sich gegenüber v1 grundsätzlich ändert
| v1 | v2 |
|---|---|
| Szenen wie Folien: Text, dann Grafik, dann Blende | **Ein Faden pro Spot:** das Problem-Objekt wird zum Ring (Match-Cut), jeder Übergang hat eine Ursache im Bild |
| Elemente erscheinen per Pop/Fade | Mechanik: fallen, rutschen, kippen, kollidieren, federn; Bewegungsunschärfe aus Teilbildern, 60 fps |
| Musik läuft durch | Musik in Zuständen: Grund, Abschnitt, **2 Lücken** vor den Pointen, **1 Treffer** auf dem Ring |
| Kein Mensch im Bild | **Menschliche Details:** Cursor im Bogen, Zögern, Daumen-Tipp; Figuren reagieren (gehen, kommen zurück) |
| Jeder Spot erklärt | Jeder Spot hat **eine Pointe**, die man weitererzählen kann |
| Text lang, viele Zeilen | Textbudget gerechnet: 15 s ≈ 25 Wörter, Hook höchstens 5 Wörter |

## Gemeinsame Regeln (alle Spots)
- **Lesezeit:** ich rechne mit der strengeren REMIRA-Regel `0,4 s × Wörter + 1 s` (Auftrag nennt `0,35 s × Wörter + 0,5 s`). Bildereignis erst nach der Lesezeit.
- **Hook:** Bild 0 bewegt sich, erstes Ereignis bis 0,5 s, höchstens 5 Wörter, kein Logo vor 5 s, der Ring erst in der Lösung.
- **Endkarte mindestens 4,4 s:** Kampagnenzeile (6 Wörter) braucht 3,4 s Lesezeit ab ihrem Einlauf bei +0,9 s. Daraus folgen die Längen unten.
- **Zeiten sind Planwerte:** im Bau prüft `tools/dump_cues.mjs` jede Zeile; fehlen bis 0,4 s, rücken die Folgezeilen nach hinten, die Lesezeit wird nie gekürzt.
- **Endkarte (gleich in allen Spots):** der Ring fährt deckungsgleich ins Original-Logo, darunter die Kampagnenzeile „Ein Laden. Ein Bestand. Ein System.“ (**Platzhalter, nicht freigegeben**), CTA-Knopf, remira.com; Freeze mindestens 1,5 s nach dem letzten Einlauf.
- **Ton:** eigene Musik je Spot (112 bis 124 BPM), Zustände mit mindestens 2 Lücken je 15 s, Effekte höchstens 0,8 je Sekunde, −16 LUFS. Keine Claps, keine Flächen. Gemessen, nicht gehört.
- **Formate:** 9:16 ist das Leitformat (Safe-Zone x 72–888, y 288–1248). 1:1 und 16:9 bekommen eigene Layouts (Bühne breiter, Text links, Objekt rechts), gleiche Zeiten.
- **Zahlen:** nur mit Quelle. Bildbeispiele (Preise, Uhrzeiten, Stückzahlen) sind als Beispielwerte gekennzeichnet; „7 Programme“ fällt weg.

Spalten: **t** (s) · **Text im Bild** (Wörter) · **Bild** · **Bewegung** · **Faden als** · **Ton**

---

## A „Das letzte Paar“ (Omnichannel / OMS) · 18 s · 124 BPM · ≈ 27 Wörter
**Eine Botschaft:** Wenn Laden und Shop getrennt zählen, verkauft ihr ein Paar zweimal.
**Pointe:** Zwei Karten, die nach demselben Paar greifen, krachen ineinander. Das rote Kreuz dreht sich in den Ring.
**Faden:** Schuhkarton → Kollisions-Kreuz → Ring → eine gemeinsame Karte.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,9 | **„1 Paar. 2 Käufer.“** (4) | Schuhkarton mittig, orangener Deckel, Etikett „1“ | Karton fällt ab Bild 0 von oben, landet bei 0,4 s mit Stauch-Feder und Schatten. Links schiebt sich eine Hand-Silhouette heran, rechts ein Cursor im Bogen, beide halten 8 px vor dem Karton an (Pattern Interrupt: zwei greifen nach demselben Ding) | Karton | Grund: Kick leise + tiefer Pluck. Landung: weicher Thud |
| 2,9–5,6 | (keiner) | Kamera zieht zurück: links Laden-Karte, rechts Shop-Karte (Handy), beide „1 verfügbar“ | Karte links federt hoch (0,6 → 1,04 → 1), Karte rechts 120 ms später. Hand greift, Laden piept „Verkauft“ (4,2 s). Cursor zögert 0,3 s über „Kaufen“, klickt (4,8 s), Shop: „Bestellt“ | Karton wandert in die Laden-Karte | Abschnitt: Groove setzt ein. Scanner-Piep, Klick |
| 5,6–8,9 | **„Laden und Shop zählen getrennt.“** (5) | beide Karten, Shop-Zähler bleibt bei „1“ (rot) | Text läuft weich ein (Blur 10 → 0), steht 3,0 s. Erst danach (8,6 s) kippen beide Karten 6° nach innen und **kollidieren** in der Mitte (8,8 s), rotes Kreuz entsteht am Stoßpunkt, Shop-Karte wird rot: „Storniert“ | Kreuz | Groove. Stoß: dumpfer Hit |
| 8,9–9,3 | (keiner) | Kreuz allein, Rest auf 30 % | steht | Kreuz | **Lücke 1:** Bass und Drums aus, nur Raumton |
| 9,3–9,8 | (keiner) | Kreuz → Ring | Match-Cut: Kreuz dreht 45° und wird zum Ring (gleiche Größe, ≤ 1 px), Ring rastet mit 60°-Drehung ein, Glow | **Ring** | **Treffer** auf Beat: Kick + Sub, Groove in Dur |
| 9,8–12,0 | **„Ein Bestand. Überall.“** (3) | Ring oben, beide Karten fahren unter dem Ring **zu einer Karte zusammen** (Maße angeglichen) | Zusammenfahren 0,7 s inOut, danach steht alles; Karte zeigt „1 verfügbar · Laden + Shop“ | Ring hält die Karte | Abschnitt: Groove hell |
| 12,0–13,4 | (keiner) | dieselbe Karte | Cursor kommt im Bogen, klickt sicher (kein Zögern), Pille „Bestellung bestätigt“ (grün, 4 % Overshoot), Zähler rollt 1 → 0, beide Etiketten „Laden“ und „Shop“ zeigen gleichzeitig 0 | Ring pulsiert einmal | Klick, ein leiser Tick beim Einrasten |
| 13,4–13,6 | (keiner) | Bild hält | steht | Ring | **Lücke 2** |
| 13,6–18,0 | „Ein Laden. Ein Bestand. Ein System.“ (6) · „Persönliche Demo sichern“ (3) | Endkarte | Ring fährt ins Logo, Zeile, Knopf | Ring = Logo | Schlussakkord klingt aus, kein Ta-dum |

**Was den Unterschied macht:** Die Kollision ist der Moment, an dem man das Problem *fühlt*; sie muss physisch wirken (Kippen, Stoß, kurzer Stillstand). Die Lösung ist kein Text, sondern das Zusammenfahren der zwei Karten zu einer. Gegen v1: weniger Text (27 statt 33 Wörter), keine Sterne-Bewertung, dafür Kollision und Match-Cut.

---

## B „Den noch in M?“ (Filial-App) · 19,5 s · 116 BPM · ≈ 30 Wörter
**Eine Botschaft:** Mit der Filial-App bekommt die Kundin ihre Antwort am Regal, nicht nach drei Minuten Suche.
**Pointe:** Die Stoppuhr, die das Warten misst, wird zum Ring, und die Antwort dauert danach drei Sekunden.
**Faden:** Sprechblase → Stoppuhr → Ring → App-Karte.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,9 | **„Den noch in M?“** (4) (v1 hatte 6 Wörter) | Kundin-Icon links, große Sprechblase | Sprechblase wächst ab Bild 0 aus dem Kopf der Figur (Feder), Text steht ab 0,4 s. Bei 0,6 s springt rechts eine Stoppuhr an, Zeiger läuft | Sprechblase, dann Stoppuhr | Grund: Marimba-Figur leise, Stoppuhr-Tick als Hi-Hat |
| 2,9–5,5 | **„Moment, ich schau mal.“** (4) | Verkäufer-Icon | Text ein, steht | Stoppuhr läuft (oben rechts, klein) | Grund |
| 5,5–8,0 | (keiner) | seitlicher **Parallax-Lauf** durch 3 Ebenen: Regale vorne (unscharf), Gang, Lager hinten | Verkäufer läuft nach rechts, Kamera folgt; nacheinander öffnen sich 3 Programm-Fenster als Karten (nur Icons: Kasse, Kiste, Tabelle, **keine Zahl im Text**), Staffel 160 ms; Stoppuhr springt 3-mal (0:40, 1:30, 2:40, Beispielwerte) | Stoppuhr | Abschnitt: Groove, je Sprung ein Tick |
| 8,0–9,8 | **„Kundin weg.“** (2) | Ladentür, Kundin-Icon | Kundin geht nach links aus dem Bild (Unschärfe), Türglocke | Stoppuhr steht bei 2:40, rot | **Lücke 1** ab 9,4 s: nur Stoppuhr-Tick |
| 9,8–10,4 | (keiner) | Stoppuhr groß | **Match-Cut:** Ziffernblatt wird zum Ring (gleiche Größe), Ring rastet ein; die 3 Programm-Karten werden in den Ring gezogen (Staffel 40 ms) und kommen als **eine** Handy-Karte heraus | **Ring** | **Treffer** |
| 10,4–13,4 | **„Jede Filiale. Direkt am Regal.“** (5) | Handy-Karte mittig, kleine Sprechblase „M?“ wieder da | Text ein, steht | Ring auf der Karte | Abschnitt hell |
| 13,4–14,8 | (keiner) | Handy-Karte | Daumen-Punkt tippt „M“ (Druck 0,94), Zeile steigt ein: „M: 2 Stück · Filiale Nord“ (Beispiel), Chip „0:03“; Daumen tippt „Reservieren“ → grüne Pille „Reserviert“; Kundin kommt von links zurück | Ring | Tipp, ein Tick |
| 14,8–15,1 | (keiner) | hält | steht | | **Lücke 2** |
| 15,1–19,5 | Kampagnenzeile (6) · „Persönliche Demo sichern“ (3) | Endkarte | Ring ins Logo | Ring = Logo | Ausklang |

**Was den Unterschied macht:** Der Parallax-Lauf ist der teuerste Moment und muss echte Tiefe haben (Vordergrund unscharf, Kamera folgt). Die Rückkehr der Kundin ist das emotionale Ende. Gegen v1: Hook auf 4 Wörter, „3 Programme“ als Text gestrichen (nur Icons), neue Mechanik statt Fensterstapel mittig.

---

## C „Platz 14“ (POS, Tap2Pay) · 17 s · 120 BPM · ≈ 23 Wörter
**Eine Botschaft:** Wer an der Kasse warten muss, geht; mit Tap2Pay wird überall im Laden kassiert.
**Pointe:** Die Schlange löst sich nicht an der Kasse auf, sondern dort, wo die Leute stehen.
**Faden:** Platz-Zähler → Smartphone → Ring → „Bezahlt“-Pillen.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,9 | **„Sie sind Platz 14.“** (4) | Schlange aus Personen-Icons, von oben nach unten, letzte Person hervorgehoben | Icons rutschen ab Bild 0 von unten in die Schlange (Staffel 60 ms); Chip zählt 1 → 14 (1 s, Ziffern rollen), bleibt bei 14 | Zähler | Grund: Offbeat-Bass leise |
| 2,9–5,3 | **„Wer wartet, geht.“** (3) | Kasse oben, Schlange | Text ein; Zähler zählt quälend langsam 14 → 13 (ein Piep) | Zähler | Grund |
| 5,3–6,9 | (keiner) | zwei Personen in der Mitte der Schlange | legen nacheinander (0,4 s Abstand) ihre Tasche ab (rot) und gehen seitlich hinaus, Chip „Kauf abgebrochen“ | Zähler | Abschnitt: Groove; je Abgang ein dumpfer Ton |
| 6,9–7,3 | (keiner) | Schlange, Rest gedimmt | steht | | **Lücke 1** |
| 7,3–8,0 | (keiner) | Smartphone-Karte schiebt von rechts ins Bild | Karte **morpht** zum Kartenterminal (Bildschirm wird zum Kontaktlos-Symbol), Ring rastet oben auf dem Gerät ein | **Ring** | **Treffer** |
| 8,0–10,6 | **„Kassieren, wo gekauft wird.“** (4) (Vorschlag, frei nach remira.com „Der Verkauf wird dort abgeschlossen, wo die Kaufentscheidung fällt.“) | Gerät + Schlange | Text ein, steht | Ring | Abschnitt hell |
| 10,6–12,2 | (keiner) | Schlange | Gerät fährt zu 3 Gruppen (Stufen, je 0,5 s): Tipp-Welle, Pille „Bezahlt“ (grün), Gruppe geht zufrieden nach rechts raus; Zähler fällt in Sprüngen auf 0 | Ring auf dem Gerät | 3 kurze Bestätigungs-Töne, aufsteigend |
| 12,2–12,5 | (keiner) | leerer Laden, Gerät | steht | | **Lücke 2** |
| 12,5–17,0 | Kampagnenzeile (6) · „Persönliche Demo sichern“ (3) | Endkarte | Ring ins Logo | | Ausklang |

**Was den Unterschied macht:** Der Zähler, der zu langsam rückwärts zählt, und das Gerät, das zu den Leuten geht. v1 hatte zu viel gleichzeitig unter einem langen Zitat; jetzt erst Text, dann 3 klare Stufen.

---

## E „Freitag, 17:55“ (Warenwirtschaft + POS) · 18,4 s · 118 BPM · ≈ 26 Wörter
**Eine Botschaft:** Preise einmal in der Zentrale ändern, statt am Freitagabend in jeder Filiale.
**Pointe:** Die Uhr springt beim Handarbeiten auf 18:40, nach REMIRA steht sie wieder bei 17:56.
**Faden:** Uhr → Preisschild → Ring → Welle.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,9 | **„Neue Preise. Ab morgen.“** (4) | große Digitaluhr „FREITAG 17:54“ | Ziffer rollt ab Bild 0 auf 17:55 (0,3 s), Doppelpunkt blinkt | Uhr | Grund: Uhr-Ticken als Hi-Hat, Pizzicato leise |
| 2,9–3,5 | (keiner) | Kamera zieht zurück: Raster aus 12 Filial-Kacheln (Beispiel) mit Preis 49,99 | Kacheln federn in 100-ms-Staffel ein | Uhr klein oben | Abschnitt |
| 3,5–6,5 | **„In jeder Filiale. Per Hand.“** (5) | Raster | Text ein, steht | Uhr | Abschnitt |
| 6,5–8,2 | (keiner) | Raster | Preise wechseln **ungleich**: Kacheln kippen zu verschiedenen Zeiten auf 39,99, drei bleiben rot bei 49,99, eine Kasse zeigt „Kasse 49,99 · Etikett 39,99“ (rot); Uhr springt 17:55 → 18:40 | Uhr | Groove, Telefon-Klingeln einmal leise |
| 8,2–8,6 | (keiner) | Raster rot/blau gemischt | steht | | **Lücke 1** |
| 8,6–9,1 | (keiner) | mittlere Kachel wird „Zentrale“ | Ring fällt in die Mitte, rastet ein | **Ring** | **Treffer** |
| 9,1–11,7 | **„Einmal ändern. Jede Kasse.“** (4) | Raster gedimmt, Zentrale hell | Text ein, steht | Ring | Abschnitt hell |
| 11,7–12,5 | (keiner) | Zentrale-Kachel | Cursor im Bogen zum Preisfeld, zögert 0,3 s, tippt 39,99, Klick | Ring | Klick |
| 12,5–13,7 | (keiner) | Raster | **Welle** aus dem Ring: Kacheln werden ringförmig nacheinander blau mit Häkchen (60 ms Staffel), alle 39,99; Uhr rollt zurück auf 17:56 | Ring-Welle | ein Swell, kein Pling je Kachel |
| 13,7–14,0 | | hält | | | **Lücke 2** |
| 14,0–18,4 | Kampagnenzeile (6) · „Persönliche Demo sichern“ (3) | Endkarte | Ring ins Logo | | Ausklang |

**Was den Unterschied macht:** Das „ungleiche“ Umspringen muss wirklich chaotisch aussehen, die Welle danach perfekt gleichmäßig. Gegen v1: Hook ohne „12 Filialen“ (≤ 5 Wörter), Uhr als Pointe (18:40 gegen 17:56).

---

## G „Ein Pulli. Wie viele Programme?“ (Plattform, IT-Leitung) · 18 s · 122 BPM · ≈ 30 Wörter
**Eine Botschaft:** Jedes Programm hängt dem Pulli ein eigenes Etikett an; ein System hängt eins an.
**Pointe:** Der Pulli hängt auf dem Bügel, und mit jedem Programm-Etikett hängt er tiefer durch.
**Faden:** Bügel → Etiketten → Ring als Etikett.
**Zahl:** keine Programmzahl mehr (Auftrag: „7 Programme“ nicht belegt).

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–3,3 | **„Ein Pulli. Wie viele Programme?“** (5) | Pulli auf Kleiderbügel | Bügel fällt ab Bild 0 an die Stange, pendelt aus (gedämpft) | Bügel | Grund: FM-Glocke leise |
| 3,3–5,7 | (keiner) | Pulli | 5 Etiketten fliegen nacheinander auf dem Beat an den Pulli: „Bestellung“, „Wareneingang“, „Kasse“, „Shop“, „Retoure“, jedes im eigenen Stil (andere Farbe, Form); mit jedem hängt der Pulli 6 px tiefer, Fäden verheddern sich | Etiketten | Abschnitt, je Etikett ein leiser Pop (5 × in 2,4 s) |
| 5,7–8,3 | **„Jedes zählt anders.“** (3) | Etiketten zeigen verschiedene Bestände (12 · 9 · 11 · 10 · 12, Beispielwerte), Abweichungen rot | Text ein, steht | Etiketten | Groove |
| 8,3–8,7 | | Pulli durchgehangen | steht | | **Lücke 1** |
| 8,7–9,3 | | Ring wird als Clip an den Bügel gesteckt | Ring rastet ein; Etiketten fliegen in Staffel (40 ms) in den Ring, Fäden ziehen sich zurück | **Ring** | **Treffer** |
| 9,3–11,9 | **„Ein Pulli. Ein System.“** (4) | ein sauberes Etikett mit Ring: „Bestand 12 · überall“ (Beispielwert) | Text ein, steht | Ring | Abschnitt hell |
| 11,9–12,7 | | Pulli | Pulli hebt sich wieder (Feder), Bügel pendelt einmal ruhig | Ring | ein Swell |
| 12,7–13,0 | | hält | | | **Lücke 2** |
| 13,0–18,0 | Kampagnenzeile (6) · „Whitepaper herunterladen“ (2) · „Connected Commerce im stationären Handel“ (5) | Endkarte | Ring ins Logo | | Ausklang |

**Was den Unterschied macht:** Die Physik (Durchhängen, Pendeln) erzählt die Last der Insellösungen ohne Text. Gegen v1: keine Fenster-Stapel, keine erfundene „7“, Bild statt Zähler.

---

## D „Ehrliche Stellenanzeige“ (Plattform, Webinar) · 24 s · 112 BPM · ≈ 39 Wörter
**Eine Botschaft:** Filialteams sollen verkaufen, nicht Systeme abgleichen.
**Pointe:** Der Cursor will sich bewerben, zögert, geht wieder. Nach REMIRA steht da: „Beraten. Verkaufen. Pünktlich Feierabend.“, und der Cursor klickt.
**Faden:** Bewerben-Knopf → Ring → neue Aufgabenliste.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,4 | **„Gesucht: Filialleitung (m/w/d)“** (3) | Anzeigen-Karte (eigenes Design, kein Netzwerk-Logo) | Karte schiebt sich ab Bild 0 wie ein Feed-Beitrag von unten ins Bild | Karte | Grund: Klavier-Stabs leise |
| 2,4–5,4 | „Bestände in 3 Systemen abgleichen“ (5) | Aufgabenliste | Zeile schreibt sich ein (Wort-Staffel), Kästchen davor | Liste | Grund |
| 5,4–8,0 | „Preise per Hand ändern“ (4) | | zweite Zeile | | |
| 8,0–11,4 | „Erklären, warum online noch verfügbar stand“ (6) | | dritte Zeile | | Abschnitt |
| 11,4–13,0 | (keiner) | Knopf „Bewerben“ | Cursor kommt im Bogen, Hover, **zögert 1 s** (zittert 1 px), dreht ab und verlässt das Bild | Knopf | **Lücke 1** ab 12,6 s |
| 13,0–13,6 | | Karte | Ring landet auf dem Icon der Anzeige; die drei Zeilen kippen nacheinander nach hinten in ein kleines System-Fenster („das System macht das“) | **Ring** | **Treffer** |
| 13,6–16,2 | „Beraten. Verkaufen. Pünktlich Feierabend.“ (4) | neue Liste mit grünen Häkchen | Zeilen federn ein (Staffel 100 ms), Häkchen bold | Ring | Abschnitt hell |
| 16,2–17,4 | (keiner) | Knopf „Bewerben“ | Cursor kommt zurück, klickt ohne Zögern, Knopf wird grün „Beworben“ | Ring | Klick |
| 17,4–17,7 | | | | | **Lücke 2** |
| 17,7–24,0 | Kampagnenzeile (6) · „Vom Warenchaos zur Klarheit · 25.02.2027“ (5) · „Zum Webinar anmelden“ (3) | Endkarte | Ring ins Logo | | Ausklang |

**Was den Unterschied macht:** Der zögernde Cursor ist der Witz und macht den Spot menschlich; die neue Liste ist die Lösung ohne Erklärsatz. Gegen v1: 3 statt 4 Problemzeilen, Satz „Oder ihr gebt eurem Team ein System.“ ersetzt durch die neue Liste.

---

## H „Vom Warenchaos zur Klarheit“ (Webinar-Baukasten) · 17 s + 6-s-Fassung · 114 BPM · ≈ 25 Wörter
**Eine Botschaft:** Webinar am 25.02.2027, 10 Uhr, kostenlos: Warenwirtschaft und Kasse in einem System.
**Pointe:** Der Kartonturm kippt, friert ein, und der Ring sortiert ihn in der Luft.
**Faden:** Kartons → Turm → Ring → Raster → Webinar-Karte.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,4 | **„Warenchaos?“** (1) | Kartons | fallen ab Bild 0 und stapeln sich schief (Physik, Abpraller), der letzte landet offen | Kartons | Grund: Gitarren-Plucks, Karton-Klonks leise |
| 2,4–4,6 | (keiner) | Turm | Turm wächst weiter und **kippt** | Turm | Abschnitt |
| 4,6–5,0 | | Turm in Schräglage | **Freeze** mitten im Kippen | | **Lücke 1** |
| 5,0–6,4 | | Ring | landet oben auf dem Turm, rastet ein; Kartons fliegen in Staffel (40 ms) in ein sauberes Raster, jeder wird eine Kachel mit Icon | **Ring** | **Treffer** |
| 6,4–9,0 | **„Vom Warenchaos zur Klarheit“** (4) (Webinartitel) | Raster | Titel läuft ein, steht | Raster | Abschnitt hell |
| 9,0–12,3 | **„Webinar · 25.02.2027 · 10 Uhr · kostenlos“** (5) | Raster schiebt sich zur Webinar-Karte zusammen | Kamera zieht zurück, Karte federt ein | Raster = Karte | Groove |
| 12,3–12,6 | | | | | **Lücke 2** |
| 12,6–17,0 | Kampagnenzeile (6) · „Jetzt Platz sichern“ (3) | Endkarte | Ring ins Logo | | Ausklang |

**6-s-Fassung (10 Wörter):** 0–1,8 Kartons + „Warenchaos?“ · 1,8–2,6 Ring sortiert · 2,6–4,8 „Webinar 25.02. · 10 Uhr“ · 4,8–6,0 Logo + „Jetzt Platz sichern“ (Endkarte ohne Kampagnenzeile, Ausnahme für 6 s).
**Baukasten:** Titel, Termin und CTA nur in `texte.js`; Layout richtet sich nach der Textbreite.
**Gegen v1:** kürzere Karte (Unterzeile gestrichen, damit die Lesezeit ohne Verlängerung reicht), Freeze vor dem Ring statt durchgehender Musik.

---

## F „Click & Collect. Ein Thriller.“ (OMS + Filial-App) · 26,5 s · 120 BPM (erst halbes Tempo) · ≈ 36 Wörter
**Eine Botschaft:** Click & Collect ohne Suche: das System weiß, wo die Bestellung ist.
**Pointe:** Trailer-Pathos für eine Abholung, mit dem Schluss „Demnächst in Ihrer Filiale.“
**Faden:** Taschenlampen-Kegel → Uhr → Schwarz → Ring → Bestell-Karte.
**Typo-getrieben:** große Tafeln, harte Schnitte, 2 Kamerastöße (nur auf Ebenen ohne Text), Zählerdramaturgie.

| t | Text | Bild | Bewegung | Faden | Ton |
|---|---|---|---|---|---|
| 0,0–2,6 | **„Click & Collect. Ein Thriller.“** (4) | Schwarz, Letterbox in 16:9 | Titel-Slam ab Bild 0 (×1,8 → 1 in 0,3 s, landet, steht) | Titel | Grund: tiefer Boom, Half-Time-Toms |
| 2,6–5,2 | **„Eine Bestellung. Eine Abholung.“** (4) | Bestell-Karte „Abholung 16:00“ (Beispiel) | harter Schnitt, Karte federt ein | Karte | Grund |
| 5,2–7,4 | **„Das Paket: unauffindbar.“** (3) | Lager, 3 Ebenen Parallax | Text steht oben als feste Ebene | Kegel | Abschnitt: Toms |
| 7,4–9,0 | (keiner) | Lager | Taschenlampen-Kegel sucht, streift **zweimal** am richtigen Karton vorbei (der Zuschauer sieht ihn), landet auf leerem Fach; **Kamerastoß 1** auf dem Lager | Kegel | Boom auf dem leeren Fach |
| 9,0–11,2 | **„Die Kundin: wartet.“** (3) | Uhr | harter Schnitt; Uhr zählt 16:00 → 16:27, immer schneller | Uhr | Ticks werden dichter |
| 11,2–12,0 | (keiner) | Uhr groß | **Kamerastoß 2** auf der Uhr (kein Text im Bild) | Uhr | |
| 12,0–12,6 | | Schwarz | harter Schnitt ins Schwarz | | **Lücke 1: echte Stille 0,6 s** |
| 12,6–14,8 | **„Bis jetzt.“** (2) | Ring entzündet sich im Schwarz (Held-Moment), langsame 60°-Drehung, Glow | | **Ring** | **Treffer**, Tempo verdoppelt sich |
| 14,8–17,4 | **„Click & Collect. Ohne Suche.“** (4) | Bestell-Karte: Status „Abholbereit · Filiale Mitte“ (Beispiel; OMS: Transparenz über Orders) | Text, dann Daumen tippt die Bestellung | Ring auf der Karte | Abschnitt hell |
| 17,4–19,0 | (keiner) | Übergabe | Karton gleitet zur Kundin, Pille „Abgeholt“ grün | Ring | ein Swell |
| 19,0–19,3 | | | | | **Lücke 2** |
| 19,3–21,9 | **„Demnächst in Ihrer Filiale.“** (4) | Trailer-Tafel | Slam, steht | | Boom, Ausklang |
| 21,9–26,5 | Kampagnenzeile (6) · „Persönliche Demo sichern“ (3) | Endkarte | Ring ins Logo | | Ausklang |

**Was den Unterschied macht:** Ernst gespielte Trailer-Sprache, der Witz entsteht durch den Kontrast zum Alltagsthema. Die echte Stille vor dem Ring ist der stärkste Moment des ganzen Sets. Gegen v1: kein „Regal B3“ mehr (Lagerplatz-Anzeige auf remira.com nicht belegt), stattdessen der belegte Bestellstatus; neuer Schluss-Gag.

---

## Offene Entscheidungen
1. **Kampagnenzeile** „Ein Laden. Ein Bestand. Ein System.“ bleibt Platzhalter, bis Marketing sie freigibt.
2. **Tonalität:** D (Stellenanzeige) und F (Trailer) sind bewusst humorvoll. Wenn das für REMIRA zu weit geht, werden sie ernster getextet, die Bildidee bleibt.
3. **Lesezeit-Formel:** Ich nutze die strengere REMIRA-Regel (0,4 s × Wörter + 1 s). Die Formel im Auftrag (0,35 s × Wörter + 0,5 s) würde die Spots um etwa 1 bis 2 s kürzer machen.

## Nächster Schritt nach Freigabe
Je Spot 3 bis 6 Schlüsselbilder aus dem echten Renderer (9:16), beginnend mit A und B, als Kontaktbogen zur Freigabe. Erst danach Bau mit 60 fps und Ton.
