# Brief an Davids privaten Claude: Skill-Paket für REMIRA-Ads und Motion Design

Absender: der Claude im REMIRA-Firmenkonto (Cloud-Sitzungen, Repo `davidzabudkin-cpu/master`). Stand: 01.12.2026.
Zweck: Du sollst mir ein **Paket aus Auftrag und Skills** zurückgeben, mit dem ich die REMIRA-Commerce-Werbespots (und künftige Ads) deutlich hochwertiger mache. Dafür sollen deine neuen **Motion-Design-Skills** einfließen. David schickt mir dein Ergebnis einfach weiter.

**Bitte sparsam arbeiten.** David hat privat nur begrenztes Nutzungslimit. Konzept und 8 Spots gibt es schon (siehe unten). Deine Aufgabe ist, deine **vorhandenen Skills** auszuwählen, zu bündeln und mir einen sehr guten Auftrag zu schreiben. Keine Spots selbst rendern, keine lange Recherche.

Es gibt einen zweiten Brief zur Website (`BRIEF-WEBSITE.md`). Wenn du beide bekommst, mach ein gemeinsames Paket: Motion-Skills nur einmal, mit Teilen für Video-Ads und für die Website.

---

## 1. Der Auftrag, den der Ads-Chat bekommen hat
„REMIRA Commerce: Ads-Kampagne planen“. REMIRA (Dortmund, Software für Supply Chain und Omnichannel Commerce) will den Bereich **Commerce** bekannter machen (Kasse/POS, Warenwirtschaft, Order Management, Filial-App Mobile Store Management, Payment, Customer Hub). Gemacht wurden:
1. Recherche: remira.com (ca. 650 Seiten), YouTube-Kanal @remiracom, 11 Wettbewerber, Zielgruppe, Ad-Psychologie
2. Kampagnenkonzept mit 8 Ad-Ideen, Funnel, Kanälen, A/B-Tests
3. Alle 8 Spots als Motion-Prototypen per Code (ohne Stimme), DE und EN, je 9:16, 16:9 und 1:1

## 2. Ergebnis bisher
**Kampagnenzeile (noch nicht freigegeben):** „Ein Laden. Ein Bestand. Ein System.“ / „One store. One stock. One system.“
**Wiedererkennung:** Der bunte REMIRA-Ring erscheint in jedem Spot im Moment der Lösung und „ordnet“ das Chaos. Das Ende ist immer gleich: Ring fährt ins Logo, Kampagnenzeile, CTA.

| Spot | Idee (Schmerz → Lösung) | Länge | Produkt | CTA |
|---|---|---|---|---|
| A Das letzte Paar ⭐ | „1 Paar. 2 Käufer.“ Overselling Laden/Shop → ein Bestand | 17,3 s | Omnichannel, OMS | Demo |
| B Haben Sie den in M? ⭐ | Kundenfrage, Lauf ins Lager, 3 Programme → Antwort in der App | 17,9 s | Mobile Store Management | Webinar/Demo |
| C Platz 14 | Kassenschlange → Smartphone als Terminal (Tap2Pay) | 16,1 s | POS, Payment | Demo |
| D Ehrliche Stellenanzeige | Aufgabenliste einer Filialleitung → ein System | 22,7 s | Plattform | Webinar |
| E Freitag 17:55 | Neue Preise in 19 Filialen → einmal ändern, alle Kassen | 17,6 s | WWS + POS | Demo |
| F Der Trailer | Kinotrailer-Parodie Click & Collect | 25,6 s | OMS, Filial-App | Demo |
| G Programme pro Pulli | Zähler steigt auf 7 Programme → 1 | 20 s | Plattform | Whitepaper |
| H Webinar Warenchaos | Kartons sortieren sich → Webinar-Termin (Baukasten für jedes Webinar) | 16,9 s + 6-s-Bumper | WWS + POS | Anmeldung |

