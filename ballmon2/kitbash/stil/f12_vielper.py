"""Vielper: eine Schlange, acht Regionen. Gleicher Körperbau, die Gegend bestimmt Kopf, Haut und Pose"""
from stift import *
from f07_fornax import funke, STA, STD
from f09_neonis import hautfluegel
def schlange(b, H1, BA, muster=None, kopf=None, schwanz=True, ruecken=None):
    if schwanz and not b.hinten: b.s([(46, 53, 4.6), (56, 49, 3.6), (59, 38, 2.6), (54, 30, 1.4)], H1, glanz=True)
    b.s([(54, 47, 4.6), (42, 43, 5), (26, 43, 5), (12, 48, 4.6)], H1, hoch=.9)
    if ruecken: ruecken(b)
    N = b.s([(34, 53, 7), (42, 45, 7.2), (42, 34, 6.6), (34, 25, 6.2)], H1, glanz=True); b.fl(N, [(27, 58), (33, 47), (35, 37), (29, 28), (33, 25), (39, 36), (39, 47), (34, 60)], BA)
    for x0, y0, x1, y1 in ((33, 32, 38, 32), (34, 37, 40, 37), (33, 42, 40, 43), (31, 47, 38, 49)): b.l([(x0, y0), ((x0 + x1) / 2, (y0 + y1) / 2 + 1), (x1, y1)], BA[1], N)
    C = b.s([(9, 49, 4.4), (15, 54, 5.4), (28, 56, 5.8), (42, 55, 5.8), (53, 49, 5)], H1, glanz=True, schatten=2)
    if muster: [b.fl(C, p, muster) for p in ([(15, 46), (21, 50), (24, 57), (16, 60), (12, 53)], [(29, 49), (37, 49), (39, 56), (33, 63), (27, 57)], [(45, 47), (52, 44), (56, 50), (50, 57), (45, 54)])]; b.fl(N, [(47, 24), (41, 28), (45, 34), (54, 34)], muster); b.fl(N, [(54, 38), (46, 39), (47, 46), (54, 48)], muster)
    return N, C
def vkopf(b, H1, BA, iris, art='boese', offen=False, maske=None, zahn=True):
    if offen: b.f([(8, 25), (20, 24), (30, 27), (24, 33), (12, 32)], MAUL, hoch=.2); b.s([(24, 30, 1.8), (14, 30, 1.4)], ZUNGE, hoch=.8); U = b.f([(33, 24), (31, 31), (23, 36), (11, 35), (9, 32), (17, 32), (26, 28)], H1); b.fl(U, [(31, 30), (20, 34), (7, 33), (12, 42), (30, 37)], BA)
    K = b.f([(3, 22), (7, 14), (17, 10), (29, 9), (38, 15), (38, 24), (31, 29), (22, 27), (12, 28.6), (5, 27)] if not offen else [(2, 20), (6, 13), (17, 9), (29, 8), (38, 15), (37, 24), (29, 28), (22, 25.6), (12, 24), (4, 25)], H1, glanz=True, schatten=2.2)
    if not offen: b.fl(K, [(0, 25), (12, 25), (24, 25.6), (30, 24), (28, 32), (4, 32)], BA); b.l([(5, 25), (14, 26), (22, 24.6), (28, 21)], H1[0], K)
    elif zahn: b.p(6, 24, ["WW", ".W", ".W"]); b.p(19, 25, ["WW", ".W", ".W"])
    if maske: b.fl(K, maske[0], maske[1])
    b.auge(24.6, 17.6, art, iris); b.auge(11.4, 17.6, art, iris, fern=True); b.p(5, 20, ["K"], K=H1[0]); return K
SAN = F('#3c2814', '#946838', '#cc9c60', '#f0cc94', '#fff4d8'); BE = F('#5c4830', '#c4ac80', '#ecdcb0', '#fffae0', '#ffffff')
@figur('vielp')
def vielp(b):
    if not b.hinten: b.s([(42, 55, 3.4), (51, 53, 2.8), (55, 45, 2), (52, 38, 1.1)], SAN, glanz=True)
    b.s([(44, 50, 3.6), (32, 47, 3.8), (20, 49, 3.6)], SAN, hoch=.9); N = b.s([(32, 54, 5), (37, 48, 5.2), (34, 40, 5), (28, 34, 4.8)], SAN, glanz=True); b.fl(N, [(26, 58), (31, 50), (30, 42), (27, 36), (32, 40), (35, 48), (32, 58)], BE); C = b.s([(16, 51, 3.4), (22, 55, 4.2), (32, 56.4, 4.6), (42, 55, 4.4), (47, 51, 3.6)], SAN, glanz=True, schatten=1.8); [b.fl(C, p, F('#28180c', '#64401c', '#94683c', '#c49c68', '#ecd4a8')) for p in ([(24, 50), (30, 50), (28, 62), (23, 60)], [(36, 50), (42, 49), (43, 60), (37, 62)])]
    b.kopf = True; K = b.f([(8, 31), (11, 23), (22, 18), (34, 22), (38, 31), (31, 38), (19, 39), (10, 37)], SAN, glanz=True, schatten=2); b.fl(K, [(5, 34), (16, 35), (28, 35), (24, 44), (8, 42)], BE); b.fl(K, [(22, 14), (26, 15), (25, 24), (21, 23)], F('#28180c', '#64401c', '#94683c', '#c49c68', '#ecd4a8')); b.auge(28, 28, 'rund', '#58b8d8'); b.auge(14.6, 28, 'rund', '#58b8d8', fern=True); b.p(12, 34, ["K.......K", ".KKKKKKK."], K=SAN[0]); b.p(9, 37, ["R.", ".R", "R."], R='#e05060') if b.ansicht != 'symbol' else None
