"""Kartenfiguren: 16 x 32 je Bild, drei Schritte (Spalten) mal vier Richtungen (unten, links, rechts, oben). Alles aus Pixelmustern, die sich wie Anziehsachen
übereinanderlegen: Körper, Haare, Kleidung, Hut. Buchstaben sind Farben: s Haut, h Haare, t Oberteil, p Hose, f Schuhe, a/c/r Hut, x/z Akzente.
Großbuchstabe = heller, d j u q g b = dunkler. Farben wie im Kampfbild (m*.py)."""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from stift import R, F, H
from PIL import Image
K = '#14121e'
VORN, SEITE, HINTEN = 'v', 's', 'h'
KOPF = {'v': (10, """
.....KKKKKK.....
...KKhHHhhhKK...
..KhHHHHhhhhjK..
..KhHHhhhhhhjK..
.KhhHhhhhhhhhjK.
.KhhshhhshhshjK.
.KhhssssssssjjK.
.KjsKKssssKKsjK.
..KsEKssssKEsK..
..KSsssssssssK..
...KdsssssddK...
"""), 's': (10, """
.....KKKKKK.....
...KKhHHhhhKK...
..KhHHHhhhhhjK..
..KhHHhhhhhhjK..
..KhhhhhhhhhjjK.
..KhshhshhhhhjK.
..KssssshhhhhjK.
..KsKKssdhhhjjK.
..KsEKssddhhjK..
.KSsssssdshjK...
..KdssssddKK....
"""), 'h': (10, """
.....KKKKKK.....
...KKhHHhhhKK...
..KhHHHHhhhhjK..
..KhHHhhhhhhjK..
.KhhHhhhhhhhhjK.
.KhhhhhhhhhhhjK.
.KhhhhhhhhhhjjK.
.KhhhhhhhhhhjjK.
..KhhhhhhhhjjK..
..KjhhhhhhhjjK..
...KjjjjjjjjK...
""")}
RUMPF = {'v': (21, """
..KKKKddddKKKK..
.KtTTttttttuuK..
.KtTKttttttKuuK.
.KtTKttttttKuuK.
.KssKttttttKsdK.
..KKKuuuuuuKKK..
"""), 's': (21, """
....KKddKKK.....
....KtTttuuK....
....KtTTtuuK....
....KtTTKuuK....
....KttTKuuK....
....KKssKuK.....
"""), 'h': (21, """
..KKKKjjjjKKKK..
.KtTTttttttuuK..
.KtTKttttttKuuK.
.KtTKttttttKuuK.
.KssKttttttKsdK.
..KKKuuuuuuKKK..
""")}
BEINE = {('v', 1): (27, """
...KpPpppppqK...
...KpppKKppqK...
...KppqKKpqqK...
...KfFgKKfFgK...
...KKKK..KKKK...
"""), ('v', 0): (27, """
...KpPpppppqK...
...KpppKKppqK...
...KppqKKfFgK...
...KfFgK.KKKK...
...KKKK.........
"""), ('s', 1): (27, """
....KpPppqK.....
....KppppqK.....
....KpppqqK.....
...KfFffgK......
...KKKKKKK......
"""), ('s', 0): (27, """
....KpPppqK.....
...KpppKpqqK....
..KpppK.KqqqK...
..KfFgK..KfgK...
..KKKK....KKK...
""")}
def dreh(z): return [r[::-1] for r in z]
def leg(g, y, muster, sp=False):
    z = [r for r in (muster.split('\n') if isinstance(muster, str) else muster) if r.strip()]; z = [r.ljust(16, '.') for r in z]; z = dreh(z) if sp else z
    for j, r in enumerate(z):
        for i, c in enumerate(r[:16]):
            if c != '.' and 0 <= y + j < 32: g[y + j][i] = ' ' if c == '_' else c
