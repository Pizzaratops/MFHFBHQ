"""Ball-Mon 2.0: Trainer auf der Karte und im Kampf zeigen dieselbe Person. Basis Tuxemon, CC BY-SA 4.0.
Es wird immer aus den Original-Vorlagen umgefärbt, Farbe für Farbe, damit keine Restpixel stehen bleiben.
Aufruf: python3 figuren.py ZIEL.png   → alle Figuren auf einem Blatt, links Karte, rechts Kampf. Ins Spiel kommen sie mit einsetzen.py"""
from PIL import Image
import os, pathlib, sys
T = pathlib.Path(os.environ.get('TUXEMON', '/tmp/tux')) / 'mods/tuxemon'   # Checkout von github.com/Tuxemon/Tuxemon
def h(c): c = c.lstrip('#'); return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
def kampf(n): return Image.open(T / f'gfx/sprites/player/{n}.png').convert('RGBA')
def karte(n): return Image.open(T / f'sprites/{n}.png').convert('RGBA')
def um(im, tab, wo=None, tol=7):
    """Farben tauschen: tab = {'alt': 'neu'} mit Hexwerten. wo(x, y) begrenzt den Bereich. Fast gleiche Farben zählen mit,
    die Vorlagen enthalten viele Doppelfarben, die sonst als bunte Restpixel stehen bleiben."""
    t = [(h(a)[:3], h(b) if b else (0, 0, 0, 0)) for a, b in tab.items()]; im = im.copy(); p = im.load(); C = {}
    def neu(q):
        if q not in C:
            d, z = min((max(abs(a[i] - q[i]) for i in range(3)), z) for a, z in t); C[q] = z if d <= tol else None
        return C[q]
    for y in range(im.height):
        for x in range(im.width):
            if p[x, y][3] and (wo is None or wo(x, y)):
                n = neu(p[x, y][:3])
                if n is not None: p[x, y] = n
    return im
def setz(im, pts, c):
    p = im.load(); c = h(c) if c else (0, 0, 0, 0)
    for x, y in pts: p[x, y] = c
def zeile(im, y, x0, muster, farben):
    """Eine Pixelzeile malen. Punkt = Pixel bleibt, wie es ist, Unterstrich = löschen."""
    p = im.load()
    for i, q in enumerate(muster):
        if q == '_': p[x0 + i, y] = (0, 0, 0, 0)
        elif q != '.': p[x0 + i, y] = h(farben[q])
def bild(im, x0, y0, zeilen, farben):
    for j, z in enumerate(zeilen): zeile(im, y0 + j, x0, z, farben)
def rechts(im): return im.crop((64, 0, 128, 64))
FERTIG = {}
def ab(k, kampfbild, kartenbild): FERTIG[k] = (kampfbild, kartenbild)

