"""Ein Spieler aus dem Automaten: neues Spiel, zu Fuß durch alle Orte bis zum Finale, ohne Spielstände zu bauen.
Zeigt, wo es hängt und mit welchem Level man wo ankommt. Dauert etwa eine Viertelstunde und gehört deshalb nicht zu run.py.
  python3 durchlauf.py            nur Hauptgeschichte
  python3 durchlauf.py alles      auch Routen-Trainer am Weg und die Nebenquests, die sich ansprechen lassen
  python3 durchlauf.py ab=S5      vom gemerkten Stand weiter (liegt nach jedem Siegel in /tmp/durchlauf)"""
import json, pathlib, random, sys, time
from helpers import *
from run import LAUF, KENNT

ALLES, AB = 'alles' in sys.argv, next((a[3:] for a in sys.argv if a.startswith('ab=')), '')
ORDNER = pathlib.Path('/tmp/durchlauf'); ORDNER.mkdir(exist_ok=True)
REHA = dict(town=(5, 8), messis=(4, 8), altus=(4, 8), portus=(4, 6), fornax=(4, 6), glacies=(4, 6), neonis=(4, 6), oleum=(4, 6), palus=(5, 6), aurum=(21, 11))
# Karte: Ziel -> Randfelder, über die man hinkommt
WEGE = dict(hall=dict(town=[(5, 8), (6, 8)]), town=dict(route=[(11, 19), (12, 19)]), route=dict(town=[(11, 0), (12, 0)], messis=[(11, 35), (12, 35)]), messis=dict(route=[(11, 0), (12, 0)], route2=[(11, 19), (12, 19)], route3=[(23, 8), (23, 9)]),
            route2=dict(messis=[(11, 0), (12, 0)], altus=[(11, 27), (12, 27)]), altus=dict(route2=[(11, 0), (12, 0)], route5=[(23, 8), (23, 9)]), route3=dict(messis=[(0, 7), (0, 8)], portus=[(29, 7), (29, 8)]),
            portus=dict(route3=[(0, 7), (0, 8)], route4=[(14, 0), (15, 0)]), route4=dict(portus=[(8, 29), (9, 29)], fornax=[(8, 0), (9, 0)], siccum=[(0, 15)]), siccum=dict(route4=[(21, 7), (21, 8)], route7=[(10, 15), (11, 15)]),
            fornax=dict(route4=[(8, 19), (9, 19)], route6=[(23, 8), (23, 9)]), route5=dict(altus=[(0, 6), (0, 7)], glacies=[(29, 6), (29, 7)]), glacies=dict(route5=[(0, 8), (0, 9)]), route6=dict(fornax=[(0, 5), (0, 6)], neonis=[(29, 5), (29, 6)]),
            neonis=dict(route6=[(0, 9), (0, 10)]), route7=dict(siccum=[(7, 0), (8, 0)], oleum=[(9, 29), (10, 29)]), oleum=dict(route7=[(11, 0), (12, 0)], route8=[(23, 8), (23, 9)]), route8=dict(oleum=[(0, 6), (0, 7)], palus=[(29, 6), (29, 7)]),
            palus=dict(route8=[(0, 8), (0, 9)], lichtung=[(11, 0), (12, 0)]), lichtung=dict(palus=[(8, 12), (9, 12)]))
ANS = """id=>{const b=__bm,M=b.MAPS[b.cur],e=M.ents.find(e=>e.id===id);if(!e||!e.visible)return null;const o=[];for(const[dx,dy,d]of[[0,1,'ArrowUp'],[-1,0,'ArrowRight'],[1,0,'ArrowLeft'],[0,-1,'ArrowDown']]){const x=e.x+dx,y=e.y+dy,t=(M.g[y]||[])[x];
  if(t&&!M.solid.includes(t)&&!M.ents.some(q=>q.visible&&q.x===x&&q.y===y))o.push([x,y,d])}return o}"""


class Haengt(Exception): pass


