# Song messen: BPM, Beat-Raster, Downbeats, Energie je Takt.  python tools/beats.py <song> <plan/beats.json>
# Nur numpy/scipy + ffmpeg. Onset-Hüllkurve (spektraler Fluss) → Autokorrelation (Tempo) → Phase (Beat-Raster)
# → Downbeat = Taktposition mit der meisten Bass-Energie → RMS je Takt (Intro/Strophe/Refrain).
import sys, json, subprocess, numpy as np
from scipy.signal import stft, find_peaks
src, out = sys.argv[1], sys.argv[2]
SR = 22050
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).astype(np.float64); dur = len(x) / SR
HOP = 256; f, t, Z = stft(x, SR, nperseg=1024, noverlap=1024 - HOP, boundary=None); M = np.log1p(100 * np.abs(Z))
flux = np.maximum(0, np.diff(M, axis=1)).sum(0); flux = np.r_[0, flux]; fr = SR / HOP
env = flux - np.convolve(flux, np.ones(int(fr)) / int(fr), 'same'); env = np.maximum(env, 0); env /= env.max() + 1e-9
bass = np.r_[0, np.maximum(0, np.diff(M[(f > 30) & (f < 150)], axis=1)).sum(0)]
# Tempo: Autokorrelation, 80–180 BPM, mit leichter Gewichtung um 120
ac = np.correlate(env, env, 'full')[len(env) - 1:]
lags = np.arange(len(ac)); bpm_of = 60 * fr / np.maximum(lags, 1)
ok = (bpm_of >= 80) & (bpm_of <= 180); w = np.exp(-.5 * (np.log2(bpm_of / 120) / .9) ** 2)
lag0 = lags[ok][np.argmax((ac * w)[ok])]
# Feintempo: Beat-Raster-Summe über ±2 % optimieren
def grid_score(per, ph):
    idx = (ph + per * np.arange(int((len(env) - ph) / per))).astype(int); return env[idx].sum()
best = None
for per in np.linspace(lag0 * .98, lag0 * 1.02, 81):
    for ph in np.linspace(0, per, 48, endpoint=False):
        s = grid_score(per, ph)
        if best is None or s > best[0]: best = (s, per, ph)
_, per, ph = best; bpm = 60 * fr / per
beats = (ph + per * np.arange(int((len(env) - ph) / per))) / fr
# Downbeat: welche der 4 Positionen hat die meiste Bass-Energie
bi = (beats * fr).astype(int); bsum = [bass[bi[k::4]].sum() for k in range(4)]; d0 = int(np.argmax(bsum))
downs = beats[d0::4]
rms = []
for a, b in zip(downs, list(downs[1:]) + [dur]):
    seg = x[int(a * SR):int(b * SR)]; rms.append(round(float(20 * np.log10(np.sqrt((seg ** 2).mean()) + 1e-9)), 1))
res = {'song': src, 'duration': round(dur, 3), 'bpm': round(float(bpm), 3), 'beat': round(float(60 / bpm), 5),
       'first_beat': round(float(beats[0]), 4), 'downbeat_index': d0, 'downbeats': [round(float(v), 4) for v in downs], 'bar_rms_db': rms,
       'downbeat_bass_share': [round(float(v / sum(bsum)), 3) for v in bsum]}
json.dump(res, open(out, 'w'), indent=1)
print(f"{src}: {dur:.1f} s, {bpm:.2f} BPM, Takt {240 / bpm:.3f} s, erste Eins {downs[0]:.3f} s, {len(downs)} Takte")
print('Bass-Anteil je Taktposition:', res['downbeat_bass_share'])
print('Energie je Takt (dB):'); [print(f'  T{i + 1:3d} {downs[i]:7.2f} s {v:6.1f} ' + '#' * max(0, int((v + 40) * 1.5))) for i, v in enumerate(rms)]
