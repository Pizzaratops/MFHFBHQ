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
/* Neuzugänge v19: Portus */
[{k:'moew',name:'Möwling',type:'Wind',pos:'Cornerback',st:{k:40,t:66,a:58,hp:74},offSp:'Möwensturz',offKind:'sprint',defSp:'Schnabelpick',cr:.5,happy:'klaut dir eine Pommes. Woher hast du Pommes?'},
 {k:'muschel',name:'Muschelauge',type:'Wasser',pos:'Defensive Tackle',st:{k:70,t:32,a:40,hp:104},offSp:'Scherenwalze',offKind:'power',defSp:'Panzersperre',cr:.4,happy:'klappt die Schale auf und zu. Klack. Klack.'},
 {k:'floss',name:'Flossling',type:'Wasser',pos:'Tight End',st:{k:58,t:50,a:52,hp:92},offSp:'Flossenfang',offKind:'finte',defSp:'Brandungsblock',cr:.45,happy:'spritzt dich nass. Absichtlich.'},
 {k:'tint',name:'Tintling',type:'Wasser',pos:'Quarterback',st:{k:44,t:50,a:72,hp:84},offSp:'Tintenbombe',offKind:'lang',defSp:'Tintenwolke',cr:.35,happy:'malt mit Tinte einen Spielzug in den Sand.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Kreischmöwe','Möwling',1,'Wind','Cornerback','Möwensturz','sprint','Schnabelpick','kreisch','kreischt den Hafen zusammen.'],
 ['Sturmmöwe','Möwling',2,'Wind/Normal','Cornerback','Sturmsturz','sprint','Fangschnabel','sturm','steht im Wind, als gehöre er ihr.'],
 ['Scherenblock','Muschelauge',1,'Wasser/Erde','Defensive Tackle','Scherenwalze','power','Panzersperre','schere','zwickt dir freundlich in den Ärmel.'],
 ['Wogenwal','Flossling',1,'Wasser','Tight End','Flossenfang','finte','Brandungsblock','woge','bläst eine kleine Fontäne für dich.'],
 ['Kaihai','Flossling',2,'Wasser/Wald','Tight End','Haifang','finte','Tangwand','kaihai','grinst mit allen Zähnen. Freundlich gemeint.'],
 ['Krakenwurf','Tintling',1,'Wasser/Schatten','Quarterback','Achtarm-Bombe','lang','Tintenwolke','kraken','salutiert mit drei Armen gleichzeitig.']].forEach(addEvo);
/* Neuzugänge v20: Route 4 und Fornax */
[{k:'schraub',name:'Schraubling',type:'Stahl',pos:'Guard',st:{k:68,t:30,a:38,hp:106},offSp:'Gewindestoß',offKind:'power',defSp:'Schraubstock',cr:.45,happy:'dreht sich einmal um die eigene Achse. Klick.'},
 {k:'raupe',name:'Funkraupe',type:'Stahl',pos:'Safety',st:{k:42,t:60,a:56,hp:80},offSp:'Funkenflug',offKind:'sprint',defSp:'Dornenpanzer',cr:.5,happy:'sprüht ein paar Funken. Hübsch und ein bisschen heiß.'},
 {k:'schmied',name:'Schmiedling',type:'Stahl',pos:'Defensive Tackle',st:{k:64,t:40,a:44,hp:98},offSp:'Hammerkopf',offKind:'power',defSp:'Amboss-Block',cr:.4,happy:'klopft mit dem Kopf gegen deinen Rucksack. Bong.'},
 {k:'schlot',name:'Schlotmolch',type:'Feuer/Stahl',pos:'Runningback',st:{k:58,t:64,a:46,hp:92},offSp:'Hochofen-Lauf',offKind:'sprint',defSp:'Glutwand',cr:.3,happy:'legt sich auf ein warmes Rohr und schnurrt.'},
 {k:'kran',name:'Kranling',type:'Stahl',pos:'Tight End',st:{k:56,t:48,a:58,hp:94},offSp:'Kranhaken',offKind:'finte',defSp:'Stahlträger',cr:.4,happy:'hebt einen Kieselstein hoch. Sehr, sehr vorsichtig.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Bolzkrabbe','Schraubling',1,'Stahl','Guard','Bolzenramme','power','Schraubstock','bolz','krabbelt seitwärts zu dir und klackert.'],
 ['Funkenbolzen','Schraubling',2,'Stahl/Blitz','Guard','Kurzschluss','power','Hochspannung','funkbolz','summt. Deine Haare stehen zu Berge.'],
 ['Panzerpuppe','Funkraupe',1,'Stahl','Safety','Panzerroll','sprint','Kokonwall','puppe','wackelt im Kokon. Das war ein Winken.'],
 ['Funkenfalter','Funkraupe',2,'Stahl/Wind','Safety','Funkenschwarm','sprint','Flügelschild','falter','zieht eine Spur aus Funken über das Feld.'],
 ['Ambossaurus','Schmiedling',1,'Stahl/Erde','Defensive Tackle','Ambossschlag','power','Stahlmauer','amboss','legt dir den schweren Kopf in den Schoß.'],
 ['Kranotaur','Kranling',1,'Stahl/Erde','Tight End','Abrissbirne','finte','Stahlträger','kranotaur','hebt dich hoch und setzt dich vorsichtig wieder ab.']].forEach(addEvo);
