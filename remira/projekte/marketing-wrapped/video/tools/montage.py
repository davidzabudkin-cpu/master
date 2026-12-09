# Kontaktbogen: python tools/montage.py <ausgabe.jpg> <spalten> <breite_je_bild> bild1 bild2 …
import sys
from PIL import Image, ImageDraw
out, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in fs]; th = round(tw * ims[0].height / ims[0].width); gap = 12
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw + (cols + 1) * gap, rows * th + (rows + 1) * gap), (24, 24, 24))
for i, im in enumerate(ims):
    sheet.paste(im.resize((tw, th), Image.LANCZOS), (gap + (i % cols) * (tw + gap), gap + (i // cols) * (th + gap)))
sheet.save(out, quality=88); print(out, sheet.size)