# ---- Haare und Hüte, je Ansicht (Zeile, Muster) ----
HUT = {
 'kappe': {'v': (8, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabK..
.KaaaaaaaaaaabK.
.KccCCccccccccK.
..KKKKKKKKKKKK..
"""), 's': (8, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabK..
.KKaaaaaaaaabbK.
KcCCcccaaaabbbK.
.KKKKKKKKKKKKK..
"""), 'h': (8, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabK..
.KaaaaaaaaaaabK.
.KaaaaaaaaaabbK.
..KKbbbbbbbbKK..
""")},
 'helm': {'v': (7, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAKKKKaabK..
..KaAKyYyyKabK..
.KaaaKyyyyKaabK.
.KaaaaKKKKaaabK.
KaAaaaaaaaaaabbK
.KKKKKKKKKKKKKK.
"""), 's': (7, """
.....KKKKKK.....
...KKaAAaaaKK...
.KKaAAAaaaaabK..
KyYKaAaaaaaabK..
KyyKaaaaaaaabbK.
.KKaaaaaaaaabbK.
KaAaaaaaaaaaabK.
.KKKKKKKKKKKKK..
"""), 'h': (7, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabK..
.KaaaaaaaaaaabK.
.KaaaaaaaaaabbK.
KaAaaaaaaaaaabbK
.KKKKKKKKKKKKKK.
""")},
 'stroh': {k: (6, """
.....KKKKKK.....
....KaAAaaaK....
...KaAAaaaabK...
...KrRrrrrrrK...
.KKKaaaaaaaaKKK.
KaAAAaaaaaaaaabK
KKabaaaaaaaabbKK
..KKKKKKKKKKKK..
""") for k in 'vsh'},
 'kapitaen': {'v': (7, """
....KKKKKKKK....
..KKwWWwwwwvKK..
.KwWWwwwwwwwwvK.
.KvwwwwyYwwwvvK.
..KnnnnyynnnnK..
..KnNNnnnnnnnK..
...KKKKKKKKKK...
"""), 's': (7, """
....KKKKKKKK....
..KKwWWwwwwvKK..
.KwWWwwwwwwwwvK.
.KvyYwwwwwwwvvK.
..KyynnnnnnnnK..
.KnNnnnnKKKKK...
..KKKKKK........
"""), 'h': (7, """
....KKKKKKKK....
..KKwWWwwwwvKK..
.KwWWwwwwwwwwvK.
.KvwwwwwwwwwvvK.
..KnnnnnnnnnnK..
..KnnnnnnnnnnK..
...KKKKKKKKKK...
""")},
 'zylinder': {k: (1, """
....KKKKKKKK....
....KaAAaabK....
....KaAAaabK....
....KaAAaabK....
....KaAAaabK....
....KaAAaabK....
....KrRrrrrK....
....KrRrrrrK....
.KKKaaaaaaaaKKK.
.KaAAaaaaaaaabK.
..KKKKKKKKKKKK..
""") for k in 'vsh'},
 'beanie': {k: (6, """
......KKKK......
......KwWK......
....KKKKKKKK....
...KaAAaaaabK...
..KaAAaaaaaabK..
..KaAaaaaaaabK..
.KwWwwWwwwWwvvK.
.KvwwvwwvwwvvvK.
..KKKKKKKKKKKK..
""") for k in 'vsh'},
 'haube': {'v': (6, """
....KKKKKKKK....
...KwWWrrwwvK...
...KwWrRRrwvK...
...KwwWrrwvvK...
..KKKKKKKKKKKK..
"""), 's': (6, """
....KKKKKKK.....
...KwWWwwwvK....
...KrrWwwwvK....
...KwwwwwvvK....
..KKKKKKKKKKK...
"""), 'h': (6, """
....KKKKKKKK....
...KwWWwwwwvK...
...KwWwwwwwvK...
...KwwwwwwvvK...
..KKKKKKKKKKKK..
""")},
 'regenhut': {k: (7, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabK..
.KKaaaaaaaaabKK.
KaAAaaaaaaaaaabK
KbaaabbbbbbaaabK
.KKKKK....KKKKK.
""") for k in 'vsh'}}
HAAR = {
 'stachel': {'v': (4, """
.........K......
..K..K..KhK..K..
..KKKhKKKhhKKhK.
...KhHhhHhhhhK..
..KhHHhhHHhhhjK.
.KhHHhhHHhhhhjKK
KhhHhhhHhhhhhhjK
.KhHhhhhhhhhhjK.
.KhhhhKhhhKhhjK.
.KhKhKsKhKsKhjK.
.KKhKssssssKhKK.
"""), 's': (4, """
.........K......
.....KK.KhK..KK.
...K.KhKKhhKKhK.
..KhKhHhhHhhhK..
..KhHHhhHHhhhjKK
.KhHHhhHHhhhhhjK
..KHhhhHhhhhhjK.
..KhHhhhhhhhhhjK
..KhKhhhhhhhhjK.
..KKsKhKhhhhhjK.
..KssssKhhhhjjK.
"""), 'h': (4, """
.........K......
..K..K..KhK..K..
..KKKhKKKhhKKhK.
...KhHhhHhhhhK..
..KhHHhhHHhhhjK.
.KhHHhhHHhhhhjKK
KhhHhhhHhhhhhhjK
.KhHhhhhhhhhhjK.
.KhhhhhhhhhhhjK.
.KhhhhhhhhhhhjK.
""")},
 'lang': {'v': (15, """
.KhhhssshhsshjK.
.KhhssssssssjhK.
.KhjKKssssKKjhK.
.KhjEKssssKEjhK.
.KhjSssssssshjK.
.KhjKdssssdKhjK.
.KhjKKddddKKhjK.
.KhjttttttttjjK.
.KhKtttttttKjjK.
"""), 's': (15, """
..KhshhshhhhhjK.
..KssssshhhhhjK.
..KsKKssdhhhhjK.
..KsEKssdhhhhjK.
.KSsssssdhhhhjK.
..KdssssdKhhhjK.
...KKKddKKhhjjK.
....KtTttKhhjjK.
....KtTTtKhhjK..
....KtTTKuKKK...
"""), 'h': (15, """
.KhhhhhhhhhhhjK.
.KhhhhhhhhhhhjK.
.KhhhhhhhhhhhjK.
.KhhhhhhhhhhjjK.
.KhhhhhhhhhhjjK.
.KhhhhhhhhhhjjK.
.KhhhhhhhhhhjjK.
.KjhhhhhhhhjjjK.
.KtjhhhhhhjjjKK.
.KtKKjjjjjKKuuK.
""")},
 'glatze': {'v': (10, """
.....KKKKKK.....
...KKsSSsssKK...
..KsSSSSssssdK..
..KsSSssssssdK..
.KssSssssssssdK.
.KssssssssssddK.
.KssssssssssddK.
.KdsKKssssKKsdK.
..KsEKssssKEsK..
"""), 's': (10, """
.....KKKKKK.....
...KKsSSsssKK...
..KsSSSsssssdK..
..KsSSssssssdK..
..KssssssssssdK.
..KsssssssssddK.
..KsssssssssddK.
..KsKKssdssdddK.
..KsEKssddsddK..
.KSsssssdsddK...
"""), 'h': (10, """
.....KKKKKK.....
...KKsSSsssKK...
..KsSSSSssssdK..
..KsSSssssssdK..
.KssSssssssssdK.
.KssssssssssddK.
.KssssssssssddK.
.KsssssssssdddK.
..KsssssssdddK..
..KdsssssdddjK..
...KddddddddK...
""")},
 'dutt': {k: (6, """
......KKKK......
.....KhHhjK.....
.....KhhjjK.....
......KKKK......
""") for k in 'vsh'},
 'zoepfe': {'v': (14, """
KKK..........KKK
KhHK........KhjK
KhhK........KhjK
KhjK........KjjK
.KK..........KK.
"""), 's': (14, """
............KKK.
...........KhHjK
...........KhhjK
...........KhjjK
............KKK.
"""), 'h': (14, """
KKK..........KKK
KhHK........KhjK
KhhK........KhjK
KhjK........KjjK
.KK..........KK.
""")}}
EXTRA = {
 'bart': {'v': (18, """
..KhhssssssjjK..
..KhhhhhhhhjjK..
...KhHhhhhjjK...
....KKhhhjKK....
......KKKK......
"""), 's': (18, """
..KsEKsshhhhjK..
.KShhhhhhhhjK...
..KhHhhhhjKK....
...KhhhjKK......
....KKKK........
"""), 'h': None},
 'brille': {'v': (17, """
.KjKKKKssKKKKjK.
..KsKKKssKKKsK..
"""), 's': (17, """
..KKKKKKKhhhjjK.
..KsKKssddhhjK..
"""), 'h': None},
 'kapuze': {'v': (9, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
.KaAAaaaaaaaabK.
.KaAaaaaaaaaabK.
.KrRrrrrrrrrrrK.
.KaKKssssssKKbK.
.KaKssssssssKbK.
.KaKKKssssKKKbK.
.KaKaaaaaaaaKbK.
..KaaaaaaaabbK..
...KKaaaabKKK...
"""), 's': (9, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAaaaaaaabbK.
..KaaaaaaaaabbK.
..KrRrrrrrrrrrK.
..KsssKaaaaabbK.
..KsKKsKaaaabbK.
..KKKsKaaaabbK..
..KaaaaaaaabK...
...KaaaaabKK....
"""), 'h': (9, """
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
.KaAAaaaaaaaabK.
.KaAaaaaaaaaabK.
.KrRrrrrrrrrrrK.
.KaaaaaaaaaaabK.
.KaaaaaaaaaabbK.
.KaaaaaaaaaabbK.
..KaaaaaaaabbK..
..KbaaaaaabbbK..
...KKbbbbbKKK...
""")},
 'ritter': {'v': (5, """
.......KK.......
......KrRK......
.....KrRrrK.....
.....KrrrrK.....
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAKaaaabK..
.KaAAaaKaaaaabK.
.KaAaaaKaaaaabK.
.KaKKKKKKKKKKbK.
.KaKEEKKKKEEKbK.
.KaaKKKKKKKKbbK.
..KaKaKaKaKabK..
..KaKaKaKaKabK..
...KaaaaaabbK...
....KKKKKKKK....
"""), 's': (5, """
........KKK.....
......KKrRrK....
.....KrRrrrK....
.....KrrrrK.....
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAaaaaabK..
..KaAAaaaaaabbK.
..KaAaaaaaaabbK.
..KKKKKKKaaabbK.
..KKEEKKKaaabbK.
..KKKKKKaaaabbK.
..KaKaKaaaabbK..
..KaKaKaaaabK...
...KaaaaabbK....
....KKKKKKK.....
"""), 'h': (5, """
.......KK.......
......KrRK......
.....KrRrrK.....
.....KrrrrK.....
.....KKKKKK.....
...KKaAAaaaKK...
..KaAAAKaaaabK..
.KaAAaaKaaaaabK.
.KaAaaaKaaaaabK.
.KaaaaaKaaaaabK.
.KaaaaaKaaaabbK.
.KaaaaaKaaaabbK.
..KaaaaKaaabbK..
..KaaaaKaaabbK..
...KbaaaabbbK...
....KKKKKKKK....
""")},
 'kopfhoerer': {'v': (9, """
....KKKKKKKK....
...KnNnnnnnnK...
..KnK......KnK..
................
................
................
KKK..........KKK
KxXK........KxzK
KxxK........KxzK
.KK..........KK.
"""), 's': (9, """
.....KKKKKK.....
....KnNnnnnK....
.......KnK......
.......KnK......
.......KnK......
......KKKKK.....
.....KxXxxzK....
.....KxxxxzK....
......KKKKK.....
"""), 'h': (9, """
....KKKKKKKK....
...KnNnnnnnnK...
..KnK......KnK..
................
................
................
KKK..........KKK
KxXK........KxzK
KxxK........KxzK
.KK..........KK.
""")},
 'stirnband': {'v': (13, ".KrRrrrrrrrrrrK."), 's': (13, "..KrRrrrrrrrrrK."), 'h': (13, ".KrRrrrrrrrrrrK.")},
 'blume': {'v': (11, ".........rRr....\n.........RyR....\n.........rRr...."), 's': (11, "......rRr.......\n......RyR.......\n......rRr......."), 'h': None},
 # Kleidung
 'jacke': {'v': (22, "......Kxx.......\n......xXx.......\n......xxx.......\n......xxx......."), 's': (22, "....Kx..........\n....Kx..........\n....Kx..........\n....Kx.........."), 'h': None},
 'krawatte': {'v': (22, "......wrw.......\n......wrw.......\n.......r........\n.......r........"), 's': (22, "....Kr..........\n....Kr.........."), 'h': None},
 'aermel': {'v': (22, ".KxXX......zzK..\n.KxXK......KzzK.\n.KxXK......KzzK."), 's': (23, "....KtxXtuuK....\n....KtxXKuuK....\n....KtxxKuuK...."), 'h': (22, ".KxXX......zzK..\n.KxXK......KzzK.\n.KxXK......KzzK.")},
 'arme': {'v': (22, ".KsSs......ddK..\n.KsSK......KddK.\n.KsSK......KddK."), 's': (23, "....KtsSsuuK....\n....KtsSKuuK....\n....KtssKuuK...."), 'h': (22, ".KsSs......ddK..\n.KsSK......KddK.\n.KsSK......KddK.")},
 'guertel': {'v': (26, "....KxxyyxxzK..."), 's': (26, "....Kyxsszz....."), 'h': (26, "....KxxxxxxzK...")},
 'rock': {'v': (26, "...KpPpppppqK...\n..KpPPpppppqqK..\n..KpPppppppqqK..\n.KpPpppppppqqqK.\n.KKKfFKKKKfgKKK.\n...KKKK..KKKK..."), 's': (26, "....KpPpppK.....\n...KpPppppqK....\n...KpPpppqqK....\n..KpPppppqqqK...\n..KKKfFfgKKKK...\n....KKKKK......."), 'h': (26, "...KpPpppppqK...\n..KpPPpppppqqK..\n..KpPppppppqqK..\n.KpPpppppppqqqK.\n.KKKfFKKKKfgKKK.\n...KKKK..KKKK...")},
 'schuerze': {'v': (22, "......wW........\n......wWw.......\n......www.......\n......www.......\n.....KwwwwK.....\n.....wWwwww.....\n.....wWwwwv.....\n.....wwwwwv....."), 's': (22, "....Kw..........\n....Kw..........\n....Kw..........\n....Kw..........\n....Kww.........\n...KwWw.........\n...KwWw.........\n..KwWww........."), 'h': None},
 'mantel': {'v': (22, ".KmMm......nnK..\n.KmMK......KnnK.\n.KmMK......KnnK.\n.KmsK......KsnK.\n.KmMmK....KnnnK.\n.KmMnK....KnnnK.\n.KmMnK....KnnnK.\n.KKKKK....KKKKK."), 's': (22, "....KmMmmnnK....\n....KmMMmnnK....\n....KmMMKnnnK...\n....KmmMKnnnK...\n....KKssKnnnK...\n....K...KnnnnK..\n........KnnnnK..\n.........KKKKK.."), 'h': (22, ".KmMMmmmmmmnnK..\n.KmMMmmmmmmnnnK.\n.KmMmmmmmmmnnnK.\n.KmMmmmmmmmnnnK.\n.KmMmmmmmmmnnnK.\n.KmMmmmmmmmnnnK.\n.KmmmmmmmmnnnnK.\n.KKKKKKKKKKKKKK.")},
 'rucksack': {'v': (22, "...xx......xz...\n....x......z....\n....x......z...."), 's': (21, "..........KKK...\n.........KxXzK..\n.........KxxzzK.\n.........KxxzzK.\n.........KxzzzK.\n..........KKKK.."), 'h': (21, "....KKKKKKKK....\n...KxXXxxxxzK...\n...KxXxxxxzzK...\n...KxKKKKKKzK...\n...KxxxxxxzzK...\n....KzzzzzzK....")},
 'stab': {'v': None, 's': None, 'h': None}}
