from kit import *
exec(open('kb2.py').read().split("out={'testi'")[0].split("from kit import *",1)[1])
def tint(im,fn):return remap(im,fn)
def football(im,ox,oy):
    # 9x6 Football, Spitzen links/rechts, Naht + Schnürung
    shape={0:range(2,7),1:range(1,8),2:range(0,9),3:range(0,9),4:range(1,8),5:range(2,7)}
    pts=[(ox+x,oy+y) for y,xs in shape.items() for x in xs]
    BR,BL,BD=H('#8a4a1c'),H('#b86c30'),H('#5a2e10')
    S=set(pts)
    for x,y in pts:
        c=BR
        if (x,y-1) not in S or (x-1,y) not in S:c=BL
        if (x,y+1) not in S or (x+1,y) not in S:c=BD
        P(im,[(x,y)],c)
    P(im,[(ox+3,oy+1)],H('#e0a060'))
    P(im,[(ox+2,oy+2),(ox+3,oy+2),(ox+4,oy+2),(ox+5,oy+2),(ox+6,oy+2)],H('#f8f4ea'))
    P(im,[(ox+3,oy+3),(ox+5,oy+3)],H('#f8f4ea'))
    outl_tr(im,pts,H('#2a160a'))
    for q in [(ox+1,oy),(ox+7,oy),(ox+1,oy+5),(ox+7,oy+5),(ox,oy+1),(ox+8,oy+1),(ox,oy+4),(ox+8,oy+4)]:
        if q not in S:P(im,[q],H('#2a160a'))

def hopp():
    f,b=load('squabbit')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if s<.12:return rgb(275,.08+.06*(1-v),v*0.98)   # warmes Lila-Grau
    f,b=tint(f,fx),tint(b,fx)
    football(f,7,33);football(b,3,40)
    eyeblack(f,[(20,24),(21,24)]);eyeblack(f,[(26,24),(27,24)])
    return edge_outline(f,.5),edge_outline(b,.5)

def hardhat(im,cx,top,w=8):
    Y,YL,YD,YO=H('#f2c420'),H('#fff27a'),H('#b88a10'),H('#3a2606')
    pts=[]
    for r in range(5):
        half=w-[4,2,1,0,0][r]
        for x in range(cx-half,cx+half+1):pts.append((x,top+r))
    brim=[(x,top+5) for x in range(cx-w-2,cx+w+3)]
    S=set(pts)
    for x,y in pts:
        c=Y
        if y==top or (x-1,y) not in S:c=YL
        if (x+1,y) not in S or x>cx+w-3:c=YD
        P(im,[(x,y)],c)
    P(im,[(cx,top+1),(cx,top+2),(cx,top+3),(cx,top+4)],YD)   # Mittelrippe
    P(im,[(cx-1,top+1)],YL)
    P(im,brim,Y);P(im,[q for q in brim if q[0]>cx+2],YD)
    outl_tr(im,pts+brim,YO)
    for q in brim:P(im,[(q[0],q[1]+1)],YO)
    return pts
def wuehl():
    f,b=load('taupypus')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if 15<h<50 and s>.3:return rgb(h-6,s*.75,v*.85)   # kühleres Erdbraun
    f,b=tint(f,fx),tint(b,fx)
    hardhat(f,28,6,8)
    # Lampe vorne
    P(f,[(20,9),(21,9),(20,10),(21,10)],H('#fffbe0'));P(f,[(19,9),(19,10),(20,8),(21,8),(20,11),(21,11)],H('#3a2606'))
    # Rücken: Helm oben
    tb=min(y for y in range(64) for x in range(20,40) if op(b,x,y))
    xs=[x for x in range(64) if op(b,x,tb+2)];cx=(min(xs)+max(xs))//2
    hardhat(b,cx,tb-2,7)
    return f,b

def aehr():
    f,b=load('turnipper')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if 60<h<160:  # Blätter -> goldene Ähren
            return rgb(44,.55+.2*(1-v),min(1,v*1.05)) if v>.55 else rgb(36,.7,v*1.1)
        if (h<45 or h>340) and s>.15:return rgb(32,min(.62,s*1.15),min(1,v*1.25))  # Rübenkörper -> Weizen
    f,b=tint(f,fx),tint(b,fx)
    # Körner: dunkle Punkte im Büschel
    for im in(f,b):
        px=im.load()
        for y in range(64):
            for x in range(64):
                if px[x,y][3] and 40<hsv(px[x,y])[0]<50 and hsv(px[x,y])[2]>.8 and (x*3+y*5)%7==0:px[x,y]=H('#a8781c')
    # grünes Armband am Vorderbein
    G,GL,GD=H('#3e9a34'),H('#74cc52'),H('#24621e')
    for x in range(13,21):
        for i,c in enumerate([GL,G,GD]):
            if op(f,x,47+i) and hsv(f.getpixel((x,47+i)))[2]>.2:P(f,[(x,47+i)],c)
    return f,b

def igel():
    f,b=load('tumblequill')
    R,RL,RD=H('#d03030'),H('#f06a5a'),H('#8a1a1a')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if s<.2 and .3<v<.7 and x>30:return RL if v>.55 else R if v>.42 else RD   # graue Weste -> rotes Trikot
    f=tint(f,fx);b=tint(b,lambda x,y,p:(RL if hsv(p)[2]>.55 else R if hsv(p)[2]>.42 else RD) if hsv(p)[1]<.2 and .3<hsv(p)[2]<.7 else None)
    P(f,[(x,40) for x in range(33,41) if op(f,x,40) and hsv(f.getpixel((x,40)))[0]<20],H('#f8f4ea'))
    eyeblack(f,[(21,36),(22,36),(23,36)])
    return f,b

def lion(light):
    f,b=load('criniotherme')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if s<.1 and v>.9:return (H('#fffbe8') if light else H('#c8ff60')) if (x<26 and y<22) else (None if light else H('#5a5470'))
        if s<.15:return None
        if light:
            if h<20 or h>330:return rgb(48,.35,min(1,v*1.25+.15))   # Mähne rot -> weißgold
            if 20<=h<35:return rgb(40,.6,min(1,v*1.2))
            return rgb(46,min(.8,s*.85),min(1,v*1.15))
        else:
            if h<20 or h>330:return rgb(290,.75,v*.75)               # Mähne -> violett-magenta
            if 20<=h<35:return rgb(265,.55,v*.45)
            return rgb(250,.35,v*.42)
    f,b=tint(f,fx),tint(b,fx)
    # Champion-Armband
    C=[H('#fff4b0'),H('#f0c030'),H('#a87810')] if light else [H('#b090ff'),H('#6a40c0'),H('#30185a')]
    for x in range(22,32):
        for i,c in enumerate(C):
            if op(f,x,46+i) and hsv(f.getpixel((x,46+i)))[2]>.15:P(f,[(x,46+i)],c)
    P(f,[(24,46)],H('#ffffff'))
    return f,b

out={'hopp':hopp(),'wuehl':wuehl(),'aehr':aehr(),'igel':igel(),'solaris':lion(True),'eklipse':lion(False)}
for k,(f,b) in out.items():f.save(f'new_{k}_f.png');b.save(f'new_{k}_b.png')
pv=Image.new('RGBA',(3*132,2*66),(248,248,232,255))
for i,(k,(f,b)) in enumerate(out.items()):
    X,Y=(i%3)*132,(i//3)*66;pv.alpha_composite(f,(X,Y));pv.alpha_composite(b,(X+66,Y))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('pv3.png')