/* Neuzugänge v24: Route 5 und Glacies */
[{k:'welpe',name:'Schneewelpe',type:'Eis',pos:'Cornerback',st:{k:42,t:66,a:58,hp:78},offSp:'Schneegestöber',offKind:'sprint',defSp:'Pfotenbremse',cr:.45,happy:'wälzt sich im Schnee und niest.'},
 {k:'frostaffe',name:'Frostaffe',type:'Eis',pos:'Defensive Tackle',st:{k:68,t:38,a:40,hp:104},offSp:'Lawinenstoß',offKind:'power',defSp:'Eiswand',cr:.4,happy:'trommelt sich auf die Brust. Eiszapfen fallen herunter.'},
 {k:'adler',name:'Eisadler',type:'Eis/Wind',pos:'Safety',st:{k:46,t:62,a:62,hp:82},offSp:'Eisfeder',offKind:'finte',defSp:'Polarblick',cr:.3,happy:'putzt sein Gefieder. Es klirrt leise.'},
 {k:'nordwolf',name:'Nordwolf',type:'Eis/Schatten',pos:'Linebacker',st:{k:60,t:58,a:50,hp:94},offSp:'Rudeljagd',offKind:'sprint',defSp:'Heulwand',cr:.25,happy:'heult den Mond an. Auch tagsüber.'},
 {k:'frack',name:'Frackling',type:'Eis/Wasser',pos:'Runningback',st:{k:52,t:60,a:56,hp:88},offSp:'Bauchrutscher',offKind:'sprint',defSp:'Flossenstopp',cr:.5,happy:'watschelt im Kreis und ist sehr zufrieden damit.'},
 {k:'tannfrost',name:'Tannfrost',type:'Wald/Eis',pos:'Defensive Tackle',st:{k:70,t:30,a:36,hp:108},offSp:'Nadelwalze',offKind:'power',defSp:'Wurzelwand',cr:.4,happy:'lässt etwas Schnee von den Zweigen rieseln. Auf dich.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Frosthund','Schneewelpe',1,'Eis','Cornerback','Eisjagd','sprint','Frostbiss','frosthund','läuft eine perfekte Route durch den Schnee.'],
 ['Yetiback','Frostaffe',1,'Eis/Erde','Defensive Tackle','Gletscherwalze','power','Eiswand','yeti','hebt dich hoch wie einen Football. Vorsichtig.']].forEach(addEvo);
