// Automatische Bildprüfung: node tools/check.mjs 9x16|16x9 [schritt_s]
// Prüft in jedem Zeitschritt: (1) Text über Text, (2) Text über Grafik (Raster, Balken, Podest, Icons, Logo; außer Text ganz in der Grafik),
// (3) alles innerhalb der Safe Area (5 %). Sichtbar = Deckkraft > 0,5.
import { createRequire } from 'node:module'; import { readFile } from 'node:fs/promises'; import path from 'node:path';
const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT_DIR || process.cwd(), 'x.js'))('playwright');
const fmt = process.argv[2] || '9x16', step = Number(process.argv[3] || 1 / 15);
const b = await chromium.launch(), p = await b.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('http://projekt.local/**', async r => { const f = path.resolve('.' + decodeURIComponent(new URL(r.request().url()).pathname)); const ty = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' }[path.extname(f)] || 'application/octet-stream'; try { r.fulfill({ status: 200, contentType: ty, body: await readFile(f) }); } catch { r.fulfill({ status: 404, body: '' }); } });
await p.goto(`http://projekt.local/src/index.html?variant=${fmt}&scale=0.25`);
await p.waitForFunction(() => window.__ready, null, { timeout: 30000 });
const { DURATION, W, H, SAFE } = await p.evaluate(async () => { const d = await import('./data.js'); return { DURATION: d.DURATION, W: d.W, H: d.H, SAFE: d.SAFE }; });
const issues = new Map(); const add = (k, t) => { if (!issues.has(k)) issues.set(k, []); issues.get(k).push(+t.toFixed(2)); };
const ov = (a, c, pad = 2) => a.x0 < c.x1 - pad && c.x0 < a.x1 - pad && a.y0 < c.y1 - pad && c.y0 < a.y1 - pad;
const inside = (a, c) => a.x0 >= c.x0 - 1 && a.x1 <= c.x1 + 1 && a.y0 >= c.y0 - 1 && a.y1 <= c.y1 + 1;
const seen = new Map();
for (let t = 0; t < DURATION; t += step) {
  const all = await p.evaluate(t => { window.renderFrame(t); return window.__boxes; }, t), bx = all.filter(x => x.a > .5);
  for (const x of all.filter(x => x.a > .3)) if (x.kind === 'text') { const k = x.scene + '|' + x.full; const v = seen.get(k) || [t, t]; v[1] = t; seen.set(k, v); }
  const tx = bx.filter(x => x.kind === 'text'), gr = bx.filter(x => ['grid', 'bar', 'block', 'icon', 'logo'].includes(x.kind));
  for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) if (ov(tx[i], tx[j])) add(`Text über Text: „${tx[i].s}“ / „${tx[j].s}“`, t);
  for (const a of tx) for (const c of gr) if (ov(a, c) && !inside(a, c)) add(`Text über Grafik (${c.kind} ${c.s}): „${a.s}“`, t);
  for (const a of bx) if (a.x0 < SAFE.x || a.y0 < SAFE.y || a.x1 > W - SAFE.x || a.y1 > H - SAFE.y) add(`außerhalb Safe Area (${a.kind}): „${a.s}“ [${[a.x0, a.y0, a.x1, a.y1].map(Math.round)}]`, t);
}
await b.close();
// Lesezeit: sichtbare Dauer je Text vs. Hausregel (2,5 Wörter/s + 1 s) und Mindestregel (3 Wörter/s + 0,8 s); reine Zahlen ausgenommen
const lese = [];
for (const [k, [a, z]] of seen) { const s = k.split('|')[1]; if (/^[>~\d.,+\s]+$/.test(s)) continue; const n = s.split(/\s+/).length, d = z - a + step, haus = n / 2.5 + 1, min = n / 3 + .8;
  if (d < haus) lese.push(`${d < min ? '!!' : ' ~'} ${d.toFixed(1)} s sichtbar, Hausregel ${haus.toFixed(1)} s: „${s}“`); }
if (lese.length) console.log(`${fmt}: Lesezeit knapp (!! = auch unter 3 W/s + 0,8 s):\n  ` + lese.join('\n  '));
if (errs.length) console.log('Fehler im Browser:', errs);
if (!issues.size) console.log(`${fmt}: keine Überlappung, nichts außerhalb der Safe Area (Schritt ${step.toFixed(3)} s, ${DURATION} s)`);
for (const [k, ts] of issues) console.log(`${fmt}: ${k}  @ ${ts[0]}–${ts[ts.length - 1]} s (${ts.length}×)`);
process.exit(issues.size ? 1 : 0);
