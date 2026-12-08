from PIL import Image
import colorsys
B='/tmp/tux/mods/tuxemon/gfx/sprites/battle/'
def load(n):
    s=Image.open(B+n+'-sheet.png').convert('RGBA');return s.crop((0,0,64,64)),s.crop((64,0,128,64))
def hsv(p):
    r,g,b=p[:3];h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);return h*360,s,v
def rgb(h,s,v):
    r,g,b=colorsys.hsv_to_rgb((h%360)/360,max(0,min(1,s)),max(0,min(1,v)));return (round(r*255),round(g*255),round(b*255),255)
def H(c):c=c.lstrip('#');return tuple(int(c[i:i+2],16) for i in (0,2,4))+(255,)
def op(im,x,y):return 0<=x<im.width and 0<=y<im.height and im.getpixel((x,y))[3]>0
def remap(im,fn):
    im=im.copy();px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x,y][3]>0:
                r=fn(x,y,px[x,y])
                if r:px[x,y]=r
    return im
def P(im,pts,c):
    px=im.load()
    for x,y in pts:
        if 0<=x<im.width and 0<=y<im.height:px[x,y]=c
def edge_outline(im,dark=.42,keep=()):
    """FireRed-artige Kontur: äußerster Pixelring wird zur dunklen, farbigen Version seiner Nachbarn."""
    src=im.copy();px=im.load();sp=src.load();W,Hh=im.size
    for y in range(Hh):
        for x in range(W):
            if sp[x,y][3]==0 or (x,y) in keep:continue
            nb=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
            if any(not(0<=a<W and 0<=b<Hh) or sp[a,b][3]==0 for a,b in nb):
                # Farbton aus innerem Nachbarn
                inn=[sp[a,b] for a,b in nb if 0<=a<W and 0<=b<Hh and sp[a,b][3]>0]
                base=max(inn+[sp[x,y]],key=lambda p:hsv(p)[1]*hsv(p)[2])
                h,s,v=hsv(base)
                px[x,y]=rgb(h,min(1,s*1.1+.15),min(v*dark,.42)) if s>.12 else rgb(h,s,min(v*dark,.3))
    return im
def stroke_outline(im,pts,c):
    s=set(pts);px=im.load()
    for x,y in pts:
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            q=(x+dx,y+dy)
            if q not in s and 0<=q[0]<im.width and 0<=q[1]<im.height and px[q][3]==0:px[q]=c
