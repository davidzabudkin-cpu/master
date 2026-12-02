// ring3d.js  REMIRA-Bildmarke als flaches 3D-Objekt (Three.js 0.170.0, MIT), nur Desktop.
// Form und Farben kommen 1:1 aus images/remira-bildmarke.svg (abgeleitet aus der Original-Logo-SVG): die Pfade werden
// extrudiert, die Original-Verläufe liegen als Textur auf der Vorderseite. Nichts ist nachgezeichnet.
// Gebündelt mit tools/build-ring3d.mjs zu js/remira-ring3d.js (IIFE, global RemiraRing3D). Wird nur von remira-hero-ring/module.js geladen.
//
// Verhalten: ruhend deckungsgleich mit dem Standbild (Übergabe ohne Sprung). Maus über dem Hero neigt den Ring um höchstens 8 Grad
// (Lerp 0,08) und fächert die sechs Segmente leicht in die Tiefe auf. Kein Dauerlauf: gerendert wird nur, solange sich etwas bewegt.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, ExtrudeGeometry, PointLight,
  CanvasTexture, SRGBColorSpace, DirectionalLight, HemisphereLight, Vector2, NoToneMapping,
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import MARK_SVG from '../images/remira-bildmarke.svg';

const W = 318.54, H = 291.87;          // viewBox der Bildmarke
const UNIT = 1 / 100;                   // SVG-Einheit -> Welt
const DEPTH = 14;                       // Extrusion in SVG-Einheiten (4 % der Breite: flach, kein Spielzeug)
const BEVEL = 0;                        // ohne Fase: klare Kanten wie im Logo
const FOV = 30, MARGIN = 1.24;          // Canvas ist 24 % größer als das Standbild (CSS: inset -12 %)
// Seitenfarben je Verlauf (mittlere Stufe aus dem Logo-SVG)
const SIDE = {
  Unbenannter_Verlauf_9: 0x0f7a88, Unbenannter_Verlauf_8: 0xd8343d, Unbenannter_Verlauf_6: 0x4bb332,
  Unbenannter_Verlauf_7: 0xf08a10, Unbenannter_Verlauf_30: 0xf2c51f, Unbenannter_Verlauf_18: 0x0c6ec0,
};
// Tiefenstaffel der Segmente: Reihenfolge wie im SVG (spätere Pfade liegen oben). REST trennt die Deckel minimal
// (gegen Z-Flackern), FAN ist das Auffächern bei Maus über dem Hero (Welt-Einheiten bei voller Wirkung).
const REST = 0.004;
const FAN = [-0.17, -0.1, -0.03, 0.03, 0.1, 0.17];

// Vorderseite: UV = Position im viewBox, damit die Original-Verläufe exakt an ihrer Stelle liegen
const UVGEN = {
  generateTopUV(geometry, v, a, b, c) {
    const uv = (i) => new Vector2(v[i * 3] / W, 1 - v[i * 3 + 1] / H);
    return [uv(a), uv(b), uv(c)];
  },
  generateSideWallUV() { return [new Vector2(), new Vector2(), new Vector2(), new Vector2()]; },
};

function markTexture(maxAniso) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([MARK_SVG], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const cw = 2048, ch = Math.round(2048 * H / W);
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
      URL.revokeObjectURL(url);
      const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace; tex.anisotropy = maxAniso;
      resolve(tex);
    };
    img.onerror = (e) => { URL.revokeObjectURL(url); reject(e); };
    img.src = url;
  });
}

