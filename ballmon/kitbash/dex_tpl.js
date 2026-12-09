/* ---------- Monster-Sprites (Ball-Dex-Neustart, Tuxemon-Kitbash, CC BY-SA 4.0) ---------- */
const AK=__KEYS__,ATLAS=new Image(),SPRQ=[];let SPR_OK=false;
function sprFrom(k,burn){const c=mk(64,64);c.back=mk(64,64);c.icon=mk(48,24);c.idx=AK.indexOf(k);c.burn=!!burn;SPRQ.push(c);if(SPR_OK)paintSpr(c);return c}
function rgb2hsv(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]}
function hsv2rgb(h,s,v){s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let r,g,b;[r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return[Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)]}
function burnCanvas(cv){const g=cv.getContext('2d'),im=g.getImageData(0,0,cv.width,cv.height),d=im.data;
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const[h,s,v]=rgb2hsv(d[i],d[i+1],d[i+2]);let o;
    if(s<.15&&v>.85)o=hsv2rgb(265,.08,.62);else if((h<15||h>340)&&s>.5&&v>.5)o=v>.8?hsv2rgb(5,.95,1):hsv2rgb(355,.9,.7);
    else o=hsv2rgb(s>.2?h*.15+265*.85:265,Math.min(.45,s*.5+.1),v*.55);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}g.putImageData(im,0,0)}
function paintSpr(c){const y=c.idx*64;c.getContext('2d').drawImage(ATLAS,0,y,64,64,0,0,64,64);c.back.getContext('2d').drawImage(ATLAS,64,y,64,64,0,0,64,64);c.icon.getContext('2d').drawImage(ATLAS,128,y,48,24,0,0,48,24);if(c.burn)[c,c.back,c.icon].forEach(burnCanvas)}
const SPR_READY=new Promise(res=>{ATLAS.onload=()=>{SPR_OK=true;SPRQ.forEach(paintSpr);res()};ATLAS.src='__ATLAS__'});
const D=o=>(o.cv=sprFrom(o.k),o);
const STARTERS=[
  D({k:'glimm',name:'Glimmzisch',type:'Feuer',col:'#e06a28',pos:'Quarterback',desc:'Eine kleine Glutnatter mit einem Helm aus abgekühltem Gestein. Liest die Verteidigung, bevor sie sich bewegt.',varga:'Die Glutnatter. Hab sie an einem Bohrturm gefunden, halb erstickt im eigenen Qualm. Die liest das Feld wie ein echter Quarterback.',happy:'züngelt zufrieden. Aus dem Helm steigt ein Rauchkringel.',st:{k:48,t:58,a:72,hp:92},offSp:'Glutpass',offKind:'finte',defSp:'Rauchvorhang'}),
  D({k:'haft',name:'Haftling',type:'Wald',col:'#4c9a40',pos:'Wide Receiver',desc:'Ein Blattgecko mit Klebefingern. Was er einmal in den Händen hat, gibt er nicht mehr her.',varga:'Der Gecko. Aus den Feldern von Messis. Was der fängt, bleibt gefangen. Tempo kann man nicht trainieren.',happy:'klebt an deinem Hosenbein und will nicht mehr los.',st:{k:44,t:76,a:62,hp:94},offSp:'Klebefang',offKind:'sprint',defSp:'Lianengriff'}),
  D({k:'kroki',name:'Krokolino',type:'Wasser',col:'#3070c8',pos:'Linebacker',desc:'Ein Babykrokodil mit orangem Mundschutz. Steht wie eine Wand und beißt nur, wenn es dich mag.',varga:'Das Krokodil. Aus einem Fluss, den ich gut kenne. Er ... erinnert mich an zu Hause.',happy:'schnappt spielerisch nach Ovi. Daneben, natürlich.',st:{k:74,t:44,a:50,hp:118},offSp:'Schnappwalze',offKind:'power',defSp:'Kiefersperre'})
];
STARTERS.push(
  D({k:'solaris',name:'Solaris',type:'Licht',col:'#e8b828',pos:'Superstar',st:{k:90,t:95,a:92,hp:120},offSp:'Sonnensprint',offKind:'sprint',defSp:'Lichtwall'}),
  D({k:'eklipse',name:'Eklipse',type:'Schatten',col:'#5a3a90',pos:'Albtraum',st:{k:80,t:70,a:70,hp:130},offSp:'Schattensprint',offKind:'sprint',defSp:'Finsternis'}));
