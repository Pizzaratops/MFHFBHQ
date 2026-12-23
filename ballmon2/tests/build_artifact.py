#!/usr/bin/env python3
"""Baut aus ballmon2/index.html die Fassung für das claude.ai-Artifact (eigene Speicher-Schlüssel, ohne Links ins Repo).
Aufruf: python3 ballmon2/tests/build_artifact.py ZIEL.html [--vorschau NAME]
--vorschau: eigener Titel, eigener Spielstand und Sprungliste im Titelbild (vorschau.js), damit eine neue Fassung neben der alten laufen kann."""
import pathlib, re, sys
s = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').read_text(encoding='utf8')
s, n = re.subn(r'<p style="[^"]*"><a href="dex\.html".*?</p>\n', '', s)
assert n == 1
vor = sys.argv[sys.argv.index('--vorschau') + 1] if '--vorschau' in sys.argv else None
kurz = re.sub(r'[^a-z0-9]+', '', vor.lower()) + '-' if vor else ''
for a, b in (('mfhfb:ballmon2:save2', 'ballmon-save-v2'), ('mfhfb:ballmon2:cam', 'bm-cam'), ('mfhfb:ballmon2:muted', 'bm-muted'), ('mfhfb:ballmon2:tempo', 'bm-tempo')):
    assert a in s; s = s.replace(a, kurz + b)
s = s.replace("'mfhfb:ballmon:save2'", "'-'")  # Die erste Fassung liegt nur auf der HQ-Seite
assert 'mfhfb:ballmon' not in s
if vor:
    for a, b in (('<title>Ball-Mon 2.0</title>', f'<title>Ball-Mon {vor} (Vorschau)</title>'), ('<span>Praetempus bis Palus</span>', f'<span>Vorschau {vor} · eigener Spielstand</span>')):
        assert s.count(a) == 1, a; s = s.replace(a, b)
    js = (pathlib.Path(__file__).resolve().parent / 'vorschau.js').read_text(encoding='utf8')
    i = s.rindex('</script>') + 9; s = s[:i] + '\n<script>\n' + js + '</script>' + s[i:]
pathlib.Path(sys.argv[1]).write_text(s, encoding='utf8')
