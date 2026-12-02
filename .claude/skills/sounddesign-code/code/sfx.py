"""Eigene Klangbausteine per Code (nur numpy + wave, keine Fremdsamples).
Aufruf: python sfx.py out_dir   -> schreibt whoosh.wav hit.wav riser.wav tick.wav (48 kHz, mono, 24 Bit-nah als 16 Bit)
Pegel sind relativ zu Vollaussteuerung (dBFS Spitze) und werden erst im Mix feinjustiert."""
import sys, wave, numpy as np
SR = 48000
rng = np.random.default_rng(7)  # feste Seed = reproduzierbar

def db(x): return 10 ** (x / 20)

def write(path, y, peak_db=-6.0):
    y = y / (np.max(np.abs(y)) + 1e-9) * db(peak_db)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((y * 32767).astype("<i2").tobytes())

def lowpass_sweep(noise, f0, f1, dur):
    """Einpol-Tiefpass mit wandernder Grenzfrequenz (exponentiell von f0 nach f1)."""
    n = len(noise); t = np.linspace(0, 1, n)
    f = f0 * (f1 / f0) ** t
    a = 1 - np.exp(-2 * np.pi * f / SR)
    y = np.zeros(n); s = 0.0
    for i in range(n):
        s += a[i] * (noise[i] - s); y[i] = s
    return y

def whoosh(dur=0.55, attack=0.22):
    n = int(SR * dur); x = rng.standard_normal(n)
    y = lowpass_sweep(x, 400, 7000, dur)
    y -= lowpass_sweep(x, 120, 120, dur) * 0.9  # Tiefen raus (Hochpass-Näherung)
    t = np.linspace(0, dur, n)
    env = np.minimum(t / attack, 1) ** 2 * np.exp(-np.maximum(t - attack, 0) * 7)  # Anschlag 220 ms, dann Abfall
    return y * env

def hit(dur=0.7):
    n = int(SR * dur); t = np.arange(n) / SR
    f = 45 + 70 * np.exp(-t * 28)                       # 115 -> 45 Hz Sinus-Drop
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    click = rng.standard_normal(n) * np.exp(-t * 400) * 0.35   # 8-ms-Transient
    return body + click

def riser(dur=1.6):
    n = int(SR * dur); t = np.arange(n) / SR; x = rng.standard_normal(n)
    y = lowpass_sweep(x, 300, 9000, dur)
    f = 200 * (8 ** (t / dur)); tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25
    env = (t / dur) ** 2.2
    y = (y + tone) * env; y[-int(SR * 0.012):] *= np.linspace(1, 0, int(SR * 0.012))  # 12 ms Ausblendung, endet auf dem Schnitt
    return y

def tick(dur=0.05):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 180) + rng.standard_normal(n) * np.exp(-t * 500) * 0.2

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    for name, fn, pk in [("whoosh", whoosh, -15), ("hit", hit, -9), ("riser", riser, -20), ("tick", tick, -12)]:
        write(f"{out}/{name}.wav", fn(), pk)
    print("ok")
