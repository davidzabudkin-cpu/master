# Abnahme v2: messen, Seite an Seite ansehen, ehrlich berichten

Kein Spot geht raus, bevor diese Liste abgearbeitet ist. Claude kann Bilder ansehen und Ton messen, aber nicht hören und nicht in Echtzeit sehen. Das steht in jedem Bericht.

## 1. Vor dem Bau
- [ ] Textbudget gerechnet, Lesezeiten-Tabelle ausgefüllt.
- [ ] Beat-Sheet vollständig (Faden, Ursache je Übergang, Ton-Zustand je Zeile).
- [ ] Schlüsselbilder aus dem echten Renderer freigegeben.

## 2. Bild, nach jeder Änderung
Kontaktbogen des ganzen Spots (3 Bilder je Sekunde) ansehen.
- [ ] Kein Anschnitt, keine Überlappung, kein Element unter 0,2 s, kein leeres Bild über 0,3 s außer geplanter Ruhe.
- [ ] Größtes Element je Szene mindestens 40 % der Bildbreite oder Text mindestens 64 px (Hochformat) bzw. 5,5 % der Höhe (Querformat).
- [ ] Renderer-Wächter: Schrift geladen, Bilder da, richtige Auflösung, keine Seitenfehler.

## 3. Bild, am fertigen MP4
```
ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,r_frame_rate,duration -of csv=p=0 film.mp4
ffmpeg -i film.mp4 -vf "freezedetect=n=0.001:d=0.25" -f null -
ffmpeg -ss <t> -t 0.6 -i film.mp4 -vf "fps=30,scale=480:-2,tile=6x3" fein_<name>.jpg
```
- [ ] Bilderzahl gleich Dauer × 60, Bildrate 60.
- [ ] Stillstehende Strecken nur an gewollten Stellen (Endkarte, gehaltene Zahl).
- [ ] Feinbilder (18 Bilder je 0,6 s) an jedem Übergang und jeder schnellen Fahrt angesehen: keine Stufen, keine Geisterkopien, kein Pop, nichts sichtbar vor seinem Auftritt. Die Feinbilder müssen aus dem fertigen MP4 stammen, nicht aus der Vorschau.
- [ ] 12 Standbilder in voller und in halber Größe (Handy): Schrift scharf, Abstände, Kontrast.

## 4. Ton, messen
```
python -I -X utf8 skills/sounddesign-code/code/stem_messen.py musik.wav effekte.wav
bash skills/sounddesign-code/code/pruefen.sh master.wav
```
Soll: Lücken mindestens 2 je 15 s, Spanne mindestens 8 dB, Effekte höchstens 0,8 je s (stark höchstens 0,3), Effekt minus Musik höchstens +6 dB, −16 LUFS ± 1, True Peak höchstens −1 dBTP. Dazu Effekt-Anschlag höchstens 1 Frame am Bild-Ereignis; Fassung ohne Musik und Effekt-Spur allein liegen bei.

## 5. Seite an Seite (Pflicht)
Den Spot neben eine gute Referenz stellen (ein Premium-SaaS-Spot mit gleicher Länge, den der Auftraggeber nennt oder freigibt) und neben die vorige Fassung, gleicher Zeitbereich, als ein Video (`ffmpeg hstack`, beschriftet) plus Kontaktbogen. Drei Fragen schriftlich:
1. An welchen 3 Stellen fällt unser Spot gegen die Referenz ab?
2. Was ist gegenüber der vorigen Fassung besser, was schlechter?
3. Würde ich ihn neben die Referenz in einen Feed stellen? Wenn nein: nicht abgeben, weiterbauen.
Gibt es keine Referenz, steht das im Bericht, und der Vergleich läuft nur gegen die vorige Fassung.

## 6. Frischer Prüfer
Ein zweiter Durchgang ohne Vorwissen (eigene Sitzung oder Unter-Agent) bekommt MP4, Kontaktbogen, Feinbilder und Beat-Sheet. Auftrag: die 3 schwächsten Stellen und alle Fehler mit Zeit nennen. Er bekommt nicht die eigene Einschätzung. Seine Punkte werden behoben oder im Bericht genannt. Erfahrungsgemäß findet er Fehler, die dem Bauenden entgehen (Anschnitt am Rand, zwei Leitobjekte, Text weicht von der Vorlage ab).

## 7. Bericht
```
Ergebnis in einer Zeile + Dateien (volle Pfade).
Angesehen: Bogen, Feinbilder an ..., Standbilder ...
Gemessen: Lesezeiten, Safe-Zonen, Bildrate, Ton (Lücken, Spanne, Effekte je s, LUFS, dBTP)
Nicht geprüft: nichts angehört; nicht in Echtzeit gesehen; ...
Schwächen: 1 ... 2 ... 3 ...
Seite an Seite: die drei Antworten
Offen: höchstens 3 Fragen
```
Nie „geprüft“ schreiben, wenn nur Standbilder angesehen wurden.

## 8. Fehlerliste (wächst mit jeder Runde)
| Fehler | Ursache | Abhilfe |
|---|---|---|
| Musik drückt die Effekte weg oder umgekehrt | kein Abstand gemessen | `stem_messen.py` |
| Musik durchgehend | ein Stück unter alles gelegt | Zustände und Lücken planen |
| zu viele Effekte, unsauber | jedes Ereignis bekam einen Klang | eine Geste, ein Klang, höchstens 0,8 je s |
| Folien-Look | Blenden statt Übergänge mit Ursache | `motion-grundlagen-code/references/bewegung-v2.md` §6 |
| Platzhalter-Karten | Inhalt nicht gebaut | echte Details bauen |
| Geisterkopien in Fahrten | zu wenige Teilbilder | Weg je Bild ÷ Teilbilder ≤ 6 px, Feinbilder aus dem MP4 |
| Nie neben der Referenz angesehen | Schritt fehlte | §5 |
| Alles im Soll, wirkt trotzdem billig | nur Zahlen geprüft | Seite an Seite, frischer Prüfer |
