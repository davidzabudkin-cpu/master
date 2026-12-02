---
name: teuer-check
description: Review-Checkliste "sieht es teuer aus?" für Werbespots und Webseiten mit messbaren Ja/Nein-Punkten. Nutzen vor jeder Abgabe eines Spots, einer Seite oder eines HubSpot-Moduls und wenn jemand sagt, es wirke billig, flach oder wie ein Template.
---
# Teuer-Check

Jede Zeile mit Ja oder Nein und einem Messwert beantworten. Abgabe nur, wenn Teil A und der passende Teil B oder C vollständig Ja sind (höchstens zwei Nein in C mit Plan).

## A. Für alles
1. Ein Blickfang pro Moment? (Standbild an 5 Stellen)
2. Text steht still, sobald er da ist? (Pixeldifferenz 0 über 0,5 s)
3. 8-px-Raster, gleiche Ränder, Mitten gemessen? (Kanten aus dem Code, nicht nach Augenmaß)
4. Höchstens zwei Größenstufen je Bild plus Zahl; Source Sans 3 lokal, kein Fallback sichtbar?
5. Palette streng: Schwarz/Weiß, #41B6E6 als Akzent, Ringfarben nur für Ring, Punkte, Flächen?
6. REMIRA in Großbuchstaben, Stichpunkte ohne Punkt, keine Gedankenstriche als Satzverbindung?
7. Keine erfundenen Zahlen, keine Personen, keine fremden Marken oder Kundenlogos?
8. Ring und Logo aus den Originaldateien?

## B. Spots
1. Hook höchstens 5 Wörter, Ereignis in 0,5 s, Logo nicht am Anfang?
2. Jede Lesezeit mindestens max(1 s; 0,35 s × Wörter + 0,5 s)?
3. Jeder Übergang hat eine sichtbare Ursache; höchstens zwei Übergangsarten?
4. Schnitte und Zählerstopps auf dem Beat (höchstens 1 Frame Abweichung)?
5. Tiefe vorhanden (Ebenen, Schatten, Schärfestaffel), nichts flach auf flach?
6. Tempo wechselt; keine Strecke über 0,6 s ohne Ereignis?
7. Ton: −16 LUFS ± 1, True Peak höchstens −1 dBTP, Stille vor dem Höhepunkt, keine Claps, keine Flächen? Musik mit mindestens 2 Lücken je 15 s, Effekte höchstens 0,8 je s (`stem_messen.py`)?
8. Safe-Zones für 9:16, 4:5, 1:1 geprüft; Endkarte mindestens 1,5 s?
9. Stummtest bestanden?

## C. Websites
1. Hero: Überschrift, ein Bildelement, ein Knopf; LCP-Bild priorisiert?
2. Lighthouse mobil mindestens 90 (Performance), Barrierefreiheit mindestens 95?
3. 1440, 390 und 360 px: kein horizontaler Überstand, Touch-Ziele mindestens 44 px?
4. Fließtext mindestens 16 px, Überschriften mit `clamp()`, Zeilenlänge höchstens 70 Zeichen?
5. Eine Signature-Idee (Ring) plus 3 bis 5 Mikro-Interaktionen, überall gleich?
6. Jede Bewegung hat einen Zweck; Handy-Fassung vorhanden; `prefers-reduced-motion` zeigt den Endzustand?
7. Fotos nie verzerrt oder angeschnitten, `width` und `height` gesetzt?
8. CTA „Demo anfragen“ auf jeder Seite sichtbar, Wortlaut einheitlich?
9. Konsole fehlerfrei, CLS unter 0,1?

## E. Messung und Vergleich (v2, vor jeder Abgabe)
Ablauf und Befehle in `references/abnahme-v2.md`: Feinbilder aus dem fertigen MP4, Ton-Zahlen, Seite an Seite mit einer Referenz und der vorigen Fassung (drei Fragen), frischer Prüfer, Bericht mit „angesehen, gemessen, nicht geprüft“. Abgabe nur, wenn die dritte Frage mit Ja beantwortet ist.

## D. Signale für „billig“ (jedes ist ein Nein)
Deckkraft-Blenden statt Übergang; Standard-Schatten; lineare Bewegung; alles gleichzeitig animiert; Overshoot auf der Headline; leere Fläche ohne Absicht; Text auf unruhigem Bild ohne Scrim; Icons in drei Stärken; drei Schriften; Pop-in unter 0,2 s; hochskalierte, unscharfe Pixel.
