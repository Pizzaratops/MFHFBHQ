// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-24
//  Stand der Saisondaten: 2026-12-22
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08) seit dem letzten
//  Mischen der Rangliste (2026-10-29). liveRank ersetzt im Trade Analyzer/Finder
//  den Dynasty-Rang, wenn „Live-Form“ eingeschaltet ist (Standard).
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
//  Nach einem Mischen in der Saison zusätzlich mixRank/mixGames: Saison-Rang und
//  Spiele am Tag des Mischens (DYNASTY_LIVE_META.since).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-22","pool":345,"expectation":"snapshots/projections-2026-27-opening-night.js","since":null};

const DYNASTY_LIVE = [
  { name: "Jalen Johnson", baseRank: 8, liveRank: 10, delta: -2, games: 21, expRank: 20, seasonRank: 68, shift: -0.19, source: "season" },
  { name: "Alperen Şengün", baseRank: 14, liveRank: 11, delta: 3, games: 26, expRank: 56, seasonRank: 12, shift: 0.24, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 22, delta: -5, games: 28, expRank: 17, seasonRank: 72, shift: -0.25, source: "season" },
  { name: "Evan Mobley", baseRank: 19, liveRank: 23, delta: -4, games: 19, expRank: 24, seasonRank: 88, shift: -0.2, source: "season" },
  { name: "Donovan Mitchell", baseRank: 20, liveRank: 22, delta: -2, games: 29, expRank: 8, seasonRank: 19, shift: -0.09, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 27, expRank: 161, seasonRank: 101, shift: 0.11, source: "season" },
  { name: "AJ Dybantsa", baseRank: 24, liveRank: 22, delta: 2, games: 26, expRank: 232, seasonRank: 162, shift: 0.09, source: "season" },
  { name: "Trey Murphy III", baseRank: 25, liveRank: 28, delta: -3, games: 20, expRank: 14, seasonRank: 34, shift: -0.1, source: "season" },
  { name: "Franz Wagner", baseRank: 31, liveRank: 29, delta: 2, games: 23, expRank: 39, seasonRank: 23, shift: 0.08, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 38, delta: -5, games: 30, expRank: 27, seasonRank: 66, shift: -0.14, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 44, delta: -9, games: 26, expRank: 41, seasonRank: 144, shift: -0.24, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 27, expRank: 53, seasonRank: 149, shift: -0.2, source: "season" },
  { name: "Jalen Brunson", baseRank: 38, liveRank: 43, delta: -5, games: 28, expRank: 38, seasonRank: 84, shift: -0.12, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 37, delta: 4, games: 28, expRank: 65, seasonRank: 42, shift: 0.1, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 50, delta: -8, games: 27, expRank: 37, seasonRank: 117, shift: -0.18, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 31, expRank: 150, seasonRank: 62, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 39, delta: 5, games: 28, expRank: 36, seasonRank: 17, shift: 0.12, source: "season" },
  { name: "Lauri Markkanen", baseRank: 48, liveRank: 55, delta: -7, games: 14, expRank: 18, seasonRank: 97, shift: -0.14, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 44, delta: 7, games: 28, expRank: 196, seasonRank: 110, shift: 0.14, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 68, delta: -15, games: 25, expRank: 28, seasonRank: 113, shift: -0.25, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 65, delta: -11, games: 29, expRank: 32, seasonRank: 74, shift: -0.18, source: "season" },
  { name: "Tyler Herro", baseRank: 60, liveRank: 65, delta: -5, games: 26, expRank: 43, seasonRank: 76, shift: -0.09, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 69, delta: -7, games: 24, expRank: 54, seasonRank: 131, shift: -0.11, source: "season" },
  { name: "Collin Murray-Boyles", baseRank: 63, liveRank: 55, delta: 8, games: 23, expRank: 81, seasonRank: 40, shift: 0.14, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 28, expRank: 25, seasonRank: 57, shift: -0.12, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 83, delta: -17, games: 31, expRank: 30, seasonRank: 82, shift: -0.23, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 80, delta: -13, games: 28, expRank: 59, seasonRank: 173, shift: -0.18, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 78, delta: -9, games: 29, expRank: 9, seasonRank: 27, shift: -0.12, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 59, delta: 11, games: 29, expRank: 51, seasonRank: 15, shift: 0.17, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 64, delta: 8, games: 28, expRank: 42, seasonRank: 20, shift: 0.12, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 87, delta: -13, games: 28, expRank: 21, seasonRank: 63, shift: -0.16, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 61, delta: 15, games: 28, expRank: 97, seasonRank: 22, shift: 0.22, source: "season" },
  { name: "Kyrie Irving", baseRank: 79, liveRank: 87, delta: -8, games: 20, expRank: 19, seasonRank: 43, shift: -0.09, source: "season" },
  { name: "Dejounte Murray", baseRank: 80, liveRank: 89, delta: -9, games: 16, expRank: 63, seasonRank: 151, shift: -0.11, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 91, delta: -9, games: 20, expRank: 70, seasonRank: 130, shift: -0.11, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 95, delta: -11, games: 26, expRank: 95, seasonRank: 160, shift: -0.12, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 68, delta: 17, games: 30, expRank: 122, seasonRank: 39, shift: 0.23, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 69, delta: 18, games: 30, expRank: 100, seasonRank: 29, shift: 0.24, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 77, delta: 13, games: 28, expRank: 68, seasonRank: 28, shift: 0.16, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 81, delta: 10, games: 29, expRank: 84, seasonRank: 46, shift: 0.12, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 102, delta: -10, games: 29, expRank: 67, seasonRank: 121, shift: -0.1, source: "season" },
  { name: "Brayden Burries", baseRank: 93, liveRank: 84, delta: 9, games: 31, expRank: 218, seasonRank: 148, shift: 0.1, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 113, delta: -16, games: 17, expRank: 60, seasonRank: 191, shift: -0.15, source: "season" },
  { name: "Kingston Flemings", baseRank: 98, liveRank: 89, delta: 9, games: 24, expRank: 305, seasonRank: 202, shift: 0.1, source: "season" },
  { name: "Anthony Black", baseRank: 100, liveRank: 92, delta: 8, games: 24, expRank: 135, seasonRank: 94, shift: 0.08, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 125, delta: -22, games: 29, expRank: 52, seasonRank: 135, shift: -0.19, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 89, delta: 17, games: 30, expRank: 149, seasonRank: 73, shift: 0.18, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 123, delta: -12, games: 29, expRank: 102, seasonRank: 153, shift: -0.1, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 131, delta: -19, games: 27, expRank: 66, seasonRank: 172, shift: -0.16, source: "season" },
  { name: "Day'Ron Sharpe", baseRank: 116, liveRank: 102, delta: 14, games: 28, expRank: 75, seasonRank: 38, shift: 0.13, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 130, delta: -13, games: 22, expRank: 126, seasonRank: 205, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 101, delta: 19, games: 29, expRank: 104, seasonRank: 36, shift: 0.17, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 108, delta: 14, games: 29, expRank: 120, seasonRank: 56, shift: 0.13, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 149, delta: -26, games: 28, expRank: 88, seasonRank: 266, shift: -0.19, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 101, delta: 25, games: 24, expRank: 269, seasonRank: 104, shift: 0.22, source: "season" },
  { name: "Tari Eason", baseRank: 127, liveRank: 114, delta: 13, games: 29, expRank: 129, seasonRank: 75, shift: 0.11, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 113, delta: 20, games: 30, expRank: 103, seasonRank: 37, shift: 0.17, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 120, delta: 27, games: 25, expRank: 136, seasonRank: 47, shift: 0.2, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 125, delta: 29, games: 28, expRank: 176, seasonRank: 50, shift: 0.21, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 181, delta: -25, games: 27, expRank: 61, seasonRank: 152, shift: -0.15, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 185, delta: -28, games: 27, expRank: 71, seasonRank: 192, shift: -0.17, source: "season" },
  { name: "Daniel Gafford", baseRank: 161, liveRank: 134, delta: 27, games: 28, expRank: 155, seasonRank: 52, shift: 0.18, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 176, delta: -14, games: 26, expRank: 101, seasonRank: 168, shift: -0.08, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 196, delta: -27, games: 26, expRank: 111, seasonRank: 232, shift: -0.15, source: "season" },
  { name: "Herbert Jones", baseRank: 171, liveRank: 190, delta: -19, games: 29, expRank: 154, seasonRank: 276, shift: -0.1, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 193, delta: -18, games: 23, expRank: 116, seasonRank: 214, shift: -0.1, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 151, delta: 29, games: 29, expRank: 199, seasonRank: 86, shift: 0.18, source: "season" },
  { name: "Max Christie", baseRank: 187, liveRank: 204, delta: -17, games: 25, expRank: 166, seasonRank: 256, shift: -0.09, source: "season" },
  { name: "Zaccharie Risacher", baseRank: 191, liveRank: 168, delta: 23, games: 28, expRank: 210, seasonRank: 124, shift: 0.13, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 218, delta: -25, games: 29, expRank: 98, seasonRank: 198, shift: -0.12, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 171, delta: 26, games: 24, expRank: 145, seasonRank: 58, shift: 0.14, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 162, delta: 37, games: 31, expRank: 146, seasonRank: 44, shift: 0.2, source: "season" },
  { name: "Malik Monk", baseRank: 208, liveRank: 232, delta: -24, games: 24, expRank: 142, seasonRank: 274, shift: -0.11, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 241, delta: -31, games: 25, expRank: 99, seasonRank: 229, shift: -0.14, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 200, delta: 29, games: 14, expRank: 311, seasonRank: 145, shift: 0.13, source: "season" },
  { name: "Brice Sensabaugh", baseRank: 231, liveRank: 213, delta: 18, games: 30, expRank: 246, seasonRank: 169, shift: 0.08, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 203, delta: 31, games: 29, expRank: 340, seasonRank: 177, shift: 0.14, source: "season" },
  { name: "Keon Ellis", baseRank: 236, liveRank: 258, delta: -22, games: 28, expRank: 159, seasonRank: 267, shift: -0.09, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 216, delta: 36, games: 25, expRank: 312, seasonRank: 163, shift: 0.16, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 286, delta: -33, games: 25, expRank: 134, seasonRank: 279, shift: -0.12, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 237, delta: 22, games: 26, expRank: 208, seasonRank: 136, shift: 0.09, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 297, delta: -32, games: 28, expRank: 133, seasonRank: 257, shift: -0.11, source: "season" },
  { name: "Jay Huff", baseRank: 267, liveRank: 290, delta: -23, games: 23, expRank: 132, seasonRank: 254, shift: -0.08, source: "season" },
  { name: "Ryan Conwell", baseRank: 269, liveRank: 243, delta: 26, games: 27, expRank: 338, seasonRank: 226, shift: 0.1, source: "season" },
  { name: "Trevon Brazile", baseRank: 287, liveRank: 260, delta: 27, games: 25, expRank: 336, seasonRank: 209, shift: 0.1, source: "season" },
  { name: "Jaxson Hayes", baseRank: 311, liveRank: 283, delta: 28, games: 26, expRank: 192, seasonRank: 109, shift: 0.09, source: "season" },
  { name: "Bones Hyland", baseRank: 312, liveRank: 282, delta: 30, games: 28, expRank: 212, seasonRank: 118, shift: 0.1, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 324, delta: 34, games: 28, expRank: 238, seasonRank: 96, shift: 0.1, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 350, delta: 34, games: 28, expRank: 156, seasonRank: 77, shift: 0.09, source: "season" },
  { name: "Tidjane Salaün", baseRank: 407, liveRank: 374, delta: 33, games: 24, expRank: 317, seasonRank: 222, shift: 0.08, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 384, delta: 45, games: 29, expRank: 325, seasonRank: 211, shift: 0.11, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 434, delta: 47, games: 21, expRank: 326, seasonRank: 139, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 463, delta: 58, games: 21, expRank: 276, seasonRank: 128, shift: 0.12, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 492, delta: 57, games: 27, expRank: 327, seasonRank: 195, shift: 0.11, source: "season" }
];
