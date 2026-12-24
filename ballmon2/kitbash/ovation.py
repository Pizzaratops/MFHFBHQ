"""Nummer 151: Ovi schlüpft. Ohne Vorlage gezeichnet, alles besteht aus einfachen Formen mit Licht von links oben und dunkler Kontur.
Aufruf: python3 -W ignore ovation.py [vorschau.png]   hängt Ovation als Zeile 151 an atlas_roh.png, danach einsetzen.py.
streifen() liefert die Bilder für die Szene, in der Ovi schlüpft (BILDER nennt die Reihenfolge)."""
import math, pathlib, sys
from PIL import Image, ImageDraw
HIER = pathlib.Path(__file__).parent; S = 64
H = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
LEDER = [H('#4a220e'), H('#74390f'), H('#8a4a20'), H('#a85e2c'), H('#c8803e')]
FELL = [H('#a8702a'), H('#d0963a'), H('#efbf5c'), H('#f9d88a'), H('#fff0c0')]
BAUCH = [H('#d8bc88'), H('#ecd6a8'), H('#fbeccb'), H('#fff6e0'), H('#ffffff')]
GLUT = [H('#ffd860'), H('#ffeb9c'), H('#fff8d8')]
W, W2, K, KONT, BRAUN, ROT, ZUNGE, WANGE, BALLEN = H('#fbf7ee'), H('#d8d0c0'), H('#241a22'), H('#2e140a'), H('#5a2c1c'), H('#7a1e22'), H('#f0787c'), H('#f2a07c'), H('#e08a64')
BILDER = 'wach zu riss1 riss2 riss3 oh blinzelt links rechts jubel hockt'.split()

# ---------- Formen: f(x, y) -> (drin, Licht -1..1, u, v) ----------
leer = lambda b=S, h=S: Image.new('RGBA', (b, h), (0, 0, 0, 0))
stufe = lambda l: 4 if l > .66 else 3 if l > .3 else 2 if l > -.2 else 1 if l > -.62 else 0
def ellipse(cx, cy, a, b):
    def f(x, y):
        u, v = (x + .5 - cx) / a, (y + .5 - cy) / b; return u * u + v * v <= 1, -(.45 * u + .82 * v), u, v
    return f
