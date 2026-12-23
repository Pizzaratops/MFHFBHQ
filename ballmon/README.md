# Ball-Mon

Privates Monster-Sammel-RPG im GBA-Look (Pokémon-Spielprinzip, alle Inhalte eigen). Monster spielen Football statt zu kämpfen.

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel (Single-File), spielbar vom Prolog bis Palus (8 von 8 Siegeln). Kampfsystem im Block `KAMPF v30` (Namensraum `K30`), Spielplan bei `SAISON` |
| `soundtrack.html` | Jukebox: alle Tracks und Jingles live per Web Audio, gleiche Engine wie im Spiel |
| `dex.html` | Ball-Dex-Neustart: alle Linien von den Startern bis Palus und die Legendären, mit Rücken- und Burnout-Formen |
| `starter.html` | Die drei Starter-Linien: Glimmzisch (Feuer, QB), Haftling (Wald, WR), Krokolino (Wasser, LB) |
| `tests/` | Automatische Tests (`run.py`), Balance-Simulation (`balance.py`), Skript für die Artifact-Fassung (`build_artifact.py`, mit `--vorschau NAME` als eigene Vorschau mit Sprungliste) |
| `sprites.html` | Vergleich alte Sprites ↔ Tuxemon-Kitbash mit Football-Gear (Grundstufen) |

- Spielstand: `localStorage` unter `mfhfb:ballmon:save2`, Backup unter `mfhfb:ballmon:save2:bak`, Musik an/aus unter `mfhfb:ballmon:muted`.
- Spielstand-Code (Knopf „Spielstand“): `BM1.<Base64url(JSON)>.<Prüfsumme>`. Funktioniert zwischen GitHub-Fassung, Artifact und Geräten.
- Tests: `python3 ballmon/tests/run.py`, einzelne mit Namensteil, z. B. `run.py prolog code`. Vor jedem Release ausführen.
- Balance eines Trainers messen: `python3 ballmon/tests/balance.py 1000 hilde`. Mit `stimmen` am Ende sucht das Skript das passende Können (`kl`).
- Design-Docs (Story, Städte, Entwicklungen, Soundtrack) liegen im claude.ai-Projekt „Ball-Monster-Game“.

## Lizenzen
- Figuren-Sprites und Basis der Monster-Kitbashes: [Tuxemon-Projekt](https://github.com/Tuxemon/Tuxemon), CC BY-SA 4.0. Bearbeitete Versionen stehen ebenfalls unter CC BY-SA 4.0.
- Story, Städte, Musik, Code: eigene Werke.
