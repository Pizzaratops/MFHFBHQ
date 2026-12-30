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
    g = offen(pw, url, **P8, party=[mon(i, 42, 85) for i in range(3)], **spot_next_to(pw, url, 'glacies', 'mags')); g.auto(); g.page.keyboard.press('Enter'); g.idle(); assert 'bis heute nicht fertig' in g.log() and 'Wie ein Brot' in g.log(); eq(g.saved()['mr'], 1); eq(g.errors, [], 'Mags'); g.close()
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
    assert d['se'] == 1 and 'Die Saison ist gespielt. Bilanz: 10 - 2.' in L and 'Die fünf kann ich dir' in L and 'Das war ich nicht.' in L, L[-900:]; eq(d['fr'], ['Bruno', 'Hilde', 'Kade'])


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
        gut = max(q['mensch'], q['tafel'] if k in ('lou', 'nina', 'rocco', 'vince', 'hank', 'karim', 'zahra', 'ferrum', 'aquila', 'aurelian', 'ultima') else 0)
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


ALLES = dict(k2=1, sh=2, sc=2, ne=1, ka=1, hi=1, hl=1, hf=1, hs=1, rp=1, ol=1, oi=1, pa=1, li=1, nt=1)  # Story bis Palus erledigt
CHAMPS_DA = {k: 1 for k in ('hilde', 'sora', 'marlo', 'bruno', 'mags', 'vince', 'zahra', 'doc')}
VOR_LEG = dict(bracho=('messis', 10, 18, 'left'), atlan=('portus', 11, 18, 'left'), vulkan=('altus', 14, 17, 'down'), quetz=('oleum', 10, 15, 'left'), rennahn=('route3', 7, 13, 'left'),
               schubahn=('route2', 17, 8, 'down'), purzahn=('siccum', 10, 13, 'left'), optimat=('katak', 14, 3, 'right'), penum=('town', 16, 3, 'right'))
# spielt so, wie Ovi es erklärt: mitmachen, gewinnen lassen, auf den Himmel schauen, überraschen
KENNT = """(G,p)=>{const X=__bm.K30.regeln,g=G.leg;if(!g)return null;const o=p.haltung.o,r=Math.random;let k;
  if(g.art==='mit')k=o.includes(g.k)?g.k:o[Math.floor(r()*2)];
  else if(g.art==='lass')k=(g.faul||0)<1&&r()<.6?o[1]:X.mutig(p.haltung);
  else if(g.art==='schatten'){const l=G.letzte[G.letzte.length-1]||'R',a=(g.war||[]).slice(-2),z=['me','foe','gleich'].find(q=>!a.includes(q));k=X.DREI.find(k=>(k===l?'gleich':X.BEATS[k]===l?'me':'foe')===z)}
  else if(g.art==='beides')k=g.nacht?(r()<.7?o[1]:X.mutig(p.haltung)):r()<.3?X.mutig(p.haltung):X.sicher(p.haltung);
  else{const V=p.vorh,h=X.DREI.slice().sort((a,b)=>V[b]-V[a])[0];k=r()<.75?X.LOSES[X.LOSES[h]]:X.DREI[Math.floor(r()*3)]}
  return{m:X.zuege(G,'me','a').find(z=>z.k===k&&!z.sp)}}"""


def t_neue_alle_vollstaendig(pw, url):
    """151 Ballmons: Bild vorn, hinten und klein, gültige Werte, jede Entwicklung führt irgendwohin, jede Linie hat ihren Signature Play."""
    g = Game(pw, url); g.js('__bm.SPR_READY')
    r = g.js("""async()=>{await __bm.SPR_READY;const S=__bm.STARTERS,o=[],N=new Set,T=__bm.K30.TYPEN;
      const voll=(c,w)=>{const d=c.getContext('2d').getImageData(0,0,w||c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>40)n++;return n};
      for(const s of S){const f=[];if(voll(s.cv)<150)f.push('vorn leer');if(voll(s.cv.back)<150)f.push('hinten leer');if(voll(s.cv.icon,24)<30)f.push('Symbol leer');
        for(const t of s.type.split('/'))if(!T.includes(t))f.push('Typ '+t);if(!['power','sprint','finte','lang'].includes(s.offKind))f.push('Art '+s.offKind);
        for(const k of['k','t','a','hp'])if(!(s.st[k]>20&&s.st[k]<190))f.push(k+'='+s.st[k]);if(!s.offSp||!s.defSp||!s.pos)f.push('Text fehlt');if(!s.happy&&!s.leg&&!/Solaris|Eklipse/.test(s.name))f.push('froh fehlt');
        if(N.has(s.name))f.push('doppelt');N.add(s.name);const e=__bm.extra({sid:S.indexOf(s),lvl:45});if(e.length!==2||/Supernova/.test(e[1].n)&&!/Solaris|Eklipse/.test(s.name))f.push('Signature '+(e[1]||{}).n);if(f.length)o.push(s.name+': '+f.join(', '))}
      for(const k in __bm.EVO){const z=__bm.EVO[k];if(!N.has(k)||!N.has(z[0]))o.push('Entwicklung '+k+' → '+z[0])}
      return{o,n:S.filter(s=>!s.burnout).length,leg:S.filter(s=>s.leg).length}}""")
    eq(r['o'], [], 'unvollständig'); eq(r['n'], 151, 'Arten'); eq(r['leg'], 10, 'Legendäre samt Ovation'); eq(g.js("__bm.STARTERS.at(-1).name"), 'Ovation', 'Reihenfolge, Spielstände merken sich die Nummer'); eq(g.errors, [], 'Fehler'); g.close()


def t_neue_fundorte(pw, url):
    """Jede Route hat Neue im Gras. Free Agents kommen erst nach dem Heist, Legendäre nie."""
    da = dict(route='Purzelwurm Ferkelei Vielper', route2='Heiterling Steinhauer Vielper', route3='Koiling Piksel Schmollfisch', route4='Ziegelwicht Stibitz', route5='Kohlrabibber Graupelkatz Büffalo', route6='Steckling Türchen', route7='Kaktini Emsling Baobaby', route8='Quappling')
    for heist in (0, 1):
        for m, n in da.items():
            g = offen(pw, url, map=m, x=10, y=8, hs=heist)
            z = g.js("()=>{const o={};for(let i=0;i<6000;i++){__bm.P.y=2+i%30;const w=__bm.pickWild(),n=__bm.STARTERS[w.sid].name;o[n]=(o[n]||0)+1;if(!(w.lvl>0&&w.lvl<50))o.fehler=w.lvl}return o}")
            assert all(x in z for x in n.split()), (m, z); assert 'fehler' not in z, z
            assert not any(x in z for x in ('Rennahn', 'Brachosaur', 'Optimat', 'Penumbra', 'Ovation')), z
            eq(('Tukani' in z, 'Zitteraff' in z), (bool(heist) and m in ('route', 'route3'), bool(heist) and m in ('route2', 'route4')), f'Free Agents {m} {heist}')
            eq(g.errors, [], 'Fehler'); g.close()


def t_neue_vielper(pw, url):
    """Vielper wird je nach Ort etwas anderes. Auf Route 1 bleibt es, was es ist."""
    for m, n in dict(route='Vielper', altus='Staubviper', portus='Flutviper', fornax='Stahlviper', glacies='Frostviper', neonis='Voltviper', oleum='Glutviper', palus='Grünviper').items():
        g = offen(pw, url, map=m, x=10, y=8, siegel=8, rg=8, tr=CHAMPS_DA, **ALLES); g.auto(tempo=.01)
        g.js("async()=>{const s=__bm.STARTERS.findIndex(x=>x.name==='Vielper');__bm.P.party=[{sid:s,lvl:16,xp:0,hp:null,bind:80,mv:{R:2,S:1,P:1}}];for(let i=0;i<9&&__bm.P.party[0].lvl<19;i++)await __bm.K30.erfahrung([__bm.P.party[0]],900)}")
        eq(g.js('__bm.STARTERS[__bm.P.party[0].sid].name'), n, m); eq(g.errors, [], 'Fehler'); g.close()


