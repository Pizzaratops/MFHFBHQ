#!/usr/bin/env python3
"""Baut aus ballmon/index.html die Fassung für das claude.ai-Artifact (eigene Speicher-Schlüssel, ohne Links ins Repo).
Aufruf: python3 ballmon/tests/build_artifact.py ZIEL.html [--vorschau NAME]
--vorschau: eigener Titel, eigener Spielstand und Sprungliste im Titelbild (vorschau.js), damit eine neue Fassung neben der alten laufen kann."""
import pathlib, re, sys
s = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').read_text(encoding='utf8')
s, n = re.subn(r'<p style="[^"]*"><a href="dex\.html".*?</p>\n', '', s)
assert n == 1
vor = sys.argv[sys.argv.index('--vorschau') + 1] if '--vorschau' in sys.argv else None
kurz = re.sub(r'[^a-z0-9]+', '', vor.lower()) + '-' if vor else ''
for a, b in (('mfhfb:ballmon:save2', 'ballmon-save-v2'), ('mfhfb:ballmon:cam', 'bm-cam'), ('mfhfb:ballmon:muted', 'bm-muted'), ('mfhfb:ballmon:tempo', 'bm-tempo')):
    assert a in s; s = s.replace(a, kurz + b)
assert 'mfhfb:ballmon' not in s
if vor:
    for a, b in (('<title>Ball-Mon</title>', f'<title>Ball-Mon {vor} (Vorschau)</title>'), ('<span>Ball-Mon (Arbeitstitel) · Prototyp</span>', f'<span>Vorschau {vor} · eigener Spielstand</span>')):
        assert s.count(a) == 1, a; s = s.replace(a, b)
    js = (pathlib.Path(__file__).resolve().parent / 'vorschau.js').read_text(encoding='utf8')
    i = s.rindex('</script>') + 9; s = s[:i] + '\n<script>\n' + js + '</script>' + s[i:]
pathlib.Path(sys.argv[1]).write_text(s, encoding='utf8')
