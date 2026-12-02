---
name: motion-ablauf
description: Einstiegs-Skill für jeden REMIRA-Motion-Spot per Code. Legt Reihenfolge, Stopps und Abnahme fest und sagt, welcher Skill in welchem Schritt dran ist (Beat-Sheet, Schlüsselbilder, Bau mit 60 fps, Ton aus derselben Ereignisliste, Messung, Vergleich Seite an Seite, Bericht). Nutzen zuerst, sobald ein Spot, eine Ad, ein Erklär- oder Produktfilm gebaut, überarbeitet oder korrigiert werden soll, und bevor ein Bild gerendert oder ein Ton gemischt wird.
---
# Motion-Ablauf (Einstieg für alle Spots)

Dieser Skill baut nichts selbst. Er gibt die Reihenfolge vor und verweist auf die Skills, die die Arbeit machen. Entstanden aus der Erfahrung, dass nicht Regeln fehlen, sondern ein fester Ablauf, wenige harte Zahlen, die vor der Abgabe gemessen werden, und weniger Inhalt je Sekunde.

## Die 6 Gesetze (jedes ist prüfbar)
1. **Weniger Inhalt je Sekunde.** Textbudget zuerst rechnen (6 s höchstens 10 Wörter, 15 s höchstens 25, 30 s höchstens 50). Passt es nicht, wird gekürzt oder geteilt.
2. **Ein Faden trägt alles.** Ein Element (erst das Problem-Objekt, dann der Ring) geht von Szene zu Szene. Jeder Übergang hat eine Ursache im Bild.
3. **Ein Element groß, ein Blickfang pro Moment.** Schlagwort 60 bis 80 % der Breite, gezeigtes Ding mindestens 40 %. Text steht still, sobald er da ist.
4. **Alles bewegt sich mit Absicht:** Dinge landen in den ersten 0,2 bis 0,6 s ihrer Szene, etwa alle 0,5 s passiert etwas (Ausnahme: Lesezeit und Endkarte), nichts poppt hart, nichts gleitet ohne Mechanik herein. Text bleibt davon ausgenommen, er steht.
5. **Ton dient dem Bild.** Musik in Zuständen mit Lücken vor den Pointen, Effekte sparsam und gemessen (`sounddesign-code`).
6. **Messen und nebeneinander ansehen, bevor etwas abgegeben wird.** „Gemessen, nicht gehört“ steht im Bericht.

## Reihenfolge
| # | Schritt | Skill / Datei | Ergebnis |
|---|---|---|---|
| 0 | Auftrag, Regeln, Marke lesen | `AUFTRAG.md` Abschnitt 2, `references/geschmack.md` | keins |
| 1 | Auftrag in einem Satz: Zweck, Format, Länge, Zielgruppe, eine Botschaft | keins | `plan/AUFTRAG.md` |
| 2 | Hook und Länge, Beat-Raster, Textbudget | `b2b-ad-hooks-schnitt` | Hook, Struktur |
| 3 | Beat-Sheet mit Faden, Ursache je Übergang, Ton-Zustand je Zeile | `b2b-ad-hooks-schnitt/references/beat-sheet.md`, `storyboard` | `plan/STORYBOARD.md` |
| 4 | Bau-Prompt an sich selbst | `references/bau-prompt.md` | `plan/BAU-PROMPT.md` |
| 5 | 3 bis 6 Schlüsselbilder aus dem echten Renderer | `motion-grundlagen-code`, `saas-produkt-motion` | Bogen, **Stopp: Freigabe** |
| 6 | Bau, nach jeder Änderung Kontaktbogen | `motion-grundlagen-code` (60 fps, Unschärfe), `saas-produkt-motion` | stummes MP4 |
| 7 | Stumm abnehmen (Stummtest, Lesezeiten, Safe-Zonen) | `teuer-check` Teil A und B | Liste |
| 8 | Ereignisliste `EVENTS.json` aus dem Bild, Ton bauen | `sounddesign-code` | Mix, Musik, Effekt-Spur |
| 9 | Messen und Seite an Seite mit Referenz | `teuer-check/references/abnahme-v2.md`, `stem_messen.py`, `pruefen.sh` | Bericht mit Zahlen, **Stopp: kein Versand ohne Bericht** |
| 10 | Frischer Prüfer, Korrekturen als Notizen „Element + Zahl“ | `abnahme-v2.md` §6, `references/bau-prompt.md` §3 | neue Version |
| 11 | Abschluss: Lehren in die Skills, Lizenzliste, Platzhalter nennen | `skill-schmiede` | keins |

Schritt 5 und 9 sind Stopps. Kein Vollbau ohne freigegebene Schlüsselbilder, keine Abgabe ohne Bericht. Reihenfolge der Spots (A, B, C, E, G, D, H, F) steht in `AUFTRAG.md` Abschnitt 4.

## Welcher Skill wann (Kurzfassung)
| Frage | Skill |
|---|---|
| Wie beginnt, wie lang, wo sind die Safe-Zonen? | `b2b-ad-hooks-schnitt` |
| Wie bewegt sich Text, Karte, Kamera, Cursor, Glow, Übergang? | `motion-grundlagen-code` |
| Wie zeige ich ein Produkt als Oberfläche? | `saas-produkt-motion` |
| Wie klingt es, was ist die Messgrenze? | `sounddesign-code` |
| Darf es raus? | `teuer-check` |
| Website-Abschnitt statt Spot | `web-motion-3d-leicht`, `hubspot-modul-clean-pro` |

## Arbeitsweise bei Korrekturen
- Feedback zuerst in einzeilige Notizen übersetzen („Whoosh bei 3,6 s um 6 dB leiser“, „Blende 12 → 13 in 8 Frames statt 14“) und als Liste zurückgeben, dann bauen.
- Eine Korrektur ist eine Fehlerklasse: alle Vorkommen beheben und die Regel in den zuständigen Skill schreiben.
- Zahlen, Texte und Farben stehen an einer Stelle im Kopf des Renderer-Codes, damit eine Notiz eine Zeile ändert.
- Nur Betroffenes neu rendern, die alte Fassung behalten, im Bericht nummeriert nennen, was sich geändert hat (mit Zahl).

## Was dieser Ablauf nicht ersetzt
`AUFTRAG.md` Abschnitt 2 (Regeln, Marke) und die Entscheidungsregel gelten immer: Lesbarkeit, Marke und Wahrheit, Ruhe im Bild, dann Effekt.
