// ============================================================
//  HISTORY_TRADES — ältere Trades mit Picks, von Hand (für League History und Season Wrapped)
// ============================================================
//  Ergänzt die Trade History (trade-history.js, ab Februar 2026). Trades, die ESPN schon kennt, bekommen hier nur
//  ihre Picks, alle anderen kommen neu dazu. Erkannt wird das an Teams, Spielern und Datum (± 40 Tage).
//  players/picks = was das Team ABGIBT. Teamnamen wie damals oder heute. Pick: '2028 R1' oder, wenn er
//  ursprünglich einem anderen Team gehörte, ['2028 R1', 'Seagulls']. Runden wie notiert: R6 war mit sechs Keepern
//  die erste Draft-Runde. date = Tag bei ESPN, label = Anzeige, wenn der Tag unbekannt ist.
// ============================================================
const HISTORY_TRADES = [
  // Aus den Notizen in picks.js (DRAFT_NOTES) und picks-live.js (manuell)
  { date: '2026-10-03', a: { team: 'Seagulls', picks: ['2026 R2', '2028 R3'] }, b: { team: 'Cooking Show', picks: ['2026 R2'] } },
  { date: '2026-08-12', a: { team: '3-POINT MAFIA', picks: ['2028 R1'] }, b: { team: 'Fighting Illini', picks: [['2026 R1', '3-POINT MAFIA']] } },
  { date: '2026-08-11', a: { team: 'Vancouver Curry-Wurst', picks: ['2027 R2'] }, b: { team: 'Fighting Illini', picks: ['2026 R2', 'zweimal 2026 R3'] } },
  { date: '2026-01-27', a: { team: 'Neukoelln Hustlers', players: ['Cam Whitmore'], picks: ['2028 R1'] }, b: { team: '3-POINT MAFIA', players: ['Paolo Banchero'] } },
  // Liste „(Almost) All Trades“ von Beyaz (29.12.2026), Saison 2023/24
  { date: '2024-03-24', a: { team: 'Fighting Illini', players: ['Fred VanVleet'] }, b: { team: 'Kawhi So Serious', players: ['Herbert Jones'] } },
  { date: '2024-03-22', a: { team: 'Cooking Show', players: ['Trey Murphy III'], picks: ['2026 R6'] }, b: { team: 'Fighting Illini', players: ['Jalen Johnson', 'Bilal Coulibaly'], picks: ['2026 R9'] } },
  { date: '2024-02-25', a: { team: 'Fighting Illini', players: ['Immanuel Quickley'] }, b: { team: 'Always Money In The BananaStand', players: ['LeBron James', 'Amen Thompson'] } },
  { date: '2024-02-10', a: { team: 'Fighting Illini', players: ['Tyus Jones', 'Draymond Green', 'GG Jackson'], picks: ['2025 R6 (Swap)'] }, b: { team: 'Always Money In The BananaStand', players: ['Miles Bridges'], picks: ['2025 R6 (Swap)'] } },
  { date: '2024-02-02', a: { team: '3-POINT MAFIA', players: ['Immanuel Quickley'] }, b: { team: 'Fighting Illini', players: ['Bojan Bogdanovic', 'Nick Richards'] } },
  { date: '2024-01-22', a: { team: 'Fighting Illini', players: ['Chris Paul'] }, b: { team: 'Seagulls', players: ['Daniel Gafford'] } },
  { date: '2024-01-13', a: { team: 'Cooking Show', players: ['Fred VanVleet'], picks: ['2024 R11'] }, b: { team: 'Fighting Illini', players: ['Jalen Green', 'Cason Wallace'], picks: ['2024 R9'] } },
  { date: '2024-01-06', a: { team: 'Fighting Illini', players: ['Deandre Ayton', 'Andre Drummond'] }, b: { team: '3-POINT MAFIA', players: ['Mikal Bridges'] } },
  // Ende 2022 bis zum Draft 2023
  { date: '2023-10-07', a: { team: 'Neukoelln Hustlers', picks: ['2024 R9'] }, b: { team: 'Fighting Illini', players: ['Robert Williams III'], picks: ['2024 R11'] } },
  { date: '2023-10-03', a: { team: 'Vancouver Curry-Wurst', players: ['LeBron James'], picks: ['2023 R10', '2024 letzte Runde'] }, b: { team: 'Always Money In The BananaStand', picks: ['2023 R11', '2024 R9'] } },
  { date: '2023-10-03', a: { team: '3-POINT MAFIA', picks: ['2023 R7', '2025 R6'] }, b: { team: 'Fighting Illini', players: ['Shaedon Sharpe'], picks: ['2023 R9', '2025 letzte Runde'] } },
  { date: '2023-09-13', a: { team: 'Always Money In The BananaStand', picks: ['2024 R8'] }, b: { team: 'Kawhi So Serious', players: ['Jalen Brunson'], picks: ['2024 letzte Runde'] } },
  { date: '2023-09-13', a: { team: 'Anadolu Ballers', picks: ['2026 R6', '2023 R8 (Swap)'] }, b: { team: 'Fighting Illini', players: ['Austin Reaves'], picks: ['2026 letzte Runde', '2023 R8 (Swap)'] } },
  { date: '2023-09-13', a: { team: '3-POINT MAFIA', picks: ['2023 R8'] }, b: { team: 'Neukoelln Hustlers', players: ['Lonzo Ball'], picks: ['2023 R11'] } },
  { date: '2023-06-24', a: { team: 'Fighting Illini', players: ['Jrue Holiday', 'Kevin Porter Jr.', 'Jarrett Allen'], picks: ['2026 letzte Runde'] }, b: { team: 'Leaveland Cavaliers', players: ['Trae Young'], picks: ['2026 R6'] } },
  { date: '2023-03-07', a: { team: 'Fighting Illini', picks: ['2023 R7'] }, b: { team: 'Double Dribble Trouble', players: ['Jrue Holiday'], picks: ['2023 R11'] } },
  { date: '2023-03-07', a: { team: 'Fighting Illini', picks: ['2025 R9'] }, b: { team: 'S-Town Grizzlies', players: ['Jarrett Allen'], picks: ['2025 letzte Runde'] } },
  { date: '2023-03-06', a: { team: 'Always Money In The BananaStand', players: ['Giannis Antetokounmpo'], picks: ['2023 R11'] }, b: { team: 'Neukoelln Hustlers', players: ['LaMelo Ball'], picks: ['2023 R9'] } },
  { date: '2022-07-01', label: '2022', a: { team: 'Seagulls', picks: ['2023 R8'] }, b: { team: 'Fighting Illini', players: ['Jaren Jackson Jr.'], picks: ['2023 R11'] } },
];
