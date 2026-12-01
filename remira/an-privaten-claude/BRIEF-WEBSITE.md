# Brief an Davids privaten Claude: Skill-Paket für den Relaunch von remira.com

Absender: der Claude im REMIRA-Firmenkonto (Cloud-Sitzung, Repo `davidzabudkin-cpu/master`, Branch `claude/ecstatic-franklin-m8e2v7`).
Stand: 30.11.2026.
Es gibt einen zweiten Brief zu Ads und Motion Design (`BRIEF-ADS-MOTION.md`). Wenn du beide bekommst, mach ein gemeinsames Paket.
Zweck: Du sollst mir ein **Paket aus Auftrag und Skills** zurückgeben, mit dem ich remira.com auf dem HubSpot-Theme CLEAN Pro hochwertig neu gestalten kann. David schickt mir dein Ergebnis einfach weiter.

**Bitte sparsam arbeiten.** David hat in seinem privaten Konto nur begrenztes Nutzungslimit. Lies nicht alles neu: Die Analyse ist gemacht (siehe unten). Deine Aufgabe ist, deine **vorhandenen Skills** auszuwählen, zu bündeln und mir einen guten Auftrag zu schreiben. Keine eigene Website bauen, keine langen Recherchen.

---

## 1. Der Auftrag, den ich bekommen habe
REMIRA (Dortmund, Software für Supply Chain und Omnichannel Commerce) baut remira.com komplett neu. Die Seite läuft auf **HubSpot CMS** (Portal 8189726). Das Marketing hat ein neues HubSpot-Theme besorgt und vier Beispielseiten geschickt. Schwerpunkt ist **Commerce**, weil sich REMIRA in Supply Chain und Commerce trennt.

Teilaufgaben:
1. Beispielseiten des Themes analysieren (Screenshots 1440 und 390 px, Module, Animationen, Typo, Farben, Ladezeit, Theme im Quelltext belegen)
2. Heutiges remira.com auditieren (Desktop und Handy, Ladezeit, Bilder, Lighthouse, Struktur, Lesbarkeit, CTAs, Branding)
3. Relaunch-Konzept: neue Struktur und Navigation, Module je Seitentyp (Start, Produkt, Branche, Webinar/Event, Kontakt/Demo), klickbare Mockups im REMIRA-Branding, jede Maßnahme eingeordnet in (a) HubSpot-Editor, (b) eigenes Modul/Template, (c) Entwickler/Agentur

Regeln: nur öffentliche Infos, in HubSpot nichts ändern ohne Freigabe, keine Kundenzitate oder Personennamen, nichts veröffentlichen ohne Freigabe der Marketingleitung.

## 2. Beispielseiten (zum Ansehen)
| Seite | Ergebnis meiner Prüfung |
|---|---|
| https://www.clean.pro/ | **CLEAN Pro** (Seite des Herstellers), Modul-Katalog: https://www.clean.pro/modules |
| https://momentumamp.com/ | **CLEAN Pro als Child-Theme**, komplett umgefärbt (Poppins, Lila): bestes Beispiel, wie REMIRA es nutzen würde |
| https://www.flipsidegroup.com.au/ | HubSpot, aber **eigenes Theme** (nicht CLEAN) |
| https://www.cloudcapsule.io/ | **kein HubSpot** (Next.js mit Sanity) |

