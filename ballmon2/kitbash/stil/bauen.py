"""Baukasten für Häuser und Stadien: Dächer, Wände, Fenster, Türen, Schilder, Schüssel. Gleiche Regeln wie bei den Figuren: schwarze Kontur, fünf harte Stufen, Licht von links oben."""
from kacheln import *
def hs(*a):
    h = 2166136261
    for v in a: h = ((h ^ (int(v) & 0xffffffff)) * 16777619) & 0xffffffff
    return (h ^ (h >> 13)) & 0x7fffffff
SCHRIFT = dict(A='.#./#.#/###/#.#/#.#', B='##./#.#/##./#.#/##.', C='.##/#../#../#../.##', D='##./#.#/#.#/#.#/##.', E='###/#../##./#../###', F='###/#../##./#../#..', G='.##/#../#.#/#.#/.##', H='#.#/#.#/###/#.#/#.#', I='#/#/#/#/#', K='#.#/#.#/##./#.#/#.#', L='#../#../#../#../###',
 M='#...#/##.##/#.#.#/#...#/#...#', N='#..#/##.#/#.##/#..#/#..#', O='.#./#.#/#.#/#.#/.#.', P='##./#.#/##./#../#..', R='##./#.#/##./#.#/#.#', S='.##/#../.#./..#/##.', T='###/.#./.#./.#./.#.', U='#.#/#.#/#.#/#.#/###', V='#.#/#.#/#.#/#.#/.#.', W='#...#/#...#/#.#.#/##.##/#...#', X='#.#/#.#/.#./#.#/#.#', Y='#.#/#.#/.#./.#./.#.', J='..#/..#/..#/#.#/.#.', Q='.#./#.#/#.#/##./.##', Z='###/..#/.#./#../###')
SCHRIFT[' '] = '../../../../..'; SCHRIFT['3'] = '##./..#/.#./..#/##.'
def tb(t, z=1): return sum(len(SCHRIFT[c].split('/')[0]) + 1 for c in t) * z - z
# ---- Dachmuster: Stufe 0 bis 4 je Bildpunkt (i nach rechts, j nach unten) ----
def d_ziegel(i, j, s):
    r = j // 5; return int(["322221", "322221", "222221", "122211", "011100"][j % 5][(i + 3 * (r % 2)) % 6]) if hs(r, (i + 3 * (r % 2)) // 6, s) % 9 else int(["433332", "333332", "333332", "233322", "011100"][j % 5][(i + 3 * (r % 2)) % 6])
def d_schindel(i, j, s):
    r = j // 4; o = i + (r * 3) % 7; k = o // 6; t = [2, 2, 3, 2, 1][hs(r, k, s) % 5]; return 0 if j % 4 == 3 and hs(i, j) % 6 else 1 if o % 6 == 5 else min(4, t + 1) if j % 4 == 0 else t
def d_schiefer(i, j, s):
    r = j // 4; o = i + 4 * (r % 2); t = 3 if hs(r, o // 8, s) % 4 == 0 else 2; return 1 if j % 4 == 3 or o % 8 == 7 else t + 1 if j % 4 == 0 and o % 8 < 3 else t
