"""python3 vorschau.py bild.png name name ...  zeigt vorn, hinten (wie im Spiel beschnitten), klein und Symbol"""
import sys, glob, importlib, pathlib, time
sys.path.insert(0, str(pathlib.Path(__file__).parent)); sys.path.insert(0, str(pathlib.Path(__file__).parent.parent))
from PIL import Image, ImageDraw
from stift import *
from schliff import lesen, malen, farben_ordnen
def laden():
    for f in sorted(pathlib.Path(__file__).parent.glob('f[0-9]*.py')): importlib.import_module(f.stem)
def fertig(name, art, n=16):
    a = ansicht(name, art); z = malen(farben_ordnen(lesen(a), n, nah=8)); p, q = a.load(), z.load()
    for y in range(a.height):
        for x in range(a.width):
            if p[x, y][3] == 254: q[x, y] = q[x, y][:3] + (254,)
    # Beim Zusammenlegen der Farben rutscht das Schwarz der Kontur manchmal um eine Stufe. Danach ist es überall wieder dasselbe
    S = {q[x, y][:3] for y in range(a.height) for x in range(a.width) if p[x, y][3] and p[x, y][:3] == SCHWARZ}
    for y in range(a.height):
        for x in range(a.width):
            if q[x, y][3] and q[x, y][:3] in S: q[x, y] = SCHWARZ + (q[x, y][3],)
    return z
if __name__ == '__main__':
    laden(); N = sys.argv[2:]; nur = '-v' in N; N = [n for n in N if n != '-v']; z = 5; sp = 6 if nur else 1; t = time.time()
    if nur:
        re = -(-len(N) // sp); im = Image.new('RGB', (sp * 330, re * 344), (222, 232, 224)); d = ImageDraw.Draw(im)
        for i, n in enumerate(N): g = fertig(n, 'vorn').resize((320, 320), 0); x, y = (i % sp) * 330 + 5, (i // sp) * 344 + 4; d.ellipse([x + 20, y + 268, x + 300, y + 322], fill=(196, 214, 200)); im.paste(g, (x, y), g); d.text((x + 4, y + 326), n, fill=(20, 20, 60))
    else:
        sp = 3; W = 64 * 4 * 2 + 200 + 24; re = -(-len(N) // sp); im = Image.new('RGB', (sp * W, re * 268), (222, 232, 224)); d = ImageDraw.Draw(im)
        for i, n in enumerate(N):
            X, Y = (i % sp) * W, (i // sp) * 268
            for j, a in enumerate(('vorn', 'hinten')): g = fertig(n, a); g = g.resize((256, 256), 0); im.paste(g, (X + 4 + j * 262, Y + 4), g)
            g = fertig(n, 'klein').resize((192, 192), 0); im.paste(g, (X + 528, Y - 6), g); g = fertig(n, 'symbol').resize((72, 72), 0); im.paste(g, (X + 560, Y + 188), g); d.text((X + 640, Y + 240), n, fill=(20, 20, 60))
    im.save(sys.argv[1]); print(len(N), 'Figuren', round(time.time() - t, 1), 's')
