"""Alle selbst gezeichneten Ballmons in den Atlas setzen. Zeile = Ballmon (Reihenfolge AK im Spiel), Spalten: vorn 0, hinten 64, zwei Symbole 128 und 152,
klein 176, mini 240, hinten mini 304. Bei Ballmons, die noch aus der alten Fassung stammen, bleiben die letzten drei leer, das Spiel verkleinert sie dann selbst."""
import sys, pathlib, multiprocessing
sys.path.insert(0, str(pathlib.Path(__file__).parent)); sys.path.insert(0, str(pathlib.Path(__file__).parent.parent))
from PIL import Image
from vorschau import laden, fertig
from stift import FIG
BREIT = 368
def zeile(n):
    z = Image.new('RGBA', (BREIT, 64), (0, 0, 0, 0)); s = fertig(n, 'symbol', 14); z.paste(fertig(n, 'vorn'), (0, 0)); z.paste(fertig(n, 'hinten'), (64, 0)); z.paste(s, (128, 0)); z.paste(s.crop((0, 0, 24, 23)), (152, 1))
    for a, x in (('klein', 176), ('mini', 240), ('hintenmini', 304)): z.paste(fertig(n, a), (x, 0))
    return n, z.tobytes()
def atlas(alt, AK):
    laden(); M = [n for n in FIG if not n.startswith('t_')]; z = Image.new('RGBA', (BREIT, len(AK) * 64), (0, 0, 0, 0)); z.paste(alt, (0, 0)); fehlt = [n for n in M if n not in AK]; assert not fehlt, fehlt
    with multiprocessing.get_context('fork').Pool() as p:
        for n, d in p.imap_unordered(zeile, M): z.paste(Image.frombytes('RGBA', (BREIT, 64), d), (0, AK.index(n) * 64))
    return z
def trainer():
    """Kampfbilder der Trainer, Name wie in TRSRC"""
    import m01_champions, m02_unterwegs
    return {n[2:]: fertig(n, 'vorn', 24) for n in FIG if n.startswith('t_')}