@figur('staubv')
def staubv(b):
    H1 = F('#30200f', '#7c5428', '#b88448', '#e4b87c', '#fff0cc'); FE = F('#44301c', '#a07c50', '#dcc08c', '#fcecc4', '#ffffff')
    hautfluegel(b, (42, 34), (48, 11), [(59, 1), (63, 14), (60, 27), (51, 38)], H1, FE); schlange(b, H1, BE, F('#241408', '#583814', '#845c2c', '#b48c54', '#dcc090')); b.kopf = True; [b.f([(27 + i * 4, 12 + i * 3), (30 + i * 5, 2 + i * 5), (38 + i * 5, 0.8 + i * 6, 'e'), (37 + i * 3, 10 + i * 4), (33 + i * 3, 16 + i * 3)], FE, hoch=.6) for i in range(3)]; vkopf(b, H1, BE, '#f8c838', offen=True); b.kopf = False; [b.k(x, y, r, FE, schatten=0) for x, y, r in ((5, 40, 1.6), (9, 44, 1.2), (3, 45, 1.1))]
@figur('flutv')
def flutv(b):
    H1 = F('#0c1c4c', '#1c4cac', '#3880e8', '#80c4fc', '#e4f8ff'); BA = F('#3c5c7c', '#98c8e4', '#d4f4fc', '#ffffff', '#ffffff'); FL = F('#0c3c4c', '#1c9ca4', '#48d8d0', '#b0fce8', '#ffffff'); schlange(b, H1, BA, F('#0c1438', '#1c2c7c', '#2c48b0', '#5c80e0', '#b0ccfc'), ruecken=lambda b: b.f([(44, 46), (52, 38), (62, 32, 'e'), (58, 44), (52, 50)], FL, hoch=.5) and None)
    b.kopf = True; [b.f(p, FL, hoch=.5) for p in ([(24, 12), (28, 2), (40, 0.6, 'e'), (38, 9), (34, 14)], [(33, 16), (42, 10), (54, 12, 'e'), (46, 18), (52, 24, 'e'), (42, 25), (44, 32, 'e'), (34, 28)])]; vkopf(b, H1, BA, '#f8e048', offen=True)
@figur('stahlv')
def stahlv(b):
    PL = F('#0c0c1c', '#2c3044', '#50586c', '#848ca4', '#d0d8e8'); H1 = F('#1c1c44', '#4c4c8c', '#7c7cc4', '#b4b4f0', '#f0f0ff')
    def z(b): [b.e([(x - 4, y + 3), (u, v), (x + 4, y + 3)], STA, hoch=.3) for x, y, u, v in ((47, 26, 57, 18), (50, 36, 61, 31), (47, 46, 58, 43))]
    N, C = schlange(b, H1, STA, PL, ruecken=z); [b.p(x, y, ["WK", "KK"], W=STA[4], K=PL[0]) for x, y in ((18, 53), (33, 55), (49, 50))]; b.kopf = True; b.e([(26, 11), (36, 1), (44, 3), (38, 16)], STA, hoch=.4); b.e([(14, 11), (19, 2), (24, 10)], STA, hoch=.4); vkopf(b, H1, STA, '#ff6048', 'schmal', offen=True, maske=([(16, 4), (34, 4), (42, 18), (36, 26), (30, 18), (18, 14)], PL))
