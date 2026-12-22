"""Gemeinsame Helfer: Spiel starten, Spielstände bauen, Dialoge und Kämpfe automatisch durchklicken."""
import json, pathlib, threading, http.server, functools
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
KEY = 'mfhfb:ballmon:save2'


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


# Klickt Dialoge weiter, wählt immer die erste Option und spielt Calls.
# tactic: Pre-Snap-Read nutzen. Sonst zufällige Calls.
AUTO = r"""
(opt)=>{window.__auto&&clearInterval(window.__auto);window.__log=window.__log||[];let last='';
const key=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
const $=id=>document.getElementById(id);
window.__auto=setInterval(()=>{for(let n=0;n<6;n++){
  if($('nameBox').classList.contains('on')){$('nameIn').value='Test';$('nameForm').requestSubmit();return}
  if($('menu').classList.contains('on')){
    const bs=[...document.querySelectorAll('#menu button:not(:disabled)')],by=r=>bs.find(b=>r.test(b.textContent)),t=$('tbText').textContent;
    const off=/^Angriff/.test(t),nickel=/Nickel/.test(t),shot=/Shotgun/.test(t);let want;
    if(off){const run=nickel||Math.random()<.45;want=by(/Power-Lauf|Kurzer Pass/)?(run?/Power-Lauf|Kurzer Pass/:/Sprint|Kurzer Pass/):(Math.random()<.3&&by(/Spezial/))?/Spezial/:run?/^Lauf/:/^Pass/}
    else want=by(/^Tackle/)?(shot?/^Lesen/:/^Tackle/):(Math.random()<.3&&by(/Spezial/))?/Spezial/:/^Deckung/;
    const b=opt.tactic&&by(want)||bs.filter(b=>!/Coach|Playbook|Zurück|Antreiben/.test(b.textContent))[Math.floor(Math.random()*bs.length)]||bs[0];b.click();return}
  if($('ch').classList.contains('on')||$('tb').classList.contains('on')){const t=$('tbText').textContent;if(t!==last){last=t;window.__log.push(($('tbName').hidden?'':$('tbName').textContent+': ')+t)}key('Enter');}
}},opt.ms||15)}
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
        self.page.evaluate("localStorage.setItem('mfhfb:ballmon:cam','0')")  # Spielzug-Kamera aus: schneller
        if save is not None:
            self.page.evaluate('([k,v])=>localStorage.setItem(k,v)', [KEY, json.dumps(save)])
        self.page.reload()
        self.page.wait_for_function('!!window.__bm')

    def js(self, code, arg=None):
        return self.page.evaluate(code, arg)

    def start(self):
        self.page.click('#titleGo')

    def auto(self, tactic=True):
        self.js(AUTO, dict(tactic=tactic))

    def wait(self, cond, ms=90000):
        self.page.wait_for_function(cond, timeout=ms)

    def idle(self, ms=1200, timeout=60000):
        """Warten, bis eine Weile weder Dialog noch Kampf läuft."""
        self.js('window.__q=performance.now()')
        self.wait('''(m=>{const o=i=>document.getElementById(i).classList.contains('on');
          if(o('tb')||o('ch')||o('menu')||__bm.mode!=='map')window.__q=performance.now();return performance.now()-window.__q>m})(%d)''' % ms, timeout)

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
