// Spot G „Wie viele Programme braucht ein Pulli?“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Text zeigen → Lesezeit → Bild-Ereignis → nächstes Ereignis (nie zwei Bewegungen gleichzeitig).
// Musik 120 BPM: Beat-Raster ab dem ersten Fenster (1,5 s); je Station 2 Beats; Ring landet auf Beat 21 (12,0 s), Logo auf Beat 27 (15,0 s).
export const BPM = 120, BEAT = 60 / BPM, DROP0 = 1.5;
export const DURATION = 20.0, FPS = 30;
// 7 Programmfenster: je Fenster Öffnen [s, s+.3] → Zähler +1 → Pulli springt hinein [s+.45, s+.8]
export const STATIONS = [0, 1, 2, 3, 4, 5, 6].map(k => DROP0 + k * 2 * BEAT);
export const T = {
  // Hook: Pulli, Frage; Zähler erscheint mit dem ersten Fenster
  pulli: .1, hook: .4,
  win: STATIONS, hookOut: 8.2,
  // Problem: Satz → jedes Fenster zeigt einen anderen Bestand (rote Plaketten)
  agit: 8.5, badges: 9.4, agitOut: 11.1, dim: 11.1,
  // Wendung: Ring fliegt ein (Riser), landet auf Beat 21, zieht alle Fenster ein, Zähler fällt auf 1
  ring: [11.2, 12.0], sol: 12.0, pull: [12.2, 12.95],
  // Lösung: ein Fenster öffnet sich um den Ring, Stationen als Icons rundherum
  one: [13.0, 13.4], icons: [13.5, 14.0], solOut: 14.6,
  // Endkarte: Ring fährt ins Original-Logo, CTA + Whitepaper-Titel
  end: 15.0
};
// Texte mit Zeitfenster (für die Lesezeit-Prüfung: 2,5 Wörter/s + 1 s)
export const TX = {
  hook: [T.hook, T.hookOut, 'hook'],
  agit: [T.agit, T.agitOut, 'agit'],
  sol: [T.sol, T.solOut, 'sol'],
  claim: [T.end + .9, DURATION, 'claim'],
  sub: [T.end + 2.0, DURATION, 'sub']
};
