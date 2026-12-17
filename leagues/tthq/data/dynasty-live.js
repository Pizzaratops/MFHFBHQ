// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-17
//  Stand der Saisondaten: 2026-12-16
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-16","pool":349,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Jalen Johnson", baseRank: 8, liveRank: 10, delta: -2, games: 21, expRank: 20, seasonRank: 71, shift: -0.19, source: "season" },
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 23, expRank: 56, seasonRank: 13, shift: 0.22, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 20, delta: -3, games: 25, expRank: 17, seasonRank: 52, shift: -0.18, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 22, delta: -3, games: 16, expRank: 24, seasonRank: 61, shift: -0.13, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 27, expRank: 161, seasonRank: 98, shift: 0.12, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 23, expRank: 233, seasonRank: 157, shift: 0.09, source: "season" },
  { name: "Franz Wagner", baseRank: 31, liveRank: 28, delta: 3, games: 23, expRank: 39, seasonRank: 22, shift: 0.09, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 37, delta: -4, games: 27, expRank: 27, seasonRank: 59, shift: -0.11, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 39, delta: -5, games: 20, expRank: 33, seasonRank: 77, shift: -0.13, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 23, expRank: 41, seasonRank: 125, shift: -0.2, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 24, expRank: 53, seasonRank: 150, shift: -0.19, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 42, delta: -4, games: 27, expRank: 38, seasonRank: 78, shift: -0.11, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 37, delta: 4, games: 26, expRank: 65, seasonRank: 42, shift: 0.09, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 50, delta: -8, games: 25, expRank: 37, seasonRank: 113, shift: -0.17, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 28, expRank: 150, seasonRank: 62, shift: 0.21, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 24, expRank: 36, seasonRank: 18, shift: 0.1, source: "season" },
  { name: "Lauri Markkanen", baseRank: 48, liveRank: 55, delta: -7, games: 12, expRank: 18, seasonRank: 104, shift: -0.13, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 43, delta: 8, games: 25, expRank: 196, seasonRank: 96, shift: 0.17, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 22, expRank: 28, seasonRank: 114, shift: -0.24, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 66, delta: -12, games: 26, expRank: 32, seasonRank: 80, shift: -0.19, source: "season" },
  { name: "Domantas Sabonis", baseRank: 58, liveRank: 64, delta: -6, games: 24, expRank: 45, seasonRank: 86, shift: -0.1, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 69, delta: -7, games: 21, expRank: 54, seasonRank: 139, shift: -0.11, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 71, delta: -7, games: 25, expRank: 25, seasonRank: 53, shift: -0.1, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 82, delta: -16, games: 27, expRank: 30, seasonRank: 81, shift: -0.21, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 81, delta: -14, games: 25, expRank: 59, seasonRank: 188, shift: -0.18, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 76, delta: -7, games: 26, expRank: 9, seasonRank: 23, shift: -0.1, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 61, delta: 9, games: 26, expRank: 51, seasonRank: 17, shift: 0.15, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 66, delta: 6, games: 25, expRank: 42, seasonRank: 24, shift: 0.09, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 88, delta: -14, games: 26, expRank: 21, seasonRank: 74, shift: -0.18, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 59, delta: 17, games: 25, expRank: 97, seasonRank: 16, shift: 0.25, source: "season" },
  { name: "Kyrie Irving", baseRank: 79, liveRank: 86, delta: -7, games: 20, expRank: 19, seasonRank: 41, shift: -0.09, source: "season" },
  { name: "Dejounte Murray", baseRank: 80, liveRank: 87, delta: -7, games: 13, expRank: 63, seasonRank: 137, shift: -0.09, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 95, delta: -13, games: 17, expRank: 70, seasonRank: 180, shift: -0.15, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 96, delta: -12, games: 23, expRank: 95, seasonRank: 174, shift: -0.14, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 68, delta: 17, games: 27, expRank: 122, seasonRank: 37, shift: 0.23, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 68, delta: 19, games: 27, expRank: 100, seasonRank: 26, shift: 0.25, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 77, delta: 13, games: 25, expRank: 68, seasonRank: 27, shift: 0.16, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 26, expRank: 84, seasonRank: 43, shift: 0.12, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 104, delta: -12, games: 27, expRank: 67, seasonRank: 141, shift: -0.12, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 113, delta: -16, games: 17, expRank: 60, seasonRank: 191, shift: -0.15, source: "season" },
  { name: "Anthony Black", baseRank: 100, liveRank: 92, delta: 8, games: 21, expRank: 135, seasonRank: 89, shift: 0.09, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 129, delta: -26, games: 25, expRank: 52, seasonRank: 170, shift: -0.23, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 92, delta: 14, games: 28, expRank: 149, seasonRank: 82, shift: 0.14, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 124, delta: -13, games: 26, expRank: 102, seasonRank: 163, shift: -0.11, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 128, delta: -16, games: 25, expRank: 66, seasonRank: 156, shift: -0.14, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 100, delta: 16, games: 26, expRank: 75, seasonRank: 32, shift: 0.15, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 133, delta: -16, games: 20, expRank: 126, seasonRank: 227, shift: -0.12, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 107, delta: 13, games: 26, expRank: 104, seasonRank: 49, shift: 0.12, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 108, delta: 14, games: 27, expRank: 120, seasonRank: 57, shift: 0.12, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 148, delta: -25, games: 25, expRank: 88, seasonRank: 269, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 102, delta: 24, games: 21, expRank: 273, seasonRank: 101, shift: 0.22, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 114, delta: 19, games: 27, expRank: 103, seasonRank: 38, shift: 0.15, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 126, delta: 16, games: 23, expRank: 94, seasonRank: 48, shift: 0.12, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 133, delta: 12, games: 25, expRank: 128, seasonRank: 76, shift: 0.08, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 115, delta: 32, games: 22, expRank: 136, seasonRank: 33, shift: 0.24, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 124, delta: 30, games: 26, expRank: 176, seasonRank: 44, shift: 0.22, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 180, delta: -24, games: 26, expRank: 61, seasonRank: 149, shift: -0.14, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 184, delta: -27, games: 26, expRank: 71, seasonRank: 186, shift: -0.16, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 137, delta: 24, games: 25, expRank: 154, seasonRank: 54, shift: 0.16, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 178, delta: -16, games: 23, expRank: 101, seasonRank: 182, shift: -0.09, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 195, delta: -26, games: 23, expRank: 111, seasonRank: 236, shift: -0.15, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 194, delta: -19, games: 21, expRank: 116, seasonRank: 229, shift: -0.1, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 154, delta: 26, games: 26, expRank: 199, seasonRank: 93, shift: 0.15, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 213, delta: -20, games: 25, expRank: 98, seasonRank: 178, shift: -0.1, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 170, delta: 27, games: 23, expRank: 145, seasonRank: 55, shift: 0.15, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 165, delta: 34, games: 28, expRank: 146, seasonRank: 46, shift: 0.19, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 229, delta: -21, games: 21, expRank: 142, seasonRank: 267, shift: -0.1, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 240, delta: -30, games: 22, expRank: 99, seasonRank: 233, shift: -0.13, source: "season" },
  { name: "De'Anthony Melton", baseRank: 218, liveRank: 201, delta: 17, games: 24, expRank: 171, seasonRank: 103, shift: 0.08, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 314, seasonRank: 144, shift: 0.14, source: "season" },
  { name: "Brice Sensabaugh", baseRank: 231, liveRank: 213, delta: 18, games: 28, expRank: 247, seasonRank: 169, shift: 0.08, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 203, delta: 31, games: 26, expRank: 344, seasonRank: 175, shift: 0.14, source: "season" },
  { name: "Keon Ellis", baseRank: 236, liveRank: 256, delta: -20, games: 25, expRank: 159, seasonRank: 262, shift: -0.08, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 208, delta: 44, games: 22, expRank: 315, seasonRank: 135, shift: 0.19, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 285, delta: -32, games: 22, expRank: 134, seasonRank: 284, shift: -0.12, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 232, delta: 27, games: 23, expRank: 208, seasonRank: 118, shift: 0.11, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 295, delta: -30, games: 25, expRank: 133, seasonRank: 254, shift: -0.11, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 240, delta: 29, games: 24, expRank: 342, seasonRank: 213, shift: 0.11, source: "season" },
  { name: "Jaylin Williams", baseRank: 273, liveRank: 296, delta: -23, games: 11, expRank: 155, seasonRank: 331, shift: -0.08, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 262, delta: 25, games: 24, expRank: 340, seasonRank: 218, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 280, delta: 31, games: 24, expRank: 192, seasonRank: 100, shift: 0.1, source: "season" },
  { name: "Bones Hyland", baseRank: 312, liveRank: 280, delta: 32, games: 27, expRank: 212, seasonRank: 112, shift: 0.11, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 329, delta: 29, games: 25, expRank: 239, seasonRank: 109, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 344, delta: 40, games: 25, expRank: 156, seasonRank: 64, shift: 0.11, source: "season" },
  { name: "Buddy Hield", baseRank: 413, liveRank: 378, delta: 35, games: 24, expRank: 280, seasonRank: 120, shift: 0.09, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 377, delta: 52, games: 26, expRank: 329, seasonRank: 193, shift: 0.13, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 436, delta: 45, games: 18, expRank: 330, seasonRank: 136, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 461, delta: 60, games: 21, expRank: 281, seasonRank: 127, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 493, delta: 56, games: 25, expRank: 331, seasonRank: 196, shift: 0.11, source: "season" }
];
