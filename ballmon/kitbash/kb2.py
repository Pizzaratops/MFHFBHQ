from kit import *
def outl(im,pts,c,skip=()):
    S=set(pts)
    for x,y in pts:
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            q=(x+dx,y+dy)
            if q not in S and q not in skip:
                if not op(im,*q) or True:P(im,[q],c)
def outl_tr(im,pts,c):
    S=set(pts)
    for x,y in pts:
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            q=(x+dx,y+dy)
            if q not in S and not op(im,*q):P(im,[q],c)
def shade(im,pts,dark,base,light,hi=None):
    S=set(pts)
    for x,y in pts:
        up=(x,y-1) not in S or (x-1,y) not in S
        dn=(x,y+1) not in S or (x+1,y) not in S
        P(im,[(x,y)],light if up and not dn else dark if dn and not up else base)
    if hi:P(im,[hi],H('#ffffff'))
def band(im,x0,x1,top,cols,ends=2,clip=None):
    """horizontaler Stoffstreifen, top(x)->y; cols=[outline,row1,row2,...,outline]; Enden dunkler"""
    pts=[]
    for x in range(x0,x1+1):
        y0=top(x)
        for i,c in enumerate(cols):
            y=y0+i
            if clip and not clip(x,y):continue
            if 0<i<len(cols)-1 and (x-x0<ends or x1-x<ends):c=cols[-2]
            P(im,[(x,y)],c);pts.append((x,y))
    return pts
def isred(p):h,s,v=hsv(p);return (h<15 or h>340) and s>.5
def isyel(p):h,s,v=hsv(p);return 42<h<62 and s>.5
NO,NSH,NBA,NLI=H('#141a3a'),H('#24326e'),H('#3554b0'),H('#7092e8')
INK,INK2=H('#18161c'),H('#3a3640')
def eyeblack(im,pts):P(im,pts,INK);P(im,pts[:1],INK2)

# ================= TESTI =================
def testi():
    exec(open('testi2.py').read().replace("f.save('t2_f.png')",""),g:={})
    f=g['f']
    _,b=load('devidin')
    ORA=(248,160,40,255);S1,S2=H('#5c2a0a'),H('#8a4012')
    def bx(x,y,p):
        if isyel(p):return ORA
        if isred(p) and x>28:return S1 if hsv(p)[2]<.7 else S2
    b=remap(b,bx)
    pts=band(b,31,61,lambda x:43 if 34<x<58 else 44,[NO,NLI,NBA,NSH,NO],ends=3,clip=lambda x,y:op(b,x,y))
    knot=[(43,42),(44,42),(45,42),(43,43),(44,43),(45,43),(43,44),(44,44),(45,44),(44,45)]
    t1=[(43,46),(42,47),(42,48),(41,49),(41,50),(44,46),(43,47),(43,48),(42,49)]
    t2=[(46,46),(46,47),(47,48),(47,49),(48,50),(45,46),(45,47),(46,48)]
    P(b,knot,NBA);P(b,[(43,42),(44,42)],NLI);P(b,t1,NBA);P(b,[(42,47),(42,48),(41,49)],NLI);P(b,t2,NSH)
    outl(b,knot+t1+t2,NO,skip=set(pts))
    return f,edge_outline(b)

# ================= TATZBÄR =================
def leaf(im,ox,oy,flip=False):
    shape={0:[4,5],1:[2,3,4,5],2:[1,2,3,4,5],3:[0,1,2,3,4],4:[0,1,2,3],5:[0,1,2],6:[0,1],7:[0]}
    pts=[(ox+(-dx if flip else dx),oy+dy) for dy,xs in shape.items() for dx in xs]
    GD,G,GL,GH=H('#1f5a1c'),H('#3e9a34'),H('#74cc52'),H('#b8ee88')
    S=set(pts)
    for x,y in pts:
        sx=-1 if flip else 1
        a=(x-sx,y) in S and (x,y-1) in S
        c=G
        if (x,y-1) not in S or (x-sx,y) not in S:c=GL
        if (x,y+1) not in S or (x+sx,y) not in S:c=H('#2c7428') if c==G else c
        P(im,[(x,y)],c)
    # Mittelrippe
    rib=[(ox+(-d if flip else d),oy+7-d) for d in range(1,5)]
    P(im,[q for q in rib if q in S],GH)
    stem=[(ox,oy+8),(ox,oy+9)];P(im,stem,H('#5a3a1a'))
    outl_tr(im,pts+stem,GD)
    for q in stem:
        for dx in(-1,1):
            r=(q[0]+dx,q[1])
            if not op(im,*r):P(im,[r],GD)
    return pts
