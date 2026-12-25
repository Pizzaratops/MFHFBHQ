"""Böden und Dinge für die Karten. Böden sind nahtlose Flächen (64 x 64), die Übergänge dazwischen rechnet das Spiel (BODEN in index.html).
Dinge stehen auf einer Kachel (16 x 16) und dürfen nach oben und zur Seite überstehen: ding(name, w, h, ax), die Kachel liegt unten bei x = ax.
Deckkraft als Merker: 253 = leuchtet auch nachts, 252 = Fensterglas (nachts warm beleuchtet)."""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from stift import *
N64 = 64
def zufall(seed):
    s = [seed * 7919 + 13]
    def z(n):
        s[0] = (s[0] * 1103515245 + 12345) & 0x7fffffff; return (s[0] >> 8) % n
    return z
class Flaeche:
    def __init__(s, grund, seed=1, n=N64): s.n = n; s.a = np.zeros((n, n, 3), np.uint8); s.a[:] = H(grund); s.z = zufall(seed); s.belegt = np.zeros((n, n), bool)
    def muster(s, zeilen, x, y, F):
        for j, r in enumerate(zeilen):
            for i, c in enumerate(r):
                if c != '.': s.a[(y + j) % s.n, (x + i) % s.n] = H(F[c])
    def streu(s, muster, anzahl, F, rand=1):
        """anzahl Muster verteilen, ohne dass sie sich berühren"""
        for k in range(anzahl):
            m = muster[k % len(muster)]; h, w = len(m), max(map(len, m))
            for _ in range(60):
                x, y = s.z(s.n), s.z(s.n); Y = [(y + j) % s.n for j in range(-rand, h + rand)]; X = [(x + i) % s.n for i in range(-rand, w + rand)]
                if not s.belegt[np.ix_(Y, X)].any(): s.belegt[np.ix_(Y, X)] = True; s.muster(m, x, y, F); break
        return s
    def reihe(s, y, h, farbe): s.a[y:y + h] = H(farbe)
BODEN = {}
def boden(name):
    def d(fn): BODEN[name] = fn; return fn
    return d
@boden('gras')
def gras(a='#7ecb84', d='#5fae70', l='#9be09a', seed=3):
    return Flaeche(a, seed).streu([["d.d", "ddd", ".d."], ["l.d..", "ld.dd", ".ddd."]], 14, dict(d=d, l=l), 2).streu([["d.d", ".d."], ["d..", ".d."], ["l.l", ".l."]], 34, dict(d=d, l=l), 1)
@boden('weg')
def weg(): return Flaeche('#f0dca4', 5).streu([[".ll.", "laas", "sass", ".ss."], ["la", "ss"], ["ls"]], 26, dict(l='#fcf0c8', a='#e2c886', s='#c9a868'), 2).streu([["s"], ["l"], ["aa"]], 60, dict(l='#f8eabc', a='#e4cc8c', s='#d8bc7c'), 0)
@boden('sand')
def sand(): return Flaeche('#ecd49a', 7).streu([["..llll..", "ll....ss", "..ssss.."], ["llll.", "..sss"], ["lll", ".ss"]], 26, dict(l='#f8e8bc', s='#d8b878'), 1).streu([["s"], ["l"]], 50, dict(l='#fcf0cc', s='#d0ac6c'), 0)
@boden('schnee')
def schnee(): return Flaeche('#e9f1fa', 9).streu([["..ssss..", "ss....ss"], ["sss..", "...ss"], ["ss"]], 18, dict(s='#cfdeee'), 2).streu([["w"], [".w.", "www", ".w."], ["w"]], 34, dict(w='#ffffff'), 1).streu([["b"]], 20, dict(b='#b8cce4'), 1)
@boden('schneeweg')
def schneeweg(): return Flaeche('#c3d1e4', 11).streu([[".ss.", "sddl", ".ll."], ["sd", "ll"]], 26, dict(s='#a4b6d0', d='#b2c2d8', l='#dfe8f4'), 2).streu([["s"], ["l"], ["ll"]], 60, dict(s='#aebfd6', l='#dde7f2'), 0)
@boden('riss')
def riss():
    f = Flaeche('#c9a676', 13)
    # Trockenrisse: Zellen um zufällige Punkte, die Grenze zwischen zwei Zellen ist der Riss
    P = [((i * 13 + 2 + f.z(9) + (j % 2) * 6) % 64, (j * 13 + 2 + f.z(9)) % 64) for i in range(5) for j in range(5)]
    for y in range(64):
        for x in range(64):
            D = sorted((min(abs(x - a), 64 - abs(x - a)) ** 2 + min(abs(y - b), 64 - abs(y - b)) ** 2, i) for i, (a, b) in enumerate(P)); d = D[1][0] ** .5 - D[0][0] ** .5
            if d < 1.0: f.a[y, x] = H('#94724a')
            elif d < 2.1: f.a[y, x] = H('#b89464' if (x + y) % 3 else '#c9a676')
            elif D[0][1] % 4 == 0: f.a[y, x] = H('#d2b182')
    return f.streu([["l"], ["ll"]], 40, dict(l='#dec294'), 0)
@boden('trocken')
def trocken(): return Flaeche('#bcae78', 15).streu([["d.d", ".d."], ["d..d", ".dd."], ["l.l", ".l."]], 50, dict(d='#9c8c58', l='#d4c890'), 1).streu([["b"]], 40, dict(b='#a89864'), 0)
@boden('eis')
def eis(): return Flaeche('#a9d8f2', 17).streu([["......ww", "....ww..", "..ww....", "ww......"], ["..w", ".w.", "w.."], ["....w", "..ww.", "ww..."]], 16, dict(w='#e6f8ff'), 2).streu([["dd...", "..dd.", "....d"], ["d.", "d.", ".d"]], 9, dict(d='#7fb6da'), 2).streu([["l"]], 24, dict(l='#cdeafb'), 1)
@boden('asphalt')
def asphalt(): return Flaeche('#4a4c5a', 19).streu([["d"], ["l"], ["dd"]], 90, dict(d='#3e404c', l='#5a5c6c'), 0).streu([["d...", ".dd.", "...d"]], 5, dict(d='#383a46'), 2)
@boden('pflaster')
def pflaster():
    f = Flaeche('#5e5a6a', 21); T = [('#8f8b9b', '#aaa6b6', '#767284'), ('#9995a5', '#b4b0c0', '#7e7a8c'), ('#87838f', '#a29eac', '#6e6a7a')]
    for r in range(8):
        x = [0, 6, 2, 8, 4, 9, 1, 7][r]
        for w in ((10, 11, 10, 11, 11, 11), (11, 10, 12, 10, 11, 10))[r % 2]:
            g, l, d = T[f.z(3)]
            for j in range(7):
                for i in range(w - 1):
                    if j in (0, 6) and i in (0, w - 2): continue
                    f.a[r * 8 + j, (x + i) % 64] = H(l if j == 0 or i == 0 and j < 5 else d if j == 6 or i == w - 2 else g)
            x += w
    return f.streu([["s"]], 24, dict(s='#7a7688'), 0)
