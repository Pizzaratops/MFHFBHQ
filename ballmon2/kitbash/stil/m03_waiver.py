"""Die Waiver: Fritzi, Wim und Theo Rest. Dunkle Jacken, gelbe Zettel. Unter Theos Mantel steckt ein altes Trikot mit der Nummer 54"""
from menschen import *
from m02_unterwegs import beine, GELB, TUERK
KOHLE = F('#0c0c14', '#262632', '#40404e', '#68687e', '#acacc4'); KOHLE2 = F('#0c0c14', '#30303c', '#50505f', '#7c7c90', '#b8b8cc'); MANTEL = F('#181822', '#48485c', '#6c6c82', '#9c9cb4', '#dcdcec')
def zettel(b, x, y, w=8, h=8, k=.6):
    """gelber Zettel mit ein paar Zeilen, leicht schief"""
    i = b.e([(x, y + k), (x + w, y), (x + w + k, y + h), (x + k, y + h + k)], GELB, hoch=.3, schatten=.4, hell=.06); [b.l([(x + 1.8, y + 2.4 + n * 2), (x + w - (1.4 if n < 2 else 3.4), y + 2.1 + n * 2)], '#8c6c10', i) for n in range(3)]; return i
@figur('t_fritzi')
def fritzi(b):
    b.s([(38, 42, 3.3), (46, 49, 2.9), (50, 56, 2.6)], KOHLE); schuh(b, 52, 61.6, GELB, 12, 6.4); b.s([(32, 42, 3.3), (24, 49, 2.9), (21, 56, 2.6)], KOHLE, schatten=1.6, glanz=True); schuh(b, 20, 61.6, GELB, 12, 6.4)
    b.s([(43, 28, 2.9), (51, 34, 2.7), (45, 40, 2.4)], KOHLE2, glanz=True); hand(b, 43, 41, 170, 'faust', HELL, 2.2)
    T = b.f([(27.4, 25), (35, 23), (43, 25), (43.6, 33), (42, 43), (35, 44.4), (28, 43), (26.6, 33)], KOHLE2, glanz=True, schatten=1.4); b.l([(34, 26), (34, 43)], KOHLE2[0], T); b.f([(28, 24.6), (32, 23.6), (35, 28), (33.4, 30)], GELB, hoch=.3, schatten=.3); b.f([(42, 24.6), (38, 23.6), (35, 28), (36.6, 30)], GELB, hoch=.3, schatten=.3); zettel(b, 37, 33, 5, 5, .4)
    b.f([(26.6, 40.6), (43, 40.6), (43.4, 44.4), (26, 44.4)], GELB, hoch=.3, schatten=.3)
    b.s([(28.6, 27.4, 3), (19, 28, 2.8), (12, 25, 2.5)], KOHLE2, schatten=1.8, glanz=True); zettel(b, .6, 13, 9, 9, .8); hand(b, 9.6, 23.4, 215, 'faust', HELL, 2.3)
    b.kopf = True; b.s([(35.4, 25, 2.3), (35, 22, 2.1)], HELL); schaedel(b, 34.6, 17, HELL)
    b.f([(27.8, 15.6), (24, 11, 'e'), (29.4, 10), (27, 4.6, 'e'), (33.6, 7), (35.4, 1.4, 'e'), (39, 6), (45, 2.8, 'e'), (44, 9), (49.4, 10, 'e'), (45, 14), (47, 19.6, 'e'), (41.4, 18), (40, 13.6), (34, 11.4)], TUERK, glanz=True)
    b.f([(27.4, 12.6), (35, 10.4), (43.4, 11.8), (43.4, 14.4), (35, 13), (27.6, 15.4)], GELB, hoch=.4, schatten=.4); gesicht(b, 34.6, 17.6, '#1c8c84', '#0c5c58', 'schlau', 'lacht', HELL)
