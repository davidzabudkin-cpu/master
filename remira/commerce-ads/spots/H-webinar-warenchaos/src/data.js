// Spot H „Webinar · Vom Warenchaos zur Klarheit“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues*.json → tools/mix.py).
// Zwei Zeittabellen: Langfassung (15,3 s) und Kurzfassung (6,0 s, Bumper) über ?cut=6 (Renderer: --cut 6, Node: VIDEO_CUT=6).
// Musik 105 BPM: Beat-Raster ab dem ersten Kick DROP0. Kartons landen beim Sortieren auf Achteln (Kurzfassung: Sechzehnteln).
const q = globalThis.location ? new URLSearchParams(globalThis.location.search) : null;
export const CUT = Number(q?.get('cut') || globalThis.process?.env?.VIDEO_CUT || 0) === 6 ? 6 : 0;
export const BPM = 105, BEAT = 60 / BPM, FPS = 30, N_BOX = 6;
const B = BEAT;

function full() {
  const D0 = 4 * B, E = B / 2;                                   // erster Kick 2,29 s
  const sort = Array.from({ length: N_BOX }, (_, k) => [D0 + (k + 1) * E - .26, D0 + (k + 1) * E]);   // letzte Landung 4,0 s
  const end = D0 + 15 * B;                                       // 10,86 s: Ring fährt ins Logo
  return {
    DROP0: D0, DURATION: 15.3,
    T: {
      fall: [.05, .1, .42],               // Kartons fallen: Start, Abstand, Dauer
      hook: 1.0, hookOut: 4.0,            // „Warenchaos?“
      sort,                                // Kartons sortieren sich einzeln ins Raster
      ring: [4.0, D0 + 4 * B],            // Ring fliegt ein (Riser), landet auf Beat 4 (4,57 s)
      lit: D0 + 4 * B,                     // Raster wird blau
      title: 4.6,                          // Webinar-Titel
      card: 5.7, meta: 6.0, sub: 6.55,    // Infokarte: Termin, dann Unterzeile
      sceneOut: end - .45, end
    }
  };
}
function cut6() {
  const D0 = 2 * B, S16 = B / 4;
  const sort = Array.from({ length: N_BOX }, (_, k) => [D0 + (k + 1) * S16 - .13, D0 + (k + 1) * S16]);  // letzte Landung 2,0 s
  const end = D0 + 6 * S16;                                     // 2,0 s: Ring fliegt direkt ins Logo
  return {
    DROP0: D0, DURATION: 6.0,
    T: { fall: [.05, .07, .35], hook: .3, hookOut: 2.1, sort, ring: [end, end + .7], lit: null, title: null, card: null, meta: null, sub: null, sceneOut: end, end }
  };
}
const TL = CUT === 6 ? cut6() : full();
export const { DROP0, DURATION, T } = TL;
// Texte mit Zeitfenster (Lesezeit-Prüfung: 2,5 Wörter/s + 1 s). Schlüssel = Feld in texte.js
export const TX = CUT === 6 ? {
  hook: [T.hook, T.hookOut, 'hook'],
  claim: [T.end + .9, DURATION, 'cutClaim']
} : {
  hook: [T.hook, T.hookOut, 'hook'],
  title: [T.title, T.sceneOut, 'title'],
  meta: [T.meta, T.sceneOut, 'meta'],
  sub: [T.sub, T.sceneOut, 'sub'],
  claim: [T.end + .9, DURATION, 'claim']
};
