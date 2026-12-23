"""Einheitlicher Feinschliff für alle Figuren (Ballmons, Trainer, Kartenfiguren).
Die Vorlagen stammen von vielen Zeichnern: 8 bis 138 Farben, Konturen von tiefschwarz bis hellbeige, mal glatt, mal gesprenkelt.
Danach haben alle eine dunkle, leicht getönte Kontur, höchstens 16 Farben, keine einzelnen Störpixel und einen ähnlichen Hell-Dunkel-Umfang."""
from PIL import Image
import colorsys
TINTE = (24, 20, 32)
hell = lambda q: (q[0] * 299 + q[1] * 587 + q[2] * 114) / 1000
def abstand(a, b):   # grob wahrnehmungsgerecht (redmean)
    r = (a[0] + b[0]) / 2; d = [a[i] - b[i] for i in range(3)]; return ((2 + r / 256) * d[0] ** 2 + 4 * d[1] ** 2 + (2 + (255 - r) / 256) * d[2] ** 2) ** .5
def lesen(im):
    im = im.convert('RGBA'); p = im.load(); return [[p[x, y][:3] if p[x, y][3] >= 128 else None for x in range(im.width)] for y in range(im.height)]
def malen(g):
    im = Image.new('RGBA', (len(g[0]), len(g)), (0, 0, 0, 0)); p = im.load()
    for y, z in enumerate(g):
        for x, q in enumerate(z):
            if q: p[x, y] = tuple(q) + (255,)
    return im
def farben_ordnen(g, n=16, nah=20):
    """Fast gleiche Farben zusammenlegen, dann die ähnlichsten Paare, bis höchstens n übrig sind."""
    C = {}
    for z in g:
        for q in z:
            if q: C[q] = C.get(q, 0) + 1
    gr = [[c, m, [c]] for c, m in C.items()]
    while len(gr) > 1:
        best = min(((abstand(gr[i][0], gr[j][0]) * (min(gr[i][1], gr[j][1]) ** .18), i, j) for i in range(len(gr)) for j in range(i)), key=lambda t: t[0])
        d, i, j = best
        if len(gr) <= n and abstand(gr[i][0], gr[j][0]) >= nah: break
        a, b = gr[i], gr[j]; gross = a if a[1] >= b[1] else b; m = a[1] + b[1]
        neu = tuple(round((a[0][k] * a[1] + b[0][k] * b[1]) / m) for k in range(3)); neu = tuple(round(gross[0][k] * .6 + neu[k] * .4) for k in range(3))
        gr[i] = [neu, m, a[2] + b[2]]; del gr[j]
    T = {c: k for k, _, l in gr for c in l}; return [[T[q] if q else None for q in z] for z in g]
def nachbarn(g, x, y, acht=False):
    H, W = len(g), len(g[0]); D = ((1, 0), (-1, 0), (0, 1), (0, -1)) + (((1, 1), (-1, 1), (1, -1), (-1, -1)) if acht else ())
    return [(x + a, y + b, g[y + b][x + a] if 0 <= x + a < W and 0 <= y + b < H else None) for a, b in D]
def stoerpixel(g, von=26, bis=150):
    """Einzelne Pixel, die zu keinem Nachbarn passen, bekommen die häufigste Nachbarfarbe. Augen und Glanzpunkte (sehr starker Kontrast) bleiben."""
    neu = [z[:] for z in g]
    for y, z in enumerate(g):
        for x, q in enumerate(z):
            if not q: continue
            nb = nachbarn(g, x, y, True); v = [c for _, _, c in nb if c]
            if len(v) < 8: continue
            d = [abstand(q, c) for c in v]
            if min(d) > von and max(d) < bis:
                c = max(set(v), key=lambda c: (v.count(c), -abstand(q, c)))
                if v.count(c) >= 3: neu[y][x] = c
    return neu
def kontur(g, ziel=(20, 38), mitte=True, grenze=256):
    """Äußerster Ring: dunkel und leicht im Farbton der Fläche dahinter. Dünne Teile (Fühler, Blitze) behalten ihre Farbe.
    Bei Menschen (grenze=120) werden nur vorhandene dunkle Linien angeglichen. Sonst verschwinden schmale Finger in der Kontur."""
    H, W = len(g), len(g[0]); rand = [[bool(g[y][x]) and any(c is None and (0 <= a < W and 0 <= b < H or b < H and mitte) for a, b, c in nachbarn(g, x, y)) for x in range(W)] for y in range(H)]
    neu = [z[:] for z in g]
    for y in range(H):
        for x in range(W):
            if not rand[y][x]: continue
            inn = [c for a, b, c in nachbarn(g, x, y, True) if c and not rand[b][a]]
            if not inn: continue
            q = g[y][x]
            if hell(q) > grenze: continue
            b = max(inn + [q], key=lambda c: (max(c) - min(c)) * (.4 + hell(c) / 255)); hh, s, v = colorsys.rgb_to_hsv(*(k / 255 for k in b))
            L = min(ziel[1], max(ziel[0], hell(q)));   # schwarz wird angehoben, hell wird abgedunkelt
            t = colorsys.hsv_to_rgb(hh, min(.75, s * .9 + .12), 1); f = L / max(1, hell([k * 255 for k in t])); neu[y][x] = tuple(min(255, round(k * 255 * f)) for k in t)
    return neu
def umfang(g, oben=212, hoch=1.2):
    """Trübe Figuren etwas aufhellen, damit alle denselben Hell-Dunkel-Umfang nutzen."""
    L = sorted(hell(q) for z in g for q in z if q and hell(q) > 45)
    if len(L) < 20: return g
    p = L[int(len(L) * .93)]; f = min(hoch, max(1, oben / p))
    if f < 1.02: return g
    def k(q):
        hh, s, v = colorsys.rgb_to_hsv(*(c / 255 for c in q)); w = min(1, max(0, (hell(q) - 20) / 60)); return tuple(round(c * 255) for c in colorsys.hsv_to_rgb(hh, min(1, s * (1 + .06 * w)), min(1, v * (1 + (f - 1) * w))))
    return [[k(q) if q else None for q in z] for z in g]
def tinte(g): return [[TINTE if q and hell(q) < 17 else q for q in z] for z in g]
def krumen(g):
    """Lose Einzelpixel ohne jeden Nachbarn weg."""
    return [[q if q and any(c for _, _, c in nachbarn(g, x, y, True)) else None for x, q in enumerate(z)] for y, z in enumerate(g)]
def schliff(im, n=16, klein=False, aufhellen=True, mensch=False):
    g = lesen(im); g = krumen(g); g = farben_ordnen(g, n)
    if not klein and not mensch: g = stoerpixel(g)
    if aufhellen: g = umfang(g)
    g = kontur(g, grenze=120 if mensch else 256); g = tinte(g); return malen(g)
def schliff_atlas(a):
    """Ballmon-Atlas: je Zeile vorn 64 x 64, hinten 64 x 64, zwei Symbole 24 x 24"""
    a = a.convert('RGBA'); z = Image.new('RGBA', a.size, (0, 0, 0, 0))
    for y in range(0, a.height, 64):
        for x, w, h, kl in ((0, 64, 64, False), (64, 64, 64, False), (128, 24, 24, True), (152, 24, 24, True)): z.paste(schliff(a.crop((x, y, x + w, y + h)), klein=kl), (x, y))
    return z
