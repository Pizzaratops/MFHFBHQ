// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-01
//  Stand der Saisondaten: 2026-11-30
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-11-30","pool":353,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 12, delta: 2, games: 19, expRank: 56, seasonRank: 13, shift: 0.2, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 20, expRank: 17, seasonRank: 70, shift: -0.21, source: "season" },
  { name: "Giannis Antetokounmpo", baseRank: 18, liveRank: 16, delta: 2, games: 18, expRank: 40, seasonRank: 11, shift: 0.1, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 21, expRank: 27, seasonRank: 58, shift: -0.1, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 33, seasonRank: 88, shift: -0.15, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 42, delta: -7, games: 17, expRank: 41, seasonRank: 133, shift: -0.18, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 43, delta: -7, games: 18, expRank: 53, seasonRank: 155, shift: -0.17, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 37, delta: 4, games: 20, expRank: 65, seasonRank: 39, shift: 0.1, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 48, delta: -6, games: 19, expRank: 37, seasonRank: 106, shift: -0.14, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 34, delta: 9, games: 22, expRank: 150, seasonRank: 52, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 20, expRank: 36, seasonRank: 19, shift: 0.09, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 46, delta: 5, games: 19, expRank: 195, seasonRank: 117, shift: 0.1, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 64, delta: -11, games: 16, expRank: 28, seasonRank: 107, shift: -0.19, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 67, delta: -13, games: 19, expRank: 32, seasonRank: 104, shift: -0.22, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 63, delta: -7, games: 18, expRank: 22, seasonRank: 57, shift: -0.11, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 69, delta: -7, games: 15, expRank: 54, seasonRank: 160, shift: -0.1, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 70, delta: -6, games: 19, expRank: 25, seasonRank: 55, shift: -0.09, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 84, delta: -18, games: 22, expRank: 30, seasonRank: 101, shift: -0.24, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 77, delta: -10, games: 19, expRank: 59, seasonRank: 158, shift: -0.14, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 78, delta: -9, games: 21, expRank: 9, seasonRank: 30, shift: -0.12, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 61, delta: 9, games: 21, expRank: 51, seasonRank: 15, shift: 0.14, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 66, delta: 6, games: 19, expRank: 42, seasonRank: 22, shift: 0.09, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 90, delta: -16, games: 20, expRank: 21, seasonRank: 95, shift: -0.19, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 64, delta: 12, games: 18, expRank: 97, seasonRank: 25, shift: 0.17, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 93, delta: -11, games: 11, expRank: 70, seasonRank: 195, shift: -0.13, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 95, delta: -11, games: 18, expRank: 95, seasonRank: 180, shift: -0.13, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 72, delta: 13, games: 21, expRank: 122, seasonRank: 53, shift: 0.17, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 71, delta: 16, games: 20, expRank: 100, seasonRank: 29, shift: 0.2, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 82, delta: 8, games: 19, expRank: 68, seasonRank: 36, shift: 0.1, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 21, expRank: 84, seasonRank: 38, shift: 0.13, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 106, delta: -14, games: 20, expRank: 67, seasonRank: 182, shift: -0.14, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 111, delta: -14, games: 12, expRank: 60, seasonRank: 207, shift: -0.13, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 127, delta: -24, games: 20, expRank: 52, seasonRank: 172, shift: -0.21, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 98, delta: 8, games: 21, expRank: 149, seasonRank: 102, shift: 0.08, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 121, delta: -10, games: 19, expRank: 102, seasonRank: 159, shift: -0.09, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 127, delta: -15, games: 21, expRank: 66, seasonRank: 157, shift: -0.13, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 130, delta: -13, games: 14, expRank: 126, seasonRank: 232, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 108, delta: 12, games: 19, expRank: 104, seasonRank: 49, shift: 0.1, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 112, delta: 10, games: 20, expRank: 120, seasonRank: 64, shift: 0.09, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 146, delta: -23, games: 20, expRank: 88, seasonRank: 287, shift: -0.17, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 105, delta: 21, games: 16, expRank: 271, seasonRank: 105, shift: 0.18, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 110, delta: 23, games: 21, expRank: 103, seasonRank: 24, shift: 0.19, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 118, delta: 24, games: 18, expRank: 94, seasonRank: 28, shift: 0.18, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 19, expRank: 128, seasonRank: 65, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 125, delta: 22, games: 16, expRank: 136, seasonRank: 47, shift: 0.16, source: "season" },
  { name: "Joan Beringer", baseRank: 148, liveRank: 160, delta: -12, games: 21, expRank: 131, seasonRank: 190, shift: -0.08, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 124, delta: 30, games: 19, expRank: 175, seasonRank: 35, shift: 0.22, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 179, delta: -23, games: 20, expRank: 61, seasonRank: 161, shift: -0.14, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 178, delta: -21, games: 19, expRank: 71, seasonRank: 171, shift: -0.12, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 178, delta: -16, games: 17, expRank: 101, seasonRank: 206, shift: -0.1, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 195, delta: -26, games: 17, expRank: 111, seasonRank: 260, shift: -0.14, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 194, delta: -19, games: 15, expRank: 116, seasonRank: 257, shift: -0.1, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 163, delta: 17, games: 20, expRank: 198, seasonRank: 114, shift: 0.1, source: "season" },
  { name: "Jaylen Wells", baseRank: 190, liveRank: 173, delta: 17, games: 21, expRank: 216, seasonRank: 129, shift: 0.1, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 211, delta: -18, games: 21, expRank: 98, seasonRank: 177, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 165, delta: 32, games: 16, expRank: 145, seasonRank: 33, shift: 0.18, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 176, delta: 23, games: 21, expRank: 146, seasonRank: 63, shift: 0.12, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 225, delta: -17, games: 18, expRank: 142, seasonRank: 250, shift: -0.08, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 240, delta: -30, games: 17, expRank: 99, seasonRank: 263, shift: -0.13, source: "season" },
  { name: "Pelle Larsson", baseRank: 211, liveRank: 194, delta: 17, games: 16, expRank: 194, seasonRank: 116, shift: 0.08, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 199, delta: 30, games: 14, expRank: 315, seasonRank: 143, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 206, delta: 28, games: 21, expRank: 347, seasonRank: 174, shift: 0.13, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 217, delta: 27, games: 15, expRank: 237, seasonRank: 93, shift: 0.12, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 205, delta: 47, games: 17, expRank: 316, seasonRank: 111, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 276, delta: -23, games: 16, expRank: 134, seasonRank: 259, shift: -0.09, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 239, delta: 20, games: 17, expRank: 207, seasonRank: 126, shift: 0.08, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 291, delta: -26, games: 22, expRank: 133, seasonRank: 243, shift: -0.09, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 248, delta: 21, games: 17, expRank: 344, seasonRank: 228, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 18, expRank: 238, seasonRank: 96, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 351, delta: 33, games: 21, expRank: 156, seasonRank: 71, shift: 0.09, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 372, delta: 57, games: 20, expRank: 330, seasonRank: 170, shift: 0.14, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 437, delta: 44, games: 15, expRank: 331, seasonRank: 128, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 470, delta: 51, games: 19, expRank: 279, seasonRank: 138, shift: 0.1, source: "season" }
];
