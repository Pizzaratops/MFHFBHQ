# MFHFB HQ

Ein Hauptquartier für alle MFHFB-Ligen: Taco Tuesday (TTHQ), Citizens of Funkytown, Foodball (Bear Witch Project), Dynasty of Pretend Experts (DOPE), Dizzle CBB (College Basketball, NIL-Auktion) und den basketball.de US-Manager (Salary Cap).

Live: https://pizzaratops.github.io/MFHFBHQ/ · als App installierbar (Manifest; öffnet dann direkt die zuletzt genutzte Liga).

## Aufbau

```
index.html            Shell: Landing + Liga-Ansicht. Script-Reihenfolge: leagues → core → sports → tools → hub
manifest.webmanifest  PWA (Icons in icons/)
js/leagues.js         Liga-Registry: einzige Stelle, an der die Ligen definiert sind
js/hub.js             Routing (#/<liga>/<seite>/<params…>), Landing, Switch Leagues, Theme,
                      Navigation zeichnen (PC: Seitenleiste mit Gruppen · Handy: ☰, Gruppen, darunter ihre Seiten),
                      iframe für Ligen im Legacy-Modus
core/data.js          Daten-Loader (const-Datendateien per fetch, ohne Globals; "?name" optional,
                      "sport:name" = sportweite Daten aus SPORT_DATA[sport].dataBase)
core/names.js         eine Namensregel für alle Seiten und Skripte (Dončić = Doncic, Trey Murphy = Trey Murphy III, Alexandre = Alex),
                      Football-Spitznamen in sports/nfl/names.js, Basketball in sports/nba/data/aliases.js, Test: node core/names-test.js
core/menu.js          das Menü: Gruppen, Reihenfolge und ein Satz je Seite, für alle Ligen an einer Stelle
core/pages.js         Seiten-Registry (applies / when / data) + UI-Helfer
core/charts.js        SVG-Radar, Bump-Chart, Modal
core/espn.js          ESPN-Abruf im Browser über den eigenen Cloudflare-Worker (+ Fallback-Proxies)
core/flow.js          „Unter der Haube“ auf der Startseite: Weg der Daten von der Quelle bis zur Seite, mit Lämpchen und Zeiten vom Wächter,
                      dazu ein kleines Flow-Chart unter jeder Seite (Inhalt je Sportart: sports/nfl/flow.js, sports/nba/flow.js)
core/gate.js          Passwort-Vorhang für den Status Report, kein echter Schutz
core/entries.js       „✍️ Eintragen“: was ESPN und Sleeper nicht wissen (Beiträge, Foodball-Trades mit Picks, Verwarnungen, Aushänge,
                      Nachträge zum Regelwerk). Prüft Einträge und mischt sie beim Laden in die Daten; läuft im Browser und in Node
core/entries-form.js  die Formulare dazu, sichtbar nur im Commish-Modus (#/commish, je Gerät)
core/share.js         Vollbild (Bühne + Leiste, passt sich ein) und „📸 Bild“: Bereiche mit data-share (+ alle Tabellen) als PNG teilen/speichern
vendor/               html2canvas 1.4.1 (MIT), nur beim Teilen nachgeladen
sports/nfl/           NFL-weit: Teams, Matchup-Engine, Matchup Advantage, Fantasy Units … + scripts/ + data/
sports/nba/           NBA-weit: nba.js (Kategorien, Score-Modi, Namen) + scripts/ + data/  (siehe README dort)
leagues/<liga>/       Liga-Daten + Sync-Scripts (Layout der alten Repos gespiegelt)
tools/nfl-*.js        NFL-Seiten (BWP, DOPE)
tools/nba-*.js        NBA-Seiten (TTHQ, Funkytown)
tools/cbb-auction.js  CBB: NIL-Auktion (Board, Live-Gebote, Mein Plan, Budgets, Preise 2025) — Daten leagues/cbb/data/nil-auction.js
                      + live-bids.js (stündlich aus dem Liga-Sheet, .github/workflows/cbb-bids.yml)
tools/usm.js          basketball.de US-Manager: Draft & Value (Auffüll-Optimierer), Mein Team & Trades, Gehälter, Import (Bookmarklet)
                      — Daten leagues/usm/data/usm-base.js + usm-snapshots.js (Repo), eigene Snapshots im Browser (mfhfb:usm:*),
                        Verletzungen sports/nba/data/injuries.js (ESPN, nba-sync), Gehaltsprognose + Marktwert im Trade-Finder
tools/home.js         Übersicht (alle Ligen)
ghost-screen/         Ghost Screen – Basketball-Taktikboard (eigene Seite, keine Liga; Kachel über HUB_TOOLS in js/leagues.js)
                      engine.js (Bewegung/Verteidigung), plays.js (Aktionen + Glossar), app.js (Oberfläche),
                      check.js (Prüfscript: node ghost-screen/check.js — misst Abstände bei Pass/Wurf, Zusammenstöße)
                      editor.js + customs.js: eigene Plays zeichnen (gespeichert im Browser unter mfhfb:ghost:plays),
                      teilen per Link (#/p/<Code>) oder .ghost.json-Export/Import;
                      vereins-plays.js (GS.VEREIN): Plays, die alle sehen („Unser Playbook“)
                      pixel.js: Pixel-Ansicht im Retro-Look (Umschalter „Taktik / 👾 Pixel“, gleiche Simulation)
meine-teams/          Meine Teams – eigene Teams aller Ligen auf einen Blick, NFL-Playoffs zuerst, dann NBA (eigene Seite, Kachel über HUB_TOOLS,
                      ohne Passwort). Team antippen → wer spielt in dieser Nacht, ich gegen Gegner; immer nur eins offen.
                      model.js (Rechenlogik, Personen + Team-IDs in PEOPLE), app.js (Oberfläche), Prüfscript: node meine-teams/check.js
                      (nach jeder Änderung laufen lassen, es nennt auch die neuen ?v=-Nummern für index.html)
                      Runde und Gegner je NFL-Liga: Feld `po` in leagues/bwp/data/status-report.js (leagues/bwp/scripts/lib/playoff-stand.js)
teamakten/            Teamakten – je NFL-Team: Aussagen vor der Saison, was davon gilt, was daraus folgt (eigene Seite, Kachel über HUB_TOOLS)
                      data.js (alle Inhalte, neues Team = ein Block in `teams`, nächstes Spiel in `games`), app.js (Oberfläche), Adresse #/bears, #/lions, #/giants …
                      Prüfscript: node teamakten/check.js --fix (nach jeder Änderung, trägt auch die ?v=-Nummern in index.html ein)
ballmon/              Ball-Mon – Monster-RPG im GBA-Stil mit Football-Kämpfen (eigene Seite, Kachel über HUB_TOOLS)
                      index.html (Spiel), soundtrack.html (Jukebox), sprites.html (Sprite-Vergleich), README dort
ballmon2/             Ball-Mon 2.0 – neue Fassung mit eigenem Spielstand (Kachel über HUB_TOOLS), wird hier weiterentwickelt, README dort
css/hub.css           Shell (MFHFB-Navy/Orange, Barlow Condensed, Hell/Dunkel)
css/app.css           Basis der nativen Ansicht (Layout, Navigation, Tabellen, Karten, Charts, Teilen)
css/nfl.css, nba.css, cbb.css, usm.css  sportspezifische Styles
automation/           waechter.js (prüft Läufe und Daten von Foodball, DOPE, Taco Tuesday, Funkytown, Banana Boat Crew
                      und US-Manager, startet neu, meldet per Issue),
                      aufstellung.js (Foodball + DOPE: leerer Startplatz, Bye oder Out → Karte auf der Startseite),
                      aufstellung-mail.js (dazu Do 18:30 Uhr und Di 10 Uhr eine Mail, nur wenn es etwas gibt),
                      eintragen.js (übernimmt „✍️“-Issues des Repo-Besitzers in leagues/<liga>/data/entries.js),
                      auto-lineup.js (ruht seit 23.12.2026, Anleitung im Workflow),
                      lib/hub.js (Daten laden, Rechenlogik der Website in Node, GitHub-API, Push)
.github/workflows/    Sync-Workflows (nfl-*, bwp-*, dope-*, nba-*, tthq-*, funkytown-*)
```

