from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
R={}
f,b=load('caper');band(f,15,37,lambda x:16,RED,ends=2,clip=lambda x,y:op(f,x,y));eyeblack(f,[(18,30),(19,30)]);eyeblack(f,[(27,30),(28,30)]);band(b,14,50,lambda x:24,RED,ends=2,clip=lambda x,y:op(b,x,y));R['gams']=(edge_outline(f,.45),edge_outline(b,.45))
f,b=load('crankus');band(f,7,24,lambda x:25,RED,ends=1,clip=lambda x,y:op(f,x,y));eyeblack(f,[(12,38),(13,38),(14,38)]);band(b,34,60,lambda x:37,RED,ends=1,clip=lambda x,y:op(b,x,y));R['gipfel']=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
pv=Image.new('RGBA',(4*66,66),(248,248,232,255))
for i,k in enumerate(R):pv.alpha_composite(R[k][0],(i*132,0));pv.alpha_composite(R[k][1],(i*132+66,0))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('goat.png')
