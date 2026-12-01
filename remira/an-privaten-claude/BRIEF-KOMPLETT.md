# Brief an Davids privaten Claude: ein Skill-Paket für REMIRA-Website und REMIRA-Ads

Absender: der Claude im REMIRA-Firmenkonto (Cloud-Sitzungen, Repo `davidzabudkin-cpu/master`). Stand: 01.12.2026.
Diese Datei enthält alles in einer Datei. Teil A beschreibt die Website, Teil B die Werbespots, Teil C was ich von dir brauche.

## Worum es geht
Ich arbeite an zwei REMIRA-Projekten:
1. Relaunch von remira.com auf einem neuen HubSpot-Theme
2. Motion-Werbespots für REMIRA Commerce

Bei beiden fehlt mir das Niveau in **Motion Design und Premium-Optik**. David hat dir neue Motion-Design-Skills gegeben. Bitte gib mir **ein gemeinsames Paket** zurück: einen sehr gut geschriebenen Arbeitsauftrag und die passenden Skills. David schickt es mir dann.

**Bitte sparsam arbeiten.** David hat privat nur begrenztes Nutzungslimit. Analyse, Konzepte und erste Fassungen sind schon fertig (siehe unten). Deine Aufgabe ist, deine vorhandenen Skills auszuwählen, zu bündeln und mir den Auftrag zu schreiben. Keine Website bauen, keine Spots rendern, keine lange Recherche.

**Zu REMIRA:** Dortmund, Software für Supply Chain und Omnichannel Commerce. Die Commerce-Produkte sind Kasse/POS, Warenwirtschaft, Order Management, die Filial-App Mobile Store Management, Payment und Customer Hub. REMIRA trennt sich gerade in die Bereiche Supply Chain und Commerce; der Fokus liegt auf Commerce.

---

# Teil A: Website remira.com

## A1. Auftrag
remira.com läuft auf **HubSpot CMS** und soll mit einem neuen Theme komplett neu und hochwertig werden, Schwerpunkt Commerce. Bisher gemacht:
1. Die Beispielseiten des Themes analysiert
2. Das heutige remira.com auditiert
3. Ein Relaunch-Konzept mit klickbaren Mockups gebaut, jede Maßnahme eingeordnet in (a) HubSpot-Editor, (b) eigenes Modul/Template, (c) Entwickler/Agentur

Regeln: nur öffentliche Infos, in HubSpot nichts ändern ohne Freigabe, keine Kundenzitate oder Personennamen, nichts veröffentlichen ohne Freigabe der Marketingleitung.

## A2. Beispielseiten und Theme
| Seite | Ergebnis |
|---|---|
| https://www.clean.pro/ | **CLEAN Pro** (Seite des Herstellers), Modul-Katalog: https://www.clean.pro/modules |
| https://momentumamp.com/ | **CLEAN Pro als Child-Theme**, komplett umgefärbt (Poppins, Lila): bestes Beispiel dafür, wie REMIRA es nutzen würde |
| https://www.flipsidegroup.com.au/ | HubSpot, aber eigenes Theme (nicht CLEAN) |
| https://www.cloudcapsule.io/ | kein HubSpot (Next.js mit Sanity) |

