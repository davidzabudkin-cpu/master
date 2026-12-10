#!/usr/bin/env bash
# Baut die Teilen-Seite (Story + Videos) aus dem Video-Projekt. Aufruf im Ordner marketing-wrapped: bash seite/bauen.sh
# Danach den Ordner seite/ als Artifact veröffentlichen (index.html, engine/, assets/, videos/).
set -e; cd "$(dirname "$0")"; V=../video
mkdir -p engine/lib assets/web assets/brand assets/fonts/SourceSans3 videos
cp $V/src/{main,data,texte,phosphor-icons,phosphor-icons-bold,phosphor-icons-fill}.js engine/ && cp $V/src/lib/ease.js engine/lib/
cp $V/assets/web/* assets/web/ && cp $V/assets/brand/remira-logo-claim-white.svg assets/brand/ && cp $V/assets/fonts/SourceSans3/*.woff2 assets/fonts/SourceSans3/ && cp $V/assets/phosphor/LICENSE.txt assets/PHOSPHOR-LICENSE.txt
for f in 9x16 16x9; do   # kleiner kodiert (Upload-Grenze 32 MB je Datei)
  ffmpeg -v error -y -i $V/REMIRA-Marketing-Wrapped-2026-$f.mp4 -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart videos/REMIRA-Marketing-Wrapped-2026-$f.mp4
done
echo "Poster: videos/poster-9x16.jpg und -16x9.jpg aus einem Standbild bei 2,4 s (tools/stills.mjs)."