def bm2(d):
    """Gepackter Spielstand-Code, wie er im QR-Code steckt"""
    import base64, zlib
    c = zlib.compressobj(9, zlib.DEFLATED, -15); t = base64.urlsafe_b64encode(c.compress(json.dumps(d).encode()) + c.flush()).decode().rstrip('='); h = 0x811c9dc5
    for x in t: h = (h ^ ord(x)) * 0x01000193 & 0xffffffff
    z = ''
    while h: h, r = divmod(h, 36); z = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + z
    return f'BM2.{t}.{z}'


def t_qr_code(pw, url):
    """QR-Code: lässt sich lesen (wenn ein Leser installiert ist), öffnet das Spiel mit dem Stand und lädt erst nach dem Bestätigen. Kaputte Codes werden abgelehnt."""
    d = make_save(**{**QVOLL, 'name': 'Übertrag', 'box': [mon(i, 20 + i % 9, 50) for i in range(40)]}); g = offen(pw, url, **d); g.page.click('#codeBtn'); g.page.click('#qrBtn'); g.wait("!document.getElementById('qrBild').hidden")
    try:
        import io, zxingcpp; from PIL import Image
        r = zxingcpp.read_barcodes(Image.open(io.BytesIO(g.page.locator('#qrBild').screenshot()))); ziel = r[0].text; assert ziel.startswith(url + '#BM2.'), ziel[:80]
    except ImportError: ziel = url + '#' + bm2(d)
    eq(g.errors, [], 'Fehler'); g.close()
    for adresse, geht in ((ziel, True), (url + '#' + bm2(d), True), (url + '#' + bm2(d)[:-9] + 'x.abc12', False)):
        b = pw.chromium.launch(); p = b.new_page(); p.goto(adresse); p.wait_for_function("document.getElementById('codeMsg2').textContent"); t = p.inner_text('#codeMsg2')
        if geht: assert 'Übertrag · 8/8' in t, t; assert '#' not in p.url; p.click('#codeLoad'); p.wait_for_function('__bm.P.name==="Übertrag"&&__bm.F.box.length===40')
        else: assert 'beschädigt' in t, t; eq(p.is_disabled('#codeLoad'), True, 'gesperrt')
        b.close()


def t_reha_fuellt_kapseln(pw, url):
    """Mit leerer Kapseltasche gibt es im Reha-Center drei neue, sonst keine. So bleibt niemand mit zu kleinem Team hängen."""
    for kap, danach in ((0, 3), (1, 1)):
        g = offen(pw, url, siegel=3, kap=kap, map='portus', x=4, y=6, dir='up', party=[mon(0, 20)]); g.auto(); g.page.keyboard.press('Enter'); g.idle(500); eq(g.saved()['kap'], danach, f'mit {kap}'); eq(g.errors, [], 'Fehler'); g.close()


def t_kapseln_am_weg(pw, url):
    """Auf jeder Route liegen Kapseln: auf freien Feldern, zu Fuß erreichbar, einmal zu nehmen. Alte Spielstände kennen nur die ersten zwei."""
    g = offen(pw, url, siegel=8, items=[True, False]); L = g.js("()=>__bm.ITEMS.map(i=>[i.k,i.x,i.y,i.taken])"); eq([i[3] for i in L[:3]], [True, False, False], 'alter Stand')
    schlecht = g.js("""()=>{const b=__bm,o=[];for(const it of b.ITEMS){const M=b.MAPS[it.k],ok=(x,y)=>{const t=(M.g[y]||[])[x];return t!==undefined&&!M.solid.includes(t)&&!M.ents.some(e=>e.visible&&e.x===x&&e.y===y)&&!b.ITEMS.some(i=>i.k===it.k&&i.x===x&&i.y===y)};
      if(M.solid.includes(M.g[it.y][it.x]))o.push(['Feld',it.k,it.x,it.y]);const R=[];M.g.forEach((r,y)=>[...r].forEach((t,x)=>{if((x===0||y===0||x===M.w-1||y===M.h-1)&&ok(x,y))R.push([x,y])}));
      const seen=new Set(R.slice(0,1).map(String)),q=R.slice(0,1);while(q.length){const[x,y]=q.shift();for(const[a,c]of[[0,1],[1,0],[-1,0],[0,-1]]){const k=[x+a,y+c];if(ok(...k)&&!seen.has(String(k))){seen.add(String(k));q.push(k)}}}
      if(![[0,1],[1,0],[-1,0],[0,-1]].some(([a,c])=>seen.has(String([it.x+a,it.y+c]))))o.push(['Weg',it.k,it.x,it.y]);if(R.some(k=>!seen.has(String(k))))o.push(['Rand',it.k])}return o}""")
    eq(schlecht, [], 'Lage'); eq(sorted({i[0] for i in L}), ['route'] + [f'route{n}' for n in range(2, 9)], 'jede Route'); g.close()
    g = offen(pw, url, siegel=8, kap=1, map='route7', x=13, y=2, dir='up'); g.auto(); g.page.keyboard.press('Enter'); g.idle(500); g.page.keyboard.press('Enter'); g.idle(300); d = g.saved(); eq([d['kap'], sum(d['items'])], [3, 1], 'genommen'); eq(g.errors, [], 'Fehler'); g.close()


def t_dex_zaehlt_mit(pw, url):
    """Das Spiel merkt sich, wer schon dabei war, auch wenn es weg ist. Alte Spielstände bekommen die Vorstufen dazu. Die Dex-Seite zeigt es an."""
    g = offen(pw, url, party=[mon(0, 40), mon(13, 40)], box=[mon(8, 9)]); n0 = g.js('__bm.dex'); assert n0 >= 3, n0; g.auto(); g.js("async()=>{const P=__bm.P;P.party.pop();P.party.push({sid:9,lvl:9,xp:0,hp:null,bind:50})}"); g.js("()=>document.getElementById('codeBtn').click()"); g.page.wait_for_timeout(300)
    d = g.saved(); eq(g.js('__bm.dex'), n0 + 1, 'einer mehr, keiner weniger'); assert len(d['dx']) == 38, d['dx']; eq(g.errors, [], 'Fehler')
    g.page.goto(url.replace('index.html', 'dex.html')); g.page.wait_for_selector('.zahl'); t = g.page.inner_text('.zahl'); assert t.startswith(f'{n0 + 1} von 151'), t; da = g.js("[...document.querySelectorAll('.da b')].map(b=>b.textContent)"); eq(len(da), n0 + 1, 'Kacheln'); assert {'Glimmzisch', 'Pyrothon', 'Hoppkick', 'Igelball'} <= set(da), da
    g.page.click('[data-f=Dabei]'); eq(g.js("[...document.querySelectorAll('.alle a')].filter(a=>!a.hidden).length"), n0 + 1, 'Filter'); eq(g.errors, [], 'Fehler auf der Dex-Seite'); g.close()
    g = offen(pw, url, **dict(d, party=[mon(9, 9)], box=[])); eq(g.js('__bm.dex'), n0 + 1, 'nach dem Laden'); g.close()


def t_eklipse_im_traum(pw, url):
    """Nach dem freien Ende und mit Solaris: auf der Bank auf Route 1 einschlafen. Eklipse macht nach, was man gerade gemacht hat, und kommt mit, wenn es nie zweimal gleich ausgeht."""
    V = make_save(**{**QVOLL, 'au': dict(ein=1, seed=3, r=4, da=1, ines=2, varga=1, aur=1, uvor=1, ende='frei', ov=1, gw=1, weg=1), 'li': 1, 'se': 1, 'oi': 1, 'pi': 1, 'lg': dict(solaris='da')}); da = dict(map='route', x=9, y=25, dir='up')
    g = offen(pw, url, **{**V, 'lg': {}, **da}); g.auto(tempo=.001, ms=8); g.page.keyboard.press('Enter'); g.idle(600); assert 'SUPERB OWL' not in g.log(), 'erst nach Solaris'; g.close()
    g = offen(pw, url, **{**V, **da}); g.auto(tempo=.001, ms=8); g.js('()=>{window.__wild=(G,p)=>{const X=__bm.K30.regeln,o=X.zuege(G,"me","a");return{m:o.find(z=>z.k==="R"&&!z.sp)}}}')  # immer derselbe Zug: kein Spaß
    g.page.keyboard.press('Enter'); g.idle(900); d = g.saved(); L = g.log(); eq([d['lg']['eklipse'], len(d['party'])], [2, 4], 'noch nicht'); assert 'noch 38 Sekunden' in L and 'einen Zug zu spät' in L and 'Leg dich ruhig noch mal hin' in L, L[-500:]
    g.js('()=>{window.__wild=' + KENNT + '}'); g.page.keyboard.press('Enter'); g.idle(900); d = g.saved(); L = g.log(); eq([d['lg']['eklipse'], d['party'][-1]['sid'], d['q']['traum'], d['map']], ['da', 4, 2, 'route'], 'mitgekommen'); assert 'Keiner pfeift' in L and 'Aus einem TRAUM!' in L, L[-500:]
    n = len(L); g.page.keyboard.press('Enter'); g.idle(600); assert 'SUPERB' not in g.log()[n:]; eq(g.errors, [], 'Fehler'); g.close()


