# NBA — sportweite Daten & Syncs (+ Liga-Ketten TTHQ / Funkytown)

Umgezogen aus Taco-Tuesday-HQ (TTHQ, ESPN 44361109, Dynasty) und
Citizens-of-Funkytown (ESPN 15679, Redraft) am 29.09.2026.
**Stand: aktiv seit dem Cutover am 15.10.2026** (`NBA_CUTOVER = true`) — alle NBA-Ligen
lesen nur noch aus dem Hub, die alten Repos sind Archiv.

## Grundsatz: eine Quelle pro Spieler (seit 15.10.2026)

Alles, was zu einem **Spieler** gehört, liegt EINMAL unter `sports/nba/data/` und gilt
für jede NBA-Liga (TTHQ, Funkytown, World Cup, jede künftige Liga): Projections
(Baseline, Consensus, Live), Stats (Saison, Vorjahre, Live Scores), Rankings,
Preseason, Draft-Klassen. Unter `leagues/<liga>/data/` steht nur, was die **Liga**
ausmacht: Teams, Kader, Picks, Matchups, Standings, Auction, Beiträge und daraus
abgeleitete Liga-Auswertungen (Team Analytics, Best-Available-Board, Dynasty-Werte).
Neue Liga = nur Liga-Dateien anlegen, Spielerdaten sind sofort da.
Seiteneinstellungen, die für alle Ligen gelten sollen (z. B. Projection-Gewichte),
speichert der Browser pro Sport (`ctx.sportStore`, `mfhfb:sport-nba:…`).

## Aufbau

```
sports/nba/                 sportweit = für JEDE NBA-Liga gleich
├─ data/                    Tools laden sie mit "sport:<datei>"
├─ scripts/                 Pipeline + Builder (Pfade relativ wie im alten Repo)
│  ├─ data/                 Roh-Tagesdateien daily-9cat_<liga>_<datum>.csv/.meta.json/.games.json
│  └─ lib/nba-sportsdataverse.js
└─ nba.js                   (Frontend, unverändert)

leagues/tthq/               Repo-Layout von Taco-Tuesday-HQ gespiegelt
├─ data/  scripts/ (+ scripts/data: pick-trades-manual.txt, consensus-keep-list.txt)
└─ js/espn-sync.js, best-available.js, trade-analyzer.js   (nur als Config/Daten für die Scripts)

leagues/funkytown/          Repo-Layout von Citizens-of-Funkytown gespiegelt
├─ data/  scripts/ (+ lib/espn-matchups.js, scripts/data/consensus-keep-list.txt)
└─ js/espn-sync.js, best-available.js
```

