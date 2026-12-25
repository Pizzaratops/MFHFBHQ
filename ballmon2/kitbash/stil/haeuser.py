"""Alle Häuser und Stadien der Karten. Name wie k in den BLD-Listen im Spiel. Die Tür sitzt auf der Kachel aus door."""
from bauen import *
PUTZ = F('#5c4c3c', '#cbb898', '#f0e2c4', '#fcf4e0', '#ffffff'); WPUTZ = F('#5c6078', '#c0c8d8', '#eef2f8', '#ffffff', '#ffffff'); SOCKEL = F('#3c3844', '#77727f', '#9c97a4', '#c4c0ca', '#e8e4ec'); BRETT = F('#3a2010', '#7c5030', '#a87444', '#cc9c64', '#ecc894')
# ================= Praetempus =================
def reha_(oben=10, neu=None):
    """Reha-Center: weißes Haus, türkises Dach, großes Schild mit weißem Kreuz auf einem Football"""
    b = Bau(5, 4, oben); T = F('#0c3c44', '#1c7c84', '#34b0b0', '#70dcd0', '#ccfcf0'); H1 = b.h; b.wand(4, H1 - 32, 76, H1 - 1, 'putz', WPUTZ, SOCKEL); b.r(4, H1 - 9, 72, 2, T[2]).r(4, H1 - 9, 72, 1, T[3])
    b.dach(1, 7, 79, H1 - 28, 'ziegel', T, 6); b.r(1, H1 - 28, 78, 1, T[0])
    # Dachgaube mit dem Zeichen
    b.flaeche(lambda x, y: ((x - 39.5) / 15) ** 2 + ((y - 17) / 11.6) ** 2 <= 1, 24, 4, 56, 30, w_glatt, WPUTZ, lambda x, y: 1 if x < 34 and y < 14 else -1 if x > 48 or y > 24 else 0)
    for y in range(4, 30):
        for x in range(24, 56):
            q = ((x - 39.5) / 15) ** 2 + ((y - 17) / 11.6) ** 2
            if .78 < q <= 1: b.a[y, x] = T[1 if x > 40 else 3] + (255,)
            elif 1 < q <= 1.17: b.a[y, x] = T[0] + (255,)
    b.r(37, 10, 5, 14, '#f05c6c').r(32, 15, 15, 5, '#f05c6c').r(37, 10, 1, 5, '#ff9ca4').r(32, 15, 5, 1, '#ff9ca4').r(41, 20, 1, 4, '#b83448').r(42, 19, 5, 1, '#b83448')
    b.fenster(9, H1 - 22, 11, 10); b.fenster(23 - 1, H1 - 22, 6, 10, kreuz=False); b.fenster(53, H1 - 22, 6, 10, kreuz=False); b.fenster(62, H1 - 22, 10, 10); b.tuer(33, H1 - 1, 14, 20, F('#0c3c44', '#1c7c84', '#34b0b0', '#a4ecdc', '#ffffff'), 'glas'); b.vordach(30, H1 - 25, 20, T, 4)
    return b
haus('reha')(lambda: reha_().fertig())
@haus('reha_s')
def reha_s(): b = reha_(); H1 = b.h; b.verschneien(H1 - 28, 6); b.zapfen(3, 30, H1 - 27).zapfen(52, 77, H1 - 27); return b.fertig()
@haus('station')
def station():
    b = Bau(6, 3, 14); H1 = b.h; ZI = F('#401410', '#8c3428', '#b85040', '#dc7c64', '#f8b89c'); DA = F('#1c2438', '#46587c', '#64789c', '#8ca0c0', '#c4d4e8'); b.wand(4, H1 - 27, 92, H1 - 1, 'backstein', ZI, SOCKEL); b.dach(1, 13, 95, H1 - 24, 'schiefer', DA, 4)
    # Uhrturm in der Mitte
    b.wand(36, 12, 60, H1 - 1, 'backstein', ZI, None, 2); b.r(34, 11, 28, 3, PUTZ[2]).r(34, 11, 28, 1, PUTZ[4]).r(34, 13, 28, 1, PUTZ[1]); b.dach(34, 1, 62, 11, 'schiefer', DA, 9, traufe=False)
    for y in range(14, 30):
        for x in range(39, 57):
            q = (x - 47.5) ** 2 + (y - 21.5) ** 2
            if q < 58: b.a[y, x] = (H('#fffdf4') if q < 34 else MESSING[3 if x < 48 else 2]) + (255,) if q < 48 else MESSING[0] + (255,)
    b.r(47, 17, 1, 5, '#1c1c28').r(47, 21, 4, 1, '#1c1c28')
    for x in (47, 47): b.r(x, 16, 1, 1, '#888898').r(x, 26, 1, 1, '#888898').r(42, 21, 1, 1, '#888898').r(52, 21, 1, 1, '#888898')
    for x in (9, 22, 66, 79): b.fenster(x, H1 - 19, 8, 10, bogen=True)
    b.tuer(33 + 1, H1 - 1, 12, 18, None, 'glas'); b.tuer(50, H1 - 1, 12, 18, None, 'glas'); b.r(46, H1 - 19, 4, 18, ZI[1]); return b.fertig()
@haus('hall')
def hall():
    b = Bau(6, 4, 14); H1 = b.h; BL = F('#101c44', '#2c4c94', '#4474c8', '#7ca8ec', '#c4e0fc'); OR_ = F('#5c2408', '#c0601c', '#f08c30', '#fcc070', '#fff0d0'); b.wand(4, H1 - 38, 92, H1 - 1, 'putz', PUTZ, SOCKEL)
    # Tonnendach wie eine Trainingshalle
    for x in range(1, 95):
        k = (x - 47.5) / 47; y0 = int(9 + 17 * (1 - math.sqrt(max(0, 1 - k * k * .92))) ); rip = (x - 47) % 12 in (0, 1)
        for y in range(y0, H1 - 36): t = 4 if y < y0 + 2 else 3 if x < 30 and y < y0 + 12 else 1 if x > 76 else 2; t = t - 1 if rip and t > 1 else t; b.a[y, x] = BL[t if y < H1 - 38 else 1 if y < H1 - 37 else 0] + (255,)
    b.r(16, 25, 64, 13, DUNKEL[0]).r(17, 26, 62, 11, OR_[2]).r(17, 26, 62, 1, OR_[3]).r(17, 36, 62, 1, OR_[1]); b.schrift('COACH HALLE', 25, 29, '#ffffff')
    b.drauf(_ball(), 40, 8)
    for x in (7, 18, 55, 67, 79): b.fenster(x, H1 - 27, 8, 12)
    b.tuer(33, H1 - 1, 14, 21, BL, 'glas'); b.r(29, H1 - 26, 22, 4, OR_[2]).r(29, H1 - 26, 22, 1, OR_[3]).r(29, H1 - 23, 22, 1, OR_[0]); b.lampe(26, H1 - 18).lampe(51, H1 - 18); b.fahne(5, 8, '#f08c30').fahne(90, 8, '#f08c30', li=True); return b.fertig()
def _ball(w=17, h=11):
    def f(q): i = q.f([(1, h / 2, 'e'), (w * .28, 1.6), (w / 2, .8), (w * .72, 1.6), (w - 1, h / 2, 'e'), (w * .72, h - 1.6), (w / 2, h - .8), (w * .28, h - 1.6)], F('#2c140c', '#743c1c', '#b06030', '#dc985c', '#fcd8a8'), glanz=True); q.l([(w * .34, h * .42), (w * .66, h * .42)], '#ffffff', i); [q.l([(w * t, h * .28), (w * t, h * .58)], '#ffffff', i) for t in (.38, .5, .62)]
    return stift(w, h, f)
@haus('shop')
def shop():
    b = Bau(4, 3, 10); H1 = b.h; VI = F('#241438', '#5c3c8c', '#8460b8', '#b090dc', '#e0ccf8'); b.wand(3, H1 - 30, 61, H1 - 1, 'putz', WPUTZ, SOCKEL); b.dach(1, 5, 63, H1 - 27, 'schindel', VI, 5)
    b.fenster(6, H1 - 18, 8, 11, kreuz=False); b.fenster(36, H1 - 18, 21, 11, kreuz=False); b.r(39, H1 - 12, 3, 5, '#f05c6c').r(44, H1 - 13, 4, 6, '#f8c840').r(50, H1 - 12, 4, 5, '#4c8ce0'); b.r(8, H1 - 12, 4, 4, '#b06030'); b.tuer(17, H1 - 1, 13, 19, VI, 'glas'); b.vordach(3, H1 - 26, 58, F('#5c1c10', '#c04c1c', '#f07c30', '#fcb468', '#ffe8c8'), 6); b.tafel('PRO SHOP', 32, 12, VI, '#ffffff'); return b.fertig()
