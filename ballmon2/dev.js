/* Dev-Modus von Ball-Mon 2.0. Wird nur mit ?dev in der Adresse geladen und hat einen eigenen Spielstand (mfhfb:ballmon2:dev).
   Der echte Spielstand wird höchstens gelesen („Meinen echten Stand testen“), nie geschrieben.
   Neue Sprungziele: STATIONEN. Neue Quests erscheinen von selbst, brauchen sie Voraussetzungen, dann in VORAUS eintragen. */
{
const b=window.__bm,D=b.dev,K=b.K30,S=b.STARTERS,F=b.F,P=b.P,ECHT='mfhfb:ballmon2:save2',LOS='bm-dev-los';
const h=(tag,o={},...k)=>{const e=document.createElement(tag);for(const[a,v]of Object.entries(o)){if(a==='class')e.className=v;else if(a.startsWith('on'))e.addEventListener(a.slice(2),v);else if(v===true)e.setAttribute(a,'');else if(v!=null&&v!==false)e.setAttribute(a,v)}e.append(...k.flat().filter(x=>x!=null));return e};
const lies=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const id=n=>S.findIndex(s=>s.name===n),nm=m=>S[m.sid].name,namen=S.filter(s=>!s.burnout).map(s=>s.name);

/* ---------- Spielstände bauen ---------- */
const STAMM=['Glimmzisch','Haftling','Krokolino','Schotterkatz','Spähling','Hoppkick'],REIHE=['mia','udo','sora','moench','aufseher','jana','pit','marlo','ole','rita','bruno','mats','liv','mags','lou','nina','rocco','vince','guard1','guard2','guard3','thorne','hank','karim','zahra','beau','odette','doc'];
const form=(n,l)=>{for(let i=0;i<4;i++){const e=b.EVO[n];if(e&&l>=e[1])n=e[0];else break}return n};
const mv=l=>({P:l>=24?2:l>=6?1:0,R:l>=30?2:l>=12?1:0,S:l>=36?2:l>=18?1:0});
const mon=(n,l,bind=76)=>({sid:id(form(n,l)),lvl:l,xp:0,hp:null,bind,mv:mv(l)});
const team=(l,n=6)=>STAMM.slice(0,n).map((q,i)=>mon(q,Math.max(2,l-(i>2?1:0)),76-i*2));
const bis=k=>Object.fromEntries(REIHE.slice(0,REIHE.indexOf(k)+1).map(t=>[t,1]));
const SN={hilde:[14,7,1],sora:[13,10,1],marlo:[7,14,-1],ole:[14,7,1],bruno:[21,14,1],mags:[10,7,1],vince:[14,10,1],hank:[14,7,1],karim:[7,10,-1],zahra:[17,14,1],beau:[14,7,1],odette:[14,0,1]};
const HEIST={k2:1,sh:2,sc:2,kz:1,fz:1,ne:1,ka:1,hi:1,hl:1,hf:1,hs:1,rp:1},SPAET={...HEIST,ol:1,oi:1},ALLES={...SPAET,siegel:8,tr:bis('doc'),pa:1,li:1,mr:1,pi:1,nt:1,mine:1,gj:20},VOLL={...ALLES,se:1,fr:['Bruno','Hilde','Kade']};
const AU={ein:1,seed:3,da:1},ENDE={...AU,r:4,ines:2,varga:1,aur:1,uvor:1,ende:'frei',ov:1,gw:1,weg:1};
/* Ein vollständiger Spielstand aus ein paar Angaben */
function stand(o){const n=o.siegel||0,tr=o.tr||{};return Object.assign({name:'Dev',starter:0,bind:76,box:[],kap:20,items:[],ms:true,rec:[n,0],siegel:0,rg:n,wr:2,pd:n?1:0,sn:Object.fromEntries(Object.entries(SN).filter(([k])=>k==='hilde'?n:tr[k])),tr:{},map:'town',x:11,y:6,dir:'down'},o)}
/* Neben eine Figur stellen, mit Blick auf sie */
function neben(map,wer){const M=b.MAPS[map],e=M.ents.find(q=>q.id===wer);if(e)for(const[dx,dy,dir]of[[0,1,'up'],[-1,0,'right'],[1,0,'left'],[0,-1,'down']]){const x=e.x+dx*((e.br||0)+1),y=e.y+dy,t=(M.g[y]||[])[x];if(t&&!M.solid.includes(t)&&!M.ents.some(q=>q!==e&&q.x===x&&q.y===y&&q.visible))return{map,x,y,dir}}return{map}}
const STATIONEN=[
  ['Geschichte',[
    ['Ganz von vorn: Traum und Prolog',null],
    ['Route 1: wilde Ballmons',()=>({map:'route',x:11,y:4,party:team(5,1),kap:8})],
    ['Messis: Hilde (Regel 1)',()=>({map:'messis',x:17,y:17,dir:'up',tr:bis('udo'),party:team(8,3)})],
    ['Altus: Sora (Regel 2)',()=>({map:'altus',x:17,y:17,dir:'up',siegel:1,tr:bis('moench'),k2:1,party:team(12,4)})],
    ['Portus: Marlo (Regel 3)',()=>({map:'portus',x:17,y:16,dir:'up',siegel:2,tr:bis('pit'),k2:1,party:team(17)})],
    ['Fornax: Bruno (Regel 4)',()=>({map:'fornax',x:17,y:8,dir:'up',siegel:3,tr:bis('rita'),k2:1,sh:1,party:team(20)})],
    ['Siccum: Ankunft in der Bye-Week',()=>({map:'route4',x:3,y:15,dir:'left',siegel:4,tr:bis('bruno'),k2:1,sh:2,party:team(24)})],
    ['Siccum: die Kinder',()=>({map:'siccum',x:14,y:13,dir:'up',siegel:4,tr:bis('bruno'),k2:1,sh:2,sc:2,party:team(24)})],
    ['Glacies: Ankunft',()=>({map:'route5',x:26,y:6,dir:'right',siegel:4,tr:bis('liv'),k2:1,sh:2,sc:2,party:team(26)})],
    ['Glacies: Mags (Regel 5)',()=>({map:'glacies',x:17,y:17,dir:'up',siegel:4,tr:bis('liv'),k2:1,sh:2,sc:2,fz:1,party:team(26)})],
    ['Neonis: Trade Deadline',()=>({map:'route6',x:26,y:5,dir:'right',siegel:5,tr:bis('nina'),k2:1,sh:2,sc:2,fz:1,party:team(29)})],
    ['Neonis: Vince (Regel 6)',()=>({map:'neonis',x:17,y:8,dir:'up',siegel:5,tr:bis('nina'),k2:1,sh:2,sc:2,fz:1,ne:1,party:team(30)})],
    ['Neonis: Kade wartet, dann der Heist',()=>({...neben('neonis','nkade'),siegel:6,tr:bis('vince'),k2:1,sh:2,sc:2,fz:1,ne:1,hh:1,party:team(33),tm:mon('Schotterkatz',28,60)})],
    ['Oleum: Ankunft',()=>({map:'route7',x:9,y:27,siegel:6,tr:bis('karim'),...HEIST,party:team(39)})],
    ['Oleum: Zahra (Regel 7)',()=>({map:'oleum',x:16,y:16,dir:'right',siegel:6,tr:bis('karim'),...SPAET,party:team(40)})],
    ['Route 8: in den Nebel',()=>({map:'route8',x:1,y:6,dir:'right',siegel:7,tr:bis('zahra'),...SPAET,party:team(42)})],
    ['Palus: Doc (Regel 8)',()=>({map:'palus',x:16,y:17,dir:'up',siegel:7,tr:bis('odette'),...SPAET,pa:1,party:team(45)})],
    ['Lichtung: letztes freies Spiel gegen Kade',()=>({...neben('lichtung','lkade'),...ALLES,fr:['Bruno','Hilde'],party:team(48)})],
    ['Praetempus: der Zug nach Aurum',()=>({map:'town',x:11,y:4,dir:'up',...VOLL,party:team(50)})],
    ['Aurum: Wild Card',()=>({...neben('aurum','aoff'),...VOLL,au:AU,party:team(50)})],
    ['Aurum: Conference gegen Aurelian',()=>({...neben('aurum','aoff'),...VOLL,au:{...AU,r:2,varga:1},party:team(51)})],
    ['Aurum: die Ultima gegen Thorne',()=>({...neben('aurum','aoff'),...VOLL,au:{...AU,r:3,varga:1,aur:1},party:team(53)})],
    ['Nach dem Finale, freies Ende',()=>({...neben('aurum','leg_solaris'),...VOLL,au:ENDE,party:team(55)})],
    ['Nach dem Finale, abgekniet',()=>({map:'gewoelbe',x:8,y:8,dir:'up',...VOLL,au:{...AU,r:4,ines:2,varga:1,aur:1,uvor:1,ende:'knie',gw:1},party:team(55)})],
    ['Eklipse: Bank auf Route 1',()=>({map:'route',x:9,y:25,dir:'up',...VOLL,au:ENDE,lg:{solaris:'da'},q:{traum:1},party:[...team(55,5),{...mon('Solaris',55),bind:80}]})]]],
  ['Legendäre',Object.entries(D.LEG).map(([k,L])=>[`${L.n}`,()=>{const o={...neben(L.map,'leg_'+k),...(k==='solaris'?{...VOLL,au:ENDE}:ALLES),party:team(45),kap:9};if(k==='penum')o._uhr=18;return o}])]];
/* Was eine Quest vorher braucht: q = andere Quests, s = Spielstand */
const WAIVER={1:{},2:{scheuche:3},3:{scheuche:3},4:{scheuche:3,greifer:2},5:{scheuche:3,greifer:2,irrlicht:5}};
const VORAUS={greifer:{q:{uebrig:3,scheuche:3}},irrlicht:{q:{uebrig:4,scheuche:3,greifer:2}},zettel:{q:{uebrig:3,scheuche:3}},sockel:{s:{...VOLL,au:AU}},traum:{s:{...VOLL,au:ENDE,lg:{solaris:'da'}}}};
function questStand(q,n){const v=VORAUS[q.id]||{},o={...ALLES,...(v.s||{}),party:team(48),q:{...(v.q||{}),[q.id]:n}};
  if(q.id==='uebrig')Object.assign(o.q,WAIVER[Math.min(5,n)]||{});if(q.id==='zettel'){o.q.z=(1<<Math.min(10,n))-1}if(q.id==='funk')o.q.funk_=['Zum Gewinnen','Alle','Wer ist Magnus Thorne?','Nochmal!'].slice(0,n);if(q.id==='sockel'&&n>1)o.q.frag=7;if(q.id==='freitag'&&n>1)o.q.ft=7;if(q.id==='funk'&&n>2)Object.assign(o,VOLL,{au:AU});
  const z=q.ziel(n)[0]||{uebrig:[['hall','hzettel'],['messis','sch3'],['fornax','rwim'],['neonis','nfritzi'],['palus','pwim'],['town','trest'],['town','trest']][n],zettel:['town','greta'],traum:['route','junge'],irrlicht:['palus','mokind'],anpfiff:['town','ada']}[q.id]||q.ziel(0)[0];
  if(z)Object.assign(o,neben(z[0],z[1]));if(q.id==='traum')Object.assign(o,{map:'route',x:9,y:25,dir:'up'});return o}

/* Neu laden ist der einzige saubere Weg in einen anderen Stand. Danach geht es ohne Titelbild weiter */
function laden(o,uhr){if(!o.map||o.x==null){melde('Dafür habe ich keinen freien Platz gefunden.');return}localStorage.setItem(D.SKEY,JSON.stringify(o));sessionStorage.setItem(LOS,uhr!=null?String(uhr):'1');location.reload()}
const springe=(o)=>{const u=o._uhr;delete o._uhr;laden(stand(o),u)};
const jetzt=()=>{if(D.titel)return lies(D.SKEY);if(F.prologue&&!D.busy())D.save();return F.prologue?JSON.parse(JSON.stringify(D.snapshot())):null};

/* ---------- Mitschreiben: letzte Sätze und Fehler ---------- */
const SAETZE=[],FEHLER=[],AN={};let letzter='',letzterKampf='';
const fehler=t=>{t=String(t).slice(0,300);if(/ResizeObserver|ERR_/.test(t)||FEHLER.includes(t))return;FEHLER.push(t);knopf.classList.add('rot')};
addEventListener('error',e=>fehler(e.message+(e.lineno?` (Zeile ${e.lineno})`:'')));addEventListener('unhandledrejection',e=>fehler(e.reason&&e.reason.stack||e.reason));
{const alt=console.error;console.error=(...a)=>{alt(...a);fehler(a.map(x=>x&&x.stack||x).join(' '))}}
setInterval(()=>{const t=b.dlg?(document.getElementById('tbName').hidden?'':document.getElementById('tbName').textContent+': ')+b.dlg.full:'';if(t&&t!==letzter){letzter=t;SAETZE.push(t);if(SAETZE.length>30)SAETZE.shift()}
  const i=document.querySelector('.hd span');if(i)i.textContent=D.titel?'Dev-Modus · eigener Spielstand':`Dev · ${b.cur} ${P.x},${P.y} · ${F.siegel||0} Siegel${b.mode==='map'?'':' · '+b.mode}`;
  if(AN.schnell&&!P.moving)P.spd=4},150);

/* ---------- Automat: spielt so, wie Ovi es erklärt, und folgt ab Neonis der Tafel ---------- */
const automat=(G,p)=>{const X=K.regeln,r=Math.random,ich=G.hat==='me',n=X.bisLinie(G),M=X.zuege(G,'me',G.stufe===0||ich?'a':'d'),geht=z=>!z.sp||G.me.en>=(z.kost||1),zug=k=>({m:M.find(z=>z.k===k&&!z.sp)});
  if(G.leg){const g=G.leg,o=p.haltung.o;if(g.art==='mit')return zug(o.includes(g.k)?g.k:o[Math.floor(r()*2)]);if(g.art==='lass')return zug((g.faul||0)<1&&r()<.6?o[1]:X.mutig(p.haltung));if(g.art==='beides')return zug(g.nacht?(r()<.7?o[1]:X.mutig(p.haltung)):r()<.3?X.mutig(p.haltung):X.sicher(p.haltung));
    if(g.art==='schatten'){const l=G.letzte[G.letzte.length-1]||'R',a=(g.war||[]).slice(-2),z=['me','foe','gleich'].find(q=>!a.includes(q));return zug(X.DREI.find(k=>(k===l?'gleich':X.BEATS[k]===l?'me':'foe')===z))}
    const V=p.vorh||{R:.3,S:.3,P:.3},q=X.DREI.slice().sort((a,c)=>V[c]-V[a])[0];return zug(r()<.75?X.LOSES[X.LOSES[q]]:X.DREI[Math.floor(r()*3)])}
  if(G.stufe===0)return zug(p.sicht===1?X.LOSES[p.k]:r()<.3?X.mutig(p.haltung):X.sicher(p.haltung));
  if(G.stufe>=6&&!G.dunkel){const W=M.filter(geht).map(m=>({m}));if(ich)W.push({kick:true});const e=X.empfehlung(G,p,W);G.form.me=e.form;return e.w}
  if(ich&&G.stufe>=2&&G.versuch===4){const q=X.kickChance(G,'me');if(n>=3&&q>.35||q>.7)return{kick:true}}
  if(X.hatForm(G))G.form.me=ich?(p.form==='N'?'I':'S'):(p.form==='S'||p.winkt?'N':'B');else if(!ich)G.deckt.me=p.winkt;
  if(ich&&X.kannWerfen(G,'me')&&(p.form?p.form==='B':!p.schaut)&&n>2&&r()<.5)return zug('W');
  const k=p.sicht===0?X.DREI[Math.floor(r()*3)]:r()<.3?X.mutig(p.haltung):X.sicher(p.haltung),sp=M.filter(z=>z.k===k&&z.sp&&geht(z));return{m:sp.length&&r()<.5?sp[0]:M.find(z=>z.k===k&&!z.sp)}};
/* Den laufenden Kampf nach dem nächsten Zug entscheiden */
function entscheide(ich){const G=K.G,m=K.menue;if(!G||!m){melde('Das geht nur, wenn du im Kampf gerade einen Zug wählen darfst.');return}
  const v=ich?G.foe:G.me;if(ich)for(const f of G.foeTeam||[])f.hp=-90;else for(const q of P.party)q.hp=0;v.hp=-90;if(G.leg&&ich)G.spass=1000;if(ich&&G.pkt)G.pkt.me+=21;
  const l=m.liste.find(x=>!x.aus&&x.m)||m.liste.find(x=>!x.aus&&!x.leise&&!x.zurueck);zu();if(l)m.nimm(l)}

/* ---------- Kämpfe ---------- */
const GEGNER=()=>{const C=b.CHAMPS,T=b.TRAINERS,W=D.waiver(),f=t=>()=>K.kampf({...t,vor:null});return[
  ['Champions',[['Kade im Prolog',()=>K.kadeSpiel(),5],...['hilde','sora','marlo','bruno','mags','vince','zahra'].map(k=>[C[k].opp,f(C[k]),C[k].team[0][1],C[k]]),['Hilde beim ersten Mal, mit Erklärung',()=>{F.regel=0;return K.kampf(C.hilde)},7,C.hilde],[C.doc.opp,()=>K.moorSpiel(C.doc),44,C.doc]]],
  ['Heist und Playoffs',[[ 'Magnus Thorne im Keller',f(C.thorne),C.thorne.team[0][1],C.thorne],...['ferrum','aquila','aurelian'].map(k=>[C[k].opp,f(C[k]),C[k].team[0][1],C[k]]),['Die Ultima',()=>K.ultima({...C.ultima}),50,C.ultima]]],
  ['Die Waiver',W.map((w,i)=>[w.opp,()=>K.kampf(D.waiver()[i]),[10,21,43][i],w])],
  ['Trainer',Object.entries(T).map(([k,t])=>[t.opp,f(t),t.team[0][1],t])],
  ['Legendäre',[...Object.values(D.LEG).map(L=>[L.n,()=>K.legende({sid:D.sidOf(L.n),name:L.n,lvl:L.lvl,art:L.art,zug:L.zug,mal:0,szene:L.szene,lied:L.lied,froh:L.froh,mitgenommen(){}}),L.lvl]),['Eklipse',()=>K.legende({sid:D.sidOf('Eklipse'),name:'Eklipse',lvl:55,art:'schatten',mal:0,szene:['leer','leer'],lied:'dream',froh:['Alle Lichter sind an.'],mitgenommen(){}}),55]]],
  ['Besonderes',[['Traum am Anfang (Superb Owl)',()=>K.traumSpiel(),50],['Kinder von Siccum',()=>K.kinderSpiel(),20]]]]};
const ORTE_KAMPF={Messis:['rasen','korn'],Altus:['berg','luft'],Portus:['rasen','wind'],Fornax:['halle','laerm'],Glacies:['eisfeld','eis'],Neonis:['nacht','refs'],Oleum:['oelfeld','hitze'],Palus:['moor','bayou'],Aurum:['kolosseum','kolosseum'],'Superb Owl':['traum','traum'],'Superb Owl, leer':['leer','leer'],Wiese:['wiese','wiese'],Strand:['strand','strand'],'Route 4':['schlacke','werk'],'Route 5':['schnee','piste'],'Neon Highway':['nacht','neon'],Wüste:['wueste','duenen'],Katakomben:['keller','keller'],Dämmerung:['wiese','zwielicht']};
async function kaempfe(name,fn,lvl,T,o){letzterKampf=name;const alt=P.party,tr=T&&T.tr,sz=tr&&K.SZENE[tr],rg=F.regel;
  if(o.passend)P.party=team(lvl+1);else if(!P.party.some(m=>m.hp==null||m.hp>0))D.healAll();if(o.ort&&tr)K.SZENE[tr]=ORTE_KAMPF[o.ort];
  try{const r=await fn();D.toast('Dev',`${name}: ${typeof r==='number'?r>0?'gewonnen':r<0?'verloren':'ohne Ergebnis':r||'fertig'}`)}finally{if(o.passend)P.party=alt;if(sz)K.SZENE[tr]=sz;F.regel=rg}}

/* ---------- Fenster ---------- */
const css=h('style');css.textContent=`#devKnopf{position:fixed;right:max(6px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));z-index:10001;min-width:56px;min-height:44px;padding:4px 10px;font:600 15px/1 "Pixelify Sans",system-ui,sans-serif;color:#1a1408;background:#ffd166;border:3px solid #0c1018;border-radius:10px;cursor:pointer;opacity:.92}#devKnopf.rot{background:#ff7a5c}@media(orientation:portrait){body:not(.fs){padding-bottom:60px}}
#dev{width:min(600px,calc(100vw - 16px));height:min(720px,calc(100dvh - 16px));max-height:none;margin:auto;padding:0;border:3px solid #0c1018;border-radius:12px;background:#1c2534;color:#f0ede2;font:16px/1.4 "Pixelify Sans",system-ui,sans-serif;font-variant-ligatures:none;overflow:hidden}#dev[open]{display:flex;flex-direction:column}#dev::backdrop{background:#0c1018b0}
#dev nav{display:flex;flex-wrap:wrap;gap:6px;padding:10px 60px 9px 10px;background:#141b27;flex:none;position:relative}#dev nav button{min-height:40px;padding:4px 11px}#dev nav .x{position:absolute;right:10px;top:10px;min-width:42px;padding:4px 0}#dev main{overflow:auto;padding:4px 14px 20px;flex:1;overscroll-behavior:contain;outline:none!important}
#dev button{font:inherit;color:inherit;min-height:44px;padding:6px 13px;border:2px solid #0c1018;border-radius:9px;background:#2f3c52;cursor:pointer;text-align:center}#dev button[aria-pressed=true],#dev button.go{background:#ffd166;color:#1a1408}#dev button.rot{background:#8c3030}#dev button:disabled{opacity:.45;cursor:default}
#dev h3{margin:18px 0 6px;font-size:18px;color:#ffd166;font-weight:600}#dev p{margin:4px 0 8px;color:#b4bccb}#dev .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}#dev .l{display:grid;gap:6px}#dev .l>button{text-align:left}
#dev select,#dev input,#dev textarea{font:inherit;font-size:16px;color:#f0ede2;background:#10161f;border:2px solid #0c1018;border-radius:8px;min-height:44px;padding:6px 10px;max-width:100%;min-width:0}#dev textarea{width:100%;min-height:96px;resize:vertical}#dev label{display:inline-flex;gap:8px;align-items:center}#dev input[type=checkbox]{width:22px;height:22px;min-height:0;accent-color:#ffd166}
#dev .z{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;align-items:center;padding:8px 0;border-top:1px solid #33405a}#dev .z b{font-weight:600}#dev .z small{color:#b4bccb;font-size:14px;display:block}#dev :focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}#dev output{display:block;position:sticky;top:0;z-index:2;margin:6px -14px;padding:8px 14px;background:#4a3a10;color:#ffe6a0}#dev output:empty{display:none}#dev .breit{grid-template-columns:minmax(0,1fr)}`;
document.head.append(css);
const knopf=h('button',{id:'devKnopf',type:'button','aria-label':'Dev-Menü öffnen',onclick:()=>auf()},'DEV'),haupt=h('main'),reiter=h('nav',{'aria-label':'Bereiche'}),meld=h('output',{'aria-live':'polite'}),dlg=h('dialog',{id:'dev','aria-label':'Dev-Menü'},reiter,haupt);
for(const e of['keydown','keyup'])dlg.addEventListener(e,q=>q.stopPropagation());for(const e of['click','pointerdown'])knopf.addEventListener(e,q=>q.stopPropagation());
/* Im Vollbild sieht man nur, was im Vollbild-Element liegt */
(document.querySelector('.wrap')||document.body).append(knopf,dlg);
let wo=sessionStorage.getItem('bm-dev-reiter')||'Springen';const melde=t=>{meld.textContent=t;if(t)haupt.scrollTop=0};
const zu=()=>dlg.open&&dlg.close(),auf=()=>{melde('');zeig(wo);/* Sonst drückt die Eingabetaste nach dem Schließen wieder den DEV-Knopf */knopf.blur();if(!dlg.open)dlg.showModal();knopf.classList.remove('rot')};
/* Etwas im Spiel starten: Fenster zu, dann los. Geht nur, wenn gerade nichts läuft */
function los(fn){if(D.titel){melde('Erst eine Station unter „Springen“ laden, dann geht das.');return}if(D.busy()||b.mode!=='map'){melde('Es läuft gerade noch etwas. Erst zu Ende spielen, oder oben unter „Schalter“ neu laden.');return}zu();D.audioInit();D.runScript(async()=>{D.hideTB();await fn();document.getElementById('screen').classList.remove('battle')})}
const B=(t,fn,k)=>h('button',{type:'button',class:k,onclick:fn},t),wahl=(L,an,fn)=>{const s=h('select',{onchange:()=>fn&&fn(s.value)});for(const x of L){const[w,t]=Array.isArray(x)?x:[x,x];const o=new Option(t,w);o.selected=String(w)===String(an);s.append(o)}return s};
const haken=(t,an,fn)=>{const i=h('input',{type:'checkbox',onchange:()=>fn(i.checked)});i.checked=!!an;return h('label',{},i,t)};
const KO={passend:true,ort:''};
const SEITEN={
  Springen(){const g=STATIONEN.map(([t,L])=>[h('h3',{},t),h('div',{class:'l'},L.map(([n,f])=>B(n,()=>{if(!f){localStorage.removeItem(D.SKEY);sessionStorage.setItem(LOS,'neu');location.reload();return}springe(f())})))]);
    const orte=wahl(Object.keys(b.MAPS).filter(k=>k!=='katak').map(k=>[k,({town:'Praetempus',hall:'Coach-Halle',gewoelbe:'Gewölbe'})[k]||k[0].toUpperCase()+k.slice(1)]),b.cur);
    return[h('p',{},'Jede Station lädt einen fertigen Spielstand mit passendem Team. Dein echter Stand bleibt, wie er ist.'),h('h3',{},'Mit dem jetzigen Stand woanders hin'),h('div',{class:'r'},orte,B('Hin',()=>los(async()=>{const m=orte.value,M=b.MAPS[m],H={town:[12,6],hall:[6,6]}[m]||[M.w>>1,M.h>>1];await D.warp(m,H[0],H[1],'down')}))),g]},
  Kampf(){const G=K.G&&b.mode==='battle';
    return[G?[h('h3',{},'Dieser Kampf'),h('div',{class:'r'},B('Sofort gewinnen',()=>entscheide(true),'go'),B('Sofort verlieren',()=>entscheide(false),'rot'))]:null,
      h('h3',{},'So wird gespielt'),h('div',{class:'r'},haken('Automat spielt für mich',AN.auto,v=>{AN.auto=v;K.auto=v?automat:null}),h('label',{},'Tempo',wahl([[1,'normal'],[.35,'schnell'],[.05,'Turbo']],K.tempo,v=>{K.tempo=+v}))),
      h('div',{class:'r'},haken('Team passend zum Gegner leihen',KO.passend,v=>KO.passend=v)),h('div',{class:'r'},h('label',{},'Stadion',wahl([['','wie immer'],...Object.keys(ORTE_KAMPF)],KO.ort,v=>KO.ort=v))),
      h('p',{},'Ergebnisse hier zählen nicht für die Geschichte. Dafür die Leute im Spiel ansprechen.'),
      GEGNER().map(([t,L])=>[h('h3',{},t),h('div',{class:'l'},L.map(([n,f,l,T])=>B(`${n} · Lv ${l}`,()=>los(()=>kaempfe(n,f,l,T,{...KO})))))])]},
  Team(){if(D.titel)return h('p',{},'Erst eine Station unter „Springen“ laden.');const neu=()=>{D.save();zeig('Team')},lv=(m,d)=>{m.lvl=Math.max(1,Math.min(100,m.lvl+d));m.xp=0;m.hp=null;m.mv=mv(m.lvl);neu()};
    const n=h('input',{list:'devNamen',placeholder:'Name, z. B. Kaihai','aria-label':'Ballmon'}),l=h('input',{type:'number',min:1,max:100,value:30,style:'width:88px','aria-label':'Level'});
    return[h('div',{class:'r'},B('Alle heilen',()=>{D.healAll();neu()}),B('+10 Kapseln',()=>{F.kap+=10;neu()}),B('Bindung aller auf 90',()=>{P.party.forEach(m=>m.bind=90);neu()}),B('Alle +5 Level',()=>{P.party.forEach(m=>{m.lvl=Math.min(100,m.lvl+5);m.hp=null;m.mv=mv(m.lvl)});neu()})),h('p',{},`Kapseln: ${F.kap} · Ball-Dex: ${b.dex} von ${b.DEXI.n} · Box: ${F.box.length}`),
      P.party.map((m,i)=>h('div',{class:'z breit'},h('div',{},h('b',{},`${nm(m)} · Lv ${m.lvl}`),h('small',{},`Bindung ${m.bind} · ${S[m.sid].type} · ${S[m.sid].pos}`)),h('div',{class:'r'},B('−1',()=>lv(m,-1)),B('+1',()=>lv(m,1)),B('+5',()=>lv(m,5)),wahl([[m.bind,'Bindung'],[10,'10: Burnout-Gefahr'],[35,'35: hört nicht'],[60,'60'],[80,'80: gibt alles'],[95,'95: All-Pro']],m.bind,v=>{m.bind=+v;neu()}),
        i?B('Nach vorn',()=>{P.party.splice(i,1);P.party.unshift(m);neu()}):null,b.EVO[nm(m)]?B('Entwickeln',()=>los(async()=>{const e=b.EVO[nm(m)];if(m.lvl<e[1])m.lvl=e[1];if(e[2])m.bind=Math.max(m.bind,e[2]);m.mv=mv(m.lvl);await K.evoSchau(m);D.save()})):null,P.party.length>1?B('Weg',()=>{P.party.splice(i,1);neu()},'rot'):null))),
      h('h3',{},'Dazuholen'),h('datalist',{id:'devNamen'},namen.map(x=>new Option(x))),h('div',{class:'r'},n,l,B('Holen',()=>{const x=namen.find(q=>q.toLowerCase()===n.value.trim().toLowerCase());if(!x){melde('Den Namen kenne ich nicht.');return}const g=Math.max(1,Math.min(100,+l.value||30)),m={sid:id(x),lvl:g,xp:0,hp:null,bind:75,mv:mv(g)};(P.party.length<6?P.party:F.box).push(m);neu();melde(`${x} ist ${P.party.includes(m)?'im Team':'in der Box'}.`)},'go')),
      h('div',{class:'r'},B('Alle 151 in die Box',()=>{for(const x of namen)F.box.push({sid:id(x),lvl:40,xp:0,hp:null,bind:75,mv:mv(40)});neu()}),B('Box leeren',()=>{F.box=[];neu()}))]},
  Quests(){return[h('p',{},'Jede Quest an jeder Stelle. „Los“ lädt einen Stand mit acht Siegeln und stellt dich neben die richtige Person.'),
    b.QUESTS.map(q=>{const s=wahl(Array.from({length:q.ende+1},(_,i)=>[i,i===0?'Anfang':i===q.ende?'fertig':'Stufe '+i]),Math.min(q.ende,b.qs(q.id)));return h('div',{class:'z'},h('div',{},h('b',{},q.name),h('small',{},q.ort)),h('div',{class:'r'},s,B('Los',()=>springe(questStand(q,+s.value)))))})]},
  Ansehen(){const Z=b.spiele,ZN={leuchtfeuer:'Leuchtfeuer (Portus)',takt:'Hämmern im Takt (Fornax)',schneeball:'Schneeballschlacht (Glacies)',greifer:'Greifautomat (Neonis)',inDenLauf:'In den Lauf werfen (Neonis)',nichtstun:'Nichts tun (Oleum)'};
    const evo=wahl(Object.keys(b.EVO).filter(x=>x!=='Vielper').map(x=>[x,`${x} → ${b.EVO[x][0]}`]),'Glimmzisch'),lied=wahl(Object.keys(D.SONGDEF).map(k=>[k,LIED[k]||k]),'waiver'),ton=wahl(K.LAUTE.map(k=>[k,TON[k]||k]),'knack');
    return[h('h3',{},'Musik'),h('div',{class:'r'},lied,B('Abspielen',()=>{D.audioInit();D.playSong(lied.value,true);melde('Läuft. Beim nächsten Ortswechsel kommt wieder das normale Lied.')},'go')),h('p',{},'Kein Ton? Erst prüfen, ob unten „Musik: an“ steht und das Handy nicht auf lautlos ist.'),
      h('h3',{},'Geräusche'),h('div',{class:'r'},ton,B('Abspielen',()=>{D.audioInit();K.ton(ton.value)},'go'),B('Nächstes',()=>{ton.selectedIndex=(ton.selectedIndex+1)%ton.options.length;D.audioInit();K.ton(ton.value)})),h('div',{class:'r'},B('Siegel-Fanfare',()=>{D.audioInit();D.sfxTrain()}),B('Etwas bekommen',()=>{D.audioInit();D.jingle()})),
      h('h3',{},'Zwischenspiele'),h('div',{class:'l'},Object.keys(Z).map(k=>B(ZN[k]||k,()=>{if(D.titel||b.mode!=='map'||D.busy()){los(()=>{});return}zu();D.audioInit();b.starte(Z[k](0))}))),
      h('h3',{},'Entwicklung'),h('div',{class:'r'},evo,B('Ansehen',()=>los(async()=>{const e=b.EVO[evo.value];await K.evoSchau({sid:id(evo.value),lvl:e[1],xp:0,hp:null,bind:90,mv:mv(e[1])})}))),
      h('h3',{},'Siegel'),h('div',{class:'r'},[1,2,3,4,5,6,7,8].map(n=>B(String(n),()=>los(()=>K.siegelKarte(n)))))]},
  Schalter(){const sl=[1,2,3].map(n=>[n,lies('mfhfb:ballmon2:dev:'+n)]),sag=d=>d?`${d.map} · ${d.siegel||0} Siegel · ${S[d.party[0].sid].name} Lv ${d.party[0].lvl}`:'leer';
    return[h('h3',{},'Laufen'),h('div',{class:'l'},haken('Schnell laufen',AN.schnell,v=>{AN.schnell=v;if(!v)P.spd=9}),haken('Durch Wände und Leute gehen',D.DEVF.geist,v=>D.DEVF.geist=v),haken('Keine wilden Ballmons',D.DEVF.ruhe,v=>{D.DEVF.ruhe=v}),haken('Sehr viele wilde Ballmons',D.DEVF.viel,v=>D.DEVF.viel=v)),
      h('h3',{},'Uhrzeit im Spiel'),h('div',{class:'r'},wahl([['','echte Uhr'],[6,'6 Uhr'],[12,'12 Uhr'],[18,'18 Uhr'],[1,'1 Uhr nachts']],AN.uhr==null?'':AN.uhr,v=>{AN.uhr=v===''?null:+v;b.uhr=AN.uhr;D.nebenStellen();b.legStellen()})),h('p',{},'Nur Penumbra achtet auf die Uhr. Es kommt morgens und abends.'),
      h('h3',{},'Festgefahren?'),h('div',{class:'r'},B('Neu laden ab dem letzten Speicherpunkt',()=>{sessionStorage.setItem(LOS,'1');location.reload()})),
      h('h3',{},'Merkplätze'),h('p',{},'Vor einer Entscheidung merken, danach zurückspringen.'),sl.map(([n,d])=>h('div',{class:'z'},h('div',{},h('b',{},'Platz '+n),h('small',{},sag(d))),h('div',{class:'r'},B('Merken',()=>{const j=jetzt();if(!j){melde('Noch gibt es nichts zu merken.');return}localStorage.setItem('mfhfb:ballmon2:dev:'+n,JSON.stringify(j));zeig('Schalter')}),h('button',{type:'button',disabled:!d,onclick:()=>laden(d)},'Laden')))),
      h('h3',{},'Dein echter Spielstand'),h('p',{},'Wird hierher kopiert. Was du hier machst, ändert ihn nicht.'),h('div',{class:'r'},h('button',{type:'button',disabled:!lies(ECHT),onclick:()=>laden(lies(ECHT))},lies(ECHT)?`Echten Stand testen: ${sag(lies(ECHT))}`:'Es gibt noch keinen echten Stand'))]},
  Melden(){const t=h('textarea',{placeholder:'Was ist dir aufgefallen? Ein Satz reicht.','aria-label':'Notiz'}),aus=h('textarea',{readonly:true,'aria-label':'Bericht','hidden':true});t.value=sessionStorage.getItem('bm-dev-notiz')||'';t.addEventListener('input',()=>sessionStorage.setItem('bm-dev-notiz',t.value));
    return[h('p',{},'Schreib kurz auf, was dir auffällt, und kopier den Bericht hierher in den Chat. Darin steckt, wo du stehst, die letzten Sätze und dein Dev-Stand. Damit kann ich genau dieselbe Stelle öffnen.'),t,
      h('div',{class:'r'},B('Bericht kopieren',async()=>{const d=jetzt();let c='';try{if(d)c=await D.packen(JSON.stringify(d))}catch(e){c=D.encodeSave(JSON.stringify(d))}
        const s=['BALL-MON-BERICHT v43',t.value.trim()?'Notiz: '+t.value.trim():'Notiz: –',`Ort: ${b.cur} ${P.x},${P.y} (${b.mode})${letzterKampf?' · letzter Testkampf: '+letzterKampf:''}`,`Bildschirm: ${innerWidth}×${innerHeight}, ${devicePixelRatio}x`,`Schalter: ${[AN.auto&&'Automat',AN.schnell&&'schnell',D.DEVF.geist&&'Geist',AN.uhr!=null&&AN.uhr+' Uhr'].filter(Boolean).join(', ')||'keine'}`,'Letzte Sätze:',...SAETZE.slice(-8).map(x=>'  '+x),'Fehler: '+(FEHLER.length?'\n  '+FEHLER.join('\n  '):'keine'),'Stand: '+(c||'noch keiner')].join('\n');
        let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch(e){}aus.value=s;aus.hidden=false;if(!ok){aus.focus();aus.select();try{ok=document.execCommand('copy')}catch(e){}}melde(ok?'Kopiert! Jetzt im Chat einfügen.':'Automatisch kopieren ging nicht. Der Bericht steht unten: markieren und kopieren.')},'go')),aus,
      h('h3',{},'Fehler in dieser Sitzung'),FEHLER.length?h('div',{class:'l'},FEHLER.map(f=>h('p',{},f))):h('p',{},'Bisher keine.'),h('h3',{},'Letzte Sätze'),SAETZE.slice(-8).map(x=>h('p',{},x))]}};
const LIED={town:'Praetempus',hall:'Coach-Halle',route:'Routen',wild:'Wilde Ballmons',battle:'Trainer-Kampf',dream:'Superb Owl',champ:'Champion',waiver:'Die Waiver',wiese:'Die Wiese',heist:'Heist'};for(const k of Object.keys(D.SONGDEF))LIED[k]=LIED[k]||k[0].toUpperCase()+k.slice(1);
const TON={knack:'Knacken',lauf:'Rennen',leer:'Leer, falsch',stoss:'Schubser',kicher:'Kichern',blip:'Text',ok:'Bestätigen',pfiff:'Pfiff',weg:'Ball weg',rolle:'Purzelbaum',hui:'Hui',pop:'Plopp',klack:'Klacken',kreide:'Kreide',ep:'Erfahrung',spez:'Spezialzug',runter:'Licht aus',menge:'Publikum',jubel:'Jubel',rums:'Rums',kick:'Kick',tick:'Ticken',summ:'Tafel summt',treib:'Antreiben'};
function zeig(n){wo=n;sessionStorage.setItem('bm-dev-reiter',n);reiter.replaceChildren(...Object.keys(SEITEN).map(k=>h('button',{type:'button','aria-pressed':String(k===n),onclick:()=>{melde('');zeig(k);haupt.scrollTop=0}},k)),h('button',{type:'button',class:'x',onclick:zu,'aria-label':'Schließen'},'✕'));
  const alt=haupt.scrollTop;haupt.replaceChildren(meld,...[SEITEN[n]()].flat(9).filter(Boolean));haupt.scrollTop=alt}
addEventListener('keydown',e=>{if(e.key==='0'&&!dlg.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();auf()}});
addEventListener('pointerdown',()=>{if(!D.titel)D.audioInit()});
{const l=document.getElementById('devLink');if(l){l.textContent='🎮 Normales Spiel';l.href='./'}}
b.devMenue={auf,zu,zeig,STATIONEN,questStand,stand,springe,laden,automat,entscheide,GEGNER,kaempfe,FEHLER,neben};
/* Nach einem Sprung direkt weiterspielen */
{const l=sessionStorage.getItem(LOS);if(l!=null){sessionStorage.removeItem(LOS);if(l==='neu')D.start(true);else{if(l!=='1'){AN.uhr=+l;b.uhr=AN.uhr}D.start(false)}}else auf()}
}
