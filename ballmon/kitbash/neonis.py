from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
NE=[H('#1a0828'),H('#ff6ad8'),H('#f8f8ff'),H('#30d8f0'),H('#1a0828')]
R={}
spec=[('elster','corvix',(26,36,9)),('greif','gryfix',(20,34,12)),('flatter','noctula',(22,36,25)),('schwinge','noctalo',(23,33,20)),
('lockfisch','fluoresfin',None),('laterne','incandesfin',None),('tiefsee','lightmare',None),('taube','pairagrin',(17,30,19)),('kauz','pairagrim',None),
('bitpferd','virware',(22,40,13)),('trojaner','trojerror',(18,46,14)),('natter','masknake',None)]
def tr(im):
    for yy in range(64):
        if sum(1 for x in range(64) if op(im,x,yy))>=6:return yy
    return 20
for k,n,bd in spec:
    f,b=load(n)
    if bd:
        x0,x1,y=bd;band(f,x0,x1,lambda x,y=y:y,NE,ends=2,clip=lambda x,yy,f=f:op(f,x,yy))
        band(b,0,63,lambda x,t=tr(b)+8:t,NE,ends=0,clip=lambda x,yy,b=b:op(b,x,yy))
    R[k]=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
pv=Image.new('RGBA',(12*66,132),(248,248,232,255))
for i,k in enumerate(R):pv.alpha_composite(R[k][0],(i*66,0));pv.alpha_composite(R[k][1],(i*66,66))
pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('/tmp/neonis.png')
