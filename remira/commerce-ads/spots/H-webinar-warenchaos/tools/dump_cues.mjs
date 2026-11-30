// node tools/dump_cues.mjs → plan/cues.json (bzw. VIDEO_CUT=6 → plan/cues-6.json) + Lesezeit-Prüfung (2,5 Wörter/s + 1 s). Sprache: VIDEO_LANG=en
// Zusätzlich „Karte gesamt“: alle Wörter ab dem Titel bis zur Endkarte zusammen (strenger als je Fenster, nur Hinweis).
import { writeFileSync } from 'node:fs';
import { T, TX, DURATION, BPM, BEAT, DROP0, CUT } from '../src/data.js';
import { S } from '../src/texte.js';
writeFileSync(CUT ? `plan/cues-${CUT}.json` : 'plan/cues.json', JSON.stringify({ cut: CUT, duration: DURATION, bpm: BPM, beat: BEAT, drop0: DROP0, T }, null, 1));
const words = v => (Array.isArray(v) ? v.join(' ') : v).replace(/\*/g, '').replace(/·/g, ' ').split(/\s+/).filter(Boolean).length;
let ok = true;
console.log(`Fassung ${CUT ? CUT + ' s' : 'lang'} (${DURATION} s)`);
for (const [k, [t0, t1, key]] of Object.entries(TX)) {
  const n = words(S[key]), need = n / 2.5 + 1, have = t1 - t0, pass = have >= need - 1e-6; ok &&= pass;
  console.log(`${pass ? 'ok ' : 'ZU KURZ'} ${k.padEnd(6)} ${n} Wörter: ${have.toFixed(2)} s sichtbar, nötig ${need.toFixed(2)} s`);
}
if (!CUT) {
  const n = words(S.title) + words(S.meta) + words(S.sub), need = n / 2.5 + 1, have = T.sceneOut - T.title;
  console.log(`Hinweis Karte gesamt: ${n} Wörter in ${have.toFixed(2)} s (streng nötig ${need.toFixed(2)} s) ${have >= need ? 'ok' : '→ etwas knapp'}`);
}
console.log(ok ? 'Lesezeit: alles ok' : 'Lesezeit: nicht ok'); process.exit(ok ? 0 : 1);