def d_blech(i, j, s): return [3, 2, 2, 2, 2, 1, 0][i % 7] if j % 14 != 13 else 1
def d_stroh(i, j, s): q = hs(i, (j + hs(i, 3) % 4) // 5, s) % 7; return 1 if j % 11 == 10 else 3 if q < 2 else 1 if q == 2 else 4 if q == 3 and j % 5 == 0 else 2
def d_bretter(i, j, s): r = j // 5; return 0 if j % 5 == 4 else 3 if j % 5 == 0 else 1 if (i + r * 11) % 23 == 0 else [2, 2, 2, 3, 1][hs(r, (i + r * 11) // 23, s) % 5]
def d_glatt(i, j, s): return 3 if j % 8 == 0 else 2
def d_glas(i, j, s): return 0 if i % 9 == 8 or j % 9 == 8 else 4 if (i + j) % 18 in (3, 4) else 3 if (i + j) % 18 in (2, 5, 9) else 2
DACH = dict(ziegel=d_ziegel, schindel=d_schindel, schiefer=d_schiefer, blech=d_blech, stroh=d_stroh, bretter=d_bretter, glatt=d_glatt, glas=d_glas)
# ---- Wandmuster ----
def w_putz(i, j, s): return 3 if hs(i // 3, j // 2, s) % 23 == 0 else 1 if hs(i // 2, j, s) % 97 == 0 else 2
def w_backstein(i, j, s): r = j // 4; o = i + 4 * (r % 2); return 0 if j % 4 == 3 else 1 if o % 8 == 7 else 3 if hs(r, o // 8, s) % 4 == 0 else 1 if hs(r, o // 8, s) % 9 == 0 else 2
def w_bretter(i, j, s): return 1 if j % 5 == 4 else 3 if j % 5 == 0 else 1 if (i + (j // 5) * 13) % 27 == 0 else 2
def w_latten(i, j, s): return 0 if i % 6 == 5 else 3 if i % 6 == 0 else 1 if hs(i // 6, j // 7, s) % 7 == 0 and j % 7 == 0 else 2
def w_stein(i, j, s): r = j // 6; o = i + (r * 5) % 10; k = o // 10; return 0 if j % 6 == 5 or o % 10 == 9 else 3 if j % 6 == 0 or o % 10 == 0 else [2, 2, 3, 1][hs(r, k, s) % 4]
def w_marmor(i, j, s): r = j // 8; o = i + 7 * (r % 2); return 1 if j % 8 == 7 or o % 14 == 13 else 3 if j % 8 == 0 else 1 if hs(i, j, s) % 61 == 0 else 2
def w_blech(i, j, s): return [3, 2, 2, 1][i % 4]
def w_staemme(i, j, s): return [3, 2, 2, 1, 0][j % 5]
def w_glas(i, j, s): return 0 if i % 8 == 7 or j % 7 == 6 else 4 if (i + j) % 21 in (4, 5) else 3 if (i + j) % 21 in (3, 6, 10) else 2
WAND = dict(putz=w_putz, backstein=w_backstein, bretter=w_bretter, latten=w_latten, stein=w_stein, marmor=w_marmor, blech=w_blech, staemme=w_staemme, glas=w_glas)
GLAS = F('#3c6c9c', '#5c9cd4', '#8cc8f0', '#c4e8fc', '#ffffff'); MESSING = F('#5c3808', '#a87018', '#e8b438', '#fce07c', '#fffce0'); DUNKEL = F('#0c0c14', '#1c1c28', '#2c2c3c', '#44445a', '#6c6c84')
class Bau(Px):
    def __init__(s, w, h, oben=8): super().__init__(w * 16, h * 16 + oben); s.o = oben; s.seed = w * 7 + h
    def flaeche(s, test, x0, y0, x1, y1, fn, R_, hell=0, a=255):
        """Fläche füllen: test(x, y) sagt ob, fn(i, j, seed) die Stufe, hell(x, y) oder Zahl verschiebt sie"""
        for y in range(max(0, y0), min(s.h, y1)):
            for x in range(max(0, x0), min(s.w, x1)):
                if test is None or test(x, y): t = fn(x - x0, y - y0, s.seed) + (hell(x, y) if callable(hell) else hell); s.a[y, x] = R_[max(0, min(4, t))] + (a,)
        return s
    def dach(s, x0, y0, x1, y1, art, R_, walm=5, first=True, traufe=True):
        """Dachfläche von vorn: oben schmaler (walm), helle linke und dunkle rechte Schräge, First und Traufe"""
        h = y1 - y0; ein = lambda y: walm * (1 - (y - y0) / max(1, h - 1)); fn = DACH[art]
        def hell(x, y): e = ein(y); k = walm * 1.6 * (y - y0) / max(1, h) + 1; return 1 if walm and x < x0 + e + k * .9 else -1 if walm and x >= x1 - e - k * 1.5 else 0
        s.flaeche(lambda x, y: x0 + ein(y) <= x < x1 - ein(y), x0, y0, x1, y1, fn, R_, hell)
        if first: e = round(walm); s.r(x0 + e, y0, x1 - x0 - 2 * e, 1, R_[4]).r(x0 + e, y0 + 1, x1 - x0 - 2 * e, 1, R_[3]).r(x0 + e, y0 + 2, x1 - x0 - 2 * e, 1, R_[0])
        if traufe: s.r(x0, y1 - 3, x1 - x0, 1, R_[3]).r(x0, y1 - 2, x1 - x0, 1, R_[1]).r(x0, y1 - 1, x1 - x0, 1, R_[0])
        return s
    def wand(s, x0, y0, x1, y1, art, R_, sockel=None, schatten=4):
        s.flaeche(None, x0, y0, x1, y1, WAND[art], R_, lambda x, y: (-1 if y < y0 + schatten else 0) + (-1 if x >= x1 - 2 else 0))
        if sockel: s.flaeche(None, x0, y1 - 4, x1, y1, w_stein, sockel, 0); s.r(x0, y1 - 4, x1 - x0, 1, sockel[3])
        return s
    def giebel(s, xm, y0, br, h, art, R_, dach, dick=4, kreuz=None):
        """Giebel nach vorn: dreieckige Wandfläche mit zwei Dachkanten. y0 = Spitze"""
        k = br / 2 / h
        s.flaeche(lambda x, y: abs(x + .5 - xm) <= (y - y0) * k, int(xm - br / 2), y0, int(xm + br / 2) + 1, y0 + h, WAND[art], R_, lambda x, y: -1 if abs(x + .5 - xm) > (y - y0) * k - 4 else 0)
        for y in range(y0 - dick, y0 + h):
            for x in range(int(xm - br / 2) - 4, int(xm + br / 2) + 5):
                d = abs(x + .5 - xm) - (y - y0) * k
                if 0 < d <= dick * k + .6 and 0 <= x < s.w and 0 <= y < s.h: li = x + .5 < xm; f = (d - 0) / (dick * k + .6); s.a[y, x] = dach[(4 if f > .72 else 3 if f > .3 else 0) if li else (3 if f > .72 else 1 if f > .3 else 0)] + (255,)
        return s
    def fenster(s, x, y, w=9, h=9, rahmen=None, laden=None, kasten=False, kreuz=True, bogen=False):
        r = rahmen or F('#4c3418', '#a8845c', '#f0e4cc', '#ffffff', '#ffffff')
        if laden: [s.r(q, y - 1, 3, h + 2, laden[2]).r(q, y - 1, 1, h + 2, laden[3]).r(q + 2, y - 1, 1, h + 2, laden[1]) or [s.r(q, y + 1 + 3 * k, 3, 1, laden[1]) for k in range((h + 1) // 3)] for q in (x - 4, x + w + 1)]
        s.r(x - 1, y - 1, w + 2, h + 2, r[0]); s.r(x, y, w, h, GLAS[2], 252)
        for j in range(h):
            for i in range(w):
                q = i + j
                if q in (2, 3) or q == w: s.a[y + j, x + i] = GLAS[3] + (252,)
                elif j > h * .6 and i > w * .5: s.a[y + j, x + i] = GLAS[1] + (252,)
        s.a[y, x:x + w] = GLAS[1] + (252,)
        if kreuz: s.r(x + w // 2, y, 1, h, r[2]); s.r(x, y + h // 2 - (h > 8), w, 1, r[2])
        if bogen: s.r(x - 1, y - 1, 1, 1, s.a[y - 2, x - 1, :3]).r(x + w, y - 1, 1, 1, s.a[y - 2, x + w, :3]); s.r(x, y, 1, 1, r[0]).r(x + w - 1, y, 1, 1, r[0])
        s.r(x - 2, y + h + 1, w + 4, 1, r[3]).r(x - 2, y + h + 2, w + 4, 1, r[1])
        if kasten:
            s.r(x - 1, y + h, w + 2, 3, '#8c5830').r(x - 1, y + h + 2, w + 2, 1, '#5c3418')
            for i in range(-1, w + 1): s.r(x + i, y + h - 1 - (i % 2), 1, 2, ['#48a058', '#f86878', '#48a058', '#fce064'][i % 4])
        return s
    def tuer(s, x, y1, w=12, h=20, R_=None, art='holz', stufe=True, licht=False):
        """x = links, y1 = Unterkante"""
        R_ = R_ or F('#3a1c0c', '#7a4824', '#a86c3c', '#d09c64', '#f0cc9c'); y = y1 - h; s.r(x - 2, y - 2, w + 4, h + 2, R_[0]).r(x - 1, y - 1, w + 2, h + 1, R_[3]).r(x + w, y, 1, h, R_[1]).r(x, y, w, h, R_[2])
        if art == 'holz':
            for i in range(3, w, 4): s.r(x + i, y, 1, h, R_[1])
            s.r(x, y, w, 1, R_[1]).r(x + 2, y + 4, w - 4, 5, GLAS[2], 252).r(x + 2, y + 4, w - 4, 1, GLAS[1], 252).r(x + 3, y + 5, 2, 2, GLAS[4], 252).r(x + w // 2 - 1 + w % 2, y + 4, 1, 5, R_[1]); s.r(x + w - 3, y + 12, 2, 2, MESSING[3])
        elif art == 'glas':
            s.r(x, y, w, h, GLAS[2], 252)
            for j in range(h):
                for i in range(w):
                    if (i + j) % 11 in (2, 3): s.a[y + j, x + i] = GLAS[3] + (252,)
            s.r(x + w // 2 - 1, y, 2, h, R_[2]).r(x, y, w, 1, GLAS[1], 252).r(x + w // 2 - 3, y + 9, 1, 5, R_[3]).r(x + w // 2 + 2, y + 9, 1, 5, R_[3])
        elif art == 'loch':
            s.r(x, y, w, h, '#0c0a12'); s.r(x, y, w, 3, '#1c1824')
        elif art == 'tor':
            for i in range(w):
                if i % 4 == 3: s.r(x + i, y, 1, h, R_[1])
                elif i % 4 == 0: s.r(x + i, y, 1, h, R_[3])
            s.r(x + w // 2 - 1, y, 2, h, R_[0]); [s.r(x, y + q, w, 2, R_[1]).r(x, y + q, w, 1, R_[3]) for q in (3, h - 6)]; s.r(x + w // 2 - 4, y + h // 2, 2, 3, MESSING[3]).r(x + w // 2 + 2, y + h // 2, 2, 3, MESSING[3])
        if stufe: s.r(x - 3, y1 - 2, w + 6, 2, '#b8b4bc').r(x - 3, y1 - 2, w + 6, 1, '#e4e0e8').r(x - 3, y1, w + 6, 1, '#6c6874')
        if licht: [s.r(q, y + 1, 3, 4, '#ffe08c', 253).r(q + 1, y + 2, 1, 1, '#ffffff', 253).r(q, y, 3, 1, DUNKEL[2]).r(q, y + 5, 3, 1, DUNKEL[2]) for q in (x - 7, x + w + 4)]
        return s
    def vordach(s, x, y, w, R_, h=5):
        for i in range(w): st = (i // 4) % 2; c = R_ if st else WEISS_; s.r(x + i, y, 1, h, c[3 if i % 4 == 0 else 2]).r(x + i, y + h, 1, 1 if i % 4 in (1, 2) else 0, c[1]).r(x + i, y + h - 1, 1, 1, c[1])
        return s.r(x, y - 1, w, 1, R_[0]).r(x, y, w, 1, WEISS_[4])
    def schrift(s, t, x, y, c, a=255, z=1):
        for ch in t:
            g = SCHRIFT[ch].split('/')
            for j, r in enumerate(g):
                for i, q in enumerate(r):
                    if q == '#': s.r(x + i * z, y + j * z, z, z, c, a)
            x += (len(g[0]) + 1) * z
        return s
    def tafel(s, t, xm, y, R_, c='#ffffff', z=1, a=255, rand=3):
        w = tb(t, z) + 2 * rand; x = int(xm - w / 2); h = 5 * z + 4; s.r(x - 1, y - 1, w + 2, h + 2, R_[0]).r(x, y, w, h, R_[2]).r(x, y, w, 1, R_[3]).r(x, y + h - 1, w, 1, R_[1]); return s.schrift(t, x + rand, y + 2, c, a, z)
    def schornstein(s, x, y, w=7, h=12, R_=None, art='backstein'):
        R_ = R_ or F('#3c1810', '#7c3c2c', '#a85c44', '#cc8464', '#ecb49c'); s.flaeche(None, x, y, x + w, y + h, WAND[art], R_, lambda a, b: -1 if a >= x + w - 2 else 0); return s.r(x - 1, y - 2, w + 2, 3, R_[3]).r(x - 1, y, w + 2, 1, R_[1]).r(x + 1, y - 2, w - 2, 1, '#1c1420')
    def fahne(s, x, y, c, h=14, li=False):
        R_ = R(c); s.r(x, y, 1, h, '#8c90a4').r(x, y - 1, 1, 1, MESSING[3])
        for i in range(8): dy = [0, 0, 1, 1, 0, 0, -1, 0][i]; s.r(x - 1 - i if li else x + 1 + i, y + dy, 1, 5, R_[3 if i in (0, 1, 5) else 2 if i < 7 else 1])
        return s
    def lampe(s, x, y): return s.r(x, y, 3, 1, DUNKEL[2]).r(x, y + 1, 3, 4, '#ffd870', 253).r(x + 1, y + 2, 1, 1, '#ffffff', 253).r(x, y + 5, 3, 1, DUNKEL[2])
    def verschneien(s, bis, tief=6, x0=0, x1=None):
        """Schnee auf alles, was nach oben zeigt, bis Zeile bis"""
        for x in range(x0, x1 or s.w):
            y = 0; frei = True; n = 0
            while y < bis:
                v = s.a[y, x, 3] > 0
                if v and frei:
                    d = max(2, round(tief + 1.8 * math.sin(x * .55) + 1.2 * math.sin(x * 1.3 + 1) - n * 2)); n += 1
                    for k in range(d):
                        if y + k < min(s.h, bis) and s.a[y + k, x, 3]: s.a[y + k, x] = ((196, 214, 236) if k == d - 1 else (228, 238, 250) if k == d - 2 or x > s.w * .8 else (255, 255, 255)) + (255,)
                    y += d; frei = False; continue
                if not v: frei = True
                y += 1
        return s
    def zapfen(s, x0, x1, y):
        for x in range(x0, x1):
            q = hs(x, 5) % 7
            if q < 3 and hs(x - 1, 5) % 7 >= 3: s.r(x, y, 1, 2 + q * 2, '#c4e4fc').r(x, y, 1, 1, '#ffffff')
        return s
    def fertig(s): s.kontur(); return s.bild()
WEISS_ = F('#5c5c74', '#b8b8cc', '#ececf4', '#ffffff', '#ffffff')
HAUS = {}
def haus(name):
    def d(fn): HAUS[name] = fn; return fn
    return d
# ---- Stadion als Schüssel ----
def schuessel(b, cy, rx, ry, wh, wand, WR, feld=('#e8c050', '#c83838'), leute=('#e8c050', '#ffffff', '#c83838', '#4c5ccc'), rand=None, tor=28, gras=None, bogen=9, exp=2.7, mitte=None):
    """cy = Mitte des Rands, rx, ry = Größe, wh = Wandhöhe. Man schaut von vorn oben hinein: hinten sieht man die Tribüne, vorn die Außenwand."""
    cx = b.w / 2; rand = rand or WR; G = gras or F('#1c5c34', '#3c9450', '#54b064', '#74cc7c', '#ffffff'); f = lambda x, y, k=0, dy=0: (abs(x + .5 - cx) / (rx - k)) ** exp + (abs(y + .5 - cy - dy) / (ry - k * .8)) ** exp
    unten = lambda x: cy + ry * max(0, 1 - (abs(x + .5 - cx) / rx) ** exp) ** (1 / exp)
    for x in range(b.w):                                       # Außenwand
        if abs(x + .5 - cx) > rx: continue
        yb = unten(x); u = math.asin(max(-1, min(1, (x + .5 - cx) / rx))) * rx; hell = 1 if x < cx - rx * .82 else -1 if x > cx + rx * .72 else -2 if x > cx + rx * .93 else 0
        for y in range(int(cy), min(b.h, int(yb + wh * (.55 + .45 * max(0, 1 - (abs(x + .5 - cx) / rx) ** 4)) + .5))):
            if f(x, y) <= 1: continue
            j = int(y - yb); t = wand(int(u + 400), j, b.seed) + hell - (1 if j < 3 else 0); b.a[y, x] = WR[max(0, min(4, t))] + (255,)
    fx, fy, fd = rx - 25, ry - 13, 5                                  # Spielfeld liegt etwas tiefer
    for y in range(b.h):
        for x in range(b.w):
            if f(x, y) > 1: continue
            if f(x, y, 4) > 1: d = (x - cx) * .5 - (cy - y); b.a[y, x] = rand[4 if y < cy and x < cx else 3 if y < cy or x < cx else 2] + (255,); continue
            if f(x, y, 5) > 1: b.a[y, x] = rand[0] + (255,); continue
            X, Y = (x + .5 - cx) / fx, (y + .5 - cy - fd) / fy
            if abs(X) <= 1 and abs(Y) <= 1 and abs(X) ** 6 + abs(Y) ** 6 < 1.12:
                k = int((X + 1) * 5.999); c = G[2 if k % 2 else 3]
                if abs(X) > .84: c = R(feld[0 if X < 0 else 1])[2]
                if abs(abs(X) - .84) < .7 / fx or abs(X) < .6 / fx: c = (255, 255, 255)
                elif abs(Y) > 1 - 1.3 / fy: c = (240, 248, 240)
                elif abs(X) < .84 and abs((X + .84) / .168 % 1 - .5) > .5 - .5 / (fx * .168) and int(y) % 2: c = G[4]
                b.a[y, x] = tuple(c) + (255,)
            else:                                                 # Ränge: Reihen mit Publikum
                d = max(abs(X) * fx - fx, abs(Y) * fy - fy); r = int(max(abs(x + .5 - cx) / rx * 26, abs(y + .5 - cy - 2) / ry * 21)); hint = y < cy + fd; seit = abs(X) > 1.02 and not hint; q = hs(x // 2, y // 2, 5) % 7; voll = x % 2 == 0 and y % 2 == 0
                c = H(leute[q]) if q < len(leute) and voll and (hint or seit and y < cy + ry * .5) else (H('#6c6478') if y % 4 < 2 else H('#847c94')) if hint else H('#5c5468'); b.a[y, x] = tuple(c) + (255,)
                if 0 < d < 1.6: b.a[y, x] = H('#3c3448') + (255,)
    if mitte: mitte(b, int(cx), int(cy + fd))
    for sx in (-1, 1):                                             # Torstangen
        x = int(cx + sx * (fx - 1)); y = int(cy + fd); b.r(x, y - 5, 1, 9, MESSING[3]).r(x - 1, y - 9, 1, 5, MESSING[3]).r(x + 1, y - 9, 1, 5, MESSING[3]).r(x - 1, y - 5, 3, 1, MESSING[2])
    return cx, int(cy + ry)
def flutlicht(b, x, y, h, li=True):
    M = F('#1c1c28', '#4c5064', '#747a90', '#a4aabc', '#dce0ec'); b.r(x, y + 7, 2, h, M[2]).r(x, y + 7, 1, h, M[3]); b.r(x - 5, y, 12, 8, M[1]).r(x - 5, y, 12, 1, M[3])
    for i in range(3):
        for j in range(2): b.r(x - 4 + i * 4, y + 1 + j * 3, 3, 2, '#fff4b4', 253).r(x - 4 + i * 4, y + 1 + j * 3, 1, 1, '#ffffff', 253)
    return b
def portal(b, xm, y1, w, h, R_, TR, schild=None, sc='#ffffff', dach=None):
    """Vorbau mit Doppeltor, y1 = Unterkante"""
    x = int(xm - w / 2); b.flaeche(None, x, y1 - h, x + w, y1, w_glatt, R_, lambda a, c: 1 if a < x + 2 else -1 if a >= x + w - 3 else 0); b.r(x - 2, y1 - h - 3, w + 4, 4, R_[3]).r(x - 2, y1 - h - 3, w + 4, 1, R_[4]).r(x - 2, y1 - h, w + 4, 1, R_[1]).r(x - 3, y1 - h - 4, w + 6, 1, R_[0])
    b.r(x - 1, y1 - h, 1, h, R_[0]).r(x + w, y1 - h, 1, h, R_[0]); b.tuer(int(xm - 12), y1, 24, 19, TR, 'tor')
    if schild: b.tafel(schild, xm, y1 - h + 1 - 8, DUNKEL, sc, 1, 253)
    return b
def w_glatt(i, j, s): return 2
def w_bogen(w=12, hoch=15, oben=5):
    """Wand mit Rundbögen"""
    def fn(i, j, s):
        k = i % w - w / 2 + .5; r = w / 2 - 2.2; y = j - oben
        if y < -1: return 3 if j in (0, 1) else 1 if j == 2 else 2
        inn = abs(k) <= r and (y > r or (k * k + (y - r) ** 2) <= r * r) and y < hoch; rn = abs(k) <= r + 1.2 and (y > r or (k * k + (y - r) ** 2) <= (r + 1.2) ** 2) and y < hoch
        return -9 if inn and y > 1 else 0 if inn else 4 if rn else 2 if y < hoch else 3 if y < hoch + 1.5 else 1
    return fn
def sheet(out, N, z=3, sp=3):
    I = [(n, HAUS[n]()) for n in N]; R_ = [I[i:i + sp] for i in range(0, len(I), sp)]; W = max(sum(q.width * z + 12 for _, q in r) for r in R_); Hh = sum(max(q.height for _, q in r) * z + 12 for r in R_); im = Image.new('RGB', (W, Hh), (126, 203, 132)); y = 0
    for r in R_:
        x = 6; h = max(q.height for _, q in r) * z
        for n, q in r: g = q.resize((q.width * z, q.height * z), 0); im.paste(g, (x, y + h - g.height + 6), g); x += g.width + 12
        y += h + 12
    im.save(out); print(im.size)