@boden('schlacke')
def schlacke(): return Flaeche('#5e565c', 23).streu([[".ll.", "laas", ".ss."], ["la", "ss"], ["ls"]], 30, dict(l='#7e757c', a='#6e656c', s='#423a42'), 1).streu([["o"], ["oy"]], 6, dict(o='#e8742a', y='#f8c050'), 3).streu([["s"]], 50, dict(s='#4c444a'), 0)
@boden('marmor')
def marmor():
    f = Flaeche('#ece6d8', 25)
    for r in range(4):
        for q in range(4):
            x, y = q * 16, r * 16; hell = (q + r) % 2; f.a[y:y + 16, x:x + 16] = H('#f2ede2' if hell else '#e6dfd0'); f.a[y, x:x + 16] = H('#fffcf4'); f.a[y:y + 16, x] = H('#fffcf4' if hell else '#f4efe4'); f.a[y + 15, x:x + 16] = H('#c9bfa9'); f.a[y:y + 16, x + 15] = H('#c9bfa9')
    return f.streu([["v.....", ".vv...", "...vv.", "....v."], ["..v", ".v.", "v.."], ["vv..", "..vv"]], 13, dict(v='#d3cab6'), 1)
@boden('moos')
def moos(): return Flaeche('#6e9c68', 27).streu([["d.d", "ddd", ".d."], ["l.d", "ld.", ".d."]], 16, dict(d='#527e54', l='#8cba7c'), 1).streu([[".mm.", "mmmm", ".mm."], ["mm", "mm"]], 10, dict(m='#629060'), 1).streu([["l"], ["d"]], 50, dict(d='#5a8858', l='#84b078'), 0)
@boden('matsch')
def matsch(): return Flaeche('#8a7450', 29).streu([[".ssss.", "sddddl", ".llll."], ["sss", "lll"]], 16, dict(s='#6a583c', d='#74603f', l='#a68e66'), 1).streu([["s"], ["l"]], 50, dict(s='#786444', l='#9c845c'), 0)
@boden('wasser')
def wasser(a='#5ea6ee', l='#8cc8fa', w='#d6f0ff', d='#4a8edc', seed=31): return Flaeche(a, seed).streu([[".lll..", "l...ll"], ["ll..", "..ll"], ["lll"]], 20, dict(l=l), 2).streu([["dddd", "...."], ["dd"]], 14, dict(d=d), 1).streu([["ww"]], 7, dict(w=w), 2)
@boden('moor')
def moor(): return wasser('#35605f', '#4d7f79', '#8ab8a4', '#2a4e50', 33)
@boden('metall')
def metall():
    f = Flaeche('#4c515e', 35)
    for r in range(4):
        for q in range(4):
            x, y = q * 16, r * 16; f.a[y, x:x + 16] = H('#626878'); f.a[y:y + 16, x] = H('#626878'); f.a[y + 15, x:x + 16] = H('#333743'); f.a[y:y + 16, x + 15] = H('#333743')
            for a, b in ((2, 2), (13, 2), (2, 13), (13, 13)): f.a[y + b, x + a] = H('#7c8294')
            if (q * 5 + r * 3) % 4 == 0:
                for k in range(4, 12, 2): f.a[y + k, x + 4:x + 12] = H('#414653')
    return f.streu([["s"], ["l"]], 40, dict(s='#454a56', l='#565c6a'), 0)
@boden('holz')
def holz():
    f = Flaeche('#d6a566', 37)
    for r in range(8):
        y = r * 8; f.a[y] = H('#e8c084'); f.a[y + 7] = H('#8c5c30'); f.a[y + 6] = H('#c08c50')
        for x in ((20, 52) if r % 2 else (4, 36)): f.a[y:y + 8, x] = H('#8c5c30'); f.a[y + 1:y + 6, (x + 1) % 64] = H('#e2b678')
        for k in range(3): x = f.z(60); f.a[y + 2 + f.z(3), x:x + 4 + f.z(6)] = H('#c89656')
    return f
# ======================= Dinge auf den Kacheln =======================
DING = {}
def ding(name, w=16, h=16, ax=0, **k):
    def d(fn): DING[name] = dict(fn=fn, w=w, h=h, ax=ax, **k); return fn
    return d
class Px:
    """Pixelbild von Hand, gleiche Regeln wie bei den Figuren: schwarze Kontur, harte Stufen"""
    def __init__(s, w, h): s.w, s.h = w, h; s.a = np.zeros((h, w, 4), np.uint8)
    def r(s, x, y, w, h, c, a=255):
        x0, y0, x1, y1 = max(0, x), max(0, y), min(s.w, x + w), min(s.h, y + h)
        if x1 > x0 and y1 > y0: s.a[y0:y1, x0:x1] = (H(c) if isinstance(c, str) else tuple(c)) + (a,)
        return s
    def m(s, x, y, zeilen, F, a=255):
        for j, r in enumerate(zeilen):
            for i, c in enumerate(r):
                if c in '. ' or not (0 <= x + i < s.w and 0 <= y + j < s.h): continue
                f = F.get(c, SCHWARZ if c == 'K' else None)
                if isinstance(f, tuple) and len(f) == 2: s.a[y + j, x + i] = H(f[0]) + (f[1],)
                else: s.a[y + j, x + i] = (H(f) if isinstance(f, str) else tuple(f)) + (a,)
        return s
    def kontur(s, c=SCHWARZ):
        v = s.a[:, :, 3] > 0; p = np.pad(v, 1); rand = (p[2:, 1:-1] | p[:-2, 1:-1] | p[1:-1, 2:] | p[1:-1, :-2]) & ~v; s.a[rand] = tuple(c) + (255,); return s
    def drauf(s, im, x=0, y=0):
        q = np.array(im.convert('RGBA')) if not isinstance(im, np.ndarray) else im
        for j in range(q.shape[0]):
            for i in range(q.shape[1]):
                if q[j, i, 3] and 0 <= y + j < s.h and 0 <= x + i < s.w: s.a[y + j, x + i] = q[j, i]
        return s
    def bild(s): return Image.fromarray(s.a, 'RGBA')
def stift(w, h, fn, *a):
    b = Blatt(w, h); fn(b, *a); return b.malen()
LAUB = F('#123c24', '#2c7a40', '#4aa654', '#7ccc64', '#c4f090'); NADEL = F('#0e2c28', '#1f5a44', '#33805a', '#5aa870', '#a0dc98'); STAMM = F('#2c180c', '#6a4424', '#946438', '#bc8c58', '#e4c08c'); FELS = F('#24242e', '#5e6272', '#8e94a4', '#bcc2cc', '#f0f4f8'); SCHNEE = F('#5a6c90', '#b4c6de', '#e4eef8', '#ffffff', '#ffffff')
def blaetter(b, i, pts, R_=LAUB):
    for k, (x, y) in enumerate(pts): b.p(x, y, [["ll.", "..l"], ["l.l", ".l."], ["d.d", ".d."]][k % 3], l=R_[3], d=R_[1])
