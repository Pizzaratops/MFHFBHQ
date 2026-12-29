// ============================================================
//  HISTORY_TRADES — ältere Trades mit Picks, von Hand (für League History und Season Wrapped)
// ============================================================
//  Ergänzt die Trade History (trade-history.js, ab Februar 2026). Trades, die ESPN schon kennt, bekommen hier nur
//  ihre Picks, alle anderen kommen neu dazu. Erkannt wird das an Teams, Spielern und Datum (± 40 Tage).
//  players/picks = was das Team ABGIBT. Teamnamen wie damals oder heute. Pick: '2028 R1' oder, wenn er
//  ursprünglich einem anderen Team gehörte, ['2028 R1', 'Seagulls']. R1 = erste Draft-Runde. Bis Sommer 2024
//  war es eine 5-Keeper-Liga, damals hieß R1 noch R6, R7 hieß R2 und so weiter (Beyaz, 29.12.2026). Hier ist alles umgerechnet. date = Tag bei ESPN, label = Anzeige, wenn der Tag unbekannt ist.
//  Drei-Team-Trade: gets statt a/b, hier steht je Team, was es BEKAM. undone = Tag, an dem der Trade rückgängig gemacht wurde.
// ============================================================
const HISTORY_TRADES = [
  // Aus den Notizen in picks.js (DRAFT_NOTES) und picks-live.js (manuell)
  { date: '2026-10-03', a: { team: 'Seagulls', picks: ['2026 R2', '2028 R3'] }, b: { team: 'Cooking Show', picks: ['2026 R2'] } },
  { date: '2026-08-12', a: { team: '3-POINT MAFIA', picks: ['2028 R1'] }, b: { team: 'Fighting Illini', picks: [['2026 R1', '3-POINT MAFIA']] } },
  { date: '2026-08-11', a: { team: 'Vancouver Curry-Wurst', picks: ['2027 R2'] }, b: { team: 'Fighting Illini', picks: ['2026 R2', 'zweimal 2026 R3'] } },
  // Liste „(Almost) All Trades“ von Beyaz (29.12.2026)
  // Saison 2025/26 und Frühjahr 2025
  { date: '2026-05-01', label: 'Frühjahr 2026', a: { team: 'Seagulls', players: ['LeBron James', 'Stephen Curry'], picks: ['2026 R1 (#11)', '2027 R2'] }, b: { team: 'Double Dribble Trouble', players: ['Kon Knueppel'] } },
  { date: '2026-02-07', a: { team: '3-POINT MAFIA', picks: ['2026 R2', '2027 R2'] }, b: { team: 'Always Money In The BananaStand', players: ['Donte DiVincenzo', 'Jarace Walker'] } },
  { date: '2026-01-28', undone: '2026-02-07', a: { team: 'Fighting Illini', players: ['Jimmy Butler III'] }, b: { team: '3-POINT MAFIA', picks: ['2026 R3'] } },
  { date: '2026-01-27', a: { team: '3-POINT MAFIA', players: ['Paolo Banchero'], picks: ['2027 R3'] }, b: { team: 'Neukoelln Hustlers', players: ['Cam Whitmore'], picks: ['2027 R1', '2028 R1'] } },
  { date: '2025-10-17', undone: '2026-02-07', a: { team: '3-POINT MAFIA', players: ['Victor Wembanyama'] }, b: { team: 'S-Town Grizzlies', players: ['Desmond Bane', "Kel'el Ware"], picks: ['2027 R1', '2028 R1'] } },
  { date: '2025-10-17', a: { team: 'Anadolu Ballers', players: ['VJ Edgecombe'] }, b: { team: 'Fighting Illini', players: ['Bilal Coulibaly'], picks: [['2026 R1', 'Anadolu Ballers']] } },
  { date: '2025-05-26', a: { team: 'Fighting Illini', players: ['Kristaps Porzingis'] }, b: { team: 'Neukoelln Hustlers', picks: ['2026 R1'] } },
  { date: '2025-05-02', label: 'Frühjahr 2025', a: { team: 'S-Town Grizzlies', picks: ['2026 R1'] }, b: { team: 'Fighting Illini', picks: ['2025 R2', '2025 R3'] } },
  { date: '2025-05-01', label: 'Frühjahr 2025', a: { team: 'Fighting Illini', picks: ['2025 R1 (#5)'] }, b: { team: 'Double Dribble Trouble', picks: ['2026 R1 (geschützt)'] } },
  // Saison 2024/25, ab Sommer 2024
  { date: '2025-03-18', a: { team: 'Fighting Illini', players: ['Terrence Shannon Jr.', 'DaRon Holmes II'], picks: ['2025 R3'] }, b: { team: 'Vancouver Curry-Wurst', players: ['Kawhi Leonard'] } },
  { date: '2025-03-02', a: { team: 'Double Dribble Trouble', players: ['Paul George'] }, b: { team: 'Fighting Illini', players: ['Karlo Matkovic'], picks: ['2025 R3', '2025 R4'] } },
  { date: '2025-02-05', a: { team: 'Always Money In The BananaStand', players: ['Dyson Daniels'] }, b: { team: 'Fighting Illini', players: ['Tobias Harris', 'Nick Smith Jr.'] } },
  { date: '2025-01-23', a: { team: 'Always Money In The BananaStand', players: ['Miles McBride', 'Patrick Williams'] }, b: { team: 'Double Dribble Trouble', players: ['Nick Richards', 'Lindy Waters III'] } },
  { date: '2025-01-06', a: { team: 'Neukoelln Hustlers', players: ['Jimmy Butler III'] }, b: { team: 'Fighting Illini', players: ['Deandre Ayton'] } },
  { date: '2024-12-15', gets: [{ team: 'Fighting Illini', players: ['Zion Williamson'] }, { team: 'Cooking Show', players: ['Khris Middleton'] }, { team: 'Anadolu Ballers', players: ['Jalen Green', 'Ajay Mitchell'] }] },
  { date: '2024-11-17', a: { team: 'Fighting Illini', players: ['Andre Drummond', 'Jonathan Kuminga'] }, b: { team: 'Always Money In The BananaStand', players: ['Immanuel Quickley'] } },
  { date: '2024-10-30', a: { team: 'Cooking Show', players: ['Bilal Coulibaly'] }, b: { team: 'Fighting Illini', players: ['Matas Buzelis'] } },
  { date: '2024-10-29', a: { team: 'Fighting Illini', players: ['Dillon Jones', 'Nikola Topic'] }, b: { team: 'Double Dribble Trouble', players: ['Khris Middleton'] } },
  { date: '2024-10-15', a: { team: 'Cooking Show', players: ['Andre Drummond'] }, b: { team: 'Fighting Illini', players: ['Josh Minott'] } },
  { date: '2024-10-08', a: { team: 'Fighting Illini', players: ['Kyle Kuzma'], picks: ['2024 R3', '2024 R4'] }, b: { team: 'Seagulls', players: ['Trey Murphy III'], picks: ['2025 R2', '2025 R7'] } },
  { date: '2024-08-10', label: 'Sommer 2024', a: { team: 'Fighting Illini', picks: ['#11', '2025 R3'] }, b: { team: 'Leaveland Cavaliers', picks: ['2025 #7', '2025 letzte Runde'] } },
  { date: '2024-08-09', label: 'Sommer 2024', a: { team: '3-POINT MAFIA', players: ['Jordan Poole'] }, b: { team: 'Fighting Illini', players: ['Naz Reid'] } },
  { date: '2024-08-08', label: 'Sommer 2024', a: { team: 'Fighting Illini', picks: ['2027 R1'] }, b: { team: 'Always Money In The BananaStand', picks: ['2026 R1'] } },
  { date: '2024-08-07', label: 'Sommer 2024', a: { team: 'Fighting Illini', picks: ['2024 R4', '2025 R4'] }, b: { team: 'S-Town Grizzlies', players: ['Josh Giddey'], picks: ['2024 letzte Runde', '2025 letzte Runde'] } },
  { date: '2024-08-06', label: 'Sommer 2024', a: { team: 'Fighting Illini', picks: ['2024 R4 (Ausgleichspick)'] }, b: { team: 'Anadolu Ballers', players: ['Bradley Beal'], picks: ['2024 letzte Runde'] } },
  { date: '2024-08-05', label: 'Sommer 2024', a: { team: 'Double Dribble Trouble', players: ['Russell Westbrook'], picks: ['2024 letzte Runde'] }, b: { team: 'Anadolu Ballers', picks: ['2024 R6'] } },
  { date: '2024-08-04', label: 'Sommer 2024', a: { team: 'Double Dribble Trouble', players: ['Nikola Vucevic'], picks: ['2024 R4'] }, b: { team: 'Neukoelln Hustlers', players: ['Kristaps Porzingis'], picks: ['2024 letzte Runde'] } },
  { date: '2024-08-03', label: 'Sommer 2024', a: { team: 'Fighting Illini', picks: [['2024 R1', 'Vancouver Curry-Wurst'], 'zweimal 2024 R4 (Ausgleichspick)'] }, b: { team: '3-POINT MAFIA', picks: ['2024 R1', '2024 letzte Runde', '2024 vorletzte Runde'] } },
  { date: '2024-08-02', label: 'Sommer 2024', a: { team: 'Vancouver Curry-Wurst', picks: ['2024 R1', '2025 letzte Runde'] }, b: { team: 'Fighting Illini', picks: ['2025 R1', '2024 letzte Runde'] } },
  { date: '2024-08-01', label: 'Sommer 2024', a: { team: 'Vancouver Curry-Wurst', picks: ['2024 R2', '2025 letzte Runde'] }, b: { team: 'Always Money In The BananaStand', picks: ['2025 R2 (geschützt)', '2024 letzte Runde'] } },
  { date: '2024-04-25', gets: [{ team: 'Double Dribble Trouble', players: ['Darius Garland', 'Herbert Jones', 'Anthony Black'], picks: ['2025 R4'] }, { team: 'Fighting Illini', players: ['Karl-Anthony Towns'], picks: ['2024 R3', ['2025 letzte Runde', 'Seagulls']] }, { team: 'Seagulls', players: ['LeBron James', 'Trey Murphy III', 'Noah Clowney'] }] },
  // Saison 2023/24
  { date: '2024-03-24', a: { team: 'Fighting Illini', players: ['Fred VanVleet'] }, b: { team: 'Kawhi So Serious', players: ['Herbert Jones'] } },
  { date: '2024-03-22', a: { team: 'Cooking Show', players: ['Trey Murphy III'], picks: ['2026 R1'] }, b: { team: 'Fighting Illini', players: ['Jalen Johnson', 'Bilal Coulibaly'], picks: ['2026 R4'] } },
  { date: '2024-02-25', a: { team: 'Fighting Illini', players: ['Immanuel Quickley'] }, b: { team: 'Always Money In The BananaStand', players: ['LeBron James', 'Amen Thompson'] } },
  { date: '2024-02-10', a: { team: 'Fighting Illini', players: ['Tyus Jones', 'Draymond Green', 'GG Jackson'], picks: ['2025 R1 (Swap)'] }, b: { team: 'Always Money In The BananaStand', players: ['Miles Bridges'], picks: ['2025 R1 (Swap)'] } },
  { date: '2024-02-02', a: { team: '3-POINT MAFIA', players: ['Immanuel Quickley'] }, b: { team: 'Fighting Illini', players: ['Bojan Bogdanovic', 'Nick Richards'] } },
  { date: '2024-01-22', a: { team: 'Fighting Illini', players: ['Chris Paul'] }, b: { team: 'Seagulls', players: ['Daniel Gafford'] } },
  { date: '2024-01-13', a: { team: 'Cooking Show', players: ['Fred VanVleet'], picks: ['2024 R6'] }, b: { team: 'Fighting Illini', players: ['Jalen Green', 'Cason Wallace'], picks: ['2024 R4'] } },
  { date: '2024-01-06', a: { team: 'Fighting Illini', players: ['Deandre Ayton', 'Andre Drummond'] }, b: { team: '3-POINT MAFIA', players: ['Mikal Bridges'] } },
  // Ende 2022 bis zum Draft 2023
  { date: '2023-10-07', a: { team: 'Neukoelln Hustlers', picks: ['2024 R4'] }, b: { team: 'Fighting Illini', players: ['Robert Williams III'], picks: ['2024 R6'] } },
  { date: '2023-10-03', a: { team: 'Vancouver Curry-Wurst', players: ['LeBron James'], picks: ['2023 R5', '2024 letzte Runde'] }, b: { team: 'Always Money In The BananaStand', picks: ['2023 R6', '2024 R4'] } },
  { date: '2023-10-03', a: { team: '3-POINT MAFIA', picks: ['2023 R2', '2025 R1'] }, b: { team: 'Fighting Illini', players: ['Shaedon Sharpe'], picks: ['2023 R4', '2025 letzte Runde'] } },
  { date: '2023-09-13', a: { team: 'Always Money In The BananaStand', picks: ['2024 R3'] }, b: { team: 'Kawhi So Serious', players: ['Jalen Brunson'], picks: ['2024 letzte Runde'] } },
  { date: '2023-09-13', a: { team: 'Anadolu Ballers', picks: ['2026 R1', '2023 R3 (Swap)'] }, b: { team: 'Fighting Illini', players: ['Austin Reaves'], picks: ['2026 letzte Runde', '2023 R3 (Swap)'] } },
  { date: '2023-09-13', a: { team: '3-POINT MAFIA', picks: ['2023 R3'] }, b: { team: 'Neukoelln Hustlers', players: ['Lonzo Ball'], picks: ['2023 R6'] } },
  { date: '2023-06-24', a: { team: 'Fighting Illini', players: ['Jrue Holiday', 'Kevin Porter Jr.', 'Jarrett Allen'], picks: ['2026 letzte Runde'] }, b: { team: 'Leaveland Cavaliers', players: ['Trae Young'], picks: ['2026 R1'] } },
  { date: '2023-03-07', a: { team: 'Fighting Illini', picks: ['2023 R2'] }, b: { team: 'Double Dribble Trouble', players: ['Jrue Holiday'], picks: ['2023 R6'] } },
  { date: '2023-03-07', a: { team: 'Fighting Illini', picks: ['2025 R4'] }, b: { team: 'S-Town Grizzlies', players: ['Jarrett Allen'], picks: ['2025 letzte Runde'] } },
  { date: '2023-03-06', a: { team: 'Always Money In The BananaStand', players: ['Giannis Antetokounmpo'], picks: ['2023 R6'] }, b: { team: 'Neukoelln Hustlers', players: ['LaMelo Ball'], picks: ['2023 R4'] } },
  // Die Spieler sind nicht mehr bekannt, wer die Picks abgab, hat Beyaz am 29.12.2026 bestätigt
  { date: '2022-07-03', label: '2022', a: { team: 'Seagulls', players: ['unbekannter Spieler'], picks: ['2023 R1', '2023 R2 (Swap)'] }, b: { team: 'Cooking Show', picks: ['2023 R6', '2023 R2 (Swap)'] } },
  { date: '2022-07-02', label: '2022', a: { team: 'Double Dribble Trouble', players: ['unbekannter Spieler'], picks: ['2023 R6'] }, b: { team: 'Vancouver Curry-Wurst', picks: ['2023 R3'] } },
  { date: '2022-07-01', label: '2022', a: { team: 'Seagulls', picks: ['2023 R3'] }, b: { team: 'Fighting Illini', players: ['Jaren Jackson Jr.'], picks: ['2023 R6'] } },
];
