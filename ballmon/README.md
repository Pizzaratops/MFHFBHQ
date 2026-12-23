# Ball-Mon (erste Fassung, v29.1)

Weiterentwickelt wird [Ball-Mon 2.0](../ballmon2/). Die Sprite-Skripte in `kitbash/` gelten für beide Fassungen.

Privates Monster-Sammel-RPG im GBA-Look (Pokémon-Spielprinzip, alle Inhalte eigen). Monster spielen Football statt zu kämpfen.

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel (Single-File), spielbar vom Prolog bis Oleum (7 von 8 Siegeln) |
| `soundtrack.html` | Jukebox: alle Tracks und Jingles live per Web Audio, gleiche Engine wie im Spiel |
| `dex.html` | Ball-Dex-Neustart: alle Linien (Starter, Route 1, Legendäre) mit Rücken- und Burnout-Formen |
| `starter.html` | Die drei Starter-Linien: Glimmzisch (Feuer, QB), Haftling (Wald, WR), Krokolino (Wasser, LB) |
| `tests/` | Automatische Tests und Skript für die Artifact-Fassung |
| `sprites.html` | Vergleich alte Sprites ↔ Tuxemon-Kitbash mit Football-Gear (Grundstufen) |

- Spielstand: `localStorage` unter `mfhfb:ballmon:save2`, Backup unter `mfhfb:ballmon:save2:bak`, Musik an/aus unter `mfhfb:ballmon:muted`.
- Spielstand-Code (Knopf „Spielstand“): `BM1.<Base64url(JSON)>.<Prüfsumme>`. Funktioniert zwischen GitHub-Fassung, Artifact und Geräten.
- Tests: `python3 ballmon/tests/run.py`, einzelne mit Namensteil, z. B. `run.py prolog code`. Vor jedem Release ausführen.
- Design-Docs (Story, Städte, Entwicklungen, Soundtrack) liegen im claude.ai-Projekt „Ball-Monster-Game“.

## Lizenzen
- Figuren-Sprites und Basis der Monster-Kitbashes: [Tuxemon-Projekt](https://github.com/Tuxemon/Tuxemon), CC BY-SA 4.0. Bearbeitete Versionen stehen ebenfalls unter CC BY-SA 4.0.
- Story, Städte, Musik, Code: eigene Werke.
