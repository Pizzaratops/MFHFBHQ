import base64
def u(p):return 'data:image/png;base64,'+base64.b64encode(open(p,'rb').read()).decode()
def L(pre,keys,names,lv,typ,typ3,pos,col,region,hook,moves,base,group):
    return dict(pre=pre,k=keys,names=names,lv=lv,typ=typ,typ3=typ3,pos=pos,col=col,region=region,hook=hook,moves=moves,base=base,group=group)
D=[
L('st',['glimm','qualm','pyro'],['Glimmzisch','Qualmback','Pyrothon'],['Start','Lv 16','Lv 36'],'Feuer','Feuer / Schatten','Quarterback','#f07a18','Ölfelder von Oleum · Meridian','Sein Feuer erstickt im Qualm, wenn Meridian zu schnell pumpt. Lebender Beweis für den Raubbau.',['Glutpass (Finte)','Rauchvorhang (Abwehr)'],'hissiorite-Reihe','Starter'),
L('st',['haft','geck','velo'],['Haftling','Geckatch','Veloceiver'],['Start','Lv 16','Lv 36'],'Wald','Wald / Wind','Wide Receiver','#3e9a34','Weizenfelder von Messis · Verdant','Kommt aus der Region, deren Monster kraftlos sind, „seit wir das Spiel verloren haben“.',['Klebefang (Sprint)','Lianengriff (Abwehr)'],'anoleaf-Reihe','Starter'),
L('st',['kroki','krokv','levia'],['Krokolino','Krokobacker','Blitzgator'],['Start','Lv 16','Lv 36'],'Wasser','Wasser / Erde','Linebacker','#2f8fd0','Vargas Heimatfluss · Aquila, von Meridian gehalten','„Er erinnert mich an zu Hause.“ Macht Vargas Verrat und Rückkehr persönlich.',['Schnappwalze (Power)','Kiefersperre (Abwehr)'],'kroki-Reihe','Starter'),
L('w',['spaeh','kraeh','uhu'],['Spähling','Krähwacht','Uhuperb'],['Route 1','Lv 18','Lv 34'],'Wind','Wind / Licht','Safety','#7a62c0','Felder vor Messis','Krähen, die in den Weizenfeldern jeden Ball sehen. Die Endstufe kennst du schon: Uhuperb ist die Eule aus deinem Superb-Owl-Traum. Ovi wird sehr still, als er ihn sieht.',['Sturzflug (Sprint)','Ballhawk (Abwehr, Interception)'],'flacono-Reihe','Route 1'),
L('w',['schotter','geroell','ameth'],['Schotterkatz','Geröllkater','Amethiger'],['Route 1','Lv 16','Lv 34'],'Erde','Erde / Schatten','Runningback','#8a8a9a','Geröllhänge bei Altus','Rollt sich als Kugel den Hang hinunter, praktisch ein lebender Ball. Ovi findet das gar nicht lustig. Mit Kopfband in Rot-Weiß.',['Geröllrolle (Sprint)','Kristallkralle (Abwehr)'],'rockitten-Reihe','Route 1'),
L('w',['kiesel','glut','erz'],['Kieselkopf','Glutgranit','Erzfront'],['Route 1','Lv 20','Lv 38'],'Erde','Erde / Stahl','Offensive Lineman','#b8743a','Minen von Altus · Ferrum','Entsteht aus Gestein. Je tiefer Ferrum gräbt, desto mehr Kieselköpfe verlieren ihren Kern. Die Kristalle auf Erzfront sind genau das Erz, das Ferrum will. Tape an den Fäusten.',['Felsblock (Power)','Granitwand (Abwehr)'],'grintot-Reihe','Route 1'),
L('w',['hopp','punt'],['Hoppkick','Hasenpunt'],['Route 1','Lv 20'],'Normal','Normal / Wind','Kicker','#9a8ab8','Wiesen von Praetempus','Wird belächelt, bis es drei Sekunden vor Schluss steht. Hasenpunt trägt den Kicking Tee auf dem Kopf. Field Goals +15 %.',['Hasenhaken (Finte)','Konterkick (Abwehr)'],'squabbit-Reihe','Route 1'),
L('w',['igel','lasso'],['Igelball','Lassobacker'],['Route 1','Lv 22 + Bindung 70'],'Normal','Normal / Erde','Linebacker','#c42a2a','Hecken an Route 1','Ängstlich. Entwickelt sich nur, wenn es dir vertraut. Dann fängt es Ballträger mit dem Lasso-Schwanz.',['Stachelrolle (Power)','Lassotackle (Abwehr)'],'tumblequill-Reihe','Route 1'),
L('w',['puste','zahn'],['Pusteball','Zahnlöwe'],['Route 1','Lv 18'],'Wald','Wald / Wind','Kick Returner','#d8b840','Felder von Messis','Die Pusteball-Schwärme über Messis werden dünner, seit Verdant das Land verloren hat. Der sichtbarste Beweis in Akt 1, dass Ergebnisse Monster krank machen.',['Samenflug (Sprint)','Blütenwirbel (Abwehr)'],'dandicub-Reihe','Route 1'),
L('w',['moew','kreisch','sturm'],['Möwling','Kreischmöwe','Sturmmöwe'],['Route 3','Lv 18','Lv 34'],'Wind','Wind / Wasser','Cornerback','#5aa0d8','Küste vor Portus','Schwärme kreisen über den Docks und schnappen jeden Ball, der zu hoch geworfen wird. Im Kampf wird aus Gekreisch ein Signal für die ganze Secondary.',['Sturzflug','Kreischruf','Ball-Hawk'],'Tuxemon elofly-Linie','Portus'),
L('w',['muschel','schere'],['Muschelauge','Scherenblock'],['Route 3','Lv 22'],'Wasser','Wasser / Stahl','Defensive Tackle','#6a7a9a','Pier von Portus','Liegt still wie ein Stein, bis jemand durch die Mitte laufen will. Die Schere von Scherenblock hält jeden Runningback an der Line.',['Panzer','Zangengriff','Stopfen'],'Tuxemon sheye-Linie','Portus'),
L('w',['floss','woge','kaihai'],['Flossling','Wogenwal','Kaihai'],['Route 3','Lv 18','Lv 36'],'Wasser','Wasser / Erde','Tight End','#2f8fd0','Hafenbecken von Portus','Blockt wie ein Lineman, fängt wie ein Receiver. Kaihai trägt Verteidiger einfach mit bis in die Endzone.',['Bugwelle','Brandung','Seam Route'],'Tuxemon dollfin-Linie','Portus'),
L('w',['tint','kraken'],['Tintling','Krakenwurf'],['Route 3','Lv 24'],'Wasser','Wasser / Schatten','Quarterback','#3a3a7a','Tiefen vor dem Leuchtturm','Acht Arme, acht Wurfoptionen. Krakenwurf ist Marlo Reyes\' Franchise-QB und wirft die Tintenbombe tief in den Wind.',['Tintenschleier','Kurzer Pass','Tintenbombe'],'Tuxemon squink/hectapod-Linie','Portus'),
L('w',['schraub','bolz','funkbolz'],['Schraubling','Bolzkrabbe','Funkenbolzen'],['Route 4','Lv 20','Lv 36'],'Stahl','Stahl / Blitz','Guard','#8a8e9a','Schlackefelder vor Fornax','Schraubt sich in den Boden und bewegt sich keinen Millimeter. Funkenbolzen lädt sich an jedem Hochofen auf.',['Gewindestoß','Schraubstock','Kurzschluss'],'Tuxemon nut-Linie','Fornax'),
L('w',['raupe','puppe','falter'],['Funkraupe','Panzerpuppe','Funkenfalter'],['Route 4','Lv 16','Lv 30'],'Stahl','Stahl / Wind','Safety','#d89a40','Funkenregen über Route 4','Frisst Metallspäne und sprüht Funken. Als Funkenfalter deckt er das ganze tiefe Feld ab.',['Funkenflug','Dornenpanzer','Funkenschwarm'],'Tuxemon cataspike-Linie','Fornax'),
L('w',['schmied','amboss'],['Schmiedling','Ambossaurus'],['Route 4','Lv 32'],'Stahl','Stahl / Erde','Defensive Tackle','#3a6a9a','Schmieden von Fornax','Klopft mit dem Kopf auf alles, was nach Metall klingt. Ambossaurus ist Brunos Mauer in der Mitte.',['Hammerkopf','Amboss-Block','Stahlmauer'],'Tuxemon wrougon-Linie','Fornax'),
L('w',['kran','kranotaur'],['Kranling','Kranotaur'],['Route 4','Lv 30'],'Stahl','Stahl / Erde','Tight End','#c8a040','Verladekräne am Werk','Hebt alles an, was nicht festgeschraubt ist. Kranotaur blockt wie ein Bagger.',['Kranhaken','Stahlträger','Abrissbirne'],'Tuxemon boltnu-Linie','Fornax'),
L('w',['schlot'],['Schlotmolch'],['Route 4'],'Feuer/Stahl','Feuer / Stahl','Runningback','#e86a18','Warme Rohre und Schlote','Lebt in den Abgasrohren der Hochöfen. Läuft heiß, und zwar wörtlich.',['Hochofen-Lauf','Glutwand'],'Tuxemon embazook','Fornax'),
L('w',['welpe','frosthund'],['Schneewelpe','Frosthund'],['Route 5','Lv 30'],'Eis','Eis','Cornerback','#a8d8f0','Schneefelder am Pass','Verschwindet im Schnee und taucht genau dort auf, wo der Ball landet.',['Schneegestöber','Pfotenbremse','Eisjagd'],'Tuxemon eskipup-Linie','Glacies'),
L('w',['frostaffe','yeti'],['Frostaffe','Yetiback'],['Route 5','Lv 26'],'Eis','Eis / Erde','Defensive Tackle','#68c8d8','Lawinenhänge','Trommelt vor jedem Snap. Yetiback steht in der Mitte wie ein Gletscher.',['Lawinenstoß','Eiswand','Gletscherwalze'],'Tuxemon chillimp-Linie','Glacies'),
L('w',['frack'],['Frackling'],['Route 5'],'Eis/Wasser','Eis / Wasser','Runningback','#383848','Eislöcher am See','Rutscht auf dem Bauch schneller, als andere rennen. Bremsen kann er nicht.',['Bauchrutscher','Flossenstopp'],'Tuxemon tux','Glacies'),
L('w',['tannfrost'],['Tannfrost'],['Route 5'],'Wald/Eis','Wald / Eis','Defensive Tackle','#2e7a4a','Verschneiter Nadelwald','Steht still wie eine Tanne. Bis jemand durch die Mitte laufen will.',['Nadelwalze','Wurzelwand'],'Tuxemon conifrost','Glacies'),
L('w',['adler'],['Eisadler'],['Route 5'],'Eis/Wind','Eis / Wind','Safety','#c8d8e8','Gipfel über dem Pass','Sieht jeden langen Ball aus einer Meile Höhe kommen.',['Eisfeder','Polarblick'],'Tuxemon eaglace','Glacies'),
L('w',['nordwolf'],['Nordwolf'],['Route 5'],'Eis/Schatten','Eis / Schatten','Linebacker','#4a5a9a','Nordwald, nachts','Jagt im Rudel und blitzt immer zu dritt.',['Rudeljagd','Heulwand'],'Tuxemon wolffsky','Glacies'),
L('w',['elster','greif'],['Glitzerelster','Greifdieb'],['Route 6','Lv 42'],'Wind/Schatten','Wind / Schatten','Cornerback','#7a5ab0','Leuchtreklamen am Neon Highway','Klaut alles, was glänzt, auch Bälle aus der Luft. Greifdieb entwickelt sich spät, aber dann richtig.',['Ballklau','Glitzerköder','Großer Raubzug'],'Tuxemon corvix-Linie','Neonis'),
L('w',['flatter','schwinge'],['Neonflatter','Nachtschwinge'],['Route 6','Lv 30'],'Schatten/Wind','Schatten / Wind','Safety','#a070b0','Unter den Brücken des Highways','Ortet jeden Pass per Echo, bevor der Quarterback wirft.',['Sonarflug','Echoortung','Nachtflug'],'Tuxemon noctula-Linie','Neonis'),
L('w',['lockfisch','laterne','tiefsee'],['Lockfisch','Laternenhai','Tiefseelicht'],['Route 6','Lv 28','Lv 44'],'Wasser/Licht','Wasser / Licht','Quarterback','#d8a040','Brunnen vor dem Golden Snap','Lockt Verteidiger mit seinem Licht in die falsche Richtung. Tiefseelicht ist die späteste Entwicklung der Region.',['Köderpass','Blendlicht','Abyssal-Bombe'],'Tuxemon fluoresfin-Linie','Neonis'),
L('w',['taube','kauz'],['Spielertaube','Croupierkauz'],['Route 6','Lv 32'],'Normal/Wind','Normal / Wind','Linebacker','#9a9aa8','Dächer der Wettbüros','Setzt immer alles auf eine Karte. Meistens auf Blitz.',['All-In-Stoß','Pokerface','Jackpot'],'Tuxemon pairagrin-Linie','Neonis'),
L('w',['bitpferd','trojaner'],['Bitpferd','Trojaner'],['Route 6','Lv 40'],'Stahl/Schatten','Stahl / Schatten','Tight End','#3a6ad0','Serverräume von Thorne Entertainment','Ein Springer aus Daten. Trojaner findet in jeder Abwehr eine Hintertür.',['Datenstoß','Firewall','Hintertür'],'Tuxemon virware-Linie','Neonis'),
L('w',['natter'],['Maskennatter'],['Route 6'],'Schatten','Schatten','Runningback','#d03a3a','Maskenbälle im Casino','Trägt die Maske nie ab. Läuft in Schlangenlinien, die keiner vorhersieht.',['Schlangenlinie','Giftblick'],'Tuxemon masknake','Neonis'),
L('w',['splitter','koloss'],['Sandsplitter','Dünenkoloss'],['Route 7','Lv 42'],'Erde','Erde','Defensive End','#c8a060','Dünenfelder der Wüstenstraße','Zerfällt beim Tackle in hundert Steine und setzt sich hinter dem Ballträger wieder zusammen. Dünenkoloss ist eine der spätesten Entwicklungen der Liga.',['Sandschleuder','Splitterwand','Wanderdüne'],'Tuxemon selket-Linie','Oleum'),
L('w',['schere'],['Dünenschere'],['Route 7'],'Erde/Stahl','Erde / Stahl','Linebacker','#d04030','Unter dem Sand bei den Bohrtürmen','Gräbt sich ein und schnappt zu, sobald der Runningback drüberläuft.',['Scherenschnitt','Panzergriff'],'Tuxemon dune_pincher','Oleum'),
L('w',['bauer','turm'],['Sandbauer','Sandturm'],['Route 7','Lv 41'],'Erde','Erde / Stahl','Offensive Line','#e0c890','Sandburgen der Oase','Rückt immer nur ein Feld vor. Als Sandturm steht er wie eine Festung vor dem Quarterback.',['Bauernzug','Sandwall','Turmrochade'],'Tuxemon pawsand/rooksand-Linie','Oleum'),
L('w',['molch','glutdrache','inferndon'],['Glutmolch','Glutdrache','Inferndon'],['Route 7','Lv 30','Lv 45'],'Feuer','Feuer / Wald','Runningback','#f07a18','Heiße Rohre an Meridian Feld 7','Läuft so heiß, dass der Rasen hinter ihm raucht. Inferndon ist die späteste Entwicklung im ganzen Dex.',['Glutsprint','Flammenschweif','Feuersturm'],'Tuxemon agnite-Linie','Oleum'),
L('w',['revolver','duell'],['Revolvechse','Duellwaran'],['Route 7','Lv 40'],'Feuer/Erde','Feuer / Erde','Quarterback','#9a2a20','Saloons der Karawanenstraße','Zieht schneller, als die Abwehr blitzen kann. Duellwaran wirft beidhändig.',['Schnellschuss','Kreuzfeuer','Doppelschuss'],'Tuxemon komodraw-Linie','Oleum'),
L('w',['teer'],['Teerling'],['Route 7'],'Erde/Schatten','Erde / Schatten','Nose Tackle','#4a5a40','Teergruben an der Straße','Wer gegen ihn blockt, bleibt kleben. Wortwörtlich.',['Teerwalze','Klebefalle'],'Tuxemon tarpeur','Oleum'),
L('w',['sphinx'],['Sphinxa'],['Route 7 (selten)'],'Licht/Erde','Licht / Erde','Safety','#d8b040','Ruinen in den Dünen','Stellt jedem Quarterback ein Rätsel. Wer falsch liest, wirft die Interception.',['Rätselpass','Steinblick'],'Tuxemon pyraminx','Oleum'),
L('w',['dschinn'],['Dschinnferno'],['Route 7 (selten)'],'Feuer/Schatten','Feuer / Schatten','Edge Rusher','#c02040','Flimmern über heißem Sand','Taucht aus einer Hitzewelle auf und ist schon am Quarterback, bevor der Snap kommt.',['Wunschflamme','Rauchwand'],'Tuxemon djinnbo','Oleum'),
]
LEG=[('new_solaris','Solaris','Licht','Superstar','#e8b828'),('new_eklipse','Eklipse','Schatten','Albtraum','#6a40c0')]
cards='';groups={}
n=1
for d in D:
    st=''
    for i,(k,nm,l) in enumerate(zip(d['k'],d['names'],d['lv'])):
        st+=f'<figure><img src="{u(f"{d["pre"]}_{k}_f.png")}"><figcaption><small>#{n:03d}</small><b>{nm}</b><span>{l}</span></figcaption></figure>'+('<div class="ar">›</div>' if i<len(d['k'])-1 else '');n+=1
    backs=''.join(f'<img src="{u(f"{d["pre"]}_{k}_b.png")}">' for k in d['k'])
    burn=''.join(f'<img src="{u(f"{d["pre"]}_{k}_x.png")}">' for k in d['k'])
    groups.setdefault(d['group'],'')
    groups[d['group']]+=f'''<section class="card" style="--c:{d['col']}"><header><h2>{d['names'][0]}-Linie</h2><p class="tag"><span class="pill">{d['typ']}</span>{d['pos']} · Endstufe {d['typ3']}</p><p class="reg">{d['region']}</p></header>
<div class="evo">{st}</div><div class="grid"><div><p>{d['hook']}</p><p class="mv">{' · '.join(d['moves'])}</p></div><div class="side"><div class="mini">{backs}</div><div class="mini burn">{burn}</div></div></div><p class="base">Basis: {d['base']} (Tuxemon, CC BY-SA 4.0)</p></section>'''
leg=''.join(f'<figure style="--c:{c}"><img src="{u(k+"_f.png")}"><figcaption><small>#{n+i:03d}</small><b>{nm}</b><span>{t} · {p}</span></figcaption></figure>' for i,(k,nm,t,p,c) in enumerate(LEG))
html=f'''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ball-Mon · Ball-Dex</title><style>
:root{{--bg:#0f1a30;--card:#16264a;--ink:#f2f4f8;--dim:#a2b2cc}}
*{{box-sizing:border-box}}body{{margin:0;background:radial-gradient(circle at 50% -10%,#24407a,var(--bg) 55%);color:var(--ink);font:15px/1.55 system-ui,sans-serif;padding:22px 14px 50px}}
main{{max-width:1040px;margin:0 auto}}h1{{font:700 30px/1.1 'Courier New',monospace;margin:0}}.lead{{color:var(--dim);max-width:780px;margin:8px 0 6px}}a{{color:#ffd166}}
h2.sec{{font:700 15px 'Courier New',monospace;letter-spacing:2px;color:#ffd166;margin:26px 0 10px;text-transform:uppercase}}
.card{{background:var(--card);border-radius:16px;padding:16px 18px;margin-bottom:16px;border-left:6px solid var(--c)}}
.card header{{display:flex;gap:6px 14px;flex-wrap:wrap;align-items:baseline}}.card h2{{margin:0;font-size:21px}}.tag{{margin:0;color:var(--dim)}}.reg{{margin:0 0 0 auto;color:var(--dim);font-size:13px}}
.pill{{background:var(--c);color:#fff;border-radius:99px;padding:1px 9px;font-weight:700;font-size:12.5px;margin-right:6px}}
.evo{{display:flex;align-items:flex-end;justify-content:center;gap:4px;background:linear-gradient(#f8f4dc,#e4ecc4);border-radius:12px;padding:10px 6px 8px;margin:10px 0;flex-wrap:wrap}}
.evo figure,.leg figure{{margin:0;text-align:center}}.evo img{{width:150px;image-rendering:pixelated;display:block}}
figcaption{{color:#283048;font-size:12.5px;line-height:1.3}}figcaption b{{display:block;font-size:14.5px}}figcaption span{{color:#5a6478}}figcaption small{{color:#8a94a8;font-family:'Courier New',monospace}}
.ar{{font-size:30px;color:#8a94a8;padding-bottom:55px}}
.grid{{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;align-items:start}}.grid p{{margin:0 0 6px}}.mv{{color:#ffd166;font-size:13.5px}}
.side{{display:grid;gap:4px}}.mini{{display:flex;gap:3px;background:#e8eed0;border-radius:8px;padding:3px}}.mini img{{flex:1;min-width:0;max-height:84px;object-fit:contain;image-rendering:pixelated}}.burn{{background:#3d3550}}
.base{{color:var(--dim);font-size:11.5px;margin:8px 0 0}}
.leg{{display:flex;gap:14px;flex-wrap:wrap}}.leg figure{{background:linear-gradient(#fff8dc,#f0e0a8);border-radius:14px;padding:10px 14px;border-bottom:5px solid var(--c)}}.leg figure:last-child{{background:linear-gradient(#3a3050,#1c1830)}}.leg figure:last-child figcaption,.leg figure:last-child b{{color:#e8e0ff}}.leg img{{width:210px;image-rendering:pixelated;display:block}}
@media(max-width:720px){{.grid{{grid-template-columns:1fr}}.evo img{{width:100px}}.ar{{display:none}}.reg{{margin:0}}}}
</style></head><body><main>
<h1>BALL-DEX · NEUSTART</h1>
<p class="lead">Alle Ballmons neu: jede Linie basiert auf einer echten Tuxemon-Entwicklungsreihe, damit die Stufen zusammenpassen, und jede Linie hängt an einer Region und ihrer Geschichte im Ledger. Starter tragen die Farben deines Teams, wilde Ballmons ihr eigenes Gear. Rechts bei jeder Linie: Rückansichten und Burnout-Formen. · <a href="./">← Spiel</a> · <a href="starter.html">Starter im Detail</a></p>
<h2 class="sec">Starter</h2>{groups['Starter']}
<h2 class="sec">Route 1 und Umgebung</h2>{groups['Route 1']}
<h2 class="sec">Route 3 und Portus</h2>{groups['Portus']}
<h2 class="sec">Route 4 und Fornax</h2>{groups['Fornax']}
<h2 class="sec">Route 5 und Glacies</h2>{groups['Glacies']}
<h2 class="sec">Route 6 und Neonis</h2>{groups['Neonis']}
<h2 class="sec">Route 7 und Oleum</h2>{groups['Oleum']}
<h2 class="sec">Legendär</h2><div class="leg">{leg}</div>
<p class="base" style="margin-top:20px">Spiegel-Duo auf derselben Basis (criniotherme). Alle Basis-Sprites: Tuxemon-Projekt, CC BY-SA 4.0. Bearbeitungen ebenfalls CC BY-SA 4.0.</p>
</main></body></html>'''
open('/home/claude/mfhfbhq/ballmon/dex.html','w').write(html);print(len(html),n)
