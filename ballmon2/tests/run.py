#!/usr/bin/env python3
"""Ball-Mon-Tests. Aufruf: python3 ballmon2/tests/run.py [Namensteil ...]
Voraussetzung: pip install playwright && playwright install chromium"""
import json, sys, time, traceback
from helpers import *

CHAMPS = [  # id, Karte, Siegel danach
    ('hilde', 'messis', 1), ('sora', 'altus', 2), ('marlo', 'portus', 3), ('bruno', 'fornax', 4),
    ('mags', 'glacies', 5), ('vince', 'neonis', 6), ('zahra', 'oleum', 7)]


def eq(a, b, what=''):
    assert a == b, f'{what}: {a!r} statt {b!r}'


def champion(pw, url, i, lvl, rec, want_win):
    cid, mp, seal = CHAMPS[i]
    tr = {c: 1 for c, _, _ in CHAMPS[1:i]}
    party = [mon(s, lvl, 90) for s in ((0, 1, 2, 0, 1, 2) if want_win else (0,))]
    if not want_win:
        party[0]['hp'] = 1  # sofort erschöpft = sichere Niederlage
    flags = dict(ne=1, sc=1, sh=1, k2=1, ms=True, hs=1, hf=1, ol=1, oi=1)
    s = make_save(siegel=seal - 1, tr=tr, rec=list(rec), party=party, **flags, **spot_next_to(pw, url, mp, cid))
    g = Game(pw, url, s)
    try:
        g.start()
        g.wait('__bm.mode==="map"')
        g.auto()
        g.page.keyboard.press('Enter')  # Champion ansprechen
        g.wait('(r=>__bm.F.rec[0]+__bm.F.rec[1]>%d)()' % sum(rec))
        g.idle()
        d = g.saved()
        eq(d['rec'], [rec[0] + 1, rec[1]] if want_win else [rec[0], rec[1] + 1], cid + ' Bilanz')
        eq(d['siegel'], seal if want_win else seal - 1, cid + ' Siegel')
        if want_win:
            assert f'Bilanz: {rec[0] + 1} - {rec[1]}' in g.log(), 'Bilanz-Dialog fehlt'
        if cid == 'zahra' and want_win and 'Viertel 4' in g.log():
            assert 'Die Hitze brennt' in g.log(), 'Hitze-Hinweis fehlt'
        eq(g.errors, [], 'Fehler')
    finally:
        g.close()


def t_prolog(pw, url):
    g = Game(pw, url)
    g.start(); g.auto()
    g.wait('__bm.P.x===11&&__bm.cur==="town"&&(window.__log||[]).some(t=>/^Tipp: Laufen/.test(t))')
    g.page.wait_for_timeout(300)
    # zur Coach-Halle laufen (kürzester Weg), dann die erste Kapsel nehmen
    walk = """async()=>{const b=__bm,KEY={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'},D={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
      const M=b.MAPS[b.cur],ok=(x,y)=>{const t=(M.g[y]||[])[x];return t!==undefined&&(!M.solid.includes(t))&&!M.ents.some(e=>e.visible&&e.x===x&&e.y===y)};
      const hit=(x,y)=>M.g[y][x]==='D';
      const q=[[b.P.x,b.P.y,[]]],seen=new Set([b.P.x+','+b.P.y]);let path=null;
      while(q.length){const[x,y,p]=q.shift();if(p.length&&hit(x,y)){path=p;break}for(const d in D){const nx=x+D[d][0],ny=y+D[d][1],k=nx+','+ny;if(!seen.has(k)&&(ok(nx,ny)||(M.g[ny]||[])[nx]==='D')){seen.add(k);q.push([nx,ny,p.concat(d)])}}}
      if(!path)throw Error('kein Weg');
      for(const d of path){const x0=b.P.x,y0=b.P.y;dispatchEvent(new KeyboardEvent('keydown',{key:KEY[d]}));while(b.P.x===x0&&b.P.y===y0)await new Promise(r=>setTimeout(r,5));dispatchEvent(new KeyboardEvent('keyup',{key:KEY[d]}));while(b.P.moving)await new Promise(r=>setTimeout(r,5))}}"""
    g.js(walk)
    g.wait('__bm.cur==="hall"&&(window.__log||[]).some(t=>/beißen nicht/.test(t))')
    g.page.wait_for_timeout(300)
    for _ in range(40):  # nach oben zum Tisch, dann die Kapsel ansprechen
        if g.js('__bm.F.starter!=null'):
            break
        g.page.keyboard.press('ArrowUp', delay=120)
        g.page.keyboard.press('Enter')
        g.page.wait_for_timeout(150)
    g.wait('__bm.F.prologue===true', 120000)
    d = g.saved()
    eq(len(d['party']), 1, 'Team'); eq(d['kap'], 5, 'Kapseln'); eq(g.errors, [], 'Fehler')
    g.close()


def t_bilanz_hilde_nach_niederlage(pw, url):
    champion(pw, url, 0, 40, (0, 2), True)


