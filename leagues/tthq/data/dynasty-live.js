// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-16
//  Stand der Saisondaten: 2026-12-15
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-15","pool":345,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Jalen Johnson", baseRank: 8, liveRank: 10, delta: -2, games: 21, expRank: 20, seasonRank: 72, shift: -0.2, source: "season" },
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 23, expRank: 56, seasonRank: 13, shift: 0.22, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 20, delta: -3, games: 25, expRank: 17, seasonRank: 54, shift: -0.18, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 22, delta: -3, games: 15, expRank: 24, seasonRank: 77, shift: -0.15, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 27, expRank: 159, seasonRank: 101, shift: 0.11, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 22, expRank: 231, seasonRank: 149, shift: 0.1, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 27, delta: -2, games: 17, expRank: 14, seasonRank: 32, shift: -0.08, source: "season" },
  { name: "Franz Wagner", baseRank: 31, liveRank: 28, delta: 3, games: 23, expRank: 39, seasonRank: 22, shift: 0.09, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 26, expRank: 27, seasonRank: 51, shift: -0.09, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 39, delta: -5, games: 20, expRank: 33, seasonRank: 79, shift: -0.14, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 43, delta: -8, games: 22, expRank: 41, seasonRank: 136, shift: -0.21, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 23, expRank: 53, seasonRank: 152, shift: -0.19, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 43, delta: -5, games: 26, expRank: 38, seasonRank: 81, shift: -0.11, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 38, delta: 3, games: 26, expRank: 65, seasonRank: 44, shift: 0.08, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 50, delta: -8, games: 24, expRank: 37, seasonRank: 114, shift: -0.17, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 27, expRank: 149, seasonRank: 65, shift: 0.19, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 24, expRank: 36, seasonRank: 19, shift: 0.1, source: "season" },
  { name: "Lauri Markkanen", baseRank: 48, liveRank: 52, delta: -4, games: 11, expRank: 18, seasonRank: 67, shift: -0.09, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 43, delta: 8, games: 24, expRank: 194, seasonRank: 88, shift: 0.18, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 67, delta: -14, games: 21, expRank: 28, seasonRank: 112, shift: -0.23, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 67, delta: -13, games: 25, expRank: 32, seasonRank: 92, shift: -0.22, source: "season" },
  { name: "Domantas Sabonis", baseRank: 58, liveRank: 63, delta: -5, games: 23, expRank: 45, seasonRank: 83, shift: -0.09, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 68, delta: -6, games: 20, expRank: 54, seasonRank: 132, shift: -0.1, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 71, delta: -7, games: 25, expRank: 25, seasonRank: 55, shift: -0.11, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 82, delta: -16, games: 27, expRank: 30, seasonRank: 82, shift: -0.22, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 80, delta: -13, games: 24, expRank: 59, seasonRank: 181, shift: -0.17, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 76, delta: -7, games: 26, expRank: 9, seasonRank: 23, shift: -0.1, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 61, delta: 9, games: 26, expRank: 51, seasonRank: 18, shift: 0.14, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 66, delta: 6, games: 25, expRank: 42, seasonRank: 25, shift: 0.08, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 88, delta: -14, games: 26, expRank: 21, seasonRank: 74, shift: -0.18, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 59, delta: 17, games: 24, expRank: 97, seasonRank: 15, shift: 0.25, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 94, delta: -12, games: 16, expRank: 70, seasonRank: 164, shift: -0.13, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 97, delta: -13, games: 23, expRank: 95, seasonRank: 177, shift: -0.14, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 67, delta: 18, games: 26, expRank: 121, seasonRank: 34, shift: 0.24, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 67, delta: 20, games: 26, expRank: 100, seasonRank: 24, shift: 0.25, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 77, delta: 13, games: 24, expRank: 68, seasonRank: 27, shift: 0.16, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 80, delta: 11, games: 26, expRank: 84, seasonRank: 43, shift: 0.12, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 101, delta: -9, games: 26, expRank: 67, seasonRank: 120, shift: -0.09, source: "season" },
  { name: "Brayden Burries", baseRank: 93, liveRank: 86, delta: 7, games: 27, expRank: 216, seasonRank: 155, shift: 0.08, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 110, delta: -13, games: 16, expRank: 60, seasonRank: 160, shift: -0.12, source: "season" },
  { name: "Anthony Black", baseRank: 100, liveRank: 91, delta: 9, games: 20, expRank: 134, seasonRank: 86, shift: 0.09, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 129, delta: -26, games: 25, expRank: 52, seasonRank: 172, shift: -0.23, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 92, delta: 14, games: 27, expRank: 148, seasonRank: 80, shift: 0.15, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 125, delta: -14, games: 25, expRank: 102, seasonRank: 168, shift: -0.12, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 128, delta: -16, games: 25, expRank: 66, seasonRank: 154, shift: -0.13, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 102, delta: 14, games: 25, expRank: 75, seasonRank: 37, shift: 0.13, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 132, delta: -15, games: 19, expRank: 125, seasonRank: 227, shift: -0.12, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 105, delta: 15, games: 25, expRank: 104, seasonRank: 42, shift: 0.14, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 109, delta: 13, games: 26, expRank: 119, seasonRank: 59, shift: 0.11, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 147, delta: -24, games: 25, expRank: 88, seasonRank: 265, shift: -0.18, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 106, delta: 20, games: 20, expRank: 271, seasonRank: 123, shift: 0.17, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 114, delta: 19, games: 27, expRank: 103, seasonRank: 39, shift: 0.15, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 122, delta: 20, games: 22, expRank: 94, seasonRank: 38, shift: 0.15, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 115, delta: 32, games: 21, expRank: 135, seasonRank: 31, shift: 0.25, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 125, delta: 29, games: 25, expRank: 174, seasonRank: 46, shift: 0.21, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 184, delta: -28, games: 25, expRank: 61, seasonRank: 170, shift: -0.16, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 181, delta: -24, games: 25, expRank: 71, seasonRank: 173, shift: -0.14, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 134, delta: 27, games: 24, expRank: 153, seasonRank: 47, shift: 0.18, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 177, delta: -15, games: 22, expRank: 101, seasonRank: 178, shift: -0.09, source: "season" },
  { name: "Cameron Johnson", baseRank: 164, liveRank: 179, delta: -15, games: 20, expRank: 74, seasonRank: 134, shift: -0.08, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 195, delta: -26, games: 22, expRank: 110, seasonRank: 237, shift: -0.14, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 195, delta: -20, games: 20, expRank: 115, seasonRank: 240, shift: -0.11, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 156, delta: 24, games: 25, expRank: 197, seasonRank: 95, shift: 0.14, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 213, delta: -20, games: 25, expRank: 98, seasonRank: 180, shift: -0.1, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 172, delta: 25, games: 22, expRank: 144, seasonRank: 58, shift: 0.13, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 169, delta: 30, games: 27, expRank: 145, seasonRank: 52, shift: 0.17, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 230, delta: -22, games: 20, expRank: 141, seasonRank: 273, shift: -0.1, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 240, delta: -30, games: 21, expRank: 99, seasonRank: 242, shift: -0.14, source: "season" },
  { name: "Pelle Larsson", baseRank: 211, liveRank: 192, delta: 19, games: 21, expRank: 193, seasonRank: 117, shift: 0.09, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 311, seasonRank: 144, shift: 0.14, source: "season" },
  { name: "Brice Sensabaugh", baseRank: 231, liveRank: 213, delta: 18, games: 27, expRank: 245, seasonRank: 167, shift: 0.08, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 204, delta: 30, games: 25, expRank: 340, seasonRank: 174, shift: 0.14, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 225, delta: 19, games: 21, expRank: 236, seasonRank: 138, shift: 0.08, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 207, delta: 45, games: 21, expRank: 312, seasonRank: 128, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 286, delta: -33, games: 21, expRank: 133, seasonRank: 295, shift: -0.12, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 230, delta: 29, games: 22, expRank: 206, seasonRank: 109, shift: 0.12, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 295, delta: -30, games: 25, expRank: 132, seasonRank: 250, shift: -0.11, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 242, delta: 27, games: 23, expRank: 338, seasonRank: 215, shift: 0.1, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 262, delta: 25, games: 23, expRank: 336, seasonRank: 212, shift: 0.09, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 277, delta: 34, games: 23, expRank: 190, seasonRank: 90, shift: 0.12, source: "season" },
  { name: "Bones Hyland", baseRank: 312, liveRank: 281, delta: 31, games: 27, expRank: 210, seasonRank: 113, shift: 0.11, source: "season" },
  { name: "Ziaire Williams", baseRank: 342, liveRank: 315, delta: 27, games: 22, expRank: 225, seasonRank: 146, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 330, delta: 28, games: 24, expRank: 237, seasonRank: 107, shift: 0.08, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 344, delta: 40, games: 25, expRank: 154, seasonRank: 63, shift: 0.11, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 381, delta: 48, games: 25, expRank: 325, seasonRank: 198, shift: 0.12, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 439, delta: 42, games: 17, expRank: 326, seasonRank: 139, shift: 0.09, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 464, delta: 57, games: 21, expRank: 279, seasonRank: 130, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 494, delta: 55, games: 25, expRank: 327, seasonRank: 196, shift: 0.1, source: "season" }
];
