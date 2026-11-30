"""Converts the parent's ChatGPT pictures for Pip Learns to Fly into game files.

Usage: python3 docs/adventures/learning-to-fly/add-pictures.py FOLDER
FOLDER holds the pictures named as in CHATGPT_PICTURES.md (.png, .webp or .jpg):
- fly-song-a … fly-wings-b: cropped to 3:2 from the centre, 1248 × 832 → assets/adventures/pip-flies/<name>.webp
- sky-morning, sky-sunset, sky-storm: 3:2, 1536 × 1024 → assets/sky/<name>.webp
- pip-stage-4: square, 1024 × 1024 → assets/evolution/pip-stage-4.webp
- rider-flying: cut out locally with rembg (isnet-general-use, as for the riding rider), trimmed to its pixels and
  saved at 900 px wide → assets/battle-rider/rider-flying.webp. Staff tip and mouth are measured afterwards.
Quality 84, method 6, as for the earlier chapters. Prints the SHA-256 of every file written.
"""
import hashlib
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
PARTS = ['fly-song', 'fly-road', 'fly-queen', 'fly-test', 'fly-wings']
STORY = [p + s for p in PARTS for s in ('-a', '-b')]
SKIES = ['sky-morning', 'sky-sunset', 'sky-storm']
src = Path(sys.argv[1])


def find(name):
    for ext in ('.png', '.webp', '.jpg', '.jpeg'):
        if (src / (name + ext)).exists():
            return src / (name + ext)
    return None


def crop(im, ratio):
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio); return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = round(w / ratio); return im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))


def save(im, out):
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, 'WEBP', quality=84, method=6)
    print('ok', out.relative_to(ROOT), im.size, hashlib.sha256(out.read_bytes()).hexdigest())


missing = []
for name, ratio, size, out in ([(n, 1.5, (1248, 832), ROOT / 'assets/adventures/pip-flies' / (n + '.webp')) for n in STORY]
                               + [(n, 1.5, (1536, 1024), ROOT / 'assets/sky' / (n + '.webp')) for n in SKIES]
                               + [('pip-stage-4', 1.0, (1024, 1024), ROOT / 'assets/evolution/pip-stage-4.webp')]):
    p = find(name)
    if not p:
        missing.append(name); continue
    save(crop(Image.open(p).convert('RGB'), ratio).resize(size, Image.LANCZOS), out)

p = find('rider-flying')
if not p:
    missing.append('rider-flying')
else:
    from rembg import new_session, remove  # pip install rembg onnxruntime
    cut = remove(Image.open(p).convert('RGBA'), session=new_session('isnet-general-use'))
    cut = cut.crop(cut.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox())
    w, h = cut.size
    save(cut.resize((900, round(900 * h / w)), Image.LANCZOS), ROOT / 'assets/battle-rider/rider-flying.webp')
print('missing:', ', '.join(missing) if missing else 'none')