### Season Wrapped (League History, Foodball und DOPE)
`tools/nfl-wrapped.js` + `css/wrapped.css`, Link `#/<liga>/leaguehistory/wrapped/<jahr|alle>/<team-id>`. Rechnet alles im Browser aus `history-archive.js` (Spiele, Draft, Transaktionen) und `history-lineups.js` (komplette Wochenaufstellungen, laufende Saison inklusive). Beide schreiben die Workflows „Archiv-Sync“ (mittwochs).
- DOPE 2024 und 2025 liefen auf ESPN (Liga 219319620): einmalig geholt mit `leagues/dope/scripts/import-espn-seasons.js`, fest in `espn-seasons.js`.
- Foodball 2026 W1/W2 und der echte Draft fehlen auf ESPN seit dem Draft-Reset: fest in `frozen-lineups-2026.js`.
- Nach Änderungen: `node scripts/check-wrapped.js` (rechnet nach und rendert jede Liga × Saison × Team).

### League History und Season Wrapped für 9-Cat (Taco Tuesday)
`tools/nba-archive.js` (Modell und Reiter), `tools/nba-wrapped.js` (Karten, nutzt die Bausteine aus `nfl-wrapped.js`), Schalter `historyArchive` in `js/leagues.js`. Daten: `leagues/tthq/scripts/sync-espn-archive.js`, Workflow „TTHQ Archiv-Sync“ (mittwochs, nur die aktuelle Saison).
- **Stärke** = Kategorien im Schnitt gegen alle Teams der Woche. **Extra-Kategorien** = Wert eines Spielers über Waiver-Niveau (Stat-Unterschied ÷ Streuung der Teams × 0,28).
- 2021/22 hat ESPN nie gewertet (überall 0-0-9): aus Spielerstats nachgerechnet, Duelle gegen Taxi Squads zählen nicht, Dreschvitz Beerdrinkers hatten nie einen Spieler.
- Trades: ESPN-Buchungen, dazu Kadervergleich von Tag zu Tag, weil ESPN Trades vergisst. Picks kennt ESPN nicht, sie kommen aus `trade-history.js` (Seite Trade History) und `history-trades.js` (ältere Trades, von Hand). Trades nach dem Finale zählen zur nächsten Saison.
- Nach Änderungen: `node scripts/check-nba-wrapped.js`.

