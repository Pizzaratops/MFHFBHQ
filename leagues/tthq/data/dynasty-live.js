// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-13
//  Stand der Saisondaten: 2026-12-12
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-12","pool":338,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 22, expRank: 55, seasonRank: 13, shift: 0.21, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 22, delta: -5, games: 23, expRank: 17, seasonRank: 81, shift: -0.25, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 22, delta: -3, games: 14, expRank: 23, seasonRank: 71, shift: -0.14, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 18, delta: 3, games: 25, expRank: 157, seasonRank: 85, shift: 0.14, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 21, expRank: 228, seasonRank: 143, shift: 0.1, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 25, expRank: 26, seasonRank: 48, shift: -0.08, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 88, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 21, expRank: 40, seasonRank: 138, shift: -0.21, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 43, delta: -7, games: 21, expRank: 52, seasonRank: 149, shift: -0.18, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 42, delta: -4, games: 25, expRank: 37, seasonRank: 73, shift: -0.1, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 37, delta: 4, games: 25, expRank: 63, seasonRank: 36, shift: 0.12, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 49, delta: -7, games: 23, expRank: 36, seasonRank: 109, shift: -0.16, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 25, expRank: 147, seasonRank: 60, shift: 0.2, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 44, delta: 7, games: 23, expRank: 191, seasonRank: 97, shift: 0.15, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 20, expRank: 27, seasonRank: 117, shift: -0.24, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 67, delta: -13, games: 23, expRank: 31, seasonRank: 92, shift: -0.22, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 22, expRank: 21, seasonRank: 45, shift: -0.09, source: "season" },
  { name: "Domantas Sabonis", baseRank: 58, liveRank: 63, delta: -5, games: 22, expRank: 44, seasonRank: 82, shift: -0.09, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 69, delta: -7, games: 19, expRank: 53, seasonRank: 146, shift: -0.11, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 73, delta: -9, games: 23, expRank: 24, seasonRank: 62, shift: -0.13, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 83, delta: -17, games: 26, expRank: 29, seasonRank: 84, shift: -0.22, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 78, delta: -11, games: 23, expRank: 58, seasonRank: 162, shift: -0.16, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 76, delta: -7, games: 24, expRank: 9, seasonRank: 23, shift: -0.09, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 60, delta: 10, games: 24, expRank: 50, seasonRank: 15, shift: 0.15, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 65, delta: 7, games: 23, expRank: 41, seasonRank: 22, shift: 0.1, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 89, delta: -15, games: 24, expRank: 20, seasonRank: 80, shift: -0.19, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 60, delta: 16, games: 22, expRank: 95, seasonRank: 14, shift: 0.24, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 96, delta: -14, games: 15, expRank: 68, seasonRank: 193, shift: -0.16, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 91, delta: -7, games: 21, expRank: 93, seasonRank: 139, shift: -0.09, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 66, delta: 19, games: 25, expRank: 119, seasonRank: 30, shift: 0.25, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 70, delta: 17, games: 25, expRank: 98, seasonRank: 29, shift: 0.22, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 78, delta: 12, games: 22, expRank: 66, seasonRank: 27, shift: 0.14, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 79, delta: 12, games: 24, expRank: 82, seasonRank: 37, shift: 0.14, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 103, delta: -11, games: 25, expRank: 65, seasonRank: 132, shift: -0.11, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 110, delta: -13, games: 16, expRank: 59, seasonRank: 158, shift: -0.12, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 131, delta: -28, games: 24, expRank: 51, seasonRank: 183, shift: -0.24, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 92, delta: 14, games: 25, expRank: 146, seasonRank: 77, shift: 0.15, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 124, delta: -13, games: 23, expRank: 100, seasonRank: 167, shift: -0.11, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 128, delta: -16, games: 25, expRank: 64, seasonRank: 148, shift: -0.13, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 106, delta: 10, games: 23, expRank: 73, seasonRank: 44, shift: 0.09, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 134, delta: -17, games: 17, expRank: 123, seasonRank: 246, shift: -0.14, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 109, delta: 11, games: 23, expRank: 102, seasonRank: 53, shift: 0.1, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 109, delta: 13, games: 24, expRank: 117, seasonRank: 56, shift: 0.11, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 148, delta: -25, games: 23, expRank: 86, seasonRank: 275, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 108, delta: 18, games: 19, expRank: 265, seasonRank: 126, shift: 0.15, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 116, delta: 17, games: 25, expRank: 101, seasonRank: 42, shift: 0.13, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 124, delta: 18, games: 21, expRank: 92, seasonRank: 41, shift: 0.14, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 23, expRank: 125, seasonRank: 68, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 117, delta: 30, games: 20, expRank: 133, seasonRank: 34, shift: 0.23, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 125, delta: 29, games: 24, expRank: 171, seasonRank: 43, shift: 0.21, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 185, delta: -29, games: 24, expRank: 60, seasonRank: 177, shift: -0.17, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 179, delta: -22, games: 24, expRank: 69, seasonRank: 157, shift: -0.13, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 140, delta: 21, games: 23, expRank: 151, seasonRank: 59, shift: 0.14, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 21, expRank: 99, seasonRank: 199, shift: -0.11, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 181, delta: -17, games: 19, expRank: 72, seasonRank: 144, shift: -0.1, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 194, delta: -25, games: 21, expRank: 108, seasonRank: 228, shift: -0.14, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 195, delta: -20, games: 19, expRank: 113, seasonRank: 242, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 158, delta: 22, games: 23, expRank: 194, seasonRank: 99, shift: 0.13, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 212, delta: -19, games: 24, expRank: 96, seasonRank: 173, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 165, delta: 32, games: 20, expRank: 142, seasonRank: 40, shift: 0.18, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 167, delta: 32, games: 26, expRank: 143, seasonRank: 47, shift: 0.18, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 227, delta: -19, games: 19, expRank: 139, seasonRank: 251, shift: -0.09, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 238, delta: -28, games: 20, expRank: 97, seasonRank: 229, shift: -0.13, source: "season" },
  { name: "Pelle Larsson", baseRank: 211, liveRank: 194, delta: 17, games: 20, expRank: 190, seasonRank: 119, shift: 0.08, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 305, seasonRank: 140, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 205, delta: 29, games: 24, expRank: 333, seasonRank: 171, shift: 0.13, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 221, delta: 23, games: 19, expRank: 233, seasonRank: 116, shift: 0.1, source: "season" },
  { name: "Isaiah Joe", baseRank: 249, liveRank: 227, delta: 22, games: 13, expRank: 118, seasonRank: 50, shift: 0.09, source: "season" },
  { name: "Danny Wolf", baseRank: 251, liveRank: 231, delta: 20, games: 18, expRank: 246, seasonRank: 164, shift: 0.08, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 20, expRank: 306, seasonRank: 121, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 285, delta: -32, games: 20, expRank: 131, seasonRank: 289, shift: -0.12, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 230, delta: 29, games: 21, expRank: 203, seasonRank: 105, shift: 0.12, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 292, delta: -27, games: 24, expRank: 130, seasonRank: 236, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 243, delta: 26, games: 22, expRank: 331, seasonRank: 211, shift: 0.1, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 264, delta: 23, games: 22, expRank: 329, seasonRank: 212, shift: 0.08, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 280, delta: 31, games: 21, expRank: 187, seasonRank: 93, shift: 0.1, source: "season" },
  { name: "Ziaire Williams", baseRank: 342, liveRank: 315, delta: 27, games: 21, expRank: 222, seasonRank: 142, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 351, delta: 33, games: 24, expRank: 152, seasonRank: 74, shift: 0.09, source: "season" },
  { name: "Buddy Hield", baseRank: 413, liveRank: 381, delta: 32, games: 21, expRank: 272, seasonRank: 120, shift: 0.08, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 379, delta: 50, games: 24, expRank: 319, seasonRank: 189, shift: 0.12, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 439, delta: 42, games: 16, expRank: 320, seasonRank: 133, shift: 0.09, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 463, delta: 58, games: 21, expRank: 273, seasonRank: 127, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 498, delta: 51, games: 23, expRank: 321, seasonRank: 196, shift: 0.1, source: "season" }
];