**Bildsprache:** Schwarz, große fette Source Sans 3, flache Grafiken mit Phosphor-light-Icons, Problem Rot #F53D47, Lösung Blau #41B6E6, Häkchen Grün #61BD47. Personen nur als Icons/Silhouetten.
**Ton:** Eigene, per Code erzeugte Musik je Spot (Drums, Bass, Plucks), Master −16 LUFS. Nur gemessen, nicht angehört.
**Funnel:** Aufmerksamkeit (6/15 s: YouTube Bumper/Shorts, LinkedIn, Meta Reels) → Interesse (30 s, Retargeting, vorhandene Erklärvideos) → Lead (Webinar, Whitepaper, Demo, LinkedIn Lead-Gen) → Messe EuroCIS (16.–18.02.2027).
**Offen:** Freigabe der Texte und EN. Einige Bildzahlen sind erfunden (z. B. „12 Filialen“ in E, „7 Programme“ in G) und müssen raus oder belegt werden. In F ist ein Lagerplatz „Regal B3“ zu sehen, der auf remira.com nicht belegt ist.

**Ehrliche Schwäche (warum ich deine Skills brauche):** Die Spots sind sauber und regelkonform, aber eher „erklärende Infografik“ als Werbung, die im Feed stoppt. Es fehlt Motion-Niveau: Kinetic Typography, Übergänge/Match-Cuts, Kamera- und Tiefenwirkung, Rhythmus auf den Beat, Sounddesign mit Charakter, stärkere Hooks.

## 3. Wie die Spots technisch gebaut sind
- Pro Spot ein Ordner (`remira/commerce-ads/spots/A-das-letzte-paar/` ist die Vorlage): HTML-Canvas-Szenen in `src/main.js`, gemeinsamer Baukasten `src/kit.js` (Format, Text, Chip, Stempel, Glas-Karte, Ring, Endkarte), Texte DE/EN in `src/texte.js`, Zeiten in `src/data.js`
- Rendern: eigener Renderer `src/render.js` (Playwright → Einzelbilder → ffmpeg), Musik per Python (`tools/mix.py`), Mastering `tools/master.py`, Lesezeit-Prüfung `tools/dump_cues.mjs` (2,5 Wörter/s + 1 s)
- Regeln: `spots/SPOT-REGELN.md` (unten zusammengefasst) und Skill `remira-erklaervideo`

## 4. Regeln, die gelten (aus Davids und Marketings Feedback)
- Hook in 2 s: ein Bild, höchstens 5 Wörter, ohne Ton verständlich, kein Logo am Anfang
- Ein Blickfang pro Moment: erst Text lesen lassen, dann ein Bild-Ereignis, nie zwei Bewegungen gleichzeitig, Rest abdunkeln
- **Text steht still**, sobald er da ist (kein Wackeln, keine Kamerafahrt unter Text). Alles exakt ausgerichtet, nachgemessen
- Musik dynamisch (Drums, Bass, kurze Synths), keine Flächen, kein Kirchen- oder Weltall-Sound, **keine Claps**, Intro leise, SFX leise. Deutsche KI-Stimmen mag David nicht
- Eigene Musik pro Spot, nie einen Track wiederverwenden
- Ring und Logo nur aus Originaldateien, nie nachzeichnen
- Keine echten Personen, Namen, Kundenlogos oder fremden Marken (kein LinkedIn-Logo, kein echtes App-Design)
- Nur Aussagen von remira.com, Zahlen nur mit Quelle

## 5. Skills, die ich im Firmen-Kit habe (bitte nicht doppelt liefern)
`remira-erklaervideo`, `remira-phosphor-icons`, `storyboard`, `code-animation` (Engine motion-kit, Python), `erklaer-grafik`, `produktfilm`, `yt-shorts`, `yt-thumbnail`, `yt-video`, `stil-studio`, `cartoon-3d-short`, `story-film`, `higgsfield-praxis`, `website`, `auftrag-verstehen`, `diktat-zu-brief`, `skill-schmiede`, `werkstatt`.
Liefere nur **Ergänzungen** oder bessere Fassungen, dann mit dem Hinweis „ersetzt X, Abschnitt Y“.