def t_entwicklung_mit_b_abbrechen(pw, url):
    """B oder der Knopf hält eine Entwicklung auf. Beim nächsten Level versucht das Ballmon es wieder. Bindung gibt es nur beim ersten Mal."""
    lvl = "async()=>{const m=__bm.P.party[0],l=m.lvl;for(let i=0;i<40&&m.lvl===l;i++)await __bm.K30.erfahrung([m],120)}"
    g = offen(pw, url, map='altus', x=10, y=8, siegel=2, party=[mon(0, 15, 60)]); g.auto(tempo=.4)
    # Der Knopf ist mit reduzierter Bewegung nur kurz da. Deshalb drückt ein Beobachter, sobald er erscheint
    g.js('''()=>{const k=document.getElementById('evoStopp');window.__da=0;new MutationObserver(()=>{if(k.hidden)return;window.__da++;if(window.__s==='taste')dispatchEvent(new KeyboardEvent('keydown',{key:'x',bubbles:true}));if(window.__s==='knopf')k.click()}).observe(k,{attributes:true,attributeFilter:['hidden']})}''')
    for n, (stopp, name, bind) in enumerate((('taste', 'Glimmzisch', 62), ('knopf', 'Glimmzisch', 62), ('', 'Qualmback', 62))):
        g.js(f"()=>{{window.__s='{stopp}';window.__f=0;({lvl})().then(()=>window.__f=1)}}")
        g.wait('window.__f===1', 30000); eq(g.js('[__bm.STARTERS[__bm.P.party[0].sid].name,__bm.P.party[0].lvl,__bm.P.party[0].bind]'), [name, 16 + n, bind], stopp or 'laufen lassen'); eq(g.js("[document.getElementById('evoStopp').hidden,window.__da]"), [True, n + 1], 'Knopf')
    eq(g.errors, [], 'Fehler'); g.close()


def t_leg_begegnungen(pw, url):
    """Alle neun Legendären: Szene, Spiel nach ihrer Laune, bei vollem Spaß kommen sie mit und stehen danach nicht mehr auf der Karte."""
    for i, (k, (m, x, y, d)) in enumerate(VOR_LEG.items()):
        voll = [mon(q, 44, 80) for q in (12, 30, 48, 20, 22, 26)] if k == 'atlan' else [mon(12, 44, 80), mon(30, 44, 80)]
        g = offen(pw, url, map=m, x=x, y=y, dir=d, siegel=8, rg=8, tr=CHAMPS_DA, gj=30, party=voll, **ALLES); g.js("()=>{__bm.uhr=18;__bm.legStellen()}"); g.auto(tempo=.001, ms=8); g.js('()=>{window.__wild=' + KENNT + '}')
        for n in range(14):
            if g.js(f"__bm.F.leg&&__bm.F.leg.{k}==='da'"): break
            if k == 'rennahn': g.js("()=>{const e=__bm.MAPS.route3.ents.find(e=>e.id==='leg_rennahn'),P=__bm.P;P.x=e.x+2;P.y=13;P.dir='left'}")
            if k == 'optimat' and g.js('__bm.cur') == 'neonis': g.js("()=>{const e=__bm.MAPS.neonis.ents.find(e=>e.id==='nkade');__bm.P.x=e.x+1;__bm.P.y=e.y;__bm.P.dir='left'}")
            if k == 'optimat' and g.js('__bm.cur') == 'katak': g.js("()=>{__bm.P.x=14;__bm.P.y=3;__bm.P.dir='right'}")
            if k == 'schubahn': g.js("()=>{__bm.P.x=17;__bm.P.y=8;__bm.P.dir='down'}")
            g.page.keyboard.press('Enter'); g.idle(700)
        eq(g.js(f'__bm.F.leg.{k}'), 'da', k); s = g.saved(); alle = s['party'] + s['box']; sid = g.js(f'__bm.STARTERS.findIndex(s=>s.name===__bm.LEG.{k}.n)')
        eq([q['sid'] for q in alle].count(sid), 1, f'{k} im Team oder in der Box'); eq(s['lg'][k], 'da', 'gespeichert')
        eq(g.js(f"__bm.MAPS['{m}'].ents.find(e=>e.id==='leg_{k}').visible"), False, f'{k} noch auf der Karte'); assert s['kap'] == 5, 'Kapsel verbraucht'
        eq(['horcht' in g.log(), 'kurz liegen' in g.log()], [k in ('bracho', 'atlan', 'vulkan', 'quetz'), k == 'vulkan'], f'{k}: was Ovi dabei passiert'); eq(g.errors, [], f'Fehler {k}'); g.close()


def t_leg_kade_fuehrt_hin(pw, url):
    """Kade in Neonis bringt dich zu Optimat, danach geht es wieder nach oben. Free Agents und Vielper stellt Ovi einmal vor."""
    o = spot_next_to(pw, url, 'neonis', 'nkade'); g = offen(pw, url, siegel=6, rg=6, tr=CHAMPS_DA, party=[mon(30, 40, 80)], **{**ALLES, 'li': 0, 'pa': 0}, **o); g.auto(tempo=.001, ms=8); g.js('()=>{window.__wild=' + KENNT + '}')
    g.page.keyboard.press('Enter'); g.wait('__bm.cur==="katak"'); g.idle(500); g.js("()=>{__bm.P.x=14;__bm.P.y=3;__bm.P.dir='right'}"); g.page.keyboard.press('Enter'); g.wait('__bm.mode==="battle"'); g.wait('__bm.cur==="neonis"'); g.idle(500)
    L = g.log(); assert 'Statistiken' in L and 'TROTZDEM' in L and 'Tabelle mit Beinen' in L, L[-900:]
    g.js("async()=>{window.__wild=()=>({winken:true});const S=__bm.STARTERS,id=n=>S.findIndex(s=>s.name===n);for(const w of[{sid:id('Tukani'),lvl:28,frei:1},{sid:id('Tukani'),lvl:28,frei:1},{sid:id('Vielper'),lvl:5},{sid:id('Vielper'),lvl:5}])await __bm.K30.wild(w)}")
    L = g.log(); eq((L.count('Kistennummer'), L.count('keine Position')), (1, 1), 'Ovi erklärt einmal'); eq(g.errors, [], 'Fehler'); g.close()


def t_leg_bedingungen(pw, url):
    """Wächter erst nach genug kleinen Spielen, Ahnen erst nach Palus, Penumbra nur in der Dämmerung. Hinweise der Leute passen dazu."""
    da = lambda g: g.js("()=>{__bm.legStellen();return Object.keys(__bm.LEG).filter(k=>__bm.MAPS[__bm.LEG[k].map].ents.find(e=>e.leg===k).visible)}")
    g = offen(pw, url, siegel=2, gj=50); g.js('__bm.uhr=18'); eq(da(g), [], 'zwei Siegel'); g.close()
    g = offen(pw, url, siegel=6, rg=6, gj=2, hs=1); g.js('__bm.uhr=12'); eq(da(g), ['optimat'], 'kaum gespielt'); g.js('__bm.F.gespielt=9'); eq(da(g), ['bracho', 'atlan', 'optimat'], 'neun Spiele'); g.js('__bm.uhr=6.5'); assert 'penum' in da(g), 'morgens'; g.js('__bm.uhr=23'); assert 'penum' not in da(g), 'nachts'; g.close()
    g = offen(pw, url, siegel=8, rg=8, gj=15, tr=CHAMPS_DA, lg=dict(bracho='da', quetz=3), **ALLES); g.js('__bm.uhr=12'); eq(da(g), ['atlan', 'vulkan', 'quetz', 'rennahn', 'schubahn', 'purzahn', 'optimat'], 'alles offen'); g.close()
    for gj, wort, vs in ((0, 'nur nicht zählen', 3), (6, 'Da liegt was', 1)):   # auch wenn die Vogelscheuchen-Quest noch läuft
        o = spot_next_to(pw, url, 'messis', 'mbauer'); g = offen(pw, url, siegel=5, rg=5, gj=gj, q=dict(scheuche=vs), **o); g.auto(); g.page.keyboard.press('Enter'); g.idle(500); assert wort in g.log(), g.log()[-400:]; g.close()