@haus('house')
def house():
    b = Bau(4, 3, 12); H1 = b.h; GR = F('#123420', '#2f7040', '#4c9a54', '#80c478', '#c8f0ac'); b.wand(4, H1 - 28, 60, H1 - 1, 'putz', PUTZ, SOCKEL); b.dach(1, 8, 63, H1 - 24, 'schindel', GR, 5); b.schornstein(47, 4, 7, 13)
    b.r(4, H1 - 24, 2, 23, BRETT[1]).r(58, H1 - 24, 2, 23, BRETT[0]); b.fenster(8, H1 - 19, 6, 9, laden=None); b.tuer(18, H1 - 1, 12, 18); b.fenster(40, H1 - 19, 11, 9, laden=GR, kasten=True); return b.fertig()
# ================= Messis =================
WEIZ = F('#5c3c0c', '#b88428', '#e8b848', '#fce080', '#fffcd0'); SCHEUNE = F('#3c0c0c', '#8c2820', '#b83c30', '#dc6c54', '#f8a88c')
@haus('mill')
def mill():
    b = Bau(3, 4, 26); H1 = b.h; ST = F('#4c4438', '#b0a48c', '#dcd2bc', '#f4eedc', '#ffffff')
    for y in range(20, H1 - 1):
        k = (y - 20) / (H1 - 21); w = 12 + 8.5 * k
        for x in range(48):
            d = (x + .5 - 24) / w
            if abs(d) <= 1: t = w_stein(int(math.asin(d) * w + 60), y - 20, 3); t += 1 if d < -.55 else -1 if d > .45 else 0; b.a[y, x] = ST[max(0, min(4, t - (1 if d > .85 else 0)))] + (255,)
    b.dach(9, 8, 39, 23, 'schindel', SCHEUNE, 11); b.r(23, 4, 2, 5, MESSING[2]).r(22, 3, 4, 2, MESSING[3]); b.fenster(20, 32, 8, 9, bogen=True); b.fenster(20, 52, 8, 8, bogen=True); b.tuer(17 + 1, H1 - 1, 12, 19); return b.fertig()
@haus('muehlrad')
def muehlrad(w=0):
    """Flügel der Windmühle, das Spiel dreht sie. 44 x 44, Mitte 22, 22"""
    p = Px(44, 44)
    for k in range(4):
        a = w + k * math.pi / 2; c, s = math.cos(a), math.sin(a)
        for r in np.arange(3, 20.5, .35):
            for q in np.arange(-.6, 5.6, .35):
                if r < 6 and q > .7: continue
                x, y = int(round(21.5 + c * r - s * q)), int(round(21.5 + s * r + c * q)); holz = q < .7 or r > 19.6 or q > 5; gitter = int(r) % 4 == 0
                if not (p.a[y, x, 3] and tuple(p.a[y, x, :3]) == BRETT[2]): p.r(x, y, 1, 1, BRETT[2] if holz else '#d8cca8' if gitter else '#fcf6e4')
    p.r(20, 20, 4, 4, BRETT[1]).r(20, 20, 2, 2, BRETT[3]); return p.kontur().bild()
for i in range(1, 6): haus('muehlrad%d' % i)(lambda i=i: muehlrad(i * math.pi / 12))
@haus('barn')
def barn():
    b = Bau(6, 4, 14); H1 = b.h; DA = F('#2c2430', '#5c5060', '#84788c', '#aca4b4', '#dcd8e4'); WE = '#fcf4e4'; b.wand(4, H1 - 36, 92, H1 - 1, 'latten', SCHEUNE, SOCKEL); b.dach(1, 12, 95, H1 - 32, 'schindel', DA, 5)
    # Mansardgiebel nach vorn
    P = lambda y: 6 + (y - 4) * 1.6 if y < 16 else 25.2 + (y - 16) * .42
    for y in range(4, H1 - 1):
        for x in range(96):
            d = abs(x + .5 - 40)
            if y < 46 and d <= P(y): e = P(y) - d; b.a[y, x] = (DA[(4 if x < 40 else 2) if e < 2.4 else (3 if x < 40 else 1)] if e < 4 else H(WE) if e < 5.6 else SCHEUNE[max(0, w_latten(x, y, 3) - (1 if e < 8 else 0))]) + (255,)
            elif y >= 46 and d <= 31: b.a[y, x] = SCHEUNE[w_latten(x, y, 3)] + (255,)
    b.r(9, 45, 62, 1, WE).r(8, 46, 1, H1 - 47, SCHEUNE[0]).r(71, 46, 1, H1 - 47, SCHEUNE[0]); b.r(33, 16, 14, 13, WE).r(35, 18, 10, 10, '#2c1814'); [b.r(35, 24 + k, 10, 1, WEIZ[3 - k % 3]) for k in range(4)]; b.r(39, 10, 2, 6, BRETT[1])
    x, y = 26, H1 - 25; b.r(x - 2, y - 2, 32, 26, WE).r(x, y, 28, 24, SCHEUNE[1]); [b.r(x + i, y, 1, 24, SCHEUNE[2]) for i in range(0, 28, 2)]; b.r(x + 13, y, 2, 24, WE)
    for s_ in (0, 15):
        for k in range(13): b.r(x + s_ + k, y + int(k * 23 / 12), 1, 2, WE).r(x + s_ + 12 - k, y + int(k * 23 / 12), 1, 2, WE)
    b.fenster(77, H1 - 22, 9, 9, F('#3c0c0c', '#c8b8a4', WE, '#ffffff', '#ffffff')); b.lampe(39, H1 - 34); return b.fertig()
def ballen(i, j, s):
    """Wand aus Strohballen"""
    r = j // 8; o = i + 6 * (r % 2); k, q = o % 12, j % 8; return 0 if q == 7 or k == 11 else 1 if k in (3, 8) else 4 if q == 0 else [2, 2, 3, 2, 1][hs(i, j, s) % 5]
@haus('stadium')
def stadium():
    b = Bau(8, 5, 22); G = F('#1c5030', '#3c8c44', '#5cac54', '#7cc868', '#ffffff')
    for x in (5, 121): flutlicht(b, x, 1, 34)
    for x in (40, 86): flutlicht(b, x, 0, 12)
    cx, yu = schuessel(b, 44, 61, 33, 24, ballen, WEIZ, ('#f0c040', '#5ca048'), ('#fce080', '#ffffff', '#c84838', '#5ca048'), F('#3a2010', '#7c5030', '#a87444', '#cc9c64', '#ecc894'), gras=G); portal(b, 64, b.h - 1, 38, 27, BRETT, SCHEUNE, 'HARVEST', '#fce080')
    for x in (36, 88): [b.r(x + i, b.h - 20 - abs(i % 4 - 1), 1, 19, WEIZ[[2, 3, 1, 2][i % 4]]) for i in range(5)]
    return b.fertig()
# ================= Altus =================
GRANIT = F('#1c2030', '#5c6478', '#868ea2', '#b0b8c8', '#dce2ec'); NACHTBLAU = F('#0c1834', '#28447c', '#4468a8', '#7498d4', '#bcd4f8')
@haus('stone_6')
def stone6():
    b = Bau(6, 4, 14); H1 = b.h; b.wand(4, H1 - 46, 92, H1 - 1, 'stein', GRANIT, None, 3); b.dach(1, 10, 95, H1 - 42, 'schiefer', NACHTBLAU, 6); b.schornstein(16, 6, 8, 14, GRANIT, 'stein').schornstein(72, 6, 8, 14, GRANIT, 'stein'); b.r(4, H1 - 24, 88, 2, GRANIT[3]).r(4, H1 - 22, 88, 1, GRANIT[0])
    for x in (10, 25, 42, 59, 76): b.fenster(x, H1 - 38, 8, 9, laden=NACHTBLAU if x != 42 else None)
    for x in (10, 60, 76): b.fenster(x, H1 - 18, 9, 10)
    b.tuer(34, H1 - 1, 12, 18, NACHTBLAU, licht=True); b.verschneien(H1 - 42, 7); b.zapfen(3, 93, H1 - 41); return b.fertig()
@haus('stone_3')
def stone3():
    b = Bau(3, 3, 14); H1 = b.h; b.wand(4, H1 - 26, 44, H1 - 1, 'stein', GRANIT, None, 3); b.schornstein(33, 4, 7, 16, GRANIT, 'stein'); b.dach(1, 10, 47, H1 - 23, 'schindel', BRETT, 5); b.tuer(18, H1 - 1, 12, 17); b.fenster(6, H1 - 17, 6, 8, kreuz=False); b.fenster(36, H1 - 17, 6, 8, kreuz=False); b.verschneien(H1 - 23, 6); b.zapfen(3, 45, H1 - 22); return b.fertig()