def tatz():
    f,b=load('urcine')
    # Trikot statt weißem Bauchfleck
    J,JL,JD,JO=H('#3e9a34'),H('#6cc04c'),H('#2a6e26'),H('#174016')
    jer=[]
    def fx(x,y,p):
        h,s,v=hsv(p)
        if 40<=y<=57 and 26<=x<=37 and s<.12 and v>.9:jer.append((x,y))
    remap(f,fx)
    S=set(jer)
    for x,y in jer:
        c=J
        if (x-1,y) not in S:c=JL
        if (x+1,y) not in S or (x,y+1) not in S:c=JD
        P(f,[(x,y)],c)
    seven=[(27,45),(28,45),(29,45),(30,45),(30,46),(29,47),(29,48),(28,49),(28,50)]
    P(f,[(x+1,y+1) for x,y in seven if (x+1,y+1) in S and (x+1,y+1) not in seven],JO);P(f,seven,H('#fbfbf2'))
    leaf(f,30,13)
    eyeblack(f,[(21,35),(22,35),(23,35)]);eyeblack(f,[(35,35),(36,35),(37,35)])
    leaf(b,24,9,flip=True)
    return f,b

# ================= FLECKFLITZ =================
def fleck():
    f,b=load('babysnitch')
    BL,BLD,BLL,BLO=H('#2f6fd0'),H('#1c3f86'),H('#7ab4f4'),H('#0e2050')
    def fx(x,y,p):
        h,s,v=hsv(p)
        if 70<h<160 and s>.2:return BL if v>.3 else BLD
    f=remap(f,fx);b=remap(b,fx)
    def cuff(im,xs,y0):
        pts=[]
        for x in xs:
            if not op(im,x,y0+1):continue
            for i,c in enumerate([BLL,BL,BLD]):P(im,[(x,y0+i)],c);pts.append((x,y0+i))
        # Ränder: Kontur bleibt dunkel
        for x,y in pts:
            for dx in(-1,1):
                q=(x+dx,y)
                if (q not in pts) and op(im,*q) and hsv(im.getpixel(q))[2]<.25:P(im,[q],BLO)
        P(im,[(min(xs)+1,y0)],H('#ffffff'))
        return pts
    cuff(f,range(16,21),43);cuff(f,range(25,30),45)
    def tip(x,y,p):
        h,s,v=hsv(p)
        if x>=55 and y<=20 and s>.3:return BLL if v>.85 else BL if v>.6 else BLD
    f=remap(f,tip)
    # Rücken: Schweißband am sichtbaren Vorderbein? -> Schwanzspitze blau
    def tipb(x,y,p):
        h,s,v=hsv(p)
        if x<=6 and y>=44 and s>.3:return BLL if v>.85 else BL if v>.6 else BLD
    b=remap(b,tipb)
    return f,b

# ================= SPATZBACK =================
def spatz():
    f,b=load('birdee')
    RO,RL,RB,W=H('#4a0e10'),H('#f05a50'),H('#c42a2a'),H('#f8f6ee')
    top=lambda x:{11:37,12:36,13:35,14:35,15:34,16:34,17:33,18:33,19:33,20:32,21:32,22:32}.get(x,32)
    pts=band(f,11,22,top,[RO,RL,W,RB,RO],ends=1,clip=lambda x,y:op(f,x,y) or y>=top(x))
    knot=[(23,31),(24,31),(23,32),(24,32),(25,32),(23,33),(24,33)]
    t1=[(26,31),(27,30),(28,30),(29,29),(26,30),(27,29),(28,29),(30,28)]
    t2=[(26,33),(27,33),(28,34),(29,34),(26,34),(27,34),(30,35)]
    P(f,knot,RB);P(f,[(23,31),(24,31)],RL);P(f,t1,RB);P(f,[(26,30),(27,29),(28,29)],RL);P(f,t2,H('#9a1e20'))
    outl(f,knot+t1+t2,RO,skip=set(pts))
    eyeblack(f,[(17,40),(18,40)])
    # Rücken: Band um den Hinterkopf
    ptsb=band(b,28,40,lambda x:35 if x<36 else 36,[RO,RL,W,RB,RO],ends=1,clip=lambda x,y:op(b,x,y))
    kb=[(40,34),(41,34),(41,35),(42,35),(41,36),(42,36)];tb=[(43,36),(44,37),(43,37),(45,38),(44,38)]
    P(b,kb,RB);P(b,tb,RB);P(b,[(40,34),(41,34)],RL);outl(b,kb+tb,RO,skip=set(ptsb))
    return f,b

def burnout(im,eyes=None):
    def fx(x,y,p):
        h,s,v=hsv(p)
        if eyes and eyes(x,y) and s<.15 and v>.85:return H('#ff3a3a')
        if s<.15 and v>.85:return rgb(265,.08,.62)
        if (h<15 or h>340) and s>.5 and v>.5:return rgb(5,.95,1) if v>.8 else rgb(355,.9,.7)
        nh=h*.15+265*.85 if s>.2 else 265
        return rgb(nh,min(.45,s*.5+.1),v*.55)
    return remap(im,fx)

out={'testi':testi(),'tatz':tatz(),'fleck':fleck(),'spatz':spatz()}
tf,tb=out['testi'];out['testi_burn']=(burnout(tf,lambda x,y:x<30 and 33<y<41),burnout(tb))
for k,(f,b) in out.items():f.save(f'new_{k}_f.png');b.save(f'new_{k}_b.png')
pv=Image.new('RGBA',(5*132,66),(248,248,232,255))
for i,(k,(f,b)) in enumerate(out.items()):pv.alpha_composite(f,(i*132,0));pv.alpha_composite(b,(i*132+66,0))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('pv.png')
