---
name: saas-produkt-motion
description: Software-Oberflächen, Dashboards, Karten, Listen und Zahlen als eigene, gestaltete Motion aufbauen (Website-Hero, Spot, Produktseite), ohne echte App-Designs oder Kundendaten nachzubauen. Nutzen, wenn ein Produkt wie Kasse, Warenwirtschaft, Order Management oder Filial-App gezeigt werden soll und das Ergebnis nach Premium-SaaS aussehen muss, nicht nach Screenshot oder Infografik.
---
# SaaS-Produkt-Motion

Ergänzt `motion-grundlagen-code` (Bewegung) und `erklaer-grafik`. Zeigt die Idee des Produkts als abstrahierte, eigene Oberfläche, nie als Kopie der echten App oder einer fremden Marke.

## 1. Grundsätze
- Gestaltete Ebenen statt Screenshots: jedes Element ist Karte, Pille, Zeile oder Zahl, baut sich sichtbar auf und hängt logisch am vorigen (Liste, Zeile, Detail).
- Eine Geschichte pro Szene: Auslöser (Scan, Klick, Eingang), Wirkung (Bestand ändert sich, Karte wandert), Ergebnis (Zahl, Haken). Der Betrachter folgt einem Ding, das sich verwandelt.
- Geräte nur als Objekt (abgerundete Karte oder Rahmen mit Rand, weichem Schatten, Schweben ±6 px), nie als flacher Vollbild-Screenshot.
- Inhalte sind neutrale Platzhalter mit Maß: „Sneaker Modell 12“, Größen, „Filiale 1 bis 4“. Keine echten Personen, Kunden oder Marken.
- Zahlen nur mit Quelle oder erkennbar illustrativ (Hinweis „Beispielwerte“ im Kleingedruckten, nie als Leistungsversprechen).

## 2. Karten-Baukasten (Maße für 1080 px Breite)
| Baustein | Aufbau |
|---|---|
| Karte | Radius 24, Fläche #12161C auf Schwarz, 1-px-Rand 12 % Weiß, Schatten 0 24 60 rgba(0,0,0,.5) |
| Zeile | Höhe 96, Phosphor-Icon links, Titel 36 px, Wert rechts, tabellarische Ziffern |
| Pille | Höhe 56, Radius 28, Text mindestens 32 px, Status per Farbe: Problem #F53D47, Lösung #41B6E6, ok #61BD47 |
| Zahl-Lockup | Zahl 160 bis 220 px, Label 36 px darunter, nur ein Lockup gleichzeitig |
| Balken, Linie | Stärke 6 bis 8 px, einmal monoton füllen, expoOut 0,8 s |
| Kartenstapel | 3 Karten, 100 ms Staffel, 30 px Versatz, hinterste kleiner und unscharf (Tiefe) |

## 3. Aufbau-Rezepte (Zeiten in Sekunden, gerendert mit 60 fps)
- Liste baut sich auf: Zeilen steigen 24 px aus Blur, 100 ms Staffel, höchstens 5 Zeilen sichtbar; Fehlerzeile (rot) zuletzt, hält 1,2 s.
- Zahl ändert sich: alte Zahl blendet nach oben aus (Blur), neue steigt von unten ein, Tick beim Einrasten, Farbe wechselt von rot nach blau in 0,3 s.
- Zwei Orte, ein Bestand: zwei Karten (Laden, Shop) zeigen dieselbe Zahl, fahren zu einer Karte zusammen (Match-Cut, Maße angleichen auf höchstens 1 px), der Ring rastet ein.
- Scan: Linie (6 px, #41B6E6) fährt in 0,6 s über ein Etikett, Ergebnis-Pille poppt mit 4 % Overshoot.
- Dashboard: erst leeres Raster (0,5 s), dann Kacheln in 100-ms-Staffel, dann Balken füllen, dann eine Kennzahl hervorheben (andere auf 40 % Deckkraft). Nie alles gleichzeitig.
- Filial-App (Mobile Store Management): Handy-Karte im Hochformat, Ansicht wechselt als Schieben von rechts, Daumen-Punkt (Kreis 56 px, 40 % Weiß) als Cursor-Ersatz, Klick-Squash 0,94 in 0,12 s.
- Kasse: Beleg-Streifen wächst nach unten, Summe zählt in 0,8 s hoch, Pille „bezahlt“ rastet ein.
- Cursor (v2): `cursorState` aus `motion-grundlagen-code/code/cursor.js`. Anflug im Bogen 0,35 bis 0,6 s, Hover wächst 5 %, Zögern 0,25 bis 0,4 s mit 1 px Zittern, Klick-Druck 1 → 0,94 → 1 in 0,14 s, danach antwortet das Bild (Zustand, Karte, Zahl). Klick ohne Folge ist ein Fehler.
- Karte erscheint federnd: Skalierung 0,6 → 1,04 → 1, Staffel 100 bis 160 ms, das Vorige dimmt auf 45 %; Name tippt sich, Linie zieht mit leuchtendem Kopf (`glow.js`, nur Akzent #41B6E6).
- Schlechte Zustände sehen wirklich schlecht aus (rot, schief, leer), nie graue Platzhalter-Balken: Inhalt echt wirkend und in sich schlüssig (Suche und Ergebnis passen zusammen).

## 4. Web-Fassung
Dieselben Bausteine als HTML und CSS mit `transform` und `opacity`, ausgelöst per `IntersectionObserver` (siehe `web-motion-3d-leicht`). Endzustand zuerst schreiben, Animation nur ergänzen, damit `prefers-reduced-motion` den Endzustand zeigt.

## 5. Prüfen
- Standbild je Ansicht: Text mindestens 32 px (Video, 1080 breit) bzw. 16 px (Web), Kontrast mindestens 4,5 : 1.
- Alle Karten mit gleichen Rändern (8-px-Raster), Icons aus den Original-Phosphor-SVGs.
- Lesezeit je Karte erfüllt, keine echten Namen oder Marken.
- Abschlussfrage: Erkennt ein Fremder ohne Ton, was sich geändert hat?