async function mount(host, area) {
  if (host.__ring3d) return; host.__ring3d = true;
  const img = host.querySelector('img');
  // Erst übernehmen, wenn das Standbild seine Einrast-Animation beendet hat (sonst Sprung)
  if (img && img.getAnimations) { try { await Promise.all(img.getAnimations().map((a) => a.finished)); } catch (e) { /* egal */ } }

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (e) { canvas.remove(); return; }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NoToneMapping;
  const scene = new Scene();
  scene.add(new HemisphereLight(0xffffff, 0x223344, 1.1));   // weiches Umgebungslicht für die Seitenflächen
  const key = new DirectionalLight(0xffffff, 0.6); key.position.set(-2.5, 3.5, 6); scene.add(key);
  // Glanzlicht folgt der Maus (wie der Glanz auf den Produktkarten): ruhend oben links, außerhalb der Mitte
  const glint = new PointLight(0xffffff, 0, 0, 2); glint.position.set(-1.2, 1.1, 1.6); scene.add(glint);

  const tex = await markTexture(renderer.capabilities.getMaxAnisotropy());
  const ids = [...MARK_SVG.matchAll(/<path fill="url\(#([^)]+)\)"/g)].map((m) => m[1]);
  const data = new SVGLoader().parse(MARK_SVG.replace(/fill="url\(#[^)]+\)"/g, 'fill="#000"'));
  const mark = new Group();
  mark.scale.set(UNIT, -UNIT, UNIT);           // SVG-y zeigt nach unten
  mark.position.set(-W / 2 * UNIT, H / 2 * UNIT, 0);
  const pivot = new Group(); pivot.add(mark); scene.add(pivot);

  const petals = [];
  data.paths.forEach((p, i) => {
    const id = ids[i];
    const geo = new ExtrudeGeometry(SVGLoader.createShapes(p), {
      depth: DEPTH, bevelEnabled: false,
      curveSegments: 48, UVGenerator: UVGEN,
    });
    geo.translate(0, 0, -DEPTH / 2);
    // Vorder- und Rückseite tragen die Textur; der Deckel bei +z zeigt zur Kamera
    // Vorderseite: Farbe kommt ausschließlich aus der Original-Textur (emissiv), das Licht legt nur einen weichen Glanz darüber.
    const front = new MeshStandardMaterial({
      color: 0x000000, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.96, roughness: 0.28, metalness: 0.0,
    });
    const side = new MeshStandardMaterial({ color: SIDE[id] || 0x41b6e6, roughness: 0.55, metalness: 0.0 });
    const m = new Mesh(geo, [front, side]);
    m.position.z = REST * i / UNIT;
    mark.add(m); petals.push(m);
  });

  const camera = new PerspectiveCamera(FOV, W / H, 0.1, 100);
  // Abstand so, dass die Vorderseite ruhend exakt die Standbild-Box füllt (Canvas = Box x 1,24)
  const visH = H * UNIT * MARGIN;
  const frontZ = (DEPTH / 2 + BEVEL) * UNIT;
  camera.position.set(0, 0, visH / 2 / Math.tan((FOV * Math.PI) / 360) + frontZ);

  let width = 0;
  function size() {
    const r = canvas.getBoundingClientRect();
    if (Math.abs(r.width - width) < 1) return false;
    width = r.width;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    return true;
  }
  size();

  // Zustand: Zielwerte und aktuelle Werte, Lerp 0,08
  const MAX = 0.14;                               // 8 Grad
  let tx = 0, ty = 0, tf = 0, rx = 0, ry = 0, fan = 0, raf = 0, visible = true;
  function frame() {
    raf = 0;
    if (!visible || document.hidden) return;
    rx += (tx - rx) * 0.08; ry += (ty - ry) * 0.08; fan += (tf - fan) * 0.08;
    pivot.rotation.x = rx; pivot.rotation.y = ry;
    glint.intensity = 2.4 * fan; glint.position.set(ry / MAX * 1.3, -rx / MAX * 1.1, 1.6);
    petals.forEach((m, i) => { m.position.z = (REST * i + FAN[i] * fan) / UNIT; });
    renderer.render(scene, camera);
    const moving = Math.abs(tx - rx) + Math.abs(ty - ry) + Math.abs(tf - fan) > 1e-4;
    if (moving) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  area.addEventListener('pointermove', (e) => {
    if (!fine.matches) return;
    const r = host.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - (r.left + r.width / 2)) / (r.width * 1.6))));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - (r.top + r.height / 2)) / (r.height * 1.6))));
    ty = nx * MAX; tx = ny * MAX; tf = 1; kick();
  }, { passive: true });
  area.addEventListener('pointerleave', () => { tx = 0; ty = 0; tf = 0; kick(); });
  window.addEventListener('resize', () => { if (size()) kick(); });
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) kick(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', () => { if (mq.matches) { host.classList.remove('is-3d'); canvas.remove(); visible = false; } });

  renderer.render(scene, camera);
  requestAnimationFrame(() => host.classList.add('is-3d'));
}

export { mount };
