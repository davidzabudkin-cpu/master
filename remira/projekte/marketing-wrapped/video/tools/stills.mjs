// Standbilder + Prüf-Boxen: node tools/stills.mjs <ordner> <format> t1 t2 …  (t in s; "scenes" = je Szene kurz vor dem Wechsel)
import { createRequire } from 'node:module'; import { mkdir, writeFile } from 'node:fs/promises'; import path from 'node:path';
const require = createRequire(path.join(process.env.PLAYWRIGHT_DIR || process.cwd(), 'x.js'));
const { chromium } = require('playwright');
const [out, fmt, ...ts] = process.argv.slice(2); await mkdir(out, { recursive: true });
const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const { readFile } = await import('node:fs/promises');
await p.route('http://projekt.local/**', async r => { const f = path.resolve('.' + decodeURIComponent(new URL(r.request().url()).pathname)); const ty = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' }[path.extname(f)] || 'application/octet-stream'; try { r.fulfill({ status: 200, contentType: ty, body: await readFile(f) }); } catch { r.fulfill({ status: 404, body: '' }); } });
await p.goto('http://projekt.local/src/index.html?variant=' + fmt);
await p.waitForFunction(() => window.__ready || false, null, { timeout: 30000 }).catch(() => { console.error(errs); process.exit(1); });
let times = ts.map(Number);
if (ts[0] === 'scenes') { const sc = await p.evaluate(() => window.__scenes); const BEAT = Number(ts[1] || .5); times = sc.map(s => +(s.t1 - BEAT * 1.05).toFixed(2)); }
const res = {};
for (const t of times) {
  await p.evaluate(t => window.renderFrame(t), t);
  const d = await p.evaluate(() => window.grab('image/png'));
  const f = path.join(out, `${fmt}-${String(t.toFixed(2)).padStart(6, '0')}.png`); await writeFile(f, Buffer.from(d.split(',')[1], 'base64'));
  res[t] = await p.evaluate(() => ({ scene: window.__scene, boxes: window.__boxes }));
}
await writeFile(path.join(out, `${fmt}-boxes.json`), JSON.stringify(res));
if (errs.length) console.error(errs.join('\n')); await b.close(); console.log('ok', times.join(' '));
