---
name: sounddesign-code
description: Sounddesign für Werbespots und Motion-Videos komplett per Code (numpy, ffmpeg) mit messbaren Regeln statt Hörurteil, inklusive Musik mit Lücken gegen Effekte (ohne Stimme) und Messskript. Nutzen, sobald ein Spot Musik, Whoosh, Hit, Riser, Tick oder einen Mix bekommt, ein Ton zu leise, zu laut oder unsauber wirkt oder die Lautheit (−16 LUFS) geprüft werden muss. Gilt für jemanden, der nicht hören kann: jede Aussage wird mit einer Zahl aus ffmpeg belegt.
---
# Sounddesign per Code, nur mit Messwerten

Ergänzt `produktfilm` und `remira-erklaervideo` (Musikcharakter). Neu hier: Klangbausteine, Platzierung, Mischung, Prüfprotokoll. Nichts Fremdes, keine Samples, keine Stimme.

## 1. Arbeitsweise
1. Bild zuerst fertig und eingefroren. Aus der Animation eine Datei `EVENTS.json` exportieren: Zeit in s, Typ (`hit`, `whoosh`, `riser`, `tick`), Gain. Nie Zeiten abtippen. Nach jedem Umtiming neu bauen.
2. `code/sfx.py` erzeugt die Bausteine (seedfest, reproduzierbar). `code/mix.py` legt sie nach den Regeln unten auf die Zeit, `code/pruefen.sh` misst Lautheit, `code/stem_messen.py` misst Musik gegen Effekte (Abschnitt 8 und 9).
3. Musik pro Spot eigens per Python (Drums, Bass, kurze Synths, 110 bis 124 BPM), Cue-Zeiten auf dem Beat-Raster (Abschnitt 3).
4. Erst SFX-Spur allein messen, dann Mix, dann das fertige MP4 (AAC kann den Ton um bis zu 1,3 Frames verschieben, deshalb Sync am MP4 prüfen).

## 2. Klangbausteine (Startwerte, Pegel Spitze relativ zu Vollaussteuerung)
| Baustein | Aufbau | Länge | Pegel | Lage zum Bild |
|---|---|---|---|---|
| Hit | Sinus 115→45 Hz (Drop), dazu 8 ms Rauschklick | 0,5 bis 0,8 s | −9 dB | 0,08 s vor dem Bildereignis; davor 30 bis 50 ms digitale Stille |
| Whoosh | gefiltertes Rauschen, Grenzfrequenz 400→7000 Hz exponentiell, Anschlag 120 bis 400 ms | 0,4 bis 0,8 s | −15 dB | startet 50 bis 160 ms nach dem Schnitt, nur wenn sich wirklich etwas bewegt |
| Riser | Rauschen plus Ton, Grenzfrequenz 300→9000 Hz, Pegel quadratisch steigend | 1 bis 2 s | −20 dB | endet 0 bis 64 ms vor dem Schnitt, 12 ms Ausblendung |
| Tick | 3,2 kHz Sinus, 40 ms Abfall, etwas Rauschen | 40 bis 60 ms | −12 dB | auf dem Klick, Einrasten, Zählerstopp (harter Anschlag 0 bis 35 ms) |
| Pop (Chip, Haken) | Tick, 1 bis 2 Halbtöne tiefer, 70 ms | 70 ms | −13 dB | auf dem Kontakt-Frame |
Gleiche Geste = gleicher Klang; dasselbe Sample nie identisch wiederholen (Tonhöhe ±2 %, Pegel ±1 dB). Genau ein stärkster Akzent pro Spot (der Moment, in dem der REMIRA-Ring ordnet).

