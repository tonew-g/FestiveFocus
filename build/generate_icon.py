"""生成 Windows 应用图标 build/icon.ico（依赖 Pillow：pip install pillow）。"""
import math
from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 256
OUT = Path(__file__).with_name('icon.ico')

grad = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
gd = ImageDraw.Draw(grad)
for y in range(SIZE):
    t = y / SIZE
    gd.line([(0, y), (SIZE, y)], fill=(int(7 + 9 * t), int(48 + 20 * t), int(36 + 12 * t), 255))

mask = Image.new('L', (SIZE, SIZE), 0)
ImageDraw.Draw(mask).rounded_rectangle([4, 4, SIZE - 4, SIZE - 4], radius=56, fill=255)
img = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
img.paste(grad, (0, 0), mask)
d = ImageDraw.Draw(img)

# 礼物盒主体与盒盖
d.rounded_rectangle([52, 112, 204, 214], radius=14, fill=(196, 42, 48, 255), outline=(255, 210, 92, 255), width=4)
d.rounded_rectangle([44, 92, 212, 126], radius=10, fill=(226, 56, 58, 255), outline=(255, 210, 92, 255), width=4)
d.rectangle([119, 94, 137, 214], fill=(255, 207, 92, 255))
d.rounded_rectangle([119, 94, 137, 126], radius=4, fill=(255, 224, 138, 255))

# 蝴蝶结
d.ellipse([92, 58, 138, 102], outline=(255, 207, 92, 255), width=9)
d.ellipse([118, 58, 164, 102], outline=(255, 207, 92, 255), width=9)
d.ellipse([120, 74, 136, 90], fill=(255, 232, 160, 255))


def star(cx, cy, r_outer, r_inner, points, fill):
    pts = []
    for i in range(points * 2):
        r = r_outer if i % 2 == 0 else r_inner
        a = (i / (points * 2)) * math.pi * 2 - math.pi / 2
        pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
    d.polygon(pts, fill=fill)


star(128, 38, 19, 8, 5, (255, 240, 170, 255))
star(48, 66, 7, 3, 4, (255, 240, 170, 220))
star(210, 62, 6, 2.5, 4, (255, 240, 170, 210))

img.save(OUT, sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
print(f'written: {OUT}')
