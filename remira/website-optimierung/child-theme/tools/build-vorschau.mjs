// build-vorschau.mjs  Statische Vorschau der Startseite v2 aus den HubSpot-Modulen des Child-Themes.
// Liest die Modul-Reihenfolge aus templates/remira-start.html, setzt jedes Modul mit den Standardwerten aus fields.json
// zusammen (kleiner HubL-Interpreter für das, was die Module nutzen) und schreibt vorschau/start.html.
// Zusätzlich vorschau/zwei-instanzen.html (Prüfseite: jedes Modul zweimal).
// Aufruf: node tools/build-vorschau.mjs   Ansehen: im Ordner child-theme einen statischen Server starten,
// z. B. `python3 -m http.server 8080`, dann http://localhost:8080/vorschau/start.html (per Datei geht es auch, ohne 3D-Ring).
//
// Unterstütztes HubL (bewusst klein, nur für die Vorschau; HubSpot rendert selbst):
//   {{ ausdruck }}  {% set x = ausdruck %}  {% if %}{% elif %}{% else %}{% endif %}  {% for x in liste %}{% endfor %}  {# Kommentar #}
//   Ausdrücke: Pfade (module.a.b), 'Text', Zahlen, true/false, or, and, not, ==, !=, ~, get_asset_url('..'), Filter |format_number('de')
//   loop.index, loop.index0, name, is_in_editor (false)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'vorschau');

