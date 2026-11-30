// Spot C „Platz 14“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Text zeigen → Lesezeit → Bild-Ereignis → nächstes Ereignis (nie zwei Bewegungen gleichzeitig).
// Musik 128 BPM (Beat 0,46875 s): Raster ab dem ersten Kick (3,28 s = Beginn Problem-Satz); Ring landet auf Beat 7 (6,56 s), Logo auf Beat 18 (11,72 s).
export const BPM = 128, BEAT = 60 / BPM, DROP0 = 7 * BEAT;
const b = k => DROP0 + k * BEAT;
export const DURATION = 16.1, FPS = 30;
export const T = {
  // Hook: Kasse + Schlange (14 Personen-Icons) baut sich auf, Satz, dann „Sie“ (Platz 14) hervorgehoben
  reg: .1, queue: [.15, .85], hook: .45, you: 1.25, hookOut: 3.1,
  // Problem: Satz → nacheinander legen drei Wartende ihre Ware ab und gehen (rot), je auf einen Beat
  agit: b(0), leave: [b(2), b(3), b(4)], agitOut: 6.0, dim: 6.0,
  // Wendung: Rest abgedunkelt, Ring fliegt ein und landet auf der Kasse (Beat 7)
  ring: [6.1, b(7)],
  // Lösung: Zitat → Smartphone erscheint (Linie vom Ring) → wird zum Kartenterminal (Tap2Pay) → Karte tippt → bezahlt
  // → Schlange löst sich in drei Stufen auf (je ein Beat)
  sol: b(7), phone: b(9), term: b(10), tap: b(11), diss: [b(12), b(13), b(14)], solOut: 11.4,
  // Endkarte: Ring fährt ins Original-Logo
  end: b(18)
};
// Texte mit Zeitfenster (für die Lesezeit-Prüfung: 2,5 Wörter/s + 1 s)
export const TX = {
  hook: [T.hook, T.hookOut, 'hook'],
  agit: [T.agit, T.agitOut, 'agit'],
  sol: [T.sol, T.solOut, 'sol'],
  claim: [T.end + .9, DURATION, 'claim']
};
