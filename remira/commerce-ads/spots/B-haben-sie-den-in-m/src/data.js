// Spot B „Haben Sie den noch in M?“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Text zeigen → Lesezeit → Bild-Ereignis → nächstes Ereignis (nie zwei Bewegungen gleichzeitig).
// Musik 112 BPM: Beat-Raster ab dem ersten Kick (3,30 s); Ring landet auf Beat 8 (7,59 s), Logo auf Beat 19 (13,48 s).
export const BPM = 112, BEAT = 60 / BPM, DROP0 = 3.3;
const b = k => +(DROP0 + k * BEAT).toFixed(3);
export const DURATION = 17.9, FPS = 30;
export const T = {
  // Hook: Sprechblase + Kunde, Frage, Stoppuhr startet und tickt auf jedem Beat (Beat −5 … −1)
  bubble: .05, hook: .15, sw: b(-5), hookOut: 3.56,
  // Problem: Satz → Lager → Mitarbeiter läuft hin (Stoppuhr rast bis 2:40) → 3 Fenster stapeln sich → Kunde wird blass, geht
  agit: 3.66, wh: 4.1, walk: [b(2), 5.2], race: [b(2), 6.5], win: [b(4), b(4.5), b(5)], pale: 6.15, leave: [6.35, 6.65], door: 6.5, agitOut: 6.7, dim: 6.7,
  // Wendung: Ring fliegt ein, landet auf Beat 8; alte Szene verschwindet, Handy baut sich um den Ring auf
  ring: [6.85, b(8)], sceneOut: [b(8), b(8) + .3], phone: [7.7, 8.15],
  // Lösung: „In M?“ → Timer 0:00 → 0:03 → Antwort → Satz → Tipp „Reservieren?“ → „Reserviert“
  ask2: 8.2, chip: 8.45, timer: [b(10), b(11)], answer: b(11), ask2Out: 10.05, sol: 10.15, tap: 11.2, reserved: b(15), solOut: 13.15,
  // Endkarte: Ring fährt ins Original-Logo (Beat 19)
  end: b(19)
};
// Texte mit Zeitfenster (für die Lesezeit-Prüfung: 2,5 Wörter/s + 1 s)
export const TX = {
  hook: [T.hook, T.hookOut, 'hook'],
  agit: [T.agit, T.agitOut, 'agit'],
  ask2: [T.ask2, T.ask2Out, 'ask2'],
  answer: [T.answer, T.solOut, 'answerAll'],
  sol: [T.sol, T.solOut, 'sol'],
  claim: [T.end + .9, DURATION, 'claim']
};
