"""Böden, Dinge und Häuser in ein Bild packen. Liefert (Bild, Verzeichnis) für KARTA in index.html"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from PIL import Image
import kacheln
try: import haeuser
except ImportError: haeuser = None
def packen(teile, breit=512):
    """Regalpacken: hohe zuerst"""
    x = y = hoch = 0; ort = {}
    for n, im in sorted(teile.items(), key=lambda t: (-t[1].height, -t[1].width, t[0])):
        if x + im.width > breit: x, y, hoch = 0, y + hoch, 0
        ort[n] = (x, y); x += im.width; hoch = max(hoch, im.height)
    A = Image.new('RGBA', (breit, y + hoch), (0, 0, 0, 0))
    for n, im in teile.items(): A.paste(im, ort[n])
    return A, ort
def kartenatlas():
    B = {'b_' + k: Image.fromarray(f().a).convert('RGBA') for k, f in kacheln.BODEN.items()}; D = {k: q['fn']() for k, q in kacheln.DING.items()}; Hs = {'h_' + k: f() for k, f in haeuser.HAUS.items()} if haeuser else {}
    A, ort = packen({**B, **D, **Hs}); V = dict(b={k[2:]: list(ort[k]) for k in B}, d={}, h={k[2:]: [*ort[k], *Hs[k].size] + ([haeuser.LEBEN[k[2:]]] if k[2:] in haeuser.LEBEN else []) for k in Hs})
    for k, im in D.items():
        q = kacheln.DING[k]; assert im.size == (q['w'], q['h']), (k, im.size); V['d'][k] = [*ort[k], q['w'], q['h'], q['ax']] + ([list(q['licht'])] if 'licht' in q else [])
    return A, V
if __name__ == '__main__': A, V = kartenatlas(); A.save(sys.argv[1]); print(A.size, len(V['d']), len(V['h']))
