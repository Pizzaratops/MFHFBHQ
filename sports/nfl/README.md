# NFL — sportweite Daten & Syncs

Alles hier gilt für **jede** NFL-Liga im Hub (BWP, DOPE, künftige). Tools fordern
diese Dateien mit `sport:<datei>` an (siehe `core/data.js`, `js/leagues.js` → `SPORT_DATA`).

| Datei (`data/`) | Script (`scripts/`) | Workflow | Nutzt |
|---|---|---|---|
| nfl-power-rankings.js | sync-espn-nfl-standings.js | nfl-sync.yml | Power Rankings, NFL Teams |
| nfl-power-score.js | sync-nfl-power-score.js | nfl-sync.yml | NFL Teams (Power Score) |
| matchup-advantage.js | sync-matchup-advantage.js | nfl-sync.yml | Matchup Advantage, Badges, Countdown, Waiver-Board |
| player-dna.js | sync-player-dna.js | nfl-sync.yml | Player DNA |
| air-yards.js | sync-air-yards.js | nfl-sync.yml | Player DNA |
| player-style.js | sync-player-style.js | nfl-sync.yml | Player DNA |
| opportunity.js | build-opportunity.js | nfl-sync.yml | Opportunity Radar, Rookie-Ampel, Waiver-Board |
| trade-values.js | sync-trade-values.js | nfl-trade-values.yml (dienstags) | Trade Analyzer, Trade History, Teams, Kader-Check, Waiver-Board |
| dynasty-board.js, dynasty-rolling.js | snapshot-dynasty.js | nfl-trade-values.yml (Start/Ende Regular Season) | Dynasty Board, Verlauf, Team-Schnitt |
| prospect-board.js | sync-prospect-board.js | nfl-college-scouting.yml (dienstags) | College Scouting: Konsens |
| college-scouting.js | sync-college-scouting.js (Secret `CFBD_API_KEY`) | nfl-college-scouting.yml | College Scouting |
| nfl-draft-athletic-profiles.js | build-nfl-draft-athletic-profiles.js | nfl-college-scouting.yml | (Zwischenstufe) |
| prospect-comp.js | build-prospect-comp.py (über college-models.js) | nfl-college-scouting.yml (einmal im Jahr, ab 15. Januar) | College Scouting: 🏈 NFL Comps |
| prospect-draft-model.js | build-prospect-draft-model.py (über college-models.js) | nfl-college-scouting.yml (einmal im Jahr, nach dem NFL Draft) | College Scouting: 📈 Draft Range |
| rookie-draft-curve.js | build-rookie-draft-curve.py (über college-models.js) | nfl-college-scouting.yml (einmal im Jahr, ab 5. August) | College Scouting: 📈 Draft Range |
| draft-capital-curve.js | build-draft-capital-curve.js | – (einmalig, bei Bedarf lokal) | Athletic Profiles |

Scripts lokal starten: `node sports/nfl/scripts/<script>.js` (aus dem Repo-Root).
Sie schreiben nach `sports/nfl/data/` und nutzen nur Node-Bordmittel.
Umgezogen aus Bear-Witch-Project-HQ am 29.09.2026 (Pfade unverändert relativ,
einzige Änderung: `sync-player-dna.js` bestimmt die Saison selbst statt aus
`js/espn-sync.js`; Override weiter per `DNA_SEASON`).

## Automatik (seit 22.12.2026)

Foodball und DOPE laufen ohne Zutun. Drei Teile gehören zusammen:

- **Projektionen** (`sync-projections.js bwp|dope`, alle 2 Stunden): Die eine Stelle, aus der alle
  Seiten ihre Erwartung nehmen, gelesen über `MFHFB.nflMatchupEngine.projections()`. Geprüft in
  `BACKTEST-2026.md`, Abschnitt 3. `snapshot-matchups.js` sichert mittwochs den Vorab-Stand.
- **Saisonwechsel** (`roll-season.js bwp|dope`, erster Schritt in `bwp-live.yml` und `dope-sync.yml`):
  Erkennt die neue Saison (ESPN) bzw. die verlängerte Liga (Sleeper) und stellt Saison und Liga-ID um.
  Alle Skripte lesen beides aus der Liga-Konfiguration, nirgends stehen eigene Konstanten.
- **College Scouting** (`nfl-college-scouting.yml`, täglich 10 Uhr): Die laufenden College-Zahlen kommen
  jeden Tag, auch aus Bowls und Playoffs. Die neue College-Saison gilt ab den ersten Zahlen Ende August,
  der neue Draft-Jahrgang, sobald nflverse den Draft hat (`meta.currentSeason`, `meta.nextDraft`).
  Die Modelle dahinter rechnen sich einmal im Jahr selbst neu (`college-models.js`), mit Vergleich gegen
  den alten Stand. Von Hand: Workflow starten mit Haken „modelle“.
- **Wächter** (`automation/waechter.js`, rund stündlich): Prüft Läufe, Daten, Website und Taktgeber,
  startet Hängengebliebenes neu und öffnet ein Issue mit Anleitung, wenn ein Mensch ran muss.
  Stand: Branch `status`, `status.json`.

Zu sehen ist das alles auf der Startseite beider Ligen unter „Unter der Haube“
(`core/flow.js`, Inhalt in `sports/nfl/flow.js`).

## Eine Quelle pro Spieler (seit 15.10.2026)

Wie bei der NBA liegt alles, was zu einem **Spieler** gehört und nicht vom Liga-Scoring
abhängt, EINMAL unter `sports/nfl/data/`: Player DNA, Opportunity, Air Yards, Player Style,
Matchup Advantage, NFL Power, College Scouting und jetzt auch **Dynasty-Board**,
**Dynasty-Verlauf** und **Trade-Values** (vorher identische Kopien in BWP und DOPE).

**Trade-Values** kommen jeden Dienstag neu (`sync-trade-values.js`, Mix aus 7 Quellen).
**Board und Verlauf** bekommen aus demselben Mix genau zwei Stände pro Saison: Start und Ende
der Regular Season (`snapshot-dynasty.js`, läuft im selben Workflow `nfl-trade-values.yml`).

Bewusst **pro Liga** bleiben: `player-stats.js` und `projections.js` (Punkte im Scoring
der jeweiligen Liga, Quelle ESPN bzw. Sleeper), Kader, Teams, Weekly Scores, Spielplan,
Snapshots, Picks, Trades, Beiträge, Fantasy Power Score.
