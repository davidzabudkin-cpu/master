#!/usr/bin/env python3
"""Ton Spot H „Webinar · Vom Warenchaos zur Klarheit“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
105 BPM, G-Moll → B-Dur, Leitinstrument: gezupfte Gitarren-Plucks (Karplus-Strong). Drums: Kick, Rimshot, Hats; Bass.
Intro leise (Gitarren-Arpeggio G-Moll + leise Karton-Klonks beim Fallen) → Groove ab dem Sortieren (jeder Karton landet mit einem leisen Klonk auf
Achteln/Sechzehnteln) → Break mit Riser vor dem Ring → Einsatz auf der Landung in B-Dur → Drums stoppen beim Logo, Akkord klingt aus.
Zeiten aus plan/cues.json bzw. plan/cues-6.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav [plan/cues-6.json]"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / (sys.argv[2] if len(sys.argv) > 2 else 'plan/cues.json')).read_text()); T = Q['T']; CUT = Q['cut']
DUR = Q['duration']; B = Q['beat']; D0 = Q['drop0']; N = int((DUR + .5) * SR); rng = np.random.default_rng(105)
music, drums, sfx = (np.zeros((2, N)) for _ in range(3))
lp = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, btype='lowpass', output='sos'), x)
hp = lambda x, f, o=2: sosfilt(butter(o, f, fs=SR, btype='highpass', output='sos'), x)
bp = lambda x, lo, hi, o=2: sosfilt(butter(o, [lo, hi], fs=SR, btype='bandpass', output='sos'), x)
db = lambda d: 10 ** (d / 20); mtof = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR


def place(bus, t, sig, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if sig.ndim == 1: sig = np.vstack([sig * np.sqrt((1 - pan) / 2) * 1.414, sig * np.sqrt((1 + pan) / 2) * 1.414])
    if i < 0: sig = sig[:, -i:]; i = 0
    j = min(N, i + sig.shape[1])
    if j > i: bus[:, i:j] += sig[:, :j - i] * gain


# ---------- Instrumente ----------
def ks(m, d=.8, g=1.0, bright=.5, decay=.996):
    """Karplus-Strong: Rauschimpuls in einer Verzögerungsleitung, gemittelt → gezupfte Saite. Blockweise vektorisiert (Blocklänge = Periode)."""
    n = int(d * SR); P = max(2, int(round(SR / mtof(m)))); y = np.zeros(n + P + 1)
    burst = rng.uniform(-1, 1, P); burst = lp(burst, 1500 + 6000 * bright); y[:P] = burst
    for s in range(P, n + P, P):
        e = min(s + P, n + P); prev = y[s - P:e - P + 1]
        if len(prev) < e - s + 1: prev = np.append(prev, prev[-1])
        y[s:e] = decay * .5 * (prev[:e - s] + prev[1:e - s + 1])
    out = y[:n]; fade = min(n, int(.03 * SR)); out[-fade:] *= np.linspace(1, 0, fade)
    return hp(out, 80) * g
def kick(g=1.0):
    t = tt(.35); f = 46 + 105 * np.exp(-t * 26); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 8.5) * g + .2 * lp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 120) * g
def rim(g=1.0):    # Rimshot, kein Clap
    t = tt(.12); n = bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 45); tone = np.sin(2 * np.pi * 480 * t) * np.exp(-t * 60)
    return (n * .5 + tone * .6) * g
def hat(g=1.0, open_=False):
    t = tt(.22 if open_ else .05); return hp(rng.standard_normal(len(t)), 8000) * np.exp(-t * (16 if open_ else 80)) * g
def bass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6)
    env = np.minimum(1, t / .005) * np.exp(-t * 2.5); rel = min(len(t), int(.03 * SR)); env[-rel:] *= np.linspace(1, 0, rel)
    return lp(v * env, 500) * g
def klonk(f=170, g=1.0):
    """Karton-Klonk: dumpfer Pappkörper (tiefer Ton mit schnellem Abfall) + kurzes Klopfgeräusch."""
    t = tt(.16); body = np.sin(2 * np.pi * f * t * (1 + .15 * np.exp(-t * 60))) * np.exp(-t * 32)
    knock = bp(rng.standard_normal(len(t)), 250, 1600) * np.exp(-t * 70)
    return (body * .8 + knock * .6) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def tone(f, d, g=1.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 18) * np.minimum(1, t / .003) * g

# ---------- Harmonie: G-Moll → B-Dur ----------
GM = {'Gm': [55, 58, 62, 67], 'Eb': [51, 58, 63, 67], 'Cm': [48, 55, 60, 63], 'D': [50, 57, 62, 66]}
BB = {'Bb': [58, 62, 65, 70], 'F': [53, 60, 65, 69], 'Gm': [55, 62, 67, 70], 'Eb': [51, 58, 63, 67]}
beat = lambda k: D0 + k * B
land = T['lit'] if T['lit'] is not None else T['end']          # Einsatz B-Dur: Ring-Landung (Kurzfassung: Ring fliegt ins Logo)
stop = T['end'] if not CUT else T['end'] + 4 * B                # Drums stoppen
b_break = round((T['ring'][0] - D0) / B) if not CUT else round((land - D0) / B)
b_land, b_stop = round((land - D0) / B), round((stop - D0) / B)

# Intro: Gitarren-Arpeggio G-Moll in Achteln, gedämpft
k = -int(D0 / (B / 2))
while D0 + k * B / 2 < D0 - 1e-6:
    m = GM['Gm'][[0, 1, 2, 3, 2, 1][k % 6]] + 12
    place(music, D0 + k * B / 2, ks(m, .6, .30, .25, .993), pan=.25 if k % 2 else -.25); k += 1
# Groove G-Moll: Beat 0 bis zum Break
prog_g = ['Gm', 'Gm', 'Eb', 'Eb', 'Cm', 'Cm', 'D', 'D']
for k in range(0, b_break):
    ch = GM[prog_g[k % 8]]
    place(drums, beat(k), kick(.9))
    if k % 2: place(drums, beat(k), rim(.30))
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.10 if h else .06), pan=.3)
    place(music, beat(k), bass(ch[0] - 12, B * .9, .42))
    for j, h in enumerate((0, .5)): place(music, beat(k) + h * B, ks(ch[(k * 2 + j) % 4] + 12, .5, .26, .45), pan=-.3 if j else .3)
# Break: Riser bis zur Landung (Langfassung)
if not CUT:
    place(sfx, T['ring'][0], noise_sweep(land - T['ring'][0], 400, 9000, .24))
    place(music, T['ring'][0], ks(50, 1.2, .25, .5, .997))
# Landung: Impact, dann Groove B-Dur bis zum Logo
place(drums, beat(b_land), kick(1.2)); place(sfx, beat(b_land), noise_sweep(1.2, 9000, 2500, .2, rise=False))
for j, m in enumerate(BB['Bb']): place(music, beat(b_land) + j * .018, ks(m, 1.6, .22, .6, .998), pan=(j - 1.5) * .2)   # Gitarren-Strum
prog_b = ['Bb', 'Bb', 'F', 'F', 'Gm', 'Gm', 'Eb', 'Eb']
for k in range(b_land, b_stop):
    i = k - b_land; ch = BB[prog_b[i % 8]]
    if i: place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.32))
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.12 if h else .07), pan=.3)
    if i % 4 == 3: place(drums, beat(k) + .75 * B, hat(.08))
    place(music, beat(k), bass(ch[0] - 24 if ch[0] > 52 else ch[0] - 12, B * .9, .44))
    for j, h in enumerate((0, .5)):
        if i or j: place(music, beat(k) + h * B, ks(ch[(i * 2 + j) % 4] + 12, .55, .28, .6), pan=-.35 if j else .35)
# Logo: Drums stoppen, B-Dur-Strum klingt aus
place(drums, beat(b_stop), kick(.8)); place(sfx, beat(b_stop), noise_sweep(1.0, 8000, 3000, .1, rise=False))
place(music, beat(b_stop), bass(34, 2.2, .45))
for j, m in enumerate([46, 53, 58, 62, 65, 70]): place(music, beat(b_stop) + j * .025, ks(m, DUR - beat(b_stop) + .3, .22, .55, .9985), pan=(j - 2.5) * .12)
for j, m in enumerate([74, 77, 82]): place(music, beat(b_stop) + (j + 1) * B / 2, ks(m, 1.2, .12, .7, .997), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise): Karton-Klonks ----------
f0, fd, fdur = T['fall']
for k in range(6): place(sfx, f0 + k * fd + fdur * .72, klonk(140 + 12 * (k % 3), .22), pan=(k % 3 - 1) * .4)   # Aufprall beim Fallen
for k, (s0, s1) in enumerate(T['sort']): place(sfx, s1, klonk(mtof([55, 58, 62, 63, 65, 67][k] - 12), .26), pan=((k % 3) - 1) * .35)   # Einrasten, steigend
if T['card'] is not None:
    place(sfx, T['card'], tone(1320, .12, .06)); place(sfx, T['card'] + .07, tone(1760, .16, .05))
    place(sfx, T['meta'], hp(rng.standard_normal(int(.015 * SR)), 3000) * .05)

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2.5) + sfx * db(-3)
gain = np.ones(N); i0, i1 = int(max(0, D0 - .5) * SR), int(D0 * SR); gain[:i0] = db(7); gain[i0:i1] = np.linspace(db(7), 1, i1 - i0)
fo = int((DUR - .8) * SR); gain[fo:] *= np.linspace(1, 0, N - fo) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
