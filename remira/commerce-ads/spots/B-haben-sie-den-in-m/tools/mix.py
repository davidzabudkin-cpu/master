#!/usr/bin/env python3
"""Ton Spot B „Haben Sie den noch in M?“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
112 BPM; Leitinstrument Marimba (Plucks), Rimshot statt Snare, Stoppuhr-Ticks als Teil des Rhythmus.
Intro leise (Ticks auf jedem Beat + Marimba-Arpeggio H-Moll) → Groove ab dem Kick (Kick, Rimshot, Ticks als 16tel-Hat, Bass, H-Moll–G–D–A)
→ Break mit Riser vor dem Ring → Einsatz auf der Landung in D-Dur (D–A–Hm–G) → Drums stoppen beim Logo, D-Dur klingt aus.
Sounddesign leise: Fenster-Plopps, Türglocke, drei schnelle Timer-Ticks, Antwort-Ding, Tipp, Bestätigung.
Zeiten aus plan/cues.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / 'plan/cues.json').read_text()); T = Q['T']
DUR = Q['duration']; B = Q['beat']; D0 = Q['drop0']; N = int((DUR + .5) * SR); rng = np.random.default_rng(11)
music, drums, sfx = (np.zeros((2, N)) for _ in range(3))
lp = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, btype='lowpass', output='sos'), x)
hp = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, btype='highpass', output='sos'), x)
bp = lambda x, lo, hi, o=2: sosfilt(butter(o, [lo, hi], fs=SR, btype='bandpass', output='sos'), x)
db = lambda d: 10 ** (d / 20); mtof = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR


def place(bus, t, sig, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if sig.ndim == 1: sig = np.vstack([sig * np.sqrt((1 - pan) / 2) * 1.414, sig * np.sqrt((1 + pan) / 2) * 1.414])
    j = min(N, i + sig.shape[1])
    if j > i >= 0: bus[:, i:j] += sig[:, :j - i] * gain


def adsr(n, a=.005, d=.2, s=0.0, r=.05):
    e = np.zeros(n); na, nd, nr = int(a * SR), int(d * SR), int(r * SR); na = max(1, min(na, n)); e[:na] = np.linspace(0, 1, na)
    k = min(n, na + nd); e[na:k] = np.linspace(1, s, k - na); e[k:] = s
    if nr: e[-nr:] *= np.linspace(1, 0, min(nr, n))
    return e


# ---------- Instrumente ----------
def kick(g=1.0):
    t = tt(.32); f = 50 + 100 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 10) * g + .2 * lp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 140) * g
def rim(g=1.0):     # Rimshot: kurzer Holz-Ton + Klick, kein Clap
    t = tt(.09); tone = np.sin(2 * np.pi * 1750 * t) * np.exp(-t * 70) + .6 * np.sin(2 * np.pi * 520 * t) * np.exp(-t * 55)
    return (tone + .5 * bp(rng.standard_normal(len(t)), 2000, 8000) * np.exp(-t * 160)) * g
def tick(g=1.0, f=3400):   # Stoppuhr-Tick (mechanisch, sehr kurz)
    t = tt(.03); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 260) + .7 * hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 400)) * g
def marimba(m, g=1.0, d=.6):
    t = tt(d); f = mtof(m)
    v = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 28) + .08 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)
    return v * adsr(len(t), .002, d, 0, .04) * g
def bass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t)
    return lp(v, 380) * adsr(len(t), .004, d * .6, .5, .04) * g
def keys(ms, d, g=1.0):   # weicher E-Piano-Akkord nur für Break und Schluss
    t = tt(d); v = np.zeros(len(t))
    for m in ms: f = mtof(m); v += (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.0)
    return lp(v / len(ms), 3200) * adsr(len(t), .01, d, 0.0, .6) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def tone(f, d, g=1.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * adsr(len(t), .003, d * .5, .4, .03) * g
def bell(f, d=1.0, g=1.0):   # Türglocke: zwei inharmonische Partials
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3)) * np.exp(-t * 3.5) * g

# ---------- Harmonie (H-Moll → D-Dur) ----------
BM = {'Bm': [47, 54, 59, 62], 'G': [43, 55, 59, 62], 'D': [50, 54, 57, 62], 'A': [45, 52, 57, 61]}
DM = {'D': [50, 57, 62, 66], 'A': [45, 57, 61, 64], 'Bm': [47, 54, 59, 62], 'G': [43, 55, 59, 62]}
beat = lambda k: D0 + k * B
b_break = round((T['dim'] - D0) / B)      # Drums stoppen
b_land = round((T['ring'][1] - D0) / B)   # Ring landet (Beat 8)
b_logo = round((T['end'] - D0) / B)       # Logo (Beat 19)

# Intro: Stoppuhr-Ticks auf jedem Beat ab ihrem Erscheinen, leises Marimba-Arpeggio H-Moll
k = -7
while beat(k) < D0:
    if beat(k) >= T['sw'] - .01: place(drums, beat(k), tick(.22), pan=.35)
    m = BM['Bm'][[1, 2, 3, 2][k % 4]] + 12
    place(music, beat(k), marimba(m, .2), pan=-.2 if k % 2 else .2); place(music, beat(k) + B / 2, marimba(m + 12 if k % 4 == 3 else m, .1), pan=.15)
    k += 1
# Groove H-Moll: Kick, Rimshot 2/4, Ticks als 16tel-Hat (im Zeitraffer dichter), Bass, Marimba-Achtel
prog_bm = ['Bm', 'Bm', 'G', 'G', 'D', 'D', 'A', 'A']
for k in range(0, b_break):
    ch = BM[prog_bm[k % 8]]
    place(drums, beat(k), kick(.9))
    if k % 2: place(drums, beat(k), rim(.3), pan=-.15)
    racing = T['race'][0] <= beat(k) < T['race'][1]
    for s in range(4 if racing else 2):
        place(drums, beat(k) + s * B / (4 if racing else 2), tick(.12 if s % 2 else .17, 3400 if s % 2 else 3000), pan=.35)
    place(music, beat(k), bass(ch[0] - 12, B * .45, .4)); place(music, beat(k) + .75 * B, bass(ch[0] - 12, B * .2, .25))
    for j, h in enumerate((0, .5)): place(music, beat(k) + h * B, marimba(ch[1 + (k * 2 + j) % 3] + 12, .2), pan=-.3 if j else .3)
# Break: Riser bis zur Landung, ein gehaltener Hm-Akkord
place(sfx, beat(b_break), noise_sweep(beat(b_land) - beat(b_break), 300, 9000, .22))
place(music, beat(b_break), keys([47, 54, 59, 62], beat(b_land) - beat(b_break) + .2, .2))
# Landung: Impact, dann Groove D-Dur bis zum Logo
place(drums, beat(b_land), kick(1.2)); place(sfx, beat(b_land), noise_sweep(1.3, 9000, 2500, .2, rise=False)); place(music, beat(b_land), tone(mtof(38), 1.1, .35))
prog_d = ['D', 'D', 'A', 'A', 'Bm', 'Bm', 'G', 'G']
for k in range(b_land, b_logo):
    i = k - b_land; ch = DM[prog_d[i % 8]]
    if i: place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.32), pan=-.15)
    if i % 4 == 3: place(drums, beat(k) + .75 * B, rim(.18), pan=.2)
    for s in range(2): place(drums, beat(k) + s * B / 2, tick(.12 if s else .16), pan=.35)
    place(music, beat(k), bass(ch[0] - 12, B * .45, .42)); place(music, beat(k) + B / 2, bass(ch[0], B * .3, .22))
    for j, h in enumerate((0, .5)): place(music, beat(k) + h * B, marimba(ch[(i * 2 + j) % 4] + 12 + (12 if (i % 4 == 3 and j) else 0), .26), pan=-.35 if j else .35)
# Logo: Drums stoppen, D-Dur klingt aus, Marimba-Lauf nach oben
place(drums, beat(b_logo), kick(.8)); place(sfx, beat(b_logo), noise_sweep(1.0, 8000, 3000, .1, rise=False))
place(music, beat(b_logo), keys([38, 50, 57, 62, 66], DUR - beat(b_logo) + .3, .42))
for j, m in enumerate([74, 78, 81, 86]): place(music, beat(b_logo) + j * B / 2, marimba(m, .18, 1.0), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise, ein Sound pro Ereignis) ----------
place(sfx, T['bubble'], tone(880, .07, .08)); place(sfx, T['wh'], tone(520, .06, .07))
for t0 in T['win']: place(sfx, t0, tone(1180, .05, .1)); place(sfx, t0 + .03, tone(780, .06, .07))   # Fenster-Plopp
place(sfx, T['door'] - .25, bell(1320, 1.0, .12)); place(sfx, T['door'] - .1, bell(1050, 1.0, .1))      # Türglocke: Kunde geht
place(sfx, T['ask2'], tone(880, .07, .08))
for j in range(3): place(sfx, T['timer'][0] + (j + 1) * (T['timer'][1] - T['timer'][0]) / 3 - .01, tick(.3, 3600))
place(sfx, T['answer'], tone(1568, .08, .12)); place(sfx, T['answer'] + .08, tone(2093, .14, .1))      # Antwort-Ding
place(sfx, T['tap'], hp(rng.standard_normal(int(.02 * SR)), 2000) * .12)
place(sfx, T['reserved'], tone(1760, .07, .1)); place(sfx, T['reserved'] + .07, tone(2349, .14, .08))  # Bestätigung

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
# Intro (vor dem ersten Kick) leiser als der Groove, weich übergeben
gain = np.ones(N); i0, i1 = int((D0 - .5) * SR), int(D0 * SR); gain[:i0] = db(-6); gain[i0:i1] = np.linspace(db(-6), 1, i1 - i0)
f0 = int((DUR - .8) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