class Lauf:
    def __init__(self, pw, url, save=None):
        self.g = Game(pw, url, save); self.t0 = time.time(); self.verlauf = []; self.wo = ''
        self.g.start(); self.auto()

    def auto(self):
        self.g.auto(tempo=.001, ms=8)
        self.g.js("()=>{window.__leg=" + KENNT + ";window.__wild=(G,p)=>G.leg?window.__leg(G,p):G.zug>1&&__bm.P.party.length<(window.__voll||6)&&__bm.F.kap>2?{kapsel:true}:null}")

    def js(self, c, a=None): return self.g.js(c, a)
    def ort(self): return self.js('__bm.cur')
    def stand(self): return self.js("()=>{const b=__bm,F=b.F;return{ort:b.cur,x:b.P.x,y:b.P.y,siegel:F.siegel||0,lv:b.P.party.map(m=>m.lvl),kap:F.kap,rec:F.rec}}")
    def ruhe(self, ms=350): self.g.idle(ms, 240000)

    def melde(self, was):
        s = self.stand(); print(f"{time.time() - self.t0:5.0f}s  {was:34} {s['ort']:9} Siegel {s['siegel']}  Lv {s['lv']}  Kapseln {s['kap']}  Bilanz {s['rec']}", flush=True)
        if self.g.errors: print('   FEHLER', self.g.errors[:3], flush=True); self.g.errors.clear()

    def geh(self, x, y):
        """Zu einem Feld laufen. Kämpfe und Szenen unterwegs spielt der Automat, danach geht es weiter."""
        k0 = self.ort()
        for n in range(60):
            r = self.js(LAUF, [x, y]); self.ruhe()
            if self.ort() != k0 or self.js('[__bm.P.x,__bm.P.y]') == [x, y]: return
            if r == 'kein Weg': self.g.page.wait_for_timeout(300)
            if r == 'kein Weg' and n > 5: break
        raise Haengt(f'{k0}: komme nicht nach {x},{y}, stehe auf {self.js("[__bm.P.x,__bm.P.y]")}')

    def nach(self, ziel):
        """Kürzester Weg über die Karten, jeder Übergang zu Fuß"""
        for _ in range(40):
            k = self.ort()
            if k == ziel: return
            if k == 'gewoelbe': self.geh(8, 10); continue
            vor = {k: None}; q = [k]
            while q:
                a = q.pop(0)
                for b in WEGE.get(a, {}):
                    if b not in vor: vor[b] = a; q.append(b)
            if ziel not in vor: raise Haengt(f'kein Kartenweg {k} -> {ziel}')
            b = ziel
            while vor[b] != k: b = vor[b]
            for f in WEGE[k][b]:
                try: self.geh(*f)
                except Haengt: continue
                self.ruhe(500)
                if self.ort() != k: break
            else: raise Haengt(f'{k} -> {b} geht nicht: ' + self.g.log()[-300:])
        raise Haengt('laufe im Kreis nach ' + ziel)

    def rede(self, wer, muss=True):
        for _ in range(8):
            F = self.js(ANS, wer)
            if not F:
                if muss: raise Haengt(f'{self.ort()}: {wer} ist nicht zu erreichen ({F})')
                return False
            for x, y, d in F:
                try: self.geh(x, y)
                except Haengt: continue
                if (n := self.js(ANS, wer)) and [x, y, d] in n:
                    self.g.page.keyboard.press(d, delay=25); self.g.page.wait_for_timeout(120)
                    if self.js('[__bm.P.x,__bm.P.y]') != [x, y]: continue
                    self.g.page.keyboard.press('Enter'); self.ruhe(700); return True
        if muss: raise Haengt(f'{self.ort()}: komme nicht an {wer} heran')
        return False

    def heilen(self):
        k = self.ort()
        if k not in REHA: return
        self.geh(*REHA[k]); self.js("()=>{window.__wahl=['Heilen','Ausruhen','Nichts','Tschüss','Fertig']}"); self.g.page.keyboard.press('ArrowUp', delay=25); self.g.page.wait_for_timeout(120); self.g.page.keyboard.press('Enter'); self.ruhe(600)

    def trainieren(self, route, n):
        """Im hohen Gras hin und her laufen, bis n wilde Spiele gespielt sind"""
        heim = self.ort(); self.nach(route); lv = self.js('Math.max(...__bm.P.party.map(m=>m.lvl))')
        F = self.js("()=>{const b=__bm,M=b.MAPS[b.cur],o=[];M.g.forEach((r,y)=>[...r].forEach((t,x)=>{if('gGY'.includes(t))o.push([x,y])}));return o}")
        z = "(window.__log||[]).filter(t=>/will spielen|Wildes|wildes|hüpft aus dem/.test(t)).length"; a = self.js(z)
        for _ in range(n * 6):
            self.geh(*random.choice(F))
            if self.js(z) - a >= n: break
        self.nach(heim); self.heilen(); print(f"         {n} wilde Spiele auf {route}, Lv {lv} -> {self.js('Math.max(...__bm.P.party.map(m=>m.lvl))')}", flush=True)

    def genug(self, n, route):
        """Ab Portus spielt man zu zweit, ab Fornax zu dritt. Leere Kapseltasche: Das Reha-Center füllt nach"""
        for _ in range(8):
            if self.js('__bm.P.party.length') >= n: return
            self.heilen(); self.trainieren(route, 3)
        raise Haengt(f'kein Team mit {n} Ballmons, Kapseln {self.stand()["kap"]}')

    def champion(self, wer, fertig, route, wahl=()):
        """Bis zum Sieg. Nach jeder Niederlage wird trainiert, wie ein Mensch es auch täte."""
        lv = self.js('__bm.P.party.map(m=>m.lvl)')
        for n in range(12):
            self.heilen(); self.js('w=>window.__wahl=w', list(wahl)); self.rede(wer)
            if self.js(fertig): break
            self.trainieren(route, 4)
        else: raise Haengt(f'{wer} nach 12 Versuchen nicht besiegt')
        self.verlauf.append((wer, lv, n)); self.melde(f'{wer} geschafft, {n} Niederlagen'); s = f"S{self.stand()['siegel']}"; (ORDNER / f'{s}.json').write_text(json.dumps(self.g.saved()))

    def trainer(self, *namen):
        for t in namen:
            if self.js("t=>!!(__bm.F.tr||{})[t]", t): continue
            for n in range(6):
                self.js("()=>{window.__wahl=[]}"); self.rede(t)
                if self.js("t=>!!(__bm.F.tr||{})[t]", t): break
            else: raise Haengt(t + ' nicht besiegt')
            self.melde(f'Trainer {t}, {n} Niederlagen')


