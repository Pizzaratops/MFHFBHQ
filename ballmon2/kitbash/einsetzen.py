"""Figuren und Ballmons in ballmon2/index.html einsetzen: python3 einsetzen.py
Alles kommt aus stil/. Ein neuer Ballmon braucht dort eine Zeichnung mit seinem Namen und im Spiel einen Eintrag am Ende von AK."""
import base64, io, re, sys, pathlib
from PIL import Image
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from stil.atlas import atlas, trainer
import karte, ich, json
from stil.kartenatlas import kartenatlas
from stil.dinge import dingatlas
from stil.kulissen import kulissenatlas
from f13_legenden import ovistreifen
HIER = pathlib.Path(__file__).parent
def uri(im):
    q = im.convert('RGBA'); f = sorted({p for p in q.getdata()}, key=lambda p: (p[3], p))
    b = io.BytesIO()
    if len(f) <= 256:   # als Palettenbild speichern, das ist deutlich kleiner
        i = {c: n for n, c in enumerate(f)}; pal = Image.new('P', q.size); pal.putdata([i[c] for c in q.getdata()]); pal.putpalette([v for c in f for v in c[:3]])
        pal.save(b, 'PNG', transparency=bytes(c[3] for c in f), optimize=True)
    else: q.save(b, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
# Alles selbst gezeichnet: Kartenfiguren aus stil/karte.py, Trainer aus stil/m*.py, die Spielfigur im Kampf aus stil/ich.py
O, K, CROP = {}, {}, {}
def figuren():
    O.update({k: karte.blatt(k) for k in karte.LEUTE}); K.update({'me': ich.stand(), 'wurf': ich.streifen(), **trainer()})
    for k, a in K.items():
        if k != 'wurf': b = a.getbbox(); CROP[k] = [b[0], b[2] - b[0]]
def einsetzen(s):
    """Kartenfiguren, Trainerbilder und Ballmons im Quelltext s ersetzen"""
    L = s.split('\n'); a = next(i for i, l in enumerate(L) if l.startswith('const OWSRC={')); b = next(i for i, l in enumerate(L) if l.startswith('const TRCROP='))
    if L[a - 1].startswith('/* Karte: 48'): a -= 1
    lader = L[b][L[b].index('const SPR={}'):]
    L[a:b + 1] = ['/* Karte: 48 x 128, drei Schritte mal vier Richtungen. Kampf: 64 x 64. Beides selbst gezeichnet (kitbash/stil), jede Figur sieht auf der Karte und im Kampf gleich aus */', 'const OWSRC={' + ',\n'.join(f"{k}:'{uri(im)}'" for k, im in O.items()) + '};', 'const TRSRC={' + ',\n'.join(f"{k}:'{uri(im)}'" for k, im in K.items()) + '};', 'const TRCROP={' + ','.join(f'{k}:[{x},{w}]' for k, (x, w) in CROP.items()) + '};' + lader]
    s = '\n'.join(L); m = re.search(r"OVISRC='(data:image/png;base64,[^']*)'", s); s = s.replace("OVISRC='" + m.group(1) + "'", "OVISRC='" + uri(ovistreifen()) + "'")   # Ovi schlüpft
    m = re.search(r"ATLAS\.src='(data:image/png;base64,[^']+)'", s); AK = re.findall(r'"(\w+)"', re.search(r'const AK=\[(.*?)\]', s).group(1)); return s.replace(m.group(1), uri(atlas(AK)))
def karten(s):
    """Böden, Dinge und Häuser der Karten ersetzen (Zeile mit KARTA im Spiel)"""
    A, V = kartenatlas(); L = s.split('\n'); i = next(i for i, l in enumerate(L) if l.startswith('const KARTA=')); L[i] = 'const KARTA=' + json.dumps(V, separators=(',', ':')) + ",KARTI_SRC='" + uri(A) + "';"; print('Kartenatlas', A.size, len(V['h']), 'Häuser')
    A, V = dingatlas(); i = next(i for i, l in enumerate(L) if l.startswith('const DINGA=')); L[i] = 'const DINGA=' + json.dumps(V, separators=(',', ':')) + ",DING_SRC='" + uri(A) + "';"
    A, V = kulissenatlas(); i = next(i for i, l in enumerate(L) if l.startswith('const KULA=')); L[i] = 'const KULA=' + json.dumps(V, separators=(',', ':')) + ",KUL_SRC='" + uri(A) + "';"; return '\n'.join(L)
if __name__ == '__main__' and '-k' in sys.argv:   # nur die Karten, geht schnell
    P = HIER.parent / 'index.html'; P.write_text(karten(P.read_text(encoding='utf8')), encoding='utf8'); sys.exit()
if __name__ == '__main__':
    figuren(); P = HIER.parent / 'index.html'; s = P.read_text(encoding='utf8'); fehlt = set(re.findall(r"look:'(\w+)'", s)) - set(O); assert not fehlt, fehlt
    P.write_text(karten(einsetzen(s)), encoding='utf8'); print(len(K), 'Kampfbilder,', len(O), 'Kartenfiguren')
