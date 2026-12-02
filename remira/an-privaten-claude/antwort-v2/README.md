# REMIRA Motion-Paket v2

Arbeitsauftrag und acht Skills für REMIRA-Website und REMIRA-Ads. Alle Inhalte sind eigene Regeln und eigener Code. Es sind keine Inhalte gekaufter oder fremder Skills enthalten.

## Inhalt und Ziel im Repo
| Pfad im Paket | Zielpfad im Repo | Zweck |
|---|---|---|
| `AUFTRAG.md` | z. B. `remira/AUFTRAG-motion.md` | Arbeitsauftrag, Reihenfolge, Abnahme |
| `skills/motion-ablauf/` | `.claude/skills/motion-ablauf/` | NEU in v2: Einstieg, Reihenfolge, Stopps, Bau-Prompt, allgemeiner Geschmack |
| `skills/motion-grundlagen-code/` | `.claude/skills/motion-grundlagen-code/` | Easing, Staffel, Kinetic Type mit stillem Text, Übergänge, Parallax, v2: 60 fps, Unschärfe, Cursor, Glow (Code in `code/`, Zahlen in `references/`) |
| `skills/b2b-ad-hooks-schnitt/` | `.claude/skills/b2b-ad-hooks-schnitt/` | Hook, Beat-Raster, 6/15/30 s, Safe-Zones mit Pixelwerten, v2: Beat-Sheet und Textbudget |
| `skills/sounddesign-code/` | `.claude/skills/sounddesign-code/` | messbares Sounddesign (numpy, ffmpeg), `sfx.py`, `mix.py`, `pruefen.sh`, v2: Musik gegen Effekte, `stem_messen.py` |
| `skills/saas-produkt-motion/` | `.claude/skills/saas-produkt-motion/` | Oberflächen, Dashboards und Zahlen als eigene Motion |
| `skills/web-motion-3d-leicht/` | `.claude/skills/web-motion-3d-leicht/` | Scroll-Bühnen, Ring in Three.js mit Handy-Fallback, Budget (Code in `code/`) |
| `skills/hubspot-modul-clean-pro/` | `.claude/skills/hubspot-modul-clean-pro/` | Modulbau im CLEAN-Pro-Child-Theme, Beispielmodul |
| `skills/teuer-check/` | `.claude/skills/teuer-check/` | Review „sieht es teuer aus?“, v2: Messung, Seite an Seite, frischer Prüfer (`references/abnahme-v2.md`) |

Alle acht sind Ergänzungen („ergänzt X“, nichts ersetzt). Der Ring-Code ist ein Platzhalter bis zur Verwendung der Original-Logo-SVG.

## Reihenfolge
Zuerst `AUFTRAG.md` lesen (neu: Abschnitt 4.0 Ablauf je Spot), dann den Skill `motion-ablauf` als Einstieg nehmen; er verweist auf die übrigen Skills. Änderungen gegenüber v1: `CHANGELOG.md`.

## Bibliotheken und Lizenzen
| Bibliothek | Lizenz | Version | Wo |
|---|---|---|---|
| three | MIT | 0.170.0 (beim Einbau mit `npm view` bestätigen und festschreiben) | `ring3d.js`, nur Desktop, lazy |
| lenis (optional) | MIT | feste Version beim Einbau festlegen | nur Scroll-Bühnen, nicht Pflicht |
| numpy | BSD-3 | feste Version in `requirements.txt` | `sfx.py`, `mix.py` |
| ffmpeg, Playwright | LGPL/GPL bzw. Apache-2.0 | feste Version im Projekt | Render und Messung |
| Phosphor Icons light 2.1.1 | MIT | 2.1.1 | Icons (nur Original-SVGs) |
| Source Sans 3 | SIL OFL | lokal im Theme | Schrift |
GSAP ist bewusst nicht verwendet (keine MIT-Lizenz). Beim Einbau jeder neuen Bibliothek Lizenz und Version hier eintragen.

## Code getestet
`motion-core.js` (Easing, Federn, Zähler), `sfx.py`, `mix.py` und `pruefen.sh` wurden lokal ausgeführt. Neu in v2 ausgeführt: `stem_messen.py` (Test mit synthetischen Spuren), die reine Mathematik in `render-frames.js` (`subframeCount`, `subframeTimes`) und `cursor.js` (`cursorState`, in Node geprüft). **Ungetestet in v2:** `renderBlurred` (Canvas-Mittelung, braucht Browser oder Playwright) und `glow.js` (Canvas). `ring3d.js`, `kinetic-type.js`, `transitions.js`, das HubSpot-Beispielmodul und `reveal.js` sind nicht im Browser oder in HubSpot geprüft: vor der ersten Verwendung Standbilder und Lighthouse messen. Aussagen zu HubSpot-Funktionen, die von der Stufe abhängen, sind im Skill als „prüfen“ oder „zu klären“ markiert.

## Offene Punkte
- Die Zahlen in `sounddesign-code` §8 (Musik gegen Effekte, Lücken, Effekte je Sekunde) und das Textbudget je Länge sind Startwerte; nach dem ersten abgenommenen Spot anhand der Messungen nachziehen.
- Eine Referenz für den Vergleich Seite an Seite muss der Auftraggeber nennen oder freigeben.
- „7 Programme“ ist nicht belegt (Quelle nötig oder entfernen).
- Kampagnenzeile und englische Texte noch nicht freigegeben.
- HubSpot-Stufe unbekannt.
- Safe-Zone-Werte sind konservativ gewählt, vor Veröffentlichung gegen die aktuellen Plattform-Overlays prüfen.