def prolog(L):
    g = L.g; g.wait('__bm.P.x===11&&__bm.cur==="town"&&(window.__log||[]).some(t=>/^Tipp: Laufen/.test(t))'); g.page.wait_for_timeout(300)
    D = L.js("()=>{const M=__bm.MAPS.town;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(M.g[y][x]==='D')return[x,y]}"); L.geh(*D); g.wait('__bm.cur==="hall"'); L.ruhe(600)
    for _ in range(40):
        if L.js('__bm.F.starter!=null'): break
        g.page.keyboard.press('ArrowUp', delay=120); g.page.keyboard.press('Enter'); g.page.wait_for_timeout(150)
    g.wait('__bm.F.prologue===true', 120000); L.ruhe(800); L.melde('Prolog')


def spiel(L):
    s = lambda: L.stand()['siegel']; tr = lambda k: L.js('k=>!!(__bm.F.tr||{})[k]', k)
    if s() < 1:
        L.nach('route'); namen = [t for t in ('mia', 'udo') if L.js(ANS, t)]; L.trainer(*namen)
        while L.js('__bm.P.party.length') < 2: L.trainieren('route', 2)
        L.nach('messis'); L.melde('In Messis'); L.champion('hilde', '__bm.F.siegel>=1', 'route')
    if s() < 2: L.nach('altus'); L.melde('In Altus'); L.champion('sora', '__bm.F.siegel>=2', 'route2')
    if s() < 3: L.nach('portus'); L.melde('In Portus'); L.genug(2, 'route3'); L.champion('marlo', '__bm.F.siegel>=3', 'route3')
    if s() < 4: L.genug(3, 'route3'); L.nach('route4'); L.trainer('ole'); L.nach('fornax'); L.melde('In Fornax'); L.champion('bruno', '__bm.F.siegel>=4', 'route4')
    if not L.js('__bm.F.siccum'):
        L.nach('portus'); L.rede('marlo'); L.nach('siccum'); L.geh(18, 8) if not L.js('__bm.F.siccum') else 0; L.ruhe(900); L.melde('Siccum'); L.rede('skj', False)
    if s() < 5: L.nach('glacies'); L.ruhe(900); L.melde('In Glacies'); L.champion('mags', '__bm.F.siegel>=5', 'route5')
    if s() < 6: L.nach('neonis'); L.geh(3, 9) if not L.js('__bm.F.neon') else 0; L.ruhe(900); L.melde('In Neonis, Trade Deadline'); L.genug(3, 'route6'); L.trainer('rocco'); L.champion('vince', '__bm.F.siegel>=6', 'route6', ['Ja'])
    if not L.js('__bm.F.heist'):
        L.nach('neonis')
        for n in range(12):
            L.heilen() if L.ort() == 'neonis' else 0
            if L.js('__bm.F.heist'): break
            if L.ort() == 'neonis': L.js("()=>{window.__wahl=[]}"); L.rede('nkade')
            if L.ort() != 'katak': continue
            try:
                if not L.js('__bm.F.ledger'): L.geh(17, 6); L.g.page.keyboard.press('ArrowRight', delay=25); L.g.page.wait_for_timeout(150); L.g.page.keyboard.press('Enter'); L.ruhe(900)
                if L.ort() == 'katak' and not L.js('__bm.F.heistFree'): L.geh(21, 7); L.g.page.keyboard.press('ArrowRight', delay=25); L.g.page.wait_for_timeout(150); L.g.page.keyboard.press('Enter'); L.ruhe(900)
                if L.ort() == 'katak' and not L.js('__bm.F.heist'): L.rede('kthorne', False)
            except Haengt as e: print('   im Keller:', e, flush=True)
            if not L.js('__bm.F.heist') and L.ort() == 'neonis' and n: L.trainieren('route6', 4)
        else: raise Haengt('Heist nicht geschafft')
        L.melde('Heist'); (ORDNER / 'S6h.json').write_text(json.dumps(L.g.saved()))
    if s() < 7: L.nach('route7'); L.trainer('hank', 'karim'); L.nach('oleum'); L.ruhe(900); L.melde('In Oleum'); L.champion('zahra', '__bm.F.siegel>=7', 'route7', ['Showtime'])
    if s() < 8: L.nach('route8'); L.trainer('beau', 'odette'); L.nach('palus'); L.ruhe(900); L.melde('In Palus'); L.champion('doc', '__bm.F.siegel>=8', 'route8')
    if not L.js('__bm.F.saisonEnde'):
        for ort, wer in (('lichtung', 'lkade'), ('oleum', 'zahra'), ('neonis', 'vince'), ('fornax', 'bruno'), ('altus', 'sora')):
            if L.js('__bm.F.saisonEnde') or L.js('(__bm.F.frei||[]).length') >= 3: break
            L.nach(ort); L.heilen(); L.js("()=>{window.__wahl=[]}"); L.rede(wer); L.melde('Freies Spiel ' + wer)
        fehlt = L.js("['hilde','sora','marlo','ole','bruno','mags','vince','hank','karim','zahra','beau','odette'].filter(k=>!(__bm.F.sn||{})[k])")
        if not L.js('__bm.F.saisonEnde'): raise Haengt(f'Saison endet nicht, frei {L.js("__bm.F.frei")}, fehlt {fehlt}')
        L.melde('Saison zu Ende'); (ORDNER / 'S8e.json').write_text(json.dumps(L.g.saved()))
    if L.ort() != 'aurum' and not L.js('(__bm.F.au||{}).da'): L.nach('town'); L.heilen(); L.geh(11, 4); L.g.page.keyboard.press('ArrowUp', delay=25); L.g.page.wait_for_timeout(120); L.g.page.keyboard.press('Enter'); L.g.wait('__bm.cur==="aurum"', 60000); L.ruhe(1200); L.melde('In Aurum')
    L.js("()=>{window.__ende='frei'}")
    for n in range(40):
        if L.js('__bm.F.au.ende||""'): break
        if L.ort() != 'aurum': L.nach('aurum') if L.ort() == 'gewoelbe' else L.g.page.wait_for_timeout(500); continue
        if L.js('__bm.F.au.ines===1'): L.rede('aines'); continue
        r = L.js('__bm.F.au.r||0'); L.heilen(); L.js("()=>{window.__wahl=[]}"); L.rede('aoff'); L.melde(f'Playoffs Runde {r} -> {L.js("__bm.F.au.r||0")}')
    else: raise Haengt('Finale nicht geschafft')
    L.ruhe(2000); L.melde('Ende: ' + L.js('__bm.F.au.ende')); (ORDNER / 'Ende.json').write_text(json.dumps(L.g.saved()))


if __name__ == '__main__':
    random.seed(7); srv, url = serve(); ok = 1
    with sync_playwright() as pw:
        L = Lauf(pw, url, json.loads((ORDNER / f'{AB}.json').read_text()) if AB else None)
        try:
            if not AB: prolog(L)
            else: L.g.wait('__bm.mode==="map"'); L.ruhe(800); L.melde('Weiter ab ' + AB)
            spiel(L)
        except Exception as e:
            ok = 0; print('HÄNGT:', type(e).__name__, str(e)[:900], flush=True); L.melde('Stand'); print(L.g.log()[-1500:]); L.g.page.screenshot(path=str(ORDNER / 'haengt.png'))
        print('Champion: Level beim ersten Versuch, Niederlagen'); [print('  ', *v) for v in L.verlauf]
    srv.shutdown(); sys.exit(0 if ok else 1)
