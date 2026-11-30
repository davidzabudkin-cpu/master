// node tools/dump_cues.mjs → plan/cues.json (bzw. VIDEO_CUT=6 → plan/cues-6.json) + Lesezeit-Prüfung (2,5 Wörter/s + 1 s). Sprache: VIDEO_LANG=en
// Fenster „card“ (v2): Titel + Termin + Unterzeile zusammen, ab dem Titel bis zum Ausblenden. Langfassung: DE → plan/cues.json, EN → plan/cues-en.json
import { writeFileSync } from 'node:fs';
import { T, TX, DURATION, BPM, BEAT, DROP0, CUT } from '../src/data.js';
import { S } from '../src/texte.js';
import { LANG } from '../src/lang.js';
writeFileSync(CUT ? `plan/cues-${CUT}.json` : LANG === 'en' ? 'plan/cues-en.json' : 'plan/cues.json', JSON.stringify({ cut: CUT, duration: DURATION, bpm: BPM, beat: BEAT, drop0: DROP0, T }, null, 1));
const words = v => (Array.isArray(v) ? v.join(' ') : v).replace(/\*/g, '').replace(/·/g, ' ').split(/\s+/).filter(Boolean).length;
let ok = true;
console.log(`Fassung ${CUT ? CUT + ' s' : 'lang'} (${DURATION} s)`);
for (const [k, [t0, t1, key]] of Object.entries(TX)) {
  const n = [].concat(key).reduce((a, k) => a + words(S[k]), 0), need = n / 2.5 + 1, have = t1 - t0, pass = have >= need - 1e-6; ok &&= pass;
  console.log(`${pass ? 'ok ' : 'ZU KURZ'} ${k.padEnd(6)} ${n} Wörter: ${have.toFixed(2)} s sichtbar, nötig ${need.toFixed(2)} s`);
}
console.log(ok ? 'Lesezeit: alles ok' : 'Lesezeit: nicht ok'); process.exit(ok ? 0 : 1);
