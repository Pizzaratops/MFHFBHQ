// ============================================================
//  Flow-Chart Basketball (Taco Tuesday): Inhalt für core/flow.js (23.12.2026)
// ============================================================
//  Quelle → Daten → Berechnung. Die Seiten hängt core/flow.js selbst an.
//  jobs = Läufe, checks = Prüfungen, beides aus automation/waechter.js.
//  Neue Datendatei: in files der passenden Karte eintragen, dann stimmen die Linien.
//  Weitere NBA-Liga: hier zulassen und im Wächter leagues ergänzen.
// ============================================================

MFHFB.flow.define('nba', league => {
  if (league.key !== 'tthq') return null;
  const liga = ['tthq-sync'], nba = ['nba-sync'], h1 = 'jede Stunde';
  return {
    nodes: [
      // ---------- Quellen ----------
      { id: 'q-liga', stage: 'source', icon: '📱', title: 'ESPN-Liga', jobs: liga, every: h1, text: 'Kader, Trades, Wochen-Ergebnisse und Draft direkt aus unserer Liga.' },
      { id: 'q-spiele', stage: 'source', icon: '🏀', title: 'NBA-Spiele', jobs: nba, every: h1, text: 'Box Scores jedes Spiels und die Kader aller NBA-Teams von ESPN, dazu Bilanzen und Ratings der NBA-Teams von sportsdataverse.' },
      { id: 'q-pbp', stage: 'source', icon: '🎬', title: 'Play-by-Play', checks: ['nba-pbp'], every: 'einmal am Tag, meist mittags', text: 'Jeder Ballbesitz der Saison, aufbereitet von Ramiro Bentes (nba_data auf GitHub).' },
      { id: 'q-proj', stage: 'source', icon: '🎯', title: 'Projektions-Seiten', checks: ['nba-projektionen'], plan: [{ bd: [7], bh: [20], min: 37 }], every: 'sonntags, mit Claude', text: 'Basketball Monster und Hashtag Basketball, dazu die xStats von Josh Lloyd. Die Seiten verlangen ein Login, deshalb holt Claude die Werte einmal pro Woche über den Browser. Der einzige Schritt, der nicht ganz von allein läuft.' },
      { id: 'q-listen', stage: 'source', icon: '👑', title: 'Dynasty-Listen', jobs: ['tthq-hashtag'], checks: ['tthq-listen'], every: 'Hashtag montags, die anderen, sobald es eine neue Datei gibt', text: 'Hashtag Basketball, Matt Lawson und die Liste von MFHFB. Der Dynasty-Rang ist ihr Mittel.' },
      { id: 'q-impact', stage: 'source', icon: '📏', title: 'OpenRAPM', jobs: ['nba-openrapm'], every: '14 und 20 Uhr', text: 'Wie viel besser ist ein Team mit diesem Spieler auf dem Feld? Zusatzinfo in den Dynasty Rankings, verändert keine Ränge.' },
      { id: 'q-boards', stage: 'source', icon: '🎓', title: 'Draft-Boards & College', jobs: ['nba-prospect-board'], checks: ['nba-college'], every: 'College viermal am Tag, Boards dienstags', text: 'Barttorvik für College-Statistiken, Tankathon, ESPN und CBS für das Konsens-Board, EuroLeague und NBL für internationale Talente.' },
      { id: 'q-hand', stage: 'source', icon: '✍️', title: 'Vom Commish', every: 'wenn sich etwas ändert', text: 'Pick-Trades, unser Live Draft und die Endstände alter Saisons. Davon weiß ESPN nichts.' },
      // ---------- Daten ----------
      { id: 'd-kader', stage: 'data', icon: '👥', title: 'Kader', from: ['q-liga'], files: ['rosters-live'], jobs: liga, checks: ['tthq-kader'], every: h1, text: 'Wer gehört wem? Wer nirgends steht, ist frei. Fast jede Seite zeigt damit, zu welchem Team ein Spieler gehört.' },
      { id: 'd-trades', stage: 'data', icon: '🔄', title: 'Trades & Picks', from: ['q-liga', 'q-hand'], files: ['trade-history', 'picks', 'picks-live'], jobs: liga, every: h1, text: 'Trades erkennt der Abruf am Kaderwechsel und bewertet sie sofort. Dazu alle Picks der nächsten drei Drafts.' },
      { id: 'd-wochen', stage: 'data', icon: '📅', title: 'Ergebnisse', from: ['q-liga'], files: ['season-matchups', 'week-stats'], jobs: liga, checks: ['tthq-ergebnisse'], every: h1, text: 'Alle neun Kategorien je Team und Woche. Daraus entstehen Tabelle, Royal Rumble und All-Play.' },
      { id: 'd-draft', stage: 'data', icon: '📋', title: 'Draft Results', from: ['q-liga', 'q-hand'], files: ['draft-results-active', 'live-draft', 'live-draft-espn', 'nba-draft'], every: 'nach dem Draft', text: 'Unser Live-Draft-Board und das Ergebnis aus ESPN.' },
      { id: 'd-archiv', stage: 'data', icon: '🗄️', title: 'Alte Saisons', from: ['q-hand'], files: ['season-2021-22', 'season-2022-23', 'season-2023-24', 'season-2024-25', 'season-2025-26'], text: 'Tabellen, Kader und Endplatzierungen seit 2021/22.' },
      { id: 'd-box', stage: 'data', icon: '🔴', title: 'Box Scores', from: ['q-spiele'], files: ['livescores-daily', 'livescores-boxscores'], jobs: nba, checks: ['nba-boxscores'], every: h1, text: 'Jede Statline von gestern und heute, für jeden Spieler mit Tageswert.' },
      { id: 'd-saison', stage: 'data', icon: '📊', title: 'Saison-Stats', from: ['q-spiele'], files: ['livescores-season', 'livescores-aggregate'], jobs: nba, checks: ['nba-saison'], every: h1, text: 'Schnitte für 7 Tage, 30 Tage und die ganze Saison, mit Rang über alle Kategorien.' },
      { id: 'd-vorher', stage: 'data', icon: '🌱', title: 'Vorsaison & Preseason', from: ['q-spiele'], files: ['last-season-stats-2025-26', 'offseason-rankings', 'preseason-score', 'rolling-rankings'], every: 'abgeschlossen', text: 'Werte der letzten Saison, Summer League und Preseason. Zählen umso weniger, je länger die Saison läuft.' },
      { id: 'd-proj', stage: 'data', icon: '🔮', title: 'Projektionen', from: ['q-proj'], files: ['projections-consensus'], checks: ['nba-projektionen'], every: 'sonntags', text: 'Mittel aus beiden Seiten für den Rest der Saison.' },
      { id: 'd-rollen', stage: 'data', icon: '🔬', title: 'Rollen & Profiteure', from: ['q-pbp'], files: ['pbp-insights'], jobs: nba, checks: ['nba-pbp'], every: 'einmal am Tag', text: 'Wer bekommt mehr Minuten, wer profitiert von einem Ausfall, wie schnell spielt ein Team?' },
      { id: 'd-teams', stage: 'data', icon: '🏟️', title: 'NBA-Teams', from: ['q-spiele'], files: ['nba-power-rankings', 'nba-power-score'], jobs: nba, checks: ['nba-teams'], plan: [{ bh: [9, 21] }], every: '9 und 21 Uhr', text: 'Bilanz, Offensive und Defensive Rating aller 30 Teams je Matchup-Woche.' },
      { id: 'd-dynasty', stage: 'data', icon: '🏆', title: 'Dynasty-Ränge', from: ['q-listen', 'q-impact', 'q-spiele'], files: ['rankings', 'hashtag', 'dynasty-rolling', 'openrapm'], jobs: ['nba-rosters'], checks: ['tthq-dynasty', 'nba-kader'], plan: null, every: 'dreimal pro Saison: zu Beginn, zur Mitte und am Ende der Regular Season', text: 'Ein Rang je Spieler, gemischt aus allen drei Listen. Ältere Listen rücken vorher mit der Form seit ihrem Stand auf denselben Tag. Dazu der Verlauf mit drei Punkten pro Saison. Die NBA-Teams der Spieler sind immer aktuell.' },
      { id: 'd-prospects', stage: 'data', icon: '🧒', title: 'Prospects', from: ['q-boards'], files: ['college-prospects', 'prospect-board-nba', 'intl-model', 'intl-stats', 'draft2026', 'draft2027', 'mock2027', 'postdraft-board', 'draft-class-2025', 'draft-class-2026'], checks: ['nba-college', 'nba-board'], plan: [{ bh: [7, 10, 14, 22] }], every: 'viermal am Tag, Boards dienstags', text: 'Draft Range, Comps und NBA-Chancen der nächsten Rookies, dazu das Konsens-Board.' },
      // ---------- Berechnung ----------
      { id: 'r-live', stage: 'calc', icon: '📈', title: 'Live Projections', from: ['d-proj', 'd-saison', 'd-rollen'], files: ['live-projections'], jobs: nba, checks: ['nba-live'], every: h1, text: 'Projektion plus echte Spiele. Bei Minuten und Punkten zählt die Saison schnell, bei Steals und Blocks erst nach vielen Spielen. So wird aus einem heißen Abend kein neuer Star.' },
      { id: 'r-planer', stage: 'calc', icon: '⚔️', title: 'Matchup-Prognose', from: ['d-kader', 'r-live', 'd-vorher'], text: 'Erwartete Spiele mal Stats je Spieler, dazu die übliche Streuung: Daraus wird für jede Kategorie eine Siegchance. Den Spielplan holt der Browser frisch von ESPN.' },
      { id: 'r-rumble', stage: 'calc', icon: '👊', title: 'Royal Rumble', from: ['d-wochen'], text: 'Jedes Team gegen jedes andere in derselben Woche, alle neun Kategorien. Zeigt, wer wirklich stark war und wer nur Glück mit dem Gegner hatte.' },
      { id: 'r-rolling', stage: 'calc', icon: '📉', title: 'Rolling Rankings', from: ['d-saison'], files: ['rolling-rankings-2026-27'], jobs: nba, every: h1, text: 'Der Rang jedes Spielers Woche für Woche und Monat für Monat.' },
      { id: 'r-form', stage: 'calc', icon: '🔥', title: 'Live-Form', from: ['d-dynasty', 'd-saison'], files: ['dynasty-live'], jobs: liga, every: h1, text: 'Spielt jemand deutlich besser oder schlechter als erwartet, verschiebt sich sein Dynasty-Rang um höchstens rund ein Drittel. Erst ab acht Spielen, bei Jungen stärker als bei Alten. Beim Mischen wandert das in den Rang, danach beginnt die Live-Form wieder bei null.' },
      { id: 'r-lottery', stage: 'calc', icon: '🎲', title: 'Pick-Werte', from: ['d-trades', 'd-wochen'], text: 'Spielt den Rest der Saison 1.500 Mal durch, mit unserer Lottery-Regel: Wo landet welcher Pick, und was ist er wert? Jedes weitere Jahr bis zum Draft kostet 10 %.' },
      { id: 'r-werte', stage: 'calc', icon: '⚖️', title: 'Trade-Werte', from: ['r-form', 'r-lottery'], text: 'Aus Rängen werden Punkte. Grundlage sind Matt Lawsons Tabelle und das, was Spieler auf diesem Rang seit 2004 wirklich noch gebracht haben. Ein Star zählt mehr als zwei halbe, das regelt der Star-Ausgleich.' },
      { id: 'r-waiver', stage: 'calc', icon: '🆓', title: 'Best Available', from: ['d-dynasty', 'd-saison', 'd-vorher', 'd-prospects'], files: ['best-available-board'], jobs: liga, every: h1, text: 'Ein Wert je Spieler aus Dynasty-Rang, laufender Saison, Vorsaison und Draft. Je mehr Spiele, desto mehr zählt die laufende Saison.' },
      { id: 'r-analytics', stage: 'calc', icon: '📐', title: 'Team Analytics', from: ['d-kader', 'r-live'], files: ['team-analytics'], jobs: liga, every: h1, text: 'Stärken und Schwächen jedes Kaders in neun Kategorien, gemessen an den besten 13 Spielern.' },
      { id: 'r-power', stage: 'calc', icon: '🕸️', title: 'Fantasy Power Score', from: ['d-kader', 'r-live', 'd-vorher'], files: ['fantasy-power-score'], jobs: liga, every: h1, text: 'Rang jedes Teams in allen neun Kategorien, wenn der heutige Kader die Saison spielen würde.' },
    ],
    // Was Seiten selbst rechnen (steht nicht in ihren Datendateien)
    uses: { home: ['r-rumble'], planner: ['r-planer', 'd-rollen'], trade: ['r-werte'], tradefinder: ['r-werte'] },
    only: { lottery: ['d-draft'] },
    main: { 'd-kader': ['teams', 'waiver', 'trade', 'tradefinder', 'livedraft'] },
    next: [
      ['tthq-sync', 'Kader, Trades, Ergebnisse, Box Scores, Live Projections'],
      [[{ bh: [9, 21] }], 'NBA-Teams'],
      ['nba-openrapm', 'OpenRAPM'],
      [[{ bh: [7, 10, 14, 22] }], 'College-Statistiken'],
      [[{ bd: [7], bh: [20], min: 37 }], 'Projektionen (holt Claude)'],
      ['tthq-hashtag', 'Hashtag-Rangliste'],
      [null, 'Dynasty-Ränge werden neu gemischt', 'tthq-dynasty'],
      ['nba-prospect-board', 'Konsens-Board'],
    ],
    notes: [
      ['🛎️ Wächter', 'Prüft rund stündlich, ob alle Läufe und Daten aktuell sind, und startet Hängengebliebenes neu. Nur wenn das nicht hilft, bekommt der Commish eine Mail mit Anleitung.'],
      ['🤖 Und ohne Claude?', 'Dann läuft alles weiter, nur die Projektionen von Basketball Monster und Hashtag bleiben stehen. Die Live Projections rechnen trotzdem jede Stunde neue Spiele ein.'],
      ['☁️ Wo läuft das?', 'Auf GitHub, nach festem Zeitplan. Es braucht dafür keinen Rechner.'],
    ],
  };
});
