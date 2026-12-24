# Ball-Mon 2.0

Privates Monster-Sammel-RPG im GBA-Look (Pokémon-Spielprinzip, alle Inhalte eigen). Monster spielen Football statt zu kämpfen. In 2.0 beginnt alles mit einem kleinen Spiel ohne Ergebnis, und jede Stadt fügt eine Regel hinzu.

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel (Single-File, das ist die Quelle), spielbar vom Prolog bis zum Finale in Aurum (8 Siegel, 4 Playoff-Spiele, zwei Enden). Kampfsystem im Block `KAMPF v30` (Namensraum `K30`), Spielplan bei `SAISON` |
| `dex.html` | Ball-Dex: 150 Ballmons mit Übersicht, Typfilter, Rücken- und Burnout-Formen. Wird von `kitbash/dexbau.py` gebaut, nicht von Hand ändern |
| `soundtrack.html` | Jukebox: alle Tracks und Jingles live per Web Audio, gleiche Engine wie im Spiel |
| `tests/` | Automatische Tests (`run.py`), Balance-Simulation (`balance.py`), Skript für die Artifact-Fassung (`build_artifact.py`, mit `--vorschau NAME` als Vorschau mit Sprungliste) |

- Spielstand: `localStorage` unter `mfhfb:ballmon2:save2`, Backup unter `mfhfb:ballmon2:save2:bak`, dazu `mfhfb:ballmon2:muted`, `:cam` und `:tempo`.
- Der Stand der ersten Fassung (`mfhfb:ballmon:save2`) wird nur gelesen: Knopf „Alten Stand übernehmen“ im Titelbild oder „Stand aus der ersten Fassung holen“ unter „Spielstand“.
- Spielstand-Code (Knopf „Spielstand“): `BM1.<Base64url(JSON)>.<Prüfsumme>`. Funktioniert zwischen erster Fassung, 2.0, Artifact und Geräten.
- Tests: `python3 ballmon2/tests/run.py`, einzelne mit Namensteil, z. B. `run.py prolog code`. Vor jedem Release ausführen.
- Balance eines Trainers messen: `python3 ballmon2/tests/balance.py 1000 hilde`. Mit `stimmen` am Ende sucht das Skript das passende Können (`kl`).
- Ballmon-Skripte je Region liegen in `ballmon/kitbash/`, Palus dort in `palus.py`.
- Figuren und Feinschliff liegen in `ballmon2/kitbash/`:
  - `figuren.py` färbt alle Trainer aus den Tuxemon-Vorlagen um. Karte und Kampf zeigen dieselbe Person.
  - `schliff.py` macht den gemeinsamen Feinschliff (dunkle Kontur, höchstens 16 Farben, keine Störpixel; bei Menschen mit `mensch=True` schonender, sonst verschwinden Finger).
  - `wurf.py` zeichnet die Wurfbewegung der Spielfigur von hinten (fünf Bilder, 108 x 100). Im Spiel läuft sie in `werfen`.
  - `neue.py` baut die Bilder der Ballmons 95 bis 150 (v33) und hängt sie roh an `atlas_roh.png`.
  - `ovation.py` zeichnet Nummer 151 und die elf Bilder, in denen Ovi schlüpft, ohne Vorlage. Ohne Angabe hängt es Ovation als Zeile 151 an `atlas_roh.png`, mit einem Dateinamen gibt es nur eine Vorschau aus.
  - `einsetzen.py` baut alles samt `atlas_roh.png` in `index.html` ein. Neue Ballmons kommen roh in `atlas_roh.png`.
  - `dexbau.py` baut `dex.html`: Texte aus `dex.json`, Bilder und Werte direkt aus dem Spiel.
- Neue Ballmons im Spiel immer hinten an `STARTERS` und `AK` hängen, Spielstände speichern die Position.
- Legendäre: Orte, Bedingungen und Szenen stehen in `LEG`, die Spaßregeln in `freude` (Regelblock), der Ablauf in `K30.legende`. Welche schon dabei sind, steht im Spielstand unter `lg`.
- Aurum (v35): Ablauf und Zustand in `F.au` (Spielstand `au`), Gegner in `PLAYOFF`, die Ultima in `K30.ultima`. Führt man in den letzten 38 Sekunden mit Ball, kommt die Wahl Abknien oder Playbook weglegen, sonst nach dem Abpfiff. Tests stellen das Ende mit `window.__ende='knie'|'frei'` ein.
- Ovi ist ein Ei (Nummer 151, Ovation). Die Szene liegt in `K30.schluepfen` und wird im Finale aufgerufen (oder wenn man im Gewölbe seine Zeile streicht). Die Dex-Seite zeigt Ovation, sobald im Spielstand `au.ov` steht. Hinweise darauf stehen in fast jeder Stadt, suche nach `frierSzene`, `F.naht`, `_horch` und `oviRiss`.
- Bildregel: Alles wird auf 240 x 160 gezeichnet und in ganzen Stufen vergrößert (`schirmMass`, `zeigen`). Figuren stehen in Originalgröße. Nie mit krummen Faktoren skalieren, dafür gibt es `passend` (kleiner, geduckt) und `verdreht` (gedreht).
- Design-Docs (Story, Städte, Entwicklungen, Soundtrack) liegen im claude.ai-Projekt „Ball-Monster-Game“.

## Lizenzen
- Figuren-Sprites und Basis der Monster-Kitbashes: [Tuxemon-Projekt](https://github.com/Tuxemon/Tuxemon), CC BY-SA 4.0. Bearbeitete Versionen stehen ebenfalls unter CC BY-SA 4.0.
- Story, Städte, Musik, Code: eigene Werke.
