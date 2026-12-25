"""Bausteine für Trainer: Kopf, Gesicht, Hände, Beine. Alles wie bei den Ballmons aus Formen, Gesicht und Finger Pixel für Pixel"""
from stift import *
HELL = F('#542418', '#c07850', '#f0b488', '#fcd8b4', '#fff0dc'); MITTEL = F('#4c2014', '#a05c38', '#d49060', '#f0bc8c', '#fce0bc'); DUNKEL = F('#2c1410', '#663824', '#94593a', '#bf8258', '#e4b084'); BLASS = F('#5c3430', '#cc988c', '#f4d0bc', '#fcece0', '#ffffff')
SCHWARZH = F('#0c0c14', '#1c1c28', '#30303e', '#565668', '#8c8ca0'); GRAUH = F('#2c2c38', '#6c6c7c', '#a0a0b0', '#d4d4dc', '#ffffff'); WEISSH = F('#4c4c60', '#a8a8bc', '#dcdce8', '#ffffff', '#ffffff'); BRAUNH = F('#24120c', '#58301c', '#8c5430', '#bc8450', '#e8bc88'); BLOND = F('#5c3c10', '#c08c28', '#f0c850', '#fcf098', '#ffffff'); ROTH = F('#5c1408', '#b83810', '#ec6c20', '#fcac50', '#ffe4a0')
JEANS = F('#101c3c', '#2c4c8c', '#4c7cc8', '#84b0ec', '#d0e8ff'); ANZUG = F('#0c0c16', '#20202e', '#363648', '#585870', '#8a8aa4'); HEMD = F('#54506c', '#b0b0c8', '#e8e8f4', '#ffffff', '#ffffff'); LEDER_ = F('#24120c', '#5c3820', '#8c5c34', '#bc8c58', '#ecc898'); GOLD = F('#5c3408', '#b07818', '#e8b030', '#f8e070', '#fffcd0'); BALL_ = F('#2c140c', '#743c1c', '#b06030', '#dc985c', '#fcd8a8')
def hand(b, x, y, w, art, haut, r=2.3, sp=1):
    """w = Richtung der Finger in Grad (180 = nach links, 270 = nach oben). sp = -1 spiegelt den Daumen"""
    a = math.radians(w); q = lambda u, v: (x + math.cos(a) * u - math.sin(a) * v * sp, y + math.sin(a) * u + math.cos(a) * v * sp); g = 'h%d%d' % (x * 10, y * 10)
    if art == 'offen':
        for v, L, dv in ((-1.9, 4.6, -1.2), (-.6, 5.6, -.3), (.8, 5.2, .5), (2, 4, 1.2)): b.s([(*q(1, v), 1), (*q(L, v + dv), .75)], haut, hoch=.8, schatten=.5)
        b.k(x, y, r, haut, gr=g); b.s([(*q(0, 1.6), 1), (*q(1.4, 4), .8)], haut, hoch=.8, schatten=.5) if art != 'offen' else b.s([(*q(-.6, -2), 1.1), (*q(1.6, -4.4), .8)], haut, hoch=.8, schatten=.5)
    elif art == 'zeigt':
        b.s([(*q(1, -1), 1.1), (*q(6.4, -1.3), .85)], haut, hoch=.8, schatten=.5); b.k(x, y, r + .2, haut); [b.l([q(1.6, v), q(-.2, v + .2)], haut[1]) for v in (.6, 1.9)]; b.s([(*q(0, -1.8), 1), (*q(2, -2.8), .7)], haut, hoch=.8, schatten=.3)
    elif art == 'schale':   # Handfläche nach oben, Finger leicht gekrümmt
        b.f([q(-2.4, -2.2), q(-2.4, 2.2), q(1.5, 3), q(5.4, 1.2), q(7, -3), q(5.4, -3.8), q(3.6, -1.4)], haut, hoch=.9); b.s([(*q(-1, -1.4), 1.1), (*q(.8, -4.2), 1)], haut, hoch=.8, schatten=.4); b.l([q(2.6, .6), q(5, -.6)], haut[1])
    else: b.k(x, y, r + .3, haut, glanz=False); [b.l([q(2.2, v), q(.4, v)], haut[1]) for v in (-.9, .9)]
