/* Balance-Simulation: spielt jeden Trainer viele Male mit verschiedenen Spielweisen, ohne Browser.
   Aufruf über balance.py. Direkt: node simulation.js daten.json [Anzahl] [Trainerteil] [stimmen]
   „stimmen“ sucht für jeden Trainer das Können (kl, in Yards), mit dem ein lesender Mensch die Zielquote erreicht. */
const fs=require('fs'),vm=require('vm');
const D=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),src=D.regeln;
const X=vm.runInNewContext(src+';({seite,neuesSpiel,plan,merke,spiele,folge,naechster,verlaengerung,neuerAngriff,zuege,quote,empfehlung,kickChance,sicher,mutig,LOSES,BEATS,DREI,rangNachLevel,artVon,besteArt,deckt,hatForm,kannDecken,kannWerfen,bisLinie,bisEnde,puste,letzteChance,anstoss,luft,FORM})',{Math,Object,Array});
const S=D.S,T=D.T,EVO=D.EVO;
let seed=7;const r=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const T2W={power:'Walze',sprint:'Lauf',finte:'Trickpass',lang:'Bogen'},KOMP={power:'lang',sprint:'finte',finte:'power',lang:'sprint'};
function mon(name,lvl,entw){let s=S.find(q=>q.name===name);if(!s)throw name;if(entw)for(let i=0;i<4;i++){const e=EVO[s.name];if(e&&lvl>=e[1])s=S.find(q=>q.name===e[0]);else break}
  const hp=Math.round(s.st.hp*(1+(lvl-5)*.06)),kd=X.besteArt(s.st),spez=[{n:s.offSp,nd:s.defSp,k:X.artVon(s.offKind,s.offSp),kd,t:s.type,kost:1,plus:0}];
  if(lvl>=25){const k2=KOMP[s.offKind];spez.push({n:T2W[k2],nd:s.defSp,k:X.artVon(k2,T2W[k2]),kd,t:s.type,kost:1,plus:0,zweit:1})}
  if(lvl>=40)spez.push({n:'SIG',nd:s.defSp,k:X.artVon(s.offKind,''),kd,t:s.type,kost:2,plus:2.5,sig:1,zweit:1});
  return{name:s.name,typ:s.type,lvl,st:s.st,rang:X.rangNachLevel(lvl),spez,hp,max:hp,bind:70,kicker:s.pos==='Kicker'}}
