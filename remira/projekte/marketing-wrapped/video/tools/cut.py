# Song auf Videolänge schneiden, nur auf Downbeats.  python tools/cut.py <song> plan/beats.json "1-20,29-52" <bars_gesamt> <outro_s> cache/audio/mix.wav
# Bereiche = Takte des Originals (1-basiert, inklusive). Übergänge: 40 ms Crossfade genau auf der Eins.
# Am Ende: nach <bars_gesamt> Takten läuft der Song <outro_s> weiter und blendet dabei aus (cos-Kurve).
import sys, json, subprocess, numpy as np
src, bj, ranges, nbars, outro, out = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
SR = 48000; B = json.load(open(bj)); D = B['downbeats']; bar = 4 * B['beat']
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
def t_of(k): return D[k - 1] if k - 1 < len(D) else D[-1] + (k - len(D)) * bar   # Beginn von Takt k (1-basiert)
XF = int(.04 * SR); pieces = []
segs = [tuple(map(int, r.split('-'))) for r in ranges.split(',')]
for i, (a, b) in enumerate(segs):
    s0, s1 = int(t_of(a) * SR), int(t_of(b + 1) * SR)
    if i == len(segs) - 1: s1 = min(len(x), s1 + int((outro + 1) * SR))   # letzter Bereich: Ausklang mitnehmen
    pieces.append(x[max(0, s0 - XF // 2):s1 + XF // 2].copy())
y = pieces[0]
for p in pieces[1:]:   # Crossfade zentriert auf die Eins
    r = np.linspace(0, 1, XF)[:, None]; y = np.concatenate([y[:-XF], y[-XF:] * np.cos(r * np.pi / 2) + p[:XF] * np.sin(r * np.pi / 2), p[XF:]])
lead = XF // 2 if segs[0][0] > 1 or t_of(segs[0][0]) > .02 else 0
y = y[lead:]                                   # Video-t = 0 liegt auf der ersten Eins
L = int((nbars * bar + outro) * SR); y = y[:L]
if len(y) < L: y = np.concatenate([y, np.zeros((L - len(y), 2))])
f0 = int(nbars * bar * SR); n = L - f0; y[f0:] *= np.cos(np.linspace(0, np.pi / 2, n))[:, None] ** 1.5
y[:int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))[:, None]
kept = sum(b - a + 1 for a, b in segs)
print(f'{len(y) / SR:.2f} s, {kept} Takte aus dem Original ({ranges}), Video braucht {nbars} Takte + {outro} s Ausklang')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', out], input=y.astype(np.float64).tobytes(), check=True)
