// Spot E „Freitag, 17:55“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Text zeigen → Lesezeit → Bild-Ereignis → nächstes Ereignis (nie zwei Bewegungen gleichzeitig).
// Musik 118 BPM: Beat-Raster ab dem ersten Kick („Ab morgen.“); Ring landet auf Beat 12 (8,2 s), Logo auf Beat 22 (13,29 s).
export const BPM = 118, BEAT = 60 / BPM, DROP0 = 8.2 - 12 * 60 / 118;   // ≈ 2,098 s
const b = k => +(DROP0 + k * BEAT).toFixed(3);
export const FPS = 30;
export const T = {
  // Hook: Uhr, Satz Zeile für Zeile, Kacheln ploppen nach „12 Filialen.“ nacheinander auf
  clock: .1, hook1: .5, hook2: 1.0, tiles: [1.35, 1.95], hook3: b(0), hookOut: 4.0,
  // Problem: Satz → Etikett → Rotstift-Kreis → neuer Preis per Hand → Stapel „× 12“ → Telefone → Kasse mit altem Preis
  agit: 4.25, tag: 4.85, pen: [5.15, 5.45], penNew: 5.5, stack: 5.75, phones: [6.05, 6.6], till: 6.8, tillErr: 6.95, agitOut: 7.45, dim: 7.45,
  // Wendung: Ring fliegt in die Mitte (Zentrale), landet auf Beat 12
  ring: [7.6, b(12)], undim: b(12),
  // Lösung: Satz → Preis-Chip → einmal geändert → Welle im Uhrzeigersinn über alle 12 Kacheln
  sol: b(12), price: 9.3, change: 9.75, wave: [10.25, 11.45], solOut: 12.85,
  // Endkarte
  end: b(22)
};
export const DURATION = 17.6;
// Texte mit Zeitfenster (Lesezeit-Prüfung: 2,5 Wörter/s + 1 s)
export const TX = {
  hook: [T.hook1, T.hookOut, 'hook'],
  agit: [T.agit, T.agitOut, 'agit'],
  sol: [T.sol, T.solOut, 'sol'],
  claim: [T.end + .9, DURATION, 'claim']
};
