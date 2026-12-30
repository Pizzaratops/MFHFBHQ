#!/usr/bin/env python3
"""Baut aus ballmon2/index.html die Fassung für das claude.ai-Artifact (eigene Speicher-Schlüssel, ohne Links ins Repo).
Aufruf: python3 ballmon2/tests/build_artifact.py ZIEL.html [--vorschau NAME]
--vorschau: eigener Titel, eigener Spielstand und das Dev-Menü (dev.js) fest eingebaut, damit eine neue Fassung neben der alten laufen kann."""
import pathlib, re, sys
s = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').read_text(encoding='utf8')
s, n = re.subn(r'<p style="[^"]*"><a href="dex\.html".*?</p>\n', '', s)
assert n == 1
vor = sys.argv[sys.argv.index('--vorschau') + 1] if '--vorschau' in sys.argv else None
kurz = re.sub(r'[^a-z0-9]+', '', vor.lower()) + '-' if vor else ''
a = "const DEV=/[?&]dev\\b/.test(location.search)"; assert s.count(a) == 1; s = s.replace(a, 'const DEV=' + ('true' if vor else 'false'))
a = "{const s=document.createElement('script');s.src='dev.js?v="; i = s.index(a); j = s.index('}', i) + 1; s = s[:i] + '{}' + s[j:]
s = s.replace('mfhfb:ballmon2:dev', kurz + 'bm-dev')
for a, b in (('mfhfb:ballmon2:save2', 'ballmon-save-v2'), ('mfhfb:ballmon2:cam', 'bm-cam'), ('mfhfb:ballmon2:muted', 'bm-muted'), ('mfhfb:ballmon2:tempo', 'bm-tempo')):
    assert a in s; s = s.replace(a, kurz + b)
s = s.replace("'mfhfb:ballmon:save2'", "'-'")  # Die erste Fassung liegt nur auf der HQ-Seite
assert 'mfhfb:ballmon' not in s
if vor:
    for a, b in (('<title>Ball-Mon 2.0</title>', f'<title>Ball-Mon {vor} (Vorschau)</title>'), ('<span>Praetempus bis Aurum</span>', f'<span>Vorschau {vor} · eigener Spielstand</span>')):
        assert s.count(a) == 1, a; s = s.replace(a, b)
    js = (pathlib.Path(__file__).resolve().parent / '../dev.js').read_text(encoding='utf8').replace('mfhfb:ballmon2:save2', kurz + 'ballmon-save-v2').replace('mfhfb:ballmon2:', kurz + 'bm-')
    i = s.rindex('</script>') + 9; s = s[:i] + '\n<script>\n' + js + '</script>' + s[i:]
pathlib.Path(sys.argv[1]).write_text(s, encoding='utf8')
