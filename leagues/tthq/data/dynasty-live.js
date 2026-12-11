// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-11
//  Stand der Saisondaten: 2026-12-10
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-10","pool":344,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 21, expRank: 55, seasonRank: 13, shift: 0.2, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 22, expRank: 17, seasonRank: 73, shift: -0.23, source: "season" },
  { name: "Giannis Antetokounmpo", baseRank: 18, liveRank: 16, delta: 2, games: 21, expRank: 39, seasonRank: 14, shift: 0.09, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 21, delta: -2, games: 13, expRank: 23, seasonRank: 63, shift: -0.12, source: "season" },
  { name: "Donovan Mitchell", baseRank: 20, liveRank: 22, delta: -2, games: 23, expRank: 8, seasonRank: 19, shift: -0.08, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 18, delta: 3, games: 24, expRank: 159, seasonRank: 84, shift: 0.14, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 20, expRank: 230, seasonRank: 140, shift: 0.11, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 91, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 45, delta: -10, games: 20, expRank: 40, seasonRank: 167, shift: -0.24, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 43, delta: -7, games: 21, expRank: 52, seasonRank: 150, shift: -0.19, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 41, delta: -3, games: 24, expRank: 37, seasonRank: 65, shift: -0.08, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 36, delta: 5, games: 24, expRank: 64, seasonRank: 34, shift: 0.13, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 49, delta: -7, games: 22, expRank: 36, seasonRank: 114, shift: -0.16, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 34, delta: 9, games: 24, expRank: 149, seasonRank: 49, shift: 0.24, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 41, delta: 3, games: 22, expRank: 35, seasonRank: 20, shift: 0.08, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 44, delta: 7, games: 23, expRank: 193, seasonRank: 98, shift: 0.15, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 68, delta: -15, games: 19, expRank: 27, seasonRank: 128, shift: -0.25, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 68, delta: -14, games: 23, expRank: 31, seasonRank: 95, shift: -0.23, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 21, expRank: 21, seasonRank: 51, shift: -0.11, source: "season" },
  { name: "Domantas Sabonis", baseRank: 58, liveRank: 63, delta: -5, games: 22, expRank: 44, seasonRank: 78, shift: -0.08, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 69, delta: -7, games: 19, expRank: 53, seasonRank: 149, shift: -0.11, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 73, delta: -9, games: 23, expRank: 24, seasonRank: 66, shift: -0.14, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 83, delta: -17, games: 25, expRank: 29, seasonRank: 86, shift: -0.23, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 78, delta: -11, games: 22, expRank: 58, seasonRank: 159, shift: -0.15, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 77, delta: -8, games: 23, expRank: 9, seasonRank: 27, shift: -0.11, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 61, delta: 9, games: 24, expRank: 50, seasonRank: 16, shift: 0.14, source: "season" },
  { name: "James Harden", baseRank: 71, liveRank: 78, delta: -7, games: 22, expRank: 28, seasonRank: 58, shift: -0.1, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 65, delta: 7, games: 23, expRank: 41, seasonRank: 22, shift: 0.1, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 90, delta: -16, games: 23, expRank: 20, seasonRank: 83, shift: -0.19, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 60, delta: 16, games: 22, expRank: 96, seasonRank: 15, shift: 0.24, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 96, delta: -14, games: 14, expRank: 69, seasonRank: 205, shift: -0.16, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 92, delta: -8, games: 20, expRank: 94, seasonRank: 145, shift: -0.09, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 67, delta: 18, games: 24, expRank: 121, seasonRank: 31, shift: 0.24, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 72, delta: 15, games: 24, expRank: 99, seasonRank: 33, shift: 0.19, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 77, delta: 13, games: 22, expRank: 67, seasonRank: 26, shift: 0.15, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 79, delta: 12, games: 23, expRank: 83, seasonRank: 36, shift: 0.14, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 104, delta: -12, games: 24, expRank: 66, seasonRank: 142, shift: -0.12, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 110, delta: -13, games: 16, expRank: 59, seasonRank: 162, shift: -0.13, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 131, delta: -28, games: 23, expRank: 51, seasonRank: 185, shift: -0.24, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 91, delta: 15, games: 24, expRank: 148, seasonRank: 75, shift: 0.15, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 125, delta: -14, games: 23, expRank: 101, seasonRank: 170, shift: -0.12, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 127, delta: -15, games: 24, expRank: 65, seasonRank: 143, shift: -0.12, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 106, delta: 10, games: 23, expRank: 74, seasonRank: 44, shift: 0.09, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 134, delta: -17, games: 17, expRank: 125, seasonRank: 249, shift: -0.13, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 109, delta: 11, games: 23, expRank: 103, seasonRank: 53, shift: 0.1, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 107, delta: 15, games: 23, expRank: 119, seasonRank: 50, shift: 0.13, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 148, delta: -25, games: 23, expRank: 87, seasonRank: 282, shift: -0.19, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 109, delta: 17, games: 19, expRank: 268, seasonRank: 132, shift: 0.15, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 116, delta: 17, games: 25, expRank: 102, seasonRank: 42, shift: 0.13, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 124, delta: 18, games: 21, expRank: 93, seasonRank: 41, shift: 0.14, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 130, delta: 15, games: 22, expRank: 127, seasonRank: 62, shift: 0.11, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 118, delta: 29, games: 19, expRank: 135, seasonRank: 35, shift: 0.22, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 126, delta: 28, games: 23, expRank: 173, seasonRank: 45, shift: 0.2, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 181, delta: -25, games: 23, expRank: 60, seasonRank: 158, shift: -0.15, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 178, delta: -21, games: 23, expRank: 70, seasonRank: 160, shift: -0.13, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 140, delta: 21, games: 23, expRank: 153, seasonRank: 60, shift: 0.14, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 21, expRank: 100, seasonRank: 200, shift: -0.1, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 181, delta: -17, games: 19, expRank: 73, seasonRank: 148, shift: -0.1, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 191, delta: -22, games: 20, expRank: 110, seasonRank: 219, shift: -0.12, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 195, delta: -20, games: 18, expRank: 115, seasonRank: 248, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 158, delta: 22, games: 23, expRank: 196, seasonRank: 99, shift: 0.13, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 212, delta: -19, games: 23, expRank: 97, seasonRank: 176, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 165, delta: 32, games: 20, expRank: 144, seasonRank: 40, shift: 0.18, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 174, delta: 25, games: 25, expRank: 145, seasonRank: 61, shift: 0.14, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 226, delta: -18, games: 19, expRank: 141, seasonRank: 253, shift: -0.09, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 238, delta: -28, games: 20, expRank: 98, seasonRank: 231, shift: -0.13, source: "season" },
  { name: "Pelle Larsson", baseRank: 211, liveRank: 195, delta: 16, games: 20, expRank: 192, seasonRank: 122, shift: 0.08, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 199, delta: 30, games: 14, expRank: 309, seasonRank: 141, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 204, delta: 30, games: 24, expRank: 339, seasonRank: 172, shift: 0.14, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 221, delta: 23, games: 19, expRank: 235, seasonRank: 118, shift: 0.1, source: "season" },
  { name: "Isaiah Joe", baseRank: 249, liveRank: 228, delta: 21, games: 13, expRank: 120, seasonRank: 55, shift: 0.09, source: "season" },
  { name: "Danny Wolf", baseRank: 251, liveRank: 231, delta: 20, games: 18, expRank: 249, seasonRank: 166, shift: 0.08, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 19, expRank: 310, seasonRank: 120, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 283, delta: -30, games: 19, expRank: 133, seasonRank: 286, shift: -0.11, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 231, delta: 28, games: 20, expRank: 205, seasonRank: 107, shift: 0.12, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 292, delta: -27, games: 24, expRank: 132, seasonRank: 239, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 242, delta: 27, games: 21, expRank: 337, seasonRank: 209, shift: 0.11, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 263, delta: 24, games: 22, expRank: 335, seasonRank: 213, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 280, delta: 31, games: 20, expRank: 189, seasonRank: 93, shift: 0.1, source: "season" },
  { name: "Ziaire Williams", baseRank: 342, liveRank: 311, delta: 31, games: 20, expRank: 224, seasonRank: 133, shift: 0.09, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 354, delta: 30, games: 23, expRank: 154, seasonRank: 79, shift: 0.08, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 379, delta: 50, games: 24, expRank: 324, seasonRank: 192, shift: 0.12, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 439, delta: 42, games: 16, expRank: 325, seasonRank: 135, shift: 0.09, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 464, delta: 57, games: 21, expRank: 276, seasonRank: 129, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 497, delta: 52, games: 23, expRank: 326, seasonRank: 196, shift: 0.1, source: "season" }
];
