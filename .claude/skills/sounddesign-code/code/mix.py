"""Mix aus EVENTS.json (Zeiten kommen aus der Animation, nicht geschätzt) + Musikspur -> mix.wav
EVENTS.json: [{"t": 3.20, "type": "hit", "align": "peak", "gain_db": 0}, ...]  (t = Sekunden des Bild-Ereignisses)
Jeder Cue wird um 0.08 s vor das Bild gelegt (SFX-Vorlauf), riser endet auf t, whoosh startet 0.05 s NACH dem Schnitt."""
import sys, json, wave, numpy as np
SR = 48000
def rd(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float) / 32768
def wr(p, y):
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())

def place(buf, y, start, gain_db):
    s = max(int(start * SR), 0); e = min(s + len(y), len(buf))
    buf[s:e] += y[: e - s] * 10 ** (gain_db / 20)

def main(events, sfx_dir, music, total, out):  # music: Pfad oder None
    ev = json.load(open(events)); buf = np.zeros(int(total * SR))
    for e in ev:
        y = rd(f"{sfx_dir}/{e['type']}.wav"); t = e["t"]
        if e["type"] == "riser": start = t - len(y) / SR            # endet auf dem Ereignis
        elif e["type"] == "whoosh": start = t + 0.05
        else: start = t - 0.08
        place(buf, y, start, e.get("gain_db", 0))
    # 30-50 ms digitale Stille direkt vor jedem Hit
    for e in ev:
        if e["type"] == "hit":
            s = int((e["t"] - 0.08 - 0.04) * SR); buf[max(s, 0): s + int(0.04 * SR)] = 0
    wr(out.replace(".wav", "-sfx.wav"), buf)
    if music:
        m = rd(music)[: len(buf)]; m = np.pad(m, (0, len(buf) - len(m)))
        buf = buf + m
    wr(out, buf)

if __name__ == "__main__":
    a = sys.argv  # events.json sfx_dir music.wav|- total_s out.wav
    main(a[1], a[2], None if a[3] == "-" else a[3], float(a[4]), a[5])