def bloecke(i, j, s): return w_stein(i, j, s)
@haus('summit')
def summit():
    b = Bau(8, 5, 26); SN = F('#5a6c90', '#b4c6de', '#e4eef8', '#ffffff', '#ffffff')
    # Gipfel hinter dem Stadion
    for xm, sp, br in ((30, 2, 30), (98, 6, 28), (64, 0, 34)):
        for y in range(sp, 46):
            for x in range(128):
                d = x + .5 - xm; w = (y - sp) * br / 40
                if abs(d) <= w: sn = y - sp < 13 + 3 * math.sin(x * .9) + 2 * math.sin(x * .37 + xm); b.a[y, x] = (SN[3 if d < 0 else 1] if sn else GRANIT[3 if d < -w * .4 else 2 if d < 0 else 1]) + (255,)
    for x in (6, 120): flutlicht(b, x, 8, 34)
    cx, yu = schuessel(b, 48, 61, 32, 26, bloecke, GRANIT, ('#4468a8', '#e8f0f8'), ('#7498d4', '#ffffff', '#4468a8', '#f08c30'), F('#3c4c70', '#a4b8d4', '#d4e0f0', '#ffffff', '#ffffff')); portal(b, 64, b.h - 1, 38, 27, GRANIT, NACHTBLAU, 'SUMMIT', '#c4e8fc')
    for x in range(3, 125):
        u = 48 + 32 * max(0, 1 - (abs(x + .5 - 64) / 61) ** 2.7) ** (1 / 2.7)
        if not 42 < x < 86: b.zapfen(x, x + 1, int(u + 1))
    return b.fertig()
@haus('mine')
def mine():
    b = Bau(5, 4, 10); H1 = b.h
    def f(q):
        q.f([(2, 73), (3, 48), (10, 30), (20, 22), (30, 8), (44, 4), (56, 12), (64, 26), (74, 36), (78, 56), (78, 73)], FELS, glanz=True); q.f([(2, 73), (4, 56), (12, 44), (22, 50), (22, 73)], FELS, schatten=1); q.f([(56, 73), (58, 46), (68, 40), (78, 54), (78, 73)], FELS, schatten=1, hell=-.1); q.f([(20, 34), (30, 24), (46, 22), (58, 32), (56, 42), (24, 42)], FELS, schatten=1, hell=.06)
        q.l([(34, 10), (30, 18), (34, 24)], FELS[1]); q.l([(50, 14), (54, 22)], FELS[1]); q.l([(10, 50), (14, 60)], FELS[0]); q.l([(68, 48), (72, 60)], FELS[0])
    b.drauf(stift(80, 74, f)); b.verschneien(46, 6); b.r(25, 40, 30, 33, '#0a0810'); [b.r(27 + 3 * k, 44 + k * 2, 24 - 6 * k, 30 - k * 2, c) for k, c in enumerate(('#14101c', '#0c0a14'))]
    for x in (23, 52): b.r(x, 42, 5, 31, BRETT[2]).r(x, 42, 1, 31, BRETT[3]).r(x + 4, 42, 1, 31, BRETT[0]).r(x + 1, 52, 3, 1, BRETT[1]).r(x + 1, 63, 3, 1, BRETT[1])
    b.r(19, 37, 42, 6, BRETT[2]).r(19, 37, 42, 1, BRETT[4]).r(19, 42, 42, 1, BRETT[0]).r(18, 37, 1, 6, BRETT[0]).r(61, 37, 1, 6, BRETT[0]); b.tafel('MINE', 40, 27, BRETT, '#fce080'); b.lampe(29, 45).lampe(48, 45)
    for x in (34, 44): b.r(x, 60, 1, 14, '#a4acc0')
    for y in (62, 66, 70): b.r(32, y, 15, 1, BRETT[1])
    for x, y, c in ((8, 66, '#74d8f0'), (12, 69, '#4c9cd0'), (68, 65, '#74d8f0'), (15, 65, '#c4f4ff')): b.r(x, y, 3, 4, c).r(x, y, 1, 4, '#e4fcff').r(x + 1, y - 1, 1, 1, c)
    return b.fertig()