### Sportweit (`sports/nba/data/`)
| Datei | erzeugt von | Hinweis |
|---|---|---|
| livescores-daily.js | convert-to-livescores.js | Tages-Z-Scores je ESPN-Liga (nba, nba-preseason, nba-postseason, Summer Leagues), 60 Tage |
| livescores-boxscores.js | convert-to-boxscores.js | Box Scores je Spiel, 14 Tage |
| livescores-aggregate.js | update-all-aggregates.js | Weekly/Monthly; letzte 8 Tage komplett, älter nur Sonntage/Monatsende, beendete Wettbewerbe nur der letzte Stand |
| livescores-season.js | update-all-aggregates.js | **ganze Saison bis heute** (seit 16.10.2026), gleiche Ausdünnung (Monatsende) |
| offseason-rankings.js | build-offseason-rankings.js | Summer League + Preseason |
| rolling-rankings-<Saison>.js | build-rolling-archive.js | eine Datei je Saison, die laufende wächst mit; Stichtag = letzter Aggregat-Tag, eosRank = Saison-Rang |
| postdraft-board.js | build-postdraft-board.js | Big Board + Draft Capital + Off-Season + Sticky Score (GitHub-CSV) |
| nba-power-rankings.js, nba-power-score.js | build-nba-power-rankings.js / -score.js (09/21 Uhr) | Matchup-Wochen aus der TTHQ-Liga (`lib/matchup-weeks.js`: echte Spieltage aus `pointsByScoringPeriod`; ESPNs `matchupPeriods` nennt nur [Woche], bis 23.12.2026 galt deshalb jeder Tag als Woche). Tag 1 kommt aus dem NBA-Spielplan (leagues/bbc/data/nba-schedule.js). Die laufende Woche steht mit dem Stand von gestern dabei, nach dem Fantasy-Finale geht es bis zum Ende der NBA-Hauptrunde in Kalenderwochen weiter |
| preseason-score.js (+ preseason/<Saison>/games/*.json Cache) | update-preseason-score.js (Logik: preseason-score.js) | Preseason Score, Seite „🌱 Preseason“; lädt schon vor dem Cutover aus dem Hub (`./`-Pfad in `files`) |
| preseason-baseline-<Saison>.json | build-baseline.py (jährlich ab Mai von selbst, nba-rosters.yml) | Vorsaison-Werte je ESPN-Athlete-ID + Positions-Referenz |
| nba-rosters.js | sync-nba-rosters.js (täglich, nba-rosters.yml) | Kader aller 30 Teams mit ESPN-ID, Alter und NBA-Jahren |
| nba-draft.js | sync-nba-draft.js (täglich, holt ab Ende Juni den neuen Draft) | `NBA_DRAFT[Jahr]` = alle Picks laut ESPN |
| experience.js | build-experience.js (täglich) | wer diese Saison Rookie und wer Sophomore ist (zählt, wer schon NBA gespielt hat) |
| projections-baseline.js | `scripts/import-projections-baseline.js <xlsx>` | Beyaz' alte Projections – **seit 20.10.2026 ohne Wirkung** (nicht mehr im Consensus, nicht in Live, nicht in Dynasty Live) |
| projections-consensus.js | **wöchentlich** `scripts/update-projection-sources.js --bbm=… --hashtag=…` (ruft `replace-consensus-source.js`) | BBM „Combined“ × Hashtag (seit 20.10.2026). BBM zählt nicht bei ≥ 10 Min über Hashtag oder ≥ 5 Min UND ≥ 50 % darüber; reine BBM-Zeilen raus; Ausschlüsse `scripts/data/consensus-exclude.txt`; Rohquellen mit Datum in `scripts/data/projection-sources/` |
| live-projections.js | `scripts/build-live-projections.js` (nba-sync, sportweit) | Consensus + echte Saison-CSVs als **gedämpftes Delta je Kategorie** (siehe „Live Projections“ unten), STL/TO/3PM/FG% mit xStats; z über den Live-Pool |
| xstats-season.js | `scripts/import-xstats.js` (Montagslauf, Daten per `xstats-browser.js` im Claude-Browser) | Josh Lloyds xStats der Saison (Summen bis Stand) |
| pbp-insights.js | `scripts/build-pbp-insights.py` (nba-sync, nur bei neuer PbP-Datei) | Profiteure, Rollen-Radar, Team-Profile, Back-to-backs, Fouls – Seite „Rollen & Matchups“, Matchup-Planer, Waiver |
| xstats-pbp.js | `scripts/xstats-pbp.py` (nba-sync, lädt nur bei neuer Release-Datei) | x3PM/xFGM täglich aus dem Play-by-Play von **Ramiro Bentes** ([nba_data](https://github.com/ramirobentes/nba_data), fremdes Projekt) |
| snapshots/projections-2026-27-opening-night.js | eingefroren (20.10.2026) | Board zum Tipoff; Erwartung für Dynasty Live + Saisonend-Abgleich. Nie überschreiben. |
| last-season-stats-<Saison>.js | bis 2025-26 statisch (BBM-Export), ab 2026-27 build-last-season-stats.js Mitte April | Statistik der ganzen Saison für Planner/Cat Web/Boards |
| aliases.js | von Hand (`NAME_FIRST_ALIASES`, `NAME_APART`) und `scripts/check-names.js` (`NAME_AUTO_ALIASES`) | nur Schreibweisen, die die Regel in `core/names.js` nicht selbst löst (Spitznamen, Tippfehler). Akzente, Jr./II/III, Punkte und Alex/Alexandre braucht es hier nicht |
| name-check.js | `scripts/check-names.js` (nba-sync, jede Stunde) | Namen, die vielleicht denselben Spieler meinen. Der Wächter zeigt sie im Hub, leer = alles zugeordnet |
| rolling-rankings.js (= 2025-26), season-rankings.js, draft2026 | statisch / manuell | |
| draft2027.js | `scripts/import-big-board.js <xlsx> --date=…` | Rookie Big Board von Beyaz (Rang, Tier, eigene Texte). Profile dazu: `sports/cbb/data/bigboard-profiles.js`, täglich im CBB Sync |

### Liga-eigen (`leagues/<liga>/data/`)
- **beide:** teams-rosters, rosters-live, team-analytics, best-available-board, stats.js, draft-results-*
  (Projections + last-season-stats seit 15.10.2026 sportweit, s. oben)
- **TTHQ:** rankings, hashtag, dynasty-live, dynasty-rolling, dynasty-state.json, picks, picks-live, trade-history,
  fantasy-power-score, season-matchups (seit 16.10.2026), season-2021-22 … 2025-26, season-history (ab 2026-27),
  live-draft (von Hand), live-draft-espn, keepers-live
- **Funkytown:** players (NBA-Teams täglich über refresh-players.js), season-history, season-matchups, league-dues
- **Banana Boat Crew:** rosters-live, league-info, week-stats, points, players, nba-schedule, season-history, next-season

Nicht übernommen: `projectionsbaseline.js`/`projectionsconsensus.js` und die
Script-Duplikate ohne Bindestrich (nirgends referenziert), `scripts/lib/aggregate-core.js`
(unbenutzt), `bump-data-version.js`, `probe-espn-picks.js`, der `projections/`-Ordner (Fantrax/ADP-Toolkit).

## Datenfluss

```
nba-sync.yml  (halbstündlich 06–22 Uhr Berlin, :07/:37)
 gate ──► sport (sports/nba)                                   ──► tthq      (leagues/tthq)
          daily-9cat ─► convert-to-livescores                        sync-espn-rosters (+Trades)
                     └► convert-to-boxscores                         sync-espn-picks, sync-espn-matchups
          prune-raw-data (CSV 400 d, games.json 120 d)               fetch-draft-results-espn --auto
          check-names (neue Schreibweisen → aliases)
          update-all-aggregates (week, month, season)                build-team-analytics ◄─ live-projections (sport)
          build-offseason-rankings ─► build-postdraft-board          build-best-available-board ◄─ season, aggregate, …
          build-rolling-archive                                      dynasty-ranks, build-dynasty-live ◄─ season vs. Snapshot
          build-live-projections (sportweit) ◄─ Roh-CSVs, aliases    build-fantasy-power-score ◄─ live-projections
          (09/21 Uhr: build-nba-power-rankings/-score)          ──► funkytown (leagues/funkytown)
                                                                     sync-espn-rosters, sync-espn-matchups,
                                                                     fetch-draft-results-espn --auto,
                                                                     build-team-analytics,
                                                                     build-best-available-board
```

Die Liga-Scripts lesen sportweite Eingaben über `SPORT_DATA`
(`sports/nba/data/`) bzw. die Roh-CSVs aus `sports/nba/scripts/data/` — jede
Änderung ist im Script mit `MFHFB HQ` kommentiert. Formeln unverändert.

## Saisonwechsel (seit 24.12.2026 von selbst)

Alle Saisonangaben kommen aus **`sports/nba/season.js`** (Startjahr: 2026 = 2026/27, ESPN zählt das Endjahr 2027).
Welche Saison eine Liga gerade zeigt, steht nur in `leagues/<liga>/js/espn-sync.js` (`ESPN_SEASON`). **Nie wieder ein
festes Jahr in Seiten oder Skripte schreiben.**

| Wann | Was | Wer |
|---|---|---|
| nach dem Fantasy-Finale (Ende März) | Endstand mit allen Kadern in `season-history.js`, 14 Tage lang nachgeprüft | roll-season.js |
| Mitte April | `last-season-stats-<Saison>.js`, Dynasty-Ränge „Ende“ | build-last-season-stats.js, dynasty-ranks.js |
| ab Mai | `preseason-baseline-<Saison>.json` | build-baseline.py (nba-rosters.yml) |
| ab 1. Juni | Taco Tuesday auf die neue Saison, sobald ESPN sie mit 12 Teams und Kadern hat | roll-season.js |
| Ende Juni | NBA-Draft, Prospect Board zeigt den nächsten Jahrgang | sync-nba-draft.js, sync-nba-prospect-board.js |
| ab Juli | Rookies in den Dynasty-Rängen, zuerst nach NBA-Pick (Platzhalter bei Hashtag), dann nach Hashtag | dynasty-ranks.js |
| ab 1. August | Funkytown (leere Kader sind ok, neue Teams bekommen die nächste freie Nummer), neue NBA-Saison für alle Dateien | roll-season.js |
| vor den Drafts | Termin, Keeper-Schluss, Reihenfolge und Keeper aus ESPN | lib/draft-info.js, sync-espn-picks.js |
| Stunde vor der Auktion | funkytown-live-auction.yml startet | auction-day.js |
| zum Draft (< 24 h) | Banana Boat Crew auf die neue Saison, bis dahin Countdown aus `next-season.js` | roll-season.js |

Tabelle und Wochen der alten Saison bleiben überall stehen, bis in der neuen gespielt ist.
**Von Hand bleibt:** die Ligen bei ESPN verlängern („Reactivate League“), Draft-Termin und Reihenfolge dort eintragen,
Pick-Trades für spätere Jahre (`pick-trades-manual.txt`), eigene Prospect-Listen (`draft<Jahr>.js`).
Der Wächter meldet ab Mitte September, wenn eine Liga noch nicht verlängert ist.

Test ohne Warten: `ROLL_FIXTURE=antworten.json NOW=2027-06-16T09:00:00Z node sports/nba/scripts/roll-season.js tthq`
(Kopie des Hubs mit `ROLL_HUB=…`, sonst wird die echte Konfiguration umgeschrieben).

## Unter der Haube und Wächter (seit 23.12.2026: Taco Tuesday, Funkytown, Banana Boat Crew, US-Manager)

- **Flow-Chart** unten auf der Startseite: `core/flow.js` (allgemein), Inhalt in `sports/nba/flow.js`. Jede
  Seite hat unten außerdem „Woher kommen diese Zahlen?“ mit dem Weg nur zu ihr. **Neue Datendatei → in `files`
  der passenden Karte eintragen**, sonst fehlt die Linie.
- **Wächter** (`automation/waechter.js`): prüft Läufe (Sport-Teil und jede Liga-Kette im NBA Sync einzeln)
  und Daten (`nbaChecks()`), startet bei stehendem Taktgeber neu und meldet sich nur, wenn das nicht hilft.
  Der US-Manager-Sync hängt seit 23.12.2026 am selben Taktgeber (Job `fanout`).
  `plan` in `JOBS` füllt „Als Nächstes“ und muss zum Job `fanout` in `nba-sync.yml` passen.
- Weitere NBA-Liga aufnehmen: Funktion und Karten in `sports/nba/flow.js`, im Wächter `NAMES`, `leagues` der Jobs und
  die Prüfungen in `nbaChecks()` ergänzen, dazu die Dateien der Liga im Checkout von `waechter.yml`.

## Workflows (`.github/workflows/`)

| Workflow | Auslöser | schreibt | concurrency |
|---|---|---|---|
| nba-sync.yml | 35 Crons (halbstündlich 06–22 Berlin) + manuell (Datum, Liga-Slug, Power) | sports/nba/data, sports/nba/scripts/data — ruft danach tthq-sync + funkytown-sync auf | nba-data |
| tthq-sync.yml | von nba-sync (workflow_call) + manuell | leagues/tthq/data | tthq-data (Job) |
| funkytown-sync.yml | von nba-sync (workflow_call) + manuell | leagues/funkytown/data | funkytown-data (Job) |
| funkytown-standings.yml | manuell (Saison/Bereich) | leagues/funkytown/data/season-history.js, season-matchups.js | funkytown-data |
| nba-backfill.yml | manuell | sports/nba | nba-data |
| nba-draft-results.yml | manuell, Liga wählbar (seit 16.10.2026 meist unnötig: der Liga-Sync holt den Draft automatisch) | leagues/<liga>/data/draft-results-*.js | <liga>-data |
| tthq-pick-journal.yml | manuell | leagues/tthq/data/picks-live.js | tthq-data |
| nba-preseason.yml | Fallback täglich 10:00 UTC + manuell (force); regulär stündlich als Schritt in nba-sync | sports/nba/data/preseason-score.js, preseason-games.js, data/preseason/ | nba-data |

**Warum so:** Die Liga-Ketten brauchen die Sportdaten desselben Laufs. Ein
einziger geplanter Workflow mit `needs: sport` garantiert die Reihenfolge, das
Zeitfenster wird einmal geprüft (ein `workflow_run`-Trigger würde auch nach jedem
der übersprungenen Doppel-Crons feuern), und `nba-data` verhindert überlappende
Läufe. Jeder Job committet nur seinen eigenen Ordner → der Rebase in der
Push-Schleife ist immer konfliktfrei (auch gegenüber BWP/DOPE/NFL). Jeder Schritt
hat `continue-on-error`; am Ende ein Commit, der Job wird trotzdem rot, wenn ein
Schritt scheiterte. Die Liga-Jobs laufen auch, wenn der Sport-Job rot ist
(Kader/Trade-Erkennung sollen nicht an ESPN-Scoreboard-Fehlern hängen). Die
Liga-Jobs checken die Branch-Spitze aus (`ref: github.ref`), also inklusive des
Sport-Commits.

Zusammengelegt/entfallen gegenüber den alten Repos:
- TTHQ `daily-9cat.yml` + Funkytown `daily-9cat.yml` → nba-sync + tthq-sync + funkytown-sync
- TTHQ `workflow-nba-power-rankings.yml` / `-power-score.yml` → Schritte in nba-sync (09/21 Uhr)
- `backfill-9cat.yml` (2×) → nba-backfill; `fetch-draft-results.yml` (2×) → nba-draft-results
- Funkytown `fetch-espn-standings.yml` → funkytown-standings; TTHQ `apply-pick-journal.yml` → tthq-pick-journal
- **entfällt:** bump-data-version (Hub hat keine versionierten Script-Tags, der Loader
  macht stündliches Cache-Busting), `probe-espn-picks.yml` (einmalige Diagnose),
  `projections-*.yml` (3×, Fantrax/ADP-Toolkit unter `projections/` — im Hub kein
  Verbraucher; laufen bei Bedarf im alten Repo weiter)
- `build-fantasy-power-score.js` (TTHQ) liegt bei, war aber schon vorher in keinem
  Workflow — bei Bedarf lokal starten.

## Scripts lokal

Aus dem jeweiligen Ordner (wie im alten Repo):
```
cd sports/nba        && node scripts/daily-9cat.js [YYYY-MM-DD] [--league=auto|nba|nba-summer-…]
cd leagues/tthq      && node scripts/build-best-available-board.js
cd leagues/funkytown && node scripts/build-live-projections.js --league=nba
```
Manuelle Liga-Tools (unverändert, nur Pfade): import-projections-baseline,
build-consensus-projections (rosters-data.js als 3. Argument, `projections/` ist nicht
umgezogen); `convert-bbm-last-season.py` (sportweit). Dynasty-Listen (TTHQ): siehe unten.

## Dynasty-Ränge Taco Tuesday (seit 23.12.2026 automatisch)

Mittel aus drei Listen: MFHFB (Beyaz), Hashtag Basketball, Matt Lawson (9-Cat). **Neu gemischt wird dreimal
pro Saison** (Wunsch Beyaz): Beginn, Mitte und Ende der Regular Season, montags vormittags. Termine rechnet
`leagues/tthq/scripts/lib/dynasty-files.js` selbst (2026/27: 29.10. · 18.01. · 12.04., 2027/28 ab 18.10.).

- `leagues/tthq/scripts/dynasty-ranks.js` läuft im TTHQ-Sync jede Stunde mit. Kein Termin → nur NBA-Teams
  (aus `nba-rosters.js`) und neue Spieler hinten. Termin → Hashtag frisch holen, mischen, Punkt im Verlauf.
  Verpasst → bis zu 21 Tage lang jede Stunde ein neuer Versuch. Von Hand: Actions → „TTHQ Sync“ → Run workflow →
  `dynasty` = start, mitte oder ende (bis 60 Tage um den Termin), `probe` rechnet nur und zeigt die Sprünge im Log.
- **Vor dem Mischen kommen alle Listen auf denselben Tag**: Wer seit dem Stand einer Liste besser oder schlechter
  spielt als erwartet, rückt darin um die Live-Form weiter. **Danach zählt die Live-Form ab dem Tag des Mischens**,
  sonst stünde sie doppelt in Rang und Trade-Wert. Gemessen an Hashtags Listen vom 27.10., 7.11. und 1.12.:
  Bewegung = 0,94 × unsere Form (Top 100); Abstand zur Dezember-Liste (Top 50) 14,3 statt 15,3 (nur Mittelwert)
  bzw. 15,5 (Mittelwert plus ganze Live-Form).
- **Neue Datei von Matt oder eine neue eigene Liste:** `npm i --no-save xlsx`, dann
  `node leagues/tthq/scripts/import-dynasty-list.js matt|mfhfb <datei.xlsx>`, committen. Bis 21 Tage nach einem Termin
  mischt der nächste Sync denselben Punkt neu, sonst zählt sie beim nächsten Termin. Die xlsx nie ins Repo legen.
  Alte Liste nur für den Verlauf: `import-dynasty-list.js verlauf <datei> --date=… --phase=start|mitte|ende`.
- Zustand: `leagues/tthq/data/dynasty-state.json` (MFHFB und Matt, fortgeschrieben bis `asOf`; `fixed` = feste Plätze,
  gelten nur, solange der Spieler kein NBA-Team hat). Nicht von Hand in `rankings.js` ändern, das überschreibt der Sync.
- Erwartung für die Live-Form: `snapshots/projections-<saison>-opening-night.js`. Ab 2027/28 legt
  `build-dynasty-live.js` sie nach dem ersten Spieltag selbst an, wenn die Projektionen vom selben Herbst sind.

## Änderungen an Scripts (alle mit `MFHFB HQ` kommentiert)

- `daily-9cat.js`: TTHQ-Fassung (Box Scores, geplante Spiele) + Auto-Modus aus Funkytown
  (gestern+heute, Juli = Summer-League-Slugs, **Preseason → Liga `nba-preseason`**).
  Mit Mock-ESPN gegengeprüft: reguläre Spieltage byte-identisch zur TTHQ-Ausgabe,
  Preseason-CSV byte-identisch zur Funkytown-Ausgabe.
- `convert-to-livescores.js` / `convert-to-boxscores.js`: Auto-Modus (alle Ligen mit Tagesdatei).
- `prune-raw-data.js`: optional `--keep-days-games`; Workflow: CSV 400 Tage, games.json 120.
- `build-offseason-rankings.js`: nur CSVs ab 1. Juni des laufenden Off-Season-Jahres (`--since`).
- `build-live-projections.js` (beide Ligen): nur CSVs ab 1. August des Saisonjahres (`--since`);
  CSV-Ordner = `sports/nba/scripts/data`; Projection = nur noch die Consensus; z immer über den Live-Pool.
- `build-nba-power-*.js`: ESPN-Config aus `leagues/tthq/js/espn-sync.js`.
- `backfill-9cat.js`: konvertiert mit `--league=auto` (wegen Preseason-Aufteilung).
- Liga-Scripts: sportweite Dateien über `SPORT_DATA`.

## Cutover (To-do Beyaz)

1. Alle 7 Dateien aus `_workflows-nach-github-kopieren/` nach `.github/workflows/`
   verschieben (tthq-sync.yml und funkytown-sync.yml werden von nba-sync.yml aufgerufen,
   müssen also mit). Pushen. Keine Secrets nötig.
2. Actions → „NBA Sync“ → *Run workflow* einmal manuell starten, dabei **Power**
   anhaken. Prüfen: Jobs gate/sport/tthq/funkytown grün, drei Commits
   (`chore: nba sync (sportweit)`, `chore: tthq sync`, `chore: funkytown sync`).
3. Ein paar Tage parallel laufen lassen (alte Repos laufen weiter, der Hub liest noch
   von dort). Stichprobe: `sports/nba/data/livescores-daily.js` vs. alte Repos.

### Umstelltag (Checkliste)

Erledigt: Schritte 1–7 (15.10.2026: Dateien abgeglichen — nur ein Trade fehlte —, `NBA_CUTOVER = true`, Weiterleitungen in beiden alten Repos, alte Workflows aus (TTHQ von Beyaz deaktiviert, Funkytown-Workflows gelöscht)). Offen: cron-job.org-Trigger (Beyaz), dann 8 (Claude).

4. **Handgepflegte Dateien holen:** Actions → „NBA Umstelltag — handgepflegte
   Dateien …“ (`nba-import-manual.yml`, liegt in `_workflows-nach-github-kopieren/`)
   erst mit *dry_run* ✔ starten und im Log prüfen, dann ohne dry_run. Holt u. a.
   TTHQ `rankings.js`, `hashtag.js`, `projections-*`, `picks.js`, `trade-history.js`,
   `teams-rosters.js`, `pick-trades-manual.txt`; Funkytown `league-dues.js`,
   `players.js`, `projections-*`, `teams-rosters.js`; sportweit `aliases.js`,
   `draft2027.js` und das `DRAFT_2026`-Array (Hub-`draft2026.js` bleibt ohne UI-Code).
5. **Umschalten:** in `js/leagues.js` `const NBA_CUTOVER = false;` → `true`.
   Das stellt `SPORT_DATA.nba` auf `sports/nba/data/`, TTHQ/Funkytown auf
   `leagues/<liga>/data/` und beide Ligen auf `mode: 'native'` (Button
   „✨ Neue Version“ verschwindet). Pushen, Seite prüfen.
6. **Weiterleitungen:** `_fuer-alte-repos/Taco-Tuesday-HQ/index.html` bzw.
   `…/Citizens-of-Funkytown/index.html` ins jeweilige alte Repo kopieren und pushen.
   Alte Links (`#matchup`, `#rankings`, `#beitraege` …) landen auf der passenden
   Hub-Seite; `?legacy=1` öffnet die alte Seite weiterhin.
   ⚠️ Vorher dort `bump-data-version` abschalten (schreibt sonst `index.html` um).
7. **Alte Workflows abschalten** — TTHQ: daily-9cat, bump-data-version,
   workflow-nba-power-rankings, workflow-nba-power-score, backfill-9cat,
   fetch-draft-results, apply-pick-journal, probe-espn-picks (projections-* nur,
   wenn das Fantrax/ADP-Toolkit nicht mehr gebraucht wird); Funkytown: alle.
   Den externen cron-job.org-Trigger für TTHQ `daily-9cat` deaktivieren.
8. Danach (Claude): iframe/Legacy-Code aus `js/hub.js` entfernen, sobald keine
   Liga mehr `legacy` ist.

## Bekannte Daten-Bugs (Stand 29.09.2026)

- **TTHQ LIVE_PROJECTIONS alle z=0** — Ursache: `projections-baseline.js` hat für alle 533
  Spieler z:0; vor Saisonstart übernimmt das Script den Baseline-z. **Im Hub behoben**
  (z per Pool-Formel, Top: Wembanyama, Jokić, SGA); greift beim ersten Lauf. Alte Seite unverändert.
- **prune 120 Tage vs. Saison-Summen** — war noch nicht eingetreten, hätte aber ab ~31.10.
  die Summer-League-CSVs aus den Off-Season-Rankings gelöscht und ab ~Feb. den
  Saisonanfang aus den Live-Projections. **Im Hub behoben** (s. o.).
- **TTHQ daily-9cat ohne Preseason-Schutz** — **im Hub behoben** (Auto-Modus). Die alte
  TTHQ-Action würde ab Preseason-Start (Anfang Oktober) Preseason-Spiele als `nba` speichern.
- **Funkytown `stats.js` SEASON_STATS = TTHQ-Werte** — weiterhin vorhanden (Seed-Kopie). Der
  Hub nutzt SEASON_STATS nicht (`tools/nba-analytics.js` lässt sie weg); echte
  Funkytown-Werte bräuchten die Saison-Totals 2025/26 je Team.

## Preseason Score (seit 06.10.2026)

Skill-Profil für die neue Saison aus Preseason + Vorsaison (Shrinkage je Stat,
Preseason-Korrektur, Tiers A–E, Rolle über Preseason-Minuten, „echte
Veränderungen“ als Badges). Statistik extern validiert (2014–2026), **Formeln und
Konstanten in `scripts/preseason-score.js` nicht ändern** (Ausnahme:
`parseEspnSummary()`, falls ESPN das Boxscore-Format ändert).

- Workflow `nba-preseason.yml` → `scripts/update-preseason-score.js` (im Ordner
  sports/nba): ESPN-Scoreboard `seasontype=1` ab 25.09. (bzw. ab dem letzten gecachten Spieltag), endet automatisch 3 Tage nach dem letzten Preseason-Spiel (Fallback: 25.09. + 40 Tage). → neue Spiele per Summary
  laden → Cache `data/preseason/<Saison>/games/<id>.json` (nie neu geladen) →
  `data/preseason-score.js`. Außerhalb von 25.09. + 40 Tagen sofort Ende; manuell
  mit `force=true`. Schreibt nur bei inhaltlicher Änderung.
- Eigener ESPN-Abruf statt der daily-9cat-Rohdateien: dort fehlen OREB/DREB, PF,
  Starter, Athlete-IDs und Team-Summen, die der Score braucht.
- Seite `tools/nba-preseason.js` (#/<liga>/preseason), eine Datei für beide Ligen.
  Liga-Status (Mein Team / FA / Fantasy-Team) über die Kader per Namen (die
  Kader-Dateien haben keine ESPN-IDs); „Mein Team“ wird je Liga im Browser gemerkt.
  Redraft-Ligen starten mit „Waiver-Kandidaten“ (FA + Rolle ⬆️ oder ↑-Badge).
- **Jedes Jahr im September:** `python3 scripts/build-baseline.py 2027` (im Ordner
  sports/nba, braucht pandas + pyarrow) → `data/preseason-baseline-2026-27.json`
  committen. Das Script wählt automatisch die Baseline der Vorsaison.


## Score-Modus Rose-Metric (Standard seit 06.10.2026, = DURANT H2H nach Josh Lloyd)

`sports/nba/nba.js` → `fromCatZ(..., 'durant')`, gilt hub-weit (Rankings, Projections,
Rolling, Waiver, Cat Web). Modi: Rose-Metric · Z-Score (±3 gekappt; „Z roh“ entfernt, rankte fast identisch) · Perzentil. Nach Josh Lloyd (BBM): je Kategorie Yeo-Johnson (λ per
Maximum Likelihood über den Pool der Seite), neu standardisiert, feste Gewichte
PTS 1 · REB 0,94 · AST 0,75 · STL/BLK/3PM/FG%/FT% 0,6 · TO 0, schlechteste
Kategorie gestrichen (Minus 1). Seiten-Gewicht 0 = Punt: diese Kategorie fällt statt
der schlechtesten weg. Nachbau gegen Joshs DUR-H2H-Spalte: Spearman 0,99 (alle),
0,91 (Top 150). Gespeicherte Auswahl unter `mfhfb:nba:scoremode:v2` (alte Auswahl
bewusst nicht übernommen, damit die Rose-Metric für alle Standard wird).

## Consensus-Projections: eine Quelle austauschen

`node sports/nba/scripts/replace-consensus-source.js <a|b|c> neu.json sports/nba/data/projections-consensus.js "Bezeichnung"`
ersetzt eine Quelle und rechnet den Mittelwert neu (Logik wie
build-consensus-projections.js). Gilt sofort für alle NBA-Ligen. Zuletzt: Quelle b = Josh Lloyd
(BBM), Stand 06.10.2026.

## Saisonbetrieb (Audit 16.10.2026)

Ab dem ersten Spieltag läuft alles ohne Handgriff (nba-sync halbstündlich → Liga-Ketten):

| Stufe | Quelle | wirkt auf |
|---|---|---|
| Daily | daily-9cat → livescores-daily | Live Scores (Night Card) |
| Weekly / Monthly | update-all-aggregates → livescores-aggregate | Live Scores, Player Rankings (7/30 Tage), Planner (30 Tage) |
| Season | update-all-aggregates → livescores-season | Live Scores „Season“, Player Rankings „Saison“ mit Δ-Rang zum Vortag, Planner-Quelle, Rolling-Archiv (eosRank), Best Available |
| Projections | build-live-projections (Consensus + echte Spiele, gedämpftes Delta je Kategorie) | Projections-Seite („Saison live“), Planner, Cat Web, Team Analytics, Waiver, Power Score, US-Manager, Funkytown-Board |
| Dynasty | build-dynasty-live: Saison-Rang gegen Rang im Opening-Night-Snapshot, seit dem letzten Mischen der Ränge, Shrinkage n/(n+20), Alter, nur signifikant (≥ 8 Spiele) | Dynasty Rankings „Live“, Trade Analyzer + Trade Finder („📈 Live-Form“, Standard an) |

- Best Available (beide Ligen): `currentSeason` = 60 % Saison + 40 % 30 Tage, Gewicht wächst mit den
  Spielen (voll ab 20); Off-Season-Signal fällt bis 10 Spiele weg, Vorjahr halbiert sich bis 20.
- Playoffs/Play-In laufen als eigene Liga `nba-postseason` (nicht in Saison-Rankings/Projections),
  All-Star/Rising Stars (kein NBA-Team) werden übersprungen.
- Rolling-Archiv: Bug behoben — es suchte das heutige Datum, die Aggregate stehen aber auf dem
  letzten Spieltag (US-Datum, meist gestern) → lief vorher ins Leere.
- Draft Results werden nach dem Draft automatisch geholt (`--auto`, einmalig).
- TTHQ hat jetzt „Tabellenverlauf“ (season-matchups, Vorjahre werden einmalig automatisch nachgeholt).

## Live Projections: gedämpftes Delta (seit 21.10.2026)

Vorher zählte die Projection pauschal wie 2 Spiele – nach einem einzigen Abend war ein Drittel
des Werts schon dieser Abend (Paul George 38 Pkt → Projection 16,6 → 23,7). Jetzt je Kategorie:

    live = Projection + (Saisonschnitt − Projection) · n / (n + k)

| Kategorie | MIN | PTS | AST | REB | 3PM | TO | BLK | STL | FGA | FTA | FG% | FT% |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| k | 4 Sp. | 6 | 7 | 10 | 12 | 12 | 23 | 25 | 4 | 12 | 300 Versuche | 120 Versuche |

- **Gemessen, nicht geschätzt:** ESPN-Boxscores 2022–2026 (sportsdataverse), ~900 Spieler-Saisons
  mit ≥ 40 Spielen. Prior = Vorjahre (2/3 Vorsaison + 1/3 davor), k minimiert den Fehler beim
  Vorhersagen des Saison-Rests nach 1–30 Spielen. Gegen w = 2 sinkt der Fehler (RMSE) in jeder
  Zählkategorie, am stärksten bei STL (~25 %) und BLK (~27 %), bei PTS ~9 %.
- Die Consensus ist ein besserer Prior als die Vorjahre → die k sind eher vorsichtig (Saison zählt
  etwas früh). Alle k gemeinsam skalieren: `--kscale=1.3`.
- Minuten fließen jetzt auch ein (k = 4: Rollenwechsel zeigen sich schnell).
- FG%/FT% über Versuche: `(Proj-% · 300 + FGM) / (300 + FGA)`, Makes = Quote × gemischte Versuche.
- Spieler ohne Projection (Two-Way, Garbage Time): dieselbe Dämpfung Richtung 0 (Liga-Quote) –
  ein Spiel mit 3 Minuten macht keinen Stammspieler.
- Echte Stats werden der Projection über den normalisierten Namen zugeordnet (Diakritika, Jr.).

### xStats (seit 21.10.2026, wöchentlich)

Josh Lloyds xStats (joshlloydfantasy.com/research/xstats-method) messen, was ein Spieler „hätte
liefern sollen“: xSTL = a·MIN + c·Deflections, xTO = Touches · Liga-TO/Touch, x3PM/xFGM = Wurfversuche
je Zone × Liga-Quote der Zone. `data/xstats-season.js` (Saison-Summen bis Stand) ersetzt den echten
Wert bis zu diesem Stand ganz (STL) bzw. zur Hälfte (TO, 3PM, FGM); spätere Spiele zählen normal.

| | STL | TO | 3PM | FG% |
|---|---|---|---|---|
| mit xStats | x allein, k 10 | Mix, k 7 | Mix, k 7 | Mix, 140 Versuche |
| Fehler (RMSE) vs. ohne | ≈ −7 % | ≈ −5 % | ≈ −3 % | ≈ −5 % |

Backtest 2023–2026 (stats.nba.com, 2.730 Fälle). PTS/REB/AST/BLK gewinnen < 2 % → nicht genutzt.
Spieler ohne x-Werte und Dateien einer anderen Saison: alte k. Live-Zeilen mit x tragen `xStats:true`.

**Zwei Quellen (seit 22.10.2026):**
- **STL, TO:** `data/xstats-season.js`, wöchentlich (Montagslauf, nba.com über den Claude-Browser –
  Deflections und Touches gibt es nur dort).
- **3PM, FG%:** `data/xstats-pbp.js`, täglich im nba-sync aus den Play-by-Play-Dateien von
  **Ramiro Bentes** ([github.com/ramirobentes/nba_data](https://github.com/ramirobentes/nba_data), R-Paket
  [nbadatar](https://github.com/ramirobentes/nbadatar)). Das ist sein Projekt, nicht unseres: wir lesen nur
  die frei veröffentlichten Release-Dateien. Die liegen auf GitHub, deshalb gehen sie – anders als
  stats.nba.com – auch aus GitHub Actions. Zonen nur über die Distanz (3PT < 23,6 ft = Ecke; 2PT < 4 ft RA,
  < 14 ft Paint, sonst Mid-Range), Liga-Quote = laufende Saison, anfangs Richtung Vorsaison gedämpft.
  Abgleich mit nba.com (20.10.2026): x3PM r = 0,987, xFGM r = 0,997. Fehlt die Datei, nimmt der Build
  die wöchentlichen 3PM/FGM-Werte.
- Hinweis auf der Projections-Seite („Quellen & Dank“) nennt beide Quellen ausdrücklich als fremd.

## Wöchentliches Quellen-Update (montags, seit 21.10.2026)

1. **Hashtag:** `hashtagbasketball.com/import-v4/fantasy-basketball-projections` (Login im Claude-Browser),
   Anzeige „All“ (Wert 900), „Rest of Season Projections“ der laufenden Saison (vor dem Start die der kommenden;
   die 2026-27 im Auftrag ist nur das Beispiel vom Anfang). Tabelle `ContentPlaceHolder1_GridView1`.
2. **BBM:** `basketballmonster.com/projections.aspx` (Login im Claude-Browser), Projection Source
   **Combined**, Player Filter **All Players**, Per Game Stats. Tabelle `table.modern-stats-table`,
   Spalten Name/Team/Pos/g/m/g/p/g/3/g/r/g/a/g/s/g/b/g/fg%/fga/g/ft%/fta/g/to/g; Zeilen mit 0 Min weglassen.
3. Beide als JSON im Format von `replace-consensus-source.js` speichern (Prozente 0–100), dann
   `node sports/nba/scripts/update-projection-sources.js --bbm=bbm.json --hashtag=hashtag.json`.
   Bricht ab, wenn eine Quelle < 300 Spieler hat (falscher Filter).
4. Gewaivte Spieler ohne neues Team in `consensus-exclude.txt` eintragen (und in `tools/usm.js` STATUS).
5. **xStats:** im Claude-Browser `www.nba.com` öffnen (stats.nba.com blockt Cloud-IPs), Inhalt von
   `scripts/xstats-browser.js` ausführen, dann `await window.__xstats('2026-27', '10/20/2026', '<letzter Spieltag MM/DD/YYYY>')`.
   Saison und Start korrigiert das Skript selbst, wenn sie nicht mehr zum Kalender passen.
   `window.__xs.text` in eine Datei schreiben und
   `node sports/nba/scripts/import-xstats.js xs.txt --through=YYYY-MM-DD`, danach
   `node scripts/build-live-projections.js --league=nba` (in `sports/nba`).
6. Committen; Dynasty Live/Team Analytics ziehen im nächsten Liga-Sync nach.


## PbP-Insights (seit 23.10.2026)

Alles aus dem Play-by-Play von **Ramiro Bentes** ([nba_data](https://github.com/ramirobentes/nba_data),
fremdes Projekt). `scripts/pbp_lib.py` baut daraus Box Scores – gegen die ESPN-CSVs geprüft:
PTS/REB/AST/STL/BLK/TO/3PM/FG/FT bei allen 304 Spielern der ersten zwei Spieltage exakt, Minuten ±0,25.
Formate: ab 2022-23 Blocker/Stealer in `player2`, davor in `player3`; 2017-18 bis 2021-22 fehlen
Blocks im Play-by-Play ganz.

**Ablauf im nba-sync:** `pbp-gate.py` (nur Standardbibliothek) prüft per HEAD, ob die Datei neu ist.
Nur dann `actions/setup-python` + pandas/pyarrow und `xstats-pbp.py` + `build-pbp-insights.py`
(System-Python auf dem Runner stürzte mit pip-pyarrow ab, Exit 139). Vorsaison-Werte (Team-Profile,
On/Off-Paare, B2B-Historie aus zwei Saisons) liegen in `scripts/data/pbp-prior-<Saison>.json` und werden
nur gebaut, wenn die Datei fehlt (neue Saison → einfach löschen bzw. entsteht automatisch).

### Backtests (Scripts lagen in der Session-Scratchpad, Ergebnisse hier)

| Idee | Ergebnis | Umgesetzt |
|---|---|---|
| Garbage-Time-Stats abwerten (Gewicht 0–1, Rest durch Vorjahres-Garbage ersetzt) | alle Kategorien < 0,5 %, bei Bankspielern sogar schlechter | **nein**, nur Info (Rollen-Radar „Garbage“) |
| Minuten-Trend: letzte 3 Spiele | nächste 10 Spiele: MIN −3,6 %, REB −2,9 %, PTS −1,7 % (β 0,3); Saison-Rest: −1 bis −2 % (β 0,2) | Live Projections β 0,2, Rollen-Radar „Trend 10“ β 0,3 |
| Starts, Crunchtime als Rollen-Signal | darüber hinaus &lt; 0,5 % | nur Info (NEU S5, 🔥) |
| Wer profitiert, wenn X fehlt (2.121 Paare, 2. Saisonhälfte) | reine On/Off-Verteilung überschätzt (Steigung 0,23); Modell Δ = 3,41 + 0,093·OnOff − 0,229·Y-Min + 0,137·X-Min: Fehler 5,64 → 4,56 (−19 %); Raten ohne X gedämpft mit 600 Min. am besten | Seite „Wer profitiert?“, Waiver 🩹 |
| Pace + Gegner-Faktor je Spiel | −0,2 bis −0,4 % je Spiel (Einzelspiel streut stark), aber jede Kategorie gleiche Richtung | Matchup-Planer (abschaltbar) |
| Blowouts | P(≥ 20) 14 % bei gleich starken Teams, 30 % bei großem Gefälle; Starter ≥ 30 Min. dann −4,8 Min. | Matchup-Planer |
| Back-to-backs | Stammspieler fehlen am 2. Abend 21 % statt 15 %; Extra-Quote hält sich (r 0,31) | Matchup-Planer (erwartete Spiele), Seite |
| Wurfprofil (Ring, 3PA, FT-Rate, ohne Assist) → Dynasty-Ausbruch (1.411 junge Spieler 2013–2025) | kein Gewinn über Wert/Minuten/Alter | **nein**, nur Info |
