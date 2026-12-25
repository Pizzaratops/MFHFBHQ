"""Die Spielfigur von hinten: Standbild (64 x 84) und die fünf Wurfbilder (108 x 100). Kleidung und Farben wie auf der Karte (karte.py, player).
Der Ball trägt genau drei Farben (O, o, d), das Spiel tauscht sie gegen die Farbe des Ballmons, siehe wurfBild in index.html."""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent)); sys.path.insert(0, str(pathlib.Path(__file__).parent.parent))
from menschen import *
X0, Y0, BR, HO = 14, 16, 108, 100
BL = F('#0c1c4c', '#24489c', '#4070d0', '#78a8f4', '#c8e0ff'); OR = F('#5c2408', '#c4641c', '#f8a040', '#fcc878', '#fff0c8'); VI = F('#0c2038', '#24507c', '#3c70a0', '#78a8cc', '#c8e4f4'); SACK = F('#301808', '#6c4020', '#a87848', '#d0a470', '#f4dcac'); FELL = F('#301808', '#805028', '#c49058', '#e8c088', '#fce8c0')
HAAR = F('#4c2c10', '#a87434', '#e0b468', '#f8dc9c', '#fff8dc'); HS = F('#08080e', '#1c1c2a', '#343446', '#58586e', '#9494ac'); KUGEL = F('#14141c', '#b8501a', '#e8742a', '#ffa860', '#ffa860'); BUND = F('#0c0c18', '#24243a', '#3c3c54', '#5c5c78', '#9494b0')
def ball(b, x, y, w, r=7.6):
    c, s_ = math.cos(w), math.sin(w); q = lambda u, v: (x + (u * c - v * s_) * r, y + (u * s_ + v * c) * r); i = b.f([(*q(-1.1, 0), 'e'), q(-.7, -.5), q(0, -.68), q(.7, -.5), (*q(1.1, 0), 'e'), q(.7, .5), q(0, .68), q(-.7, .5)], KUGEL, linie='schwarz')
    b.l([q(-.36, -.2), q(.36, -.2)], '#ffffff', i); [b.l([q(u, -.42), q(u, .02)], '#ffffff', i) for u in (-.28, 0, .28)]
def saum(b, S, E, t0, t1, r):
    d = np.array(E, float) - S; L = np.linalg.norm(d); q = np.array([-d[1], d[0]]) / L * r; o = d / L; S = np.array(S, float); a, c = S + d * t0, S + d * t1; b.f([(*(a + q), 'e'), tuple(a + q * .3 + o), tuple(a - q * .3 + o), (*(a - q), 'e'), (*(c - q * .95), 'e'), tuple(c - q * .3 + o * 1.4), tuple(c + q * .3 + o * 1.4), (*(c + q * .95), 'e')], BUND, hoch=.7, schatten=.8)
def arm(b, S, w1, l1, w2, l2, art, hw=None):
    rad = math.radians; E = (S[0] + l1 * math.cos(rad(w1)), S[1] + l1 * math.sin(rad(w1))); G = (E[0] + l2 * math.cos(rad(w2)), E[1] + l2 * math.sin(rad(w2))); m = lambda P, Q, t: (P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t)
    b.s([(*S, 5), (*E, 4.7), (*m(E, G, .35), 5), (*G, 3.5)], HELL, glanz=True, schatten=2); b.s([(*S, 6.8), (*m(S, E, .62), 6.2)], BL, glanz=True, schatten=1.4); saum(b, S, E, .56, .74, 6.7)
    w = rad(w2 if hw is None else hw); q = lambda u, v: (G[0] + math.cos(w) * u - math.sin(w) * v, G[1] + math.sin(w) * u + math.cos(w) * v)
    b.s([(*q(-2.4, 0), 3.9), (*q(-.6, 0), 3.9)], OR, hoch=.7, schatten=.6)
    if art == 'faust':
        b.k(*q(4, 0), 4.9, HS, glanz=True, schatten=1); [b.s([(*q(6.6, v), 1.5), (*q(8, v * .92), 1.35)], HELL, hoch=.8, schatten=.3) for v in (-3.3, -1.1, 1.1, 3.3)]; b.s([(*q(3.4, -3.6), 1.6), (*q(6, -4.6), 1.4)], HS, hoch=.8, schatten=.4)
    elif art == 'ball':
        ball(b, *q(11.6, 0), w + 1.35, 8.4); b.k(*q(3.2, 0), 4.4, HS, glanz=True, schatten=1.2)
        for v, L in ((-3.9, 9), (-1.4, 10.4), (1.3, 10), (3.8, 8.6)): b.s([(*q(4.4, v * .9), 1.6), (*q(6.4, v), 1.5)], HS, hoch=.8, schatten=.3); b.s([(*q(6.8, v), 1.35), (*q(L, v * 1.06), 1.15)], HELL, hoch=.8, schatten=.6)
    elif art == 'offen':
        for v, L, dv in ((-3.8, 10.6, -4.2), (-1.4, 13.4, -1.8), (1.2, 13, 1), (3.4, 11, 3.6)): b.s([(*q(5, v), 1.7), (*q(L, v + dv), 1.2)], HELL, hoch=.9, schatten=.4); b.s([(*q(4, v * .9), 1.8), (*q(7, v + dv * .3), 1.7)], HS, hoch=.8, schatten=.2)
        b.k(*q(3.4, 0), 4.7, HS, glanz=True, schatten=.6); b.s([(*q(2.4, 3), 1.7), (*q(5.4, 7), 1.6)], HS, hoch=.8, schatten=.3); b.s([(*q(5.2, 6.8), 1.5), (*q(6.6, 9.4), 1.2)], HELL, hoch=.8, schatten=.3)
    else:   # locker nach dem Wurf
        [b.s([(*q(5.4, v), 1.6), (*q(L, v * .8 + 1.6), 1.2)], HELL, hoch=.8, schatten=.3) for v, L in ((-3, 9.4), (-1, 10.4), (1, 10), (2.8, 8.6))]; b.k(*q(3.4, 0), 4.6, HS, glanz=True, schatten=.8); b.s([(*q(3.6, 3), 1.6), (*q(7.4, 4.8), 1.3)], HELL, hoch=.8, schatten=.3)