[
 {k:'spaeh',name:'Spähling',type:'Wind',pos:'Safety',st:{k:38,t:62,a:60,hp:72},offSp:'Sturzflug',offKind:'sprint',defSp:'Ballhawk',cr:.55,happy:'legt den Kopf schief und beobachtet jeden deiner Schritte.'},
 {k:'schotter',name:'Schotterkatz',type:'Erde',pos:'Runningback',st:{k:58,t:54,a:44,hp:84},offSp:'Geröllrolle',offKind:'power',defSp:'Kristallkralle',cr:.45,happy:'rollt sich zusammen. Ovi tut so, als würde er es nicht sehen.'},
 {k:'kiesel',name:'Kieselkopf',type:'Erde',pos:'Lineman',st:{k:72,t:30,a:38,hp:100},offSp:'Felsblock',offKind:'power',defSp:'Granitwand',cr:.35,happy:'brummt wie ein Steinbruch.'},
 {k:'hopp',name:'Hoppkick',type:'Normal',pos:'Kicker',st:{k:40,t:70,a:55,hp:72},offSp:'Hasenhaken',offKind:'finte',defSp:'Konterkick',cr:.5,happy:'jongliert den Football mit der Pfote.'},
 {k:'igel',name:'Igelball',type:'Normal',pos:'Linebacker',st:{k:56,t:40,a:46,hp:90},offSp:'Stachelrolle',offKind:'power',defSp:'Stachelpanzer',cr:.45,happy:'rollt sich zusammen und blinzelt dich an.'},
 {k:'puste',name:'Pusteball',type:'Wald',pos:'Returner',st:{k:36,t:68,a:58,hp:70},offSp:'Samenflug',offKind:'sprint',defSp:'Blütenwirbel',cr:.55,happy:'schwebt kurz hoch. Ein paar Samen fliegen davon.'}
].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
const sidOf=n=>STARTERS.findIndex(s=>s.name===n);
function wpick(o){let s=0;for(const k in o)s+=o[k];let r=Math.random()*s;for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]}
const EVOS=[
 ['Qualmback','Glimmzisch',1,'Feuer','Quarterback','Glutpass','finte','Rauchvorhang','qualm','hüllt dich in warmen Qualm. Riecht nach Lagerfeuer.'],
 ['Pyrothon','Glimmzisch',2,'Feuer/Schatten','Quarterback','Höllenpass','finte','Rauchwand','pyro','ringelt sich um dich wie eine schützende Rauchwolke.'],
 ['Geckatch','Haftling',1,'Wald','Wide Receiver','Klebefang','sprint','Lianengriff','geck','fängt eine Fliege aus der Luft, ohne hinzusehen.'],
 ['Veloceiver','Haftling',2,'Wald/Wind','Wide Receiver','Raptorroute','sprint','Klammergriff','velo','streckt die Handschuhe aus: Wirf mir was.'],
 ['Krokobacker','Krokolino',1,'Wasser','Linebacker','Schnappwalze','power','Kiefersperre','krokv','stellt sich breitbeinig vor dich.'],
 ['Blitzgator','Krokolino',2,'Wasser/Erde','Linebacker','Gatorblitz','power','Flutsperre','levia','lässt das Wasser um sich aufsteigen. Für dich.'],
 ['Krähwacht','Spähling',1,'Wind','Safety','Sturzflug','sprint','Ballhawk','kraeh','kreist über dir und hält Ausschau.'],
 ['Uhuperb','Spähling',2,'Wind/Licht','Safety','Nachtflug','sprint','Superb-Pick','uhu','dreht den Kopf ganz herum und schaut dich an.'],
 ['Geröllkater','Schotterkatz',1,'Erde','Runningback','Geröllrolle','power','Kristallkralle','geroell','streicht dir um die Beine.'],
 ['Amethiger','Schotterkatz',2,'Erde/Schatten','Runningback','Kristallsturm','power','Kristallkralle','ameth','lässt die Kristalle im Licht funkeln.'],
 ['Glutgranit','Kieselkopf',1,'Erde','Lineman','Felsblock','power','Granitwand','glut','glüht kurz auf, als du ihm auf die Schulter klopfst.'],
 ['Erzfront','Kieselkopf',2,'Erde/Stahl','Lineman','Erzwalze','power','Bergwand','erz','steht da wie ein Berg.'],
 ['Hasenpunt','Hoppkick',1,'Normal/Wind','Kicker','Hasenhaken','finte','Konterkick','punt','balanciert den Kicking Tee auf dem Kopf.'],
 ['Lassobacker','Igelball',1,'Normal/Erde','Linebacker','Stachelrolle','power','Lassotackle','lasso','wirft den Lasso-Schwanz nach einem Blatt. Treffer.'],
 ['Zahnlöwe','Pusteball',1,'Wald/Wind','Returner','Löwensprint','sprint','Blütenwirbel','zahn','dreht die Blüte zur Sonne.']];