def schlauch(P, R):
    """Bogen durch drei Punkte mit eigener Dicke, für Arme, Beine und Schweif"""
    q = lambda t, a: (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * a[1] + t * t * a[2]
    B = [(q(i / 60, [p[0] for p in P]), q(i / 60, [p[1] for p in P]), q(i / 60, R), i / 60) for i in range(61)]
    def f(x, y):
        d, px, py, r, t = min((math.hypot(x + .5 - a, y + .5 - b) - r, a, b, r, t) for a, b, r, t in B)
        return d <= 0, -(.45 * (x + .5 - px) + .82 * (y + .5 - py)) / max(r, 1), t, 0
    return f
def haelfte(bx, by, win, lang, breit, fuss=1.0, licht=(.45, .85)):
    """halber Football: Bruchkante bei bx, by, Spitze in Richtung win (Grad, 90 = oben)"""
    c, s = math.cos(math.radians(win)), -math.sin(math.radians(win))
    def f(x, y):
        dx, dy = x + .5 - bx, y + .5 - by; t = (dx * c + dy * s) / lang; q = -dx * s + dy * c
        if not -.02 <= t < 1: return False, 0, 0, 0
        w = breit * (1 - max(0, t) ** 1.75) ** .82 * min(1, fuss + t * 1.9); n = q / max(w, 1)
        return abs(q) <= w, -(licht[0] * -s * n + licht[1] * c * n) - .06 + .3 * (1 - abs(n)), t, q
    return f
def teil(im, f, pal, farbe=None):
    """Form einfärben (farbe darf einzelne Stellen übermalen) und mit Kontur versehen"""
    M = {(x, y): q for y in range(im.height) for x in range(im.width) for q in [f(x, y)] if q[0]}
    for (x, y), (_, l, u, v) in M.items(): im.putpixel((x, y), farbe and farbe(x, y, l, u, v) or pal[stufe(l)])
    for x, y in M:
        if any((x + a, y + b) not in M for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): im.putpixel((x, y), KONT)
    return M
def punkte(im, P, c):
    for x, y in P:
        if 0 <= x < im.width and 0 <= y < im.height: im.putpixel((int(x), int(y)), c)
def streif(von, bis, ab=-.45): return lambda x, y, l, t, q: (W if l > ab else W2) if von < t < bis else None

# ---------- Ovi, der Ball ----------
def ball(riss=0, zu=False):
    """Augen und Mund sitzen wie bei der kleinen Figur im Spiel"""
    im = leer(); cx, cy, a, b = 32, 40, 25, 15
    def f(x, y):
        u, v = (x + .5 - cx) / a, (y + .5 - cy) / b
        return abs(u) < 1 and abs(v) <= (1 - abs(u) ** 1.75) ** .82, -(.35 * u + .9 * v) - abs(u) * .25 + .12, u, v
    teil(im, f, LEDER, lambda x, y, l, u, v: (W if l > -.45 else W2) if x - cx in (-21, -20, 19, 20) else None); d = ImageDraw.Draw(im)
    d.rectangle((31, 26, 32, 33), fill=W)
    for y in (27, 30, 33): d.line((28, y, 35, y), fill=W)
    for x0 in (16, 40):
        if zu: punkte(im, [(x0, 39), (x0, 40), (x0 + 1, 40), (x0 + 1, 41), *[(x0 + i, 42) for i in range(2, 6)], (x0 + 6, 41), (x0 + 6, 40), (x0 + 7, 40), (x0 + 7, 39)], K); continue
        punkte(im, [(x0 + i, 36 + j) for i in range(8) for j in range(8) if not (i in (0, 7) and j in (0, 7))], W)
        punkte(im, [(x0 + 2 + i, 38 + j) for i in range(4) for j in range(5) if (i, j) not in ((0, 0), (1, 0), (0, 1))], K)
    d.line((29, 46, 34, 46), fill=LEDER[0]); d.line((30, 47, 33, 47), fill=LEDER[0])
    z = [(32, 33), (33, 36), (31, 39), (34, 42), (36, 45), (34, 48), (37, 51), (35, 54)][:(0, 3, 5, 8)[riss]]
    if riss > 1: d.line([(31, 39), (28, 42), (26, 41)], fill=GLUT[0])
    if riss > 2: d.line([(34, 48), (29, 51), (26, 50)], fill=GLUT[0]); d.line([(36, 45), (39, 47), (42, 46)], fill=GLUT[0])
    if riss:
        for q, c in ((1, GLUT[0]), (0, GLUT[2])): d.line([(x + q, y) for x, y in z], fill=c)
    return im

# ---------- was drin war ----------
def kopf(im, cy, mund, augen='offen', blick=(1, 0)):
    cx = 32
    teil(im, ellipse(cx, cy, 12, 11), FELL, lambda x, y, l, u, v: BAUCH[min(4, stufe(l + .7))] if u * u * 1.5 + (v - .42) ** 2 * 3.2 < .62 and v > -.15 else None)
    for x0, dx in ((cx - 9, blick[0]), (cx + 3, blick[1])):
        y0 = cy - 4
        if augen == 'zu': punkte(im, [(x0, y0 + 3), (x0 + 1, y0 + 4), (x0 + 2, y0 + 5), (x0 + 3, y0 + 5), (x0 + 4, y0 + 4), (x0 + 5, y0 + 3)], K); continue
        if augen == 'froh': punkte(im, [(x0, y0 + 4), (x0 + 1, y0 + 3), (x0 + 2, y0 + 2), (x0 + 3, y0 + 2), (x0 + 4, y0 + 3), (x0 + 5, y0 + 4), (x0, y0 + 5), (x0 + 5, y0 + 5)], K); continue
        punkte(im, [(x0 + i, y0 + j) for i in range(6) for j in range(6) if not (i in (0, 5) and j in (0, 5))], W)
        punkte(im, [(x0 + 1 + dx + i, y0 + 1 + j) for i in range(3) for j in range(4) if (i, j) != (0, 0)], K)
    punkte(im, [(cx - 10, cy + 3), (cx - 9, cy + 3), (cx - 9, cy + 4), (cx + 8, cy + 3), (cx + 9, cy + 3), (cx + 8, cy + 4)], WANGE)
    punkte(im, [(cx - 1, cy + 2), (cx, cy + 2)], BRAUN)
    if mund == 'lacht':
        punkte(im, [(cx + i, cy + 4 + y) for y, (a, b) in enumerate([(-3, 2), (-3, 2)]) for i in range(a, b + 1)], ROT); punkte(im, [(cx + i, cy + 6 + y) for y, (a, b) in enumerate([(-2, 1), (-1, 0)]) for i in range(a, b + 1)], ZUNGE)
        punkte(im, [(cx - 4, cy + 3), (cx + 3, cy + 3)], BRAUN)
    elif mund == 'oh': punkte(im, [(cx + i, cy + 4 + y) for y, (a, b) in enumerate([(-1, 0), (-2, 1), (-2, 1), (-1, 0)]) for i in range(a, b + 1)], ROT)
    schopf(im, cy - 12)
def schopf(im, y):
    punkte(im, [(31, y), (32, y - 1), (33, y), (32, y), (30, y + 1), (34, y + 1), (32, y + 1), (31, y + 1), (33, y + 1)], FELL[3]); punkte(im, [(31, y - 1), (32, y - 2), (33, y - 1), (30, y), (34, y)], KONT)
def schale(im, bx, by, win, lang, breit, offen=5):
    """liegende Schalenhälfte: hinten die dunkle Öffnung mit hellem Rand, vorn das Leder mit gezackter Bruchkante"""
    c, s = math.cos(math.radians(win)), -math.sin(math.radians(win)); aussen = haelfte(bx, by, win, lang, breit)
    def pq(x, y): dx, dy = x + .5 - bx, y + .5 - by; return -(dx * c + dy * s), -dx * s + dy * c
    bogen = lambda q: math.sqrt(max(0, 1 - (q / (breit + .4)) ** 2))
    def oeffnung(x, y): p, q = pq(x, y); return bogen(q) > 0 and abs(p) <= offen * bogen(q), 0, p, q
    M = teil(im, oeffnung, LEDER, lambda x, y, l, p, q: H('#6a3414') if p > offen * .1 else H('#542710'))
    rand = {q for q in M if im.getpixel(q) == KONT}
    for x, y in M:
        if (x, y) not in rand and pq(x, y)[0] > offen * .25 and any((x + a, y + b) in rand for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): im.putpixel((x, y), LEDER[4])
    def leder(x, y):
        p, q = pq(x, y); b = bogen(q); zacke = abs((q + 45.5) % 7 - 3.5) / 3.5 * 5.6 - 2.2; r = aussen(x, y)
        return r[0] and -p >= (offen * b - zacke * min(1, b * b * 2.2)) * .55, *r[1:]
    teil(im, leder, LEDER, streif(.58, .67, -.35))
def geschluepft(augen='offen', blick=(1, 0)):
    """sitzt zwischen den beiden Schalenhälften"""
    im = leer(); schale(im, 20.5, 44.5, 200, 20.5, 14.5); schale(im, 43.5, 44.5, 340, 20.5, 14.5)
    teil(im, ellipse(32, 49, 8.5, 8.5), FELL, lambda x, y, l, u, v: BAUCH[min(4, stufe(l + .6))] if u * u * 1.9 + (v + .05) ** 2 * 1.5 < .62 else None)
    for x in (25, 39): teil(im, ellipse(x, 57.5, 4.6, 3), FELL)
    kopf(im, 32, 'oh', augen, blick)
    for x in (24.5, 39.5): teil(im, ellipse(x, 48, 2.9, 2.9), FELL)
    return im
def ohren(im, y=26.5, spreiz=13, hinten=False):
    for bx, win in ((24, 90 + spreiz), (40, 90 - spreiz)): teil(im, haelfte(bx, y, win, 25.5, 9.6, .5, (.8, .5)), LEDER, streif(.6, .69))
    if hinten: return
    d = round(y - 26.5)                                                # die Naht, von Hand gesetzt, damit sie sauber bleibt
    for j in range(12, 23):
        x = 22 if j > 19 else 21 if j > 15 else 20; q = [0] + ([-2, -1, 1, 2] if j in (13, 16, 19, 22) else [])
        punkte(im, [(x + k, j + d) for k in q] + [(63 - x - k, j + d) for k in q], W)
def glieder(im, hoch, d=0):
    for q in (-1, 1): teil(im, schlauch([(32 + q * 5, 52 + d), (32 + q * 8, 56 + d * .5), (32 + q * 11, 58.4)], [4.6, 3.8, 3.4]), FELL)
    for q in (-1, 1):
        teil(im, schlauch([(32 + q * 7, 45 + d), (32 + q * 16, 45 + d), (32 + q * 18.5, 35)] if hoch else [(32 + q * 7, 46 + d), (32 + q * 14, 49 + d), (32 + q * 18, 42 + d)], [3.4, 3.2, 3.2]), FELL)
SCHWEIF = lambda x, y, l, u, v: LEDER[stufe(l)] if u > .7 else W if u > .6 else None
def ovation(hoch=True):
    """Die Schalenhälften sind jetzt die Ohren. hoch: beide Arme oben, sonst geht es gerade in die Hocke"""
    im = leer(); d = 0 if hoch else 2
    teil(im, schlauch([(37, 50 + d), (52, 57), (54, 44 + d)], [4.2, 4.6, 1]), FELL, SCHWEIF); ohren(im, 26.5 + d); glieder(im, hoch, d)
    teil(im, ellipse(32, 47.5 + d, 9.5, 9), FELL, lambda x, y, l, u, v: BAUCH[min(4, stufe(l + .6))] if u * u * 1.9 + (v - .1) ** 2 * 1.5 < .62 else None)
    if hoch: punkte(im, [(int(32 + q * 18.5) + a, 34 + b) for q in (-1, 1) for a in (-1, 0) for b in (0, 1)], BALLEN)
    kopf(im, 32 + d, 'lacht', 'offen' if hoch else 'froh'); return im
def ovation_hinten():
    im = leer(); glieder(im, True); teil(im, ellipse(32, 47.5, 9.5, 9), FELL); teil(im, ellipse(32, 32, 12, 11), FELL); schopf(im, 20); ohren(im, 27.5, 13, True)
    teil(im, schlauch([(32, 53), (13, 62), (12, 45)], [4.4, 4.8, 1]), FELL, SCHWEIF)
    B = leer(); B.paste(im.crop((0, 0, S, S - 10)), (0, 10)); return B      # tiefer, sonst verschwinden die Ohren hinter dem Kasten des anderen
def symbol():
    """zweimal 24 x 24: Augen auf, Augen zu"""
    B = leer(48, 24)
    for n in (0, 1):
        im = leer(24, 24)
        for bx, win in ((8, 103), (16, 77)): teil(im, haelfte(bx, 11, win, 11.2, 4.4, .55, (.8, .5)), LEDER, streif(.5, .68))
        teil(im, ellipse(12, 15.5, 7.6, 7), FELL, lambda x, y, l, u, v: BAUCH[min(4, stufe(l + .7))] if u * u * 1.4 + (v - .5) ** 2 * 3 < .6 and v > 0 else None)
        for x0 in (7, 14):
            if n: punkte(im, [(x0, 15), (x0 + 1, 16), (x0 + 2, 15)], K)
            else: punkte(im, [(x0 + i, 13 + j) for i in range(3) for j in range(4)], W); punkte(im, [(x0 + 1, 14), (x0 + 1, 15), (x0 + 1, 16), (x0 + (2 if x0 == 7 else 0), 15), (x0 + (2 if x0 == 7 else 0), 14), (x0 + (2 if x0 == 7 else 0), 16)], K)
        punkte(im, [(11, 17), (12, 17)], BRAUN); punkte(im, [(11, 19), (12, 19)], ROT); B.paste(im, (n * 24, 0))
    return B
def bilder():
    return dict(wach=ball(), zu=ball(zu=True), riss1=ball(1), riss2=ball(2), riss3=ball(3), oh=geschluepft(), blinzelt=geschluepft('zu'), links=geschluepft(blick=(-1, -1)), rechts=geschluepft(blick=(1, 1)), jubel=ovation(), hockt=ovation(False))
def streifen(feinschliff=None):
    B = bilder(); A = leer(S * len(BILDER))
    for i, n in enumerate(BILDER): A.paste(feinschliff(B[n]) if feinschliff else B[n], (i * S, 0))
    return A
def zeile():
    Z = leer(176, S); Z.paste(ovation(), (0, 0)); Z.paste(ovation_hinten(), (64, 0)); Z.paste(symbol(), (128, 0)); return Z
if __name__ == '__main__':
    P = HIER / 'atlas_roh.png'; alt = Image.open(P).convert('RGBA').crop((0, 0, 176, 150 * S)); A = leer(176, 151 * S); A.paste(alt, (0, 0)); A.paste(zeile(), (0, 150 * S))
    if len(sys.argv) > 1:
        from schliff import schliff
        T = [*[schliff(q, n=24) for q in bilder().values()], schliff(ovation_hinten(), n=24)]; Z = 6; V = Image.new('RGB', (4 * (S * Z + 8), -(-len(T) // 4) * (S * Z + 8) + 24 * Z), '#dcebc8')
        for i, t in enumerate(T): g = t.resize((S * Z, S * Z), Image.NEAREST); V.paste(g, (i % 4 * (S * Z + 8), i // 4 * (S * Z + 8)), g)
        g = symbol().resize((48 * Z, 24 * Z), Image.NEAREST); V.paste(g, (0, V.height - 24 * Z), g); V.save(sys.argv[1]); print(V.size)
    else: A.save(P); print('Atlas', A.size)
