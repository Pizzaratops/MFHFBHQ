"""Ballmons 95 bis 150 (v33): Vorlagen aus Tuxemon (CC BY-SA 4.0) umfärben, Stirnband der Region anlegen, als Rohzeilen an atlas_roh.png hängen.
Aufruf: python3 -W ignore neue.py [vorschau.png]   danach einsetzen.py. Mehrfach aufrufbar, die ersten 94 Zeilen bleiben unberührt.
Braucht den Tuxemon-Checkout unter /tmp/tux (siehe ../../ballmon/kitbash/kit.py)."""
import sys, pathlib
from PIL import Image
HIER = pathlib.Path(__file__).parent; ALT = HIER.parent.parent / 'ballmon' / 'kitbash'
sys.path.insert(0, str(ALT))
from kit import *
exec((ALT / 'kb2.py').read_text().split('def band(')[0].split('from kit import *', 1)[1])
def band(im, x0, x1, y, cols, ends=2):
    """Stirnband: fünf Zeilen, folgt der Figur, Enden dunkler"""
    for x in range(x0, x1 + 1):
        for i, c in enumerate(cols):
            if not op(im, x, y + i): continue
            if 0 < i < 4 and (x - x0 < ends or x1 - x < ends): c = cols[-2]
            P(im, [(x, y + i)], c)
RED = [H('#4a0e10'), H('#f05a50'), H('#f8f6ee'), H('#c42a2a'), H('#4a0e10')]; HAF = [H('#0e2050'), H('#7ab4f4'), H('#f8f8f0'), H('#2f6fd0'), H('#0e2050')]
FUR = [H('#201818'), H('#ffb060'), H('#fff0c8'), H('#e86a18'), H('#201818')]; NL = [H('#0e3030'), H('#7af0c8'), H('#f8f8f0'), H('#28b890'), H('#0e3030')]
NE = [H('#1a0828'), H('#ff6ad8'), H('#f8f8ff'), H('#30d8f0'), H('#1a0828')]; OL = [H('#2a1408'), H('#f89020'), H('#f8d048'), H('#f89020'), H('#2a1408')]
def dreh(von, bis, nach, s=1, v=1, ab=.12):
    def f(x, y, p):
        h, a, b = hsv(p)
        if a > ab and von <= h <= bis: return rgb(nach + (h - (von + bis) / 2) * .35, a * s, b * v)
    return f
def beide(fn):
    g = lambda f, b: (remap(f, fn), remap(b, fn)); g.symbol = fn; return g   # dasselbe auch für das kleine Symbol
def baender(farben, vorn, hinten=None):
    def fn(f, b):
        f, b = f.copy(), b.copy()
        if vorn: band(f, *vorn, farben)
        if hinten: band(b, *hinten, farben, ends=0)
        return f, b
    return fn
def kette(*fs):
    def fn(f, b):
        for q in fs: f, b = q(f, b)
        return f, b
    return fn
def spiegel(im): return im.transpose(Image.FLIP_LEFT_RIGHT)
def tiefer(im, n):
    z = Image.new('RGBA', im.size, (0, 0, 0, 0)); z.paste(im, (0, n)); return z

# ---- einzelne Eingriffe ----
def leder(x, y, p):
    h, s, v = hsv(p)
    if v < .2: return None
    if s < .06 and v > .9: return H('#f6e6cc')
    if (h < 30 or h > 330) and s < .32: return rgb(20, .66, v * .8)
    if s > .5: return H('#f29a8a')
    return rgb(20, .6, v * .62)
def ferkel(f, b):
    """Leder statt rosa Haut, Naht auf Bauch und Rücken: ein Ferkel, das aussieht wie das, woraus Bälle früher waren"""
    f, b = remap(f, leder), remap(b, leder); W, D = H('#fbf7ee'), H('#7a3a1c')
    for cx in (25, 37): P(f, [(cx - 2, 28), (cx - 1, 28), (cx - 2, 29), (cx - 1, 29), (cx + 1, 32)], W)
    for y in range(41, 53):
        for x in range(27, 35):
            if op(f, x, y) and hsv(f.getpixel((x, y)))[2] > .85: P(f, [(x, y)], H('#c87a48'))
    P(f, [(31, y) for y in range(42, 52)], W)
    for y in (43, 45, 47, 49): P(f, [(30, y), (32, y)], W)
    P(b, [(24, y) for y in range(20, 32)], W)
    for y in (21, 23, 25, 27, 29): P(b, [(23, y), (25, y)], W)
    return f, b
ferkel.symbol = leder
def blasen(f, b):
    def q(x, y, p):
        h, s, v = hsv(p)
        if s < .2 and v > .6: return H('#cfeeff') if v > .85 else H('#86c4ec')
    return remap(f, q), remap(b, q)
