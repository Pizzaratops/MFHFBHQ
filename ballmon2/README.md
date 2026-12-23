# Ball-Mon 2.0

Privates Monster-Sammel-RPG im GBA-Look (Pokémon-Spielprinzip, alle Inhalte eigen). Monster spielen Football statt zu kämpfen. In 2.0 beginnt alles mit einem kleinen Spiel ohne Ergebnis, und jede Stadt fügt eine Regel hinzu.

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel (Single-File, das ist die Quelle), spielbar vom Prolog bis Palus (8 von 8 Siegeln). Kampfsystem im Block `KAMPF v30` (Namensraum `K30`), Spielplan bei `SAISON` |
| `dex.html` | Ball-Dex: alle Linien von den Startern bis Palus und die Legendären, mit Rücken- und Burnout-Formen |
| `soundtrack.html` | Jukebox: alle Tracks und Jingles live per Web Audio, gleiche Engine wie im Spiel |
| `tests/` | Automatische Tests (`run.py`), Balance-Simulation (`balance.py`), Skript für die Artifact-Fassung (`build_artifact.py`, mit `--vorschau NAME` als Vorschau mit Sprungliste) |

- Spielstand: `localStorage` unter `mfhfb:ballmon2:save2`, Backup unter `mfhfb:ballmon2:save2:bak`, dazu `mfhfb:ballmon2:muted`, `:cam` und `:tempo`.
- Der Stand der ersten Fassung (`mfhfb:ballmon:save2`) wird nur gelesen: Knopf „Alten Stand übernehmen“ im Titelbild oder „Stand aus der ersten Fassung holen“ unter „Spielstand“.
- Spielstand-Code (Knopf „Spielstand“): `BM1.<Base64url(JSON)>.<Prüfsumme>`. Funktioniert zwischen erster Fassung, 2.0, Artifact und Geräten.
- Tests: `python3 ballmon2/tests/run.py`, einzelne mit Namensteil, z. B. `run.py prolog code`. Vor jedem Release ausführen.
- Balance eines Trainers messen: `python3 ballmon2/tests/balance.py 1000 hilde`. Mit `stimmen` am Ende sucht das Skript das passende Können (`kl`).
- Sprite-Skripte liegen in `ballmon/kitbash/`, die neue Region dort in `palus.py`.
- Design-Docs (Story, Städte, Entwicklungen, Soundtrack) liegen im claude.ai-Projekt „Ball-Monster-Game“.

## Lizenzen
- Figuren-Sprites und Basis der Monster-Kitbashes: [Tuxemon-Projekt](https://github.com/Tuxemon/Tuxemon), CC BY-SA 4.0. Bearbeitete Versionen stehen ebenfalls unter CC BY-SA 4.0.
- Story, Städte, Musik, Code: eigene Werke.
