# Bau-Prompt: die Bestellung an den Bau

Der Bau-Prompt ist eine Datei, die der Bauende (die eigene Sitzung oder eine Unter-Sitzung) lesen kann, ohne zurückzufragen. Aufbau nach Bausteinen, mit Zahlen, bekannten Fehlern vorab und Freigabestopps.

## 1. Vorlage `plan/BAU-PROMPT.md`
```
ROLLE
Du bist Regisseur und Motion Designer, der in Code animiert. Lies zuerst: AUFTRAG.md Abschnitt 2, die Skills
motion-ablauf, motion-grundlagen-code, b2b-ad-hooks-schnitt, sounddesign-code, teuer-check, und plan/STORYBOARD.md.
Das Beat-Sheet ist die Wahrheit: nichts umsortieren, ergänzen oder streichen.

ZIEL
[Spot, Zweck, Plattform] · [Länge] s · 60 fps · [Formate, jedes mit eigenem Layout] · ohne Stimme · eine Botschaft: „[Satz]“.

IDEE
Faden: [Element], tritt auf als [Rollen der Reihe nach]. Die Idee kommt aus [Produkt].
Signatur-Detail je Szene: [eine Zeile je Szene].

LOOK
Bühne Schwarz, Akzent #41B6E6 (höchstens ein Wort je Zeile), Ringfarben nur für Ring, Punkte, Flächen. Source Sans 3 lokal.
Größen: Schlagwort 60 bis 80 % der Breite, Zeile mindestens 64 px (Hochformat). Phosphor light 2.1.1, Original-SVGs.
Bewegung: Unschärfe aus Teilbildern (Weg je Bild ÷ Teilbilder höchstens 6 px), Kamera nie unter Text, Text steht still.

BEAT-SHEET (Sekunden)
[t von bis] [Name]: [auf dem Bild] · [Mechanik + Dauer] · [Kamera] · [Faden als ...] · [Ton-Zustand]
...

MUSIK
[BPM 112 bis 124]. Zustände: Grund [von bis] · Abschnitt ab [Moment] · Lücke vor [Pointe, Zeit] · Treffer auf [t]. Mindestens 2 Lücken je 15 s.

TON
[n] Effekte (höchstens 0,8 je s): [Liste: Tick, Whoosh, Hit ...], eine Geste ein Klang. In ±60 ms um den stärksten Akzent nichts anderes.
−16 LUFS ± 1, True Peak höchstens −1 dBTP, kein Claps, keine Flächen.

MARKE UND WAHRHEIT
Ring und Logo nur aus Originaldateien. Zahlen nur mit Quelle (sonst Platzhalter markieren). Kampagnenzeile als Platzhalter. REMIRA in Großbuchstaben.

BEKANNTE FEHLER VORAB (aus teuer-check/references/abnahme-v2.md §8, passende auswählen)
- Schrift vor Bild 0 laden. - Kein überlappender Text an Szenengrenzen. - Zähler laufen etwa 1 s.
- Wiederholtes gestaffelt, nie alles auf einem Bild. - Cursor im Bogen, zögert 0,25 bis 0,4 s, Klick mit Druck, das Bild antwortet.
- Nichts verlässt das Bild ungewollt. - Bild 0 bewegt sich. - Zeitanzeigen aus der Bildzeit, nicht aus Teilbildern.

ABLAUF
1. Schlüsselbilder (3 bis 6) → STOPP für Freigabe. 2. Bau Szene für Szene, Kontaktbogen nach jeder Änderung.
3. Stumm abnehmen. 4. Ton aus EVENTS.json. 5. abnahme-v2.md komplett, Seite an Seite mit [Referenz]. 6. Bericht.

WAS DEN UNTERSCHIED MACHT (3 bis 5 Sätze)
[Woran dieser Spot gewinnt oder scheitert, konkret für dieses Stück.]
```

## 2. Warum diese Blöcke
| Block | Wirkung |
|---|---|
| Rolle und „Beat-Sheet ist die Wahrheit“ | verhindert Umsortieren und Dazuerfinden |
| Eine Botschaft | erzwingt Kürzen |
| Idee und Faden | der Spot wirkt wie ein Shot, nicht wie eine Folge von Folien |
| Beat-Sheet in Sekunden | eindeutig baubar und prüfbar |
| Musik-Zustände mit Zahlen | die Zahl, die sonst fehlt |
| Bekannte Fehler vorab | die Lernkurve des ersten Renders ist schon bestellt |
| Stopp nach Schlüsselbildern | billige Korrektur vor teurem Bau |
| Was den Unterschied macht | zwingt zu einer Meinung über das Stück |

## 3. Notizen nach einer Runde: Element, Zahl, Grund
- `Whoosh bei 3,6 s um 6 dB leiser.` · `Blende 12 → 13: 8 Frames statt 14.` · `Endkarte 0,4 s länger halten.`
- Politur immer mit Grund aus der Geschichte („Cursor vor ‚Demo anfragen‘ 0,3 s zögern lassen, er ist unsicher“), nie „mach es schöner“.
- Je Runde: bleibt, ändert sich (nummeriert, mit Zahl), nur Betroffenes neu rendern, alte Fassung behalten.

## 4. Was nicht funktioniert
- „Mach ein cooles Motion-Video“ ergibt Mittelmaß. Das Gerüst macht den Großteil, der Rest ist Idee, Geschmack und Notizen.
- Ein Prompt, ein fertiger Spot: Auch gute Prompts enthalten Freigabestopps und eine Korrekturrunde.
- Prompts mit Download-Links ausführen: erst prüfen, nichts installieren ohne Freigabe.
