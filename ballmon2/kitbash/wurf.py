"""Wurfbewegung der Spielfigur von hinten. Der Körper kommt aus figuren.ich() (Tuxemon adventurer, CC BY-SA 4.0),
der rechte Arm wird für jede Haltung neu gezeichnet: Ober- und Unterarm als Pixelformen mit denselben Farben, Kontur und Lichtkante, dazu Handschuh.
Aufruf: python3 wurf.py ZIEL.png   → Bilder nebeneinander, vergrößert"""
from PIL import Image
import math, sys
import figuren
from figuren import h
X0, Y0, B, H = 14, 16, 108, 100   # Rand links und oben, Bildgröße. Der Körper beginnt bei (X0, Y0), das ist Zeile 6 der Vorlage
C = {k: h(v)[:3] for k, v in dict(W='0b001f', X='49465a', r='231f3e', g='883a14', n='b46a33', i='f3c6ad', p='fee3c7', m='dfa57b', q='4f7ad0', l='3458a8', h='1e3470', a='f2a048', c='c9782c', w='ffffff', k='14141c', o='e8742a', O='ffa860', d='b8501a').items()}
def koerper():
    """Vorlage ohne rechten Arm, Brust und Seite darunter ergänzt"""
    im = figuren.ich().crop((0, 6, 64, 90)); p = im.load(); y0 = 6
    # Brustlinie je Zeile (Vorlagenzeilen)
    L = {43: 40, 44: 41, 45: 42, 46: 42, 47: 43, 48: 43}
    for y in range(49, 76): L[y] = 43 if y < 54 else 42 if y < 58 else 41 if y < 62 else 40 if y < 65 else 39 if y < 69 else 38 if y < 74 else 37
    for y in range(42, 76):
        links = 41 if y == 42 else 35 if y == 43 else 34 if y == 44 else 31 if y < 57 else 30 if y < 59 else 31
        for x in range(links, 64):
            Y = y - y0
            if y == 42: p[x, Y] = (0, 0, 0, 0); continue
            if x > L[y]: p[x, Y] = (0, 0, 0, 0)
            elif x == L[y]: p[x, Y] = C['h'] + (255,)
            else: p[x, Y] = C['l' if x > L[y] - 5 or y > 58 and x > 32 or y > 64 else 'q'] + (255,)
    for y in (57, 58): p[30, y - y0] = C['g'] + (255,)
    return im
def neigen(im, s):
    """Körper zeilenweise neigen: oben s Punkte, unten 0. Ergebnis im breiten Bild"""
    z = Image.new('RGBA', (B, H), (0, 0, 0, 0))
    for y in range(im.height):
        z.alpha_composite(im.crop((0, y, im.width, y + 1)), (X0 + round(s * (1 - y / (im.height - 1))), Y0 + y))
    return z
