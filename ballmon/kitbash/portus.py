from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
HAF=[H('#0e2050'),H('#7ab4f4'),H('#f8f8f0'),H('#2f6fd0'),H('#0e2050')]
NV=[H('#0e1838'),H('#1e2e64'),H('#30489a'),H('#5a78d0')]
R={}
def bandF(im,x0,x1,top,e=2):return band(im,x0,x1,lambda x:top,HAF,ends=e,clip=lambda x,y:op(im,x,y))
f,b=load('elofly');bandF(f,14,39,16);R['moew']=(f,b)
f,b=load('elowind');bandF(f,21,43,17);R['kreisch']=(f,b)
f,b=load('elostorm');bandF(f,33,57,4);R['sturm']=(f,b)
f,b=load('sheye');bandF(f,16,48,31);R['muschel']=(f,b)
f,b=load('shrab');bandF(f,20,48,32);R['schere']=(f,b)
f,b=load('dollfin');bandF(f,3,42,24);R['floss']=(f,b)
f,b=load('bigfin');bandF(f,5,46,25);R['woge']=(f,b)
f,b=load('sharpfin');eyeblack(f,[(26,16),(27,16),(28,16)]);R['kaihai']=(f,b)
f,b=load('squink');bandF(f,26,48,8);R['tint']=(f,b)
f,b=load('hectapod')
def cap(x,y,p):
    h_,s,v=hsv(p)
    if (h_>280 or h_<15) and s>.25 and y<34:return shade4(p,NV)
f=remap(f,cap);b=remap(b,cap)
for x in range(20,60):
    for yy,c in((29,H('#f8f8f0')),(30,H('#c8ccd4'))):
        if op(f,x,yy) and hsv(f.getpixel((x,yy)))[0]>200 and hsv(f.getpixel((x,yy)))[1]>.2:P(f,[(x,yy)],c)
P(f,[(40,14),(41,14),(40,15),(41,15)],H('#f0c030'));P(f,[(42,14)],H('#fff090'))
R['kraken']=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
ks=list(R);pv=Image.new('RGBA',(5*66,2*66),(248,248,232,255))
for i,k in enumerate(ks):pv.alpha_composite(R[k][0],((i%5)*66,(i//5)*66))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('portus.png')
