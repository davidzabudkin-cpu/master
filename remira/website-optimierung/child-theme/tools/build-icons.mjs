// build-icons.mjs  Erzeugt templates/partials/remira-icons.html (SVG-Sprite) aus den Original-SVGs von
// @phosphor-icons/core 2.1.1 (MIT). Nichts wird nachgezeichnet, die Pfade werden 1:1 übernommen.
// Aufruf: node tools/build-icons.mjs [Pfad zu phosphor-core-2.1.1]
// Quelle besorgen (ohne Netz zu unpkg): npm pack @phosphor-icons/core@2.1.1 in einen leeren Ordner, entpacken, Ordner package/ angeben.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || path.join(os.homedir(), '.cache/phosphor-core-2.1.1');

// Gewicht light ist Standard (REMIRA, seit 23.11.2026); bold nur für kleine Plaketten.
const LIGHT = [
  'arrow-right', 'arrow-up-right', 'caret-down', 'list', 'x', 'check',
  'storefront', 'chart-line-up', 'cash-register', 'package', 'arrows-split', 'device-mobile',
  'credit-card', 'users-three', 'laptop', 'squares-four', 'tag', 'barcode', 'user',
  'shopping-cart', 'table', 'warning', 'warehouse', 'receipt', 'contactless-payment',
  'magnifying-glass', 'gift', 'megaphone', 'star', 'map-pin', 'buildings', 'truck', 'hand-tap',
];
const BOLD = ['check', 'x'];

const pkg = JSON.parse(fs.readFileSync(path.join(SRC, 'package.json'), 'utf8'));
if (pkg.version !== '2.1.1') throw new Error('Erwartet @phosphor-icons/core 2.1.1, gefunden ' + pkg.version);

const inner = (file) => {
  const svg = fs.readFileSync(file, 'utf8');
  const m = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  if (!m) throw new Error('Kein SVG: ' + file);
  return m[1].trim();
};
const symbols = [];
for (const n of LIGHT) symbols.push(`<symbol id="ri-${n}" viewBox="0 0 256 256">${inner(path.join(SRC, 'assets/light', `${n}-light.svg`))}</symbol>`);
for (const n of BOLD) symbols.push(`<symbol id="ri-${n}-bold" viewBox="0 0 256 256">${inner(path.join(SRC, 'assets/bold', `${n}-bold.svg`))}</symbol>`);

const out = `{# Phosphor Icons @phosphor-icons/core 2.1.1 (MIT, Copyright (c) 2023 Phosphor Icons), Lizenz: PHOSPHOR-LICENSE.txt.
   Erzeugt mit tools/build-icons.mjs aus den Original-SVGs. Nicht von Hand ändern. Einbindung einmal je Seite im Layout. #}
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false" fill="currentColor">
${symbols.join('\n')}
</svg>
`;
const target = path.join(ROOT, 'templates/partials/remira-icons.html');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, out);
console.log(`${symbols.length} Symbole -> ${path.relative(ROOT, target)}`);
