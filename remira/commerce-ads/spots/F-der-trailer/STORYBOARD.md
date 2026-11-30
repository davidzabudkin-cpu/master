# Spot F „Der Trailer“ – Storyboard (Motion-Fassung v1, 26.11.2026)

Kinotrailer-Parodie über Click & Collect. Schmerz (Konzept, Zielgruppe E-Commerce-Leitung/Filialleitung): Click-&-Collect-Paket ist in der Filiale nicht auffindbar, die Kundin wartet. Produkt: Order Management (OMS) + App für Mobile Store Management („Store App“, „Filial-App“). CTA: „Persönliche Demo sichern“ / „Book your personal demo“. 25,6 s, ohne Stimme, DE + EN, 9:16, 16:9 (mit Letterbox-Balken), 1:1.

Humor über die Dramatik: große Trailer-Tafeln und Booms für ein verlegtes Paket. Keine echten Personen, keine KI-Bilder: Personen nur als Phosphor-Silhouetten (`person`), Kartons als Phosphor `package`.

Belege remira.com (`../../recherche/01-remira-website.md`): App für Mobile Store Management mit „Omnichannel-Services (Bestandsabfrage anderer Filialen, Click & Reserve, Click & Collect)“, nutzbar „auf Tablets, Smartphones oder auf einem Payment-Terminal“; OMS mit „Integriertes Lagerverwaltungssystem“. „Regal B3“ ist ein Bildbeispiel, keine Produktaussage. Keine Zahl im Spot.

## Motion-Fassung (Soll, Zeiten aus `src/data.js`)
| Zeit (s) | Zweck | Bild | Text im Bild (DE / EN) | Ton |
|---|---|---|---|---|
| 0,2–3,25 | Hook (Tafel 1) | Schwarz, Tafel; ab 1,1 s Silhouette (Mitarbeiterin) im Lichtkegel von oben | „Sie hatte nur einen Auftrag.“ / „She had one job.“ | leiser Boom, Ostinato C-Moll (Achtel, Bass), Intro ≈ −21 LUFS |
| 3,53–5,85 | Tafel 2 | Tafel; ab 4,35 s Handy → Pfeil → Laden | „Click & Collect.“ | Boom + Half-Time-Groove 90 BPM (Kick, tiefe Toms, Rim), leiser Tick bei den Icons |
| 6,2–9,85 | Problem (Tafel 3) | Tafel oben; ab 6,95 s dunkle Regale mit Kartons; 7,3–9,6 s Taschenlampen-Kegel sucht langsam, landet auf einem leeren Fach (wird rot) | „Das Paket: unauffindbar.“ / „The parcel: missing.“ | Boom, Klick der Taschenlampe, tiefer Tom auf dem leeren Fach |
| 10,2–12,87 | Problem (Tafel 4) | Tafel; ab 10,9 s Kundin-Silhouette + Uhr, Zeiger tickt im Beat | „Die Kundin: wartet.“ / „The customer: waiting.“ | Boom, Uhr-Ticks, Tom-Wirbel steigt an |
| 12,87–13,5 | harter Schnitt | Schwarz | | **Stille** (digital null) |
| 13,5–14,2 | Wendung | REMIRA-Ring fliegt ein (Original-SVG), landet | | leiser Aufzug, Einschlag auf der Landung, heller Groove 120 BPM Es-Dur mit Plucks |
| 14,5–17,2 | Lösung | Tablet: „Abholung“, Lagerplatz „Regal B3“ (leuchtet ab 15,2 s blau); ab 15,7 s Mitarbeiterin + Kundin, Paket wandert 15,95–16,45 s hinüber, Chip „Abgeholt“ mit Häkchen | „Abholung · Lagerplatz · Regal B3“ / „Pickup · Location · Shelf B3“ · „Abgeholt“ / „Collected“ | Pop, Ding, Whoosh, Bestätigungston |
| 17,7–20,8 | Pointe (Tafel 5) | Schwarz, Ring bleibt oben stehen, Schlusstafel | „Click & Collect, das funktioniert.“ / „Click & Collect, done right.“ | Groove läuft |
| 21,2–25,6 | CTA | `endCard()`: Ring fährt ins Original-Logo, Kampagnenzeile, Button, remira.com | „Ein Laden. Ein Bestand. Ein System.“ · „Persönliche Demo sichern“ · remira.com | Drums stoppen, Es-Dur-Akkord klingt aus |

Regeln eingehalten (Soll): jede Tafel einzeln mit Lesezeit (2,5 Wörter/s + 1 s), Text steht still (kein Zoom/keine Kamera unter Text), ein Bild-Ereignis nach dem anderen, 9:16-Inhalte zwischen y 230 und 1660, 16:9 alles innerhalb der Letterbox (y 138–942).

## Darsteller-Fassung (später, Dreh oder Agentur; Konzept 30 s 16:9 + 15 s 9:16)
Rollen (Casting, Model-Release, keine echten Mitarbeitenden oder Kunden, keine Namen): **Verkäuferin** (Hauptrolle, „Sie“), **Kundin** (wartet an der Kasse), optional **Filialleitung** (Statist). Drehort: Filiale mit Lager (Showroom Dortmund prüfen, siehe Recherche „Showroom … Ambiente eines modernen Pop-up-Stores“). Stil: Trailer-Licht (harte Seitenlichter, Gegenlicht, Dunst nur dezent), Tafeln wie in der Motion-Fassung zwischen die Shots geschnitten.

| # | Dauer | Shot | Kamera / Licht | Tafel danach | Ton |
|---|---|---|---|---|---|
| 1 | 2 s | Verkäuferin von hinten im Gegenlicht vor der Lagertür, Tablet nicht in der Hand | Totale, statisch, Gegenlicht | „Sie hatte nur einen Auftrag.“ | Boom |
| 2 | 1,5 s | Detail: Handy der Kundin zeigt „Abholbereit“ (generisches UI, keine echte App) | Makro, Schärfe zieht | „Click & Collect.“ | Boom, Groove |
| 3 | 3 s | Lager dunkel, Taschenlampe tastet Kartonreihen ab, Staub im Licht | Handkamera langsam, nur Lampenlicht | | Toms |
| 4 | 1,5 s | Verkäuferin zieht einen Karton heraus: falsches Etikett, dramatischer Blick | Nah, Zeitlupe 50 % | „Das Paket: unauffindbar.“ | Boom |
| 5 | 2 s | Kundin an der Kasse, tippt auf die Armbanduhr, Wanduhr tickt | Halbnah, statisch; Insert Uhr | „Die Kundin: wartet.“ | Ticks, Wirbel |
| 6 | 0,6 s | Schwarz | | | Stille |
| 7 | 1 s | REMIRA-Ring als Motion-Ebene über Schwarz | Grafik aus `ring()` | | Einschlag, Groove Es-Dur |
| 8 | 3 s | Verkäuferin mit Tablet (generischer Screen „Lagerplatz Regal B3“ als Motion-Overlay), geht direkt zum Regal, greift Paket | Steadicam, hell, normales Licht | | Pluck-Groove |
| 9 | 2 s | Übergabe an der Kasse, Kundin lächelt, Nicken | Halbnah, warm | „Click & Collect, das funktioniert.“ | Groove |
| 10 | 4,5 s | Endkarte wie Motion-Fassung | `endCard()` | | Akkord klingt aus |

15-s-Schnitt 9:16: Shots 1, 3, 5 (je 1,5 s) mit Tafeln, 6–9 verkürzt, Endkarte 4 s. Vor Dreh: Drehgenehmigung Filiale, Model-Releases, Freigabe Marketingleitung.
