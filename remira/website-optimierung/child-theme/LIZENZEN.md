# Lizenzen: REMIRA Child-Theme (Startseite v2)

## Ausgeliefert (landen im Theme)
| Bestandteil | Version | Lizenz | Wo | Hinweis |
|---|---|---|---|---|
| three.js | 0.170.0 (fest) | MIT, Copyright 2010-2024 three.js authors | gebündelt in `js/remira-ring3d.js` (Kopfzeile mit Lizenzhinweis) | nur Desktop, lazy; am Handy und bei reduzierter Bewegung nie geladen |
| Phosphor Icons (`@phosphor-icons/core`) | 2.1.1 (fest), Gewicht light, bold nur `check`/`x` auf Plaketten | MIT, Copyright (c) 2023 Phosphor Icons | `templates/partials/remira-icons.html` (Original-SVG-Pfade), Lizenztext `PHOSPHOR-LICENSE.txt` | nicht nachgezeichnet, erzeugt mit `tools/build-icons.mjs` |
| Source Sans 3 (variabel, latin) | aus `mockups/assets/fonts/` | SIL Open Font License 1.1, Adobe | `fonts/SourceSans3-wght-latin.woff2`, Hinweis `fonts/LICENSE-SourceSans3.txt` | lokal, keine Google Fonts |
| REMIRA Logo und Bildmarke | Logo-Pack 25.11.2026 | Eigentum REMIRA | `images/REMIRA_Logo_white.png`, `images/REMIRA_figurative_mark.png` (unverändert), `images/remira-bildmarke.svg` | SVG = die 6 Pfade und Verläufe unverändert aus `remira/brand/remira-logo-claim-white.svg` herausgelöst, nicht nachgezeichnet |

## Nur Werkzeuge (werden nicht hochgeladen)
| Werkzeug | Version | Lizenz | Zweck |
|---|---|---|---|
| esbuild | 0.24.0 (fest) | MIT | bündelt `src/ring3d.js` |
| Playwright (vorinstalliert) | Umgebung | Apache-2.0 | Screenshots, Messungen |
| Lighthouse | 12.2.1 (fest, im Scratch-Ordner) | Apache-2.0 | Messung mobil |

Keine weiteren Bibliotheken, kein GSAP, kein jQuery, keine CDNs.
