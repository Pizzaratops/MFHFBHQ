"""Gemeinsame Helfer: Spiel starten, Spielstände bauen, Dialoge und Kämpfe automatisch durchklicken."""
import json, pathlib, threading, http.server, functools
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
KEY = 'mfhfb:ballmon2:save2'


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f'http://127.0.0.1:{srv.server_port}/index.html'


def mon(sid, lvl, bind=80):
    return dict(sid=sid, lvl=lvl, xp=0, hp=None, bind=bind)


def make_save(**kw):
    d = dict(name='Test', starter=0, bind=70, party=[mon(0, 10), mon(1, 10), mon(2, 10)], box=[], kap=5, items=[],
             tr={}, siegel=0, rec=[0, 0], map='town', x=11, y=6, dir='down')
    d.update(kw)
    return d


# Klickt Dialoge weiter, wählt immer die erste Option und spielt die Kämpfe.
# tactic: liest die Haltung, passt die Aufstellung an und folgt ab Neonis der Tafel. Sonst zufällige Züge.
AUTO = r"""
(opt)=>{const b=__bm,K=b.K30,X=K.regeln,r=Math.random,$=id=>document.getElementById(id);window.__auto&&clearInterval(window.__auto);window.__log=window.__log||[];let last='';
K.tempo=opt.tempo||0;
const key=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
K.auto=opt.hand?null:(G,p)=>{const ich=G.hat==='me',n=X.bisLinie(G),M=X.zuege(G,'me',G.stufe===0||ich?'a':'d'),geht=z=>!z.sp||G.me.en>=(z.kost||1);
  if(window.__wild&&G.wild){const w=window.__wild(G,p);if(w)return w}
  if(!opt.tactic){const Z=M.filter(geht);return{m:Z[Math.floor(r()*Z.length)]}}
  if(G.stufe===0){const k=p.sicht===1?X.LOSES[p.k]:r()<.3?X.mutig(p.haltung):X.sicher(p.haltung);return{m:M.find(z=>z.k===k&&!z.sp)}}
  if(G.stufe>=6&&!G.dunkel){const W=M.filter(geht).map(m=>({m}));if(ich)W.push({kick:true});const e=X.empfehlung(G,p,W);G.form.me=e.form;return e.w}
  if(ich&&G.stufe>=2&&G.versuch===4){const q=X.kickChance(G,'me'),rueck=G.pkt.foe-G.pkt.me;if(!(X.letzteChance(G)&&rueck>3)&&(n>=3&&q>.35||q>.7))return{kick:true}}
  if(X.hatForm(G)){G.form.me=ich?(p.form==='N'?'I':'S'):(p.form==='S'||p.winkt?'N':'B')}else if(!ich)G.deckt.me=p.winkt;
  if(ich&&X.kannWerfen(G,'me')){const frei=p.form?p.form==='B':!p.schaut;if(frei&&n>2&&r()<.5)return{m:M.find(z=>z.k==='W'&&!z.sp)}}
  const k=p.sicht===0?X.DREI[Math.floor(r()*3)]:r()<.3?X.mutig(p.haltung):X.sicher(p.haltung),sp=M.filter(z=>z.k===k&&z.sp&&geht(z));return{m:sp.length&&r()<.5?sp[0]:M.find(z=>z.k===k&&!z.sp)}};
const klick=()=>{for(let n=0;n<6;n++){
  if($('nameBox').classList.contains('on')){$('nameIn').value='Test';$('nameForm').requestSubmit();return}
  if($('pbook').classList.contains('on')){window.__log.push('BUCH: '+$('kbuch').innerText);key('Enter');return}
  if(K.siegelZu){window.__log.push('KARTE: '+$('ksName').textContent+' / '+$('ksText').textContent);K.siegelZu();return}
  if($('teamOv').classList.contains('on')){const q=[...document.querySelectorAll('#teamList button:not(:disabled)')];(q[0]||document.body).click();return}
  if(K.menue&&b.mode!=='battle')console.error('Kampfmenü außerhalb eines Kampfes: '+K.menue.liste.map(x=>x.t).join('|'));
  if(K.menue){const L=K.menue.liste.filter(x=>!x.aus&&!x.leise&&!x.zurueck),l=L[opt.zufall?Math.floor(r()*L.length):0]||K.menue.liste.find(x=>!x.aus);window.__log.push('['+K.menue.liste.map(x=>x.t).join('|')+'] '+l.t);K.menue.nimm(l);return}
  if(b.mini){const k=b.mini.soll(),t=performance.now();if(k&&t-(window.__mt||0)>70){window.__mt=t;key({a:'Enter',left:'ArrowLeft',right:'ArrowRight',up:'ArrowUp'}[k])}return}
  if(b.ch&&window.__wahl){const n=b.ch.opts.findIndex(o=>window.__wahl.includes(o));if(n>=0)b.ch.i=n}
  if($('ch').classList.contains('on')||b.dlg){const t=b.dlg?b.dlg.full:$('tbText').textContent;if(t!==last){last=t;window.__log.push(($('tbName').hidden?'':$('tbName').textContent+': ')+t)}key('Enter')}
}};window.__auto=setInterval(klick,opt.ms||12)}
"""