# ---------------------------------------------------------------- Kade. Hände nach zwei anderen Tuxemon-Figuren: Griff um den Ball vom Coach, zeigende Hand vom Bergmann
F = dict(k='#14141c', s='#ffd1b5', d='#d99d72', m='#8a3f3f', b='#8a4a20', c='#c07838', B='#5a2a10', w='#ffffff', l='#6fb7e8', L='#2a3a55', g='#f2a83a', G='#c07a1c', n='#3f3a68', N='#2b2749', u='#221e3a', r='#741d0d', R='#c72a00')
def kade_kampf():
    """Rivale: rote Zacken, Sonnenbrille, Collegejacke mit K, zeigt auf dich, Football unterm Arm"""
    im = rechts(kampf('scientist_fiery')); p = im.load()
    # Werkzeugtasche und Zopf an der Hüfte, Reagenzglas samt erhobenem Arm und der alte linke Arm fallen weg
    setz(im, [(x, y) for y in range(27, 43) for x in range(20, 27) if p[x, y][3] and '%02x%02x%02x' % p[x, y][:3] in ('741d0d', 'c72a00', '614022', 'e58d3e', 'a9672c', 'c46817', 'd99d72', 'd0bf5f', 'fd893b', 'b47359') or (x, y) == (23, 34)], None)
    setz(im, [(x, y) for y in range(27, 43) for x in range(20, 26) if not (y > 38 and x > 22)], None)
    setz(im, [(x, y) for y in range(10, 29) for x in range(41, 60)] + [(x, y) for y in range(20, 29) for x in (39, 40)] + [(x, y) for y in range(20, 33) for x in range(8, 25)] + [(x, y) for y in range(26, 33) for x in (25,)], None)
    # Jacke: dunkler Rumpf, goldene Knopfleiste und Bündchen
    rumpf = lambda x, y: 28 <= x <= 38 and 20 <= y <= 37 or 26 <= x <= 27 and 30 <= y <= 37
    im = um(im, {'ffffff': F['n'], 'e3e3e3': F['N'], 'f3f3f3': F['n'], '707070': F['g'], 'a9672c': F['n'], 'a9832f': F['n']}, rumpf); im = um(im, {'707070': '#4a4a5c'}); p = im.load()
    for y in (36, 37):
        for x in range(26, 39):
            if p[x, y][3] and '#%02x%02x%02x' % p[x, y][:3] in (F['n'], F['N'], F['g']): p[x, y] = h(F['g'] if y == 36 else F['G'])
    bild(im, 29, 23, ['w..w', 'w.w.', 'ww..', 'w.w.', 'w..w'], F)
    # Gesicht: Sonnenbrille, glattes Kinn, schiefes Grinsen
    bild(im, 31, 12, ['kkkkkkkkk', 'kklLkklLk', 'skkkskkkd', '.ssssssd.', 'rdsssdsdk', 'kdsssmmsk', '.kdddddk.'], F)
    # Haare: aus dem einen Horn werden drei Zacken
    bild(im, 28, 0, ['.rr....r.......', '.rRr..rRr....rr', '.rRRrrROr..rrRr', '.rRRRROOrrrRORr', 'rRRROOOOOOOOOr_'], dict(F, O='#fd893b'))
    setz(im, [(28, 20), (29, 20)], F['n']); setz(im, [(37, 19)], F['k'])
    A = dict(F, v='#ffffff', o='#d3d9e8', q='#4a4a5c', S='#ffe6d6')
    # Linke Hand zeigt auf dich
    bild(im, 8, 20, ['.................qqq', '...............qqvvv', '..............qvvvvv', '............qqvvvvvv', '...........qvvvvvvvk', '..........qvvvvvokkq', '.........qvvvvokk...', '........kggvvok.....', '......kkssgGok......', '..kkkksssssGk.......', '.kssssssmssk........', '..kkkkdsmsdk........', '......kdssk.........', '.......kkk..........'], A)
    # Football unterm Arm, vier Finger liegen darüber (Handhaltung nach dem Tuxemon-Coach)
    bild(im, 36, 20, ['...kkk..........', '...vvvkk........', '...vvvvok.......', '...qvvvook......', '...qvvvvok......', '...qkvvvook.....', '...k.kvvvok.....', '...k.kvvvok.....', '...kkkvvvok.....', '...kkkvvookk....', '..kwbkgggGkbkk..', '.kbwckssSdkcbwk.', 'kbbwsssdsdkcbwbk', 'kbbwsdsdskcbbwbk', '.kbwkskSdkbbBwk.', '..kkBkBkkBBBkk..', '....kkkkkkkk....'], A)
    return im