/* Neuzugänge v26: Route 6 und Neonis */
[{k:'elster',name:'Glitzerelster',type:'Wind/Schatten',pos:'Cornerback',st:{k:44,t:64,a:60,hp:82},offSp:'Ballklau',offKind:'finte',defSp:'Glitzerköder',cr:.4,happy:'bringt dir einen glänzenden Knopf. Woher auch immer.'},
 {k:'flatter',name:'Neonflatter',type:'Schatten/Wind',pos:'Safety',st:{k:40,t:66,a:60,hp:78},offSp:'Sonarflug',offKind:'sprint',defSp:'Echoortung',cr:.45,happy:'hängt kopfüber an deinem Rucksack und schläft.'},
 {k:'lockfisch',name:'Lockfisch',type:'Wasser/Licht',pos:'Quarterback',st:{k:46,t:52,a:70,hp:86},offSp:'Köderpass',offKind:'finte',defSp:'Blendlicht',cr:.4,happy:'lässt seine Laterne blinken. Zweimal kurz, einmal lang.'},
 {k:'taube',name:'Spielertaube',type:'Normal/Wind',pos:'Linebacker',st:{k:56,t:54,a:52,hp:92},offSp:'All-In-Stoß',offKind:'power',defSp:'Pokerface',cr:.45,happy:'gurrt. Es klingt verdächtig nach „Rien ne va plus“.'},
 {k:'bitpferd',name:'Bitpferd',type:'Stahl/Schatten',pos:'Tight End',st:{k:60,t:50,a:52,hp:96},offSp:'Datenstoß',offKind:'power',defSp:'Firewall',cr:.3,happy:'piepst zufrieden und lädt ein Update.'},
 {k:'natter',name:'Maskennatter',type:'Schatten',pos:'Runningback',st:{k:54,t:66,a:52,hp:88},offSp:'Schlangenlinie',offKind:'sprint',defSp:'Giftblick',cr:.25,happy:'legt sich wie ein Schal um deinen Hals. Warm. Und ein bisschen unheimlich.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Greifdieb','Glitzerelster',1,'Wind/Schatten','Cornerback','Großer Raubzug','finte','Diebesgriff','greif','breitet die Flügel aus. Irgendwo fehlt jetzt eine Uhr.'],
 ['Nachtschwinge','Neonflatter',1,'Schatten/Wind','Safety','Nachtflug','sprint','Schallmauer','schwinge','legt die Flügel um dich wie einen Mantel.'],
 ['Laternenhai','Lockfisch',1,'Wasser/Licht','Quarterback','Lichtköder','lang','Blendlicht','laterne','leuchtet dir den Weg. Ziemlich hell.'],
 ['Tiefseelicht','Lockfisch',2,'Wasser/Licht','Quarterback','Abyssal-Bombe','lang','Tiefseedruck','tiefsee','öffnet das Maul zu einem Lächeln. Viele, viele Zähne.'],
 ['Croupierkauz','Spielertaube',1,'Normal/Wind','Linebacker','Jackpot','power','Pokerface','kauz','mischt imaginäre Karten mit den Flügeln.'],
 ['Trojaner','Bitpferd',1,'Stahl/Schatten','Tight End','Hintertür','finte','Firewall','trojaner','öffnet eine Klappe. Drinnen: ein Keks für dich.']].forEach(addEvo);
/* Neuzugänge v29: Route 7 und Oleum */
[{k:'splitter',name:'Sandsplitter',type:'Erde',pos:'Defensive End',st:{k:58,t:56,a:42,hp:92},offSp:'Sandschleuder',offKind:'power',defSp:'Splitterwand',cr:.35,happy:'setzt sich aus vielen kleinen Steinen neu zusammen. Fast richtig.'},
 {k:'schere',name:'Dünenschere',type:'Erde/Stahl',pos:'Linebacker',st:{k:66,t:48,a:44,hp:100},offSp:'Scherenschnitt',offKind:'power',defSp:'Panzergriff',cr:.3,happy:'klappert mit den Scheren. Es klingt wie Applaus.'},
 {k:'bauer',name:'Sandbauer',type:'Erde',pos:'Offensive Guard',st:{k:62,t:40,a:50,hp:104},offSp:'Bauernzug',offKind:'power',defSp:'Sandwall',cr:.4,happy:'rückt ein Feld nach vorn. Immer nur eins.'},
 {k:'molch',name:'Glutmolch',type:'Feuer',pos:'Runningback',st:{k:54,t:64,a:50,hp:84},offSp:'Glutsprint',offKind:'sprint',defSp:'Hitzeschild',cr:.45,happy:'wärmt sich auf deinem Schuh. Der Schuh raucht ein bisschen.'},
 {k:'revolver',name:'Revolvechse',type:'Feuer/Erde',pos:'Quarterback',st:{k:52,t:58,a:68,hp:86},offSp:'Schnellschuss',offKind:'lang',defSp:'Kreuzfeuer',cr:.35,happy:'dreht die Trommel und zwinkert dir zu.'},
 {k:'teer',name:'Teerling',type:'Erde/Schatten',pos:'Nose Tackle',st:{k:64,t:34,a:42,hp:112},offSp:'Teerwalze',offKind:'power',defSp:'Klebefalle',cr:.3,happy:'klebt an dir fest. Das war vermutlich Absicht.'},
 {k:'sphinx',name:'Sphinxa',type:'Licht/Erde',pos:'Safety',st:{k:56,t:60,a:66,hp:90},offSp:'Rätselpass',offKind:'finte',defSp:'Steinblick',cr:.4,happy:'stellt dir ein Rätsel. Die Antwort ist immer „Football“.'},
 {k:'dschinn',name:'Dschinnferno',type:'Feuer/Schatten',pos:'Edge Rusher',st:{k:66,t:62,a:50,hp:88},offSp:'Wunschflamme',offKind:'power',defSp:'Rauchwand',cr:.4,happy:'gewährt dir einen Wunsch. Leider nur kleine.'}].forEach(w=>{D(w);w.col='#888';STARTERS.push(w)});