def baum(b, v, R_=LAUB):
    b.s([(12, 30, 2.6), (12, 33.4, 3)], STAMM, schatten=0)
    if v == 0: P = [(2.6, 16), (4, 8.6), (9, 3.4), (15.6, 3.4), (20.6, 8.8), (21.6, 16), (20, 23), (15, 27.6), (8.6, 27.6), (3.8, 23)]
    elif v == 1: P = [(1.8, 18), (4, 9), (8, 4.6), (12.4, 2), (17, 5), (20.4, 10), (22.2, 18), (19.4, 25), (12, 28), (4.6, 25)]
    else: P = [(2.4, 14), (6, 6), (12, 3), (18, 6), (21.8, 14), (20.6, 22), (16, 27), (12, 28.4), (7.6, 27), (3.2, 22)]
    b.f(P, R_, schatten=1); b.f([(4, 14), (6, 7), (11, 4.4), (16, 6.6), (17, 12), (13, 17), (7, 17.6)], R_, hoch=.8, glanz=True, schatten=1.2); b.f([(12.6, 15), (16, 10.6), (20.4, 13), (20.6, 18.6), (16, 21)], R_, hoch=.8, schatten=1, hell=-.04); b.f([(5, 21), (8, 17.4), (13, 18), (15, 22), (11, 25.6), (6.6, 25)], R_, hoch=.8, schatten=.8, hell=-.06)
    blaetter(b, 0, [(7, 9), (12, 8), (9, 13), (17, 14), (8, 20), (14, 23), (17, 24)], R_)
for v in range(3): ding('baum%d' % v, 24, 36, 4)(lambda v=v: stift(24, 36, baum, v))
MOORLAUB = F('#0e2420', '#1f4a38', '#387050', '#5c9060', '#9cc088')
def zypresse(b, v):
    b.f([(9, 26), (15, 26), (16, 31), (20, 34.6), (13, 34), (12, 35.4), (10.6, 34), (4, 34.6), (8, 31)], STAMM, schatten=0); baum(b, v, MOORLAUB)
def zyp(v):
    p = Px(24, 40).drauf(stift(24, 40, zypresse, v))
    for x, y, l in ((3, 21, 8), (6, 25, 6), (9, 26, 9), (14, 26, 7), (18, 24, 9), (21, 19, 6)):
        for k in range(l): p.r(x + (1 if k % 4 == 2 else 0), y + k, 1, 1, '#a4bc88' if k < l - 2 else '#7c9a70')
    return p.bild()
for v in range(2): ding('zyp%d' % v, 24, 40, 4)(lambda v=v: zyp(v))
def tanne(b, schnee=False, gr=0):
    b.s([(12, 30, 2), (12, 34, 2.4)], STAMM, schatten=0)
    for k, (y0, y1, w) in enumerate(((18, 31.4, 10.6), (10, 24, 8.6), (1.4, 15, 6.2))):
        z = [(12, y0, 'e'), (12 + w * .55, y1 - 5), (12 + w, y1 - 1, 'e'), (12 + w * .62, y1 - 1.6), (12 + w * .4, y1 + 1, 'e'), (12, y1 - .8), (12 - w * .4, y1 + 1, 'e'), (12 - w * .62, y1 - 1.6), (12 - w, y1 - 1, 'e'), (12 - w * .55, y1 - 5)]
        i = b.f(z, NADEL, glanz=k == 2, schatten=1.6)
        if schnee: b.fl(i, [(12, y0 - 2), (12 + w * .6, y1 - 7), (12 + w * .36, y1 - 6), (12 + w * .1, y1 - 8.4), (12 - w * .24, y1 - 4.4), (12 - w * .7, y1 - 3), (12 - w * .9, y1 - 4)], SCHNEE, eck=True)
        else: b.p(12 - w * .5, y1 - 4, ["l.l"], l=NADEL[3]); b.p(13, y1 - 5, ["d.d"], d=NADEL[1])
ding('tanne', 24, 36, 4)(lambda: stift(24, 36, tanne)); ding('tanne_s', 24, 36, 4)(lambda: stift(24, 36, tanne, True))
def fels(b, v, schnee=False, R_=FELS):
    P = [[(1.6, 13), (2.4, 7), (6, 3), (11, 2.4), (15, 5.6), (16.4, 11), (15, 16), (9, 17.4), (3.4, 16.6)], [(1.4, 14), (4, 6), (8.6, 4.6), (10, 1.6), (14, 3), (16.6, 9), (16.4, 15.6), (9, 17.4), (3, 17)]][v]; i = b.f(P, R_, glanz=True); b.l([(6, 7), (8, 10), (7, 13)], R_[1], i); b.l([(11, 6), (13, 9)], R_[1], i); b.p(5, 5, ["ll"], l=R_[4])
    if schnee: b.fl(i, [(0, 0), (18, 0), (17, 8), (13, 6), (9, 8), (5, 6.6), (1, 10)], SCHNEE)
for v in range(2):
    ding('fels%d' % v, 18, 20, 1)(lambda v=v: stift(18, 20, fels, v)); ding('fels%d_s' % v, 18, 20, 1)(lambda v=v: stift(18, 20, fels, v, True)); ding('fels%d_w' % v, 18, 20, 1)(lambda v=v: stift(18, 20, fels, v, False, R('#c89460')))
@ding('schild', 16, 20, 0)
def schild():
    p = Px(16, 20); W = STAMM; p.r(7, 12, 2, 6, W[2]).r(7, 12, 1, 6, W[3]); p.r(2, 3, 12, 9, '#e0b878').r(2, 3, 12, 1, '#f8dcA8'.lower()).r(2, 11, 12, 1, '#b48850').r(13, 4, 1, 8, '#c49a60')
    for y, w in ((5, 8), (7, 9), (9, 6)): p.r(4, y, w, 1, '#7c5430')
    return p.kontur().bild()
@ding('bank', 18, 17, 1)
def bank():
    p = Px(18, 17); W = F('#3a2010', '#7a4c26', '#a8743c', '#d0a060', '#f0cc94'); p.r(2, 11, 2, 5, W[1]).r(14, 11, 2, 5, W[1])
    for y, a in ((2, 0), (5, 0), (8, 1), (10, 1)): p.r(1, y, 16, 2, W[2]).r(1, y, 16, 1, W[3]).r(16, y, 1, 2, W[1])
    p.r(1, 7, 16, 1, W[0]).r(3, 2, 1, 5, W[1]).r(14, 2, 1, 5, W[1]); return p.kontur().bild()
@ding('kiste0', 16, 20, 0)
def kiste(R_=R('#c06a34')):
    p = Px(16, 20); p.r(1, 2, 14, 5, R_[3]).r(1, 2, 14, 1, R_[4]).r(1, 7, 14, 11, R_[2]).r(1, 7, 14, 1, R_[0]).r(1, 17, 14, 1, R_[1])
    for x in (3, 6, 9, 12): p.r(x, 8, 1, 9, R_[1]).r(x + 1, 8, 1, 9, R_[3])
    p.r(1, 7, 1, 11, R_[3]).r(14, 7, 1, 11, R_[1]); return p.kontur().bild()
ding('kiste1', 16, 20, 0)(lambda: kiste(R('#4c78b4'))); ding('kiste2', 16, 20, 0)(lambda: kiste(R('#5c9450')))
@ding('fass', 16, 20, 0)
def fass():
    def f(b): b.k(8, 14, 6.2, F('#1c1c28', '#3c4254', '#5c6478', '#8c94a8', '#ccd4e0'), ry=4); b.e([(1.8, 6), (14.2, 6), (14.2, 14), (1.8, 14)], F('#1c1c28', '#3c4254', '#5c6478', '#8c94a8', '#ccd4e0'), gr='x'); b.k(8, 5.4, 6.2, F('#1c1c28', '#5c6478', '#8c94a8', '#ccd4e0', '#ffffff'), ry=2.6, hoch=0)
    return stift(16, 20, f)