# Karte: zwölf Bilder (drei Schritte, vier Richtungen), hier nur die Zeilen, die sich ändern
KADE = {(1, 0): {20: '..#qkkkkkkkkq#..', 21: '.#RrqklsslkqrR#.', 24: '.qsWWnnggnnWWdq.', 25: '.qss#nnggnn#ssq.', 26: '..q#NnnggnnN#q..', 27: '...#JJggggJJ#...'},
        (0, 0): {21: '.q#qkkkkkkkkq#..', 22: 'qsWrqklsslkqrR#.', 25: '...##nnggnnWWw..', 26: '...##nnggnnsdq..', 27: '...#JNnggnNssq..', 28: '...#jJggggJqq...'},
        (2, 0): {21: '..#qkkkkkkkkq#q.', 22: '.#R#dklsslkd#ddq', 25: '..wWWnnggnn##...', 26: '..qssnnggnn##...', 27: '..qssNnggnNJ#...', 28: '...qqJggggJj#...'},
        (1, 1): {20: '.rRkkkkkORROO#..', 21: '..qklkSsRsdRO#..', 23: '....qssddd##....', 24: '.....##gg###....', 25: '....#nWWWn#.....', 26: '....#nWWWn##....', 27: '....#nqWWqn#....', 28: '.....gqSsqg#....'},
        (0, 1): {21: '.rRkkkkkORROO#..', 22: '..qklkSsRsdRO#..', 24: '....qssddd##....', 25: '.....##gg###....', 26: '....#qWWWn#.....', 27: '....qSWWn#j#....', 28: '...#qSswggjJ#...'},
        (2, 1): {21: '.rRkkkkkORROO#..', 22: '..qklkSsRsdRO#..', 24: '....qssddd##....', 25: '.....##gg###....', 26: '....#nWWWn#.....', 27: '....#nWWWn##....', 28: '...#jgqWWqg#....'},
        (1, 2): {20: '..#OORROkkkkkR#.', 21: '..#ORdsRsSklkq..', 23: '....##dddssq....', 24: '....###gg##.....', 25: '.....#nWWWn#....', 26: '....##nWWWn#....', 27: '....#nqWWqn#....', 28: '....#gqSsqg.....'},
        (0, 2): {21: '..#OORROkkkkkR#.', 22: '..#ORdsRsSklkq..', 24: '....##dddssq....', 25: '....###gg##.....', 26: '.....#nWWWn#....', 27: '....##nWWWn#....', 28: '....#gqWWqgj#...'},
        (2, 2): {21: '..#OORROkkkkkR#.', 22: '..#ORdsRsSklkq..', 24: '....##dddssq....', 25: '....###gg##.....', 26: '.....#nWWWq#....', 27: '....#j#nWWsq....', 28: '...#JjggwSsq#...'},
        (1, 3): {22: '....##RRRR##....', 23: '..rWW#gggg#WWr..', 24: '.qSW#nnnnnn#Wsq.', 25: '.qSW#nnggnn#Wsq.', 26: '..##nnnggnnn##..', 27: '...#gggggggg#...'},
        (0, 3): {23: '...r##RRRR##Wsq.', 24: '..rwW#gggg#WJq..', 25: '..qWW#nnnn#Wq...', 26: '.qSSq#nggnn##...', 27: '.qSS#nnggnn##...', 28: '..###ggggggg#...'},
        (2, 3): {23: '.qSW##RRRR##r...', 24: '..qJW#gggg#Wwr..', 25: '...qW#nnnn#WWq..', 26: '...##nnggn#qSsq.', 27: '...##nnggnn#Ssq.', 28: '...#ggggggg###..'}}
KF = {'O': 'ff4a00', '#': '000000', 'r': '741d0d', 'W': 'f7f7f7', 'R': 'c72a00', 'q': '703838', 'o': 'fd893b', 's': 'f6b68a', 'j': '6c6db7', 'd': 'da8a68', 'w': 'b8b8b8', 'b': 'a9672c', 'S': 'ffd1ad', 'J': '535476', 'y': 'd0bf5f',
      'n': '4a4478', 'N': '2f2b52', 'g': 'f2a83a', 'k': '14141c', 'l': '6fb7e8'}
def kade_karte():
    im = karte('scientist_fiery'); p = im.load()
    for (c, r), Z_ in KADE.items():
        for y, t in Z_.items():
            assert len(t) == 16, (c, r, y, len(t))
            for x, q in enumerate(t): p[c * 16 + x, r * 32 + y] = h(KF[q]) if q != '.' else (0, 0, 0, 0)
    return im
ab('kade', kade_kampf(), kade_karte())

