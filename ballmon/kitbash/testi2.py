from kit import *
f,b=load('devidin')
ORA=(248,160,40,255)
def isred(p):h,s,v=hsv(p);return (h<15 or h>340) and s>.5
def isyel(p):h,s,v=hsv(p);return 42<h<62 and s>.5
def crest(x,y):return x>=30 and y<=31
S1,S2=H('#5c2a0a'),H('#8a4012')
def fx(x,y,p):
    if isred(p) and not crest(x,y):
        if (x,y) in ((14,36),(26,36),(27,36)):return H('#2a1a12')   # Pupillen
        return S1 if hsv(p)[2]<.7 else S2
    if isyel(p):return ORA
f=remap(f,fx)
# Tiger-Streifen (spitz zulaufend, ab Rückenlinie)
def stripe(im,x,y,dirx=0,n=5):
    pts=[]
    for i in range(n):
        xx=x+(dirx*i)//2
        if i<2:pts+=[(xx,y+i),(xx+1,y+i)]
        else:pts.append((xx+ (1 if i>=3 else 0),y+i))
    core=[q for q in pts if op(im,*q)]
    P(im,core,S1)
    P(im,[(q[0]-1,q[1]) for q in core if op(im,q[0]-1,q[1]) and im.getpixel((q[0]-1,q[1]))==ORA or False],S2)
for sx,sy in((37,30),(42,29),(47,30),(52,32)):stripe(f,sx,sy,0,5)
P(f,[(56,21),(57,21),(57,22)],S1);P(f,[(53,16),(54,16),(54,17)],S1);P(f,[(58,27),(59,27),(59,28)],S1)
# --- Stirnband mit Ninja-Platte ---
O,SH,BA,LI=H('#141a3a'),H('#24326e'),H('#3554b0'),H('#7092e8')
allb=[]
for x in range(12,30):
    end=x in(12,13,29)
    rows=[(28,O),(29,SH if end else LI),(30,SH if end else BA),(31,SH),(32,O)]
    for y,c in rows:P(f,[(x,y)],c);allb.append((x,y))
# Platte
PO,PL,PM,PD,PS=H('#2a3442'),H('#f4f8fc'),H('#c4ceda'),H('#8694a6'),H('#ffffff')
for y in range(27,34):
    for x in range(16,23):
        edge=x in(16,22) or y in(27,33)
        c=PO if edge else (PD if (x==21 or y==32) else (PL if (y==28 or x==17) else PM))
        P(f,[(x,y)],c)
P(f,[(17,28)],PS)
BR,BL=H('#7a4418'),H('#a8662c')
P(f,[(19,29),(18,30),(19,31)],BR);P(f,[(20,29),(20,31)],BL);P(f,[(21,30)],BR) if False else None
P(f,[(18,30)],BR);P(f,[(19,30),(20,30)],H('#fbf4e8'))
# Knoten + Bänder nach hinten
knot=[(30,28),(31,28),(30,29),(31,29),(32,29),(30,30),(31,30),(30,31),(31,31)]
rA=[(33,28),(34,27),(35,27),(36,26),(37,26),(38,25),(33,27),(34,26),(35,26),(36,25),(37,25),(39,24)]
rB=[(33,30),(34,30),(35,31),(36,31),(37,32),(33,31),(34,31),(35,32),(36,32),(38,33),(37,33)]
P(f,knot,BA);P(f,[(30,28),(31,28)],LI);P(f,[(30,31),(31,31),(32,29)],SH)
P(f,rA,BA);P(f,[(33,27),(34,26),(35,26),(36,25),(37,25)],LI)
P(f,rB,SH);P(f,[(33,30),(34,30),(35,31),(36,31)],BA)
S=set(knot+rA+rB+allb)
for x,y in knot+rA+rB:
    for dx,dy in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1)):
        q=(x+dx,y+dy)
        if q not in S and not (16<=q[0]<=22 and 27<=q[1]<=33):P(f,[q],O)
f=edge_outline(f)
f.save('t2_f.png')
