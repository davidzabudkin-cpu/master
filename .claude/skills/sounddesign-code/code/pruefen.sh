#!/usr/bin/env bash
# Messprotokoll für eine Audio- oder Videodatei. Aufruf: bash pruefen.sh datei.mp4
F="$1"
echo "== Lautheit (Ziel: I = -16 LUFS +-1, TP <= -1 dBTP, LRA <= 8 LU)"
ffmpeg -nostats -i "$F" -af ebur128=peak=true -f null - 2>&1 | grep -A25 "Summary" | grep -E "^ +I:|LRA:|Peak:"
echo "== Spitze/RMS (Ziel: Peak < -1 dBFS)"
ffmpeg -nostats -i "$F" -af astats=metadata=0:reset=0 -f null - 2>&1 | grep -E "Peak level dB|RMS level dB|Overall" | tail -4
echo "== Stille (Ziel: nur bewusste Stellen, siehe Cue-Blatt)"
ffmpeg -nostats -i "$F" -af silencedetect=n=-60dB:d=0.03 -f null - 2>&1 | grep silence_
echo "== Mono-Kompatibilität (Phasenwert > 0 gut, Ziel Mittel > 0.3)"
ffmpeg -nostats -i "$F" -af aphasemeter=video=0 -f null - 2>&1 | grep -i phase | tail -1
