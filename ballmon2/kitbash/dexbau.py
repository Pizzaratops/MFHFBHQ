#!/usr/bin/env python3
"""Baut ../dex.html neu: Texte aus dex.json, Bilder, Typen, Positionen und Spielzüge direkt aus dem Spiel. Aufruf: python3 dexbau.py
Neue Ballmons: in dex.json an der richtigen Stelle eintragen, die Nummern ergeben sich aus der Reihenfolge. Nummer 151 ist Ovation. Verraten wird das hier erst, wenn das Finale spielbar ist."""
import json, re, sys, pathlib, html
HIER = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HIER.parent / 'tests'))
from helpers import serve, sync_playwright
SPIEL = (HIER.parent / 'index.html').read_text(encoding='utf8'); ATLAS = re.search(r"ATLAS\.src='(data:image/png;base64,[^']+)'", SPIEL).group(1)
srv, url = serve()
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page(); p.route('**/fonts.g*/**', lambda r: r.abort()); p.goto(url); p.wait_for_function('!!window.__bm')
    M = {m['n']: m for m in p.evaluate("()=>{const S=__bm.STARTERS;return S.map((s,i)=>({n:s.name,t:s.type,p:s.pos,i:s.cv.idx,off:s.offSp,art:s.offKind,def:s.defSp,b:!!s.burnout,leg:!!s.leg,sig:(__bm.extra({sid:i,lvl:45})[1]||{}).n}))}")}
    b.close()
srv.shutdown()
ART = dict(power='Power', sprint='Sprint', finte='Finte', lang='Lang'); FARBE = dict(Feuer='#d8541c', Wald='#3f8f34', Wasser='#2f74cc', Erde='#96682c', Wind='#4f8ba6', Licht='#b98a08', Schatten='#6a4a9a', Eis='#2f98b4', Stahl='#64728e', Blitz='#a88400', Normal='#7a7468')
e = html.escape; G = json.loads((HIER / 'dex.json').read_text(encoding='utf8')); nr = 0; kacheln = []; teile = []; namen = set()
typ = lambda t: ''.join(f'<span class="pill" style="background:{FARBE[x]}">{x}</span>' for x in t.split('/'))
bild = lambda m, art, kl: f'<canvas width="64" height="64" class="{kl}" data-i="{m["i"]}" data-a="{art}" role="img" aria-label="{e(m["n"])}{", von hinten" if art in "bB" else ""}"></canvas>'
for g in G:
    leg = g['name'] == 'Legendär'; viel = g['name'] == 'Vielper'; K = []
    for c in g['karten']:
        S = [(M[n], l) for n, l in c['stufen']]; figs = []
        for i, (m, l) in enumerate(S):
            nr += 1; namen.add(m['n']); z = f'#{nr:03}'; kacheln.append(f'<a href="#n{nr}" data-t="{e(m["t"])}{"/Legendär" if leg else ""}"{" class=gold" if leg else ""}>{bild(m, "f", "")}<small>{z}</small><b{" class=l" if len(m["n"]) > 11 else ""}>{e(m["n"])}</b></a>')
            if i and not viel: figs.append('<div class="ar" aria-hidden="true">›</div>')
            figs.append(f'<figure id="n{nr}">{bild(m, "f", "")}<figcaption><small>{z}</small><b>{e(m["n"])}</b><span>{e(l)}</span></figcaption></figure>')
        a, z = S[0][0], S[-1][0]; pos = a['p'] + (f' · Endstufe {z["t"].replace("/", " / ")}' if len(S) > 1 and z['t'] != a['t'] and not viel else '')
        titel = a['n'] + ('-Linie' if len(S) > 1 and not viel else ''); mv = f'{a["off"]} ({ART[a["art"]]}) · {a["def"]} (Abwehr) · {a["sig"]} (Signature, Lv 40)' if a['sig'] and 'Supernova' not in a['sig'] else f'{a["off"]} ({ART[a["art"]]}) · {a["def"]} (Abwehr)'
        if viel: mv = ' · '.join(f'{m["n"]}: {m["sig"]}' for m, _ in S[1:])
        hinten = ''.join(bild(m, 'b', '') for m, _ in S); burn = ''.join(bild(m, 'F', '') for m, _ in S) if not leg else ''
        K.append(f'<section class="card{" goldk" if leg else ""}" style="--c:{c["farbe"]}"><header><h3>{e(titel)}</h3><p class="tag">{typ(a["t"])}{e(pos)}</p><p class="reg">{e(c["ort"])}</p></header>\n<div class="evo{" viel" if viel else ""}">{"".join(figs)}</div><div class="grid"><div><p>{e(c["text"])}</p><p class="mv">{e(mv)}</p></div><div class="side"><div class="mini">{hinten}</div>' + (f'<div class="mini burn">{burn}</div>' if burn else '') + f'</div></div><p class="base">Basis: {e(c["basis"])} (Tuxemon, CC BY-SA 4.0)</p></section>')
    teile.append(f'<h2 class="sec">{e(g["name"])}</h2>' + '\n'.join(K))
