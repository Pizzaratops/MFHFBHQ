from kit import *
exec(open('kb2.py').read().split("out={'testi'")[0].split("from kit import *",1)[1])
NAVY=[H('#0e1838'),H('#1e2e64'),H('#30489a'),H('#5a78d0')]   # Kontur, Schatten, Grund, Licht
ORG=[H('#4a2004'),H('#b8520c'),H('#f07a18'),H('#ffb050')]
def shade4(p,pal):
    v=hsv(p)[2]
    return pal[0] if v<.22 else pal[1] if v<.5 else pal[2] if v<.78 else pal[3]
def region(im,box,pred,pal):
    x0,y0,x1,y1=box
    def fx(x,y,p):
        if x0<=x<=x1 and y0<=y<=y1 and pred(p):return shade4(p,pal)
    return remap(im,fx)
green=lambda p:80<hsv(p)[0]<170 and hsv(p)[1]>.2 and hsv(p)[2]>.25
grey=lambda p:hsv(p)[1]<.12 and .2<hsv(p)[2]<.85
white=lambda p:hsv(p)[1]<.12 and hsv(p)[2]>.85
def patchC(im,x,y,big=False):
    pts=[(x+i,y+j) for i in range(6) for j in range(6)]
    for (a,b) in pts:
        e=a in(x,x+5) or b in(y,y+5)
        P(im,[(a,b)],NAVY[0] if e else (NAVY[3] if b==y+1 else NAVY[2]))
    P(im,[(x+2,y+1),(x+3,y+1),(x+1,y+2),(x+1,y+3),(x+2,y+4),(x+3,y+4)],H('#f8f4ea'))
def stripe_helmet(im,box):
    # orange Mittelstreifen auf Navy-Helm: oberste 2 Reihen in der Mitte
    x0,y0,x1,y1=box;cx=(x0+x1)//2
    for x in range(cx-1,cx+2):
        col=[y for y in range(y0,y1+1) if op(im,x,y) and im.getpixel((x,y)) in NAVY[1:]]
        for y in col[:6]:P(im,[(x,y)],ORG[3] if x==cx-1 else ORG[2])

# ===== Feuer/Öl: Glimmzisch -> Qualmback -> Pyrothon (QB) =====
def glimm():
    f,b=load('hissiorite')
    f=region(f,(12,33,28,44),grey,NAVY);b=region(b,(0,0,63,63),grey,NAVY)
    stripe_helmet(f,(12,33,28,44))
    return f,b
def qualm():
    f,b=load('cobarett')
    pts=band(f,13,29,lambda x:28 if 16<x<27 else 29,[NAVY[0],NAVY[3],ORG[2],NAVY[1],NAVY[0]],ends=2,clip=lambda x,y:op(f,x,y))
    knot=[(30,28),(31,28),(30,29),(31,29),(32,29),(30,30),(31,30)]
    t=[(33,28),(34,27),(35,27),(36,26),(33,30),(34,31),(35,31),(36,32),(34,28),(35,28)]
    P(f,knot,NAVY[2]);P(f,[(30,28),(31,28)],NAVY[3]);P(f,t,ORG[2]);P(f,[(34,27),(35,27)],ORG[3])
    outl(f,knot+t,NAVY[0],skip=set(pts))
    band(b,30,48,lambda x:39,[NAVY[0],NAVY[3],ORG[2],NAVY[1],NAVY[0]],ends=2,clip=lambda x,y:op(b,x,y))
    return f,b
def pyro():
    f,b=load('pythonova')
    patchC(f,24,38)
    eyeblack(f,[(12,38),(13,38),(14,38)])
    return f,b

# ===== Wald/Land: Haftling -> Geckatch -> Veloceiver (WR) =====
def glove(im,box):return region(im,box,green,ORG)
def haft():
    f,b=load('anoleaf')
    f=glove(f,(18,36,23,42));f=glove(f,(33,35,38,41))
    eyeblack(f,[(30,33),(31,33),(32,33)])
    return f,b
def geck():
    f,b=load('gectile')
    f=glove(f,(7,37,13,43))
    eyeblack(f,[(12,27),(13,27),(14,27)])
    return f,b
def velo():
    f,b=load('velocitile')
    f=glove(f,(6,23,13,31));f=glove(f,(19,39,25,46))
    # Rückennummer 1 auf dem Bauch
    one=[(29,33),(30,32),(30,33),(30,34),(30,35),(30,36),(30,37),(29,38),(30,38),(31,38)]
    P(f,[(x+1,y) for x,y in one if (x+1,y) not in one],NAVY[1]);P(f,one,NAVY[2])
    eyeblack(f,[(18,20),(19,20)])
    return f,b

# ===== Wasser: Krokolino -> Krokobacker -> Blitzgator (LB) =====
def mouthguard(im,box):return region(im,box,lambda p:hsv(p)[1]<.15 and hsv(p)[2]>.6,ORG)
def wrist(im,xs,y0):
    for x in xs:
        for i,c in enumerate([NAVY[3],NAVY[2],NAVY[1]]):
            if op(im,x,y0+i) and hsv(im.getpixel((x,y0+i)))[2]>.2:P(im,[(x,y0+i)],c)
def kroki():
    f,b=load('kroki')
    f=mouthguard(f,(18,38,32,44))
    eyeblack(f,[(24,32),(25,32)]);eyeblack(f,[(31,32),(32,32)])
    wrist(f,range(20,26),47)
    b=mouthguard(b,(45,33,63,52))
    return f,b
def krokv():
    f,b=load('krokivip')
    f=mouthguard(f,(13,28,23,33))
    wrist(f,range(12,20),45)
    eyeblack(f,[(26,23),(27,23),(28,23)])
    b=mouthguard(b,(40,46,63,63))
    return f,b
def levia():
    f,b=load('leviadile')
    f=mouthguard(f,(8,27,18,34))
    eyeblack(f,[(19,18),(20,18),(21,18)])
    b=mouthguard(b,(28,31,50,45))
    return f,b

out={'glimm':glimm(),'qualm':qualm(),'pyro':pyro(),'haft':haft(),'geck':geck(),'velo':velo(),'kroki':kroki(),'krokv':krokv(),'levia':levia()}
for k,(f,b) in out.items():f.save(f'st_{k}_f.png');b.save(f'st_{k}_b.png');burnout(f).save(f'st_{k}_x.png')
pv=Image.new('RGBA',(3*68,3*66),(248,248,232,255))
for i,(k,(f,b)) in enumerate(out.items()):pv.alpha_composite(f,((i%3)*68,(i//3)*66))
pv.resize((pv.width*4,pv.height*4),Image.NEAREST).save('stpv.png')