def farben(d):
    P = {'K': K, 'E': d.get('auge', '#3c2a20'), 'W': '#ffffff', 'y': '#e8b030', 'Y': '#fce888', 'w': '#e4e6f0', 'v': '#a8aec8', 'n': '#2a2a3a', 'N': '#585870'}
    for schl, (b, hell, dunkel) in dict(haut=('s', 'S', 'd'), haar=('h', 'H', 'j'), oben=('t', 'T', 'u'), hose=('p', 'P', 'q'), schuh=('f', 'F', 'g'), hut=('a', 'A', 'b'), schirm=('c', 'C', 'c'), band=('r', 'R', 'r'), akzent=('x', 'X', 'z'), mantel=('m', 'M', 'n')).items():
        c = d.get(schl)
        if c: q = R(c, .95); P[b] = q[2]; P[hell] = q[3]; P[dunkel] = q[1] if dunkel != b else q[2]
    return P
def bild(d, sicht, schritt, sp=False):
    g = [[' '] * 16 for _ in range(32)]; dy = d.get('klein', 0); L = d.get('haare', 'kurz'); hut = d.get('kopf'); X = d.get('extra', ()); v = 0 if schritt == 1 else 1
    def z(q, off=0):
        if q: leg(g, q[0] + off, q[1])
    rock = 'rock' in X
    leg(g, *BEINE[('s' if sicht == 's' else 'v', 1 if schritt == 1 else 0)], sp=sicht != 's' and schritt == 2)
    z(RUMPF[sicht], dy)
    for e in ('schuerze', 'jacke', 'krawatte', 'aermel', 'arme', 'guertel'):
        if e in X and e != 'schuerze': z(EXTRA[e][sicht], dy)
    if rock: z(EXTRA['rock'][sicht])
    if 'schuerze' in X: z(EXTRA['schuerze'][sicht], dy)
    if 'mantel' in X: z(EXTRA['mantel'][sicht], dy)
    if 'rucksack' in X and sicht != 's': z(EXTRA['rucksack'][sicht], dy)
    b = dy + (0 if schritt == 1 else 1)   # beim Gehen wippt der Kopf
    if 'rucksack' in X and sicht == 's': z(EXTRA['rucksack']['s'], dy)
    z(KOPF[sicht], b)
    if L in ('lang', 'glatze'): z(HAAR[L][sicht], b)
    if L == 'stachel': z(HAAR[L][sicht], b)
    if L == 'dutt': z(HAAR['dutt'][sicht], b)
    if L == 'zoepfe': z(HAAR['zoepfe'][sicht], b)
    for e in ('bart', 'brille', 'stirnband', 'blume', 'kapuze', 'ritter'):
        if e in X: z(EXTRA[e][sicht], b)
    if hut: z(HUT[hut][sicht], b)
    if 'kopfhoerer' in X: z(EXTRA['kopfhoerer'][sicht], b)
    if d.get('stab'):   # senkrecht in der rechten Hand
        x = {'v': 14, 's': 2, 'h': 1}[sicht]
        for y in range(d.get('staby', 12) + dy, 32): g[y][x] = 'y' if d['stab'] == 'gold' else 'j' if False else 'o'
        for y in range(d.get('staby', 12) + dy, 32): pass
    if sicht == 's' and sp: g = [r[::-1] for r in g]
    P = farben(d); P['o'] = '#8c5c34'; im = Image.new('RGBA', (16, 32), (0, 0, 0, 0))
    for y in range(32):
        for x in range(16):
            c = g[y][x]
            if c != ' ': im.putpixel((x, y), (H(P[c]) if isinstance(P[c], str) else P[c]) + (255,))
    return im