## 3. Musik und Platzierung
- Intro leise: erste 2 bis 4 s ohne Bass, ohne Claps, 3 dB unter dem Hauptteil. Bass und Kick setzen auf dem Reveal ein.
- Keine Claps als Rhythmusinstrument, keine Flächen länger als 2 s, kein Chor/Orgel, kein Hall über 0,6 s (klingt nach Kirche oder Weltall).
- Bass-Stopp: 0,1 bis 0,4 s vor großen Schnitten Bass weg (Tiefpass-Lücke), auf dem Schnitt zurück. Endkarte: Musik endet vor dem Logo, 1,5 bis 2,5 s ruhige Endkarte.
- Beat-Raster: Schnitte, Texteinsätze und Zahlenstopps auf 1/8 oder 1/4 des Takts (bei 120 BPM Viertel = 0,5 s, Achtel = 0,25 s). Abweichung ≤ 1 Frame (bei 60 fps 17 ms).
- Mit Dynamik arbeiten statt Ducking: 0,3 s vor einem Hit die Melodie ausdünnen. Hits dürfen die Musik um höchstens 4 dB überragen.

## 4. Mischung nach Frequenzband
| Band | Regel |
|---|---|
| unter 40 Hz | Hochpass bei 35 Hz auf allem außer Hit |
| 40 bis 120 Hz | nur Kick, Bass, Hit; mono; nie zwei Bassquellen gleichzeitig |
| 200 bis 400 Hz | Musik −2 bis −3 dB (Schlamm), SFX nicht dort |
| 2 bis 5 kHz | hier sitzen Ticks und Pops; Musik darf hier −2 dB zurücktreten, damit sie hörbar bleiben |
| über 14 kHz | Tiefpass bei 16 kHz auf dem Master |
Musik und SFX getrennt rendern, Stem-Pegel: Musik −18 bis −16 LUFS (kurz), SFX-Stem ≈ −20 LUFS. Lieferung: Mix, SFX-Stem, Musik ohne SFX.

## 5. Master
Kein dynamisches `loudnorm` über kurze Spots (verdichtet die Stille vor dem Höhepunkt). Stattdessen fester Gain nach Messung plus Begrenzer, dann prüfen:
```
ffmpeg -i mix.wav -af "highpass=f=35,lowpass=f=16000,volume=<g>dB,alimiter=limit=0.89:level=disabled" master.wav
bash code/pruefen.sh master.wav
```
`<g>` aus dem Messwert: Ziel minus gemessene Lautheit. Wiederholen, bis I = −16 LUFS ± 1.
Optional 2-Pass-loudnorm, wenn der Spot länger als 25 s ist: `loudnorm=I=-16:TP=-1.5:LRA=7`, mit gemessenen Werten im zweiten Durchgang (`measured_I` usw.).

## 6. Abnahme (alles als Zahl in den Bericht)
| Prüfung | Soll | Befehl |
|---|---|---|
| Integrierte Lautheit | −16 LUFS ± 1 | `pruefen.sh` (ebur128) |
| True Peak | ≤ −1 dBTP | ebur128 `peak=true` |
| LRA | ≤ 8 LU | ebur128 |
| Stille | nur geplante Stellen (vor Hit 30 bis 50 ms, Endkarte) | `silencedetect=n=-60dB:d=0.03` |
| Hit ist lauteste Stelle im Fenster ±0,5 s | ja | RMS in 100-ms-Fenstern per `astats` oder Python |
| Sync Bild zu Ton | ≤ 1 Frame (17 ms bei 60 fps) | Onset im MP4 gegen `EVENTS.json` |
| Mono-Test | Phasenmittel > 0,3 | `aphasemeter` |
| Anteil Fläche/Dauerton | keiner über 2 s | Spektrogramm: `ffmpeg -i x.wav -lavfi showspectrumpic=s=1600x600 spec.png` ansehen |
| Stummschalt-Test | Spot ohne Ton verständlich | Standbilder und Lesezeit-Prüfung |
Bericht dreiteilig: gemessen, nicht geprüft (Klangcharakter nicht hörbar für Claude, deshalb nur über Zahlen und Spektrogramm), Annahmen.

## 7. Typische Fehler
- Whoosh unter stehendem Text (verstößt gegen „Text steht still“): Whoosh nur bei Bewegung.
- Zwei Effekte auf einem Frame: einen streichen.
- Zähler mit Tick pro Zahl: einen Tick pro Sprung, auf dem Beat.
- Endkarte mit Musik-Rest: Ausklang zu spät, auf Stille nachmessen.

