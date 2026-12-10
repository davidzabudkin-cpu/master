# Baut EINE eigenständige HTML-Datei (Story + beide Videos, alles eingebettet) zum Verschicken per Teams/SharePoint.
# Öffnen per Doppelklick im Browser, ohne Konto und ohne Internet.  Aufruf im Ordner marketing-wrapped: python seite/datei-bauen.py
# Braucht: vorher bash seite/bauen.sh, dazu esbuild (ESBUILD=/pfad/zu/esbuild oder npx esbuild).
import base64, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
eb = os.environ.get('ESBUILD', 'npx esbuild')
js = subprocess.run(eb.split() + ['engine/main.js', '--bundle', '--format=esm', '--minify', '--target=es2022'], capture_output=True, text=True, check=True).stdout
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
font = 'data:font/woff2;base64,' + b64('assets/fonts/SourceSans3/SourceSans3-wght-latin.woff2')
logo = 'data:image/svg+xml;base64,' + b64('assets/brand/remira-logo-claim-white.svg')
# Bilder (Screenshots, Whitepaper-Cover, Heroes, Bildmarke) als data-URIs → globalThis.WRAPPED_IMGS
imgs = '{' + ','.join(f"'{n}':'data:image/{'png' if n.endswith('.png') else 'jpeg'};base64,{b64('assets/web/' + n)}'" for n in sorted(os.listdir('assets/web'))) + '}'
html = open('index.html', encoding='utf-8').read()
html = html.replace('url(assets/fonts/SourceSans3/SourceSans3-wght-latin.woff2)', f'url({font})')
html = html.replace('src="assets/brand/remira-logo-claim-white.svg"', f'src="{logo}"')
for f in ['9x16', '16x9']:
    html = html.replace(f'poster="videos/poster-{f}.jpg"', f'poster="data:image/jpeg;base64,{b64(f"videos/poster-{f}.jpg")}"')
    html = html.replace(f'src="videos/REMIRA-Marketing-Wrapped-2026-{f}.mp4"', f'data-v="v{f}"')
# „In neuem Tab öffnen“ gibt es in der Einzeldatei nicht (keine separaten Videodateien)
html = re.sub(r'\s*<a class="open"[^>]*>.*?</a>', '', html)
# Story-Code: statt Modul-Dateien das gebündelte Skript; Videos als Base64-Block → Blob-URL (spulen funktioniert)
boot = html[html.index('<script type="module">'):html.index('</script>', html.index('<script type="module">')) + 9]
# Einstellungen müssen VOR dem Story-Code gesetzt sein (Module laufen in Reihenfolge) → eigenes Skript davor
i0, i1 = boot.index('  const phone'), boot.index("globalThis.WRAPPED_ASSETS = 'assets/';") + len("globalThis.WRAPPED_ASSETS = 'assets/';")
pre = '<script>\n{\n' + boot[i0:i1].replace("globalThis.WRAPPED_ASSETS = 'assets/';", f"globalThis.WRAPPED_FONT = '{font}'; globalThis.WRAPPED_LOGO = '{logo}'; globalThis.WRAPPED_IMGS = {imgs};") + '\n}\n</script>'
boot2 = boot[:i0] + boot[i1:]
boot2 = boot2.replace("const D = await import('./engine/data.js');\n  await import('./engine/main.js');", "const D = await window.__engine;")
assert boot2.count('__engine') == 1
eng = js.replace('</script', '<\\/script')
engine = ('<script type="module">\nwindow.__engine = (async () => {\n' + eng +
          '\nreturn window.__timing;\n})();\n</script>')
html = html.replace(boot, '')
vids = ''.join(f'<script type="application/octet-stream" id="v{f}">{b64(f"videos/REMIRA-Marketing-Wrapped-2026-{f}.mp4")}</script>\n' for f in ['9x16', '16x9'])
vidjs = """<script>
for (const v of document.querySelectorAll('video[data-v]')) {
  const b = atob(document.getElementById(v.dataset.v).textContent), a = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  v.src = URL.createObjectURL(new Blob([a], { type: 'video/mp4' }));
}
</script>"""
html = html.replace('</body>', vids + vidjs + '\n' + pre + '\n' + engine + '\n' + boot2 + '\n</body>')
out = '../REMIRA-Marketing-Wrapped-2026-Team.html'
open(out, 'w', encoding='utf-8').write(html)
print(out, round(os.path.getsize(out) / 1e6, 1), 'MB')