def arm(z, S, w1, l1, w2, l2, sr=7.6, r=(6.2, 5.8, 5.0, 4.1), licht=(-.62, -.78), aermel=.62):
    """Arm von der Schulter S: Oberarm Richtung w1 (Grad, 0 = rechts, 90 = unten), Unterarm Richtung w2. Liefert Handgelenk und Richtung"""
    R = math.radians; E = (S[0] + l1 * math.cos(R(w1)), S[1] + l1 * math.sin(R(w1))); G = (E[0] + l2 * math.cos(R(w2)), E[1] + l2 * math.sin(R(w2))); p = z.load()
    def kapsel(P, Q, ra, rb):
        dx, dy = Q[0] - P[0], Q[1] - P[1]; n = dx * dx + dy * dy or 1
        def f(x, y):
            t = max(0, min(1, ((x - P[0]) * dx + (y - P[1]) * dy) / n)); ax, ay = P[0] + t * dx, P[1] + t * dy; rr = ra + (rb - ra) * t; d = math.hypot(x - ax, y - ay); return d / rr, t, ((x - ax) * licht[0] + (y - ay) * licht[1]) / rr
        return f
    def male(teile, farbe):
        M = {}
        for y in range(-4, H + 4):
            for x in range(-4, B + 4):
                b = min((f(x + .5, y + .5) + (i,) for i, f in enumerate(teile)), key=lambda q: q[0])
                if b[0] <= 1: M[x, y] = b
        for (x, y), b in M.items():
            if 0 <= x < B and 0 <= y < H:
                rand = any((x + a, y + c) not in M for a, c in ((1, 0), (-1, 0), (0, 1), (0, -1))); p[x, y] = C[farbe(b, rand)] + (255,)
    male([kapsel(S, E, r[0], r[1]), kapsel(E, G, r[2] + .4, r[3])], lambda b, rand: ('n' if b[2] > .15 else 'g') if rand else 'p' if b[2] > .52 else 'm' if b[2] < -.12 else 'i')
    # Ärmel mit dunklem Saum
    Q = (S[0] + (E[0] - S[0]) * aermel, S[1] + (E[1] - S[1]) * aermel); L = math.hypot(Q[0] - S[0], Q[1] - S[1]); nx, ny = (Q[0] - S[0]) / L, (Q[1] - S[1]) / L; M = {}
    f = kapsel(S, Q, sr, sr - .6)
    for y in range(-4, H + 4):
        for x in range(-4, B + 4):
            b = f(x + .5, y + .5); u = (x + .5 - S[0]) * nx + (y + .5 - S[1]) * ny
            if b[0] <= 1 and u <= L: M[x, y] = (b, L - u)
    for (x, y), (b, u) in M.items():
        if 0 <= x < B and 0 <= y < H:
            rand = any((x + a, y + c) not in M for a, c in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            if u < 4.6: k = 'W' if rand or u > 3.6 else 'r' if b[2] < -.1 else 'X'
            else: k = 'h' if rand else 'l' if b[2] < -.05 else 'q'
            p[x, y] = C[k] + (255,)
    return G
def stempel(z, x0, y0, zeilen):
    p = z.load()
    for j, t in enumerate(zeilen):
        for i, q in enumerate(t):
            x, y = x0 + i, y0 + j
            if q != '.' and 0 <= x < B and 0 <= y < H: p[x, y] = C[q] + (255,)
# Hände als kleine Pixelbilder. Ankerpunkt = Mitte des Handgelenks
HALTEN = (9, 18, ['........kkkkkk......', '......kkOOOwwokk....', '.....kOOOOwwooook...', '....kOOOOOwwoooook..', '....kOOOOOwwoooodk..', '...gppOOOOwwoooodk..', '..gpiiggOOwwgggodk..', '..gpiimWggWgpiigk...', '..gWXXXWpigppiimg...', '...WXXXXWimWiimg....', '...WXXXXXWWXrmg.....', '...WXXXXXXrrrW......', '...WXXXXXrrrrW......', '....WXXXXrrrW.......', '....WWWWWWWWW.......', '....WaaaaaccW.......', '....WaaaaaccW.......', '....WWWWWWWWW.......'])
LOCKER = (4, 4, ['.....WWWW........', '....WaaaWWW......', '...WaaaaWXXWW....', '..WaaaacWXXXXW...', '.WaaaacWXXXXXrW..', '.WWaaccWXXXXrrrW.', '..WWccWXXXXrrrrW.', '...WWWXXXXrrrrrW.', '....gWXXXrrrrrWg.', '...gpiWXrrrrWWpg.', '...giimWrrWWppiig', '...ggimgWWpigiimg', '....gimgppimgimg.', '.....ggggiimggmg.', '........giimg.gg.', '.........ggg.....'])
def hand(z, G, st, dreh=0):
    ax, ay, t = st; w = max(map(len, t)); im = Image.new('RGBA', (w, len(t)), (0, 0, 0, 0)); p = im.load()
    for j, r in enumerate(t):
        for i, q in enumerate(r):
            if q != '.': p[i, j] = C[q] + (255,)
    if dreh: im = drehen(im, dreh, ax, ay); ax = ay = 24
    x, y = round(G[0] - ax), round(G[1] - ay); im = im.crop((max(0, -x), max(0, -y), im.width, im.height)); z.alpha_composite(im, (max(0, x), max(0, y))); return z
def form(z, teile, farbe):
    """Formen aus runden Stäben (P, Q, ra, rb) malen. farbe(rand, licht, t) nennt die Farbe je Punkt"""
    M = {}; p = z.load()
    for y in range(-2, H + 2):
        for x in range(-2, B + 2):
            for P, Q, ra, rb in teile:
                dx, dy = Q[0] - P[0], Q[1] - P[1]; n = dx * dx + dy * dy or 1; t = max(0, min(1, ((x + .5 - P[0]) * dx + (y + .5 - P[1]) * dy) / n)); ax, ay = x + .5 - P[0] - t * dx, y + .5 - P[1] - t * dy; r = ra + (rb - ra) * t
                if math.hypot(ax, ay) <= r: M[x, y] = ((-.62 * ax - .78 * ay) / r, t)
    for (x, y), (l, t) in M.items():
        if 0 <= x < B and 0 <= y < H: p[x, y] = C[farbe(any((x + a, y + b) not in M for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))), l, t)] + (255,)
def offene_hand(z, G, w):
    """Hand nach dem Loslassen: vier gespreizte Finger, Daumen nach unten, halber Handschuh"""
    pol = lambda P, a, l: (P[0] + l * math.cos(math.radians(a)), P[1] + l * math.sin(math.radians(a)))
    haut = lambda r, l, t: ('n' if l > .1 else 'g') if r else 'p' if l > .1 else 'i' if l > -.35 else 'm'; stoff = lambda r, l, t: 'W' if r else 'X' if l > -.05 else 'r'
    K = pol(G, w, 9.5)
    for o, dw, ln in ((-4.6, -34, 8.5), (-1.7, -12, 9.8), (1.3, 7, 9.2), (4.2, 27, 7.6)):
        P = pol(K, w + 90, o); form(z, [(P, pol(P, w + dw, ln), 2.1, 1.9)], haut); form(z, [(P, pol(P, w + dw, 1.6), 2.2, 2.1)], stoff)
    D = pol(pol(G, w, 5), w + 90, 4); form(z, [(D, pol(D, w + 74, 6.6), 2.3, 1.9)], haut)
    form(z, [(pol(G, w, 4.5), pol(G, w, 9.2), 5.2, 5.6)], stoff); form(z, [(D, pol(D, w + 74, 1.2), 2.4, 2.3)], stoff)
    a, b = pol(G, w - 90, 3.6), pol(G, w + 90, 3.6); form(z, [(a, b, 2.4, 2.4)], lambda r, l, t: 'W' if r else 'a' if t < .62 else 'c')
