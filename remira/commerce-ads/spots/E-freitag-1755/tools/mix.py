#!/usr/bin/env python3
"""Ton Spot E „Freitag, 17:55“ (26.11.2026): eigener Track, alles per Code, geseedet, keine Claps, keine Flächen.
118 BPM; Leitinstrument Pizzicato (gezupfte Saite, Karplus-Strong). Intro leise: Uhr-Ticken auf jedem Schlag + Pizzicato H-Moll
→ Groove ab „Ab morgen.“ (Kick, Rimshot, Uhr-Ticken in Achteln statt Hi-Hat, Bass, Pizzicato H-Moll: Hm G D F#)
→ Break mit Riser vor dem Ring → Einsatz auf der Landung in D-Dur (D A Hm G, jetzt echte Hi-Hats) → Drums stoppen beim Logo, D-Dur klingt aus.
Sounddesign leise: Ploppen der Kacheln, Stift-Kratzen, Papier, Telefon-Trillern, Kassen-Fehler, Preis-Ding, Welle = Pizzicato-Lauf aufwärts.
Zeiten aus plan/cues.json (node tools/dump_cues.mjs). Aufruf: python tools/mix.py cache/audio/mix.wav"""
import json, sys, pathlib
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; ROOT = pathlib.Path(__file__).resolve().parents[1]
Q = json.loads((ROOT / 'plan/cues.json').read_text()); T = Q['T']
DUR = Q['duration']; B = Q['beat']; D0 = Q['drop0']; N = int((DUR + .5) * SR); rng = np.random.default_rng(17)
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
def pizz(m, d=.5, g=1.0, bright=.5):
    """Pizzicato: Karplus-Strong, blockweise (Verzögerung = eine Periode), kurzer Ausklang."""
    f = mtof(m); P = max(2, int(round(SR / f))); n = int(d * SR)
    y = np.zeros(n + P + 1); y[:P] = lp(rng.uniform(-1, 1, P), 1500 + 6000 * bright, 1)
    damp = .5 * (.986 if m < 60 else .992)
    for s in range(P, n + P, P):
        e = min(s + P, n + P); prev = y[s - P:e - P]; prev1 = y[s - P - 1:e - P - 1] if s - P - 1 >= 0 else np.concatenate([[0], y[s - P:e - P - 1]])
        y[s:e] = damp * (prev + prev1)
    out = y[P:P + n]; out = out - np.mean(out)
    return out * adsr(n, .002, d, 0, .06)[:len(out)] * np.exp(-np.arange(n) / SR * 3) * g
def kick(g=1.0):
    t = tt(.33); f = 46 + 105 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 10) * g + .2 * lp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 130) * g
def rim(g=1.0):    # Rimshot, kein Clap
    t = tt(.12); return (bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 45) * .6 + np.sin(2 * np.pi * 520 * t) * np.exp(-t * 60) * .5) * g
def tick(g=1.0, hi=True):   # Uhr-Ticken (Holz-Klick) statt Hi-Hat
    t = tt(.035); f = 3400 if hi else 2600
    return (bp(rng.standard_normal(len(t)), f * .7, f * 1.5) * np.exp(-t * 260) + .4 * np.sin(2 * np.pi * f * t) * np.exp(-t * 300)) * g
def hat(g=1.0):
    t = tt(.06); return hp(rng.standard_normal(len(t)), 7500) * np.exp(-t * 70) * g
def bass(m, d, g=1.0):
    t = tt(d); f = mtof(m); v = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8)
    return lp(np.tanh(1.6 * v), 380) * adsr(len(t), .004, d * .6, .5, .04) * g
def keys(ms, d, g=1.0):   # kurzes, weiches Tasten-Instrument für Akzente (keine Fläche: klingt nach ~1 s ab)
    t = tt(d); v = sum(np.sin(2 * np.pi * mtof(m) * t) * np.exp(-t * 1.6) + .2 * np.sin(2 * np.pi * 3 * mtof(m) * t) * np.exp(-t * 6) for m in ms)
    return lp(v / len(ms), 3000) * adsr(len(t), .006, d, 0.0, .5) * g
