#!/usr/bin/env python3
"""Ton Spot D „Ehrliche Stellenanzeige“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
100 BPM, F-Dur, Leitinstrument: Klavier-Stabs (kurz, staccato, leicht verschmitzt mit Vorschlagsnoten).
Intro leise (Klavier-Motiv allein, Pizzicato-Bass) → gebrochener Beat ab „Deine Aufgaben:“ (Kick versetzt, Rimshot, Hats, Bass, Stabs)
→ Streichungen: vier Marker-Striche → Break mit Riser → Einsatz auf der Ring-Landung (volle Stabs, F–C–Dm–B♭)
→ drei Plings für Kasse, Warenwirtschaft, Filial-App → Drums stoppen beim Logo, F-Dur-Akkord klingt aus.
Zeiten aus plan/cues.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / 'plan/cues.json').read_text()); T = Q['T']; E = Q['E']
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


def env(n, a=.003, rel=.04):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na); nr = min(n, int(rel * SR)); e[-nr:] *= np.linspace(1, 0, nr); return e


# ---------- Instrumente ----------
def piano(m, d=.18, g=1.0, bright=5000):
    """Klavier-Ton: Obertöne mit eigener Abklingzeit, leicht verstimmt, Hammer-Anschlag; d = gehaltene Dauer (staccato kurz)."""
    t = tt(d + .25); f = mtof(m); v = np.zeros(len(t))
    for h in range(1, 9):
        fh = f * h * (1 + .0004 * h * h); v += np.sin(2 * np.pi * fh * t) / h ** 1.1 * np.exp(-t * (1.6 + h * 1.3))
    v += .15 * hp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 180)            # Anschlag
    damp = np.ones(len(t)); k = int(d * SR); damp[k:] = np.exp(-(t[k:] - d) * 28)   # Dämpfer nach d
    return lp(v * damp, bright) * env(len(t)) * g
def stab(ms, d=.16, g=1.0, bright=5000):
    return sum(piano(m, d, 1.0, bright) for m in ms) / np.sqrt(len(ms)) * g
def kick(g=1.0):
    t = tt(.32); f = 50 + 120 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 10) * g + .2 * lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 130) * g
def rim(g=1.0):     # Rimshot (holzig), kein Clap
    t = tt(.12); return (bp(rng.standard_normal(len(t)), 1500, 5000) * np.exp(-t * 55) * .6 + np.sin(2 * np.pi * 820 * t) * np.exp(-t * 70) * .6) * g
def snare(g=1.0):
    t = tt(.2); return (bp(rng.standard_normal(len(t)), 1000, 7000) * np.exp(-t * 24) * .7 + np.sin(2 * np.pi * 200 * t) * np.exp(-t * 35) * .4) * g
def hat(g=1.0, open_=False):
    t = tt(.22 if open_ else .05); return hp(rng.standard_normal(len(t)), 8000) * np.exp(-t * (15 if open_ else 80)) * g
def bass(m, d, g=1.0):   # runder Synth-Bass, kurz gezupft
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8)
    return lp(v, 600) * np.exp(-t * 3.5) * env(len(t), .004, .03) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    e = (t / d) ** 2 if rise else np.exp(-t * 6); return out * e * g
def tone(f, d, g=1.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 18) * env(len(t)) * g
def marker(d, g=1.0):    # Filzstift-Strich: gefiltertes Rauschen mit leichtem Quietschen
    t = tt(d); n = bp(rng.standard_normal(len(t)), 2500, 7000) * (np.sin(np.pi * t / d) ** .5)
    return (n + .15 * np.sin(2 * np.pi * (2400 + 600 * t / d) * t) * np.sin(np.pi * t / d)) * g

# ---------- Harmonie F-Dur ----------
CH = {'F': [53, 57, 60, 65], 'C': [52, 55, 60, 64], 'Dm': [50, 57, 62, 65], 'Bb': [50, 53, 58, 62], 'Gm': [50, 55, 58, 62], 'C7': [52, 58, 60, 64]}
ROOTS = {'F': 41, 'C': 36, 'Dm': 38, 'Bb': 34, 'Gm': 31, 'C7': 36}
beat = lambda k: D0 + k * B
b_dim = round((T['dim'] - D0) / B)          # Beat 19: Drums stoppen (Break)
b_land = round((T['ring'][1] - D0) / B)     # Beat 20: Ring landet
b_end = (T['end'] - D0) / B                 # Logo (Beat 26⅓)

# Intro (vor Beat 0): verschmitztes Klavier-Motiv allein, leise; Vorschlagsnote (Grace) + Staccato
motif = [(-4, 72, .14), (-3.5, 69, .12), (-3, 72, .12), (-2.25, 71, .05), (-2, 72, .14), (-1, 77, .2)]
for k, m, d in motif: place(music, beat(k), piano(m, d, .34, 4200), pan=.15)
for k in (-4, -2): place(music, beat(k), bass(41, B * .5, .25))
place(music, beat(-.5), piano(64, .1, .2), pan=-.2)
# Groove (Problem): gebrochener Beat, F–Gm–C7–F, Stabs auf den Offbeats
prog_a = ['F', 'F', 'Gm', 'Gm', 'C7', 'C7', 'F', 'F']
for k in range(0, b_dim):
    bar, pos = divmod(k, 4); ch = prog_a[(k // 2) % 8]
    # Kick: 1, „und“ von 2 (versetzt), 3¾ → gebrochen
    if pos == 0: place(drums, beat(k), kick(.9))
    if pos == 1: place(drums, beat(k) + .5 * B, kick(.65))
    if pos == 2 and bar % 2: place(drums, beat(k) + .75 * B, kick(.55))
    if pos in (1, 3): place(drums, beat(k), rim(.35) if bar % 2 == 0 else snare(.28))
    if pos == 3: place(drums, beat(k) + .75 * B, rim(.12))   # Ghost
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.1 if h else .06), pan=.3)
    if pos == 2: place(drums, beat(k) + .25 * B, hat(.05), pan=.3)
    place(music, beat(k), bass(ROOTS[ch], B * .4, .38));
    if pos == 3: place(music, beat(k) + .5 * B, bass(ROOTS[ch] + 7, B * .3, .25))
    # Stabs: „und“ von 1 und 3, kurzer Doppelschlag am Taktende
    if pos in (0, 2): place(music, beat(k) + .5 * B, stab(CH[ch], .12, .32), pan=-.15)
    if pos == 3 and bar % 2: place(music, beat(k) + .5 * B, stab([m + 12 for m in CH[ch][1:]], .07, .2), pan=.25); place(music, beat(k) + .75 * B, stab([m + 12 for m in CH[ch][1:]], .07, .18), pan=.25)
# Break: ein fragender Stab (C7), Riser bis zur Landung
place(music, beat(b_dim), stab(CH['C7'], .3, .3))
place(sfx, beat(b_dim) - .05, noise_sweep(beat(b_land) - beat(b_dim) + .05, 300, 9000, .24))
# Landung: Impact, dann volle Stabs F–C–Dm–B♭ bis zum Logo
place(drums, beat(b_land), kick(1.2)); place(sfx, beat(b_land), noise_sweep(1.3, 9000, 2500, .2, rise=False))
place(music, beat(b_land), stab([41, 53, 57, 60, 65, 69], .5, .45))
prog_b = ['F', 'F', 'C', 'C', 'Dm', 'Dm', 'Bb', 'Bb']
k = b_land
while beat(k) < T['end'] - .01:
    i = k - b_land; pos = i % 4; ch = prog_b[(i // 2) % 8]
    if i:
        if pos == 0: place(drums, beat(k), kick(.95))
        if pos == 1: place(drums, beat(k) + .5 * B, kick(.65))
    if pos == 2 and (i // 4) % 2: place(drums, beat(k) + .75 * B, kick(.55))
    if pos in (1, 3): place(drums, beat(k), snare(.32))
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.12 if h else .07), pan=.3)
    place(music, beat(k), bass(ROOTS[ch], B * .45, .4))
    if i: place(music, beat(k) + .5 * B, stab([m + 12 for m in CH[ch]], .1, .3), pan=-.2 if pos % 2 else .2)
    if pos == 3: place(music, beat(k) + .75 * B, piano(CH[ch][-1] + 12, .08, .2), pan=.3)
    k += 1
# Logo: Drums stoppen, F-Dur klingt aus, kleines Motiv-Zitat
place(drums, T['end'], kick(.8)); place(sfx, T['end'], noise_sweep(1.0, 8000, 3000, .1, rise=False))
place(music, T['end'], stab([29, 41, 53, 57, 60, 65, 69], DUR - T['end'] + .1, .5, 4000))
for j, m in enumerate([72, 77, 81]): place(music, T['end'] + .6 + j * B / 2, piano(m, .14, .2, 5000), pan=(-1) ** j * .25)

# ---------- Sounddesign (leise, ein Sound pro Ereignis) ----------
place(sfx, T['card'], tone(880, .1, .08)); place(sfx, T['card'] + .05, tone(1320, .08, .05))
for r in T['rows']: place(sfx, r, tone(1500, .04, .06), pan=-.2)                  # Zeile erscheint: leiser Tick
for s in T['strike']: place(sfx, s, marker(T['strikeDur'] + .04, .16), pan=.15)     # Durchstreichen
for j, m in enumerate(T['mods']): place(sfx, m + .12, tone(1760 * 1.122 ** j, .12, .09)) # Häkchen-Pling aufsteigend
place(sfx, T['end'] + E['cta'], tone(1400, .05, .05))

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
gain = np.ones(N); i0, i1 = int((D0 - .5) * SR), int(D0 * SR); gain[:i0] = db(-5); gain[i0:i1] = np.linspace(db(-5), 1, i1 - i0)
f0 = int((DUR - .9) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