def t_ovi_hinweise(pw, url):
    """Ovi ist kein Ball. Wer aufpasst, merkt es: In Glacies friert er, Ines hört es klopfen, Doc sieht die Naht. Jede Stelle kommt genau einmal."""
    for sid, wort in ((0, 'damit nichts anbrennt'), (1, 'Gesagt hat ihm das keiner'), (75, None)):
        g = offen(pw, url, siegel=4, rg=4, k2=1, sh=2, sc=2, ms=True, party=[mon(sid, 30, 80)], map='route5', x=27, y=6, dir='right'); g.auto(); g.js("()=>{Math.random=()=>.9}")
        g.js(LAUF, [29, 6]); g.wait('__bm.cur==="glacies"'); g.wait('(window.__log||[]).some(t=>/Woher kenne ich das/.test(t))'); g.idle(600); L = g.log(); eq(L.count('Seit wann frieren Bälle?'), 1, 'friert'); assert wort is None or wort in L, L[-400:]; eq(g.saved()['fz'], 1, 'gemerkt')
        eq(g.js("[__bm.MAPS.glacies.ents.find(e=>e.id==='govi').visible,__bm.P.x,__bm.P.y]"), [False, 1, 8], 'danach'); g.js(LAUF, [0, 8]); g.wait('__bm.cur==="route5"'); g.idle(300); g.js(LAUF, [29, 6]); g.wait('__bm.cur==="glacies"'); g.idle(500)
        eq(g.log().count('Seit wann frieren Bälle?'), 1, 'nur einmal'); assert g.js(LAUF, [6, 9]) != 'kein Weg', 'Weg frei'; eq(g.js('[__bm.P.x,__bm.P.y]'), [6, 9], 'läuft weiter'); eq(g.errors, [], 'Fehler'); g.close()
    for mp, eid, einmal, immer, feld, kw in (('oleum', 'oines', 'klopft nicht von innen', '', 'oi', dict(siegel=6, rg=6, ol=1)), ('lichtung', 'ldoc', 'Das geht auf.', 'drei ganz Alte', 'nh', dict(siegel=8, rg=8, pa=1, li=1, tr=CHAMPS_DA)),
                                             ('lichtung', 'ldoc', 'Das geht auf.', 'Setz dich ruhig dazu', 'nh', dict(siegel=8, rg=8, pa=1, li=1, tr=CHAMPS_DA, lg=dict(rennahn='da', schubahn='da', purzahn='da')))):
        g = offen(pw, url, party=[mon(1, 40, 80)], k2=1, ms=True, **{**kw, **spot_next_to(pw, url, mp, eid)}); g.auto()
        for _ in range(2): g.page.keyboard.press('Enter'); g.idle(500)
        L = g.log(); eq(L.count(einmal), 1, einmal); assert not immer or L.count(immer) == 2, (immer, L[-600:]); eq(g.saved()[feld], 1, 'gemerkt'); eq(g.errors, [], 'Fehler'); g.close()
    B = []
    for li, se in ((0, 0), (1, 0), (1, 1)): g = offen(pw, url, siegel=8, li=li, se=se); B.append(g.js('__bm.K30.oviBild()')); g.close()
    eq(len(set(B)), 3, 'heil, offene Naht, es leuchtet')


def t_ovi_schluepft(pw, url):
    """Die Szene fürs Finale: läuft mit jedem Team durch, danach steht man wieder auf der Karte, und am Team ändert sich nichts."""
    for team in ([12], [12, 30, 48, 5, 60, 75]):
        g = offen(pw, url, siegel=8, rg=8, li=1, tr=CHAMPS_DA, party=[mon(i, 45, 85) for i in team], map='lichtung', x=8, y=10); vor = g.js('JSON.stringify(__bm.P.party)'); g.auto(tempo=.05)
        g.js("async()=>{await __bm.K30.schluepfen()}"); L = g.log(); assert L.index('gar kein Ball') < L.index('zu Ovation entwickelt') < L.index('Ovation: Nochmal!'), L[-600:]
        eq(g.js('[__bm.mode,__bm.cur,!!__bm.K30.B.schlupf,JSON.stringify(__bm.P.party)]'), ['map', 'lichtung', False, vor], 'danach'); g.js(LAUF, [8, 11]); eq(g.js('__bm.P.y'), 11, 'läuft weiter'); eq(g.errors, [], 'Fehler'); g.close()


# ---------- Aurum (v35) ----------
SAISON_VOLL = {**PALUS, **ALLES, **dict(siegel=8, rg=8, mr=1, pd=1, se=1, sn=VOLL, fr=['Bruno', 'Hilde', 'Kade'], tr=dict(CHAMPS_DA, ole=1, hank=1, karim=1, beau=1, odette=1))}
AU_BEREIT = dict(ein=1, seed=3, da=1)


def aurum(pw, url, au, party=None, **kw):
    """Spiel in Aurum öffnen, standardmäßig neben der Liga am Colosseum"""
    o = kw.pop('ort', None) or spot_next_to(pw, url, 'aurum', 'aoff')
    return offen(pw, url, **dict(SAISON_VOLL, au=au, party=party or [mon(i, 50, 85) for i in (12, 30, 48, 20, 22, 26)], **o, **kw))


def t_aurum_einladung_und_zug(pw, url):
    """Nach der Saison: Einladung mit Setzplatz, Zug ab Praetempus, Ankunft in Aurum. Wer gut steht, bekommt ein Freilos."""
    for rec, eins in ((VOLL, False), ({k: [14, 7, 1] for k in VOLL}, True)):
        g = offen(pw, url, **dict(SAISON_VOLL, sn=rec, party=[mon(i, 48, 85) for i in range(4)], map='town', x=11, y=4, dir='up')); g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.cur==="aurum"'); g.idle(); d = g.saved(); L = g.log()
        eq([d['au']['ein'], d['au']['seed'] == 1, d['au']['da'], d['au'].get('r', 0), d['map']], [1, eins, 1, 1 if eins else 0, 'aurum'], f'Setzplatz {d["au"]["seed"]}'); assert 'Einladung zu den Playoffs' in L and 'Unter dem Colosseum liegt das Buch' in L, L[-900:]
        assert ('Freilos' in L) == eins, 'Freilos'; eq(g.errors, [], 'Fehler'); g.close()


def t_aurum_ines_nimmt_starter(pw, url):
    """Niedrige Bindung: Ines nimmt den Starter mit. Ohne ihn kein Anpfiff. Zurück kommt er nur durch Mitspielen."""
    party = [mon(0, 48, 30)] + [mon(i, 48, 85) for i in (13, 29, 50)]   # Endstufen, sonst entwickelt sich beim Levelaufstieg eins weiter
    g = offen(pw, url, **dict(SAISON_VOLL, party=party, map='town', x=11, y=4, dir='up')); g.auto(); g.page.keyboard.press('Enter'); g.wait('__bm.cur==="aurum"'); g.idle(); d = g.saved()
    eq([d['au']['ines'], [m['sid'] for m in d['party']]], [1, [13, 29, 50]], 'weg'); assert 'Injury Report gelesen' in g.log(), g.log()[-600:]
    g.js("()=>{const e=__bm.MAPS.aurum.ents.find(e=>e.id==='aoff'),P=__bm.P;P.x=e.x;P.y=e.y+1;P.dir='up'}"); g.page.keyboard.press('Enter'); g.idle(); assert 'Ohne Glimmzisch kein Anpfiff' in g.log(), g.log()[-400:]; eq(g.js('__bm.mode'), 'map', 'kein Spiel')
    g.js("()=>{const e=__bm.MAPS.aurum.ents.find(e=>e.id==='aines'),P=__bm.P;P.x=e.x;P.y=e.y+1;P.dir='up'}"); g.auto(tempo=.001, ms=8); g.js('()=>{window.__wild=' + KENNT + '}')
    for n in range(8):
        if g.js('__bm.F.au.ines') == 2: break
        g.page.keyboard.press('Enter'); g.idle(700)
    d = g.saved(); eq([d['au']['ines'], sorted(m['sid'] for m in d['party'])], [2, [0, 13, 29, 50]], 'zurück'); assert d['party'][-1]['bind'] >= 72 and 'wollte nur gefragt werden' in g.log(); eq(g.errors, [], 'Fehler'); g.close()


