from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
HAF=[H('#0e2050'),H('#7ab4f4'),H('#f8f8f0'),H('#2f6fd0'),H('#0e2050')]
FUR=[H('#201818'),H('#ffb060'),H('#fff0c8'),H('#e86a18'),H('#201818')]
OV={'sturm':12,'kaihai':None,'falter':None,'funkbolz':44,'schraub':34,'kranotaur':None,'floss':22}
def toprow(im,x0=0,x1=64):
    for y in range(64):
        if sum(1 for x in range(x0,x1) if op(im,x,y))>=6:return y
    return 20
SETS=[(['moew','kreisch','sturm','muschel','schere','floss','woge','tint'],HAF),(['schraub','bolz','funkbolz','raupe','puppe','schmied','amboss','schlot','kran','kranotaur','falter'],FUR)]
out=[]
for ks,col in SETS:
    for k in ks:
        fn=f'w_{k}_b.png';b=Image.open(fn+'.bak').convert('RGBA')
        if not hasattr(b,'_orig'):pass
        y=OV.get(k,toprow(b)+4)
        if y is None:out.append(b);continue
        band(b,0,63,lambda x,y=y:y,col,ends=0,clip=lambda x,yy,b=b:op(b,x,yy))
        b.save(fn);out.append(b)
pv=Image.new('RGBA',(66*10,132),(248,248,232,255))
for i,b in enumerate(out):pv.alpha_composite(b,((i%10)*66,(i//10)*66))
pv.resize((pv.width*2,pv.height*2),Image.NEAREST).save('/tmp/backs2.png')
