// build-ring3d.mjs  Bündelt src/ring3d.js mit three@0.170.0 (MIT) zu js/remira-ring3d.js (IIFE, global RemiraRing3D).
// Einmalig: npm install (package.json in diesem Ordner, feste Versionen). Aufruf: node tools/build-ring3d.mjs
// Optional NODE_MODULES=/pfad/zu/node_modules, wenn die Abhängigkeiten woanders liegen.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NM = process.env.NODE_MODULES || path.join(ROOT, 'node_modules');
const require = createRequire(path.join(NM, 'x.js'));
const esbuild = require('esbuild');
const threeVersion = JSON.parse(fs.readFileSync(path.join(NM, 'three/package.json'), 'utf8')).version;
if (threeVersion !== '0.170.0') throw new Error('Erwartet three 0.170.0, gefunden ' + threeVersion);

await esbuild.build({
  entryPoints: [path.join(ROOT, 'src/ring3d.js')],
  outfile: path.join(ROOT, 'js/remira-ring3d.js'),
  bundle: true, minify: true, format: 'iife', globalName: 'RemiraRing3D', target: ['es2020'],
  loader: { '.svg': 'text' }, nodePaths: [NM], legalComments: 'none',
  banner: { js: '/* REMIRA Ring 3D. Enthält three.js 0.170.0 (MIT License, Copyright 2010-2024 three.js authors, https://github.com/mrdoob/three.js/blob/r170/LICENSE). Quelle: src/ring3d.js. */' },
});
console.log('js/remira-ring3d.js gebaut (three ' + threeVersion + ')');