def ich(b, s, *a):
    n = lambda x, y, *k: (x + s * (1 - y / 84), y, *k)
    # linker Arm hängt
    b.s([n(13, 45, 5), n(8, 57, 4.6), n(8, 66, 4.4), n(12, 76, 3.4)], HELL, glanz=True); b.s([n(12, 74.4, 3.8), n(12.8, 76.4, 3.8)], OR, hoch=.7); b.k(*n(14.4, 80.4), 4.6, HS); b.s([n(15, 43, 6.8), n(10, 53, 6.2)], BL, glanz=True); saum(b, n(15, 43), n(9.4, 55.4), .8, 1.06, 6.7)
    b.s([n(32, 36, 5), n(32.6, 27, 4.8)], HELL, schatten=1)
    T = b.f([n(10, 44), n(17, 37.4), n(27, 35), n(37, 35), n(45, 38), n(49, 45), n(46.6, 57), n(45, 68), n(46, 92), n(15, 92), n(16, 68), n(13, 56)], BL, glanz=True, schatten=2); b.f([n(25, 34.6), n(32, 37), n(39, 34.4), n(39.4, 37), n(32, 40), n(25, 37.6)], BUND, hoch=.6, schatten=.6)
    b.l([n(44, 58), n(40, 66), n(43, 72)], BL[1], T); b.f([n(14, 78.6), n(47, 78.6), n(47, 92), n(14, 92)], BUND, hoch=.4, schatten=1); b.f([n(27, 77.6), n(34, 77.6), n(34, 84), n(27, 84)], OR, hoch=.4, schatten=.4)
    # Rucksack: geschnürt wie ein Football
    b.s([n(37, 37, 2.2), n(42, 42, 2.2), n(41, 50, 2)], SACK, hoch=.7, schatten=1); b.s([n(17, 39, 2.2), n(15, 46, 2.2)], SACK, hoch=.7)
    b.f([n(14.6, 47), n(17, 40), n(25, 37.6), n(33, 38.6), n(38.4, 44), n(39.6, 56), n(37.6, 67), n(31, 71.6), n(21, 71), n(14.6, 65.6), n(13, 56)], SACK, glanz=True, schatten=2.4)
    P = b.f([n(16.4, 58), n(26, 56.4), n(37, 58.4), n(36.4, 67), n(30.6, 70.4), n(21.4, 70), n(16.4, 65)], FELL, hoch=.7, schatten=.8, glanz=True); b.l([n(17, 61.6), n(26, 60), n(36.4, 62)], FELL[1], P)
    x, y = n(26, 41)[0], 42; b.l([(x, y), (x + .4, y + 11.4)], '#ffffff'); [b.l([(x - 2.6, y + d), (x + 2.8, y + d)], '#ffffff') for d in (1.5, 4.5, 7.5, 10.5)]; b.s([n(23, 38, 1.2), n(26, 34.6, 1.2), n(29, 38, 1.2)], SACK, hoch=.6, schatten=.4)
    # Kopf: Gesicht zeigt nach rechts hinten weg
    b.f([n(33, 14), n(44, 12), n(46.4, 20, ), n(47.6, 22.4), n(45.4, 24.4), n(44, 29), n(38.6, 31.4), n(32, 28)], HELL, glanz=True); b.p(*[int(v) for v in n(44, 18)], ["KK", "KI", "KI"], K=SCHWARZ, I='#3060a8'); b.p(*[int(v) for v in n(43, 26.4)], ["nn"], n=HELL[1])
    b.f([n(18.6, 14), n(28, 11), n(38, 13), n(39.6, 20), n(37.6, 25), (*n(38, 30), 'e'), n(33.6, 28.4), (*n(32, 33.6), 'e'), n(28.6, 30.6), (*n(25, 33.6), 'e'), n(23, 28.6), (*n(18.4, 29), 'e'), n(18.2, 21)], HAAR, glanz=True, schatten=.5); b.k(*n(39.4, 21.6), 2.4, HELL, ry=3.1, schatten=.6); b.p(*[int(v) for v in n(39, 21)], ["n", "n"], n=HELL[1])
    i = b.f([n(17, 16), n(17.4, 8), n(24, 1.8), n(33, .8), n(41.6, 4.4), n(45, 11), n(44.6, 16), n(31, 18)], OR, glanz=True, schatten=1.8); b.fl(i, [n(37, -2), n(50, 2), n(50, 20), n(39.4, 18), n(40.4, 9)], VI); b.l([n(29, 1), n(24, 8), n(24.6, 17)], OR[1], i); b.l([n(31, 1), n(37, 8), n(37.6, 17)], OR[1], i)
    b.f([n(40, 13.4), n(47, 11.6), n(54, 13.6), n(58, 18.6), n(51, 18.6), n(42, 17.4)], VI, hoch=.7, glanz=True, schatten=1.8); b.s([n(18, 16.6, 1.5), n(30, 18.4, 1.5), n(43, 16.6, 1.4)], OR, hoch=.7, schatten=1); b.k(*n(30.6, .8), 1.5, OR, schatten=0)
    arm(b, n(42.6, 43), *a)
