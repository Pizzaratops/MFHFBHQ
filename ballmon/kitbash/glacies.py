from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
NL=[H('#0e3030'),H('#7af0c8'),H('#f8f8f0'),H('#28b890'),H('#0e3030')]
R={}
def bandF(im,x0,x1,top,e=2):return band(im,x0,x1,lambda x:top,NL,ends=e,clip=lambda x,y:op(im,x,y))
spec=[('welpe','eskipup',18,31,31),('frosthund','houndice',7,22,28),('frostaffe','chillimp',21,41,19),('yeti','snowrilla',12,36,8),
('adler','eaglace',4,14,29),('nordwolf','wolffsky',12,32,15),('frack','tux',18,40,10),('tannfrost','conifrost',22,40,19)]
for k,n,x0,x1,y in spec:
    f,b=load(n);bandF(f,x0,x1,y)
    def tr(im):
        for yy in range(64):
            if sum(1 for x in range(64) if op(im,x,yy))>=6:return yy
        return 20
    bb=b.copy();band(bb,0,63,lambda x,t=tr(b)+4:t,NL,ends=0,clip=lambda x,yy,bb=bb:op(bb,x,yy))
    R[k]=(f,bb)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
pv=Image.new('RGBA',(8*66,132),(248,248,232,255))
for i,k in enumerate(R):pv.alpha_composite(R[k][0],(i*66,0));pv.alpha_composite(R[k][1],(i*66,66))
pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('/tmp/glacies.png')
