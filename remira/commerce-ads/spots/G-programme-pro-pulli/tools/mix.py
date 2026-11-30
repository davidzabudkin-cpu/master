#!/usr/bin/env python3
"""Ton Spot G „Wie viele Programme braucht ein Pulli?“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
120 BPM; Intro leise (FM-Glocken-Arpeggio Fis-Moll) → Groove ab dem ersten Fenster (Kick, Rimshot, Hats, Bass, FM-Plucks, Fis-Moll: Fism–D–A–E)
→ je Fenster ein leiser „Pop“ → Break mit Riser vor dem Ring → Einsatz auf der Landung in A-Dur (A–E–Fism–D) → Drums stoppen beim Logo, Akkord klingt aus.
Sounddesign leise: Fenster-Pop, Plaketten-Ticks, Einzieh-Whoosh mit fallenden Glocken, Glocke beim einen Fenster.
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


# ---------- Instrumente ----------
def kick(g=1.0):
    t = tt(.32); f = 50 + 120 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 10) * g + .2 * lp(rng.standard_normal(len(t)), 3500) * np.exp(-t * 140) * g
def rim(g=1.0):     # Rimshot, kein Clap
    t = tt(.12); n = bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 45); k = np.sin(2 * np.pi * 480 * t) * np.exp(-t * 60)
    return (n * .5 + k * .6) * g
def hat(g=1.0, open_=False):
    t = tt(.22 if open_ else .05); return hp(rng.standard_normal(len(t)), 8000) * np.exp(-t * (16 if open_ else 80)) * g
def fm(m, d=.5, g=1.0, ratio=3.5, index=2.2, decay=5.0):
    """FM-Glocke/Pluck: Träger + Modulator (Verhältnis 3,5 = glockig, 2 = Pluck), Index klingt schneller ab als der Ton."""
    t = tt(d + .25); f = mtof(m); I = index * np.exp(-t * decay * 1.6)
    v = np.sin(2 * np.pi * f * t + I * np.sin(2 * np.pi * f * ratio * t)) * np.exp(-t * decay)
    a = np.minimum(1, t / .002); v *= a; r = int(.05 * SR); v[-r:] *= np.linspace(1, 0, r)
    return v * g
def bass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t + .8 * np.sin(2 * np.pi * f * t)) 
    e = np.minimum(1, t / .004) * np.exp(-t * 3); r = int(.03 * SR); e[-r:] *= np.linspace(1, 0, r)
    return lp(v, 500) * e * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def pop(g=1.0):     # Fenster-Pop: kurzer fallender Sinus + Klick
    t = tt(.07); f = 1100 * np.exp(-t * 40) + 250; ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 45) + .3 * hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 400)) * g

# ---------- Harmonie ----------
FM_ = {'F#m': [42, 49, 54, 57, 61], 'D': [38, 50, 54, 57, 62], 'A': [45, 52, 57, 61, 64], 'E': [40, 52, 56, 59, 64]}
beat = lambda k: D0 + k * B
b_break = round((T['dim'] - D0) / B)      # Beat 19: Drums stoppen
b_land = round((T['ring'][1] - D0) / B)   # Beat 21: Ring landet
b_logo = round((T['end'] - D0) / B)       # Beat 27: Logo

# Intro (vor Beat 0): leises FM-Glocken-Arpeggio Fis-Moll in Achteln
k = -3
while beat(k) < D0 - 1e-6:
    for h, m in ((0, 73), (.5, 69)):
        place(music, beat(k) + h * B, fm(m + (k % 2) * 5 - 5, .4, .16, 3.5, 1.6, 6), pan=.25 if h else -.25)
    k += 1
# Groove Fis-Moll: Beat 0 bis Break (2 Beats je Akkord = 1 Akkord je Fenster)
prog_m = ['F#m', 'D', 'A', 'E']
for k in range(0, b_break):
    ch = FM_[prog_m[(k // 2) % 4]]
    place(drums, beat(k), kick(.9 if k % 2 == 0 else .7))
    if k % 2: place(drums, beat(k), rim(.3))
    for h in (.5,): place(drums, beat(k) + h * B, hat(.11), pan=.3)
    place(drums, beat(k), hat(.05), pan=-.2)
    place(music, beat(k) + B / 2, bass(ch[0] - 12 + 12, B * .45, .4)); place(music, beat(k), bass(ch[0], B * .4, .3))
    for j, h in enumerate((0, .5)):
        place(music, beat(k) + h * B, fm(ch[1 + (k * 2 + j) % 4] + 12, .25, .17, 2.0, 2.5, 9), pan=-.35 if j else .35)
# Break: Riser bis zur Landung, eine tiefe Glocke
place(sfx, beat(b_break), noise_sweep(beat(b_land) - beat(b_break), 300, 9000, .2))
place(music, beat(b_break), fm(54, beat(b_land) - beat(b_break), .2, 3.5, 1.5, 1.2))
# Landung: Impact, dann Groove A-Dur bis zum Logo
place(drums, beat(b_land), kick(1.2)); place(sfx, beat(b_land), noise_sweep(1.3, 9000, 2500, .2, rise=False))
place(music, beat(b_land), bass(33, 1.0, .5))
prog_M = ['A', 'E', 'F#m', 'D']
for k in range(b_land, b_logo):
    i = k - b_land; ch = FM_[prog_M[(i // 2) % 4]]
    if i: place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.32))
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.13 if h else .07), pan=.3)
    if i % 4 == 3: place(drums, beat(k) + .75 * B, hat(.09))
    place(music, beat(k), bass(ch[0], B * .45, .38)); place(music, beat(k) + B / 2, bass(ch[0] + 12, B * .35, .22))
    for j, h in enumerate((0, .25, .5, .75)):
        place(music, beat(k) + h * B, fm(ch[1 + (i * 4 + j) % 4] + 12, .22, .15, 2.0, 2.8, 9), pan=(-1) ** j * .35)
# Logo: Drums stoppen, Schlussakkord A-Dur (FM-Glocken) klingt aus
place(drums, beat(b_logo), kick(.8)); place(sfx, beat(b_logo), noise_sweep(1.0, 8000, 3000, .1, rise=False))
for j, m in enumerate([45, 57, 61, 64, 69]): place(music, beat(b_logo), fm(m, DUR - beat(b_logo) + .2, [.3, .18, .14, .12, .1][j], 3.5 if j else 1.0, 1.2, .55), pan=(-1) ** j * .2)
for j, m in enumerate([69, 73, 76, 81]): place(music, beat(b_logo) + j * B / 2, fm(m, .6, .12, 3.5, 1.8, 4), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise) ----------
for k, s in enumerate(T['win']): place(sfx, s, pop(.22), pan=(-.3, .3)[k % 2])                 # je Fenster ein Pop
for k in range(7): place(sfx, T['badges'] + k * .1, fm(88 - (k % 2) * 3, .08, .05, 1.4, 1.5, 30))   # Plaketten-Ticks
place(sfx, T['agit'], fm(66, .25, .06, 1.0, 3, 10)); place(sfx, T['agit'] + .12, fm(65, .3, .06, 1.0, 3, 10))
place(sfx, T['pull'][0], noise_sweep(T['pull'][1] - T['pull'][0], 6000, 400, .12))         # Einziehen
for k in range(6): place(sfx, T['pull'][0] + .3 + k * .07, fm(88 - k * 2, .08, .05, 3.5, 1.2, 25))
place(sfx, T['one'][0] + .1, fm(81, .6, .08, 3.5, 1.5, 4)); place(sfx, T['one'][0] + .18, fm(88, .5, .06, 3.5, 1.5, 4))
place(sfx, T['pulli'], pop(.12))

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
gain = np.ones(N); i0, i1 = int((D0 - .4) * SR), int(D0 * SR); gain[:i0] = db(3); gain[i0:i1] = np.linspace(db(3), 1, i1 - i0)
f0 = int((DUR - .8) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