@ding('laterne', 18, 40, 1, licht=(9, 7, 32, 'rgba(255,214,130,.55)'))
def laterne():
    p = Px(18, 40); M = F('#14141e', '#2c2e3c', '#444858', '#6c7286', '#a4acc0'); p.r(8, 12, 2, 24, M[2]).r(8, 12, 1, 24, M[3]).r(6, 35, 6, 3, M[2]).r(6, 35, 6, 1, M[3]).r(7, 33, 4, 2, M[1]); p.r(5, 2, 8, 2, M[2]).r(6, 1, 6, 1, M[3]).r(5, 10, 8, 2, M[1]); p.r(6, 4, 6, 6, '#ffe48c', 253).r(7, 5, 3, 3, '#fffbe0', 253).r(5, 4, 1, 6, M[1]).r(12, 4, 1, 6, M[1]); return p.kontur().bild()
@ding('moorlaterne', 18, 34, 1, licht=(5, 12, 36, 'rgba(255,206,110,.6)'))
def moorlat():
    p = Px(18, 34); W = STAMM; p.r(9, 4, 2, 28, W[2]).r(9, 4, 1, 28, W[3]).r(3, 4, 8, 2, W[2]).r(3, 4, 8, 1, W[3]).r(4, 6, 1, 2, '#2c2018'); p.r(2, 8, 6, 1, '#3c2c1c').r(2, 9, 6, 6, '#ffd05c', 253).r(3, 10, 3, 3, '#fff6c8', 253).r(2, 15, 6, 1, '#3c2c1c').r(4, 9, 1, 6, '#c8862c', 253); return p.kontur().bild()
@ding('kaktus', 18, 30, 1)
def kaktus():
    G = F('#0c2c1c', '#226840', '#3c9450', '#74c464', '#d0f098')
    def f(b):
        b.s([(3.6, 13, 2), (3.6, 18, 2.1), (7, 20, 2)], G, schatten=.6); b.s([(14.6, 9, 2), (14.6, 15, 2.1), (11, 17, 2)], G, schatten=.6); i = b.s([(9, 4.4, 3.2), (9, 16, 3.4), (9, 27, 3.2)], G, glanz=True, schatten=1); [b.l([(x, 5), (x, 28)], G[1], i) for x in (8, 11)]; [b.p(x, y, ["w"], w='#f8f4d0') for x, y in ((6, 9), (9, 13), (12, 20), (6, 22), (3, 15), (14, 11))]; b.p(7, 0, [".r.r", "rRrR", ".rr."], r='#f0608c', R='#ffc0d4')
    return stift(18, 30, f)
@ding('duerr', 22, 32, 3)
def duerr():
    W = F('#24140c', '#5c402a', '#86643f', '#b08c60', '#dcc098')
    def f(b): b.s([(11, 30, 2.6), (11.4, 20, 2), (10, 12, 1.4), (12, 3, .7)], W); b.s([(11, 18, 1.5), (5, 13, 1.1), (3, 6, .7)], W, schatten=.4); b.s([(11, 15, 1.4), (16, 11, 1), (19, 5, .7)], W, schatten=.4); b.s([(16, 11, .9), (20, 11, .6)], W, schatten=.3); b.s([(5.6, 13.4, .9), (1.8, 13, .6)], W, schatten=.3); b.s([(11, 30, 1.6), (6, 31, .9)], W, schatten=0); b.s([(11, 30, 1.6), (16, 31, .9)], W, schatten=0)
    return stift(22, 32, f)
@ding('brunnen', 20, 32, 2)
def brunnen():
    p = Px(20, 32); W = STAMM; S_ = F('#2c2a34', '#6c6a78', '#9a98a6', '#c4c2cc', '#ececf4')
    def f(b): b.k(10, 24, 8.4, S_, ry=6); b.k(10, 20.4, 8.4, F('#2c2a34', '#9a98a6', '#c4c2cc', '#ececf4', '#ffffff'), ry=4, hoch=0); b.k(10, 20.8, 6, F('#0c0c14', '#1c1a22', '#2c2832', '#3c3842', '#4c4852'), ry=2.6, hoch=0, schatten=0)
    p.r(2, 7, 2, 14, W[2]).r(2, 7, 1, 14, W[3]).r(16, 7, 2, 14, W[2]).r(16, 7, 1, 14, W[3]); q = Px(20, 32).drauf(stift(20, 32, f)); z = Px(20, 32).drauf(p.a[:, :, :]).kontur(); q.a[:20][z.a[:20, :, 3] > 0] = z.a[:20][z.a[:20, :, 3] > 0]
    for y in (24, 27):
        for x in range(3 + (y == 27) * 2, 18, 5): q.r(x, y, 1, 2, S_[1])
    d = Px(20, 32)
    for k in range(5): d.r(9 - 2 * k if k < 4 else 1, 1 + k, 2 + 4 * k if k < 4 else 18, 1, '#a86440' if k % 2 else '#c47c50')
    d.r(1, 5, 18, 2, '#a86440').r(1, 5, 18, 1, '#d89468').r(9, 8, 2, 6, '#7c5c3c').kontur(); q.a[:16][d.a[:16, :, 3] > 0] = d.a[:16][d.a[:16, :, 3] > 0]; return q.bild()
@ding('teer', 16, 16, 0)
def teer():
    p = Px(16, 16); T = F('#08060c', '#141018', '#221c2c', '#403858', '#8c80b0')
    for y in range(16):
        for x in range(16):
            r = ((x - 7.6) / 7.4) ** 2 + ((y - 8.4) / 6) ** 2 + .12 * math.sin(x * 1.1 + y * .7)
            if r < 1: p.r(x, y, 1, 1, T[1] if r < .72 else T[0])
            elif r < 1.18 and y > 7: p.r(x, y, 1, 1, '#b8945c')
    return p.m(3, 6, ["..lll", ".l...", "l...."], dict(l=T[3])).m(4, 6, [".w"], dict(w=T[4])).m(9, 11, ["ll"], dict(l=T[3])).bild()