def t_niederlage_zaehlt(pw, url):
    champion(pw, url, 0, 1, (0, 1), False)


for _i in range(1, 7):
    def _t(pw, url, i=_i):
        champion(pw, url, i, 70, (i, 1), True)
    globals()['t_champion_' + CHAMPS[_i][0]] = _t


def t_routen_trainer(pw, url):
    """Jeder Routen-Trainer lässt sich ansprechen, spielen und besiegen."""
    g = Game(pw, url)
    maps = g.js("Object.entries(__bm.MAPS).filter(([k])=>/^route/.test(k)).flatMap(([k,m])=>m.ents.filter(e=>/routeTrainer/.test(String(e.talk))).map(e=>[k,e.id]))")
    g.close(); assert len(maps) >= 15, maps
    for mp, eid in maps:
        g = Game(pw, url, make_save(siegel=7, k2=1, ms=True, sc=1, sh=1, ne=1, hs=1, hf=1, party=[mon(i, 70, 90) for i in range(6)], **spot_next_to(pw, url, mp, eid)))
        g.start(); g.wait('__bm.mode==="map"'); g.auto(); g.page.keyboard.press('Enter'); g.idle(1000)
        assert g.saved()['tr'].get(eid) or len(g.saved()['tr']) == 1, f'{eid} nicht besiegt: {g.saved()["tr"]}'
        eq(g.errors, [], eid); g.close()


def offen(pw, url, **kw):
    """Spiel mit eigenem Stand auf der Karte öffnen."""
    g = Game(pw, url, make_save(**kw)); g.start(); g.wait('__bm.mode==="map"'); return g


def t_wild(pw, url):
    """Wilde Ballmons: Kapsel mitten im Spiel, volles Team geht in die Box, Winken beendet, ohne Kapsel geht es auch."""
    g = offen(pw, url, kap=60, party=[mon(0, 12, 70)]); g.auto()
    g.js("async()=>{window.__wild=G=>G.zug>1?{kapsel:true}:null;for(let i=0;i<40&&__bm.P.party.length<2;i++)await __bm.K30.wild({sid:8,lvl:4})}")
    p = g.js('__bm.P.party')
    eq(len(p), 2, 'Team nach dem Fang'); eq(p[1]['mv'], dict(R=0, S=0, P=0), 'Anfangszüge')
    assert 40 <= p[1]['bind'] <= 70, p[1]
    g.js("async()=>{__bm.P.party=[0,1,2,5,7,9].map(s=>({sid:s,lvl:12,xp:0,hp:null,bind:70}));for(let i=0;i<40&&!__bm.F.box.length;i++)await __bm.K30.wild({sid:8,lvl:4})}")
    eq(g.js('[__bm.P.party.length,__bm.F.box.length]'), [6, 1], 'volles Team')
    k = g.js('__bm.F.kap'); g.js("async()=>{window.__wild=G=>({winken:true});await __bm.K30.wild({sid:8,lvl:4})}"); eq(g.js('__bm.F.kap'), k, 'Winken kostet keine Kapsel')
    g.js("async()=>{window.__wild=null;__bm.F.kap=0;for(let i=0;i<12;i++)await __bm.K30.wild({sid:8,lvl:4})}")
    assert g.js('__bm.P.party.every(m=>m.hp==null||m.hp>=1)'), 'nach dem Spielen fällt niemand aus'
    eq(g.js('__bm.mode'), 'map'); eq(g.errors, [], 'Fehler'); g.close()


def t_lernen_und_entwickeln(pw, url):
    """Vier Züge: Neues ersetzt Altes. Wer ablehnt, wird nicht noch einmal gefragt. Entwicklungen und Burnout laufen durch."""
    g = offen(pw, url, party=[dict(mon(0, 5, 70), mv=dict(R=0, S=0, P=0))]); g.auto(tempo=.01)
    g.js("async()=>{for(let i=0;i<60&&__bm.P.party[0].lvl<41;i++)await __bm.K30.erfahrung([__bm.P.party[0]],2000)}")
    m = g.js('__bm.P.party[0]'); eq([m['mv'][k] for k in 'RSP'], [2, 2, 2], 'gelernte Züge'); assert m['sid'] != 0, 'keine Entwicklung'
    L = g.log(); assert 'FINTE' in L and '1, 2 und ... zack!' in L and 'Signature Play' in L, L[-900:]
    g.js("async()=>{__bm.P.party=[{sid:1,lvl:5,xp:0,hp:null,bind:20,mv:{R:0,S:0,P:0}}];clearInterval(window.__auto)}"); g.auto()
    g.js("""async()=>{const K=__bm.K30,h=setInterval(()=>{if(K.menue)K.menue.nimm(K.menue.liste[K.menue.liste.length-1])},3);for(let i=0;i<60&&__bm.P.party[0].lvl<20;i++)await K.erfahrung([__bm.P.party[0]],600);clearInterval(h)}""")
    eq(g.errors, [], 'Fehler'); g.close()