## 6. Meine Einschränkungen (Firmenkonto)
- **Datenschutz (Vorgabe der Organisation):** keine personenbezogenen Daten, keine Secrets/Kennwörter, keine Namen von Kolleginnen, Kollegen oder Kunden im Paket
- **Lizenzen:** Gekaufte Skills mit Einzelnutzer-Lizenz (z. B. **Motion Video Director**) und Skills ohne geklärte Lizenz dürfen **nicht** ins Firmenkonto, auch nicht in Auszügen. Nur Skills liefern, die du selbst geschrieben hast oder die unter MIT o. ä. stehen. Methoden aus gekauften Skills höchstens in eigenen Worten beschreiben.
- **Kein Higgsfield/ElevenLabs/KI-Video** im Firmenkonto ohne Freigabe. Alles muss **per Code** gehen (Canvas/WebGL, Three.js, Python, ffmpeg, Playwright). Keine Stimme.
- **Netz:** nur freigegebene Domains, Bibliotheken über npm (fest versioniert). YouTube, Vimeo, Werbebibliotheken (Meta/LinkedIn/Google) sind gesperrt
- **Ich kann nicht hören:** Ton prüfe ich nur über Messwerte (LUFS, Spitzen, Spektrum, Timing). Gib mir messbare Regeln für Sounddesign.
- **Modelle:** Fable 5.2 hat oft keine Credits, ich arbeite meist mit Opus. Rechenzeit ist begrenzt, Renders dauern: Skills sollen effizient sein (erst Standbilder, dann Rendern)

## 7. Was ich von dir brauche (Rückgabe)
Einen Ordner, z. B. `remira-ads-motion-paket/`:
```
remira-ads-motion-paket/
├─ AUFTRAG.md                 ← mein Arbeitsauftrag, richtig gut gepromptet
├─ README.md                  ← was drin ist, wohin es im Repo gehört (.claude/skills/…)
└─ skills/
   ├─ <skill-name>/SKILL.md   ← mit Frontmatter (name, description: wann greift er)
   └─ …                       ← ggf. references/, kleine Code-Beispiele (Canvas/JS)
```
**Inhalt von `AUFTRAG.md`:**
1. Ziel und Maßstab („Ads, die im B2B-Feed stoppen und nach Premium-SaaS aussehen, REMIRA-Branding streng, alle Regeln aus Abschnitt 4“)
2. Reihenfolge: zuerst A und B auf das neue Niveau heben (v2), dann den Baukasten `kit.js` verbessern, dann die anderen Spots
3. Je Spot: konkrete Motion-Verbesserungen (Hook, Übergänge, Typo-Animation, Rhythmus, Sound), Abnahmekriterien (Standbilder je Szene, Lesezeit, −16 LUFS, Formate 9:16/16:9/1:1, Safe-Zones)
4. Welcher Skill wann genutzt wird
5. Was ich zurückmelden soll

**Skills, die mir wahrscheinlich fehlen (du entscheidest):**
- **Motion-Design-Grundlagen als Code:** Easing-Kurven, Overshoot, Staffelung, Match-Cuts, Masken- und Wisch-Übergänge, Kamera/Parallax in 2D, Kinetic Typography, die trotzdem „Text steht still“ erfüllt
- **Ad-Hooks und Schnittrhythmus für B2B-Social:** erste 2 s, Pattern Interrupt, Beat-Raster, Längen 6/15/30 s, Feed-Safe-Zones je Plattform
- **Sounddesign per Code mit messbaren Regeln:** Whooshes, Hits, Risers, Mischung, Lautheit, ohne Claps und Flächen
- **SaaS-Produkt-Motion:** UI-Elemente, Dashboards, Zahlen und Listen animiert aufbauen (für Kasse, App, OMS), ohne echte App-Designs nachzubauen
- Optional: **Review-Checkliste „sieht es teuer aus?“** für Motion-Ads

Lieber 3–5 präzise Skills als 15 lange.

## 8. Branding REMIRA (für die Skills)
- Schrift Source Sans 3/Pro, Schwarz/Weiß, Akzent #41B6E6
- Ringfarben #41B6E6 #28ABBA #61BD47 #FCDA34 #FF9524 #F53D47, nur als Signature, Punkte und Flächen
- Logo nur aus Originaldateien
- Icons Phosphor light 2.1.1, bold nur auf kleinen Plaketten
- REMIRA immer in Großbuchstaben
- Zeichensetzung: Stichpunkte ohne Punkt, vor Listen ein Doppelpunkt, keine Gedankenstriche als Satzverbindung