@ding('pumpe', 22, 34, 3)
def pumpe():
    M = F('#141018', '#3c3440', '#5c5464', '#8c8498', '#c8c4d4'); O = R('#d86c28'); p = Px(22, 34)
    p.r(2, 29, 18, 3, M[1]).r(2, 29, 18, 1, M[2])
    for k in range(14): p.r(10 - k // 3, 15 + k, 2, 1, M[3]).r(11 + k // 3, 15 + k, 2, 1, M[2])
    p.r(8, 22, 7, 1, M[2]); p.r(14, 22, 6, 7, O[2]).r(14, 22, 6, 1, O[3]).r(19, 22, 1, 7, O[1]).r(15, 25, 3, 1, O[0])
    for k in range(20): p.r(1 + k, 14 - k // 4, 1, 3, M[2]).r(1 + k, 14 - k // 4, 1, 1, M[4])
    p.r(17, 6, 4, 9, O[2]).r(17, 6, 4, 1, O[3]).r(20, 7, 1, 8, O[1]); p.r(0 + 1, 12, 3, 6, M[2]).r(1, 12, 1, 6, M[3]).r(2, 18, 1, 11, M[3]); return p.kontur().bild()
@ding('pilz', 16, 18, 0, licht=(8, 10, 16, 'rgba(150,130,255,.42)'))
def pilz():
    p = Px(16, 18); A = ['..lpp..', '.lwppp.', 'pppppwd', 'pwppppd', '.ddddd.']; p.r(4, 11, 2, 5, '#e8e4d8').r(5, 11, 1, 5, '#b8b4c8'); p.m(1, 6, A, dict(l=('#d8ccff', 253), p=('#a48cf0', 253), w=('#ffffff', 253), d=('#7c60c8', 253))); p.r(11, 8, 1, 4, '#e8e4d8'); p.m(9, 4, ['.lp.', 'lppd', 'dddd'], dict(l=('#c8fff0', 253), p=('#74dcc8', 253), d=('#44a89c', 253))); return p.kontur().bild()
@ding('saeule', 18, 34, 1)
def saeule():
    p = Px(18, 34); M = F('#4c4638', '#b4a98e', '#ddd5c2', '#f6f1e4', '#ffffff'); G = F('#5c4008', '#b48420', '#e8bc3c', '#fce07c', '#fffce0'); p.r(4, 6, 10, 23, M[2]).r(4, 6, 2, 23, M[3]).r(12, 6, 2, 23, M[1]); [p.r(x, 6, 1, 23, M[1]) for x in (6, 9)]; [p.r(x, 6, 1, 23, M[4]) for x in (7, 10)]
    p.r(2, 1, 14, 3, M[3]).r(2, 1, 14, 1, M[4]).r(3, 4, 12, 2, G[2]).r(3, 4, 12, 1, G[3]).r(14, 2, 2, 2, M[1]); p.r(3, 29, 12, 2, M[2]).r(2, 30, 14, 3, M[2]).r(2, 30, 14, 1, M[4]).r(14, 31, 2, 2, M[1]); return p.kontur().bild()
def statue(v):
    G = F('#4c3006', '#a4761a', '#e0b030', '#fce078', '#fffce0'); M = F('#4c4638', '#b4a98e', '#ddd5c2', '#f6f1e4', '#ffffff'); p = Px(20, 38)
    def f(b):
        b.s([(8.6, 22, 1.5), (8, 28, 1.4)], G); b.s([(12, 22, 1.5), (13, 28, 1.4)], G); b.f([(7, 14), (10, 12.6), (13.6, 14), (13, 22), (7.6, 22)], G, glanz=True)
        if v == 0: b.s([(13, 15, 1.4), (16, 11, 1.3), (15, 6, 1.2)], G); b.k(15, 3.6, 2.6, R('#a8622c'), ry=1.7, w=-.5); b.s([(7.4, 15, 1.4), (4, 18, 1.2), (3, 22, 1.1)], G)
        elif v == 1: b.s([(7.4, 15, 1.4), (4, 12, 1.3), (4, 7, 1.2)], G); b.s([(13, 15, 1.4), (16.4, 12, 1.3), (16, 7, 1.2)], G)
        else: b.s([(13, 15, 1.4), (16, 18, 1.3), (13, 20, 1.2)], G); b.k(9, 19, 2.8, R('#a8622c'), ry=1.8, w=.4); b.s([(7.4, 15, 1.4), (5, 18, 1.3), (8, 20.4, 1.2)], G)
        b.k(10, 9.6, 3.1, G, glanz=True); b.f([(6.6, 9), (8, 6), (12, 5.8), (13.6, 9)], G, hell=.1, glanz=True)
    p.r(3, 28, 14, 8, M[2]).r(3, 28, 14, 1, M[4]).r(3, 35, 14, 1, M[1]).r(15, 29, 2, 7, M[1]).r(2, 34, 16, 2, M[2]).r(2, 34, 16, 1, M[3]).r(6, 31, 7, 2, G[2]).r(6, 31, 7, 1, G[3]); p.kontur(); return p.drauf(stift(20, 38, f)).bild()
for v in range(3): ding('statue%d' % v, 20, 38, 2)(lambda v=v: statue(v))
# ---- was flach auf dem Boden liegt oder an Nachbarn anschließt ----
def gras_hoch(D='#2a7048', G='#3f9a5a', L='#68c070', W='#b8f098', B='#4fa868', v=0):
    """Vier Büschel je Kachel, jedes mit Halmen, Schatten und Licht. Am Rand des Felds bleiben die Büschel ganz"""
    p = Px(16, 20); F_ = dict(D=D, G=G, L=L, W=W, B=B); A = ["...W....", ".W.L..W.", ".LLL.WL.", "WLGLWLG.", "LLGGLLGD", "LGGDLGGD", "DGGDGGDD", ".DGGGGD.", "..DDDD.."]; C = ["....W...", ".W..L.W.", ".LW.LLL.", ".GLWLGL.", "LLGLLGGD", "LGGLGGDD", "DGGDDGGD", ".DGGGGD.", "..DDDD.."]
    p.r(1, 9, 14, 3, B).r(1, 16, 14, 3, B).r(2, 19, 12, 1, D)
    for x, y, m in (((0, 3, A), (8, 2, C), (0, 11, C), (8, 11, A)), ((0, 1, C), (8, 4, A), (0, 11, A), (8, 10, C)), ((0, 4, A), (8, 3, A), (0, 11, C), (8, 11, C)))[v]: p.m(x, y, m, F_)
    return p
for v in range(3):
    ding('gras%d' % v, 16, 20, 0)(lambda v=v: gras_hoch(v=v).bild()); ding('gras_s%d' % v, 16, 20, 0)(lambda v=v: gras_hoch('#6884a8', '#90aeca', '#c4d8ea', '#ffffff', '#b4cae0', v).bild()); ding('gras_w%d' % v, 16, 20, 0)(lambda v=v: gras_hoch('#946c2c', '#c09a48', '#e4c468', '#fff0a8', '#d8b468', v).bild())
@ding('schilf', 16, 26, 0)
def schilf():
    p = Px(16, 26)
    for r, y in enumerate((8, 16)):
        for i in range(-1, 4):
            x = i * 5 + r * 2 + 1; p.m(x, y - 4, ["..L...", "..L.L.", "L.LGL.", "L.GGL.", "LGGLGD", "DGLGGD", "DGLGDD", "DDLGDD", "DDDGDD", "DDDGDD"], dict(D='#26503a', G='#448050', L='#84b468'))
            if (i + r) % 2 == 0: p.m(x + 1, y - 8 + r * 2, ["bB", "bB", "bB", ".s"], dict(b='#9c6c3c', B='#6c4424', s='#84b468'))
    return p.bild()
@ding('weizen', 16, 24, 0)
def weizen():
    p = Px(16, 24)
    for r, y in enumerate((5, 13)):
        for i in range(-1, 5):
            x = i * 4 + r * 2; h = (i * 3 + r) % 3 - 1; p.m(x, y + h - 3, [".W.", "WLG", "LGG", "WLG", "LGD", ".G.", ".SD", ".SD", ".SD", "DSD", "DSD"], dict(W='#fff0a4', L='#f8d25c', G='#e0ac3c', D='#a87424', S='#c8963a'))
    q = Px(16, 24); q.r(0, 10, 16, 14, '#b47e2a'); return q.drauf(p.a).bild()
def blume(F_, n):
    p = Px(16, 16)
    for (x, y), k in zip(((3, 3), (9, 8), (4, 11), (11, 2))[:n], (0, 1, 0, 1)): a, b_, m = F_[k % len(F_)]; p.m(x, y, [".a.", "aMa", "babg", ".b.g"[:4], ".gg."], dict(a=a, b=b_, M=m, g='#4c9c5c'))
    return p.bild()
ding('blume0')(lambda: blume([('#fc6c74', '#d04458', '#fff0a0'), ('#fce064', '#e0a830', '#ffffff')], 3)); ding('blume1')(lambda: blume([('#ffffff', '#c8d4f0', '#fcd050'), ('#c89cfc', '#9468d8', '#fff0a0')], 3)); ding('mblume')(lambda: blume([('#fcf0a0', '#d8b850', '#e08830'), ('#ecdcfc', '#b89cd8', '#fcd050')], 4))
def hecke(l, r):
    p = Px(16, 20); H1 = F('#123c24', '#2c7a40', '#4aa654', '#7ccc64', '#b8ec88'); x0, x1 = (0 if l else 1), (16 if r else 15); p.r(x0, 3, x1 - x0, 7, H1[3]).r(x0, 10, x1 - x0, 8, H1[2]).r(x0, 16, x1 - x0, 2, H1[1])
    for k, (x, y) in enumerate(((1, 4), (6, 3), (11, 4), (3, 7), (9, 7), (14, 7))): p.m(x, y, ["WW.", "..W"], dict(W=H1[4])); p.m((x + 2) % 14, y + 7, ["dd.", ".d."], dict(d=H1[1]))
    if not l: p.a[3, 1] = p.a[17, 1] = 0
    if not r: p.a[3, 14] = p.a[17, 14] = 0; p.r(14, 5, 1, 12, H1[1])
    q = Px(18, 20); q.a[:, 1:17] = p.a
    if l: q.a[:, 0] = p.a[:, 0]
    if r: q.a[:, 17] = p.a[:, 15]
    q.kontur(); z = Px(16, 20); z.a[:] = q.a[:, 1:17]; return z.bild()
for i in range(4): ding('hecke%d' % i, 16, 20, 0)(lambda i=i: hecke(i & 1, i & 2))
def zaun(l, r):
    p = Px(18, 20); W = F('#5c5c78', '#b0b0c8', '#e4e6f0', '#ffffff', '#ffffff'); x0, x1 = (0 if l else 4), (18 if r else 14)
    for y in (6, 11): p.r(x0, y, x1 - x0, 2, W[2]).r(x0, y + 1, x1 - x0, 1, W[1])
    for x in (4, 11): p.r(x, 3, 3, 14, W[2]).r(x + 2, 4, 1, 13, W[1]).r(x + 1, 2, 1, 1, W[2])
    p.kontur(W[0]); z = Px(16, 20); z.a[:] = p.a[:, 1:17]; return z.bild()
for i in range(4): ding('zaun%d' % i, 16, 20, 0)(lambda i=i: zaun(i & 1, i & 2))
@ding('gleis')
def gleis():
    p = Px(16, 16); p.r(0, 0, 16, 16, '#a89c90')
    for k in range(26): q = zufall(k + 3); p.r(q(16), q(16), 1, 1, ['#c4b8a8', '#847868', '#948878'][k % 3])
    for x in (1, 6, 11): p.r(x, 1, 3, 14, '#7a5638').r(x, 1, 3, 1, '#a07850').r(x, 14, 3, 1, '#54381f').r(x + 2, 2, 1, 12, '#64442a')
    for y in (3, 10): p.r(0, y, 16, 3, '#8c96a8').r(0, y, 16, 1, '#dce4f0').r(0, y + 2, 16, 1, '#4c5468')
    return p.bild()
def planken(laengs, F_=('#a87c4c', '#c89c68', '#74502c', '#3c2818'), rand=True):
    p = Px(16, 16); g, l, d, k = F_
    for i in range(4):
        if laengs: p.r(i * 4, 0, 4, 16, g).r(i * 4, 0, 1, 16, l).r(i * 4 + 3, 0, 1, 16, k); p.r(i * 4 + 1, (i * 5 + 3) % 13, 1, 3, d)
        else: p.r(0, i * 4, 16, 4, g).r(0, i * 4, 16, 1, l).r(0, i * 4 + 3, 16, 1, k); p.r((i * 5 + 3) % 12, i * 4 + 1, 4, 1, d)
    return p
ding('pier')(lambda: planken(False).bild()); ding('steg0')(lambda: planken(False, ('#8c7456', '#a99070', '#64503a', '#2c2218')).bild()); ding('steg1')(lambda: planken(True, ('#8c7456', '#a99070', '#64503a', '#2c2218')).bild())
def teppich(m):
    """m: Bit 0 links, 1 rechts, 2 oben, 3 unten geht der Teppich weiter"""
    p = Px(16, 16); T = F('#5c0c1c', '#9c2034', '#bc3044', '#d8505c', '#f08c88'); G = F('#5c3808', '#b48420', '#f0c840', '#fff0a0', '#ffffff'); l, r, o, u = (0 if m & 1 else 3), (16 if m & 2 else 13), (0 if m & 4 else 3), (16 if m & 8 else 13); p.r(0, 0, 16, 16, T[2])
    for y in range(0, 16, 4):
        for x in range(0, 16, 4): p.r(x + (y // 4 % 2) * 2, y, 1, 1, T[3]).r(x + (y // 4 % 2) * 2, y + 2, 1, 1, T[1])
    if not m & 1: p.r(0, 0, 1, 16, T[0]).r(1, 0, 2, 16, G[2]).r(1, 0, 1, 16, G[3])
    if not m & 2: p.r(15, 0, 1, 16, T[0]).r(13, 0, 2, 16, G[2]).r(14, 0, 1, 16, G[1])
    if not m & 4: p.r(0, 0, 16, 1, T[0]).r(l, 1, r - l, 2, G[2]).r(l, 1, r - l, 1, G[3])
    if not m & 8: p.r(0, 15, 16, 1, T[0]).r(l, 13, r - l, 2, G[2]).r(l, 14, r - l, 1, G[1])
    return p.bild()
for m in range(16): ding('teppich%d' % m)(lambda m=m: teppich(m))
def spielfeld(w, h, alt=False):
    p = Px(w, h); G = F('#1c5c34', '#3c9450', '#54b064', '#74cc7c', '#ffffff'); W = '#ddd0a8' if alt else '#ffffff'; z = zufall(5)
    if not alt:
        for x in range(w): p.r(x, 0, 1, h, G[3 if (x // 8) % 2 else 2])
        p.r(1, 1, 9, h - 2, '#4470c8').r(w - 10, 1, 9, h - 2, '#f08c30')
    for x in range(w):
        for y in (0, h - 1): p.r(x, y, 1, 1, W) if not alt or z(5) > 1 else None
    for x in [0, w - 1, 10, w - 11] + list(range(10, w - 10, (w - 21) // 6)):
        for y in range(h): p.r(x, y, 1, 1, W) if (not alt or z(5) > 1) and (x in (0, 10, w - 1, w - 11) or alt or y % 2) else None
    if alt: [p.r(z(w - 6), z(h - 4), 2 + z(3), 1, '#a89864') for _ in range(40)]
    M = MESSING_ = F('#5c3808', '#a87018', '#e8b438', '#fce07c', '#fffce0')
    for x in ((3, w - 4) if not alt else (3,)): p.r(x, h // 2 - 6, 1, 12, M[3] if not alt else '#b89c60').r(x, h // 2 - 6, 2, 1, M[2]).r(x, h // 2 + 5, 2, 1, M[2])
    return p.bild()
ding('feld', 80, 32, 0)(lambda: spielfeld(80, 32)); ding('altfeld', 112, 64, 0)(lambda: spielfeld(112, 64, True))
def klein(z, F_): return Px(16, 16).m(5, 6, z, F_).bild()
ding('klee')(lambda: klein(["w..", "...", "..w"], dict(w='#e8fce0'))); ding('gansebl')(lambda: klein([".w..", "wyw.", ".w.w", "..wy", "...w"], dict(w='#ffffff', y='#fcd050'))); ding('steinchen')(lambda: klein(["la.", "ss.", "..l", "..s"], dict(l='#d4d8e0', a='#a4a8b4', s='#707484'))); ding('muschel')(lambda: klein([".ll.", "lppl", ".pd."], dict(l='#fff4ec', p='#f8b8a8', d='#c87c74'))); ding('spur')(lambda: klein(["ss....", "ss....", "...ss.", "...ss."], dict(s='#cddcee')))
ding('pfuetze')(lambda: klein([".dddd.", "dbbllb", "bbblbb", ".bbbb."], dict(d='#4c4858', b='#6c7c9c', l='#b4c8e4')))
# ---- Innenräume ----
MAUER = F('#0c0e18', '#262a3a', '#3a4054', '#565e78', '#8088a4')
@ding('mauer_v', 16, 22, 0)
def mauer_v():
    p = Px(16, 22); p.r(0, 0, 16, 6, MAUER[1]).r(0, 0, 16, 1, MAUER[2]).r(0, 5, 16, 1, MAUER[4]).r(0, 6, 16, 1, MAUER[0])
    for y in range(7, 22):
        for x in range(16):
            r = (y - 7) // 5; o = (x + 4 * (r % 2)) % 8; p.r(x, y, 1, 1, MAUER[0 if (y - 7) % 5 == 4 or o == 7 else 3 if (y - 7) % 5 == 0 else 2 if y < 18 else 1])
    return p.bild()
@ding('mauer_o')
def mauer_o():
    p = Px(16, 16); p.r(0, 0, 16, 16, MAUER[1]); [p.r((k * 7 + 3) % 15, (k * 5 + 2) % 15, 2, 1, MAUER[0 if k % 2 else 2]) for k in range(6)]; return p.bild()
def gitter(senkrecht):
    p = Px(16, 26); M = F('#14141e', '#4c5068', '#7c829c', '#b4bacc', '#ffffff')
    if senkrecht: p.r(6, 0, 4, 26, M[2]).r(6, 0, 1, 26, M[3]).r(9, 0, 1, 26, M[1]).r(5, 0, 1, 26, M[0]).r(10, 0, 1, 26, M[0]); [p.r(5, y, 6, 2, M[3]).r(5, y + 2, 6, 1, M[0]) for y in (2, 13)]
    else:
        for x in (1, 5, 9, 13): p.r(x, 4, 2, 21, M[2]).r(x, 4, 1, 21, M[4]).r(x + 2, 4, 1, 21, M[0])
        for y in (2, 22): p.r(0, y, 16, 3, M[2]).r(0, y, 16, 1, M[4]).r(0, y + 3, 16, 1, M[0]).r(0, y - 1, 16, 1, M[0])
    return p.bild()
ding('gitter0', 16, 26, 0)(lambda: gitter(False)); ding('gitter1', 16, 26, 0)(lambda: gitter(True))
@ding('terminal', 16, 26, 0, licht=(8, 9, 22, 'rgba(90,240,120,.4)'))
def terminal():
    p = Px(16, 26); M = MAUER; p.r(1, 2, 14, 13, M[3]).r(1, 2, 14, 1, M[4]).r(2, 4, 12, 9, '#0c2014'); [p.r(3, 5 + 2 * i, 4 + (i * 5) % 7, 1, '#5cf47c', 253) for i in range(4)]; p.r(1, 15, 14, 10, M[2]).r(1, 15, 14, 4, M[3]).r(1, 15, 14, 1, M[4]); [p.r(3 + 3 * i, 16, 2, 1, ['#f05c6c', '#fcd050', '#5cf47c', '#74c8fc'][i], 253) for i in range(4)]; p.r(4, 21, 8, 1, M[0]).r(4, 23, 8, 1, M[0]); return p.kontur().bild()
@ding('labor', 16, 24, 0, licht=(8, 7, 20, 'rgba(255,60,60,.34)'))
def labor():
    p = Px(16, 24); p.r(1, 11, 14, 4, '#d4d8e4').r(1, 11, 14, 1, '#ffffff').r(1, 15, 14, 8, '#8c92a8').r(1, 22, 14, 1, '#5c6278').r(7, 16, 1, 6, '#5c6278')
    for i, c in enumerate(('#ff4c54', '#ff4c54', '#fcac40', '#ff4c54')): p.r(2 + i * 3, 4, 2, 7, c, 253).r(2 + i * 3, 4, 1, 3, '#ffd0c8', 253).r(2 + i * 3, 3, 2, 1, '#ececf4')
    return p.kontur().bild()
@ding('bodenlicht', 16, 16, 0, licht=(8, 8, 36, 'rgba(140,180,255,.36)'))
def bodenlicht(): return Px(16, 16).r(4, 5, 8, 7, '#20283c').r(5, 6, 6, 5, '#a8ccff', 253).r(6, 7, 3, 2, '#ffffff', 253).bild()
@ding('regal', 16, 28, 0)
def regal(s=0):
    p = Px(16, 28); H_ = F('#1c100c', '#4c3020', '#6c4830', '#946844', '#c49468'); p.r(0, 1, 16, 27, H_[1]).r(0, 1, 16, 2, H_[3]).r(0, 1, 16, 1, H_[4]); C = ['#8c3448', '#3c5c94', '#4c7c48', '#b08830', '#6c4890', '#a85c34']
    for r in range(3):
        y = 4 + r * 8; p.r(0, y, 16, 7, H_[0]).r(0, y + 6, 16, 2, H_[2]).r(0, y + 6, 16, 1, H_[3]); x = 0; z = zufall(r * 3 + 5 + s)
        while x < 16: w = 2 + z(2); h = 5 + z(2); q = R(C[z(6)]); p.r(x, y + 6 - h, w, h, q[2]).r(x, y + 6 - h, 1, h, q[3]).r(x, y + 7 - h + 1, w, 1, '#e8c860' if z(2) else q[1]); x += w
    return p.bild()
ding('regal1', 16, 28, 0)(lambda: regal(17))
@ding('pult', 18, 26, 1, licht=(9, 7, 32, 'rgba(255,220,150,.5)'))
def pult():
    p = Px(18, 26); H_ = STAMM; p.r(6, 14, 6, 11, H_[2]).r(6, 14, 1, 11, H_[3]).r(4, 23, 10, 2, H_[1]).r(4, 23, 10, 1, H_[3]); p.r(1, 9, 16, 5, H_[2]).r(1, 9, 16, 1, H_[4]).r(1, 13, 16, 1, H_[1]); p.r(2, 4, 7, 7, '#fcf4dc', 253).r(9, 4, 7, 7, '#f0e4c0', 253).r(8, 4, 2, 7, '#b89c74', 253); [p.r(3, 5 + 2 * i, 4, 1, '#94846c', 253).r(11, 5 + 2 * i, 4, 1, '#94846c', 253) for i in range(3)]; return p.kontur().bild()
@ding('halle', 192, 144, 0)
def halle():
    """Die Coach-Halle als ganzes Bild: Holzboden, Tafel mit Spielzug, Trikots, Pokale, Tresen, Matte"""
    p = Px(192, 144); f = BODEN['holz']().a; H_ = F('#3c1e0c', '#7c4c28', '#a87040', '#d09c64', '#f0cc98')
    for y in range(32, 144):
        for x in range(192): p.a[y, x] = tuple(f[(y - 32) % 64, x % 64]) + (255,)
    p.r(0, 0, 192, 32, '#f4e6c8'); [p.r(x, 0, 6, 22, '#ecdab4') for x in range(3, 192, 12)]; p.r(0, 0, 192, 2, '#c8ac80').r(0, 21, 192, 1, '#c8ac80').r(0, 22, 192, 10, H_[2]).r(0, 22, 192, 1, H_[4]).r(0, 31, 192, 1, H_[0]); [p.r(x, 23, 1, 8, H_[1]).r(x + 1, 23, 1, 8, H_[3]) for x in range(0, 192, 12)]; p.r(0, 32, 192, 3, '#a87844')
    for x in (12, 38):                                              # Fenster mit Licht auf dem Boden
        p.r(x, 3, 20, 17, H_[0]).r(x + 1, 4, 18, 15, '#f4ecd8').r(x + 2, 5, 16, 13, '#8cc8f0'); [p.r(x + 2 + i, 5 + (12 - i) % 13, 2, 1, '#dcf4ff') for i in range(13)]; p.r(x + 9, 5, 2, 13, '#f4ecd8').r(x + 2, 11, 16, 1, '#f4ecd8').r(x, 19, 20, 1, H_[3])
        for y in range(38, 60):
            for q in range(18):
                X = x + q + (y - 38) // 2
                if 0 <= X < 192 and q not in (8, 9): p.a[y, X, :3] = np.minimum(255, p.a[y, X, :3].astype(int) + 20)
    p.r(64, 1, 64, 24, H_[0]).r(65, 2, 62, 22, H_[3]).r(66, 3, 60, 20, '#2c6448').r(66, 3, 60, 1, '#1c4834').r(66, 24, 60, 2, H_[2]).r(70, 23, 5, 1, '#ffffff').r(78, 23, 3, 1, '#fce080')
    W = '#e8f4e8'
    for x, y in ((71, 8), (71, 16), (82, 12)): p.m(x, y, ['w.w', '.w.', 'w.w'], dict(w=W))
    for x, y in ((106, 7), (114, 13), (106, 18)): p.m(x, y, ['www', 'w.w', 'www'], dict(w=W))
    p.r(76, 9, 22, 1, '#fce080').r(97, 7, 1, 5, '#fce080').r(98, 8, 1, 3, '#fce080').r(99, 9, 1, 1, '#fce080'); [p.r(87 + 2 * k, 13 + k // 2, 1, 1, W) for k in range(8)]
    for x, c in ((134, '#4070d0'), (148, '#f08c30')):                 # Trikots an der Wand
        q = R(c); p.r(x, 4, 11, 13, q[2]).r(x, 4, 11, 1, q[3]).r(x - 2, 5, 2, 5, q[2]).r(x + 11, 5, 2, 5, q[1]).r(x + 4, 4, 3, 2, '#f4e6c8').r(x, 16, 11, 1, q[1]); p.m(x + 4, 8, ['ww.', '.w.', '.w.', 'www'] if c == '#4070d0' else ['www', '..w', '.w.', 'www'], dict(w='#ffffff'))
    p.r(164, 1, 26, 30, H_[0]).r(165, 2, 24, 28, H_[1])
    for y in (10, 19, 28): p.r(165, y, 24, 2, H_[3]).r(165, y + 1, 24, 1, H_[2])
    G = F('#5c3808', '#b07818', '#e8b438', '#fce07c', '#fffce0')
    for x, y in ((167, 3), (176, 4), (183, 3), (168, 21), (182, 21)): p.m(x, y, ['ggggl', 'g.g.l', 'ggggl', '.ggl.', '..g..', '.ggl.', 'dgggd'][: 7], dict(g=G[2], l=G[1], d=G[0], **{})).r(x, y, 1, 3, G[4])
    p.m(167, 13, ['..bbb..', '.bbwbb.', 'bbwwwbb', '.bbwbb.', '..bbb..'], dict(b='#a85c30', w='#ffffff')); p.r(178, 12, 8, 7, '#d8dce8').r(179, 13, 6, 5, '#4c8cd0').r(180, 14, 2, 3, '#f0c094')
    p.r(64, 65, 80, 9, H_[3]).r(64, 65, 80, 1, H_[4]).r(64, 73, 80, 1, H_[0]).r(64, 74, 80, 10, H_[2]).r(64, 83, 80, 1, H_[0]).r(63, 65, 1, 19, H_[0]).r(144, 65, 1, 19, H_[0]).r(64, 64, 80, 1, H_[0]); [p.r(x, 76, 13, 6, H_[1]).r(x, 76, 13, 1, H_[0]).r(x + 1, 81, 12, 1, H_[3]) for x in (66, 82, 98, 114, 129)]; p.r(66, 84, 80, 3, '#8c5c30')
    for x in (16, 160):                                             # Pflanzen
        p.drauf(stift(20, 30, lambda b: (b.e([(5, 20), (15, 20), (13.6, 28), (6.4, 28)], R('#c86838'), glanz=True), b.f([(2, 12), (5, 4), (10, 2), (15, 4), (18, 12), (14, 19), (6, 19)], LAUB), b.f([(4, 11), (8, 5), (12, 8), (10, 15), (5, 15)], LAUB, glanz=True, schatten=1), b.f([(10, 13), (15, 8), (17, 13), (13, 18)], LAUB, schatten=1))), x - 2, 98)
    p.r(76, 128, 40, 14, '#6c1c28').r(77, 129, 38, 12, '#c03c48').r(79, 131, 34, 8, '#d85c60').r(77, 129, 38, 1, '#e87c7c'); p.m(92, 132, ['..bbbb..', '.bwbwbb.', 'bbwwwwbb', '.bwbwbb.', '..bbbb..'], dict(b='#7c3c20', w='#ffffff')); return p.bild()
if __name__ == '__main__' and '-d' in sys.argv:
    z = 5; N = [n for n in DING if DING[n]['h'] > 1]; sp = 14; im = Image.new('RGB', (sp * 25 * z, -(-len(N) // sp) * 41 * z), (126, 203, 132))
    for i, n in enumerate(N): g = DING[n]['fn'](); g = g.resize((g.width * z, g.height * z), 0); im.paste(g, ((i % sp) * 25 * z, (i // sp + 1) * 41 * z - g.height), g)
    im.save(sys.argv[1]); print(len(N), im.size); sys.exit()
if __name__ == '__main__':
    z = 4; n = len(BODEN); sp = 6; im = Image.new('RGB', (sp * 264, -(-n // sp) * 264))
    for i, (k, fn) in enumerate(BODEN.items()): im.paste(Image.fromarray(fn().a).resize((256, 256), 0), ((i % sp) * 264, (i // sp) * 264))
    im.save(sys.argv[1]); print(list(BODEN))