def t_alter_spielstand(pw, url):
    """Stand aus v29 ohne neue Felder: Züge nach Level, Regeln nach Siegeln, Speichern und Laden ohne Verlust."""
    g = offen(pw, url, siegel=5, party=[mon(0, 26, 85), mon(1, 13), mon(2, 5)], map='messis', x=11, y=9)
    eq(g.js('__bm.P.party.map(m=>__bm.K30.raenge(m))'), [dict(R=1, S=1, P=2), dict(R=1, S=0, P=1), dict(R=0, S=0, P=0)], 'Ränge'); eq(g.js('__bm.F.regel'), 5, 'Regeln')
    g.page.keyboard.press('t'); g.wait('document.getElementById("teamOv").classList.contains("on")')
    t = g.page.inner_text('#teamList'); assert 'Play Action' in t and 'Purzelbaum' in t, t
    g.page.keyboard.press('x'); g.page.click('#pbBtn'); t = g.page.inner_text('#kbuch'); assert '5 von 8 Regeln' in t and 'Die Uhr' in t and 'Tafel' not in t, t
    eq(g.errors, [], 'Fehler'); g.close()


def t_heist(pw, url):
    """Wachen und Magnus Thorne spielen ohne Strom: keine Uhr, keine Tafel."""
    g = offen(pw, url, siegel=6, ne=1, party=[mon(i, 60, 90) for i in range(6)]); g.auto()
    for t in ('guard1', 'guard2', 'guard3', 'thorne'):
        r = g.js("""async t=>{const b=__bm;let uhr=0,tafel=0;const h=setInterval(()=>{const G=b.K30.G;if(G){if(G.uhr!=null)uhr++;if(b.K30.B.tafel)tafel++}},1);const r=await b.K30.kampf(Object.assign({},b.CHAMPS[t]||b.TRAINERS[t]));clearInterval(h);b.P.party.forEach(m=>m.hp=null);return[r,uhr,tafel]}""", t)
        assert r[0] in (1, -1) and r[1:] == [0, 0], (t, r)
    eq(g.errors, [], 'Fehler'); g.close()


def t_heist_zu_fuss(pw, url):
    """Der ganze Heist zu Fuß: Kade ansprechen, an den Wachen vorbei oder durch, Terminal, Käfig 4, danach sofort Thorne."""
    g = offen(pw, url, siegel=6, tr=dict(sora=1, marlo=1, bruno=1, mags=1, vince=1), hh=1, ne=1, sc=1, sh=2, k2=1, ms=True, tm=mon(1, 28, 60), party=[mon(i, 70, 90) for i in range(4)], **spot_next_to(pw, url, 'neonis', 'nkade'))
    g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.cur==="katak"'); g.idle(800)

    def hin(x, y, dreh, was, fertig):
        for _ in range(12):  # wird man erwischt, spielt der Automat und läuft danach weiter
            r = g.js(LAUF, [x, y]); assert r != 'kein Weg', was; g.idle(500)
            if g.js('[__bm.cur,__bm.P.x,__bm.P.y]') == ['katak', x, y]: break
        else: raise AssertionError('kommt nicht an: ' + was)
        g.page.keyboard.press(dreh, delay=30); g.page.wait_for_timeout(150); g.page.keyboard.press('Enter'); g.idle(900, 90000); assert g.js(fertig), was + ': ' + g.log()[-500:]
    hin(17, 6, 'ArrowRight', 'Terminal', '__bm.F.ledger===1'); assert 'LIBER LUDORUM' in g.log()
    hin(21, 7, 'ArrowRight', 'Käfig 4', '__bm.F.heistFree===1'); assert any(m['sid'] == 1 and m['lvl'] == 28 for m in g.js('__bm.P.party')), 'getradetes Ballmon fehlt'
    eq([g.js('__bm.cur'), g.js('__bm.F.heist'), g.errors], ['neonis', 1, []], 'Thorne und Flucht'); assert 'Zwölf Ballmons raus' in g.log(), g.log()[-600:]; g.close()  # Thorne wartet direkt hinter dem Käfig


def t_siccum_kinder(pw, url):
    """Die Kinder in Siccum: mitspielen, Bindung steigt, Purzelbaum kommt zurück und bleibt nach dem Laden."""
    g = offen(pw, url, siegel=4, sh=2, sc=2, party=[mon(0, 26, 60)], **spot_next_to(pw, url, 'siccum', 'skj')); g.auto(tempo=.01)
    g.page.keyboard.press('Enter'); g.wait('__bm.F.kinder===1'); g.idle()
    m = g.saved()['party'][0]; eq([m['mv']['P'], m['bind']], [0, 65], 'Purzelbaum und Bindung'); assert 'STEIN' in g.log() and 'plumps' in g.log()
    n = len(g.log()); g.js("async()=>{await __bm.K30.erfahrung([__bm.P.party[0]],400)}"); eq(g.js('__bm.P.party[0].mv.P'), 0, 'fragt nicht wieder nach Finte'); assert 'FINTE' not in g.log()[n:]
    eq(g.errors, [], 'Fehler'); g.close()