// ---------- HubL-Teilmenge ----------
function tokenize(src) {
  const parts = src.split(/({{[\s\S]*?}}|{%[\s\S]*?%}|{#[\s\S]*?#})/);
  const out = [];
  for (const p of parts) {
    if (!p) continue;
    if (p.startsWith('{#')) continue;
    if (p.startsWith('{{')) out.push({ t: 'out', v: p.slice(2, -2).trim() });
    else if (p.startsWith('{%')) out.push({ t: 'tag', v: p.slice(2, -2).trim() });
    else out.push({ t: 'text', v: p });
  }
  return out;
}
function parse(tokens) {
  let i = 0;
  function block(stops) {
    const nodes = [];
    while (i < tokens.length) {
      const tk = tokens[i];
      if (tk.t === 'tag') {
        const word = tk.v.split(/\s+/)[0];
        if (stops.includes(word)) return nodes;
        i++;
        if (word === 'if') {
          const branches = [{ cond: tk.v.slice(2).trim(), body: block(['elif', 'else', 'endif']) }];
          let elseBody = null;
          while (true) {
            const end = tokens[i++]; const w = end.v.split(/\s+/)[0];
            if (w === 'elif') branches.push({ cond: end.v.slice(4).trim(), body: block(['elif', 'else', 'endif']) });
            else if (w === 'else') elseBody = block(['endif']);
            else break;
          }
          nodes.push({ t: 'if', branches, elseBody });
        } else if (word === 'for') {
          const m = tk.v.match(/^for\s+(\w+)\s+in\s+(.+)$/); if (!m) throw new Error('for: ' + tk.v);
          const body = block(['endfor']); i++;
          nodes.push({ t: 'for', v: m[1], expr: m[2], body });
        } else if (word === 'set') {
          const m = tk.v.match(/^set\s+(\w+)\s*=\s*(.+)$/); if (!m) throw new Error('set: ' + tk.v);
          nodes.push({ t: 'set', v: m[1], expr: m[2] });
        } else throw new Error('Unbekanntes Tag in der Vorschau: ' + tk.v);
      } else { nodes.push(tk); i++; }
    }
    return nodes;
  }
  return block([]);
}
// Ausdrücke
function lex(s) {
  const re = /\s*(?:('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\d+(?:\.\d+)?)|(==|!=|[()|,~.\[\]])|([A-Za-z_][\w]*))/y;
  const out = []; let m;
  re.lastIndex = 0;
  while (re.lastIndex < s.length) {
    const start = re.lastIndex; m = re.exec(s);
    if (!m) { if (s.slice(start).trim() === '') break; throw new Error('Ausdruck: ' + s); }
    if (m[1]) out.push({ k: 'str', v: m[1].slice(1, -1) });
    else if (m[2]) out.push({ k: 'num', v: parseFloat(m[2]) });
    else if (m[3]) out.push({ k: 'op', v: m[3] });
    else if (m[4]) out.push({ k: 'id', v: m[4] });
  }
  return out;
}
function evalExpr(src, ctx) {
  const tk = lex(src); let i = 0;
  const peek = () => tk[i], eat = (v) => { if (tk[i] && tk[i].v === v) { i++; return true; } return false; };
  function pOr() { let a = pAnd(); while (peek() && peek().v === 'or') { i++; const b = pAnd(); a = truthy(a) ? a : b; } return a; }
  function pAnd() { let a = pNot(); while (peek() && peek().v === 'and') { i++; const b = pNot(); a = truthy(a) ? b : a; } return a; }
  function pNot() { if (peek() && peek().v === 'not') { i++; return !truthy(pNot()); } return pCmp(); }
  function pCmp() { let a = pCat(); if (eat('==')) return a == pCat(); if (eat('!=')) return a != pCat(); return a; }
  function pCat() { let a = pFilt(); while (eat('~')) a = String(a ?? '') + String(pFilt() ?? ''); return a; }
  function pFilt() {
    let a = pPrim();
    while (eat('|')) {
      const f = tk[i++].v; const args = [];
      if (eat('(')) { if (!eat(')')) { do { args.push(pOr()); } while (eat(',')); eat(')'); } }
      if (f === 'format_number') a = new Intl.NumberFormat('de-DE').format(Number(a));
      else throw new Error('Filter fehlt in der Vorschau: ' + f);
    }
    return a;
  }
  function pPrim() {
    const t = tk[i++]; if (!t) throw new Error('Ausdruck endet: ' + src);
    if (t.k === 'str' || t.k === 'num') return t.v;
    if (t.v === '(') { const v = pOr(); eat(')'); return v; }
    if (t.k === 'id') {
      if (t.v === 'true' || t.v === 'True') return true;
      if (t.v === 'false' || t.v === 'False') return false;
      if (eat('(')) { // Funktion
        const args = []; if (!eat(')')) { do { args.push(pOr()); } while (eat(',')); eat(')'); }
        if (t.v === 'get_asset_url') return assetUrl(args[0], ctx);
        throw new Error('Funktion fehlt in der Vorschau: ' + t.v);
      }
      let v = ctx[t.v];
      while (peek() && (peek().v === '.' || peek().v === '[')) {
        if (eat('.')) { const k = tk[i++].v; v = v == null ? undefined : v[k]; }
        else { eat('['); const k = pOr(); eat(']'); v = v == null ? undefined : v[k]; }
      }
      return v;
    }
    throw new Error('Ausdruck: ' + src);
  }
  const v = pOr();
  return v;
}
function truthy(v) { return !(v === undefined || v === null || v === false || v === '' || v === 0 || (Array.isArray(v) && v.length === 0)); }
const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function render(nodes, ctx) {
  let s = '';
  for (const n of nodes) {
    if (n.t === 'text') s += n.v;
    else if (n.t === 'out') { const v = evalExpr(n.v, ctx); s += v == null ? '' : (v && v.__raw ? v.v : esc(v)); }
    else if (n.t === 'set') ctx[n.v] = evalExpr(n.expr, ctx);
    else if (n.t === 'if') {
      let done = false;
      for (const b of n.branches) if (truthy(evalExpr(b.cond, ctx))) { s += render(b.body, ctx); done = true; break; }
      if (!done && n.elseBody) s += render(n.elseBody, ctx);
    } else if (n.t === 'for') {
      const list = evalExpr(n.expr, ctx) || [];
      list.forEach((item, idx) => {
        const c = Object.create(ctx); c[n.v] = item; c.loop = { index: idx + 1, index0: idx, first: idx === 0, last: idx === list.length - 1, length: list.length };
        s += render(n.body, c);
      });
    }
  }
  return s;
}
function assetUrl(rel, ctx) {
  const abs = path.resolve(ctx.__dir, rel);
  return { __raw: true, v: path.relative(OUT, abs).split(path.sep).join('/') };
}
// Standardwerte aus fields.json
function defaults(fields) {
  const o = {};
  for (const f of fields) o[f.name] = fieldDefault(f);
  return o;
}
function fieldDefault(f) {
  if (f.type === 'group') {
    const base = defaults(f.children || []);
    if (f.occurrence) {
      const arr = Array.isArray(f.default) ? f.default : Array.from({ length: f.occurrence.default || 0 }, () => ({}));
      return arr.map((it) => deepMerge(structuredClone(base), it));
    }
    return deepMerge(base, f.default || {});
  }
  if (f.type === 'link' && f.default) return deepMerge({ url: { href: '' }, open_in_new_tab: false }, f.default);
  return f.default === undefined ? '' : structuredClone(f.default);
}
function deepMerge(a, b) {
  for (const k of Object.keys(b || {})) {
    if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') a[k] = deepMerge(a[k], b[k]);
    else a[k] = b[k];
  }
  return a;
}
// Modul rendern
const cache = new Map();
function loadModule(modName) {
  if (cache.has(modName)) return cache.get(modName);
  const dir = path.join(ROOT, 'modules', modName + '.module');
  const fields = JSON.parse(fs.readFileSync(path.join(dir, 'fields.json'), 'utf8'));
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'));
  const ast = parse(tokenize(fs.readFileSync(path.join(dir, 'module.html'), 'utf8')));
  const m = { modName, dir, fields, meta, ast };
  cache.set(modName, m); return m;
}
function renderModule(modName, instance, overrides = {}) {
  const m = loadModule(modName);
  const module = deepMerge(defaults(m.fields), overrides);
  const ctx = { module, name: instance, is_in_editor: false, __dir: m.dir };
  return `<!-- Modul ${modName} (${m.meta.label}) -->\n<div class="hs_cos_wrapper hs_cos_wrapper_widget" data-hs-module="${modName}">${render(m.ast, ctx)}</div>\n`;
}

// ---------- Seiten ----------
const tpl = fs.readFileSync(path.join(ROOT, 'templates/remira-start.html'), 'utf8');
const startOrder = [...tpl.matchAll(/dnd_module\s+path="\.\.\/modules\/([\w-]+)\.module"/g)].map((m) => m[1]);
const icons = fs.readFileSync(path.join(ROOT, 'templates/partials/remira-icons.html'), 'utf8').replace(/{#[\s\S]*?#}\s*/g, '');

function page({ file, title, items }) {
  const used = new Set(['remira-header', 'remira-footer', ...items.map((x) => x[0])]);
  let n = 0;
  const body = items.map(([mod, ov]) => renderModule(mod, 'module_' + (++n), ov)).join('');
  const css = [...used].map((m) => `<link rel="stylesheet" href="../modules/${m}.module/module.css">`).join('\n');
  const js = [...used].map((m) => `<script src="../modules/${m}.module/module.js" defer></script>`).join('\n');
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<meta name="description" content="Konzeptentwurf der Startseite remira.com (Relaunch), intern, nicht veröffentlicht. Zusammengesetzt aus den HubSpot-Modulen des Child-Themes.">
<meta name="theme-color" content="#000000">
<link rel="icon" href="data:,">
<link rel="preload" href="../fonts/SourceSans3-wght-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/remira-base.css">
${css}
<style>
/* Nur Vorschau: Hinweisband, gehört nicht ins Theme */
:root { --remira-offset: 32px; }
body.remira-page { padding-top: 32px; }
.remira-konzept { position: fixed; top: 0; left: 0; right: 0; height: 32px; overflow: hidden; z-index: 60; display: block; padding: 0 16px; line-height: 32px; white-space: nowrap;
  background: #fcda34; color: #000; font: 700 1rem/1.3 "Source Sans 3", Arial, sans-serif; text-align: center; }
@media (max-width: 599px) { .remira-konzept-x { display: none; } }
</style>
</head>
<body class="remira-page">
<div class="remira-konzept" role="note">Konzeptentwurf, intern<span class="remira-konzept-x">. Nicht veröffentlichen. Platzhalter in [eckigen Klammern].</span></div>
<a class="remira-skip" href="#main">Zum Inhalt</a>
${icons}
${renderModule('remira-header', 'module_header')}
<main id="main">
${body}</main>
${renderModule('remira-footer', 'module_footer')}
<script src="../js/remira-base.js" defer></script>
${js}
</body>
</html>
`;
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  console.log(`${file}: ${items.length} Module (${items.map((x) => x[0]).join(', ')})`);
}

page({ file: 'start.html', title: 'REMIRA Startseite v2 (Konzeptentwurf, intern)', items: startOrder.map((m) => [m, {}]) });
page({
  file: 'zwei-instanzen.html', title: 'REMIRA Module, je zweimal (Prüfseite, intern)',
  items: startOrder.flatMap((m) => [[m, {}], [m, m === 'remira-hero-ring' ? { ebene: 'h2' } : {}]]),
});
