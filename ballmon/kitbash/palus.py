"""Route 8 und Palus (v31): zwölf Ballmons OHNE Stirnband, weil die Liga dort nie ankam. Basis Tuxemon, CC BY-SA 4.0.
Erzeugt w_<k>_f/_b/_x.png, atlas_palus.png (Zeilen für den Atlas in index.html) und trägt die Region in ballmon2/dex.html ein.
Aufruf im Ordner kitbash: python3 palus.py [dex]"""
from kit import *
import base64, io, sys
exec(open('wild.py').read().split("R={}")[0].split("from kit import *", 1)[1])
def dreh(von, bis, nach, s=1, v=1):
    def f(x, y, p):
        h, a, b = hsv(p)
        if a > .12 and von <= h <= bis: return rgb(nach + (h - (von + bis) / 2) * .35, a * s, b * v)
    return f
SP = [('quapp', 'tadcool', dreh(165, 230, 128, .85, .95)), ('unken', 'fribbit', dreh(190, 250, 112, .72, .9)), ('moos', 'slichen', None), ('moorb', 'glombroc', None),
      ('axo', 'axolightl', None), ('irrl', 'ampystoma', None), ('schnapp', 'trapsnap', None), ('ranke', 'sapsnap', None), ('schlamm', 'sludgehog', None),
      ('reiher', 'heronquak', None), ('schrat', 'wendigger', None), ('orak', 'forturtle', None)]
A = Image.new('RGBA', (176, 64 * len(SP)), (0, 0, 0, 0)); R = {}
for i, (k, n, f) in enumerate(SP):
    s = Image.open(B + n + '-sheet.png').convert('RGBA')
    if f: s = remap(s, f)
    fr, b, ic = s.crop((0, 0, 64, 64)), s.crop((64, 0, 128, 64)), s.crop((0, 64, 48, 88))
    if k in ('reiher', 'orak', 'moos', 'moorb'): fr, b = edge_outline(fr), edge_outline(b)
    A.paste(fr, (0, i * 64)); A.paste(b, (64, i * 64)); A.paste(ic, (128, i * 64)); R[k] = (fr, b, burnout(fr))
    fr.save(f'w_{k}_f.png'); b.save(f'w_{k}_b.png'); R[k][2].save(f'w_{k}_x.png')