def t_teamwechsel(pw, url):
    """Von Hand: Team öffnen, wechseln, weiterspielen. Wer schon steht, ist gesperrt, die Puste stimmt."""
    g = offen(pw, url, siegel=3, party=[mon(i, 30, 90) for i in range(4)]); g.js("()=>{__bm.K30.tempo=0;window.__p=__bm.K30.kampf(Object.assign({},__bm.CHAMPS.marlo)).then(r=>window.__r=r)}")
    weiter = "async()=>{const K=__bm.K30;for(let i=0;i<900;i++){if(K.menue&&K.menue.liste.some(l=>l.w))return 1;if(K.menue)K.menue.nimm(K.menue.liste[0]);else if(__bm.dlg||__bm.ch)dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));await new Promise(r=>setTimeout(r,5))}}"
    eq(g.js(weiter), 1, 'Menü'); g.page.get_by_role('button', name='Team', exact=False).filter(has_text='wechseln').click()
    b = g.page.locator('#teamList button'); eq([b.nth(i).is_disabled() for i in range(4)], [True, True, False, False], 'gesperrt')
    b.nth(3).click(); eq(g.js(weiter), 1, 'Menü danach'); eq(g.js('__bm.K30.G.me.mons.map(m=>m.sid)'), [3, 0], 'auf dem Feld')
    eq(g.errors, [], 'Fehler'); g.close()


def t_tasten(pw, url):
    """Ein ganzer Kampf nur mit Pfeiltasten, A und B."""
    g = offen(pw, url, siegel=6, party=[mon(i, 34, 90) for i in range(6)]); g.js("()=>{__bm.K30.tempo=0;window.__n=0;window.__p=__bm.K30.kampf(Object.assign({},__bm.TRAINERS.hank)).then(r=>window.__r=r)}")
    g.js("""async()=>{const K=__bm.K30,k=x=>dispatchEvent(new KeyboardEvent('keydown',{key:x,bubbles:true})),R=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
      for(let i=0;i<60000&&window.__r===undefined;i++){if(document.getElementById('teamOv').classList.contains('on')){k('x');await 0}else if(K.menue&&!__bm.ch){for(let j=0;j<3;j++)k(R[Math.floor(Math.random()*4)]);k('Enter');window.__n++}else k('Enter');await new Promise(r=>setTimeout(r,1))}}""")
    assert g.js('window.__r') in (1, 0, -1), 'Kampf hängt'; assert g.js('window.__n') > 10; eq(g.errors, [], 'Fehler'); g.close()


PALUS = dict(siegel=7, ne=1, sc=2, sh=2, k2=1, ms=True, hs=1, hf=1, hl=1, ol=1, oi=1, tr=dict(zahra=1, mags=1, hank=1, karim=1), rec=[7, 2])
# läuft zu Fuß zu einem Feld (kürzester Weg), damit auch Übergänge geprüft werden
LAUF = """async([tx,ty])=>{const b=__bm,KEY={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'},D={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},M=b.MAPS[b.cur],karte=b.cur;
  const ok=(x,y)=>{const t=(M.g[y]||[])[x];return t!==undefined&&!M.solid.includes(t)&&!M.ents.some(e=>e.visible&&e.x===x&&e.y===y)};const q=[[b.P.x,b.P.y,[]]],seen=new Set([b.P.x+','+b.P.y]);let path=null;
  while(q.length){const[x,y,p]=q.shift();if(x===tx&&y===ty){path=p;break}for(const d in D){const nx=x+D[d][0],ny=y+D[d][1],k=nx+','+ny;if(!seen.has(k)&&ok(nx,ny)){seen.add(k);q.push([nx,ny,p.concat(d)])}}}
  if(!path)return'kein Weg';for(const d of path){const x0=b.P.x,y0=b.P.y;dispatchEvent(new KeyboardEvent('keydown',{key:KEY[d]}));for(let i=0;i<400&&b.P.x===x0&&b.P.y===y0&&b.cur===karte&&b.mode==='map';i++)await new Promise(r=>setTimeout(r,5));dispatchEvent(new KeyboardEvent('keyup',{key:KEY[d]}));while(b.P.moving)await new Promise(r=>setTimeout(r,5));if(b.cur!==karte||b.mode!=='map')break}return b.cur}"""


