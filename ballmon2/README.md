# Ball-Mon 2.0

Privates Monster-Sammel-RPG im GBA-Look (Pokémon-Spielprinzip, alle Inhalte eigen). Monster spielen Football statt zu kämpfen. In 2.0 beginnt alles mit einem kleinen Spiel ohne Ergebnis, und jede Stadt fügt eine Regel hinzu.

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel (Single-File, das ist die Quelle), spielbar vom Prolog bis zum Finale in Aurum (8 Siegel, 4 Playoff-Spiele, zwei Enden). Kampfsystem im Block `KAMPF v30` (Namensraum `K30`), Spielplan bei `SAISON` |
| `dex.html` | Ball-Dex: 150 Ballmons mit Übersicht, Typfilter, Rücken- und Burnout-Formen. Wird von `kitbash/dexbau.py` gebaut, nicht von Hand ändern |
| `soundtrack.html` | Jukebox: alle Tracks und Jingles live per Web Audio, gleiche Engine wie im Spiel |
| `tests/` | Automatische Tests (`run.py`), Durchlauf eines ganzen Spiels (`durchlauf.py`), Balance-Simulation (`balance.py`), Skript für die Artifact-Fassung (`build_artifact.py`, mit `--vorschau NAME` als Vorschau mit fest eingebautem Dev-Menü) |
| `dev.js` | Dev-Modus: Menü, Sprungziele und Bericht. Wird nur mit `?dev` geladen |

- Spielstand: `localStorage` unter `mfhfb:ballmon2:save2`, Backup unter `mfhfb:ballmon2:save2:bak`, dazu `mfhfb:ballmon2:muted`, `:cam` und `:tempo`.
- Der Stand der ersten Fassung (`mfhfb:ballmon:save2`) wird nur gelesen: Knopf „Alten Stand übernehmen“ im Titelbild oder „Stand aus der ersten Fassung holen“ unter „Spielstand“.
- Spielstand-Code (Knopf „Spielstand“): `BM1.<Base64url(JSON)>.<Prüfsumme>`. Funktioniert zwischen erster Fassung, 2.0, Artifact und Geräten.
- QR-Code (v41): öffnet die Seite mit `#BM2.<Base64url(deflate(JSON))>.<Prüfsumme>`. `BM2` ist derselbe Stand gepackt, das Spiel macht daraus `BM1` und fragt vor dem Laden. Gezeichnet von `qrBild` (eigener Zeichner, Bytes, Stufe L, bis Version 32). Im Artifact ausgeblendet.
- Tests: `python3 ballmon2/tests/run.py`, einzelne mit Namensteil, z. B. `run.py prolog code`. Vor jedem Release ausführen.
- Ganzes Spiel von einem Automaten spielen lassen (rund eine Viertelstunde): `python3 ballmon2/tests/durchlauf.py`. Er läuft zu Fuß vom Prolog bis zum Finale und zeigt Level, Niederlagen und Hänger. Nach Änderungen an Karten, Szenen oder Erfahrung laufen lassen.
- Erfahrung hängt vom Levelabstand ab (`passt`): Wer weit über dem Gegner liegt, lernt wenig, wer darunter liegt, holt auf.
- Kapseln am Wegrand stehen in `ITEMS`. Neue nur hinten anhängen, im Spielstand zählt die Reihenfolge.
- Dev-Modus (v43): `index.html?dev` oder der Link unten auf der Seite, im Spiel Knopf „DEV“ oder Taste 0. Eigener Spielstand `mfhfb:ballmon2:dev` (Merkplätze `:1` bis `:3`), der echte wird nur gelesen. Neue Station: in `STATIONEN` in `dev.js`, neue Quest-Voraussetzung in `VORAUS`. Haken im Spiel: `DEV`, `DEVF` (Schalter) und `__bm.dev`. Beim Ändern von `dev.js` die Zahl in `dev.js?v=43` hochzählen.
- Bericht aus dem Dev-Modus öffnen: den Code hinter `Stand:` (`BM2.…`) mit `?dev` unter „Spielstand“ einfügen.
- Balance eines Trainers messen: `python3 ballmon2/tests/balance.py 1000 hilde`. Mit `stimmen` am Ende sucht das Skript das passende Können (`kl`).
- Figuren liegen in `ballmon2/kitbash/stil/`. Seit v37 sind alle Figuren, seit v38 auch alle Karten selbst gezeichnet, ohne Vorlage:
  - `stift.py` ist das Zeichenwerkzeug: Flächen und Stränge liegen übereinander, Wölbung, Licht, Schlagschatten, Kontur und Farbstufen rechnet es selbst. Augen, Zähne und Finger werden als Pixelmuster gesetzt.
  - `f*.py` enthält die Ballmons nach Region, `m*.py` die Trainer (Bausteine für Menschen in `menschen.py`). Eine Zeichnung liefert alle Ansichten: vorn, hinten (gespiegelt, nah dran, unten beschnitten), zwei kleinere Fassungen für die Leiste und die zweite Reihe, dazu das Symbol.
  - `karte.py` baut die 64 Kartenfiguren aus Pixelmustern, die wie Anziehsachen übereinanderliegen. Jede Person ist eine Zeile in `LEUTE`.
  - `dinge.py` (v39) enthält kleine Dinge auf der Karte als Pixelmuster: Zettel, Kisten, blaue Schilder, Greifautomat, Sockel. Im Spiel stehen sie in `DINGA`.
  - `kulissen.py` (v40) zeichnet die Kampfhintergründe als Streifen 240×48, Stadien mit zwei Bildern für das Publikum. Im Spiel stehen sie in `KULA`, was sich bewegt (Schnee, Blitzlicht, Glut), macht `KULISSE`.
  - `ich.py` zeichnet die Spielfigur im Kampf von hinten und die Wurfbewegung (fünf Bilder, 108 x 100).
  - Karten (seit v38): `kacheln.py` enthält Böden (64 x 64, nahtlos) und alles, was auf einer Kachel steht (Bäume, Laternen, Gras, Regale). `bauen.py` ist der Baukasten für Häuser und Stadien, `haeuser.py` enthält alle 43 Gebäude, `kartenatlas.py` packt alles in ein Bild. `python3 kitbash/einsetzen.py -k` baut nur die Karten ein, das dauert wenige Sekunden.
  - Vorschau: `vorschau.py bild.png name name` zeigt alle Ansichten, mit `-v` nur von vorn. `vorschau_m.py bild.png` zeigt die Trainer, `karte.py bild.png [name]` die Karte, `ich.py bild.png` die Spielfigur.
  - `../einsetzen.py` baut alles in `index.html` ein (Atlas 368 breit, eine Zeile je Ballmon, Spalten stehen in `atlas.py`). Danach `../dexbau.py` für `dex.html`: Texte aus `dex.json`, Bilder und Werte direkt aus dem Spiel.
  - `atlas_roh.png`, `odette_*.png`, `neue.py`, `figuren.py`, `wurf.py`, `ovation.py` und `ballmon/kitbash/` sind der Stand bis v35 und werden nicht mehr gebraucht.