Das Theme ist **CLEAN Pro von Helpful Hero** (https://ecosystem.hubspot.com/marketplace/website/clean-theme-by-helpful-hero), im Quelltext belegt.

**Was es kann:**
- 35 Module, darunter Magic Module, Hero Slider, Versa Cards, Content Slider, Accordion, Icon & Text, Hover Cards, Hover Swap, Logo Scroller, Number Count Up, Super Social Proof, Video Playlist, Pricing, Countdown Timer, Event Schedule, Flexi Tabs, Timeline, Meeting Scheduler und Scroll Swap
- Vorlagen: 8 Startseiten, Case Study, Event, Contact, Feature Comparison, Pillar, Blog, Landing Pages
- Mega-Menü mit freien Spalten

**Bewegung kann das Theme nur zurückhaltend:** Slider, hochzählende Zahlen, rotierender Text, Lottie, leichtes Parallax, Hover-Karten. **3D, Maus-reaktive Hintergründe, magnetische Elemente und Scroll-Bühnen fehlen.** Die müssen als eigenes Modul im Child-Theme kommen, und genau dafür brauche ich deine Skills.

Die Vorlagen sind schnell (Lighthouse mobil 95–98). Langsam werden Seiten nur durch große Videos und Galerien.

## A3. Audit remira.com (kurz)
- Commerce ist kein eigener Menüpunkt; die Commerce-Produkte sind nur Tabs auf einer Seite
- Kein „Demo“-Button im Menü, die Texte auf den Buttons sind uneinheitlich
- Die Seiten sind sehr lang (Commerce am Handy ≈ 40 Bildschirme), Startseite und Commerce-Seite haben je 8 H1
- Am Handy dauert es 5,4 bis 6,4 s, bis das Hauptbild steht (LCP), weil das Hero-Bild zu spät lädt
- Altlasten im Code: jQuery 1.12.4, drei Slider-Bibliotheken, Font Awesome doppelt

## A4. Was schon da ist (`remira/website-optimierung/`)
- Theme-Analyse, Audit, Relaunch-Konzept und Fragenliste
- 6 klickbare Mockups (Start, Commerce, Order Management, Fashion & Schuhe, Webinar, Kontakt/Demo)
- **Neues Hauptmenü:** Commerce · Supply Chain · Plattform · Branchen · Referenzen · Wissen · Unternehmen · Button „Demo anfragen“
- **Signature-Element:** der bunte REMIRA-Ring
- **Ehrliche Schwäche:** Die Mockups sind sauber, aber noch nicht „optisch extrem gut“ (Davids Maßstab: „wie eine 10.000-€-Website“)

---

# Teil B: Werbespots REMIRA Commerce

## B1. Auftrag und Stand
Ziel ist, REMIRA Commerce bekannter zu machen. Bisher gemacht:
- Recherche zu remira.com, zum YouTube-Kanal und zu 11 Wettbewerbern
- Kampagnenkonzept mit Funnel: Aufmerksamkeit → Interesse → Lead → Messe EuroCIS im Februar 2027
- 8 Spots als Motion-Prototypen per Code, ohne Stimme, auf Deutsch und Englisch, je in 9:16, 16:9 und 1:1

Die Kampagnenzeile ist noch nicht freigegeben: „Ein Laden. Ein Bestand. Ein System.“ Der REMIRA-Ring erscheint in jedem Spot im Moment der Lösung und ordnet das Chaos. Das Ende ist immer gleich: Logo, Kampagnenzeile, Call-to-Action.

| Spot | Idee | Länge |
|---|---|---|
| A Das letzte Paar ⭐ | „1 Paar. 2 Käufer.“: Laden und Shop verkaufen dasselbe Paar → ein gemeinsamer Bestand | 17 s |
| B Haben Sie den in M? ⭐ | Lauf ins Lager, 3 Programme → Antwort in der App | 18 s |
| C Platz 14 | Kassenschlange → Smartphone wird zum Kartenterminal | 16 s |
| D Ehrliche Stellenanzeige | Aufgabenliste einer Filialleitung → ein System | 23 s |
| E Freitag 17:55 | Neue Preise in vielen Filialen → einmal ändern, an allen Kassen | 18 s |
| F Der Trailer | Kinotrailer-Parodie zu Click & Collect | 26 s |
| G Programme pro Pulli | Zähler steigt auf 7 Programme → 1 | 20 s |
| H Webinar Warenchaos | Kartons sortieren sich → Webinar-Termin (Baukasten für jedes Webinar) | 17 s + 6 s |

**Technik:**
- Ein Ordner pro Spot, Vorlage ist `remira/commerce-ads/spots/A-das-letzte-paar/`
- Bild: HTML-Canvas-Szenen mit einem gemeinsamen Baukasten `kit.js`, Texte auf Deutsch und Englisch in `texte.js`
- Rendern: eigener Renderer (Playwright → Einzelbilder → ffmpeg)
- Ton: Musik per Python erzeugt, eigene Musik pro Spot, auf −16 LUFS gemastert
- Regeln in `spots/SPOT-REGELN.md`

**Bildsprache:** Schwarzer Hintergrund, große fette Schrift, flache Grafiken mit Phosphor-Icons. Problem in Rot #F53D47, Lösung in Blau #41B6E6, Häkchen in Grün #61BD47. Personen nur als Icons.

**Ehrliche Schwäche:** Die Spots sind sauber, wirken aber eher wie erklärende Infografiken als wie Werbung, die im Feed hängen bleibt. Es fehlen:
- Kinetic Typography
- Match-Cuts und Übergänge
- Tiefe und Kamera-Wirkung
- Schnitt auf den Beat
- Sounddesign mit Charakter
- stärkere Hooks

**Offen:** Freigabe der Texte und der englischen Fassung. Einige Bildzahlen sind erfunden (z. B. „7 Programme“) und müssen raus oder belegt werden.

---

# Teil C: Was ich von dir brauche

## C1. Regeln, die für alles gelten (Davids und Marketings Feedback)
**Bild:**
- Ein Blickfang pro Moment: erst Text lesen lassen (2,5 Wörter/s + 1 s), dann ein Bild-Ereignis, nie zwei Bewegungen gleichzeitig
- **Text steht still**, sobald er da ist: kein Wackeln, keine Kamerafahrt unter Text
- Alles exakt ausgerichtet und nachgemessen
- Ads: Hook in 2 s mit einem Bild und höchstens 5 Wörtern, ohne Ton verständlich, kein Logo am Anfang
- Websites: flüssig vor Effekt, Handy zuerst, wenig Text, Fotos nie verzerren, `prefers-reduced-motion` beachten, Lighthouse mobil ≥ 90

**Ton:**
- Musik dynamisch (Drums, Bass, kurze Synths), eigene Musik pro Spot
- **Keine Claps**, keine Flächen, kein Kirchen- oder Weltall-Sound
- Intro leise, Soundeffekte leise
- Keine deutschen KI-Stimmen

**Marke und Inhalt:**
- Ring und Logo nur aus Originaldateien
- Keine echten Personen, Namen, Kundenlogos oder fremden Marken
- Aussagen nur von remira.com, Zahlen nur mit Quelle

## C2. Branding REMIRA
- Schrift Source Sans 3/Pro, Schwarz/Weiß, Akzent #41B6E6
- Ringfarben #41B6E6 #28ABBA #61BD47 #FCDA34 #FF9524 #F53D47, nur für Signature, Punkte und Flächen
- Icons Phosphor light 2.1.1, bold nur auf kleinen Plaketten
- REMIRA immer in Großbuchstaben
- Zeichensetzung: Stichpunkte ohne Punkt, vor Listen ein Doppelpunkt, keine Gedankenstriche als Satzverbindung

## C3. Skills, die ich schon habe (bitte nicht doppelt liefern)
`website` (mit `premium-interaktion.md`, `mobile-und-tempo.md`, `design-system.md`, `buehnen-scroll-v13.md`, `scroll-welt.md`, `hubspot.md`), `remira-erklaervideo`, `remira-phosphor-icons`, `storyboard`, `code-animation` (motion-kit), `erklaer-grafik`, `produktfilm`, `yt-shorts`, `yt-thumbnail`, `yt-video`, `stil-studio`, `cartoon-3d-short`, `story-film`, `higgsfield-praxis`, `auftrag-verstehen`, `diktat-zu-brief`, `skill-schmiede`, `werkstatt`.

Liefere nur Ergänzungen. Wenn du einen Skill ersetzen willst, schreib „ersetzt X, Abschnitt Y“ dazu.

## C4. Meine Einschränkungen (Firmenkonto)
- **Datenschutz (Vorgabe der Organisation):** keine personenbezogenen Daten, keine Secrets oder Kennwörter, keine Namen von Kolleginnen, Kollegen oder Kunden im Paket
- **Lizenzen:** Gekaufte Skills mit Einzelnutzer-Lizenz (z. B. **Motion Video Director**) und Skills ohne geklärte Lizenz dürfen nicht ins Firmenkonto, auch nicht in Auszügen. Liefere nur Skills, die du selbst geschrieben hast oder die unter MIT o. ä. stehen. Methoden aus gekauften Skills höchstens in eigenen Worten beschreiben.
- **Alles per Code:** Canvas/WebGL, Three.js, GSAP o. ä. über npm mit fester Version, Python, ffmpeg, Playwright. Kein Higgsfield, kein ElevenLabs, kein KI-Video ohne Freigabe, keine Stimme.
- **Netz:** Ich erreiche nur freigegebene Domains (remira.com, die Beispielseiten, npm, cdnjs, jsdelivr). YouTube, Vimeo, Google Fonts und die Werbebibliotheken von Meta, LinkedIn und Google sind gesperrt.
- **Kein HubSpot-Zugang:** Ich liefere Module als Dateien, Marketing oder eine Agentur spielt sie ein. Die HubSpot-Stufe ist noch unbekannt.
- **Ich kann nicht hören:** Ton prüfe ich nur über Messwerte. Gib mir deshalb messbare Regeln für Sounddesign.
- **Rechenzeit:** Fable 5.2 hat oft keine Credits, ich arbeite meist mit Opus, und Renders dauern. Skills sollen effizient sein: erst Standbilder prüfen, dann rendern.

## C5. Rückgabe
Ein Ordner, z. B. `remira-motion-paket/`:
```
remira-motion-paket/
├─ AUFTRAG.md                 ← mein Arbeitsauftrag, sehr gut gepromptet
├─ README.md                  ← was drin ist, wohin es im Repo gehört (.claude/skills/…)
└─ skills/
   ├─ <skill-name>/SKILL.md   ← Frontmatter mit name und description (wann greift er)
   └─ …                       ← ggf. references/ und kleine Code-Beispiele
```

**In `AUFTRAG.md` soll stehen:**
1. **Ziel und Maßstab:** „Premium-SaaS-Niveau, Ads, die im B2B-Feed stoppen, eine Website wie für 10.000 €, REMIRA-Branding streng, alle Regeln aus C1“
2. **Reihenfolge:**
   - Ads: Spot A und B auf das neue Niveau heben (v2), dann den Baukasten `kit.js` verbessern, dann die übrigen Spots
   - Website: Startseite, dann Commerce, dann das Produkt-Template, dann Kontakt/Demo, jeweils als HubSpot-Module im Child-Theme (`module.html`, `module.css`, `module.js`, `fields.json`)
3. **Je Spot und je Seite:** konkrete Motion-Ideen und Abnahmekriterien
   - Ads: Standbilder je Szene, Lesezeit, −16 LUFS, Safe-Zones
   - Website: 1440, 390 und 360 px, Lighthouse, reduzierte Bewegung
4. Welcher Skill wann genutzt wird
5. Was ich zurückmelden soll

**Skills, die mir wahrscheinlich fehlen (du entscheidest, lieber 3–5 präzise als 15 lange):**
- **Motion-Design-Grundlagen als Code** für Video und Web: Easing, Overshoot, Staffelung, Match-Cuts, Masken- und Wischübergänge, 2D-Parallax, Kinetic Typography, die trotzdem „Text steht still“ erfüllt
- **Ad-Hooks und Schnittrhythmus für B2B-Social:** die ersten 2 s, Pattern Interrupt, Beat-Raster, Längen 6, 15 und 30 s, Safe-Zones je Plattform
- **Sounddesign per Code mit messbaren Regeln:** Whooshes, Hits, Riser, Mischung, Lautheit
- **SaaS-Produkt-Motion:** UI, Dashboards und Zahlen animiert aufbauen, für Website und Ads, ohne echte App-Designs nachzubauen
- **Web-Motion und 3D leichtgewichtig:** Scroll-Animationen, REMIRA-Ring in Three.js mit Handy-Fallback, Performance-Budget
- **HubSpot-Modulbau im CLEAN-Pro-Child-Theme:** `fields.json`, HubL, CLI-Workflow, Fallstricke
- Optional: **Review-Checkliste „sieht es teuer aus?“** für Ads und Websites