@figur('frostv')
def frostv(b):
    H1 = F('#141c54', '#3c50a8', '#6c8ce0', '#b0d0fc', '#f4fcff'); EIS_ = F('#1c4c7c', '#58acd8', '#a8e4f8', '#ecfeff', '#ffffff')
    def z(b): b.kristall((47, 28), (56, 15), 3, EIS_, F('#143c64', '#3c84b0', '#70c0dc', '#b8ecf8', '#ffffff')); b.kristall((50, 40), (62, 31), 2.8, EIS_, F('#143c64', '#3c84b0', '#70c0dc', '#b8ecf8', '#ffffff'))
    schlange(b, H1, EIS_, EIS_, ruecken=z); b.kopf = True; [b.kristall((x, 12), (u, v), 2.8, EIS_, F('#143c64', '#3c84b0', '#70c0dc', '#b8ecf8', '#ffffff')) for x, u, v in ((19, 15, 1), (34, 43, 2), (27, 29, 0.4))]; vkopf(b, H1, EIS_, '#70f0ff', offen=False, maske=([(12, 6), (34, 6), (36, 14), (28, 12), (24, 15), (18, 11)], EIS_)); b.p(8, 28, ["W", "W"]); b.p(20, 28, ["W", "W"])
@figur('voltv')
def voltv(b):
    H1 = F('#241c5c', '#4c48b4', '#7c80f0', '#b8c0fc', '#ffffff'); BZ = F('#6a4408', '#d09018', '#f8d030', '#fff080', '#ffffff')
    def z(b): [b.e([(x - 3, y + 4), (x + 3, y - 1), (x + 1, y - 2), (u, v), (x + 7, y - 3), (x + 5, y + 1), (x + 4, y + 5)], BZ, hoch=0, hell=.1) for x, y, u, v in ((45, 27, 58, 14), (48, 38, 62, 27))]
    N, C = schlange(b, H1, BZ, None, ruecken=z); [b.l(p, '#f8d030', C) for p in ([(12, 52), (17, 56), (20, 52), (25, 58)], [(30, 54), (34, 59), (38, 54), (43, 58)], [(47, 52), (50, 55), (53, 50)])]; b.kopf = True; b.e([(17, 11), (15, 1), (21, 6), (26, 0.4), (29, 7), (38, 2), (36, 10), (45, 11), (38, 19)], BZ, hoch=.3, hell=.05); vkopf(b, H1, BZ, '#ffe838', offen=True); b.kopf = False
    if not b.hinten: funke(b, [(1, 32), (5, 36), (3, 38), (8, 42)], .9)
@figur('glutv')
def glutv(b):
    S1 = F('#5c1c08', '#d04c14', '#f88828', '#fccc58', '#fffcc0'); H1 = F('#140c14', '#38242f', '#60404c', '#987480', '#e4c4c8')
    def z(b): b.flamme([(44, 28), (52, 24), (51, 17, 'e'), (57, 23), (62, 21, 'e'), (60, 30), (63.4, 35, 'e'), (57, 38), (61, 45, 'e'), (52, 46), (46, 44)], [(46, 30), (52, 29), (54, 24, 'e'), (56, 31), (59, 36, 'e'), (53, 38), (55, 43, 'e'), (49, 42)])
    N, C = schlange(b, H1, FL2, S1, schwanz=False, ruecken=z); b.kopf = True; b.flamme([(17, 12), (15, 4), (20, 6), (23, 0.4, 'e'), (27, 5), (34, 0.6, 'e'), (35, 6), (44, 4, 'e'), (41, 12), (49, 16, 'e'), (41, 21), (32, 20)], [(21, 11), (21, 8), (24, 5, 'e'), (28, 9), (33, 5, 'e'), (34, 10), (40, 8, 'e'), (37, 14), (43, 16, 'e'), (37, 18)]); vkopf(b, H1, FL2, '#ffe040', offen=True, maske=([(20, 5), (34, 5), (42, 18), (37, 26), (31, 17)], S1))
@figur('gruenv')
def gruenv(b):
    H1 = F('#1c3c10', '#4c8c24', '#84c83c', '#ccf070', '#fcffc8'); LB = F('#0c2c18', '#1c6430', '#349848', '#78d068', '#d4fca8'); BL = F('#5c1c3c', '#c04c7c', '#f884a8', '#fcc8d4', '#ffffff')
    def z(b): [b.f(p, LB, hoch=.45) for p in ([(44, 30), (50, 21), (62, 17, 'e'), (59, 28), (50, 34)], [(47, 42), (55, 34), (63.4, 35, 'e'), (59, 43), (51, 47)])]; b.l([(47, 30), (58, 21)], LB[1]); b.l([(50, 43), (60, 37)], LB[1])
    schlange(b, H1, BE, LB, ruecken=z); b.kopf = True; [b.f(p, LB, hoch=.45) for p in ([(27, 11), (31, 2), (42, 1, 'e'), (41, 10), (34, 16)], [(33, 16), (43, 12), (52, 17, 'e'), (44, 22), (35, 22)])]; vkopf(b, H1, BE, '#f87098', 'schmal'); [b.k(20 + math.cos(a) * 3.4, 6.4 + math.sin(a) * 3.2, 2.5, BL, schatten=0) for a in np.linspace(.3, 6.58, 6)[:-1]]; b.k(20, 6.4, 2, GELBS, schatten=0, hell=.1)
