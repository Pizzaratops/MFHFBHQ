#!/usr/bin/env python3
"""Baut aus ballmon/index.html die Fassung für das claude.ai-Artifact (eigene Speicher-Schlüssel, ohne Links ins Repo).
Aufruf: python3 ballmon/tests/build_artifact.py ZIEL.html"""
import pathlib, re, sys
s = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').read_text(encoding='utf8')
s, n = re.subn(r'<p style="[^"]*"><a href="dex\.html".*?</p>\n', '', s)
assert n == 1
for a, b in (('mfhfb:ballmon:save2', 'ballmon-save-v2'), ('mfhfb:ballmon:cam', 'bm-cam'), ('mfhfb:ballmon:muted', 'bm-muted')):
    assert a in s; s = s.replace(a, b)
assert 'mfhfb:ballmon' not in s
pathlib.Path(sys.argv[1]).write_text(s, encoding='utf8')