def schweif(z, S, w0, w1, r, dick):
    """Bewegungsbogen hinter der Hand: läuft nach hinten spitz aus. Liegt unter der Figur"""
    q = Image.new('RGBA', z.size, (0, 0, 0, 0)); p = q.load()
    for y in range(H):
        for x in range(B):
            X, Y = x + .5 - S[0], y + .5 - S[1]; a = math.degrees(math.atan2(Y, X)); k = (a - w0) / (w1 - w0)
            if 0 <= k <= 1 and abs(math.hypot(X, Y) - r) <= dick * k ** .8: p[x, y] = (255, 255, 255, 235 if abs(math.hypot(X, Y) - r) < dick * k * .45 else 130)
    q.alpha_composite(z); return q
def doppelt(g):
    """Scale2x: verdoppeln mit runden Kanten"""
    H_, W_ = len(g), len(g[0]); o = [[None] * (2 * W_) for _ in range(2 * H_)]
    for y in range(H_):
        for x in range(W_):
            m = g[y][x]; b = g[y - 1][x] if y else None; d = g[y][x - 1] if x else None; f = g[y][x + 1] if x < W_ - 1 else None; u = g[y + 1][x] if y < H_ - 1 else None; k = b != u and d != f
            o[2 * y][2 * x] = d if k and d == b else m; o[2 * y][2 * x + 1] = f if k and b == f else m; o[2 * y + 1][2 * x] = d if k and d == u else m; o[2 * y + 1][2 * x + 1] = f if k and u == f else m
    return o
def drehen(im, w, cx, cy, G=48):
    p = im.load(); g = [[p[x, y][:3] if p[x, y][3] > 40 else None for x in range(im.width)] for y in range(im.height)]; q = doppelt(doppelt(g)); z = Image.new('RGBA', (G, G), (0, 0, 0, 0)); o = z.load(); c, s = math.cos(math.radians(w)), math.sin(math.radians(w))
    for y in range(G):
        for x in range(G):
            X, Y = x + .5 - G / 2, y + .5 - G / 2; u, v = X * c + Y * s + cx, -X * s + Y * c + cy; i, j = int(u * 4), int(v * 4)
            if u >= 0 and v >= 0 and j < len(q) and i < len(q[0]) and q[j][i]: o[x, y] = q[j][i] + (255,)
    return z
def bilder():
    """Griff zum Gürtel, Ausholen, Schwung über den Kopf, Wurf, Ausschwingen"""
    from schliff import schliff
    K = koerper(); V = []
    def S(s): return X0 + 37 + s * (1 - 43 / 83), Y0 + 43
    for n, (s, w1, l1, w2, l2) in enumerate(((-2, 122, 19, 172, 17), (-5, 188, 22, -100, 21), (1, -72, 17, -34, 17), (5, -28, 18, -24, 20), (8, 30, 18, 52, 20))):
        # Hand und Kapsel kommen erst nach dem Feinschliff dazu, das Spiel tauscht die drei Kapselfarben O, o, d gegen die Farbe des Ballmons
        z = neigen(K, s); G = arm(z, S(s), w1, l1, w2, l2); z = schliff(z, n=26, aufhellen=False, mensch=True)
        if n == 3: offene_hand(z, G, w2)
        else: hand(z, G, *((HALTEN, -90), (HALTEN, 0), (HALTEN, 56), None, (LOCKER, 0))[n])
        if n == 2: z = schweif(z, S(s), -142, -62, 44, 5)
        if n == 3: z = schweif(z, S(s), -88, -34, 52, 2.6)
        V.append(z)
    return V
def streifen():
    """Alle Bilder nebeneinander, so kommt es ins Spiel"""
    V = bilder(); z = Image.new('RGBA', (B * len(V), H), (0, 0, 0, 0))
    for i, v in enumerate(V): z.paste(v, (i * B, 0))
    return z
if __name__ == '__main__':
    V = [neigen(figuren.ich().crop((0, 6, 64, 90)), 0)] + bilder(); Z = 6; n = 3
    W = Image.new('RGB', (n * B * Z, 2 * H * Z), '#a9d8a4')
    for i, v in enumerate(V): g = v.resize((B * Z, H * Z), Image.NEAREST); W.paste(g, (i % n * B * Z, i // n * H * Z), g)
    W.save(sys.argv[1]); print(W.size)
