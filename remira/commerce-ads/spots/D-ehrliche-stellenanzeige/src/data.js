// Spot D „Ehrliche Stellenanzeige“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues.json → tools/mix.py).
// Muster: Text zeigen → Lesezeit → Bild-Ereignis → nächstes Ereignis (nie zwei Bewegungen gleichzeitig).
// Musik 100 BPM (Beat 0,6 s), Raster ab dem ersten Groove-Schlag (2,4 s = „Deine Aufgaben:“).
// Aufgaben auf Beats 0,5 / 4⅔ / 8⅔ / 12⅔, Streichungen ab Beat 17 im Viertelbeat-Abstand, Ring landet auf Beat 20 (14,4 s).
export const BPM = 100, BEAT = 60 / BPM, DROP0 = 2.4;
const b = k => +(DROP0 + k * BEAT).toFixed(3);
export const DURATION = 22.7, FPS = 30;
export const T = {
  // Hook: Anzeigen-Karte, „Gesucht: Filialleitung (m/w/d)“
  card: .1, hook: .15,
  // Aufgabenliste: Doppelpunkt-Zeile, dann eine Aufgabe nach der anderen (jede erst lesen lassen)
  label: b(0), rows: [b(.5), b(4.667), b(8.667), b(12.667)],
  // Streichungen: Zeile für Zeile rot durchgestrichen, Kästchen wird rotes Kreuz
  strike: [b(17), b(17.42), b(17.83), b(18.25)], strikeDur: .22,
  // Wendung: Karte abdunkeln, Ring fliegt ein (Riser) und landet im Logo-Feld der Anzeige
  dim: 13.55, ring: [13.65, b(20)], rowsOut: b(20),
  // Lösung: Satz, nach der Lesezeit nacheinander Kasse, Warenwirtschaft, Filial-App (Icons mit grünem Häkchen)
  sol: b(20), mods: [17.2, 17.45, 17.7], solOut: 18.2,
  // Endkarte (eigene Fassung in main.js: Kampagnenzeile + Webinar-Zeile + Button)
  end: 18.4
};
// Endkarten-Zeiten relativ zu T.end
export const E = { claim: .7, webinar: 1.25, cta: 1.45, url: 1.75 };
// Texte mit Zeitfenster (Lesezeit-Prüfung: 2,5 Wörter/s + 1 s). Schlüssel als Liste = gemeinsam gelesen.
export const TX = {
  hook: [T.hook, T.label, ['wanted', 'hook']],
  liste: [T.label, T.strike[0], ['label', 'row1', 'row2', 'row3', 'row4']],
  sol: [T.sol, T.solOut, ['sol']],
  claim: [T.end + E.claim, DURATION, ['claim']],
  webinar: [T.end + E.webinar, DURATION, ['webinar']]
};
// Reihenfolge der Liste: jede Zeile braucht ihre Wörter / 2,5 s, bevor die nächste kommt (Doppelpunkt-Zeile zählt zur ersten, +1 s vor der ersten Streichung)
export const SEQ = [
  [T.label, T.rows[1], ['label', 'row1']],
  [T.rows[1], T.rows[2], ['row2']],
  [T.rows[2], T.rows[3], ['row3']],
  [T.rows[3], T.strike[0] - 1, ['row4']]
];
