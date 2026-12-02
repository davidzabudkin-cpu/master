"""Misst Musik gegen Effekte (Spots ohne Stimme). Eigener Code, braucht nur numpy.
Aufruf: python -I -X utf8 stem_messen.py musik.wav effekte.wav
WAV 16 Bit PCM, mono oder stereo, gleiche Länge (sonst wird auf die kürzere gekürzt).
Gibt Zahlen und ein Urteil je Regel aus. Das Urteil ersetzt kein Anhören, es verhindert nur grobe Fehler."""
import sys, wave
import numpy as np

W = 0.1  # Fensterlänge in s

def lesen(p):
    with wave.open(p) as w:
        sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
        y = np.frombuffer(w.readframes(n), "<i2").astype(float) / 32768
    return (y.reshape(-1, ch).mean(axis=1) if ch > 1 else y), sr

def pegel(y, sr):
    k = int(W * sr); n = len(y) // k
    r = np.sqrt((y[: n * k].reshape(n, k) ** 2).mean(axis=1) + 1e-12)
    return 20 * np.log10(r)

def spitzen(y, sr):
    k = int(W * sr); n = len(y) // k
    return 20 * np.log10(np.abs(y[: n * k]).reshape(n, k).max(axis=1) + 1e-9)

def laeufe(maske):
    out, start = [], None
    for i, m in enumerate(maske):
        if m and start is None: start = i
        if not m and start is not None: out.append((start, i)); start = None
    if start is not None: out.append((start, len(maske)))
    return out

def main(pm, pe):
    m, sr = lesen(pm); e, sr2 = lesen(pe)
    assert sr == sr2, "Abtastraten verschieden"
    n = min(len(m), len(e)); m, e = m[:n], e[:n]
    dauer = n / sr
    lm, le, pe_ = pegel(m, sr), pegel(e, sr), spitzen(e, sr)
    laut = np.percentile(lm, 90)
    # Lücken: Musik mehr als 20 dB unter ihrem lauten Pegel, 0,15 bis 1,0 s lang
    luecken = [(a * W, (b - a) * W) for a, b in laeufe(lm < laut - 20) if 0.15 <= (b - a) * W <= 1.0]
    je15 = len(luecken) / dauer * 15
    spanne = np.percentile(lm[lm > -60], 90) - np.percentile(lm[lm > -60], 10) if (lm > -60).any() else 0
    anteil = float((lm > laut - 20).mean())
    # Effekt-Einsätze: Pegel steigt um mehr als 10 dB gegenüber dem Fenster davor und liegt über -45 dBFS
    on = [i for i in range(1, len(le)) if le[i] > -45 and le[i] - le[i - 1] > 10]
    je_s = len(on) / dauer
    starke = [i for i in on if pe_[i] > -12]
    diffs = [pe_[i] - lm[i] for i in on if lm[i] > laut - 20]  # Effekt-Spitze minus Musik im selben Fenster; Effekte in Musik-Lücken zählen nicht
    lautester = max(range(len(on)), key=lambda j: pe_[on[j]]) if on else None
    print(f"Dauer {dauer:.1f} s | Musik laut {laut:.1f} dBFS | Spanne {spanne:.1f} dB | Musik aktiv {anteil*100:.0f} % der Zeit")
    print(f"Lücken (0,15 bis 1 s): {len(luecken)} = {je15:.1f} je 15 s  bei " + ", ".join(f"{t:.2f}s/{d:.2f}s" for t, d in luecken))
    print(f"Effekte: {len(on)} = {je_s:.2f} je s, davon stark (Spitze > -12 dBFS): {len(starke)} = {len(starke)/dauer:.2f} je s")
    if diffs: print(f"Effekt minus Musik im Fenster: Median {np.median(diffs):+.1f} dB, min {min(diffs):+.1f}, max {max(diffs):+.1f}")
    print("Einsätze bei s: " + ", ".join(f"{i*W:.1f}" for i in on))
    urteil = []
    urteil.append(("Lücken >= 2 je 15 s", je15 >= 2))
    urteil.append(("Spanne der Musik >= 8 dB", spanne >= 8))
    urteil.append(("Effekte <= 0,8 je s", je_s <= 0.8))
    urteil.append(("starke Effekte <= 0,3 je s", len(starke) / dauer <= 0.3))
    urteil.append(("kein Effekt mehr als 6 dB über der Musik (Hit: 4 dB)", (max(diffs) <= 6) if diffs else True))
    urteil.append(("Musik nicht dauernd da (< 85 % der Zeit aktiv)", anteil < 0.85))
    for t, ok in urteil: print(("ok    " if ok else "NEIN  ") + t)
    sys.exit(0 if all(ok for _, ok in urteil) else 1)

if __name__ == "__main__":
    main(*sys.argv[1:3])
