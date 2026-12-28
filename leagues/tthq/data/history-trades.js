// ============================================================
//  HISTORY_TRADES — ältere Trades mit Picks, von Hand (für League History und Season Wrapped)
// ============================================================
//  Ergänzt die Trade History (trade-history.js, ab Februar 2026). Trades, die ESPN schon kennt, bekommen hier nur
//  ihre Picks, alle anderen kommen neu dazu. Erkannt wird das an Teams, Spielern und Datum (± 40 Tage).
//  players/picks = was das Team ABGIBT. Teamnamen wie damals oder heute. Pick: '2028 R1' oder, wenn er
//  ursprünglich einem anderen Team gehörte, ['2028 R1', 'Seagulls'].
// ============================================================
const HISTORY_TRADES = [
  // Aus den Notizen in picks.js (DRAFT_NOTES) und picks-live.js (manuell)
  { date: '2026-10-03', a: { team: 'Seagulls', picks: ['2026 R2', '2028 R3'] }, b: { team: 'Cooking Show', picks: ['2026 R2'] } },
  { date: '2026-08-12', a: { team: '3-POINT MAFIA', picks: ['2028 R1'] }, b: { team: 'Fighting Illini', picks: [['2026 R1', '3-POINT MAFIA']] } },
  { date: '2026-08-11', a: { team: 'Vancouver Curry-Wurst', picks: ['2027 R2'] }, b: { team: 'Fighting Illini', picks: ['2026 R2', 'zweimal 2026 R3'] } },
  { date: '2026-01-27', a: { team: 'Neukoelln Hustlers', players: ['Cam Whitmore'], picks: ['2028 R1'] }, b: { team: '3-POINT MAFIA', players: ['Paolo Banchero'] } },
];
