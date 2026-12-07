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
  { name: "Darryn Peterson", baseRank: 21, liveRank: 18, delta: 3, games: 24, expRank: 158, seasonRank: 81, shift: 0.15, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 19, expRank: 227, seasonRank: 144, shift: 0.09, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 27, delta: -2, games: 14, expRank: 14, seasonRank: 36, shift: -0.08, source: "season" },
  { name: "Franz Wagner", baseRank: 31, liveRank: 28, delta: 3, games: 21, expRank: 38, seasonRank: 21, shift: 0.09, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 37, delta: -4, games: 23, expRank: 26, seasonRank: 59, shift: -0.11, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 91, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 18, expRank: 40, seasonRank: 153, shift: -0.21, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 20, expRank: 52, seasonRank: 160, shift: -0.19, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 36, delta: 5, games: 23, expRank: 63, seasonRank: 34, shift: 0.12, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 49, delta: -7, games: 22, expRank: 36, seasonRank: 112, shift: -0.16, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 23, expRank: 148, seasonRank: 54, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 22, expRank: 35, seasonRank: 18, shift: 0.1, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 45, delta: 6, games: 21, expRank: 192, seasonRank: 102, shift: 0.14, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 18, expRank: 27, seasonRank: 121, shift: -0.23, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 66, delta: -12, games: 21, expRank: 31, seasonRank: 90, shift: -0.21, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 20, expRank: 21, seasonRank: 50, shift: -0.1, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 70, delta: -8, games: 17, expRank: 53, seasonRank: 174, shift: -0.12, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 22, expRank: 24, seasonRank: 58, shift: -0.11, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 82, delta: -16, games: 24, expRank: 29, seasonRank: 84, shift: -0.22, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 78, delta: -11, games: 20, expRank: 58, seasonRank: 165, shift: -0.15, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 78, delta: -9, games: 23, expRank: 9, seasonRank: 30, shift: -0.13, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 60, delta: 10, games: 23, expRank: 50, seasonRank: 15, shift: 0.15, source: "season" },
  { name: "James Harden", baseRank: 71, liveRank: 78, delta: -7, games: 21, expRank: 28, seasonRank: 57, shift: -0.09, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 66, delta: 6, games: 22, expRank: 41, seasonRank: 22, shift: 0.09, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 89, delta: -15, games: 22, expRank: 20, seasonRank: 79, shift: -0.18, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 62, delta: 14, games: 20, expRank: 95, seasonRank: 19, shift: 0.2, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 95, delta: -13, games: 13, expRank: 68, seasonRank: 191, shift: -0.14, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 92, delta: -8, games: 20, expRank: 93, seasonRank: 146, shift: -0.09, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 69, delta: 16, games: 23, expRank: 120, seasonRank: 46, shift: 0.2, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 73, delta: 14, games: 23, expRank: 98, seasonRank: 37, shift: 0.17, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 78, delta: 12, games: 21, expRank: 66, seasonRank: 27, shift: 0.14, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 23, expRank: 82, seasonRank: 38, shift: 0.13, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 105, delta: -13, games: 23, expRank: 65, seasonRank: 150, shift: -0.13, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 112, delta: -15, games: 14, expRank: 59, seasonRank: 199, shift: -0.14, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 128, delta: -25, games: 22, expRank: 51, seasonRank: 167, shift: -0.21, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 91, delta: 15, games: 24, expRank: 147, seasonRank: 75, shift: 0.15, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 122, delta: -11, games: 22, expRank: 100, seasonRank: 157, shift: -0.1, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 127, delta: -15, games: 23, expRank: 64, seasonRank: 145, shift: -0.12, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 107, delta: 9, games: 21, expRank: 73, seasonRank: 44, shift: 0.08, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 131, delta: -14, games: 15, expRank: 124, seasonRank: 231, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 107, delta: 13, games: 22, expRank: 102, seasonRank: 47, shift: 0.11, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 111, delta: 11, games: 22, expRank: 118, seasonRank: 61, shift: 0.1, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 148, delta: -25, games: 22, expRank: 86, seasonRank: 279, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 108, delta: 18, games: 18, expRank: 265, seasonRank: 124, shift: 0.15, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 119, delta: 14, games: 24, expRank: 101, seasonRank: 49, shift: 0.11, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 121, delta: 21, games: 19, expRank: 92, seasonRank: 33, shift: 0.16, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 21, expRank: 126, seasonRank: 66, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 122, delta: 25, games: 17, expRank: 134, seasonRank: 40, shift: 0.19, source: "season" },
  { name: "John Collins", baseRank: 149, liveRank: 163, delta: -14, games: 22, expRank: 67, seasonRank: 142, shift: -0.09, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 120, delta: 34, games: 21, expRank: 172, seasonRank: 29, shift: 0.25, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 181, delta: -25, games: 22, expRank: 60, seasonRank: 161, shift: -0.15, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 180, delta: -23, games: 21, expRank: 69, seasonRank: 175, shift: -0.14, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 147, delta: 14, games: 22, expRank: 152, seasonRank: 85, shift: 0.09, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 19, expRank: 99, seasonRank: 206, shift: -0.1, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 179, delta: -15, games: 17, expRank: 72, seasonRank: 139, shift: -0.09, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 192, delta: -23, games: 18, expRank: 109, seasonRank: 234, shift: -0.13, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 196, delta: -21, games: 17, expRank: 114, seasonRank: 261, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 160, delta: 20, games: 22, expRank: 194, seasonRank: 105, shift: 0.11, source: "season" },
  { name: "Jaylen Wells", baseRank: 190, liveRank: 173, delta: 17, games: 24, expRank: 212, seasonRank: 130, shift: 0.1, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 211, delta: -18, games: 23, expRank: 96, seasonRank: 169, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 160, delta: 37, games: 18, expRank: 143, seasonRank: 28, shift: 0.21, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 176, delta: 23, games: 24, expRank: 144, seasonRank: 65, shift: 0.12, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 243, delta: -33, games: 18, expRank: 97, seasonRank: 272, shift: -0.14, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 306, seasonRank: 143, shift: 0.13, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 207, delta: 27, games: 23, expRank: 335, seasonRank: 181, shift: 0.12, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 222, delta: 22, games: 17, expRank: 232, seasonRank: 116, shift: 0.09, source: "season" },
  { name: "Isaiah Joe", baseRank: 249, liveRank: 230, delta: 19, games: 12, expRank: 119, seasonRank: 55, shift: 0.08, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 19, expRank: 307, seasonRank: 120, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 281, delta: -28, games: 18, expRank: 132, seasonRank: 274, shift: -0.1, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 229, delta: 30, games: 19, expRank: 203, seasonRank: 99, shift: 0.12, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 292, delta: -27, games: 24, expRank: 131, seasonRank: 238, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 245, delta: 24, games: 19, expRank: 333, seasonRank: 215, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 281, delta: 30, games: 20, expRank: 188, seasonRank: 93, shift: 0.1, source: "season" },
  { name: "Ziaire Williams", baseRank: 342, liveRank: 311, delta: 31, games: 20, expRank: 222, seasonRank: 132, shift: 0.09, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 20, expRank: 233, seasonRank: 100, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 353, delta: 31, games: 23, expRank: 153, seasonRank: 77, shift: 0.08, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 384, delta: 45, games: 23, expRank: 321, seasonRank: 198, shift: 0.11, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 437, delta: 44, games: 15, expRank: 322, seasonRank: 123, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 463, delta: 58, games: 21, expRank: 273, seasonRank: 127, shift: 0.12, source: "season" }
];