/* wie im Spiel: der vordere hat alle Spezialzüge, die anderen nur ihren stärksten */
const paar=M=>M.map((m,i)=>i?Object.assign({},m,{spez:[Object.assign({},m.spez.find(x=>x.sig)||m.spez[0],{zweit:0})]}):m);
const STUFE={mia:0,udo:0,hilde:1,moench:2,sora:2,aufseher:2,jana:3,pit:3,marlo:3,ole:4,rita:4,bruno:4,mats:5,liv:5,mags:5,lou:6,nina:6,rocco:6,vince:6,guard1:4,guard2:4,guard3:4,thorne:4,hank:7,karim:7,zahra:7,beau:4,odette:4,doc:5,ferrum:7,aquila:7,aurelian:7,ultima:7};
const LV={hilde:8,moench:10,sora:12,aufseher:13,jana:14,pit:15,marlo:17,ole:18,rita:18,bruno:20,mats:22,liv:22,mags:24,lou:26,nina:26,rocco:27,vince:28,guard1:29,guard2:29,guard3:30,thorne:31,hank:32,karim:32,zahra:34,beau:40,odette:40,doc:42,ferrum:45,aquila:46,aurelian:47,ultima:48};
const TEAMS=[['Glimmzisch','Spähling','Kieselkopf','Hoppkick','Möwling','Schotterkatz'],['Haftling','Schotterkatz','Igelball','Flossling','Spähling','Kieselkopf'],['Krokolino','Hoppkick','Pusteball','Tintling','Schraubling','Spähling']];
const plus=+process.env.PLUS||0;
const KL=Object.fromEntries(Object.entries(T).map(([k,t])=>[k,t.kl||0]));
/* Spielweisen: geben {m,kick,knie,an} zurück und stellen Formation und Deckung ein */
const wahl={
  zufall(G,p){const M=X.zuege(G,'me',G.hat==='me'?'a':'d').filter(z=>!z.sp||G.me.en>=(z.kost||1));if(X.hatForm(G)&&r()<.3)G.form.me=G.hat==='me'?'IPS'[Math.floor(r()*3)]:'BN'[Math.floor(r()*2)];if(!X.hatForm(G))G.deckt.me=r()<.5;
    if(G.hat==='me'&&G.stufe>=2&&r()<(G.versuch===4?.4:.05))return{kick:true};return{m:M[Math.floor(r()*M.length)]}},
  mensch(G,p,mut=.3){ // liest, meistens sicher, manchmal mutig
    const ich=G.hat==='me',n=X.bisLinie(G);
    if(ich&&G.stufe>=2&&G.versuch===4){const q=X.kickChance(G,'me'),rueck=G.pkt.foe-G.pkt.me;if(!(X.letzteChance(G)&&rueck>3)&&(n>=3&&q>.35||q>.7))return{kick:true}}
    if(ich&&G.uhr!=null&&G.pkt.me>G.pkt.foe&&G.viertel>=G.viertelMax&&G.uhr<70&&G.versuch<4)return{knie:true};
    if(X.hatForm(G)){if(ich){G.form.me=p.form==='N'?(r()<.8?'I':'P'):(r()<.6?'S':'P')}else G.form.me=p.form==='S'||p.winkt?(r()<.8?'N':'B'):'B'}else if(!ich)G.deckt.me=p.winkt?r()<.85:r()<.15;
    const M=X.zuege(G,'me',ich?'a':'d');
    if(ich&&X.kannWerfen(G,'me')){const frei=p.form?p.form==='B':!p.schaut;if(frei&&n>2&&r()<.55){const s=M.filter(z=>z.k==='W'&&z.sp&&G.me.en>=z.kost);return{m:s.length&&r()<.4?s[0]:M.find(z=>z.k==='W'&&!z.sp)}}}
    let k;if(p.sicht===2||p.sicht===3)k=r()<mut?X.mutig(p.haltung):X.sicher(p.haltung);else if(p.sicht===1)k=X.LOSES[p.k];else k=X.DREI[Math.floor(r()*3)];
    const sp=M.filter(z=>z.k===k&&z.sp&&G.me.en>=(z.kost||1));return{m:sp.length&&r()<.5?sp[0]:M.find(z=>z.k===k&&!z.sp)}},
  sicher(G,p){return wahl.mensch(G,p,0)},
  tafel(G,p){const ich=G.hat==='me';let b=null,bw=-1e9;const F=X.hatForm(G)?(ich?['I','P','S']:['B','N']):[null];const f0=G.form.me;
    const W=X.zuege(G,'me',ich?'a':'d').filter(z=>!z.sp||G.me.en>=(z.kost||1)).map(m=>({m}));if(ich&&G.stufe>=2)W.push({kick:true});if(ich&&G.uhr!=null&&G.pkt.me>G.pkt.foe&&G.viertel>=G.viertelMax&&G.uhr<70&&G.versuch<4)W.push({knie:true});
    if(!X.hatForm(G)&&!ich)G.deckt.me=p.winkt;
    const e=X.empfehlung(G,p,W);G.form.me=e.form;return e.w}
};
function spiel(id,art){
  if(process.env.FAIR)T.vince.gim='flutlicht';const t=T[id],st=STUFE[id],lv=LV[id]+plus,fn=t.fmt,en=t.champ?3:2;let hf=null;
  const foe=[];for(let i=0;i<t.team.length;i+=fn)foe.push(X.seite(paar(t.team.slice(i,i+fn).map(([n,l])=>mon(n,l))),en));
  const tm=TEAMS[Math.floor(r()*3)].map(n=>mon(n,lv,true)),me=[];if(fn===1)for(const m of tm.slice(0,3))me.push(X.seite([m],en));else for(let i=0;i+fn<=6;i+=fn)me.push(X.seite(paar(tm.slice(i,i+fn)),en));
  const uhr=st>=5&&!/guard|thorne/.test(id);if(id==='doc')t.gim='moor';
  const G=X.neuesSpiel({kl:KL[id]==null?(+process.env.KL||0):KL[id],stufe:st,me:me[0],foe:foe[0],gim:t.gim,ai:t.ai,runden:t.champ?(st>=3?3:2):2,dunkel:/guard|thorne|beau|odette/.test(id)});if(uhr){G.viertelSek=t.champ?170:190;G.viertelMax=t.champ?4:2;G.uhr=G.viertelSek}
  let fi=0,mi=0,zahl=0,td=[0,0],an=[0,0],leer=0;const neu=(w,a)=>{X.neuerAngriff(G,w,a);an[w==='me'?0:1]++;if(G.gim==='wind')G.wind=[-1,0,1][Math.floor(r()*3)]};neu('me');
  const dreh=()=>{const v=foe.slice(fi+1).concat(foe.slice(0,fi+1)).find(f=>f.hp>0);if(v){fi=foe.indexOf(v);G.foe=v}};
  let aus=null;
  for(let i=0;i<400&&!aus;i++){
    if(G.gim==='laerm'&&G.hat==='me'&&r()<.2&&G.me.bind<70){G.u=Math.max(1,G.u-5)}
    const p=X.plan(G,r);let w=p.kick||p.knie?{m:X.zuege(G,'me','d')[0]}:wahl[art](G,p);X.merke(G,p,w);const e=X.spiele(G,w,p,r);zahl++;if(e.ende)td[e.C==='me'?0:1]++;
    if(G.me.hp<=0){leer++;const nx=me.find(f=>f.hp>0);if(!nx){aus='verloren';break}G.me=nx}
    if(G.foe.hp<=0){const nx=foe.find(f=>f.hp>0);if(!nx){aus='gewonnen';break}G.foe=nx;fi=foe.indexOf(nx)}
    const f=X.folge(G,e);
    if(f.uhr==='schluss'){if(G.pkt.me===G.pkt.foe){X.verlaengerung(G);neu('me');continue}break}
    if(f.uhr==='viertel'&&(G.viertel===3||G.viertelMax===2))dreh();
    if(f.wechsel){const o=X.naechster(G,f);if(o==='ende')break;an[G.hat==='me'?0:1]++;if(o==='runde')dreh();if(G.gim==='wind')G.wind=[-1,0,1][Math.floor(r()*3)]}
  }
  let dm=G.pkt.me,df=G.pkt.foe;if(id==='sora'&&!aus){const pk=(f,d)=>Math.min(.95,Math.max(.12,1.2-(d-10)/55+(f.kick-55)/200));for(const d of[35,45,55]){if(r()<pk(G.me,d))dm+=3;if(r()<pk(G.foe,d))df+=3}if(dm===df){r()<.5?dm+=3:df+=3}}
  return{sieg:aus==='gewonnen'||!aus&&dm>df,zahl,td,an,pm:G.pkt.me,pf:G.pkt.foe,hp:X.puste(G.me),aus,leer}}
{
  const N=+process.argv[3]||1000,F=process.argv[4]&&process.argv[4]!=='-'?process.argv[4]:'',ST=process.argv[5]==='stimmen';const Q=['zufall','mensch','sicher','tafel'];
  const ZIEL={hilde:.76,moench:.85,sora:.72,aufseher:.8,jana:.86,pit:.86,marlo:.72,ole:.86,rita:.86,bruno:.71,mats:.86,liv:.86,mags:.7,lou:.9,nina:.9,rocco:.88,vince:.82,guard1:.84,guard2:.84,guard3:.8,thorne:.68,hank:.89,karim:.89,zahra:.79,beau:.86,odette:.86,doc:.6,ferrum:.8,aquila:.76,aurelian:.72,ultima:.7};
  if(ST){T.vince.gim='flutlicht';for(const id in ZIEL){if(F&&!id.match(F))continue;let a=-2,b=6;for(let i=0;i<9;i++){const m=(a+b)/2;KL[id]=m;let s=0;for(let j=0;j<N;j++)s+=spiel(id,STUFE[id]>=6?'tafel':'mensch').sieg;if(s/N>ZIEL[id])a=m;else b=m}console.log(id,Math.round((a+b)/2*10)/10)}process.exit()}
  const aus={};console.log('Trainer     Lv  '+Q.map(q=>q.padStart(8)).join('')+'   Züge  TD-Quote du/er  Punkte     Puste  erschöpft(du/er)');
  for(const id of Object.keys(LV)){if(F&&!id.match(F))continue;let z='',d=null;for(const q of Q){const A=Array.from({length:N},()=>spiel(id,q)),s=A.filter(a=>a.sieg).length/N*100;z+=(s.toFixed(0)+'%').padStart(8);if(q==='mensch')d=A;(aus[id]=aus[id]||{})[q]=s}
    const m=f=>d.reduce((s,a)=>s+f(a),0)/N;console.log(id.padEnd(11),String(LV[id]+plus).padStart(2),z,m(a=>a.zahl).toFixed(0).padStart(6),(100*m(a=>a.td[0])/m(a=>a.an[0])).toFixed(0).padStart(6)+'/'+(100*m(a=>a.td[1])/m(a=>a.an[1])).toFixed(0),'   '+m(a=>a.pm).toFixed(0)+':'+m(a=>a.pf).toFixed(0),m(a=>a.hp).toFixed(0).padStart(8),(100*m(a=>a.aus==='verloren')).toFixed(0)+'/'+(100*m(a=>a.aus==='gewonnen')).toFixed(0))}
  console.log('JSON '+JSON.stringify(aus))
}