[['Dünenkoloss','Sandsplitter',1,'Erde','Defensive End','Wanderdüne','power','Sandsturmwand','koloss','legt sich wie eine warme Düne um dich.'],
 ['Sandturm','Sandbauer',1,'Erde/Stahl','Center','Turmrochade','power','Festungsmauer','turm','lässt dich in seinem Torbogen Schatten suchen.'],
 ['Glutdrache','Glutmolch',1,'Feuer/Wald','Runningback','Flammenschweif','sprint','Hitzeschild','glutdrache','faucht eine kleine Rauchwolke in Herzform.'],
 ['Inferndon','Glutmolch',2,'Feuer','Runningback','Feuersturm','power','Glutpanzer','inferndon','legt den Kopf auf deine Schulter. Heiß, aber treu.'],
 ['Duellwaran','Revolvechse',1,'Feuer/Erde','Quarterback','Doppelschuss','lang','Kreuzfeuer','duell','tippt an seinen Hut. Respekt.']].forEach(addEvo);
const EVO={'Glimmzisch':['Qualmback',16],'Qualmback':['Pyrothon',36],'Haftling':['Geckatch',16],'Geckatch':['Veloceiver',36],'Krokolino':['Krokobacker',16],'Krokobacker':['Blitzgator',36],'Spähling':['Krähwacht',18],'Krähwacht':['Uhuperb',34],'Schotterkatz':['Geröllkater',16],'Geröllkater':['Amethiger',34],'Kieselkopf':['Glutgranit',20],'Glutgranit':['Erzfront',38],'Hoppkick':['Hasenpunt',20],'Igelball':['Lassobacker',22,70],'Pusteball':['Zahnlöwe',18],'Flockzicke':['Gipfelbock',22],'Möwling':['Kreischmöwe',18],'Kreischmöwe':['Sturmmöwe',34],'Muschelauge':['Scherenblock',22],'Flossling':['Wogenwal',18],'Wogenwal':['Kaihai',36],'Tintling':['Krakenwurf',24],'Schraubling':['Bolzkrabbe',20],'Bolzkrabbe':['Funkenbolzen',36],'Funkraupe':['Panzerpuppe',16],'Panzerpuppe':['Funkenfalter',30],'Schmiedling':['Ambossaurus',32],'Kranling':['Kranotaur',30],'Schneewelpe':['Frosthund',30],'Frostaffe':['Yetiback',26],'Glitzerelster':['Greifdieb',42],'Neonflatter':['Nachtschwinge',30],'Lockfisch':['Laternenhai',28],'Laternenhai':['Tiefseelicht',44],'Spielertaube':['Croupierkauz',32],'Bitpferd':['Trojaner',40],'Sandsplitter':['Dünenkoloss',42],'Sandbauer':['Sandturm',41],'Glutmolch':['Glutdrache',30],'Glutdrache':['Inferndon',45],'Revolvechse':['Duellwaran',40]};
const COUNTER=[2,0,1];
const KADE=['Wasser löscht Feuer. Ist nicht persönlich, Rookie. Ist Physik.','Feuer frisst Wald. Tut mir fast leid für dich. Fast.','Der Wald trinkt dein Wasser. Einfach so.'];
