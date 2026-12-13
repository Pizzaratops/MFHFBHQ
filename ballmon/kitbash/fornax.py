from kit import *
exec(open('wild.py').read().split("R={}")[0].split("from kit import *",1)[1])
FUR=[H('#201818'),H('#ffb060'),H('#fff0c8'),H('#e86a18'),H('#201818')]
R={}
def bandF(im,x0,x1,top,e=2):return band(im,x0,x1,lambda x:top,FUR,ends=e,clip=lambda x,y:op(im,x,y))
spec=[('schraub','nut',8,55,20),('bolz','bolt',15,47,17),('funkbolz','arthrobolt',23,41,16),
('raupe','cataspike',27,40,23),('puppe','puparmor',22,42,16),('falter','weavifly',17,29,22),
('schmied','wrougon',22,33,17),('amboss','allagon',16,40,12),('schlot','embazook',4,19,21),
('kran','boltnu',20,41,13),('kranotaur','exclawvate',4,20,15)]
for k,n,x0,x1,y in spec:
    f,b=load(n);bandF(f,x0,x1,y);R[k]=(f,b)
for k,(f,b) in R.items():f.save(f'w_{k}_f.png');b.save(f'w_{k}_b.png');burnout(f).save(f'w_{k}_x.png')
pv=Image.new('RGBA',(6*66,2*66),(248,248,232,255))
for i,k in enumerate(R):pv.alpha_composite(R[k][0],((i%6)*66,(i//6)*66))
pv.resize((pv.width*3,pv.height*3),Image.NEAREST).save('/tmp/fornax.png')