### Neues Tool hinzufügen
1. Datei `tools/<sport>-<name>.js` anlegen, darin `MFHFB.pages.register({ id, section, label, icon, applies, data, render, mount })`.
2. In `index.html` vor `js/hub.js` einbinden und in `core/menu.js` eine Zeile ergänzen: `['id', 'Was findet man hier?']`. Position in der Liste = Platz im Menü. Oben steht, was man jede Woche braucht, Spezielleres unter „Für Tüftler“, Altes unter „Archiv“.
3. `applies` bestimmt, in welchen Ligen es erscheint (z. B. `{ sport: ['nba'], keepers: [true] }`); `when: league => …` für Sonderfälle (z. B. nur Ligen mit Saison-Archiv).
4. Teilbare Bereiche mit `data-share="Titel"` markieren — der Hub hängt den „📸 Teilen“-Knopf automatisch an.

### Einträge vom Handy (Foodball, DOPE)
Formular im Hub → vorausgefülltes GitHub-Issue („✍️ …“) → `.github/workflows/eintragen.yml` prüft mit denselben Regeln wie das Formular, schreibt `leagues/<liga>/data/entries.js`, antwortet im Issue und schließt es → `core/data.js` mischt die Einträge auf allen Seiten ein. Bleibt eins liegen, startet der Wächter den Lauf neu.
- Es zählen nur Issues des Repo-Besitzers. Der Commish-Modus blendet nur die Knöpfe ein, er schützt nichts.
- Die von Hand gepflegten Dateien (`league-dues.js`, `trades.js`, `rulebook.js`, `teamNotes`) bleiben die Grundlage. Zurücknehmen löscht den Eintrag, der alte Stand ist wieder da.
- Schickt Beyaz etwas an Claude: `node automation/eintragen.js direkt '{"liga":"dope","art":"beitrag","paid":[["svennyg",2027]]}'`, danach `entries.js` committen. Gleiche Prüfung, lässt sich genauso zurücknehmen.
- Verwarnungen verfallen am 6. Januar nach der Saison von selbst, Draftstrafen stehen bis nach dem Draft.
- Neue Art von Eintrag: `KINDS`, `FN`, `CHECK`, `FIELDS` und `describe` in `core/entries.js`, Formular in `core/entries-form.js`, freischalten über `entries: […]` der Liga in `js/leagues.js`.

Modi pro Liga (`js/leagues.js`): `legacy` bettet die bisherige Seite ein; mit `nativePreview: true` gibt es den Button „✨ Neue Version“ (pro Liga im Browser gemerkt). `native` = neue Version für alle.

Stand (11.11.2026): alle zehn Ligen `native` mit Daten im Hub (NBA-Cutover 15.10.2026). `legacyUrl` zeigt bei TTHQ, Funkytown, BWP und DOPE nur noch auf die alte Seite („Alte Seite“-Knopf).

Migrationsplan: Projekt-Docs `claude/mfhfb-hq-migration-plan.md` und `claude/mfhfb-nba-phase2-status.md`.

## Konventionen

- localStorage-Keys immer mit Präfix `mfhfb:` bzw. `mfhfb:<liga>:` (alle GitHub-Pages-Seiten unter `pizzaratops.github.io` teilen sich die Origin).
- Keine npm-Abhängigkeiten in GitHub Actions; Secrets nur als GitHub-Secrets, nie in Dateien.
- Sync-Workflows: `continue-on-error` je Schritt, ein Commit am Ende, Push mit Retry, `concurrency` je Datenbereich.
- Sync-Workflows: `actions/checkout` immer mit `ref: ${{ github.ref }}` (sonst arbeitet ein wartender Lauf auf dem Commit vom Auslösezeitpunkt → Rebase-Konflikt); Rebase mit `-X theirs` + `--abort`.
- GitHubs eigener Zeitplan läuft in diesem Repo 3,5–10 h zu spät und lässt stündliche Läufe meist aus; pünktlich ist nur der Anstoß von außen (cron-job.org → `workflow_dispatch`, bisher nur NBA-Sync).
- Listener in `mount()` dürfen an `root` (#nativeMain) hängen: der Hub räumt sie vor jedem Neuzeichnen und beim Seitenwechsel ab (AbortSignal, `js/hub.js`). Listener an `document`/`window` muss das Tool selbst aufräumen.
- Daten-Cache gilt je Sitzung; war der Tab ≥ 30 min im Hintergrund, lädt der Hub neu. Optionale Dateien (`'?name'`), die fehlen, werden je Sitzung nur einmal angefragt.
- UI auf Deutsch.
