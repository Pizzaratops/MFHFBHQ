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
  "ncaab": {
    "2026-11-26": {
    games: [
      {
      id: "401920531",
      line: "Texas Tech Red Raiders 62 @ Oregon Ducks 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 62,
        players: [
          { name: "Jamichael Stillwell", min: 32, pts: 12, reb: 11, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: 1.81, zScores: { pts: 0.548, reb: 2.825, ast: -0.26, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.023, ftImpact: -0.672, to: 0.133 } },
          { name: "Darrion Williams", min: 27, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.707, reb: -0.461, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.946, ftImpact: 0, to: -0.719 } },
          { name: "Donovan Atwell", min: 37, pts: 17, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 5, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 5.64, zScores: { pts: 1.245, reb: 0.269, ast: -0.26, stl: -0.719, blk: 0.628, tpm: 3.446, fgImpact: 0.9, ftImpact: 0, to: 0.133 } },
          { name: "Cruz Davis", min: 38, pts: 18, reb: 3, ast: 3, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 13, ftm: 5, fta: 8, composite: -0.46, zScores: { pts: 1.385, reb: -0.096, ast: 0.746, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: 0.208, ftImpact: -1.355, to: -2.422 } },
          { name: "Dra Gibbs-Lawhorn", min: 31, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: -1.48, zScores: { pts: -0.01, reb: -0.096, ast: 0.243, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: -1.107, ftImpact: -0.683, to: 0.133 } },
          { name: "Josiah Moseley", min: 8, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.125, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.133 } },
          { name: "Damarion Dennis", min: 20, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -0.93, zScores: { pts: -0.568, reb: 0.269, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.6, ftImpact: -0.683, to: 0.984 } },
          { name: "DaKari Spear", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 59,
        players: [
          { name: "Andrew Meadow", min: 28, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 5, fta: 6, composite: -0.18, zScores: { pts: 0.687, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.623, ftImpact: 0.706, to: -0.719 } },
          { name: "Taylor Bol Bowen", min: 24, pts: 2, reb: 6, ast: 2, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 3.3, zScores: { pts: -0.846, reb: 0.999, ast: 0.243, stl: 0.355, blk: 2.864, tpm: -0.697, fgImpact: -0.6, ftImpact: 0, to: 0.984 } },
          { name: "Malique Ewin", min: 26, pts: 4, reb: 8, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: -0.568, reb: 1.729, ast: 1.249, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.185, ftImpact: 0, to: 0.133 } },
          { name: "Jasper Johnson", min: 32, pts: 18, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 2.55, zScores: { pts: 1.385, reb: -0.461, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.3, ftImpact: 0.695, to: 0.133 } },
          { name: "Fred Payne", min: 26, pts: 7, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.149, reb: -0.826, ast: -0.26, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: -0.415, ftImpact: 0, to: 0.133 } },
          { name: "Dwayne Aristode", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } },
          { name: "Seven Spurlock", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.61, zScores: { pts: -0.568, reb: -0.096, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.092, ftImpact: -0.683, to: 0.984 } },
          { name: "Tajh Ariza", min: 12, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.092, ftImpact: 0, to: 0.133 } },
          { name: "Pharaoh Compton", min: 14, pts: 8, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: 2.2, zScores: { pts: -0.01, reb: -0.096, ast: -0.762, stl: -0.719, blk: 2.864, tpm: -0.697, fgImpact: 0.969, ftImpact: -0.336, to: 0.984 } },
          { name: "Wei Lin", min: 13, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.125, reb: -1.192, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.384, ftImpact: 0, to: 0.133 } },
          { name: "Jerry Easter II", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.7, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: -0.719 } }
        ]
      }
    },
      {
      id: "401917547",
      line: "UCLA Bruins 70 @ Saint Mary's Gaels 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCLA", name: "UCLA Bruins", score: 70,
        players: [
          { name: "Nikola Kusturica", min: 27, pts: 10, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: -1.12, zScores: { pts: 0.269, reb: -0.096, ast: 1.249, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.761, ftImpact: 0.011, to: -0.719 } },
          { name: "Eric Dailey Jr.", min: 25, pts: 6, reb: 1, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.34, zScores: { pts: -0.289, reb: -0.826, ast: -0.26, stl: 2.504, blk: -0.49, tpm: -0.697, fgImpact: -0.415, ftImpact: 0, to: 0.133 } },
          { name: "Xavier Booker", min: 24, pts: 14, reb: 8, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: 0.827, reb: 1.729, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 1.592, ftImpact: 0, to: -1.57 } },
          { name: "Jaylen Petty", min: 36, pts: 15, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 2.76, zScores: { pts: 0.966, reb: 1.364, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.138, ftImpact: 0.695, to: 0.133 } },
          { name: "Trent Perry", min: 25, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -4.92, zScores: { pts: -0.568, reb: -0.461, ast: 0.746, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -2.237, ftImpact: 0, to: -1.57 } },
          { name: "Brandon Williams", min: 15, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -3.99, zScores: { pts: -0.846, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -1.367, to: 0.984 } },
          { name: "Joe Philon III", min: 18, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -2.54, zScores: { pts: -0.289, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: -1.367, to: 0.984 } },
          { name: "Filip Jovic", min: 10, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -3.63, zScores: { pts: -0.568, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: 0.695, to: -0.719 } },
          { name: "Azavier Robinson", min: 20, pts: 9, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.97, zScores: { pts: 0.13, reb: -0.096, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 0.715, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 85,
        players: [
          { name: "Vangelis Zougris", min: 37, pts: 10, reb: 6, ast: 3, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 5.83, zScores: { pts: 0.269, reb: 0.999, ast: 0.746, stl: -0.719, blk: 2.864, tpm: 0.131, fgImpact: 1.061, ftImpact: 0.347, to: 0.133 } },
          { name: "Jazz Gardner", min: 14, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -3.54, zScores: { pts: -0.846, reb: -1.192, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.092, ftImpact: -1.031, to: 0.984 } },
          { name: "Mantas Juzenas", min: 40, pts: 18, reb: 6, ast: 4, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 6.73, zScores: { pts: 1.385, reb: 0.999, ast: 1.249, stl: 0.355, blk: 0.628, tpm: 2.618, fgImpact: -0.484, ftImpact: 0.695, to: -0.719 } },
          { name: "Jeremy Dent-Smith", min: 37, pts: 21, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 13, ftm: 2, fta: 2, composite: 7.67, zScores: { pts: 1.803, reb: 0.999, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 3.446, fgImpact: 0.992, ftImpact: 0.695, to: 0.133 } },
          { name: "Joshua Dent", min: 38, pts: 18, reb: 2, ast: 6, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 6.21, zScores: { pts: 1.385, reb: -0.461, ast: 2.255, stl: 1.429, blk: -0.49, tpm: 1.789, fgImpact: 2.376, ftImpact: 0.347, to: -2.422 } },
          { name: "Salih Altuntas", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.133 } },
          { name: "Darius Bivins", min: 30, pts: 16, reb: 0, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 5.98, zScores: { pts: 1.106, reb: -1.192, ast: 1.752, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: 1.592, ftImpact: 0.695, to: 0.133 } }
        ]
      }
    },
      {
      id: "401906869",
      line: "Georgetown Hoyas 83 @ Texas Longhorns 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 83,
        players: [
          { name: "Caleb Williams", min: 22, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.846, reb: -0.826, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.6, ftImpact: 0, to: 0.984 } },
          { name: "Vince Iwuchukwu", min: 30, pts: 17, reb: 3, ast: 1, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 13, ftm: 5, fta: 7, composite: 3.34, zScores: { pts: 1.245, reb: -0.096, ast: -0.26, stl: 2.504, blk: 0.628, tpm: -0.697, fgImpact: 0.208, ftImpact: -0.325, to: 0.133 } },
          { name: "Kayvaun Mulready", min: 34, pts: 18, reb: 4, ast: 3, stl: 3, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 8.71, zScores: { pts: 1.385, reb: 0.269, ast: 0.746, stl: 2.504, blk: -0.49, tpm: 3.446, fgImpact: 0.554, ftImpact: -0.683, to: 0.984 } },
          { name: "Elmarko Jackson", min: 33, pts: 17, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 11, ftm: 9, fta: 11, composite: -0.7, zScores: { pts: 1.245, reb: -0.461, ast: 0.746, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.669, ftImpact: 1.065, to: -0.719 } },
          { name: "Jaland Lowe", min: 38, pts: 21, reb: 3, ast: 10, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 14, ftm: 9, fta: 10, composite: 8.79, zScores: { pts: 1.803, reb: -0.096, ast: 4.267, stl: 2.504, blk: 0.628, tpm: -0.697, fgImpact: -0.138, ftImpact: 2.095, to: -1.57 } },
          { name: "Josiah Parker", min: 24, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.428, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.531, ftImpact: 0, to: 0.133 } },
          { name: "Chol Machot", min: 10, pts: 3, reb: 2, ast: 0, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: 1.429, blk: 0.628, tpm: 0.131, fgImpact: -0.254, ftImpact: 0, to: -0.719 } },
          { name: "Gabriel Landeira", min: 9, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.125, reb: -0.461, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 92,
        players: [
          { name: "David Punch", min: 33, pts: 11, reb: 10, ast: 5, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 3, composite: 6.33, zScores: { pts: 0.409, reb: 2.46, ast: 1.752, stl: 1.429, blk: 1.746, tpm: -0.697, fgImpact: 0.807, ftImpact: -1.714, to: 0.133 } },
          { name: "Matas Vokietaitis", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 3, composite: -8.57, zScores: { pts: -0.428, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.507, ftImpact: -1.714, to: -2.422 } },
          { name: "Elyjah Freeman", min: 21, pts: 7, reb: 7, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: -0.149, reb: 1.364, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 1.315, ftImpact: 0, to: -2.422 } },
          { name: "Isaiah Johnson", min: 37, pts: 26, reb: 3, ast: 5, stl: 4, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 14, ftm: 10, fta: 14, composite: 7.5, zScores: { pts: 2.5, reb: -0.096, ast: 1.752, stl: 3.578, blk: -0.49, tpm: 2.618, fgImpact: -0.138, ftImpact: -0.649, to: -1.57 } },
          { name: "Austin Goosby", min: 20, pts: 7, reb: 2, ast: 6, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: -0.149, reb: -0.461, ast: 2.255, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: 0.531, ftImpact: 0.695, to: -0.719 } },
          { name: "Marcus Spears Jr.", min: 29, pts: 18, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 4, fta: 5, composite: 4.28, zScores: { pts: 1.385, reb: 0.999, ast: -0.26, stl: -0.719, blk: 1.746, tpm: -0.697, fgImpact: 1.338, ftImpact: 0.359, to: 0.133 } },
          { name: "Lewis Obiorah", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.133 } },
          { name: "Joe Sterling", min: 20, pts: 14, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.34, zScores: { pts: 0.827, reb: -0.826, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 2.618, fgImpact: 0.715, ftImpact: 0.695, to: -0.719 } },
          { name: "Bo Ogden", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Amari Evans", min: 21, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.568, reb: 1.364, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: 0, to: 0.133 } }
        ]
      }
    },
      {
      id: "401920529",
      line: "Tennessee Volunteers 75 @ Iowa State Cyclones 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 75,
        players: [
          { name: "DeWayne Brown II", min: 35, pts: 6, reb: 13, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 1.87, zScores: { pts: -0.289, reb: 3.555, ast: 0.243, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.876, ftImpact: 0.695, to: -2.422 } },
          { name: "Miles Rubin", min: 23, pts: 6, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.19, zScores: { pts: -0.289, reb: -0.096, ast: -0.762, stl: -0.719, blk: 1.746, tpm: -0.697, fgImpact: 0.185, ftImpact: 0.695, to: 0.133 } },
          { name: "Juke Harris", min: 23, pts: 5, reb: 9, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -2, zScores: { pts: -0.428, reb: 2.095, ast: -0.762, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: -1.199, ftImpact: -1.031, to: -0.719 } },
          { name: "Terrence Hill Jr.", min: 24, pts: 17, reb: 0, ast: 4, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 4, fga: 10, ftm: 7, fta: 7, composite: 1.86, zScores: { pts: 1.245, reb: -1.192, ast: 1.249, stl: -0.719, blk: 0.628, tpm: 0.96, fgImpact: -0.323, ftImpact: 2.431, to: -2.422 } },
          { name: "Tyler Lundblade", min: 14, pts: 11, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 2.45, zScores: { pts: 0.409, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 0.277, ftImpact: 0.695, to: 0.984 } },
          { name: "Braedan Lue", min: 19, pts: 2, reb: 8, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: 2.69, zScores: { pts: -0.846, reb: 1.729, ast: -0.762, stl: 0.355, blk: 2.864, tpm: -0.697, fgImpact: 0.092, ftImpact: -1.031, to: 0.984 } },
          { name: "Jalen Haralson", min: 18, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.81, zScores: { pts: -0.289, reb: 0.634, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.185, ftImpact: 0.695, to: 0.133 } },
          { name: "Troy Henderson", min: 14, pts: 3, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -0.707, reb: -1.192, ast: 0.746, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.946, ftImpact: 0, to: 0.984 } },
          { name: "Dai Dai Ames", min: 30, pts: 19, reb: 0, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 3.44, zScores: { pts: 1.524, reb: -1.192, ast: 0.746, stl: 0.355, blk: -0.49, tpm: 1.789, fgImpact: 1.43, ftImpact: 0, to: -0.719 } }
        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 64,
        players: [
          { name: "Dominykas Pleta", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 2, composite: -7.34, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.384, ftImpact: -2.061, to: -0.719 } },
          { name: "Tre Singleton", min: 30, pts: 8, reb: 8, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 0, fta: 3, composite: -1.53, zScores: { pts: -0.01, reb: 1.729, ast: -0.762, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: -0.669, ftImpact: -3.092, to: 0.984 } },
          { name: "Jaquan Johnson", min: 21, pts: 9, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: 1.83, zScores: { pts: 0.13, reb: -0.826, ast: 1.249, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: -1.107, ftImpact: 0.347, to: 0.133 } },
          { name: "Ryan Prather Jr.", min: 34, pts: 17, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 14, ftm: 3, fta: 3, composite: 7.01, zScores: { pts: 1.245, reb: 1.364, ast: -0.26, stl: 1.429, blk: -0.49, tpm: 2.618, fgImpact: -0.922, ftImpact: 1.042, to: 0.984 } },
          { name: "Tamin Lipsey", min: 33, pts: 8, reb: 1, ast: 5, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 11, ftm: 3, fta: 3, composite: -0.51, zScores: { pts: -0.01, reb: -0.826, ast: 1.752, stl: 1.429, blk: 0.628, tpm: 0.131, fgImpact: -2.237, ftImpact: 1.042, to: -2.422 } },
          { name: "Taj Manning", min: 14, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.846, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.254, ftImpact: 0, to: 0.984 } },
          { name: "Blake Buchanan", min: 22, pts: 4, reb: 5, ast: 1, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: 1.39, zScores: { pts: -0.568, reb: 0.634, ast: -0.26, stl: 1.429, blk: 1.746, tpm: -0.697, fgImpact: 0.185, ftImpact: -2.061, to: 0.984 } },
          { name: "Jamarion Batemon", min: 25, pts: 16, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: 1.27, zScores: { pts: 1.106, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: -0.922, ftImpact: 0.011, to: 0.984 } },
          { name: "Leon Bond III", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } }
        ]
      }
    },
      {
      id: "401925757",
      line: "Arkansas Razorbacks 67 @ Michigan State Spartans 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 67,
        players: [
          { name: "Cooper Bowser", min: 34, pts: 6, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: -0.289, reb: 1.364, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.969, ftImpact: 0, to: 0.984 } },
          { name: "JJ Andrews", min: 29, pts: 9, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.91, zScores: { pts: 0.13, reb: 0.634, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.415, ftImpact: 0.695, to: 0.133 } },
          { name: "Davion Thompson", min: 29, pts: 9, reb: 0, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: 0.13, reb: -1.192, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 0.023, ftImpact: 0, to: -1.57 } },
          { name: "Jordan Smith Jr.", min: 36, pts: 25, reb: 11, ast: 2, stl: 5, blk: 2, to: 1, tpm: 0, fgm: 10, fga: 16, ftm: 5, fta: 7, composite: 13.25, zScores: { pts: 2.361, reb: 2.825, ast: 0.243, stl: 4.652, blk: 1.746, tpm: -0.697, fgImpact: 2.307, ftImpact: -0.325, to: 0.133 } },
          { name: "Billy Richmond III", min: 36, pts: 16, reb: 9, ast: 5, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 19, ftm: 3, fta: 4, composite: 3.54, zScores: { pts: 1.106, reb: 2.095, ast: 1.752, stl: -0.719, blk: 1.746, tpm: 0.131, fgImpact: -1.868, ftImpact: 0.011, to: -0.719 } },
          { name: "Abdou Toure", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.06, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -2.061, to: 0.984 } },
          { name: "Miikka Muurinen", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -4.78, zScores: { pts: -0.846, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: -1.031, to: 0.133 } },
          { name: "Maper Maker", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Ayden Kelley", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Jeremiah Wilkinson", min: 17, pts: 0, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 10, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.125, reb: -0.096, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -3.459, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 70,
        players: [
          { name: "Jordan Scott", min: 37, pts: 15, reb: 8, ast: 1, stl: 2, blk: 4, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 0, fta: 2, composite: 9.81, zScores: { pts: 0.966, reb: 1.729, ast: -0.26, stl: 1.429, blk: 3.982, tpm: 1.789, fgImpact: 1.246, ftImpact: -2.061, to: 0.984 } },
          { name: "Coen Carr", min: 30, pts: 8, reb: 4, ast: 2, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: 1.15, zScores: { pts: -0.01, reb: 0.269, ast: 0.243, stl: -0.719, blk: 2.864, tpm: -0.697, fgImpact: -0.415, ftImpact: -1.367, to: 0.984 } },
          { name: "Anton Bonke", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.568, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0, to: 0.984 } },
          { name: "Jasiah Jervis", min: 15, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -6.36, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.73, ftImpact: 0, to: -0.719 } },
          { name: "Jeremy Fears Jr.", min: 32, pts: 20, reb: 2, ast: 10, stl: 1, blk: 1, to: 5, tpm: 2, fgm: 6, fga: 7, ftm: 6, fta: 10, composite: 4.38, zScores: { pts: 1.664, reb: -0.461, ast: 4.267, stl: 0.355, blk: 0.628, tpm: 0.96, fgImpact: 2.284, ftImpact: -2.038, to: -3.274 } },
          { name: "Jesse McCulloch", min: 12, pts: 4, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.568, reb: -1.192, ast: -0.26, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 0.531, ftImpact: 0, to: 0.133 } },
          { name: "Cam Ward", min: 17, pts: 4, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.568, reb: 1.729, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: 0, to: -0.719 } },
          { name: "Kaleb Glenn", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.133 } },
          { name: "Ethan Taylor", min: 7, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.846, reb: 0.269, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.438, ftImpact: 0, to: 0.984 } },
          { name: "Carlos Medlock Jr.", min: 12, pts: 4, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.79, zScores: { pts: -0.568, reb: -0.826, ast: 0.746, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: -2.061, to: 0.984 } },
          { name: "Kur Teng", min: 20, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.54, zScores: { pts: 0.13, reb: 0.634, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 0.969, ftImpact: 0, to: 0.984 } }
        ]
      }
    },
      {
      id: "401920530",
      line: "Louisville Cardinals 93 @ St. John's Red Storm 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: 93,
        players: [
          { name: "Alvaro Folgueiras", min: 35, pts: 2, reb: 8, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.846, reb: 1.729, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.946, ftImpact: 0, to: 0.133 } },
          { name: "Flory Bidunga", min: 30, pts: 12, reb: 9, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 4.65, zScores: { pts: 0.548, reb: 2.095, ast: 0.243, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 1.499, ftImpact: 0.695, to: -0.719 } },
          { name: "Adrian Wooley", min: 34, pts: 19, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 3, fta: 4, composite: 2.1, zScores: { pts: 1.524, reb: 0.269, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 2.618, fgImpact: -0.138, ftImpact: 0.011, to: -0.719 } },
          { name: "Karter Knox", min: 22, pts: 15, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 6, fta: 6, composite: 1.91, zScores: { pts: 0.966, reb: -0.461, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.023, ftImpact: 2.084, to: 0.133 } },
          { name: "Jackson Shelstad", min: 35, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: 0.269, reb: -0.461, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -0.323, ftImpact: 0, to: -0.719 } },
          { name: "LJ Wells", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.7, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -2.061, to: 0.984 } },
          { name: "Obinna Ekezie Jr.", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.846, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: 0, to: 0.984 } },
          { name: "Seth Trimble", min: 32, pts: 33, reb: 4, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 12, fga: 19, ftm: 8, fta: 11, composite: 9, zScores: { pts: 3.476, reb: 0.269, ast: 1.752, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 2.837, ftImpact: -0.313, to: 0.984 } }
        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: 90,
        players: [
          { name: "Ruben Prey", min: 32, pts: 13, reb: 5, ast: 4, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 0.96, zScores: { pts: 0.687, reb: 0.634, ast: 1.249, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: 0.369, ftImpact: -0.672, to: -2.422 } },
          { name: "Keyshawn Hall", min: 34, pts: 17, reb: 10, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 14, ftm: 4, fta: 5, composite: 4.45, zScores: { pts: 1.245, reb: 2.46, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.138, ftImpact: 0.359, to: -0.719 } },
          { name: "Quinn Ellis", min: 39, pts: 16, reb: 2, ast: 6, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 5.45, zScores: { pts: 1.106, reb: -0.461, ast: 2.255, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 1.592, ftImpact: 1.389, to: -0.719 } },
          { name: "Tounde Yessoufou", min: 15, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.88, zScores: { pts: 0.13, reb: -0.826, ast: -0.762, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: 0.623, ftImpact: 0.695, to: 0.984 } },
          { name: "Ian Jackson", min: 32, pts: 18, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 10, fta: 11, composite: 2.42, zScores: { pts: 1.385, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.369, ftImpact: 2.443, to: 0.984 } },
          { name: "Babacar Sane", min: 16, pts: 14, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 2.53, zScores: { pts: 0.827, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 1.499, ftImpact: 0.695, to: 0.984 } },
          { name: "Reed Bailey", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Zsombor Maronka", min: 13, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.846, reb: 0.269, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.254, ftImpact: 0, to: 0.984 } },
          { name: "Theo Edema", min: 4, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -1.125, reb: -1.192, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Lefteris Liotopoulos", min: 9, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.55, zScores: { pts: -0.986, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: 0.984 } }
        ]
      }
    },
      {
      id: "401920539",
      line: "Alabama Crimson Tide 104 @ Kansas State Wildcats 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 104,
        players: [
          { name: "Jaxon Richardson", min: 17, pts: 4, reb: 4, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.12, zScores: { pts: -0.568, reb: 0.269, ast: 0.243, stl: 0.355, blk: 1.746, tpm: -0.697, fgImpact: -0.507, ftImpact: 0, to: -0.719 } },
          { name: "Drew Fielder", min: 19, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 5, fta: 7, composite: 0.26, zScores: { pts: 0.548, reb: 0.269, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.969, ftImpact: -0.325, to: 0.133 } },
          { name: "Brandon Garrison", min: 17, pts: 11, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.71, zScores: { pts: 0.409, reb: -0.096, ast: 0.243, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: 1.061, ftImpact: 0.695, to: -0.719 } },
          { name: "Amari Allen", min: 23, pts: 12, reb: 7, ast: 7, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 8, composite: 1.9, zScores: { pts: 0.548, reb: 1.364, ast: 2.758, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: -0.069, ftImpact: -1.355, to: -2.422 } },
          { name: "Aden Holloway", min: 24, pts: 10, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.48, zScores: { pts: 0.269, reb: -0.461, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.96, fgImpact: 0.623, ftImpact: 0.695, to: -0.719 } },
          { name: "Keitenn Bristow", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.846, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.438, ftImpact: 0, to: 0.133 } },
          { name: "Jamarion Davis-Fleming", min: 17, pts: 8, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 4, composite: 2.69, zScores: { pts: -0.01, reb: 0.999, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.876, ftImpact: 1.389, to: 0.984 } },
          { name: "London Jemison", min: 17, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: 0.5, zScores: { pts: -0.01, reb: 0.634, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.853, ftImpact: 0.011, to: 0.984 } },
          { name: "Anderson Diaz", min: 17, pts: 12, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 0.59, zScores: { pts: 0.548, reb: -0.461, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.069, ftImpact: 0.706, to: 0.133 } },
          { name: "Qayden Samuels", min: 21, pts: 14, reb: 6, ast: 2, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 2, fga: 3, ftm: 8, fta: 8, composite: 1.86, zScores: { pts: 0.827, reb: 0.999, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.531, ftImpact: 2.778, to: -3.274 } },
          { name: "Cole Cloer", min: 19, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -1.84, zScores: { pts: 0.409, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -0.069, ftImpact: 0.011, to: -0.719 } }
        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 91,
        players: [
          { name: "Timo Malovec", min: 23, pts: 9, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 3, zScores: { pts: 0.13, reb: -0.461, ast: 1.249, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: -0.507, ftImpact: 1.389, to: 0.133 } },
          { name: "Brock Vice", min: 25, pts: 27, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 10, fga: 16, ftm: 2, fta: 5, composite: 6.6, zScores: { pts: 2.64, reb: 1.364, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 3.446, fgImpact: 2.307, ftImpact: -2.397, to: 0.133 } },
          { name: "Isaiah Abraham", min: 28, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: 0.33, zScores: { pts: 0.409, reb: -0.096, ast: -0.762, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: -0.415, ftImpact: 0.011, to: -0.719 } },
          { name: "Brandon Rechsteiner", min: 33, pts: 27, reb: 8, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 22, ftm: 13, fta: 15, composite: 4.42, zScores: { pts: 2.64, reb: 1.729, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.96, fgImpact: -2.906, ftImpact: 2.454, to: -1.57 } },
          { name: "Jaden Schutt", min: 35, pts: 3, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.707, reb: -0.826, ast: 1.249, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -2.329, ftImpact: 0, to: 0.984 } },
          { name: "Dez Lindsay", min: 14, pts: 0, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 2, composite: -4.9, zScores: { pts: -1.125, reb: -0.096, ast: -0.26, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: -1.73, ftImpact: -2.061, to: 0.133 } },
          { name: "Pape N'Diaye", min: 16, pts: 3, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -0.707, reb: 0.634, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 0.438, ftImpact: 0, to: -0.719 } },
          { name: "JT Rock", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.133 } },
          { name: "Jaylen Alexander", min: 16, pts: 9, reb: 4, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: 3.11, zScores: { pts: 0.13, reb: 0.269, ast: 0.243, stl: 2.504, blk: -0.49, tpm: 0.131, fgImpact: -1.199, ftImpact: 1.389, to: 0.133 } },
          { name: "Montana Wheeler", min: 8, pts: 2, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 3, composite: -0.88, zScores: { pts: -0.846, reb: -0.826, ast: 0.243, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: -0.336, to: 0.984 } }
        ]
      }
    },
      {
      id: "401920537",
      line: "Miami Hurricanes 97 @ Michigan Wolverines 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 97,
        players: [
          { name: "Malik Reneau", min: 20, pts: 11, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.93, zScores: { pts: 0.409, reb: 0.269, ast: 0.243, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: 0.807, ftImpact: 0, to: 0.133 } },
          { name: "Shelton Henderson", min: 31, pts: 25, reb: 10, ast: 6, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 15, ftm: 6, fta: 9, composite: 9.14, zScores: { pts: 2.361, reb: 2.46, ast: 2.255, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: 1.869, ftImpact: -1.008, to: 0.133 } },
          { name: "Somto Cyril", min: 14, pts: 6, reb: 2, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 1.04, zScores: { pts: -0.289, reb: -0.461, ast: -0.762, stl: -0.719, blk: 2.864, tpm: -0.697, fgImpact: 0.438, ftImpact: 1.389, to: -0.719 } },
          { name: "Acaden Lewis", min: 28, pts: 12, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: 0.548, reb: -0.826, ast: 0.746, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.208, ftImpact: 0, to: -0.719 } },
          { name: "Dante Allen", min: 32, pts: 21, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 6.69, zScores: { pts: 1.803, reb: -0.461, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 1.789, fgImpact: 1.776, ftImpact: 0.695, to: 0.984 } },
          { name: "DeSean Goode", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Christopher Birden Jr.", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Robert Miller III", min: 17, pts: 4, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: -0.568, reb: -0.461, ast: -0.762, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0, to: -0.719 } },
          { name: "Egor Ryzhov", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.03, zScores: { pts: -0.986, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: 0.133 } },
          { name: "Nick Dorn", min: 26, pts: 14, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 6.35, zScores: { pts: 0.827, reb: 0.999, ast: -0.26, stl: -0.719, blk: 0.628, tpm: 1.789, fgImpact: 1.061, ftImpact: 1.042, to: 0.984 } },
          { name: "Quin Berger", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Brent Bland", min: 18, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.6, ftImpact: 0, to: 0.133 } }
        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 70,
        players: [
          { name: "J.P. Estrella", min: 33, pts: 21, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 8, fga: 12, ftm: 4, fta: 5, composite: 4.83, zScores: { pts: 1.803, reb: 0.634, ast: -0.26, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: 2.122, ftImpact: 0.359, to: 0.133 } },
          { name: "Moustapha Thiam", min: 13, pts: 2, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.04, zScores: { pts: -0.846, reb: 0.634, ast: -0.26, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.092, ftImpact: 0, to: 0.133 } },
          { name: "Roddy Gayle Jr.", min: 23, pts: 4, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -2.45, zScores: { pts: -0.568, reb: -0.096, ast: 0.746, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.185, ftImpact: -2.061, to: 0.133 } },
          { name: "Trey McKenney", min: 32, pts: 16, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 14, ftm: 1, fta: 1, composite: 0.32, zScores: { pts: 1.106, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: -0.138, ftImpact: 0.347, to: -0.719 } },
          { name: "Elliot Cadeau", min: 26, pts: 15, reb: 1, ast: 8, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 5, fga: 20, ftm: 4, fta: 6, composite: -4.62, zScores: { pts: 0.966, reb: -0.826, ast: 3.261, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -2.998, ftImpact: -0.672, to: -3.274 } },
          { name: "Quinn Costello", min: 26, pts: 5, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -0.15, zScores: { pts: -0.428, reb: -0.461, ast: -0.762, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: -1.291, ftImpact: 0.695, to: 0.984 } },
          { name: "Jalen Reed", min: 6, pts: 1, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.18, zScores: { pts: -0.986, reb: -0.096, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: 0.133 } },
          { name: "Marcus Moller", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.18, zScores: { pts: -0.986, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: 0.984 } },
          { name: "Ricky Liburd", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.18, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.133 } },
          { name: "Joseph Hartman", min: 10, pts: 3, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.707, reb: -0.826, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.092, ftImpact: 0, to: 0.133 } },
          { name: "Kenny Noland", min: 13, pts: 2, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -0.75, zScores: { pts: -0.846, reb: -0.461, ast: 0.746, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0.695, to: 0.984 } }
        ]
      }
    },
      {
      id: "401921673",
      line: "USC Trojans 74 @ Utah State Aggies 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USC", name: "USC Trojans", score: 74,
        players: [
          { name: "Adonis Ratliff", min: 20, pts: 3, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -2.81, zScores: { pts: -0.707, reb: -0.826, ast: -0.762, stl: -0.719, blk: 1.746, tpm: 0.131, fgImpact: -0.6, ftImpact: -2.061, to: 0.984 } },
          { name: "Jacob Cofie", min: 24, pts: 0, reb: 2, ast: 1, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: -1.125, reb: -0.461, ast: -0.26, stl: 1.429, blk: 1.746, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.133 } },
          { name: "Darius Ratliff", min: 26, pts: 10, reb: 4, ast: 0, stl: 1, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.54, zScores: { pts: 0.269, reb: 0.269, ast: -0.762, stl: 0.355, blk: 1.746, tpm: 0.96, fgImpact: 0.715, ftImpact: 0, to: 0.984 } },
          { name: "Alijah Arenas", min: 39, pts: 33, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 13, fga: 23, ftm: 5, fta: 6, composite: 7.57, zScores: { pts: 3.476, reb: -0.096, ast: 0.243, stl: -0.719, blk: 0.628, tpm: 0.96, fgImpact: 2.238, ftImpact: 0.706, to: 0.133 } },
          { name: "Rodney Rice", min: 36, pts: 13, reb: 5, ast: 5, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 16, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: 0.687, reb: 0.634, ast: 1.752, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: -1.614, ftImpact: 0, to: -0.719 } },
          { name: "Christian Collins", min: 20, pts: 6, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: 0.63, zScores: { pts: -0.289, reb: 0.269, ast: -0.26, stl: -0.719, blk: 1.746, tpm: -0.697, fgImpact: 0.623, ftImpact: -1.031, to: 0.984 } },
          { name: "Jalen Cox", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } },
          { name: "KJ Lewis", min: 9, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.125, reb: -0.461, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: -0.719 } },
          { name: "Jadis Jones", min: 21, pts: 9, reb: 11, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 1, fta: 2, composite: 3.11, zScores: { pts: 0.13, reb: 2.825, ast: -0.26, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 1.753, ftImpact: -0.683, to: 0.133 } }
        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 78,
        players: [
          { name: "Will Hornseth", min: 22, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -2.82, zScores: { pts: 0.269, reb: -0.096, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 0.023, ftImpact: -0.683, to: -1.57 } },
          { name: "Karson Templin", min: 33, pts: 14, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 4, fta: 5, composite: 4.21, zScores: { pts: 0.827, reb: 0.634, ast: -0.26, stl: 1.429, blk: 0.628, tpm: -0.697, fgImpact: 1.153, ftImpact: 0.359, to: 0.133 } },
          { name: "Solomon Callaghan", min: 25, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.125, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.384, ftImpact: 0, to: 0.984 } },
          { name: "Mason Falslev", min: 38, pts: 27, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 21, ftm: 8, fta: 9, composite: 3.88, zScores: { pts: 2.64, reb: -0.826, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.207, ftImpact: 1.748, to: -0.719 } },
          { name: "Dallin Hall", min: 37, pts: 6, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.289, reb: -0.096, ast: 1.752, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.415, ftImpact: 0, to: 0.133 } },
          { name: "Kingston Tosi", min: 29, pts: 15, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 5, fta: 5, composite: 5.81, zScores: { pts: 0.966, reb: 1.729, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 1.407, ftImpact: 1.737, to: 0.984 } },
          { name: "Connor Turnbull", min: 6, pts: 6, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -0.01, zScores: { pts: -0.289, reb: 1.364, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.623, ftImpact: -1.031, to: 0.984 } },
          { name: "Brayden Boe", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } },
          { name: "AJ Bates", min: 5, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -1.125, reb: -0.096, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } }
        ]
      }
    },
      {
      id: "401918972",
      line: "LSU Tigers 95 @ SMU Mustangs 86 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "LSU", name: "LSU Tigers", score: 95,
        players: [
          { name: "Saliou Niang", min: 22, pts: 9, reb: 3, ast: 1, stl: 4, blk: 2, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 4.63, zScores: { pts: 0.13, reb: -0.096, ast: -0.26, stl: 3.578, blk: 1.746, tpm: 0.131, fgImpact: 0.277, ftImpact: 0.695, to: -1.57 } },
          { name: "Mo Dioubate", min: 35, pts: 28, reb: 10, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 16, fta: 20, composite: 8.99, zScores: { pts: 2.779, reb: 2.46, ast: -0.26, stl: 1.429, blk: 0.628, tpm: -0.697, fgImpact: 1.938, ftImpact: 1.435, to: -0.719 } },
          { name: "Brice Dessert", min: 17, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.568, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0, to: -0.719 } },
          { name: "Donovan Dent", min: 41, pts: 20, reb: 2, ast: 9, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 8, fga: 16, ftm: 4, fta: 5, composite: 5.81, zScores: { pts: 1.664, reb: -0.461, ast: 3.764, stl: 2.504, blk: -0.49, tpm: -0.697, fgImpact: 0.738, ftImpact: 0.359, to: -1.57 } },
          { name: "Skyy Clark", min: 35, pts: 19, reb: 2, ast: 3, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 5, fta: 5, composite: 7.01, zScores: { pts: 1.524, reb: -0.461, ast: 0.746, stl: -0.719, blk: 0.628, tpm: 2.618, fgImpact: 0.807, ftImpact: 1.737, to: 0.133 } },
          { name: "Michael Ruzic", min: 27, pts: 7, reb: 8, ast: 1, stl: 1, blk: 3, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 5, composite: 2.94, zScores: { pts: -0.149, reb: 1.729, ast: -0.26, stl: 0.355, blk: 2.864, tpm: 0.131, fgImpact: 0.531, ftImpact: -2.397, to: 0.133 } },
          { name: "Abdi Bashir Jr.", min: 29, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 9, ftm: 2, fta: 3, composite: -6.48, zScores: { pts: -0.428, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -2.329, ftImpact: -0.336, to: -0.719 } },
          { name: "Divine Ugochukwu", min: 19, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.93, zScores: { pts: -0.707, reb: -1.192, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.254, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "SMU", name: "SMU Mustangs", score: 86,
        players: [
          { name: "Jaden Toombs", min: 35, pts: 17, reb: 8, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 4.84, zScores: { pts: 1.245, reb: 1.729, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 2.376, ftImpact: 0.695, to: 0.133 } },
          { name: "Jaylin Stewart", min: 33, pts: 11, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: -0.96, zScores: { pts: 0.409, reb: -0.096, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.761, ftImpact: 1.389, to: -1.57 } },
          { name: "Rowan Brumbaugh", min: 38, pts: 18, reb: 3, ast: 12, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 14, ftm: 6, fta: 9, composite: 3.03, zScores: { pts: 1.385, reb: -0.096, ast: 5.272, stl: 0.355, blk: -0.49, tpm: 0.96, fgImpact: -0.922, ftImpact: -1.008, to: -2.422 } },
          { name: "Oziyah Sellers", min: 43, pts: 25, reb: 3, ast: 2, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 10, fga: 17, ftm: 1, fta: 1, composite: 10.48, zScores: { pts: 2.361, reb: -0.096, ast: 0.243, stl: 1.429, blk: 0.628, tpm: 2.618, fgImpact: 1.961, ftImpact: 0.347, to: 0.984 } },
          { name: "Jakub Szumert", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.707, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.438, ftImpact: 0, to: -0.719 } },
          { name: "Billy White III", min: 27, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.428, reb: -0.096, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.853, ftImpact: 0, to: -0.719 } },
          { name: "Johan Munch", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.72, zScores: { pts: -0.846, reb: -0.461, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: -0.692, ftImpact: 0.695, to: 0.133 } },
          { name: "Nic Codie", min: 12, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.52, zScores: { pts: -0.986, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: -0.719 } },
          { name: "David Terrell Jr.", min: 13, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.6, zScores: { pts: -0.568, reb: -0.096, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.254, ftImpact: 0.695, to: -0.719 } }
        ]
      }
    },
      {
      id: "401920540",
      line: "Baylor Bears 64 @ Gonzaga Bulldogs 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Baylor", name: "Baylor Bears", score: 64,
        players: [
          { name: "Elijah Williams", min: 23, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.04, zScores: { pts: -0.289, reb: 0.269, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.415, ftImpact: 0, to: 0.984 } },
          { name: "Juslin Bodo Bodo", min: 14, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 2, composite: -3.89, zScores: { pts: -0.289, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 1.315, ftImpact: -2.061, to: 0.133 } },
          { name: "Brett Decker Jr.", min: 22, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.289, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -1.545, ftImpact: 0, to: 0.133 } },
          { name: "Dylan Mingo", min: 27, pts: 8, reb: 9, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 1.19, zScores: { pts: -0.01, reb: 2.095, ast: -0.26, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: -1.015, ftImpact: 0, to: 0.133 } },
          { name: "Kayden Mingo", min: 25, pts: 10, reb: 3, ast: 6, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.269, reb: -0.096, ast: 2.255, stl: -0.719, blk: 0.628, tpm: 0.96, fgImpact: -1.361, ftImpact: 0, to: 0.133 } },
          { name: "Evan Chatman", min: 19, pts: 0, reb: 2, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -0.62, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: 1.429, blk: 1.746, tpm: -0.697, fgImpact: -1.73, ftImpact: 0, to: 0.984 } },
          { name: "Isaac Celiscar", min: 24, pts: 4, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 9, ftm: 2, fta: 3, composite: -3.68, zScores: { pts: -0.568, reb: 1.364, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -2.329, ftImpact: -0.336, to: -0.719 } },
          { name: "Caden Powell", min: 19, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -2.64, zScores: { pts: -0.568, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 1.389, to: -0.719 } },
          { name: "Isaac Williams IV", min: 26, pts: 20, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 14, ftm: 1, fta: 4, composite: 2.35, zScores: { pts: 1.664, reb: 0.269, ast: -0.26, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: 2.214, ftImpact: -2.744, to: 0.133 } }
        ]
      },
      home: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 72,
        players: [
          { name: "Braden Huff", min: 28, pts: 12, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 13, ftm: 0, fta: 2, composite: -3.05, zScores: { pts: 0.548, reb: 0.634, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.208, ftImpact: -2.061, to: -0.719 } },
          { name: "Massamba Diop", min: 20, pts: 2, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.846, reb: 1.364, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.6, ftImpact: 0, to: 0.133 } },
          { name: "Davis Fogle", min: 29, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 4, composite: -3.26, zScores: { pts: -0.568, reb: 0.269, ast: 0.746, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.637, ftImpact: -1.367, to: 0.133 } },
          { name: "Xaivian Lee", min: 24, pts: 8, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 5, fta: 7, composite: -2.39, zScores: { pts: -0.01, reb: 0.634, ast: 1.249, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -1.291, ftImpact: -0.325, to: -1.57 } },
          { name: "Isiah Harwell", min: 28, pts: 8, reb: 3, ast: 0, stl: 1, blk: 2, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: 0.17, zScores: { pts: -0.01, reb: -0.096, ast: -0.762, stl: 0.355, blk: 1.746, tpm: 0.131, fgImpact: 0.185, ftImpact: 1.042, to: -2.422 } },
          { name: "Izan Almansa", min: 27, pts: 11, reb: 4, ast: 2, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: 0.409, reb: 0.269, ast: 0.243, stl: -0.719, blk: 1.746, tpm: 0.131, fgImpact: 2.191, ftImpact: 0, to: 0.133 } },
          { name: "Chauncey Wiggins", min: 23, pts: 19, reb: 6, ast: 3, stl: 2, blk: 1, to: 2, tpm: 5, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 9.74, zScores: { pts: 1.524, reb: 0.999, ast: 0.746, stl: 1.429, blk: 0.628, tpm: 3.446, fgImpact: 1.684, ftImpact: 0, to: -0.719 } },
          { name: "Nathan De Sousa", min: 20, pts: 8, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -0.78, zScores: { pts: -0.01, reb: 0.269, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.853, ftImpact: 0.011, to: 0.133 } }
        ]
      }
    },
      {
      id: "401929281",
      line: "Georgia Bulldogs 81 @ Cincinnati Bearcats 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 81,
        players: [
          { name: "Kanon Catchings", min: 24, pts: 15, reb: 7, ast: 0, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 13, ftm: 5, fta: 6, composite: 1.29, zScores: { pts: 0.966, reb: 1.364, ast: -0.762, stl: 0.355, blk: 0.628, tpm: 0.96, fgImpact: -1.361, ftImpact: 0.706, to: -1.57 } },
          { name: "Kareem Stagg", min: 23, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -3.13, zScores: { pts: -0.568, reb: -0.461, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: 0.695, to: -0.719 } },
          { name: "James Scott", min: 27, pts: 7, reb: 9, ast: 2, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 6.5, zScores: { pts: -0.149, reb: 2.095, ast: 0.243, stl: 0.355, blk: 3.982, tpm: -0.697, fgImpact: 0.531, ftImpact: 0.011, to: 0.133 } },
          { name: "Marcus Millender", min: 36, pts: 7, reb: 2, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -0.149, reb: -0.461, ast: 0.243, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: -1.107, ftImpact: 0, to: -1.57 } },
          { name: "Blue Cain", min: 33, pts: 18, reb: 7, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 5.97, zScores: { pts: 1.385, reb: 1.364, ast: 1.752, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.738, ftImpact: 0, to: 0.984 } },
          { name: "Mading Kuany", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.81, zScores: { pts: -0.707, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: -0.683, to: 0.984 } },
          { name: "Andrew Osasuyi", min: 13, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.2, zScores: { pts: -0.568, reb: 0.634, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: 0, to: 0.984 } },
          { name: "Brady Dunlap", min: 19, pts: 15, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 2.1, zScores: { pts: 0.966, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: -0.069, ftImpact: 2.084, to: 0.133 } },
          { name: "Donovan Williams Jr.", min: 9, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.45, zScores: { pts: -0.289, reb: -0.461, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.185, ftImpact: -0.683, to: 0.133 } },
          { name: "Freddie Dilione V", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -6.32, zScores: { pts: -0.846, reb: -1.192, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: -2.061, to: -0.719 } }
        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 83,
        players: [
          { name: "Tyler Tejada", min: 34, pts: 23, reb: 7, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 9.3, zScores: { pts: 2.082, reb: 1.364, ast: 0.746, stl: 0.355, blk: -0.49, tpm: 1.789, fgImpact: 1.084, ftImpact: 1.389, to: 0.984 } },
          { name: "Riley Allenspach", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.125, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Elijah Perryman", min: 22, pts: 4, reb: 0, ast: 5, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.74, zScores: { pts: -0.568, reb: -1.192, ast: 1.752, stl: 2.504, blk: 0.628, tpm: -0.697, fgImpact: 0.185, ftImpact: 0, to: 0.133 } },
          { name: "Eric Mahaffey", min: 13, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.86, zScores: { pts: -1.125, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: -1.031, to: 0.984 } },
          { name: "MJ Collins Jr.", min: 32, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 1.106, reb: -0.096, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 2.618, fgImpact: -0.484, ftImpact: 0, to: 0.133 } },
          { name: "David Iweze", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.846, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.6, ftImpact: 0, to: 0.984 } },
          { name: "Adlan Elamin", min: 6, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.79, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.254, ftImpact: -0.683, to: 0.984 } },
          { name: "Amani Lyles", min: 5, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -1.125, reb: -0.826, ast: 0.746, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Jayden Hastings", min: 25, pts: 6, reb: 8, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.22, zScores: { pts: -0.289, reb: 1.729, ast: -0.762, stl: 0.355, blk: 3.982, tpm: -0.697, fgImpact: 0.623, ftImpact: 0, to: -0.719 } },
          { name: "Trevian Carson", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Tylen Riley", min: 17, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -3.21, zScores: { pts: -0.289, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.6, ftImpact: 1.389, to: -0.719 } },
          { name: "Myles Colvin", min: 28, pts: 23, reb: 2, ast: 1, stl: 3, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 11, ftm: 4, fta: 6, composite: 9.08, zScores: { pts: 2.082, reb: -0.461, ast: -0.26, stl: 2.504, blk: 0.628, tpm: 3.446, fgImpact: 1.684, ftImpact: -0.672, to: 0.133 } }
        ]
      }
    },
      {
      id: "401912231",
      line: "Army Black Knights 79 @ UTSA Roadrunners 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ARMY", name: "Army Black Knights", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 61,
        players: [
          { name: "Chinedum Okpukpara", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "JJ Kelly", min: 32, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -0.48, zScores: { pts: 0.269, reb: -0.096, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.807, ftImpact: 0, to: 0.133 } },
          { name: "Preston Turner", min: 8, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -0.707, reb: -1.192, ast: -0.762, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.946, ftImpact: 0, to: 0.133 } },
          { name: "KJ Tenner", min: 31, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: -0.37, zScores: { pts: 0.409, reb: -0.096, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.461, ftImpact: -0.683, to: 0.133 } },
          { name: "Isaiah Watts", min: 24, pts: 3, reb: 2, ast: 0, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: 1.429, blk: 0.628, tpm: 0.131, fgImpact: -1.637, ftImpact: 0, to: 0.984 } },
          { name: "Kanyon Taylor", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } },
          { name: "Jayson Peterson", min: 21, pts: 6, reb: 5, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.289, reb: 0.634, ast: -0.762, stl: -0.719, blk: 1.746, tpm: -0.697, fgImpact: 0.277, ftImpact: 0, to: -0.719 } },
          { name: "Naz Price", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.37, zScores: { pts: -0.846, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0.695, to: 0.984 } },
          { name: "Josiah LeGree", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.125, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.384, ftImpact: 0, to: 0.984 } },
          { name: "Dorian Hayes", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 3, composite: -4.84, zScores: { pts: -0.707, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: -1.714, to: 0.984 } },
          { name: "Shey Eberwein", min: 22, pts: 9, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.48, zScores: { pts: 0.13, reb: 0.999, ast: 0.746, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: -0.415, ftImpact: 0.695, to: -0.719 } },
          { name: "Isaiah Coleman", min: 19, pts: 10, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: -1.05, zScores: { pts: 0.269, reb: 0.634, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.369, ftImpact: -1.367, to: 0.133 } },
          { name: "Demari Williams", min: 6, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.568, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0, to: 0.984 } }
        ]
      }
    },
      {
      id: "401906807",
      line: "Oklahoma Sooners 70 @ Purdue Boilermakers 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 70,
        players: [
          { name: "Kai Rogers", min: 33, pts: 6, reb: 2, ast: 0, stl: 3, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.77, zScores: { pts: -0.289, reb: -0.461, ast: -0.762, stl: 2.504, blk: 2.864, tpm: -0.697, fgImpact: 0.623, ftImpact: 0, to: 0.984 } },
          { name: "Derrion Reid", min: 24, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.66, zScores: { pts: -0.289, reb: -0.096, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.507, ftImpact: 0.695, to: 0.133 } },
          { name: "Xzayvier Brown", min: 32, pts: 11, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 13, ftm: 4, fta: 5, composite: -0.08, zScores: { pts: 0.409, reb: 0.269, ast: 1.752, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -2.145, ftImpact: 0.359, to: -0.719 } },
          { name: "Pop Isaacs", min: 31, pts: 17, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 6.72, zScores: { pts: 1.245, reb: 0.634, ast: 1.752, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 2.376, ftImpact: 0, to: 0.133 } },
          { name: "B.J. Edwards", min: 34, pts: 9, reb: 9, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 2.78, zScores: { pts: 0.13, reb: 2.095, ast: 0.746, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.323, ftImpact: 0, to: 0.133 } },
          { name: "Gage Mayfield", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.4, zScores: { pts: -0.986, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -0.683, to: 0.133 } },
          { name: "Khani Rooths", min: 17, pts: 7, reb: 1, ast: 0, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.78, zScores: { pts: -0.149, reb: -0.826, ast: -0.762, stl: 2.504, blk: 0.628, tpm: 0.131, fgImpact: 0.969, ftImpact: 0, to: -0.719 } },
          { name: "Yaak Yaak", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.133 } },
          { name: "Dayton Forsythe", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -0.86, zScores: { pts: -0.01, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -0.161, ftImpact: -0.336, to: 0.984 } },
          { name: "Quincy Wadley", min: 7, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.428, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.161, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 63,
        players: [
          { name: "Daniel Jacobsen", min: 30, pts: 8, reb: 2, ast: 2, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: -0.01, reb: -0.461, ast: 0.243, stl: -0.719, blk: 2.864, tpm: -0.697, fgImpact: -0.669, ftImpact: 0, to: 0.133 } },
          { name: "Luke Ertel", min: 30, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: -0.74, zScores: { pts: 0.409, reb: -0.096, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.576, ftImpact: 0, to: -0.719 } },
          { name: "Antione West Jr", min: 30, pts: 17, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 4.64, zScores: { pts: 1.245, reb: 0.634, ast: 1.752, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 0.3, ftImpact: 0, to: 0.133 } },
          { name: "Jack Benter", min: 22, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.568, reb: -0.461, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0, to: -2.422 } },
          { name: "Gicarri Harris", min: 23, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.3, zScores: { pts: -0.01, reb: -0.096, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.277, ftImpact: 0, to: 0.133 } },
          { name: "Enzo Shahrvin", min: 8, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.289, reb: 0.634, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 1.315, ftImpact: 0, to: 0.984 } },
          { name: "Caden Pierce", min: 18, pts: 3, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.707, reb: 1.364, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.254, ftImpact: 0, to: -0.719 } },
          { name: "Raleigh Burgess", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Omer Mayer", min: 12, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0, to: 0.984 } },
          { name: "C.J. Cox", min: 25, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.73, zScores: { pts: -0.289, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.507, ftImpact: 0.695, to: 0.133 } }
        ]
      }
    },
      {
      id: "401920528",
      line: "Maryland Terrapins 71 @ San Diego State Aztecs 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MD", name: "Maryland Terrapins", score: 71,
        players: [
          { name: "Tomislav Buljan", min: 14, pts: 1, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.42, zScores: { pts: -0.986, reb: -0.096, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: -0.683, to: 0.133 } },
          { name: "Pharrel Payne", min: 29, pts: 8, reb: 4, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 6, fta: 6, composite: -0.14, zScores: { pts: -0.01, reb: 0.269, ast: -0.762, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: -1.291, ftImpact: 2.084, to: -0.719 } },
          { name: "Mike McNair Jr.", min: 27, pts: 22, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 6, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 7.66, zScores: { pts: 1.942, reb: -0.461, ast: -0.762, stl: 1.429, blk: -0.49, tpm: 4.275, fgImpact: 0.208, ftImpact: 1.389, to: 0.133 } },
          { name: "Andre Mills", min: 15, pts: 7, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -1.96, zScores: { pts: -0.149, reb: -0.826, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -1.199, ftImpact: 0.695, to: -0.719 } },
          { name: "DJ Wagner", min: 35, pts: 12, reb: 7, ast: 3, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 3, composite: 1.78, zScores: { pts: 0.548, reb: 1.364, ast: 0.746, stl: 2.504, blk: -0.49, tpm: 0.96, fgImpact: 0.807, ftImpact: -3.092, to: -1.57 } },
          { name: "Baba Oladotun", min: 24, pts: 4, reb: 2, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.568, reb: -0.461, ast: 0.746, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: -0.507, ftImpact: 0, to: -0.719 } },
          { name: "Austin Brown", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } },
          { name: "Robert Jennings II", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.846, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.438, ftImpact: 0, to: 0.984 } },
          { name: "Kaden House", min: 30, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: 2.02, zScores: { pts: 0.548, reb: 0.269, ast: 0.243, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: -0.761, ftImpact: 1.389, to: -1.57 } },
          { name: "Bishop Boswell", min: 17, pts: 3, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.38, zScores: { pts: -0.707, reb: 0.269, ast: 0.746, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.6, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 75,
        players: [
          { name: "Tae Simmons", min: 17, pts: 15, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 7, fta: 7, composite: 6.04, zScores: { pts: 0.966, reb: 0.269, ast: -0.26, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: 1.407, ftImpact: 2.431, to: 0.984 } },
          { name: "Bear Cherry", min: 30, pts: 10, reb: 6, ast: 2, stl: 3, blk: 9, to: 4, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 11.19, zScores: { pts: 0.269, reb: 0.999, ast: 0.243, stl: 2.504, blk: 9.573, tpm: -0.697, fgImpact: 1.061, ftImpact: -0.336, to: -2.422 } },
          { name: "Chance Gladden", min: 33, pts: 12, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 5, fta: 6, composite: 0.15, zScores: { pts: 0.548, reb: -0.826, ast: -0.26, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: -0.415, ftImpact: 0.706, to: -0.719 } },
          { name: "Elzie Harrington", min: 29, pts: 12, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 1.6, zScores: { pts: 0.548, reb: 0.634, ast: 0.746, stl: -0.719, blk: 0.628, tpm: 0.96, fgImpact: -0.323, ftImpact: 0.695, to: -1.57 } },
          { name: "Latrell Davis", min: 28, pts: 16, reb: 6, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 7, fta: 8, composite: 1, zScores: { pts: 1.106, reb: 0.999, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.669, ftImpact: 1.401, to: -1.57 } },
          { name: "Luca Vincini", min: 10, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.125, reb: -0.096, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.133 } },
          { name: "Luka Skoric", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "David Torresani", min: 9, pts: 0, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.125, reb: -0.461, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: -0.719 } },
          { name: "Zach White", min: 13, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Isaiah Sy", min: 22, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -0.76, zScores: { pts: 0.269, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.277, ftImpact: -0.336, to: 0.133 } }
        ]
      }
    },
      {
      id: "401929282",
      line: "Boston College Eagles 75 @ UCF Knights 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BC", name: "Boston College Eagles", score: 75,
        players: [
          { name: "Colby Duggan", min: 14, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.125, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0, to: 0.133 } },
          { name: "Luke Hunger", min: 22, pts: 14, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 9, fta: 12, composite: -1.03, zScores: { pts: 0.827, reb: 1.364, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -1.199, ftImpact: 0.034, to: -0.719 } },
          { name: "Zak Smrekar", min: 38, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: -0.3, zScores: { pts: 0.548, reb: -0.461, ast: 0.243, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.277, ftImpact: 1.737, to: -1.57 } },
          { name: "Money Williams", min: 35, pts: 27, reb: 4, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 8, fga: 19, ftm: 10, fta: 10, composite: 4.52, zScores: { pts: 2.64, reb: 0.269, ast: -0.26, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: -0.299, ftImpact: 3.473, to: -2.422 } },
          { name: "Armoni Zeigler", min: 36, pts: 13, reb: 7, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: 3.29, zScores: { pts: 0.687, reb: 1.364, ast: -0.26, stl: -0.719, blk: 1.746, tpm: 0.131, fgImpact: 0.023, ftImpact: -0.672, to: 0.984 } },
          { name: "Brandon Benjamin", min: 18, pts: 4, reb: 7, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 2.01, zScores: { pts: -0.568, reb: 1.364, ast: -0.762, stl: 0.355, blk: 1.746, tpm: -0.697, fgImpact: -0.254, ftImpact: 0.695, to: 0.133 } },
          { name: "Andrija Bukumirovic", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Ernest Shelton", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0, to: 0.984 } },
          { name: "Jacob Furphy", min: 23, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.428, reb: 0.269, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: 0.531, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 73,
        players: [
          { name: "Isaiah Malone", min: 22, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -1.76, zScores: { pts: -0.428, reb: -0.096, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: -0.161, ftImpact: 0.347, to: 0.133 } },
          { name: "Churchill Abass", min: 19, pts: 8, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 5, composite: -1.88, zScores: { pts: -0.01, reb: -0.096, ast: -0.762, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 0.969, ftImpact: -2.397, to: 0.133 } },
          { name: "Mister Dean", min: 22, pts: 2, reb: 4, ast: 0, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: -1.74, zScores: { pts: -0.846, reb: 0.269, ast: -0.762, stl: 1.429, blk: 1.746, tpm: -0.697, fgImpact: -0.946, ftImpact: -2.061, to: 0.133 } },
          { name: "Arturo Dean", min: 18, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.14, zScores: { pts: -0.568, reb: -0.461, ast: 0.746, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: 0, to: 0.133 } },
          { name: "Dior Johnson", min: 34, pts: 23, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 19, ftm: 9, fta: 9, composite: 4.45, zScores: { pts: 2.082, reb: 0.634, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -1.868, ftImpact: 3.126, to: 0.984 } },
          { name: "Lewis Walker", min: 9, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.125, reb: -1.192, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Elijah Hulsewe", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "John Bol", min: 14, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 4, composite: -4.29, zScores: { pts: -0.568, reb: 0.269, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.946, ftImpact: -1.367, to: 0.984 } },
          { name: "Jahda Swann", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Carmelo Pacheco", min: 15, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: -0.01, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.623, ftImpact: 0, to: 0.984 } },
          { name: "Cayden Vasko", min: 9, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.79, zScores: { pts: -1.125, reb: -0.826, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: -1.031, to: -0.719 } },
          { name: "Riley Kugel", min: 28, pts: 19, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 8, fta: 8, composite: 6.12, zScores: { pts: 1.524, reb: -0.826, ast: -0.26, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: 0.807, ftImpact: 2.778, to: 0.984 } }
        ]
      }
    },
      {
      id: "401921674",
      line: "Arizona State Sun Devils 73 @ South Carolina Gamecocks 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 73,
        players: [
          { name: "Paulius Murauskas", min: 40, pts: 29, reb: 8, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 9, fga: 17, ftm: 11, fta: 12, composite: 7.57, zScores: { pts: 2.919, reb: 1.729, ast: 0.243, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 1.177, ftImpact: 2.79, to: -1.57 } },
          { name: "Ben Defty", min: 11, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.568, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: 0, to: 0.133 } },
          { name: "JRob Croy", min: 11, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -1.125, reb: -0.826, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Joel Foxwell", min: 38, pts: 9, reb: 2, ast: 8, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: 3.04, zScores: { pts: 0.13, reb: -0.461, ast: 3.261, stl: 1.429, blk: -0.49, tpm: 0.131, fgImpact: -0.761, ftImpact: -0.336, to: 0.133 } },
          { name: "Dillan Shaw", min: 38, pts: 19, reb: 11, ast: 2, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 14, ftm: 4, fta: 4, composite: 9.78, zScores: { pts: 1.524, reb: 2.825, ast: 0.243, stl: 2.504, blk: -0.49, tpm: 1.789, fgImpact: -0.138, ftImpact: 1.389, to: 0.133 } },
          { name: "Ajak Nyuon", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Jonathan Griman", min: 17, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 4, composite: -5.34, zScores: { pts: -0.289, reb: -0.826, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 1.315, ftImpact: -4.122, to: 0.133 } },
          { name: "Filip Malesevic", min: 10, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.846, reb: -0.826, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: 0, to: 0.984 } },
          { name: "Emmanuel Innocenti", min: 22, pts: 0, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -1.125, reb: -0.461, ast: 1.249, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.133 } },
          { name: "Bryce Ford", min: 12, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.568, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 80,
        players: [
          { name: "Juan Fernandez", min: 29, pts: 9, reb: 5, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.46, zScores: { pts: 0.13, reb: 0.634, ast: 0.746, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: -0.069, ftImpact: 0.695, to: -0.719 } },
          { name: "Aleksas Bieliauskas", min: 32, pts: 25, reb: 13, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 8, fta: 10, composite: 9.46, zScores: { pts: 2.361, reb: 3.555, ast: -0.26, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 2.376, ftImpact: 0.717, to: 0.133 } },
          { name: "Camden Heide", min: 25, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -0.707, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.6, ftImpact: 0, to: -1.57 } },
          { name: "Kory Mincy", min: 36, pts: 15, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: 0.27, zScores: { pts: 0.966, reb: -0.826, ast: 1.752, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.23, ftImpact: -0.672, to: -0.719 } },
          { name: "Marcus Johnson", min: 28, pts: 19, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 9, fta: 9, composite: 4.17, zScores: { pts: 1.524, reb: -0.826, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.807, ftImpact: 3.126, to: 0.133 } },
          { name: "Jakub Necas", min: 24, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.88, zScores: { pts: -0.289, reb: -0.096, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: 0.695, to: 0.133 } },
          { name: "Shane Blakeney", min: 19, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -5.69, zScores: { pts: -0.846, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: -2.061, to: 0.984 } },
          { name: "Davion Hannah", min: 7, pts: 1, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -2.22, zScores: { pts: -0.986, reb: -0.096, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: -0.683, to: 0.984 } }
        ]
      }
    },
      {
      id: "401920538",
      line: "TCU Horned Frogs 87 @ Creighton Bluejays 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 87,
        players: [
          { name: "Xavier Edmonds", min: 15, pts: 8, reb: 8, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 9, composite: -3.6, zScores: { pts: -0.01, reb: 1.729, ast: -0.762, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: -3.764, to: -1.57 } },
          { name: "Robbie Avila", min: 11, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.846, reb: -0.461, ast: -0.26, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0.438, ftImpact: 0, to: 0.984 } },
          { name: "Tanner Toolson", min: 28, pts: 12, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.44, zScores: { pts: 0.548, reb: -0.461, ast: -0.26, stl: -0.719, blk: 0.628, tpm: 1.789, fgImpact: 0.623, ftImpact: 0.011, to: -0.719 } },
          { name: "Brock Harding", min: 38, pts: 19, reb: 7, ast: 10, stl: 4, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 15, ftm: 3, fta: 3, composite: 12.7, zScores: { pts: 1.524, reb: 1.364, ast: 4.267, stl: 3.578, blk: -0.49, tpm: 2.618, fgImpact: -0.484, ftImpact: 1.042, to: -0.719 } },
          { name: "Micah Robinson", min: 38, pts: 13, reb: 5, ast: 7, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 15, ftm: 0, fta: 1, composite: -0.93, zScores: { pts: 0.687, reb: 0.634, ast: 2.758, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: -0.484, ftImpact: -1.031, to: -2.422 } },
          { name: "Ryan Hunt", min: 9, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -0.568, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.531, ftImpact: 0, to: -0.719 } },
          { name: "DJ Thomas", min: 29, pts: 17, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 3, composite: 6.13, zScores: { pts: 1.245, reb: 0.634, ast: -0.26, stl: 0.355, blk: 0.628, tpm: 1.789, fgImpact: 1.938, ftImpact: -0.336, to: 0.133 } },
          { name: "Trent Lincoln", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -3.65, zScores: { pts: -0.707, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.438, ftImpact: 0.347, to: 0.133 } },
          { name: "Gavin Sykes", min: 27, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: -1.28, zScores: { pts: 0.13, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: -0.415, ftImpact: 0.347, to: 0.133 } }
        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 95,
        players: [
          { name: "Oswin Erhunmwunse", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -2.33, zScores: { pts: -0.707, reb: -0.461, ast: -0.762, stl: -0.719, blk: 0.628, tpm: -0.697, fgImpact: 0.092, ftImpact: -0.683, to: 0.984 } },
          { name: "Jackson McAndrew", min: 15, pts: 11, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.71, zScores: { pts: 0.409, reb: 0.634, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: 0.715, ftImpact: 0, to: 0.133 } },
          { name: "Wes Enis", min: 34, pts: 20, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 14, ftm: 5, fta: 9, composite: 1.01, zScores: { pts: 1.664, reb: -0.096, ast: 1.249, stl: -0.719, blk: -0.49, tpm: 1.789, fgImpact: -0.138, ftImpact: -2.386, to: 0.133 } },
          { name: "BJ Davis", min: 34, pts: 17, reb: 5, ast: 3, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 9, ftm: 5, fta: 7, composite: 2.59, zScores: { pts: 1.245, reb: 0.634, ast: 0.746, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: 0.807, ftImpact: -0.325, to: -2.422 } },
          { name: "Austin Swartz", min: 34, pts: 11, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: 1.04, zScores: { pts: 0.409, reb: -0.826, ast: 1.249, stl: 0.355, blk: -0.49, tpm: 0.96, fgImpact: -0.761, ftImpact: 0.011, to: 0.133 } },
          { name: "Trevon Carter-Givens", min: 5, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.23, zScores: { pts: -0.289, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.876, ftImpact: 0.695, to: 0.984 } },
          { name: "Jasen Green", min: 24, pts: 8, reb: 6, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: 2.79, zScores: { pts: -0.01, reb: 0.999, ast: 0.746, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 0.969, ftImpact: -0.336, to: 0.133 } },
          { name: "Fredrick King", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.984 } },
          { name: "Katrelle Harmon", min: 15, pts: 6, reb: 0, ast: 7, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.289, reb: -1.192, ast: 2.758, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 1.315, ftImpact: 0, to: -1.57 } },
          { name: "Hudson Greer", min: 25, pts: 13, reb: 2, ast: 0, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 4.91, zScores: { pts: 0.687, reb: -0.461, ast: -0.762, stl: 3.578, blk: -0.49, tpm: 0.131, fgImpact: 1.246, ftImpact: 0, to: 0.984 } }
        ]
      }
    },
      {
      id: "401909506",
      line: "DePaul Blue Demons 64 @ Pittsburgh Panthers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 64,
        players: [
          { name: "Fabian Flores", min: 15, pts: 2, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 0.82, zScores: { pts: -0.846, reb: -0.461, ast: -0.26, stl: 0.355, blk: 1.746, tpm: -0.697, fgImpact: -0.692, ftImpact: 0.695, to: 0.984 } },
          { name: "Ade Popoola", min: 34, pts: 15, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 4.95, zScores: { pts: 0.966, reb: 0.634, ast: -0.762, stl: -0.719, blk: 0.628, tpm: 3.446, fgImpact: -0.23, ftImpact: 0, to: 0.984 } },
          { name: "Noah Meeusen", min: 37, pts: 6, reb: 4, ast: 7, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: -0.289, reb: 0.269, ast: 2.758, stl: 1.429, blk: -0.49, tpm: 0.96, fgImpact: -0.853, ftImpact: 0, to: -1.57 } },
          { name: "Koree Cotton", min: 27, pts: 8, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 6, fta: 8, composite: -1.58, zScores: { pts: -0.01, reb: -0.461, ast: -0.762, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: -1.637, ftImpact: 0.023, to: 0.984 } },
          { name: "Layden Blocker", min: 34, pts: 7, reb: 2, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 13, ftm: 1, fta: 1, composite: -5.42, zScores: { pts: -0.149, reb: -0.461, ast: 0.243, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -2.145, ftImpact: 0.347, to: -2.422 } },
          { name: "Theo Pierre-Justin", min: 7, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.428, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.131, fgImpact: 0.876, ftImpact: 0, to: 0.984 } },
          { name: "Magoon Gwath", min: 25, pts: 19, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 10, ftm: 4, fta: 5, composite: 5.56, zScores: { pts: 1.524, reb: 1.729, ast: -0.26, stl: -0.719, blk: 0.628, tpm: 0.131, fgImpact: 2.03, ftImpact: 0.359, to: 0.133 } },
          { name: "Kruz McClure", min: 16, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.26, zScores: { pts: -0.846, reb: -0.461, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0.695, to: 0.984 } },
          { name: "Kahmare Holmes", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.125, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.692, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 71,
        players: [
          { name: "Akir Souare", min: 11, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -1.125, reb: -0.461, ast: -0.762, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 0, ftImpact: 0, to: 0.133 } },
          { name: "Baye Ndongo", min: 34, pts: 18, reb: 15, ast: 2, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 7, fga: 14, ftm: 4, fta: 6, composite: 5.72, zScores: { pts: 1.385, reb: 4.285, ast: 0.243, stl: 0.355, blk: 1.746, tpm: -0.697, fgImpact: 0.646, ftImpact: -0.672, to: -1.57 } },
          { name: "Naithan George", min: 25, pts: 14, reb: 0, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 2.02, zScores: { pts: 0.827, reb: -1.192, ast: 1.249, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.715, ftImpact: 1.389, to: -0.719 } },
          { name: "A'lahn Sumler", min: 38, pts: 18, reb: 1, ast: 0, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 1.61, zScores: { pts: 1.385, reb: -0.826, ast: -0.762, stl: -0.719, blk: 0.628, tpm: 1.789, fgImpact: 1.338, ftImpact: 0.347, to: -1.57 } },
          { name: "Jonathan Powell", min: 39, pts: 7, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: -0.149, reb: 0.269, ast: -0.26, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -0.853, ftImpact: 0.695, to: 0.133 } },
          { name: "Chase Foster", min: 34, pts: 9, reb: 7, ast: 0, stl: 4, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: 2.88, zScores: { pts: 0.13, reb: 1.364, ast: -0.762, stl: 3.578, blk: 0.628, tpm: 0.96, fgImpact: -0.761, ftImpact: -0.683, to: -1.57 } },
          { name: "Armani Mighty", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.125, reb: -1.192, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.346, ftImpact: 0, to: 0.984 } },
          { name: "Jalil Bethea", min: 18, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2.75, zScores: { pts: -0.428, reb: -0.826, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -0.161, ftImpact: 0.347, to: 0.984 } }
        ]
      }
    },
      {
      id: "401911523",
      line: "UC Davis Aggies 68 @ Jacksonville State Gamecocks 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 68,
        players: [
          { name: "Isaiah Chappell", min: 31, pts: 9, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 2, composite: 1.25, zScores: { pts: 0.13, reb: 0.269, ast: -0.26, stl: 2.504, blk: -0.49, tpm: 1.789, fgImpact: -0.761, ftImpact: -2.061, to: 0.133 } },
          { name: "Ylan Esso-Essis", min: 30, pts: 16, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 6.14, zScores: { pts: 1.106, reb: 1.729, ast: 0.243, stl: 0.355, blk: -0.49, tpm: 0.96, fgImpact: 0.554, ftImpact: 0.695, to: 0.984 } },
          { name: "Chase Rawlins", min: 33, pts: 10, reb: 2, ast: 6, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 3, composite: 0.73, zScores: { pts: 0.269, reb: -0.461, ast: 2.255, stl: 0.355, blk: -0.49, tpm: -0.697, fgImpact: 1.407, ftImpact: -0.336, to: -1.57 } },
          { name: "Jalen Stokes", min: 32, pts: 13, reb: 2, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 0.2, zScores: { pts: 0.687, reb: -0.461, ast: -0.762, stl: 0.355, blk: 0.628, tpm: -0.697, fgImpact: 1.153, ftImpact: 0.011, to: -0.719 } },
          { name: "Clarence Massamba", min: 31, pts: 10, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: -0.2, zScores: { pts: 0.269, reb: -0.096, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.623, ftImpact: 1.389, to: -0.719 } },
          { name: "Omer Suljanovic", min: 17, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.15, zScores: { pts: -0.846, reb: 0.269, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: -1.038, ftImpact: 0.695, to: -1.57 } },
          { name: "Aleks Szymczyk", min: 11, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.289, reb: -0.826, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 1.315, ftImpact: 0, to: -0.719 } },
          { name: "Caspian Jones", min: 15, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.846, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.438, ftImpact: 0, to: 0.133 } }
        ]
      },
      home: {
        abbr: "JXST", name: "Jacksonville State Gamecocks", score: 63,
        players: [

        ]
      }
    },
      {
      id: "401917546",
      line: "Pacific Tigers 71 @ Omaha Mavericks 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 71,
        players: [
          { name: "Gavin Ripp", min: 33, pts: 11, reb: 10, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 5.51, zScores: { pts: 0.409, reb: 2.46, ast: 0.243, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: 1.153, ftImpact: 0, to: 0.133 } },
          { name: "Jaion Pitt", min: 34, pts: 26, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 8, fga: 15, ftm: 9, fta: 11, composite: 6.76, zScores: { pts: 2.5, reb: 0.269, ast: -0.26, stl: 0.355, blk: 0.628, tpm: 0.131, fgImpact: 1.084, ftImpact: 1.065, to: 0.984 } },
          { name: "Adriel Nyorha", min: 35, pts: 2, reb: 9, ast: 6, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 3.78, zScores: { pts: -0.846, reb: 2.095, ast: 2.255, stl: 1.429, blk: -0.49, tpm: -0.697, fgImpact: -0.946, ftImpact: 0, to: 0.984 } },
          { name: "Jaden Winston", min: 31, pts: 7, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 13, ftm: 2, fta: 2, composite: -2.94, zScores: { pts: -0.149, reb: 0.269, ast: 0.746, stl: 0.355, blk: -0.49, tpm: 0.131, fgImpact: -2.929, ftImpact: 0.695, to: -1.57 } },
          { name: "CJ Jones", min: 31, pts: 10, reb: 3, ast: 2, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 3, fga: 18, ftm: 1, fta: 2, composite: -1.19, zScores: { pts: 0.269, reb: -0.096, ast: 0.243, stl: -0.719, blk: 1.746, tpm: 1.789, fgImpact: -3.874, ftImpact: -0.683, to: 0.133 } },
          { name: "Jaylen Thompson", min: 13, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.289, reb: -0.096, ast: -0.762, stl: -0.719, blk: -0.49, tpm: 0.96, fgImpact: 0.185, ftImpact: 0, to: 0.984 } },
          { name: "Jacob McFarland", min: 13, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.29, zScores: { pts: -0.149, reb: -0.096, ast: 0.243, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 1.315, ftImpact: -0.683, to: 0.984 } },
          { name: "Damarion Vann-Kelly", min: 10, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.846, reb: -0.096, ast: -0.26, stl: -0.719, blk: -0.49, tpm: -0.697, fgImpact: 0.092, ftImpact: 0, to: 0.984 } }
        ]
      },
      home: {
        abbr: "OMA", name: "Omaha Mavericks", score: 62,
        players: [

        ]
      }
    }
    ]
  },
    "2026-11-27": {
    games: [
      {
      id: "401925703",
      line: "Oakland Golden Grizzlies 46 @ Houston Cougars 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OAK", name: "Oakland Golden Grizzlies", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 77,
        players: [
          { name: "Delrecco Gillespie", min: 13, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.2, zScores: { pts: -0.499, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0.681, to: 0.863 } },
          { name: "Chase McCarty", min: 16, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.644, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -1.045, ftImpact: 0, to: 0.863 } },
          { name: "Joseph Tugler", min: 25, pts: 4, reb: 8, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.31, zScores: { pts: -0.499, reb: 1.733, ast: 0.738, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -1.045, ftImpact: 0.681, to: -0.672 } },
          { name: "Dedan Thomas Jr.", min: 23, pts: 5, reb: 2, ast: 6, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -0.354, reb: -0.376, ast: 2.288, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: -0.972, ftImpact: 0, to: -1.439 } },
          { name: "Mercy Miller", min: 29, pts: 23, reb: 5, ast: 3, stl: 4, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 6, fta: 6, composite: 12.2, zScores: { pts: 2.259, reb: 0.679, ast: 0.738, stl: 3.258, blk: -0.486, tpm: 1.62, fgImpact: 1.997, ftImpact: 2.042, to: 0.096 } },
          { name: "Braden East", min: 21, pts: 6, reb: 5, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -1.24, zScores: { pts: -0.209, reb: 0.679, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 0.681, to: -1.439 } },
          { name: "Arafan Diane", min: 22, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.209, reb: -0.025, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.59, ftImpact: 0, to: 0.863 } },
          { name: "Corey Hadnot II", min: 19, pts: 5, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 0.09, zScores: { pts: -0.354, reb: -1.079, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.672, ftImpact: 0.681, to: 0.863 } },
          { name: "Ikenna Alozie", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -0.789, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.096 } },
          { name: "Bryce Jackson", min: 4, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.36, zScores: { pts: -0.354, reb: -1.079, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: 0.89, ftImpact: 0, to: 0.863 } },
          { name: "Chendall Weaver", min: 21, pts: 14, reb: 5, ast: 1, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 6.23, zScores: { pts: 0.953, reb: 0.679, ast: -0.295, stl: -0.675, blk: 1.923, tpm: 0.857, fgImpact: 1.925, ftImpact: 0, to: 0.863 } },
          { name: "Kordel Jefferson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920429",
      line: "Virginia Cavaliers 83 @ Xavier Musketeers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 83,
        players: [
          { name: "Nolan Adekunle", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -0.644, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: -1.439 } },
          { name: "Thijs De Ridder", min: 35, pts: 14, reb: 10, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: -0.08, zScores: { pts: 0.953, reb: 2.436, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.382, ftImpact: -0.276, to: -2.207 } },
          { name: "Johann Grunloh", min: 20, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.789, reb: -0.025, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: 0.096 } },
          { name: "Sam Lewis", min: 33, pts: 21, reb: 8, ast: 4, stl: 2, blk: 2, to: 2, tpm: 3, fgm: 7, fga: 15, ftm: 4, fta: 5, composite: 9.66, zScores: { pts: 1.969, reb: 1.733, ast: 1.255, stl: 1.291, blk: 1.923, tpm: 1.62, fgImpact: 0.136, ftImpact: 0.405, to: -0.672 } },
          { name: "Chance Mallory", min: 34, pts: 10, reb: 8, ast: 9, stl: 0, blk: 1, to: 5, tpm: 2, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 5.37, zScores: { pts: 0.372, reb: 1.733, ast: 3.838, stl: -0.675, blk: 0.719, tpm: 0.857, fgImpact: 0.145, ftImpact: 1.361, to: -2.974 } },
          { name: "Kalu Anya", min: 20, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -2.42, zScores: { pts: -0.499, reb: 0.679, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: -1.232, to: -0.672 } },
          { name: "Martin Carrere", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jan Vide", min: 18, pts: 12, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 4, composite: 3.58, zScores: { pts: 0.662, reb: -0.376, ast: -0.295, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 1.78, ftImpact: 1.361, to: 0.096 } },
          { name: "Elijah Gertrude", min: 23, pts: 17, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 3.85, zScores: { pts: 1.388, reb: -0.728, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 2.384, fgImpact: 0.808, ftImpact: -0.616, to: 0.863 } },
          { name: "Jurian Dixon", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: 71,
        players: [
          { name: "Filip Borovicanin", min: 25, pts: 8, reb: 8, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 6, composite: 0.49, zScores: { pts: 0.082, reb: 1.733, ast: 0.738, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -0.899, ftImpact: -3.144, to: 0.863 } },
          { name: "Jovan Milicevic", min: 24, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.417, ftImpact: 0, to: 0.863 } },
          { name: "Mike Nwoko", min: 19, pts: 15, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 7, fta: 10, composite: 2.3, zScores: { pts: 1.098, reb: 0.327, ast: -0.295, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.663, ftImpact: -0.487, to: 0.863 } },
          { name: "Kalek House", min: 27, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -0.04, zScores: { pts: 0.082, reb: -0.728, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: 1.361, to: 0.096 } },
          { name: "Tru Washington", min: 31, pts: 5, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.354, reb: -0.728, ast: -0.295, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: -1.344, ftImpact: 0, to: -0.672 } },
          { name: "Rolyns Aligbe", min: 16, pts: 3, reb: 3, ast: 0, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -2.48, zScores: { pts: -0.644, reb: -0.025, ast: -0.812, stl: 2.274, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: -1.912, to: -0.672 } },
          { name: "Gabriel Pozzato", min: 19, pts: 12, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 2.82, zScores: { pts: 0.662, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 1.035, ftImpact: 1.021, to: 0.863 } },
          { name: "Nikos Chitikoudis", min: 16, pts: 8, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: 0.082, reb: -0.728, ast: -0.295, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.663, ftImpact: 0, to: 0.096 } },
          { name: "Ruben Dominguez", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } },
          { name: "Chance Westry", min: 14, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: -0.14, zScores: { pts: 0.372, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: -1.232, to: 0.863 } }
        ]
      }
    },
      {
      id: "401913531",
      line: "Western Kentucky Hilltoppers 76 @ Illinois Fighting Illini 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WKU", name: "Western Kentucky Hilltoppers", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 116,
        players: [
          { name: "Tomislav Ivisic", min: 20, pts: 6, reb: 4, ast: 7, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 4.9, zScores: { pts: -0.209, reb: 0.327, ast: 2.805, stl: -0.675, blk: 1.923, tpm: 0.857, fgImpact: -0.227, ftImpact: 0, to: 0.096 } },
          { name: "Ethan Brown", min: 29, pts: 22, reb: 8, ast: 4, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 12, ftm: 2, fta: 2, composite: 9.39, zScores: { pts: 2.114, reb: 1.733, ast: 1.255, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 2.07, ftImpact: 0.681, to: -0.672 } },
          { name: "Lincoln Williams", min: 18, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.03, zScores: { pts: 0.082, reb: -0.025, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 1.035, ftImpact: 0, to: 0.863 } },
          { name: "Quentin Coleman", min: 22, pts: 16, reb: 5, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 6.56, zScores: { pts: 1.243, reb: 0.679, ast: 1.771, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.735, ftImpact: 1.361, to: 0.096 } },
          { name: "Andrej Stojakovic", min: 24, pts: 18, reb: 8, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 9, ftm: 10, fta: 10, composite: 4.57, zScores: { pts: 1.533, reb: 1.733, ast: 1.255, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.082, ftImpact: 3.403, to: -1.439 } },
          { name: "Zavier Zens", min: 24, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.34, zScores: { pts: 0.517, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.29, ftImpact: 0, to: 0.096 } },
          { name: "Landon Davis", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.34, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: -1.912, to: 0.863 } },
          { name: "Zvonimir Ivisic", min: 16, pts: 9, reb: 6, ast: 2, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 4.82, zScores: { pts: 0.227, reb: 1.03, ast: 0.221, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: -0.227, ftImpact: 1.361, to: 0.863 } },
          { name: "Jason Jakstys", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.92, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.956, to: 0.863 } },
          { name: "Stefan Vaaks", min: 27, pts: 24, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 6, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 5.92, zScores: { pts: 2.404, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 3.912, fgImpact: 1.325, ftImpact: 0.681, to: -1.439 } },
          { name: "Blake Fagbemi", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Quentin McCoy", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Lucas Morillo", min: 5, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -1.08, reb: -0.728, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920535",
      line: "San Diego State Aztecs 75 @ Texas Tech Red Raiders 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 75,
        players: [
          { name: "Tae Simmons", min: 32, pts: 21, reb: 7, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 7, fta: 9, composite: 9.27, zScores: { pts: 1.969, reb: 1.382, ast: 0.221, stl: 0.308, blk: 3.128, tpm: -0.671, fgImpact: 2.37, ftImpact: 0.47, to: 0.096 } },
          { name: "Bear Cherry", min: 31, pts: 16, reb: 8, ast: 0, stl: 1, blk: 2, to: 7, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 1.89, zScores: { pts: 1.243, reb: 1.733, ast: -0.812, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: 1.997, ftImpact: 0.681, to: -4.509 } },
          { name: "Chance Gladden", min: 27, pts: 16, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 3.02, zScores: { pts: 1.243, reb: -0.025, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: -0.082, ftImpact: 1.361, to: -1.439 } },
          { name: "Elzie Harrington", min: 34, pts: 15, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.19, zScores: { pts: 1.098, reb: 0.679, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: -0.01, ftImpact: 0.681, to: -1.439 } },
          { name: "Latrell Davis", min: 36, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -2.02, zScores: { pts: -0.499, reb: -0.376, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.045, ftImpact: 0.681, to: -0.672 } },
          { name: "Luca Vincini", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.36, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "David Torresani", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Zach White", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.789, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Isaiah Sy", min: 18, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -5.22, zScores: { pts: -0.935, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.862, ftImpact: -0.616, to: 0.863 } }
        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 78,
        players: [
          { name: "Jamichael Stillwell", min: 15, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: -0.672 } },
          { name: "Darrion Williams", min: 37, pts: 18, reb: 6, ast: 4, stl: 3, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 9, ftm: 3, fta: 3, composite: 10.33, zScores: { pts: 1.533, reb: 1.03, ast: 1.255, stl: 2.274, blk: 0.719, tpm: 1.62, fgImpact: 1.552, ftImpact: 1.021, to: -0.672 } },
          { name: "Donovan Atwell", min: 31, pts: 17, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 5, fta: 5, composite: 6.15, zScores: { pts: 1.388, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 0.663, ftImpact: 1.701, to: 0.863 } },
          { name: "Cruz Davis", min: 35, pts: 11, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 13, ftm: 3, fta: 5, composite: -0.06, zScores: { pts: 0.517, reb: 0.679, ast: 1.255, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -2.389, ftImpact: -0.892, to: 0.096 } },
          { name: "Dra Gibbs-Lawhorn", min: 33, pts: 14, reb: 0, ast: 3, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 12, ftm: 4, fta: 4, composite: 0.23, zScores: { pts: 0.953, reb: -1.079, ast: 0.738, stl: -0.675, blk: 0.719, tpm: 0.857, fgImpact: -1.199, ftImpact: 1.361, to: -1.439 } },
          { name: "Josiah Moseley", min: 25, pts: 8, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.92, zScores: { pts: 0.082, reb: 1.382, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.59, ftImpact: 0.681, to: -0.672 } },
          { name: "Damarion Dennis", min: 9, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "DaKari Spear", min: 13, pts: 6, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: -0.209, reb: -0.728, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 0.145, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401921717",
      line: "Georgetown Hoyas 63 @ UCLA Bruins 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 63,
        players: [
          { name: "Caleb Williams", min: 18, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.26, zScores: { pts: 0.517, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -0.527, ftImpact: 0.681, to: 0.096 } },
          { name: "Vince Iwuchukwu", min: 26, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 4, fta: 6, composite: -4.75, zScores: { pts: -0.209, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -2.534, ftImpact: -0.551, to: 0.863 } },
          { name: "Kayvaun Mulready", min: 29, pts: 11, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 1.21, zScores: { pts: 0.517, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -0.899, ftImpact: 0.681, to: 0.096 } },
          { name: "Elmarko Jackson", min: 39, pts: 13, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 2.12, zScores: { pts: 0.808, reb: -0.025, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: 0.745, to: -0.672 } },
          { name: "Jaland Lowe", min: 40, pts: 7, reb: 2, ast: 5, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: 0.57, zScores: { pts: -0.064, reb: -0.376, ast: 1.771, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: -1.717, ftImpact: 0.065, to: -0.672 } },
          { name: "Josiah Parker", min: 22, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: -0.34, zScores: { pts: -0.064, reb: 0.679, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.218, ftImpact: 0.34, to: 0.096 } },
          { name: "Chol Machot", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -2.55, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: 1.923, tpm: -0.671, fgImpact: 0, ftImpact: -0.956, to: 0.096 } },
          { name: "Seal Diouf", min: 10, pts: 5, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 4, composite: -1.13, zScores: { pts: -0.354, reb: 0.679, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.89, ftImpact: -2.528, to: 0.863 } },
          { name: "Gabriel Landeira", min: 12, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.644, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 75,
        players: [
          { name: "Nikola Kusturica", min: 31, pts: 8, reb: 4, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 4, composite: 0.23, zScores: { pts: 0.082, reb: 0.327, ast: 0.738, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -0.972, ftImpact: 1.361, to: -1.439 } },
          { name: "Eric Dailey Jr.", min: 36, pts: 14, reb: 7, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 2, zScores: { pts: 0.953, reb: 1.382, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.309, ftImpact: 0, to: -1.439 } },
          { name: "Xavier Booker", min: 30, pts: 10, reb: 7, ast: 5, stl: 0, blk: 5, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: 8.13, zScores: { pts: 0.372, reb: 1.382, ast: 1.771, stl: -0.675, blk: 5.537, tpm: 0.093, fgImpact: -1.272, ftImpact: 0.065, to: 0.863 } },
          { name: "Jaylen Petty", min: 29, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: 0.372, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.082, ftImpact: 0, to: 0.863 } },
          { name: "Trent Perry", min: 16, pts: 8, reb: 3, ast: 3, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 5, composite: 1.51, zScores: { pts: 0.082, reb: -0.025, ast: 0.738, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: -0.6, ftImpact: -0.892, to: 0.863 } },
          { name: "Brandon Williams", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -0.789, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: 0.096 } },
          { name: "Joe Philon III", min: 20, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -1.08, reb: 1.382, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Azavier Robinson", min: 29, pts: 23, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 13, ftm: 6, fta: 6, composite: 6.97, zScores: { pts: 2.259, reb: -0.025, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 1.697, ftImpact: 2.042, to: 0.863 } }
        ]
      }
    },
      {
      id: "401921718",
      line: "Texas Longhorns 76 @ Saint Mary's Gaels 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tex", name: "Texas Longhorns", score: 76,
        players: [
          { name: "David Punch", min: 32, pts: 10, reb: 3, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 5, composite: -1.54, zScores: { pts: 0.372, reb: -0.025, ast: -0.812, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: 0.663, ftImpact: -2.188, to: -0.672 } },
          { name: "Matas Vokietaitis", min: 31, pts: 29, reb: 11, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 17, fta: 21, composite: 8.68, zScores: { pts: 3.13, reb: 2.788, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 1.552, ftImpact: 1.96, to: 0.863 } },
          { name: "Elyjah Freeman", min: 24, pts: 12, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 6, fta: 6, composite: 1.54, zScores: { pts: 0.662, reb: -0.376, ast: -0.295, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 0.59, ftImpact: 2.042, to: -1.439 } },
          { name: "Isaiah Johnson", min: 37, pts: 21, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 14, ftm: 6, fta: 9, composite: 0.67, zScores: { pts: 1.969, reb: 0.327, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.508, ftImpact: -0.827, to: -1.439 } },
          { name: "Austin Goosby", min: 22, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -2.8, zScores: { pts: -0.499, reb: 1.382, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.517, ftImpact: -1.912, to: -0.672 } },
          { name: "Marcus Spears Jr.", min: 17, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: -1.439 } },
          { name: "Joe Sterling", min: 10, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "Bo Ogden", min: 14, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Amari Evans", min: 13, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.67, zScores: { pts: -1.08, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: -0.672 } }
        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 73,
        players: [
          { name: "Vangelis Zougris", min: 29, pts: 19, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 9, ftm: 4, fta: 4, composite: 8.05, zScores: { pts: 1.679, reb: -0.025, ast: -0.295, stl: 1.291, blk: 0.719, tpm: 0.093, fgImpact: 2.37, ftImpact: 1.361, to: 0.863 } },
          { name: "Jazz Gardner", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: 1.923, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: 0.096 } },
          { name: "Mantas Juzenas", min: 33, pts: 8, reb: 1, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 10, ftm: 2, fta: 3, composite: -0.04, zScores: { pts: 0.082, reb: -0.728, ast: 0.221, stl: 0.308, blk: 0.719, tpm: 0.857, fgImpact: -2.089, ftImpact: -0.276, to: 0.863 } },
          { name: "Jeremy Dent-Smith", min: 36, pts: 15, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 17, ftm: 0, fta: 0, composite: 1.51, zScores: { pts: 1.098, reb: 0.327, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: -1.426, ftImpact: 0, to: -0.672 } },
          { name: "Joshua Dent", min: 37, pts: 9, reb: 5, ast: 5, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: 1.56, zScores: { pts: 0.227, reb: 0.679, ast: 1.771, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: -0.227, ftImpact: 0.745, to: -2.974 } },
          { name: "Thomas Ndong", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Kevin Gad", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Salih Altuntas", min: 11, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 2, composite: -5.96, zScores: { pts: -0.499, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.972, ftImpact: -1.912, to: 0.096 } },
          { name: "Darius Bivins", min: 35, pts: 12, reb: 5, ast: 5, stl: 5, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 6.99, zScores: { pts: 0.662, reb: 0.679, ast: 1.771, stl: 4.241, blk: -0.486, tpm: -0.671, fgImpact: -0.754, ftImpact: 0.681, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920534",
      line: "Tennessee Volunteers 64 @ Louisville Cardinals 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 64,
        players: [
          { name: "DeWayne Brown II", min: 31, pts: 8, reb: 13, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: 0.082, reb: 3.491, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.29, ftImpact: 0, to: -1.439 } },
          { name: "Miles Rubin", min: 24, pts: 6, reb: 3, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.53, zScores: { pts: -0.209, reb: -0.025, ast: -0.295, stl: 0.308, blk: 3.128, tpm: -0.671, fgImpact: 0.962, ftImpact: 0, to: -0.672 } },
          { name: "Juke Harris", min: 26, pts: 13, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 2.9, zScores: { pts: 0.808, reb: 0.679, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 1.107, ftImpact: 0.34, to: 0.096 } },
          { name: "Terrence Hill Jr.", min: 29, pts: 13, reb: 2, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: 0.11, zScores: { pts: 0.808, reb: -0.376, ast: 2.288, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.363, ftImpact: -1.232, to: -0.672 } },
          { name: "Dai Dai Ames", min: 28, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: 0.227, reb: -1.079, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.663, ftImpact: 0, to: -0.672 } },
          { name: "Braedan Lue", min: 14, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "Jalen Haralson", min: 22, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 7, ftm: 6, fta: 8, composite: -4.93, zScores: { pts: 0.372, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.972, ftImpact: 0.129, to: -1.439 } },
          { name: "Troy Henderson", min: 12, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -1.08, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } },
          { name: "Manny Green", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Tyler Lundblade", min: 13, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.48, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0.681, to: 0.096 } }
        ]
      },
      home: {
        abbr: "Lou", name: "Louisville Cardinals", score: 84,
        players: [
          { name: "Alvaro Folgueiras", min: 27, pts: 15, reb: 1, ast: 3, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 3.59, zScores: { pts: 1.098, reb: -0.728, ast: 0.738, stl: -0.675, blk: 0.719, tpm: 2.384, fgImpact: 0.663, ftImpact: 0.065, to: -0.672 } },
          { name: "Flory Bidunga", min: 29, pts: 13, reb: 7, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 4.97, zScores: { pts: 0.808, reb: 1.382, ast: -0.812, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: 1.107, ftImpact: 0.065, to: 0.096 } },
          { name: "Adrian Wooley", min: 31, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 2.71, zScores: { pts: 0.517, reb: 0.327, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: 1.021, to: 0.096 } },
          { name: "Karter Knox", min: 29, pts: 14, reb: 3, ast: 1, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 0.28, zScores: { pts: 0.953, reb: -0.025, ast: -0.295, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.363, ftImpact: 1.361, to: -2.207 } },
          { name: "Jackson Shelstad", min: 35, pts: 14, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 3.37, zScores: { pts: 0.953, reb: -0.025, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: -0.382, ftImpact: 0, to: 0.863 } },
          { name: "Boyuan Zhang", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "LJ Wells", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Obinna Ekezie Jr.", min: 15, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.08, reb: 0.327, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.096 } },
          { name: "Will Hanke", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Seth Trimble", min: 26, pts: 17, reb: 4, ast: 7, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 6, fta: 6, composite: 6.54, zScores: { pts: 1.388, reb: 0.327, ast: 2.805, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.735, ftImpact: 2.042, to: -0.672 } }
        ]
      }
    },
      {
      id: "401909789",
      line: "Villanova Wildcats 50 @ Kansas Jayhawks 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Vill", name: "Villanova Wildcats", score: 50,
        players: [
          { name: "Devin Royal", min: 25, pts: 5, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -1.57, zScores: { pts: -0.354, reb: 1.382, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: -0.956, to: 0.096 } },
          { name: "Luigi Suigo", min: 30, pts: 13, reb: 8, ast: 1, stl: 1, blk: 3, to: 5, tpm: 1, fgm: 5, fga: 13, ftm: 2, fta: 4, composite: 0.81, zScores: { pts: 0.808, reb: 1.733, ast: -0.295, stl: 0.308, blk: 3.128, tpm: 0.093, fgImpact: -0.754, ftImpact: -1.232, to: -2.974 } },
          { name: "Tyler Perkins", min: 38, pts: 15, reb: 12, ast: 3, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 16, ftm: 2, fta: 2, composite: 5.76, zScores: { pts: 1.098, reb: 3.14, ast: 0.738, stl: 0.308, blk: 0.719, tpm: 1.62, fgImpact: -1.871, ftImpact: 0.681, to: -0.672 } },
          { name: "Jake Fiegen", min: 30, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 10, ftm: 1, fta: 2, composite: -3.8, zScores: { pts: -0.499, reb: -0.728, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: -2.906, ftImpact: -0.616, to: 0.863 } },
          { name: "Elijah Crawford", min: 30, pts: 4, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.499, reb: -0.728, ast: 1.771, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.6, ftImpact: 0, to: 0.096 } },
          { name: "Kwame Evans Jr.", min: 24, pts: 6, reb: 7, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 1.11, zScores: { pts: -0.209, reb: 1.382, ast: -0.812, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: -0.6, ftImpact: 0.681, to: -0.672 } },
          { name: "Adam Oumiddoch", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } },
          { name: "Darryl Simmons II", min: 13, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.644, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 65,
        players: [
          { name: "Trey Kaufman-Renn", min: 30, pts: 11, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: -0.59, zScores: { pts: 0.517, reb: 0.327, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.735, ftImpact: -0.616, to: -1.439 } },
          { name: "Leroy Blyden Jr.", min: 27, pts: 2, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 2, composite: -3.32, zScores: { pts: -0.789, reb: 1.03, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -2.979, ftImpact: 0.681, to: 0.863 } },
          { name: "Taylen Kinney", min: 34, pts: 9, reb: 5, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: 0.227, reb: 0.679, ast: 2.288, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -1.272, ftImpact: 0.681, to: 0.096 } },
          { name: "Tyran Stokes", min: 29, pts: 14, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 5, fta: 8, composite: -2.12, zScores: { pts: 0.953, reb: 1.382, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: -1.944, ftImpact: -1.167, to: -0.672 } },
          { name: "Tre White", min: 36, pts: 17, reb: 6, ast: 0, stl: 1, blk: 2, to: 1, tpm: 4, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 6.37, zScores: { pts: 1.388, reb: 1.03, ast: -0.812, stl: 0.308, blk: 1.923, tpm: 2.384, fgImpact: -0.01, ftImpact: 0.065, to: 0.096 } },
          { name: "Keanu Dawes", min: 27, pts: 10, reb: 7, ast: 2, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 5, fta: 5, composite: 7.75, zScores: { pts: 0.372, reb: 1.382, ast: 0.221, stl: 2.274, blk: 0.719, tpm: 0.093, fgImpact: 0.89, ftImpact: 1.701, to: 0.096 } },
          { name: "Christian Reeves", min: 10, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Kohl Rosario", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Trent Perry", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Dennis Parker Jr.", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920533",
      line: "Iowa State Cyclones 75 @ St. John's Red Storm 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 75,
        players: [
          { name: "Dominykas Pleta", min: 29, pts: 15, reb: 6, ast: 3, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 5, fta: 8, composite: 4.83, zScores: { pts: 1.098, reb: 1.03, ast: 0.738, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: 1.48, ftImpact: -1.167, to: -0.672 } },
          { name: "Tre Singleton", min: 34, pts: 25, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 11, fga: 15, ftm: 3, fta: 3, composite: 7.52, zScores: { pts: 2.55, reb: -0.376, ast: -0.295, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 3.405, ftImpact: 1.021, to: 0.863 } },
          { name: "Jaquan Johnson", min: 20, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -0.354, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: 0, to: -2.207 } },
          { name: "Ryan Prather Jr.", min: 31, pts: 12, reb: 0, ast: 5, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 11, ftm: 3, fta: 3, composite: 0.73, zScores: { pts: 0.662, reb: -1.079, ast: 1.771, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: -1.644, ftImpact: 1.021, to: -1.439 } },
          { name: "Tamin Lipsey", min: 27, pts: 0, reb: 4, ast: 8, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -1.08, reb: 0.327, ast: 3.321, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: -2.207 } },
          { name: "Taj Manning", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Blake Buchanan", min: 12, pts: 2, reb: 2, ast: 1, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: -0.672 } },
          { name: "Jamarion Batemon", min: 16, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: 0.227, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.59, ftImpact: 0, to: -1.439 } },
          { name: "Leon Bond III", min: 24, pts: 7, reb: 1, ast: 1, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.064, reb: -0.728, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: 0.218, ftImpact: 0, to: -2.207 } }
        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: 80,
        players: [
          { name: "Ruben Prey", min: 19, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -7.21, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: -2.974 } },
          { name: "Keyshawn Hall", min: 36, pts: 16, reb: 5, ast: 2, stl: 1, blk: 1, to: 7, tpm: 1, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: -0.24, zScores: { pts: 1.243, reb: 0.679, ast: 0.221, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: 1.625, ftImpact: -0.616, to: -4.509 } },
          { name: "Quinn Ellis", min: 38, pts: 8, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.07, zScores: { pts: 0.082, reb: -0.025, ast: 1.255, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 0.681, to: 0.096 } },
          { name: "Tounde Yessoufou", min: 36, pts: 23, reb: 8, ast: 4, stl: 6, blk: 3, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 6, fta: 9, composite: 15.39, zScores: { pts: 2.259, reb: 1.733, ast: 1.255, stl: 5.224, blk: 3.128, tpm: 1.62, fgImpact: 0.136, ftImpact: -0.827, to: 0.863 } },
          { name: "Ian Jackson", min: 30, pts: 17, reb: 7, ast: 5, stl: 0, blk: 2, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 7.85, zScores: { pts: 1.388, reb: 1.382, ast: 1.771, stl: -0.675, blk: 1.923, tpm: 1.62, fgImpact: 0.435, ftImpact: 0.681, to: -0.672 } },
          { name: "Babacar Sane", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "Reed Bailey", min: 16, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.59, zScores: { pts: -0.499, reb: -0.025, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0.681, to: -0.672 } },
          { name: "Zsombor Maronka", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.863 } },
          { name: "Theo Edema", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Lefteris Liotopoulos", min: 13, pts: 10, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: 0.372, reb: -1.079, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.962, ftImpact: 0.681, to: 0.096 } }
        ]
      }
    },
      {
      id: "401921827",
      line: "Southern Jaguars 56 @ Vanderbilt Commodores 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SOU", name: "Southern Jaguars", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 111,
        players: [
          { name: "Chandler Bing", min: 23, pts: 10, reb: 3, ast: 6, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 4.05, zScores: { pts: 0.372, reb: -0.025, ast: 2.288, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: 1.035, ftImpact: -0.616, to: 0.863 } },
          { name: "Sebastian Williams-Adams", min: 23, pts: 7, reb: 5, ast: 3, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 2, fta: 5, composite: 2.26, zScores: { pts: -0.064, reb: 0.679, ast: 0.738, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: 0.89, ftImpact: -2.188, to: 0.863 } },
          { name: "Berke Buyuktuncel", min: 16, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 5, ftm: 5, fta: 5, composite: 1.23, zScores: { pts: 0.953, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 1.407, ftImpact: 1.701, to: -1.439 } },
          { name: "Ace Glass", min: 21, pts: 18, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 7.05, zScores: { pts: 1.533, reb: 1.03, ast: 0.738, stl: -0.675, blk: 0.719, tpm: 2.384, fgImpact: 1.997, ftImpact: 0, to: -0.672 } },
          { name: "Tyler Tanner", min: 24, pts: 14, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 5.23, zScores: { pts: 0.953, reb: -0.376, ast: 0.738, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 1.48, ftImpact: 0.681, to: 0.096 } },
          { name: "Jackson Sheffield", min: 14, pts: 2, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -0.85, zScores: { pts: -0.789, reb: 0.327, ast: -0.812, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: 0, ftImpact: -1.232, to: 0.096 } },
          { name: "Ethan Mgbako", min: 10, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.32, zScores: { pts: 0.227, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.59, ftImpact: -0.616, to: -0.672 } },
          { name: "Bangot Dak", min: 17, pts: 18, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 7, fga: 9, ftm: 2, fta: 3, composite: 5.34, zScores: { pts: 1.533, reb: 0.327, ast: -0.812, stl: -0.675, blk: 1.923, tpm: 0.857, fgImpact: 2.37, ftImpact: -0.276, to: 0.096 } },
          { name: "Jayden Leverett", min: 14, pts: 6, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -0.35, zScores: { pts: -0.209, reb: 1.382, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.962, ftImpact: -1.912, to: 0.863 } },
          { name: "Chase Byington", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Baylor Allen", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Mavrick Hawkins", min: 7, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: 0.096 } },
          { name: "Ant Brown Jr.", min: 24, pts: 11, reb: 5, ast: 10, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 5.18, zScores: { pts: 0.517, reb: 0.679, ast: 4.354, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.663, ftImpact: -0.276, to: -0.672 } }
        ]
      }
    },
      {
      id: "401920543",
      line: "Miami Hurricanes 87 @ Alabama Crimson Tide 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 87,
        players: [
          { name: "Malik Reneau", min: 24, pts: 14, reb: 6, ast: 2, stl: 4, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 6.38, zScores: { pts: 0.953, reb: 1.03, ast: 0.221, stl: 3.258, blk: 0.719, tpm: 0.093, fgImpact: 1.48, ftImpact: 0.065, to: -1.439 } },
          { name: "Shelton Henderson", min: 37, pts: 13, reb: 7, ast: 5, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 14, ftm: 3, fta: 6, composite: 1.44, zScores: { pts: 0.808, reb: 1.382, ast: 1.771, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -1.127, ftImpact: -1.848, to: 0.096 } },
          { name: "Somto Cyril", min: 17, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 5, composite: -2.9, zScores: { pts: -0.499, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0.405, to: 0.096 } },
          { name: "Acaden Lewis", min: 31, pts: 10, reb: 8, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: -1.25, zScores: { pts: 0.372, reb: 1.733, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.899, ftImpact: 1.361, to: -2.207 } },
          { name: "Dante Allen", min: 38, pts: 23, reb: 6, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 13, ftm: 4, fta: 5, composite: 8.46, zScores: { pts: 2.259, reb: 1.03, ast: 1.255, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 2.515, ftImpact: 0.405, to: 0.096 } },
          { name: "Robert Miller III", min: 19, pts: 6, reb: 10, ast: 2, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 6.87, zScores: { pts: -0.209, reb: 2.436, ast: 0.221, stl: -0.675, blk: 4.332, tpm: -0.671, fgImpact: 1.335, ftImpact: 0, to: 0.096 } },
          { name: "Nick Dorn", min: 15, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: 0.227, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -0.155, ftImpact: 0, to: 0.863 } },
          { name: "Brent Bland", min: 19, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: 0.082, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -1.272, ftImpact: 0, to: 0.096 } }
        ]
      },
      home: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 81,
        players: [
          { name: "Jaxon Richardson", min: 11, pts: 3, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Drew Fielder", min: 20, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.517, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.29, ftImpact: 0, to: -0.672 } },
          { name: "Brandon Garrison", min: 18, pts: 20, reb: 4, ast: 0, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 9, ftm: 1, fta: 1, composite: 6.07, zScores: { pts: 1.824, reb: 0.327, ast: -0.812, stl: 0.308, blk: 0.719, tpm: 1.62, fgImpact: 3.187, ftImpact: 0.34, to: -1.439 } },
          { name: "Amari Allen", min: 35, pts: 6, reb: 3, ast: 5, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 13, ftm: 2, fta: 2, composite: -1.52, zScores: { pts: -0.209, reb: -0.025, ast: 1.771, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -3.206, ftImpact: 0.681, to: 0.096 } },
          { name: "Aden Holloway", min: 31, pts: 18, reb: 3, ast: 6, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 5.06, zScores: { pts: 1.533, reb: -0.025, ast: 2.288, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: 1.18, ftImpact: -1.232, to: 0.096 } },
          { name: "Keitenn Bristow", min: 18, pts: 3, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -2.55, zScores: { pts: -0.644, reb: 0.327, ast: -0.812, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -0.3, ftImpact: -1.572, to: 0.096 } },
          { name: "Jamarion Davis-Fleming", min: 14, pts: 4, reb: 3, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: -0.499, reb: -0.025, ast: -0.295, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: -0.672, ftImpact: -0.616, to: 0.096 } },
          { name: "Anderson Diaz", min: 14, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -0.789, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: -0.672 } },
          { name: "Qayden Samuels", min: 22, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 6, fta: 6, composite: -1.3, zScores: { pts: 0.517, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -1.344, ftImpact: 2.042, to: 0.096 } },
          { name: "Cole Cloer", min: 17, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: -0.644, reb: -0.728, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920544",
      line: "Creighton Bluejays 97 @ Gonzaga Bulldogs 89 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Crei", name: "Creighton Bluejays", score: 97,
        players: [
          { name: "Oswin Erhunmwunse", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.06, zScores: { pts: 0.082, reb: 0.327, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 1.407, ftImpact: 0, to: -1.439 } },
          { name: "Jackson McAndrew", min: 17, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.97, zScores: { pts: -0.354, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.445, ftImpact: 0.681, to: 0.863 } },
          { name: "Wes Enis", min: 40, pts: 28, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 10, fga: 24, ftm: 3, fta: 4, composite: 4.33, zScores: { pts: 2.985, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 3.148, fgImpact: -0.764, ftImpact: 0.065, to: 0.096 } },
          { name: "BJ Davis", min: 39, pts: 27, reb: 11, ast: 11, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 17, ftm: 12, fta: 14, composite: 14.75, zScores: { pts: 2.84, reb: 2.788, ast: 4.871, stl: 2.274, blk: -0.486, tpm: 1.62, fgImpact: -1.426, ftImpact: 2.171, to: 0.096 } },
          { name: "Austin Swartz", min: 37, pts: 10, reb: 5, ast: 5, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 2, fta: 5, composite: 2.01, zScores: { pts: 0.372, reb: 0.679, ast: 1.771, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: -0.827, ftImpact: -2.188, to: 0.863 } },
          { name: "Trevon Carter-Givens", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Jasen Green", min: 14, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -0.789, reb: 0.679, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Fredrick King", min: 24, pts: 9, reb: 9, ast: 1, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 6.5, zScores: { pts: 0.227, reb: 2.085, ast: -0.295, stl: -0.675, blk: 4.332, tpm: -0.671, fgImpact: 0.29, ftImpact: 0.34, to: 0.863 } },
          { name: "Katrelle Harmon", min: 17, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -3.56, zScores: { pts: -0.499, reb: -0.376, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: -1.232, to: -0.672 } },
          { name: "Hudson Greer", min: 17, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.672, ftImpact: 0, to: -0.672 } }
        ]
      },
      home: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 89,
        players: [
          { name: "Braden Huff", min: 39, pts: 13, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 18, ftm: 1, fta: 5, composite: -5.85, zScores: { pts: 0.808, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.799, ftImpact: -3.485, to: 0.096 } },
          { name: "Massamba Diop", min: 15, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.94, zScores: { pts: -0.499, reb: 1.03, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: -0.616, to: -0.672 } },
          { name: "Davis Fogle", min: 42, pts: 21, reb: 9, ast: 5, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 8, fga: 19, ftm: 2, fta: 4, composite: 7.02, zScores: { pts: 1.969, reb: 2.085, ast: 1.771, stl: -0.675, blk: 1.923, tpm: 1.62, fgImpact: -0.537, ftImpact: -1.232, to: 0.096 } },
          { name: "Xaivian Lee", min: 23, pts: 4, reb: 2, ast: 4, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -0.3, zScores: { pts: -0.499, reb: -0.376, ast: 1.255, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.745, ftImpact: 1.361, to: -0.672 } },
          { name: "Isiah Harwell", min: 23, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -2.22, zScores: { pts: -0.499, reb: 1.382, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.045, ftImpact: -0.276, to: 0.863 } },
          { name: "Izan Almansa", min: 28, pts: 10, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 5, composite: -0.43, zScores: { pts: 0.372, reb: 1.03, ast: 0.221, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.663, ftImpact: -2.188, to: 0.096 } },
          { name: "Chauncey Wiggins", min: 34, pts: 22, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 15, ftm: 4, fta: 4, composite: 4.96, zScores: { pts: 2.114, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: 0.136, ftImpact: 1.361, to: 0.096 } },
          { name: "Nathan De Sousa", min: 21, pts: 11, reb: 3, ast: 7, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 5.68, zScores: { pts: 0.517, reb: -0.025, ast: 2.805, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.59, ftImpact: 1.021, to: 0.096 } }
        ]
      }
    },
      {
      id: "401911030",
      line: "Bowling Green Falcons 57 @ Indiana Hoosiers 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BGSU", name: "Bowling Green Falcons", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 93,
        players: [
          { name: "Aiden Sherrell", min: 25, pts: 16, reb: 9, ast: 1, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 4, fta: 7, composite: 4.48, zScores: { pts: 1.243, reb: 2.085, ast: -0.295, stl: -0.675, blk: 1.923, tpm: 0.857, fgImpact: -0.01, ftImpact: -1.508, to: 0.863 } },
          { name: "Samet Yigitoglu", min: 17, pts: 9, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 0.58, zScores: { pts: 0.227, reb: 0.327, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.962, ftImpact: 0.065, to: 0.096 } },
          { name: "Markus Burton", min: 23, pts: 12, reb: 2, ast: 4, stl: 3, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 0.96, zScores: { pts: 0.662, reb: -0.376, ast: 1.255, stl: 2.274, blk: -0.486, tpm: 0.093, fgImpact: 0.363, ftImpact: -0.616, to: -2.207 } },
          { name: "Jaeden Mustaf", min: 19, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 2, composite: -3.34, zScores: { pts: -0.209, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.59, ftImpact: -1.912, to: 0.863 } },
          { name: "Darren Harris", min: 18, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.12, zScores: { pts: 0.227, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.59, ftImpact: 0, to: 0.863 } },
          { name: "Trevor Manhertz", min: 20, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 1, fta: 3, composite: -0.93, zScores: { pts: 0.227, reb: -0.728, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 0.857, fgImpact: 0.962, ftImpact: -1.572, to: 0.096 } },
          { name: "Ben Winker", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Vaughn Karvala", min: 8, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 6, composite: -0.2, zScores: { pts: -0.064, reb: -0.376, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: 0.745, to: 0.863 } },
          { name: "Sam Alexis", min: 18, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: -0.499, reb: -0.025, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.89, ftImpact: 0, to: 0.863 } },
          { name: "Trent Sisley", min: 13, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Clemens Sokolov", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Justin Monden", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Drew Snively", min: 4, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.2, zScores: { pts: -0.644, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0.34, to: 0.863 } },
          { name: "Ian Stephens", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Bryce Lindsay", min: 24, pts: 18, reb: 5, ast: 3, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 5.55, zScores: { pts: 1.533, reb: 0.679, ast: 0.738, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 1.107, ftImpact: 2.042, to: -2.207 } },
          { name: "Jordan Rayford", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401929288",
      line: "Memphis Tigers 88 @ Wake Forest Demon Deacons 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mem", name: "Memphis Tigers", score: 88,
        players: [
          { name: "Nemanja Popovic", min: 17, pts: 9, reb: 3, ast: 2, stl: 1, blk: 2, to: 4, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 1.15, zScores: { pts: 0.227, reb: -0.025, ast: 0.221, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: 1.035, ftImpact: 0.34, to: -2.207 } },
          { name: "Tylik Weeks", min: 32, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 3, composite: -3.99, zScores: { pts: 0.517, reb: 1.03, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.382, ftImpact: -2.869, to: -1.439 } },
          { name: "Rihards Vavers", min: 24, pts: 5, reb: 3, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.56, zScores: { pts: -0.354, reb: -0.025, ast: 0.738, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: 0.073, ftImpact: 0.681, to: -0.672 } },
          { name: "Luke Almodovar", min: 32, pts: 20, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 5, fta: 5, composite: 4.75, zScores: { pts: 1.824, reb: -0.728, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 1.253, ftImpact: 1.701, to: 0.096 } },
          { name: "Jayden Reid", min: 37, pts: 24, reb: 2, ast: 6, stl: 2, blk: 0, to: 6, tpm: 1, fgm: 6, fga: 11, ftm: 11, fta: 12, composite: 5.07, zScores: { pts: 2.404, reb: -0.376, ast: 2.288, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 0.808, ftImpact: 2.787, to: -3.742 } },
          { name: "Maxim Logue", min: 10, pts: 2, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.789, reb: 1.03, ast: 0.221, stl: -0.675, blk: 1.923, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "William Whorton", min: 6, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.58, zScores: { pts: -0.644, reb: -0.376, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: 0.34, to: 0.096 } },
          { name: "Jerry Deng", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.789, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.863 } },
          { name: "Corneilous Williams", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.499, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.517, ftImpact: 0, to: 0.863 } },
          { name: "Cello Jackson Jr.", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.863 } },
          { name: "Julius Thedford", min: 19, pts: 6, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.54, zScores: { pts: -0.209, reb: 0.327, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.517, ftImpact: -0.616, to: 0.863 } },
          { name: "Brandin Cummings", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 85,
        players: [
          { name: "Gavin Placide", min: 36, pts: 11, reb: 7, ast: 2, stl: 3, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 3, composite: 3, zScores: { pts: 0.517, reb: 1.382, ast: 0.221, stl: 2.274, blk: 1.923, tpm: -0.671, fgImpact: 0.363, ftImpact: -1.572, to: -1.439 } },
          { name: "Antonio Dorn", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Kevair Kennedy", min: 30, pts: 29, reb: 2, ast: 6, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 8, fga: 15, ftm: 13, fta: 13, composite: 8.13, zScores: { pts: 3.13, reb: -0.376, ast: 2.288, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.953, ftImpact: 4.424, to: -1.439 } },
          { name: "Justin Ray", min: 26, pts: 13, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 5, fta: 7, composite: -0.32, zScores: { pts: 0.808, reb: -1.079, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: -0.527, ftImpact: -0.211, to: -0.672 } },
          { name: "Jamari McDowell", min: 21, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.96, zScores: { pts: 0.517, reb: -0.376, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: 0.29, ftImpact: 0, to: 0.863 } },
          { name: "Xander Pintelon", min: 17, pts: 0, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: -1.08, reb: 0.327, ast: 0.738, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } },
          { name: "Vincent Ricchiuti", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Gallagher Placide", min: 24, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.54, zScores: { pts: 0.227, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: -0.616, to: -0.672 } },
          { name: "Lukas Bojovic", min: 9, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.18, zScores: { pts: -0.935, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: -0.616, to: 0.096 } },
          { name: "Isaac Carr", min: 27, pts: 11, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 3.3, zScores: { pts: 0.517, reb: -0.025, ast: 0.221, stl: 0.308, blk: 0.719, tpm: 0.857, fgImpact: 1.035, ftImpact: 0.34, to: -0.672 } }
        ]
      }
    },
      {
      id: "401929181",
      line: "Fresno State Bulldogs 81 @ South Alabama Jaguars 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 81,
        players: [
          { name: "Baye Fall", min: 29, pts: 3, reb: 6, ast: 0, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: 4.08, zScores: { pts: -0.644, reb: 1.03, ast: -0.812, stl: -0.675, blk: 5.537, tpm: -0.671, fgImpact: 0.073, ftImpact: -0.616, to: 0.863 } },
          { name: "Roger Fabrega Urpina", min: 36, pts: 9, reb: 3, ast: 10, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 9.4, zScores: { pts: 0.227, reb: -0.025, ast: 4.354, stl: 2.274, blk: -0.486, tpm: 1.62, fgImpact: 1.335, ftImpact: 0, to: 0.096 } },
          { name: "Brian Amuneke", min: 33, pts: 15, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 3.39, zScores: { pts: 1.098, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 3.148, fgImpact: -0.754, ftImpact: 0, to: 0.863 } },
          { name: "Dragos Lungu", min: 29, pts: 11, reb: 6, ast: 8, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 4, composite: 0.41, zScores: { pts: 0.517, reb: 1.03, ast: 3.321, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.363, ftImpact: -2.528, to: -1.439 } },
          { name: "Ross Candelino", min: 40, pts: 30, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 8, fgm: 9, fga: 16, ftm: 4, fta: 4, composite: 11.93, zScores: { pts: 3.275, reb: 1.03, ast: 1.255, stl: -0.675, blk: -0.486, tpm: 5.439, fgImpact: 1.398, ftImpact: 1.361, to: -0.672 } },
          { name: "Marko Vuckovic", min: 11, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Rylan Parsley", min: 17, pts: 9, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: -0.47, zScores: { pts: 0.227, reb: -1.079, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: -0.155, ftImpact: -0.956, to: 0.863 } },
          { name: "KJ Perry", min: 5, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "USA", name: "South Alabama Jaguars", score: 61,
        players: [

        ]
      }
    },
      {
      id: "401928468",
      line: "Texas State Bobcats 78 @ Louisiana Tech Bulldogs 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 78,
        players: [
          { name: "DJ Hall", min: 28, pts: 8, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 6, fta: 6, composite: -0.92, zScores: { pts: 0.082, reb: 1.03, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.789, ftImpact: 2.042, to: -0.672 } },
          { name: "Paul Djobet", min: 31, pts: 10, reb: 10, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 5.42, zScores: { pts: 0.372, reb: 2.436, ast: 0.221, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 0.29, ftImpact: 0.34, to: 0.863 } },
          { name: "Robert Fields", min: 25, pts: 11, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: 3.24, zScores: { pts: 0.517, reb: -0.025, ast: -0.295, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: 2.225, ftImpact: -0.616, to: 0.096 } },
          { name: "Dimp Pernell", min: 23, pts: 25, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 8, fga: 12, ftm: 5, fta: 6, composite: 8.11, zScores: { pts: 2.55, reb: -0.025, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 2.07, ftImpact: 0.745, to: 0.863 } },
          { name: "Kaden Gumbs", min: 22, pts: 7, reb: 2, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.36, zScores: { pts: -0.064, reb: -0.376, ast: 0.738, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: -0.155, ftImpact: 0, to: 0.096 } },
          { name: "David Abisogun", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Kole Grandison", min: 6, pts: 3, reb: 0, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: 0.445, ftImpact: 0, to: -0.672 } },
          { name: "Ronald Jessamy", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "KJ Younger", min: 15, pts: 5, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 6, composite: -4.45, zScores: { pts: -0.354, reb: -0.376, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -1.045, ftImpact: -1.848, to: 0.096 } },
          { name: "Ky Pernell", min: 14, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: -0.354, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: 0, to: 0.863 } },
          { name: "Quel'Ron House", min: 18, pts: 4, reb: 0, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.13, zScores: { pts: -0.499, reb: -1.079, ast: 0.738, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.672, ftImpact: 0.681, to: -0.672 } },
          { name: "Caleb Steger", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "LT", name: "Louisiana Tech Bulldogs", score: 70,
        players: [

        ]
      }
    },
      {
      id: "401924738",
      line: "Princeton Tigers 66 @ UNC Wilmington Seahawks 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: 66,
        players: [
          { name: "Jacob Huggins", min: 12, pts: 0, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.08, reb: -0.025, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: -0.672 } },
          { name: "Malik Abdullahi", min: 24, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -3.95, zScores: { pts: -1.08, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.956, to: 0.096 } },
          { name: "Christopher Kirkpatrick", min: 30, pts: 17, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 6.84, zScores: { pts: 1.388, reb: 0.679, ast: 1.255, stl: 0.308, blk: -0.486, tpm: 3.148, fgImpact: -0.309, ftImpact: 0, to: 0.863 } },
          { name: "Jack Stanton", min: 35, pts: 24, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 8, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 7.2, zScores: { pts: 2.404, reb: -0.376, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 5.439, fgImpact: 0.58, ftImpact: 0, to: 0.096 } },
          { name: "Jackson Hicke", min: 32, pts: 12, reb: 6, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: 3.55, zScores: { pts: 0.662, reb: 1.03, ast: 2.288, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.01, ftImpact: 0.34, to: -0.672 } },
          { name: "CJ Happy", min: 16, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.209, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.89, ftImpact: 0, to: -0.672 } },
          { name: "Ethan Sabec", min: 13, pts: 3, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: 0.863 } },
          { name: "Louis O'Keefe", min: 10, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.08, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "Peyton Seals", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Landon Clark", min: 26, pts: 4, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -1.54, zScores: { pts: -0.499, reb: -0.376, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -1.045, ftImpact: -0.616, to: 0.863 } }
        ]
      },
      home: {
        abbr: "UNCW", name: "UNC Wilmington Seahawks", score: 68,
        players: [

        ]
      }
    },
      {
      id: "401920542",
      line: "TCU Horned Frogs 88 @ Baylor Bears 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 88,
        players: [
          { name: "Ryan Hunt", min: 14, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: -0.672 } },
          { name: "Xavier Edmonds", min: 23, pts: 10, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 6, composite: -0.57, zScores: { pts: 0.372, reb: 1.382, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.59, ftImpact: -0.551, to: -1.439 } },
          { name: "Tanner Toolson", min: 31, pts: 11, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 1.92, zScores: { pts: 0.517, reb: 0.327, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.082, ftImpact: 0.681, to: 0.863 } },
          { name: "Brock Harding", min: 31, pts: 8, reb: 1, ast: 9, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: 4.72, zScores: { pts: 0.082, reb: -0.728, ast: 3.838, stl: 2.274, blk: 0.719, tpm: 0.093, fgImpact: -1.717, ftImpact: 0.065, to: 0.096 } },
          { name: "Micah Robinson", min: 33, pts: 11, reb: 3, ast: 4, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 4, fga: 5, ftm: 2, fta: 4, composite: 3.57, zScores: { pts: 0.517, reb: -0.025, ast: 1.255, stl: 0.308, blk: 1.923, tpm: 0.093, fgImpact: 1.407, ftImpact: -1.232, to: -0.672 } },
          { name: "Milos Sojic", min: 3, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } },
          { name: "DJ Thomas", min: 26, pts: 23, reb: 4, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 8, ftm: 8, fta: 8, composite: 7.22, zScores: { pts: 2.259, reb: 0.327, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: 2.742, ftImpact: 2.722, to: -0.672 } },
          { name: "Trent Lincoln", min: 14, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.18, zScores: { pts: -0.354, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.89, ftImpact: 0, to: 0.863 } },
          { name: "Gavin Sykes", min: 25, pts: 18, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 3.33, zScores: { pts: 1.533, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.435, ftImpact: 1.361, to: 0.863 } }
        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: 69,
        players: [
          { name: "Elijah Williams", min: 22, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -1.7, zScores: { pts: 0.082, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: 0.065, to: 0.096 } },
          { name: "Juslin Bodo Bodo", min: 14, pts: 0, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -3.84, zScores: { pts: -1.08, reb: 0.327, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -1.912, to: 0.863 } },
          { name: "Brett Decker Jr.", min: 22, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -0.209, reb: -0.376, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -1.344, ftImpact: 0, to: 0.096 } },
          { name: "Dylan Mingo", min: 26, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -4.89, zScores: { pts: -0.209, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: -1.232, to: -1.439 } },
          { name: "Kayden Mingo", min: 35, pts: 26, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 9, fga: 17, ftm: 6, fta: 7, composite: 3.42, zScores: { pts: 2.695, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 1.025, ftImpact: 1.085, to: -1.439 } },
          { name: "Evan Chatman", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -0.644, reb: -0.728, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: -1.439 } },
          { name: "Isaac Celiscar", min: 22, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.2, zScores: { pts: -0.064, reb: -0.025, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.672, ftImpact: 1.361, to: 0.096 } },
          { name: "Mayo Soyoye", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Caden Powell", min: 20, pts: 8, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.14, zScores: { pts: 0.082, reb: 1.733, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.962, ftImpact: 0.681, to: -0.672 } },
          { name: "Isaac Williams IV", min: 28, pts: 5, reb: 1, ast: 4, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.354, reb: -0.728, ast: 1.255, stl: 2.274, blk: 0.719, tpm: 0.093, fgImpact: -2.089, ftImpact: 0, to: -0.672 } }
        ]
      }
    },
      {
      id: "401919021",
      line: "Auburn Montgomery Senators 62 @ UAB Blazers 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AUM", name: "Auburn Montgomery Senators", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 102,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 20, pts: 10, reb: 10, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: 0.372, reb: 2.436, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.01, ftImpact: 0, to: -0.672 } },
          { name: "Elijah Duval", min: 14, pts: 16, reb: 5, ast: 0, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 3.43, zScores: { pts: 1.243, reb: 0.679, ast: -0.812, stl: 2.274, blk: -0.486, tpm: 0.093, fgImpact: 0.363, ftImpact: 0.745, to: -0.672 } },
          { name: "Jeremy Elyzee", min: 24, pts: 16, reb: 13, ast: 5, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 6, fta: 7, composite: 12.63, zScores: { pts: 1.243, reb: 3.491, ast: 1.771, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: 1.852, ftImpact: 1.085, to: 0.863 } },
          { name: "Salim London", min: 27, pts: 5, reb: 1, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: -0.354, reb: -0.728, ast: 0.738, stl: 2.274, blk: -0.486, tpm: 0.093, fgImpact: -0.972, ftImpact: 0, to: 0.096 } },
          { name: "Deuce Jones", min: 24, pts: 13, reb: 4, ast: 7, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 4, ftm: 9, fta: 11, composite: 2.39, zScores: { pts: 0.808, reb: 0.327, ast: 2.805, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 1.15, to: -2.974 } },
          { name: "Aleks Alston", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.79, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: 0.863 } },
          { name: "Antallah Sandlin-El", min: 5, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.354, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.517, ftImpact: 0, to: 0.096 } },
          { name: "Kaleb Davis", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Matt Mbole", min: 13, pts: 5, reb: 11, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: 4.18, zScores: { pts: -0.354, reb: 2.788, ast: -0.295, stl: -0.675, blk: 3.128, tpm: -0.671, fgImpact: -0.672, ftImpact: 0.065, to: 0.863 } },
          { name: "Tim Holliday", min: 14, pts: 6, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: -0.209, reb: -0.376, ast: -0.295, stl: 0.308, blk: 0.719, tpm: 0.857, fgImpact: -0.972, ftImpact: 0, to: 0.096 } },
          { name: "Korie Corbett", min: 17, pts: 7, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.53, zScores: { pts: -0.064, reb: 1.03, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.227, ftImpact: -1.232, to: -0.672 } },
          { name: "T.J. Caldwell", min: 6, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.46, zScores: { pts: -1.08, reb: -1.079, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: -0.672 } },
          { name: "Justyn Fernandez", min: 18, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: 1.098, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 1.997, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401902282",
      line: "Bellarmine Knights 56 @ Butler Bulldogs 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BELL", name: "Bellarmine Knights", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 92,
        players: [
          { name: "Asim Djulovic", min: 26, pts: 20, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 5.24, zScores: { pts: 1.824, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: 2.07, ftImpact: 0, to: 0.096 } },
          { name: "Samis Calderon", min: 23, pts: 8, reb: 4, ast: 2, stl: 0, blk: 5, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 6.64, zScores: { pts: 0.082, reb: 0.327, ast: 0.221, stl: -0.675, blk: 5.537, tpm: 0.857, fgImpact: 0.962, ftImpact: 0, to: -0.672 } },
          { name: "Drayton Jones", min: 22, pts: 4, reb: 7, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: -0.499, reb: 1.382, ast: 0.738, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: 0.681, to: 0.863 } },
          { name: "Eduardo Klafke", min: 29, pts: 16, reb: 4, ast: 5, stl: 1, blk: 2, to: 2, tpm: 4, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 8.84, zScores: { pts: 1.243, reb: 0.327, ast: 1.771, stl: 0.308, blk: 1.923, tpm: 2.384, fgImpact: 1.552, ftImpact: 0, to: -0.672 } },
          { name: "Jalen Jackson", min: 25, pts: 13, reb: 3, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 3.61, zScores: { pts: 0.808, reb: -0.025, ast: 1.771, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 1.48, ftImpact: 0.34, to: -1.439 } },
          { name: "Marko Maric", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Bryson Cardinal", min: 3, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.72, zScores: { pts: -0.499, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.89, ftImpact: -0.956, to: 0.863 } },
          { name: "Christian Moore", min: 13, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -0.354, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.6, ftImpact: 0, to: 0.096 } },
          { name: "Herly Brutus", min: 4, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.9, zScores: { pts: -0.499, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.445, ftImpact: -0.616, to: 0.863 } },
          { name: "Kevin Ndzie", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Samu Adler", min: 15, pts: 9, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 0.56, zScores: { pts: 0.227, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: 0.34, to: 0.096 } },
          { name: "Baron Walker", min: 10, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.644, reb: -0.025, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: 0.863 } },
          { name: "Jordan Ellerbee", min: 20, pts: 6, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.209, reb: -0.376, ast: 1.255, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 0, to: 0.096 } },
          { name: "Ethan McComb", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401921417",
      line: "La Salle Explorers 89 @ Bucknell Bison 86 (Final/2OT)",
      completed: true,
      statusText: "Final/2OT",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 89,
        players: [
          { name: "Anthony Finkley", min: 19, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -2.82, zScores: { pts: -0.499, reb: 0.327, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: -1.232, to: 0.863 } },
          { name: "Noah Collier", min: 36, pts: 15, reb: 8, ast: 0, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 3, ftm: 9, fta: 10, composite: 1.64, zScores: { pts: 1.098, reb: 1.733, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 1.335, ftImpact: 2.106, to: -2.974 } },
          { name: "RJ Smith", min: 17, pts: 2, reb: 0, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.14, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: 0, to: 0.096 } },
          { name: "Kam Burton", min: 38, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 14, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: 0.227, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -2.761, ftImpact: 0, to: 0.096 } },
          { name: "Trey Moss", min: 24, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.97, zScores: { pts: -0.499, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: 0.681, to: 0.863 } },
          { name: "Bowyn Beatty", min: 14, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -3.9, zScores: { pts: -0.644, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0.065, to: 0.096 } },
          { name: "Vice Zanki", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Jamison Lynam", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "Devin Booker", min: 29, pts: 14, reb: 2, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 4.08, zScores: { pts: 0.953, reb: -0.376, ast: -0.295, stl: 0.308, blk: 1.923, tpm: 0.093, fgImpact: 0.363, ftImpact: 1.021, to: 0.096 } },
          { name: "Jaden Johnson", min: 25, pts: 4, reb: 1, ast: 7, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 1.6, zScores: { pts: -0.499, reb: -0.728, ast: 2.805, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: 0.681, to: 0.863 } },
          { name: "Rob Dockery", min: 34, pts: 34, reb: 9, ast: 1, stl: 4, blk: 0, to: 3, tpm: 1, fgm: 12, fga: 17, ftm: 9, fta: 11, composite: 11.7, zScores: { pts: 3.856, reb: 2.085, ast: -0.295, stl: 3.258, blk: -0.486, tpm: 0.093, fgImpact: 3.477, ftImpact: 1.15, to: -1.439 } }
        ]
      },
      home: {
        abbr: "BUCK", name: "Bucknell Bison", score: 86,
        players: [

        ]
      }
    },
      {
      id: "401920532",
      line: "Maryland Terrapins 73 @ Oregon Ducks 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MD", name: "Maryland Terrapins", score: 73,
        players: [
          { name: "Tomislav Buljan", min: 19, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 5, composite: -5.94, zScores: { pts: -0.789, reb: 0.679, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: -4.781, to: 0.863 } },
          { name: "Robert Jennings II", min: 21, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -3.53, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.517, ftImpact: -1.912, to: 0.863 } },
          { name: "Mike McNair Jr.", min: 26, pts: 15, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: 1.098, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 3.148, fgImpact: 0.363, ftImpact: 0, to: -1.439 } },
          { name: "Kaden House", min: 24, pts: 11, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 0.41, zScores: { pts: 0.517, reb: 0.327, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.218, ftImpact: 0.405, to: -0.672 } },
          { name: "DJ Wagner", min: 30, pts: 8, reb: 2, ast: 7, stl: 4, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 4.17, zScores: { pts: 0.082, reb: -0.376, ast: 2.805, stl: 3.258, blk: -0.486, tpm: 0.857, fgImpact: -0.527, ftImpact: 0, to: -1.439 } },
          { name: "Adama Tambedou", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Baba Oladotun", min: 18, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 5, composite: -0.41, zScores: { pts: 0.662, reb: -0.025, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.663, ftImpact: 0.405, to: -0.672 } },
          { name: "Austin Brown", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.36, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "Pharrel Payne", min: 24, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 11, fta: 11, composite: 4.92, zScores: { pts: 1.098, reb: 2.085, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: 3.743, to: 0.863 } },
          { name: "Guillermo Del Pino", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Andre Mills", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.1, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.096 } },
          { name: "Bishop Boswell", min: 22, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.499, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: 0, to: 0.096 } },
          { name: "George Turkson Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } }
        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 88,
        players: [
          { name: "Andrew Meadow", min: 33, pts: 28, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 12, fga: 17, ftm: 1, fta: 2, composite: 7.37, zScores: { pts: 2.985, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 3.477, ftImpact: -0.616, to: 0.863 } },
          { name: "Taylor Bol Bowen", min: 19, pts: 9, reb: 2, ast: 0, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 3.29, zScores: { pts: 0.227, reb: -0.376, ast: -0.812, stl: 1.291, blk: 1.923, tpm: -0.671, fgImpact: 0.59, ftImpact: 1.021, to: 0.096 } },
          { name: "Malique Ewin", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Jasper Johnson", min: 31, pts: 10, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.39, zScores: { pts: 0.372, reb: -0.376, ast: 0.738, stl: 2.274, blk: -0.486, tpm: 0.857, fgImpact: -0.082, ftImpact: 0, to: 0.096 } },
          { name: "Fred Payne", min: 29, pts: 23, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 10, fga: 13, ftm: 1, fta: 3, composite: 6.96, zScores: { pts: 2.259, reb: -0.376, ast: 1.771, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 3.332, ftImpact: -1.572, to: 0.863 } },
          { name: "Luke Johnson", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Seven Spurlock", min: 24, pts: 6, reb: 2, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.2, zScores: { pts: -0.209, reb: -0.376, ast: 0.738, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 0.145, ftImpact: 0.681, to: 0.863 } },
          { name: "Tajh Ariza", min: 16, pts: 7, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.45, zScores: { pts: -0.064, reb: -0.025, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: 0.681, to: 0.096 } },
          { name: "Pharaoh Compton", min: 25, pts: 4, reb: 7, ast: 2, stl: 2, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 3.82, zScores: { pts: -0.499, reb: 1.382, ast: 0.221, stl: 1.291, blk: 3.128, tpm: -0.671, fgImpact: -1.045, ftImpact: 0.681, to: -0.672 } },
          { name: "Jerry Easter II", min: 13, pts: 1, reb: 1, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: 0.33, zScores: { pts: -0.935, reb: -0.728, ast: 1.771, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.616, to: 0.096 } }
        ]
      }
    },
      {
      id: "401921818",
      line: "Arkansas-Pine Bluff Golden Lions 61 @ Missouri Tigers 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAPB", name: "Arkansas-Pine Bluff Golden Lions", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 97,
        players: [
          { name: "Toni Bryant", min: 33, pts: 14, reb: 8, ast: 4, stl: 0, blk: 7, to: 2, tpm: 0, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 9.82, zScores: { pts: 0.953, reb: 1.733, ast: 1.255, stl: -0.675, blk: 7.946, tpm: -0.671, fgImpact: 1.18, ftImpact: -1.232, to: -0.672 } },
          { name: "Bryson Tiller", min: 30, pts: 21, reb: 6, ast: 2, stl: 0, blk: 4, to: 4, tpm: 1, fgm: 6, fga: 10, ftm: 8, fta: 9, composite: 7.71, zScores: { pts: 1.969, reb: 1.03, ast: 0.221, stl: -0.675, blk: 4.332, tpm: 0.093, fgImpact: 1.18, ftImpact: 1.766, to: -2.207 } },
          { name: "Jason Crowe Jr.", min: 32, pts: 21, reb: 4, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 15, ftm: 6, fta: 6, composite: 7.14, zScores: { pts: 1.969, reb: 0.327, ast: -0.295, stl: 1.291, blk: 0.719, tpm: 0.093, fgImpact: 0.136, ftImpact: 2.042, to: 0.863 } },
          { name: "Trent Pierce", min: 23, pts: 2, reb: 5, ast: 0, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 2.18, zScores: { pts: -0.789, reb: 0.679, ast: -0.812, stl: 3.258, blk: 0.719, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: 0.096 } },
          { name: "Mark Mitchell Jr.", min: 25, pts: 14, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 3.52, zScores: { pts: 0.953, reb: -0.025, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 1.925, ftImpact: 0.681, to: 0.096 } },
          { name: "Nicholas Randall", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.99, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0.681, to: 0.863 } },
          { name: "Trent Burns", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jordan Crawford", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Cord Stansberry", min: 8, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 3, fta: 3, composite: 0.88, zScores: { pts: -0.209, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 1.021, to: 0.863 } },
          { name: "Aaron Rowe", min: 8, pts: 0, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.8, zScores: { pts: -1.08, reb: -0.376, ast: 1.255, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jamier Jones", min: 12, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.209, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 1.335, ftImpact: 0, to: 0.096 } },
          { name: "Kennard Davis Jr.", min: 22, pts: 8, reb: 4, ast: 6, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 4.25, zScores: { pts: 0.082, reb: 0.327, ast: 2.288, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 0.218, ftImpact: 0.34, to: 0.096 } }
        ]
      }
    },
      {
      id: "401911212",
      line: "UMBC Retrievers 51 @ George Washington Revolutionaries 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UMBC", name: "UMBC Retrievers", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 91,
        players: [
          { name: "Lovro Urbiha", min: 21, pts: 11, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 0.41, zScores: { pts: 0.517, reb: 0.679, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.735, ftImpact: 0, to: -0.672 } },
          { name: "Dylan James", min: 22, pts: 13, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 1, fta: 2, composite: 3.26, zScores: { pts: 0.808, reb: 0.679, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 2.669, ftImpact: -0.616, to: 0.863 } },
          { name: "Omari Witherspoon", min: 21, pts: 20, reb: 9, ast: 5, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 8, ftm: 4, fta: 6, composite: 9.57, zScores: { pts: 1.824, reb: 2.085, ast: 1.771, stl: 1.291, blk: -0.486, tpm: 2.384, fgImpact: 1.925, ftImpact: -0.551, to: -0.672 } },
          { name: "Felix Kossaras", min: 22, pts: 15, reb: 4, ast: 4, stl: 3, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 9.59, zScores: { pts: 1.098, reb: 0.327, ast: 1.255, stl: 2.274, blk: -0.486, tpm: 3.148, fgImpact: 1.107, ftImpact: 0, to: 0.863 } },
          { name: "Jean Aranguren", min: 20, pts: 0, reb: 2, ast: 3, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: -1.08, reb: -0.376, ast: 0.738, stl: 3.258, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: -1.439 } },
          { name: "Deng Manyang", min: 6, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.672, ftImpact: 0, to: 0.096 } },
          { name: "Jayvon Rampersant", min: 4, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.96, zScores: { pts: -1.08, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: -1.912, to: 0.096 } },
          { name: "Ryder Frost", min: 16, pts: 14, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 2.48, zScores: { pts: 0.953, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: -0.754, ftImpact: 0, to: 0.863 } },
          { name: "Malachi Arrington", min: 6, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.789, reb: 0.327, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: -0.672 } },
          { name: "Promis N'Landu", min: 21, pts: 5, reb: 5, ast: 2, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.14, zScores: { pts: -0.354, reb: 0.679, ast: 0.221, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: -0.6, ftImpact: 0, to: -2.207 } },
          { name: "Jalen Rougier-Roane", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -6.22, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.862, ftImpact: 0, to: 0.096 } },
          { name: "Andrew Phillips", min: 17, pts: 7, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: -0.064, reb: 0.327, ast: 0.221, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 0.218, ftImpact: 0, to: 0.096 } },
          { name: "Terrance Arceneaux", min: 13, pts: 2, reb: 3, ast: 3, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: -0.789, reb: -0.025, ast: 0.738, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: -0.672, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401929283",
      line: "Cincinnati Bearcats 70 @ Boston College Eagles 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 70,
        players: [
          { name: "Tyler Tejada", min: 28, pts: 24, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 11, ftm: 6, fta: 6, composite: 6.58, zScores: { pts: 2.404, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 1.625, ftImpact: 2.042, to: -0.672 } },
          { name: "Riley Allenspach", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.34, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0.681, to: 0.863 } },
          { name: "Elijah Perryman", min: 25, pts: 6, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: -0.56, zScores: { pts: -0.209, reb: 0.327, ast: 1.771, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.218, ftImpact: -1.912, to: 0.096 } },
          { name: "Eric Mahaffey", min: 19, pts: 6, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.33, zScores: { pts: -0.209, reb: 1.03, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 1.335, ftImpact: 0, to: 0.096 } },
          { name: "MJ Collins Jr.", min: 32, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.12, zScores: { pts: 0.082, reb: -0.025, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.527, ftImpact: -0.616, to: 0.863 } },
          { name: "Adlan Elamin", min: 7, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.95, zScores: { pts: -0.499, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0.681, to: 0.096 } },
          { name: "Amani Lyles", min: 11, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Jayden Hastings", min: 23, pts: 7, reb: 5, ast: 2, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 6, composite: 3.53, zScores: { pts: -0.064, reb: 0.679, ast: 0.221, stl: -0.675, blk: 3.128, tpm: -0.671, fgImpact: 0.073, ftImpact: 0.745, to: 0.096 } },
          { name: "Trevian Carson", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } },
          { name: "Tylen Riley", min: 15, pts: 6, reb: 0, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -2.06, zScores: { pts: -0.209, reb: -1.079, ast: -0.295, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 0.681, to: -1.439 } },
          { name: "Akai Fleming", min: 15, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.354, reb: 0.327, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.145, ftImpact: 0, to: -0.672 } },
          { name: "Myles Colvin", min: 15, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 59,
        players: [
          { name: "Colby Duggan", min: 31, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.07, zScores: { pts: 0.227, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -0.155, ftImpact: 0, to: 0.863 } },
          { name: "Luke Hunger", min: 27, pts: 12, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 7, fta: 8, composite: 0.58, zScores: { pts: 0.662, reb: 1.03, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.972, ftImpact: 1.426, to: -0.672 } },
          { name: "Zak Smrekar", min: 20, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.08, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: -0.672 } },
          { name: "Money Williams", min: 39, pts: 21, reb: 3, ast: 3, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 17, ftm: 1, fta: 2, composite: 5.56, zScores: { pts: 1.969, reb: -0.025, ast: 0.738, stl: 1.291, blk: -0.486, tpm: 2.384, fgImpact: 0.208, ftImpact: -0.616, to: 0.096 } },
          { name: "Armoni Zeigler", min: 33, pts: 11, reb: 5, ast: 0, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 6, fta: 6, composite: 3.27, zScores: { pts: 0.517, reb: 0.679, ast: -0.812, stl: 3.258, blk: -0.486, tpm: 0.093, fgImpact: -1.344, ftImpact: 2.042, to: -0.672 } },
          { name: "Brandon Benjamin", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Ernest Shelton", min: 20, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -3.25, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.789, ftImpact: 0.681, to: 0.863 } },
          { name: "Jacob Furphy", min: 18, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -0.789, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.789, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401920810",
      line: "Marquette Golden Eagles 76 @ Texas A&M Aggies 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 76,
        players: [
          { name: "Sananda Fru", min: 35, pts: 5, reb: 13, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: 2.12, zScores: { pts: -0.354, reb: 3.491, ast: 1.255, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -1.344, ftImpact: -0.616, to: -0.672 } },
          { name: "Royce Parham", min: 30, pts: 10, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: 0.2, zScores: { pts: 0.372, reb: 1.382, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.454, ftImpact: -0.276, to: 0.096 } },
          { name: "Damarius Owens", min: 16, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: -0.672 } },
          { name: "Adrien Stevens", min: 35, pts: 8, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 2, zScores: { pts: 0.082, reb: -0.025, ast: -0.295, stl: 2.274, blk: -0.486, tpm: 0.857, fgImpact: -1.272, ftImpact: 0, to: 0.863 } },
          { name: "Nigel James Jr.", min: 32, pts: 24, reb: 7, ast: 11, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 9, fga: 18, ftm: 4, fta: 6, composite: 7.23, zScores: { pts: 2.404, reb: 1.382, ast: 4.871, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.653, ftImpact: -0.551, to: -2.207 } },
          { name: "Joshua Clark", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Alex Egbuonu", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Michael Phillips II", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.1, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.096 } },
          { name: "Ethan Johnston", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.97, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0.681, to: 0.863 } },
          { name: "Nolan Minessale", min: 16, pts: 6, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.04, zScores: { pts: -0.209, reb: -0.728, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.517, ftImpact: -0.616, to: 0.863 } },
          { name: "Colin Porter", min: 19, pts: 15, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.96, zScores: { pts: 1.098, reb: -0.376, ast: 0.221, stl: -0.675, blk: 0.719, tpm: 3.148, fgImpact: 0.735, ftImpact: 0, to: 0.096 } }
        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 78,
        players: [
          { name: "Jalen Shelley", min: 28, pts: 13, reb: 2, ast: 4, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: 3.71, zScores: { pts: 0.808, reb: -0.376, ast: 1.255, stl: -0.675, blk: 1.923, tpm: 1.62, fgImpact: 0.29, ftImpact: -1.232, to: 0.096 } },
          { name: "Mackenzie Mgbako", min: 30, pts: 21, reb: 6, ast: 0, stl: 3, blk: 2, to: 3, tpm: 4, fgm: 7, fga: 12, ftm: 3, fta: 5, composite: 7.69, zScores: { pts: 1.969, reb: 1.03, ast: -0.812, stl: 2.274, blk: 1.923, tpm: 2.384, fgImpact: 1.253, ftImpact: -0.892, to: -1.439 } },
          { name: "Zach Clemence", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "PJ Haggerty", min: 32, pts: 21, reb: 7, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 15, ftm: 8, fta: 11, composite: 2.97, zScores: { pts: 1.969, reb: 1.382, ast: 0.221, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: -0.682, ftImpact: -0.146, to: -0.672 } },
          { name: "Jordan Pope", min: 28, pts: 14, reb: 3, ast: 5, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 7.19, zScores: { pts: 0.953, reb: -0.025, ast: 1.771, stl: 1.291, blk: 0.719, tpm: 0.093, fgImpact: 1.18, ftImpact: 0.34, to: 0.863 } },
          { name: "Josh Irving", min: 15, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -1.08, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jamie Vinson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Chris McDermott", min: 7, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -1.08, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Neiko Mundey", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Jalen Reece", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.096 } },
          { name: "Rylan Griffen", min: 28, pts: 9, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 3, composite: -0.08, zScores: { pts: 0.227, reb: -0.376, ast: -0.295, stl: 1.291, blk: 0.719, tpm: 0.093, fgImpact: 1.035, ftImpact: -2.869, to: 0.096 } }
        ]
      }
    },
      {
      id: "401920382",
      line: "Old Dominion Monarchs 61 @ Virginia Tech Hokies 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ODU", name: "Old Dominion Monarchs", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 70,
        players: [
          { name: "Miles Heide", min: 20, pts: 6, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: -0.209, reb: 1.733, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.962, ftImpact: 0, to: 0.096 } },
          { name: "Amani Hansberry", min: 27, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 11, ftm: 2, fta: 6, composite: -8.19, zScores: { pts: -0.209, reb: 0.679, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -2.461, ftImpact: -3.144, to: -1.439 } },
          { name: "Jaylen Curry", min: 28, pts: 8, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: 0.082, reb: -1.079, ast: 1.255, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.454, ftImpact: 0, to: 0.096 } },
          { name: "Ben Hammond", min: 34, pts: 15, reb: 4, ast: 3, stl: 4, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 12, ftm: 4, fta: 5, composite: 4.32, zScores: { pts: 1.098, reb: 0.327, ast: 0.738, stl: 3.258, blk: -0.486, tpm: 1.62, fgImpact: -1.199, ftImpact: 0.405, to: -1.439 } },
          { name: "Isaiah Elohim", min: 23, pts: 8, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.38, zScores: { pts: 0.082, reb: 1.03, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.29, ftImpact: 0, to: 0.863 } },
          { name: "Kuol Atak", min: 14, pts: 7, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.43, zScores: { pts: -0.064, reb: -0.728, ast: -0.812, stl: -0.675, blk: 1.923, tpm: 0.093, fgImpact: 0.145, ftImpact: 0.681, to: 0.863 } },
          { name: "Musa Sagnia", min: 16, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -1.91, zScores: { pts: -0.644, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.672, ftImpact: 0.34, to: 0.863 } },
          { name: "Tyler Johnson", min: 27, pts: 9, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 4, fta: 4, composite: 4.69, zScores: { pts: 0.227, reb: 1.03, ast: 0.738, stl: 0.308, blk: 0.719, tpm: 0.093, fgImpact: 0.89, ftImpact: 1.361, to: -0.672 } },
          { name: "Butta Johnson", min: 11, pts: 8, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: 0.082, reb: -1.079, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.962, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401927366",
      line: "Drake Bulldogs 71 @ Boise State Broncos 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 71,
        players: [
          { name: "Gabe Oldham", min: 21, pts: 7, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 0.41, zScores: { pts: -0.064, reb: 0.327, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.145, ftImpact: 0.065, to: 0.863 } },
          { name: "Jon Carroll", min: 23, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: -1.66, zScores: { pts: 0.372, reb: 0.327, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.59, ftImpact: 0.405, to: -2.207 } },
          { name: "Dre Kindell", min: 22, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -0.354, reb: -0.376, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.6, ftImpact: 0, to: -2.207 } },
          { name: "Owen Larson", min: 33, pts: 12, reb: 1, ast: 5, stl: 0, blk: 0, to: 6, tpm: 2, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: -2.25, zScores: { pts: 0.662, reb: -0.728, ast: 1.771, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -1.272, ftImpact: 1.361, to: -3.742 } },
          { name: "Andrew Alia", min: 34, pts: 16, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 6.6, zScores: { pts: 1.243, reb: 0.679, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 2.669, ftImpact: 0, to: 0.096 } },
          { name: "Justin Burns", min: 17, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -0.789, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.045, ftImpact: 0, to: 0.096 } },
          { name: "Griffen Goodbary", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -6.32, zScores: { pts: -0.935, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.616, to: -0.672 } },
          { name: "Bryson Bahl", min: 7, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: -0.209, reb: -0.376, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 0.857, fgImpact: 0.517, ftImpact: 0, to: -1.439 } },
          { name: "LJ Rush", min: 10, pts: 0, reb: 1, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: -1.08, reb: -0.728, ast: 0.221, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Dothan Ijadimbola", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Eli Shetlar", min: 21, pts: 12, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 4.95, zScores: { pts: 0.662, reb: -0.728, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 2.384, fgImpact: 1.78, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 88,
        players: [
          { name: "Dovydas Butka", min: 33, pts: 22, reb: 8, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 11, fga: 16, ftm: 0, fta: 3, composite: 4.46, zScores: { pts: 2.114, reb: 1.733, ast: 0.221, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 3.032, ftImpact: -2.869, to: 0.096 } },
          { name: "Spencer Ahrens", min: 37, pts: 25, reb: 6, ast: 2, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 6, fga: 11, ftm: 9, fta: 9, composite: 8.66, zScores: { pts: 2.55, reb: 1.03, ast: 0.221, stl: -0.675, blk: 0.719, tpm: 2.384, fgImpact: 0.808, ftImpact: 3.063, to: -1.439 } },
          { name: "Pearson Carmichael", min: 16, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.08, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "Aginaldo Neto", min: 38, pts: 9, reb: 3, ast: 3, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 0.53, zScores: { pts: 0.227, reb: -0.025, ast: 0.738, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 0.065, to: -1.439 } },
          { name: "Damari Wheeler-Thomas", min: 27, pts: 6, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 6, fta: 8, composite: 0.23, zScores: { pts: -0.209, reb: -0.376, ast: 0.221, stl: 2.274, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0.129, to: 0.096 } },
          { name: "Bhan Buom", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Jerquarius Stanback", min: 3, pts: 1, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.64, zScores: { pts: -0.935, reb: -0.376, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.616, to: 0.096 } },
          { name: "Ethan Lathan", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Julian Bowie", min: 30, pts: 22, reb: 1, ast: 3, stl: 1, blk: 0, to: 3, tpm: 6, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 6.86, zScores: { pts: 2.114, reb: -0.728, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 3.912, fgImpact: 2.442, ftImpact: 0, to: -1.439 } },
          { name: "Rayzhon Bergersen", min: 11, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.644, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920541",
      line: "Michigan Wolverines 98 @ Kansas State Wildcats 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mich", name: "Michigan Wolverines", score: 98,
        players: [
          { name: "J.P. Estrella", min: 24, pts: 12, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 3.71, zScores: { pts: 0.662, reb: 0.327, ast: -0.295, stl: -0.675, blk: 1.923, tpm: -0.671, fgImpact: 1.852, ftImpact: -0.276, to: 0.863 } },
          { name: "Moustapha Thiam", min: 26, pts: 16, reb: 16, ast: 1, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 8, fta: 13, composite: 3.62, zScores: { pts: 1.243, reb: 4.546, ast: -0.295, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: 0.29, ftImpact: -2.059, to: -1.439 } },
          { name: "Ricky Liburd", min: 21, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -4.81, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: -1.912, to: 0.863 } },
          { name: "Trey McKenney", min: 28, pts: 18, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 13, ftm: 0, fta: 1, composite: 5.15, zScores: { pts: 1.533, reb: -0.376, ast: 1.771, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: 0.88, ftImpact: -0.956, to: 0.096 } },
          { name: "Elliot Cadeau", min: 26, pts: 18, reb: 4, ast: 8, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 4.86, zScores: { pts: 1.533, reb: 0.327, ast: 3.321, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.063, ftImpact: 1.361, to: -1.439 } },
          { name: "Quinn Costello", min: 22, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: 0.227, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: 0.218, ftImpact: 0, to: 0.096 } },
          { name: "Jalen Reed", min: 7, pts: 2, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: -0.789, reb: -0.025, ast: 0.221, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Marcus Moller", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Malachi Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Joseph Hartman", min: 19, pts: 10, reb: 0, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.96, zScores: { pts: 0.372, reb: -1.079, ast: 0.738, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 1.407, ftImpact: 0, to: 0.863 } },
          { name: "Kenny Noland", min: 20, pts: 11, reb: 2, ast: 7, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: 3.26, zScores: { pts: 0.517, reb: -0.376, ast: 2.805, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.527, ftImpact: 0.065, to: 0.096 } }
        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 69,
        players: [
          { name: "Timo Malovec", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.56, zScores: { pts: 0.082, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.59, ftImpact: 0, to: 0.096 } },
          { name: "Brock Vice", min: 25, pts: 16, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 5, fta: 6, composite: 2.84, zScores: { pts: 1.243, reb: 1.382, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.735, ftImpact: 0.745, to: 0.096 } },
          { name: "Isaiah Abraham", min: 21, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -2.25, zScores: { pts: -0.064, reb: -0.376, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.972, ftImpact: 0.681, to: -0.672 } },
          { name: "Brandon Rechsteiner", min: 26, pts: 4, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 8, ftm: 1, fta: 1, composite: -1.35, zScores: { pts: -0.499, reb: -0.025, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -2.162, ftImpact: 0.34, to: 0.863 } },
          { name: "Jaden Schutt", min: 30, pts: 12, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 2.05, zScores: { pts: 0.662, reb: 0.327, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 2.384, fgImpact: -1.199, ftImpact: 0, to: 0.863 } },
          { name: "Nash Stark", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Devin Hutcherson", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Dez Lindsay", min: 26, pts: 15, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 3.1, zScores: { pts: 1.098, reb: -0.376, ast: 1.255, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.363, ftImpact: 0.745, to: 0.863 } },
          { name: "Pape N'Diaye", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "JT Rock", min: 14, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.7, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.956, to: 0.096 } },
          { name: "Jaylen Alexander", min: 14, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.644, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -1.417, ftImpact: 0, to: -0.672 } },
          { name: "Andrej Kostic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Montana Wheeler", min: 8, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -0.789, reb: -1.079, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: -0.672 } }
        ]
      }
    },
      {
      id: "401921185",
      line: "Towson Tigers 72 @ Pennsylvania Quakers 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOW", name: "Towson Tigers", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 61,
        players: [
          { name: "Lucas Lueth", min: 27, pts: 2, reb: 2, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: -0.675, blk: 3.128, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Augustus Gerhart", min: 24, pts: 4, reb: 8, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: 0.04, zScores: { pts: -0.499, reb: 1.733, ast: 0.738, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.517, ftImpact: -1.912, to: -0.672 } },
          { name: "TJ Power", min: 37, pts: 7, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: -2.5, zScores: { pts: -0.064, reb: -0.025, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -2.089, ftImpact: 0.681, to: -0.672 } },
          { name: "Ethan Lin", min: 40, pts: 15, reb: 2, ast: 7, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 13, ftm: 2, fta: 3, composite: 1.52, zScores: { pts: 1.098, reb: -0.376, ast: 2.805, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: -0.754, ftImpact: -0.276, to: -1.439 } },
          { name: "Michael Zanoni", min: 33, pts: 23, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 15, ftm: 6, fta: 6, composite: 4.31, zScores: { pts: 2.259, reb: 0.327, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.953, ftImpact: 2.042, to: 0.096 } },
          { name: "Dalton Scantlebury", min: 13, pts: 2, reb: 8, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.79, zScores: { pts: -0.789, reb: 1.733, ast: -0.295, stl: -0.675, blk: 1.923, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: 0.863 } },
          { name: "Isaiah Carroll", min: 14, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.644, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Chase Geremia", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Dorian Glogovac", min: 6, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.6, zScores: { pts: -0.354, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: 0.681, to: -0.672 } },
          { name: "Jay Jones", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.08, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401929284",
      line: "UCF Knights 88 @ Georgia Bulldogs 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCF", name: "UCF Knights", score: 88,
        players: [
          { name: "Churchill Abass", min: 20, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.789, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "John Bol", min: 34, pts: 13, reb: 14, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 10, composite: -0.12, zScores: { pts: 0.808, reb: 3.843, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 1.48, ftImpact: -5.673, to: 0.096 } },
          { name: "Arturo Dean", min: 26, pts: 8, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 4, fta: 4, composite: 1.6, zScores: { pts: 0.082, reb: -0.376, ast: 1.255, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -1.717, ftImpact: 1.361, to: 0.863 } },
          { name: "Riley Kugel", min: 35, pts: 24, reb: 4, ast: 4, stl: 5, blk: 0, to: 4, tpm: 4, fgm: 7, fga: 13, ftm: 6, fta: 7, composite: 9.88, zScores: { pts: 2.404, reb: 0.327, ast: 1.255, stl: 4.241, blk: -0.486, tpm: 2.384, fgImpact: 0.88, ftImpact: 1.085, to: -2.207 } },
          { name: "Dior Johnson", min: 33, pts: 24, reb: 4, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 16, ftm: 6, fta: 6, composite: 4.56, zScores: { pts: 2.404, reb: 0.327, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.58, ftImpact: 2.042, to: -2.207 } },
          { name: "Isaiah Malone", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Lewis Walker", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.08, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } },
          { name: "Jason Asemota", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Elijah Hulsewe", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Carmelo Pacheco", min: 24, pts: 12, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 0.94, zScores: { pts: 0.662, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 2.384, fgImpact: 1.035, ftImpact: -0.956, to: 0.863 } },
          { name: "Mister Dean", min: 5, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.354, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.517, ftImpact: 0, to: 0.863 } }
        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 76,
        players: [
          { name: "Kanon Catchings", min: 35, pts: 21, reb: 8, ast: 4, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 10.37, zScores: { pts: 1.969, reb: 1.733, ast: 1.255, stl: 3.258, blk: -0.486, tpm: 0.093, fgImpact: 1.77, ftImpact: 0.681, to: 0.096 } },
          { name: "Kareem Stagg", min: 24, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.209, reb: -0.025, ast: -0.295, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -0.527, ftImpact: 0, to: 0.096 } },
          { name: "James Scott", min: 26, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.95, zScores: { pts: -0.499, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0.681, to: 0.096 } },
          { name: "Blue Cain", min: 30, pts: 14, reb: 4, ast: 7, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.953, reb: 0.327, ast: 2.805, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 0.063, ftImpact: 0, to: -3.742 } },
          { name: "Freddie Dilione V", min: 26, pts: 14, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: 0.953, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.309, ftImpact: 0, to: 0.863 } },
          { name: "David Ugonna Ike", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Mading Kuany", min: 12, pts: 2, reb: 1, ast: 2, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.789, reb: -0.728, ast: 0.221, stl: -0.675, blk: 3.128, tpm: -0.671, fgImpact: -1.045, ftImpact: 0, to: -0.672 } },
          { name: "Andrew Osasuyi", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.09, zScores: { pts: -0.644, reb: -1.079, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: -0.616, to: 0.096 } },
          { name: "Brady Dunlap", min: 17, pts: 8, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: -0.18, zScores: { pts: 0.082, reb: -0.728, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: -0.972, ftImpact: -0.276, to: 0.863 } },
          { name: "Donovan Williams Jr.", min: 17, pts: 4, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.14, zScores: { pts: -0.499, reb: 1.03, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401926756",
      line: "Lehigh Mountain Hawks 43 @ UC Santa Barbara Gauchos 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LEH", name: "Lehigh Mountain Hawks", score: 43,
        players: [

        ]
      },
      home: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 75,
        players: [
          { name: "Eric Dibami", min: 19, pts: 11, reb: 9, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 1, composite: 4.26, zScores: { pts: 0.517, reb: 2.085, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 1.852, ftImpact: 0.34, to: 0.096 } },
          { name: "Marvin McGhee IV", min: 16, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.11, zScores: { pts: -0.499, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: 0.681, to: 0.863 } },
          { name: "CJ Shaw", min: 28, pts: 10, reb: 7, ast: 2, stl: 6, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 3, composite: 4.35, zScores: { pts: 0.372, reb: 1.382, ast: 0.221, stl: 5.224, blk: -0.486, tpm: 0.093, fgImpact: -1.272, ftImpact: 1.021, to: -2.207 } },
          { name: "RJ Smith", min: 27, pts: 9, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 4.07, zScores: { pts: 0.227, reb: 0.679, ast: 0.221, stl: -0.675, blk: 1.923, tpm: 0.857, fgImpact: 0.59, ftImpact: -0.616, to: 0.863 } },
          { name: "Miro Little", min: 25, pts: 10, reb: 2, ast: 3, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: -1.7, zScores: { pts: 0.372, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.59, ftImpact: 1.021, to: -2.974 } },
          { name: "John Simcoe", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Declan Duru Jr.", min: 12, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: -2.57, zScores: { pts: 0.082, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.962, ftImpact: -0.276, to: -0.672 } },
          { name: "Michael Simcoe", min: 11, pts: 2, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 1.27, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: -0.372, ftImpact: 0.681, to: 0.863 } },
          { name: "Bryce Bedgood", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.62, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0.681, to: 0.863 } },
          { name: "Antonio Chol", min: 15, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -0.78, zScores: { pts: -0.209, reb: 0.679, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: 0.065, to: 0.863 } },
          { name: "Koat Keat Tong", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.08, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Marco John Wuol", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jordan Charles", min: 4, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 3, composite: -5.21, zScores: { pts: -0.789, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: -2.869, to: 0.863 } },
          { name: "Luke Zuffelato", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Aidan Mahaney", min: 25, pts: 11, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 3, composite: -1.97, zScores: { pts: 0.517, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -1.199, ftImpact: -0.276, to: 0.096 } }
        ]
      }
    },
      {
      id: "401918980",
      line: "North Carolina Wesleyan Battling Bishops 43 @ East Carolina Pirates 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCW", name: "North Carolina Wesleyan Battling Bishops", score: 43,
        players: [

        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: 92,
        players: [
          { name: "Jayshayne Woodard", min: 13, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -0.23, zScores: { pts: 0.082, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.962, ftImpact: -0.616, to: 0.096 } },
          { name: "Kaseem Watson", min: 25, pts: 10, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.49, zScores: { pts: 0.372, reb: 0.679, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.663, ftImpact: 0, to: 0.863 } },
          { name: "Maxim Klitschko", min: 14, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.27, zScores: { pts: 0.372, reb: 0.679, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 1.48, ftImpact: 0, to: 0.863 } },
          { name: "Cian Medley", min: 30, pts: 15, reb: 5, ast: 9, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 8.3, zScores: { pts: 1.098, reb: 0.679, ast: 3.838, stl: 0.308, blk: -0.486, tpm: 3.148, fgImpact: -0.382, ftImpact: 0, to: 0.096 } },
          { name: "Brycen Blaine", min: 18, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: 0.082, reb: -0.025, ast: 0.221, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.155, ftImpact: 0, to: 0.863 } },
          { name: "Jordyn Buchanan", min: 15, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: -0.209, reb: -0.025, ast: 0.221, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: -0.227, ftImpact: 0, to: 0.863 } },
          { name: "Dreylan Creasy-Quirindoongo", min: 10, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: 0.227, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.59, ftImpact: 0, to: 0.096 } },
          { name: "Kaden Cooper", min: 17, pts: 13, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 4.16, zScores: { pts: 0.808, reb: 1.03, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 1.852, ftImpact: -0.276, to: 0.096 } },
          { name: "Matthew Hinton", min: 13, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -4.12, zScores: { pts: -1.08, reb: 1.03, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -1.912, to: 0.863 } },
          { name: "Eli DeLaurier", min: 13, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Mason Pandov", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.97, zScores: { pts: -0.789, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0.681, to: 0.863 } },
          { name: "Ashton McCullough", min: 10, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 5, composite: -4.45, zScores: { pts: -0.644, reb: -0.728, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -0.892, to: -0.672 } },
          { name: "Trevor Best", min: 19, pts: 8, reb: 7, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: 0.082, reb: 1.382, ast: 0.221, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.663, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401912711",
      line: "West Virginia Mountaineers 72 @ North Carolina Tar Heels 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 72,
        players: [
          { name: "Brenen Lorient", min: 31, pts: 2, reb: 5, ast: 1, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: -0.789, reb: 0.679, ast: -0.295, stl: 2.274, blk: 0.719, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: -0.672 } },
          { name: "Mouhamed Sylla", min: 14, pts: 8, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.77, zScores: { pts: 0.082, reb: -0.728, ast: -0.812, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 1.78, ftImpact: 0, to: 0.096 } },
          { name: "Miles Sadler", min: 33, pts: 15, reb: 1, ast: 7, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 17, ftm: 2, fta: 2, composite: 3.09, zScores: { pts: 1.098, reb: -0.728, ast: 2.805, stl: 3.258, blk: -0.486, tpm: 0.093, fgImpact: -1.426, ftImpact: 0.681, to: -2.207 } },
          { name: "Seydou Traore", min: 13, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.064, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.59, ftImpact: 0, to: 0.096 } },
          { name: "Finley Bizjack", min: 30, pts: 15, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 7, fta: 8, composite: 2.92, zScores: { pts: 1.098, reb: -0.376, ast: 0.738, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.527, ftImpact: 1.426, to: 0.863 } },
          { name: "Javan Buchanan", min: 23, pts: 11, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 6, composite: 0.67, zScores: { pts: 0.517, reb: 1.733, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.527, ftImpact: -0.551, to: 0.863 } },
          { name: "Amadou Seini", min: 12, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Martin Somerville", min: 19, pts: 3, reb: 1, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 0.03, zScores: { pts: -0.644, reb: -0.728, ast: -0.295, stl: 2.274, blk: -0.486, tpm: 0.093, fgImpact: -1.045, ftImpact: 0, to: 0.863 } },
          { name: "Joson Sanon", min: 25, pts: 11, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: 2.11, zScores: { pts: 0.517, reb: -0.376, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 1.62, fgImpact: 1.407, ftImpact: -1.912, to: 0.863 } }
        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 59,
        players: [
          { name: "Maximo Adams", min: 27, pts: 16, reb: 5, ast: 2, stl: 0, blk: 2, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 1, composite: 5.11, zScores: { pts: 1.243, reb: 0.679, ast: 0.221, stl: -0.675, blk: 1.923, tpm: 1.62, fgImpact: 0.435, ftImpact: 0.34, to: -0.672 } },
          { name: "Jarin Stevenson", min: 22, pts: 4, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -0.499, reb: 1.03, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.145, ftImpact: 0, to: 0.096 } },
          { name: "Sayon Keita", min: 24, pts: 5, reb: 5, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.18, zScores: { pts: -0.354, reb: 0.679, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.517, ftImpact: 0.34, to: -1.439 } },
          { name: "Matt Able", min: 30, pts: 12, reb: 1, ast: 3, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 5.85, zScores: { pts: 0.662, reb: -0.728, ast: 0.738, stl: 1.291, blk: 0.719, tpm: 2.384, fgImpact: -0.082, ftImpact: 0, to: 0.863 } },
          { name: "Terrence Brown", min: 24, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 8, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -8.5, zScores: { pts: -0.209, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 0, to: -5.276 } },
          { name: "Alex Samodurov", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Cameron Fens", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: -0.672 } },
          { name: "Isaiah Denis", min: 20, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 1, composite: -6.12, zScores: { pts: -1.08, reb: -1.079, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: -0.956, to: 0.096 } },
          { name: "Jaydon Young", min: 22, pts: 13, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.26, zScores: { pts: 0.808, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.735, ftImpact: 0, to: 0.096 } },
          { name: "Angelo Brizzi", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.644, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.445, ftImpact: 0, to: 0.096 } }
        ]
      }
    },
      {
      id: "401929289",
      line: "Penn State Nittany Lions 68 @ Mississippi State Bulldogs 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 68,
        players: [
          { name: "Roko Prkacin", min: 20, pts: 4, reb: 8, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -0.42, zScores: { pts: -0.499, reb: 1.733, ast: 0.221, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: -1.232, to: -1.439 } },
          { name: "Ivan Juric", min: 28, pts: 15, reb: 17, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 7, fta: 8, composite: 6.03, zScores: { pts: 1.098, reb: 4.897, ast: 1.255, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: -0.899, ftImpact: 1.426, to: -1.439 } },
          { name: "Brant Byers", min: 28, pts: 13, reb: 3, ast: 1, stl: 0, blk: 3, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 6.26, zScores: { pts: 0.808, reb: -0.025, ast: -0.295, stl: -0.675, blk: 3.128, tpm: 1.62, fgImpact: -0.527, ftImpact: 1.361, to: 0.863 } },
          { name: "Josh Reed", min: 23, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.644, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -1.789, ftImpact: 0, to: 0.863 } },
          { name: "Dasonte Bowen", min: 29, pts: 18, reb: 1, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 12, ftm: 2, fta: 5, composite: -0.92, zScores: { pts: 1.533, reb: -0.728, ast: 0.738, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 1.253, ftImpact: -2.188, to: -2.207 } },
          { name: "Francois Wibaut", min: 18, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.489, ftImpact: 0, to: 0.863 } },
          { name: "Tim Oboh", min: 12, pts: 2, reb: 5, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.03, zScores: { pts: -0.789, reb: 0.679, ast: -0.812, stl: -0.675, blk: 3.128, tpm: -0.671, fgImpact: 0.073, ftImpact: 0, to: 0.096 } },
          { name: "Thomas Allard", min: 31, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.46, zScores: { pts: 0.517, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 1.62, fgImpact: 0.29, ftImpact: 0, to: 0.863 } },
          { name: "Jay Rodgers", min: 11, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.7, zScores: { pts: -0.789, reb: -1.079, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: 0, to: -1.439 } }
        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 63,
        players: [
          { name: "Thomas Bassong", min: 21, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -0.99, zScores: { pts: 0.227, reb: -0.376, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 0.065, to: 0.863 } },
          { name: "Kimani Hamilton", min: 31, pts: 6, reb: 10, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 8, composite: 0.89, zScores: { pts: -0.209, reb: 2.436, ast: 0.738, stl: 1.291, blk: 0.719, tpm: -0.671, fgImpact: -1.045, ftImpact: -2.464, to: 0.096 } },
          { name: "ND Okafor", min: 20, pts: 3, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.7, zScores: { pts: -0.644, reb: 0.679, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -0.3, ftImpact: -0.616, to: 0.863 } },
          { name: "RJ Johnson", min: 28, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 0.7, zScores: { pts: 0.227, reb: -0.025, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: -1.644, ftImpact: 0.681, to: 0.863 } },
          { name: "Josh Hubbard", min: 35, pts: 12, reb: 3, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 15, ftm: 3, fta: 4, composite: 1.28, zScores: { pts: 0.662, reb: -0.025, ast: -0.295, stl: 0.308, blk: 1.923, tpm: 0.093, fgImpact: -2.316, ftImpact: 0.065, to: 0.863 } },
          { name: "Kendyl Sanders", min: 5, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.789, reb: -1.079, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.096 } },
          { name: "Tristan Reed", min: 19, pts: 5, reb: 9, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 3.76, zScores: { pts: -0.354, reb: 2.085, ast: -0.295, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: 0.517, ftImpact: -0.616, to: 0.863 } },
          { name: "Jalyn Collingwood", min: 17, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -0.354, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -0.972, ftImpact: 0, to: 0.096 } },
          { name: "Tajuan Simpkins", min: 24, pts: 12, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 3, fta: 5, composite: -0.64, zScores: { pts: 0.662, reb: -0.728, ast: 0.221, stl: -0.675, blk: 0.719, tpm: 1.62, fgImpact: -0.899, ftImpact: -0.892, to: -0.672 } }
        ]
      }
    },
      {
      id: "401925829",
      line: "North Dakota State Bison 73 @ North Texas Mean Green 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 75,
        players: [
          { name: "Ousmane Ndour", min: 16, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -5.21, zScores: { pts: -0.354, reb: 1.03, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: -1.572, to: -1.439 } },
          { name: "Reece Robinson", min: 22, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -3.45, zScores: { pts: -0.064, reb: 0.327, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.218, ftImpact: -0.616, to: -0.672 } },
          { name: "Je'Shawn Stevenson", min: 34, pts: 25, reb: 1, ast: 6, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 9, fga: 15, ftm: 6, fta: 6, composite: 7.38, zScores: { pts: 2.55, reb: -0.728, ast: 2.288, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: 1.77, ftImpact: 2.042, to: -1.439 } },
          { name: "Amar Amkou", min: 11, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.644, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.3, ftImpact: 0, to: 0.863 } },
          { name: "Cash Chavis", min: 28, pts: 2, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.789, reb: -1.079, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.789, ftImpact: 0, to: 0.863 } },
          { name: "Filip Kalajzic", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -4.73, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.372, ftImpact: -1.912, to: 0.096 } },
          { name: "TJ Crumble", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -5.77, zScores: { pts: -1.08, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: -1.912, to: 0.096 } },
          { name: "Braylon Barnes", min: 3, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.08, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Aeneas Alexander", min: 25, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: 0.227, reb: 0.679, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 1.62, fgImpact: -0.155, ftImpact: 0, to: 0.096 } },
          { name: "EJ Horton", min: 23, pts: 22, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 10, ftm: 6, fta: 6, composite: 5.04, zScores: { pts: 2.114, reb: 0.679, ast: -0.812, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 1.997, ftImpact: 2.042, to: -0.672 } },
          { name: "Marcus Zelee", min: 5, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -4.91, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: -1.912, to: 0.863 } },
          { name: "Cole Franklin", min: 16, pts: 2, reb: 1, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 0.4, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: 0.308, blk: 1.923, tpm: -0.671, fgImpact: -0.372, ftImpact: 0.681, to: 0.863 } }
        ]
      }
    },
      {
      id: "401922264",
      line: "Idaho Vandals 61 @ Washington State Cougars 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IDHO", name: "Idaho Vandals", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "WaSt", name: "Washington State Cougars", score: 69,
        players: [
          { name: "Ronnie Harrison", min: 25, pts: 20, reb: 13, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 11, fta: 13, composite: 5.64, zScores: { pts: 1.824, reb: 3.491, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.454, ftImpact: 1.831, to: -0.672 } },
          { name: "Ladji Dembele", min: 16, pts: 6, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: -0.209, reb: -0.728, ast: 0.738, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.59, ftImpact: 0, to: 0.096 } },
          { name: "Lazerek Houston", min: 32, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 8, fta: 9, composite: 2.42, zScores: { pts: 0.953, reb: -0.376, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.155, ftImpact: 1.766, to: 0.863 } },
          { name: "Sebastian Akins", min: 17, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -4.07, zScores: { pts: -0.354, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: 0.34, to: -1.439 } },
          { name: "Jaylen Harrell", min: 26, pts: 4, reb: 2, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -0.499, reb: -0.376, ast: -0.295, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -1.344, ftImpact: 0, to: -1.439 } },
          { name: "Mohamed Sankhe", min: 8, pts: 3, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 4, composite: -2.81, zScores: { pts: -0.644, reb: -0.025, ast: -0.295, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: -2.528, to: 0.863 } },
          { name: "Dominik Robinson", min: 13, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.789, reb: 0.679, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: -0.672 } },
          { name: "Tyler Kropp", min: 18, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.35, zScores: { pts: -0.209, reb: -0.025, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.227, ftImpact: 0.681, to: 0.096 } },
          { name: "RJ Jones", min: 11, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.644, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: 0.073, ftImpact: 0, to: 0.863 } },
          { name: "Casey Jones", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.36, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "Jamari Phillips", min: 20, pts: 6, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.17, zScores: { pts: -0.209, reb: -0.025, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.218, ftImpact: 0, to: 0.863 } }
        ]
      }
    },
      {
      id: "401920737",
      line: "Northeastern Huskies 61 @ Northwestern Wildcats 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NE", name: "Northeastern Huskies", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "NW", name: "Northwestern Wildcats", score: 65,
        players: [
          { name: "Jack Karasinski", min: 35, pts: 9, reb: 2, ast: 2, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 1.39, zScores: { pts: 0.227, reb: -0.376, ast: 0.221, stl: 1.291, blk: 0.719, tpm: 1.62, fgImpact: -1.644, ftImpact: 0, to: -0.672 } },
          { name: "Symon Ghai", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.096 } },
          { name: "Angelo Ciaravino", min: 35, pts: 10, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.75, zScores: { pts: 0.372, reb: 0.679, ast: 0.738, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: 0.735, ftImpact: 0, to: 0.096 } },
          { name: "Jake West", min: 39, pts: 23, reb: 2, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 10, fta: 10, composite: 4.41, zScores: { pts: 2.259, reb: -0.376, ast: 2.288, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -1.426, ftImpact: 3.403, to: -0.672 } },
          { name: "LA Pratt", min: 33, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 12, ftm: 1, fta: 2, composite: -4.61, zScores: { pts: 0.082, reb: -0.025, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -2.016, ftImpact: -0.616, to: -0.672 } },
          { name: "Okku Federiko", min: 30, pts: 13, reb: 12, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 4.72, zScores: { pts: 0.808, reb: 3.14, ast: 0.221, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 1.925, ftImpact: -0.616, to: 0.096 } },
          { name: "Colin Smith", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: -0.672 } },
          { name: "Phoenix Gill", min: 13, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.08, reb: -0.728, ast: 0.221, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: -0.672 } }
        ]
      }
    },
      {
      id: "401911524",
      line: "Pacific Tigers 78 @ UC Davis Aggies 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 78,
        players: [
          { name: "Gavin Ripp", min: 34, pts: 2, reb: 6, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: 0.56, zScores: { pts: -0.789, reb: 1.03, ast: 0.738, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.117, ftImpact: 0.681, to: 0.863 } },
          { name: "Jaion Pitt", min: 30, pts: 20, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 4, fta: 7, composite: 1.59, zScores: { pts: 1.824, reb: 0.679, ast: -0.295, stl: 0.308, blk: -0.486, tpm: 0.857, fgImpact: 0.88, ftImpact: -1.508, to: -0.672 } },
          { name: "Adriel Nyorha", min: 31, pts: 11, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: 3.5, zScores: { pts: 0.517, reb: -0.025, ast: 0.221, stl: 1.291, blk: -0.486, tpm: 1.62, fgImpact: 1.407, ftImpact: -1.912, to: 0.863 } },
          { name: "Jaden Winston", min: 25, pts: 19, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 7.85, zScores: { pts: 1.679, reb: 0.327, ast: 1.255, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: 2.37, ftImpact: 0.681, to: 0.096 } },
          { name: "CJ Jones", min: 33, pts: 5, reb: 3, ast: 5, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.354, reb: -0.025, ast: 1.771, stl: -0.675, blk: 0.719, tpm: 0.093, fgImpact: -1.717, ftImpact: 0, to: -0.672 } },
          { name: "Jorge Carot", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Jaylen Thompson", min: 14, pts: 9, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 4, composite: -0.15, zScores: { pts: 0.227, reb: -0.376, ast: -0.812, stl: 0.308, blk: 0.719, tpm: 0.857, fgImpact: 0.59, ftImpact: -2.528, to: 0.863 } },
          { name: "Jacob McFarland", min: 15, pts: 6, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: 0.58, zScores: { pts: -0.209, reb: 0.327, ast: 0.221, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.962, ftImpact: -0.956, to: 0.863 } },
          { name: "Damarion Vann-Kelly", min: 15, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.209, reb: -0.728, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.857, fgImpact: 0.145, ftImpact: 0, to: 0.863 } },
          { name: "Noah Budu", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Dominick Harris", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.08, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } }
        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 61,
        players: [
          { name: "Isaiah Chappell", min: 25, pts: 8, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 3, composite: -2.77, zScores: { pts: 0.082, reb: 1.382, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 0.857, fgImpact: -0.527, ftImpact: -2.869, to: -1.439 } },
          { name: "Ylan Esso-Essis", min: 32, pts: 18, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 6, fga: 11, ftm: 1, fta: 3, composite: 4.69, zScores: { pts: 1.533, reb: 0.679, ast: -0.812, stl: -0.675, blk: 0.719, tpm: 3.148, fgImpact: 0.808, ftImpact: -1.572, to: 0.863 } },
          { name: "Chase Rawlins", min: 31, pts: 5, reb: 0, ast: 7, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.41, zScores: { pts: -0.354, reb: -1.079, ast: 2.805, stl: 0.308, blk: -0.486, tpm: 0.093, fgImpact: -0.972, ftImpact: 0, to: 0.096 } },
          { name: "Jalen Stokes", min: 25, pts: 13, reb: 4, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: 0.81, zScores: { pts: 0.808, reb: 0.327, ast: 2.288, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.363, ftImpact: -1.232, to: -0.672 } },
          { name: "Clarence Massamba", min: 25, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: 0.517, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.735, ftImpact: 0, to: -0.672 } },
          { name: "Julian Dabrowski", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Nnadalu Noble", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.096 } },
          { name: "Omer Suljanovic", min: 12, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.91, zScores: { pts: -0.789, reb: -0.376, ast: -0.295, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0.681, to: 0.096 } },
          { name: "Veniamin Abosi", min: 20, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -1.045, ftImpact: 0, to: 0.096 } },
          { name: "Aleks Szymczyk", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.26, zScores: { pts: -1.08, reb: -0.728, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: -1.912, to: 0.863 } },
          { name: "Koby Moir", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0, to: 0.863 } },
          { name: "Caspian Jones", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: -0.789, reb: -0.025, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: 0, ftImpact: 0.681, to: 0.096 } }
        ]
      }
    },
      {
      id: "401919033",
      line: "Wichita State Shockers 73 @ Kentucky Wildcats 71 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 73,
        players: [
          { name: "Dillon Battie", min: 38, pts: 16, reb: 17, ast: 0, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 12, ftm: 3, fta: 8, composite: 2.17, zScores: { pts: 1.243, reb: 4.897, ast: -0.812, stl: 1.291, blk: -0.486, tpm: 1.62, fgImpact: -0.382, ftImpact: -3.76, to: -1.439 } },
          { name: "William Berg", min: 37, pts: 16, reb: 20, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 4.23, zScores: { pts: 1.243, reb: 5.952, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.682, ftImpact: 1.361, to: -2.207 } },
          { name: "Kenyon Giles", min: 30, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.644, reb: -0.376, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.093, fgImpact: -2.534, ftImpact: 0, to: 0.863 } },
          { name: "Bryce Heard", min: 17, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: -1.862, ftImpact: 0, to: 0.863 } },
          { name: "Jahari Long", min: 36, pts: 1, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -5.47, zScores: { pts: -0.935, reb: 0.327, ast: 1.255, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -2.234, ftImpact: -0.616, to: -1.439 } },
          { name: "Emmanuel Okorafor", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.789, reb: -0.728, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: 0.445, ftImpact: 0, to: 0.863 } },
          { name: "Jaret Valencia", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.08, zScores: { pts: -1.08, reb: -1.079, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.096 } },
          { name: "Jordan Frison", min: 30, pts: 20, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 14, ftm: 5, fta: 5, composite: 4.1, zScores: { pts: 1.824, reb: -0.376, ast: 1.255, stl: 0.308, blk: -0.486, tpm: 1.62, fgImpact: -0.309, ftImpact: 1.701, to: -1.439 } },
          { name: "TJ Williams", min: 3, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.69, zScores: { pts: -0.644, reb: -1.079, ast: -0.812, stl: 0.308, blk: -0.486, tpm: -0.671, fgImpact: 0.445, ftImpact: -0.616, to: 0.863 } },
          { name: "Michael Gray Jr.", min: 22, pts: 12, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: -0.07, zScores: { pts: 0.662, reb: -0.376, ast: -0.295, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: 0.663, ftImpact: 1.021, to: -0.672 } }
        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 71,
        players: [
          { name: "Ousmane N'Diaye", min: 10, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: 1.291, blk: -0.486, tpm: -0.671, fgImpact: -0.372, ftImpact: 0, to: 0.863 } },
          { name: "Milan Momcilovic", min: 39, pts: 12, reb: 6, ast: 1, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 3, fga: 12, ftm: 3, fta: 3, composite: 0.63, zScores: { pts: 0.662, reb: 1.03, ast: -0.295, stl: -0.675, blk: 0.719, tpm: 1.62, fgImpact: -2.016, ftImpact: 1.021, to: -1.439 } },
          { name: "Franck Kepnang", min: 35, pts: 12, reb: 4, ast: 1, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 4, composite: 5.77, zScores: { pts: 0.662, reb: 0.327, ast: -0.295, stl: 0.308, blk: 4.332, tpm: -0.671, fgImpact: 1.48, ftImpact: -1.232, to: 0.863 } },
          { name: "Alex Wilkins", min: 29, pts: 7, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.064, reb: 0.327, ast: 1.255, stl: -0.675, blk: -0.486, tpm: 0.093, fgImpact: -2.016, ftImpact: 0, to: -0.672 } },
          { name: "Zoom Diallo", min: 19, pts: 8, reb: 0, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: -2.88, zScores: { pts: 0.082, reb: -1.079, ast: -0.812, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -1.344, ftImpact: 1.361, to: -1.439 } },
          { name: "Reece Potter", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.08, reb: -0.025, ast: -0.812, stl: -0.675, blk: 0.719, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.096 } },
          { name: "Braydon Hawthorne", min: 16, pts: 0, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -1.08, reb: -0.025, ast: -0.295, stl: 0.308, blk: 0.719, tpm: -0.671, fgImpact: -1.117, ftImpact: 0, to: 0.863 } },
          { name: "Justin McBride", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.08, reb: -0.376, ast: -0.812, stl: -0.675, blk: -0.486, tpm: -0.671, fgImpact: -0.745, ftImpact: 0, to: 0.863 } },
          { name: "Mason Williams", min: 33, pts: 16, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 12, ftm: 0, fta: 1, composite: 1.86, zScores: { pts: 1.243, reb: -0.376, ast: -0.295, stl: 1.291, blk: -0.486, tpm: 0.857, fgImpact: 1.253, ftImpact: -0.956, to: -0.672 } },
          { name: "Kam Williams", min: 34, pts: 16, reb: 8, ast: 2, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 4, fta: 4, composite: 9.26, zScores: { pts: 1.243, reb: 1.733, ast: 0.221, stl: 2.274, blk: 0.719, tpm: 0.857, fgImpact: -0.01, ftImpact: 1.361, to: 0.863 } }
        ]
      }
    }
    ]
  },
    "2026-11-28": {
    games: [
      {
      id: "401920536",
      line: "Louisville Cardinals 96 @ Creighton Bluejays 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: 96,
        players: [
          { name: "Alvaro Folgueiras", min: 20, pts: 1, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.87, zScores: { pts: -0.923, reb: 0.336, ast: 0.842, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: -0.555, to: -0.926 } },
          { name: "Flory Bidunga", min: 28, pts: 8, reb: 6, ast: 3, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 5.86, zScores: { pts: 0.148, reb: 1.045, ast: 0.842, stl: -0.67, blk: 4.279, tpm: -0.594, fgImpact: 0.899, ftImpact: 0.833, to: -0.926 } },
          { name: "Adrian Wooley", min: 33, pts: 19, reb: 6, ast: 5, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 9.3, zScores: { pts: 1.832, reb: 1.045, ast: 1.935, stl: 0.407, blk: -0.461, tpm: 2.703, fgImpact: 1.475, ftImpact: 0.417, to: -0.049 } },
          { name: "Karter Knox", min: 28, pts: 19, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 7.96, zScores: { pts: 1.832, reb: 0.69, ast: 1.388, stl: 0.407, blk: -0.461, tpm: 1.879, fgImpact: 2.273, ftImpact: 0, to: -0.049 } },
          { name: "Jackson Shelstad", min: 34, pts: 22, reb: 6, ast: 5, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 15, ftm: 1, fta: 1, composite: 8.14, zScores: { pts: 2.291, reb: 1.045, ast: 1.935, stl: 0.407, blk: -0.461, tpm: 3.527, fgImpact: 0.778, ftImpact: 0.417, to: -1.802 } },
          { name: "Boyuan Zhang", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "LJ Wells", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: -0.049 } },
          { name: "Obinna Ekezie Jr.", min: 14, pts: 7, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.96, zScores: { pts: -0.005, reb: 0.336, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: 0.151, ftImpact: 0, to: -0.926 } },
          { name: "Seth Trimble", min: 30, pts: 18, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 14, ftm: 5, fta: 6, composite: 4.9, zScores: { pts: 1.679, reb: -0.372, ast: 0.842, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -0.445, ftImpact: 1.111, to: 0.828 } }
        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 69,
        players: [
          { name: "Oswin Erhunmwunse", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Jackson McAndrew", min: 20, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.617, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Wes Enis", min: 29, pts: 12, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 5, fta: 5, composite: -0.31, zScores: { pts: 0.761, reb: -0.018, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -2.466, ftImpact: 2.083, to: -0.049 } },
          { name: "BJ Davis", min: 29, pts: 18, reb: 3, ast: 5, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 12, ftm: 8, fta: 9, composite: 4.4, zScores: { pts: 1.679, reb: -0.018, ast: 1.935, stl: 1.485, blk: 0.724, tpm: -0.594, fgImpact: -0.496, ftImpact: 2.361, to: -2.679 } },
          { name: "Austin Swartz", min: 21, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: -0.158, reb: -0.372, ast: 0.295, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.525, ftImpact: 0, to: 0.828 } },
          { name: "Trevon Carter-Givens", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Jasen Green", min: 16, pts: 5, reb: 2, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: 0.96, zScores: { pts: -0.311, reb: -0.372, ast: 0.295, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: -0.647, ftImpact: -0.555, to: 0.828 } },
          { name: "Isaac Traudt", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.617, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Fredrick King", min: 11, pts: 5, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.82, zScores: { pts: -0.311, reb: 0.336, ast: -0.799, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: 0.475, ftImpact: -0.555, to: -0.049 } },
          { name: "Katrelle Harmon", min: 23, pts: 4, reb: 0, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 4, composite: -5.62, zScores: { pts: -0.464, reb: -1.081, ast: -0.252, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -1.445, ftImpact: -1.11, to: -1.802 } },
          { name: "Brody Robinson", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Hudson Greer", min: 16, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 2.9, zScores: { pts: 0.607, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: 0.151, ftImpact: 0.833, to: 0.828 } },
          { name: "Kayden Edwards", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920890",
      line: "Siena Saints 89 @ Seton Hall Pirates 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIE", name: "Siena Saints", score: 89,
        players: [

        ]
      },
      home: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 92,
        players: [
          { name: "Terry Copeland Jr.", min: 16, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 3, composite: -3.79, zScores: { pts: -0.005, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.899, ftImpact: -1.526, to: -1.802 } },
          { name: "Mihailo Petrovic", min: 22, pts: 11, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 2.45, zScores: { pts: 0.607, reb: 0.69, ast: 1.388, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.95, ftImpact: -1.11, to: 0.828 } },
          { name: "Roddie Anderson", min: 28, pts: 21, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 14, ftm: 4, fta: 5, composite: 7.04, zScores: { pts: 2.138, reb: -0.372, ast: 0.295, stl: 2.562, blk: -0.461, tpm: 1.879, fgImpact: 0.353, ftImpact: 0.695, to: -0.049 } },
          { name: "Elijah Fisher", min: 28, pts: 14, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 5, composite: 3.27, zScores: { pts: 1.067, reb: 0.336, ast: -0.252, stl: 0.407, blk: 0.724, tpm: 0.23, fgImpact: 0.626, ftImpact: -0.693, to: 0.828 } },
          { name: "Simeon Wilcher", min: 22, pts: 12, reb: 7, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 5.89, zScores: { pts: 0.761, reb: 1.399, ast: 0.842, stl: 0.407, blk: 0.724, tpm: 1.055, fgImpact: 0.151, ftImpact: -0.277, to: 0.828 } },
          { name: "Ilay Dolinski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Mayar Wol", min: 4, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.158, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.849, ftImpact: 0, to: 0.828 } },
          { name: "Devin Williams", min: 22, pts: 2, reb: 3, ast: 2, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 2.57, zScores: { pts: -0.77, reb: -0.018, ast: 0.295, stl: 2.562, blk: 0.724, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: -0.049 } },
          { name: "Kareem Thomas", min: 10, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.69, zScores: { pts: -0.005, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.101, ftImpact: -0.555, to: 0.828 } },
          { name: "Trey Parker", min: 28, pts: 10, reb: 2, ast: 5, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 4.04, zScores: { pts: 0.454, reb: -0.372, ast: 1.935, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -0.172, ftImpact: 0.833, to: 0.828 } },
          { name: "Rodney Brown Jr.", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.076, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Del Jones", min: 10, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -0.77, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: -0.049 } }
        ]
      }
    },
      {
      id: "401920849",
      line: "St. Thomas Tommies 76 @ Princeton Tigers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STMN", name: "St. Thomas Tommies", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Princ", name: "Princeton Tigers", score: 77,
        players: [
          { name: "Jacob Huggins", min: 5, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -2.76, zScores: { pts: -0.617, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.323, ftImpact: 0.417, to: -0.049 } },
          { name: "Malik Abdullahi", min: 21, pts: 7, reb: 3, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 3, fta: 3, composite: 0.49, zScores: { pts: -0.005, reb: -0.018, ast: -0.799, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: -1.395, ftImpact: 1.25, to: -0.049 } },
          { name: "Christopher Kirkpatrick", min: 28, pts: 13, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: -2.01, zScores: { pts: 0.914, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.496, ftImpact: -0.138, to: -0.926 } },
          { name: "Jack Stanton", min: 38, pts: 9, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: 0.301, reb: -0.372, ast: 0.842, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: 0.151, ftImpact: 0, to: 0.828 } },
          { name: "Jackson Hicke", min: 37, pts: 21, reb: 8, ast: 10, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 12, ftm: 7, fta: 7, composite: 12.05, zScores: { pts: 2.138, reb: 1.753, ast: 4.669, stl: 1.485, blk: -0.461, tpm: 1.055, fgImpact: 0.303, ftImpact: 2.916, to: -1.802 } },
          { name: "Cash McSweeney", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -1.076, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "CJ Happy", min: 10, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.005, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.151, ftImpact: 0, to: -0.049 } },
          { name: "Jacob Hammond", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -0.617, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: 0, to: 0.828 } },
          { name: "Ethan Sabec", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Louis O'Keefe", min: 20, pts: 5, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 2, composite: -2.31, zScores: { pts: -0.311, reb: 1.045, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.647, ftImpact: -1.943, to: -0.926 } },
          { name: "Peyton Seals", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Landon Clark", min: 30, pts: 9, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.62, zScores: { pts: 0.301, reb: 1.045, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: -0.596, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401918961",
      line: "Elon Phoenix 72 @ NC State Wolfpack 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ELON", name: "Elon Phoenix", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 96,
        players: [
          { name: "Zymicah Wilkins", min: 23, pts: 11, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 0.79, zScores: { pts: 0.607, reb: -0.372, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.576, ftImpact: 0.278, to: -0.049 } },
          { name: "Ven-Allen Lubin", min: 29, pts: 14, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 7, composite: 2.7, zScores: { pts: 1.067, reb: 1.045, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.576, ftImpact: 0.14, to: -0.049 } },
          { name: "Preston Edmead", min: 32, pts: 14, reb: 1, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 5.04, zScores: { pts: 1.067, reb: -0.727, ast: 1.935, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: 1.748, ftImpact: -0.555, to: 0.828 } },
          { name: "Christian Hammond", min: 16, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -0.617, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.697, ftImpact: 0, to: -0.049 } },
          { name: "Paul McNeil Jr.", min: 34, pts: 31, reb: 4, ast: 5, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 12, ftm: 8, fta: 8, composite: 15.62, zScores: { pts: 3.669, reb: 0.336, ast: 1.935, stl: 1.485, blk: -0.461, tpm: 1.879, fgImpact: 3.496, ftImpact: 3.333, to: -0.049 } },
          { name: "Eemeli Yalaho", min: 13, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.617, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Kyle Evans", min: 15, pts: 12, reb: 7, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 4, composite: 5.49, zScores: { pts: 0.761, reb: 1.399, ast: -0.252, stl: -0.67, blk: 1.909, tpm: -0.594, fgImpact: 1.324, ftImpact: 1.666, to: -0.049 } },
          { name: "Comeh Emuobor", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Darius Adams", min: 14, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 0.09, zScores: { pts: 0.148, reb: 0.69, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: -0.277, to: -0.049 } },
          { name: "Kingston Whitty", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: -0.049 } },
          { name: "R.J. Keene II", min: 15, pts: 0, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.28, zScores: { pts: -1.076, reb: 0.336, ast: 0.842, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401927389",
      line: "Robert Morris Colonials 60 @ Northern Iowa Panthers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RMU", name: "Robert Morris Colonials", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 71,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 33, pts: 14, reb: 4, ast: 4, stl: 0, blk: 3, to: 6, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 2.73, zScores: { pts: 1.067, reb: 0.336, ast: 1.388, stl: -0.67, blk: 3.094, tpm: 1.879, fgImpact: 0.626, ftImpact: -0.555, to: -4.432 } },
          { name: "Ian Smikle", min: 15, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.77, reb: -0.372, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: -0.926 } },
          { name: "Geon Hutchins", min: 30, pts: 11, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 1, composite: 0.94, zScores: { pts: 0.607, reb: 1.045, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.496, ftImpact: -0.971, to: 0.828 } },
          { name: "Carson Vis", min: 34, pts: 15, reb: 6, ast: 5, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 16, ftm: 2, fta: 2, composite: 5.25, zScores: { pts: 1.22, reb: 1.045, ast: 1.935, stl: 2.562, blk: -0.461, tpm: 0.23, fgImpact: -1.193, ftImpact: 0.833, to: -0.926 } },
          { name: "Greyson Uelmen", min: 31, pts: 15, reb: 6, ast: 5, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 6, fta: 8, composite: 7.61, zScores: { pts: 1.22, reb: 1.045, ast: 1.935, stl: 2.562, blk: -0.461, tpm: 0.23, fgImpact: 0.576, ftImpact: 0.557, to: -0.049 } },
          { name: "Will Gerdes", min: 9, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.158, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: 0, to: 0.828 } },
          { name: "Jules Isebaert", min: 12, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.076, reb: -0.727, ast: 0.295, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: -1.802 } },
          { name: "Jalen Wilson", min: 23, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.158, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.151, ftImpact: 0, to: -0.926 } },
          { name: "Levi Valdo", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: -0.049 } },
          { name: "Redek Born", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401927379",
      line: "IU Columbus Crimson Pride 41 @ Indiana State Sycamores 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IUC", name: "IU Columbus Crimson Pride", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 91,
        players: [
          { name: "Alessio Calamita", min: 14, pts: 12, reb: 7, ast: 2, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 8.41, zScores: { pts: 0.761, reb: 1.399, ast: 0.295, stl: 3.639, blk: -0.461, tpm: -0.594, fgImpact: 2.546, ftImpact: 0, to: 0.828 } },
          { name: "Jackson Cooper", min: 16, pts: 6, reb: 5, ast: 5, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.28, zScores: { pts: -0.158, reb: 0.69, ast: 1.935, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.525, ftImpact: 0, to: 0.828 } },
          { name: "Duce Paschal", min: 13, pts: 10, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -1.34, zScores: { pts: 0.454, reb: -0.372, ast: -0.252, stl: 0.407, blk: 0.724, tpm: 0.23, fgImpact: -0.172, ftImpact: -0.555, to: -1.802 } },
          { name: "Maguire Mitchell", min: 20, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: 0.301, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: 0.151, ftImpact: 0, to: 0.828 } },
          { name: "Karmani Gregory", min: 19, pts: 8, reb: 0, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.148, reb: -1.081, ast: 0.842, stl: -0.67, blk: 0.724, tpm: 1.055, fgImpact: 0.525, ftImpact: 0, to: 0.828 } },
          { name: "Kade Speckman", min: 17, pts: 4, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -0.35, zScores: { pts: -0.464, reb: 1.753, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: -1.11, to: -0.049 } },
          { name: "Kingston Land", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.464, reb: -0.727, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.849, ftImpact: 0, to: 0.828 } },
          { name: "Aleksa Vlajic", min: 10, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.59, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: -0.555, to: 0.828 } },
          { name: "Ian Thomas", min: 17, pts: 0, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -1.076, reb: -0.372, ast: 1.388, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: -0.926 } },
          { name: "DeShawn Denson II", min: 8, pts: 6, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: -0.158, reb: -1.081, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Martin Kaupanger", min: 14, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -2.52, zScores: { pts: -0.617, reb: -0.018, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.697, ftImpact: -1.943, to: 0.828 } },
          { name: "Meechie White", min: 13, pts: 5, reb: 0, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -0.311, reb: -1.081, ast: 1.935, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: 0, to: -0.926 } },
          { name: "EJ McQuillan", min: 9, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: -0.311, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: 0, to: 0.828 } },
          { name: "EJ Hazelett III", min: 6, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.464, reb: -1.081, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.273, ftImpact: 0, to: 0.828 } },
          { name: "Chance Puryear", min: 16, pts: 11, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.09, zScores: { pts: 0.607, reb: 1.399, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.576, ftImpact: 0.833, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920310",
      line: "Alcorn State Braves 77 @ Georgia Tech Yellow Jackets 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 97,
        players: [
          { name: "Moustapha Diop", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.77, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: -0.926 } },
          { name: "Cole Kirouac", min: 16, pts: 4, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -0.31, zScores: { pts: -0.464, reb: 1.045, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.475, ftImpact: -1.943, to: 0.828 } },
          { name: "Nasir Whitlock", min: 17, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 4.02, zScores: { pts: 0.301, reb: -0.018, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 0.525, ftImpact: 0.833, to: 0.828 } },
          { name: "Kaiden Bailey", min: 19, pts: 12, reb: 4, ast: 6, stl: 2, blk: 1, to: 5, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 3, composite: 0.81, zScores: { pts: 0.761, reb: 0.336, ast: 2.482, stl: 1.485, blk: 0.724, tpm: 0.23, fgImpact: -0.122, ftImpact: -1.526, to: -3.556 } },
          { name: "Kam Craft", min: 28, pts: 21, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 7, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 5.48, zScores: { pts: 2.138, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 5.176, fgImpact: 0.727, ftImpact: 0, to: -1.802 } },
          { name: "Ilja Kurucs", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 5, composite: -5.07, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: -2.081, to: -0.049 } },
          { name: "Victor Valdes", min: 12, pts: 2, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -0.77, reb: -0.018, ast: 0.842, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: -1.802 } },
          { name: "Tylis Jordan", min: 24, pts: 16, reb: 9, ast: 3, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 12, ftm: 6, fta: 10, composite: 4.86, zScores: { pts: 1.373, reb: 2.107, ast: 0.842, stl: 1.485, blk: 0.724, tpm: 1.055, fgImpact: -1.294, ftImpact: -1.386, to: -0.049 } },
          { name: "Jackson Fields", min: 21, pts: 9, reb: 10, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 4, fta: 5, composite: 2.11, zScores: { pts: 0.301, reb: 2.462, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -1.769, ftImpact: 0.695, to: -0.049 } },
          { name: "Jackson McVey", min: 8, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -1.076, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Cody Cross", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.84, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: -1.943, to: 0.828 } },
          { name: "Haiden Harper", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.98, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: 0, to: 0.828 } },
          { name: "Courtland Muldrew", min: 14, pts: 2, reb: 2, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.77, reb: -0.372, ast: 1.388, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -1.071, ftImpact: 0, to: -0.049 } },
          { name: "Kayden Allen", min: 18, pts: 16, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 9, ftm: 1, fta: 2, composite: 0.94, zScores: { pts: 1.373, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 2.223, ftImpact: -0.555, to: -0.926 } }
        ]
      }
    },
      {
      id: "401926757",
      line: "Lehigh Mountain Hawks 82 @ Pepperdine Waves 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LEH", name: "Lehigh Mountain Hawks", score: 82,
        players: [

        ]
      },
      home: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 88,
        players: [
          { name: "Petar Majstorovic", min: 30, pts: 18, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 5.01, zScores: { pts: 1.679, reb: 0.336, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 3.072, ftImpact: 0, to: 0.828 } },
          { name: "Anthony Robinson", min: 28, pts: 24, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 12, fta: 14, composite: 9.64, zScores: { pts: 2.597, reb: 2.107, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 2.172, ftImpact: 3.056, to: -0.049 } },
          { name: "Evan Haywood", min: 31, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 12, ftm: 0, fta: 0, composite: -6.01, zScores: { pts: -0.311, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -2.89, ftImpact: 0, to: -0.926 } },
          { name: "Jahari Williamson", min: 32, pts: 17, reb: 0, ast: 2, stl: 5, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 11.56, zScores: { pts: 1.526, reb: -1.081, ast: 0.295, stl: 4.717, blk: -0.461, tpm: 3.527, fgImpact: 1.374, ftImpact: 0.833, to: 0.828 } },
          { name: "Will McClendon", min: 25, pts: 9, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 6, fta: 8, composite: 1.32, zScores: { pts: 0.301, reb: 0.69, ast: 0.842, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: 0.557, to: -0.926 } },
          { name: "Oliver Kanden", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.617, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Alex Constanza", min: 19, pts: 5, reb: 5, ast: 3, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -0.78, zScores: { pts: -0.311, reb: 0.69, ast: 0.842, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -0.273, ftImpact: 0.417, to: -2.679 } },
          { name: "Dontae Russo-Nance", min: 24, pts: 7, reb: 2, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: -0.005, reb: -0.372, ast: 1.388, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.525, ftImpact: 0, to: -0.926 } },
          { name: "Anto Balian", min: 4, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -1.076, reb: -0.727, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401922224",
      line: "North Florida Ospreys 93 @ Columbia Lions 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNF", name: "North Florida Ospreys", score: 93,
        players: [

        ]
      },
      home: {
        abbr: "Colum", name: "Columbia Lions", score: 89,
        players: [
          { name: "Connor Igoe", min: 31, pts: 12, reb: 10, ast: 7, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 2, fta: 4, composite: 1.62, zScores: { pts: 0.761, reb: 2.462, ast: 3.029, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.869, ftImpact: -1.11, to: -0.926 } },
          { name: "Mason Ritter", min: 35, pts: 12, reb: 13, ast: 2, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 8.66, zScores: { pts: 0.761, reb: 3.524, ast: 0.295, stl: -0.67, blk: 3.094, tpm: -0.594, fgImpact: 1.424, ftImpact: 0, to: 0.828 } },
          { name: "Michael Madueme", min: 14, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.77, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.071, ftImpact: 0, to: 0.828 } },
          { name: "Josh Pratt", min: 22, pts: 13, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 14, ftm: 2, fta: 3, composite: -0.64, zScores: { pts: 0.914, reb: -0.372, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -1.243, ftImpact: -0.138, to: 0.828 } },
          { name: "Gerard O'Keefe", min: 36, pts: 22, reb: 3, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 8, fga: 18, ftm: 4, fta: 4, composite: 4.6, zScores: { pts: 2.291, reb: -0.018, ast: -0.252, stl: 0.407, blk: 0.724, tpm: 1.055, fgImpact: -0.344, ftImpact: 1.666, to: -0.926 } },
          { name: "Douglas Langford", min: 11, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -2.61, zScores: { pts: -0.617, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0.278, to: 0.828 } },
          { name: "Trae Nunn", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Gabe Hornberger", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Hampton Sanders", min: 27, pts: 12, reb: 2, ast: 5, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: 4.39, zScores: { pts: 0.761, reb: -0.372, ast: 1.935, stl: 1.485, blk: -0.461, tpm: 1.055, fgImpact: -1.668, ftImpact: 0.833, to: 0.828 } },
          { name: "Josiah Cunningham", min: 21, pts: 13, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 1.89, zScores: { pts: 0.914, reb: -0.372, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: 1.748, ftImpact: -0.555, to: -0.049 } }
        ]
      }
    },
      {
      id: "401920728",
      line: "Prairie View A&M Panthers 47 @ Iowa Hawkeyes 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 88,
        players: [
          { name: "Cooper Koch", min: 28, pts: 13, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 2.43, zScores: { pts: 0.914, reb: 2.107, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: -0.496, ftImpact: 0, to: -0.049 } },
          { name: "Trevin Jirak", min: 19, pts: 6, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 6, composite: -0.79, zScores: { pts: -0.158, reb: -0.018, ast: 1.388, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: -0.277, to: -0.049 } },
          { name: "Tate Sage", min: 23, pts: 14, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 6.38, zScores: { pts: 1.067, reb: 0.69, ast: 1.388, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 1.748, ftImpact: 0.278, to: -0.049 } },
          { name: "Isaia Howard", min: 22, pts: 6, reb: 2, ast: 6, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.43, zScores: { pts: -0.158, reb: -0.372, ast: 2.482, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: 0, to: -0.926 } },
          { name: "Kael Combs", min: 19, pts: 5, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: -0.311, reb: -0.727, ast: 0.842, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.849, ftImpact: 0, to: 0.828 } },
          { name: "Trey Thompson", min: 9, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -1.05, zScores: { pts: -0.464, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 1.666, to: 0.828 } },
          { name: "Joey Matteoni", min: 8, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.18, zScores: { pts: -0.464, reb: -0.372, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0.833, to: 0.828 } },
          { name: "Cam Manyawu", min: 10, pts: 19, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 8, ftm: 3, fta: 3, composite: 6.53, zScores: { pts: 1.832, reb: 1.753, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 3.395, ftImpact: 1.25, to: 0.828 } },
          { name: "Jaidyn Coon", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.24, zScores: { pts: -0.158, reb: -0.372, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.849, ftImpact: 0.833, to: -0.049 } },
          { name: "Ty'Reek Coleman", min: 18, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -3.58, zScores: { pts: -0.158, reb: 0.336, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.273, ftImpact: -1.11, to: -0.926 } },
          { name: "Peyton McCollum", min: 17, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -6.04, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.445, ftImpact: 0, to: -0.926 } },
          { name: "Ethan Harris", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: -0.617, reb: -0.727, ast: -0.252, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Jacob Koch", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920077",
      line: "Marist Red Foxes 42 @ George Mason Patriots 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MRST", name: "Marist Red Foxes", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 75,
        players: [
          { name: "Emmanuel Kanga", min: 14, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -4.82, zScores: { pts: -0.77, reb: 0.69, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.323, ftImpact: -0.971, to: -0.926 } },
          { name: "Efeosa Oliogu-Elabor", min: 19, pts: 7, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.84, zScores: { pts: -0.005, reb: -0.372, ast: -0.799, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 0.101, ftImpact: 0.833, to: 0.828 } },
          { name: "Makhai Valentine", min: 22, pts: 5, reb: 2, ast: 0, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.4, zScores: { pts: -0.311, reb: -0.372, ast: -0.799, stl: 2.562, blk: -0.461, tpm: 0.23, fgImpact: -0.273, ftImpact: 0, to: 0.828 } },
          { name: "Baraka Okojie", min: 24, pts: 15, reb: 4, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 3, fta: 5, composite: 4.45, zScores: { pts: 1.22, reb: 0.336, ast: 2.482, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 1.798, ftImpact: -0.693, to: -0.049 } },
          { name: "Brayden O'Connor", min: 27, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 0.3, zScores: { pts: 0.914, reb: -0.727, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.95, ftImpact: 0.695, to: -0.926 } },
          { name: "Bryton Barrett", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Emmett Adair", min: 6, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.11, zScores: { pts: -0.158, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.849, ftImpact: -0.555, to: 0.828 } },
          { name: "Ryan-Preston Mendy", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Shane Pendergrass", min: 12, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.12, zScores: { pts: -0.005, reb: -0.018, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.101, ftImpact: 0.833, to: 0.828 } },
          { name: "Michael Marcus Jr.", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -5.89, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.323, ftImpact: -0.971, to: -0.926 } },
          { name: "Elijah Jones", min: 19, pts: 5, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.06, zScores: { pts: -0.311, reb: 0.336, ast: -0.252, stl: 0.407, blk: 0.724, tpm: 0.23, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "James Nnaji", min: 10, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -2.3, zScores: { pts: -0.158, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.849, ftImpact: 0.833, to: -0.926 } },
          { name: "Lilian Marville", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -3.14, zScores: { pts: -0.617, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0.278, to: 0.828 } },
          { name: "Peyton Miller", min: 5, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.21, zScores: { pts: -0.77, reb: -1.081, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: 0.833, to: 0.828 } },
          { name: "Malik Presley", min: 16, pts: 2, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: -0.049 } }
        ]
      }
    },
      {
      id: "401919736",
      line: "Chicago State Cougars 57 @ Bradley Braves 49 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 49,
        players: [
          { name: "Ben Thornbrue", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.73, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0.833, to: 0.828 } },
          { name: "Xander Alarie", min: 26, pts: 6, reb: 10, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: 0.52, zScores: { pts: -0.158, reb: 2.462, ast: -0.799, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: -0.596, ftImpact: -0.971, to: -0.926 } },
          { name: "Max Gaspa", min: 31, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: -0.617, reb: -0.372, ast: 1.388, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -1.071, ftImpact: 0, to: -0.049 } },
          { name: "Timoty van der Knaap", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: 1.909, tpm: -0.594, fgImpact: -1.122, ftImpact: 0, to: -0.926 } },
          { name: "Trevon Payton", min: 34, pts: 6, reb: 2, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.158, reb: -0.372, ast: 0.842, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: -2.143, ftImpact: 0, to: -2.679 } },
          { name: "Josh Ibukunoluwa", min: 24, pts: 14, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 5.68, zScores: { pts: 1.067, reb: 0.69, ast: 0.295, stl: 0.407, blk: 0.724, tpm: 1.879, fgImpact: 0.252, ftImpact: 0.417, to: -0.049 } },
          { name: "Noah Williams", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.77, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Gustavo Guimaraes", min: 12, pts: 0, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -2.29, zScores: { pts: -1.076, reb: 0.336, ast: -0.799, stl: -0.67, blk: 1.909, tpm: -0.594, fgImpact: -0.374, ftImpact: -0.971, to: -0.049 } },
          { name: "Kyle Grill", min: 25, pts: 11, reb: 5, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -1.56, zScores: { pts: 0.607, reb: 0.69, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -0.172, ftImpact: -0.555, to: -1.802 } },
          { name: "Jackson Seastrunk", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: -0.049 } },
          { name: "Gus Rugaard", min: 13, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.311, reb: -0.372, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: 0, to: -0.049 } }
        ]
      }
    },
      {
      id: "401911202",
      line: "Fordham Rams 63 @ Harvard Crimson 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ford", name: "Fordham Rams", score: 63,
        players: [
          { name: "Roor Akhuar", min: 22, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 2, composite: -5.31, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: -1.496, ftImpact: -1.943, to: -0.049 } },
          { name: "Abass Bodija", min: 22, pts: 8, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.98, zScores: { pts: 0.148, reb: 0.69, ast: -0.252, stl: 1.485, blk: 0.724, tpm: -0.594, fgImpact: 0.95, ftImpact: 0, to: 0.828 } },
          { name: "Jack Whitbourn", min: 26, pts: 4, reb: 11, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.464, reb: 2.816, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.647, ftImpact: 0, to: -0.049 } },
          { name: "Lateef Patrick Jr.", min: 31, pts: 33, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 7, fgm: 10, fga: 21, ftm: 6, fta: 8, composite: 9.44, zScores: { pts: 3.975, reb: -0.372, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 5.176, fgImpact: 0.131, ftImpact: 0.557, to: 0.828 } },
          { name: "Amir Lindsey", min: 25, pts: 7, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -0.005, reb: -1.081, ast: -0.252, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -2.466, ftImpact: 0, to: -0.049 } },
          { name: "Akira Jacobs", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Rikus Schulte", min: 17, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -2.31, zScores: { pts: -1.076, reb: 0.336, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: -0.971, to: 0.828 } },
          { name: "Kelvin Odih", min: 15, pts: 6, reb: 6, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.99, zScores: { pts: -0.158, reb: 1.045, ast: -0.252, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: 0, to: -0.049 } },
          { name: "Hassan Koureissi", min: 21, pts: 4, reb: 3, ast: 4, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.96, zScores: { pts: -0.464, reb: -0.018, ast: 1.388, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: -1.802 } },
          { name: "Desmond Bellot Jr.", min: 7, pts: 1, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.74, zScores: { pts: -0.923, reb: -1.081, ast: -0.799, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -0.748, ftImpact: -0.555, to: 0.828 } }
        ]
      },
      home: {
        abbr: "Harv", name: "Harvard Crimson", score: 60,
        players: [
          { name: "Luca Ace-Nasteski", min: 22, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 1, composite: -1.55, zScores: { pts: -0.158, reb: 0.336, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 1.273, ftImpact: -0.971, to: -0.049 } },
          { name: "Thomas Batties II", min: 38, pts: 11, reb: 5, ast: 1, stl: 2, blk: 4, to: 1, tpm: 3, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 7.35, zScores: { pts: 0.607, reb: 0.69, ast: -0.252, stl: 1.485, blk: 4.279, tpm: 1.879, fgImpact: -1.294, ftImpact: 0, to: -0.049 } },
          { name: "Tey Barbour", min: 24, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: 0.301, reb: 0.69, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 1.879, fgImpact: 0.525, ftImpact: 0, to: -1.802 } },
          { name: "Ben Eisendrath", min: 33, pts: 7, reb: 3, ast: 9, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 3.03, zScores: { pts: -0.005, reb: -0.018, ast: 4.122, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.273, ftImpact: 0.833, to: -1.802 } },
          { name: "Robert Hinton", min: 33, pts: 10, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 14, ftm: 0, fta: 1, composite: -0.6, zScores: { pts: 0.454, reb: 1.045, ast: 0.842, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: -2.042, ftImpact: -0.971, to: -0.926 } },
          { name: "Kenan Parrish", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.77, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Julian Adigun", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Brandon Burrell", min: 6, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.617, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.424, ftImpact: 0, to: -0.049 } },
          { name: "Jason Singleton", min: 26, pts: 10, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: 0.454, reb: 1.399, ast: 1.388, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.496, ftImpact: 0, to: -0.049 } },
          { name: "Xavier Nesbitt", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401928848",
      line: "Toledo Rockets 64 @ Valparaiso Beacons 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOL", name: "Toledo Rockets", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 74,
        players: [
          { name: "Carter Hopoi", min: 30, pts: 7, reb: 10, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 2.15, zScores: { pts: -0.005, reb: 2.462, ast: 0.295, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.223, ftImpact: -0.555, to: 0.828 } },
          { name: "JT Pettigrew", min: 29, pts: 8, reb: 10, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 6, fta: 8, composite: -0.7, zScores: { pts: 0.148, reb: 2.462, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -1.819, ftImpact: 0.557, to: -1.802 } },
          { name: "Terron Garrett", min: 31, pts: 12, reb: 2, ast: 1, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 1, fta: 5, composite: -1.05, zScores: { pts: 0.761, reb: -0.372, ast: -0.252, stl: 0.407, blk: 0.724, tpm: 1.879, fgImpact: 0.202, ftImpact: -3.469, to: -0.926 } },
          { name: "Rakim Chaney", min: 37, pts: 21, reb: 1, ast: 2, stl: 4, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 17, ftm: 4, fta: 4, composite: 9.67, zScores: { pts: 2.138, reb: -0.727, ast: 0.295, stl: 3.639, blk: 0.724, tpm: 1.879, fgImpact: -0.769, ftImpact: 1.666, to: 0.828 } },
          { name: "Justus McNair", min: 23, pts: 11, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: -1, zScores: { pts: 0.607, reb: 0.336, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: -0.223, ftImpact: -0.277, to: -0.926 } },
          { name: "Hudson Scroggins", min: 14, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 1.26, zScores: { pts: -0.005, reb: 0.69, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: 1.25, to: 0.828 } },
          { name: "Kobe Walker", min: 7, pts: 2, reb: 1, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: 0.56, zScores: { pts: -0.77, reb: -0.727, ast: -0.252, stl: -0.67, blk: 1.909, tpm: -0.594, fgImpact: 0, ftImpact: 0.833, to: 0.828 } },
          { name: "Rajan Roberts", min: 19, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 6, composite: -5.15, zScores: { pts: -0.158, reb: -0.727, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -1.071, ftImpact: -1.665, to: -0.926 } },
          { name: "Bruno Alocen", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401926229",
      line: "Denver Pioneers 54 @ New Mexico State Aggies 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 54,
        players: [
          { name: "Oskar Stumer", min: 20, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.77, reb: 0.69, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.071, ftImpact: 0, to: 0.828 } },
          { name: "Harry Bates", min: 28, pts: 2, reb: 6, ast: 1, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.77, reb: 1.045, ast: -0.252, stl: 2.562, blk: 0.724, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: -0.926 } },
          { name: "Shaun Wysocki", min: 31, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.33, zScores: { pts: -0.311, reb: 0.336, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: -0.555, to: -0.926 } },
          { name: "Carson Johnson", min: 35, pts: 17, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 13, ftm: 6, fta: 6, composite: 4.04, zScores: { pts: 1.526, reb: -0.372, ast: -0.799, stl: 1.485, blk: -0.461, tpm: 1.879, fgImpact: -1.668, ftImpact: 2.499, to: -0.049 } },
          { name: "Kam Martin", min: 21, pts: 6, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 6, composite: -3.08, zScores: { pts: -0.158, reb: -0.018, ast: -0.799, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -1.445, ftImpact: -0.277, to: -0.926 } },
          { name: "Charlie Dimmock", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jordan Rogers", min: 12, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.076, reb: -1.081, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Spencer Mahoney", min: 11, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -5.49, zScores: { pts: -0.617, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -1.071, ftImpact: -0.971, to: -0.049 } },
          { name: "Baba Mbengue", min: 6, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.26, zScores: { pts: -0.464, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.424, ftImpact: 0.833, to: 0.828 } },
          { name: "Will Kirsch", min: 2, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.617, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.424, ftImpact: 0, to: -0.049 } },
          { name: "Jaelen Nelson", min: 11, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -2.88, zScores: { pts: -0.158, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: 0.833, to: -0.049 } },
          { name: "CJ Hyland", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.11, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0.833, to: 0.828 } },
          { name: "Logan Threatt", min: 15, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 7, ftm: 4, fta: 4, composite: -5.59, zScores: { pts: -0.464, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -2.617, ftImpact: 1.666, to: -0.926 } }
        ]
      },
      home: {
        abbr: "NMSU", name: "New Mexico State Aggies", score: 65,
        players: [

        ]
      }
    },
      {
      id: "401924913",
      line: "UT Rio Grande Valley Vaqueros 76 @ UNLV Rebels 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RGV", name: "UT Rio Grande Valley Vaqueros", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: 99,
        players: [
          { name: "Tyrin Jones", min: 26, pts: 12, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 3.53, zScores: { pts: 0.761, reb: 0.69, ast: 0.842, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 1, ftImpact: -0.138, to: -0.049 } },
          { name: "Jeremy Foumena", min: 10, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.08, zScores: { pts: -0.464, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0.833, to: 0.828 } },
          { name: "Cam Miles", min: 29, pts: 12, reb: 3, ast: 7, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 8.15, zScores: { pts: 0.761, reb: -0.018, ast: 3.029, stl: 1.485, blk: -0.461, tpm: 2.703, fgImpact: -0.172, ftImpact: 0, to: 0.828 } },
          { name: "Dontrez Williams", min: 20, pts: 15, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: 1.22, reb: -0.727, ast: 0.295, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: 1.101, ftImpact: 0, to: -0.926 } },
          { name: "Sebastian Mack", min: 18, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.22, zScores: { pts: -0.005, reb: -0.727, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.647, ftImpact: 0.833, to: -0.049 } },
          { name: "Moustapha Loum", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Jackson Kiss", min: 14, pts: 4, reb: 3, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.67, zScores: { pts: -0.464, reb: -0.018, ast: 1.388, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: 0.828 } },
          { name: "Tyler Harris", min: 22, pts: 20, reb: 8, ast: 2, stl: 3, blk: 1, to: 1, tpm: 5, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 12.5, zScores: { pts: 1.985, reb: 1.753, ast: 0.295, stl: 2.562, blk: 0.724, tpm: 3.527, fgImpact: 1.424, ftImpact: 0.278, to: -0.049 } },
          { name: "MJ Thomas", min: 18, pts: 13, reb: 7, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 5.45, zScores: { pts: 0.914, reb: 1.399, ast: -0.252, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 1.748, ftImpact: 0.278, to: 0.828 } },
          { name: "Jalen Cunningham", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Issac Williamson", min: 22, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.158, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.101, ftImpact: 0, to: -0.926 } },
          { name: "Kota Suttle Jr.", min: 5, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Terrance Ford Jr.", min: 11, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.076, reb: -1.081, ast: 0.842, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: 0, to: -0.049 } }
        ]
      }
    },
      {
      id: "401911312",
      line: "Brown Bears 72 @ Air Force Falcons 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brown", name: "Brown Bears", score: 72,
        players: [
          { name: "N'famara Dabo", min: 28, pts: 8, reb: 11, ast: 0, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: -0.19, zScores: { pts: 0.148, reb: 2.816, ast: -0.799, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 0.899, ftImpact: -1.11, to: -2.679 } },
          { name: "Timmy Bollin", min: 16, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 3, composite: -4.15, zScores: { pts: -0.005, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.223, ftImpact: -1.526, to: -0.049 } },
          { name: "Brady Loughlin", min: 26, pts: 15, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 6.03, zScores: { pts: 1.22, reb: 1.045, ast: 0.842, stl: 0.407, blk: -0.461, tpm: 3.527, fgImpact: -0.496, ftImpact: 0, to: -0.049 } },
          { name: "Isaiah Langham", min: 21, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -0.158, reb: -0.372, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.223, ftImpact: 0, to: -0.926 } },
          { name: "Jeremiah Jenkins", min: 34, pts: 2, reb: 1, ast: 12, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: 2.45, zScores: { pts: -0.77, reb: -0.727, ast: 5.763, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: -2.193, ftImpact: 0, to: -0.049 } },
          { name: "Wyatt DeGraaf", min: 12, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.076, reb: -0.372, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: -0.926 } },
          { name: "Kenneth Francis Jr.", min: 2, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: -1.72, zScores: { pts: -0.158, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.849, ftImpact: 0.417, to: -0.049 } },
          { name: "Ray Cuevas", min: 21, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 2, composite: -6.36, zScores: { pts: -1.076, reb: -0.018, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -1.496, ftImpact: -1.943, to: -0.926 } },
          { name: "Adrian Uchidiuno", min: 11, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.311, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.647, ftImpact: 0, to: 0.828 } },
          { name: "Luke Paragon", min: 23, pts: 21, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 7, fta: 8, composite: 6.86, zScores: { pts: 2.138, reb: -0.727, ast: -0.799, stl: 1.485, blk: -0.461, tpm: 2.703, fgImpact: 0.626, ftImpact: 1.945, to: -0.049 } },
          { name: "Malcolm Wrisby-Jefferson", min: 6, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.77, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } }
        ]
      },
      home: {
        abbr: "AF", name: "Air Force Falcons", score: 83,
        players: [
          { name: "Lucas Hobin", min: 26, pts: 11, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 0.93, zScores: { pts: 0.607, reb: 1.753, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -1.344, ftImpact: 1.666, to: -0.049 } },
          { name: "Caleb Walker", min: 37, pts: 19, reb: 15, ast: 2, stl: 2, blk: 3, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 7, fta: 13, composite: 8.81, zScores: { pts: 1.832, reb: 4.233, ast: 0.295, stl: 1.485, blk: 3.094, tpm: -0.594, fgImpact: 1.424, ftImpact: -2.913, to: -0.049 } },
          { name: "Grant Best", min: 32, pts: 9, reb: 6, ast: 5, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 5, fta: 6, composite: 4.28, zScores: { pts: 0.301, reb: 1.045, ast: 1.935, stl: 3.639, blk: -0.461, tpm: -0.594, fgImpact: -1.769, ftImpact: 1.111, to: -0.926 } },
          { name: "Justin Hinds", min: 20, pts: 4, reb: 2, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -4.85, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: -1.943, to: -1.802 } },
          { name: "Kam Sanders", min: 33, pts: 31, reb: 6, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 11, fga: 20, ftm: 9, fta: 11, composite: 7.4, zScores: { pts: 3.669, reb: 1.045, ast: 0.842, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 1.303, ftImpact: 1.806, to: -1.802 } },
          { name: "Brendan Martin", min: 10, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.44, zScores: { pts: -0.923, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: -0.555, to: -0.049 } },
          { name: "Keaton Frisch", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Kolby Gilles", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Josh Gatete", min: 23, pts: 8, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.46, zScores: { pts: 0.148, reb: -0.727, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 1.055, fgImpact: 0.899, ftImpact: 0, to: 0.828 } },
          { name: "Ethan Greenberg", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Elliott Taite", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401929172",
      line: "North Texas Mean Green 71 @ Boise State Broncos 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "N TX", name: "North Texas Mean Green", score: 71,
        players: [
          { name: "Ousmane Ndour", min: 14, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.77, reb: -0.018, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: -0.926 } },
          { name: "Reece Robinson", min: 14, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.39, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.496, ftImpact: 0, to: -0.926 } },
          { name: "Je'Shawn Stevenson", min: 35, pts: 16, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 6, fta: 7, composite: -0.54, zScores: { pts: 1.373, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.496, ftImpact: 1.528, to: -0.049 } },
          { name: "Amar Amkou", min: 14, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.311, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: 0, to: -0.049 } },
          { name: "Cash Chavis", min: 26, pts: 7, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -2.42, zScores: { pts: -0.005, reb: -1.081, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.101, ftImpact: 0.278, to: -0.926 } },
          { name: "Filip Kalajzic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } },
          { name: "TJ Crumble", min: 18, pts: 10, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.91, zScores: { pts: 0.454, reb: -0.018, ast: 0.842, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.576, ftImpact: 0.833, to: -0.049 } },
          { name: "Braylon Barnes", min: 11, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.617, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Aeneas Alexander", min: 24, pts: 20, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 7, fta: 8, composite: 5.34, zScores: { pts: 1.985, reb: 2.107, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 1.051, ftImpact: 1.945, to: -0.049 } },
          { name: "EJ Horton", min: 14, pts: 4, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.49, zScores: { pts: -0.464, reb: -0.727, ast: 0.842, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.323, ftImpact: 0.833, to: -0.926 } },
          { name: "Marcus Zelee", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Cole Franklin", min: 19, pts: 4, reb: 0, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.22, zScores: { pts: -0.464, reb: -1.081, ast: 0.295, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: -0.647, ftImpact: 0, to: -0.049 } }
        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 84,
        players: [
          { name: "Dovydas Butka", min: 35, pts: 17, reb: 11, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 7, fta: 9, composite: 7.38, zScores: { pts: 1.526, reb: 2.816, ast: 0.842, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 2.122, ftImpact: 0.973, to: 0.828 } },
          { name: "Spencer Ahrens", min: 32, pts: 20, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 6.76, zScores: { pts: 1.985, reb: 1.753, ast: -0.799, stl: 0.407, blk: 0.724, tpm: 1.055, fgImpact: -0.819, ftImpact: 2.499, to: -0.049 } },
          { name: "Pearson Carmichael", min: 22, pts: 6, reb: 1, ast: 1, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.158, reb: -0.727, ast: -0.252, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.151, ftImpact: 0, to: -2.679 } },
          { name: "Aginaldo Neto", min: 27, pts: 3, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 1, composite: -2.79, zScores: { pts: -0.617, reb: -0.018, ast: 1.388, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -1.819, ftImpact: -0.971, to: -0.926 } },
          { name: "Damari Wheeler-Thomas", min: 36, pts: 19, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 17, ftm: 9, fta: 11, composite: 2.14, zScores: { pts: 1.832, reb: -0.372, ast: 1.935, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -2.365, ftImpact: 1.806, to: -0.049 } },
          { name: "Jerquarius Stanback", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ethan Lathan", min: 5, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.51, zScores: { pts: -1.076, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: -0.971, to: 0.828 } },
          { name: "Julian Bowie", min: 23, pts: 16, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 4.95, zScores: { pts: 1.373, reb: -0.372, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 2.703, fgImpact: 1.051, ftImpact: 0, to: -0.049 } },
          { name: "Rayzhon Bergersen", min: 17, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.617, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.697, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920436",
      line: "San José State Spartans 81 @ Utah Valley Wolverines 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SJSU", name: "San José State Spartans", score: 81,
        players: [
          { name: "KJ Martin Jr.", min: 23, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.464, reb: 0.336, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.021, ftImpact: 0, to: 0.828 } },
          { name: "Robert Vaihola", min: 22, pts: 9, reb: 8, ast: 4, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 3.89, zScores: { pts: 0.301, reb: 1.753, ast: 1.388, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: 0.202, ftImpact: -0.555, to: -0.926 } },
          { name: "Joey Chammaa", min: 33, pts: 17, reb: 3, ast: 3, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 4.01, zScores: { pts: 1.526, reb: -0.018, ast: 0.842, stl: 1.485, blk: -0.461, tpm: 1.055, fgImpact: 1.849, ftImpact: 0.417, to: -2.679 } },
          { name: "JaVaughn Hannah", min: 32, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -0.38, zScores: { pts: 0.454, reb: 0.69, ast: 0.295, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.626, ftImpact: 0, to: -1.802 } },
          { name: "Mekhi Mason", min: 32, pts: 19, reb: 5, ast: 1, stl: 0, blk: 3, to: 1, tpm: 3, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 8.8, zScores: { pts: 1.832, reb: 0.69, ast: -0.252, stl: -0.67, blk: 3.094, tpm: 1.879, fgImpact: 2.273, ftImpact: 0, to: -0.049 } },
          { name: "Zine Eddine Bedri", min: 16, pts: 8, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: 0.148, reb: -1.081, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.202, ftImpact: 0, to: -0.049 } },
          { name: "Mookie Cook", min: 19, pts: 6, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 1.53, zScores: { pts: -0.158, reb: -0.372, ast: 0.842, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: 0.417, to: -0.926 } },
          { name: "Oliver Kullamae", min: 23, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.38, zScores: { pts: 0.148, reb: -0.018, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: 0.833, to: -0.049 } }
        ]
      },
      home: {
        abbr: "UVU", name: "Utah Valley Wolverines", score: 66,
        players: [

        ]
      }
    },
      {
      id: "401917549",
      line: "Northern Colorado Bears 66 @ San Diego Toreros 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCO", name: "Northern Colorado Bears", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "USD", name: "San Diego Toreros", score: 78,
        players: [
          { name: "Sekou Konneh", min: 16, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.77, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Jevon Hill", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 3, composite: -1.35, zScores: { pts: -0.617, reb: -0.727, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.748, ftImpact: 1.25, to: 0.828 } },
          { name: "Davion Hill", min: 19, pts: 10, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: 0.454, reb: -0.727, ast: 0.295, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.252, ftImpact: 0, to: -0.049 } },
          { name: "Marqui Worthy Jr.", min: 23, pts: 15, reb: 8, ast: 2, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 1, fta: 4, composite: 6.29, zScores: { pts: 1.22, reb: 1.753, ast: 0.295, stl: 1.485, blk: 0.724, tpm: 1.055, fgImpact: 1.424, ftImpact: -2.498, to: 0.828 } },
          { name: "Dusty Stromer", min: 29, pts: 8, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -0.34, zScores: { pts: 0.148, reb: -0.372, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -1.021, ftImpact: 0.278, to: -0.926 } },
          { name: "Brannon Martinsen", min: 17, pts: 2, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 3, composite: 1.22, zScores: { pts: -0.77, reb: 0.69, ast: -0.252, stl: 1.485, blk: 0.724, tpm: -0.594, fgImpact: -0.748, ftImpact: -0.138, to: 0.828 } },
          { name: "Antonio Munoz", min: 13, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.71, zScores: { pts: -0.158, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.475, ftImpact: -0.555, to: -0.049 } },
          { name: "Terry McMorris", min: 15, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.77, reb: 0.336, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: -0.049 } },
          { name: "Jose Roberto Tanchyn", min: 22, pts: 16, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 3.35, zScores: { pts: 1.373, reb: -0.018, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: 0.677, ftImpact: -0.555, to: 0.828 } },
          { name: "Braylon Roman", min: 15, pts: 8, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.29, zScores: { pts: 0.148, reb: -0.372, ast: 1.388, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.95, ftImpact: 0, to: 0.828 } },
          { name: "Chace Holley", min: 18, pts: 6, reb: 3, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: -0.158, reb: -0.018, ast: 1.935, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.151, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401917548",
      line: "UC Irvine Anteaters 83 @ Seattle U Redhawks 80 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 83,
        players: [

        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 80,
        players: [
          { name: "Will Heimbrodt", min: 41, pts: 17, reb: 6, ast: 2, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 8, fga: 15, ftm: 1, fta: 3, composite: 6.16, zScores: { pts: 1.526, reb: 1.045, ast: 0.295, stl: 0.407, blk: 4.279, tpm: -0.594, fgImpact: 0.778, ftImpact: -1.526, to: -0.049 } },
          { name: "Junseok Yeo", min: 38, pts: 11, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: 1.68, zScores: { pts: 0.607, reb: 1.399, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.122, ftImpact: 0.417, to: 0.828 } },
          { name: "Halvine Dzellat", min: 36, pts: 7, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 9, ftm: 5, fta: 8, composite: -6.21, zScores: { pts: -0.005, reb: 0.336, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -2.567, ftImpact: -0.831, to: -1.802 } },
          { name: "Tyler Boston", min: 31, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 0.56, zScores: { pts: 0.148, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: 1.666, to: 0.828 } },
          { name: "Mason Williams", min: 28, pts: 29, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 15, fta: 18, composite: 6.37, zScores: { pts: 3.363, reb: 0.336, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: -0.819, ftImpact: 3.334, to: -0.049 } },
          { name: "Ray Adams", min: 11, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -1.076, reb: -0.018, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Ladji Coulibaly", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.48, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: -0.049 } },
          { name: "Jaden Bailes", min: 29, pts: 8, reb: 8, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 10, ftm: 3, fta: 4, composite: 0.99, zScores: { pts: 0.148, reb: 1.753, ast: -0.252, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -2.143, ftImpact: 0.278, to: -0.049 } },
          { name: "Kaden Hansen", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401911459",
      line: "Cal Poly Humboldt Lumberjacks 51 @ Nevada Wolf Pack 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAPH", name: "Cal Poly Humboldt Lumberjacks", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 87,
        players: [
          { name: "Elijah Price", min: 25, pts: 12, reb: 10, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 8, fta: 10, composite: 2.82, zScores: { pts: 0.761, reb: 2.462, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.647, ftImpact: 1.39, to: 0.828 } },
          { name: "Simon Majok", min: 18, pts: 15, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 9, composite: 1.34, zScores: { pts: 1.22, reb: 0.69, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 1.748, ftImpact: -1.803, to: 0.828 } },
          { name: "Vaughn Weems", min: 23, pts: 11, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 5, fta: 8, composite: 0.91, zScores: { pts: 0.607, reb: 0.336, ast: 0.842, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.223, ftImpact: -0.831, to: 0.828 } },
          { name: "Peter Bandelj", min: 21, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.464, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Styles Phipps", min: 28, pts: 8, reb: 2, ast: 9, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.48, zScores: { pts: 0.148, reb: -0.372, ast: 4.122, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.95, ftImpact: 0, to: -1.802 } },
          { name: "Kade Snyder", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: -0.464, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: 0.828 } },
          { name: "Hudson Lucas", min: 11, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.158, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.151, ftImpact: 0, to: 0.828 } },
          { name: "TJ Coulter", min: 13, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.15, zScores: { pts: 0.301, reb: 0.336, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.97, ftImpact: 0.833, to: -0.049 } },
          { name: "Peyton White", min: 14, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.464, reb: 0.336, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: -0.049 } },
          { name: "Myles Walker", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.076, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } },
          { name: "SJ Madison", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.445, ftImpact: 0, to: 0.828 } },
          { name: "Keyon Kensie Jr.", min: 14, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 7, composite: -0.22, zScores: { pts: 0.607, reb: -0.018, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.525, ftImpact: 0.14, to: -0.049 } },
          { name: "John Mattingly", min: 9, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 3, composite: -4.87, zScores: { pts: -0.923, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: -1.526, to: 0.828 } }
        ]
      }
    },
      {
      id: "401927367",
      line: "Drake Bulldogs 82 @ North Dakota State Bison 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 82,
        players: [
          { name: "Gabe Oldham", min: 24, pts: 8, reb: 5, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 3.26, zScores: { pts: 0.148, reb: 0.69, ast: 0.295, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: -1.11, to: 0.828 } },
          { name: "Jon Carroll", min: 18, pts: 4, reb: 7, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.464, reb: 1.399, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -1.021, ftImpact: 0, to: 0.828 } },
          { name: "Dre Kindell", min: 35, pts: 14, reb: 1, ast: 7, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: 4.97, zScores: { pts: 1.067, reb: -0.727, ast: 3.029, stl: 0.407, blk: -0.461, tpm: 1.879, fgImpact: -0.546, ftImpact: 1.25, to: -0.926 } },
          { name: "Owen Larson", min: 31, pts: 29, reb: 3, ast: 5, stl: 1, blk: 1, to: 1, tpm: 8, fgm: 10, fga: 12, ftm: 1, fta: 1, composite: 16.27, zScores: { pts: 3.363, reb: -0.018, ast: 1.935, stl: 0.407, blk: 0.724, tpm: 6, fgImpact: 3.496, ftImpact: 0.417, to: -0.049 } },
          { name: "Andrew Alia", min: 23, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.03, zScores: { pts: -0.77, reb: -0.372, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: 0.833, to: 0.828 } },
          { name: "Justin Burns", min: 18, pts: 1, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -0.923, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: -0.555, to: 0.828 } },
          { name: "Griffen Goodbary", min: 10, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -1.64, zScores: { pts: -0.158, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.899, ftImpact: -0.971, to: -0.049 } },
          { name: "Bryson Bahl", min: 10, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.158, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -0.273, ftImpact: 0, to: 0.828 } },
          { name: "LJ Rush", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.36, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0.833, to: 0.828 } },
          { name: "Dothan Ijadimbola", min: 8, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.59, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: -0.555, to: 0.828 } },
          { name: "Eli Shetlar", min: 19, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.158, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -0.647, ftImpact: 0, to: -0.049 } }
        ]
      },
      home: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 70,
        players: [

        ]
      }
    },
      {
      id: "401921186",
      line: "Bucknell Bison 68 @ Pennsylvania Quakers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BUCK", name: "Bucknell Bison", score: 68,
        players: [

        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 83,
        players: [
          { name: "Lucas Lueth", min: 31, pts: 3, reb: 3, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 0.45, zScores: { pts: -0.617, reb: -0.018, ast: 0.295, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: -0.323, ftImpact: -0.555, to: -0.049 } },
          { name: "Augustus Gerhart", min: 38, pts: 20, reb: 16, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 12, ftm: 4, fta: 4, composite: 11.14, zScores: { pts: 1.985, reb: 4.587, ast: 1.388, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 1.899, ftImpact: 1.666, to: -0.926 } },
          { name: "TJ Power", min: 37, pts: 21, reb: 12, ast: 7, stl: 3, blk: 0, to: 4, tpm: 4, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 11.84, zScores: { pts: 2.138, reb: 3.17, ast: 3.029, stl: 2.562, blk: -0.461, tpm: 2.703, fgImpact: 1.101, ftImpact: 0.278, to: -2.679 } },
          { name: "Ethan Lin", min: 31, pts: 4, reb: 3, ast: 5, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.13, zScores: { pts: -0.464, reb: -0.018, ast: 1.935, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: -0.555, to: -1.802 } },
          { name: "Michael Zanoni", min: 33, pts: 27, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 9, fga: 21, ftm: 5, fta: 6, composite: 5.91, zScores: { pts: 3.057, reb: -0.372, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 2.703, fgImpact: -0.668, ftImpact: 1.111, to: 0.828 } },
          { name: "Johnny Keenan", min: 7, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.77, reb: -1.081, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Isaiah Carroll", min: 14, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.158, reb: -0.018, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -1.395, ftImpact: 0, to: 0.828 } },
          { name: "Dorian Glogovac", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Jay Jones", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Niklas Polonowski", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401911242",
      line: "VMI Keydets 87 @ Richmond Spiders 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VMI", name: "VMI Keydets", score: 87,
        players: [

        ]
      },
      home: {
        abbr: "Rich", name: "Richmond Spiders", score: 89,
        players: [
          { name: "Jamie Kaiser Jr.", min: 32, pts: 13, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 0.2, zScores: { pts: 0.914, reb: 0.336, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -0.122, ftImpact: -0.555, to: -0.049 } },
          { name: "Amon Dorries", min: 26, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 0.42, zScores: { pts: -0.158, reb: 0.336, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 1.666, to: -0.049 } },
          { name: "Aiden Argabright", min: 35, pts: 16, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 5, composite: 1.57, zScores: { pts: 1.373, reb: 0.336, ast: 1.388, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.677, ftImpact: -2.081, to: -0.049 } },
          { name: "Derin Saran", min: 31, pts: 10, reb: 9, ast: 6, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 8.74, zScores: { pts: 0.454, reb: 2.107, ast: 2.482, stl: -0.67, blk: 1.909, tpm: 1.055, fgImpact: 0.576, ftImpact: 0, to: 0.828 } },
          { name: "Dominick Stewart", min: 36, pts: 26, reb: 2, ast: 6, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 13, ftm: 9, fta: 10, composite: 9.85, zScores: { pts: 2.904, reb: -0.372, ast: 2.482, stl: 2.562, blk: -0.461, tpm: 0.23, fgImpact: 1.525, ftImpact: 2.778, to: -1.802 } },
          { name: "Chad Cook", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.77, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Andrew Ball", min: 15, pts: 8, reb: 5, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 4.94, zScores: { pts: 0.148, reb: 0.69, ast: -0.252, stl: -0.67, blk: 3.094, tpm: -0.594, fgImpact: 1.697, ftImpact: 0, to: 0.828 } },
          { name: "Sam Simmons Jr.", min: 9, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.923, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: -0.555, to: 0.828 } },
          { name: "Will Harper III", min: 4, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.617, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: -0.049 } },
          { name: "Collin Tanner", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.34, zScores: { pts: -0.464, reb: -0.372, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.05, ftImpact: 0.833, to: -0.049 } }
        ]
      }
    },
      {
      id: "401924724",
      line: "St. Lawrence Saints 49 @ Cornell Big Red 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USL", name: "St. Lawrence Saints", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Corn", name: "Cornell Big Red", score: 82,
        players: [
          { name: "Quinn Gibson", min: 17, pts: 7, reb: 9, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -2.28, zScores: { pts: -0.005, reb: 2.107, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.596, ftImpact: -0.555, to: -1.802 } },
          { name: "Kaspar Sepp", min: 13, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -4.35, zScores: { pts: -1.076, reb: -0.727, ast: 0.295, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: -1.943, to: 0.828 } },
          { name: "Anthony Nimani", min: 19, pts: 8, reb: 2, ast: 2, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.78, zScores: { pts: 0.148, reb: -0.372, ast: 0.295, stl: -0.67, blk: 0.724, tpm: 1.055, fgImpact: 0.525, ftImpact: 0, to: -0.926 } },
          { name: "Mateen Rafiq", min: 20, pts: 12, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.2, zScores: { pts: 0.761, reb: -0.018, ast: -0.799, stl: 1.485, blk: -0.461, tpm: 2.703, fgImpact: 0.576, ftImpact: 0, to: -0.049 } },
          { name: "Jacob Beccles", min: 20, pts: 7, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: 0.17, zScores: { pts: -0.005, reb: -0.372, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 0.899, ftImpact: -0.971, to: -0.926 } },
          { name: "Carson Davis", min: 4, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.81, zScores: { pts: -0.464, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0.833, to: 0.828 } },
          { name: "Mikehi Williams", min: 16, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -1.12, zScores: { pts: 0.454, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.576, ftImpact: -0.555, to: 0.828 } },
          { name: "Blake Lecklitner", min: 4, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -1.076, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Jax Abalos", min: 9, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.31, zScores: { pts: -0.005, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.475, ftImpact: -0.555, to: 0.828 } },
          { name: "Ty Iwanonkiw", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.697, ftImpact: 0, to: 0.828 } },
          { name: "Gioacchino Panzini", min: 16, pts: 0, reb: 8, ast: 6, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 4.96, zScores: { pts: -1.076, reb: 1.753, ast: 2.482, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Ian Imegwu", min: 8, pts: 1, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -5.71, zScores: { pts: -0.923, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.122, ftImpact: -0.555, to: -0.049 } },
          { name: "Luke Kennevan", min: 6, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: -0.617, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Sage Mateo", min: 10, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -0.311, reb: -0.727, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.323, ftImpact: 0.833, to: -0.049 } },
          { name: "JJ Sanchez", min: 9, pts: 3, reb: 0, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 3, composite: 0.95, zScores: { pts: -0.617, reb: -1.081, ast: 1.388, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 1.25, to: -0.049 } },
          { name: "Trey Williams", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ryan Burbach", min: 16, pts: 13, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 2.57, zScores: { pts: 0.914, reb: -0.018, ast: -0.799, stl: -0.67, blk: 0.724, tpm: 1.055, fgImpact: 1, ftImpact: 0.417, to: -0.049 } },
          { name: "Elijah Griffin", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } }
        ]
      }
    },
      {
      id: "401921065",
      line: "Bethune-Cookman Wildcats 74 @ San Francisco Dons 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 75,
        players: [
          { name: "Gustav Knudsen", min: 39, pts: 19, reb: 5, ast: 2, stl: 3, blk: 2, to: 3, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 3, composite: 8.7, zScores: { pts: 1.832, reb: 0.69, ast: 0.295, stl: 2.562, blk: 1.909, tpm: 1.879, fgImpact: 1.475, ftImpact: -0.138, to: -1.802 } },
          { name: "Ismaila Diagne", min: 15, pts: 7, reb: 5, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 7, composite: -7.08, zScores: { pts: -0.005, reb: 0.69, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: -5.412, to: -1.802 } },
          { name: "Andrew Hilman", min: 36, pts: 21, reb: 6, ast: 2, stl: 4, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 4, fta: 10, composite: 6.17, zScores: { pts: 2.138, reb: 1.045, ast: 0.295, stl: 3.639, blk: -0.461, tpm: 1.879, fgImpact: 1.849, ftImpact: -4.162, to: -0.049 } },
          { name: "Dylan Bordon", min: 32, pts: 0, reb: 6, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -1.076, reb: 1.045, ast: 2.482, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -2.991, ftImpact: 0, to: -0.049 } },
          { name: "Yoav Vitlem", min: 29, pts: 11, reb: 2, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: -0.74, zScores: { pts: 0.607, reb: -0.372, ast: 2.482, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.626, ftImpact: -0.555, to: -1.802 } },
          { name: "Jaroslavs Pihtovs", min: 13, pts: 8, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -2.06, zScores: { pts: 0.148, reb: -1.081, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 1.324, ftImpact: -1.943, to: 0.828 } },
          { name: "Ndewedo Newbury", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.311, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Jaylen Hunter-Coleman", min: 8, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -3.99, zScores: { pts: -0.77, reb: -1.081, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: -1.943, to: 0.828 } },
          { name: "Aidan Braccia", min: 15, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.77, reb: -0.727, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920954",
      line: "Portland State Vikings 85 @ Southern Illinois Salukis 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PRST", name: "Portland State Vikings", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 80,
        players: [
          { name: "Max Pikaar", min: 33, pts: 4, reb: 7, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 4, composite: -2.61, zScores: { pts: -0.464, reb: 1.399, ast: 0.295, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: -0.697, ftImpact: -2.498, to: -0.926 } },
          { name: "Jaheem Webber", min: 21, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 0.72, zScores: { pts: 0.454, reb: -0.018, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.95, ftImpact: 0.833, to: -0.049 } },
          { name: "Jeremiah Jackson", min: 28, pts: 7, reb: 3, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 3, composite: -0.4, zScores: { pts: -0.005, reb: -0.018, ast: 2.482, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -1.769, ftImpact: -0.138, to: -0.049 } },
          { name: "Jalen Haynes", min: 29, pts: 19, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 10, fta: 10, composite: 5.76, zScores: { pts: 1.832, reb: -0.372, ast: 1.935, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.172, ftImpact: 4.166, to: -1.802 } },
          { name: "Damien Mayo Jr.", min: 30, pts: 22, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 10, fga: 12, ftm: 0, fta: 0, composite: 7.92, zScores: { pts: 2.291, reb: 0.69, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 1.055, fgImpact: 3.496, ftImpact: 0, to: -0.926 } },
          { name: "Pietro Ranieri", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: -0.049 } },
          { name: "Luke Susko", min: 22, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: -0.44, zScores: { pts: 0.301, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.899, ftImpact: 0.833, to: -0.049 } },
          { name: "Jaxson Fugate", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Luke Walsh", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Caden Hawkins", min: 12, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.617, reb: -0.372, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -0.697, ftImpact: 0, to: 0.828 } },
          { name: "Brock McClure", min: 11, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.52, zScores: { pts: -0.158, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.273, ftImpact: -0.555, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920197",
      line: "Saint Joseph's Hawks 79 @ Monmouth Hawks 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 79,
        players: [
          { name: "Davis Kemper", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -0.617, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Sean Logan", min: 34, pts: 18, reb: 5, ast: 3, stl: 2, blk: 3, to: 4, tpm: 0, fgm: 8, fga: 9, ftm: 2, fta: 2, composite: 8.37, zScores: { pts: 1.679, reb: 0.69, ast: 0.842, stl: 1.485, blk: 3.094, tpm: -0.594, fgImpact: 3.021, ftImpact: 0.833, to: -2.679 } },
          { name: "BJ Ranson", min: 30, pts: 19, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 2.78, zScores: { pts: 1.832, reb: 1.399, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: 1.475, ftImpact: 0.695, to: -0.926 } },
          { name: "Khaafiq Myers", min: 31, pts: 11, reb: 5, ast: 4, stl: 1, blk: 1, to: 5, tpm: 0, fgm: 3, fga: 8, ftm: 5, fta: 6, composite: 0.18, zScores: { pts: 0.607, reb: 0.69, ast: 1.388, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -0.596, ftImpact: 1.111, to: -3.556 } },
          { name: "Jaiden Glover-Toscano", min: 34, pts: 12, reb: 4, ast: 2, stl: 1, blk: 6, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 6, composite: 5.38, zScores: { pts: 0.761, reb: 0.336, ast: 0.295, stl: 0.407, blk: 6.649, tpm: -0.594, fgImpact: 0.626, ftImpact: -3.053, to: -0.049 } },
          { name: "Keoni Sacco", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Donovan Flamer", min: 12, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.158, reb: -0.727, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 1.273, ftImpact: 0, to: 0.828 } },
          { name: "Mekai Johnson", min: 10, pts: 2, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: -0.77, reb: -0.372, ast: -0.252, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -0.323, ftImpact: 0, to: 0.828 } },
          { name: "Austin Williford", min: 10, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.75, zScores: { pts: -0.923, reb: -0.372, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: -0.555, to: 0.828 } },
          { name: "Logan Carey", min: 19, pts: 7, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: -1.01, zScores: { pts: -0.005, reb: 0.336, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.151, ftImpact: -1.526, to: 0.828 } },
          { name: "Owen Verna", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      },
      home: {
        abbr: "MONM", name: "Monmouth Hawks", score: 68,
        players: [

        ]
      }
    },
      {
      id: "401917550",
      line: "Utah Tech Trailblazers 52 @ Santa Clara Broncos 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTU", name: "Utah Tech Trailblazers", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 79,
        players: [
          { name: "Elijah Mahi", min: 25, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: 0.454, reb: -0.372, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.202, ftImpact: 0, to: -1.802 } },
          { name: "Sidi Gueye", min: 18, pts: 2, reb: 7, ast: 1, stl: 0, blk: 7, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 6.95, zScores: { pts: -0.77, reb: 1.399, ast: -0.252, stl: -0.67, blk: 7.834, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: -0.049 } },
          { name: "Brad Longcor III", min: 19, pts: 2, reb: 1, ast: 4, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.77, reb: -0.727, ast: 1.388, stl: 3.639, blk: -0.461, tpm: -0.594, fgImpact: -2.193, ftImpact: 0, to: -1.802 } },
          { name: "Jake Ensminger", min: 30, pts: 12, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 5.48, zScores: { pts: 0.761, reb: 1.753, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 1.879, fgImpact: 0.576, ftImpact: -0.555, to: 0.828 } },
          { name: "Fedor Zugic", min: 23, pts: 13, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 1.79, zScores: { pts: 0.914, reb: 0.336, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.202, ftImpact: 1.666, to: -1.802 } },
          { name: "Noah Badibanga", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } },
          { name: "Chris Tadjo", min: 20, pts: 11, reb: 12, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 4.97, zScores: { pts: 0.607, reb: 3.17, ast: -0.799, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: 1.748, ftImpact: -0.555, to: -0.926 } },
          { name: "Alex Ensor", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.77, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Francis Chukwudebelu", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Brayde Kuykendall", min: 2, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "KJ Cochran", min: 16, pts: 7, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -0.005, reb: 0.69, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.596, ftImpact: 0, to: 0.828 } },
          { name: "Thierry Darlan", min: 18, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 3, fta: 3, composite: 1.71, zScores: { pts: 0.301, reb: -0.018, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: -1.395, ftImpact: 1.25, to: 0.828 } },
          { name: "David Castillo", min: 23, pts: 9, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: 0.301, reb: -0.018, ast: 0.842, stl: -0.67, blk: -0.461, tpm: 0.23, fgImpact: -0.92, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401925783",
      line: "South Carolina State Bulldogs 53 @ Duquesne Dukes 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCST", name: "South Carolina State Bulldogs", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 79,
        players: [
          { name: "Kerem Konan", min: 24, pts: 12, reb: 8, ast: 3, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 1.78, zScores: { pts: 0.761, reb: 1.753, ast: 0.842, stl: -0.67, blk: 0.724, tpm: 0.23, fgImpact: 1.374, ftImpact: -0.555, to: -2.679 } },
          { name: "Yoav Berman", min: 26, pts: 14, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: 2.26, zScores: { pts: 1.067, reb: -0.372, ast: 0.842, stl: 1.485, blk: -0.461, tpm: 1.055, fgImpact: 1.424, ftImpact: -0.971, to: -1.802 } },
          { name: "Ege Demir", min: 24, pts: 4, reb: 8, ast: 1, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: 3.33, zScores: { pts: -0.464, reb: 1.753, ast: -0.252, stl: 0.407, blk: 4.279, tpm: -0.594, fgImpact: 0.101, ftImpact: -0.971, to: -0.926 } },
          { name: "Izaiah Pasha", min: 22, pts: 11, reb: 5, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.56, zScores: { pts: 0.607, reb: 0.69, ast: 0.295, stl: 0.407, blk: 0.724, tpm: 0.23, fgImpact: 0.95, ftImpact: 0.833, to: 0.828 } },
          { name: "Arness Lawson", min: 18, pts: 0, reb: 3, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -4.32, zScores: { pts: -1.076, reb: -0.018, ast: -0.252, stl: -0.67, blk: 1.909, tpm: -0.594, fgImpact: -0.748, ftImpact: -1.943, to: -0.926 } },
          { name: "Dimitrios Ntapsis", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Chaim Galbut", min: 3, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.464, reb: -0.727, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: 0.828 } },
          { name: "Zoje Owinje", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.77, reb: -1.081, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: 0.828 } },
          { name: "Frederik Jellum", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.076, reb: -1.081, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: 0.828 } },
          { name: "Stephen Olowoniyi", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.076, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } },
          { name: "Jackson Williams", min: 18, pts: 7, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 4, composite: -0.34, zScores: { pts: -0.005, reb: -0.018, ast: 0.295, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 0.525, ftImpact: -2.498, to: 0.828 } },
          { name: "Brandon Hall", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Josh Smith", min: 17, pts: 11, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 3.51, zScores: { pts: 0.607, reb: -0.727, ast: 1.388, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: 0.202, ftImpact: 0.833, to: -0.049 } },
          { name: "Jake DiMichele", min: 16, pts: 14, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.02, zScores: { pts: 1.067, reb: -0.018, ast: 0.295, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 2.223, ftImpact: 0, to: -0.049 } },
          { name: "Ethan Anish", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401919851",
      line: "Stonehill Skyhawks 51 @ Notre Dame Fighting Irish 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STO", name: "Stonehill Skyhawks", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 70,
        players: [
          { name: "Brady Koehler", min: 31, pts: 10, reb: 8, ast: 2, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 0, fga: 5, ftm: 10, fta: 10, composite: 6.01, zScores: { pts: 0.454, reb: 1.753, ast: 0.295, stl: -0.67, blk: 4.279, tpm: -0.594, fgImpact: -1.87, ftImpact: 4.166, to: -1.802 } },
          { name: "Logan Duncomb", min: 27, pts: 15, reb: 8, ast: 2, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 7, ftm: 5, fta: 9, composite: 1.67, zScores: { pts: 1.22, reb: 1.753, ast: 0.295, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 1.374, ftImpact: -1.803, to: -2.679 } },
          { name: "Ethan Roberts", min: 25, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -0.464, reb: -0.372, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -2.517, ftImpact: 0, to: 0.828 } },
          { name: "Braeden Smith", min: 32, pts: 13, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 1.84, zScores: { pts: 0.914, reb: -0.018, ast: 1.388, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.303, ftImpact: 0, to: -0.926 } },
          { name: "Logan Imes", min: 28, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.311, reb: -0.018, ast: -0.799, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Bryce Ruglass Dortch", min: 13, pts: 2, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.77, reb: 1.045, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Yoro Diallo", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.424, ftImpact: 0, to: 0.828 } },
          { name: "Devin Brown", min: 12, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.464, reb: -0.727, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: 0.101, ftImpact: 0, to: 0.828 } },
          { name: "Jonathan Sanderson", min: 25, pts: 15, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 6.59, zScores: { pts: 1.22, reb: 1.045, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 1.879, fgImpact: 0.303, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401916308",
      line: "California Golden Bears 66 @ Minnesota Golden Gophers 54 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Cal", name: "California Golden Bears", score: 66,
        players: [
          { name: "Jake Wilkins", min: 30, pts: 10, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 1, composite: 1.61, zScores: { pts: 0.454, reb: 1.045, ast: 0.295, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 1.374, ftImpact: -0.971, to: -0.049 } },
          { name: "Sammie Yeanay", min: 20, pts: 7, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -1.74, zScores: { pts: -0.005, reb: -0.018, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -0.273, ftImpact: 0.278, to: -0.926 } },
          { name: "Lee Dort", min: 23, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.464, reb: 0.69, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: 0.828 } },
          { name: "Nojus Indrusaitis", min: 29, pts: 7, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 3, fta: 4, composite: -0.4, zScores: { pts: -0.005, reb: 0.69, ast: 0.295, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: -2.143, ftImpact: 0.278, to: -0.049 } },
          { name: "Jordan Ross", min: 27, pts: 8, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 4, composite: 0.7, zScores: { pts: 0.148, reb: -0.018, ast: 1.388, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: -0.97, ftImpact: -1.11, to: 0.828 } },
          { name: "Dominykas Daubaris", min: 15, pts: 6, reb: 0, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.158, reb: -1.081, ast: -0.799, stl: 2.562, blk: -0.461, tpm: -0.594, fgImpact: 1.273, ftImpact: 0, to: -0.049 } },
          { name: "Michael Cooper", min: 30, pts: 24, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 9, fga: 19, ftm: 0, fta: 0, composite: 8.06, zScores: { pts: 2.597, reb: 1.045, ast: 0.295, stl: -0.67, blk: -0.461, tpm: 4.351, fgImpact: 0.08, ftImpact: 0, to: 0.828 } },
          { name: "Semetri Carr", min: 17, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.78, zScores: { pts: -1.076, reb: -0.372, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: 0, to: -2.679 } },
          { name: "Jovani Ruff", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } }
        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 54,
        players: [
          { name: "Grayson Grove", min: 20, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -0.464, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0.475, ftImpact: 0, to: -1.802 } },
          { name: "Bobby Durkin", min: 23, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: 0.148, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: -0.223, ftImpact: 0, to: -0.049 } },
          { name: "Jaylen Crocker-Johnson", min: 27, pts: 9, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 2, composite: 0.11, zScores: { pts: 0.301, reb: 1.399, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.879, fgImpact: -0.97, ftImpact: -1.943, to: 0.828 } },
          { name: "Isaac Asuma", min: 36, pts: 8, reb: 5, ast: 5, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 11, ftm: 1, fta: 2, composite: -0.92, zScores: { pts: 0.148, reb: 0.69, ast: 1.935, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -1.718, ftImpact: -0.555, to: -2.679 } },
          { name: "Kyan Evans", min: 32, pts: 15, reb: 3, ast: 1, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 2.54, zScores: { pts: 1.22, reb: -0.018, ast: -0.252, stl: -0.67, blk: 0.724, tpm: 1.879, fgImpact: 0.626, ftImpact: 0.833, to: -1.802 } },
          { name: "Malick Kordel", min: 14, pts: 1, reb: 2, ast: 3, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: 0.02, zScores: { pts: -0.923, reb: -0.372, ast: 0.842, stl: -0.67, blk: 3.094, tpm: -0.594, fgImpact: -0.748, ftImpact: -0.555, to: -0.049 } },
          { name: "Nolan Groves", min: 19, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -1.076, reb: 1.045, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.496, ftImpact: 0, to: 0.828 } },
          { name: "Kai Shinholster", min: 20, pts: 7, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 1.97, zScores: { pts: -0.005, reb: -0.018, ast: 0.295, stl: 1.485, blk: -0.461, tpm: -0.594, fgImpact: 0.899, ftImpact: 0.417, to: -0.049 } },
          { name: "Malachi Palmer", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -0.77, reb: -0.372, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.323, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401917551",
      line: "Loyola Marymount Lions 77 @ UC San Diego Tritons 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 77,
        players: [
          { name: "Andy Sigiscar", min: 8, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.076, reb: -0.018, ast: -0.252, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.374, ftImpact: 0, to: -0.926 } },
          { name: "Jevon Porter", min: 32, pts: 27, reb: 14, ast: 4, stl: 0, blk: 3, to: 3, tpm: 1, fgm: 10, fga: 19, ftm: 6, fta: 6, composite: 12.55, zScores: { pts: 3.057, reb: 3.879, ast: 1.388, stl: -0.67, blk: 3.094, tpm: 0.23, fgImpact: 0.878, ftImpact: 2.499, to: -1.802 } },
          { name: "Zion Sensley", min: 28, pts: 4, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.464, reb: -0.727, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: -2.143, ftImpact: 0, to: 0.828 } },
          { name: "Mazi Mosley", min: 22, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -0.311, reb: -0.018, ast: -0.252, stl: 0.407, blk: -0.461, tpm: 0.23, fgImpact: -2.143, ftImpact: 0, to: -1.802 } },
          { name: "Jasai Miles", min: 33, pts: 18, reb: 7, ast: 2, stl: 1, blk: 1, to: 4, tpm: 4, fgm: 6, fga: 15, ftm: 2, fta: 4, composite: 2.6, zScores: { pts: 1.679, reb: 1.399, ast: 0.295, stl: 0.407, blk: 0.724, tpm: 2.703, fgImpact: -0.819, ftImpact: -1.11, to: -2.679 } },
          { name: "Donovan Rivers", min: 18, pts: 8, reb: 11, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 4, composite: 2.83, zScores: { pts: 0.148, reb: 2.816, ast: 0.842, stl: 0.407, blk: 0.724, tpm: -0.594, fgImpact: 0.525, ftImpact: -1.11, to: -0.926 } },
          { name: "Aaron McBride", min: 24, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.77, reb: -0.018, ast: -0.252, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0.05, ftImpact: 0, to: -0.049 } },
          { name: "Zamir Paschal", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.076, reb: -0.727, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: -0.049 } },
          { name: "All Wright", min: 33, pts: 13, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 11, ftm: 5, fta: 5, composite: 2.67, zScores: { pts: 0.914, reb: -0.727, ast: 0.295, stl: 0.407, blk: -0.461, tpm: 1.055, fgImpact: -1.718, ftImpact: 2.083, to: 0.828 } }
        ]
      },
      home: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 84,
        players: [
          { name: "Jake Holmes", min: 27, pts: 9, reb: 0, ast: 1, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 1.57, zScores: { pts: 0.301, reb: -1.081, ast: -0.252, stl: 0.407, blk: 1.909, tpm: 0.23, fgImpact: 0.151, ftImpact: 0.833, to: -0.926 } },
          { name: "Leo Beath", min: 32, pts: 13, reb: 10, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 5, composite: 1.06, zScores: { pts: 0.914, reb: 2.462, ast: -0.799, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.122, ftImpact: -0.693, to: -0.049 } },
          { name: "Tom Beattie", min: 29, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: 0.761, reb: -0.727, ast: -0.252, stl: -0.67, blk: -0.461, tpm: 1.055, fgImpact: 0.252, ftImpact: 0, to: -0.926 } },
          { name: "Treysen Eaglestaff", min: 18, pts: 7, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 1.31, zScores: { pts: -0.005, reb: -0.372, ast: 0.295, stl: 1.485, blk: -0.461, tpm: 0.23, fgImpact: -0.647, ftImpact: 0.833, to: -0.049 } },
          { name: "Rahmir Barno", min: 31, pts: 21, reb: 6, ast: 4, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 12, ftm: 1, fta: 3, composite: 8.85, zScores: { pts: 2.138, reb: 1.045, ast: 1.388, stl: 2.562, blk: -0.461, tpm: 1.055, fgImpact: 2.698, ftImpact: -1.526, to: -0.049 } },
          { name: "Olavi Suutela", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.076, reb: -1.081, ast: -0.799, stl: -0.67, blk: 0.724, tpm: -0.594, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jaden Vance", min: 17, pts: 6, reb: 4, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.45, zScores: { pts: -0.158, reb: 0.336, ast: -0.799, stl: 0.407, blk: 1.909, tpm: -0.594, fgImpact: 0.525, ftImpact: 0, to: 0.828 } },
          { name: "Dimitrije Vukicevic", min: 14, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.617, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -1.071, ftImpact: -0.555, to: 0.828 } },
          { name: "Alex Chaikin", min: 13, pts: 13, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 9, fta: 10, composite: 0.81, zScores: { pts: 0.914, reb: 0.336, ast: -0.799, stl: -0.67, blk: -0.461, tpm: -0.594, fgImpact: -0.647, ftImpact: 2.778, to: -0.049 } },
          { name: "Kayde Dotson", min: 17, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 3, composite: -5.54, zScores: { pts: -1.076, reb: -0.727, ast: -0.252, stl: 0.407, blk: -0.461, tpm: -0.594, fgImpact: -0.748, ftImpact: -2.914, to: 0.828 } }
        ]
      }
    }
    ]
  },
    "2026-11-29": {
    games: [
      {
      id: "401922232",
      line: "Queens University Royals 60 @ Houston Cougars 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUC", name: "Queens University Royals", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 95,
        players: [
          { name: "Delrecco Gillespie", min: 25, pts: 15, reb: 8, ast: 2, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 9.3, zScores: { pts: 1.02, reb: 1.689, ast: 0.276, stl: 1.469, blk: 2.715, tpm: 0.149, fgImpact: 1.983, ftImpact: 0.768, to: -0.769 } },
          { name: "Joseph Tugler", min: 26, pts: 7, reb: 7, ast: 5, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 5, composite: 5.31, zScores: { pts: -0.07, reb: 1.342, ast: 1.752, stl: 3.637, blk: 1.091, tpm: -0.643, fgImpact: -0.96, ftImpact: -0.888, to: 0.05 } },
          { name: "Corey Hadnot II", min: 22, pts: 18, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 12, ftm: 3, fta: 4, composite: 4.14, zScores: { pts: 1.429, reb: -0.394, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 1.732, fgImpact: 0.246, ftImpact: 0.132, to: 0.87 } },
          { name: "Dedan Thomas Jr.", min: 30, pts: 9, reb: 2, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: -1.16, zScores: { pts: 0.203, reb: -0.394, ast: 2.244, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.123, ftImpact: 0.132, to: -1.589 } },
          { name: "Mercy Miller", min: 30, pts: 21, reb: 10, ast: 5, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 9, fga: 14, ftm: 1, fta: 2, composite: 8.48, zScores: { pts: 1.837, reb: 2.383, ast: 1.752, stl: -0.7, blk: 1.091, tpm: 0.94, fgImpact: 1.759, ftImpact: -0.636, to: 0.05 } },
          { name: "Braden East", min: 12, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.53, zScores: { pts: -0.479, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.082, ftImpact: -1.02, to: 0.87 } },
          { name: "Djafar Silimana", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Arafan Diane", min: 16, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -4.48, zScores: { pts: -0.206, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.818, ftImpact: -2.04, to: -0.769 } },
          { name: "Tyus Thomas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Ikenna Alozie", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Bryce Jackson", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.3, zScores: { pts: -0.751, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0.768, to: 0.05 } },
          { name: "Chendall Weaver", min: 27, pts: 13, reb: 3, ast: 4, stl: 6, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 9.92, zScores: { pts: 0.748, reb: -0.047, ast: 1.26, stl: 5.806, blk: -0.534, tpm: 0.149, fgImpact: 0.9, ftImpact: 0.768, to: 0.87 } },
          { name: "Kordel Jefferson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } }
        ]
      }
    },
      {
      id: "401911189",
      line: "Memphis Tigers 70 @ Dayton Flyers 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mem", name: "Memphis Tigers", score: 70,
        players: [
          { name: "Nemanja Popovic", min: 21, pts: 9, reb: 6, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 1.35, zScores: { pts: 0.203, reb: 0.995, ast: 0.276, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.512, ftImpact: 0.384, to: -0.769 } },
          { name: "Tylik Weeks", min: 31, pts: 16, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 15, ftm: 4, fta: 5, composite: -0.32, zScores: { pts: 1.156, reb: 1.342, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.796, ftImpact: 0.515, to: 0.05 } },
          { name: "Rihards Vavers", min: 34, pts: 8, reb: 7, ast: 3, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.92, zScores: { pts: 0.066, reb: 1.342, ast: 0.768, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: 0.471, ftImpact: 0.768, to: -2.408 } },
          { name: "Luke Almodovar", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Jayden Reid", min: 38, pts: 21, reb: 3, ast: 5, stl: 2, blk: 0, to: 8, tpm: 0, fgm: 9, fga: 18, ftm: 3, fta: 3, composite: -0.33, zScores: { pts: 1.837, reb: -0.047, ast: 1.752, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: 0.369, ftImpact: 1.152, to: -5.686 } },
          { name: "Maxim Logue", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -0.751, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: -0.769 } },
          { name: "William Whorton", min: 10, pts: 9, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 0.84, zScores: { pts: 0.203, reb: -0.047, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 1.207, ftImpact: 0.384, to: 0.05 } },
          { name: "Jerry Deng", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Corneilous Williams", min: 7, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.751, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Cello Jackson Jr.", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.67, zScores: { pts: -0.887, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: -0.636, to: 0.87 } },
          { name: "Julius Thedford", min: 22, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -1.024, reb: 0.647, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Josh Holloway", min: 14, pts: 2, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -0.33, zScores: { pts: -0.751, reb: -0.741, ast: 0.276, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -1.042, ftImpact: 0.768, to: 0.87 } },
          { name: "Brandin Cummings", min: 12, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.22, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -1.737, ftImpact: 0, to: 0.87 } }
        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 78,
        players: [
          { name: "Grant Randall", min: 33, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 2.17, zScores: { pts: 0.884, reb: 0.647, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.553, ftImpact: 1.535, to: 0.05 } },
          { name: "Amal L'Etang", min: 29, pts: 10, reb: 7, ast: 3, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 0.15, zScores: { pts: 0.339, reb: 1.342, ast: 0.768, stl: -0.7, blk: 1.091, tpm: 0.94, fgImpact: -1.226, ftImpact: 0, to: -2.408 } },
          { name: "Tristian Ford", min: 29, pts: 6, reb: 4, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -3.83, zScores: { pts: -0.206, reb: 0.3, ast: 0.276, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.265, ftImpact: -1.272, to: -2.408 } },
          { name: "Aiden Derkack", min: 24, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: -0.35, zScores: { pts: 0.203, reb: -0.047, ast: 0.276, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -0.919, ftImpact: 0.384, to: 0.05 } },
          { name: "Zaide Lowery", min: 35, pts: 17, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 6, fta: 9, composite: 1.71, zScores: { pts: 1.292, reb: 0.3, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.553, ftImpact: -0.757, to: 0.05 } },
          { name: "Jalen Haynes", min: 21, pts: 7, reb: 2, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -1.69, zScores: { pts: -0.07, reb: -0.394, ast: 0.276, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.613, ftImpact: 0.132, to: -0.769 } },
          { name: "Landen Joseph", min: 29, pts: 15, reb: 3, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 5.29, zScores: { pts: 1.02, reb: -0.047, ast: 1.26, stl: 0.385, blk: 1.091, tpm: 0.94, fgImpact: 0.512, ftImpact: 0.899, to: -0.769 } }
        ]
      }
    },
      {
      id: "401927392",
      line: "Loyola Chicago Ramblers 62 @ Massachusetts Minutemen 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 62,
        players: [
          { name: "Jason Schofield", min: 15, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.751, reb: 0.3, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.654, ftImpact: 0, to: 0.87 } },
          { name: "Guillaume Grotzinger", min: 25, pts: 12, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 5, composite: 4.33, zScores: { pts: 0.611, reb: -0.047, ast: 1.752, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -0.224, ftImpact: 1.919, to: -0.769 } },
          { name: "Dayan Nessah", min: 20, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 4, composite: -8.35, zScores: { pts: -0.887, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: -2.676, to: -0.769 } },
          { name: "Jayden Dawson", min: 26, pts: 19, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 13, ftm: 2, fta: 3, composite: 1.62, zScores: { pts: 1.565, reb: 0.647, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 1.732, fgImpact: 0.635, ftImpact: -0.252, to: -0.769 } },
          { name: "Ryan Agarwal", min: 24, pts: 8, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.5, zScores: { pts: 0.066, reb: 0.647, ast: -0.216, stl: 1.469, blk: -0.534, tpm: 0.94, fgImpact: -0.919, ftImpact: 0, to: 0.05 } },
          { name: "Elias Rapieque", min: 19, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.479, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.082, ftImpact: 0, to: -0.769 } },
          { name: "Xavier Amos", min: 19, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -2.96, zScores: { pts: -0.342, reb: -0.394, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.96, ftImpact: -0.636, to: 0.87 } },
          { name: "Ryan Kreager", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Malick Diallo", min: 22, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.024, reb: -0.394, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: -1.39, ftImpact: 0, to: 0.05 } },
          { name: "Dayton Williams", min: 12, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.07, reb: -0.394, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: 0.471, ftImpact: 0, to: 0.87 } },
          { name: "Chris Jeffrey", min: 15, pts: 4, reb: 4, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 1.61, zScores: { pts: -0.479, reb: 0.3, ast: 1.26, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: -0.306, ftImpact: 0.768, to: -0.769 } }
        ]
      },
      home: {
        abbr: "MASS", name: "Massachusetts Minutemen", score: 66,
        players: [

        ]
      }
    },
      {
      id: "401920238",
      line: "Dartmouth Big Green 84 @ App State Mountaineers 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 84,
        players: [
          { name: "Patrick Tivnan Jr.", min: 22, pts: 4, reb: 8, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -2.01, zScores: { pts: -0.479, reb: 1.689, ast: 0.276, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -1.001, ftImpact: -0.636, to: -0.769 } },
          { name: "Anton Strelnikov", min: 25, pts: 26, reb: 1, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 11, fga: 14, ftm: 4, fta: 4, composite: 4.16, zScores: { pts: 2.519, reb: -0.741, ast: 0.276, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 3.231, ftImpact: 1.535, to: -2.408 } },
          { name: "Cam Hiatt", min: 29, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: -1.11, zScores: { pts: 0.339, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.471, ftImpact: 0.515, to: 0.05 } },
          { name: "Landon Williams", min: 27, pts: 0, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -1.024, reb: -0.047, ast: 0.768, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: -0.769 } },
          { name: "Cameron McNamee", min: 26, pts: 7, reb: 8, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 5, fta: 5, composite: 4.9, zScores: { pts: -0.07, reb: 1.689, ast: 0.276, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: -1.696, ftImpact: 1.919, to: 0.87 } },
          { name: "Dan Civello", min: 19, pts: 8, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: 0.066, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -1.962, ftImpact: 0, to: 0.87 } },
          { name: "Acen Jimenez", min: 17, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.42, zScores: { pts: -0.751, reb: 0.3, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0.768, to: 0.05 } },
          { name: "Ernas Valauskas", min: 21, pts: 19, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 13, ftm: 0, fta: 2, composite: 2.7, zScores: { pts: 1.565, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 3.316, fgImpact: 0.635, ftImpact: -2.04, to: 0.87 } },
          { name: "Nikola Abusara", min: 20, pts: 8, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: 0.066, reb: -0.741, ast: -0.709, stl: 2.553, blk: -0.534, tpm: -0.643, fgImpact: -0.183, ftImpact: 0, to: 0.87 } },
          { name: "Ben Brown", min: 19, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.05 } }
        ]
      },
      home: {
        abbr: "APP", name: "App State Mountaineers", score: 85,
        players: [

        ]
      }
    },
      {
      id: "401920280",
      line: "Canisius Golden Griffins 66 @ UIC Flames 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAN", name: "Canisius Golden Griffins", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "UIC", name: "UIC Flames", score: 83,
        players: [
          { name: "Lucas Scroggins", min: 19, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.82, zScores: { pts: -0.342, reb: 0.647, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.265, ftImpact: -0.636, to: 0.87 } },
          { name: "Jayce Nathaniel", min: 21, pts: 1, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.53, zScores: { pts: -0.887, reb: 0.647, ast: -0.216, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: -0.636, to: 0.05 } },
          { name: "Mekhi Lowery", min: 31, pts: 10, reb: 7, ast: 3, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 1, composite: 5.06, zScores: { pts: 0.339, reb: 1.342, ast: 0.768, stl: 0.385, blk: 2.715, tpm: -0.643, fgImpact: 1.942, ftImpact: -1.02, to: -0.769 } },
          { name: "Benny Gealer", min: 30, pts: 29, reb: 4, ast: 1, stl: 2, blk: 1, to: 2, tpm: 6, fgm: 9, fga: 19, ftm: 5, fta: 5, composite: 10.85, zScores: { pts: 2.927, reb: 0.3, ast: -0.216, stl: 1.469, blk: 1.091, tpm: 4.107, fgImpact: 0.022, ftImpact: 1.919, to: -0.769 } },
          { name: "Gabe Cupps", min: 28, pts: 13, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 3.46, zScores: { pts: 0.748, reb: -0.741, ast: 1.26, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.553, ftImpact: 0.768, to: 0.87 } },
          { name: "Dikembe Shaw", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "DJ Hudson", min: 17, pts: 6, reb: 8, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: 3.36, zScores: { pts: -0.206, reb: 1.689, ast: 0.276, stl: 2.553, blk: -0.534, tpm: -0.643, fgImpact: 0.43, ftImpact: -0.252, to: 0.05 } },
          { name: "Nano Barrantes", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Mario Wooden Jr.", min: 1, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.751, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Elijah Garrett", min: 5, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.84, zScores: { pts: -0.887, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: -0.636, to: 0.05 } },
          { name: "Rashund Washington Jr.", min: 25, pts: 8, reb: 2, ast: 3, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 0.09, zScores: { pts: 0.066, reb: -0.394, ast: 0.768, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: -0.224, ftImpact: -1.272, to: -0.769 } },
          { name: "Ahmad Henderson II", min: 18, pts: 8, reb: 0, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -1.36, zScores: { pts: 0.066, reb: -1.088, ast: 1.26, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -1.308, ftImpact: 0.768, to: -0.769 } }
        ]
      }
    },
      {
      id: "401925866",
      line: "IU Indianapolis Jaguars 62 @ Tulsa Golden Hurricane 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IUIN", name: "IU Indianapolis Jaguars", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 93,
        players: [
          { name: "Macon Emory", min: 24, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: 0.339, reb: 0.3, ast: -0.216, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: -0.183, ftImpact: 0, to: -0.769 } },
          { name: "Chris Loofe", min: 19, pts: 10, reb: 12, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: 1.98, zScores: { pts: 0.339, reb: 3.077, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 1.554, ftImpact: -1.272, to: 0.87 } },
          { name: "Jaylen Lawal", min: 31, pts: 22, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 9, ftm: 6, fta: 6, composite: 8.09, zScores: { pts: 1.974, reb: 0.647, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 2.524, fgImpact: 1.289, ftImpact: 2.303, to: -0.769 } },
          { name: "Myles Rigsby", min: 16, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 6, fta: 9, composite: -3.69, zScores: { pts: 0.339, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.265, ftImpact: -0.757, to: -0.769 } },
          { name: "Jeremiah Johnson", min: 26, pts: 11, reb: 3, ast: 7, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 7, composite: 0.13, zScores: { pts: 0.475, reb: -0.047, ast: 2.736, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.183, ftImpact: -2.928, to: 0.87 } },
          { name: "Aleksa Dimitrijevic", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.615, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Kaleb Banks", min: 22, pts: 13, reb: 12, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 7, composite: 6.36, zScores: { pts: 0.748, reb: 3.077, ast: -0.709, stl: 0.385, blk: 2.715, tpm: -0.643, fgImpact: 0.859, ftImpact: -0.121, to: 0.05 } },
          { name: "Denton Forsythe", min: 21, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.91, zScores: { pts: -0.07, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.613, ftImpact: 0.768, to: 0.05 } },
          { name: "Brent Moss", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Leon Sifferlin", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Carter Benton", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Cal Conroy", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Kobi Williams", min: 21, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -0.22, zScores: { pts: -0.07, reb: -0.394, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.94, fgImpact: -0.613, ftImpact: -0.636, to: 0.87 } },
          { name: "Mike Williams III", min: 4, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -1.024, reb: -0.047, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: -0.769 } }
        ]
      }
    },
      {
      id: "401924898",
      line: "Utah State Aggies 71 @ New Mexico Lobos 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UtSt", name: "Utah State Aggies", score: 71,
        players: [
          { name: "Will Hornseth", min: 23, pts: 6, reb: 10, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 4, composite: -1.32, zScores: { pts: -0.206, reb: 2.383, ast: 0.276, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: -0.572, ftImpact: -4.08, to: 0.05 } },
          { name: "Karson Templin", min: 32, pts: 19, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 15, ftm: 4, fta: 4, composite: 3.79, zScores: { pts: 1.565, reb: 1.689, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: -0.06, ftImpact: 1.535, to: -0.769 } },
          { name: "Solomon Callaghan", min: 30, pts: 3, reb: 2, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.615, reb: -0.394, ast: 1.752, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -1.001, ftImpact: 0, to: -1.589 } },
          { name: "Mason Falslev", min: 31, pts: 11, reb: 1, ast: 4, stl: 5, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: 0.475, reb: -0.741, ast: 1.26, stl: 4.722, blk: -0.534, tpm: 0.149, fgImpact: -1.185, ftImpact: 0, to: -2.408 } },
          { name: "Dallin Hall", min: 37, pts: 14, reb: 4, ast: 3, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: -2.34, zScores: { pts: 0.884, reb: 0.3, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 0.246, ftImpact: -1.02, to: -3.228 } },
          { name: "Kingston Tosi", min: 24, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 3, composite: -4.85, zScores: { pts: -0.887, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: -1.656, to: 0.87 } },
          { name: "Connor Turnbull", min: 13, pts: 17, reb: 8, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 6.13, zScores: { pts: 1.292, reb: 1.689, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: 1.677, ftImpact: 0.768, to: 0.87 } },
          { name: "Brayden Boe", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "AJ Bates", min: 8, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.024, reb: -0.741, ast: -0.216, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.05 } }
        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: 77,
        players: [
          { name: "Federico Grani", min: 19, pts: 0, reb: 3, ast: 0, stl: 1, blk: 3, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -1.33, zScores: { pts: -1.024, reb: -0.047, ast: -0.709, stl: 0.385, blk: 4.34, tpm: -0.643, fgImpact: 0, ftImpact: -2.04, to: -1.589 } },
          { name: "Tunde Vahlberg Fasasi", min: 25, pts: 6, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: -0.206, reb: 1.342, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.94, fgImpact: 0.43, ftImpact: 0, to: 0.87 } },
          { name: "Hudson Mayes", min: 26, pts: 15, reb: 10, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 12, ftm: 5, fta: 7, composite: 0.74, zScores: { pts: 1.02, reb: 2.383, ast: -0.216, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.49, ftImpact: -0.121, to: -1.589 } },
          { name: "Uriah Tenette", min: 32, pts: 8, reb: 3, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 6, composite: -4.25, zScores: { pts: 0.066, reb: -0.047, ast: 1.26, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -0.919, ftImpact: -3.312, to: -1.589 } },
          { name: "Jake Hall", min: 39, pts: 40, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 6, fgm: 13, fga: 19, ftm: 8, fta: 9, composite: 13.27, zScores: { pts: 4.426, reb: -0.394, ast: 0.768, stl: 1.469, blk: -0.534, tpm: 4.107, fgImpact: 2.966, ftImpact: 2.051, to: -1.589 } },
          { name: "Fynn Lastring", min: 20, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: -0.615, reb: -0.741, ast: -0.709, stl: 0.385, blk: 1.091, tpm: 0.149, fgImpact: 0.041, ftImpact: 0, to: -0.769 } },
          { name: "Rytis Petraitis", min: 16, pts: 2, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.65, zScores: { pts: -0.751, reb: -0.394, ast: -0.216, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: 0.05 } },
          { name: "Dax Hall", min: 9, pts: 1, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -4.02, zScores: { pts: -0.887, reb: -1.088, ast: -0.709, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -1.042, ftImpact: -0.636, to: 0.05 } },
          { name: "Chris Howell", min: 14, pts: 2, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.751, reb: -1.088, ast: -0.216, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } }
        ]
      }
    },
      {
      id: "401924745",
      line: "Quinnipiac Bobcats 56 @ Yale Bulldogs 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUIN", name: "Quinnipiac Bobcats", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Yale", name: "Yale Bulldogs", score: 63,
        players: [
          { name: "Daniel Ogunyemi", min: 20, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.29, zScores: { pts: -0.751, reb: 0.995, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: -2.04, to: 0.05 } },
          { name: "Jack Sullivan", min: 20, pts: 4, reb: 5, ast: 3, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 5.06, zScores: { pts: -0.479, reb: 0.647, ast: 0.768, stl: 0.385, blk: 4.34, tpm: -0.643, fgImpact: 0.041, ftImpact: 0.768, to: -0.769 } },
          { name: "Riley Fox", min: 34, pts: 20, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 4.57, zScores: { pts: 1.701, reb: -0.047, ast: -0.216, stl: 0.385, blk: -0.534, tpm: 2.524, fgImpact: -0.06, ftImpact: 0.768, to: 0.05 } },
          { name: "Jordan Brathwaite", min: 33, pts: 5, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -0.342, reb: -0.394, ast: 1.26, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.265, ftImpact: 0, to: 0.05 } },
          { name: "Trevor Mullin", min: 36, pts: 24, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 14, ftm: 9, fta: 10, composite: 6.93, zScores: { pts: 2.246, reb: 0.647, ast: 1.26, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.287, ftImpact: 2.435, to: 0.05 } },
          { name: "Connor May", min: 27, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.27, zScores: { pts: -0.206, reb: -0.047, ast: -0.216, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.123, ftImpact: 0, to: 0.87 } },
          { name: "Jonas Oware", min: 12, pts: 2, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.751, reb: 0.647, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Courtney Wallace", min: 18, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -6.59, zScores: { pts: -1.024, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -2.78, ftImpact: 0, to: 0.05 } }
        ]
      }
    },
      {
      id: "401923263",
      line: "Davidson Wildcats 78 @ Florida Atlantic Owls 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "David", name: "Davidson Wildcats", score: 78,
        players: [
          { name: "Josh Scovens", min: 32, pts: 11, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: 0.89, zScores: { pts: 0.475, reb: 0.995, ast: 0.276, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.837, ftImpact: -0.636, to: 0.87 } },
          { name: "Jackson Keith", min: 26, pts: 7, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: -0.07, reb: -0.047, ast: 0.768, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.818, ftImpact: 0, to: -0.769 } },
          { name: "Ian Platteeuw", min: 27, pts: 15, reb: 9, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 1.9, zScores: { pts: 1.02, reb: 2.036, ast: 0.768, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.941, ftImpact: -1.272, to: -1.589 } },
          { name: "Sam Brown", min: 31, pts: 5, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -0.342, reb: -0.047, ast: 1.752, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.96, ftImpact: 0, to: -0.769 } },
          { name: "Nick Janowski", min: 29, pts: 18, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 1.48, zScores: { pts: 1.429, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.594, ftImpact: 0.899, to: 0.05 } },
          { name: "Tom Stoiber", min: 8, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.342, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.43, ftImpact: 0, to: 0.05 } },
          { name: "JaQualon Roberts", min: 13, pts: 2, reb: 4, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.2, zScores: { pts: -0.751, reb: 0.3, ast: -0.709, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.05 } },
          { name: "Nick Coval", min: 14, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.49, zScores: { pts: -0.07, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.306, ftImpact: 1.535, to: 0.05 } },
          { name: "John Carter Jr.", min: 19, pts: 8, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: 0.56, zScores: { pts: 0.066, reb: -0.047, ast: -0.709, stl: 0.385, blk: 1.091, tpm: 0.94, fgImpact: 0.818, ftImpact: -2.04, to: 0.05 } }
        ]
      },
      home: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 72,
        players: [
          { name: "Josh Harris", min: 31, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -0.479, reb: 1.342, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -1.308, ftImpact: 0, to: 0.05 } },
          { name: "Tacko Ifaola", min: 26, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.066, reb: 0.3, ast: -0.709, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: 1.554, ftImpact: 0, to: 0.87 } },
          { name: "Felipe Quinones", min: 38, pts: 10, reb: 1, ast: 9, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 3, composite: -2.18, zScores: { pts: 0.339, reb: -0.741, ast: 3.721, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.205, ftImpact: -3.06, to: -0.769 } },
          { name: "Jelani Hamilton", min: 34, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: 0.203, reb: 0.3, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 1.732, fgImpact: -1.962, ftImpact: 0, to: -0.769 } },
          { name: "Kanaan Carlyle", min: 37, pts: 39, reb: 3, ast: 4, stl: 4, blk: 0, to: 1, tpm: 6, fgm: 13, fga: 20, ftm: 7, fta: 8, composite: 17.05, zScores: { pts: 4.29, reb: -0.047, ast: 1.26, stl: 3.637, blk: -0.534, tpm: 4.107, fgImpact: 2.618, ftImpact: 1.667, to: 0.05 } },
          { name: "David Musis", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Mason Porter-Brown", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.69, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -1.39, ftImpact: 0, to: 0.05 } },
          { name: "Kieran Mullen", min: 12, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.751, reb: 0.3, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.654, ftImpact: 0, to: 0.05 } },
          { name: "Milhan Charles", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.024, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.05 } }
        ]
      }
    },
      {
      id: "401921098",
      line: "Rice Owls 115 @ Arkansas State Red Wolves 118 (Final/3OT)",
      completed: true,
      statusText: "Final/3OT",
      away: {
        abbr: "Rice", name: "Rice Owls", score: 115,
        players: [
          { name: "Eternity Eguagie", min: 18, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -3.26, zScores: { pts: -0.206, reb: -0.047, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -1.308, ftImpact: -0.252, to: 0.05 } },
          { name: "Jimmy Oladokun Jr.", min: 25, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.751, reb: 0.995, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.654, ftImpact: 0, to: 0.05 } },
          { name: "Jaxson Thompson", min: 35, pts: 39, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 14, fga: 23, ftm: 11, fta: 13, composite: 9.65, zScores: { pts: 4.29, reb: -0.741, ast: 1.26, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: 2.312, ftImpact: 2.182, to: 0.05 } },
          { name: "Carmelo Adkins", min: 43, pts: 16, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 20, ftm: 3, fta: 3, composite: 2.12, zScores: { pts: 1.156, reb: 1.342, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 1.732, fgImpact: -3.269, ftImpact: 1.152, to: 0.87 } },
          { name: "Jacob Dar", min: 48, pts: 16, reb: 14, ast: 2, stl: 1, blk: 4, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: 13.59, zScores: { pts: 1.156, reb: 3.772, ast: 0.276, stl: 0.385, blk: 5.964, tpm: 0.94, fgImpact: -0.49, ftImpact: 1.535, to: 0.05 } },
          { name: "Alexander Leeth", min: 15, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -1.024, reb: 0.647, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Jarne Elouna Eyenga", min: 30, pts: 12, reb: 11, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 3.85, zScores: { pts: 0.611, reb: 2.73, ast: -0.216, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: -0.224, ftImpact: 0.899, to: 0.05 } },
          { name: "Tristan Vukotic", min: 8, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.37, zScores: { pts: -0.342, reb: -0.394, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.43, ftImpact: 0.384, to: 0.05 } },
          { name: "Kaiden Myers", min: 14, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.39, zScores: { pts: 0.066, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -0.265, ftImpact: 0.768, to: 0.87 } },
          { name: "Dallas Hobbs", min: 39, pts: 11, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 15, ftm: 2, fta: 2, composite: -1.77, zScores: { pts: 0.475, reb: -0.741, ast: 0.768, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: -2.268, ftImpact: 0.768, to: -0.769 } }
        ]
      },
      home: {
        abbr: "ARST", name: "Arkansas State Red Wolves", score: 118,
        players: [

        ]
      }
    },
      {
      id: "401917984",
      line: "UL Monroe Warhawks 68 @ Tulane Green Wave 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ULM", name: "UL Monroe Warhawks", score: 68,
        players: [

        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 88,
        players: [
          { name: "Tyler Ringgold", min: 31, pts: 17, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 4.55, zScores: { pts: 1.292, reb: -0.047, ast: 0.276, stl: -0.7, blk: 1.091, tpm: 1.732, fgImpact: 1.677, ftImpact: 0, to: -0.769 } },
          { name: "Ryan Blount", min: 32, pts: 10, reb: 12, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 2.35, zScores: { pts: 0.339, reb: 3.077, ast: -0.216, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: -0.183, ftImpact: 0.384, to: -1.589 } },
          { name: "Krystian Lewis", min: 33, pts: 26, reb: 4, ast: 5, stl: 2, blk: 0, to: 3, tpm: 7, fgm: 9, fga: 18, ftm: 1, fta: 1, composite: 9.57, zScores: { pts: 2.519, reb: 0.3, ast: 1.752, stl: 1.469, blk: -0.534, tpm: 4.899, fgImpact: 0.369, ftImpact: 0.384, to: -1.589 } },
          { name: "Josiah Moore", min: 27, pts: 10, reb: 6, ast: 7, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 4.05, zScores: { pts: 0.339, reb: 0.995, ast: 2.736, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: 0.512, ftImpact: 0.768, to: -1.589 } },
          { name: "KJ Greene", min: 31, pts: 8, reb: 2, ast: 6, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 4.23, zScores: { pts: 0.066, reb: -0.394, ast: 2.244, stl: 1.469, blk: 2.715, tpm: -0.643, fgImpact: 0.818, ftImpact: -1.272, to: -0.769 } },
          { name: "Carson Schwieger", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "Luke Cronin", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Jordann Dumont", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Dame Salane", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Noah Mister", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Ryan Meltzer", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Robert Moore", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "TJ Nadeau", min: 23, pts: 17, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 3.67, zScores: { pts: 1.292, reb: -0.394, ast: -0.216, stl: 0.385, blk: -0.534, tpm: 3.316, fgImpact: 0.594, ftImpact: 0, to: -0.769 } }
        ]
      }
    },
      {
      id: "401926869",
      line: "Milwaukee Panthers 76 @ Oregon State Beavers 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "MILW", name: "Milwaukee Panthers", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 85,
        players: [
          { name: "DeShawn Gory", min: 39, pts: 6, reb: 6, ast: 7, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 11, ftm: 2, fta: 2, composite: -0.7, zScores: { pts: -0.206, reb: 0.995, ast: 2.736, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -2.35, ftImpact: 0.768, to: -0.769 } },
          { name: "Xavion Staton", min: 37, pts: 13, reb: 7, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 7, composite: 2.78, zScores: { pts: 0.748, reb: 1.342, ast: -0.216, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 1.595, ftImpact: -2.928, to: 0.87 } },
          { name: "Dennis Evans", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.751, reb: -0.047, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: 0.87 } },
          { name: "Josiah Lake II", min: 36, pts: 22, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 12, ftm: 4, fta: 9, composite: 2.04, zScores: { pts: 1.974, reb: 0.3, ast: 0.768, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: 1.718, ftImpact: -3.564, to: 0.05 } },
          { name: "Legend Smiley", min: 31, pts: 15, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.91, zScores: { pts: 1.02, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 3.316, fgImpact: 0.553, ftImpact: 0, to: 0.87 } },
          { name: "Kahu Treacher", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Peteris Pinnis", min: 9, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: -0.751, reb: 0.647, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.05 } },
          { name: "Jackson Rasmussen", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.01, zScores: { pts: -0.615, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.306, ftImpact: -0.636, to: 0.87 } },
          { name: "Jemai Lake", min: 21, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -2.1, zScores: { pts: -0.342, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -1.349, ftImpact: 0.768, to: 0.87 } },
          { name: "Chris Johnson", min: 33, pts: 17, reb: 1, ast: 2, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 8, ftm: 9, fta: 10, composite: 1.07, zScores: { pts: 1.292, reb: -0.741, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: -0.572, ftImpact: 2.435, to: -2.408 } }
        ]
      }
    },
      {
      id: "401925821",
      line: "Western Carolina Catamounts 77 @ Charlotte 49ers 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WCU", name: "Western Carolina Catamounts", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 84,
        players: [
          { name: "Arden Conyers", min: 25, pts: 14, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: 0.71, zScores: { pts: 0.884, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 2.524, fgImpact: 0.164, ftImpact: -1.272, to: 0.05 } },
          { name: "Dylan Grant", min: 25, pts: 12, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 3.8, zScores: { pts: 0.611, reb: 1.342, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 1.207, ftImpact: 0.768, to: 0.87 } },
          { name: "Michael Walz", min: 24, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: -0.42, zScores: { pts: 0.066, reb: 0.3, ast: 0.276, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.818, ftImpact: 0.768, to: -0.769 } },
          { name: "Keyshuan Tillery", min: 33, pts: 31, reb: 5, ast: 2, stl: 1, blk: 1, to: 4, tpm: 3, fgm: 13, fga: 23, ftm: 2, fta: 4, composite: 5.23, zScores: { pts: 3.2, reb: 0.647, ast: 0.276, stl: 0.385, blk: 1.091, tpm: 1.732, fgImpact: 1.576, ftImpact: -1.272, to: -2.408 } },
          { name: "Chaze Harris", min: 28, pts: 6, reb: 6, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 3.05, zScores: { pts: -0.206, reb: 0.995, ast: 1.752, stl: 2.553, blk: -0.534, tpm: -0.643, fgImpact: -0.919, ftImpact: 0, to: 0.05 } },
          { name: "Miguel Allen", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Jayden Fort", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.98, zScores: { pts: -0.751, reb: -1.088, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0, ftImpact: 0.768, to: 0.05 } },
          { name: "Peyton Marshall", min: 16, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 6, composite: -2.47, zScores: { pts: -0.342, reb: 0.3, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: -1.908, to: 0.05 } },
          { name: "Lance Barnes", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.024, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Frank Oguche", min: 17, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.615, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.041, ftImpact: 0, to: 0.87 } },
          { name: "Jordi Rodriguez-Stegemeijer", min: 5, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.615, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.388, ftImpact: 0, to: 0.87 } }
        ]
      }
    },
      {
      id: "401922254",
      line: "West Florida Argonauts 72 @ Florida State Seminoles 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UWF", name: "West Florida Argonauts", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 93,
        players: [
          { name: "Sebastian Rancik", min: 30, pts: 24, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 9, ftm: 6, fta: 7, composite: 6.68, zScores: { pts: 2.246, reb: 1.342, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 2.76, ftImpact: 1.283, to: 0.05 } },
          { name: "Marcis Ponder", min: 20, pts: 14, reb: 10, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 6.22, zScores: { pts: 0.884, reb: 2.383, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 1.248, ftImpact: 1.535, to: 0.05 } },
          { name: "Kam Taylor", min: 24, pts: 11, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 2.29, zScores: { pts: 0.475, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.123, ftImpact: 1.535, to: 0.87 } },
          { name: "Brandon Bass Jr.", min: 25, pts: 12, reb: 6, ast: 2, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.41, zScores: { pts: 0.611, reb: 0.995, ast: 0.276, stl: -0.7, blk: 1.091, tpm: 2.524, fgImpact: 1.207, ftImpact: 0, to: -1.589 } },
          { name: "Anthony Robinson II", min: 28, pts: 8, reb: 4, ast: 8, stl: 2, blk: 0, to: 6, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -0.29, zScores: { pts: 0.066, reb: 0.3, ast: 3.228, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: 0.123, ftImpact: -0.252, to: -4.047 } },
          { name: "Alex Steen", min: 19, pts: 7, reb: 3, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 6, composite: -1.21, zScores: { pts: -0.07, reb: -0.047, ast: -0.216, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 0.43, ftImpact: -1.908, to: -0.769 } },
          { name: "Cooper Schwieger", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -2.11, zScores: { pts: -0.615, reb: -0.741, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: 0.388, ftImpact: -1.02, to: 0.05 } },
          { name: "Amare Robinson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Elisee Assui", min: 21, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: -0.87, zScores: { pts: 0.066, reb: -0.741, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: 0.777, ftImpact: -1.272, to: -0.769 } },
          { name: "Martay Barnes", min: 18, pts: 6, reb: 1, ast: 2, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.206, reb: -0.741, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: 0.43, ftImpact: 0, to: -3.228 } }
        ]
      }
    },
      {
      id: "401920722",
      line: "Eastern Washington Eagles 45 @ Wyoming Cowboys 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EWU", name: "Eastern Washington Eagles", score: 45,
        players: [

        ]
      },
      home: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 88,
        players: [
          { name: "Gavin Gores", min: 14, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.751, reb: 0.3, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.05 } },
          { name: "Renars Sondors", min: 14, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: -0.53, zScores: { pts: 0.475, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.471, ftImpact: 0.515, to: 0.05 } },
          { name: "Nasir Meyer", min: 24, pts: 17, reb: 8, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 4.86, zScores: { pts: 1.292, reb: 1.689, ast: 1.752, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 1.718, ftImpact: 0, to: -1.589 } },
          { name: "Uriyah Rojas", min: 26, pts: 13, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 1, composite: 2.55, zScores: { pts: 0.748, reb: -0.741, ast: 0.768, stl: 1.469, blk: -0.534, tpm: 1.732, fgImpact: 0.9, ftImpact: -1.02, to: -0.769 } },
          { name: "Khaden Bennett", min: 24, pts: 6, reb: 1, ast: 3, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 6, fta: 6, composite: 1.19, zScores: { pts: -0.206, reb: -0.741, ast: 0.768, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: -2.085, ftImpact: 2.303, to: -0.769 } },
          { name: "Chris Pohl", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Neil Summers", min: 18, pts: 8, reb: 7, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 6, composite: -0.4, zScores: { pts: 0.066, reb: 1.342, ast: 0.276, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 1.165, ftImpact: -3.312, to: -0.769 } },
          { name: "Mike Mora", min: 22, pts: 9, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 4.22, zScores: { pts: 0.203, reb: 1.689, ast: -0.709, stl: 0.385, blk: 1.091, tpm: 1.732, fgImpact: -0.224, ftImpact: 0, to: 0.05 } },
          { name: "Mattia De Martin", min: 13, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.22, zScores: { pts: -0.07, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 1.165, ftImpact: 0, to: 0.87 } },
          { name: "Kelan Gruver", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.024, reb: -1.088, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Madden Smiley", min: 14, pts: 5, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -1.29, zScores: { pts: -0.342, reb: -0.047, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.041, ftImpact: -1.272, to: 0.05 } },
          { name: "Canin Jefferson", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.615, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Parker Gerrits", min: 25, pts: 7, reb: 2, ast: 5, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: 2.54, zScores: { pts: -0.07, reb: -0.394, ast: 1.752, stl: 0.385, blk: 1.091, tpm: 0.149, fgImpact: -0.224, ftImpact: -1.02, to: 0.87 } }
        ]
      }
    },
      {
      id: "401919043",
      line: "Tennessee State Tigers 71 @ Oklahoma State Cowboys 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TNST", name: "Tennessee State Tigers", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 85,
        players: [
          { name: "Jordan Burks", min: 24, pts: 13, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 4.45, zScores: { pts: 0.748, reb: -0.047, ast: -0.216, stl: 0.385, blk: 1.091, tpm: 1.732, fgImpact: -0.878, ftImpact: 0.768, to: 0.87 } },
          { name: "Julius Halaifonua", min: 29, pts: 17, reb: 3, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 8, fga: 11, ftm: 1, fta: 2, composite: 6.28, zScores: { pts: 1.292, reb: -0.047, ast: 0.276, stl: 0.385, blk: 2.715, tpm: -0.643, fgImpact: 2.066, ftImpact: -0.636, to: 0.87 } },
          { name: "Anthony Felesi", min: 34, pts: 12, reb: 12, ast: 0, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 6.11, zScores: { pts: 0.611, reb: 3.077, ast: -0.709, stl: 0.385, blk: 2.715, tpm: 0.94, fgImpact: -0.142, ftImpact: 0, to: -0.769 } },
          { name: "Jacob Walker", min: 35, pts: 18, reb: 2, ast: 9, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 5.7, zScores: { pts: 1.429, reb: -0.394, ast: 3.721, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 1.289, ftImpact: 1.535, to: -1.589 } },
          { name: "Kashie Natt", min: 33, pts: 21, reb: 9, ast: 4, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 5, fga: 10, ftm: 8, fta: 8, composite: 8.94, zScores: { pts: 1.837, reb: 2.036, ast: 1.26, stl: -0.7, blk: 1.091, tpm: 1.732, fgImpact: 0.205, ftImpact: 3.071, to: -1.589 } },
          { name: "Latrell Allmond", min: 17, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Andrija Grbovic", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.81, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: -0.769 } },
          { name: "Benjamin Ahmed", min: 7, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.479, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.082, ftImpact: 0, to: 0.05 } },
          { name: "Luka Bogavac", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.05 } },
          { name: "Ryan Crotty", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Parker Robinson", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.024, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: -0.769 } }
        ]
      }
    },
      {
      id: "401926145",
      line: "UTSA Roadrunners 65 @ SIU Edwardsville Cougars 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 65,
        players: [
          { name: "Jayson Peterson", min: 27, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: 0.066, reb: -0.047, ast: -0.216, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 1.207, ftImpact: 0, to: 0.87 } },
          { name: "JJ Kelly", min: 32, pts: 13, reb: 6, ast: 0, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 3.81, zScores: { pts: 0.748, reb: 0.995, ast: -0.709, stl: 1.469, blk: 1.091, tpm: 0.94, fgImpact: -0.142, ftImpact: -0.636, to: 0.05 } },
          { name: "KJ Tenner", min: 35, pts: 20, reb: 1, ast: 5, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 9, fta: 11, composite: 5.38, zScores: { pts: 1.701, reb: -0.741, ast: 1.752, stl: 2.553, blk: -0.534, tpm: 0.149, fgImpact: -0.142, ftImpact: 1.415, to: -0.769 } },
          { name: "Shey Eberwein", min: 24, pts: 10, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 7, fta: 7, composite: 3.64, zScores: { pts: 0.339, reb: 0.647, ast: -0.709, stl: 0.385, blk: 1.091, tpm: 0.149, fgImpact: -1.001, ftImpact: 2.687, to: 0.05 } },
          { name: "Isaiah Watts", min: 20, pts: 3, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.615, reb: -0.047, ast: -0.216, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -1.349, ftImpact: 0, to: -1.589 } },
          { name: "Mike Broxton Jr.", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.751, reb: -0.741, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Ashton Smith", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Preston Turner", min: 17, pts: 4, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.53, zScores: { pts: -0.479, reb: 0.3, ast: -0.216, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: -0.252, to: 0.87 } },
          { name: "Josiah LeGree", min: 19, pts: 3, reb: 0, ast: 2, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.615, reb: -1.088, ast: 0.276, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -1.001, ftImpact: 0, to: -2.408 } },
          { name: "Isaiah Coleman", min: 13, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -6.19, zScores: { pts: -0.751, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -1.349, ftImpact: 0, to: -0.769 } }
        ]
      },
      home: {
        abbr: "SIUE", name: "SIU Edwardsville Cougars", score: 81,
        players: [

        ]
      }
    },
      {
      id: "401925831",
      line: "North Dakota State Bison 73 @ Boise State Broncos 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 97,
        players: [
          { name: "Dovydas Butka", min: 29, pts: 21, reb: 10, ast: 4, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 10, fga: 12, ftm: 1, fta: 3, composite: 8.7, zScores: { pts: 1.837, reb: 2.383, ast: 1.26, stl: 0.385, blk: 2.715, tpm: -0.643, fgImpact: 3.19, ftImpact: -1.656, to: -0.769 } },
          { name: "Spencer Ahrens", min: 25, pts: 18, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 4.97, zScores: { pts: 1.429, reb: -0.394, ast: 1.26, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 1.33, ftImpact: 0.768, to: 0.87 } },
          { name: "Pearson Carmichael", min: 27, pts: 16, reb: 5, ast: 1, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.23, zScores: { pts: 1.156, reb: 0.647, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 2.524, fgImpact: 0.941, ftImpact: 0, to: -1.589 } },
          { name: "Aginaldo Neto", min: 29, pts: 6, reb: 1, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: -0.206, reb: -0.741, ast: 2.244, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.224, ftImpact: 0, to: 0.05 } },
          { name: "Damari Wheeler-Thomas", min: 27, pts: 17, reb: 2, ast: 8, stl: 3, blk: 0, to: 3, tpm: 5, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 9.19, zScores: { pts: 1.292, reb: -0.394, ast: 3.228, stl: 2.553, blk: -0.534, tpm: 3.316, fgImpact: 0.553, ftImpact: 0.768, to: -1.589 } },
          { name: "Jikany Deang", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Bhan Buom", min: 6, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.024, reb: -1.088, ast: 0.276, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.05 } },
          { name: "Jerquarius Stanback", min: 3, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.751, reb: -1.088, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: 0.05 } },
          { name: "Ethan Lathan", min: 9, pts: 2, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.751, reb: -0.741, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: 0.05 } },
          { name: "Brady Hennig", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Julian Bowie", min: 17, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.342, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -1.308, ftImpact: 0, to: 0.87 } },
          { name: "Rayzhon Bergersen", min: 24, pts: 10, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.68, zScores: { pts: 0.339, reb: 0.3, ast: -0.216, stl: 1.469, blk: -0.534, tpm: 0.94, fgImpact: 0.512, ftImpact: 0, to: 0.87 } }
        ]
      }
    },
      {
      id: "401917552",
      line: "Portland Pilots 60 @ Stanford Cardinal 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Portl", name: "Portland Pilots", score: 60,
        players: [
          { name: "Timo George", min: 24, pts: 7, reb: 7, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 1.98, zScores: { pts: -0.07, reb: 1.342, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 1.165, ftImpact: -0.636, to: 0.05 } },
          { name: "Kaia Isaac", min: 33, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.63, zScores: { pts: -0.615, reb: -0.394, ast: -0.216, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -0.654, ftImpact: -0.636, to: -2.408 } },
          { name: "Riley Parker", min: 31, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 11, ftm: 1, fta: 1, composite: -2.49, zScores: { pts: -0.206, reb: -0.047, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -2.35, ftImpact: 0.384, to: 0.05 } },
          { name: "Jaxon Olvera", min: 25, pts: 16, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 6, composite: 0.48, zScores: { pts: 1.156, reb: 0.3, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -0.837, ftImpact: -0.505, to: 0.87 } },
          { name: "Hunter Adam", min: 31, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: 0.339, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: 0.859, ftImpact: 0, to: 0.87 } },
          { name: "Henry Sewell", min: 13, pts: 3, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -0.2, zScores: { pts: -0.615, reb: 0.3, ast: -0.709, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 0.041, ftImpact: -0.636, to: 0.05 } },
          { name: "Austin Foxwell", min: 8, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.342, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.43, ftImpact: 0, to: 0.87 } },
          { name: "Dante Censori-Hercules", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.05 } },
          { name: "RJ Nance Jr.", min: 25, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: 0.339, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.142, ftImpact: 0, to: 0.05 } },
          { name: "Carlin Briggs", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.024, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.05 } }
        ]
      },
      home: {
        abbr: "Stan", name: "Stanford Cardinal", score: 81,
        players: [
          { name: "Evan Stinson", min: 16, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.38, zScores: { pts: -0.342, reb: -0.394, ast: 0.276, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.306, ftImpact: 0.132, to: 0.05 } },
          { name: "Nick Townsend", min: 22, pts: 9, reb: 7, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 4.33, zScores: { pts: 0.203, reb: 1.342, ast: 1.752, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.164, ftImpact: 0, to: 0.87 } },
          { name: "Austin Maurer", min: 24, pts: 3, reb: 7, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 2.7, zScores: { pts: -0.615, reb: 1.342, ast: -0.216, stl: 0.385, blk: 1.091, tpm: 0.149, fgImpact: -0.306, ftImpact: 0, to: 0.87 } },
          { name: "Aziz Olajuwon", min: 19, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 12, ftm: 0, fta: 0, composite: -5.18, zScores: { pts: -0.342, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -2.698, ftImpact: 0, to: 0.05 } },
          { name: "Julius Price", min: 31, pts: 22, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 8, fga: 12, ftm: 1, fta: 1, composite: 8.87, zScores: { pts: 1.974, reb: 0.647, ast: 1.752, stl: 0.385, blk: -0.534, tpm: 3.316, fgImpact: 1.718, ftImpact: 0.384, to: -0.769 } },
          { name: "Drew Anderson", min: 6, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.751, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: 0.87 } },
          { name: "Donavin Young", min: 11, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -1.024, reb: -0.047, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "Aidan Cammann", min: 16, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0, zScores: { pts: 0.203, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.818, ftImpact: 0.768, to: 0.05 } },
          { name: "Tallis Toure", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Myles Jones", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Elias Obenyah", min: 25, pts: 19, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 5.37, zScores: { pts: 1.565, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 1.732, fgImpact: 2.066, ftImpact: 0, to: 0.87 } },
          { name: "Isaiah Rogers", min: 13, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.751, reb: -0.394, ast: -0.216, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -1.349, ftImpact: 0, to: 0.87 } },
          { name: "Anthony Batson Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Christian Bliss", min: 13, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.342, reb: -0.394, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.082, ftImpact: 0, to: 0.05 } }
        ]
      }
    },
      {
      id: "401911255",
      line: "South Florida Bulls 87 @ Saint Louis Billikens 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SoFL", name: "South Florida Bulls", score: 87,
        players: [
          { name: "Garrett Johnson", min: 31, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.14, zScores: { pts: -0.342, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.96, ftImpact: 0, to: 0.87 } },
          { name: "Zayden High", min: 32, pts: 17, reb: 6, ast: 1, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 10, ftm: 5, fta: 6, composite: 3.42, zScores: { pts: 1.292, reb: 0.995, ast: -0.216, stl: 1.469, blk: 1.091, tpm: -0.643, fgImpact: 0.941, ftImpact: 0.899, to: -2.408 } },
          { name: "Chris Davis Jr.", min: 35, pts: 18, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 5.79, zScores: { pts: 1.429, reb: 0.3, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 2.524, fgImpact: 0.594, ftImpact: 0.768, to: 0.05 } },
          { name: "Sonny Wilson", min: 37, pts: 23, reb: 3, ast: 8, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 11, fga: 16, ftm: 0, fta: 0, composite: 7.88, zScores: { pts: 2.11, reb: -0.047, ast: 3.228, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 2.536, ftImpact: 0, to: 0.05 } },
          { name: "Mike James", min: 18, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: -0.342, reb: 0.647, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.265, ftImpact: 0, to: 0.87 } },
          { name: "Tiefing Diawara", min: 8, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -1.024, reb: 0.647, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "Andrej Shoshkikj", min: 9, pts: 3, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.615, reb: -1.088, ast: -0.709, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -1.349, ftImpact: 0, to: 0.87 } },
          { name: "Josh Omojafo", min: 30, pts: 16, reb: 2, ast: 0, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 5, fta: 7, composite: 2.23, zScores: { pts: 1.156, reb: -0.394, ast: -0.709, stl: 2.553, blk: -0.534, tpm: 0.149, fgImpact: 0.9, ftImpact: -0.121, to: -0.769 } }
        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 84,
        players: [
          { name: "Sheek Pearson", min: 11, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.67, zScores: { pts: -0.479, reb: -0.741, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.306, ftImpact: 0.768, to: 0.05 } },
          { name: "Ishan Sharma", min: 32, pts: 15, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 10, ftm: 4, fta: 6, composite: 1.73, zScores: { pts: 1.02, reb: -0.394, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 1.732, fgImpact: -0.531, ftImpact: -0.505, to: 0.87 } },
          { name: "Amari McCottry", min: 28, pts: 9, reb: 3, ast: 6, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 3, composite: -0.74, zScores: { pts: 0.203, reb: -0.047, ast: 2.244, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -0.183, ftImpact: -1.656, to: -1.589 } },
          { name: "Quentin Jones", min: 37, pts: 16, reb: 8, ast: 1, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 13, ftm: 2, fta: 4, composite: 4.25, zScores: { pts: 1.156, reb: 1.689, ast: -0.216, stl: 2.553, blk: 1.091, tpm: 0.94, fgImpact: -0.101, ftImpact: -1.272, to: -1.589 } },
          { name: "Trey Green", min: 22, pts: 3, reb: 1, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -0.615, reb: -0.741, ast: 1.752, stl: 1.469, blk: -0.534, tpm: 0.149, fgImpact: -1.349, ftImpact: 0, to: 0.05 } },
          { name: "Alon Michaeli", min: 13, pts: 6, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 1.1, zScores: { pts: -0.206, reb: 0.995, ast: 0.276, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: 0.082, ftImpact: -0.636, to: 0.05 } },
          { name: "Jax Kerr", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.02, zScores: { pts: -0.342, reb: -0.741, ast: -0.709, stl: -0.7, blk: 2.715, tpm: 0.149, fgImpact: 0.777, ftImpact: 0, to: 0.87 } },
          { name: "Luke Laczkowski", min: 5, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.615, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.041, ftImpact: 0, to: 0.87 } },
          { name: "Cam Hutson", min: 19, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.53, zScores: { pts: -0.342, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.041, ftImpact: 0.768, to: 0.05 } },
          { name: "Kellen Thames", min: 20, pts: 18, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 7, fta: 7, composite: 5.95, zScores: { pts: 1.429, reb: 1.342, ast: 0.276, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 1.248, ftImpact: 2.687, to: 0.05 } }
        ]
      }
    },
      {
      id: "401925067",
      line: "Nicholls Colonels 61 @ Texas State Bobcats 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NICH", name: "Nicholls Colonels", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 82,
        players: [
          { name: "DJ Hall", min: 30, pts: 15, reb: 3, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 8, ftm: 1, fta: 1, composite: 2.76, zScores: { pts: 1.02, reb: -0.047, ast: -0.216, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 2.372, ftImpact: 0.384, to: -1.589 } },
          { name: "Paul Djobet", min: 28, pts: 11, reb: 4, ast: 3, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 5.78, zScores: { pts: 0.475, reb: 0.3, ast: 0.768, stl: 2.553, blk: 1.091, tpm: 0.94, fgImpact: 0.859, ftImpact: 0.384, to: -1.589 } },
          { name: "Robert Fields", min: 23, pts: 4, reb: 8, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.479, reb: 1.689, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.43, ftImpact: 0, to: -0.769 } },
          { name: "Dimp Pernell", min: 19, pts: 13, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: 0.748, reb: -1.088, ast: 0.276, stl: -0.7, blk: -0.534, tpm: 1.732, fgImpact: 0.9, ftImpact: 0, to: 0.87 } },
          { name: "Kaden Gumbs", min: 12, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.206, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.471, ftImpact: 0, to: 0.87 } },
          { name: "King Sanders", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "David Abisogun", min: 8, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.14, zScores: { pts: -0.887, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: -0.636, to: 0.87 } },
          { name: "Kole Grandison", min: 8, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.33, zScores: { pts: -0.342, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.43, ftImpact: 0.384, to: 0.87 } },
          { name: "Ronald Jessamy", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -0.751, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.306, ftImpact: 0, to: 0.05 } },
          { name: "KJ Younger", min: 11, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -2.085, ftImpact: 0, to: -0.769 } },
          { name: "Ky Pernell", min: 11, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -0.615, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.041, ftImpact: 0, to: 0.05 } },
          { name: "Quel'Ron House", min: 26, pts: 17, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 2, fta: 3, composite: 1.42, zScores: { pts: 1.292, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 2.372, ftImpact: -0.252, to: 0.05 } },
          { name: "Caleb Steger", min: 11, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 5, fta: 6, composite: -1.9, zScores: { pts: -0.342, reb: -0.047, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0.899, to: 0.87 } },
          { name: "Randy Livingston Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.85, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: -1.02, to: 0.87 } }
        ]
      }
    },
      {
      id: "401916320",
      line: "Lipscomb Bisons 71 @ Ohio State Buckeyes 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIP", name: "Lipscomb Bisons", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 93,
        players: [
          { name: "Andrija Jelavic", min: 22, pts: 15, reb: 10, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 3, fta: 3, composite: 5.98, zScores: { pts: 1.02, reb: 2.383, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 2.331, ftImpact: 1.152, to: 0.05 } },
          { name: "Anthony Thompson", min: 20, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -1.24, zScores: { pts: -0.07, reb: 1.342, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.572, ftImpact: -1.02, to: 0.87 } },
          { name: "Amare Bynum", min: 30, pts: 27, reb: 11, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 11, fga: 17, ftm: 2, fta: 4, composite: 5.32, zScores: { pts: 2.655, reb: 2.73, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 1.732, fgImpact: 2.189, ftImpact: -1.272, to: -0.769 } },
          { name: "Justin Pippen", min: 26, pts: 9, reb: 1, ast: 10, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 11, ftm: 3, fta: 4, composite: 3.38, zScores: { pts: 0.203, reb: -0.741, ast: 4.213, stl: 1.469, blk: -0.534, tpm: 0.94, fgImpact: -2.35, ftImpact: 0.132, to: 0.05 } },
          { name: "John Mobley Jr.", min: 31, pts: 20, reb: 1, ast: 7, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 9.81, zScores: { pts: 1.701, reb: -0.741, ast: 2.736, stl: 1.469, blk: -0.534, tpm: 2.524, fgImpact: 0.246, ftImpact: 1.535, to: 0.87 } },
          { name: "Lee Aaliya", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "Alex Smith", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Josh Ojianwuna", min: 12, pts: 2, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.751, reb: 0.3, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.05 } },
          { name: "Ivan Njegovan", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -0.56, zScores: { pts: -1.024, reb: -0.047, ast: -0.709, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 0, ftImpact: -1.02, to: 0.87 } },
          { name: "Jimmie Williams", min: 14, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 0.42, zScores: { pts: 0.203, reb: -0.047, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: -0.613, ftImpact: 1.535, to: 0.05 } },
          { name: "Braylen Nash", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "LJ Smith", min: 18, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.479, reb: -0.741, ast: 0.768, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.613, ftImpact: 0, to: 0.05 } },
          { name: "Curtis Givens III", min: 17, pts: 0, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.024, reb: -0.047, ast: 0.276, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -1.042, ftImpact: 0, to: 0.05 } }
        ]
      }
    },
      {
      id: "401929182",
      line: "South Dakota State Jackrabbits 79 @ Fresno State Bulldogs 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDST", name: "South Dakota State Jackrabbits", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 81,
        players: [
          { name: "Bradey Henige", min: 27, pts: 17, reb: 8, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 3, fta: 4, composite: 7.51, zScores: { pts: 1.292, reb: 1.689, ast: -0.216, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 2.372, ftImpact: 0.132, to: 0.87 } },
          { name: "Roger Fabrega Urpina", min: 33, pts: 6, reb: 3, ast: 10, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 11, ftm: 0, fta: 1, composite: 2.52, zScores: { pts: -0.206, reb: -0.047, ast: 4.213, stl: 1.469, blk: -0.534, tpm: 0.94, fgImpact: -2.35, ftImpact: -1.02, to: 0.05 } },
          { name: "Brian Amuneke", min: 37, pts: 17, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 3, fta: 3, composite: 0.67, zScores: { pts: 1.292, reb: -0.394, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -0.101, ftImpact: 1.152, to: -0.769 } },
          { name: "Dragos Lungu", min: 34, pts: 14, reb: 7, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 7, fta: 7, composite: 3.38, zScores: { pts: 0.884, reb: 1.342, ast: 0.768, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -1.267, ftImpact: 2.687, to: 0.05 } },
          { name: "Ross Candelino", min: 37, pts: 16, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 6, fta: 6, composite: 6.01, zScores: { pts: 1.156, reb: -0.047, ast: 0.768, stl: 0.385, blk: -0.534, tpm: 0.94, fgImpact: 0.164, ftImpact: 2.303, to: 0.87 } },
          { name: "Marko Vuckovic", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.615, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.306, ftImpact: 0, to: 0.87 } },
          { name: "Rylan Parsley", min: 12, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.65, zScores: { pts: -0.479, reb: -0.047, ast: -0.709, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: -0.654, ftImpact: -0.636, to: 0.87 } },
          { name: "Baye Fall", min: 14, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.74, zScores: { pts: -0.479, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0.768, to: 0.87 } }
        ]
      }
    },
      {
      id: "401925830",
      line: "North Texas Mean Green 62 @ Drake Bulldogs 47 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "N TX", name: "North Texas Mean Green", score: 62,
        players: [
          { name: "Ousmane Ndour", min: 19, pts: 8, reb: 11, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 3, composite: -0.03, zScores: { pts: 0.066, reb: 2.73, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.859, ftImpact: -3.06, to: 0.87 } },
          { name: "Aeneas Alexander", min: 31, pts: 11, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 4, fta: 6, composite: 0.5, zScores: { pts: 0.475, reb: -0.394, ast: -0.216, stl: 1.469, blk: 1.091, tpm: 0.149, fgImpact: -1.614, ftImpact: -0.505, to: 0.05 } },
          { name: "Je'Shawn Stevenson", min: 31, pts: 12, reb: 3, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 3.78, zScores: { pts: 0.611, reb: -0.047, ast: 0.768, stl: 0.385, blk: 1.091, tpm: 0.94, fgImpact: -0.837, ftImpact: 0, to: 0.87 } },
          { name: "Amar Amkou", min: 14, pts: 3, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.72, zScores: { pts: -0.615, reb: -0.047, ast: 0.276, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: -0.636, to: 0.05 } },
          { name: "Cash Chavis", min: 33, pts: 13, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 9, fta: 12, composite: 0.16, zScores: { pts: 0.748, reb: 0.3, ast: 0.276, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -0.265, ftImpact: 0.395, to: -1.589 } },
          { name: "TJ Crumble", min: 19, pts: 4, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 3, composite: -1.13, zScores: { pts: -0.479, reb: -1.088, ast: -0.709, stl: 0.385, blk: 1.091, tpm: -0.643, fgImpact: -0.306, ftImpact: -0.252, to: 0.87 } },
          { name: "Braylon Barnes", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.347, ftImpact: 0, to: 0.87 } },
          { name: "EJ Horton", min: 22, pts: 7, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.55, zScores: { pts: -0.07, reb: 0.995, ast: 0.276, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: 0.123, ftImpact: 0, to: -0.769 } },
          { name: "Marcus Zelee", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.05 } },
          { name: "Cole Franklin", min: 26, pts: 4, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.04, zScores: { pts: -0.479, reb: 1.342, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: 0.768, to: 0.87 } }
        ]
      },
      home: {
        abbr: "Drake", name: "Drake Bulldogs", score: 47,
        players: [
          { name: "Gabe Oldham", min: 26, pts: 5, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.69, zScores: { pts: -0.342, reb: 1.689, ast: -0.216, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.306, ftImpact: 0.132, to: -0.769 } },
          { name: "Jon Carroll", min: 30, pts: 16, reb: 8, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 11, ftm: 4, fta: 10, composite: -6.14, zScores: { pts: 1.156, reb: 1.689, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.594, ftImpact: -4.584, to: -2.408 } },
          { name: "Dre Kindell", min: 28, pts: 10, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 16, ftm: 2, fta: 2, composite: -1.43, zScores: { pts: 0.339, reb: -0.047, ast: -0.216, stl: 1.469, blk: -0.534, tpm: -0.643, fgImpact: -2.616, ftImpact: 0.768, to: 0.05 } },
          { name: "Owen Larson", min: 35, pts: 3, reb: 4, ast: 8, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 10, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: -0.615, reb: 0.3, ast: 3.228, stl: 2.553, blk: -0.534, tpm: 0.149, fgImpact: -2.739, ftImpact: 0, to: -0.769 } },
          { name: "Andrew Alia", min: 30, pts: 3, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.615, reb: 2.036, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -1.349, ftImpact: 0, to: 0.05 } },
          { name: "Justin Burns", min: 12, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.751, reb: -0.394, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: 0, to: -0.769 } },
          { name: "Griffen Goodbary", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.024, reb: -0.394, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Bryson Bahl", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "LJ Rush", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Dothan Ijadimbola", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Eli Shetlar", min: 21, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: 0.066, reb: 0.3, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.94, fgImpact: -0.919, ftImpact: 0, to: -1.589 } }
        ]
      }
    },
      {
      id: "401925898",
      line: "Norfolk State Spartans 59 @ Washington Huskies 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NORF", name: "Norfolk State Spartans", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Wash", name: "Washington Huskies", score: 68,
        players: [
          { name: "Nikola Dzepina", min: 37, pts: 17, reb: 9, ast: 1, stl: 1, blk: 2, to: 4, tpm: 2, fgm: 7, fga: 11, ftm: 1, fta: 3, composite: 4.42, zScores: { pts: 1.292, reb: 2.036, ast: -0.216, stl: 0.385, blk: 2.715, tpm: 0.94, fgImpact: 1.33, ftImpact: -1.656, to: -2.408 } },
          { name: "Ryan Beasley", min: 34, pts: 11, reb: 1, ast: 6, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: 2.39, zScores: { pts: 0.475, reb: -0.741, ast: 2.244, stl: 2.553, blk: -0.534, tpm: -0.643, fgImpact: -0.531, ftImpact: 1.152, to: -1.589 } },
          { name: "LeJuan Watts", min: 36, pts: 18, reb: 11, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 6, fta: 8, composite: 6.1, zScores: { pts: 1.429, reb: 2.73, ast: -0.216, stl: -0.7, blk: 2.715, tpm: -0.643, fgImpact: 1.289, ftImpact: 0.263, to: -0.769 } },
          { name: "Tayshawn Comer", min: 31, pts: 7, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 7, composite: -1.11, zScores: { pts: -0.07, reb: -0.394, ast: 1.26, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: -0.121, to: 0.05 } },
          { name: "Steele Venters", min: 30, pts: 4, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -1.29, zScores: { pts: -0.479, reb: 0.995, ast: -0.216, stl: 0.385, blk: -0.534, tpm: 0.149, fgImpact: -1.001, ftImpact: -0.636, to: 0.05 } },
          { name: "Wini Braga", min: 7, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 6, composite: -2.04, zScores: { pts: -0.206, reb: -0.741, ast: -0.709, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: 0.041, ftImpact: -0.505, to: 0.87 } },
          { name: "Jasir Rencher", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.024, reb: -0.741, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: -0.695, ftImpact: 0, to: 0.87 } },
          { name: "Harun Zrno", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.024, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.87 } },
          { name: "Parker Friedrichsen", min: 11, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.342, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.265, ftImpact: 0, to: 0.87 } }
        ]
      }
    },
      {
      id: "401911348",
      line: "Incarnate Word Cardinals 71 @ Grand Canyon Lopes 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIW", name: "Incarnate Word Cardinals", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 91,
        players: [
          { name: "Blake Barkley", min: 24, pts: 9, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -0.78, zScores: { pts: 0.203, reb: 0.3, ast: 0.276, stl: 0.385, blk: -0.534, tpm: -0.643, fgImpact: -0.183, ftImpact: -0.636, to: 0.05 } },
          { name: "Efe Demirel", min: 28, pts: 9, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 3, composite: 3.77, zScores: { pts: 0.203, reb: 1.342, ast: -0.709, stl: -0.7, blk: 1.091, tpm: -0.643, fgImpact: 1.165, ftImpact: 1.152, to: 0.87 } },
          { name: "Makaih Williams", min: 25, pts: 7, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 1.87, zScores: { pts: -0.07, reb: -0.047, ast: 0.768, stl: -0.7, blk: 1.091, tpm: 0.149, fgImpact: -0.96, ftImpact: 0.768, to: 0.87 } },
          { name: "Jaden Henley", min: 20, pts: 11, reb: 2, ast: 5, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 5.51, zScores: { pts: 0.475, reb: -0.394, ast: 1.752, stl: 0.385, blk: 1.091, tpm: 0.149, fgImpact: 0.471, ftImpact: 1.535, to: 0.05 } },
          { name: "Dylan Darling", min: 28, pts: 20, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 7.8, zScores: { pts: 1.701, reb: 0.3, ast: 1.752, stl: 0.385, blk: -0.534, tpm: 2.524, fgImpact: 1.677, ftImpact: 0.768, to: -0.769 } },
          { name: "Amarion Dickerson", min: 19, pts: 15, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 5.24, zScores: { pts: 1.02, reb: 0.3, ast: -0.709, stl: -0.7, blk: 1.091, tpm: 1.732, fgImpact: 1.636, ftImpact: 0, to: 0.87 } },
          { name: "Tyler Behrend", min: 12, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.342, reb: -0.741, ast: -0.709, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: 0.43, ftImpact: 0, to: 0.87 } },
          { name: "Micah Tucker", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.751, reb: -1.088, ast: -0.709, stl: -0.7, blk: -0.534, tpm: -0.643, fgImpact: 0.388, ftImpact: 0, to: 0.87 } },
          { name: "Jaden Zimmerman", min: 18, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -2.25, zScores: { pts: -0.07, reb: -0.741, ast: -0.216, stl: -0.7, blk: -0.534, tpm: 0.149, fgImpact: -0.96, ftImpact: 0.768, to: 0.05 } },
          { name: "Tre Holloman", min: 25, pts: 6, reb: 1, ast: 5, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.95, zScores: { pts: -0.206, reb: -0.741, ast: 1.752, stl: 1.469, blk: -0.534, tpm: 0.94, fgImpact: -0.96, ftImpact: 0, to: -0.769 } }
        ]
      }
    }
    ]
  },
    "2026-11-30": {
    games: [
      {
      id: "401920687",
      line: "Rider Broncs 49 @ UConn Huskies 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RID", name: "Rider Broncs", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "UConn", name: "UConn Huskies", score: 103,
        players: [
          { name: "Colben Landrew", min: 26, pts: 17, reb: 9, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 6.15, zScores: { pts: 1.519, reb: 2.055, ast: 1.269, stl: 1.403, blk: -0.533, tpm: 0.132, fgImpact: 0.472, ftImpact: 0.642, to: -0.808 } },
          { name: "Jayden Ross", min: 24, pts: 20, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 8.33, zScores: { pts: 1.99, reb: 0, ast: 0.751, stl: -0.725, blk: 0.937, tpm: 2.408, fgImpact: 1.336, ftImpact: 0.871, to: 0.762 } },
          { name: "Na'jai Hines", min: 23, pts: 14, reb: 9, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 6.43, zScores: { pts: 1.048, reb: 2.055, ast: -0.285, stl: 0.339, blk: 0.937, tpm: -0.627, fgImpact: 1.328, ftImpact: 0.871, to: 0.762 } },
          { name: "Braylon Mullins", min: 25, pts: 12, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 2.37, zScores: { pts: 0.734, reb: 0.343, ast: -0.285, stl: 0.339, blk: -0.533, tpm: 1.649, fgImpact: 0.029, ftImpact: -0.665, to: 0.762 } },
          { name: "Silas Demary Jr.", min: 23, pts: 10, reb: 2, ast: 5, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 3, composite: 2.87, zScores: { pts: 0.421, reb: -0.343, ast: 1.787, stl: 0.339, blk: 0.937, tpm: 0.132, fgImpact: -1.691, ftImpact: 1.307, to: -0.023 } },
          { name: "Egor Amosov", min: 7, pts: 2, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.835, reb: 0, ast: 0.751, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: -0.421, ftImpact: 0, to: 0.762 } },
          { name: "Jacob Ross", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "Isaiah Shaw", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "Oskar Giltay", min: 16, pts: 0, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.14, zScores: { pts: -1.148, reb: 0.685, ast: 0.233, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: -0.023 } },
          { name: "Elmir Dzafic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "Junior County", min: 14, pts: 12, reb: 1, ast: 1, stl: 4, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 7.3, zScores: { pts: 0.734, reb: -0.685, ast: -0.285, stl: 3.53, blk: 0.937, tpm: 1.649, fgImpact: 0.45, ftImpact: 0.206, to: 0.762 } },
          { name: "Nils Machowski", min: 13, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.33, zScores: { pts: -0.207, reb: -0.685, ast: -0.285, stl: -0.725, blk: -0.533, tpm: 0.132, fgImpact: 0.871, ftImpact: -0.665, to: 0.762 } },
          { name: "Jaye Nash", min: 2, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -0.835, reb: -1.028, ast: -0.285, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0.435, ftImpact: 0, to: 0.762 } },
          { name: "Solo Ball", min: 20, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 1, composite: -0.38, zScores: { pts: 0.107, reb: 0, ast: 0.233, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: 0.029, ftImpact: -1.1, to: 0.762 } }
        ]
      }
    },
      {
      id: "401919034",
      line: "Southeast Missouri State Redhawks 70 @ Wichita State Shockers 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SEMO", name: "Southeast Missouri State Redhawks", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 97,
        players: [
          { name: "Dillon Battie", min: 19, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -4.82, zScores: { pts: -0.207, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: 0.132, fgImpact: -0.421, ftImpact: -1.994, to: 0.762 } },
          { name: "William Berg", min: 24, pts: 21, reb: 12, ast: 1, stl: 0, blk: 4, to: 4, tpm: 0, fgm: 7, fga: 10, ftm: 7, fta: 10, composite: 8.07, zScores: { pts: 2.147, reb: 3.083, ast: -0.285, stl: -0.725, blk: 5.346, tpm: -0.627, fgImpact: 1.764, ftImpact: -0.252, to: -2.378 } },
          { name: "Kenyon Giles", min: 30, pts: 22, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 10.81, zScores: { pts: 2.303, reb: -0.343, ast: 0.233, stl: 1.403, blk: -0.533, tpm: 3.925, fgImpact: 2.192, ftImpact: 0.871, to: 0.762 } },
          { name: "Bryce Heard", min: 15, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.835, reb: -0.343, ast: -0.285, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: -0.849, ftImpact: 0, to: 0.762 } },
          { name: "Jahari Long", min: 26, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.678, reb: -0.343, ast: -0.285, stl: -0.725, blk: 0.937, tpm: 0.132, fgImpact: -1.277, ftImpact: 0, to: -0.808 } },
          { name: "Emmanuel Okorafor", min: 8, pts: 9, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 3.46, zScores: { pts: 0.264, reb: 0, ast: -0.803, stl: -0.725, blk: 2.407, tpm: -0.627, fgImpact: 0.878, ftImpact: 1.307, to: 0.762 } },
          { name: "Jaret Valencia", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.835, reb: -0.343, ast: -0.803, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: 0.007, ftImpact: 0, to: 0.762 } },
          { name: "Henry Thengvall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: -0.856, ftImpact: 0, to: 0.762 } },
          { name: "Cyr Malonga", min: 8, pts: 3, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -1.33, zScores: { pts: -0.678, reb: 0, ast: -0.803, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0.206, to: 0.762 } },
          { name: "Desmeon Jones", min: 4, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.12, zScores: { pts: -0.364, reb: -0.685, ast: -0.803, stl: -0.725, blk: -0.533, tpm: 0.132, fgImpact: 0.007, ftImpact: 0.871, to: -0.023 } },
          { name: "Jordan Frison", min: 20, pts: 12, reb: 3, ast: 6, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 3.67, zScores: { pts: 0.734, reb: 0, ast: 2.305, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 1.756, ftImpact: 0, to: 0.762 } },
          { name: "Tyrus Rathan-Mayes", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.148, reb: -1.028, ast: -0.285, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "Joy Ighovodja", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.835, reb: -0.685, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0.007, ftImpact: 0, to: 0.762 } },
          { name: "TJ Williams", min: 17, pts: 0, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: -1.148, reb: 0, ast: 0.233, stl: 1.403, blk: -0.533, tpm: -0.627, fgImpact: -0.856, ftImpact: 0, to: 0.762 } },
          { name: "Michael Gray Jr.", min: 15, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: -0.97, zScores: { pts: 0.421, reb: -0.685, ast: -0.803, stl: -0.725, blk: -0.533, tpm: 0.132, fgImpact: 0.029, ftImpact: 0.436, to: 0.762 } }
        ]
      }
    },
      {
      id: "401927383",
      line: "Washington State Cougars 72 @ Murray State Racers 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 72,
        players: [
          { name: "Ronnie Harrison", min: 28, pts: 6, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.207, reb: -0.685, ast: 0.751, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0.022, ftImpact: 0, to: -1.593 } },
          { name: "Ladji Dembele", min: 17, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 1, fta: 4, composite: -0.81, zScores: { pts: 0.421, reb: 0, ast: -0.803, stl: 0.339, blk: -0.533, tpm: 0.132, fgImpact: 1.742, ftImpact: -2.865, to: 0.762 } },
          { name: "Lazerek Houston", min: 25, pts: 2, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -0.835, reb: 0.343, ast: 1.787, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: -1.277, ftImpact: 0, to: -0.808 } },
          { name: "Sebastian Akins", min: 25, pts: 5, reb: 1, ast: 5, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.01, zScores: { pts: -0.364, reb: -0.685, ast: 1.787, stl: 1.403, blk: 0.937, tpm: 0.132, fgImpact: -0.842, ftImpact: 0, to: -2.378 } },
          { name: "Jaylen Harrell", min: 30, pts: 15, reb: 4, ast: 1, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 1.12, zScores: { pts: 1.205, reb: 0.343, ast: -0.285, stl: 0.339, blk: -0.533, tpm: 0.89, fgImpact: 0.457, ftImpact: 1.077, to: -2.378 } },
          { name: "Mohamed Sankhe", min: 13, pts: 5, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -1.87, zScores: { pts: -0.364, reb: 1.37, ast: -0.803, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: 0.443, ftImpact: -2.865, to: 0.762 } },
          { name: "Dominik Robinson", min: 10, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.521, reb: -1.028, ast: -0.803, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: 0.443, ftImpact: 0, to: -0.023 } },
          { name: "Tyler Kropp", min: 25, pts: 12, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 4.78, zScores: { pts: 0.734, reb: 1.028, ast: 0.233, stl: 0.339, blk: -0.533, tpm: 0.89, fgImpact: 0.457, ftImpact: 0.871, to: 0.762 } },
          { name: "RJ Jones", min: 5, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -0.835, reb: -1.028, ast: -0.803, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: -0.421, ftImpact: 0, to: -0.808 } },
          { name: "Casey Jones", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.148, reb: -0.685, ast: -0.803, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: -0.808 } },
          { name: "Jamari Phillips", min: 18, pts: 11, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 0.81, zScores: { pts: 0.578, reb: -1.028, ast: -0.285, stl: -0.725, blk: 0.937, tpm: 0.89, fgImpact: 0.029, ftImpact: 0.436, to: -0.023 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 76,
        players: [
          { name: "Brigham Rogers", min: 20, pts: 2, reb: 3, ast: 5, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: 0.73, zScores: { pts: -0.835, reb: 0, ast: 1.787, stl: 2.467, blk: 0.937, tpm: -0.627, fgImpact: 0.007, ftImpact: -2.201, to: -0.808 } },
          { name: "Talis Soulhac", min: 26, pts: 16, reb: 4, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 4.69, zScores: { pts: 1.362, reb: 0.343, ast: 1.269, stl: 1.403, blk: -0.533, tpm: -0.627, fgImpact: 1.328, ftImpact: 1.742, to: -1.593 } },
          { name: "Roman Domon", min: 34, pts: 17, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 20, ftm: 3, fta: 3, composite: -1.77, zScores: { pts: 1.519, reb: 1.028, ast: -0.285, stl: -0.725, blk: -0.533, tpm: 0.89, fgImpact: -3.381, ftImpact: 1.307, to: -1.593 } },
          { name: "Brayden Shorter", min: 26, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 0.91, zScores: { pts: 0.107, reb: 0.343, ast: -0.803, stl: 1.403, blk: -0.533, tpm: 0.89, fgImpact: -2.126, ftImpact: 0.871, to: 0.762 } },
          { name: "Lachlan Crate", min: 21, pts: 4, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.61, zScores: { pts: -0.521, reb: 1.028, ast: -0.803, stl: -0.725, blk: 2.407, tpm: -0.627, fgImpact: 0.871, ftImpact: 0, to: -0.023 } },
          { name: "Jonas Boulefaa", min: 12, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.364, reb: -0.343, ast: -0.803, stl: -0.725, blk: -0.533, tpm: 0.132, fgImpact: -0.842, ftImpact: 0, to: -0.023 } },
          { name: "Pavle Nikolic", min: 17, pts: 6, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.207, reb: -0.685, ast: -0.285, stl: 1.403, blk: -0.533, tpm: -0.627, fgImpact: 0.45, ftImpact: 0, to: -0.808 } },
          { name: "Mark Padjen", min: 9, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.89, zScores: { pts: -0.521, reb: -1.028, ast: -0.803, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: 0.435, ftImpact: 0.871, to: -0.023 } },
          { name: "Ben Shtolzberg", min: 14, pts: 9, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.18, zScores: { pts: 0.264, reb: -0.685, ast: -0.285, stl: 0.339, blk: -0.533, tpm: 1.649, fgImpact: 0.45, ftImpact: 0, to: -0.023 } },
          { name: "Kaden Magwood", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.148, reb: -0.343, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: -0.856, ftImpact: 0, to: 0.762 } },
          { name: "Christian Jones", min: 14, pts: 5, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.87, zScores: { pts: -0.364, reb: -0.685, ast: -0.285, stl: 1.403, blk: -0.533, tpm: 0.132, fgImpact: 0.443, ftImpact: 0, to: 0.762 } }
        ]
      }
    },
      {
      id: "401919737",
      line: "Chicago State Cougars 81 @ Evansville Purple Aces 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 81,
        players: [

        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 85,
        players: [
          { name: "Gustav Winther", min: 20, pts: 9, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 5, composite: -0.05, zScores: { pts: 0.264, reb: 0, ast: -0.285, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: 1.306, ftImpact: -0.894, to: -0.023 } },
          { name: "Aaron Gutman", min: 27, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 6, composite: -0.6, zScores: { pts: 0.107, reb: 0, ast: -0.285, stl: 0.339, blk: -0.533, tpm: 0.132, fgImpact: 0.871, ftImpact: -1.994, to: 0.762 } },
          { name: "Bryce Quinet", min: 37, pts: 13, reb: 5, ast: 9, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 6, ftm: 9, fta: 13, composite: 0.13, zScores: { pts: 0.891, reb: 0.685, ast: 3.859, stl: 0.339, blk: -0.533, tpm: -0.627, fgImpact: -0.842, ftImpact: -0.481, to: -3.163 } },
          { name: "Max Langenfeld", min: 39, pts: 14, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: 1.048, reb: 0.343, ast: -0.285, stl: -0.725, blk: -0.533, tpm: 2.408, fgImpact: -1.248, ftImpact: 0, to: -0.808 } },
          { name: "Makuei Riek", min: 30, pts: 21, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 7.01, zScores: { pts: 2.147, reb: 0, ast: 1.269, stl: -0.725, blk: -0.533, tpm: 3.166, fgImpact: 0.051, ftImpact: 0.871, to: 0.762 } },
          { name: "James Dyson-Merwe", min: 20, pts: 8, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 1.02, zScores: { pts: 0.107, reb: 1.37, ast: -0.285, stl: 0.339, blk: 0.937, tpm: -0.627, fgImpact: 0.443, ftImpact: -0.458, to: -0.808 } },
          { name: "Caden Symons", min: 27, pts: 12, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 3.23, zScores: { pts: 0.734, reb: 0.343, ast: 1.787, stl: 0.339, blk: -0.533, tpm: 0.89, fgImpact: -0.399, ftImpact: 0.871, to: -0.808 } }
        ]
      }
    },
      {
      id: "401921735",
      line: "Montana Grizzlies 57 @ Arizona State Sun Devils 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MONT", name: "Montana Grizzlies", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 72,
        players: [
          { name: "Paulius Murauskas", min: 37, pts: 27, reb: 13, ast: 1, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 10, fta: 11, composite: 10.95, zScores: { pts: 3.088, reb: 3.426, ast: -0.285, stl: -0.725, blk: 0.937, tpm: 1.649, fgImpact: -0.377, ftImpact: 3.255, to: -0.023 } },
          { name: "Ben Defty", min: 28, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: -0.95, zScores: { pts: 0.421, reb: 1.028, ast: -0.803, stl: -0.725, blk: 0.937, tpm: -0.627, fgImpact: 1.742, ftImpact: -1.329, to: -1.593 } },
          { name: "Joel Foxwell", min: 30, pts: 8, reb: 4, ast: 6, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 2.69, zScores: { pts: 0.107, reb: 0.343, ast: 2.305, stl: 2.467, blk: 0.937, tpm: -0.627, fgImpact: -2.119, ftImpact: 0.871, to: -1.593 } },
          { name: "Dillan Shaw", min: 35, pts: 9, reb: 10, ast: 3, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 12, ftm: 0, fta: 1, composite: 1.89, zScores: { pts: 0.264, reb: 2.398, ast: 0.751, stl: 2.467, blk: -0.533, tpm: 0.132, fgImpact: -1.683, ftImpact: -1.1, to: -0.808 } },
          { name: "Emmanuel Innocenti", min: 28, pts: 8, reb: 7, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 1.3, zScores: { pts: 0.107, reb: 1.37, ast: 0.233, stl: 0.339, blk: -0.533, tpm: 0.132, fgImpact: 0.022, ftImpact: 0.436, to: -0.808 } },
          { name: "Ajak Nyuon", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.148, reb: -0.685, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: -0.428, ftImpact: 0, to: 0.762 } },
          { name: "Jonathan Griman", min: 11, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.107, reb: 0.343, ast: -0.285, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0.885, ftImpact: 0, to: 0.762 } },
          { name: "Filip Malesevic", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.148, reb: -0.685, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "JRob Croy", min: 14, pts: 2, reb: 0, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -3.91, zScores: { pts: -0.835, reb: -1.028, ast: 1.269, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0.007, ftImpact: -2.201, to: 0.762 } },
          { name: "Vijay Wallace", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: 0, ftImpact: 0, to: 0.762 } },
          { name: "Bryce Ford", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.148, reb: -1.028, ast: -0.803, stl: -0.725, blk: -0.533, tpm: -0.627, fgImpact: -1.284, ftImpact: 0, to: 0.762 } }
        ]
      }
    }
    ]
  },
    "2026-12-01": {
    games: [
      {
      id: "401906775",
      line: "Duke Blue Devils 74 @ Florida Gators 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Duke", name: "Duke Blue Devils", score: 74,
        players: [
          { name: "Dame Sarr", min: 38, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.18, zScores: { pts: 0.424, reb: -0.39, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.187, ftImpact: 0.81, to: 0.875 } },
          { name: "Joaquim Boumtje Boumtje", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.681, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0, to: 0.051 } },
          { name: "Patrick Ngongba II", min: 38, pts: 18, reb: 5, ast: 4, stl: 3, blk: 3, to: 2, tpm: 1, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 11.31, zScores: { pts: 1.686, reb: 0.663, ast: 1.348, stl: 2.335, blk: 3.848, tpm: 0.183, fgImpact: -0.004, ftImpact: 2.025, to: -0.773 } },
          { name: "John Blackwell", min: 33, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 4, composite: -2.03, zScores: { pts: 0.582, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.497, ftImpact: -2.773, to: 0.051 } },
          { name: "Cayden Boozer", min: 38, pts: 25, reb: 6, ast: 7, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 10, fga: 12, ftm: 4, fta: 5, composite: 14.03, zScores: { pts: 2.791, reb: 1.014, ast: 2.958, stl: 3.35, blk: -0.459, tpm: 0.183, fgImpact: 3.579, ftImpact: 0.561, to: 0.051 } },
          { name: "Cameron Williams", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Drew Scharnowski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Sebastian Wilkins", min: 26, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.05, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.187, ftImpact: 0, to: 0.051 } },
          { name: "Deron Rippey Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Caleb Foster", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 63,
        players: [
          { name: "Alex Condon", min: 36, pts: 13, reb: 10, ast: 3, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 2, composite: 4.37, zScores: { pts: 0.897, reb: 2.419, ast: 0.812, stl: 1.32, blk: 0.977, tpm: 0.183, fgImpact: 1.48, ftImpact: -2.118, to: -1.597 } },
          { name: "Thomas Haugh", min: 39, pts: 6, reb: 6, ast: 2, stl: 0, blk: 1, to: 5, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -4.21, zScores: { pts: -0.207, reb: 1.014, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.558, ftImpact: -1.059, to: -3.246 } },
          { name: "Rueben Chinyelu", min: 31, pts: 16, reb: 15, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 5.24, zScores: { pts: 1.371, reb: 4.175, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.541, ftImpact: 0.81, to: -1.597 } },
          { name: "Urban Klavzar", min: 30, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -0.523, reb: -1.093, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -2.103, ftImpact: 0, to: 0.051 } },
          { name: "Denzel Aberdeen", min: 38, pts: 7, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.04, zScores: { pts: -0.05, reb: -0.039, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -1.361, ftImpact: 0.81, to: -0.773 } },
          { name: "Jones Lay", min: 9, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.207, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: 0, to: 0.875 } },
          { name: "Isaiah Brown", min: 8, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.365, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.864, ftImpact: 0, to: 0.875 } },
          { name: "Alex Lloyd", min: 9, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.207, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401906870",
      line: "Texas Longhorns 77 @ Louisville Cardinals 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tex", name: "Texas Longhorns", score: 77,
        players: [
          { name: "David Punch", min: 27, pts: 13, reb: 9, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 1.45, zScores: { pts: 0.897, reb: 2.068, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 0.677, ftImpact: -0.249, to: -1.597 } },
          { name: "Matas Vokietaitis", min: 29, pts: 15, reb: 16, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 9, composite: 2.23, zScores: { pts: 1.213, reb: 4.526, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.306, ftImpact: -2.212, to: 0.051 } },
          { name: "Elyjah Freeman", min: 20, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -2.4, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -2.226, ftImpact: 0.81, to: 0.875 } },
          { name: "Isaiah Johnson", min: 35, pts: 18, reb: 2, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 14, ftm: 6, fta: 6, composite: 6.41, zScores: { pts: 1.686, reb: -0.39, ast: 1.885, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -1.178, ftImpact: 2.43, to: 0.051 } },
          { name: "Austin Goosby", min: 31, pts: 7, reb: 9, ast: 5, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.71, zScores: { pts: -0.05, reb: 2.068, ast: 1.885, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 0.184, ftImpact: 0, to: -2.421 } },
          { name: "Marcus Spears Jr.", min: 24, pts: 15, reb: 3, ast: 0, stl: 0, blk: 4, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 6.81, zScores: { pts: 1.213, reb: -0.039, ast: -0.798, stl: -0.711, blk: 5.284, tpm: 1.063, fgImpact: 1.419, ftImpact: 0.156, to: -0.773 } },
          { name: "Joe Sterling", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -1.5, zScores: { pts: -0.365, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: -0.249, to: 0.875 } },
          { name: "Bo Ogden", min: 15, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0, to: 0.051 } },
          { name: "Amari Evans", min: 9, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "Lou", name: "Louisville Cardinals", score: 64,
        players: [
          { name: "Alvaro Folgueiras", min: 25, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.523, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.249, ftImpact: 0, to: -0.773 } },
          { name: "Flory Bidunga", min: 22, pts: 12, reb: 5, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 4.88, zScores: { pts: 0.739, reb: 0.663, ast: -0.798, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: 2.222, ftImpact: 0, to: 0.875 } },
          { name: "Adrian Wooley", min: 34, pts: 17, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 4, fta: 5, composite: 3.21, zScores: { pts: 1.528, reb: 1.366, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: -0.807, ftImpact: 0.561, to: 0.051 } },
          { name: "Karter Knox", min: 28, pts: 10, reb: 8, ast: 2, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: 5.28, zScores: { pts: 0.424, reb: 1.717, ast: 0.275, stl: 0.305, blk: 2.412, tpm: 0.183, fgImpact: -0.497, ftImpact: 0.405, to: 0.051 } },
          { name: "Jackson Shelstad", min: 31, pts: 8, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: 0.108, reb: -0.39, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -1.3, ftImpact: 0, to: -0.773 } },
          { name: "LJ Wells", min: 20, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 4, composite: -6.17, zScores: { pts: -0.523, reb: -0.39, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.249, ftImpact: -4.237, to: 0.875 } },
          { name: "Obinna Ekezie Jr.", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -4.36, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.31, ftImpact: -2.118, to: 0.875 } },
          { name: "Seth Trimble", min: 31, pts: 7, reb: 4, ast: 4, stl: 0, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 6, composite: -7.2, zScores: { pts: -0.05, reb: 0.312, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.732, ftImpact: -1.963, to: -3.246 } }
        ]
      }
    },
      {
      id: "401909744",
      line: "LSU New Orleans Privateers 63 @ Arizona Wildcats 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NOLA", name: "LSU New Orleans Privateers", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "Ariz", name: "Arizona Wildcats", score: 97,
        players: [
          { name: "Maksim Brnovic", min: 28, pts: 1, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -2.93, zScores: { pts: -0.996, reb: 1.014, ast: 0.812, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.484, ftImpact: -0.654, to: -0.773 } },
          { name: "Motiejus Krivas", min: 18, pts: 20, reb: 10, ast: 1, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 6, fga: 7, ftm: 7, fta: 8, composite: 12.35, zScores: { pts: 2.002, reb: 2.419, ast: -0.262, stl: -0.711, blk: 3.848, tpm: 0.183, fgImpact: 2.222, ftImpact: 1.776, to: 0.875 } },
          { name: "Derek Dixon", min: 20, pts: 15, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 4.07, zScores: { pts: 1.213, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 1.048, ftImpact: 0.81, to: 0.875 } },
          { name: "Caleb Holt", min: 28, pts: 31, reb: 6, ast: 1, stl: 8, blk: 1, to: 1, tpm: 2, fgm: 11, fga: 15, ftm: 7, fta: 8, composite: 19.04, zScores: { pts: 3.738, reb: 1.014, ast: -0.262, stl: 7.41, blk: 0.977, tpm: 1.063, fgImpact: 3.27, ftImpact: 1.776, to: 0.051 } },
          { name: "JJ Mandaquit", min: 27, pts: 9, reb: 5, ast: 9, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 4.95, zScores: { pts: 0.266, reb: 0.663, ast: 4.032, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.187, ftImpact: 0.156, to: 0.875 } },
          { name: "Endurance Aiyamenkhue", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Mabil Mawut", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Evan Otten", min: 11, pts: 4, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 3, composite: 0.7, zScores: { pts: -0.523, reb: -0.039, ast: -0.798, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 0.432, ftImpact: -0.249, to: 0.875 } },
          { name: "Ugnius Jarusevicius", min: 7, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.523, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: 0.81, to: 0.051 } },
          { name: "Cameron Holmes", min: 29, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -0.207, reb: -0.039, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -1.671, ftImpact: 0, to: -1.597 } },
          { name: "Bryce James", min: 16, pts: 3, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.681, reb: -0.741, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0, to: 0.875 } },
          { name: "Addison Arnold", min: 8, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401909790",
      line: "Northern Iowa Panthers 57 @ Kansas Jayhawks 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 57,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 27, pts: 2, reb: 6, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 3, composite: -3.07, zScores: { pts: -0.839, reb: 1.014, ast: -0.262, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: -2.967, ftImpact: -0.249, to: -0.773 } },
          { name: "Ian Smikle", min: 12, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.15, zScores: { pts: -0.365, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: -0.654, to: 0.875 } },
          { name: "Geon Hutchins", min: 22, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -0.523, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -2.103, ftImpact: 0, to: 0.875 } },
          { name: "Carson Vis", min: 32, pts: 18, reb: 0, ast: 1, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 14, ftm: 9, fta: 10, composite: 4.06, zScores: { pts: 1.686, reb: -1.093, ast: -0.262, stl: 3.35, blk: -0.459, tpm: 0.183, fgImpact: -1.981, ftImpact: 2.586, to: 0.051 } },
          { name: "Greyson Uelmen", min: 28, pts: 7, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 4, fta: 6, composite: -3.09, zScores: { pts: -0.05, reb: -0.39, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -2.164, ftImpact: -0.499, to: -0.773 } },
          { name: "Will Gerdes", min: 19, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: 0, to: 0.051 } },
          { name: "Jules Isebaert", min: 17, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.681, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0, to: -0.773 } },
          { name: "Kyle Pock", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Jalen Wilson", min: 24, pts: 12, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 1, composite: 0.93, zScores: { pts: 0.739, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 1.79, ftImpact: -1.059, to: 0.051 } },
          { name: "Jaydon Kimbrough", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Levi Valdo", min: 13, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 3, composite: -4.74, zScores: { pts: -0.681, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: -1.714, to: 0.875 } },
          { name: "Cade Courbat", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.9, zScores: { pts: -0.996, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } },
          { name: "Redek Born", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 80,
        players: [
          { name: "Keanu Dawes", min: 32, pts: 22, reb: 9, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 8, fga: 14, ftm: 5, fta: 5, composite: 6.52, zScores: { pts: 2.318, reb: 2.068, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 1.231, ftImpact: 2.025, to: -0.773 } },
          { name: "Trey Kaufman-Renn", min: 23, pts: 10, reb: 13, ast: 7, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 4, composite: 4.67, zScores: { pts: 0.424, reb: 3.472, ast: 2.958, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.497, ftImpact: -1.309, to: 0.051 } },
          { name: "Leroy Blyden Jr.", min: 28, pts: 15, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 4, fta: 4, composite: 4.38, zScores: { pts: 1.213, reb: 0.663, ast: 1.885, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.065, ftImpact: 1.62, to: 0.051 } },
          { name: "Taylen Kinney", min: 17, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.154, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: -1.597 } },
          { name: "Tre White", min: 29, pts: 4, reb: 5, ast: 3, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.25, zScores: { pts: -0.523, reb: 0.663, ast: 0.812, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: 0.122, ftImpact: 0, to: -2.421 } },
          { name: "Atticus Richmond", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Davion Adkins", min: 4, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -1.154, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Paul Mbiya", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 2.33, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: 5.284, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Christian Reeves", min: 3, pts: 3, reb: 2, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: 1.39, zScores: { pts: -0.681, reb: -0.39, ast: -0.262, stl: -0.711, blk: 3.848, tpm: -0.696, fgImpact: 0.061, ftImpact: -0.654, to: 0.875 } },
          { name: "Kohl Rosario", min: 11, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: 0.739, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 1.048, ftImpact: 0, to: 0.051 } },
          { name: "Will Thengvall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Luke Barnett", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Trent Perry", min: 23, pts: 8, reb: 2, ast: 1, stl: 0, blk: 3, to: 4, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 4, composite: -0.54, zScores: { pts: 0.108, reb: -0.39, ast: -0.262, stl: -0.711, blk: 3.848, tpm: -0.696, fgImpact: 1.296, ftImpact: -1.309, to: -2.421 } },
          { name: "Dennis Parker Jr.", min: 14, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 6, composite: -5.32, zScores: { pts: -0.523, reb: 0.663, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.793, ftImpact: -3.427, to: 0.875 } }
        ]
      }
    },
      {
      id: "401906854",
      line: "Florida State Seminoles 75 @ Tennessee Volunteers 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FSU", name: "Florida State Seminoles", score: 75,
        players: [
          { name: "Sebastian Rancik", min: 32, pts: 14, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 13, ftm: 7, fta: 10, composite: -3.24, zScores: { pts: 1.055, reb: 1.014, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -2.413, ftImpact: -0.343, to: -0.773 } },
          { name: "Marcis Ponder", min: 18, pts: 3, reb: 8, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: 0.46, zScores: { pts: -0.681, reb: 1.717, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: -0.654, to: 0.875 } },
          { name: "Kam Taylor", min: 31, pts: 11, reb: 3, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 14, ftm: 3, fta: 4, composite: 1.83, zScores: { pts: 0.582, reb: -0.039, ast: 1.885, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: -1.981, ftImpact: 0.156, to: 0.051 } },
          { name: "Brandon Bass Jr.", min: 26, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 1, composite: 0.54, zScores: { pts: 0.424, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.497, ftImpact: -1.059, to: 0.875 } },
          { name: "Anthony Robinson II", min: 34, pts: 20, reb: 4, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 13, ftm: 10, fta: 11, composite: 6.19, zScores: { pts: 2.002, reb: 0.312, ast: 1.348, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -1.61, ftImpact: 2.99, to: -0.773 } },
          { name: "Alex Steen", min: 15, pts: 4, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -0.8, zScores: { pts: -0.523, reb: -0.039, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: -1.059, to: 0.051 } },
          { name: "Cooper Schwieger", min: 8, pts: 2, reb: 0, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Elisee Assui", min: 28, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -0.56, zScores: { pts: 0.108, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.558, ftImpact: -1.059, to: 0.875 } },
          { name: "Martay Barnes", min: 8, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0, to: -0.773 } }
        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 87,
        players: [
          { name: "DeWayne Brown II", min: 33, pts: 15, reb: 11, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 4, composite: 6.16, zScores: { pts: 1.213, reb: 2.77, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.109, ftImpact: 0.156, to: 0.051 } },
          { name: "Miles Rubin", min: 14, pts: 2, reb: 1, ast: 0, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: 5.284, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: -0.773 } },
          { name: "Jalen Haralson", min: 26, pts: 15, reb: 7, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 5, fta: 5, composite: 4.36, zScores: { pts: 1.213, reb: 1.366, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.048, ftImpact: 2.025, to: -0.773 } },
          { name: "Juke Harris", min: 26, pts: 16, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 6, fta: 6, composite: 3.65, zScores: { pts: 1.371, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.497, ftImpact: 2.43, to: 0.051 } },
          { name: "Terrence Hill Jr.", min: 28, pts: 9, reb: 1, ast: 7, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 3.56, zScores: { pts: 0.266, reb: -0.741, ast: 2.958, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.619, ftImpact: 1.62, to: 0.051 } },
          { name: "Braedan Lue", min: 9, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.839, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: 0.875 } },
          { name: "Jalen Washington", min: 23, pts: 11, reb: 8, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 8, composite: -0.37, zScores: { pts: 0.582, reb: 1.717, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.184, ftImpact: -1.153, to: -1.597 } },
          { name: "Troy Henderson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Dai Dai Ames", min: 21, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: -3.89, zScores: { pts: 0.424, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.987, ftImpact: -2.118, to: -2.421 } },
          { name: "Tyler Lundblade", min: 17, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.61, zScores: { pts: -0.05, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.249, ftImpact: 0.81, to: 0.051 } }
        ]
      }
    },
      {
      id: "401921875",
      line: "Oregon Ducks 73 @ UCLA Bruins 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Oreg", name: "Oregon Ducks", score: 73,
        players: [
          { name: "Andrew Meadow", min: 31, pts: 13, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 1.42, zScores: { pts: 0.897, reb: -0.741, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.126, ftImpact: 0.561, to: 0.051 } },
          { name: "Sean Stewart", min: 17, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -0.523, reb: -0.39, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.619, ftImpact: 0, to: -1.597 } },
          { name: "Malique Ewin", min: 21, pts: 11, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 3.38, zScores: { pts: 0.582, reb: -0.39, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.048, ftImpact: 0.405, to: 0.875 } },
          { name: "Jerry Easter II", min: 19, pts: 5, reb: 1, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -4.12, zScores: { pts: -0.365, reb: -0.741, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.249, ftImpact: -0.654, to: -1.597 } },
          { name: "Fred Payne", min: 27, pts: 10, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 6, composite: -3.24, zScores: { pts: 0.424, reb: -0.39, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.558, ftImpact: -1.963, to: -1.597 } },
          { name: "Dwayne Aristode", min: 29, pts: 12, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 5, ftm: 2, fta: 3, composite: 5.25, zScores: { pts: 0.739, reb: 1.014, ast: 0.812, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 1.358, ftImpact: -0.249, to: -0.773 } },
          { name: "Seven Spurlock", min: 19, pts: 7, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.05, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.184, ftImpact: 0, to: 0.051 } },
          { name: "Tajh Ariza", min: 25, pts: 5, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.98, zScores: { pts: -0.365, reb: 0.312, ast: -0.798, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Pharaoh Compton", min: 12, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.296, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 88,
        players: [
          { name: "Nikola Kusturica", min: 23, pts: 6, reb: 0, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: -0.55, zScores: { pts: -0.207, reb: -1.093, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.061, ftImpact: 1.62, to: -0.773 } },
          { name: "Eric Dailey Jr.", min: 26, pts: 8, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.09, zScores: { pts: 0.108, reb: 1.014, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.497, ftImpact: 0, to: 0.875 } },
          { name: "Xavier Booker", min: 22, pts: 14, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 3, composite: 3.48, zScores: { pts: 1.055, reb: 1.014, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 1.48, ftImpact: -0.249, to: 0.875 } },
          { name: "Jaylen Petty", min: 31, pts: 13, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 13, ftm: 3, fta: 3, composite: 2.58, zScores: { pts: 0.897, reb: -0.039, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -1.61, ftImpact: 1.215, to: 0.875 } },
          { name: "Trent Perry", min: 32, pts: 14, reb: 8, ast: 8, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 3, fta: 6, composite: 3.12, zScores: { pts: 1.055, reb: 1.717, ast: 3.495, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.436, ftImpact: -1.963, to: -0.773 } },
          { name: "Brandon Williams", min: 13, pts: 10, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 2.46, zScores: { pts: 0.424, reb: -0.741, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 1.729, ftImpact: 0.81, to: 0.875 } },
          { name: "Joe Philon III", min: 18, pts: 8, reb: 6, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 3.6, zScores: { pts: 0.108, reb: 1.014, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.493, ftImpact: 0.81, to: 0.051 } },
          { name: "Filip Jovic", min: 18, pts: 10, reb: 2, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 8, composite: -1.57, zScores: { pts: 0.424, reb: -0.39, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.925, ftImpact: -2.617, to: -0.773 } },
          { name: "Azavier Robinson", min: 17, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.365, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401920683",
      line: "Columbia Lions 57 @ St. John's Red Storm 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Colum", name: "Columbia Lions", score: 57,
        players: [
          { name: "Connor Igoe", min: 27, pts: 5, reb: 5, ast: 6, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.42, zScores: { pts: -0.365, reb: 0.663, ast: 2.422, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: -0.99, ftImpact: 0, to: -0.773 } },
          { name: "Mason Ritter", min: 24, pts: 3, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.681, reb: 1.014, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: -0.654, to: -0.773 } },
          { name: "Michael Madueme", min: 12, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -0.839, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: -0.773 } },
          { name: "Josh Pratt", min: 24, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 1.65, zScores: { pts: 1.213, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: -0.375, ftImpact: 0, to: 0.875 } },
          { name: "Gerard O'Keefe", min: 29, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 15, ftm: 0, fta: 0, composite: -6.4, zScores: { pts: -0.523, reb: -0.741, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -3.958, ftImpact: 0, to: 0.051 } },
          { name: "Douglas Langford", min: 20, pts: 0, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -1.154, reb: 1.014, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.484, ftImpact: 0, to: 0.875 } },
          { name: "Nigel Clarkson", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Richard Nweke", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Trae Nunn", min: 9, pts: 6, reb: 0, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: -0.207, reb: -1.093, ast: -0.798, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 0.864, ftImpact: 0, to: 0.051 } },
          { name: "Gabe Hornberger", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Hampton Sanders", min: 21, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: -0.207, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.361, ftImpact: 0.81, to: -0.773 } },
          { name: "Josiah Cunningham", min: 17, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.81, zScores: { pts: 0.424, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.184, ftImpact: 0.81, to: -1.597 } }
        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: 92,
        players: [
          { name: "Babacar Sane", min: 17, pts: 10, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 1.38, zScores: { pts: 0.424, reb: -0.39, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.245, ftImpact: 0.405, to: 0.875 } },
          { name: "Keyshawn Hall", min: 27, pts: 15, reb: 9, ast: 5, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 14, ftm: 4, fta: 5, composite: 6.89, zScores: { pts: 1.213, reb: 2.068, ast: 1.885, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: -1.178, ftImpact: 0.561, to: 0.875 } },
          { name: "Quinn Ellis", min: 28, pts: 8, reb: 5, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.67, zScores: { pts: 0.108, reb: 0.663, ast: 1.885, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.987, ftImpact: 0, to: 0.875 } },
          { name: "Tounde Yessoufou", min: 22, pts: 10, reb: 4, ast: 1, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.22, zScores: { pts: 0.424, reb: 0.312, ast: -0.262, stl: 1.32, blk: 0.977, tpm: 1.063, fgImpact: 0.987, ftImpact: 0, to: -1.597 } },
          { name: "Ian Jackson", min: 21, pts: 5, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.365, reb: -0.39, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -2.474, ftImpact: 0, to: 0.051 } },
          { name: "Ruben Prey", min: 20, pts: 9, reb: 6, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 5.63, zScores: { pts: 0.266, reb: 1.014, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 0.925, ftImpact: 0.81, to: 0.875 } },
          { name: "Reed Bailey", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Zsombor Maronka", min: 18, pts: 13, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 1, composite: 1.66, zScores: { pts: 0.897, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 1.419, ftImpact: -1.059, to: -0.773 } },
          { name: "Lazar Stojkovic", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: -0.773 } },
          { name: "Theo Edema", min: 9, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: 0, to: 0.875 } },
          { name: "Lefteris Liotopoulos", min: 15, pts: 15, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 4, fta: 4, composite: 5.19, zScores: { pts: 1.213, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 1.358, ftImpact: 1.62, to: 0.051 } },
          { name: "Avery Brown", min: 9, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -1.154, reb: -0.741, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Kyle Cuffe Jr.", min: 7, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.365, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.864, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401909731",
      line: "Wake Forest Demon Deacons 80 @ LSU Tigers 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 80,
        players: [
          { name: "Gavin Placide", min: 22, pts: 15, reb: 9, ast: 1, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 2, fta: 6, composite: 2.56, zScores: { pts: 1.213, reb: 2.068, ast: -0.262, stl: -0.711, blk: 2.412, tpm: 0.183, fgImpact: 1.851, ftImpact: -3.427, to: -0.773 } },
          { name: "Antonio Dorn", min: 22, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 2.29, zScores: { pts: 0.266, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.925, ftImpact: 0.81, to: 0.875 } },
          { name: "Kevair Kennedy", min: 38, pts: 22, reb: 7, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 18, ftm: 5, fta: 6, composite: 6.02, zScores: { pts: 2.318, reb: 1.366, ast: 1.348, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.252, ftImpact: 0.966, to: -0.773 } },
          { name: "Justin Ray", min: 30, pts: 13, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -0.23, zScores: { pts: 0.897, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.245, ftImpact: 0.81, to: -1.597 } },
          { name: "Jamari McDowell", min: 33, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.94, zScores: { pts: 0.424, reb: 0.663, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.187, ftImpact: 0.81, to: 0.051 } },
          { name: "Xander Pintelon", min: 19, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.839, reb: -0.39, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -1.052, ftImpact: 0, to: 0.051 } },
          { name: "Gallagher Placide", min: 17, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -0.365, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: -1.597 } },
          { name: "Lukas Bojovic", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Isaac Carr", min: 17, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.13, zScores: { pts: -0.523, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: 0.81, to: 0.875 } }
        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: 84,
        players: [
          { name: "Saliou Niang", min: 23, pts: 4, reb: 1, ast: 2, stl: 2, blk: 2, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: -0.523, reb: -0.741, ast: 0.275, stl: 1.32, blk: 2.412, tpm: -0.696, fgImpact: -0.249, ftImpact: 0, to: -1.597 } },
          { name: "Mo Dioubate", min: 28, pts: 12, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 6, composite: 2.6, zScores: { pts: 0.739, reb: 1.717, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.358, ftImpact: -0.499, to: 0.875 } },
          { name: "Brice Dessert", min: 21, pts: 6, reb: 2, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: 1.64, zScores: { pts: -0.207, reb: -0.39, ast: -0.262, stl: -0.711, blk: 3.848, tpm: -0.696, fgImpact: 0.493, ftImpact: -1.309, to: 0.875 } },
          { name: "Donovan Dent", min: 38, pts: 17, reb: 4, ast: 8, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 7, fta: 10, composite: 7.04, zScores: { pts: 1.528, reb: 0.312, ast: 3.495, stl: 3.35, blk: 0.977, tpm: -0.696, fgImpact: -0.807, ftImpact: -0.343, to: -0.773 } },
          { name: "Skyy Clark", min: 29, pts: 16, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 5.57, zScores: { pts: 1.371, reb: -0.39, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 2.823, fgImpact: 0.306, ftImpact: 0.81, to: 0.051 } },
          { name: "Michael Ruzic", min: 19, pts: 9, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 2.67, zScores: { pts: 0.266, reb: -0.039, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.555, ftImpact: 0.156, to: 0.875 } },
          { name: "Abdi Bashir Jr.", min: 21, pts: 7, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.05, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.184, ftImpact: 0, to: 0.875 } },
          { name: "Divine Ugochukwu", min: 21, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.33, zScores: { pts: 0.897, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.987, ftImpact: 0.81, to: 0.051 } }
        ]
      }
    },
      {
      id: "401921873",
      line: "Rutgers Scarlet Knights 61 @ Indiana Hoosiers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 61,
        players: [
          { name: "Christian Gurdak", min: 28, pts: 14, reb: 5, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 4.08, zScores: { pts: 1.055, reb: 0.663, ast: 0.275, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: -0.375, ftImpact: 0.81, to: 0.051 } },
          { name: "Lino Mark", min: 20, pts: 10, reb: 4, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 7, composite: -5.21, zScores: { pts: 0.424, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.558, ftImpact: -3.022, to: -1.597 } },
          { name: "Darin Smith Jr.", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Tariq Francis", min: 30, pts: 15, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 13, ftm: 5, fta: 6, composite: 0.62, zScores: { pts: 1.213, reb: 0.312, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.807, ftImpact: 0.966, to: 0.051 } },
          { name: "Darren Buchanan Jr.", min: 29, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3.92, zScores: { pts: -0.839, reb: 0.663, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0.81, to: -0.773 } },
          { name: "Mervedi Miteo", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Dorin Buca", min: 9, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Gevonte Ware", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Kaden Powers", min: 19, pts: 8, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.47, zScores: { pts: 0.108, reb: -0.741, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 0.925, ftImpact: -0.654, to: 0.051 } },
          { name: "Jamichael Davis", min: 21, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -5.36, zScores: { pts: -0.365, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.99, ftImpact: -0.654, to: 0.051 } },
          { name: "Rasheed Jones", min: 22, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.91, zScores: { pts: -0.365, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.249, ftImpact: -0.654, to: 0.875 } }
        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 77,
        players: [
          { name: "Aiden Sherrell", min: 33, pts: 8, reb: 12, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: 3.43, zScores: { pts: 0.108, reb: 3.121, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.558, ftImpact: 0.405, to: 0.051 } },
          { name: "Samet Yigitoglu", min: 28, pts: 20, reb: 9, ast: 3, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 8, fga: 14, ftm: 4, fta: 8, composite: 3.73, zScores: { pts: 2.002, reb: 2.068, ast: 0.812, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 1.231, ftImpact: -2.617, to: -0.773 } },
          { name: "Markus Burton", min: 31, pts: 17, reb: 2, ast: 1, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 4.15, zScores: { pts: 1.528, reb: -0.39, ast: -0.262, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: 0.367, ftImpact: 1.62, to: -0.773 } },
          { name: "Jaeden Mustaf", min: 30, pts: 12, reb: 13, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 6, fta: 6, composite: 6.09, zScores: { pts: 0.739, reb: 3.472, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.929, ftImpact: 2.43, to: 0.051 } },
          { name: "Darren Harris", min: 28, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -0.05, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.3, ftImpact: 0, to: -0.773 } },
          { name: "Trevor Manhertz", min: 6, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Sam Alexis", min: 16, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: 0.108, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.358, ftImpact: 0, to: 0.051 } },
          { name: "Trent Sisley", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Bryce Lindsay", min: 26, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -5.03, zScores: { pts: -0.365, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.361, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401920383",
      line: "Ole Miss Rebels 72 @ Virginia Tech Hokies 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 72,
        players: [
          { name: "Roman Siulepa", min: 10, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.154, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Ilias Kamardine", min: 26, pts: 6, reb: 3, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 2, zScores: { pts: -0.207, reb: -0.039, ast: 1.348, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -0.249, ftImpact: 0, to: -0.773 } },
          { name: "Adam Clark", min: 38, pts: 22, reb: 7, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 10, fta: 10, composite: 10.49, zScores: { pts: 2.318, reb: 1.366, ast: 1.885, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 1.48, ftImpact: 4.05, to: -0.773 } },
          { name: "Corey Stephenson", min: 31, pts: 17, reb: 1, ast: 0, stl: 0, blk: 1, to: 4, tpm: 3, fgm: 7, fga: 16, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: 1.528, reb: -0.741, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 1.943, fgImpact: -0.313, ftImpact: 0, to: -2.421 } },
          { name: "Patton Pinkins", min: 36, pts: 7, reb: 2, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.05, reb: -0.39, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 0.184, ftImpact: 0, to: -1.597 } },
          { name: "Christian Brown", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Santiago Trouet", min: 21, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: 0.266, reb: 0.663, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.245, ftImpact: 0, to: -0.773 } },
          { name: "Dasear Haskins", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Ben Henshall", min: 20, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 0.72, zScores: { pts: 0.582, reb: -0.39, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.245, ftImpact: 0.405, to: -0.773 } },
          { name: "Yohance Connor", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } }
        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 66,
        players: [
          { name: "Miles Heide", min: 23, pts: 4, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.36, zScores: { pts: -0.523, reb: 0.312, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: 0.051 } },
          { name: "Amani Hansberry", min: 34, pts: 13, reb: 7, ast: 4, stl: 2, blk: 2, to: 3, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 5, composite: 4.24, zScores: { pts: 0.897, reb: 1.366, ast: 1.348, stl: 1.32, blk: 2.412, tpm: 0.183, fgImpact: 0.677, ftImpact: -2.368, to: -1.597 } },
          { name: "Jaylen Curry", min: 32, pts: 8, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 15, ftm: 4, fta: 4, composite: -2.13, zScores: { pts: 0.108, reb: -0.39, ast: 0.275, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -3.958, ftImpact: 1.62, to: 0.051 } },
          { name: "Ben Hammond", min: 28, pts: 20, reb: 3, ast: 3, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 14, ftm: 6, fta: 8, composite: 4.05, zScores: { pts: 2.002, reb: -0.039, ast: 0.812, stl: 2.335, blk: -0.459, tpm: 1.063, fgImpact: -0.375, ftImpact: 0.311, to: -1.597 } },
          { name: "Isaiah Elohim", min: 24, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -0.207, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.555, ftImpact: 0, to: -1.597 } },
          { name: "Kuol Atak", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0, to: 0.875 } },
          { name: "Musa Sagnia", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.86, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: -1.059, to: 0.875 } },
          { name: "Tyler Johnson", min: 17, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.839, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.051 } },
          { name: "Butta Johnson", min: 24, pts: 11, reb: 2, ast: 0, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 3.14, zScores: { pts: 0.582, reb: -0.39, ast: -0.798, stl: 2.335, blk: -0.459, tpm: 1.943, fgImpact: -0.929, ftImpact: 0.81, to: 0.051 } }
        ]
      }
    },
      {
      id: "401909710",
      line: "Pittsburgh Panthers 74 @ Missouri Tigers 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 74,
        players: [
          { name: "Akir Souare", min: 9, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.96, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: -2.118, to: 0.051 } },
          { name: "Baye Ndongo", min: 36, pts: 13, reb: 6, ast: 3, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 6.12, zScores: { pts: 0.897, reb: 1.014, ast: 0.812, stl: 3.35, blk: 0.977, tpm: -0.696, fgImpact: 0.367, ftImpact: -0.654, to: 0.051 } },
          { name: "Naithan George", min: 40, pts: 14, reb: 3, ast: 10, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 6.55, zScores: { pts: 1.055, reb: -0.039, ast: 4.568, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 0.616, ftImpact: 0.156, to: -1.597 } },
          { name: "A'lahn Sumler", min: 26, pts: 10, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: 0.424, reb: -0.039, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.987, ftImpact: 0, to: 0.051 } },
          { name: "Jonathan Powell", min: 36, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.12, zScores: { pts: 0.266, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.616, ftImpact: 0, to: 0.051 } },
          { name: "Chase Foster", min: 35, pts: 23, reb: 7, ast: 0, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 8, fga: 14, ftm: 4, fta: 5, composite: 10.37, zScores: { pts: 2.475, reb: 1.366, ast: -0.798, stl: 0.305, blk: 2.412, tpm: 1.943, fgImpact: 1.231, ftImpact: 0.561, to: 0.875 } },
          { name: "Jalil Bethea", min: 18, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.87, zScores: { pts: -0.365, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0.81, to: 0.875 } }
        ]
      },
      home: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 61,
        players: [
          { name: "Toni Bryant", min: 32, pts: 7, reb: 0, ast: 0, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.71, zScores: { pts: -0.05, reb: -1.093, ast: -0.798, stl: 2.335, blk: 0.977, tpm: 0.183, fgImpact: 0.925, ftImpact: 0, to: -0.773 } },
          { name: "Bryson Tiller", min: 27, pts: 6, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.49, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: -0.99, ftImpact: -0.654, to: -1.597 } },
          { name: "Jason Crowe Jr.", min: 31, pts: 23, reb: 7, ast: 3, stl: 1, blk: 0, to: 6, tpm: 3, fgm: 8, fga: 14, ftm: 4, fta: 4, composite: 5.22, zScores: { pts: 2.475, reb: 1.366, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 1.231, ftImpact: 1.62, to: -4.07 } },
          { name: "Trent Pierce", min: 30, pts: 2, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -0.839, reb: -0.039, ast: 0.275, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: -0.773 } },
          { name: "Mark Mitchell Jr.", min: 30, pts: 9, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 5, fta: 9, composite: -2.82, zScores: { pts: 0.266, reb: 0.312, ast: 1.348, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.732, ftImpact: -2.212, to: 0.051 } },
          { name: "Trent Burns", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Aaron Rowe", min: 10, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.839, reb: -0.741, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.051 } },
          { name: "Jamier Jones", min: 12, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.296, ftImpact: 0, to: 0.875 } },
          { name: "Kennard Davis Jr.", min: 27, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 2, composite: -1.61, zScores: { pts: -0.207, reb: 0.663, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.99, ftImpact: -2.118, to: 0.875 } }
        ]
      }
    },
      {
      id: "401906785",
      line: "Boston College Eagles 61 @ Georgia Bulldogs 68 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "BC", name: "Boston College Eagles", score: 61,
        players: [
          { name: "Colby Duggan", min: 31, pts: 5, reb: 4, ast: 1, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.365, reb: 0.312, ast: -0.262, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: -1.361, ftImpact: 0, to: -1.597 } },
          { name: "Luke Hunger", min: 18, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: -0.05, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 1.296, ftImpact: 0, to: 0.875 } },
          { name: "Zak Smrekar", min: 38, pts: 8, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.51, zScores: { pts: 0.108, reb: 0.312, ast: 1.348, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.555, ftImpact: 0.81, to: -0.773 } },
          { name: "Money Williams", min: 41, pts: 17, reb: 3, ast: 4, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 5, fga: 14, ftm: 5, fta: 6, composite: 0.29, zScores: { pts: 1.528, reb: -0.039, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -1.178, ftImpact: 0.966, to: -3.246 } },
          { name: "Armoni Zeigler", min: 42, pts: 4, reb: 5, ast: 4, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: 0.24, zScores: { pts: -0.523, reb: 0.663, ast: 1.348, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: -0.654, to: -1.597 } },
          { name: "Brandon Benjamin", min: 27, pts: 12, reb: 6, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.66, zScores: { pts: 0.739, reb: 1.014, ast: -0.262, stl: 0.305, blk: 3.848, tpm: -0.696, fgImpact: 1.48, ftImpact: 0, to: -0.773 } },
          { name: "Andrija Bukumirovic", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Ernest Shelton", min: 15, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.681, reb: -1.093, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0, to: 0.875 } },
          { name: "Jacob Furphy", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -0.681, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 68,
        players: [
          { name: "Kanon Catchings", min: 42, pts: 19, reb: 7, ast: 2, stl: 1, blk: 0, to: 6, tpm: 3, fgm: 6, fga: 16, ftm: 4, fta: 6, composite: -0.41, zScores: { pts: 1.844, reb: 1.366, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: -1.116, ftImpact: -0.499, to: -4.07 } },
          { name: "Kareem Stagg", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "James Scott", min: 35, pts: 10, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 0.21, zScores: { pts: 0.424, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 1.729, ftImpact: 0.81, to: -1.597 } },
          { name: "Marcus Millender", min: 39, pts: 13, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 4.16, zScores: { pts: 0.897, reb: 0.663, ast: 1.348, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -0.065, ftImpact: -0.654, to: 0.051 } },
          { name: "Blue Cain", min: 37, pts: 14, reb: 5, ast: 3, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 2.3, zScores: { pts: 1.055, reb: 0.663, ast: 0.812, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.065, ftImpact: 1.215, to: -2.421 } },
          { name: "Mading Kuany", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Andrew Osasuyi", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: 0.875 } },
          { name: "Brady Dunlap", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Donovan Williams Jr.", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Freddie Dilione V", min: 28, pts: 10, reb: 1, ast: 1, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 3.17, zScores: { pts: 0.424, reb: -0.741, ast: -0.262, stl: 3.35, blk: -0.459, tpm: -0.696, fgImpact: -0.126, ftImpact: 0.81, to: 0.875 } }
        ]
      }
    },
      {
      id: "401921778",
      line: "Villanova Wildcats 82 @ Temple Owls 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Vill", name: "Villanova Wildcats", score: 82,
        players: [
          { name: "Devin Royal", min: 33, pts: 3, reb: 5, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -3.02, zScores: { pts: -0.681, reb: 0.663, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -1.422, ftImpact: -0.654, to: -0.773 } },
          { name: "Kwame Evans Jr.", min: 30, pts: 19, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 8, fga: 11, ftm: 2, fta: 2, composite: 4.54, zScores: { pts: 1.844, reb: 0.663, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 2.344, ftImpact: 0.81, to: -0.773 } },
          { name: "Luigi Suigo", min: 25, pts: 32, reb: 9, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 12, fga: 14, ftm: 6, fta: 8, composite: 11.01, zScores: { pts: 3.896, reb: 2.068, ast: -0.262, stl: -0.711, blk: 0.977, tpm: 1.063, fgImpact: 4.444, ftImpact: 0.311, to: -0.773 } },
          { name: "Tyler Perkins", min: 34, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 0.01, zScores: { pts: 0.739, reb: 1.014, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.184, ftImpact: -0.499, to: -1.597 } },
          { name: "Elijah Crawford", min: 33, pts: 10, reb: 6, ast: 9, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 5, fta: 8, composite: 3.5, zScores: { pts: 0.424, reb: 1.014, ast: 4.032, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.122, ftImpact: -1.153, to: 0.051 } },
          { name: "Jake Fiegen", min: 34, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.87, zScores: { pts: -0.681, reb: -0.39, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0, to: 0.875 } },
          { name: "Darryl Simmons II", min: 11, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: 76,
        players: [
          { name: "Sir Issac Herron", min: 14, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -1.154, reb: -0.039, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Dallis Dillard", min: 12, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.01, zScores: { pts: -0.681, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: -0.654, to: 0.875 } },
          { name: "Gavin Griffiths", min: 33, pts: 5, reb: 10, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: -0.365, reb: 2.419, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: -0.99, ftImpact: 0, to: 0.875 } },
          { name: "Cam Scott", min: 35, pts: 13, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 12, ftm: 3, fta: 5, composite: 0.42, zScores: { pts: 0.897, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -1.239, ftImpact: -0.904, to: 0.875 } },
          { name: "Derrian Ford", min: 31, pts: 19, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 14, ftm: 6, fta: 6, composite: 2.31, zScores: { pts: 1.844, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.375, ftImpact: 2.43, to: 0.051 } },
          { name: "Edwin Suarez Jr.", min: 8, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.54, zScores: { pts: -0.523, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: 0.81, to: 0.875 } },
          { name: "Baboucarr Njie", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Mohamed Keita", min: 15, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Jordan Marsh", min: 21, pts: 20, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 13, ftm: 6, fta: 7, composite: 4.62, zScores: { pts: 2.002, reb: -0.039, ast: 0.275, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.799, ftImpact: 1.371, to: 0.051 } },
          { name: "Dez White", min: 13, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.207, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Deuce Drake", min: 10, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.74, zScores: { pts: -0.207, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.122, ftImpact: -0.654, to: 0.875 } }
        ]
      }
    },
      {
      id: "401925814",
      line: "Wofford Terriers 86 @ La Salle Explorers 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WOF", name: "Wofford Terriers", score: 86,
        players: [

        ]
      },
      home: {
        abbr: "LaSal", name: "La Salle Explorers", score: 93,
        players: [
          { name: "Noah Collier", min: 27, pts: 13, reb: 9, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 9, fta: 12, composite: 3.17, zScores: { pts: 0.897, reb: 2.068, ast: 0.275, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: -1.361, ftImpact: 0.467, to: -0.773 } },
          { name: "Jaden Johnson", min: 27, pts: 5, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 4, composite: -4.88, zScores: { pts: -0.365, reb: -0.039, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.122, ftImpact: -2.773, to: -0.773 } },
          { name: "Kam Burton", min: 27, pts: 21, reb: 3, ast: 0, stl: 3, blk: 0, to: 0, tpm: 6, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 10.98, zScores: { pts: 2.16, reb: -0.039, ast: -0.798, stl: 2.335, blk: -0.459, tpm: 4.583, fgImpact: 1.109, ftImpact: 1.215, to: 0.875 } },
          { name: "Rob Dockery", min: 20, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.59, zScores: { pts: -0.365, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.99, ftImpact: -0.654, to: 0.051 } },
          { name: "Trey Moss", min: 25, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.839, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: 0, to: 0.875 } },
          { name: "Eunique Rink", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Bowyn Beatty", min: 11, pts: 1, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.98, zScores: { pts: -0.996, reb: 0.312, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0, ftImpact: -0.654, to: 0.051 } },
          { name: "Vice Zanki", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Anthony Finkley", min: 28, pts: 13, reb: 9, ast: 7, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 4, composite: 4.15, zScores: { pts: 0.897, reb: 2.068, ast: 2.958, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.677, ftImpact: -2.773, to: -1.597 } },
          { name: "RJ Smith", min: 13, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.55, zScores: { pts: 0.739, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 1.048, ftImpact: 0, to: 0.875 } },
          { name: "Devin Booker", min: 18, pts: 19, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 8, ftm: 3, fta: 4, composite: 3.66, zScores: { pts: 1.844, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 1.851, ftImpact: 0.156, to: 0.051 } }
        ]
      }
    },
      {
      id: "401925734",
      line: "Mississippi Valley State Delta Devils 67 @ Michigan Wolverines 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 90,
        players: [
          { name: "J.P. Estrella", min: 23, pts: 19, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 9, ftm: 1, fta: 1, composite: 6.82, zScores: { pts: 1.844, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 3.086, ftImpact: 0.405, to: 0.875 } },
          { name: "Moustapha Thiam", min: 27, pts: 11, reb: 10, ast: 3, stl: 2, blk: 3, to: 2, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 10.18, zScores: { pts: 0.582, reb: 2.419, ast: 0.812, stl: 1.32, blk: 3.848, tpm: 0.183, fgImpact: 1.79, ftImpact: 0, to: -0.773 } },
          { name: "Ricky Liburd", min: 25, pts: 4, reb: 7, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 1.65, zScores: { pts: -0.523, reb: 1.366, ast: 1.885, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: -0.654, to: 0.875 } },
          { name: "Trey McKenney", min: 19, pts: 8, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: 0.108, reb: -0.39, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.184, ftImpact: 0, to: -1.597 } },
          { name: "Elliot Cadeau", min: 32, pts: 14, reb: 4, ast: 8, stl: 1, blk: 0, to: 5, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.59, zScores: { pts: 1.055, reb: 0.312, ast: 3.495, stl: 0.305, blk: -0.459, tpm: 2.823, fgImpact: 0.306, ftImpact: 0, to: -3.246 } },
          { name: "Quinn Costello", min: 18, pts: 14, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 3.64, zScores: { pts: 1.055, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 0.245, ftImpact: 0.81, to: 0.875 } },
          { name: "Oscar Goodman", min: 14, pts: 13, reb: 3, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 1, fta: 1, composite: 4.76, zScores: { pts: 0.897, reb: -0.039, ast: -0.798, stl: 0.305, blk: 2.412, tpm: -0.696, fgImpact: 2.222, ftImpact: 0.405, to: 0.051 } },
          { name: "Jalen Reed", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Marcus Moller", min: 3, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Joseph Hartman", min: 18, pts: 2, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 2, composite: -3.33, zScores: { pts: -0.839, reb: -0.039, ast: 1.885, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.422, ftImpact: -2.118, to: 0.051 } },
          { name: "Kenny Noland", min: 19, pts: 5, reb: 1, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.365, reb: -0.741, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.99, ftImpact: 0, to: -1.597 } }
        ]
      }
    },
      {
      id: "401921874",
      line: "Iowa Hawkeyes 67 @ Purdue Boilermakers 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 67,
        players: [
          { name: "Cooper Koch", min: 40, pts: 11, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.86, zScores: { pts: 0.582, reb: -0.039, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: -0.497, ftImpact: 0, to: -0.773 } },
          { name: "Trevin Jirak", min: 18, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.365, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.99, ftImpact: 0, to: 0.875 } },
          { name: "Tate Sage", min: 33, pts: 7, reb: 7, ast: 5, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 5.21, zScores: { pts: -0.05, reb: 1.366, ast: 1.885, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: -0.929, ftImpact: 0, to: 0.875 } },
          { name: "Isaia Howard", min: 36, pts: 2, reb: 1, ast: 1, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: -1.597 } },
          { name: "Kael Combs", min: 12, pts: 12, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.07, zScores: { pts: 0.739, reb: -1.093, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.616, ftImpact: 0.81, to: 0.875 } },
          { name: "Trey Thompson", min: 9, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: -0.05, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.925, ftImpact: 0, to: 0.875 } },
          { name: "Cam Manyawu", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Jaidyn Coon", min: 4, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.18, zScores: { pts: -0.996, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: -0.654, to: 0.875 } },
          { name: "Ty'Reek Coleman", min: 26, pts: 19, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 6.1, zScores: { pts: 1.844, reb: 0.312, ast: 0.812, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 2.035, ftImpact: 0, to: 0.051 } },
          { name: "Peyton McCollum", min: 20, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.681, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0, to: 0.875 } }
        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 66,
        players: [
          { name: "Caden Pierce", min: 25, pts: 7, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.79, zScores: { pts: -0.05, reb: 0.312, ast: 0.275, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 0.122, ftImpact: 0.81, to: 0.875 } },
          { name: "Daniel Jacobsen", min: 29, pts: 10, reb: 2, ast: 2, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 1.88, zScores: { pts: 0.424, reb: -0.39, ast: 0.275, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 1.358, ftImpact: 0.81, to: -1.597 } },
          { name: "Luke Ertel", min: 18, pts: 5, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: -0.365, reb: 0.663, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -1.732, ftImpact: 0, to: 0.875 } },
          { name: "C.J. Cox", min: 26, pts: 0, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -1.154, reb: 1.014, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Antione West Jr", min: 35, pts: 22, reb: 2, ast: 2, stl: 1, blk: 0, to: 6, tpm: 4, fgm: 9, fga: 16, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: 2.318, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 2.823, fgImpact: 1.293, ftImpact: 0, to: -4.07 } },
          { name: "Enzo Shahrvin", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Omer Mayer", min: 23, pts: 10, reb: 2, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3.24, zScores: { pts: 0.424, reb: -0.39, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 0.555, ftImpact: 0.81, to: -0.773 } },
          { name: "Jack Benter", min: 21, pts: 2, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.839, reb: 0.663, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.051 } },
          { name: "Gicarri Harris", min: 18, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: 0.108, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.555, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401921187",
      line: "Kutztown Golden Bears 67 @ Pennsylvania Quakers 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KUTZ", name: "Kutztown Golden Bears", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 107,
        players: [
          { name: "Lucas Lueth", min: 23, pts: 11, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 1.76, zScores: { pts: 0.582, reb: -0.039, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.79, ftImpact: -0.654, to: -0.773 } },
          { name: "Augustus Gerhart", min: 20, pts: 13, reb: 9, ast: 4, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 7.35, zScores: { pts: 0.897, reb: 2.068, ast: 1.348, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.419, ftImpact: 0.156, to: 0.875 } },
          { name: "TJ Power", min: 21, pts: 17, reb: 4, ast: 5, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 4, composite: 8.37, zScores: { pts: 1.528, reb: 0.312, ast: 1.885, stl: 0.305, blk: 0.977, tpm: 1.943, fgImpact: 1.851, ftImpact: -1.309, to: 0.875 } },
          { name: "Ethan Lin", min: 19, pts: 4, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.37, zScores: { pts: -0.523, reb: 0.312, ast: 1.885, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: 0.051 } },
          { name: "Michael Zanoni", min: 25, pts: 17, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 6.21, zScores: { pts: 1.528, reb: -0.039, ast: -0.262, stl: 1.32, blk: 0.977, tpm: 1.063, fgImpact: 1.17, ftImpact: 0.405, to: 0.051 } },
          { name: "William Kruse", min: 3, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.839, reb: -0.741, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Finley Billy", min: 15, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 1.28, zScores: { pts: -0.05, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 1.62, to: 0.051 } },
          { name: "Michael Pereira", min: 5, pts: 2, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.839, reb: -1.093, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Johnny Keenan", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Isaiah Carroll", min: 15, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: -0.207, reb: 0.312, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.555, ftImpact: 0, to: 0.051 } },
          { name: "Chase Geremia", min: 16, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.05, zScores: { pts: 0.739, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 0.616, ftImpact: 0, to: 0.875 } },
          { name: "Dorian Glogovac", min: 16, pts: 13, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 3.4, zScores: { pts: 0.897, reb: -0.039, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.616, ftImpact: 0.156, to: 0.051 } },
          { name: "Jay Jones", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.154, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Niklas Polonowski", min: 12, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.681, reb: -0.741, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401920880",
      line: "Jacksonville Dolphins 72 @ UCF Knights 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JAX", name: "Jacksonville Dolphins", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 97,
        players: [
          { name: "Churchill Abass", min: 18, pts: 14, reb: 10, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 6, fta: 8, composite: 4.13, zScores: { pts: 1.055, reb: 2.419, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.987, ftImpact: 0.311, to: 0.051 } },
          { name: "John Bol", min: 21, pts: 4, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.43, zScores: { pts: -0.523, reb: 1.717, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Arturo Dean", min: 20, pts: 14, reb: 7, ast: 7, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 2, composite: 5.78, zScores: { pts: 1.055, reb: 1.366, ast: 2.958, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.738, ftImpact: -2.118, to: 0.875 } },
          { name: "Riley Kugel", min: 24, pts: 10, reb: 3, ast: 8, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 6.28, zScores: { pts: 0.424, reb: -0.039, ast: 3.495, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.616, ftImpact: 0, to: 0.875 } },
          { name: "Dior Johnson", min: 26, pts: 23, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 14, ftm: 5, fta: 5, composite: 7.75, zScores: { pts: 2.475, reb: -0.039, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 1.231, ftImpact: 2.025, to: 0.875 } },
          { name: "Dylan Mann", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Lewis Walker", min: 11, pts: 5, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.24, zScores: { pts: -0.365, reb: -0.039, ast: 0.275, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 0.061, ftImpact: 0.81, to: 0.051 } },
          { name: "Jason Asemota", min: 17, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: 0.108, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.558, ftImpact: 0, to: 0.051 } },
          { name: "Elijah Hulsewe", min: 13, pts: 2, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.8, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Jahda Swann", min: 13, pts: 9, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: -0.31, zScores: { pts: 0.266, reb: -0.741, ast: -0.262, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 0.987, ftImpact: -1.059, to: 0.051 } },
          { name: "Carmelo Pacheco", min: 18, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.34, zScores: { pts: -0.207, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -1.361, ftImpact: 0, to: 0.875 } },
          { name: "Mister Dean", min: 10, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -5.03, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: -1.059, to: 0.051 } },
          { name: "Cayden Vasko", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401919830",
      line: "Mercyhurst Lakers 46 @ West Virginia Mountaineers 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MERC", name: "Mercyhurst Lakers", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 87,
        players: [
          { name: "Brenen Lorient", min: 25, pts: 8, reb: 12, ast: 5, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 7.9, zScores: { pts: 0.108, reb: 3.121, ast: 1.885, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 1.729, ftImpact: 0, to: 0.051 } },
          { name: "Mouhamed Sylla", min: 13, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -1.42, zScores: { pts: -0.05, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: -0.654, to: 0.051 } },
          { name: "Miles Sadler", min: 23, pts: 6, reb: 5, ast: 4, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -0.36, zScores: { pts: -0.207, reb: 0.663, ast: 1.348, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: -1.732, ftImpact: 0.81, to: -2.421 } },
          { name: "Seydou Traore", min: 16, pts: 12, reb: 1, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 3.71, zScores: { pts: 0.739, reb: -0.741, ast: -0.262, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: -0.126, ftImpact: 1.62, to: 0.875 } },
          { name: "Finley Bizjack", min: 26, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 6, fta: 7, composite: 3.14, zScores: { pts: 1.055, reb: -0.39, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.187, ftImpact: 1.371, to: 0.051 } },
          { name: "Max Olejasz", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.154, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Javan Buchanan", min: 19, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.64, zScores: { pts: -0.681, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: -0.654, to: -0.773 } },
          { name: "Amadou Seini", min: 17, pts: 11, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 3, fta: 6, composite: 1.42, zScores: { pts: 0.582, reb: 1.717, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 1.729, ftImpact: -1.963, to: 0.051 } },
          { name: "Aliou Dioum", min: 4, pts: 4, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.523, reb: -0.741, ast: -0.798, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Jelani McKoy", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.73, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0.81, to: 0.051 } },
          { name: "Keonte Greybear", min: 6, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -0.681, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "MJ Feenane", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Martin Somerville", min: 21, pts: 9, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 3, fta: 5, composite: 2.73, zScores: { pts: 0.266, reb: -0.39, ast: 0.275, stl: 2.335, blk: -0.459, tpm: 1.063, fgImpact: 0.493, ftImpact: -0.904, to: 0.051 } },
          { name: "Joson Sanon", min: 19, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -3.38, zScores: { pts: -0.365, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.361, ftImpact: -1.059, to: 0.875 } }
        ]
      }
    },
      {
      id: "401918962",
      line: "South Carolina Gamecocks 72 @ NC State Wolfpack 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 72,
        players: [
          { name: "Juan Fernandez", min: 33, pts: 11, reb: 8, ast: 4, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 7.83, zScores: { pts: 0.582, reb: 1.717, ast: 1.348, stl: 2.335, blk: 0.977, tpm: -0.696, fgImpact: 1.358, ftImpact: 0.156, to: 0.051 } },
          { name: "Aleksas Bieliauskas", min: 31, pts: 13, reb: 10, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 6.05, zScores: { pts: 0.897, reb: 2.419, ast: 0.812, stl: -0.711, blk: 2.412, tpm: 0.183, fgImpact: 0.245, ftImpact: 0.561, to: -0.773 } },
          { name: "Camden Heide", min: 35, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.22, zScores: { pts: -0.681, reb: 0.663, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: -0.654, to: 0.051 } },
          { name: "Kory Mincy", min: 28, pts: 22, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 13, ftm: 3, fta: 4, composite: 3.9, zScores: { pts: 2.318, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 1.602, ftImpact: 0.156, to: 0.051 } },
          { name: "Marcus Johnson", min: 33, pts: 17, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 5.37, zScores: { pts: 1.528, reb: -1.093, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 1.48, ftImpact: 0.405, to: 0.051 } },
          { name: "Jakub Necas", min: 20, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.207, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.558, ftImpact: 0, to: -1.597 } },
          { name: "Shane Blakeney", min: 16, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Davion Hannah", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 68,
        players: [
          { name: "Zymicah Wilkins", min: 16, pts: 9, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 2.24, zScores: { pts: 0.266, reb: 0.663, ast: -0.798, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.245, ftImpact: 0.405, to: 0.875 } },
          { name: "Ven-Allen Lubin", min: 36, pts: 19, reb: 12, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 13, ftm: 4, fta: 8, composite: 4.94, zScores: { pts: 1.844, reb: 3.121, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 0.799, ftImpact: -2.617, to: 0.051 } },
          { name: "Preston Edmead", min: 27, pts: 6, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.207, reb: -0.39, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.671, ftImpact: 0, to: 0.051 } },
          { name: "Christian Hammond", min: 23, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -0.523, reb: -0.39, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.249, ftImpact: 0, to: -0.773 } },
          { name: "Paul McNeil Jr.", min: 38, pts: 22, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 16, ftm: 4, fta: 5, composite: 5.62, zScores: { pts: 2.318, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 2.823, fgImpact: -0.313, ftImpact: 0.561, to: 0.875 } },
          { name: "Eemeli Yalaho", min: 22, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.523, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.122, ftImpact: 0, to: 0.875 } },
          { name: "Kyle Evans", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -1.154, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Darius Adams", min: 17, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.523, reb: -0.741, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0.81, to: 0.051 } },
          { name: "R.J. Keene II", min: 15, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401918077",
      line: "Auburn Tigers 76 @ Clemson Tigers 51 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Aub", name: "Auburn Tigers", score: 76,
        players: [
          { name: "Adam Olsen", min: 16, pts: 0, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -1.154, reb: 1.014, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.484, ftImpact: 0, to: 0.875 } },
          { name: "Thomas Dowd", min: 27, pts: 4, reb: 10, ast: 4, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: 4.25, zScores: { pts: -0.523, reb: 2.419, ast: 1.348, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: -0.681, ftImpact: -0.654, to: 0.875 } },
          { name: "Narcisse Ngoy", min: 16, pts: 4, reb: 10, ast: 2, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: 5.91, zScores: { pts: -0.523, reb: 2.419, ast: 0.275, stl: -0.711, blk: 6.72, tpm: -0.696, fgImpact: 0.493, ftImpact: -2.118, to: 0.051 } },
          { name: "Kevin Overton", min: 22, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: 0.73, zScores: { pts: 0.582, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.497, ftImpact: 0.405, to: 0.875 } },
          { name: "Tahaad Pettiford", min: 22, pts: 9, reb: 0, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.32, zScores: { pts: 0.266, reb: -1.093, ast: -0.262, stl: 1.32, blk: 0.977, tpm: 0.183, fgImpact: -0.929, ftImpact: 0.81, to: -1.597 } },
          { name: "Owen Freeman", min: 17, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: -1.29, zScores: { pts: 0.582, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.79, ftImpact: -0.654, to: 0.051 } },
          { name: "Bukky Oboye", min: 21, pts: 13, reb: 1, ast: 0, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 5.36, zScores: { pts: 0.897, reb: -0.741, ast: -0.798, stl: 0.305, blk: 2.412, tpm: 0.183, fgImpact: 1.419, ftImpact: 0.81, to: 0.875 } },
          { name: "Caleb Williams", min: 20, pts: 6, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: -0.207, reb: 0.663, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.555, ftImpact: 0, to: 0.051 } },
          { name: "George Kimble III", min: 17, pts: 7, reb: 0, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: -0.05, reb: -1.093, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.187, ftImpact: 0, to: -0.773 } },
          { name: "Kolby King", min: 22, pts: 11, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: 0.582, reb: 0.663, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 1.358, ftImpact: 0, to: -0.773 } }
        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 51,
        players: [
          { name: "Liutauras Lelevicius", min: 27, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 1, composite: -2.82, zScores: { pts: -0.05, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -1.3, ftImpact: -1.059, to: 0.051 } },
          { name: "Chase Thompson", min: 25, pts: 0, reb: 2, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 2, composite: -6.23, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: -2.596, ftImpact: -2.118, to: -0.773 } },
          { name: "David Fuchs", min: 11, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.681, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: 0, to: 0.875 } },
          { name: "Ace Buckner", min: 33, pts: 6, reb: 8, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 11, ftm: 2, fta: 2, composite: -0.62, zScores: { pts: -0.207, reb: 1.717, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -2.474, ftImpact: 0.81, to: 0.051 } },
          { name: "Cole Certa", min: 39, pts: 12, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.33, zScores: { pts: 0.739, reb: -0.039, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 2.823, fgImpact: 0.616, ftImpact: 0, to: 0.051 } },
          { name: "Blake Davidson", min: 10, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3, zScores: { pts: -1.154, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Trent Steinour", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Dylan Faulkner", min: 24, pts: 10, reb: 8, ast: 2, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 1, composite: 2.27, zScores: { pts: 0.424, reb: 1.717, ast: 0.275, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: 0.677, ftImpact: -1.059, to: -0.773 } },
          { name: "Dallas Thomas", min: 29, pts: 11, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: 0.99, zScores: { pts: 0.582, reb: 0.663, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -1.3, ftImpact: 0.156, to: -0.773 } }
        ]
      }
    },
      {
      id: "401917178",
      line: "UAlbany Great Danes 64 @ Penn State Nittany Lions 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UALB", name: "UAlbany Great Danes", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 97,
        players: [
          { name: "Roko Prkacin", min: 24, pts: 11, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: 2.12, zScores: { pts: 0.582, reb: 2.068, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 1.729, ftImpact: -1.309, to: -0.773 } },
          { name: "Ivan Juric", min: 23, pts: 12, reb: 13, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 5, composite: 4.58, zScores: { pts: 0.739, reb: 3.472, ast: 0.812, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.616, ftImpact: 0.561, to: -0.773 } },
          { name: "Brant Byers", min: 27, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 6, fta: 6, composite: 2.71, zScores: { pts: 0.739, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.99, ftImpact: 2.43, to: 0.051 } },
          { name: "Josh Reed", min: 20, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 1.06, zScores: { pts: 0.424, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.184, ftImpact: 1.215, to: 0.875 } },
          { name: "Dasonte Bowen", min: 30, pts: 12, reb: 3, ast: 8, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 6, fta: 7, composite: 3.03, zScores: { pts: 0.739, reb: -0.039, ast: 3.495, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: 1.371, to: -1.597 } },
          { name: "Francois Wibaut", min: 12, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.33, zScores: { pts: -0.207, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.249, ftImpact: 0, to: 0.051 } },
          { name: "Tim Oboh", min: 13, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.523, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: 0.051 } },
          { name: "Thomas Allard", min: 22, pts: 11, reb: 0, ast: 1, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -1.06, zScores: { pts: 0.582, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.555, ftImpact: 0.81, to: -2.421 } },
          { name: "Grant Spacciapolli", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Andy Gemao", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Reggie Grodin", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Roberts Blums", min: 17, pts: 14, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 5.17, zScores: { pts: 1.055, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 2.823, fgImpact: 0.245, ftImpact: 0.81, to: 0.875 } },
          { name: "Jay Rodgers", min: 8, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.06, zScores: { pts: -0.681, reb: -0.39, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0.405, to: -0.773 } }
        ]
      }
    },
      {
      id: "401911313",
      line: "Brown Bears 63 @ Rhode Island Rams 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brown", name: "Brown Bears", score: 63,
        players: [
          { name: "N'famara Dabo", min: 27, pts: 18, reb: 10, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 4, fta: 7, composite: 2.99, zScores: { pts: 1.686, reb: 2.419, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 1.912, ftImpact: -1.558, to: -0.773 } },
          { name: "Timmy Bollin", min: 18, pts: 8, reb: 4, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: 0.108, reb: 0.312, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.358, ftImpact: 0, to: -1.597 } },
          { name: "Brady Loughlin", min: 27, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0, to: 0.875 } },
          { name: "Isaiah Langham", min: 19, pts: 5, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 3, fta: 4, composite: -4.24, zScores: { pts: -0.365, reb: -0.039, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -2.164, ftImpact: 0.156, to: -0.773 } },
          { name: "Jeremiah Jenkins", min: 36, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: -1.02, zScores: { pts: 0.582, reb: -0.039, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.187, ftImpact: 1.62, to: -3.246 } },
          { name: "Charlie O'Sullivan", min: 7, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.55, zScores: { pts: -0.996, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } },
          { name: "Wyatt DeGraaf", min: 11, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.154, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0, to: 0.875 } },
          { name: "Kenneth Francis Jr.", min: 17, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: -0.05, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.925, ftImpact: 0, to: 0.875 } },
          { name: "Ray Cuevas", min: 25, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -3.59, zScores: { pts: -0.05, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.187, ftImpact: -2.118, to: 0.051 } },
          { name: "Luke Paragon", min: 9, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.96, zScores: { pts: -0.207, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0.405, to: -0.773 } },
          { name: "Malcolm Wrisby-Jefferson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } }
        ]
      },
      home: {
        abbr: "URI", name: "Rhode Island Rams", score: 78,
        players: [
          { name: "Nedas Raupelis", min: 18, pts: 6, reb: 5, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.49, zScores: { pts: -0.207, reb: 0.663, ast: -0.798, stl: 1.32, blk: 2.412, tpm: -0.696, fgImpact: 0.925, ftImpact: 0, to: 0.875 } },
          { name: "Jonah Hinton", min: 33, pts: 17, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 6, fta: 7, composite: 1.81, zScores: { pts: 1.528, reb: -0.39, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.807, ftImpact: 1.371, to: 0.875 } },
          { name: "Jason Fontenet II", min: 21, pts: 10, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 7, composite: -1.72, zScores: { pts: 0.424, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.187, ftImpact: -1.558, to: 0.875 } },
          { name: "Dylan Williamson", min: 30, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: 0.424, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.178, ftImpact: 0, to: -0.773 } },
          { name: "Jahmere Tripp", min: 14, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 6, composite: -6.9, zScores: { pts: -0.839, reb: -1.093, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: -3.427, to: 0.051 } },
          { name: "Matas Deniusas", min: 30, pts: 21, reb: 6, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 12, fta: 13, composite: 6.49, zScores: { pts: 2.16, reb: 1.014, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.497, ftImpact: 3.8, to: -0.773 } },
          { name: "Javon Perry", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Mouhamed Sow", min: 13, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.681, reb: 1.014, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Jalen Harper", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -4.12, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: -1.059, to: 0.051 } },
          { name: "Jaen Chatman", min: 11, pts: 7, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.13, zScores: { pts: -0.05, reb: -1.093, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.864, ftImpact: 0.81, to: 0.051 } },
          { name: "Barrett Loer", min: 9, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -1.154, reb: -0.039, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401911243",
      line: "Richmond Spiders 87 @ East Carolina Pirates 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Rich", name: "Richmond Spiders", score: 87,
        players: [
          { name: "Jamie Kaiser Jr.", min: 30, pts: 22, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 13, ftm: 3, fta: 5, composite: 8.76, zScores: { pts: 2.318, reb: 1.366, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 3.703, fgImpact: 0.799, ftImpact: -0.904, to: 0.875 } },
          { name: "Amon Dorries", min: 20, pts: 6, reb: 0, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.59, zScores: { pts: -0.207, reb: -1.093, ast: 1.348, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.925, ftImpact: 0, to: 0.051 } },
          { name: "Aiden Argabright", min: 33, pts: 10, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.28, zScores: { pts: 0.424, reb: -1.093, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -0.126, ftImpact: 0, to: 0.875 } },
          { name: "Derin Saran", min: 37, pts: 2, reb: 5, ast: 10, stl: 6, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: 10.91, zScores: { pts: -0.839, reb: 0.663, ast: 4.568, stl: 5.38, blk: 0.977, tpm: -0.696, fgImpact: 0, ftImpact: 0.81, to: 0.051 } },
          { name: "Dominick Stewart", min: 26, pts: 23, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 19, ftm: 5, fta: 6, composite: 3.6, zScores: { pts: 2.475, reb: 0.663, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.623, ftImpact: 0.966, to: -1.597 } },
          { name: "Chad Cook", min: 15, pts: 7, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: -0.05, reb: -0.39, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.555, ftImpact: 0, to: 0.875 } },
          { name: "Andrew Ball", min: 16, pts: 12, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 2.99, zScores: { pts: 0.739, reb: 0.312, ast: -0.798, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 1.048, ftImpact: -0.654, to: 0.875 } },
          { name: "Sam Simmons Jr.", min: 7, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Will Harper III", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Collin Tanner", min: 13, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -4.23, zScores: { pts: -0.365, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: -0.654, to: 0.051 } }
        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: 79,
        players: [
          { name: "Jayshayne Woodard", min: 12, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.154, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: -0.773 } },
          { name: "Kaseem Watson", min: 31, pts: 15, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 3, fta: 3, composite: 1.88, zScores: { pts: 1.213, reb: -0.039, ast: -0.262, stl: -0.711, blk: 0.977, tpm: 1.063, fgImpact: -0.807, ftImpact: 1.215, to: -0.773 } },
          { name: "Maxim Klitschko", min: 22, pts: 13, reb: 10, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 5.38, zScores: { pts: 0.897, reb: 2.419, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 1.48, ftImpact: 0.405, to: 0.875 } },
          { name: "Cian Medley", min: 32, pts: 5, reb: 1, ast: 8, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.52, zScores: { pts: -0.365, reb: -0.741, ast: 3.495, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0.81, to: -2.421 } },
          { name: "Brycen Blaine", min: 38, pts: 14, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 0.94, zScores: { pts: 1.055, reb: 0.663, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -1.178, ftImpact: 0.81, to: -1.597 } },
          { name: "Jordyn Buchanan", min: 13, pts: 1, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.54, zScores: { pts: -0.996, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } },
          { name: "Kaden Cooper", min: 18, pts: 12, reb: 6, ast: 0, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 5.7, zScores: { pts: 0.739, reb: 1.014, ast: -0.798, stl: 1.32, blk: 0.977, tpm: 1.063, fgImpact: 2.161, ftImpact: 0, to: -0.773 } },
          { name: "Matthew Hinton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Eli DeLaurier", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Trevor Best", min: 27, pts: 19, reb: 2, ast: 2, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 8, fga: 13, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: 1.844, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 1.602, ftImpact: -0.654, to: -3.246 } }
        ]
      }
    },
      {
      id: "401911213",
      line: "SE Louisiana Lions 61 @ George Washington Revolutionaries 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SELA", name: "SE Louisiana Lions", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 78,
        players: [
          { name: "Lovro Urbiha", min: 27, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 4, fta: 5, composite: -1.76, zScores: { pts: -0.207, reb: 0.663, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -2.535, ftImpact: 0.561, to: 0.875 } },
          { name: "Dylan James", min: 30, pts: 12, reb: 10, ast: 2, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 8.2, zScores: { pts: 0.739, reb: 2.419, ast: 0.275, stl: 2.335, blk: 2.412, tpm: -0.696, fgImpact: 0.677, ftImpact: 0.81, to: -0.773 } },
          { name: "Omari Witherspoon", min: 28, pts: 14, reb: 8, ast: 1, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 9.25, zScores: { pts: 1.055, reb: 1.717, ast: -0.262, stl: 2.335, blk: 0.977, tpm: 1.063, fgImpact: 0.677, ftImpact: 0.81, to: 0.875 } },
          { name: "Felix Kossaras", min: 27, pts: 14, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 3.66, zScores: { pts: 1.055, reb: -0.039, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 2.823, fgImpact: 0.306, ftImpact: 0, to: 0.051 } },
          { name: "Jean Aranguren", min: 22, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 5, fta: 6, composite: 1.04, zScores: { pts: 0.266, reb: 0.663, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0.966, to: -0.773 } },
          { name: "Deng Manyang", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Ryder Frost", min: 12, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: 0.108, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.555, ftImpact: 0, to: 0.051 } },
          { name: "Promis N'Landu", min: 21, pts: 11, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: 0.582, reb: -0.39, ast: 0.812, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.436, ftImpact: 0, to: 0.051 } },
          { name: "Jalen Rougier-Roane", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Andrew Phillips", min: 17, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -0.839, reb: -1.093, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: 0.875 } },
          { name: "Terrance Arceneaux", min: 14, pts: 2, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401911203",
      line: "Boston University Terriers 55 @ Fordham Rams 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BU", name: "Boston University Terriers", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 65,
        players: [
          { name: "Roor Akhuar", min: 21, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.365, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.249, ftImpact: 0, to: 0.875 } },
          { name: "Abass Bodija", min: 25, pts: 3, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -4.21, zScores: { pts: -0.681, reb: 1.366, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -2.164, ftImpact: -0.654, to: 0.051 } },
          { name: "Jack Whitbourn", min: 22, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 6, composite: -3.78, zScores: { pts: -0.365, reb: 1.014, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: -1.963, to: 0.875 } },
          { name: "Lateef Patrick Jr.", min: 27, pts: 16, reb: 4, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 7, fta: 9, composite: 4.32, zScores: { pts: 1.371, reb: 0.312, ast: 1.885, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.868, ftImpact: 0.716, to: 0.875 } },
          { name: "Amir Lindsey", min: 28, pts: 11, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 1.99, zScores: { pts: 0.582, reb: -0.39, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.616, ftImpact: -0.249, to: 0.051 } },
          { name: "Akira Jacobs", min: 14, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.365, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.249, ftImpact: 0, to: 0.875 } },
          { name: "Rikus Schulte", min: 19, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -1.68, zScores: { pts: -0.05, reb: -0.39, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.184, ftImpact: -0.654, to: 0.875 } },
          { name: "Kelvin Odih", min: 17, pts: 8, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 5, fta: 6, composite: 2.26, zScores: { pts: 0.108, reb: 1.014, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0.966, to: 0.875 } },
          { name: "Hassan Koureissi", min: 18, pts: 5, reb: 1, ast: 1, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -4.6, zScores: { pts: -0.365, reb: -0.741, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -0.31, ftImpact: 0.156, to: -3.246 } },
          { name: "Desmond Bellot Jr.", min: 9, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -1.154, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401909537",
      line: "Stonehill Skyhawks 52 @ Providence Friars 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STO", name: "Stonehill Skyhawks", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "Prov", name: "Providence Friars", score: 61,
        players: [
          { name: "Arrinten Page", min: 23, pts: 19, reb: 3, ast: 0, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 8, fga: 12, ftm: 2, fta: 4, composite: 3.8, zScores: { pts: 1.844, reb: -0.039, ast: -0.798, stl: 0.305, blk: 2.412, tpm: 0.183, fgImpact: 1.973, ftImpact: -1.309, to: -0.773 } },
          { name: "Elijah Saunders", min: 29, pts: 6, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -0.79, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -1.361, ftImpact: -0.654, to: 0.875 } },
          { name: "Malik Mack", min: 36, pts: 14, reb: 10, ast: 7, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 15, ftm: 4, fta: 5, composite: 7.29, zScores: { pts: 1.055, reb: 2.419, ast: 2.958, stl: 2.335, blk: 0.977, tpm: -0.696, fgImpact: -1.549, ftImpact: 0.561, to: -0.773 } },
          { name: "Ryan Mela", min: 15, pts: 4, reb: 4, ast: 1, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.523, reb: 0.312, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.619, ftImpact: 0, to: -2.421 } },
          { name: "Miles Byrd", min: 28, pts: 2, reb: 2, ast: 3, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: 0.8, zScores: { pts: -0.839, reb: -0.39, ast: 0.812, stl: 1.32, blk: 2.412, tpm: -0.696, fgImpact: -1.855, ftImpact: 0.81, to: -0.773 } },
          { name: "Leonardo Marangon", min: 18, pts: 9, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 2.84, zScores: { pts: 0.266, reb: -0.39, ast: -0.798, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.555, ftImpact: 0.405, to: 0.875 } },
          { name: "Javon Bardwell", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Jacob Bannarbie", min: 14, pts: 2, reb: 6, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 4, composite: -2.02, zScores: { pts: -0.839, reb: 1.014, ast: 1.348, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.061, ftImpact: -4.237, to: 0.051 } },
          { name: "Samson Aletan", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Ryan Sabol", min: 12, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.681, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: 0, to: 0.051 } },
          { name: "Gavin Hightower", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401920762",
      line: "Belmont Bruins 62 @ Western Kentucky Hilltoppers 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Belm", name: "Belmont Bruins", score: 62,
        players: [
          { name: "Eoin Dillon", min: 32, pts: 15, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: 4.73, zScores: { pts: 1.213, reb: 0.663, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 1.943, fgImpact: 0.367, ftImpact: -1.059, to: 0.051 } },
          { name: "Vincent Neugebauer", min: 24, pts: 8, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 6, composite: 0.02, zScores: { pts: 0.108, reb: 0.312, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.619, ftImpact: -0.499, to: 0.875 } },
          { name: "Jack Smiley", min: 37, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: -1.39, zScores: { pts: 1.371, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.746, ftImpact: 0.81, to: -3.246 } },
          { name: "Jabez Jenkins", min: 15, pts: 1, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.996, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.051 } },
          { name: "Isaiah West", min: 19, pts: 4, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.32, zScores: { pts: -0.523, reb: -0.39, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.81, to: 0.875 } },
          { name: "Kayden Fish", min: 16, pts: 7, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 3, composite: -3.18, zScores: { pts: -0.05, reb: 1.014, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.296, ftImpact: -1.714, to: -1.597 } },
          { name: "Ethan Sage", min: 18, pts: 5, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.5, zScores: { pts: -0.365, reb: 0.312, ast: -0.262, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Matthew Zobrist", min: 18, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.523, reb: -0.39, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.619, ftImpact: 0, to: 0.875 } },
          { name: "Aleksa Ristic", min: 21, pts: 2, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.839, reb: -0.039, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.422, ftImpact: 0, to: -0.773 } }
        ]
      },
      home: {
        abbr: "WKU", name: "Western Kentucky Hilltoppers", score: 74,
        players: [

        ]
      }
    },
      {
      id: "401912712",
      line: "Arkansas Razorbacks 83 @ North Carolina Tar Heels 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 83,
        players: [
          { name: "Miikka Muurinen", min: 18, pts: 13, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.49, zScores: { pts: 0.897, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.616, ftImpact: 0.81, to: -0.773 } },
          { name: "Cooper Bowser", min: 33, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -1.63, zScores: { pts: -0.05, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.555, ftImpact: -0.654, to: 0.875 } },
          { name: "Davion Thompson", min: 32, pts: 17, reb: 1, ast: 4, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 5.29, zScores: { pts: 1.528, reb: -0.741, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 3.703, fgImpact: 2.222, ftImpact: 0, to: -1.597 } },
          { name: "Jordan Smith Jr.", min: 36, pts: 16, reb: 7, ast: 9, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 15, ftm: 2, fta: 4, composite: 5.48, zScores: { pts: 1.371, reb: 1.366, ast: 4.032, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.746, ftImpact: -1.309, to: 0.875 } },
          { name: "Billy Richmond III", min: 36, pts: 20, reb: 6, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 4, fta: 6, composite: 7.31, zScores: { pts: 2.002, reb: 1.014, ast: 2.422, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 0.799, ftImpact: -0.499, to: -0.773 } },
          { name: "Abdou Toure", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Caleb Ourigou", min: 7, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "JJ Andrews", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Maper Maker", min: 15, pts: 2, reb: 2, ast: 2, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: -0.839, reb: -0.39, ast: 0.275, stl: -0.711, blk: 3.848, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: -1.597 } },
          { name: "Jeremiah Wilkinson", min: 11, pts: 6, reb: 1, ast: 1, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -0.207, reb: -0.741, ast: -0.262, stl: 2.335, blk: -0.459, tpm: 1.063, fgImpact: -0.249, ftImpact: 0, to: -1.597 } }
        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 82,
        players: [
          { name: "Maximo Adams", min: 33, pts: 18, reb: 10, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 16, ftm: 2, fta: 4, composite: 4.33, zScores: { pts: 1.686, reb: 2.419, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 2.823, fgImpact: -1.116, ftImpact: -1.309, to: -0.773 } },
          { name: "Jarin Stevenson", min: 32, pts: 7, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 0.99, zScores: { pts: -0.05, reb: -0.039, ast: -0.262, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: -0.99, ftImpact: 0.81, to: 0.051 } },
          { name: "Sayon Keita", min: 24, pts: 4, reb: 8, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 0.55, zScores: { pts: -0.523, reb: 1.717, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -1.361, ftImpact: 0, to: 0.875 } },
          { name: "Matt Able", min: 31, pts: 13, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.16, zScores: { pts: 0.897, reb: 0.312, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.677, ftImpact: -0.654, to: -0.773 } },
          { name: "Terrence Brown", min: 32, pts: 17, reb: 4, ast: 6, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 7, fga: 15, ftm: 3, fta: 4, composite: 1.39, zScores: { pts: 1.528, reb: 0.312, ast: 2.422, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.058, ftImpact: 0.156, to: -3.246 } },
          { name: "Alex Samodurov", min: 12, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: -0.05, reb: 0.312, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.555, ftImpact: 0, to: 0.875 } },
          { name: "Cameron Fens", min: 11, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 1, composite: -2.7, zScores: { pts: -0.365, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.619, ftImpact: 0.405, to: 0.051 } },
          { name: "Isaiah Denis", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Kevin Thomas", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Jaydon Young", min: 13, pts: 11, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: 0.582, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 0.987, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401909528",
      line: "Wagner Seahawks 47 @ Marquette Golden Eagles 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WAG", name: "Wagner Seahawks", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 73,
        players: [
          { name: "Sananda Fru", min: 25, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.81, zScores: { pts: -0.365, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.122, ftImpact: -0.654, to: 0.051 } },
          { name: "Royce Parham", min: 26, pts: 19, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 8, ftm: 4, fta: 6, composite: 2.55, zScores: { pts: 1.844, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 1.851, ftImpact: -0.499, to: -0.773 } },
          { name: "Damarius Owens", min: 16, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.154, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.051 } },
          { name: "Adrien Stevens", min: 23, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 1, composite: 1.02, zScores: { pts: 0.739, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.677, ftImpact: -1.059, to: 0.051 } },
          { name: "Nigel James Jr.", min: 22, pts: 9, reb: 2, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.03, zScores: { pts: 0.266, reb: -0.39, ast: 1.885, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: -0.558, ftImpact: 0, to: 0.051 } },
          { name: "Joshua Clark", min: 19, pts: 8, reb: 4, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 4.39, zScores: { pts: 0.108, reb: 0.312, ast: -0.262, stl: -0.711, blk: 3.848, tpm: -0.696, fgImpact: 0.925, ftImpact: 0.81, to: 0.051 } },
          { name: "Caedin Hamilton", min: 8, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Alex Egbuonu", min: 12, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.16, zScores: { pts: -0.839, reb: 0.312, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0.81, to: 0.051 } },
          { name: "Michael Phillips II", min: 15, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.98, zScores: { pts: 0.266, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.555, ftImpact: 0, to: 0.875 } },
          { name: "Ian Miletic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Ethan Johnston", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0, to: 0.875 } },
          { name: "Nolan Minessale", min: 14, pts: 4, reb: 1, ast: 4, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.523, reb: -0.741, ast: 1.348, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: -0.773 } },
          { name: "Colin Porter", min: 12, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 3, composite: -3.03, zScores: { pts: -0.681, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 1.215, to: 0.051 } }
        ]
      }
    },
      {
      id: "401927358",
      line: "Loras Duhawks 40 @ Bradley Braves 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LOR", name: "Loras Duhawks", score: 40,
        players: [

        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 90,
        players: [
          { name: "Josh Ibukunoluwa", min: 23, pts: 8, reb: 6, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: 1.07, zScores: { pts: 0.108, reb: 1.014, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 0.122, ftImpact: -1.963, to: 0.051 } },
          { name: "Xander Alarie", min: 27, pts: 13, reb: 19, ast: 5, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 10.33, zScores: { pts: 0.897, reb: 5.579, ast: 1.885, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 1.048, ftImpact: -0.654, to: -0.773 } },
          { name: "Max Gaspa", min: 28, pts: 10, reb: 4, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 5, fta: 6, composite: 4.06, zScores: { pts: 0.424, reb: 0.312, ast: 1.885, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.619, ftImpact: 0.966, to: 0.051 } },
          { name: "Kyle Grill", min: 31, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.207, reb: -0.039, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.619, ftImpact: 0, to: 0.051 } },
          { name: "Trevon Payton", min: 24, pts: 21, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 15, ftm: 1, fta: 2, composite: 3.96, zScores: { pts: 2.16, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 0.861, ftImpact: -0.654, to: 0.051 } },
          { name: "Ben Thornbrue", min: 10, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: -0.681, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Dimitrije Pavlovic", min: 3, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.523, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: 0, to: 0.875 } },
          { name: "Jackson Seastrunk", min: 16, pts: 11, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 2, composite: -0.5, zScores: { pts: 0.582, reb: -0.39, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 1.419, ftImpact: -2.118, to: -0.773 } },
          { name: "Gus Rugaard", min: 14, pts: 1, reb: 1, ast: 2, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 1, composite: -2.67, zScores: { pts: -0.996, reb: -0.741, ast: 0.275, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0.405, to: -2.421 } },
          { name: "Timoty van der Knaap", min: 24, pts: 13, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 4.88, zScores: { pts: 0.897, reb: -0.039, ast: 0.275, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: 1.419, ftImpact: 0.81, to: 0.051 } }
        ]
      }
    },
      {
      id: "401925689",
      line: "Alcorn State Braves 50 @ Iowa State Cyclones 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 96,
        players: [
          { name: "Dominykas Pleta", min: 15, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -1.17, zScores: { pts: -0.05, reb: 0.312, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 1.296, ftImpact: -0.654, to: 0.051 } },
          { name: "Tre Singleton", min: 26, pts: 19, reb: 9, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 9, fga: 15, ftm: 1, fta: 2, composite: 8.04, zScores: { pts: 1.844, reb: 2.068, ast: 1.885, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: 1.664, ftImpact: -0.654, to: 0.051 } },
          { name: "Jaquan Johnson", min: 17, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.207, reb: -0.39, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.187, ftImpact: 0, to: -0.773 } },
          { name: "Ryan Prather Jr.", min: 30, pts: 20, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 6, fta: 6, composite: 5.81, zScores: { pts: 2.002, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 0.677, ftImpact: 2.43, to: 0.051 } },
          { name: "Tamin Lipsey", min: 27, pts: 6, reb: 5, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 2, composite: 1.46, zScores: { pts: -0.207, reb: 0.663, ast: 2.958, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: -0.99, ftImpact: -2.118, to: -0.773 } },
          { name: "Dorian Rinaldo-Komlan", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Taj Manning", min: 17, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.53, zScores: { pts: -0.839, reb: 0.663, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0.81, to: -0.773 } },
          { name: "Xzavion Mitchell", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.051 } },
          { name: "Blake Buchanan", min: 15, pts: 8, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.87, zScores: { pts: 0.108, reb: 1.366, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.616, ftImpact: 0, to: 0.875 } },
          { name: "Jamarion Batemon", min: 20, pts: 11, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 3.43, zScores: { pts: 0.582, reb: 0.663, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.943, fgImpact: -0.929, ftImpact: 0.81, to: -0.773 } },
          { name: "Yusef Gray Jr.", min: 3, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.523, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: 0, to: 0.875 } },
          { name: "Leon Bond III", min: 24, pts: 9, reb: 3, ast: 2, stl: 6, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 7.23, zScores: { pts: 0.266, reb: -0.039, ast: 0.275, stl: 5.38, blk: 0.977, tpm: -0.696, fgImpact: 0.616, ftImpact: 0.405, to: 0.051 } }
        ]
      }
    },
      {
      id: "401918973",
      line: "Stephen F. Austin Lumberjacks 92 @ SMU Mustangs 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SFA", name: "Stephen F. Austin Lumberjacks", score: 92,
        players: [

        ]
      },
      home: {
        abbr: "SMU", name: "SMU Mustangs", score: 98,
        players: [
          { name: "Jaden Toombs", min: 19, pts: 6, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 6, composite: -4.47, zScores: { pts: -0.207, reb: -0.039, ast: 1.348, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: -3.427, to: -0.773 } },
          { name: "Jaylin Stewart", min: 21, pts: 7, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.73, zScores: { pts: -0.05, reb: -0.039, ast: -0.262, stl: 0.305, blk: 0.977, tpm: 0.183, fgImpact: -0.249, ftImpact: 0.81, to: 0.051 } },
          { name: "Rowan Brumbaugh", min: 22, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -2.04, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.361, ftImpact: 0.81, to: 0.051 } },
          { name: "Oziyah Sellers", min: 32, pts: 30, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 9, ftm: 14, fta: 14, composite: 11.14, zScores: { pts: 3.58, reb: -0.741, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 1.48, ftImpact: 5.67, to: -0.773 } },
          { name: "Jakub Szumert", min: 31, pts: 22, reb: 8, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 8, fga: 12, ftm: 4, fta: 6, composite: 7.89, zScores: { pts: 2.318, reb: 1.717, ast: 0.812, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 1.973, ftImpact: -0.499, to: -0.773 } },
          { name: "Billy White III", min: 16, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.681, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: 0, to: 0.875 } },
          { name: "Johan Munch", min: 17, pts: 4, reb: 1, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.82, zScores: { pts: -0.523, reb: -0.741, ast: -0.262, stl: 1.32, blk: 0.977, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.81, to: 0.875 } },
          { name: "Nic Codie", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Jacob Patrick", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.681, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Cameron Lomax", min: 8, pts: 4, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.07, zScores: { pts: -0.523, reb: -1.093, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0.81, to: 0.875 } },
          { name: "David Terrell Jr.", min: 20, pts: 13, reb: 4, ast: 6, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 7, fta: 9, composite: 0.15, zScores: { pts: 0.897, reb: 0.312, ast: 2.422, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.929, ftImpact: 0.716, to: -2.421 } }
        ]
      }
    },
      {
      id: "401917969",
      line: "Pepperdine Waves 62 @ Abilene Christian Wildcats 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 62,
        players: [
          { name: "Petar Majstorovic", min: 32, pts: 18, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 6, fta: 9, composite: -0.02, zScores: { pts: 1.686, reb: 0.663, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.738, ftImpact: -0.748, to: -0.773 } },
          { name: "Anthony Robinson", min: 27, pts: 8, reb: 13, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 8, composite: 1.1, zScores: { pts: 0.108, reb: 3.472, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.493, ftImpact: -2.617, to: 0.875 } },
          { name: "Dontae Russo-Nance", min: 27, pts: 3, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -5.24, zScores: { pts: -0.681, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.484, ftImpact: 0.156, to: -1.597 } },
          { name: "Jahari Williamson", min: 34, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 5, fta: 7, composite: -3.79, zScores: { pts: 0.108, reb: -0.39, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: -0.094, to: -1.597 } },
          { name: "Will McClendon", min: 26, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Oliver Kanden", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Alex Constanza", min: 21, pts: 16, reb: 6, ast: 0, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 13, ftm: 3, fta: 6, composite: 1.73, zScores: { pts: 1.371, reb: 1.014, ast: -0.798, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: -0.004, ftImpact: -1.963, to: 0.051 } },
          { name: "Anto Balian", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Evan Haywood", min: 28, pts: 9, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 3, fta: 5, composite: -2.19, zScores: { pts: 0.266, reb: 0.663, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -1.361, ftImpact: -0.904, to: 0.051 } }
        ]
      },
      home: {
        abbr: "ACU", name: "Abilene Christian Wildcats", score: 71,
        players: [

        ]
      }
    },
      {
      id: "401909507",
      line: "North Alabama Lions 75 @ DePaul Blue Demons 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNA", name: "North Alabama Lions", score: 75,
        players: [

        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 102,
        players: [
          { name: "Fabian Flores", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Ade Popoola", min: 27, pts: 23, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 7, fgm: 8, fga: 19, ftm: 0, fta: 1, composite: 4.08, zScores: { pts: 2.475, reb: 0.312, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 5.463, fgImpact: -0.623, ftImpact: -1.059, to: -1.597 } },
          { name: "Noah Meeusen", min: 20, pts: 5, reb: 4, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 5, fta: 8, composite: 1.02, zScores: { pts: -0.365, reb: 0.312, ast: 0.812, stl: 0.305, blk: 2.412, tpm: -0.696, fgImpact: -1.484, ftImpact: -1.153, to: 0.875 } },
          { name: "Koree Cotton", min: 27, pts: 8, reb: 4, ast: 4, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.06, zScores: { pts: 0.108, reb: 0.312, ast: 1.348, stl: -0.711, blk: 0.977, tpm: 1.063, fgImpact: 0.555, ftImpact: 0, to: -1.597 } },
          { name: "Layden Blocker", min: 31, pts: 5, reb: 6, ast: 7, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: 1.36, zScores: { pts: -0.365, reb: 1.014, ast: 2.958, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -1.793, ftImpact: 0.156, to: -0.773 } },
          { name: "Jonas Johnson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Andrew Jensen", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Theo Pierre-Justin", min: 10, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.13, zScores: { pts: -0.523, reb: 0.312, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.81, to: 0.875 } },
          { name: "Magoon Gwath", min: 26, pts: 16, reb: 5, ast: 1, stl: 2, blk: 4, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 2, composite: 12.02, zScores: { pts: 1.371, reb: 0.663, ast: -0.262, stl: 1.32, blk: 5.284, tpm: -0.696, fgImpact: 2.654, ftImpact: 0.81, to: 0.875 } },
          { name: "Wilson Jacques", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -1.154, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Kruz McClure", min: 20, pts: 21, reb: 6, ast: 5, stl: 4, blk: 2, to: 1, tpm: 3, fgm: 6, fga: 9, ftm: 6, fta: 6, composite: 16.73, zScores: { pts: 2.16, reb: 1.014, ast: 1.885, stl: 3.35, blk: 2.412, tpm: 1.943, fgImpact: 1.48, ftImpact: 2.43, to: 0.051 } },
          { name: "Kahmare Holmes", min: 20, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 6, fta: 9, composite: 1.36, zScores: { pts: 1.686, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 1.419, ftImpact: -0.748, to: -0.773 } },
          { name: "Nate Kasher", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Noah Smith", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401929177",
      line: "UT Arlington Mavericks 74 @ Colorado State Rams 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTA", name: "UT Arlington Mavericks", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "ColSt", name: "Colorado State Rams", score: 95,
        players: [
          { name: "Kyle Jorgensen", min: 25, pts: 17, reb: 7, ast: 4, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 4, fta: 4, composite: 11.94, zScores: { pts: 1.528, reb: 1.366, ast: 1.348, stl: 1.32, blk: 0.977, tpm: 1.943, fgImpact: 1.79, ftImpact: 1.62, to: 0.051 } },
          { name: "Carey Booth", min: 26, pts: 13, reb: 8, ast: 1, stl: 0, blk: 3, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: 6.94, zScores: { pts: 0.897, reb: 1.717, ast: -0.262, stl: -0.711, blk: 3.848, tpm: 1.063, fgImpact: -0.065, ftImpact: 0.405, to: 0.051 } },
          { name: "Justin Menard", min: 20, pts: 5, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 1.13, zScores: { pts: -0.365, reb: 0.663, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0.81, to: 0.875 } },
          { name: "Josh Pascarelli", min: 24, pts: 8, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: 0.108, reb: -0.741, ast: 0.812, stl: -0.711, blk: 0.977, tpm: 1.063, fgImpact: -1.671, ftImpact: 0, to: 0.051 } },
          { name: "Jase Butler", min: 26, pts: 14, reb: 6, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 8, fta: 9, composite: 5.8, zScores: { pts: 1.055, reb: 1.014, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.122, ftImpact: 2.181, to: -0.773 } },
          { name: "Eric Fiedler", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.96, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Docker Tedeschi", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -1.154, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Rashaan Mbemba", min: 16, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: 0.108, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: -0.187, ftImpact: 0, to: 0.875 } },
          { name: "Amondo Miller Jr.", min: 10, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.79, zScores: { pts: -0.365, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: 0.051 } },
          { name: "Pops Dunson", min: 18, pts: 16, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 7, fta: 8, composite: 5.59, zScores: { pts: 1.371, reb: -0.741, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 1.943, fgImpact: 0.184, ftImpact: 1.776, to: 0.875 } },
          { name: "River Sawyer", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Jojo McIver", min: 21, pts: 7, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 7, composite: -0.8, zScores: { pts: -0.05, reb: 0.312, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: -1.558, to: 0.875 } }
        ]
      }
    },
      {
      id: "401921876",
      line: "Wisconsin Badgers 82 @ Northwestern Wildcats 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 82,
        players: [
          { name: "Austin Rapp", min: 28, pts: 2, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.839, reb: 0.663, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.422, ftImpact: 0, to: 0.875 } },
          { name: "Nolan Winter", min: 25, pts: 12, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.78, zScores: { pts: 0.739, reb: 1.014, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.245, ftImpact: 0.81, to: 0.875 } },
          { name: "Owen Foxwell", min: 35, pts: 14, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 15, ftm: 3, fta: 4, composite: 0.39, zScores: { pts: 1.055, reb: 0.312, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.549, ftImpact: 0.156, to: 0.051 } },
          { name: "Braeden Carrington", min: 33, pts: 21, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 11, ftm: 2, fta: 4, composite: 7.05, zScores: { pts: 2.16, reb: -0.039, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 3.703, fgImpact: 1.541, ftImpact: -1.309, to: 0.875 } },
          { name: "Eian Elmer", min: 25, pts: 13, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 3, composite: 1.3, zScores: { pts: 0.897, reb: 1.014, ast: -0.798, stl: -0.711, blk: 0.977, tpm: 0.183, fgImpact: -0.065, ftImpact: -0.249, to: 0.051 } },
          { name: "Will Garlock", min: 17, pts: 6, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.207, reb: -0.741, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0.925, ftImpact: 0, to: -0.773 } },
          { name: "Hayden Jones", min: 25, pts: 12, reb: 10, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 4.81, zScores: { pts: 0.739, reb: 2.419, ast: 0.812, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.851, ftImpact: 0, to: -1.597 } },
          { name: "Zach Kinziger", min: 12, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.839, reb: -1.093, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "NW", name: "Northwestern Wildcats", score: 73,
        players: [
          { name: "Jack Karasinski", min: 17, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -2.8, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.484, ftImpact: 0.81, to: 0.875 } },
          { name: "Symon Ghai", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Angelo Ciaravino", min: 23, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.207, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.929, ftImpact: 0, to: 0.875 } },
          { name: "Jake West", min: 38, pts: 27, reb: 2, ast: 8, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 9, fga: 16, ftm: 8, fta: 8, composite: 11.65, zScores: { pts: 3.107, reb: -0.39, ast: 3.495, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 1.293, ftImpact: 3.24, to: 0.875 } },
          { name: "LA Pratt", min: 31, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: 0.582, reb: -0.039, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.807, ftImpact: 0, to: -1.597 } },
          { name: "Okku Federiko", min: 34, pts: 11, reb: 4, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 5, fta: 6, composite: 5.13, zScores: { pts: 0.582, reb: 0.312, ast: 0.275, stl: 0.305, blk: 2.412, tpm: -0.696, fgImpact: 0.925, ftImpact: 0.966, to: 0.051 } },
          { name: "Colin Smith", min: 24, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Aleksej Kostic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Phoenix Gill", min: 26, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.24, zScores: { pts: 0.582, reb: 1.014, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.306, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401911525",
      line: "Portland Pilots 66 @ UC Davis Aggies 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Portl", name: "Portland Pilots", score: 66,
        players: [
          { name: "Timo George", min: 30, pts: 13, reb: 9, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 5, composite: 4.02, zScores: { pts: 0.897, reb: 2.068, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 1.048, ftImpact: -0.904, to: 0.051 } },
          { name: "Kaia Isaac", min: 34, pts: 3, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.681, reb: -0.741, ast: 1.348, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: 0, to: 0.051 } },
          { name: "Riley Parker", min: 30, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 3, composite: 2.02, zScores: { pts: 0.108, reb: 0.312, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: -0.99, ftImpact: 1.215, to: 0.051 } },
          { name: "Jaxon Olvera", min: 28, pts: 20, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 16, ftm: 2, fta: 2, composite: 4.08, zScores: { pts: 2.002, reb: 0.312, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 1.063, fgImpact: 0.49, ftImpact: 0.81, to: -0.773 } },
          { name: "Hunter Adam", min: 27, pts: 12, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 12, ftm: 1, fta: 3, composite: 1.08, zScores: { pts: 0.739, reb: 1.717, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: -1.239, ftImpact: -1.714, to: 0.051 } },
          { name: "Henry Sewell", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Austin Foxwell", min: 10, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.56, zScores: { pts: -0.681, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -1.052, ftImpact: 0, to: 0.051 } },
          { name: "Dante Censori-Hercules", min: 17, pts: 0, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -1.154, reb: 0.312, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "RJ Nance Jr.", min: 21, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.66, zScores: { pts: -0.05, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.249, ftImpact: -1.309, to: 0.051 } },
          { name: "Carlin Briggs", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } }
        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 60,
        players: [
          { name: "Isaiah Chappell", min: 26, pts: 17, reb: 7, ast: 1, stl: 1, blk: 2, to: 1, tpm: 5, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 9.1, zScores: { pts: 1.528, reb: 1.366, ast: -0.262, stl: 0.305, blk: 2.412, tpm: 3.703, fgImpact: -0.004, ftImpact: 0, to: 0.051 } },
          { name: "Ylan Esso-Essis", min: 32, pts: 14, reb: 9, ast: 2, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 13, ftm: 4, fta: 4, composite: 3.14, zScores: { pts: 1.055, reb: 2.068, ast: 0.275, stl: -0.711, blk: 0.977, tpm: 1.063, fgImpact: -1.61, ftImpact: 1.62, to: -1.597 } },
          { name: "Chase Rawlins", min: 22, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -0.365, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.619, ftImpact: 0, to: -1.597 } },
          { name: "Jalen Stokes", min: 33, pts: 5, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 13, ftm: 1, fta: 2, composite: -2.22, zScores: { pts: -0.365, reb: 1.717, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -3.216, ftImpact: -0.654, to: 0.875 } },
          { name: "Clarence Massamba", min: 28, pts: 6, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: 0.83, zScores: { pts: -0.207, reb: 1.366, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -1.422, ftImpact: 1.62, to: 0.051 } },
          { name: "Omer Suljanovic", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.14, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.113, ftImpact: 0.81, to: 0.051 } },
          { name: "Veniamin Abosi", min: 20, pts: 2, reb: 4, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -3.69, zScores: { pts: -0.839, reb: 0.312, ast: 0.275, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.31, ftImpact: -2.118, to: -1.597 } },
          { name: "Aleks Szymczyk", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Connor Sevilla", min: 19, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.54, zScores: { pts: 0.108, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.619, ftImpact: 0.81, to: 0.875 } },
          { name: "Caspian Jones", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.55, zScores: { pts: -0.996, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } }
        ]
      }
    },
      {
      id: "401911339",
      line: "Denver Pioneers 87 @ Air Force Falcons 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 87,
        players: [
          { name: "Oskar Stumer", min: 29, pts: 12, reb: 7, ast: 9, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 5, fta: 8, composite: 4.79, zScores: { pts: 0.739, reb: 1.366, ast: 4.032, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 0.555, ftImpact: -1.153, to: -0.773 } },
          { name: "Harry Bates", min: 14, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -5.06, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: -1.597 } },
          { name: "Shaun Wysocki", min: 32, pts: 26, reb: 10, ast: 0, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 12, fga: 19, ftm: 0, fta: 1, composite: 7.67, zScores: { pts: 2.949, reb: 2.419, ast: -0.798, stl: 0.305, blk: 0.977, tpm: 1.063, fgImpact: 2.589, ftImpact: -1.059, to: -0.773 } },
          { name: "Carson Johnson", min: 37, pts: 16, reb: 4, ast: 4, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 8, ftm: 0, fta: 1, composite: 3.05, zScores: { pts: 1.371, reb: 0.312, ast: 1.348, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 1.851, ftImpact: -1.059, to: -2.421 } },
          { name: "Kam Martin", min: 34, pts: 17, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: 4.55, zScores: { pts: 1.528, reb: 1.014, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: -0.436, ftImpact: -0.499, to: 0.875 } },
          { name: "Charlie Dimmock", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -1.154, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Jordan Rogers", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Spencer Mahoney", min: 9, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -2.78, zScores: { pts: -0.05, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: -0.654, to: 0.051 } },
          { name: "Baba Mbengue", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Will Kirsch", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.9, zScores: { pts: -0.996, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } },
          { name: "Jaelen Nelson", min: 13, pts: 0, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -2.6, zScores: { pts: -1.154, reb: -0.39, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.371, ftImpact: -1.059, to: 0.051 } },
          { name: "CJ Hyland", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Logan Threatt", min: 11, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.05, zScores: { pts: -0.207, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: 0.81, to: 0.875 } }
        ]
      },
      home: {
        abbr: "AF", name: "Air Force Falcons", score: 75,
        players: [
          { name: "Lucas Hobin", min: 34, pts: 19, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 12, ftm: 5, fta: 5, composite: 6.43, zScores: { pts: 1.844, reb: 1.014, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: -0.436, ftImpact: 2.025, to: 0.051 } },
          { name: "Caleb Walker", min: 34, pts: 21, reb: 5, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 12, ftm: 5, fta: 7, composite: 3.77, zScores: { pts: 2.16, reb: 0.663, ast: 0.275, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 1.973, ftImpact: -0.094, to: -0.773 } },
          { name: "Grant Best", min: 29, pts: 2, reb: 5, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 2, composite: 0.78, zScores: { pts: -0.839, reb: 0.663, ast: 1.885, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: -2.967, ftImpact: 0.81, to: 0.051 } },
          { name: "Justin Hinds", min: 11, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.29, zScores: { pts: -0.996, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: -0.654, to: 0.875 } },
          { name: "Kam Sanders", min: 29, pts: 21, reb: 0, ast: 2, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 3.41, zScores: { pts: 2.16, reb: -1.093, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.943, fgImpact: -0.746, ftImpact: 2.43, to: -2.421 } },
          { name: "Mayson Thomas", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Brendan Martin", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Keaton Frisch", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } },
          { name: "Eli Robinson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } },
          { name: "Josh Gatete", min: 24, pts: 5, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: -0.365, reb: -0.039, ast: -0.262, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: 0.051 } },
          { name: "Wesley Celichowski", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.154, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Diggy Griffin", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Ethan Greenberg", min: 13, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.95, zScores: { pts: -0.523, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.31, ftImpact: -0.654, to: 0.875 } },
          { name: "Elliott Taite", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "A.J. Patterson", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401909764",
      line: "UTEP Miners 56 @ Colorado Buffaloes 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTEP", name: "UTEP Miners", score: 56,
        players: [
          { name: "Reid Cason", min: 16, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.996, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: -0.654, to: 0.875 } },
          { name: "Augusto Cassia", min: 21, pts: 6, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.32, zScores: { pts: -0.207, reb: 1.366, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 1.62, to: -0.773 } },
          { name: "Leif Moeller", min: 31, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 1, composite: -2.75, zScores: { pts: 0.108, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.929, ftImpact: -1.059, to: -0.773 } },
          { name: "Reese Miller", min: 20, pts: 1, reb: 0, ast: 3, stl: 0, blk: 0, to: 8, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -11.74, zScores: { pts: -0.996, reb: -1.093, ast: 0.812, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -2.226, ftImpact: -0.654, to: -5.718 } },
          { name: "Jace Whiting", min: 29, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: 0.108, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.987, ftImpact: 0, to: -0.773 } },
          { name: "Youssouf Traore", min: 18, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -1.38, zScores: { pts: -0.05, reb: 1.014, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.925, ftImpact: -0.654, to: 0.051 } },
          { name: "Ivan Perasovic", min: 10, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: -0.839, reb: -0.741, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Janusz Ratowski", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Delano Tarpley", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.839, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Kaleb Jackson", min: 12, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.365, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0, to: 0.875 } },
          { name: "Cam McDaniels", min: 19, pts: 14, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: 1.055, reb: -0.741, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 2.823, fgImpact: 0.677, ftImpact: 0, to: 0.051 } },
          { name: "Ryan Jackson Jr.", min: 13, pts: 2, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.31, zScores: { pts: -0.839, reb: 0.312, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0, to: 0.875 } }
        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 88,
        players: [
          { name: "Noah Feddersen", min: 19, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.81, zScores: { pts: -0.365, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0.122, ftImpact: -0.654, to: 0.051 } },
          { name: "Alex Dickeson", min: 28, pts: 13, reb: 3, ast: 1, stl: 4, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 6.91, zScores: { pts: 0.897, reb: -0.039, ast: -0.262, stl: 3.35, blk: -0.459, tpm: 1.943, fgImpact: 0.616, ftImpact: 0.81, to: 0.051 } },
          { name: "Josiah Sanders", min: 27, pts: 17, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 6, fta: 6, composite: 4.24, zScores: { pts: 1.528, reb: -1.093, ast: 0.812, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.677, ftImpact: 2.43, to: 0.875 } },
          { name: "Jalin Holland", min: 26, pts: 11, reb: 3, ast: 4, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 8.38, zScores: { pts: 0.582, reb: -0.039, ast: 1.348, stl: 3.35, blk: -0.459, tpm: 0.183, fgImpact: 1.729, ftImpact: 0.81, to: 0.875 } },
          { name: "Barrington Hargress", min: 27, pts: 7, reb: 1, ast: 8, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 6.12, zScores: { pts: -0.05, reb: -0.741, ast: 3.495, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: 0.493, ftImpact: 0.81, to: 0.051 } },
          { name: "Goc Malual", min: 10, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -0.72, zScores: { pts: -0.05, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.925, ftImpact: -1.059, to: 0.051 } },
          { name: "David Gomez", min: 13, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -2.07, zScores: { pts: -0.207, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: 0.81, to: 0.051 } },
          { name: "Nick Randall", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Justin Neely", min: 15, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -0.74, zScores: { pts: -0.365, reb: 0.663, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.156, to: 0.875 } },
          { name: "Eric Jacobsen", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -5.19, zScores: { pts: -0.839, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: -1.059, to: 0.051 } },
          { name: "Rider Portela", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Amir Jones", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.051 } },
          { name: "Ian Inman", min: 22, pts: 15, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.12, zScores: { pts: 1.213, reb: -1.093, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 3.703, fgImpact: 0.677, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401906808",
      line: "Syracuse Orange 66 @ Oklahoma Sooners 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Syr", name: "Syracuse Orange", score: 66,
        players: [
          { name: "Mark Morano", min: 26, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 0.46, zScores: { pts: 0.582, reb: -0.039, ast: -0.262, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.126, ftImpact: -0.654, to: 0.051 } },
          { name: "Amarri Monroe", min: 32, pts: 19, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 12, ftm: 0, fta: 1, composite: 6.71, zScores: { pts: 1.844, reb: 1.014, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 1.973, ftImpact: -1.059, to: 0.875 } },
          { name: "Sadiq White Jr.", min: 24, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -0.207, reb: -0.039, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.929, ftImpact: 0, to: 0.051 } },
          { name: "Luke Wilson", min: 16, pts: 4, reb: 0, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.523, reb: -1.093, ast: -0.798, stl: 0.305, blk: 2.412, tpm: -0.696, fgImpact: 0.864, ftImpact: 0, to: -0.773 } },
          { name: "Garwey Dual", min: 19, pts: 7, reb: 3, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 1.35, zScores: { pts: -0.05, reb: -0.039, ast: 1.348, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.122, ftImpact: 0.156, to: -0.773 } },
          { name: "Francis Folefac", min: 20, pts: 11, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 9, fta: 10, composite: 3.15, zScores: { pts: 0.582, reb: 1.014, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.681, ftImpact: 2.586, to: 0.875 } },
          { name: "Abdramane Siby", min: 24, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -3.65, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: 0, ftImpact: -1.309, to: -0.773 } },
          { name: "Ryan Moesch", min: 21, pts: 4, reb: 2, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -0.79, zScores: { pts: -0.523, reb: -0.39, ast: 1.348, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -1.422, ftImpact: 0.81, to: -0.773 } },
          { name: "Kiyan Anthony", min: 18, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.839, reb: -0.39, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -1.052, ftImpact: 0, to: -0.773 } }
        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 62,
        players: [
          { name: "Kai Rogers", min: 25, pts: 2, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -3.43, zScores: { pts: -0.839, reb: 1.014, ast: -0.798, stl: -0.711, blk: 0.977, tpm: -0.696, fgImpact: -0.31, ftImpact: -2.118, to: 0.051 } },
          { name: "Derrion Reid", min: 36, pts: 21, reb: 9, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 8, fta: 10, composite: 8.36, zScores: { pts: 2.16, reb: 2.068, ast: -0.262, stl: 1.32, blk: 0.977, tpm: 0.183, fgImpact: 0.738, ftImpact: 1.121, to: 0.051 } },
          { name: "Xzayvier Brown", min: 36, pts: 15, reb: 3, ast: 2, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 2.47, zScores: { pts: 1.213, reb: -0.039, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.063, fgImpact: 0.306, ftImpact: 1.215, to: -2.421 } },
          { name: "Pop Isaacs", min: 33, pts: 5, reb: 3, ast: 6, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 9, ftm: 2, fta: 2, composite: 0.18, zScores: { pts: -0.365, reb: -0.039, ast: 2.422, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -2.535, ftImpact: 0.81, to: 0.875 } },
          { name: "B.J. Edwards", min: 29, pts: 11, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 2, fta: 3, composite: -2.37, zScores: { pts: 0.582, reb: 1.014, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.868, ftImpact: -0.249, to: -1.597 } },
          { name: "Gage Mayfield", min: 9, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -1.154, reb: -0.741, ast: -0.798, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0, to: 0.875 } },
          { name: "Khani Rooths", min: 17, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -4.32, zScores: { pts: -0.207, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: -0.681, ftImpact: 0.156, to: -1.597 } },
          { name: "Dayton Forsythe", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Quincy Wadley", min: 13, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: 1.32, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: 0, to: 0.875 } }
        ]
      }
    },
      {
      id: "401917555",
      line: "Hawai'i Rainbow Warriors 68 @ San Diego Toreros 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 68,
        players: [
          { name: "Manie Joses", min: 35, pts: 15, reb: 8, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: 4.23, zScores: { pts: 1.213, reb: 1.717, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 1.943, fgImpact: 0.306, ftImpact: -1.309, to: -0.773 } },
          { name: "Zack Davidson", min: 18, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.3, zScores: { pts: -0.523, reb: -0.039, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.81, to: 0.051 } },
          { name: "Bol Dengdit", min: 28, pts: 5, reb: 4, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.06, zScores: { pts: -0.365, reb: 0.312, ast: -0.262, stl: -0.711, blk: 2.412, tpm: -0.696, fgImpact: -0.31, ftImpact: 0.156, to: -1.597 } },
          { name: "Jaden Matingou", min: 19, pts: 11, reb: 0, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.68, zScores: { pts: 0.582, reb: -1.093, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 0.555, ftImpact: 0.81, to: -0.773 } },
          { name: "Chance Trujillo", min: 36, pts: 9, reb: 1, ast: 5, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 2, fga: 11, ftm: 3, fta: 4, composite: 1.27, zScores: { pts: 0.266, reb: -0.741, ast: 1.885, stl: 0.305, blk: 2.412, tpm: 1.063, fgImpact: -2.474, ftImpact: 0.156, to: -1.597 } },
          { name: "Marcus Adams Jr.", min: 29, pts: 19, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 8.24, zScores: { pts: 1.844, reb: 1.014, ast: -0.798, stl: -0.711, blk: 2.412, tpm: 1.943, fgImpact: 1.912, ftImpact: -0.249, to: 0.875 } },
          { name: "Tanner Cuff", min: 13, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.66, zScores: { pts: -0.996, reb: -0.39, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.875 } },
          { name: "Isaiah Kerr", min: 22, pts: 4, reb: 1, ast: 6, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: 0.11, zScores: { pts: -0.523, reb: -0.741, ast: 2.422, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: -0.619, ftImpact: -1.059, to: 0.051 } }
        ]
      },
      home: {
        abbr: "USD", name: "San Diego Toreros", score: 69,
        players: [
          { name: "Sekou Konneh", min: 18, pts: 12, reb: 9, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 3, zScores: { pts: 0.739, reb: 2.068, ast: 0.275, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 1.79, ftImpact: -0.249, to: -0.773 } },
          { name: "Jevon Hill", min: 18, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -0.839, reb: -0.039, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.793, ftImpact: 0, to: 0.875 } },
          { name: "Davion Hill", min: 21, pts: 8, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 2.09, zScores: { pts: 0.108, reb: -0.39, ast: 1.348, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.619, ftImpact: 1.62, to: 0.875 } },
          { name: "Marqui Worthy Jr.", min: 27, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 7, fta: 8, composite: -0.01, zScores: { pts: 1.213, reb: 0.312, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.239, ftImpact: 1.776, to: 0.051 } },
          { name: "Dusty Stromer", min: 34, pts: 9, reb: 4, ast: 1, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 6, fta: 6, composite: 2.24, zScores: { pts: 0.266, reb: 0.312, ast: -0.262, stl: 2.335, blk: -0.459, tpm: 0.183, fgImpact: -1.793, ftImpact: 2.43, to: -0.773 } },
          { name: "Brannon Martinsen", min: 9, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -3.24, zScores: { pts: -0.523, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: -0.249, to: 0.875 } },
          { name: "Antonio Munoz", min: 6, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 4, composite: -8.22, zScores: { pts: -0.996, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: -2.773, to: 0.051 } },
          { name: "Terry McMorris", min: 26, pts: 12, reb: 5, ast: 1, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 6.9, zScores: { pts: 0.739, reb: 0.663, ast: -0.262, stl: 1.32, blk: 2.412, tpm: -0.696, fgImpact: 1.851, ftImpact: 0, to: 0.875 } },
          { name: "Jose Roberto Tanchyn", min: 18, pts: 0, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -1.154, reb: 0.663, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.742, ftImpact: 0, to: 0.051 } },
          { name: "Braylon Roman", min: 7, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.73, zScores: { pts: -0.839, reb: -1.093, ast: -0.262, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: 0.81, to: 0.875 } },
          { name: "Chace Holley", min: 16, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.523, reb: -0.39, ast: -0.262, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.493, ftImpact: 0, to: -1.597 } }
        ]
      }
    },
      {
      id: "401917554",
      line: "Hofstra Pride 71 @ Saint Mary's Gaels 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOF", name: "Hofstra Pride", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 81,
        players: [
          { name: "Vangelis Zougris", min: 33, pts: 12, reb: 5, ast: 6, stl: 3, blk: 1, to: 5, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 7, composite: 2.25, zScores: { pts: 0.739, reb: 0.663, ast: 2.422, stl: 2.335, blk: 0.977, tpm: -0.696, fgImpact: 0.616, ftImpact: -1.558, to: -3.246 } },
          { name: "Jazz Gardner", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.38, zScores: { pts: -0.996, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -0.371, ftImpact: -0.654, to: 0.051 } },
          { name: "Mantas Juzenas", min: 38, pts: 26, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 12, ftm: 9, fta: 9, composite: 9.49, zScores: { pts: 2.949, reb: -0.39, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.943, fgImpact: 1.17, ftImpact: 3.645, to: 0.051 } },
          { name: "Jeremy Dent-Smith", min: 33, pts: 14, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.81, zScores: { pts: 1.055, reb: -0.039, ast: -0.798, stl: 0.305, blk: -0.459, tpm: 2.823, fgImpact: 1.048, ftImpact: 0, to: 0.875 } },
          { name: "Joshua Dent", min: 35, pts: 12, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 4.85, zScores: { pts: 0.739, reb: 0.663, ast: 1.348, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -0.497, ftImpact: 0.81, to: 0.875 } },
          { name: "Thomas Ndong", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Kevin Gad", min: 8, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -3.03, zScores: { pts: -0.365, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.864, ftImpact: -1.059, to: 0.051 } },
          { name: "Salih Altuntas", min: 11, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.53, zScores: { pts: -0.365, reb: -0.39, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.493, ftImpact: -0.654, to: 0.051 } },
          { name: "Luke Fennell", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.154, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: 0.875 } },
          { name: "Darius Bivins", min: 28, pts: 6, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: 2.64, zScores: { pts: -0.207, reb: -0.39, ast: 2.958, stl: 2.335, blk: -0.459, tpm: -0.696, fgImpact: 0.122, ftImpact: -0.249, to: -0.773 } }
        ]
      }
    },
      {
      id: "401917553",
      line: "Norfolk State Spartans 38 @ Seattle U Redhawks 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NORF", name: "Norfolk State Spartans", score: 38,
        players: [

        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 89,
        players: [
          { name: "Will Heimbrodt", min: 20, pts: 10, reb: 8, ast: 2, stl: 1, blk: 3, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 7, composite: 5.16, zScores: { pts: 0.424, reb: 1.717, ast: 0.275, stl: 0.305, blk: 3.848, tpm: 0.183, fgImpact: 0.555, ftImpact: -3.022, to: 0.875 } },
          { name: "Junseok Yeo", min: 10, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.681, reb: -0.39, ast: 0.275, stl: -0.711, blk: -0.459, tpm: 0.183, fgImpact: 0.061, ftImpact: 0, to: -0.773 } },
          { name: "Halvine Dzellat", min: 17, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.22, zScores: { pts: -0.207, reb: 1.366, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.864, ftImpact: 0.81, to: 0.051 } },
          { name: "Tyler Boston", min: 22, pts: 13, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 4.6, zScores: { pts: 0.897, reb: -1.093, ast: 0.812, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: 0.987, ftImpact: 1.215, to: 0.875 } },
          { name: "Mason Williams", min: 19, pts: 13, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 3.26, zScores: { pts: 0.897, reb: -0.039, ast: 0.275, stl: 1.32, blk: -0.459, tpm: 0.183, fgImpact: 1.048, ftImpact: 0.81, to: -0.773 } },
          { name: "Yuto Kawashima", min: 11, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 3, composite: -1.91, zScores: { pts: -0.523, reb: 0.312, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: -0.681, ftImpact: -0.249, to: 0.875 } },
          { name: "Ray Adams", min: 16, pts: 0, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -1.154, reb: 0.663, ast: -0.798, stl: 0.305, blk: -0.459, tpm: -0.696, fgImpact: 0, ftImpact: 0, to: -0.773 } },
          { name: "Ladji Coulibaly", min: 16, pts: 7, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 1.03, zScores: { pts: -0.05, reb: 1.717, ast: -0.798, stl: 0.305, blk: 0.977, tpm: -0.696, fgImpact: 0.184, ftImpact: -0.654, to: 0.051 } },
          { name: "Amare Larane", min: 18, pts: 13, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 4.16, zScores: { pts: 0.897, reb: 0.312, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 0.183, fgImpact: 1.79, ftImpact: 0.81, to: 0.051 } },
          { name: "Shaun Stinson", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.839, reb: -1.093, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.432, ftImpact: 0, to: 0.875 } },
          { name: "Jaden Bailes", min: 18, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -4.35, zScores: { pts: -0.207, reb: -0.741, ast: -0.798, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: -1.361, ftImpact: -0.249, to: 0.875 } },
          { name: "Jeremiah Harshman", min: 12, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.47, zScores: { pts: -0.523, reb: -0.741, ast: -0.262, stl: -0.711, blk: -0.459, tpm: -0.696, fgImpact: 0.061, ftImpact: 0.81, to: 0.051 } },
          { name: "Kaden Hansen", min: 18, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.77, zScores: { pts: 0.108, reb: -0.741, ast: 0.275, stl: 0.305, blk: -0.459, tpm: 1.063, fgImpact: -1.361, ftImpact: 0.81, to: -0.773 } }
        ]
      }
    },
      {
      id: "401909496",
      line: "Oral Roberts Golden Eagles @ Creighton Bluejays (Canceled)",
      completed: false,
      statusText: "Canceled",
      away: {
        abbr: "ORU", name: "Oral Roberts Golden Eagles", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: null,
        players: [

        ]
      }
    }
    ]
  },
    "2026-12-02": {
    games: [
      {
      id: "401917921",
      line: "Central Arkansas Bears 38 @ Houston Cougars 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CARK", name: "Central Arkansas Bears", score: 38,
        players: [

        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 77,
        players: [
          { name: "Delrecco Gillespie", min: 19, pts: 7, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 6, composite: -2.2, zScores: { pts: -0.05, reb: 1.47, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: -1.792, to: -0.762 } },
          { name: "Joseph Tugler", min: 32, pts: 6, reb: 4, ast: 0, stl: 0, blk: 3, to: 4, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.29, zScores: { pts: -0.199, reb: 0.339, ast: -0.763, stl: -0.744, blk: 3.452, tpm: -0.592, fgImpact: 1.188, ftImpact: 0, to: -2.393 } },
          { name: "Corey Hadnot II", min: 22, pts: 16, reb: 6, ast: 3, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 7.55, zScores: { pts: 1.296, reb: 1.093, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 2.626, fgImpact: 0.924, ftImpact: 0, to: 0.054 } },
          { name: "Dedan Thomas Jr.", min: 32, pts: 5, reb: 4, ast: 7, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 1, fta: 2, composite: 1.37, zScores: { pts: -0.349, reb: 0.339, ast: 2.912, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -2.112, ftImpact: -0.597, to: 0.054 } },
          { name: "Mercy Miller", min: 31, pts: 22, reb: 2, ast: 2, stl: 4, blk: 2, to: 3, tpm: 6, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 11.36, zScores: { pts: 2.193, reb: -0.415, ast: 0.287, stl: 3.137, blk: 2.152, tpm: 4.236, fgImpact: 1.353, ftImpact: 0, to: -1.577 } },
          { name: "Braden East", min: 16, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.498, reb: -0.415, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.792, ftImpact: 0, to: 0.054 } },
          { name: "Djafar Silimana", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Arafan Diane", min: 12, pts: 7, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.42, zScores: { pts: -0.05, reb: 0.716, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.188, ftImpact: -0.597, to: 0.869 } },
          { name: "Ikenna Alozie", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Bryce Jackson", min: 5, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Chendall Weaver", min: 21, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.66, zScores: { pts: 0.1, reb: -0.038, ast: 0.287, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.462, ftImpact: 0, to: 0.054 } },
          { name: "Kordel Jefferson", min: 5, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.797, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401920430",
      line: "Kentucky Wildcats 76 @ Virginia Cavaliers 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KY", name: "Kentucky Wildcats", score: 76,
        players: [
          { name: "Ousmane N'Diaye", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.03, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0, to: 0.869 } },
          { name: "Milan Momcilovic", min: 38, pts: 26, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 7, fgm: 9, fga: 13, ftm: 1, fta: 2, composite: 11.19, zScores: { pts: 2.791, reb: 0.716, ast: 0.812, stl: 0.227, blk: 0.851, tpm: 5.04, fgImpact: 2.112, ftImpact: -0.597, to: -0.762 } },
          { name: "Malachi Moreno", min: 34, pts: 10, reb: 9, ast: 6, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.67, zScores: { pts: 0.399, reb: 2.225, ast: 2.387, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 0.858, ftImpact: 0.892, to: -1.577 } },
          { name: "Alex Wilkins", min: 24, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.498, reb: -0.415, ast: 0.812, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.023, ftImpact: 0, to: -0.762 } },
          { name: "Zoom Diallo", min: 16, pts: 7, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -1.31, zScores: { pts: -0.05, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.462, ftImpact: 0.446, to: 0.054 } },
          { name: "Braydon Hawthorne", min: 16, pts: 5, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.349, reb: 0.339, ast: -0.763, stl: 0.227, blk: 2.152, tpm: 0.212, fgImpact: -0.66, ftImpact: 0, to: 0.054 } },
          { name: "Justin McBride", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.648, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Franck Kepnang", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.96, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Mason Williams", min: 20, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 8, fta: 10, composite: 0.67, zScores: { pts: 0.1, reb: -0.038, ast: 0.287, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.726, ftImpact: 1.48, to: 0.054 } },
          { name: "Kam Williams", min: 29, pts: 13, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 2.25, zScores: { pts: 0.847, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 0.165, ftImpact: 0.446, to: 0.869 } }
        ]
      },
      home: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 73,
        players: [
          { name: "Nolan Adekunle", min: 30, pts: 9, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 2.57, zScores: { pts: 0.249, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.264, ftImpact: 0.446, to: 0.869 } },
          { name: "Thijs De Ridder", min: 37, pts: 7, reb: 8, ast: 4, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: 4.52, zScores: { pts: -0.05, reb: 1.848, ast: 1.337, stl: 0.227, blk: 2.152, tpm: 0.212, fgImpact: -2.079, ftImpact: 0, to: 0.869 } },
          { name: "Johann Grunloh", min: 39, pts: 12, reb: 5, ast: 4, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 4.96, zScores: { pts: 0.698, reb: 0.716, ast: 1.337, stl: 0.227, blk: 2.152, tpm: 0.212, fgImpact: 0.165, ftImpact: -0.597, to: 0.054 } },
          { name: "Sam Lewis", min: 26, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: 0.1, reb: -0.038, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 1.017, fgImpact: -1.353, ftImpact: 0, to: -0.762 } },
          { name: "Chance Mallory", min: 33, pts: 28, reb: 8, ast: 2, stl: 2, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 19, ftm: 8, fta: 8, composite: 9.76, zScores: { pts: 3.09, reb: 1.848, ast: 0.287, stl: 1.197, blk: -0.449, tpm: 2.626, fgImpact: -0.825, ftImpact: 3.566, to: -1.577 } },
          { name: "Kalu Anya", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Favour Ibe", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Martin Carrere", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Jan Vide", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Elijah Gertrude", min: 23, pts: 7, reb: 2, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.05, reb: -0.415, ast: 0.287, stl: 1.197, blk: 0.851, tpm: 0.212, fgImpact: -0.264, ftImpact: 0, to: -0.762 } }
        ]
      }
    },
      {
      id: "401921877",
      line: "Minnesota Golden Gophers 67 @ Michigan State Spartans 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 67,
        players: [
          { name: "Grayson Grove", min: 16, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -6.87, zScores: { pts: -0.498, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: -1.195, to: -0.762 } },
          { name: "Jaylen Crocker-Johnson", min: 35, pts: 27, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 9, fga: 15, ftm: 4, fta: 6, composite: 8.37, zScores: { pts: 2.94, reb: 1.848, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 3.431, fgImpact: 1.386, ftImpact: -0.303, to: 0.054 } },
          { name: "Kai Shinholster", min: 15, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -1.66, zScores: { pts: -0.797, reb: -0.038, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0.892, to: 0.869 } },
          { name: "Isaac Asuma", min: 34, pts: 16, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 3.01, zScores: { pts: 1.296, reb: 0.716, ast: 0.287, stl: 0.227, blk: -0.449, tpm: 2.626, fgImpact: 0.924, ftImpact: -1.043, to: -1.577 } },
          { name: "Kyan Evans", min: 39, pts: 10, reb: 2, ast: 8, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 0.34, zScores: { pts: 0.399, reb: -0.415, ast: 3.437, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: -1.716, ftImpact: 0.892, to: -4.024 } },
          { name: "Bobby Durkin", min: 23, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.096, reb: -0.793, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Malick Kordel", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Cade Tyson", min: 23, pts: 6, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.05, zScores: { pts: -0.199, reb: -0.038, ast: -0.238, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 0.066, ftImpact: 0.446, to: 0.054 } },
          { name: "Nolan Groves", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } }
        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 81,
        players: [
          { name: "Jordan Scott", min: 30, pts: 8, reb: 5, ast: 3, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 3.12, zScores: { pts: 0.1, reb: 0.716, ast: 0.812, stl: 1.197, blk: 0.851, tpm: 0.212, fgImpact: -0.297, ftImpact: 0.294, to: -0.762 } },
          { name: "Coen Carr", min: 31, pts: 10, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.39, zScores: { pts: 0.399, reb: 1.093, ast: -0.238, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.495, ftImpact: 0.892, to: -0.762 } },
          { name: "Anton Bonke", min: 16, pts: 7, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: -0.05, reb: 1.093, ast: -0.763, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: 0.825, ftImpact: 0, to: 0.054 } },
          { name: "Jasiah Jervis", min: 21, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -1.02, zScores: { pts: 0.249, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.716, ftImpact: 0.892, to: 0.054 } },
          { name: "Jeremy Fears Jr.", min: 27, pts: 13, reb: 2, ast: 8, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 9, fta: 9, composite: 7.12, zScores: { pts: 0.847, reb: -0.415, ast: 3.437, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -2.112, ftImpact: 4.012, to: 0.869 } },
          { name: "Jesse McCulloch", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.096, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Cam Ward", min: 10, pts: 3, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.85, zScores: { pts: -0.648, reb: -0.793, ast: -0.238, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: -0.597, to: 0.869 } },
          { name: "Kaleb Glenn", min: 16, pts: 3, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.648, reb: 0.339, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: -0.33, ftImpact: 0, to: 0.054 } },
          { name: "Ethan Taylor", min: 15, pts: 10, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 4, fta: 5, composite: 3.45, zScores: { pts: 0.399, reb: 0.339, ast: -0.238, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 1.188, ftImpact: 0.74, to: 0.869 } },
          { name: "Carlos Medlock Jr.", min: 13, pts: 11, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: -0.87, zScores: { pts: 0.548, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.528, ftImpact: -0.597, to: 0.869 } },
          { name: "Kur Teng", min: 19, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.03, zScores: { pts: -0.05, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.297, ftImpact: 0.892, to: 0.054 } }
        ]
      }
    },
      {
      id: "401921647",
      line: "Vanderbilt Commodores 82 @ Notre Dame Fighting Irish 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 82,
        players: [
          { name: "Chandler Bing", min: 32, pts: 11, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 0.31, zScores: { pts: 0.548, reb: 0.339, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.594, ftImpact: -0.597, to: 0.054 } },
          { name: "Sebastian Williams-Adams", min: 21, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.498, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: 0, to: 0.869 } },
          { name: "Berke Buyuktuncel", min: 28, pts: 9, reb: 6, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.84, zScores: { pts: 0.249, reb: 1.093, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 0.858, ftImpact: 0, to: 0.869 } },
          { name: "Ace Glass", min: 23, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 12, ftm: 2, fta: 3, composite: -3.18, zScores: { pts: 0.249, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -2.079, ftImpact: -0.152, to: 0.054 } },
          { name: "Tyler Tanner", min: 36, pts: 15, reb: 5, ast: 2, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 4, composite: 4.11, zScores: { pts: 1.146, reb: 0.716, ast: 0.287, stl: 3.137, blk: -0.449, tpm: 0.212, fgImpact: 0.198, ftImpact: -1.195, to: 0.054 } },
          { name: "Jackson Sheffield", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Ethan Mgbako", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Bangot Dak", min: 19, pts: 8, reb: 6, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: 3.26, zScores: { pts: 0.1, reb: 1.093, ast: 1.337, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.825, ftImpact: -0.152, to: 0.869 } },
          { name: "Jayden Leverett", min: 10, pts: 6, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.56, zScores: { pts: -0.199, reb: 0.716, ast: -0.763, stl: -0.744, blk: 3.452, tpm: -0.592, fgImpact: 0.825, ftImpact: 0, to: 0.869 } },
          { name: "Ant Brown Jr.", min: 24, pts: 20, reb: 7, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 16, ftm: 2, fta: 2, composite: 6.22, zScores: { pts: 1.894, reb: 1.47, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 2.626, fgImpact: -0.495, ftImpact: 0.892, to: -0.762 } }
        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 67,
        players: [
          { name: "Brady Koehler", min: 34, pts: 14, reb: 8, ast: 3, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.59, zScores: { pts: 0.997, reb: 1.848, ast: 0.812, stl: -0.744, blk: 0.851, tpm: 1.017, fgImpact: 0.198, ftImpact: 0, to: -2.393 } },
          { name: "Logan Duncomb", min: 23, pts: 8, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.27, zScores: { pts: 0.1, reb: -0.038, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.858, ftImpact: 0, to: 0.054 } },
          { name: "Ethan Roberts", min: 24, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: -0.86, zScores: { pts: -0.05, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.023, ftImpact: -0.152, to: 0.869 } },
          { name: "Braeden Smith", min: 36, pts: 20, reb: 1, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 8, fta: 9, composite: 5.68, zScores: { pts: 1.894, reb: -0.793, ast: 1.337, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: 0.528, ftImpact: 2.523, to: -1.577 } },
          { name: "Braeden Shrewsberry", min: 31, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3, zScores: { pts: 0.249, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: -0.627, ftImpact: -0.597, to: -1.577 } },
          { name: "Bryce Ruglass Dortch", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Yoro Diallo", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Jonathan Sanderson", min: 14, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.096, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.815, ftImpact: 0, to: 0.869 } },
          { name: "Logan Imes", min: 22, pts: 9, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.249, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 0.825, ftImpact: 0, to: 0.054 } }
        ]
      }
    },
      {
      id: "401921878",
      line: "Ohio State Buckeyes 85 @ Nebraska Cornhuskers 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 85,
        players: [
          { name: "Andrija Jelavic", min: 26, pts: 5, reb: 9, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: 2.61, zScores: { pts: -0.349, reb: 2.225, ast: 0.287, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -1.023, ftImpact: 0.446, to: 0.869 } },
          { name: "Anthony Thompson", min: 11, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.648, reb: 0.339, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Amare Bynum", min: 33, pts: 21, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 12, ftm: 4, fta: 6, composite: 3.3, zScores: { pts: 2.043, reb: 0.716, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 1.716, ftImpact: -0.303, to: 0.869 } },
          { name: "Justin Pippen", min: 34, pts: 9, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.76, zScores: { pts: 0.249, reb: 0.716, ast: 1.862, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 0.099, ftImpact: 0, to: -0.762 } },
          { name: "John Mobley Jr.", min: 38, pts: 35, reb: 4, ast: 7, stl: 0, blk: 0, to: 3, tpm: 9, fgm: 13, fga: 21, ftm: 0, fta: 0, composite: 13.51, zScores: { pts: 4.136, reb: 0.339, ast: 2.912, stl: -0.744, blk: -0.449, tpm: 6.649, fgImpact: 2.244, ftImpact: 0, to: -1.577 } },
          { name: "Josh Ojianwuna", min: 8, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -1.096, reb: 0.339, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Ivan Njegovan", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Jimmie Williams", min: 28, pts: 10, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: 0.399, reb: -0.038, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.957, ftImpact: 0, to: 0.869 } },
          { name: "LJ Smith", min: 11, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Curtis Givens III", min: 5, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -0.797, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } }
        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 75,
        players: [
          { name: "Braden Frager", min: 35, pts: 16, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 5, fta: 5, composite: 5.11, zScores: { pts: 1.296, reb: -0.415, ast: -0.238, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: -0.561, ftImpact: 2.229, to: 0.869 } },
          { name: "Boden Kapke", min: 26, pts: 13, reb: 8, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 4.88, zScores: { pts: 0.847, reb: 1.848, ast: -0.238, stl: 1.197, blk: 0.851, tpm: 0.212, fgImpact: 0.924, ftImpact: 0, to: -0.762 } },
          { name: "Pryce Sandfort", min: 36, pts: 19, reb: 5, ast: 4, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 7, fta: 7, composite: 7.54, zScores: { pts: 1.744, reb: 0.716, ast: 1.337, stl: -0.744, blk: 0.851, tpm: 1.017, fgImpact: -0.561, ftImpact: 3.121, to: 0.054 } },
          { name: "Cale Jacobsen", min: 26, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.58, zScores: { pts: -0.349, reb: -0.415, ast: 0.812, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: -0.597, to: 0.054 } },
          { name: "Trevan Leonhardt", min: 20, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1, zScores: { pts: -0.648, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Damon Wilkinson", min: 14, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 4, composite: -3.2, zScores: { pts: 0.249, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.99, ftImpact: -1.195, to: -0.762 } },
          { name: "Sam Orme", min: 27, pts: 8, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.98, zScores: { pts: 0.1, reb: 1.848, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 0.099, ftImpact: 0, to: 0.869 } },
          { name: "Connor Essegian", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Taj DeGourville", min: 14, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.096, reb: -0.793, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.452, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401906763",
      line: "Alabama Crimson Tide 68 @ Miami Hurricanes 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 68,
        players: [
          { name: "Drew Fielder", min: 23, pts: 7, reb: 0, ast: 1, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.05, reb: -1.17, ast: -0.238, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: -1.353, ftImpact: 0, to: -0.762 } },
          { name: "Brandon Garrison", min: 12, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -0.349, reb: -0.415, ast: -0.763, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: -1.023, ftImpact: 0, to: 0.869 } },
          { name: "Cole Cloer", min: 28, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.199, reb: -0.038, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -1.386, ftImpact: 0, to: 0.054 } },
          { name: "Amari Allen", min: 27, pts: 10, reb: 8, ast: 4, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: 0.53, zScores: { pts: 0.399, reb: 1.848, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -1.023, ftImpact: 1.186, to: -3.209 } },
          { name: "Aden Holloway", min: 31, pts: 3, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.648, reb: -0.038, ast: 1.337, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.782, ftImpact: 0, to: -1.577 } },
          { name: "Tarris Bouie", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.67, zScores: { pts: -0.648, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: -0.597, to: 0.869 } },
          { name: "Jamarion Davis-Fleming", min: 6, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Jaxon Richardson", min: 11, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -2.99, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.396, ftImpact: -1.043, to: 0.869 } },
          { name: "Collins Onyejiaka", min: 9, pts: 8, reb: 5, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 1, composite: 2.28, zScores: { pts: 0.1, reb: 0.716, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.584, ftImpact: -1.043, to: 0.869 } },
          { name: "Anderson Diaz", min: 18, pts: 7, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.62, zScores: { pts: -0.05, reb: -0.415, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.264, ftImpact: -0.597, to: -0.762 } },
          { name: "Qayden Samuels", min: 22, pts: 17, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 3, fta: 6, composite: 1.09, zScores: { pts: 1.445, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.924, ftImpact: -1.792, to: -0.762 } }
        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 101,
        players: [
          { name: "Malik Reneau", min: 18, pts: 13, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: -0.02, zScores: { pts: 0.847, reb: -0.038, ast: -0.763, stl: -0.744, blk: 0.851, tpm: 1.017, fgImpact: 0.165, ftImpact: -0.597, to: -0.762 } },
          { name: "Shelton Henderson", min: 28, pts: 13, reb: 8, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 4.53, zScores: { pts: 0.847, reb: 1.848, ast: 2.387, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -0.165, ftImpact: -0.597, to: 0.054 } },
          { name: "Somto Cyril", min: 17, pts: 12, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 2, composite: 5.88, zScores: { pts: 0.698, reb: 0.339, ast: 0.287, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.98, ftImpact: 0.892, to: 0.869 } },
          { name: "Acaden Lewis", min: 30, pts: 8, reb: 7, ast: 9, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 1, composite: 4.41, zScores: { pts: 0.1, reb: 1.47, ast: 3.962, stl: 3.137, blk: -0.449, tpm: -0.592, fgImpact: -0.594, ftImpact: -1.043, to: -1.577 } },
          { name: "Dante Allen", min: 29, pts: 24, reb: 7, ast: 6, stl: 1, blk: 2, to: 3, tpm: 5, fgm: 8, fga: 15, ftm: 3, fta: 3, composite: 12.55, zScores: { pts: 2.492, reb: 1.47, ast: 2.387, stl: 0.227, blk: 2.152, tpm: 3.431, fgImpact: 0.627, ftImpact: 1.337, to: -1.577 } },
          { name: "DeSean Goode", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Caleb Gaskins", min: 23, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.15, zScores: { pts: 0.1, reb: -0.038, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.627, ftImpact: 0.892, to: 0.054 } },
          { name: "Robert Miller III", min: 20, pts: 5, reb: 7, ast: 0, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 2.88, zScores: { pts: -0.349, reb: 1.47, ast: -0.763, stl: 0.227, blk: 3.452, tpm: -0.592, fgImpact: 0.792, ftImpact: -0.597, to: -0.762 } },
          { name: "Egor Ryzhov", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Nick Dorn", min: 17, pts: 11, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 4.41, zScores: { pts: 0.548, reb: -0.415, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 1.822, fgImpact: 0.825, ftImpact: 0.892, to: 0.869 } },
          { name: "Brent Bland", min: 14, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: -0.349, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: 0.892, to: 0.869 } }
        ]
      }
    },
      {
      id: "401921879",
      line: "Washington Huskies 72 @ USC Trojans 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wash", name: "Washington Huskies", score: 72,
        players: [
          { name: "Nikola Dzepina", min: 37, pts: 4, reb: 4, ast: 5, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 12, ftm: 0, fta: 1, composite: -2.12, zScores: { pts: -0.498, reb: 0.339, ast: 1.862, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: -2.838, ftImpact: -1.043, to: -0.762 } },
          { name: "Lathan Sommerville", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.76, zScores: { pts: -0.648, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: -0.597, to: 0.054 } },
          { name: "Ryan Beasley", min: 35, pts: 12, reb: 4, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 6, fta: 6, composite: 6.65, zScores: { pts: 0.698, reb: 0.339, ast: 0.812, stl: 2.167, blk: -0.449, tpm: 1.017, fgImpact: -0.66, ftImpact: 2.675, to: 0.054 } },
          { name: "LeJuan Watts", min: 31, pts: 32, reb: 7, ast: 1, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 9, fga: 13, ftm: 10, fta: 11, composite: 12.42, zScores: { pts: 3.688, reb: 1.47, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 2.626, fgImpact: 2.112, ftImpact: 3.415, to: -0.762 } },
          { name: "Tayshawn Comer", min: 34, pts: 8, reb: 1, ast: 5, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: 1.38, zScores: { pts: 0.1, reb: -0.793, ast: 1.862, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -1.353, ftImpact: -0.597, to: 0.869 } },
          { name: "Wini Braga", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -3.6, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.033, ftImpact: -2.087, to: -0.762 } },
          { name: "Jasir Rencher", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Parker Friedrichsen", min: 14, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.29, zScores: { pts: -0.349, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.429, ftImpact: 0, to: 0.869 } },
          { name: "Steele Venters", min: 20, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.44, zScores: { pts: -0.498, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: -0.597, to: -0.762 } }
        ]
      },
      home: {
        abbr: "USC", name: "USC Trojans", score: 77,
        players: [
          { name: "Adonis Ratliff", min: 8, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -0.797, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.054 } },
          { name: "Jacob Cofie", min: 13, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.94, zScores: { pts: -0.199, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: -1.195, to: 0.054 } },
          { name: "Darius Ratliff", min: 15, pts: 5, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.46, zScores: { pts: -0.349, reb: -0.038, ast: -0.238, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 0.066, ftImpact: 0, to: 0.054 } },
          { name: "Alijah Arenas", min: 34, pts: 16, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 12, ftm: 7, fta: 14, composite: -2.41, zScores: { pts: 1.296, reb: 1.093, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.32, ftImpact: -4.182, to: 0.869 } },
          { name: "Rodney Rice", min: 33, pts: 11, reb: 1, ast: 4, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 13, ftm: 3, fta: 5, composite: -2.43, zScores: { pts: 0.548, reb: -0.793, ast: 1.337, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -1.683, ftImpact: -0.749, to: -1.577 } },
          { name: "Christian Collins", min: 31, pts: 16, reb: 10, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 5, fta: 7, composite: 3.8, zScores: { pts: 1.296, reb: 2.602, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 1.822, fgImpact: 0.132, ftImpact: 0.143, to: -0.762 } },
          { name: "Jalen Cox", min: 14, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.498, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: 0, to: 0.869 } },
          { name: "KJ Lewis", min: 33, pts: 12, reb: 9, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: 3.34, zScores: { pts: 0.698, reb: 2.225, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -0.231, ftImpact: -0.749, to: 0.869 } },
          { name: "Jadis Jones", min: 19, pts: 5, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: 1.44, zScores: { pts: -0.349, reb: 1.848, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: 0.294, to: 0.869 } }
        ]
      }
    },
      {
      id: "401918989",
      line: "Jackson State Tigers 57 @ Memphis Tigers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Mem", name: "Memphis Tigers", score: 83,
        players: [
          { name: "Nemanja Popovic", min: 24, pts: 15, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 5, fta: 7, composite: -1.24, zScores: { pts: 1.146, reb: 0.339, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.254, ftImpact: 0.143, to: -1.577 } },
          { name: "Tylik Weeks", min: 23, pts: 2, reb: 4, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.797, reb: 0.339, ast: 0.812, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: -1.577 } },
          { name: "Rihards Vavers", min: 23, pts: 11, reb: 6, ast: 4, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 6.5, zScores: { pts: 0.548, reb: 1.093, ast: 1.337, stl: 3.137, blk: -0.449, tpm: 1.822, fgImpact: -0.231, ftImpact: 0, to: -0.762 } },
          { name: "Julius Thedford", min: 18, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.797, reb: -0.038, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: 0, to: 0.869 } },
          { name: "Jayden Reid", min: 28, pts: 15, reb: 2, ast: 7, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 5.31, zScores: { pts: 1.146, reb: -0.415, ast: 2.912, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 1.65, ftImpact: 0, to: -1.577 } },
          { name: "William Whorton", min: 14, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -0.19, zScores: { pts: -0.349, reb: 0.339, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.792, ftImpact: -0.597, to: 0.869 } },
          { name: "Jerry Deng", min: 12, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.95, zScores: { pts: -0.05, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.429, ftImpact: 0.892, to: 0.869 } },
          { name: "Corneilous Williams", min: 13, pts: 4, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: 1.46, zScores: { pts: -0.498, reb: 0.716, ast: -0.763, stl: -0.744, blk: 3.452, tpm: -0.592, fgImpact: 0.066, ftImpact: -1.043, to: 0.869 } },
          { name: "Cello Jackson Jr.", min: 10, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 5, composite: -1.16, zScores: { pts: 0.249, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 1.188, ftImpact: -0.749, to: -0.762 } },
          { name: "Parker Pounds", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.648, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Josh Holloway", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.14, zScores: { pts: -1.096, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0, to: -0.762 } },
          { name: "Brandin Cummings", min: 18, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 6, fta: 8, composite: -1.54, zScores: { pts: 0.399, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: 0.588, to: -0.762 } }
        ]
      }
    },
      {
      id: "401920359",
      line: "Harvard Crimson 48 @ New Hampshire Wildcats 55 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Harv", name: "Harvard Crimson", score: 48,
        players: [
          { name: "Luca Ace-Nasteski", min: 27, pts: 1, reb: 9, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 4, composite: -2.93, zScores: { pts: -0.947, reb: 2.225, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -2.684, to: 0.054 } },
          { name: "Thomas Batties II", min: 37, pts: 8, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 17, ftm: 0, fta: 1, composite: -6.14, zScores: { pts: 0.1, reb: -0.038, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -3.135, ftImpact: -1.043, to: -1.577 } },
          { name: "Tey Barbour", min: 32, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.349, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.66, ftImpact: 0, to: 0.054 } },
          { name: "Ben Eisendrath", min: 30, pts: 6, reb: 1, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.199, reb: -0.793, ast: -0.238, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -0.264, ftImpact: 0, to: 0.054 } },
          { name: "Robert Hinton", min: 35, pts: 19, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 2.56, zScores: { pts: 1.744, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.297, ftImpact: 0, to: 0.054 } },
          { name: "Julian Adigun", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.054 } },
          { name: "Brandon Burrell", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.869 } },
          { name: "Jason Singleton", min: 23, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -2.01, zScores: { pts: -0.349, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0.294, to: 0.054 } },
          { name: "Xavier Nesbitt", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } }
        ]
      },
      home: {
        abbr: "UNH", name: "New Hampshire Wildcats", score: 55,
        players: [

        ]
      }
    },
      {
      id: "401909518",
      line: "UMass Lowell River Hawks 82 @ Georgetown Hoyas 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UML", name: "UMass Lowell River Hawks", score: 82,
        players: [

        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 93,
        players: [
          { name: "Josiah Parker", min: 24, pts: 13, reb: 9, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 5, composite: 4.89, zScores: { pts: 0.847, reb: 2.225, ast: 1.862, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.617, ftImpact: -0.749, to: 0.869 } },
          { name: "Vince Iwuchukwu", min: 25, pts: 6, reb: 6, ast: 2, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 3.08, zScores: { pts: -0.199, reb: 1.093, ast: 0.287, stl: 2.167, blk: 0.851, tpm: -0.592, fgImpact: -0.66, ftImpact: 0.892, to: -0.762 } },
          { name: "Kayvaun Mulready", min: 35, pts: 9, reb: 7, ast: 3, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.44, zScores: { pts: 0.249, reb: 1.47, ast: 0.812, stl: 1.197, blk: 0.851, tpm: 0.212, fgImpact: 1.221, ftImpact: 0, to: -1.577 } },
          { name: "Elmarko Jackson", min: 31, pts: 14, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 0, fta: 1, composite: 1.42, zScores: { pts: 0.997, reb: -0.793, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 1.65, ftImpact: -1.043, to: 0.054 } },
          { name: "Jaland Lowe", min: 32, pts: 27, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 11, fga: 19, ftm: 4, fta: 6, composite: 4.99, zScores: { pts: 2.94, reb: -0.038, ast: 1.862, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 1.452, ftImpact: -0.303, to: 0.054 } },
          { name: "Pedro Pastre", min: 10, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.648, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Caleb Williams", min: 20, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.05, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.099, ftImpact: 0, to: 0.054 } },
          { name: "Chol Machot", min: 14, pts: 12, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: 0.698, reb: -0.793, ast: -0.763, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 1.617, ftImpact: 0.892, to: 0.054 } },
          { name: "Seal Diouf", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Gabriel Landeira", min: 8, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.096, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } }
        ]
      }
    },
      {
      id: "401926146",
      line: "SIU Edwardsville Cougars 55 @ Indiana State Sycamores 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIUE", name: "SIU Edwardsville Cougars", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 69,
        players: [
          { name: "Alessio Calamita", min: 13, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.498, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: 0, to: -0.762 } },
          { name: "Jackson Cooper", min: 32, pts: 27, reb: 10, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 10, fga: 13, ftm: 7, fta: 7, composite: 8.46, zScores: { pts: 2.94, reb: 2.602, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 2.871, ftImpact: 3.121, to: -1.577 } },
          { name: "Duce Paschal", min: 26, pts: 9, reb: 9, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: 0.31, zScores: { pts: 0.249, reb: 2.225, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.264, ftImpact: -0.152, to: -1.577 } },
          { name: "Maguire Mitchell", min: 35, pts: 12, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 3.97, zScores: { pts: 0.698, reb: 0.339, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: -0.594, ftImpact: 0.892, to: 0.054 } },
          { name: "Karmani Gregory", min: 35, pts: 5, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: -0.349, reb: 0.339, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: -2.145, ftImpact: 0.892, to: 0.054 } },
          { name: "Kade Speckman", min: 9, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.498, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: 0, to: 0.869 } },
          { name: "Aleksa Vlajic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Martin Kaupanger", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Meechie White", min: 18, pts: 3, reb: 0, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.76, zScores: { pts: -0.648, reb: -1.17, ast: 0.287, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: -0.33, ftImpact: -0.597, to: -0.762 } },
          { name: "Chance Puryear", min: 24, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: -0.349, reb: 0.339, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.66, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401923264",
      line: "Florida Atlantic Owls 97 @ Florida International Panthers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 97,
        players: [
          { name: "Josh Harris", min: 29, pts: 20, reb: 13, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 10, fga: 12, ftm: 0, fta: 2, composite: 4.28, zScores: { pts: 1.894, reb: 3.734, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 3.234, ftImpact: -2.087, to: 0.054 } },
          { name: "Tacko Ifaola", min: 23, pts: 11, reb: 9, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 5, composite: 1.59, zScores: { pts: 0.548, reb: 2.225, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.617, ftImpact: -3.727, to: 0.869 } },
          { name: "Felipe Quinones", min: 37, pts: 17, reb: 4, ast: 10, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 8, fga: 10, ftm: 1, fta: 3, composite: 3.71, zScores: { pts: 1.445, reb: 0.339, ast: 4.487, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 2.442, ftImpact: -1.641, to: -1.577 } },
          { name: "Jelani Hamilton", min: 33, pts: 16, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 13, ftm: 5, fta: 6, composite: 3.07, zScores: { pts: 1.296, reb: -0.038, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 1.822, fgImpact: -1.683, ftImpact: 1.186, to: 0.869 } },
          { name: "Kanaan Carlyle", min: 38, pts: 18, reb: 11, ast: 6, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 5, fta: 7, composite: 7.38, zScores: { pts: 1.595, reb: 2.979, ast: 2.387, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: -0.561, ftImpact: 0.143, to: -0.762 } },
          { name: "Mason Porter-Brown", min: 12, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.24, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -1.023, ftImpact: -0.597, to: -0.762 } },
          { name: "Kieran Mullen", min: 15, pts: 9, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 0.41, zScores: { pts: 0.249, reb: -0.038, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.462, ftImpact: 0.294, to: 0.054 } },
          { name: "Milhan Charles", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } }
        ]
      },
      home: {
        abbr: "FIU", name: "Florida International Panthers", score: 83,
        players: [

        ]
      }
    },
      {
      id: "401922510",
      line: "Valparaiso Beacons 70 @ UIC Flames 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 70,
        players: [
          { name: "Carter Hopoi", min: 31, pts: 5, reb: 7, ast: 4, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.39, zScores: { pts: -0.349, reb: 1.47, ast: 1.337, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.066, ftImpact: 0.446, to: -2.393 } },
          { name: "JT Pettigrew", min: 30, pts: 18, reb: 9, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 9, fga: 20, ftm: 0, fta: 1, composite: -0.57, zScores: { pts: 1.595, reb: 2.225, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.429, ftImpact: -1.043, to: -2.393 } },
          { name: "Terron Garrett", min: 19, pts: 0, reb: 4, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: 0.28, zScores: { pts: -1.096, reb: 0.339, ast: 0.287, stl: 0.227, blk: 2.152, tpm: -0.592, fgImpact: -1.089, ftImpact: 0, to: 0.054 } },
          { name: "Rakim Chaney", min: 34, pts: 22, reb: 3, ast: 2, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 13, ftm: 6, fta: 8, composite: 2.03, zScores: { pts: 2.193, reb: -0.038, ast: 0.287, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.594, ftImpact: 0.588, to: -2.393 } },
          { name: "Justus McNair", min: 37, pts: 11, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 13, ftm: 0, fta: 1, composite: 0.4, zScores: { pts: 0.548, reb: 0.716, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 1.822, fgImpact: -1.683, ftImpact: -1.043, to: 0.054 } },
          { name: "Hudson Scroggins", min: 15, pts: 6, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: -0.199, reb: 1.47, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.462, ftImpact: 0, to: 0.869 } },
          { name: "Kobe Walker", min: 3, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.096, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Rajan Roberts", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -0.648, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.693, ftImpact: 0, to: 0.054 } },
          { name: "Bruno Alocen", min: 22, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 5, fta: 5, composite: -1.06, zScores: { pts: -0.349, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.815, ftImpact: 2.229, to: 0.869 } }
        ]
      },
      home: {
        abbr: "UIC", name: "UIC Flames", score: 79,
        players: [
          { name: "Lucas Scroggins", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.797, reb: -0.415, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Rashund Washington Jr.", min: 32, pts: 21, reb: 3, ast: 2, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 5, fga: 7, ftm: 8, fta: 10, composite: 3.42, zScores: { pts: 2.043, reb: -0.038, ast: 0.287, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 1.254, ftImpact: 1.48, to: -3.209 } },
          { name: "Mekhi Lowery", min: 37, pts: 12, reb: 9, ast: 3, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 6, composite: 2.04, zScores: { pts: 0.698, reb: 2.225, ast: 0.812, stl: 3.137, blk: -0.449, tpm: -0.592, fgImpact: -0.561, ftImpact: -3.281, to: 0.054 } },
          { name: "Benny Gealer", min: 25, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 1, fta: 3, composite: -6.15, zScores: { pts: -0.648, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -2.508, ftImpact: -1.641, to: 0.869 } },
          { name: "Gabe Cupps", min: 21, pts: 5, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 0.19, zScores: { pts: -0.349, reb: -0.038, ast: 0.812, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.792, ftImpact: -0.597, to: 0.054 } },
          { name: "DJ Hudson", min: 23, pts: 14, reb: 8, ast: 2, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 2, fta: 4, composite: 7.61, zScores: { pts: 0.997, reb: 1.848, ast: 0.287, stl: 2.167, blk: 0.851, tpm: -0.592, fgImpact: 2.376, ftImpact: -1.195, to: 0.869 } },
          { name: "Jayce Nathaniel", min: 31, pts: 13, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.25, zScores: { pts: 0.847, reb: -0.038, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 1.822, fgImpact: 1.254, ftImpact: 0, to: 0.054 } },
          { name: "Ahmad Henderson II", min: 21, pts: 9, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 5, fta: 6, composite: -0.93, zScores: { pts: 0.249, reb: -0.793, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.386, ftImpact: 1.186, to: 0.869 } }
        ]
      }
    },
      {
      id: "401921749",
      line: "Monmouth Hawks 53 @ Cincinnati Bearcats 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MONM", name: "Monmouth Hawks", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 75,
        players: [
          { name: "Tyler Tejada", min: 24, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 0.13, zScores: { pts: 0.399, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.221, ftImpact: 0.892, to: 0.054 } },
          { name: "Riley Allenspach", min: 6, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.498, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.792, ftImpact: 0, to: 0.869 } },
          { name: "Elijah Perryman", min: 27, pts: 9, reb: 2, ast: 8, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: 0.249, reb: -0.415, ast: 3.437, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.495, ftImpact: 0, to: -3.209 } },
          { name: "Eric Mahaffey", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "MJ Collins Jr.", min: 27, pts: 0, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.83, zScores: { pts: -1.096, reb: 1.093, ast: 0.812, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Deshaun Vaden", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "David Iweze", min: 17, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.43, zScores: { pts: -0.199, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.099, ftImpact: 0, to: 0.869 } },
          { name: "Adlan Elamin", min: 21, pts: 17, reb: 3, ast: 1, stl: 6, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 7, fta: 8, composite: 8.26, zScores: { pts: 1.445, reb: -0.038, ast: -0.238, stl: 5.078, blk: -0.449, tpm: 1.017, fgImpact: 0.132, ftImpact: 2.077, to: -0.762 } },
          { name: "Amani Lyles", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.054 } },
          { name: "Jayden Hastings", min: 11, pts: 5, reb: 2, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.64, zScores: { pts: -0.349, reb: -0.415, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.429, ftImpact: -0.597, to: -0.762 } },
          { name: "Trevian Carson", min: 12, pts: 4, reb: 2, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -1.02, zScores: { pts: -0.498, reb: -0.415, ast: -0.763, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: -1.043, to: 0.869 } },
          { name: "Akai Fleming", min: 19, pts: 9, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -1.33, zScores: { pts: 0.249, reb: 0.339, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.495, ftImpact: -0.597, to: -0.762 } },
          { name: "Myles Colvin", min: 14, pts: 9, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.54, zScores: { pts: 0.249, reb: -0.038, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: -0.627, ftImpact: 0.892, to: 0.869 } }
        ]
      }
    },
      {
      id: "401921268",
      line: "Loyola Maryland Greyhounds 43 @ Dayton Flyers 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "L-MD", name: "Loyola Maryland Greyhounds", score: 43,
        players: [

        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 87,
        players: [
          { name: "Grant Randall", min: 24, pts: 10, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 1.64, zScores: { pts: 0.399, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.858, ftImpact: -0.152, to: 0.869 } },
          { name: "Amaël L'Etang", min: 21, pts: 8, reb: 7, ast: 2, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 4.07, zScores: { pts: 0.1, reb: 1.47, ast: 0.287, stl: -0.744, blk: 2.152, tpm: 1.017, fgImpact: -0.264, ftImpact: 0, to: 0.054 } },
          { name: "Landen Joseph", min: 23, pts: 8, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.49, zScores: { pts: 0.1, reb: -0.415, ast: 1.862, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.099, ftImpact: 0, to: 0.054 } },
          { name: "Aiden Derkack", min: 22, pts: 8, reb: 9, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 1.87, zScores: { pts: 0.1, reb: 2.225, ast: 1.337, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.825, ftImpact: -1.195, to: -1.577 } },
          { name: "Zaide Lowery", min: 26, pts: 16, reb: 4, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 7.18, zScores: { pts: 1.296, reb: 0.339, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 1.65, ftImpact: 0.892, to: 0.869 } },
          { name: "Damon Friery", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.81, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: -1.043, to: 0.869 } },
          { name: "Jaiun Simon", min: 13, pts: 6, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.5, zScores: { pts: -0.199, reb: -0.038, ast: 0.287, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 0.099, ftImpact: 0, to: 0.869 } },
          { name: "Jalen Haynes", min: 14, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -0.199, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.825, ftImpact: 0, to: -0.762 } },
          { name: "Julian Washington", min: 5, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.648, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Tristian Ford", min: 25, pts: 9, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.99, zScores: { pts: 0.249, reb: -0.038, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 1.584, ftImpact: 0, to: 0.869 } },
          { name: "Makai Grant", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Will Maxwell", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Evan Dickey", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Travis Perry", min: 15, pts: 13, reb: 0, ast: 1, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 0.16, zScores: { pts: 0.847, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 2.626, fgImpact: 0.495, ftImpact: -0.597, to: -1.577 } }
        ]
      }
    },
      {
      id: "401920239",
      line: "Dartmouth Big Green 59 @ Davidson Wildcats 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 59,
        players: [
          { name: "Patrick Tivnan Jr.", min: 18, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 3, composite: -4.23, zScores: { pts: -0.199, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.66, ftImpact: -1.641, to: 0.054 } },
          { name: "Anton Strelnikov", min: 20, pts: 15, reb: 3, ast: 2, stl: 3, blk: 0, to: 6, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: 1.146, reb: -0.038, ast: 0.287, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: 0.957, ftImpact: 0, to: -4.024 } },
          { name: "Cam Hiatt", min: 30, pts: 12, reb: 6, ast: 1, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 1.72, zScores: { pts: 0.698, reb: 1.093, ast: -0.238, stl: 1.197, blk: -0.449, tpm: 1.822, fgImpact: -0.231, ftImpact: -0.597, to: -1.577 } },
          { name: "Landon Williams", min: 28, pts: 3, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -0.648, reb: 0.339, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -1.056, ftImpact: 0, to: -0.762 } },
          { name: "Cameron McNamee", min: 24, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.199, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: -1.023, ftImpact: 0, to: -0.762 } },
          { name: "Tyler Garrett", min: 6, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.59, zScores: { pts: -0.797, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Dan Civello", min: 17, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.349, reb: 0.339, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.66, ftImpact: 0, to: -0.762 } },
          { name: "Acen Jimenez", min: 20, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.38, zScores: { pts: 0.1, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.66, ftImpact: 0.892, to: -1.577 } },
          { name: "Nikola Abusara", min: 19, pts: 2, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.797, reb: 0.339, ast: -0.238, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -0.693, ftImpact: 0, to: 0.054 } },
          { name: "Ben Brown", min: 18, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } }
        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: 74,
        players: [
          { name: "Josh Scovens", min: 35, pts: 16, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 6, fta: 9, composite: -1.49, zScores: { pts: 1.296, reb: 1.47, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.198, ftImpact: -0.455, to: -1.577 } },
          { name: "Jackson Keith", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.797, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Ian Platteeuw", min: 27, pts: 9, reb: 7, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 3, composite: -1.98, zScores: { pts: 0.249, reb: 1.47, ast: 0.812, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.495, ftImpact: -1.641, to: -1.577 } },
          { name: "Sam Brown", min: 19, pts: 5, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 5, fta: 8, composite: -5.32, zScores: { pts: -0.349, reb: -0.793, ast: 0.812, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: -0.901, to: -1.577 } },
          { name: "Nick Janowski", min: 38, pts: 24, reb: 8, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 9, fga: 12, ftm: 6, fta: 6, composite: 10.72, zScores: { pts: 2.492, reb: 1.848, ast: -0.763, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: 2.475, ftImpact: 2.675, to: 0.869 } },
          { name: "Tom Stoiber", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "JaQualon Roberts", min: 14, pts: 4, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -1.68, zScores: { pts: -0.498, reb: 1.47, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: -2.087, to: 0.054 } },
          { name: "Eetu Heinonen", min: 16, pts: 2, reb: 1, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -0.97, zScores: { pts: -0.797, reb: -0.793, ast: 0.812, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -1.452, ftImpact: 0.892, to: -0.762 } },
          { name: "Nick Coval", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "John Carter Jr.", min: 24, pts: 12, reb: 2, ast: 2, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 6.06, zScores: { pts: 0.698, reb: -0.415, ast: 0.287, stl: 2.167, blk: -0.449, tpm: 1.017, fgImpact: 0.099, ftImpact: 1.783, to: 0.869 } }
        ]
      }
    },
      {
      id: "401920078",
      line: "George Mason Patriots 49 @ High Point Panthers 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GMas", name: "George Mason Patriots", score: 49,
        players: [
          { name: "Emmanuel Kanga", min: 25, pts: 6, reb: 6, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 4.01, zScores: { pts: -0.199, reb: 1.093, ast: 0.287, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: 0.429, ftImpact: 0.892, to: 0.054 } },
          { name: "Efeosa Oliogu-Elabor", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.83, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.452, ftImpact: 0, to: 0.054 } },
          { name: "Makhai Valentine", min: 21, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.349, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.66, ftImpact: 0, to: -0.762 } },
          { name: "Baraka Okojie", min: 28, pts: 14, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 7, ftm: 5, fta: 7, composite: 1.29, zScores: { pts: 0.997, reb: -0.415, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: -0.264, ftImpact: 0.143, to: -1.577 } },
          { name: "Brayden O'Connor", min: 29, pts: 10, reb: 3, ast: 2, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: -1.12, zScores: { pts: 0.399, reb: -0.038, ast: 0.287, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: -0.99, ftImpact: -0.152, to: -2.393 } },
          { name: "Bryton Barrett", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.947, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -0.597, to: 0.869 } },
          { name: "Emmett Adair", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Shane Pendergrass", min: 15, pts: 6, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 4, composite: -1.92, zScores: { pts: -0.199, reb: 0.716, ast: -0.238, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -1.386, ftImpact: -1.195, to: 0.869 } },
          { name: "Michael Marcus Jr.", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Elijah Jones", min: 20, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 2, composite: -3.16, zScores: { pts: -0.648, reb: -0.038, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -1.782, ftImpact: -2.087, to: 0.869 } },
          { name: "James Nnaji", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Lilian Marville", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: -0.762 } },
          { name: "Peyton Miller", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Malik Presley", min: 19, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: -0.762 } }
        ]
      },
      home: {
        abbr: "HPU", name: "High Point Panthers", score: 72,
        players: [

        ]
      }
    },
      {
      id: "401919810",
      line: "Cornell Big Red 92 @ Long Island University Sharks 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Corn", name: "Cornell Big Red", score: 92,
        players: [
          { name: "Quinn Gibson", min: 14, pts: 10, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: -0.4, zScores: { pts: 0.399, reb: 0.339, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 1.584, ftImpact: -1.195, to: 0.054 } },
          { name: "Kaspar Sepp", min: 25, pts: 17, reb: 8, ast: 6, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 5.1, zScores: { pts: 1.445, reb: 1.848, ast: 2.387, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.198, ftImpact: 1.783, to: -1.577 } },
          { name: "Anthony Nimani", min: 29, pts: 11, reb: 1, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 2.5, zScores: { pts: 0.548, reb: -0.793, ast: 0.287, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -0.594, ftImpact: 0.892, to: 0.869 } },
          { name: "Mateen Rafiq", min: 23, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.07, zScores: { pts: 0.399, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: -0.264, ftImpact: 0.892, to: 0.869 } },
          { name: "Jacob Beccles", min: 26, pts: 17, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 3, fta: 4, composite: 4.29, zScores: { pts: 1.445, reb: -1.17, ast: 0.287, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 2.409, ftImpact: 0.294, to: 0.869 } },
          { name: "Mikehi Williams", min: 15, pts: 8, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 0.46, zScores: { pts: 0.1, reb: -0.793, ast: -0.763, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: 0.429, ftImpact: 0.294, to: 0.869 } },
          { name: "Gioacchino Panzini", min: 19, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.096, reb: 0.716, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -2.178, ftImpact: 0, to: -0.762 } },
          { name: "Ian Imegwu", min: 15, pts: 14, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 5.5, zScores: { pts: 0.997, reb: 0.716, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 0.495, ftImpact: 1.783, to: 0.869 } },
          { name: "Sage Mateo", min: 13, pts: 3, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.24, zScores: { pts: -0.648, reb: -0.038, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: -0.597, to: 0.869 } },
          { name: "JJ Sanchez", min: 3, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -1.096, reb: -0.038, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Ryan Burbach", min: 18, pts: 2, reb: 5, ast: 2, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: 1.34, zScores: { pts: -0.797, reb: 0.716, ast: 0.287, stl: 3.137, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0.892, to: -0.762 } }
        ]
      },
      home: {
        abbr: "LIU", name: "Long Island University Sharks", score: 81,
        players: [

        ]
      }
    },
      {
      id: "401918997",
      line: "West Florida Argonauts 60 @ South Florida Bulls 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UWF", name: "West Florida Argonauts", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "SoFL", name: "South Florida Bulls", score: 94,
        players: [
          { name: "Garrett Johnson", min: 26, pts: 7, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -1.34, zScores: { pts: -0.05, reb: 0.716, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.066, ftImpact: -1.195, to: 0.869 } },
          { name: "Zayden High", min: 25, pts: 10, reb: 10, ast: 4, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 3.47, zScores: { pts: 0.399, reb: 2.602, ast: 1.337, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: 0.099, ftImpact: 0.294, to: -1.577 } },
          { name: "Chris Davis Jr.", min: 21, pts: 21, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 8, ftm: 2, fta: 2, composite: 6.52, zScores: { pts: 2.043, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 3.431, fgImpact: 2.409, ftImpact: 0.892, to: 0.869 } },
          { name: "Sonny Wilson", min: 28, pts: 13, reb: 4, ast: 9, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 9, ftm: 5, fta: 5, composite: 2.97, zScores: { pts: 0.847, reb: 0.339, ast: 3.962, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.231, ftImpact: 2.229, to: -2.393 } },
          { name: "Mike James", min: 21, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 1, composite: -2.54, zScores: { pts: -0.349, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.386, ftImpact: 0.446, to: 0.054 } },
          { name: "Reph Stevenson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Tiefing Diawara", min: 14, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 5, fta: 5, composite: 2.43, zScores: { pts: 0.249, reb: 0.716, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.429, ftImpact: 2.229, to: 0.054 } },
          { name: "Jayden Johnson", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Darren Moore", min: 12, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.648, reb: -0.793, ast: 0.287, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: 0, to: -0.762 } },
          { name: "Donovan Waleskowski", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Andrej Shoshkikj", min: 22, pts: 16, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 3.71, zScores: { pts: 1.296, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 1.254, ftImpact: 1.783, to: -0.762 } },
          { name: "Josh Omojafo", min: 24, pts: 8, reb: 5, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 8, fta: 10, composite: 3, zScores: { pts: 0.1, reb: 0.716, ast: 0.287, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: -1.089, ftImpact: 1.48, to: 0.054 } }
        ]
      }
    },
      {
      id: "401912216",
      line: "American University Eagles 81 @ Maryland Terrapins 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMER", name: "American University Eagles", score: 81,
        players: [

        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 89,
        players: [
          { name: "Tomislav Buljan", min: 19, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.8, zScores: { pts: -0.648, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: -0.597, to: 0.869 } },
          { name: "Pharrel Payne", min: 34, pts: 20, reb: 10, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 6, fta: 8, composite: 3.46, zScores: { pts: 1.894, reb: 2.602, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.683, ftImpact: 0.588, to: -0.762 } },
          { name: "Mike McNair Jr.", min: 31, pts: 15, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 6, fta: 8, composite: 2.79, zScores: { pts: 1.146, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: -0.264, ftImpact: 0.588, to: -0.762 } },
          { name: "Kaden House", min: 24, pts: 10, reb: 3, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: -2.89, zScores: { pts: 0.399, reb: -0.038, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.132, ftImpact: -1.195, to: -1.577 } },
          { name: "DJ Wagner", min: 33, pts: 11, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.55, zScores: { pts: 0.548, reb: -0.415, ast: 1.337, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 1.254, ftImpact: 0, to: 0.869 } },
          { name: "Baba Oladotun", min: 19, pts: 7, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.29, zScores: { pts: -0.05, reb: -0.415, ast: 0.287, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.099, ftImpact: -0.597, to: 0.869 } },
          { name: "Robert Jennings II", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Andre Mills", min: 23, pts: 23, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 18, ftm: 3, fta: 3, composite: 1.86, zScores: { pts: 2.342, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 0.297, ftImpact: 1.337, to: -0.762 } },
          { name: "Bishop Boswell", min: 13, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.096, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401909546",
      line: "Texas Southern Tigers 68 @ Xavier Musketeers 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TXSO", name: "Texas Southern Tigers", score: 68,
        players: [

        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: 96,
        players: [
          { name: "Gabriel Pozzato", min: 19, pts: 6, reb: 4, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.199, reb: 0.339, ast: 0.287, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -0.264, ftImpact: 0, to: -0.762 } },
          { name: "Jovan Milicevic", min: 22, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: -2.97, zScores: { pts: 0.249, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.132, ftImpact: -2.087, to: -0.762 } },
          { name: "Mike Nwoko", min: 17, pts: 10, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 2.34, zScores: { pts: 0.399, reb: 0.716, ast: 0.812, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 1.584, ftImpact: 0.892, to: -1.577 } },
          { name: "Kalek House", min: 25, pts: 18, reb: 3, ast: 6, stl: 4, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 9, ftm: 1, fta: 3, composite: 11.03, zScores: { pts: 1.595, reb: -0.038, ast: 2.387, stl: 3.137, blk: 0.851, tpm: 1.822, fgImpact: 2.046, ftImpact: -1.641, to: 0.869 } },
          { name: "Tru Washington", min: 21, pts: 11, reb: 1, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.34, zScores: { pts: 0.548, reb: -0.793, ast: 1.862, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 0.891, ftImpact: 0, to: 0.869 } },
          { name: "Asher Elson", min: 5, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.797, reb: -0.793, ast: -0.238, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Rolyns Aligbe", min: 13, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -0.797, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.419, ftImpact: 0, to: 0.054 } },
          { name: "Nikos Chitikoudis", min: 17, pts: 8, reb: 3, ast: 6, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.69, zScores: { pts: 0.1, reb: -0.038, ast: 2.387, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 1.221, ftImpact: 0, to: 0.869 } },
          { name: "Filip Borovicanin", min: 21, pts: 11, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 2, fta: 3, composite: 4.6, zScores: { pts: 0.548, reb: 0.339, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 1.221, ftImpact: -0.152, to: 0.869 } },
          { name: "Kason Westphal", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -4.29, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: -1.043, to: 0.869 } },
          { name: "Ruben Dominguez", min: 15, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: -0.19, zScores: { pts: 0.399, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.264, ftImpact: 1.337, to: 0.869 } },
          { name: "Braden Appelhans", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Chance Westry", min: 16, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.77, zScores: { pts: -0.349, reb: -0.793, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: 0.892, to: 0.054 } }
        ]
      }
    },
      {
      id: "401902283",
      line: "Presbyterian Blue Hose 70 @ Butler Bulldogs 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PRES", name: "Presbyterian Blue Hose", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 74,
        players: [
          { name: "Asim Djulovic", min: 27, pts: 7, reb: 1, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.18, zScores: { pts: -0.05, reb: -0.793, ast: 0.287, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.099, ftImpact: -0.597, to: 0.054 } },
          { name: "Samis Calderon", min: 27, pts: 1, reb: 3, ast: 1, stl: 3, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: 2.9, zScores: { pts: -0.947, reb: -0.038, ast: -0.238, stl: 2.167, blk: 3.452, tpm: -0.592, fgImpact: -0.363, ftImpact: -0.597, to: 0.054 } },
          { name: "Drayton Jones", min: 34, pts: 6, reb: 12, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: 5.69, zScores: { pts: -0.199, reb: 3.356, ast: -0.238, stl: -0.744, blk: 3.452, tpm: -0.592, fgImpact: 0.825, ftImpact: -1.043, to: 0.869 } },
          { name: "Eduardo Klafke", min: 30, pts: 7, reb: 6, ast: 0, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 7, ftm: 4, fta: 6, composite: -2.91, zScores: { pts: -0.05, reb: 1.093, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -1.782, ftImpact: -0.303, to: -2.393 } },
          { name: "Jalen Jackson", min: 34, pts: 35, reb: 4, ast: 4, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 12, fga: 14, ftm: 11, fta: 13, composite: 9.78, zScores: { pts: 4.136, reb: 0.339, ast: 1.337, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 4.026, ftImpact: 2.817, to: -2.393 } },
          { name: "Christian Moore", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Samu Adler", min: 24, pts: 11, reb: 10, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 0, fta: 2, composite: -1.69, zScores: { pts: 0.548, reb: 2.602, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.924, ftImpact: -2.087, to: -1.577 } },
          { name: "Baron Walker", min: 6, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -1.096, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Jordan Ellerbee", min: 15, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 4, fta: 5, composite: -3.29, zScores: { pts: -0.05, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.056, ftImpact: 0.74, to: -0.762 } }
        ]
      }
    },
      {
      id: "401919022",
      line: "Samford Bulldogs 85 @ UAB Blazers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAM", name: "Samford Bulldogs", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 83,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 36, pts: 17, reb: 13, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 11, ftm: 1, fta: 2, composite: 4.98, zScores: { pts: 1.445, reb: 3.734, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 2.079, ftImpact: -0.597, to: 0.869 } },
          { name: "Jeremy Elyzee", min: 35, pts: 9, reb: 6, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.52, zScores: { pts: 0.249, reb: 1.093, ast: -0.238, stl: 0.227, blk: 2.152, tpm: 0.212, fgImpact: -0.231, ftImpact: 0, to: 0.054 } },
          { name: "Salim London", min: 37, pts: 15, reb: 3, ast: 6, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 9.44, zScores: { pts: 1.146, reb: -0.038, ast: 2.387, stl: 1.197, blk: -0.449, tpm: 1.822, fgImpact: 1.617, ftImpact: 0.892, to: 0.869 } },
          { name: "Justyn Fernandez", min: 33, pts: 26, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 12, fga: 24, ftm: 1, fta: 1, composite: 1.68, zScores: { pts: 2.791, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.396, ftImpact: 0.446, to: 0.054 } },
          { name: "Deuce Jones", min: 23, pts: 6, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 3, composite: -2.91, zScores: { pts: -0.199, reb: -0.415, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.749, ftImpact: -0.152, to: 0.054 } },
          { name: "Aleks Alston", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Matt Mbole", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -4.46, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -1.195, to: 0.869 } },
          { name: "Elijah Duval", min: 17, pts: 6, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: -0.199, reb: 0.716, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.099, ftImpact: 0, to: 0.054 } },
          { name: "T.J. Caldwell", min: 10, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401928469",
      line: "Louisiana Tech Bulldogs 54 @ Texas State Bobcats 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LT", name: "Louisiana Tech Bulldogs", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 82,
        players: [
          { name: "DJ Hall", min: 21, pts: 14, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 1.48, zScores: { pts: 0.997, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.594, ftImpact: 1.783, to: 0.054 } },
          { name: "Paul Djobet", min: 31, pts: 18, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 9, ftm: 0, fta: 0, composite: 5.72, zScores: { pts: 1.595, reb: 0.339, ast: 0.287, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 2.805, ftImpact: 0, to: 0.869 } },
          { name: "Robert Fields", min: 25, pts: 2, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -0.52, zScores: { pts: -0.797, reb: 1.47, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0.892, to: 0.054 } },
          { name: "Dimp Pernell", min: 22, pts: 8, reb: 3, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 2.43, zScores: { pts: 0.1, reb: -0.038, ast: 0.287, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: 0.462, ftImpact: 0.446, to: -0.762 } },
          { name: "Kaden Gumbs", min: 19, pts: 7, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 1.75, zScores: { pts: -0.05, reb: -0.415, ast: 0.812, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: 0.825, ftImpact: -0.597, to: 0.054 } },
          { name: "King Sanders", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "David Abisogun", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Kole Grandison", min: 4, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.349, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.792, ftImpact: 0, to: 0.869 } },
          { name: "Ronald Jessamy", min: 8, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 6, fta: 6, composite: -1.09, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 2.675, to: -0.762 } },
          { name: "KJ Younger", min: 18, pts: 19, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 5.63, zScores: { pts: 1.744, reb: 0.716, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.561, ftImpact: 1.186, to: 0.869 } },
          { name: "Ky Pernell", min: 13, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.096, reb: -0.793, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Quel'Ron House", min: 15, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.096, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.452, ftImpact: 0, to: 0.869 } },
          { name: "Caleb Steger", min: 12, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.648, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Randy Livingston Jr.", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -3.64, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -1.043, to: 0.869 } }
        ]
      }
    },
      {
      id: "401926070",
      line: "Illinois State Redbirds 74 @ Eastern Illinois Panthers 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 74,
        players: [
          { name: "Noah Cleveland", min: 29, pts: 13, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 7, composite: -1.52, zScores: { pts: 0.847, reb: 0.339, ast: 0.812, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.891, ftImpact: -2.836, to: -0.762 } },
          { name: "Chase Walker", min: 19, pts: 14, reb: 7, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 5.31, zScores: { pts: 0.997, reb: 1.47, ast: -0.238, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 1.65, ftImpact: 0.892, to: 0.054 } },
          { name: "Mason Klabo", min: 24, pts: 11, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: 5.45, zScores: { pts: 0.548, reb: 1.093, ast: 0.287, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: -0.297, ftImpact: 1.186, to: 0.869 } },
          { name: "Johnny Kinziger", min: 34, pts: 8, reb: 1, ast: 5, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 4.84, zScores: { pts: 0.1, reb: -0.793, ast: 1.862, stl: 1.197, blk: 0.851, tpm: 0.212, fgImpact: 0.099, ftImpact: 0.446, to: 0.869 } },
          { name: "Malik Messina-Moore", min: 26, pts: 10, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 1.87, zScores: { pts: 0.399, reb: -0.415, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.594, ftImpact: 0, to: 0.869 } },
          { name: "Matthew Szafoni", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Leyton Wolf", min: 6, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.096, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Nick Allen", min: 17, pts: 8, reb: 2, ast: 1, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: 2.05, zScores: { pts: 0.1, reb: -0.415, ast: -0.238, stl: -0.744, blk: 4.752, tpm: -0.592, fgImpact: 1.221, ftImpact: -2.087, to: 0.054 } },
          { name: "Louie Semona III", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.349, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.792, ftImpact: 0, to: 0.054 } },
          { name: "Jordan Williams", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Isaac Ericksen", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Zaxton King", min: 18, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -0.797, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: 0, to: 0.054 } },
          { name: "Deng Garang", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.648, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.396, ftImpact: 0, to: 0.054 } },
          { name: "Ty Blake", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } }
        ]
      },
      home: {
        abbr: "EIU", name: "Eastern Illinois Panthers", score: 57,
        players: [

        ]
      }
    },
      {
      id: "401925867",
      line: "Haskell Jayhawks 40 @ Tulsa Golden Hurricane 134 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HSKL", name: "Haskell Jayhawks", score: 40,
        players: [

        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 134,
        players: [
          { name: "Macon Emory", min: 14, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.74, zScores: { pts: -0.199, reb: 0.339, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.297, ftImpact: 0, to: 0.869 } },
          { name: "Chris Loofe", min: 14, pts: 9, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: 3.17, zScores: { pts: 0.249, reb: 1.093, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 1.188, ftImpact: 0.294, to: 0.869 } },
          { name: "Jaylen Lawal", min: 14, pts: 19, reb: 1, ast: 3, stl: 2, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 8.86, zScores: { pts: 1.744, reb: -0.793, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 3.431, fgImpact: 2.046, ftImpact: 0, to: 0.869 } },
          { name: "Myles Rigsby", min: 17, pts: 18, reb: 6, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 9, ftm: 0, fta: 0, composite: 7.97, zScores: { pts: 1.595, reb: 1.093, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 2.805, ftImpact: 0, to: 0.869 } },
          { name: "Jeremiah Johnson", min: 15, pts: 10, reb: 3, ast: 9, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 7.79, zScores: { pts: 0.399, reb: -0.038, ast: 3.962, stl: -0.744, blk: 2.152, tpm: 1.017, fgImpact: 0.099, ftImpact: 0.892, to: 0.054 } },
          { name: "Derelle Desire", min: 17, pts: 13, reb: 6, ast: 1, stl: 3, blk: 3, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 1, fta: 3, composite: 7.52, zScores: { pts: 0.847, reb: 1.093, ast: -0.238, stl: 2.167, blk: 3.452, tpm: -0.592, fgImpact: 2.376, ftImpact: -1.641, to: 0.054 } },
          { name: "Aleksa Dimitrijevic", min: 9, pts: 0, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -1.096, reb: 0.339, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Kaleb Banks", min: 10, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 6, fta: 7, composite: 1.07, zScores: { pts: 0.698, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.462, ftImpact: 1.632, to: 0.869 } },
          { name: "Denton Forsythe", min: 17, pts: 6, reb: 2, ast: 3, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 4.59, zScores: { pts: -0.199, reb: -0.415, ast: 0.812, stl: 2.167, blk: -0.449, tpm: 1.017, fgImpact: 0.792, ftImpact: 0, to: 0.869 } },
          { name: "Brent Moss", min: 16, pts: 10, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 1, zScores: { pts: 0.399, reb: 2.225, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.495, ftImpact: -0.152, to: 0.054 } },
          { name: "Leon Sifferlin", min: 18, pts: 14, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 7.21, zScores: { pts: 0.997, reb: 0.716, ast: 0.812, stl: 1.197, blk: -0.449, tpm: 2.626, fgImpact: 1.254, ftImpact: 0, to: 0.054 } },
          { name: "Carter Benton", min: 12, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -5.22, zScores: { pts: -0.797, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.056, ftImpact: -1.043, to: 0.869 } },
          { name: "Cal Conroy", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.947, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -0.597, to: 0.869 } },
          { name: "Kobi Williams", min: 12, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.349, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.386, ftImpact: 0, to: 0.869 } },
          { name: "Mike Williams III", min: 11, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 1.5, zScores: { pts: 0.249, reb: -0.415, ast: 0.287, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.297, ftImpact: 1.783, to: 0.869 } }
        ]
      }
    },
      {
      id: "401925822",
      line: "Charleston Cougars 65 @ Charlotte 49ers 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COFC", name: "Charleston Cougars", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 75,
        players: [
          { name: "Arden Conyers", min: 24, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 4, fta: 5, composite: -2.43, zScores: { pts: -0.199, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.782, ftImpact: 0.74, to: 0.869 } },
          { name: "Dylan Grant", min: 28, pts: 12, reb: 9, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 6.56, zScores: { pts: 0.698, reb: 2.225, ast: 0.287, stl: 0.227, blk: 2.152, tpm: -0.592, fgImpact: -0.198, ftImpact: 0.892, to: 0.869 } },
          { name: "Michael Walz", min: 20, pts: 2, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.98, zScores: { pts: -0.797, reb: 1.47, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0.892, to: -0.762 } },
          { name: "Keyshuan Tillery", min: 35, pts: 18, reb: 2, ast: 4, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 1.68, zScores: { pts: 1.595, reb: -0.415, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -0.132, ftImpact: 0.892, to: -2.393 } },
          { name: "Chaze Harris", min: 20, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: -2.37, zScores: { pts: -0.199, reb: 0.339, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -2.112, ftImpact: 0.892, to: -0.762 } },
          { name: "Jayden Fort", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Tyler McKinley", min: 12, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -1.096, reb: -0.415, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Peyton Marshall", min: 17, pts: 10, reb: 11, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 5.17, zScores: { pts: 0.399, reb: 2.979, ast: -0.238, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.98, ftImpact: 0, to: -0.762 } },
          { name: "Lance Barnes", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.797, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: 0.054 } },
          { name: "Frank Oguche", min: 16, pts: 7, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -0.34, zScores: { pts: -0.05, reb: -0.415, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 1.017, fgImpact: -0.66, ftImpact: -0.597, to: 0.054 } },
          { name: "Dorian Finister", min: 19, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -0.56, zScores: { pts: 0.698, reb: 0.339, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.528, ftImpact: -0.152, to: 0.054 } }
        ]
      }
    },
      {
      id: "401919738",
      line: "Chicago State Cougars 53 @ Murray State Racers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 89,
        players: [
          { name: "Brigham Rogers", min: 23, pts: 8, reb: 4, ast: 3, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.1, zScores: { pts: 0.1, reb: 0.339, ast: 0.812, stl: 1.197, blk: 2.152, tpm: -0.592, fgImpact: 0.858, ftImpact: 0, to: -0.762 } },
          { name: "Talis Soulhac", min: 22, pts: 3, reb: 1, ast: 5, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -0.87, zScores: { pts: -0.648, reb: -0.793, ast: 1.862, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -1.056, ftImpact: -0.597, to: -0.762 } },
          { name: "Roman Domon", min: 29, pts: 16, reb: 7, ast: 4, stl: 5, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 11, ftm: 11, fta: 13, composite: 5.92, zScores: { pts: 1.296, reb: 1.47, ast: 1.337, stl: 4.108, blk: -0.449, tpm: 0.212, fgImpact: -2.475, ftImpact: 2.817, to: -2.393 } },
          { name: "Brayden Shorter", min: 22, pts: 8, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 15, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: 0.1, reb: -0.038, ast: -0.763, stl: 0.227, blk: 0.851, tpm: 1.017, fgImpact: -3.168, ftImpact: 0, to: 0.869 } },
          { name: "Lachlan Crate", min: 18, pts: 10, reb: 5, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.17, zScores: { pts: 0.399, reb: 0.716, ast: 0.287, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: 1.254, ftImpact: 0, to: 0.054 } },
          { name: "Jonas Boulefaa", min: 17, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.99, zScores: { pts: 0.249, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 0.825, ftImpact: 0, to: 0.869 } },
          { name: "Pavle Nikolic", min: 14, pts: 6, reb: 0, ast: 0, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -0.78, zScores: { pts: -0.199, reb: -1.17, ast: -0.763, stl: 2.167, blk: 0.851, tpm: 0.212, fgImpact: -0.297, ftImpact: -1.641, to: 0.054 } },
          { name: "Mark Padjen", min: 13, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -1.096, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Dillon Butler", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Ben Shtolzberg", min: 14, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.81, zScores: { pts: 0.1, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.066, ftImpact: 0.892, to: -0.762 } },
          { name: "Kaden Magwood", min: 8, pts: 15, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 5.87, zScores: { pts: 1.146, reb: -0.415, ast: -0.238, stl: 2.167, blk: -0.449, tpm: 1.822, fgImpact: 0.891, ftImpact: 0.892, to: 0.054 } },
          { name: "Christian Jones", min: 16, pts: 4, reb: 3, ast: 3, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.68, zScores: { pts: -0.498, reb: -0.038, ast: 0.812, stl: 3.137, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: 0, to: -0.762 } },
          { name: "Navon Shabazz", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401911401",
      line: "Grand Canyon Lopes 58 @ Oklahoma State Cowboys 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 58,
        players: [
          { name: "Blake Barkley", min: 26, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: 0.1, reb: 0.716, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.627, ftImpact: 0.892, to: 0.054 } },
          { name: "Efe Demirel", min: 30, pts: 16, reb: 3, ast: 1, stl: 1, blk: 7, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 4, fta: 7, composite: 9.66, zScores: { pts: 1.296, reb: -0.038, ast: -0.238, stl: 0.227, blk: 8.653, tpm: -0.592, fgImpact: 1.65, ftImpact: -1.347, to: 0.054 } },
          { name: "Makaih Williams", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Jaden Henley", min: 32, pts: 14, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: -1.07, zScores: { pts: 0.997, reb: -0.415, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.198, ftImpact: 0.294, to: -1.577 } },
          { name: "Dylan Darling", min: 25, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.648, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -1.419, ftImpact: 0, to: 0.054 } },
          { name: "Amarion Dickerson", min: 20, pts: 4, reb: 0, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: -0.498, reb: -1.17, ast: -0.763, stl: 1.197, blk: 2.152, tpm: -0.592, fgImpact: -1.386, ftImpact: 0, to: 0.869 } },
          { name: "Tyler Behrend", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.096, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.054 } },
          { name: "Micah Tucker", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Jaden Zimmerman", min: 19, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.648, reb: 1.093, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -2.508, ftImpact: 0, to: 0.054 } },
          { name: "Tre Holloman", min: 29, pts: 10, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 1.14, zScores: { pts: 0.399, reb: -0.038, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.231, ftImpact: 0.446, to: -0.762 } }
        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 77,
        players: [
          { name: "Jordan Burks", min: 19, pts: 6, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -1.716, ftImpact: 0, to: -0.762 } },
          { name: "Julius Halaifonua", min: 17, pts: 11, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 0.89, zScores: { pts: 0.548, reb: 0.716, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.495, ftImpact: -0.152, to: 0.054 } },
          { name: "Anthony Felesi", min: 29, pts: 6, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 1, composite: 1.15, zScores: { pts: -0.199, reb: 1.093, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.188, ftImpact: -1.043, to: 0.054 } },
          { name: "Jacob Walker", min: 33, pts: 20, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 5, fta: 6, composite: 5.71, zScores: { pts: 1.894, reb: -0.038, ast: 0.812, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: -0.132, ftImpact: 1.186, to: 0.054 } },
          { name: "Kashie Natt", min: 26, pts: 4, reb: 10, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 9, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: -0.498, reb: 2.602, ast: -0.238, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: -2.508, ftImpact: 0.892, to: 0.054 } },
          { name: "Latrell Allmond", min: 14, pts: 5, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -3.28, zScores: { pts: -0.349, reb: 0.716, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: -1.792, to: 0.054 } },
          { name: "Andrija Grbovic", min: 9, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 5, fta: 5, composite: -0.26, zScores: { pts: -0.349, reb: 0.716, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 2.229, to: 0.054 } },
          { name: "Benjamin Ahmed", min: 21, pts: 11, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 2.55, zScores: { pts: 0.548, reb: 0.339, ast: -0.238, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 1.221, ftImpact: 0.294, to: 0.869 } },
          { name: "Mekhi Ragland", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Luka Bogavac", min: 16, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.199, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.353, ftImpact: 0, to: 0.869 } },
          { name: "Ryan Crotty", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Parker Robinson", min: 9, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 1, composite: -6.35, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.452, ftImpact: -1.043, to: 0.054 } },
          { name: "Jalen Montonati", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.648, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.396, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401911256",
      line: "Arkansas-Pine Bluff Golden Lions 65 @ Saint Louis Billikens 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAPB", name: "Arkansas-Pine Bluff Golden Lions", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 110,
        players: [
          { name: "Jax Kerr", min: 15, pts: 4, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.498, reb: 1.093, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: 0, to: 0.054 } },
          { name: "Amari McCottry", min: 16, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -1.31, zScores: { pts: 0.1, reb: -0.793, ast: 0.287, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: 1.783, to: -1.577 } },
          { name: "Quentin Jones", min: 24, pts: 12, reb: 3, ast: 5, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: 4.11, zScores: { pts: 0.698, reb: -0.038, ast: 1.862, stl: -0.744, blk: 2.152, tpm: 1.822, fgImpact: 0.099, ftImpact: -1.792, to: 0.054 } },
          { name: "Kellen Thames", min: 18, pts: 16, reb: 3, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 10, ftm: 0, fta: 0, composite: 4.35, zScores: { pts: 1.296, reb: -0.038, ast: 0.287, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: 2.442, ftImpact: 0, to: -0.762 } },
          { name: "Trey Green", min: 22, pts: 18, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 8.09, zScores: { pts: 1.595, reb: -0.038, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 4.236, fgImpact: 1.65, ftImpact: 0, to: 0.054 } },
          { name: "Alon Michaeli", min: 11, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -2.4, zScores: { pts: -0.648, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: -0.597, to: 0.869 } },
          { name: "Badara Diakite", min: 7, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.648, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Jamison White", min: 4, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.349, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.792, ftImpact: 0, to: 0.869 } },
          { name: "Sheek Pearson", min: 13, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 5, composite: -0.44, zScores: { pts: -0.05, reb: 0.716, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.792, ftImpact: -0.749, to: 0.869 } },
          { name: "Ishan Sharma", min: 26, pts: 25, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 7, fgm: 9, fga: 13, ftm: 0, fta: 0, composite: 10.76, zScores: { pts: 2.641, reb: -0.415, ast: -0.238, stl: 1.197, blk: -0.449, tpm: 5.04, fgImpact: 2.112, ftImpact: 0, to: 0.869 } },
          { name: "Elijah Strong", min: 8, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.648, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Yousaf Ahmad", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.096, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Luke Laczkowski", min: 9, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.096, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Cam Hutson", min: 19, pts: 6, reb: 1, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.88, zScores: { pts: -0.199, reb: -0.793, ast: 1.862, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: 0.825, ftImpact: 0, to: 0.054 } },
          { name: "Jermel Thomas", min: 3, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.096, reb: -1.17, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.054 } }
        ]
      }
    },
      {
      id: "401919008",
      line: "Tulane Green Wave 94 @ Southern Miss Golden Eagles 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tul", name: "Tulane Green Wave", score: 94,
        players: [
          { name: "Tyler Ringgold", min: 29, pts: 9, reb: 5, ast: 1, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 3, composite: -1.97, zScores: { pts: 0.249, reb: 0.716, ast: -0.238, stl: 0.227, blk: 0.851, tpm: 0.212, fgImpact: -0.627, ftImpact: -0.152, to: -3.209 } },
          { name: "Ryan Blount", min: 34, pts: 19, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 11, ftm: 5, fta: 6, composite: 4.93, zScores: { pts: 1.744, reb: 1.47, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 2.626, fgImpact: -0.198, ftImpact: 1.186, to: 0.054 } },
          { name: "Krystian Lewis", min: 34, pts: 16, reb: 7, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 3.42, zScores: { pts: 1.296, reb: 1.47, ast: 0.287, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: 0.561, ftImpact: -1.195, to: -0.762 } },
          { name: "Josiah Moore", min: 30, pts: 12, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 7, composite: 1.14, zScores: { pts: 0.698, reb: 1.47, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: 0.858, ftImpact: -2.836, to: 0.869 } },
          { name: "KJ Greene", min: 37, pts: 8, reb: 3, ast: 9, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 6, composite: 2.91, zScores: { pts: 0.1, reb: -0.038, ast: 3.962, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -1.023, ftImpact: -0.303, to: 0.054 } },
          { name: "Carson Schwieger", min: 10, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.648, reb: -0.793, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Jordann Dumont", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "TJ Nadeau", min: 22, pts: 27, reb: 0, ast: 0, stl: 0, blk: 2, to: 1, tpm: 5, fgm: 6, fga: 11, ftm: 10, fta: 10, composite: 10.92, zScores: { pts: 2.94, reb: -1.17, ast: -0.763, stl: -0.744, blk: 2.152, tpm: 3.431, fgImpact: 0.561, ftImpact: 4.458, to: 0.054 } }
        ]
      },
      home: {
        abbr: "USM", name: "Southern Miss Golden Eagles", score: 84,
        players: [

        ]
      }
    },
      {
      id: "401918058",
      line: "California Golden Bears 78 @ Utah Utes 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Cal", name: "California Golden Bears", score: 78,
        players: [
          { name: "Jake Wilkins", min: 26, pts: 16, reb: 2, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 4.32, zScores: { pts: 1.296, reb: -0.415, ast: -0.763, stl: 1.197, blk: 2.152, tpm: -0.592, fgImpact: 1.32, ftImpact: 0.892, to: -0.762 } },
          { name: "Sammie Yeanay", min: 20, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.32, zScores: { pts: -0.349, reb: -0.793, ast: -0.763, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.429, ftImpact: -0.597, to: -0.762 } },
          { name: "Lee Dort", min: 17, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.03, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: -1.577 } },
          { name: "Semetri Carr", min: 25, pts: 17, reb: 5, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 7, fta: 8, composite: 7.04, zScores: { pts: 1.445, reb: 0.716, ast: 1.337, stl: 0.227, blk: 0.851, tpm: 1.017, fgImpact: 0.132, ftImpact: 2.077, to: -0.762 } },
          { name: "Jordan Ross", min: 37, pts: 7, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 4, fta: 8, composite: -3.77, zScores: { pts: -0.05, reb: 1.093, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -1.419, ftImpact: -2.39, to: -0.762 } },
          { name: "Dominykas Daubaris", min: 20, pts: 5, reb: 5, ast: 1, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.99, zScores: { pts: -0.349, reb: 0.716, ast: -0.238, stl: -0.744, blk: 3.452, tpm: 0.212, fgImpact: 0.066, ftImpact: 0, to: 0.869 } },
          { name: "Mantas Kocanas", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Michael Cooper", min: 32, pts: 22, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 11, ftm: 11, fta: 14, composite: 5, zScores: { pts: 2.193, reb: 0.339, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: -0.957, ftImpact: 1.774, to: -0.762 } },
          { name: "Jovani Ruff", min: 20, pts: 6, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.41, zScores: { pts: -0.199, reb: -0.038, ast: -0.238, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.429, ftImpact: 0.892, to: 0.054 } }
        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 74,
        players: [
          { name: "Alec Anigbata", min: 27, pts: 13, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 1.46, zScores: { pts: 0.847, reb: 0.339, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.528, ftImpact: 0.294, to: 0.054 } },
          { name: "Malek Gomma", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "TJ Burch", min: 16, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.797, reb: 0.339, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: 0, to: 0.054 } },
          { name: "Jackson Holcombe", min: 28, pts: 9, reb: 8, ast: 1, stl: 3, blk: 4, to: 4, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: 5.32, zScores: { pts: 0.249, reb: 1.848, ast: -0.238, stl: 2.167, blk: 4.752, tpm: 0.212, fgImpact: -0.231, ftImpact: -1.043, to: -2.393 } },
          { name: "Trey Campbell", min: 37, pts: 19, reb: 5, ast: 7, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 8.27, zScores: { pts: 1.744, reb: 0.716, ast: 2.912, stl: 0.227, blk: 0.851, tpm: 1.822, fgImpact: -0.132, ftImpact: 0.892, to: -0.762 } },
          { name: "Zati Loubaki", min: 14, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -0.498, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: 0, to: 0.054 } },
          { name: "Jaxon Johnson", min: 13, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.797, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.693, ftImpact: 0, to: 0.869 } },
          { name: "Fynn Schott", min: 24, pts: 6, reb: 4, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 6, composite: -2.11, zScores: { pts: -0.199, reb: 0.339, ast: 0.812, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.693, ftImpact: -0.303, to: -1.577 } },
          { name: "Lucas Langarita", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Styles Clemmons", min: 5, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.349, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.792, ftImpact: 0, to: 0.869 } },
          { name: "Taison Chatman", min: 25, pts: 14, reb: 1, ast: 4, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 6.1, zScores: { pts: 0.997, reb: -0.793, ast: 1.337, stl: 2.167, blk: -0.449, tpm: 2.626, fgImpact: 0.165, ftImpact: 0, to: 0.054 } }
        ]
      }
    },
      {
      id: "401917955",
      line: "Austin Peay Governors 67 @ Wyoming Cowboys 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "APSU", name: "Austin Peay Governors", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 93,
        players: [
          { name: "Gavin Gores", min: 25, pts: 13, reb: 9, ast: 4, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 7.47, zScores: { pts: 0.847, reb: 2.225, ast: 1.337, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: 1.254, ftImpact: 0.294, to: 0.054 } },
          { name: "Renars Sondors", min: 14, pts: 10, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.51, zScores: { pts: 0.399, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: 0.462, ftImpact: 0.892, to: 0.869 } },
          { name: "Nasir Meyer", min: 34, pts: 28, reb: 7, ast: 3, stl: 1, blk: 3, to: 4, tpm: 1, fgm: 11, fga: 15, ftm: 5, fta: 6, composite: 10.96, zScores: { pts: 3.09, reb: 1.47, ast: 0.812, stl: 0.227, blk: 3.452, tpm: 0.212, fgImpact: 2.904, ftImpact: 1.186, to: -2.393 } },
          { name: "Uriyah Rojas", min: 29, pts: 11, reb: 7, ast: 6, stl: 2, blk: 2, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 4, composite: 4.6, zScores: { pts: 0.548, reb: 1.47, ast: 2.387, stl: 1.197, blk: 2.152, tpm: 0.212, fgImpact: -0.594, ftImpact: -1.195, to: -1.577 } },
          { name: "Khaden Bennett", min: 29, pts: 12, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 2.72, zScores: { pts: 0.698, reb: -0.415, ast: 0.812, stl: -0.744, blk: -0.449, tpm: 1.822, fgImpact: 0.495, ftImpact: 0.446, to: 0.054 } },
          { name: "Neil Summers", min: 6, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.42, zScores: { pts: -0.199, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: -0.152, to: 0.054 } },
          { name: "Mike Mora", min: 17, pts: 5, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.19, zScores: { pts: -0.349, reb: -0.793, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: 0.033, ftImpact: -0.152, to: 0.869 } },
          { name: "Madden Smiley", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Canin Jefferson", min: 8, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.28, zScores: { pts: -0.498, reb: -0.793, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0.892, to: 0.054 } },
          { name: "Parker Gerrits", min: 34, pts: 4, reb: 7, ast: 3, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: 3.96, zScores: { pts: -0.498, reb: 1.47, ast: 0.812, stl: 0.227, blk: 2.152, tpm: -0.592, fgImpact: -1.452, ftImpact: 1.783, to: 0.054 } }
        ]
      }
    },
      {
      id: "401920811",
      line: "Stanford Cardinal 72 @ Texas A&M Aggies 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Stan", name: "Stanford Cardinal", score: 72,
        players: [
          { name: "Evan Stinson", min: 30, pts: 8, reb: 5, ast: 1, stl: 5, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 5.14, zScores: { pts: 0.1, reb: 0.716, ast: -0.238, stl: 4.108, blk: -0.449, tpm: -0.592, fgImpact: -0.264, ftImpact: 0.892, to: 0.869 } },
          { name: "Nick Townsend", min: 33, pts: 15, reb: 6, ast: 6, stl: 3, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 8, ftm: 8, fta: 11, composite: 3.97, zScores: { pts: 1.146, reb: 1.093, ast: 2.387, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: -0.627, ftImpact: 0.437, to: -2.393 } },
          { name: "Austin Maurer", min: 23, pts: 12, reb: 9, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 5.68, zScores: { pts: 0.698, reb: 2.225, ast: -0.763, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: 2.013, ftImpact: 0, to: 0.054 } },
          { name: "Aziz Olajuwon", min: 15, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.349, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -1.386, ftImpact: 0, to: -0.762 } },
          { name: "Julius Price", min: 34, pts: 9, reb: 3, ast: 4, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 12, ftm: 1, fta: 5, composite: -5.41, zScores: { pts: 0.249, reb: -0.038, ast: 1.337, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -1.32, ftImpact: -3.727, to: -2.393 } },
          { name: "Kristers Skrinda", min: 3, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.648, reb: -0.793, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 0.212, fgImpact: -0.33, ftImpact: 0, to: 0.869 } },
          { name: "Donavin Young", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.7, zScores: { pts: -0.648, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: -0.597, to: 0.869 } },
          { name: "Aidan Cammann", min: 11, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -0.498, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.792, ftImpact: 0, to: -1.577 } },
          { name: "Elias Obenyah", min: 17, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 7, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -7.02, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.462, ftImpact: 0, to: -4.84 } },
          { name: "Isaiah Rogers", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Christian Bliss", min: 17, pts: 7, reb: 7, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: 1.49, zScores: { pts: -0.05, reb: 1.47, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.264, ftImpact: -1.043, to: 0.054 } }
        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 75,
        players: [
          { name: "Jalen Shelley", min: 17, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -3.93, zScores: { pts: -0.498, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.419, ftImpact: 0.892, to: 0.054 } },
          { name: "Mackenzie Mgbako", min: 27, pts: 10, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 3.53, zScores: { pts: 0.399, reb: 0.716, ast: -0.238, stl: 1.197, blk: 0.851, tpm: 1.017, fgImpact: -1.353, ftImpact: 0.892, to: 0.054 } },
          { name: "Zach Clemence", min: 19, pts: 7, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 5, composite: -1.32, zScores: { pts: -0.05, reb: -0.038, ast: 0.287, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: -0.297, ftImpact: -2.238, to: 0.054 } },
          { name: "PJ Haggerty", min: 32, pts: 17, reb: 7, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 7, fta: 10, composite: 3.44, zScores: { pts: 1.445, reb: 1.47, ast: 1.337, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -0.198, ftImpact: -0.009, to: -0.762 } },
          { name: "Jordan Pope", min: 27, pts: 9, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 6, fta: 6, composite: 0.69, zScores: { pts: 0.249, reb: -0.415, ast: -0.238, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: -1.782, ftImpact: 2.675, to: -0.762 } },
          { name: "Josh Irving", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Chris McDermott", min: 6, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: -0.797, reb: -0.038, ast: -0.238, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: 0.869 } },
          { name: "Cade Phillips", min: 20, pts: 7, reb: 5, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 3, composite: 2.71, zScores: { pts: -0.05, reb: 0.716, ast: -0.763, stl: 0.227, blk: 4.752, tpm: -0.592, fgImpact: 0.825, ftImpact: -1.641, to: -0.762 } },
          { name: "Neiko Mundey", min: 7, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.498, reb: -1.17, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: 0, to: 0.869 } },
          { name: "Tyshawn Archie", min: 11, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -1.32, zScores: { pts: 0.249, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.462, ftImpact: 0.892, to: -0.762 } },
          { name: "Jalen Reece", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.054 } },
          { name: "Rylan Griffen", min: 24, pts: 6, reb: 2, ast: 1, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: 0.099, ftImpact: 0, to: -2.393 } }
        ]
      }
    },
      {
      id: "401906795",
      line: "Georgia Tech Yellow Jackets 80 @ Mississippi State Bulldogs 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 80,
        players: [
          { name: "Tylis Jordan", min: 30, pts: 14, reb: 6, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 11, ftm: 6, fta: 8, composite: -1.43, zScores: { pts: 0.997, reb: 1.093, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.957, ftImpact: 0.588, to: -1.577 } },
          { name: "Jackson Fields", min: 31, pts: 10, reb: 9, ast: 1, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: 0.7, zScores: { pts: 0.399, reb: 2.225, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 1.017, fgImpact: 0.858, ftImpact: -2.087, to: -1.577 } },
          { name: "Cole Kirouac", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Colby Garland", min: 34, pts: 21, reb: 3, ast: 8, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 9, fga: 13, ftm: 3, fta: 5, composite: 4.41, zScores: { pts: 2.043, reb: -0.038, ast: 3.437, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 2.112, ftImpact: -0.749, to: -1.577 } },
          { name: "Kam Craft", min: 28, pts: 10, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: 0.399, reb: -0.793, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: -0.594, ftImpact: 0, to: 0.869 } },
          { name: "Ilja Kurucs", min: 14, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.45, zScores: { pts: -0.947, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: -0.597, to: 0.054 } },
          { name: "Victor Valdes", min: 26, pts: 16, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 4.74, zScores: { pts: 1.296, reb: -0.793, ast: 0.812, stl: 0.227, blk: -0.449, tpm: 1.822, fgImpact: 1.254, ftImpact: 1.337, to: -0.762 } },
          { name: "Jackson McVey", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Nasir Whitlock", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.47, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.089, ftImpact: 0, to: 0.054 } },
          { name: "Kayden Allen", min: 10, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.25, zScores: { pts: 0.1, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: -0.297, ftImpact: -1.195, to: 0.869 } },
          { name: "Kaiden Bailey", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } }
        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 90,
        players: [
          { name: "Kimani Hamilton", min: 23, pts: 8, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: -0.34, zScores: { pts: 0.1, reb: 1.093, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.132, ftImpact: -2.087, to: 0.869 } },
          { name: "ND Okafor", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 0.396, ftImpact: 0, to: -0.762 } },
          { name: "Tajuan Simpkins", min: 21, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.249, reb: -0.415, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.858, ftImpact: 0, to: 0.054 } },
          { name: "King Grace", min: 35, pts: 28, reb: 8, ast: 6, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 10, fga: 19, ftm: 6, fta: 8, composite: 11.57, zScores: { pts: 3.09, reb: 1.848, ast: 2.387, stl: 0.227, blk: 0.851, tpm: 1.017, fgImpact: 0.693, ftImpact: 0.588, to: 0.869 } },
          { name: "Josh Hubbard", min: 27, pts: 8, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -2.47, zScores: { pts: 0.1, reb: -0.415, ast: -0.763, stl: 1.197, blk: -0.449, tpm: 0.212, fgImpact: -0.99, ftImpact: -0.597, to: -0.762 } },
          { name: "Thomas Bassong", min: 18, pts: 6, reb: 3, ast: 0, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 1.27, zScores: { pts: -0.199, reb: -0.038, ast: -0.763, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: 0.066, ftImpact: -0.597, to: 0.869 } },
          { name: "Kendyl Sanders", min: 7, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Tristan Reed", min: 27, pts: 12, reb: 12, ast: 0, stl: 2, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 5.57, zScores: { pts: 0.698, reb: 3.356, ast: -0.763, stl: 1.197, blk: 2.152, tpm: -0.592, fgImpact: 1.254, ftImpact: -0.152, to: -1.577 } },
          { name: "Willie Burnett III", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "RJ Johnson", min: 26, pts: 15, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 1.67, zScores: { pts: 1.146, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.924, ftImpact: -0.597, to: 0.054 } }
        ]
      }
    },
      {
      id: "401929187",
      line: "Eastern Oregon Mountaineers 70 @ Gonzaga Bulldogs 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EOU", name: "Eastern Oregon Mountaineers", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 113,
        players: [
          { name: "Chauncey Wiggins", min: 25, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 1.18, zScores: { pts: 0.548, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 1.017, fgImpact: -0.231, ftImpact: 0.446, to: 0.869 } },
          { name: "Braden Huff", min: 15, pts: 13, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 1.76, zScores: { pts: 0.847, reb: -0.038, ast: 0.812, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 1.65, ftImpact: -0.597, to: 0.869 } },
          { name: "Massamba Diop", min: 23, pts: 9, reb: 6, ast: 2, stl: 0, blk: 3, to: 4, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 1.98, zScores: { pts: 0.249, reb: 1.093, ast: 0.287, stl: -0.744, blk: 3.452, tpm: -0.592, fgImpact: 1.221, ftImpact: -0.597, to: -2.393 } },
          { name: "Davis Fogle", min: 21, pts: 13, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 3.21, zScores: { pts: 0.847, reb: 0.339, ast: 0.812, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: 0.528, ftImpact: 0.294, to: 0.869 } },
          { name: "Xaivian Lee", min: 28, pts: 18, reb: 3, ast: 9, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 9.54, zScores: { pts: 1.595, reb: -0.038, ast: 3.962, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: 2.838, ftImpact: 0, to: 0.054 } },
          { name: "Parker Jefferson", min: 5, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.797, reb: -0.415, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Luca Foster", min: 10, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.349, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.429, ftImpact: 0, to: 0.054 } },
          { name: "Izan Almansa", min: 26, pts: 23, reb: 7, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 10, fga: 12, ftm: 3, fta: 5, composite: 7.12, zScores: { pts: 2.342, reb: 1.47, ast: 0.287, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 3.234, ftImpact: -0.749, to: 0.054 } },
          { name: "Sam Funches", min: 5, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.797, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Nathan De Sousa", min: 22, pts: 8, reb: 3, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 4.26, zScores: { pts: 0.1, reb: -0.038, ast: 2.387, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.429, ftImpact: 1.337, to: 0.054 } },
          { name: "Juwan Ekanga", min: 15, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -0.61, zScores: { pts: -0.199, reb: -0.415, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.792, ftImpact: -0.597, to: 0.054 } },
          { name: "Alonzo Metz", min: 5, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.648, reb: -1.17, ast: -0.238, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: 0.396, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401921066",
      line: "UNLV Rebels 75 @ San Francisco Dons 58 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNLV", name: "UNLV Rebels", score: 75,
        players: [
          { name: "Tyrin Jones", min: 27, pts: 6, reb: 2, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 4, composite: -2.33, zScores: { pts: -0.199, reb: -0.415, ast: -0.763, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -1.749, ftImpact: -1.195, to: 0.869 } },
          { name: "Jeremy Foumena", min: 4, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -1.096, reb: -0.415, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Cam Miles", min: 30, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: -4.83, zScores: { pts: 0.1, reb: -0.038, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.066, ftImpact: -1.792, to: -2.393 } },
          { name: "Dontrez Williams", min: 21, pts: 17, reb: 5, ast: 0, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 4, fta: 5, composite: 5.53, zScores: { pts: 1.445, reb: 0.716, ast: -0.763, stl: 2.167, blk: 0.851, tpm: 0.212, fgImpact: 0.924, ftImpact: 0.74, to: -0.762 } },
          { name: "Sebastian Mack", min: 27, pts: 16, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 5, fta: 6, composite: 2.34, zScores: { pts: 1.296, reb: 0.339, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: 0.528, ftImpact: 1.186, to: -0.762 } },
          { name: "Moustapha Loum", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Jackson Kiss", min: 11, pts: 0, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -1.096, reb: -0.038, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Tyler Harris", min: 13, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -5.08, zScores: { pts: -0.947, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -1.815, ftImpact: -0.597, to: 0.869 } },
          { name: "MJ Thomas", min: 20, pts: 12, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 4.91, zScores: { pts: 0.698, reb: 1.47, ast: -0.763, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: 1.254, ftImpact: 0.892, to: 0.869 } },
          { name: "Jalen Cunningham", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Issac Williamson", min: 16, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -0.85, zScores: { pts: -0.797, reb: 1.093, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0.892, to: 0.869 } },
          { name: "Kota Suttle Jr.", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Terrance Ford Jr.", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.797, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "AJ Storr", min: 19, pts: 11, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 9, fta: 12, composite: 1.23, zScores: { pts: 0.548, reb: -0.415, ast: -0.238, stl: 1.197, blk: 0.851, tpm: -0.592, fgImpact: -1.056, ftImpact: 0.882, to: 0.054 } }
        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 58,
        players: [
          { name: "Gustav Knudsen", min: 36, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 1, composite: -3.93, zScores: { pts: -0.648, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.056, ftImpact: 0.446, to: -1.577 } },
          { name: "Ismaila Diagne", min: 22, pts: 11, reb: 7, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 5, fta: 13, composite: -3.62, zScores: { pts: 0.548, reb: 1.47, ast: -0.763, stl: -0.744, blk: 2.152, tpm: -0.592, fgImpact: 1.188, ftImpact: -6.117, to: -0.762 } },
          { name: "Andrew Hilman", min: 28, pts: 3, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 3, fta: 4, composite: -2.75, zScores: { pts: -0.648, reb: 0.339, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -2.178, ftImpact: 0.294, to: 0.054 } },
          { name: "Dylan Bordon", min: 31, pts: 14, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 19, ftm: 2, fta: 3, composite: -1.33, zScores: { pts: 0.997, reb: -0.038, ast: 0.812, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -2.343, ftImpact: -0.152, to: -0.762 } },
          { name: "Yoav Vitlem", min: 36, pts: 16, reb: 4, ast: 4, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: 2.64, zScores: { pts: 1.296, reb: 0.339, ast: 1.337, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: 0.528, ftImpact: 0.74, to: -2.393 } },
          { name: "Ziga Daneu", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Jaroslavs Pihtovs", min: 11, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 3, composite: -2.31, zScores: { pts: -0.349, reb: -0.038, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: -1.641, to: 0.869 } },
          { name: "Adam Tyson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Ndewedo Newbury", min: 18, pts: 2, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 3, composite: -4.52, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -0.33, ftImpact: -3.13, to: 0.054 } },
          { name: "Jaylen Hunter-Coleman", min: 9, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.22, zScores: { pts: -0.498, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0.892, to: 0.054 } },
          { name: "Aidan Braccia", min: 7, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: 1.197, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } }
        ]
      }
    },
      {
      id: "401917556",
      line: "Fresno State Bulldogs 76 @ Santa Clara Broncos 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 76,
        players: [
          { name: "Rylan Parsley", min: 13, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.096, reb: -0.793, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Bradey Henige", min: 23, pts: 6, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.33, zScores: { pts: -0.199, reb: 0.339, ast: 0.812, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.429, ftImpact: 0.892, to: 0.869 } },
          { name: "Brian Amuneke", min: 34, pts: 23, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 6, fgm: 6, fga: 10, ftm: 5, fta: 8, composite: 4.53, zScores: { pts: 2.342, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: 4.236, fgImpact: 0.924, ftImpact: -0.901, to: -1.577 } },
          { name: "Dragos Lungu", min: 29, pts: 12, reb: 3, ast: 5, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 3, composite: 0.11, zScores: { pts: 0.698, reb: -0.038, ast: 1.862, stl: -0.744, blk: 0.851, tpm: -0.592, fgImpact: -0.198, ftImpact: -0.152, to: -1.577 } },
          { name: "Ross Candelino", min: 36, pts: 20, reb: 2, ast: 3, stl: 4, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 7.97, zScores: { pts: 1.894, reb: -0.415, ast: 0.812, stl: 3.137, blk: -0.449, tpm: 2.626, fgImpact: 0.231, ftImpact: 0.892, to: -0.762 } },
          { name: "Marko Vuckovic", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 4, composite: -5.86, zScores: { pts: -0.349, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.297, ftImpact: -2.684, to: 0.054 } },
          { name: "Anthony Granger", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0, to: 0.869 } },
          { name: "Yeshua Kesse-Beda", min: 6, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.869 } },
          { name: "Baye Fall", min: 13, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "KJ Perry", min: 21, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 4, composite: -4.63, zScores: { pts: -0.199, reb: -0.038, ast: -0.238, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -1.386, ftImpact: -1.195, to: -0.762 } },
          { name: "Quentin Rhymes", min: 11, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.19, zScores: { pts: -0.797, reb: -0.038, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.726, ftImpact: 0.892, to: 0.054 } }
        ]
      },
      home: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 101,
        players: [
          { name: "Elijah Mahi", min: 25, pts: 15, reb: 3, ast: 7, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 7.25, zScores: { pts: 1.146, reb: -0.038, ast: 2.912, stl: 1.197, blk: -0.449, tpm: 1.017, fgImpact: 2.013, ftImpact: -0.597, to: 0.054 } },
          { name: "Sidi Gueye", min: 18, pts: 8, reb: 5, ast: 0, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.57, zScores: { pts: 0.1, reb: 0.716, ast: -0.763, stl: -0.744, blk: 4.752, tpm: -0.592, fgImpact: 0.858, ftImpact: 0, to: -0.762 } },
          { name: "Brad Longcor III", min: 27, pts: 6, reb: 8, ast: 8, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: -0.199, reb: 1.848, ast: 3.437, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -1.386, ftImpact: 0, to: -1.577 } },
          { name: "KJ Cochran", min: 26, pts: 30, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 12, fga: 19, ftm: 0, fta: 1, composite: 8.64, zScores: { pts: 3.389, reb: -0.038, ast: -0.763, stl: 0.227, blk: -0.449, tpm: 4.236, fgImpact: 2.211, ftImpact: -1.043, to: 0.869 } },
          { name: "Jake Ensminger", min: 22, pts: 13, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 6.53, zScores: { pts: 0.847, reb: 0.339, ast: 1.862, stl: -0.744, blk: -0.449, tpm: 1.822, fgImpact: 1.98, ftImpact: 0, to: 0.869 } },
          { name: "Noah Badibanga", min: 10, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.08, zScores: { pts: -0.648, reb: -0.793, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: -0.597, to: 0.869 } },
          { name: "Chris Tadjo", min: 17, pts: 10, reb: 6, ast: 0, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 3.18, zScores: { pts: 0.399, reb: 1.093, ast: -0.763, stl: 0.227, blk: 2.152, tpm: -0.592, fgImpact: 0.462, ftImpact: 1.783, to: -1.577 } },
          { name: "Alex Ensor", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.096, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } },
          { name: "Francis Chukwudebelu", min: 5, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.797, reb: 1.093, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.033, ftImpact: 0, to: 0.054 } },
          { name: "Brayde Kuykendall", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.61, zScores: { pts: -0.797, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0, to: -0.762 } },
          { name: "Eli Jolin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } },
          { name: "Thierry Darlan", min: 21, pts: 9, reb: 3, ast: 7, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 6.42, zScores: { pts: 0.249, reb: -0.038, ast: 2.912, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: 0.495, ftImpact: 0, to: 0.869 } },
          { name: "David Castillo", min: 21, pts: 3, reb: 2, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.648, reb: -0.415, ast: 1.862, stl: 0.227, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: 0, to: -0.762 } }
        ]
      }
    },
      {
      id: "401911460",
      line: "Pacific Tigers 64 @ Nevada Wolf Pack 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 64,
        players: [
          { name: "Gavin Ripp", min: 30, pts: 6, reb: 8, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: 1.62, zScores: { pts: -0.199, reb: 1.848, ast: 0.287, stl: 0.227, blk: 0.851, tpm: -0.592, fgImpact: -0.627, ftImpact: -1.043, to: 0.869 } },
          { name: "Jaion Pitt", min: 35, pts: 11, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: 0.47, zScores: { pts: 0.548, reb: 1.47, ast: 1.337, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.561, ftImpact: -0.597, to: 0.054 } },
          { name: "Adriel Nyorha", min: 38, pts: 20, reb: 2, ast: 0, stl: 0, blk: 0, to: 6, tpm: 5, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: -0.35, zScores: { pts: 1.894, reb: -0.415, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 3.431, fgImpact: 1.32, ftImpact: -0.597, to: -4.024 } },
          { name: "Jaden Winston", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.648, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: 0.212, fgImpact: -0.33, ftImpact: 0, to: 0.869 } },
          { name: "CJ Jones", min: 39, pts: 16, reb: 1, ast: 4, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 7, fga: 18, ftm: 0, fta: 0, composite: 2.11, zScores: { pts: 1.296, reb: -0.793, ast: 1.337, stl: 1.197, blk: 0.851, tpm: 1.017, fgImpact: -1.221, ftImpact: 0, to: -1.577 } },
          { name: "Jorge Carot", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Jaylen Thompson", min: 35, pts: 8, reb: 10, ast: 0, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: 0.1, reb: 2.602, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: 0.495, ftImpact: 0, to: -2.393 } },
          { name: "Jacob McFarland", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -1.096, reb: -0.038, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Noah Budu", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Dominick Harris", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.054 } }
        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 79,
        players: [
          { name: "Elijah Price", min: 27, pts: 11, reb: 10, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 5.63, zScores: { pts: 0.548, reb: 2.602, ast: 0.287, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -0.99, ftImpact: 1.186, to: 0.869 } },
          { name: "Simon Majok", min: 20, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -0.75, zScores: { pts: -0.349, reb: 0.339, ast: -0.763, stl: 0.227, blk: -0.449, tpm: -0.592, fgImpact: -0.33, ftImpact: 0.294, to: 0.869 } },
          { name: "Vaughn Weems", min: 27, pts: 23, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 14, ftm: 6, fta: 6, composite: 8.15, zScores: { pts: 2.342, reb: -0.415, ast: -0.238, stl: 2.167, blk: -0.449, tpm: 0.212, fgImpact: 0.99, ftImpact: 2.675, to: 0.869 } },
          { name: "Peter Bandelj", min: 30, pts: 6, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: -0.199, reb: -0.415, ast: 1.862, stl: 0.227, blk: -0.449, tpm: 1.017, fgImpact: -1.749, ftImpact: 0, to: 0.054 } },
          { name: "Styles Phipps", min: 27, pts: 4, reb: 2, ast: 6, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.498, reb: -0.415, ast: 2.387, stl: 2.167, blk: -0.449, tpm: -0.592, fgImpact: -0.66, ftImpact: 0, to: -2.393 } },
          { name: "Kade Snyder", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.054 } },
          { name: "Hudson Lucas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Cedric Lath", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.096, reb: -0.793, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "TJ Coulter", min: 18, pts: 22, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 8, fga: 14, ftm: 1, fta: 1, composite: 7.01, zScores: { pts: 2.193, reb: -0.793, ast: -0.238, stl: -0.744, blk: 0.851, tpm: 3.431, fgImpact: 0.99, ftImpact: 0.446, to: 0.869 } },
          { name: "Peyton White", min: 19, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.498, reb: -0.038, ast: -0.238, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.66, ftImpact: 0, to: 0.869 } },
          { name: "SJ Madison", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0, ftImpact: 0, to: 0.869 } },
          { name: "Keyon Kensie Jr.", min: 16, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -2.81, zScores: { pts: -0.498, reb: 0.339, ast: 0.287, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: 0.066, ftImpact: -2.087, to: 0.869 } },
          { name: "John Mattingly", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.096, reb: -1.17, ast: -0.763, stl: -0.744, blk: -0.449, tpm: -0.592, fgImpact: -0.363, ftImpact: 0, to: 0.869 } }
        ]
      }
    }
    ]
  },
    "2026-12-03": {
    games: [
      {
      id: "401916292",
      line: "Western Illinois Leathernecks @ Indiana Hoosiers (12/3 - 6:00 PM EST)",
      completed: false,
      statusText: "12/3 - 6:00 PM EST",
      away: {
        abbr: "WIU", name: "Western Illinois Leathernecks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920696",
      line: "Princeton Tigers @ Vermont Catamounts (12/3 - 6:00 PM EST)",
      completed: false,
      statusText: "12/3 - 6:00 PM EST",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UVM", name: "Vermont Catamounts", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920203",
      line: "Coppin State Eagles @ VCU Rams (12/3 - 7:00 PM EST)",
      completed: false,
      statusText: "12/3 - 7:00 PM EST",
      away: {
        abbr: "COPP", name: "Coppin State Eagles", score: null,
        players: [

        ]
      },
      home: {
        abbr: "VCU", name: "VCU Rams", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911204",
      line: "St. Francis (IL) Fighting Saints @ Fordham Rams (12/3 - 7:00 PM EST)",
      completed: false,
      statusText: "12/3 - 7:00 PM EST",
      away: {
        abbr: "SFIL", name: "St. Francis (IL) Fighting Saints", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920955",
      line: "Washington State Cougars @ Southern Illinois Salukis (12/3 - 8:00 PM EST)",
      completed: false,
      statusText: "12/3 - 8:00 PM EST",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: null,
        players: [

        ]
      },
      home: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911526",
      line: "UC Davis Aggies @ North Dakota State Bison (12/3 - 8:00 PM EST)",
      completed: false,
      statusText: "12/3 - 8:00 PM EST",
      away: {
        abbr: "UCDav", name: "UC Davis Aggies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "NDSU", name: "North Dakota State Bison", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917378",
      line: "UC Santa Barbara Gauchos @ Cal State Bakersfield Roadrunners (12/3 - 9:30 PM EST)",
      completed: false,
      statusText: "12/3 - 9:30 PM EST",
      away: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: null,
        players: [

        ]
      },
      home: {
        abbr: "CSUB", name: "Cal State Bakersfield Roadrunners", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917377",
      line: "California Baptist Lancers @ UC San Diego Tritons (12/3 - 10:30 PM EST)",
      completed: false,
      statusText: "12/3 - 10:30 PM EST",
      away: {
        abbr: "CBU", name: "California Baptist Lancers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
