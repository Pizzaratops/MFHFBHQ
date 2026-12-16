from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
OL=[H('#2a1408'),H('#f89020'),H('#f8d048'),H('#f89020'),H('#2a1408')]
R={}
spec=[('splitter','selket',None),('koloss','selmatek',(12,30,28)),('schere','dune_pincher',(14,42,27)),('bauer','pawsand',(22,35,25)),('turm','rooksand',(14,50,18)),
('molch','agnite',(17,29,12)),('glutdrache','agnigon',(22,34,14)),('inferndon','agnidon',(6,20,20)),('revolver','komodraw',(16,36,7)),('duell','komoduel',(16,42,9)),
('teer','tarpeur',(14,46,32)),('sphinx','pyraminx',None),('dschinn','djinnbo',(18,34,19))]
def tr(im):
    for yy in range(64):
        if sum(1 for x in range(64) if op(im,x,yy))>=6:return yy
    return 20
for k,n,bd in spec:
    f,b=load(n)
    if bd:
        x0,x1,y=bd;band(f,x0,x1,lambda x,y=y:y,OL,ends=2,clip=lambda x,yy,f=f:op(f,x,yy))
        band(b,0,63,lambda x,t=tr(b)+8:t,OL,ends=0,clip=lambda x,yy,b=b:op(b,x,yy))
    R[k]=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
pv=Image.new('RGBA',(13*66,132),(248,248,232,255))
for i,k in enumerate(R):pv.alpha_composite(R[k][0],(i*66,0));pv.alpha_composite(R[k][1],(i*66,66))
pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('/tmp/oleum.png')