def maske(y0, y1, x0, x1):
    def q(im, a):
        X0, X1, Y0, Y1 = a; px = im.load(); g = im.copy()
        for y in range(Y0, Y1 + 1):
            for x in range(X0, X1 + 1):
                if op(g, x, y) and hsv(g.getpixel((x, y)))[2] < .24:
                    rand = any(not op(g, x + dx, y + dy) or hsv(g.getpixel((x + dx, y + dy)))[2] >= .24 for dx, dy in ((0, 1), (0, -1), (1, 0), (-1, 0)))
                    px[x, y] = H('#5a2008') if rand and (y in (Y0, Y1) or not op(g, x, y - 1) or not op(g, x, y + 1)) else H('#e86a18') if (y + Y0) % 3 else H('#ffb060')
        return im
    return q, (x0, x1, y0, y1)
def waschbaer(vorn, hinten):
    def fn(f, b):
        f, b = f.copy(), b.copy()
        for im, a in ((f, vorn), (b, hinten)):
            if a: q, k = maske(*a); q(im, k)
        return f, b
    fn.symbol = lambda x, y, p: H('#e86a18') if hsv(p)[2] < .26 and 7 <= y <= 14 and 3 < x % 24 < 20 else None
    return fn
def kabel(rot=None):
    """Neonis: das Kabel bekommt Violett, die Glut Pink, die Funken Cyan"""
    def q(x, y, p):
        h, s, v = hsv(p)
        if s > .45 and (h < 20 or h > 340): return rgb(318, .72, min(1, v * 1.35 + .1))
        if s < .15 and .12 < v < .34: return rgb(268, .5, v * 1.35)
        if .03 < s and 150 < h < 220 and v > .7: return H('#5ae8f8')
        if 40 < h < 70 and v > .7: return H('#ff6ad8')
    return beide(q)
def oel(x, y, p):
    """Schwarz wie Rohöl mit petrolfarbenem Schimmer, die Flammen bleiben"""
    h, s, v = hsv(p)
    if 140 <= h <= 330 or s < .14: return rgb(190 if v > .55 else 215 if v > .35 else 250, .55 if v > .55 else .45, v * (.62 if v > .55 else .5))
def weizen(x, y, p):
    h, s, v = hsv(p)
    if h < 34 and s > .55 and v > .3: return rgb(40, .82, min(1, v * 1.12 + .08))
def schimmel(x, y, p):
    """Rennahn: heller Leib, Mähne wie Wind"""
    h, s, v = hsv(p)
    if 85 <= h <= 175 and s > .2: return rgb(198, min(.75, s * .8), min(1, v * 1.12))
    if h < 60 and s > .12: return rgb(214 if v < .62 else 40, .2 if v < .62 else s * .28, min(1, v * 1.06 + .06))
def graupel(f, b):
    """Die Steine, auf denen es schwebt, werden zu Eiskörnern"""
    def q(x, y, p):
        if y > 41:
            v = hsv(p)[2]; return H('#e8f8ff') if v > .72 else H('#9ad4f4') if v > .5 else H('#3a6a9a')
    return remap(f, q), b
def kupfer(x, y, p):
    """Wächter des Erzes: glühende Lava, Beine aus Kupfer"""
    h, s, v = hsv(p)
    if (h < 55 or h > 345) and s > .13:
        if y < 30: return rgb(h * .8 + 6, min(.95, s * 1.9), min(1, v * 1.08))
        return rgb(22, min(.72, s * 1.5 + .16), v * .88)
def kopfsymbol(f, x, y):
    """Vorlage ohne Symbol: Kopf aus dem großen Bild ausschneiden, zweites Bild ein Pixel tiefer"""
    z = Image.new('RGBA', (48, 24), (0, 0, 0, 0)); k = f.crop((x, y, x + 24, y + 24)); z.paste(k, (0, 0)); z.paste(k.crop((0, 0, 24, 23)), (24, 1)); return z
def ohne_augen(im):
    def q(x, y, p):
        h, s, v = hsv(p)
        if y < 24 and s > .5 and 180 < h < 220: return rgb(h, .25, .62)
    return remap(im, q)