- Neue Ballmons im Spiel immer hinten an `STARTERS` und `AK` hängen, Spielstände speichern die Position.
- Legendäre: Orte, Bedingungen und Szenen stehen in `LEG`, die Spaßregeln in `freude` (Regelblock), der Ablauf in `K30.legende`. Welche schon dabei sind, steht im Spielstand unter `lg`. Eklipse (v42) steht nicht auf der Karte, sondern in `traumZwei` (Bank auf Route 1, nach dem freien Ende).
- Ball-Dex-Zähler (v42): `F.dx`, im Spielstand `dx` als Hexzahl, ein Bit je Ballmon in der Reihenfolge von `STARTERS` ohne Burnout-Formen. `save()` trägt nach, wer gerade dabei ist. Die Dex-Seite liest das aus demselben `localStorage`.
- Aurum (v35): Ablauf und Zustand in `F.au` (Spielstand `au`), Gegner in `PLAYOFF`, die Ultima in `K30.ultima`. Führt man in den letzten 38 Sekunden mit Ball, kommt die Wahl Abknien oder Playbook weglegen, sonst nach dem Abpfiff. Tests stellen das Ende mit `window.__ende='knie'|'frei'` ein.
- Ovi ist ein Ei (Nummer 151, Ovation). Die Szene liegt in `K30.schluepfen` und wird im Finale aufgerufen (oder wenn man im Gewölbe seine Zeile streicht). Die Dex-Seite zeigt Ovation, sobald im Spielstand `au.ov` steht. Hinweise darauf stehen in fast jeder Stadt, suche nach `frierSzene`, `F.naht`, `_horch` und `oviRiss`.
- Nebenquests (v39): Block `Nebenquests` kurz vor der Hauptschleife. `QUESTS` ist die Liste (Ort, Bedingung, Notiz je Stufe, wer ein Zeichen über dem Kopf hat), der Stand liegt in `F.q` (Spielstand `q`), weiter geht es immer mit `qSetz(id, stufe)`. `DAZU` stellt neue Personen und Dinge auf die Karten, `nebenStellen` sagt, wer gerade zu sehen ist, `vorher` gibt vorhandenen Leuten zusätzliche Sätze, `nebenTuer` öffnet Türen.
- Zwischenspiele (v39): `mini(M)` mit `leuchtfeuer`, `takt`, `schneeball`, `greifer`, seit v40 auch `inDenLauf` und `nichtstun`. Jedes Spiel hat `soll()`: sagt den Tests, welche Taste gerade richtig wäre.
- Nachtzug (v39): `HALTE` und `HALTORT`. Fährt nur in Städte, deren Ankunftsszene schon war (`HALTWENN`).
- `warp` kommt nie in einer Wand oder auf einer Person an (`freiesFeld`).
- Karten: Das Gitter je Ort (`G`, ein Zeichen je Kachel) sagt weiter, wo man gehen kann. `karteBild` zeichnet daraus beim ersten Betreten das Bild: erst den Boden (`erde`, `bodenBild`, Übergänge und Ufer rechnet das Spiel), dann Dinge und Häuser von hinten nach vorn. Was über seine Kachel ragt, liegt zusätzlich in `m.oben` und verdeckt Figuren, die dahinter stehen. Bewegung (Rauch, Windmühle, Glitzern, Schnee) steckt in `karteLebt`. Bildpunkte mit Deckkraft 253 leuchten nachts, 252 ist Fensterglas.
- Bildregel: Alles wird auf 240 x 160 gezeichnet und in ganzen Stufen vergrößert (`schirmMass`, `zeigen`). Figuren stehen in Originalgröße. Nie mit krummen Faktoren skalieren, dafür gibt es `passend` (kleiner, geduckt) und `verdreht` (gedreht).
- Design-Docs (Story, Städte, Entwicklungen, Soundtrack) liegen im claude.ai-Projekt „Ball-Monster-Game“.

## Lizenzen
- Ballmons, Figuren, Story, Städte, Musik, Code: eigene Werke.
- Die alten Dateien in `kitbash/` (Stand bis v35, siehe oben) gehen auf das [Tuxemon-Projekt](https://github.com/Tuxemon/Tuxemon) zurück, CC BY-SA 4.0. Einige Ideen für Ballmons ebenso.