def football(b, x, y, w=-.5, r=6.4, mat=BALL_):
    c, s_ = math.cos(w), math.sin(w); q = lambda u, v: (x + (u * c - v * s_) * r, y + (u * s_ + v * c) * r); i = b.f([(*q(-1.12, 0), 'e'), q(-.7, -.46), q(0, -.62), q(.7, -.46), (*q(1.12, 0), 'e'), q(.7, .46), q(0, .62), q(-.7, .46)], mat, glanz=True)
    b.l([q(-.34, -.16), q(.34, -.16)], '#ffffff', i); [b.l([q(u, -.36), q(u, .04)], '#ffffff', i) for u in (-.26, 0, .26)]; [b.l([q(u, -.5), q(u, .5)], '#f8f4ec', i) for u in (-.74, .74)]; return i
def gesicht(b, x, y, iris='#603818', braue='#30201c', art='fest', mund='flach', haut=HELL):
    """x, y = Mitte des Gesichts, die Person schaut nach links. art: fest, freundlich, streng, schlau, zu, brille"""
    x, y = int(x), int(y); K = haut[0]
    B = {'fest': (["BBB..BBBB", "KK...KKK.", "IW...IIW.", "IW...IIW."], 7, 3), 'freundlich': ([".BB...BBB", "KK...KKKK", "IW...IIW.", "IW...IIW."], 7, 3), 'streng': (["BB.....BB", ".BBB.BBBB", ".IW..IIW."], 7, 2), 'schlau': ([".......BB", "BBB.BBBB.", "KK...KKKK", "IW...IIW."], 7, 3),
         'zu': (["BB....BBB", ".........", "KK...KKKK"], 7, 2), 'froh': (["BB....BBB", ".K....KK.", "K.K..K..K"], 7, 2), 'alt': (["BB...BBBB", ".........", "KK...KKK.", ".K....K.K"], 7, 3), 'brille': (["GGGGGGGGGG", "GCGGGGCGGG", "GGG..GGGG."], 7, 2), 'weit': (["BB...BBB.", "KKK..KKKK", "WIW..WIIW", "WIW..WIIW"], 7, 3)}[art]
    b.p(x - B[1], y - B[2], B[0], B=braue, K=SCHWARZ, I=iris, W='#ffffff', G='#14141c', C='#78a8d8')
    b.p(x - 5, y + 2, ["n"], n=haut[1])
    M = {'flach': ["KKK"], 'laechelt': ["K..K", ".KK."], 'grinst': ["K....K", ".WWWW.", ".KKKK."], 'lacht': ["KKKKKK", "KWWWWK", ".KRRK.", "..KK.."], 'schmal': [".KKK", "K..."], 'ruft': [".KKK.", "KRRRK", "KRRRK", ".KKK."], 'traurig': [".KK.", "K..K"]}[mund]; b.p(x - 6, y + 4, M, K=K, W='#ffffff', R='#a03038')
def schaedel(b, x, y, haut, gr=None, breit=1):
    """Kopfform um die Gesichtsmitte"""
    q = [(-6, -4), (-2.6, -7), (3.4, -7), (6.2, -3), (5.6, 2), (3, 5.6), (-1, 7.6), (-4.8, 6.6), (-6.2, 2)]; return b.f([(x + u * breit, y + v) for u, v in q], haut, schatten=2)
def schuh(b, x, y, mat, w=10, h=5): b.f([(x + w * .34, y - h), (x + w * .42, y), (x - w * .5, y + .2), (x - w * .58, y - h * .42), (x - w * .16, y - h * .9)], mat, glanz=True)