# Reihenfolge = Reihenfolge der Bilder im Spiel (AK) und der neuen Einträge. (Schlüssel, Tuxemon-Vorlage, Eingriff)
NEU = [
    # Route 1
    ('purzw', 'tumbleworm', baender(RED, (24, 38, 23), (26, 48, 31))), ('purzh', 'tumblebee', baender(RED, (23, 43, 24), (22, 43, 24))), ('ferkel', 'cochini', ferkel),
    # Route 2
    ('heiter', 'bumbulus', None), ('gewitt', 'nimbulex', None), ('steinh', 'boxorox', baender(RED, (25, 47, 4), (18, 44, 24))),
    # Route 3
    ('koil', 'gupphish', blasen), ('koin', 'gupphire', None), ('koiser', 'golnagi', None), ('piksel', 'poinchin', None), ('piksau', 'saurchin', None), ('schmoll', 'uglip', baender(HAF, (17, 43, 17), (4, 60, 44))),
    # Route 4
    ('ziegw', 'imbrickcile', None), ('mauer', 'bricgard', baender(FUR, (8, 58, 25), (0, 63, 40))), ('klinker', 'brickhemoth', baender(FUR, (4, 28, 7), (38, 60, 37))), ('stibitz', 'pickoon', waschbaer((19, 28, 22, 47), (22, 37, 12, 52))), ('klaub', 'raccscal', waschbaer((8, 21, 22, 51), (8, 26, 0, 63))),
    # Route 5
    ('kohlr', 'cohldrabi', baender(NL, (24, 46, 33), (8, 50, 46))), ('kohlo', 'lettice', baender(NL, (27, 40, 42), None)), ('kohli', 'frostuce', baender(NL, (22, 41, 18), None)), ('bueff', 'ruffalo', baender(NL, (10, 29, 31), (26, 47, 40))), ('graupel', 'grimachin', graupel), ('eistig', 'tigrock', None),
    # Route 6
    ('steckl', 'pythwire', kabel()), ('kurz', 'sockeserp', kabel()), ('ourov', 'ouroboutlet', kabel()), ('tuerch', 'woodoor', baender(NE, (19, 44, 12), (0, 63, 20))), ('tuerst', 'blasdoor', beide(lambda x, y, p: (H('#ff6ad8') if hsv(p)[2] > .7 else H('#c02a98')) if 20 < hsv(p)[0] < 60 and hsv(p)[1] > .5 else H('#30d8f0') if hsv(p)[1] > .5 and (hsv(p)[0] < 20 or hsv(p)[0] > 340) else None)),
    # Route 7
    ('kakt', 'hoodoll', baender(OL, (16, 48, 23), (0, 63, 42))), ('sagur', 'wolololl', baender(OL, (28, 45, 24), None)), ('ems', 'scarlant', None), ('ameis', 'shull', None), ('amaj', 'myrmison', None), ('baob', 'baoby', None), ('giraf', 'baobaraffe', None),
    # Free Agents: seit dem Heist unterwegs
    ('tukan', 'toucanary', None), ('tukano', 'raptoucan', None), ('zitter', 'tetrchimp', None), ('volt', 'apeoro', None),
    # Vielper und was daraus wird
    ('vielp', 'vivipere', baender(RED, (24, 42, 25), (2, 60, 34))), ('staubv', 'vividactil', baender(RED, (15, 32, 43), None)), ('flutv', 'vivisource', baender(HAF, (30, 41, 34), None)), ('stahlv', 'viviteel', baender(FUR, (35, 52, 25), None)), ('frostv', 'vivitrans', baender(NL, (31, 45, 31), None)),
    ('voltv', 'vivitron', baender(NE, (8, 30, 34), None)), ('glutv', 'vivicinder', baender(OL, (35, 51, 37), None)), ('gruenv', 'viviphyta', None),
    # Legendär
    ('rennahn', 'equill', beide(schimmel)), ('schubahn', 'snarlon', None), ('purzahn', 'altie', None), ('bracho', 'brachifor', beide(weizen)), ('atlan', 'weedlantis', None), ('vulkan', 'eruptibus', beide(kupfer)), ('quetz', 'qetzlrokilus', beide(oel)),
    ('optimat', 'mk01_omega', lambda f, b: (f, tiefer(ohne_augen(spiegel(f)), 5))), ('penum', 'asudopt', lambda f, b: (f, tiefer(spiegel(f), 12))),
]
def bauen():
    A = Image.new('RGBA', (176, 64 * len(NEU)), (0, 0, 0, 0))
    for i, (k, n, fn) in enumerate(NEU):
        s = Image.open(B + n + '-sheet.png').convert('RGBA'); f, b, ic = s.crop((0, 0, 64, 64)), s.crop((64, 0, 128, 64)), s.crop((0, 64, 48, 88))
        if fn: f, b = fn(f, b); ic = remap(ic, fn.symbol) if hasattr(fn, 'symbol') else ic
        if k == 'optimat': ic = kopfsymbol(f, 14, 6)
        A.paste(f, (0, i * 64)); A.paste(b, (64, i * 64)); A.paste(ic, (128, i * 64))
    return A
if __name__ == '__main__':
    N = bauen(); P_ = HIER / 'atlas_roh.png'; alt = Image.open(P_).convert('RGBA').crop((0, 0, 176, 94 * 64)); Z = Image.new('RGBA', (176, alt.height + N.height), (0, 0, 0, 0)); Z.paste(alt, (0, 0)); Z.paste(N, (0, alt.height)); Z.save(P_); print(len(NEU), 'neue Zeilen, Atlas', Z.size)