function addEvo([name,base,stage,type,pos,osp,okind,dsp,key,happy]){
  const b=STARTERS[sidOf(base)],m=stage===1?1.15:1.3225,st={k:Math.round(b.st.k*m),t:Math.round(b.st.t*m),a:Math.round(b.st.a*m),hp:Math.round(b.st.hp*m)};
  STARTERS.push({name,type,pos,st,offSp:osp,offKind:okind,defSp:dsp,happy,cr:.3,col:'#888',cv:sprFrom(key)});
  STARTERS.push({name:name+' (Burnout)',type,pos,st:{k:Math.round(st.k*1.2),t:Math.round(st.t*1.2),a:st.a,hp:Math.round(st.hp*.85)},offSp:osp+' X',offKind:okind,defSp:dsp,burnout:true,happy:'starrt ins Leere. Die Augen glühen rot.',cr:.2,col:'#555',cv:sprFrom(key,true)});}
EVOS.forEach(addEvo);
/* Neuzugänge ab v14 (hinten angehängt, damit gespeicherte IDs gleich bleiben) */
[{k:'gams',name:'Flockzicke',type:'Wind',pos:'Fullback',st:{k:60,t:46,a:48,hp:92},offSp:'Bockstoß',offKind:'power',defSp:'Hornwall',cr:.45,happy:'stupst dich mit der Stirn an. Das Stirnband verrutscht.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Gipfelbock','Flockzicke',1,'Wind/Erde','Fullback','Gipfelstoß','power','Hornwall','gipfel','stellt sich breitbeinig in den Wind.']].forEach(addEvo);
const EVO={'Glimmzisch':['Qualmback',16],'Qualmback':['Pyrothon',36],'Haftling':['Geckatch',16],'Geckatch':['Veloceiver',36],'Krokolino':['Krokobacker',16],'Krokobacker':['Blitzgator',36],'Spähling':['Krähwacht',18],'Krähwacht':['Uhuperb',34],'Schotterkatz':['Geröllkater',16],'Geröllkater':['Amethiger',34],'Kieselkopf':['Glutgranit',20],'Glutgranit':['Erzfront',38],'Hoppkick':['Hasenpunt',20],'Igelball':['Lassobacker',22,70],'Pusteball':['Zahnlöwe',18],'Flockzicke':['Gipfelbock',22]};
const COUNTER=[2,0,1];
const KADE=['Wasser löscht Feuer. Ist nicht persönlich, Rookie. Ist Physik.','Feuer frisst Wald. Tut mir fast leid für dich. Fast.','Der Wald trinkt dein Wasser. Einfach so.'];