def t_aurum_playoffs(pw, url):
    """Wild Card bis Conference mit Varga und Aurelians Wahrheit. Eine Niederlage wird wiederholt, zählt aber nicht."""
    g = aurum(pw, url, AU_BEREIT); g.auto(tempo=.001, ms=8)
    for n in range(12):
        if g.js('__bm.F.au.r||0') >= 3: break
        g.js("()=>{const e=__bm.MAPS.aurum.ents.find(e=>e.id==='aoff'),P=__bm.P;P.x=e.x;P.y=e.y+1;P.dir='up';__bm.P.party.forEach(m=>m.hp=null)}"); g.page.keyboard.press('Enter'); g.idle(800)
    d = g.saved(); L = g.log(); eq([d['au']['r'], d['au']['varga'], d['au']['aur']], [3, 1, 1], 'bis zur Ultima')
    for t in ('Wild Card im Colosseum Ultima', 'Trommeln', 'gewässert', 'Heute zahle ich meinen', 'Jede Zeile darin hält einen Krieg auf', 'Ich trage es ein. Wie immer'): assert t in L, t
    eq(g.js("__bm.MAPS.aurum.ents.find(e=>e.id==='avarga').visible"), True, 'Varga bleibt'); eq(g.errors, [], 'Fehler'); g.close()
    g = aurum(pw, url, AU_BEREIT, party=[dict(mon(12, 5, 85), hp=1)] + [dict(mon(i, 5, 85), hp=1) for i in (30, 48)]); g.auto(); g.js("()=>{__bm.P.party.forEach(m=>m.hp=null)}"); g.page.keyboard.press('Enter'); g.idle(800); d = g.saved()
    eq([d['au'].get('r', 0), d['rec']], [0, [10, 2]], 'Niederlage zählt nicht'); assert 'Unregelmäßigkeiten' in g.log(); eq(g.errors, [], 'Fehler'); g.close()


def ultima_bis_ende(pw, url, ende):
    g = aurum(pw, url, dict(AU_BEREIT, r=3, varga=1, aur=1)); g.auto(tempo=.001, ms=8); g.js(f"()=>{{window.__ende='{ende}'}}")
    for n in range(6):
        if g.js('__bm.F.au.ende||""'): break
        g.js("()=>{const e=__bm.MAPS.aurum.ents.find(e=>e.id==='aoff'),P=__bm.P;if(__bm.cur!=='aurum')return;P.x=e.x;P.y=e.y+1;P.dir='up';__bm.P.party.forEach(m=>m.hp=null)}"); g.page.keyboard.press('Enter'); g.idle(1500)
    g.idle(1500); return g


def t_aurum_ultima_frei(pw, url):
    """Playbook weglegen: kleines Spiel im Colosseum, die Seite bleibt leer, Ovi schlüpft, Aurelian gibt das Buch ab. Danach Solaris."""
    g = ultima_bis_ende(pw, url, 'frei'); d = g.saved(); L = g.log(); ov = g.js("__bm.STARTERS.findIndex(s=>s.name==='Ovation')")
    eq([d['au']['ende'], d['au']['ov'], d['au']['gw'], d['au'].get('weg'), d['map']], ['frei', 1, 1, 1, 'gewoelbe'], 'Ende')
    assert ov in [m['sid'] for m in d['party'] + d['box']], 'Ovation fehlt'
    for t in ('Du legst das Playbook ins Gras', 'Wer denn sonst', 'Wer hat gewonnen?', 'gar kein Ball', 'Ovation: Nochmal!', 'in Kinderschrift', 'Man darf auch einfach so spielen', 'Ergebnis: keins.', 'Danke fürs Spielen'): assert t in L, t
    assert 'Sekunden! Test führt' in L or 'Aurelian steigt von der Ehrentribüne' in L, 'kein Finalmoment'
    g.js("()=>{const P=__bm.P;P.x=8;P.y=9;P.px=128;P.py=144;P.dir='down'}"); g.page.keyboard.down('ArrowDown'); g.page.wait_for_timeout(300); g.page.keyboard.up('ArrowDown'); g.wait('__bm.cur==="aurum"'); g.idle(); eq(g.js("__bm.MAPS.aurum.ents.find(e=>e.id==='leg_solaris').visible"), True, 'Solaris da'); eq(g.errors, [], 'Fehler'); g.close()


def t_aurum_ultima_knie(pw, url):
    """Abknien: Meister, die Zeile steht im Buch, Ovi bleibt kalt. Später kann man die Zeile streichen, dann schlüpft er doch."""
    g = ultima_bis_ende(pw, url, 'knie'); d = g.saved(); L = g.log()
    eq([d['au']['ende'], d['au'].get('ov'), d['au']['gw'], d['map']], ['knie', None, 1, 'gewoelbe'], 'Ende'); assert 'Willkommen im Buch' in L and 'Mir ist kalt' in L and 'Ergebnis: ' in L, L[-900:]
    g.js("()=>{const P=__bm.P;P.x=7;P.y=3;P.dir='right'}"); g.page.keyboard.press('Enter'); g.idle(1500); d = g.saved(); L = g.log()
    eq([d['au']['strich'], d['au']['ov'], d['au']['weg']], [1, 1, 1], 'gestrichen'); assert 'Mir wird warm' in L and 'Ergebnis: keins.' in L, L[-600:]; eq(g.errors, [], 'Fehler'); g.close()


# ---------- v39: Nebenquests ----------
QVOLL = dict(siegel=8, rec=[9, 2], pd=1, ms=True, k2=1, sh=2, sc=2, kz=1, ne=1, fz=1, hs=1, hf=1, hl=1, ka=1, ol=1, pa=1, mine=1,
             tr={k: 1 for k in ('sora', 'marlo', 'bruno', 'mags', 'vince', 'zahra', 'doc')}, party=[mon(i, 60, 90) for i in (13, 29, 50, 33)])


def reise(pw, url, d, ort, wahl=(), **kw):
    """Mit einem Spielstand in einer anderen Stadt weitermachen"""
    x, y = dict(town=(12, 6), messis=(12, 5), altus=(12, 5), portus=(14, 5), fornax=(8, 15), siccum=(18, 8), glacies=(12, 5), neonis=(4, 9), oleum=(12, 7), palus=(12, 9), aurum=(12, 12), route=(11, 3), hall=(6, 6))[ort]
    g = offen(pw, url, **{**d, **kw, 'map': ort, 'x': x, 'y': y, 'dir': 'down'}); g.auto(tempo=.001, ms=8); g.js('w=>window.__wahl=w', list(wahl)); return g


def fertig(g):
    d = g.saved(); eq(g.errors, [], 'Fehler'); g.close(); return d


def t_quest_anpfiff(pw, url):
    """Praetempus: Pfeife, Schiri, Hoppkick auf Route 1, Ball zurück. Danach fährt der Nachtzug, aber nur dorthin, wo man schon war."""
    g = reise(pw, url, make_save(party=[mon(0, 6)]), 'town'); g.zu('kind'); eq(g.js('__bm.qs("anpfiff")'), 0, 'erst Ada'); g.zu('ada'); g.zu('kind'); eq(g.js('__bm.qs("anpfiff")'), 2, 'Schiri'); d = fertig(g)
    g = reise(pw, url, d, 'route', ['Den Ball nehmen']); [g.zu('hopp') for _ in range(3)]; eq(g.js('__bm.qs("anpfiff")'), 3, 'Ball'); d = fertig(g)
    g = reise(pw, url, d, 'town', ['Hierbleiben']); g.zu('kind'); g.zu('ada'); L = g.log(); d = fertig(g); eq(d['q']['anpfiff'], 5, 'fertig'); assert 'FOUL' in L or 'Abpfiff' in L
    g = reise(pw, url, d, 'town'); g.zu('ada'); assert 'noch nirgendwo' in g.log(); eq(g.js('__bm.cur'), 'town', 'bleibt da'); fertig(g)
    g = reise(pw, url, dict(d, siegel=3, ms=True), 'town', ['Portus Magnus']); g.zu('ada'); eq(g.js('__bm.cur'), 'portus', 'Zug'); g.js("()=>{window.__wahl=['Messis']}"); g.zu('halt_portus'); eq(g.js('__bm.cur'), 'messis', 'weiter'); d = fertig(g); eq([d['q']['zug'], d['map']], [1, 'messis'], 'gespeichert')


