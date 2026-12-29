// ============================================================
//  Flow-Chart Basketball: Inhalt für core/flow.js (23.12.2026)
// ============================================================
//  Taco Tuesday, Funkytown, Banana Boat Crew und US-Manager.
//  Quelle → Daten → Berechnung. Die Seiten hängt core/flow.js selbst an.
//  jobs = Läufe, checks = Prüfungen, beides aus automation/waechter.js.
//  Neue Datendatei: in files der passenden Karte eintragen, dann stimmen die Linien.
//  Weitere NBA-Liga: Funktion in LIGEN ergänzen und im Wächter leagues.
// ============================================================

(function () {
  const NBA = ['nba-sync'], h1 = 'jede Stunde', SUN_PROJ = [{ bd: [7], bh: [20], min: 37 }], SN = MFHFB.nbaSeason;

  // ---------- Karten, die mehrere Ligen haben ----------
  const CARDS = {
    // Quellen
    'q-spiele': { stage: 'source', icon: '🏀', title: 'NBA-Spiele', jobs: NBA, every: h1, text: 'Box Scores jedes Spiels und die Kader aller NBA-Teams von ESPN, dazu Bilanzen und Ratings der NBA-Teams von sportsdataverse.' },
    'q-pbp': { stage: 'source', icon: '🎬', title: 'Play-by-Play', checks: ['nba-pbp'], every: 'einmal am Tag, meist mittags', text: 'Jeder Ballbesitz der Saison, aufbereitet von Ramiro Bentes (nba_data auf GitHub).' },
    'q-proj': { stage: 'source', icon: '🎯', title: 'Projektions-Seiten', checks: ['nba-projektionen'], plan: SUN_PROJ, every: 'sonntags, mit Claude', text: 'Basketball Monster und Hashtag Basketball, dazu die xStats von Josh Lloyd. Die Seiten verlangen ein Login, deshalb holt Claude die Werte einmal pro Woche über den Browser. Der einzige Schritt, der nicht ganz von allein läuft.' },
    // Daten
    'd-box': { stage: 'data', icon: '🔴', title: 'Box Scores', from: ['q-spiele'], files: ['livescores-daily', 'livescores-boxscores'], jobs: NBA, checks: ['nba-boxscores'], every: h1, text: 'Jede Statline von gestern und heute, für jeden Spieler mit Tageswert.' },
    'd-saison': { stage: 'data', icon: '📊', title: 'Saison-Stats', from: ['q-spiele'], files: ['livescores-season', 'livescores-aggregate'], jobs: NBA, checks: ['nba-saison'], every: h1, text: 'Schnitte für 7 Tage, 30 Tage und die ganze Saison, mit Rang über alle Kategorien.' },
    'd-vorher': { stage: 'data', icon: '🌱', title: 'Vorsaison & Preseason', from: ['q-spiele'], files: ['last-season-stats-' + SN.tag(SN.last()), 'offseason-rankings', 'preseason-score', 'rolling-rankings'], checks: ['nba-vorsaison'], every: 'abgeschlossen', text: 'Werte der letzten Saison, Summer League und Preseason. Zählen umso weniger, je länger die Saison läuft.' },
    'd-proj': { stage: 'data', icon: '🔮', title: 'Projektionen', from: ['q-proj'], files: ['projections-consensus'], checks: ['nba-projektionen'], every: 'sonntags', text: 'Mittel aus beiden Seiten für den Rest der Saison.' },
    'd-rollen': { stage: 'data', icon: '🔬', title: 'Rollen & Profiteure', from: ['q-pbp'], files: ['pbp-insights'], jobs: NBA, checks: ['nba-pbp'], every: 'einmal am Tag', text: 'Wer bekommt mehr Minuten, wer profitiert von einem Ausfall, wie schnell spielt ein Team?' },
    'd-teams': { stage: 'data', icon: '🏟️', title: 'NBA-Teams', from: ['q-spiele'], files: ['nba-power-rankings', 'nba-power-score'], jobs: NBA, checks: ['nba-teams'], plan: [{ bh: [9, 21] }], every: '9 und 21 Uhr', text: 'Bilanz, Offensive und Defensive Rating aller 30 Teams je Matchup-Woche.' },
    // Berechnung
    'r-live': { stage: 'calc', icon: '📈', title: 'Live Projections', from: ['d-proj', 'd-saison', 'd-rollen'], files: ['live-projections'], jobs: NBA, checks: ['nba-live', 'nba-namen'], every: h1, text: 'Projektion plus echte Spiele. Bei Minuten und Punkten zählt die Saison schnell, bei Steals und Blocks erst nach vielen Spielen. So wird aus einem heißen Abend kein neuer Star.' },
    'r-planer': { stage: 'calc', icon: '⚔️', title: 'Matchup-Prognose', from: ['d-kader', 'r-live', 'd-vorher'], text: 'Erwartete Spiele mal Stats je Spieler, dazu die übliche Streuung: Daraus wird für jede Kategorie eine Siegchance. Den Spielplan holt der Browser frisch von ESPN.' },
    'r-rumble': { stage: 'calc', icon: '👊', title: 'Royal Rumble', from: ['d-wochen'], text: 'Jedes Team gegen jedes andere in derselben Woche, alle neun Kategorien. Zeigt, wer wirklich stark war und wer nur Glück mit dem Gegner hatte.' },
    'r-rolling': { stage: 'calc', icon: '📉', title: 'Rolling Rankings', from: ['d-saison'], files: SN.archive().filter(y => y > 2025).map(y => 'rolling-rankings-' + SN.tag(y)), jobs: NBA, every: h1, text: 'Der Rang jedes Spielers Woche für Woche und Monat für Monat.' },
  };
  const card = (id, x) => ({ id, ...CARDS[id], ...x }); // x überschreibt, was in dieser Liga anders ist

  const NOTES = {
    waechter: ['🛎️ Wächter', 'Prüft rund stündlich, ob alle Läufe und Daten aktuell sind, und startet Hängengebliebenes neu. Nur wenn das nicht hilft, bekommt der Commish eine Mail mit Anleitung.'],
    ohne: ['🤖 Und ohne Claude?', 'Dann läuft alles weiter, nur die Projektionen von Basketball Monster und Hashtag bleiben stehen. Die Live Projections rechnen trotzdem jede Stunde neue Spiele ein.'],
    saison: text => ['🔁 Neue Saison', `Nach dem Finale sichert der Abruf den Endstand mit allen Kadern. ${text} Tabelle und Wochen der alten Saison bleiben stehen, bis in der neuen gespielt ist.`],
    namen: ['🪪 Ein Spieler, viele Schreibweisen', 'Dončić oder Doncic, mit oder ohne Jr., Alex oder Alexandre: Jede Quelle schreibt anders. Der Hub erkennt sie als dieselbe Person und sucht jede Stunde nach neuen Varianten. Unklare Fälle meldet er hier.'],
    wo: ['☁️ Wo läuft das?', 'Auf GitHub, nach festem Zeitplan. Es braucht dafür keinen Rechner.'],
  };
  const NEXT_PROJ = [SUN_PROJ, 'Projektionen (holt Claude)'], NEXT_TEAMS = [[{ bh: [9, 21] }], 'NBA-Teams'];

  // ---------- 🌮 Taco Tuesday ----------
  function tthq() {
    const liga = ['tthq-sync'];
    return {
      nodes: [
        // ---------- Quellen ----------
        { id: 'q-liga', stage: 'source', icon: '📱', title: 'ESPN-Liga', jobs: liga, every: h1, text: 'Kader, Trades, Wochen-Ergebnisse und Draft direkt aus unserer Liga.' },
        card('q-spiele'), card('q-pbp'), card('q-proj'),
        { id: 'q-listen', stage: 'source', icon: '👑', title: 'Dynasty-Listen', jobs: ['tthq-hashtag'], checks: ['tthq-listen'], every: 'Hashtag montags, die anderen, sobald es eine neue Datei gibt', text: 'Hashtag Basketball, Matt Lawson und die Liste von MFHFB. Der Dynasty-Rang ist ihr Mittel.' },
        { id: 'q-impact', stage: 'source', icon: '📏', title: 'OpenRAPM', jobs: ['nba-openrapm'], every: '14 und 20 Uhr', text: 'Wie viel besser ist ein Team mit diesem Spieler auf dem Feld? Zusatzinfo in den Dynasty Rankings, verändert keine Ränge.' },
        { id: 'q-boards', stage: 'source', icon: '🎓', title: 'Draft-Boards & College', jobs: ['nba-prospect-board'], checks: ['nba-college'], every: 'College viermal am Tag, Boards dienstags', text: 'Barttorvik für College-Statistiken, Tankathon, ESPN und CBS für das Konsens-Board, EuroLeague und NBL für internationale Talente.' },
        { id: 'q-hand', stage: 'source', icon: '✍️', title: 'Vom Commish', every: 'wenn sich etwas ändert', text: 'Pick-Trades, unser Live Draft und die Endstände alter Saisons. Davon weiß ESPN nichts.' },
        // ---------- Daten ----------
        { id: 'd-kader', stage: 'data', icon: '👥', title: 'Kader', from: ['q-liga'], files: ['rosters-live'], jobs: liga, checks: ['tthq-kader', 'tthq-saison'], every: h1, text: 'Wer gehört wem? Wer nirgends steht, ist frei. Fast jede Seite zeigt damit, zu welchem Team ein Spieler gehört.' },
        { id: 'd-trades', stage: 'data', icon: '🔄', title: 'Trades & Picks', from: ['q-liga', 'q-hand'], files: ['trade-history', 'picks', 'picks-live'], jobs: liga, every: h1, text: 'Trades erkennt der Abruf am Kaderwechsel und bewertet sie sofort. Dazu alle Picks der nächsten drei Drafts.' },
        { id: 'd-wochen', stage: 'data', icon: '📅', title: 'Ergebnisse', from: ['q-liga'], files: ['season-matchups', 'week-stats'], jobs: liga, checks: ['tthq-ergebnisse'], every: h1, text: 'Alle neun Kategorien je Team und Woche. Daraus entstehen Tabelle, Royal Rumble und All-Play.' },
        { id: 'd-draft', stage: 'data', icon: '📋', title: 'Draft Results', from: ['q-liga', 'q-hand'], files: ['draft-results-active', 'live-draft', 'live-draft-espn', 'keepers-live'], every: 'rund um den Draft', text: 'Termin, Reihenfolge, Keeper und alle Picks, wie sie bei ESPN stehen. Dazu unser Live-Draft-Board.' },
        { id: 'd-archiv', stage: 'data', icon: '🗄️', title: 'Alte Saisons', from: ['q-hand'], files: ['season-history', 'season-2021-22', 'season-2022-23', 'season-2023-24', 'season-2024-25', 'season-2025-26'], every: 'nach dem Finale', text: 'Tabellen, Kader und Endplatzierungen seit 2021/22.' },
        { id: 'd-historie', stage: 'data', icon: '🏛️', title: 'League History', from: ['q-liga'], files: ['history-archive', 'history-lineups', 'history-trades'], jobs: ['tthq-archive'], every: 'mittwochs', text: 'Alle Duelle, Drafts, Trades und Aufstellungen seit 2021/22. Daraus entstehen Rekorde, Ewige Tabelle und Season Wrapped. 2021/22 hat ESPN nie gewertet, die Ergebnisse sind aus den Spielerstats nachgerechnet.' },
        card('d-box'), card('d-saison'), card('d-vorher'), card('d-proj'), card('d-rollen'), card('d-teams'),
        { id: 'd-dynasty', stage: 'data', icon: '🏆', title: 'Dynasty-Ränge', from: ['q-listen', 'q-impact', 'q-spiele'], files: ['rankings', 'hashtag', 'dynasty-rolling', 'openrapm'], jobs: ['nba-rosters'], checks: ['tthq-dynasty', 'nba-kader'], plan: null, every: 'dreimal pro Saison: zu Beginn, zur Mitte und am Ende der Regular Season', text: 'Ein Rang je Spieler, gemischt aus allen drei Listen. Ältere Listen rücken vorher mit der Form seit ihrem Stand auf denselben Tag. Dazu der Verlauf mit drei Punkten pro Saison. Die NBA-Teams der Spieler sind immer aktuell.' },
        { id: 'd-prospects', stage: 'data', icon: '🧒', title: 'Prospects', from: ['q-boards'], files: ['college-prospects', 'bigboard-profiles', 'prospect-board-nba', 'intl-model', 'intl-stats', 'draft2026', 'draft2027', 'mock2027', 'nba-draft'], checks: ['nba-college', 'nba-board'], plan: [{ bh: [7, 10, 14, 22] }], every: 'viermal am Tag, Boards dienstags', text: 'Draft Range, Comps und NBA-Chancen der nächsten Rookies, dazu das Konsens-Board und das Rookie Big Board von MFHFB mit Profil und NBA-Projektion je Spieler.' },
        // ---------- Berechnung ----------
        card('r-live'), card('r-planer'), card('r-rumble'), card('r-rolling'),
        { id: 'r-form', stage: 'calc', icon: '🔥', title: 'Live-Form', from: ['d-dynasty', 'd-saison'], files: ['dynasty-live'], jobs: liga, every: h1, text: 'Spielt jemand deutlich besser oder schlechter als erwartet, verschiebt sich sein Dynasty-Rang um höchstens rund ein Drittel. Erst ab acht Spielen, bei Jungen stärker als bei Alten. Beim Mischen wandert das in den Rang, danach beginnt die Live-Form wieder bei null.' },
        { id: 'r-lottery', stage: 'calc', icon: '🎲', title: 'Pick-Werte', from: ['d-trades', 'd-wochen'], text: 'Spielt den Rest der Saison 1.500 Mal durch, mit unserer Lottery-Regel: Wo landet welcher Pick, und was ist er wert? Jedes weitere Jahr bis zum Draft kostet 10 %.' },
        { id: 'r-werte', stage: 'calc', icon: '⚖️', title: 'Trade-Werte', from: ['r-form', 'r-lottery'], text: 'Aus Rängen werden Punkte. Grundlage sind Matt Lawsons Tabelle und das, was Spieler auf diesem Rang seit 2004 wirklich noch gebracht haben. Ein Star zählt mehr als zwei halbe, das regelt der Star-Ausgleich.' },
        { id: 'r-waiver', stage: 'calc', icon: '🆓', title: 'Best Available', from: ['d-dynasty', 'd-saison', 'd-vorher', 'd-prospects'], files: ['best-available-board'], jobs: liga, checks: ['tthq-waiver'], every: h1, text: 'Ein Wert je Spieler aus Dynasty-Rang, laufender Saison, Vorsaison und Draft. Je mehr Spiele, desto mehr zählt die laufende Saison.' },
        { id: 'r-analytics', stage: 'calc', icon: '📐', title: 'Team Analytics', from: ['d-kader', 'r-live'], files: ['team-analytics'], jobs: liga, every: h1, text: 'Stärken und Schwächen jedes Kaders in neun Kategorien, gemessen an den besten 13 Spielern.' },
        { id: 'r-power', stage: 'calc', icon: '🕸️', title: 'Fantasy Power Score', from: ['d-kader', 'r-live', 'd-vorher'], files: ['fantasy-power-score'], jobs: liga, every: h1, text: 'Rang jedes Teams in allen neun Kategorien, wenn der heutige Kader die Saison spielen würde.' },
      ],
      // Was Seiten selbst rechnen (steht nicht in ihren Datendateien)
      uses: { home: ['r-rumble'], planner: ['r-planer', 'd-rollen'], trade: ['r-werte'], tradefinder: ['r-werte'] },
      only: { lottery: ['d-draft'] },
      main: { 'd-kader': ['teams', 'waiver', 'trade', 'tradefinder', 'livedraft'] },
      next: [
        ['tthq-sync', 'Kader, Trades, Ergebnisse, Box Scores, Live Projections'],
        NEXT_TEAMS,
        ['nba-openrapm', 'OpenRAPM'],
        [[{ bh: [7, 10, 14, 22] }], 'College-Statistiken'],
        NEXT_PROJ,
        ['tthq-hashtag', 'Hashtag-Rangliste'],
        [null, 'Dynasty-Ränge werden neu gemischt', 'tthq-dynasty'],
        ['nba-prospect-board', 'Konsens-Board'],
      ],
      notes: [NOTES.waechter, NOTES.saison('Ist die Liga bei ESPN für die nächste Saison verlängert, stellt sich alles von selbst um: Kader, Picks, Keeper und Draft-Termin. Die Reihenfolge nach der Lottery trägt der Commish bei ESPN ein.'), NOTES.ohne, NOTES.namen, NOTES.wo],
    };
  }

  // ---------- 🕺 Citizens of Funkytown ----------
  function funkytown() {
    const liga = ['funkytown-sync'];
    return {
      nodes: [
        { id: 'q-liga', stage: 'source', icon: '📱', title: 'ESPN-Liga', jobs: liga, every: h1, text: 'Kader, Wochen-Ergebnisse und Auktion direkt aus unserer Liga.' },
        card('q-spiele'), card('q-pbp'), card('q-proj'),
        { id: 'q-hand', stage: 'source', icon: '✍️', title: 'Von Hand', every: 'wenn sich etwas ändert', text: 'Liga-Beiträge und die Auswertung der letzten Auktionen.' },
        { id: 'd-kader', stage: 'data', icon: '👥', title: 'Kader', from: ['q-liga'], files: ['rosters-live'], jobs: liga, checks: ['funkytown-kader', 'funkytown-saison'], every: h1, text: 'Wer gehört wem? Wer nirgends steht, ist frei. Fast jede Seite zeigt damit, zu welchem Team ein Spieler gehört.' },
        { id: 'd-wochen', stage: 'data', icon: '📅', title: 'Ergebnisse', from: ['q-liga'], files: ['season-matchups', 'week-stats'], jobs: liga, checks: ['funkytown-ergebnisse'], every: h1, text: 'Alle neun Kategorien je Team und Woche. Daraus entstehen Tabelle, Royal Rumble und All-Play.' },
        { id: 'd-auktion', stage: 'data', icon: '🔨', title: 'Auktion', from: ['q-liga', 'q-hand'], files: ['draft-results-active', 'auction-history', 'auction-plan'], every: 'nach der Auktion', text: 'Alle Zuschläge mit Preis, dazu die Preise der letzten Jahre.' },
        { id: 'd-archiv', stage: 'data', icon: '🗄️', title: 'Alte Saisons', from: ['q-liga'], files: ['season-history'], every: 'nach dem Finale', text: 'Endstände seit 2023/24, ab 2026/27 mit allen Kadern.' },
        { id: 'd-beitrag', stage: 'data', icon: '💰', title: 'Liga-Beiträge', from: ['q-hand'], files: ['league-dues'], text: 'Wer hat bezahlt?' },
        card('d-box'), card('d-saison'), card('d-vorher'), card('d-proj'), card('d-rollen'), card('d-teams'),
        { id: 'd-spieler', stage: 'data', icon: '🪪', title: 'Spielerverzeichnis', from: ['q-spiele'], files: ['players'], jobs: ['nba-rosters'], checks: ['nba-kader'], plan: [{ bh: [12] }], every: 'täglich 12 Uhr', text: 'NBA-Team, Position und Alter aller Spieler, dazu wer Rookie und wer Sophomore ist.' },
        card('r-live'), card('r-planer'), card('r-rumble'), card('r-rolling'),
        { id: 'r-waiver', stage: 'calc', icon: '🆓', title: 'Best Available', from: ['r-live', 'd-saison', 'd-vorher', 'd-spieler'], files: ['best-available-board'], jobs: liga, checks: ['funkytown-waiver'], every: h1, text: 'Ein Wert je Spieler aus Projektion, laufender Saison und Vorsaison. Je mehr Spiele, desto mehr zählt die laufende Saison.' },
        { id: 'r-analytics', stage: 'calc', icon: '📐', title: 'Team Analytics', from: ['d-kader', 'r-live'], files: ['team-analytics'], jobs: liga, every: h1, text: 'Stärken und Schwächen jedes Kaders in neun Kategorien, gemessen an den besten 13 Spielern.' },
      ],
      uses: { home: ['r-rumble'], planner: ['r-planer', 'd-rollen'] },
      main: { 'd-kader': ['teams', 'waiver'] },
      next: [['funkytown-sync', 'Kader, Ergebnisse, Box Scores, Live Projections'], NEXT_TEAMS, NEXT_PROJ],
      notes: [NOTES.waechter, NOTES.saison('Ab August stellt sich alles um, sobald die Liga bei ESPN verlängert ist. Dann läuft auch der Countdown bis zur Auktion, und die Zuschläge kommen live aus ESPN.'), NOTES.ohne, NOTES.namen, NOTES.wo],
    };
  }

  // ---------- 🍌 Banana Boat Crew (Points) ----------
  //  Jede Seite lädt hier dieselben Dateien, deshalb steht unter only, was sie wirklich zeigt
  function bbc() {
    const liga = ['bbc-sync'];
    return {
      nodes: [
        { id: 'q-liga', stage: 'source', icon: '📱', title: 'ESPN-Liga', jobs: liga, every: h1, text: 'Kader, Matchups, Transaktionen, Scoring und Auktion direkt aus unserer Liga. Sie ist privat, der Abruf braucht deshalb eine ESPN-Anmeldung.' },
        card('q-spiele', { text: 'Box Scores jedes Spiels, Spielplan und Verletzungen von ESPN, dazu Bilanzen und Ratings der NBA-Teams von sportsdataverse.' }),
        card('q-pbp'), card('q-proj'),
        { id: 'd-kader', stage: 'data', icon: '👥', title: 'Kader', from: ['q-liga'], files: ['rosters-live', 'players'], jobs: liga, checks: ['bbc-kader', 'bbc-saison'], every: h1, text: 'Wer gehört wem, wer startet, wer ist verletzt? Dazu die Positionen aller NBA-Spieler, auch der freien.' },
        { id: 'd-wochen', stage: 'data', icon: '📅', title: 'Matchups', from: ['q-liga'], files: ['league-info', 'week-stats', 'season-history', 'next-season'], jobs: liga, checks: ['bbc-ergebnisse'], every: h1, text: 'Alle Paarungen mit den Punkten je Tag und Woche, dazu unser Scoring und nach dem Finale der Endstand.' },
        { id: 'd-tx', stage: 'data', icon: '🔁', title: 'Transaktionen', from: ['q-liga'], files: ['transactions'], jobs: liga, every: h1, text: 'Adds, Drops und Trades dieser Saison.' },
        { id: 'd-auktion', stage: 'data', icon: '🔨', title: 'Auktion', from: ['q-liga'], files: ['draft-results-active'], every: 'nach der Auktion', text: 'Alle Zuschläge mit Preis.' },
        { id: 'd-plan', stage: 'data', icon: '🗓️', title: 'NBA-Spielplan', from: ['q-spiele'], files: ['nba-schedule'], jobs: liga, every: h1, text: 'Wer spielt an welchem Tag gegen wen?' },
        card('d-box', { files: [], text: 'Jede Statline der Saison.' }),
        card('d-proj'), card('d-rollen'), card('d-teams'),
        card('r-live', { from: ['d-proj', 'd-box', 'd-rollen'] }),
        { id: 'r-punkte', stage: 'calc', icon: '🔢', title: 'Fantasy-Punkte', from: ['d-box', 'r-live', 'd-wochen'], files: ['points'], jobs: liga, checks: ['bbc-punkte'], every: h1, text: 'Jede Statline und jede Projektion, umgerechnet mit unserem Scoring: letzte Nacht, 7, 14 und 30 Tage, Saison und Rest der Saison.' },
        { id: 'r-aufstellung', stage: 'calc', icon: '🧩', title: 'Beste Aufstellung', from: ['d-kader', 'r-punkte', 'd-plan', 'd-rollen'], text: 'Stellt für jeden Tag die besten sechs Spieler auf, die spielen und auf die Plätze passen. Pace, Gegner und Pausen bei Back-to-backs zählen mit.' },
        { id: 'r-chance', stage: 'calc', icon: '🎲', title: 'Siegchance', from: ['r-aufstellung', 'd-wochen'], text: 'Bisherige Punkte plus erwartete Punkte der restlichen Tage. Aus der üblichen Streuung je Spieler wird die Prozentzahl.' },
        { id: 'r-allplay', stage: 'calc', icon: '👊', title: 'All-Play & Median', from: ['d-wochen'], text: 'Jede Woche zählt auch das Spiel gegen den Median. All-Play lässt jedes Team gegen jedes antreten und zeigt, wer nur Glück mit dem Gegner hatte.' },
      ],
      only: {
        ptshome: ['r-chance', 'r-allplay', 'r-punkte', 'd-tx'], ptsstand: ['r-allplay'], ptsrolling: ['r-allplay'], ptsmatch: ['r-chance'], ptsplanner: ['r-chance'], ptsteams: ['r-aufstellung', 'd-wochen'],
        ptswaiver: ['r-punkte', 'd-kader', 'd-plan', 'd-rollen'], ptstx: ['d-tx'], ptstrade: ['r-aufstellung'], ptsplayers: ['r-punkte', 'd-rollen'], insights: ['d-rollen'], nbateams: ['d-teams', 'r-live'],
      },
      next: [['bbc-sync', 'Kader, Matchups, Transaktionen, Fantasy-Punkte'], NEXT_TEAMS, NEXT_PROJ],
      notes: [NOTES.waechter, NOTES.saison('Umgestellt wird zum Draft, sobald ihn die Liga bei ESPN für die neue Saison angesetzt hat. Bis dahin läuft hier der Countdown.'), NOTES.ohne, NOTES.namen, NOTES.wo],
    };
  }

  // ---------- 💶 US-Manager (basketball.de) ----------
  function usm() {
    const liga = ['usm-sync'], daily = [{ bh: [12], min: 35 }], sunday = [{ bd: [7], bh: [22], min: 20 }];
    return {
      nodes: [
        { id: 'q-bde', stage: 'source', icon: '💶', title: 'basketball.de', jobs: liga, every: 'täglich 12:35 Uhr, sonntags auch 22:20 Uhr', text: 'Dein Kader, die Rangliste aller Manager und die Gehälter, direkt aus dem Spiel.' },
        card('q-spiele', { text: 'Box Scores, Spielplan und Verletzungen von ESPN.' }),
        card('q-proj'),
        { id: 'q-claude', stage: 'source', icon: '🧠', title: 'Plan mit Claude', every: 'vor dem Trade-Fenster am Sonntag', text: 'Vergleicht mögliche Tausche über mehrere Wochen und hält den besten Weg fest.' },
        { id: 'd-stand', stage: 'data', icon: '🏆', title: 'Kader & Rangliste', from: ['q-bde'], files: ['usm-live', 'usm-ranking', 'usm-trades', 'usm-pace'], jobs: liga, checks: ['usm-stand'], every: 'täglich 12:35 Uhr', text: 'Punkte jedes Spielers vom letzten Spieltag, dein Platz und alle Manager. Trades erkennt der Abruf am Kaderwechsel, jeder Tag bleibt im Verlauf stehen. Einmal pro Woche hält er die Top 100 fest, daraus wird der Tempo-Vergleich im Plan.' },
        { id: 'd-gehalt', stage: 'data', icon: '🏷️', title: 'Gehälter', from: ['q-bde'], files: ['usm-snapshots', 'usm-base'], jobs: liga, checks: ['usm-gehaelter'], plan: sunday, every: 'sonntags 22:20 Uhr', text: 'Der Preis jedes Spielers nach jedem Sonntags-Update, dazu die Startpreise.' },
        { id: 'd-plan', stage: 'data', icon: '🗺️', title: 'Trade-Plan', from: ['q-claude'], files: ['usm-plan'], every: 'meist sonntags', text: 'Die nächsten Trades mit Begründung und Alternativen, dazu der Weg zu Platz 1.' },
        { id: 'd-termine', stage: 'data', icon: '🗓️', title: 'NBA-Spielplan', from: ['q-spiele'], files: ['usm-schedule'], jobs: liga, checks: ['usm-spielplan'], plan: daily, every: 'täglich 12:35 Uhr', text: 'Alle Spiele mit Uhrzeit, auch die kurzfristig angesetzten im NBA Cup.' },
        { id: 'd-verletzt', stage: 'data', icon: '🩹', title: 'Verletzungen', from: ['q-spiele'], files: ['injuries'], jobs: NBA, checks: ['nba-verletzte'], every: h1, text: 'Wer fällt aus und bis wann?' },
        card('d-box', { files: ['livescores-boxscores'], text: 'Jede Statline der letzten 14 Tage. Damit steht schon vor Sonntag fest, wohin sich ein Gehalt bewegt.' }),
        card('d-proj'),
        card('r-live', { from: ['d-proj', 'd-box'] }),
        { id: 'r-punkte', stage: 'calc', icon: '🔢', title: 'Erwartete Punkte', from: ['r-live', 'd-termine', 'd-verletzt'], text: 'Projektion in Manager-Punkten mal Spiele im gewählten Zeitraum. Rechnet die echten Fouls jedes Spielers ab und verstärkt den Abstand zum Saisonschnitt, weil die Projektionen im Test zu vorsichtig waren. Wer verletzt ist, zählt erst ab der Rückkehr.' },
        { id: 'r-gehalt', stage: 'calc', icon: '💹', title: 'Gehalts-Prognose', from: ['d-gehalt', 'd-box', 'r-punkte'], text: 'Rechnet die Formel von basketball.de nach: Punkte pro Spiel bis Samstag, dazu der Aufschlag oder Abschlag durch Käufe und Verkäufe.' },
        { id: 'r-rollen', stage: 'calc', icon: '⚠️', title: 'Rollen & Fouls', from: ['d-box', 'd-verletzt', 'd-gehalt'], files: ['usm-roles'], jobs: liga, checks: ['usm-spielplan'], plan: daily, every: 'täglich 12:35 Uhr', text: 'Punktet jemand nur deshalb so viel, weil ein Mitspieler fehlt? Vergleicht die Spiele mit und ohne ihn. Dazu die Foul-Quote jedes Spielers, abgeleitet aus den offiziellen Punkten.' },
        { id: 'r-finder', stage: 'calc', icon: '🔍', title: 'Trade-Finder', from: ['d-stand', 'r-punkte', 'r-gehalt'], text: 'Probiert alle Tausche durch, die ins Budget und auf die Positionen passen, und sortiert sie nach Gewinn.' },
        { id: 'r-perfekt', stage: 'calc', icon: '🥇', title: 'Perfekter Verlauf', from: ['q-spiele', 'd-gehalt'], files: ['usm-hindsight'], jobs: liga, checks: ['usm-perfekt'], plan: [{ bd: [1], bh: [12], min: 35 }], every: 'montags', text: 'Der beste Draft und die besten Trades mit dem Wissen von heute.' },
      ],
      only: {
        usmlive: ['d-stand'], usmplan: ['d-plan', 'd-stand', 'r-gehalt', 'r-rollen'], usmperfect: ['r-perfekt', 'd-stand'], usmdraft: ['r-punkte', 'd-gehalt', 'r-rollen'],
        usmteam: ['r-finder', 'r-rollen'], usmsalary: ['r-gehalt'], usmimport: [],
      },
      next: [
        ['nba-sync', 'Box Scores, Verletzungen, Live Projections'], [daily, 'Kader, Rangliste, Spielplan, Rollen'], [sunday, 'Neue Gehälter'], NEXT_PROJ, [[{ bd: [1], bh: [12], min: 35 }], 'Perfekter Verlauf'],
      ],
      notes: [
        NOTES.waechter,
        ['🤖 Und ohne Claude?', 'Dann läuft alles weiter, nur der Trade-Plan und die Projektionen von Basketball Monster und Hashtag bleiben stehen. Trade-Finder und Gehalts-Prognose rechnen trotzdem mit jedem neuen Spiel.'],
        NOTES.namen,
        NOTES.wo,
      ],
    };
  }

  const LIGEN = { tthq, funkytown, bbc, usm };
  MFHFB.flow.define('nba', league => (LIGEN[league.key] ? LIGEN[league.key]() : null));
})();
