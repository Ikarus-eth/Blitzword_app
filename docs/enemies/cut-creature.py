import sys
from pathlib import Path
from PIL import Image
from rembg import remove, new_session
src, out = Path(sys.argv[1]), Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
s = new_session('isnet-general-use')
for spec in sys.argv[3:]:
    name, fname = spec.split('=')
    im = Image.open(src / fname).convert('RGB')
    w, h = im.size
    im = im.crop((int(w*.06), int(h*.05), int(w*.94), int(h*.88)))   # drop frame and caption strip
    cut = remove(im, session=s)
    a = cut.split()[-1].point(lambda v: 0 if v < 24 else v); cut.putalpha(a)
    cut = cut.crop(cut.getbbox())
    k = min(476 / cut.width, 418 / cut.height)
    cut = cut.resize((round(cut.width*k), round(cut.height*k)), Image.LANCZOS)
    canvas = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
    canvas.alpha_composite(cut, ((512-cut.width)//2, 498-cut.height))
    canvas.save(out / f'{name}.png', optimize=True)
    print(name, cut.size)
