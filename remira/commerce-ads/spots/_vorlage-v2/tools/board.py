#!/usr/bin/env python3
"""Visuelles Storyboard: python tools/board.py plan/board.json <ausgabe.png>
board.json: {"title": "Spot A …", "format": "16x9", "frames": [{"img": "cache/board/16x9-de-t002.85.jpg", "t": "0,0–2,9 s", "text": "Hook: …"}, …]}
Ergebnis: Tafel mit einem Bild je Beat, darunter Zeit und Beschreibung (für die Freigabe durch David)."""
import sys, json, textwrap
from PIL import Image, ImageDraw, ImageFont
cfg = json.load(open(sys.argv[1])); out = sys.argv[2]
F = '/home/user/master/remira/commerce-ads/spots/_vorlage-v2/assets/fonts/SourceSans3/SourceSans3-wght-latin.woff2'
def font(size):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf']:
        try: return ImageFont.truetype(p, size)
        except OSError: pass
    return ImageFont.load_default()
ims = [Image.open(f['img']).convert('RGB') for f in cfg['frames']]
portrait = ims[0].height > ims[0].width
tw = 300 if portrait else 520; th = round(ims[0].height * tw / ims[0].width)
cols = min(len(ims), 6 if portrait else 3); rows = -(-len(ims) // cols); cap = 150
W = cols * (tw + 24) + 24; H = 90 + rows * (th + cap + 24)
sheet = Image.new('RGB', (W, H), (18, 22, 28)); d = ImageDraw.Draw(sheet)
d.text((24, 26), cfg['title'], fill=(255, 255, 255), font=font(30))
for i, (f, im) in enumerate(zip(cfg['frames'], ims)):
    x, y = 24 + (i % cols) * (tw + 24), 90 + (i // cols) * (th + cap + 24)
    sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    d.text((x, y + th + 8), f"{i + 1}  ·  {f['t']}", fill=(65, 182, 230), font=font(18))
    for k, line in enumerate(textwrap.wrap(f['text'], width=30 if portrait else 52)[:6]):
        d.text((x, y + th + 34 + k * 20), line, fill=(220, 226, 232), font=font(16))
sheet.save(out); print(out)