class Game:
    def __init__(self, pw, url, save=None, viewport=None, touch=False):
        self.browser = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        self.ctx = self.browser.new_context(viewport=viewport or dict(width=900, height=800), reduced_motion='reduce', has_touch=touch,
                                            permissions=['clipboard-read', 'clipboard-write'])
        self.errors = []
        self.page = self.ctx.new_page()
        self.page.route('**/fonts.g*/**', lambda r: r.abort())
        self.page.on('pageerror', lambda e: self.errors.append(str(e)))
        self.page.on('console', lambda m: self.errors.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
        self.page.goto(url)
        self.page.evaluate("localStorage.setItem('mfhfb:ballmon2:cam','0')")  # Spielzug-Kamera aus: schneller
        if save is not None:
            self.page.evaluate('([k,v])=>localStorage.setItem(k,v)', [KEY, json.dumps(save)])
        self.page.reload()
        self.page.wait_for_function('!!window.__bm')

    def js(self, code, arg=None):
        return self.page.evaluate(code, arg)

    def start(self):
        self.page.click('#titleGo')

    def auto(self, tactic=True, **o):
        self.js(AUTO, dict(tactic=tactic, **o))

    def zu(self, eid, enter=True):
        """Neben eine Figur auf der aktuellen Karte stellen und sie ansprechen"""
        r = self.js("""id=>{const b=__bm,M=b.MAPS[b.cur],P=b.P,e=M.ents.find(e=>e.id===id);if(!e||!e.visible)return 'nicht da: '+id;
          for(const[dx,dy,dir]of[[0,1,'up'],[-1,0,'right'],[1,0,'left'],[0,-1,'down']]){const x=e.x+dx,y=e.y+dy,t=(M.g[y]||[])[x];
            if(t&&!M.solid.includes(t)&&!M.ents.some(o=>o.visible&&o.x===x&&o.y===y)){P.x=x;P.y=y;P.dir=dir;P.moving=false;return ''}}return 'kein Platz neben '+id}""", eid)
        assert not r, r
        if enter: self.page.keyboard.press('Enter'); self.idle(500)

    def wait(self, cond, ms=90000):
        self.page.wait_for_function(cond, timeout=ms)

    def idle(self, ms=1200, timeout=60000):
        """Warten, bis eine Weile weder Dialog noch Kampf läuft."""
        self.js('window.__q=performance.now()')
        self.wait('''(m=>{const o=i=>document.getElementById(i).classList.contains('on');
          if(o('tb')||o('ch')||__bm.K30.menue||__bm.K30.siegelZu||__bm.mode!=='map')window.__q=performance.now();return performance.now()-window.__q>m})(%d)''' % ms, timeout)

    def saved(self):
        return json.loads(self.js('k=>localStorage.getItem(k)', KEY))

    def log(self):
        return '\n'.join(self.js('window.__log||[]'))

    def close(self):
        self.browser.close()


def spot_next_to(pw, url, mp, eid):
    """Freies Feld direkt neben einer Figur suchen (inkl. Blickrichtung)."""
    g = Game(pw, url)
    r = g.js("""([mp,id])=>{const M=__bm.MAPS[mp],e=M.ents.find(e=>e.id===id);
      for(const[dx,dy,dir]of[[0,1,'up'],[-1,0,'right'],[1,0,'left'],[0,-1,'down']]){const x=e.x+dx,y=e.y+dy,t=(M.g[y]||[])[x];
        if(t&&!M.solid.includes(t)&&!M.ents.some(o=>o.visible&&o.x===x&&o.y===y))return{map:mp,x,y,dir}}return null}""", [mp, eid])
    g.close()
    assert r, f'kein freies Feld neben {eid}'
    return r


def dev(pw, url, stand=None, echt=None, **kw):
    """Spiel im Dev-Modus öffnen. stand landet im Dev-Spielstand, echt im normalen"""
    g = Game(pw, url, None, **kw)
    g.page.evaluate('([a,b])=>{if(a)localStorage.setItem("mfhfb:ballmon2:dev",JSON.stringify(a));if(b)localStorage.setItem("mfhfb:ballmon2:save2",JSON.stringify(b))}', [stand, echt])
    g.page.goto(url + '?dev'); g.page.wait_for_function('!!(window.__bm&&__bm.devMenue)'); return g
