#!/usr/bin/env python3
"""Ball-Mon-Tests. Aufruf: python3 ballmon/tests/run.py [Namensteil ...]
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
    g.close(); assert len(maps) >= 10, maps
    for mp, eid in maps:
        g = Game(pw, url, make_save(siegel=7, k2=1, ms=True, sc=1, sh=1, ne=1, hs=1, hf=1, party=[mon(i, 70, 90) for i in range(6)], **spot_next_to(pw, url, mp, eid)))
        g.start(); g.wait('__bm.mode==="map"'); g.auto(); g.page.keyboard.press('Enter'); g.idle(1000)
        assert g.saved()['tr'].get(eid) or len(g.saved()['tr']) == 1, f'{eid} nicht besiegt: {g.saved()["tr"]}'
        eq(g.errors, [], eid); g.close()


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
