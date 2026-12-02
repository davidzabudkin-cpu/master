// ring3d.js  Signature-Ring in Three.js mit Handy-Fallback.
// Lizenz three: MIT. Feste Version per npm: "three": "0.170.0" (beim Einbau mit `npm view three@0.170.0 version` bestätigen).
// Einbindung im HubSpot-Modul: Datei als Modul-Asset bündeln (esbuild/vite) oder per <script type="module"> aus dem Theme-Ordner.
// HTML:  <div class="remira-ring" data-ring><picture>…Standbild…</picture><canvas hidden></canvas></div>

const COLORS = [0x41b6e6, 0x28abba, 0x61bd47, 0xfcda34, 0xff9524, 0xf53d47]; // Ringfarben laut Branding

function canRun() {
  const mq = (q) => window.matchMedia && window.matchMedia(q).matches;
  if (mq('(prefers-reduced-motion: reduce)')) return false;
  if (window.innerWidth < 768) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return false; } catch (e) { return false; }
  return true;
}

export async function mountRing(host) {
  if (!canRun()) return;                                   // Fallback: Standbild bleibt stehen
  const THREE = await import('three');                     // erst jetzt laden (lazy)
  const canvas = host.querySelector('canvas'); canvas.hidden = false;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50); camera.position.z = 9;
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 6); scene.add(key);

  const ring = new THREE.Group();
  const seg = (Math.PI * 2) / COLORS.length, gap = 0.06;
  COLORS.forEach((c, i) => {                               // Platzhalter-Geometrie: 6 Bogensegmente
    const g = new THREE.TorusGeometry(2, 0.34, 24, 48, seg - gap);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.05 }));
    m.rotation.z = i * seg; ring.add(m);
  });
  scene.add(ring);

  let w = 0, tx = 0, ty = 0, visible = false, raf = 0;
  const size = () => {
    const r = host.getBoundingClientRect(); if (Math.abs(r.width - w) < 1) return; w = r.width;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  };
  size(); window.addEventListener('resize', size);
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.28; ty = ((e.clientY - r.top) / r.height - 0.5) * 0.28; // ±8° (0,14 rad)
  });
  const t0 = performance.now();
  const frame = (now) => {
    raf = 0; if (!visible || document.hidden) return;
    const t = (now - t0) / 1000;
    const intro = Math.min(t / 1.2, 1), e = 1 - Math.pow(1 - intro, 4);  // einmalige Einrastbewegung
    ring.rotation.z = (1 - e) * (Math.PI / 3);
    ring.rotation.y += (tx - ring.rotation.y) * 0.08; ring.rotation.x += (ty - ring.rotation.x) * 0.08;
    renderer.render(scene, camera); host.classList.add('is-3d'); raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame); });
}

document.querySelectorAll('[data-ring]').forEach((el) => {
  (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(() => mountRing(el));
});