def noise_sweep(d, f0, f1, g=1.0, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2048
    for k in range(0, len(t), seg):
        u = k / len(t); f = f0 * (f1 / f0) ** u; out[k:k + seg] = bp(n[k:k + seg], max(60, f * .7), min(18000, f * 1.4), 1)
    env = (t / d) ** 2 if rise else np.exp(-t * 6); return out * env * g
def tone(f, d, g=1.0, wave='sine'):
    t = tt(d); v = np.sin(2 * np.pi * f * t) if wave == 'sine' else np.tanh(3 * np.sin(2 * np.pi * f * t)) * .6
    return v * adsr(len(t), .003, d * .5, .4, .03) * g

# ---------- Harmonie ----------
HM = {'Hm': [47, 54, 59, 62], 'G': [43, 50, 55, 59], 'D': [50, 54, 57, 62], 'F#': [42, 49, 54, 58]}
DD = {'D': [50, 54, 57, 62], 'A': [45, 52, 57, 61], 'Hm': [47, 54, 59, 62], 'G': [43, 50, 55, 59]}
beat = lambda k: D0 + k * B
b_break = round((T['dim'] - D0) / B)        # Drums stoppen
b_land = round((T['ring'][1] - D0) / B)     # Beat 12: Ring landet
b_logo = round((T['end'] - D0) / B)         # Beat 22: Logo

# Intro: Uhr-Ticken auf jedem Schlag, Pizzicato-Figur H-Moll (Viertel), leise
k = -int(D0 / B)
while beat(k) < D0 - 1e-3:
    if beat(k) >= 0:
        place(drums, beat(k), tick(.24, k % 2 == 0), pan=.15)
        place(music, beat(k), pizz(HM["Hm"][[1, 2, 3, 2][k % 4]] + 12, .45, .9, .35), pan=-.2 if k % 2 else .2)
    k += 1
# Groove H-Moll bis zum Break: Kick, Rimshot auf 2 und 4, Ticken in Achteln, Bass, Pizzicato in Achteln
prog_hm = ['Hm', 'G', 'D', 'F#']
for k in range(0, b_break):
    ch = HM[prog_hm[(k // 2) % 4]]
    place(drums, beat(k), kick(.9))
    if k % 2: place(drums, beat(k), rim(.3))
    for h in (0, .5): place(drums, beat(k) + h * B, tick(.2 if h else .13, h == 0), pan=.3)
    place(music, beat(k), bass(ch[0] - 12, B * .45, .4)); place(music, beat(k) + B / 2, bass(ch[0] - 12, B * .35, .3))
    for j, h in enumerate((0, .5)): place(music, beat(k) + h * B, pizz(ch[(k * 2 + j) % 4] + 12, .4, .5, .5), pan=-.3 if j else .3)
# Break: Ticken läuft allein weiter (Uhr), Riser bis zur Landung
for k in range(b_break, b_land): place(drums, beat(k), tick(.18, True), pan=.15)
place(sfx, beat(b_break), noise_sweep(beat(b_land) - beat(b_break), 300, 9000, .24))
# Landung: Impact, dann Groove D-Dur bis zum Logo (jetzt echte Hi-Hats statt Ticken)
place(drums, beat(b_land), kick(1.2)); place(sfx, beat(b_land), noise_sweep(1.3, 9000, 2500, .2, rise=False))
place(music, beat(b_land), keys([50, 57, 62, 66], 1.4, .3))
prog_dd = ['D', 'A', 'Hm', 'G']
for k in range(b_land, b_logo):
    i = k - b_land; ch = DD[prog_dd[(i // 2) % 4]]
    if i: place(drums, beat(k), kick(.95))
    if k % 2: place(drums, beat(k), rim(.32))
    for h in (0, .5): place(drums, beat(k) + h * B, hat(.12 if h else .07), pan=.3)
    place(music, beat(k), bass(ch[0] - 12, B * .45, .42)); place(music, beat(k) + B / 2, bass(ch[0], B * .3, .24))
    for j, h in enumerate((0, .5)): place(music, beat(k) + h * B, pizz(ch[(i * 2 + j) % 4] + 12, .45, .55, .65), pan=-.35 if j else .35)
    if i % 4 == 0: place(music, beat(k), keys(ch, B * 2, .16))
# Logo: Drums stoppen, D-Dur klingt aus (Pizzicato-Arpeggio + kurzer Akkord)
place(drums, beat(b_logo), kick(.8)); place(sfx, beat(b_logo), noise_sweep(1.0, 8000, 3000, .1, rise=False))
place(music, beat(b_logo), keys([38, 50, 54, 57, 62], DUR - beat(b_logo) + .3, .4))
for j, m in enumerate([62, 66, 69, 74, 78]): place(music, beat(b_logo) + j * B / 2, pizz(m, .9, .5, .7), pan=(-1) ** j * .3)

# ---------- Sounddesign (leise) ----------
place(sfx, T['clock'], tone(1760, .05, .08))                                         # Uhr erscheint
for j in range(12): place(sfx, T['tiles'][0] + j * (T['tiles'][1] - T['tiles'][0]) / 12, tone(900 + 40 * j, .03, .05))   # Kacheln ploppen
place(sfx, T['tag'], hp(rng.standard_normal(int(.06 * SR)), 1500) * np.exp(-np.arange(int(.06 * SR)) / SR * 50) * .08)   # Papier
place(sfx, T['pen'][0], bp(rng.standard_normal(int((T['pen'][1] - T['pen'][0]) * SR)), 2500, 6000) * .06)            # Stift-Kratzen
place(sfx, T['stack'], noise_sweep(.25, 1500, 5000, .08))                            # Etiketten stapeln
for j in range(3):                                                                    # Telefon-Trillern (kurz, leise)
    t0 = T['phones'][0] + j * .2
    for q in range(4): place(sfx, t0 + q * .035, tone(1320 if q % 2 else 1480, .03, .05), pan=(-1) ** j * .4)
place(sfx, T['tillErr'], tone(330, .1, .12, 'sq')); place(sfx, T['tillErr'] + .12, tone(262, .18, .12, 'sq'))   # Kassen-Fehler
place(sfx, T['price'], tone(1200, .04, .06))
place(sfx, T['change'] + .15, tone(1760, .07, .1)); place(sfx, T['change'] + .22, tone(2349, .14, .08))          # Preis-Ding
wave_notes = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88]                       # Welle = Pizzicato-Lauf D-Dur aufwärts
for j, m in enumerate(wave_notes): place(music, T['wave'][0] + j * (T['wave'][1] - T['wave'][0]) / 12, pizz(m, .35, .32, .8), pan=-.5 + j / 11)

# ---------- Mischung ----------
mix = music * db(-1) + drums * db(-2) + sfx * db(-3)
# Intro (vor dem ersten Kick) etwas leiser als der Groove (≈ −21 LUFS), weich übergeben
gain = np.ones(N); i0, i1 = int((D0 - .4) * SR), int(D0 * SR); gain[:i0] = db(5); gain[i0:i1] = np.linspace(db(5), 1, i1 - i0)
f0 = int((DUR - .8) * SR); gain[f0:] *= np.linspace(1, 0, N - f0) ** 1.5
mix *= gain; mix = mix[:, :int(DUR * SR)]
mix /= np.max(np.abs(mix)) * 1.12
out = pathlib.Path(sys.argv[1]); out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16)); print('geschrieben', out, f'{DUR:.1f} s')
