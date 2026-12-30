"""Kampfhintergründe: Streifen von 240 x 48 über dem Horizont. In den Städten sieht man das Stadion von innen, auf den Routen die Landschaft.
Zwei Bilder je Stadion: Im zweiten sind andere Leute aufgesprungen. Ferne Dinge bekommen wenig Kontrast, damit die Ballmons davor gut zu sehen sind"""
from bauen import *
BR, HO = 240, 48
B4 = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))
hx = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) if isinstance(c, str) else tuple(max(0, min(255, int(q))) for q in c[:3])
def mix(a, b, k): a, b = hx(a), hx(b); return tuple(round(p + (q - p) * k) for p, q in zip(a, b))
class Kul(Bau):
    def __init__(s): Px.__init__(s, BR, HO); s.o, s.seed = 0, 5
    def r(s, x, y, w, h, c, a=255): return Px.r(s, int(round(x)), int(round(y)), int(w), int(h), c, a)
    def set(s, x, y, c):
        if 0 <= x < BR and 0 <= y < HO: s.a[int(y), int(x)] = hx(c) + (255,)
    def himmel(s, F_, y0=0, y1=HO, hart=2.4):
        """Farbverlauf in Stufen, an den Übergängen gerastert"""
        n = len(F_) - 1
        for y in range(y0, y1):
            t = (y - y0) / max(1, y1 - 1 - y0) * n; k = min(n - 1, int(t)); f = max(0, min(1, (t - k - .5) * hart + .5))
            for x in range(BR): s.set(x, y, F_[k + 1] if f * 16 > B4[y % 4][x % 4] + .5 else F_[k])
        return s
    def scheibe(s, x, y, r, c):
        for j in range(-int(r) - 1, int(r) + 2):
            for i in range(-int(r) - 1, int(r) + 2):
                if i * i + j * j <= r * r: s.set(x + i, y + j, c)
        return s
    def wolke(s, x, y, g=1, F_=('#ffffff', '#e0eefa', '#bcd8ee')):
        L = [(0, 0, 4), (6, -2, 5.4), (13, -1, 5), (19, 1, 3.6)]
        for i, j, r in L: s.scheibe(x + i * g, y + j * g, r * g, F_[1])
        for i, j, r in L: s.scheibe(x + i * g - .6, y + j * g - 1, (r - 1.2) * g, F_[0])
        for i in range(int(-4 * g), int(24 * g)): s.set(x + i, y + 4 * g, F_[2]) if s.a[min(HO - 1, max(0, int(y + 3 * g))), int(x + i) % BR][0] > 215 else None
        return s
    def huegel(s, fn, R_, y1=HO, korn=7, rand=True):
        """Hügelkette: fn(x) = Höhe der Kante. Oben ein heller Rand, nach unten gerastert dunkler"""
        for x in range(BR):
            y = int(round(fn(x)))
            for j in range(max(0, y), y1): t = (j - y) / 14; s.set(x, j, R_[3] if rand and j == y else R_[1] if t * 16 > B4[j % 4][x % 4] + 5 else R_[3] if j < y + 4 and hs(x, j, 3) % korn == 0 else R_[2])
        return s
    def berge(s, L, R_, schnee=None, y1=HO):
        """L: (x, Höhe, halbe Breite). Links hell, rechts im Schatten, oben Schnee"""
        for xm, h, b in L:
            for j in range(h):
                y = y1 - h + j; w = b * j / h
                for i in range(int(-w), int(w) + 1):
                    z = i + round(math.sin(j * .7 + xm) * 1.6 + math.sin(j * .23) * 2); li = z < 0; c = R_[3 if li and hs(i // 3, j // 2, xm) % 4 else 2 if li else 1 if hs(i // 3, j // 3, xm) % 5 else 0]
                    if schnee and j < h * .34 + (hs(i, xm) % 5) - 1: c = schnee[0] if li else schnee[1]
                    s.set(xm + i, y, c)
        return s
    def baum(s, x, y, r, R_): return s.scheibe(x, y, r + .8, R_[0]).scheibe(x, y - .4, r, R_[1]).scheibe(x - .6, y - 1.2, r - 1, R_[2]).scheibe(x - 1.2, y - 2, max(.6, r - 2.4), R_[3])
    def tanne(s, x, y, h, R_, schnee=None):
        for j in range(h):
            w = (j % 5) * .5 + j * .3
            for i in range(-int(w), int(w) + 1): s.set(x + i, y - h + j, schnee if schnee and (j % 5 < 2 and i <= 0) else R_[2] if i < 0 else R_[1])
        return s.r(x, y - 1, 1, 2, R_[0])
    def raenge(s, y0, y1, team, sitz, bild=0, x0=0, x1=BR, luft='#404860', dunst=.34, voll=9, treppe=48, reihe=5, grund=True):
        """Publikum in Reihen: Kopf, Haare, Trikot. Hinten dunstiger, vorn klarer. bild = 1: andere springen auf"""
        R_ = R(sitz); haut = ['#f0b88c', '#d49868', '#94603c', '#f8d4b8', '#b87c50']; haar = ['#30242c', '#6c4428', '#d8a848', '#b85030', '#c8c8d4']; n = max(1, (y1 - y0) // reihe)
        for r in range(n):
            y = y0 + r * reihe; d = dunst * (1 - r / n) + .1; m = lambda c: mix(c, luft, d)
            for x in range(x0, x1) if grund else (): [s.set(x, y + j, m(R_[1] if j < reihe - 1 else R_[0])) for j in range(reihe)]
            o = (r * 3) % 5
            for i in range((x1 - x0) // 5 + 2):
                x = x0 + i * 5 - o; h = hs(i, r, 17 + n)
                if treppe and (x - x0 + r) % treppe < 5:
                    for a in range(5): [s.set(x + a, y + j, m(R_[3] if j == 0 else R_[2])) for j in range(reihe) if x0 <= x + a < x1]
                    continue
                if h % 10 >= voll: continue
                auf = (h // 7) % 5 == bild * 2; q = y - (1 if auf else 0); T = team[(h // 11) % len(team)]; H_ = haut[(h // 13) % 5]; HA = haar[(h // 29) % 5]
                for a, b, c in ((1, 0, HA), (2, 0, HA), (1, 1, H_), (2, 1, H_), (0, 2, T), (1, 2, T), (2, 2, T), (3, 2, T), (0, 3, T), (1, 3, T), (2, 3, T), (3, 3, T)):
                    if x0 <= x + a < x1: s.set(x + a, q + b, m(c if b != 3 else mix(c, '#000000', .22)))
                if auf:
                    for a in (0, 3):
                        if x0 <= x + a < x1: s.set(x + a, q, m(H_)); s.set(x + a, q + 1, m(H_))
        return s
    def bande(s, y, felder, h=7):
        """Werbebanden am Spielfeldrand: (Breite, Farbe, Schrift, Schriftfarbe)"""
        x = 0; i = 0
        while x < BR:
            w, f, t, tf = felder[i % len(felder)]; R_ = R(f); s.r(x, y, w, h, R_[2]).r(x, y, w, 1, R_[3]).r(x, y + h - 1, w, 1, R_[0]).r(x + w - 1, y, 1, h, R_[0])
            if t: s.schrift(t, x + (w - tb(t)) // 2, y + 1, tf)
            x += w; i += 1
        return s
    def mast(s, x, y, unten, licht='#fffbe0', stahl='#5c6880'):
        S = R(stahl); s.r(x, y + 6, 2, unten - y - 6, S[2]).r(x + 1, y + 6, 1, unten - y - 6, S[1])
        s.r(x - 6, y, 14, 7, S[0]); [s.r(x - 5 + 4 * i, y + 1 + 3 * j, 3, 2, licht) for i in range(3) for j in range(2)]; return s
    def fertig_(s): return Image.fromarray(s.a.astype('uint8'), 'RGBA')
KUL = {}
def kulisse(n, bilder=1):
    def d(fn): KUL[n] = (bilder, fn); return fn
    return d
W2 = '#ffffff'
# ---------- Stadien von innen ----------
@kulisse('korn', 2)
def korn(b):
    """Harvest Field: Abendsonne, Ränge aus Strohballen, dahinter Mais und eine Mühle"""
    k = Kul().himmel(['#f49c54', '#f8b868', '#fcd48c', '#fdeab4']); k.scheibe(196, 15, 10, '#fff0b8').scheibe(196, 15, 7.6, '#fffbe4'); k.wolke(26, 8, 1, ('#fff2d8', '#fcd8a4', '#f0b47c')).wolke(120, 5, .8, ('#fff2d8', '#fcd8a4', '#f0b47c'))
    k.huegel(lambda x: 23 + 3 * math.sin(x * .03) + 1.6 * math.sin(x * .08), R('#d8a44c'), rand=True); k.r(58, 13, 7, 12, '#b8503c').r(58, 13, 2, 12, '#d8705c').r(56, 11, 11, 2, '#7c3028').r(61, 9, 1, 2, '#7c3028')
    for w in range(4):
        for q in range(2, 9): k.set(61 + math.cos(.5 + w * math.pi / 2) * q, 13 + math.sin(.5 + w * math.pi / 2) * q, '#fff4dc' if q > 3 else '#8c5c34')
    for x in range(0, BR, 3): h = 6 + hs(x, 4) % 5; k.r(x, 31 - h, 2, h, '#6c9438').r(x, 31 - h, 1, h, '#94bc4c'); k.r(x, 31 - h, 2, 2, '#f0c848') if hs(x, 9) % 3 == 0 else None
    S = R('#e0b04c')
    for r in range(2):
        y = 27 + r * 7
        for x in range(-6 * r, BR, 18):
            k.r(x, y, 18, 8, S[2]).r(x, y, 18, 1, S[4]).r(x, y + 7, 18, 1, S[0]).r(x + 17, y, 1, 8, S[1]).r(x + 5, y, 1, 7, S[1]).r(x + 12, y, 1, 7, S[1]); [k.set(x + 1 + hs(x, i, r) % 16, y + 1 + hs(i, x, r) % 6, S[3]) for i in range(9)]
    k.raenge(23, 37, ['#e8543c', '#4c8c3c', '#f8e4a0', '#3c6cb0', '#c87830'], '#c8943c', b, luft='#f4c478', dunst=.1, voll=6, treppe=0, reihe=7, grund=False); return k.bande(40, [(60, '#4c8c3c', 'HARVEST FIELD', '#fff4c0'), (30, '#e8c050', None, ''), (34, '#c84c38', 'MESSIS', W2), (30, '#e8c050', None, '')])
@kulisse('luft', 2)
def luft_(b):
    """Summit Field: Granitränge, dahinter Gipfel und Seilbahn"""
    k = Kul().himmel(['#5c94d8', '#7cb0e8', '#a4ccf4', '#d0e8fc']); k.wolke(150, 20, .9).wolke(10, 17, .8); G = R('#8c98b8'); k.berge([(20, 34, 30), (78, 42, 36), (140, 36, 30), (196, 44, 38), (238, 34, 28)], (mix(G[0], '#a4ccf4', .3), mix(G[1], '#a4ccf4', .3), mix(G[2], '#a4ccf4', .25), mix(G[3], '#a4ccf4', .2)), ('#ffffff', '#d4e4f8'), 38)
    for x in range(BR): k.set(x, 9 + x * .05 + math.sin(x / BR * 3.1) * 5, '#4c5878')
    [k.r(x, int(10 + x * .05 + math.sin(x / BR * 3.1) * 5), 9, 6, '#cc4038').r(x, int(10 + x * .05 + math.sin(x / BR * 3.1) * 5), 9, 1, '#f47c68').r(x + 1, int(12 + x * .05 + math.sin(x / BR * 3.1) * 5), 7, 2, '#c8e8fc') for x in (52, 168)]
    k.raenge(25, 40, ['#3c8ce8', '#e8f0fc', '#e87c38', '#4c5c94', '#f8d060'], '#8890a8', b, luft='#a4bce0', dunst=.3); k.r(0, 23, BR, 2, '#c4ccdc').r(0, 24, BR, 1, '#6c7690'); return k.bande(40, [(58, '#4c5c94', 'SUMMIT FIELD', W2), (40, '#8890a8', None, ''), (30, '#e87c38', 'ALTUS', W2), (24, '#8890a8', None, '')])
@kulisse('wind', 2)
def wind_(b):
    """Lakefront Stadium: links und rechts Ränge, in der Mitte offen zum See, mit Leuchtturm und Segeln"""
    k = Kul().himmel(['#5cacec', '#84c4f4', '#b0dcfa', '#dcf2fe'], 0, 29); k.wolke(82, 9).wolke(136, 13, .8); k.himmel(['#58a4e4', '#4490d8', '#3478c0'], 27, 41)
    for i in range(46): x, y = 60 + hs(i, 3) % 120, 28 + hs(i, 5) % 13; k.r(x, y, 3 + hs(i, 7) % 5, 1, '#a8d8f8' if i % 3 else '#e8f8ff')
    for x, y, g in ((92, 27, 9), (112, 30, 12), (147, 28, 7)): [k.r(x - 1 - j // 2, y - g + j, 1 + j // 2, 1, '#ffffff') for j in range(g)]; [k.r(x + 1, y - g + 1 + j, 1 + j // 3, 1, '#f0a050') for j in range(g - 2)]; k.r(x - g // 2, y, g + 2, 2, '#7c4c34')
    k.r(164, 6, 8, 22, '#f4f4ec').r(170, 6, 2, 22, '#c4c8d4'); [k.r(164, y, 8, 4, '#d84444').r(170, y, 2, 4, '#a02c34') for y in (10, 18, 26)]; k.r(163, 2, 10, 4, '#fff0a0').r(162, 1, 12, 1, '#30405c').r(162, 5, 12, 1, '#30405c').r(160, 28, 18, 3, '#8c7c6c')
    T = ['#f4f8ff', '#30487c', '#e8544c', '#4ca4e0', '#f8d060']; k.raenge(13, 41, T, '#4c70a4', b, 0, 58, luft='#84b4dc', dunst=.3, reihe=5).raenge(13, 41, T, '#4c70a4', b, 184, 240, luft='#84b4dc', dunst=.3, reihe=5)
    for x in (58, 181): k.r(x, 11, 3, 31, '#e8ecf4').r(x + 2, 11, 1, 31, '#8c9cb8')
    k.r(0, 11, 58, 2, '#e8ecf4').r(184, 11, 56, 2, '#e8ecf4'); k.mast(28, 1, 12).mast(210, 1, 12); return k.bande(40, [(50, '#30487c', 'LAKEFRONT', W2), (24, '#e8ecf4', None, ''), (62, '#d84444', 'PORTUS MAGNUS', W2), (24, '#e8ecf4', None, '')])
@kulisse('laerm', 2)
def laerm_(b):
    """The Furnace: Stahlkuppel, Kräne, glühende Öfen zwischen den Rängen"""
    k = Kul().himmel(['#1c181c', '#2c2428', '#40302c', '#5c3c2c']); S = R('#54505c')
    for i in range(9): x = i * 30; k.r(x, 0, 4, 40, S[1]).r(x, 0, 1, 40, S[3]).r(x + 3, 0, 1, 40, S[0]); [k.set(x + 4 + j, 1 + j // 2, S[2]) or k.set(x + 30 - j, 1 + j // 2, S[1]) for j in range(14)]
    k.r(0, 7, BR, 3, S[2]).r(0, 7, BR, 1, S[3]).r(0, 9, BR, 1, S[0]); [k.set(x, 8, S[4]) for x in range(3, BR, 8)]
    for x in (40, 160): k.r(x, 10, 26, 5, '#d8a030').r(x, 10, 26, 1, '#fcd870').r(x, 14, 26, 1, '#7c5410'); [k.r(x + i, 10, 3, 5, '#28242c') for i in range(2, 26, 7)]; k.r(x + 12, 15, 1, 5, '#a8a0b0').r(x + 10, 20, 5, 2, '#a8a0b0')
    k.raenge(19, 40, ['#f08030', '#ffd060', '#c8ccd8', '#8c2c24', '#403c48'], '#48424c', b, luft='#4c3430', dunst=.34, treppe=60)
    for x in (12, 104, 196):
        k.r(x, 18, 32, 23, '#201a20').r(x + 1, 19, 30, 22, '#3c3438'); [k.r(x + 1, 19 + j * 5, 30, 1, '#544a50') for j in range(4)]; k.r(x + 7, 22, 18, 16, '#181014').r(x + 9, 24, 14, 14, '#d84c18').r(x + 10, 26, 12, 12, '#f88028').r(x + 12, 29, 8, 9, '#fcc850').r(x + 14, 33, 4, 5, '#fff4b8')
        [k.r(x + 8 + i * 4, 23, 1, 15, '#181014') for i in range(1, 4)]
    return k.bande(40, [(54, '#a83c20', 'THE FURNACE', '#ffe0a0'), (36, '#403c48', None, ''), (36, '#d8842c', 'FORNAX', '#301810'), (30, '#403c48', None, '')])
@kulisse('eis', 2)
def eis_(b):
    """The Frozen Tundra: Nacht, Polarlicht, Ränge aus Baumstämmen mit Schnee"""
    k = Kul().himmel(['#0c1430', '#142044', '#1c3058', '#2c4870']); [k.set(hs(i, 3) % BR, hs(i, 5) % 24, '#dce8ff' if i % 4 else '#fff4c8') for i in range(46)]
    for x in range(BR):
        for L_, F1, F2 in ((9 + 4 * math.sin(x * .035) + 2 * math.sin(x * .09), '#58e8b0', '#2c9c98'), (15 + 3 * math.sin(x * .05 + 2), '#9c8cf8', '#5c58b8')):
            for j in range(9): (lambda y: k.set(x, y, mix(F1 if j < 4 else F2, k.a[y, x][:3], .35 + j * .06)) if 0 <= y < HO and j * 1.7 < B4[j % 4][x % 4] + 6 else None)(int(L_ + j))
    k.berge([(34, 22, 26), (110, 26, 30), (190, 23, 28)], ('#1c2c50', '#243860', '#304c78', '#446490'), ('#c4dcf4', '#7c9cc8'), 32); T_ = R('#3c6c64'); [k.tanne(x, 33, 10 + hs(x) % 6, T_, '#dcecfc') for x in range(4, BR, 15)]
    k.raenge(27, 40, ['#4c5ccc', '#e8f0fc', '#38a08c', '#c84c5c', '#f0c860'], '#6c5040', b, luft='#304c78', dunst=.3)
    for y in (24,): k.r(0, y, BR, 3, '#84583c').r(0, y, BR, 1, '#b8845c').r(0, y + 2, BR, 1, '#4c3024').r(0, y - 1, BR, 1, '#ffffff'); [k.r(x, y - 1, 4 + hs(x) % 7, 2, '#ffffff') for x in range(0, BR, 13)]
    [k.r(x, 24, 4, 17, '#6c4830').r(x, 24, 1, 17, '#a87850').r(x - 1, 22, 6, 2, '#ffffff') for x in range(38, BR, 82)]; k.bande(40, [(62, '#2c4c84', 'FROZEN TUNDRA', '#e8f8ff'), (28, '#84583c', None, ''), (42, '#38807c', 'GLACIES', '#e8f8ff'), (28, '#84583c', None, '')]); [k.r(x, 40, 3 + hs(x, 2) % 9, 1 + hs(x, 3) % 2, '#ffffff') for x in range(0, BR, 11)]; return k
@kulisse('refs', 2)
def refs_(b):
    """Thorne Arena: Nacht, zwei Ränge, VIP-Logen, Leuchtbänder"""
    k = Kul().himmel(['#0c0818', '#180e2c', '#281444']); [k.r(i * 40 + 6, 0, 24, 3, '#30244c').r(i * 40 + 8, 2, 20, 2, '#f8f4ff') for i in range(6)]
    T = ['#f050b0', '#38d8f0', '#f8d050', '#8c4cd8', '#f8f0ff', '#40305c']; k.raenge(6, 21, T, '#241838', b, luft='#1c1030', dunst=.52, treppe=40); k.r(0, 21, BR, 2, '#f050b0').r(0, 22, BR, 1, '#8c2468')
    for i in range(16): x = i * 15; k.r(x, 23, 15, 8, '#181024').r(x + 1, 24, 13, 6, '#f8d88c' if hs(i, 4) % 3 else '#6c5c9c').r(x + 1, 24, 13, 1, '#fff4c8' if hs(i, 4) % 3 else '#8c7cbc'); [k.r(x + 3 + 4 * j, 27, 2, 3, '#30203c') for j in range(3) if hs(i, j, b) % 3]
    k.r(0, 31, BR, 1, '#38d8f0').r(0, 32, BR, 1, '#187c94').raenge(33, 41, T, '#2c1c44', b, luft='#1c1030', dunst=.3, treppe=60, reihe=4); return k.bande(40, [(56, '#141020', 'THORNE ARENA', '#f8d050'), (26, '#f050b0', 'BET', W2), (40, '#141020', 'NEONIS', '#38d8f0'), (38, '#8c4cd8', 'OVERDRIVE', W2)])
@kulisse('hitze', 2)
def hitze_(b):
    """Black Gold Bowl: Sonnenuntergang, Bohrtürme mit Fackeln, Sandsteinränge mit Sonnensegeln"""
    k = Kul().himmel(['#5c2848', '#a83c4c', '#e8683c', '#f8a048', '#fcd470']); k.scheibe(120, 25, 13, '#fce8a0').scheibe(120, 25, 10, '#fff8d8')
    for x, h in ((22, 26), (66, 20), (172, 22), (218, 28)):
        for j in range(h): w = j * .24; [k.set(x + q * w, 32 - h + j, '#30182c') for q in (-1, 1)]; (j % 6 == 5) and k.r(int(x - w), 32 - h + j, int(2 * w) + 1, 1, '#30182c')
        k.r(x - 2, 31 - h, 5, 2, '#30182c').r(x - 1, 26 - h + 1, 3, 4, '#fcb040').r(x, 27 - h + 1, 1, 3, '#fff4b0')
    k.raenge(26, 41, ['#f8b030', '#30242c', '#fff0d0', '#c84830', '#2c8c94'], '#c08c50', b, luft='#e89450', dunst=.26)
    for x in range(0, BR, 40): [k.r(x + j, 22 + abs(20 - j) // 7, 1, 4, ['#f8b030', '#fff0d0'][(j // 5) % 2]) for j in range(40)]; k.r(x, 22, 1, 19, '#6c4428')
    k.r(0, 21, BR, 1, '#6c4428'); return k.bande(40, [(48, '#241c24', 'BLACK GOLD', '#f8c040'), (30, '#c08c50', None, ''), (46, '#c84830', 'MERIDIAN', '#fff0d0'), (30, '#c08c50', None, '')])
@kulisse('kolosseum', 2)
def kolosseum_(b):
    """Colosseum Ultima: zwei Bogenreihen aus Marmor, purpurne Banner, Kaiserloge in der Mitte"""
    k = Kul().himmel(['#4c70c8', '#7c9ce0', '#b0c8f4', '#e8e4f0'], 0, 10); M = R('#e4dccc'); k.r(0, 4, BR, 44, M[2]); [k.r(x, 1, 8, 4, M[2]).r(x, 1, 8, 1, M[4]).r(x + 7, 1, 1, 4, M[1]) for x in range(2, BR, 14)]
    T = ['#7c3cac', '#f8d050', '#f8f4ff', '#c83c48', '#3c6cc8', '#4ca05c']
    for y, h in ((5, 14), (22, 17)):
        k.r(0, y, BR, 2, M[4]).r(0, y + 1, BR, 1, M[1]); k.raenge(y + 3, y + h, T, '#6c5878', b, luft='#5c4c78', dunst=.3 if y > 10 else .46, treppe=0, reihe=5 if y > 10 else 4)
        for x in range(0, BR, 24):
            k.r(x, y + 2, 5, h, M[2]).r(x, y + 2, 1, h, M[4]).r(x + 4, y + 2, 1, h, M[1]).r(x - 1, y + 2, 7, 2, M[3]); [k.r(x + 5 + j, y + 2, 1, max(0, 3 - j), M[2]).r(x + 23 - j, y + 2, 1, max(0, 3 - j), M[1]) for j in range(3)]
    for x in (28, 76, 148, 196): k.r(x, 7, 9, 19, '#6c30a0').r(x, 7, 2, 19, '#9c5cd0').r(x + 8, 7, 1, 19, '#44186c').r(x, 7, 9, 1, '#f8d050'); k.r(x + 3, 13, 3, 5, '#f8d050').r(x + 2, 14, 5, 3, '#f8d050'); [k.set(x + j, 26 + (1 if j in (3, 4, 5) else 0), '#6c30a0') for j in range(9)]
    k.r(104, 12, 32, 28, M[3]).r(104, 12, 32, 2, '#f8d050').r(104, 13, 32, 1, '#a87820').r(107, 16, 26, 12, '#481c70').r(107, 16, 26, 2, '#6c30a0').r(117, 19, 6, 9, '#f8d050').r(118, 20, 4, 5, '#c83c48').r(104, 28, 32, 2, M[4]).r(104, 30, 32, 1, M[1]); [k.r(x, 31, 2, 9, M[1]) for x in range(108, 134, 6)]
    return k.bande(40, [(40, '#e8e0d0', 'AURUM', '#8c6818'), (80, '#5c2890', 'COLOSSEUM ULTIMA', '#f8d870')])
@kulisse('bayou', 1)
def bayou_(b):
    """The Bayou: Mond, Mangroven, Stege mit Laternen, Zuschauer nur als Schatten"""
    k = Kul().himmel(['#0c1828', '#143040', '#1c4450', '#2c5c5c']); k.scheibe(177, 13, 9, '#dce8c0').scheibe(175.4, 11.6, 7, '#f4fcdc'); [k.set(hs(i, 3) % BR, hs(i, 5) % 16, '#a8c8c0') for i in range(22)]
    for x, h, w in ((14, 30, 15), (54, 26, 12), (100, 32, 17), (150, 27, 13), (206, 31, 16)):
        k.r(x - 2, 40 - h // 2, 4, h // 2 + 2, '#14282c').r(x - 2, 40 - h // 2, 1, h // 2 + 2, '#24443c'); [k.scheibe(x + math.cos(q) * w * .7, 40 - h + math.sin(q) * 4, w * .42, '#183830') for q in (0, 1, 2, 3, 4, 5)]; [k.scheibe(x - 1 + math.cos(q) * w * .6, 38.6 - h + math.sin(q) * 3, w * .3, '#24503c') for q in (0, 1, 2, 3, 4, 5)]
        [k.r(int(x - w + i * 3), 41 - h, 1, 5 + hs(i, x) % 8, '#2c5c44') for i in range(int(w * 2 / 3))]
    k.r(0, 33, BR, 2, '#5c4434').r(0, 33, BR, 1, '#8c6c4c').r(0, 35, BR, 1, '#241c1c'); [k.r(x, 35, 2, 9, '#3c2c28') for x in range(6, BR, 20)]
    for i in range(34): x = 3 + i * 7 + hs(i, 2) % 3; h = 5 + hs(i, 6) % 3; k.r(x, 33 - h, 4, h, '#182428').r(x + 1, 31 - h, 2, 2, '#182428'); k.set(x + 1, 32 - h, '#f8d87c') if hs(i, 8) % 6 == 0 else None
    for x in range(20, BR, 40): k.r(x, 18, 1, 15, '#3c2c28').r(x - 2, 19, 5, 6, '#4c3420').r(x - 1, 20, 3, 4, '#fce08c').r(x, 21, 1, 2, '#fffbe0')
    for x in range(BR): x % 6 == 0 and k.set(x, 17 + abs((x % 40) - 20) // 5, '#f0c868')
    k.himmel(['#1c4450', '#245450'], 39, 48); [k.r(hs(i, 3) % BR, 39 + hs(i, 4) % 8, 5 + hs(i, 5) % 8, 1, '#3c7468' if i % 3 else '#94b47c') for i in range(34)]; return k
@kulisse('arena', 2)
def arena_(b):
    k = Kul().himmel(['#101830', '#1c2848', '#2c3c64']); k.raenge(11, 40, ['#e8742a', '#f8f8f0', '#58a0d8', '#f8d040', '#c84848'], '#34446c', b, luft='#24305c', dunst=.4); [k.mast(x, 1, 12) for x in (30, 118, 206)]; return k.bande(40, [(50, '#e8742a', 'BALL', W2), (50, '#34446c', None, ''), (50, '#3c70a0', 'MON', W2), (50, '#34446c', None, '')])
def traumstadion(b, voll):
    """Superb Owl: das Stadion aus dem Traum, Violett und Gold. voll = 0: dasselbe Stadion, wenn alle gegangen sind"""
    k = Kul().himmel(['#180c38', '#2c1454', '#4c2070'], 0, 12); [k.set(hs(i, 3) % BR, hs(i, 5) % 9, '#c8b0f0') for i in range(26)]
    k.r(0, 9, BR, 39, '#2c1848'); k.raenge(12, 24, ['#f8d040', '#fff4b0', '#c048f0', '#f8f8f0', '#e8742a'], '#4c2c74', b, luft='#2c1454', dunst=.5, voll=voll, treppe=60, reihe=4); k.raenge(26, 41, ['#f8d040', '#fff4b0', '#c048f0', '#f8f8f0', '#e8742a', '#58d0f8'], '#5c3488', b, luft='#2c1454', dunst=.26, voll=voll, treppe=40)
    for y, h in ((9, 3), (23, 3)): k.r(0, y, BR, h, '#c8901c').r(0, y, BR, 1, '#fff0a0').r(0, y + h - 1, BR, 1, '#7c4c10'); [k.r(x, y + 1, 2, 1, '#fff8d8') for x in range(3, BR, 9)]
    k.r(98, 3, 44, 20, '#7c4c10').r(99, 4, 42, 18, '#f0b830').r(99, 4, 42, 1, '#fff0a0').r(101, 6, 38, 14, '#1c0c34')
    for dx, dy, w, h, c in ((0, 0, 14, 11, '#c8901c'), (1, 1, 12, 9, '#f8d050'), (0, -1, 3, 2, '#c8901c'), (11, -1, 3, 2, '#c8901c'), (2, 2, 4, 4, '#fffbe0'), (8, 2, 4, 4, '#fffbe0'), (3, 3, 2, 2, '#241038'), (9, 3, 2, 2, '#241038'), (6, 5, 2, 3, '#e8742a'), (3, 8, 8, 2, '#c8901c')): k.r(113 + dx, 8 + dy, w, h, c)
    return k.bande(40, [(60, '#f0b830', 'SUPERB OWL', '#4c1c74'), (60, '#4c2c84', None, '')])
@kulisse('superb', 2)
def superb_(b): return traumstadion(b, 10)
@kulisse('leer', 1)
def leer_(b): return traumstadion(b, 0)
# ---------- Landschaften ----------
@kulisse('wiese')
def wiese_(b):
    k = Kul().himmel(['#5cb0ec', '#80c4f4', '#a8dafa', '#d4effd']); D = lambda c, q: tuple(mix(x, '#a8dafa', q) for x in R(c)); k.huegel(lambda x: 24 - 7 * math.sin(x * .021 + 1.2) - 2 * math.sin(x * .05), D('#6cb894', .5)); k.huegel(lambda x: 31 - 5 * math.sin(x * .017 + 3.6) - 2 * math.sin(x * .05 + 2), D('#58b068', .24))
    X = 212; k.r(X, 16, 24, 7, '#7c9cb0').r(X, 16, 24, 1, '#b4ccd8').r(X + 1, 21, 22, 1, '#54748c'); [k.r(X + 2 + i * 4, 18, 2, 3, '#c8dce4') for i in range(5)]; [k.r(X + o, 9, 1, 8, '#6c8ca0').r(X + o - 1, 8, 3, 2, '#e4f0f4') for o in (1, 8, 15, 22)]
    T = R('#4ca458')
    for i in range(34): x = hs(i, 1) % 250 - 5; k.baum(x, 37 - 3 * math.sin(x * .017 + 3.6) + hs(i, 2) % 4, 2.4 + hs(i, 3) % 3, T)
    k.huegel(lambda x: 41 + math.sin(x * .06), R('#74c868')); [k.set(hs(i, 7) % BR, 43 + hs(i, 8) % 4, ['#ffffff', '#ff8c9c', '#ffe060'][i % 3]) for i in range(26)]; return k
@kulisse('strand')
def strand_(b):
    k = Kul().himmel(['#54a8ec', '#7cc0f4', '#acdcfa', '#e4f6fe'], 0, 27); k.wolke(28, 12, 1.1).wolke(150, 8, .9).wolke(196, 17, .7); S = lambda c, q: tuple(mix(x, '#c4e8fc', q) for x in R(c)); k.huegel(lambda x: 27 - (6 * math.sin((x - 150) * .03) if 150 < x < 255 else 0), S('#6ca88c', .4), 28)
    k.himmel(['#48a0e4', '#3c90d8', '#58b4e4', '#94dcec'], 26, 43); [k.r(hs(i, 3) % BR, 27 + hs(i, 5) % 14, 3 + hs(i, 7) % 8, 1, '#b8e4fa' if i % 3 else '#ffffff') for i in range(56)]
    k.r(168, 12, 5, 13, '#f4f4ec').r(172, 12, 1, 13, '#b8c0cc').r(168, 15, 5, 3, '#d84c4c').r(168, 21, 5, 3, '#d84c4c').r(167, 10, 7, 2, '#ffe88c'); [k.r(60 - j // 2, 18 + j, 1 + j // 2, 1, '#ffffff') for j in range(9)]; [k.r(62, 20 + j, 1 + j // 3, 1, '#f08c50') for j in range(7)]; k.r(55, 27, 12, 2, '#8c5438')
    for x in range(BR): y = 42 + round(math.sin(x * .09) + math.sin(x * .031) * .8); k.set(x, y - 1, '#ffffff'); [k.set(x, j, '#f4e4b4' if j > y + 1 else '#d8c08c') for j in range(y, HO)]
    for x, s_ in ((14, 1), (226, -1)):
        for j in range(22): k.r(round(x + s_ * math.sin(j * .09) * 5), 44 - j, 2, 1, '#8c6440' if j % 4 else '#b88c5c')
        cx, cy = round(x + s_ * math.sin(2) * 5), 22
        for w in range(7):
            q = -math.pi * (w / 6)
            for d in range(12): xx, yy = cx + math.cos(q) * d, cy + math.sin(q) * d * .5 + d * d * .055; k.r(round(xx), round(yy), 2, 1, '#4ca050' if w % 2 else '#74c464')
    return k
@kulisse('werk')
def werk_(b):
    k = Kul().himmel(['#7c7484', '#948890', '#b4a098', '#d4b89c']); D = lambda c, q: tuple(mix(x, '#b4a098', q) for x in R(c))
    for q, y, c in ((.55, 30, '#5c5464'), (.2, 40, '#4c4450')):
        R_ = D(c, q); x = -8
        while x < BR:
            h = hs(x, y); w = 18 + h % 22; g = 10 + (h // 7) % 12; k.r(x, y - g, w, HO - y + g, R_[2]).r(x, y - g, w, 1, R_[3]).r(x + w - 1, y - g, 1, HO, R_[1])
            if h % 3 == 0:
                for i in range(0, w, 6): [k.r(x + i, y - g - j // 2, 6 - j, 1, R_[2 if j % 2 else 1]) for j in range(6)]
            else: k.r(x + 5, y - g - 11, 5, 11, R_[1]).r(x + 5, y - g - 11, 1, 11, R_[3]).r(x + 4, y - g - 12, 7, 2, R_[2]).r(x + 5, y - g - 8, 5, 2, '#c84c34' if q < .4 else R_[3]); [k.scheibe(x + 9 + i * 4, y - g - 14 - i * 2, 2 + i * .8, mix('#d8d0d4', '#a49c9c', i * .2)) for i in range(4)]
            if q < .4: [k.r(x + 3 + i * 6, y - g + 5 + j * 6, 3, 3, '#f8b450' if hs(x, i, j) % 3 == 0 else R_[0]) for i in range((w - 4) // 6) for j in range(2)]
            x += w + 2 + h % 5
    k.r(0, 40, BR, 8, '#54484c').r(0, 40, BR, 1, '#8c7c7c'); [k.r(x, 41, 1, 5, '#38303a') for x in range(0, BR, 5)]; k.r(0, 42, BR, 1, '#38303a').r(0, 45, BR, 3, '#a85830').r(0, 45, BR, 1, '#d88850'); return k
@kulisse('piste')
def piste_(b):
    k = Kul().himmel(['#6ca4e0', '#94c0ee', '#bcdaf8', '#e4f2fe']); k.wolke(60, 9, .9).wolke(176, 6, 1); G = R('#8ca4c8'); k.berge([(26, 36, 34), (92, 42, 38), (158, 38, 34), (222, 43, 38)], tuple(mix(c, '#bcdaf8', .3) for c in G), ('#ffffff', '#c8dcf4'), 40)
    k.huegel(lambda x: 35 - 3 * math.sin(x * .03 + 1), ('#a8c4e4', '#c8dcf0', '#e4eefa', '#ffffff', '#ffffff')); T = R('#3c7468'); [k.tanne(hs(i, 1) % BR, 40 + hs(i, 2) % 4, 9 + hs(i, 3) % 8, T, '#f4faff') for i in range(26)]
    [k.r(x, 27, 1, 14, '#5c5468') for x in (70, 74)]; k.r(68, 24, 9, 4, '#cc4840').r(68, 24, 9, 1, '#f48070'); k.huegel(lambda x: 43 + math.sin(x * .05), ('#a8c4e4', '#c8dcf0', '#eef4fc', '#ffffff', '#ffffff')); return k
@kulisse('neon')
def neon_(b):
    k = Kul().himmel(['#0c0820', '#1c1038', '#341c54', '#5c2868']); [k.set(hs(i, 3) % BR, hs(i, 5) % 20, '#c8b8f0') for i in range(26)]
    for q, y, c in ((.5, 34, '#281c4c'), (.0, 44, '#1c1438')):
        x = -6
        while x < BR:
            h = hs(x, y); w = 14 + h % 14; g = 12 + (h // 5) % 20; R_ = tuple(mix(z, '#5c2868', q) for z in R(c)); k.r(x, y - g, w, HO, R_[2]).r(x, y - g, 1, HO, R_[3]).r(x, y - g, w, 1, R_[3])
            for i in range((w - 3) // 4):
                for j in range(g // 4 + 1):
                    z = hs(x, i, j, 5) % 7
                    if z < 3: k.r(x + 2 + i * 4, y - g + 3 + j * 4, 2, 2, mix(['#f8d878', '#f070c0', '#58dcf4'][z], R_[2], .25 + q * .5))
            if q == 0 and h % 3 == 0: f = ['#f050b0', '#38d8f0', '#f8d050'][h // 9 % 3]; k.r(x + 2, y - g - 6, w - 4, 5, f).r(x + 3, y - g - 5, w - 6, 3, '#140c24').r(x + 4, y - g - 1, 1, 1, f).r(x + w - 5, y - g - 1, 1, 1, f)
            x += w + 1
    k.r(0, 42, BR, 6, '#181028').r(0, 42, BR, 1, '#f050b0').r(0, 44, BR, 1, '#38d8f0'); return k
@kulisse('duenen')
def duenen_(b):
    k = Kul().himmel(['#8c3c54', '#d0584c', '#f08c4c', '#f8bc68', '#fce09c']); k.scheibe(52, 20, 11, '#fcf0b8').scheibe(52, 20, 8.6, '#fffce8'); D = lambda c, q: tuple(mix(x, '#f8bc68', q) for x in R(c)); k.huegel(lambda x: 29 - 4 * math.sin(x * .022), D('#c87c50', .4))
    for x, h in ((150, 17), (164, 12)): k.berge([(x, h, h)], D('#d89c5c', .2), None, 33)
    k.huegel(lambda x: 34 - 5 * abs(math.sin(x * .013 + .6)), D('#d8a05c', .12)); k.huegel(lambda x: 41 - 4 * abs(math.sin(x * .017 + 2.2)), R('#e4b870'))
    for i, x in enumerate((92, 104, 116, 128)): k.r(x, 31, 6, 3, '#5c3434').r(x + 5, 28, 2, 4, '#5c3434').r(x + 1, 29, 3, 2, '#5c3434').r(x, 34, 1, 3, '#5c3434').r(x + 5, 34, 1, 3, '#5c3434')
    for x in (20, 206): k.r(x, 32, 3, 11, '#4c8c54').r(x, 32, 1, 11, '#74b46c').r(x - 4, 34, 2, 4, '#4c8c54').r(x - 4, 37, 4, 2, '#4c8c54').r(x + 5, 33, 2, 5, '#4c8c54').r(x + 3, 37, 4, 2, '#4c8c54')
    return k
@kulisse('keller')
def keller_(b):
    k = Kul(); S = R('#48425c')
    for y in range(HO):
        for x in range(BR): k.set(x, y, S[max(0, w_stein(x, y, 5) - 1)])
    for x in range(0, BR, 48): k.r(x, 0, 6, 42, S[2]).r(x, 0, 1, 42, S[3]).r(x + 5, 0, 1, 42, S[0])
    for x in range(8, BR, 48):
        k.r(x, 16, 36, 25, '#0c0a14'); [k.r(x + 2 + i * 5, 16, 2, 25, '#6c6884').r(x + 2 + i * 5, 16, 1, 25, '#a09cb8') for i in range(7)]; k.r(x, 16, 36, 2, '#6c6884').r(x, 28, 36, 1, '#6c6884'); h = hs(x, 3)
        for q in range(1 + h % 2): z = x + 8 + q * 14 + h % 5; k.r(z, 33, 2, 2, '#f8e878').r(z + 5, 33, 2, 2, '#f8e878')
    [k.r(x + 18, 4, 14, 3, '#30283c').r(x + 20, 7, 10, 2, '#f8e4a0') for x in range(8, BR, 96)]; k.r(0, 41, BR, 7, '#302a40').r(0, 41, BR, 1, '#6c6884'); return k
@kulisse('dorf')
def dorf_(b):
    k = Kul().himmel(['#5cb0ec', '#84c6f4', '#b0ddfa', '#dcf2fd']); k.wolke(40, 9).wolke(142, 7, .9).wolke(204, 14, .8); D = lambda c, q: tuple(mix(x, '#b0ddfa', q) for x in R(c)); k.huegel(lambda x: 27 - 5 * math.sin(x * .025 + .5), D('#64b478', .36))
    for x, w, f in ((8, 26, '#c8583c'), (52, 22, '#4c78b8'), (92, 30, '#8c5cb0'), (146, 24, '#c8583c'), (188, 28, '#4c9468')):
        F_ = D(f, .12); P = D('#f0e4cc', .1); k.r(x + 1, 31, w - 2, 12, P[2]).r(x + w - 3, 31, 2, 12, P[1]); [k.r(x + j // 2, 30 - j, w - 2 * (j // 2), 1, F_[1 if j % 3 == 0 else 2]) for j in range(8)]; k.r(x, 31, w, 1, F_[0]).r(x + 4, 23, w - 8, 1, F_[3]); k.r(x + w // 2 - 2, 36, 5, 7, '#7c5438').r(x + 4, 34, 4, 4, '#8cc8f0').r(x + w - 9, 34, 4, 4, '#8cc8f0'); (x % 4 == 0) and k.r(x + w - 8, 19, 3, 6, '#a86048')
    T = R('#4ca458'); [k.baum(hs(i, 5) % BR, 39 + hs(i, 6) % 3, 2.6 + hs(i, 7) % 3, T) for i in range(17)]; k.huegel(lambda x: 42 + math.sin(x * .07) * .8, R('#74c868')); [k.r(x, 40, 1, 5, '#f4f0e4').r(x + 1, 42, 5, 1, '#f4f0e4') for x in range(0, BR, 6)]; return k
@kulisse('trocken')
def trocken_(b):
    k = Kul().himmel(['#e0b878', '#ecca90', '#f4dcac', '#faecc8']); k.scheibe(196, 14, 10, '#fff6d8').scheibe(196, 14, 7.6, '#ffffff'); D = lambda c, q: tuple(mix(x, '#f4dcac', q) for x in R(c)); k.huegel(lambda x: 29 - 4 * math.sin(x * .02 + 1), D('#c89c64', .4))
    for x, w, h in ((12, 30, 15), (92, 24, 12), (152, 32, 17)): L_ = D('#d8b484', .1); k.r(x, 42 - h, w, h, L_[2]).r(x, 42 - h, w, 1, L_[4]).r(x + w - 3, 42 - h, 3, h, L_[1]).r(x + w // 2 - 3, 34, 6, 8, '#5c4030').r(x + 4, 42 - h + 4, 4, 4, '#7c5c40'); [k.r(x + 2 + i * 6, 43 - h, 2, 2, '#8c6844') for i in range(w // 6)]
    for x in (62, 136, 218):
        k.r(x, 27, 2, 16, '#6c4c34').r(x, 27, 1, 16, '#8c6848'); [k.r(x + a, 27 + c, d, 1, '#6c4c34') for a, c, d in ((-5, 3, 5), (-5, 1, 1), (2, 6, 5), (6, 3, 1), (-3, 9, 3))]; k.r(x - 6, 25, 1, 5, '#6c4c34').r(x + 7, 28, 1, 5, '#6c4c34').r(x + 3, 23, 1, 5, '#6c4c34')
    k.r(74, 36, 12, 7, '#a08c7c').r(74, 36, 12, 1, '#c8b8a4').r(74, 29, 1, 7, '#6c4c34').r(85, 29, 1, 7, '#6c4c34'); [k.r(74 + j - 1, 29 - j // 2, 14 - 2 * j, 1, '#a86c44') for j in range(6)]
    k.huegel(lambda x: 42 + math.sin(x * .05), R('#d4b07c')); [k.r(hs(i, 3) % BR, 43 + hs(i, 4) % 4, 4 + hs(i, 5) % 6, 1, '#a88458') for i in range(20)]; return k
def kulissenatlas():
    """Alle Streifen untereinander. Zurück kommen das Bild und je Name [y, Zahl der Bilder]"""
    L = [(n, i, f(i).fertig_()) for n, (z, f) in KUL.items() for i in range(z)]; A = Image.new('RGB', (BR, HO * len(L))); V = {}
    for q, (n, i, im) in enumerate(L): A.paste(im, (0, q * HO), im); V.setdefault(n, [q * HO, KUL[n][0]])
    return A, V
if __name__ == '__main__':
    import sys
    N = sys.argv[2:] or list(KUL); z = 3; im = Image.new('RGB', (2 * (BR * z + 8), -(-len(N) // 2) * (HO * z + 8)), (40, 40, 40))
    for i, n in enumerate(N): q = KUL[n][1](0).fertig_().resize((BR * z, HO * z), 0); im.paste(q, ((i % 2) * (BR * z + 8), (i // 2) * (HO * z + 8)), q)
    im.save(sys.argv[1]); print(im.size)
