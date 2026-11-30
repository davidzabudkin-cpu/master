#!/usr/bin/env python3
"""Ton Spot F „Der Trailer“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen/Chor.
Teil 1 Trailer: 90 BPM Half-Time, C-Moll; Leitinstrument tiefe Toms + Booms auf den Tafeln, Bass-Ostinato in Achteln,
Kick auf 1, Rim + tiefer Tom auf 3; Uhr-Ticks in Tafel 4, Tom-Wirbel steigt an → harter Schnitt, echte Stille.
Teil 2 Lösung: ab der Ring-Landung heller Groove 120 BPM Es-Dur mit Marimba-Plucks → Drums stoppen beim Logo, Akkord klingt aus.
Zeiten aus plan/cues.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / 'plan/cues.json').read_text()); T = Q['T']
DUR = Q['duration']; B = Q['beat']; D0 = Q['drop0']; N = int((DUR + .5) * SR); rng = np.random.default_rng(23)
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
    t = tt(.35); f = 48 + 110 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 9) * g + .25 * lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 120) * g
def snare(g=1.0):   # Rimshot/Snare, kein Clap
    t = tt(.22); n = bp(rng.standard_normal(len(t)), 900, 6000) * np.exp(-t * 26); tone = np.sin(2 * np.pi * 330 * t) * np.exp(-t * 40)
    return (n * .7 + tone * .5) * g
def hat(g=1.0, open_=False):
    t = tt(.25 if open_ else .06); return hp(rng.standard_normal(len(t)), 7500) * np.exp(-t * (14 if open_ else 70)) * g
def pluck(m, d=.45, g=1.0, bright=4200):
    t = tt(d + .3); f = mtof(m)
    v = sum(np.sin(2 * np.pi * f * h * t) / h ** 1.3 for h in range(1, 6)) * np.exp(-t * 7)
    return lp(v, bright) * adsr(len(t), .003, d, 0, .05) * g
def bass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = np.sign(np.sin(2 * np.pi * f * t)) * .5 + np.sin(2 * np.pi * f * t)
    return lp(v, 420) * adsr(len(t), .004, d * .6, .55, .04) * g
def epiano(ms, d, g=1.0):
    t = tt(d); v = np.zeros(len(t))
    for m in ms: f = mtof(m); v += (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.1)
    return lp(v / len(ms), 3500) * adsr(len(t), .01, d, 0.0, .6) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def tone(f, d, g=1.0, wave='sine'):
    t = tt(d); v = np.sin(2 * np.pi * f * t) if wave == 'sine' else np.tanh(3 * np.sin(2 * np.pi * f * t)) * .6
    return v * adsr(len(t), .003, d * .5, .4, .03) * g


B2 = Q['beat2']; LAND = Q['land']
def boom(g=1.0, f0=34):   # tiefer Trailer-Boom: Sinus mit Pitch-Fall + kurzer Anschlag, kein Hall
    t = tt(1.6); f = f0 + 70 * np.exp(-t * 18); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.tanh(1.6 * np.sin(ph)) * np.exp(-t * 2.6) + .3 * lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 30)) * g
def tom(m=40, g=1.0, d=.45):
    t = tt(d); f = mtof(m) * (1 + .6 * np.exp(-t * 30)); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t * 7) + .15 * bp(rng.standard_normal(len(t)), 200, 2000) * np.exp(-t * 40)) * g
def rim(g=1.0):
    t = tt(.08); return (bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 80) + np.sin(2 * np.pi * 820 * t) * np.exp(-t * 90) * .6) * g
def tick(g=1.0, f=2600):
    t = tt(.05); return np.sin(2 * np.pi * f * t) * np.exp(-t * 160) * g
def marimba(m, g=1.0, d=.6):
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .35 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30)
    return v * adsr(len(t), .002, d, 0, .05) * g
def ostinato(m, d, g=1.0):   # kurze Bass-Achtel (gedämpfte Säge), kein Pad
    t = tt(d); f = mtof(m); v = 2 * ((f * t) % 1) - 1
    return lp(v, 600) * adsr(len(t), .003, d * .5, .3, .03) * g

b1 = lambda k: D0 + k * B          # Raster Teil 1 (90 BPM)
b2 = lambda k: LAND + k * B2       # Raster Teil 2 (120 BPM)
k_cut = round((T['cut'] - D0) / B)
# ---------- Teil 1: Trailer C-Moll ----------
for key, g in (('t1', .55), ('t2', 1), ('t3', 1), ('t4', 1)): place(drums, T[key], boom(g))
bars = [36, 36, 32, 31]            # C, C, As, G (Bass-Grundtöne, Oktave 2)
for k in range(0, k_cut):
    root = bars[(k // 4) % 4]; tk = b1(k)
    # Ostinato-Achtel ab Tafel 1 (leise), lauter ab Tafel 2
    gO = .16 if tk < T['t2'] else .3
    for h in (0, .5): place(music, tk + h * B, ostinato(root + (12 if h else 0), B * .4, gO), pan=-.15 if h else .15)
    if tk < T['t2'] - .01: continue
    beat_in_bar = k % 4
    if beat_in_bar == 0: place(drums, tk, kick(.95))
    if beat_in_bar == 2: place(drums, tk, rim(.35)); place(drums, tk, tom(41, .55))
    if beat_in_bar == 3: place(drums, tk + B / 2, tom(45, .35, .3), pan=.2)
    if tk >= T['t4']: place(drums, tk, tick(.12)); place(drums, tk + B / 2, tick(.06, 3200))   # Uhr tickt im Beat
# Tom-Wirbel (Sechzehntel, steigt an) im letzten Takt vor dem Schnitt
n16 = int(round((T['cut'] - b1(k_cut - 3)) / (B / 4)))
for j in range(n16): place(drums, b1(k_cut - 3) + j * B / 4, tom(38 + j // 4 * 2, .18 + .4 * j / n16, .25), pan=(-1) ** j * .2)
# ---------- harter Schnitt: alles ab T['cut'] stumm bis zum Ring (siehe unten) ----------
# ---------- Teil 2: Es-Dur, 120 BPM ----------
place(sfx, T['ring'][0], noise_sweep(LAND - T['ring'][0], 600, 8000, .14))      # leiser Aufzug, Ring fliegt ein
place(drums, LAND, kick(1.2)); place(drums, LAND, boom(.45, 40)); place(sfx, LAND, noise_sweep(1.2, 9000, 2500, .18, rise=False))
EB = {'Eb': [51, 55, 58, 63], 'Bb': [46, 53, 58, 62], 'Cm': [48, 55, 60, 63], 'Ab': [44, 51, 56, 60]}
prg = ['Eb', 'Eb', 'Bb', 'Bb', 'Cm', 'Cm', 'Ab', 'Ab']
k_logo = round((T['end'] - LAND) / B2)
for k in range(0, k_logo):
    ch = EB[prg[k % 8]]; tk = b2(k)
    if k: place(drums, tk, kick(.9))
    if k % 2: place(drums, tk, rim(.4))
    for h in (0, .5): place(drums, tk + h * B2, hat(.13 if h else .07), pan=.3)
    place(music, tk, bass(ch[0] - 12, B2 * .45, .36)); place(music, tk + B2 / 2, bass(ch[0], B2 * .3, .2))
    for j, h in enumerate((0, .5)): place(music, tk + h * B2, marimba(ch[(k * 2 + j) % 4] + 24, .26), pan=-.3 if j else .3)
# Logo: Drums stoppen, Es-Dur klingt aus (Marimba-Arpeggio + Bass, abklingend)
place(drums, T['end'], kick(.75)); place(music, T['end'], bass(39, 2.2, .3))
for j, m in enumerate([63, 67, 70, 75, 79]): place(music, T['end'] + j * B2 / 2, marimba(m, .3, 1.4), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise, ein Ton pro Ereignis) ----------
place(sfx, T['person'], noise_sweep(.5, 3000, 800, .06, rise=False))
place(sfx, T['flow'], tick(.12, 1800))
place(sfx, T['shelves'], tom(33, .3, .5))
place(sfx, T['beam'][0], hp(rng.standard_normal(int(.015 * SR)), 2500) * .2)          # Klick der Taschenlampe
place(sfx, T['empty'], tom(36, .5, .6))
place(sfx, T['clock'], tick(.1, 2000))
place(sfx, T['tablet'], tone(1200, .05, .08))
place(sfx, T['pin'], tone(1568, .08, .1)); place(sfx, T['pin'] + .08, tone(2093, .12, .08))
place(sfx, T['pass'][0], noise_sweep(T['pass'][1] - T['pass'][0], 1500, 6000, .1))
place(sfx, T['done'], tone(1760, .07, .1)); place(sfx, T['done'] + .07, tone(2349, .12, .08))

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
gain = np.ones(N)
i0, i1 = int((T['t2'] - .3) * SR), int(T['t2'] * SR); gain[:i0] = db(5); gain[i0:i1] = np.linspace(db(5), db(3), i1 - i0)   # Intro (Ostinato + leiser Boom) ≈ −21 LUFS
gain[i1:int(T['cut'] * SR)] = db(3)                                    # Trailer-Teil etwas anheben (≈ −15 LUFS)
c0, c1 = int(T['cut'] * SR), int(T['ring'][0] * SR); gain[c0:c1] = 0                 # echte Stille nach dem harten Schnitt
e0, e1 = int(T['end'] * SR), int((T['end'] + .6) * SR); gain[e0:e1] *= np.linspace(1, db(-6), e1 - e0); gain[e1:] *= db(-6)   # Ausklang leiser
f0 = int((DUR - .8) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
