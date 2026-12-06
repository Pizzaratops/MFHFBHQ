// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-06
//  Stand der Saisondaten: 2026-12-05
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-05","pool":347,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 20, expRank: 55, seasonRank: 13, shift: 0.2, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 21, expRank: 17, seasonRank: 74, shift: -0.22, source: "season" },
  { name: "Giannis Antetokounmpo", baseRank: 18, liveRank: 16, delta: 2, games: 20, expRank: 39, seasonRank: 14, shift: 0.09, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 23, expRank: 160, seasonRank: 92, shift: 0.12, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 18, expRank: 231, seasonRank: 152, shift: 0.08, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 27, delta: -2, games: 14, expRank: 14, seasonRank: 36, shift: -0.08, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 22, expRank: 26, seasonRank: 56, shift: -0.1, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 91, shift: -0.16, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 18, expRank: 40, seasonRank: 153, shift: -0.21, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 20, expRank: 52, seasonRank: 157, shift: -0.19, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 41, delta: -3, games: 22, expRank: 37, seasonRank: 70, shift: -0.09, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 36, delta: 5, games: 23, expRank: 64, seasonRank: 34, shift: 0.13, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 49, delta: -7, games: 21, expRank: 36, seasonRank: 108, shift: -0.15, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 23, expRank: 149, seasonRank: 54, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 21, expRank: 35, seasonRank: 17, shift: 0.1, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 44, delta: 7, games: 21, expRank: 194, seasonRank: 101, shift: 0.14, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 18, expRank: 27, seasonRank: 123, shift: -0.23, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 66, delta: -12, games: 21, expRank: 31, seasonRank: 90, shift: -0.21, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 62, delta: -6, games: 19, expRank: 21, seasonRank: 52, shift: -0.11, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 70, delta: -8, games: 17, expRank: 53, seasonRank: 175, shift: -0.12, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 22, expRank: 24, seasonRank: 59, shift: -0.12, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 81, delta: -15, games: 23, expRank: 29, seasonRank: 83, shift: -0.21, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 78, delta: -11, games: 20, expRank: 58, seasonRank: 165, shift: -0.15, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 76, delta: -7, games: 22, expRank: 9, seasonRank: 25, shift: -0.1, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 60, delta: 10, games: 23, expRank: 50, seasonRank: 15, shift: 0.15, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 65, delta: 7, games: 22, expRank: 41, seasonRank: 21, shift: 0.1, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 89, delta: -15, games: 22, expRank: 20, seasonRank: 80, shift: -0.18, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 62, delta: 14, games: 20, expRank: 96, seasonRank: 20, shift: 0.2, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 95, delta: -13, games: 12, expRank: 69, seasonRank: 210, shift: -0.15, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 95, delta: -11, games: 19, expRank: 94, seasonRank: 168, shift: -0.12, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 70, delta: 15, games: 22, expRank: 121, seasonRank: 49, shift: 0.19, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 73, delta: 14, games: 23, expRank: 99, seasonRank: 37, shift: 0.17, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 78, delta: 12, games: 21, expRank: 67, seasonRank: 27, shift: 0.14, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 22, expRank: 83, seasonRank: 38, shift: 0.13, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 105, delta: -13, games: 22, expRank: 66, seasonRank: 155, shift: -0.13, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 112, delta: -15, games: 14, expRank: 59, seasonRank: 202, shift: -0.15, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 128, delta: -25, games: 21, expRank: 51, seasonRank: 177, shift: -0.22, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 94, delta: 12, games: 23, expRank: 148, seasonRank: 88, shift: 0.11, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 123, delta: -12, games: 21, expRank: 101, seasonRank: 161, shift: -0.1, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 126, delta: -14, games: 23, expRank: 65, seasonRank: 144, shift: -0.12, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 107, delta: 9, games: 21, expRank: 74, seasonRank: 45, shift: 0.08, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 131, delta: -14, games: 15, expRank: 125, seasonRank: 235, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 108, delta: 12, games: 21, expRank: 103, seasonRank: 50, shift: 0.1, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 111, delta: 11, games: 22, expRank: 119, seasonRank: 62, shift: 0.1, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 147, delta: -24, games: 21, expRank: 87, seasonRank: 281, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 108, delta: 18, games: 17, expRank: 270, seasonRank: 121, shift: 0.16, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 116, delta: 17, games: 23, expRank: 102, seasonRank: 40, shift: 0.14, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 121, delta: 21, games: 19, expRank: 93, seasonRank: 33, shift: 0.16, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 20, expRank: 127, seasonRank: 65, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 122, delta: 25, games: 17, expRank: 135, seasonRank: 41, shift: 0.18, source: "season" },
  { name: "John Collins", baseRank: 149, liveRank: 162, delta: -13, games: 22, expRank: 68, seasonRank: 142, shift: -0.09, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 120, delta: 34, games: 21, expRank: 174, seasonRank: 29, shift: 0.25, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 181, delta: -25, games: 22, expRank: 60, seasonRank: 162, shift: -0.15, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 180, delta: -23, games: 21, expRank: 70, seasonRank: 179, shift: -0.14, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 148, delta: 13, games: 22, expRank: 153, seasonRank: 86, shift: 0.09, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 19, expRank: 100, seasonRank: 209, shift: -0.11, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 193, delta: -24, games: 18, expRank: 110, seasonRank: 239, shift: -0.13, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 196, delta: -21, games: 17, expRank: 115, seasonRank: 268, shift: -0.12, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 160, delta: 20, games: 22, expRank: 197, seasonRank: 105, shift: 0.12, source: "season" },
  { name: "Jaylen Wells", baseRank: 190, liveRank: 172, delta: 18, games: 24, expRank: 215, seasonRank: 129, shift: 0.1, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 209, delta: -16, games: 22, expRank: 97, seasonRank: 164, shift: -0.08, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 160, delta: 37, games: 18, expRank: 144, seasonRank: 28, shift: 0.21, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 175, delta: 24, games: 24, expRank: 145, seasonRank: 64, shift: 0.13, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 243, delta: -33, games: 18, expRank: 98, seasonRank: 277, shift: -0.15, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 311, seasonRank: 143, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 207, delta: 27, games: 22, expRank: 341, seasonRank: 182, shift: 0.12, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 222, delta: 22, games: 17, expRank: 236, seasonRank: 117, shift: 0.1, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 19, expRank: 312, seasonRank: 122, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 280, delta: -27, games: 17, expRank: 133, seasonRank: 276, shift: -0.1, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 228, delta: 31, games: 18, expRank: 206, seasonRank: 97, shift: 0.13, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 293, delta: -28, games: 24, expRank: 132, seasonRank: 244, shift: -0.1, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 245, delta: 24, games: 19, expRank: 339, seasonRank: 219, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 286, delta: 25, games: 19, expRank: 190, seasonRank: 106, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 20, expRank: 237, seasonRank: 100, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 351, delta: 33, games: 22, expRank: 155, seasonRank: 72, shift: 0.09, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 383, delta: 46, games: 23, expRank: 326, seasonRank: 200, shift: 0.11, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 437, delta: 44, games: 15, expRank: 327, seasonRank: 125, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 462, delta: 59, games: 21, expRank: 278, seasonRank: 127, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 506, delta: 43, games: 21, expRank: 328, seasonRank: 214, shift: 0.08, source: "season" }
];