def fertig(b):
    from schliff import farben_ordnen
    im = b.malen(); p = im.load(); O = {q for q in KUGEL[1:4]}; alt = {(x, y): p[x, y] for y in range(im.height) for x in range(im.width) if p[x, y][:3] in O}; g = farben_ordnen([[p[x, y][:3] if p[x, y][3] else None for x in range(im.width)] for y in range(im.height)], 28); im = Image.new('RGBA', im.size, (0, 0, 0, 0)); p = im.load(); [p.__setitem__((x, y), tuple(c) + (255,)) for y, r in enumerate(g) for x, c in enumerate(r) if c]
    for (x, y), c in alt.items(): p[x, y] = c
    return im
def schweif(z, S, w0, w1, r, dick):
    """Bewegungsbogen hinter der Hand: läuft nach hinten spitz aus. Liegt unter der Figur"""
    q = Image.new('RGBA', z.size, (0, 0, 0, 0)); p = q.load()
    for y in range(z.height):
        for x in range(z.width):
            X, Y = x + .5 - S[0], y + .5 - S[1]; a = math.degrees(math.atan2(Y, X)); k = (a - w0) / (w1 - w0)
            if 0 <= k <= 1 and abs(math.hypot(X, Y) - r) <= dick * k ** .8: p[x, y] = (255, 255, 255, 235 if abs(math.hypot(X, Y) - r) < dick * k * .45 else 130)
    q.alpha_composite(z); return q
def stand():
    b = Blatt(64, 84); ich(b, 0, 72, 17, -58, 17.5, 'faust'); return fertig(b)
def bilder():
    """Griff zum Gürtel, Ausholen, Schwung über den Kopf, Wurf, Ausschwingen"""
    V = []
    for n, a in enumerate(((-3, 118, 19, 176, 18, 'ball'), (-6, 192, 20, -98, 21, 'ball'), (1, -70, 18, -32, 18, 'ball'), (6, -26, 19, -20, 20, 'offen'), (9, 34, 19, 56, 19, 'locker'))):
        b = Blatt(BR, HO, dx=X0, dy=Y0); ich(b, *a); z = fertig(b); S_ = (X0 + 42.6 + a[0] * (1 - 43 / 84), Y0 + 43)
        if n == 2: z = schweif(z, S_, -142, -66, 46, 5)
        if n == 3: z = schweif(z, S_, -88, -36, 52, 2.6)
        V.append(z)
    return V
def streifen():
    V = bilder(); z = Image.new('RGBA', (BR * len(V), HO), (0, 0, 0, 0)); [z.paste(v, (i * BR, 0)) for i, v in enumerate(V)]; return z
if __name__ == '__main__':
    z = 3; a, w = stand(), streifen(); im = Image.new('RGB', (w.width * z, 190 * z), (150, 200, 140)); g = w.resize((w.width * z, w.height * z), 0); im.paste(g, (0, 0), g); g = a.resize((64 * z, 84 * z), 0); im.paste(g, (0, 101 * z), g); im.save(sys.argv[1])
