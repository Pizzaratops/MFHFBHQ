from PIL import Image
import base64,io,json
KB='/tmp/kb/';TUX='/tmp/tux/mods/tuxemon/gfx/sprites/battle/'
ROWS=[('glimm','st','hissiorite'),('haft','st','anoleaf'),('kroki','st','kroki'),('solaris','new','criniotherme'),('eklipse','new','criniotherme'),
('spaeh','w','flacono'),('schotter','w','rockitten'),('kiesel','w','grintot'),('hopp','w','squabbit'),('igel','w','tumblequill'),('puste','w','dandicub'),
('qualm','st','cobarett'),('pyro','st','pythonova'),('geck','st','gectile'),('velo','st','velocitile'),('krokv','st','krokivip'),('levia','st','leviadile'),
('kraeh','w','corvix'),('uhu','w','gryfix'),('geroell','w','rockat'),('ameth','w','jemuar'),('glut','w','grinflare'),('erz','w','grintrock'),('punt','w','rabbitosaur'),('lasso','w','tumbledillo'),('zahn','w','dandylion'),('gams','w','caper'),('gipfel','w','crankus'),('moew','w','elofly'),('kreisch','w','elowind'),('sturm','w','elostorm'),('muschel','w','sheye'),('schere','w','shrab'),('floss','w','dollfin'),('woge','w','bigfin'),('kaihai','w','sharpfin'),('tint','w','squink'),('kraken','w','hectapod'),('schraub','w','nut'),('bolz','w','bolt'),('funkbolz','w','arthrobolt'),('raupe','w','cataspike'),('puppe','w','puparmor'),('falter','w','weavifly'),('schmied','w','wrougon'),('amboss','w','allagon'),('schlot','w','embazook'),('kran','w','boltnu'),('kranotaur','w','exclawvate'),('welpe','w','eskipup'),('frosthund','w','houndice'),('frostaffe','w','chillimp'),('yeti','w','snowrilla'),('adler','w','eaglace'),('nordwolf','w','wolffsky'),('frack','w','tux'),('tannfrost','w','conifrost'),('elster','w','corvix'),('greif','w','gryfix'),('flatter','w','noctula'),('schwinge','w','noctalo'),('lockfisch','w','fluoresfin'),('laterne','w','incandesfin'),('tiefsee','w','lightmare'),('taube','w','pairagrin'),('kauz','w','pairagrim'),('bitpferd','w','virware'),('trojaner','w','trojerror'),('natter','w','masknake'),('splitter','w','selket'),('koloss','w','selmatek'),('schere','w','dune_pincher'),('bauer','w','pawsand'),('turm','w','rooksand'),('molch','w','agnite'),('glutdrache','w','agnigon'),('inferndon','w','agnidon'),('revolver','w','komodraw'),('duell','w','komoduel'),('teer','w','tarpeur'),('sphinx','w','pyraminx'),('dschinn','w','djinnbo')]
A=Image.new('RGBA',(176,64*len(ROWS)),(0,0,0,0))
for i,(k,pre,tux) in enumerate(ROWS):
    f=Image.open(f'{KB}{pre}_{k}_f.png');b=Image.open(f'{KB}{pre}_{k}_b.png')
    sh=Image.open(TUX+tux+'-sheet.png').convert('RGBA')
    A.paste(f,(0,i*64));A.paste(b,(64,i*64));A.paste(sh.crop((0,64,48,88)),(128,i*64))
A.save('atlas.png',optimize=True)
bio=io.BytesIO();A.save(bio,'PNG',optimize=True);uri='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
print('atlas bytes',len(bio.getvalue()))
keys=[r[0] for r in ROWS]
js=open('dex_tpl.js').read().replace('__ATLAS__',uri).replace('__KEYS__',json.dumps(keys))
open('dexblock.js','w').write(js)
