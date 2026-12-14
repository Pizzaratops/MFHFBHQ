// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-14
//  Stand der Saisondaten: 2026-12-13
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-13","pool":341,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Jalen Johnson", baseRank: 8, liveRank: 10, delta: -2, games: 21, expRank: 19, seasonRank: 71, shift: -0.2, source: "season" },
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 23, expRank: 55, seasonRank: 13, shift: 0.21, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 24, expRank: 17, seasonRank: 61, shift: -0.2, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 22, delta: -3, games: 14, expRank: 23, seasonRank: 70, shift: -0.14, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 18, delta: 3, games: 26, expRank: 158, seasonRank: 90, shift: 0.13, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 21, expRank: 229, seasonRank: 145, shift: 0.1, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 27, delta: -2, games: 17, expRank: 14, seasonRank: 32, shift: -0.08, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 25, expRank: 26, seasonRank: 50, shift: -0.09, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 88, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 21, expRank: 40, seasonRank: 141, shift: -0.22, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 22, expRank: 52, seasonRank: 156, shift: -0.2, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 42, delta: -4, games: 25, expRank: 37, seasonRank: 73, shift: -0.1, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 36, delta: 5, games: 25, expRank: 64, seasonRank: 36, shift: 0.12, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 50, delta: -8, games: 24, expRank: 36, seasonRank: 113, shift: -0.17, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 26, expRank: 148, seasonRank: 63, shift: 0.2, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 44, delta: 7, games: 23, expRank: 192, seasonRank: 97, shift: 0.15, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 20, expRank: 27, seasonRank: 116, shift: -0.23, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 67, delta: -13, games: 24, expRank: 31, seasonRank: 89, shift: -0.22, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 22, expRank: 21, seasonRank: 46, shift: -0.1, source: "season" },
  { name: "Domantas Sabonis", baseRank: 58, liveRank: 63, delta: -5, games: 22, expRank: 44, seasonRank: 80, shift: -0.08, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 68, delta: -6, games: 20, expRank: 53, seasonRank: 130, shift: -0.1, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 24, expRank: 24, seasonRank: 56, shift: -0.11, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 82, delta: -16, games: 26, expRank: 29, seasonRank: 82, shift: -0.22, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 79, delta: -12, games: 23, expRank: 58, seasonRank: 166, shift: -0.16, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 76, delta: -7, games: 25, expRank: 9, seasonRank: 22, shift: -0.09, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 61, delta: 9, games: 25, expRank: 50, seasonRank: 17, shift: 0.14, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 90, delta: -16, games: 25, expRank: 20, seasonRank: 79, shift: -0.19, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 59, delta: 17, games: 22, expRank: 96, seasonRank: 14, shift: 0.25, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 96, delta: -14, games: 15, expRank: 69, seasonRank: 196, shift: -0.16, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 93, delta: -9, games: 22, expRank: 94, seasonRank: 153, shift: -0.11, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 65, delta: 20, games: 25, expRank: 120, seasonRank: 28, shift: 0.26, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 69, delta: 18, games: 25, expRank: 99, seasonRank: 27, shift: 0.23, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 77, delta: 13, games: 23, expRank: 67, seasonRank: 26, shift: 0.16, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 81, delta: 10, games: 25, expRank: 83, seasonRank: 43, shift: 0.12, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 103, delta: -11, games: 25, expRank: 66, seasonRank: 134, shift: -0.11, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 110, delta: -13, games: 16, expRank: 59, seasonRank: 162, shift: -0.13, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 131, delta: -28, games: 24, expRank: 51, seasonRank: 186, shift: -0.24, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 93, delta: 13, games: 26, expRank: 147, seasonRank: 83, shift: 0.13, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 126, delta: -15, games: 24, expRank: 101, seasonRank: 174, shift: -0.12, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 128, delta: -16, games: 25, expRank: 65, seasonRank: 151, shift: -0.13, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 104, delta: 12, games: 24, expRank: 74, seasonRank: 39, shift: 0.11, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 134, delta: -17, games: 18, expRank: 124, seasonRank: 246, shift: -0.14, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 104, delta: 16, games: 24, expRank: 103, seasonRank: 40, shift: 0.14, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 109, delta: 13, games: 25, expRank: 118, seasonRank: 58, shift: 0.11, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 147, delta: -24, games: 24, expRank: 87, seasonRank: 268, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 106, delta: 20, games: 20, expRank: 267, seasonRank: 119, shift: 0.17, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 116, delta: 17, games: 26, expRank: 102, seasonRank: 41, shift: 0.14, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 124, delta: 18, games: 22, expRank: 93, seasonRank: 42, shift: 0.14, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 23, expRank: 126, seasonRank: 67, shift: 0.1, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 117, delta: 30, games: 20, expRank: 134, seasonRank: 33, shift: 0.23, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 125, delta: 29, games: 24, expRank: 172, seasonRank: 44, shift: 0.21, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 185, delta: -29, games: 24, expRank: 60, seasonRank: 178, shift: -0.17, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 179, delta: -22, games: 24, expRank: 70, seasonRank: 161, shift: -0.13, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 139, delta: 22, games: 23, expRank: 152, seasonRank: 59, shift: 0.14, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 177, delta: -15, games: 22, expRank: 100, seasonRank: 176, shift: -0.09, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 178, delta: -14, games: 20, expRank: 73, seasonRank: 132, shift: -0.08, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 194, delta: -25, games: 21, expRank: 109, seasonRank: 231, shift: -0.14, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 195, delta: -20, games: 20, expRank: 114, seasonRank: 238, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 156, delta: 24, games: 24, expRank: 195, seasonRank: 92, shift: 0.15, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 212, delta: -19, games: 24, expRank: 97, seasonRank: 173, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 167, delta: 30, games: 21, expRank: 143, seasonRank: 45, shift: 0.17, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 167, delta: 32, games: 26, expRank: 144, seasonRank: 48, shift: 0.17, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 227, delta: -19, games: 19, expRank: 140, seasonRank: 255, shift: -0.09, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 240, delta: -30, games: 21, expRank: 98, seasonRank: 236, shift: -0.13, source: "season" },
  { name: "Pelle Larsson", baseRank: 211, liveRank: 195, delta: 16, games: 20, expRank: 191, seasonRank: 122, shift: 0.08, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 307, seasonRank: 142, shift: 0.14, source: "season" },
  { name: "Brice Sensabaugh", baseRank: 231, liveRank: 211, delta: 20, games: 26, expRank: 243, seasonRank: 155, shift: 0.09, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 204, delta: 30, games: 25, expRank: 336, seasonRank: 170, shift: 0.14, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 223, delta: 21, games: 20, expRank: 234, seasonRank: 126, shift: 0.09, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 20, expRank: 308, seasonRank: 123, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 285, delta: -32, games: 20, expRank: 132, seasonRank: 291, shift: -0.12, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 229, delta: 30, games: 21, expRank: 204, seasonRank: 105, shift: 0.12, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 294, delta: -29, games: 25, expRank: 131, seasonRank: 244, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 243, delta: 26, games: 22, expRank: 334, seasonRank: 213, shift: 0.1, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 262, delta: 25, games: 23, expRank: 332, seasonRank: 211, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 283, delta: 28, games: 22, expRank: 188, seasonRank: 101, shift: 0.1, source: "season" },
  { name: "Bones Hyland", baseRank: 312, liveRank: 283, delta: 29, games: 26, expRank: 208, seasonRank: 117, shift: 0.1, source: "season" },
  { name: "Ziaire Williams", baseRank: 342, liveRank: 315, delta: 27, games: 21, expRank: 223, seasonRank: 143, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 23, expRank: 235, seasonRank: 107, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 352, delta: 32, games: 24, expRank: 153, seasonRank: 76, shift: 0.09, source: "season" },
  { name: "Buddy Hield", baseRank: 413, liveRank: 380, delta: 33, games: 22, expRank: 274, seasonRank: 121, shift: 0.08, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 379, delta: 50, games: 25, expRank: 321, seasonRank: 192, shift: 0.12, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 439, delta: 42, games: 16, expRank: 322, seasonRank: 136, shift: 0.09, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 464, delta: 57, games: 21, expRank: 275, seasonRank: 129, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 500, delta: 49, games: 24, expRank: 323, seasonRank: 202, shift: 0.09, source: "season" }
];
