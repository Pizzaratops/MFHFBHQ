"""Kleine Dinge auf der Karte, Pixel für Pixel: Zettel, Haltestelle, Kisten, Ball, Greifautomat, Sockel und was darauf steht"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from PIL import Image
F = {'K': '#181018', '.': None, 'W': '#ffffff', 'w': '#dce0ec', 'v': '#a8aec4', 'V': '#70768e', 'y': '#f8dc48', 'Y': '#fff4a8', 'z': '#c89c20', 'b': '#a86c38', 'B': '#d09858', 'c': '#744420', 'C': '#4c2c14',
     'n': '#2c4470', 'N': '#4c74b0', 'g': '#e8b030', 'G': '#fce888', 'r': '#cc3438', 'R': '#f47870', 'p': '#d83c98', 'P': '#f890d0', 't': '#28b0c8', 'T': '#a0f0f8', 'm': '#c8c4d4', 'M': '#f0eef8', 'q': '#8c88a4', 'l': '#6cb850', 'L': '#a8e078', 'd': '#24242e', 'D': '#40404e', 's': '#c8dcf4', 'S': '#f4faff', 'x': '#8cacd4'}
D = {}
D['zettel'] = """
KKKKKKKK.
KYYYYYYyK
KYzzzzyyK
KYyyyyyyK
KYzzzyyyK
KYyyyyyzK
KyyyyyzCK
.KKKKKKK.
"""
D['halt'] = """
...KKKKKKKKKK...
..KNNNNNNNNNnK..
.KNWWWWWWWWWWnK.
.KNWnnnnnnnnWnK.
.KNWnGGnnGGnWnK.
.KNWnGGnnGGnWnK.
.KNWnnnnnnnnWnK.
.KNWnnWWWWnnWnK.
.KNWWnnnnnnWWnK.
.KnnWWnnnnWWnnK.
..KnnnnnnnnnnK..
...KKKKKKKKKK...
......KvVK......
......KwVK......
......KvVK......
......KwVK......
......KvVK......
......KwVK......
......KvVK......
......KwVK......
....KKKvVKKK....
...KvwwvVVVVK...
...KKKKKKKKKK...
"""
D['kiste'] = """
KKKKKKKKKKKKKKKK
KBBBBBBBBBBBBBbK
KBbbbbbbbbbbbbcK
KBcKKKKKKKKKKccK
KBKKKKKKKKKKKKcK
KBKKWWKKKKWWKKcK
KBKKWKKKKKWKKKcK
KBKKKKKKKKKKKKcK
KBcKKKKKKKKKKccK
KBbbbbbbbbbbbbcK
KBBBBBBBBBBBBBbK
KBbbbbYYYbbbbbcK
KBbbbbYzybbbbbcK
KbccccyyycccccCK
KKKKKKKKKKKKKKKK
"""
D['kisteleer'] = """
KKKKKKKKKKKKKKKK
KCCCCCCCCCCCCCCK
KCKKKKKKKKKKKKCK
KCKKKKKKKKKKKKCK
KBCKKKKKKKKKKCbK
KBBBBBBBBBBBBBbK
KBbbbbbbbbbbbbcK
KBbbbbbbbbbbbbcK
KBcccccccccccccK
KBBBBBBBBBBBBBbK
KBbbbbbbbbbbbbcK
KbcccccccccccCCK
KKKKKKKKKKKKKKKK
"""
D['ball'] = """
...KKKKKK...
.KKbBBBBbKK.
KWbBWWWWBbWK
KWbbKbKbbbWK
KWcbbbbbbcWK
.KKccccccKK.
...KKKKKK...
"""
D['automat'] = """
KKKKKKKKKKKKKKKK
KpPPPPPPPPPPPPpK
KPYGPYGPYGPYGPpK
KpppppppppppppPK
KKKKKKKKKKKKKKKK
KvTTTTvvTTTTTtVK
KvTttttKvttttTVK
KvTtttvKvtttttVK
KvTttKvvvKttttVK
KvTttKtttKttttVK
KvTttttttttttTVK
KvTtttttttttttVK
KvTlLltrRrtgGtVK
KvtLKLlRKRRGKGVK
KvlLLLlRRRrGGgVK
KKKKKKKKKKKKKKKK
KpPPPPPPPPPPPPpK
KPpKKKKKpppprrpK
KPpKddDKppprRRrK
KPpKddDKpppprrpK
KPpKKKKKppppppPK
KPppppppppppppPK
KpPPPPPPPPPPPPpK
KKKKKKKKKKKKKKKK
.KK..........KK.
"""
SOCK = """
.KKKKKKKKKKKKKK.
KMMMMMMMMMMMMMmK
KmmmmmmmmmmmmmqK
.KqqqqqqqqqqqqK.
..KMMMMMMMMMmK..
..KMmmmmmmmmqK..
..KMmGggggGmqK..
..KMmgggggzmqK..
..KMmmmmmmmmqK..
.KMMMMMMMMMMMmK.
KMmmmmmmmmmmmmqK
KKKKKKKKKKKKKKKK
"""
D['sockel'] = SOCK
D['sockel54'] = """
......KKKK......
.....KMMMmK.....
.....KMmmqK.....
.....KMmmqK.....
....KKKmqKKK....
...KMMMMMMMmK...
..KMmmmmmmmmqK..
..KMGGGmGmGmqK..
..KMGmmmGmGmqK..
..KMGGmmGGGmqK..
..KMmmGmmmGmqK..
..KMGGmmmmGmqK..
..KKmmmmmmmqKK..
...KMmmmmmmqK...
...KMmmKKmmqK...
...KMmqKKMmqK...
...KMmqKKMmqK...
""" + SOCK.strip('\n')
D['sockelmon'] = """
..KK........KK..
.KMmK......KMmK.
.KMmmKKKKKKmmqK.
.KMmMMMMMMMmmqK.
..KMMMMMMMMMmK..
..KMKKMMMKKmmK..
..KMKWMMMKWmmK..
..KMMMMMMMMmqK..
..KMMMKKKMmmqK..
...KMMMMMmmqK...
..KMMMMMMMmmqK..
.KMmMMMMMMmqmqK.
.KmKMMMMMmmqKqK.
..KKMMMMmmmqKK..
...KMmqKKMmqK...
...KKKKKKKKKK...
""" + SOCK.strip('\n')
D['bank'] = """
KKKKKKKKKKKKKKKK
KMMMMMMMMMMMMMmK
KMmmmmmmmmmmmmqK
KKKKKKKKKKKKKKKK
.KMmK......KMmK.
KKKKKKKKKKKKKKKK
KMMMMMMMMMMMMMmK
KmmmmmmmmmmmmmqK
KKKKKKKKKKKKKKKK
.KMmK......KMmK.
.KMqK......KMqK.
.KKKK......KKKK.
"""
D['schneewall'] = """
...KKKKKKKKKK...
.KKSSSSSSSSssKK.
KSSSSSSSSSSSSssK
KSSSssSSSSSsSSxK
KSSSSSSSSSSSSsxK
KSsSSSSssSSSSsxK
KSSSSSSSSSSSssxK
KssSSSSSSSssssxK
KxxssssssssxxxxK
.KKKKKKKKKKKKKK.
"""
D['fass'] = """
...KKKKKKKK...
.KKTTttttTTKK.
KtttttTTTtttNK
KBKKttttttKKbK
KVVVKKKKKKVVVK
KBbBbbBbbBbbcK
KBbBbbBbbBbbcK
KBbBbbBbbBbbcK
KVVVVVVVVVVVVK
KBbBbbBbbBbbcK
KBbBbbBbbBbbcK
KBbBbbBbbBbbcK
KVVVVVVVVVVVVK
.KKcccccccCKK.
...KKKKKKKK...
"""
D['brief'] = """
KKKKKKKKKKK
KWWWWWWWWwK
KWwWWWWWwvK
KWWwWrWwWvK
KWWWwWwWWvK
KWWWWWWWWvK
KKKKKKKKKKK
"""
def bild(n):
    Z = D[n].strip('\n').split('\n'); w = max(map(len, Z)); im = Image.new('RGBA', (w, len(Z)))
    for y, z in enumerate(Z):
        for x, c in enumerate(z):
            f = F[c]
            if f: im.putpixel((x, y), tuple(int(f[i:i + 2], 16) for i in (1, 3, 5)) + (255,))
    return im
def schild():
    """Das neue Schild über dem alten Pro Shop, gelb wie ein Zettel"""
    import bauen; bauen.SCHRIFT.setdefault('Ü', '#.#/.../#.#/#.#/###'); b = bauen.Bau(4, 1, 0); b.tafel('FUNDBÜRO', 32, 3, bauen.F('#3c2c08', '#c89c20', '#f8dc48', '#fff4a8', '#ffffff'), '#30281c')
    im = Image.fromarray(b.a.astype('uint8'), 'RGBA'); return im.crop(im.getbbox())
def dingatlas():
    B = {**{n: bild(n) for n in D}, 'fundschild': schild()}; A = Image.new('RGBA', (sum(b.width for b in B.values()), max(b.height for b in B.values()))); V = {}; x = 0
    for n, b in B.items(): A.paste(b, (x, 0)); V[n] = [x, 0, b.width, b.height]; x += b.width
    return A, V
if __name__ == '__main__':
    A, V = dingatlas(); im = Image.new('RGB', A.size, (140, 190, 120)); im.paste(A, (0, 0), A); im.resize((A.width * 6, A.height * 6), 0).save(sys.argv[1]); print(V)