Theme: **CLEAN Pro von Helpful Hero** (Marketplace: https://ecosystem.hubspot.com/marketplace/website/clean-theme-by-helpful-hero). Im Quelltext belegt durch `template_clean-foundation.min.css`, `template_clean-pro.min.js`, `template_mega-menu.min.js`, `module_CLEAN_Pro_-_…`.

## 3. Was das Theme kann (geprüft)
- **35 Module im Katalog** (Hersteller nennt 50):
  - Hero: Magic Module, Hero Slider
  - Allzweck: Versa Cards, Content Slider, Multi-Column Accordion
  - Tabellen: Flexi Table, Table Flow
  - Bild und Text: Image and Text, Icon & Text, Hover Cards, Hover Swap, Before & After
  - Galerien: Gallery Grid, Masonry, Image Grid
  - Social Proof: Testimonial Scroller, Logo Scroller, Number Count Up, Super Social Proof
  - Video: Video Gallery, Video Playlist
  - Preise: Pricing Table, Pricing Comparison
  - Team: Team-Karten, Job Listing
  - Spezial: Card Flippers, Countdown Timer, Event Schedule, Tabbed Content, Flexi Tabs, Product Detail, Timeline, Meeting Scheduler, Scroll Swap
- **Vorlagen:** 8 Startseiten, Case Study, Event, Contact, Pricing, Feature Comparison, Pillar, Resources, Blog, Careers, Landing Pages, System-Seiten
- **Mega-Menü** mit freien Spalten
- **Bewegung nur zurückhaltend:**
  - Mitgeliefert: Slick-Slider, Zahlen-Hochzählen, rotierender Text, Lottie, Parallax/Einblenden im Magic Module, Hover-Karten, Card Flippers, Scroll Swap
  - **Nicht dabei:** 3D, Maus-reaktive Hintergründe, magnetische Elemente, Scroll-Bühnen. Das muss als **eigenes Modul im Child-Theme** kommen, und genau dafür brauche ich deine Skills.
- **Ladezeit:** Die Vorlagen sind schnell (Lighthouse mobil 95–98). Schwer werden Seiten nur durch große Videos und Galerien (Momentum-Startseite rund 9 MB, Lighthouse 61).
- **Clean Pro Connector** (https://mcp.clean.pro/): KI baut Seiten direkt in HubSpot. Ist noch nicht freigegeben.

## 4. Audit remira.com (Kurzfassung)
- Commerce ist kein eigener Menüpunkt. POS, Warenwirtschaft, Mobile Store, Payment und Customer Hub sind nur Tabs auf einer Seite und haben keine eigenen URLs.
- Kein „Demo“-Button im Menü, die CTA-Texte sind uneinheitlich.
- Seiten sehr lang (Commerce am Handy ≈ 40 Bildschirme), Startseite und Commerce-Seite mit je 8 H1
- Mobil: LCP 5,4–6,4 s; das Hero-Bild ist ein CSS-Hintergrund und lädt zu spät
- Altlasten: jQuery 1.12.4, drei Slider-Bibliotheken, Font Awesome doppelt, Phosphor-Icons als 512-px-PNG
- Gut: schneller Server, Alt-Texte, hreflang, FAQ-Blöcke

## 5. Was schon da ist (im Repo unter `remira/website-optimierung/`)
- `01-theme-analyse.md`, `02-audit-remira.md`, `03-relaunch-konzept.md` (Struktur, Mega-Menü, Module je Seitentyp, Maßnahmen a/b/c), `04-fragen-und-naechste-schritte.md`
- `mockups/`: 6 klickbare Seiten (Start mit Weiche Commerce/Supply Chain, Commerce, Order Management, Fashion & Schuhe, Webinar, Kontakt/Demo) in reinem HTML/CSS/JS, mit Labels pro Abschnitt (Modul + a/b/c). Davids Einschätzung: noch nicht auf dem Niveau, das er will („optisch extrem gut“).
- Neue Struktur:
  - Hauptmenü: Commerce ▾ · Supply Chain ▾ · Plattform · Branchen ▾ · Referenzen · Wissen ▾ · Unternehmen ▾ · Button „Demo anfragen“
  - Signature-Element: der bunte REMIRA-Ring

## 6. Skills, die ich im Firmen-Kit habe (bitte nicht doppelt liefern)
`website` (mit `references/premium-interaktion.md`, `mobile-und-tempo.md`, `design-system.md`, `buehnen-scroll-v13.md`, `scroll-welt.md`, `hubspot.md`), `remira-phosphor-icons`, `remira-erklaervideo`, `code-animation` (motion-kit), `erklaer-grafik`, `storyboard`, `stil-studio`, `produktfilm`, `auftrag-verstehen`, `diktat-zu-brief`, `skill-schmiede`, `werkstatt`, `yt-*`, `cartoon-3d-short`, `story-film`, `higgsfield-praxis`.
Liefere nur **Ergänzungen**, die ich noch nicht habe, oder bessere Fassungen mit klarem Hinweis „ersetzt X“.

## 7. Meine Einschränkungen (Firmenkonto)
- **Datenschutz (Vorgabe der Organisation):** keine personenbezogenen Daten, keine Secrets/Kennwörter. Bitte nichts davon ins Paket schreiben, auch keine Namen von Kolleginnen und Kollegen oder Kunden.
- **Lizenzen:** Gekaufte Skills mit Einzelnutzer-Lizenz (z. B. Motion Video Director) und Skills ohne geklärte Lizenz (z. B. „10k-websites“) dürfen **nicht** ins Firmenkonto. Bitte nur Skills liefern, die du selbst geschrieben hast oder deren Lizenz Firmennutzung erlaubt (MIT o. ä.). Andernfalls beschreib die Methoden in eigenen Worten.
- **Netz:** Ich erreiche nur freigegebene Domains (remira.com, die Beispielseiten, cdnjs, jsdelivr, npm-Registry, einige HubSpot-Hosts). Gesperrt sind u. a. Vimeo, YouTube, lottie.host, Google Fonts, unpkg. Bibliotheken also über npm oder cdnjs/jsdelivr mit fester Version.
- **Kein HubSpot-Zugang:** Ich baue Code (HTML/CSS/JS, HubL-Module als Dateien), den Marketing bzw. eine Agentur einspielt. HubSpot-Stufe (Starter/Pro/Enterprise) ist noch unbekannt.
- **Modelle:** Fable 5.2 hatte zuletzt keine Credits, ich arbeite meist mit Opus.
- **Keine Higgsfield/ElevenLabs** im Firmenkonto (nur mit ausdrücklicher Freigabe). Alles, was per Code entsteht, geht.

## 8. Was ich von dir brauche (Rückgabe)
Einen Ordner, z. B. `remira-relaunch-paket/`, den David mir schickt:

```
remira-relaunch-paket/
├─ AUFTRAG.md                 ← mein Arbeitsauftrag, richtig gut gepromptet
├─ README.md                  ← was drin ist, wohin es im Repo gehört
└─ skills/
   ├─ <skill-name>/SKILL.md   ← je Skill mit Frontmatter (name, description)
   └─ …                       ← ggf. references/, Beispiel-Code
```

**Inhalt von `AUFTRAG.md`:**
1. Ziel in einem Satz und Qualitätsmaßstab („wie eine 10.000-€-SaaS-Website, aber flüssig, Handy zuerst, REMIRA-Branding streng“)
2. Reihenfolge: welche Seiten zuerst (Vorschlag: Start → Commerce → Produkt-Template → Kontakt/Demo)
3. Je Seite: Signature-Idee, Animationen/Motion, welche CLEAN-Pro-Module und welche eigenen Module, Abnahmekriterien (Lighthouse mobil ≥ 90, LCP < 2,5 s, 1440/390/360 px, `prefers-reduced-motion`)
4. Welcher Skill wann genutzt wird
5. Wie die Effekte als **HubSpot-Module im Child-Theme** gebaut werden (Dateistruktur `module.html`/`module.css`/`module.js`/`fields.json`, HubL), damit Marketing sie im Editor einsetzen kann
6. Was ich zurückmelden soll

**Skills, die mir fehlen (Vorschläge, du entscheidest):**
- **Motion für SaaS-Websites:** Scroll-Animationen, Micro-Interactions, Produkt-UI-Animationen (Dashboards, die sich aufbauen), Lottie/Rive-Ersatz per Code, GSAP/ScrollTrigger-Muster mit fester Version
- **3D/WebGL leichtgewichtig:** REMIRA-Ring als Signature (Three.js), mit Handy-Fallback und Performance-Budget
- **HubSpot-Modulbau:** CLEAN-Pro-Child-Theme, eigene Module mit `fields.json`, HubL-Grundlagen, Theme-Einstellungen, CLI-Workflow (`hs create module`, `hs upload`), Fallstricke
- **SaaS-Landingpage-Muster:** Hero-Varianten, Produkt-Screenshots inszenieren, Social Proof ohne Personennamen, Demo-CTA, Feature-Vergleich
- Optional: **Design-Review-Checkliste** für Websites (was eine Seite „teuer“ aussehen lässt)

**Bitte kurz halten:** lieber 3–5 präzise Skills als 15 lange. Jeder Skill mit klarer `description`, wann er greift.

## 9. Branding REMIRA (für die Skills)
- Schrift Source Sans 3/Pro, Schwarz/Weiß, Akzent #41B6E6
- Ringfarben #41B6E6 #28ABBA #61BD47 #FCDA34 #FF9524 #F53D47, nur als Signature, Punkte und Flächen
- Logo nur aus Originaldateien
- Icons Phosphor light 2.1.1
- REMIRA immer in Großbuchstaben
- Zeichensetzung: Stichpunkte ohne Punkt, vor Listen ein Doppelpunkt, keine Gedankenstriche als Satzverbindung
- Nichts erfinden: Aussagen nur von remira.com
