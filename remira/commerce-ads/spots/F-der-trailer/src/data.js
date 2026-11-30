// Spot F „Der Trailer“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Tafel zeigen → Lesezeit → ein Bild-Ereignis → nächste Tafel (nie zwei Bewegungen gleichzeitig).
// Musik Teil 1 („Trailer“): 90 BPM Half-Time, C-Moll, Raster ab 0,2 s (Beat k = 0,2 + k · 0,667 s); Tafeln auf Beat 0, 5, 9, 15; harter Schnitt auf Beat 19 (12,867 s).
// Stille 12,867–13,5 s. Teil 2 („Lösung“): 120 BPM Es-Dur ab der Ring-Landung (Beat 21 des alten Rasters = 14,2 s); Logo auf Beat 14 des neuen Rasters.
export const BPM = 90, BEAT = 60 / BPM, DROP0 = .2;
export const BPM2 = 120, BEAT2 = 60 / BPM2;
const b = k => +(DROP0 + k * BEAT).toFixed(3);
export const LAND = b(21);                       // 14,2 s
const c = k => +(LAND + k * BEAT2).toFixed(3);
export const DURATION = 25.6, FPS = 30;
export const T = {
  // Tafel 1 (Hook): „Sie hatte nur einen Auftrag.“ → Silhouette im Lichtkegel
  t1: b(0), person: 1.1, t1Out: 3.25,
  // Tafel 2: „Click & Collect.“ → Handy → Laden
  t2: b(5), flow: 4.35, t2Out: 5.85,
  // Tafel 3: „Das Paket: unauffindbar.“ → Regale (dunkel) → Taschenlampe sucht langsam → landet auf leerem Fach
  t3: b(9), shelves: 6.95, beam: [7.3, 9.6], empty: 9.6, t3Out: 9.85,
  // Tafel 4: „Die Kundin: wartet.“ → Kundin + Uhr, Zeiger tickt im Beat → harter Schnitt
  t4: b(15), clock: 10.9, cut: b(19),
  // Stille, dann Ring (fliegt ein, landet auf dem ersten Schlag des neuen Grooves)
  ring: [13.5, LAND],
  // Lösung: Tablet mit Lagerplatz → Lagerplatz leuchtet → Übergabe → Chip „Abgeholt“
  tablet: c(.6), pin: c(2), hand: c(3), pass: [c(3.5), c(4.5)], done: c(4.6), solOut: c(6),
  // Schlusstafel „Click & Collect, das funktioniert.“
  t5: c(7), t5Out: c(13.2),
  // Endkarte: Ring fährt ins Original-Logo
  end: c(14)
};
// Texte mit Zeitfenster (Lesezeit-Prüfung: 2,5 Wörter/s + 1 s)
export const TX = {
  t1: [T.t1, T.t1Out, 't1'],
  t2: [T.t2, T.t2Out, 't2'],
  t3: [T.t3, T.t3Out, 't3'],
  t4: [T.t4, T.cut, 't4'],
  tablet: [T.tablet, T.solOut, 'tabletRead'],
  t5: [T.t5, T.t5Out, 't5'],
  claim: [T.end + .9, DURATION, 'claim']
};
