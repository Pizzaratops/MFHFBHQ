// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: 2026-12-02
//  Stand der Saisondaten: 2026-12-01
//
//  Nur signifikante Bewegungen (≥ 8 Spiele, |shift| ≥ 0.08).
//  liveRank ersetzt im Trade Analyzer/Finder den Dynasty-Rang, wenn
//  "Live-Form" eingeschaltet ist (Standard). data/rankings.js bleibt unverändert.
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
// ============================================================

const DYNASTY_LIVE_META = {"mode":"season","date":"2026-12-01","pool":346,"expectation":"snapshots/projections-2026-27-opening-night.js"};

const DYNASTY_LIVE = [
  { name: "Alperen Şengün", baseRank: 14, liveRank: 12, delta: 2, games: 20, expRank: 55, seasonRank: 15, shift: 0.18, source: "season" },
  { name: "Amen Thompson", baseRank: 17, liveRank: 21, delta: -4, games: 21, expRank: 17, seasonRank: 73, shift: -0.22, source: "season" },
  { name: "Giannis Antetokounmpo", baseRank: 18, liveRank: 16, delta: 2, games: 19, expRank: 39, seasonRank: 13, shift: 0.09, source: "season" },
  { name: "Donovan Mitchell", baseRank: 20, liveRank: 22, delta: -2, games: 20, expRank: 8, seasonRank: 21, shift: -0.09, source: "season" },
  { name: "Darryn Peterson", baseRank: 21, liveRank: 19, delta: 2, games: 22, expRank: 160, seasonRank: 102, shift: 0.1, source: "season" },
  { name: "Trae Young", baseRank: 33, liveRank: 36, delta: -3, games: 21, expRank: 26, seasonRank: 57, shift: -0.1, source: "season" },
  { name: "LaMelo Ball", baseRank: 34, liveRank: 40, delta: -6, games: 19, expRank: 32, seasonRank: 86, shift: -0.15, source: "season" },
  { name: "Brandon Miller", baseRank: 35, liveRank: 42, delta: -7, games: 17, expRank: 40, seasonRank: 131, shift: -0.18, source: "season" },
  { name: "Josh Giddey", baseRank: 36, liveRank: 44, delta: -8, games: 19, expRank: 52, seasonRank: 162, shift: -0.19, source: "season" },
  { name: "VJ Edgecombe", baseRank: 41, liveRank: 37, delta: 4, games: 21, expRank: 64, seasonRank: 38, shift: 0.1, source: "season" },
  { name: "Darius Garland", baseRank: 42, liveRank: 48, delta: -6, games: 20, expRank: 36, seasonRank: 100, shift: -0.14, source: "season" },
  { name: "Stephon Castle", baseRank: 43, liveRank: 35, delta: 8, games: 22, expRank: 149, seasonRank: 53, shift: 0.22, source: "season" },
  { name: "Walker Kessler", baseRank: 44, liveRank: 40, delta: 4, games: 20, expRank: 35, seasonRank: 16, shift: 0.1, source: "season" },
  { name: "Darius Acuff Jr.", baseRank: 51, liveRank: 45, delta: 6, games: 20, expRank: 194, seasonRank: 105, shift: 0.13, source: "season" },
  { name: "Zach Edey", baseRank: 53, liveRank: 65, delta: -12, games: 16, expRank: 27, seasonRank: 110, shift: -0.2, source: "season" },
  { name: "Matas Buzelis", baseRank: 54, liveRank: 66, delta: -12, games: 20, expRank: 31, seasonRank: 87, shift: -0.19, source: "season" },
  { name: "Desmond Bane", baseRank: 56, liveRank: 63, delta: -7, games: 18, expRank: 21, seasonRank: 56, shift: -0.11, source: "season" },
  { name: "Ivica Zubac", baseRank: 62, liveRank: 70, delta: -8, games: 16, expRank: 53, seasonRank: 190, shift: -0.13, source: "season" },
  { name: "Nickeil Alexander-Walker", baseRank: 64, liveRank: 72, delta: -8, games: 20, expRank: 24, seasonRank: 60, shift: -0.11, source: "season" },
  { name: "Kel'el Ware", baseRank: 66, liveRank: 84, delta: -18, games: 22, expRank: 29, seasonRank: 101, shift: -0.25, source: "season" },
  { name: "Naz Reid", baseRank: 67, liveRank: 77, delta: -10, games: 19, expRank: 58, seasonRank: 153, shift: -0.13, source: "season" },
  { name: "Kevin Durant", baseRank: 69, liveRank: 78, delta: -9, games: 22, expRank: 9, seasonRank: 30, shift: -0.12, source: "season" },
  { name: "Jaden McDaniels", baseRank: 70, liveRank: 60, delta: 10, games: 21, expRank: 50, seasonRank: 14, shift: 0.15, source: "season" },
  { name: "Dyson Daniels", baseRank: 72, liveRank: 66, delta: 6, games: 20, expRank: 41, seasonRank: 22, shift: 0.09, source: "season" },
  { name: "Derrick White", baseRank: 74, liveRank: 90, delta: -16, games: 20, expRank: 20, seasonRank: 95, shift: -0.2, source: "season" },
  { name: "Zion Williamson", baseRank: 76, liveRank: 63, delta: 13, games: 19, expRank: 96, seasonRank: 20, shift: 0.19, source: "season" },
  { name: "Jalen Suggs", baseRank: 82, liveRank: 93, delta: -11, games: 11, expRank: 69, seasonRank: 194, shift: -0.13, source: "season" },
  { name: "Reed Sheppard", baseRank: 84, liveRank: 95, delta: -11, games: 19, expRank: 94, seasonRank: 171, shift: -0.12, source: "season" },
  { name: "Kyshawn George", baseRank: 85, liveRank: 72, delta: 13, games: 21, expRank: 121, seasonRank: 54, shift: 0.17, source: "season" },
  { name: "Cedric Coward", baseRank: 87, liveRank: 70, delta: 17, games: 21, expRank: 99, seasonRank: 26, shift: 0.22, source: "season" },
  { name: "Ausar Thompson", baseRank: 90, liveRank: 82, delta: 8, games: 19, expRank: 67, seasonRank: 36, shift: 0.1, source: "season" },
  { name: "Jabari Smith Jr.", baseRank: 91, liveRank: 79, delta: 12, games: 22, expRank: 83, seasonRank: 37, shift: 0.14, source: "season" },
  { name: "Mikal Bridges", baseRank: 92, liveRank: 104, delta: -12, games: 21, expRank: 66, seasonRank: 156, shift: -0.13, source: "season" },
  { name: "Keegan Murray", baseRank: 97, liveRank: 111, delta: -14, games: 13, expRank: 59, seasonRank: 202, shift: -0.14, source: "season" },
  { name: "Ryan Rollins", baseRank: 103, liveRank: 127, delta: -24, games: 20, expRank: 51, seasonRank: 170, shift: -0.21, source: "season" },
  { name: "Ace Bailey", baseRank: 106, liveRank: 95, delta: 11, games: 22, expRank: 148, seasonRank: 91, shift: 0.11, source: "season" },
  { name: "Khaman Maluach", baseRank: 111, liveRank: 124, delta: -13, games: 20, expRank: 101, seasonRank: 169, shift: -0.11, source: "season" },
  { name: "Payton Pritchard", baseRank: 112, liveRank: 127, delta: -15, games: 21, expRank: 65, seasonRank: 154, shift: -0.13, source: "season" },
  { name: "Egor Dëmin", baseRank: 117, liveRank: 130, delta: -13, games: 14, expRank: 125, seasonRank: 229, shift: -0.11, source: "season" },
  { name: "Miles Bridges", baseRank: 120, liveRank: 108, delta: 12, games: 20, expRank: 103, seasonRank: 49, shift: 0.1, source: "season" },
  { name: "Devin Vassell", baseRank: 122, liveRank: 112, delta: 10, games: 20, expRank: 119, seasonRank: 66, shift: 0.08, source: "season" },
  { name: "Rudy Gobert", baseRank: 123, liveRank: 146, delta: -23, games: 20, expRank: 87, seasonRank: 279, shift: -0.17, source: "season" },
  { name: "Aday Mara", baseRank: 126, liveRank: 106, delta: 20, games: 16, expRank: 269, seasonRank: 109, shift: 0.17, source: "season" },
  { name: "Ayo Dosunmu", baseRank: 133, liveRank: 110, delta: 23, games: 21, expRank: 102, seasonRank: 24, shift: 0.19, source: "season" },
  { name: "Christian Braun", baseRank: 142, liveRank: 119, delta: 23, games: 18, expRank: 93, seasonRank: 29, shift: 0.18, source: "season" },
  { name: "Wendell Carter Jr.", baseRank: 145, liveRank: 132, delta: 13, games: 19, expRank: 127, seasonRank: 64, shift: 0.09, source: "season" },
  { name: "Moussa Diabaté", baseRank: 147, liveRank: 125, delta: 22, games: 16, expRank: 135, seasonRank: 45, shift: 0.16, source: "season" },
  { name: "Davion Mitchell", baseRank: 154, liveRank: 123, delta: 31, games: 20, expRank: 174, seasonRank: 34, shift: 0.23, source: "season" },
  { name: "Neemias Queta", baseRank: 156, liveRank: 179, delta: -23, games: 20, expRank: 60, seasonRank: 157, shift: -0.14, source: "season" },
  { name: "Andrew Wiggins", baseRank: 157, liveRank: 181, delta: -24, games: 20, expRank: 70, seasonRank: 184, shift: -0.14, source: "season" },
  { name: "Aaron Nesmith", baseRank: 162, liveRank: 180, delta: -18, games: 18, expRank: 100, seasonRank: 212, shift: -0.1, source: "season" },
  { name: "Gui Santos", baseRank: 169, liveRank: 193, delta: -24, games: 18, expRank: 110, seasonRank: 237, shift: -0.13, source: "season" },
  { name: "Mitchell Robinson", baseRank: 175, liveRank: 194, delta: -19, games: 15, expRank: 115, seasonRank: 255, shift: -0.1, source: "season" },
  { name: "Daniss Jenkins", baseRank: 180, liveRank: 163, delta: 17, games: 20, expRank: 197, seasonRank: 114, shift: 0.1, source: "season" },
  { name: "Jaylen Wells", baseRank: 190, liveRank: 173, delta: 17, games: 22, expRank: 215, seasonRank: 130, shift: 0.1, source: "season" },
  { name: "Sandro Mamukelashvili", baseRank: 193, liveRank: 211, delta: -18, games: 21, expRank: 97, seasonRank: 177, shift: -0.09, source: "season" },
  { name: "Jalen Smith", baseRank: 197, liveRank: 163, delta: 34, games: 17, expRank: 144, seasonRank: 31, shift: 0.19, source: "season" },
  { name: "Cam Spencer", baseRank: 199, liveRank: 175, delta: 24, games: 22, expRank: 145, seasonRank: 62, shift: 0.13, source: "season" },
  { name: "DeMar DeRozan", baseRank: 210, liveRank: 240, delta: -30, games: 17, expRank: 98, seasonRank: 263, shift: -0.13, source: "season" },
  { name: "Nolan Traoré", baseRank: 229, liveRank: 199, delta: 30, games: 14, expRank: 310, seasonRank: 142, shift: 0.14, source: "season" },
  { name: "Bennett Stirtz", baseRank: 234, liveRank: 206, delta: 28, games: 21, expRank: 340, seasonRank: 173, shift: 0.13, source: "season" },
  { name: "Jordan Poole", baseRank: 244, liveRank: 219, delta: 25, games: 16, expRank: 236, seasonRank: 103, shift: 0.11, source: "season" },
  { name: "Meleek Thomas", baseRank: 252, liveRank: 205, delta: 47, games: 18, expRank: 311, seasonRank: 113, shift: 0.2, source: "season" },
  { name: "Nikola Vučević", baseRank: 253, liveRank: 277, delta: -24, games: 16, expRank: 133, seasonRank: 261, shift: -0.09, source: "season" },
  { name: "Tristan Da Silva", baseRank: 259, liveRank: 238, delta: 21, games: 17, expRank: 206, seasonRank: 122, shift: 0.09, source: "season" },
  { name: "Luke Kornet", baseRank: 265, liveRank: 291, delta: -26, games: 22, expRank: 132, seasonRank: 240, shift: -0.09, source: "season" },
  { name: "Duncan Robinson", baseRank: 305, liveRank: 281, delta: 24, games: 13, expRank: 176, seasonRank: 58, shift: 0.08, source: "season" },
  { name: "Klay Thompson", baseRank: 358, liveRank: 327, delta: 31, games: 19, expRank: 237, seasonRank: 90, shift: 0.09, source: "season" },
  { name: "Matisse Thybulle", baseRank: 384, liveRank: 350, delta: 34, games: 21, expRank: 155, seasonRank: 69, shift: 0.09, source: "season" },
  { name: "Sidy Cissoko", baseRank: 429, liveRank: 372, delta: 57, games: 20, expRank: 325, seasonRank: 168, shift: 0.14, source: "season" },
  { name: "Caleb Martin", baseRank: 481, liveRank: 436, delta: 45, games: 15, expRank: 326, seasonRank: 123, shift: 0.1, source: "season" },
  { name: "Quenton Jackson", baseRank: 521, liveRank: 468, delta: 53, games: 20, expRank: 277, seasonRank: 136, shift: 0.11, source: "season" },
  { name: "Jamison Battle", baseRank: 549, liveRank: 506, delta: 43, games: 20, expRank: 327, seasonRank: 211, shift: 0.08, source: "season" }
];
