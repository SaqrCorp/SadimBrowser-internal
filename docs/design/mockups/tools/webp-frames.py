# Writes an animated WebP from the frames tools/record-motion.mjs captured (a JSON list of [png, milliseconds]).
import json, sys, os
from PIL import Image
d = json.load(open(sys.argv[1]))
W = 1080
ims = []
durs = []
for p, ms in d["frames"]:
    im = Image.open(p).convert("RGB")
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    ims.append(im); durs.append(max(int(ms), 16))
ims[0].save(d["file"], save_all=True, append_images=ims[1:], duration=durs, loop=0, quality=82, method=6)
print(os.path.basename(d["file"]), round(os.path.getsize(d["file"]) / 1024), "KB", sum(durs), "ms")
