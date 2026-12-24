// ============================================================
//  Flow-Chart Football (Foodball + DOPE): Inhalt für core/flow.js
// ============================================================
//  Quelle → Daten → Berechnung. Die Seiten hängt core/flow.js selbst an.
//  jobs = Workflow-Dateien, checks = Prüfungen aus automation/waechter.js.
//  Neue Datendatei: in files der passenden Karte eintragen, dann stimmen die Linien.
// ============================================================

MFHFB.flow.define('nfl', league => {
  if (!['bwp', 'dope'].includes(league.key)) return null;
  const bwp = league.key === 'bwp', lg = league.key, app = bwp ? 'ESPN' : 'Sleeper';
  const live = [bwp ? 'bwp-live' : 'dope-sync'], scores = [bwp ? 'bwp-sync' : 'dope-sync'];
  const h2 = 'alle 2 Stunden', h12 = '9 und 21 Uhr', res = bwp ? h12 : h2;
  return {
    nodes: [
      // ---------- Quellen ----------
      { id: 'q-liga', stage: 'source', icon: '📱', title: `${app}-Liga`, jobs: live, every: bwp ? 'Kader und Trades alle 2 Stunden, Ergebnisse 9 und 21 Uhr' : h2,
        text: bwp ? 'Kader, Aufstellungen, Trades, Ergebnisse, Spielerpunkte, Draft und Keeper direkt aus unserer Liga.' : 'Kader, Aufstellungen, Trades, Picks, Ergebnisse und Playoff-Baum direkt aus unserer Liga.' },
      { id: 'q-proj', stage: 'source', icon: '🎯', title: 'Projektions-Quellen', jobs: live, every: h2, checks: [`${lg}-quellen`],
        text: 'Sleeper und ESPN liefern für jede restliche Woche eine Erwartung je Spieler, umgerechnet auf unser Scoring. Fällt eine Quelle aus, rechnet die andere allein weiter.' },
      { id: 'q-nfl', stage: 'source', icon: '🏟️', title: 'NFL-Daten', jobs: ['nfl-sync'], every: h12, text: 'nflverse und ESPN: jeder Spielzug, Snaps, Verletzungen, Spielplan und Wettlinien.' },
      { id: 'q-werte', stage: 'source', icon: '💱', title: 'Trade-Seiten', jobs: ['nfl-trade-values'], every: 'dienstags', text: 'KeepTradeCut, FantasyCalc, Dynasty Daddy, RosterAudit, FantasyPros, Draft Sharks und DynastyProcess.' },
      { id: 'q-college', stage: 'source', icon: '🎓', title: 'College-Daten', jobs: ['nfl-college-scouting'], checks: ['nfl-college'], every: 'täglich 10 Uhr, solange gespielt wird, sonst dienstags; Draft-Boards dienstags', text: 'Statistiken, Recruiting, Testwerte und öffentliche Draft-Boards.' },
      { id: 'q-hand', stage: 'source', icon: '✍️', title: 'Vom Commish', checks: ['eintraege'], every: 'wenn sich etwas ändert', text: bwp ? 'Beiträge, Verwarnungen, Regeln, Picks in Trades und Trades in der Offseason. Davon weiß ESPN nichts, der Commish trägt es am Handy ein (✍️ Eintragen).' : 'Beiträge, Verwarnungen und Regeln. Davon weiß Sleeper nichts, der Commish trägt es am Handy ein (✍️ Eintragen).' },
      { id: 'q-modell', stage: 'source', icon: '🤖', title: 'NFL-Modell', every: 'beim Öffnen der Seite', text: 'Fremdes Vorhersage-Modell für NFL-Spiele (hike2vec), nur für den Pick\'em-Helfer.' },
      // ---------- Daten ----------
      { id: 'd-kader', stage: 'data', icon: '👥', title: 'Kader', from: ['q-liga'], files: ['rosters-live'], jobs: live, checks: [`${lg}-kader`, `${lg}-saison`], every: h2, text: 'Wer gehört wem, wer startet, wer ist verletzt oder auf IR. Wer nirgends steht, ist frei.' },
      { id: 'd-trades', stage: 'data', icon: '🔄', title: 'Trades & Picks', from: bwp ? ['q-liga', 'q-hand'] : ['q-liga'], files: ['trades', 'trades-auto', 'trades-archive', 'trades-history', 'draft'], jobs: live, every: h2,
        text: bwp ? 'Trades erkennt der Abruf am Kaderwechsel. Dazu die Picks der nächsten drei Jahre und das Draft Board.' : 'Jeder Trade und jeder Pick der nächsten drei Jahre, dazu das Draft Board.' },
      { id: 'd-ergebnisse', stage: 'data', icon: '📅', title: 'Ergebnisse', from: ['q-liga'], files: ['weekly-scores', 'schedule', 'playoff-scores', 'league-info', 'position-points'], jobs: scores, checks: [`${lg}-ergebnisse`], every: res, text: 'Wochenpunkte, Paarungen und Playoff-Spiele. Daraus entstehen Tabelle und Rolling Rankings.' },
      { id: 'd-statistik', stage: 'data', icon: '📊', title: 'Spielerpunkte', from: ['q-liga'], files: ['player-stats'], jobs: scores, checks: [`${lg}-statistik`], every: res, text: 'Punkte jedes Spielers in jeder Woche, mit unserem Scoring.' },
      { id: 'd-proj', stage: 'data', icon: '🔮', title: 'Projektionen', from: ['q-proj'], files: ['projections'], jobs: live, checks: [`${lg}-projektionen`], every: h2,
        text: 'Mittel aus beiden Quellen für jede restliche Woche. Dazu das aktuelle Niveau pro Spiel: halb Form der Saison, halb Projektionen der letzten Wochen. Wer ausfällt, steht auf 0.' },
      { id: 'd-advantage', stage: 'data', icon: '⚔️', title: 'Matchup Advantage', from: ['q-nfl'], files: ['matchup-advantage'], jobs: ['nfl-sync'], checks: ['nfl-advantage'], every: h12, text: 'Wie viele Punkte jede Defense je Position zulässt, dazu Spielplan und Wettlinien.' },
      { id: 'd-nfl', stage: 'data', icon: '🏈', title: 'NFL-Teams', from: ['q-nfl'], files: ['nfl-power-rankings', 'nfl-power-score'], jobs: ['nfl-sync'], checks: ['nfl-power', 'nfl-tabelle'], every: h12, text: 'NFL-Tabelle und Power Score aus sechs Kategorien.' },
      { id: 'd-rollen', stage: 'data', icon: '🔎', title: 'Rollen & Stil', from: ['q-nfl'], files: ['opportunity', 'air-yards', 'player-dna', 'player-style'], jobs: ['nfl-sync'], checks: ['nfl-opportunity', 'nfl-airyards', 'nfl-dna', 'nfl-style', 'nfl-namen'], every: h12, text: 'Snaps, Target-Anteil, Air Yards und Spielweise. Grundlage für Opportunity Radar, Rookie-Ampel und Player DNA.' },
      { id: 'd-werte', stage: 'data', icon: '⚖️', title: 'Trade-Werte', from: ['q-werte'], files: ['trade-values'], jobs: ['nfl-trade-values'], checks: ['nfl-werte'], every: 'dienstags', text: 'Mittel aus sieben Seiten auf einer gemeinsamen Skala. Bewegt sich eine Seite wochenlang nicht, zählt sie nicht mit.' },
      { id: 'd-college', stage: 'data', icon: '🧒', title: 'Prospects', from: ['q-college'], files: ['college-scouting', 'prospect-recruit', 'college-gamelog'], jobs: ['nfl-college-scouting'], checks: ['nfl-college', 'nfl-konsens'], every: 'täglich 10 Uhr, solange gespielt wird, sonst dienstags', text: 'Produktion, Alter, Recruiting und Draft-Boards je Jahrgang, mit Risiko-Flaggen.' },
      { id: 'd-liga', stage: 'data', icon: '📒', title: 'Beiträge & Regeln', from: ['q-hand'], files: ['league-dues', 'rulebook', 'league-history'], text: 'Wer bezahlt hat, was gilt und was früher war.' },
      // ---------- Berechnung ----------
      { id: 'r-win', stage: 'calc', icon: '🎲', title: 'Siegchance', from: ['d-kader', 'd-proj', 'd-statistik'], text: '70 % Projektion dieser Woche, 30 % aktuelles Niveau, für die gesetzte oder die beste Aufstellung. Aus der üblichen Streuung je Spieler wird die Prozentzahl.' },
      { id: 'r-snap', stage: 'calc', icon: '📸', title: 'Vorab-Stand', from: ['r-win'], files: ['matchup-snapshots'], jobs: live, checks: [`${lg}-snapshot`], every: 'mittwochs vor dem ersten Kickoff', text: 'Hält fest, was vor der Woche erwartet wurde. Danach zeigt die Matchup-Seite Projektion gegen Ergebnis.' },
      { id: 'r-po', stage: 'calc', icon: '🏆', title: 'Playoff-Rechner', from: ['d-ergebnisse'], text: 'Rechnet alle offenen Ausgänge durch: Wer ist sicher, wer ist raus, welcher Platz steht fest? In den Playoffs führt er den Turnierbaum.' },
      { id: 'r-check', stage: 'calc', icon: '🩺', title: 'Aufstellungs-Check', from: ['d-kader', 'd-advantage', 'r-po'], files: ['lineup-check'], jobs: live, checks: [`${lg}-aufstellung`], every: 'alle 2 Stunden, sonntags auch um 18 Uhr', text: 'Leerer Startplatz, Bye, Out, IR oder gesperrt? Gibt es etwas, bekommt der Commish donnerstags um 18:30 Uhr und zur Auswertung dienstags um 10 Uhr eine Mail.' },
      { id: 'r-maxpf', stage: 'calc', icon: '📐', title: 'Max PF', from: ['q-liga'], files: ['max-pf'], jobs: scores, checks: [`${lg}-maxpf`], every: res, text: `Punkte der besten möglichen Aufstellung jeder Woche. ${bwp ? 'Entscheidet ab 2028 über die Draft-Reihenfolge.' : 'Entscheidet über die Draft-Reihenfolge.'}` },
      { id: 'r-picks', stage: 'calc', icon: '🎟️', title: 'Pick-Werte', from: ['d-trades', 'r-po', 'r-maxpf', 'd-werte'], text: 'Welcher Platz wird aus welchem Pick? Steht er fest, zählt der genaue Platz, sonst die Spanne. Der Wert kommt aus den Trade-Seiten.' },
      { id: 'r-power', stage: 'calc', icon: '⚡', title: 'Fantasy Power Score', from: ['q-liga', 'd-ergebnisse'], files: ['fantasy-power-score'], jobs: scores, checks: [`${lg}-power`], every: res, text: 'Rang in sechs Kategorien: Punkte, Gegenpunkte, QB, RB, WR und TE.' },
      { id: 'r-dyn', stage: 'calc', icon: '👑', title: 'Dynasty-Ranglisten', from: ['d-werte'], files: ['dynasty-board', 'dynasty-rolling'], every: 'Start und Ende der Regular Season', text: 'Board und Verlauf aus denselben Trade-Werten, mit zwei Ständen pro Saison.' },
      { id: 'r-archiv', stage: 'calc', icon: '🗄️', title: 'Archiv', from: ['q-liga', 'd-ergebnisse'], files: ['history-archive', 'season-history-standings'], jobs: [`${lg}-archive`], every: 'mittwochs', text: 'Fertige Saisons mit Tabelle, Playoffs und Meister. Kommt nach dem Finale von selbst dazu.' },
      { id: 'r-modelle', stage: 'calc', icon: '🧮', title: 'College-Modelle', from: ['d-college', 'q-nfl'], files: ['prospect-comp', 'prospect-draft-model', 'rookie-draft-curve'], jobs: ['nfl-college-scouting'], checks: ['nfl-modelle'], every: 'einmal im Jahr', text: 'Comps, Draft Range und Rookie-Kurve lernen jedes Jahr einen Jahrgang dazu: im Januar nach der NFL-Saison, nach dem NFL Draft und im August.' },
      { id: 'r-status', stage: 'calc', icon: '📡', title: 'Status Report', from: ['q-liga', 'q-proj'], jobs: ['bwp-live'], checks: ['bwp-report', 'bwp-report-ligen'], every: h2, text: 'Alle Teams von Bear Down und TeamBeermode bei ESPN und Sleeper, mit Ausfällen in der Startaufstellung.' },
    ],
    // Was Seiten selbst rechnen (steht nicht in ihren Datendateien)
    uses: {
      home: ['r-win', 'r-po'], matchups: ['r-win', 'r-po'], scenarios: ['r-po'], kadercheck: ['r-picks'], teams: ['r-picks'], draftboard: ['r-picks'], futurepicks: ['r-picks'],
      trade: ['r-picks'], tradehistory: ['r-picks'], leaguehistory: ['r-po'], pickem: ['q-modell'], waiver: ['r-po'], collegescouting: ['r-modelle'], statusreport: ['r-status', 'd-advantage'],
    },
    only: { erklaerung: ['d-liga'] },
    next: [
      ...(bwp ? [['bwp-live', 'Kader, Trades, Projektionen'], ['bwp-sync', 'Ergebnisse, Statistiken, Max PF']] : [['dope-sync', 'Kader, Trades, Ergebnisse, Projektionen']]),
      ['nfl-sync', 'NFL-Daten'], ['nfl-college-scouting', 'College-Zahlen', 'nfl-college'], ['aufstellung-mail', 'Aufstellungs-Check an den Commish'], ['nfl-trade-values', 'Trade-Werte'],
    ],
    notes: [
      ['🛎️ Wächter', 'Prüft rund stündlich, ob alle Läufe und Daten aktuell sind, und startet Hängengebliebenes neu. Nur wenn das nicht hilft, bekommt der Commish eine Mail mit Anleitung.'],
      ['🔁 Neue Saison', `Sobald die Liga bei ${app} für die nächste Saison ${bwp ? 'aktiviert' : 'verlängert'} ist, stellt sich alles von selbst um. Tabelle, Max PF und Statistiken der alten Saison bleiben stehen, bis Woche 1 gespielt ist.`],
      ['🪪 Ein Spieler, viele Schreibweisen', 'Kenneth oder Ken Walker, mit oder ohne III, Hollywood oder Marquise Brown: Jede Quelle schreibt anders. Der Hub erkennt sie als dieselbe Person und sucht zweimal am Tag nach neuen Varianten. Unklare Fälle meldet er hier.'],
      ['☁️ Wo läuft das?', 'Auf GitHub, nach festem Zeitplan. Es braucht dafür weder einen Rechner noch eine KI.'],
    ],
  };
});
