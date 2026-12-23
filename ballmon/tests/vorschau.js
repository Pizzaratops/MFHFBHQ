/* Nur in der Vorschau-Fassung (build_artifact.py --vorschau): im Titelbild direkt zu einer Stadt springen.
   Jeder Sprung baut einen passenden Spielstand. Der vorige Stand der Vorschau bleibt als Backup erhalten. */
{const b=window.__bm,S=b.STARTERS,id=n=>S.findIndex(s=>s.name===n);
const TEAMS=[['Glimmzisch','Haftling','Krokolino','Schotterkatz','Spähling','Hoppkick']],REIHE=['mia','udo','sora','moench','aufseher','jana','pit','marlo','ole','rita','bruno','mats','liv','mags','lou','nina','rocco','vince','guard1','guard2','guard3','thorne','hank','karim','zahra','beau','odette','doc'];
const form=(n,l)=>{for(let i=0;i<4;i++){const e=b.EVO[n];if(e&&l>=e[1])n=e[0];else break}return n};
const mv=l=>({P:l>=24?2:l>=6?1:0,R:l>=30?2:l>=12?1:0,S:l>=36?2:l>=18?1:0});
const team=(l,n)=>TEAMS[0].slice(0,n).map((q,i)=>({sid:id(form(q,l-(i>2?1:0))),lvl:l-(i>2?1:0),xp:0,hp:null,bind:76-i*2,mv:mv(l-(i>2?1:0))}));
const bis=k=>{const o={};for(const t of REIHE.slice(0,REIHE.indexOf(k)+1))o[t]=1;return o};
const SPAET={k2:1,sh:2,sc:2,ne:1,ka:1,hi:1,hl:1,hf:1,hs:1,rp:1,ol:1,oi:1};
const ORTE=[
  ['Route 1: wilde Ballmons',{map:'route',x:11,y:4,dir:'down',siegel:0,rg:0,wr:2,tr:{},party:team(5,1),kap:8}],
  ['Messis: Hilde (Regel 1)',{map:'messis',x:17,y:17,dir:'up',siegel:0,rg:0,wr:2,tr:bis('udo'),party:team(8,3)}],
  ['Altus: Sora (Regel 2)',{map:'altus',x:17,y:17,dir:'up',siegel:1,rg:1,tr:bis('moench'),k2:1,party:team(12,4)}],
  ['Portus: Marlo (Regel 3)',{map:'portus',x:17,y:16,dir:'up',siegel:2,rg:2,tr:bis('pit'),k2:1,party:team(17,6)}],
  ['Fornax: Bruno (Regel 4)',{map:'fornax',x:17,y:8,dir:'up',siegel:3,rg:3,tr:bis('rita'),k2:1,sh:1,party:team(20,6)}],
  ['Siccum: die Kinder',{map:'siccum',x:14,y:13,dir:'up',siegel:4,rg:4,tr:bis('bruno'),k2:1,sh:2,sc:2,party:team(21,6)}],
  ['Glacies: Mags (Regel 5)',{map:'glacies',x:17,y:17,dir:'up',siegel:4,rg:4,tr:bis('liv'),k2:1,sh:2,sc:2,party:team(24,6)}],
  ['Neonis: Vince (Regel 6)',{map:'neonis',x:17,y:8,dir:'up',siegel:5,rg:5,tr:bis('nina'),k2:1,sh:2,sc:2,ne:1,party:team(28,6)}],
  ['Oleum: Zahra (Regel 7)',{map:'oleum',x:17,y:17,dir:'up',siegel:6,rg:6,tr:bis('karim'),k2:1,sh:2,sc:2,ne:1,ka:1,hi:1,hl:1,hf:1,hs:1,rp:1,ol:1,oi:1,party:team(36,6)}],
  ['Route 8: in den Nebel',{map:'route8',x:1,y:6,dir:'right',siegel:7,rg:7,tr:bis('zahra'),...SPAET,party:team(40,6)}],
  ['Palus: Doc (Regel 8)',{map:'palus',x:16,y:17,dir:'up',siegel:7,rg:7,tr:bis('odette'),...SPAET,pa:1,party:team(43,6)}],
  ['Nach dem achten Siegel: Mags',{map:'glacies',x:17,y:17,dir:'up',siegel:8,rg:8,tr:bis('doc'),...SPAET,pa:1,li:1,party:team(44,6)}]
].concat(window.__orte||[]);
/* Ergebnisse für den Spielplan, passend zum Sprungziel */
const SN={hilde:[14,7,1],sora:[13,10,1],marlo:[7,14,-1],ole:[14,7,1],bruno:[21,14,1],mags:[10,7,1],vince:[14,10,1],hank:[14,7,1],karim:[7,10,-1],zahra:[17,14,1],beau:[14,7,1],odette:[14,0,1]};
const plan=o=>({pd:o.siegel?1:0,sn:Object.fromEntries(Object.entries(SN).filter(([k])=>k==='hilde'?o.siegel:o.tr[k]))});
const w=document.createElement('label'),s=document.createElement('select');w.className='sprung';w.append('Zum Ausprobieren: ',s);
s.append(new Option('Stadt wählen …',''),...ORTE.map(([n],i)=>new Option(n,i)));
for(const e of['click','pointerdown','keydown'])w.addEventListener(e,q=>q.stopPropagation());
s.addEventListener('change',()=>{const o=ORTE[s.value];if(!o)return;b.laden(Object.assign({name:'Rookie',starter:0,bind:76,box:[],kap:8,items:[],ms:true,rec:[o[1].siegel,0]},plan(o[1]),o[1]))});
document.getElementById('title').append(w);
const st=document.createElement('style');st.textContent='.sprung{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:16px;color:#fff;text-shadow:0 1px 0 #1b3a1f}.sprung select{font:inherit;font-size:16px;min-height:44px;max-width:62vw;padding:4px 8px;border:3px solid #1b1f1a;border-radius:8px;background:#f8f8f0;color:#1b1f1a;text-shadow:none}@media (max-width:640px){.sprung{margin-top:4px;gap:6px;font-size:14px}.sprung select{min-height:40px}#title.ov .mons{display:none}}';document.head.append(st)}
