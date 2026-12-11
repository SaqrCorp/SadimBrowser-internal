# Convert docs/design/mockups/*.png to WebP (lossless for interface screens, lossy q85 for photo pages) and delete the PNG.
import glob, os
from PIL import Image
for p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '*.png'))):
    im = Image.open(p).convert('RGB'); out = p[:-4] + '.webp'
    if 'nour-images' in p: im.save(out, quality=85, method=6)
    else: im.save(out, lossless=True, quality=100, method=6)
    os.remove(p)
