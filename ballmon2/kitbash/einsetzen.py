"""Figuren und Ballmons in ballmon2/index.html einsetzen: python3 einsetzen.py
Seit v36 zeichnet stil/ die Ballmons selbst (stil/f*.py). Was dort steht, ersetzt die Zeile aus atlas_roh.png.
Neue Ballmons kommen unbearbeitet als neue Zeile in atlas_roh.png (176 breit, 64 je Ballmon, Reihenfolge wie AK im Spiel). Den Feinschliff macht dieses Skript,
er darf nur einmal auf ein Bild, deshalb immer von den Rohbildern ausgehen."""
import base64, io, re, sys, pathlib
from PIL import Image
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from schliff import schliff, schliff_atlas
import figuren
from stil.atlas import atlas, trainer
from f13_legenden import ovistreifen   # ab v36: selbst gezeichnete Ballmons, siehe stil/stift.py
HIER = pathlib.Path(__file__).parent
def uri(im):
    q = im.convert('RGBA'); f = sorted({p for p in q.getdata()}, key=lambda p: (p[3], p))
    b = io.BytesIO()
    if len(f) <= 256:   # als Palettenbild speichern, das ist deutlich kleiner
        i = {c: n for n, c in enumerate(f)}; pal = Image.new('P', q.size); pal.putdata([i[c] for c in q.getdata()]); pal.putpalette([v for c in f for v in c[:3]])
        pal.save(b, 'PNG', transparency=bytes(c[3] for c in f), optimize=True)
    else: q.save(b, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
def raster(im, w, h_):
    z = Image.new('RGBA', im.size, (0, 0, 0, 0))
    for y in range(0, im.height, h_):
        for x in range(0, im.width, w): z.paste(schliff(im.crop((x, y, x + w, y + h_)), klein=True, aufhellen=False), (x, y))
    return z
K, O, CROP = {}, {}, {}
for k, (a, o) in figuren.FERTIG.items():
    if a is not None:
        if k == 'me': a = a.crop((0, 6, 64, 90))
        elif a.width == 128: a = a.crop((64, 0, 128, 64))
        a = schliff(a, n=24, aufhellen=False, mensch=True); K[k] = a; b = a.getbbox(); CROP[k] = [b[0], b[2] - b[0]]
    if o is not None: O[k] = raster(o, 16, 32)
# Odette behält ihr grünes Ölzeug aus der bisherigen Fassung
t = Image.open(HIER / 'odette_kampf.png').convert('RGBA').crop((64, 0, 128, 64)); K['odette'] = schliff(t, n=24, aufhellen=False, mensch=True); b = K['odette'].getbbox(); CROP['odette'] = [b[0], b[2] - b[0]]; O['odette'] = raster(Image.open(HIER / 'odette_karte.png'), 16, 32)
for k, a in trainer().items(): K[k] = a; b = a.getbbox(); CROP[k] = [b[0], b[2] - b[0]]   # ab v36 selbst gezeichnet, stil/m*.py
import wurf
K['wurf'] = wurf.streifen()
def einsetzen(s):
    """Kartenfiguren, Trainerbilder und Ballmons im Quelltext s ersetzen"""
    L = s.split('\n'); a = next(i for i, l in enumerate(L) if l.startswith('const OWSRC={')); b = next(i for i, l in enumerate(L) if l.startswith('const TRCROP='))
    if L[a - 1].startswith('/* Karte: 48'): a -= 1
    lader = L[b][L[b].index('const SPR={}'):]
    L[a:b + 1] = ['/* Karte: 48 x 128, drei Schritte mal vier Richtungen. Kampf: 64 x 64. Beides aus kitbash/figuren.py, jede Figur sieht auf der Karte und im Kampf gleich aus */', 'const OWSRC={' + ',\n'.join(f"{k}:'{uri(im)}'" for k, im in O.items()) + '};', 'const TRSRC={' + ',\n'.join(f"{k}:'{uri(im)}'" for k, im in K.items()) + '};', 'const TRCROP={' + ','.join(f'{k}:[{x},{w}]' for k, (x, w) in CROP.items()) + '};' + lader]
    s = '\n'.join(L); m = re.search(r"OVISRC='(data:image/png;base64,[^']*)'", s); s = s.replace("OVISRC='" + m.group(1) + "'", "OVISRC='" + uri(ovistreifen()) + "'")   # Ovi schlüpft
    m = re.search(r"ATLAS\.src='(data:image/png;base64,[^']+)'", s); AK = re.findall(r'"(\w+)"', re.search(r'const AK=\[(.*?)\]', s).group(1)); return s.replace(m.group(1), uri(atlas(schliff_atlas(Image.open(HIER / 'atlas_roh.png')), AK)))
if __name__ == '__main__':
    P = HIER.parent / 'index.html'; s = P.read_text(encoding='utf8'); fehlt = set(re.findall(r"look:'(\w+)'", s)) - set(O); assert not fehlt, fehlt
    P.write_text(einsetzen(s), encoding='utf8'); print(len(K), 'Kampfbilder,', len(O), 'Kartenfiguren')
