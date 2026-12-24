"""Namensschlüssel für NBA-Spieler in Python: key('Luka Dončić') == key('Luka Doncic').

Regel wie core/names.js, die Kurzformen (FIRST) und die Alias-Liste (sports/nba/data/aliases.js) werden von dort gelesen.
Prüfung, dass Python und JavaScript dasselbe liefern: node core/names-test.js
"""
import os
import re
import unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..')
SPECIAL = {'ı': 'i', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'ø': 'o', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'þ': 'th'}


def _read(*parts):
    with open(os.path.join(ROOT, *parts), encoding='utf-8') as f:
        return re.sub(r'^\s*//.*$', '', f.read(), flags=re.M)


def _block(text, name):
    m = re.search(r'const ' + name + r'\s*=\s*\{(.*?)\n\s*\};', text, re.S)
    return re.findall(r"""['"]?([^'"\s,:{][^'":]*?)['"]?\s*:\s*['"]([^'"]+)['"]""", m.group(1)) if m else []


def fold(s):
    s = unicodedata.normalize('NFD', str(s if s is not None else '').lower())
    s = ''.join(c for c in s if not '\u0300' <= c <= '\u036f')
    s = ''.join(SPECIAL.get(c, c) for c in s)
    s = re.sub(r"[.,'’‘ʼ`´]", '', s)
    return re.sub(r'\s+', ' ', re.sub(r'[-‐‑–]', ' ', s)).strip()


def base(s):
    return re.sub(r' v$', '', re.sub(r' (jr|sr|ii|iii|iv)(?= |$)', '', fold(s)))


FIRST = dict(_block(_read('core', 'names.js'), 'FIRST'))


def plain(s):
    b = base(s)
    first, _, rest = b.partition(' ')
    return f'{FIRST[first]} {rest}' if rest and first in FIRST else b


_text = _read('sports', 'nba', 'data', 'aliases.js')
ALIASES = {plain(a): plain(b) for n in ('NAME_AUTO_ALIASES', 'NAME_FIRST_ALIASES') for a, b in _block(_text, n) if plain(a) != plain(b)}


def key(raw):
    k = plain(raw)
    for _ in range(3):  # wie in core/names.js: ein Alias darf auf einen Alias zeigen
        k = ALIASES.get(k, k)
    return k


if __name__ == '__main__':  # eine Zeile je Name von der Standardeingabe, für core/names-test.js
    import sys
    for line in sys.stdin.read().split('\n'):
        print(key(line))
