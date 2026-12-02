---
name: b2b-ad-hooks-schnitt
description: Hooks, Schnittrhythmus, Längen und Safe-Zones für B2B-Social-Ads (LinkedIn, Instagram, YouTube Shorts, TikTok) mit Zahlen. Nutzen beim Entwurf oder Umbau jedes Werbespots, wenn ein Spot wie eine Infografik wirkt, nicht im Feed stoppt, die ersten Sekunden geplant werden, ein Spot in 6/15/30 s oder in 9:16/1:1/16:9 ausgespielt wird.
---
# B2B-Ad-Hooks und Schnittrhythmus

Ergänzt `storyboard` und `produktfilm`. Ton: `sounddesign-code`. Bewegung: `motion-grundlagen-code`. Die Vorgaben (Hook höchstens 5 Wörter in 2 s, ohne Ton verständlich, kein Logo am Anfang) gelten immer.

## 1. Die ersten 2 Sekunden
- 0,0 bis 0,5 s: erstes Bildereignis (etwas bewegt sich, bricht oder zählt), nie ein leeres Bild, nie das Logo.
- Bis 2,0 s: genau ein Bild plus höchstens 5 Wörter. Der Betrachter versteht die Situation ohne Ton (Stummtest).
- Der Hook zeigt das Problem als konkrete Szene mit Zahl oder Konflikt: „1 Paar. 2 Käufer.“, „Platz 14 in der Schlange“. Kein Slogan, keine Firmenvorstellung.
- Pattern Interrupt: ein Bruch der Erwartung im Bild (Zahl springt falsch, zwei Hände greifen nach demselben Objekt, Zähler läuft zu weit). Nur einer pro Spot im Hook, danach Ruhe zum Lesen.
- Marke frühestens bei 5 s (der Ring erst im Moment der Lösung), Produktnutzen bis 8 s bei 15 s Länge.
- Hook-Test: Standbild bei 0,5 s und bei 1,8 s ansehen. Lässt sich die Geschichte aus einem der beiden erraten? Sonst ist der Hook zu schwach.

## 2. Struktur nach Länge
| Länge | Beats |
|---|---|
| 6 s | Hook 0 bis 2 s, Lösung 2 bis 4,5 s, Endkarte 4,5 bis 6 s (Logo, Zeile, CTA) |
| 15 s | Hook 0 bis 2, Problem steigert 2 bis 7, Ring ordnet 7 bis 10, Beweis 10 bis 12,5, Endkarte 12,5 bis 15 |
| 30 s | Hook 0 bis 2, Problem 2 bis 10 (zwei Steigerungen), Wendepunkt 10 bis 12, Lösung zeigen 12 bis 22 (UI, Zahl), Nutzen 22 bis 26, Endkarte 26 bis 30 |
Endkarte immer mindestens 1,5 s (bei höchstens 8 s Länge mindestens 1 s), als Freeze, kein Fade. Immer gleich: Logo, Kampagnenzeile (bis zur Freigabe als Platzhalter markieren), CTA.

## 3. Beat-Raster und Schnitt
- Tempo 112 bis 124 BPM festlegen, bevor geschnitten wird. Beat = 60 / BPM s (bei 120 BPM: Viertel 0,5 s, Achtel 0,25 s).
- Szenenwechsel auf Zählzeit 1 oder 3, Texteinsätze auf Achtel, Zählerstopps auf Viertel. Abweichung höchstens 1 Frame (17 ms bei 60 fps).
- Schnittdichte: im Hook ein Ereignis alle 0,8 bis 1,2 s, im Lese-Beat ruhiger, in der Lösung wieder dichter. Tempo wechselt (schnell, Halt, schnell). Kein Element unter 0,2 s.
- Lesezeit hat Vorrang vor dem Beat: Text steht mindestens `max(1 s; 0,35 s × Wörter + 0,5 s)` (entspricht 2,5 Wörtern je Sekunde plus 1 s). Reicht der Beat nicht, den Text kürzen, nicht die Zeit.
- Ein Blickfang pro Moment: Bildereignis erst nach der Lesezeit, nie zwei Bewegungen gleichzeitig.
- Vor dem Höhepunkt zwei kurze Ruhen (0,3 bis 0,5 s ohne Bewegung, Bass-Stopp), dann der Treffer auf dem Schnittframe.
- Tote Luft: nie über 0,6 s ohne neues Ereignis, außer bewusst gehaltene Zahl oder Endkarte. Messen: Pixeldifferenz benachbarter Frames, Strecken mit Differenz 0 über mehr als 36 Frames (0,6 s bei 60 fps) melden.

## 4. Safe-Zones (Pixel, konservative Vorgabe)
Plattformen ändern ihre Oberflächen; vor Veröffentlichung gegen die aktuellen Overlays prüfen.
| Format | Größe | Text und Logo bleiben innerhalb |
|---|---|---|
| 9:16 (Reels, Shorts, TikTok, LinkedIn Hochkant) | 1080 × 1920 | x 72 bis 888 (rechte 192 px frei für Buttons), y 288 bis 1248; organisch bis y 1440; oben 12 % und unten 15 % frei; Untertitel y 1150 bis 1250 |
| 4:5 (Feed) | 1080 × 1350 | Rand 72 px, y 90 bis 1260 |
| 1:1 (LinkedIn Feed) | 1080 × 1080 | Rand 90 px |
| 16:9 | 1920 × 1080 | Rand 96 px, Untertitel y 900 bis 990 |
9:16, 1:1 und 16:9 werden jeweils neu gesetzt, nie aus einem Format zugeschnitten. Textgrößen 9:16: Headline 96 bis 140 px, Zeile mindestens 64 px, Chips mindestens 36 px, Untertitel mindestens 56 px. Safe-Zones per Code prüfen: alle Textrechtecke gegen die Tabelle.

## 5. Ton und Untertitel
Spots ohne Stimme: Text im Bild trägt die Geschichte. Ton erst nach eingefrorenem Bild (`sounddesign-code`). Der Spot muss stumm funktionieren, weil B2B-Feeds meist stumm starten.

## 6. A/B-Varianten
Je Spot zwei Hooks (Problem mit Zahl gegen Problem als Frage) und zwei CTAs testbar halten: der Hook ist ein Szenenmodul `hook(t)`, austauschbar ohne Neuberechnung des Rests. Die 6-s-Fassung ist ein Schnitt des 15-s-Spots (Hook, Lösung, Endkarte), kein Zusammenstauchen.

## 7. Storyboard vor dem Bau (v2)
Kein Spot ohne Beat-Sheet: Textbudget, Faden, Zeilen mit Bild, Bewegung, Kamera, Ton-Zustand, dann 3 bis 6 Schlüsselbilder aus dem echten Renderer zur Freigabe. Form und Regeln in `references/beat-sheet.md`.

## 8. Abnahme je Spot
- Standbild je Szene und an jedem Textende.
- Tabelle: Szene, Start, Ende, Wörter, Lesezeit Soll gegen Ist.
- Prüfung mit Messwerten und Vergleich Seite an Seite: `teuer-check/references/abnahme-v2.md`.
- Safe-Zone-Prüfung per Code.
- Stummer Durchlauf der Standbilder.
- Zahlen auf Quelle geprüft; erfundene Zahlen wie „7 Programme“ entfernen oder belegen (bis dahin als zu belegen markieren).