def t_quest_waiver(pw, url):
    """Die ganze Geschichte der Waiver: Zettel in der Halle, Messis, Fornax, Neonis, Palus, Praetempus. Am Ende kommt das dritte Ballmon mit und der Laden hat auf."""
    g = reise(pw, url, make_save(**QVOLL), 'hall'); g.zu('hzettel'); eq(g.js('__bm.qs("uebrig")'), 1, 'Zettel in der Halle'); d = fertig(g)
    g = reise(pw, url, d, 'messis', ['Kuchen erwähnen']); g.zu('mbauer'); g.zu('sch1'); g.zu('sch2'); g.zu('sch3'); eq([g.js('__bm.qs("uebrig")'), g.js('__bm.qs("scheuche")')], [2, 2], 'Messis'); g.zu('mbauer'); L = g.log(); assert 'Größe 52' in L and 'Prio' in L and 'Haftling' in L or 'Krokolino' in L; d = fertig(g); eq(d['q']['scheuche'], 3, 'Kuchen')
    g = reise(pw, url, d, 'fornax', ['Spielen']); g.zu('rwim'); eq(g.js('__bm.qs("uebrig")'), 3, 'Fornax'); assert 'Weil keiner kommt' in g.log(); g.zu('hof1'); d = fertig(g)
    g = reise(pw, url, d, 'neonis', ['Emsling']); g.zu('nfritzi'); eq([g.js('__bm.qs("uebrig")'), g.js('__bm.qs("greifer")')], [4, 2], 'Neonis'); g.zu('automat'); d = fertig(g); eq(len(d['party']), 5, 'eins kommt mit')
    g = reise(pw, url, d, 'palus'); g.zu('mokind')
    for n in range(3): g.zu(g.js("__bm.MAPS.palus.ents.find(e=>/^irr/.test(e.id)&&e.huepft).id"))
    eq(g.js('__bm.qs("irrlicht")'), 4, 'Lichter'); g.zu('pwim'); d = fertig(g); eq([d['q']['uebrig'], d['q']['irrlicht']], [5, 5], 'Wim gefunden')
    g = reise(pw, url, dict(d, siegel=7), 'town'); g.zu('trest'); assert 'alle acht' in g.log(); fertig(g)
    g = reise(pw, url, d, 'town', ['Spielen', 'Sie fragen']); g.zu('trest'); L = g.log(); eq(g.js('__bm.qs("uebrig")'), 6, 'Schluss'); d = g.saved(); dritte = {1, 15, 17} if d['starter'] == 0 else set()
    for t in ('Nummer 54', 'Schlösser aufmacht', 'Frag sie mal nach dem Unterschied', 'Zwölf Jahre hängt der', 'FUNDBÜRO'): assert t in L, t
    assert dritte & {m['sid'] for m in d['party'] + d['box']}, 'das dritte Ballmon kommt mit'
    g.js("()=>{__bm.F.kap=3;window.__wahl=['Kapseln'];const P=__bm.P;P.x=4;P.y=15;P.dir='up'}"); g.page.keyboard.press('Enter'); g.idle(500); eq(g.js('__bm.F.kap'), 10, 'Fundbüro'); eq(g.js("['trest','tk0','tfritzi','twim'].map(i=>__bm.MAPS.town.ents.find(e=>e.id===i).visible)"), [False, False, True, True], 'wer steht da'); fertig(g)


def t_quest_niederlage(pw, url):
    """Wer gegen die Waiver verliert, bleibt nicht hängen und kann es noch einmal versuchen."""
    for _ in range(4):  # mit viel Glück gewinnt auch ein Level 5 mit einem Rest Puste
        g = reise(pw, url, make_save(**{**QVOLL, 'party': [dict(mon(0, 5), hp=1)]}, q=dict(scheuche=1)), 'messis', ['Kitzeln']); g.zu('sch3')
        if g.js('__bm.qs("scheuche")') == 1: break
        g.close()
    eq([g.js('__bm.qs("scheuche")'), g.js('__bm.mode')], [1, 'map'], 'noch offen'); assert 'Bis zum nächsten Mal' in g.log() or 'bis zum nächsten Mal' in g.log(), g.log()[-300:]; g.zu('sch3'); assert 'Noch mal? Ich hab heute Prio' in g.log(); fertig(g)


def t_quest_staedte(pw, url):
    """Altus, Portus, Fornax, Glacies, Oleum: je eine Quest von Anfang bis Ende. Das Echo wartet, bis die Mine frei ist."""
    V = make_save(**QVOLL)
    g = reise(pw, url, dict(V, mine=0), 'altus', ['„Spielst du mit?“']); g.zu('rosl'); g.zu('abank'); eq(g.js('__bm.qs("echo")'), 2, 'Mine noch offen'); g.zu('abank'); assert 'Dann bin ich nicht da' in g.log(); d = fertig(g)
    g = reise(pw, url, dict(d, mine=1), 'altus'); g.zu('abank'); eq(g.js('__bm.qs("echo")'), 3, 'Emil'); g.zu('emil'); g.zu('rosl'); d = fertig(g); eq(d['party'][-1]['sid'], 141, 'Heiterling')
    g = reise(pw, url, V, 'portus'); g.zu('enno'); eq(g.js('__bm.qs("lichter")'), 2, 'Portus'); assert 'Marlo ist durch' in g.log(); d = fertig(g); eq(d['kap'], 10, 'Kapseln')
    g = reise(pw, url, V, 'fornax'); g.zu('henni'); eq(g.js('__bm.qs("schicht")'), 2, 'Fornax'); assert 'TUUUU' in g.log(); fertig(g)
    g = reise(pw, url, V, 'glacies'); g.zu('juna'); g.zu('gkarla'); eq(g.js('__bm.qs("schnee")'), 2, 'Glacies'); assert 'PATSCH' in g.log(); fertig(g)
    g = reise(pw, url, V, 'oleum', ['Ich!']); g.zu('prunk'); eq(g.js('__bm.qs("wette")'), 1, 'falsche Antwort'); g.js("()=>{window.__wahl=['Hab nicht mitgezählt']}"); g.zu('protz'); eq(g.js('__bm.qs("wette")'), 2, 'Oleum'); assert 'keine Spalte' in g.log(); fertig(g)


def t_quest_post_und_funk(pw, url):
    """Briefe zwischen Siccum und Portus, Millas vier Fragen und das Radio, die zehn Zettel, der Sockel in Aurum."""
    V = make_save(**QVOLL, li=1, au=dict(ein=1, seed=3, r=0, da=1), q=dict(uebrig=3)); orte = ('town', 'messis', 'altus', 'portus', 'fornax', 'siccum', 'glacies', 'neonis', 'oleum', 'palus'); d = V
    for k, n in (('siccum', 'skm'), ('portus', 'pkind'), ('siccum', 'skm')): g = reise(pw, url, d, k); g.zu(n); d = fertig(g)
    eq(d['q']['post'], 3, 'Post')
    for k, n in (('messis', 'milla1'), ('fornax', 'milla2'), ('neonis', 'milla3'), ('aurum', 'milla4')): g = reise(pw, url, d, k, ['Gute Frage', 'Alle', 'Wer ist Magnus Thorne?', 'Nochmal!']); g.zu(n); d = fertig(g)
    eq([d['q']['funk'], d['q']['funk_']], [4, ['Gute Frage', 'Alle', 'Wer ist Magnus Thorne?', 'Nochmal!']], 'Funk')
    for i, k in enumerate(orte): g = reise(pw, url, d, k); g.zu(f'zet{i}'); d = fertig(g); eq(d['q']['zettel'], i + 1, k)
    g = reise(pw, url, d, 'town'); g.zu('greta'); g.js("()=>{const P=__bm.P;P.x=17;P.y=15;P.dir='up'}"); g.page.keyboard.press('Enter'); g.idle(500); L = g.log(); eq(g.js('__bm.qs("zettel")'), 11, 'Greta'); assert 'Zitat: Gute Frage' in L and 'Nochmal!' in L and 'MICH' in L; d = fertig(g)
    g = reise(pw, url, d, 'aurum', ['Eine Bank']); [g.zu(n) for n in ('ignaz', 'ahilde', 'amags', 'aopa', 'ignaz', 'sockel')]; L = g.log(); d = fertig(g); eq([d['q']['sockel'], d['q']['sockel_']], [3, 3], 'Sockel'); assert 'BITTE SETZEN' in L