def t_palus_wege(pw, url):
    """Zu Fuß von Oleum über Route 8 nach Palus und zurück. Ohne sieben Siegel bleibt das Tor zu, ohne Doc der Weg zur Lichtung."""
    g = offen(pw, url, **{**PALUS, 'siegel': 6}, party=[mon(0, 40)], map='oleum', x=20, y=8, dir='right'); g.auto(); g.js(LAUF, [23, 8]); g.idle(500); eq(g.js('[__bm.cur,__bm.P.x]'), ['oleum', 22], 'Tor zu'); g.close()
    g = offen(pw, url, **PALUS, party=[mon(0, 40)], map='oleum', x=20, y=8, dir='right'); g.auto(); g.js("()=>{Math.random0=Math.random}")
    g.js(LAUF, [23, 8]); g.wait('__bm.cur==="route8"'); g.idle(500); g.js("()=>{Math.random=()=>.9}"); assert g.js(LAUF, [29, 6]) != 'kein Weg', 'Route 8'; g.wait('__bm.cur==="palus"', 8000); g.idle(700); assert g.js('__bm.F.palus') == 1, 'Ankunftsszene'
    for x, y, was in ((5, 6, 'Hütte'), (17, 16, 'Stadion'), (4, 14, 'altes Haus'), (17, 6, 'Fenster'), (19, 17, 'Schild')):
        assert g.js(LAUF, [x, y]) != 'kein Weg', was
        eq(g.js('[__bm.P.x,__bm.P.y]'), [x, y], was)
    g.js(LAUF, [11, 0]); g.idle(500); eq(g.js('[__bm.cur,__bm.P.y]'), ['palus', 1], 'Nebel'); g.js(LAUF, [0, 8]); g.wait('__bm.cur==="route8"'); g.idle(300); g.js(LAUF, [0, 6]); g.wait('__bm.cur==="oleum"'); eq(g.errors, [], 'Fehler'); g.close()


def t_palus_doc(pw, url):
    """Docs Kampf läuft rückwärts, das Siegel gibt es immer, danach die Lichtung. Mit schwacher Bindung schickt er einen weg."""
    ort = spot_next_to(pw, url, 'palus', 'doc')
    g = offen(pw, url, **PALUS, pa=1, party=[mon(i, 40, 30) for i in range(3)], **ort); g.auto(); g.page.keyboard.press('Enter'); g.idle(); eq(g.js('__bm.F.siegel'), 7, 'Bindung zu klein'); assert 'Siccum' in g.log(); g.close()
    g = offen(pw, url, **PALUS, pa=1, party=[mon(i, 42, 85) for i in range(6)], **ort); g.auto(tempo=.01)
    g.js("()=>{window.__st=[];const h=setInterval(()=>{const G=__bm.K30.G;if(G){const k=[G.stufe,G.uhr!=null,!!__bm.K30.B.tafel];const a=window.__st.at(-1);if(!a||a[0]!==k[0])window.__st.push(k)}},1)}")
    g.page.keyboard.press('Enter'); g.wait('__bm.F.licht===1', 120000); g.idle(); d = g.saved(); eq(g.errors, [], 'Fehler')
    eq([d['siegel'], d['tr'].get('doc'), d['rec'], d['li']], [8, 1, [9, 2], 1], 'Stand danach'); eq([x[0] for x in g.js('window.__st')], [7, 5, 3, 0], 'Regeln fallen weg')
    L = g.log(); assert all(t in L for t in ('Bin ich wieder der Ball?', 'Wer denn sonst.', 'Keiner weiß es mehr', 'KARTE: Moor-Siegel', 'Football habt ihr daraus gemacht')), L[-1500:]
    eq(g.js('__bm.cur'), 'lichtung'); g.js(LAUF, [8, 12]); g.wait('__bm.cur==="palus"'); g.close()


def t_palus_danach(pw, url):
    """Mit acht Siegeln: Mags erzählt den Rest, besiegte Trainer spielen noch einmal ohne Ergebnis."""
    P8 = {**PALUS, 'siegel': 8, 'li': 1, 'tr': {**PALUS['tr'], 'doc': 1, 'beau': 1}}
    g = offen(pw, url, **P8, party=[mon(i, 42, 85) for i in range(3)], **spot_next_to(pw, url, 'glacies', 'mags')); g.auto(); g.page.keyboard.press('Enter'); g.idle(); assert 'bis heute nicht fertig' in g.log(); eq(g.saved()['mr'], 1); eq(g.errors, [], 'Mags'); g.close()
    g = offen(pw, url, **P8, party=[mon(i, 42, 60) for i in range(3)], **spot_next_to(pw, url, 'route8', 'beau')); g.auto(); r = g.js('__bm.F.rec'); g.page.keyboard.press('Enter'); g.idle(); d = g.saved()
    eq([d['party'][0]['bind'], d['rec']], [63, r], 'freies Spiel zählt nicht'); eq(g.errors, [], 'Beau'); g.close()


VOLL = dict(hilde=[14, 7, 1], sora=[10, 6, 1], marlo=[7, 14, -1], ole=[14, 0, 1], bruno=[21, 14, 1], mags=[10, 7, 1], vince=[14, 10, 1], hank=[14, 7, 1], karim=[7, 10, -1], zahra=[17, 14, 1], beau=[14, 7, 1], odette=[14, 7, 1])