# ================= Portus =================
MEER = F('#0c1c50', '#2450a8', '#3c78dc', '#78acf8', '#c8e4ff'); SIGNAL = F('#480c14', '#a42434', '#dc3c48', '#f87c80', '#ffc8c8')
@haus('light')
def light():
    b = Bau(3, 5, 16); H1 = b.h
    for y in range(25, H1 - 1):
        k = (y - 25) / (H1 - 26); w = 9.5 + 8 * k; ring = ((y - 25) // 13) % 2
        for x in range(48):
            d = (x + .5 - 24) / w
            if abs(d) <= 1: R_ = SIGNAL if ring else WPUTZ; t = 4 if -.7 < d < -.5 else 3 if d < -.2 else 1 if d > .5 else 2; b.a[y, x] = R_[t - (1 if (y - 25) % 13 == 12 and t > 0 else 0)] + (255,)
    b.r(11, 22, 26, 3, DUNKEL[3]).r(11, 22, 26, 1, DUNKEL[4]); [b.r(x, 18, 1, 5, DUNKEL[3]) for x in range(12, 37, 4)]; b.r(11, 18, 26, 1, DUNKEL[4])
    b.r(16, 9, 16, 13, '#fff0a0', 253).r(18, 11, 5, 9, '#ffffff', 253).r(16, 9, 1, 13, DUNKEL[2]).r(31, 9, 1, 13, DUNKEL[2]).r(24, 9, 1, 13, DUNKEL[2]); b.dach(13, 1, 35, 10, 'glatt', SIGNAL, 9, traufe=False); b.r(13, 9, 22, 1, SIGNAL[0]).r(23, 0, 2, 2, MESSING[3])
    b.fenster(21, 40, 6, 8, kreuz=False, bogen=True); b.fenster(21, 58, 6, 8, kreuz=False, bogen=True); b.tuer(18, H1 - 1, 12, 18, MEER); return b.fertig()
def wellen(i, j, s):
    if j < 3: return 3 if j == 0 else 2
    k = j - 6 - round(1.8 * math.sin(i * .42)); return 4 if k % 9 in (0, 1) else 1 if k % 9 == 2 else 2
@haus('lakefront')
def lakefront():
    b = Bau(8, 5, 22); SEGEL = F('#4c5c80', '#b8c8e4', '#e8f0fc', '#ffffff', '#ffffff')
    for x in (5, 121): flutlicht(b, x, 1, 36)
    cx, yu = schuessel(b, 44, 61, 33, 24, wellen, MEER, ('#3c78dc', '#dc3c48'), ('#78acf8', '#ffffff', '#dc3c48', '#ffffff'), WEISS_)
    # Segel als Dach über der hinteren Tribüne
    for k in range(5):
        x0 = 20 + k * 18
        for y in range(3, 22):
            t = (y - 3) / 19; b.r(int(x0 + 8 - 8 * t ** 1.4), y, max(1, int(16 * t ** 1.4)), 1, SEGEL[2]); b.r(int(x0 + 8 - 8 * t ** 1.4), y, max(1, int(5 * t)), 1, SEGEL[3]); b.r(int(x0 + 8 + 4 * t ** 1.4), y, max(1, int(4 * t ** 1.4)), 1, SEGEL[1])
        b.r(x0 + 8, 1, 1, 21, '#8c90a4'); b.r(x0, 22, 16, 1, SEGEL[0])
    portal(b, 64, b.h - 1, 38, 27, WPUTZ, SIGNAL, 'LAKEFRONT', '#78dcf8')
    def ring(q):   # Rettungsringe
        q.k(5.5, 5.5, 4.6, WEISS_); q.k(5.5, 5.5, 2, F('#2450a8', '#2450a8', '#2450a8', '#2450a8', '#2450a8'), hoch=0, schatten=0)
    for x in (32, 85): b.drauf(stift(11, 11, ring), x, 82).r(x + 4, 82, 3, 3, SIGNAL[2]).r(x + 4, 90, 3, 3, SIGNAL[2]).r(x, 86, 3, 3, SIGNAL[2]).r(x + 8, 86, 3, 3, SIGNAL[2])
    return b.fertig()
@haus('market')
def market():
    b = Bau(6, 3, 12); H1 = b.h; b.wand(4, H1 - 28, 92, H1 - 1, 'latten', F('#2c1c14', '#6c5040', '#947460', '#bc9c84', '#e4c8b0'), None); b.dach(1, 8, 95, H1 - 26, 'blech', F('#1c3440', '#4c7484', '#74a0ac', '#a4ccd4', '#dcf4f8'), 4); b.tafel('FISCHMARKT', 48, 14, MEER, '#ffffff')
    b.vordach(3, H1 - 25, 28, MEER, 6).vordach(50, H1 - 25, 43, MEER, 6); b.tuer(34, H1 - 1, 12, 18)
    EIS_ = '#dcf4fc'
    for x0, w in ((6, 23), (52, 38)):
        b.r(x0, H1 - 11, w, 10, BRETT[1]).r(x0, H1 - 11, w, 1, BRETT[3]).r(x0, H1 - 6, w, 1, BRETT[0]).r(x0 + 1, H1 - 14, w - 2, 3, EIS_)
        for k in range(w // 9): c = ['#7c9cc4', '#f08870', '#b8c4d8', '#5c8cb4'][(k + x0) % 4]; x = x0 + 2 + k * 9; b.r(x, H1 - 15, 5, 3, c).r(x + 5, H1 - 16, 2, 1, c).r(x + 5, H1 - 13, 2, 1, c).r(x + 5, H1 - 15, 1, 3, c).r(x + 1, H1 - 14, 1, 1, '#1c1c28').r(x + 1, H1 - 15, 3, 1, R(c)[3])
    return b.fertig()
@haus('hafenhaus')
def hafenhaus():
    b = Bau(4, 3, 12); H1 = b.h; b.wand(4, H1 - 28, 60, H1 - 1, 'bretter', F('#4c6470', '#a8c4cc', '#d8ecec', '#f8ffff', '#ffffff'), SOCKEL); b.dach(1, 8, 63, H1 - 24, 'schindel', SIGNAL, 5); b.schornstein(46, 4, 7, 13); b.fenster(8, H1 - 19, 6, 9); b.tuer(18, H1 - 1, 12, 18, MEER); b.fenster(40, H1 - 19, 11, 9, laden=MEER, kasten=True); b.fahne(6, 1, '#3c78dc', 9); return b.fertig()
# ================= Fornax =================
STAHL = F('#141620', '#3c4252', '#5c6478', '#8c96ac', '#ccd6e8'); ROSTB = F('#280e0c', '#6c2e22', '#944632', '#bc6c50', '#e4a480'); GLUT = F('#7a1410', '#d84018', '#f88828', '#fcd050', '#fffcc8')
def esse(b, x, y, w, h):
    b.flaeche(None, x, y, x + w, y + h, w_backstein, ROSTB, lambda a, c: 1 if a < x + 2 else -1 if a >= x + w - 3 else 0); b.r(x - 1, y - 3, w + 2, 4, STAHL[2]).r(x - 1, y - 3, w + 2, 1, STAHL[4]).r(x - 1, y, w + 2, 1, STAHL[0]).r(x, y + 10, w, 2, STAHL[1]).r(x + 1, y - 3, w - 2, 1, GLUT[2], 253); return b
@haus('furnace')
def furnace():
    b = Bau(9, 6, 16); H1 = b.h
    esse(b, 8, 8, 13, 60); esse(b, 123, 4, 13, 64); esse(b, 25, 20, 9, 40)
    for y in range(16, H1 - 34):                                      # Stahlkuppel
        for x in range(144):
            d = ((x + .5 - 72) / 64) ** 2 + ((y - 76) / 60) ** 2
            if d <= 1 and y < 76:
                u = math.atan2(76 - y, x - 71.5); rippe = int(u * 180 / math.pi) % 15 < 1.2; q = math.sqrt(d); ring = abs(q - .72) < .014 or abs(q - .42) < .02; t = 3 if x < 60 and y < 52 else 1 if x > 100 or y > 70 else 2
                if x < 50 and y < 40: t = 4 if (x + y) % 2 == 0 and x < 44 else 3
                b.a[y, x] = STAHL[0 if ring else t - 1 if rippe and t > 0 else t] + (255,)
    for a in range(20, 165, 15): x, y = 72 + 55 * math.cos(math.radians(a)), 76 - 51 * math.sin(math.radians(a)); b.r(int(x), int(y), 2, 2, GLUT[3], 253)
    b.r(60, 12, 24, 8, STAHL[1]).r(60, 12, 24, 1, STAHL[3]); [b.r(x, 14, 3, 5, GLUT[2], 253).r(x, 14, 3, 2, GLUT[3], 253) for x in range(62, 82, 5)]
    b.wand(3, H1 - 40, 141, H1 - 1, 'backstein', ROSTB, None, 4); b.r(1, H1 - 42, 142, 4, STAHL[2]).r(1, H1 - 42, 142, 1, STAHL[4]).r(1, H1 - 38, 142, 1, STAHL[0]); [b.r(x, H1 - 40, 1, 1, STAHL[4]) for x in range(5, 141, 6)]
    for x in (10, 28, 104, 122):                                     # Ofenfenster
        for j in range(18):
            for i in range(13):
                k = i - 6
                if j > 5 or k * k + (j - 6) ** 2 <= 40: b.r(x + i, H1 - 30 + j, 1, 1, GLUT[3 if (j > 9 and abs(k) < 4) else 2 if j > 4 else 1], 253)
        [b.r(x + q, H1 - 30, 1, 18, STAHL[0]) for q in (3, 9)]; b.r(x, H1 - 21, 13, 1, STAHL[0]).r(x - 1, H1 - 12, 15, 2, STAHL[3]).r(x - 1, H1 - 10, 15, 1, STAHL[0])
    for x in (44, 97): b.r(x, H1 - 38, 4, 37, STAHL[2]).r(x, H1 - 38, 1, 37, STAHL[4]).r(x + 3, H1 - 38, 1, 37, STAHL[0]); [b.r(x + 1, y, 1, 1, STAHL[4]) for x in (44, 97) for y in range(H1 - 34, H1 - 3, 6)]
    portal(b, 72, H1 - 1, 42, 31, STAHL, GLUT, 'THE FURNACE', '#fcb040'); return b.fertig()
@haus('factory')
def factory():
    b = Bau(6, 4, 18); H1 = b.h; esse(b, 74, 5, 11, 34); esse(b, 58, 12, 9, 26); b.wand(3, H1 - 34, 93, H1 - 1, 'backstein', ROSTB, SOCKEL, 3)
    for k in range(4):                                               # Sheddach mit Glas
        x0 = 2 + k * 23
        for x in range(23):
            t = x / 22; y0 = int(28 + 16 * t)
            for y in range(y0, H1 - 33): b.a[y, x0 + x] = (GLAS[3 if (x + y) % 9 < 2 else 2 if x < 3 else 1] + (252,)) if x < 5 and y > 31 else STAHL[4 if y < y0 + 1 else 3 if y < y0 + 3 else 1 if x > 19 else 2] + (255,)
        b.r(x0, 28, 1, H1 - 61, STAHL[0]).r(x0 + 5, 33, 1, H1 - 66, STAHL[0])
    b.r(2, H1 - 34, 92, 2, STAHL[3]).r(2, H1 - 32, 92, 1, STAHL[0])
    for x in (8, 60, 77): b.fenster(x, H1 - 26, 12, 12, STAHL)
    b.tuer(32, H1 - 1, 18, 22, STAHL, 'tor'); b.tafel('WERK 3', 41, H1 - 33, F('#3c2c04', '#b88818', '#e8b830', '#fce078', '#ffffff'), '#2c1c08'); return b.fertig()
def arbeiterhaus(w):
    b = Bau(w, 3, 12); H1 = b.h; W = w * 16; b.wand(3, H1 - 28, W - 3, H1 - 1, 'backstein', ROSTB, SOCKEL); b.dach(1, 9, W - 1, H1 - 25, 'schiefer', STAHL, 4); b.schornstein(W - 15, 3, 7, 15, ROSTB); b.tuer(18, H1 - 1, 11, 17, F('#141c14', '#34543c', '#4c7850', '#78a878', '#b8dcb0')); b.fenster(5, H1 - 18, 7, 9)
    if w == 4: b.fenster(42, H1 - 18, 11, 9); b.r(38, H1 - 5, 18, 4, STAHL[1]).r(38, H1 - 5, 18, 1, STAHL[3])
    else: b.fenster(35, H1 - 18, 7, 9)
    return b.fertig()
haus('workhouse_4')(lambda: arbeiterhaus(4)); haus('workhouse_3')(lambda: arbeiterhaus(3))
# ================= Siccum =================
LEHM = F('#4c2c18', '#a87c50', '#d0a674', '#e8c898', '#fce8c4')
def lehmhaus(w, h, gross=False):
    b = Bau(w, h, 8); H1 = b.h; W = w * 16; y0 = 6 if gross else 8
    def block(x0, y0, x1, y1, dt):   # Flachdach mit Brüstung, darunter die Wand
        for y in range(y0, y1):
            for x in range(x0, x1):
                if (x in (x0, x1 - 1)) and y < y0 + 2: continue
                t = 3 if y < y0 + 3 else 1 if y < y0 + 4 else 2 if y < y0 + dt - 3 else 4 if y < y0 + dt - 2 else 3 if y < y0 + dt else 1 if y < y0 + dt + 2 else w_putz(x, y, 3); t -= 1 if x >= x1 - 3 and t > 1 else 0
                b.a[y, x] = (H('#c09462') if y0 + 4 <= y < y0 + dt - 3 and x0 + 3 <= x < x1 - 3 else LEHM[t]) + (255,)
        for x in range(x0 + 7, x1 - 4, 9): b.r(x, y0 + dt + 4, 3, 3, BRETT[1]).r(x, y0 + dt + 4, 2, 2, BRETT[3]).r(x, y0 + dt + 7, 3, 1, LEHM[1])
        for x in range(x0 + 2, x1 - 2): q = hs(x, 9) % 23; b.r(x, y1 - 7 + q % 4, 1, 1, LEHM[1]) if q < 5 else None
    if gross: block(3, y0, W - 24, H1 - 1, 22); block(W - 34, y0 + 18, W - 3, H1 - 1, 14)
    else: block(3, y0, W - 3, H1 - 1, 18)
    tx = 34 if gross else 18; b.tuer(tx, H1 - 1, 12, 18, F('#1c3438', '#3c6c70', '#5c9494', '#8cbcb4', '#d0ece0')); b.fenster(9 if gross else 6, H1 - 18, 6 if not gross else 8, 7, BRETT, kreuz=False)
    if gross: b.fenster(W - 19, H1 - 18, 8, 7, BRETT, kreuz=False); [b.r(12 + i, H1 - 58 + 10, 1, 9 + (i % 3 == 0), ['#c84c3c', '#e8b848', '#4c9490', '#e8d8b8'][(i // 2) % 4]) for i in range(12)]; b.schrift('SANDCATS', 13, H1 - 37 + 4, '#8c5c34')
    else: b.fenster(42, H1 - 18, 8, 7, BRETT, kreuz=False)
    def topf(q): q.f([(1, 6), (3, 2), (6, 2), (8, 6), (6, 10), (3, 10)], R('#b8603c'), glanz=True)
    b.drauf(stift(9, 11, topf), W - 12, H1 - 11); return b.fertig()
haus('adobe')(lambda: lehmhaus(5, 4, True)); haus('adobe2')(lambda: lehmhaus(4, 3))
# ================= Glacies =================
STAMMH = F('#24120c', '#6c4226', '#96623a', '#bc8856', '#e4bc8c'); NORD = F('#082820', '#1a5c4c', '#2c8c70', '#5cc4a0', '#c4fce4')
@haus('cabin')
def cabin():
    b = Bau(4, 4, 14); H1 = b.h; b.schornstein(47, 8, 8, 34, GRANIT, 'stein')
    b.flaeche(None, 5, 44, 59, H1 - 1, w_staemme, STAMMH, lambda x, y: -1 if x > 55 else 0); b.giebel(32, 9, 54, 37, 'staemme', STAMMH, SIGNAL, 5)
    for y in range(46, H1 - 3, 5): [b.r(x, y, 3, 4, STAMMH[3]).r(x + 1, y + 1, 1, 2, STAMMH[1]) for x in (3, 58)]
    b.fenster(27, 28, 9, 9, SIGNAL); b.fenster(38, H1 - 20, 12, 10, laden=SIGNAL); b.tuer(18, H1 - 1, 12, 18, SIGNAL, licht=False); b.verschneien(46, 5); b.lampe(12, H1 - 17); return b.fertig()
@haus('cabin2')
def cabin2():
    b = Bau(3, 3, 14); H1 = b.h; b.flaeche(None, 4, 36, 44, H1 - 1, w_staemme, STAMMH, lambda x, y: -1 if x > 40 else 0); b.giebel(24, 8, 40, 30, 'staemme', STAMMH, NACHTBLAU, 5); b.fenster(20, 23, 7, 8, NACHTBLAU, kreuz=False); b.tuer(18, H1 - 1, 12, 17, NACHTBLAU); b.fenster(6, H1 - 16, 6, 8, kreuz=False); b.fenster(36, H1 - 16, 6, 8, kreuz=False); b.verschneien(38, 5); return b.fertig()
@haus('tundra')
def tundra():
    b = Bau(8, 5, 24); SN = F('#5a6c90', '#b4c6de', '#e4eef8', '#ffffff', '#ffffff')
    for x in (5, 121): flutlicht(b, x, 1, 36)
    cx, yu = schuessel(b, 46, 61, 33, 24, lambda i, j, s: 0 if i % 26 == 25 else 4 if i % 26 == 0 else w_staemme(i, j, s), STAMMH, ('#2c8c70', '#e4eef8'), ('#5cc4a0', '#ffffff', '#c89cf8', '#ffffff'), SN, gras=F('#4c7ca0', '#a4cce4', '#c0e0f0', '#d8eefa', '#ffffff'))
    # überdachte Holztribüne hinten, Dach voller Schnee
    for y in range(4, 25):
        for x in range(22, 106):
            e = (y - 4) * .35; X0, X1 = 30 - e, 98 + e
            if X0 <= x < X1: b.a[y, x] = STAMMH[max(0, d_schindel(x, y, 3) - (1 if x > 88 else 0))] + (255,)
    for x in range(24, 105, 10): b.r(x, 25, 2, 6, STAMMH[1])
    b.verschneien(24, 9, 22, 106); b.zapfen(24, 105, 25)
    portal(b, 64, b.h - 1, 38, 27, STAMMH, NORD, 'TUNDRA', '#a4fcdc')
    for k, c in enumerate(('#7af0c8', '#a0f8a0', '#78c8f8', '#c8a0f8')):                                     # Banner wie Nordlicht
        for x in (28, 90): b.r(x + k * 3, b.h - 25 + (k % 2), 3, 11 - (k % 2) * 2, c).r(x + k * 3, b.h - 25 + (k % 2), 1, 11 - (k % 2) * 2, R(c)[3])
    for x in range(3, 125):
        u = 46 + 33 * max(0, 1 - (abs(x + .5 - 64) / 61) ** 2.7) ** (1 / 2.7)
        if not 42 < x < 86: b.zapfen(x, x + 1, int(u + 1))
    return b.fertig()
# ================= Neonis =================
NACHT_ = F('#0c081c', '#241c44', '#382c64', '#584890', '#8c78c8'); PINKN = F('#5c0c44', '#b81c84', '#f04cb4', '#ff94dc', '#ffe0f8'); CYAN = F('#0c3c54', '#1c84a4', '#30c8e8', '#8cf0fc', '#ffffff'); GRUEN = F('#0c3c1c', '#1c8c44', '#48dc78', '#a4fcb4', '#ffffff'); GOLDN = F('#5c3404', '#b87c10', '#f8c830', '#fff08c', '#ffffff')
def roehre(b, pts, c, dick=1):
    """Leuchtröhre: Linie, die nachts leuchtet"""
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for k in range(n + 1): b.r(round(x0 + (x1 - x0) * k / n), round(y0 + (y1 - y0) * k / n), dick, dick, c, 253)
    return b
def neon(b, t, xm, y, F_, z=1, rand=4):
    w = tb(t, z) + 2 * rand; x = int(xm - w / 2); h = 5 * z + 6; b.r(x - 1, y - 1, w + 2, h + 2, '#08040f').r(x, y, w, h, '#120a22'); roehre(b, [(x, y), (x + w - 1, y), (x + w - 1, y + h - 1), (x, y + h - 1), (x, y)], F_[2]); b.schrift(t, x + rand + z // 2, y + 3 + z // 2, F_[1], 253, z) if z > 1 else None; return b.schrift(t, x + rand, y + 3, F_[3], 253, z)
def raster_fenster(i, j, s): return 0 if i % 6 == 5 or j % 7 == 6 else 2
@haus('arena')
def arena():
    b = Bau(9, 6, 16); H1 = b.h
    for y in range(8, H1 - 1):                                      # flache Kuppel und geschwungene LED-Fassade
        for x in range(144):
            d = abs(x + .5 - 72); br = 62 * math.sqrt(max(0, 1 - ((58 - y) / 51) ** 2)) if y < 58 else 69 - 6 * ((y - 58) / 52) ** 1.5
            if d > br: continue
            li = x < 72; k = d / br
            if y < 58: t = 1 if k > .82 and not li else 3 if k > .72 and li else 2; t = t - 1 if (int(d / max(6, br) * 9) % 3 == 0 and abs(d / max(6, br) * 9 % 1) < .16) else t; b.a[y, x] = NACHT_[max(0, t)] + (255,)
            else:
                c = NACHT_[max(0, w_blech(x, y, 1) - (0 if k < .75 else 1))]; b.a[y, x] = c + (255,)
                if (y - 58) % 6 in (2, 3) and x % 3 != 2 and y < H1 - 30: q = math.sin(x * .09 + (y - 58) * .06) + math.sin(x * .05 - 1); F_ = PINKN if q > .35 else CYAN if q < -.5 else NACHT_; b.a[y, x] = F_[3 if F_ is NACHT_ else 2] + (253,)
    for r, c in ((1, PINKN), (.72, CYAN)):
        for a in range(0, 181): x, y = 72 + 61 * r * math.cos(math.radians(a)), 58 - 50 * r * math.sin(math.radians(a)); b.r(int(x), int(y), 1, 1, c[2], 253) if a % 2 == 0 or r == 1 else None
    b.r(3, 56, 138, 3, NACHT_[3]).r(3, 56, 138, 1, NACHT_[4]); neon(b, 'THORNE', 72, 32, PINKN, 2, 5); neon(b, 'ARENA', 72, 50, CYAN, 1, 5)
    for x in (4, 138): roehre(b, [(x, 60), (x + (4 if x < 72 else -4), H1 - 2)], PINKN[2])
    portal(b, 72, H1 - 1, 46, 30, NACHT_, GOLDN, None); roehre(b, [(49, H1 - 2), (49, H1 - 32), (95, H1 - 32), (95, H1 - 2)], GOLDN[2]); b.r(54, H1 - 28, 36, 6, '#120a22'); [b.r(55 + k * 5, H1 - 27, 3, 4, (GOLDN if k % 2 else PINKN)[2], 253) for k in range(7)]
    for x in (18, 106): b.fenster(x, H1 - 24, 20, 13, NACHT_)
    return b.fertig()
@haus('hotel_4')
def hotel4():
    b = Bau(4, 4, 18); H1 = b.h; B_ = F('#0c1430', '#24386c', '#38549c', '#5c80cc', '#a4c4fc'); b.wand(4, 12, 60, H1 - 1, 'putz', B_, None, 3); b.r(2, 9, 60, 4, B_[3]).r(2, 9, 60, 1, B_[4]).r(2, 12, 60, 1, B_[0]).r(8, 3, 12, 6, B_[1]).r(8, 3, 12, 1, B_[3])
    for y in (18, 32, 46):
        for x in ((8, 22, 36) if y > 0 else ()): b.fenster(x, y, 9, 8, B_, kreuz=False)
        b.r(6, y + 11, 44, 1, B_[0])
    b.r(50, 6, 11, 52, '#120a22'); roehre(b, [(50, 6), (60, 6), (60, 57), (50, 57), (50, 6)], CYAN[2])
    for k, c in enumerate('HOTEL'): b.schrift(c, 54, 10 + k * 9, CYAN[3], 253)
    b.tuer(18, H1 - 1, 12, 18, CYAN, 'glas'); b.vordach(14, H1 - 23, 20, CYAN, 4); b.fenster(38, H1 - 18, 9, 9, B_); return b.fertig()
@haus('casino')
def casino():
    b = Bau(6, 4, 16); H1 = b.h; W_ = F('#280818', '#5c1838', '#8c2854', '#b84c7c', '#f09cbc'); b.wand(4, H1 - 36, 92, H1 - 1, 'putz', W_, None, 4)
    for y in range(6, H1 - 34):                                      # Kuppel und Fächer
        for x in range(96):
            d = (x + .5 - 48) / 45; e = (y - (H1 - 34)) / 40
            if d * d + e * e <= 1: a = int((math.atan2(-e, d) * 180 / math.pi) // 15); b.a[y, x] = (GOLDN if a % 2 else W_)[2 if x < 62 else 1] + (255,)
    for a in range(3, 180, 6): x, y = 48 + 44 * math.cos(math.radians(a)), (H1 - 34) - 39 * math.sin(math.radians(a)); b.r(int(x), int(y), 2, 2, GOLDN[3] if a % 12 == 3 else PINKN[2], 253)
    neon(b, 'GOLDEN SNAP', 48, 29, GOLDN, 1, 5); b.drauf(_ball(21, 13), 38, 13); b.r(1, H1 - 38, 94, 4, GOLDN[2]).r(1, H1 - 38, 94, 1, GOLDN[4]).r(1, H1 - 34, 94, 1, GOLDN[0]); [b.r(x, H1 - 36, 2, 1, '#fffcc8', 253) for x in range(4, 92, 5)]
    for x in (9, 58, 75): b.fenster(x, H1 - 25, 12, 14, GOLDN, bogen=True)
    b.tuer(33, H1 - 1, 14, 21, GOLDN, 'glas'); b.r(28, H1 - 2, 24, 1, '#c83048'); [b.r(x, H1 - 32, 4, 31, WEISS_[2]).r(x, H1 - 32, 1, 31, WEISS_[3]).r(x + 3, H1 - 32, 1, 31, WEISS_[1]) for x in (25, 51)]; return b.fertig()
@haus('wett')
def wett():
    b = Bau(5, 3, 12); H1 = b.h; W_ = F('#0c1c18', '#28443c', '#3c6054', '#5c8874', '#a4ccb8'); b.wand(3, 10, 77, H1 - 1, 'backstein', W_, None, 3); b.r(1, 8, 78, 4, W_[3]).r(1, 8, 78, 1, W_[4]).r(1, 11, 78, 1, W_[0]); neon(b, 'WETTEN', 40, 14, GRUEN, 1, 6)
    b.r(6, H1 - 24, 22, 16, '#08100c'); [b.schrift(t, 8, H1 - 22 + k * 5 if k < 3 else 0, '#48dc78', 253) for k, t in enumerate(('3 I', 'I 3')) if k < 2]; [b.r(18, H1 - 21 + 4 * k, 8 - 2 * (k % 2), 1, GOLDN[2], 253) for k in range(3)]
    b.tuer(34, H1 - 1, 12, 18, GRUEN); b.fenster(53, H1 - 22, 18, 12, W_); b.r(55, H1 - 14, 14, 1, '#f8c830', 253); return b.fertig()
# ================= Oleum =================
SPIEGEL = F('#141c38', '#38508c', '#6c84b8', '#f0a868', '#fff0c8'); SCHWARZG = F('#0c0a0c', '#241c1c', '#3c302c', '#64524a', '#a08c7c')
@haus('glas')
def glas():
    b = Bau(7, 6, 18); H1 = b.h
    def turm(x0, y0, x1, y1, ab=0):
        for y in range(y0, y1):
            for x in range(x0, x1):
                if (x - x0) + (y - y0) < ab: continue
                i, j = x - x0, y - y0; q = (x * .8 + y) % 46; ra = i % 8 == 7 or j % 8 == 7; so = j < 40 and q < 16; t = SPIEGEL[0] if ra else SPIEGEL[4] if so and q < 4 else SPIEGEL[3] if so else SPIEGEL[2] if x < x0 + (x1 - x0) * .62 else SPIEGEL[1]; b.a[y, x] = t + (255,) if ra or (i // 8 + j // 8 * 3) % 5 else (t if so else GLAS[2]) + (252 if not so else 255,)
        for k in range(ab): b.r(x0 + ab - k, y0 + k, 2, 1, MESSING[3])
        b.r(x0 + ab, y0, x1 - x0 - ab, 2, MESSING[3]).r(x0 + ab, y0 + 1, x1 - x0 - ab, 1, MESSING[1]).r(x1 - 2, y0, 2, y1 - y0, SPIEGEL[0])
    turm(68, 22, 108, H1 - 1); turm(4, 34, 42, H1 - 1); turm(32, 4, 80, H1 - 1, 14); b.r(1, H1 - 31, 110, 3, MESSING[2]).r(1, H1 - 31, 110, 1, MESSING[4]).r(1, H1 - 28, 110, 1, MESSING[0])
    # Tropfen, das Zeichen von Meridian
    b.drauf(stift(18, 22, lambda q: q.f([(9, 1.6, 'e'), (15, 11), (14.6, 16), (9, 20), (3.4, 16), (3, 11)], F('#0c0810', '#1c1620', '#342c3c', '#6c6080', '#ffffff'), glanz=True)), 47, 24); b.tafel('MERIDIAN', 56, H1 - 44, SCHWARZG, '#fcd050', 1, 253)
    b.r(38, H1 - 27, 36, 26, SCHWARZG[2]).r(38, H1 - 27, 36, 1, MESSING[3]); b.tuer(44, H1 - 1, 24, 20, MESSING, 'glas')
    for x in (10, 88): b.r(x, H1 - 12, 14, 10, SCHWARZG[1]).r(x, H1 - 12, 14, 1, SCHWARZG[3]); [b.r(x + 2 + k * 4, H1 - 19 - k % 2 * 2, 1, 8, '#3c8c44').r(x + 1 + k * 4, H1 - 18 - k % 2 * 2, 3, 3, '#5cb45c') for k in range(3)]
    return b.fertig()
@haus('glas2')
def glas2():
    b = Bau(3, 4, 16); H1 = b.h; S_ = F('#4c2814', '#b87c4c', '#dca870', '#f4d0a0', '#fff0d4'); b.wand(4, 14, 44, H1 - 1, 'putz', S_, SOCKEL, 3); b.r(2, 11, 44, 4, S_[3]).r(2, 11, 44, 1, S_[4]).r(2, 14, 44, 1, S_[0]); b.r(28, 3, 11, 8, S_[2]).r(28, 3, 11, 1, S_[4]).r(37, 3, 2, 8, S_[1]).r(30, 6, 4, 5, '#4c2814')
    for y in (20, 36):
        for x in (8, 28): b.fenster(x, y, 10, 9, bogen=True); b.r(x - 2, y + 11, 14, 4, SCHWARZG[2]); [b.r(x - 2 + k, y + 11, 1, 4, SCHWARZG[3]) for k in range(0, 14, 2)]
    b.tuer(18, H1 - 1, 12, 18, F('#0c3438', '#1c6c74', '#30a0a0', '#74d8cc', '#d4fcf4')); b.lampe(34, H1 - 17); return b.fertig()
@haus('bowl')
def bowl():
    b = Bau(9, 5, 26)
    for x in (22, 118):                                              # Bohrtürme hinter den Endzonen
        for y in range(2, 46): w = 2 + (y - 2) * .2; b.r(int(x - w), y, 1, 1, SCHWARZG[3]).r(int(x + w), y, 1, 1, SCHWARZG[2]); k = (y - 2) % 9; t = k / 9 * 2 * w; b.r(int(x - w + t), y, 1, 1, SCHWARZG[2]).r(int(x + w - t), y, 1, 1, SCHWARZG[2]); b.r(int(x - w), y, int(2 * w), 1, SCHWARZG[3]) if k == 0 else None
        b.r(x - 3, 1, 7, 3, SCHWARZG[2]).r(x - 3, 1, 7, 1, SCHWARZG[4])
    for x in (46, 96): flutlicht(b, x, 3, 14)
    cx, yu = schuessel(b, 48, 69, 33, 24, w_bogen(14, 16, 6), SCHWARZG, ('#241c1c', '#e8b438'), ('#fcd050', '#241c1c', '#fcd050', '#ffffff'), MESSING)
    def tropfen(b, x, y): b.r(x - 1, y - 5, 2, 2, '#1c1620').r(x - 2, y - 3, 4, 2, '#1c1620').r(x - 3, y - 1, 6, 4, '#1c1620').r(x - 2, y + 3, 4, 1, '#1c1620').r(x - 2, y, 1, 2, '#8c80a0')
    tropfen(b, 72, 52); portal(b, 72, b.h - 1, 42, 27, SCHWARZG, MESSING, 'BLACK GOLD', '#fcd050')
    return b.fertig()
@haus('basar')
def basar():
    b = Bau(5, 3, 12); H1 = b.h; S_ = F('#4c2814', '#b87c4c', '#dca870', '#f4d0a0', '#fff0d4'); ST = ('#d84c38', '#f8c848', '#3ca0a0', '#f8ecd4'); b.wand(4, H1 - 28, 76, H1 - 1, 'putz', S_, None, 4)
    for x in range(1, 79):                                           # gespannte Tücher
        k = ((x - 1) % 26) / 26; y1 = int(H1 - 27 + 5 * math.sin(k * math.pi)); y0 = int(8 + 3 * math.sin(k * math.pi) + (x % 26 == 1) * -2); c = R(ST[((x - 1) // 5) % 4])
        for y in range(y0, y1): b.a[y, x] = c[3 if y < y0 + 2 else 1 if y >= y1 - 2 or k > .86 else 2] + (255,)
    for x in (1, 26, 52, 77): b.r(x, 5, 2, H1 - 6, BRETT[2]).r(x, 5, 1, H1 - 6, BRETT[3])
    b.tuer(34, H1 - 1, 12, 18, F('#0c3438', '#1c6c74', '#30a0a0', '#74d8cc', '#d4fcf4'))
    for x0, w in ((5, 20), (55, 21)):
        b.r(x0, H1 - 10, w, 9, BRETT[1]).r(x0, H1 - 10, w, 1, BRETT[3]).r(x0, H1 - 5, w, 1, BRETT[0])
        for k in range(w // 5): c = ['#e85838', '#f8c848', '#7cb048', '#a05cc0'][(k + x0) % 4]; b.r(x0 + 1 + k * 5, H1 - 13, 4, 3, c).r(x0 + 2 + k * 5, H1 - 14, 2, 1, c).r(x0 + 1 + k * 5, H1 - 13, 1, 1, '#fff4d4')
    b.lampe(28, H1 - 22).lampe(49, H1 - 22); return b.fertig()
# ================= Palus =================
MOOR_ = F('#1c2018', '#48543c', '#66744e', '#8c9c6c', '#c0cc9c'); MOORH = F('#1c100a', '#543c2a', '#785840', '#a07c5c', '#d0b090'); LILA = F('#1c1428', '#4c3c60', '#6c5888', '#947cb4', '#ccb8e8')
def stelzen(b, x0, x1, y):
    for x in range(x0, x1, 9): b.r(x, y, 3, 8, MOORH[1]).r(x, y, 1, 8, MOORH[3])
    b.r(x0 - 2, y, x1 - x0 + 4, 2, MOORH[2]).r(x0 - 2, y, x1 - x0 + 4, 1, MOORH[4]).r(x0 - 2, y + 2, x1 - x0 + 4, 1, MOORH[0]); return b
def bewachsen(b, bis, seed=3):
    """Moos und Ranken auf dem Dach"""
    for x in range(b.w):
        for y in range(bis):
            if b.a[y, x, 3]:
                if hs(x // 3, seed) % 3 == 0:
                    for k in range(2 + hs(x, seed) % 5): b.a[y + k, x] = H(['#8cb468', '#6c9850', '#54803f', '#446834'][min(3, k)]) + (255,)
                break
    return b
def moorhaus(w, h, R_, gross):
    b = Bau(w, h, 14); H1 = b.h; W = w * 16; u = H1 - 8; b.flaeche(None, 5, u - 26, W - 5, u, w_latten, MOORH, lambda x, y: (-1 if y < u - 22 else 0) + (-1 if x > W - 8 else 0)); b.dach(1, 9, W - 1, u - 22, 'schindel', R_, 7); b.schornstein(W - 19, 3, 7, 14, GRANIT, 'stein'); stelzen(b, 5, W - 6, u); bewachsen(b, 40)
    tx = 34 if gross else 18; b.tuer(tx, u, 12, 17, R_, stufe=False); b.r(tx - 2, u, 16, 7, MOORH[2]); [b.r(tx - 2, u + k, 16, 1, MOORH[4 if k % 3 == 0 else 0 if k % 3 == 2 else 2]) for k in range(7)]
    if gross: b.fenster(12, u - 17, 10, 9, bogen=True); b.fenster(57, u - 17, 10, 9, bogen=True); b.r(20, 18, 18, 11, MOORH[0]).r(21, 19, 16, 9, '#ecdcb0').r(28, 20, 2, 7, '#c03c48').r(25, 22, 8, 2, '#c03c48')
    else: b.fenster(40, u - 17, 10, 9, bogen=True)
    b.lampe(tx - 7, u - 14); [b.r(x, u - 21 + k, 1, 1, '#a4bc88') for x in range(4, W - 4, 6) for k in range(2 + hs(x, 7) % 5)]; return b
haus('moorhaus')(lambda: moorhaus(5, 4, MOOR_, True).fertig()); haus('moorhaus2')(lambda: moorhaus(4, 3, LILA, False).fertig())
@haus('bayou')
def bayou():
    b = Bau(8, 5, 24)
    for x in (6, 120):                                               # Laternenmasten statt Flutlicht
        b.r(x, 8, 2, 50, MOORH[2]).r(x, 8, 1, 50, MOORH[3]).r(x - 5, 8, 12, 2, MOORH[2]); [b.r(x + q, 10, 1, 2, MOORH[0]).r(x + q - 1, 12, 4, 5, '#ffd05c', 253).r(x + q, 13, 1, 2, '#fff6c8', 253) for q in (-4, 4)]
    cx, yu = schuessel(b, 46, 60, 33, 24, w_latten, MOORH, ('#6c5888', '#6c9850'), ('#ffd05c', '#947cb4', '#8cb468', '#ffd05c'), LILA, gras=F('#1c4430', '#3c7450', '#508c5c', '#6ca870', '#c0d8b0')); bewachsen(b, 60, 11)
    for x in range(8, 121):                                          # Lichterkette über dem Feld
        y = int(24 + 9 * math.sin(((x - 8) / 113) * math.pi)); b.r(x, y, 1, 1, '#1c1428'); b.r(x, y + 1, 2, 2, '#ffd86c' if x % 16 == 0 else '#fff6c8', 253) if x % 8 == 0 else None
    portal(b, 64, b.h - 1, 38, 27, MOORH, LILA, 'THE BAYOU', '#ffe08c'); [b.r(x, yu - 8 + k, 1, 1, '#a4bc88') for x in range(24, 42, 3) for k in range(4 + hs(x, 7) % 8)]; [b.r(x, yu - 8 + k, 1, 1, '#a4bc88') for x in range(88, 106, 3) for k in range(4 + hs(x, 9) % 8)]; b.lampe(40, b.h - 20).lampe(85, b.h - 20); return b.fertig()
# ================= Aurum =================
MARMOR_ = F('#4c4638', '#b4a98e', '#ddd5c2', '#f6f1e4', '#ffffff'); PURPUR = F('#24083c', '#54287c', '#7c44ac', '#ac7cd8', '#e4ccfc'); ROT_ = F('#3c0814', '#841c30', '#b83044', '#e06474', '#fcb8bc')
@haus('kolos')
def kolos():
    b = Bau(10, 5, 16)
    cx, yu = schuessel(b, 38, 77, 30, 30, lambda i, j, s: w_bogen(13, 14, 4)(i, j, s) if j < 15 else w_bogen(13, 28, 18)(i, j, s) if j > 16 else 4 if j == 15 else 1, MARMOR_, ('#7c44ac', '#e8b438'), ('#ac7cd8', '#fce07c', '#ffffff', '#b83044'), MESSING, exp=2.5)
    for k, x in enumerate((14, 34, 54, 104, 124, 144)):               # Standbilder und Banner auf dem Rand
        y = int(38 + 30 * max(0, 1 - (abs(x + .5 - 80) / 77) ** 2.5) ** .4) - 1; b.r(x - 2, y - 2, 5, 3, MARMOR_[3]).r(x - 1, y - 10, 3, 8, MESSING[2]).r(x - 1, y - 10, 1, 8, MESSING[3]).r(x - 1, y - 13, 3, 3, MESSING[3]).r(x + (2 if k % 2 else -3), y - 13, 2, 5, MESSING[2])
    for x in (24, 44, 113, 133): y = int(38 + 30 * max(0, 1 - (abs(x + 2.5 - 80) / 77) ** 2.5) ** .4) + 3; b.r(x, y, 6, 15, PURPUR[2]).r(x, y, 1, 15, PURPUR[3]).r(x + 5, y, 1, 15, PURPUR[1]).r(x + 2, y + 5, 2, 4, MESSING[3]).r(x, y, 6, 1, MESSING[2]).r(x + 1, y + 15, 4, 1, PURPUR[2]).r(x + 2, y + 16, 2, 1, PURPUR[1])
    # Tempelfront
    x0, w, y1 = 51, 58, b.h - 1; b.flaeche(None, x0 + 2, y1 - 31, x0 + w - 2, y1, w_glatt, MARMOR_, 0)
    for y in range(12): b.r(x0 + 29 - int((y + 1) * 2.55), y1 - 48 + y, int((y + 1) * 5.1), 1, MARMOR_[3 if y > 1 else 4])
    for y in range(3, 11): b.r(x0 + 29 - int((y - 2) * 2.5), y1 - 47 + y, int((y - 2) * 5), 1, MARMOR_[1])
    b.drauf(_ball(15, 9), x0 + 22, y1 - 45); b.r(x0 - 2, y1 - 37, w + 4, 9, MARMOR_[3]).r(x0 - 2, y1 - 37, w + 4, 1, MARMOR_[4]).r(x0 - 2, y1 - 28, w + 4, 1, MARMOR_[0]); b.schrift('ULTIMA', 68, y1 - 35, '#8c5c10')
    for x in (x0, x0 + 11, x0 + 42, x0 + 53): b.r(x, y1 - 27, 6, 26, MARMOR_[3]).r(x, y1 - 27, 1, 26, MARMOR_[4]).r(x + 3, y1 - 27, 1, 26, MARMOR_[1]).r(x + 5, y1 - 27, 1, 26, MARMOR_[1]).r(x - 1, y1 - 27, 8, 2, MESSING[2]).r(x - 1, y1 - 3, 8, 2, MARMOR_[2])
    b.tuer(68, y1, 24, 22, PURPUR, 'tor'); return b.fertig()
def tempel(w, h, DR, schild, TR, oben=10, mitte=34, TA=None):
    b = Bau(w, h, oben); H1 = b.h; W = w * 16; b.wand(5, H1 - 32, W - 5, H1 - 1, 'marmor', MARMOR_, None, 4); b.dach(1, 7, W - 1, H1 - 32, 'ziegel', DR, 6); b.r(0, H1 - 33, W, 5, MARMOR_[3]).r(0, H1 - 33, W, 1, MARMOR_[4]).r(0, H1 - 28, W, 1, MARMOR_[0]).r(0, H1 - 30, W, 1, MESSING[2])
    for x in (4, 23, W - 29, W - 10): b.r(x, H1 - 27, 6, 26, MARMOR_[3]).r(x, H1 - 27, 1, 26, MARMOR_[4]).r(x + 3, H1 - 27, 1, 26, MARMOR_[1]).r(x + 5, H1 - 27, 1, 26, MARMOR_[1]).r(x - 1, H1 - 27, 8, 2, MESSING[2]).r(x - 1, H1 - 3, 8, 2, MARMOR_[2])
    for x in (13, W - 20): b.fenster(x, H1 - 21, 7, 13, MARMOR_, bogen=True)
    b.tuer(mitte, H1 - 1, 12, 20, TR); b.tafel(schild, W / 2, (H1 - 32 + 7) // 2 - 2, TA or DR, '#fce07c'); return b
@haus('archiv')
def archiv():
    b = tempel(5, 4, PURPUR, 'ARCHIV', BRETT, 14); b.r(33, 1, 14, 10, PURPUR[0]).r(34, 2, 6, 8, '#fcf4dc').r(40, 2, 6, 8, '#ecdcb4').r(39, 2, 2, 8, '#a8906c'); [b.r(35, 4 + 2 * k, 4, 1, '#a8987c').r(41, 4 + 2 * k, 4, 1, '#a8987c') for k in range(3)]; return b.fertig()
haus('liga')(lambda: tempel(5, 3, MESSING, 'LIGA', PURPUR, TA=PURPUR).fertig())
@haus('hotel_5')
def hotel5():
    b = Bau(5, 3, 14); H1 = b.h; b.wand(4, H1 - 36, 76, H1 - 1, 'marmor', MARMOR_, None, 3); b.dach(1, 8, 79, H1 - 34, 'schiefer', ROT_, 4); b.tafel('HOTEL ULTIMA', 40, H1 - 34 - 6, ROT_, '#fce07c')
    for x in (8, 20, 53, 65): b.fenster(x, H1 - 18, 7, 11, MESSING, bogen=True)
    b.tuer(34, H1 - 1, 12, 18, MESSING, 'glas'); b.vordach(29, H1 - 24, 22, ROT_, 5); return b.fertig()
@haus('station_a')
def station_a(): b = tempel(6, 3, NACHTBLAU, 'BAHNHOF', MESSING, 12); return b.fertig()
@haus('bauernhaus')
def bauernhaus():
    b = Bau(4, 3, 14); H1 = b.h; ST = F('#4c3010', '#a87c34', '#d4a850', '#f0d080', '#fff4c0'); b.wand(4, H1 - 28, 60, H1 - 1, 'putz', PUTZ, SOCKEL); [b.r(x, H1 - 26, 2, 25, BRETT[1]).r(x, H1 - 26, 1, 25, BRETT[2]) for x in (4, 33, 58)]; b.r(4, H1 - 14, 12, 2, BRETT[1]).r(35, H1 - 7, 23, 2, BRETT[1])
    b.schornstein(12, 3, 7, 14, GRANIT, 'stein'); b.dach(1, 8, 63, H1 - 22, 'stroh', ST, 6); b.r(5, 7, 54, 3, ST[1]); [b.r(x, 7, 1, 3, ST[3]) for x in range(6, 58, 4)]; [b.r(x, H1 - 23, 1, 1 + hs(x, 3) % 3, ST[1 + hs(x, 4) % 2]) for x in range(2, 62)]; b.fenster(8, H1 - 17, 6, 8, BRETT, kreuz=False); b.tuer(18, H1 - 1, 12, 17); b.fenster(41, H1 - 18, 11, 8, laden=F('#0c2c1c', '#226840', '#3c9450', '#74c464', '#d0f098'), kasten=True); return b.fertig()
# Was sich bewegt: Rauch [x, y, Art] und Windmühlenflügel [x, y], von oben links im Bild gemessen
LEBEN = dict(house=dict(r=[[50, 2, 0]]), bauernhaus=dict(r=[[15, 1, 0]]), hafenhaus=dict(r=[[49, 2, 0]]), stone_6=dict(r=[[20, 4, 0]]), stone_3=dict(r=[[36, 2, 0]]), cabin=dict(r=[[51, 6, 0]]), workhouse_4=dict(r=[[52, 1, 1]]), workhouse_3=dict(r=[[36, 1, 1]]), factory=dict(r=[[79, 1, 1], [62, 8, 1]]), furnace=dict(r=[[14, 4, 2], [129, 0, 2], [29, 16, 1]]), moorhaus=dict(r=[[64, 1, 0]]), moorhaus2=dict(r=[[48, 1, 0]]), mill=dict(m=[24, 25]), light=dict(l=[24, 15]))
if __name__ == '__main__': sheet(sys.argv[1], sys.argv[2:] or list(HAUS))
