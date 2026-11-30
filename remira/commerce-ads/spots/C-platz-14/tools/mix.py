#!/usr/bin/env python3
"""Ton Spot C „Platz 14“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
128 BPM; Leitinstrument: kurze Synth-Stabs (Sägezahn, gefiltert), Synth-Bass auf den Offbeats.
Intro leise (gefilterte Stabs A-Moll + leise Hats) → Groove ab dem Problem-Satz (Kick, Rimshot, Hats, Offbeat-Bass, A-Moll)
→ Drums stoppen, Riser vor dem Ring → Einsatz auf der Landung in C-Dur → Drums stoppen beim Logo, C-Dur-Stab klingt aus.
Sounddesign leise: Aufbau-Tick, Ping „Sie“, je Abgang ein Fall-Ton, Terminal-Blip, Tipp-Piep, Bezahlt-Ding, je Auflöse-Stufe ein Tick.
Zeiten aus plan/cues.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / 'plan/cues.json').read_text()); T = Q['T']
DUR = Q['duration']; B = Q['beat']; D0 = Q['drop0']; N = int((DUR + .5) * SR); rng = np.random.default_rng(14)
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
    t = tt(.32); f = 50 + 120 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 10) * g + .22 * lp(rng.standard_normal(len(t)), 3500) * np.exp(-t * 140) * g
def rim(g=1.0):   # Rimshot, kein Clap
    t = tt(.12); n = bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 45); tone_ = np.sin(2 * np.pi * 480 * t) * np.exp(-t * 60)
    return (n * .5 + tone_ * .6) * g
def hat(g=1.0, open_=False):
    t = tt(.22 if open_ else .05); return hp(rng.standard_normal(len(t)), 8000) * np.exp(-t * (16 if open_ else 80)) * g
def saw(f, t, det=.006):
    return sum(2 * ((f * k * t) % 1) - 1 for k in (1 - det, 1, 1 + det)) / 3
def stab(ms, d=.16, g=1.0, cut=2600, rel=.06):
    """kurzer Akkord-Stab: Sägezahn, Filterhüllkurve, schnell weg"""
    t = tt(d + rel + .05); v = sum(saw(mtof(m), t) for m in ms) / len(ms)
    env = adsr(len(t), .003, d, 0.0, rel)
    # Filter in zwei Hälften: hell beim Anschlag, dunkler danach
    a = lp(v, cut, 2); b_ = lp(v, cut * .35, 2); mixf = np.exp(-t * 18)
    return (a * mixf + b_ * (1 - mixf)) * env * g
def sbass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = saw(f, t, .003) * .7 + np.sin(2 * np.pi * f * t) * .6
    e = np.exp(-t * 25); return (lp(v, 1200) * e + lp(v, 380) * (1 - e)) * adsr(len(t), .003, d * .7, .5, .03) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def tone(f, d, g=1.0, wave='sine'):
    t = tt(d); v = np.sin(2 * np.pi * f * t) if wave == 'sine' else np.tanh(3 * np.sin(2 * np.pi * f * t)) * .6
    return v * adsr(len(t), .003, d * .5, .4, .03) * g
def fall(f0, f1, d, g=1.0):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * adsr(len(t), .004, d * .6, .3, .05) * g

# ---------- Harmonie ----------
AM = {'Am': [57, 60, 64], 'F': [57, 60, 65], 'G': [55, 59, 62], 'Em': [55, 59, 64]}
CM = {'C': [60, 64, 67], 'G': [59, 62, 67], 'Am': [60, 64, 69], 'F': [60, 65, 69]}
ROOT_ = {'Am': 45, 'F': 41, 'G': 43, 'Em': 40, 'C': 48}
beat = lambda k: D0 + k * B   # Beat k im Raster (k=0: erster Kick 3,28 s)
b_break = round((T['dim'] - D0) / B)        # Beat 6: Drums stoppen
b_land = round((T['ring'][1] - D0) / B)     # Beat 7: Ring landet
b_logo = round((T['end'] - D0) / B)         # Beat 18: Logo

# Intro (vor Beat 0): leise, dunkel gefilterte Stabs A-Moll auf den Offbeats, leise Hats
for k in range(-7, 0):
    place(music, beat(k) + B / 2, stab(AM["Am"], .12, .3, 1500), pan=.2 if k % 2 else -.2)
    place(drums, beat(k) + B / 2, hat(.07 if k >= -3 else .04))
# Groove A-Moll: Beat 0 bis Break
prog_am = ['Am', 'Am', 'F', 'F', 'G', 'G', 'Em', 'Em']
for k in range(0, b_break):
    c = prog_am[k % 8]; ch = AM[c]
    place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.3))
    for h in (.5, .75): place(drums, beat(k) + h * B, hat(.12 if h == .5 else .06), pan=.3)
    place(music, beat(k) + B / 2, sbass(ROOT_[c], B * .42, .42))                      # Bass auf dem Offbeat
    if k % 2 == 0: place(music, beat(k) + .75 * B, stab(ch, .09, .2, 2200), pan=-.25)  # kurzer Stab auf der 16tel vor dem Beat
    else: place(music, beat(k) + .5 * B, stab([m + 12 for m in ch], .07, .12, 3000), pan=.25)
# Break: Drums aus, Riser bis zur Landung, gedämpfter Stab
place(sfx, beat(b_break - 1), noise_sweep(beat(b_land) - beat(b_break - 1), 300, 9000, .24))
place(music, beat(b_break), stab(AM['Em'], .2, .14, 900, .2))
# Landung: Impact, dann Groove C-Dur bis zum Logo
place(drums, beat(b_land), kick(1.25)); place(sfx, beat(b_land), noise_sweep(1.3, 9000, 2500, .2, rise=False))
place(music, beat(b_land), tone(mtof(36), 1.0, .32))
prog_c = ['C', 'C', 'G', 'G', 'Am', 'Am', 'F', 'F']
for k in range(b_land, b_logo):
    i = k - b_land; c = prog_c[i % 8]; ch = CM[c]
    if i: place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.32))
    for h in (.5, .75): place(drums, beat(k) + h * B, hat(.14 if h == .5 else .07), pan=.3)
    if i % 4 == 3: place(drums, beat(k) + .5 * B, hat(.08, True))
    place(music, beat(k) + B / 2, sbass(ROOT_[c], B * .42, .44)); place(music, beat(k) + .75 * B, sbass(ROOT_[c] + 12, B * .18, .18))
    place(music, beat(k), stab(ch, .08, .22, 3400), pan=-.3)
    if i % 2: place(music, beat(k) + .5 * B, stab([m + 12 for m in ch], .07, .14, 4200), pan=.3)
# Logo: Drums stoppen, C-Dur-Stab klingt aus (länger ausklingender Stab, keine Fläche)
place(drums, beat(b_logo), kick(.8)); place(sfx, beat(b_logo), noise_sweep(1.0, 8000, 3000, .1, rise=False))
place(music, beat(b_logo), stab([48, 55, 60, 64, 67], .5, .4, 2400, 1.6))
for j, m in enumerate([72, 76, 79, 84]): place(music, beat(b_logo) + j * B / 2, stab([m], .06, .12, 5000, .3), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise, ein Sound pro Ereignis) ----------
place(sfx, T['reg'], tone(700, .06, .07))
place(sfx, T['queue'][0], noise_sweep(T['queue'][1] - T['queue'][0], 800, 3000, .08))
place(sfx, T['you'], tone(1320, .08, .09)); place(sfx, T['you'] + .08, tone(1760, .12, .07))
for j, tl in enumerate(T['leave']):
    place(sfx, tl + .15, tone(110, .12, .16))                                  # Ware abgelegt (dumpf)
    place(sfx, tl + .2, fall(700 - j * 60, 330 - j * 30, .28, .1))              # weg
place(sfx, T['phone'], noise_sweep(.35, 1200, 5000, .1))
place(sfx, T['term'], tone(1046, .05, .08)); place(sfx, T['term'] + .06, tone(1568, .07, .07))
place(sfx, T['tap'] + .25, tone(2093, .05, .1)); place(sfx, T['tap'] + .32, tone(2093, .05, .1))   # Tipp-Piep (neutral)
place(sfx, T['tap'] + .3, tone(1318, .1, .08)); place(sfx, T['tap'] + .4, tone(1975, .16, .08))   # bezahlt
for j, ts in enumerate(T['diss']): place(sfx, ts + .4, tone([1046, 1318, 1568][j], .06, .07))

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
GI = 11   # Intro-Anhebung in dB, gemessen auf ≈ −21 LUFS eingestellt
# Intro (vor dem ersten Kick) leiser als der Groove (≈ −21 LUFS), weich übergeben
gain = np.ones(N); i0, i1 = int((D0 - .6) * SR), int(D0 * SR); gain[:i0] = db(GI); gain[i0:i1] = np.linspace(db(GI), 1, i1 - i0)
f0 = int((DUR - .8) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5   # Ausklang am Ende
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