def t_quest_vince_und_zahra(pw, url):
    """Neonis: Das Autogramm. Oleum: Freier Tag, auch als zweite Chance für die Brunnen von Messis. Wer beim Nichtstun drückt, fängt weiter vorn an."""
    V = make_save(**{**QVOLL, 'siegel': 7, 'pa': 0, 'tr': {k: 1 for k in ('sora', 'marlo', 'bruno', 'mags', 'vince', 'zahra')}})
    g = reise(pw, url, V, 'neonis', ['Rennen lassen']); g.zu('nfan'); eq(g.js('__bm.qs("autogramm")'), 1, 'Kind'); g.zu('vince'); L = g.log(); eq(g.js('__bm.qs("autogramm")'), 2, 'Vince'); assert 'Seite 40' in L and 'gar nicht Dienstag' in L, L[-400:]; g.zu('nfan'); d = fertig(g); assert d['party'][-1]['sid'] != V['party'][-1]['sid'], 'Taube'
    g = reise(pw, url, d, 'oleum', ['Hinsetzen']); g.zu('frei1'); assert 'als Strafe' in g.log(); g.zu('zahra'); [g.zu(k) for k in ('okind', 'oarb', 'ooma')]; eq(g.js('__bm.qs("freitag")'), 2, 'drei Antworten'); g.zu('zahra', 60000); L = g.log(); eq([g.js('__bm.qs("freitag")'), g.js('__bm.F.wells'), g.js('__bm.F.zahraDoubt')], [3, 1, 1], 'Oleum'); assert 'zerreißt die Urkunde' in L and 'Beim' not in L, L[-400:]; g.zu('frei0'); g.zu('zahra'); d = fertig(g); eq(d['we'], 1, 'Brunnen gespeichert')
    g = reise(pw, url, dict(d, siegel=8, tr=QVOLL['tr'], pa=1, q=dict(d['q'], freitag=1)), 'oleum', ['Später', 'Nein', 'Tschüss']); g.zu('zahra'); assert 'Ich schreib mit' in g.log() and 'Heute treibt hier keiner' in g.log(), g.log()[-300:]; fertig(g)
    g = offen(pw, url, **QVOLL); g.js("()=>{__bm.starte(__bm.spiele.nichtstun())}"); g.wait('__bm.mini&&__bm.mini.t1'); g.wait('__bm.mini.stufe===1', 9000); g.page.keyboard.press('Enter'); eq(g.js('[__bm.mini.stufe,__bm.mini.oft]'), [0, 1], 'gedrückt'); eq(g.errors, [], 'Fehler'); g.close()


def t_quest_nach_dem_finale(pw, url):
    """Nach dem freien Ende reagiert die Welt, Varga ist in Siccum, und niemand steht an zwei Orten zugleich."""
    V = make_save(**QVOLL, li=1, se=1, oi=1, pi=1, gj=9, au=dict(ein=1, seed=3, r=4, da=1, ines=2, varga=1, aur=1, uvor=1, ende='frei', ov=1, gw=1, weg=1), q=dict(sockel=3, sockel_=1, uebrig=6))
    da = "()=>{const o={};for(const k in __bm.MAPS)for(const e of __bm.MAPS[k].ents)if(e.visible&&['ines','varga','hilde','mags'].includes(e.look))(o[e.look]=o[e.look]||[]).push(k);return o}"
    g = reise(pw, url, V, 'siccum'); g.zu('svarga'); g.zu('soma'); L = g.log(); assert 'Der Brunnen ist voll' in L and 'geregnet' in L, L; o = g.js(da); eq({k: sorted(v) for k, v in o.items()}, dict(ines=['aurum'], varga=['siccum'], hilde=['messis'], mags=['glacies']), 'wer wo'); fertig(g)
    g = reise(pw, url, dict(V, au=dict(ein=1, seed=3, r=1, da=1), q={}), 'aurum'); o = g.js(da); eq({k: sorted(v) for k, v in o.items()}, dict(ines=['aurum'], hilde=['aurum'], mags=['aurum']), 'Playoffs'); fertig(g)
    g = reise(pw, url, V, 'town'); g.zu('kind'); g.zu('opa'); assert 'Zäune sind weg' in g.log(); fertig(g)


def t_notizbuch(pw, url):
    """Notizbuch mit N: offene und erledigte Quests, Laufen ist solange gesperrt. Alte Spielstände ohne q laufen weiter, kaputte q werden abgelehnt."""
    g = offen(pw, url, **{**QVOLL, 'q': dict(anpfiff=5, echo=1)}, map='town', x=12, y=9); eq(g.js("document.getElementById('notizBtn').hidden"), False, 'Knopf'); g.page.keyboard.press('n'); t = g.js("document.getElementById('kbuch').innerText")
    assert 'Geht so' in t and 'Anpfiff' in t and 'Erledigt' in t and 'undefined' not in t, t; g.page.keyboard.down('ArrowRight'); g.page.wait_for_timeout(300); g.page.keyboard.up('ArrowRight'); eq(g.js('__bm.P.x'), 12, 'läuft nicht weg'); g.page.keyboard.press('n'); eq(g.js("document.getElementById('pbook').classList.contains('on')"), False, 'zu')
    eq(g.js("__bm.QUESTS.flatMap(q=>{const o=[];for(let n=0;n<=q.ende;n++){const t=typeof q.notiz==='function'?q.notiz(n):q.notiz[n];if(n&&!t)o.push(q.id+n)}return o})"), [], 'Notizen vollständig'); eq(g.errors, [], 'Fehler'); g.close()
    assert 'So geht es weiter' in t and 'ohne Ergebnis' in t, t
    for w, d in (('Route 1', dict(party=[mon(0, 5)])), ('Hilde', {}), ('Sora', dict(siegel=1)), ('Marlo', dict(siegel=2)), ('Bruno', dict(siegel=3)), ('Siccum', dict(siegel=4, sh=2)), ('Mags', dict(siegel=4, sh=2, sc=2)), ('Route 6', dict(siegel=5, sc=2)), ('Vince', dict(siegel=5, sc=2, ne=1)), ('Türsteher', dict(siegel=5, sc=2, ne=1, nl=1)),
                 ('Kade', dict(siegel=6, sc=2, ne=1)), ('Zahra', dict(siegel=6, sc=2, ne=1, hs=1)), ('Doc', dict(siegel=7, sc=2, ne=1, hs=1)), ('Zug', dict(QVOLL, se=1)), ('Ferrum', dict(QVOLL, se=1, au=dict(ein=1, seed=3, da=1))), ('Thorne', dict(QVOLL, se=1, au=dict(ein=1, seed=3, da=1, r=3))), ('Das Buch ist zu', dict(QVOLL, se=1, au=dict(ein=1, seed=3, da=1, r=4, ende='frei')))):
        g2 = offen(pw, url, **d); s = g2.js('__bm.weg'); assert w in s and 'undefined' not in s, (w, s); g2.close()
    g = offen(pw, url, **{k: v for k, v in QVOLL.items()}); eq(g.js('[__bm.qs("uebrig"),__bm.MAPS.town.ents.find(e=>e.id==="ada").marke]'), [0, 1], 'alter Stand'); eq(g.errors, [], 'Fehler'); g.close()