fehlt = [n for n, m in M.items() if not m['b'] and n not in namen and n != 'Ovation']; assert not fehlt and nr == 150, (nr, fehlt)
teile.append('<section class="card goldk frei" style="--c:#c8a020" id="n151"><header><h3>#151 · ???</h3><p class="tag">Typ unbekannt</p><p class="reg">Ort unbekannt</p></header><p>Das Spiel gibt es nur seinetwegen. Wer es sucht, hat es längst dabei.</p></section>')
kacheln.append('<a href="#n151" class="gold leer" data-t="Legendär"><i>?</i><small>#151</small><b>???</b></a>')
# Wer Ovi im Finale hat schlüpfen lassen, sieht hier, was drin war. Das Spiel merkt es sich im Spielstand unter au.ov
o = M['Ovation']; teile.append(f'<section class="card goldk ovation" style="--c:#c8a020" hidden><header><h3>#151 · Ovation</h3><p class="tag">{typ(o["t"])}Steckte die ganze Zeit in Ovi</p><p class="reg">Schlüpft im Finale in Aurum</p></header>\n<div class="evo"><figure id="n151o">{bild(o, "f", "")}<figcaption><small>#151</small><b>Ovation</b><span>war nie ein Ball</span></figcaption></figure></div><div class="grid"><div><p>Das Ei, mit dem die Ballmons das erste Spiel gespielt haben. Es musste warm bleiben, also haben sie es von einem Ende der Wiese zum anderen getragen. Gewonnen hat dabei nie jemand. Nach hundert Jahren am Spielfeldrand ist es endlich geschlüpft.</p><p class="mv">{e(o["off"])} ({ART[o["art"]]}) · {e(o["def"])} (Abwehr) · {e(o["sig"] or "Standing Ovation")} (Signature, Lv 40)</p></div><div class="side"><div class="mini">{bild(o, "b", "")}</div></div></div></section>')
kacheln.append(f'<a href="#n151o" class="gold ovation" data-t="{e(o["t"])}/Legendär" hidden>{bild(o, "f", "")}<small>#151</small><b>Ovation</b></a>')
chips = ''.join(f'<button type="button" data-f="{t}">{t}</button>' for t in list(FARBE) + ['Legendär'])
CSS = """:root{--bg:#0f1a30;--card:#16264a;--ink:#f2f4f8;--dim:#a2b2cc}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:14px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:radial-gradient(circle at 50% -10%,#24407a,var(--bg) 55%) no-repeat var(--bg);color:var(--ink);font:15px/1.55 system-ui,sans-serif;padding:22px 14px 50px}
main{max-width:1040px;margin:0 auto}h1{font:700 30px/1.1 'Courier New',monospace;margin:0}.lead{color:var(--dim);max-width:780px;margin:8px 0 14px}a{color:#ffd166}canvas{image-rendering:pixelated;display:block}
h2.sec{font:700 15px 'Courier New',monospace;letter-spacing:2px;color:#ffd166;margin:30px 0 10px;text-transform:uppercase}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.chips button{font:600 13px system-ui,sans-serif;color:var(--ink);background:var(--card);border:1px solid #35508c;border-radius:99px;padding:6px 12px;cursor:pointer}.chips button[aria-pressed=true]{background:#ffd166;border-color:#ffd166;color:#1a1408}
.alle{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:6px}.alle a{display:flex;flex-direction:column;align-items:center;background:linear-gradient(#f8f4dc,#e4ecc4);border-radius:10px;padding:4px 2px 6px;text-decoration:none;color:#283048;min-width:0}.alle a:hover,.alle a:focus-visible{outline:3px solid #ffd166}
.alle small{color:#6c7488;font:11px 'Courier New',monospace}.alle b{font-size:11.5px;line-height:1.2;text-align:center}.alle b.l{font-size:10.5px;letter-spacing:-.2px}.alle .gold{background:linear-gradient(#fff4c0,#f0d878)}.alle i{font:700 40px/64px 'Courier New',monospace;color:#b89830}.alle a[hidden]{display:none}.alle a{position:relative}.alle .da::after{content:'';position:absolute;right:6px;top:6px;width:13px;height:9px;border-radius:50%;background:linear-gradient(90deg,transparent 45%,#fff 45% 55%,transparent 55%),#a8562a;box-shadow:0 0 0 1.5px #3a2010}.zahl{margin:0 0 12px}.zahl b{color:#ffd166}
.card{background:var(--card);border-radius:16px;padding:16px 18px;margin-bottom:16px;border-left:6px solid var(--c)}
.card header{display:flex;gap:6px 14px;flex-wrap:wrap;align-items:baseline}.card h3{margin:0;font-size:21px;line-height:1.3}.tag{margin:0;color:var(--dim)}.reg{margin:0 0 0 auto;color:var(--dim);font-size:13px}
.pill{color:#fff;border-radius:99px;padding:1px 9px;font-weight:700;font-size:12.5px;margin-right:6px}
.evo{display:flex;align-items:flex-end;justify-content:center;gap:4px;background:linear-gradient(#f8f4dc,#e4ecc4);border-radius:12px;padding:10px 6px 8px;margin:10px 0;flex-wrap:wrap}.goldk .evo{background:linear-gradient(#fff8dc,#f0e0a8)}
.evo figure{margin:0;text-align:center;scroll-margin-top:80px}.evo canvas{width:128px;height:128px;margin:0 auto}.evo figure:target{outline:3px solid #e8762a;outline-offset:2px;border-radius:8px}
figcaption{color:#283048;font-size:12.5px;line-height:1.3}figcaption b{display:block;font-size:14.5px}figcaption span{color:#5a6478}figcaption small{color:#6c7488;font-family:'Courier New',monospace}
.viel{gap:10px 18px}.ar{font-size:30px;color:#8a94a8;padding-bottom:55px}
.grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:16px;align-items:start}.grid p{margin:0 0 6px}.mv{color:#ffd166;font-size:13.5px}
.side{display:grid;gap:4px}.mini{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;background:#e8eed0;border-radius:8px;padding:3px}.mini canvas{width:64px;height:64px}.burn{background:#3d3550}
.base{color:var(--dim);font-size:11.5px;margin:8px 0 0}.frei p:last-child{margin:10px 0 0}.fuss{color:var(--dim);font-size:12.5px;margin:24px 0 0}
@media(max-width:720px){.grid{grid-template-columns:minmax(0,1fr)}.ar{display:none}.reg{margin:0}.card{padding:14px 12px}}"""
JS = """const A=new Image();A.onload=()=>{const hsv=(r,g,b)=>{r/=255;g/=255;b/=255;const x=Math.max(r,g,b),d=x-Math.min(r,g,b);let h=0;if(d){h=x===r?((g-b)/d)%6:x===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,x?d/x:0,x]},rgb=(h,s,v)=>{s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;return(h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x]).map(q=>Math.round((q+m)*255))};
for(const c of document.querySelectorAll('canvas')){const g=c.getContext('2d'),a=c.dataset.a;g.drawImage(A,/b/i.test(a)?64:0,c.dataset.i*64,64,64,0,0,64,64);if(a==='F'){const im=g.getImageData(0,0,64,64),d=im.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;if(d[i+3]===254){d[i]=255;d[i+1]=56;d[i+2]=40;continue}const[h,s,v]=hsv(d[i],d[i+1],d[i+2]),o=s<.15&&v>.85?rgb(265,.08,.62):(h<15||h>340)&&s>.5&&v>.5?v>.8?rgb(5,.95,1):rgb(355,.9,.7):rgb(s>.2?h*.15+265*.85:265,Math.min(.45,s*.5+.1),v*.55);[d[i],d[i+1],d[i+2]]=o}g.putImageData(im,0,0)}}};A.src=document.getElementById('atlas').textContent;
try{const d=JSON.parse(localStorage.getItem('mfhfb:ballmon2:save2')||'null');if(d&&d.au&&d.au.ov){for(const q of document.querySelectorAll('.ovation'))q.hidden=false;for(const q of document.querySelectorAll('#n151,.leer'))q.hidden=true;const l=document.querySelector('.lead b');if(l)l.textContent='151 von 151.';window.__ov=1}
if(d&&typeof d.dx==='string'){const F=__FOLGE__,da=new Set;[...d.dx].forEach((z,i)=>{const v=parseInt(z,16)||0;for(let j=0;j<4;j++)if(v>>(3-j)&1)da.add(F[i*4+j])});let n=0;for(const a of document.querySelectorAll('.alle a')){const c=a.querySelector('canvas');if(c&&da.has(c.getAttribute('aria-label'))){a.classList.add('da');n++}}
document.querySelector('.lead').insertAdjacentHTML('afterend','<p class="zahl"><b>'+n+'</b> von 151 waren in deinem Spiel schon dabei. <button type="button" data-f="Dabei">Dabei</button> <button type="button" data-f="Fehlt">Fehlt noch</button></p>');for(const b of [...document.querySelectorAll('.zahl button')].reverse()){b.setAttribute('aria-pressed','false');document.querySelector('.chips').prepend(b)}}}catch(e){}
let an='';document.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;an=an===b.dataset.f?'':b.dataset.f;for(const q of document.querySelectorAll('.chips button'))q.setAttribute('aria-pressed',q.dataset.f===an);for(const a of document.querySelectorAll('.alle a'))a.hidden=a.classList.contains(window.__ov?'leer':'ovation')||(an==='Dabei'?!a.classList.contains('da'):an==='Fehlt'?a.classList.contains('da'):!!an&&!a.dataset.t.split('/').includes(an))});"""
seite = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ball-Mon 2.0 · Ball-Dex</title><style>
{CSS}
</style></head><body><main>
<h1>BALL-DEX</h1>
<p class="lead"><b>150 von 151.</b> Jede Linie hängt an einer Region und ihrer Geschichte. Achte auf Ballnähte im Muster und auf Eye Black im Fell. Rechts bei jeder Linie: Rückansichten und Burnout-Formen. <a href="./">← Spiel</a></p>
<div class="chips" role="group" aria-label="Nach Typ filtern">{chips}</div>
<nav class="alle" aria-label="Alle Ballmons">{"".join(kacheln)}</nav>
{chr(10).join(teile)}
<p class="fuss">Alle 151 Ballmons sind für dieses Spiel gezeichnet. Einige Ideen gehen auf Monster aus dem Tuxemon-Projekt zurück (CC BY-SA 4.0).</p>
</main><script type="text/plain" id="atlas">{ATLAS}</script><script>{JS.replace("__FOLGE__", json.dumps([n for n, m in M.items() if not m["b"]], ensure_ascii=False))}</script></body></html>
"""
(HIER.parent / 'dex.html').write_text(seite.replace('<button type="button"', '<button type="button" aria-pressed="false"'), encoding='utf8'); print(nr, 'Einträge,', len(seite) // 1024, 'KB')