# ---------------------------------------------------------------- Du selbst: Rücken im Kampf, blaues Trikot, orange Kappe
HAUT_DUNKEL = {'ffd1ad': 'b07a54', 'f6b68a': '936849', 'da8a68': '74523c', '703838': '3c2622'}
def ich():
    im = kampf('adventurer'); schnalle = lambda x, y: 13 < x < 20 and 49 < y < 58
    im = um(im, {'e7785f': '4f7ad0', 'c35136': '3458a8', '721905': '1e3470'})
    # Kappe und Armband orange samt passendem Schatten, die Schnalle am Rucksack bleibt silbern
    return um(im, {'ede8e8': 'f2a048', 'd7d6df': 'f2a048', 'e76062': 'e07a24', 'aba6a6': 'cf7a26'}, lambda x, y: not schnalle(x, y))
def ich_karte(): return um(karte('adventurer'), {'7098e0': 'f09a40', '6080c8': 'd07a28', '6048c8': '4a3a8c', 'f88060': '4f7ad0', 'd09038': 'd09038', '785828': '785828'})
ab('me', ich(), None)

# ---------------------------------------------------------------- Champions
def sora_karte():
    im = karte('heroine_brown')
    for r in range(4):
        for c in range(3):
            dy = 0 if c == 1 else 1; X, Y = c * 16, r * 32
            im = um(im, {'b36648': '2a9af4', 'a45c42': '1a78d0', '552f22': '1f3f78', '4a2918': '1f3f78', '33576b': '1f3f78', '6fb7cf': '80c8ff', '0049d6': '2a9af4'}, lambda x, y: X <= x < X + 16 and Y + 8 <= y <= Y + 14 + dy)
    im = um(im, {'33576b': '552f22', '0049d6': 'a45c42'}, lambda x, y: y % 32 < 20)
    im = um(im, {'009eb5': '2a8af0', '6fb7cf': '80b4e8', '33576b': '1f4f98', '484858': 'c85a1a', '314921': '1a5ab0', '6baa6b': 'e0782a'})
    return im
ab('sora', kampf('heroine'), sora_karte())
MARLO = {'2f303c': 'f0e6cc', '444457': 'ffffff', '524c37': 'cbb890', '992e00': '24406a', 'd19262': 'd19262', '9e6f4a': 'b8904a', '775331': '8b612d'}
ab('marlo', rechts(kampf('riverboatcaptain')), um(karte('riverboatcaptain'), MARLO))
ab('bruno', rechts(kampf('firefighter')), karte('firefighter'))
ab('hilde', rechts(kampf('picnicker')), karte('picnicker'))
ab('mags', um(rechts(kampf('granny')), {'973e35': '5a5fd8', '672a23': '3a3da6', '7f322c': '4548b8', '352d29': '2b2a4a', '421c1b': '1f2060', 'ffd9a0': 'ffd9a0', 'e4cda0': 'eef2ff', 'cc9157': 'cc9157', '726655': '6a6c9a', '4d463d': '484a74', '341312': '1c1a3c', 'c5a87d': 'b8c4e4', 'cc9157': 'c49a78'}), karte('granny_blue'))
VJ = {'dedcdb': 'e83fa8', 'f3f2f1': 'ff86cf', '94908f': 'a01f7a', '444241': '4a1040'}
def vince_kampf():
    im = um(rechts(kampf('professor')), VJ, lambda x, y: y > 15 and not (x < 20 and 27 < y < 36))
    # erhobene Hand mit drei klar getrennten Fingern und Daumen, in der Vorlage ist sie nur ein heller Block
    bild(im, 43, 16, ['...k....', '.kkhkk..', 'khmhmhk.', 'khmhmhk.', 'kimimikk', 'kimimikik'[:8], 'iiiiiiik', 'iiiiiik.', 'iiiiik..'], {'k': '#26161a', 'h': '#ffe4c8', 'i': '#f3c6ad', 'm': '#a5674a'}); setz(im, [(50, 21)], '#f3c6ad'); setz(im, [(51, 21), (50, 22)], '#26161a')
    return im
