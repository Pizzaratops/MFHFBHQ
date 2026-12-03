// ============================================================
//  LIVE SCORES — Box Scores (pro Spiel, inkl. FGM/FGA/FTM/FTA)
// ============================================================
//  AUTO-GENERIERT von scripts/convert-to-boxscores.js über die
//  "Daily 9cat Live Scores" GitHub Action. Nicht von Hand editieren
//  — Änderungen werden beim nächsten Lauf überschrieben.
//
//  Shape:
//  LIVESCORES_BOXSCORES[league][date] = {
//    games: [
//      {
//        id, line,  // abgeschlossen: "Memphis Grizzlies 84 @ Portland Trail Blazers 91 (Final)"
//                    // noch ausstehend: "Miami Heat @ Toronto Raptors (7:00 PM ET)" (kein Punktestand)
//        completed,  // false = Spiel noch nicht gestartet -- players ist dann [] auf beiden Seiten
//        statusText, // Tip-off-Zeit ("7:00 PM ET") wenn !completed, sonst "Final"/Live-Status
//        away: { abbr, name, score, players: [ {...} ] },  // score ist null wenn !completed
//        home: { abbr, name, score, players: [ {...} ] },
//      },
//      ...
//    ]
//  }
//
//  Jeder Spieler-Eintrag: { name, min, pts, reb, ast, stl, blk, to, tpm,
//    fgm, fga, ftm, fta, composite, zScores }
//  zScores/composite sind aus dem Tages-Pool des Spiels berechnet (identisch
//  zu data/livescores-daily.js für denselben Tag) — dienen hier nur der
//  Farbkodierung einzelner Statzeilen, nicht als eigener Ranking-Pool.
//
//  date format: "YYYY-MM-DD"
//  league keys match the ESPN league slugs used in daily-9cat.js:
//    "nba-summer-las-vegas" | "nba-preseason" | "nba"
// ============================================================

const LIVESCORES_BOXSCORES = {
  "nba": {
    "2026-11-18": {
    games: [
      {
      id: "401910007",
      line: "Memphis Grizzlies 124 @ Cleveland Cavaliers 121 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 124,
        players: [
          { name: "Cedric Coward", min: 33, pts: 20, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 11, ftm: 4, fta: 6, composite: 3.96, zScores: { pts: 1.24, reb: -0.181, ast: 1.079, stl: 1.378, blk: -0.575, tpm: 1.856, fgImpact: 0.564, ftImpact: -0.858, to: -0.539 } },
          { name: "Cameron Boozer", min: 28, pts: 18, reb: 8, ast: 5, stl: 4, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 7, fta: 7, composite: 11.01, zScores: { pts: 0.996, reb: 1.451, ast: 1.079, stl: 3.544, blk: 0.839, tpm: -0.157, fgImpact: 0.532, ftImpact: 2.542, to: 0.188 } },
          { name: "Jaylen Wells", min: 26, pts: 5, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.59, reb: 0.146, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.313, ftImpact: 0, to: 0.188 } },
          { name: "Zach Edey", min: 21, pts: 11, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 0.86, zScores: { pts: 0.142, reb: -0.507, ast: -0.585, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 1.284, ftImpact: 0.363, to: 0.188 } },
          { name: "Cam Spencer", min: 29, pts: 26, reb: 1, ast: 7, stl: 0, blk: 1, to: 2, tpm: 5, fgm: 9, fga: 11, ftm: 3, fta: 4, composite: 7.93, zScores: { pts: 1.972, reb: -0.834, ast: 1.911, stl: -0.787, blk: 0.839, tpm: 2.526, fgImpact: 2.911, ftImpact: -0.066, to: -0.539 } },
          { name: "Jerami Grant", min: 20, pts: 8, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -1.84, zScores: { pts: -0.224, reb: -1.16, ast: -0.585, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -0.313, ftImpact: 1.089, to: -0.539 } },
          { name: "Kris Murray", min: 6, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.59, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.313, ftImpact: 0, to: 0.916 } },
          { name: "Olivier-Maxence Prosper", min: 16, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -5.2, zScores: { pts: -0.59, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.313, ftImpact: -0.792, to: 0.188 } },
          { name: "Taylor Hendricks", min: 21, pts: 18, reb: 6, ast: 2, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 6, fga: 7, ftm: 5, fta: 6, composite: 6.58, zScores: { pts: 0.996, reb: 0.799, ast: -0.169, stl: -0.787, blk: 2.253, tpm: -0.157, fgImpact: 2.066, ftImpact: 0.66, to: 0.916 } },
          { name: "Quinten Post", min: 6, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.834, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.407, ftImpact: 0, to: 0.916 } },
          { name: "Jahmai Mashack", min: 13, pts: 3, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.834, reb: -0.507, ast: -0.169, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -1.471, ftImpact: 0, to: 0.916 } },
          { name: "Javon Small", min: 21, pts: 2, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.957, reb: 0.146, ast: 1.079, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -1.471, ftImpact: 0, to: 0.188 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 121,
        players: [
          { name: "Mario Hezonja", min: 28, pts: 16, reb: 7, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 5.08, zScores: { pts: 0.752, reb: 1.125, ast: 1.079, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.971, ftImpact: 0, to: 0.916 } },
          { name: "Jarrett Allen", min: 30, pts: 19, reb: 9, ast: 4, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 15, ftm: 5, fta: 5, composite: 2.12, zScores: { pts: 1.118, reb: 1.778, ast: 0.663, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.156, ftImpact: 1.816, to: -1.994 } },
          { name: "James Harden", min: 36, pts: 14, reb: 6, ast: 9, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: 4.48, zScores: { pts: 0.508, reb: 0.799, ast: 2.742, stl: -0.787, blk: 0.839, tpm: 1.185, fgImpact: -0.626, ftImpact: 1.089, to: -1.266 } },
          { name: "Donovan Mitchell", min: 35, pts: 34, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 14, fga: 27, ftm: 4, fta: 4, composite: 4.58, zScores: { pts: 2.949, reb: 0.146, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.815, ftImpact: 1.453, to: -1.266 } },
          { name: "Tyrese Proctor", min: 26, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -0.224, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: 0.094, ftImpact: 0, to: 0.916 } },
          { name: "Thomas Bryant", min: 12, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -0.63, zScores: { pts: -0.59, reb: 0.146, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -0.72, ftImpact: 0.726, to: 0.916 } },
          { name: "Norchad Omier", min: 16, pts: 2, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: -0.957, reb: 1.125, ast: -1.001, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 0.031, ftImpact: 0, to: 0.916 } },
          { name: "Sam Merrill", min: 23, pts: 7, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -1.32, zScores: { pts: -0.346, reb: -0.507, ast: 0.247, stl: 1.378, blk: -0.575, tpm: -0.157, fgImpact: -0.688, ftImpact: -1.584, to: 0.916 } },
          { name: "Craig Porter Jr.", min: 12, pts: 2, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -0.94, zScores: { pts: -0.957, reb: -0.181, ast: -0.585, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: -1.502, ftImpact: 0.726, to: 0.916 } },
          { name: "Meleek Thomas", min: 22, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.13, zScores: { pts: 0.508, reb: -0.507, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: 0.532, ftImpact: 0, to: 0.188 } }
        ]
      }
    },
      {
      id: "401910008",
      line: "Houston Rockets 119 @ Indiana Pacers 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 119,
        players: [
          { name: "Kevin Durant", min: 32, pts: 21, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 9, ftm: 3, fta: 4, composite: 3.09, zScores: { pts: 1.362, reb: -0.507, ast: 0.247, stl: -0.787, blk: -0.575, tpm: 1.856, fgImpact: 2.097, ftImpact: -0.066, to: -0.539 } },
          { name: "Jabari Smith Jr.", min: 26, pts: 17, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 4.73, zScores: { pts: 0.874, reb: 0.146, ast: -0.169, stl: -0.787, blk: 0.839, tpm: 1.185, fgImpact: 1.722, ftImpact: 0, to: 0.916 } },
          { name: "Alperen Sengun", min: 14, pts: 7, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -4, zScores: { pts: -0.346, reb: 1.125, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -1.408, ftImpact: 0, to: -1.266 } },
          { name: "Fred VanVleet", min: 27, pts: 15, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: 0.63, reb: -0.507, ast: 1.495, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: -0.187, ftImpact: 0, to: -0.539 } },
          { name: "Amen Thompson", min: 31, pts: 15, reb: 9, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 2.19, zScores: { pts: 0.63, reb: 1.778, ast: 0.247, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 0.564, ftImpact: -0.066, to: -1.266 } },
          { name: "Jae'Sean Tate", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.201, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Tari Eason", min: 25, pts: 11, reb: 4, ast: 3, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 2, fta: 3, composite: -1.52, zScores: { pts: 0.142, reb: 0.146, ast: 0.247, stl: 1.378, blk: -0.575, tpm: -0.157, fgImpact: -1.001, ftImpact: -0.429, to: -1.266 } },
          { name: "Isaiah Crawford", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: 0, to: 0.916 } },
          { name: "Steven Adams", min: 16, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.712, reb: 0.472, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.313, ftImpact: 0, to: 0.916 } },
          { name: "Oscar Tshiebwe", min: 11, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.25, zScores: { pts: -0.712, reb: 0.146, ast: 0.247, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.031, ftImpact: 0.726, to: 0.916 } },
          { name: "Marcus Smart", min: 18, pts: 4, reb: 2, ast: 4, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.63, zScores: { pts: -0.712, reb: -0.507, ast: 0.663, stl: 0.296, blk: 0.839, tpm: -0.157, fgImpact: -0.72, ftImpact: -0.792, to: -0.539 } },
          { name: "Bogdan Bogdanovic", min: 11, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -6.18, zScores: { pts: -1.079, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -1.127, ftImpact: -0.792, to: 0.188 } },
          { name: "Reed Sheppard", min: 25, pts: 20, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 6, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 8.19, zScores: { pts: 1.24, reb: 0.146, ast: -0.169, stl: 0.296, blk: 0.839, tpm: 3.197, fgImpact: 1.722, ftImpact: 0, to: 0.916 } },
          { name: "Bruce Thornton", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 104,
        players: [
          { name: "Pascal Siakam", min: 33, pts: 24, reb: 4, ast: 3, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 10, fga: 17, ftm: 2, fta: 2, composite: 8.29, zScores: { pts: 1.728, reb: 0.146, ast: 0.247, stl: 2.461, blk: 0.839, tpm: 0.514, fgImpact: 1.44, ftImpact: 0.726, to: 0.188 } },
          { name: "Ivica Zubac", min: 24, pts: 4, reb: 3, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: -0.712, reb: -0.181, ast: 0.663, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.063, ftImpact: 0, to: 0.188 } },
          { name: "Kelly Oubre Jr.", min: 23, pts: 17, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 2.13, zScores: { pts: 0.874, reb: 0.146, ast: -1.001, stl: -0.787, blk: 0.839, tpm: 0.514, fgImpact: 1.722, ftImpact: 0.363, to: -0.539 } },
          { name: "Aaron Nesmith", min: 29, pts: 2, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.957, reb: -0.181, ast: 0.247, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: -1.847, ftImpact: 0, to: 0.188 } },
          { name: "Quenton Jackson", min: 22, pts: 15, reb: 2, ast: 3, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 3.18, zScores: { pts: 0.63, reb: -0.507, ast: 0.247, stl: 2.461, blk: -0.575, tpm: 0.514, fgImpact: 1.315, ftImpact: 0.363, to: -1.266 } },
          { name: "Larry Nance Jr.", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.834, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.344, ftImpact: 0, to: 0.916 } },
          { name: "Obi Toppin", min: 17, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -3.9, zScores: { pts: -0.468, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.313, ftImpact: -0.429, to: 0.916 } },
          { name: "Jalen Slawson", min: 12, pts: 5, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.59, reb: 0.146, ast: -0.169, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -0.313, ftImpact: 0, to: 0.916 } },
          { name: "Jarace Walker", min: 17, pts: 1, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -5.43, zScores: { pts: -1.079, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -1.878, ftImpact: -0.792, to: 0.188 } },
          { name: "Jay Huff", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -0.92, zScores: { pts: -0.59, reb: -0.181, ast: -1.001, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: -1.064, ftImpact: 0.363, to: 0.916 } },
          { name: "T.J. McConnell", min: 18, pts: 14, reb: 2, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 2.24, zScores: { pts: 0.508, reb: -0.507, ast: 1.079, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 1.722, ftImpact: 0, to: -0.539 } },
          { name: "Kobe Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Braden Smith", min: 18, pts: 8, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.2, zScores: { pts: -0.224, reb: 0.472, ast: 0.247, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: 0.47, ftImpact: 0, to: 0.916 } }
        ]
      }
    },
      {
      id: "401910009",
      line: "Milwaukee Bucks 130 @ Miami Heat 137 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 130,
        players: [
          { name: "Kyle Kuzma", min: 30, pts: 26, reb: 5, ast: 1, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 9, fga: 16, ftm: 6, fta: 10, composite: 1.92, zScores: { pts: 1.972, reb: 0.472, ast: -0.585, stl: 1.378, blk: 0.839, tpm: 0.514, fgImpact: 1.033, ftImpact: -2.442, to: -1.266 } },
          { name: "Myles Turner", min: 21, pts: 4, reb: 5, ast: 4, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: -0.712, reb: 0.472, ast: 0.663, stl: -0.787, blk: 3.667, tpm: -0.828, fgImpact: -0.313, ftImpact: 0, to: 0.188 } },
          { name: "Jericho Sims", min: 18, pts: 4, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.43, zScores: { pts: -0.712, reb: 0.799, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.344, ftImpact: 0.726, to: -0.539 } },
          { name: "Tyler Herro", min: 24, pts: 8, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 0, fta: 1, composite: -2.42, zScores: { pts: -0.224, reb: -0.507, ast: 0.663, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -1.001, ftImpact: -1.155, to: 0.916 } },
          { name: "Brayden Burries", min: 25, pts: 20, reb: 7, ast: 1, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 9, ftm: 5, fta: 6, composite: 4.48, zScores: { pts: 1.24, reb: 1.125, ast: -0.585, stl: 1.378, blk: -0.575, tpm: 1.185, fgImpact: 1.315, ftImpact: 0.66, to: -1.266 } },
          { name: "Jaime Jaquez Jr.", min: 23, pts: 10, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -1.81, zScores: { pts: 0.02, reb: -0.507, ast: 1.079, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.281, ftImpact: -0.066, to: -0.539 } },
          { name: "Nate Ament", min: 17, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 5, fta: 5, composite: -3.52, zScores: { pts: -0.346, reb: 0.146, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -1.095, ftImpact: 1.816, to: -1.266 } },
          { name: "Kel'el Ware", min: 17, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.14, zScores: { pts: 0.142, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: 1.284, ftImpact: 0, to: 0.916 } },
          { name: "Caris LeVert", min: 8, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -1.07, zScores: { pts: -0.224, reb: -0.181, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.47, ftImpact: 0.363, to: 0.188 } },
          { name: "Gary Trent Jr.", min: 16, pts: 1, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -4.69, zScores: { pts: -1.079, reb: -0.834, ast: -1.001, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: -1.878, ftImpact: -0.792, to: 0.916 } },
          { name: "AJ Green", min: 14, pts: 11, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.33, zScores: { pts: 0.142, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: 0.47, ftImpact: 0.726, to: 0.916 } },
          { name: "Kasparas Jakucionis", min: 26, pts: 20, reb: 3, ast: 5, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 5, fta: 6, composite: 7.39, zScores: { pts: 1.24, reb: -0.181, ast: 1.079, stl: 1.378, blk: -0.575, tpm: 1.185, fgImpact: 1.69, ftImpact: 0.66, to: 0.916 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 137,
        players: [
          { name: "Giannis Antetokounmpo", min: 32, pts: 27, reb: 14, ast: 9, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 13, fta: 16, composite: 10.62, zScores: { pts: 2.094, reb: 3.41, ast: 2.742, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 1.346, ftImpact: 1.255, to: -0.539 } },
          { name: "Bam Adebayo", min: 30, pts: 26, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 15, ftm: 9, fta: 13, composite: 1.16, zScores: { pts: 1.972, reb: 0.146, ast: -0.169, stl: 1.378, blk: -0.575, tpm: 1.185, fgImpact: -0.156, ftImpact: -1.352, to: -1.266 } },
          { name: "Klay Thompson", min: 23, pts: 13, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: 1.53, zScores: { pts: 0.386, reb: -0.834, ast: -0.585, stl: -0.787, blk: 0.839, tpm: 1.856, fgImpact: -0.626, ftImpact: 0.363, to: 0.916 } },
          { name: "Davion Mitchell", min: 36, pts: 24, reb: 2, ast: 6, stl: 0, blk: 1, to: 4, tpm: 6, fgm: 8, fga: 11, ftm: 2, fta: 2, composite: 6.83, zScores: { pts: 1.728, reb: -0.507, ast: 1.495, stl: -0.787, blk: 0.839, tpm: 3.197, fgImpact: 2.129, ftImpact: 0.726, to: -1.994 } },
          { name: "Pelle Larsson", min: 15, pts: 4, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.85, zScores: { pts: -0.712, reb: -0.507, ast: -0.169, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: 0.031, ftImpact: -0.792, to: -1.266 } },
          { name: "Andrew Wiggins", min: 26, pts: 11, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 6, fta: 6, composite: 0, zScores: { pts: 0.142, reb: -0.507, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.313, ftImpact: 2.179, to: 0.188 } },
          { name: "Bobby Portis", min: 17, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -0.102, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.25, ftImpact: 0, to: -0.539 } },
          { name: "Simone Fontecchio", min: 18, pts: 6, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.36, zScores: { pts: -0.468, reb: 0.472, ast: -0.585, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: 0.438, ftImpact: 0, to: 0.188 } },
          { name: "Nikola Jovic", min: 14, pts: 4, reb: 1, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.04, zScores: { pts: -0.712, reb: -0.834, ast: 0.663, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -0.72, ftImpact: -0.792, to: -0.539 } },
          { name: "Nick Richards", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Tre Donaldson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.11, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.188 } },
          { name: "Ryan Conwell", min: 26, pts: 13, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.98, zScores: { pts: 0.386, reb: -0.181, ast: -0.585, stl: 0.296, blk: 0.839, tpm: 1.185, fgImpact: 0.125, ftImpact: 0.726, to: 0.188 } }
        ]
      }
    },
      {
      id: "401910010",
      line: "Philadelphia 76ers 121 @ Orlando Magic 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 121,
        players: [
          { name: "LeBron James", min: 31, pts: 22, reb: 3, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 16, ftm: 5, fta: 6, composite: 2.38, zScores: { pts: 1.484, reb: -0.181, ast: 1.495, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.251, ftImpact: 0.66, to: 0.188 } },
          { name: "Joel Embiid", min: 36, pts: 26, reb: 6, ast: 7, stl: 2, blk: 3, to: 3, tpm: 0, fgm: 7, fga: 18, ftm: 12, fta: 14, composite: 8.4, zScores: { pts: 1.972, reb: 0.799, ast: 1.911, stl: 1.378, blk: 3.667, tpm: -0.828, fgImpact: -1.283, ftImpact: 2.047, to: -1.266 } },
          { name: "Kentavious Caldwell-Pope", min: 32, pts: 8, reb: 8, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.35, zScores: { pts: -0.224, reb: 1.451, ast: -0.585, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: 0.47, ftImpact: 0, to: 0.916 } },
          { name: "Anfernee Simons", min: 38, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 2.39, zScores: { pts: 0.996, reb: -0.507, ast: -0.169, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: 0.971, ftImpact: 0.363, to: 0.916 } },
          { name: "VJ Edgecombe", min: 43, pts: 24, reb: 8, ast: 6, stl: 2, blk: 0, to: 4, tpm: 4, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 7.42, zScores: { pts: 1.728, reb: 1.451, ast: 1.495, stl: 1.378, blk: -0.575, tpm: 1.856, fgImpact: 0.626, ftImpact: 1.453, to: -1.994 } },
          { name: "Jabari Walker", min: 13, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.69, zScores: { pts: -0.468, reb: 0.472, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.438, ftImpact: 0.363, to: 0.188 } },
          { name: "Justin Edwards", min: 13, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -0.957, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.344, ftImpact: 0, to: 0.916 } },
          { name: "Tacko Fall", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.51, zScores: { pts: -0.957, reb: -0.181, ast: -1.001, stl: -0.787, blk: 3.667, tpm: -0.828, fgImpact: 0.407, ftImpact: 0, to: 0.188 } },
          { name: "Caleb Love", min: 6, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.834, reb: -0.834, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -0.344, ftImpact: 0, to: 0.188 } },
          { name: "Labaron Philon Jr.", min: 17, pts: 10, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: 0.02, reb: -0.834, ast: -0.169, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: 1.252, ftImpact: 0, to: 0.188 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 116,
        players: [
          { name: "Franz Wagner", min: 36, pts: 27, reb: 8, ast: 11, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 12, fga: 22, ftm: 2, fta: 3, composite: 11.48, zScores: { pts: 2.094, reb: 1.451, ast: 3.574, stl: 1.378, blk: 2.253, tpm: -0.157, fgImpact: 1.127, ftImpact: -0.429, to: 0.188 } },
          { name: "Wendell Carter Jr.", min: 32, pts: 15, reb: 8, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 4.68, zScores: { pts: 0.63, reb: 1.451, ast: 0.247, stl: -0.787, blk: 0.839, tpm: 0.514, fgImpact: -0.219, ftImpact: 1.089, to: 0.916 } },
          { name: "Desmond Bane", min: 38, pts: 15, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.94, zScores: { pts: 0.63, reb: -0.181, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 2.526, fgImpact: 0.532, ftImpact: 0, to: -0.539 } },
          { name: "Jalen Suggs", min: 31, pts: 18, reb: 8, ast: 4, stl: 2, blk: 1, to: 5, tpm: 5, fgm: 5, fga: 10, ftm: 3, fta: 6, composite: 2.91, zScores: { pts: 0.996, reb: 1.451, ast: 0.663, stl: 1.378, blk: 0.839, tpm: 2.526, fgImpact: 0.157, ftImpact: -2.376, to: -2.721 } },
          { name: "Anthony Black", min: 37, pts: 15, reb: 2, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 6, fga: 16, ftm: 1, fta: 3, composite: -0.53, zScores: { pts: 0.63, reb: -0.507, ast: 1.495, stl: 0.296, blk: 0.839, tpm: 0.514, fgImpact: -1.314, ftImpact: -1.947, to: -0.539 } },
          { name: "Jamal Cain", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.201, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Tristan da Silva", min: 27, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: 0.264, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: 1.284, ftImpact: 0, to: 0.916 } },
          { name: "Goga Bitadze", min: 20, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -0.82, zScores: { pts: -0.224, reb: -0.181, ast: -0.585, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 1.252, ftImpact: -2.31, to: 0.916 } },
          { name: "Jevon Carter", min: 16, pts: 6, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.468, reb: -0.507, ast: 0.247, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: 0.063, ftImpact: 0, to: 0.188 } }
        ]
      }
    },
      {
      id: "401910011",
      line: "Chicago Bulls 137 @ Brooklyn Nets 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 137,
        players: [
          { name: "Jalen Smith", min: 21, pts: 14, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.81, zScores: { pts: 0.508, reb: 0.799, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.564, ftImpact: 0, to: -0.539 } },
          { name: "Isaac Okoro", min: 25, pts: 12, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.01, zScores: { pts: 0.264, reb: -0.181, ast: 0.663, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: 0.501, ftImpact: 0, to: 0.188 } },
          { name: "Matas Buzelis", min: 30, pts: 25, reb: 5, ast: 4, stl: 2, blk: 1, to: 2, tpm: 5, fgm: 9, fga: 16, ftm: 2, fta: 2, composite: 8.95, zScores: { pts: 1.85, reb: 0.472, ast: 0.663, stl: 1.378, blk: 0.839, tpm: 2.526, fgImpact: 1.033, ftImpact: 0.726, to: -0.539 } },
          { name: "Norman Powell", min: 26, pts: 17, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 16, ftm: 0, fta: 0, composite: 3.29, zScores: { pts: 0.874, reb: -0.507, ast: 1.079, stl: 0.296, blk: -0.575, tpm: 2.526, fgImpact: -1.314, ftImpact: 0, to: 0.916 } },
          { name: "Josh Giddey", min: 28, pts: 18, reb: 14, ast: 9, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 12, ftm: 1, fta: 1, composite: 6.84, zScores: { pts: 0.996, reb: 3.41, ast: 2.742, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: 1.753, ftImpact: 0.363, to: -1.994 } },
          { name: "Zach Collins", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.834, reb: -0.507, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -0.344, ftImpact: 0, to: 0.916 } },
          { name: "Patrick Williams", min: 13, pts: 2, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.957, reb: -0.834, ast: -0.169, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.031, ftImpact: 0, to: 0.916 } },
          { name: "Leonard Miller", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.712, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.438, ftImpact: 0, to: 0.916 } },
          { name: "Noa Essengue", min: 15, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -4.93, zScores: { pts: -0.59, reb: -0.181, ast: -1.001, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.72, ftImpact: -0.066, to: -1.266 } },
          { name: "Nic Claxton", min: 22, pts: 14, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 2, fta: 3, composite: 1.52, zScores: { pts: 0.508, reb: 0.146, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 2.066, ftImpact: -0.429, to: 0.916 } },
          { name: "Buddy Hield", min: 19, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: 0.142, reb: -0.834, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: 0.125, ftImpact: 0, to: 0.916 } },
          { name: "Tre Jones", min: 16, pts: 10, reb: 2, ast: 6, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: -0.06, zScores: { pts: 0.02, reb: -0.507, ast: 1.495, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 1.659, ftImpact: 0, to: -0.539 } },
          { name: "Dailyn Swain", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -4.84, zScores: { pts: -0.957, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -1.502, ftImpact: 0.726, to: 0.916 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 107,
        players: [
          { name: "Julius Randle", min: 27, pts: 17, reb: 0, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 2.35, zScores: { pts: 0.874, reb: -1.16, ast: 0.663, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: 0.157, ftImpact: 1.453, to: -0.539 } },
          { name: "Michael Porter Jr.", min: 27, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -2.72, zScores: { pts: -0.59, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -1.847, ftImpact: 0.726, to: 0.188 } },
          { name: "Day'Ron Sharpe", min: 22, pts: 6, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.468, reb: 0.472, ast: -0.585, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.845, ftImpact: 0, to: -0.539 } },
          { name: "Egor Demin", min: 31, pts: 22, reb: 4, ast: 4, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 22, ftm: 1, fta: 1, composite: 3.97, zScores: { pts: 1.484, reb: 0.146, ast: 0.663, stl: 2.461, blk: -0.575, tpm: 1.185, fgImpact: -1.22, ftImpact: 0.363, to: -0.539 } },
          { name: "Nolan Traore", min: 23, pts: 13, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: -0.96, zScores: { pts: 0.386, reb: -0.834, ast: 0.663, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 1.315, ftImpact: -1.155, to: 0.188 } },
          { name: "Josh Minott", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Noah Clowney", min: 19, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.346, reb: -0.181, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.094, ftImpact: 0, to: 0.188 } },
          { name: "Danny Wolf", min: 23, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.98, zScores: { pts: -0.468, reb: 0.799, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.438, ftImpact: -0.792, to: -1.266 } },
          { name: "Chaney Johnson", min: 6, pts: 2, reb: 2, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.957, reb: -0.507, ast: -0.585, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: -0.72, ftImpact: 0, to: 0.916 } },
          { name: "Moritz Wagner", min: 20, pts: 11, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 4, ftm: 1, fta: 3, composite: -0.74, zScores: { pts: 0.142, reb: -0.507, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 1.628, ftImpact: -1.947, to: -0.539 } },
          { name: "Terance Mann", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -1.201, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Keon Ellis", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.834, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.031, ftImpact: 0, to: 0.916 } },
          { name: "Mikel Brown Jr.", min: 27, pts: 15, reb: 1, ast: 4, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 4, fga: 10, ftm: 5, fta: 6, composite: -3.07, zScores: { pts: 0.63, reb: -0.834, ast: 0.663, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: -0.626, ftImpact: 0.66, to: -2.721 } }
        ]
      }
    },
      {
      id: "401910012",
      line: "Washington Wizards 103 @ Toronto Raptors 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 103,
        players: [
          { name: "Anthony Davis", min: 34, pts: 25, reb: 14, ast: 2, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 9, fga: 16, ftm: 5, fta: 7, composite: 7.43, zScores: { pts: 1.85, reb: 3.41, ast: -0.169, stl: 0.296, blk: 2.253, tpm: 0.514, fgImpact: 1.033, ftImpact: -0.495, to: -1.266 } },
          { name: "AJ Dybantsa", min: 38, pts: 23, reb: 12, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 17, ftm: 5, fta: 6, composite: 3.87, zScores: { pts: 1.606, reb: 2.757, ast: -0.169, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.658, ftImpact: 0.66, to: -0.539 } },
          { name: "Kyshawn George", min: 40, pts: 20, reb: 2, ast: 4, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 7, fga: 16, ftm: 2, fta: 2, composite: 4.77, zScores: { pts: 1.24, reb: -0.507, ast: 0.663, stl: 0.296, blk: 0.839, tpm: 1.856, fgImpact: -0.532, ftImpact: 0.726, to: 0.188 } },
          { name: "Alex Sarr", min: 22, pts: 13, reb: 2, ast: 3, stl: 0, blk: 3, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 0, fta: 1, composite: 4.88, zScores: { pts: 0.386, reb: -0.507, ast: 0.247, stl: -0.787, blk: 3.667, tpm: 1.185, fgImpact: 1.659, ftImpact: -1.155, to: 0.188 } },
          { name: "Trae Young", min: 32, pts: 11, reb: 1, ast: 8, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 9, ftm: 6, fta: 7, composite: -0.86, zScores: { pts: 0.142, reb: -0.834, ast: 2.326, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -1.815, ftImpact: 1.024, to: -1.266 } },
          { name: "Khris Middleton", min: 20, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -3.79, zScores: { pts: -0.224, reb: 0.146, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.281, ftImpact: -0.792, to: -0.539 } },
          { name: "Deandre Ayton", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.201, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: 0, to: 0.916 } },
          { name: "Bilal Coulibaly", min: 26, pts: 3, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.28, zScores: { pts: -0.834, reb: 1.451, ast: -0.169, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: -0.344, ftImpact: -0.792, to: 0.188 } },
          { name: "Will Riley", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.86, zScores: { pts: -1.201, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: -0.539 } },
          { name: "Tre Johnson", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.201, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 99,
        players: [
          { name: "Jamison Battle", min: 33, pts: 19, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 3.6, zScores: { pts: 1.118, reb: 0.472, ast: -1.001, stl: 0.296, blk: -0.575, tpm: 2.526, fgImpact: -0.156, ftImpact: 0, to: 0.916 } },
          { name: "Collin Murray-Boyles", min: 5, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.99, zScores: { pts: -1.079, reb: -0.507, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: -0.792, to: 0.916 } },
          { name: "Jakob Poeltl", min: 29, pts: 8, reb: 9, ast: 5, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 3, composite: 2.75, zScores: { pts: -0.224, reb: 1.778, ast: 1.079, stl: 2.461, blk: 0.839, tpm: -0.828, fgImpact: -0.657, ftImpact: -0.429, to: -1.266 } },
          { name: "Immanuel Quickley", min: 34, pts: 24, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 9, fga: 21, ftm: 2, fta: 6, composite: -0.35, zScores: { pts: 1.728, reb: -0.181, ast: 1.079, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: -0.844, ftImpact: -3.894, to: 0.188 } },
          { name: "Ja'Kobe Walter", min: 38, pts: 18, reb: 7, ast: 6, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 16, ftm: 1, fta: 1, composite: 5.98, zScores: { pts: 0.996, reb: 1.125, ast: 1.495, stl: 2.461, blk: -0.575, tpm: 1.185, fgImpact: -0.532, ftImpact: 0.363, to: -0.539 } },
          { name: "Kyle Anderson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Trayce Jackson-Davis", min: 17, pts: 3, reb: 7, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -0.96, zScores: { pts: -0.834, reb: 1.125, ast: -0.585, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: -1.095, ftImpact: -0.792, to: 0.916 } },
          { name: "Allen Graves", min: 31, pts: 9, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -0.102, reb: 0.146, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: 0.501, ftImpact: 0, to: 0.916 } },
          { name: "Malachi Smith", min: 8, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.201, reb: -0.834, ast: 0.247, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Jamal Shead", min: 24, pts: 15, reb: 1, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 0.93, zScores: { pts: 0.63, reb: -0.834, ast: 1.495, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.971, ftImpact: 0, to: 0.188 } },
          { name: "Alijah Martin", min: 17, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.957, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.031, ftImpact: 0, to: 0.916 } }
        ]
      }
    },
      {
      id: "401910013",
      line: "Detroit Pistons 122 @ New Orleans Pelicans 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 122,
        players: [
          { name: "John Collins", min: 30, pts: 20, reb: 7, ast: 2, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 5.96, zScores: { pts: 1.24, reb: 1.125, ast: -0.169, stl: -0.787, blk: 0.839, tpm: 1.856, fgImpact: 0.939, ftImpact: 1.453, to: -0.539 } },
          { name: "Javonte Green", min: 35, pts: 18, reb: 7, ast: 0, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 6.77, zScores: { pts: 0.996, reb: 1.125, ast: -1.001, stl: 1.378, blk: 0.839, tpm: 1.185, fgImpact: 0.971, ftImpact: 0.363, to: 0.916 } },
          { name: "Kevin Huerter", min: 36, pts: 11, reb: 1, ast: 7, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 6, fta: 7, composite: 0.87, zScores: { pts: 0.142, reb: -0.834, ast: 1.911, stl: 0.296, blk: 0.839, tpm: -0.157, fgImpact: -1.815, ftImpact: 1.024, to: -0.539 } },
          { name: "Ausar Thompson", min: 34, pts: 10, reb: 7, ast: 4, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.39, zScores: { pts: 0.02, reb: 1.125, ast: 0.663, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 0.877, ftImpact: 0.726, to: -1.994 } },
          { name: "Daniss Jenkins", min: 36, pts: 17, reb: 4, ast: 9, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 7, fga: 16, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: 0.874, reb: 0.146, ast: 2.742, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: -0.532, ftImpact: 0, to: -1.994 } },
          { name: "Paul Reed", min: 20, pts: 17, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 7, fga: 9, ftm: 3, fta: 4, composite: 3.55, zScores: { pts: 0.874, reb: 1.125, ast: -0.585, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: 2.097, ftImpact: -0.066, to: -0.539 } },
          { name: "Tolu Smith", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.65, zScores: { pts: -0.834, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.407, ftImpact: -0.792, to: 0.916 } },
          { name: "Isaiah Joe", min: 16, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 0.95, zScores: { pts: 0.142, reb: -0.507, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: 0.094, ftImpact: -0.429, to: 0.916 } },
          { name: "Elijah Harkless", min: 14, pts: 6, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 0.25, zScores: { pts: -0.468, reb: -0.507, ast: 0.663, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.031, ftImpact: 1.453, to: 0.188 } },
          { name: "Chaz Lanier", min: 16, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.102, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: 0.094, ftImpact: 0, to: 0.916 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 109,
        players: [
          { name: "Herbert Jones", min: 32, pts: 9, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.46, zScores: { pts: -0.102, reb: -0.834, ast: 0.247, stl: -0.787, blk: 0.839, tpm: 1.185, fgImpact: -0.281, ftImpact: 0, to: 0.188 } },
          { name: "Zion Williamson", min: 32, pts: 24, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 9, fga: 14, ftm: 6, fta: 9, composite: -0.69, zScores: { pts: 1.728, reb: 1.125, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 1.785, ftImpact: -1.287, to: -1.266 } },
          { name: "Saddiq Bey", min: 42, pts: 10, reb: 8, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 13, ftm: 2, fta: 2, composite: 0.85, zScores: { pts: 0.02, reb: 1.451, ast: 1.495, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: -2.535, ftImpact: 0.726, to: -0.539 } },
          { name: "Yves Missi", min: 17, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -0.712, reb: 0.472, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.438, ftImpact: 0, to: 0.188 } },
          { name: "Jeremiah Fears", min: 31, pts: 16, reb: 5, ast: 4, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 2.46, zScores: { pts: 0.752, reb: 0.472, ast: 0.663, stl: 0.296, blk: 0.839, tpm: 0.514, fgImpact: 0.188, ftImpact: 0.726, to: -1.994 } },
          { name: "Karlo Matkovic", min: 10, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.201, reb: -0.507, ast: -1.001, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -1.127, ftImpact: 0, to: 0.916 } },
          { name: "DeAndre Jordan", min: 10, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: -1.85, zScores: { pts: -0.224, reb: -0.507, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.438, ftImpact: 0.297, to: 0.916 } },
          { name: "Derik Queen", min: 19, pts: 9, reb: 5, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 0.38, zScores: { pts: -0.102, reb: 0.472, ast: -1.001, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 0.877, ftImpact: 0.363, to: -0.539 } },
          { name: "Jordan Poole", min: 30, pts: 22, reb: 1, ast: 5, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 9, fta: 9, composite: 6.96, zScores: { pts: 1.484, reb: -0.834, ast: 1.079, stl: 1.378, blk: -0.575, tpm: 1.185, fgImpact: -0.219, ftImpact: 3.268, to: 0.188 } },
          { name: "Jaron Pierre Jr.", min: 17, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -0.346, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -1.033, ftImpact: 0, to: 0.916 } }
        ]
      }
    },
      {
      id: "401910014",
      line: "Atlanta Hawks 117 @ Oklahoma City Thunder 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 117,
        players: [
          { name: "Onyeka Okongwu", min: 36, pts: 28, reb: 9, ast: 2, stl: 0, blk: 1, to: 5, tpm: 5, fgm: 11, fga: 21, ftm: 1, fta: 3, composite: 2.46, zScores: { pts: 2.216, reb: 1.778, ast: -0.169, stl: -0.787, blk: 0.839, tpm: 2.526, fgImpact: 0.721, ftImpact: -1.947, to: -2.721 } },
          { name: "Jalen Johnson", min: 34, pts: 16, reb: 12, ast: 11, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 15, ftm: 5, fta: 5, composite: 5.81, zScores: { pts: 0.752, reb: 2.757, ast: 3.574, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -1.721, ftImpact: 1.816, to: -1.266 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 19, reb: 4, ast: 7, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 4.52, zScores: { pts: 1.118, reb: 0.146, ast: 1.911, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: 0.251, ftImpact: 0, to: 0.188 } },
          { name: "Aaron Wiggins", min: 26, pts: 14, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: 0.508, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: -0.97, ftImpact: 0, to: 0.188 } },
          { name: "Dyson Daniels", min: 37, pts: 10, reb: 10, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.48, zScores: { pts: 0.02, reb: 2.104, ast: 0.663, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 0.532, ftImpact: 0, to: 0.188 } },
          { name: "Dorian Finney-Smith", min: 5, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.201, reb: -0.507, ast: -1.001, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Corey Kispert", min: 17, pts: 8, reb: 1, ast: 2, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 2.08, zScores: { pts: -0.224, reb: -0.834, ast: -0.169, stl: -0.787, blk: 2.253, tpm: 0.514, fgImpact: -0.313, ftImpact: 0.726, to: 0.916 } },
          { name: "Zuby Ejiofor", min: 12, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.834, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.344, ftImpact: 0, to: 0.188 } },
          { name: "Luguentz Dort", min: 31, pts: 16, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 2.25, zScores: { pts: 0.752, reb: -0.181, ast: -1.001, stl: 1.378, blk: -0.575, tpm: 1.185, fgImpact: 0.564, ftImpact: -0.792, to: 0.916 } },
          { name: "RayJ Dennis", min: 10, pts: 3, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.834, reb: -0.181, ast: 1.079, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -1.471, ftImpact: 0, to: 0.188 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 112,
        players: [
          { name: "Isaiah Hartenstein", min: 27, pts: 6, reb: 17, ast: 6, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 6.03, zScores: { pts: -0.468, reb: 4.389, ast: 1.495, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.47, ftImpact: 0, to: 0.916 } },
          { name: "Aday Mara", min: 27, pts: 10, reb: 6, ast: 8, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 1.85, zScores: { pts: 0.02, reb: 0.799, ast: 2.326, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.877, ftImpact: -1.584, to: 0.188 } },
          { name: "Shai Gilgeous-Alexander", min: 36, pts: 34, reb: 5, ast: 3, stl: 2, blk: 2, to: 4, tpm: 1, fgm: 14, fga: 29, ftm: 5, fta: 10, composite: 1.25, zScores: { pts: 2.949, reb: 0.472, ast: 0.247, stl: 1.378, blk: 2.253, tpm: -0.157, fgImpact: 0.063, ftImpact: -3.96, to: -1.994 } },
          { name: "Jared McCain", min: 33, pts: 18, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: 0.996, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: 0.22, ftImpact: 0, to: 0.188 } },
          { name: "Ajay Mitchell", min: 34, pts: 13, reb: 6, ast: 6, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 3.65, zScores: { pts: 0.386, reb: 0.799, ast: 1.495, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: -0.219, ftImpact: 1.089, to: -0.539 } },
          { name: "Jaylin Williams", min: 16, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -5.55, zScores: { pts: -0.834, reb: -0.834, ast: -0.585, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -0.344, ftImpact: -2.31, to: -0.539 } },
          { name: "Alex Caruso", min: 9, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -5.09, zScores: { pts: -0.59, reb: -1.16, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.313, ftImpact: -0.792, to: -0.539 } },
          { name: "Kenrich Williams", min: 23, pts: 10, reb: 5, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.45, zScores: { pts: 0.02, reb: 0.472, ast: -0.585, stl: 0.296, blk: 2.253, tpm: -0.828, fgImpact: 0.908, ftImpact: 0, to: 0.916 } },
          { name: "Nique Clifford", min: 13, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.346, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.094, ftImpact: 0, to: 0.916 } },
          { name: "Nikola Topic", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.95, zScores: { pts: -1.201, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Bennett Stirtz", min: 17, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.468, reb: -1.16, ast: -0.169, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: 0.438, ftImpact: 0, to: 0.916 } }
        ]
      }
    },
      {
      id: "401910016",
      line: "Golden State Warriors 94 @ Dallas Mavericks 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 94,
        players: [
          { name: "Draymond Green", min: 23, pts: 3, reb: 1, ast: 2, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.15, zScores: { pts: -0.834, reb: -0.834, ast: -0.169, stl: 0.296, blk: 2.253, tpm: -0.157, fgImpact: 0.407, ftImpact: 0, to: 0.188 } },
          { name: "Yaxel Lendeborg", min: 30, pts: 13, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 18, ftm: 1, fta: 2, composite: -0.44, zScores: { pts: 0.386, reb: 0.472, ast: 0.663, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: -2.065, ftImpact: -0.792, to: 0.916 } },
          { name: "Charles Bassey", min: 22, pts: 10, reb: 8, ast: 0, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: -2.62, zScores: { pts: 0.02, reb: 1.451, ast: -1.001, stl: 0.296, blk: 0.839, tpm: -0.828, fgImpact: 0.908, ftImpact: -2.31, to: -1.994 } },
          { name: "LJ Cryer", min: 19, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: -0.102, reb: -1.16, ast: -0.169, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: -0.657, ftImpact: 0, to: 0.916 } },
          { name: "Brandin Podziemski", min: 29, pts: 10, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 13, ftm: 0, fta: 2, composite: -4.05, zScores: { pts: 0.02, reb: -0.181, ast: 0.663, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.97, ftImpact: -2.31, to: 0.916 } },
          { name: "Georges Niang", min: 14, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 1, fta: 1, composite: -2.57, zScores: { pts: 0.142, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: -1.001, ftImpact: 0.363, to: 0.188 } },
          { name: "Graham Ike", min: 15, pts: 2, reb: 2, ast: 2, stl: 1, blk: 3, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -0.54, zScores: { pts: -0.957, reb: -0.507, ast: -0.169, stl: 0.296, blk: 3.667, tpm: -0.828, fgImpact: -1.502, ftImpact: 0.726, to: -1.266 } },
          { name: "Malevy Leons", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.34, zScores: { pts: -0.957, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0.726, to: 0.916 } },
          { name: "Gui Santos", min: 17, pts: 6, reb: 6, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -1.37, zScores: { pts: -0.468, reb: 0.799, ast: 1.495, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.688, ftImpact: -1.584, to: 0.188 } },
          { name: "Gary Payton II", min: 16, pts: 8, reb: 8, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.33, zScores: { pts: -0.224, reb: 1.451, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.845, ftImpact: 0, to: 0.188 } },
          { name: "De'Anthony Melton", min: 19, pts: 0, reb: 2, ast: 2, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.201, reb: -0.507, ast: -0.169, stl: 2.461, blk: -0.575, tpm: -0.828, fgImpact: -1.127, ftImpact: 0, to: -1.994 } },
          { name: "Will Richard", min: 27, pts: 20, reb: 0, ast: 3, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 13, ftm: 1, fta: 2, composite: 3.97, zScores: { pts: 1.24, reb: -1.16, ast: 0.247, stl: 3.544, blk: -0.575, tpm: -0.157, fgImpact: 2.16, ftImpact: -0.792, to: -0.539 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 116,
        players: [
          { name: "Caleb Martin", min: 20, pts: 8, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: -0.224, reb: 0.472, ast: 0.247, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: 0.094, ftImpact: 0, to: 0.188 } },
          { name: "Daniel Gafford", min: 24, pts: 6, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: -1.23, zScores: { pts: -0.468, reb: 0.799, ast: -0.169, stl: -0.787, blk: 2.253, tpm: -0.828, fgImpact: 0.094, ftImpact: -2.31, to: 0.188 } },
          { name: "P.J. Washington", min: 25, pts: 21, reb: 5, ast: 2, stl: 1, blk: 3, to: 0, tpm: 5, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 11.52, zScores: { pts: 1.362, reb: 0.472, ast: -0.169, stl: 0.296, blk: 3.667, tpm: 2.526, fgImpact: 1.722, ftImpact: 0.726, to: 0.916 } },
          { name: "Cooper Flagg", min: 34, pts: 33, reb: 5, ast: 9, stl: 4, blk: 0, to: 5, tpm: 3, fgm: 11, fga: 15, ftm: 8, fta: 8, composite: 13.35, zScores: { pts: 2.827, reb: 0.472, ast: 2.742, stl: 3.544, blk: -0.575, tpm: 1.185, fgImpact: 2.974, ftImpact: 2.905, to: -2.721 } },
          { name: "Kyrie Irving", min: 29, pts: 17, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 4.16, zScores: { pts: 0.874, reb: 0.799, ast: 1.079, stl: 1.378, blk: -0.575, tpm: -0.157, fgImpact: -0.156, ftImpact: 0.726, to: 0.188 } },
          { name: "Naji Marshall", min: 27, pts: 12, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.2, zScores: { pts: 0.264, reb: 0.472, ast: -0.169, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: 0.125, ftImpact: 0.726, to: -0.539 } },
          { name: "Santi Aldama", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Morez Johnson Jr.", min: 15, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 3, composite: -8.02, zScores: { pts: -0.834, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -1.095, ftImpact: -1.947, to: -0.539 } },
          { name: "Zaccharie Risacher", min: 18, pts: 3, reb: 3, ast: 0, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.834, reb: -0.181, ast: -1.001, stl: -0.787, blk: 2.253, tpm: -0.157, fgImpact: -1.471, ftImpact: 0, to: -0.539 } },
          { name: "Moussa Cisse", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -1.201, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Marcus Sasser", min: 4, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.201, reb: -0.507, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Max Christie", min: 8, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.59, reb: -0.834, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.438, ftImpact: 0, to: 0.188 } },
          { name: "Walter Clayton Jr.", min: 27, pts: 8, reb: 2, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.224, reb: -0.507, ast: 1.911, stl: -0.787, blk: -0.575, tpm: 0.514, fgImpact: -0.281, ftImpact: 0, to: -1.266 } }
        ]
      }
    },
      {
      id: "401910015",
      line: "Boston Celtics 101 @ Denver Nuggets 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 101,
        players: [
          { name: "Paul George", min: 23, pts: 10, reb: 4, ast: 1, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 12, ftm: 3, fta: 3, composite: 1.84, zScores: { pts: 0.02, reb: 0.146, ast: -0.585, stl: 2.461, blk: 0.839, tpm: -0.157, fgImpact: -2.159, ftImpact: 1.089, to: 0.188 } },
          { name: "Jayson Tatum", min: 37, pts: 24, reb: 8, ast: 3, stl: 1, blk: 0, to: 6, tpm: 3, fgm: 10, fga: 22, ftm: 1, fta: 2, composite: -0.35, zScores: { pts: 1.728, reb: 1.451, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 1.185, fgImpact: -0.438, ftImpact: -0.792, to: -3.449 } },
          { name: "Neemias Queta", min: 27, pts: 17, reb: 10, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 14, ftm: 1, fta: 1, composite: 4.03, zScores: { pts: 0.874, reb: 2.104, ast: 0.247, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 1.002, ftImpact: 0.363, to: -0.539 } },
          { name: "Derrick White", min: 35, pts: 12, reb: 3, ast: 8, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 16, ftm: 2, fta: 2, composite: 1.18, zScores: { pts: 0.264, reb: -0.181, ast: 2.326, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: -2.097, ftImpact: 0.726, to: 0.916 } },
          { name: "Jordan Walsh", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Sam Hauser", min: 17, pts: 9, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.55, zScores: { pts: -0.102, reb: -0.507, ast: -0.169, stl: 0.296, blk: 0.839, tpm: 1.185, fgImpact: 0.094, ftImpact: 0, to: 0.916 } },
          { name: "Chris Cenac Jr.", min: 17, pts: 6, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.21, zScores: { pts: -0.468, reb: 0.799, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: 0.438, ftImpact: -0.792, to: 0.916 } },
          { name: "Luka Garza", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.201, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: 0, to: 0.916 } },
          { name: "Mitchell Robinson", min: 16, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -2.1, zScores: { pts: -0.468, reb: 0.146, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.814, ftImpact: 0.726, to: -0.539 } },
          { name: "Payton Pritchard", min: 30, pts: 15, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: 0.63, reb: -0.834, ast: -0.169, stl: -0.787, blk: -0.575, tpm: 1.185, fgImpact: 0.564, ftImpact: 0, to: -1.266 } },
          { name: "Baylor Scheierman", min: 13, pts: 0, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.201, reb: -0.834, ast: -0.585, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: -1.502, ftImpact: 0, to: 0.916 } },
          { name: "Hugo Gonzalez", min: 16, pts: 2, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.957, reb: 0.799, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: -1.095, ftImpact: 0, to: 0.188 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 105,
        players: [
          { name: "Aaron Gordon", min: 31, pts: 13, reb: 8, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 6, composite: -2.2, zScores: { pts: 0.386, reb: 1.451, ast: -0.169, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.157, ftImpact: -2.376, to: -0.539 } },
          { name: "Cameron Johnson", min: 26, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: -1.24, zScores: { pts: -0.224, reb: 0.472, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -1.44, ftImpact: 1.453, to: 0.188 } },
          { name: "Nikola Jokic", min: 39, pts: 24, reb: 8, ast: 9, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 9, fga: 17, ftm: 3, fta: 3, composite: 8.37, zScores: { pts: 1.728, reb: 1.451, ast: 2.742, stl: -0.787, blk: 0.839, tpm: 1.185, fgImpact: 0.658, ftImpact: 1.089, to: -0.539 } },
          { name: "Jamal Murray", min: 38, pts: 21, reb: 7, ast: 2, stl: 4, blk: 2, to: 3, tpm: 2, fgm: 7, fga: 15, ftm: 5, fta: 5, composite: 9.02, zScores: { pts: 1.362, reb: 1.125, ast: -0.169, stl: 3.544, blk: 2.253, tpm: 0.514, fgImpact: -0.156, ftImpact: 1.816, to: -1.266 } },
          { name: "Christian Braun", min: 35, pts: 15, reb: 5, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 16, ftm: 2, fta: 2, composite: 0.87, zScores: { pts: 0.63, reb: 0.472, ast: 0.247, stl: 1.378, blk: -0.575, tpm: -0.157, fgImpact: -1.314, ftImpact: 0.726, to: -0.539 } },
          { name: "Marvin Bagley III", min: 9, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.85, zScores: { pts: -0.712, reb: -0.181, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.063, ftImpact: -1.155, to: 0.916 } },
          { name: "Spencer Jones", min: 17, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -5.51, zScores: { pts: -0.957, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.407, ftImpact: 0, to: -1.266 } },
          { name: "Trevon Brazile", min: 11, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.201, reb: 0.799, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: -0.539 } },
          { name: "DeMar DeRozan", min: 25, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 7, fta: 8, composite: 0.89, zScores: { pts: 0.996, reb: -0.507, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.219, ftImpact: 1.387, to: 0.916 } },
          { name: "Tyus Jones", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -7.22, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -1.127, ftImpact: 0, to: -0.539 } }
        ]
      }
    },
      {
      id: "401910017",
      line: "Utah Jazz 109 @ Los Angeles Lakers 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 109,
        players: [
          { name: "Mo Bamba", min: 23, pts: 6, reb: 16, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.97, zScores: { pts: -0.468, reb: 4.063, ast: -1.001, stl: 0.296, blk: 2.253, tpm: -0.828, fgImpact: 0.47, ftImpact: 0, to: 0.188 } },
          { name: "Josh Green", min: 28, pts: 11, reb: 2, ast: 2, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 4, ftm: 1, fta: 1, composite: 5.1, zScores: { pts: 0.142, reb: -0.507, ast: -0.169, stl: 1.378, blk: 0.839, tpm: 0.514, fgImpact: 1.628, ftImpact: 0.363, to: 0.916 } },
          { name: "Keyonte George", min: 39, pts: 30, reb: 1, ast: 10, stl: 1, blk: 0, to: 4, tpm: 5, fgm: 9, fga: 17, ftm: 7, fta: 9, composite: 5.93, zScores: { pts: 2.46, reb: -0.834, ast: 3.158, stl: 0.296, blk: -0.575, tpm: 2.526, fgImpact: 0.658, ftImpact: 0.232, to: -1.994 } },
          { name: "Ace Bailey", min: 27, pts: 19, reb: 8, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 19, ftm: 3, fta: 3, composite: 1.94, zScores: { pts: 1.118, reb: 1.451, ast: 0.247, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: -1.658, ftImpact: 1.089, to: -0.539 } },
          { name: "Darryn Peterson", min: 19, pts: 11, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 4, fta: 6, composite: -2.89, zScores: { pts: 0.142, reb: -0.834, ast: 0.247, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.47, ftImpact: -0.858, to: -0.539 } },
          { name: "Kyle Filipowski", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.201, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Brice Sensabaugh", min: 14, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -0.224, reb: -0.181, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.125, ftImpact: 0, to: -2.721 } },
          { name: "Jaxson Hayes", min: 25, pts: 6, reb: 7, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 3.14, zScores: { pts: -0.468, reb: 1.125, ast: -0.169, stl: 1.378, blk: 2.253, tpm: -0.828, fgImpact: -1.064, ftImpact: 0.726, to: 0.188 } },
          { name: "Svi Mykhailiuk", min: 34, pts: 15, reb: 3, ast: 5, stl: 2, blk: 0, to: 4, tpm: 4, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 1.5, zScores: { pts: 0.63, reb: -0.181, ast: 1.079, stl: 1.378, blk: -0.575, tpm: 1.856, fgImpact: -0.626, ftImpact: -0.066, to: -1.994 } },
          { name: "Josh Okogie", min: 15, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.95, zScores: { pts: -0.834, reb: -1.16, ast: -1.001, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.031, ftImpact: -0.792, to: 0.916 } },
          { name: "Isaiah Collier", min: 10, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -1.201, reb: -0.834, ast: -0.169, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 97,
        players: [
          { name: "Ziaire Williams", min: 18, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -2.02, zScores: { pts: -0.346, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.438, ftImpact: 0.726, to: 0.188 } },
          { name: "Walker Kessler", min: 31, pts: 10, reb: 11, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 10, composite: -5.89, zScores: { pts: 0.02, reb: 2.431, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.281, ftImpact: -5.478, to: 0.188 } },
          { name: "Matisse Thybulle", min: 21, pts: 2, reb: 1, ast: 3, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: -0.957, reb: -0.834, ast: 0.247, stl: 3.544, blk: 0.839, tpm: -0.828, fgImpact: -0.72, ftImpact: 0, to: 0.188 } },
          { name: "Luka Doncic", min: 37, pts: 29, reb: 5, ast: 7, stl: 2, blk: 0, to: 9, tpm: 2, fgm: 10, fga: 28, ftm: 7, fta: 7, composite: 0.26, zScores: { pts: 2.338, reb: 0.472, ast: 1.911, stl: 1.378, blk: -0.575, tpm: 0.514, fgImpact: -2.691, ftImpact: 2.542, to: -5.631 } },
          { name: "Quentin Grimes", min: 35, pts: 20, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 20, ftm: 0, fta: 0, composite: 2.46, zScores: { pts: 1.24, reb: 1.125, ast: 0.663, stl: -0.787, blk: -0.575, tpm: 1.856, fgImpact: -1.251, ftImpact: 0, to: 0.188 } },
          { name: "Jarred Vanderbilt", min: 12, pts: 0, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -3.36, zScores: { pts: -1.201, reb: 0.472, ast: 0.247, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: -2.31, to: 0.916 } },
          { name: "Sandro Mamukelashvili", min: 21, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 10, ftm: 4, fta: 4, composite: -4.44, zScores: { pts: -0.468, reb: -0.181, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -2.973, ftImpact: 1.453, to: 0.916 } },
          { name: "Jake LaRavia", min: 30, pts: 4, reb: 6, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.6, zScores: { pts: -0.712, reb: 0.799, ast: -0.169, stl: 2.461, blk: -0.575, tpm: -0.828, fgImpact: 0.438, ftImpact: 0, to: 0.188 } },
          { name: "Adou Thiero", min: 6, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.201, reb: -0.834, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Carson Cooper", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.957, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.407, ftImpact: 0, to: 0.916 } },
          { name: "Collin Sexton", min: 20, pts: 12, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: -3.05, zScores: { pts: 0.264, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.125, ftImpact: 1.089, to: -1.266 } },
          { name: "Bronny James", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Jaden Hardy", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.201, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.916 } },
          { name: "Cameron Carr", min: 2, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.59, reb: -1.16, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: 0.814, ftImpact: 0, to: 0.916 } }
        ]
      }
    },
      {
      id: "401910018",
      line: "Phoenix Suns 128 @ Sacramento Kings 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 128,
        players: [
          { name: "Dillon Brooks", min: 31, pts: 29, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 12, fga: 18, ftm: 0, fta: 1, composite: 6.06, zScores: { pts: 2.338, reb: -0.181, ast: 1.079, stl: -0.787, blk: -0.575, tpm: 2.526, fgImpact: 2.63, ftImpact: -1.155, to: 0.188 } },
          { name: "Miles Bridges", min: 29, pts: 13, reb: 6, ast: 5, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 5.85, zScores: { pts: 0.386, reb: 0.799, ast: 1.079, stl: 0.296, blk: 0.839, tpm: -0.157, fgImpact: 1.69, ftImpact: 0, to: 0.916 } },
          { name: "Oso Ighodaro", min: 21, pts: 7, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.58, zScores: { pts: -0.346, reb: 0.146, ast: -0.169, stl: 1.378, blk: -0.575, tpm: -0.828, fgImpact: 0.845, ftImpact: -0.792, to: 0.916 } },
          { name: "Devin Booker", min: 33, pts: 29, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 18, ftm: 7, fta: 7, composite: 7.36, zScores: { pts: 2.338, reb: -0.507, ast: 1.495, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 1.065, ftImpact: 2.542, to: 0.188 } },
          { name: "Jalen Green", min: 30, pts: 18, reb: 7, ast: 7, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 5.23, zScores: { pts: 0.996, reb: 1.125, ast: 1.911, stl: 0.296, blk: -0.575, tpm: 1.856, fgImpact: -0.563, ftImpact: 0.726, to: -0.539 } },
          { name: "Ryan Dunn", min: 13, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -4.06, zScores: { pts: -0.468, reb: 0.472, ast: -0.169, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.313, ftImpact: -1.584, to: 0.188 } },
          { name: "Koa Peat", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.957, reb: -1.16, ast: -1.001, stl: -0.787, blk: 0.839, tpm: -0.828, fgImpact: 0.407, ftImpact: 0, to: 0.916 } },
          { name: "Rasheer Fleming", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -1.201, reb: -0.834, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Khaman Maluach", min: 21, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: -2.24, zScores: { pts: 0.02, reb: -0.507, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 1.252, ftImpact: 0.726, to: -0.539 } },
          { name: "Luke Kennard", min: 17, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.834, reb: -0.181, ast: -0.585, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.72, ftImpact: 0, to: 0.916 } },
          { name: "Jordan Goodwin", min: 17, pts: 2, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.957, reb: 0.472, ast: 0.247, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.031, ftImpact: 0, to: 0.916 } },
          { name: "Collin Gillespie", min: 17, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -1.9, zScores: { pts: -0.102, reb: -0.181, ast: -0.585, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.063, ftImpact: -0.066, to: -1.266 } },
          { name: "Jamaree Bouyea", min: 4, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.201, reb: -0.834, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: 0, to: 0.916 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 107,
        players: [
          { name: "Domantas Sabonis", min: 24, pts: 8, reb: 13, ast: 8, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.31, zScores: { pts: -0.224, reb: 3.084, ast: 2.326, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.501, ftImpact: 0, to: -1.266 } },
          { name: "De'Andre Hunter", min: 35, pts: 7, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -0.346, reb: -0.834, ast: 0.663, stl: 0.296, blk: -0.575, tpm: -0.157, fgImpact: -1.784, ftImpact: 0, to: -0.539 } },
          { name: "Keegan Murray", min: 31, pts: 12, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: 0.264, reb: 1.125, ast: 0.247, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0.939, ftImpact: 0, to: 0.188 } },
          { name: "Zach LaVine", min: 32, pts: 18, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 3.48, zScores: { pts: 0.996, reb: 0.472, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 1.753, ftImpact: 0, to: 0.188 } },
          { name: "Darius Acuff Jr.", min: 35, pts: 36, reb: 4, ast: 6, stl: 0, blk: 2, to: 2, tpm: 6, fgm: 11, fga: 22, ftm: 8, fta: 10, composite: 9.9, zScores: { pts: 3.193, reb: 0.146, ast: 1.495, stl: -0.787, blk: 2.253, tpm: 3.197, fgImpact: 0.345, ftImpact: 0.595, to: -0.539 } },
          { name: "Leaky Black", min: 17, pts: 3, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.834, reb: -1.16, ast: -0.169, stl: -0.787, blk: 0.839, tpm: -0.157, fgImpact: -1.095, ftImpact: 0, to: 0.916 } },
          { name: "Precious Achiuwa", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.74, zScores: { pts: -1.201, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.376, ftImpact: 0, to: 0.188 } },
          { name: "Alex Karaban", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.06, zScores: { pts: -1.201, reb: -0.834, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: -0.751, ftImpact: 0, to: 0.916 } },
          { name: "Mason Plumlee", min: 4, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.201, reb: -0.507, ast: -0.585, stl: 0.296, blk: -0.575, tpm: -0.828, fgImpact: 0, ftImpact: 0, to: 0.188 } },
          { name: "Dylan Cardwell", min: 12, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.78, zScores: { pts: -0.468, reb: 0.146, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.828, fgImpact: 0.814, ftImpact: 0.726, to: 0.188 } },
          { name: "Malik Monk", min: 20, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.224, reb: -0.834, ast: -0.169, stl: 0.296, blk: -0.575, tpm: 0.514, fgImpact: 0.094, ftImpact: 0, to: -1.266 } },
          { name: "Daeqwon Plowden", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -6.25, zScores: { pts: -0.834, reb: -1.16, ast: -1.001, stl: -0.787, blk: -0.575, tpm: -0.157, fgImpact: -0.344, ftImpact: -2.31, to: 0.916 } },
          { name: "Emanuel Sharp", min: 14, pts: 6, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -0.7, zScores: { pts: -0.468, reb: -0.507, ast: -0.585, stl: 1.378, blk: -0.575, tpm: -0.157, fgImpact: -1.064, ftImpact: 0.363, to: 0.916 } }
        ]
      }
    }
    ]
  },
    "2026-11-19": {
    games: [
      {
      id: "401910019",
      line: "Golden State Warriors 98 @ Memphis Grizzlies 126 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 98,
        players: [
          { name: "Gui Santos", min: 23, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 4, composite: -8.35, zScores: { pts: -0.265, reb: -0.165, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -1.095, ftImpact: -2.78, to: -0.911 } },
          { name: "Yaxel Lendeborg", min: 33, pts: 11, reb: 8, ast: 7, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 3, fga: 11, ftm: 4, fta: 4, composite: 3.96, zScores: { pts: 0.113, reb: 1.541, ast: 1.912, stl: 0.051, blk: 2.137, tpm: -0.158, fgImpact: -1.9, ftImpact: 1.175, to: -0.911 } },
          { name: "Charles Bassey", min: 25, pts: 16, reb: 13, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 4, fta: 5, composite: 6.3, zScores: { pts: 0.745, reb: 3.248, ast: -0.531, stl: 0.051, blk: 2.137, tpm: -0.829, fgImpact: 2.24, ftImpact: -0.509, to: -0.252 } },
          { name: "De'Anthony Melton", min: 25, pts: 9, reb: 1, ast: 5, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 1.89, zScores: { pts: -0.139, reb: -0.847, ast: 1.098, stl: 0.965, blk: 2.137, tpm: -0.158, fgImpact: -1.498, ftImpact: 0.588, to: -0.252 } },
          { name: "Brandin Podziemski", min: 32, pts: 15, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 5, fta: 6, composite: -2.03, zScores: { pts: 0.618, reb: -0.165, ast: -0.124, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.617, ftImpact: -0.215, to: -0.252 } },
          { name: "Georges Niang", min: 15, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -4.49, zScores: { pts: -0.644, reb: -0.506, ast: -0.938, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: -1.535, ftImpact: 0, to: -0.252 } },
          { name: "Graham Ike", min: 4, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: -4.92, zScores: { pts: -0.644, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0.44, ftImpact: -0.802, to: 0.407 } },
          { name: "Malevy Leons", min: 4, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -1.275, reb: -0.506, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.403, ftImpact: 0, to: 1.066 } },
          { name: "Al Horford", min: 17, pts: 3, reb: 2, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 1, composite: -2.62, zScores: { pts: -0.896, reb: -0.506, ast: -0.124, stl: 0.051, blk: 0.816, tpm: -0.829, fgImpact: -1.17, ftImpact: 0.294, to: -0.252 } },
          { name: "Gary Payton II", min: 24, pts: 2, reb: 1, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -1.023, reb: -0.847, ast: -0.531, stl: 1.878, blk: -0.505, tpm: -0.829, fgImpact: 0.038, ftImpact: 0, to: 0.407 } },
          { name: "LJ Cryer", min: 12, pts: 9, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -1.62, zScores: { pts: -0.139, reb: -1.189, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: 0.113, ftImpact: 0.588, to: 1.066 } },
          { name: "Will Richard", min: 27, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 4, fta: 4, composite: 0.59, zScores: { pts: 0.618, reb: 0.518, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: 0.994, ftImpact: 1.175, to: -0.252 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 126,
        players: [
          { name: "Taylor Hendricks", min: 20, pts: 11, reb: 1, ast: 1, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 1.23, zScores: { pts: 0.113, reb: -0.847, ast: -0.531, stl: 2.791, blk: -0.505, tpm: -0.829, fgImpact: -0.252, ftImpact: 0.881, to: 0.407 } },
          { name: "Cedric Coward", min: 25, pts: 19, reb: 4, ast: 4, stl: 1, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 6.05, zScores: { pts: 1.123, reb: 0.176, ast: 0.691, stl: 0.051, blk: 0.816, tpm: 2.523, fgImpact: 0.264, ftImpact: 0, to: 0.407 } },
          { name: "Cameron Boozer", min: 27, pts: 16, reb: 6, ast: 5, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 6, ftm: 4, fta: 4, composite: 4.74, zScores: { pts: 0.745, reb: 0.859, ast: 1.098, stl: -0.862, blk: 0.816, tpm: -0.829, fgImpact: 2.643, ftImpact: 1.175, to: -0.911 } },
          { name: "Jaylen Wells", min: 24, pts: 22, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 10, ftm: 2, fta: 2, composite: 5.96, zScores: { pts: 1.502, reb: 1.2, ast: -0.938, stl: -0.862, blk: -0.505, tpm: 1.853, fgImpact: 2.718, ftImpact: 0.588, to: 0.407 } },
          { name: "Cam Spencer", min: 27, pts: 9, reb: 2, ast: 11, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 2.59, zScores: { pts: -0.139, reb: -0.506, ast: 3.541, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: -0.692, ftImpact: 0.588, to: 0.407 } },
          { name: "Jerami Grant", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -0.896, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: 0.038, ftImpact: 0, to: 0.407 } },
          { name: "Kris Murray", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.275, reb: -0.847, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.403, ftImpact: 0, to: 1.066 } },
          { name: "Olivier-Maxence Prosper", min: 24, pts: 16, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 12, ftm: 3, fta: 3, composite: 0.98, zScores: { pts: 0.745, reb: 0.518, ast: -0.531, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: 0.227, ftImpact: 0.881, to: -0.252 } },
          { name: "Karim Lopez", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.896, reb: -1.189, ast: -0.938, stl: -0.862, blk: 0.816, tpm: -0.158, fgImpact: 0.038, ftImpact: 0, to: 1.066 } },
          { name: "Isaiah Stewart", min: 18, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.265, reb: 0.176, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.252, ftImpact: 0, to: 1.066 } },
          { name: "Quinten Post", min: 10, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -3.85, zScores: { pts: -0.644, reb: -0.847, ast: -0.938, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: 0.478, ftImpact: 0.294, to: -0.911 } },
          { name: "Jahmai Mashack", min: 26, pts: 0, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -1.275, reb: -0.165, ast: 0.691, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.805, ftImpact: 0, to: 1.066 } },
          { name: "Javon Small", min: 25, pts: 14, reb: 7, ast: 7, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 1.15, zScores: { pts: 0.492, reb: 1.2, ast: 1.912, stl: -0.862, blk: -0.505, tpm: 0.512, fgImpact: -0.617, ftImpact: 0.588, to: -1.569 } }
        ]
      }
    },
      {
      id: "401910020",
      line: "Portland Trail Blazers 124 @ Milwaukee Bucks 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 124,
        players: [
          { name: "Toumani Camara", min: 37, pts: 18, reb: 6, ast: 4, stl: 2, blk: 3, to: 2, tpm: 4, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 9.79, zScores: { pts: 0.997, reb: 0.859, ast: 0.691, stl: 0.965, blk: 3.458, tpm: 1.853, fgImpact: 0.629, ftImpact: 0.588, to: -0.252 } },
          { name: "Donovan Clingan", min: 26, pts: 7, reb: 13, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 1.39, zScores: { pts: -0.392, reb: 3.248, ast: -0.124, stl: 0.051, blk: 0.816, tpm: -0.829, fgImpact: -0.327, ftImpact: -0.802, to: -0.252 } },
          { name: "Damian Lillard", min: 35, pts: 33, reb: 6, ast: 0, stl: 0, blk: 0, to: 4, tpm: 5, fgm: 10, fga: 18, ftm: 8, fta: 9, composite: 4.25, zScores: { pts: 2.891, reb: 0.859, ast: -0.938, stl: -0.862, blk: -0.505, tpm: 2.523, fgImpact: 1.183, ftImpact: 0.667, to: -1.569 } },
          { name: "Jayson Kent", min: 17, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.023, reb: -0.847, ast: -0.124, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.365, ftImpact: 0, to: -0.252 } },
          { name: "Sidy Cissoko", min: 31, pts: 13, reb: 5, ast: 3, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 3.35, zScores: { pts: 0.366, reb: 0.518, ast: 0.284, stl: 1.878, blk: -0.505, tpm: -0.158, fgImpact: 0.994, ftImpact: -1.096, to: 1.066 } },
          { name: "John Tonje", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.275, reb: -0.165, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -1.208, ftImpact: 0, to: 1.066 } },
          { name: "Branden Carlson", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.25, zScores: { pts: -1.275, reb: -0.847, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.403, ftImpact: 0, to: 0.407 } },
          { name: "Yang Hansen", min: 12, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -8.18, zScores: { pts: -1.023, reb: -0.847, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0.038, ftImpact: -3.367, to: -0.252 } },
          { name: "Jrue Holiday", min: 31, pts: 22, reb: 2, ast: 7, stl: 4, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 14, ftm: 4, fta: 5, composite: 4.74, zScores: { pts: 1.502, reb: -0.506, ast: 1.912, stl: 2.791, blk: -0.505, tpm: 0.512, fgImpact: 1.108, ftImpact: -0.509, to: -1.569 } },
          { name: "Scoot Henderson", min: 35, pts: 27, reb: 7, ast: 3, stl: 1, blk: 1, to: 3, tpm: 5, fgm: 8, fga: 12, ftm: 6, fta: 7, composite: 8.09, zScores: { pts: 2.133, reb: 1.2, ast: 0.284, stl: 0.051, blk: 0.816, tpm: 2.523, fgImpact: 1.913, ftImpact: 0.079, to: -0.911 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 114,
        players: [
          { name: "Pete Nance", min: 28, pts: 7, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -0.392, reb: -0.165, ast: 0.284, stl: -0.862, blk: 0.816, tpm: -0.158, fgImpact: -0.692, ftImpact: 0, to: 1.066 } },
          { name: "Nate Ament", min: 35, pts: 18, reb: 9, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 3.96, zScores: { pts: 0.997, reb: 1.883, ast: -0.938, stl: -0.862, blk: -0.505, tpm: 0.512, fgImpact: 0.629, ftImpact: 1.175, to: 1.066 } },
          { name: "Kel'el Ware", min: 26, pts: 11, reb: 5, ast: 0, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -2.14, zScores: { pts: 0.113, reb: 0.518, ast: -0.938, stl: 0.965, blk: -0.505, tpm: 0.512, fgImpact: 0.151, ftImpact: -1.39, to: -1.569 } },
          { name: "Tyler Herro", min: 31, pts: 19, reb: 4, ast: 3, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 7, fga: 13, ftm: 1, fta: 3, composite: -0.99, zScores: { pts: 1.123, reb: 0.176, ast: 0.284, stl: 0.051, blk: -0.505, tpm: 1.853, fgImpact: 0.667, ftImpact: -3.074, to: -1.569 } },
          { name: "Brayden Burries", min: 28, pts: 14, reb: 3, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 13, ftm: 2, fta: 3, composite: -1.44, zScores: { pts: 0.492, reb: -0.165, ast: 0.284, stl: 0.965, blk: -0.505, tpm: 0.512, fgImpact: -1.019, ftImpact: -1.096, to: -0.911 } },
          { name: "Jaime Jaquez Jr.", min: 22, pts: 9, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -2.63, zScores: { pts: -0.139, reb: -0.847, ast: -0.124, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: -1.9, ftImpact: 0.588, to: 0.407 } },
          { name: "Jericho Sims", min: 10, pts: 0, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -1.275, reb: -1.189, ast: -0.531, stl: 0.965, blk: -0.505, tpm: -0.829, fgImpact: -0.403, ftImpact: 0, to: 1.066 } },
          { name: "Caris LeVert", min: 11, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -1.48, zScores: { pts: -0.896, reb: -0.165, ast: -0.531, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: 0.038, ftImpact: 0.294, to: 1.066 } },
          { name: "Gary Trent Jr.", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.275, reb: -0.847, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.805, ftImpact: 0, to: 1.066 } },
          { name: "Ryan Rollins", min: 21, pts: 15, reb: 3, ast: 6, stl: 4, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 4, fta: 6, composite: 0.77, zScores: { pts: 0.618, reb: -0.165, ast: 1.505, stl: 2.791, blk: -0.505, tpm: -0.158, fgImpact: -0.214, ftImpact: -2.192, to: -0.911 } },
          { name: "Kasparas Jakucionis", min: 22, pts: 18, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 5, composite: -0.67, zScores: { pts: 0.997, reb: -0.165, ast: -0.124, stl: 0.051, blk: -0.505, tpm: 1.183, fgImpact: 0.629, ftImpact: -2.486, to: -0.252 } }
        ]
      }
    },
      {
      id: "401910021",
      line: "New York Knicks 102 @ Minnesota Timberwolves 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 102,
        players: [
          { name: "OG Anunoby", min: 36, pts: 15, reb: 7, ast: 2, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 4.95, zScores: { pts: 0.618, reb: 1.2, ast: -0.124, stl: 0.051, blk: 2.137, tpm: -0.158, fgImpact: 0.227, ftImpact: 0.588, to: 0.407 } },
          { name: "Karl-Anthony Towns", min: 33, pts: 22, reb: 12, ast: 4, stl: 0, blk: 3, to: 4, tpm: 2, fgm: 9, fga: 20, ftm: 2, fta: 2, composite: 6.76, zScores: { pts: 1.502, reb: 2.906, ast: 0.691, stl: -0.862, blk: 3.458, tpm: 0.512, fgImpact: -0.466, ftImpact: 0.588, to: -1.569 } },
          { name: "Josh Hart", min: 28, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.16, zScores: { pts: 0.113, reb: 0.859, ast: -0.124, stl: -0.862, blk: -0.505, tpm: 1.183, fgImpact: -0.252, ftImpact: 0, to: -0.252 } },
          { name: "Mikal Bridges", min: 31, pts: 8, reb: 3, ast: 3, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 2.26, zScores: { pts: -0.265, reb: -0.165, ast: 0.284, stl: 0.965, blk: 0.816, tpm: 0.512, fgImpact: -0.289, ftImpact: 0, to: 0.407 } },
          { name: "Jalen Brunson", min: 35, pts: 21, reb: 2, ast: 7, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 20, ftm: 1, fta: 1, composite: 4.49, zScores: { pts: 1.376, reb: -0.506, ast: 1.912, stl: 0.965, blk: -0.505, tpm: 1.853, fgImpact: -1.309, ftImpact: 0.294, to: 0.407 } },
          { name: "Andre Drummond", min: 15, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.77, reb: 0.176, ast: -0.938, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: 0.478, ftImpact: 0, to: -0.252 } },
          { name: "Landry Shamet", min: 30, pts: 10, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.33, zScores: { pts: -0.013, reb: -0.847, ast: -0.124, stl: 0.051, blk: -0.505, tpm: 0.512, fgImpact: 0.919, ftImpact: 0.588, to: -0.252 } },
          { name: "Jose Alvarado", min: 13, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.023, reb: -0.506, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.365, ftImpact: 0, to: 1.066 } },
          { name: "Miles McBride", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -4.22, zScores: { pts: -0.896, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.365, ftImpact: 0.294, to: 1.066 } },
          { name: "Tyler Kolek", min: 12, pts: 6, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: -0.59, zScores: { pts: -0.518, reb: -0.165, ast: 1.098, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: -0.768, ftImpact: 0.881, to: 0.407 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 99,
        players: [
          { name: "Jaden McDaniels", min: 39, pts: 17, reb: 4, ast: 1, stl: 2, blk: 2, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 5.89, zScores: { pts: 0.871, reb: 0.176, ast: -0.531, stl: 0.965, blk: 2.137, tpm: 1.853, fgImpact: 1.032, ftImpact: 0.294, to: -0.911 } },
          { name: "Jonathan Kuminga", min: 35, pts: 23, reb: 3, ast: 3, stl: 0, blk: 3, to: 5, tpm: 2, fgm: 7, fga: 13, ftm: 7, fta: 7, composite: 5.35, zScores: { pts: 1.628, reb: -0.165, ast: 0.284, stl: -0.862, blk: 3.458, tpm: 0.512, fgImpact: 0.667, ftImpact: 2.057, to: -2.228 } },
          { name: "Rudy Gobert", min: 35, pts: 9, reb: 7, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.93, zScores: { pts: -0.139, reb: 1.2, ast: -0.938, stl: 0.965, blk: -0.505, tpm: -0.829, fgImpact: 0.957, ftImpact: -1.39, to: -0.252 } },
          { name: "Ayo Dosunmu", min: 32, pts: 6, reb: 4, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.518, reb: 0.176, ast: 0.691, stl: 0.051, blk: -0.505, tpm: 0.512, fgImpact: -1.938, ftImpact: 0, to: -0.911 } },
          { name: "LaMelo Ball", min: 35, pts: 15, reb: 8, ast: 8, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 21, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: 0.618, reb: 1.541, ast: 2.32, stl: -0.862, blk: -0.505, tpm: 1.183, fgImpact: -3.398, ftImpact: 0, to: 0.407 } },
          { name: "Trey Lyles", min: 16, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.265, reb: 0.518, ast: -0.531, stl: -0.862, blk: -0.505, tpm: 0.512, fgImpact: 0.516, ftImpact: 0, to: 0.407 } },
          { name: "Joan Beringer", min: 13, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: -3.24, zScores: { pts: -0.644, reb: -0.165, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0.44, ftImpact: -0.802, to: 1.066 } },
          { name: "Terrence Shannon Jr.", min: 21, pts: 10, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 0.57, zScores: { pts: -0.013, reb: 0.176, ast: 0.284, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.252, ftImpact: 0.588, to: 1.066 } },
          { name: "Bones Hyland", min: 15, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -3.05, zScores: { pts: -0.518, reb: -0.847, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: -0.327, ftImpact: 0.294, to: 0.407 } }
        ]
      }
    },
      {
      id: "401910022",
      line: "LA Clippers 112 @ San Antonio Spurs 124 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 112,
        players: [
          { name: "Derrick Jones Jr.", min: 27, pts: 8, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: -1.95, zScores: { pts: -0.265, reb: -0.506, ast: -0.531, stl: 0.965, blk: -0.505, tpm: -0.829, fgImpact: 0.478, ftImpact: -0.509, to: -0.252 } },
          { name: "Rui Hachimura", min: 32, pts: 17, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 3.37, zScores: { pts: 0.871, reb: 1.2, ast: -0.124, stl: 0.051, blk: -0.505, tpm: 0.512, fgImpact: 0.667, ftImpact: 0.294, to: 0.407 } },
          { name: "Brook Lopez", min: 27, pts: 23, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 10, ftm: 2, fta: 2, composite: 6.62, zScores: { pts: 1.628, reb: -0.165, ast: 0.691, stl: 0.051, blk: -0.505, tpm: 2.523, fgImpact: 2.718, ftImpact: 0.588, to: -0.911 } },
          { name: "Max Strus", min: 32, pts: 18, reb: 5, ast: 4, stl: 0, blk: 0, to: 4, tpm: 5, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 2.86, zScores: { pts: 0.997, reb: 0.518, ast: 0.691, stl: -0.862, blk: -0.505, tpm: 2.523, fgImpact: 0.189, ftImpact: 0.881, to: -1.569 } },
          { name: "Darius Garland", min: 35, pts: 23, reb: 0, ast: 5, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 8, fga: 17, ftm: 4, fta: 4, composite: 5.98, zScores: { pts: 1.628, reb: -1.189, ast: 1.098, stl: 0.965, blk: 0.816, tpm: 1.183, fgImpact: -0.101, ftImpact: 1.175, to: 0.407 } },
          { name: "Isaiah Jackson", min: 9, pts: 6, reb: 4, ast: 2, stl: 3, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.3, zScores: { pts: -0.518, reb: 0.176, ast: -0.124, stl: 1.878, blk: 2.137, tpm: -0.829, fgImpact: 0.516, ftImpact: 0, to: 1.066 } },
          { name: "Baba Miller", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.275, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0, ftImpact: 0, to: 1.066 } },
          { name: "Yanic Konan Niederhauser", min: 11, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.023, reb: -0.165, ast: -0.938, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.768, ftImpact: 0, to: -0.252 } },
          { name: "Kris Dunn", min: 20, pts: 6, reb: 2, ast: 2, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.58, zScores: { pts: -0.518, reb: -0.506, ast: -0.124, stl: -0.862, blk: 0.816, tpm: -0.158, fgImpact: 0.076, ftImpact: -1.39, to: -0.911 } },
          { name: "Jalen Pickett", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.275, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0, ftImpact: 0, to: 1.066 } },
          { name: "Kobe Sanders", min: 14, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.275, reb: -0.847, ast: -0.531, stl: -0.862, blk: 0.816, tpm: -0.829, fgImpact: -0.805, ftImpact: 0, to: 1.066 } },
          { name: "Cam Christie", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.275, reb: -1.189, ast: -0.938, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0, ftImpact: 0, to: 1.066 } },
          { name: "Gradey Dick", min: 13, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.023, reb: -0.506, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: -0.365, ftImpact: 0, to: 0.407 } },
          { name: "Keaton Wagler", min: 17, pts: 7, reb: 5, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.392, reb: 0.518, ast: -0.124, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: -1.498, ftImpact: 0, to: -1.569 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 124,
        players: [
          { name: "Julian Champagnie", min: 29, pts: 20, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 14, ftm: 0, fta: 2, composite: -0.47, zScores: { pts: 1.25, reb: 0.176, ast: -0.531, stl: -0.862, blk: -0.505, tpm: 1.853, fgImpact: 1.108, ftImpact: -3.367, to: 0.407 } },
          { name: "Victor Wembanyama", min: 33, pts: 32, reb: 11, ast: 3, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 13, fga: 26, ftm: 4, fta: 4, composite: 7.75, zScores: { pts: 2.765, reb: 2.565, ast: 0.284, stl: 0.051, blk: 0.816, tpm: 0.512, fgImpact: 0.491, ftImpact: 1.175, to: -0.911 } },
          { name: "De'Aaron Fox", min: 32, pts: 10, reb: 2, ast: 5, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 5, ftm: 6, fta: 6, composite: -0.84, zScores: { pts: -0.013, reb: -0.506, ast: 1.098, stl: 0.051, blk: -0.505, tpm: -0.829, fgImpact: -0.327, ftImpact: 1.763, to: -1.569 } },
          { name: "Devin Vassell", min: 32, pts: 15, reb: 4, ast: 4, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 5.24, zScores: { pts: 0.618, reb: 0.176, ast: 0.691, stl: 1.878, blk: 0.816, tpm: -0.158, fgImpact: 0.227, ftImpact: 0.588, to: 0.407 } },
          { name: "Stephon Castle", min: 33, pts: 21, reb: 6, ast: 12, stl: 4, blk: 0, to: 8, tpm: 2, fgm: 7, fga: 12, ftm: 5, fta: 5, composite: 7.32, zScores: { pts: 1.376, reb: 0.859, ast: 3.948, stl: 2.791, blk: -0.505, tpm: 0.512, fgImpact: 1.07, ftImpact: 1.469, to: -4.205 } },
          { name: "Harrison Barnes", min: 16, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.139, reb: -0.506, ast: -0.531, stl: -0.862, blk: -0.505, tpm: -0.158, fgImpact: 0.554, ftImpact: 0, to: -0.252 } },
          { name: "Keldon Johnson", min: 27, pts: 10, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.63, zScores: { pts: -0.013, reb: 0.518, ast: 0.284, stl: 0.965, blk: -0.505, tpm: -0.829, fgImpact: 0.554, ftImpact: 0.588, to: 1.066 } },
          { name: "Carter Bryant", min: 13, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.896, reb: -0.847, ast: -0.938, stl: 0.051, blk: -0.505, tpm: -0.158, fgImpact: 0.038, ftImpact: 0, to: 1.066 } },
          { name: "Luke Kornet", min: 15, pts: 4, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.78, zScores: { pts: -0.77, reb: -1.189, ast: 0.284, stl: -0.862, blk: -0.505, tpm: -0.829, fgImpact: 0.44, ftImpact: 0.588, to: 1.066 } },
          { name: "Jordan McLaughlin", min: 11, pts: 0, reb: 1, ast: 5, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -1.275, reb: -0.847, ast: 1.098, stl: 1.878, blk: -0.505, tpm: -0.829, fgImpact: -0.403, ftImpact: 0, to: 1.066 } }
        ]
      }
    }
    ]
  },
    "2026-11-20": {
    games: [
      {
      id: "401909305",
      line: "Charlotte Hornets 97 @ Atlanta Hawks 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHA", name: "Charlotte Hornets", score: 97,
        players: [
          { name: "Moussa Diabate", min: 30, pts: 21, reb: 15, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 9, fga: 12, ftm: 3, fta: 5, composite: 2.18, zScores: { pts: 1.128, reb: 3.29, ast: -0.236, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: 2.1, ftImpact: -0.952, to: -1.961 } },
          { name: "Brandon Miller", min: 33, pts: 19, reb: 8, ast: 3, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 18, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.901, reb: 1.157, ast: 0.149, stl: 0.258, blk: -0.594, tpm: 2.601, fgImpact: -0.992, ftImpact: 0, to: -1.232 } },
          { name: "Naz Reid", min: 39, pts: 12, reb: 10, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 19, ftm: 2, fta: 4, composite: -4.53, zScores: { pts: 0.106, reb: 1.766, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -3.207, ftImpact: -1.306, to: -1.232 } },
          { name: "Coby White", min: 26, pts: 11, reb: 4, ast: 9, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 17, ftm: 1, fta: 1, composite: -0.19, zScores: { pts: -0.008, reb: -0.062, ast: 2.455, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: -1.964, ftImpact: 0.354, to: -1.232 } },
          { name: "Sion James", min: 32, pts: 9, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: -4.34, zScores: { pts: -0.235, reb: -0.976, ast: -0.236, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: 0.126, ftImpact: -2.014, to: -0.503 } },
          { name: "Royce O'Neale", min: 21, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.235, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 0.094, ftImpact: 0, to: 0.954 } },
          { name: "Tidjane Salaun", min: 13, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -0.802, reb: -0.672, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.543, ftImpact: 0, to: 0.954 } },
          { name: "Ryan Kalkbrenner", min: 17, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.62, zScores: { pts: -0.575, reb: 0.547, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.669, ftImpact: 0.708, to: 0.226 } },
          { name: "Christian Anderson", min: 21, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.54, zScores: { pts: -0.802, reb: -0.976, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.272, ftImpact: 0.708, to: 0.226 } },
          { name: "Liam McNeeley", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.029, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.272, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 111,
        players: [
          { name: "Onyeka Okongwu", min: 34, pts: 16, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 1.98, zScores: { pts: 0.56, reb: 0.852, ast: -0.62, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: 0.794, ftImpact: 0.708, to: -0.503 } },
          { name: "Jalen Johnson", min: 36, pts: 26, reb: 6, ast: 6, stl: 4, blk: 1, to: 4, tpm: 3, fgm: 10, fga: 15, ftm: 3, fta: 4, composite: 8.79, zScores: { pts: 1.696, reb: 0.547, ast: 1.302, stl: 3.244, blk: 0.859, tpm: 1.218, fgImpact: 1.829, ftImpact: 0.055, to: -1.961 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 17, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 20, ftm: 1, fta: 1, composite: -1.06, zScores: { pts: 0.674, reb: -0.062, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -1.598, ftImpact: 0.354, to: 0.226 } },
          { name: "Aaron Wiggins", min: 34, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 3.08, zScores: { pts: 0.901, reb: -0.672, ast: 0.149, stl: 0.258, blk: -0.594, tpm: 1.91, fgImpact: 0.826, ftImpact: -0.653, to: 0.954 } },
          { name: "Dyson Daniels", min: 35, pts: 11, reb: 8, ast: 10, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 6.13, zScores: { pts: -0.008, reb: 1.157, ast: 2.839, stl: 3.244, blk: -0.594, tpm: -0.164, fgImpact: 0.157, ftImpact: 0, to: -0.503 } },
          { name: "Dorian Finney-Smith", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.256, reb: -1.281, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } },
          { name: "Corey Kispert", min: 16, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.462, reb: -0.367, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.094, ftImpact: 0, to: 0.954 } },
          { name: "Zuby Ejiofor", min: 14, pts: 5, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.36, zScores: { pts: -0.689, reb: -0.672, ast: -0.236, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: 0.669, ftImpact: -0.653, to: 0.954 } },
          { name: "Luguentz Dort", min: 23, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -1.029, reb: -0.976, ast: -1.005, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: -0.877, ftImpact: 0, to: 0.954 } },
          { name: "RayJ Dennis", min: 13, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 0.44, zScores: { pts: -0.348, reb: -0.062, ast: -0.236, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: 0.366, ftImpact: 1.416, to: -0.503 } }
        ]
      }
    },
      {
      id: "401909306",
      line: "Orlando Magic 113 @ Brooklyn Nets 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 113,
        players: [
          { name: "Franz Wagner", min: 36, pts: 35, reb: 5, ast: 7, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 13, fga: 25, ftm: 7, fta: 9, composite: 5.97, zScores: { pts: 2.717, reb: 0.242, ast: 1.686, stl: -0.737, blk: 0.859, tpm: 0.527, fgImpact: 0.711, ftImpact: 0.464, to: -0.503 } },
          { name: "Wendell Carter Jr.", min: 35, pts: 8, reb: 8, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 3, zScores: { pts: -0.348, reb: 1.157, ast: -0.236, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: 0.063, ftImpact: 1.416, to: 0.226 } },
          { name: "Desmond Bane", min: 31, pts: 21, reb: 2, ast: 3, stl: 5, blk: 1, to: 1, tpm: 7, fgm: 7, fga: 17, ftm: 0, fta: 0, composite: 9.22, zScores: { pts: 1.128, reb: -0.672, ast: 0.149, stl: 4.239, blk: 0.859, tpm: 3.983, fgImpact: -0.689, ftImpact: 0, to: 0.226 } },
          { name: "Jalen Suggs", min: 30, pts: 8, reb: 6, ast: 2, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.348, reb: 0.547, ast: -0.236, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: -1.118, ftImpact: 0, to: -1.961 } },
          { name: "Anthony Black", min: 37, pts: 13, reb: 7, ast: 6, stl: 3, blk: 2, to: 5, tpm: 2, fgm: 4, fga: 11, ftm: 3, fta: 8, composite: 0.02, zScores: { pts: 0.22, reb: 0.852, ast: 1.302, stl: 2.249, blk: 2.312, tpm: 0.527, fgImpact: -0.783, ftImpact: -3.972, to: -2.69 } },
          { name: "Tristan da Silva", min: 24, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.575, reb: -0.976, ast: -0.236, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -0.543, ftImpact: 0, to: 0.954 } },
          { name: "Nikola Vucevic", min: 23, pts: 15, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 5, ftm: 2, fta: 2, composite: 2.75, zScores: { pts: 0.447, reb: 1.157, ast: -0.62, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 1.672, ftImpact: 0.708, to: -0.503 } },
          { name: "Goga Bitadze", min: 15, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.802, reb: -0.062, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.669, ftImpact: 0, to: 0.226 } },
          { name: "Jevon Carter", min: 10, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.916, reb: -1.281, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: 0.334, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 111,
        players: [
          { name: "Julius Randle", min: 39, pts: 27, reb: 9, ast: 6, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 9, fga: 20, ftm: 8, fta: 11, composite: 4.32, zScores: { pts: 1.809, reb: 1.461, ast: 1.302, stl: 2.249, blk: -0.594, tpm: -0.164, fgImpact: -0.323, ftImpact: -0.189, to: -1.232 } },
          { name: "Michael Porter Jr.", min: 34, pts: 16, reb: 4, ast: 5, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 14, ftm: 1, fta: 2, composite: 0.99, zScores: { pts: 0.56, reb: -0.062, ast: 0.917, stl: 1.253, blk: -0.594, tpm: 1.218, fgImpact: -0.417, ftImpact: -0.653, to: -1.232 } },
          { name: "Danny Wolf", min: 26, pts: 20, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 3.57, zScores: { pts: 1.014, reb: 0.242, ast: -0.236, stl: 0.258, blk: -0.594, tpm: 1.91, fgImpact: 0.794, ftImpact: 1.416, to: -1.232 } },
          { name: "Day'Ron Sharpe", min: 26, pts: 17, reb: 11, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 3, fta: 3, composite: 5.79, zScores: { pts: 0.674, reb: 2.071, ast: -0.236, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: 1.734, ftImpact: 1.062, to: 0.226 } },
          { name: "Nolan Traore", min: 18, pts: 4, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -0.802, reb: -1.281, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.543, ftImpact: 0, to: 0.954 } },
          { name: "Noah Clowney", min: 22, pts: 0, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -1.256, reb: -0.672, ast: -0.236, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: -1.212, ftImpact: 0, to: 0.954 } },
          { name: "Moritz Wagner", min: 22, pts: 3, reb: 5, ast: 2, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.916, reb: 0.242, ast: -0.236, stl: 1.253, blk: -0.594, tpm: -0.164, fgImpact: -0.272, ftImpact: 0, to: -1.961 } },
          { name: "Keon Ellis", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.256, reb: -0.976, ast: -0.62, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: 0, ftImpact: 0, to: 0.954 } },
          { name: "Mikel Brown Jr.", min: 24, pts: 18, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 14, ftm: 3, fta: 3, composite: -0.44, zScores: { pts: 0.787, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: -0.417, ftImpact: 1.062, to: 0.226 } },
          { name: "Egor Demin", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: -3.63, zScores: { pts: -0.575, reb: -0.367, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -1.18, ftImpact: 1.416, to: -0.503 } }
        ]
      }
    },
      {
      id: "401909307",
      line: "Indiana Pacers 119 @ Cleveland Cavaliers 128 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 119,
        players: [
          { name: "Pascal Siakam", min: 30, pts: 21, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 17, ftm: 3, fta: 6, composite: -1.57, zScores: { pts: 1.128, reb: 0.852, ast: -0.236, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -0.052, ftImpact: -1.959, to: -0.503 } },
          { name: "Ivica Zubac", min: 27, pts: 21, reb: 10, ast: 2, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 8, fga: 11, ftm: 5, fta: 6, composite: 6.86, zScores: { pts: 1.128, reb: 1.766, ast: -0.236, stl: -0.737, blk: 3.765, tpm: -0.855, fgImpact: 1.766, ftImpact: 0.763, to: -0.503 } },
          { name: "Kelly Oubre Jr.", min: 23, pts: 17, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.74, zScores: { pts: 0.674, reb: 0.547, ast: -1.005, stl: -0.737, blk: 2.312, tpm: 1.218, fgImpact: 0.794, ftImpact: 0.708, to: 0.226 } },
          { name: "Andrew Nembhard", min: 26, pts: 12, reb: 3, ast: 8, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: 1.13, zScores: { pts: 0.106, reb: -0.367, ast: 2.071, stl: 0.258, blk: -0.594, tpm: 1.218, fgImpact: -1.118, ftImpact: 0.055, to: -0.503 } },
          { name: "Aaron Nesmith", min: 29, pts: 2, reb: 10, ast: 7, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 1, composite: 1.91, zScores: { pts: -1.029, reb: 1.766, ast: 1.686, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: -1.18, ftImpact: -1.007, to: 0.954 } },
          { name: "Larry Nance Jr.", min: 11, pts: 7, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.462, reb: -0.672, ast: -1.005, stl: -0.737, blk: 2.312, tpm: -0.164, fgImpact: 0.094, ftImpact: 0, to: 0.954 } },
          { name: "Obi Toppin", min: 26, pts: 17, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: -0.69, zScores: { pts: 0.674, reb: -0.367, ast: -0.236, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 0.491, ftImpact: 0.055, to: -0.503 } },
          { name: "Jalen Slawson", min: 14, pts: 4, reb: 2, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.14, zScores: { pts: -0.802, reb: -0.672, ast: -0.236, stl: 1.253, blk: 0.859, tpm: -0.855, fgImpact: 0.366, ftImpact: 0, to: 0.226 } },
          { name: "Jarace Walker", min: 11, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 4, composite: -1.72, zScores: { pts: -0.348, reb: -0.976, ast: 0.149, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.669, ftImpact: 0.055, to: 0.226 } },
          { name: "Jay Huff", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -1.256, reb: -1.281, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0, ftImpact: 0, to: 0.954 } },
          { name: "T.J. McConnell", min: 11, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.029, reb: -0.976, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.574, ftImpact: 0, to: 0.954 } },
          { name: "Quenton Jackson", min: 18, pts: 3, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.916, reb: -0.672, ast: -0.236, stl: 1.253, blk: -0.594, tpm: -0.164, fgImpact: -0.877, ftImpact: 0, to: -0.503 } },
          { name: "Braden Smith", min: 11, pts: 5, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: -0.689, reb: -0.367, ast: 0.917, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: 0.063, ftImpact: 0, to: 0.226 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 128,
        players: [
          { name: "Jarrett Allen", min: 31, pts: 6, reb: 8, ast: 4, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: -0.575, reb: 1.157, ast: 0.533, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: -0.209, ftImpact: 0, to: 0.226 } },
          { name: "James Harden", min: 40, pts: 51, reb: 6, ast: 6, stl: 1, blk: 0, to: 2, tpm: 7, fgm: 15, fga: 26, ftm: 14, fta: 14, composite: 16.16, zScores: { pts: 4.534, reb: 0.547, ast: 1.302, stl: 0.258, blk: -0.594, tpm: 3.983, fgImpact: 1.683, ftImpact: 4.955, to: -0.503 } },
          { name: "Donovan Mitchell", min: 29, pts: 20, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 17, ftm: 2, fta: 4, composite: -1.87, zScores: { pts: 1.014, reb: -0.367, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -0.052, ftImpact: -1.306, to: -0.503 } },
          { name: "Peyton Watson", min: 29, pts: 15, reb: 4, ast: 3, stl: 2, blk: 1, to: 4, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 3, zScores: { pts: 0.447, reb: -0.062, ast: 0.149, stl: 1.253, blk: 0.859, tpm: 1.218, fgImpact: 1.097, ftImpact: 0, to: -1.961 } },
          { name: "Tyrese Proctor", min: 24, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -0.689, reb: -0.976, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.543, ftImpact: 0, to: 0.954 } },
          { name: "Mario Hezonja", min: 20, pts: 10, reb: 10, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.34, zScores: { pts: -0.121, reb: 1.766, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 0.126, ftImpact: 0, to: 0.226 } },
          { name: "Thomas Bryant", min: 16, pts: 9, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.5, zScores: { pts: -0.235, reb: 0.547, ast: -1.005, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: 0.7, ftImpact: -0.653, to: 0.954 } },
          { name: "Norchad Omier", min: 6, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.029, reb: -0.976, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -0.272, ftImpact: 0, to: 0.954 } },
          { name: "Sam Merrill", min: 25, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.575, reb: -0.976, ast: -0.62, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: -0.846, ftImpact: 0, to: 0.954 } },
          { name: "Meleek Thomas", min: 20, pts: 4, reb: 1, ast: 4, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.802, reb: -0.976, ast: 0.533, stl: 3.244, blk: -0.594, tpm: -0.855, fgImpact: -1.149, ftImpact: 0, to: -0.503 } }
        ]
      }
    },
      {
      id: "401909308",
      line: "Toronto Raptors 105 @ Detroit Pistons 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 105,
        players: [
          { name: "Scottie Barnes", min: 37, pts: 29, reb: 5, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 14, fga: 21, ftm: 1, fta: 2, composite: 2.68, zScores: { pts: 2.036, reb: 0.242, ast: 0.917, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: 2.56, ftImpact: -0.653, to: -1.232 } },
          { name: "Allen Graves", min: 33, pts: 20, reb: 10, ast: 1, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 6, fta: 6, composite: 9.97, zScores: { pts: 1.014, reb: 1.766, ast: -0.62, stl: 2.249, blk: 0.859, tpm: 0.527, fgImpact: 1.097, ftImpact: 2.124, to: 0.954 } },
          { name: "Jakob Poeltl", min: 32, pts: 10, reb: 9, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.23, zScores: { pts: -0.121, reb: 1.461, ast: 0.149, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: 1.066, ftImpact: 0, to: 0.954 } },
          { name: "Immanuel Quickley", min: 33, pts: 18, reb: 3, ast: 10, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 10, ftm: 3, fta: 4, composite: 2.76, zScores: { pts: 0.787, reb: -0.367, ast: 2.839, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 0.794, ftImpact: 0.055, to: -1.232 } },
          { name: "Ja'Kobe Walter", min: 33, pts: 8, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 11, ftm: 2, fta: 2, composite: -1.5, zScores: { pts: -0.348, reb: -0.367, ast: 0.149, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: -2.058, ftImpact: 0.708, to: 0.226 } },
          { name: "Trayce Jackson-Davis", min: 16, pts: 8, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.91, zScores: { pts: -0.348, reb: -0.672, ast: -0.62, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: 1.337, ftImpact: 0, to: 0.954 } },
          { name: "Jamison Battle", min: 20, pts: 10, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: -0.121, reb: 0.242, ast: -1.005, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 0.731, ftImpact: 0, to: 0.226 } },
          { name: "Malachi Smith", min: 5, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.56, zScores: { pts: -1.029, reb: -1.281, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.334, ftImpact: 0, to: 0.226 } },
          { name: "Jamal Shead", min: 15, pts: 0, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.6, zScores: { pts: -1.256, reb: -0.976, ast: 0.533, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -1.212, ftImpact: 0, to: -0.503 } },
          { name: "Alijah Martin", min: 16, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.72, zScores: { pts: -1.256, reb: -0.672, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -1.212, ftImpact: 0, to: 0.226 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 102,
        players: [
          { name: "John Collins", min: 20, pts: 3, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -3.17, zScores: { pts: -0.916, reb: 0.547, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.574, ftImpact: 0.354, to: 0.226 } },
          { name: "Kevin Huerter", min: 36, pts: 20, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 15, ftm: 2, fta: 3, composite: 1.48, zScores: { pts: 1.014, reb: -0.367, ast: 0.149, stl: 0.258, blk: -0.594, tpm: 1.91, fgImpact: -0.083, ftImpact: -0.299, to: -0.503 } },
          { name: "Cade Cunningham", min: 36, pts: 23, reb: 5, ast: 9, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 10, fga: 22, ftm: 1, fta: 4, composite: 0.05, zScores: { pts: 1.355, reb: 0.242, ast: 2.455, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: -0.292, ftImpact: -2.666, to: -1.232 } },
          { name: "Ausar Thompson", min: 33, pts: 13, reb: 6, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 1.39, zScores: { pts: 0.22, reb: 0.547, ast: 0.149, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: 1.097, ftImpact: -0.653, to: 0.226 } },
          { name: "Daniss Jenkins", min: 39, pts: 14, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 0.72, zScores: { pts: 0.333, reb: -0.062, ast: -0.62, stl: 1.253, blk: -0.594, tpm: 0.527, fgImpact: -1.055, ftImpact: 0.708, to: 0.226 } },
          { name: "Paul Reed", min: 28, pts: 8, reb: 7, ast: 3, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 4.23, zScores: { pts: -0.348, reb: 0.852, ast: 0.149, stl: 2.249, blk: 0.859, tpm: -0.855, fgImpact: 0.397, ftImpact: 0.708, to: 0.226 } },
          { name: "Javonte Green", min: 23, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 0.73, zScores: { pts: 0.106, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 0.7, ftImpact: 1.062, to: 0.954 } },
          { name: "Isaiah Joe", min: 18, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 4, fta: 4, composite: -3.64, zScores: { pts: -0.235, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.846, ftImpact: 1.416, to: -0.503 } },
          { name: "Chaz Lanier", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.08, zScores: { pts: -1.256, reb: -1.281, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } }
        ]
      }
    },
      {
      id: "401909309",
      line: "Washington Wizards 98 @ Chicago Bulls 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 98,
        players: [
          { name: "Anthony Davis", min: 34, pts: 36, reb: 11, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 16, fga: 26, ftm: 4, fta: 9, composite: 0.33, zScores: { pts: 2.831, reb: 2.071, ast: 0.149, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 2.32, ftImpact: -3.618, to: -1.232 } },
          { name: "AJ Dybantsa", min: 37, pts: 20, reb: 10, ast: 6, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 5.77, zScores: { pts: 1.014, reb: 1.766, ast: 1.302, stl: 1.253, blk: 0.859, tpm: 0.527, fgImpact: 0.283, ftImpact: 0, to: -1.232 } },
          { name: "Kyshawn George", min: 35, pts: 11, reb: 7, ast: 5, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 5, fga: 17, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: -0.008, reb: 0.852, ast: 0.917, stl: 0.258, blk: 2.312, tpm: -0.164, fgImpact: -1.964, ftImpact: 0, to: -1.232 } },
          { name: "Alex Sarr", min: 20, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.916, reb: -0.367, ast: -1.005, stl: 0.258, blk: 0.859, tpm: -0.164, fgImpact: -0.272, ftImpact: 0, to: -0.503 } },
          { name: "Trae Young", min: 35, pts: 16, reb: 2, ast: 5, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 13, ftm: 4, fta: 4, composite: 4.62, zScores: { pts: 0.56, reb: -0.672, ast: 0.917, stl: 2.249, blk: -0.594, tpm: 1.91, fgImpact: -1.389, ftImpact: 1.416, to: 0.226 } },
          { name: "Khris Middleton", min: 28, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -3.34, zScores: { pts: -0.689, reb: -0.672, ast: 0.149, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.24, ftImpact: -0.653, to: 0.954 } },
          { name: "Deandre Ayton", min: 11, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.256, reb: -0.062, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } },
          { name: "Bub Carrington", min: 6, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.916, reb: -1.281, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.031, ftImpact: 0, to: 0.954 } },
          { name: "Bilal Coulibaly", min: 24, pts: 2, reb: 5, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.6, zScores: { pts: -1.029, reb: 0.242, ast: -1.005, stl: 1.253, blk: 2.312, tpm: -0.855, fgImpact: -0.272, ftImpact: 0, to: 0.954 } },
          { name: "Will Riley", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.1, zScores: { pts: -1.256, reb: -0.976, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0, ftImpact: -2.014, to: 0.954 } },
          { name: "Tre Johnson", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.029, reb: -0.976, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.031, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 94,
        players: [
          { name: "Isaac Okoro", min: 29, pts: 9, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 1.2, zScores: { pts: -0.235, reb: 0.852, ast: -0.62, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: 0.063, ftImpact: 1.416, to: 0.226 } },
          { name: "Matas Buzelis", min: 25, pts: 9, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.235, reb: 0.242, ast: -0.62, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: -0.48, ftImpact: 0, to: -1.232 } },
          { name: "Nic Claxton", min: 29, pts: 11, reb: 7, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 0.9, zScores: { pts: -0.008, reb: 0.852, ast: -0.62, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: 0.126, ftImpact: 1.062, to: -1.232 } },
          { name: "Norman Powell", min: 33, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 18, ftm: 1, fta: 2, composite: -1.96, zScores: { pts: 0.56, reb: -0.367, ast: -0.236, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: -0.992, ftImpact: -0.653, to: 0.226 } },
          { name: "Josh Giddey", min: 23, pts: 2, reb: 6, ast: 7, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.029, reb: 0.547, ast: 1.686, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -1.18, ftImpact: 0, to: -0.503 } },
          { name: "Zach Collins", min: 15, pts: 6, reb: 2, ast: 4, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.75, zScores: { pts: -0.575, reb: -0.672, ast: 0.533, stl: 0.258, blk: 2.312, tpm: -0.855, fgImpact: -0.209, ftImpact: 0, to: 0.954 } },
          { name: "Patrick Williams", min: 23, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -1.52, zScores: { pts: -0.575, reb: -0.367, ast: -0.62, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: -1.149, ftImpact: 0.708, to: 0.226 } },
          { name: "Noa Essengue", min: 15, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 2, composite: -2.01, zScores: { pts: -0.348, reb: -0.062, ast: -1.005, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: 1.003, ftImpact: -2.014, to: 0.226 } },
          { name: "Buddy Hield", min: 23, pts: 15, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: -0.03, zScores: { pts: 0.447, reb: -0.062, ast: -1.005, stl: -0.737, blk: -0.594, tpm: 1.91, fgImpact: 0.157, ftImpact: 0.354, to: -0.503 } },
          { name: "Tre Jones", min: 25, pts: 12, reb: 1, ast: 7, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 0.23, zScores: { pts: 0.106, reb: -0.976, ast: 1.686, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -1.055, ftImpact: 0.708, to: 0.954 } }
        ]
      }
    },
      {
      id: "401909310",
      line: "New Orleans Pelicans 120 @ Oklahoma City Thunder 126 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 120,
        players: [
          { name: "Herbert Jones", min: 33, pts: 14, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: 0.333, reb: -0.672, ast: 0.149, stl: 0.258, blk: -0.594, tpm: 1.91, fgImpact: -0.177, ftImpact: 0.708, to: -0.503 } },
          { name: "Zion Williamson", min: 37, pts: 22, reb: 6, ast: 7, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 9, fga: 19, ftm: 4, fta: 6, composite: 2.89, zScores: { pts: 1.241, reb: 0.547, ast: 1.686, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: -0.02, ftImpact: -0.598, to: 0.226 } },
          { name: "Saddiq Bey", min: 37, pts: 21, reb: 6, ast: 3, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 8, fga: 17, ftm: 1, fta: 1, composite: 5.11, zScores: { pts: 1.128, reb: 0.547, ast: 0.149, stl: -0.737, blk: 0.859, tpm: 1.91, fgImpact: -0.052, ftImpact: 0.354, to: 0.954 } },
          { name: "Yves Missi", min: 23, pts: 4, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.6, zScores: { pts: -0.802, reb: 1.157, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.031, ftImpact: 0.708, to: -0.503 } },
          { name: "Jeremiah Fears", min: 38, pts: 22, reb: 6, ast: 5, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 9, fga: 20, ftm: 1, fta: 2, composite: -0.34, zScores: { pts: 1.241, reb: 0.547, ast: 0.917, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: -0.323, ftImpact: -0.653, to: -1.961 } },
          { name: "Trey Murphy III", min: 29, pts: 17, reb: 4, ast: 1, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 4, fta: 5, composite: 4.84, zScores: { pts: 0.674, reb: -0.062, ast: -0.62, stl: 1.253, blk: 0.859, tpm: 1.218, fgImpact: 0.157, ftImpact: 0.409, to: 0.954 } },
          { name: "Karlo Matkovic", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.96, zScores: { pts: -1.256, reb: -0.672, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.606, ftImpact: 0, to: -1.232 } },
          { name: "Derik Queen", min: 18, pts: 11, reb: 7, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 5, fta: 6, composite: 0.74, zScores: { pts: -0.008, reb: 0.852, ast: 0.149, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: -0.512, ftImpact: 0.763, to: 0.226 } },
          { name: "Jordan Poole", min: 13, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.575, reb: -1.281, ast: -0.62, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 0.366, ftImpact: 0, to: 0.226 } },
          { name: "Jaron Pierre Jr.", min: 4, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -0.916, reb: -0.672, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.272, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 126,
        players: [
          { name: "Isaiah Hartenstein", min: 28, pts: 5, reb: 8, ast: 4, stl: 1, blk: 2, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 1.47, zScores: { pts: -0.689, reb: 1.157, ast: 0.533, stl: 0.258, blk: 2.312, tpm: -0.855, fgImpact: 0.366, ftImpact: 0.354, to: -1.961 } },
          { name: "Aday Mara", min: 29, pts: 22, reb: 16, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 11, fga: 15, ftm: 0, fta: 0, composite: 8.01, zScores: { pts: 1.241, reb: 3.594, ast: -0.236, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: 2.466, ftImpact: 0, to: 0.226 } },
          { name: "Shai Gilgeous-Alexander", min: 37, pts: 40, reb: 3, ast: 8, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 14, fga: 24, ftm: 8, fta: 11, composite: 7.25, zScores: { pts: 3.285, reb: -0.367, ast: 2.071, stl: -0.737, blk: 0.859, tpm: 1.91, fgImpact: 1.651, ftImpact: -0.189, to: -1.232 } },
          { name: "Jared McCain", min: 30, pts: 18, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: 0.81, zScores: { pts: 0.787, reb: -0.367, ast: -1.005, stl: 0.258, blk: 0.859, tpm: 1.218, fgImpact: 0.22, ftImpact: -0.653, to: -0.503 } },
          { name: "Ajay Mitchell", min: 31, pts: 8, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 12, ftm: 1, fta: 2, composite: -3.4, zScores: { pts: -0.348, reb: -0.672, ast: 0.533, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -1.723, ftImpact: -0.653, to: 0.954 } },
          { name: "Jaylin Williams", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.916, reb: -0.976, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.574, ftImpact: 0, to: 0.954 } },
          { name: "Kenrich Williams", min: 28, pts: 6, reb: 2, ast: 4, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: 1.99, zScores: { pts: -0.575, reb: -0.672, ast: 0.533, stl: 2.249, blk: 0.859, tpm: -0.164, fgImpact: -0.543, ftImpact: -0.653, to: 0.954 } },
          { name: "Micah Peavy", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.029, reb: -0.672, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.031, ftImpact: 0, to: 0.954 } },
          { name: "Nique Clifford", min: 15, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.68, zScores: { pts: -0.802, reb: 0.242, ast: -0.62, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: 0.031, ftImpact: 0.708, to: 0.954 } },
          { name: "Bennett Stirtz", min: 25, pts: 18, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 3.84, zScores: { pts: 0.787, reb: -0.672, ast: -0.236, stl: 0.258, blk: -0.594, tpm: 1.91, fgImpact: 1.431, ftImpact: 0, to: 0.954 } }
        ]
      }
    },
      {
      id: "401909311",
      line: "Phoenix Suns 111 @ Utah Jazz 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 111,
        players: [
          { name: "Dillon Brooks", min: 25, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 14, ftm: 2, fta: 3, composite: -0.09, zScores: { pts: 0.787, reb: -0.367, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 0.22, ftImpact: -0.299, to: 0.226 } },
          { name: "Miles Bridges", min: 25, pts: 18, reb: 9, ast: 4, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 5.57, zScores: { pts: 0.787, reb: 1.461, ast: 0.533, stl: 0.258, blk: 0.859, tpm: -0.164, fgImpact: 0.826, ftImpact: 0.055, to: 0.954 } },
          { name: "Oso Ighodaro", min: 27, pts: 3, reb: 7, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 6, composite: -1.42, zScores: { pts: -0.916, reb: 0.852, ast: 0.149, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: -1.959, to: 0.954 } },
          { name: "Devin Booker", min: 38, pts: 23, reb: 2, ast: 3, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 21, ftm: 4, fta: 6, composite: -3.85, zScores: { pts: 1.355, reb: -0.672, ast: 0.149, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.626, ftImpact: -0.598, to: -1.961 } },
          { name: "Jalen Green", min: 25, pts: 14, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 3, fta: 3, composite: 0.19, zScores: { pts: 0.333, reb: -0.062, ast: 0.149, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.752, ftImpact: 1.062, to: 0.954 } },
          { name: "Ryan Dunn", min: 9, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.256, reb: 0.242, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } },
          { name: "Koa Peat", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -1.256, reb: -1.281, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0, ftImpact: 0, to: 0.954 } },
          { name: "Khaman Maluach", min: 18, pts: 9, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.74, zScores: { pts: -0.235, reb: 0.547, ast: -0.62, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: 0.731, ftImpact: -0.653, to: 0.226 } },
          { name: "Luke Kennard", min: 15, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.689, reb: -1.281, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.063, ftImpact: 0, to: 0.954 } },
          { name: "Jordan Goodwin", min: 28, pts: 5, reb: 9, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 1.61, zScores: { pts: -0.689, reb: 1.461, ast: 0.533, stl: 1.253, blk: -0.594, tpm: -0.164, fgImpact: -1.149, ftImpact: 0, to: 0.954 } },
          { name: "Collin Gillespie", min: 27, pts: 16, reb: 4, ast: 5, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 1, composite: 0.61, zScores: { pts: 0.56, reb: -0.062, ast: 0.917, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 0.188, ftImpact: 0.354, to: -1.232 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 101,
        players: [
          { name: "Jaxson Hayes", min: 28, pts: 18, reb: 14, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 8, ftm: 4, fta: 8, composite: 0.23, zScores: { pts: 0.787, reb: 2.985, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 2.037, ftImpact: -2.612, to: 0.226 } },
          { name: "Josh Green", min: 29, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -0.21, zScores: { pts: -0.348, reb: -0.062, ast: -1.005, stl: 1.253, blk: -0.594, tpm: 0.527, fgImpact: 0.366, ftImpact: -1.306, to: 0.954 } },
          { name: "Keyonte George", min: 36, pts: 14, reb: 2, ast: 6, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 17, ftm: 6, fta: 7, composite: -3.67, zScores: { pts: 0.333, reb: -0.672, ast: 1.302, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -2.601, ftImpact: 1.117, to: -1.961 } },
          { name: "Ace Bailey", min: 24, pts: 7, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 11, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.462, reb: 0.852, ast: -0.62, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: -1.42, ftImpact: -0.653, to: -1.232 } },
          { name: "Darryn Peterson", min: 32, pts: 20, reb: 10, ast: 8, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 20, ftm: 6, fta: 8, composite: 4.85, zScores: { pts: 1.014, reb: 1.766, ast: 2.071, stl: 1.253, blk: 0.859, tpm: -0.855, fgImpact: -1.598, ftImpact: 0.11, to: 0.226 } },
          { name: "Brice Sensabaugh", min: 26, pts: 18, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 1.26, zScores: { pts: 0.787, reb: -0.367, ast: -0.62, stl: -0.737, blk: -0.594, tpm: 2.601, fgImpact: -0.115, ftImpact: -0.653, to: 0.954 } },
          { name: "Mo Bamba", min: 20, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -1.029, reb: -0.672, ast: -1.005, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: -0.272, ftImpact: 0, to: 0.954 } },
          { name: "Svi Mykhailiuk", min: 28, pts: 11, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0, zScores: { pts: -0.008, reb: 0.852, ast: -0.236, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 0.731, ftImpact: 0, to: -1.232 } },
          { name: "Josh Okogie", min: 17, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -5.45, zScores: { pts: -0.916, reb: -0.672, ast: -0.236, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -0.272, ftImpact: -1.66, to: -0.503 } }
        ]
      }
    },
      {
      id: "401909312",
      line: "Houston Rockets 124 @ Denver Nuggets 133 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 124,
        players: [
          { name: "Kevin Durant", min: 35, pts: 16, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 0.13, zScores: { pts: 0.56, reb: -0.062, ast: 0.533, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 1.097, ftImpact: 1.416, to: -1.232 } },
          { name: "Jabari Smith Jr.", min: 32, pts: 21, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 8, ftm: 4, fta: 5, composite: 3.04, zScores: { pts: 1.128, reb: -0.062, ast: 0.149, stl: -0.737, blk: -0.594, tpm: 1.218, fgImpact: 2.037, ftImpact: 0.409, to: -0.503 } },
          { name: "Alperen Sengun", min: 36, pts: 28, reb: 11, ast: 10, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 9, fga: 16, ftm: 9, fta: 13, composite: 7.33, zScores: { pts: 1.923, reb: 2.071, ast: 2.839, stl: 0.258, blk: 0.859, tpm: -0.164, fgImpact: 0.888, ftImpact: -0.842, to: -0.503 } },
          { name: "Fred VanVleet", min: 33, pts: 25, reb: 1, ast: 9, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 10, fga: 21, ftm: 2, fta: 5, composite: 1.14, zScores: { pts: 1.582, reb: -0.976, ast: 2.455, stl: 0.258, blk: -0.594, tpm: 1.218, fgImpact: 0.011, ftImpact: -2.313, to: -0.503 } },
          { name: "Amen Thompson", min: 26, pts: 22, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 10, fga: 12, ftm: 2, fta: 6, composite: -1.49, zScores: { pts: 1.241, reb: 0.547, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: 2.737, ftImpact: -3.319, to: -0.503 } },
          { name: "Tari Eason", min: 23, pts: 7, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: -0.462, reb: 0.547, ast: -0.62, stl: -0.737, blk: 0.859, tpm: -0.164, fgImpact: 0.397, ftImpact: 0, to: 0.226 } },
          { name: "Steven Adams", min: 12, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.76, zScores: { pts: -1.029, reb: -0.672, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0.708, to: 0.954 } },
          { name: "Marcus Smart", min: 23, pts: 3, reb: 2, ast: 2, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.916, reb: -0.672, ast: -0.236, stl: 0.258, blk: 2.312, tpm: -0.164, fgImpact: -1.18, ftImpact: 0, to: -0.503 } },
          { name: "Bogdan Bogdanovic", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.256, reb: -0.976, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } },
          { name: "Reed Sheppard", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.256, reb: -0.672, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -1.212, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 133,
        players: [
          { name: "Aaron Gordon", min: 31, pts: 18, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 9, ftm: 5, fta: 5, composite: 2.51, zScores: { pts: 0.787, reb: -0.367, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 1.097, ftImpact: 1.77, to: 0.954 } },
          { name: "Cameron Johnson", min: 29, pts: 19, reb: 3, ast: 6, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 3, fta: 4, composite: 3.83, zScores: { pts: 0.901, reb: -0.367, ast: 1.302, stl: 1.253, blk: -0.594, tpm: 0.527, fgImpact: 0.523, ftImpact: 0.055, to: 0.226 } },
          { name: "Nikola Jokic", min: 38, pts: 26, reb: 7, ast: 11, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 10, fga: 15, ftm: 4, fta: 4, composite: 6.25, zScores: { pts: 1.696, reb: 0.852, ast: 3.224, stl: -0.737, blk: -0.594, tpm: 0.527, fgImpact: 1.829, ftImpact: 1.416, to: -1.961 } },
          { name: "Jamal Murray", min: 36, pts: 14, reb: 2, ast: 7, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 5, fta: 6, composite: -0.37, zScores: { pts: 0.333, reb: -0.672, ast: 1.686, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.48, ftImpact: 0.763, to: -0.503 } },
          { name: "Christian Braun", min: 31, pts: 19, reb: 5, ast: 3, stl: 4, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 9.71, zScores: { pts: 0.901, reb: 0.242, ast: 0.149, stl: 3.244, blk: 0.859, tpm: 1.218, fgImpact: 1.431, ftImpact: 0.708, to: 0.954 } },
          { name: "Marvin Bagley III", min: 10, pts: 10, reb: 6, ast: 0, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.44, zScores: { pts: -0.121, reb: 0.547, ast: -1.005, stl: 1.253, blk: 0.859, tpm: 0.527, fgImpact: 0.428, ftImpact: 0, to: 0.954 } },
          { name: "Spencer Jones", min: 18, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -0.916, reb: -0.976, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.272, ftImpact: 0, to: 0.954 } },
          { name: "Trevon Brazile", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.802, reb: -0.062, ast: -1.005, stl: -0.737, blk: 2.312, tpm: -0.855, fgImpact: -0.24, ftImpact: 0, to: 0.954 } },
          { name: "DeMar DeRozan", min: 22, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 7, fta: 7, composite: 0.27, zScores: { pts: 0.447, reb: -0.672, ast: -0.236, stl: 0.258, blk: -0.594, tpm: -0.855, fgImpact: -0.783, ftImpact: 2.478, to: 0.226 } },
          { name: "Tyus Jones", min: 14, pts: 5, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.689, reb: -0.367, ast: 0.533, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.366, ftImpact: 0, to: -0.503 } }
        ]
      }
    },
      {
      id: "401909313",
      line: "Sacramento Kings 104 @ Los Angeles Lakers 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 104,
        players: [
          { name: "Domantas Sabonis", min: 38, pts: 19, reb: 16, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 2.01, zScores: { pts: 0.901, reb: 3.594, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 1.16, ftImpact: -0.299, to: -1.232 } },
          { name: "De'Andre Hunter", min: 37, pts: 30, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 12, fga: 16, ftm: 1, fta: 1, composite: 9.29, zScores: { pts: 2.15, reb: 0.547, ast: -0.236, stl: -0.737, blk: 0.859, tpm: 2.601, fgImpact: 2.8, ftImpact: 0.354, to: 0.954 } },
          { name: "Keegan Murray", min: 40, pts: 13, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 0.8, zScores: { pts: 0.22, reb: 0.852, ast: 0.533, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: 0.157, ftImpact: -0.653, to: -0.503 } },
          { name: "Zach LaVine", min: 39, pts: 19, reb: 7, ast: 4, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 17, ftm: 3, fta: 4, composite: 4.52, zScores: { pts: 0.901, reb: 0.852, ast: 0.533, stl: 1.253, blk: 0.859, tpm: 0.527, fgImpact: -0.689, ftImpact: 0.055, to: 0.226 } },
          { name: "Darius Acuff Jr.", min: 36, pts: 18, reb: 1, ast: 12, stl: 1, blk: 0, to: 6, tpm: 2, fgm: 8, fga: 23, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: 0.787, reb: -0.976, ast: 3.608, stl: 0.258, blk: -0.594, tpm: 0.527, fgImpact: -1.869, ftImpact: 0, to: -3.419 } },
          { name: "Leaky Black", min: 19, pts: 0, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -1.256, reb: -0.367, ast: -0.62, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: -0.303, ftImpact: 0, to: 0.954 } },
          { name: "Dylan Cardwell", min: 10, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -1.256, reb: -0.062, ast: -1.005, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: 0, ftImpact: 0, to: 0.954 } },
          { name: "Malik Monk", min: 12, pts: 2, reb: 0, ast: 3, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -5.66, zScores: { pts: -1.029, reb: -1.281, ast: 0.149, stl: -0.737, blk: 0.859, tpm: -0.855, fgImpact: -1.515, ftImpact: 0.708, to: -1.961 } },
          { name: "Emanuel Sharp", min: 10, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -0.916, reb: -1.281, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.877, ftImpact: 0, to: 0.954 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 106,
        players: [
          { name: "Ziaire Williams", min: 28, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.689, reb: -1.281, ast: -0.62, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -1.149, ftImpact: 0, to: 0.954 } },
          { name: "Walker Kessler", min: 30, pts: 15, reb: 7, ast: 2, stl: 1, blk: 3, to: 2, tpm: 1, fgm: 7, fga: 11, ftm: 0, fta: 2, composite: 3.53, zScores: { pts: 0.447, reb: 0.852, ast: -0.236, stl: 0.258, blk: 3.765, tpm: -0.164, fgImpact: 1.129, ftImpact: -2.014, to: -0.503 } },
          { name: "Matisse Thybulle", min: 27, pts: 14, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.48, zScores: { pts: 0.333, reb: -0.976, ast: -0.62, stl: 0.258, blk: 0.859, tpm: 1.91, fgImpact: 0.763, ftImpact: 0, to: 0.954 } },
          { name: "Luka Doncic", min: 36, pts: 25, reb: 4, ast: 8, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 9, fga: 18, ftm: 5, fta: 6, composite: 2.4, zScores: { pts: 1.582, reb: -0.062, ast: 2.071, stl: 1.253, blk: -0.594, tpm: 0.527, fgImpact: 0.283, ftImpact: 0.763, to: -3.419 } },
          { name: "Quentin Grimes", min: 35, pts: 13, reb: 5, ast: 7, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 8, fta: 9, composite: 0.4, zScores: { pts: 0.22, reb: 0.242, ast: 1.686, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: -0.846, ftImpact: 1.825, to: -1.232 } },
          { name: "Jarred Vanderbilt", min: 10, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.802, reb: -0.062, ast: -0.236, stl: -0.737, blk: -0.594, tpm: -0.855, fgImpact: 0.669, ftImpact: 0, to: 0.226 } },
          { name: "Sandro Mamukelashvili", min: 20, pts: 9, reb: 9, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 1.23, zScores: { pts: -0.235, reb: 1.461, ast: -0.236, stl: 0.258, blk: 0.859, tpm: -0.855, fgImpact: 0.126, ftImpact: 0.354, to: -0.503 } },
          { name: "Jake LaRavia", min: 24, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.08, zScores: { pts: -0.575, reb: -0.367, ast: -1.005, stl: -0.737, blk: -0.594, tpm: -0.164, fgImpact: 0.063, ftImpact: -0.653, to: 0.954 } },
          { name: "Collin Sexton", min: 18, pts: 10, reb: 1, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.33, zScores: { pts: -0.121, reb: -0.976, ast: 0.533, stl: 1.253, blk: -0.594, tpm: -0.855, fgImpact: 0.428, ftImpact: 0.708, to: 0.954 } },
          { name: "Cameron Carr", min: 12, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -0.689, reb: -0.976, ast: -1.005, stl: 0.258, blk: -0.594, tpm: -0.164, fgImpact: -0.24, ftImpact: 0, to: 0.954 } }
        ]
      }
    }
    ]
  },
    "2026-11-21": {
    games: [
      {
      id: "401910023",
      line: "Milwaukee Bucks 129 @ Philadelphia 76ers 132 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 129,
        players: [
          { name: "Kyle Kuzma", min: 33, pts: 12, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 16, ftm: 2, fta: 2, composite: -1.03, zScores: { pts: 0.218, reb: 0.123, ast: -0.497, stl: -0.674, blk: -0.605, tpm: 0.552, fgImpact: -1.658, ftImpact: 0.635, to: 0.877 } },
          { name: "Jaime Jaquez Jr.", min: 25, pts: 9, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.11, reb: -1.195, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: 0.563, ftImpact: 0, to: 0.877 } },
          { name: "Myles Turner", min: 26, pts: 5, reb: 6, ast: 5, stl: 1, blk: 4, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: 4.56, zScores: { pts: -0.548, reb: 0.387, ast: 1.267, stl: 0.349, blk: 3.814, tpm: -0.117, fgImpact: -1.401, ftImpact: 0.635, to: 0.169 } },
          { name: "Tyler Herro", min: 40, pts: 50, reb: 11, ast: 7, stl: 1, blk: 0, to: 2, tpm: 7, fgm: 15, fga: 23, ftm: 13, fta: 13, composite: 18.37, zScores: { pts: 4.379, reb: 1.705, ast: 2.149, stl: 0.349, blk: -0.605, tpm: 3.893, fgImpact: 2.912, ftImpact: 4.129, to: -0.54 } },
          { name: "Ryan Rollins", min: 28, pts: 8, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.22, reb: 0.387, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: 0.069, ftImpact: 0, to: 0.169 } },
          { name: "Nate Ament", min: 14, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -0.877, reb: -0.931, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0.079, ftImpact: 0, to: 0.877 } },
          { name: "Kel'el Ware", min: 22, pts: 6, reb: 8, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.04, zScores: { pts: -0.439, reb: 0.914, ast: 0.385, stl: 0.349, blk: 0.5, tpm: -0.785, fgImpact: 0.237, ftImpact: 0, to: 0.877 } },
          { name: "Caris LeVert", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -1.096, reb: -0.931, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.877 } },
          { name: "AJ Green", min: 12, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.11, reb: -1.195, ast: -0.938, stl: -0.674, blk: -0.605, tpm: 1.22, fgImpact: 0.977, ftImpact: 0, to: 0.877 } },
          { name: "Brayden Burries", min: 26, pts: 26, reb: 8, ast: 4, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 12, fga: 20, ftm: 0, fta: 1, composite: 4.96, zScores: { pts: 1.751, reb: 0.914, ast: 0.826, stl: -0.674, blk: 0.5, tpm: 0.552, fgImpact: 1.935, ftImpact: -1.013, to: 0.169 } },
          { name: "Kasparas Jakucionis", min: 10, pts: 2, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -0.877, reb: -0.404, ast: 0.385, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.908, ftImpact: 0, to: -1.249 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 132,
        players: [
          { name: "LeBron James", min: 35, pts: 21, reb: 6, ast: 6, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 9, fga: 14, ftm: 3, fta: 3, composite: 8.23, zScores: { pts: 1.203, reb: 0.387, ast: 1.708, stl: 2.396, blk: 0.5, tpm: -0.785, fgImpact: 1.698, ftImpact: 0.953, to: 0.169 } },
          { name: "Joel Embiid", min: 34, pts: 26, reb: 17, ast: 9, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 17, ftm: 12, fta: 14, composite: 8.88, zScores: { pts: 1.751, reb: 3.287, ast: 3.031, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: -0.187, ftImpact: 1.784, to: 0.169 } },
          { name: "Kentavious Caldwell-Pope", min: 35, pts: 11, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: 0.109, reb: -0.931, ast: -0.056, stl: -0.674, blk: -0.605, tpm: 1.22, fgImpact: 0.809, ftImpact: 0, to: 0.877 } },
          { name: "Tyrese Maxey", min: 36, pts: 17, reb: 4, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 9, fta: 10, composite: 2.08, zScores: { pts: 0.766, reb: -0.14, ast: 0.826, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: -0.424, ftImpact: 1.845, to: 0.169 } },
          { name: "VJ Edgecombe", min: 38, pts: 16, reb: 3, ast: 6, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 5, fta: 5, composite: 6.08, zScores: { pts: 0.656, reb: -0.404, ast: 1.708, stl: 1.373, blk: 0.5, tpm: -0.117, fgImpact: -0.098, ftImpact: 1.588, to: 0.877 } },
          { name: "Jabari Walker", min: 20, pts: 9, reb: 7, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 0.05, zScores: { pts: -0.11, reb: 0.651, ast: 0.826, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0.563, ftImpact: -0.696, to: 0.877 } },
          { name: "Dominick Barlow", min: 11, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 1, fta: 1, composite: 0.05, zScores: { pts: 0.218, reb: -0.14, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: 1.382, ftImpact: 0.318, to: 0.169 } },
          { name: "Anfernee Simons", min: 26, pts: 18, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 1.53, zScores: { pts: 0.875, reb: -1.195, ast: -0.497, stl: -0.674, blk: -0.605, tpm: 1.888, fgImpact: 0.227, ftImpact: 0.635, to: 0.877 } },
          { name: "Labaron Philon Jr.", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -0.877, reb: -1.195, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0.079, ftImpact: 0, to: 0.877 } }
        ]
      }
    },
      {
      id: "401910024",
      line: "Portland Trail Blazers 96 @ New York Knicks 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 96,
        players: [
          { name: "Toumani Camara", min: 35, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 10, ftm: 1, fta: 1, composite: -3.8, zScores: { pts: -0.439, reb: 0.123, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: -1.322, ftImpact: 0.318, to: -1.249 } },
          { name: "Deni Avdija", min: 36, pts: 20, reb: 9, ast: 5, stl: 0, blk: 2, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 4, fta: 7, composite: 3.51, zScores: { pts: 1.094, reb: 1.178, ast: 1.267, stl: -0.674, blk: 1.605, tpm: 0.552, fgImpact: 0.8, ftImpact: -1.769, to: -0.54 } },
          { name: "Donovan Clingan", min: 31, pts: 22, reb: 13, ast: 4, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 11, ftm: 1, fta: 1, composite: 9.36, zScores: { pts: 1.313, reb: 2.232, ast: 0.826, stl: 0.349, blk: 0.5, tpm: 1.22, fgImpact: 2.438, ftImpact: 0.318, to: 0.169 } },
          { name: "Damian Lillard", min: 33, pts: 15, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 16, ftm: 4, fta: 4, composite: 0.59, zScores: { pts: 0.547, reb: -0.404, ast: 0.385, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: -1.085, ftImpact: 1.27, to: 0.169 } },
          { name: "Sidy Cissoko", min: 23, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.46, zScores: { pts: 0.109, reb: -0.667, ast: -0.497, stl: 0.349, blk: -0.605, tpm: 1.22, fgImpact: -0.256, ftImpact: 0.635, to: 0.169 } },
          { name: "Robert Williams III", min: 17, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: -0.658, reb: -0.404, ast: -0.938, stl: 0.349, blk: 0.5, tpm: -0.785, fgImpact: 0.651, ftImpact: 0, to: 0.877 } },
          { name: "Branden Carlson", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.877, reb: -0.931, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: 0.079, ftImpact: 0, to: 0.877 } },
          { name: "Jrue Holiday", min: 31, pts: 13, reb: 9, ast: 7, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 3.75, zScores: { pts: 0.328, reb: 1.178, ast: 2.149, stl: 1.373, blk: -0.605, tpm: -0.117, fgImpact: -0.019, ftImpact: 0, to: -0.54 } },
          { name: "Scoot Henderson", min: 23, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -6.58, zScores: { pts: -0.767, reb: -0.931, ast: -0.497, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -1.401, ftImpact: -0.696, to: -1.249 } },
          { name: "Jayson Kent", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.096, reb: -0.931, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.877 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 97,
        players: [
          { name: "Andre Drummond", min: 23, pts: 7, reb: 13, ast: 1, stl: 1, blk: 3, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: -0.329, reb: 2.232, ast: -0.497, stl: 0.349, blk: 2.71, tpm: -0.117, fgImpact: -0.75, ftImpact: 0, to: -0.54 } },
          { name: "Josh Hart", min: 35, pts: 0, reb: 8, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: -1.096, reb: 0.914, ast: 1.708, stl: 1.373, blk: -0.605, tpm: -0.785, fgImpact: -1.727, ftImpact: 0, to: 0.169 } },
          { name: "Mikal Bridges", min: 28, pts: 12, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: 0.218, reb: -0.667, ast: 0.385, stl: 0.349, blk: -0.605, tpm: 0.552, fgImpact: 0.888, ftImpact: 0, to: -1.249 } },
          { name: "Landry Shamet", min: 36, pts: 20, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 3.92, zScores: { pts: 1.094, reb: -0.931, ast: 0.385, stl: -0.674, blk: -0.605, tpm: 3.225, fgImpact: 0.553, ftImpact: 0, to: 0.877 } },
          { name: "Jalen Brunson", min: 36, pts: 30, reb: 7, ast: 5, stl: 0, blk: 0, to: 3, tpm: 6, fgm: 11, fga: 23, ftm: 2, fta: 3, composite: 5.05, zScores: { pts: 2.189, reb: 0.651, ast: 1.267, stl: -0.674, blk: -0.605, tpm: 3.225, fgImpact: 0.622, ftImpact: -0.378, to: -1.249 } },
          { name: "Dalton Knecht", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.096, reb: -1.195, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.877 } },
          { name: "Pacome Dadiet", min: 11, pts: 5, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.548, reb: -1.195, ast: -0.056, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: 0.405, ftImpact: 0, to: 0.877 } },
          { name: "James Wiseman", min: 25, pts: 5, reb: 6, ast: 2, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.91, zScores: { pts: -0.548, reb: 0.387, ast: -0.056, stl: -0.674, blk: 2.71, tpm: -0.785, fgImpact: 0.405, ftImpact: -0.696, to: 0.169 } },
          { name: "Jose Alvarado", min: 15, pts: 8, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: -0.22, reb: -0.667, ast: -0.056, stl: -0.674, blk: 0.5, tpm: 0.552, fgImpact: -0.01, ftImpact: 0, to: 0.169 } },
          { name: "Miles McBride", min: 14, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.767, reb: -1.195, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: -0.414, ftImpact: 0, to: 0.877 } },
          { name: "Tyler Kolek", min: 13, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -2.24, zScores: { pts: -0.329, reb: -0.404, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -0.01, ftImpact: 0.318, to: 0.169 } }
        ]
      }
    },
      {
      id: "401910025",
      line: "LA Clippers 100 @ Dallas Mavericks 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 100,
        players: [
          { name: "Derrick Jones Jr.", min: 26, pts: 4, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 4, composite: -5.61, zScores: { pts: -0.658, reb: 0.651, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: -1.154, ftImpact: -2.722, to: 0.169 } },
          { name: "Rui Hachimura", min: 29, pts: 19, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 1.82, zScores: { pts: 0.985, reb: 0.914, ast: -0.497, stl: -0.674, blk: -0.605, tpm: 1.888, fgImpact: 1.046, ftImpact: -0.696, to: -0.54 } },
          { name: "Brook Lopez", min: 25, pts: 21, reb: 6, ast: 0, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 0.55, zScores: { pts: 1.203, reb: 0.387, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: 0.879, ftImpact: 1.27, to: -1.957 } },
          { name: "Max Strus", min: 29, pts: 5, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -1.28, zScores: { pts: -0.548, reb: 0.387, ast: 0.385, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: -0.908, ftImpact: 0.635, to: 0.169 } },
          { name: "Darius Garland", min: 32, pts: 16, reb: 1, ast: 2, stl: 0, blk: 2, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 1.57, zScores: { pts: 0.656, reb: -0.931, ast: -0.056, stl: -0.674, blk: 1.605, tpm: 0.552, fgImpact: 0.395, ftImpact: 1.27, to: -1.249 } },
          { name: "Isaiah Jackson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.096, reb: -1.195, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: -0.54 } },
          { name: "Baba Miller", min: 3, pts: 1, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.27, zScores: { pts: -0.986, reb: -1.195, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0, ftImpact: -0.696, to: 0.169 } },
          { name: "Yanic Konan Niederhauser", min: 16, pts: 6, reb: 6, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.54, zScores: { pts: -0.439, reb: 0.387, ast: -0.497, stl: 0.349, blk: 1.605, tpm: -0.785, fgImpact: 0.405, ftImpact: 0.635, to: 0.877 } },
          { name: "Kris Dunn", min: 19, pts: 3, reb: 4, ast: 5, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: -0.767, reb: -0.14, ast: 1.267, stl: 2.396, blk: -0.605, tpm: -0.117, fgImpact: -0.661, ftImpact: 0, to: 0.877 } },
          { name: "Kobe Sanders", min: 19, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.11, reb: -0.404, ast: -0.497, stl: -0.674, blk: -0.605, tpm: 1.22, fgImpact: -0.75, ftImpact: 0, to: 0.877 } },
          { name: "Cam Christie", min: 3, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.767, reb: -1.195, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: 0.326, ftImpact: 0, to: 0.877 } },
          { name: "Gradey Dick", min: 16, pts: 6, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.439, reb: 0.123, ast: -0.056, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -0.256, ftImpact: 0, to: 0.169 } },
          { name: "Keaton Wagler", min: 19, pts: 7, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 4, fta: 4, composite: 0.37, zScores: { pts: -0.329, reb: 0.651, ast: 0.385, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: -1.401, ftImpact: 1.27, to: 0.169 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 110,
        players: [
          { name: "Caleb Martin", min: 20, pts: 0, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.096, reb: -0.14, ast: 0.385, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.74, ftImpact: 0, to: -0.54 } },
          { name: "Daniel Gafford", min: 31, pts: 10, reb: 10, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 4.77, zScores: { pts: -0.001, reb: 1.441, ast: 0.385, stl: 1.373, blk: 0.5, tpm: -0.785, fgImpact: 1.056, ftImpact: 0.635, to: 0.169 } },
          { name: "Cooper Flagg", min: 36, pts: 22, reb: 6, ast: 8, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 6, fga: 16, ftm: 7, fta: 13, composite: -0.28, zScores: { pts: 1.313, reb: 0.387, ast: 2.59, stl: -0.674, blk: 0.5, tpm: 1.22, fgImpact: -0.513, ftImpact: -3.856, to: -1.249 } },
          { name: "Zaccharie Risacher", min: 29, pts: 11, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.109, reb: 0.651, ast: -0.497, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: 0.148, ftImpact: 0, to: 0.877 } },
          { name: "Kyrie Irving", min: 35, pts: 25, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 24, ftm: 6, fta: 7, composite: 3.22, zScores: { pts: 1.641, reb: 0.387, ast: 0.826, stl: -0.674, blk: -0.605, tpm: 1.22, fgImpact: -1.342, ftImpact: 0.892, to: 0.877 } },
          { name: "Naji Marshall", min: 14, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 4, fta: 6, composite: -3.71, zScores: { pts: -0.658, reb: -0.404, ast: -0.497, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -1.233, ftImpact: -0.756, to: 0.877 } },
          { name: "Santi Aldama", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -1.096, reb: -0.931, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.493, ftImpact: 0, to: 0.877 } },
          { name: "Morez Johnson Jr.", min: 17, pts: 9, reb: 7, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.37, zScores: { pts: -0.11, reb: 0.651, ast: -0.056, stl: 1.373, blk: -0.605, tpm: -0.117, fgImpact: 0.069, ftImpact: 0, to: 0.169 } },
          { name: "Max Christie", min: 24, pts: 13, reb: 4, ast: 0, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.67, zScores: { pts: 0.328, reb: -0.14, ast: -0.938, stl: 2.396, blk: 0.5, tpm: 1.22, fgImpact: 1.135, ftImpact: 0, to: 0.169 } },
          { name: "Walter Clayton Jr.", min: 25, pts: 16, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 4, fta: 6, composite: 0.88, zScores: { pts: 0.656, reb: 0.123, ast: -0.497, stl: 0.349, blk: -0.605, tpm: 0.552, fgImpact: 0.888, ftImpact: -0.756, to: 0.169 } }
        ]
      }
    },
      {
      id: "401910026",
      line: "Memphis Grizzlies 95 @ Minnesota Timberwolves 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 95,
        players: [
          { name: "Cedric Coward", min: 30, pts: 23, reb: 7, ast: 2, stl: 4, blk: 0, to: 6, tpm: 4, fgm: 8, fga: 16, ftm: 3, fta: 5, composite: 2.9, zScores: { pts: 1.422, reb: 0.651, ast: -0.056, stl: 3.419, blk: -0.605, tpm: 1.888, fgImpact: 0.632, ftImpact: -1.074, to: -3.375 } },
          { name: "Jaylen Wells", min: 25, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -2.61, zScores: { pts: -0.22, reb: -0.931, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -0.997, ftImpact: 0.635, to: 0.877 } },
          { name: "Zach Edey", min: 23, pts: 8, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: -0.37, zScores: { pts: -0.22, reb: -0.667, ast: -0.938, stl: 1.373, blk: -0.605, tpm: -0.785, fgImpact: 1.303, ftImpact: 0, to: 0.169 } },
          { name: "Ty Jerome", min: 27, pts: 18, reb: 4, ast: 6, stl: 2, blk: 0, to: 5, tpm: 3, fgm: 7, fga: 17, ftm: 1, fta: 1, composite: 1.89, zScores: { pts: 0.875, reb: -0.14, ast: 1.708, stl: 1.373, blk: -0.605, tpm: 1.22, fgImpact: -0.187, ftImpact: 0.318, to: -2.666 } },
          { name: "Jahmai Mashack", min: 22, pts: 0, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -1.096, reb: -0.667, ast: -0.497, stl: 0.349, blk: 0.5, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.877 } },
          { name: "Kris Murray", min: 12, pts: 7, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.329, reb: -1.195, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: 0.73, ftImpact: 0, to: 0.877 } },
          { name: "Olivier-Maxence Prosper", min: 23, pts: 7, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 1, fta: 3, composite: -4.46, zScores: { pts: -0.329, reb: 0.387, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -0.997, ftImpact: -1.709, to: 0.169 } },
          { name: "Taylor Hendricks", min: 27, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -3.62, zScores: { pts: -0.548, reb: 0.651, ast: -0.056, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -1.075, ftImpact: -0.696, to: 0.169 } },
          { name: "Isaiah Stewart", min: 21, pts: 10, reb: 2, ast: 1, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.5, zScores: { pts: -0.001, reb: -0.667, ast: -0.497, stl: -0.674, blk: 2.71, tpm: -0.785, fgImpact: 0.316, ftImpact: 0.635, to: -0.54 } },
          { name: "Cam Spencer", min: 30, pts: 9, reb: 5, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 2.77, zScores: { pts: -0.11, reb: 0.123, ast: 1.267, stl: 1.373, blk: -0.605, tpm: -0.785, fgImpact: 0.316, ftImpact: 0.318, to: 0.877 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 104,
        players: [
          { name: "Jaden McDaniels", min: 36, pts: 25, reb: 5, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 11, fga: 17, ftm: 2, fta: 2, composite: 3.71, zScores: { pts: 1.641, reb: 0.123, ast: 0.826, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: 2.102, ftImpact: 0.635, to: -1.249 } },
          { name: "Jonathan Kuminga", min: 37, pts: 16, reb: 4, ast: 2, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 0.73, zScores: { pts: 0.656, reb: -0.14, ast: -0.056, stl: -0.674, blk: 0.5, tpm: 0.552, fgImpact: 1.214, ftImpact: 0.635, to: -1.957 } },
          { name: "Rudy Gobert", min: 32, pts: 7, reb: 11, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 4, composite: 4.35, zScores: { pts: -0.329, reb: 1.705, ast: -0.056, stl: 0.349, blk: 2.71, tpm: -0.785, fgImpact: 0.651, ftImpact: -0.06, to: 0.169 } },
          { name: "Ayo Dosunmu", min: 34, pts: 19, reb: 2, ast: 2, stl: 3, blk: 0, to: 5, tpm: 1, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: 0.985, reb: -0.667, ast: -0.056, stl: 2.396, blk: -0.605, tpm: -0.117, fgImpact: 1.698, ftImpact: 0, to: -2.666 } },
          { name: "LaMelo Ball", min: 32, pts: 12, reb: 5, ast: 7, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.67, zScores: { pts: 0.218, reb: 0.123, ast: 2.149, stl: 0.349, blk: 0.5, tpm: -0.117, fgImpact: 0.395, ftImpact: -0.696, to: -1.249 } },
          { name: "Trey Lyles", min: 12, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -0.767, reb: -0.404, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: -0.168, ftImpact: 0, to: -0.54 } },
          { name: "Joan Beringer", min: 16, pts: 0, reb: 4, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -1.096, reb: -0.14, ast: -0.938, stl: 0.349, blk: 2.71, tpm: -0.785, fgImpact: 0, ftImpact: 0, to: 0.169 } },
          { name: "Terrence Shannon Jr.", min: 26, pts: 15, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: 0.547, reb: 0.123, ast: -0.056, stl: 0.349, blk: -0.605, tpm: 1.22, fgImpact: 0.721, ftImpact: 0, to: -1.249 } },
          { name: "Bones Hyland", min: 16, pts: 7, reb: 0, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.329, reb: -1.195, ast: 0.826, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: -0.256, ftImpact: 0, to: 0.877 } }
        ]
      }
    },
      {
      id: "401910027",
      line: "New Orleans Pelicans 91 @ San Antonio Spurs 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 91,
        players: [
          { name: "Herbert Jones", min: 25, pts: 2, reb: 4, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 2, composite: -4.03, zScores: { pts: -0.877, reb: -0.14, ast: -0.056, stl: 2.396, blk: -0.605, tpm: -0.785, fgImpact: -1.401, ftImpact: -2.026, to: -0.54 } },
          { name: "Saddiq Bey", min: 32, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 12, ftm: 0, fta: 1, composite: -5.4, zScores: { pts: -0.877, reb: 0.123, ast: -0.056, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -2.388, ftImpact: -1.013, to: 0.877 } },
          { name: "Derik Queen", min: 35, pts: 15, reb: 15, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 16, ftm: 1, fta: 2, composite: -0.56, zScores: { pts: 0.547, reb: 2.759, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: 0.06, ftImpact: -0.696, to: -1.249 } },
          { name: "Yves Missi", min: 35, pts: 9, reb: 13, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 6, composite: 1.25, zScores: { pts: -0.11, reb: 2.232, ast: -0.497, stl: 1.373, blk: 0.5, tpm: -0.785, fgImpact: -0.256, ftImpact: -2.087, to: 0.877 } },
          { name: "Jeremiah Fears", min: 34, pts: 29, reb: 5, ast: 4, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 9, fga: 17, ftm: 9, fta: 10, composite: 4.48, zScores: { pts: 2.079, reb: 0.123, ast: 0.826, stl: 1.373, blk: -0.605, tpm: 0.552, fgImpact: 0.958, ftImpact: 1.845, to: -2.666 } },
          { name: "Karlo Matkovic", min: 15, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.767, reb: -0.404, ast: -0.938, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: -0.414, ftImpact: 0, to: 0.169 } },
          { name: "Jordan Poole", min: 31, pts: 25, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 16, ftm: 4, fta: 4, composite: 3.06, zScores: { pts: 1.641, reb: -0.404, ast: -0.056, stl: -0.674, blk: -0.605, tpm: 1.22, fgImpact: 1.204, ftImpact: 1.27, to: -0.54 } },
          { name: "Jaron Pierre Jr.", min: 25, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.439, reb: 0.123, ast: -0.938, stl: -0.674, blk: -0.605, tpm: 0.552, fgImpact: -0.582, ftImpact: 0, to: 0.169 } },
          { name: "AJ Johnson", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.91, zScores: { pts: -1.096, reb: -1.195, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.493, ftImpact: 0, to: 0.877 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 114,
        players: [
          { name: "Julian Champagnie", min: 25, pts: 9, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 1.04, zScores: { pts: -0.11, reb: -0.404, ast: 0.385, stl: -0.674, blk: 0.5, tpm: 1.22, fgImpact: -0.75, ftImpact: 0, to: 0.877 } },
          { name: "Victor Wembanyama", min: 32, pts: 50, reb: 19, ast: 1, stl: 4, blk: 5, to: 3, tpm: 5, fgm: 20, fga: 29, ftm: 5, fta: 6, composite: 22.21, zScores: { pts: 4.379, reb: 3.814, ast: -0.497, stl: 3.419, blk: 4.919, tpm: 2.556, fgImpact: 4.293, ftImpact: 0.575, to: -1.249 } },
          { name: "De'Aaron Fox", min: 26, pts: 5, reb: 2, ast: 10, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: -0.52, zScores: { pts: -0.548, reb: -0.667, ast: 3.472, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.414, ftImpact: 0.953, to: -1.249 } },
          { name: "Devin Vassell", min: 26, pts: 10, reb: 3, ast: 2, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 4, fta: 5, composite: 0.87, zScores: { pts: -0.001, reb: -0.404, ast: -0.056, stl: -0.674, blk: 1.605, tpm: 0.552, fgImpact: -0.582, ftImpact: 0.257, to: 0.169 } },
          { name: "Stephon Castle", min: 29, pts: 19, reb: 3, ast: 6, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 4.07, zScores: { pts: 0.985, reb: -0.404, ast: 1.708, stl: -0.674, blk: -0.605, tpm: 2.556, fgImpact: 1.046, ftImpact: 0, to: -0.54 } },
          { name: "Harrison Barnes", min: 21, pts: 3, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -3.74, zScores: { pts: -0.767, reb: 0.123, ast: -0.056, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -1.154, ftImpact: -0.696, to: 0.877 } },
          { name: "Keldon Johnson", min: 23, pts: 10, reb: 4, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: -0.81, zScores: { pts: -0.001, reb: -0.14, ast: 0.826, stl: -0.674, blk: -0.605, tpm: 0.552, fgImpact: -0.256, ftImpact: -1.391, to: 0.877 } },
          { name: "David Jones Garcia", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.096, reb: -0.931, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0, ftImpact: 0, to: 0.877 } },
          { name: "Carter Bryant", min: 20, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -0.22, reb: -0.404, ast: -0.938, stl: -0.674, blk: -0.605, tpm: 0.552, fgImpact: -0.256, ftImpact: 0, to: -0.54 } },
          { name: "Luke Kornet", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.096, reb: -0.404, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0, ftImpact: 0, to: 0.877 } },
          { name: "Tarris Reed Jr.", min: 6, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.096, reb: -0.14, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.169 } },
          { name: "Jordan McLaughlin", min: 18, pts: 0, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -1.096, reb: -0.404, ast: -0.056, stl: 0.349, blk: 0.5, tpm: -0.785, fgImpact: -0.74, ftImpact: 0, to: 0.169 } }
        ]
      }
    },
      {
      id: "401910028",
      line: "Boston Celtics 96 @ Sacramento Kings 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 96,
        players: [
          { name: "Paul George", min: 37, pts: 19, reb: 8, ast: 5, stl: 4, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 21, ftm: 5, fta: 6, composite: 5.22, zScores: { pts: 0.985, reb: 0.914, ast: 1.267, stl: 3.419, blk: 0.5, tpm: 0.552, fgImpact: -1.746, ftImpact: 0.575, to: -1.249 } },
          { name: "Sam Hauser", min: 31, pts: 14, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 1.91, zScores: { pts: 0.437, reb: 0.387, ast: -0.056, stl: -0.674, blk: -0.605, tpm: 1.888, fgImpact: -0.345, ftImpact: 0, to: 0.877 } },
          { name: "Neemias Queta", min: 30, pts: 15, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 4, fta: 10, composite: -3.19, zScores: { pts: 0.547, reb: 0.651, ast: -0.497, stl: -0.674, blk: 1.605, tpm: -0.117, fgImpact: 0.642, ftImpact: -4.809, to: -0.54 } },
          { name: "Payton Pritchard", min: 34, pts: 9, reb: 6, ast: 8, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 17, ftm: 1, fta: 2, composite: -0.92, zScores: { pts: -0.11, reb: 0.387, ast: 2.59, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -1.904, ftImpact: -0.696, to: 0.877 } },
          { name: "Hugo Gonzalez", min: 17, pts: 5, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.548, reb: -0.14, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.117, fgImpact: 0.158, ftImpact: 0, to: 0.877 } },
          { name: "Chris Cenac Jr.", min: 12, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.877, reb: -0.404, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: -0.661, ftImpact: 0, to: 0.169 } },
          { name: "Luka Garza", min: 17, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -4.56, zScores: { pts: -0.548, reb: 0.123, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.335, ftImpact: -0.696, to: -0.54 } },
          { name: "Mike Conley", min: 18, pts: 19, reb: 4, ast: 2, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 3, fta: 3, composite: 7.3, zScores: { pts: 0.985, reb: -0.14, ast: -0.056, stl: 2.396, blk: -0.605, tpm: 1.888, fgImpact: 1.707, ftImpact: 0.953, to: 0.169 } },
          { name: "Ron Harper Jr.", min: 13, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -0.767, reb: -1.195, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.117, fgImpact: -0.414, ftImpact: 0, to: 0.877 } },
          { name: "Devin Carter", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.096, reb: -0.667, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.247, ftImpact: 0, to: 0.169 } },
          { name: "Baylor Scheierman", min: 18, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -5.02, zScores: { pts: -0.658, reb: -0.404, ast: -0.497, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -1.569, ftImpact: 0, to: 0.169 } },
          { name: "Jordan Walsh", min: 8, pts: 1, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -4.69, zScores: { pts: -0.986, reb: -0.14, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: -0.74, ftImpact: -0.696, to: 0.877 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 97,
        players: [
          { name: "Domantas Sabonis", min: 32, pts: 15, reb: 17, ast: 4, stl: 0, blk: 1, to: 7, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 5, composite: 1.6, zScores: { pts: 0.547, reb: 3.287, ast: 0.826, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: 0.395, ftImpact: 1.588, to: -4.084 } },
          { name: "De'Andre Hunter", min: 41, pts: 20, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 8, fta: 9, composite: 3.65, zScores: { pts: 1.094, reb: 0.387, ast: -0.056, stl: -0.674, blk: 0.5, tpm: 0.552, fgImpact: 0.148, ftImpact: 1.527, to: 0.169 } },
          { name: "Keegan Murray", min: 40, pts: 15, reb: 12, ast: 0, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: -1.56, zScores: { pts: 0.547, reb: 1.969, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: 0.553, ftImpact: -0.696, to: -1.957 } },
          { name: "Zach LaVine", min: 30, pts: 13, reb: 3, ast: 0, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: -1.1, zScores: { pts: 0.328, reb: -0.404, ast: -0.938, stl: 0.349, blk: 0.5, tpm: 0.552, fgImpact: -0.177, ftImpact: -0.06, to: -1.249 } },
          { name: "Darius Acuff Jr.", min: 40, pts: 21, reb: 6, ast: 8, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 23, ftm: 5, fta: 7, composite: 1.52, zScores: { pts: 1.203, reb: 0.387, ast: 2.59, stl: -0.674, blk: -0.605, tpm: 0.552, fgImpact: -1.667, ftImpact: -0.439, to: 0.169 } },
          { name: "Leaky Black", min: 4, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -0.877, reb: -1.195, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.785, fgImpact: 0.079, ftImpact: 0, to: 0.877 } },
          { name: "Precious Achiuwa", min: 22, pts: 5, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.23, zScores: { pts: -0.548, reb: 0.651, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: 0.651, ftImpact: -0.696, to: 0.169 } },
          { name: "Dylan Cardwell", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.096, reb: -0.931, ast: -0.938, stl: -0.674, blk: -0.605, tpm: -0.785, fgImpact: 0, ftImpact: 0, to: 0.877 } },
          { name: "Malik Monk", min: 10, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 3, composite: -2.3, zScores: { pts: -0.767, reb: -1.195, ast: -0.497, stl: -0.674, blk: 0.5, tpm: -0.785, fgImpact: 0, ftImpact: 0.953, to: 0.169 } },
          { name: "Emanuel Sharp", min: 16, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.767, reb: -1.195, ast: -0.938, stl: 0.349, blk: -0.605, tpm: -0.117, fgImpact: -0.908, ftImpact: 0, to: 0.877 } }
        ]
      }
    }
    ]
  },
    "2026-11-22": {
    games: [
      {
      id: "401910029",
      line: "Detroit Pistons 97 @ Atlanta Hawks 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 97,
        players: [
          { name: "John Collins", min: 22, pts: 18, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 5.63, zScores: { pts: 0.876, reb: 0.524, ast: -0.864, stl: 0.189, blk: 1.081, tpm: 1.483, fgImpact: 1.357, ftImpact: 0.737, to: 0.243 } },
          { name: "Kevin Huerter", min: 30, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.005, reb: -0.346, ast: -0.544, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -1.912, ftImpact: 0, to: -1.149 } },
          { name: "Cade Cunningham", min: 33, pts: 5, reb: 4, ast: 15, stl: 1, blk: 1, to: 6, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.653, reb: -0.056, ast: 3.927, stl: 0.189, blk: 1.081, tpm: -0.261, fgImpact: -1.522, ftImpact: 0, to: -3.236 } },
          { name: "Ausar Thompson", min: 38, pts: 18, reb: 11, ast: 5, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 9.07, zScores: { pts: 0.876, reb: 1.974, ast: 0.733, stl: 0.189, blk: 2.677, tpm: -0.843, fgImpact: 1.748, ftImpact: 1.474, to: 0.243 } },
          { name: "Daniss Jenkins", min: 38, pts: 11, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: 0.4, zScores: { pts: 0.053, reb: 0.234, ast: 0.094, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -1.069, ftImpact: 0.737, to: 0.938 } },
          { name: "Paul Reed", min: 26, pts: 16, reb: 5, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 2.1, zScores: { pts: 0.641, reb: 0.234, ast: -0.225, stl: 0.189, blk: 1.081, tpm: -0.843, fgImpact: 0.699, ftImpact: 1.474, to: -1.149 } },
          { name: "Ronald Holland II", min: 10, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -1.005, reb: -0.056, ast: -0.864, stl: -0.784, blk: 1.081, tpm: -0.843, fgImpact: -1.254, ftImpact: 0, to: 0.938 } },
          { name: "Javonte Green", min: 18, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.535, reb: -0.346, ast: -0.544, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: -0.206, ftImpact: 0, to: -0.453 } },
          { name: "Isaiah Joe", min: 26, pts: 19, reb: 2, ast: 3, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 4.75, zScores: { pts: 0.993, reb: -0.637, ast: 0.094, stl: 2.136, blk: -0.514, tpm: 0.901, fgImpact: 0.103, ftImpact: 0.737, to: 0.938 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 107,
        players: [
          { name: "Onyeka Okongwu", min: 29, pts: 6, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -1.81, zScores: { pts: -0.535, reb: 1.394, ast: -0.225, stl: -0.784, blk: 1.081, tpm: -0.261, fgImpact: -1.522, ftImpact: -1.203, to: 0.243 } },
          { name: "Jalen Johnson", min: 30, pts: 12, reb: 11, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 0.03, zScores: { pts: 0.17, reb: 1.974, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.411, ftImpact: 1.474, to: -1.149 } },
          { name: "Nickeil Alexander-Walker", min: 28, pts: 27, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 8, fga: 18, ftm: 5, fta: 5, composite: 3.33, zScores: { pts: 1.934, reb: -0.637, ast: -0.544, stl: -0.784, blk: -0.514, tpm: 2.645, fgImpact: -0.164, ftImpact: 1.842, to: -0.453 } },
          { name: "Dyson Daniels", min: 39, pts: 5, reb: 14, ast: 8, stl: 5, blk: 3, to: 3, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: 7.52, zScores: { pts: -0.653, reb: 2.844, ast: 1.691, stl: 4.082, blk: 4.272, tpm: -0.843, fgImpact: -1.522, ftImpact: -1.203, to: -1.149 } },
          { name: "Kingston Flemings", min: 27, pts: 10, reb: 5, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: -1.41, zScores: { pts: -0.065, reb: 0.234, ast: 1.052, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -1.131, ftImpact: -0.466, to: -0.453 } },
          { name: "Corey Kispert", min: 19, pts: 18, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 3.77, zScores: { pts: 0.876, reb: -0.056, ast: 0.094, stl: 0.189, blk: -0.514, tpm: 1.483, fgImpact: 0.761, ftImpact: 0, to: 0.938 } },
          { name: "Zuby Ejiofor", min: 19, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -0.77, reb: -0.056, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -1.522, ftImpact: 0, to: 0.938 } },
          { name: "Luguentz Dort", min: 31, pts: 16, reb: 7, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 6, fta: 6, composite: 4.89, zScores: { pts: 0.641, reb: 0.814, ast: -0.544, stl: 2.136, blk: -0.514, tpm: 0.32, fgImpact: -0.411, ftImpact: 2.21, to: 0.243 } },
          { name: "Aaron Wiggins", min: 19, pts: 9, reb: 6, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.182, reb: 0.524, ast: -0.544, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -0.74, ftImpact: 0, to: -1.149 } }
        ]
      }
    },
      {
      id: "401910030",
      line: "Oklahoma City Thunder 113 @ Miami Heat 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 113,
        players: [
          { name: "Isaiah Hartenstein", min: 23, pts: 2, reb: 8, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -4.3, zScores: { pts: -1.005, reb: 1.104, ast: 0.414, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.925, ftImpact: -1.571, to: -1.149 } },
          { name: "Kenrich Williams", min: 26, pts: 12, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 1, composite: -2.53, zScores: { pts: 0.17, reb: -0.056, ast: -0.225, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: 0.309, ftImpact: -1.571, to: -1.149 } },
          { name: "Micah Peavy", min: 31, pts: 9, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1, zScores: { pts: -0.182, reb: 0.524, ast: -0.544, stl: 1.162, blk: -0.514, tpm: -0.261, fgImpact: 0.576, ftImpact: 0, to: 0.243 } },
          { name: "Jared McCain", min: 29, pts: 20, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 17, ftm: 4, fta: 5, composite: -0.82, zScores: { pts: 1.111, reb: -0.637, ast: 0.094, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: -0.555, ftImpact: -0.097, to: 0.243 } },
          { name: "Ajay Mitchell", min: 22, pts: 17, reb: 3, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 17, ftm: 3, fta: 5, composite: -2.99, zScores: { pts: 0.758, reb: -0.346, ast: 0.094, stl: 1.162, blk: -0.514, tpm: 0.32, fgImpact: -1.275, ftImpact: -2.037, to: -1.149 } },
          { name: "Brooks Barnhizer", min: 19, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: -2.12, zScores: { pts: -0.3, reb: -0.056, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.452, ftImpact: -0.097, to: 0.243 } },
          { name: "Nique Clifford", min: 26, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: 0.053, reb: -0.346, ast: -0.864, stl: 1.162, blk: -0.514, tpm: -0.261, fgImpact: -0.02, ftImpact: 0, to: 0.243 } },
          { name: "Josh Dix", min: 32, pts: 13, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.288, reb: 0.234, ast: 0.414, stl: -0.784, blk: -0.514, tpm: 0.901, fgImpact: 0.967, ftImpact: 0, to: 0.938 } },
          { name: "Bennett Stirtz", min: 32, pts: 21, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 4.49, zScores: { pts: 1.229, reb: -0.346, ast: 0.733, stl: -0.784, blk: -0.514, tpm: 2.064, fgImpact: 0.432, ftImpact: 0.737, to: 0.938 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 123,
        players: [
          { name: "Bobby Portis", min: 21, pts: 10, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -2.8, zScores: { pts: -0.065, reb: 1.104, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.082, ftImpact: -1.203, to: -0.453 } },
          { name: "Bam Adebayo", min: 37, pts: 24, reb: 15, ast: 12, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 8, fga: 11, ftm: 8, fta: 9, composite: 15.13, zScores: { pts: 1.581, reb: 3.134, ast: 2.968, stl: 1.162, blk: 2.677, tpm: -0.843, fgImpact: 2.139, ftImpact: 1.376, to: 0.938 } },
          { name: "Klay Thompson", min: 23, pts: 9, reb: 6, ast: 4, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: -0.182, reb: 0.524, ast: 0.414, stl: 0.189, blk: 1.081, tpm: 0.901, fgImpact: -0.802, ftImpact: 0, to: 0.243 } },
          { name: "Davion Mitchell", min: 34, pts: 14, reb: 4, ast: 3, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: -2.14, zScores: { pts: 0.406, reb: -0.056, ast: 0.094, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: 0.309, ftImpact: -0.466, to: -1.844 } },
          { name: "Pelle Larsson", min: 30, pts: 21, reb: 3, ast: 5, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 4.86, zScores: { pts: 1.229, reb: -0.346, ast: 0.733, stl: 2.136, blk: -0.514, tpm: 0.901, fgImpact: 1.872, ftImpact: 0, to: -1.149 } },
          { name: "Andrew Wiggins", min: 22, pts: 5, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.06, zScores: { pts: -0.653, reb: -0.637, ast: -0.544, stl: -0.784, blk: 1.081, tpm: -0.261, fgImpact: -0.206, ftImpact: 0, to: 0.938 } },
          { name: "Simone Fontecchio", min: 15, pts: 11, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: -0.44, zScores: { pts: 0.053, reb: -1.217, ast: -0.864, stl: -0.784, blk: 1.081, tpm: -0.261, fgImpact: 0.576, ftImpact: 0.737, to: 0.243 } },
          { name: "Myron Gardner", min: 11, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.77, reb: -0.927, ast: -0.864, stl: -0.784, blk: 1.081, tpm: -0.843, fgImpact: -0.206, ftImpact: 0, to: 0.938 } },
          { name: "Nikola Jovic", min: 19, pts: 15, reb: 8, ast: 3, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 4.47, zScores: { pts: 0.523, reb: 1.104, ast: 0.094, stl: 0.189, blk: 1.081, tpm: 0.901, fgImpact: 0.247, ftImpact: 1.474, to: -1.149 } },
          { name: "Ryan Conwell", min: 29, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -0.065, reb: -0.927, ast: -0.544, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: 0.576, ftImpact: 0, to: 0.243 } }
        ]
      }
    },
      {
      id: "401910031",
      line: "Orlando Magic 96 @ Washington Wizards 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 96,
        players: [
          { name: "Franz Wagner", min: 32, pts: 16, reb: 8, ast: 6, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 18, ftm: 2, fta: 2, composite: 2, zScores: { pts: 0.641, reb: 1.104, ast: 1.052, stl: 1.162, blk: -0.514, tpm: -0.843, fgImpact: -0.884, ftImpact: 0.737, to: -0.453 } },
          { name: "Wendell Carter Jr.", min: 26, pts: 9, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: -0.182, reb: 0.524, ast: 0.094, stl: 0.189, blk: 1.081, tpm: -0.261, fgImpact: 0.905, ftImpact: 0, to: -0.453 } },
          { name: "Desmond Bane", min: 33, pts: 17, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 1.12, zScores: { pts: 0.758, reb: -0.927, ast: 0.733, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: 0.432, ftImpact: 0, to: -0.453 } },
          { name: "Jalen Suggs", min: 22, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 11, ftm: 5, fta: 5, composite: -2, zScores: { pts: -0.182, reb: -0.056, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -2.18, ftImpact: 1.842, to: 0.938 } },
          { name: "Anthony Black", min: 35, pts: 14, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 2.01, zScores: { pts: 0.406, reb: 0.234, ast: -0.225, stl: 1.162, blk: -0.514, tpm: 0.32, fgImpact: -0.349, ftImpact: 0.737, to: 0.243 } },
          { name: "Jamal Cain", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.005, reb: -0.927, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.062, ftImpact: 0, to: 0.938 } },
          { name: "Tristan da Silva", min: 27, pts: 18, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 1.86, zScores: { pts: 0.876, reb: -0.346, ast: -0.864, stl: -0.784, blk: -0.514, tpm: 1.483, fgImpact: 1.028, ftImpact: 0.737, to: 0.243 } },
          { name: "Nikola Vucevic", min: 17, pts: 5, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.653, reb: -0.346, ast: 0.094, stl: 1.162, blk: -0.514, tpm: -0.261, fgImpact: -0.535, ftImpact: 0, to: 0.938 } },
          { name: "Goga Bitadze", min: 15, pts: 1, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.53, zScores: { pts: -1.123, reb: -0.056, ast: -0.544, stl: -0.784, blk: 1.081, tpm: -0.843, fgImpact: 0, ftImpact: -1.203, to: 0.938 } },
          { name: "Jevon Carter", min: 14, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.888, reb: -0.637, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.925, ftImpact: 0, to: 0.938 } },
          { name: "Alex Morales", min: 5, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.24, reb: -0.927, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.329, ftImpact: 0, to: 0.938 } },
          { name: "Jase Richardson", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.005, reb: -0.927, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.267, ftImpact: 0, to: 0.938 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 116,
        players: [
          { name: "Anthony Davis", min: 33, pts: 22, reb: 7, ast: 1, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 8, fga: 13, ftm: 4, fta: 4, composite: 6.68, zScores: { pts: 1.346, reb: 0.814, ast: -0.544, stl: 1.162, blk: 1.081, tpm: 0.32, fgImpact: 1.481, ftImpact: 1.474, to: -0.453 } },
          { name: "AJ Dybantsa", min: 33, pts: 16, reb: 8, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 8, fta: 11, composite: -1, zScores: { pts: 0.641, reb: 1.104, ast: 1.052, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.411, ftImpact: -1.766, to: -0.453 } },
          { name: "Kyshawn George", min: 36, pts: 24, reb: 3, ast: 4, stl: 0, blk: 1, to: 2, tpm: 6, fgm: 9, fga: 17, ftm: 0, fta: 1, composite: 3.45, zScores: { pts: 1.581, reb: -0.346, ast: 0.414, stl: -0.784, blk: 1.081, tpm: 2.645, fgImpact: 0.885, ftImpact: -1.571, to: -0.453 } },
          { name: "Alex Sarr", min: 26, pts: 10, reb: 9, ast: 2, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 5.86, zScores: { pts: -0.065, reb: 1.394, ast: -0.225, stl: 1.162, blk: 1.081, tpm: 0.32, fgImpact: 0.514, ftImpact: 0.737, to: 0.938 } },
          { name: "Trae Young", min: 28, pts: 11, reb: 4, ast: 11, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 1.68, zScores: { pts: 0.053, reb: -0.056, ast: 2.649, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: -1.131, ftImpact: 0.737, to: -1.149 } },
          { name: "Khris Middleton", min: 20, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.535, reb: -0.637, ast: -0.225, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: 0.123, ftImpact: 0, to: 0.938 } },
          { name: "Anthony Gill", min: 3, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.24, reb: -0.637, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: 0, to: 0.938 } },
          { name: "Deandre Ayton", min: 5, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.24, reb: -0.637, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: 0, to: 0.938 } },
          { name: "Tre Mann", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.24, reb: -1.217, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: 0, to: 0.938 } },
          { name: "Bub Carrington", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.24, reb: -1.217, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: 0, to: 0.938 } },
          { name: "Bilal Coulibaly", min: 25, pts: 12, reb: 3, ast: 1, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: 0.17, reb: -0.346, ast: -0.544, stl: -0.784, blk: 1.081, tpm: 1.483, fgImpact: 0.576, ftImpact: 0, to: -1.149 } },
          { name: "Will Riley", min: 9, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.77, reb: -0.346, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.123, ftImpact: 0, to: 0.938 } },
          { name: "Tre Johnson", min: 15, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.37, zScores: { pts: 0.053, reb: -0.637, ast: -0.864, stl: -0.784, blk: -0.514, tpm: 0.901, fgImpact: 1.234, ftImpact: 0, to: 0.243 } }
        ]
      }
    },
      {
      id: "401910032",
      line: "Denver Nuggets 151 @ Chicago Bulls 145 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 151,
        players: [
          { name: "Aaron Gordon", min: 33, pts: 18, reb: 8, ast: 5, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 8, fga: 19, ftm: 1, fta: 1, composite: 4.81, zScores: { pts: 0.876, reb: 1.104, ast: 0.733, stl: 1.162, blk: 1.081, tpm: -0.261, fgImpact: -0.493, ftImpact: 0.368, to: 0.243 } },
          { name: "Cameron Johnson", min: 36, pts: 16, reb: 2, ast: 5, stl: 2, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 3.08, zScores: { pts: 0.641, reb: -0.637, ast: 0.733, stl: 1.162, blk: -0.514, tpm: 1.483, fgImpact: 1.357, ftImpact: 0, to: -1.149 } },
          { name: "Nikola Jokic", min: 42, pts: 37, reb: 18, ast: 11, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 14, fga: 22, ftm: 8, fta: 10, composite: 12.27, zScores: { pts: 3.11, reb: 4.004, ast: 2.649, stl: 0.189, blk: 1.081, tpm: -0.261, fgImpact: 2.838, ftImpact: -0.195, to: -1.149 } },
          { name: "Jamal Murray", min: 45, pts: 45, reb: 5, ast: 7, stl: 3, blk: 2, to: 2, tpm: 6, fgm: 13, fga: 22, ftm: 13, fta: 14, composite: 18, zScores: { pts: 4.05, reb: 0.234, ast: 1.372, stl: 2.136, blk: 2.677, tpm: 2.645, fgImpact: 2.119, ftImpact: 3.218, to: -0.453 } },
          { name: "Christian Braun", min: 38, pts: 21, reb: 8, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 5.13, zScores: { pts: 1.229, reb: 1.104, ast: 0.094, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: 1.152, ftImpact: 0.737, to: 0.243 } },
          { name: "Marvin Bagley III", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.005, reb: -0.637, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.267, ftImpact: 0, to: 0.938 } },
          { name: "Spencer Jones", min: 20, pts: 0, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -1.24, reb: -0.056, ast: -0.864, stl: -0.784, blk: 2.677, tpm: -0.843, fgImpact: -0.329, ftImpact: 0, to: 0.243 } },
          { name: "Trevon Brazile", min: 15, pts: 8, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.3, reb: -1.217, ast: -0.864, stl: -0.784, blk: 1.081, tpm: 0.32, fgImpact: 0.514, ftImpact: 0, to: 0.938 } },
          { name: "DeMar DeRozan", min: 18, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -6.19, zScores: { pts: -0.77, reb: -1.217, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.925, ftImpact: -0.834, to: 0.243 } },
          { name: "Tyus Jones", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.24, reb: -1.217, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.658, ftImpact: 0, to: 0.938 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 145,
        players: [
          { name: "Jalen Smith", min: 34, pts: 26, reb: 4, ast: 1, stl: 2, blk: 2, to: 1, tpm: 6, fgm: 10, fga: 14, ftm: 0, fta: 0, composite: 10.53, zScores: { pts: 1.816, reb: -0.056, ast: -0.544, stl: 1.162, blk: 2.677, tpm: 2.645, fgImpact: 2.591, ftImpact: 0, to: 0.243 } },
          { name: "Isaac Okoro", min: 42, pts: 11, reb: 1, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: -0.86, zScores: { pts: 0.053, reb: -0.927, ast: -0.225, stl: 0.189, blk: 1.081, tpm: 0.32, fgImpact: -1.131, ftImpact: -0.466, to: 0.243 } },
          { name: "Matas Buzelis", min: 38, pts: 21, reb: 5, ast: 3, stl: 0, blk: 2, to: 1, tpm: 4, fgm: 7, fga: 17, ftm: 3, fta: 4, composite: 4.15, zScores: { pts: 1.229, reb: 0.234, ast: 0.094, stl: -0.784, blk: 2.677, tpm: 1.483, fgImpact: -0.555, ftImpact: -0.466, to: 0.243 } },
          { name: "Buddy Hield", min: 40, pts: 33, reb: 7, ast: 6, stl: 1, blk: 0, to: 3, tpm: 7, fgm: 13, fga: 19, ftm: 0, fta: 0, composite: 9.36, zScores: { pts: 2.639, reb: 0.814, ast: 1.052, stl: 0.189, blk: -0.514, tpm: 3.227, fgImpact: 3.106, ftImpact: 0, to: -1.149 } },
          { name: "Josh Giddey", min: 41, pts: 23, reb: 14, ast: 22, stl: 0, blk: 1, to: 5, tpm: 2, fgm: 10, fga: 17, ftm: 1, fta: 2, composite: 8.95, zScores: { pts: 1.464, reb: 2.844, ast: 6.162, stl: -0.784, blk: 1.081, tpm: 0.32, fgImpact: 1.604, ftImpact: -1.203, to: -2.54 } },
          { name: "Zach Collins", min: 17, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.653, reb: -0.927, ast: -0.864, stl: -0.784, blk: 1.081, tpm: -0.261, fgImpact: 0.123, ftImpact: 0, to: -0.453 } },
          { name: "Patrick Williams", min: 16, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3.68, zScores: { pts: -1.005, reb: -0.637, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.987, ftImpact: 0.737, to: 0.243 } },
          { name: "Noa Essengue", min: 11, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.8, zScores: { pts: -0.182, reb: -0.056, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: 0.185, ftImpact: 0.737, to: 0.938 } },
          { name: "Tre Jones", min: 12, pts: 9, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 5, fta: 6, composite: -1.21, zScores: { pts: -0.182, reb: -0.637, ast: 0.414, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.123, ftImpact: 0.271, to: 0.938 } },
          { name: "Jordan Hawkins", min: 14, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.535, reb: -0.927, ast: -0.544, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: -0.535, ftImpact: 0, to: 0.938 } }
        ]
      }
    },
      {
      id: "401910033",
      line: "Dallas Mavericks 116 @ Utah Jazz 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 116,
        players: [
          { name: "Caleb Martin", min: 29, pts: 13, reb: 6, ast: 4, stl: 4, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 6.3, zScores: { pts: 0.288, reb: 0.524, ast: 0.414, stl: 3.109, blk: -0.514, tpm: 0.901, fgImpact: 0.638, ftImpact: 0, to: 0.938 } },
          { name: "Daniel Gafford", min: 28, pts: 10, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2, zScores: { pts: -0.065, reb: -0.056, ast: 0.414, stl: 1.162, blk: -0.514, tpm: -0.843, fgImpact: 0.967, ftImpact: 0, to: 0.938 } },
          { name: "Cooper Flagg", min: 31, pts: 28, reb: 3, ast: 4, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 8, fga: 17, ftm: 9, fta: 10, composite: 2.07, zScores: { pts: 2.052, reb: -0.346, ast: 0.414, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: 0.165, ftImpact: 1.745, to: -2.54 } },
          { name: "Zaccharie Risacher", min: 28, pts: 15, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 5, composite: -1.83, zScores: { pts: 0.523, reb: 1.104, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.699, ftImpact: -2.037, to: 0.243 } },
          { name: "Kyrie Irving", min: 27, pts: 16, reb: 1, ast: 8, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: 0.641, reb: -0.927, ast: 1.691, stl: 0.189, blk: -0.514, tpm: 1.483, fgImpact: 0.041, ftImpact: 0, to: 0.243 } },
          { name: "Naji Marshall", min: 25, pts: 6, reb: 0, ast: 4, stl: 5, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 1, composite: 2.74, zScores: { pts: -0.535, reb: -1.217, ast: 0.414, stl: 4.082, blk: -0.514, tpm: -0.261, fgImpact: -0.535, ftImpact: 0.368, to: 0.938 } },
          { name: "Santi Aldama", min: 16, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.182, reb: -0.056, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: 0.247, ftImpact: 0, to: 0.243 } },
          { name: "Morez Johnson Jr.", min: 20, pts: 7, reb: 6, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: -0.417, reb: 0.524, ast: -0.225, stl: 1.162, blk: -0.514, tpm: -0.261, fgImpact: 0.843, ftImpact: 0, to: -0.453 } },
          { name: "Max Christie", min: 16, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.96, zScores: { pts: -0.888, reb: -0.637, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -0.925, ftImpact: 0, to: 0.938 } },
          { name: "Walter Clayton Jr.", min: 21, pts: 9, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -1.81, zScores: { pts: -0.182, reb: -1.217, ast: 0.094, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: -0.144, ftImpact: 0.368, to: 0.243 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 114,
        players: [
          { name: "Jaxson Hayes", min: 12, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 4, composite: -5.02, zScores: { pts: -0.3, reb: -0.346, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 1.172, ftImpact: -2.405, to: -0.453 } },
          { name: "Josh Green", min: 23, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -1.24, reb: -0.927, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.987, ftImpact: 0, to: 0.243 } },
          { name: "Keyonte George", min: 26, pts: 15, reb: 5, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 5, fta: 5, composite: 3.15, zScores: { pts: 0.523, reb: 0.234, ast: 1.372, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: -0.082, ftImpact: 1.842, to: 0.243 } },
          { name: "Ace Bailey", min: 33, pts: 16, reb: 5, ast: 2, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 1.85, zScores: { pts: 0.641, reb: 0.234, ast: -0.225, stl: 2.136, blk: -0.514, tpm: 0.901, fgImpact: 1.028, ftImpact: -1.203, to: -1.149 } },
          { name: "Darryn Peterson", min: 25, pts: 6, reb: 3, ast: 5, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -0.535, reb: -0.346, ast: 0.733, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.802, ftImpact: 0, to: -1.844 } },
          { name: "Kyle Filipowski", min: 9, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -5.91, zScores: { pts: -1.005, reb: -0.056, ast: 0.094, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.596, ftImpact: -3.142, to: 0.938 } },
          { name: "Brice Sensabaugh", min: 17, pts: 10, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.065, reb: -0.346, ast: -0.225, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: 0.905, ftImpact: 0, to: 0.243 } },
          { name: "Tony Bradley", min: 13, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.16, zScores: { pts: -1.123, reb: 0.234, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: -1.203, to: 0.938 } },
          { name: "Mo Bamba", min: 23, pts: 6, reb: 10, ast: 1, stl: 0, blk: 1, to: 5, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -3.87, zScores: { pts: -0.535, reb: 1.684, ast: -0.544, stl: -0.784, blk: 1.081, tpm: -0.843, fgImpact: 0.185, ftImpact: -1.571, to: -2.54 } },
          { name: "Svi Mykhailiuk", min: 32, pts: 39, reb: 5, ast: 3, stl: 0, blk: 0, to: 3, tpm: 10, fgm: 12, fga: 23, ftm: 5, fta: 5, composite: 9.11, zScores: { pts: 3.345, reb: 0.234, ast: 0.094, stl: -0.784, blk: -0.514, tpm: 4.971, fgImpact: 1.07, ftImpact: 1.842, to: -1.149 } },
          { name: "Josh Okogie", min: 14, pts: 1, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.83, zScores: { pts: -1.123, reb: -0.056, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.658, ftImpact: -1.203, to: 0.243 } },
          { name: "Isaiah Collier", min: 13, pts: 10, reb: 2, ast: 7, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 1.26, zScores: { pts: -0.065, reb: -0.637, ast: 1.372, stl: 0.189, blk: 1.081, tpm: -0.261, fgImpact: 1.234, ftImpact: -1.203, to: -0.453 } }
        ]
      }
    },
      {
      id: "401910034",
      line: "Indiana Pacers 106 @ New York Knicks 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 106,
        players: [
          { name: "Pascal Siakam", min: 33, pts: 25, reb: 6, ast: 1, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 22, ftm: 4, fta: 4, composite: 3.49, zScores: { pts: 1.699, reb: 0.524, ast: -0.544, stl: 1.162, blk: -0.514, tpm: 0.901, fgImpact: -0.761, ftImpact: 1.474, to: -0.453 } },
          { name: "Ivica Zubac", min: 31, pts: 10, reb: 14, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.065, reb: 2.844, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.02, ftImpact: 0, to: 0.243 } },
          { name: "Kelly Oubre Jr.", min: 27, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 7, fta: 9, composite: -2.28, zScores: { pts: 0.523, reb: 0.234, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.411, ftImpact: -0.563, to: 0.938 } },
          { name: "Andrew Nembhard", min: 32, pts: 16, reb: 2, ast: 8, stl: 0, blk: 0, to: 6, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 7, composite: -6.44, zScores: { pts: 0.641, reb: -0.637, ast: 1.691, stl: -0.784, blk: -0.514, tpm: 0.32, fgImpact: -0.678, ftImpact: -3.239, to: -3.236 } },
          { name: "Aaron Nesmith", min: 32, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 5, fta: 5, composite: -0.29, zScores: { pts: -0.182, reb: -0.637, ast: -0.225, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.864, ftImpact: 1.842, to: 0.938 } },
          { name: "Larry Nance Jr.", min: 11, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.653, reb: -0.346, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: 0.781, ftImpact: 0, to: 0.243 } },
          { name: "Obi Toppin", min: 22, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 3, composite: -2.45, zScores: { pts: -0.182, reb: 0.234, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.473, ftImpact: 1.105, to: -0.453 } },
          { name: "Jalen Slawson", min: 14, pts: 7, reb: 3, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 4.14, zScores: { pts: -0.417, reb: -0.346, ast: -0.864, stl: 0.189, blk: 4.272, tpm: -0.843, fgImpact: 0.843, ftImpact: 0.368, to: 0.938 } },
          { name: "Jarace Walker", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.24, reb: -1.217, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0, ftImpact: 0, to: 0.938 } },
          { name: "Jay Huff", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.005, reb: -1.217, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.062, ftImpact: 0, to: 0.938 } },
          { name: "Quenton Jackson", min: 17, pts: 2, reb: 1, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: -1.005, reb: -0.927, ast: 0.094, stl: 1.162, blk: -0.514, tpm: -0.843, fgImpact: -0.658, ftImpact: 0.737, to: 0.938 } },
          { name: "Braden Smith", min: 18, pts: 6, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.06, zScores: { pts: -0.535, reb: -0.927, ast: 0.414, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.452, ftImpact: 0.737, to: 0.938 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 113,
        players: [
          { name: "Karl-Anthony Towns", min: 29, pts: 30, reb: 13, ast: 5, stl: 3, blk: 2, to: 1, tpm: 4, fgm: 9, fga: 14, ftm: 8, fta: 12, composite: 10.65, zScores: { pts: 2.287, reb: 2.554, ast: 0.733, stl: 2.136, blk: 2.677, tpm: 1.483, fgImpact: 1.872, ftImpact: -3.337, to: 0.243 } },
          { name: "Josh Hart", min: 39, pts: 10, reb: 11, ast: 10, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: -0.065, reb: 1.974, ast: 2.33, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: -0.02, ftImpact: 0, to: -1.149 } },
          { name: "Mikal Bridges", min: 31, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.3, reb: -0.346, ast: -0.544, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: -1.789, ftImpact: 0, to: -0.453 } },
          { name: "Landry Shamet", min: 32, pts: 17, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 1.83, zScores: { pts: 0.758, reb: -0.637, ast: 0.094, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: 0.103, ftImpact: 0, to: 0.938 } },
          { name: "Jalen Brunson", min: 32, pts: 22, reb: 3, ast: 7, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 18, ftm: 5, fta: 7, composite: -1.52, zScores: { pts: 1.346, reb: -0.346, ast: 1.372, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -0.164, ftImpact: -1.3, to: -1.844 } },
          { name: "Pacome Dadiet", min: 17, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -0.653, reb: -0.637, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.206, ftImpact: 0, to: -0.453 } },
          { name: "Mohamed Diawara", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.24, reb: -0.637, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.658, ftImpact: 0, to: 0.938 } },
          { name: "Andre Drummond", min: 19, pts: 2, reb: 10, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -1.005, reb: 1.684, ast: -0.544, stl: -0.784, blk: 1.081, tpm: -0.843, fgImpact: -0.267, ftImpact: 0, to: -1.149 } },
          { name: "Jose Alvarado", min: 22, pts: 11, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.24, zScores: { pts: 0.053, reb: -0.927, ast: 0.094, stl: -0.784, blk: 1.081, tpm: 0.901, fgImpact: 0.576, ftImpact: 0, to: 0.243 } },
          { name: "Tyler Kolek", min: 11, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -1.23, zScores: { pts: -0.3, reb: -0.346, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.206, ftImpact: 1.105, to: 0.938 } }
        ]
      }
    },
      {
      id: "401910035",
      line: "Boston Celtics 87 @ Golden State Warriors 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 87,
        players: [
          { name: "Jayson Tatum", min: 38, pts: 27, reb: 10, ast: 6, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 8, fga: 20, ftm: 7, fta: 8, composite: 4.17, zScores: { pts: 1.934, reb: 1.684, ast: 1.052, stl: 0.189, blk: -0.514, tpm: 1.483, fgImpact: -0.822, ftImpact: 1.008, to: -1.844 } },
          { name: "Sam Hauser", min: 22, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -0.888, reb: -0.927, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -1.583, ftImpact: 0, to: 0.938 } },
          { name: "Neemias Queta", min: 30, pts: 6, reb: 10, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.535, reb: 1.684, ast: 0.414, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 0.843, ftImpact: 0, to: -1.149 } },
          { name: "Derrick White", min: 32, pts: 14, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 21, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: 0.406, reb: -0.346, ast: 0.733, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: -2.591, ftImpact: 0, to: 0.243 } },
          { name: "Hugo Gonzalez", min: 22, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.535, reb: -0.637, ast: -0.864, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: -0.535, ftImpact: 0, to: 0.243 } },
          { name: "Chris Cenac Jr.", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.24, reb: -0.637, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.329, ftImpact: 0, to: 0.243 } },
          { name: "Luka Garza", min: 17, pts: 10, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 4, composite: -3.76, zScores: { pts: -0.065, reb: 0.234, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: 1.234, ftImpact: -2.405, to: 0.243 } },
          { name: "Mike Conley", min: 16, pts: 6, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.535, reb: -0.637, ast: 0.414, stl: 0.189, blk: -0.514, tpm: 0.32, fgImpact: -0.206, ftImpact: 0, to: 0.938 } },
          { name: "Payton Pritchard", min: 28, pts: 5, reb: 1, ast: 4, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: -0.653, reb: -0.927, ast: 0.414, stl: 2.136, blk: 1.081, tpm: -0.261, fgImpact: -1.193, ftImpact: 0, to: -1.149 } },
          { name: "Ron Harper Jr.", min: 6, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.653, reb: -0.927, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: 0.452, ftImpact: 0, to: 0.938 } },
          { name: "Baylor Scheierman", min: 15, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.888, reb: -0.056, ast: -0.544, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: 0.062, ftImpact: 0, to: 0.938 } },
          { name: "Jordan Walsh", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.005, reb: -1.217, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: 0.391, ftImpact: 0, to: 0.938 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 88,
        players: [
          { name: "Draymond Green", min: 27, pts: 9, reb: 6, ast: 3, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: -0.182, reb: 0.524, ast: 0.094, stl: -0.784, blk: -0.514, tpm: 0.901, fgImpact: -0.144, ftImpact: 0, to: -1.149 } },
          { name: "Yaxel Lendeborg", min: 34, pts: 12, reb: 8, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -3.22, zScores: { pts: 0.17, reb: 1.104, ast: 0.094, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.678, ftImpact: -1.203, to: -1.149 } },
          { name: "Charles Bassey", min: 26, pts: 13, reb: 9, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 3.61, zScores: { pts: 0.288, reb: 1.394, ast: 0.094, stl: 2.136, blk: -0.514, tpm: -0.843, fgImpact: 2.015, ftImpact: -1.203, to: 0.243 } },
          { name: "De'Anthony Melton", min: 27, pts: 2, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 2, composite: -2.19, zScores: { pts: -1.005, reb: -0.346, ast: 1.372, stl: 1.162, blk: -0.514, tpm: -0.843, fgImpact: -2.303, ftImpact: 0.737, to: -0.453 } },
          { name: "Brandin Podziemski", min: 38, pts: 18, reb: 7, ast: 2, stl: 0, blk: 0, to: 6, tpm: 4, fgm: 5, fga: 14, ftm: 4, fta: 4, composite: -1.12, zScores: { pts: 0.876, reb: 0.814, ast: -0.225, stl: -0.784, blk: -0.514, tpm: 1.483, fgImpact: -1.007, ftImpact: 1.474, to: -3.236 } },
          { name: "Georges Niang", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.22, zScores: { pts: -1.24, reb: -0.927, ast: -0.864, stl: -0.784, blk: -0.514, tpm: -0.843, fgImpact: -0.987, ftImpact: 0, to: 0.938 } },
          { name: "Gui Santos", min: 23, pts: 13, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: 0.288, reb: 0.234, ast: 0.094, stl: 0.189, blk: -0.514, tpm: 0.901, fgImpact: 0.967, ftImpact: 0, to: 0.243 } },
          { name: "Al Horford", min: 18, pts: 7, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.417, reb: -0.346, ast: -0.225, stl: -0.784, blk: 1.081, tpm: -0.261, fgImpact: -0.802, ftImpact: 0, to: 0.938 } },
          { name: "Gary Payton II", min: 13, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.3, reb: -0.927, ast: -0.864, stl: 0.189, blk: -0.514, tpm: -0.843, fgImpact: 1.234, ftImpact: 0, to: 0.243 } },
          { name: "LJ Cryer", min: 11, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.888, reb: -1.217, ast: -0.225, stl: -0.784, blk: -0.514, tpm: -0.261, fgImpact: -0.267, ftImpact: 0, to: 0.938 } },
          { name: "Will Richard", min: 17, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -0.888, reb: -0.637, ast: -0.225, stl: 0.189, blk: -0.514, tpm: -0.261, fgImpact: -1.583, ftImpact: 0, to: -0.453 } }
        ]
      }
    }
    ]
  },
    "2026-11-23": {
    games: [
      {
      id: "401910036",
      line: "Memphis Grizzlies 117 @ Charlotte Hornets 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 117,
        players: [
          { name: "Kris Murray", min: 32, pts: 9, reb: 3, ast: 1, stl: 4, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.76, zScores: { pts: -0.15, reb: -0.274, ast: -0.584, stl: 3.609, blk: 0.64, tpm: -0.144, fgImpact: 0.829, ftImpact: 0, to: 0.836 } },
          { name: "Cedric Coward", min: 30, pts: 16, reb: 9, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 0.71, zScores: { pts: 0.674, reb: 1.624, ast: 0.228, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.707, ftImpact: 1.243, to: -1.361 } },
          { name: "Jaylen Wells", min: 20, pts: 8, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.268, reb: -0.591, ast: -0.99, stl: -0.741, blk: 0.64, tpm: 0.52, fgImpact: 0.459, ftImpact: 0, to: 0.104 } },
          { name: "Zach Edey", min: 23, pts: 8, reb: 11, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 1.6, zScores: { pts: -0.268, reb: 2.257, ast: -0.584, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: 1.109, ftImpact: 0.621, to: -0.629 } },
          { name: "Ty Jerome", min: 29, pts: 29, reb: 4, ast: 3, stl: 2, blk: 0, to: 5, tpm: 7, fgm: 10, fga: 21, ftm: 2, fta: 2, composite: 5.14, zScores: { pts: 2.203, reb: 0.042, ast: 0.228, stl: 1.434, blk: -0.527, tpm: 3.841, fgImpact: 0.122, ftImpact: 0.621, to: -2.825 } },
          { name: "Olivier-Maxence Prosper", min: 19, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -2.78, zScores: { pts: -0.503, reb: -0.274, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.28, ftImpact: 1.243, to: 0.104 } },
          { name: "Taylor Hendricks", min: 24, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -0.856, reb: 0.042, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -0.931, ftImpact: 0, to: 0.104 } },
          { name: "Isaiah Stewart", min: 21, pts: 11, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: 0.085, reb: 0.042, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.549, ftImpact: 0, to: 0.104 } },
          { name: "Quinten Post", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Cam Spencer", min: 21, pts: 24, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 11, fta: 11, composite: 6.38, zScores: { pts: 1.615, reb: -0.907, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 1.184, fgImpact: 1.199, ftImpact: 3.417, to: 0.104 } },
          { name: "Javon Small", min: 19, pts: 3, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 1, composite: -2.24, zScores: { pts: -0.856, reb: -0.274, ast: 1.041, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -1.581, ftImpact: 0.311, to: 0.104 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 111,
        players: [
          { name: "Moussa Diabate", min: 35, pts: 10, reb: 10, ast: 3, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 6.7, zScores: { pts: -0.032, reb: 1.94, ast: 0.228, stl: 1.434, blk: 1.807, tpm: -0.808, fgImpact: 0.784, ftImpact: 1.243, to: 0.104 } },
          { name: "Brandon Miller", min: 35, pts: 20, reb: 3, ast: 5, stl: 0, blk: 3, to: 5, tpm: 4, fgm: 6, fga: 19, ftm: 4, fta: 4, composite: 2.4, zScores: { pts: 1.144, reb: -0.274, ast: 1.041, stl: -0.741, blk: 2.974, tpm: 1.848, fgImpact: -2.007, ftImpact: 1.243, to: -2.825 } },
          { name: "Naz Reid", min: 38, pts: 24, reb: 6, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 25, ftm: 5, fta: 6, composite: 1.69, zScores: { pts: 1.615, reb: 0.675, ast: 0.228, stl: 1.434, blk: -0.527, tpm: 1.184, fgImpact: -2.568, ftImpact: 0.279, to: -0.629 } },
          { name: "Coby White", min: 28, pts: 21, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 5, fgm: 7, fga: 18, ftm: 2, fta: 2, composite: 2.23, zScores: { pts: 1.262, reb: -0.274, ast: -0.178, stl: -0.741, blk: 0.64, tpm: 2.513, fgImpact: -0.987, ftImpact: 0.621, to: -0.629 } },
          { name: "Sion James", min: 28, pts: 5, reb: 4, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -0.62, reb: 0.042, ast: 0.634, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: -0.561, ftImpact: 0, to: 0.104 } },
          { name: "Royce O'Neale", min: 13, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.67, zScores: { pts: -1.209, reb: -0.907, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.104 } },
          { name: "Tidjane Salaun", min: 17, pts: 0, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -1.209, reb: 0.358, ast: -0.584, stl: 1.434, blk: 0.64, tpm: -0.808, fgImpact: -0.65, ftImpact: 0, to: 0.836 } },
          { name: "Hannes Steinbach", min: 4, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.82, zScores: { pts: -0.856, reb: -0.907, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0.045, ftImpact: -0.964, to: 0.836 } },
          { name: "Ryan Kalkbrenner", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.209, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Christian Anderson", min: 25, pts: 25, reb: 2, ast: 3, stl: 1, blk: 1, to: 1, tpm: 6, fgm: 9, fga: 12, ftm: 1, fta: 1, composite: 8.3, zScores: { pts: 1.732, reb: -0.591, ast: 0.228, stl: 0.346, blk: 0.64, tpm: 3.177, fgImpact: 2.353, ftImpact: 0.311, to: 0.104 } },
          { name: "Liam McNeeley", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.856, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -0.605, ftImpact: 0, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910037",
      line: "Portland Trail Blazers 128 @ Philadelphia 76ers 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 128,
        players: [
          { name: "Toumani Camara", min: 29, pts: 5, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.62, reb: 0.358, ast: 0.228, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -1.211, ftImpact: 0, to: 0.104 } },
          { name: "Deni Avdija", min: 30, pts: 31, reb: 3, ast: 7, stl: 1, blk: 0, to: 5, tpm: 5, fgm: 12, fga: 19, ftm: 2, fta: 5, composite: 2.48, zScores: { pts: 2.438, reb: -0.274, ast: 1.853, stl: 0.346, blk: -0.527, tpm: 2.513, fgImpact: 2.162, ftImpact: -3.202, to: -2.825 } },
          { name: "Donovan Clingan", min: 29, pts: 15, reb: 18, ast: 5, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 0, fta: 2, composite: 6.81, zScores: { pts: 0.556, reb: 4.471, ast: 1.041, stl: -0.741, blk: 1.807, tpm: -0.144, fgImpact: 2.264, ftImpact: -2.549, to: 0.104 } },
          { name: "Damian Lillard", min: 29, pts: 18, reb: 3, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 15, ftm: 9, fta: 9, composite: 2.89, zScores: { pts: 0.909, reb: -0.274, ast: 1.041, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: -2.097, ftImpact: 2.796, to: 0.836 } },
          { name: "Sidy Cissoko", min: 24, pts: 5, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -2.83, zScores: { pts: -0.62, reb: 0.042, ast: -0.99, stl: 0.346, blk: 0.64, tpm: -0.144, fgImpact: -0.28, ftImpact: -1.928, to: 0.104 } },
          { name: "John Tonje", min: 3, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.973, reb: -1.223, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.37, ftImpact: 0, to: 0.836 } },
          { name: "Robert Williams III", min: 16, pts: 6, reb: 6, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 2.04, zScores: { pts: -0.503, reb: 0.675, ast: -0.584, stl: -0.741, blk: 1.807, tpm: -0.808, fgImpact: 0.74, ftImpact: 0.621, to: 0.836 } },
          { name: "Micah Potter", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Branden Carlson", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -7.97, zScores: { pts: -1.209, reb: -0.274, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.975, ftImpact: -2.549, to: 0.104 } },
          { name: "Yang Hansen", min: 3, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.973, reb: -1.223, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.37, ftImpact: 0, to: 0.836 } },
          { name: "Jrue Holiday", min: 28, pts: 18, reb: 2, ast: 5, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 4.12, zScores: { pts: 0.909, reb: -0.591, ast: 1.041, stl: 1.434, blk: -0.527, tpm: 1.848, fgImpact: 0.638, ftImpact: 0, to: -0.629 } },
          { name: "Scoot Henderson", min: 26, pts: 17, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 2.82, zScores: { pts: 0.791, reb: -0.274, ast: 0.228, stl: -0.741, blk: 0.64, tpm: 1.184, fgImpact: 0.268, ftImpact: 0.621, to: 0.104 } },
          { name: "Jayson Kent", min: 14, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.15, reb: -0.591, ast: -0.584, stl: -0.741, blk: -0.527, tpm: 1.184, fgImpact: 0.459, ftImpact: 0, to: 0.836 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 111,
        players: [
          { name: "LeBron James", min: 30, pts: 23, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 13, ftm: 3, fta: 4, composite: 4.08, zScores: { pts: 1.497, reb: 0.675, ast: 0.228, stl: -0.741, blk: -0.527, tpm: 1.848, fgImpact: 1.333, ftImpact: -0.342, to: 0.104 } },
          { name: "Jabari Walker", min: 20, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 5, composite: -0.55, zScores: { pts: -0.032, reb: 0.358, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.516, ftImpact: -0.032, to: 0.836 } },
          { name: "Jaylen Brown", min: 29, pts: 20, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 14, ftm: 3, fta: 4, composite: 3.45, zScores: { pts: 1.144, reb: -0.591, ast: 0.634, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: 1.008, ftImpact: -0.342, to: 0.836 } },
          { name: "Tyrese Maxey", min: 35, pts: 22, reb: 2, ast: 5, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 16, ftm: 6, fta: 6, composite: 1.25, zScores: { pts: 1.379, reb: -0.591, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: -0.337, ftImpact: 1.864, to: -1.361 } },
          { name: "VJ Edgecombe", min: 35, pts: 12, reb: 7, ast: 7, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: 2.66, zScores: { pts: 0.203, reb: 0.991, ast: 1.853, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: -0.101, ftImpact: 0.311, to: -1.361 } },
          { name: "Dean Wade", min: 28, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -5.45, zScores: { pts: -0.973, reb: -0.591, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.625, ftImpact: 0.621, to: -0.629 } },
          { name: "Justin Edwards", min: 3, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.62, reb: -0.907, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.74, ftImpact: 0, to: 0.836 } },
          { name: "Dominick Barlow", min: 16, pts: 6, reb: 2, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.23, zScores: { pts: -0.503, reb: -0.591, ast: -0.99, stl: 0.346, blk: 1.807, tpm: -0.808, fgImpact: 0.134, ftImpact: 0, to: 0.836 } },
          { name: "Adem Bona", min: 5, pts: 4, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.738, reb: -0.591, ast: -0.99, stl: 0.346, blk: 0.64, tpm: -0.808, fgImpact: 0.415, ftImpact: 0, to: 0.836 } },
          { name: "Kentavious Caldwell-Pope", min: 17, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.973, reb: -0.274, ast: -0.584, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: -0.931, ftImpact: 0, to: 0.836 } },
          { name: "Anfernee Simons", min: 18, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -5.55, zScores: { pts: -0.856, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.28, ftImpact: -0.964, to: 0.836 } },
          { name: "Labaron Philon Jr.", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -0.973, reb: -0.907, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.37, ftImpact: 0, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910038",
      line: "Oklahoma City Thunder 120 @ Indiana Pacers 125 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 120,
        players: [
          { name: "Isaiah Hartenstein", min: 30, pts: 18, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 4, fta: 4, composite: 4.16, zScores: { pts: 0.909, reb: 1.624, ast: 0.228, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: 0.963, ftImpact: 1.243, to: 0.104 } },
          { name: "Shai Gilgeous-Alexander", min: 38, pts: 38, reb: 5, ast: 7, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 13, fga: 30, ftm: 8, fta: 10, composite: 5.81, zScores: { pts: 3.262, reb: 0.358, ast: 1.853, stl: -0.741, blk: 0.64, tpm: 1.848, fgImpact: -0.719, ftImpact: -0.064, to: -0.629 } },
          { name: "Micah Peavy", min: 24, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.03, zScores: { pts: -0.385, reb: -0.274, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -0.236, ftImpact: 0.621, to: 0.836 } },
          { name: "Jared McCain", min: 36, pts: 13, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.321, reb: 0.358, ast: -0.99, stl: 0.346, blk: 0.64, tpm: -0.144, fgImpact: -0.707, ftImpact: 0, to: 0.104 } },
          { name: "Ajay Mitchell", min: 35, pts: 12, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: -0.59, zScores: { pts: 0.203, reb: 0.042, ast: 0.228, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: -1.772, ftImpact: 0.621, to: 0.836 } },
          { name: "Brooks Barnhizer", min: 9, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: -0.9, zScores: { pts: -0.385, reb: 0.042, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.74, ftImpact: 0.932, to: 0.836 } },
          { name: "Kenrich Williams", min: 26, pts: 20, reb: 9, ast: 2, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 7.59, zScores: { pts: 1.144, reb: 1.624, ast: -0.178, stl: 0.346, blk: 0.64, tpm: 1.848, fgImpact: 1.333, ftImpact: 0, to: 0.836 } },
          { name: "Nique Clifford", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.31, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.65, ftImpact: 0, to: 0.836 } },
          { name: "Josh Dix", min: 16, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.209, reb: -0.907, ast: -0.584, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.975, ftImpact: 0, to: 0.836 } },
          { name: "Bennett Stirtz", min: 19, pts: 5, reb: 9, ast: 3, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.11, zScores: { pts: -0.62, reb: 1.624, ast: 0.228, stl: 0.346, blk: 1.807, tpm: -0.144, fgImpact: -0.236, ftImpact: 0, to: 0.104 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 125,
        players: [
          { name: "Pascal Siakam", min: 35, pts: 20, reb: 8, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 3.25, zScores: { pts: 1.144, reb: 1.307, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 0.403, ftImpact: 0, to: 0.104 } },
          { name: "Ivica Zubac", min: 26, pts: 14, reb: 15, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 1.97, zScores: { pts: 0.438, reb: 3.522, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.057, ftImpact: 0.621, to: 0.104 } },
          { name: "Kelly Oubre Jr.", min: 28, pts: 20, reb: 4, ast: 2, stl: 0, blk: 2, to: 2, tpm: 4, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 4.63, zScores: { pts: 1.144, reb: 0.042, ast: -0.178, stl: -0.741, blk: 1.807, tpm: 1.848, fgImpact: 1.333, ftImpact: 0, to: -0.629 } },
          { name: "Andrew Nembhard", min: 38, pts: 15, reb: 2, ast: 6, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 1, fta: 2, composite: 1.27, zScores: { pts: 0.556, reb: -0.591, ast: 1.447, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: -0.707, ftImpact: -0.964, to: 0.104 } },
          { name: "Braden Smith", min: 24, pts: 6, reb: 2, ast: 6, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -1.31, zScores: { pts: -0.503, reb: -0.591, ast: 1.447, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: -1.211, ftImpact: -0.964, to: 0.836 } },
          { name: "Larry Nance Jr.", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Obi Toppin", min: 24, pts: 17, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 14, ftm: 3, fta: 3, composite: 1.27, zScores: { pts: 0.791, reb: 0.675, ast: 0.634, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: -0.382, ftImpact: 0.932, to: -0.629 } },
          { name: "Jalen Slawson", min: 20, pts: 16, reb: 10, ast: 2, stl: 1, blk: 4, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 8.42, zScores: { pts: 0.674, reb: 1.94, ast: -0.178, stl: 0.346, blk: 4.141, tpm: 1.184, fgImpact: 0.549, ftImpact: -0.342, to: 0.104 } },
          { name: "Jarace Walker", min: 14, pts: 4, reb: 8, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: 0.09, zScores: { pts: -0.738, reb: 1.307, ast: 0.228, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: -1.256, ftImpact: 0.621, to: 0.836 } },
          { name: "Kobe Brown", min: 7, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.738, reb: -1.223, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.74, ftImpact: 0, to: 0.836 } },
          { name: "Quenton Jackson", min: 20, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.15, reb: -0.274, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -0.146, ftImpact: 0, to: 0.104 } }
        ]
      }
    },
      {
      id: "401910039",
      line: "Milwaukee Bucks 116 @ Toronto Raptors 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 116,
        players: [
          { name: "Kyle Kuzma", min: 32, pts: 18, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 15, ftm: 0, fta: 1, composite: 0.99, zScores: { pts: 0.909, reb: 0.358, ast: 0.228, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 0.683, ftImpact: -1.274, to: 0.836 } },
          { name: "Jaime Jaquez Jr.", min: 25, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.856, reb: 0.042, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -1.581, ftImpact: 0, to: 0.836 } },
          { name: "Myles Turner", min: 28, pts: 27, reb: 11, ast: 1, stl: 0, blk: 2, to: 4, tpm: 5, fgm: 9, fga: 12, ftm: 4, fta: 5, composite: 7.45, zScores: { pts: 1.968, reb: 2.257, ast: -0.584, stl: -0.741, blk: 1.807, tpm: 2.513, fgImpact: 2.353, ftImpact: -0.032, to: -2.093 } },
          { name: "Tyler Herro", min: 37, pts: 32, reb: 6, ast: 8, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 10, fga: 16, ftm: 8, fta: 8, composite: 11.2, zScores: { pts: 2.556, reb: 0.675, ast: 2.259, stl: 0.346, blk: 0.64, tpm: 1.848, fgImpact: 1.748, ftImpact: 2.485, to: -1.361 } },
          { name: "Ryan Rollins", min: 22, pts: 6, reb: 1, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -0.503, reb: -0.907, ast: 0.228, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: -0.516, ftImpact: 0, to: -1.361 } },
          { name: "Nate Ament", min: 25, pts: 7, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -2.31, zScores: { pts: -0.385, reb: 0.042, ast: -0.584, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: -0.236, ftImpact: -0.342, to: 0.104 } },
          { name: "Kel'el Ware", min: 23, pts: 9, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: -0.15, reb: -0.274, ast: -0.99, stl: -0.741, blk: 2.974, tpm: -0.144, fgImpact: 0.829, ftImpact: 0, to: 0.836 } },
          { name: "Caris LeVert", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.64, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.975, ftImpact: 0, to: 0.836 } },
          { name: "Gary Trent Jr.", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.31, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.65, ftImpact: 0, to: 0.836 } },
          { name: "Brayden Burries", min: 29, pts: 14, reb: 10, ast: 4, stl: 3, blk: 1, to: 4, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 4.72, zScores: { pts: 0.438, reb: 1.94, ast: 0.634, stl: 2.522, blk: 0.64, tpm: -0.144, fgImpact: 0.504, ftImpact: 0.279, to: -2.093 } },
          { name: "Kasparas Jakucionis", min: 7, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.91, zScores: { pts: -1.209, reb: -1.223, ast: 0.228, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: -0.629 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 111,
        players: [
          { name: "Scottie Barnes", min: 38, pts: 31, reb: 5, ast: 8, stl: 2, blk: 4, to: 2, tpm: 2, fgm: 12, fga: 25, ftm: 5, fta: 6, composite: 11.01, zScores: { pts: 2.438, reb: 0.358, ast: 2.259, stl: 1.434, blk: 4.141, tpm: 0.52, fgImpact: 0.212, ftImpact: 0.279, to: -0.629 } },
          { name: "Allen Graves", min: 31, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.99, zScores: { pts: -0.385, reb: -0.591, ast: -0.99, stl: 0.346, blk: -0.527, tpm: 0.52, fgImpact: -0.236, ftImpact: -0.964, to: 0.836 } },
          { name: "Jakob Poeltl", min: 28, pts: 15, reb: 10, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 2.78, zScores: { pts: 0.556, reb: 1.94, ast: 0.228, stl: 0.346, blk: 0.64, tpm: -0.808, fgImpact: 0.224, ftImpact: 0.279, to: -0.629 } },
          { name: "Immanuel Quickley", min: 32, pts: 13, reb: 3, ast: 6, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 17, ftm: 1, fta: 2, composite: -3.63, zScores: { pts: 0.321, reb: -0.274, ast: 1.447, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: -2.052, ftImpact: -0.964, to: -1.361 } },
          { name: "Ja'Kobe Walter", min: 36, pts: 15, reb: 6, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: 2.63, zScores: { pts: 0.556, reb: 0.675, ast: -0.178, stl: 0.346, blk: 0.64, tpm: 0.52, fgImpact: -0.427, ftImpact: -0.342, to: 0.836 } },
          { name: "Trayce Jackson-Davis", min: 5, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.209, reb: -0.591, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Jamison Battle", min: 13, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.321, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: 1.184, fgImpact: 1.199, ftImpact: 0, to: 0.836 } },
          { name: "Collin Murray-Boyles", min: 24, pts: 6, reb: 10, ast: 1, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.503, reb: 1.94, ast: -0.584, stl: 2.522, blk: -0.527, tpm: -0.808, fgImpact: -1.166, ftImpact: 0, to: -2.093 } },
          { name: "Jamal Shead", min: 26, pts: 11, reb: 2, ast: 6, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: 0.49, zScores: { pts: 0.085, reb: -0.591, ast: 1.447, stl: -0.741, blk: 0.64, tpm: 1.184, fgImpact: 0.179, ftImpact: -2.549, to: 0.836 } },
          { name: "Alijah Martin", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.209, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.325, ftImpact: 0, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910040",
      line: "Brooklyn Nets 116 @ Minnesota Timberwolves 142 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 116,
        players: [
          { name: "Julius Randle", min: 35, pts: 29, reb: 4, ast: 4, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 11, fga: 16, ftm: 5, fta: 5, composite: 3.3, zScores: { pts: 2.203, reb: 0.042, ast: 0.634, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 2.443, ftImpact: 1.553, to: -2.825 } },
          { name: "Michael Porter Jr.", min: 31, pts: 11, reb: 6, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 7, ftm: 5, fta: 7, composite: -3.69, zScores: { pts: 0.085, reb: 0.675, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.191, ftImpact: -0.996, to: -2.093 } },
          { name: "Danny Wolf", min: 25, pts: 11, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.5, zScores: { pts: 0.085, reb: 0.358, ast: 0.634, stl: -0.741, blk: 0.64, tpm: 1.184, fgImpact: 0.504, ftImpact: 0, to: 0.836 } },
          { name: "Day'Ron Sharpe", min: 26, pts: 6, reb: 5, ast: 7, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.21, zScores: { pts: -0.503, reb: 0.358, ast: 1.853, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.236, ftImpact: 0.621, to: 0.104 } },
          { name: "Mikel Brown Jr.", min: 29, pts: 17, reb: 5, ast: 7, stl: 1, blk: 0, to: 6, tpm: 4, fgm: 6, fga: 12, ftm: 1, fta: 1, composite: 1.69, zScores: { pts: 0.791, reb: 0.358, ast: 1.853, stl: 0.346, blk: -0.527, tpm: 1.848, fgImpact: 0.268, ftImpact: 0.311, to: -3.558 } },
          { name: "Josh Minott", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.104 } },
          { name: "Grant Nelson", min: 8, pts: 2, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.973, reb: -0.907, ast: -0.178, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: 0.37, ftImpact: 0, to: 0.836 } },
          { name: "Noah Clowney", min: 26, pts: 13, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 1.13, zScores: { pts: 0.321, reb: -0.591, ast: -0.584, stl: -0.741, blk: 0.64, tpm: 1.184, fgImpact: 0.179, ftImpact: 0.621, to: 0.104 } },
          { name: "Moritz Wagner", min: 14, pts: 11, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -0.73, zScores: { pts: 0.085, reb: -1.223, ast: -0.584, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: 1.154, ftImpact: -0.964, to: -0.629 } },
          { name: "Terance Mann", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Keon Ellis", min: 16, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -0.503, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 0.74, ftImpact: 0, to: 0.836 } },
          { name: "Egor Demin", min: 25, pts: 10, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 13, ftm: 2, fta: 2, composite: 0.34, zScores: { pts: -0.032, reb: -0.274, ast: 0.634, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: -2.141, ftImpact: 0.621, to: 0.104 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 142,
        players: [
          { name: "Jaden McDaniels", min: 34, pts: 34, reb: 10, ast: 6, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 12, fga: 16, ftm: 6, fta: 8, composite: 11.49, zScores: { pts: 2.791, reb: 1.94, ast: 1.447, stl: 1.434, blk: -0.527, tpm: 1.848, fgImpact: 3.138, ftImpact: -0.685, to: 0.104 } },
          { name: "Jonathan Kuminga", min: 26, pts: 15, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: -0.4, zScores: { pts: 0.556, reb: 0.358, ast: 0.634, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: -0.427, ftImpact: -1.306, to: 0.104 } },
          { name: "Rudy Gobert", min: 27, pts: 7, reb: 6, ast: 3, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 1.98, zScores: { pts: -0.385, reb: 0.675, ast: 0.228, stl: 3.609, blk: -0.527, tpm: -0.808, fgImpact: 0.784, ftImpact: -0.964, to: -0.629 } },
          { name: "Ayo Dosunmu", min: 30, pts: 23, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 13, ftm: 3, fta: 3, composite: 4.48, zScores: { pts: 1.497, reb: -0.274, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 1.848, fgImpact: 1.333, ftImpact: 0.932, to: -0.629 } },
          { name: "LaMelo Ball", min: 30, pts: 17, reb: 2, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 16, ftm: 3, fta: 3, composite: 1.94, zScores: { pts: 0.791, reb: -0.591, ast: 0.228, stl: 0.346, blk: 0.64, tpm: 0.52, fgImpact: -1.032, ftImpact: 0.932, to: 0.104 } },
          { name: "Trey Lyles", min: 24, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 0.26, zScores: { pts: -0.15, reb: -0.274, ast: -0.178, stl: 1.434, blk: -0.527, tpm: -0.808, fgImpact: 0.459, ftImpact: 0.932, to: -0.629 } },
          { name: "Johni Broome", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.209, reb: -0.907, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Cody Williams", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Isaiah Evans", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -0.973, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.045, ftImpact: 0, to: 0.836 } },
          { name: "Joan Beringer", min: 19, pts: 0, reb: 4, ast: 0, stl: 4, blk: 4, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 5.62, zScores: { pts: -1.209, reb: 0.042, ast: -0.99, stl: 3.609, blk: 4.141, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Terrence Shannon Jr.", min: 24, pts: 17, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 1.88, zScores: { pts: 0.791, reb: -0.907, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 1.288, ftImpact: 0.311, to: 0.104 } },
          { name: "Bones Hyland", min: 16, pts: 14, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 0.438, reb: -0.591, ast: 1.447, stl: 0.346, blk: -0.527, tpm: 1.848, fgImpact: 1.199, ftImpact: 0, to: -0.629 } },
          { name: "Zyon Pullin", min: 2, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.49, zScores: { pts: -0.738, reb: -0.591, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.045, ftImpact: 0.621, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910041",
      line: "Cleveland Cavaliers 108 @ Chicago Bulls 122 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 108,
        players: [
          { name: "Jarrett Allen", min: 29, pts: 16, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 7, ftm: 4, fta: 5, composite: -0.68, zScores: { pts: 0.674, reb: 0.042, ast: -0.99, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: 1.894, ftImpact: -0.032, to: -1.361 } },
          { name: "James Harden", min: 37, pts: 21, reb: 6, ast: 5, stl: 0, blk: 0, to: 7, tpm: 3, fgm: 5, fga: 14, ftm: 8, fta: 8, composite: 0.01, zScores: { pts: 1.262, reb: 0.675, ast: 1.041, stl: -0.741, blk: -0.527, tpm: 1.184, fgImpact: -1.077, ftImpact: 2.485, to: -4.29 } },
          { name: "Donovan Mitchell", min: 37, pts: 28, reb: 3, ast: 5, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 8, fga: 17, ftm: 11, fta: 12, composite: 6.41, zScores: { pts: 2.085, reb: -0.274, ast: 1.041, stl: 0.346, blk: 1.807, tpm: -0.144, fgImpact: 0.033, ftImpact: 2.143, to: -0.629 } },
          { name: "Sam Merrill", min: 25, pts: 12, reb: 3, ast: 2, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 4.56, zScores: { pts: 0.203, reb: -0.274, ast: -0.178, stl: 1.434, blk: 0.64, tpm: 0.52, fgImpact: 0.134, ftImpact: 1.243, to: 0.836 } },
          { name: "Peyton Watson", min: 29, pts: 8, reb: 10, ast: 3, stl: 0, blk: 6, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 4.98, zScores: { pts: -0.268, reb: 1.94, ast: 0.228, stl: -0.741, blk: 6.475, tpm: -0.144, fgImpact: -0.191, ftImpact: -0.964, to: -1.361 } },
          { name: "Mario Hezonja", min: 12, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.738, reb: 0.358, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.561, ftImpact: 0, to: 0.836 } },
          { name: "Thomas Bryant", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.209, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.325, ftImpact: 0, to: 0.104 } },
          { name: "Norchad Omier", min: 8, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.973, reb: 0.042, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.37, ftImpact: 0, to: 0.836 } },
          { name: "Jaylon Tyson", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.74, zScores: { pts: -1.209, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.975, ftImpact: 0, to: 0.104 } },
          { name: "Tyrese Proctor", min: 21, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.738, reb: -0.591, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.561, ftImpact: 0, to: 0.104 } },
          { name: "Meleek Thomas", min: 21, pts: 13, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 0.02, zScores: { pts: 0.321, reb: -0.274, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 0.919, ftImpact: -1.274, to: 0.836 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 122,
        players: [
          { name: "Jalen Smith", min: 25, pts: 11, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.94, zScores: { pts: 0.085, reb: 0.675, ast: 0.634, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.504, ftImpact: 0.621, to: 0.836 } },
          { name: "Isaac Okoro", min: 27, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.71, zScores: { pts: 0.203, reb: 0.042, ast: 0.228, stl: 0.346, blk: -0.527, tpm: 1.184, fgImpact: 0.829, ftImpact: -0.964, to: -0.629 } },
          { name: "Matas Buzelis", min: 27, pts: 15, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.27, zScores: { pts: 0.556, reb: 0.675, ast: -0.99, stl: 0.346, blk: -0.527, tpm: 1.848, fgImpact: 0.224, ftImpact: -0.964, to: 0.104 } },
          { name: "Buddy Hield", min: 27, pts: 17, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 15, ftm: 1, fta: 1, composite: 3.35, zScores: { pts: 0.791, reb: 0.358, ast: -0.99, stl: 1.434, blk: -0.527, tpm: 1.848, fgImpact: -0.707, ftImpact: 0.311, to: 0.836 } },
          { name: "Josh Giddey", min: 22, pts: 4, reb: 2, ast: 11, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.738, reb: -0.591, ast: 3.478, stl: 0.346, blk: 0.64, tpm: -0.808, fgImpact: -2.186, ftImpact: 0, to: -1.361 } },
          { name: "Patrick Williams", min: 19, pts: 7, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.385, reb: 0.358, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 0.459, ftImpact: 0, to: -0.629 } },
          { name: "Noa Essengue", min: 4, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -2.26, zScores: { pts: -0.503, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.089, ftImpact: 0.311, to: 0.836 } },
          { name: "Nic Claxton", min: 23, pts: 6, reb: 6, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: -0.503, reb: 0.675, ast: -0.99, stl: 1.434, blk: -0.527, tpm: -0.808, fgImpact: -0.191, ftImpact: 0, to: 0.836 } },
          { name: "Tre Jones", min: 27, pts: 16, reb: 4, ast: 9, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 12, ftm: 7, fta: 8, composite: 2.56, zScores: { pts: 0.674, reb: 0.042, ast: 2.666, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: -1.121, ftImpact: 0.9, to: -1.361 } },
          { name: "Jordan Hawkins", min: 18, pts: 19, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 2.31, zScores: { pts: 1.026, reb: -0.907, ast: -0.178, stl: -0.741, blk: -0.527, tpm: 1.848, fgImpact: 0.638, ftImpact: 0.311, to: 0.836 } },
          { name: "Jaylin Sellers", min: 22, pts: 9, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.32, zScores: { pts: -0.15, reb: -0.591, ast: 0.634, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: 0.829, ftImpact: 0, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910042",
      line: "Phoenix Suns 123 @ New Orleans Pelicans 119 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 123,
        players: [
          { name: "Dillon Brooks", min: 34, pts: 16, reb: 5, ast: 7, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 6, composite: 0.54, zScores: { pts: 0.674, reb: 0.358, ast: 1.853, stl: 0.346, blk: -0.527, tpm: 0.52, fgImpact: -0.752, ftImpact: -1.306, to: -0.629 } },
          { name: "Miles Bridges", min: 35, pts: 14, reb: 11, ast: 5, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 3.03, zScores: { pts: 0.438, reb: 2.257, ast: 1.041, stl: 2.522, blk: -0.527, tpm: 0.52, fgImpact: 0.179, ftImpact: -1.306, to: -2.093 } },
          { name: "Oso Ighodaro", min: 30, pts: 7, reb: 4, ast: 1, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 1.65, zScores: { pts: -0.385, reb: 0.042, ast: -0.584, stl: 1.434, blk: 1.807, tpm: -0.808, fgImpact: 0.459, ftImpact: 0.311, to: -0.629 } },
          { name: "Devin Booker", min: 42, pts: 22, reb: 5, ast: 8, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 8, fga: 20, ftm: 4, fta: 5, composite: 5.34, zScores: { pts: 1.379, reb: 0.358, ast: 2.259, stl: 2.522, blk: 0.64, tpm: 0.52, fgImpact: -0.943, ftImpact: -0.032, to: -1.361 } },
          { name: "Jalen Green", min: 37, pts: 25, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 17, ftm: 4, fta: 4, composite: 3.9, zScores: { pts: 1.732, reb: -0.274, ast: -0.99, stl: 1.434, blk: -0.527, tpm: 1.184, fgImpact: 0.728, ftImpact: 1.243, to: -0.629 } },
          { name: "Ryan Dunn", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -5.52, zScores: { pts: -0.856, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.045, ftImpact: -2.549, to: 0.836 } },
          { name: "Khaman Maluach", min: 16, pts: 8, reb: 6, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.45, zScores: { pts: -0.268, reb: 0.675, ast: -0.99, stl: -0.741, blk: 1.807, tpm: -0.808, fgImpact: 0.784, ftImpact: 0.621, to: -0.629 } },
          { name: "Luke Kennard", min: 14, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.738, reb: -0.907, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.561, ftImpact: 0, to: 0.836 } },
          { name: "Jordan Goodwin", min: 18, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: -0.503, reb: -0.591, ast: -0.178, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: -0.236, ftImpact: 0, to: 0.836 } },
          { name: "Collin Gillespie", min: 30, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 1.75, zScores: { pts: 0.909, reb: -0.274, ast: 0.228, stl: -0.741, blk: -0.527, tpm: 1.184, fgImpact: 1.288, ftImpact: 0.311, to: -0.629 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 119,
        players: [
          { name: "Herbert Jones", min: 21, pts: 7, reb: 3, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 1.99, zScores: { pts: -0.385, reb: -0.274, ast: 0.634, stl: 2.522, blk: -0.527, tpm: -0.144, fgImpact: -0.561, ftImpact: 0.621, to: 0.104 } },
          { name: "Zion Williamson", min: 40, pts: 25, reb: 4, ast: 0, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 10, fga: 18, ftm: 5, fta: 5, composite: -1.11, zScores: { pts: 1.732, reb: 0.042, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 1.098, ftImpact: 1.553, to: -3.558 } },
          { name: "Trey Murphy III", min: 35, pts: 9, reb: 9, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.15, reb: 1.624, ast: -0.178, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: -1.772, ftImpact: 0, to: 0.104 } },
          { name: "Yves Missi", min: 22, pts: 4, reb: 8, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.03, zScores: { pts: -0.738, reb: 1.307, ast: -0.99, stl: -0.741, blk: 1.807, tpm: -0.808, fgImpact: 0.089, ftImpact: 0, to: 0.104 } },
          { name: "Jeremiah Fears", min: 40, pts: 7, reb: 7, ast: 11, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 17, ftm: 1, fta: 2, composite: 1.32, zScores: { pts: -0.385, reb: 0.991, ast: 3.478, stl: 3.609, blk: -0.527, tpm: -0.808, fgImpact: -3.442, ftImpact: -0.964, to: -0.629 } },
          { name: "Saddiq Bey", min: 40, pts: 21, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 18, ftm: 3, fta: 6, composite: -0.12, zScores: { pts: 1.262, reb: 0.042, ast: 0.228, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: -0.292, ftImpact: -2.891, to: 0.104 } },
          { name: "Karlo Matkovic", min: 13, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.62, reb: 0.042, ast: -0.584, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 0.415, ftImpact: 0, to: 0.836 } },
          { name: "Derik Queen", min: 21, pts: 11, reb: 9, ast: 2, stl: 1, blk: 1, to: 5, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 5, composite: -5.35, zScores: { pts: 0.085, reb: 1.624, ast: -0.178, stl: 0.346, blk: 0.64, tpm: -0.808, fgImpact: 0.549, ftImpact: -4.787, to: -2.825 } },
          { name: "Jordan Poole", min: 27, pts: 28, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 9, fga: 12, ftm: 4, fta: 4, composite: 7.79, zScores: { pts: 2.085, reb: -1.223, ast: 0.228, stl: 0.346, blk: -0.527, tpm: 3.177, fgImpact: 2.353, ftImpact: 1.243, to: 0.104 } },
          { name: "Bryce McGowens", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.08, zScores: { pts: -0.973, reb: -0.907, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0.621, to: 0.836 } }
        ]
      }
    },
      {
      id: "401910043",
      line: "LA Clippers 104 @ Houston Rockets 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 104,
        players: [
          { name: "Brandon Ingram", min: 27, pts: 16, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 18, ftm: 4, fta: 5, composite: -1.39, zScores: { pts: 0.674, reb: 0.991, ast: 0.634, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.682, ftImpact: -0.032, to: 0.104 } },
          { name: "Derrick Jones Jr.", min: 23, pts: 7, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: -0.385, reb: 0.042, ast: 0.228, stl: 1.434, blk: 0.64, tpm: -0.144, fgImpact: -1.166, ftImpact: 0, to: 0.104 } },
          { name: "Rui Hachimura", min: 29, pts: 19, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 3, fta: 3, composite: 4.05, zScores: { pts: 1.026, reb: -0.274, ast: 0.228, stl: -0.741, blk: 0.64, tpm: 0.52, fgImpact: 1.614, ftImpact: 0.932, to: 0.104 } },
          { name: "Brook Lopez", min: 21, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.856, reb: 0.042, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -0.28, ftImpact: 0, to: 0.104 } },
          { name: "Darius Garland", min: 34, pts: 26, reb: 1, ast: 8, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 21, ftm: 2, fta: 2, composite: 4.63, zScores: { pts: 1.85, reb: -0.907, ast: 2.259, stl: -0.741, blk: -0.527, tpm: 1.848, fgImpact: 0.122, ftImpact: 0.621, to: 0.104 } },
          { name: "Isaiah Jackson", min: 18, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -1.3, zScores: { pts: -0.503, reb: 0.675, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0.134, ftImpact: -1.274, to: 0.836 } },
          { name: "Baba Miller", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Yanic Konan Niederhauser", min: 8, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.973, reb: -0.907, ast: -0.584, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: 0.045, ftImpact: 0, to: -0.629 } },
          { name: "Kris Dunn", min: 23, pts: 9, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: -1.05, zScores: { pts: -0.15, reb: 0.358, ast: 0.634, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.504, ftImpact: 0.311, to: -0.629 } },
          { name: "Max Strus", min: 26, pts: 8, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: -1.53, zScores: { pts: -0.268, reb: -1.223, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 0.784, ftImpact: 0.311, to: -0.629 } },
          { name: "Kobe Sanders", min: 12, pts: 6, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.503, reb: -1.223, ast: -0.99, stl: 0.346, blk: -0.527, tpm: 0.52, fgImpact: 0.415, ftImpact: 0, to: 0.836 } },
          { name: "Keaton Wagler", min: 17, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -0.973, reb: -0.907, ast: -0.178, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.931, ftImpact: 0, to: 0.104 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 116,
        players: [
          { name: "Kevin Durant", min: 33, pts: 32, reb: 9, ast: 4, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 11, fga: 19, ftm: 6, fta: 6, composite: 9.26, zScores: { pts: 2.556, reb: 1.624, ast: 0.634, stl: -0.741, blk: 0.64, tpm: 1.848, fgImpact: 1.467, ftImpact: 1.864, to: -0.629 } },
          { name: "Jabari Smith Jr.", min: 28, pts: 13, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 0.1, zScores: { pts: 0.321, reb: 0.675, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.594, ftImpact: 0, to: 0.104 } },
          { name: "Alperen Sengun", min: 31, pts: 20, reb: 8, ast: 7, stl: 0, blk: 2, to: 5, tpm: 1, fgm: 7, fga: 11, ftm: 5, fta: 7, composite: 2.69, zScores: { pts: 1.144, reb: 1.307, ast: 1.853, stl: -0.741, blk: 1.807, tpm: -0.144, fgImpact: 1.288, ftImpact: -0.996, to: -2.825 } },
          { name: "Fred VanVleet", min: 31, pts: 6, reb: 2, ast: 4, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.59, zScores: { pts: -0.503, reb: -0.591, ast: 0.634, stl: 0.346, blk: 0.64, tpm: 0.52, fgImpact: -0.561, ftImpact: 0, to: 0.104 } },
          { name: "Amen Thompson", min: 28, pts: 20, reb: 4, ast: 5, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 9, fga: 12, ftm: 1, fta: 2, composite: 4.21, zScores: { pts: 1.144, reb: 0.042, ast: 1.041, stl: -0.741, blk: 0.64, tpm: -0.144, fgImpact: 2.353, ftImpact: -0.964, to: 0.836 } },
          { name: "Tari Eason", min: 22, pts: 10, reb: 4, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: -0.032, reb: 0.042, ast: 0.634, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: 0.179, ftImpact: 0, to: 0.104 } },
          { name: "Steven Adams", min: 16, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -0.738, reb: 0.675, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.236, ftImpact: 0, to: -0.629 } },
          { name: "Marcus Smart", min: 25, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.738, reb: -0.274, ast: 0.228, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.886, ftImpact: 0, to: 0.836 } },
          { name: "Bogdan Bogdanovic", min: 9, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -0.973, reb: -0.907, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.931, ftImpact: 0, to: 0.836 } },
          { name: "Reed Sheppard", min: 17, pts: 5, reb: 3, ast: 5, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.56, zScores: { pts: -0.62, reb: -0.274, ast: 1.041, stl: -0.741, blk: 0.64, tpm: -0.144, fgImpact: -0.561, ftImpact: 0, to: 0.104 } }
        ]
      }
    },
      {
      id: "401910044",
      line: "Utah Jazz 94 @ Los Angeles Lakers 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 94,
        players: [
          { name: "Mo Bamba", min: 29, pts: 6, reb: 7, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.503, reb: 0.991, ast: -0.178, stl: -0.741, blk: 1.807, tpm: -0.808, fgImpact: -0.191, ftImpact: 0, to: 0.836 } },
          { name: "Josh Green", min: 19, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: -0.268, reb: -0.591, ast: -0.584, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 0.784, ftImpact: 0, to: 0.836 } },
          { name: "Keyonte George", min: 33, pts: 14, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 10, ftm: 4, fta: 6, composite: -1.41, zScores: { pts: 0.438, reb: 0.042, ast: -0.178, stl: 1.434, blk: -0.527, tpm: 0.52, fgImpact: -0.471, ftImpact: -1.306, to: -1.361 } },
          { name: "Ace Bailey", min: 33, pts: 18, reb: 5, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 8, fga: 16, ftm: 1, fta: 1, composite: 1.92, zScores: { pts: 0.909, reb: 0.358, ast: -0.584, stl: 1.434, blk: 0.64, tpm: -0.144, fgImpact: 0.358, ftImpact: 0.311, to: -1.361 } },
          { name: "Darryn Peterson", min: 29, pts: 13, reb: 6, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: -0.6, zScores: { pts: 0.321, reb: 0.675, ast: 1.041, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.057, ftImpact: -0.964, to: -0.629 } },
          { name: "Harrison Ingram", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Kyle Filipowski", min: 24, pts: 21, reb: 12, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 14, ftm: 4, fta: 8, composite: 0.67, zScores: { pts: 1.262, reb: 2.573, ast: 0.634, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 1.008, ftImpact: -3.855, to: -0.629 } },
          { name: "Brice Sensabaugh", min: 17, pts: 6, reb: 4, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: -0.503, reb: 0.042, ast: -0.584, stl: 1.434, blk: 0.64, tpm: -0.808, fgImpact: -0.516, ftImpact: 0, to: -0.629 } },
          { name: "Jonas Aidoo", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.209, reb: -0.907, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Svi Mykhailiuk", min: 25, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -4.85, zScores: { pts: -0.738, reb: -0.274, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.581, ftImpact: 0.621, to: -0.629 } },
          { name: "Josh Okogie", min: 9, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.61, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -1.3, ftImpact: 0, to: 0.104 } },
          { name: "Kobe Bufkin", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Isaiah Collier", min: 18, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -3.79, zScores: { pts: -0.738, reb: -0.591, ast: -0.584, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.256, ftImpact: 0.621, to: 0.836 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 109,
        players: [
          { name: "Jake LaRavia", min: 37, pts: 15, reb: 10, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.32, zScores: { pts: 0.556, reb: 1.94, ast: -0.584, stl: 1.434, blk: -0.527, tpm: -0.144, fgImpact: 0.919, ftImpact: 0.621, to: 0.104 } },
          { name: "Walker Kessler", min: 36, pts: 10, reb: 12, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 5, composite: 1.68, zScores: { pts: -0.032, reb: 2.573, ast: -0.99, stl: 0.346, blk: 1.807, tpm: -0.808, fgImpact: 1.154, ftImpact: -3.202, to: 0.836 } },
          { name: "Matisse Thybulle", min: 27, pts: 14, reb: 4, ast: 0, stl: 2, blk: 2, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.33, zScores: { pts: 0.438, reb: 0.042, ast: -0.99, stl: 1.434, blk: 1.807, tpm: 0.52, fgImpact: 1.244, ftImpact: 0, to: 0.836 } },
          { name: "Luka Doncic", min: 33, pts: 28, reb: 4, ast: 8, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 8, fga: 24, ftm: 9, fta: 10, composite: 2.58, zScores: { pts: 2.085, reb: 0.042, ast: 2.259, stl: 0.346, blk: -0.527, tpm: 1.184, fgImpact: -2.243, ftImpact: 1.522, to: -2.093 } },
          { name: "Quentin Grimes", min: 30, pts: 9, reb: 3, ast: 8, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 6, fta: 6, composite: 0.92, zScores: { pts: -0.15, reb: -0.274, ast: 2.259, stl: -0.741, blk: 0.64, tpm: -0.144, fgImpact: -1.906, ftImpact: 1.864, to: -0.629 } },
          { name: "Jarred Vanderbilt", min: 12, pts: 1, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.79, zScores: { pts: -1.091, reb: -0.591, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: -0.964, to: 0.836 } },
          { name: "Sandro Mamukelashvili", min: 13, pts: 2, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.973, reb: 0.042, ast: -0.178, stl: 1.434, blk: -0.527, tpm: -0.808, fgImpact: -0.605, ftImpact: 0, to: 0.104 } },
          { name: "Ziaire Williams", min: 19, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 3, composite: -2.79, zScores: { pts: -0.15, reb: 0.042, ast: -0.99, stl: -0.741, blk: -0.527, tpm: 0.52, fgImpact: 0.459, ftImpact: -2.238, to: 0.836 } },
          { name: "Collin Sexton", min: 23, pts: 12, reb: 2, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 4, fta: 5, composite: -0.07, zScores: { pts: 0.203, reb: -0.591, ast: 0.634, stl: 0.346, blk: 0.64, tpm: 0.52, fgImpact: -1.166, ftImpact: -0.032, to: -0.629 } },
          { name: "Cameron Carr", min: 10, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -2.92, zScores: { pts: -0.15, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: 0.134, ftImpact: 0.621, to: 0.104 } }
        ]
      }
    },
      {
      id: "401910045",
      line: "San Antonio Spurs 123 @ Sacramento Kings 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 123,
        players: [
          { name: "Harrison Barnes", min: 26, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: -2.77, zScores: { pts: -0.15, reb: -0.591, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.144, fgImpact: -1.166, ftImpact: 0.621, to: 0.104 } },
          { name: "Julian Champagnie", min: 30, pts: 22, reb: 7, ast: 3, stl: 0, blk: 1, to: 2, tpm: 6, fgm: 7, fga: 14, ftm: 2, fta: 3, composite: 4.71, zScores: { pts: 1.379, reb: 0.991, ast: 0.228, stl: -0.741, blk: 0.64, tpm: 3.177, fgImpact: 0.313, ftImpact: -0.653, to: -0.629 } },
          { name: "Luke Kornet", min: 29, pts: 18, reb: 11, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 5.01, zScores: { pts: 0.909, reb: 2.257, ast: 0.228, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 1.614, ftImpact: 1.243, to: 0.836 } },
          { name: "Devin Vassell", min: 34, pts: 16, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: 0.674, reb: 0.675, ast: -0.178, stl: 0.346, blk: -0.527, tpm: 1.848, fgImpact: -0.707, ftImpact: 0, to: 0.836 } },
          { name: "Stephon Castle", min: 37, pts: 28, reb: 8, ast: 11, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 23, ftm: 6, fta: 6, composite: 7.46, zScores: { pts: 2.085, reb: 1.307, ast: 3.478, stl: -0.741, blk: -0.527, tpm: 1.848, fgImpact: -1.223, ftImpact: 1.864, to: -0.629 } },
          { name: "Keldon Johnson", min: 26, pts: 12, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 0.44, zScores: { pts: 0.203, reb: 0.042, ast: 1.041, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: -0.471, ftImpact: 1.243, to: -0.629 } },
          { name: "David Jones Garcia", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -0.973, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.045, ftImpact: 0, to: 0.836 } },
          { name: "Carter Bryant", min: 12, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.209, reb: -0.274, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.975, ftImpact: 0, to: 0.836 } },
          { name: "Maliq Brown", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Tarris Reed Jr.", min: 15, pts: 7, reb: 7, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 5, fta: 6, composite: 1.03, zScores: { pts: -0.385, reb: 0.991, ast: -0.584, stl: -0.741, blk: 1.807, tpm: -0.808, fgImpact: 0.37, ftImpact: 0.279, to: 0.104 } },
          { name: "Jordan McLaughlin", min: 14, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.503, reb: -0.591, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0.134, ftImpact: 0, to: 0.836 } },
          { name: "Ja'Kobi Gillespie", min: 15, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.856, reb: -0.591, ast: 0.634, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: -0.28, ftImpact: 0, to: 0.836 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 107,
        players: [
          { name: "Domantas Sabonis", min: 30, pts: 20, reb: 12, ast: 8, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 8, fga: 9, ftm: 4, fta: 6, composite: 3.87, zScores: { pts: 1.144, reb: 2.573, ast: 2.259, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 2.634, ftImpact: -1.306, to: -1.361 } },
          { name: "De'Andre Hunter", min: 38, pts: 15, reb: 7, ast: 8, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 1, composite: 3.27, zScores: { pts: 0.556, reb: 0.991, ast: 2.259, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: 0.963, ftImpact: -1.274, to: 0.104 } },
          { name: "Keegan Murray", min: 39, pts: 14, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: 0.438, reb: -0.591, ast: -0.584, stl: -0.741, blk: 0.64, tpm: 0.52, fgImpact: 0.268, ftImpact: 0, to: 0.104 } },
          { name: "Zach LaVine", min: 30, pts: 18, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 17, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: 0.909, reb: 0.675, ast: -0.178, stl: -0.741, blk: 0.64, tpm: 0.52, fgImpact: 0.033, ftImpact: 0, to: 0.104 } },
          { name: "Darius Acuff Jr.", min: 33, pts: 12, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: -2.5, zScores: { pts: 0.203, reb: -0.907, ast: 0.634, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.077, ftImpact: 0.621, to: 0.104 } },
          { name: "Leaky Black", min: 13, pts: 3, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.856, reb: -0.274, ast: 0.228, stl: 0.346, blk: -0.527, tpm: -0.144, fgImpact: -0.28, ftImpact: 0, to: 0.104 } },
          { name: "Precious Achiuwa", min: 10, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -2.03, zScores: { pts: -0.15, reb: -0.274, ast: -0.99, stl: 0.346, blk: -0.527, tpm: -0.808, fgImpact: 0.504, ftImpact: -0.964, to: 0.836 } },
          { name: "Alex Karaban", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: 0, to: 0.836 } },
          { name: "Dylan Cardwell", min: 11, pts: 0, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.209, reb: 0.991, ast: -0.99, stl: -0.741, blk: 0.64, tpm: -0.808, fgImpact: -0.65, ftImpact: 0, to: -0.629 } },
          { name: "Gabe Vincent", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.31, zScores: { pts: -1.209, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -0.65, ftImpact: 0, to: 0.836 } },
          { name: "Malik Monk", min: 16, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 3.95, zScores: { pts: 0.556, reb: -0.274, ast: 0.634, stl: 0.346, blk: -0.527, tpm: 1.848, fgImpact: 0.224, ftImpact: 0.311, to: 0.836 } },
          { name: "Daeqwon Plowden", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.51, zScores: { pts: -1.091, reb: -1.223, ast: -0.99, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: 0, ftImpact: -0.964, to: 0.836 } },
          { name: "Emanuel Sharp", min: 13, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.209, reb: -0.907, ast: -0.178, stl: -0.741, blk: -0.527, tpm: -0.808, fgImpact: -1.3, ftImpact: 0, to: 0.836 } }
        ]
      }
    }
    ]
  },
    "2026-11-24": {
    games: [
      {
      id: "401909314",
      line: "Detroit Pistons 104 @ Orlando Magic 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 104,
        players: [
          { name: "John Collins", min: 26, pts: 12, reb: 4, ast: 0, stl: 0, blk: 2, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: 1.68, zScores: { pts: 0.295, reb: 0.062, ast: -0.767, stl: -0.769, blk: 2.007, tpm: 0.53, fgImpact: 0.578, ftImpact: 0.34, to: -0.593 } },
          { name: "Kevin Huerter", min: 32, pts: 13, reb: 6, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.95, zScores: { pts: 0.409, reb: 0.684, ast: 0.943, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: 1.155, ftImpact: 0, to: 0.221 } },
          { name: "Isaiah Joe", min: 30, pts: 21, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 3.17, zScores: { pts: 1.318, reb: 0.062, ast: -0.767, stl: 0.266, blk: -0.595, tpm: 2.52, fgImpact: 0.959, ftImpact: 0, to: -0.593 } },
          { name: "Ausar Thompson", min: 31, pts: 6, reb: 10, ast: 7, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 7.93, zScores: { pts: -0.386, reb: 1.929, ast: 1.626, stl: 0.266, blk: 4.608, tpm: -0.796, fgImpact: 1.275, ftImpact: 0, to: -0.593 } },
          { name: "Daniss Jenkins", min: 35, pts: 15, reb: 4, ast: 10, stl: 2, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 16, ftm: 2, fta: 2, composite: 0.82, zScores: { pts: 0.636, reb: 0.062, ast: 2.652, stl: 1.301, blk: -0.595, tpm: -0.133, fgImpact: -0.936, ftImpact: 0.866, to: -3.032 } },
          { name: "Paul Reed", min: 22, pts: 9, reb: 6, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 5, composite: -1.72, zScores: { pts: -0.045, reb: 0.684, ast: -0.425, stl: 1.301, blk: -0.595, tpm: -0.796, fgImpact: 0.229, ftImpact: -1.484, to: -0.593 } },
          { name: "Ronald Holland II", min: 17, pts: 13, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 0.74, zScores: { pts: 0.409, reb: -0.249, ast: -0.425, stl: 0.266, blk: -0.595, tpm: 0.53, fgImpact: 0.73, ftImpact: -0.958, to: 1.034 } },
          { name: "Javonte Green", min: 27, pts: 6, reb: 2, ast: 1, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: -0.386, reb: -0.56, ast: -0.425, stl: 3.37, blk: -0.595, tpm: 0.53, fgImpact: -0.196, ftImpact: 0, to: 0.221 } },
          { name: "Elijah Harkless", min: 14, pts: 7, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 1, fta: 1, composite: -3, zScores: { pts: -0.273, reb: -0.871, ast: -0.083, stl: -0.769, blk: -0.595, tpm: 0.53, fgImpact: -1.59, ftImpact: 0.433, to: 0.221 } },
          { name: "Chaz Lanier", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.841, reb: -0.56, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0.425, ftImpact: 0, to: 1.034 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 86,
        players: [
          { name: "Franz Wagner", min: 38, pts: 20, reb: 9, ast: 6, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 9, fga: 20, ftm: 2, fta: 2, composite: 3.51, zScores: { pts: 1.205, reb: 1.618, ast: 1.285, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -0.01, ftImpact: 0.866, to: -0.593 } },
          { name: "Wendell Carter Jr.", min: 38, pts: 9, reb: 13, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 4.26, zScores: { pts: -0.045, reb: 2.862, ast: -0.083, stl: 2.336, blk: -0.595, tpm: -0.133, fgImpact: -1.165, ftImpact: 0.866, to: 0.221 } },
          { name: "Desmond Bane", min: 34, pts: 21, reb: 1, ast: 5, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 8, fga: 13, ftm: 1, fta: 1, composite: 2.79, zScores: { pts: 1.318, reb: -0.871, ast: 0.943, stl: 0.266, blk: -0.595, tpm: 1.857, fgImpact: 1.657, ftImpact: 0.433, to: -2.219 } },
          { name: "Jalen Suggs", min: 33, pts: 4, reb: 3, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -0.614, reb: -0.249, ast: 0.943, stl: 1.301, blk: -0.595, tpm: -0.796, fgImpact: -1.242, ftImpact: 0, to: -1.406 } },
          { name: "Anthony Black", min: 28, pts: 5, reb: 4, ast: 2, stl: 0, blk: 1, to: 5, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 3, composite: -8, zScores: { pts: -0.5, reb: 0.062, ast: -0.083, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -1.242, ftImpact: -2.35, to: -3.032 } },
          { name: "Jamal Cain", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.068, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0, ftImpact: 0, to: 1.034 } },
          { name: "Tristan da Silva", min: 33, pts: 16, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 0.9, zScores: { pts: 0.75, reb: -0.249, ast: -0.425, stl: -0.769, blk: -0.595, tpm: 1.857, fgImpact: 0.109, ftImpact: 0, to: 0.221 } },
          { name: "Goga Bitadze", min: 13, pts: 2, reb: 8, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.841, reb: 1.307, ast: -0.425, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -0.272, ftImpact: 0, to: -1.406 } },
          { name: "Jevon Carter", min: 19, pts: 9, reb: 0, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: -0.045, reb: -1.182, ast: -0.767, stl: 1.301, blk: 0.706, tpm: 1.194, fgImpact: 0.229, ftImpact: 0, to: 0.221 } },
          { name: "Alex Morales", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.068, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -0.697, ftImpact: 0, to: 1.034 } },
          { name: "Jase Richardson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.068, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0, ftImpact: 0, to: 1.034 } }
        ]
      }
    },
      {
      id: "401909315",
      line: "Boston Celtics 131 @ Washington Wizards 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 131,
        players: [
          { name: "Paul George", min: 33, pts: 28, reb: 4, ast: 9, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 11, fga: 20, ftm: 0, fta: 0, composite: 9.1, zScores: { pts: 2.114, reb: 0.062, ast: 2.31, stl: 0.266, blk: -0.595, tpm: 3.183, fgImpact: 1.537, ftImpact: 0, to: 0.221 } },
          { name: "Jayson Tatum", min: 37, pts: 41, reb: 6, ast: 8, stl: 1, blk: 2, to: 3, tpm: 6, fgm: 13, fga: 25, ftm: 9, fta: 14, composite: 8.57, zScores: { pts: 3.591, reb: 0.684, ast: 1.968, stl: 0.266, blk: 2.007, tpm: 3.183, fgImpact: 1.341, ftImpact: -3.061, to: -1.406 } },
          { name: "Sam Hauser", min: 22, pts: 4, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -0.99, zScores: { pts: -0.614, reb: -0.249, ast: -0.425, stl: 0.266, blk: 0.706, tpm: -0.133, fgImpact: -0.621, ftImpact: -0.958, to: 1.034 } },
          { name: "Neemias Queta", min: 25, pts: 21, reb: 5, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 9, fga: 11, ftm: 3, fta: 3, composite: 6.92, zScores: { pts: 1.318, reb: 0.373, ast: -0.083, stl: 0.266, blk: 2.007, tpm: -0.796, fgImpact: 3.127, ftImpact: 1.298, to: -0.593 } },
          { name: "Derrick White", min: 30, pts: 6, reb: 7, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: -0.386, reb: 0.996, ast: 0.943, stl: 0.266, blk: -0.595, tpm: 0.53, fgImpact: -1.939, ftImpact: 0, to: 1.034 } },
          { name: "Chris Cenac Jr.", min: 6, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -1.068, reb: -0.56, ast: -0.425, stl: 0.266, blk: -0.595, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 1.034 } },
          { name: "Luka Garza", min: 18, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: -0.273, reb: 0.062, ast: -0.767, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: 1.275, ftImpact: 0, to: 0.221 } },
          { name: "Payton Pritchard", min: 28, pts: 14, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: 0.52, zScores: { pts: 0.523, reb: 0.062, ast: -0.083, stl: 0.266, blk: -0.595, tpm: 1.857, fgImpact: -1.786, ftImpact: 0.866, to: -0.593 } },
          { name: "Ron Harper Jr.", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -6.97, zScores: { pts: -0.841, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -0.272, ftImpact: -2.782, to: 1.034 } },
          { name: "Baylor Scheierman", min: 19, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -1.16, zScores: { pts: -0.159, reb: 0.062, ast: -0.425, stl: -0.769, blk: -0.595, tpm: 0.53, fgImpact: -0.893, ftImpact: 0.866, to: 0.221 } },
          { name: "Jordan Walsh", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.068, reb: -0.56, ast: -0.425, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 1.034 } },
          { name: "Hugo Gonzalez", min: 9, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -1.068, reb: 0.373, ast: -0.767, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 1.034 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 116,
        players: [
          { name: "Anthony Davis", min: 37, pts: 33, reb: 13, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 12, fga: 21, ftm: 8, fta: 10, composite: 9.04, zScores: { pts: 2.682, reb: 2.862, ast: -0.425, stl: 1.301, blk: 0.706, tpm: -0.133, fgImpact: 1.962, ftImpact: 0.68, to: -0.593 } },
          { name: "AJ Dybantsa", min: 41, pts: 20, reb: 11, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 18, ftm: 4, fta: 5, composite: 2.31, zScores: { pts: 1.205, reb: 2.24, ast: 1.626, stl: -0.769, blk: -0.595, tpm: 0.53, fgImpact: -0.86, ftImpact: 0.34, to: -1.406 } },
          { name: "Kyshawn George", min: 38, pts: 24, reb: 9, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 9, fga: 20, ftm: 2, fta: 2, composite: 6.14, zScores: { pts: 1.659, reb: 1.618, ast: 0.259, stl: 0.266, blk: -0.595, tpm: 1.857, fgImpact: -0.01, ftImpact: 0.866, to: 0.221 } },
          { name: "Alex Sarr", min: 24, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.273, reb: -0.56, ast: -0.767, stl: -0.769, blk: 0.706, tpm: -0.133, fgImpact: 0.229, ftImpact: 0, to: 1.034 } },
          { name: "Trae Young", min: 35, pts: 17, reb: 0, ast: 12, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 8, fta: 9, composite: 5.84, zScores: { pts: 0.864, reb: -1.182, ast: 3.336, stl: 1.301, blk: -0.595, tpm: -0.133, fgImpact: -0.043, ftImpact: 2.071, to: 0.221 } },
          { name: "Khris Middleton", min: 18, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.91, zScores: { pts: -1.068, reb: 0.373, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -0.697, ftImpact: 0, to: -0.593 } },
          { name: "Deandre Ayton", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.068, reb: -0.56, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 0.221 } },
          { name: "Tre Mann", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -1.068, reb: -1.182, ast: -0.425, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0, ftImpact: 0, to: 1.034 } },
          { name: "Bub Carrington", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -1.068, reb: -0.56, ast: -0.767, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 1.034 } },
          { name: "Bilal Coulibaly", min: 22, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.56, zScores: { pts: 0.068, reb: -0.249, ast: -0.425, stl: -0.769, blk: -0.595, tpm: 0.53, fgImpact: 0.654, ftImpact: 0, to: 0.221 } },
          { name: "Will Riley", min: 5, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.5, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.133, fgImpact: 0.153, ftImpact: 0, to: 1.034 } },
          { name: "Tre Johnson", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.5, zScores: { pts: -1.068, reb: -0.871, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: -1.046, ftImpact: 0, to: -0.593 } }
        ]
      }
    },
      {
      id: "401909316",
      line: "Dallas Mavericks 120 @ Denver Nuggets 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 120,
        players: [
          { name: "Caleb Martin", min: 30, pts: 13, reb: 4, ast: 4, stl: 5, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 9.98, zScores: { pts: 0.409, reb: 0.062, ast: 0.601, stl: 4.405, blk: 2.007, tpm: 1.194, fgImpact: 1.079, ftImpact: 0, to: 0.221 } },
          { name: "Daniel Gafford", min: 27, pts: 13, reb: 6, ast: 3, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 4, composite: 0.35, zScores: { pts: 0.409, reb: 0.684, ast: 0.259, stl: 0.266, blk: 2.007, tpm: -0.796, fgImpact: 1.853, ftImpact: -3.741, to: -0.593 } },
          { name: "Cooper Flagg", min: 31, pts: 24, reb: 6, ast: 12, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 17, ftm: 7, fta: 9, composite: 4.91, zScores: { pts: 1.659, reb: 0.684, ast: 3.336, stl: -0.769, blk: -0.595, tpm: -0.133, fgImpact: 0.262, ftImpact: 0.247, to: 0.221 } },
          { name: "Zaccharie Risacher", min: 21, pts: 12, reb: 6, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 1.74, zScores: { pts: 0.295, reb: 0.684, ast: -0.425, stl: 0.266, blk: 0.706, tpm: -0.133, fgImpact: 1.079, ftImpact: -0.958, to: 0.221 } },
          { name: "Kyrie Irving", min: 34, pts: 11, reb: 5, ast: 6, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 19, ftm: 0, fta: 0, composite: 0.14, zScores: { pts: 0.182, reb: 0.373, ast: 1.285, stl: 0.266, blk: 0.706, tpm: -0.133, fgImpact: -2.756, ftImpact: 0, to: 0.221 } },
          { name: "P.J. Washington", min: 25, pts: 14, reb: 6, ast: 0, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 3.2, zScores: { pts: 0.523, reb: 0.684, ast: -0.767, stl: 1.301, blk: 0.706, tpm: -0.133, fgImpact: 0.807, ftImpact: -0.958, to: 1.034 } },
          { name: "Naji Marshall", min: 22, pts: 14, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 13, ftm: 1, fta: 1, composite: -0.13, zScores: { pts: 0.523, reb: -0.871, ast: -0.083, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: 0.109, ftImpact: 0.433, to: 0.221 } },
          { name: "Santi Aldama", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -0.727, reb: -0.871, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.133, fgImpact: 0.076, ftImpact: 0, to: 0.221 } },
          { name: "Morez Johnson Jr.", min: 19, pts: 9, reb: 10, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.045, reb: 1.929, ast: -0.425, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: 0.654, ftImpact: 0, to: -0.593 } },
          { name: "Moussa Cisse", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.068, reb: -1.182, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0, ftImpact: 0, to: 1.034 } },
          { name: "Max Christie", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.55, zScores: { pts: -0.841, reb: -0.871, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0, ftImpact: 0.866, to: 0.221 } },
          { name: "Walter Clayton Jr.", min: 14, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.5, reb: -0.56, ast: -0.083, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: -0.196, ftImpact: 0, to: 0.221 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 101,
        players: [
          { name: "Aaron Gordon", min: 24, pts: 1, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -2.77, zScores: { pts: -0.955, reb: -0.249, ast: 0.259, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -1.046, ftImpact: -0.958, to: 1.034 } },
          { name: "Cameron Johnson", min: 34, pts: 17, reb: 5, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 15, ftm: 3, fta: 4, composite: -0.06, zScores: { pts: 0.864, reb: 0.373, ast: 0.259, stl: -0.769, blk: -0.595, tpm: 1.857, fgImpact: -1.361, ftImpact: -0.093, to: -0.593 } },
          { name: "Nikola Jokic", min: 33, pts: 18, reb: 11, ast: 5, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 14, ftm: 5, fta: 5, composite: 2.59, zScores: { pts: 0.977, reb: 2.24, ast: 0.943, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: -0.239, ftImpact: 2.164, to: -3.032 } },
          { name: "Jamal Murray", min: 36, pts: 20, reb: 2, ast: 3, stl: 0, blk: 2, to: 2, tpm: 2, fgm: 6, fga: 17, ftm: 6, fta: 6, composite: 3.39, zScores: { pts: 1.205, reb: -0.56, ast: 0.259, stl: -0.769, blk: 2.007, tpm: 0.53, fgImpact: -1.285, ftImpact: 2.597, to: -0.593 } },
          { name: "Christian Braun", min: 29, pts: 15, reb: 2, ast: 4, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 5.01, zScores: { pts: 0.636, reb: -0.56, ast: 0.601, stl: 0.266, blk: 0.706, tpm: 1.194, fgImpact: 1.079, ftImpact: 0.866, to: 0.221 } },
          { name: "Alpha Diallo", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -0.841, reb: -0.871, ast: -0.425, stl: -0.769, blk: -0.595, tpm: -0.796, fgImpact: 0.425, ftImpact: 0, to: -0.593 } },
          { name: "Marvin Bagley III", min: 12, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.045, reb: -0.249, ast: -0.767, stl: -0.769, blk: -0.595, tpm: -0.133, fgImpact: 0.654, ftImpact: 0, to: 1.034 } },
          { name: "Zeke Nnaji", min: 3, pts: 1, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -4.69, zScores: { pts: -0.955, reb: -0.871, ast: -0.767, stl: 0.266, blk: -0.595, tpm: -0.796, fgImpact: -1.046, ftImpact: -0.958, to: 1.034 } },
          { name: "DaRon Holmes II", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.068, reb: -1.182, ast: -0.767, stl: 0.266, blk: -0.595, tpm: -0.796, fgImpact: -0.349, ftImpact: 0, to: 1.034 } },
          { name: "Spencer Jones", min: 22, pts: 7, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: -0.273, reb: -0.249, ast: -0.425, stl: 0.266, blk: -0.595, tpm: -0.133, fgImpact: 0.153, ftImpact: 0.866, to: 0.221 } },
          { name: "Trevon Brazile", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.068, reb: -0.249, ast: -0.767, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: 0, ftImpact: 0, to: 0.221 } },
          { name: "DeMar DeRozan", min: 17, pts: 9, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: -1.08, zScores: { pts: -0.045, reb: 0.373, ast: -0.425, stl: 0.266, blk: -0.595, tpm: -0.796, fgImpact: 0.305, ftImpact: 0.433, to: -0.593 } },
          { name: "Tyus Jones", min: 12, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -0.841, reb: -0.56, ast: -0.425, stl: -0.769, blk: 0.706, tpm: -0.796, fgImpact: -0.621, ftImpact: 0, to: -0.593 } }
        ]
      }
    }
    ]
  },
    "2026-11-25": {
    games: [
      {
      id: "401909317",
      line: "Miami Heat 104 @ Philadelphia 76ers 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 104,
        players: [
          { name: "Giannis Antetokounmpo", min: 36, pts: 32, reb: 14, ast: 4, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 11, fga: 18, ftm: 10, fta: 13, composite: 6.76, zScores: { pts: 2.543, reb: 2.842, ast: 0.627, stl: 1.557, blk: 0.685, tpm: -0.844, fgImpact: 2.079, ftImpact: 0.335, to: -3.063 } },
          { name: "Bam Adebayo", min: 35, pts: 17, reb: 11, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 16, ftm: 4, fta: 5, composite: 1.46, zScores: { pts: 0.78, reb: 1.97, ast: 0.23, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: -0.88, ftImpact: 0.342, to: -0.697 } },
          { name: "Klay Thompson", min: 31, pts: 7, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.395, reb: -1.229, ast: -0.564, stl: 0.406, blk: 0.685, tpm: -0.112, fgImpact: -1.744, ftImpact: 0, to: 0.88 } },
          { name: "Davion Mitchell", min: 40, pts: 20, reb: 4, ast: 10, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 14, ftm: 3, fta: 6, composite: 1.03, zScores: { pts: 1.133, reb: -0.066, ast: 3.008, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.493, ftImpact: -2.081, to: -1.486 } },
          { name: "Pelle Larsson", min: 28, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.27, zScores: { pts: -0.277, reb: -0.066, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.114, ftImpact: -0.694, to: 0.88 } },
          { name: "Andrew Wiggins", min: 24, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -0.277, reb: -0.647, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.934, ftImpact: 0, to: 0.88 } },
          { name: "Bobby Portis", min: 15, pts: 5, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -0.63, reb: 0.225, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 0.141, ftImpact: 0, to: 0.88 } },
          { name: "Simone Fontecchio", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.217, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: 0, to: 0.88 } },
          { name: "Myron Gardner", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.9, zScores: { pts: -1.217, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0, ftImpact: 0, to: 0.091 } },
          { name: "Ryan Conwell", min: 18, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -0.395, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.114, ftImpact: 0, to: -0.697 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 111,
        players: [
          { name: "LeBron James", min: 35, pts: 25, reb: 10, ast: 12, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 15, ftm: 3, fta: 3, composite: 10.27, zScores: { pts: 1.72, reb: 1.679, ast: 3.802, stl: 0.406, blk: -0.578, tpm: 2.084, fgImpact: 1.612, ftImpact: 1.035, to: -1.486 } },
          { name: "Jabari Walker", min: 17, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -0.395, reb: -0.647, ast: -0.564, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 1.189, ftImpact: 0, to: 0.88 } },
          { name: "Jaylen Brown", min: 17, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -3.77, zScores: { pts: -0.512, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.162, ftImpact: 0.69, to: 0.88 } },
          { name: "Tyrese Maxey", min: 37, pts: 30, reb: 4, ast: 6, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 12, fga: 21, ftm: 3, fta: 4, composite: 3.6, zScores: { pts: 2.308, reb: -0.066, ast: 1.42, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 1.823, ftImpact: -0.003, to: -3.063 } },
          { name: "VJ Edgecombe", min: 36, pts: 18, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 5.61, zScores: { pts: 0.898, reb: 0.516, ast: 1.024, stl: 1.557, blk: -0.578, tpm: 0.62, fgImpact: 0.097, ftImpact: 1.38, to: 0.091 } },
          { name: "Dean Wade", min: 26, pts: 5, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 2, composite: -2.39, zScores: { pts: -0.63, reb: -0.066, ast: -0.961, stl: 0.406, blk: 0.685, tpm: -0.112, fgImpact: -0.511, ftImpact: -2.077, to: 0.88 } },
          { name: "Dominick Barlow", min: 16, pts: 9, reb: 8, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.46, zScores: { pts: -0.16, reb: 1.097, ast: -0.961, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: 0.282, ftImpact: -0.694, to: 0.88 } },
          { name: "Adem Bona", min: 13, pts: 0, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -1.217, reb: 0.516, ast: -0.961, stl: -0.745, blk: 1.947, tpm: -0.844, fgImpact: -0.977, ftImpact: 0, to: 0.88 } },
          { name: "Kentavious Caldwell-Pope", min: 28, pts: 5, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.63, reb: -0.938, ast: 0.23, stl: 1.557, blk: -0.578, tpm: -0.112, fgImpact: -0.511, ftImpact: 0, to: 0.091 } },
          { name: "Anfernee Simons", min: 15, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.512, reb: -0.938, ast: -0.564, stl: 0.406, blk: -0.578, tpm: 0.62, fgImpact: -0.511, ftImpact: 0, to: 0.88 } }
        ]
      }
    },
      {
      id: "401909318",
      line: "Chicago Bulls 107 @ Charlotte Hornets 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 107,
        players: [
          { name: "Isaac Okoro", min: 31, pts: 10, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 3, composite: -2.1, zScores: { pts: -0.042, reb: -0.357, ast: -0.961, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 0.282, ftImpact: -1.732, to: 0.88 } },
          { name: "Matas Buzelis", min: 34, pts: 24, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 15, ftm: 8, fta: 9, composite: 2.19, zScores: { pts: 1.603, reb: 0.225, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.89, ftImpact: 1.722, to: 0.88 } },
          { name: "Nic Claxton", min: 29, pts: 10, reb: 2, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.02, zScores: { pts: -0.042, reb: -0.647, ast: -0.961, stl: 0.406, blk: 4.473, tpm: -0.844, fgImpact: 1.33, ftImpact: 0, to: -0.697 } },
          { name: "Buddy Hield", min: 27, pts: 9, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.77, zScores: { pts: -0.16, reb: -0.066, ast: 0.627, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: -0.114, ftImpact: 0, to: -0.697 } },
          { name: "Josh Giddey", min: 34, pts: 12, reb: 11, ast: 7, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: 0.193, reb: 1.97, ast: 1.817, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.027, ftImpact: 0.69, to: 0.091 } },
          { name: "Zach Collins", min: 19, pts: 6, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: -0.512, reb: -0.357, ast: -0.167, stl: -0.745, blk: 0.685, tpm: 0.62, fgImpact: -0.185, ftImpact: 0, to: 0.091 } },
          { name: "Patrick Williams", min: 15, pts: 11, reb: 1, ast: 0, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: 0.075, reb: -0.938, ast: -0.961, stl: -0.745, blk: 0.685, tpm: 1.352, fgImpact: 0.282, ftImpact: 0, to: -1.486 } },
          { name: "Noa Essengue", min: 11, pts: 5, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.63, reb: -1.229, ast: -0.167, stl: 1.557, blk: -0.578, tpm: -0.112, fgImpact: 0.467, ftImpact: 0, to: 0.88 } },
          { name: "Tre Jones", min: 20, pts: 10, reb: 4, ast: 8, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 5, composite: 1.08, zScores: { pts: -0.042, reb: -0.066, ast: 2.214, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.44, ftImpact: 0.342, to: 0.091 } },
          { name: "Jordan Hawkins", min: 21, pts: 10, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 0.11, zScores: { pts: -0.042, reb: -0.357, ast: -0.167, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.211, ftImpact: 0.345, to: 0.091 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 105,
        players: [
          { name: "Moussa Diabate", min: 38, pts: 14, reb: 14, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 3.45, zScores: { pts: 0.428, reb: 2.842, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: 0.678, ftImpact: 1.38, to: -0.697 } },
          { name: "Brandon Miller", min: 34, pts: 35, reb: 3, ast: 1, stl: 3, blk: 0, to: 4, tpm: 4, fgm: 13, fga: 25, ftm: 5, fta: 5, composite: 6.88, zScores: { pts: 2.895, reb: -0.357, ast: -0.564, stl: 2.708, blk: -0.578, tpm: 2.084, fgImpact: 1.242, ftImpact: 1.725, to: -2.275 } },
          { name: "Naz Reid", min: 35, pts: 18, reb: 8, ast: 2, stl: 0, blk: 2, to: 2, tpm: 2, fgm: 6, fga: 16, ftm: 4, fta: 6, composite: 1.38, zScores: { pts: 0.898, reb: 1.097, ast: -0.167, stl: -0.745, blk: 1.947, tpm: 0.62, fgImpact: -0.88, ftImpact: -0.697, to: -0.697 } },
          { name: "Coby White", min: 25, pts: 11, reb: 5, ast: 6, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 13, ftm: 5, fta: 5, composite: 2.5, zScores: { pts: 0.075, reb: 0.225, ast: 1.42, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: -2.069, ftImpact: 1.725, to: 0.88 } },
          { name: "Sion James", min: 26, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.63, reb: 0.225, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.511, ftImpact: 0, to: 0.091 } },
          { name: "Royce O'Neale", min: 23, pts: 0, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -1.217, reb: 0.516, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.977, ftImpact: 0, to: 0.091 } },
          { name: "Grant Williams", min: 15, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.05, zScores: { pts: -1.217, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: 0, to: 0.88 } },
          { name: "Tidjane Salaun", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.94, zScores: { pts: -0.747, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.255, ftImpact: -0.694, to: 0.091 } },
          { name: "Hannes Steinbach", min: 8, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.865, reb: -0.357, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.396, ftImpact: -0.694, to: 0.88 } },
          { name: "Christian Anderson", min: 28, pts: 15, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 3.66, zScores: { pts: 0.545, reb: -0.938, ast: 0.627, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 0.678, ftImpact: 0.69, to: 0.88 } }
        ]
      }
    },
      {
      id: "401909319",
      line: "Cleveland Cavaliers 102 @ New York Knicks 121 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 102,
        players: [
          { name: "Jarrett Allen", min: 32, pts: 10, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.18, zScores: { pts: -0.042, reb: 0.225, ast: -0.564, stl: 1.557, blk: -0.578, tpm: -0.844, fgImpact: 1.33, ftImpact: 0, to: 0.091 } },
          { name: "James Harden", min: 36, pts: 28, reb: 1, ast: 5, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 7, fga: 19, ftm: 13, fta: 14, composite: 2.02, zScores: { pts: 2.073, reb: -0.938, ast: 1.024, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: -1.136, ftImpact: 3.447, to: -2.275 } },
          { name: "Donovan Mitchell", min: 34, pts: 30, reb: 4, ast: 4, stl: 4, blk: 2, to: 2, tpm: 1, fgm: 12, fga: 24, ftm: 5, fta: 8, composite: 7.32, zScores: { pts: 2.308, reb: -0.066, ast: 0.627, stl: 3.859, blk: 1.947, tpm: -0.112, fgImpact: 0.846, ftImpact: -1.391, to: -0.697 } },
          { name: "Sam Merrill", min: 24, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -5.82, zScores: { pts: -0.63, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -1.162, ftImpact: 0, to: -0.697 } },
          { name: "Peyton Watson", min: 27, pts: 8, reb: 5, ast: 2, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: 2.75, zScores: { pts: -0.277, reb: 0.225, ast: -0.167, stl: 1.557, blk: 1.947, tpm: 0.62, fgImpact: 0.141, ftImpact: -1.387, to: 0.091 } },
          { name: "Mario Hezonja", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.217, reb: -0.357, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: 0, to: 0.88 } },
          { name: "Thomas Bryant", min: 16, pts: 5, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.37, zScores: { pts: -0.63, reb: 1.097, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 0.07, ftImpact: 0.69, to: 0.88 } },
          { name: "Jaylon Tyson", min: 29, pts: 6, reb: 6, ast: 4, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.512, reb: 0.516, ast: 0.627, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -1.162, ftImpact: 0, to: -2.275 } },
          { name: "Tyrese Proctor", min: 16, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.42, zScores: { pts: -0.982, reb: -0.357, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.233, ftImpact: 0, to: 0.88 } },
          { name: "Meleek Thomas", min: 16, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: -0.277, reb: -0.357, ast: -0.564, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: 0.211, ftImpact: 0, to: 0.88 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 121,
        players: [
          { name: "Karl-Anthony Towns", min: 33, pts: 12, reb: 10, ast: 7, stl: 1, blk: 3, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 6.77, zScores: { pts: 0.193, reb: 1.679, ast: 1.817, stl: 0.406, blk: 3.21, tpm: -0.112, fgImpact: 0.282, ftImpact: -0.003, to: -0.697 } },
          { name: "Josh Hart", min: 36, pts: 15, reb: 7, ast: 11, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 3, composite: 5.97, zScores: { pts: 0.545, reb: 0.807, ast: 3.405, stl: 2.708, blk: 0.685, tpm: -0.112, fgImpact: -0.229, ftImpact: -0.348, to: -1.486 } },
          { name: "Mikal Bridges", min: 37, pts: 19, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 3.48, zScores: { pts: 1.015, reb: 1.097, ast: -0.167, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 1.612, ftImpact: 0, to: 0.091 } },
          { name: "Landry Shamet", min: 30, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 1.26, zScores: { pts: 0.075, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 1.189, ftImpact: 0.69, to: 0.88 } },
          { name: "Jalen Brunson", min: 36, pts: 19, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 22, ftm: 5, fta: 6, composite: -1.87, zScores: { pts: 1.015, reb: -0.357, ast: 1.024, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -2.835, ftImpact: 0.687, to: -0.697 } },
          { name: "Tyler Nickel", min: 9, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.63, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: 0.467, ftImpact: 0, to: 0.88 } },
          { name: "Pacome Dadiet", min: 14, pts: 7, reb: 1, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: -0.395, reb: -0.938, ast: -0.167, stl: 0.406, blk: 0.685, tpm: -0.112, fgImpact: -0.114, ftImpact: 0, to: 0.88 } },
          { name: "Mohamed Diawara", min: 4, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.865, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: 0.396, ftImpact: 0, to: 0.88 } },
          { name: "Andre Drummond", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.865, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: 0.396, ftImpact: 0, to: 0.88 } },
          { name: "James Wiseman", min: 6, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.512, reb: 0.807, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.537, ftImpact: 0, to: -0.697 } },
          { name: "Jose Alvarado", min: 19, pts: 21, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 10, ftm: 0, fta: 0, composite: 6.95, zScores: { pts: 1.25, reb: -0.938, ast: 0.23, stl: 1.557, blk: -0.578, tpm: 2.816, fgImpact: 2.519, ftImpact: 0, to: 0.091 } },
          { name: "Tyler Kolek", min: 7, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.217, reb: -0.938, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: 0, to: 0.091 } }
        ]
      }
    },
      {
      id: "401909320",
      line: "Minnesota Timberwolves 113 @ Oklahoma City Thunder 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 113,
        players: [
          { name: "Jaden McDaniels", min: 37, pts: 32, reb: 10, ast: 5, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 11, fga: 15, ftm: 6, fta: 6, composite: 14.43, zScores: { pts: 2.543, reb: 1.679, ast: 1.024, stl: 0.406, blk: 0.685, tpm: 2.084, fgImpact: 3.056, ftImpact: 2.071, to: 0.88 } },
          { name: "Jonathan Kuminga", min: 32, pts: 7, reb: 5, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3.11, zScores: { pts: -0.395, reb: 0.225, ast: -0.564, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: -0.44, ftImpact: -0.694, to: -1.486 } },
          { name: "Rudy Gobert", min: 32, pts: 9, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 6, composite: -4.36, zScores: { pts: -0.16, reb: 0.807, ast: -0.961, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: 0.934, ftImpact: -4.848, to: 0.88 } },
          { name: "Ayo Dosunmu", min: 35, pts: 16, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.663, reb: -0.357, ast: 0.627, stl: 0.406, blk: -0.578, tpm: 2.084, fgImpact: -0.229, ftImpact: 0, to: -1.486 } },
          { name: "LaMelo Ball", min: 29, pts: 19, reb: 7, ast: 8, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 18, ftm: 0, fta: 0, composite: 4.38, zScores: { pts: 1.015, reb: 0.807, ast: 2.214, stl: 0.406, blk: -0.578, tpm: 2.816, fgImpact: -0.81, ftImpact: 0, to: -1.486 } },
          { name: "Trey Lyles", min: 23, pts: 9, reb: 10, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: -0.16, reb: 1.679, ast: -0.564, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.211, ftImpact: 0, to: 0.88 } },
          { name: "Joan Beringer", min: 16, pts: 4, reb: 5, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 6, composite: -0.4, zScores: { pts: -0.747, reb: 0.225, ast: -0.564, stl: -0.745, blk: 3.21, tpm: -0.844, fgImpact: -0.326, ftImpact: -0.697, to: 0.091 } },
          { name: "Terrence Shannon Jr.", min: 20, pts: 8, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 10, ftm: 4, fta: 4, composite: -4.78, zScores: { pts: -0.277, reb: -0.647, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.814, ftImpact: 1.38, to: -1.486 } },
          { name: "Bones Hyland", min: 17, pts: 9, reb: 1, ast: 2, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 1.49, zScores: { pts: -0.16, reb: -0.938, ast: -0.167, stl: 0.406, blk: 1.947, tpm: -0.112, fgImpact: -0.37, ftImpact: 0, to: 0.88 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 106,
        players: [
          { name: "Isaiah Hartenstein", min: 31, pts: 8, reb: 16, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.4, zScores: { pts: -0.277, reb: 3.423, ast: 1.42, stl: 1.557, blk: -0.578, tpm: -0.844, fgImpact: 0.608, ftImpact: 0, to: 0.091 } },
          { name: "Shai Gilgeous-Alexander", min: 37, pts: 32, reb: 3, ast: 5, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 13, fga: 26, ftm: 5, fta: 7, composite: 4.17, zScores: { pts: 2.543, reb: -0.357, ast: 1.024, stl: -0.745, blk: 1.947, tpm: -0.112, fgImpact: 0.916, ftImpact: -0.352, to: -0.697 } },
          { name: "Micah Peavy", min: 25, pts: 2, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -0.982, reb: 0.807, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.255, ftImpact: 0, to: -0.697 } },
          { name: "Ajay Mitchell", min: 31, pts: 25, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 11, fga: 19, ftm: 1, fta: 3, composite: 1.37, zScores: { pts: 1.72, reb: -0.357, ast: 0.23, stl: 0.406, blk: -0.578, tpm: 0.62, fgImpact: 1.753, ftImpact: -1.732, to: -0.697 } },
          { name: "Bennett Stirtz", min: 24, pts: 6, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.23, zScores: { pts: -0.512, reb: -0.938, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: -0.511, ftImpact: -0.694, to: 0.88 } },
          { name: "Alex Caruso", min: 26, pts: 11, reb: 2, ast: 2, stl: 2, blk: 4, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 7.48, zScores: { pts: 0.075, reb: -0.647, ast: -0.167, stl: 1.557, blk: 4.473, tpm: 1.352, fgImpact: -0.044, ftImpact: 0, to: 0.88 } },
          { name: "Kenrich Williams", min: 25, pts: 13, reb: 5, ast: 1, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 4.52, zScores: { pts: 0.31, reb: 0.225, ast: -0.564, stl: 2.708, blk: -0.578, tpm: 1.352, fgImpact: 0.282, ftImpact: 0.69, to: 0.091 } },
          { name: "Jared McCain", min: 28, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 4, composite: -5.81, zScores: { pts: -0.16, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -1.418, ftImpact: -1.387, to: 0.091 } },
          { name: "Nique Clifford", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.74, zScores: { pts: -1.217, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.629, ftImpact: 0, to: 0.88 } }
        ]
      }
    },
      {
      id: "401909321",
      line: "LA Clippers 97 @ Memphis Grizzlies 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 97,
        players: [
          { name: "Brandon Ingram", min: 26, pts: 18, reb: 5, ast: 4, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 19, ftm: 4, fta: 4, composite: -1.71, zScores: { pts: 0.898, reb: 0.225, ast: 0.627, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -1.858, ftImpact: 1.38, to: -2.275 } },
          { name: "Derrick Jones Jr.", min: 23, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -0.747, reb: -0.647, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.511, ftImpact: 0, to: 0.091 } },
          { name: "Rui Hachimura", min: 37, pts: 14, reb: 12, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 13, ftm: 3, fta: 5, composite: 0.7, zScores: { pts: 0.428, reb: 2.26, ast: 1.024, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.625, ftImpact: -1.042, to: 0.091 } },
          { name: "Brook Lopez", min: 18, pts: 6, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 0.09, zScores: { pts: -0.512, reb: -0.357, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 0.467, ftImpact: 0.345, to: 0.88 } },
          { name: "Darius Garland", min: 29, pts: 12, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: 0.193, reb: -0.357, ast: 0.627, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -0.299, ftImpact: 0, to: -0.697 } },
          { name: "Isaiah Jackson", min: 7, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.747, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.793, ftImpact: 0, to: 0.88 } },
          { name: "Baba Miller", min: 5, pts: 9, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 7, fta: 8, composite: 0.09, zScores: { pts: -0.16, reb: -0.938, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: 0.396, ftImpact: 1.377, to: 0.88 } },
          { name: "Yanic Konan Niederhauser", min: 18, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.747, reb: -0.066, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.141, ftImpact: 0, to: 0.88 } },
          { name: "Kris Dunn", min: 22, pts: 12, reb: 6, ast: 4, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 1.43, zScores: { pts: 0.193, reb: 0.516, ast: 0.627, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: 1.004, ftImpact: 0.69, to: -0.697 } },
          { name: "Max Strus", min: 21, pts: 0, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5, zScores: { pts: -1.217, reb: 0.516, ast: -0.961, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -1.629, ftImpact: 0, to: -0.697 } },
          { name: "Kobe Sanders", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -1.217, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: 0, to: 0.88 } },
          { name: "Cam Christie", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.05, zScores: { pts: -1.217, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: 0, to: 0.88 } },
          { name: "Gradey Dick", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.982, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.07, ftImpact: 0, to: 0.88 } },
          { name: "Keaton Wagler", min: 21, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 8, fta: 8, composite: -0.45, zScores: { pts: 0.193, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.511, ftImpact: 2.761, to: 0.88 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 115,
        players: [
          { name: "Kris Murray", min: 32, pts: 8, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 1, composite: -2.95, zScores: { pts: -0.277, reb: -0.066, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.282, ftImpact: -1.039, to: 0.091 } },
          { name: "Cedric Coward", min: 26, pts: 14, reb: 10, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 14, ftm: 2, fta: 3, composite: 2.09, zScores: { pts: 0.428, reb: 1.679, ast: -0.564, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: -0.229, ftImpact: -0.348, to: 0.88 } },
          { name: "Jaylen Wells", min: 27, pts: 19, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 4.89, zScores: { pts: 1.015, reb: 0.516, ast: -0.564, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 1.867, ftImpact: 0, to: 0.88 } },
          { name: "Zach Edey", min: 9, pts: 7, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 1.82, zScores: { pts: -0.395, reb: -0.066, ast: -0.167, stl: -0.745, blk: 1.947, tpm: -0.844, fgImpact: 0.863, ftImpact: 0.345, to: 0.88 } },
          { name: "Ty Jerome", min: 25, pts: 17, reb: 5, ast: 7, stl: 4, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 16, ftm: 2, fta: 2, composite: 8.67, zScores: { pts: 0.78, reb: 0.225, ast: 1.817, stl: 3.859, blk: 0.685, tpm: -0.112, fgImpact: -0.158, ftImpact: 0.69, to: 0.88 } },
          { name: "Olivier-Maxence Prosper", min: 19, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -1.33, zScores: { pts: -0.16, reb: -0.066, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.185, ftImpact: 1.38, to: -0.697 } },
          { name: "Taylor Hendricks", min: 25, pts: 5, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.96, zScores: { pts: -0.63, reb: -1.229, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: 0.141, ftImpact: 0.345, to: 0.88 } },
          { name: "Karim Lopez", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.982, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.255, ftImpact: 0, to: 0.88 } },
          { name: "Isaiah Stewart", min: 14, pts: 10, reb: 3, ast: 1, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.04, zScores: { pts: -0.042, reb: -0.357, ast: -0.564, stl: 0.406, blk: 1.947, tpm: 0.62, fgImpact: 0.934, ftImpact: 0, to: 0.091 } },
          { name: "Quinten Post", min: 14, pts: 0, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.217, reb: -0.066, ast: -0.961, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.977, ftImpact: 0, to: 0.88 } },
          { name: "Cam Spencer", min: 24, pts: 16, reb: 0, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 0.46, zScores: { pts: 0.663, reb: -1.229, ast: 0.627, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: 1.797, ftImpact: 0, to: -0.697 } },
          { name: "Jahmai Mashack", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.217, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0, ftImpact: 0, to: 0.88 } },
          { name: "Javon Small", min: 17, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -2.9, zScores: { pts: -0.277, reb: -0.647, ast: -0.564, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -1.488, ftImpact: 0.69, to: 0.091 } }
        ]
      }
    },
      {
      id: "401909322",
      line: "Brooklyn Nets 104 @ Milwaukee Bucks 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 104,
        players: [
          { name: "Julius Randle", min: 39, pts: 28, reb: 9, ast: 3, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 10, fga: 16, ftm: 6, fta: 8, composite: 2.71, zScores: { pts: 2.073, reb: 1.388, ast: 0.23, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: 2.008, ftImpact: -0.007, to: -2.275 } },
          { name: "Michael Porter Jr.", min: 34, pts: 12, reb: 11, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 14, ftm: 2, fta: 3, composite: 1.31, zScores: { pts: 0.193, reb: 1.97, ast: 0.627, stl: 0.406, blk: -0.578, tpm: 0.62, fgImpact: -1.673, ftImpact: -0.348, to: 0.091 } },
          { name: "Danny Wolf", min: 19, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -0.63, reb: -1.229, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -1.162, ftImpact: 0, to: 0.091 } },
          { name: "Day'Ron Sharpe", min: 31, pts: 11, reb: 14, ast: 5, stl: 4, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 10.87, zScores: { pts: 0.075, reb: 2.842, ast: 1.024, stl: 3.859, blk: 1.947, tpm: -0.112, fgImpact: 0.352, ftImpact: 0, to: 0.88 } },
          { name: "Mikel Brown Jr.", min: 23, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -3.84, zScores: { pts: -0.512, reb: -0.647, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -1.488, ftImpact: 0.69, to: -0.697 } },
          { name: "Grant Nelson", min: 13, pts: 1, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.49, zScores: { pts: -1.1, reb: 0.516, ast: -0.961, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: -0.694, to: 0.091 } },
          { name: "Noah Clowney", min: 27, pts: 17, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 2.53, zScores: { pts: 0.78, reb: 0.225, ast: -0.564, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 0.819, ftImpact: 0, to: 0.091 } },
          { name: "Moritz Wagner", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.09, zScores: { pts: -0.982, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: 0.69, to: 0.88 } },
          { name: "Terance Mann", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.02, zScores: { pts: -1.217, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: 0, to: 0.88 } },
          { name: "Keon Ellis", min: 23, pts: 7, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.29, zScores: { pts: -0.395, reb: -0.647, ast: 0.23, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: -0.185, ftImpact: 0.69, to: 0.88 } },
          { name: "Egor Demin", min: 25, pts: 15, reb: 3, ast: 4, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 5, fta: 7, composite: -0.75, zScores: { pts: 0.545, reb: -0.357, ast: 0.627, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: 0.027, ftImpact: -0.352, to: -1.486 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 97,
        players: [
          { name: "Kyle Kuzma", min: 31, pts: 13, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 2, composite: -2.14, zScores: { pts: 0.31, reb: -0.357, ast: -0.167, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.027, ftImpact: -2.077, to: 0.091 } },
          { name: "Jaime Jaquez Jr.", min: 35, pts: 21, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 15, ftm: 2, fta: 4, composite: 3.29, zScores: { pts: 1.25, reb: 0.225, ast: 0.627, stl: 1.557, blk: -0.578, tpm: -0.112, fgImpact: 1.612, ftImpact: -1.387, to: 0.091 } },
          { name: "Myles Turner", min: 26, pts: 3, reb: 6, ast: 2, stl: 1, blk: 3, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: -0.865, reb: 0.516, ast: -0.167, stl: 0.406, blk: 3.21, tpm: -0.112, fgImpact: 0.07, ftImpact: 0, to: -1.486 } },
          { name: "Tyler Herro", min: 37, pts: 28, reb: 2, ast: 5, stl: 3, blk: 0, to: 5, tpm: 3, fgm: 10, fga: 20, ftm: 5, fta: 5, composite: 5.3, zScores: { pts: 2.073, reb: -0.647, ast: 1.024, stl: 2.708, blk: -0.578, tpm: 1.352, fgImpact: 0.705, ftImpact: 1.725, to: -3.063 } },
          { name: "Ryan Rollins", min: 19, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 2, composite: -2.84, zScores: { pts: -0.982, reb: -0.357, ast: 0.23, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -2.281, ftImpact: 0.69, to: 0.88 } },
          { name: "Nate Ament", min: 21, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.277, reb: -0.357, ast: -0.961, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: 0.211, ftImpact: 0, to: 0.091 } },
          { name: "Kel'el Ware", min: 22, pts: 13, reb: 14, ast: 2, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 4.2, zScores: { pts: 0.31, reb: 2.842, ast: -0.167, stl: -0.745, blk: 1.947, tpm: -0.112, fgImpact: 1.075, ftImpact: -1.039, to: 0.091 } },
          { name: "Caris LeVert", min: 12, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.982, reb: -0.938, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.07, ftImpact: 0, to: 0.88 } },
          { name: "AJ Green", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.67, zScores: { pts: -1.217, reb: -1.229, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.977, ftImpact: 0, to: 0.88 } },
          { name: "Brayden Burries", min: 22, pts: 3, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -5.78, zScores: { pts: -0.865, reb: -0.357, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.233, ftImpact: -0.694, to: -0.697 } },
          { name: "Kasparas Jakucionis", min: 12, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.747, reb: -0.066, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.837, ftImpact: 0, to: 0.88 } }
        ]
      }
    },
      {
      id: "401909323",
      line: "Phoenix Suns 104 @ Houston Rockets 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 104,
        players: [
          { name: "Dillon Brooks", min: 31, pts: 12, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 0.48, zScores: { pts: 0.193, reb: 0.516, ast: 0.627, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.625, ftImpact: 0.69, to: 0.091 } },
          { name: "Miles Bridges", min: 25, pts: 2, reb: 8, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.982, reb: 1.097, ast: 0.627, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -1.884, ftImpact: 0, to: 0.88 } },
          { name: "Oso Ighodaro", min: 20, pts: 13, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 3, composite: 0.62, zScores: { pts: 0.31, reb: -0.647, ast: -0.167, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: 1.726, ftImpact: -1.732, to: 0.88 } },
          { name: "Devin Booker", min: 36, pts: 25, reb: 0, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 18, ftm: 11, fta: 12, composite: 1.7, zScores: { pts: 1.72, reb: -1.229, ast: 1.024, stl: 0.406, blk: -0.578, tpm: 0.62, fgImpact: -1.532, ftImpact: 2.757, to: -1.486 } },
          { name: "Jalen Green", min: 35, pts: 16, reb: 4, ast: 5, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 8, fga: 21, ftm: 0, fta: 0, composite: 0.89, zScores: { pts: 0.663, reb: -0.066, ast: 1.024, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: -1.065, ftImpact: 0, to: 0.091 } },
          { name: "Ryan Dunn", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.217, reb: -0.647, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0, ftImpact: 0, to: 0.88 } },
          { name: "Khaman Maluach", min: 25, pts: 12, reb: 6, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 6, composite: -0.6, zScores: { pts: 0.193, reb: 0.516, ast: -0.961, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: 1.585, ftImpact: -0.697, to: -1.486 } },
          { name: "Luke Kennard", min: 19, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 0.1, zScores: { pts: -0.277, reb: -0.938, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 0.537, ftImpact: 0.345, to: 0.88 } },
          { name: "Jordan Goodwin", min: 17, pts: 11, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 0.44, zScores: { pts: 0.075, reb: 0.225, ast: -0.961, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -0.114, ftImpact: 1.035, to: 0.88 } },
          { name: "Collin Gillespie", min: 22, pts: 5, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -0.34, zScores: { pts: -0.63, reb: -0.066, ast: -0.167, stl: 1.557, blk: -0.578, tpm: -0.844, fgImpact: -0.837, ftImpact: 0.345, to: 0.88 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 116,
        players: [
          { name: "Kevin Durant", min: 33, pts: 20, reb: 10, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 5, fta: 6, composite: 3.31, zScores: { pts: 1.133, reb: 1.679, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 0.168, ftImpact: 0.687, to: 0.091 } },
          { name: "Jabari Smith Jr.", min: 32, pts: 13, reb: 4, ast: 1, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: 1.66, zScores: { pts: 0.31, reb: -0.066, ast: -0.564, stl: 0.406, blk: 1.947, tpm: 0.62, fgImpact: -0.044, ftImpact: -1.042, to: 0.091 } },
          { name: "Alperen Sengun", min: 32, pts: 23, reb: 11, ast: 11, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 17, ftm: 2, fta: 6, composite: 2.9, zScores: { pts: 1.485, reb: 1.97, ast: 3.405, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.96, ftImpact: -3.464, to: -1.486 } },
          { name: "Fred VanVleet", min: 34, pts: 13, reb: 3, ast: 6, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: 0.31, reb: -0.357, ast: 1.42, stl: 0.406, blk: 0.685, tpm: 1.352, fgImpact: -0.299, ftImpact: 0, to: 0.88 } },
          { name: "Amen Thompson", min: 36, pts: 18, reb: 10, ast: 4, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 4, fta: 9, composite: 0.33, zScores: { pts: 0.898, reb: 1.679, ast: 0.627, stl: -0.745, blk: 1.947, tpm: -0.844, fgImpact: 0.493, ftImpact: -3.813, to: 0.091 } },
          { name: "Tari Eason", min: 15, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.395, reb: -0.647, ast: -0.961, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 1.189, ftImpact: 0, to: -1.486 } },
          { name: "Steven Adams", min: 16, pts: 6, reb: 7, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: 0.76, zScores: { pts: -0.512, reb: 0.807, ast: -0.564, stl: 1.557, blk: 0.685, tpm: -0.844, fgImpact: 0.141, ftImpact: -1.387, to: 0.88 } },
          { name: "Marcus Smart", min: 18, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -0.747, reb: -0.357, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.511, ftImpact: 0, to: 0.091 } },
          { name: "Bogdan Bogdanovic", min: 10, pts: 5, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.63, reb: -1.229, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.112, fgImpact: 0.141, ftImpact: 0, to: 0.091 } },
          { name: "Reed Sheppard", min: 15, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.395, reb: -0.938, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: 0.211, ftImpact: 0, to: 0.091 } }
        ]
      }
    },
      {
      id: "401909324",
      line: "Sacramento Kings 110 @ Golden State Warriors 129 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 110,
        players: [
          { name: "Domantas Sabonis", min: 37, pts: 27, reb: 10, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 9, ftm: 10, fta: 12, composite: 9.08, zScores: { pts: 1.955, reb: 1.679, ast: 1.42, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 2.845, ftImpact: 1.374, to: 0.091 } },
          { name: "De'Andre Hunter", min: 39, pts: 15, reb: 7, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: 2.61, zScores: { pts: 0.545, reb: 0.807, ast: 0.23, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 0.352, ftImpact: -1.387, to: 0.88 } },
          { name: "Keegan Murray", min: 42, pts: 18, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 19, ftm: 0, fta: 0, composite: 0, zScores: { pts: 0.898, reb: -0.066, ast: -0.167, stl: 0.406, blk: -0.578, tpm: 0.62, fgImpact: -0.414, ftImpact: 0, to: -0.697 } },
          { name: "Emanuel Sharp", min: 25, pts: 9, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.67, zScores: { pts: -0.16, reb: -0.647, ast: 0.23, stl: 0.406, blk: -0.578, tpm: 1.352, fgImpact: 0.211, ftImpact: 0, to: -1.486 } },
          { name: "Darius Acuff Jr.", min: 37, pts: 22, reb: 4, ast: 9, stl: 0, blk: 0, to: 5, tpm: 3, fgm: 9, fga: 24, ftm: 1, fta: 2, composite: -1.14, zScores: { pts: 1.368, reb: -0.066, ast: 2.611, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: -1.321, ftImpact: -0.694, to: -3.063 } },
          { name: "Leaky Black", min: 20, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.865, reb: -0.066, ast: -0.167, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -1.233, ftImpact: 0, to: 0.091 } },
          { name: "Precious Achiuwa", min: 17, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: 0.075, reb: -0.066, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 1.33, ftImpact: 0, to: -0.697 } },
          { name: "Alex Karaban", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -1.217, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0, ftImpact: 0, to: 0.091 } },
          { name: "Dylan Cardwell", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.217, reb: -0.357, ast: -0.961, stl: -0.745, blk: 1.947, tpm: -0.844, fgImpact: -0.326, ftImpact: 0, to: -0.697 } },
          { name: "Malik Monk", min: 13, pts: 5, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2, zScores: { pts: -0.63, reb: -1.229, ast: 0.627, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.185, ftImpact: 0.345, to: 0.091 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 129,
        players: [
          { name: "Draymond Green", min: 26, pts: 6, reb: 4, ast: 11, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.24, zScores: { pts: -0.512, reb: -0.066, ast: 3.405, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -0.185, ftImpact: 0, to: -0.697 } },
          { name: "Yaxel Lendeborg", min: 31, pts: 15, reb: 8, ast: 2, stl: 3, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 2.5, zScores: { pts: 0.545, reb: 1.097, ast: -0.167, stl: 2.708, blk: 0.685, tpm: -0.844, fgImpact: 0.749, ftImpact: -0.003, to: -2.275 } },
          { name: "Charles Bassey", min: 22, pts: 10, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 0.51, zScores: { pts: -0.042, reb: 0.807, ast: -0.564, stl: -0.745, blk: 1.947, tpm: -0.844, fgImpact: -0.044, ftImpact: 0.69, to: -0.697 } },
          { name: "De'Anthony Melton", min: 27, pts: 24, reb: 4, ast: 7, stl: 1, blk: 1, to: 4, tpm: 8, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 8.4, zScores: { pts: 1.603, reb: -0.066, ast: 1.817, stl: 0.406, blk: 0.685, tpm: 5.012, fgImpact: 1.216, ftImpact: 0, to: -2.275 } },
          { name: "Brandin Podziemski", min: 32, pts: 13, reb: 2, ast: 6, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 1, composite: 4.05, zScores: { pts: 0.31, reb: -0.647, ast: 1.42, stl: 0.406, blk: 0.685, tpm: 1.352, fgImpact: 0.678, ftImpact: -1.039, to: 0.88 } },
          { name: "Georges Niang", min: 19, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: 0.075, reb: -0.357, ast: -0.167, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: 0.282, ftImpact: 0, to: 0.091 } },
          { name: "Gui Santos", min: 24, pts: 22, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 11, ftm: 4, fta: 4, composite: 6.5, zScores: { pts: 1.368, reb: -0.357, ast: -0.564, stl: 1.557, blk: -0.578, tpm: 0.62, fgImpact: 2.193, ftImpact: 1.38, to: 0.88 } },
          { name: "Al Horford", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.982, reb: -0.647, ast: -0.167, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: -0.255, ftImpact: 0, to: 0.091 } },
          { name: "Gary Payton II", min: 17, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.42, zScores: { pts: -0.16, reb: -0.357, ast: -0.564, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 0.211, ftImpact: 0.69, to: 0.88 } },
          { name: "Brandon Williams", min: 13, pts: 14, reb: 2, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 1, composite: -1.35, zScores: { pts: 0.428, reb: -0.647, ast: 0.23, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: 0.493, ftImpact: -1.039, to: 0.091 } },
          { name: "Will Richard", min: 17, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.865, reb: -0.647, ast: -0.564, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: 0.07, ftImpact: 0, to: 0.88 } }
        ]
      }
    },
      {
      id: "401909325",
      line: "San Antonio Spurs 111 @ Portland Trail Blazers 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 111,
        players: [
          { name: "Harrison Barnes", min: 15, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.63, reb: -1.229, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: 0.793, ftImpact: 0, to: 0.88 } },
          { name: "Julian Champagnie", min: 37, pts: 11, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 3, composite: -0.85, zScores: { pts: 0.075, reb: -0.066, ast: -0.564, stl: 0.406, blk: 0.685, tpm: -0.112, fgImpact: -1.021, ftImpact: -0.348, to: 0.091 } },
          { name: "Victor Wembanyama", min: 35, pts: 44, reb: 16, ast: 3, stl: 1, blk: 2, to: 3, tpm: 3, fgm: 17, fga: 30, ftm: 7, fta: 10, composite: 11.63, zScores: { pts: 3.953, reb: 3.423, ast: 0.23, stl: 0.406, blk: 1.947, tpm: 1.352, fgImpact: 2.502, ftImpact: -0.7, to: -1.486 } },
          { name: "Devin Vassell", min: 38, pts: 18, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 16, ftm: 3, fta: 4, composite: 2.78, zScores: { pts: 0.898, reb: -0.357, ast: -0.564, stl: 1.557, blk: 0.685, tpm: 1.352, fgImpact: -0.88, ftImpact: -0.003, to: 0.091 } },
          { name: "Stephon Castle", min: 34, pts: 20, reb: 6, ast: 9, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 18, ftm: 6, fta: 6, composite: 2.61, zScores: { pts: 1.133, reb: 0.516, ast: 2.611, stl: -0.745, blk: -0.578, tpm: 0.62, fgImpact: -1.532, ftImpact: 2.071, to: -1.486 } },
          { name: "Keldon Johnson", min: 33, pts: 3, reb: 12, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -2.25, zScores: { pts: -0.865, reb: 2.26, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.844, fgImpact: -0.977, ftImpact: -0.003, to: -1.486 } },
          { name: "Carter Bryant", min: 14, pts: 2, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.982, reb: 0.516, ast: -0.564, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: -0.255, ftImpact: 0, to: 0.091 } },
          { name: "Luke Kornet", min: 13, pts: 4, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.49, zScores: { pts: -0.747, reb: 0.225, ast: 0.23, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.396, ftImpact: 0.69, to: 0.88 } },
          { name: "Jordan McLaughlin", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -0.747, reb: -0.647, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: 0.467, ftImpact: 0, to: 0.88 } },
          { name: "Ja'Kobi Gillespie", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.05, zScores: { pts: -1.217, reb: -0.938, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: 0, to: 0.88 } }
        ]
      },
      home: {
        abbr: "POR", name: "Portland Trail Blazers", score: 116,
        players: [
          { name: "Toumani Camara", min: 31, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -1.22, zScores: { pts: -0.277, reb: -0.066, ast: -0.167, stl: 0.406, blk: -0.578, tpm: -0.112, fgImpact: -0.511, ftImpact: -0.003, to: 0.091 } },
          { name: "Deni Avdija", min: 36, pts: 33, reb: 12, ast: 7, stl: 2, blk: 0, to: 2, tpm: 5, fgm: 11, fga: 21, ftm: 6, fta: 8, composite: 10.93, zScores: { pts: 2.66, reb: 2.26, ast: 1.817, stl: 1.557, blk: -0.578, tpm: 2.816, fgImpact: 1.101, ftImpact: -0.007, to: -0.697 } },
          { name: "Donovan Clingan", min: 21, pts: 5, reb: 8, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -0.6, zScores: { pts: -0.63, reb: 1.097, ast: -0.167, stl: -0.745, blk: 0.685, tpm: -0.844, fgImpact: -0.185, ftImpact: -0.694, to: 0.88 } },
          { name: "Damian Lillard", min: 34, pts: 29, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 20, ftm: 10, fta: 10, composite: 8.74, zScores: { pts: 2.19, reb: -0.357, ast: 1.817, stl: 1.557, blk: -0.578, tpm: 2.816, fgImpact: -1.462, ftImpact: 3.451, to: -0.697 } },
          { name: "Sidy Cissoko", min: 30, pts: 16, reb: 4, ast: 2, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 5.41, zScores: { pts: 0.663, reb: -0.066, ast: -0.167, stl: 1.557, blk: 0.685, tpm: 2.084, fgImpact: -0.229, ftImpact: 0, to: 0.88 } },
          { name: "Robert Williams III", min: 21, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -1.18, zScores: { pts: -0.747, reb: -0.357, ast: -0.961, stl: 0.406, blk: 0.685, tpm: -0.844, fgImpact: 0.793, ftImpact: -1.039, to: 0.88 } },
          { name: "Yang Hansen", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.217, reb: -0.647, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.326, ftImpact: 0, to: 0.88 } },
          { name: "Jrue Holiday", min: 32, pts: 11, reb: 6, ast: 7, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: 0.075, reb: 0.516, ast: 1.817, stl: -0.745, blk: -0.578, tpm: 1.352, fgImpact: -1.673, ftImpact: 0, to: -0.697 } },
          { name: "Scoot Henderson", min: 23, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: -2.49, zScores: { pts: -0.042, reb: 0.225, ast: -0.564, stl: -0.745, blk: -0.578, tpm: -0.112, fgImpact: -0.766, ftImpact: -0.003, to: 0.091 } },
          { name: "Jayson Kent", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -6.55, zScores: { pts: -1.217, reb: -0.357, ast: -0.961, stl: -0.745, blk: -0.578, tpm: -0.844, fgImpact: -0.652, ftImpact: -2.077, to: 0.88 } }
        ]
      }
    }
    ]
  },
    "2026-11-27": {
    games: [
      {
      id: "401909326",
      line: "Miami Heat 108 @ New York Knicks 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 108,
        players: [
          { name: "Giannis Antetokounmpo", min: 32, pts: 22, reb: 23, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 10, fga: 19, ftm: 2, fta: 6, composite: 1.99, zScores: { pts: 1.562, reb: 5.343, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 1.158, ftImpact: -3.755, to: -0.35 } },
          { name: "Bam Adebayo", min: 37, pts: 25, reb: 7, ast: 0, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 10, fga: 16, ftm: 4, fta: 7, composite: 5.27, zScores: { pts: 1.95, reb: 0.794, ast: -0.947, stl: 0.111, blk: 2.288, tpm: -0.073, fgImpact: 2.16, ftImpact: -1.974, to: 0.961 } },
          { name: "Klay Thompson", min: 21, pts: 6, reb: 2, ast: 7, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 2.15, zScores: { pts: -0.509, reb: -0.627, ast: 1.855, stl: 1.83, blk: -0.589, tpm: 0.737, fgImpact: -1.504, ftImpact: 0, to: 0.961 } },
          { name: "Davion Mitchell", min: 36, pts: 12, reb: 1, ast: 9, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 0.88, zScores: { pts: 0.267, reb: -0.912, ast: 2.655, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: -0.338, ftImpact: -0.096, to: -1.006 } },
          { name: "Pelle Larsson", min: 30, pts: 11, reb: 1, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -1.07, zScores: { pts: 0.138, reb: -0.912, ast: 0.254, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 0.33, ftImpact: 0.674, to: -1.006 } },
          { name: "Andrew Wiggins", min: 24, pts: 7, reb: 4, ast: 2, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 2.82, zScores: { pts: -0.38, reb: -0.059, ast: -0.147, stl: 1.83, blk: 0.85, tpm: -0.073, fgImpact: -0.837, ftImpact: 0.674, to: 0.961 } },
          { name: "Bobby Portis", min: 15, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -1.56, zScores: { pts: -0.121, reb: -0.627, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.086, ftImpact: 0.674, to: 0.961 } },
          { name: "Myron Gardner", min: 11, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.86, zScores: { pts: -0.639, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: 0.416, ftImpact: 0.674, to: 0.961 } },
          { name: "Tim Hardaway Jr.", min: 9, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.898, reb: -1.196, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.585, ftImpact: 0, to: 0.961 } },
          { name: "Ryan Conwell", min: 25, pts: 8, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 0.03, zScores: { pts: -0.251, reb: -0.627, ast: -0.547, stl: 1.83, blk: -0.589, tpm: 0.737, fgImpact: -1.504, ftImpact: 0.674, to: 0.305 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 105,
        players: [
          { name: "Karl-Anthony Towns", min: 34, pts: 19, reb: 10, ast: 4, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 12, ftm: 4, fta: 6, composite: 2.87, zScores: { pts: 1.174, reb: 1.647, ast: 0.654, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 1.245, ftImpact: -0.867, to: -1.006 } },
          { name: "Josh Hart", min: 32, pts: 6, reb: 9, ast: 8, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: 0.06, zScores: { pts: -0.509, reb: 1.363, ast: 2.255, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.17, ftImpact: -0.77, to: 0.305 } },
          { name: "Mikal Bridges", min: 34, pts: 16, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 1.78, zScores: { pts: 0.785, reb: 0.51, ast: -0.147, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: 1.579, ftImpact: 0, to: -0.35 } },
          { name: "Landry Shamet", min: 38, pts: 13, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.81, zScores: { pts: 0.397, reb: 0.794, ast: 0.254, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: 0.078, ftImpact: 0.674, to: 0.305 } },
          { name: "Jalen Brunson", min: 40, pts: 27, reb: 3, ast: 8, stl: 3, blk: 0, to: 5, tpm: 2, fgm: 8, fga: 19, ftm: 9, fta: 10, composite: 5.37, zScores: { pts: 2.209, reb: -0.343, ast: 2.255, stl: 1.83, blk: -0.589, tpm: 0.737, fgImpact: -0.342, ftImpact: 1.926, to: -2.317 } },
          { name: "Tyler Nickel", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.68, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.334, ftImpact: 0, to: 0.305 } },
          { name: "Pacome Dadiet", min: 21, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.768, reb: -0.343, ast: -0.547, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 0, to: 0.961 } },
          { name: "Mohamed Diawara", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.67, zScores: { pts: -1.286, reb: -0.912, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.961 } },
          { name: "James Wiseman", min: 14, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 3, fta: 5, composite: -2.97, zScores: { pts: 0.138, reb: -0.912, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: 1.665, ftImpact: -1.204, to: -0.35 } },
          { name: "Jose Alvarado", min: 15, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 4, fta: 5, composite: -1.94, zScores: { pts: -0.38, reb: -0.627, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: 0.082, ftImpact: 0.241, to: 0.305 } },
          { name: "Tyler Kolek", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.02, zScores: { pts: -1.027, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.585, ftImpact: 0, to: 0.961 } }
        ]
      }
    },
      {
      id: "401909327",
      line: "Milwaukee Bucks 98 @ Detroit Pistons 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 98,
        players: [
          { name: "Kyle Kuzma", min: 30, pts: 11, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 13, ftm: 0, fta: 2, composite: -0.9, zScores: { pts: 0.138, reb: -0.343, ast: 0.254, stl: -0.748, blk: 0.85, tpm: 1.548, fgImpact: -1.339, ftImpact: -2.215, to: 0.961 } },
          { name: "Jaime Jaquez Jr.", min: 35, pts: 16, reb: 11, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: 3.65, zScores: { pts: 0.785, reb: 1.931, ast: 0.254, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: 0.911, ftImpact: -0.77, to: -0.35 } },
          { name: "Myles Turner", min: 29, pts: 7, reb: 12, ast: 1, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 2.91, zScores: { pts: -0.38, reb: 2.216, ast: -0.547, stl: -0.748, blk: 2.288, tpm: -0.073, fgImpact: -0.169, ftImpact: 0.674, to: -0.35 } },
          { name: "Tyler Herro", min: 35, pts: 20, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 15, ftm: 4, fta: 4, composite: 1.6, zScores: { pts: 1.303, reb: -0.343, ast: 0.654, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: 0.243, ftImpact: 1.348, to: -1.006 } },
          { name: "Ryan Rollins", min: 30, pts: 12, reb: 4, ast: 6, stl: 6, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 3.97, zScores: { pts: 0.267, reb: -0.059, ast: 1.455, stl: 4.408, blk: -0.589, tpm: 0.737, fgImpact: -0.589, ftImpact: 0, to: -1.662 } },
          { name: "Pete Nance", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.305 } },
          { name: "Nate Ament", min: 13, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.286, reb: -0.059, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.305 } },
          { name: "Kel'el Ware", min: 20, pts: 7, reb: 7, ast: 2, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: -0.38, reb: 0.794, ast: -0.147, stl: -0.748, blk: 2.288, tpm: -0.073, fgImpact: -0.086, ftImpact: 0, to: -0.35 } },
          { name: "Caris LeVert", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.027, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.416, ftImpact: 0, to: 0.961 } },
          { name: "AJ Green", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.286, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.334, ftImpact: 0, to: 0.961 } },
          { name: "Brayden Burries", min: 28, pts: 23, reb: 6, ast: 1, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 9, fga: 17, ftm: 3, fta: 3, composite: 2.34, zScores: { pts: 1.691, reb: 0.51, ast: -0.547, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: 1.076, ftImpact: 1.011, to: -1.662 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 113,
        players: [
          { name: "John Collins", min: 25, pts: 12, reb: 8, ast: 1, stl: 3, blk: 1, to: 4, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 3, composite: 0.95, zScores: { pts: 0.267, reb: 1.078, ast: -0.547, stl: 1.83, blk: 0.85, tpm: -0.073, fgImpact: 1.08, ftImpact: -1.878, to: -1.662 } },
          { name: "Javonte Green", min: 28, pts: 10, reb: 11, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 1.15, zScores: { pts: 0.008, reb: 1.931, ast: -0.947, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: -0.338, ftImpact: -0.77, to: 0.961 } },
          { name: "Kevin Huerter", min: 24, pts: 6, reb: 2, ast: 5, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -2.69, zScores: { pts: -0.509, reb: -0.627, ast: 1.054, stl: -0.748, blk: 2.288, tpm: -0.884, fgImpact: -1.17, ftImpact: -0.433, to: -1.662 } },
          { name: "Ausar Thompson", min: 26, pts: 12, reb: 6, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: 0.34, zScores: { pts: 0.267, reb: 0.51, ast: 0.654, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0.495, ftImpact: -1.107, to: 0.305 } },
          { name: "Daniss Jenkins", min: 28, pts: 13, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.397, reb: -0.627, ast: 0.254, stl: 0.971, blk: -0.589, tpm: 1.548, fgImpact: -0.255, ftImpact: 0, to: -1.006 } },
          { name: "Paul Reed", min: 23, pts: 14, reb: 7, ast: 1, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 5.39, zScores: { pts: 0.526, reb: 0.794, ast: -0.547, stl: 0.971, blk: 0.85, tpm: 0.737, fgImpact: 1.08, ftImpact: 0.674, to: 0.305 } },
          { name: "Ronald Holland II", min: 20, pts: 7, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 8, ftm: 4, fta: 6, composite: -3.37, zScores: { pts: -0.38, reb: 0.794, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.92, ftImpact: -0.867, to: 0.961 } },
          { name: "Isaiah Joe", min: 27, pts: 22, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 15, ftm: 3, fta: 3, composite: 5.81, zScores: { pts: 1.562, reb: -0.912, ast: 0.254, stl: 0.111, blk: -0.589, tpm: 3.169, fgImpact: 0.243, ftImpact: 1.011, to: 0.961 } },
          { name: "Elijah Harkless", min: 27, pts: 14, reb: 4, ast: 8, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 5.04, zScores: { pts: 0.526, reb: -0.059, ast: 2.255, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: -0.004, ftImpact: 0.241, to: 0.961 } },
          { name: "Chaz Lanier", min: 13, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.898, reb: -0.912, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: 0.961 } }
        ]
      }
    },
      {
      id: "401909328",
      line: "Philadelphia 76ers 111 @ Indiana Pacers 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 111,
        players: [
          { name: "LeBron James", min: 27, pts: 21, reb: 7, ast: 6, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 6.21, zScores: { pts: 1.432, reb: 0.794, ast: 1.455, stl: -0.748, blk: 0.85, tpm: 1.548, fgImpact: 1.661, ftImpact: -0.433, to: -0.35 } },
          { name: "Dominick Barlow", min: 18, pts: 12, reb: 8, ast: 1, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 6.3, zScores: { pts: 0.267, reb: 1.078, ast: -0.547, stl: 0.971, blk: 2.288, tpm: -0.884, fgImpact: 2.164, ftImpact: 0, to: 0.961 } },
          { name: "Joel Embiid", min: 28, pts: 14, reb: 11, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: 3.16, zScores: { pts: 0.526, reb: 1.931, ast: 0.254, stl: 1.83, blk: -0.589, tpm: -0.073, fgImpact: -0.923, ftImpact: -0.096, to: 0.305 } },
          { name: "Tyrese Maxey", min: 29, pts: 14, reb: 1, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 13, ftm: 8, fta: 8, composite: -1.55, zScores: { pts: 0.526, reb: -0.912, ast: 1.455, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -2.089, ftImpact: 2.696, to: -1.006 } },
          { name: "VJ Edgecombe", min: 32, pts: 9, reb: 5, ast: 7, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.49, zScores: { pts: -0.121, reb: 0.225, ast: 1.855, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: 0.997, ftImpact: 0, to: -0.35 } },
          { name: "Jabari Walker", min: 23, pts: 4, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.3, zScores: { pts: -0.768, reb: -0.059, ast: -0.547, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: -0.77, to: -0.35 } },
          { name: "Justin Edwards", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -0.898, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: 0.305 } },
          { name: "Tacko Fall", min: 4, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.768, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.833, ftImpact: 0, to: 0.305 } },
          { name: "Adem Bona", min: 14, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.286, reb: -0.343, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.961 } },
          { name: "Kentavious Caldwell-Pope", min: 21, pts: 8, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.04, zScores: { pts: -0.251, reb: -1.196, ast: -0.547, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: 1.249, ftImpact: 0, to: 0.305 } },
          { name: "Anfernee Simons", min: 25, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 4.37, zScores: { pts: 1.174, reb: -0.627, ast: 0.254, stl: 0.111, blk: -0.589, tpm: 3.169, fgImpact: 0.577, ftImpact: 0, to: 0.305 } },
          { name: "Labaron Philon Jr.", min: 11, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.898, reb: -1.196, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: 0.305 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 87,
        players: [
          { name: "Pascal Siakam", min: 25, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 14, ftm: 5, fta: 6, composite: -3.54, zScores: { pts: 0.138, reb: -0.627, ast: -0.147, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: -2.423, ftImpact: 0.578, to: 0.305 } },
          { name: "Ivica Zubac", min: 24, pts: 5, reb: 16, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 4, composite: -5.14, zScores: { pts: -0.639, reb: 3.353, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.837, ftImpact: -2.985, to: -1.662 } },
          { name: "Kelly Oubre Jr.", min: 17, pts: 8, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 6, fta: 9, composite: -2.2, zScores: { pts: -0.251, reb: -0.343, ast: -0.947, stl: 0.971, blk: 0.85, tpm: -0.884, fgImpact: -1.253, ftImpact: -1.3, to: 0.961 } },
          { name: "Andrew Nembhard", min: 26, pts: 14, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 1.72, zScores: { pts: 0.526, reb: -0.059, ast: 0.254, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: 0.412, ftImpact: 0.674, to: -0.35 } },
          { name: "Aaron Nesmith", min: 24, pts: 6, reb: 4, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 4, fta: 4, composite: -2.94, zScores: { pts: -0.509, reb: -0.059, ast: -0.947, stl: 0.971, blk: -0.589, tpm: -0.884, fgImpact: -1.92, ftImpact: 1.348, to: -0.35 } },
          { name: "Larry Nance Jr.", min: 8, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.027, reb: -0.627, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.251, ftImpact: 0, to: 0.305 } },
          { name: "Obi Toppin", min: 15, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.027, reb: -0.343, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.585, ftImpact: 0, to: 0.961 } },
          { name: "Jalen Slawson", min: 21, pts: 4, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 3, composite: -2.21, zScores: { pts: -0.768, reb: 0.51, ast: 0.654, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.251, ftImpact: -0.433, to: 0.305 } },
          { name: "Jarace Walker", min: 15, pts: 6, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.44, zScores: { pts: -0.509, reb: 0.225, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 0.674, to: 0.305 } },
          { name: "Jay Huff", min: 22, pts: 18, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 12, ftm: 0, fta: 2, composite: -1.33, zScores: { pts: 1.044, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: 1.995, ftImpact: -2.215, to: 0.305 } },
          { name: "Quenton Jackson", min: 23, pts: 9, reb: 4, ast: 1, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: -0.121, reb: -0.059, ast: -0.547, stl: 1.83, blk: -0.589, tpm: -0.073, fgImpact: 0.33, ftImpact: 0, to: -0.35 } },
          { name: "Braden Smith", min: 21, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -6.97, zScores: { pts: -1.027, reb: -0.912, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -1.253, ftImpact: 0, to: -1.006 } }
        ]
      }
    },
      {
      id: "401909329",
      line: "Brooklyn Nets 100 @ Toronto Raptors 124 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 100,
        players: [
          { name: "Julius Randle", min: 31, pts: 21, reb: 5, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 18, ftm: 5, fta: 5, composite: 1.82, zScores: { pts: 1.432, reb: 0.225, ast: 1.054, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.008, ftImpact: 1.685, to: -0.35 } },
          { name: "Michael Porter Jr.", min: 31, pts: 17, reb: 2, ast: 0, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: -0.77, zScores: { pts: 0.915, reb: -0.627, ast: -0.947, stl: 0.971, blk: -0.589, tpm: 1.548, fgImpact: 1.162, ftImpact: -1.541, to: -1.662 } },
          { name: "Danny Wolf", min: 22, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -3.67, zScores: { pts: -0.639, reb: -0.627, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.919, ftImpact: 0.674, to: -1.006 } },
          { name: "Day'Ron Sharpe", min: 20, pts: 7, reb: 4, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 2.09, zScores: { pts: -0.38, reb: -0.059, ast: -0.147, stl: 0.111, blk: 2.288, tpm: -0.884, fgImpact: 0.499, ftImpact: 1.011, to: -0.35 } },
          { name: "Mikel Brown Jr.", min: 25, pts: 21, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 5.32, zScores: { pts: 1.432, reb: -0.627, ast: -0.147, stl: 0.111, blk: -0.589, tpm: 2.358, fgImpact: 1.913, ftImpact: -0.096, to: 0.961 } },
          { name: "Josh Minott", min: 9, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -0.898, reb: -0.912, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: 0.961 } },
          { name: "Grant Nelson", min: 21, pts: 0, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2, zScores: { pts: -1.286, reb: 0.225, ast: 0.654, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.334, ftImpact: 0, to: 0.961 } },
          { name: "Noah Clowney", min: 21, pts: 6, reb: 3, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: -0.509, reb: -0.343, ast: 0.254, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: 0.165, ftImpact: -0.77, to: -0.35 } },
          { name: "Chaney Johnson", min: 12, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -2.84, zScores: { pts: -0.38, reb: -0.627, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 0.915, ftImpact: -2.215, to: 0.961 } },
          { name: "Terance Mann", min: 7, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -1.027, reb: -1.196, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: 0.416, ftImpact: 0, to: 0.961 } },
          { name: "Keon Ellis", min: 17, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -1.286, reb: -0.912, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -1.335, ftImpact: 0, to: 0.961 } },
          { name: "Egor Demin", min: 17, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -4.1, zScores: { pts: -0.38, reb: -0.912, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.17, ftImpact: 0.674, to: -0.35 } },
          { name: "Ben Saraf", min: 9, pts: 4, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.768, reb: -0.627, ast: -0.147, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0.165, ftImpact: 0, to: 0.305 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 124,
        players: [
          { name: "Scottie Barnes", min: 36, pts: 34, reb: 1, ast: 5, stl: 0, blk: 3, to: 3, tpm: 2, fgm: 11, fga: 20, ftm: 10, fta: 10, composite: 10.91, zScores: { pts: 3.115, reb: -0.912, ast: 1.054, stl: -0.748, blk: 3.727, tpm: 0.737, fgImpact: 1.575, ftImpact: 3.37, to: -1.006 } },
          { name: "Allen Graves", min: 33, pts: 9, reb: 9, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.18, zScores: { pts: -0.121, reb: 1.363, ast: -0.547, stl: 0.971, blk: -0.589, tpm: 1.548, fgImpact: 0.247, ftImpact: 0, to: 0.305 } },
          { name: "Jakob Poeltl", min: 35, pts: 17, reb: 9, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 4.6, zScores: { pts: 0.915, reb: 1.363, ast: -0.147, stl: 1.83, blk: -0.589, tpm: -0.884, fgImpact: 1.245, ftImpact: -0.096, to: 0.961 } },
          { name: "Immanuel Quickley", min: 38, pts: 24, reb: 10, ast: 14, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 12.65, zScores: { pts: 1.821, reb: 1.647, ast: 4.657, stl: 0.111, blk: -0.589, tpm: 2.358, fgImpact: 0.994, ftImpact: 1.348, to: 0.305 } },
          { name: "Ja'Kobe Walter", min: 24, pts: 3, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 3, fta: 4, composite: -5, zScores: { pts: -0.898, reb: -0.343, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -2.003, ftImpact: -0.096, to: 0.305 } },
          { name: "Jamison Battle", min: 23, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.121, reb: -0.343, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.004, ftImpact: 0, to: 0.305 } },
          { name: "Collin Murray-Boyles", min: 25, pts: 19, reb: 7, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 10, fta: 11, composite: 3.64, zScores: { pts: 1.174, reb: 0.794, ast: -0.547, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: -0.004, ftImpact: 2.263, to: -0.35 } },
          { name: "Jamal Shead", min: 18, pts: 4, reb: 2, ast: 7, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.768, reb: -0.627, ast: 1.855, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -0.169, ftImpact: 0, to: -1.006 } },
          { name: "Alijah Martin", min: 7, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.639, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: 0.833, ftImpact: 0, to: -0.35 } }
        ]
      }
    },
      {
      id: "401909330",
      line: "Atlanta Hawks 87 @ Boston Celtics 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 87,
        players: [
          { name: "Onyeka Okongwu", min: 33, pts: 4, reb: 9, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -0.768, reb: 1.363, ast: -0.147, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -1.838, ftImpact: 0, to: -1.006 } },
          { name: "Jalen Johnson", min: 36, pts: 24, reb: 12, ast: 3, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 8, fga: 19, ftm: 6, fta: 6, composite: 9.41, zScores: { pts: 1.821, reb: 2.216, ast: 0.254, stl: 0.111, blk: 2.288, tpm: 0.737, fgImpact: -0.342, ftImpact: 2.022, to: 0.305 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 20, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 19, ftm: 6, fta: 6, composite: 2.45, zScores: { pts: 1.303, reb: -0.059, ast: 0.254, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: -1.842, ftImpact: 2.022, to: -0.35 } },
          { name: "Dyson Daniels", min: 37, pts: 5, reb: 6, ast: 5, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: 1.53, zScores: { pts: -0.639, reb: 0.51, ast: 1.054, stl: 2.689, blk: -0.589, tpm: -0.073, fgImpact: -0.169, ftImpact: -2.215, to: 0.961 } },
          { name: "Kingston Flemings", min: 25, pts: 2, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.027, reb: -0.343, ast: -0.147, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: -0.251, ftImpact: 0, to: -1.006 } },
          { name: "Corey Kispert", min: 12, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -0.768, reb: -1.196, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 0, to: 0.305 } },
          { name: "Zuby Ejiofor", min: 15, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.898, reb: -0.912, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: 0.305 } },
          { name: "Luguentz Dort", min: 29, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: -2.27, zScores: { pts: 0.526, reb: -0.627, ast: -0.547, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: -0.004, ftImpact: -0.867, to: -1.006 } },
          { name: "Aaron Wiggins", min: 21, pts: 11, reb: 0, ast: 2, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.87, zScores: { pts: 0.138, reb: -1.196, ast: -0.147, stl: 1.83, blk: -0.589, tpm: 1.548, fgImpact: 0.33, ftImpact: 0, to: 0.961 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 86,
        players: [
          { name: "Paul George", min: 29, pts: 8, reb: 3, ast: 1, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -0.251, reb: -0.343, ast: -0.547, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: -0.42, ftImpact: 0, to: -2.973 } },
          { name: "Jayson Tatum", min: 38, pts: 20, reb: 9, ast: 5, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 22, ftm: 3, fta: 4, composite: 2.65, zScores: { pts: 1.303, reb: 1.363, ast: 1.054, stl: 2.689, blk: -0.589, tpm: -0.073, fgImpact: -1.343, ftImpact: -0.096, to: -1.662 } },
          { name: "Neemias Queta", min: 33, pts: 11, reb: 22, ast: 3, stl: 1, blk: 2, to: 7, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 6, composite: 1.36, zScores: { pts: 0.138, reb: 5.059, ast: 0.254, stl: 0.111, blk: 2.288, tpm: -0.884, fgImpact: 0.33, ftImpact: -2.311, to: -3.629 } },
          { name: "Derrick White", min: 31, pts: 13, reb: 3, ast: 0, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 1.55, zScores: { pts: 0.397, reb: -0.343, ast: -0.947, stl: 0.971, blk: 0.85, tpm: 0.737, fgImpact: 0.33, ftImpact: -0.096, to: -0.35 } },
          { name: "Hugo Gonzalez", min: 16, pts: 9, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.121, reb: -0.343, ast: -0.547, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 0.997, ftImpact: 0, to: 0.961 } },
          { name: "Sam Hauser", min: 25, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -0.251, reb: -0.627, ast: -0.947, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: -0.086, ftImpact: 0, to: 0.961 } },
          { name: "Luka Garza", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -0.768, reb: -0.627, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.165, ftImpact: 0, to: 0.305 } },
          { name: "Payton Pritchard", min: 35, pts: 10, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 12, ftm: 2, fta: 2, composite: -0.4, zScores: { pts: 0.008, reb: -0.343, ast: 0.654, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: -1.756, ftImpact: 0.674, to: 0.961 } },
          { name: "Ron Harper Jr.", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -1.286, reb: -0.912, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.961 } },
          { name: "Baylor Scheierman", min: 12, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -0.898, reb: -0.343, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0, to: -1.006 } }
        ]
      }
    },
      {
      id: "401909331",
      line: "Memphis Grizzlies 114 @ Minnesota Timberwolves 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 114,
        players: [
          { name: "Kris Murray", min: 29, pts: 6, reb: 6, ast: 2, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.32, zScores: { pts: -0.509, reb: 0.51, ast: -0.147, stl: 1.83, blk: 2.288, tpm: -0.884, fgImpact: 0.581, ftImpact: 0, to: -0.35 } },
          { name: "Cedric Coward", min: 28, pts: 22, reb: 3, ast: 3, stl: 2, blk: 2, to: 2, tpm: 2, fgm: 9, fga: 16, ftm: 2, fta: 2, composite: 7.2, zScores: { pts: 1.562, reb: -0.343, ast: 0.254, stl: 0.971, blk: 2.288, tpm: 0.737, fgImpact: 1.41, ftImpact: 0.674, to: -0.35 } },
          { name: "Jaylen Wells", min: 25, pts: 10, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: -1.19, zScores: { pts: 0.008, reb: -0.343, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.837, ftImpact: 0.578, to: 0.961 } },
          { name: "Zach Edey", min: 12, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.16, zScores: { pts: -0.639, reb: 0.51, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.499, ftImpact: 0.337, to: 0.305 } },
          { name: "Ty Jerome", min: 27, pts: 18, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 18, ftm: 2, fta: 2, composite: -1.3, zScores: { pts: 1.044, reb: -0.912, ast: 0.254, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: -0.758, ftImpact: 0.674, to: -1.006 } },
          { name: "Olivier-Maxence Prosper", min: 18, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.639, reb: -0.343, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: 0.499, ftImpact: 0, to: 0.961 } },
          { name: "Taylor Hendricks", min: 20, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: -3.88, zScores: { pts: -0.38, reb: -0.343, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 0.247, ftImpact: -2.215, to: 0.305 } },
          { name: "Quinten Post", min: 14, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 10, ftm: 1, fta: 2, composite: -4.5, zScores: { pts: -0.768, reb: 0.225, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -2.588, ftImpact: -0.77, to: 0.961 } },
          { name: "Lawson Lovering", min: 20, pts: 2, reb: 3, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -1.027, reb: -0.343, ast: -0.547, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: 0.416, ftImpact: 0, to: -0.35 } },
          { name: "Cam Spencer", min: 28, pts: 16, reb: 6, ast: 4, stl: 3, blk: 2, to: 2, tpm: 2, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 7.03, zScores: { pts: 0.785, reb: 0.51, ast: 0.654, stl: 1.83, blk: 2.288, tpm: 0.737, fgImpact: 0.577, ftImpact: 0, to: -0.35 } },
          { name: "Javon Small", min: 17, pts: 19, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 4.94, zScores: { pts: 1.174, reb: -0.912, ast: -0.147, stl: 0.971, blk: -0.589, tpm: 1.548, fgImpact: 1.913, ftImpact: 0.674, to: 0.305 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 109,
        players: [
          { name: "Jaden McDaniels", min: 29, pts: 13, reb: 8, ast: 2, stl: 2, blk: 2, to: 4, tpm: 1, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 2.16, zScores: { pts: 0.397, reb: 1.078, ast: -0.147, stl: 0.971, blk: 2.288, tpm: -0.073, fgImpact: -0.255, ftImpact: -0.433, to: -1.662 } },
          { name: "Jonathan Kuminga", min: 40, pts: 19, reb: 6, ast: 1, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 14, ftm: 2, fta: 4, composite: -1.29, zScores: { pts: 1.174, reb: 0.51, ast: -0.547, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 1.327, ftImpact: -1.541, to: -1.662 } },
          { name: "Rudy Gobert", min: 35, pts: 13, reb: 5, ast: 6, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 10, composite: 0.26, zScores: { pts: 0.397, reb: 0.225, ast: 1.455, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: 0.997, ftImpact: -3.851, to: 0.961 } },
          { name: "Ayo Dosunmu", min: 37, pts: 27, reb: 4, ast: 8, stl: 3, blk: 1, to: 3, tpm: 4, fgm: 10, fga: 17, ftm: 3, fta: 4, composite: 10.17, zScores: { pts: 2.209, reb: -0.059, ast: 2.255, stl: 1.83, blk: 0.85, tpm: 2.358, fgImpact: 1.826, ftImpact: -0.096, to: -1.006 } },
          { name: "Terrence Shannon Jr.", min: 30, pts: 14, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.526, reb: 0.51, ast: 0.654, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 1.579, ftImpact: 0, to: -0.35 } },
          { name: "Trey Lyles", min: 23, pts: 5, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.95, zScores: { pts: -0.639, reb: -0.343, ast: -0.147, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.251, ftImpact: 0.674, to: 0.305 } },
          { name: "Joan Beringer", min: 13, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: -1.027, reb: -0.059, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0.416, ftImpact: 0, to: 0.961 } },
          { name: "Bones Hyland", min: 28, pts: 16, reb: 4, ast: 4, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: 0.785, reb: -0.059, ast: 0.654, stl: -0.748, blk: -0.589, tpm: 2.358, fgImpact: 0.829, ftImpact: 0, to: -1.662 } },
          { name: "Zyon Pullin", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.305 } }
        ]
      }
    },
      {
      id: "401909332",
      line: "Dallas Mavericks 113 @ Phoenix Suns 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 113,
        players: [
          { name: "Caleb Martin", min: 14, pts: 5, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.639, reb: -0.343, ast: 0.654, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.503, ftImpact: 0, to: 0.305 } },
          { name: "Daniel Gafford", min: 21, pts: 8, reb: 8, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.26, zScores: { pts: -0.251, reb: 1.078, ast: -0.547, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: 0.581, ftImpact: 0.674, to: -0.35 } },
          { name: "P.J. Washington", min: 25, pts: 7, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.38, reb: 0.51, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.088, ftImpact: 0, to: 0.305 } },
          { name: "Cooper Flagg", min: 42, pts: 34, reb: 7, ast: 8, stl: 5, blk: 4, to: 2, tpm: 1, fgm: 13, fga: 27, ftm: 7, fta: 8, composite: 16.44, zScores: { pts: 3.115, reb: 0.794, ast: 2.255, stl: 3.549, blk: 5.165, tpm: -0.073, fgImpact: 0.738, ftImpact: 1.252, to: -0.35 } },
          { name: "Zaccharie Risacher", min: 31, pts: 10, reb: 6, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 2.48, zScores: { pts: 0.008, reb: 0.51, ast: -0.547, stl: 0.111, blk: 2.288, tpm: -0.073, fgImpact: -0.004, ftImpact: -0.77, to: 0.961 } },
          { name: "Naji Marshall", min: 31, pts: 14, reb: 2, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.87, zScores: { pts: 0.526, reb: -0.627, ast: 1.054, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: 0.495, ftImpact: 0, to: 0.305 } },
          { name: "Santi Aldama", min: 12, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: -0.509, reb: -0.343, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.833, ftImpact: 0.674, to: 0.305 } },
          { name: "Morez Johnson Jr.", min: 26, pts: 4, reb: 4, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.768, reb: -0.059, ast: 0.654, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.503, ftImpact: 0, to: 0.961 } },
          { name: "Max Christie", min: 20, pts: 16, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 2.76, zScores: { pts: 0.785, reb: -0.343, ast: -0.147, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: 1.414, ftImpact: 1.348, to: 0.305 } },
          { name: "Walter Clayton Jr.", min: 18, pts: 9, reb: 0, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.121, reb: -1.196, ast: 0.254, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: -0.004, ftImpact: 0, to: -0.35 } }
        ]
      },
      home: {
        abbr: "PHX", name: "Phoenix Suns", score: 109,
        players: [
          { name: "Dillon Brooks", min: 28, pts: 12, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: 0.267, reb: -0.343, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.161, ftImpact: 0, to: -0.35 } },
          { name: "Miles Bridges", min: 30, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: -0.01, zScores: { pts: 0.397, reb: 0.225, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: 0.746, ftImpact: 0.674, to: 0.305 } },
          { name: "Oso Ighodaro", min: 33, pts: 5, reb: 5, ast: 7, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.27, zScores: { pts: -0.639, reb: 0.225, ast: 1.855, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0.499, ftImpact: -0.77, to: -1.662 } },
          { name: "Devin Booker", min: 38, pts: 31, reb: 5, ast: 5, stl: 0, blk: 0, to: 5, tpm: 5, fgm: 11, fga: 21, ftm: 4, fta: 4, composite: 6.11, zScores: { pts: 2.727, reb: 0.225, ast: 1.054, stl: -0.748, blk: -0.589, tpm: 3.169, fgImpact: 1.241, ftImpact: 1.348, to: -2.317 } },
          { name: "Jalen Green", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -0.639, reb: -0.912, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 0.165, ftImpact: 0, to: -0.35 } },
          { name: "Ryan Dunn", min: 12, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 0.05, zScores: { pts: -0.121, reb: 0.225, ast: -0.147, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: -0.169, ftImpact: -0.096, to: 0.961 } },
          { name: "Khaman Maluach", min: 15, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.93, zScores: { pts: -0.509, reb: -0.059, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 0.674, to: 0.305 } },
          { name: "Luke Kennard", min: 11, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.509, reb: -0.627, ast: -0.547, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: -0.503, ftImpact: 0, to: 0.305 } },
          { name: "Jordan Goodwin", min: 25, pts: 8, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -0.251, reb: -0.059, ast: 1.054, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: -1.088, ftImpact: 0, to: 0.961 } },
          { name: "Collin Gillespie", min: 30, pts: 14, reb: 9, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 4.07, zScores: { pts: 0.526, reb: 1.363, ast: 0.254, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: 1.162, ftImpact: 0, to: -0.35 } }
        ]
      }
    },
      {
      id: "401909333",
      line: "Los Angeles Lakers 96 @ San Antonio Spurs 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 96,
        players: [
          { name: "Jake LaRavia", min: 34, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: -1.44, zScores: { pts: 0.008, reb: -0.343, ast: -0.947, stl: -0.748, blk: -0.589, tpm: 0.737, fgImpact: -0.086, ftImpact: -0.433, to: 0.961 } },
          { name: "Walker Kessler", min: 35, pts: 10, reb: 13, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 4.82, zScores: { pts: 0.008, reb: 2.5, ast: 0.654, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: 0.581, ftImpact: 1.348, to: -0.35 } },
          { name: "Matisse Thybulle", min: 21, pts: 0, reb: 2, ast: 2, stl: 4, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: -1.286, reb: -0.627, ast: -0.147, stl: 2.689, blk: 0.85, tpm: -0.884, fgImpact: -1.335, ftImpact: 0, to: 0.961 } },
          { name: "Luka Doncic", min: 39, pts: 31, reb: 6, ast: 8, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 14, fga: 31, ftm: 2, fta: 3, composite: 5.37, zScores: { pts: 2.727, reb: 0.51, ast: 2.255, stl: 1.83, blk: -0.589, tpm: -0.073, fgImpact: 0.153, ftImpact: -0.433, to: -1.006 } },
          { name: "Austin Reaves", min: 36, pts: 21, reb: 8, ast: 1, stl: 0, blk: 0, to: 7, tpm: 5, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: 1.432, reb: 1.078, ast: -0.547, stl: -0.748, blk: -0.589, tpm: 3.169, fgImpact: 0.994, ftImpact: 0, to: -3.629 } },
          { name: "Jarred Vanderbilt", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.286, reb: -0.912, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.961 } },
          { name: "Sandro Mamukelashvili", min: 13, pts: 3, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.898, reb: -0.059, ast: -0.947, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: -0.919, ftImpact: 0, to: 0.305 } },
          { name: "Ziaire Williams", min: 16, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.286, reb: -0.627, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -1.001, ftImpact: 0, to: -0.35 } },
          { name: "Collin Sexton", min: 15, pts: 12, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: -1.42, zScores: { pts: 0.267, reb: -0.059, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 0.412, ftImpact: -0.77, to: -0.35 } },
          { name: "Quentin Grimes", min: 26, pts: 9, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.27, zScores: { pts: -0.121, reb: -1.196, ast: -0.547, stl: 0.111, blk: 0.85, tpm: 0.737, fgImpact: 0.247, ftImpact: -0.77, to: 0.961 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 99,
        players: [
          { name: "Julian Champagnie", min: 31, pts: 7, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2, zScores: { pts: -0.38, reb: -0.059, ast: 0.254, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: 0.915, ftImpact: 0, to: 0.961 } },
          { name: "Victor Wembanyama", min: 35, pts: 25, reb: 16, ast: 2, stl: 4, blk: 2, to: 2, tpm: 2, fgm: 10, fga: 25, ftm: 3, fta: 8, composite: 5.15, zScores: { pts: 1.95, reb: 3.353, ast: -0.147, stl: 2.689, blk: 2.288, tpm: 0.737, fgImpact: -0.844, ftImpact: -4.525, to: -0.35 } },
          { name: "De'Aaron Fox", min: 30, pts: 12, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 3, composite: -2.9, zScores: { pts: 0.267, reb: 0.225, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.412, ftImpact: -0.433, to: -1.006 } },
          { name: "Devin Vassell", min: 35, pts: 5, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -0.639, reb: 0.225, ast: 0.254, stl: 0.971, blk: -0.589, tpm: -0.073, fgImpact: -1.17, ftImpact: 0, to: 0.305 } },
          { name: "Stephon Castle", min: 36, pts: 26, reb: 4, ast: 9, stl: 2, blk: 1, to: 6, tpm: 4, fgm: 10, fga: 15, ftm: 2, fta: 3, composite: 7.94, zScores: { pts: 2.08, reb: -0.059, ast: 2.655, stl: 0.971, blk: 0.85, tpm: 2.358, fgImpact: 2.494, ftImpact: -0.433, to: -2.973 } },
          { name: "Harrison Barnes", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.02, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.334, ftImpact: 0, to: 0.961 } },
          { name: "Keldon Johnson", min: 19, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.25, zScores: { pts: -0.898, reb: -0.059, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.587, ftImpact: 0, to: -0.35 } },
          { name: "Carter Bryant", min: 14, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -0.898, reb: -0.343, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 0.082, ftImpact: 0, to: 0.961 } },
          { name: "Luke Kornet", min: 13, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.768, reb: -0.627, ast: -0.547, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: 0.499, ftImpact: 0, to: 0.305 } },
          { name: "Dylan Harper", min: 24, pts: 14, reb: 4, ast: 3, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: -1.66, zScores: { pts: 0.526, reb: -0.059, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0.829, ftImpact: 0.674, to: -1.662 } }
        ]
      }
    },
      {
      id: "401909334",
      line: "Denver Nuggets 120 @ Utah Jazz 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 120,
        players: [
          { name: "Aaron Gordon", min: 28, pts: 8, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 0.83, zScores: { pts: -0.251, reb: 0.51, ast: 0.654, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 1.348, to: 0.961 } },
          { name: "Cameron Johnson", min: 28, pts: 14, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 1.42, zScores: { pts: 0.526, reb: -0.627, ast: 0.254, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: 0.495, ftImpact: 0, to: -0.35 } },
          { name: "Nikola Jokic", min: 36, pts: 17, reb: 9, ast: 15, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 19, ftm: 1, fta: 2, composite: 6.24, zScores: { pts: 0.915, reb: 1.363, ast: 5.057, stl: 0.971, blk: -0.589, tpm: 0.737, fgImpact: -1.092, ftImpact: -0.77, to: -0.35 } },
          { name: "Jamal Murray", min: 35, pts: 36, reb: 5, ast: 1, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 12, fga: 20, ftm: 9, fta: 10, composite: 9.74, zScores: { pts: 3.374, reb: 0.225, ast: -0.547, stl: 1.83, blk: -0.589, tpm: 1.548, fgImpact: 2.325, ftImpact: 1.926, to: -0.35 } },
          { name: "Christian Braun", min: 32, pts: 20, reb: 8, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 5.53, zScores: { pts: 1.303, reb: 1.078, ast: 0.254, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: 1.661, ftImpact: 0.674, to: 0.305 } },
          { name: "Marvin Bagley III", min: 12, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -2.25, zScores: { pts: -0.509, reb: 0.225, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.837, ftImpact: 0.674, to: 0.961 } },
          { name: "Spencer Jones", min: 17, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.027, reb: -0.627, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -0.251, ftImpact: 0, to: 0.961 } },
          { name: "Trevon Brazile", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.961 } },
          { name: "DeMar DeRozan", min: 22, pts: 10, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 6, fta: 6, composite: -0.77, zScores: { pts: 0.008, reb: -0.627, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: -0.169, ftImpact: 2.022, to: 0.305 } },
          { name: "Julian Strawther", min: 15, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.639, reb: -0.343, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -0.169, ftImpact: 0, to: 0.961 } },
          { name: "Ryan Nembhard", min: 10, pts: 2, reb: 0, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -1.027, reb: -1.196, ast: 0.254, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 0.082, ftImpact: 0, to: 0.305 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 107,
        players: [
          { name: "Jusuf Nurkic", min: 18, pts: 5, reb: 6, ast: 11, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.59, zScores: { pts: -0.639, reb: 0.51, ast: 3.456, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 0.165, ftImpact: 0, to: -0.35 } },
          { name: "Josh Green", min: 24, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -6.43, zScores: { pts: -1.286, reb: -0.343, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -2.337, ftImpact: 0, to: 0.305 } },
          { name: "Keyonte George", min: 38, pts: 25, reb: 4, ast: 4, stl: 1, blk: 0, to: 6, tpm: 5, fgm: 9, fga: 14, ftm: 2, fta: 3, composite: 3.91, zScores: { pts: 1.95, reb: -0.059, ast: 0.654, stl: 0.111, blk: -0.589, tpm: 3.169, fgImpact: 2.077, ftImpact: -0.433, to: -2.973 } },
          { name: "Ace Bailey", min: 24, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -0.48, zScores: { pts: -0.251, reb: -0.343, ast: -0.547, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: -0.42, ftImpact: -0.77, to: 0.961 } },
          { name: "Darryn Peterson", min: 34, pts: 20, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 15, ftm: 5, fta: 6, composite: 3.14, zScores: { pts: 1.303, reb: 0.225, ast: 0.254, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: 0.243, ftImpact: 0.578, to: -0.35 } },
          { name: "Kyle Filipowski", min: 21, pts: 6, reb: 6, ast: 5, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 2.07, zScores: { pts: -0.509, reb: 0.51, ast: 1.054, stl: 0.111, blk: 2.288, tpm: -0.884, fgImpact: -0.169, ftImpact: 0.674, to: -1.006 } },
          { name: "Brice Sensabaugh", min: 20, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: 0.267, reb: -0.059, ast: 0.254, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: 0.412, ftImpact: 0, to: 0.961 } },
          { name: "Jaxson Hayes", min: 22, pts: 12, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: -0.2, zScores: { pts: 0.267, reb: 0.225, ast: -0.547, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 1.748, ftImpact: 0.674, to: -0.35 } },
          { name: "Svi Mykhailiuk", min: 28, pts: 18, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 1.38, zScores: { pts: 1.044, reb: -0.627, ast: -0.947, stl: -0.748, blk: -0.589, tpm: 2.358, fgImpact: 1.245, ftImpact: 0, to: -0.35 } },
          { name: "Josh Okogie", min: 12, pts: 1, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.56, zScores: { pts: -1.157, reb: -1.196, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -0.668, ftImpact: -0.77, to: 0.961 } }
        ]
      }
    },
      {
      id: "401909335",
      line: "New Orleans Pelicans 105 @ LA Clippers 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 105,
        players: [
          { name: "Herbert Jones", min: 34, pts: 7, reb: 6, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -3.22, zScores: { pts: -0.38, reb: 0.51, ast: 0.254, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: -0.503, ftImpact: -1.541, to: -1.006 } },
          { name: "Zion Williamson", min: 31, pts: 25, reb: 7, ast: 5, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 11, fga: 15, ftm: 3, fta: 5, composite: 4.91, zScores: { pts: 1.95, reb: 0.794, ast: 1.054, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: 3.244, ftImpact: -1.204, to: -1.006 } },
          { name: "Trey Murphy III", min: 34, pts: 25, reb: 2, ast: 0, stl: 6, blk: 0, to: 1, tpm: 3, fgm: 9, fga: 16, ftm: 4, fta: 4, composite: 8.81, zScores: { pts: 1.95, reb: -0.627, ast: -0.947, stl: 4.408, blk: -0.589, tpm: 1.548, fgImpact: 1.41, ftImpact: 1.348, to: 0.305 } },
          { name: "Yves Missi", min: 31, pts: 2, reb: 12, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 0.77, zScores: { pts: -1.027, reb: 2.216, ast: 0.654, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -1.253, ftImpact: 0, to: 0.961 } },
          { name: "Jeremiah Fears", min: 28, pts: 11, reb: 1, ast: 4, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 14, ftm: 3, fta: 4, composite: -3.19, zScores: { pts: 0.138, reb: -0.912, ast: 0.654, stl: 1.83, blk: -0.589, tpm: -0.884, fgImpact: -1.673, ftImpact: -0.096, to: -1.662 } },
          { name: "Saddiq Bey", min: 25, pts: 8, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -2.15, zScores: { pts: -0.251, reb: 0.51, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -1.422, ftImpact: 0.674, to: 0.305 } },
          { name: "Trendon Watford", min: 18, pts: 0, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.286, reb: 0.51, ast: 0.254, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.305 } },
          { name: "Derik Queen", min: 16, pts: 11, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 0.9, zScores: { pts: 0.138, reb: 1.078, ast: -0.147, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 1.08, ftImpact: -0.77, to: 0.305 } },
          { name: "Jordan Poole", min: 23, pts: 16, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 5, fta: 5, composite: 3.59, zScores: { pts: 0.785, reb: 0.225, ast: -0.147, stl: 0.111, blk: -0.589, tpm: 1.548, fgImpact: -0.338, ftImpact: 1.685, to: 0.305 } }
        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: 104,
        players: [
          { name: "Brandon Ingram", min: 32, pts: 15, reb: 5, ast: 3, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 15, ftm: 3, fta: 4, composite: -0.12, zScores: { pts: 0.656, reb: 0.225, ast: 0.254, stl: 1.83, blk: -0.589, tpm: -0.884, fgImpact: -0.507, ftImpact: -0.096, to: -1.006 } },
          { name: "Derrick Jones Jr.", min: 29, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 3, fta: 5, composite: 0.09, zScores: { pts: 0.267, reb: -0.343, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.073, fgImpact: 1.331, ftImpact: -1.204, to: 0.961 } },
          { name: "Rui Hachimura", min: 38, pts: 14, reb: 7, ast: 4, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 4.48, zScores: { pts: 0.526, reb: 0.794, ast: 0.654, stl: -0.748, blk: 0.85, tpm: 2.358, fgImpact: -0.255, ftImpact: 0, to: 0.305 } },
          { name: "Brook Lopez", min: 28, pts: 17, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 7, fta: 7, composite: 3.05, zScores: { pts: 0.915, reb: 0.51, ast: -0.547, stl: -0.748, blk: 0.85, tpm: 0.737, fgImpact: -0.672, ftImpact: 2.359, to: -0.35 } },
          { name: "Darius Garland", min: 32, pts: 19, reb: 3, ast: 9, stl: 1, blk: 0, to: 8, tpm: 3, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 1.19, zScores: { pts: 1.174, reb: -0.343, ast: 2.655, stl: 0.111, blk: -0.589, tpm: 1.548, fgImpact: 0.243, ftImpact: 0.674, to: -4.284 } },
          { name: "Isaiah Jackson", min: 10, pts: 9, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 0.3, zScores: { pts: -0.121, reb: 0.225, ast: -0.547, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 1.331, ftImpact: -0.77, to: 0.961 } },
          { name: "Yanic Konan Niederhauser", min: 10, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -5.01, zScores: { pts: -1.027, reb: -1.196, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: -0.251, ftImpact: -1.107, to: 0.305 } },
          { name: "Kris Dunn", min: 22, pts: 2, reb: 7, ast: 4, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.59, zScores: { pts: -1.027, reb: 0.794, ast: 0.654, stl: 1.83, blk: 0.85, tpm: -0.884, fgImpact: -0.585, ftImpact: 0, to: 0.961 } },
          { name: "Max Strus", min: 23, pts: 9, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.121, reb: 0.51, ast: 0.254, stl: -0.748, blk: -0.589, tpm: 1.548, fgImpact: -0.754, ftImpact: 0, to: 0.961 } },
          { name: "Kobe Sanders", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.961 } },
          { name: "Keaton Wagler", min: 14, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 10, ftm: 3, fta: 4, composite: -6.25, zScores: { pts: -0.639, reb: -0.059, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -2.588, ftImpact: -0.096, to: 0.305 } }
        ]
      }
    },
      {
      id: "401909336",
      line: "Golden State Warriors 94 @ Portland Trail Blazers 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 94,
        players: [
          { name: "Draymond Green", min: 27, pts: 3, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -3.45, zScores: { pts: -0.898, reb: 0.225, ast: -0.147, stl: 0.111, blk: 0.85, tpm: -0.884, fgImpact: -1.587, ftImpact: -0.77, to: -0.35 } },
          { name: "Yaxel Lendeborg", min: 30, pts: 18, reb: 7, ast: 2, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 14, ftm: 7, fta: 9, composite: 3.54, zScores: { pts: 1.044, reb: 0.794, ast: -0.147, stl: 0.111, blk: 2.288, tpm: -0.073, fgImpact: -0.923, ftImpact: 0.144, to: 0.305 } },
          { name: "Charles Bassey", min: 23, pts: 12, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: 0.267, reb: 0.225, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 1.496, ftImpact: 0, to: -1.006 } },
          { name: "De'Anthony Melton", min: 27, pts: 17, reb: 7, ast: 3, stl: 2, blk: 0, to: 5, tpm: 5, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 3.02, zScores: { pts: 0.915, reb: 0.794, ast: 0.254, stl: 0.971, blk: -0.589, tpm: 3.169, fgImpact: -0.173, ftImpact: 0, to: -2.317 } },
          { name: "Brandin Podziemski", min: 35, pts: 16, reb: 4, ast: 4, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 3, fta: 7, composite: 0.85, zScores: { pts: 0.785, reb: -0.059, ast: 0.654, stl: 0.111, blk: 0.85, tpm: 1.548, fgImpact: 0.078, ftImpact: -3.418, to: 0.305 } },
          { name: "Georges Niang", min: 14, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.01, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.668, ftImpact: 0, to: 0.305 } },
          { name: "Malevy Leons", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.961 } },
          { name: "Gui Santos", min: 8, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.639, reb: -0.627, ast: -0.947, stl: 0.111, blk: -0.589, tpm: -0.073, fgImpact: 0.165, ftImpact: 0, to: 0.305 } },
          { name: "Al Horford", min: 20, pts: 6, reb: 9, ast: 4, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 3.33, zScores: { pts: -0.509, reb: 1.363, ast: 0.654, stl: 0.111, blk: 0.85, tpm: 0.737, fgImpact: -0.837, ftImpact: 0, to: 0.961 } },
          { name: "Gary Payton II", min: 17, pts: 7, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.83, zScores: { pts: -0.38, reb: -0.343, ast: -0.147, stl: 0.111, blk: 0.85, tpm: -0.073, fgImpact: -0.169, ftImpact: 0.674, to: 0.305 } },
          { name: "Brandon Williams", min: 13, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -4.07, zScores: { pts: -0.509, reb: -0.627, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.587, ftImpact: -0.096, to: 0.305 } },
          { name: "LJ Cryer", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.027, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.251, ftImpact: 0, to: 0.961 } },
          { name: "Will Richard", min: 22, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.027, reb: -0.627, ast: -0.147, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.919, ftImpact: 0, to: 0.961 } }
        ]
      },
      home: {
        abbr: "POR", name: "Portland Trail Blazers", score: 116,
        players: [
          { name: "Toumani Camara", min: 31, pts: 20, reb: 8, ast: 2, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 13, ftm: 2, fta: 2, composite: 7.52, zScores: { pts: 1.303, reb: 1.078, ast: -0.147, stl: 0.971, blk: -0.589, tpm: 2.358, fgImpact: 0.911, ftImpact: 0.674, to: 0.961 } },
          { name: "Deni Avdija", min: 37, pts: 26, reb: 7, ast: 7, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 9, fga: 21, ftm: 8, fta: 9, composite: 3.24, zScores: { pts: 2.08, reb: 0.794, ast: 1.855, stl: 0.971, blk: -0.589, tpm: -0.884, fgImpact: -0.259, ftImpact: 1.589, to: -2.317 } },
          { name: "Donovan Clingan", min: 31, pts: 10, reb: 12, ast: 2, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 3, composite: 5.54, zScores: { pts: 0.008, reb: 2.216, ast: -0.147, stl: -0.748, blk: 3.727, tpm: -0.073, fgImpact: -0.754, ftImpact: 1.011, to: 0.305 } },
          { name: "Jrue Holiday", min: 34, pts: 12, reb: 4, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 3.09, zScores: { pts: 0.267, reb: -0.059, ast: 1.455, stl: 0.111, blk: 0.85, tpm: 0.737, fgImpact: 0.078, ftImpact: 0, to: -0.35 } },
          { name: "Sidy Cissoko", min: 30, pts: 4, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.768, reb: -0.343, ast: -0.147, stl: 0.111, blk: -0.589, tpm: -0.884, fgImpact: -0.837, ftImpact: 0, to: -0.35 } },
          { name: "John Tonje", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: 0, ftImpact: 0, to: 0.961 } },
          { name: "Robert Williams III", min: 16, pts: 12, reb: 8, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 2.01, zScores: { pts: 0.267, reb: 1.078, ast: -0.947, stl: -0.748, blk: 0.85, tpm: -0.884, fgImpact: 1.414, ftImpact: 0.674, to: 0.305 } },
          { name: "Micah Potter", min: 13, pts: 11, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 3.05, zScores: { pts: 0.138, reb: -0.059, ast: -0.947, stl: 0.111, blk: 0.85, tpm: 0.737, fgImpact: 0.247, ftImpact: 1.011, to: 0.961 } },
          { name: "Branden Carlson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.02, zScores: { pts: -1.286, reb: -1.196, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.884, fgImpact: -0.334, ftImpact: 0, to: 0.961 } },
          { name: "Scoot Henderson", min: 31, pts: 18, reb: 6, ast: 7, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 5.47, zScores: { pts: 1.044, reb: 0.51, ast: 1.855, stl: 0.111, blk: -0.589, tpm: 0.737, fgImpact: -0.507, ftImpact: 1.348, to: 0.961 } },
          { name: "Jayson Kent", min: 15, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -0.898, reb: -0.627, ast: -0.947, stl: -0.748, blk: -0.589, tpm: -0.073, fgImpact: -1.253, ftImpact: 0, to: 0.961 } }
        ]
      }
    }
    ]
  },
    "2026-11-28": {
    games: [
      {
      id: "401910046",
      line: "Orlando Magic 116 @ Washington Wizards 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 116,
        players: [
          { name: "Franz Wagner", min: 30, pts: 23, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 10, fga: 19, ftm: 2, fta: 3, composite: 1.5, zScores: { pts: 1.556, reb: 0.027, ast: 1.351, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: 0.644, ftImpact: -0.621, to: 0.04 } },
          { name: "Wendell Carter Jr.", min: 27, pts: 17, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 9, ftm: 1, fta: 2, composite: 2.93, zScores: { pts: 0.811, reb: 0.973, ast: 0.56, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: 1.748, ftImpact: -0.964, to: -0.81 } },
          { name: "Goga Bitadze", min: 33, pts: 4, reb: 11, ast: 1, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: -0.804, reb: 2.234, ast: -0.627, stl: -0.766, blk: 5.421, tpm: -0.869, fgImpact: -0.233, ftImpact: 0, to: 0.04 } },
          { name: "Desmond Bane", min: 29, pts: 7, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 3, composite: -2.43, zScores: { pts: -0.431, reb: -0.289, ast: 0.955, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -1.44, ftImpact: -0.621, to: 0.89 } },
          { name: "Jalen Suggs", min: 28, pts: 11, reb: 8, ast: 11, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 2.2, zScores: { pts: 0.066, reb: 1.288, ast: 3.328, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: -0.466, ftImpact: -0.964, to: -1.66 } },
          { name: "Jamal Cain", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.81, zScores: { pts: -1.301, reb: -0.919, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.603, ftImpact: 0, to: -0.81 } },
          { name: "Tristan da Silva", min: 27, pts: 22, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 6, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 6.07, zScores: { pts: 1.432, reb: 0.027, ast: -0.231, stl: -0.766, blk: 0.966, tpm: 3.077, fgImpact: 0.843, ftImpact: 0.686, to: 0.04 } },
          { name: "Nikola Vucevic", min: 26, pts: 15, reb: 9, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 3.47, zScores: { pts: 0.562, reb: 1.603, ast: -0.231, stl: 0.684, blk: -0.518, tpm: -0.211, fgImpact: 0.171, ftImpact: 1.372, to: 0.04 } },
          { name: "Jevon Carter", min: 26, pts: 17, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 4.75, zScores: { pts: 0.811, reb: 0.342, ast: 0.164, stl: -0.766, blk: -0.518, tpm: 2.42, fgImpact: 1.412, ftImpact: 0, to: 0.89 } },
          { name: "Alex Morales", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.301, reb: -1.234, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jase Richardson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.301, reb: -1.234, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 91,
        players: [
          { name: "AJ Dybantsa", min: 36, pts: 16, reb: 6, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 16, ftm: 4, fta: 4, composite: 4.23, zScores: { pts: 0.687, reb: 0.657, ast: 0.164, stl: 0.684, blk: 0.966, tpm: 0.447, fgImpact: -1.638, ftImpact: 1.372, to: 0.89 } },
          { name: "Kyshawn George", min: 30, pts: 13, reb: 5, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 9, fta: 10, composite: 4.17, zScores: { pts: 0.314, reb: 0.342, ast: 0.56, stl: 0.684, blk: 2.451, tpm: -0.869, fgImpact: -1.138, ftImpact: 1.781, to: 0.04 } },
          { name: "Alex Sarr", min: 29, pts: 9, reb: 4, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 12, ftm: 2, fta: 2, composite: -2.62, zScores: { pts: -0.183, reb: 0.027, ast: -0.627, stl: -0.766, blk: 0.966, tpm: -0.211, fgImpact: -1.707, ftImpact: 0.686, to: -0.81 } },
          { name: "Trae Young", min: 31, pts: 19, reb: 3, ast: 7, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 12, ftm: 3, fta: 3, composite: 4.02, zScores: { pts: 1.059, reb: -0.289, ast: 1.746, stl: 0.684, blk: -0.518, tpm: 1.762, fgImpact: 0.206, ftImpact: 1.029, to: -1.66 } },
          { name: "Bilal Coulibaly", min: 27, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 0.28, zScores: { pts: 0.562, reb: 0.027, ast: -0.627, stl: -0.766, blk: -0.518, tpm: 1.762, fgImpact: -0.768, ftImpact: -0.278, to: 0.89 } },
          { name: "Khris Middleton", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.301, reb: -1.234, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.302, ftImpact: 0, to: 0.89 } },
          { name: "Anthony Gill", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.67, zScores: { pts: -1.301, reb: -1.234, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0, ftImpact: 0, to: 0.04 } },
          { name: "Deandre Ayton", min: 21, pts: 4, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -4.27, zScores: { pts: -0.804, reb: 0.973, ast: -1.022, stl: -0.766, blk: 0.966, tpm: -0.869, fgImpact: 0.672, ftImpact: -2.614, to: -0.81 } },
          { name: "Tre Mann", min: 9, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -1.052, reb: -0.604, ast: -1.022, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -0.267, ftImpact: 0, to: 0.89 } },
          { name: "Bub Carrington", min: 14, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.301, reb: -0.604, ast: -0.231, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.603, ftImpact: 0, to: 0.89 } },
          { name: "Will Riley", min: 17, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -0.555, reb: -0.604, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.199, ftImpact: 0, to: 0.89 } },
          { name: "Tre Johnson", min: 15, pts: 7, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -2.33, zScores: { pts: -0.431, reb: -0.604, ast: 0.164, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.233, ftImpact: -0.621, to: 0.89 } }
        ]
      }
    },
      {
      id: "401910047",
      line: "Brooklyn Nets 118 @ Charlotte Hornets 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 118,
        players: [
          { name: "Julius Randle", min: 35, pts: 28, reb: 6, ast: 3, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 10, fga: 17, ftm: 5, fta: 6, composite: 2.57, zScores: { pts: 2.177, reb: 0.657, ast: 0.164, stl: 0.684, blk: -0.518, tpm: 1.104, fgImpact: 1.247, ftImpact: 0.408, to: -3.359 } },
          { name: "Michael Porter Jr.", min: 37, pts: 23, reb: 7, ast: 3, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 7, fga: 12, ftm: 5, fta: 5, composite: 4.07, zScores: { pts: 1.556, reb: 0.973, ast: 0.164, stl: -0.766, blk: -0.518, tpm: 1.762, fgImpact: 0.843, ftImpact: 1.715, to: -1.66 } },
          { name: "Danny Wolf", min: 24, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -0.928, reb: -0.604, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.569, ftImpact: 0, to: 0.04 } },
          { name: "Day'Ron Sharpe", min: 29, pts: 19, reb: 12, ast: 5, stl: 3, blk: 1, to: 4, tpm: 1, fgm: 8, fga: 11, ftm: 2, fta: 3, composite: 7.56, zScores: { pts: 1.059, reb: 2.549, ast: 0.955, stl: 3.584, blk: 0.966, tpm: -0.211, fgImpact: 1.782, ftImpact: -0.621, to: -2.509 } },
          { name: "Mikel Brown Jr.", min: 26, pts: 9, reb: 0, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 3, composite: -5.76, zScores: { pts: -0.183, reb: -1.234, ast: 0.955, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.768, ftImpact: -3.921, to: 0.89 } },
          { name: "Grant Nelson", min: 20, pts: 6, reb: 2, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -1.99, zScores: { pts: -0.555, reb: -0.604, ast: -0.627, stl: -0.766, blk: 2.451, tpm: -0.869, fgImpact: 0.706, ftImpact: -2.614, to: 0.89 } },
          { name: "Noah Clowney", min: 24, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.307, reb: 0.027, ast: -0.231, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: 0.103, ftImpact: 0, to: 0.04 } },
          { name: "Keon Ellis", min: 24, pts: 6, reb: 4, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.29, zScores: { pts: -0.555, reb: 0.027, ast: 0.56, stl: 0.684, blk: -0.518, tpm: -0.211, fgImpact: 0.069, ftImpact: 0.343, to: 0.89 } },
          { name: "Egor Demin", min: 22, pts: 16, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 1.92, zScores: { pts: 0.687, reb: -0.604, ast: 0.164, stl: 0.684, blk: -0.518, tpm: 1.762, fgImpact: -0.13, ftImpact: 0.686, to: -0.81 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 116,
        players: [
          { name: "Brandon Miller", min: 33, pts: 4, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 14, ftm: 2, fta: 2, composite: -7.42, zScores: { pts: -0.804, reb: -0.919, ast: 0.164, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -3.585, ftImpact: 0.686, to: -0.81 } },
          { name: "Naz Reid", min: 38, pts: 27, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 9, fga: 19, ftm: 8, fta: 9, composite: 1.59, zScores: { pts: 2.053, reb: 0.027, ast: -0.231, stl: 0.684, blk: -0.518, tpm: -0.211, fgImpact: 0.007, ftImpact: 1.438, to: -1.66 } },
          { name: "Ryan Kalkbrenner", min: 26, pts: 8, reb: 6, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.14, zScores: { pts: -0.307, reb: 0.657, ast: -0.627, stl: 0.684, blk: 0.966, tpm: -0.869, fgImpact: 0.74, ftImpact: 0, to: 0.89 } },
          { name: "Coby White", min: 31, pts: 37, reb: 3, ast: 4, stl: 3, blk: 1, to: 1, tpm: 5, fgm: 12, fga: 18, ftm: 8, fta: 9, composite: 14.24, zScores: { pts: 3.295, reb: -0.289, ast: 0.56, stl: 3.584, blk: 0.966, tpm: 2.42, fgImpact: 2.221, ftImpact: 1.438, to: 0.04 } },
          { name: "Sion James", min: 23, pts: 2, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -1.052, reb: -0.604, ast: 0.56, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0.336, ftImpact: 0, to: 0.89 } },
          { name: "Royce O'Neale", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.301, reb: -0.604, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.905, ftImpact: 0, to: 0.89 } },
          { name: "Grant Williams", min: 22, pts: 7, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 4, composite: -3.64, zScores: { pts: -0.431, reb: 0.027, ast: -0.627, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: -0.535, ftImpact: -3.578, to: 0.89 } },
          { name: "Hannes Steinbach", min: 17, pts: 10, reb: 10, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.79, zScores: { pts: -0.059, reb: 1.919, ast: -0.231, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0.74, ftImpact: 0.686, to: 0.89 } },
          { name: "Grayson Allen", min: 26, pts: 16, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 0.34, zScores: { pts: 0.687, reb: -0.919, ast: -0.231, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: 1.076, ftImpact: 1.372, to: -0.81 } },
          { name: "Christian Anderson", min: 17, pts: 5, reb: 2, ast: 8, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.68, reb: -0.604, ast: 2.142, stl: 0.684, blk: 0.966, tpm: -0.211, fgImpact: 0.069, ftImpact: 0, to: -1.66 } }
        ]
      }
    },
      {
      id: "401910048",
      line: "Indiana Pacers 107 @ Chicago Bulls 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 107,
        players: [
          { name: "Pascal Siakam", min: 30, pts: 14, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 1, fta: 2, composite: -3.18, zScores: { pts: 0.438, reb: 0.342, ast: 0.56, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.398, ftImpact: -0.964, to: -1.66 } },
          { name: "Ivica Zubac", min: 34, pts: 14, reb: 16, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 4.24, zScores: { pts: 0.438, reb: 3.81, ast: 0.56, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0.171, ftImpact: 1.372, to: 0.04 } },
          { name: "Kelly Oubre Jr.", min: 37, pts: 19, reb: 4, ast: 0, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 8, ftm: 5, fta: 5, composite: 7.63, zScores: { pts: 1.059, reb: 0.027, ast: -1.022, stl: 2.134, blk: 0.966, tpm: 0.447, fgImpact: 1.412, ftImpact: 1.715, to: 0.89 } },
          { name: "Andrew Nembhard", min: 38, pts: 9, reb: 1, ast: 9, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 15, ftm: 3, fta: 5, composite: -4.52, zScores: { pts: -0.183, reb: -0.919, ast: 2.537, stl: 2.134, blk: -0.518, tpm: -0.869, fgImpact: -2.612, ftImpact: -1.585, to: -2.509 } },
          { name: "Aaron Nesmith", min: 35, pts: 19, reb: 6, ast: 4, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 16, ftm: 4, fta: 4, composite: 4.59, zScores: { pts: 1.059, reb: 0.657, ast: 0.56, stl: 0.684, blk: 0.966, tpm: 1.104, fgImpact: -1.001, ftImpact: 1.372, to: -0.81 } },
          { name: "Larry Nance Jr.", min: 10, pts: 4, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.58, zScores: { pts: -0.804, reb: 0.342, ast: -1.022, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: 0.034, ftImpact: 0.686, to: 0.89 } },
          { name: "Obi Toppin", min: 22, pts: 15, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: 0.562, reb: -0.604, ast: -1.022, stl: -0.766, blk: -0.518, tpm: 1.104, fgImpact: 1.11, ftImpact: 0, to: 0.89 } },
          { name: "Jalen Slawson", min: 13, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.052, reb: -0.604, ast: -0.627, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -0.267, ftImpact: 0, to: 0.04 } },
          { name: "Jarace Walker", min: 10, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.928, reb: -1.234, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.267, ftImpact: 0, to: 0.89 } },
          { name: "T.J. McConnell", min: 12, pts: 8, reb: 1, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 0.7, zScores: { pts: -0.307, reb: -0.919, ast: -0.231, stl: 0.684, blk: 0.966, tpm: -0.869, fgImpact: -0.199, ftImpact: 0.686, to: 0.89 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 108,
        players: [
          { name: "Jalen Smith", min: 30, pts: 9, reb: 12, ast: 3, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: -0.2, zScores: { pts: -0.183, reb: 2.549, ast: 0.164, stl: -0.766, blk: 0.966, tpm: 0.447, fgImpact: -1.44, ftImpact: -0.278, to: -1.66 } },
          { name: "Isaac Okoro", min: 24, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.88, zScores: { pts: -0.804, reb: -0.604, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -0.267, ftImpact: 0.686, to: 0.89 } },
          { name: "Matas Buzelis", min: 35, pts: 22, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 18, ftm: 4, fta: 4, composite: 1.63, zScores: { pts: 1.432, reb: 0.973, ast: -1.022, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: -0.329, ftImpact: 1.372, to: 0.04 } },
          { name: "Buddy Hield", min: 32, pts: 19, reb: 6, ast: 8, stl: 1, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 7.91, zScores: { pts: 1.059, reb: 0.657, ast: 2.142, stl: 0.684, blk: 0.966, tpm: 2.42, fgImpact: -0.062, ftImpact: 0, to: 0.04 } },
          { name: "Tre Jones", min: 36, pts: 19, reb: 2, ast: 8, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 14, ftm: 3, fta: 3, composite: 4.48, zScores: { pts: 1.059, reb: -0.604, ast: 2.142, stl: 0.684, blk: 0.966, tpm: -0.869, fgImpact: 0.877, ftImpact: 1.029, to: -0.81 } },
          { name: "Patrick Williams", min: 24, pts: 5, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: -0.68, reb: 0.027, ast: -0.627, stl: 2.134, blk: -0.518, tpm: -0.211, fgImpact: 0.37, ftImpact: 0, to: 0.04 } },
          { name: "Noa Essengue", min: 13, pts: 6, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.23, zScores: { pts: -0.555, reb: -0.289, ast: -0.627, stl: 2.134, blk: -0.518, tpm: -0.869, fgImpact: -0.233, ftImpact: 0.686, to: 0.04 } },
          { name: "Nic Claxton", min: 18, pts: 7, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -0.71, zScores: { pts: -0.431, reb: -0.604, ast: -0.627, stl: -0.766, blk: 2.451, tpm: -0.869, fgImpact: 0.37, ftImpact: -0.278, to: 0.04 } },
          { name: "Jordan Hawkins", min: 16, pts: 10, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 3, composite: -1.66, zScores: { pts: -0.059, reb: -0.289, ast: -1.022, stl: -0.766, blk: 0.966, tpm: -0.211, fgImpact: -0.5, ftImpact: 1.029, to: -0.81 } },
          { name: "Dailyn Swain", min: 12, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.431, reb: -0.919, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: 0.404, ftImpact: 0, to: 0.04 } }
        ]
      }
    },
      {
      id: "401910049",
      line: "Oklahoma City Thunder 111 @ Milwaukee Bucks 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 111,
        players: [
          { name: "Isaiah Hartenstein", min: 32, pts: 2, reb: 12, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 2, composite: -3.54, zScores: { pts: -1.052, reb: 2.549, ast: 0.56, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -1.474, ftImpact: -2.614, to: -0.81 } },
          { name: "Shai Gilgeous-Alexander", min: 35, pts: 31, reb: 0, ast: 8, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 13, fga: 27, ftm: 1, fta: 2, composite: 1.45, zScores: { pts: 2.55, reb: -1.234, ast: 2.142, stl: -0.766, blk: -0.518, tpm: 1.762, fgImpact: 0.144, ftImpact: -0.964, to: -1.66 } },
          { name: "Micah Peavy", min: 24, pts: 6, reb: 9, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 1.12, zScores: { pts: -0.555, reb: 1.603, ast: -0.627, stl: -0.766, blk: 0.966, tpm: 0.447, fgImpact: -0.836, ftImpact: 0, to: 0.89 } },
          { name: "Ajay Mitchell", min: 33, pts: 24, reb: 4, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 14, ftm: 4, fta: 5, composite: 4.44, zScores: { pts: 1.68, reb: 0.027, ast: 1.351, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: 1.515, ftImpact: 0.065, to: -0.81 } },
          { name: "Bennett Stirtz", min: 17, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.555, reb: -0.919, ast: -1.022, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: 0.069, ftImpact: 0, to: 0.89 } },
          { name: "Alex Caruso", min: 24, pts: 13, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.67, zScores: { pts: 0.314, reb: -0.289, ast: 0.56, stl: 0.684, blk: -0.518, tpm: 1.104, fgImpact: 0.775, ftImpact: 0, to: 0.04 } },
          { name: "Kenrich Williams", min: 22, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: -0.307, reb: 0.027, ast: -0.627, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: -0.199, ftImpact: 0, to: 0.89 } },
          { name: "Jared McCain", min: 31, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 16, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -0.183, reb: 0.342, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -2.276, ftImpact: 0, to: 0.04 } },
          { name: "Nique Clifford", min: 16, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.183, reb: -0.604, ast: -0.627, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: 1.042, ftImpact: 0, to: 0.04 } },
          { name: "Josh Dix", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -0.928, reb: -0.919, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.267, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 119,
        players: [
          { name: "Nate Ament", min: 20, pts: 2, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 4, composite: -7.38, zScores: { pts: -1.052, reb: 0.973, ast: -0.627, stl: -0.766, blk: 0.966, tpm: -0.869, fgImpact: -2.413, ftImpact: -1.928, to: -1.66 } },
          { name: "Myles Turner", min: 15, pts: 8, reb: 3, ast: 1, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 0.19, zScores: { pts: -0.307, reb: -0.289, ast: -0.627, stl: -0.766, blk: 2.451, tpm: -0.211, fgImpact: 0.404, ftImpact: 0.343, to: -0.81 } },
          { name: "Gary Trent Jr.", min: 20, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -0.804, reb: -0.604, ast: -0.627, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -0.233, ftImpact: 0, to: 0.89 } },
          { name: "Ryan Rollins", min: 38, pts: 28, reb: 4, ast: 6, stl: 1, blk: 0, to: 3, tpm: 7, fgm: 9, fga: 17, ftm: 3, fta: 4, composite: 6.13, zScores: { pts: 2.177, reb: 0.027, ast: 1.351, stl: 0.684, blk: -0.518, tpm: 3.735, fgImpact: 0.61, ftImpact: -0.278, to: -1.66 } },
          { name: "Brayden Burries", min: 37, pts: 20, reb: 7, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 15, ftm: 7, fta: 9, composite: 4.49, zScores: { pts: 1.184, reb: 0.973, ast: 0.955, stl: 2.134, blk: -0.518, tpm: -0.211, fgImpact: -0.699, ftImpact: -0.212, to: 0.89 } },
          { name: "Pete Nance", min: 28, pts: 9, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: -0.183, reb: 0.027, ast: 0.164, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.199, ftImpact: 0.686, to: 0.89 } },
          { name: "Ousmane Dieng", min: 28, pts: 13, reb: 9, ast: 9, stl: 1, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 9.81, zScores: { pts: 0.314, reb: 1.603, ast: 2.537, stl: 0.684, blk: 2.451, tpm: 1.104, fgImpact: 1.076, ftImpact: 0, to: 0.04 } },
          { name: "Kel'el Ware", min: 31, pts: 30, reb: 13, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 12, fga: 16, ftm: 4, fta: 7, composite: 7.93, zScores: { pts: 2.426, reb: 2.864, ast: -0.627, stl: 0.684, blk: 0.966, tpm: 0.447, fgImpact: 2.824, ftImpact: -2.549, to: 0.89 } },
          { name: "AJ Green", min: 24, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -0.68, reb: -0.604, ast: 0.164, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.836, ftImpact: 0, to: -1.66 } }
        ]
      }
    },
      {
      id: "401910050",
      line: "Philadelphia 76ers 93 @ Houston Rockets 131 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 93,
        players: [
          { name: "Jabari Walker", min: 23, pts: 6, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.555, reb: 0.342, ast: -1.022, stl: 2.134, blk: -0.518, tpm: -0.869, fgImpact: -0.199, ftImpact: 0, to: 0.04 } },
          { name: "Adem Bona", min: 27, pts: 8, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.307, reb: 0.973, ast: -0.231, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 1.042, ftImpact: 0, to: -0.81 } },
          { name: "Kentavious Caldwell-Pope", min: 25, pts: 14, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 3.61, zScores: { pts: 0.438, reb: -0.604, ast: 0.56, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: 1.714, ftImpact: 0, to: 0.89 } },
          { name: "Tyrese Maxey", min: 26, pts: 17, reb: 2, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 15, ftm: 3, fta: 3, composite: -0.21, zScores: { pts: 0.811, reb: -0.604, ast: 1.746, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: -0.699, ftImpact: 1.029, to: -1.66 } },
          { name: "VJ Edgecombe", min: 31, pts: 14, reb: 4, ast: 7, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 14, ftm: 1, fta: 2, composite: 0.24, zScores: { pts: 0.438, reb: 0.027, ast: 1.746, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: -0.398, ftImpact: -0.964, to: 0.89 } },
          { name: "Justin Edwards", min: 12, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.928, reb: -0.604, ast: -1.022, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -0.267, ftImpact: -0.964, to: 0.89 } },
          { name: "Tacko Fall", min: 14, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.052, reb: -0.604, ast: -1.022, stl: -0.766, blk: 0.966, tpm: -0.869, fgImpact: 0.034, ftImpact: 0, to: 0.04 } },
          { name: "Anfernee Simons", min: 18, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.183, reb: -0.919, ast: -1.022, stl: -0.766, blk: -0.518, tpm: 1.104, fgImpact: -0.5, ftImpact: 0, to: 0.89 } },
          { name: "Caleb Love", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -6.78, zScores: { pts: -1.052, reb: -0.919, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -1.508, ftImpact: 0.686, to: -0.81 } },
          { name: "Labaron Philon Jr.", min: 21, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.307, reb: -0.604, ast: -0.231, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: -1.371, ftImpact: 0, to: 0.89 } },
          { name: "Rayan Rupert", min: 27, pts: 10, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -1.7, zScores: { pts: -0.059, reb: 0.973, ast: -0.627, stl: 0.684, blk: -0.518, tpm: -0.211, fgImpact: -0.165, ftImpact: -0.964, to: -0.81 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 131,
        players: [
          { name: "Kevin Durant", min: 25, pts: 16, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 0.07, zScores: { pts: 0.687, reb: -0.604, ast: 0.56, stl: -0.766, blk: -0.518, tpm: -0.211, fgImpact: 0.541, ftImpact: 0.343, to: 0.04 } },
          { name: "Jabari Smith Jr.", min: 27, pts: 17, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 2.97, zScores: { pts: 0.811, reb: 0.657, ast: -1.022, stl: -0.766, blk: -0.518, tpm: 1.762, fgImpact: 0.809, ftImpact: 0.343, to: 0.89 } },
          { name: "Alperen Sengun", min: 31, pts: 21, reb: 7, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 9, fga: 15, ftm: 3, fta: 3, composite: 3.82, zScores: { pts: 1.308, reb: 0.973, ast: 0.56, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 1.213, ftImpact: 1.029, to: 0.89 } },
          { name: "Fred VanVleet", min: 23, pts: 13, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 3.16, zScores: { pts: 0.314, reb: -0.289, ast: 0.164, stl: 0.684, blk: 0.966, tpm: 1.104, fgImpact: 0.171, ftImpact: 0, to: 0.04 } },
          { name: "Amen Thompson", min: 26, pts: 20, reb: 5, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 11, ftm: 4, fta: 5, composite: 3.67, zScores: { pts: 1.184, reb: 0.342, ast: 0.955, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: 1.782, ftImpact: 0.065, to: 0.04 } },
          { name: "Jae'Sean Tate", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.052, reb: -1.234, ast: -1.022, stl: -0.766, blk: -0.518, tpm: -0.869, fgImpact: 0.034, ftImpact: 0, to: 0.89 } },
          { name: "Tari Eason", min: 23, pts: 15, reb: 4, ast: 4, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 6.29, zScores: { pts: 0.562, reb: 0.027, ast: 0.56, stl: -0.766, blk: 2.451, tpm: 1.104, fgImpact: 0.775, ftImpact: 0.686, to: 0.89 } },
          { name: "Isaiah Crawford", min: 5, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -1.052, reb: -0.604, ast: -1.022, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: 0.336, ftImpact: 0, to: 0.89 } },
          { name: "Clint Capela", min: 8, pts: 2, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -1.052, reb: -0.289, ast: -0.231, stl: -0.766, blk: 0.966, tpm: -0.869, fgImpact: 0.336, ftImpact: 0, to: 0.89 } },
          { name: "Oscar Tshiebwe", min: 7, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.301, reb: -1.234, ast: -1.022, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Marcus Smart", min: 21, pts: 6, reb: 3, ast: 6, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.555, reb: -0.289, ast: 1.351, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: 0.672, ftImpact: 0, to: -0.81 } },
          { name: "Bogdan Bogdanovic", min: 13, pts: 2, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -1.052, reb: -0.289, ast: -0.231, stl: 0.684, blk: -0.518, tpm: -0.869, fgImpact: -0.267, ftImpact: 0, to: 0.89 } },
          { name: "Reed Sheppard", min: 19, pts: 9, reb: 3, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 1.13, zScores: { pts: -0.183, reb: -0.289, ast: 1.351, stl: 0.684, blk: -0.518, tpm: 0.447, fgImpact: 0.103, ftImpact: 0.343, to: -0.81 } },
          { name: "Bruce Thornton", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.555, reb: -1.234, ast: -1.022, stl: -0.766, blk: -0.518, tpm: 0.447, fgImpact: 0.069, ftImpact: 0, to: 0.89 } }
        ]
      }
    }
    ]
  },
    "2026-11-29": {
    games: [
      {
      id: "401910054",
      line: "Miami Heat 124 @ Cleveland Cavaliers 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 124,
        players: [
          { name: "Bobby Portis", min: 18, pts: 8, reb: 9, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.05, zScores: { pts: -0.306, reb: 1.471, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.199, ftImpact: 0.63, to: 0.255 } },
          { name: "Bam Adebayo", min: 38, pts: 19, reb: 9, ast: 3, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 13, ftm: 5, fta: 6, composite: 2.43, zScores: { pts: 0.967, reb: 1.471, ast: 0.179, stl: 1.093, blk: -0.517, tpm: 0.592, fgImpact: 0.055, ftImpact: 0.419, to: -1.827 } },
          { name: "Klay Thompson", min: 30, pts: 17, reb: 3, ast: 1, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 4, fga: 9, ftm: 6, fta: 7, composite: 0.49, zScores: { pts: 0.735, reb: -0.36, ast: -0.619, stl: -0.8, blk: 0.646, tpm: 1.362, fgImpact: -0.072, ftImpact: 0.734, to: -1.133 } },
          { name: "Davion Mitchell", min: 37, pts: 14, reb: 1, ast: 9, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: -0.24, zScores: { pts: 0.388, reb: -0.97, ast: 2.572, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: 1.685, ftImpact: -0.841, to: -2.52 } },
          { name: "Pelle Larsson", min: 30, pts: 12, reb: 4, ast: 5, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: 0.157, reb: -0.055, ast: 0.977, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: 0.317, ftImpact: 0, to: 0.255 } },
          { name: "Giannis Antetokounmpo", min: 32, pts: 36, reb: 9, ast: 4, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 13, fga: 23, ftm: 10, fta: 11, composite: 7.74, zScores: { pts: 2.935, reb: 1.471, ast: 0.578, stl: 1.093, blk: 0.646, tpm: -0.949, fgImpact: 1.803, ftImpact: 1.994, to: -1.827 } },
          { name: "Andrew Wiggins", min: 22, pts: 9, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.33, zScores: { pts: -0.191, reb: -0.665, ast: -0.22, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: 0.19, ftImpact: 0.63, to: 0.255 } },
          { name: "Myron Gardner", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.885, reb: -0.97, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 0.39, ftImpact: 0, to: 0.255 } },
          { name: "Tim Hardaway Jr.", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.49, zScores: { pts: -1.233, reb: -1.275, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.652, ftImpact: 0, to: 0.948 } },
          { name: "Ryan Conwell", min: 18, pts: 6, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -0.538, reb: -0.665, ast: 0.179, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.127, ftImpact: 0, to: 0.948 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 119,
        players: [
          { name: "Jarrett Allen", min: 33, pts: 21, reb: 11, ast: 2, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 10, ftm: 5, fta: 6, composite: 7.24, zScores: { pts: 1.199, reb: 2.082, ast: -0.22, stl: 2.039, blk: 0.646, tpm: -0.949, fgImpact: 2.464, ftImpact: 0.419, to: -0.439 } },
          { name: "James Harden", min: 34, pts: 20, reb: 4, ast: 9, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 15, ftm: 6, fta: 7, composite: 2.57, zScores: { pts: 1.083, reb: -0.055, ast: 2.572, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: -0.597, ftImpact: 0.734, to: -0.439 } },
          { name: "Donovan Mitchell", min: 35, pts: 27, reb: 4, ast: 9, stl: 5, blk: 0, to: 6, tpm: 2, fgm: 9, fga: 21, ftm: 7, fta: 9, composite: 4.69, zScores: { pts: 1.893, reb: -0.055, ast: 2.572, stl: 3.932, blk: -0.517, tpm: 0.592, fgImpact: -0.407, ftImpact: -0.107, to: -3.214 } },
          { name: "Peyton Watson", min: 27, pts: 11, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -1.42, zScores: { pts: 0.041, reb: -0.665, ast: -0.619, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: -0.724, ftImpact: -0.841, to: 0.948 } },
          { name: "Jaylon Tyson", min: 25, pts: 4, reb: 4, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: -0.77, reb: -0.055, ast: 0.179, stl: 2.039, blk: -0.517, tpm: -0.949, fgImpact: -0.199, ftImpact: 0, to: 0.948 } },
          { name: "Mario Hezonja", min: 11, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -0.885, reb: -0.665, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.263, ftImpact: 0, to: -0.439 } },
          { name: "Thomas Bryant", min: 12, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5, zScores: { pts: -1.001, reb: -0.055, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.915, ftImpact: 0, to: 0.255 } },
          { name: "Sam Merrill", min: 20, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.885, reb: -0.97, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 0.063, ftImpact: 0, to: 0.948 } },
          { name: "Tyrese Proctor", min: 17, pts: 10, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 3, composite: -3.28, zScores: { pts: -0.075, reb: -1.275, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 1.232, ftImpact: -1.997, to: 0.948 } },
          { name: "Meleek Thomas", min: 24, pts: 18, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 2.97, zScores: { pts: 0.851, reb: -0.97, ast: -0.22, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: 1.748, ftImpact: 0.315, to: 0.255 } }
        ]
      }
    },
      {
      id: "401910051",
      line: "Los Angeles Lakers 103 @ Memphis Grizzlies 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 103,
        players: [
          { name: "Jake LaRavia", min: 26, pts: 5, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.654, reb: 0.556, ast: -0.22, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: -1.177, ftImpact: 0, to: 0.948 } },
          { name: "Walker Kessler", min: 35, pts: 11, reb: 16, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.69, zScores: { pts: 0.041, reb: 3.608, ast: -0.22, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: 0.643, ftImpact: -0.841, to: -0.439 } },
          { name: "Matisse Thybulle", min: 23, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.885, reb: -0.665, ast: -1.017, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: -0.589, ftImpact: 0, to: 0.948 } },
          { name: "Luka Doncic", min: 36, pts: 38, reb: 7, ast: 6, stl: 1, blk: 2, to: 4, tpm: 6, fgm: 13, fga: 27, ftm: 6, fta: 6, composite: 11.59, zScores: { pts: 3.167, reb: 0.861, ast: 1.376, stl: 0.146, blk: 1.809, tpm: 3.673, fgImpact: 0.499, ftImpact: 1.89, to: -1.827 } },
          { name: "Austin Reaves", min: 37, pts: 27, reb: 8, ast: 6, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 13, ftm: 14, fta: 16, composite: 5.73, zScores: { pts: 1.893, reb: 1.166, ast: 1.376, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: -0.661, ftImpact: 2.098, to: -1.133 } },
          { name: "Jarred Vanderbilt", min: 9, pts: 0, reb: 1, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -1.233, reb: -0.97, ast: -1.017, stl: 1.093, blk: 0.646, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: -0.439 } },
          { name: "Sandro Mamukelashvili", min: 16, pts: 1, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.65, zScores: { pts: -1.117, reb: -0.665, ast: -0.22, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: -0.652, ftImpact: -0.841, to: 0.948 } },
          { name: "Ziaire Williams", min: 20, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.654, reb: -0.055, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.199, ftImpact: 0, to: 0.255 } },
          { name: "Collin Sexton", min: 15, pts: 6, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: -0.538, reb: -0.665, ast: -0.619, stl: 0.146, blk: 0.646, tpm: -0.949, fgImpact: -0.136, ftImpact: 0, to: 0.948 } },
          { name: "Quentin Grimes", min: 24, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -5.17, zScores: { pts: -0.422, reb: -0.97, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.136, ftImpact: 0, to: -1.133 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 95,
        players: [
          { name: "Kris Murray", min: 33, pts: 15, reb: 1, ast: 3, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 3, composite: 2.73, zScores: { pts: 0.504, reb: -0.97, ast: 0.179, stl: 1.093, blk: 0.646, tpm: -0.179, fgImpact: 1.033, ftImpact: -0.526, to: 0.948 } },
          { name: "Cedric Coward", min: 31, pts: 16, reb: 13, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 7, fta: 8, composite: 1.3, zScores: { pts: 0.62, reb: 2.692, ast: 0.578, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -1.702, ftImpact: 1.049, to: -0.439 } },
          { name: "Jaylen Wells", min: 27, pts: 13, reb: 4, ast: 1, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.62, zScores: { pts: 0.272, reb: -0.055, ast: -0.619, stl: 1.093, blk: 0.646, tpm: 1.362, fgImpact: 0.969, ftImpact: 0, to: 0.948 } },
          { name: "Lawson Lovering", min: 13, pts: 1, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.4, zScores: { pts: -1.117, reb: -0.665, ast: -1.017, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: 0, ftImpact: -0.841, to: -0.439 } },
          { name: "Ty Jerome", min: 27, pts: 11, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 15, ftm: 2, fta: 2, composite: -3.77, zScores: { pts: 0.041, reb: -0.36, ast: 0.578, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -2.028, ftImpact: 0.63, to: -1.133 } },
          { name: "Olivier-Maxence Prosper", min: 7, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.233, reb: -0.665, ast: -1.017, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -0.652, ftImpact: 0, to: 0.948 } },
          { name: "Taylor Hendricks", min: 23, pts: 14, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: -0.05, zScores: { pts: 0.388, reb: -0.36, ast: -1.017, stl: -0.8, blk: 0.646, tpm: 1.362, fgImpact: 0.317, ftImpact: -0.841, to: 0.255 } },
          { name: "Isaiah Stewart", min: 19, pts: 14, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 0.01, zScores: { pts: 0.388, reb: 0.861, ast: -1.017, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: 0.317, ftImpact: 0.63, to: -0.439 } },
          { name: "Cam Spencer", min: 26, pts: 6, reb: 4, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 11, ftm: 1, fta: 2, composite: -4.15, zScores: { pts: -0.538, reb: -0.055, ast: 1.376, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -2.155, ftImpact: -0.841, to: -0.439 } },
          { name: "Jahmai Mashack", min: 19, pts: 3, reb: 2, ast: 2, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: 0.7, zScores: { pts: -0.885, reb: -0.665, ast: -0.22, stl: 2.039, blk: 0.646, tpm: -0.949, fgImpact: 0, ftImpact: -0.211, to: 0.948 } },
          { name: "Javon Small", min: 15, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.001, reb: -0.97, ast: -0.22, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -0.915, ftImpact: 0, to: 0.255 } }
        ]
      }
    },
      {
      id: "401910052",
      line: "Boston Celtics 105 @ San Antonio Spurs 126 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 105,
        players: [
          { name: "Paul George", min: 26, pts: 12, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 13, ftm: 3, fta: 4, composite: -2.89, zScores: { pts: 0.157, reb: -0.36, ast: 0.578, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: -1.376, ftImpact: -0.211, to: -1.133 } },
          { name: "Jayson Tatum", min: 31, pts: 23, reb: 7, ast: 7, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 8, fga: 18, ftm: 6, fta: 6, composite: 1.8, zScores: { pts: 1.43, reb: 0.861, ast: 1.775, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.144, ftImpact: 1.89, to: -2.52 } },
          { name: "Neemias Queta", min: 21, pts: 12, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: -1, zScores: { pts: 0.157, reb: 0.556, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 2.011, ftImpact: 0, to: -0.439 } },
          { name: "Derrick White", min: 27, pts: 14, reb: 5, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 3.36, zScores: { pts: 0.388, reb: 0.251, ast: 0.977, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.643, ftImpact: 0.63, to: 0.255 } },
          { name: "Hugo Gonzalez", min: 17, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.88, zScores: { pts: -1.233, reb: -1.275, ast: -0.619, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -1.304, ftImpact: 0, to: -1.133 } },
          { name: "Sam Hauser", min: 27, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: -0.306, reb: 0.251, ast: -0.619, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: -0.788, ftImpact: 0, to: 0.948 } },
          { name: "Chris Cenac Jr.", min: 12, pts: 0, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.233, reb: 0.251, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -1.304, ftImpact: 0, to: 0.255 } },
          { name: "Luka Garza", min: 15, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.538, reb: -1.275, ast: -1.017, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: 0.453, ftImpact: 0, to: 0.948 } },
          { name: "Mike Conley", min: 7, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.538, reb: -0.97, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.779, ftImpact: 0, to: 0.948 } },
          { name: "Payton Pritchard", min: 27, pts: 9, reb: 2, ast: 9, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -0.191, reb: -0.665, ast: 2.572, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: -0.788, ftImpact: 0, to: 0.255 } },
          { name: "Ron Harper Jr.", min: 12, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -3.52, zScores: { pts: -0.654, reb: -0.97, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.127, ftImpact: 0.315, to: 0.948 } },
          { name: "Baylor Scheierman", min: 18, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.075, reb: -0.665, ast: -0.619, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.254, ftImpact: 0, to: 0.255 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 126,
        players: [
          { name: "Julian Champagnie", min: 30, pts: 14, reb: 10, ast: 0, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -0.34, zScores: { pts: 0.388, reb: 1.777, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.643, ftImpact: -0.526, to: -1.827 } },
          { name: "Victor Wembanyama", min: 31, pts: 40, reb: 10, ast: 3, stl: 2, blk: 7, to: 1, tpm: 1, fgm: 13, fga: 23, ftm: 13, fta: 15, composite: 17.73, zScores: { pts: 3.398, reb: 1.777, ast: 0.179, stl: 1.093, blk: 7.622, tpm: -0.179, fgImpact: 1.803, ftImpact: 1.783, to: 0.255 } },
          { name: "De'Aaron Fox", min: 26, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -6.08, zScores: { pts: -1.001, reb: -1.275, ast: 0.179, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.589, ftImpact: 0, to: -1.133 } },
          { name: "Devin Vassell", min: 23, pts: 8, reb: 2, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 0.37, zScores: { pts: -0.306, reb: -0.665, ast: 0.179, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: -0.851, ftImpact: 0.63, to: 0.948 } },
          { name: "Stephon Castle", min: 31, pts: 17, reb: 4, ast: 9, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 6.75, zScores: { pts: 0.735, reb: -0.055, ast: 2.572, stl: -0.8, blk: 0.646, tpm: 1.362, fgImpact: 0.707, ftImpact: 0.63, to: 0.948 } },
          { name: "Harrison Barnes", min: 5, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.43, zScores: { pts: -0.538, reb: -1.275, ast: -0.619, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: 0.779, ftImpact: 0, to: 0.948 } },
          { name: "Keldon Johnson", min: 21, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -1.32, zScores: { pts: -0.191, reb: -0.665, ast: -0.619, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: 0.516, ftImpact: 0.63, to: -0.439 } },
          { name: "Carter Bryant", min: 25, pts: 9, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 3.21, zScores: { pts: -0.191, reb: 1.166, ast: 0.179, stl: 1.093, blk: -0.517, tpm: 1.362, fgImpact: -0.136, ftImpact: 0, to: 0.255 } },
          { name: "Luke Kornet", min: 11, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.233, reb: -0.97, ast: 0.179, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: 0.948 } },
          { name: "Tarris Reed Jr.", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.233, reb: -0.97, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.948 } },
          { name: "Jordan McLaughlin", min: 5, pts: 0, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -1.233, reb: -0.97, ast: -0.22, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.255 } },
          { name: "Dylan Harper", min: 27, pts: 21, reb: 5, ast: 6, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 5.62, zScores: { pts: 1.199, reb: 0.251, ast: 1.376, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: 1.549, ftImpact: 0, to: 0.255 } }
        ]
      }
    },
      {
      id: "401910053",
      line: "Phoenix Suns 105 @ Utah Jazz 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 105,
        players: [
          { name: "Dillon Brooks", min: 28, pts: 13, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: -1.02, zScores: { pts: 0.272, reb: -0.665, ast: -0.619, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.335, ftImpact: -0.841, to: 0.948 } },
          { name: "Miles Bridges", min: 31, pts: 14, reb: 7, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 1, composite: -0.47, zScores: { pts: 0.388, reb: 0.861, ast: -0.619, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: 0.055, ftImpact: -1.156, to: -0.439 } },
          { name: "Oso Ighodaro", min: 27, pts: 10, reb: 6, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 1.76, zScores: { pts: -0.075, reb: 0.556, ast: 0.977, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 1.621, ftImpact: 0, to: 0.948 } },
          { name: "Devin Booker", min: 35, pts: 23, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 19, ftm: 3, fta: 3, composite: 3.07, zScores: { pts: 1.43, reb: -0.055, ast: -0.22, stl: 1.093, blk: -0.517, tpm: 0.592, fgImpact: 0.245, ftImpact: 0.945, to: -0.439 } },
          { name: "Jalen Green", min: 24, pts: 15, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 12, ftm: 5, fta: 10, composite: -4.55, zScores: { pts: 0.504, reb: -0.055, ast: -0.22, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -1.05, ftImpact: -4.205, to: 0.255 } },
          { name: "Ryan Dunn", min: 11, pts: 0, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -1.233, reb: -0.665, ast: -0.22, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.948 } },
          { name: "Khaman Maluach", min: 21, pts: 7, reb: 7, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 1.14, zScores: { pts: -0.422, reb: 0.861, ast: -1.017, stl: -0.8, blk: 2.971, tpm: -0.949, fgImpact: 0.453, ftImpact: -0.211, to: 0.255 } },
          { name: "Luke Kennard", min: 14, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -1.233, reb: -1.275, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.948 } },
          { name: "Jordan Goodwin", min: 22, pts: 13, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.23, zScores: { pts: 0.272, reb: -0.055, ast: 0.179, stl: 1.093, blk: -0.517, tpm: 1.362, fgImpact: 0.643, ftImpact: 0, to: 0.255 } },
          { name: "Collin Gillespie", min: 28, pts: 10, reb: 6, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -0.26, zScores: { pts: -0.075, reb: 0.556, ast: 0.977, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -1.44, ftImpact: 0.63, to: -1.133 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 112,
        players: [
          { name: "Jusuf Nurkic", min: 21, pts: 10, reb: 13, ast: 13, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 6.49, zScores: { pts: -0.075, reb: 2.692, ast: 4.168, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.072, ftImpact: 0, to: -0.439 } },
          { name: "Josh Green", min: 29, pts: 6, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 0.19, zScores: { pts: -0.538, reb: -0.36, ast: -0.22, stl: 0.146, blk: 0.646, tpm: -0.179, fgImpact: 0.127, ftImpact: 0.315, to: 0.255 } },
          { name: "Keyonte George", min: 39, pts: 32, reb: 3, ast: 5, stl: 2, blk: 1, to: 3, tpm: 7, fgm: 12, fga: 21, ftm: 1, fta: 2, composite: 9.04, zScores: { pts: 2.472, reb: -0.36, ast: 0.977, stl: 1.093, blk: 0.646, tpm: 4.443, fgImpact: 1.74, ftImpact: -0.841, to: -1.133 } },
          { name: "Ace Bailey", min: 34, pts: 18, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: 0.851, reb: 0.556, ast: 0.179, stl: -0.8, blk: -0.517, tpm: 2.132, fgImpact: 0.444, ftImpact: 0, to: -0.439 } },
          { name: "Darryn Peterson", min: 33, pts: 19, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 14, ftm: 5, fta: 9, composite: -3.84, zScores: { pts: 0.967, reb: -0.36, ast: -0.22, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.271, ftImpact: -3.049, to: -1.133 } },
          { name: "Kyle Filipowski", min: 14, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.77, reb: 0.861, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.127, ftImpact: 0, to: 0.948 } },
          { name: "Brice Sensabaugh", min: 26, pts: 12, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 0.48, zScores: { pts: 0.157, reb: -0.97, ast: 0.179, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.643, ftImpact: 0, to: 0.255 } },
          { name: "Mo Bamba", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -1.001, reb: -0.665, ast: -1.017, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: 0.39, ftImpact: 0, to: 0.255 } },
          { name: "Jaxson Hayes", min: 20, pts: 1, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -4.94, zScores: { pts: -1.117, reb: 0.556, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -1.304, ftImpact: -0.841, to: 0.255 } },
          { name: "Josh Okogie", min: 20, pts: 8, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -0.97, zScores: { pts: -0.306, reb: -0.665, ast: -1.017, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: 0.516, ftImpact: -0.841, to: 0.948 } }
        ]
      }
    },
      {
      id: "401910055",
      line: "Orlando Magic 108 @ Detroit Pistons 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 108,
        players: [
          { name: "Franz Wagner", min: 37, pts: 31, reb: 6, ast: 7, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 20, ftm: 12, fta: 14, composite: 4.64, zScores: { pts: 2.356, reb: 0.556, ast: 1.775, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: -0.081, ftImpact: 1.468, to: -1.827 } },
          { name: "Wendell Carter Jr.", min: 38, pts: 11, reb: 10, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 8, composite: -1.98, zScores: { pts: 0.041, reb: 1.777, ast: -0.22, stl: 1.093, blk: 0.646, tpm: -0.949, fgImpact: 0.906, ftImpact: -4.835, to: -0.439 } },
          { name: "Goga Bitadze", min: 25, pts: 4, reb: 9, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: -0.77, reb: 1.471, ast: -0.22, stl: -0.8, blk: 1.809, tpm: -0.949, fgImpact: 0.453, ftImpact: 0, to: 0.948 } },
          { name: "Desmond Bane", min: 34, pts: 27, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 10, fga: 21, ftm: 3, fta: 3, composite: 3.17, zScores: { pts: 1.893, reb: 0.556, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 2.132, fgImpact: 0.309, ftImpact: 0.945, to: -1.133 } },
          { name: "Jalen Suggs", min: 33, pts: 11, reb: 8, ast: 6, stl: 4, blk: 0, to: 7, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 2.11, zScores: { pts: 0.041, reb: 1.166, ast: 1.376, stl: 2.986, blk: -0.517, tpm: 1.362, fgImpact: -0.398, ftImpact: 0, to: -3.908 } },
          { name: "Tristan da Silva", min: 29, pts: 9, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.01, zScores: { pts: -0.191, reb: -0.055, ast: -0.22, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: -0.788, ftImpact: 0, to: 0.255 } },
          { name: "Nikola Vucevic", min: 19, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.885, reb: 0.251, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.589, ftImpact: 0, to: 0.255 } },
          { name: "Jevon Carter", min: 6, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.654, reb: -0.97, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 0.453, ftImpact: 0, to: 0.948 } },
          { name: "Anthony Black", min: 19, pts: 7, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -2.81, zScores: { pts: -0.422, reb: -0.665, ast: 0.977, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.842, ftImpact: -0.841, to: -0.439 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 101,
        players: [
          { name: "John Collins", min: 24, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -5.41, zScores: { pts: -0.654, reb: -0.36, ast: -0.619, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -1.177, ftImpact: -0.841, to: -0.439 } },
          { name: "Javonte Green", min: 18, pts: 9, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.04, zScores: { pts: -0.191, reb: -0.97, ast: -1.017, stl: 2.039, blk: -0.517, tpm: -0.179, fgImpact: -0.788, ftImpact: 0.63, to: 0.948 } },
          { name: "Kevin Huerter", min: 27, pts: 12, reb: 2, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.01, zScores: { pts: 0.157, reb: -0.665, ast: 0.179, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: 0.317, ftImpact: 0, to: -0.439 } },
          { name: "Ausar Thompson", min: 36, pts: 11, reb: 7, ast: 7, stl: 2, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 2.97, zScores: { pts: 0.041, reb: 0.861, ast: 1.775, stl: 1.093, blk: 1.809, tpm: -0.949, fgImpact: 0.317, ftImpact: -0.841, to: -1.133 } },
          { name: "Daniss Jenkins", min: 34, pts: 9, reb: 4, ast: 4, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.191, reb: -0.055, ast: 0.578, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.072, ftImpact: 0, to: -1.827 } },
          { name: "Paul Reed", min: 28, pts: 16, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 2.77, zScores: { pts: 0.62, reb: -0.055, ast: 0.179, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: 1.096, ftImpact: 0.315, to: 0.948 } },
          { name: "Tolu Smith", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.95, zScores: { pts: -1.233, reb: -0.36, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.255 } },
          { name: "Ronald Holland II", min: 20, pts: 16, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: -0.56, zScores: { pts: 0.62, reb: -0.36, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.707, ftImpact: -1.682, to: 0.948 } },
          { name: "Isaiah Joe", min: 33, pts: 23, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 12, ftm: 5, fta: 6, composite: 5.57, zScores: { pts: 1.43, reb: -0.665, ast: 0.578, stl: 0.146, blk: -0.517, tpm: 2.132, fgImpact: 1.096, ftImpact: 0.419, to: 0.948 } },
          { name: "Elijah Harkless", min: 12, pts: 0, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.233, reb: -0.665, ast: 0.977, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -0.978, ftImpact: 0, to: 0.948 } }
        ]
      }
    },
      {
      id: "401910056",
      line: "Atlanta Hawks 132 @ New York Knicks 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 132,
        players: [
          { name: "Onyeka Okongwu", min: 27, pts: 11, reb: 8, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 3.33, zScores: { pts: 0.041, reb: 1.166, ast: 0.977, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: 0.19, ftImpact: -0.211, to: 0.948 } },
          { name: "Jalen Johnson", min: 29, pts: 26, reb: 12, ast: 7, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 11, fga: 18, ftm: 3, fta: 5, composite: 5.11, zScores: { pts: 1.777, reb: 2.387, ast: 1.775, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: 2.002, ftImpact: -1.367, to: -1.133 } },
          { name: "Nickeil Alexander-Walker", min: 27, pts: 19, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 14, ftm: 4, fta: 4, composite: 1.37, zScores: { pts: 0.967, reb: -0.665, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: -0.271, ftImpact: 1.26, to: 0.255 } },
          { name: "Dyson Daniels", min: 29, pts: 17, reb: 9, ast: 6, stl: 2, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 7.53, zScores: { pts: 0.735, reb: 1.471, ast: 1.376, stl: 1.093, blk: 0.646, tpm: 2.132, fgImpact: 1.359, ftImpact: -0.841, to: -0.439 } },
          { name: "Kingston Flemings", min: 30, pts: 4, reb: 2, ast: 7, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -1.66, zScores: { pts: -0.77, reb: -0.665, ast: 1.775, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -1.567, ftImpact: 0.63, to: 0.255 } },
          { name: "Dorian Finney-Smith", min: 4, pts: 2, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.001, reb: -0.97, ast: -1.017, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: -0.263, ftImpact: 0, to: 0.948 } },
          { name: "Corey Kispert", min: 19, pts: 12, reb: 10, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.27, zScores: { pts: 0.157, reb: 1.777, ast: 0.179, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: 0.317, ftImpact: 0, to: -0.439 } },
          { name: "Zuby Ejiofor", min: 21, pts: 10, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 2.58, zScores: { pts: -0.075, reb: 0.251, ast: -0.619, stl: 0.146, blk: 0.646, tpm: -0.179, fgImpact: 0.516, ftImpact: 0.945, to: 0.948 } },
          { name: "Luguentz Dort", min: 28, pts: 16, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 2.7, zScores: { pts: 0.62, reb: 0.556, ast: -0.619, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: 0.643, ftImpact: 0.945, to: -0.439 } },
          { name: "Aaron Wiggins", min: 22, pts: 15, reb: 1, ast: 4, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 0.89, zScores: { pts: 0.504, reb: -0.97, ast: 0.578, stl: -0.8, blk: 0.646, tpm: 1.362, fgImpact: 0.707, ftImpact: 0, to: -1.133 } },
          { name: "RayJ Dennis", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.86, zScores: { pts: -1.233, reb: -1.275, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.255 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 108,
        players: [
          { name: "OG Anunoby", min: 32, pts: 10, reb: 5, ast: 1, stl: 5, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 5.53, zScores: { pts: -0.075, reb: 0.251, ast: -0.619, stl: 3.932, blk: 1.809, tpm: -0.949, fgImpact: -0.398, ftImpact: 0.63, to: 0.948 } },
          { name: "Karl-Anthony Towns", min: 33, pts: 27, reb: 11, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 10, fga: 24, ftm: 5, fta: 8, composite: 2.94, zScores: { pts: 1.893, reb: 2.082, ast: 0.578, stl: 0.146, blk: 0.646, tpm: 0.592, fgImpact: -0.669, ftImpact: -1.893, to: -0.439 } },
          { name: "Mikal Bridges", min: 29, pts: 6, reb: 2, ast: 5, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: -0.538, reb: -0.665, ast: 0.977, stl: 1.093, blk: 1.809, tpm: -0.949, fgImpact: -0.136, ftImpact: 0, to: 0.255 } },
          { name: "Landry Shamet", min: 28, pts: 9, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -1.26, zScores: { pts: -0.191, reb: -1.275, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.199, ftImpact: 0.945, to: 0.255 } },
          { name: "Jalen Brunson", min: 31, pts: 20, reb: 2, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 8, fga: 17, ftm: 3, fta: 4, composite: 0.74, zScores: { pts: 1.083, reb: -0.665, ast: 0.179, stl: 0.146, blk: 0.646, tpm: -0.179, fgImpact: 0.182, ftImpact: -0.211, to: -0.439 } },
          { name: "Pacome Dadiet", min: 19, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.306, reb: -0.97, ast: 0.179, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: -0.136, ftImpact: 0, to: 0.255 } },
          { name: "Mohamed Diawara", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.233, reb: -1.275, ast: -1.017, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: 0.255 } },
          { name: "James Wiseman", min: 15, pts: 5, reb: 9, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.02, zScores: { pts: -0.654, reb: 1.471, ast: -1.017, stl: 0.146, blk: 1.809, tpm: -0.949, fgImpact: 0.453, ftImpact: -0.841, to: -0.439 } },
          { name: "Jordan Clarkson", min: 7, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2.9, zScores: { pts: -0.654, reb: -0.97, ast: -1.017, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -0.199, ftImpact: 0.315, to: 0.948 } },
          { name: "Jose Alvarado", min: 15, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.885, reb: -0.665, ast: 0.179, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.263, ftImpact: 0, to: 0.948 } },
          { name: "Miles McBride", min: 18, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: -1.33, zScores: { pts: 0.272, reb: -0.36, ast: -0.619, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: -0.398, ftImpact: -0.526, to: 0.255 } },
          { name: "Tyler Kolek", min: 9, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.001, reb: -0.97, ast: 0.179, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.063, ftImpact: 0, to: 0.255 } }
        ]
      }
    },
      {
      id: "401910057",
      line: "Denver Nuggets 105 @ Toronto Raptors 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 105,
        players: [
          { name: "Aaron Gordon", min: 31, pts: 13, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: 0.272, reb: 0.251, ast: -1.017, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: 0.055, ftImpact: 0, to: 0.255 } },
          { name: "Cameron Johnson", min: 27, pts: 10, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.52, zScores: { pts: -0.075, reb: -0.36, ast: 0.179, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.398, ftImpact: 0, to: 0.948 } },
          { name: "Nikola Jokic", min: 39, pts: 24, reb: 8, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 9, fga: 14, ftm: 5, fta: 5, composite: 6.01, zScores: { pts: 1.546, reb: 1.166, ast: 0.578, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: 1.875, ftImpact: 1.575, to: -1.133 } },
          { name: "Jamal Murray", min: 34, pts: 18, reb: 3, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 19, ftm: 4, fta: 4, composite: 0.33, zScores: { pts: 0.851, reb: -0.36, ast: 0.578, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: -1.186, ftImpact: 1.26, to: -0.439 } },
          { name: "Christian Braun", min: 31, pts: 11, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.69, zScores: { pts: 0.041, reb: 0.251, ast: 0.578, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: 0.58, ftImpact: 0.63, to: 0.948 } },
          { name: "Marvin Bagley III", min: 9, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.422, reb: -0.36, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 0.516, ftImpact: 0, to: 0.255 } },
          { name: "Spencer Jones", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.233, reb: -0.97, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.948 } },
          { name: "Trevon Brazile", min: 8, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.001, reb: -0.055, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.063, ftImpact: 0, to: 0.948 } },
          { name: "DeMar DeRozan", min: 21, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -1.76, zScores: { pts: -0.538, reb: -0.665, ast: -0.22, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: -0.851, ftImpact: 0.63, to: 0.255 } },
          { name: "Julian Strawther", min: 17, pts: 12, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 7, fta: 7, composite: -1.25, zScores: { pts: 0.157, reb: -0.97, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -1.177, ftImpact: 2.205, to: 0.255 } },
          { name: "Ryan Nembhard", min: 11, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.001, reb: -0.97, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.263, ftImpact: 0, to: 0.255 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 118,
        players: [
          { name: "Scottie Barnes", min: 38, pts: 41, reb: 10, ast: 4, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 16, fga: 29, ftm: 7, fta: 8, composite: 10.3, zScores: { pts: 3.514, reb: 1.777, ast: 0.578, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: 1.994, ftImpact: 1.049, to: 0.948 } },
          { name: "Allen Graves", min: 23, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -3.69, zScores: { pts: -0.422, reb: -0.36, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.525, ftImpact: -0.526, to: 0.255 } },
          { name: "Jakob Poeltl", min: 27, pts: 6, reb: 7, ast: 3, stl: 2, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: 2.32, zScores: { pts: -0.538, reb: 0.861, ast: 0.179, stl: 1.093, blk: 1.809, tpm: -0.949, fgImpact: -0.263, ftImpact: 1.26, to: -1.133 } },
          { name: "Immanuel Quickley", min: 33, pts: 18, reb: 1, ast: 14, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 5.14, zScores: { pts: 0.851, reb: -0.97, ast: 4.567, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: 0.77, ftImpact: 0.315, to: -0.439 } },
          { name: "Ja'Kobe Walter", min: 36, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 1.8, zScores: { pts: 0.504, reb: -0.055, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: 0.643, ftImpact: 0.63, to: 0.255 } },
          { name: "Trayce Jackson-Davis", min: 11, pts: 7, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -1.23, zScores: { pts: -0.422, reb: -0.36, ast: -0.619, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: 1.169, ftImpact: -0.841, to: 0.948 } },
          { name: "Jamison Battle", min: 21, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.001, reb: -0.055, ast: -0.619, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: 0.063, ftImpact: 0, to: 0.255 } },
          { name: "Collin Murray-Boyles", min: 27, pts: 18, reb: 5, ast: 0, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 6, fta: 10, composite: 1.82, zScores: { pts: 0.851, reb: 0.251, ast: -1.017, stl: 2.039, blk: 1.809, tpm: -0.949, fgImpact: 2.011, ftImpact: -2.734, to: -0.439 } },
          { name: "Jamal Shead", min: 20, pts: 4, reb: 3, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.77, reb: -0.36, ast: 1.376, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.199, ftImpact: 0, to: 0.255 } },
          { name: "Alijah Martin", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.233, reb: -1.275, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: 0.948 } }
        ]
      }
    },
      {
      id: "401910058",
      line: "New Orleans Pelicans 109 @ Portland Trail Blazers 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 109,
        players: [
          { name: "Herbert Jones", min: 32, pts: 2, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -1.001, reb: 0.251, ast: -0.22, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: -1.567, ftImpact: 0, to: 0.255 } },
          { name: "Saddiq Bey", min: 31, pts: 6, reb: 7, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 11, ftm: 4, fta: 6, composite: -3.69, zScores: { pts: -0.538, reb: 0.861, ast: 0.977, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -2.871, ftImpact: -1.052, to: 0.255 } },
          { name: "Trey Murphy III", min: 35, pts: 30, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 9, fga: 16, ftm: 8, fta: 8, composite: 9.12, zScores: { pts: 2.241, reb: 0.251, ast: 0.179, stl: 0.146, blk: -0.517, tpm: 2.132, fgImpact: 1.223, ftImpact: 2.52, to: 0.948 } },
          { name: "Yves Missi", min: 12, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -5.3, zScores: { pts: -1.001, reb: 0.251, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -2.219, ftImpact: 0, to: 0.948 } },
          { name: "Jeremiah Fears", min: 37, pts: 11, reb: 2, ast: 5, stl: 6, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 14, ftm: 4, fta: 5, composite: 2.25, zScores: { pts: 0.041, reb: -0.665, ast: 0.977, stl: 4.879, blk: 0.646, tpm: -0.179, fgImpact: -2.418, ftImpact: 0.104, to: -1.133 } },
          { name: "Trendon Watford", min: 24, pts: 10, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 0.24, zScores: { pts: -0.075, reb: -0.36, ast: -0.619, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: 0.842, ftImpact: 1.26, to: -0.439 } },
          { name: "Karlo Matkovic", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.233, reb: -1.275, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: 0.948 } },
          { name: "Derik Queen", min: 31, pts: 22, reb: 12, ast: 1, stl: 2, blk: 3, to: 4, tpm: 2, fgm: 8, fga: 15, ftm: 4, fta: 6, composite: 5.69, zScores: { pts: 1.314, reb: 2.387, ast: -0.619, stl: 1.093, blk: 2.971, tpm: 0.592, fgImpact: 0.834, ftImpact: -1.052, to: -1.827 } },
          { name: "Jordan Poole", min: 24, pts: 23, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 10, fta: 11, composite: 2.02, zScores: { pts: 1.43, reb: -0.97, ast: -1.017, stl: 0.146, blk: -0.517, tpm: 1.362, fgImpact: -0.661, ftImpact: 1.994, to: 0.255 } },
          { name: "Bryce McGowens", min: 11, pts: 3, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -0.91, zScores: { pts: -0.885, reb: -0.36, ast: -0.619, stl: 1.093, blk: -0.517, tpm: -0.949, fgImpact: 0.063, ftImpact: 0.315, to: 0.948 } }
        ]
      },
      home: {
        abbr: "POR", name: "Portland Trail Blazers", score: 112,
        players: [
          { name: "Toumani Camara", min: 33, pts: 6, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -1.46, zScores: { pts: -0.538, reb: 0.251, ast: -0.619, stl: -0.8, blk: 1.809, tpm: -0.949, fgImpact: -1.503, ftImpact: 0.63, to: 0.255 } },
          { name: "Deni Avdija", min: 15, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -3.65, zScores: { pts: -0.422, reb: 0.861, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.851, ftImpact: -0.211, to: 0.255 } },
          { name: "Donovan Clingan", min: 36, pts: 11, reb: 13, ast: 2, stl: 1, blk: 5, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 3, fta: 6, composite: 4.43, zScores: { pts: 0.041, reb: 2.692, ast: -0.22, stl: 0.146, blk: 5.297, tpm: 0.592, fgImpact: -0.462, ftImpact: -2.523, to: -1.133 } },
          { name: "Ja Morant", min: 28, pts: 24, reb: 3, ast: 10, stl: 1, blk: 1, to: 9, tpm: 2, fgm: 9, fga: 17, ftm: 4, fta: 4, composite: 2.4, zScores: { pts: 1.546, reb: -0.36, ast: 2.971, stl: 0.146, blk: 0.646, tpm: 0.592, fgImpact: 0.897, ftImpact: 1.26, to: -5.295 } },
          { name: "Sidy Cissoko", min: 36, pts: 18, reb: 6, ast: 0, stl: 1, blk: 3, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 7.91, zScores: { pts: 0.851, reb: 0.556, ast: -1.017, stl: 0.146, blk: 2.971, tpm: 0.592, fgImpact: 0.969, ftImpact: 1.89, to: 0.948 } },
          { name: "Micah Potter", min: 17, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.17, zScores: { pts: -0.538, reb: 0.251, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: 0.453, ftImpact: 0, to: 0.948 } },
          { name: "Branden Carlson", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.18, zScores: { pts: -1.233, reb: -0.665, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.652, ftImpact: 0, to: 0.255 } },
          { name: "Jrue Holiday", min: 34, pts: 20, reb: 3, ast: 0, stl: 4, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 3.4, zScores: { pts: 1.083, reb: -0.36, ast: -1.017, stl: 2.986, blk: 0.646, tpm: 0.592, fgImpact: -0.597, ftImpact: 1.89, to: -1.827 } },
          { name: "Scoot Henderson", min: 34, pts: 20, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 7, fga: 17, ftm: 4, fta: 6, composite: 1.71, zScores: { pts: 1.083, reb: 0.251, ast: 0.578, stl: -0.8, blk: 0.646, tpm: 0.592, fgImpact: -0.534, ftImpact: -1.052, to: 0.948 } }
        ]
      }
    },
      {
      id: "401910059",
      line: "LA Clippers 103 @ Golden State Warriors 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 103,
        players: [
          { name: "Brandon Ingram", min: 30, pts: 8, reb: 7, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.306, reb: 0.861, ast: 0.578, stl: 0.146, blk: 0.646, tpm: -0.949, fgImpact: -1.376, ftImpact: 0, to: -0.439 } },
          { name: "Derrick Jones Jr.", min: 26, pts: 16, reb: 7, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 3.44, zScores: { pts: 0.62, reb: 0.861, ast: -0.22, stl: 2.039, blk: -0.517, tpm: -0.179, fgImpact: 1.422, ftImpact: -0.841, to: 0.255 } },
          { name: "Rui Hachimura", min: 33, pts: 19, reb: 7, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 4.63, zScores: { pts: 0.967, reb: 0.861, ast: -0.22, stl: 1.093, blk: -0.517, tpm: 1.362, fgImpact: 0.834, ftImpact: 0, to: 0.255 } },
          { name: "Brook Lopez", min: 28, pts: 14, reb: 6, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 2.23, zScores: { pts: 0.388, reb: 0.556, ast: 0.179, stl: 0.146, blk: 0.646, tpm: -0.179, fgImpact: 0.381, ftImpact: -0.841, to: 0.948 } },
          { name: "Darius Garland", min: 34, pts: 10, reb: 1, ast: 8, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -0.41, zScores: { pts: -0.075, reb: -0.97, ast: 2.173, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: -0.398, ftImpact: -0.841, to: 0.255 } },
          { name: "Isaiah Jackson", min: 17, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: 0.041, reb: -0.055, ast: -0.22, stl: 0.146, blk: -0.517, tpm: -0.179, fgImpact: 1.621, ftImpact: 0, to: -0.439 } },
          { name: "Kris Dunn", min: 21, pts: 9, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: -0.191, reb: -0.665, ast: 0.179, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: 0.254, ftImpact: 0, to: 0.948 } },
          { name: "Max Strus", min: 25, pts: 12, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: 0.157, reb: -0.36, ast: 0.578, stl: 0.146, blk: -0.517, tpm: 2.132, fgImpact: 0.58, ftImpact: 0, to: 0.255 } },
          { name: "Kobe Sanders", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.56, zScores: { pts: -1.233, reb: -0.665, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.326, ftImpact: 0, to: 0.948 } },
          { name: "Keaton Wagler", min: 19, pts: 4, reb: 2, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -4.21, zScores: { pts: -0.77, reb: -0.665, ast: 0.578, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.589, ftImpact: 0.63, to: -1.133 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 105,
        players: [
          { name: "Draymond Green", min: 26, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -0.538, reb: 0.251, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: -0.525, ftImpact: 0, to: -1.827 } },
          { name: "Yaxel Lendeborg", min: 38, pts: 26, reb: 8, ast: 6, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 10, fga: 18, ftm: 3, fta: 4, composite: 3.61, zScores: { pts: 1.777, reb: 1.166, ast: 1.376, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: 1.287, ftImpact: -0.211, to: -1.827 } },
          { name: "Charles Bassey", min: 23, pts: 17, reb: 12, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 1.79, zScores: { pts: 0.735, reb: 2.387, ast: -1.017, stl: 0.146, blk: 0.646, tpm: -0.949, fgImpact: 1.812, ftImpact: -0.841, to: -1.133 } },
          { name: "De'Anthony Melton", min: 30, pts: 3, reb: 6, ast: 9, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: 2.53, zScores: { pts: -0.885, reb: 0.556, ast: 2.572, stl: 1.093, blk: 0.646, tpm: -0.179, fgImpact: -2.219, ftImpact: 0, to: 0.948 } },
          { name: "Brandin Podziemski", min: 34, pts: 24, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 9, fga: 15, ftm: 1, fta: 2, composite: 1.82, zScores: { pts: 1.546, reb: -0.665, ast: -0.22, stl: -0.8, blk: -0.517, tpm: 2.903, fgImpact: 1.549, ftImpact: -0.841, to: -1.133 } },
          { name: "Georges Niang", min: 20, pts: 9, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: -0.191, reb: -0.055, ast: -0.22, stl: 1.093, blk: -0.517, tpm: 1.362, fgImpact: -0.788, ftImpact: 0, to: 0.948 } },
          { name: "Gui Santos", min: 17, pts: 4, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -0.77, reb: -1.275, ast: -0.22, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 0.453, ftImpact: 0, to: 0.255 } },
          { name: "Al Horford", min: 16, pts: 2, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -1.001, reb: 0.861, ast: -0.619, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: -0.915, ftImpact: 0, to: 0.948 } },
          { name: "Gary Payton II", min: 12, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.001, reb: -0.97, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.263, ftImpact: 0, to: 0.948 } },
          { name: "Brandon Williams", min: 14, pts: 9, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -0.32, zScores: { pts: -0.191, reb: -0.36, ast: 0.977, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: -0.136, ftImpact: 0.63, to: 0.255 } },
          { name: "Will Richard", min: 9, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.885, reb: -0.665, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.179, fgImpact: 0.063, ftImpact: 0, to: 0.255 } }
        ]
      }
    },
      {
      id: "401910060",
      line: "Minnesota Timberwolves 116 @ Sacramento Kings 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 116,
        players: [
          { name: "Jaden McDaniels", min: 29, pts: 6, reb: 3, ast: 2, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 13, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -0.538, reb: -0.36, ast: -0.22, stl: 1.093, blk: 0.646, tpm: -0.949, fgImpact: -2.092, ftImpact: 0, to: -1.827 } },
          { name: "Jonathan Kuminga", min: 32, pts: 14, reb: 5, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 2.1, zScores: { pts: 0.388, reb: 0.251, ast: 0.179, stl: 0.146, blk: 0.646, tpm: 0.592, fgImpact: -0.987, ftImpact: 0.63, to: 0.255 } },
          { name: "Rudy Gobert", min: 26, pts: 15, reb: 11, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 8, composite: -0.8, zScores: { pts: 0.504, reb: 2.082, ast: -0.22, stl: -0.8, blk: 1.809, tpm: -0.949, fgImpact: 1.359, ftImpact: -4.835, to: 0.255 } },
          { name: "Ayo Dosunmu", min: 38, pts: 34, reb: 6, ast: 6, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 14, fga: 20, ftm: 2, fta: 2, composite: 11.73, zScores: { pts: 2.704, reb: 0.556, ast: 1.376, stl: 1.093, blk: -0.517, tpm: 2.132, fgImpact: 3.497, ftImpact: 0.63, to: 0.255 } },
          { name: "Terrence Shannon Jr.", min: 30, pts: 12, reb: 4, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.13, zScores: { pts: 0.157, reb: -0.055, ast: 0.578, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: 0.643, ftImpact: -0.841, to: 0.255 } },
          { name: "Trey Lyles", min: 21, pts: 9, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.01, zScores: { pts: -0.191, reb: 0.556, ast: -0.22, stl: -0.8, blk: 0.646, tpm: -0.179, fgImpact: 0.254, ftImpact: 0, to: 0.948 } },
          { name: "Joan Beringer", min: 22, pts: 4, reb: 6, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.33, zScores: { pts: -0.77, reb: 0.556, ast: -0.22, stl: 0.146, blk: 1.809, tpm: -0.949, fgImpact: 0.063, ftImpact: -0.526, to: -0.439 } },
          { name: "Bones Hyland", min: 24, pts: 15, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 0.93, zScores: { pts: 0.504, reb: -0.055, ast: 0.578, stl: -0.8, blk: -0.517, tpm: 1.362, fgImpact: -0.335, ftImpact: 0.63, to: -0.439 } },
          { name: "Zyon Pullin", min: 19, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -1.29, zScores: { pts: -0.422, reb: -0.055, ast: 0.179, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: 1.169, ftImpact: -0.841, to: 0.948 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 98,
        players: [
          { name: "Domantas Sabonis", min: 31, pts: 14, reb: 19, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 15, ftm: 6, fta: 6, composite: 1.81, zScores: { pts: 0.388, reb: 4.523, ast: 0.179, stl: 0.146, blk: -0.517, tpm: -0.949, fgImpact: -2.028, ftImpact: 1.89, to: -1.827 } },
          { name: "De'Andre Hunter", min: 30, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 14, ftm: 2, fta: 2, composite: -7.67, zScores: { pts: -0.77, reb: -0.36, ast: -0.619, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -3.849, ftImpact: 0.63, to: -0.439 } },
          { name: "Keegan Murray", min: 18, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 4, composite: -8.05, zScores: { pts: -1.001, reb: -0.665, ast: -1.017, stl: -0.8, blk: -0.517, tpm: -0.949, fgImpact: -0.978, ftImpact: -1.682, to: -0.439 } },
          { name: "Emanuel Sharp", min: 28, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.27, zScores: { pts: -0.191, reb: -0.665, ast: -0.22, stl: 0.146, blk: -0.517, tpm: 0.592, fgImpact: -0.136, ftImpact: -0.841, to: -0.439 } },
          { name: "Darius Acuff Jr.", min: 38, pts: 31, reb: 6, ast: 5, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 25, ftm: 7, fta: 7, composite: 3.96, zScores: { pts: 2.356, reb: 0.556, ast: 0.977, stl: -0.8, blk: -0.517, tpm: 0.592, fgImpact: -0.28, ftImpact: 2.205, to: -1.133 } },
          { name: "Leaky Black", min: 19, pts: 0, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: -1.233, reb: 0.251, ast: -0.619, stl: 0.146, blk: 0.646, tpm: -0.949, fgImpact: 0, ftImpact: 0, to: 0.948 } },
          { name: "Precious Achiuwa", min: 20, pts: 18, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 2.65, zScores: { pts: 0.851, reb: -0.055, ast: -0.619, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: 0.707, ftImpact: 0.419, to: 0.948 } },
          { name: "Dylan Cardwell", min: 16, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -1.001, reb: -0.055, ast: -1.017, stl: -0.8, blk: 0.646, tpm: -0.949, fgImpact: 0.063, ftImpact: 0, to: 0.255 } },
          { name: "Gabe Vincent", min: 13, pts: 3, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.885, reb: -0.97, ast: -1.017, stl: 1.093, blk: -0.517, tpm: -0.179, fgImpact: -0.915, ftImpact: 0, to: 0.948 } },
          { name: "Malik Monk", min: 27, pts: 15, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 1.32, zScores: { pts: 0.504, reb: -0.36, ast: -0.619, stl: 1.093, blk: -0.517, tpm: 1.362, fgImpact: -0.335, ftImpact: 0.63, to: -0.439 } }
        ]
      }
    }
    ]
  },
    "2026-11-30": {
    games: [
      {
      id: "401910061",
      line: "Washington Wizards 103 @ Charlotte Hornets 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 103,
        players: [
          { name: "Anthony Davis", min: 38, pts: 20, reb: 10, ast: 7, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 7, fga: 16, ftm: 6, fta: 6, composite: 9.44, zScores: { pts: 1.109, reb: 1.851, ast: 1.658, stl: -0.848, blk: 3.728, tpm: -0.852, fgImpact: -0.437, ftImpact: 2.257, to: 0.972 } },
          { name: "AJ Dybantsa", min: 33, pts: 17, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 14, ftm: 3, fta: 6, composite: -2.35, zScores: { pts: 0.753, reb: 0.617, ast: 0.53, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: -0.47, ftImpact: -2.242, to: -0.447 } },
          { name: "Kyshawn George", min: 33, pts: 13, reb: 4, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 0.48, zScores: { pts: 0.279, reb: 0, ast: 0.906, stl: 1.117, blk: -0.615, tpm: -0.242, fgImpact: 0.195, ftImpact: 0, to: -1.157 } },
          { name: "Alex Sarr", min: 21, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.196, reb: 0.309, ast: -0.973, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: 1.128, ftImpact: 0, to: 0.972 } },
          { name: "Trae Young", min: 31, pts: 26, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 5, fgm: 9, fga: 15, ftm: 3, fta: 5, composite: 6.27, zScores: { pts: 1.82, reb: -0.617, ast: 1.658, stl: 2.099, blk: -0.615, tpm: 2.196, fgImpact: 1.291, ftImpact: -1.119, to: -0.447 } },
          { name: "Khris Middleton", min: 16, pts: 6, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.552, reb: -0.926, ast: -0.973, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 0.398, ftImpact: 0, to: 0.972 } },
          { name: "Deandre Ayton", min: 10, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -0.789, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.73, ftImpact: 0, to: 0.262 } },
          { name: "Bilal Coulibaly", min: 26, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.89, zScores: { pts: -1.263, reb: -0.309, ast: -0.597, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.665, ftImpact: 0, to: 0.262 } },
          { name: "Will Riley", min: 16, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.58, zScores: { pts: -1.026, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.665, ftImpact: 0.752, to: 0.262 } },
          { name: "Tre Johnson", min: 15, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 3, composite: -2.04, zScores: { pts: -0.552, reb: -0.926, ast: -0.973, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: -0.965, ftImpact: 1.128, to: 0.972 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 115,
        players: [
          { name: "Moussa Diabate", min: 30, pts: 7, reb: 7, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 2.83, zScores: { pts: -0.433, reb: 0.926, ast: 1.282, stl: 1.117, blk: -0.615, tpm: -0.852, fgImpact: 0.763, ftImpact: 0.376, to: 0.262 } },
          { name: "Brandon Miller", min: 32, pts: 24, reb: 3, ast: 6, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 8, fga: 20, ftm: 6, fta: 8, composite: 3.8, zScores: { pts: 1.583, reb: -0.309, ast: 1.282, stl: 0.135, blk: 0.833, tpm: 0.367, fgImpact: -1.07, ftImpact: 0.01, to: 0.972 } },
          { name: "Naz Reid", min: 29, pts: 16, reb: 10, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 6, fta: 7, composite: 2.72, zScores: { pts: 0.634, reb: 1.851, ast: 0.53, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: -0.868, ftImpact: 1.133, to: -0.447 } },
          { name: "Grayson Allen", min: 26, pts: 11, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -1.19, zScores: { pts: 0.041, reb: -0.309, ast: 0.154, stl: -0.848, blk: -0.615, tpm: 0.977, fgImpact: -0.9, ftImpact: 0.752, to: -0.447 } },
          { name: "Coby White", min: 31, pts: 32, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 7, fgm: 11, fga: 20, ftm: 3, fta: 4, composite: 3.52, zScores: { pts: 2.532, reb: -0.617, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 3.415, fgImpact: 1.024, ftImpact: 0.005, to: -1.157 } },
          { name: "Grant Williams", min: 23, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -0.196, reb: 0, ast: -0.973, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: 0.796, ftImpact: 0, to: 0.972 } },
          { name: "Tidjane Salaun", min: 11, pts: 2, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -1.026, reb: 0.617, ast: -0.973, stl: -0.848, blk: 2.28, tpm: -0.852, fgImpact: 0.033, ftImpact: 0, to: 0.262 } },
          { name: "Ryan Kalkbrenner", min: 18, pts: 6, reb: 5, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.552, reb: 0.309, ast: 0.154, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: 0.43, ftImpact: 0, to: 0.972 } },
          { name: "Sion James", min: 17, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.49, zScores: { pts: -1.144, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.665, ftImpact: -0.747, to: 0.972 } },
          { name: "Christian Anderson", min: 23, pts: 7, reb: 3, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.433, reb: -0.309, ast: 1.282, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: 0.43, ftImpact: 0, to: 0.262 } }
        ]
      }
    },
      {
      id: "401910062",
      line: "Denver Nuggets 99 @ Detroit Pistons 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 99,
        players: [
          { name: "Cameron Johnson", min: 36, pts: 18, reb: 3, ast: 1, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 16, ftm: 5, fta: 6, composite: 1.37, zScores: { pts: 0.872, reb: -0.309, ast: -0.597, stl: 3.082, blk: -0.615, tpm: -0.242, fgImpact: -1.135, ftImpact: 0.757, to: -0.447 } },
          { name: "Trevon Brazile", min: 28, pts: 7, reb: 11, ast: 0, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.33, zScores: { pts: -0.433, reb: 2.16, ast: -0.973, stl: 0.135, blk: 2.28, tpm: -0.242, fgImpact: -0.568, ftImpact: 0, to: 0.972 } },
          { name: "Nikola Jokic", min: 36, pts: 28, reb: 18, ast: 5, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 11, fga: 18, ftm: 4, fta: 5, composite: 7.65, zScores: { pts: 2.057, reb: 4.319, ast: 0.906, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 1.689, ftImpact: 0.381, to: -2.576 } },
          { name: "Julian Strawther", min: 28, pts: 16, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: -0.71, zScores: { pts: 0.634, reb: -0.926, ast: 0.53, stl: -0.848, blk: -0.615, tpm: 1.586, fgImpact: 0.163, ftImpact: -1.495, to: 0.262 } },
          { name: "Ryan Nembhard", min: 35, pts: 9, reb: 3, ast: 8, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 4, fga: 12, ftm: 1, fta: 1, composite: -3.91, zScores: { pts: -0.196, reb: -0.309, ast: 2.034, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -1.2, ftImpact: 0.376, to: -3.285 } },
          { name: "Alpha Diallo", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.026, reb: -1.234, ast: -0.973, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.633, ftImpact: 0, to: 0.972 } },
          { name: "Marvin Bagley III", min: 27, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.08, zScores: { pts: -0.67, reb: 0.926, ast: -0.597, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.065, ftImpact: -0.747, to: 0.262 } },
          { name: "Zeke Nnaji", min: 3, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -1.263, reb: -1.234, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.972 } },
          { name: "DaRon Holmes II", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.972 } },
          { name: "Bryce Hopkins", min: 17, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.026, reb: -0.309, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.965, ftImpact: 0, to: 0.262 } },
          { name: "Cam Whitmore", min: 9, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 5, fta: 6, composite: -1.95, zScores: { pts: -0.077, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: 0.398, ftImpact: 0.757, to: 0.262 } },
          { name: "Tyus Jones", min: 11, pts: 2, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -1.026, reb: -1.234, ast: 0.154, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: 0.033, ftImpact: 0, to: 0.262 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 112,
        players: [
          { name: "Duncan Robinson", min: 21, pts: 6, reb: 2, ast: 2, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.552, reb: -0.617, ast: -0.221, stl: 1.117, blk: 0.833, tpm: 0.367, fgImpact: -1.266, ftImpact: 0, to: -1.157 } },
          { name: "John Collins", min: 30, pts: 33, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 12, fga: 17, ftm: 3, fta: 5, composite: 4.55, zScores: { pts: 2.65, reb: 0, ast: -0.597, stl: -0.848, blk: -0.615, tpm: 2.806, fgImpact: 2.719, ftImpact: -1.119, to: -0.447 } },
          { name: "Isaiah Joe", min: 31, pts: 18, reb: 8, ast: 10, stl: 3, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 11.74, zScores: { pts: 0.872, reb: 1.234, ast: 2.786, stl: 2.099, blk: 2.28, tpm: 1.586, fgImpact: -0.137, ftImpact: 0.752, to: 0.262 } },
          { name: "Ausar Thompson", min: 29, pts: 10, reb: 3, ast: 6, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 3.15, zScores: { pts: -0.077, reb: -0.309, ast: 1.282, stl: 1.117, blk: 0.833, tpm: -0.852, fgImpact: 0.098, ftImpact: 1.505, to: -0.447 } },
          { name: "Daniss Jenkins", min: 33, pts: 4, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.789, reb: 0, ast: -0.221, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.933, ftImpact: 0, to: -0.447 } },
          { name: "Tolu Smith", min: 18, pts: 10, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: 1.35, zScores: { pts: -0.077, reb: 1.234, ast: -0.597, stl: 0.135, blk: 2.28, tpm: -0.852, fgImpact: 0.463, ftImpact: -1.495, to: 0.262 } },
          { name: "Ronald Holland II", min: 22, pts: 3, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.02, zScores: { pts: -0.907, reb: -0.617, ast: 1.282, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.965, ftImpact: -0.747, to: 0.262 } },
          { name: "Javonte Green", min: 20, pts: 14, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: 0.397, reb: -0.309, ast: -0.597, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: -0.137, ftImpact: 0, to: 0.262 } },
          { name: "Elijah Harkless", min: 16, pts: 3, reb: 3, ast: 6, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: -0.907, reb: -0.309, ast: 1.282, stl: 1.117, blk: -0.615, tpm: -0.242, fgImpact: -0.3, ftImpact: 0, to: -0.447 } },
          { name: "Chaz Lanier", min: 20, pts: 11, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: 0.041, reb: -1.234, ast: -0.597, stl: 0.135, blk: -0.615, tpm: 0.977, fgImpact: 0.13, ftImpact: 0, to: 0.972 } }
        ]
      }
    },
      {
      id: "401910063",
      line: "Oklahoma City Thunder 109 @ Brooklyn Nets 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 109,
        players: [
          { name: "Isaiah Hartenstein", min: 33, pts: 6, reb: 13, ast: 1, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2, zScores: { pts: -0.552, reb: 2.777, ast: -0.597, stl: 1.117, blk: 0.833, tpm: -0.852, fgImpact: 0.43, ftImpact: 0, to: -1.157 } },
          { name: "Shai Gilgeous-Alexander", min: 36, pts: 31, reb: 6, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 13, fga: 27, ftm: 3, fta: 3, composite: 4.26, zScores: { pts: 2.413, reb: 0.617, ast: 1.282, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: 0.091, ftImpact: 1.128, to: -1.157 } },
          { name: "Micah Peavy", min: 15, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.263, reb: -0.926, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.998, ftImpact: 0, to: 0.972 } },
          { name: "Ajay Mitchell", min: 35, pts: 16, reb: 6, ast: 7, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 7, fga: 14, ftm: 1, fta: 1, composite: 2.37, zScores: { pts: 0.634, reb: 0.617, ast: 1.658, stl: 0.135, blk: 0.833, tpm: -0.242, fgImpact: 0.228, ftImpact: 0.376, to: -1.866 } },
          { name: "Bennett Stirtz", min: 27, pts: 9, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: -0.196, reb: -0.617, ast: 0.154, stl: 1.117, blk: -0.615, tpm: 0.977, fgImpact: 0.098, ftImpact: 0, to: 0.972 } },
          { name: "Brooks Barnhizer", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.24, zScores: { pts: -1.263, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.262 } },
          { name: "Alex Caruso", min: 25, pts: 16, reb: 3, ast: 0, stl: 3, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 5.07, zScores: { pts: 0.634, reb: -0.309, ast: -0.973, stl: 2.099, blk: 0.833, tpm: 0.977, fgImpact: 0.828, ftImpact: 0.005, to: 0.972 } },
          { name: "Kenrich Williams", min: 21, pts: 9, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.196, reb: 0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: -0.535, ftImpact: 0, to: 0.262 } },
          { name: "Jared McCain", min: 25, pts: 20, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 1.37, zScores: { pts: 1.109, reb: -0.309, ast: -0.597, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: 1.291, ftImpact: 0, to: 0.972 } },
          { name: "Nique Clifford", min: 17, pts: 2, reb: 6, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.59, zScores: { pts: -1.026, reb: 0.617, ast: -0.973, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: -0.3, ftImpact: 0, to: 0.972 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 101,
        players: [
          { name: "Julius Randle", min: 35, pts: 20, reb: 5, ast: 4, stl: 2, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 15, ftm: 4, fta: 6, composite: 0.63, zScores: { pts: 1.109, reb: 0.309, ast: 0.53, stl: 1.117, blk: -0.615, tpm: 1.586, fgImpact: -0.803, ftImpact: -0.742, to: -1.866 } },
          { name: "Michael Porter Jr.", min: 38, pts: 24, reb: 8, ast: 5, stl: 1, blk: 0, to: 3, tpm: 6, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 5.19, zScores: { pts: 1.583, reb: 1.234, ast: 0.906, stl: 0.135, blk: -0.615, tpm: 2.806, fgImpact: 0.293, ftImpact: 0, to: -1.157 } },
          { name: "Danny Wolf", min: 25, pts: 3, reb: 6, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.907, reb: 0.617, ast: -0.221, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: 0.033, ftImpact: 0, to: -0.447 } },
          { name: "Day'Ron Sharpe", min: 28, pts: 15, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 3.27, zScores: { pts: 0.516, reb: 0.617, ast: -0.973, stl: -0.848, blk: 2.28, tpm: -0.852, fgImpact: 1.891, ftImpact: 0.376, to: 0.262 } },
          { name: "Mikel Brown Jr.", min: 31, pts: 9, reb: 2, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.196, reb: -0.617, ast: 1.282, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: -1.533, ftImpact: 0, to: 0.262 } },
          { name: "Grant Nelson", min: 21, pts: 2, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -1.026, reb: 0.309, ast: -0.221, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: -0.665, ftImpact: 0.752, to: -0.447 } },
          { name: "Noah Clowney", min: 21, pts: 15, reb: 2, ast: 2, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 0.88, zScores: { pts: 0.516, reb: -0.617, ast: -0.221, stl: -0.848, blk: 0.833, tpm: 1.586, fgImpact: 0.828, ftImpact: -0.747, to: -0.447 } },
          { name: "Keon Ellis", min: 21, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.48, zScores: { pts: -0.789, reb: -0.926, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: -0.965, ftImpact: -0.747, to: 0.262 } },
          { name: "Egor Demin", min: 20, pts: 9, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.66, zScores: { pts: -0.196, reb: -0.617, ast: 0.154, stl: 1.117, blk: -0.615, tpm: -0.242, fgImpact: -0.568, ftImpact: 0.752, to: -0.447 } }
        ]
      }
    },
      {
      id: "401910064",
      line: "Los Angeles Lakers 105 @ Houston Rockets 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 105,
        players: [
          { name: "Jake LaRavia", min: 25, pts: 5, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.03, zScores: { pts: -0.67, reb: 0.926, ast: -0.221, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: -0.6, ftImpact: 0, to: 0.262 } },
          { name: "Walker Kessler", min: 32, pts: 10, reb: 12, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.17, zScores: { pts: -0.077, reb: 2.468, ast: -0.597, stl: -0.848, blk: 2.28, tpm: -0.852, fgImpact: 0.828, ftImpact: 0, to: 0.972 } },
          { name: "Matisse Thybulle", min: 22, pts: 14, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: 0.397, reb: 0, ast: -0.973, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 1.526, ftImpact: 0, to: 0.262 } },
          { name: "Luka Doncic", min: 37, pts: 26, reb: 1, ast: 9, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 9, fga: 26, ftm: 6, fta: 6, composite: 0.5, zScores: { pts: 1.82, reb: -0.926, ast: 2.41, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: -2.368, ftImpact: 2.257, to: -2.576 } },
          { name: "Austin Reaves", min: 40, pts: 18, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 19, ftm: 3, fta: 3, composite: -1.06, zScores: { pts: 0.872, reb: -1.234, ast: 0.53, stl: -0.848, blk: -0.615, tpm: 0.977, fgImpact: -2.133, ftImpact: 1.128, to: 0.262 } },
          { name: "Jarred Vanderbilt", min: 8, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -1.263, reb: -0.309, ast: -0.973, stl: 1.117, blk: -0.615, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.972 } },
          { name: "Sandro Mamukelashvili", min: 28, pts: 17, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 2.96, zScores: { pts: 0.753, reb: 0.617, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 2.196, fgImpact: 1.526, ftImpact: 0, to: -0.447 } },
          { name: "Ziaire Williams", min: 17, pts: 7, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.58, zScores: { pts: -0.433, reb: 0.309, ast: -0.973, stl: 1.117, blk: -0.615, tpm: -0.242, fgImpact: 0.398, ftImpact: 0.752, to: 0.262 } },
          { name: "Collin Sexton", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -6.72, zScores: { pts: -1.026, reb: -0.617, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.633, ftImpact: 0, to: -1.157 } },
          { name: "Quentin Grimes", min: 22, pts: 6, reb: 1, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -1.86, zScores: { pts: -0.552, reb: -0.926, ast: 0.53, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: -1.631, ftImpact: 0.005, to: 0.972 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 110,
        players: [
          { name: "Kevin Durant", min: 32, pts: 15, reb: 4, ast: 0, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: -0.25, zScores: { pts: 0.516, reb: 0, ast: -0.973, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 1.494, ftImpact: 1.128, to: -3.285 } },
          { name: "Jabari Smith Jr.", min: 36, pts: 18, reb: 11, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 6.03, zScores: { pts: 0.872, reb: 2.16, ast: -0.221, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: 0.861, ftImpact: 1.505, to: 0.972 } },
          { name: "Alperen Sengun", min: 36, pts: 27, reb: 3, ast: 8, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 10, fga: 14, ftm: 6, fta: 8, composite: 7.72, zScores: { pts: 1.939, reb: -0.309, ast: 2.034, stl: 0.135, blk: 2.28, tpm: -0.242, fgImpact: 2.322, ftImpact: 0.01, to: -0.447 } },
          { name: "Fred VanVleet", min: 32, pts: 9, reb: 1, ast: 10, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 1.95, zScores: { pts: -0.196, reb: -0.926, ast: 2.786, stl: 0.135, blk: 0.833, tpm: 0.367, fgImpact: -0.568, ftImpact: -0.747, to: 0.262 } },
          { name: "Amen Thompson", min: 39, pts: 22, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 13, ftm: 2, fta: 3, composite: 2.49, zScores: { pts: 1.346, reb: 0.617, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: 1.956, ftImpact: -0.371, to: 0.262 } },
          { name: "Tari Eason", min: 14, pts: 2, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -1.026, reb: 0, ast: -0.221, stl: -0.848, blk: 0.833, tpm: -0.852, fgImpact: -0.633, ftImpact: 0, to: 0.262 } },
          { name: "Clint Capela", min: 12, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.72, zScores: { pts: -1.026, reb: 0, ast: -0.597, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.365, ftImpact: -1.123, to: 0.972 } },
          { name: "Marcus Smart", min: 25, pts: 2, reb: 1, ast: 5, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 10, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.026, reb: -0.926, ast: 0.906, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: -2.629, ftImpact: 0, to: -1.157 } },
          { name: "Reed Sheppard", min: 16, pts: 13, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 1.85, zScores: { pts: 0.279, reb: -0.926, ast: -0.973, stl: 0.135, blk: 0.833, tpm: 0.977, fgImpact: -0.202, ftImpact: 0.752, to: 0.972 } }
        ]
      }
    },
      {
      id: "401910065",
      line: "Boston Celtics 125 @ Dallas Mavericks 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 125,
        players: [
          { name: "Jayson Tatum", min: 33, pts: 22, reb: 7, ast: 10, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 19, ftm: 6, fta: 10, composite: 1.37, zScores: { pts: 1.346, reb: 0.926, ast: 2.786, stl: 2.099, blk: -0.615, tpm: 0.367, fgImpact: -1.436, ftImpact: -2.237, to: -1.866 } },
          { name: "Neemias Queta", min: 21, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: -3.78, zScores: { pts: 0.16, reb: 0, ast: -0.221, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.828, ftImpact: -0.371, to: -1.866 } },
          { name: "Derrick White", min: 28, pts: 12, reb: 1, ast: 8, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 0.21, zScores: { pts: 0.16, reb: -0.926, ast: 2.034, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: -0.503, ftImpact: 0, to: -0.447 } },
          { name: "Baylor Scheierman", min: 21, pts: 19, reb: 6, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 5.16, zScores: { pts: 0.99, reb: 0.617, ast: 0.154, stl: 1.117, blk: -0.615, tpm: 0.977, fgImpact: 0.861, ftImpact: 1.505, to: -0.447 } },
          { name: "Jordan Walsh", min: 17, pts: 17, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 7, ftm: 1, fta: 2, composite: 2.14, zScores: { pts: 0.753, reb: -0.309, ast: -0.973, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: 2.557, ftImpact: -0.747, to: 0.972 } },
          { name: "Sam Hauser", min: 14, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.552, reb: -0.309, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: 0.065, ftImpact: 0, to: 0.262 } },
          { name: "Luka Garza", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.026, reb: -0.926, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.3, ftImpact: 0, to: 0.972 } },
          { name: "Mitchell Robinson", min: 20, pts: 5, reb: 8, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 6, composite: -3.37, zScores: { pts: -0.67, reb: 1.234, ast: -0.973, stl: -0.848, blk: 2.28, tpm: -0.852, fgImpact: 0.73, ftImpact: -5.241, to: 0.972 } },
          { name: "Mike Conley", min: 11, pts: 5, reb: 0, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.68, zScores: { pts: -0.67, reb: -1.234, ast: 0.906, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: 0.065, ftImpact: 0, to: 0.972 } },
          { name: "Payton Pritchard", min: 27, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: -0.6, zScores: { pts: 0.753, reb: -0.926, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 1.586, fgImpact: 0.861, ftImpact: -0.747, to: -0.447 } },
          { name: "Ron Harper Jr.", min: 11, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.026, reb: -1.234, ast: -0.973, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: 0.033, ftImpact: 0, to: 0.262 } },
          { name: "Hugo Gonzalez", min: 30, pts: 6, reb: 7, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.8, zScores: { pts: -0.552, reb: 0.926, ast: 0.53, stl: 0.135, blk: -0.615, tpm: -0.242, fgImpact: 0.398, ftImpact: -0.747, to: 0.972 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 101,
        players: [
          { name: "Daniel Gafford", min: 18, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -4.94, zScores: { pts: -1.026, reb: -0.926, ast: 0.154, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.033, ftImpact: -1.123, to: 0.262 } },
          { name: "Cooper Flagg", min: 31, pts: 17, reb: 7, ast: 5, stl: 4, blk: 2, to: 4, tpm: 2, fgm: 5, fga: 13, ftm: 5, fta: 5, composite: 7.49, zScores: { pts: 0.753, reb: 0.926, ast: 0.906, stl: 3.082, blk: 2.28, tpm: 0.367, fgImpact: -0.835, ftImpact: 1.881, to: -1.866 } },
          { name: "Zaccharie Risacher", min: 25, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.907, reb: -0.617, ast: -0.597, stl: 1.117, blk: -0.615, tpm: -0.242, fgImpact: -1.298, ftImpact: 0, to: -0.447 } },
          { name: "Kyrie Irving", min: 29, pts: 15, reb: 2, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 11, ftm: 8, fta: 9, composite: 0.04, zScores: { pts: 0.516, reb: -0.617, ast: 0.53, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: -1.566, ftImpact: 1.886, to: -0.447 } },
          { name: "Max Christie", min: 22, pts: 17, reb: 4, ast: 1, stl: 0, blk: 2, to: 2, tpm: 5, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 5.25, zScores: { pts: 0.753, reb: 0, ast: -0.597, stl: -0.848, blk: 2.28, tpm: 2.196, fgImpact: 1.161, ftImpact: 0.752, to: -0.447 } },
          { name: "P.J. Washington", min: 21, pts: 11, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: 0.041, reb: 0.926, ast: -0.221, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: 0.163, ftImpact: 0, to: -0.447 } },
          { name: "Naji Marshall", min: 20, pts: 9, reb: 1, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -2.19, zScores: { pts: -0.196, reb: -0.926, ast: -0.973, stl: 2.099, blk: -0.615, tpm: -0.852, fgImpact: 0.463, ftImpact: -0.747, to: -0.447 } },
          { name: "Santi Aldama", min: 22, pts: 17, reb: 4, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 4.83, zScores: { pts: 0.753, reb: 0, ast: -0.973, stl: 1.117, blk: 0.833, tpm: -0.242, fgImpact: 0.828, ftImpact: 2.257, to: 0.262 } },
          { name: "Morez Johnson Jr.", min: 23, pts: 8, reb: 4, ast: 2, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.314, reb: 0, ast: -0.221, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: 0.796, ftImpact: 0, to: -1.866 } },
          { name: "Moussa Cisse", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: 0.833, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.972 } },
          { name: "Marcus Sasser", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.972 } },
          { name: "Walter Clayton Jr.", min: 18, pts: 2, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.026, reb: -0.617, ast: 0.53, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.633, ftImpact: 0, to: -0.447 } },
          { name: "Jett Howard", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.262 } }
        ]
      }
    },
      {
      id: "401910066",
      line: "San Antonio Spurs 125 @ Milwaukee Bucks 132 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 125,
        players: [
          { name: "Julian Champagnie", min: 35, pts: 27, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 7, fgm: 8, fga: 14, ftm: 4, fta: 4, composite: 6.71, zScores: { pts: 1.939, reb: 0.309, ast: 0.53, stl: -0.848, blk: -0.615, tpm: 3.415, fgImpact: 0.926, ftImpact: 1.505, to: -0.447 } },
          { name: "Luke Kornet", min: 23, pts: 5, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.44, zScores: { pts: -0.67, reb: -0.309, ast: -0.221, stl: -0.848, blk: 0.833, tpm: -0.852, fgImpact: 0.398, ftImpact: -0.747, to: 0.972 } },
          { name: "De'Aaron Fox", min: 34, pts: 17, reb: 4, ast: 5, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 21, ftm: 2, fta: 2, composite: -0.39, zScores: { pts: 0.753, reb: 0, ast: 0.906, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: -2.101, ftImpact: 0.752, to: -0.447 } },
          { name: "Devin Vassell", min: 36, pts: 17, reb: 4, ast: 9, stl: 6, blk: 2, to: 1, tpm: 5, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 13.53, zScores: { pts: 0.753, reb: 0, ast: 2.41, stl: 5.047, blk: 2.28, tpm: 2.196, fgImpact: -0.17, ftImpact: 0.752, to: 0.262 } },
          { name: "Stephon Castle", min: 36, pts: 27, reb: 11, ast: 8, stl: 1, blk: 2, to: 4, tpm: 5, fgm: 10, fga: 22, ftm: 2, fta: 3, composite: 8.17, zScores: { pts: 1.939, reb: 2.16, ast: 2.034, stl: 0.135, blk: 2.28, tpm: 2.196, fgImpact: -0.34, ftImpact: -0.371, to: -1.866 } },
          { name: "Harrison Barnes", min: 12, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 4, composite: -5.06, zScores: { pts: -0.789, reb: -0.309, ast: -0.597, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: 0.365, ftImpact: -2.994, to: 0.972 } },
          { name: "Keldon Johnson", min: 21, pts: 16, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 4, fta: 4, composite: 1.62, zScores: { pts: 0.634, reb: 0, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: -0.17, ftImpact: 1.505, to: 0.972 } },
          { name: "Carter Bryant", min: 23, pts: 12, reb: 5, ast: 1, stl: 1, blk: 2, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.53, zScores: { pts: 0.16, reb: 0.309, ast: -0.597, stl: 0.135, blk: 2.28, tpm: 0.977, fgImpact: 0.463, ftImpact: -0.747, to: -0.447 } },
          { name: "Tarris Reed Jr.", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.263, reb: -0.309, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.972 } },
          { name: "Jordan McLaughlin", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.17, zScores: { pts: -1.263, reb: -0.926, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.665, ftImpact: 0, to: 0.972 } },
          { name: "Ja'Kobi Gillespie", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.972 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 132,
        players: [
          { name: "Kyle Kuzma", min: 26, pts: 18, reb: 9, ast: 2, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 8, fga: 16, ftm: 0, fta: 2, composite: -0.6, zScores: { pts: 0.872, reb: 1.543, ast: -0.221, stl: -0.848, blk: 0.833, tpm: 0.367, fgImpact: 0.26, ftImpact: -2.247, to: -1.157 } },
          { name: "Nate Ament", min: 16, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -1.263, reb: -0.617, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.972 } },
          { name: "Kel'el Ware", min: 29, pts: 20, reb: 11, ast: 5, stl: 2, blk: 2, to: 0, tpm: 2, fgm: 7, fga: 13, ftm: 4, fta: 4, composite: 10.98, zScores: { pts: 1.109, reb: 2.16, ast: 0.906, stl: 1.117, blk: 2.28, tpm: 0.367, fgImpact: 0.561, ftImpact: 1.505, to: 0.972 } },
          { name: "Tyler Herro", min: 32, pts: 19, reb: 4, ast: 6, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 7, fga: 13, ftm: 3, fta: 3, composite: 2.26, zScores: { pts: 0.99, reb: 0, ast: 1.282, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 0.561, ftImpact: 1.128, to: -2.576 } },
          { name: "Ryan Rollins", min: 34, pts: 21, reb: 7, ast: 8, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 18, ftm: 0, fta: 0, composite: 5.76, zScores: { pts: 1.227, reb: 0.926, ast: 2.034, stl: 0.135, blk: -0.615, tpm: 2.196, fgImpact: -0.405, ftImpact: 0, to: 0.262 } },
          { name: "Pete Nance", min: 19, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.93, zScores: { pts: -0.433, reb: 0.309, ast: 0.154, stl: -0.848, blk: -0.615, tpm: -0.242, fgImpact: -0.268, ftImpact: 0.752, to: 0.262 } },
          { name: "Ousmane Dieng", min: 31, pts: 17, reb: 7, ast: 7, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 3.46, zScores: { pts: 0.753, reb: 0.926, ast: 1.658, stl: 0.135, blk: -0.615, tpm: 0.977, fgImpact: 0.861, ftImpact: -1.495, to: 0.262 } },
          { name: "Caris LeVert", min: 16, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.552, reb: -0.926, ast: -0.597, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 1.096, ftImpact: 0, to: 0.972 } },
          { name: "AJ Green", min: 23, pts: 17, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.79, zScores: { pts: 0.753, reb: -0.309, ast: -0.221, stl: -0.848, blk: -0.615, tpm: 2.196, fgImpact: 0.861, ftImpact: 0, to: 0.972 } },
          { name: "Brayden Burries", min: 15, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.34, zScores: { pts: -0.433, reb: 0.309, ast: 0.154, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.43, ftImpact: -0.747, to: 0.262 } }
        ]
      }
    },
      {
      id: "401910067",
      line: "New Orleans Pelicans 113 @ Sacramento Kings 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 113,
        players: [
          { name: "Zion Williamson", min: 38, pts: 34, reb: 12, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 14, fga: 19, ftm: 4, fta: 8, composite: 6.04, zScores: { pts: 2.769, reb: 2.468, ast: 0.906, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: 3.45, ftImpact: -2.989, to: -0.447 } },
          { name: "Trendon Watford", min: 22, pts: 7, reb: 6, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: 2.2, zScores: { pts: -0.433, reb: 0.617, ast: -0.221, stl: 0.135, blk: 0.833, tpm: -0.242, fgImpact: -0.965, ftImpact: 1.505, to: 0.972 } },
          { name: "DeAndre Jordan", min: 26, pts: 3, reb: 11, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.09, zScores: { pts: -0.907, reb: 2.16, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: 0.365, ftImpact: -0.747, to: 0.972 } },
          { name: "Bryce McGowens", min: 34, pts: 18, reb: 2, ast: 2, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 2.38, zScores: { pts: 0.872, reb: -0.617, ast: -0.221, stl: -0.848, blk: 0.833, tpm: 1.586, fgImpact: 1.226, ftImpact: 0, to: -0.447 } },
          { name: "Jeremiah Fears", min: 37, pts: 21, reb: 3, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 17, ftm: 9, fta: 12, composite: -2.72, zScores: { pts: 1.227, reb: -0.309, ast: 1.282, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -1.468, ftImpact: 0.015, to: -1.157 } },
          { name: "Saddiq Bey", min: 29, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 12, ftm: 4, fta: 4, composite: -2.35, zScores: { pts: 0.16, reb: -0.309, ast: -0.973, stl: -0.848, blk: -0.615, tpm: 0.367, fgImpact: -1.898, ftImpact: 1.505, to: 0.262 } },
          { name: "Karlo Matkovic", min: 10, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.18, zScores: { pts: -1.144, reb: -0.309, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.665, ftImpact: -0.747, to: 0.972 } },
          { name: "Derik Queen", min: 19, pts: 7, reb: 4, ast: 3, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -1.02, zScores: { pts: -0.433, reb: 0, ast: 0.154, stl: 0.135, blk: 0.833, tpm: -0.242, fgImpact: 0.065, ftImpact: -0.371, to: -1.157 } },
          { name: "Jordan Poole", min: 19, pts: 10, reb: 2, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -2.33, zScores: { pts: -0.077, reb: -0.617, ast: 0.154, stl: 0.135, blk: -0.615, tpm: 0.367, fgImpact: -0.568, ftImpact: 0.752, to: -1.866 } },
          { name: "Bennedict Mathurin", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.263, reb: -1.234, ast: -0.973, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: -0.333, ftImpact: 0, to: 0.972 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 105,
        players: [
          { name: "Domantas Sabonis", min: 16, pts: 6, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -1.08, zScores: { pts: -0.552, reb: 0.926, ast: -0.221, stl: -0.848, blk: -0.615, tpm: -0.852, fgImpact: 0.065, ftImpact: 0.752, to: 0.262 } },
          { name: "De'Andre Hunter", min: 36, pts: 7, reb: 1, ast: 3, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 6, composite: -6.99, zScores: { pts: -0.433, reb: -0.926, ast: 0.154, stl: 2.099, blk: -0.615, tpm: -0.852, fgImpact: -1.598, ftImpact: -2.242, to: -2.576 } },
          { name: "Precious Achiuwa", min: 35, pts: 14, reb: 8, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 13, ftm: 6, fta: 8, composite: 0.28, zScores: { pts: 0.397, reb: 1.234, ast: 0.53, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -1.533, ftImpact: 0.01, to: 0.972 } },
          { name: "Keegan Murray", min: 34, pts: 14, reb: 7, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: -0.48, zScores: { pts: 0.397, reb: 0.926, ast: -0.597, stl: -0.848, blk: 0.833, tpm: -0.242, fgImpact: -0.503, ftImpact: 0.005, to: -0.447 } },
          { name: "Darius Acuff Jr.", min: 40, pts: 32, reb: 2, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 14, fga: 25, ftm: 2, fta: 2, composite: 6.2, zScores: { pts: 2.532, reb: -0.617, ast: 1.658, stl: 1.117, blk: -0.615, tpm: 0.367, fgImpact: 1.454, ftImpact: 0.752, to: -0.447 } },
          { name: "Leaky Black", min: 9, pts: 2, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -1.026, reb: -0.617, ast: -0.597, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: -0.3, ftImpact: 0, to: 0.972 } },
          { name: "Dylan Cardwell", min: 30, pts: 10, reb: 10, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 1, composite: 2.59, zScores: { pts: -0.077, reb: 1.851, ast: -0.973, stl: 0.135, blk: 0.833, tpm: -0.852, fgImpact: 1.826, ftImpact: -1.123, to: 0.972 } },
          { name: "Gabe Vincent", min: 14, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: -1.46, zScores: { pts: 0.16, reb: -0.926, ast: -0.973, stl: -0.848, blk: -0.615, tpm: 0.977, fgImpact: 0.13, ftImpact: 0.376, to: 0.262 } },
          { name: "Daeqwon Plowden", min: 14, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -1.026, reb: -0.926, ast: -0.597, stl: 0.135, blk: -0.615, tpm: -0.852, fgImpact: -0.965, ftImpact: 0, to: 0.972 } },
          { name: "Emanuel Sharp", min: 12, pts: 6, reb: 0, ast: 0, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: -0.552, reb: -1.234, ast: -0.973, stl: 1.117, blk: 0.833, tpm: 0.367, fgImpact: 0.398, ftImpact: 0, to: 0.262 } }
        ]
      }
    }
    ]
  },
    "2026-12-01": {
    games: [
      {
      id: "401910068",
      line: "Indiana Pacers 124 @ Cleveland Cavaliers 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 124,
        players: [
          { name: "Pascal Siakam", min: 33, pts: 38, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 17, fga: 23, ftm: 1, fta: 1, composite: 8.67, zScores: { pts: 3.254, reb: -0.75, ast: 0.506, stl: 0.16, blk: -0.65, tpm: 1.241, fgImpact: 4.229, ftImpact: 0.385, to: 0.299 } },
          { name: "Ivica Zubac", min: 30, pts: 5, reb: 11, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -5.46, zScores: { pts: -0.722, reb: 2.214, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.272, ftImpact: -1.991, to: -1.737 } },
          { name: "Andrew Nembhard", min: 27, pts: 5, reb: 2, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.722, reb: -0.75, ast: 0.885, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: 0.089, ftImpact: 0, to: -0.38 } },
          { name: "Aaron Nesmith", min: 34, pts: 6, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 4, composite: -3.67, zScores: { pts: -0.602, reb: 0.238, ast: -0.632, stl: 1.14, blk: -0.65, tpm: -0.153, fgImpact: -0.543, ftImpact: -2.761, to: 0.299 } },
          { name: "Tyrese Haliburton", min: 16, pts: 12, reb: 2, ast: 6, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 5, composite: 1, zScores: { pts: 0.121, reb: -0.75, ast: 1.264, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: -0.183, ftImpact: 0.492, to: 0.977 } },
          { name: "Larry Nance Jr.", min: 15, pts: 11, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.18, zScores: { pts: 0.001, reb: 0.568, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 0.493, ftImpact: 0.77, to: 0.977 } },
          { name: "Obi Toppin", min: 18, pts: 8, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: -0.361, reb: -0.42, ast: -1.011, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: -0.499, ftImpact: 0.77, to: 0.299 } },
          { name: "T.J. McConnell", min: 18, pts: 14, reb: 3, ast: 6, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 4.16, zScores: { pts: 0.362, reb: -0.42, ast: 1.264, stl: 1.14, blk: 0.746, tpm: -0.85, fgImpact: 0.942, ftImpact: 0, to: 0.977 } },
          { name: "Kelly Oubre Jr.", min: 31, pts: 17, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 5.17, zScores: { pts: 0.724, reb: -0.091, ast: -0.253, stl: 0.16, blk: 0.746, tpm: 1.241, fgImpact: 0.898, ftImpact: 0.77, to: 0.977 } },
          { name: "Quenton Jackson", min: 17, pts: 8, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: -0.361, reb: -1.079, ast: -1.011, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: 0.177, ftImpact: 0, to: 0.977 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 107,
        players: [
          { name: "Jarrett Allen", min: 32, pts: 9, reb: 12, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: 0.25, zScores: { pts: -0.24, reb: 2.544, ast: 0.126, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: 0.133, ftImpact: -1.991, to: -0.38 } },
          { name: "Donovan Mitchell", min: 36, pts: 27, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 11, fga: 25, ftm: 4, fta: 5, composite: -0.02, zScores: { pts: 1.929, reb: -1.079, ast: 0.126, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: -0.461, ftImpact: 0.492, to: -0.38 } },
          { name: "Sam Merrill", min: 29, pts: 20, reb: 5, ast: 3, stl: 0, blk: 1, to: 0, tpm: 6, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 6.63, zScores: { pts: 1.085, reb: 0.238, ast: 0.126, stl: -0.819, blk: 0.746, tpm: 3.332, fgImpact: 0.942, ftImpact: 0, to: 0.977 } },
          { name: "Peyton Watson", min: 28, pts: 17, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 10, ftm: 2, fta: 4, composite: -1.66, zScores: { pts: 0.724, reb: -0.75, ast: 0.126, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 1.574, ftImpact: -1.327, to: -0.38 } },
          { name: "Jaylon Tyson", min: 31, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: -0.12, reb: 0.568, ast: -0.253, stl: 0.16, blk: -0.65, tpm: 0.544, fgImpact: 0.177, ftImpact: 0, to: -0.38 } },
          { name: "Mario Hezonja", min: 15, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.481, reb: -0.091, ast: -0.253, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 0.449, ftImpact: 0, to: 0.299 } },
          { name: "Thomas Bryant", min: 16, pts: 4, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 4, composite: -3.87, zScores: { pts: -0.843, reb: 0.897, ast: -1.011, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -1.22, ftImpact: -1.327, to: 0.977 } },
          { name: "Craig Porter Jr.", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.79, zScores: { pts: -1.325, reb: -0.75, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: 0, ftImpact: 0, to: -0.38 } },
          { name: "Tyrese Proctor", min: 19, pts: 2, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.084, reb: -1.079, ast: 0.126, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -1.852, ftImpact: 0, to: 0.299 } },
          { name: "Meleek Thomas", min: 26, pts: 11, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: 0.001, reb: -0.75, ast: 0.506, stl: 1.14, blk: -0.65, tpm: 1.241, fgImpact: -0.455, ftImpact: 0, to: -1.059 } }
        ]
      }
    },
      {
      id: "401910069",
      line: "Memphis Grizzlies 97 @ Philadelphia 76ers 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 97,
        players: [
          { name: "Kris Murray", min: 30, pts: 7, reb: 7, ast: 3, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: 2.65, zScores: { pts: -0.481, reb: 0.897, ast: 0.126, stl: 1.14, blk: 0.746, tpm: -0.153, fgImpact: 0.449, ftImpact: -1.049, to: 0.977 } },
          { name: "Cedric Coward", min: 29, pts: 24, reb: 3, ast: 4, stl: 0, blk: 2, to: 3, tpm: 4, fgm: 9, fga: 17, ftm: 2, fta: 2, composite: 5.34, zScores: { pts: 1.567, reb: -0.42, ast: 0.506, stl: -0.819, blk: 2.143, tpm: 1.938, fgImpact: 0.715, ftImpact: 0.77, to: -1.059 } },
          { name: "Jaylen Wells", min: 27, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.722, reb: -0.091, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.227, ftImpact: 0, to: 0.977 } },
          { name: "Isaiah Stewart", min: 23, pts: 9, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.24, reb: 0.897, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.771, ftImpact: 0, to: 0.299 } },
          { name: "Ty Jerome", min: 27, pts: 12, reb: 4, ast: 4, stl: 3, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 14, ftm: 2, fta: 3, composite: -0.51, zScores: { pts: 0.121, reb: -0.091, ast: 0.506, stl: 2.119, blk: 0.746, tpm: -0.85, fgImpact: -1.042, ftImpact: -0.279, to: -1.737 } },
          { name: "Olivier-Maxence Prosper", min: 12, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.63, zScores: { pts: -1.325, reb: -1.079, ast: -0.253, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.948, ftImpact: 0, to: 0.299 } },
          { name: "Taylor Hendricks", min: 23, pts: 13, reb: 6, ast: 2, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 1.2, zScores: { pts: 0.242, reb: 0.568, ast: -0.253, stl: 0.16, blk: -0.65, tpm: 1.241, fgImpact: 0.177, ftImpact: 0.77, to: -1.059 } },
          { name: "Lawson Lovering", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.084, reb: -0.42, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.588, ftImpact: 0, to: 0.299 } },
          { name: "Cam Spencer", min: 27, pts: 21, reb: 0, ast: 7, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 13, ftm: 4, fta: 4, composite: 2.28, zScores: { pts: 1.206, reb: -1.409, ast: 1.644, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 1.302, ftImpact: 1.541, to: -0.38 } },
          { name: "Jahmai Mashack", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.325, reb: -0.42, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.316, ftImpact: 0, to: 0.977 } },
          { name: "Javon Small", min: 15, pts: 4, reb: 5, ast: 4, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.843, reb: 0.238, ast: 0.506, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: -0.543, ftImpact: 0, to: 0.977 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 103,
        players: [
          { name: "LeBron James", min: 38, pts: 20, reb: 7, ast: 7, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 9, fga: 12, ftm: 0, fta: 1, composite: 3.19, zScores: { pts: 1.085, reb: 0.897, ast: 1.644, stl: 0.16, blk: -0.65, tpm: 0.544, fgImpact: 2.295, ftImpact: -1.049, to: -1.737 } },
          { name: "Dominick Barlow", min: 30, pts: 16, reb: 9, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 3.8, zScores: { pts: 0.603, reb: 1.556, ast: -0.632, stl: 1.14, blk: 0.746, tpm: -0.85, fgImpact: 1.618, ftImpact: 0, to: -0.38 } },
          { name: "Joel Embiid", min: 35, pts: 14, reb: 11, ast: 9, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 4, fga: 13, ftm: 6, fta: 7, composite: 5.65, zScores: { pts: 0.362, reb: 2.214, ast: 2.402, stl: -0.819, blk: 3.539, tpm: -0.85, fgImpact: -1.403, ftImpact: 1.262, to: -1.059 } },
          { name: "Tyrese Maxey", min: 38, pts: 29, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 22, ftm: 7, fta: 7, composite: 5.76, zScores: { pts: 2.17, reb: -0.75, ast: 0.506, stl: 1.14, blk: -0.65, tpm: 0.544, fgImpact: -0.189, ftImpact: 2.696, to: 0.299 } },
          { name: "VJ Edgecombe", min: 34, pts: 11, reb: 6, ast: 6, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: 3.55, zScores: { pts: 0.001, reb: 0.568, ast: 1.264, stl: 1.14, blk: 0.746, tpm: -0.153, fgImpact: -1.087, ftImpact: 0.77, to: 0.299 } },
          { name: "Jabari Walker", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -5.44, zScores: { pts: -0.722, reb: -0.42, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.227, ftImpact: -1.713, to: 0.977 } },
          { name: "Adem Bona", min: 10, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -1.325, reb: -0.091, ast: -1.011, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: 0, ftImpact: 0, to: 0.977 } },
          { name: "Kentavious Caldwell-Pope", min: 21, pts: 8, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.57, zScores: { pts: -0.361, reb: -0.091, ast: -1.011, stl: 0.16, blk: 0.746, tpm: -0.153, fgImpact: -0.499, ftImpact: -0.664, to: 0.299 } },
          { name: "Anfernee Simons", min: 20, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.69, zScores: { pts: -1.325, reb: -1.079, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.632, ftImpact: 0, to: 0.299 } },
          { name: "Labaron Philon Jr.", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.325, reb: -1.409, ast: -1.011, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -0.316, ftImpact: 0, to: 0.977 } }
        ]
      }
    },
      {
      id: "401910070",
      line: "Atlanta Hawks 100 @ Miami Heat 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 100,
        players: [
          { name: "Onyeka Okongwu", min: 34, pts: 15, reb: 10, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 6.58, zScores: { pts: 0.483, reb: 1.885, ast: -0.253, stl: 1.14, blk: 2.143, tpm: -0.153, fgImpact: 0.266, ftImpact: 0.77, to: 0.299 } },
          { name: "Jalen Johnson", min: 37, pts: 29, reb: 9, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 19, ftm: 5, fta: 7, composite: 4.65, zScores: { pts: 2.17, reb: 1.556, ast: 1.644, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: 1.435, ftImpact: -0.172, to: -1.059 } },
          { name: "Nickeil Alexander-Walker", min: 31, pts: 17, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 15, ftm: 5, fta: 5, composite: 0.72, zScores: { pts: 0.724, reb: -0.75, ast: 0.126, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: -1.358, ftImpact: 1.926, to: 0.977 } },
          { name: "Dyson Daniels", min: 35, pts: 0, reb: 10, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 2.46, zScores: { pts: -1.325, reb: 1.885, ast: 0.885, stl: 1.14, blk: 0.746, tpm: -0.85, fgImpact: -0.316, ftImpact: 0, to: 0.299 } },
          { name: "Kingston Flemings", min: 21, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.28, zScores: { pts: -1.084, reb: -0.091, ast: 0.126, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -1.536, ftImpact: 0, to: -0.38 } },
          { name: "Corey Kispert", min: 14, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -7.22, zScores: { pts: -0.963, reb: -1.409, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -1.536, ftImpact: 0, to: -1.059 } },
          { name: "Zuby Ejiofor", min: 14, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -0.602, reb: 0.238, ast: -0.632, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: 0.089, ftImpact: 0.77, to: 0.299 } },
          { name: "Luguentz Dort", min: 32, pts: 17, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 3, fta: 3, composite: 3.42, zScores: { pts: 0.724, reb: -0.091, ast: -0.632, stl: 2.119, blk: -0.65, tpm: 0.544, fgImpact: -0.05, ftImpact: 1.155, to: 0.299 } },
          { name: "Aaron Wiggins", min: 21, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -2.11, zScores: { pts: 0.001, reb: -0.42, ast: -0.632, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: -0.139, ftImpact: 0.385, to: -0.38 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 105,
        players: [
          { name: "Giannis Antetokounmpo", min: 32, pts: 27, reb: 9, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 11, fga: 15, ftm: 3, fta: 9, composite: 2.28, zScores: { pts: 1.929, reb: 1.556, ast: 0.885, stl: 0.16, blk: -0.65, tpm: 0.544, fgImpact: 2.699, ftImpact: -5.138, to: 0.299 } },
          { name: "Bam Adebayo", min: 36, pts: 8, reb: 10, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 6, composite: -1.71, zScores: { pts: -0.361, reb: 1.885, ast: 0.885, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.859, ftImpact: -0.557, to: -0.38 } },
          { name: "Klay Thompson", min: 28, pts: 27, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 7, fgm: 9, fga: 21, ftm: 2, fta: 2, composite: 4.63, zScores: { pts: 1.929, reb: -0.42, ast: -0.632, stl: -0.819, blk: -0.65, tpm: 4.029, fgImpact: -0.549, ftImpact: 0.77, to: 0.977 } },
          { name: "Davion Mitchell", min: 37, pts: 16, reb: 2, ast: 9, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 1, composite: 4.67, zScores: { pts: 0.603, reb: -0.75, ast: 2.402, stl: 0.16, blk: 0.746, tpm: 1.241, fgImpact: 0.266, ftImpact: 0.385, to: -0.38 } },
          { name: "Pelle Larsson", min: 29, pts: 13, reb: 1, ast: 3, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: -2.35, zScores: { pts: 0.242, reb: -1.079, ast: 0.126, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 0.177, ftImpact: 1.541, to: -1.737 } },
          { name: "Andrew Wiggins", min: 23, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -3.28, zScores: { pts: -0.722, reb: -0.091, ast: -0.632, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: -0.904, ftImpact: 0.77, to: -1.059 } },
          { name: "Bobby Portis", min: 17, pts: 2, reb: 5, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -1.084, reb: 0.238, ast: -0.632, stl: 2.119, blk: -0.65, tpm: -0.85, fgImpact: -1.22, ftImpact: 0, to: 0.977 } },
          { name: "Myron Gardner", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -6.19, zScores: { pts: -1.084, reb: -0.75, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.272, ftImpact: -1.049, to: 0.299 } },
          { name: "Nikola Jovic", min: 5, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.97, zScores: { pts: -1.204, reb: -0.75, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.316, ftImpact: -0.664, to: 0.299 } },
          { name: "Ryan Conwell", min: 23, pts: 4, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -2.3, zScores: { pts: -0.843, reb: 0.238, ast: -0.253, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -1.852, ftImpact: 0.77, to: 0.977 } }
        ]
      }
    },
      {
      id: "401910071",
      line: "New York Knicks 117 @ Chicago Bulls 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 117,
        players: [
          { name: "OG Anunoby", min: 35, pts: 17, reb: 1, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 6, fta: 6, composite: 3.52, zScores: { pts: 0.724, reb: -1.079, ast: -0.632, stl: 2.119, blk: -0.65, tpm: -0.153, fgImpact: -0.094, ftImpact: 2.311, to: 0.977 } },
          { name: "Karl-Anthony Towns", min: 32, pts: 23, reb: 13, ast: 7, stl: 0, blk: 1, to: 5, tpm: 2, fgm: 10, fga: 15, ftm: 1, fta: 1, composite: 6.43, zScores: { pts: 1.447, reb: 2.873, ast: 1.644, stl: -0.819, blk: 0.746, tpm: 0.544, fgImpact: 2.023, ftImpact: 0.385, to: -2.416 } },
          { name: "Mikal Bridges", min: 37, pts: 22, reb: 4, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 14, ftm: 0, fta: 0, composite: 4.59, zScores: { pts: 1.326, reb: -0.091, ast: 1.644, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: 2.339, ftImpact: 0, to: 0.299 } },
          { name: "Landry Shamet", min: 28, pts: 7, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.06, zScores: { pts: -0.481, reb: 0.238, ast: 0.885, stl: 0.16, blk: -0.65, tpm: 0.544, fgImpact: 0.405, ftImpact: -0.664, to: -0.38 } },
          { name: "Jalen Brunson", min: 35, pts: 27, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 13, fga: 30, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: 1.929, reb: -0.091, ast: 1.264, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.688, ftImpact: 0, to: 0.299 } },
          { name: "Pacome Dadiet", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.325, reb: -1.079, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.632, ftImpact: 0, to: 0.977 } },
          { name: "Mohamed Diawara", min: 18, pts: 7, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: -0.481, reb: -0.42, ast: -0.253, stl: 0.16, blk: 0.746, tpm: -0.153, fgImpact: 1.081, ftImpact: 0, to: 0.977 } },
          { name: "James Wiseman", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: -1.084, reb: -0.42, ast: -1.011, stl: -0.819, blk: 3.539, tpm: -0.85, fgImpact: 0.36, ftImpact: 0, to: 0.299 } },
          { name: "Jose Alvarado", min: 12, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.481, reb: -0.75, ast: -0.632, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: 0.765, ftImpact: 0, to: -0.38 } },
          { name: "Miles McBride", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -0.963, reb: -0.75, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.272, ftImpact: 0, to: 0.977 } },
          { name: "Tyler Kolek", min: 10, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.084, reb: -1.409, ast: 0.126, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: 0.36, ftImpact: 0, to: 0.299 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 123,
        players: [
          { name: "Jalen Smith", min: 31, pts: 26, reb: 1, ast: 4, stl: 0, blk: 0, to: 3, tpm: 6, fgm: 10, fga: 15, ftm: 0, fta: 0, composite: 4.06, zScores: { pts: 1.808, reb: -1.079, ast: 0.506, stl: -0.819, blk: -0.65, tpm: 3.332, fgImpact: 2.023, ftImpact: 0, to: -1.059 } },
          { name: "Isaac Okoro", min: 27, pts: 2, reb: 5, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -1.084, reb: 0.238, ast: -0.253, stl: 0.16, blk: 2.143, tpm: -0.85, fgImpact: -0.904, ftImpact: 0, to: -0.38 } },
          { name: "Matas Buzelis", min: 32, pts: 26, reb: 5, ast: 3, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 9, fga: 15, ftm: 5, fta: 5, composite: 8.99, zScores: { pts: 1.808, reb: 0.238, ast: 0.126, stl: -0.819, blk: 2.143, tpm: 1.241, fgImpact: 1.347, ftImpact: 1.926, to: 0.977 } },
          { name: "Buddy Hield", min: 17, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.602, reb: -1.079, ast: -1.011, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: 0.089, ftImpact: 0, to: 0.977 } },
          { name: "Josh Giddey", min: 31, pts: 6, reb: 4, ast: 12, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 4, composite: -0.3, zScores: { pts: -0.602, reb: -0.091, ast: 3.54, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: -1.491, ftImpact: -1.327, to: -0.38 } },
          { name: "Patrick Williams", min: 17, pts: 8, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.361, reb: 0.568, ast: -1.011, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: -1.763, ftImpact: 0, to: 0.977 } },
          { name: "Noa Essengue", min: 17, pts: 11, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: -0.14, zScores: { pts: 0.001, reb: 0.238, ast: -0.632, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: 0.493, ftImpact: 0.385, to: 0.299 } },
          { name: "Nic Claxton", min: 17, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1, zScores: { pts: -0.843, reb: -0.42, ast: 0.126, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -0.272, ftImpact: 0.77, to: 0.977 } },
          { name: "Tre Jones", min: 20, pts: 16, reb: 3, ast: 7, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 10, fta: 10, composite: 2.84, zScores: { pts: 0.603, reb: -0.42, ast: 1.644, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.815, ftImpact: 3.851, to: 0.299 } },
          { name: "Jordan Hawkins", min: 31, pts: 18, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 13, ftm: 1, fta: 1, composite: 4.64, zScores: { pts: 0.844, reb: -0.091, ast: 0.126, stl: 1.14, blk: -0.65, tpm: 2.635, fgImpact: -0.05, ftImpact: 0.385, to: 0.299 } }
        ]
      }
    },
      {
      id: "401910072",
      line: "Toronto Raptors 114 @ Houston Rockets 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 114,
        players: [
          { name: "Scottie Barnes", min: 38, pts: 39, reb: 4, ast: 9, stl: 3, blk: 1, to: 5, tpm: 2, fgm: 17, fga: 32, ftm: 3, fta: 3, composite: 9.22, zScores: { pts: 3.375, reb: -0.091, ast: 2.402, stl: 2.119, blk: 0.746, tpm: 0.544, fgImpact: 1.385, ftImpact: 1.155, to: -2.416 } },
          { name: "Allen Graves", min: 29, pts: 12, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: 0.09, zScores: { pts: 0.121, reb: 0.897, ast: -1.011, stl: 1.14, blk: -0.65, tpm: 0.544, fgImpact: 0.854, ftImpact: -2.098, to: 0.299 } },
          { name: "Jakob Poeltl", min: 28, pts: 11, reb: 8, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: -1.81, zScores: { pts: 0.001, reb: 1.226, ast: -0.253, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: 0.538, ftImpact: -0.664, to: -1.737 } },
          { name: "Immanuel Quickley", min: 33, pts: 15, reb: 3, ast: 9, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 2.47, zScores: { pts: 0.483, reb: -0.42, ast: 2.402, stl: 0.16, blk: -0.65, tpm: 1.241, fgImpact: -0.366, ftImpact: 0, to: -0.38 } },
          { name: "Ja'Kobe Walter", min: 34, pts: 12, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: -0.44, zScores: { pts: 0.121, reb: -0.75, ast: -0.632, stl: 1.14, blk: -0.65, tpm: -0.153, fgImpact: 0.854, ftImpact: -0.664, to: 0.299 } },
          { name: "Trayce Jackson-Davis", min: 10, pts: 3, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.94, zScores: { pts: -0.963, reb: -0.42, ast: -0.632, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: 0.36, ftImpact: -0.664, to: 0.299 } },
          { name: "Jamison Battle", min: 24, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2.19, zScores: { pts: -0.602, reb: -0.091, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.227, ftImpact: 0.385, to: 0.977 } },
          { name: "Collin Murray-Boyles", min: 25, pts: 6, reb: 5, ast: 1, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 1.89, zScores: { pts: -0.602, reb: 0.238, ast: -0.632, stl: 3.098, blk: 0.746, tpm: -0.85, fgImpact: -1.175, ftImpact: 0.77, to: 0.299 } },
          { name: "Jamal Shead", min: 19, pts: 10, reb: 0, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.21, zScores: { pts: -0.12, reb: -1.409, ast: 0.126, stl: 0.16, blk: 0.746, tpm: 0.544, fgImpact: -0.139, ftImpact: 0, to: 0.299 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 119,
        players: [
          { name: "Kevin Durant", min: 39, pts: 23, reb: 6, ast: 9, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 10, ftm: 6, fta: 8, composite: 5.6, zScores: { pts: 1.447, reb: 0.568, ast: 2.402, stl: -0.819, blk: -0.65, tpm: 1.241, fgImpact: 1.574, ftImpact: 0.213, to: -0.38 } },
          { name: "Jabari Smith Jr.", min: 24, pts: 14, reb: 4, ast: 0, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 2.36, zScores: { pts: 0.362, reb: -0.091, ast: -1.011, stl: 0.16, blk: 0.746, tpm: 0.544, fgImpact: 0.493, ftImpact: 1.541, to: -0.38 } },
          { name: "Alperen Sengun", min: 39, pts: 19, reb: 10, ast: 8, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 15, ftm: 5, fta: 8, composite: 2.34, zScores: { pts: 0.965, reb: 1.885, ast: 2.023, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -0.006, ftImpact: -1.221, to: -0.38 } },
          { name: "Marcus Smart", min: 28, pts: 11, reb: 2, ast: 4, stl: 0, blk: 1, to: 8, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: -4.61, zScores: { pts: 0.001, reb: -0.75, ast: 0.506, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: 0.133, ftImpact: 0.877, to: -4.452 } },
          { name: "Amen Thompson", min: 36, pts: 18, reb: 2, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 7, fga: 11, ftm: 3, fta: 5, composite: -1.62, zScores: { pts: 0.844, reb: -0.75, ast: -0.632, stl: 1.14, blk: -0.65, tpm: -0.153, fgImpact: 1.258, ftImpact: -0.942, to: -1.737 } },
          { name: "Tari Eason", min: 26, pts: 13, reb: 11, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 4.85, zScores: { pts: 0.242, reb: 2.214, ast: 0.126, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: 1.53, ftImpact: 0.385, to: 0.299 } },
          { name: "Steven Adams", min: 16, pts: 1, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.58, zScores: { pts: -1.204, reb: -0.42, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.316, ftImpact: -0.664, to: 0.977 } },
          { name: "Bogdan Bogdanovic", min: 12, pts: 8, reb: 1, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.361, reb: -1.079, ast: -1.011, stl: 1.14, blk: -0.65, tpm: 0.544, fgImpact: 0.133, ftImpact: 0, to: -0.38 } },
          { name: "Reed Sheppard", min: 21, pts: 12, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 4, fta: 5, composite: 0.32, zScores: { pts: 0.121, reb: -1.079, ast: -0.632, stl: 1.14, blk: -0.65, tpm: 0.544, fgImpact: 0.765, ftImpact: 0.492, to: -0.38 } }
        ]
      }
    },
      {
      id: "401910073",
      line: "LA Clippers 104 @ Phoenix Suns 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 104,
        players: [
          { name: "Brandon Ingram", min: 34, pts: 18, reb: 6, ast: 9, stl: 4, blk: 2, to: 4, tpm: 4, fgm: 6, fga: 16, ftm: 2, fta: 3, composite: 7.98, zScores: { pts: 0.844, reb: 0.568, ast: 2.402, stl: 3.098, blk: 2.143, tpm: 1.938, fgImpact: -0.998, ftImpact: -0.279, to: -1.737 } },
          { name: "Derrick Jones Jr.", min: 28, pts: 11, reb: 3, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 4, composite: 1.24, zScores: { pts: 0.001, reb: -0.42, ast: -1.011, stl: 0.16, blk: 2.143, tpm: -0.85, fgImpact: 0.809, ftImpact: 0.107, to: 0.299 } },
          { name: "Rui Hachimura", min: 32, pts: 17, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 3.41, zScores: { pts: 0.724, reb: -0.75, ast: -0.632, stl: 0.16, blk: 0.746, tpm: 1.241, fgImpact: 0.942, ftImpact: 0, to: 0.977 } },
          { name: "Brook Lopez", min: 15, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.602, reb: -0.091, ast: -0.253, stl: -0.819, blk: -0.65, tpm: 0.544, fgImpact: -0.543, ftImpact: 0, to: -0.38 } },
          { name: "Darius Garland", min: 33, pts: 28, reb: 2, ast: 7, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 11, fga: 21, ftm: 1, fta: 1, composite: 5.9, zScores: { pts: 2.049, reb: -0.75, ast: 1.644, stl: 0.16, blk: -0.65, tpm: 2.635, fgImpact: 0.803, ftImpact: 0.385, to: -0.38 } },
          { name: "Isaiah Jackson", min: 17, pts: 10, reb: 6, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: -0.09, zScores: { pts: -0.12, reb: 0.568, ast: -1.011, stl: 1.14, blk: -0.65, tpm: -0.85, fgImpact: 0.809, ftImpact: -0.279, to: 0.299 } },
          { name: "Baba Miller", min: 12, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.325, reb: -0.75, ast: -0.632, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -0.948, ftImpact: 0, to: 0.977 } },
          { name: "Kris Dunn", min: 24, pts: 2, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -1.084, reb: 0.897, ast: -0.632, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: 0.044, ftImpact: 0, to: -0.38 } },
          { name: "Max Strus", min: 30, pts: 3, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.963, reb: 0.238, ast: 0.506, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -1.536, ftImpact: 0, to: 0.977 } },
          { name: "Keaton Wagler", min: 15, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -0.95, zScores: { pts: -0.24, reb: -0.75, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.227, ftImpact: 1.541, to: 0.977 } }
        ]
      },
      home: {
        abbr: "PHX", name: "Phoenix Suns", score: 94,
        players: [
          { name: "Dillon Brooks", min: 31, pts: 25, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 10, fga: 14, ftm: 2, fta: 2, composite: 3.09, zScores: { pts: 1.688, reb: -0.091, ast: -1.011, stl: -0.819, blk: -0.65, tpm: 1.241, fgImpact: 2.339, ftImpact: 0.77, to: -0.38 } },
          { name: "Miles Bridges", min: 32, pts: 18, reb: 6, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: 0.844, reb: 0.568, ast: 0.506, stl: 0.16, blk: -0.65, tpm: 0.544, fgImpact: 0.986, ftImpact: 0, to: -1.059 } },
          { name: "Oso Ighodaro", min: 26, pts: 6, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 8, composite: -2.65, zScores: { pts: -0.602, reb: 0.897, ast: -0.632, stl: 1.14, blk: -0.65, tpm: -0.85, fgImpact: -0.272, ftImpact: -2.655, to: 0.977 } },
          { name: "Devin Booker", min: 36, pts: 13, reb: 2, ast: 6, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 16, ftm: 1, fta: 2, composite: -2.17, zScores: { pts: 0.242, reb: -0.75, ast: 1.264, stl: -0.819, blk: 0.746, tpm: 0.544, fgImpact: -1.674, ftImpact: -0.664, to: -1.059 } },
          { name: "Jalen Green", min: 30, pts: 13, reb: 5, ast: 5, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 13, ftm: 3, fta: 5, composite: -3.38, zScores: { pts: 0.242, reb: 0.238, ast: 0.885, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -0.726, ftImpact: -0.942, to: -1.737 } },
          { name: "Ryan Dunn", min: 13, pts: 0, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.325, reb: -0.75, ast: -0.253, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: 0, ftImpact: 0, to: 0.977 } },
          { name: "Khaman Maluach", min: 13, pts: 5, reb: 9, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.1, zScores: { pts: -0.722, reb: 1.556, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: 0.089, ftImpact: -0.664, to: 0.977 } },
          { name: "Luke Kennard", min: 24, pts: 9, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.17, zScores: { pts: -0.24, reb: 0.238, ast: -0.632, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: 0.809, ftImpact: 0, to: 0.299 } },
          { name: "Jordan Goodwin", min: 17, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -6.99, zScores: { pts: -1.325, reb: -0.75, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -1.58, ftImpact: 0, to: -0.38 } },
          { name: "Collin Gillespie", min: 18, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 3, composite: -4.24, zScores: { pts: -0.722, reb: -1.079, ast: -1.011, stl: -0.819, blk: 0.746, tpm: -0.153, fgImpact: -1.22, ftImpact: -0.279, to: 0.299 } }
        ]
      }
    },
      {
      id: "401910075",
      line: "Utah Jazz 114 @ Golden State Warriors 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 114,
        players: [
          { name: "Jusuf Nurkic", min: 20, pts: 9, reb: 7, ast: 9, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.51, zScores: { pts: -0.24, reb: 0.897, ast: 2.402, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 0.809, ftImpact: 0, to: -1.737 } },
          { name: "Josh Green", min: 3, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.084, reb: -1.409, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: 0.36, ftImpact: 0, to: 0.977 } },
          { name: "Keyonte George", min: 40, pts: 18, reb: 4, ast: 5, stl: 4, blk: 0, to: 6, tpm: 2, fgm: 6, fga: 13, ftm: 4, fta: 5, composite: 1.98, zScores: { pts: 0.844, reb: -0.091, ast: 0.885, stl: 3.098, blk: -0.65, tpm: 0.544, fgImpact: -0.05, ftImpact: 0.492, to: -3.095 } },
          { name: "Ace Bailey", min: 34, pts: 26, reb: 6, ast: 0, stl: 3, blk: 1, to: 4, tpm: 3, fgm: 9, fga: 15, ftm: 5, fta: 6, composite: 5.96, zScores: { pts: 1.808, reb: 0.568, ast: -1.011, stl: 2.119, blk: 0.746, tpm: 1.241, fgImpact: 1.347, ftImpact: 0.877, to: -1.737 } },
          { name: "Darryn Peterson", min: 40, pts: 19, reb: 5, ast: 4, stl: 2, blk: 2, to: 2, tpm: 2, fgm: 5, fga: 8, ftm: 7, fta: 9, composite: 6.61, zScores: { pts: 0.965, reb: 0.238, ast: 0.506, stl: 1.14, blk: 2.143, tpm: 0.544, fgImpact: 0.854, ftImpact: 0.598, to: -0.38 } },
          { name: "Kyle Filipowski", min: 9, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -2.99, zScores: { pts: -0.361, reb: 0.238, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: 0.133, ftImpact: -0.664, to: 0.299 } },
          { name: "Brice Sensabaugh", min: 34, pts: 18, reb: 4, ast: 6, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: 0.844, reb: -0.091, ast: 1.264, stl: -0.819, blk: -0.65, tpm: 1.938, fgImpact: -0.682, ftImpact: 0.77, to: -0.38 } },
          { name: "Jaxson Hayes", min: 28, pts: 6, reb: 10, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: -0.602, reb: 1.885, ast: 0.126, stl: 0.16, blk: 0.746, tpm: -0.85, fgImpact: 0.089, ftImpact: 0.77, to: 0.299 } },
          { name: "Josh Okogie", min: 16, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -0.963, reb: -0.75, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.272, ftImpact: 0, to: -0.38 } },
          { name: "Cam Thomas", min: 16, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -0.722, reb: -1.079, ast: -0.253, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: -0.859, ftImpact: 0, to: 0.299 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 110,
        players: [
          { name: "Draymond Green", min: 24, pts: 7, reb: 0, ast: 1, stl: 4, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 2.42, zScores: { pts: -0.481, reb: -1.409, ast: -0.632, stl: 3.098, blk: 0.746, tpm: -0.153, fgImpact: -0.588, ftImpact: 1.541, to: 0.299 } },
          { name: "Yaxel Lendeborg", min: 34, pts: 22, reb: 8, ast: 3, stl: 2, blk: 0, to: 6, tpm: 4, fgm: 7, fga: 15, ftm: 4, fta: 7, composite: 0.4, zScores: { pts: 1.326, reb: 1.226, ast: 0.126, stl: 1.14, blk: -0.65, tpm: 1.938, fgImpact: -0.006, ftImpact: -1.606, to: -3.095 } },
          { name: "Charles Bassey", min: 22, pts: 7, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -1.04, zScores: { pts: -0.481, reb: 0.568, ast: 0.126, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: 0.449, ftImpact: -0.664, to: 0.299 } },
          { name: "De'Anthony Melton", min: 24, pts: 13, reb: 1, ast: 3, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 0.99, zScores: { pts: 0.242, reb: -1.079, ast: 0.126, stl: 1.14, blk: 0.746, tpm: -0.153, fgImpact: -0.139, ftImpact: 0.492, to: -0.38 } },
          { name: "Brandin Podziemski", min: 36, pts: 21, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 14, ftm: 4, fta: 5, composite: 3.82, zScores: { pts: 1.206, reb: -0.42, ast: 0.885, stl: 1.14, blk: -0.65, tpm: 1.241, fgImpact: 0.31, ftImpact: 0.492, to: -0.38 } },
          { name: "Georges Niang", min: 14, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.722, reb: -1.409, ast: -1.011, stl: 0.16, blk: -0.65, tpm: -0.153, fgImpact: -0.859, ftImpact: 0, to: 0.977 } },
          { name: "Gui Santos", min: 25, pts: 9, reb: 5, ast: 3, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 4.04, zScores: { pts: -0.24, reb: 0.238, ast: 0.126, stl: 2.119, blk: 0.746, tpm: -0.153, fgImpact: 0.133, ftImpact: 0.77, to: 0.299 } },
          { name: "Al Horford", min: 16, pts: 5, reb: 5, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.722, reb: 0.238, ast: 0.126, stl: -0.819, blk: 0.746, tpm: -0.153, fgImpact: -0.859, ftImpact: 0, to: 0.977 } },
          { name: "Gary Payton II", min: 14, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -0.602, reb: -0.75, ast: -1.011, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -0.183, ftImpact: 0, to: -0.38 } },
          { name: "Brandon Williams", min: 18, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: -2.83, zScores: { pts: 0.483, reb: -0.091, ast: -0.253, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.41, ftImpact: -0.557, to: -0.38 } },
          { name: "Will Richard", min: 12, pts: 0, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -1.325, reb: -0.091, ast: -0.253, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -0.632, ftImpact: 0, to: 0.977 } }
        ]
      }
    },
      {
      id: "401910074",
      line: "Minnesota Timberwolves 113 @ Portland Trail Blazers 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 113,
        players: [
          { name: "Jaden McDaniels", min: 30, pts: 17, reb: 7, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 4.07, zScores: { pts: 0.724, reb: 0.897, ast: -0.253, stl: 1.14, blk: -0.65, tpm: 1.241, fgImpact: -0.006, ftImpact: 0, to: 0.977 } },
          { name: "Jonathan Kuminga", min: 35, pts: 20, reb: 7, ast: 4, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 15, ftm: 4, fta: 6, composite: 2.2, zScores: { pts: 1.085, reb: 0.897, ast: 0.506, stl: 2.119, blk: -0.65, tpm: 0.544, fgImpact: -0.006, ftImpact: -0.557, to: -1.737 } },
          { name: "Rudy Gobert", min: 29, pts: 13, reb: 12, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 15, ftm: 1, fta: 4, composite: -0.48, zScores: { pts: 0.242, reb: 2.544, ast: 0.126, stl: -0.819, blk: 0.746, tpm: -0.85, fgImpact: -0.682, ftImpact: -2.761, to: 0.977 } },
          { name: "Ayo Dosunmu", min: 37, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 14, ftm: 0, fta: 1, composite: -5.51, zScores: { pts: -0.602, reb: -0.091, ast: -1.011, stl: 0.16, blk: -0.65, tpm: -0.85, fgImpact: -2.395, ftImpact: -1.049, to: 0.977 } },
          { name: "Terrence Shannon Jr.", min: 29, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 4, fta: 6, composite: -0.51, zScores: { pts: 0.724, reb: -1.079, ast: -0.253, stl: -0.819, blk: -0.65, tpm: 1.241, fgImpact: -0.094, ftImpact: -0.557, to: 0.977 } },
          { name: "Trey Lyles", min: 24, pts: 11, reb: 9, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: 0.001, reb: 1.556, ast: 0.126, stl: -0.819, blk: -0.65, tpm: 1.241, fgImpact: 0.493, ftImpact: 0, to: 0.977 } },
          { name: "Cody Williams", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.4, zScores: { pts: -1.325, reb: -1.409, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.316, ftImpact: 0, to: 0.977 } },
          { name: "Joan Beringer", min: 18, pts: 8, reb: 7, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 4.79, zScores: { pts: -0.361, reb: 0.897, ast: -1.011, stl: 0.16, blk: 3.539, tpm: -0.85, fgImpact: 1.441, ftImpact: 0, to: 0.977 } },
          { name: "Bones Hyland", min: 22, pts: 16, reb: 5, ast: 8, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 13, ftm: 3, fta: 6, composite: 0.82, zScores: { pts: 0.603, reb: 0.238, ast: 2.023, stl: 1.14, blk: -0.65, tpm: 1.241, fgImpact: -0.726, ftImpact: -1.991, to: -1.059 } },
          { name: "Zyon Pullin", min: 13, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.722, reb: -1.079, ast: -0.253, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -0.227, ftImpact: 0, to: 0.977 } }
        ]
      },
      home: {
        abbr: "POR", name: "Portland Trail Blazers", score: 104,
        players: [
          { name: "Toumani Camara", min: 38, pts: 26, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 10, fga: 16, ftm: 0, fta: 0, composite: 5.55, zScores: { pts: 1.808, reb: -0.091, ast: -1.011, stl: 0.16, blk: -0.65, tpm: 3.332, fgImpact: 1.707, ftImpact: 0, to: 0.299 } },
          { name: "Deni Avdija", min: 35, pts: 20, reb: 15, ast: 7, stl: 1, blk: 2, to: 5, tpm: 0, fgm: 5, fga: 14, ftm: 10, fta: 13, composite: 4.96, zScores: { pts: 1.085, reb: 3.532, ast: 1.644, stl: 0.16, blk: 2.143, tpm: -0.85, fgImpact: -1.042, ftImpact: 0.705, to: -2.416 } },
          { name: "Donovan Clingan", min: 35, pts: 17, reb: 13, ast: 3, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 7, fga: 12, ftm: 3, fta: 5, composite: 7.55, zScores: { pts: 0.724, reb: 2.873, ast: 0.126, stl: 0.16, blk: 3.539, tpm: -0.85, fgImpact: 0.942, ftImpact: -0.942, to: 0.977 } },
          { name: "Ja Morant", min: 29, pts: 12, reb: 4, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 3, fta: 3, composite: -1.01, zScores: { pts: 0.121, reb: -0.091, ast: 0.126, stl: -0.819, blk: 0.746, tpm: -0.153, fgImpact: -1.719, ftImpact: 1.155, to: -0.38 } },
          { name: "Sidy Cissoko", min: 25, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -0.843, reb: -0.42, ast: -0.632, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.859, ftImpact: 0, to: 0.977 } },
          { name: "Micah Potter", min: 12, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.325, reb: -0.091, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: -0.948, ftImpact: 0, to: 0.977 } },
          { name: "Branden Carlson", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -0.843, reb: -0.75, ast: -1.011, stl: -0.819, blk: -0.65, tpm: -0.85, fgImpact: 0.405, ftImpact: 0, to: 0.299 } },
          { name: "Jrue Holiday", min: 30, pts: 10, reb: 3, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 1, fta: 1, composite: -1.54, zScores: { pts: -0.12, reb: -0.42, ast: 2.023, stl: -0.819, blk: -0.65, tpm: -0.153, fgImpact: -1.403, ftImpact: 0.385, to: -0.38 } },
          { name: "Scoot Henderson", min: 28, pts: 11, reb: 3, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.62, zScores: { pts: 0.001, reb: -0.42, ast: -0.253, stl: 1.14, blk: 2.143, tpm: -0.85, fgImpact: 0.222, ftImpact: -0.664, to: 0.299 } }
        ]
      }
    }
    ]
  },
    "2026-12-02": {
    games: [
      {
      id: "401910076",
      line: "Memphis Grizzlies 89 @ Detroit Pistons 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 89,
        players: [
          { name: "Kris Murray", min: 30, pts: 3, reb: 7, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.33, zScores: { pts: -0.886, reb: 0.908, ast: -0.981, stl: 1.146, blk: -0.635, tpm: -0.764, fgImpact: -0.866, ftImpact: -0.75, to: -0.501 } },
          { name: "Cedric Coward", min: 32, pts: 12, reb: 10, ast: 3, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: -1.74, zScores: { pts: 0.178, reb: 1.861, ast: 0.219, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -0.984, ftImpact: 0.568, to: -2.693 } },
          { name: "Jaylen Wells", min: 23, pts: 10, reb: 3, ast: 2, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: -0.058, reb: -0.363, ast: -0.181, stl: -0.756, blk: 1.882, tpm: 0.504, fgImpact: 0.256, ftImpact: 0, to: 0.96 } },
          { name: "Zach Edey", min: 22, pts: 8, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.35, zScores: { pts: -0.294, reb: 0.272, ast: -0.981, stl: -0.756, blk: 1.882, tpm: -0.764, fgImpact: 0.192, ftImpact: 0.568, to: 0.23 } },
          { name: "Ty Jerome", min: 28, pts: 17, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 2.02, zScores: { pts: 0.77, reb: -0.045, ast: 0.619, stl: 0.195, blk: -0.635, tpm: -0.13, fgImpact: 0.449, ftImpact: 0.568, to: 0.23 } },
          { name: "Taylor Hendricks", min: 22, pts: 12, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: -1.8, zScores: { pts: 0.178, reb: -0.045, ast: -0.981, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: 0.256, ftImpact: -1.5, to: 0.23 } },
          { name: "Isaiah Stewart", min: 18, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 6, composite: -4.44, zScores: { pts: -0.531, reb: 0.272, ast: -0.981, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: -0.866, ftImpact: -0.932, to: -0.501 } },
          { name: "Lawson Lovering", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -5.89, zScores: { pts: -1.004, reb: -1.316, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.064, ftImpact: 0, to: -0.501 } },
          { name: "Cam Spencer", min: 28, pts: 10, reb: 7, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: -0.5, zScores: { pts: -0.058, reb: 0.908, ast: 1.019, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: -0.738, ftImpact: -0.466, to: -1.232 } },
          { name: "Jahmai Mashack", min: 16, pts: 5, reb: 4, ast: 3, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.48, zScores: { pts: -0.649, reb: -0.045, ast: 0.219, stl: 2.097, blk: -0.635, tpm: -0.13, fgImpact: 0.128, ftImpact: 0, to: -0.501 } },
          { name: "Javon Small", min: 16, pts: 4, reb: 3, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.6, zScores: { pts: -0.767, reb: -0.363, ast: -0.581, stl: 1.146, blk: -0.635, tpm: -0.13, fgImpact: -0.556, ftImpact: -0.75, to: -1.963 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 97,
        players: [
          { name: "Duncan Robinson", min: 27, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 5, fta: 5, composite: -2.01, zScores: { pts: 0.178, reb: -0.999, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -0.738, ftImpact: 1.42, to: 0.23 } },
          { name: "John Collins", min: 23, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: -3.1, zScores: { pts: -0.294, reb: -0.363, ast: -0.581, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -0.118, ftImpact: -1.5, to: 0.96 } },
          { name: "Isaiah Joe", min: 36, pts: 15, reb: 0, ast: 1, stl: 4, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 11, ftm: 3, fta: 3, composite: 1.77, zScores: { pts: 0.533, reb: -1.316, ast: -0.581, stl: 3.048, blk: -0.635, tpm: 1.773, fgImpact: -0.674, ftImpact: 0.852, to: -1.232 } },
          { name: "Ausar Thompson", min: 33, pts: 11, reb: 4, ast: 6, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 6, composite: 3.87, zScores: { pts: 0.06, reb: -0.045, ast: 1.419, stl: 0.195, blk: 1.882, tpm: -0.764, fgImpact: 0.502, ftImpact: 0.386, to: 0.23 } },
          { name: "Daniss Jenkins", min: 35, pts: 24, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 18, ftm: 10, fta: 11, composite: 0.8, zScores: { pts: 1.597, reb: -0.363, ast: 0.619, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -1.475, ftImpact: 1.807, to: -0.501 } },
          { name: "Paul Reed", min: 25, pts: 9, reb: 7, ast: 1, stl: 4, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 4.47, zScores: { pts: -0.176, reb: 0.908, ast: -0.581, stl: 3.048, blk: 1.882, tpm: -0.764, fgImpact: -0.054, ftImpact: -0.75, to: 0.96 } },
          { name: "Ronald Holland II", min: 13, pts: 6, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.2, zScores: { pts: -0.531, reb: -0.363, ast: -0.181, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 0.812, ftImpact: 0, to: 0.96 } },
          { name: "Javonte Green", min: 8, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.24, reb: -0.363, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.31, ftImpact: 0, to: 0.96 } },
          { name: "Kevin Huerter", min: 26, pts: 6, reb: 8, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: -0.531, reb: 1.226, ast: 1.019, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.428, ftImpact: 0, to: -0.501 } },
          { name: "Elijah Harkless", min: 14, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 3, composite: -6.54, zScores: { pts: -0.531, reb: -0.999, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.438, ftImpact: -1.784, to: -1.963 } }
        ]
      }
    },
      {
      id: "401910077",
      line: "Denver Nuggets 103 @ Philadelphia 76ers 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 103,
        players: [
          { name: "Aaron Gordon", min: 21, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.886, reb: -0.681, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -0.556, ftImpact: 0, to: 0.96 } },
          { name: "Cameron Johnson", min: 31, pts: 11, reb: 3, ast: 3, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: 0.06, reb: -0.363, ast: 0.219, stl: -0.756, blk: 0.623, tpm: 1.138, fgImpact: -0.674, ftImpact: 0, to: -0.501 } },
          { name: "Nikola Jokic", min: 39, pts: 18, reb: 13, ast: 11, stl: 1, blk: 2, to: 6, tpm: 1, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 6.73, zScores: { pts: 0.888, reb: 2.815, ast: 3.42, stl: 0.195, blk: 1.882, tpm: -0.13, fgImpact: 0.695, ftImpact: 0.386, to: -3.424 } },
          { name: "Jamal Murray", min: 36, pts: 39, reb: 3, ast: 3, stl: 1, blk: 1, to: 3, tpm: 7, fgm: 14, fga: 23, ftm: 4, fta: 4, composite: 10.07, zScores: { pts: 3.371, reb: -0.363, ast: 0.219, stl: 0.195, blk: 0.623, tpm: 3.675, fgImpact: 2.447, ftImpact: 1.136, to: -1.232 } },
          { name: "Christian Braun", min: 34, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: -2.5, zScores: { pts: -0.413, reb: 0.272, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.192, ftImpact: 0.284, to: -0.501 } },
          { name: "Alpha Diallo", min: 9, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -1.004, reb: -0.681, ast: -0.581, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: 0.96 } },
          { name: "Marvin Bagley III", min: 8, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.004, reb: -0.681, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.374, ftImpact: 0, to: 0.96 } },
          { name: "Zeke Nnaji", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.004, reb: -0.999, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.374, ftImpact: 0, to: 0.23 } },
          { name: "Trevon Brazile", min: 16, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.649, reb: -0.681, ast: -0.981, stl: -0.756, blk: 0.623, tpm: -0.13, fgImpact: 0.748, ftImpact: 0, to: 0.96 } },
          { name: "DeMar DeRozan", min: 10, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -4.79, zScores: { pts: -0.531, reb: -1.316, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.128, ftImpact: 0.568, to: -0.501 } },
          { name: "Julian Strawther", min: 17, pts: 4, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 2, fta: 2, composite: -2.22, zScores: { pts: -0.767, reb: -0.045, ast: -0.581, stl: 1.146, blk: -0.635, tpm: -0.764, fgImpact: -2.106, ftImpact: 0.568, to: 0.96 } },
          { name: "Ryan Nembhard", min: 15, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -0.767, reb: -0.999, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -1.112, ftImpact: 0, to: 0.96 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 119,
        players: [
          { name: "Jabari Walker", min: 24, pts: 6, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.531, reb: 0.908, ast: -0.581, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -1.358, ftImpact: 0, to: -0.501 } },
          { name: "Adem Bona", min: 27, pts: 14, reb: 15, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 6.48, zScores: { pts: 0.415, reb: 3.45, ast: 0.219, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: 1.379, ftImpact: 0, to: 0.96 } },
          { name: "Kentavious Caldwell-Pope", min: 34, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.531, reb: -0.045, ast: -0.981, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -0.802, ftImpact: 0, to: 0.96 } },
          { name: "Tyrese Maxey", min: 33, pts: 26, reb: 11, ast: 7, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 18, ftm: 11, fta: 11, composite: 11.41, zScores: { pts: 1.834, reb: 2.179, ast: 1.819, stl: 3.048, blk: -0.635, tpm: -0.13, fgImpact: -0.791, ftImpact: 3.125, to: 0.96 } },
          { name: "VJ Edgecombe", min: 32, pts: 26, reb: 3, ast: 4, stl: 2, blk: 1, to: 2, tpm: 5, fgm: 10, fga: 19, ftm: 1, fta: 1, composite: 7, zScores: { pts: 1.834, reb: -0.363, ast: 0.619, stl: 1.146, blk: 0.623, tpm: 2.407, fgImpact: 0.951, ftImpact: 0.284, to: -0.501 } },
          { name: "Justin Edwards", min: 30, pts: 14, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 14, ftm: 1, fta: 2, composite: 0.33, zScores: { pts: 0.415, reb: -0.045, ast: -0.981, stl: 1.146, blk: -0.635, tpm: 1.138, fgImpact: -0.919, ftImpact: -0.75, to: 0.96 } },
          { name: "Tacko Fall", min: 14, pts: 8, reb: 4, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.12, zScores: { pts: -0.294, reb: -0.045, ast: -0.581, stl: -0.756, blk: 3.141, tpm: -0.764, fgImpact: 1.186, ftImpact: 0, to: 0.23 } },
          { name: "Anfernee Simons", min: 23, pts: 13, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: -1.32, zScores: { pts: 0.297, reb: -1.316, ast: -0.581, stl: 0.195, blk: -0.635, tpm: 1.138, fgImpact: -1.048, ftImpact: 1.136, to: -0.501 } },
          { name: "Caleb Love", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.62, ftImpact: 0, to: 0.96 } },
          { name: "Labaron Philon Jr.", min: 15, pts: 6, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.531, reb: -0.363, ast: 0.219, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.192, ftImpact: 0, to: -0.501 } },
          { name: "Rayan Rupert", min: 4, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -1.24, reb: -0.363, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.31, ftImpact: 0, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910078",
      line: "Charlotte Hornets 99 @ Boston Celtics 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHA", name: "Charlotte Hornets", score: 99,
        players: [
          { name: "Moussa Diabate", min: 31, pts: 10, reb: 9, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 3.74, zScores: { pts: -0.058, reb: 1.543, ast: 0.219, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: 1.186, ftImpact: 0.568, to: 0.23 } },
          { name: "Brandon Miller", min: 35, pts: 12, reb: 3, ast: 3, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 18, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: 0.178, reb: -0.363, ast: 0.219, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -2.159, ftImpact: 0, to: -1.963 } },
          { name: "Naz Reid", min: 32, pts: 9, reb: 3, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 11, ftm: 4, fta: 4, composite: -3.3, zScores: { pts: -0.176, reb: -0.363, ast: -0.581, stl: 0.195, blk: 0.623, tpm: -0.13, fgImpact: -2.042, ftImpact: 1.136, to: -1.963 } },
          { name: "Grayson Allen", min: 27, pts: 10, reb: 9, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 1.1, zScores: { pts: -0.058, reb: 1.543, ast: 0.219, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -0.674, ftImpact: 0, to: 0.96 } },
          { name: "Coby White", min: 30, pts: 25, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 18, ftm: 5, fta: 5, composite: 4.12, zScores: { pts: 1.716, reb: -0.363, ast: 0.619, stl: 0.195, blk: -0.635, tpm: 1.773, fgImpact: -0.107, ftImpact: 1.42, to: -0.501 } },
          { name: "Grant Williams", min: 23, pts: 13, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 0, fta: 2, composite: 0.22, zScores: { pts: 0.297, reb: -0.045, ast: -0.581, stl: 0.195, blk: 0.623, tpm: 1.138, fgImpact: -0.299, ftImpact: -2.068, to: 0.96 } },
          { name: "Tidjane Salaun", min: 11, pts: 6, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.73, zScores: { pts: -0.531, reb: -0.999, ast: -0.581, stl: -0.756, blk: 0.623, tpm: -0.13, fgImpact: 0.128, ftImpact: 0.284, to: 0.23 } },
          { name: "Ryan Kalkbrenner", min: 16, pts: 4, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.77, zScores: { pts: -0.767, reb: -0.045, ast: -0.181, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: 0.748, ftImpact: 0, to: 0.96 } },
          { name: "Sion James", min: 13, pts: 6, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.531, reb: 0.59, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.502, ftImpact: 0, to: 0.23 } },
          { name: "Christian Anderson", min: 22, pts: 4, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.767, reb: 0.272, ast: 0.219, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -0.492, ftImpact: 0, to: 0.23 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 105,
        players: [
          { name: "Paul George", min: 33, pts: 21, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 2, fta: 2, composite: 1.92, zScores: { pts: 1.243, reb: -0.999, ast: 1.019, stl: 0.195, blk: -0.635, tpm: 1.138, fgImpact: -0.107, ftImpact: 0.568, to: -0.501 } },
          { name: "Jayson Tatum", min: 38, pts: 17, reb: 11, ast: 7, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 18, ftm: 7, fta: 7, composite: 1.94, zScores: { pts: 0.77, reb: 2.179, ast: 1.819, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -2.159, ftImpact: 1.988, to: -0.501 } },
          { name: "Neemias Queta", min: 24, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: -1.37, zScores: { pts: 0.178, reb: 0.272, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 1.25, ftImpact: 0.568, to: -0.501 } },
          { name: "Derrick White", min: 28, pts: 18, reb: 2, ast: 4, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 3.25, zScores: { pts: 0.888, reb: -0.681, ast: 0.619, stl: 0.195, blk: 0.623, tpm: 1.773, fgImpact: -0.235, ftImpact: 0.568, to: -0.501 } },
          { name: "Jordan Walsh", min: 18, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -1.004, reb: 0.272, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: 0.96 } },
          { name: "Sam Hauser", min: 19, pts: 9, reb: 1, ast: 1, stl: 3, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.64, zScores: { pts: -0.176, reb: -0.999, ast: -0.581, stl: 2.097, blk: 0.623, tpm: 1.138, fgImpact: -0.428, ftImpact: 0, to: 0.96 } },
          { name: "Luka Garza", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Mitchell Robinson", min: 18, pts: 2, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -1.004, reb: 0.272, ast: -0.581, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: 0.064, ftImpact: 0, to: 0.96 } },
          { name: "Mike Conley", min: 5, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.886, reb: -0.999, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.374, ftImpact: 0, to: 0.23 } },
          { name: "Payton Pritchard", min: 26, pts: 16, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 1.8, zScores: { pts: 0.651, reb: -0.363, ast: 1.019, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: 1.315, ftImpact: 0.568, to: -0.501 } },
          { name: "Baylor Scheierman", min: 16, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.25, zScores: { pts: -1.004, reb: -0.363, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: -0.501 } },
          { name: "Hugo Gonzalez", min: 10, pts: 3, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.886, reb: -0.999, ast: -0.181, stl: -0.756, blk: 0.623, tpm: -0.13, fgImpact: 0.374, ftImpact: 0, to: 0.23 } }
        ]
      }
    },
      {
      id: "401910079",
      line: "Orlando Magic 104 @ Dallas Mavericks 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 104,
        players: [
          { name: "Franz Wagner", min: 37, pts: 26, reb: 12, ast: 6, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 8, fga: 21, ftm: 9, fta: 10, composite: 4.01, zScores: { pts: 1.834, reb: 2.497, ast: 1.419, stl: -0.756, blk: 0.623, tpm: -0.13, fgImpact: -1.037, ftImpact: 1.523, to: -1.963 } },
          { name: "Wendell Carter Jr.", min: 35, pts: 7, reb: 9, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.9, zScores: { pts: -0.413, reb: 1.543, ast: -0.181, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: 0.192, ftImpact: -0.75, to: -0.501 } },
          { name: "Goga Bitadze", min: 18, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: -1, zScores: { pts: -0.649, reb: -0.999, ast: -0.981, stl: -0.756, blk: 1.882, tpm: -0.764, fgImpact: 0.748, ftImpact: 0.284, to: 0.23 } },
          { name: "Desmond Bane", min: 36, pts: 22, reb: 2, ast: 2, stl: 2, blk: 1, to: 4, tpm: 7, fgm: 7, fga: 18, ftm: 1, fta: 1, composite: 3.47, zScores: { pts: 1.361, reb: -0.681, ast: -0.181, stl: 1.146, blk: 0.623, tpm: 3.675, fgImpact: -0.791, ftImpact: 0.284, to: -1.963 } },
          { name: "Jalen Suggs", min: 23, pts: 4, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.24, zScores: { pts: -0.767, reb: -0.363, ast: 0.619, stl: 0.195, blk: -0.635, tpm: -0.13, fgImpact: -1.176, ftImpact: -0.75, to: -1.232 } },
          { name: "Tristan da Silva", min: 31, pts: 23, reb: 8, ast: 1, stl: 1, blk: 1, to: 0, tpm: 7, fgm: 8, fga: 9, ftm: 0, fta: 0, composite: 10.26, zScores: { pts: 1.479, reb: 1.226, ast: -0.581, stl: 0.195, blk: 0.623, tpm: 3.675, fgImpact: 2.683, ftImpact: 0, to: 0.96 } },
          { name: "Nikola Vucevic", min: 15, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -0.531, reb: -0.999, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.428, ftImpact: 0, to: 0.23 } },
          { name: "Kevin Porter Jr.", min: 13, pts: 0, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -1.24, reb: 0.272, ast: 0.219, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -1.55, ftImpact: 0, to: 0.96 } },
          { name: "Anthony Black", min: 32, pts: 11, reb: 8, ast: 8, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 12, ftm: 5, fta: 6, composite: -1.16, zScores: { pts: 0.06, reb: 1.226, ast: 2.219, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -1.668, ftImpact: 0.386, to: -1.232 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 96,
        players: [
          { name: "Daniel Gafford", min: 33, pts: 5, reb: 8, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -1.14, zScores: { pts: -0.649, reb: 1.226, ast: -0.981, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: -0.492, ftImpact: -0.75, to: -0.501 } },
          { name: "P.J. Washington", min: 44, pts: 19, reb: 8, ast: 0, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 15, ftm: 3, fta: 4, composite: 3.99, zScores: { pts: 1.006, reb: 1.226, ast: -0.981, stl: 2.097, blk: -0.635, tpm: 1.773, fgImpact: -0.545, ftImpact: -0.182, to: 0.23 } },
          { name: "Cooper Flagg", min: 40, pts: 28, reb: 8, ast: 10, stl: 5, blk: 2, to: 3, tpm: 1, fgm: 10, fga: 24, ftm: 7, fta: 8, composite: 11.19, zScores: { pts: 2.07, reb: 1.226, ast: 3.02, stl: 3.999, blk: 1.882, tpm: -0.13, fgImpact: -0.599, ftImpact: 0.954, to: -1.232 } },
          { name: "Zaccharie Risacher", min: 22, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.531, reb: -0.681, ast: -0.981, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: -0.118, ftImpact: 0, to: 0.96 } },
          { name: "Kyrie Irving", min: 37, pts: 15, reb: 5, ast: 6, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 5, fta: 5, composite: 3.54, zScores: { pts: 0.533, reb: 0.272, ast: 1.419, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: -0.609, ftImpact: 1.42, to: -0.501 } },
          { name: "Naji Marshall", min: 19, pts: 4, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -1.62, zScores: { pts: -0.767, reb: 0.272, ast: -0.181, stl: 1.146, blk: -0.635, tpm: -0.764, fgImpact: -1.486, ftImpact: 0.568, to: 0.23 } },
          { name: "Santi Aldama", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Morez Johnson Jr.", min: 15, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: -0.98, zScores: { pts: -0.058, reb: -0.363, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.812, ftImpact: 1.136, to: 0.23 } },
          { name: "Max Christie", min: 16, pts: 7, reb: 0, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.413, reb: -1.316, ast: -0.981, stl: -0.756, blk: 1.882, tpm: -0.13, fgImpact: 0.502, ftImpact: 0, to: 0.23 } },
          { name: "Walter Clayton Jr.", min: 12, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.17, zScores: { pts: -1.004, reb: -0.681, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: -0.501 } }
        ]
      }
    },
      {
      id: "401910080",
      line: "New York Knicks 103 @ Milwaukee Bucks 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 103,
        players: [
          { name: "OG Anunoby", min: 37, pts: 20, reb: 12, ast: 7, stl: 1, blk: 3, to: 2, tpm: 3, fgm: 5, fga: 14, ftm: 7, fta: 10, composite: 7.38, zScores: { pts: 1.124, reb: 2.497, ast: 1.819, stl: 0.195, blk: 3.141, tpm: 1.138, fgImpact: -0.919, ftImpact: -1.114, to: -0.501 } },
          { name: "James Wiseman", min: 19, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.531, reb: -0.363, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 1.122, ftImpact: 0, to: 0.96 } },
          { name: "Josh Hart", min: 35, pts: 17, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 5, fgm: 5, fga: 8, ftm: 2, fta: 5, composite: 2.39, zScores: { pts: 0.77, reb: 0.272, ast: 0.219, stl: 0.195, blk: 0.623, tpm: 2.407, fgImpact: 0.941, ftImpact: -2.534, to: -0.501 } },
          { name: "Mikal Bridges", min: 35, pts: 16, reb: 3, ast: 2, stl: 2, blk: 2, to: 2, tpm: 4, fgm: 6, fga: 22, ftm: 0, fta: 0, composite: 1.69, zScores: { pts: 0.651, reb: -0.363, ast: -0.181, stl: 1.146, blk: 1.882, tpm: 1.773, fgImpact: -2.715, ftImpact: 0, to: -0.501 } },
          { name: "Jalen Brunson", min: 38, pts: 13, reb: 3, ast: 9, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 18, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: 0.297, reb: -0.363, ast: 2.62, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -1.475, ftImpact: 0, to: 0.23 } },
          { name: "Mohamed Diawara", min: 18, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.14, zScores: { pts: 0.178, reb: -0.363, ast: -0.581, stl: -0.756, blk: -0.635, tpm: 1.773, fgImpact: 0.566, ftImpact: 0, to: 0.96 } },
          { name: "Landry Shamet", min: 28, pts: 11, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 0.14, zScores: { pts: 0.06, reb: -0.363, ast: 0.219, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: -0.054, ftImpact: -0.75, to: 0.96 } },
          { name: "Jose Alvarado", min: 10, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.24, reb: -0.999, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.31, ftImpact: 0, to: 0.96 } },
          { name: "Miles McBride", min: 20, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 1.03, zScores: { pts: -0.294, reb: -0.045, ast: -0.181, stl: 1.146, blk: -0.635, tpm: 0.504, fgImpact: -0.428, ftImpact: 0, to: 0.96 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 114,
        players: [
          { name: "Kyle Kuzma", min: 30, pts: 23, reb: 8, ast: 4, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 9, fga: 15, ftm: 2, fta: 3, composite: 6.86, zScores: { pts: 1.479, reb: 1.226, ast: 0.619, stl: -0.756, blk: 1.882, tpm: 1.138, fgImpact: 1.507, ftImpact: -0.466, to: 0.23 } },
          { name: "Jaime Jaquez Jr.", min: 21, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.767, reb: -0.363, ast: 0.219, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -1.422, ftImpact: 0, to: 0.96 } },
          { name: "Kel'el Ware", min: 30, pts: 18, reb: 13, ast: 2, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 4, fta: 4, composite: 10.1, zScores: { pts: 0.888, reb: 2.815, ast: -0.181, stl: 2.097, blk: 1.882, tpm: -0.764, fgImpact: 1.999, ftImpact: 1.136, to: 0.23 } },
          { name: "Tyler Herro", min: 35, pts: 19, reb: 5, ast: 7, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 18, ftm: 2, fta: 3, composite: 0.36, zScores: { pts: 1.006, reb: 0.272, ast: 1.819, stl: -0.756, blk: -0.635, tpm: 1.138, fgImpact: -0.791, ftImpact: -0.466, to: -1.232 } },
          { name: "Ryan Rollins", min: 33, pts: 13, reb: 0, ast: 6, stl: 0, blk: 1, to: 4, tpm: 3, fgm: 5, fga: 15, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: 0.297, reb: -1.316, ast: 1.419, stl: -0.756, blk: 0.623, tpm: 1.138, fgImpact: -1.229, ftImpact: 0, to: -1.963 } },
          { name: "Pete Nance", min: 18, pts: 8, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.294, reb: 0.272, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: 1.122, ftImpact: 0, to: -0.501 } },
          { name: "Ousmane Dieng", min: 23, pts: 7, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 4, composite: -5.39, zScores: { pts: -0.413, reb: -0.363, ast: 0.619, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.192, ftImpact: -4.136, to: 0.23 } },
          { name: "Nate Ament", min: 10, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.44, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -1.24, ftImpact: 0, to: 0.23 } },
          { name: "AJ Green", min: 20, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.86, zScores: { pts: 0.178, reb: -0.045, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 1.773, fgImpact: 0.566, ftImpact: 0, to: 0.96 } },
          { name: "Brayden Burries", min: 19, pts: 10, reb: 9, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 2.76, zScores: { pts: -0.058, reb: 1.543, ast: -0.581, stl: 0.195, blk: -0.635, tpm: -0.13, fgImpact: 1.186, ftImpact: 0.284, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910081",
      line: "Los Angeles Lakers 129 @ New Orleans Pelicans 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 129,
        players: [
          { name: "Jake LaRavia", min: 19, pts: 2, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -1.004, reb: -0.045, ast: -0.181, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: -0.556, ftImpact: 0, to: 0.96 } },
          { name: "Walker Kessler", min: 32, pts: 11, reb: 10, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 3, composite: 1.55, zScores: { pts: 0.06, reb: 1.861, ast: -0.981, stl: 1.146, blk: 1.882, tpm: -0.764, fgImpact: 0.631, ftImpact: -1.784, to: -0.501 } },
          { name: "Matisse Thybulle", min: 11, pts: 2, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -1.004, reb: -0.999, ast: -0.981, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: 0.23 } },
          { name: "Luka Doncic", min: 38, pts: 45, reb: 12, ast: 11, stl: 5, blk: 1, to: 7, tpm: 7, fgm: 13, fga: 25, ftm: 12, fta: 15, composite: 15.59, zScores: { pts: 4.08, reb: 2.497, ast: 3.42, stl: 3.999, blk: 0.623, tpm: 3.675, fgImpact: 1.143, ftImpact: 0.307, to: -4.155 } },
          { name: "Austin Reaves", min: 38, pts: 19, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 19, ftm: 3, fta: 4, composite: -0.36, zScores: { pts: 1.006, reb: -0.045, ast: 0.619, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -1.101, ftImpact: -0.182, to: 0.23 } },
          { name: "Jarred Vanderbilt", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.24, reb: -0.363, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Sandro Mamukelashvili", min: 17, pts: 7, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.413, reb: -0.681, ast: -0.581, stl: 0.195, blk: 1.882, tpm: -0.13, fgImpact: 0.192, ftImpact: 0, to: 0.96 } },
          { name: "Ziaire Williams", min: 25, pts: 20, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 12, ftm: 3, fta: 5, composite: 2.59, zScores: { pts: 1.124, reb: -0.045, ast: -0.581, stl: 0.195, blk: -0.635, tpm: 2.407, fgImpact: 0.385, ftImpact: -1.216, to: 0.96 } },
          { name: "Adou Thiero", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: 1.882, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Collin Sexton", min: 12, pts: 9, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -1.26, zScores: { pts: -0.176, reb: -0.363, ast: -0.181, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 1.186, ftImpact: -0.75, to: 0.23 } },
          { name: "Quentin Grimes", min: 32, pts: 14, reb: 2, ast: 4, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 1.11, zScores: { pts: 0.415, reb: -0.681, ast: 0.619, stl: -0.756, blk: 0.623, tpm: 0.504, fgImpact: 0.321, ftImpact: 0.568, to: -0.501 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 123,
        players: [
          { name: "Zion Williamson", min: 35, pts: 18, reb: 5, ast: 5, stl: 1, blk: 5, to: 1, tpm: 0, fgm: 8, fga: 12, ftm: 2, fta: 6, composite: 5.68, zScores: { pts: 0.888, reb: 0.272, ast: 1.019, stl: 0.195, blk: 5.659, tpm: -0.764, fgImpact: 1.753, ftImpact: -3.568, to: 0.23 } },
          { name: "Trey Murphy III", min: 35, pts: 21, reb: 6, ast: 3, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 6, fga: 17, ftm: 6, fta: 8, composite: -1.47, zScores: { pts: 1.243, reb: 0.59, ast: 0.219, stl: 0.195, blk: -0.635, tpm: 1.138, fgImpact: -1.165, ftImpact: -0.364, to: -2.693 } },
          { name: "Yves Missi", min: 17, pts: 2, reb: 9, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 2, composite: -4.68, zScores: { pts: -1.004, reb: 1.543, ast: -0.581, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: -1.176, ftImpact: -2.068, to: -0.501 } },
          { name: "Bryce McGowens", min: 31, pts: 22, reb: 6, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 14, ftm: 1, fta: 1, composite: 5.42, zScores: { pts: 1.361, reb: 0.59, ast: 0.219, stl: 1.146, blk: -0.635, tpm: 1.138, fgImpact: 1.817, ftImpact: 0.284, to: -0.501 } },
          { name: "Jeremiah Fears", min: 34, pts: 20, reb: 7, ast: 10, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 21, ftm: 4, fta: 4, composite: 5.66, zScores: { pts: 1.124, reb: 0.908, ast: 3.02, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: -1.037, ftImpact: 1.136, to: -0.501 } },
          { name: "Saddiq Bey", min: 32, pts: 20, reb: 4, ast: 3, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 3, fta: 3, composite: 6.16, zScores: { pts: 1.124, reb: -0.045, ast: 0.219, stl: 1.146, blk: 0.623, tpm: 1.138, fgImpact: 0.139, ftImpact: 0.852, to: 0.96 } },
          { name: "Trendon Watford", min: 18, pts: 2, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -1.004, reb: -0.045, ast: -0.581, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 0.374, ftImpact: 0, to: 0.96 } },
          { name: "Derik Queen", min: 20, pts: 12, reb: 10, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 5.23, zScores: { pts: 0.178, reb: 1.861, ast: -0.581, stl: 0.195, blk: 3.141, tpm: -0.764, fgImpact: 0.566, ftImpact: 1.136, to: -0.501 } },
          { name: "Jordan Poole", min: 19, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 1, composite: -3.53, zScores: { pts: -0.531, reb: -1.316, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -0.492, ftImpact: 0.284, to: 0.23 } }
        ]
      }
    },
      {
      id: "401910082",
      line: "Brooklyn Nets 119 @ Oklahoma City Thunder 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 119,
        players: [
          { name: "Julius Randle", min: 37, pts: 18, reb: 5, ast: 7, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 14, ftm: 6, fta: 6, composite: 3.25, zScores: { pts: 0.888, reb: 0.272, ast: 1.819, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.235, ftImpact: 1.704, to: 0.96 } },
          { name: "Michael Porter Jr.", min: 41, pts: 35, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 12, fga: 23, ftm: 5, fta: 6, composite: 6.24, zScores: { pts: 2.898, reb: 0.908, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 3.041, fgImpact: 1.079, ftImpact: 0.386, to: -0.501 } },
          { name: "Danny Wolf", min: 27, pts: 11, reb: 11, ast: 1, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 3.97, zScores: { pts: 0.06, reb: 2.179, ast: -0.581, stl: 1.146, blk: 0.623, tpm: 0.504, fgImpact: 0.256, ftImpact: 0.284, to: -0.501 } },
          { name: "Day'Ron Sharpe", min: 28, pts: 8, reb: 3, ast: 8, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 3.98, zScores: { pts: -0.294, reb: -0.363, ast: 2.219, stl: 2.097, blk: -0.635, tpm: -0.764, fgImpact: 0.192, ftImpact: 0.568, to: 0.96 } },
          { name: "Mikel Brown Jr.", min: 29, pts: 24, reb: 6, ast: 3, stl: 0, blk: 1, to: 1, tpm: 5, fgm: 8, fga: 14, ftm: 3, fta: 3, composite: 6.9, zScores: { pts: 1.597, reb: 0.59, ast: 0.219, stl: -0.756, blk: 0.623, tpm: 2.407, fgImpact: 1.133, ftImpact: 0.852, to: 0.23 } },
          { name: "Grant Nelson", min: 9, pts: 0, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -1.24, reb: -0.363, ast: -0.581, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Noah Clowney", min: 27, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: -0.68, zScores: { pts: 0.178, reb: 0.59, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -0.609, ftImpact: 0, to: 0.23 } },
          { name: "Keon Ellis", min: 24, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.294, reb: -0.045, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: -1.048, ftImpact: 0, to: 0.23 } },
          { name: "Egor Demin", min: 18, pts: 3, reb: 1, ast: 6, stl: 0, blk: 2, to: 4, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.886, reb: -0.999, ast: 1.419, stl: -0.756, blk: 1.882, tpm: -0.13, fgImpact: -1.176, ftImpact: 0, to: -1.963 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 111,
        players: [
          { name: "Isaiah Hartenstein", min: 26, pts: 2, reb: 11, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -1.004, reb: 2.179, ast: 0.219, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.246, ftImpact: 0, to: 0.23 } },
          { name: "Kenrich Williams", min: 23, pts: 10, reb: 1, ast: 1, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 1, fta: 4, composite: -0.4, zScores: { pts: -0.058, reb: -0.999, ast: -0.581, stl: 0.195, blk: 1.882, tpm: 1.138, fgImpact: -0.118, ftImpact: -2.818, to: 0.96 } },
          { name: "Shai Gilgeous-Alexander", min: 36, pts: 33, reb: 7, ast: 8, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 9, fga: 25, ftm: 13, fta: 13, composite: 10.81, zScores: { pts: 2.662, reb: 0.908, ast: 2.219, stl: 2.097, blk: -0.635, tpm: 0.504, fgImpact: -1.593, ftImpact: 3.693, to: 0.96 } },
          { name: "Ajay Mitchell", min: 31, pts: 13, reb: 2, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: -1.21, zScores: { pts: 0.297, reb: -0.681, ast: 0.619, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.011, ftImpact: 0.568, to: -0.501 } },
          { name: "Bennett Stirtz", min: 20, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: -3.2, zScores: { pts: -0.531, reb: -0.681, ast: -0.581, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -1.732, ftImpact: 0.568, to: 0.96 } },
          { name: "Brooks Barnhizer", min: 1, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.004, reb: -1.316, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.064, ftImpact: 0, to: 0.96 } },
          { name: "Aday Mara", min: 21, pts: 12, reb: 8, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 9, composite: -0.7, zScores: { pts: 0.178, reb: 1.226, ast: -0.181, stl: 0.195, blk: 1.882, tpm: -0.764, fgImpact: 0.566, ftImpact: -4.034, to: 0.23 } },
          { name: "Alex Caruso", min: 27, pts: 19, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 9, ftm: 3, fta: 4, composite: 1.28, zScores: { pts: 1.006, reb: -0.045, ast: 0.619, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: 1.999, ftImpact: -0.182, to: -1.232 } },
          { name: "Micah Peavy", min: 17, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -1.24, reb: 0.272, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Jared McCain", min: 27, pts: 12, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.66, zScores: { pts: 0.178, reb: -1.316, ast: -0.581, stl: 0.195, blk: 0.623, tpm: 0.504, fgImpact: 0.256, ftImpact: 0.568, to: 0.23 } },
          { name: "Nique Clifford", min: 11, pts: 2, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.004, reb: 0.272, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.556, ftImpact: 0, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910085",
      line: "Indiana Pacers 127 @ Atlanta Hawks 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 127,
        players: [
          { name: "Pascal Siakam", min: 33, pts: 24, reb: 8, ast: 2, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 10, fga: 18, ftm: 1, fta: 2, composite: 5.12, zScores: { pts: 1.597, reb: 1.226, ast: -0.181, stl: -0.756, blk: 0.623, tpm: 1.138, fgImpact: 1.261, ftImpact: -0.75, to: 0.96 } },
          { name: "Ivica Zubac", min: 19, pts: 12, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 4, composite: 1.61, zScores: { pts: 0.178, reb: -0.045, ast: -0.181, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 1.496, ftImpact: 1.136, to: 0.23 } },
          { name: "Andrew Nembhard", min: 35, pts: 10, reb: 2, ast: 12, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 3, fga: 13, ftm: 2, fta: 3, composite: 2.72, zScores: { pts: -0.058, reb: -0.681, ast: 3.82, stl: 0.195, blk: 1.882, tpm: 0.504, fgImpact: -1.978, ftImpact: -0.466, to: -0.501 } },
          { name: "Aaron Nesmith", min: 32, pts: 16, reb: 4, ast: 3, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: -0.35, zScores: { pts: 0.651, reb: -0.045, ast: 0.219, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: 0.321, ftImpact: 1.136, to: -2.693 } },
          { name: "Braden Smith", min: 26, pts: 8, reb: 4, ast: 11, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.95, zScores: { pts: -0.294, reb: -0.045, ast: 3.42, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: -0.428, ftImpact: 0, to: 0.23 } },
          { name: "Larry Nance Jr.", min: 8, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.44, zScores: { pts: -0.531, reb: -0.363, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.438, ftImpact: 0.284, to: 0.23 } },
          { name: "Obi Toppin", min: 16, pts: 8, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.294, reb: -0.681, ast: 0.219, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: 0.812, ftImpact: 0, to: -0.501 } },
          { name: "Jalen Slawson", min: 12, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.767, reb: -0.681, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.438, ftImpact: 0, to: 0.96 } },
          { name: "Jay Huff", min: 20, pts: 12, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: -1.65, zScores: { pts: 0.178, reb: -0.045, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 0.941, ftImpact: 0.284, to: -0.501 } },
          { name: "Kelly Oubre Jr.", min: 24, pts: 14, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 5, fta: 6, composite: 3, zScores: { pts: 0.415, reb: -0.363, ast: -0.181, stl: 2.097, blk: -0.635, tpm: -0.13, fgImpact: 1.186, ftImpact: 0.386, to: 0.23 } },
          { name: "Quenton Jackson", min: 14, pts: 13, reb: 1, ast: 3, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 4, fta: 6, composite: 2.06, zScores: { pts: 0.297, reb: -0.999, ast: 0.219, stl: 2.097, blk: -0.635, tpm: -0.13, fgImpact: 1.186, ftImpact: -0.932, to: 0.96 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 119,
        players: [
          { name: "Onyeka Okongwu", min: 31, pts: 11, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: 0.06, reb: -0.363, ast: -0.581, stl: 0.195, blk: 0.623, tpm: -0.13, fgImpact: 0.941, ftImpact: 0, to: 0.23 } },
          { name: "Jalen Johnson", min: 34, pts: 26, reb: 8, ast: 4, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 12, fga: 19, ftm: 1, fta: 4, composite: -1.03, zScores: { pts: 1.834, reb: 1.226, ast: 0.619, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: 2.319, ftImpact: -2.818, to: -2.693 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 9, reb: 2, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 14, ftm: 3, fta: 3, composite: -1.06, zScores: { pts: -0.176, reb: -0.681, ast: 0.219, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: -2.288, ftImpact: 0.852, to: 0.96 } },
          { name: "Dyson Daniels", min: 36, pts: 16, reb: 7, ast: 6, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 4, composite: 3.05, zScores: { pts: 0.651, reb: 0.908, ast: 1.419, stl: 2.097, blk: -0.635, tpm: -0.764, fgImpact: 1.379, ftImpact: -1.5, to: -0.501 } },
          { name: "Kingston Flemings", min: 25, pts: 11, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: -0.9, zScores: { pts: 0.06, reb: 0.272, ast: 0.619, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.256, ftImpact: -0.182, to: 0.23 } },
          { name: "Corey Kispert", min: 15, pts: 16, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 4, ftm: 4, fta: 4, composite: 2.23, zScores: { pts: 0.651, reb: -0.681, ast: -0.981, stl: -0.756, blk: -0.635, tpm: 1.773, fgImpact: 1.496, ftImpact: 1.136, to: 0.23 } },
          { name: "Zuby Ejiofor", min: 17, pts: 7, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -0.24, zScores: { pts: -0.413, reb: 0.272, ast: 0.619, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.438, ftImpact: -0.182, to: 0.23 } },
          { name: "Luguentz Dort", min: 24, pts: 7, reb: 0, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -0.413, reb: -1.316, ast: -0.581, stl: 1.146, blk: -0.635, tpm: -0.13, fgImpact: -0.738, ftImpact: 0, to: -1.232 } },
          { name: "Aaron Wiggins", min: 26, pts: 16, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 13, ftm: 1, fta: 1, composite: 0.36, zScores: { pts: 0.651, reb: -0.045, ast: -0.581, stl: -0.756, blk: -0.635, tpm: 1.138, fgImpact: 0.075, ftImpact: 0.284, to: 0.23 } }
        ]
      }
    },
      {
      id: "401910088",
      line: "Toronto Raptors 109 @ San Antonio Spurs 120 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 109,
        players: [
          { name: "Jamison Battle", min: 31, pts: 10, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.058, reb: 0.908, ast: -0.981, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: -0.364, ftImpact: 0, to: -0.501 } },
          { name: "Allen Graves", min: 37, pts: 25, reb: 8, ast: 3, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 9, fga: 17, ftm: 4, fta: 4, composite: 8.01, zScores: { pts: 1.716, reb: 1.226, ast: 0.219, stl: 2.097, blk: -0.635, tpm: 1.138, fgImpact: 0.887, ftImpact: 1.136, to: 0.23 } },
          { name: "Jakob Poeltl", min: 30, pts: 16, reb: 10, ast: 5, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 3.35, zScores: { pts: 0.651, reb: 1.861, ast: 1.019, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 1.379, ftImpact: 0.568, to: -1.232 } },
          { name: "Jamal Shead", min: 37, pts: 23, reb: 1, ast: 9, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 18, ftm: 7, fta: 8, composite: 5.77, zScores: { pts: 1.479, reb: -0.999, ast: 2.62, stl: 1.146, blk: 0.623, tpm: 0.504, fgImpact: -0.791, ftImpact: 0.954, to: 0.23 } },
          { name: "Ja'Kobe Walter", min: 20, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3.48, zScores: { pts: -0.294, reb: -0.681, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.13, fgImpact: -0.428, ftImpact: -0.75, to: 0.23 } },
          { name: "Kyle Anderson", min: 10, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -4.44, zScores: { pts: -1.004, reb: -0.363, ast: 0.219, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -0.246, ftImpact: -2.068, to: 0.23 } },
          { name: "Trayce Jackson-Davis", min: 5, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.52, zScores: { pts: -1.24, reb: -0.363, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -0.62, ftImpact: -2.068, to: 0.96 } },
          { name: "Nate Bittle", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: 0.623, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: -0.501 } },
          { name: "Malachi Smith", min: 16, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: -1.15, zScores: { pts: -0.058, reb: -0.363, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.876, ftImpact: 0.568, to: 0.96 } },
          { name: "Jaden Bradley", min: 13, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -5.19, zScores: { pts: -0.886, reb: -0.999, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.62, ftImpact: -0.182, to: 0.23 } },
          { name: "Alijah Martin", min: 32, pts: 12, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 5, composite: -2.73, zScores: { pts: 0.178, reb: -0.363, ast: 0.219, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.011, ftImpact: -2.534, to: 0.96 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 120,
        players: [
          { name: "Julian Champagnie", min: 28, pts: 0, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -1.24, reb: 0.272, ast: -0.181, stl: 0.195, blk: 0.623, tpm: -0.764, fgImpact: -1.55, ftImpact: 0, to: 0.23 } },
          { name: "Victor Wembanyama", min: 35, pts: 34, reb: 11, ast: 5, stl: 2, blk: 2, to: 2, tpm: 3, fgm: 11, fga: 19, ftm: 9, fta: 10, composite: 12.8, zScores: { pts: 2.78, reb: 2.179, ast: 1.019, stl: 1.146, blk: 1.882, tpm: 1.138, fgImpact: 1.635, ftImpact: 1.523, to: -0.501 } },
          { name: "De'Aaron Fox", min: 33, pts: 19, reb: 3, ast: 5, stl: 0, blk: 2, to: 4, tpm: 2, fgm: 7, fga: 11, ftm: 3, fta: 4, composite: 2.53, zScores: { pts: 1.006, reb: -0.363, ast: 1.019, stl: -0.756, blk: 1.882, tpm: 0.504, fgImpact: 1.379, ftImpact: -0.182, to: -1.963 } },
          { name: "Devin Vassell", min: 32, pts: 17, reb: 3, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 4.88, zScores: { pts: 0.77, reb: -0.363, ast: 0.219, stl: 0.195, blk: 0.623, tpm: 0.504, fgImpact: 1.689, ftImpact: 0.284, to: 0.96 } },
          { name: "Dylan Harper", min: 30, pts: 31, reb: 4, ast: 4, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 13, fga: 19, ftm: 5, fta: 7, composite: 1.24, zScores: { pts: 2.425, reb: -0.045, ast: 0.619, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 3.003, ftImpact: -0.648, to: -1.963 } },
          { name: "Harrison Barnes", min: 13, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 4, composite: -3.65, zScores: { pts: -0.767, reb: -1.316, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.93, ftImpact: 1.136, to: 0.96 } },
          { name: "Keldon Johnson", min: 18, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.22, zScores: { pts: -1.004, reb: -0.363, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.31, ftImpact: 0.568, to: 0.23 } },
          { name: "Carter Bryant", min: 26, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -0.47, zScores: { pts: -0.649, reb: 0.908, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -0.556, ftImpact: 0.568, to: 0.96 } },
          { name: "Luke Kornet", min: 13, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.45, zScores: { pts: -0.767, reb: -0.363, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.064, ftImpact: 0.568, to: 0.23 } },
          { name: "Jordan McLaughlin", min: 12, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.97, zScores: { pts: -0.767, reb: -1.316, ast: -0.581, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0.374, ftImpact: 0.568, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910083",
      line: "Sacramento Kings 101 @ Phoenix Suns 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 101,
        players: [
          { name: "Domantas Sabonis", min: 33, pts: 21, reb: 11, ast: 6, stl: 0, blk: 0, to: 6, tpm: 0, fgm: 9, fga: 13, ftm: 3, fta: 7, composite: -1.9, zScores: { pts: 1.243, reb: 2.179, ast: 1.419, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 2.127, ftImpact: -3.284, to: -3.424 } },
          { name: "De'Andre Hunter", min: 35, pts: 9, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: -1.64, zScores: { pts: -0.176, reb: -0.681, ast: -0.181, stl: 1.146, blk: -0.635, tpm: -0.13, fgImpact: -1.048, ftImpact: 0.568, to: -0.501 } },
          { name: "Keegan Murray", min: 30, pts: 6, reb: 5, ast: 3, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: -0.531, reb: 0.272, ast: 0.219, stl: 1.146, blk: 0.623, tpm: -0.764, fgImpact: -1.048, ftImpact: 0, to: 0.96 } },
          { name: "Emanuel Sharp", min: 29, pts: 17, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: 0.77, reb: -0.045, ast: -0.581, stl: 0.195, blk: -0.635, tpm: 1.138, fgImpact: 1.999, ftImpact: 0, to: -0.501 } },
          { name: "Darius Acuff Jr.", min: 34, pts: 23, reb: 3, ast: 4, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 8, fga: 22, ftm: 3, fta: 3, composite: 4.79, zScores: { pts: 1.479, reb: -0.363, ast: 0.619, stl: 0.195, blk: 0.623, tpm: 1.773, fgImpact: -1.347, ftImpact: 0.852, to: 0.96 } },
          { name: "Leaky Black", min: 22, pts: 9, reb: 4, ast: 2, stl: 4, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 4.05, zScores: { pts: -0.176, reb: -0.045, ast: -0.181, stl: 3.048, blk: 0.623, tpm: -0.13, fgImpact: -0.054, ftImpact: 0, to: 0.96 } },
          { name: "Precious Achiuwa", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.33, zScores: { pts: -1.004, reb: -0.681, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.31, ftImpact: 0.568, to: 0.23 } },
          { name: "Dylan Cardwell", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.53, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: -2.068, to: 0.96 } },
          { name: "Maxime Raynaud", min: 11, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -2.31, zScores: { pts: -0.531, reb: -0.681, ast: -0.181, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0.438, ftImpact: 0.568, to: 0.23 } },
          { name: "Gabe Vincent", min: 14, pts: 6, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.531, reb: -1.316, ast: -0.581, stl: 0.195, blk: -0.635, tpm: 0.504, fgImpact: -0.492, ftImpact: 0, to: -0.501 } },
          { name: "Daeqwon Plowden", min: 19, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -3.82, zScores: { pts: -1.004, reb: -0.363, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -1.24, ftImpact: 0.568, to: 0.96 } }
        ]
      },
      home: {
        abbr: "PHX", name: "Phoenix Suns", score: 116,
        players: [
          { name: "Dillon Brooks", min: 27, pts: 20, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 0.28, zScores: { pts: 1.124, reb: -0.363, ast: -0.181, stl: -0.756, blk: -0.635, tpm: 0.504, fgImpact: 1.817, ftImpact: 0, to: -1.232 } },
          { name: "Miles Bridges", min: 28, pts: 13, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 2.04, zScores: { pts: 0.297, reb: -0.045, ast: 0.619, stl: 0.195, blk: -0.635, tpm: -0.13, fgImpact: 0.941, ftImpact: 0.568, to: 0.23 } },
          { name: "Khaman Maluach", min: 26, pts: 11, reb: 11, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 2.23, zScores: { pts: 0.06, reb: 2.179, ast: -0.981, stl: -0.756, blk: 1.882, tpm: -0.764, fgImpact: 0.256, ftImpact: 0.852, to: -0.501 } },
          { name: "Devin Booker", min: 35, pts: 31, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 10, fga: 20, ftm: 8, fta: 10, composite: 4.36, zScores: { pts: 2.425, reb: 0.272, ast: 0.619, stl: 0.195, blk: -0.635, tpm: 1.138, fgImpact: 0.641, ftImpact: 0.205, to: -0.501 } },
          { name: "Collin Gillespie", min: 29, pts: 17, reb: 8, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 2.93, zScores: { pts: 0.77, reb: 1.226, ast: 0.619, stl: -0.756, blk: -0.635, tpm: 1.138, fgImpact: 1.069, ftImpact: 0, to: -0.501 } },
          { name: "Oso Ighodaro", min: 20, pts: 4, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -0.767, reb: -0.681, ast: 0.219, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.182, ftImpact: 0, to: 0.23 } },
          { name: "Ryan Dunn", min: 12, pts: 10, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: 0.65, zScores: { pts: -0.058, reb: 0.908, ast: -0.981, stl: 1.146, blk: -0.635, tpm: 0.504, fgImpact: 0.566, ftImpact: -1.034, to: 0.23 } },
          { name: "Koa Peat", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.42, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Rasheer Fleming", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: 0.195, blk: -0.635, tpm: -0.764, fgImpact: -0.62, ftImpact: 0, to: 0.23 } },
          { name: "Duop Reath", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -1.24, reb: -0.999, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: -0.62, ftImpact: 0, to: 0.96 } },
          { name: "Luke Kennard", min: 23, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.649, reb: -0.681, ast: -0.581, stl: -0.756, blk: -0.635, tpm: -0.13, fgImpact: -0.492, ftImpact: 0, to: 0.23 } },
          { name: "Jordan Goodwin", min: 27, pts: 5, reb: 7, ast: 7, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.649, reb: 0.908, ast: 1.819, stl: 1.146, blk: -0.635, tpm: -0.13, fgImpact: -0.802, ftImpact: 0, to: -1.963 } },
          { name: "Jamaree Bouyea", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.46, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.23 } },
          { name: "Pat Spencer", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.24, reb: -1.316, ast: -0.981, stl: -0.756, blk: -0.635, tpm: -0.764, fgImpact: 0, ftImpact: 0, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910084",
      line: "Minnesota Timberwolves @ LA Clippers (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: null,
        players: [

        ]
      }
    }
    ]
  }
  },
  "nba-preseason": {

  }
};
