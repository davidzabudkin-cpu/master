// Spot H „Webinar · Vom Warenchaos zur Klarheit“: eine Quelle für alle Zeitpunkte (Bild in main.js, Ton über tools/dump_cues.mjs → plan/cues*.json → tools/mix.py).
// Zwei Zeittabellen: Langfassung (15,3 s) und Kurzfassung (6,0 s, Bumper) über ?cut=6 (Renderer: --cut 6, Node: VIDEO_CUT=6).
// Musik 105 BPM: Beat-Raster ab dem ersten Kick DROP0. Kartons landen beim Sortieren auf Achteln (Kurzfassung: Sechzehnteln).
import { LANG } from './lang.js';
const q = globalThis.location ? new URLSearchParams(globalThis.location.search) : null;
export const CUT = Number(q?.get('cut') || globalThis.process?.env?.VIDEO_CUT || 0) === 6 ? 6 : 0;
export const BPM = 105, BEAT = 60 / BPM, FPS = 30, N_BOX = 6;
const B = BEAT;

function full() {
  const D0 = 4 * B, E = B / 2;                                   // erster Kick 2,29 s
  const sort = Array.from({ length: N_BOX }, (_, k) => [D0 + (k + 1) * E - .26, D0 + (k + 1) * E]);   // letzte Landung 4,0 s
  // v2: Titel + Termin + Unterzeile stehen zusammen (Wörter gesamt / 2,5 + 1) s. Länge je Sprache in ganzen Beats:
  // DE 15 Wörter → 7,0 s → Logo auf Beat 18 (12,57 s), 17,0 s; EN 19 Wörter → 8,6 s → Beat 20 (13,71 s), 18,1 s
  const end = D0 + (LANG === 'en' ? 20 : 18) * B;
  return {
    DROP0: D0, DURATION: Math.ceil((end + .9 + 3.4) * 10) / 10,   // Endkarte: Kampagnenzeile 6 Wörter = 3,4 s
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
  card: [T.title, T.sceneOut, ['title', 'meta', 'sub']],     // Infokarte gesamt (streng)
  claim: [T.end + .9, DURATION, 'claim']
};