ab('vince', vince_kampf(), um(karte('professor'), {'f7f7f7': 'f050b0', 'f6f6f6': 'f050b0', 'c0c0d1': 'b02a88', 'dbdbdb': 'ffb0e0', '4c4eb3': '3a3448', '444687': '2a2436', '4f52d2': '3a3448', '4143b5': '2a2436', '383838': '8a1a68', '4f4f4f': '8a1a68', '82828a': 'b02a88'}))
def zahra_kampf():
    im = rechts(kampf('desert_female'))
    im = um(im, {'776155': '3a2844', 'a68568': '63486e', '9a8f6f': '3a2844'}, lambda x, y: y < 16 or 36 <= x <= 41 and y < 21)
    im = um(im, {'f7cfab': 'f08a2a', 'f3e6cd': 'ffbe58', 'fbf2db': 'ffd888', 'dccdba': 'f08a2a', 'a68568': 'b8561a', '9a8f6f': 'b8561a', '776155': '7a3a14'}, lambda x, y: 30 <= y < 57 and x >= 24 - max(0, y - 38) // 1 and not (x < 22 and y < 40))
    im = um(im, {'dccdba': '34344a', 'fbf2db': '56567a', '9a8f6f': '20202e', 'f58f6b': 'f2c83a', 'f3e6cd': '56567a'}, lambda x, y: 22 <= y < 30 and 28 <= x <= 37)
    im = um(im, {'776155': '34344a', 'a68568': '56567a'}, lambda x, y: (x < 27 and 26 < y < 41) or (x > 36 and 19 < y < 30))
    return um(im, {'290e09': '1c1018'})
ab('zahra', zahra_kampf(), um(karte('christie_brown'), {'bb6d3e': '4a3456', '704226': '241830', 'da874c': '6e5478', '9a98b7': 'f08a2a', '76729d': 'b8561a', '454360': '7a3a14', 'd33695': 'f2c83a', '525014': '241830'}))
ab('doc', rechts(kampf('magician')), karte('magician_grey'))
ab('thorne', rechts(kampf('ceo_alt1')), um(karte('ceo'), {**HAUT_DUNKEL, 'a4a4f1': '707078', '7171c9': '504a50', '36365f': '2c2830', '37375f': '2c2830', '7d93db': 'f0f0f8', '5252a2': '504a50', 'aaa2c8': 'e0e0ea', 'e8e8f6': 'ffffff', '373f50': '101018', '6f4f32': '504a50', 'c46817': '707078', 'e58d3e': '707078', 'a9672c': '504a50'}))

# ---------------------------------------------------------------- Routen-Trainer und Nebenfiguren mit Kampfbild
ab('mia', rechts(kampf('tennisplayer')), um(karte('tennisplayer_fiery'), {'c72a00': 'f0a060', '741d0d': 'c05a20', 'ff4a00': 'ffe0a8', 'd89870': 'd89870', 'e87840': 'a884c8', 'a84038': '6e5090', '787040': 'c8485a', '705645': '8a2f40'}))
ab('udo', rechts(kampf('miner')), karte('miner')); ab('kumpel', rechts(kampf('miner_blue')), karte('miner_blue')); ab('ole', rechts(kampf('miner_red')), karte('miner_red'))
ab('hank', rechts(kampf('miner_alt1_red')), um(karte('miner_red'), HAUT_DUNKEL)); ab('aufseher', rechts(kampf('overseer')), karte('overseer'))
ab('moench', rechts(kampf('monk')), karte('monk')); ab('rita', rechts(kampf('soldier')), karte('soldier')); ab('lou', rechts(kampf('goth')), karte('goth'))
def jana():
    """Schwimmerin: blaue Badekappe, Schwimmbrille auf der Stirn, türkises Schwimmshirt"""
    a = rechts(kampf('enbyasian')); kappe = lambda x, y: y < 10 and (x < 35 or y < 7)
    a = um(a, {'8a8a8a': '7cc8ff', '747474': '38a0f4', '666666': '1f84e0', '444444': '0d4f9a', '303030': '0d4f9a'}, kappe)
    a = um(a, {'c9c9c9': 'f4f8fc', 'a4a4a4': '4accc4', '8a8a8a': '4accc4', '747474': '2a9ea2', '666666': '2a9ea2', '444444': '17505e', '303030': '17505e'}, lambda x, y: y >= 18)
    bild(a, 27, 7, ['kkkkkkkk', 'ktTkktTk', '.kk..kk.'], {'k': '#14141c', 't': '#d8fbff', 'T': '#6fd8f0'})
    o = karte('enbyasian'); o = um(o, {'9a98b7': '38a0f4', '76729d': '0d4f9a'}, lambda x, y: y % 32 < 17)
    return a, um(o, {'9a98b7': '4accc4', '76729d': '2a9ea2', '494761': '17505e'})
ab('jana', *jana()); ab('nina', rechts(kampf('fashionista_rose')), karte('fashionista_red'))
ab('liv', rechts(kampf('fisher')), karte('fisher')); ab('mats', rechts(kampf('aviator')), karte('warrior'))
ab('guard', um(rechts(kampf('xerogrunt')), {'ffffff': 'e65ad8'}), karte('xerogrunt_violet'))
ab('rocco', rechts(kampf('strongarm')), um(um(karte('boss'), {'ffffff': '30303e', 'dadada': '22222c', 'e3e3e3': '30303e', 'fefefe': '30303e', 'e3dcdb': '30303e'}), {'000000': 'b42d42', '181818': '7a1a2c', '121616': '7a1a2c', '141414': '7a1a2c', '292929': '7a1a2c'}, lambda x, y: y % 32 >= 27 and 3 <= x % 16 <= 12))
BEAU = {'24364a': 'f2ead6', '1a2839': 'd8ccb0', '131d2c': 'b8a888', '141e31': 'b8a888', '2e4259': 'ffffff', '090e17': '5a4630', '272826': '8a765a'}
ab('beau', um(rechts(kampf('riverboatcaptain')), BEAU, lambda x, y: y > 15), um(karte('riverboatcaptain'), {'2f303c': 'f6efdc', '444457': 'ffffff', '524c37': 'd8ccb0', '992e00': 'e8dcc0', '68422b': '68422b'}))
ab('karim', um(rechts(kampf('desert_male')), {'f7cfab': '4a6cc8', 'fbf2db': '8fb0f0', 'f3e6cd': '8fb0f0', 'a68568': '2c438c', '9a8f6f': '2c438c'}, lambda x, y: 31 <= y < 58 and not (x < 23 and y < 41) and not (x > 34 and y < 35)), um(karte('beachcomber'), {'c33a3a': 'f6b68a', '762727': 'da8a68', 'd36c6c': 'ffd1ad', '823847': '703838', 'd47171': 'ffd1ad', 'c14444': 'f6b68a', '272727': '4a6cc8', '4f4f4f': '2c438c'}))
STROH = {'d8b050': 'd8a868', 'f8d840': 'f4d49a', '685860': '7a5230', 'f6d5a4': 'f6d5a4'}
def pit_karte():
    im = um(karte('fisher'), {'f8d840': 'f1bb7d', 'd8b050': 'd0935e', 'e8a840': 'd0935e', 'c09840': 'b87a48', 'ce6c00': 'b87a48', 'c07840': 'b87a48', '736636': '446374'}, lambda x, y: 22 <= y % 32 < 27)
    im = um(im, {'f8d840': '5d8ba1', 'd8b050': '446374', 'e8a840': '5d8ba1', 'c09840': '446374', 'ce6c00': '446374', 'c07840': '446374', '736636': '332219', '404040': 'b87a48'}, lambda x, y: y % 32 >= 27)
    return um(im, STROH)
ab('pit', rechts(kampf('beachcomber')), pit_karte())
def bauer_karte():
    im = um(karte('fisher'), {'f8d840': '5a7ad0', 'd8b050': '3e58a8', 'e8a840': '5a7ad0', 'c09840': '2c4080', 'ce6c00': '2c4080', 'c07840': 'c8503c', '736636': '2c4080'}, lambda x, y: y % 32 >= 22)
    return um(im, STROH)
ab('bauer', None, bauer_karte())
# ---------------------------------------------------------------- nur auf der Karte
ab('opa', None, karte('maniac')); ab('oma', None, karte('granny')); ab('fan', None, karte('barmaid')); ab('ines', None, karte('nurse_lapi')); ab('sloane', None, um(karte('christie_black'), {'9a98b7': '4a4a5e', '76729d': '34344a', '454360': '20202e', 'd33695': 'e65ad8'}))
ab('junge', None, karte('tennisplayer')); ab('kind', None, karte('catgirl')); ab('frau', None, karte('florist')); ab('agent', None, karte('ceo')); ab('wache', None, karte('postboy')); ab('player', None, ich_karte()); ab('freie', None, karte('rogue_green'))
def varga_karte():
    """Der alte Coach: blaue Kappe, graue Schläfen, Schnauzer, grüne Trainingsjacke, Trillerpfeife"""
    im = um(karte('postboy'), {'904040': '3a56b0', '502020': '22306e', '504848': '22306e', 'ffffff': '4f9468', 'd2d2d2': '3a6e4e', 'e8a840': 'c4c6d0', '583828': '8a8c98', 'd86830': '3a6e4e', '504f20': '34343c', '6048c8': '50505c', '404058': '3a3a44', '8080a8': '3a6e4e'}); p = im.load()
    for c in range(3):
        y = 22 if c == 1 else 23
        for x in range(6, 10): p[c * 16 + x, y] = h('d8dae4')
        for x, q in ((7, 'f2c83a'), (8, 'f2c83a')): p[c * 16 + x, y + 3] = h(q)
        for r, xs in ((1, (4, 5)), (2, (10, 11))):
            for x in xs: p[c * 16 + x, r * 32 + (22 if c == 1 else 23)] = h('d8dae4')
    return im
ab('varga', None, varga_karte())

# ---------------------------------------------------------------- Aurum (v35): Aurelian und die Direktoren der Konsortien
def aurelian_kampf():
    """Der Commissarius: der alte Herr aus dem Geschäftspaar, allein, im purpurnen Anzug mit goldener Krawatte"""
    q = rechts(kampf('business_pair')); im = Image.new('RGBA', (64, 64), (0, 0, 0, 0)); im.paste(q.crop((0, 0, 34, 64)), (10, 0))
    return um(im, {'504848': '4a2a6a', '707070': '6a3e94', '606060': '5a3480', '282828': '2a1440', '482050': 'f2c83a'})
def aurelian_karte(): return um(karte('ceo'), {'a4a4f1': '8a5ab8', '7171c9': '6a3e94', '36365f': '3a1e58', '37375f': '3a1e58', '7d93db': 'f2c83a'})
ab('aurelian', aurelian_kampf(), aurelian_karte())
ab('ferrum', um(rechts(kampf('enforcer_boss')), {'468a80': 'c8602a', '2f8188': 'a84818', '95d4e3': 'f0b070', '5298c1': 'd07838'}), karte('knight'))
ab('aquila', um(rechts(kampf('spyder_boss')), {'88c898': '00c7a9', '386050': '0d746b'}), karte('spyderboss_lapi'))
if __name__ == '__main__':
    from PIL import ImageDraw, ImageFont
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); n = len(FERTIG); c = 10; zz = 3; W = Image.new('RGB', (c * 190, ((n + c - 1) // c) * 214), '#7cc47c'); d = ImageDraw.Draw(W)
    for i, (k, (a, o)) in enumerate(FERTIG.items()):
        a = a or Image.new('RGBA', (64, 64), (0, 0, 0, 1))
        if a.width == 128: a = rechts(a)
        x, y = (i % c) * 190, (i // c) * 214; b = a.getbbox(); g = a.crop((b[0], 0, b[2], 64)).resize(((b[2] - b[0]) * zz, 192), Image.NEAREST); W.paste(g, (x + 58, y + 2), g)
        if o: g = o.crop((16, 0, 32, 32)).resize((48, 96), Image.NEAREST); W.paste(g, (x + 4, y + 96), g)
        d.text((x + 6, y + 197), k, fill='#000', font=f)
    W.save(sys.argv[1]); print(W.size, n)