def blatt(name):
    d = LEUTE[name]; A = Image.new('RGBA', (48, 128), (0, 0, 0, 0))
    for r, (s, sp) in enumerate((('v', False), ('s', False), ('s', True), ('h', False))):
        for c in range(3): A.paste(bild(d, s, c, sp), (c * 16, r * 32))
    return A
HE, MI, DU, BL_ = '#f0b488', '#d49060', '#94593a', '#f4d0bc'
LEUTE = dict(
    kade=dict(haut=HE, haar='#ec6c20', haare='stachel', oben='#3c4878', hose='#4c7cc8', schuh='#cc3438', akzent='#e8e8f4', extra=('aermel', 'brille')),
    sora=dict(haut=BL_, haar='#cc6c34', haare='lang', kopf='beanie', hut='#3c8ce8', oben='#3c8ce8', hose='#e87c38', schuh='#8c5c34', akzent='#8c5c34', auge='#3080d0', extra=('guertel',)),
    marlo=dict(haut=MI, haar='#d09438', kopf='kapitaen', oben='#30487c', hose='#363648', schuh='#8c5c34', akzent='#8c5c34', extra=('bart', 'guertel')),
    bruno=dict(haut=DU, haar='#30303e', kopf='helm', hut='#cc3438', oben='#94883c', hose='#94883c', schuh='#8c5c34', akzent='#f8e040', extra=('bart', 'jacke')),
    hilde=dict(haut=HE, haar='#8c5430', haare='lang', kopf='stroh', hut='#f0cc70', band='#cc3438', oben='#3c8ce8', hose='#3c8ce8', schuh='#8c5c34', extra=('rock', 'schuerze')),
    mags=dict(haut=BL_, haar='#dcdce8', haare='dutt', oben='#4c5ccc', hose='#6c7498', schuh='#8c5c34', akzent='#e8e8f4', extra=('rock', 'jacke')),
    vince=dict(haut=HE, haar='#f0c850', oben='#f048ac', hose='#363648', schuh='#e8e8f4', akzent='#363648', auge='#3080c8', extra=('jacke',)),
    zahra=dict(haut=MI, haar='#443860', haare='lang', oben='#363648', hose='#f08c20', schuh='#d49060', band='#e8b030', akzent='#e8b030', extra=('stirnband', 'arme', 'guertel')),
    doc=dict(haut=HE, haar='#a0a0b0', haare='stachel', oben='#c43c3c', hose='#484c60', schuh='#8c5c34', mantel='#484c60', extra=('bart', 'mantel')),
    thorne=dict(haut=DU, haar='#30303e', oben='#363648', hose='#363648', schuh='#30303e', band='#e8b030', mantel='#dcd2dc', auge='#b040e8', extra=('krawatte', 'mantel')),
    mia=dict(haut=HE, haar='#f88c68', haare='stachel', oben='#9c64bc', hose='#cc3438', schuh='#8c68d4', band='#e8e8f4', extra=('stirnband', 'arme'), klein=2),
    udo=dict(haut=HE, haar='#8c5430', kopf='helm', hut='#f8e040', oben='#5c8cd8', hose='#5c8cd8', schuh='#363648', akzent='#8c5c34', extra=('bart', 'guertel')),
    kumpel=dict(haut=HE, haar='#8c5430', kopf='helm', hut='#3c8ce8', oben='#5c8cd8', hose='#5c8cd8', schuh='#363648', akzent='#8c5c34', extra=('guertel',)),
    ole=dict(haut=HE, haar='#f0c850', kopf='helm', hut='#cc3438', oben='#5c8cd8', hose='#5c8cd8', schuh='#363648', akzent='#8c5c34', extra=('bart', 'guertel')),
    hank=dict(haut=DU, haar='#30303e', kopf='helm', hut='#cc3438', oben='#5c8cd8', hose='#5c8cd8', schuh='#363648', akzent='#8c5c34', extra=('bart', 'guertel')),
    aufseher=dict(haut=HE, haar='#30303e', kopf='helm', hut='#f8e040', oben='#f08c30', hose='#f08c30', schuh='#363648', akzent='#8c5c34', extra=('guertel',)),
    moench=dict(haut=MI, haar=MI, haare='glatze', oben='#d0d0c4', hose='#9c8048', schuh='#d49060', akzent='#c47c40', extra=('jacke',)),
    rita=dict(haut=MI, haar='#30303e', kopf='kappe', hut='#889078', schirm='#646c58', oben='#889078', hose='#646c58', schuh='#363648', akzent='#8c5c34', extra=('guertel',)),
    lou=dict(haut=BL_, haar='#b8b8f4', haare='lang', oben='#8c68d4', hose='#363648', schuh='#b8b8f4', akzent='#e8e8f4', auge='#6c48c0', extra=('aermel',)),
    jana=dict(haut=HE, haar='#30303e', haare='zoepfe', kopf='kappe', hut='#3c8ce8', schirm='#3c8ce8', oben='#3cc8b4', hose='#3c8ce8', schuh='#cc3438', akzent='#f08c30', auge='#2c70c0', extra=('arme', 'guertel')),
    nina=dict(haut=BL_, haar='#f470a8', haare='lang', oben='#c4c4d8', hose='#c4c4d8', schuh='#f470a8', akzent='#38dcec', auge='#28b0c8', extra=('jacke', 'kopfhoerer')),
    liv=dict(haut=BL_, haar='#ec6c20', haare='zoepfe', kopf='regenhut', hut='#f8d43c', oben='#f8d43c', hose='#f8d43c', schuh='#8c5c34', akzent='#c89818', extra=('jacke', 'rock')),
    odette=dict(haut=HE, haar='#ec6c20', haare='zoepfe', kopf='regenhut', hut='#6cc868', oben='#6cc868', hose='#6cc868', schuh='#8c5c34', akzent='#3c8c40', auge='#4c8838', extra=('jacke', 'rock')),
    mats=dict(haut=HE, haar='#808a9c', oben='#808a9c', hose='#808a9c', schuh='#8c5c34', hut='#808a9c', band='#4c9cd0', akzent='#4c9cd0', mantel='#6c6ca0', extra=('mantel', 'kapuze')),
    guard=dict(haut=MI, haar='#383848', oben='#383848', hose='#383848', schuh='#30303e', hut='#383848', band='#f470a8', akzent='#f470a8', auge='#d04888', extra=('kapuze', 'arme', 'guertel')),
    rocco=dict(haut=HE, haar='#30303e', oben='#383848', hose='#c03c50', schuh='#363648', akzent='#363648', extra=('bart', 'brille', 'arme', 'guertel')),
    beau=dict(haut=MI, haar='#a0783c', kopf='kapitaen', oben='#e4dcc0', hose='#e4dcc0', schuh='#8c5c34', akzent='#e8b030', extra=('bart', 'jacke')),
    karim=dict(haut=MI, haar='#886034', oben='#986434', hose='#4c74e0', schuh='#986434', akzent='#cc3438', auge='#3c8848', extra=('arme', 'guertel')),
    pit=dict(haut=MI, haar='#8c5430', kopf='stroh', hut='#f0cc70', band='#cc3438', oben=MI, hose='#5c98b0', schuh='#d49060', akzent='#8c5c34', extra=('bart', 'guertel')),
    aurelian=dict(haut=BL_, haar='#dcdce8', haare='glatze', oben='#6034a0', hose='#6034a0', schuh='#30303e', akzent='#e8b030', auge='#7038b0', extra=('jacke', 'rock', 'bart')),
    ferrum=dict(haut='#94a0c0', haar='#94a0c0', oben='#94a0c0', hose='#94a0c0', schuh='#58648c', hut='#94a0c0', band='#e07c38', mantel='#e07c38', akzent='#e07c38', auge='#ff5038', extra=('ritter', 'mantel')),
    aquila=dict(haut=BL_, haar='#30d8c0', haare='lang', kopf='zylinder', hut='#8c8cd0', band='#30d8c0', oben='#8c8cd0', hose='#8c8cd0', schuh='#6464a8', akzent='#e8b030', auge='#18a898', extra=('krawatte',)),
    bauer=dict(haut=HE, haar='#b47c3c', kopf='stroh', hut='#e8c468', band='#4c7cc8', oben='#4c74c8', hose='#4c74c8', schuh='#8c5c34', akzent='#e8dcc0', extra=('aermel',)),
    opa=dict(haut=BL_, haar='#e4e6f0', haare='glatze', oben='#5c98d8', hose='#6c7498', schuh='#8c5c34', akzent='#e8e8f4', extra=('bart', 'jacke')),
    oma=dict(haut=BL_, haar='#e4e6f0', haare='dutt', oben='#d8648c', hose='#a43c6c', schuh='#8c5c34', akzent='#fcd0dc', extra=('rock', 'jacke')),
    fan=dict(haut=HE, haar='#6c3c30', haare='lang', oben='#e03c30', hose='#4c4c68', schuh='#e8e8f4', band='#f8d040', akzent='#ffffff', extra=('stirnband', 'jacke')),
    ines=dict(haut=BL_, haar='#58e0d8', haare='lang', kopf='haube', band='#e04858', oben='#f0f4fa', hose='#5878c8', schuh='#e8e8f4', akzent='#58c8c0', auge='#2890a0', extra=('jacke',)),
    sloane=dict(haut=BL_, haar='#282838', haare='lang', oben='#383848', hose='#383848', schuh='#f050a8', band='#f050a8', extra=('krawatte',)),
    junge=dict(haut=HE, haar='#d8b468', oben='#e87c38', hose='#6c5438', schuh='#cc3438', klein=3),
    kind=dict(haut=HE, haar='#c85034', haare='zoepfe', oben='#8c74d8', hose='#8c74d8', schuh='#e8e8f4', extra=('rock',), klein=3),
    frau=dict(haut=HE, haar='#f4d850', haare='lang', oben='#68c048', hose='#68c048', schuh='#e8e8f4', band='#f06858', auge='#3c8848', extra=('rock', 'blume')),
    agent=dict(haut=HE, haar=HE, haare='glatze', oben='#7878b8', hose='#7878b8', schuh='#30303e', band='#30303e', extra=('krawatte', 'brille')),
    wache=dict(haut=HE, haar='#4c3428', kopf='kappe', hut='#a83848', schirm='#702030', oben='#e4e6f0', hose='#4c3c78', schuh='#30303e', band='#a83848', extra=('krawatte',)),
    player=dict(haut=HE, haar='#e0b468', kopf='kappe', hut='#f8a040', schirm='#3c70a0', oben='#4070d0', hose='#48485c', schuh='#cc3438', akzent='#a87848', auge='#3060a8', extra=('arme', 'rucksack')),
    freie=dict(haut=HE, haar='#6c4c34', haare='kurz', oben='#7c2c34', hose='#484c60', schuh='#8c5c34', hut='#4c7c50', band='#2c5434', extra=('kapuze',)),
    varga=dict(haut=HE, haar='#9898a8', kopf='kappe', hut='#3c64c0', schirm='#2c4890', oben='#4c9068', hose='#c8b890', schuh='#8c5c34', akzent='#e8e8f4', extra=('bart', 'jacke')))
if __name__ == '__main__':
    from PIL import ImageDraw
    z = 4; N = list(LEUTE); im = Image.new('RGB', (12 * (48 * z + 4), -(-len(N) // 12) * (64 * z + 12)), (130, 185, 110)); q = ImageDraw.Draw(im)
    for i, n in enumerate(N):
        v = blatt(n); x, y = (i % 12) * (48 * z + 4), (i // 12) * (64 * z + 12); t = Image.new('RGBA', (48, 64))
        for r in range(3): t.paste(v.crop((16, r * 32, 32, r * 32 + 32)), (r * 16, 0))
        t.paste(v.crop((16, 96, 32, 128)), (0, 32)); t.paste(v.crop((0, 0, 16, 32)), (16, 32)); t.paste(v.crop((0, 32, 16, 64)), (32, 32)); g = t.resize((48 * z, 64 * z), 0); im.paste(g, (x, y - 8), g); q.text((x + 2, y + 64 * z - 4), n, fill=(0, 0, 0))
    im.save(sys.argv[1]); print(im.size)