## 8. Musik gegen Effekte (v2, auch ohne Stimme)
In Spots ohne Stimme tritt die Musik gegen die Effekte an. Damit beides lesbar bleibt, gelten diese Zahlen. Es sind Startwerte; gemessen wird mit `code/stem_messen.py`, gehört wird nichts.
- **Musik hat Zustände, keine Dauerschleife.** Grund (Intro, Tiefpass um 200 Hz oder nur Luft, 6 bis 10 dB unter dem Hauptteil), Abschnitt (volle Musik, beginnt auf einem Bass-Schlag), Lücke (Stille), Treffer (Bass kehrt zurück).
- **Lücken vor Pointen:** mindestens 2 je 15 s, je 0,15 bis 1 s lang, direkt vor Reveal, Klick, Ring-Einrasten. Die längste Lücke liegt vor dem Höhepunkt. Musik an den Rändern der Lücke auf dem Bass-Schlag neu starten, der Takt muss nicht durchlaufen.
- **Musik nur in Show-Momenten:** Ruhige Lesestellen (Text wird gelesen) tragen Grund oder Stille, die volle Musik liegt unter Bewegungs- und Lösungsmomenten. Musik darf in weniger als 85 % der Zeit voll aktiv sein; Spanne zwischen lauten und leisen Stellen mindestens 8 dB.
- **Abstand Musik zu Effekten:** Ticks und Pops liegen 3 bis 6 dB über dem Musikpegel im selben 100-ms-Fenster, Whooshes zwischen −3 und +2 dB, der eine Hit höchstens 4 dB. Steht der Effekt in einer Musik-Lücke, zählt der Abstand nicht, genau dort wirken Effekte am saubersten.
- **Effekte begrenzen:** höchstens 0,8 Einsätze je Sekunde (15-s-Spot also höchstens 12), davon höchstens 0,3 je Sekunde stark (Spitze über −12 dBFS). Eine Geste ist ein Klang: Animieren fünf Elemente als eine Bewegung, gibt es einen Klang, nicht fünf. Vor dem Anlegen alle Cues streichen, die weder Landung noch Klick noch Übergang sind.
- **Effekt auf das Bild legen:** den Anschlag des Klangs (nicht den Dateianfang) auf das Bild-Ereignis, höchstens 1 Frame (17 ms bei 60 fps) daneben. Rund um den stärksten Akzent 60 ms nichts anderes.
- **Kurz und trocken:** UI-Klänge 40 bis 150 ms, Ausklang höchstens 130 ms. Kein Trailer-Boom für eine Karte, kein Whoosh auf einem Klick.
- **Musik endet 0,3 bis 0,5 s vor der Endkarte**, danach Stille oder kurzer Ausklang.
- **Keine Fremdklänge:** nur `sfx.py` und eigene Synthese. Wer einen anderen Klang will (z. B. Klinge), baut drei Kandidaten und lässt den Auftraggeber wählen, weil Claude Klänge messen, aber nicht hören kann.

## 9. Messpflicht (Zahlen in den Bericht)
```
python -I -X utf8 code/stem_messen.py musik.wav effekte.wav      # Lücken, Spanne, Effekte je s, Abstand
bash code/pruefen.sh master.wav                                   # LUFS, True Peak, LRA, Stille, Phase
```
| Wert | Soll |
|---|---|
| Lücken der Musik | mindestens 2 je 15 s |
| Spanne der Musik | mindestens 8 dB |
| Effekte je Sekunde, davon stark | höchstens 0,8, davon höchstens 0,3 |
| Effekt minus Musik im Fenster | höchstens +6 dB (Hit +4) |
| Lautheit, True Peak | −16 LUFS ± 1, höchstens −1 dBTP |
Zusätzlich mitliefern: Fassung ohne Musik und Effekt-Spur allein. Stumm-Test: Effekte aus, die Bewegung verliert Gewicht; Effekte an, man bemerkt die Bewegung stärker als die Klänge. Im Bericht steht immer „gemessen, nicht gehört“.