A.save('atlas_palus.png'); print('Atlas', A.size)
if 'dex' in sys.argv:
    def uri(im):
        o = io.BytesIO(); im.save(o, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(o.getvalue()).decode()
    L = [('#4a9a58', 'Wasser', 'Returner', 'Wasser / Erde', 'Tümpel unter dem Steg', [('quapp', 'Quappling', 'Route 8'), ('unken', 'Unkenfang', 'Lv 42')], 'Fängt mit der Zunge, was andere mit zwei Händen fallen lassen. Gibt den Ball danach ungern wieder her.', 'Quappensprung · Blubberwand · Zungenfang', 'tadcool/fribbit-Linie'),
         ('#6a8a3a', 'Wald/Erde', 'Nose Tackle', 'Wald / Erde', 'Moosbänke im Halbschatten', [('moos', 'Moosling', 'Route 8'), ('moorb', 'Moorbrocken', 'Lv 43')], 'Steht nie auf, weil es sich noch nie hingelegt hat. Wer dagegenläuft, bleibt stecken.', 'Moorwalze · Moospolster · Moorlawine', 'slichen/glombroc-Linie'),
         ('#4aa0a8', 'Wasser/Licht', 'Quarterback', 'Wasser / Licht', 'Dort, wo die Laternen aufhören', [('axo', 'Axolicht', 'Route 8'), ('irrl', 'Irrlotl', 'Lv 44')], 'Leuchtet Wanderern den Weg. Der Weg führt meistens zu einem Spiel.', 'Lampenpass · Lichtschleier · Irrlicht-Bombe', 'axolightl/ampystoma-Linie'),
         ('#3a8a3a', 'Wald', 'Cornerback', 'Wald', 'Im Schilf, mit offenem Mund', [('schnapp', 'Schnappling', 'Route 8'), ('ranke', 'Schnappranke', 'Lv 42')], 'Wartet, bis der Ball vorbeikommt. Kommt keiner, nimmt es auch eine Fliege.', 'Zuschnapper · Klappfalle · Rankenpick', 'trapsnap/sapsnap-Linie'),
         ('#8a5a2a', 'Erde/Wald', 'Fullback', 'Erde / Wald', 'Suhlen am Matschweg', [('schlamm', 'Schlammigel', 'Route 8')], 'Rollt sich ein, rollt los und ist danach doppelt so schwer.', 'Schlammrolle · Stachelmatsch', 'sludgehog'),
         ('#8aa0b8', 'Wind/Wasser', 'Punter', 'Wind / Wasser', 'Einbeinig im flachen Wasser', [('reiher', 'Puntreiher', 'Route 8')], 'Der einzige Punter der Liga, der zwischen zwei Kicks nicht das Bein wechselt.', 'Stelzenkick · Langer Hals', 'heronquak'),
         ('#5a4038', 'Wald/Schatten', 'Offensive Tackle', 'Wald / Schatten', 'Selten, tief im Nebel', [('schrat', 'Moorschrat', 'Route 8 (selten)')], 'Hat schon Bäume geblockt, die heute Häuser sind.', 'Wurzelschlag · Geweihwand', 'wendigger'),
         ('#b87a30', 'Wald/Licht', 'Center', 'Wald / Licht', 'Selten, immer schon da', [('orak', 'Orakröte', 'Route 8 (selten)')], 'Kennt jeden Spielzug vorher. Sagt aber nichts, weil es sonst keinen Spaß macht.', 'Weissagung · Panzerruhe', 'forturtle')]
    p = '../../ballmon2/dex.html'; s = open(p, encoding='utf8').read(); m = '<h2 class="sec">Legendär</h2>'; assert s.count(m) == 1 and 'Route 8 und Palus' not in s
    nr = 79; h = '<h2 class="sec">Route 8 und Palus</h2><p class="lead">Hier trägt keiner ein Stirnband. Die Liga kam nie bis in den Sumpf, und wer aus der Liga herkommt, legt seins bei Doc Thibodeaux ab.</p>'
    for c, typ, pos, end, reg, mons, txt, mv, basis in L:
        fig = []
        for k, n, wo in mons: fig.append(f'<figure><img src="{uri(R[k][0])}"><figcaption><small>#{nr:03d}</small><b>{n}</b><span>{wo}</span></figcaption></figure>'); nr += 1
        h += f'<section class="card" style="--c:{c}"><header><h2>{mons[0][1]}-Linie</h2><p class="tag"><span class="pill">{typ}</span>{pos} · Endstufe {end}</p><p class="reg">{reg}</p></header>\n<div class="evo">' + '<div class="ar">›</div>'.join(fig) + f'</div><div class="grid"><div><p>{txt}</p><p class="mv">{mv}</p></div><div class="side"><div class="mini">' + ''.join(f'<img src="{uri(R[k][1])}">' for k, _, _ in mons) + '</div><div class="mini burn">' + ''.join(f'<img src="{uri(R[k][2])}">' for k, _, _ in mons) + f'</div></div></div><p class="base">Basis: Tuxemon {basis} (Tuxemon, CC BY-SA 4.0)</p></section>'
    s = s.replace(m, h + '\n' + m).replace('<small>#079</small><b>Solaris', f'<small>#{nr:03d}</small><b>Solaris').replace('<small>#080</small><b>Eklipse', f'<small>#{nr + 1:03d}</small><b>Eklipse')
    s = s.replace('wilde Ballmons ihr eigenes Gear.', 'wilde Ballmons ihr eigenes Gear. Nur im Sumpf von Palus trägt keiner eins.')
    open(p, 'w', encoding='utf8').write(s); print('dex.html', len(s), 'bis #', nr + 1)
