import sys, importlib; from vorschau import *
for f in sorted(pathlib.Path(__file__).parent.glob('m[0-9]*.py')): importlib.import_module(f.stem)
if __name__ == '__main__':
    N = [n for n in FIG if n.startswith('t_')] if len(sys.argv) < 3 else sys.argv[2:]; sp = 6; im = Image.new('RGB', (sp * 330, -(-len(N) // sp) * 344), (222, 232, 224)); d = ImageDraw.Draw(im)
    for i, n in enumerate(N): g = fertig(n, 'vorn', 24).resize((320, 320), 0); x, y = (i % sp) * 330 + 5, (i // sp) * 344 + 4; im.paste(g, (x, y), g); d.text((x + 4, y + 326), n, fill=(20, 20, 60))
    im.save(sys.argv[1])