def t_spielplan_von_hilde(pw, url):
    """Nach dem ersten gezählten Spiel gibt Hilde den Spielplan. Das erste Ergebnis bleibt stehen, auch wenn man danach gewinnt."""
    ort = spot_next_to(pw, url, 'messis', 'hilde'); schwach = mon(0, 1, 90); schwach['hp'] = 1
    g = offen(pw, url, party=[schwach], ms=True, **ort); assert g.js("document.getElementById('planBtn').hidden"), 'Knopf zu früh'
    g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.F.planDa===1'); g.idle(); d = g.saved(); eq([d['rec'], d['sn']['hilde'][2], d['siegel']], [[0, 1], -1, 0], 'Niederlage'); L = g.log(); assert 'Siebzehn Spiele, eine Pause' in L and 'Druckfehler' in L and 'BUCH: Spielplan' in L, L[-800:]
    assert not g.js("document.getElementById('planBtn').hidden"), 'Knopf fehlt'; eq(g.errors, [], 'Fehler'); g.close()
    d['party'] = [mon(s, 40, 90) for s in range(3)]; g = Game(pw, url, d); g.start(); g.wait('__bm.mode==="map"'); g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.F.siegel===1'); g.idle(); e = g.saved()
    eq([e['rec'], e['sn'], e['siegel']], [[0, 1], d['sn'], 1], 'erstes Ergebnis bleibt'); assert 'Siebzehn Spiele' not in g.log(), 'Plan doppelt'; g.js('clearInterval(window.__auto)'); g.page.keyboard.press('p'); g.page.wait_for_timeout(100)
    eq(g.js("[document.querySelectorAll('.plan li').length,document.querySelector('.plan .jetzt b').textContent]"), [18, 'Sora'], 'Plan'); g.page.keyboard.press('x'); g.page.wait_for_timeout(60); eq(g.js("document.getElementById('pbook').classList.contains('on')"), False, 'schließt'); eq(g.errors, [], 'Fehler'); g.close()


def t_spielplan_gekauft(pw, url):
    """Die gekaufte Niederlage gegen Vince wird gestrichen, sobald man ihn mit Beweis schlägt. Routen-Trainer außerhalb des Plans zählen nicht."""
    ort = spot_next_to(pw, url, 'neonis', 'vince'); sn = {k: VOLL[k] for k in ('hilde', 'sora', 'marlo', 'ole', 'bruno', 'mags')}; sn['vince'] = [3, 12, -1, 1]
    g = offen(pw, url, siegel=5, tr=dict(sora=1, marlo=1, bruno=1, mags=1), rp=1, nl=1, ne=1, sc=1, sh=2, k2=1, ms=True, sn=sn, pd=1, party=[mon(i, 70, 90) for i in range(6)], **ort); eq(g.js('__bm.F.rec'), [5, 2], 'vorher')
    g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.F.siegel===6'); g.idle(); d = g.saved(); eq([d['rec'], len(d['sn']['vince']), d['sn']['vince'][2]], [[6, 1], 3, 1], 'gestrichen'); assert 'Das gekaufte Spiel ist gestrichen' in g.log(), g.log()[-900:]; eq(g.errors, [], 'Fehler'); g.close()
    for eid, zaehlt in (('ole', True), ('rita', False)):
        g = offen(pw, url, siegel=3, tr=dict(sora=1, marlo=1), k2=1, ms=True, sn={k: VOLL[k] for k in ('hilde', 'sora', 'marlo')}, pd=1, party=[mon(i, 70, 90) for i in range(6)], **spot_next_to(pw, url, 'route4', eid)); g.auto(); g.page.keyboard.press('Enter'); g.idle(1000); d = g.saved()
        eq([eid in d['sn'], d['rec'], 'Woche 5 im Spielplan: ' in g.log()], [zaehlt, [3 if zaehlt else 2, 1], zaehlt], eid); eq(g.errors, [], eid); g.close()


def t_spielplan_ende(pw, url):
    """Nach Palus: drei Spiele ohne Ergebnis, auch gegen Champions und Kade. Danach ist die Saison voll."""
    P = dict(PALUS, siegel=8, li=1, pa=1, mr=1, pd=1, ka=1, sn=VOLL, tr=dict(sora=1, marlo=1, bruno=1, mags=1, vince=1, zahra=1, doc=1, beau=1, odette=1, ole=1, hank=1, karim=1), party=[mon(i, 44, 85) for i in range(4)])
    for n, (mp, eid, text) in enumerate((('fornax', 'bruno', 'Heute wird gejubelt'), ('messis', 'hilde', 'Kreide ist sowieso alle'), ('lichtung', 'lkade', 'Ich hab verloren, oder?'))):
        g = offen(pw, url, **dict(P, **spot_next_to(pw, url, mp, eid))); g.auto(); g.page.keyboard.press('Enter'); g.idle(1000); d = g.saved(); L = g.log(); eq([len(d['fr']), d['rec']], [n + 1, [10, 2]], eid); assert text.lower() in L.lower() and f'Woche {16 + n} im Spielplan: ' in L, L[-900:]; eq(g.errors, [], eid); g.close(); P['fr'] = d['fr']; P['party'] = [mon(i, 44, 85) for i in range(4)]
    assert d['se'] == 1 and 'Die Saison ist gespielt. Bilanz: 10 - 2.' in L and 'Die fünf kann ich dir' in L, L[-900:]; eq(d['fr'], ['Bruno', 'Hilde', 'Kade'])


