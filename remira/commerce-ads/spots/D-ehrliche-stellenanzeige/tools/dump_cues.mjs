// node tools/dump_cues.mjs → plan/cues.json (Zeitpunkte für den Ton) + Lesezeit-Prüfung (2,5 Wörter/s + 1 s). Sprache: VIDEO_LANG=en
// Zählt nur Wörter mit Buchstaben oder Ziffern (ein „·“ ist kein Wort). SEQ: Abstand zwischen Listenzeilen ≥ Wörter / 2,5 s.
import { writeFileSync } from 'node:fs';
import { T, TX, SEQ, E, DURATION, BPM, BEAT, DROP0 } from '../src/data.js';
import { S } from '../src/texte.js';
writeFileSync('plan/cues.json', JSON.stringify({ duration: DURATION, bpm: BPM, beat: BEAT, drop0: DROP0, T, E }, null, 1));
const words = keys => keys.reduce((n, k) => n + S[k].replace(/\*/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length, 0);
let ok = true;
const check = (label, t0, t1, keys, extra) => {
  const w = words(keys), need = w / 2.5 + extra, have = t1 - t0, pass = have >= need - 1e-6; ok &&= pass;
  console.log(`${pass ? 'ok ' : 'ZU KURZ'} ${label.padEnd(9)} ${String(w).padStart(2)} Wörter: ${have.toFixed(2)} s, nötig ${need.toFixed(2)} s`);
};
for (const [k, [t0, t1, keys]] of Object.entries(TX)) check(k, t0, t1, keys, 1);
SEQ.forEach(([t0, t1, keys], i) => check('folge' + (i + 1), t0, t1, keys, 0));
console.log(ok ? `Lesezeit ${process.env.VIDEO_LANG || 'de'}: alles ok` : 'Lesezeit: nicht ok'); process.exit(ok ? 0 : 1);
