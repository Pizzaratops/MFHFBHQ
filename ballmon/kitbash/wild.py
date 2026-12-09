from kit import *
exec(open('kb3.py').read().split("out={'hopp'")[0].split("from kit import *",1)[1])
exec(open('starters.py').read().split("# ===== Feuer")[0].split("exec(open('kb2.py')",1)[1].split('\n',1)[1])
def tape(im,box,rows,cols=(H('#f4f4ec'),H('#c8c8c0'))):
    x0,x1=box
    for i,y in enumerate(rows):
        for x in range(x0,x1+1):
            if op(im,x,y) and hsv(im.getpixel((x,y)))[2]>.25:P(im,[(x,y)],cols[0] if i%2==0 else cols[1])
RED=[H('#4a0e10'),H('#f05a50'),H('#f8f6ee'),H('#c42a2a'),H('#4a0e10')]
def tee(im,cx,top):
    O,A,B,C=H('#4a2004'),H('#ffb050'),H('#f07a18'),H('#b8520c')
    pts=[(cx-1,top),(cx,top),(cx+1,top),(cx,top+1),(cx,top+2),(cx-1,top+3),(cx,top+3),(cx+1,top+3),(cx-2,top+4),(cx-1,top+4),(cx,top+4),(cx+1,top+4),(cx+2,top+4)]
    P(im,pts,B);P(im,[(cx-1,top),(cx-1,top+3),(cx-2,top+4)],A);P(im,[(cx+1,top+3),(cx+2,top+4),(cx+1,top)],C);outl_tr(im,pts,O)
def s(n):return load(n)
R={}
# Eulen-Linie (Wind, Safety)
f,b=s('flacono');eyeblack(f,[(34,25),(35,25),(36,25)]);tape(f,(26,41),[45,46]);R['spaeh']=(f,b)
f,b=s('corvix');eyeblack(f,[(29,20),(30,20)]);eyeblack(f,[(36,20),(37,20)]);football(f,28,46);R['kraeh']=(f,b)
f,b=s('gryfix');eyeblack(f,[(25,23),(26,23),(27,23)]);eyeblack(f,[(37,23),(38,23),(39,23)]);football(f,20,50);R['uhu']=(f,b)
# Gestein-Linie (Erde, Lineman)
f,b=s('grintot');eyeblack(f,[(24,34),(25,34)]);eyeblack(f,[(32,35),(33,35),(34,35)]);tape(f,(6,18),[40,42]);R['kiesel']=(f,b)
f,b=s('grinflare');eyeblack(f,[(21,31),(22,31),(23,31)]);eyeblack(f,[(29,31),(30,31),(31,31)]);tape(f,(4,18),[47,49]);R['glut']=(f,b)
f,b=s('grintrock');eyeblack(f,[(22,31),(23,31),(24,31)]);eyeblack(f,[(30,31),(31,31),(32,31)]);tape(f,(4,18),[47,49]);R['erz']=(f,b)
# Katzen-Linie (Erde, Runningback)
f,b=s('rockitten');eyeblack(f,[(24,34),(25,34)]);eyeblack(f,[(32,34),(33,34)]);R['schotter']=(f,b)
f,b=s('rockat');pts=band(f,40,53,lambda x:10,RED,ends=1,clip=lambda x,y:op(f,x,y));eyeblack(f,[(45,22),(46,22),(47,22)]);band(b,18,56,lambda x:26,RED,ends=2,clip=lambda x,y:op(b,x,y));R['geroell']=(f,b)
f,b=s('jemuar');pts=band(f,30,50,lambda x:12,RED,ends=1,clip=lambda x,y:op(f,x,y) and hsv(f.getpixel((x,y)))[0]<200 or (op(f,x,y) and hsv(f.getpixel((x,y)))[1]<.2));eyeblack(f,[(33,23),(34,23)]);eyeblack(f,[(41,23),(42,23)]);band(b,22,46,lambda x:37,RED,ends=1,clip=lambda x,y:op(b,x,y));R['ameth']=(f,b)
# Hasen-Linie (Normal, Kicker)
R['hopp']=hopp()
f,b=s('rabbitosaur');lil=lambda x,y,p:rgb(275,.08+.06*(1-hsv(p)[2]),hsv(p)[2]*.98) if hsv(p)[1]<.12 else None;f,b=remap(f,lil),remap(b,lil);tee(f,30,2);tee(b,31,0);eyeblack(f,[(23,16),(24,16),(25,16)]);eyeblack(f,[(33,16),(34,16),(35,16)]);f=edge_outline(f,.5);R['punt']=(f,edge_outline(b,.5))
# Igel-Linie (Normal, Linebacker, Vertrauen)
R['igel']=igel()
f,b=s('tumbledillo')
f=remap(f,lambda x,y,p:(RED[1] if hsv(p)[2]>.5 else RED[3] if hsv(p)[2]>.3 else RED[0]) if 24<=x<=48 and 22<=y<=40 and hsv(p)[1]<.25 and .15<hsv(p)[2]<.7 else None)
eyeblack(f,[(5,45),(6,45),(7,45)]);b=remap(b,lambda x,y,p:(RED[1] if hsv(p)[2]>.5 else RED[3] if hsv(p)[2]>.3 else RED[0]) if 12<=x<=46 and 38<=y<=63 and hsv(p)[1]<.25 and .15<hsv(p)[2]<.7 else None);R['lasso']=(f,b)
# Pusteblume (Wald, Returner)
f,b=s('dandicub');eyeblack(f,[(30,34),(31,34),(32,34)]);R['puste']=(f,b)
f,b=s('dandylion');eyeblack(f,[(24,25),(25,25)]);eyeblack(f,[(31,25),(32,25)]);tape(f,(28,35),[39,40],(H('#f4f4ec'),H('#3e9a34')));R['zahn']=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
ks=list(R);pv=Image.new('RGBA',(5*66,4*66),(248,248,232,255))
for i,k in enumerate(ks):pv.alpha_composite(R[k][0],((i%5)*66,(i//5)*66))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('wpv.png');print(ks)
