#!/usr/bin/env python3
"""Balance aller Trainer messen: python3 ballmon2/tests/balance.py [Anzahl] [Trainerteil] [stimmen]
Holt Regeln und Daten aus index.html und lässt simulation.js spielen (Node nötig). Spielweisen:
zufall = irgendwas drücken, mensch = Haltung lesen und mal mutig sein, sicher = immer die sichere Antwort, tafel = der Empfehlung folgen."""
import json, re, subprocess, sys, tempfile, pathlib
from helpers import *

def daten():
    srv, url = serve()
    with sync_playwright() as pw:
        b = pw.chromium.launch(); p = b.new_page(); p.route('**/fonts.g*/**', lambda r: r.abort()); p.goto(url); p.wait_for_function('!!window.__bm')
        d = p.evaluate("()=>{const b=__bm;return{S:b.STARTERS.map(s=>({name:s.name,type:s.type,st:s.st,pos:s.pos,offKind:s.offKind,offSp:s.offSp,defSp:s.defSp})),EVO:b.EVO,T:Object.fromEntries(Object.entries(b.TRAINERS).concat(Object.entries(b.CHAMPS)).map(([k,t])=>[k,{team:t.team,fmt:t.fmt||1,gim:t.gim,ai:t.ai,champ:!!t.champ,kl:t.kl,st:t.st}]))}}"); b.close()
    srv.shutdown(); q = (ROOT / 'index.html').read_text(encoding='utf8'); d['regeln'] = re.search(r'/\*REGELN\*/(.*?)/\*ENDE REGELN\*/', q, re.S).group(1); return d

def messen(n=600, wen='-', mehr=()):
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf8') as f: json.dump(daten(), f)
    o = subprocess.run(['node', str(pathlib.Path(__file__).with_name('simulation.js')), f.name, str(n), wen, *mehr], capture_output=True, text=True); pathlib.Path(f.name).unlink()
    if o.returncode: raise RuntimeError(o.stderr[-800:])
    return o.stdout

if __name__ == '__main__':
    a = sys.argv[1:]; t = messen(int(a[0]) if a else 1000, a[1] if len(a) > 1 else '-', a[2:]); print('\n'.join(z for z in t.split('\n') if not z.startswith('JSON')))
