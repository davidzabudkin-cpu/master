# Bewegung v2: 60 fps, Unschärfe, Text-Timing, Cursor, Glow, UI-Aufbau, Übergänge, Kamera

Eigene Regeln in Zahlen. Code: `code/render-frames.js`, `code/cursor.js`, `code/glow.js`. Bei Konflikt gelten die REMIRA-Regeln (Text steht still, ein Blickfang pro Moment).

## 1. Bildrate und Unschärfe
- Rendern mit 60 fps, 1920 × 1080 (16:9), 1080 × 1920 (9:16), 1080 × 1080 (1:1). Zeiten in Sekunden, Frames nur zum Prüfen (1 Frame = 16,7 ms).
- Jedes Bild ist eine reine Funktion der Zeit. Kein `Math.random()` ohne feste Seed.
- Bewegungsunschärfe aus Teilbildern: `renderBlurred` mittelt n Zeitpunkte im Verschluss (0,85 Bilddauer). Kein CSS-Blur auf bewegtem Text.
- Anzahl n nach Tempo: `subframeCount(pxProBild)`. Regel: Weg je Bild geteilt durch n höchstens 6 px, sonst Geisterkopien oder Kamm-Streifen. Richtwerte: Halt 5, Fahrten und Federn 12 bis 16, Slams 20 bis 24, große Wischer 28 bis 32.
- Zeitanzeigen (Uhr, Zähler) mit der Bildzeit füttern, nicht mit der Teilbild-Zeit, sonst verschmieren die Ziffern.
- Vorschau-Kontaktbogen darf mit wenig Teilbildern laufen; Unschärfe-Fehler zeigen sich erst im fertigen MP4, deshalb dort Feinbilder (siehe `teuer-check/references/abnahme-v2.md`).

## 2. Text-Timing (mit REMIRA-Regel „Text steht still“)
- Eintritt weich: Blur 8 bis 12 → 0 px, Anstieg 16 bis 22 px, 0,35 bis 0,45 s, `expoOut`, Wort für Wort mit 40 bis 70 ms Versatz. Nichts poppt hart.
- Danach steht der Text auf ganzen Pixeln. Kein Ruckler, kein Glanz-Lauf, keine Kamera unter Text. Auch ein Slam bekommt keinen Kamerastoß, die Wucht kommt aus Größe (Start ×1,6 bis ×2,2, landet in 0,3 s) und aus dem Ton.
- Das wichtigste Wort ist größer: Schlagwort 60 bis 80 % der Bildbreite, Zeile mindestens 64 px (Hochformat), im Querformat mindestens 5,5 % der Bildhöhe. Nie zwei Mechaniken hintereinander gleich.
- Lesezeit zuerst, dann das nächste Bildereignis (siehe Hauptskill). Austritt 60 % der Eintrittsdauer.
- Zählerziffern rollen: 0,22 bis 0,3 s je Wechsel, Maske plus Versatz, `expoOut`.

## 3. Cursor mit Zögern (`cursorState`)
1. Anflug im Bogen 0,35 bis 0,6 s (`inOut`), Ziel zuerst neben dem Knopf, nie gerade.
2. Hover sichtbar: Knopf wächst 5 %, Schein in Akzentfarbe, 0,2 s.
3. Zögern 0,25 bis 0,4 s: Zeiger steht und zittert 1 bis 1,5 px. Bei einer „unsicheren“ Figur bis 1 s.
4. Klick: Druck 1 → 0,94 → 1 in 0,14 s, Welle (Ring) 0,45 s.
5. Das Bild antwortet auf jeden Klick (Zustand wechselt, Karte wandert, Zahl springt). Klick ohne Folge ist ein Fehler.
6. Zeiger 1,5-fach groß, weiß, dunkle Kontur, weicher Schatten. Kein Zeiger über stehendem Text.

## 4. Glow und Licht (`glow`)
- Dunkle Bühne, helle Helden: Hintergrund Schwarz, ein warmer oder blauer Schein hinter dem aktiven Element, der langsam driftet.
- Glow als drei additive Radialverläufe (Radius 1,0 / 0,55 / 0,22), nie `shadowBlur` auf Text. Farbe nur Akzent #41B6E6 oder eine Ringfarbe, nur am Held-Objekt und an einem Wort je Szene.
- Atmen ±6 % (Periode 2 bis 3 s). Feines Korn 4 bis 6 % und Vignette 0,3 nur, wenn die Marke das hergibt; auf der Website weglassen.

## 5. UI-Aufbau
- Gezeichnet statt Screenshot (Vektor/Canvas), Inhalt echt wirkend und logisch (Suche und Ergebnis passen zusammen), nie graue Balken als Platzhalter.
- Karte erscheint nicht „einfach“: Skalierung 0,6 → 1,04 → 1 mit Feder (Dämpfung 0,7), Staffel 100 bis 160 ms, das Vorige dimmt auf 45 %. Namen tippen sich, Linien ziehen mit leuchtendem Kopf.
- Zähler 1 s, Balken laufen sichtbar ab, Endwert steht mindestens 1,5 s.
- Schlechte Zustände sehen wirklich schlecht aus (Rot, schief, leer), gute Zustände klar und ruhig.

## 6. Übergänge mit Ursache
| Übergang | Ursache | Werte |
|---|---|---|
| Flut vom Klickpunkt | Klick | Kreis aus dem Knopf, `in` 0,45 s auf Vollbild, Musik-Lücke davor |
| Iris um das Leitobjekt | Ring rastet ein | Dunkel schließt sich in 0,4 s um den Ring, weiche Kante 60 bis 80 px |
| Kamera zieht zurück | neues Element braucht Platz | Block auf 50 % und nach oben, 0,5 s `inOut`, neues Element federt herein |
| Wegblasen | neuer Satz | alles fährt in 0,35 s `expoIn` hinaus, 45 ms Staffel |
| Fahrt zum nächsten Beleg | Aufzählung | Kamera nah (×1,2), 0,5 s weiter, am Ende Rückzug |
Nie Überblendung für Wichtiges, nie zwei Effekte übereinander. Tempo-Spitze liegt auf dem Schnittframe.

## 7. Kamera
- Ein Mikro-Push (1 bis 3 % je Sekunde) oder Drift nur auf Ebenen ohne Text: Hintergrund, Karten, Objekte. Der Text selbst steht, auch wenn dahinter alles lebt.
- Schwenk über volle Breite mindestens 0,8 s. Nie zwei Kamerabewegungen gleichzeitig. Fahrten enden mit `inOut`, nicht auf vollem Tempo.
- Hintergrund deckt immer mehr als das Bild, damit bei Fahrten keine Ränder erscheinen. Überschriften als feste Ebene außerhalb der Kamera.

## 8. Bekannte Fehler
- Element halb im Anschnitt und halb durchsichtig: ganz im Bild oder ganz draußen, abdunkeln statt Deckkraft senken.
- Farb-Helfer mit `rgb()` statt Hex liefert ungültige Farbe, Canvas behält still die vorige: Helfer müssen beide Formen lesen.
- Zwei Leitobjekte gleichzeitig an einer Szenengrenze: Übergabe an einem festen Zeitpunkt, nie zwei.
- Text im Bild weicht vom Wortlaut der Vorlage ab: Texte stehen an einer Stelle im Code.
- Pfad mit Loch (Iris): vor dem Kreis `moveTo`, sonst entsteht ein Dreieck.
