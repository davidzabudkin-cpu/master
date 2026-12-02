// cursor.js (eigener Code). Mauszeiger, der wie eine Hand wirkt: Bogen, Hover, Zögern, Klick mit Druck.
// Stationen: [{x, y, at, hesitate = 0.3, click = false}]; at = Ankunftszeit in Sekunden an der Station.
// Rückgabe je Zeit t: Position, hover (0..1), press (Skalierung 1 -> 0.94 -> 1), ripple (0..1 Welle nach dem Klick).
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const inOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

export function cursorState(t, st, { arc = 0.22, hover = 0.22, pressDur = 0.14, rippleDur = 0.45, jitter = 1.2 } = {}) {
  if (t <= st[0].at) return { x: st[0].x, y: st[0].y, hover: 0, press: 1, ripple: 0, hesitating: false };
  for (let i = 1; i < st.length; i++) {
    const a = st[i - 1], b = st[i];
    const leave = a.at + (a.hesitate ?? 0.3); // Zögern: der Zeiger bleibt stehen und zittert leicht
    if (t < b.at) {
      if (t < leave) {
        const j = (k) => (hash(Math.floor(t * 30) + k) - 0.5) * 2 * jitter;
        return { x: a.x + j(1), y: a.y + j(2), hover: 1, press: 1, ripple: 0, hesitating: true };
      }
      const p = clamp((t - leave) / (b.at - leave));
      const e = inOut(p), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const bow = Math.sin(Math.PI * e) * arc * len;           // seitlicher Versatz, nie gerade
      const x = a.x + dx * e - (dy / len) * bow, y = a.y + dy * e + (dx / len) * bow;
      return { x, y, hover: clamp((t - (b.at - hover)) / hover), press: 1, ripple: 0, hesitating: false };
    }
  }
  // nach der letzten Station: Klick auswerten
  const z = st[st.length - 1], dt = t - z.at - (z.hesitate ?? 0.3);
  let press = 1, ripple = 0;
  if (z.click && dt >= 0) {
    const p = clamp(dt / pressDur);
    press = 1 - 0.06 * Math.sin(Math.PI * p);                    // 1 -> 0.94 -> 1 in pressDur
    ripple = clamp(dt / rippleDur);
  }
  return { x: z.x, y: z.y, hover: 1, press, ripple, hesitating: dt < 0 };
}
// Regel: Jeder Klick braucht eine sichtbare Folge im Bild (Zustandswechsel, Karte, Zahl). Klick ohne Folge ist ein Fehler.
