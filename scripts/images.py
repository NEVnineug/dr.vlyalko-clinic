"""One-off asset pipeline: converts source photos into responsive WebP sizes + manifest.
Usage: python3 scripts/images.py <source_dir> <out_dir>"""
import sys, os, json
from PIL import Image, ImageOps
src, out = sys.argv[1], sys.argv[2]
MAP = {
 'team': 'про-нас-vlyalko.jpg', 'doctors-bw': 'home_hero_1.png', 'facade': 'IMG_7063.jpg',
 'building': 'контакты.jpg', 'cabinet': 'IMG_7069.jpg', 'sterilization': 'IMG_7500-scaled.jpg',
 'cabinet-glass': '2025-04-14-09.44.20.jpg', 'team-consult': '2025-04-14-08.29.21.jpg',
 'whitening-lamp': 'IMG_8458.jpg', 'consultation': 'IMG_8825-scaled.jpg', 'primescan': 'IMG_6251.jpg',
 'cbct': 'IMG_6839.jpg', 'cbct-patient': 'IMG_1529.jpg', 'kids': 'IMG_1897.jpg', 'megagen': 'IMG_5841.jpg',
 'bruxism': '53BD6632-DE41-4EC4-A462-830A1E091FBE.png', 'before-after': 'дорошенко.png',
 'surgery': 'Хірург-стомат.png', 'hygiene-bw': '2025-04-13-10.46.40.jpg', 'whitening': '2025-04-13-10.45.01.jpg',
 'treatment': 'IMG_3466-scaled.jpg', 'microscope': 'IMG_0120.jpg',
 'poster-implant': 'Імплантація.png', 'poster-prosthetics': 'Протезирование.png', 'poster-kids': 'дитячий-прийом.png',
}
WIDTHS = [480, 960, 1600]
manifest = {}
os.makedirs(out, exist_ok=True)
for key, fn in MAP.items():
    im = Image.open(os.path.join(src, fn)); im = ImageOps.exif_transpose(im).convert('RGB')
    w, h = im.size
    sizes = []
    for tw in WIDTHS:
        tw2 = min(tw, w)
        if sizes and tw2 <= sizes[-1]: break
        r = im.resize((tw2, round(h * tw2 / w)), Image.LANCZOS) if tw2 != w else im
        r.save(os.path.join(out, f'{key}-{tw2}.webp'), 'WEBP', quality=78, method=6)
        sizes.append(tw2)
    og = im.copy(); og.thumbnail((1200, 1200)); og.save(os.path.join(out, f'{key}.jpg'), 'JPEG', quality=80, optimize=True, progressive=True)
    manifest[key] = {'w': w, 'h': h, 'sizes': sizes}
    print(key, w, h, sizes)
json.dump(manifest, open(os.path.join(out, 'manifest.json'), 'w'), indent=1)