def t_erste_fassung_uebernehmen(pw, url):
    """Der Stand der ersten Fassung liegt auf derselben Seite. Er lässt sich übernehmen, wird aber nie verändert."""
    alt = json.dumps(make_save(**RICH)); ALT = 'mfhfb:ballmon:save2'
    g = Game(pw, url); eq(g.js("!document.getElementById('altBtn')"), True, 'Knopf ohne alten Stand'); g.js('([k,v])=>localStorage.setItem(k,v)', [ALT, alt]); g.page.reload(); g.wait('!!window.__bm')
    eq(g.js("document.getElementById('altBtn').textContent"), 'Alten Stand übernehmen (7/8 Siegel)', 'Knopf'); g.page.click('#altBtn'); g.wait('__bm.mode==="map"&&!document.getElementById("title").classList.contains("on")'); d = g.saved()
    eq([d['name'], d['siegel'], len(d['party']), d['rec'], d['pd']], [json.loads(alt)['name'], 7, len(RICH['party']), [7, 3], 2], 'übernommen'); eq(g.js('k=>localStorage.getItem(k)', ALT), alt, 'alter Stand unverändert')
    g.js("k=>{const d=JSON.parse(localStorage.getItem(k));d.siegel=1;localStorage.setItem(k,JSON.stringify(d))}", KEY); g.page.reload(); g.wait('!!window.__bm'); eq(g.js("[!document.getElementById('altBtn'),document.getElementById('tbtns').textContent]"), [True, 'WeiterNeues SpielCode laden'], 'mit eigenem Stand')
    g.page.click('text=Code laden'); g.page.click('#codeAlt'); assert '7/8 Siegel' in g.js("document.getElementById('codeMsg2').textContent"); g.page.click('#codeLoad'); g.wait('__bm.F.siegel===7'); eq([g.js('k=>localStorage.getItem(k)', ALT) == alt, g.errors], [True, []], 'über den Dialog'); g.close()


def t_balance(pw, url):
    """Wer die Haltung liest, gewinnt meistens. Wer blind drückt, meistens nicht. Der gekaufte Vince bleibt fast unschlagbar."""
    import subprocess
    aus = subprocess.run([sys.executable, '-c', 'import balance;print(balance.messen(400))'], cwd=ROOT / 'tests', capture_output=True, text=True); assert not aus.returncode, aus.stderr[-600:]
    d = json.loads(next(z for z in aus.stdout.split('\n') if z.startswith('JSON'))[5:])
    for k, q in d.items():
        gut = max(q['mensch'], q['tafel'] if k in ('lou', 'nina', 'rocco', 'vince', 'hank', 'karim', 'zahra') else 0)
        if k == 'vince': assert gut < 30, (k, q); continue
        assert 55 <= gut <= 97, (k, q); assert q['zufall'] < gut - 20, (k, q)


RICH = dict(name='Bäyaz ★', siegel=7, rec=[7, 3], kap=12, tr=dict(hilde=1, zahra=1), zd=1, we=1, hf=1, hs=1, ne=1,
            party=[mon(i, 34, 88) for i in range(6)], box=[mon(i, 20) for i in range(6, 30)], map='messis', x=11, y=9)


def code_of(g):
    g.page.click('#codeBtn')
    return g.page.input_value('#codeOut')


def t_code_hin_und_zurueck(pw, url):
    s = make_save(**RICH)
    a = Game(pw, url, s); a.start(); a.wait('__bm.cur==="messis"')
    code = code_of(a)
    a.page.click('#codeCopy'); a.wait('/Kopiert/.test(document.getElementById("codeMsg1").textContent)')
    eq(a.js('navigator.clipboard.readText()'), code, 'Zwischenablage')
    orig = a.saved(); a.close()
    b = Game(pw, url)  # neues Gerät, Titelbild
    b.page.get_by_role('button', name='Code laden').click()
    b.page.fill('#codeIn', '  ' + code[:50] + '\n' + code[50:] + ' ')
    assert '7/8 Siegel' in b.page.inner_text('#codeMsg2')
    b.page.click('#codeLoad'); b.wait('__bm.cur==="messis"')
    eq(b.saved(), orig, 'Spielstand')
    b.page.reload(); b.wait('!!window.__bm'); b.start(); b.wait('__bm.cur==="messis"')
    eq(b.js('[__bm.P.name,__bm.F.siegel,__bm.F.rec,__bm.P.party.length,__bm.F.box.length]'), ['Bäyaz ★', 7, [7, 3], 6, 24], 'nach Neuladen')
    eq(a.errors + b.errors, [], 'Fehler'); b.close()