def t_nie_in_der_wand(pw, url):
    """Neben dem Weg aus einer Route laufen: Man kommt immer auf einem freien Feld an."""
    for ort, x, y, d, ziel in (('route5', 28, 10, 'ArrowRight', 'glacies'), ('route6', 28, 3, 'ArrowRight', 'neonis'), ('route6', 28, 8, 'ArrowRight', 'neonis'), ('route5', 1, 2, 'ArrowLeft', 'altus'), ('route6', 1, 1, 'ArrowLeft', 'fornax'), ('route3', 1, 7, 'ArrowLeft', 'messis')):
        g = offen(pw, url, **{**QVOLL, 'map': ort, 'x': x, 'y': y}); g.page.keyboard.down(d); g.wait(f'__bm.cur==="{ziel}"', 9000); g.page.keyboard.up(d); g.page.wait_for_timeout(300)
        eq(g.js("(()=>{const b=__bm,m=b.MAPS[b.cur],P=b.P;return m.solid.includes(m.g[P.y][P.x])||m.ents.some(e=>e.visible&&e.x===P.x&&e.y===P.y)})()"), False, f'{ort} {y}: {g.js("[__bm.P.x,__bm.P.y]")}'); eq(g.errors, [], 'Fehler'); g.close()


# ---------- v43: Dev-Modus ----------
def dev_los(g):
    """Nach einem Sprung: warten, bis das Spiel ohne Titelbild läuft"""
    g.page.wait_for_function('!!(window.__bm&&__bm.devMenue)&&!__bm.dev.titel&&__bm.mode==="map"'); g.page.wait_for_timeout(60)


def t_dev_stationen(pw, url):
    """Jede Station im Dev-Menü lädt einen gültigen Stand auf einem freien Feld. Der echte Spielstand bleibt unberührt."""
    echt = make_save(name='Echt', siegel=3); g = dev(pw, url, echt=echt); L = g.js("__bm.devMenue.STATIONEN.map(([t,L])=>L.map(([n,f])=>[n,!!f]))"); assert sum(map(len, L)) >= 34, L
    for i, gruppe in enumerate(L):
        for j, (n, f) in enumerate(gruppe):
            if not f: continue
            g.js(f"()=>{{const M=__bm.devMenue;M.springe(M.STATIONEN[{i}][1][{j}][1]())}}"); dev_los(g)
            r = g.js("(()=>{const b=__bm,m=b.MAPS[b.cur],P=b.P;return[m.solid.includes(m.g[P.y][P.x]),m.ents.some(e=>e.visible&&e.x===P.x&&e.y===P.y),b.P.party.length>0,b.P.party.every(q=>q.sid>=0)]})()"); eq(r, [False, False, True, True], n); eq(g.errors, [], n)
            if gruppe is L[1]: assert g.js("Object.keys(__bm.dev.LEG).some(k=>{const e=__bm.MAPS[__bm.cur].ents.find(e=>e.id==='leg_'+k);return e&&e.visible&&Math.abs(e.x-__bm.P.x)<=(e.br||0)+1&&Math.abs(e.y-__bm.P.y)<=1})"), n + ' ist nicht da'
    eq(g.saved(), echt, 'echter Stand'); g.close()


def t_dev_quests(pw, url):
    """Jede Quest an jeder Stufe: Der Stand passt, und wer als Nächstes dran ist, steht direkt daneben."""
    g = dev(pw, url); Q = g.js("__bm.QUESTS.map(q=>[q.id,q.ende])")
    for q, ende in Q:
        for n in sorted({0, 1, ende - 1, ende}):
            g.js("([q,n])=>{const M=__bm.devMenue;M.springe(M.questStand(__bm.QUESTS.find(x=>x.id===q),n))}", [q, n]); dev_los(g); eq(g.js('q=>__bm.qs(q)', q), n, f'{q} {n}')
            r = g.js("""([q,n])=>{const b=__bm,P=b.P,z=b.QUESTS.find(x=>x.id===q).ziel(n)[0],m=b.MAPS[b.cur];if(m.solid.includes(m.g[P.y][P.x]))return 'Wand';if(!z||n>=b.QUESTS.find(x=>x.id===q).ende)return '';if(z[0]!==b.cur)return 'falscher Ort '+b.cur+' statt '+z;const e=m.ents.find(e=>e.id===z[1]);return !e||!e.visible?z[1]+' fehlt':Math.abs(e.x-P.x)+Math.abs(e.y-P.y)===1?'':z[1]+' steht woanders'}""", [q, n]); eq(r, '', f'{q} Stufe {n}'); eq(g.errors, [], q)
    g.close()


def t_dev_menue(pw, url):
    """Alle Reiter, ein Testkampf mit geliehenem Team und Sofortsieg, der Automat, Team ändern, Schalter, Merkplätze, Bericht und echter Stand."""
    echt = make_save(name='Echt', siegel=3, party=[mon(8, 12)]); g = dev(pw, url, echt=echt); p = g.page
    for r in ('Kampf', 'Team', 'Quests', 'Ansehen', 'Schalter', 'Melden', 'Springen'): p.click(f'#dev nav >> text={r}'); assert len(p.inner_text('#dev main')) > 40, r
    p.click('#dev nav >> text=Kampf'); p.click('text=Hilde Korn · Lv'); assert 'Erst eine Station' in p.inner_text('#dev output'); p.click('#dev nav >> text=Springen'); p.click('text=Portus: Marlo (Regel 3)'); dev_los(g); vor = g.js('JSON.stringify(__bm.P.party.map(m=>[m.sid,m.lvl]))')
    g.js('()=>{__bm.K30.tempo=.02}')
    for sieg in (True, False):
        p.click('#devKnopf'); p.click('#dev nav >> text=Kampf'); p.click('text=Bruno Kessler · Lv')
        for _ in range(400):
            if g.js("!!__bm.K30.menue&&__bm.mode==='battle'"): break
            p.keyboard.press('Enter'); p.wait_for_timeout(25)
        p.click('#devKnopf'); p.click('text=Sofort ' + ('gewinnen' if sieg else 'verlieren'))
        for _ in range(500):
            if g.js("__bm.mode==='map'&&!__bm.dev.busy()"): break
            p.keyboard.press('Enter'); p.wait_for_timeout(25)
        assert ('gewonnen' if sieg else 'verloren') in p.inner_text('#toast'), p.inner_text('#toast'); eq(g.js('JSON.stringify(__bm.P.party.map(m=>[m.sid,m.lvl]))'), vor, 'eigenes Team zurück')
    p.click('#devKnopf'); p.click('#dev nav >> text=Team'); p.fill('#dev input[list]', 'kaihai'); p.click('#dev button:text-is("Holen")'); assert 'Kaihai' in p.inner_text('#dev output'); p.click('text=Alle +5 Level'); p.click('text=Alle 151 in die Box'); assert g.js('__bm.dex') >= 151
    p.click('#dev nav >> text=Schalter'); p.click('text=Durch Wände'); p.click('#dev >> text=Merken >> nth=0'); p.click('[aria-label=Schließen]'); g.js('()=>{__bm.P.x=5;__bm.P.y=5}'); x = g.js('__bm.P.x'); p.keyboard.down('ArrowLeft'); p.wait_for_timeout(400); p.keyboard.up('ArrowLeft'); assert g.js('__bm.P.x') < x, 'geht durch Wände'
    p.click('#devKnopf'); p.click('#dev nav >> text=Melden'); p.fill('#dev textarea', 'Testnotiz'); p.click('text=Bericht kopieren'); p.wait_for_function("/Kopiert/.test(document.querySelector('#dev output').textContent)"); s = p.evaluate('navigator.clipboard.readText()'); assert 'Notiz: Testnotiz' in s and 'Ort: portus' in s and 'Stand: BM2.' in s and 'Fehler: keine' in s, s[:600]
    p.click('#dev nav >> text=Schalter'); p.click('text=Echten Stand testen'); dev_los(g); eq(g.js('[__bm.P.name,__bm.P.party[0].sid]'), ['Echt', 8], 'echter Stand kopiert'); g.js('()=>{__bm.F.kap=77;__bm.dev.save()}'); eq(g.saved(), echt, 'echter Stand unberührt'); eq(g.errors, [], 'Fehler'); g.close()
    g = offen(pw, url); eq(g.js("[__bm.dev===undefined,!!document.getElementById('devKnopf')]"), [True, False], 'im normalen Spiel nicht da'); g.close()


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
