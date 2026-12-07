// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-07
//  Stand der Saisondaten: 2026-12-06
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-06","pool":340,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 21, expRank: 55, seasonRank: 13, shift: 0.2, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 22, expRank: 17, seasonRank: 74, shift: -0.23, source: "season" },
  { name: "Giannis Antetokounmpo", baseRank: 18, liveRank: 16, delta: 2, games: 20, expRank: 39, seasonRank: 14, shift: 0.09, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 23, expRank: 158, seasonRank: 91, shift: 0.12, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 18, expRank: 227, seasonRank: 151, shift: 0.08, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 27, delta: -2, games: 14, expRank: 14, seasonRank: 36, shift: -0.08, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 22, expRank: 26, seasonRank: 56, shift: -0.1, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 89, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 18, expRank: 40, seasonRank: 152, shift: -0.21, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 20, expRank: 52, seasonRank: 160, shift: -0.19, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 42, delta: -4, games: 22, expRank: 37, seasonRank: 71, shift: -0.09, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 36, delta: 5, games: 23, expRank: 63, seasonRank: 34, shift: 0.12, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 49, delta: -7, games: 21, expRank: 36, seasonRank: 106, shift: -0.15, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 23, expRank: 148, seasonRank: 54, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 21, expRank: 35, seasonRank: 17, shift: 0.1, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 45, delta: 6, games: 21, expRank: 192, seasonRank: 102, shift: 0.14, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 18, expRank: 27, seasonRank: 122, shift: -0.23, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 66, delta: -12, games: 21, expRank: 31, seasonRank: 90, shift: -0.21, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 19, expRank: 21, seasonRank: 52, shift: -0.11, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 70, delta: -8, games: 17, expRank: 53, seasonRank: 173, shift: -0.12, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 22, expRank: 24, seasonRank: 59, shift: -0.12, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 81, delta: -15, games: 23, expRank: 29, seasonRank: 81, shift: -0.2, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 78, delta: -11, games: 20, expRank: 58, seasonRank: 164, shift: -0.15, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 78, delta: -9, games: 23, expRank: 9, seasonRank: 30, shift: -0.13, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 60, delta: 10, games: 23, expRank: 50, seasonRank: 15, shift: 0.15, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 65, delta: 7, games: 22, expRank: 41, seasonRank: 21, shift: 0.1, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 89, delta: -15, games: 22, expRank: 20, seasonRank: 79, shift: -0.18, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 62, delta: 14, games: 20, expRank: 95, seasonRank: 19, shift: 0.2, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 95, delta: -13, games: 12, expRank: 68, seasonRank: 207, shift: -0.15, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 92, delta: -8, games: 20, expRank: 93, seasonRank: 145, shift: -0.09, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 71, delta: 14, games: 22, expRank: 120, seasonRank: 50, shift: 0.18, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 73, delta: 14, games: 23, expRank: 98, seasonRank: 37, shift: 0.17, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 78, delta: 12, games: 21, expRank: 66, seasonRank: 26, shift: 0.15, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 23, expRank: 82, seasonRank: 38, shift: 0.13, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 105, delta: -13, games: 22, expRank: 65, seasonRank: 155, shift: -0.13, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 112, delta: -15, games: 14, expRank: 59, seasonRank: 199, shift: -0.14, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 128, delta: -25, games: 21, expRank: 51, seasonRank: 174, shift: -0.22, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 94, delta: 12, games: 23, expRank: 147, seasonRank: 87, shift: 0.12, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 122, delta: -11, games: 22, expRank: 100, seasonRank: 157, shift: -0.1, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 127, delta: -15, games: 23, expRank: 64, seasonRank: 144, shift: -0.12, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 107, delta: 9, games: 21, expRank: 73, seasonRank: 45, shift: 0.08, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 131, delta: -14, games: 15, expRank: 124, seasonRank: 232, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 108, delta: 12, games: 22, expRank: 102, seasonRank: 48, shift: 0.11, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 111, delta: 11, games: 22, expRank: 118, seasonRank: 61, shift: 0.1, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 147, delta: -24, games: 21, expRank: 86, seasonRank: 277, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 108, delta: 18, games: 17, expRank: 265, seasonRank: 120, shift: 0.15, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 116, delta: 17, games: 23, expRank: 101, seasonRank: 39, shift: 0.14, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 121, delta: 21, games: 19, expRank: 92, seasonRank: 33, shift: 0.16, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 20, expRank: 126, seasonRank: 65, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 122, delta: 25, games: 17, expRank: 134, seasonRank: 41, shift: 0.18, source: "season" },
  { name: "John Collins", baseRank: 149, liveRank: 163, delta: -14, games: 22, expRank: 67, seasonRank: 141, shift: -0.09, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 119, delta: 35, games: 21, expRank: 172, seasonRank: 27, shift: 0.26, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 181, delta: -25, games: 22, expRank: 60, seasonRank: 161, shift: -0.15, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 180, delta: -23, games: 21, expRank: 69, seasonRank: 176, shift: -0.14, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 147, delta: 14, games: 22, expRank: 152, seasonRank: 85, shift: 0.09, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 19, expRank: 99, seasonRank: 206, shift: -0.1, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 178, delta: -14, games: 17, expRank: 72, seasonRank: 134, shift: -0.08, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 193, delta: -24, games: 18, expRank: 109, seasonRank: 236, shift: -0.13, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 196, delta: -21, games: 17, expRank: 114, seasonRank: 261, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 160, delta: 20, games: 22, expRank: 194, seasonRank: 104, shift: 0.12, source: "season" },
  { name: "Jaylen Wells", baseRank: 190, liveRank: 172, delta: 18, games: 24, expRank: 212, seasonRank: 128, shift: 0.1, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 209, delta: -16, games: 22, expRank: 96, seasonRank: 163, shift: -0.08, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 160, delta: 37, games: 18, expRank: 143, seasonRank: 28, shift: 0.21, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 175, delta: 24, games: 24, expRank: 144, seasonRank: 64, shift: 0.13, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 243, delta: -33, games: 18, expRank: 97, seasonRank: 273, shift: -0.15, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 306, seasonRank: 142, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 207, delta: 27, games: 22, expRank: 335, seasonRank: 179, shift: 0.12, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 222, delta: 22, games: 17, expRank: 232, seasonRank: 116, shift: 0.09, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 208, delta: 44, games: 19, expRank: 307, seasonRank: 121, shift: 0.19, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 279, delta: -26, games: 17, expRank: 132, seasonRank: 272, shift: -0.1, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 228, delta: 31, games: 18, expRank: 203, seasonRank: 96, shift: 0.13, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 292, delta: -27, games: 24, expRank: 131, seasonRank: 240, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 245, delta: 24, games: 19, expRank: 333, seasonRank: 216, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 286, delta: 25, games: 19, expRank: 188, seasonRank: 105, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 20, expRank: 233, seasonRank: 99, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 350, delta: 34, games: 22, expRank: 153, seasonRank: 70, shift: 0.09, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 383, delta: 46, games: 23, expRank: 321, seasonRank: 197, shift: 0.11, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 437, delta: 44, games: 15, expRank: 322, seasonRank: 124, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 463, delta: 58, games: 21, expRank: 273, seasonRank: 126, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 507, delta: 42, games: 21, expRank: 323, seasonRank: 211, shift: 0.08, source: "season" }
];