def t_code_kaputt(pw, url):
    s = make_save(**RICH)
    g = Game(pw, url, s); g.start(); g.wait('__bm.cur==="messis"')
    code = code_of(g)
    for bad in ('hallo', code[:-3], code[:40] + ('A' if code[40] != 'A' else 'B') + code[41:], code[:200], 'BM1.e30.' + 'x'):
        g.page.fill('#codeIn', bad)
        assert g.page.is_disabled('#codeLoad') and g.page.inner_text('#codeMsg2'), bad[:20]
    # gültige Prüfsumme, aber unsinniger Inhalt
    for ch in (dict(party=[]), dict(map='__proto__'), dict(map='nirgendwo'), dict(x=999), dict(party=[mon(99999, 5)]), dict(name='x' * 50)):
        bad = g.js("""j=>{const by=new TextEncoder().encode(j);let b='';by.forEach(x=>b+=String.fromCharCode(x));const t=btoa(b).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
          let h=0x811c9dc5;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,0x01000193)}return'BM1.'+t+'.'+(h>>>0).toString(36)}""", json.dumps(make_save(**{**RICH, **ch})))
        g.page.fill('#codeIn', bad)
        assert g.page.is_disabled('#codeLoad') and 'passt nicht' in g.page.inner_text('#codeMsg2'), str(ch)[:60]
    eq(g.saved()['siegel'], 7, 'Stand unverändert'); eq(g.errors, [], 'Fehler'); g.close()


def t_code_im_spiel_mit_backup(pw, url):
    src = Game(pw, url, make_save(**RICH)); src.start(); src.wait('__bm.cur==="messis"'); code = code_of(src); src.close()
    g = Game(pw, url, make_save(name='Alt', siegel=2, rec=[2, 0])); g.start(); g.wait('__bm.mode==="map"')
    g.page.click('#codeBtn'); g.page.fill('#codeIn', code); g.page.keyboard.press('Tab')
    with g.page.expect_navigation():
        g.page.click('#codeLoad')
    g.wait('!!window.__bm'); eq(g.saved()['siegel'], 7, 'neuer Stand')
    g.page.get_by_role('button', name='Code laden').click(); g.page.click('#codeBak')
    assert 'Alt' in g.page.inner_text('#codeMsg2'); g.page.click('#codeLoad'); g.wait('__bm.P.name==="Alt"')
    eq(g.saved()['siegel'], 2, 'alter Stand'); eq(g.errors, [], 'Fehler'); g.close()


def t_neues_spiel_legt_backup_an(pw, url):
    g = Game(pw, url, make_save(name='Alt', siegel=3))
    g.page.get_by_role('button', name='Neues Spiel').click()
    eq(json.loads(g.js('k=>localStorage.getItem(k)', KEY + ':bak'))['name'], 'Alt', 'Backup'); g.close()


def t_dialog_faengt_tasten(pw, url):
    g = Game(pw, url, make_save()); g.start(); g.wait('__bm.mode==="map"')
    p = g.js('[__bm.P.x,__bm.P.y]'); g.page.click('#codeBtn'); g.page.focus('#codeIn')
    g.page.keyboard.type('wasdft'); g.page.keyboard.press('ArrowLeft'); g.page.wait_for_timeout(300)
    eq(g.page.input_value('#codeIn'), 'wasdft', 'Eingabe'); eq(g.js('[__bm.P.x,__bm.P.y]'), p, 'Position')
    g.page.keyboard.press('Escape'); assert not g.js('document.getElementById("codeDlg").open'); g.close()


def t_handy_layout(pw, url):
    for w, h in ((375, 667), (740, 360)):
        g = Game(pw, url, make_save(**RICH), viewport=dict(width=w, height=h), touch=True); g.start(); g.wait('__bm.cur==="messis"')
        g.page.click('#codeBtn')
        eq(g.js('document.documentElement.scrollWidth<=innerWidth'), True, f'{w}px Breite')
        r = g.js('(b=>[b.left>=0,b.right<=innerWidth,b.top>=0,b.bottom<=innerHeight])(document.getElementById("codeDlg").getBoundingClientRect())')
        eq(r, [True] * 4, f'Dialog {w}x{h}'); g.close()


def main():
    want = sys.argv[1:]
    tests = [(n[2:], f) for n, f in globals().items() if n.startswith('t_') and callable(f)]
    srv, url = serve(); bad = 0
    with sync_playwright() as pw:
        for n, f in tests:
            if want and not any(w in n for w in want):
                continue
            t0 = time.time()
            try:
                f(pw, url); print(f'OK     {n} ({time.time() - t0:.0f}s)', flush=True)
            except Exception as e:
                bad += 1; print(f'FEHLER {n}: {e}', flush=True)
                if '-v' in want: traceback.print_exc()
    srv.shutdown()
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