@figur('t_wim')
def wim(b):
    beine(b, KOHLE, LEDER_, 'stand', 13, 6, 1.34)
    T = b.f([(18.6, 21), (35, 16), (51.4, 21), (51, 33), (46.4, 43), (25, 43), (18.4, 33)], KOHLE2, glanz=True, schatten=1.6); b.l([(34, 19), (34, 42)], KOHLE2[0], T); [b.fl(T, p, GELB, eck=True) for p in ([(18, 27), (52, 27), (52, 30), (18, 30)],)]; zettel(b, 24, 33, 6, 6, .4)
    b.s([(48, 23, 5), (57, 30, 4.4), (55, 38, 3.8)], KOHLE2, glanz=True)
    K = b.e([(41, 35), (62.6, 35), (62.6, 51), (41, 51)], LEDER_, hoch=.4, glanz=True, schatten=1); b.l([(41, 45.4), (62.6, 45.4)], LEDER_[0], K); b.e([(44, 38), (59.6, 38), (59.6, 43.4), (44, 43.4)], F('#08080c', '#101018', '#181822', '#20202c', '#30303c'), hoch=0, schatten=0); b.p(47, 39, ["WW...WW", "WK...WK", "WW...WW"], W='#ffffff', K='#14141c'); hand(b, 51, 50.6, 90, 'faust', MITTEL, 2.9)
    b.s([(22, 23, 5), (11, 28, 4.3), (8.6, 17, 3.6)], KOHLE2, schatten=1.8, glanz=True); hand(b, 8.6, 12.4, 262, 'offen', MITTEL, 3)
    b.kopf = True; b.s([(35, 19, 4.2), (34.6, 15, 4)], MITTEL); schaedel(b, 34.4, 10.6, MITTEL, breit=1.14); b.f([(27.4, 12.6), (32, 14.4), (38, 12.6), (42.4, 7), (43.4, 14), (39.6, 19.4), (33.6, 21), (28.4, 18.2)], BRAUNH, glanz=True, schatten=.8)
    b.f([(26.4, 6.4), (27.6, -.6), (35, -4), (43, -1), (44.8, 6), (35.6, 4.6)], GELB, glanz=True, schatten=1.6); b.f([(25.6, 5.4), (35, 3), (45.4, 5), (45.4, 8.4), (35, 6.6), (26, 9)], GELB, hoch=.5, schatten=1); b.k(36, -4.6, 2.2, GELB, glanz=True, schatten=.8); gesicht(b, 34.4, 11.6, '#5c3c20', BRAUNH[1], 'freundlich', 'laechelt', MITTEL)
@figur('t_rest')
def rest(b):
    HOSE = F('#101018', '#2c2c3a', '#444456', '#6c6c82', '#a4a4bc'); FUTTER = F('#0c0c14', '#24242e', '#343440', '#48485a', '#6c6c80')
    b.f([(26, 30), (45, 30), (49, 52), (40, 54), (30, 54), (21, 52)], FUTTER, schatten=.6); b.s([(38, 38, 3.6), (40, 47, 3.2), (41, 56, 2.7)], HOSE); schuh(b, 42, 61.6, LEDER_, 12, 5.4); b.s([(32.6, 38, 3.6), (31, 47, 3.2), (30, 56, 2.7)], HOSE, schatten=1.4, glanz=True); schuh(b, 28.6, 61.6, LEDER_, 12, 5.4)
    T = b.f([(30, 19), (40, 19), (41, 30), (39.4, 41), (31, 41), (29, 30)], KOHLE, schatten=.8); b.p(32, 28, ["GGG.G.G", "G...G.G", "GG..GGG", "..G...G", "GG....G"], G=GELB[2])
    b.s([(43.4, 22, 3.2), (51, 30, 3), (48.6, 39, 2.7)], MANTEL, glanz=True); b.f([(38.8, 19), (45, 20), (46.4, 31), (51, 44), (54.6, 56.4, 'e'), (48.6, 55), (44.6, 57.4, 'e'), (42.4, 44), (41, 31)], MANTEL, glanz=True, schatten=1.2); b.f([(46, 37), (50.4, 36), (51, 39), (46.6, 40.4)], MANTEL, hoch=.4, schatten=.4)
    b.f([(31.2, 19), (26, 20), (24.4, 31), (20, 44), (16, 56, 'e'), (22, 55.4), (26.4, 58, 'e'), (29.4, 44), (30.6, 31)], MANTEL, glanz=True, schatten=1.2)
    b.f([(27.6, 19.4), (35, 17), (43, 19), (42.6, 23), (35, 24.8), (28, 23.4)], GELB, glanz=True, schatten=1); b.f([(38.6, 22), (43.4, 23), (45.4, 37), (40.6, 38.4)], GELB, hoch=.6, glanz=True, schatten=1); [b.l([(x, 34.6), (x + .4, 38)], '#8c6c10') for x in (42, 44)]
    b.s([(28, 22, 3.2), (18, 27, 2.9), (14.4, 18, 2.5)], MANTEL, schatten=1.8, glanz=True); zettel(b, 8, 1.6, 8.6, 9, .7); hand(b, 14, 14, 262, 'faust', BLASS, 2.3)
    b.kopf = True; b.s([(35.4, 19, 2.4), (35, 16, 2.2)], BLASS); schaedel(b, 34.6, 11.4, BLASS); b.f([(28.4, 14.4), (33, 16), (38, 14.2), (41, 9.6), (41.6, 14.4), (38.6, 18.4), (33.8, 20), (29.6, 18)], GRAUH, schatten=.8); b.f([(39.6, 5), (44.6, 6), (47, 11), (45.6, 17, 'e'), (43.6, 14.6), (42.4, 19, 'e'), (40.6, 13)], GRAUH, glanz=True)
    b.f([(26, 7.6, 'e'), (27.4, 1.6), (32, -1.6), (39.4, -2.4), (45, 1.4), (46, 7), (41, 6.4), (36, 4.4), (31, 4.2)], GRAUH, glanz=True, schatten=1); [b.l(q, GRAUH[1]) for q in ([(31, 1.6), (39, 1), (44, 4.4)], [(34, 3), (40, 3.4)])]; gesicht(b, 34.6, 12, '#5c7098', '#6c6c7c', 'schlau', 'schmal', BLASS)
if __name__ == '__main__': pass
