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
    "2026-12-12": {
    games: [
      {
      id: "401921888",
      line: "Penn State Nittany Lions 63 @ Illinois Fighting Illini 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 63,
        players: [
          { name: "Roko Prkacin", min: 27, pts: 12, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: 0.613, reb: -0.75, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.712, ftImpact: 0, to: -1.602 } },
          { name: "Ivan Juric", min: 33, pts: 19, reb: 8, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 5, fta: 8, composite: 3.8, zScores: { pts: 1.603, reb: 1.717, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: 1.444, ftImpact: -1.348, to: -1.602 } },
          { name: "Josh Reed", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: -0.773 } },
          { name: "Roberts Blums", min: 30, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.094, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.658, ftImpact: 0, to: 0.056 } },
          { name: "Dasonte Bowen", min: 29, pts: 6, reb: 0, ast: 4, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -0.235, reb: -1.102, ast: 1.348, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.559, ftImpact: 0, to: -2.431 } },
          { name: "Aleksandar Zecevic", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.056 } },
          { name: "Francois Wibaut", min: 19, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.79, zScores: { pts: 0.189, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.329, ftImpact: 0, to: -0.773 } },
          { name: "Brant Byers", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: 0.885 } },
          { name: "Tim Oboh", min: 4, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Thomas Allard", min: 23, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.056 } },
          { name: "Andy Gemao", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Reggie Grodin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Jay Rodgers", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 115,
        players: [
          { name: "David Mirkovic", min: 25, pts: 18, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 1, fta: 4, composite: 3.35, zScores: { pts: 1.462, reb: 1.012, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 1.868, ftImpact: -2.842, to: 0.056 } },
          { name: "Tomislav Ivisic", min: 23, pts: 8, reb: 5, ast: 5, stl: 3, blk: 4, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 9.77, zScores: { pts: 0.047, reb: 0.66, ast: 1.889, stl: 2.282, blk: 4.987, tpm: -0.649, fgImpact: 1.329, ftImpact: 0, to: -0.773 } },
          { name: "Ethan Brown", min: 28, pts: 6, reb: 2, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.235, reb: -0.398, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 0, to: 0.056 } },
          { name: "Lincoln Williams", min: 21, pts: 17, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 6.4, zScores: { pts: 1.32, reb: -0.398, ast: 0.807, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: 2.6, ftImpact: -0.698, to: 0.056 } },
          { name: "Quentin Coleman", min: 27, pts: 24, reb: 7, ast: 4, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 10, fga: 13, ftm: 1, fta: 1, composite: 10.44, zScores: { pts: 2.31, reb: 1.364, ast: 1.348, stl: 2.282, blk: -0.511, tpm: 1.733, fgImpact: 3.139, ftImpact: 0.373, to: -1.602 } },
          { name: "Zavier Zens", min: 20, pts: 3, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.66, reb: 1.012, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -1.773, ftImpact: 0, to: 0.056 } },
          { name: "Landon Davis", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Zvonimir Ivisic", min: 10, pts: 8, reb: 1, ast: 2, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 4.22, zScores: { pts: 0.047, reb: -0.75, ast: 0.266, stl: -0.68, blk: 2.238, tpm: 0.939, fgImpact: 1.271, ftImpact: 0, to: 0.885 } },
          { name: "Jason Jakstys", min: 4, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: -0.04, zScores: { pts: 0.047, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.271, ftImpact: 0.373, to: 0.885 } },
          { name: "Stefan Vaaks", min: 25, pts: 18, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 4.22, zScores: { pts: 1.462, reb: -0.398, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 0.712, ftImpact: 0.048, to: 0.056 } },
          { name: "Blake Fagbemi", min: 4, pts: 0, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -1.084, reb: -1.102, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Quentin McCoy", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Lucas Morillo", min: 7, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.05, zScores: { pts: -0.377, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0.747, to: 0.885 } }
        ]
      }
    },
      {
      id: "401906872",
      line: "Miami Hurricanes 80 @ Texas Longhorns 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 80,
        players: [
          { name: "Malik Reneau", min: 16, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 4, composite: -4.43, zScores: { pts: 0.613, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.654, ftImpact: -4.287, to: 0.056 } },
          { name: "Shelton Henderson", min: 41, pts: 18, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 17, ftm: 3, fta: 5, composite: 0.12, zScores: { pts: 1.462, reb: -0.045, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.695, ftImpact: -1.023, to: -0.773 } },
          { name: "Somto Cyril", min: 26, pts: 8, reb: 7, ast: 2, stl: 2, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 5.05, zScores: { pts: 0.047, reb: 1.364, ast: 0.266, stl: 1.294, blk: 3.612, tpm: -0.649, fgImpact: 0.963, ftImpact: -1.072, to: -0.773 } },
          { name: "Acaden Lewis", min: 35, pts: 8, reb: 4, ast: 5, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: 0.77, zScores: { pts: 0.047, reb: 0.307, ast: 1.889, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.173, ftImpact: -1.397, to: -0.773 } },
          { name: "Dante Allen", min: 39, pts: 8, reb: 4, ast: 7, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: 0.047, reb: 0.307, ast: 2.971, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: 0.747, to: -0.773 } },
          { name: "Caleb Gaskins", min: 16, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.084, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Robert Miller III", min: 14, pts: 6, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.24, zScores: { pts: -0.235, reb: 0.66, ast: -0.815, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.481, ftImpact: 0.747, to: 0.885 } },
          { name: "Nick Dorn", min: 31, pts: 20, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 6, fgm: 6, fga: 9, ftm: 2, fta: 3, composite: 5.84, zScores: { pts: 1.744, reb: -1.102, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 4.115, fgImpact: 1.444, ftImpact: -0.325, to: 0.056 } },
          { name: "Brent Bland", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 85,
        players: [
          { name: "David Punch", min: 40, pts: 20, reb: 11, ast: 4, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 5, fta: 8, composite: 8.4, zScores: { pts: 1.744, reb: 2.774, ast: 1.348, stl: 0.307, blk: 2.238, tpm: 0.145, fgImpact: 1.136, ftImpact: -1.348, to: 0.056 } },
          { name: "Matas Vokietaitis", min: 34, pts: 15, reb: 8, ast: 4, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 8, ftm: 5, fta: 8, composite: 1.48, zScores: { pts: 1.037, reb: 1.717, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 1.02, ftImpact: -1.348, to: -2.431 } },
          { name: "Elyjah Freeman", min: 37, pts: 20, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 12, ftm: 7, fta: 9, composite: 4.92, zScores: { pts: 1.744, reb: 0.307, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -0.444, ftImpact: 0.47, to: 0.056 } },
          { name: "Isaiah Johnson", min: 42, pts: 12, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 14, ftm: 5, fta: 5, composite: -1.21, zScores: { pts: 0.613, reb: -0.75, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -2.756, ftImpact: 1.867, to: 0.056 } },
          { name: "Austin Goosby", min: 38, pts: 8, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 2.84, zScores: { pts: 0.047, reb: -0.045, ast: 0.266, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: -0.193, ftImpact: 0, to: 0.056 } },
          { name: "Marcus Spears Jr.", min: 16, pts: 10, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 8, composite: -1.69, zScores: { pts: 0.33, reb: 1.364, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.193, ftImpact: -2.793, to: 0.885 } },
          { name: "Joe Sterling", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Bo Ogden", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Amari Evans", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401924813",
      line: "Merrimack Warriors 55 @ Michigan State Spartans 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MRMK", name: "Merrimack Warriors", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 83,
        players: [
          { name: "Jordan Scott", min: 27, pts: 20, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 8, ftm: 4, fta: 4, composite: 7.14, zScores: { pts: 1.744, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 2.6, ftImpact: 1.493, to: 0.885 } },
          { name: "Coen Carr", min: 24, pts: 3, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 9, ftm: 1, fta: 1, composite: -2.09, zScores: { pts: -0.66, reb: 0.307, ast: 0.807, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -2.505, ftImpact: 0.373, to: 0.056 } },
          { name: "Anton Bonke", min: 11, pts: 9, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 2.22, zScores: { pts: 0.189, reb: 2.069, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: 1.12, to: 0.056 } },
          { name: "Jasiah Jervis", min: 24, pts: 3, reb: 3, ast: 5, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.07, zScores: { pts: -0.66, reb: -0.045, ast: 1.889, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.698, to: -0.773 } },
          { name: "Jeremy Fears Jr.", min: 29, pts: 10, reb: 0, ast: 6, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 3.16, zScores: { pts: 0.33, reb: -1.102, ast: 2.43, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.193, ftImpact: 0.747, to: -0.773 } },
          { name: "Colin Walton", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Brennan Walton", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Julius Avent", min: 6, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.11, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: -0.698, to: 0.885 } },
          { name: "Cam Ward", min: 17, pts: 4, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.518, reb: 1.012, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: 0, to: -0.773 } },
          { name: "Kaleb Glenn", min: 12, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -3.55, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: -0.325, to: -0.773 } },
          { name: "Ethan Taylor", min: 9, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: -1.602 } },
          { name: "Matthew Watkins", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Carlos Medlock Jr.", min: 19, pts: 17, reb: 1, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 6, fta: 6, composite: 5.6, zScores: { pts: 1.32, reb: -0.75, ast: 0.266, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: 1.386, ftImpact: 2.24, to: -0.773 } },
          { name: "Kur Teng", min: 17, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.235, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401909792",
      line: "Kansas Jayhawks 77 @ UConn Huskies 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 77,
        players: [
          { name: "Trey Kaufman-Renn", min: 28, pts: 9, reb: 8, ast: 5, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: 0.189, reb: 1.717, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.597, ftImpact: 0, to: -1.602 } },
          { name: "Leroy Blyden Jr.", min: 30, pts: 19, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 4.88, zScores: { pts: 1.603, reb: -0.75, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 0.712, ftImpact: 1.12, to: 0.056 } },
          { name: "Taylen Kinney", min: 36, pts: 14, reb: 6, ast: 4, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 12, ftm: 6, fta: 6, composite: 2.99, zScores: { pts: 0.896, reb: 1.012, ast: 1.348, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: -2.024, ftImpact: 2.24, to: -1.602 } },
          { name: "Tyran Stokes", min: 32, pts: 15, reb: 12, ast: 3, stl: 0, blk: 2, to: 5, tpm: 2, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: 3.81, zScores: { pts: 1.037, reb: 3.126, ast: 0.807, stl: -0.68, blk: 2.238, tpm: 0.939, fgImpact: -0.444, ftImpact: 0.048, to: -3.26 } },
          { name: "Tre White", min: 39, pts: 13, reb: 2, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 5, fta: 5, composite: 2.82, zScores: { pts: 0.754, reb: -0.398, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: -0.559, ftImpact: 1.867, to: -0.773 } },
          { name: "Keanu Dawes", min: 19, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.79, zScores: { pts: -0.094, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.271, ftImpact: -0.698, to: 0.056 } },
          { name: "Paul Mbiya", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Christian Reeves", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -5.87, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -1.072, to: 0.056 } },
          { name: "Kohl Rosario", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Trent Perry", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "UConn", name: "UConn Huskies", score: 84,
        players: [
          { name: "Colben Landrew", min: 38, pts: 28, reb: 9, ast: 1, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 10, fga: 16, ftm: 3, fta: 5, composite: 9.85, zScores: { pts: 2.876, reb: 2.069, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 3.321, fgImpact: 2.041, ftImpact: -1.023, to: 0.056 } },
          { name: "Jayden Ross", min: 28, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.13, zScores: { pts: -0.377, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0.747, to: 0.885 } },
          { name: "Na'jai Hines", min: 23, pts: 11, reb: 2, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 5, composite: 2.79, zScores: { pts: 0.472, reb: -0.398, ast: -0.815, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: 0.539, ftImpact: 1.867, to: -0.773 } },
          { name: "Braylon Mullins", min: 34, pts: 14, reb: 4, ast: 2, stl: 2, blk: 3, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 5, fta: 5, composite: 7.21, zScores: { pts: 0.896, reb: 0.307, ast: 0.266, stl: 1.294, blk: 3.612, tpm: 0.145, fgImpact: -1.234, ftImpact: 1.867, to: 0.056 } },
          { name: "Silas Demary Jr.", min: 39, pts: 17, reb: 5, ast: 6, stl: 3, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 16, ftm: 5, fta: 6, composite: 6.61, zScores: { pts: 1.32, reb: 0.66, ast: 2.43, stl: 2.282, blk: 0.863, tpm: 0.939, fgImpact: -1.908, ftImpact: 0.795, to: -0.773 } },
          { name: "Egor Amosov", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Oskar Giltay", min: 12, pts: 5, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: 1.18, zScores: { pts: -0.377, reb: 0.307, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.251, ftImpact: 0.373, to: 0.885 } },
          { name: "Elmir Dzafic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Junior County", min: 16, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.518, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401906765",
      line: "St. John's Red Storm 83 @ Alabama Crimson Tide 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StJon", name: "St. John's Red Storm", score: 83,
        players: [
          { name: "Ruben Prey", min: 28, pts: 3, reb: 11, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.49, zScores: { pts: -0.66, reb: 2.774, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.698, to: 0.056 } },
          { name: "Keyshawn Hall", min: 38, pts: 40, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 12, fga: 20, ftm: 11, fta: 14, composite: 12.23, zScores: { pts: 4.573, reb: 1.717, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: 2.156, ftImpact: 0.892, to: 0.056 } },
          { name: "Quinn Ellis", min: 37, pts: 10, reb: 6, ast: 6, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 0, fta: 2, composite: 2.36, zScores: { pts: 0.33, reb: 1.012, ast: 2.43, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -0.444, ftImpact: -2.143, to: 0.056 } },
          { name: "Tounde Yessoufou", min: 23, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 10, ftm: 1, fta: 2, composite: -3.84, zScores: { pts: -0.235, reb: -0.398, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -2.081, ftImpact: -0.698, to: 0.056 } },
          { name: "Ian Jackson", min: 23, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 5, fta: 6, composite: -4.06, zScores: { pts: -0.377, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -2.563, ftImpact: 0.795, to: 0.056 } },
          { name: "Babacar Sane", min: 15, pts: 14, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.82, zScores: { pts: 0.896, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 1.444, ftImpact: 0, to: 0.885 } },
          { name: "Reed Bailey", min: 16, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -0.86, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.885 } },
          { name: "Lefteris Liotopoulos", min: 13, pts: 3, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.66, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0, to: 0.885 } },
          { name: "Avery Brown", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 90,
        players: [
          { name: "London Jemison", min: 26, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: -0.377, reb: 1.012, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: 0.056 } },
          { name: "Drew Fielder", min: 33, pts: 5, reb: 9, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 3.4, zScores: { pts: -0.377, reb: 2.069, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0.747, to: 0.885 } },
          { name: "Brandon Garrison", min: 20, pts: 10, reb: 6, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 1, composite: 2.44, zScores: { pts: 0.33, reb: 1.012, ast: -0.275, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.654, ftImpact: -1.072, to: 0.885 } },
          { name: "Amari Allen", min: 36, pts: 25, reb: 6, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 14, ftm: 10, fta: 12, composite: 4.6, zScores: { pts: 2.451, reb: 1.012, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.403, ftImpact: 1.59, to: -1.602 } },
          { name: "Aden Holloway", min: 38, pts: 30, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 6, fgm: 9, fga: 20, ftm: 6, fta: 6, composite: 12.08, zScores: { pts: 3.159, reb: 0.307, ast: 0.807, stl: 1.294, blk: -0.511, tpm: 4.115, fgImpact: -0.214, ftImpact: 2.24, to: 0.885 } },
          { name: "Jaxon Richardson", min: 5, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.16, zScores: { pts: -0.942, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -0.698, to: 0.885 } },
          { name: "Qayden Samuels", min: 28, pts: 14, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 4, fta: 5, composite: 0.83, zScores: { pts: 0.896, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.868, ftImpact: 0.422, to: 0.056 } },
          { name: "Cole Cloer", min: 14, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920313",
      line: "Georgia Tech Yellow Jackets 77 @ Florida Gators 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 77,
        players: [
          { name: "Ilja Kurucs", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -7.41, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -2.143, to: -0.773 } },
          { name: "Moustapha Diop", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Victor Valdes", min: 32, pts: 16, reb: 2, ast: 1, stl: 2, blk: 1, to: 6, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: 0.56, zScores: { pts: 1.179, reb: -0.398, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: -0.444, ftImpact: 1.493, to: -4.089 } },
          { name: "Nasir Whitlock", min: 30, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 2.73, zScores: { pts: 1.462, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.502, ftImpact: -0.698, to: 0.056 } },
          { name: "Kaiden Bailey", min: 19, pts: 0, reb: 1, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 0.25, zScores: { pts: -1.084, reb: -0.75, ast: 0.807, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Tylis Jordan", min: 23, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.83, zScores: { pts: 0.189, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: 0.747, to: 0.056 } },
          { name: "Cole Kirouac", min: 14, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.084, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Jackson McVey", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: -1.68, zScores: { pts: -0.235, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 1.493, to: 0.056 } },
          { name: "Colby Garland", min: 30, pts: 21, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 9, ftm: 5, fta: 7, composite: 5.14, zScores: { pts: 1.886, reb: -0.75, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: 2.234, ftImpact: -0.277, to: 0.056 } },
          { name: "Kayden Allen", min: 16, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.71, zScores: { pts: -0.094, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: 0.747, to: -0.773 } }
        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 92,
        players: [
          { name: "Alex Condon", min: 27, pts: 9, reb: 2, ast: 5, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 5, fta: 8, composite: -3.18, zScores: { pts: 0.189, reb: -0.398, ast: 1.889, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.617, ftImpact: -1.348, to: -2.431 } },
          { name: "Thomas Haugh", min: 33, pts: 15, reb: 8, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 14, ftm: 6, fta: 8, composite: 3.5, zScores: { pts: 1.037, reb: 1.717, ast: 0.807, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.966, ftImpact: 0.097, to: 0.885 } },
          { name: "Rueben Chinyelu", min: 25, pts: 5, reb: 12, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 3, composite: 0.97, zScores: { pts: -0.377, reb: 3.126, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: -1.77, to: -1.602 } },
          { name: "Urban Klavzar", min: 23, pts: 18, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 4.17, zScores: { pts: 1.462, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: 1.078, ftImpact: 0.373, to: 0.056 } },
          { name: "Denzel Aberdeen", min: 31, pts: 17, reb: 1, ast: 3, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 3, fta: 3, composite: 7.46, zScores: { pts: 1.32, reb: -0.75, ast: 0.807, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: 1.81, ftImpact: 1.12, to: 0.056 } },
          { name: "Arturas Butajevas", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.056 } },
          { name: "Jones Lay", min: 14, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.69, zScores: { pts: -0.377, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.481, ftImpact: -0.698, to: -0.773 } },
          { name: "Viktor Mikic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Isaiah Brown", min: 17, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 4, composite: -3.18, zScores: { pts: -0.094, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.905, ftImpact: -2.842, to: 0.885 } },
          { name: "AJ Brown", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Alex Lloyd", min: 23, pts: 14, reb: 1, ast: 6, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 4.36, zScores: { pts: 0.896, reb: -0.75, ast: 2.43, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 0.963, ftImpact: -1.397, to: 0.885 } }
        ]
      }
    },
      {
      id: "401917908",
      line: "West Georgia Wolves 59 @ Vanderbilt Commodores 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WGA", name: "West Georgia Wolves", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 109,
        players: [
          { name: "Chandler Bing", min: 22, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 4, fta: 9, composite: -1.66, zScores: { pts: 0.754, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.597, ftImpact: -3.865, to: 0.885 } },
          { name: "Sebastian Williams-Adams", min: 21, pts: 14, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 2.9, zScores: { pts: 0.896, reb: -0.045, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: 1.81, ftImpact: -0.698, to: 0.885 } },
          { name: "Berke Buyuktuncel", min: 19, pts: 7, reb: 4, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -0.43, zScores: { pts: -0.094, reb: 0.307, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.481, ftImpact: -1.397, to: -0.773 } },
          { name: "Ace Glass", min: 18, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: 0.33, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.654, ftImpact: 0, to: -0.773 } },
          { name: "Tyler Tanner", min: 28, pts: 21, reb: 4, ast: 6, stl: 5, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 5, fta: 8, composite: 12.88, zScores: { pts: 1.886, reb: 0.307, ast: 2.43, stl: 4.257, blk: 0.863, tpm: 2.527, fgImpact: 1.078, ftImpact: -1.348, to: 0.885 } },
          { name: "Jackson Sheffield", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Ethan Mgbako", min: 7, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Bangot Dak", min: 18, pts: 8, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.95, zScores: { pts: 0.047, reb: 0.307, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 0.115, ftImpact: 0.747, to: 0.885 } },
          { name: "T.O. Barrett", min: 12, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.094, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.539, ftImpact: 0, to: -0.773 } },
          { name: "Jayden Leverett", min: 17, pts: 6, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.235, reb: 1.012, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.271, ftImpact: 0, to: -0.773 } },
          { name: "Chase Byington", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.51, zScores: { pts: -0.942, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -0.698, to: 0.885 } },
          { name: "Baylor Allen", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Mavrick Hawkins", min: 6, pts: 7, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.52, zScores: { pts: -0.094, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.271, ftImpact: 0, to: 0.885 } },
          { name: "Ant Brown Jr.", min: 21, pts: 11, reb: 2, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 1, composite: 2.82, zScores: { pts: 0.472, reb: -0.398, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.329, ftImpact: -1.072, to: 0.056 } }
        ]
      }
    },
      {
      id: "401909746",
      line: "Tennessee Tech Golden Eagles 101 @ Arizona Wildcats 132 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TNTC", name: "Tennessee Tech Golden Eagles", score: 101,
        players: [

        ]
      },
      home: {
        abbr: "Ariz", name: "Arizona Wildcats", score: 132,
        players: [
          { name: "Ivan Kharchenkov", min: 22, pts: 15, reb: 2, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 6.11, zScores: { pts: 1.037, reb: -0.398, ast: 1.889, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: 2.6, ftImpact: 0, to: 0.056 } },
          { name: "Motiejus Krivas", min: 27, pts: 26, reb: 10, ast: 10, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 8, fga: 11, ftm: 10, fta: 10, composite: 16.6, zScores: { pts: 2.593, reb: 2.421, ast: 4.593, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 2.291, ftImpact: 3.733, to: 0.056 } },
          { name: "Derek Dixon", min: 27, pts: 9, reb: 0, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -0.99, zScores: { pts: 0.189, reb: -1.102, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.983, ftImpact: 0.048, to: -0.773 } },
          { name: "Caleb Holt", min: 29, pts: 40, reb: 4, ast: 2, stl: 3, blk: 0, to: 1, tpm: 7, fgm: 15, fga: 22, ftm: 3, fta: 5, composite: 14.65, zScores: { pts: 4.573, reb: 0.307, ast: 0.266, stl: 2.282, blk: -0.511, tpm: 4.908, fgImpact: 3.793, ftImpact: -1.023, to: 0.056 } },
          { name: "JJ Mandaquit", min: 26, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.93, zScores: { pts: 0.047, reb: 0.66, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.539, ftImpact: 0, to: -0.773 } },
          { name: "Maksim Brnovic", min: 17, pts: 6, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.235, reb: -0.75, ast: 0.807, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.905, ftImpact: 0, to: 0.056 } },
          { name: "Mabil Mawut", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Evan Otten", min: 7, pts: 1, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -1.56, zScores: { pts: -0.942, reb: 0.307, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.698, to: 0.885 } },
          { name: "Ugnius Jarusevicius", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Cameron Holmes", min: 20, pts: 18, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 5.77, zScores: { pts: 1.462, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: 2.6, ftImpact: 0, to: 0.056 } },
          { name: "Bryce James", min: 10, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.094, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.539, ftImpact: 0, to: 0.885 } },
          { name: "Addison Arnold", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401916293",
      line: "UCF Knights 80 @ Indiana Hoosiers 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCF", name: "UCF Knights", score: 80,
        players: [
          { name: "Churchill Abass", min: 20, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.801, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "John Bol", min: 32, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 1, composite: -0.95, zScores: { pts: 0.33, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 1.386, ftImpact: -1.072, to: -0.773 } },
          { name: "Arturo Dean", min: 31, pts: 11, reb: 3, ast: 5, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: 1.8, zScores: { pts: 0.472, reb: -0.045, ast: 1.889, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -0.502, ftImpact: -0.325, to: -1.602 } },
          { name: "Riley Kugel", min: 34, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: 0.896, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.02, ftImpact: 0, to: -0.773 } },
          { name: "Dior Johnson", min: 35, pts: 37, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 5, fgm: 14, fga: 25, ftm: 4, fta: 4, composite: 14.54, zScores: { pts: 4.148, reb: 0.66, ast: 1.348, stl: 1.294, blk: -0.511, tpm: 3.321, fgImpact: 1.905, ftImpact: 1.493, to: 0.885 } },
          { name: "Lewis Walker", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Jason Asemota", min: 8, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -0.801, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Elijah Hulsewe", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Carmelo Pacheco", min: 17, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -1.084, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Mister Dean", min: 11, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.27, zScores: { pts: -0.518, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0.747, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 82,
        players: [
          { name: "Aiden Sherrell", min: 35, pts: 16, reb: 6, ast: 2, stl: 1, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 7.86, zScores: { pts: 1.179, reb: 1.012, ast: 0.266, stl: 0.307, blk: 2.238, tpm: 1.733, fgImpact: 1.02, ftImpact: 0.048, to: 0.056 } },
          { name: "Samet Yigitoglu", min: 19, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 3, composite: -4.86, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.424, ftImpact: -3.215, to: 0.056 } },
          { name: "Markus Burton", min: 28, pts: 15, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 1.42, zScores: { pts: 1.037, reb: -0.398, ast: 1.348, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.346, ftImpact: 0.747, to: -1.602 } },
          { name: "Jaeden Mustaf", min: 31, pts: 11, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 0.82, zScores: { pts: 0.472, reb: 0.66, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.329, ftImpact: 0.747, to: -1.602 } },
          { name: "Darren Harris", min: 33, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 6, fta: 7, composite: 2.34, zScores: { pts: 0.613, reb: 1.012, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -1.349, ftImpact: 1.168, to: 0.885 } },
          { name: "Trevor Manhertz", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.47, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -2.143, to: 0.885 } },
          { name: "Sam Alexis", min: 24, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -0.68, zScores: { pts: -0.094, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: 0.048, to: 0.885 } },
          { name: "Bryce Lindsay", min: 26, pts: 19, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 2.66, zScores: { pts: 1.603, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 0.037, ftImpact: 0.747, to: 0.056 } }
        ]
      }
    },
      {
      id: "401918952",
      line: "Louisville Cardinals 66 @ Kentucky Wildcats 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: 66,
        players: [
          { name: "Flory Bidunga", min: 35, pts: 21, reb: 10, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 10, fga: 14, ftm: 1, fta: 2, composite: 9.72, zScores: { pts: 1.886, reb: 2.421, ast: -0.815, stl: 0.307, blk: 3.612, tpm: -0.649, fgImpact: 2.773, ftImpact: -0.698, to: 0.885 } },
          { name: "Obinna Ekezie Jr.", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Adrian Wooley", min: 36, pts: 14, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 8, fta: 8, composite: 6.51, zScores: { pts: 0.896, reb: 0.66, ast: 1.889, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 2.987, to: -0.773 } },
          { name: "Karter Knox", min: 36, pts: 12, reb: 6, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 14, ftm: 3, fta: 4, composite: -0.31, zScores: { pts: 0.613, reb: 1.012, ast: 0.266, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: -1.966, ftImpact: 0.048, to: -1.602 } },
          { name: "Jackson Shelstad", min: 29, pts: 5, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: 0.29, zScores: { pts: -0.377, reb: -0.045, ast: 1.348, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -2.447, ftImpact: 0, to: 0.885 } },
          { name: "Alvaro Folgueiras", min: 14, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.094, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.271, ftImpact: 0, to: -1.602 } },
          { name: "LJ Wells", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Isaac Ellis", min: 13, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "De'Shayne Montgomery", min: 18, pts: 3, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.66, reb: 0.307, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0, to: -1.602 } }
        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 68,
        players: [
          { name: "Ousmane N'Diaye", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Milan Momcilovic", min: 36, pts: 18, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 6.16, zScores: { pts: 1.462, reb: -0.045, ast: -0.815, stl: 1.294, blk: 0.863, tpm: 2.527, fgImpact: -0.753, ftImpact: 0.747, to: 0.885 } },
          { name: "Malachi Moreno", min: 33, pts: 12, reb: 4, ast: 4, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 8.03, zScores: { pts: 0.613, reb: 0.307, ast: 1.348, stl: -0.68, blk: 4.987, tpm: -0.649, fgImpact: -0.193, ftImpact: 2.24, to: 0.056 } },
          { name: "Alex Wilkins", min: 21, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.041, ftImpact: 0, to: -0.773 } },
          { name: "Zoom Diallo", min: 34, pts: 18, reb: 4, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 12, ftm: 4, fta: 4, composite: 3.29, zScores: { pts: 1.462, reb: 0.307, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 1.136, ftImpact: 1.493, to: -1.602 } },
          { name: "Braydon Hawthorne", min: 17, pts: 0, reb: 3, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: -1.084, reb: -0.045, ast: -0.275, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.885 } },
          { name: "Justin McBride", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Franck Kepnang", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Mason Williams", min: 10, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: -0.773 } },
          { name: "Kam Williams", min: 31, pts: 14, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 3.77, zScores: { pts: 0.896, reb: -0.398, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 1.386, ftImpact: -0.698, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920162",
      line: "Cal State Fullerton Titans 57 @ BYU Cougars 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CSUF", name: "Cal State Fullerton Titans", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: 98,
        players: [
          { name: "Bruce Branch III", min: 27, pts: 14, reb: 7, ast: 4, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 16, ftm: 4, fta: 4, composite: 3.65, zScores: { pts: 0.896, reb: 1.364, ast: 1.348, stl: 1.294, blk: 2.238, tpm: -0.649, fgImpact: -1.908, ftImpact: 1.493, to: -2.431 } },
          { name: "Jake Wahlin", min: 21, pts: 7, reb: 4, ast: 3, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 4.58, zScores: { pts: -0.094, reb: 0.307, ast: 0.807, stl: 2.282, blk: 0.863, tpm: 0.939, fgImpact: 0.115, ftImpact: -0.698, to: 0.056 } },
          { name: "Jaxon Kohler", min: 20, pts: 20, reb: 15, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 14, ftm: 3, fta: 3, composite: 5.32, zScores: { pts: 1.744, reb: 4.183, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.193, ftImpact: 1.12, to: -1.602 } },
          { name: "Tyler Betsey", min: 21, pts: 5, reb: 7, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: -0.377, reb: 1.364, ast: 0.807, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: -0.617, ftImpact: 0, to: 0.885 } },
          { name: "Robert Wright III", min: 29, pts: 23, reb: 3, ast: 3, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 17, ftm: 4, fta: 4, composite: 8.24, zScores: { pts: 2.169, reb: -0.045, ast: 0.807, stl: 3.269, blk: -0.511, tpm: 1.733, fgImpact: 0.095, ftImpact: 1.493, to: -0.773 } },
          { name: "Dovydas Buika", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Brooks Bahr", min: 18, pts: 2, reb: 5, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.47, zScores: { pts: -0.801, reb: 0.66, ast: 1.889, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Dean Rueckert", min: 11, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.377, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.617, ftImpact: 0, to: 0.056 } },
          { name: "Khadim Mboup", min: 18, pts: 12, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 3, fta: 3, composite: 6.01, zScores: { pts: 0.613, reb: 0.66, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 1.695, ftImpact: 1.12, to: 0.885 } },
          { name: "Brody Kozlowski", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.7, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.885 } },
          { name: "Dawson Baker", min: 15, pts: 10, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: -0.58, zScores: { pts: 0.33, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.539, ftImpact: -0.325, to: 0.056 } },
          { name: "Petar Ostojic", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Nate Pickens", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401917986",
      line: "UL Monroe Warhawks 58 @ Ole Miss Rebels 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ULM", name: "UL Monroe Warhawks", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 85,
        players: [
          { name: "Santiago Trouet", min: 20, pts: 8, reb: 7, ast: 3, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 3.02, zScores: { pts: 0.047, reb: 1.364, ast: 0.807, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: -0.193, ftImpact: -1.397, to: 0.885 } },
          { name: "Ilias Kamardine", min: 32, pts: 14, reb: 1, ast: 2, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 6.55, zScores: { pts: 0.896, reb: -0.75, ast: 0.266, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: 2.542, ftImpact: 0, to: 0.885 } },
          { name: "Adam Clark", min: 33, pts: 18, reb: 3, ast: 6, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 8.28, zScores: { pts: 1.462, reb: -0.045, ast: 2.43, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 1.02, ftImpact: 2.24, to: 0.056 } },
          { name: "Corey Stephenson", min: 27, pts: 20, reb: 4, ast: 5, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 10, ftm: 3, fta: 3, composite: 9.34, zScores: { pts: 1.744, reb: 0.307, ast: 1.889, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 1.868, ftImpact: 1.12, to: 0.885 } },
          { name: "Patton Pinkins", min: 26, pts: 2, reb: 3, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: 0.29, zScores: { pts: -0.801, reb: -0.045, ast: 1.889, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -1.773, ftImpact: 0, to: 0.885 } },
          { name: "Daniel Patton", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Christian Brown", min: 9, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: -1.89, zScores: { pts: 0.047, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: -0.325, to: 0.885 } },
          { name: "Dasear Haskins", min: 7, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.084, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Stefan Cicic", min: 1, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Ben Henshall", min: 19, pts: 9, reb: 1, ast: 1, stl: 2, blk: 0, to: 6, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 5, composite: -6.01, zScores: { pts: 0.189, reb: -0.75, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: -1.023, to: -4.089 } },
          { name: "Zach Day", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Jaron Saulsberry", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Yohance Connor", min: 16, pts: 4, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 0.52, zScores: { pts: -0.518, reb: 0.307, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0.747, to: 0.885 } }
        ]
      }
    },
      {
      id: "401921690",
      line: "Missouri Tigers 75 @ Nebraska Cornhuskers 83 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 75,
        players: [
          { name: "Toni Bryant", min: 25, pts: 10, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.99, zScores: { pts: 0.33, reb: -0.045, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.386, ftImpact: 0, to: 0.056 } },
          { name: "Bryson Tiller", min: 24, pts: 10, reb: 9, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 3.32, zScores: { pts: 0.33, reb: 2.069, ast: -0.815, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.23, ftImpact: -0.698, to: 0.885 } },
          { name: "Jason Crowe Jr.", min: 31, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 11, ftm: 4, fta: 7, composite: -4.69, zScores: { pts: 0.189, reb: -0.398, ast: 1.348, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -2.447, ftImpact: -1.722, to: -1.602 } },
          { name: "Jamier Jones", min: 24, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 3, fta: 3, composite: 3.23, zScores: { pts: 0.754, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 2.119, ftImpact: 1.12, to: 0.056 } },
          { name: "Kennard Davis Jr.", min: 20, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -6.46, zScores: { pts: -0.942, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: -0.698, to: 0.056 } },
          { name: "Nicholas Randall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Trent Burns", min: 3, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Aidan Chronister", min: 17, pts: 6, reb: 3, ast: 0, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: -0.617, ftImpact: 0, to: -0.773 } },
          { name: "Cord Stansberry", min: 25, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 1.56, zScores: { pts: 0.754, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 0.597, ftImpact: -0.698, to: 0.056 } },
          { name: "Aaron Rowe", min: 14, pts: 0, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.084, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: -0.773 } },
          { name: "Trent Pierce", min: 21, pts: 13, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 3, composite: 1.11, zScores: { pts: 0.754, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: -0.136, ftImpact: -0.325, to: 0.056 } },
          { name: "Mark Mitchell Jr.", min: 19, pts: 0, reb: 1, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -1.62, zScores: { pts: -1.084, reb: -0.75, ast: 1.889, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: -1.098, ftImpact: -2.143, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 83,
        players: [
          { name: "Braden Frager", min: 39, pts: 22, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 8, fta: 11, composite: 3.8, zScores: { pts: 2.027, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 1.81, ftImpact: -0.228, to: 0.056 } },
          { name: "Sam Orme", min: 36, pts: 6, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.39, zScores: { pts: -0.235, reb: 0.66, ast: 1.348, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: -0.698, to: 0.885 } },
          { name: "Boden Kapke", min: 28, pts: 16, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 12, ftm: 6, fta: 7, composite: 1.85, zScores: { pts: 1.179, reb: 1.717, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.444, ftImpact: 1.168, to: 0.885 } },
          { name: "Pryce Sandfort", min: 41, pts: 20, reb: 3, ast: 3, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 18, ftm: 7, fta: 8, composite: -0.48, zScores: { pts: 1.744, reb: -0.045, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: -2.641, ftImpact: 1.542, to: -2.431 } },
          { name: "Cale Jacobsen", min: 32, pts: 3, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 4, composite: -3.96, zScores: { pts: -0.66, reb: -0.398, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: -2.842, to: -1.602 } },
          { name: "Damon Wilkinson", min: 17, pts: 6, reb: 8, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: -0.235, reb: 1.717, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: 0, to: 0.056 } },
          { name: "Connor Essegian", min: 12, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: 0.885 } },
          { name: "Taj DeGourville", min: 20, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.377, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.115, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401925714",
      line: "Winthrop Eagles 72 @ Utah State Aggies 127 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WIN", name: "Winthrop Eagles", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 127,
        players: [
          { name: "Will Hornseth", min: 23, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.2, zScores: { pts: -0.235, reb: 1.364, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.271, ftImpact: 0, to: 0.056 } },
          { name: "Karson Templin", min: 19, pts: 4, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.518, reb: 0.66, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: 0, to: 0.056 } },
          { name: "Kingston Tosi", min: 27, pts: 27, reb: 6, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 11, fga: 15, ftm: 4, fta: 6, composite: 7.68, zScores: { pts: 2.734, reb: 1.012, ast: -0.815, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 3.197, ftImpact: -0.65, to: 0.885 } },
          { name: "Mason Falslev", min: 27, pts: 39, reb: 4, ast: 8, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 16, fga: 22, ftm: 3, fta: 4, composite: 15.26, zScores: { pts: 4.431, reb: 0.307, ast: 3.512, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: 4.583, ftImpact: 0.048, to: 0.056 } },
          { name: "Dallin Hall", min: 26, pts: 21, reb: 4, ast: 11, stl: 0, blk: 0, to: 0, tpm: 7, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 13.8, zScores: { pts: 1.886, reb: 0.307, ast: 5.134, stl: -0.68, blk: -0.511, tpm: 4.908, fgImpact: 1.868, ftImpact: 0, to: 0.885 } },
          { name: "Connor Turnbull", min: 10, pts: 4, reb: 2, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.62, zScores: { pts: -0.518, reb: -0.398, ast: 0.266, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.481, ftImpact: 0, to: 0.885 } },
          { name: "Sean Felts", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Ace Reiser", min: 11, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.084, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Jordan Boyd", min: 5, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.235, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.481, ftImpact: 0, to: 0.056 } },
          { name: "Brayden Boe", min: 25, pts: 11, reb: 4, ast: 2, stl: 5, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 6.8, zScores: { pts: 0.472, reb: 0.307, ast: 0.266, stl: 4.257, blk: -0.511, tpm: 0.145, fgImpact: 0.23, ftImpact: 0.747, to: 0.885 } },
          { name: "AJ Bates", min: 19, pts: 7, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -0.02, zScores: { pts: -0.094, reb: -0.398, ast: 1.348, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: 0.373, to: 0.056 } }
        ]
      }
    },
      {
      id: "401920897",
      line: "Wisconsin Badgers 52 @ Villanova Wildcats 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 52,
        players: [
          { name: "Will Garlock", min: 19, pts: 2, reb: 9, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: -0.801, reb: 2.069, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "Nolan Winter", min: 27, pts: 8, reb: 4, ast: 1, stl: 2, blk: 2, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: 0.047, reb: 0.307, ast: -0.275, stl: 1.294, blk: 2.238, tpm: 0.939, fgImpact: -0.925, ftImpact: 0, to: -0.773 } },
          { name: "Owen Foxwell", min: 28, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3.16, zScores: { pts: 0.047, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: -0.698, to: -0.773 } },
          { name: "Hayden Jones", min: 32, pts: 6, reb: 8, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -2.44, zScores: { pts: -0.235, reb: 1.717, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: -1.072, to: -2.431 } },
          { name: "Braeden Carrington", min: 31, pts: 17, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 17, ftm: 4, fta: 4, composite: 2.95, zScores: { pts: 1.32, reb: 0.66, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -2.275, ftImpact: 1.493, to: 0.056 } },
          { name: "Victory Onuetu", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "Austin Rapp", min: 15, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } },
          { name: "Trey Autry", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Zach Kinziger", min: 20, pts: 7, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.04, zScores: { pts: -0.094, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: 0, to: 0.885 } },
          { name: "Eian Elmer", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.407, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Vill", name: "Villanova Wildcats", score: 60,
        players: [
          { name: "Devin Royal", min: 30, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 1, composite: -2.71, zScores: { pts: -0.235, reb: 0.307, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.925, ftImpact: -1.072, to: 0.885 } },
          { name: "Kwame Evans Jr.", min: 25, pts: 4, reb: 8, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 4, fta: 4, composite: -0.32, zScores: { pts: -0.518, reb: 1.717, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -2.929, ftImpact: 1.493, to: 0.056 } },
          { name: "Luigi Suigo", min: 34, pts: 16, reb: 7, ast: 4, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 9.49, zScores: { pts: 1.179, reb: 1.364, ast: 1.348, stl: -0.68, blk: 4.987, tpm: -0.649, fgImpact: 1.136, ftImpact: 0.747, to: 0.056 } },
          { name: "Tyler Perkins", min: 37, pts: 19, reb: 7, ast: 3, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 15, ftm: 7, fta: 8, composite: 6.7, zScores: { pts: 1.603, reb: 1.364, ast: 0.807, stl: 3.269, blk: -0.511, tpm: 0.939, fgImpact: -1.542, ftImpact: 1.542, to: -0.773 } },
          { name: "Elijah Crawford", min: 33, pts: 7, reb: 5, ast: 3, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.12, zScores: { pts: -0.094, reb: 0.66, ast: 0.807, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.115, ftImpact: 0.747, to: -2.431 } },
          { name: "Carter Fisk", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Jake Fiegen", min: 32, pts: 8, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: -0.63, zScores: { pts: 0.047, reb: 0.66, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.983, ftImpact: -0.325, to: 0.056 } },
          { name: "Darryl Simmons II", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401909559",
      line: "George Washington Revolutionaries 77 @ Boston College Eagles 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 77,
        players: [
          { name: "Lovro Urbiha", min: 30, pts: 14, reb: 8, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 3, fta: 3, composite: 6.84, zScores: { pts: 0.896, reb: 1.717, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: 1.02, ftImpact: 1.12, to: 0.056 } },
          { name: "Dylan James", min: 31, pts: 13, reb: 9, ast: 3, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 5, fta: 10, composite: 3.97, zScores: { pts: 0.754, reb: 2.069, ast: 0.807, stl: 0.307, blk: 4.987, tpm: -0.649, fgImpact: -0.868, ftImpact: -3.492, to: 0.056 } },
          { name: "Omari Witherspoon", min: 31, pts: 16, reb: 7, ast: 1, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 5, fga: 5, ftm: 5, fta: 6, composite: 5.05, zScores: { pts: 1.179, reb: 1.364, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: 2.119, ftImpact: 0.795, to: -2.431 } },
          { name: "Felix Kossaras", min: 32, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: 0.16, zScores: { pts: 0.33, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: -0.925, ftImpact: -0.698, to: 0.056 } },
          { name: "Jean Aranguren", min: 34, pts: 13, reb: 3, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 7, composite: -1.14, zScores: { pts: 0.754, reb: -0.045, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.23, ftImpact: -0.277, to: -1.602 } },
          { name: "Ryder Frost", min: 13, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.801, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Promis N'Landu", min: 14, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -3.34, zScores: { pts: -0.377, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0.048, to: 0.885 } },
          { name: "Andrew Phillips", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Terrance Arceneaux", min: 6, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.82, zScores: { pts: -0.942, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.698, to: 0.056 } }
        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 74,
        players: [
          { name: "Colby Duggan", min: 34, pts: 16, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 5.26, zScores: { pts: 1.179, reb: 1.717, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 0.712, ftImpact: 0, to: 0.056 } },
          { name: "Luke Hunger", min: 20, pts: 7, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -0.08, zScores: { pts: -0.094, reb: 1.012, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.251, ftImpact: -1.397, to: 0.056 } },
          { name: "Zak Smrekar", min: 36, pts: 10, reb: 1, ast: 6, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 3.74, zScores: { pts: 0.33, reb: -0.75, ast: 2.43, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: -0.136, ftImpact: 0.747, to: -0.773 } },
          { name: "Money Williams", min: 34, pts: 9, reb: 2, ast: 3, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 12, ftm: 2, fta: 4, composite: -2.51, zScores: { pts: 0.189, reb: -0.398, ast: 0.807, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -2.024, ftImpact: -1.397, to: -1.602 } },
          { name: "Armoni Zeigler", min: 37, pts: 14, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 5.1, zScores: { pts: 0.896, reb: 0.307, ast: 0.807, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: -0.81, ftImpact: 0.747, to: 0.056 } },
          { name: "Brandon Benjamin", min: 19, pts: 10, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 2.91, zScores: { pts: 0.33, reb: -0.045, ast: -0.815, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: 0.597, ftImpact: -0.325, to: 0.885 } },
          { name: "Andrija Bukumirovic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Ernest Shelton", min: 11, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.377, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.847, ftImpact: 0, to: 0.885 } },
          { name: "Jacob Furphy", min: 7, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.66, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401909520",
      line: "North Carolina Tar Heels 79 @ Georgetown Hoyas 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 79,
        players: [
          { name: "Maximo Adams", min: 32, pts: 19, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 9, ftm: 1, fta: 4, composite: 3, zScores: { pts: 1.603, reb: 1.717, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 2.234, ftImpact: -2.842, to: -0.773 } },
          { name: "Jarin Stevenson", min: 27, pts: 8, reb: 9, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 3.34, zScores: { pts: 0.047, reb: 2.069, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.173, ftImpact: 0.747, to: 0.056 } },
          { name: "Sayon Keita", min: 14, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Matt Able", min: 30, pts: 13, reb: 3, ast: 9, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 4, fta: 5, composite: 4.99, zScores: { pts: 0.754, reb: -0.045, ast: 4.053, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -0.502, ftImpact: 0.422, to: -1.602 } },
          { name: "Terrence Brown", min: 33, pts: 29, reb: 4, ast: 4, stl: 2, blk: 0, to: 3, tpm: 5, fgm: 11, fga: 22, ftm: 2, fta: 2, composite: 8.55, zScores: { pts: 3.017, reb: 0.307, ast: 1.348, stl: 1.294, blk: -0.511, tpm: 3.321, fgImpact: 0.634, ftImpact: 0.747, to: -1.602 } },
          { name: "Alex Samodurov", min: 16, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.885 } },
          { name: "Cameron Fens", min: 23, pts: 7, reb: 5, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 2.23, zScores: { pts: -0.094, reb: 0.66, ast: -0.815, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: 0.481, ftImpact: 0.048, to: 0.056 } },
          { name: "Jaydon Young", min: 13, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.66, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.056 } },
          { name: "Angelo Brizzi", min: 11, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.084, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 71,
        players: [
          { name: "Josiah Parker", min: 18, pts: 6, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -0.99, zScores: { pts: -0.235, reb: 1.012, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: -1.072, to: 0.885 } },
          { name: "Vince Iwuchukwu", min: 26, pts: 5, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 3, fta: 4, composite: -2.68, zScores: { pts: -0.377, reb: 1.012, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -2.139, ftImpact: 0.048, to: 0.056 } },
          { name: "Kayvaun Mulready", min: 37, pts: 3, reb: 8, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: 2.74, zScores: { pts: -0.66, reb: 1.717, ast: 0.266, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -1.773, ftImpact: 0, to: 0.885 } },
          { name: "Elmarko Jackson", min: 35, pts: 20, reb: 2, ast: 1, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 4.93, zScores: { pts: 1.744, reb: -0.398, ast: -0.275, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: 1.502, ftImpact: 0.422, to: -0.773 } },
          { name: "Jaland Lowe", min: 39, pts: 22, reb: 3, ast: 9, stl: 0, blk: 1, to: 6, tpm: 5, fgm: 8, fga: 19, ftm: 1, fta: 1, composite: 5.18, zScores: { pts: 2.027, reb: -0.045, ast: 4.053, stl: -0.68, blk: 0.863, tpm: 3.321, fgImpact: -0.637, ftImpact: 0.373, to: -4.089 } },
          { name: "Caleb Williams", min: 22, pts: 7, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.094, reb: -0.045, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: 0, to: 0.056 } },
          { name: "Chol Machot", min: 14, pts: 5, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -1.27, zScores: { pts: -0.377, reb: 0.66, ast: -0.815, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.617, ftImpact: -0.698, to: 0.056 } },
          { name: "Gabriel Landeira", min: 9, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920080",
      line: "Old Dominion Monarchs 70 @ George Mason Patriots 79 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "ODU", name: "Old Dominion Monarchs", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 79,
        players: [
          { name: "Michael Marcus Jr.", min: 18, pts: 2, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: -0.801, reb: 1.012, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Efeosa Oliogu-Elabor", min: 37, pts: 20, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 11, ftm: 14, fta: 18, composite: 2.43, zScores: { pts: 1.744, reb: 1.012, ast: 1.348, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.658, ftImpact: 0.94, to: 0.885 } },
          { name: "Makhai Valentine", min: 38, pts: 12, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 8, composite: 1.17, zScores: { pts: 0.613, reb: 1.364, ast: -0.815, stl: 0.307, blk: 0.863, tpm: 0.939, fgImpact: -0.193, ftImpact: -2.793, to: 0.885 } },
          { name: "Baraka Okojie", min: 35, pts: 9, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 5, fta: 6, composite: 0.41, zScores: { pts: 0.189, reb: -0.398, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -1.715, ftImpact: 0.795, to: 0.056 } },
          { name: "Brayden O'Connor", min: 37, pts: 20, reb: 7, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 6, fta: 7, composite: 5.12, zScores: { pts: 1.744, reb: 1.364, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.02, ftImpact: 1.168, to: -0.773 } },
          { name: "Shane Pendergrass", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Elijah Jones", min: 22, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: 0.047, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.193, ftImpact: 0, to: 0.056 } },
          { name: "James Nnaji", min: 20, pts: 6, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 2, composite: 0.97, zScores: { pts: -0.235, reb: -0.045, ast: -0.275, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: 1.271, ftImpact: -2.143, to: 0.885 } },
          { name: "Lilian Marville", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Malik Presley", min: 11, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.12, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.056 } }
        ]
      }
    },
      {
      id: "401920241",
      line: "Dartmouth Big Green 87 @ New Hampshire Wildcats 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 87,
        players: [
          { name: "Patrick Tivnan Jr.", min: 21, pts: 2, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -2.01, zScores: { pts: -0.801, reb: 0.307, ast: -0.815, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: -2.143, to: 0.885 } },
          { name: "Anton Strelnikov", min: 22, pts: 20, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 17, ftm: 1, fta: 1, composite: 1.15, zScores: { pts: 1.744, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.885, ftImpact: 0.373, to: -0.773 } },
          { name: "Cam Hiatt", min: 29, pts: 13, reb: 1, ast: 0, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 5, ftm: 2, fta: 4, composite: 0.03, zScores: { pts: 0.754, reb: -0.75, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 1.329, ftImpact: -1.397, to: -1.602 } },
          { name: "Landon Williams", min: 25, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.08, zScores: { pts: -0.235, reb: -0.045, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.251, ftImpact: 0, to: 0.056 } },
          { name: "Cameron McNamee", min: 31, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 12, ftm: 5, fta: 5, composite: 2.05, zScores: { pts: 1.037, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -1.234, ftImpact: 1.867, to: 0.056 } },
          { name: "Dan Civello", min: 17, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: 0.472, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.329, ftImpact: 0, to: -0.773 } },
          { name: "Acen Jimenez", min: 19, pts: 11, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 9, fta: 9, composite: 3.98, zScores: { pts: 0.472, reb: -0.75, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 3.36, to: 0.885 } },
          { name: "Nikola Abusara", min: 18, pts: 6, reb: 9, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 5.97, zScores: { pts: -0.235, reb: 2.069, ast: 0.266, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: 0.424, ftImpact: 1.493, to: 0.056 } },
          { name: "Ben Brown", min: 18, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.66, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "UNH", name: "New Hampshire Wildcats", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401919813",
      line: "Princeton Tigers 83 @ Long Island University Sharks 84 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: 83,
        players: [
          { name: "Jacob Huggins", min: 19, pts: 6, reb: 4, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 5, composite: 0.8, zScores: { pts: -0.235, reb: 0.307, ast: -0.815, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: 0.847, ftImpact: -2.468, to: 0.885 } },
          { name: "Malik Abdullahi", min: 20, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: 0.047, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.963, ftImpact: 0, to: 0.056 } },
          { name: "Christopher Kirkpatrick", min: 43, pts: 15, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 6, fta: 8, composite: 2.82, zScores: { pts: 1.037, reb: -0.398, ast: 1.348, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -1.234, ftImpact: 0.097, to: 0.056 } },
          { name: "Jack Stanton", min: 41, pts: 16, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 4.98, zScores: { pts: 1.179, reb: 1.364, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: -0.753, ftImpact: 0, to: 0.056 } },
          { name: "Jackson Hicke", min: 38, pts: 34, reb: 8, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 11, fga: 17, ftm: 10, fta: 13, composite: 8.2, zScores: { pts: 3.724, reb: 1.717, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 2.464, ftImpact: 0.518, to: -0.773 } },
          { name: "CJ Happy", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.9, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: -1.602 } },
          { name: "Louis O'Keefe", min: 28, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.72, zScores: { pts: -0.518, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0.747, to: 0.885 } },
          { name: "Peyton Seals", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Landon Clark", min: 29, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -1.084, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "LIU", name: "Long Island University Sharks", score: 84,
        players: [

        ]
      }
    },
      {
      id: "401916309",
      line: "Minnesota Golden Gophers 84 @ SMU Mustangs 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 84,
        players: [
          { name: "Grayson Grove", min: 7, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -1.084, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Jaylen Crocker-Johnson", min: 42, pts: 21, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 13, ftm: 2, fta: 4, composite: 3.44, zScores: { pts: 1.886, reb: -0.045, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 3.321, fgImpact: 0.769, ftImpact: -1.397, to: -1.602 } },
          { name: "Isaac Asuma", min: 20, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.1, zScores: { pts: -0.235, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: 0.747, to: 0.885 } },
          { name: "Cade Tyson", min: 38, pts: 16, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 0.39, zScores: { pts: 1.179, reb: 0.66, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.712, ftImpact: -1.397, to: -0.773 } },
          { name: "Kyan Evans", min: 41, pts: 9, reb: 2, ast: 12, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 5, fta: 5, composite: 5.97, zScores: { pts: 0.189, reb: -0.398, ast: 5.675, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -1.715, ftImpact: 1.867, to: -0.773 } },
          { name: "Nolen Anderson", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Bobby Durkin", min: 17, pts: 6, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.235, reb: -1.102, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.617, ftImpact: 0, to: 0.885 } },
          { name: "Malick Kordel", min: 22, pts: 14, reb: 10, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 2, fta: 3, composite: 5.32, zScores: { pts: 0.896, reb: 2.421, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 2.176, ftImpact: -0.325, to: 0.056 } },
          { name: "Kai Shinholster", min: 35, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 3.12, zScores: { pts: 0.613, reb: 0.307, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.02, ftImpact: 0.373, to: 0.056 } }
        ]
      },
      home: {
        abbr: "SMU", name: "SMU Mustangs", score: 85,
        players: [
          { name: "Jaden Toombs", min: 35, pts: 14, reb: 11, ast: 1, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 4.8, zScores: { pts: 0.896, reb: 2.774, ast: -0.275, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: 1.502, ftImpact: 0, to: -1.602 } },
          { name: "David Terrell Jr.", min: 38, pts: 17, reb: 5, ast: 11, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 6, composite: 5.15, zScores: { pts: 1.32, reb: 0.66, ast: 5.134, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.346, ftImpact: -0.65, to: -1.602 } },
          { name: "Rowan Brumbaugh", min: 35, pts: 10, reb: 4, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 5.75, zScores: { pts: 0.33, reb: 0.307, ast: 1.889, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 1.493, to: 0.885 } },
          { name: "Oziyah Sellers", min: 37, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: 0.189, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: 0.747, to: 0.885 } },
          { name: "Jakub Szumert", min: 24, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.094, reb: -0.75, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.539, ftImpact: 0, to: 0.056 } },
          { name: "Billy White III", min: 19, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.6, zScores: { pts: 0.33, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.963, ftImpact: 0, to: 0.885 } },
          { name: "Johan Munch", min: 10, pts: 1, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.76, zScores: { pts: -0.942, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.698, to: 0.056 } },
          { name: "Nic Codie", min: 20, pts: 12, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 2.66, zScores: { pts: 0.613, reb: -0.75, ast: -0.815, stl: -0.68, blk: 2.238, tpm: 0.145, fgImpact: 0.654, ftImpact: 0.373, to: 0.885 } },
          { name: "Cameron Lomax", min: 7, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.95, zScores: { pts: -0.377, reb: -1.102, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0.747, to: 0.056 } }
        ]
      }
    },
      {
      id: "401925860",
      line: "St. Bonaventure Bonnies 68 @ Temple Owls 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 68,
        players: [
          { name: "Benjamin Bill", min: 30, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 0.29, zScores: { pts: 0.472, reb: 1.012, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.02, ftImpact: -0.698, to: 0.056 } },
          { name: "Zach Philipkoski", min: 36, pts: 13, reb: 12, ast: 4, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 8.37, zScores: { pts: 0.754, reb: 3.126, ast: 1.348, stl: 2.282, blk: 0.863, tpm: 0.145, fgImpact: -0.868, ftImpact: 1.493, to: -0.773 } },
          { name: "Ilia Ermakov", min: 30, pts: 4, reb: 8, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 9, ftm: 4, fta: 6, composite: -5.38, zScores: { pts: -0.518, reb: 1.717, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -3.295, ftImpact: -0.65, to: -1.602 } },
          { name: "Taj Au-Duke", min: 35, pts: 14, reb: 2, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 3, fta: 3, composite: 2.08, zScores: { pts: 0.896, reb: -0.398, ast: 1.348, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.444, ftImpact: 1.12, to: -0.773 } },
          { name: "Ari Fulton", min: 31, pts: 12, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 1.93, zScores: { pts: 0.613, reb: -0.398, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.597, ftImpact: 1.493, to: -0.773 } },
          { name: "Cameron Blankenberg", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Joe Grahovac", min: 13, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: 0.33, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 1.329, ftImpact: 0, to: 0.885 } },
          { name: "Mason Blackwood", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Ryan Heath", min: 10, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -4.71, zScores: { pts: -0.518, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: -1.072, to: 0.885 } },
          { name: "Akbar Waheed III", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: 72,
        players: [
          { name: "Sir Issac Herron", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Deuce Drake", min: 8, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.801, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Gavin Griffiths", min: 29, pts: 11, reb: 8, ast: 3, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: 4.66, zScores: { pts: 0.472, reb: 1.717, ast: 0.807, stl: 1.294, blk: 0.863, tpm: 1.733, fgImpact: -0.136, ftImpact: -2.143, to: 0.056 } },
          { name: "Cam Scott", min: 25, pts: 9, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.09, zScores: { pts: 0.189, reb: -0.398, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 0.173, ftImpact: 0, to: 0.885 } },
          { name: "Derrian Ford", min: 33, pts: 16, reb: 4, ast: 1, stl: 3, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 10, ftm: 9, fta: 10, composite: 1.69, zScores: { pts: 1.179, reb: 0.307, ast: -0.275, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -1.292, ftImpact: 2.288, to: -2.431 } },
          { name: "Edwin Suarez Jr.", min: 24, pts: 9, reb: 6, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 5, fta: 8, composite: -0.35, zScores: { pts: 0.189, reb: 1.012, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.481, ftImpact: -1.348, to: -0.773 } },
          { name: "Baboucarr Njie", min: 14, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.801, reb: 0.307, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Mohamed Keita", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Dallis Dillard", min: 23, pts: 0, reb: 1, ast: 7, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: -1.084, reb: -0.75, ast: 2.971, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: 0.885 } },
          { name: "Jordan Marsh", min: 11, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 6, fta: 6, composite: 0.19, zScores: { pts: 0.613, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.559, ftImpact: 2.24, to: -0.773 } },
          { name: "Dez White", min: 20, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.06, zScores: { pts: 0.189, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 1.733, fgImpact: 0.173, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401925816",
      line: "La Salle Explorers 51 @ Stony Brook Seawolves 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 51,
        players: [
          { name: "Anthony Finkley", min: 27, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.235, reb: -0.398, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 0, to: -1.602 } },
          { name: "Noah Collier", min: 23, pts: 1, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.942, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.698, to: 0.056 } },
          { name: "Jaden Johnson", min: 19, pts: 3, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.66, reb: -0.398, ast: 1.348, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.407, ftImpact: 0, to: 0.885 } },
          { name: "Kam Burton", min: 25, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 4.09, zScores: { pts: 1.037, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: -0.136, ftImpact: 1.12, to: 0.885 } },
          { name: "Rob Dockery", min: 23, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 4, composite: -5.75, zScores: { pts: -0.377, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: -2.842, to: 0.056 } },
          { name: "Francois Nkoy-Eale", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Eunique Rink", min: 7, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Bowyn Beatty", min: 9, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.084, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Vice Zanki", min: 7, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.66, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Breylon Webb", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.1, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -2.143, to: 0.885 } },
          { name: "RJ Smith", min: 9, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -0.801, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0, to: 0.056 } },
          { name: "Jamison Lynam", min: 12, pts: 5, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.21, zScores: { pts: -0.377, reb: -1.102, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: -0.698, to: 0.885 } },
          { name: "Devin Booker", min: 17, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 12, ftm: 1, fta: 1, composite: -4.76, zScores: { pts: -0.235, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -2.814, ftImpact: 0.373, to: 0.885 } },
          { name: "Trey Moss", min: 18, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.377, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "STBK", name: "Stony Brook Seawolves", score: 77,
        players: [

        ]
      }
    },
      {
      id: "401920465",
      line: "Butler Bulldogs 67 @ Providence Friars 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Butl", name: "Butler Bulldogs", score: 67,
        players: [
          { name: "Asim Djulovic", min: 26, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -7.44, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -2.139, ftImpact: 0, to: -2.431 } },
          { name: "Drayton Jones", min: 28, pts: 6, reb: 9, ast: 1, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: 1.55, zScores: { pts: -0.235, reb: 2.069, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -0.251, ftImpact: 0.373, to: -2.431 } },
          { name: "Samu Adler", min: 30, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 5, fta: 8, composite: -4.89, zScores: { pts: 0.189, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: -1.348, to: -0.773 } },
          { name: "Eduardo Klafke", min: 33, pts: 17, reb: 7, ast: 0, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 4.23, zScores: { pts: 1.32, reb: 1.364, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: 1.868, ftImpact: 0.373, to: -1.602 } },
          { name: "Jalen Jackson", min: 4, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Marko Maric", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Treyson Anderson", min: 15, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -6.91, zScores: { pts: -0.942, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: -0.698, to: -0.773 } },
          { name: "Christian Moore", min: 6, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Herly Brutus", min: 11, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -3.63, zScores: { pts: -0.518, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: -2.143, to: 0.885 } },
          { name: "Kevin Ndzie", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.93, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0.747, to: 0.885 } },
          { name: "Baron Walker", min: 13, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.87, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0.747, to: 0.056 } },
          { name: "Jordan Ellerbee", min: 24, pts: 14, reb: 1, ast: 2, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: 0.896, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.02, ftImpact: 0, to: -3.26 } },
          { name: "Ethan McComb", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.93, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0.747, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Prov", name: "Providence Friars", score: 97,
        players: [
          { name: "Arrinten Page", min: 19, pts: 11, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 1.04, zScores: { pts: 0.472, reb: 0.66, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.136, ftImpact: 1.12, to: 0.056 } },
          { name: "Malik Mack", min: 26, pts: 17, reb: 1, ast: 5, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 10, ftm: 3, fta: 4, composite: 1.73, zScores: { pts: 1.32, reb: -0.75, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 1.078, ftImpact: 0.048, to: -1.602 } },
          { name: "Devin Vanterpool", min: 22, pts: 11, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -0.09, zScores: { pts: 0.472, reb: -0.398, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.136, ftImpact: -0.698, to: -0.773 } },
          { name: "Ryan Mela", min: 22, pts: 13, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 4.93, zScores: { pts: 0.754, reb: -0.045, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: 1.386, ftImpact: 0.747, to: 0.056 } },
          { name: "Miles Byrd", min: 21, pts: 1, reb: 1, ast: 1, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.31, zScores: { pts: -0.942, reb: -0.75, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.732, ftImpact: -0.698, to: -2.431 } },
          { name: "Leonardo Marangon", min: 21, pts: 8, reb: 4, ast: 1, stl: 5, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 7.52, zScores: { pts: 0.047, reb: 0.307, ast: -0.275, stl: 4.257, blk: 0.863, tpm: 0.939, fgImpact: -0.251, ftImpact: 0.747, to: 0.885 } },
          { name: "Javon Bardwell", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Jacob Bannarbie", min: 19, pts: 8, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: 0.047, reb: 1.012, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.329, ftImpact: 0, to: 0.056 } },
          { name: "Elijah Saunders", min: 20, pts: 16, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 5.07, zScores: { pts: 1.179, reb: -0.045, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 1.733, fgImpact: 0.288, ftImpact: 1.12, to: 0.885 } },
          { name: "Samson Aletan", min: 5, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.16, zScores: { pts: -0.942, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -0.698, to: 0.885 } },
          { name: "John Jackson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Ryan Sabol", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Gavin Hightower", min: 14, pts: 9, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 5, fta: 5, composite: 4.49, zScores: { pts: 0.189, reb: -0.398, ast: 0.807, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: 1.867, to: 0.056 } }
        ]
      }
    },
      {
      id: "401919011",
      line: "Rhode Island Rams 65 @ Tulane Green Wave 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "URI", name: "Rhode Island Rams", score: 65,
        players: [
          { name: "Nedas Raupelis", min: 18, pts: 4, reb: 12, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 4.47, zScores: { pts: -0.518, reb: 3.126, ast: -0.275, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.424, ftImpact: 0.747, to: 0.056 } },
          { name: "Matas Deniusas", min: 25, pts: 8, reb: 6, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 5, ftm: 5, fta: 6, composite: -0.96, zScores: { pts: 0.047, reb: 1.012, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0.795, to: -2.431 } },
          { name: "Jonah Hinton", min: 35, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 14, ftm: 2, fta: 3, composite: 3.99, zScores: { pts: 1.886, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: 0.403, ftImpact: -0.325, to: -0.773 } },
          { name: "Jason Fontenet II", min: 25, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.047, reb: -0.045, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.905, ftImpact: 0, to: -0.773 } },
          { name: "Dylan Williamson", min: 35, pts: 7, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.094, reb: -0.045, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -2.024, ftImpact: 0, to: -0.773 } },
          { name: "Javon Perry", min: 17, pts: 6, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 2.84, zScores: { pts: -0.235, reb: 1.012, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.424, ftImpact: 1.493, to: 0.885 } },
          { name: "Mouhamed Sow", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Jalen Harper", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -5.68, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: -1.072, to: -0.773 } },
          { name: "Jaen Chatman", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Barrett Loer", min: 8, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.518, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: 0, to: 0.056 } },
          { name: "Jahmere Tripp", min: 23, pts: 7, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 3, fta: 4, composite: -2.89, zScores: { pts: -0.094, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -2.081, ftImpact: 0.048, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 79,
        players: [
          { name: "Joah Chappelle", min: 37, pts: 15, reb: 12, ast: 3, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 6, composite: 7.28, zScores: { pts: 1.037, reb: 3.126, ast: 0.807, stl: 0.307, blk: 3.612, tpm: -0.649, fgImpact: 1.078, ftImpact: -2.095, to: 0.056 } },
          { name: "Ryan Blount", min: 23, pts: 0, reb: 6, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -1.084, reb: 1.012, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -2.563, ftImpact: 0, to: 0.885 } },
          { name: "Krystian Lewis", min: 35, pts: 20, reb: 2, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 17, ftm: 5, fta: 7, composite: 2.42, zScores: { pts: 1.744, reb: -0.398, ast: 1.889, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.695, ftImpact: -0.277, to: -0.773 } },
          { name: "Josiah Moore", min: 33, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 8, fta: 8, composite: 3.82, zScores: { pts: 1.179, reb: -0.045, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.23, ftImpact: 2.987, to: 0.056 } },
          { name: "KJ Greene", min: 37, pts: 2, reb: 2, ast: 1, stl: 3, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -0.22, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 2.282, blk: 2.238, tpm: -0.649, fgImpact: 0.058, ftImpact: -1.072, to: -1.602 } },
          { name: "Carson Schwieger", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "TJ Nadeau", min: 30, pts: 26, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 8.75, zScores: { pts: 2.593, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 4.115, fgImpact: 0.827, ftImpact: 1.493, to: 0.056 } }
        ]
      }
    },
      {
      id: "401925101",
      line: "Texas A&M-Corpus Christi Islanders 62 @ Boise State Broncos 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMCC", name: "Texas A&M-Corpus Christi Islanders", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 94,
        players: [
          { name: "Dovydas Butka", min: 25, pts: 17, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 3.19, zScores: { pts: 1.32, reb: -0.045, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.925, ftImpact: -0.698, to: 0.885 } },
          { name: "Spencer Ahrens", min: 25, pts: 23, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 13, ftm: 4, fta: 4, composite: 4.96, zScores: { pts: 2.169, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.559, ftImpact: 1.493, to: 0.056 } },
          { name: "Aginaldo Neto", min: 28, pts: 9, reb: 5, ast: 5, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 3, composite: 1.03, zScores: { pts: 0.189, reb: 0.66, ast: 1.889, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.963, ftImpact: -3.215, to: -0.773 } },
          { name: "Julian Bowie", min: 19, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: 0.047, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.539, ftImpact: 0, to: -1.602 } },
          { name: "Damari Wheeler-Thomas", min: 28, pts: 13, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 4.69, zScores: { pts: 0.754, reb: -0.045, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.752, ftImpact: 0, to: 0.885 } },
          { name: "Jikany Deang", min: 3, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -0.66, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Kaur Tomann", min: 12, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -2.59, zScores: { pts: -0.377, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0.048, to: 0.056 } },
          { name: "Bhan Buom", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.74, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0.373, to: 0.885 } },
          { name: "Pearson Carmichael", min: 15, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 5, fta: 7, composite: -0.58, zScores: { pts: 0.047, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: -0.277, to: 0.056 } },
          { name: "Ethan Lathan", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Brady Hennig", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Rayzhon Bergersen", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -1.084, reb: -0.398, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Lamar Washington", min: 17, pts: 5, reb: 4, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: -0.73, zScores: { pts: -0.377, reb: 0.307, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 1.12, to: -1.602 } },
          { name: "Ty Rodgers", min: 11, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -1.084, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920205",
      line: "VCU Rams 82 @ Florida Atlantic Owls 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VCU", name: "VCU Rams", score: 82,
        players: [
          { name: "Lazar Djokovic", min: 32, pts: 25, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 9, fga: 14, ftm: 2, fta: 4, composite: 6.88, zScores: { pts: 2.451, reb: 0.307, ast: 1.348, stl: -0.68, blk: -0.511, tpm: 3.321, fgImpact: 1.983, ftImpact: -1.397, to: 0.056 } },
          { name: "Michael Belle", min: 21, pts: 3, reb: 2, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -0.68, zScores: { pts: -0.66, reb: -0.398, ast: -0.275, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: -1.041, ftImpact: -0.698, to: 0.885 } },
          { name: "Nyk Lewis", min: 32, pts: 8, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.43, zScores: { pts: 0.047, reb: -0.75, ast: 0.807, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.963, ftImpact: 0, to: -0.773 } },
          { name: "Blake Harper", min: 26, pts: 20, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 6, fta: 12, composite: -2.24, zScores: { pts: 1.744, reb: -0.045, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 1.868, ftImpact: -4.19, to: 0.056 } },
          { name: "Brandon Jennings", min: 28, pts: 7, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 4, fta: 5, composite: 2.51, zScores: { pts: -0.094, reb: -0.045, ast: 1.348, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0.422, to: 0.885 } },
          { name: "Torey Alston", min: 21, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 6, composite: -3.65, zScores: { pts: -0.235, reb: -0.398, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.65, to: -0.773 } },
          { name: "Jordan Tillery", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Sammy Jackson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Ahmad Nowell", min: 27, pts: 9, reb: 4, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 4.73, zScores: { pts: 0.189, reb: 0.307, ast: 0.266, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: 0.115, ftImpact: 1.493, to: 0.056 } },
          { name: "Tyrell Ward", min: 6, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.518, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 71,
        players: [
          { name: "Josh Harris", min: 38, pts: 16, reb: 8, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 11, ftm: 1, fta: 3, composite: 4.32, zScores: { pts: 1.179, reb: 1.717, ast: -0.275, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: 1.502, ftImpact: -1.77, to: 0.056 } },
          { name: "Tacko Ifaola", min: 19, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -0.36, zScores: { pts: -0.094, reb: -0.398, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: 0.373, to: 0.885 } },
          { name: "Felipe Quinones", min: 35, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.094, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.292, ftImpact: 0, to: -2.431 } },
          { name: "Jelani Hamilton", min: 29, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: -2.51, zScores: { pts: -0.094, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.292, ftImpact: 0.373, to: -0.773 } },
          { name: "Kanaan Carlyle", min: 34, pts: 20, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 13, ftm: 6, fta: 6, composite: 2.14, zScores: { pts: 1.744, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.02, ftImpact: 2.24, to: -1.602 } },
          { name: "David Musis", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Mason Porter-Brown", min: 14, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 5, composite: -2.15, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0.422, to: 0.056 } },
          { name: "Kieran Mullen", min: 21, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: 0.047, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.695, ftImpact: 0, to: -1.602 } },
          { name: "Milhan Charles", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401916321",
      line: "Ohio State Buckeyes 85 @ Notre Dame Fighting Irish 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 85,
        players: [
          { name: "Andrija Jelavic", min: 21, pts: 14, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 4, fta: 6, composite: 1.33, zScores: { pts: 0.896, reb: 0.307, ast: -0.815, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 1.02, ftImpact: -0.65, to: 0.056 } },
          { name: "Amare Bynum", min: 34, pts: 14, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 0.63, zScores: { pts: 0.896, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.288, ftImpact: 0.048, to: 0.056 } },
          { name: "Justin Pippen", min: 35, pts: 15, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 5.27, zScores: { pts: 1.037, reb: 0.66, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 1.078, ftImpact: 1.12, to: 0.885 } },
          { name: "John Mobley Jr.", min: 35, pts: 18, reb: 4, ast: 6, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 13, ftm: 7, fta: 7, composite: 2.52, zScores: { pts: 1.462, reb: 0.307, ast: 2.43, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.81, ftImpact: 2.613, to: -2.431 } },
          { name: "Curtis Givens III", min: 25, pts: 5, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -1.53, zScores: { pts: -0.377, reb: -0.045, ast: -0.815, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: -0.698, to: 0.885 } },
          { name: "Lee Aaliya", min: 17, pts: 11, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 1, composite: 0.67, zScores: { pts: 0.472, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 2.119, ftImpact: 0.373, to: 0.056 } },
          { name: "Anthony Thompson", min: 17, pts: 6, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -0.94, zScores: { pts: -0.235, reb: 0.66, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: -0.325, to: 0.885 } },
          { name: "Josh Ojianwuna", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Jimmie Williams", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "LJ Smith", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 88,
        players: [
          { name: "Brady Koehler", min: 34, pts: 4, reb: 3, ast: 5, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -0.78, zScores: { pts: -0.518, reb: -0.045, ast: 1.889, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -1.773, ftImpact: 0.747, to: -1.602 } },
          { name: "Logan Duncomb", min: 30, pts: 13, reb: 9, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 1.51, zScores: { pts: 0.754, reb: 2.069, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.288, ftImpact: 0.048, to: -1.602 } },
          { name: "Ethan Roberts", min: 22, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.83, zScores: { pts: -0.235, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: -0.698, to: 0.885 } },
          { name: "Braeden Smith", min: 28, pts: 16, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 9, fta: 11, composite: 4.54, zScores: { pts: 1.179, reb: -0.045, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: 0.173, ftImpact: 1.217, to: 0.885 } },
          { name: "Braeden Shrewsberry", min: 36, pts: 31, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 6, fgm: 10, fga: 16, ftm: 5, fta: 6, composite: 12.08, zScores: { pts: 3.3, reb: -0.045, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 4.115, fgImpact: 2.041, ftImpact: 0.795, to: 0.885 } },
          { name: "Bryce Ruglass Dortch", min: 10, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.518, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: 0, to: 0.885 } },
          { name: "Yoro Diallo", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Jonathan Sanderson", min: 14, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -0.094, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.539, ftImpact: 0, to: 0.056 } },
          { name: "Logan Imes", min: 22, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.377, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401906811",
      line: "Oklahoma State Cowboys 75 @ Oklahoma Sooners 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 75,
        players: [
          { name: "Jordan Burks", min: 30, pts: 14, reb: 5, ast: 0, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: -0.03, zScores: { pts: 0.896, reb: 0.66, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.81, ftImpact: 0.747, to: -2.431 } },
          { name: "Julius Halaifonua", min: 17, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 3, composite: -0.81, zScores: { pts: 0.33, reb: 1.012, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.23, ftImpact: -0.325, to: -0.773 } },
          { name: "Anthony Felesi", min: 21, pts: 2, reb: 0, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: -1.602 } },
          { name: "Jacob Walker", min: 34, pts: 15, reb: 4, ast: 7, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 4, fta: 5, composite: 2.01, zScores: { pts: 1.037, reb: 0.307, ast: 2.971, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.078, ftImpact: 0.422, to: -1.602 } },
          { name: "Kashie Natt", min: 37, pts: 7, reb: 7, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 1.9, zScores: { pts: -0.094, reb: 1.364, ast: 0.807, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: -0.698, to: -0.773 } },
          { name: "Latrell Allmond", min: 25, pts: 7, reb: 4, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 2.32, zScores: { pts: -0.094, reb: 0.307, ast: -0.815, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: 0.481, ftImpact: 0.048, to: 0.885 } },
          { name: "Benjamin Ahmed", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -3.07, zScores: { pts: -0.518, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.847, ftImpact: -1.072, to: 0.056 } },
          { name: "Luka Bogavac", min: 21, pts: 12, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: 0.613, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.288, ftImpact: 0, to: 0.056 } },
          { name: "Parker Robinson", min: 8, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.518, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 79,
        players: [
          { name: "Kai Rogers", min: 26, pts: 4, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 4, composite: -6.11, zScores: { pts: -0.518, reb: 0.307, ast: 1.348, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: -4.287, to: -1.602 } },
          { name: "Derrion Reid", min: 33, pts: 19, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 8, ftm: 6, fta: 6, composite: 5.62, zScores: { pts: 1.603, reb: 1.364, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.81, ftImpact: 2.24, to: -1.602 } },
          { name: "Khani Rooths", min: 23, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 4, composite: -4.7, zScores: { pts: -0.377, reb: 1.012, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.983, ftImpact: -2.842, to: -0.773 } },
          { name: "Xzayvier Brown", min: 31, pts: 14, reb: 1, ast: 6, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 3, fta: 3, composite: 5.38, zScores: { pts: 0.896, reb: -0.75, ast: 2.43, stl: 3.269, blk: -0.511, tpm: 0.145, fgImpact: -0.444, ftImpact: 1.12, to: -0.773 } },
          { name: "B.J. Edwards", min: 24, pts: 5, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.377, reb: -0.75, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.983, ftImpact: 0, to: 0.885 } },
          { name: "Gage Mayfield", min: 6, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.518, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: 0, to: 0.056 } },
          { name: "Yaak Yaak", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.26, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: -0.773 } },
          { name: "Dayton Forsythe", min: 17, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 1.5, zScores: { pts: 0.047, reb: -0.75, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.847, ftImpact: 0.747, to: 0.056 } },
          { name: "Pop Isaacs", min: 24, pts: 17, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 2.53, zScores: { pts: 1.32, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: 0.288, ftImpact: 0.048, to: -0.773 } },
          { name: "Tyler Hendricks", min: 12, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.66, reb: -0.75, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401926871",
      line: "UIC Flames 74 @ Milwaukee Panthers 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIC", name: "UIC Flames", score: 74,
        players: [
          { name: "DJ Hudson", min: 30, pts: 8, reb: 9, ast: 4, stl: 2, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 8.74, zScores: { pts: 0.047, reb: 2.069, ast: 1.348, stl: 1.294, blk: 3.612, tpm: -0.649, fgImpact: 0.963, ftImpact: 0, to: 0.056 } },
          { name: "Rashund Washington Jr.", min: 31, pts: 21, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 12, ftm: 0, fta: 1, composite: 4, zScores: { pts: 1.886, reb: 1.012, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 3.321, fgImpact: 1.925, ftImpact: -1.072, to: -1.602 } },
          { name: "Mekhi Lowery", min: 34, pts: 14, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 1, composite: 3.32, zScores: { pts: 0.896, reb: -0.045, ast: 0.266, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 1.868, ftImpact: -1.072, to: 0.885 } },
          { name: "Benny Gealer", min: 35, pts: 17, reb: 5, ast: 9, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 13, ftm: 4, fta: 4, composite: 8.62, zScores: { pts: 1.32, reb: 0.66, ast: 4.053, stl: 2.282, blk: -0.511, tpm: 1.733, fgImpact: -0.81, ftImpact: 1.493, to: -1.602 } },
          { name: "Gabe Cupps", min: 21, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.084, reb: -1.102, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } },
          { name: "Lucas Scroggins", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.056 } },
          { name: "Jayce Nathaniel", min: 20, pts: 0, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.885 } },
          { name: "Ahmad Henderson II", min: 20, pts: 12, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 0.61, zScores: { pts: 0.613, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.654, ftImpact: 0.373, to: 0.056 } }
        ]
      },
      home: {
        abbr: "MILW", name: "Milwaukee Panthers", score: 68,
        players: [

        ]
      }
    },
      {
      id: "401925869",
      line: "Florida A&M Rattlers 64 @ Tulsa Golden Hurricane 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAMU", name: "Florida A&M Rattlers", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 85,
        players: [
          { name: "Macon Emory", min: 12, pts: 5, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.12, zScores: { pts: -0.377, reb: -0.75, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0.747, to: 0.885 } },
          { name: "Chris Loofe", min: 17, pts: 4, reb: 8, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.86, zScores: { pts: -0.518, reb: 1.717, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: 0, to: 0.056 } },
          { name: "Jaylen Lawal", min: 19, pts: 18, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 3.2, zScores: { pts: 1.462, reb: -0.75, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 0.288, ftImpact: 0.795, to: 0.056 } },
          { name: "Myles Rigsby", min: 19, pts: 2, reb: 2, ast: 1, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: -3.26 } },
          { name: "Jeremiah Johnson", min: 16, pts: 16, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 4, ftm: 6, fta: 7, composite: 4.54, zScores: { pts: 1.179, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 1.695, ftImpact: 1.168, to: 0.885 } },
          { name: "Derelle Desire", min: 5, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.13, zScores: { pts: -0.66, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.698, to: 0.885 } },
          { name: "Aleksa Dimitrijevic", min: 17, pts: 3, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.66, reb: 0.66, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Kaleb Banks", min: 20, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.084, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } },
          { name: "Denton Forsythe", min: 22, pts: 3, reb: 6, ast: 6, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: -0.66, reb: 1.012, ast: 2.43, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.885 } },
          { name: "Brent Moss", min: 5, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.518, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: 0, to: 0.885 } },
          { name: "Leon Sifferlin", min: 5, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Carter Benton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Kobi Williams", min: 22, pts: 20, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 5.85, zScores: { pts: 1.744, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 4.115, fgImpact: 1.868, ftImpact: 0, to: 0.885 } },
          { name: "Mike Williams III", min: 18, pts: 7, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.094, reb: -0.045, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: 0.173, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401919740",
      line: "Chicago State Cougars 57 @ Valparaiso Beacons 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 87,
        players: [
          { name: "Carter Hopoi", min: 28, pts: 16, reb: 2, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 4, fta: 6, composite: 1.41, zScores: { pts: 1.179, reb: -0.398, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 1.81, ftImpact: -0.65, to: -0.773 } },
          { name: "JT Pettigrew", min: 18, pts: 11, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 7, composite: -1.4, zScores: { pts: 0.472, reb: -0.398, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.559, ftImpact: -1.722, to: 0.056 } },
          { name: "Terron Garrett", min: 26, pts: 13, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 2.1, zScores: { pts: 0.754, reb: -0.398, ast: -0.815, stl: -0.68, blk: 2.238, tpm: 0.939, fgImpact: -0.868, ftImpact: 0.048, to: 0.885 } },
          { name: "Sader Servilus", min: 24, pts: 14, reb: 9, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 10, fta: 11, composite: 3.03, zScores: { pts: 0.896, reb: 2.069, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: 2.662, to: 0.056 } },
          { name: "Rakim Chaney", min: 30, pts: 5, reb: 4, ast: 8, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 7, composite: -1.85, zScores: { pts: -0.377, reb: 0.307, ast: 3.512, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -1.041, ftImpact: -3.167, to: -1.602 } },
          { name: "Hudson Scroggins", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.93, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.732, ftImpact: 0.747, to: 0.885 } },
          { name: "George Richardson", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Kobe Walker", min: 12, pts: 7, reb: 8, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 1.43, zScores: { pts: -0.094, reb: 1.717, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.905, ftImpact: -0.698, to: 0.885 } },
          { name: "Dylan Moles", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Rajan Roberts", min: 12, pts: 8, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 6, fta: 6, composite: -0.66, zScores: { pts: 0.047, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 2.24, to: 0.056 } },
          { name: "Camden Webster", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Nick Lombardi", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Justus McNair", min: 14, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.084, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Bruno Alocen", min: 19, pts: 11, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 4.72, zScores: { pts: 0.472, reb: 0.66, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 1.329, ftImpact: 0.373, to: 0.885 } }
        ]
      }
    },
      {
      id: "401918061",
      line: "UC Riverside Highlanders 72 @ California Golden Bears 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCR", name: "UC Riverside Highlanders", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "Cal", name: "California Golden Bears", score: 90,
        players: [
          { name: "Jake Wilkins", min: 28, pts: 11, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.62, zScores: { pts: 0.472, reb: -0.75, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 0.597, ftImpact: 0, to: 0.056 } },
          { name: "Sammie Yeanay", min: 20, pts: 8, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.37, zScores: { pts: 0.047, reb: 1.012, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: 0.747, to: 0.885 } },
          { name: "Lee Dort", min: 18, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.23, zScores: { pts: -0.235, reb: 0.66, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: 0.747, to: 0.056 } },
          { name: "Nojus Indrusaitis", min: 32, pts: 24, reb: 2, ast: 7, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 8, fta: 9, composite: 10.44, zScores: { pts: 2.31, reb: -0.398, ast: 2.971, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: 1.868, ftImpact: 1.915, to: 0.056 } },
          { name: "Jordan Ross", min: 32, pts: 17, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 0, fta: 1, composite: 2.89, zScores: { pts: 1.32, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 1.733, fgImpact: 2.234, ftImpact: -1.072, to: 0.056 } },
          { name: "Dominykas Daubaris", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Michael Cooper", min: 29, pts: 12, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: 1.15, zScores: { pts: 0.613, reb: -0.398, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -1.6, ftImpact: 0.747, to: 0.885 } },
          { name: "Semetri Carr", min: 24, pts: 12, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 7, fta: 9, composite: 2.63, zScores: { pts: 0.613, reb: -0.045, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: 0.115, ftImpact: 0.47, to: 0.885 } },
          { name: "Jovani Ruff", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401909701",
      line: "Florida State Seminoles 90 @ Texas A&M Aggies 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FSU", name: "Florida State Seminoles", score: 90,
        players: [
          { name: "Sebastian Rancik", min: 35, pts: 31, reb: 9, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 14, ftm: 12, fta: 13, composite: 8.98, zScores: { pts: 3.3, reb: 2.069, ast: -0.275, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: 1.983, ftImpact: 3.408, to: -2.431 } },
          { name: "Marcis Ponder", min: 14, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 6, composite: -4.3, zScores: { pts: -0.518, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.65, to: -0.773 } },
          { name: "Martay Barnes", min: 24, pts: 16, reb: 1, ast: 5, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 4, composite: -1.08, zScores: { pts: 1.179, reb: -0.75, ast: 1.889, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 0.346, ftImpact: -2.842, to: -2.431 } },
          { name: "Kam Taylor", min: 31, pts: 11, reb: 2, ast: 2, stl: 0, blk: 1, to: 5, tpm: 1, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: -1.98, zScores: { pts: 0.472, reb: -0.398, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.136, ftImpact: 0.747, to: -3.26 } },
          { name: "Brandon Bass Jr.", min: 24, pts: 13, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.49, zScores: { pts: 0.754, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 1.02, ftImpact: 0, to: 0.056 } },
          { name: "Alex Steen", min: 23, pts: 9, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 0.99, zScores: { pts: 0.189, reb: 1.364, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: 0.048, to: 0.056 } },
          { name: "Cooper Schwieger", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } },
          { name: "Elisee Assui", min: 21, pts: 0, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -1.084, reb: -0.045, ast: 0.807, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: -0.773 } },
          { name: "Jasen Lopez", min: 19, pts: 6, reb: 2, ast: 2, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 0, zScores: { pts: -0.235, reb: -0.398, ast: 0.266, stl: 3.269, blk: -0.511, tpm: -0.649, fgImpact: -1.715, ftImpact: 0.747, to: -0.773 } }
        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 95,
        players: [
          { name: "Jalen Shelley", min: 28, pts: 12, reb: 7, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 3.48, zScores: { pts: 0.613, reb: 1.364, ast: 1.348, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.23, ftImpact: -0.65, to: 0.056 } },
          { name: "Cade Phillips", min: 20, pts: 8, reb: 7, ast: 3, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: 2.93, zScores: { pts: 0.047, reb: 1.364, ast: 0.807, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.905, ftImpact: -0.325, to: -0.773 } },
          { name: "Mackenzie Mgbako", min: 28, pts: 18, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 6.88, zScores: { pts: 1.462, reb: 0.66, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -0.02, ftImpact: 1.867, to: 0.885 } },
          { name: "PJ Haggerty", min: 26, pts: 21, reb: 4, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 14, ftm: 7, fta: 9, composite: 2.15, zScores: { pts: 1.886, reb: 0.307, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0.403, ftImpact: 0.47, to: -0.773 } },
          { name: "Jordan Pope", min: 28, pts: 17, reb: 3, ast: 0, stl: 3, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 7.15, zScores: { pts: 1.32, reb: -0.045, ast: -0.815, stl: 2.282, blk: -0.511, tpm: 3.321, fgImpact: 0.712, ftImpact: 0, to: 0.885 } },
          { name: "Josh Irving", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Chris McDermott", min: 5, pts: 0, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Zach Clemence", min: 13, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.801, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: -0.773 } },
          { name: "Neiko Mundey", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.056 } },
          { name: "Tyshawn Archie", min: 12, pts: 10, reb: 3, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.38, zScores: { pts: 0.33, reb: -0.045, ast: -0.275, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: 1.02, ftImpact: 0, to: -0.773 } },
          { name: "Jalen Reece", min: 10, pts: 1, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -4.24, zScores: { pts: -0.942, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -1.098, ftImpact: -0.698, to: 0.885 } },
          { name: "Rylan Griffen", min: 23, pts: 3, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.66, reb: -0.75, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401924915",
      line: "Washington State Cougars 72 @ UNLV Rebels 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 72,
        players: [
          { name: "Mohamed Sankhe", min: 21, pts: 10, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 3, composite: 3.56, zScores: { pts: 0.33, reb: 1.717, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.695, ftImpact: -0.325, to: 0.885 } },
          { name: "Ronnie Harrison", min: 25, pts: 6, reb: 8, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: 0.73, zScores: { pts: -0.235, reb: 1.717, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -1.041, ftImpact: 1.493, to: -1.602 } },
          { name: "Lazerek Houston", min: 37, pts: 8, reb: 3, ast: 7, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 14, ftm: 2, fta: 3, composite: -0.94, zScores: { pts: 0.047, reb: -0.045, ast: 2.971, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -3.546, ftImpact: -0.325, to: -0.773 } },
          { name: "Jaylen Harrell", min: 30, pts: 8, reb: 1, ast: 2, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.79, zScores: { pts: 0.047, reb: -0.75, ast: 0.266, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: -0.925, ftImpact: 0, to: 0.056 } },
          { name: "Jamari Phillips", min: 26, pts: 23, reb: 11, ast: 1, stl: 2, blk: 2, to: 5, tpm: 2, fgm: 9, fga: 16, ftm: 3, fta: 5, composite: 6.11, zScores: { pts: 2.169, reb: 2.774, ast: -0.275, stl: 1.294, blk: 2.238, tpm: 0.939, fgImpact: 1.251, ftImpact: -1.023, to: -3.26 } },
          { name: "Fraser Roxburgh", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Tyler Kropp", min: 19, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -3.32, zScores: { pts: -0.518, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: -1.072, to: 0.885 } },
          { name: "Ladji Dembele", min: 18, pts: 7, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -1.5, zScores: { pts: -0.094, reb: 1.717, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: -0.698, to: 0.056 } },
          { name: "Sebastian Akins", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "RJ Jones", min: 11, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -0.235, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.617, ftImpact: 0, to: 0.056 } },
          { name: "Casey Jones", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: 66,
        players: [
          { name: "Jackson Kiss", min: 11, pts: 0, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 3, composite: -5.07, zScores: { pts: -1.084, reb: -0.398, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -3.215, to: -0.773 } },
          { name: "Tyrin Jones", min: 34, pts: 14, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 3.97, zScores: { pts: 0.896, reb: 1.717, ast: -0.275, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: 1.078, ftImpact: -1.397, to: 0.056 } },
          { name: "Tyler Harris", min: 34, pts: 13, reb: 8, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 6.51, zScores: { pts: 0.754, reb: 1.717, ast: -0.275, stl: -0.68, blk: 2.238, tpm: 0.145, fgImpact: 0.23, ftImpact: 1.493, to: 0.885 } },
          { name: "Cam Miles", min: 23, pts: 9, reb: 0, ast: 5, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 2, zScores: { pts: 0.189, reb: -1.102, ast: 1.889, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -0.502, ftImpact: 0, to: -0.773 } },
          { name: "Sebastian Mack", min: 22, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 3, fta: 5, composite: -4.82, zScores: { pts: 0.472, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.502, ftImpact: -1.023, to: -1.602 } },
          { name: "MJ Thomas", min: 13, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.46, zScores: { pts: -0.518, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: -1.072, to: 0.885 } },
          { name: "Issac Williamson", min: 16, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.407, ftImpact: 0, to: 0.885 } },
          { name: "Dontrez Williams", min: 12, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -1.084, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: -1.602 } },
          { name: "Kota Suttle Jr.", min: 4, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -1.084, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Terrance Ford Jr.", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "AJ Storr", min: 25, pts: 13, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 4.18, zScores: { pts: 0.754, reb: 0.66, ast: 0.266, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.654, ftImpact: 0.048, to: 0.885 } }
        ]
      }
    },
      {
      id: "401926074",
      line: "Indiana State Sycamores 65 @ Oregon Ducks 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 65,
        players: [
          { name: "Alessio Calamita", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Jackson Cooper", min: 31, pts: 5, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -0.61, zScores: { pts: -0.377, reb: 1.364, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: -0.698, to: -0.773 } },
          { name: "Duce Paschal", min: 18, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: 0.047, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.963, ftImpact: 0, to: 0.056 } },
          { name: "Maguire Mitchell", min: 17, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0, to: -0.773 } },
          { name: "Karmani Gregory", min: 34, pts: 26, reb: 2, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 10, fga: 18, ftm: 5, fta: 7, composite: 1, zScores: { pts: 2.593, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.308, ftImpact: -0.277, to: -2.431 } },
          { name: "Kade Speckman", min: 21, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -1.084, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Aleksa Vlajic", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "DeShawn Denson II", min: 15, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.084, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Martin Kaupanger", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.056 } },
          { name: "Meechie White", min: 10, pts: 6, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.17, zScores: { pts: -0.235, reb: -1.102, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 0, to: 0.056 } },
          { name: "Chance Puryear", min: 27, pts: 15, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 4.25, zScores: { pts: 1.037, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: 0.654, ftImpact: 0.373, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 79,
        players: [
          { name: "Dwayne Aristode", min: 31, pts: 7, reb: 4, ast: 2, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: 0.66, zScores: { pts: -0.094, reb: 0.307, ast: 0.266, stl: 2.282, blk: 0.863, tpm: 0.145, fgImpact: -0.193, ftImpact: -2.143, to: -0.773 } },
          { name: "Tajh Ariza", min: 19, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.094, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.173, ftImpact: 0, to: 0.056 } },
          { name: "Andrew Meadow", min: 34, pts: 17, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 6, composite: 2.94, zScores: { pts: 1.32, reb: 0.307, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: 0.712, ftImpact: -0.65, to: 0.056 } },
          { name: "Malique Ewin", min: 29, pts: 24, reb: 15, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 9, fga: 13, ftm: 6, fta: 9, composite: 5.68, zScores: { pts: 2.31, reb: 4.183, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 2.349, ftImpact: -0.975, to: -1.602 } },
          { name: "Fred Payne", min: 33, pts: 19, reb: 5, ast: 6, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 18, ftm: 0, fta: 0, composite: 8.81, zScores: { pts: 1.603, reb: 0.66, ast: 2.43, stl: 2.282, blk: -0.511, tpm: 1.733, fgImpact: -0.271, ftImpact: 0, to: 0.885 } },
          { name: "Seven Spurlock", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.084, reb: -0.398, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Pharaoh Compton", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Sean Stewart", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Wei Lin", min: 11, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.07, zScores: { pts: -0.801, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: -0.773 } },
          { name: "Jerry Easter II", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Tyrone Riley IV", min: 18, pts: 1, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.942, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.83, ftImpact: -0.698, to: 0.885 } }
        ]
      }
    },
      {
      id: "401922287",
      line: "South Carolina Upstate Spartans 62 @ Davidson Wildcats 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UPST", name: "South Carolina Upstate Spartans", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: 69,
        players: [
          { name: "Josh Scovens", min: 34, pts: 16, reb: 4, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 12, ftm: 4, fta: 7, composite: 0.96, zScores: { pts: 1.179, reb: 0.307, ast: -0.275, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: 0.346, ftImpact: -1.722, to: -0.773 } },
          { name: "Jackson Keith", min: 11, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Ian Platteeuw", min: 24, pts: 8, reb: 8, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 1.82, zScores: { pts: 0.047, reb: 1.717, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: -1.397, to: 0.056 } },
          { name: "Sam Brown", min: 29, pts: 13, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 0.79, zScores: { pts: 0.754, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.136, ftImpact: 0.048, to: 0.056 } },
          { name: "Nick Janowski", min: 35, pts: 15, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 8, fta: 8, composite: 3.49, zScores: { pts: 1.037, reb: 1.364, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.925, ftImpact: 2.987, to: 0.885 } },
          { name: "Tom Stoiber", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.53, zScores: { pts: -0.942, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.698, to: 0.885 } },
          { name: "JaQualon Roberts", min: 15, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Eetu Heinonen", min: 18, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.22, zScores: { pts: 0.189, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.329, ftImpact: 0, to: 0.885 } },
          { name: "John Carter Jr.", min: 28, pts: 7, reb: 2, ast: 2, stl: 5, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 1.92, zScores: { pts: -0.094, reb: -0.398, ast: 0.266, stl: 4.257, blk: -0.511, tpm: 0.145, fgImpact: -1.715, ftImpact: 0.747, to: -0.773 } }
        ]
      }
    },
      {
      id: "401920757",
      line: "Youngstown State Penguins 67 @ South Carolina Gamecocks 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "YSU", name: "Youngstown State Penguins", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 76,
        players: [
          { name: "Juan Fernandez", min: 31, pts: 17, reb: 14, ast: 3, stl: 3, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 11, fta: 15, composite: 7.49, zScores: { pts: 1.32, reb: 3.831, ast: 0.807, stl: 2.282, blk: 2.238, tpm: -0.649, fgImpact: -0.559, ftImpact: -0.18, to: -1.602 } },
          { name: "Aleksas Bieliauskas", min: 25, pts: 15, reb: 7, ast: 2, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 6, fta: 6, composite: 7.88, zScores: { pts: 1.037, reb: 1.364, ast: 0.266, stl: 0.307, blk: 2.238, tpm: 0.145, fgImpact: 0.23, ftImpact: 2.24, to: 0.056 } },
          { name: "Camden Heide", min: 21, pts: 8, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -0.42, zScores: { pts: 0.047, reb: 1.364, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.617, ftImpact: 0.048, to: -0.773 } },
          { name: "Kory Mincy", min: 29, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 6, fta: 6, composite: 0.41, zScores: { pts: 0.472, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.983, ftImpact: 2.24, to: -0.773 } },
          { name: "Marcus Johnson", min: 24, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 2, composite: -4.91, zScores: { pts: -0.801, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -2.563, ftImpact: 0.747, to: 0.056 } },
          { name: "Jakub Necas", min: 29, pts: 14, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 6, fta: 8, composite: 2.06, zScores: { pts: 0.896, reb: 1.717, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.502, ftImpact: 0.097, to: 0.056 } },
          { name: "Grant Polk", min: 27, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -0.235, reb: -0.398, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.251, ftImpact: 0, to: 0.056 } },
          { name: "Davion Hannah", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -0.83, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.058, ftImpact: 0.373, to: 0.056 } }
        ]
      }
    },
      {
      id: "401921889",
      line: "Northwestern Wildcats 74 @ Michigan Wolverines 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NW", name: "Northwestern Wildcats", score: 74,
        players: [
          { name: "Okku Federiko", min: 11, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.96, zScores: { pts: -0.377, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: 0.373, to: 0.885 } },
          { name: "Jack Karasinski", min: 31, pts: 8, reb: 10, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 1, composite: 0.17, zScores: { pts: 0.047, reb: 2.421, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -1.292, ftImpact: -1.072, to: 0.056 } },
          { name: "Angelo Ciaravino", min: 34, pts: 12, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 0.94, zScores: { pts: 0.613, reb: -0.045, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: 0.654, ftImpact: -0.698, to: -0.773 } },
          { name: "Jake West", min: 38, pts: 10, reb: 5, ast: 4, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 14, ftm: 0, fta: 2, composite: -3.28, zScores: { pts: 0.33, reb: 0.66, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -1.176, ftImpact: -2.143, to: -2.431 } },
          { name: "LA Pratt", min: 39, pts: 29, reb: 5, ast: 2, stl: 4, blk: 0, to: 1, tpm: 6, fgm: 10, fga: 22, ftm: 3, fta: 3, composite: 11.84, zScores: { pts: 3.017, reb: 0.66, ast: 0.266, stl: 3.269, blk: -0.511, tpm: 4.115, fgImpact: -0.156, ftImpact: 1.12, to: 0.056 } },
          { name: "Colin Smith", min: 22, pts: 8, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.23, zScores: { pts: 0.047, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.617, ftImpact: 0.747, to: -0.773 } },
          { name: "Symon Ghai", min: 14, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.801, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.041, ftImpact: 0, to: 0.885 } },
          { name: "Aleksej Kostic", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Phoenix Gill", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 90,
        players: [
          { name: "Quinn Costello", min: 27, pts: 11, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 4.41, zScores: { pts: 0.472, reb: 1.012, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 1.733, fgImpact: -0.136, ftImpact: 0, to: 0.885 } },
          { name: "J.P. Estrella", min: 24, pts: 16, reb: 9, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 2, composite: 5.37, zScores: { pts: 1.179, reb: 2.069, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 2.6, ftImpact: 0.747, to: 0.056 } },
          { name: "Roddy Gayle Jr.", min: 26, pts: 10, reb: 8, ast: 2, stl: 2, blk: 2, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 4.49, zScores: { pts: 0.33, reb: 1.717, ast: 0.266, stl: 1.294, blk: 2.238, tpm: 0.145, fgImpact: -0.193, ftImpact: 1.12, to: -2.431 } },
          { name: "Trey McKenney", min: 32, pts: 20, reb: 9, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 4.54, zScores: { pts: 1.744, reb: 2.069, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.753, ftImpact: 2.24, to: -0.773 } },
          { name: "Elliot Cadeau", min: 32, pts: 23, reb: 5, ast: 5, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 10, ftm: 8, fta: 12, composite: 7.61, zScores: { pts: 2.169, reb: 0.66, ast: 1.889, stl: 1.294, blk: 0.863, tpm: 1.733, fgImpact: 1.078, ftImpact: -1.3, to: -0.773 } },
          { name: "Jalen Reed", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -2.95, zScores: { pts: -0.801, reb: -0.75, ast: -0.275, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.058, ftImpact: -2.143, to: 0.056 } },
          { name: "Marcus Moller", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Ricky Liburd", min: 20, pts: 3, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.06, zScores: { pts: -0.66, reb: 0.307, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -1.041, ftImpact: -0.698, to: -0.773 } },
          { name: "Joseph Hartman", min: 17, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Kenny Noland", min: 7, pts: 2, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.801, reb: -0.75, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401921068",
      line: "San Francisco Dons 64 @ Fresno State Bulldogs 52 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USF", name: "San Francisco Dons", score: 64,
        players: [
          { name: "Ndewedo Newbury", min: 26, pts: 2, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.801, reb: -0.398, ast: 0.807, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -2.139, ftImpact: 0, to: -1.602 } },
          { name: "Ismaila Diagne", min: 27, pts: 7, reb: 10, ast: 1, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 4, composite: 3.37, zScores: { pts: -0.094, reb: 2.421, ast: -0.275, stl: -0.68, blk: 4.987, tpm: -0.649, fgImpact: 1.271, ftImpact: -2.842, to: -0.773 } },
          { name: "Andrew Hilman", min: 36, pts: 17, reb: 9, ast: 1, stl: 4, blk: 1, to: 2, tpm: 1, fgm: 8, fga: 16, ftm: 0, fta: 1, composite: 6.01, zScores: { pts: 1.32, reb: 2.069, ast: -0.275, stl: 3.269, blk: 0.863, tpm: 0.145, fgImpact: 0.461, ftImpact: -1.072, to: -0.773 } },
          { name: "Dylan Bordon", min: 39, pts: 25, reb: 6, ast: 4, stl: 1, blk: 0, to: 4, tpm: 5, fgm: 6, fga: 15, ftm: 8, fta: 8, composite: 7.73, zScores: { pts: 2.451, reb: 1.012, ast: 1.348, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: -0.753, ftImpact: 2.987, to: -2.431 } },
          { name: "Yoav Vitlem", min: 32, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: 0.56, zScores: { pts: 0.189, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.349, ftImpact: 1.493, to: 0.885 } },
          { name: "Ziga Daneu", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Jaroslavs Pihtovs", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Jaylen Hunter-Coleman", min: 22, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.06, zScores: { pts: -0.518, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.251, ftImpact: 0, to: 0.885 } },
          { name: "Aidan Braccia", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 52,
        players: [
          { name: "Bradey Henige", min: 25, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.33, reb: 1.012, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.02, ftImpact: 0, to: 0.885 } },
          { name: "Roger Fabrega Urpina", min: 40, pts: 10, reb: 3, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: 0.33, reb: -0.045, ast: 1.889, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.502, ftImpact: 0, to: -0.773 } },
          { name: "Brian Amuneke", min: 27, pts: 10, reb: 2, ast: 0, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: -2.22, zScores: { pts: 0.33, reb: -0.398, ast: -0.815, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -1.6, ftImpact: 0.747, to: -1.602 } },
          { name: "Dragos Lungu", min: 33, pts: 9, reb: 8, ast: 4, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 15, ftm: 1, fta: 3, composite: -1.93, zScores: { pts: 0.189, reb: 1.717, ast: 1.348, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -2.332, ftImpact: -1.77, to: -1.602 } },
          { name: "Ross Candelino", min: 40, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -2.69, zScores: { pts: -0.094, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.715, ftImpact: 0.747, to: -0.773 } },
          { name: "Marko Vuckovic", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: -1.602 } },
          { name: "Rylan Parsley", min: 12, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.66, reb: -0.398, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Baye Fall", min: 15, pts: 0, reb: 1, ast: 0, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: 4.987, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "KJ Perry", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401920891",
      line: "Seton Hall Pirates 67 @ Rutgers Scarlet Knights 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 67,
        players: [
          { name: "Devin Williams", min: 18, pts: 8, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: 0.047, reb: 0.66, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.963, ftImpact: 0, to: 0.056 } },
          { name: "Mihailo Petrovic", min: 20, pts: 4, reb: 0, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.518, reb: -1.102, ast: 1.348, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: 0, to: -0.773 } },
          { name: "Roddie Anderson III", min: 31, pts: 4, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.518, reb: 1.364, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -2.081, ftImpact: 0, to: 0.056 } },
          { name: "Elijah Fisher", min: 22, pts: 8, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.18, zScores: { pts: 0.047, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.173, ftImpact: 0.747, to: 0.885 } },
          { name: "Rodney Brown Jr.", min: 32, pts: 17, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 6.3, zScores: { pts: 1.32, reb: 0.307, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: 1.02, ftImpact: -0.325, to: 0.056 } },
          { name: "Terry Copeland Jr.", min: 22, pts: 16, reb: 6, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 7, ftm: 6, fta: 7, composite: 1.03, zScores: { pts: 1.179, reb: 1.012, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.386, ftImpact: 1.168, to: -2.431 } },
          { name: "Mayar Wol", min: 15, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.48, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: -0.698, to: 0.885 } },
          { name: "Kareem Thomas", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.94, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.885 } },
          { name: "Trey Parker", min: 26, pts: 2, reb: 2, ast: 3, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.801, reb: -0.398, ast: 0.807, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: -1.407, ftImpact: 0, to: -1.602 } },
          { name: "Del Jones", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 64,
        players: [
          { name: "Christian Gurdak", min: 31, pts: 12, reb: 12, ast: 0, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 4, fta: 6, composite: 4.27, zScores: { pts: 0.613, reb: 3.126, ast: -0.815, stl: 0.307, blk: 3.612, tpm: -0.649, fgImpact: -0.502, ftImpact: -0.65, to: -0.773 } },
          { name: "Lino Mark", min: 32, pts: 10, reb: 6, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 8, fta: 11, composite: 0.92, zScores: { pts: 0.33, reb: 1.012, ast: 0.266, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -1.041, ftImpact: -0.228, to: 0.056 } },
          { name: "Darin Smith Jr.", min: 25, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -0.66, reb: -1.102, ast: -0.275, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -1.041, ftImpact: 0, to: -0.773 } },
          { name: "Tariq Francis", min: 33, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 16, ftm: 5, fta: 6, composite: 2.82, zScores: { pts: 1.886, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.329, ftImpact: 0.795, to: 0.056 } },
          { name: "Darren Buchanan Jr.", min: 29, pts: 4, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 6, composite: -1.26, zScores: { pts: -0.518, reb: 1.717, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: -0.65, to: 0.056 } },
          { name: "Mervedi Miteo", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0, to: 0.885 } },
          { name: "Dorin Buca", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Diego Garavaglia", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Kaden Powers", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Jamichael Davis", min: 21, pts: 12, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 8, fta: 8, composite: 1.27, zScores: { pts: 0.613, reb: -1.102, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: 2.987, to: 0.885 } },
          { name: "Rasheed Jones", min: 14, pts: 0, reb: 0, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401918079",
      line: "Clemson Tigers 53 @ TCU Horned Frogs 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Clem", name: "Clemson Tigers", score: 53,
        players: [
          { name: "Liutauras Lelevicius", min: 26, pts: 4, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -1.59, zScores: { pts: -0.518, reb: 0.307, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -1.773, ftImpact: -0.698, to: 0.885 } },
          { name: "Chase Thompson", min: 29, pts: 10, reb: 4, ast: 3, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.56, zScores: { pts: 0.33, reb: 0.307, ast: 0.807, stl: 0.307, blk: 2.238, tpm: 0.939, fgImpact: 0.23, ftImpact: 0, to: -1.602 } },
          { name: "David Fuchs", min: 21, pts: 4, reb: 3, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: 1.88, zScores: { pts: -0.518, reb: -0.045, ast: 1.348, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.424, ftImpact: -0.698, to: 0.056 } },
          { name: "Ace Buckner", min: 38, pts: 8, reb: 1, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: -3.1, zScores: { pts: 0.047, reb: -0.75, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.292, ftImpact: -0.698, to: -1.602 } },
          { name: "Cole Certa", min: 35, pts: 17, reb: 3, ast: 0, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 1.37, zScores: { pts: 1.32, reb: -0.045, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -0.753, ftImpact: 0.747, to: -1.602 } },
          { name: "Blake Davidson", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Trent Steinour", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Dylan Faulkner", min: 28, pts: 6, reb: 7, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: -0.235, reb: 1.364, ast: 1.348, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.539, ftImpact: 0, to: 0.056 } },
          { name: "Dallas Thomas", min: 15, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.76, zScores: { pts: -0.518, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.308, ftImpact: 0.373, to: -0.773 } }
        ]
      },
      home: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 69,
        players: [
          { name: "Xavier Edmonds", min: 28, pts: 13, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 0.28, zScores: { pts: 0.754, reb: 1.012, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.02, ftImpact: -1.397, to: -0.773 } },
          { name: "Robbie Avila", min: 25, pts: 16, reb: 7, ast: 0, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 8, ftm: 3, fta: 3, composite: 7.84, zScores: { pts: 1.179, reb: 1.364, ast: -0.815, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: 1.81, ftImpact: 1.12, to: 0.885 } },
          { name: "Tanner Toolson", min: 26, pts: 3, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.39, zScores: { pts: -0.66, reb: -0.045, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.675, ftImpact: -0.698, to: 0.885 } },
          { name: "Brock Harding", min: 34, pts: 5, reb: 3, ast: 12, stl: 3, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.66, zScores: { pts: -0.377, reb: -0.045, ast: 5.675, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: -3.26 } },
          { name: "Micah Robinson", min: 33, pts: 18, reb: 6, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 6.66, zScores: { pts: 1.462, reb: 1.012, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 0.712, ftImpact: 1.493, to: 0.056 } },
          { name: "Ryan Hunt", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "DJ Thomas", min: 23, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.77, zScores: { pts: 0.189, reb: 0.307, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.173, ftImpact: -0.698, to: 0.885 } },
          { name: "Trent Lincoln", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.35, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: -0.773 } },
          { name: "Gavin Sykes", min: 21, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -1.715, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401917569",
      line: "Utah Valley Wolverines 57 @ Pacific Tigers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UVU", name: "Utah Valley Wolverines", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Pacif", name: "Pacific Tigers", score: 77,
        players: [
          { name: "Gavin Ripp", min: 31, pts: 1, reb: 10, ast: 1, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: 2.81, zScores: { pts: -0.942, reb: 2.421, ast: -0.275, stl: 1.294, blk: 2.238, tpm: -0.649, fgImpact: -1.464, ftImpact: -0.698, to: 0.885 } },
          { name: "Jaylen Thompson", min: 14, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -1.084, reb: 0.66, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.056 } },
          { name: "Jaion Pitt", min: 31, pts: 25, reb: 8, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 14, ftm: 2, fta: 2, composite: 8.01, zScores: { pts: 2.451, reb: 1.717, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 2.773, ftImpact: 0.747, to: 0.056 } },
          { name: "Adriel Nyorha", min: 30, pts: 2, reb: 6, ast: 6, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 11, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.801, reb: 1.012, ast: 2.43, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -3.237, ftImpact: 0, to: -1.602 } },
          { name: "CJ Jones", min: 32, pts: 15, reb: 5, ast: 3, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.26, zScores: { pts: 1.037, reb: 0.66, ast: 0.807, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -0.078, ftImpact: 0.747, to: -2.431 } },
          { name: "Jacob McFarland", min: 10, pts: 0, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -1.084, reb: 0.307, ast: -0.815, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Damarion Vann-Kelly", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Po'Boigh King", min: 20, pts: 18, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 5.39, zScores: { pts: 1.462, reb: -0.045, ast: -0.815, stl: 0.307, blk: 0.863, tpm: 1.733, fgImpact: 0.712, ftImpact: 1.12, to: 0.056 } },
          { name: "Dug McDaniel", min: 28, pts: 13, reb: 3, ast: 6, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 5.21, zScores: { pts: 0.754, reb: -0.045, ast: 2.43, stl: 3.269, blk: -0.511, tpm: 0.145, fgImpact: -0.81, ftImpact: 0.747, to: -0.773 } }
        ]
      }
    },
      {
      id: "401909722",
      line: "Mercyhurst Lakers 51 @ Syracuse Orange 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MERC", name: "Mercyhurst Lakers", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: 91,
        players: [
          { name: "Mark Morano", min: 27, pts: 17, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 7, zScores: { pts: 1.32, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 3.321, fgImpact: 1.81, ftImpact: 0, to: 0.885 } },
          { name: "Amarri Monroe", min: 26, pts: 14, reb: 8, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 3, fta: 4, composite: 1.44, zScores: { pts: 0.896, reb: 1.717, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.81, ftImpact: 0.048, to: -1.602 } },
          { name: "Sadiq White Jr.", min: 20, pts: 10, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 0.41, zScores: { pts: 0.33, reb: 0.66, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.963, ftImpact: -1.397, to: 0.056 } },
          { name: "Luke Wilson", min: 18, pts: 13, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 4.62, zScores: { pts: 0.754, reb: 0.307, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 1.752, ftImpact: 1.12, to: 0.885 } },
          { name: "Ryan Moesch", min: 34, pts: 20, reb: 4, ast: 7, stl: 4, blk: 2, to: 3, tpm: 3, fgm: 8, fga: 10, ftm: 1, fta: 1, composite: 13.69, zScores: { pts: 1.744, reb: 0.307, ast: 2.971, stl: 3.269, blk: 2.238, tpm: 1.733, fgImpact: 2.658, ftImpact: 0.373, to: -1.602 } },
          { name: "Francis Folefac", min: 8, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Tasman Goodrick", min: 8, pts: 2, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 1.69, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.885 } },
          { name: "Abdramane Siby", min: 14, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.21, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0.747, to: -0.773 } },
          { name: "Iker Martinez", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Ethan Butler", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Aiden Tobiason", min: 17, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.24, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0.747, to: 0.056 } },
          { name: "Kiyan Anthony", min: 24, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 4, composite: -3.7, zScores: { pts: 0.189, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.539, ftImpact: -1.397, to: -0.773 } }
        ]
      }
    },
      {
      id: "401911245",
      line: "Elon Phoenix 68 @ Richmond Spiders 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ELON", name: "Elon Phoenix", score: 68,
        players: [

        ]
      },
      home: {
        abbr: "Rich", name: "Richmond Spiders", score: 87,
        players: [
          { name: "Jamie Kaiser Jr.", min: 30, pts: 18, reb: 6, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 7, fta: 7, composite: 6.26, zScores: { pts: 1.462, reb: 1.012, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.078, ftImpact: 2.613, to: 0.056 } },
          { name: "Amon Dorries", min: 17, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -0.22, zScores: { pts: 0.189, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.193, ftImpact: 0.747, to: 0.056 } },
          { name: "Aiden Argabright", min: 30, pts: 8, reb: 0, ast: 3, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: 2.97, zScores: { pts: 0.047, reb: -1.102, ast: 0.807, stl: 3.269, blk: -0.511, tpm: 0.145, fgImpact: -0.617, ftImpact: 0.048, to: 0.885 } },
          { name: "Derin Saran", min: 35, pts: 13, reb: 14, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 4.22, zScores: { pts: 0.754, reb: 3.831, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 1.444, ftImpact: -0.698, to: -1.602 } },
          { name: "Dominick Stewart", min: 28, pts: 17, reb: 7, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 13, ftm: 5, fta: 6, composite: 2.26, zScores: { pts: 1.32, reb: 1.364, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.02, ftImpact: 0.795, to: -1.602 } },
          { name: "Chad Cook", min: 16, pts: 11, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: -1.1, zScores: { pts: 0.472, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.752, ftImpact: -0.698, to: 0.056 } },
          { name: "Andrew Ball", min: 14, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Sam Simmons Jr.", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Will Harper III", min: 1, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.518, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.847, ftImpact: 0, to: 0.885 } },
          { name: "Donovan Richardson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Collin Tanner", min: 16, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.377, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401909549",
      line: "Florida International Panthers 73 @ Xavier Musketeers 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FIU", name: "Florida International Panthers", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: 92,
        players: [
          { name: "Filip Borovicanin", min: 28, pts: 12, reb: 8, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 3.94, zScores: { pts: 0.613, reb: 1.717, ast: 0.807, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: 1.444, ftImpact: 0, to: -0.773 } },
          { name: "Jovan Milicevic", min: 30, pts: 20, reb: 7, ast: 3, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 10.61, zScores: { pts: 1.744, reb: 1.364, ast: 0.807, stl: 0.307, blk: 0.863, tpm: 2.527, fgImpact: 1.444, ftImpact: 1.493, to: 0.056 } },
          { name: "Mike Nwoko", min: 30, pts: 17, reb: 8, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 6.1, zScores: { pts: 1.32, reb: 1.717, ast: 1.348, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.136, ftImpact: 0.747, to: 0.885 } },
          { name: "Tru Washington", min: 25, pts: 11, reb: 5, ast: 4, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 7, composite: -1.02, zScores: { pts: 0.472, reb: 0.66, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.925, ftImpact: -0.277, to: -2.431 } },
          { name: "Chance Westry", min: 27, pts: 13, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 2, fta: 4, composite: 2.8, zScores: { pts: 0.754, reb: 1.012, ast: 1.889, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.444, ftImpact: -1.397, to: 0.056 } },
          { name: "Asher Elson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Rolyns Aligbe", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.675, ftImpact: 0, to: 0.056 } },
          { name: "Gabriel Pozzato", min: 12, pts: 3, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -2.2, zScores: { pts: -0.66, reb: 0.66, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0.048, to: 0.885 } },
          { name: "Nikos Chitikoudis", min: 9, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: -0.235, reb: -0.045, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: 0, to: 0.056 } },
          { name: "Ruben Dominguez", min: 20, pts: 3, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.69, zScores: { pts: -0.66, reb: -1.102, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0.373, to: 0.056 } },
          { name: "Kalek House", min: 8, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.377, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401917568",
      line: "Saint Mary's Gaels 91 @ New Mexico Lobos 92 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 91,
        players: [
          { name: "Vangelis Zougris", min: 39, pts: 16, reb: 15, ast: 3, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 4, fta: 5, composite: 12.02, zScores: { pts: 1.179, reb: 4.183, ast: 0.807, stl: -0.68, blk: 6.361, tpm: -0.649, fgImpact: 0.346, ftImpact: 0.422, to: 0.056 } },
          { name: "Salih Altuntas", min: 11, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.235, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.271, ftImpact: 0, to: 0.056 } },
          { name: "Mantas Juzenas", min: 41, pts: 25, reb: 11, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 19, ftm: 5, fta: 6, composite: 7.77, zScores: { pts: 2.451, reb: 2.774, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.152, ftImpact: 0.795, to: 0.056 } },
          { name: "Jeremy Dent-Smith", min: 39, pts: 19, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 12, ftm: 3, fta: 6, composite: 4.56, zScores: { pts: 1.603, reb: 0.307, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 2.527, fgImpact: 0.346, ftImpact: -2.095, to: 0.885 } },
          { name: "Joshua Dent", min: 39, pts: 20, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 13, ftm: 5, fta: 5, composite: 3.6, zScores: { pts: 1.744, reb: -0.75, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.769, ftImpact: 1.867, to: -0.773 } },
          { name: "Thomas Ndong", min: 15, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -3.5, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.048, to: 0.885 } },
          { name: "Kevin Gad", min: 15, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Darius Bivins", min: 26, pts: 2, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 2, composite: -5.61, zScores: { pts: -0.801, reb: 1.012, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.773, ftImpact: -2.143, to: -0.773 } }
        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: 92,
        players: [
          { name: "Federico Grani", min: 11, pts: 4, reb: 2, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 2.84, zScores: { pts: -0.518, reb: -0.398, ast: -0.815, stl: 1.294, blk: 2.238, tpm: -0.649, fgImpact: 0.058, ftImpact: 0.747, to: 0.885 } },
          { name: "Tunde Vahlberg Fasasi", min: 38, pts: 12, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 6, fta: 6, composite: 3.16, zScores: { pts: 0.613, reb: 0.66, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 2.24, to: 0.056 } },
          { name: "Hudson Mayes", min: 32, pts: 18, reb: 12, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 6, fta: 6, composite: 6.2, zScores: { pts: 1.462, reb: 3.126, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.346, ftImpact: 2.24, to: 0.056 } },
          { name: "Uriah Tenette", min: 36, pts: 14, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 3.04, zScores: { pts: 0.896, reb: 0.307, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 1.444, ftImpact: -0.698, to: 0.056 } },
          { name: "Jake Hall", min: 41, pts: 30, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 22, ftm: 13, fta: 14, composite: 3.67, zScores: { pts: 3.159, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.736, ftImpact: 3.782, to: -1.602 } },
          { name: "Fynn Lastring", min: 30, pts: 3, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.66, reb: -0.75, ast: -0.275, stl: -0.68, blk: 2.238, tpm: 0.145, fgImpact: -1.407, ftImpact: 0, to: 0.056 } },
          { name: "Rytis Petraitis", min: 12, pts: 2, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: -0.801, reb: -1.102, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0.747, to: 0.885 } },
          { name: "Dax Hall", min: 21, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.189, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.695, ftImpact: 0, to: 0.885 } },
          { name: "Chris Howell", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.47, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -2.143, to: 0.885 } }
        ]
      }
    },
      {
      id: "401909510",
      line: "DePaul Blue Demons 84 @ Saint Louis Billikens 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 84,
        players: [
          { name: "Theo Pierre-Justin", min: 8, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.66, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.885 } },
          { name: "Magoon Gwath", min: 30, pts: 18, reb: 3, ast: 1, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 5.39, zScores: { pts: 1.462, reb: -0.045, ast: -0.275, stl: 0.307, blk: 2.238, tpm: 0.939, fgImpact: 1.868, ftImpact: -0.325, to: -0.773 } },
          { name: "Ade Popoola", min: 27, pts: 11, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.14, zScores: { pts: 0.472, reb: -0.398, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 0.23, ftImpact: 0, to: 0.056 } },
          { name: "Noah Meeusen", min: 32, pts: 7, reb: 8, ast: 9, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: 3.64, zScores: { pts: -0.094, reb: 1.717, ast: 4.053, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 1.493, to: -2.431 } },
          { name: "Layden Blocker", min: 32, pts: 17, reb: 2, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 10, fta: 11, composite: 4.97, zScores: { pts: 1.32, reb: -0.398, ast: 1.889, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: 0.173, ftImpact: 2.662, to: -1.602 } },
          { name: "Fabian Flores", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.084, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Kahmare Holmes", min: 22, pts: 17, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 4.54, zScores: { pts: 1.32, reb: -0.045, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 1.02, ftImpact: 2.24, to: 0.885 } },
          { name: "Brandon Maclin", min: 22, pts: 5, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.377, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.251, ftImpact: 0, to: 0.885 } },
          { name: "Koree Cotton", min: 17, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -4.23, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.617, ftImpact: -0.698, to: -0.773 } }
        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 86,
        players: [
          { name: "Jax Kerr", min: 24, pts: 3, reb: 6, ast: 4, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: 1.71, zScores: { pts: -0.66, reb: 1.012, ast: 1.348, stl: 1.294, blk: 2.238, tpm: -0.649, fgImpact: -1.407, ftImpact: -0.698, to: -0.773 } },
          { name: "Amari McCottry", min: 23, pts: 13, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -0.71, zScores: { pts: 0.754, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.654, ftImpact: -0.325, to: -1.602 } },
          { name: "Quentin Jones", min: 34, pts: 17, reb: 6, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 6, fta: 6, composite: 4.93, zScores: { pts: 1.32, reb: 1.012, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.288, ftImpact: 2.24, to: -0.773 } },
          { name: "Kellen Thames", min: 28, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 9, ftm: 4, fta: 4, composite: 6.08, zScores: { pts: 1.886, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 3.024, ftImpact: 1.493, to: 0.056 } },
          { name: "Trey Green", min: 30, pts: 14, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.29, zScores: { pts: 0.896, reb: -1.102, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: 1.02, ftImpact: 0, to: 0.885 } },
          { name: "Alon Michaeli", min: 11, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -0.801, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Sheek Pearson", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.74, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0.373, to: 0.885 } },
          { name: "Ishan Sharma", min: 28, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: -1.88, zScores: { pts: 0.33, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 0.173, ftImpact: -1.77, to: 0.056 } },
          { name: "Cam Hutson", min: 18, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.66, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401906797",
      line: "Mississippi State Bulldogs 59 @ Marquette Golden Eagles 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 59,
        players: [
          { name: "Kimani Hamilton", min: 13, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -1.73, zScores: { pts: -0.235, reb: -0.398, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.905, ftImpact: -2.143, to: 0.885 } },
          { name: "ND Okafor", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Tajuan Simpkins", min: 17, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5.8, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.041, ftImpact: 0, to: -2.431 } },
          { name: "King Grace", min: 20, pts: 7, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: -0.094, reb: 1.012, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: -0.559, ftImpact: 0, to: 0.885 } },
          { name: "Josh Hubbard", min: 36, pts: 17, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 18, ftm: 3, fta: 5, composite: -1.27, zScores: { pts: 1.32, reb: 0.307, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -1.851, ftImpact: -1.023, to: 0.056 } },
          { name: "Thomas Bassong", min: 17, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.27, zScores: { pts: 0.047, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 1.329, ftImpact: 0, to: 0.056 } },
          { name: "Kendyl Sanders", min: 18, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.801, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "Tristan Reed", min: 32, pts: 3, reb: 8, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: 0.84, zScores: { pts: -0.66, reb: 1.717, ast: -0.275, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -1.041, ftImpact: -0.698, to: 0.885 } },
          { name: "Willie Burnett III", min: 13, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.041, ftImpact: 0, to: 0.885 } },
          { name: "RJ Johnson", min: 31, pts: 12, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 13, ftm: 0, fta: 3, composite: -1.48, zScores: { pts: 0.613, reb: -0.398, ast: 1.348, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.02, ftImpact: -3.215, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 73,
        players: [
          { name: "Sananda Fru", min: 19, pts: 14, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 3, fta: 3, composite: 3.99, zScores: { pts: 0.896, reb: 0.307, ast: 0.266, stl: -0.68, blk: 0.863, tpm: 0.145, fgImpact: 1.02, ftImpact: 1.12, to: 0.056 } },
          { name: "Royce Parham", min: 34, pts: 12, reb: 13, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 6.1, zScores: { pts: 0.613, reb: 3.479, ast: 1.348, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.868, ftImpact: 1.493, to: 0.885 } },
          { name: "Damarius Owens", min: 17, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -0.518, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.617, ftImpact: 0, to: 0.885 } },
          { name: "Adrien Stevens", min: 17, pts: 1, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.87, zScores: { pts: -0.942, reb: -0.045, ast: -0.815, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: -0.698, to: -0.773 } },
          { name: "Nigel James Jr.", min: 31, pts: 7, reb: 1, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 14, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.094, reb: -0.75, ast: 3.512, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -2.756, ftImpact: 0, to: -0.773 } },
          { name: "Joshua Clark", min: 15, pts: 6, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 1.78, zScores: { pts: -0.235, reb: -0.045, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.424, ftImpact: 1.493, to: 0.056 } },
          { name: "Caedin Hamilton", min: 6, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Alex Egbuonu", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.96, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0.747, to: 0.885 } },
          { name: "Michael Phillips II", min: 11, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.66, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.885 } },
          { name: "Nolan Minessale", min: 27, pts: 19, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 8.8, zScores: { pts: 1.603, reb: 0.66, ast: 1.348, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 1.868, ftImpact: 0.747, to: 0.056 } },
          { name: "Colin Porter", min: 18, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -0.66, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: 0.056 } }
        ]
      }
    },
      {
      id: "401919025",
      line: "UAB Blazers 68 @ Western Kentucky Hilltoppers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAB", name: "UAB Blazers", score: 68,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 12, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: -0.235, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: 0.747, to: 0.885 } },
          { name: "Jeremy Elyzee", min: 22, pts: 6, reb: 6, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 3.06, zScores: { pts: -0.235, reb: 1.012, ast: -0.815, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: 0.847, ftImpact: 0.747, to: -0.773 } },
          { name: "Salim London", min: 30, pts: 12, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 1.55, zScores: { pts: 0.613, reb: 1.364, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.173, ftImpact: 0.795, to: -1.602 } },
          { name: "Justyn Fernandez", min: 32, pts: 13, reb: 6, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.91, zScores: { pts: 0.754, reb: 1.012, ast: 1.889, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.078, ftImpact: 0, to: -0.773 } },
          { name: "Deuce Jones", min: 25, pts: 5, reb: 0, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -5.39, zScores: { pts: -0.377, reb: -1.102, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.773, ftImpact: 0.048, to: -1.602 } },
          { name: "Aleks Alston", min: 23, pts: 5, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: -0.377, reb: -0.398, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.481, ftImpact: 0, to: 0.885 } },
          { name: "Antallah Sandlin-El", min: 18, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: 0.189, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.23, ftImpact: 0, to: 0.885 } },
          { name: "Kaleb Davis", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Matt Mbole", min: 4, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.16, zScores: { pts: -0.942, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -0.698, to: 0.885 } },
          { name: "Elijah Duval", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.54, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: -0.773 } },
          { name: "Korie Corbett", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.29, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.885 } },
          { name: "T.J. Caldwell", min: 12, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.99, zScores: { pts: -0.094, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 1.493, to: 0.885 } }
        ]
      },
      home: {
        abbr: "WKU", name: "Western Kentucky Hilltoppers", score: 89,
        players: [

        ]
      }
    },
      {
      id: "401911191",
      line: "South Florida Bulls 81 @ Dayton Flyers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SoFL", name: "South Florida Bulls", score: 81,
        players: [
          { name: "Garrett Johnson", min: 30, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 4.91, zScores: { pts: 0.754, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 0.963, ftImpact: 0.747, to: 0.885 } },
          { name: "Zayden High", min: 18, pts: 11, reb: 2, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 2.05, zScores: { pts: 0.472, reb: -0.398, ast: -0.275, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: -0.136, ftImpact: 0.048, to: 0.056 } },
          { name: "Chris Davis Jr.", min: 30, pts: 21, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 7.72, zScores: { pts: 1.886, reb: 1.012, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 4.115, fgImpact: 0.712, ftImpact: 1.12, to: 0.885 } },
          { name: "Sonny Wilson", min: 39, pts: 16, reb: 2, ast: 5, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 15, ftm: 4, fta: 6, composite: -3, zScores: { pts: 1.179, reb: -0.398, ast: 1.889, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.753, ftImpact: -0.65, to: -2.431 } },
          { name: "Mike James", min: 34, pts: 9, reb: 7, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 2.58, zScores: { pts: 0.189, reb: 1.364, ast: 0.807, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.193, ftImpact: -1.397, to: 0.885 } },
          { name: "Tiefing Diawara", min: 22, pts: 3, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: 2.08, zScores: { pts: -0.66, reb: 0.66, ast: -0.815, stl: -0.68, blk: 3.612, tpm: -0.649, fgImpact: 0.424, ftImpact: -0.698, to: 0.885 } },
          { name: "Darren Moore", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Andrej Shoshkikj", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.21, zScores: { pts: -0.66, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0.373, to: 0.885 } },
          { name: "Josh Omojafo", min: 17, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.377, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.115, ftImpact: 0, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 77,
        players: [
          { name: "Grant Randall", min: 34, pts: 16, reb: 4, ast: 1, stl: 0, blk: 3, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: 7.04, zScores: { pts: 1.179, reb: 0.307, ast: -0.275, stl: -0.68, blk: 3.612, tpm: 0.939, fgImpact: 0.654, ftImpact: 0.422, to: 0.885 } },
          { name: "Amaël L'Etang", min: 27, pts: 14, reb: 16, ast: 5, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 5, fta: 7, composite: 6.61, zScores: { pts: 0.896, reb: 4.536, ast: 1.889, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -1.966, ftImpact: -0.277, to: -0.773 } },
          { name: "Landen Joseph", min: 34, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 1, fta: 1, composite: -1.19, zScores: { pts: 0.754, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.81, ftImpact: 0.373, to: -0.773 } },
          { name: "Aiden Derkack", min: 30, pts: 8, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -0.42, zScores: { pts: 0.047, reb: -0.045, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: 0.747, to: 0.056 } },
          { name: "Zaide Lowery", min: 33, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 1, fta: 1, composite: 1.24, zScores: { pts: 0.613, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: -0.444, ftImpact: 0.373, to: 0.885 } },
          { name: "Jaiun Simon", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Jalen Haynes", min: 16, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -2.1, zScores: { pts: 0.189, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.23, ftImpact: -0.698, to: 0.885 } },
          { name: "Tristian Ford", min: 20, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.5, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0.747, to: 0.885 } },
          { name: "Travis Perry", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920283",
      line: "Canisius Golden Griffins 67 @ Duquesne Dukes 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAN", name: "Canisius Golden Griffins", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 85,
        players: [
          { name: "Kerem Konan", min: 25, pts: 15, reb: 10, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 3, fta: 6, composite: 2.03, zScores: { pts: 1.037, reb: 2.421, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 2.176, ftImpact: -2.095, to: -0.773 } },
          { name: "Yoav Berman", min: 33, pts: 19, reb: 5, ast: 6, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 8, fga: 10, ftm: 2, fta: 3, composite: 9.93, zScores: { pts: 1.603, reb: 0.66, ast: 2.43, stl: 1.294, blk: 2.238, tpm: 0.145, fgImpact: 2.658, ftImpact: -0.325, to: -0.773 } },
          { name: "Ege Demir", min: 18, pts: 4, reb: 6, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.28, zScores: { pts: -0.518, reb: 1.012, ast: 1.348, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.847, ftImpact: 0, to: 0.056 } },
          { name: "Jackson Williams", min: 23, pts: 10, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: -0.98, zScores: { pts: 0.33, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: 0.422, to: 0.056 } },
          { name: "Jake DiMichele", min: 30, pts: 12, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: 0.45, zScores: { pts: 0.613, reb: 0.66, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.597, ftImpact: -1.397, to: 0.056 } },
          { name: "Dimitrios Ntapsis", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Chaim Galbut", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Zoje Owinje", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.801, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Frederik Jellum", min: 12, pts: 8, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: 0.047, reb: -1.102, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 0.539, ftImpact: 0, to: 0.885 } },
          { name: "Stephen Olowoniyi", min: 20, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -0.377, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: -0.698, to: 0.056 } },
          { name: "Izaiah Pasha", min: 16, pts: 4, reb: 1, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.518, reb: -0.75, ast: 0.807, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.115, ftImpact: 0, to: 0.885 } },
          { name: "Brandon Hall", min: 12, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 3, composite: -2.44, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 1.12, to: 0.885 } },
          { name: "Josh Smith", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -5.61, zScores: { pts: -0.942, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: -0.698, to: 0.885 } },
          { name: "Ethan Anish", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401924747",
      line: "Yale Bulldogs 51 @ UC Santa Barbara Gauchos 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Yale", name: "Yale Bulldogs", score: 51,
        players: [
          { name: "Daniel Ogunyemi", min: 25, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.69, zScores: { pts: -0.801, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0.747, to: 0.056 } },
          { name: "Jack Sullivan", min: 18, pts: 0, reb: 4, ast: 1, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: -1.084, reb: 0.307, ast: -0.275, stl: 2.282, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Riley Fox", min: 32, pts: 18, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: 1.462, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.461, ftImpact: 0, to: -1.602 } },
          { name: "Jordan Brathwaite", min: 33, pts: 13, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: -0.1, zScores: { pts: 0.754, reb: -0.045, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.654, ftImpact: 0.373, to: -0.773 } },
          { name: "Trevor Mullin", min: 31, pts: 12, reb: 2, ast: 3, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.59, zScores: { pts: 0.613, reb: -0.398, ast: 0.807, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.078, ftImpact: 0, to: -3.26 } },
          { name: "Connor May", min: 23, pts: 0, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.084, reb: -0.045, ast: 0.266, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -2.563, ftImpact: 0, to: 0.056 } },
          { name: "Brady Wooley", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -1.084, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Jonas Oware", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.056 } },
          { name: "Courtney Wallace", min: 26, pts: 6, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -1.97, zScores: { pts: -0.235, reb: 0.307, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.715, ftImpact: 0.747, to: 0.056 } },
          { name: "Jeannot Basima", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.084, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      },
      home: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 60,
        players: [
          { name: "Eric Dibami", min: 22, pts: 5, reb: 5, ast: 0, stl: 4, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: 0.74, zScores: { pts: -0.377, reb: 0.66, ast: -0.815, stl: 3.269, blk: 0.863, tpm: -0.649, fgImpact: -0.983, ftImpact: 0.373, to: -1.602 } },
          { name: "Marvin McGhee IV", min: 24, pts: 9, reb: 6, ast: 1, stl: 1, blk: 1, to: 5, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.38, zScores: { pts: 0.189, reb: 1.012, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 1.733, fgImpact: -0.193, ftImpact: 0, to: -3.26 } },
          { name: "CJ Shaw", min: 37, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 6, composite: -3.84, zScores: { pts: -0.094, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: -2.095, to: 0.056 } },
          { name: "Miro Little", min: 30, pts: 6, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -2.03, zScores: { pts: -0.235, reb: 0.307, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0.048, to: -1.602 } },
          { name: "Aidan Mahaney", min: 35, pts: 18, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 5, fta: 6, composite: 3.66, zScores: { pts: 1.462, reb: -1.102, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 1.733, fgImpact: 0.654, ftImpact: 0.795, to: 0.056 } },
          { name: "Michael Simcoe", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 3, composite: -3.09, zScores: { pts: -0.518, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.325, to: 0.056 } },
          { name: "Antonio Chol", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Koat Keat Tong", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.52, zScores: { pts: -0.518, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0.747, to: 0.885 } },
          { name: "Luke Zuffelato", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "RJ Smith", min: 22, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: -0.96, zScores: { pts: -0.094, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.115, ftImpact: 1.12, to: 0.056 } }
        ]
      }
    },
      {
      id: "401921178",
      line: "IU Indianapolis Jaguars 66 @ Loyola Chicago Ramblers 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IUIN", name: "IU Indianapolis Jaguars", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 69,
        players: [
          { name: "Jason Schofield", min: 26, pts: 7, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 4, composite: -4.18, zScores: { pts: -0.094, reb: 1.012, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: -2.842, to: 0.056 } },
          { name: "Guillaume Grotzinger", min: 33, pts: 18, reb: 2, ast: 2, stl: 3, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 8.01, zScores: { pts: 1.462, reb: -0.398, ast: 0.266, stl: 2.282, blk: -0.511, tpm: 2.527, fgImpact: 1.502, ftImpact: 0, to: 0.885 } },
          { name: "Dayan Nessah", min: 25, pts: 7, reb: 11, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 7, composite: -5.03, zScores: { pts: -0.094, reb: 2.774, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.115, ftImpact: -4.612, to: -2.431 } },
          { name: "Jayden Dawson", min: 29, pts: 10, reb: 3, ast: 0, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 12, ftm: 1, fta: 2, composite: -2.34, zScores: { pts: 0.33, reb: -0.045, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -2.024, ftImpact: -0.698, to: -1.602 } },
          { name: "Ryan Agarwal", min: 12, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -2.79, zScores: { pts: -0.801, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0.747, to: 0.885 } },
          { name: "Elias Rapieque", min: 20, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 6, composite: -2.95, zScores: { pts: -0.235, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: -0.65, to: 0.056 } },
          { name: "Xavier Amos", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -0.801, reb: -0.045, ast: -0.275, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Malick Diallo", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Dayton Williams", min: 9, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.69, zScores: { pts: -0.518, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0.747, to: 0.885 } },
          { name: "Chris Jeffrey", min: 29, pts: 13, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 4.56, zScores: { pts: 0.754, reb: 0.307, ast: 0.807, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 1.386, ftImpact: -0.698, to: 0.885 } }
        ]
      }
    },
      {
      id: "401920957",
      line: "Southern Illinois Salukis 99 @ Little Rock Trojans 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 99,
        players: [
          { name: "Max Pikaar", min: 32, pts: 10, reb: 5, ast: 1, stl: 1, blk: 3, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 6.96, zScores: { pts: 0.33, reb: 0.66, ast: -0.275, stl: 0.307, blk: 3.612, tpm: 0.939, fgImpact: 1.329, ftImpact: 0, to: 0.056 } },
          { name: "Jaheem Webber", min: 17, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "Jeremiah Jackson", min: 26, pts: 11, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.22, zScores: { pts: 0.472, reb: -1.102, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: 0.173, ftImpact: 0.747, to: -0.773 } },
          { name: "Jalen Haynes", min: 33, pts: 34, reb: 9, ast: 4, stl: 0, blk: 1, to: 4, tpm: 7, fgm: 10, fga: 19, ftm: 7, fta: 9, composite: 11.21, zScores: { pts: 3.724, reb: 2.069, ast: 1.348, stl: -0.68, blk: 0.863, tpm: 4.908, fgImpact: 0.942, ftImpact: 0.47, to: -2.431 } },
          { name: "Damien Mayo Jr.", min: 20, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: 0.047, reb: -0.045, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.502, ftImpact: 0, to: 0.056 } },
          { name: "Prince Aligbe", min: 23, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.08, zScores: { pts: -0.377, reb: 1.364, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: -0.698, to: 0.885 } },
          { name: "Luke Susko", min: 18, pts: 11, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 3.63, zScores: { pts: 0.472, reb: 0.307, ast: -0.815, stl: -0.68, blk: 0.863, tpm: 0.939, fgImpact: 0.539, ftImpact: 1.12, to: 0.885 } },
          { name: "Caden Hawkins", min: 8, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.084, reb: -1.102, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Brock McClure", min: 23, pts: 18, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 5.43, zScores: { pts: 1.462, reb: -0.045, ast: -0.815, stl: 0.307, blk: 0.863, tpm: 1.733, fgImpact: 1.502, ftImpact: 0.373, to: 0.056 } }
        ]
      },
      home: {
        abbr: "LR", name: "Little Rock Trojans", score: 93,
        players: [

        ]
      }
    },
      {
      id: "401917567",
      line: "Puget Sound Loggers 48 @ Seattle U Redhawks 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PUG", name: "Puget Sound Loggers", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 85,
        players: [
          { name: "Ray Adams", min: 31, pts: 9, reb: 12, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 1, composite: 2.84, zScores: { pts: 0.189, reb: 3.126, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: -0.502, ftImpact: -1.072, to: 0.056 } },
          { name: "Halvine Dzellat", min: 9, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.53, zScores: { pts: -0.377, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: -0.698, to: 0.056 } },
          { name: "Jaden Bailes", min: 29, pts: 13, reb: 2, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 7, composite: -2.56, zScores: { pts: 0.754, reb: -0.398, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.136, ftImpact: -3.167, to: -1.602 } },
          { name: "Tyler Boston", min: 11, pts: 6, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.235, reb: -1.102, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: 0, to: 0.056 } },
          { name: "Kaden Hansen", min: 19, pts: 0, reb: 0, ast: 0, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.95, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: -1.602 } },
          { name: "Yuto Kawashima", min: 20, pts: 9, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -0.28, zScores: { pts: 0.189, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.173, ftImpact: -0.325, to: 0.885 } },
          { name: "Tomas Thrastarson", min: 16, pts: 16, reb: 4, ast: 1, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 5, fta: 6, composite: 6.3, zScores: { pts: 1.179, reb: 0.307, ast: -0.275, stl: 1.294, blk: 2.238, tpm: 0.145, fgImpact: 1.386, ftImpact: 0.795, to: -0.773 } },
          { name: "Ladji Coulibaly", min: 18, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -1.54, zScores: { pts: -0.235, reb: 1.364, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.173, ftImpact: -1.072, to: 0.885 } },
          { name: "Amare Larane", min: 11, pts: 7, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.92, zScores: { pts: -0.094, reb: 0.307, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.905, ftImpact: 0, to: 0.056 } },
          { name: "Shaun Stinson", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -1.084, reb: -0.398, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: 0.885 } },
          { name: "Jeremiah Harshman", min: 28, pts: 14, reb: 7, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 5, zScores: { pts: 0.896, reb: 1.364, ast: 2.43, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.346, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401920374",
      line: "Stanton Elks 57 @ UC San Diego Tritons 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STN", name: "Stanton Elks", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 91,
        players: [
          { name: "Olavi Suutela", min: 22, pts: 12, reb: 5, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: -0.81, zScores: { pts: 0.613, reb: 0.66, ast: 0.266, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.288, ftImpact: -1.397, to: -0.773 } },
          { name: "Leo Beath", min: 25, pts: 7, reb: 8, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: -0.094, reb: 1.717, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.983, ftImpact: 0.747, to: -0.773 } },
          { name: "Alex Chaikin", min: 23, pts: 17, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 9, fta: 9, composite: 5.85, zScores: { pts: 1.32, reb: 0.307, ast: -0.815, stl: 1.294, blk: -0.511, tpm: 0.939, fgImpact: -0.925, ftImpact: 3.36, to: 0.885 } },
          { name: "Kayde Dotson", min: 22, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -1, zScores: { pts: -0.094, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.715, ftImpact: 0.747, to: 0.885 } },
          { name: "Jasen Brooks", min: 25, pts: 6, reb: 6, ast: 5, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 6.37, zScores: { pts: -0.235, reb: 1.012, ast: 1.889, stl: 2.282, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: 0, to: 0.885 } },
          { name: "Jake Holmes", min: 23, pts: 14, reb: 5, ast: 3, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 7.41, zScores: { pts: 0.896, reb: 0.66, ast: 0.807, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: 1.386, ftImpact: -0.325, to: 0.885 } },
          { name: "Dimitrije Vukicevic", min: 18, pts: 13, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 1.43, zScores: { pts: 0.754, reb: 0.66, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.654, ftImpact: 0.048, to: 0.885 } },
          { name: "Jordan Johnson", min: 21, pts: 5, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.58, zScores: { pts: -0.377, reb: 0.307, ast: 0.807, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.847, ftImpact: 0, to: 0.056 } },
          { name: "Yaqub Mir", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.308, ftImpact: 0, to: -0.773 } },
          { name: "Aidan Burke", min: 17, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -0.1, zScores: { pts: -0.094, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: -0.251, ftImpact: -0.698, to: 0.885 } }
        ]
      }
    },
      {
      id: "401911476",
      line: "Southern Utah Thunderbirds 71 @ San José State Spartans 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SUU", name: "Southern Utah Thunderbirds", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: 82,
        players: [
          { name: "Robert Vaihola", min: 23, pts: 14, reb: 6, ast: 1, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 4, fta: 4, composite: 6.7, zScores: { pts: 0.896, reb: 1.012, ast: -0.275, stl: 2.282, blk: 0.863, tpm: -0.649, fgImpact: 1.02, ftImpact: 1.493, to: 0.056 } },
          { name: "Mookie Cook", min: 18, pts: 9, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 2.28, zScores: { pts: 0.189, reb: -0.75, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: 0.173, ftImpact: 0.747, to: 0.885 } },
          { name: "Joey Chammaa", min: 22, pts: 7, reb: 2, ast: 3, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -1.06, zScores: { pts: -0.094, reb: -0.398, ast: 0.807, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -0.193, ftImpact: -0.698, to: -1.602 } },
          { name: "JaVaughn Hannah", min: 28, pts: 7, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: 0.98, zScores: { pts: -0.094, reb: 0.307, ast: 0.266, stl: 1.294, blk: -0.511, tpm: 0.145, fgImpact: -0.983, ftImpact: -0.325, to: 0.885 } },
          { name: "Mekhi Mason", min: 35, pts: 19, reb: 4, ast: 4, stl: 1, blk: 2, to: 4, tpm: 4, fgm: 6, fga: 13, ftm: 3, fta: 4, composite: 5.93, zScores: { pts: 1.603, reb: 0.307, ast: 1.348, stl: 0.307, blk: 2.238, tpm: 2.527, fgImpact: -0.02, ftImpact: 0.048, to: -2.431 } },
          { name: "KJ Martin Jr.", min: 20, pts: 11, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 6, composite: 0.5, zScores: { pts: 0.472, reb: 0.307, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: 0.795, to: 0.056 } },
          { name: "Zine Eddine Bedri", min: 13, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 1.29, zScores: { pts: 0.189, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: 1.12, to: 0.885 } },
          { name: "Luke Howard", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Moses Dau Nyangol", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Oliver Kullamae", min: 11, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Brayden Barrett", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.056 } },
          { name: "Cade Krueger", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Rokiem Green", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.056 } },
          { name: "Pasha Goodarzi", min: 22, pts: 3, reb: 0, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.66, reb: -1.102, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -0.675, ftImpact: 0, to: -0.773 } }
        ]
      }
    },
      {
      id: "401909766",
      line: "Central Arkansas Bears 72 @ Colorado Buffaloes 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CARK", name: "Central Arkansas Bears", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 70,
        players: [
          { name: "Noah Feddersen", min: 20, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.801, reb: -0.398, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Alex Dickeson", min: 33, pts: 17, reb: 1, ast: 5, stl: 3, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 7.28, zScores: { pts: 1.32, reb: -0.75, ast: 1.889, stl: 2.282, blk: 0.863, tpm: 0.939, fgImpact: 1.136, ftImpact: 0.373, to: -0.773 } },
          { name: "Josiah Sanders", min: 31, pts: 7, reb: 7, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: -0.094, reb: 1.364, ast: -0.275, stl: 1.294, blk: 0.863, tpm: 0.145, fgImpact: -1.292, ftImpact: 0, to: -1.602 } },
          { name: "Jalin Holland", min: 24, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -0.23, zScores: { pts: 0.047, reb: -0.045, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.539, ftImpact: 0.747, to: 0.056 } },
          { name: "Barrington Hargress", min: 37, pts: 20, reb: 3, ast: 6, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 20, ftm: 1, fta: 3, composite: 3.1, zScores: { pts: 1.744, reb: -0.045, ast: 2.43, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: -1.003, ftImpact: -1.77, to: -0.773 } },
          { name: "Goc Malual", min: 13, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "David Gomez", min: 3, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.81, zScores: { pts: -0.942, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: -0.698, to: 0.885 } },
          { name: "Justin Neely", min: 17, pts: 5, reb: 7, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.9, zScores: { pts: -0.377, reb: 1.364, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: 0, to: -0.773 } },
          { name: "Ian Inman", min: 22, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: 0.047, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: -0.559, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401911462",
      line: "Sam Houston Bearkats 64 @ Nevada Wolf Pack 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHSU", name: "Sam Houston Bearkats", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 79,
        players: [
          { name: "Elijah Price", min: 27, pts: 5, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 12, ftm: 3, fta: 4, composite: -4.73, zScores: { pts: -0.377, reb: 1.012, ast: 0.807, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -3.603, ftImpact: 0.048, to: -0.773 } },
          { name: "Simon Majok", min: 24, pts: 12, reb: 5, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 6, composite: 1.06, zScores: { pts: 0.613, reb: 0.66, ast: -0.275, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: 0.963, ftImpact: -0.65, to: -0.773 } },
          { name: "Vaughn Weems", min: 23, pts: 13, reb: 2, ast: 0, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 3.85, zScores: { pts: 0.754, reb: -0.398, ast: -0.815, stl: 2.282, blk: 2.238, tpm: -0.649, fgImpact: 1.078, ftImpact: -0.698, to: 0.056 } },
          { name: "Peter Bandelj", min: 23, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 1, composite: 0.04, zScores: { pts: 0.189, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.23, ftImpact: -1.072, to: 0.885 } },
          { name: "Styles Phipps", min: 31, pts: 13, reb: 3, ast: 8, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 7.79, zScores: { pts: 0.754, reb: -0.045, ast: 3.512, stl: 3.269, blk: -0.511, tpm: -0.649, fgImpact: 0.288, ftImpact: 1.12, to: 0.056 } },
          { name: "Cedric Lath", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.801, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "TJ Coulter", min: 21, pts: 12, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.47, zScores: { pts: 0.613, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: -0.868, ftImpact: 0, to: 0.885 } },
          { name: "Peyton White", min: 22, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.801, reb: -0.398, ast: 0.266, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Myles Walker", min: 9, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.66, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.424, ftImpact: 0, to: 0.885 } },
          { name: "Keyon Kensie Jr.", min: 16, pts: 8, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.07, zScores: { pts: 0.047, reb: -0.045, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.23, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401909498",
      line: "Gonzaga Bulldogs 69 @ Creighton Bluejays 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 69,
        players: [
          { name: "Braden Huff", min: 32, pts: 13, reb: 6, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 14, ftm: 1, fta: 1, composite: 4.41, zScores: { pts: 0.754, reb: 1.012, ast: 0.266, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: -0.386, ftImpact: 0.373, to: 0.885 } },
          { name: "Massamba Diop", min: 16, pts: 4, reb: 4, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.73, zScores: { pts: -0.518, reb: 0.307, ast: 0.266, stl: 1.294, blk: 0.863, tpm: -0.649, fgImpact: 0.115, ftImpact: 0, to: 0.056 } },
          { name: "Davis Fogle", min: 37, pts: 17, reb: 5, ast: 1, stl: 8, blk: 1, to: 0, tpm: 1, fgm: 8, fga: 17, ftm: 0, fta: 0, composite: 10.91, zScores: { pts: 1.32, reb: 0.66, ast: -0.275, stl: 7.219, blk: 0.863, tpm: 0.145, fgImpact: 0.095, ftImpact: 0, to: 0.885 } },
          { name: "Xaivian Lee", min: 23, pts: 17, reb: 8, ast: 2, stl: 3, blk: 1, to: 5, tpm: 0, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 3.72, zScores: { pts: 1.32, reb: 1.717, ast: 0.266, stl: 2.282, blk: 0.863, tpm: -0.649, fgImpact: 1.136, ftImpact: 0.048, to: -3.26 } },
          { name: "Isiah Harwell", min: 26, pts: 1, reb: 2, ast: 3, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -3.91, zScores: { pts: -0.942, reb: -0.398, ast: 0.807, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: -2.197, ftImpact: -0.698, to: -1.602 } },
          { name: "Izan Almansa", min: 24, pts: 2, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.801, reb: -0.045, ast: -0.815, stl: 0.307, blk: 0.863, tpm: -0.649, fgImpact: -1.407, ftImpact: 0, to: 0.056 } },
          { name: "Chauncey Wiggins", min: 20, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.377, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -2.081, ftImpact: 0, to: 0.885 } },
          { name: "Nathan De Sousa", min: 22, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: -1.79, zScores: { pts: 0.33, reb: -0.045, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.963, ftImpact: -1.77, to: 0.056 } }
        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 73,
        players: [
          { name: "Jackson McAndrew", min: 32, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: 0.52, zScores: { pts: 0.047, reb: 1.012, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.173, ftImpact: -1.072, to: 0.885 } },
          { name: "Fredrick King", min: 23, pts: 9, reb: 8, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 0.92, zScores: { pts: 0.189, reb: 1.717, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: -0.136, ftImpact: 0.373, to: 0.056 } },
          { name: "BJ Davis", min: 31, pts: 15, reb: 6, ast: 9, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 8, ftm: 7, fta: 9, composite: 4.66, zScores: { pts: 1.037, reb: 1.012, ast: 4.053, stl: 2.282, blk: -0.511, tpm: -0.649, fgImpact: 0.23, ftImpact: 0.47, to: -3.26 } },
          { name: "Austin Swartz", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.93, zScores: { pts: -0.66, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: -1.407, ftImpact: 0, to: -1.602 } },
          { name: "Hudson Greer", min: 18, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.377, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: 0.145, fgImpact: 0.481, ftImpact: 0, to: 0.885 } },
          { name: "Trevon Carter-Givens", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Oswin Erhunmwunse", min: 11, pts: 3, reb: 5, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.96, zScores: { pts: -0.66, reb: 0.66, ast: -0.815, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: 0.424, ftImpact: -0.698, to: -0.773 } },
          { name: "Jasen Green", min: 11, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.377, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.847, ftImpact: 0, to: -0.773 } },
          { name: "Wes Enis", min: 31, pts: 16, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 1.81, zScores: { pts: 1.179, reb: -0.75, ast: 0.266, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: -1.176, ftImpact: 0.747, to: -0.773 } },
          { name: "Katrelle Harmon", min: 24, pts: 9, reb: 5, ast: 5, stl: 1, blk: 2, to: 5, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 1.23, zScores: { pts: 0.189, reb: 0.66, ast: 1.889, stl: 0.307, blk: 2.238, tpm: -0.649, fgImpact: -0.193, ftImpact: 0.048, to: -3.26 } }
        ]
      }
    },
      {
      id: "401929007",
      line: "SE Louisiana Lions 55 @ Hawai'i Rainbow Warriors 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SELA", name: "SE Louisiana Lions", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 81,
        players: [
          { name: "Manie Joses", min: 21, pts: 8, reb: 8, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 8, composite: -1.17, zScores: { pts: 0.047, reb: 1.717, ast: -0.275, stl: 0.307, blk: 0.863, tpm: 0.145, fgImpact: -0.617, ftImpact: -4.238, to: 0.885 } },
          { name: "Marcus Adams Jr.", min: 17, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -4, zScores: { pts: -0.377, reb: -0.045, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: -0.698, to: -0.773 } },
          { name: "Bol Dengdit", min: 23, pts: 7, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 2.07, zScores: { pts: -0.094, reb: 0.307, ast: 0.266, stl: -0.68, blk: 2.238, tpm: -0.649, fgImpact: -0.251, ftImpact: 0.048, to: 0.885 } },
          { name: "Jaden Matingou", min: 31, pts: 9, reb: 3, ast: 4, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 1.73, zScores: { pts: 0.189, reb: -0.045, ast: 1.348, stl: 1.294, blk: 0.863, tpm: 0.939, fgImpact: -0.559, ftImpact: -0.698, to: -1.602 } },
          { name: "Chance Trujillo", min: 25, pts: 14, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 2, fta: 3, composite: 2.62, zScores: { pts: 0.896, reb: -0.75, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 2.527, fgImpact: -0.136, ftImpact: -0.325, to: 0.885 } },
          { name: "Zack Davidson", min: 17, pts: 16, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 8, fta: 8, composite: 3.3, zScores: { pts: 1.179, reb: 0.307, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.597, ftImpact: 2.987, to: 0.885 } },
          { name: "Kellen Hampton", min: 12, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.45, zScores: { pts: -0.377, reb: 0.66, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.481, ftImpact: -0.698, to: 0.056 } },
          { name: "Tiger Cuff", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -1.084, reb: -0.75, ast: -0.275, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Scotty Belnap", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Lueth Awan", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.66, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 0.058, ftImpact: 0, to: 0.885 } },
          { name: "Tanner Cuff", min: 19, pts: 3, reb: 6, ast: 3, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 6, composite: 2.16, zScores: { pts: -0.66, reb: 1.012, ast: 0.807, stl: 2.282, blk: 2.238, tpm: -0.649, fgImpact: 0, ftImpact: -2.095, to: -0.773 } },
          { name: "Isaiah Kerr", min: 21, pts: 11, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: 0.472, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 0.145, fgImpact: 1.386, ftImpact: 0, to: 0.056 } },
          { name: "Alois Leyrolles", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      }
    },
      {
      id: "401917570",
      line: "Santa Clara Broncos 65 @ Murray State Racers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 65,
        players: [
          { name: "Elijah Mahi", min: 26, pts: 14, reb: 10, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 5.34, zScores: { pts: 0.896, reb: 2.421, ast: 0.807, stl: -0.68, blk: -0.511, tpm: 2.527, fgImpact: 0.654, ftImpact: 0, to: -0.773 } },
          { name: "Sidi Gueye", min: 13, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.801, reb: 0.66, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 0, to: 0.056 } },
          { name: "Brad Longcor III", min: 19, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -8.74, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.464, ftImpact: 0, to: -2.431 } },
          { name: "KJ Cochran", min: 28, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: 0.754, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 1.733, fgImpact: -0.81, ftImpact: 0, to: -0.773 } },
          { name: "Jake Ensminger", min: 24, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 1.99, zScores: { pts: 0.047, reb: 0.66, ast: -0.275, stl: 0.307, blk: -0.511, tpm: 0.939, fgImpact: 0.847, ftImpact: 0.747, to: -0.773 } },
          { name: "Noah Badibanga", min: 6, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.235, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: 0, to: 0.056 } },
          { name: "Chris Tadjo", min: 17, pts: 0, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -1.084, reb: 0.66, ast: 0.266, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: 0, to: -0.773 } },
          { name: "Alex Ensor", min: 10, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.801, reb: 0.307, ast: -0.275, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.308, ftImpact: 0, to: 0.056 } },
          { name: "Brayde Kuykendall", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -5.87, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -1.072, to: 0.056 } },
          { name: "Eli Jolin", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 3, composite: -4.01, zScores: { pts: -0.801, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -0.366, ftImpact: -0.325, to: 0.885 } },
          { name: "Thierry Darlan", min: 12, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.87, zScores: { pts: 0.047, reb: -0.75, ast: -0.275, stl: -0.68, blk: -0.511, tpm: 0.939, fgImpact: 0.115, ftImpact: -0.325, to: -2.431 } },
          { name: "Fedor Zugic", min: 15, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.801, reb: -0.398, ast: -0.275, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.407, ftImpact: 0, to: 0.056 } },
          { name: "David Castillo", min: 18, pts: 8, reb: 3, ast: 1, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 4, composite: -2.89, zScores: { pts: 0.047, reb: -0.045, ast: -0.275, stl: 1.294, blk: -0.511, tpm: -0.649, fgImpact: -0.983, ftImpact: 1.493, to: -3.26 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 83,
        players: [
          { name: "Brigham Rogers", min: 27, pts: 2, reb: 2, ast: 3, stl: 4, blk: 3, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: 3.67, zScores: { pts: -0.801, reb: -0.398, ast: 0.807, stl: 3.269, blk: 3.612, tpm: -0.649, fgImpact: 0, ftImpact: -1.397, to: -0.773 } },
          { name: "Talis Soulhac", min: 18, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -3.28, zScores: { pts: -0.66, reb: -0.75, ast: 0.807, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0.048, to: -0.773 } },
          { name: "Roman Domon", min: 35, pts: 23, reb: 5, ast: 4, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 4, fta: 6, composite: 5.98, zScores: { pts: 2.169, reb: 0.66, ast: 1.348, stl: 2.282, blk: -0.511, tpm: 1.733, fgImpact: -0.271, ftImpact: -0.65, to: -0.773 } },
          { name: "Brayden Shorter", min: 15, pts: 3, reb: 0, ast: 0, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.66, reb: -1.102, ast: -0.815, stl: 2.282, blk: -0.511, tpm: 0.145, fgImpact: -1.041, ftImpact: 0, to: 0.885 } },
          { name: "Lachlan Crate", min: 13, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -0.88, zScores: { pts: -0.235, reb: 0.307, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: 0.905, ftImpact: -1.072, to: 0.885 } },
          { name: "Jonas Boulefaa", min: 10, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 3, composite: -1.37, zScores: { pts: -0.377, reb: -0.398, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0.058, ftImpact: 1.12, to: 0.885 } },
          { name: "Pavle Nikolic", min: 15, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.52, zScores: { pts: -0.235, reb: -0.75, ast: -0.815, stl: -0.68, blk: 0.863, tpm: -0.649, fgImpact: 0.115, ftImpact: 0.747, to: 0.885 } },
          { name: "Mark Padjen", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.084, reb: -0.75, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } },
          { name: "Mathis Courbon", min: 13, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.084, reb: 0.307, ast: 0.266, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: -1.098, ftImpact: 0, to: 0.885 } },
          { name: "Ben Shtolzberg", min: 8, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: 0.307, blk: -0.511, tpm: -0.649, fgImpact: -0.732, ftImpact: 0, to: 0.885 } },
          { name: "Kaden Magwood", min: 21, pts: 25, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 10, fga: 15, ftm: 0, fta: 0, composite: 7.39, zScores: { pts: 2.451, reb: -0.75, ast: 0.266, stl: -0.68, blk: -0.511, tpm: 3.321, fgImpact: 2.407, ftImpact: 0, to: 0.885 } },
          { name: "Christian Jones", min: 22, pts: 10, reb: 6, ast: 6, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 5.36, zScores: { pts: 0.33, reb: 1.012, ast: 2.43, stl: 1.294, blk: -0.511, tpm: 1.733, fgImpact: 0.539, ftImpact: -0.698, to: -0.773 } },
          { name: "Navon Shabazz", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.084, reb: -1.102, ast: -0.815, stl: -0.68, blk: -0.511, tpm: -0.649, fgImpact: 0, ftImpact: 0, to: 0.885 } }
        ]
      }
    }
    ]
  },
    "2026-12-13": {
    games: [
      {
      id: "401921705",
      line: "LSU Tigers 76 @ Houston Cougars 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LSU", name: "LSU Tigers", score: 76,
        players: [
          { name: "Saliou Niang", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -6.01, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.947 } },
          { name: "Mo Dioubate", min: 25, pts: 16, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 8, fta: 11, composite: 1.07, zScores: { pts: 1.301, reb: 0.827, ast: -0.867, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 0.095, ftImpact: -0.556, to: -0.022 } },
          { name: "Brice Dessert", min: 28, pts: 18, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 4, fta: 8, composite: -1.59, zScores: { pts: 1.6, reb: -0.388, ast: -0.263, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 1.854, ftImpact: -3.564, to: -0.022 } },
          { name: "Donovan Dent", min: 36, pts: 13, reb: 4, ast: 6, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 3.81, zScores: { pts: 0.853, reb: 0.422, ast: 2.755, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: 0.119, ftImpact: -0.044, to: -0.947 } },
          { name: "Skyy Clark", min: 33, pts: 5, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.89, zScores: { pts: -0.343, reb: 0.017, ast: -0.263, stl: 1.459, blk: 0.923, tpm: 0.141, fgImpact: 0.048, ftImpact: 0, to: 0.904 } },
          { name: "Michael Ruzic", min: 27, pts: 16, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 8, ftm: 3, fta: 5, composite: 3.44, zScores: { pts: 1.301, reb: 0.422, ast: 0.944, stl: -0.74, blk: 0.923, tpm: 0.141, fgImpact: 1.83, ftImpact: -1.358, to: -0.022 } },
          { name: "Abdi Bashir Jr.", min: 14, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.34, zScores: { pts: -0.343, reb: -0.388, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.469, ftImpact: 0, to: 0.904 } },
          { name: "Divine Ugochukwu", min: 27, pts: 3, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -2.33, zScores: { pts: -0.642, reb: -0.793, ast: -0.263, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: -0.398, ftImpact: 0.423, to: -0.947 } }
        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 63,
        players: [
          { name: "Delrecco Gillespie", min: 25, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -3.15, zScores: { pts: -0.493, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.241, ftImpact: 0.847, to: 0.904 } },
          { name: "Chase McCarty", min: 19, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.642, reb: 0.017, ast: -0.867, stl: 0.359, blk: 0.923, tpm: 0.141, fgImpact: -0.819, ftImpact: 0, to: -0.947 } },
          { name: "Joseph Tugler", min: 31, pts: 12, reb: 5, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 3.17, zScores: { pts: 0.703, reb: 0.827, ast: -0.263, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 1.83, ftImpact: 0, to: -0.947 } },
          { name: "Dedan Thomas Jr.", min: 27, pts: 10, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: -0.97, zScores: { pts: 0.404, reb: 0.017, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.326, ftImpact: 0.847, to: -0.947 } },
          { name: "Mercy Miller", min: 31, pts: 15, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: -1.75, zScores: { pts: 1.152, reb: 0.017, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.167, ftImpact: -0.891, to: -0.022 } },
          { name: "Braden East", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -0.792, reb: -0.388, ast: -0.867, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 0.024, ftImpact: 0, to: 0.904 } },
          { name: "Arafan Diane", min: 17, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.493, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: 0, to: -0.022 } },
          { name: "Corey Hadnot II", min: 21, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.493, reb: -0.388, ast: 0.944, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.796, ftImpact: 0, to: -0.022 } },
          { name: "Chendall Weaver", min: 21, pts: 9, reb: 7, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 5, fta: 7, composite: 1, zScores: { pts: 0.255, reb: 1.637, ast: -0.867, stl: 2.559, blk: -0.541, tpm: -0.629, fgImpact: 0.048, ftImpact: -0.512, to: -0.947 } }
        ]
      }
    },
      {
      id: "401921136",
      line: "USC Trojans 69 @ Texas Tech Red Raiders 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USC", name: "USC Trojans", score: 69,
        players: [
          { name: "Adonis Ratliff", min: 22, pts: 13, reb: 4, ast: 0, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: 0.853, reb: 0.422, ast: -0.867, stl: 2.559, blk: -0.541, tpm: 1.679, fgImpact: -0.302, ftImpact: 0, to: -0.947 } },
          { name: "Jacob Cofie", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.09, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: -0.022 } },
          { name: "Darius Ratliff", min: 16, pts: 3, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 0.14, zScores: { pts: -0.642, reb: 0.017, ast: -0.263, stl: -0.74, blk: 2.387, tpm: 0.141, fgImpact: -1.663, ftImpact: 0, to: 0.904 } },
          { name: "Alijah Arenas", min: 29, pts: 6, reb: 2, ast: 2, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 3, fta: 4, composite: -2.32, zScores: { pts: -0.194, reb: -0.388, ast: 0.341, stl: 0.359, blk: 0.923, tpm: 0.141, fgImpact: -2.506, ftImpact: -0.044, to: -0.947 } },
          { name: "Rodney Rice", min: 38, pts: 20, reb: 4, ast: 5, stl: 2, blk: 0, to: 6, tpm: 4, fgm: 6, fga: 14, ftm: 4, fta: 6, composite: 1.55, zScores: { pts: 1.899, reb: 0.422, ast: 2.152, stl: 1.459, blk: -0.541, tpm: 2.448, fgImpact: -0.7, ftImpact: -0.935, to: -4.651 } },
          { name: "Christian Collins", min: 30, pts: 12, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 4.11, zScores: { pts: 0.703, reb: 0.422, ast: 0.341, stl: 0.359, blk: 0.923, tpm: 0.91, fgImpact: 0.939, ftImpact: -0.468, to: -0.022 } },
          { name: "KJ Lewis", min: 31, pts: 10, reb: 4, ast: 4, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 8.01, zScores: { pts: 0.404, reb: 0.422, ast: 1.548, stl: 2.559, blk: 2.387, tpm: -0.629, fgImpact: -0.35, ftImpact: 1.693, to: -0.022 } },
          { name: "Jadis Jones", min: 26, pts: 5, reb: 7, ast: 2, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 0.86, zScores: { pts: -0.343, reb: 1.637, ast: 0.341, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 0.048, ftImpact: -0.891, to: -0.947 } }
        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 63,
        players: [
          { name: "Jamichael Stillwell", min: 34, pts: 16, reb: 11, ast: 0, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 6, fta: 7, composite: 3.99, zScores: { pts: 1.301, reb: 3.258, ast: -0.867, stl: 1.459, blk: 0.923, tpm: -0.629, fgImpact: 0.119, ftImpact: 1.226, to: -2.799 } },
          { name: "Darrion Williams", min: 31, pts: 4, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -1.08, zScores: { pts: -0.493, reb: 0.827, ast: 0.341, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -1.687, ftImpact: 1.693, to: -0.947 } },
          { name: "Donovan Atwell", min: 14, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.642, reb: -0.793, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: -0.398, ftImpact: 0, to: -0.022 } },
          { name: "Cruz Davis", min: 38, pts: 10, reb: 6, ast: 4, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 5, composite: 0.46, zScores: { pts: 0.404, reb: 1.232, ast: 1.548, stl: 2.559, blk: -0.541, tpm: -0.629, fgImpact: -0.772, ftImpact: 0.379, to: -3.725 } },
          { name: "Dra Gibbs-Lawhorn", min: 32, pts: 19, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 15, ftm: 3, fta: 3, composite: 0.93, zScores: { pts: 1.749, reb: 0.422, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.612, ftImpact: 1.27, to: -0.947 } },
          { name: "Bassala Bagayoko", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.022 } },
          { name: "Josiah Moseley", min: 9, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.43, zScores: { pts: -0.792, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0.847, to: 0.904 } },
          { name: "Damarion Dennis", min: 23, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.09, zScores: { pts: -0.194, reb: 0.017, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.493, ftImpact: 0, to: 0.904 } },
          { name: "DaKari Spear", min: 13, pts: 3, reb: 0, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.642, reb: -1.198, ast: -0.867, stl: -0.74, blk: 2.387, tpm: 0.141, fgImpact: -0.398, ftImpact: 0, to: -0.022 } }
        ]
      }
    },
      {
      id: "401920432",
      line: "Western Carolina Catamounts 54 @ Virginia Cavaliers 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WCU", name: "Western Carolina Catamounts", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 92,
        players: [
          { name: "Nolan Adekunle", min: 26, pts: 16, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 5.5, zScores: { pts: 1.301, reb: 1.232, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 2.448, fgImpact: 0.986, ftImpact: 0, to: -0.022 } },
          { name: "Thijs De Ridder", min: 20, pts: 4, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.43, zScores: { pts: -0.493, reb: -0.388, ast: 0.341, stl: 2.559, blk: -0.541, tpm: -0.629, fgImpact: -1.241, ftImpact: 0.847, to: -0.022 } },
          { name: "Favour Ibe", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.022 } },
          { name: "Sam Lewis", min: 27, pts: 27, reb: 3, ast: 4, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 9, fga: 14, ftm: 6, fta: 8, composite: 9.63, zScores: { pts: 2.945, reb: 0.017, ast: 1.548, stl: -0.74, blk: 2.387, tpm: 1.679, fgImpact: 1.901, ftImpact: -0.088, to: -0.022 } },
          { name: "Elijah Gertrude", min: 20, pts: 12, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: -0.32, zScores: { pts: 0.703, reb: -1.198, ast: -0.263, stl: -0.74, blk: 0.923, tpm: 0.141, fgImpact: -0.748, ftImpact: -0.044, to: 0.904 } },
          { name: "Silas Barksdale", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.642, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Kalu Anya", min: 22, pts: 3, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.642, reb: 0.422, ast: 1.548, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: -0.398, ftImpact: 0, to: -0.022 } },
          { name: "Carter Lang", min: 2, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.68, zScores: { pts: -1.09, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: -1.314, to: 0.904 } },
          { name: "Johann Grunloh", min: 22, pts: 6, reb: 12, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 6.07, zScores: { pts: -0.194, reb: 3.663, ast: 0.944, stl: 1.459, blk: 0.923, tpm: 0.141, fgImpact: 0.048, ftImpact: -0.891, to: -0.022 } },
          { name: "Quincy Watson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Nick Rotter", min: 2, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.9, zScores: { pts: -0.941, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: -0.891, to: 0.904 } },
          { name: "Martin Carrere", min: 12, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.044, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.072, ftImpact: 0, to: 0.904 } },
          { name: "Jan Vide", min: 18, pts: 4, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.91, zScores: { pts: -0.493, reb: 0.017, ast: 2.152, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 0.891, ftImpact: 0, to: -0.947 } },
          { name: "Jurian Dixon", min: 13, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -0.62, zScores: { pts: 0.255, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.493, ftImpact: 0.847, to: -0.022 } }
        ]
      }
    },
      {
      id: "401921890",
      line: "UCLA Bruins 91 @ Washington Huskies 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCLA", name: "UCLA Bruins", score: 91,
        players: [
          { name: "Nikola Kusturica", min: 26, pts: 0, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.09, reb: 1.232, ast: 0.341, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -3.373, ftImpact: 0, to: -0.022 } },
          { name: "Eric Dailey Jr.", min: 17, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -3.66, zScores: { pts: 0.255, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.169, ftImpact: -0.891, to: 0.904 } },
          { name: "Xavier Booker", min: 28, pts: 13, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 1.67, zScores: { pts: 0.853, reb: 0.422, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 1.384, ftImpact: 1.27, to: -0.947 } },
          { name: "Jaylen Petty", min: 33, pts: 19, reb: 4, ast: 4, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 8.12, zScores: { pts: 1.749, reb: 0.422, ast: 1.548, stl: -0.74, blk: -0.541, tpm: 1.679, fgImpact: 1.408, ftImpact: 1.693, to: 0.904 } },
          { name: "Trent Perry", min: 34, pts: 31, reb: 4, ast: 6, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 12, fga: 18, ftm: 3, fta: 4, composite: 11.91, zScores: { pts: 3.543, reb: 0.422, ast: 2.755, stl: 1.459, blk: -0.541, tpm: 2.448, fgImpact: 2.816, ftImpact: -0.044, to: -0.947 } },
          { name: "Sergej Macura", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Brandon Williams", min: 15, pts: 7, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.17, zScores: { pts: -0.044, reb: -1.198, ast: -0.867, stl: 1.459, blk: -0.541, tpm: 0.141, fgImpact: 0.469, ftImpact: 0.847, to: 0.904 } },
          { name: "Joe Philon III", min: 22, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -1.09, reb: -0.388, ast: -0.867, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Filip Jovic", min: 8, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -4.3, zScores: { pts: -0.194, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.915, ftImpact: -1.314, to: -0.947 } },
          { name: "Azavier Robinson", min: 15, pts: 6, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.26, zScores: { pts: -0.194, reb: -0.388, ast: -0.263, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 0.915, ftImpact: 0, to: 0.904 } }
        ]
      },
      home: {
        abbr: "Wash", name: "Washington Huskies", score: 78,
        players: [
          { name: "Nikola Dzepina", min: 35, pts: 7, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 4, composite: -5.65, zScores: { pts: -0.044, reb: 0.422, ast: 0.944, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.772, ftImpact: -3.52, to: -1.873 } },
          { name: "Jasir Rencher", min: 14, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: -0.022 } },
          { name: "Lathan Sommerville", min: 24, pts: 6, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 3.46, zScores: { pts: -0.194, reb: 2.043, ast: 0.341, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.891, ftImpact: 0.847, to: -0.022 } },
          { name: "Ryan Beasley", min: 35, pts: 20, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 7.54, zScores: { pts: 1.899, reb: 0.422, ast: 0.944, stl: 1.459, blk: -0.541, tpm: 2.448, fgImpact: 1.01, ftImpact: 0.847, to: -0.947 } },
          { name: "LeJuan Watts", min: 38, pts: 22, reb: 8, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 9, fta: 12, composite: 3.04, zScores: { pts: 2.198, reb: 2.043, ast: 1.548, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: -0.7, ftImpact: -0.133, to: -1.873 } },
          { name: "BJ Roy", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Harun Zrno", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -1.09, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.265, ftImpact: 0, to: 0.904 } },
          { name: "Tayshawn Comer", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Parker Friedrichsen", min: 6, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -1.09, reb: -1.198, ast: 0.341, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Steele Venters", min: 30, pts: 23, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 7.23, zScores: { pts: 2.347, reb: -0.793, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 4.756, fgImpact: 1.877, ftImpact: 0, to: -0.022 } }
        ]
      }
    },
      {
      id: "401920386",
      line: "Radford Highlanders 48 @ Virginia Tech Hokies 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RAD", name: "Radford Highlanders", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 86,
        players: [
          { name: "Miles Heide", min: 23, pts: 8, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 1.01, zScores: { pts: 0.105, reb: 0.017, ast: -0.867, stl: 1.459, blk: 0.923, tpm: -0.629, fgImpact: 0.493, ftImpact: -0.468, to: -0.022 } },
          { name: "Amani Hansberry", min: 22, pts: 0, reb: 6, ast: 1, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.09, reb: 1.232, ast: -0.263, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -1.265, ftImpact: 0, to: -2.799 } },
          { name: "Butta Johnson", min: 23, pts: 17, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.22, zScores: { pts: 1.45, reb: 0.827, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 1.679, fgImpact: 0.986, ftImpact: 0.847, to: -0.022 } },
          { name: "Ben Hammond", min: 27, pts: 14, reb: 3, ast: 3, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 3.98, zScores: { pts: 1.002, reb: 0.017, ast: 0.944, stl: 2.559, blk: -0.541, tpm: 0.91, fgImpact: 0.119, ftImpact: 0.847, to: -1.873 } },
          { name: "Isaiah Elohim", min: 29, pts: 19, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 4.49, zScores: { pts: 1.749, reb: 0.017, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 1.854, ftImpact: 1.693, to: -0.022 } },
          { name: "Sin'Cere Jones", min: 15, pts: 4, reb: 4, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -0.38, zScores: { pts: -0.493, reb: 0.422, ast: -0.867, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -0.843, ftImpact: 1.693, to: -0.947 } },
          { name: "Kuol Atak", min: 7, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: 0.105, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: 0.915, ftImpact: 0, to: 0.904 } },
          { name: "Musa Sagnia", min: 11, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -3.78, zScores: { pts: -1.09, reb: -0.388, ast: -0.867, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: -2.629, to: 0.904 } },
          { name: "Solomon Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "James Caldarella", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Eltayeb Eltayeb", min: 1, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.792, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Ethan Copeland", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Ned Hull", min: 1, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -0.642, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Jaylen Curry", min: 15, pts: 4, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.493, reb: -0.388, ast: 2.755, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.048, ftImpact: 0, to: -0.022 } },
          { name: "Tyler Johnson", min: 19, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.044, reb: 0.827, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.493, ftImpact: 0, to: -0.022 } }
        ]
      }
    },
      {
      id: "401918983",
      line: "East Carolina Pirates 62 @ App State Mountaineers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ECU", name: "East Carolina Pirates", score: 62,
        players: [
          { name: "Jayshayne Woodard", min: 23, pts: 9, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.62, zScores: { pts: 0.255, reb: -0.388, ast: -0.263, stl: 1.459, blk: 0.923, tpm: 0.141, fgImpact: 0.517, ftImpact: 0, to: -0.022 } },
          { name: "Maxim Klitschko", min: 16, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.87, zScores: { pts: -0.493, reb: 0.017, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.024, ftImpact: 0.847, to: 0.904 } },
          { name: "Trevor Best", min: 22, pts: 15, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 1, composite: 1.19, zScores: { pts: 1.152, reb: -0.793, ast: -0.867, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.565, ftImpact: 0.423, to: -0.022 } },
          { name: "Cian Medley", min: 24, pts: 1, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -5.65, zScores: { pts: -0.941, reb: 0.017, ast: 1.548, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -2.53, ftImpact: -0.891, to: -0.947 } },
          { name: "Brycen Blaine", min: 25, pts: 13, reb: 4, ast: 2, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 3, fga: 11, ftm: 4, fta: 4, composite: 6.6, zScores: { pts: 0.853, reb: 0.422, ast: 0.341, stl: 0.359, blk: 2.387, tpm: 1.679, fgImpact: -2.037, ftImpact: 1.693, to: 0.904 } },
          { name: "Jordyn Buchanan", min: 14, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.61, zScores: { pts: -0.493, reb: -0.793, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.398, ftImpact: 0.847, to: 0.904 } },
          { name: "Dreylan Creasy-Quirindoongo", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.642, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.024, ftImpact: 0, to: 0.904 } },
          { name: "Daithi Quinn", min: 13, pts: 0, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -1.09, reb: -0.793, ast: -0.263, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: 0.904 } },
          { name: "Kaseem Watson", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.1, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: -0.022 } },
          { name: "Kaden Cooper", min: 18, pts: 3, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.642, reb: 0.422, ast: -0.867, stl: -0.74, blk: 0.923, tpm: 0.141, fgImpact: -1.663, ftImpact: 0, to: -0.022 } },
          { name: "Matthew Hinton", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.024, ftImpact: 0, to: 0.904 } },
          { name: "Eli DeLaurier", min: 8, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -1.17, zScores: { pts: -0.194, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.819, ftImpact: 1.693, to: 0.904 } },
          { name: "Ashton McCullough", min: 19, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -0.792, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.398, ftImpact: 0, to: -0.022 } }
        ]
      },
      home: {
        abbr: "APP", name: "App State Mountaineers", score: 89,
        players: [

        ]
      }
    },
      {
      id: "401906787",
      line: "Alabama A&M Bulldogs 56 @ Georgia Bulldogs 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AAMU", name: "Alabama A&M Bulldogs", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 92,
        players: [
          { name: "Kanon Catchings", min: 19, pts: 11, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 3.8, zScores: { pts: 0.554, reb: 0.827, ast: 0.341, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.493, ftImpact: -0.044, to: 0.904 } },
          { name: "Kareem Stagg", min: 19, pts: 12, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 3.56, zScores: { pts: 0.703, reb: 0.827, ast: -0.867, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.493, ftImpact: 1.693, to: -0.022 } },
          { name: "James Scott", min: 14, pts: 2, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 0.04, zScores: { pts: -0.792, reb: -0.388, ast: 0.341, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -0.422, ftImpact: 0.847, to: 0.904 } },
          { name: "Marcus Millender", min: 23, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.46, zScores: { pts: 0.255, reb: 0.017, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.517, ftImpact: 0, to: -0.022 } },
          { name: "Blue Cain", min: 23, pts: 13, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 6.2, zScores: { pts: 0.853, reb: 0.827, ast: -0.263, stl: 1.459, blk: -0.541, tpm: 1.679, fgImpact: 1.36, ftImpact: 0.847, to: -0.022 } },
          { name: "Hakeem Weems", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.36, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0.847, to: -0.022 } },
          { name: "David Ugonna Ike", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -1.09, reb: 0.017, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.022 } },
          { name: "Mading Kuany", min: 17, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.044, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.072, ftImpact: 0, to: -0.022 } },
          { name: "Andrew Osasuyi", min: 17, pts: 11, reb: 7, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 5.79, zScores: { pts: 0.554, reb: 1.637, ast: 0.341, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: 1.36, ftImpact: 1.27, to: -0.022 } },
          { name: "Brady Dunlap", min: 23, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: -1.98, zScores: { pts: 0.703, reb: 0.422, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: -0.326, ftImpact: -1.358, to: -0.022 } },
          { name: "Kemauri Millender", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.9, zScores: { pts: -0.941, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: -0.891, to: 0.904 } },
          { name: "Donovan Williams Jr.", min: 20, pts: 9, reb: 1, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 5, fta: 7, composite: 0.15, zScores: { pts: 0.255, reb: -0.793, ast: 0.944, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -0.374, ftImpact: -0.512, to: -0.022 } },
          { name: "Freddie Dilione V", min: 10, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -4.01, zScores: { pts: -0.642, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.265, ftImpact: -0.044, to: 0.904 } },
          { name: "Brandon Klatsky", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } }
        ]
      }
    },
      {
      id: "401925824",
      line: "Johnson C. Smith Golden Bulls 51 @ Charlotte 49ers 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JCSU", name: "Johnson C. Smith Golden Bulls", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 102,
        players: [
          { name: "Arden Conyers", min: 15, pts: 8, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.52, zScores: { pts: 0.105, reb: -0.388, ast: -0.263, stl: -0.74, blk: 0.923, tpm: 0.91, fgImpact: 0.072, ftImpact: 0, to: 0.904 } },
          { name: "Dylan Grant", min: 19, pts: 6, reb: 6, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -0.28, zScores: { pts: -0.194, reb: 1.232, ast: -0.263, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 0.915, ftImpact: -1.314, to: -0.947 } },
          { name: "Michael Walz", min: 14, pts: 3, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.94, zScores: { pts: -0.642, reb: 0.422, ast: -0.263, stl: 0.359, blk: 0.923, tpm: 0.141, fgImpact: 0.024, ftImpact: 0, to: -0.022 } },
          { name: "Keyshuan Tillery", min: 22, pts: 20, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 11, ftm: 1, fta: 2, composite: 5.42, zScores: { pts: 1.899, reb: 0.017, ast: 1.548, stl: 0.359, blk: -0.541, tpm: 1.679, fgImpact: 2.299, ftImpact: -0.891, to: -0.947 } },
          { name: "Dorian Finister", min: 22, pts: 6, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.13, zScores: { pts: -0.194, reb: -0.793, ast: 1.548, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.374, ftImpact: 0.847, to: 0.904 } },
          { name: "Miguel Allen", min: 12, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.45, zScores: { pts: -0.044, reb: 0.827, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.915, ftImpact: 0, to: -0.947 } },
          { name: "Jayden Fort", min: 13, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.36, zScores: { pts: -0.343, reb: 0.017, ast: -0.867, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.891, ftImpact: 0, to: -0.022 } },
          { name: "Tyler McKinley", min: 9, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.792, reb: -0.388, ast: -0.263, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0, to: -0.022 } },
          { name: "Peyton Marshall", min: 13, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -0.9, zScores: { pts: -0.044, reb: 0.422, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: -0.044, to: -0.022 } },
          { name: "Lance Barnes", min: 18, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 3, fta: 5, composite: -0.06, zScores: { pts: 0.554, reb: -0.793, ast: 0.341, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.493, ftImpact: -1.358, to: -0.022 } },
          { name: "Ryan Evans", min: 4, pts: 7, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 5, composite: -2.9, zScores: { pts: -0.044, reb: -1.198, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: -1.358, to: 0.904 } },
          { name: "Frank Oguche", min: 14, pts: 14, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 5.73, zScores: { pts: 1.002, reb: 0.017, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 2.448, fgImpact: 1.806, ftImpact: 0, to: 0.904 } },
          { name: "Jordi Rodriguez-Stegemeijer", min: 12, pts: 0, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -1.09, reb: -1.198, ast: 0.341, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: 0.904 } },
          { name: "Chaze Harris", min: 13, pts: 6, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -3.74, zScores: { pts: -0.194, reb: -0.793, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.374, ftImpact: -0.468, to: -0.947 } }
        ]
      }
    },
      {
      id: "401921769",
      line: "Coppin State Eagles 47 @ West Virginia Mountaineers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COPP", name: "Coppin State Eagles", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 89,
        players: [
          { name: "Brenen Lorient", min: 20, pts: 10, reb: 6, ast: 6, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 8.36, zScores: { pts: 0.404, reb: 1.232, ast: 2.755, stl: 0.359, blk: 2.387, tpm: -0.629, fgImpact: 0.095, ftImpact: 0.847, to: 0.904 } },
          { name: "Mouhamed Sylla", min: 21, pts: 10, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 4, fta: 4, composite: 3.85, zScores: { pts: 0.404, reb: 0.827, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 1.336, ftImpact: 1.693, to: 0.904 } },
          { name: "Miles Sadler", min: 25, pts: 9, reb: 4, ast: 4, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 2.34, zScores: { pts: 0.255, reb: 0.422, ast: 1.548, stl: 3.658, blk: -0.541, tpm: 0.141, fgImpact: -1.193, ftImpact: 0.847, to: -2.799 } },
          { name: "Seydou Traore", min: 26, pts: 12, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.11, zScores: { pts: 0.703, reb: 0.827, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.565, ftImpact: 0, to: -0.022 } },
          { name: "Joson Sanon", min: 28, pts: 14, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 2, composite: 0.93, zScores: { pts: 1.002, reb: 1.232, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 2.448, fgImpact: 0.119, ftImpact: -2.629, to: 0.904 } },
          { name: "Max Olejasz", min: 2, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.09, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: -0.022 } },
          { name: "Javan Buchanan", min: 20, pts: 11, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 6, composite: 3.02, zScores: { pts: 0.554, reb: 1.232, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.493, ftImpact: 0.803, to: 0.904 } },
          { name: "Amadou Seini", min: 19, pts: 4, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.493, reb: 0.827, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.048, ftImpact: 0, to: -0.022 } },
          { name: "Aliou Dioum", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Jelani McKoy", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Keonte Greybear", min: 11, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: 0.255, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 1.679, fgImpact: 0.072, ftImpact: 0, to: 0.904 } },
          { name: "MJ Feenane", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: 0.904 } },
          { name: "Martin Somerville", min: 21, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 2.45, zScores: { pts: 0.404, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: 0.469, ftImpact: 1.693, to: 0.904 } }
        ]
      }
    },
      {
      id: "401917972",
      line: "Abilene Christian Wildcats 96 @ Utah Utes 100 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "ACU", name: "Abilene Christian Wildcats", score: 96,
        players: [

        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 100,
        players: [
          { name: "Alec Anigbata", min: 31, pts: 11, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 2, fta: 4, composite: -0.15, zScores: { pts: 0.554, reb: -0.388, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 1.36, ftImpact: -1.782, to: 0.904 } },
          { name: "Fynn Schott", min: 13, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.09, reb: 1.232, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.947 } },
          { name: "Jackson Holcombe", min: 39, pts: 13, reb: 7, ast: 6, stl: 3, blk: 1, to: 5, tpm: 0, fgm: 5, fga: 16, ftm: 3, fta: 5, composite: 0.6, zScores: { pts: 0.853, reb: 1.637, ast: 2.755, stl: 2.559, blk: 0.923, tpm: -0.629, fgImpact: -2.411, ftImpact: -1.358, to: -3.725 } },
          { name: "Trey Campbell", min: 39, pts: 27, reb: 2, ast: 5, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 7, fga: 12, ftm: 9, fta: 12, composite: 4.88, zScores: { pts: 2.945, reb: -0.388, ast: 2.152, stl: -0.74, blk: -0.541, tpm: 2.448, fgImpact: 1.01, ftImpact: -0.133, to: -1.873 } },
          { name: "Taison Chatman", min: 35, pts: 29, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 17, ftm: 8, fta: 8, composite: 8.33, zScores: { pts: 3.244, reb: 0.422, ast: 0.341, stl: 0.359, blk: -0.541, tpm: 3.217, fgImpact: -0.231, ftImpact: 3.387, to: -1.873 } },
          { name: "Zati Loubaki", min: 18, pts: 9, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 3, composite: 1.47, zScores: { pts: 0.255, reb: -0.793, ast: -0.867, stl: 1.459, blk: -0.541, tpm: -0.629, fgImpact: 1.336, ftImpact: 1.27, to: -0.022 } },
          { name: "Jaxon Johnson", min: 12, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -5.55, zScores: { pts: -0.642, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.024, ftImpact: -2.629, to: 0.904 } },
          { name: "Malek Gomma", min: 14, pts: 3, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: 0.05, zScores: { pts: -0.642, reb: 1.232, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.024, ftImpact: 0.423, to: -0.022 } },
          { name: "Styles Clemmons", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.022 } },
          { name: "TJ Burch", min: 17, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.44, zScores: { pts: -0.343, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: 0.423, to: -0.022 } }
        ]
      }
    },
      {
      id: "401920801",
      line: "Alabama State Hornets 44 @ Auburn Tigers 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALST", name: "Alabama State Hornets", score: 44,
        players: [

        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: 88,
        players: [
          { name: "Adam Olsen", min: 23, pts: 8, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.39, zScores: { pts: 0.105, reb: -0.388, ast: 1.548, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.493, ftImpact: 0, to: 0.904 } },
          { name: "Thomas Dowd", min: 21, pts: 6, reb: 9, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 2.55, zScores: { pts: -0.194, reb: 2.448, ast: -0.263, stl: 0.359, blk: 0.923, tpm: 0.141, fgImpact: 0.048, ftImpact: -0.891, to: -0.022 } },
          { name: "Narcisse Ngoy", min: 15, pts: 4, reb: 4, ast: 0, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3.46, zScores: { pts: -0.493, reb: 0.422, ast: -0.867, stl: -0.74, blk: 5.315, tpm: -0.629, fgImpact: 0.469, ftImpact: 0, to: -0.022 } },
          { name: "Kevin Overton", min: 26, pts: 18, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 5.78, zScores: { pts: 1.6, reb: 0.422, ast: 0.944, stl: 0.359, blk: -0.541, tpm: 2.448, fgImpact: -0.279, ftImpact: 0.847, to: -0.022 } },
          { name: "Tahaad Pettiford", min: 23, pts: 11, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 1.1, zScores: { pts: 0.554, reb: 0.422, ast: 2.152, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.072, ftImpact: -0.935, to: -0.022 } },
          { name: "Jeremiah Bowman", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Owen Freeman", min: 16, pts: 13, reb: 7, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 5.49, zScores: { pts: 0.853, reb: 1.637, ast: -0.263, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 1.384, ftImpact: -0.044, to: 0.904 } },
          { name: "Bukky Oboye", min: 17, pts: 5, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.8, zScores: { pts: -0.343, reb: 0.827, ast: -0.263, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 0.469, ftImpact: -0.891, to: -0.022 } },
          { name: "Caleb Williams", min: 14, pts: 9, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: -2.38, zScores: { pts: 0.255, reb: -0.793, ast: -0.263, stl: 1.459, blk: -0.541, tpm: 0.141, fgImpact: 0.939, ftImpact: -2.629, to: -0.947 } },
          { name: "George Kimble III", min: 15, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.493, reb: -0.793, ast: 0.944, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: 0, to: -0.947 } },
          { name: "Drake Cardwell", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Simon Walker", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Blake Muschalek", min: 3, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Kolby King", min: 22, pts: 8, reb: 5, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -0.38, zScores: { pts: 0.105, reb: 0.827, ast: 0.341, stl: 1.459, blk: -0.541, tpm: 0.141, fgImpact: -0.796, ftImpact: -0.044, to: -1.873 } }
        ]
      }
    },
      {
      id: "401917572",
      line: "Eastern Washington Eagles 89 @ Portland Pilots 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EWU", name: "Eastern Washington Eagles", score: 89,
        players: [

        ]
      },
      home: {
        abbr: "Portl", name: "Portland Pilots", score: 72,
        players: [
          { name: "Timo George", min: 16, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.194, reb: 0.827, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -0.35, ftImpact: 0, to: -0.022 } },
          { name: "Kaia Isaac", min: 16, pts: 0, reb: 0, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.09, reb: -1.198, ast: 1.548, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -1.687, ftImpact: 0, to: -0.947 } },
          { name: "Riley Parker", min: 24, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -1, zScores: { pts: -0.792, reb: 0.017, ast: 0.944, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -2.108, ftImpact: 0.847, to: 0.904 } },
          { name: "Jaxon Olvera", min: 29, pts: 17, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 5, composite: 1.66, zScores: { pts: 1.45, reb: 0.017, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.143, ftImpact: 0.379, to: -0.022 } },
          { name: "Hunter Adam", min: 33, pts: 11, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: 0.554, reb: 0.017, ast: -0.263, stl: 0.359, blk: 0.923, tpm: 1.679, fgImpact: -1.591, ftImpact: 0, to: 0.904 } },
          { name: "Henry Sewell", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: -0.022 } },
          { name: "Omer Sukur", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.792, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "James O'Donnell", min: 24, pts: 11, reb: 6, ast: 4, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 5, composite: 2.06, zScores: { pts: 0.554, reb: 1.232, ast: 1.548, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 0.939, ftImpact: -1.358, to: -1.873 } },
          { name: "Dylan Moran", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Austin Foxwell", min: 19, pts: 7, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -0.44, zScores: { pts: -0.044, reb: -0.793, ast: 1.548, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: -0.796, ftImpact: -0.891, to: 0.904 } },
          { name: "Dante Censori-Hercules", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.792, reb: -0.388, ast: -0.867, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.024, ftImpact: 0, to: -0.022 } },
          { name: "RJ Nance Jr.", min: 20, pts: 14, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 1, fta: 4, composite: -1.83, zScores: { pts: 1.002, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 1.679, fgImpact: 0.963, ftImpact: -3.52, to: -0.022 } }
        ]
      }
    },
      {
      id: "401921421",
      line: "Texas State Bobcats 83 @ North Texas Mean Green 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 83,
        players: [
          { name: "DJ Hall", min: 31, pts: 18, reb: 9, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 5, fta: 6, composite: 4.67, zScores: { pts: 1.6, reb: 2.448, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.143, ftImpact: 0.803, to: -0.022 } },
          { name: "Paul Djobet", min: 32, pts: 7, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 10, ftm: 3, fta: 3, composite: -2.9, zScores: { pts: -0.044, reb: 0.017, ast: -0.263, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -2.482, ftImpact: 1.27, to: -0.947 } },
          { name: "Robert Fields", min: 25, pts: 4, reb: 8, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.64, zScores: { pts: -0.493, reb: 2.043, ast: 0.341, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: 0.048, ftImpact: 0, to: -0.947 } },
          { name: "Dimp Pernell", min: 20, pts: 3, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.91, zScores: { pts: -0.642, reb: -1.198, ast: 0.341, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.024, ftImpact: -0.891, to: 0.904 } },
          { name: "Quel'Ron House", min: 25, pts: 17, reb: 4, ast: 7, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 8, fta: 8, composite: 9.02, zScores: { pts: 1.45, reb: 0.422, ast: 3.359, stl: 1.459, blk: 0.923, tpm: 0.141, fgImpact: -1.169, ftImpact: 3.387, to: -0.947 } },
          { name: "David Abisogun", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Ronald Jessamy", min: 12, pts: 9, reb: 3, ast: 0, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 4.73, zScores: { pts: 0.255, reb: 0.017, ast: -0.867, stl: -0.74, blk: 5.315, tpm: -0.629, fgImpact: 1.36, ftImpact: -0.891, to: 0.904 } },
          { name: "KJ Younger", min: 17, pts: 7, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.84, zScores: { pts: -0.044, reb: 0.827, ast: 0.341, stl: -0.74, blk: 0.923, tpm: 0.141, fgImpact: 0.493, ftImpact: 0, to: 0.904 } },
          { name: "Ky Pernell", min: 5, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.642, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: -0.022 } },
          { name: "Mark Drone", min: 21, pts: 10, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: -1.32, zScores: { pts: 0.404, reb: -0.388, ast: 0.341, stl: 1.459, blk: -0.541, tpm: 0.91, fgImpact: -0.772, ftImpact: -1.782, to: -0.947 } },
          { name: "Caleb Steger", min: 9, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -0.343, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: -0.796, ftImpact: 0, to: -0.022 } }
        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 73,
        players: [
          { name: "Ousmane Ndour", min: 15, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -5.4, zScores: { pts: -0.792, reb: 0.827, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.398, ftImpact: -1.314, to: -0.947 } },
          { name: "Aeneas Alexander", min: 24, pts: 16, reb: 3, ast: 0, stl: 1, blk: 2, to: 4, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.83, zScores: { pts: 1.301, reb: 0.017, ast: -0.867, stl: 0.359, blk: 2.387, tpm: 2.448, fgImpact: 0.986, ftImpact: 0, to: -2.799 } },
          { name: "Je'Shawn Stevenson", min: 38, pts: 28, reb: 6, ast: 3, stl: 1, blk: 2, to: 3, tpm: 4, fgm: 8, fga: 20, ftm: 8, fta: 10, composite: 7.86, zScores: { pts: 3.095, reb: 1.232, ast: 0.944, stl: 0.359, blk: 2.387, tpm: 2.448, fgImpact: -1.496, ftImpact: 0.758, to: -1.873 } },
          { name: "Amar Amkou", min: 26, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.09, reb: 0.017, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.687, ftImpact: 0, to: 0.904 } },
          { name: "Cash Chavis", min: 25, pts: 10, reb: 5, ast: 4, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 6.4, zScores: { pts: 0.404, reb: 0.827, ast: 1.548, stl: 2.559, blk: 0.923, tpm: 0.91, fgImpact: -0.748, ftImpact: 0, to: -0.022 } },
          { name: "TJ Crumble", min: 23, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -4.1, zScores: { pts: -0.493, reb: 0.422, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: -2.629, to: 0.904 } },
          { name: "EJ Horton", min: 27, pts: 11, reb: 4, ast: 4, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 11, ftm: 4, fta: 4, composite: 6.71, zScores: { pts: 0.554, reb: 0.422, ast: 1.548, stl: 2.559, blk: 0.923, tpm: 0.141, fgImpact: -2.037, ftImpact: 1.693, to: 0.904 } },
          { name: "Cole Franklin", min: 22, pts: 2, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.792, reb: 0.017, ast: 0.944, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -0.819, ftImpact: 0, to: -0.022 } }
        ]
      }
    },
      {
      id: "401929360",
      line: "UT Arlington Mavericks 71 @ Arkansas Razorbacks 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTA", name: "UT Arlington Mavericks", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 101,
        players: [
          { name: "Miikka Muurinen", min: 15, pts: 12, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 2.51, zScores: { pts: 0.703, reb: 0.422, ast: 0.341, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: 0.493, ftImpact: 1.693, to: -1.873 } },
          { name: "Cooper Bowser", min: 25, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 1.06, zScores: { pts: 0.255, reb: 0.827, ast: 0.341, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 1.36, ftImpact: -0.891, to: -0.022 } },
          { name: "Davion Thompson", min: 30, pts: 20, reb: 3, ast: 5, stl: 3, blk: 1, to: 0, tpm: 3, fgm: 8, fga: 11, ftm: 1, fta: 1, composite: 12.86, zScores: { pts: 1.899, reb: 0.017, ast: 2.152, stl: 2.559, blk: 0.923, tpm: 1.679, fgImpact: 2.299, ftImpact: 0.423, to: 0.904 } },
          { name: "Jordan Smith Jr.", min: 27, pts: 17, reb: 3, ast: 5, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 19, ftm: 3, fta: 3, composite: 5.61, zScores: { pts: 1.45, reb: 0.017, ast: 2.152, stl: 1.459, blk: 0.923, tpm: -0.629, fgImpact: -1.941, ftImpact: 1.27, to: 0.904 } },
          { name: "Billy Richmond III", min: 30, pts: 8, reb: 3, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: 0.105, reb: 0.017, ast: -0.263, stl: 2.559, blk: -0.541, tpm: -0.629, fgImpact: 0.517, ftImpact: 0, to: -0.022 } },
          { name: "Ilia Frolov", min: 2, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.09, zScores: { pts: -0.941, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: -0.891, to: 0.904 } },
          { name: "Abdou Toure", min: 13, pts: 4, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.493, reb: -0.793, ast: -0.263, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -0.374, ftImpact: 0, to: 0.904 } },
          { name: "Caleb Ourigou", min: 11, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: -0.493, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.891, ftImpact: 0, to: 0.904 } },
          { name: "JJ Andrews", min: 21, pts: 4, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 1.04, zScores: { pts: -0.493, reb: 1.232, ast: 0.944, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0.847, to: -0.022 } },
          { name: "Maper Maker", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: 0.904 } },
          { name: "Ayden Kelley", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Jeremiah Wilkinson", min: 17, pts: 20, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 7.66, zScores: { pts: 1.899, reb: -0.793, ast: 0.341, stl: 0.359, blk: -0.541, tpm: 3.217, fgImpact: 1.854, ftImpact: 0.423, to: 0.904 } },
          { name: "Amere Brown", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.024, ftImpact: 0, to: 0.904 } }
        ]
      }
    },
      {
      id: "401927376",
      line: "North Dakota State Bison 73 @ Illinois State Redbirds 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 94,
        players: [
          { name: "Louie Semona III", min: 22, pts: 10, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.18, zScores: { pts: 0.404, reb: 2.043, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.517, ftImpact: -0.891, to: 0.904 } },
          { name: "Chase Walker", min: 23, pts: 11, reb: 4, ast: 3, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: 5.11, zScores: { pts: 0.554, reb: 0.422, ast: 0.944, stl: -0.74, blk: 2.387, tpm: -0.629, fgImpact: 0.072, ftImpact: 2.117, to: -0.022 } },
          { name: "Mason Klabo", min: 32, pts: 30, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 7, fgm: 9, fga: 14, ftm: 5, fta: 5, composite: 16.36, zScores: { pts: 3.394, reb: 0.827, ast: 1.548, stl: 1.459, blk: -0.541, tpm: 4.756, fgImpact: 1.901, ftImpact: 2.117, to: 0.904 } },
          { name: "Johnny Kinziger", min: 36, pts: 12, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.52, zScores: { pts: 0.703, reb: 0.017, ast: 0.944, stl: 1.459, blk: -0.541, tpm: 0.91, fgImpact: 0.119, ftImpact: 0, to: 0.904 } },
          { name: "Malik Messina-Moore", min: 27, pts: 11, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.15, zScores: { pts: 0.554, reb: 0.827, ast: 1.548, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 1.384, ftImpact: 0, to: -0.022 } },
          { name: "Nick Allen", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.58, zScores: { pts: -0.493, reb: -0.388, ast: -0.263, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: -0.819, ftImpact: 0.847, to: -0.022 } },
          { name: "Jordan Williams", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.642, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Isaac Ericksen", min: 3, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.642, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: -0.022 } },
          { name: "Zaxton King", min: 19, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.26, zScores: { pts: -1.09, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -2.108, ftImpact: 0, to: 0.904 } },
          { name: "Deng Garang", min: 22, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 5, composite: -3.19, zScores: { pts: 0.404, reb: 0.017, ast: -0.867, stl: 0.359, blk: -0.541, tpm: 0.91, fgImpact: -0.35, ftImpact: -3.096, to: -0.022 } }
        ]
      }
    },
      {
      id: "401920352",
      line: "Pepperdine Waves 76 @ Sacramento State Hornets 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 76,
        players: [
          { name: "Petar Majstorovic", min: 31, pts: 16, reb: 10, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 3.74, zScores: { pts: 1.301, reb: 2.853, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: -0.279, ftImpact: 0.847, to: -0.947 } },
          { name: "Anthony Robinson", min: 23, pts: 14, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 4, fta: 7, composite: 0.63, zScores: { pts: 1.002, reb: 2.448, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 2.227, ftImpact: -2.249, to: -0.022 } },
          { name: "Evan Haywood", min: 38, pts: 22, reb: 7, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 16, ftm: 4, fta: 5, composite: 5.8, zScores: { pts: 2.198, reb: 1.637, ast: 0.944, stl: 0.359, blk: -0.541, tpm: 2.448, fgImpact: -0.676, ftImpact: 0.379, to: -0.947 } },
          { name: "Jahari Williamson", min: 28, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -5.01, zScores: { pts: -0.493, reb: -0.793, ast: -0.263, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -1.241, ftImpact: -0.468, to: -0.947 } },
          { name: "Will McClendon", min: 26, pts: 5, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -2.16, zScores: { pts: -0.343, reb: 1.232, ast: 0.944, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: -0.374, ftImpact: -2.629, to: -0.947 } },
          { name: "Oliver Kanden", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -0.642, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: -0.819, ftImpact: 0, to: -0.022 } },
          { name: "Ethan Meuser", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.422, ftImpact: 0, to: 0.904 } },
          { name: "Dontae Russo-Nance", min: 23, pts: 4, reb: 2, ast: 6, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 2.31, zScores: { pts: -0.493, reb: -0.388, ast: 2.755, stl: 1.459, blk: 0.923, tpm: -0.629, fgImpact: -0.374, ftImpact: 0, to: -0.947 } },
          { name: "Anto Balian", min: 12, pts: 8, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 2.31, zScores: { pts: 0.105, reb: 1.637, ast: 0.341, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: 1.693, to: -0.022 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento State Hornets", score: 63,
        players: [

        ]
      }
    },
      {
      id: "401920729",
      line: "Western Illinois Leathernecks 49 @ Iowa Hawkeyes 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WIU", name: "Western Illinois Leathernecks", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 76,
        players: [
          { name: "Cooper Koch", min: 25, pts: 19, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 5.99, zScores: { pts: 1.749, reb: 1.637, ast: -0.263, stl: 0.359, blk: -0.541, tpm: 1.679, fgImpact: 1.854, ftImpact: -0.468, to: -0.022 } },
          { name: "Trevin Jirak", min: 30, pts: 21, reb: 5, ast: 3, stl: 2, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 12, ftm: 2, fta: 2, composite: 8.73, zScores: { pts: 2.048, reb: 0.827, ast: 0.944, stl: 1.459, blk: 0.923, tpm: 1.679, fgImpact: 1.877, ftImpact: 0.847, to: -1.873 } },
          { name: "Tate Sage", min: 25, pts: 8, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: 0.105, reb: 1.637, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: 0.072, ftImpact: 0, to: 0.904 } },
          { name: "Isaia Howard", min: 25, pts: 5, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -0.343, reb: 0.017, ast: 0.944, stl: 0.359, blk: -0.541, tpm: 0.141, fgImpact: 0.048, ftImpact: 0, to: -0.022 } },
          { name: "Kael Combs", min: 19, pts: 4, reb: 3, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: -0.493, reb: 0.017, ast: -0.263, stl: 1.459, blk: 0.923, tpm: -0.629, fgImpact: -0.796, ftImpact: 0, to: -0.947 } },
          { name: "Trey Thompson", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.02, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0.847, to: 0.904 } },
          { name: "Joey Matteoni", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.792, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 0, to: 0.904 } },
          { name: "Cam Manyawu", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.792, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.024, ftImpact: 0, to: 0.904 } },
          { name: "Andrew McKeever", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Jaidyn Coon", min: 15, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.044, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.493, ftImpact: 0, to: 0.904 } },
          { name: "Ty'Reek Coleman", min: 21, pts: 3, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -0.642, reb: -0.793, ast: 1.548, stl: 1.459, blk: -0.541, tpm: 0.141, fgImpact: -2.506, ftImpact: 0, to: -0.022 } },
          { name: "Peyton McCollum", min: 14, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.92, zScores: { pts: -1.09, reb: -0.793, ast: -0.263, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: -0.022 } },
          { name: "Ethan Harris", min: 2, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: -0.642, reb: -1.198, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.445, ftImpact: 0, to: 0.904 } }
        ]
      }
    },
      {
      id: "401909779",
      line: "North Carolina Central Eagles 42 @ Iowa State Cyclones 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCCU", name: "North Carolina Central Eagles", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 93,
        players: [
          { name: "Tre Singleton", min: 29, pts: 16, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 3, composite: 3.66, zScores: { pts: 1.301, reb: 0.422, ast: 0.341, stl: 0.359, blk: 0.923, tpm: -0.629, fgImpact: 1.432, ftImpact: -0.468, to: -0.022 } },
          { name: "Blake Buchanan", min: 24, pts: 17, reb: 11, ast: 1, stl: 3, blk: 3, to: 2, tpm: 0, fgm: 8, fga: 9, ftm: 1, fta: 3, composite: 10.22, zScores: { pts: 1.45, reb: 3.258, ast: -0.263, stl: 2.559, blk: 3.851, tpm: -0.629, fgImpact: 3.142, ftImpact: -2.205, to: -0.947 } },
          { name: "Ryan Prather Jr.", min: 30, pts: 17, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 13, ftm: 3, fta: 3, composite: 4.29, zScores: { pts: 1.45, reb: 1.232, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 2.448, fgImpact: -1.146, ftImpact: 1.27, to: -0.022 } },
          { name: "Tamin Lipsey", min: 28, pts: 13, reb: 5, ast: 9, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 7.74, zScores: { pts: 0.853, reb: 0.827, ast: 4.566, stl: 0.359, blk: -0.541, tpm: 1.679, fgImpact: 0.095, ftImpact: 0.847, to: -0.947 } },
          { name: "Leon Bond III", min: 26, pts: 8, reb: 4, ast: 1, stl: 4, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 1.45, zScores: { pts: 0.105, reb: 0.422, ast: -0.263, stl: 3.658, blk: 0.923, tpm: 0.141, fgImpact: -0.772, ftImpact: -0.891, to: -1.873 } },
          { name: "Dominykas Pleta", min: 16, pts: 12, reb: 10, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 2.25, zScores: { pts: 0.703, reb: 2.853, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: 0.939, ftImpact: 0.379, to: -0.947 } },
          { name: "Taj Manning", min: 11, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.493, reb: 0.017, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.469, ftImpact: 0, to: 0.904 } },
          { name: "Xzavion Mitchell", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.09, reb: -0.793, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0, to: 0.904 } },
          { name: "Jaquan Johnson", min: 13, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.493, reb: -0.793, ast: 0.944, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.374, ftImpact: 0, to: -0.022 } },
          { name: "Jamarion Batemon", min: 19, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.28, zScores: { pts: -0.792, reb: -0.793, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0.847, to: -0.022 } }
        ]
      }
    },
      {
      id: "401917571",
      line: "McNeese Cowboys 75 @ Loyola Marymount Lions 56 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MCN", name: "McNeese Cowboys", score: 75,
        players: [

        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 56,
        players: [
          { name: "Andy Sigiscar", min: 19, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 5, composite: -2.61, zScores: { pts: -0.343, reb: 1.232, ast: -0.263, stl: -0.74, blk: 0.923, tpm: -0.629, fgImpact: 0.445, ftImpact: -1.358, to: -1.873 } },
          { name: "Jevon Porter", min: 28, pts: 4, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -3.01, zScores: { pts: -0.493, reb: 1.232, ast: 0.341, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -2.084, ftImpact: 0.847, to: -0.947 } },
          { name: "Zion Sensley", min: 23, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -0.194, reb: 0.827, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.91, fgImpact: -2.06, ftImpact: 0, to: -0.022 } },
          { name: "All Wright", min: 27, pts: 13, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: 0.853, reb: -0.793, ast: 0.944, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.986, ftImpact: 0, to: -1.873 } },
          { name: "Jasai Miles", min: 34, pts: 13, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 11, ftm: 4, fta: 7, composite: -4.63, zScores: { pts: 0.853, reb: -0.388, ast: -0.263, stl: -0.74, blk: -0.541, tpm: 1.679, fgImpact: -2.037, ftImpact: -2.249, to: -0.947 } },
          { name: "JJ Harris", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.09, reb: -1.198, ast: -0.867, stl: 0.359, blk: -0.541, tpm: -0.629, fgImpact: -0.843, ftImpact: 0, to: 0.904 } },
          { name: "Donovan Rivers", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.02, zScores: { pts: -0.792, reb: -1.198, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0, ftImpact: 0.847, to: 0.904 } },
          { name: "Aaron McBride", min: 26, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 1.31, zScores: { pts: -0.194, reb: 1.232, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: 0.445, ftImpact: 1.693, to: 0.904 } },
          { name: "Zamir Paschal", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -1.09, reb: -0.388, ast: -0.867, stl: -0.74, blk: -0.541, tpm: -0.629, fgImpact: -1.265, ftImpact: 0, to: -0.022 } },
          { name: "Mazi Mosley", min: 27, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -3.14, zScores: { pts: -0.044, reb: -0.388, ast: 0.341, stl: -0.74, blk: -0.541, tpm: 0.141, fgImpact: 0.048, ftImpact: 0.847, to: -2.799 } }
        ]
      }
    }
    ]
  },
    "2026-12-14": {
    games: [
      {
      id: "401921750",
      line: "Stetson Hatters 64 @ Cincinnati Bearcats 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STET", name: "Stetson Hatters", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 89,
        players: [
          { name: "Adlan Elamin", min: 9, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.881, reb: -0.775, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 0.441, ftImpact: 0, to: -0.062 } },
          { name: "Tyler Tejada", min: 34, pts: 12, reb: 6, ast: 1, stl: 1, blk: 4, to: 3, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 4.33, zScores: { pts: 0.66, reb: 0.964, ast: -0.21, stl: 0.593, blk: 3.502, tpm: 0.891, fgImpact: -0.289, ftImpact: 0, to: -1.778 } },
          { name: "Riley Allenspach", min: 19, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 1.34, zScores: { pts: 0.814, reb: 0.617, ast: -0.76, stl: -0.685, blk: -0.341, tpm: 0.891, fgImpact: 1.79, ftImpact: -0.924, to: -0.062 } },
          { name: "Elijah Perryman", min: 23, pts: 2, reb: 1, ast: 8, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.881, reb: -0.775, ast: 3.638, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: -0.39, ftImpact: 0, to: -1.778 } },
          { name: "MJ Collins Jr.", min: 28, pts: 19, reb: 15, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 8.25, zScores: { pts: 1.738, reb: 4.095, ast: 1.439, stl: 0.593, blk: -0.341, tpm: 0.113, fgImpact: 1.45, ftImpact: 0.945, to: -1.778 } },
          { name: "David Iweze", min: 11, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.573, reb: -0.079, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.882, ftImpact: 0, to: 0.796 } },
          { name: "Amani Lyles", min: 14, pts: 6, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 0.04, zScores: { pts: -0.265, reb: 1.312, ast: -0.76, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: -0.806, ftImpact: 1.889, to: -0.92 } },
          { name: "Trevian Carson", min: 13, pts: 3, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.727, reb: -0.775, ast: 0.34, stl: -0.685, blk: 0.62, tpm: 0.113, fgImpact: -1.637, ftImpact: 0, to: 0.796 } },
          { name: "Eric Mahaffey", min: 10, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -4.62, zScores: { pts: -0.727, reb: -0.079, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.39, ftImpact: -2.319, to: 0.796 } },
          { name: "Tylen Riley", min: 20, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: -1.73, zScores: { pts: 0.351, reb: -0.775, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: -1.561, ftImpact: 0.945, to: -0.062 } },
          { name: "Myles Colvin", min: 19, pts: 15, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 1.42, zScores: { pts: 1.122, reb: -0.427, ast: -0.76, stl: -0.685, blk: -0.341, tpm: 2.448, fgImpact: 0.102, ftImpact: 0.021, to: -0.062 } }
        ]
      }
    },
      {
      id: "401920764",
      line: "Charleston Cougars 74 @ Belmont Bruins 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COFC", name: "Charleston Cougars", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: 81,
        players: [
          { name: "Vincent Neugebauer", min: 21, pts: 10, reb: 8, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 3.23, zScores: { pts: 0.351, reb: 1.66, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 0.102, ftImpact: 0.945, to: 0.796 } },
          { name: "Ethan Sage", min: 19, pts: 1, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 4, composite: -6.96, zScores: { pts: -1.035, reb: 1.312, ast: 0.34, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -1.247, ftImpact: -3.715, to: -0.92 } },
          { name: "Jack Smiley", min: 25, pts: 10, reb: 2, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 2.18, zScores: { pts: 0.351, reb: -0.427, ast: 1.439, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: 0.076, ftImpact: 0.021, to: -0.92 } },
          { name: "Jabez Jenkins", min: 29, pts: 21, reb: 7, ast: 0, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 8, fga: 13, ftm: 3, fta: 4, composite: 8.35, zScores: { pts: 2.046, reb: 1.312, ast: -0.76, stl: 1.87, blk: 1.581, tpm: 0.891, fgImpact: 1.45, ftImpact: 0.021, to: -0.062 } },
          { name: "Isaiah West", min: 18, pts: 9, reb: 4, ast: 1, stl: 2, blk: 0, to: 6, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -3.55, zScores: { pts: 0.197, reb: 0.269, ast: -0.21, stl: 1.87, blk: -0.341, tpm: -0.665, fgImpact: -0.339, ftImpact: 0.021, to: -4.352 } },
          { name: "Eoin Dillon", min: 21, pts: 3, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.727, reb: -0.775, ast: -0.76, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: 0.441, ftImpact: 0, to: -0.062 } },
          { name: "Kayden Fish", min: 19, pts: 7, reb: 7, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -1.39, zScores: { pts: -0.111, reb: 1.312, ast: 0.89, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.908, ftImpact: -0.924, to: -1.778 } },
          { name: "Matthew Zobrist", min: 11, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -0.727, reb: -0.775, ast: -0.21, stl: 0.593, blk: -0.341, tpm: 0.113, fgImpact: -0.39, ftImpact: 0, to: -0.062 } },
          { name: "Aleksa Ristic", min: 19, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: 0.043, reb: -0.079, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.102, ftImpact: 0, to: -1.778 } },
          { name: "Cooper Haynes", min: 18, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.49, zScores: { pts: 0.197, reb: -0.427, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 1.669, fgImpact: 0.492, ftImpact: 0, to: 0.796 } }
        ]
      }
    },
      {
      id: "401919036",
      line: "Cameron Aggies 65 @ Wichita State Shockers 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAMR", name: "Cameron Aggies", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 102,
        players: [
          { name: "Dillon Battie", min: 14, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 3, composite: -2.24, zScores: { pts: 0.66, reb: 0.617, ast: -0.76, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.543, ftImpact: -2.319, to: -0.062 } },
          { name: "Emmanuel Okorafor", min: 19, pts: 4, reb: 4, ast: 0, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 3.27, zScores: { pts: -0.573, reb: 0.269, ast: -0.76, stl: -0.685, blk: 3.502, tpm: -0.665, fgImpact: 0.441, ftImpact: 0.945, to: 0.796 } },
          { name: "Kenyon Giles", min: 17, pts: 15, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 6, ftm: 1, fta: 1, composite: 5.69, zScores: { pts: 1.122, reb: -0.427, ast: -0.76, stl: 0.593, blk: -0.341, tpm: 2.448, fgImpact: 1.79, ftImpact: 0.472, to: 0.796 } },
          { name: "Bryce Heard", min: 16, pts: 9, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: 0.197, reb: -0.079, ast: 1.989, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.933, ftImpact: 0, to: 0.796 } },
          { name: "Jahari Long", min: 16, pts: 6, reb: 2, ast: 6, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.56, zScores: { pts: -0.265, reb: -0.427, ast: 2.539, stl: -0.685, blk: -0.341, tpm: 0.891, fgImpact: 0.051, ftImpact: 0, to: 0.796 } },
          { name: "Jaret Valencia", min: 12, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.111, reb: 0.617, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.492, ftImpact: 0, to: -0.92 } },
          { name: "Henry Thengvall", min: 9, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: 0.57, zScores: { pts: 0.197, reb: -0.775, ast: -0.76, stl: -0.685, blk: 0.62, tpm: 1.669, fgImpact: 0.908, ftImpact: -1.396, to: 0.796 } },
          { name: "Cyr Malonga", min: 19, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.61, zScores: { pts: -0.573, reb: 0.964, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.051, ftImpact: -1.396, to: 0.796 } },
          { name: "Desmeon Jones", min: 10, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.16, zScores: { pts: -0.419, reb: -0.427, ast: 0.34, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.466, ftImpact: 0, to: 0.796 } },
          { name: "Jordan Frison", min: 17, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: -1.03, zScores: { pts: 0.351, reb: -0.079, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.492, ftImpact: 1.889, to: -1.778 } },
          { name: "Tyrus Rathan-Mayes", min: 10, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.55, zScores: { pts: -0.881, reb: -0.775, ast: 0.89, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.831, ftImpact: 0.945, to: 0.796 } },
          { name: "Joy Ighovodja", min: 9, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.727, reb: -1.122, ast: -0.76, stl: 0.593, blk: -0.341, tpm: 0.113, fgImpact: -1.222, ftImpact: 0, to: -0.062 } },
          { name: "TJ Williams", min: 17, pts: 5, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 5, composite: -2.05, zScores: { pts: -0.419, reb: 0.269, ast: 0.34, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.025, ftImpact: -1.375, to: 0.796 } },
          { name: "Michael Gray Jr.", min: 15, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.506, reb: -0.079, ast: -0.76, stl: 0.593, blk: -0.341, tpm: 1.669, fgImpact: -0.314, ftImpact: 0, to: 0.796 } }
        ]
      }
    },
      {
      id: "401924924",
      line: "Winthrop Eagles 79 @ Wyoming Cowboys 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WIN", name: "Winthrop Eagles", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 88,
        players: [
          { name: "Neil Summers", min: 11, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.75, zScores: { pts: -0.265, reb: -0.427, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.051, ftImpact: -0.451, to: 0.796 } },
          { name: "Nasir Meyer", min: 33, pts: 24, reb: 5, ast: 4, stl: 0, blk: 2, to: 2, tpm: 4, fgm: 8, fga: 18, ftm: 4, fta: 6, composite: 5.46, zScores: { pts: 2.508, reb: 0.617, ast: 1.439, stl: -0.685, blk: 1.581, tpm: 2.448, fgImpact: -0.628, ftImpact: -0.903, to: -0.92 } },
          { name: "Uriyah Rojas", min: 32, pts: 9, reb: 6, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 1.69, zScores: { pts: 0.197, reb: 0.964, ast: 1.989, stl: -0.685, blk: -0.341, tpm: 0.891, fgImpact: -0.339, ftImpact: -0.924, to: -0.062 } },
          { name: "Khaden Bennett", min: 23, pts: 15, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 3, fta: 5, composite: 2.14, zScores: { pts: 1.122, reb: 0.269, ast: 0.89, stl: 1.87, blk: -0.341, tpm: 0.891, fgImpact: -1.12, ftImpact: -1.375, to: -0.062 } },
          { name: "Parker Gerrits", min: 27, pts: 10, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.04, zScores: { pts: 0.351, reb: 0.617, ast: -0.21, stl: 1.87, blk: 0.62, tpm: 0.891, fgImpact: 0.102, ftImpact: 0, to: 0.796 } },
          { name: "Gavin Gores", min: 18, pts: 10, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 8, fta: 9, composite: 1.31, zScores: { pts: 0.351, reb: 0.617, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.39, ftImpact: 2.382, to: 0.796 } },
          { name: "Renars Sondors", min: 11, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.15, zScores: { pts: -1.035, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: -0.924, to: 0.796 } },
          { name: "Mike Mora", min: 16, pts: 0, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: -1.189, reb: 0.269, ast: 0.34, stl: 0.593, blk: 0.62, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: 0.796 } },
          { name: "Linus Ruf", min: 8, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.15, zScores: { pts: -0.727, reb: -0.427, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.441, ftImpact: -0.924, to: -0.062 } },
          { name: "Madden Smiley", min: 13, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.265, reb: -0.775, ast: -0.76, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: -0.339, ftImpact: 0, to: 0.796 } },
          { name: "Canin Jefferson", min: 8, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: -0.573, reb: -1.122, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 0.882, ftImpact: 0, to: 0.796 } }
        ]
      }
    },
      {
      id: "401925945",
      line: "Denver Pioneers 78 @ Utah Tech Trailblazers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 78,
        players: [
          { name: "Oskar Stumer", min: 22, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: -1.22, zScores: { pts: 0.506, reb: -0.079, ast: -0.76, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 1.374, ftImpact: -0.924, to: -0.92 } },
          { name: "Harry Bates", min: 22, pts: 3, reb: 10, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -2.61, zScores: { pts: -0.727, reb: 2.356, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.806, ftImpact: -0.924, to: -0.062 } },
          { name: "Shaun Wysocki", min: 36, pts: 21, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 10, fga: 14, ftm: 1, fta: 4, composite: 0.74, zScores: { pts: 2.046, reb: 1.312, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 2.748, ftImpact: -3.715, to: 0.796 } },
          { name: "Carson Johnson", min: 35, pts: 12, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: -0.95, zScores: { pts: 0.66, reb: -1.122, ast: 1.439, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -1.12, ftImpact: 0.945, to: -0.062 } },
          { name: "Kam Martin", min: 32, pts: 13, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: 0.814, reb: -0.427, ast: -0.21, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: -0.263, ftImpact: 0, to: 0.796 } },
          { name: "Jordan Rogers", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -0.881, reb: -0.079, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.025, ftImpact: 0, to: -0.92 } },
          { name: "Spencer Mahoney", min: 16, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: 0.506, reb: -0.079, ast: -0.21, stl: 0.593, blk: -0.341, tpm: 0.113, fgImpact: -0.289, ftImpact: 0, to: -0.92 } },
          { name: "Baba Mbengue", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.189, reb: -0.427, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "Will Kirsch", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: -0.062 } },
          { name: "Logan Threatt", min: 11, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.27, zScores: { pts: -0.419, reb: -1.122, ast: 0.34, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.051, ftImpact: 0, to: 0.796 } }
        ]
      },
      home: {
        abbr: "UTU", name: "Utah Tech Trailblazers", score: 89,
        players: [

        ]
      }
    },
      {
      id: "401917573",
      line: "Santa Clara Broncos 84 @ McNeese Cowboys 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 84,
        players: [
          { name: "Elijah Mahi", min: 33, pts: 25, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 19, ftm: 0, fta: 0, composite: 5.71, zScores: { pts: 2.662, reb: 1.312, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 3.226, fgImpact: 0.67, ftImpact: 0, to: -0.92 } },
          { name: "Sidi Gueye", min: 22, pts: 5, reb: 4, ast: 1, stl: 1, blk: 7, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 6.29, zScores: { pts: -0.419, reb: 0.269, ast: -0.21, stl: 0.593, blk: 6.385, tpm: -0.665, fgImpact: 0.466, ftImpact: -0.924, to: 0.796 } },
          { name: "Brad Longcor III", min: 31, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: -1.12, zScores: { pts: 0.66, reb: 0.269, ast: 0.89, stl: 0.593, blk: -0.341, tpm: 0.891, fgImpact: -2.392, ftImpact: 0.945, to: -2.636 } },
          { name: "KJ Cochran", min: 17, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.573, reb: -0.427, ast: -0.21, stl: -0.685, blk: 0.62, tpm: -0.665, fgImpact: -0.365, ftImpact: 0, to: -0.92 } },
          { name: "Jake Ensminger", min: 30, pts: 4, reb: 4, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -0.24, zScores: { pts: -0.573, reb: 0.269, ast: 1.439, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: -0.365, ftImpact: -1.396, to: 0.796 } },
          { name: "Chris Tadjo", min: 18, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.36, zScores: { pts: -0.419, reb: 0.617, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.882, ftImpact: -0.924, to: -0.062 } },
          { name: "Thierry Darlan", min: 14, pts: 6, reb: 2, ast: 4, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: 3.16, zScores: { pts: -0.265, reb: -0.427, ast: 1.439, stl: -0.685, blk: 1.581, tpm: 0.113, fgImpact: -0.806, ftImpact: 1.417, to: 0.796 } },
          { name: "Fedor Zugic", min: 23, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 7, fta: 8, composite: 3.39, zScores: { pts: 1.122, reb: 0.269, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.891, fgImpact: 0.492, ftImpact: 1.91, to: -0.062 } },
          { name: "David Castillo", min: 12, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: 0.043, reb: -0.775, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.891, fgImpact: 0.908, ftImpact: 0, to: -1.778 } }
        ]
      },
      home: {
        abbr: "MCN", name: "McNeese Cowboys", score: 86,
        players: [

        ]
      }
    },
      {
      id: "401911527",
      line: "California Baptist Lancers 53 @ UC Davis Aggies 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CBU", name: "California Baptist Lancers", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 71,
        players: [
          { name: "Isaiah Chappell", min: 20, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.265, reb: -0.079, ast: -0.76, stl: 0.593, blk: -0.341, tpm: 0.891, fgImpact: -1.196, ftImpact: 0, to: -0.062 } },
          { name: "Ylan Esso-Essis", min: 25, pts: 8, reb: 5, ast: 1, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 2.79, zScores: { pts: 0.043, reb: 0.617, ast: -0.21, stl: 3.148, blk: 0.62, tpm: -0.665, fgImpact: -1.561, ftImpact: 0, to: 0.796 } },
          { name: "Jalen Stokes", min: 23, pts: 8, reb: 11, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: 0.043, reb: 2.703, ast: -0.21, stl: 1.87, blk: -0.341, tpm: -0.665, fgImpact: 0.102, ftImpact: 0, to: -1.778 } },
          { name: "Brayden Fagbemi", min: 25, pts: 5, reb: 5, ast: 9, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 6.46, zScores: { pts: -0.419, reb: 0.617, ast: 4.188, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: -0.365, ftImpact: 0, to: 0.796 } },
          { name: "Connor Sevilla", min: 28, pts: 28, reb: 1, ast: 0, stl: 3, blk: 0, to: 3, tpm: 8, fgm: 10, fga: 14, ftm: 0, fta: 0, composite: 10.93, zScores: { pts: 3.124, reb: -0.775, ast: -0.76, stl: 3.148, blk: -0.341, tpm: 5.56, fgImpact: 2.748, ftImpact: 0, to: -1.778 } },
          { name: "Julian Dabrowski", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: 0.796 } },
          { name: "Nnadalu Noble", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.189, reb: -1.122, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: 0.796 } },
          { name: "Omer Suljanovic", min: 10, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: -0.573, reb: -1.122, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 0.025, ftImpact: 0.945, to: -0.062 } },
          { name: "Veniamin Abosi", min: 12, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -0.727, reb: -0.427, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: -1.222, ftImpact: 0, to: -0.062 } },
          { name: "Aleks Szymczyk", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.881, reb: -0.775, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.441, ftImpact: 0, to: 0.796 } },
          { name: "Koby Moir", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "Chase Rawlins", min: 16, pts: 0, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -1.189, reb: -0.775, ast: 1.439, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: -0.062 } },
          { name: "Clarence Massamba", min: 20, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.419, reb: 0.269, ast: -0.76, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.051, ftImpact: 0, to: -0.92 } },
          { name: "Caspian Jones", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.881, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.025, ftImpact: 0, to: 0.796 } }
        ]
      }
    },
      {
      id: "401921737",
      line: "Arizona State Sun Devils 81 @ Oregon State Beavers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 81,
        players: [
          { name: "Paulius Murauskas", min: 37, pts: 25, reb: 8, ast: 6, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 19, ftm: 7, fta: 9, composite: 4.84, zScores: { pts: 2.662, reb: 1.66, ast: 2.539, stl: 0.593, blk: -0.341, tpm: 0.891, fgImpact: -1.044, ftImpact: 0.514, to: -2.636 } },
          { name: "Ben Defty", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.881, reb: -0.079, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.025, ftImpact: 0, to: 0.796 } },
          { name: "Joel Foxwell", min: 40, pts: 16, reb: 5, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 20, ftm: 3, fta: 3, composite: 1.75, zScores: { pts: 1.276, reb: 0.617, ast: 0.89, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: -3.173, ftImpact: 1.417, to: -0.92 } },
          { name: "Dillan Shaw", min: 38, pts: 10, reb: 13, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 13, ftm: 1, fta: 2, composite: 4, zScores: { pts: 0.351, reb: 3.399, ast: 1.989, stl: 0.593, blk: -0.341, tpm: 0.113, fgImpact: -1.977, ftImpact: -0.924, to: 0.796 } },
          { name: "Emmanuel Innocenti", min: 27, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -0.419, reb: -0.427, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: 0.051, ftImpact: 0, to: 0.796 } },
          { name: "Jonathan Griman", min: 23, pts: 14, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 1.59, zScores: { pts: 0.968, reb: 0.269, ast: -0.76, stl: -0.685, blk: 0.62, tpm: -0.665, fgImpact: 1.815, ftImpact: 0.945, to: -0.92 } },
          { name: "Filip Malesevic", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "JRob Croy", min: 18, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: 0.197, reb: -0.427, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 1.669, fgImpact: 0.076, ftImpact: 0, to: 0.796 } }
        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 83,
        players: [
          { name: "DeShawn Gory", min: 23, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.48, zScores: { pts: -0.573, reb: -0.775, ast: 0.34, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.806, ftImpact: 0.945, to: -0.92 } },
          { name: "Xavion Staton", min: 19, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: 0.197, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: 1.669, fgImpact: 1.323, ftImpact: 0, to: 0.796 } },
          { name: "Dennis Evans", min: 21, pts: 5, reb: 5, ast: 0, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 4.29, zScores: { pts: -0.419, reb: 0.617, ast: -0.76, stl: -0.685, blk: 4.463, tpm: -0.665, fgImpact: 0.466, ftImpact: 0.472, to: 0.796 } },
          { name: "Josiah Lake II", min: 29, pts: 20, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 5, fta: 5, composite: 2.75, zScores: { pts: 1.892, reb: -0.079, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: -0.238, ftImpact: 2.361, to: -0.062 } },
          { name: "Daniel Freitag", min: 35, pts: 23, reb: 8, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 14, ftm: 8, fta: 9, composite: 8.43, zScores: { pts: 2.354, reb: 1.66, ast: 1.989, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: 0.178, ftImpact: 2.382, to: -1.778 } },
          { name: "Peteris Pinnis", min: 19, pts: 8, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.24, zScores: { pts: 0.043, reb: 1.312, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.908, ftImpact: 0.945, to: -0.062 } },
          { name: "Jackson Rasmussen", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "Chris Johnson", min: 24, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.111, reb: 0.269, ast: 0.34, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: -2.833, ftImpact: 0, to: -0.062 } },
          { name: "Legend Smiley", min: 27, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 0.91, zScores: { pts: -0.111, reb: 0.269, ast: -0.21, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: -0.806, ftImpact: 1.889, to: 0.796 } }
        ]
      }
    },
      {
      id: "401921730",
      line: "Northern Colorado Bears 80 @ Stanford Cardinal 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCO", name: "Northern Colorado Bears", score: 80,
        players: [

        ]
      },
      home: {
        abbr: "Stan", name: "Stanford Cardinal", score: 92,
        players: [
          { name: "Aidan Cammann", min: 15, pts: 3, reb: 2, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.82, zScores: { pts: -0.727, reb: -0.427, ast: -0.21, stl: -0.685, blk: 1.581, tpm: -0.665, fgImpact: 0.441, ftImpact: -0.924, to: 0.796 } },
          { name: "Evan Stinson", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: 0.796 } },
          { name: "Nick Townsend", min: 30, pts: 22, reb: 8, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 14, ftm: 3, fta: 3, composite: 9.09, zScores: { pts: 2.2, reb: 1.66, ast: 0.34, stl: 1.87, blk: -0.341, tpm: 0.113, fgImpact: 1.891, ftImpact: 1.417, to: -0.062 } },
          { name: "Aziz Olajuwon", min: 26, pts: 7, reb: 0, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -1.51, zScores: { pts: -0.111, reb: -1.122, ast: -0.76, stl: 1.87, blk: 0.62, tpm: 0.113, fgImpact: -1.612, ftImpact: -0.451, to: -0.062 } },
          { name: "Julius Price", min: 32, pts: 21, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 14, ftm: 8, fta: 10, composite: 1.29, zScores: { pts: 2.046, reb: -0.427, ast: 0.34, stl: -0.685, blk: -0.341, tpm: 0.113, fgImpact: -0.679, ftImpact: 0.987, to: -0.062 } },
          { name: "Drew Anderson", min: 3, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.573, reb: 0.269, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0.466, ftImpact: 0, to: -0.062 } },
          { name: "Kristers Skrinda", min: 20, pts: 9, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 3.35, zScores: { pts: 0.197, reb: 0.617, ast: -0.76, stl: 0.593, blk: 0.62, tpm: 0.891, fgImpact: 1.323, ftImpact: -0.924, to: 0.796 } },
          { name: "Donavin Young", min: 11, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 0.67, zScores: { pts: 0.66, reb: -0.079, ast: -0.76, stl: -0.685, blk: 0.62, tpm: 0.113, fgImpact: 1.79, ftImpact: -0.924, to: -0.062 } },
          { name: "Tallis Toure", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: 0.62, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "Myles Jones", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.189, reb: -1.122, ast: -0.76, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: 0, ftImpact: 0, to: 0.796 } },
          { name: "Elias Obenyah", min: 18, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.44, zScores: { pts: 0.043, reb: -0.775, ast: -0.21, stl: 0.593, blk: -0.341, tpm: -0.665, fgImpact: 0.908, ftImpact: 0.945, to: -0.062 } },
          { name: "Isaiah Rogers", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.189, reb: -1.122, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.831, ftImpact: 0, to: 0.796 } },
          { name: "Anthony Batson Jr.", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.189, reb: -1.122, ast: -0.21, stl: -0.685, blk: -0.341, tpm: -0.665, fgImpact: -0.416, ftImpact: 0, to: 0.796 } },
          { name: "Christian Bliss", min: 26, pts: 6, reb: 3, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 4.63, zScores: { pts: -0.265, reb: -0.079, ast: 1.989, stl: 1.87, blk: -0.341, tpm: -0.665, fgImpact: 1.323, ftImpact: 0, to: 0.796 } }
        ]
      }
    }
    ]
  },
    "2026-12-15": {
    games: [
      {
      id: "401909570",
      line: "Campbell Fighting Camels 69 @ Duke Blue Devils 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAM", name: "Campbell Fighting Camels", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "Duke", name: "Duke Blue Devils", score: 80,
        players: [
          { name: "Dame Sarr", min: 31, pts: 8, reb: 4, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -2.45, zScores: { pts: 0.055, reb: 0.288, ast: -0.309, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: -1.176, ftImpact: 0.269, to: -1.579 } },
          { name: "Joaquim Boumtje Boumtje", min: 18, pts: 7, reb: 6, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.09, reb: 1.027, ast: 0.156, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: -0.367, ftImpact: 0, to: -0.762 } },
          { name: "Patrick Ngongba II", min: 6, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.811, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: -0.762 } },
          { name: "John Blackwell", min: 31, pts: 17, reb: 10, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 3, fta: 5, composite: 5.03, zScores: { pts: 1.354, reb: 2.504, ast: 0.622, stl: -0.753, blk: 0.673, tpm: 0.828, fgImpact: 0.465, ftImpact: -0.722, to: 0.055 } },
          { name: "Cayden Boozer", min: 25, pts: 14, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: 0.921, reb: 0.288, ast: 1.087, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 0.065, ftImpact: 0, to: -0.762 } },
          { name: "Cameron Williams", min: 12, pts: 5, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: -0.378, reb: 0.657, ast: -0.774, stl: -0.753, blk: 1.852, tpm: 0.084, fgImpact: 0.022, ftImpact: 0, to: 0.055 } },
          { name: "Drew Scharnowski", min: 9, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -0.811, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.055 } },
          { name: "Sebastian Wilkins", min: 17, pts: 5, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 1.21, zScores: { pts: -0.378, reb: -0.081, ast: -0.309, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 0.421, ftImpact: 0.42, to: 0.872 } },
          { name: "Bryson Howard", min: 17, pts: 1, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -2.74, zScores: { pts: -0.956, reb: 1.027, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: -1.598, ftImpact: -0.571, to: 0.872 } },
          { name: "Deron Rippey Jr.", min: 20, pts: 12, reb: 1, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.9, zScores: { pts: 0.632, reb: -0.82, ast: 0.156, stl: 2.276, blk: -0.506, tpm: 0.828, fgImpact: 0.443, ftImpact: 0.839, to: 0.055 } },
          { name: "Caleb Foster", min: 14, pts: 7, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.79, zScores: { pts: -0.09, reb: -0.82, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -0.788, ftImpact: 1.678, to: -0.762 } }
        ]
      }
    },
      {
      id: "401920689",
      line: "Delaware State Hornets 54 @ UConn Huskies 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DSU", name: "Delaware State Hornets", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "UConn", name: "UConn Huskies", score: 97,
        players: [
          { name: "Colben Landrew", min: 29, pts: 11, reb: 5, ast: 6, stl: 4, blk: 5, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 5, composite: 10.94, zScores: { pts: 0.488, reb: 0.657, ast: 2.018, stl: 3.286, blk: 5.388, tpm: -0.66, fgImpact: 1.242, ftImpact: -0.722, to: -0.762 } },
          { name: "Jayden Ross", min: 31, pts: 15, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 1.79, zScores: { pts: 1.065, reb: 0.288, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.864, ftImpact: 0.42, to: -1.579 } },
          { name: "Na'jai Hines", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.523, reb: 0.288, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.022, ftImpact: 0, to: 0.872 } },
          { name: "Braylon Mullins", min: 27, pts: 23, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 13, ftm: 6, fta: 6, composite: 6.59, zScores: { pts: 2.22, reb: 0.657, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 0.475, ftImpact: 2.518, to: -0.762 } },
          { name: "Silas Demary Jr.", min: 30, pts: 17, reb: 1, ast: 8, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 6.68, zScores: { pts: 1.354, reb: -0.82, ast: 2.948, stl: 0.257, blk: 0.673, tpm: 2.316, fgImpact: 0.465, ftImpact: -0.571, to: 0.055 } },
          { name: "Egor Amosov", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } },
          { name: "Jacob Ross", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } },
          { name: "Isaiah Shaw", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Oskar Giltay", min: 26, pts: 21, reb: 13, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 9, fta: 10, composite: 9, zScores: { pts: 1.931, reb: 3.612, ast: -0.309, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 1.663, ftImpact: 2.786, to: 0.055 } },
          { name: "Junior County", min: 19, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -2.42, zScores: { pts: -0.234, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -1.176, ftImpact: 0.42, to: 0.872 } },
          { name: "Nils Machowski", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.055 } },
          { name: "Jaye Nash", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } }
        ]
      }
    },
      {
      id: "401921137",
      line: "Incarnate Word Cardinals 35 @ Texas Tech Red Raiders 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIW", name: "Incarnate Word Cardinals", score: 35,
        players: [

        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 79,
        players: [
          { name: "Jamichael Stillwell", min: 33, pts: 10, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: -0.2, zScores: { pts: 0.343, reb: 0.657, ast: 0.622, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 1.641, ftImpact: -1.141, to: -1.579 } },
          { name: "Josiah Moseley", min: 16, pts: 8, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.055, reb: 0.288, ast: 0.156, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 1.242, ftImpact: 0, to: 0.055 } },
          { name: "Damarion Dennis", min: 34, pts: 17, reb: 5, ast: 2, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 5.59, zScores: { pts: 1.354, reb: 0.657, ast: 0.156, stl: 2.276, blk: 0.673, tpm: 0.084, fgImpact: 0.465, ftImpact: 0.688, to: -0.762 } },
          { name: "Cruz Davis", min: 34, pts: 11, reb: 2, ast: 7, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 4.56, zScores: { pts: 0.488, reb: -0.451, ast: 2.483, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: 0.454, ftImpact: 0.42, to: 0.055 } },
          { name: "Dra Gibbs-Lawhorn", min: 25, pts: 13, reb: 5, ast: 0, stl: 3, blk: 2, to: 3, tpm: 3, fgm: 5, fga: 17, ftm: 0, fta: 0, composite: 2.04, zScores: { pts: 0.776, reb: 0.657, ast: -0.774, stl: 2.276, blk: 1.852, tpm: 1.572, fgImpact: -2.741, ftImpact: 0, to: -1.579 } },
          { name: "Trey Hall", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.667, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Bassala Bagayoko", min: 14, pts: 6, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: -0.234, reb: 1.396, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.831, ftImpact: 0, to: 0.055 } },
          { name: "LaTrell Hoover", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Marial Akuentok", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Amari Barrett", min: 17, pts: 6, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.234, reb: -0.081, ast: -0.774, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.033, ftImpact: 0, to: 0.872 } },
          { name: "DaKari Spear", min: 22, pts: 5, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.378, reb: 0.288, ast: 0.156, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -0.777, ftImpact: 0, to: 0.055 } }
        ]
      }
    },
      {
      id: "401920754",
      line: "Youngstown State Penguins 64 @ Ole Miss Rebels 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "YSU", name: "Youngstown State Penguins", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 94,
        players: [
          { name: "Micah Handlogten", min: 17, pts: 2, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -0.811, reb: -0.451, ast: -0.309, stl: 0.257, blk: 1.852, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.872 } },
          { name: "Ben Henshall", min: 25, pts: 22, reb: 1, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 10, fga: 16, ftm: 1, fta: 2, composite: 4.9, zScores: { pts: 2.076, reb: -0.82, ast: 0.622, stl: 0.257, blk: 0.673, tpm: 0.084, fgImpact: 1.706, ftImpact: -0.571, to: 0.872 } },
          { name: "Ilias Kamardine", min: 29, pts: 14, reb: 2, ast: 11, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 7.11, zScores: { pts: 0.921, reb: -0.451, ast: 4.344, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 1.663, ftImpact: 0, to: 0.055 } },
          { name: "Adam Clark", min: 31, pts: 5, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -0.9, zScores: { pts: -0.378, reb: 1.027, ast: 1.087, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.378, ftImpact: 0.42, to: -0.762 } },
          { name: "Corey Stephenson", min: 30, pts: 11, reb: 6, ast: 7, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 3, composite: 5.04, zScores: { pts: 0.488, reb: 1.027, ast: 2.483, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.454, ftImpact: -1.561, to: 0.872 } },
          { name: "Daniel Patton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Christian Brown", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.16, zScores: { pts: -0.523, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0.839, to: 0.055 } },
          { name: "Roman Siulepa", min: 11, pts: 10, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.3, zScores: { pts: 0.343, reb: -0.081, ast: -0.309, stl: 1.267, blk: 0.673, tpm: 0.084, fgImpact: 0.842, ftImpact: -0.571, to: 0.055 } },
          { name: "Santiago Trouet", min: 17, pts: 11, reb: 3, ast: 1, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.04, zScores: { pts: 0.488, reb: -0.081, ast: -0.309, stl: 2.276, blk: 0.673, tpm: 0.084, fgImpact: 0.853, ftImpact: 0, to: 0.055 } },
          { name: "Dasear Haskins", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.055 } },
          { name: "Stefan Cicic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Zach Day", min: 3, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.1, reb: -0.82, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Jaron Saulsberry", min: 2, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.811, reb: -1.189, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Yohance Connor", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Patton Pinkins", min: 18, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.18, zScores: { pts: 0.488, reb: -0.82, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 1.652, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401921744",
      line: "Weber State Wildcats 57 @ BYU Cougars 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WEB", name: "Weber State Wildcats", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: 106,
        players: [
          { name: "Bruce Branch III", min: 25, pts: 24, reb: 7, ast: 3, stl: 4, blk: 1, to: 3, tpm: 1, fgm: 9, fga: 15, ftm: 5, fta: 7, composite: 8.26, zScores: { pts: 2.364, reb: 1.396, ast: 0.622, stl: 3.286, blk: 0.673, tpm: 0.084, fgImpact: 1.296, ftImpact: 0.117, to: -1.579 } },
          { name: "Jake Wahlin", min: 16, pts: 3, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -1.18, zScores: { pts: -0.667, reb: 0.657, ast: 0.622, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -1.187, ftImpact: -0.571, to: 0.872 } },
          { name: "Jaxon Kohler", min: 19, pts: 22, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 7, fga: 11, ftm: 4, fta: 4, composite: 8.5, zScores: { pts: 2.076, reb: 1.027, ast: 0.156, stl: -0.753, blk: 0.673, tpm: 2.316, fgImpact: 1.274, ftImpact: 1.678, to: 0.055 } },
          { name: "Tyler Betsey", min: 25, pts: 6, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.26, zScores: { pts: -0.234, reb: 2.135, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -0.777, ftImpact: 0, to: 0.872 } },
          { name: "Robert Wright III", min: 27, pts: 21, reb: 4, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 16, ftm: 3, fta: 4, composite: 4.28, zScores: { pts: 1.931, reb: 0.288, ast: 1.552, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: 0.897, ftImpact: 0.269, to: -0.762 } },
          { name: "Dovydas Buika", min: 7, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.667, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Dean Rueckert", min: 17, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -3.31, zScores: { pts: -0.811, reb: -0.451, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.997, ftImpact: 0.839, to: 0.872 } },
          { name: "Khadim Mboup", min: 17, pts: 7, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.6, zScores: { pts: -0.09, reb: 0.288, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 1.231, ftImpact: -0.571, to: 0.055 } },
          { name: "Brody Kozlowski", min: 8, pts: 0, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -1.1, reb: -0.451, ast: -0.309, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Dawson Baker", min: 13, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.1, reb: -1.189, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Petar Ostojic", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.811, reb: -0.451, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.872 } },
          { name: "Nate Pickens", min: 22, pts: 16, reb: 0, ast: 2, stl: 5, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 8.82, zScores: { pts: 1.209, reb: -1.189, ast: 0.156, stl: 4.296, blk: -0.506, tpm: 2.316, fgImpact: 1.663, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401916322",
      line: "Stony Brook Seawolves 76 @ Ohio State Buckeyes 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STBK", name: "Stony Brook Seawolves", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 99,
        players: [
          { name: "Andrija Jelavic", min: 24, pts: 13, reb: 9, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 6.41, zScores: { pts: 0.776, reb: 2.135, ast: 1.087, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 1.663, ftImpact: 0.42, to: 0.055 } },
          { name: "Anthony Thompson", min: 23, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -3.95, zScores: { pts: -0.811, reb: 0.288, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: -0.99, to: -0.762 } },
          { name: "Amare Bynum", min: 31, pts: 29, reb: 4, ast: 3, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 11, fga: 18, ftm: 5, fta: 8, composite: 7.64, zScores: { pts: 3.086, reb: 0.288, ast: 0.622, stl: -0.753, blk: 1.852, tpm: 0.828, fgImpact: 1.717, ftImpact: -0.873, to: 0.872 } },
          { name: "John Mobley Jr.", min: 31, pts: 18, reb: 4, ast: 7, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 5.94, zScores: { pts: 1.498, reb: 0.288, ast: 2.483, stl: -0.753, blk: -0.506, tpm: 1.572, fgImpact: 0.864, ftImpact: 1.259, to: -0.762 } },
          { name: "Curtis Givens III", min: 23, pts: 0, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -2.62, zScores: { pts: -1.1, reb: 0.657, ast: -0.774, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: -1.981, to: 0.872 } },
          { name: "Lee Aaliya", min: 14, pts: 8, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 2, composite: -1.26, zScores: { pts: 0.055, reb: -0.451, ast: 0.156, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 1.641, ftImpact: -1.981, to: 0.055 } },
          { name: "Alex Smith", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Ivan Njegovan", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.811, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Jimmie Williams", min: 27, pts: 20, reb: 1, ast: 3, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 6, fta: 6, composite: 6.3, zScores: { pts: 1.787, reb: -0.82, ast: 0.622, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 1.674, ftImpact: 2.518, to: -0.762 } },
          { name: "LJ Smith", min: 24, pts: 7, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.13, zScores: { pts: -0.09, reb: -0.82, ast: 0.622, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.378, ftImpact: 0.839, to: 0.872 } }
        ]
      }
    },
      {
      id: "401922512",
      line: "Indiana State Sycamores 64 @ UIC Flames 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 64,
        players: [
          { name: "Alessio Calamita", min: 12, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -0.811, reb: 0.288, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: -1.579 } },
          { name: "Jackson Cooper", min: 31, pts: 9, reb: 3, ast: 3, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: -1.08, zScores: { pts: 0.199, reb: -0.081, ast: 0.622, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: 0.033, ftImpact: 1.259, to: -3.213 } },
          { name: "Duce Paschal", min: 21, pts: 8, reb: 5, ast: 1, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 6, composite: -4.22, zScores: { pts: 0.055, reb: 0.657, ast: -0.309, stl: 2.276, blk: -0.506, tpm: 0.084, fgImpact: -0.367, ftImpact: -4.532, to: -1.579 } },
          { name: "Maguire Mitchell", min: 34, pts: 20, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 18, ftm: 3, fta: 4, composite: 2.02, zScores: { pts: 1.787, reb: -1.189, ast: 0.622, stl: 0.257, blk: -0.506, tpm: 3.06, fgImpact: -2.331, ftImpact: 0.269, to: 0.055 } },
          { name: "Meechie White", min: 32, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 1, composite: -2.14, zScores: { pts: -0.09, reb: -0.82, ast: 0.622, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -1.565, ftImpact: -0.99, to: 0.872 } },
          { name: "Kade Speckman", min: 15, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: -0.811, reb: 0.288, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Kingston Land", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Aleksa Vlajic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } },
          { name: "Ian Thomas", min: 12, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.22, zScores: { pts: -0.811, reb: -0.451, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0.839, to: -1.579 } },
          { name: "DeShawn Denson II", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Martin Kaupanger", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "EJ McQuillan", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Chance Puryear", min: 29, pts: 14, reb: 6, ast: 1, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.26, zScores: { pts: 0.921, reb: 1.027, ast: -0.309, stl: 0.257, blk: 0.673, tpm: 1.572, fgImpact: 0.454, ftImpact: -0.571, to: -0.762 } }
        ]
      },
      home: {
        abbr: "UIC", name: "UIC Flames", score: 79,
        players: [
          { name: "DJ Hudson", min: 26, pts: 11, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 4, composite: -3, zScores: { pts: 0.488, reb: 0.288, ast: 0.622, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 1.652, ftImpact: -2.551, to: -1.579 } },
          { name: "Rashund Washington Jr.", min: 31, pts: 15, reb: 5, ast: 0, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: 1.065, reb: 0.657, ast: -0.774, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: 1.674, ftImpact: 0, to: -1.579 } },
          { name: "Mekhi Lowery", min: 33, pts: 6, reb: 10, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: 1.03, zScores: { pts: -0.234, reb: 2.504, ast: 0.156, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: -0.777, ftImpact: -1.141, to: -0.762 } },
          { name: "Benny Gealer", min: 32, pts: 17, reb: 2, ast: 5, stl: 1, blk: 0, to: 5, tpm: 5, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 3.35, zScores: { pts: 1.354, reb: -0.451, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 3.06, fgImpact: 0.454, ftImpact: 0.839, to: -3.213 } },
          { name: "Gabe Cupps", min: 22, pts: 6, reb: 2, ast: 4, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.234, reb: -0.451, ast: 1.087, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 0.033, ftImpact: 0, to: -1.579 } },
          { name: "Nano Barrantes", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Lucas Scroggins", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.811, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Jayce Nathaniel", min: 18, pts: 3, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 1, composite: -2.31, zScores: { pts: -0.667, reb: 0.288, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -1.187, ftImpact: 0.42, to: 0.055 } },
          { name: "Ahmad Henderson II", min: 25, pts: 19, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 4, fta: 5, composite: 3.36, zScores: { pts: 1.642, reb: -0.82, ast: 1.087, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 0.875, ftImpact: 0.688, to: 0.055 } }
        ]
      }
    },
      {
      id: "401921195",
      line: "Iona Gaels 71 @ Charlotte 49ers 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IONA", name: "Iona Gaels", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 84,
        players: [
          { name: "Arden Conyers", min: 18, pts: 4, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -0.66, zScores: { pts: -0.523, reb: 0.657, ast: -0.309, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: -0.788, ftImpact: -0.571, to: 0.872 } },
          { name: "Dylan Grant", min: 22, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 6, composite: -2.12, zScores: { pts: -0.234, reb: 1.027, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.788, ftImpact: -0.302, to: 0.872 } },
          { name: "Michael Walz", min: 26, pts: 21, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 6.4, zScores: { pts: 1.931, reb: 1.396, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 3.06, fgImpact: 1.674, ftImpact: -0.151, to: 0.055 } },
          { name: "Keyshuan Tillery", min: 35, pts: 24, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 19, ftm: 2, fta: 2, composite: 4.49, zScores: { pts: 2.364, reb: -0.451, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 2.316, fgImpact: -0.302, ftImpact: 0.839, to: -1.579 } },
          { name: "Dorian Finister", min: 20, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.811, reb: -0.081, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.055 } },
          { name: "Jayden Fort", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.17, zScores: { pts: -0.956, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: -0.571, to: 0.872 } },
          { name: "Tyler McKinley", min: 15, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Peyton Marshall", min: 14, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 3, composite: -4.85, zScores: { pts: -0.234, reb: -0.451, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.432, ftImpact: -2.971, to: 0.055 } },
          { name: "Frank Oguche", min: 22, pts: 11, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 4.03, zScores: { pts: 0.488, reb: 1.396, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 1.572, fgImpact: 0.432, ftImpact: 0.839, to: 0.872 } },
          { name: "Chaze Harris", min: 25, pts: 9, reb: 2, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 2.41, zScores: { pts: 0.199, reb: -0.451, ast: 0.622, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.432, ftImpact: 0.269, to: 0.055 } }
        ]
      }
    },
      {
      id: "401920909",
      line: "Delaware Blue Hens 71 @ Duquesne Dukes 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEL", name: "Delaware Blue Hens", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 68,
        players: [
          { name: "Kerem Konan", min: 30, pts: 14, reb: 11, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 6.18, zScores: { pts: 0.921, reb: 2.873, ast: 0.156, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: 2.073, ftImpact: 0, to: 0.055 } },
          { name: "Yoav Berman", min: 31, pts: 13, reb: 3, ast: 2, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 0.34, zScores: { pts: 0.776, reb: -0.081, ast: 0.156, stl: -0.753, blk: 0.673, tpm: 0.828, fgImpact: 0.033, ftImpact: 1.108, to: -2.396 } },
          { name: "Ege Demir", min: 21, pts: 6, reb: 4, ast: 0, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: -2.21, zScores: { pts: -0.234, reb: 0.288, ast: -0.774, stl: 0.257, blk: 1.852, tpm: -0.66, fgImpact: -0.367, ftImpact: -0.99, to: -1.579 } },
          { name: "Jackson Williams", min: 27, pts: 7, reb: 4, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 6, composite: -0.97, zScores: { pts: -0.09, reb: 0.288, ast: 0.156, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: -0.777, ftImpact: -1.712, to: 0.055 } },
          { name: "Jake DiMichele", min: 30, pts: 16, reb: 1, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 4.65, zScores: { pts: 1.209, reb: -0.82, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 2.073, ftImpact: 0, to: 0.055 } },
          { name: "Frederik Jellum", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: 0.872 } },
          { name: "Stephen Olowoniyi", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Izaiah Pasha", min: 22, pts: 4, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 4, composite: -3.98, zScores: { pts: -0.523, reb: -0.451, ast: 0.156, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -1.986, ftImpact: -1.141, to: 0.872 } },
          { name: "Brandon Hall", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.73, zScores: { pts: -0.523, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0.839, to: 0.055 } },
          { name: "Josh Smith", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.523, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.421, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401920892",
      line: "UNC Greensboro Spartans 61 @ Seton Hall Pirates 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCG", name: "UNC Greensboro Spartans", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 76,
        players: [
          { name: "Devin Williams", min: 23, pts: 8, reb: 5, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 5, composite: 3.12, zScores: { pts: 0.055, reb: 0.657, ast: -0.774, stl: -0.753, blk: 3.03, tpm: -0.66, fgImpact: 0.821, ftImpact: 0.688, to: 0.055 } },
          { name: "Trey Parker", min: 24, pts: 2, reb: 2, ast: 4, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.811, reb: -0.451, ast: 1.087, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: -0.788, ftImpact: 0, to: -3.213 } },
          { name: "Roddie Anderson III", min: 35, pts: 13, reb: 6, ast: 4, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 9, ftm: 6, fta: 6, composite: 2.69, zScores: { pts: 0.776, reb: 1.027, ast: 1.087, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -1.166, ftImpact: 2.518, to: -2.396 } },
          { name: "Elijah Fisher", min: 24, pts: 4, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: 0.59, zScores: { pts: -0.523, reb: -0.081, ast: 0.156, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 1.678, to: 0.055 } },
          { name: "Rodney Brown Jr.", min: 35, pts: 19, reb: 4, ast: 6, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 13, ftm: 5, fta: 6, composite: 5.84, zScores: { pts: 1.642, reb: 0.288, ast: 2.018, stl: -0.753, blk: -0.506, tpm: 2.316, fgImpact: -1.144, ftImpact: 1.108, to: 0.872 } },
          { name: "Terry Copeland Jr.", min: 17, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: 0.632, reb: 0.657, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.864, ftImpact: 0, to: 0.872 } },
          { name: "Mayar Wol", min: 16, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: 0.055, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -0.367, ftImpact: 0, to: 0.055 } },
          { name: "Kareem Thomas", min: 26, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.343, reb: 1.027, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 1.641, ftImpact: 0, to: -1.579 } }
        ]
      }
    },
      {
      id: "401920206",
      line: "Central Connecticut Blue Devils 38 @ VCU Rams 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CCSU", name: "Central Connecticut Blue Devils", score: 38,
        players: [

        ]
      },
      home: {
        abbr: "VCU", name: "VCU Rams", score: 67,
        players: [
          { name: "Lazar Djokovic", min: 20, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 4, composite: -5.19, zScores: { pts: -0.378, reb: 0.288, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.378, ftImpact: -2.551, to: 0.055 } },
          { name: "Michael Belle", min: 16, pts: 4, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: -0.523, reb: -0.451, ast: -0.309, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.421, ftImpact: 0, to: 0.055 } },
          { name: "Nyk Lewis", min: 21, pts: 3, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: 0.25, zScores: { pts: -0.667, reb: 1.027, ast: 0.156, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -1.986, ftImpact: 0, to: 0.872 } },
          { name: "Blake Harper", min: 22, pts: 10, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 7, fta: 8, composite: -0.19, zScores: { pts: 0.343, reb: 0.288, ast: 1.552, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -2.385, ftImpact: 1.947, to: -0.762 } },
          { name: "Brandon Jennings", min: 22, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.378, reb: -0.451, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.022, ftImpact: 0, to: 0.872 } },
          { name: "Collin Ross", min: 7, pts: 0, reb: 2, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: 0.257, blk: 1.852, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Torey Alston", min: 18, pts: 12, reb: 14, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 5.79, zScores: { pts: 0.632, reb: 3.982, ast: -0.774, stl: -0.753, blk: 1.852, tpm: 0.084, fgImpact: 0.443, ftImpact: 0.269, to: 0.055 } },
          { name: "Jordan Tillery", min: 16, pts: 5, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: 0, zScores: { pts: -0.378, reb: -0.081, ast: 0.622, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: -1.576, ftImpact: -0.571, to: 0.872 } },
          { name: "Sammy Jackson", min: 18, pts: 5, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.378, reb: 1.027, ast: 0.156, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -1.975, ftImpact: 0, to: 0.872 } },
          { name: "Nyle Ralph-Beyer", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Ahmad Nowell", min: 19, pts: 11, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 1.72, zScores: { pts: 0.488, reb: -0.451, ast: -0.309, stl: 2.276, blk: -0.506, tpm: 0.084, fgImpact: -0.755, ftImpact: 0.839, to: 0.055 } },
          { name: "Tyrell Ward", min: 19, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.09, reb: -0.82, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 0.831, ftImpact: 0, to: 0.055 } }
        ]
      }
    },
      {
      id: "401912713",
      line: "North Carolina Tar Heels 86 @ NC State Wolfpack 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 86,
        players: [
          { name: "Maximo Adams", min: 12, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.523, reb: -0.451, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.421, ftImpact: 0, to: 0.055 } },
          { name: "Jarin Stevenson", min: 36, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.77, zScores: { pts: 0.343, reb: -0.451, ast: -0.774, stl: 0.257, blk: 0.673, tpm: 0.828, fgImpact: 0.842, ftImpact: 0, to: 0.055 } },
          { name: "Sayon Keita", min: 26, pts: 0, reb: 8, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 4, composite: -1.93, zScores: { pts: -1.1, reb: 1.765, ast: -0.309, stl: -0.753, blk: 3.03, tpm: -0.66, fgImpact: 0, ftImpact: -3.961, to: 0.055 } },
          { name: "Matt Able", min: 33, pts: 28, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 15, ftm: 9, fta: 10, composite: 7.59, zScores: { pts: 2.942, reb: 0.288, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 3.06, fgImpact: -0.323, ftImpact: 2.786, to: 0.872 } },
          { name: "Terrence Brown", min: 33, pts: 23, reb: 3, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 19, ftm: 4, fta: 7, composite: 1.17, zScores: { pts: 2.22, reb: -0.081, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -0.302, ftImpact: -1.292, to: -0.762 } },
          { name: "Cameron Fens", min: 13, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -2.85, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.41, ftImpact: -0.99, to: 0.872 } },
          { name: "Kevin Thomas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Jaydon Young", min: 29, pts: 8, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: 0.055, reb: 0.657, ast: 0.156, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -0.367, ftImpact: 0, to: 0.055 } },
          { name: "Angelo Brizzi", min: 17, pts: 11, reb: 3, ast: 2, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 7, fta: 10, composite: 2.25, zScores: { pts: 0.488, reb: -0.081, ast: 0.156, stl: 1.267, blk: 1.852, tpm: -0.66, fgImpact: 0.022, ftImpact: -0.034, to: -0.762 } }
        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 84,
        players: [
          { name: "Zymicah Wilkins", min: 18, pts: 8, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.055, reb: 0.657, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.842, ftImpact: 0, to: 0.055 } },
          { name: "Ven-Allen Lubin", min: 38, pts: 19, reb: 12, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 16, ftm: 4, fta: 7, composite: 0.99, zScores: { pts: 1.642, reb: 3.243, ast: -0.309, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: -0.723, ftImpact: -1.292, to: -1.579 } },
          { name: "Preston Edmead", min: 37, pts: 6, reb: 3, ast: 12, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 12, ftm: 2, fta: 2, composite: -1.34, zScores: { pts: -0.234, reb: -0.081, ast: 4.81, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -3.173, ftImpact: 0.839, to: -1.579 } },
          { name: "Paul McNeil Jr.", min: 39, pts: 33, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 8, fgm: 8, fga: 18, ftm: 9, fta: 9, composite: 12.64, zScores: { pts: 3.663, reb: 0.657, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 5.292, fgImpact: -0.712, ftImpact: 3.777, to: 0.055 } },
          { name: "R.J. Keene II", min: 26, pts: 3, reb: 6, ast: 0, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 3.5, zScores: { pts: -0.667, reb: 1.027, ast: -0.774, stl: 2.276, blk: 0.673, tpm: 0.084, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Robert Jurkovic", min: 19, pts: 4, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.523, reb: -1.189, ast: -0.309, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.022, ftImpact: 0, to: 0.872 } },
          { name: "Eemeli Yalaho", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Darius Adams", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Christian Hammond", min: 17, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: 0.488, reb: -0.451, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 1.242, ftImpact: 0, to: -0.762 } }
        ]
      }
    },
      {
      id: "401911192",
      line: "UT Rio Grande Valley Vaqueros 55 @ Dayton Flyers 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RGV", name: "UT Rio Grande Valley Vaqueros", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 67,
        players: [
          { name: "Grant Randall", min: 21, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.34, zScores: { pts: -0.811, reb: -0.081, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.055 } },
          { name: "Amaël L'Etang", min: 17, pts: 4, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.76, zScores: { pts: -0.523, reb: 0.288, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.378, ftImpact: -1.981, to: 0.055 } },
          { name: "Landen Joseph", min: 16, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -0.378, reb: -1.189, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.022, ftImpact: 0, to: -1.579 } },
          { name: "Aiden Derkack", min: 24, pts: 6, reb: 6, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 8, composite: -3.18, zScores: { pts: -0.234, reb: 1.027, ast: 0.156, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -1.187, ftImpact: -2.283, to: -0.762 } },
          { name: "Zaide Lowery", min: 27, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -1.59, zScores: { pts: 0.055, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.432, ftImpact: -0.571, to: 0.055 } },
          { name: "Jaiun Simon", min: 18, pts: 4, reb: 9, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 3, composite: -1.45, zScores: { pts: -0.523, reb: 2.135, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: -0.151, to: -0.762 } },
          { name: "Jalen Haynes", min: 24, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 8, composite: -2.55, zScores: { pts: 0.632, reb: -0.451, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.443, ftImpact: -2.283, to: 0.872 } },
          { name: "Tristian Ford", min: 27, pts: 14, reb: 5, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 5.28, zScores: { pts: 0.921, reb: 0.657, ast: 0.156, stl: 2.276, blk: -0.506, tpm: 0.828, fgImpact: 0.054, ftImpact: 0.839, to: 0.055 } },
          { name: "Travis Perry", min: 26, pts: 12, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 5.59, zScores: { pts: 0.632, reb: -0.451, ast: 0.622, stl: 1.267, blk: -0.506, tpm: 2.316, fgImpact: 0.842, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401909713",
      line: "Drexel Dragons 67 @ Pittsburgh Panthers 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DREX", name: "Drexel Dragons", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 93,
        players: [
          { name: "Akir Souare", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.055 } },
          { name: "Baye Ndongo", min: 35, pts: 28, reb: 11, ast: 4, stl: 1, blk: 4, to: 2, tpm: 1, fgm: 12, fga: 16, ftm: 3, fta: 4, composite: 14.28, zScores: { pts: 2.942, reb: 2.873, ast: 1.087, stl: 0.257, blk: 4.209, tpm: 0.084, fgImpact: 3.325, ftImpact: 0.269, to: -0.762 } },
          { name: "Naithan George", min: 32, pts: 16, reb: 3, ast: 14, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 5.11, zScores: { pts: 1.209, reb: -0.081, ast: 5.74, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.875, ftImpact: 0, to: -3.213 } },
          { name: "A'lahn Sumler", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.98, zScores: { pts: -0.523, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0.839, to: -0.762 } },
          { name: "Jonathan Powell", min: 37, pts: 15, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.81, zScores: { pts: 1.065, reb: -0.081, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 3.06, fgImpact: 0.454, ftImpact: 0, to: 0.872 } },
          { name: "Kraig Gilbert", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Dominique Diomande", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Chase Foster", min: 32, pts: 12, reb: 9, ast: 0, stl: 4, blk: 2, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 3, composite: 4.55, zScores: { pts: 0.632, reb: 2.135, ast: -0.774, stl: 3.286, blk: 1.852, tpm: 0.084, fgImpact: -0.345, ftImpact: -1.561, to: -0.762 } },
          { name: "Armani Mighty", min: 7, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Macari Moore", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } },
          { name: "Jermal Jones", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Jalil Bethea", min: 31, pts: 16, reb: 5, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 6, ftm: 3, fta: 4, composite: 7.13, zScores: { pts: 1.209, reb: 0.657, ast: 0.622, stl: 2.276, blk: -0.506, tpm: 0.084, fgImpact: 2.462, ftImpact: 0.269, to: 0.055 } }
        ]
      }
    },
      {
      id: "401929622",
      line: "Our Lady of the Lake Saints 55 @ UTSA Roadrunners 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OLLU", name: "Our Lady of the Lake Saints", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 85,
        players: [
          { name: "Jayson Peterson", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Naz Price", min: 24, pts: 2, reb: 2, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -6.73, zScores: { pts: -0.811, reb: -0.451, ast: 0.622, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -2.785, ftImpact: 0, to: -2.396 } },
          { name: "JJ Kelly", min: 24, pts: 15, reb: 7, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.8, zScores: { pts: 1.065, reb: 1.396, ast: -0.309, stl: 1.267, blk: -0.506, tpm: 1.572, fgImpact: 1.263, ftImpact: 0, to: 0.055 } },
          { name: "KJ Tenner", min: 28, pts: 17, reb: 1, ast: 9, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 5.48, zScores: { pts: 1.354, reb: -0.82, ast: 3.414, stl: 1.267, blk: -0.506, tpm: 0.828, fgImpact: 1.274, ftImpact: -0.571, to: -0.762 } },
          { name: "Shey Eberwein", min: 13, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: 0.055, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 0.831, ftImpact: 0, to: 0.872 } },
          { name: "Kanyon Taylor", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.872 } },
          { name: "Mike Broxton Jr.", min: 14, pts: 3, reb: 7, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.1, zScores: { pts: -0.667, reb: 1.396, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: -0.571, to: -1.579 } },
          { name: "Ashton Smith", min: 16, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 3, composite: -3.8, zScores: { pts: -0.523, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: -0.151, to: -0.762 } },
          { name: "Preston Turner", min: 16, pts: 7, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: -0.09, reb: 1.396, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 0.033, ftImpact: 0, to: 0.055 } },
          { name: "Dorian Hayes", min: 17, pts: 11, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 2.18, zScores: { pts: 0.488, reb: 1.027, ast: 0.622, stl: -0.753, blk: -0.506, tpm: 1.572, fgImpact: -1.166, ftImpact: 0.839, to: 0.055 } },
          { name: "Isaiah Coleman", min: 18, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: 0.343, reb: -0.451, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 0.842, ftImpact: 0, to: 0.055 } },
          { name: "Demari Williams", min: 16, pts: 8, reb: 8, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 1.91, zScores: { pts: 0.055, reb: 1.765, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.777, ftImpact: 1.678, to: 0.872 } }
        ]
      }
    },
      {
      id: "401906798",
      line: "Mississippi Valley State Delta Devils 47 @ Mississippi State Bulldogs 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 85,
        players: [
          { name: "Thomas Bassong", min: 19, pts: 13, reb: 9, ast: 4, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 6, composite: 8.19, zScores: { pts: 0.776, reb: 2.135, ast: 1.087, stl: 0.257, blk: 4.209, tpm: -0.66, fgImpact: 0.043, ftImpact: 1.108, to: -0.762 } },
          { name: "Tristan Reed", min: 16, pts: 2, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.36, zScores: { pts: -0.811, reb: 1.396, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "RJ Johnson", min: 21, pts: 7, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 0.1, zScores: { pts: -0.09, reb: 0.288, ast: -0.774, stl: -0.753, blk: 0.673, tpm: 0.828, fgImpact: -0.378, ftImpact: -0.571, to: 0.872 } },
          { name: "King Grace", min: 18, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: 0.632, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 0.054, ftImpact: 0, to: -1.579 } },
          { name: "Josh Hubbard", min: 28, pts: 16, reb: 5, ast: 7, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 9.2, zScores: { pts: 1.209, reb: 0.657, ast: 2.483, stl: 1.267, blk: 0.673, tpm: 1.572, fgImpact: 0.864, ftImpact: 0.42, to: 0.055 } },
          { name: "Kendyl Sanders", min: 14, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.378, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.022, ftImpact: 0, to: 0.872 } },
          { name: "Kimani Hamilton", min: 17, pts: 10, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.98, zScores: { pts: 0.343, reb: 0.657, ast: -0.309, stl: 1.267, blk: -0.506, tpm: 0.828, fgImpact: 1.641, ftImpact: 0, to: 0.055 } },
          { name: "ND Okafor", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 5, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.811, reb: -0.451, ast: -0.774, stl: -0.753, blk: 5.388, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: -1.579 } },
          { name: "Tee Bartlett", min: 10, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.523, reb: -0.451, ast: -0.309, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.421, ftImpact: 0, to: 0.055 } },
          { name: "Willie Burnett III", min: 18, pts: 6, reb: 6, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: -0.234, reb: 1.027, ast: 1.552, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -1.176, ftImpact: 0, to: 0.055 } },
          { name: "Tajuan Simpkins", min: 18, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: -0.234, reb: 0.288, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -0.378, ftImpact: 0, to: -0.762 } },
          { name: "Ashton Magee", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.811, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401922511",
      line: "Drake Bulldogs 79 @ Evansville Purple Aces 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 79,
        players: [
          { name: "Gabe Oldham", min: 30, pts: 2, reb: 8, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.03, zScores: { pts: -0.811, reb: 1.765, ast: 1.552, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: -1.579 } },
          { name: "Jon Carroll", min: 34, pts: 27, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 11, fga: 18, ftm: 5, fta: 12, composite: -0.26, zScores: { pts: 2.797, reb: 1.765, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 1.717, ftImpact: -4.834, to: 0.055 } },
          { name: "Dre Kindell", min: 34, pts: 22, reb: 4, ast: 7, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 13, ftm: 3, fta: 5, composite: 5.97, zScores: { pts: 2.076, reb: 0.288, ast: 2.483, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 1.285, ftImpact: -0.722, to: -0.762 } },
          { name: "Owen Larson", min: 34, pts: 11, reb: 1, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: 2.22, zScores: { pts: 0.488, reb: -0.82, ast: 1.552, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -1.554, ftImpact: 0.839, to: 0.872 } },
          { name: "Eli Shetlar", min: 19, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.811, reb: -0.451, ast: 0.622, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.055 } },
          { name: "Justin Burns", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Griffen Goodbary", min: 10, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: -0.667, reb: -0.451, ast: -0.774, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Bryson Bahl", min: 9, pts: 5, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: 0.88, zScores: { pts: -0.378, reb: 0.288, ast: -0.774, stl: 0.257, blk: 0.673, tpm: 0.084, fgImpact: 0.011, ftImpact: -0.151, to: 0.872 } },
          { name: "Andrew Alia", min: 27, pts: 7, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.19, zScores: { pts: -0.09, reb: -1.189, ast: -0.309, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -0.777, ftImpact: 0.839, to: 0.872 } }
        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 74,
        players: [
          { name: "Gustav Winther", min: 15, pts: 8, reb: 5, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 3.68, zScores: { pts: 0.055, reb: 0.657, ast: 0.156, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 0.831, ftImpact: 0.839, to: 0.872 } },
          { name: "Caden Symons", min: 36, pts: 18, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 4.42, zScores: { pts: 1.498, reb: 0.288, ast: 0.622, stl: -0.753, blk: -0.506, tpm: 2.316, fgImpact: 0.065, ftImpact: 0.839, to: 0.055 } },
          { name: "Aaron Gutman", min: 24, pts: 3, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.3, zScores: { pts: -0.667, reb: 0.657, ast: 0.156, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: -0.571, to: -1.579 } },
          { name: "Bryce Quinet", min: 39, pts: 22, reb: 0, ast: 8, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 17, ftm: 6, fta: 8, composite: 1.92, zScores: { pts: 2.076, reb: -1.189, ast: 2.948, stl: -0.753, blk: -0.506, tpm: 2.316, fgImpact: -1.932, ftImpact: 0.537, to: -1.579 } },
          { name: "Makuei Riek", min: 36, pts: 5, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.378, reb: 0.288, ast: 1.087, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.777, ftImpact: 0, to: -1.579 } },
          { name: "James Dyson-Merwe", min: 9, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.523, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.821, ftImpact: 0, to: 0.872 } },
          { name: "AJ Casey", min: 22, pts: 9, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 3, composite: -0.59, zScores: { pts: 0.199, reb: 0.288, ast: -0.774, stl: -0.753, blk: 0.673, tpm: 0.828, fgImpact: -0.367, ftImpact: -1.561, to: 0.872 } },
          { name: "Luke Ellspermann", min: 19, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.378, reb: 0.657, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.378, ftImpact: 0, to: 0.055 } }
        ]
      }
    },
      {
      id: "401921039",
      line: "Jackson State Tigers 66 @ Tulsa Golden Hurricane 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 86,
        players: [
          { name: "Macon Emory", min: 19, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.378, reb: 1.027, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.378, ftImpact: 0, to: 0.055 } },
          { name: "Chris Loofe", min: 27, pts: 8, reb: 9, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 1, composite: -0.54, zScores: { pts: 0.055, reb: 2.135, ast: 0.156, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 1.242, ftImpact: -0.99, to: -2.396 } },
          { name: "Jaylen Lawal", min: 19, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.29, zScores: { pts: 0.343, reb: -0.451, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -0.766, ftImpact: 0.839, to: 0.055 } },
          { name: "Myles Rigsby", min: 31, pts: 15, reb: 2, ast: 6, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 9, fta: 12, composite: 1.97, zScores: { pts: 1.065, reb: -0.451, ast: 2.018, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.033, ftImpact: 0.806, to: -0.762 } },
          { name: "Jeremiah Johnson", min: 34, pts: 20, reb: 3, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 8, fta: 10, composite: 4.01, zScores: { pts: 1.787, reb: -0.081, ast: 2.483, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 0.454, ftImpact: 1.376, to: -1.579 } },
          { name: "Aleksa Dimitrijevic", min: 11, pts: 2, reb: 2, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: 0.42, zScores: { pts: -0.811, reb: -0.451, ast: 0.156, stl: 0.257, blk: 1.852, tpm: -0.66, fgImpact: 0, ftImpact: 0.839, to: -0.762 } },
          { name: "Kaleb Banks", min: 19, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.3, zScores: { pts: -0.234, reb: -0.081, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.421, ftImpact: 0.839, to: 0.872 } },
          { name: "Denton Forsythe", min: 8, pts: 5, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.43, zScores: { pts: -0.378, reb: 1.396, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.389, ftImpact: 0.839, to: 0.055 } },
          { name: "Kobi Williams", min: 28, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.33, zScores: { pts: 0.632, reb: 0.288, ast: 0.156, stl: -0.753, blk: -0.506, tpm: 1.572, fgImpact: 0.432, ftImpact: 0.269, to: -0.762 } },
          { name: "Mike Williams III", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.667, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.41, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401920802",
      line: "Auburn Tigers 87 @ Middle Tennessee Blue Raiders 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Aub", name: "Auburn Tigers", score: 87,
        players: [
          { name: "Adam Olsen", min: 24, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.03, zScores: { pts: 0.055, reb: -0.451, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -0.766, ftImpact: 0, to: 0.872 } },
          { name: "Thomas Dowd", min: 23, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.67, zScores: { pts: 0.199, reb: -0.451, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 0.033, ftImpact: 0, to: 0.872 } },
          { name: "Narcisse Ngoy", min: 22, pts: 4, reb: 5, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -0.06, zScores: { pts: -0.523, reb: 0.657, ast: -0.774, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0.41, ftImpact: -1.141, to: 0.872 } },
          { name: "Kevin Overton", min: 22, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -4.39, zScores: { pts: -0.523, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.986, ftImpact: 0.839, to: 0.055 } },
          { name: "Tahaad Pettiford", min: 24, pts: 15, reb: 2, ast: 4, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 4.74, zScores: { pts: 1.065, reb: -0.451, ast: 1.087, stl: 0.257, blk: 0.673, tpm: 1.572, fgImpact: -0.334, ftImpact: 0, to: 0.872 } },
          { name: "Owen Freeman", min: 17, pts: 7, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 4, composite: -3.51, zScores: { pts: -0.09, reb: -0.451, ast: -0.774, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 0.033, ftImpact: -2.551, to: 0.055 } },
          { name: "Bukky Oboye", min: 18, pts: 12, reb: 8, ast: 0, stl: 1, blk: 3, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 1, fta: 1, composite: 7.12, zScores: { pts: 0.632, reb: 1.765, ast: -0.774, stl: 0.257, blk: 3.03, tpm: 0.084, fgImpact: 1.652, ftImpact: 0.42, to: 0.055 } },
          { name: "Caleb Williams", min: 16, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 2, fta: 3, composite: -0.62, zScores: { pts: 0.921, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.864, ftImpact: -0.151, to: 0.055 } },
          { name: "George Kimble III", min: 16, pts: 4, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.03, zScores: { pts: -0.523, reb: 0.657, ast: 1.087, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0.839, to: -1.579 } },
          { name: "Simon Walker", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.811, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.872 } },
          { name: "Kolby King", min: 17, pts: 8, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: 0.055, reb: -0.451, ast: 1.087, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.022, ftImpact: 0.839, to: 0.055 } }
        ]
      },
      home: {
        abbr: "MTSU", name: "Middle Tennessee Blue Raiders", score: 64,
        players: [

        ]
      }
    },
      {
      id: "401920375",
      line: "UC San Diego Tritons 63 @ St. Thomas Tommies 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 63,
        players: [
          { name: "Olavi Suutela", min: 26, pts: 9, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.1, zScores: { pts: 0.199, reb: 1.396, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.043, ftImpact: -0.571, to: 0.055 } },
          { name: "Jaden Vance", min: 16, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -0.811, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: 0.055 } },
          { name: "Leo Beath", min: 26, pts: 4, reb: 5, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -0.16, zScores: { pts: -0.523, reb: 0.657, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -1.986, ftImpact: -0.571, to: 0.872 } },
          { name: "Alex Chaikin", min: 23, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.91, zScores: { pts: -0.523, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -0.389, ftImpact: -0.571, to: 0.872 } },
          { name: "Kayde Dotson", min: 33, pts: 25, reb: 2, ast: 2, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 10, fga: 12, ftm: 3, fta: 5, composite: 2.16, zScores: { pts: 2.509, reb: -0.451, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 3.304, ftImpact: -0.722, to: -3.213 } },
          { name: "Jake Holmes", min: 21, pts: 7, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 6, composite: -4.81, zScores: { pts: -0.09, reb: 1.027, ast: 0.622, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.975, ftImpact: -1.712, to: -0.762 } },
          { name: "Dimitrije Vukicevic", min: 8, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.523, reb: -1.189, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.821, ftImpact: 0, to: 0.055 } },
          { name: "Jordan Johnson", min: 17, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.811, reb: -0.451, ast: 0.156, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: -0.762 } },
          { name: "Aidan Burke", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Jasen Brooks", min: 20, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.234, reb: -0.82, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.022, ftImpact: 0, to: 0.872 } }
        ]
      },
      home: {
        abbr: "STMN", name: "St. Thomas Tommies", score: 81,
        players: [

        ]
      }
    },
      {
      id: "401916300",
      line: "Morgan State Bears 51 @ Maryland Terrapins 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MORG", name: "Morgan State Bears", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 95,
        players: [
          { name: "Tomislav Buljan", min: 24, pts: 2, reb: 14, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 4, composite: -2.07, zScores: { pts: -0.811, reb: 3.982, ast: 0.156, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -1.587, ftImpact: -3.961, to: 0.055 } },
          { name: "Baba Oladotun", min: 21, pts: 13, reb: 6, ast: 8, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 8, composite: 0, zScores: { pts: 0.776, reb: 1.027, ast: 2.948, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.054, ftImpact: -3.693, to: -2.396 } },
          { name: "Pharrel Payne", min: 28, pts: 27, reb: 8, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 10, fga: 10, ftm: 7, fta: 9, composite: 8.16, zScores: { pts: 2.797, reb: 1.765, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 4.103, ftImpact: 0.957, to: 0.055 } },
          { name: "Mike McNair Jr.", min: 27, pts: 15, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: 1.065, reb: 1.027, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 3.06, fgImpact: -1.144, ftImpact: 0, to: 0.055 } },
          { name: "DJ Wagner", min: 28, pts: 13, reb: 1, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.52, zScores: { pts: 0.776, reb: -0.82, ast: 1.087, stl: 0.257, blk: 0.673, tpm: 0.828, fgImpact: 0.054, ftImpact: -0.571, to: -0.762 } },
          { name: "Austin Brown", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.1, reb: -1.189, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.055 } },
          { name: "Robert Jennings II", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: 0.48, zScores: { pts: -0.811, reb: -0.081, ast: -0.774, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0, ftImpact: 0.839, to: 0.872 } },
          { name: "Alex K'Medehouto", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.811, reb: -0.451, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Guillermo Del Pino", min: 16, pts: 0, reb: 0, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.08, zScores: { pts: -1.1, reb: -1.189, ast: 0.622, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Maban Jabriel", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Andre Mills", min: 13, pts: 12, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 0.39, zScores: { pts: 0.632, reb: -0.451, ast: -0.774, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -0.356, ftImpact: 1.259, to: -0.762 } },
          { name: "Kaden House", min: 11, pts: 9, reb: 7, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 5, fta: 8, composite: 0.83, zScores: { pts: 0.199, reb: 1.396, ast: 0.156, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: 0.421, ftImpact: -0.873, to: -1.579 } },
          { name: "George Turkson Jr.", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401911258",
      line: "Florida A&M Rattlers 51 @ Saint Louis Billikens 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAMU", name: "Florida A&M Rattlers", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 93,
        players: [
          { name: "Jax Kerr", min: 15, pts: 5, reb: 1, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.01, zScores: { pts: -0.378, reb: -0.82, ast: -0.309, stl: 1.267, blk: 0.673, tpm: 0.084, fgImpact: -0.378, ftImpact: 0, to: 0.872 } },
          { name: "Amari McCottry", min: 15, pts: 6, reb: 6, ast: 2, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -3.1, zScores: { pts: -0.234, reb: 1.027, ast: 0.156, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: -0.777, ftImpact: -1.141, to: -2.396 } },
          { name: "Quentin Jones", min: 26, pts: 10, reb: 1, ast: 5, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 4.05, zScores: { pts: 0.343, reb: -0.82, ast: 1.552, stl: 1.267, blk: 0.673, tpm: 0.084, fgImpact: -0.367, ftImpact: 1.259, to: 0.055 } },
          { name: "Kellen Thames", min: 23, pts: 8, reb: 11, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 6, composite: 1.35, zScores: { pts: 0.055, reb: 2.873, ast: 1.552, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0.033, ftImpact: -3.122, to: 0.872 } },
          { name: "Trey Green", min: 28, pts: 11, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 8, ftm: 5, fta: 5, composite: 1.02, zScores: { pts: 0.488, reb: -0.081, ast: 1.087, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -1.576, ftImpact: 2.098, to: -1.579 } },
          { name: "Alon Michaeli", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -1.1, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Badara Diakite", min: 4, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.18, zScores: { pts: -0.811, reb: -0.451, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0.839, to: 0.872 } },
          { name: "Jamison White", min: 12, pts: 12, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 4, composite: 0.37, zScores: { pts: 0.632, reb: 0.288, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 2.051, ftImpact: -1.141, to: 0.055 } },
          { name: "Sheek Pearson", min: 22, pts: 11, reb: 4, ast: 3, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: 7.73, zScores: { pts: 0.488, reb: 0.288, ast: 0.622, stl: -0.753, blk: 5.388, tpm: -0.66, fgImpact: 2.051, ftImpact: -0.571, to: 0.872 } },
          { name: "Ishan Sharma", min: 25, pts: 15, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.59, zScores: { pts: 1.065, reb: -0.081, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 3.06, fgImpact: 0.054, ftImpact: 0, to: 0.055 } },
          { name: "Elijah Strong", min: 2, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.667, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Yousaf Ahmad", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Luke Laczkowski", min: 7, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.69, zScores: { pts: -0.378, reb: 0.288, ast: -0.774, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 0.011, ftImpact: 0.839, to: 0.872 } },
          { name: "Cam Hutson", min: 16, pts: 5, reb: 2, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.378, reb: -0.451, ast: 0.622, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: 0.022, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401909499",
      line: "Mount St. Mary's Mountaineers 53 @ Creighton Bluejays 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MSM", name: "Mount St. Mary's Mountaineers", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 85,
        players: [
          { name: "Oswin Erhunmwunse", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.22, zScores: { pts: -0.523, reb: -0.451, ast: -0.774, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0.022, ftImpact: -0.99, to: 0.055 } },
          { name: "Jackson McAndrew", min: 16, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: 0.055, reb: -0.081, ast: -0.774, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.432, ftImpact: 0, to: 0.872 } },
          { name: "Wes Enis", min: 28, pts: 10, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 13, ftm: 1, fta: 1, composite: 0.46, zScores: { pts: 0.343, reb: -0.081, ast: 0.156, stl: 1.267, blk: -0.506, tpm: 1.572, fgImpact: -2.763, ftImpact: 0.42, to: 0.055 } },
          { name: "BJ Davis", min: 27, pts: 18, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 1, fta: 1, composite: 6.17, zScores: { pts: 1.498, reb: 0.288, ast: 1.087, stl: 1.267, blk: -0.506, tpm: 1.572, fgImpact: -0.323, ftImpact: 0.42, to: 0.872 } },
          { name: "Austin Swartz", min: 28, pts: 19, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 6.26, zScores: { pts: 1.642, reb: 0.657, ast: 0.622, stl: 0.257, blk: -0.506, tpm: 3.06, fgImpact: 1.263, ftImpact: 0.839, to: -1.579 } },
          { name: "Trevon Carter-Givens", min: 17, pts: 12, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 2.42, zScores: { pts: 0.632, reb: 0.657, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 1.652, ftImpact: 0.839, to: 0.872 } },
          { name: "Jasen Green", min: 12, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.83, zScores: { pts: -0.956, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: -0.571, to: 0.872 } },
          { name: "Isaac Traudt", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Wesly Rosa", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Shane Thomas", min: 2, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.1, reb: -0.82, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Katrelle Harmon", min: 25, pts: 6, reb: 2, ast: 9, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.51, zScores: { pts: -0.234, reb: -0.451, ast: 3.414, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.367, ftImpact: 0, to: 0.055 } },
          { name: "Brody Robinson", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -0.811, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.389, ftImpact: 0, to: -0.762 } },
          { name: "Hudson Greer", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.1, reb: -0.081, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: 0.055 } },
          { name: "Kayden Edwards", min: 4, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.378, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.821, ftImpact: 0, to: 0.872 } }
        ]
      }
    },
      {
      id: "401924900",
      line: "Mercer Bears 77 @ New Mexico Lobos 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MER", name: "Mercer Bears", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: 92,
        players: [
          { name: "Fynn Lastring", min: 14, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.667, reb: -0.451, ast: -0.309, stl: -0.753, blk: 0.673, tpm: 0.084, fgImpact: -1.986, ftImpact: 0, to: 0.055 } },
          { name: "Tunde Vahlberg Fasasi", min: 32, pts: 16, reb: 2, ast: 0, stl: 1, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 4.53, zScores: { pts: 1.209, reb: -0.451, ast: -0.774, stl: 0.257, blk: 1.852, tpm: 2.316, fgImpact: 0.065, ftImpact: 0, to: 0.055 } },
          { name: "Rytis Petraitis", min: 27, pts: 19, reb: 9, ast: 4, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 11, fta: 14, composite: 10.91, zScores: { pts: 1.642, reb: 2.135, ast: 1.087, stl: 2.276, blk: 0.673, tpm: -0.66, fgImpact: 1.242, ftImpact: 1.645, to: 0.872 } },
          { name: "Uriah Tenette", min: 33, pts: 23, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 16, ftm: 6, fta: 8, composite: 3.1, zScores: { pts: 2.22, reb: 0.288, ast: 1.087, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.087, ftImpact: 0.537, to: 0.055 } },
          { name: "Jake Hall", min: 25, pts: 22, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 8, ftm: 7, fta: 8, composite: 6.69, zScores: { pts: 2.076, reb: 0.288, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 1.663, ftImpact: 1.947, to: -0.762 } },
          { name: "Benjamin Schuch", min: 13, pts: 3, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: -0.667, reb: -0.451, ast: -0.309, stl: 0.257, blk: 0.673, tpm: 0.084, fgImpact: -0.389, ftImpact: 0, to: 0.055 } },
          { name: "Federico Grani", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Dax Hall", min: 21, pts: 6, reb: 1, ast: 2, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -0.234, reb: -0.82, ast: 0.156, stl: 2.276, blk: -0.506, tpm: -0.66, fgImpact: 0.033, ftImpact: 0, to: -3.213 } },
          { name: "Chris Howell", min: 26, pts: 0, reb: 7, ast: 4, stl: 4, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 2.3, zScores: { pts: -1.1, reb: 1.396, ast: 1.087, stl: 3.286, blk: 0.673, tpm: -0.66, fgImpact: -0.799, ftImpact: 0, to: -1.579 } }
        ]
      }
    },
      {
      id: "401918080",
      line: "Clemson Tigers 66 @ South Carolina Gamecocks 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Clem", name: "Clemson Tigers", score: 66,
        players: [
          { name: "Liutauras Lelevicius", min: 31, pts: 20, reb: 7, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 9, fta: 10, composite: 8.1, zScores: { pts: 1.787, reb: 1.396, ast: 0.622, stl: 0.257, blk: 0.673, tpm: 0.084, fgImpact: 1.252, ftImpact: 2.786, to: -0.762 } },
          { name: "Chase Thompson", min: 25, pts: 1, reb: 0, ast: 2, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.38, zScores: { pts: -0.956, reb: -1.189, ast: 0.156, stl: 3.286, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: -0.571, to: 0.055 } },
          { name: "David Fuchs", min: 20, pts: 10, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.14, zScores: { pts: 0.343, reb: 1.765, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.853, ftImpact: 0, to: 0.872 } },
          { name: "Ace Buckner", min: 37, pts: 17, reb: 5, ast: 0, stl: 1, blk: 0, to: 6, tpm: 2, fgm: 5, fga: 16, ftm: 5, fta: 6, composite: -3.45, zScores: { pts: 1.354, reb: 0.657, ast: -0.774, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -2.342, ftImpact: 1.108, to: -4.03 } },
          { name: "Cole Certa", min: 37, pts: 8, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.12, zScores: { pts: 0.055, reb: -0.081, ast: 1.087, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -0.777, ftImpact: 0.839, to: -1.579 } },
          { name: "Blake Davidson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.055 } },
          { name: "Dylan Faulkner", min: 27, pts: 6, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: -0.234, reb: 1.396, ast: -0.309, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0.821, ftImpact: 0.839, to: -0.762 } },
          { name: "Dallas Thomas", min: 21, pts: 4, reb: 0, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -0.523, reb: -1.189, ast: -0.309, stl: 0.257, blk: 3.03, tpm: -0.66, fgImpact: 0.421, ftImpact: 0, to: -0.762 } }
        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 57,
        players: [
          { name: "Juan Fernandez", min: 33, pts: 9, reb: 8, ast: 2, stl: 4, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 4, composite: 4.69, zScores: { pts: 0.199, reb: 1.765, ast: 0.156, stl: 3.286, blk: 0.673, tpm: 0.084, fgImpact: 0.432, ftImpact: -1.141, to: -0.762 } },
          { name: "Aleksas Bieliauskas", min: 19, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.83, zScores: { pts: -1.1, reb: -0.081, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: -0.762 } },
          { name: "Camden Heide", min: 24, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.1, reb: 0.288, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: 0.055 } },
          { name: "Kory Mincy", min: 34, pts: 9, reb: 0, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 9, ftm: 4, fta: 4, composite: -2.95, zScores: { pts: 0.199, reb: -1.189, ast: 1.087, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -1.975, ftImpact: 1.678, to: -1.579 } },
          { name: "Marcus Johnson", min: 19, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -4.48, zScores: { pts: -0.234, reb: -0.82, ast: -0.774, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -1.975, ftImpact: -0.571, to: 0.055 } },
          { name: "Jakub Necas", min: 29, pts: 12, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: -0.17, zScores: { pts: 0.632, reb: -0.081, ast: -0.309, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -0.744, ftImpact: -0.571, to: 0.055 } },
          { name: "Grant Polk", min: 22, pts: 8, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: 0.055, reb: -0.82, ast: -0.774, stl: 0.257, blk: 0.673, tpm: 0.828, fgImpact: -1.166, ftImpact: 0, to: 0.055 } },
          { name: "Davion Hannah", min: 20, pts: 13, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 5, composite: 0.28, zScores: { pts: 0.776, reb: 0.657, ast: -0.774, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: 0.853, ftImpact: -2.132, to: 0.055 } }
        ]
      }
    },
      {
      id: "401917575",
      line: "Pacific Tigers 52 @ New Mexico State Aggies 55 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 52,
        players: [
          { name: "Gavin Ripp", min: 25, pts: 4, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -1.75, zScores: { pts: -0.523, reb: 1.765, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.378, ftImpact: -0.99, to: 0.055 } },
          { name: "Jaylen Thompson", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.1, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.055 } },
          { name: "Jaion Pitt", min: 30, pts: 12, reb: 2, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 3.09, zScores: { pts: 0.632, reb: -0.451, ast: -0.774, stl: 1.267, blk: 0.673, tpm: -0.66, fgImpact: 0.842, ftImpact: 0.688, to: 0.872 } },
          { name: "Adriel Nyorha", min: 31, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 4, composite: -5.39, zScores: { pts: -0.234, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -1.176, ftImpact: -2.551, to: 0.872 } },
          { name: "CJ Jones", min: 35, pts: 16, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: -0.78, zScores: { pts: 1.209, reb: -0.82, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: -0.334, ftImpact: -0.151, to: 0.055 } },
          { name: "Jacob McFarland", min: 14, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -1.1, reb: 0.657, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Damarion Vann-Kelly", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Po'Boigh King", min: 20, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -3.07, zScores: { pts: -0.378, reb: -0.451, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: -1.187, ftImpact: 0.839, to: 0.055 } },
          { name: "Dug McDaniel", min: 26, pts: 9, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 2.52, zScores: { pts: 0.199, reb: -0.081, ast: 2.018, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -1.166, ftImpact: 0.839, to: 0.872 } }
        ]
      },
      home: {
        abbr: "NMSU", name: "New Mexico State Aggies", score: 55,
        players: [

        ]
      }
    },
      {
      id: "401909767",
      line: "Cal Poly Mustangs 79 @ Colorado Buffaloes 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CP", name: "Cal Poly Mustangs", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 99,
        players: [
          { name: "Chase Hill", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.011, ftImpact: 0, to: 0.055 } },
          { name: "Goc Malual", min: 17, pts: 6, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.37, zScores: { pts: -0.234, reb: 1.396, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.378, ftImpact: 0.839, to: -0.762 } },
          { name: "Eric Jacobsen", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.055 } },
          { name: "Rider Portela", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: 0.257, blk: 0.673, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Amir Jones", min: 7, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.1, reb: -1.189, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "David Gomez", min: 18, pts: 11, reb: 6, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: 0.488, reb: 1.027, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 1.652, ftImpact: -0.571, to: -1.579 } },
          { name: "Justin Neely", min: 12, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.9, zScores: { pts: -1.1, reb: -0.081, ast: 0.156, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: -0.762 } },
          { name: "Noah Feddersen", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.1, reb: -1.189, ast: -0.309, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: -0.399, ftImpact: 0, to: 0.872 } },
          { name: "Alex Dickeson", min: 28, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 0.08, zScores: { pts: -0.09, reb: -0.82, ast: 0.622, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: -1.176, ftImpact: 0.839, to: 0.872 } },
          { name: "Josiah Sanders", min: 27, pts: 12, reb: 7, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 5, fta: 8, composite: 4.65, zScores: { pts: 0.632, reb: 1.396, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 0.084, fgImpact: 1.231, ftImpact: -0.873, to: 0.872 } },
          { name: "Ian Inman", min: 23, pts: 32, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 8, fgm: 11, fga: 16, ftm: 2, fta: 2, composite: 9.82, zScores: { pts: 3.519, reb: -1.189, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 5.292, fgImpact: 2.516, ftImpact: 0.839, to: 0.872 } },
          { name: "Jalin Holland", min: 21, pts: 13, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 3.08, zScores: { pts: 0.776, reb: -0.081, ast: 1.087, stl: -0.753, blk: -0.506, tpm: 0.828, fgImpact: 1.252, ftImpact: 0.42, to: 0.055 } },
          { name: "Barrington Hargress", min: 30, pts: 14, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 4.8, zScores: { pts: 0.921, reb: -0.82, ast: 1.552, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: 0.853, ftImpact: 0.839, to: 0.872 } }
        ]
      }
    },
      {
      id: "401909734",
      line: "Gardner-Webb Runnin' Bulldogs 61 @ Wake Forest Demon Deacons 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GWEB", name: "Gardner-Webb Runnin' Bulldogs", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 96,
        players: [
          { name: "Gallagher Placide", min: 25, pts: 12, reb: 7, ast: 1, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 6.03, zScores: { pts: 0.632, reb: 1.396, ast: -0.309, stl: 2.276, blk: 0.673, tpm: 0.828, fgImpact: 0.432, ftImpact: 1.678, to: -1.579 } },
          { name: "Gavin Placide", min: 30, pts: 17, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 5, fta: 6, composite: 6.65, zScores: { pts: 1.354, reb: 0.657, ast: 0.156, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 2.062, ftImpact: 1.108, to: 0.872 } },
          { name: "Kevair Kennedy", min: 29, pts: 11, reb: 2, ast: 10, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 1.56, zScores: { pts: 0.488, reb: -0.451, ast: 3.879, stl: 1.267, blk: -0.506, tpm: -0.66, fgImpact: -1.166, ftImpact: 1.108, to: -2.396 } },
          { name: "Justin Ray", min: 26, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: 0.055, reb: -0.82, ast: -0.309, stl: 0.257, blk: -0.506, tpm: 0.828, fgImpact: -0.367, ftImpact: 0, to: 0.055 } },
          { name: "Jamari McDowell", min: 24, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.17, zScores: { pts: 0.488, reb: -0.451, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 1.572, fgImpact: -0.766, ftImpact: 0.839, to: 0.055 } },
          { name: "Xander Pintelon", min: 21, pts: 14, reb: 7, ast: 2, stl: 0, blk: 4, to: 2, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 7.94, zScores: { pts: 0.921, reb: 1.396, ast: 0.156, stl: -0.753, blk: 4.209, tpm: 2.316, fgImpact: 0.454, ftImpact: 0, to: -0.762 } },
          { name: "Ring Nyeri", min: 10, pts: 5, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.2, zScores: { pts: -0.378, reb: 0.288, ast: 0.156, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.011, ftImpact: 0.839, to: 0.055 } },
          { name: "Vincent Ricchiuti", min: 5, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.1, reb: -1.189, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -1.198, ftImpact: 0, to: 0.872 } },
          { name: "Justin Abson", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.811, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Lukas Bojovic", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: -0.753, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Anson Beard Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.1, reb: -1.189, ast: -0.774, stl: -0.753, blk: 0.673, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } },
          { name: "Isaac Carr", min: 19, pts: 16, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 5.93, zScores: { pts: 1.209, reb: 0.288, ast: 0.156, stl: 0.257, blk: -0.506, tpm: 1.572, fgImpact: 1.663, ftImpact: 0.42, to: 0.872 } }
        ]
      }
    },
      {
      id: "401917574",
      line: "Austin Peay Governors 61 @ Seattle U Redhawks 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "APSU", name: "Austin Peay Governors", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 81,
        players: [
          { name: "Will Heimbrodt", min: 28, pts: 17, reb: 6, ast: 3, stl: 3, blk: 4, to: 5, tpm: 0, fgm: 6, fga: 12, ftm: 5, fta: 9, composite: 3.82, zScores: { pts: 1.354, reb: 1.027, ast: 0.622, stl: 2.276, blk: 4.209, tpm: -0.66, fgImpact: 0.065, ftImpact: -1.863, to: -3.213 } },
          { name: "Halvine Dzellat", min: 24, pts: 7, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: 0.08, zScores: { pts: -0.09, reb: 1.027, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -0.777, ftImpact: 0.269, to: 0.872 } },
          { name: "Jaden Bailes", min: 29, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -4.15, zScores: { pts: -0.523, reb: -0.081, ast: -0.309, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: -1.587, ftImpact: 0.839, to: -1.579 } },
          { name: "Tyler Boston", min: 29, pts: 8, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.08, zScores: { pts: 0.055, reb: -0.82, ast: 0.622, stl: 1.267, blk: -0.506, tpm: 0.828, fgImpact: -0.766, ftImpact: 0, to: -0.762 } },
          { name: "Mason Williams", min: 28, pts: 21, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 5, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 8.58, zScores: { pts: 1.931, reb: -0.081, ast: 0.156, stl: 0.257, blk: 0.673, tpm: 3.06, fgImpact: 0.875, ftImpact: 0.839, to: 0.872 } },
          { name: "Ray Adams", min: 2, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.667, reb: -1.189, ast: -0.309, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.41, ftImpact: 0, to: 0.872 } },
          { name: "Tomas Thrastarson", min: 23, pts: 11, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: -2.25, zScores: { pts: 0.488, reb: 0.288, ast: -0.774, stl: -0.753, blk: -0.506, tpm: 0.084, fgImpact: 0.853, ftImpact: -1.981, to: 0.055 } },
          { name: "Ladji Coulibaly", min: 16, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 0.02, zScores: { pts: -0.378, reb: -0.82, ast: -0.774, stl: -0.753, blk: 1.852, tpm: -0.66, fgImpact: 0.41, ftImpact: 0.269, to: 0.872 } },
          { name: "Kaden Hansen", min: 6, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: -0.378, reb: -1.189, ast: -0.774, stl: 1.267, blk: -0.506, tpm: 0.084, fgImpact: -0.389, ftImpact: 0.839, to: 0.872 } },
          { name: "Maleek Arington", min: 15, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.1, reb: -0.82, ast: -0.774, stl: 0.257, blk: -0.506, tpm: -0.66, fgImpact: 0, ftImpact: 0, to: 0.872 } }
        ]
      }
    }
    ]
  },
    "2026-12-16": {
    games: [
      {
      id: "401906873",
      line: "Memphis Tigers 76 @ Texas Longhorns 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mem", name: "Memphis Tigers", score: 76,
        players: [
          { name: "Tylik Weeks", min: 38, pts: 18, reb: 12, ast: 3, stl: 4, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 17, ftm: 3, fta: 4, composite: 6.87, zScores: { pts: 1.549, reb: 2.994, ast: 0.774, stl: 2.915, blk: 0.955, tpm: 0.138, fgImpact: -0.934, ftImpact: 0.128, to: -1.653 } },
          { name: "Maxim Logue", min: 20, pts: 7, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 4, composite: -0.96, zScores: { pts: -0.106, reb: -0.102, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.911, ftImpact: 0.128, to: 0.009 } },
          { name: "Rihards Vavers", min: 21, pts: 14, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 4.39, zScores: { pts: 0.947, reb: 0.586, ast: 0.234, stl: 0.179, blk: 0.955, tpm: 0.909, fgImpact: -0.239, ftImpact: 1.644, to: -0.822 } },
          { name: "Luke Almodovar", min: 36, pts: 22, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 19, ftm: 4, fta: 4, composite: 3.69, zScores: { pts: 2.151, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: -1.758, ftImpact: 1.644, to: 0.84 } },
          { name: "Jayden Reid", min: 33, pts: 12, reb: 0, ast: 3, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: 0.646, reb: -1.134, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 0.909, fgImpact: -1.064, ftImpact: 0.822, to: -3.316 } },
          { name: "William Whorton", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.1, zScores: { pts: -1.16, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: -2.21, to: 0.84 } },
          { name: "Corneilous Williams", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.16, reb: -0.446, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.009 } },
          { name: "Cello Jackson Jr.", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Julius Thedford", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Josh Holloway", min: 12, pts: 0, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -3.86, zScores: { pts: -1.16, reb: -0.102, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: -1.105, to: 0.009 } },
          { name: "Brandin Cummings", min: 10, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -0.708, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: 0, to: 0.009 } }
        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 88,
        players: [
          { name: "David Punch", min: 27, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 7, fta: 10, composite: -2.6, zScores: { pts: 0.195, reb: 0.586, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: -0.437, to: 0.009 } },
          { name: "Matas Vokietaitis", min: 30, pts: 27, reb: 13, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 8, fga: 14, ftm: 11, fta: 15, composite: 9, zScores: { pts: 2.903, reb: 3.338, ast: -0.846, stl: 2.003, blk: 0.955, tpm: -0.632, fgImpact: 1.171, ftImpact: 0.102, to: 0.009 } },
          { name: "Elyjah Freeman", min: 30, pts: 11, reb: 5, ast: 4, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 5.73, zScores: { pts: 0.496, reb: 0.586, ast: 1.314, stl: 1.091, blk: 0.955, tpm: -0.632, fgImpact: 0.13, ftImpact: 0.951, to: 0.84 } },
          { name: "Isaiah Johnson", min: 35, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -3.2, zScores: { pts: -0.558, reb: -0.446, ast: 0.774, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -2.018, ftImpact: 0.822, to: -0.822 } },
          { name: "Austin Goosby", min: 33, pts: 7, reb: 7, ast: 5, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 5, composite: 2.4, zScores: { pts: -0.106, reb: 1.274, ast: 1.855, stl: 2.003, blk: 0.955, tpm: -0.632, fgImpact: -1.15, ftImpact: -0.977, to: -0.822 } },
          { name: "Marcus Spears Jr.", min: 23, pts: 15, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 4.32, zScores: { pts: 1.097, reb: -0.446, ast: -0.306, stl: 0.179, blk: 0.955, tpm: 0.138, fgImpact: 0.217, ftImpact: 1.644, to: 0.84 } },
          { name: "Joe Sterling", min: 9, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: 0.044, reb: -0.102, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: 0.955, ftImpact: 0, to: 0.84 } },
          { name: "Bo Ogden", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Amari Evans", min: 10, pts: 5, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.407, reb: -0.79, ast: -0.306, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: 0.822, to: 0.009 } }
        ]
      }
    },
      {
      id: "401921725",
      line: "Alcorn State Braves 56 @ Miami Hurricanes 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 119,
        players: [
          { name: "Malik Reneau", min: 18, pts: 15, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 5, fta: 8, composite: -0.81, zScores: { pts: 1.097, reb: -0.446, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 1.041, ftImpact: -1.259, to: 0.009 } },
          { name: "Shelton Henderson", min: 26, pts: 12, reb: 9, ast: 6, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 7.37, zScores: { pts: 0.646, reb: 1.962, ast: 2.395, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 1.866, ftImpact: 0.822, to: -0.822 } },
          { name: "Somto Cyril", min: 15, pts: 8, reb: 4, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 4, composite: 2.75, zScores: { pts: 0.044, reb: 0.242, ast: -0.846, stl: -0.733, blk: 3.861, tpm: -0.632, fgImpact: 1.367, ftImpact: -1.388, to: 0.84 } },
          { name: "Acaden Lewis", min: 29, pts: 13, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 4, ftm: 3, fta: 5, composite: 3.77, zScores: { pts: 0.796, reb: 0.586, ast: 1.855, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: 1.822, ftImpact: -0.977, to: 0.009 } },
          { name: "Dante Allen", min: 24, pts: 9, reb: 4, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 5, composite: 0.58, zScores: { pts: 0.195, reb: 0.242, ast: 1.855, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.955, ftImpact: -0.977, to: -1.653 } },
          { name: "DeSean Goode", min: 14, pts: 8, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 2.42, zScores: { pts: 0.044, reb: -0.102, ast: 0.234, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: 1.367, ftImpact: -0.694, to: 0.84 } },
          { name: "Christopher Birden Jr.", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Caleb Gaskins", min: 18, pts: 14, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 6.81, zScores: { pts: 0.947, reb: 1.618, ast: -0.306, stl: -0.733, blk: 0.955, tpm: 2.451, fgImpact: 1.041, ftImpact: 0, to: 0.84 } },
          { name: "Egor Ryzhov", min: 15, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 6, fta: 6, composite: -0.31, zScores: { pts: 0.044, reb: 0.242, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.194, ftImpact: 2.467, to: 0.84 } },
          { name: "Nick Dorn", min: 13, pts: 16, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 7, fta: 7, composite: 5.23, zScores: { pts: 1.248, reb: -0.79, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: 0.542, ftImpact: 2.878, to: 0.84 } },
          { name: "Quin Berger", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.16, reb: -1.134, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Brent Bland", min: 20, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 2.41, zScores: { pts: 0.947, reb: -0.446, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: 0.173, ftImpact: 0.128, to: 0.009 } }
        ]
      }
    },
      {
      id: "401921770",
      line: "Northern Arizona Lumberjacks 65 @ West Virginia Mountaineers 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NAU", name: "Northern Arizona Lumberjacks", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 82,
        players: [
          { name: "Brenen Lorient", min: 29, pts: 15, reb: 5, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 8.3, zScores: { pts: 1.097, reb: 0.586, ast: 0.234, stl: 1.091, blk: 2.408, tpm: 0.138, fgImpact: 1.909, ftImpact: 0.822, to: 0.009 } },
          { name: "Mouhamed Sylla", min: 18, pts: 10, reb: 8, ast: 0, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 3.8, zScores: { pts: 0.345, reb: 1.618, ast: -0.846, stl: 1.091, blk: 2.408, tpm: -0.632, fgImpact: -0.196, ftImpact: 0, to: 0.009 } },
          { name: "Miles Sadler", min: 36, pts: 21, reb: 3, ast: 10, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 7, fga: 16, ftm: 4, fta: 4, composite: 7.37, zScores: { pts: 2, reb: -0.102, ast: 4.555, stl: 1.091, blk: -0.498, tpm: 1.68, fgImpact: -0.521, ftImpact: 1.644, to: -2.484 } },
          { name: "Seydou Traore", min: 22, pts: 0, reb: 7, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -1.16, reb: 1.274, ast: -0.306, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: -1.237, ftImpact: 0, to: 0.009 } },
          { name: "Joson Sanon", min: 32, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: -0.86, zScores: { pts: 0.496, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.651, ftImpact: 0.411, to: 0.84 } },
          { name: "Javan Buchanan", min: 22, pts: 9, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 5, composite: -0.76, zScores: { pts: 0.195, reb: -1.134, ast: -0.306, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 0.955, ftImpact: -0.977, to: 0.009 } },
          { name: "Amadou Seini", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -1.16, reb: -0.446, ast: -0.846, stl: -0.733, blk: 2.408, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Keonte Greybear", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Martin Somerville", min: 28, pts: 16, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 7, fta: 9, composite: 7.07, zScores: { pts: 1.248, reb: -0.102, ast: 0.774, stl: 1.091, blk: -0.498, tpm: 1.68, fgImpact: 1.367, ftImpact: 0.668, to: 0.84 } }
        ]
      }
    },
      {
      id: "401906857",
      line: "Morehead State Eagles 41 @ Tennessee Volunteers 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MORE", name: "Morehead State Eagles", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 82,
        players: [
          { name: "DeWayne Brown II", min: 28, pts: 10, reb: 10, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: 0.345, reb: 2.306, ast: -0.846, stl: -0.733, blk: 2.408, tpm: -0.632, fgImpact: -0.239, ftImpact: 0.822, to: -0.822 } },
          { name: "Jalen Washington", min: 23, pts: 6, reb: 11, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.14, zScores: { pts: -0.257, reb: 2.65, ast: -0.306, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.087, ftImpact: 0.822, to: -0.822 } },
          { name: "Jalen Haralson", min: 20, pts: 7, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 5, fta: 6, composite: 2.77, zScores: { pts: -0.106, reb: 0.586, ast: 1.314, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0.951, to: 0.84 } },
          { name: "Troy Henderson", min: 18, pts: 5, reb: 2, ast: 6, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.38, zScores: { pts: -0.407, reb: -0.446, ast: 2.395, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.087, ftImpact: 0, to: 0.84 } },
          { name: "Terrence Hill Jr.", min: 24, pts: 15, reb: 2, ast: 5, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 2.01, zScores: { pts: 1.097, reb: -0.446, ast: 1.855, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: 0.629, ftImpact: -0.694, to: -1.653 } },
          { name: "Braedan Lue", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.03, zScores: { pts: -0.558, reb: -0.446, ast: -0.306, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.911, ftImpact: 0, to: 0.84 } },
          { name: "Miles Rubin", min: 17, pts: 4, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.46, zScores: { pts: -0.558, reb: 0.93, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0, to: 0.84 } },
          { name: "Marquis Clark", min: 7, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 0.24, zScores: { pts: -0.257, reb: -0.446, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 0.456, ftImpact: 0.128, to: 0.84 } },
          { name: "Campbell Duncan", min: 1, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -1.16, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Gavin Paull", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "Manny Green", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: -0.558, reb: -0.79, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.499, ftImpact: 0, to: 0.84 } },
          { name: "Juke Harris", min: 15, pts: 7, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -1.73, zScores: { pts: -0.106, reb: 0.586, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -1.107, ftImpact: 0, to: 0.84 } },
          { name: "Dai Dai Ames", min: 15, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.496, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 1.68, fgImpact: 0.586, ftImpact: 0, to: 0.009 } },
          { name: "Tyler Lundblade", min: 11, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -0.708, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -1.194, ftImpact: 0, to: 0.009 } }
        ]
      }
    },
      {
      id: "401921101",
      line: "College of Biblical Studies Ambassadors 64 @ Rice Owls 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CBS", name: "College of Biblical Studies Ambassadors", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: 74,
        players: [
          { name: "Eternity Eguagie", min: 23, pts: 11, reb: 5, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 12, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: 0.496, reb: 0.586, ast: -0.306, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: -1.476, ftImpact: 0.822, to: -1.653 } },
          { name: "Jimmy Oladokun Jr.", min: 26, pts: 8, reb: 8, ast: 4, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.61, zScores: { pts: 0.044, reb: 1.618, ast: 1.314, stl: -0.733, blk: 2.408, tpm: -0.632, fgImpact: 1.41, ftImpact: 0, to: -0.822 } },
          { name: "Tristan Vukotic", min: 22, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 4, fta: 6, composite: -3.69, zScores: { pts: 0.195, reb: -0.446, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -1.563, ftImpact: -0.566, to: -0.822 } },
          { name: "Carmelo Adkins", min: 21, pts: 15, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 4.64, zScores: { pts: 1.097, reb: 0.93, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 1.68, fgImpact: 1.084, ftImpact: 0, to: 0.84 } },
          { name: "Dallas Hobbs", min: 31, pts: 11, reb: 1, ast: 4, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 4, composite: 1.07, zScores: { pts: 0.496, reb: -0.79, ast: 1.314, stl: 0.179, blk: 0.955, tpm: 0.138, fgImpact: 1.822, ftImpact: -1.388, to: -1.653 } },
          { name: "Zalan Flasar", min: 5, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Alexander Leeth", min: 16, pts: 5, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.94, zScores: { pts: -0.407, reb: 0.242, ast: 0.234, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: -0.326, ftImpact: 0, to: 0.84 } },
          { name: "Jarne Elouna Eyenga", min: 11, pts: 6, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.257, reb: 0.586, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.13, ftImpact: 0, to: 0.84 } },
          { name: "Kaiden Myers", min: 21, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.3, zScores: { pts: -0.257, reb: 0.242, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.738, ftImpact: -0.694, to: 0.009 } },
          { name: "Bodey Howell", min: 8, pts: 0, reb: 0, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -1.16, reb: -1.134, ast: -0.306, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: -1.649, ftImpact: 0, to: 0.84 } },
          { name: "Cam Carroll", min: 16, pts: 3, reb: 7, ast: 2, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 2, composite: -5.13, zScores: { pts: -0.708, reb: 1.274, ast: 0.234, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: -2.43, ftImpact: -2.21, to: -1.653 } }
        ]
      }
    },
      {
      id: "401924708",
      line: "Norfolk State Spartans 77 @ Columbia Lions 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NORF", name: "Norfolk State Spartans", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "Colum", name: "Columbia Lions", score: 89,
        players: [
          { name: "Connor Igoe", min: 29, pts: 16, reb: 10, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 10, ftm: 1, fta: 2, composite: 6.37, zScores: { pts: 1.248, reb: 2.306, ast: 3.475, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 1.952, ftImpact: -0.694, to: -0.822 } },
          { name: "Mason Ritter", min: 28, pts: 10, reb: 3, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 0.15, zScores: { pts: 0.345, reb: -0.102, ast: -0.306, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 2.278, ftImpact: 0, to: -1.653 } },
          { name: "Josh Pratt", min: 24, pts: 12, reb: 7, ast: 4, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 3, composite: 3.3, zScores: { pts: 0.646, reb: 1.274, ast: 1.314, stl: 1.091, blk: -0.498, tpm: 0.909, fgImpact: 1.041, ftImpact: -3.315, to: 0.84 } },
          { name: "Gerard O'Keefe", min: 22, pts: 22, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 9, fga: 14, ftm: 1, fta: 1, composite: 5.71, zScores: { pts: 2.151, reb: -0.79, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: 2.039, ftImpact: 0.411, to: 0.84 } },
          { name: "Josiah Cunningham", min: 26, pts: 11, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 2.29, zScores: { pts: 0.496, reb: -0.446, ast: 1.314, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.629, ftImpact: 0.411, to: 0.84 } },
          { name: "Douglas Langford", min: 12, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -3.05, zScores: { pts: -0.407, reb: 0.242, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.326, ftImpact: -0.694, to: 0.84 } },
          { name: "Nigel Clarkson", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.16, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "Trae Nunn", min: 17, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -3.58, zScores: { pts: -0.106, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.738, ftImpact: -1.388, to: 0.84 } },
          { name: "Michael Madueme", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Hampton Sanders", min: 24, pts: 6, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.65, zScores: { pts: -0.257, reb: 0.586, ast: 1.855, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0.822, to: 0.009 } }
        ]
      }
    },
      {
      id: "401906788",
      line: "West Georgia Wolves 71 @ Georgia Bulldogs 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WGA", name: "West Georgia Wolves", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 90,
        players: [
          { name: "Kanon Catchings", min: 29, pts: 24, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 16, ftm: 7, fta: 7, composite: 7.49, zScores: { pts: 2.452, reb: 0.242, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: -0.521, ftImpact: 2.878, to: 0.84 } },
          { name: "Kareem Stagg", min: 24, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 1.36, zScores: { pts: 0.646, reb: 0.586, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: 0.586, ftImpact: -0.694, to: -0.822 } },
          { name: "James Scott", min: 28, pts: 9, reb: 9, ast: 4, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 3.41, zScores: { pts: 0.195, reb: 1.962, ast: 1.314, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: 1.41, ftImpact: -0.694, to: -1.653 } },
          { name: "Marcus Millender", min: 29, pts: 9, reb: 3, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.17, zScores: { pts: 0.195, reb: -0.102, ast: 1.314, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: -0.651, ftImpact: 0, to: -1.653 } },
          { name: "Blue Cain", min: 29, pts: 11, reb: 6, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.67, zScores: { pts: 0.496, reb: 0.93, ast: 0.774, stl: 2.003, blk: -0.498, tpm: 0.138, fgImpact: 0.998, ftImpact: 0.822, to: 0.009 } },
          { name: "David Ugonna Ike", min: 9, pts: 4, reb: 2, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -0.35, zScores: { pts: -0.558, reb: -0.446, ast: -0.846, stl: 0.179, blk: 2.408, tpm: -0.632, fgImpact: 0.911, ftImpact: -2.21, to: 0.84 } },
          { name: "Mading Kuany", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.72, zScores: { pts: -0.859, reb: -0.446, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -0.825, ftImpact: 0.822, to: 0.84 } },
          { name: "Brady Dunlap", min: 8, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.708, reb: -1.134, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: 0, to: 0.009 } },
          { name: "Donovan Williams Jr.", min: 14, pts: 2, reb: 1, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.51, zScores: { pts: -0.859, reb: -0.79, ast: 1.314, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: 0, to: 0.84 } },
          { name: "Freddie Dilione V", min: 22, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 1.69, zScores: { pts: 0.947, reb: -0.446, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 1.909, ftImpact: 0.822, to: -0.822 } }
        ]
      }
    },
      {
      id: "401926136",
      line: "Saint Peter's Peacocks 67 @ Rutgers Scarlet Knights 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SPU", name: "Saint Peter's Peacocks", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 85,
        players: [
          { name: "Christian Gurdak", min: 24, pts: 13, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 5, fta: 5, composite: 0.85, zScores: { pts: 0.796, reb: -0.102, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -0.651, ftImpact: 2.055, to: 0.009 } },
          { name: "Darin Smith Jr.", min: 15, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 3, composite: -5.46, zScores: { pts: -0.859, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: -0.283, to: 0.009 } },
          { name: "Tariq Francis", min: 32, pts: 17, reb: 3, ast: 2, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 5.89, zScores: { pts: 1.398, reb: -0.102, ast: 0.234, stl: 2.915, blk: -0.498, tpm: 1.68, fgImpact: 0.26, ftImpact: 0.822, to: -0.822 } },
          { name: "Jamichael Davis", min: 26, pts: 17, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 9, fta: 9, composite: 4.51, zScores: { pts: 1.398, reb: -0.102, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.239, ftImpact: 3.7, to: 0.84 } },
          { name: "Darren Buchanan Jr.", min: 22, pts: 8, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 3, composite: -2.06, zScores: { pts: 0.044, reb: 0.586, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 0.955, ftImpact: -1.799, to: -0.822 } },
          { name: "Martin Tonejc", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Mervedi Miteo", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.82, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: -0.822 } },
          { name: "Will Sydnor", min: 11, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.74, zScores: { pts: -0.257, reb: -0.446, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0.822, to: 0.84 } },
          { name: "Dorin Buca", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.009 } },
          { name: "Gevonte Ware", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.558, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0, to: 0.84 } },
          { name: "Diego Garavaglia", min: 9, pts: 4, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 3, composite: -1.56, zScores: { pts: -0.558, reb: -1.134, ast: -0.846, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: -0.283, to: 0.84 } },
          { name: "Kaden Powers", min: 14, pts: 6, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -1.68, zScores: { pts: -0.257, reb: 0.586, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.087, ftImpact: -1.388, to: 0.009 } },
          { name: "Max Fradkin", min: 1, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.95, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0.822, to: 0.84 } },
          { name: "Imahri Wooten", min: 9, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -0.708, reb: -1.134, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: 0, to: 0.84 } },
          { name: "Rasheed Jones", min: 20, pts: 3, reb: 0, ast: 1, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 3, composite: 1.3, zScores: { pts: -0.708, reb: -1.134, ast: -0.306, stl: 2.915, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 1.233, to: 0.84 } }
        ]
      }
    },
      {
      id: "401920242",
      line: "Dartmouth Big Green 66 @ Temple Owls 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 66,
        players: [
          { name: "Patrick Tivnan Jr.", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "Anton Strelnikov", min: 15, pts: 8, reb: 5, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -2.56, zScores: { pts: 0.044, reb: 0.586, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -1.107, ftImpact: 0.822, to: -1.653 } },
          { name: "Cam Hiatt", min: 29, pts: 8, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: 0.15, zScores: { pts: 0.044, reb: -0.446, ast: 0.234, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: -0.282, ftImpact: -0.283, to: 0.009 } },
          { name: "Landon Williams", min: 25, pts: 5, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.407, reb: -0.79, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -1.563, ftImpact: 0, to: -0.822 } },
          { name: "Cameron McNamee", min: 27, pts: 9, reb: 7, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: 0.92, zScores: { pts: 0.195, reb: 1.274, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 0.909, fgImpact: -1.519, ftImpact: -0.694, to: 0.84 } },
          { name: "Tyler Garrett", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Dan Civello", min: 16, pts: 14, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 4, zScores: { pts: 0.947, reb: -1.134, ast: -0.306, stl: -0.733, blk: 0.955, tpm: 2.451, fgImpact: 1.822, ftImpact: 0.822, to: -0.822 } },
          { name: "Acen Jimenez", min: 17, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -7.97, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: -2.484 } },
          { name: "Ernas Valauskas", min: 14, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 5, fta: 5, composite: -1.34, zScores: { pts: 0.044, reb: -0.102, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: 2.055, to: -2.484 } },
          { name: "Nikola Abusara", min: 29, pts: 11, reb: 6, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: 6.81, zScores: { pts: 0.496, reb: 0.93, ast: 0.774, stl: 0.179, blk: 2.408, tpm: -0.632, fgImpact: 0.586, ftImpact: 1.233, to: 0.84 } },
          { name: "Ben Brown", min: 14, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -0.708, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.456, ftImpact: 0, to: 0.84 } }
        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: 81,
        players: [
          { name: "Mohamed Keita", min: 12, pts: 0, reb: 3, ast: 0, stl: 2, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 2.23, zScores: { pts: -1.16, reb: -0.102, ast: -0.846, stl: 1.091, blk: 3.861, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "Dallis Dillard", min: 32, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.27, zScores: { pts: -0.106, reb: -0.446, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.13, ftImpact: 0, to: 0.009 } },
          { name: "Gavin Griffiths", min: 34, pts: 15, reb: 7, ast: 2, stl: 3, blk: 3, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 12.06, zScores: { pts: 1.097, reb: 1.274, ast: 0.234, stl: 2.003, blk: 3.861, tpm: 2.451, fgImpact: 0.173, ftImpact: 0.128, to: 0.84 } },
          { name: "Cam Scott", min: 25, pts: 13, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 5, fta: 5, composite: 2.5, zScores: { pts: 0.796, reb: -0.446, ast: -0.306, stl: 1.091, blk: -0.498, tpm: 0.909, fgImpact: -0.282, ftImpact: 2.055, to: -0.822 } },
          { name: "Derrian Ford", min: 33, pts: 18, reb: 8, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 15, ftm: 3, fta: 3, composite: 2.61, zScores: { pts: 1.549, reb: 1.618, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.109, ftImpact: 1.233, to: -0.822 } },
          { name: "Edwin Suarez Jr.", min: 24, pts: 10, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: -0.75, zScores: { pts: 0.345, reb: 0.586, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.13, ftImpact: -0.566, to: 0.009 } },
          { name: "Derrick Morton-Rivera", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Cam Wallace", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Jordan Marsh", min: 17, pts: 18, reb: 2, ast: 0, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 12, ftm: 4, fta: 5, composite: 2.89, zScores: { pts: 1.549, reb: -0.446, ast: -0.846, stl: 2.915, blk: -0.498, tpm: -0.632, fgImpact: 1.128, ftImpact: 0.539, to: -0.822 } },
          { name: "Dez White", min: 19, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 1, composite: -6.01, zScores: { pts: -1.16, reb: -0.446, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -2.886, ftImpact: -1.105, to: 0.84 } }
        ]
      }
    },
      {
      id: "401917180",
      line: "UT Martin Skyhawks 67 @ Penn State Nittany Lions 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTM", name: "UT Martin Skyhawks", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 85,
        players: [
          { name: "Roko Prkacin", min: 28, pts: 12, reb: 8, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 5, composite: 2.39, zScores: { pts: 0.646, reb: 1.618, ast: 0.774, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.586, ftImpact: 0.539, to: -0.822 } },
          { name: "Ivan Juric", min: 17, pts: 2, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.859, reb: 0.586, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Josh Reed", min: 24, pts: 12, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 3.15, zScores: { pts: 0.646, reb: -0.102, ast: 0.234, stl: 2.003, blk: -0.498, tpm: 0.138, fgImpact: 0.586, ftImpact: 0.128, to: 0.009 } },
          { name: "Roberts Blums", min: 33, pts: 21, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 7.99, zScores: { pts: 2, reb: -0.102, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 3.222, fgImpact: 2.408, ftImpact: 0, to: 0.009 } },
          { name: "Dasonte Bowen", min: 31, pts: 8, reb: 1, ast: 7, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 3.65, zScores: { pts: 0.044, reb: -0.79, ast: 2.935, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 0.13, ftImpact: 0.822, to: 0.009 } },
          { name: "Francois Wibaut", min: 11, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -2.33, zScores: { pts: -0.558, reb: -0.446, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -1.194, ftImpact: 0.822, to: 0.84 } },
          { name: "Brant Byers", min: 24, pts: 17, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 2.44, zScores: { pts: 1.398, reb: -0.102, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: -0.196, ftImpact: 0.128, to: 0.84 } },
          { name: "Tim Oboh", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.28, zScores: { pts: -1.16, reb: -1.134, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: -0.822 } },
          { name: "Thomas Allard", min: 20, pts: 6, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.61, zScores: { pts: -0.257, reb: 1.274, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.326, ftImpact: 0, to: 0.009 } },
          { name: "Jay Rodgers", min: 6, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.708, reb: -1.134, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.456, ftImpact: 0, to: 0.84 } }
        ]
      }
    },
      {
      id: "401909521",
      line: "Sacred Heart Pioneers 79 @ Georgetown Hoyas 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHU", name: "Sacred Heart Pioneers", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 97,
        players: [
          { name: "Josiah Parker", min: 26, pts: 11, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: 0.86, zScores: { pts: 0.496, reb: 0.93, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 1.041, ftImpact: -2.21, to: 0.009 } },
          { name: "Vince Iwuchukwu", min: 21, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 1.02, zScores: { pts: 0.646, reb: 0.586, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.217, ftImpact: 0.822, to: 0.009 } },
          { name: "Kayvaun Mulready", min: 36, pts: 31, reb: 8, ast: 6, stl: 2, blk: 0, to: 1, tpm: 9, fgm: 10, fga: 19, ftm: 2, fta: 2, composite: 16.09, zScores: { pts: 3.505, reb: 1.618, ast: 2.395, stl: 1.091, blk: -0.498, tpm: 6.305, fgImpact: 0.845, ftImpact: 0.822, to: 0.009 } },
          { name: "Elmarko Jackson", min: 33, pts: 12, reb: 4, ast: 6, stl: 4, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 8.7, zScores: { pts: 0.646, reb: 0.242, ast: 2.395, stl: 2.915, blk: 2.408, tpm: -0.632, fgImpact: 0.173, ftImpact: 0.539, to: 0.009 } },
          { name: "Jaland Lowe", min: 32, pts: 10, reb: 0, ast: 8, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 1, fta: 2, composite: 2.71, zScores: { pts: 0.345, reb: -1.134, ast: 3.475, stl: 1.091, blk: 0.955, tpm: 0.138, fgImpact: -1.476, ftImpact: -0.694, to: 0.009 } },
          { name: "Pedro Pastre", min: 8, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.708, reb: -1.134, ast: -0.306, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Caleb Williams", min: 15, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: -0.106, reb: -0.79, ast: -0.846, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: 0.955, ftImpact: 0, to: 0.009 } },
          { name: "Chol Machot", min: 15, pts: 9, reb: 8, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 2.44, zScores: { pts: 0.195, reb: 1.618, ast: -0.306, stl: -0.733, blk: 2.408, tpm: -0.632, fgImpact: 1.41, ftImpact: -0.694, to: -0.822 } },
          { name: "Seal Diouf", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.859, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Gabriel Landeira", min: 10, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.16, reb: -0.446, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.009 } }
        ]
      }
    },
      {
      id: "401921758",
      line: "Florida International Panthers 85 @ UCF Knights 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FIU", name: "Florida International Panthers", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 76,
        players: [
          { name: "Churchill Abass", min: 10, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.16, reb: -1.134, ast: 0.234, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "John Bol", min: 31, pts: 13, reb: 14, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 2.25, zScores: { pts: 0.796, reb: 3.682, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.196, ftImpact: 0.128, to: 0.009 } },
          { name: "Arturo Dean", min: 31, pts: 4, reb: 8, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 4, fta: 7, composite: -4.37, zScores: { pts: -0.558, reb: 1.618, ast: 1.314, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -2.474, ftImpact: -1.67, to: -1.653 } },
          { name: "Riley Kugel", min: 32, pts: 12, reb: 7, ast: 2, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 4.05, zScores: { pts: 0.646, reb: 1.274, ast: 0.234, stl: 1.091, blk: 0.955, tpm: 0.909, fgImpact: -1.064, ftImpact: 0.822, to: -0.822 } },
          { name: "Dior Johnson", min: 33, pts: 20, reb: 2, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 16, ftm: 8, fta: 8, composite: -0.68, zScores: { pts: 1.85, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -2.257, ftImpact: 3.289, to: -2.484 } },
          { name: "Lewis Walker", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Jason Asemota", min: 8, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.16, reb: 0.242, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.237, ftImpact: 0, to: 0.009 } },
          { name: "Elijah Hulsewe", min: 6, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.257, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 1.367, ftImpact: 0, to: 0.84 } },
          { name: "Jahda Swann", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Carmelo Pacheco", min: 23, pts: 15, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 1.097, reb: 0.242, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 3.222, fgImpact: 1.041, ftImpact: 0, to: 0.009 } },
          { name: "Mister Dean", min: 16, pts: 6, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 0.82, zScores: { pts: -0.257, reb: -0.446, ast: 0.774, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: 1.644, to: 0.009 } }
        ]
      }
    },
      {
      id: "401920199",
      line: "Maryland Eastern Shore Hawks 41 @ Saint Joseph's Hawks 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UMES", name: "Maryland Eastern Shore Hawks", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 77,
        players: [
          { name: "Davis Kemper", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.34, zScores: { pts: -0.708, reb: -0.79, ast: -0.846, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: -0.369, ftImpact: 0, to: 0.009 } },
          { name: "Sean Logan", min: 19, pts: 9, reb: 2, ast: 1, stl: 1, blk: 4, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 4, composite: 0.74, zScores: { pts: 0.195, reb: -0.446, ast: -0.306, stl: 0.179, blk: 5.313, tpm: -0.632, fgImpact: 0.998, ftImpact: -2.904, to: -1.653 } },
          { name: "BJ Ranson", min: 20, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 1.04, zScores: { pts: 0.947, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.629, ftImpact: 0.128, to: 0.84 } },
          { name: "Khaafiq Myers", min: 24, pts: 13, reb: 3, ast: 7, stl: 5, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 5.93, zScores: { pts: 0.796, reb: -0.102, ast: 2.935, stl: 3.828, blk: -0.498, tpm: 0.138, fgImpact: 1.041, ftImpact: -1.388, to: -0.822 } },
          { name: "Jaiden Glover-Toscano", min: 23, pts: 10, reb: 1, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 1, composite: 1.98, zScores: { pts: 0.345, reb: -0.79, ast: 0.774, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: 1.041, ftImpact: -1.105, to: 0.84 } },
          { name: "Keoni Sacco", min: 16, pts: 3, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.2, zScores: { pts: -0.708, reb: 0.242, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: -0.694, to: -0.822 } },
          { name: "Donovan Flamer", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -0.43, zScores: { pts: -0.407, reb: -0.102, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.087, ftImpact: 0.411, to: 0.84 } },
          { name: "Luis Nonfon", min: 6, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.16, reb: -0.79, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.009 } },
          { name: "Will Lange", min: 6, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.62, zScores: { pts: -0.708, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0.411, to: 0.84 } },
          { name: "Mekai Johnson", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Billy Rayer", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Austin Williford", min: 17, pts: 8, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.57, zScores: { pts: 0.044, reb: 0.586, ast: -0.306, stl: 1.091, blk: 0.955, tpm: -0.632, fgImpact: 1.822, ftImpact: 0, to: 0.009 } },
          { name: "Logan Carey", min: 17, pts: 6, reb: 1, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.34, zScores: { pts: -0.257, reb: -0.79, ast: 0.234, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: 0.087, ftImpact: -0.694, to: -1.653 } },
          { name: "Owen Verna", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.708, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -1.194, ftImpact: 0, to: 0.009 } }
        ]
      }
    },
      {
      id: "401911267",
      line: "UAlbany Great Danes 60 @ St. Bonaventure Bonnies 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UALB", name: "UAlbany Great Danes", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 77,
        players: [
          { name: "Ryan Kalambay", min: 22, pts: 4, reb: 6, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.558, reb: 0.93, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.087, ftImpact: 0, to: -0.822 } },
          { name: "Zach Philipkoski", min: 31, pts: 16, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 5, fta: 6, composite: 6.45, zScores: { pts: 1.248, reb: 0.242, ast: 0.774, stl: 1.091, blk: 0.955, tpm: 0.138, fgImpact: 1.041, ftImpact: 0.951, to: 0.009 } },
          { name: "Ilia Ermakov", min: 33, pts: 10, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: 0.345, reb: -0.102, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 0.909, fgImpact: 0.173, ftImpact: 0, to: -1.653 } },
          { name: "Taj Au-Duke", min: 29, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 9, fta: 13, composite: -1.47, zScores: { pts: 1.097, reb: -0.446, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.695, ftImpact: -0.72, to: 0.009 } },
          { name: "Ari Fulton", min: 33, pts: 11, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 7, fta: 8, composite: -0.23, zScores: { pts: 0.496, reb: 1.274, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -1.15, ftImpact: 1.773, to: -0.822 } },
          { name: "Cameron Blankenberg", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.02, zScores: { pts: -0.708, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: -0.694, to: 0.84 } },
          { name: "Joe Grahovac", min: 12, pts: 4, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: -0.558, reb: -0.102, ast: -0.306, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -1.194, ftImpact: 0.822, to: 0.84 } },
          { name: "Mason Blackwood", min: 20, pts: 7, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.18, zScores: { pts: -0.106, reb: 0.93, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 0.542, ftImpact: 0, to: 0.84 } },
          { name: "Ryan Heath", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Akbar Waheed III", min: 10, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.106, reb: -0.446, ast: -0.846, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: 1.367, ftImpact: 0, to: -0.822 } }
        ]
      }
    },
      {
      id: "401909723",
      line: "Canisius Golden Griffins 47 @ Syracuse Orange 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAN", name: "Canisius Golden Griffins", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: 104,
        players: [
          { name: "Mark Morano", min: 28, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: 0.496, reb: -0.102, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 1.68, fgImpact: 0.998, ftImpact: 0, to: 0.84 } },
          { name: "Amarri Monroe", min: 18, pts: 23, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 9, ftm: 4, fta: 4, composite: 7.68, zScores: { pts: 2.301, reb: -0.102, ast: -0.846, stl: 1.091, blk: -0.498, tpm: 1.68, fgImpact: 3.233, ftImpact: 1.644, to: -0.822 } },
          { name: "Sadiq White Jr.", min: 25, pts: 16, reb: 5, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 7, composite: 1.2, zScores: { pts: 1.248, reb: 0.586, ast: 0.774, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 1.497, ftImpact: -1.67, to: -0.822 } },
          { name: "Luke Wilson", min: 19, pts: 4, reb: 1, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 1.05, zScores: { pts: -0.558, reb: -0.79, ast: -0.306, stl: 1.091, blk: 0.955, tpm: -0.632, fgImpact: 0.456, ftImpact: 0.822, to: 0.009 } },
          { name: "Ryan Moesch", min: 29, pts: 15, reb: 5, ast: 7, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 7.65, zScores: { pts: 1.097, reb: 0.586, ast: 2.935, stl: 2.003, blk: 0.955, tpm: 0.909, fgImpact: -0.152, ftImpact: -0.694, to: 0.009 } },
          { name: "Francis Folefac", min: 3, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.16, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Tasman Goodrick", min: 12, pts: 7, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 0.88, zScores: { pts: -0.106, reb: 1.274, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 1.367, ftImpact: -0.694, to: 0.84 } },
          { name: "Abdramane Siby", min: 18, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.99, zScores: { pts: -0.558, reb: -0.446, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.911, ftImpact: -1.105, to: 0.009 } },
          { name: "Iker Martinez", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -5.34, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: -1.105, to: 0.009 } },
          { name: "Kiyan Anthony", min: 26, pts: 18, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 13, ftm: 3, fta: 4, composite: 4.55, zScores: { pts: 1.549, reb: 0.586, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: -0.152, ftImpact: 0.128, to: 0.84 } },
          { name: "Garwey Dual", min: 18, pts: 4, reb: 1, ast: 4, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 2.67, zScores: { pts: -0.558, reb: -0.79, ast: 1.314, stl: 1.091, blk: 0.955, tpm: -0.632, fgImpact: 0.456, ftImpact: 0.822, to: 0.009 } }
        ]
      }
    },
      {
      id: "401909702",
      line: "Jacksonville Dolphins 71 @ Florida State Seminoles 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JAX", name: "Jacksonville Dolphins", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 84,
        players: [
          { name: "Alex Steen", min: 15, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -3.37, zScores: { pts: -0.257, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 1.644, to: -0.822 } },
          { name: "Sebastian Rancik", min: 32, pts: 19, reb: 8, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 15, ftm: 5, fta: 6, composite: 2.09, zScores: { pts: 1.699, reb: 1.618, ast: 0.774, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.977, ftImpact: 0.951, to: -1.653 } },
          { name: "Elisee Assui", min: 22, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -6.43, zScores: { pts: -1.009, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.237, ftImpact: -0.694, to: 0.009 } },
          { name: "Jasen Lopez", min: 33, pts: 18, reb: 1, ast: 3, stl: 5, blk: 1, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 7.14, zScores: { pts: 1.549, reb: -0.79, ast: 0.774, stl: 3.828, blk: 0.955, tpm: 1.68, fgImpact: 0.672, ftImpact: 0.128, to: -1.653 } },
          { name: "Kam Taylor", min: 34, pts: 11, reb: 7, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 1.98, zScores: { pts: 0.496, reb: 1.274, ast: 1.855, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.629, ftImpact: 0.411, to: -0.822 } },
          { name: "Cooper Schwieger", min: 16, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.407, reb: -0.102, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.087, ftImpact: 0, to: 0.84 } },
          { name: "Marcis Ponder", min: 22, pts: 13, reb: 10, ast: 0, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 6, composite: 8.16, zScores: { pts: 0.796, reb: 2.306, ast: -0.846, stl: -0.733, blk: 5.313, tpm: -0.632, fgImpact: 0.998, ftImpact: 0.951, to: 0.009 } },
          { name: "Brandon Bass Jr.", min: 26, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -0.4, zScores: { pts: 0.496, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.239, ftImpact: 0.411, to: 0.009 } }
        ]
      }
    },
      {
      id: "401906766",
      line: "Alabama Crimson Tide 102 @ South Florida Bulls 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 102,
        players: [
          { name: "London Jemison", min: 29, pts: 10, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.47, zScores: { pts: 0.345, reb: 0.242, ast: 0.234, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.217, ftImpact: 0, to: 0.84 } },
          { name: "Drew Fielder", min: 26, pts: 24, reb: 6, ast: 3, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 8, fga: 16, ftm: 4, fta: 4, composite: 8.83, zScores: { pts: 2.452, reb: 0.93, ast: 0.774, stl: -0.733, blk: 0.955, tpm: 2.451, fgImpact: 0.346, ftImpact: 1.644, to: 0.009 } },
          { name: "Brandon Garrison", min: 24, pts: 6, reb: 3, ast: 4, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.08, zScores: { pts: -0.257, reb: -0.102, ast: 1.314, stl: 0.179, blk: 3.861, tpm: -0.632, fgImpact: 0.542, ftImpact: 0, to: -0.822 } },
          { name: "Amari Allen", min: 38, pts: 22, reb: 8, ast: 7, stl: 1, blk: 0, to: 5, tpm: 4, fgm: 8, fga: 16, ftm: 2, fta: 2, composite: 6.69, zScores: { pts: 2.151, reb: 1.618, ast: 2.935, stl: 0.179, blk: -0.498, tpm: 2.451, fgImpact: 0.346, ftImpact: 0.822, to: -3.316 } },
          { name: "Aden Holloway", min: 34, pts: 24, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 6, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 8.31, zScores: { pts: 2.452, reb: 0.242, ast: 0.234, stl: -0.733, blk: 0.955, tpm: 3.992, fgImpact: 1.171, ftImpact: 0.822, to: -0.822 } },
          { name: "Anderson Diaz", min: 14, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -5.24, zScores: { pts: -0.558, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: -1.388, to: 0.009 } },
          { name: "Qayden Samuels", min: 26, pts: 10, reb: 11, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 5.73, zScores: { pts: 0.345, reb: 2.65, ast: 0.774, stl: 0.179, blk: 0.955, tpm: 0.138, fgImpact: -0.282, ftImpact: 0.128, to: 0.84 } },
          { name: "Cole Cloer", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0, to: 0.84 } }
        ]
      },
      home: {
        abbr: "SoFL", name: "South Florida Bulls", score: 91,
        players: [
          { name: "Garrett Johnson", min: 24, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 11, ftm: 1, fta: 3, composite: -5.96, zScores: { pts: -0.106, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.932, ftImpact: -1.799, to: 0.84 } },
          { name: "Zayden High", min: 30, pts: 25, reb: 11, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 11, fga: 18, ftm: 2, fta: 2, composite: 10.8, zScores: { pts: 2.602, reb: 2.65, ast: 1.855, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: 2.126, ftImpact: 0.822, to: 0.009 } },
          { name: "Chris Davis Jr.", min: 35, pts: 24, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 16, ftm: 7, fta: 7, composite: 6.95, zScores: { pts: 2.452, reb: 1.618, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 1.68, fgImpact: -0.521, ftImpact: 2.878, to: 0.009 } },
          { name: "Sonny Wilson", min: 38, pts: 18, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 17, ftm: 2, fta: 4, composite: 1.17, zScores: { pts: 1.549, reb: 0.242, ast: 1.855, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.066, ftImpact: -1.388, to: 0.84 } },
          { name: "Mike James", min: 34, pts: 11, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 2.42, zScores: { pts: 0.496, reb: 0.242, ast: -0.846, stl: -0.733, blk: 2.408, tpm: 1.68, fgImpact: -0.282, ftImpact: -1.388, to: 0.84 } },
          { name: "Tiefing Diawara", min: 10, pts: 0, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -1.16, reb: -0.102, ast: 0.234, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Andrej Shoshkikj", min: 11, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.54, zScores: { pts: -0.558, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0.822, to: -0.822 } },
          { name: "Josh Omojafo", min: 18, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.859, reb: 0.242, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0, to: -0.822 } }
        ]
      }
    },
      {
      id: "401902285",
      line: "South Carolina Upstate Spartans 48 @ Butler Bulldogs 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UPST", name: "South Carolina Upstate Spartans", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 88,
        players: [
          { name: "Asim Djulovic", min: 26, pts: 20, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 8, fga: 13, ftm: 0, fta: 2, composite: 5.93, zScores: { pts: 1.85, reb: 0.586, ast: -0.306, stl: 0.179, blk: 0.955, tpm: 2.451, fgImpact: 1.583, ftImpact: -2.21, to: 0.84 } },
          { name: "Samis Calderon", min: 24, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: -0.257, reb: 0.242, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.738, ftImpact: 0, to: 0.84 } },
          { name: "Drayton Jones", min: 15, pts: 1, reb: 4, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 4, composite: -3.26, zScores: { pts: -1.009, reb: 0.242, ast: -0.306, stl: 0.179, blk: 2.408, tpm: -0.632, fgImpact: -0.412, ftImpact: -2.904, to: -0.822 } },
          { name: "Samu Adler", min: 23, pts: 5, reb: 7, ast: 6, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 3, composite: -2.99, zScores: { pts: -0.407, reb: 1.274, ast: 2.395, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -1.563, ftImpact: -1.799, to: -2.484 } },
          { name: "Eduardo Klafke", min: 30, pts: 14, reb: 10, ast: 4, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 7.2, zScores: { pts: 0.947, reb: 2.306, ast: 1.314, stl: 2.003, blk: -0.498, tpm: 0.909, fgImpact: 0.217, ftImpact: 0.822, to: -0.822 } },
          { name: "Marko Maric", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -1.16, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Treyson Anderson", min: 22, pts: 12, reb: 9, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 2.11, zScores: { pts: 0.646, reb: 1.962, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.217, ftImpact: -0.694, to: 0.84 } },
          { name: "Christian Moore", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.859, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0, to: 0.84 } },
          { name: "Herly Brutus", min: 3, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Baron Walker", min: 22, pts: 7, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -0.29, zScores: { pts: -0.106, reb: 0.242, ast: 1.314, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.738, ftImpact: -0.694, to: 0.009 } },
          { name: "Jordan Ellerbee", min: 25, pts: 21, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 8, fga: 14, ftm: 1, fta: 2, composite: 5.16, zScores: { pts: 2, reb: 0.93, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: 1.171, ftImpact: -0.694, to: 0.84 } }
        ]
      }
    },
      {
      id: "401925834",
      line: "Winthrop Eagles 67 @ North Texas Mean Green 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WIN", name: "Winthrop Eagles", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 74,
        players: [
          { name: "Ousmane Ndour", min: 14, pts: 2, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.859, reb: -0.102, ast: -0.846, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0, to: 0.84 } },
          { name: "Aeneas Alexander", min: 25, pts: 12, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: 0.94, zScores: { pts: 0.646, reb: -0.102, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.651, ftImpact: 1.233, to: 0.84 } },
          { name: "Je'Shawn Stevenson", min: 33, pts: 9, reb: 7, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 16, ftm: 1, fta: 2, composite: -2.06, zScores: { pts: 0.195, reb: 1.274, ast: 0.234, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: -3.125, ftImpact: -0.694, to: -0.822 } },
          { name: "Amar Amkou", min: 35, pts: 18, reb: 9, ast: 0, stl: 2, blk: 3, to: 0, tpm: 3, fgm: 4, fga: 10, ftm: 7, fta: 8, composite: 11.26, zScores: { pts: 1.549, reb: 1.962, ast: -0.846, stl: 1.091, blk: 3.861, tpm: 1.68, fgImpact: -0.651, ftImpact: 1.773, to: 0.84 } },
          { name: "Cash Chavis", min: 38, pts: 12, reb: 3, ast: 4, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 5, fta: 8, composite: 2.1, zScores: { pts: 0.646, reb: -0.102, ast: 1.314, stl: 1.091, blk: 0.955, tpm: 0.138, fgImpact: -0.695, ftImpact: -1.259, to: 0.009 } },
          { name: "TJ Crumble", min: 19, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -1, zScores: { pts: 0.044, reb: 0.586, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.542, ftImpact: 0.822, to: -0.822 } },
          { name: "Braylon Barnes", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.84 } },
          { name: "EJ Horton", min: 32, pts: 13, reb: 6, ast: 2, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 5, fta: 6, composite: 5.1, zScores: { pts: 0.796, reb: 0.93, ast: 0.234, stl: 2.915, blk: 0.955, tpm: -0.632, fgImpact: -1.064, ftImpact: 0.951, to: 0.009 } },
          { name: "Marcus Zelee", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } }
        ]
      }
    },
      {
      id: "401919834",
      line: "Mercyhurst Lakers 67 @ Northwestern Wildcats 75 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "MERC", name: "Mercyhurst Lakers", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "NW", name: "Northwestern Wildcats", score: 75,
        players: [
          { name: "Okku Federiko", min: 26, pts: 8, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: -0.72, zScores: { pts: 0.044, reb: 0.586, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 0.998, ftImpact: -1.105, to: 0.009 } },
          { name: "Jack Karasinski", min: 39, pts: 14, reb: 9, ast: 5, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 9.78, zScores: { pts: 0.947, reb: 1.962, ast: 1.855, stl: 2.003, blk: 0.955, tpm: 0.138, fgImpact: 1.497, ftImpact: 0.411, to: 0.009 } },
          { name: "Phoenix Gill", min: 32, pts: 18, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 4, fta: 6, composite: 3.92, zScores: { pts: 1.549, reb: 0.242, ast: 0.774, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 1.952, ftImpact: -0.566, to: 0.009 } },
          { name: "Angelo Ciaravino", min: 37, pts: 6, reb: 7, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 6, composite: 1.62, zScores: { pts: -0.257, reb: 1.274, ast: -0.846, stl: 0.179, blk: 2.408, tpm: -0.632, fgImpact: -0.781, ftImpact: -0.566, to: 0.84 } },
          { name: "LA Pratt", min: 45, pts: 25, reb: 3, ast: 3, stl: 0, blk: 0, to: 9, tpm: 1, fgm: 7, fga: 15, ftm: 10, fta: 12, composite: -2.67, zScores: { pts: 2.602, reb: -0.102, ast: 0.774, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.109, ftImpact: 1.901, to: -6.64 } },
          { name: "Colin Smith", min: 23, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.7, zScores: { pts: -0.859, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0.822, to: 0.84 } },
          { name: "Aleksej Kostic", min: 9, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.16, reb: -0.79, ast: -0.306, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.009 } },
          { name: "Dylan Williams", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Jayden Hodge", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -0.859, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0, to: 0.009 } }
        ]
      }
    },
      {
      id: "401919044",
      line: "Oral Roberts Golden Eagles 64 @ Oklahoma State Cowboys 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORU", name: "Oral Roberts Golden Eagles", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 79,
        players: [
          { name: "Latrell Allmond", min: 23, pts: 9, reb: 10, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 1.65, zScores: { pts: 0.195, reb: 2.306, ast: -0.846, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 0.173, ftImpact: -0.694, to: 0.009 } },
          { name: "Julius Halaifonua", min: 27, pts: 24, reb: 5, ast: 6, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 11, fga: 17, ftm: 0, fta: 1, composite: 8.92, zScores: { pts: 2.452, reb: 0.586, ast: 2.395, stl: 0.179, blk: 0.955, tpm: 0.909, fgImpact: 2.538, ftImpact: -1.105, to: 0.009 } },
          { name: "Anthony Felesi", min: 33, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 0.61, zScores: { pts: 0.646, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.217, ftImpact: 0.411, to: 0.84 } },
          { name: "Parker Robinson", min: 17, pts: 10, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.75, zScores: { pts: 0.345, reb: -0.79, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 0.909, fgImpact: 1.822, ftImpact: 0, to: 0.009 } },
          { name: "Kashie Natt", min: 31, pts: 11, reb: 9, ast: 7, stl: 7, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: 11.91, zScores: { pts: 0.496, reb: 1.962, ast: 2.935, stl: 5.652, blk: 0.955, tpm: 0.138, fgImpact: -1.888, ftImpact: 0.822, to: 0.84 } },
          { name: "Andrija Grbovic", min: 13, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -0.859, reb: 0.242, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.606, ftImpact: 0, to: 0.84 } },
          { name: "Benjamin Ahmed", min: 10, pts: 3, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.46, zScores: { pts: -0.708, reb: 1.274, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: -0.694, to: 0.009 } },
          { name: "Jacob Walker", min: 22, pts: 3, reb: 3, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.708, reb: -0.102, ast: 1.314, stl: -0.733, blk: 0.955, tpm: 0.138, fgImpact: -1.606, ftImpact: 0, to: -0.822 } },
          { name: "Luka Bogavac", min: 12, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -0.708, reb: -0.102, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -1.606, ftImpact: 0, to: 0.009 } },
          { name: "Kanye Clary", min: 12, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -0.859, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0, to: 0.009 } }
        ]
      }
    },
      {
      id: "401921069",
      line: "San Francisco Dons 64 @ Texas State Bobcats 52 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USF", name: "San Francisco Dons", score: 64,
        players: [
          { name: "Ndewedo Newbury", min: 39, pts: 13, reb: 8, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 12, ftm: 3, fta: 4, composite: 2.81, zScores: { pts: 0.796, reb: 1.618, ast: 0.234, stl: 1.091, blk: -0.498, tpm: 0.909, fgImpact: -1.476, ftImpact: 0.128, to: 0.009 } },
          { name: "Ismaila Diagne", min: 30, pts: 10, reb: 8, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 6, fta: 9, composite: 3.27, zScores: { pts: 0.345, reb: 1.618, ast: -0.846, stl: -0.733, blk: 3.861, tpm: -0.632, fgImpact: 0.499, ftImpact: -0.848, to: 0.009 } },
          { name: "Andrew Hilman", min: 37, pts: 14, reb: 9, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 3.98, zScores: { pts: 0.947, reb: 1.962, ast: -0.846, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: 0.217, ftImpact: 0.128, to: 0.84 } },
          { name: "Dylan Bordon", min: 38, pts: 22, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 15, ftm: 7, fta: 9, composite: 2.08, zScores: { pts: 2.151, reb: -0.446, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.109, ftImpact: 0.668, to: 0.84 } },
          { name: "Yoav Vitlem", min: 36, pts: 5, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 4, composite: -3.81, zScores: { pts: -0.407, reb: -0.102, ast: 0.774, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -1.606, ftImpact: -1.388, to: 0.009 } },
          { name: "Ziga Daneu", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Jaroslavs Pihtovs", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Jaylen Hunter-Coleman", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.16, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.009 } },
          { name: "Aidan Braccia", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } }
        ]
      },
      home: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 52,
        players: [
          { name: "DJ Hall", min: 30, pts: 12, reb: 7, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: 0.646, reb: 1.274, ast: 1.855, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.608, ftImpact: 0, to: 0.009 } },
          { name: "Paul Djobet", min: 24, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -6.57, zScores: { pts: -0.708, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.194, ftImpact: -0.694, to: -0.822 } },
          { name: "Robert Fields", min: 18, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.859, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Dimp Pernell", min: 32, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.84, zScores: { pts: 0.345, reb: 0.93, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.651, ftImpact: 0, to: 0.84 } },
          { name: "Quel'Ron House", min: 29, pts: 11, reb: 0, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: -0.39, zScores: { pts: 0.496, reb: -1.134, ast: 1.314, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.217, ftImpact: 0.411, to: -1.653 } },
          { name: "David Abisogun", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Kole Grandison", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.41, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.009 } },
          { name: "Ronald Jessamy", min: 16, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -0.708, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: -0.694, to: 0.84 } },
          { name: "KJ Younger", min: 21, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.708, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: 0, to: 0.84 } },
          { name: "Ky Pernell", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Mark Drone", min: 17, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.33, zScores: { pts: 0.044, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.738, ftImpact: 0.822, to: 0.84 } },
          { name: "Caleb Steger", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } }
        ]
      }
    },
      {
      id: "401916310",
      line: "Texas Southern Tigers 55 @ Minnesota Golden Gophers 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TXSO", name: "Texas Southern Tigers", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 72,
        players: [
          { name: "Jaylen Crocker-Johnson", min: 36, pts: 21, reb: 9, ast: 2, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 10, ftm: 6, fta: 9, composite: 5.97, zScores: { pts: 2, reb: 1.962, ast: 0.234, stl: 2.003, blk: -0.498, tpm: 1.68, fgImpact: 1.084, ftImpact: -0.848, to: -1.653 } },
          { name: "Malick Kordel", min: 21, pts: 12, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: -0.68, zScores: { pts: 0.646, reb: 1.274, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 1.497, ftImpact: -1.105, to: -0.822 } },
          { name: "Isaac Asuma", min: 33, pts: 4, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.558, reb: 0.586, ast: 0.774, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -2.387, ftImpact: 0, to: 0.009 } },
          { name: "Cade Tyson", min: 26, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 5, fta: 7, composite: -0.37, zScores: { pts: 0.345, reb: 0.242, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.326, ftImpact: -0.154, to: 0.009 } },
          { name: "Kyan Evans", min: 30, pts: 14, reb: 2, ast: 6, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 5.48, zScores: { pts: 0.947, reb: -0.446, ast: 2.395, stl: 2.003, blk: -0.498, tpm: 0.909, fgImpact: 0.173, ftImpact: 1.644, to: -1.653 } },
          { name: "Grayson Grove", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Bobby Durkin", min: 11, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -0.859, reb: -0.79, ast: 0.234, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0, to: 0.009 } },
          { name: "Nolan Groves", min: 10, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.47, zScores: { pts: -0.859, reb: -0.102, ast: -0.306, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0.822, to: 0.009 } },
          { name: "Kai Shinholster", min: 25, pts: 7, reb: 3, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 6, composite: -2.59, zScores: { pts: -0.106, reb: -0.102, ast: -0.846, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: -2.082, to: -0.822 } },
          { name: "Malachi Palmer", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.4, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.237, ftImpact: 0, to: 0.84 } }
        ]
      }
    },
      {
      id: "401930159",
      line: "UT Permian Basin Falcons 63 @ UTEP Miners 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTPB", name: "UT Permian Basin Falcons", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: 87,
        players: [
          { name: "Youssouf Traore", min: 25, pts: 17, reb: 6, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 7, ftm: 3, fta: 3, composite: 5.29, zScores: { pts: 1.398, reb: 0.93, ast: -0.306, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 3.189, ftImpact: 1.233, to: -1.653 } },
          { name: "Augusto Cassia", min: 20, pts: 13, reb: 2, ast: 1, stl: 2, blk: 1, to: 4, tpm: 3, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.15, zScores: { pts: 0.796, reb: -0.446, ast: -0.306, stl: 1.091, blk: 0.955, tpm: 1.68, fgImpact: 1.866, ftImpact: 0, to: -2.484 } },
          { name: "Cam McDaniels", min: 27, pts: 17, reb: 3, ast: 4, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 5.13, zScores: { pts: 1.398, reb: -0.102, ast: 1.314, stl: 1.091, blk: -0.498, tpm: 1.68, fgImpact: 1.909, ftImpact: 0.822, to: -2.484 } },
          { name: "Leif Moeller", min: 30, pts: 11, reb: 5, ast: 9, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: 8.88, zScores: { pts: 0.496, reb: 0.586, ast: 4.015, stl: 1.091, blk: -0.498, tpm: 1.68, fgImpact: 0.955, ftImpact: -0.283, to: 0.84 } },
          { name: "Reese Miller", min: 16, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.859, reb: -1.134, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.781, ftImpact: 0, to: 0.84 } },
          { name: "Reid Cason", min: 11, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.257, reb: -0.446, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: 1.367, ftImpact: 0, to: -0.822 } },
          { name: "Janusz Ratowski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Isaiah Ward", min: 12, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -1.16, reb: -1.134, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.009 } },
          { name: "Delano Tarpley", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.859, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Kaleb Jackson", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.708, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Ryan Jackson Jr.", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 3, composite: -4.17, zScores: { pts: -0.708, reb: -0.79, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: -1.799, to: 0.84 } },
          { name: "Donovan Criss", min: 21, pts: 3, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 4, composite: -5.76, zScores: { pts: -0.708, reb: 1.274, ast: 0.774, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -2.43, ftImpact: -4.42, to: 0.84 } },
          { name: "Jace Whiting", min: 21, pts: 10, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.71, zScores: { pts: 0.345, reb: -0.79, ast: -0.306, stl: 1.091, blk: -0.498, tpm: 0.909, fgImpact: 0.955, ftImpact: 0.822, to: -0.822 } }
        ]
      }
    },
      {
      id: "401926232",
      line: "Colorado Christian Cougars 40 @ Denver Pioneers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COCU", name: "Colorado Christian Cougars", score: 40,
        players: [

        ]
      },
      home: {
        abbr: "Denv", name: "Denver Pioneers", score: 71,
        players: [
          { name: "Oskar Stumer", min: 24, pts: 4, reb: 7, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.558, reb: 1.274, ast: 1.314, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.087, ftImpact: 0, to: -1.653 } },
          { name: "Harry Bates", min: 10, pts: 0, reb: 3, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -1.16, reb: -0.102, ast: -0.306, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: -0.822 } },
          { name: "Shaun Wysocki", min: 28, pts: 2, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.859, reb: 0.242, ast: -0.306, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: -2.43, ftImpact: 0, to: 0.84 } },
          { name: "Carson Johnson", min: 28, pts: 21, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 8, fga: 15, ftm: 1, fta: 1, composite: 6.4, zScores: { pts: 2, reb: 0.93, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: 0.759, ftImpact: 0.411, to: 0.84 } },
          { name: "Kam Martin", min: 25, pts: 19, reb: 2, ast: 0, stl: 3, blk: 1, to: 0, tpm: 4, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 8.61, zScores: { pts: 1.699, reb: -0.446, ast: -0.846, stl: 2.003, blk: 0.955, tpm: 2.451, fgImpact: 1.54, ftImpact: 0.411, to: 0.84 } },
          { name: "Charlie Dimmock", min: 20, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.16, zScores: { pts: -0.558, reb: -0.446, ast: 0.774, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0, to: 0.84 } },
          { name: "Jordan Rogers", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.708, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Spencer Mahoney", min: 4, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.407, reb: -0.79, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 0.087, ftImpact: 0, to: 0.84 } },
          { name: "Baba Mbengue", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.859, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Will Kirsch", min: 3, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.708, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Trey Cady", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.16, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Jaelen Nelson", min: 9, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.94, zScores: { pts: -0.257, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0.822, to: 0.84 } },
          { name: "CJ Hyland", min: 12, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.859, reb: -0.446, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0, to: 0.84 } },
          { name: "Logan Threatt", min: 17, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.27, zScores: { pts: -1.16, reb: 0.242, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: -0.822 } }
        ]
      }
    },
      {
      id: "401920437",
      line: "Utah Valley Wolverines 53 @ Boise State Broncos 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UVU", name: "Utah Valley Wolverines", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 87,
        players: [
          { name: "Dovydas Butka", min: 27, pts: 19, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 12, ftm: 3, fta: 6, composite: 0.73, zScores: { pts: 1.699, reb: 1.274, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 1.996, ftImpact: -2.082, to: 0.009 } },
          { name: "Spencer Ahrens", min: 22, pts: 18, reb: 6, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 8, fga: 15, ftm: 1, fta: 1, composite: 4.62, zScores: { pts: 1.549, reb: 0.93, ast: -0.306, stl: 0.179, blk: 0.955, tpm: 0.138, fgImpact: 0.759, ftImpact: 0.411, to: 0.009 } },
          { name: "Aginaldo Neto", min: 30, pts: 10, reb: 4, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 2, fta: 4, composite: -0.21, zScores: { pts: 0.345, reb: 0.242, ast: 0.774, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: -1.064, ftImpact: -1.388, to: 0.009 } },
          { name: "Julian Bowie", min: 12, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.27, zScores: { pts: -0.407, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: 0.822, to: 0.84 } },
          { name: "Damari Wheeler-Thomas", min: 30, pts: 11, reb: 0, ast: 5, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.33, zScores: { pts: 0.496, reb: -1.134, ast: 1.855, stl: 2.003, blk: -0.498, tpm: 1.68, fgImpact: 0.586, ftImpact: 0, to: -1.653 } },
          { name: "Jikany Deang", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.708, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: 0, to: 0.84 } },
          { name: "Kaur Tomann", min: 16, pts: 6, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: -0.257, reb: -0.79, ast: 1.314, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: 0.911, ftImpact: 0, to: 0.84 } },
          { name: "Bhan Buom", min: 4, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.16, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } },
          { name: "Pearson Carmichael", min: 20, pts: 7, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -0.76, zScores: { pts: -0.106, reb: 1.618, ast: -0.306, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.695, ftImpact: -1.105, to: 0.009 } },
          { name: "Ethan Lathan", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.859, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.84 } },
          { name: "Rayzhon Bergersen", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.16, reb: -0.446, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.009 } },
          { name: "Lamar Washington", min: 14, pts: 3, reb: 2, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.708, reb: -0.446, ast: 0.234, stl: 1.091, blk: -0.498, tpm: 0.138, fgImpact: -0.781, ftImpact: 0, to: -1.653 } },
          { name: "Ty Rodgers", min: 10, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.708, reb: -0.446, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.781, ftImpact: 0, to: -0.822 } }
        ]
      }
    },
      {
      id: "401918953",
      line: "Long Island University Sharks 57 @ Louisville Cardinals 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIU", name: "Long Island University Sharks", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Lou", name: "Louisville Cardinals", score: 73,
        players: [
          { name: "Flory Bidunga", min: 35, pts: 14, reb: 13, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 4, fta: 10, composite: -0.16, zScores: { pts: 0.947, reb: 3.338, ast: 0.234, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 0.629, ftImpact: -4.985, to: -0.822 } },
          { name: "Obinna Ekezie Jr.", min: 15, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.91, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: 0, to: 0.009 } },
          { name: "Adrian Wooley", min: 35, pts: 27, reb: 8, ast: 3, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 15, ftm: 2, fta: 3, composite: 9.59, zScores: { pts: 2.903, reb: 1.618, ast: 0.774, stl: 0.179, blk: -0.498, tpm: 3.222, fgImpact: 2.495, ftImpact: -0.283, to: -0.822 } },
          { name: "Karter Knox", min: 19, pts: 4, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.558, reb: 0.242, ast: 0.234, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: -1.975, ftImpact: 0, to: -0.822 } },
          { name: "Jackson Shelstad", min: 33, pts: 5, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.407, reb: -0.79, ast: 1.314, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -1.15, ftImpact: 0, to: 0.009 } },
          { name: "Boyuan Zhang", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.558, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: 0.043, ftImpact: -0.694, to: 0.009 } },
          { name: "Alvaro Folgueiras", min: 30, pts: 6, reb: 4, ast: 3, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: 0.12, zScores: { pts: -0.257, reb: 0.242, ast: 0.774, stl: 0.179, blk: 0.955, tpm: 0.909, fgImpact: 0.911, ftImpact: -1.105, to: -2.484 } },
          { name: "De'Shayne Montgomery", min: 26, pts: 13, reb: 5, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 7.45, zScores: { pts: 0.796, reb: 0.586, ast: 0.234, stl: 1.091, blk: 2.408, tpm: 0.138, fgImpact: -0.282, ftImpact: 2.467, to: 0.009 } }
        ]
      }
    },
      {
      id: "401917576",
      line: "Portland Pilots 68 @ Utah Utes 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Portl", name: "Portland Pilots", score: 68,
        players: [
          { name: "Timo George", min: 23, pts: 8, reb: 8, ast: 1, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: 2.14, zScores: { pts: 0.044, reb: 1.618, ast: -0.306, stl: 1.091, blk: 2.408, tpm: -0.632, fgImpact: 0.13, ftImpact: -1.388, to: -0.822 } },
          { name: "James O'Donnell", min: 22, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: 0.044, reb: 0.242, ast: -0.306, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.239, ftImpact: 0, to: -0.822 } },
          { name: "Riley Parker", min: 26, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -0.59, zScores: { pts: 0.345, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: 1.68, fgImpact: 0.542, ftImpact: -0.694, to: -0.822 } },
          { name: "Jaxon Olvera", min: 31, pts: 10, reb: 6, ast: 5, stl: 1, blk: 1, to: 6, tpm: 0, fgm: 3, fga: 10, ftm: 4, fta: 5, composite: -1.5, zScores: { pts: 0.345, reb: 0.93, ast: 1.855, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: -1.519, ftImpact: 0.539, to: -4.147 } },
          { name: "Hunter Adam", min: 29, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 4, fta: 4, composite: -4.12, zScores: { pts: -0.558, reb: -0.446, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -2.061, ftImpact: 1.644, to: 0.009 } },
          { name: "Austin Foxwell", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.16, reb: -1.134, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.009 } },
          { name: "Kaia Isaac", min: 14, pts: 1, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -1.009, reb: -0.102, ast: -0.306, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.825, ftImpact: -0.694, to: 0.84 } },
          { name: "Dante Censori-Hercules", min: 21, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -1.73, zScores: { pts: -0.708, reb: -0.446, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0.128, to: 0.009 } },
          { name: "RJ Nance Jr.", min: 26, pts: 24, reb: 3, ast: 2, stl: 1, blk: 0, to: 5, tpm: 6, fgm: 9, fga: 15, ftm: 0, fta: 1, composite: 3.46, zScores: { pts: 2.452, reb: -0.102, ast: 0.234, stl: 0.179, blk: -0.498, tpm: 3.992, fgImpact: 1.627, ftImpact: -1.105, to: -3.316 } },
          { name: "Carlin Briggs", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.16, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0, ftImpact: 0, to: 0.84 } }
        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 75,
        players: [
          { name: "Alec Anigbata", min: 26, pts: 12, reb: 4, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 6, composite: -0.39, zScores: { pts: 0.646, reb: 0.242, ast: -0.846, stl: 1.091, blk: -0.498, tpm: -0.632, fgImpact: 0.998, ftImpact: -0.566, to: -0.822 } },
          { name: "Fynn Schott", min: 24, pts: 8, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 1, composite: -1.1, zScores: { pts: 0.044, reb: 0.586, ast: 0.234, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 1.822, ftImpact: -1.105, to: -0.822 } },
          { name: "Jackson Holcombe", min: 26, pts: 7, reb: 5, ast: 4, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 10, ftm: 1, fta: 4, composite: -6.98, zScores: { pts: -0.106, reb: 0.586, ast: 1.314, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -1.519, ftImpact: -2.904, to: -2.484 } },
          { name: "Trey Campbell", min: 35, pts: 18, reb: 2, ast: 6, stl: 4, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 5, fta: 6, composite: 7.54, zScores: { pts: 1.549, reb: -0.446, ast: 2.395, stl: 2.915, blk: -0.498, tpm: 1.68, fgImpact: -1.02, ftImpact: 0.951, to: 0.009 } },
          { name: "Taison Chatman", min: 17, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -3.23, zScores: { pts: -0.257, reb: -0.102, ast: -0.846, stl: 0.179, blk: -0.498, tpm: 0.138, fgImpact: -0.326, ftImpact: -0.694, to: -0.822 } },
          { name: "Zati Loubaki", min: 16, pts: 2, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.859, reb: -1.134, ast: -0.306, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 0.043, ftImpact: 0, to: 0.009 } },
          { name: "Jaxon Johnson", min: 14, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.82, zScores: { pts: -0.558, reb: -0.102, ast: -0.846, stl: -0.733, blk: -0.498, tpm: 0.138, fgImpact: -0.369, ftImpact: -0.694, to: 0.84 } },
          { name: "Lucas Langarita", min: 14, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.257, reb: -1.134, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 0.909, fgImpact: -0.738, ftImpact: 0, to: 0.009 } },
          { name: "Styles Clemmons", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -0.859, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.456, ftImpact: 0, to: 0.009 } },
          { name: "TJ Burch", min: 23, pts: 10, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 4.09, zScores: { pts: 0.345, reb: -0.102, ast: 0.774, stl: 2.003, blk: -0.498, tpm: -0.632, fgImpact: -0.282, ftImpact: 1.644, to: 0.84 } }
        ]
      }
    },
      {
      id: "401926075",
      line: "Southern Jaguars 85 @ Oregon Ducks 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SOU", name: "Southern Jaguars", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 100,
        players: [
          { name: "Dwayne Aristode", min: 20, pts: 9, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 0.6, zScores: { pts: 0.195, reb: -0.102, ast: 0.774, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -0.282, ftImpact: 0.128, to: 0.84 } },
          { name: "Andrew Meadow", min: 23, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 3, composite: -0.96, zScores: { pts: -0.106, reb: -0.102, ast: -0.846, stl: -0.733, blk: 0.955, tpm: -0.632, fgImpact: -0.738, ftImpact: 1.233, to: 0.009 } },
          { name: "Malique Ewin", min: 22, pts: 13, reb: 13, ast: 4, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 8.36, zScores: { pts: 0.796, reb: 3.338, ast: 1.314, stl: -0.733, blk: 2.408, tpm: -0.632, fgImpact: 0.629, ftImpact: 1.233, to: 0.009 } },
          { name: "Tyrone Riley IV", min: 22, pts: 7, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 6, composite: -2.77, zScores: { pts: -0.106, reb: 1.274, ast: 0.234, stl: 0.179, blk: -0.498, tpm: -0.632, fgImpact: -1.15, ftImpact: -2.082, to: 0.009 } },
          { name: "Fred Payne", min: 27, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 1, fta: 1, composite: 2.1, zScores: { pts: 1.549, reb: -0.446, ast: 0.234, stl: -0.733, blk: -0.498, tpm: 1.68, fgImpact: -0.109, ftImpact: 0.411, to: 0.009 } },
          { name: "Luke Johnson", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.16, reb: -0.79, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: 0.84 } },
          { name: "Seven Spurlock", min: 19, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.16, reb: -0.446, ast: 0.774, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.412, ftImpact: 0, to: -0.822 } },
          { name: "Tajh Ariza", min: 22, pts: 8, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 5, fta: 6, composite: 1.31, zScores: { pts: 0.044, reb: 0.242, ast: -0.846, stl: 0.179, blk: 0.955, tpm: 0.138, fgImpact: -1.194, ftImpact: 0.951, to: 0.84 } },
          { name: "Pharaoh Compton", min: 9, pts: 11, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 5, fta: 6, composite: 2.72, zScores: { pts: 0.496, reb: 0.242, ast: -0.846, stl: 0.179, blk: 0.955, tpm: -0.632, fgImpact: 1.367, ftImpact: 0.951, to: 0.009 } },
          { name: "Sean Stewart", min: 7, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -0.42, zScores: { pts: -0.106, reb: 0.93, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: 0.499, ftImpact: 0.128, to: 0.84 } },
          { name: "Wei Lin", min: 22, pts: 16, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 2.39, zScores: { pts: 1.248, reb: -0.79, ast: 0.774, stl: -0.733, blk: -0.498, tpm: 2.451, fgImpact: 1.041, ftImpact: -0.283, to: -0.822 } },
          { name: "Jerry Easter II", min: 6, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.11, zScores: { pts: -0.558, reb: -1.134, ast: -0.846, stl: -0.733, blk: -0.498, tpm: -0.632, fgImpact: -0.369, ftImpact: 0.822, to: 0.84 } }
        ]
      }
    }
    ]
  },
    "2026-12-17": {
    games: [
      {
      id: "401909691",
      line: "Grambling Tigers 64 @ Duke Blue Devils 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GRAM", name: "Grambling Tigers", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Duke", name: "Duke Blue Devils", score: 99,
        players: [
          { name: "Dame Sarr", min: 21, pts: 12, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 4, fta: 6, composite: -0.84, zScores: { pts: 0.678, reb: -0.372, ast: -0.821, stl: 0.462, blk: -0.451, tpm: 0.673, fgImpact: -0.854, ftImpact: -0.918, to: 0.766 } },
          { name: "Cameron Williams", min: 24, pts: 14, reb: 7, ast: 1, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 6.91, zScores: { pts: 0.965, reb: 1.621, ast: -0.219, stl: 1.706, blk: 2.497, tpm: -0.006, fgImpact: 1.342, ftImpact: -0.799, to: -0.199 } },
          { name: "Joaquim Boumtje Boumtje", min: 23, pts: 7, reb: 8, ast: 1, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 7, composite: -2.65, zScores: { pts: -0.039, reb: 2.019, ast: -0.219, stl: 1.706, blk: 2.497, tpm: -0.684, fgImpact: -1.296, ftImpact: -3.538, to: -3.096 } },
          { name: "John Blackwell", min: 25, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 3.86, zScores: { pts: 1.539, reb: 0.026, ast: 0.985, stl: -0.781, blk: -0.451, tpm: 2.029, fgImpact: 0.035, ftImpact: 0.681, to: -0.199 } },
          { name: "Cayden Boozer", min: 27, pts: 11, reb: 6, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 3.58, zScores: { pts: 0.535, reb: 1.222, ast: 1.587, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -0.418, ftImpact: 0.562, to: 0.766 } },
          { name: "Drew Scharnowski", min: 12, pts: 3, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 4, composite: -2.27, zScores: { pts: -0.613, reb: -0.372, ast: -0.219, stl: 0.462, blk: 1.023, tpm: -0.684, fgImpact: 0.442, ftImpact: -3.079, to: 0.766 } },
          { name: "Sebastian Wilkins", min: 9, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 6, composite: -4.59, zScores: { pts: -0.613, reb: 0.824, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.436, ftImpact: -2.398, to: 0.766 } },
          { name: "Bryson Howard", min: 26, pts: 14, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 5.84, zScores: { pts: 0.965, reb: 1.621, ast: 0.985, stl: -0.781, blk: -0.451, tpm: 2.029, fgImpact: 0.023, ftImpact: 0.681, to: 0.766 } },
          { name: "Deron Rippey Jr.", min: 13, pts: 0, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -1.044, reb: -0.372, ast: 0.985, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -0.872, ftImpact: 0, to: -1.165 } },
          { name: "Caleb Foster", min: 20, pts: 17, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 4.76, zScores: { pts: 1.396, reb: -0.372, ast: -0.219, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 0.465, ftImpact: 1.362, to: 0.766 } }
        ]
      }
    },
      {
      id: "401920927",
      line: "Mount St. Mary's Mountaineers 47 @ Nebraska Cornhuskers 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MSM", name: "Mount St. Mary's Mountaineers", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 105,
        players: [
          { name: "Braden Frager", min: 27, pts: 28, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 5, fgm: 9, fga: 16, ftm: 5, fta: 5, composite: 8.74, zScores: { pts: 2.974, reb: -0.771, ast: -0.821, stl: 1.706, blk: -0.451, tpm: 2.708, fgImpact: 0.923, ftImpact: 1.702, to: 0.766 } },
          { name: "Boden Kapke", min: 19, pts: 11, reb: 7, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 5.45, zScores: { pts: 0.535, reb: 1.621, ast: 1.587, stl: -0.781, blk: 1.023, tpm: -0.006, fgImpact: 0.023, ftImpact: 0.681, to: 0.766 } },
          { name: "Pryce Sandfort", min: 26, pts: 21, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 7, fgm: 7, fga: 18, ftm: 0, fta: 0, composite: 8.16, zScores: { pts: 1.97, reb: 0.824, ast: 0.985, stl: 1.706, blk: -0.451, tpm: 4.064, fgImpact: -1.703, ftImpact: 0, to: 0.766 } },
          { name: "Cale Jacobsen", min: 23, pts: 6, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 2.12, zScores: { pts: -0.183, reb: 0.026, ast: 0.383, stl: 0.462, blk: 1.023, tpm: -0.006, fgImpact: 0.447, ftImpact: -0.799, to: 0.766 } },
          { name: "Trevan Leonhardt", min: 17, pts: 0, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.86, zScores: { pts: -1.044, reb: 0.824, ast: 0.985, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Leo Curtis", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -1.044, reb: -0.372, ast: -0.219, stl: -0.781, blk: 2.497, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.199 } },
          { name: "Will Cooper", min: 5, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.613, reb: 0.026, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.43, ftImpact: 0, to: 0.766 } },
          { name: "Damon Wilkinson", min: 15, pts: 2, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: -5.25, zScores: { pts: -0.757, reb: 2.019, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -1.301, ftImpact: -2.28, to: -0.199 } },
          { name: "Sam Orme", min: 19, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: -0.183, reb: 0.026, ast: 0.383, stl: 0.462, blk: -0.451, tpm: 0.673, fgImpact: -0.424, ftImpact: 0, to: 0.766 } },
          { name: "Henry Burt", min: 1, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -1.044, reb: -0.372, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Kadyn Betts", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.044, reb: -1.17, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Colin Rice", min: 6, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.326, reb: -0.771, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.447, ftImpact: 0, to: 0.766 } },
          { name: "Connor Essegian", min: 13, pts: 18, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 5, fta: 6, composite: 4.65, zScores: { pts: 1.539, reb: -0.372, ast: -0.821, stl: 1.706, blk: -0.451, tpm: 1.351, fgImpact: 1.336, ftImpact: 0.562, to: -0.199 } },
          { name: "Taj DeGourville", min: 19, pts: 5, reb: 2, ast: 6, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 5.59, zScores: { pts: -0.326, reb: -0.372, ast: 2.791, stl: 1.706, blk: 1.023, tpm: -0.006, fgImpact: 0.012, ftImpact: 0, to: 0.766 } }
        ]
      }
    },
      {
      id: "401920813",
      line: "Holy Cross Crusaders 70 @ Texas A&M Aggies 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HC", name: "Holy Cross Crusaders", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 86,
        players: [
          { name: "Jalen Shelley", min: 31, pts: 6, reb: 5, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 13, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.183, reb: 0.824, ast: 0.383, stl: -0.781, blk: 1.023, tpm: -0.684, fgImpact: -3.033, ftImpact: 0, to: -1.165 } },
          { name: "Cade Phillips", min: 20, pts: 10, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.66, zScores: { pts: 0.391, reb: 0.425, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0.895, ftImpact: 0.681, to: 0.766 } },
          { name: "Mackenzie Mgbako", min: 26, pts: 30, reb: 10, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 13, ftm: 6, fta: 7, composite: 9.87, zScores: { pts: 3.261, reb: 2.817, ast: -0.821, stl: -0.781, blk: -0.451, tpm: 2.029, fgImpact: 3.108, ftImpact: 0.903, to: -0.199 } },
          { name: "Jordan Pope", min: 26, pts: 8, reb: 1, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 11, ftm: 3, fta: 3, composite: -0.09, zScores: { pts: 0.104, reb: -0.771, ast: 1.587, stl: -0.781, blk: 1.023, tpm: -0.006, fgImpact: -3.039, ftImpact: 1.021, to: 0.766 } },
          { name: "Rylan Griffen", min: 26, pts: 7, reb: 1, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 3, composite: 0.41, zScores: { pts: -0.039, reb: -0.771, ast: -0.219, stl: 2.949, blk: -0.451, tpm: -0.684, fgImpact: -2.167, ftImpact: 1.021, to: 0.766 } },
          { name: "Josh Irving", min: 17, pts: 8, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.29, zScores: { pts: 0.104, reb: 1.621, ast: -0.219, stl: -0.781, blk: 1.023, tpm: -0.684, fgImpact: 0.459, ftImpact: 0, to: 0.766 } },
          { name: "Jamie Vinson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Chris McDermott", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Neiko Mundey", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -0.757, reb: -0.372, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.866, ftImpact: 0, to: 0.766 } },
          { name: "Lukas Walls", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.613, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.442, ftImpact: 0, to: 0.766 } },
          { name: "Tyshawn Archie", min: 23, pts: 9, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.77, zScores: { pts: 0.248, reb: 0.026, ast: 1.587, stl: 1.706, blk: -0.451, tpm: -0.006, fgImpact: 0.895, ftImpact: 0, to: 0.766 } },
          { name: "Jalen Reece", min: 4, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3, zScores: { pts: -0.613, reb: -1.17, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.442, ftImpact: 0, to: -0.199 } },
          { name: "Jeremiah Green", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.044, reb: -1.17, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } }
        ]
      }
    },
      {
      id: "401922513",
      line: "Illinois State Redbirds 69 @ Murray State Racers 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 69,
        players: [
          { name: "Louie Semona III", min: 9, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.757, reb: -0.372, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0.006, ftImpact: 0, to: 0.766 } },
          { name: "Chase Walker", min: 20, pts: 12, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 7, composite: -4.59, zScores: { pts: 0.678, reb: -0.372, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.459, ftImpact: -2.058, to: -1.165 } },
          { name: "Mason Klabo", min: 26, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: 0.104, reb: 0.026, ast: -0.219, stl: -0.781, blk: -0.451, tpm: 0.673, fgImpact: -1.726, ftImpact: 0, to: -2.13 } },
          { name: "Johnny Kinziger", min: 40, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.44, zScores: { pts: 0.535, reb: 0.425, ast: 0.383, stl: 0.462, blk: -0.451, tpm: 0.673, fgImpact: 0.459, ftImpact: -0.799, to: -2.13 } },
          { name: "Malik Messina-Moore", min: 29, pts: 19, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 6.56, zScores: { pts: 1.683, reb: 0.425, ast: 0.985, stl: 1.706, blk: -0.451, tpm: 1.351, fgImpact: 1.348, ftImpact: 0.681, to: -1.165 } },
          { name: "Leyton Wolf", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.044, reb: -1.17, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Noah Cleveland", min: 25, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 6, fta: 7, composite: 0.36, zScores: { pts: 0.678, reb: 0.824, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.889, ftImpact: 0.903, to: -0.199 } },
          { name: "Nick Allen", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.757, reb: 0.026, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.442, ftImpact: 0, to: -0.199 } },
          { name: "Jordan Williams", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.613, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.442, ftImpact: 0, to: 0.766 } },
          { name: "Isaac Ericksen", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.58, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.436, ftImpact: 0, to: -0.199 } },
          { name: "Zaxton King", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -4.59, zScores: { pts: -1.044, reb: -0.372, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -1.307, ftImpact: -1.14, to: 0.766 } },
          { name: "Deng Garang", min: 17, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.06, zScores: { pts: -1.044, reb: -0.771, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -1.307, ftImpact: 0, to: -0.199 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 95,
        players: [
          { name: "Brigham Rogers", min: 20, pts: 8, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: 0.104, reb: 0.425, ast: -0.219, stl: 0.462, blk: 1.023, tpm: -0.684, fgImpact: 0.023, ftImpact: 0, to: 0.766 } },
          { name: "Talis Soulhac", min: 21, pts: 6, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2.06, zScores: { pts: -0.183, reb: -0.372, ast: 0.985, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.424, ftImpact: 0.34, to: -1.165 } },
          { name: "Roman Domon", min: 29, pts: 27, reb: 4, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 10, fga: 18, ftm: 6, fta: 6, composite: 8.49, zScores: { pts: 2.831, reb: 0.425, ast: 0.985, stl: 0.462, blk: 1.023, tpm: -0.006, fgImpact: 0.929, ftImpact: 2.043, to: -0.199 } },
          { name: "Brayden Shorter", min: 20, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.613, reb: -0.372, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.006, ftImpact: 0, to: 0.766 } },
          { name: "Lachlan Crate", min: 18, pts: 8, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 0.31, zScores: { pts: 0.104, reb: 1.222, ast: -0.219, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: 0.017, ftImpact: 0.34, to: -1.165 } },
          { name: "Jonas Boulefaa", min: 14, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 0.48, zScores: { pts: 0.248, reb: 0.425, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.86, ftImpact: 1.362, to: 0.766 } },
          { name: "Pavle Nikolic", min: 16, pts: 12, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 3.12, zScores: { pts: 0.678, reb: 1.222, ast: -0.821, stl: -0.781, blk: 2.497, tpm: -0.684, fgImpact: 0.023, ftImpact: 0.222, to: 0.766 } },
          { name: "Mark Padjen", min: 6, pts: 2, reb: 0, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: -0.757, reb: -1.17, ast: 0.383, stl: 2.949, blk: -0.451, tpm: -0.684, fgImpact: 0.442, ftImpact: 0, to: 0.766 } },
          { name: "Dillon Butler", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Mathis Courbon", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.044, reb: -0.771, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.436, ftImpact: 0, to: 0.766 } },
          { name: "Ben Shtolzberg", min: 13, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 2, composite: -1.53, zScores: { pts: 0.248, reb: 0.026, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 1.766, ftImpact: -2.28, to: 0.766 } },
          { name: "Kaden Magwood", min: 16, pts: 9, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.82, zScores: { pts: 0.248, reb: -0.372, ast: -0.219, stl: 1.706, blk: -0.451, tpm: -0.006, fgImpact: -0.848, ftImpact: 0, to: 0.766 } },
          { name: "Christian Jones", min: 17, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -1.044, reb: -0.372, ast: -0.219, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -0.872, ftImpact: 0, to: 0.766 } },
          { name: "Navon Shabazz", min: 2, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.757, reb: -0.771, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -0.43, ftImpact: 0, to: -0.199 } }
        ]
      }
    },
      {
      id: "401919026",
      line: "Middle Tennessee Blue Raiders 83 @ UAB Blazers 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MTSU", name: "Middle Tennessee Blue Raiders", score: 83,
        players: [

        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 70,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 33, pts: 15, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 1, fta: 3, composite: -3.3, zScores: { pts: 1.109, reb: 0.425, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.04, ftImpact: -1.939, to: -0.199 } },
          { name: "Jeremy Elyzee", min: 21, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.99, zScores: { pts: -0.613, reb: -0.771, ast: -0.821, stl: 0.462, blk: 1.023, tpm: -0.684, fgImpact: 0.442, ftImpact: -0.799, to: 0.766 } },
          { name: "T.J. Caldwell", min: 22, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -0.757, reb: 0.026, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.43, ftImpact: 0, to: 0.766 } },
          { name: "Salim London", min: 34, pts: 14, reb: 1, ast: 0, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 3, composite: 0.54, zScores: { pts: 0.965, reb: -0.771, ast: -0.821, stl: 2.949, blk: -0.451, tpm: -0.006, fgImpact: 1.778, ftImpact: -1.939, to: -1.165 } },
          { name: "Deuce Jones", min: 33, pts: 15, reb: 2, ast: 4, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 12, ftm: 10, fta: 10, composite: 7.22, zScores: { pts: 1.109, reb: -0.372, ast: 1.587, stl: 1.706, blk: 2.497, tpm: -0.006, fgImpact: -3.474, ftImpact: 3.405, to: 0.766 } },
          { name: "Aleks Alston", min: 15, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -1.044, reb: -0.372, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -1.307, ftImpact: 0, to: 0.766 } },
          { name: "Antallah Sandlin-El", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.436, ftImpact: 0, to: 0.766 } },
          { name: "Matt Mbole", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -1.044, reb: -0.771, ast: -0.821, stl: -0.781, blk: 1.023, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Tim Holliday", min: 11, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.04, zScores: { pts: 0.248, reb: 0.026, ast: -0.821, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 0.453, ftImpact: 0, to: 0.766 } },
          { name: "Elijah Duval", min: 6, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -6.24, zScores: { pts: -0.613, reb: -1.17, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: 0.442, ftImpact: -2.28, to: -1.165 } },
          { name: "Korie Corbett", min: 18, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: -0.11, zScores: { pts: 0.248, reb: 0.425, ast: 0.383, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.889, ftImpact: 1.021, to: -1.165 } }
        ]
      }
    },
      {
      id: "401920730",
      line: "Bethune-Cookman Wildcats 58 @ Iowa Hawkeyes 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 66,
        players: [
          { name: "Cooper Koch", min: 34, pts: 15, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 3, composite: 2.31, zScores: { pts: 1.109, reb: 2.019, ast: -0.821, stl: -0.781, blk: 1.023, tpm: 1.351, fgImpact: 0.029, ftImpact: -0.459, to: -1.165 } },
          { name: "Trevin Jirak", min: 33, pts: 19, reb: 4, ast: 4, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 8, fga: 13, ftm: 1, fta: 1, composite: 7.86, zScores: { pts: 1.683, reb: 0.425, ast: 1.587, stl: 0.462, blk: 2.497, tpm: 0.673, fgImpact: 1.353, ftImpact: 0.34, to: -1.165 } },
          { name: "Tate Sage", min: 27, pts: 13, reb: 8, ast: 1, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.64, zScores: { pts: 0.822, reb: 2.019, ast: -0.219, stl: -0.781, blk: -0.451, tpm: 1.351, fgImpact: 0.029, ftImpact: 0, to: -2.13 } },
          { name: "Isaia Howard", min: 31, pts: 3, reb: 6, ast: 3, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: 1.58, zScores: { pts: -0.613, reb: 1.222, ast: 0.985, stl: 1.706, blk: 2.497, tpm: -0.006, fgImpact: -3.044, ftImpact: 0, to: -1.165 } },
          { name: "Kael Combs", min: 26, pts: 7, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.44, zScores: { pts: -0.039, reb: 0.026, ast: 0.985, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: 0.012, ftImpact: 0.681, to: 0.766 } },
          { name: "Cam Manyawu", min: 14, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.757, reb: 0.026, ast: -0.219, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -0.43, ftImpact: 0, to: 0.766 } },
          { name: "Jaidyn Coon", min: 12, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.757, reb: -1.17, ast: 0.383, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.006, ftImpact: 0, to: -0.199 } },
          { name: "Ty'Reek Coleman", min: 10, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.52, zScores: { pts: -0.757, reb: -0.372, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0.442, ftImpact: -1.14, to: -0.199 } },
          { name: "Peyton McCollum", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -0.613, reb: -0.771, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.43, ftImpact: 0, to: -0.199 } }
        ]
      }
    },
      {
      id: "401911528",
      line: "Idaho State Bengals 58 @ UC Davis Aggies 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IDST", name: "Idaho State Bengals", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 83,
        players: [
          { name: "Isaiah Chappell", min: 19, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: -0.039, reb: 0.824, ast: -0.219, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: 1.325, ftImpact: 0, to: 0.766 } },
          { name: "Ylan Esso-Essis", min: 25, pts: 19, reb: 4, ast: 4, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 3, composite: 7.5, zScores: { pts: 1.683, reb: 0.425, ast: 1.587, stl: 1.706, blk: 1.023, tpm: 1.351, fgImpact: 1.348, ftImpact: -0.459, to: -1.165 } },
          { name: "Jalen Stokes", min: 18, pts: 8, reb: 8, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 5.88, zScores: { pts: 0.104, reb: 2.019, ast: -0.219, stl: 0.462, blk: 2.497, tpm: -0.684, fgImpact: -0.424, ftImpact: 1.362, to: 0.766 } },
          { name: "Brayden Fagbemi", min: 18, pts: 6, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.68, zScores: { pts: -0.183, reb: 0.425, ast: 2.189, stl: -0.781, blk: -0.451, tpm: 0.673, fgImpact: 0.012, ftImpact: 0, to: -0.199 } },
          { name: "Connor Sevilla", min: 17, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.248, reb: -1.17, ast: 0.383, stl: -0.781, blk: -0.451, tpm: 1.351, fgImpact: -0.418, ftImpact: 0, to: 0.766 } },
          { name: "Julian Dabrowski", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.58, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.436, ftImpact: 0, to: -0.199 } },
          { name: "Nnadalu Noble", min: 4, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.47, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.447, ftImpact: 0, to: -0.199 } },
          { name: "Omer Suljanovic", min: 12, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.61, zScores: { pts: -0.183, reb: 0.425, ast: 0.383, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0.889, ftImpact: 0, to: 0.766 } },
          { name: "Veniamin Abosi", min: 17, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.326, reb: 0.824, ast: 0.383, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.86, ftImpact: 0, to: -1.165 } },
          { name: "Aleks Szymczyk", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.53, zScores: { pts: -1.044, reb: -0.372, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: -1.14, to: 0.766 } },
          { name: "Koby Moir", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Chase Rawlins", min: 22, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: 0.104, reb: -0.372, ast: 0.383, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.895, ftImpact: 0, to: -2.13 } },
          { name: "Clarence Massamba", min: 22, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: 0.535, reb: -0.771, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.006, fgImpact: -0.407, ftImpact: 0, to: 0.766 } },
          { name: "Caspian Jones", min: 17, pts: 0, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -3.13, zScores: { pts: -1.044, reb: 1.621, ast: -0.219, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: -1.307, ftImpact: -2.28, to: 0.766 } }
        ]
      }
    },
      {
      id: "401906812",
      line: "Jackson State Tigers 58 @ Oklahoma Sooners 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 100,
        players: [
          { name: "Kai Rogers", min: 20, pts: 6, reb: 2, ast: 3, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: -1.74, zScores: { pts: -0.183, reb: -0.372, ast: 0.985, stl: -0.781, blk: 1.023, tpm: -0.684, fgImpact: 0.006, ftImpact: 1.362, to: -3.096 } },
          { name: "Derrion Reid", min: 25, pts: 19, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 8, fta: 10, composite: 4.43, zScores: { pts: 1.683, reb: 0.026, ast: -0.219, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 1.33, ftImpact: 0.444, to: -0.199 } },
          { name: "Khani Rooths", min: 22, pts: 2, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.74, zScores: { pts: -0.757, reb: 1.222, ast: 0.383, stl: -0.781, blk: 1.023, tpm: -0.684, fgImpact: -0.43, ftImpact: 0, to: 0.766 } },
          { name: "Pop Isaacs", min: 27, pts: 14, reb: 6, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 6, fta: 6, composite: 6.99, zScores: { pts: 0.965, reb: 1.222, ast: 2.791, stl: 0.462, blk: -0.451, tpm: 0.673, fgImpact: 0.453, ftImpact: 2.043, to: -1.165 } },
          { name: "B.J. Edwards", min: 30, pts: 20, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 8.86, zScores: { pts: 1.826, reb: 0.026, ast: 2.189, stl: 1.706, blk: -0.451, tpm: 2.029, fgImpact: 1.342, ftImpact: 1.362, to: -1.165 } },
          { name: "Finley Keeffe", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.22, zScores: { pts: -0.757, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0.681, to: 0.766 } },
          { name: "Gage Mayfield", min: 18, pts: 6, reb: 11, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 6.82, zScores: { pts: -0.183, reb: 3.215, ast: 0.383, stl: 0.462, blk: 2.497, tpm: -0.684, fgImpact: 1.325, ftImpact: 0, to: -0.199 } },
          { name: "Yaak Yaak", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Ben Moser", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Dayton Forsythe", min: 19, pts: 11, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.11, zScores: { pts: 0.535, reb: -0.372, ast: 0.985, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 1.766, ftImpact: 0, to: -1.165 } },
          { name: "Quincy Wadley", min: 16, pts: 15, reb: 0, ast: 0, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: -0.6, zScores: { pts: 1.109, reb: -1.17, ast: -0.821, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 1.336, ftImpact: 0.681, to: -3.096 } },
          { name: "Tyler Hendricks", min: 15, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -5.5, zScores: { pts: -0.326, reb: -1.17, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: -0.43, ftImpact: -1.599, to: -1.165 } }
        ]
      }
    },
      {
      id: "401921172",
      line: "Cleveland State Vikings 76 @ Oregon State Beavers 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland State Vikings", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 107,
        players: [
          { name: "DeShawn Gory", min: 31, pts: 11, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.72, zScores: { pts: 0.535, reb: 1.621, ast: 1.587, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: 0.459, ftImpact: 0.681, to: -1.165 } },
          { name: "Xavion Staton", min: 20, pts: 3, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.92, zScores: { pts: -0.613, reb: 1.222, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: -0.43, ftImpact: -0.799, to: -1.165 } },
          { name: "Dennis Evans", min: 13, pts: 6, reb: 6, ast: 0, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 5.56, zScores: { pts: -0.183, reb: 1.222, ast: -0.821, stl: -0.781, blk: 5.446, tpm: -0.684, fgImpact: 0.883, ftImpact: 0.681, to: -0.199 } },
          { name: "Josiah Lake II", min: 28, pts: 13, reb: 6, ast: 5, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 4.61, zScores: { pts: 0.822, reb: 1.222, ast: 2.189, stl: 0.462, blk: -0.451, tpm: 1.351, fgImpact: 0.459, ftImpact: 0.681, to: -2.13 } },
          { name: "Daniel Freitag", min: 30, pts: 24, reb: 4, ast: 3, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 13, ftm: 7, fta: 7, composite: 10.32, zScores: { pts: 2.4, reb: 0.425, ast: 0.985, stl: 2.949, blk: -0.451, tpm: 1.351, fgImpact: 0.476, ftImpact: 2.383, to: -0.199 } },
          { name: "Kahu Treacher", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -1.044, reb: -0.771, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Peteris Pinnis", min: 10, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.32, zScores: { pts: -0.183, reb: -0.372, ast: -0.219, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0.883, ftImpact: 0.681, to: -0.199 } },
          { name: "Yabi Aklog", min: 5, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.47, reb: 0.425, ast: -0.821, stl: 0.462, blk: -0.451, tpm: -0.684, fgImpact: 0.883, ftImpact: 0, to: 0.766 } },
          { name: "Jemai Lake", min: 14, pts: 5, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -2.89, zScores: { pts: -0.326, reb: -1.17, ast: 0.383, stl: 0.462, blk: -0.451, tpm: -0.006, fgImpact: -1.301, ftImpact: 0.681, to: -1.165 } },
          { name: "Sean Blakely Drummond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.044, reb: -1.17, ast: -0.821, stl: -0.781, blk: -0.451, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.766 } },
          { name: "Chris Johnson", min: 18, pts: 9, reb: 1, ast: 9, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.04, zScores: { pts: 0.248, reb: -0.771, ast: 4.596, stl: -0.781, blk: -0.451, tpm: 1.351, fgImpact: 0.017, ftImpact: 0, to: -1.165 } },
          { name: "Legend Smiley", min: 27, pts: 26, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 8, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 6.82, zScores: { pts: 2.687, reb: 0.026, ast: -0.219, stl: -0.781, blk: -0.451, tpm: 4.742, fgImpact: 0.052, ftImpact: 0, to: 0.766 } }
        ]
      }
    }
    ]
  },
    "2026-12-18": {
    games: [
      {
      id: "401920419",
      line: "High Point Panthers 74 @ LSU Tigers 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HPU", name: "High Point Panthers", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: 113,
        players: [
          { name: "Saliou Niang", min: 26, pts: 13, reb: 6, ast: 2, stl: 4, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 6.51, zScores: { pts: 0.812, reb: 0.927, ast: 0.255, stl: 2.952, blk: 0.943, tpm: -0.605, fgImpact: 1.709, ftImpact: 1.191, to: -1.672 } },
          { name: "Mo Dioubate", min: 24, pts: 23, reb: 10, ast: 1, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 9, fga: 10, ftm: 5, fta: 6, composite: 12.36, zScores: { pts: 2.264, reb: 2.244, ast: -0.277, stl: 1.122, blk: 2.404, tpm: -0.605, fgImpact: 3.348, ftImpact: 1.001, to: 0.864 } },
          { name: "Brice Dessert", min: 20, pts: 12, reb: 8, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 2.96, zScores: { pts: 0.667, reb: 1.585, ast: -0.277, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: 0.959, ftImpact: 0.604, to: -1.672 } },
          { name: "Donovan Dent", min: 33, pts: 11, reb: 1, ast: 8, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: -0.55, zScores: { pts: 0.522, reb: -0.72, ast: 3.451, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: -0.33, ftImpact: -0.587, to: -2.517 } },
          { name: "Skyy Clark", min: 32, pts: 22, reb: 3, ast: 4, stl: 5, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 12, ftm: 4, fta: 4, composite: 11.88, zScores: { pts: 2.119, reb: -0.061, ast: 1.321, stl: 3.867, blk: -0.517, tpm: 2.377, fgImpact: 1.169, ftImpact: 1.588, to: 0.018 } },
          { name: "Michael Ruzic", min: 20, pts: 6, reb: 8, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.96, zScores: { pts: -0.204, reb: 1.585, ast: -0.277, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: -0.2, ftImpact: 0.794, to: -0.827 } },
          { name: "Strake Pearson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Gilad Levy", min: 1, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.784, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0, to: 0.864 } },
          { name: "Luke Stansbury", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Abdi Bashir Jr.", min: 23, pts: 18, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 6, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 7.14, zScores: { pts: 1.538, reb: -0.72, ast: 0.255, stl: -0.708, blk: 0.943, tpm: 3.869, fgImpact: 1.099, ftImpact: 0, to: 0.864 } },
          { name: "Divine Ugochukwu", min: 18, pts: 4, reb: 0, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.494, reb: -1.049, ast: -0.81, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: 0, to: 0.018 } },
          { name: "Austin Nunez", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.784, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401911353",
      line: "Grand Canyon Lopes 88 @ Florida Gators 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 88,
        players: [
          { name: "Blake Barkley", min: 25, pts: 20, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 8, ftm: 3, fta: 4, composite: 6.48, zScores: { pts: 1.829, reb: 0.927, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: 2.528, ftImpact: 0.207, to: 0.864 } },
          { name: "Efe Demirel", min: 33, pts: 16, reb: 8, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 3.45, zScores: { pts: 1.248, reb: 1.585, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.149, ftImpact: 0.794, to: 0.864 } },
          { name: "Jaden Henley", min: 29, pts: 12, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 14, ftm: 0, fta: 1, composite: -2.18, zScores: { pts: 0.667, reb: 0.268, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.26, ftImpact: -0.984, to: -0.827 } },
          { name: "Tre Holloman", min: 33, pts: 15, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 5, fta: 7, composite: 3.84, zScores: { pts: 1.103, reb: -0.39, ast: 1.321, stl: 1.122, blk: -0.517, tpm: 0.886, fgImpact: 0.28, ftImpact: 0.017, to: 0.018 } },
          { name: "Dylan Darling", min: 37, pts: 11, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 2.7, zScores: { pts: 0.522, reb: 0.268, ast: 1.853, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.47, ftImpact: 1.588, to: 0.018 } },
          { name: "Amarion Dickerson", min: 21, pts: 6, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 2.38, zScores: { pts: -0.204, reb: -0.061, ast: -0.277, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: -0.2, ftImpact: 0.794, to: 0.864 } },
          { name: "Tyler Behrend", min: 10, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 4, composite: -3.67, zScores: { pts: 0.087, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.55, ftImpact: -2.556, to: 0.864 } },
          { name: "Jaden Zimmerman", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Caleb Shaw", min: 9, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.075, reb: -0.72, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } }
        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 92,
        players: [
          { name: "Alex Condon", min: 30, pts: 22, reb: 10, ast: 4, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 5, fga: 9, ftm: 9, fta: 13, composite: 7.12, zScores: { pts: 2.119, reb: 2.244, ast: 1.321, stl: 0.207, blk: 0.943, tpm: 1.632, fgImpact: 0.689, ftImpact: -0.363, to: -1.672 } },
          { name: "Thomas Haugh", min: 37, pts: 12, reb: 9, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 1.91, zScores: { pts: 0.667, reb: 1.915, ast: -0.277, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0.01, ftImpact: 0.794, to: -0.827 } },
          { name: "Rueben Chinyelu", min: 34, pts: 17, reb: 14, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 7, fta: 11, composite: 6.53, zScores: { pts: 1.393, reb: 3.561, ast: 0.255, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: 1.369, ftImpact: -1.157, to: 0.018 } },
          { name: "Urban Klavzar", min: 19, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.2, zScores: { pts: -0.059, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.14, ftImpact: -0.19, to: -1.672 } },
          { name: "Denzel Aberdeen", min: 36, pts: 17, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 18, ftm: 5, fta: 5, composite: 0.38, zScores: { pts: 1.393, reb: -1.049, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -1.62, ftImpact: 1.986, to: 0.864 } },
          { name: "Jones Lay", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "CJ Ingram", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Isaiah Brown", min: 13, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 7, composite: -3.92, zScores: { pts: -0.059, reb: -0.39, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: -2.746, to: 0.864 } },
          { name: "Alex Lloyd", min: 22, pts: 10, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: 1.5, zScores: { pts: 0.377, reb: -0.061, ast: 0.788, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: -0.06, ftImpact: -0.984, to: 0.864 } }
        ]
      }
    },
      {
      id: "401921828",
      line: "Southern Indiana Screaming Eagles 66 @ Vanderbilt Commodores 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USI", name: "Southern Indiana Screaming Eagles", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 93,
        players: [
          { name: "Chandler Bing", min: 16, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.58, zScores: { pts: -0.349, reb: 0.268, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.2, ftImpact: -0.587, to: 0.018 } },
          { name: "Sebastian Williams-Adams", min: 20, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: -1.86, zScores: { pts: 0.232, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 1.229, ftImpact: 0.207, to: -0.827 } },
          { name: "Berke Buyuktuncel", min: 21, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.204, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.889, ftImpact: 0, to: 0.018 } },
          { name: "Ace Glass", min: 21, pts: 5, reb: 3, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.17, zScores: { pts: -0.349, reb: -0.061, ast: 1.853, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: -0.88, ftImpact: 0, to: 0.864 } },
          { name: "Tyler Tanner", min: 28, pts: 20, reb: 3, ast: 2, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 12, ftm: 2, fta: 2, composite: 8.07, zScores: { pts: 1.829, reb: -0.061, ast: 0.255, stl: 2.952, blk: -0.517, tpm: 0.886, fgImpact: 1.919, ftImpact: 0.794, to: 0.018 } },
          { name: "Jackson Sheffield", min: 10, pts: 1, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 3, composite: -2.88, zScores: { pts: -0.93, reb: -0.061, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: -1.572, to: 0.864 } },
          { name: "Ethan Mgbako", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.31, zScores: { pts: -0.639, reb: -0.72, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: -0.587, to: 0.018 } },
          { name: "Bangot Dak", min: 19, pts: 17, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 5.8, zScores: { pts: 1.393, reb: 0.268, ast: -0.277, stl: 0.207, blk: 0.943, tpm: 0.14, fgImpact: 2.258, ftImpact: 0, to: 0.864 } },
          { name: "T.O. Barrett", min: 20, pts: 2, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.784, reb: -0.39, ast: 1.853, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: 0, to: 0.018 } },
          { name: "Jayden Leverett", min: 11, pts: 10, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 4, composite: 1.73, zScores: { pts: 0.377, reb: 0.927, ast: -0.81, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: 1.299, ftImpact: -1.174, to: 0.018 } },
          { name: "Chase Byington", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -5.56, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: -0.984, to: 0.864 } },
          { name: "Baylor Allen", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Mavrick Hawkins", min: 3, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.639, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.41, ftImpact: 0, to: 0.864 } },
          { name: "Ant Brown Jr.", min: 19, pts: 12, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 1.84, zScores: { pts: 0.667, reb: -0.72, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: 0.959, ftImpact: -0.587, to: 0.864 } }
        ]
      }
    },
      {
      id: "401916294",
      line: "Missouri Tigers 57 @ Indiana Hoosiers 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 57,
        players: [
          { name: "Toni Bryant", min: 21, pts: 12, reb: 2, ast: 0, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 6, fta: 6, composite: 6.43, zScores: { pts: 0.667, reb: -0.39, ast: -0.81, stl: -0.708, blk: 5.326, tpm: -0.605, fgImpact: 0.55, ftImpact: 2.383, to: 0.018 } },
          { name: "Bryson Tiller", min: 28, pts: 10, reb: 5, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 3.03, zScores: { pts: 0.377, reb: 0.597, ast: 0.255, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: -0.4, ftImpact: 0.794, to: 0.864 } },
          { name: "Jason Crowe Jr.", min: 23, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -4.94, zScores: { pts: -0.349, reb: -0.72, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.88, ftImpact: -0.587, to: -0.827 } },
          { name: "Jamier Jones", min: 23, pts: 11, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: 2.89, zScores: { pts: 0.522, reb: 0.268, ast: -0.277, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: 0.619, ftImpact: 1.191, to: 0.018 } },
          { name: "Kennard Davis Jr.", min: 21, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.84, zScores: { pts: -0.639, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.27, ftImpact: 0, to: -2.517 } },
          { name: "Nicholas Randall", min: 8, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: -3.7, zScores: { pts: -0.204, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.819, ftImpact: -1.174, to: 0.018 } },
          { name: "Luke Northweather", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Trent Burns", min: 4, pts: 1, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.9, zScores: { pts: -0.93, reb: -1.049, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: -0.587, to: 0.864 } },
          { name: "Aidan Chronister", min: 14, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -3.2, zScores: { pts: -0.349, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.07, ftImpact: -1.174, to: 0.864 } },
          { name: "Jordan Crawford", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Cord Stansberry", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -6.45, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: -1.672 } },
          { name: "Aaron Rowe", min: 16, pts: 0, reb: 0, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.075, reb: -1.049, ast: 0.788, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: -0.827 } },
          { name: "Trent Pierce", min: 24, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 2, composite: -5.18, zScores: { pts: -0.494, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.88, ftImpact: -1.969, to: 0.864 } }
        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 92,
        players: [
          { name: "Aiden Sherrell", min: 25, pts: 10, reb: 9, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 4.69, zScores: { pts: 0.377, reb: 1.915, ast: 0.788, stl: 1.122, blk: -0.517, tpm: 0.886, fgImpact: -0.74, ftImpact: 0, to: 0.864 } },
          { name: "Samet Yigitoglu", min: 21, pts: 14, reb: 4, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 3, composite: 1.07, zScores: { pts: 0.958, reb: 0.268, ast: -0.277, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: 1.439, ftImpact: -0.19, to: -1.672 } },
          { name: "Markus Burton", min: 23, pts: 18, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 2.59, zScores: { pts: 1.538, reb: -0.72, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 1.509, ftImpact: 0.794, to: -0.827 } },
          { name: "Jaeden Mustaf", min: 23, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 1.72, zScores: { pts: 0.087, reb: 0.268, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: 0.55, ftImpact: 0.397, to: 0.864 } },
          { name: "Darren Harris", min: 30, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 0.57, zScores: { pts: 0.232, reb: -0.39, ast: -0.81, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 0.55, ftImpact: 0.397, to: 0.018 } },
          { name: "Trevor Manhertz", min: 12, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.075, reb: -1.049, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: 0, to: 0.018 } },
          { name: "Ben Winker", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Sam Alexis", min: 18, pts: 17, reb: 3, ast: 2, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 6, fga: 6, ftm: 4, fta: 4, composite: 9.25, zScores: { pts: 1.393, reb: -0.061, ast: 0.255, stl: 0.207, blk: 2.404, tpm: 0.14, fgImpact: 2.458, ftImpact: 1.588, to: 0.864 } },
          { name: "Trent Sisley", min: 6, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.494, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: 0, to: 0.018 } },
          { name: "Clemens Sokolov", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Justin Monden", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Drew Snively", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.784, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: 0, to: 0.864 } },
          { name: "Ian Stephens", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Bryce Lindsay", min: 27, pts: 10, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.71, zScores: { pts: 0.377, reb: 0.268, ast: 1.853, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 0.619, ftImpact: 0, to: 0.018 } },
          { name: "Jordan Rayford", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401925825",
      line: "Charlotte 49ers 67 @ UIC Flames 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 67,
        players: [
          { name: "Arden Conyers", min: 18, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.94, zScores: { pts: 0.522, reb: -0.39, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: 0.959, ftImpact: -0.587, to: -0.827 } },
          { name: "Dylan Grant", min: 22, pts: 2, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.784, reb: -0.39, ast: -0.277, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: 0.794, to: 0.864 } },
          { name: "Michael Walz", min: 23, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 1, composite: -4.25, zScores: { pts: -0.639, reb: -0.061, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -1.289, ftImpact: -0.984, to: -0.827 } },
          { name: "Keyshuan Tillery", min: 31, pts: 16, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 2.31, zScores: { pts: 1.248, reb: -0.72, ast: 1.321, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.759, ftImpact: 0.604, to: 0.018 } },
          { name: "Dorian Finister", min: 21, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -3.71, zScores: { pts: -0.059, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.21, ftImpact: -0.587, to: -0.827 } },
          { name: "Miguel Allen", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Tyler McKinley", min: 18, pts: 8, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.62, zScores: { pts: 0.087, reb: 0.597, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 1.639, ftImpact: 0, to: 0.018 } },
          { name: "Peyton Marshall", min: 15, pts: 0, reb: 3, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -1.075, reb: -0.061, ast: -0.81, stl: 1.122, blk: 2.404, tpm: -0.605, fgImpact: -0.68, ftImpact: 0, to: -0.827 } },
          { name: "Frank Oguche", min: 22, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.639, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.61, ftImpact: 0, to: 0.864 } },
          { name: "Chaze Harris", min: 27, pts: 17, reb: 3, ast: 8, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 8, ftm: 2, fta: 4, composite: 7.75, zScores: { pts: 1.393, reb: -0.061, ast: 3.451, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: 2.528, ftImpact: -1.174, to: 0.864 } }
        ]
      },
      home: {
        abbr: "UIC", name: "UIC Flames", score: 63,
        players: [
          { name: "DJ Hudson", min: 28, pts: 4, reb: 5, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: -0.494, reb: 0.597, ast: 2.386, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: 0, to: 0.864 } },
          { name: "Rashund Washington Jr.", min: 32, pts: 14, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: -0.14, zScores: { pts: 0.958, reb: -0.061, ast: -0.277, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: 0.759, ftImpact: -0.587, to: -1.672 } },
          { name: "Mekhi Lowery", min: 37, pts: 11, reb: 5, ast: 4, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 3.97, zScores: { pts: 0.522, reb: 0.597, ast: 1.321, stl: 1.122, blk: 2.404, tpm: -0.605, fgImpact: 1.709, ftImpact: -0.587, to: -2.517 } },
          { name: "Benny Gealer", min: 30, pts: 17, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 16, ftm: 2, fta: 2, composite: 1.94, zScores: { pts: 1.393, reb: -0.061, ast: 0.255, stl: 0.207, blk: -0.517, tpm: 1.632, fgImpact: -0.94, ftImpact: 0.794, to: -0.827 } },
          { name: "Gabe Cupps", min: 18, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.639, reb: -0.72, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.61, ftImpact: 0, to: 0.018 } },
          { name: "Lucas Scroggins", min: 11, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.75, zScores: { pts: -0.349, reb: -0.39, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.819, ftImpact: -0.587, to: 0.864 } },
          { name: "Jayce Nathaniel", min: 25, pts: 7, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: -0.059, reb: 1.256, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.13, ftImpact: 0, to: 0.018 } },
          { name: "Ahmad Henderson II", min: 19, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -5.32, zScores: { pts: -0.784, reb: -0.72, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.359, ftImpact: 0.794, to: -1.672 } }
        ]
      }
    },
      {
      id: "401911235",
      line: "Florida Atlantic Owls 50 @ Loyola Chicago Ramblers 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 50,
        players: [
          { name: "Josh Harris", min: 36, pts: 13, reb: 13, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 4.84, zScores: { pts: 0.812, reb: 3.232, ast: -0.81, stl: 0.207, blk: 0.943, tpm: 0.14, fgImpact: 0.35, ftImpact: 0.794, to: -0.827 } },
          { name: "Tacko Ifaola", min: 20, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.784, reb: 0.268, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: 0, to: 0.864 } },
          { name: "Felipe Quinones", min: 31, pts: 5, reb: 3, ast: 3, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.61, zScores: { pts: -0.349, reb: -0.061, ast: 0.788, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -0.88, ftImpact: -0.587, to: -2.517 } },
          { name: "Jelani Hamilton", min: 35, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 1, composite: -5.42, zScores: { pts: 0.087, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: -1.829, ftImpact: -0.984, to: -0.827 } },
          { name: "Kanaan Carlyle", min: 35, pts: 8, reb: 0, ast: 2, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 12, ftm: 4, fta: 4, composite: -5.06, zScores: { pts: 0.087, reb: -1.049, ast: 0.255, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -2.579, ftImpact: 1.588, to: -3.362 } },
          { name: "David Musis", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.33, zScores: { pts: -0.784, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0.794, to: 0.018 } },
          { name: "Mason Porter-Brown", min: 23, pts: 12, reb: 6, ast: 2, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 3, composite: 3.76, zScores: { pts: 0.667, reb: 0.927, ast: 0.255, stl: 0.207, blk: 2.404, tpm: 0.886, fgImpact: 0.28, ftImpact: -0.19, to: -1.672 } },
          { name: "Kieran Mullen", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } },
          { name: "Milhan Charles", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } }
        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 72,
        players: [
          { name: "Jason Schofield", min: 22, pts: 9, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: 2.52, zScores: { pts: 0.232, reb: 0.268, ast: 0.788, stl: -0.708, blk: 0.943, tpm: 0.886, fgImpact: -1.15, ftImpact: 0.397, to: 0.864 } },
          { name: "Guillaume Grotzinger", min: 28, pts: 4, reb: 5, ast: 6, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 4, composite: 1.5, zScores: { pts: -0.494, reb: 0.597, ast: 2.386, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: -1.289, ftImpact: -1.174, to: 0.018 } },
          { name: "Dayan Nessah", min: 27, pts: 8, reb: 8, ast: 4, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 5, composite: 4.18, zScores: { pts: 0.087, reb: 1.585, ast: 1.321, stl: 1.122, blk: 2.404, tpm: 0.14, fgImpact: -0.88, ftImpact: -0.777, to: -0.827 } },
          { name: "Jayden Dawson", min: 30, pts: 23, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 6.46, zScores: { pts: 2.264, reb: -0.39, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 3.123, fgImpact: 1.239, ftImpact: 0.794, to: 0.018 } },
          { name: "Ryan Agarwal", min: 23, pts: 8, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: 0.087, reb: -0.39, ast: -0.277, stl: -0.708, blk: 0.943, tpm: 0.886, fgImpact: -0.13, ftImpact: 0, to: -0.827 } },
          { name: "Elias Rapieque", min: 12, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: -0.349, reb: -0.39, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.2, ftImpact: 0, to: 0.864 } },
          { name: "Xavier Amos", min: 14, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: -1.45, zScores: { pts: -0.204, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: -0.95, ftImpact: 1.588, to: 0.018 } },
          { name: "Malick Diallo", min: 18, pts: 4, reb: 6, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: -0.494, reb: 0.927, ast: -0.277, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: 0, to: 0.864 } },
          { name: "Dayton Williams", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.66, zScores: { pts: -0.639, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0.397, to: 0.864 } },
          { name: "Nic Anderson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Chris Jeffrey", min: 19, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.56, zScores: { pts: -0.784, reb: -0.39, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.61, ftImpact: 0, to: -1.672 } }
        ]
      }
    },
      {
      id: "401911463",
      line: "Colorado State Rams 83 @ Nevada Wolf Pack 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ColSt", name: "Colorado State Rams", score: 83,
        players: [
          { name: "Kyle Jorgensen", min: 29, pts: 9, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 1.81, zScores: { pts: 0.232, reb: -0.061, ast: 0.788, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: 0.21, ftImpact: 0.794, to: 0.018 } },
          { name: "Carey Booth", min: 25, pts: 13, reb: 8, ast: 2, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 5.61, zScores: { pts: 0.812, reb: 1.585, ast: 0.255, stl: -0.708, blk: 3.865, tpm: -0.605, fgImpact: 1.029, ftImpact: 0.207, to: -0.827 } },
          { name: "Jojo McIver", min: 23, pts: 12, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 2.51, zScores: { pts: 0.667, reb: 0.597, ast: 0.255, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: -0.4, ftImpact: 0.794, to: 0.018 } },
          { name: "Josh Pascarelli", min: 31, pts: 25, reb: 2, ast: 3, stl: 1, blk: 1, to: 0, tpm: 8, fgm: 8, fga: 14, ftm: 1, fta: 2, composite: 10.98, zScores: { pts: 2.554, reb: -0.39, ast: 0.788, stl: 0.207, blk: 0.943, tpm: 5.36, fgImpact: 1.239, ftImpact: -0.587, to: 0.864 } },
          { name: "Jase Butler", min: 35, pts: 7, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 1, composite: -1.26, zScores: { pts: -0.059, reb: 0.268, ast: 1.321, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.81, ftImpact: -0.984, to: -0.827 } },
          { name: "Eric Fiedler", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.639, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.07, ftImpact: 0, to: 0.018 } },
          { name: "Rashaan Mbemba", min: 18, pts: 4, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -1.43, zScores: { pts: -0.494, reb: 0.597, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: -0.984, to: 0.018 } },
          { name: "Amondo Miller Jr.", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } },
          { name: "Pops Dunson", min: 20, pts: 10, reb: 2, ast: 3, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: -2.92, zScores: { pts: 0.377, reb: -0.39, ast: 0.788, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.55, ftImpact: 0.207, to: -3.362 } },
          { name: "Justin Menard", min: 8, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -1.075, reb: -1.049, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } }
        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 96,
        players: [
          { name: "Elijah Price", min: 23, pts: 5, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -4.75, zScores: { pts: -0.349, reb: 0.268, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.629, ftImpact: 0.207, to: -1.672 } },
          { name: "Simon Majok", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 1.15, zScores: { pts: -0.494, reb: -0.39, ast: -0.277, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: 0.41, ftImpact: 0.794, to: 0.018 } },
          { name: "Vaughn Weems", min: 29, pts: 23, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 20, ftm: 3, fta: 4, composite: 2.55, zScores: { pts: 2.264, reb: 1.256, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: -0.051, ftImpact: 0.207, to: 0.018 } },
          { name: "Peter Bandelj", min: 24, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: 0.087, reb: -0.061, ast: -0.277, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 1.639, ftImpact: 0, to: 0.864 } },
          { name: "Styles Phipps", min: 29, pts: 12, reb: 3, ast: 9, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 4.51, zScores: { pts: 0.667, reb: -0.061, ast: 3.984, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0.28, ftImpact: -0.38, to: 0.018 } },
          { name: "Cedric Lath", min: 14, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.494, reb: 0.597, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.2, ftImpact: 0, to: 0.018 } },
          { name: "TJ Coulter", min: 23, pts: 23, reb: 4, ast: 3, stl: 3, blk: 1, to: 2, tpm: 5, fgm: 6, fga: 10, ftm: 6, fta: 6, composite: 12.08, zScores: { pts: 2.264, reb: 0.268, ast: 0.788, stl: 2.037, blk: 0.943, tpm: 3.123, fgImpact: 1.099, ftImpact: 2.383, to: -0.827 } },
          { name: "Peyton White", min: 7, pts: 0, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -3.01, zScores: { pts: -1.075, reb: -1.049, ast: 0.255, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: -0.984, to: 0.864 } },
          { name: "Myles Walker", min: 11, pts: 0, reb: 0, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.47, zScores: { pts: -1.075, reb: -1.049, ast: 0.788, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Keyon Kensie Jr.", min: 26, pts: 17, reb: 7, ast: 3, stl: 4, blk: 2, to: 0, tpm: 2, fgm: 6, fga: 10, ftm: 3, fta: 4, composite: 11.85, zScores: { pts: 1.393, reb: 1.256, ast: 0.788, stl: 2.952, blk: 2.404, tpm: 0.886, fgImpact: 1.099, ftImpact: 0.207, to: 0.864 } }
        ]
      }
    },
      {
      id: "401926150",
      line: "SIU Edwardsville Cougars 70 @ Valparaiso Beacons 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIUE", name: "SIU Edwardsville Cougars", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 74,
        players: [
          { name: "Carter Hopoi", min: 18, pts: 10, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: -3.76, zScores: { pts: 0.377, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 1.029, ftImpact: -1.969, to: -0.827 } },
          { name: "JT Pettigrew", min: 30, pts: 17, reb: 13, ast: 2, stl: 1, blk: 1, to: 5, tpm: 2, fgm: 4, fga: 10, ftm: 7, fta: 9, composite: 3.97, zScores: { pts: 1.393, reb: 3.232, ast: 0.255, stl: 0.207, blk: 0.943, tpm: 0.886, fgImpact: -0.4, ftImpact: 0.811, to: -3.362 } },
          { name: "Terron Garrett", min: 37, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 4, composite: -2.14, zScores: { pts: 0.667, reb: 0.927, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.689, ftImpact: -1.174, to: -1.672 } },
          { name: "Sader Servilus", min: 29, pts: 7, reb: 7, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 4.28, zScores: { pts: -0.059, reb: 1.256, ast: -0.277, stl: 0.207, blk: 2.404, tpm: 0.14, fgImpact: -0.2, ftImpact: 0.794, to: 0.018 } },
          { name: "Rakim Chaney", min: 34, pts: 11, reb: 4, ast: 3, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 13, ftm: 6, fta: 6, composite: 1.88, zScores: { pts: 0.522, reb: 0.268, ast: 0.788, stl: 2.037, blk: -0.517, tpm: 0.14, fgImpact: -2.919, ftImpact: 2.383, to: -0.827 } },
          { name: "Hudson Scroggins", min: 17, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -0.494, reb: -0.061, ast: -0.81, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: 0.819, ftImpact: 0, to: 0.018 } },
          { name: "Kobe Walker", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Rajan Roberts", min: 19, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 8, fta: 11, composite: 0.16, zScores: { pts: 0.812, reb: 0.268, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -1.559, ftImpact: 0.224, to: 0.864 } },
          { name: "Justus McNair", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Bruno Alocen", min: 9, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.075, reb: -1.049, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401925817",
      line: "Delaware Valley Aggies 64 @ La Salle Explorers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DVU", name: "Delaware Valley Aggies", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "LaSal", name: "La Salle Explorers", score: 89,
        players: [
          { name: "Noah Collier", min: 26, pts: 8, reb: 6, ast: 2, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.02, zScores: { pts: 0.087, reb: 0.927, ast: 0.255, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: 0.959, ftImpact: 0, to: -1.672 } },
          { name: "Jamison Lynam", min: 16, pts: 2, reb: 3, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 0.25, zScores: { pts: -0.784, reb: -0.061, ast: 2.386, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0.794, to: -0.827 } },
          { name: "Devin Booker", min: 27, pts: 16, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 4.59, zScores: { pts: 1.248, reb: 0.597, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 2.377, fgImpact: 0.08, ftImpact: 0, to: 0.864 } },
          { name: "Kam Burton", min: 15, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 3, composite: -2.81, zScores: { pts: -0.494, reb: -0.72, ast: -0.81, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -0.61, ftImpact: -0.19, to: 0.018 } },
          { name: "Rob Dockery", min: 28, pts: 32, reb: 13, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 15, ftm: 10, fta: 11, composite: 14.1, zScores: { pts: 3.571, reb: 3.232, ast: 1.321, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 2.398, ftImpact: 2.987, to: 0.018 } },
          { name: "Francois Nkoy-Eale", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Eunique Rink", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -4.63, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: -1.969, to: 0.864 } },
          { name: "Bowyn Beatty", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.075, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Vice Zanki", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.699, ftImpact: 0, to: 0.864 } },
          { name: "Anthony Finkley", min: 19, pts: 12, reb: 3, ast: 2, stl: 2, blk: 2, to: 3, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.97, zScores: { pts: 0.667, reb: -0.061, ast: 0.255, stl: 1.122, blk: 2.404, tpm: 0.886, fgImpact: 1.369, ftImpact: 0, to: -1.672 } },
          { name: "Breylon Webb", min: 4, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -0.349, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.819, ftImpact: 0, to: 0.864 } },
          { name: "RJ Smith", min: 13, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.96, zScores: { pts: -0.784, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0.794, to: 0.864 } },
          { name: "Jaden Johnson", min: 11, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -0.059, reb: -0.061, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.2, ftImpact: 0.794, to: -0.827 } },
          { name: "Trey Moss", min: 20, pts: 1, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.01, zScores: { pts: -0.93, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: -0.587, to: 0.018 } }
        ]
      }
    },
      {
      id: "401925777",
      line: "Drake Bulldogs 45 @ Davidson Wildcats 56 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 45,
        players: [
          { name: "Gabe Oldham", min: 27, pts: 8, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: -2.84, zScores: { pts: 0.087, reb: 1.585, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.06, ftImpact: -0.984, to: -0.827 } },
          { name: "Jon Carroll", min: 35, pts: 20, reb: 17, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 11, ftm: 4, fta: 10, composite: 4.13, zScores: { pts: 1.829, reb: 4.549, ast: -0.277, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: 2.258, ftImpact: -4.317, to: -0.827 } },
          { name: "Dre Kindell", min: 34, pts: 9, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 11, ftm: 5, fta: 5, composite: -1.52, zScores: { pts: 0.232, reb: -0.39, ast: -0.277, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -2.239, ftImpact: 1.986, to: -0.827 } },
          { name: "Owen Larson", min: 35, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -0.349, reb: -0.72, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -2.239, ftImpact: 0, to: 0.018 } },
          { name: "Eli Shetlar", min: 24, pts: 0, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.075, reb: 0.268, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -2.379, ftImpact: 0, to: 0.864 } },
          { name: "Justin Burns", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0, to: 0.864 } },
          { name: "Griffen Goodbary", min: 13, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.639, reb: -0.39, ast: -0.277, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.07, ftImpact: 0, to: 0.018 } },
          { name: "Bryson Bahl", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.92, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: 0, to: 0.864 } },
          { name: "LJ Rush", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Andrew Alia", min: 19, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -1.075, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0, to: 0.864 } }
        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: 56,
        players: [
          { name: "Josh Scovens", min: 38, pts: 16, reb: 12, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 2, fta: 5, composite: 5.84, zScores: { pts: 1.248, reb: 2.902, ast: -0.81, stl: 0.207, blk: 3.865, tpm: -0.605, fgImpact: 1.169, ftImpact: -2.159, to: 0.018 } },
          { name: "Jackson Keith", min: 14, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.204, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.55, ftImpact: 0, to: 0.018 } },
          { name: "Ian Platteeuw", min: 27, pts: 4, reb: 9, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.14, zScores: { pts: -0.494, reb: 1.915, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: -0.984, to: -1.672 } },
          { name: "Sam Brown", min: 40, pts: 16, reb: 2, ast: 3, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 5, fga: 14, ftm: 2, fta: 3, composite: 3.15, zScores: { pts: 1.248, reb: -0.39, ast: 0.788, stl: 0.207, blk: 0.943, tpm: 2.377, fgImpact: -1.01, ftImpact: -0.19, to: -0.827 } },
          { name: "Nick Janowski", min: 34, pts: 13, reb: 6, ast: 2, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: 4.63, zScores: { pts: 0.812, reb: 0.927, ast: 0.255, stl: 0.207, blk: 0.943, tpm: 1.632, fgImpact: -1.01, ftImpact: 0, to: 0.864 } },
          { name: "Tom Stoiber", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "JaQualon Roberts", min: 10, pts: 1, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.61, zScores: { pts: -0.93, reb: -0.39, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: -0.587, to: 0.018 } },
          { name: "Eetu Heinonen", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.075, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } },
          { name: "John Carter Jr.", min: 27, pts: 0, reb: 6, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: -1.075, reb: 0.927, ast: -0.277, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -1.359, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401918984",
      line: "Campbell Fighting Camels 89 @ East Carolina Pirates 80 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "CAM", name: "Campbell Fighting Camels", score: 89,
        players: [

        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: 80,
        players: [
          { name: "Jayshayne Woodard", min: 21, pts: 3, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.7, zScores: { pts: -0.639, reb: 0.927, ast: -0.277, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0.07, ftImpact: -0.587, to: -0.827 } },
          { name: "Kaseem Watson", min: 34, pts: 15, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 1.51, zScores: { pts: 1.103, reb: -0.39, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.419, ftImpact: 0.794, to: 0.018 } },
          { name: "Maxim Klitschko", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.784, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: 0, to: 0.864 } },
          { name: "Cian Medley", min: 34, pts: 6, reb: 0, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 4, composite: -2.96, zScores: { pts: -0.204, reb: -1.049, ast: 2.386, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.54, ftImpact: -2.556, to: -0.827 } },
          { name: "Brycen Blaine", min: 37, pts: 21, reb: 7, ast: 3, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 7.04, zScores: { pts: 1.974, reb: 1.256, ast: 0.788, stl: 1.122, blk: 0.943, tpm: 0.14, fgImpact: 0.899, ftImpact: 1.588, to: -1.672 } },
          { name: "Larry Olayinka", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } },
          { name: "Jordyn Buchanan", min: 13, pts: 6, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -0.91, zScores: { pts: -0.204, reb: -1.049, ast: -0.81, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: -0.19, to: 0.864 } },
          { name: "Daithi Quinn", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Kaden Cooper", min: 24, pts: 11, reb: 6, ast: 0, stl: 5, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 5.61, zScores: { pts: 0.522, reb: 0.927, ast: -0.81, stl: 3.867, blk: 0.943, tpm: -0.605, fgImpact: 0.35, ftImpact: 0.397, to: 0.018 } },
          { name: "Eli DeLaurier", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -1.075, reb: -1.049, ast: -0.277, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Ashton McCullough", min: 9, pts: 1, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.09, zScores: { pts: -0.93, reb: -0.39, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: -0.587, to: 0.864 } },
          { name: "Trevor Best", min: 31, pts: 15, reb: 0, ast: 3, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 4, composite: 1.65, zScores: { pts: 1.103, reb: -1.049, ast: 0.788, stl: -0.708, blk: 2.404, tpm: 0.886, fgImpact: 0.759, ftImpact: -2.556, to: 0.018 } }
        ]
      }
    },
      {
      id: "401911246",
      line: "William & Mary Tribe 96 @ Richmond Spiders 87 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "W&M", name: "William & Mary Tribe", score: 96,
        players: [

        ]
      },
      home: {
        abbr: "Rich", name: "Richmond Spiders", score: 87,
        players: [
          { name: "Jamie Kaiser Jr.", min: 30, pts: 19, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 14, ftm: 4, fta: 5, composite: 2.43, zScores: { pts: 1.683, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: -0.26, ftImpact: 0.604, to: 0.864 } },
          { name: "Amon Dorries", min: 35, pts: 13, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 5, composite: 0.85, zScores: { pts: 0.812, reb: 0.597, ast: -0.277, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: 1.779, ftImpact: -3.54, to: 0.018 } },
          { name: "Aiden Argabright", min: 40, pts: 11, reb: 3, ast: 2, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 14, ftm: 1, fta: 2, composite: 0.86, zScores: { pts: 0.522, reb: -0.061, ast: 0.255, stl: 2.952, blk: -0.517, tpm: 0.886, fgImpact: -1.759, ftImpact: -0.587, to: -0.827 } },
          { name: "Derin Saran", min: 37, pts: 14, reb: 12, ast: 7, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 7.72, zScores: { pts: 0.958, reb: 2.902, ast: 2.919, stl: 2.037, blk: 0.943, tpm: 0.14, fgImpact: 0.08, ftImpact: -0.587, to: -1.672 } },
          { name: "Dominick Stewart", min: 39, pts: 15, reb: 6, ast: 8, stl: 3, blk: 0, to: 5, tpm: 1, fgm: 5, fga: 17, ftm: 4, fta: 4, composite: 3.34, zScores: { pts: 1.103, reb: 0.927, ast: 3.451, stl: 2.037, blk: -0.517, tpm: 0.14, fgImpact: -2.029, ftImpact: 1.588, to: -3.362 } },
          { name: "Chad Cook", min: 10, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: -2.53, zScores: { pts: -0.059, reb: -0.39, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 1.229, ftImpact: 0.397, to: -2.517 } },
          { name: "Andrew Ball", min: 13, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -0.204, reb: 0.597, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.21, ftImpact: 0, to: 0.018 } },
          { name: "Sam Simmons Jr.", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Collin Tanner", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.784, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.95, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401909714",
      line: "Georgia State Panthers 70 @ Pittsburgh Panthers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GAST", name: "Georgia State Panthers", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 77,
        players: [
          { name: "Akir Souare", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Baye Ndongo", min: 21, pts: 10, reb: 0, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: -0.9, zScores: { pts: 0.377, reb: -1.049, ast: -0.81, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0.619, ftImpact: 0.794, to: -0.827 } },
          { name: "Naithan George", min: 36, pts: 21, reb: 2, ast: 9, stl: 5, blk: 1, to: 3, tpm: 1, fgm: 9, fga: 18, ftm: 2, fta: 2, composite: 10.27, zScores: { pts: 1.974, reb: -0.39, ast: 3.984, stl: 3.867, blk: 0.943, tpm: 0.14, fgImpact: 0.629, ftImpact: 0.794, to: -1.672 } },
          { name: "A'lahn Sumler", min: 13, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.77, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: 0, to: 0.018 } },
          { name: "Jonathan Powell", min: 39, pts: 13, reb: 4, ast: 5, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: 5.68, zScores: { pts: 0.812, reb: 0.268, ast: 1.853, stl: 1.122, blk: 0.943, tpm: 1.632, fgImpact: -1.759, ftImpact: 0.794, to: 0.018 } },
          { name: "Chase Foster", min: 38, pts: 13, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -1.14, zScores: { pts: 0.812, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.689, ftImpact: -0.19, to: -0.827 } },
          { name: "Armani Mighty", min: 15, pts: 0, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 3, composite: -3.42, zScores: { pts: -1.075, reb: 0.927, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: -2.953, to: 0.864 } },
          { name: "Jalil Bethea", min: 35, pts: 20, reb: 9, ast: 3, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 3, fta: 4, composite: 10.1, zScores: { pts: 1.829, reb: 1.915, ast: 0.788, stl: 2.037, blk: -0.517, tpm: 1.632, fgImpact: 2.188, ftImpact: 0.207, to: 0.018 } }
        ]
      }
    },
      {
      id: "401919037",
      line: "South Carolina State Bulldogs 65 @ Wichita State Shockers 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCST", name: "South Carolina State Bulldogs", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 91,
        players: [
          { name: "Dillon Battie", min: 26, pts: 13, reb: 11, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 12, ftm: 4, fta: 6, composite: 2.11, zScores: { pts: 0.812, reb: 2.573, ast: -0.277, stl: 0.207, blk: 0.943, tpm: 0.14, fgImpact: -1.08, ftImpact: -0.38, to: -0.827 } },
          { name: "Cyr Malonga", min: 23, pts: 17, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 8, fga: 8, ftm: 1, fta: 6, composite: 1.34, zScores: { pts: 1.393, reb: 0.597, ast: -0.81, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: 3.278, ftImpact: -4.524, to: 0.864 } },
          { name: "Kenyon Giles", min: 27, pts: 19, reb: 5, ast: 1, stl: 3, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 9.4, zScores: { pts: 1.683, reb: 0.597, ast: -0.277, stl: 2.037, blk: -0.517, tpm: 3.123, fgImpact: 1.099, ftImpact: 0.794, to: 0.864 } },
          { name: "Bryce Heard", min: 24, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.16, zScores: { pts: 0.087, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: -0.54, ftImpact: 0.794, to: -0.827 } },
          { name: "Jahari Long", min: 27, pts: 12, reb: 0, ast: 5, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.86, zScores: { pts: 0.667, reb: -1.049, ast: 1.853, stl: 1.122, blk: -0.517, tpm: 0.886, fgImpact: 1.029, ftImpact: 0, to: 0.864 } },
          { name: "Jaret Valencia", min: 17, pts: 6, reb: 3, ast: 0, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 2.77, zScores: { pts: -0.204, reb: -0.061, ast: -0.81, stl: 0.207, blk: 2.404, tpm: 0.14, fgImpact: 0.819, ftImpact: -0.587, to: 0.864 } },
          { name: "Henry Thengvall", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Jordan Frison", min: 20, pts: 8, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 5, composite: -0.29, zScores: { pts: 0.087, reb: -0.39, ast: 1.853, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: 0.604, to: -1.672 } },
          { name: "Tyrus Rathan-Mayes", min: 1, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.68, zScores: { pts: -0.93, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: -0.587, to: 0.864 } },
          { name: "Joy Ighovodja", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.69, zScores: { pts: -0.93, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: -0.587, to: 0.864 } },
          { name: "TJ Williams", min: 13, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: -1.2, zScores: { pts: -0.204, reb: -0.061, ast: -0.277, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: 0.889, ftImpact: -2.953, to: 0.864 } },
          { name: "Michael Gray Jr.", min: 16, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.075, reb: 0.268, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -2.379, ftImpact: 0, to: 0.018 } }
        ]
      }
    },
      {
      id: "401919012",
      line: "Mississippi Valley State Delta Devils 60 @ Tulane Green Wave 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 69,
        players: [
          { name: "Joah Chappelle", min: 30, pts: 5, reb: 7, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.69, zScores: { pts: -0.349, reb: 1.256, ast: 0.255, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: 0.48, ftImpact: -0.587, to: -0.827 } },
          { name: "Ryan Blount", min: 28, pts: 12, reb: 5, ast: 1, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 1, composite: 0.17, zScores: { pts: 0.667, reb: 0.597, ast: -0.277, stl: 1.122, blk: -0.517, tpm: 0.886, fgImpact: 0.35, ftImpact: -0.984, to: -1.672 } },
          { name: "Krystian Lewis", min: 38, pts: 17, reb: 4, ast: 3, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 14, ftm: 3, fta: 4, composite: 1.54, zScores: { pts: 1.393, reb: 0.268, ast: 0.788, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: 0.489, ftImpact: 0.207, to: -2.517 } },
          { name: "Josiah Moore", min: 28, pts: 6, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.204, reb: -0.72, ast: 1.321, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.13, ftImpact: 0, to: 0.018 } },
          { name: "KJ Greene", min: 23, pts: 2, reb: 2, ast: 5, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 1.36, zScores: { pts: -0.784, reb: -0.39, ast: 1.853, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: -0.68, ftImpact: 0.794, to: 0.018 } },
          { name: "Carson Schwieger", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Tyler Ringgold", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0, to: 0.864 } },
          { name: "Noah Mister", min: 6, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -1.075, reb: -0.72, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "TJ Nadeau", min: 33, pts: 27, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 10, fga: 14, ftm: 0, fta: 0, composite: 11.67, zScores: { pts: 2.845, reb: 0.597, ast: 0.255, stl: 1.122, blk: -0.517, tpm: 4.614, fgImpact: 2.738, ftImpact: 0, to: 0.018 } }
        ]
      }
    },
      {
      id: "401922515",
      line: "Northern Iowa Panthers 63 @ Southern Illinois Salukis 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 63,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 29, pts: 11, reb: 12, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: 7.37, zScores: { pts: 0.522, reb: 2.902, ast: -0.277, stl: 0.207, blk: 2.404, tpm: -0.605, fgImpact: 0.21, ftImpact: 1.986, to: 0.018 } },
          { name: "Ian Smikle", min: 20, pts: 8, reb: 3, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.95, zScores: { pts: 0.087, reb: -0.061, ast: -0.81, stl: 1.122, blk: 2.404, tpm: -0.605, fgImpact: 1.639, ftImpact: 0, to: -0.827 } },
          { name: "Carson Vis", min: 32, pts: 15, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 4.99, zScores: { pts: 1.103, reb: -0.39, ast: 0.255, stl: 2.037, blk: -0.517, tpm: 1.632, fgImpact: -0.74, ftImpact: 1.588, to: 0.018 } },
          { name: "Greyson Uelmen", min: 31, pts: 14, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 19, ftm: 3, fta: 4, composite: -1.21, zScores: { pts: 0.958, reb: 0.927, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -2.709, ftImpact: 0.207, to: -0.827 } },
          { name: "Tate McCubbin", min: 31, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 2, composite: -3.42, zScores: { pts: -0.349, reb: -0.72, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -2.649, ftImpact: 0.794, to: 0.864 } },
          { name: "Will Gerdes", min: 4, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.075, reb: -0.39, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.019, ftImpact: 0, to: 0.864 } },
          { name: "Jules Isebaert", min: 14, pts: 1, reb: 2, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.63, zScores: { pts: -0.93, reb: -0.39, ast: 0.788, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: -0.587, to: 0.864 } },
          { name: "Jalen Wilson", min: 17, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.494, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.2, ftImpact: 0, to: 0.864 } },
          { name: "Levi Valdo", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Geon Hutchins", min: 12, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -5.22, zScores: { pts: -0.349, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.07, ftImpact: -1.174, to: -0.827 } },
          { name: "Redek Born", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } }
        ]
      },
      home: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 66,
        players: [
          { name: "Max Pikaar", min: 27, pts: 5, reb: 10, ast: 2, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 3.13, zScores: { pts: -0.349, reb: 2.244, ast: 0.255, stl: -0.708, blk: 2.404, tpm: 0.14, fgImpact: -0.88, ftImpact: 0, to: 0.018 } },
          { name: "Jaheem Webber", min: 20, pts: 8, reb: 7, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.62, zScores: { pts: 0.087, reb: 1.256, ast: 0.788, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 1.299, ftImpact: 0, to: 0.018 } },
          { name: "Jeremiah Jackson", min: 31, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: -2.67, zScores: { pts: 0.087, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -1.559, ftImpact: 0.207, to: 0.018 } },
          { name: "Jalen Haynes", min: 34, pts: 22, reb: 3, ast: 6, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 17, ftm: 6, fta: 8, composite: 3.97, zScores: { pts: 2.119, reb: -0.061, ast: 2.386, stl: 0.207, blk: -0.517, tpm: 2.377, fgImpact: -1.28, ftImpact: 0.414, to: -1.672 } },
          { name: "Damien Mayo Jr.", min: 34, pts: 15, reb: 9, ast: 4, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 9.03, zScores: { pts: 1.103, reb: 1.915, ast: 1.321, stl: -0.708, blk: 3.865, tpm: 0.14, fgImpact: -0.26, ftImpact: 0.794, to: 0.864 } },
          { name: "Prince Aligbe", min: 20, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.97, zScores: { pts: -0.349, reb: 0.597, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.54, ftImpact: -0.587, to: 0.018 } },
          { name: "Luke Susko", min: 13, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 1, composite: -6.29, zScores: { pts: -1.075, reb: 0.597, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.359, ftImpact: -0.984, to: -0.827 } },
          { name: "Caden Hawkins", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Brock McClure", min: 15, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 4, composite: -5.34, zScores: { pts: -0.639, reb: 0.927, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.289, ftImpact: -2.556, to: 0.864 } }
        ]
      }
    },
      {
      id: "401922514",
      line: "Belmont Bruins 75 @ Bradley Braves 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Belm", name: "Belmont Bruins", score: 75,
        players: [
          { name: "Vincent Neugebauer", min: 30, pts: 21, reb: 10, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 9, fta: 12, composite: 4.96, zScores: { pts: 1.974, reb: 2.244, ast: 0.255, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.759, ftImpact: 0.621, to: 0.018 } },
          { name: "Ethan Sage", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Jack Smiley", min: 34, pts: 23, reb: 2, ast: 6, stl: 2, blk: 0, to: 2, tpm: 6, fgm: 7, fga: 12, ftm: 3, fta: 3, composite: 10.27, zScores: { pts: 2.264, reb: -0.39, ast: 2.386, stl: 1.122, blk: -0.517, tpm: 3.869, fgImpact: 1.169, ftImpact: 1.191, to: -0.827 } },
          { name: "Jabez Jenkins", min: 27, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -0.784, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: 0, to: 0.018 } },
          { name: "Isaiah West", min: 26, pts: 7, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -1.36, zScores: { pts: -0.059, reb: 1.256, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: 0.207, to: -1.672 } },
          { name: "Eoin Dillon", min: 30, pts: 14, reb: 3, ast: 2, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 3.24, zScores: { pts: 0.958, reb: -0.061, ast: 0.255, stl: 2.037, blk: -0.517, tpm: 1.632, fgImpact: 0.35, ftImpact: -0.587, to: -0.827 } },
          { name: "Kayden Fish", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -0.784, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0, to: -0.827 } },
          { name: "Matthew Zobrist", min: 15, pts: 3, reb: 0, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: -0.639, reb: -1.049, ast: 1.321, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: 0.07, ftImpact: 0, to: 0.864 } },
          { name: "Aleksa Ristic", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.075, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.018 } },
          { name: "Cooper Haynes", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -3.57, zScores: { pts: -0.639, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.27, ftImpact: -0.984, to: 0.018 } }
        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 68,
        players: [
          { name: "Ben Thornbrue", min: 20, pts: 3, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.36, zScores: { pts: -0.639, reb: -0.061, ast: 0.255, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.61, ftImpact: 0, to: 0.864 } },
          { name: "Xander Alarie", min: 25, pts: 20, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 9, ftm: 2, fta: 3, composite: 4, zScores: { pts: 1.829, reb: -0.72, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 2.377, fgImpact: 2.188, ftImpact: -0.19, to: 0.018 } },
          { name: "Dimitrije Pavlovic", min: 23, pts: 12, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 0.04, zScores: { pts: 0.667, reb: -0.39, ast: 0.788, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.959, ftImpact: 0.604, to: -1.672 } },
          { name: "Timoty van der Knaap", min: 21, pts: 3, reb: 3, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 0.5, zScores: { pts: -0.639, reb: -0.061, ast: -0.81, stl: 0.207, blk: 2.404, tpm: -0.605, fgImpact: -0.27, ftImpact: -0.587, to: 0.864 } },
          { name: "Trevon Payton", min: 36, pts: 11, reb: 2, ast: 0, stl: 0, blk: 2, to: 5, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: 0.522, reb: -0.39, ast: -0.81, stl: -0.708, blk: 2.404, tpm: 1.632, fgImpact: -0.4, ftImpact: 0, to: -3.362 } },
          { name: "Josh Ibukunoluwa", min: 23, pts: 5, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: -0.349, reb: -0.39, ast: -0.277, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: -0.88, ftImpact: 0, to: 0.864 } },
          { name: "Noah Williams", min: 19, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.46, zScores: { pts: -0.349, reb: -0.72, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: 0.207, to: 0.864 } },
          { name: "Gustavo Guimaraes", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.075, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Max Gaspa", min: 27, pts: 9, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 2.43, zScores: { pts: 0.232, reb: -0.72, ast: 1.853, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 0.21, ftImpact: -0.587, to: 0.864 } }
        ]
      }
    },
      {
      id: "401909804",
      line: "Little Rock Trojans 76 @ Kansas State Wildcats 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LR", name: "Little Rock Trojans", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 88,
        players: [
          { name: "Timo Malovec", min: 26, pts: 13, reb: 1, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 2.29, zScores: { pts: 0.812, reb: -0.72, ast: 1.853, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.13, ftImpact: 2.383, to: -0.827 } },
          { name: "Brock Vice", min: 27, pts: 24, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 9, fga: 16, ftm: 2, fta: 2, composite: 7.45, zScores: { pts: 2.409, reb: 0.597, ast: 0.255, stl: 0.207, blk: -0.517, tpm: 2.377, fgImpact: 1.309, ftImpact: 0.794, to: 0.018 } },
          { name: "Isaiah Abraham", min: 26, pts: 10, reb: 8, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 2.58, zScores: { pts: 0.377, reb: 1.585, ast: 0.255, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: 0.959, ftImpact: 0.397, to: -0.827 } },
          { name: "Brandon Rechsteiner", min: 34, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 5.16, zScores: { pts: 1.683, reb: -0.061, ast: 0.788, stl: -0.708, blk: -0.517, tpm: 3.123, fgImpact: 0.829, ftImpact: 0, to: 0.018 } },
          { name: "Jaden Schutt", min: 34, pts: 4, reb: 3, ast: 8, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: 3.54, zScores: { pts: -0.494, reb: -0.061, ast: 3.451, stl: 2.037, blk: -0.517, tpm: 0.14, fgImpact: -1.289, ftImpact: -0.587, to: 0.864 } },
          { name: "Dez Lindsay", min: 7, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.349, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: 0.48, ftImpact: 0, to: 0.018 } },
          { name: "Pape N'Diaye", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "JT Rock", min: 10, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.61, zScores: { pts: -0.494, reb: 0.268, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.48, ftImpact: 0, to: 0.864 } },
          { name: "Jaylen Alexander", min: 25, pts: 7, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -1.14, zScores: { pts: -0.059, reb: -0.39, ast: 0.788, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.13, ftImpact: 0.397, to: -0.827 } },
          { name: "Andrej Kostic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.018 } },
          { name: "Montana Wheeler", min: 8, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.13, zScores: { pts: -0.784, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0.794, to: 0.018 } }
        ]
      }
    },
      {
      id: "401911342",
      line: "Alabama State Hornets 81 @ Air Force Falcons 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALST", name: "Alabama State Hornets", score: 81,
        players: [

        ]
      },
      home: {
        abbr: "AF", name: "Air Force Falcons", score: 114,
        players: [
          { name: "Lucas Hobin", min: 24, pts: 9, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.232, reb: 0.927, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 1.632, fgImpact: 0.21, ftImpact: 0, to: 0.018 } },
          { name: "Caleb Walker", min: 28, pts: 16, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 8, composite: 2.37, zScores: { pts: 1.248, reb: 0.927, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 1.029, ftImpact: 0.414, to: 0.864 } },
          { name: "Josh Gatete", min: 23, pts: 7, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 1.33, zScores: { pts: -0.059, reb: -0.39, ast: -0.277, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.07, ftImpact: 1.588, to: 0.018 } },
          { name: "Grant Best", min: 27, pts: 17, reb: 8, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 7.75, zScores: { pts: 1.393, reb: 1.585, ast: 1.321, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: 1.099, ftImpact: 1.588, to: 0.018 } },
          { name: "Kam Sanders", min: 25, pts: 36, reb: 1, ast: 5, stl: 4, blk: 0, to: 4, tpm: 4, fgm: 10, fga: 14, ftm: 12, fta: 13, composite: 14.1, zScores: { pts: 4.151, reb: -0.72, ast: 1.853, stl: 2.952, blk: -0.517, tpm: 2.377, fgImpact: 2.738, ftImpact: 3.781, to: -2.517 } },
          { name: "Brendan Martin", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Keaton Frisch", min: 3, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 0.17, zScores: { pts: 0.232, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 1.229, ftImpact: 0.794, to: 0.864 } },
          { name: "Riley Dering", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.075, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Eli Robinson", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.784, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0, to: 0.864 } },
          { name: "Kolby Gilles", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.075, reb: -0.72, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Wesley Celichowski", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Ethan Greenberg", min: 17, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.349, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.88, ftImpact: 0, to: 0.864 } },
          { name: "Justin Hinds", min: 14, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.57, zScores: { pts: -0.639, reb: -0.39, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: -0.587, to: -0.827 } },
          { name: "Elliott Taite", min: 14, pts: 7, reb: 2, ast: 3, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 3.98, zScores: { pts: -0.059, reb: -0.39, ast: 0.788, stl: 2.952, blk: -0.517, tpm: -0.605, fgImpact: 0.55, ftImpact: 0.397, to: 0.864 } },
          { name: "A.J. Patterson", min: 11, pts: 3, reb: 0, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: -0.639, reb: -1.049, ast: 0.788, stl: 2.037, blk: -0.517, tpm: 0.14, fgImpact: 0.07, ftImpact: 0, to: 0.018 } }
        ]
      }
    },
      {
      id: "401925952",
      line: "Weber State Wildcats 79 @ UC Santa Barbara Gauchos 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WEB", name: "Weber State Wildcats", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 103,
        players: [
          { name: "Eric Dibami", min: 16, pts: 2, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.17, zScores: { pts: -0.784, reb: -0.061, ast: -0.277, stl: 0.207, blk: 0.943, tpm: -0.605, fgImpact: -0.61, ftImpact: 0, to: 0.018 } },
          { name: "Marvin McGhee IV", min: 13, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.784, reb: 0.268, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.27, ftImpact: 0, to: 0.864 } },
          { name: "RJ Smith", min: 19, pts: 12, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: 0.667, reb: -0.39, ast: 0.788, stl: -0.708, blk: -0.517, tpm: 2.377, fgImpact: 0.959, ftImpact: 0, to: -0.827 } },
          { name: "Miro Little", min: 25, pts: 17, reb: 2, ast: 6, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 8, ftm: 4, fta: 6, composite: 6.4, zScores: { pts: 1.393, reb: -0.39, ast: 2.386, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: 1.779, ftImpact: -0.38, to: 0.864 } },
          { name: "Aidan Mahaney", min: 23, pts: 15, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: 1.103, reb: -0.061, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 3.123, fgImpact: 0.01, ftImpact: 0, to: -1.672 } },
          { name: "John Simcoe", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Declan Duru Jr.", min: 13, pts: 9, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 2, zScores: { pts: 0.232, reb: -0.061, ast: 0.788, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.889, ftImpact: 0.207, to: 0.864 } },
          { name: "Michael Simcoe", min: 17, pts: 13, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.83, zScores: { pts: 0.812, reb: 0.927, ast: 0.788, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: 1.029, ftImpact: 0, to: 0.864 } },
          { name: "Bryce Bedgood", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Antonio Chol", min: 19, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 2.79, zScores: { pts: 0.522, reb: 0.268, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: 0.21, ftImpact: 0.794, to: 0.864 } },
          { name: "Koat Keat Tong", min: 4, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.075, reb: -0.061, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Marco John Wuol", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: 0.943, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Jordan Charles", min: 5, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.784, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: 0, to: 0.864 } },
          { name: "Luke Zuffelato", min: 17, pts: 3, reb: 4, ast: 0, stl: 5, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 3.58, zScores: { pts: -0.639, reb: 0.268, ast: -0.81, stl: 3.867, blk: -0.517, tpm: 0.14, fgImpact: 0.41, ftImpact: 0, to: 0.864 } },
          { name: "CJ Shaw", min: 25, pts: 17, reb: 1, ast: 0, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 10, fta: 10, composite: 2.48, zScores: { pts: 1.393, reb: -0.72, ast: -0.81, stl: 0.207, blk: 0.943, tpm: 0.14, fgImpact: -0.13, ftImpact: 3.971, to: -2.517 } }
        ]
      }
    },
      {
      id: "401922035",
      line: "Pepperdine Waves 71 @ Montana Grizzlies 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 71,
        players: [
          { name: "Petar Majstorovic", min: 32, pts: 22, reb: 11, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 16, ftm: 5, fta: 9, composite: 1.86, zScores: { pts: 2.119, reb: 2.573, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.559, ftImpact: -1.952, to: -1.672 } },
          { name: "Anthony Robinson", min: 23, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.64, zScores: { pts: -0.204, reb: 1.256, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.14, ftImpact: 0.794, to: 0.018 } },
          { name: "Evan Haywood", min: 29, pts: 17, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 4, fta: 6, composite: 2.77, zScores: { pts: 1.393, reb: 1.256, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: 0.35, ftImpact: -0.38, to: 0.018 } },
          { name: "Jahari Williamson", min: 31, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 4, composite: 0.77, zScores: { pts: 0.522, reb: -0.061, ast: -0.81, stl: 1.122, blk: -0.517, tpm: 1.632, fgImpact: -0.81, ftImpact: -1.174, to: 0.864 } },
          { name: "Will McClendon", min: 29, pts: 4, reb: 7, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 4, fta: 4, composite: 1.22, zScores: { pts: -0.494, reb: 1.256, ast: 2.386, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -1.699, ftImpact: 1.588, to: 0.018 } },
          { name: "Oliver Kanden", min: 14, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -0.639, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.27, ftImpact: 0, to: 0.864 } },
          { name: "Alex Constanza", min: 9, pts: 2, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.784, reb: -0.39, ast: -0.277, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: 0, to: 0.864 } },
          { name: "Youri Fritz", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } },
          { name: "Dontae Russo-Nance", min: 22, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.95, zScores: { pts: -0.204, reb: 0.268, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.14, ftImpact: -0.587, to: -1.672 } },
          { name: "Anto Balian", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.864 } }
        ]
      },
      home: {
        abbr: "MONT", name: "Montana Grizzlies", score: 64,
        players: [

        ]
      }
    },
      {
      id: "401909780",
      line: "Missouri State Bears 55 @ Iowa State Cyclones 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MOST", name: "Missouri State Bears", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 69,
        players: [
          { name: "Tre Singleton", min: 38, pts: 18, reb: 6, ast: 2, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 6, fga: 13, ftm: 6, fta: 10, composite: -2.12, zScores: { pts: 1.538, reb: 0.927, ast: 0.255, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: 0.08, ftImpact: -1.555, to: -3.362 } },
          { name: "Blake Buchanan", min: 34, pts: 15, reb: 15, ast: 2, stl: 4, blk: 2, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 9.29, zScores: { pts: 1.103, reb: 3.89, ast: 0.255, stl: 2.952, blk: 2.404, tpm: -0.605, fgImpact: 0.759, ftImpact: 0.207, to: -1.672 } },
          { name: "Ryan Prather Jr.", min: 25, pts: 11, reb: 1, ast: 2, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 2.65, zScores: { pts: 0.522, reb: -0.72, ast: 0.255, stl: 2.037, blk: -0.517, tpm: 1.632, fgImpact: -1.42, ftImpact: 0, to: 0.864 } },
          { name: "Tamin Lipsey", min: 27, pts: 7, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 5, fta: 6, composite: -1.66, zScores: { pts: -0.059, reb: -0.061, ast: 0.255, stl: 1.122, blk: -0.517, tpm: -0.605, fgImpact: -1.969, ftImpact: 1.001, to: -0.827 } },
          { name: "Leon Bond III", min: 33, pts: 4, reb: 4, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -2.31, zScores: { pts: -0.494, reb: 0.268, ast: -0.81, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: -1.22, ftImpact: -0.984, to: 0.018 } },
          { name: "Taj Manning", min: 9, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.06, zScores: { pts: -0.494, reb: -0.72, ast: -0.81, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.07, ftImpact: 0.794, to: 0.018 } },
          { name: "Jaquan Johnson", min: 18, pts: 5, reb: 1, ast: 1, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.73, zScores: { pts: -0.349, reb: -0.72, ast: -0.277, stl: 2.952, blk: -0.517, tpm: 0.14, fgImpact: 0.48, ftImpact: 0, to: 0.018 } },
          { name: "Jamarion Batemon", min: 16, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.349, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.54, ftImpact: 0, to: 0.864 } }
        ]
      }
    },
      {
      id: "401929626",
      line: "New Mexico Lobos 79 @ UC Irvine Anteaters 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NM", name: "New Mexico Lobos", score: 79,
        players: [
          { name: "Fynn Lastring", min: 20, pts: 12, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 4.04, zScores: { pts: 0.667, reb: 0.597, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 2.377, fgImpact: 0.28, ftImpact: 0, to: 0.018 } },
          { name: "Tunde Vahlberg Fasasi", min: 33, pts: 13, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 7, fta: 7, composite: 3.35, zScores: { pts: 0.812, reb: -0.39, ast: -0.277, stl: -0.708, blk: 0.943, tpm: 0.886, fgImpact: -1.559, ftImpact: 2.78, to: 0.864 } },
          { name: "Rytis Petraitis", min: 19, pts: 5, reb: 5, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 5, composite: -1.9, zScores: { pts: -0.349, reb: 0.597, ast: 0.788, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: -0.88, ftImpact: -3.54, to: 0.018 } },
          { name: "Uriah Tenette", min: 31, pts: 12, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 3, composite: 1.88, zScores: { pts: 0.667, reb: -0.061, ast: 2.919, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: 0.01, ftImpact: -1.572, to: -0.827 } },
          { name: "Jake Hall", min: 37, pts: 12, reb: 1, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 11, ftm: 4, fta: 5, composite: -3.54, zScores: { pts: 0.667, reb: -0.72, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: -1.489, ftImpact: 0.604, to: -2.517 } },
          { name: "Benjamin Schuch", min: 11, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 3.03, zScores: { pts: 0.087, reb: -0.061, ast: -0.277, stl: 0.207, blk: 0.943, tpm: 0.886, fgImpact: 1.229, ftImpact: 0, to: 0.018 } },
          { name: "Federico Grani", min: 6, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: -0.494, reb: -0.061, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.819, ftImpact: 0, to: 0.018 } },
          { name: "Dax Hall", min: 17, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.55, zScores: { pts: 0.087, reb: -0.72, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: 0.55, ftImpact: -0.587, to: 0.018 } },
          { name: "Chris Howell", min: 26, pts: 5, reb: 0, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.349, reb: -1.049, ast: -0.277, stl: 1.122, blk: 0.943, tpm: 0.14, fgImpact: -0.2, ftImpact: 0, to: -0.827 } }
        ]
      },
      home: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 88,
        players: [

        ]
      }
    },
      {
      id: "401917577",
      line: "Iona Gaels 75 @ Saint Mary's Gaels 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IONA", name: "Iona Gaels", score: 75,
        players: [

        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 83,
        players: [
          { name: "Vangelis Zougris", min: 27, pts: 13, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 2.72, zScores: { pts: 0.812, reb: 0.927, ast: 0.255, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: 0.619, ftImpact: 1.001, to: 0.018 } },
          { name: "Salih Altuntas", min: 20, pts: 6, reb: 6, ast: 1, stl: 2, blk: 3, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 5, composite: 2.66, zScores: { pts: -0.204, reb: 0.927, ast: -0.277, stl: 1.122, blk: 3.865, tpm: -0.605, fgImpact: 0.819, ftImpact: -2.159, to: -0.827 } },
          { name: "Mantas Juzenas", min: 40, pts: 16, reb: 6, ast: 10, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 7, fta: 8, composite: 7.83, zScores: { pts: 1.248, reb: 0.927, ast: 4.517, stl: 1.122, blk: -0.517, tpm: 0.14, fgImpact: -1.42, ftImpact: 1.795, to: 0.018 } },
          { name: "Jeremy Dent-Smith", min: 31, pts: 24, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 12, ftm: 1, fta: 1, composite: 8.83, zScores: { pts: 2.409, reb: 0.597, ast: -0.81, stl: 0.207, blk: -0.517, tpm: 4.614, fgImpact: 1.919, ftImpact: 0.397, to: 0.018 } },
          { name: "Joshua Dent", min: 37, pts: 15, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 2.28, zScores: { pts: 1.103, reb: -0.061, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 1.632, fgImpact: -0.4, ftImpact: 1.588, to: -1.672 } },
          { name: "Thomas Ndong", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.82, zScores: { pts: -0.784, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0.794, to: 0.864 } },
          { name: "Kevin Gad", min: 19, pts: 3, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.639, reb: -0.061, ast: 0.255, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -0.27, ftImpact: 0, to: 0.018 } },
          { name: "Jazz Gardner", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Darius Bivins", min: 20, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -5.63, zScores: { pts: -1.075, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -2.719, ftImpact: 0, to: 0.864 } },
          { name: "Rory Hawke", min: 3, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.46, zScores: { pts: -0.494, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: 0.794, to: 0.864 } }
        ]
      }
    },
      {
      id: "401911477",
      line: "San José State Spartans 55 @ Stanford Cardinal 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SJSU", name: "San José State Spartans", score: 55,
        players: [
          { name: "Robert Vaihola", min: 32, pts: 1, reb: 14, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 5, composite: 0.69, zScores: { pts: -0.93, reb: 3.561, ast: 0.255, stl: 0.207, blk: 2.404, tpm: -0.605, fgImpact: -0.68, ftImpact: -3.54, to: 0.018 } },
          { name: "Mookie Cook", min: 21, pts: 3, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: -0.639, reb: -0.39, ast: -0.277, stl: 0.207, blk: 2.404, tpm: 0.14, fgImpact: -0.61, ftImpact: 0, to: 0.864 } },
          { name: "Joey Chammaa", min: 33, pts: 23, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 15, ftm: 5, fta: 6, composite: 4.09, zScores: { pts: 2.264, reb: -0.39, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.886, fgImpact: 0.899, ftImpact: 1.001, to: 0.018 } },
          { name: "JaVaughn Hannah", min: 34, pts: 7, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.059, reb: 1.585, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -1.489, ftImpact: 0, to: -0.827 } },
          { name: "Mekhi Mason", min: 36, pts: 14, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 15, ftm: 7, fta: 9, composite: 2.31, zScores: { pts: 0.958, reb: 0.597, ast: -0.277, stl: 1.122, blk: 0.943, tpm: 0.14, fgImpact: -2.849, ftImpact: 0.811, to: 0.864 } },
          { name: "KJ Martin Jr.", min: 20, pts: 3, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.639, reb: 0.268, ast: -0.81, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -1.629, ftImpact: 0, to: 0.864 } },
          { name: "Zine Eddine Bedri", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.53, zScores: { pts: -0.784, reb: -0.39, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.68, ftImpact: 0.794, to: -0.827 } },
          { name: "Pasha Goodarzi", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.784, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.61, ftImpact: 0, to: 0.864 } },
          { name: "Maurice Odum", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.075, reb: -1.049, ast: -0.277, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: 0.018 } }
        ]
      },
      home: {
        abbr: "Stan", name: "Stanford Cardinal", score: 61,
        players: [
          { name: "Aidan Cammann", min: 17, pts: 0, reb: 7, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.075, reb: 1.256, ast: -0.277, stl: 0.207, blk: -0.517, tpm: -0.605, fgImpact: -0.34, ftImpact: 0, to: -1.672 } },
          { name: "Evan Stinson", min: 12, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.639, reb: -0.72, ast: -0.81, stl: -0.708, blk: 0.943, tpm: 0.14, fgImpact: 0.07, ftImpact: 0, to: 0.018 } },
          { name: "Nick Townsend", min: 35, pts: 10, reb: 7, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 10, ftm: 7, fta: 10, composite: -1.78, zScores: { pts: 0.377, reb: 1.256, ast: 1.321, stl: -0.708, blk: -0.517, tpm: 0.14, fgImpact: -2.649, ftImpact: -0.173, to: -0.827 } },
          { name: "Aziz Olajuwon", min: 20, pts: 12, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: -0.1, zScores: { pts: 0.667, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: 0.886, fgImpact: 0.619, ftImpact: 0.794, to: 0.018 } },
          { name: "Julius Price", min: 29, pts: 11, reb: 1, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 3, fta: 5, composite: 0.85, zScores: { pts: 0.522, reb: -0.72, ast: 0.788, stl: 2.037, blk: -0.517, tpm: -0.605, fgImpact: -0.74, ftImpact: -0.777, to: 0.864 } },
          { name: "Kristers Skrinda", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.64, zScores: { pts: -0.639, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: -0.587, to: 0.864 } },
          { name: "Donavin Young", min: 21, pts: 7, reb: 7, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.98, zScores: { pts: -0.059, reb: 1.256, ast: -0.81, stl: -0.708, blk: 2.404, tpm: 0.14, fgImpact: 0.889, ftImpact: 0, to: 0.864 } },
          { name: "Elias Obenyah", min: 23, pts: 6, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.1, zScores: { pts: -0.204, reb: 0.927, ast: -0.277, stl: -0.708, blk: 2.404, tpm: -0.605, fgImpact: 0.55, ftImpact: 0, to: 0.018 } },
          { name: "Isaiah Rogers", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.075, reb: -1.049, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0, ftImpact: 0, to: 0.864 } },
          { name: "Christian Bliss", min: 31, pts: 9, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: 0.232, reb: 0.268, ast: 0.788, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.4, ftImpact: 0, to: -0.827 } }
        ]
      }
    },
      {
      id: "401917578",
      line: "Southern Jaguars 83 @ Pacific Tigers 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SOU", name: "Southern Jaguars", score: 83,
        players: [

        ]
      },
      home: {
        abbr: "Pacif", name: "Pacific Tigers", score: 88,
        players: [
          { name: "Gavin Ripp", min: 27, pts: 10, reb: 10, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 6.91, zScores: { pts: 0.377, reb: 2.244, ast: 0.255, stl: 1.122, blk: 0.943, tpm: -0.605, fgImpact: 1.709, ftImpact: 0, to: 0.864 } },
          { name: "Jaion Pitt", min: 22, pts: 14, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 3, zScores: { pts: 0.958, reb: -0.061, ast: 1.853, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 2.119, ftImpact: 0.794, to: -0.827 } },
          { name: "Adriel Nyorha", min: 31, pts: 15, reb: 8, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 3.34, zScores: { pts: 1.103, reb: 1.585, ast: -0.277, stl: -0.708, blk: -0.517, tpm: 2.377, fgImpact: 0.35, ftImpact: -0.587, to: 0.018 } },
          { name: "CJ Jones", min: 38, pts: 20, reb: 6, ast: 5, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 5, fga: 16, ftm: 6, fta: 6, composite: 7.09, zScores: { pts: 1.829, reb: 0.927, ast: 1.853, stl: -0.708, blk: 0.943, tpm: 2.377, fgImpact: -1.689, ftImpact: 2.383, to: -0.827 } },
          { name: "Dug McDaniel", min: 37, pts: 17, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 15, ftm: 4, fta: 4, composite: 2.54, zScores: { pts: 1.393, reb: -0.061, ast: 1.321, stl: 0.207, blk: -0.517, tpm: 1.632, fgImpact: -1.35, ftImpact: 1.588, to: -1.672 } },
          { name: "Jaylen Thompson", min: 22, pts: 4, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.494, reb: 0.927, ast: 0.255, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: -0.88, ftImpact: 0, to: 0.864 } },
          { name: "Jacob McFarland", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -4.18, zScores: { pts: -0.784, reb: -0.061, ast: -0.81, stl: -0.708, blk: -0.517, tpm: -0.605, fgImpact: 0.41, ftImpact: -1.969, to: 0.864 } },
          { name: "Damarion Vann-Kelly", min: 14, pts: 6, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -0.99, zScores: { pts: -0.204, reb: 0.268, ast: -0.277, stl: 0.207, blk: -0.517, tpm: 0.14, fgImpact: -0.88, ftImpact: -0.587, to: 0.864 } }
        ]
      }
    }
    ]
  },
    "2026-12-19": {
    games: [
      {
      id: "401921675",
      line: "Gonzaga Bulldogs @ Michigan State Spartans (7:58 - 2nd)",
      completed: false,
      statusText: "7:58 - 2nd",
      away: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909747",
      line: "Arkansas Razorbacks @ Arizona Wildcats (11:18 - 1st)",
      completed: false,
      statusText: "11:18 - 1st",
      away: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Ariz", name: "Arizona Wildcats", score: null,
        players: [

        ]
      }
    },
      {
      id: "401919053",
      line: "Holy Cross Crusaders @ TCU Horned Frogs (3:23 - 2nd)",
      completed: false,
      statusText: "3:23 - 2nd",
      away: {
        abbr: "HC", name: "Holy Cross Crusaders", score: null,
        players: [

        ]
      },
      home: {
        abbr: "TCU", name: "TCU Horned Frogs", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909768",
      line: "Colorado Buffaloes @ Purdue Boilermakers (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "Col", name: "Colorado Buffaloes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911215",
      line: "San Francisco Dons @ George Washington Revolutionaries (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "USF", name: "San Francisco Dons", score: null,
        players: [

        ]
      },
      home: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911193",
      line: "Dayton Flyers @ Liberty Flames (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "Dayt", name: "Dayton Flyers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LIB", name: "Liberty Flames", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920573",
      line: "Xavier Musketeers @ Marquette Golden Eagles (11:17 - 1st)",
      completed: false,
      statusText: "11:17 - 1st",
      away: {
        abbr: "Xav", name: "Xavier Musketeers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: null,
        players: [

        ]
      }
    },
      {
      id: "401924862",
      line: "Quinnipiac Bobcats 46 @ UCLA Bruins 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUIN", name: "Quinnipiac Bobcats", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 114,
        players: [
          { name: "Nikola Kusturica", min: 29, pts: 20, reb: 8, ast: 7, stl: 0, blk: 2, to: 3, tpm: 2, fgm: 8, fga: 11, ftm: 2, fta: 2, composite: 10.32, zScores: { pts: 1.849, reb: 1.778, ast: 3.118, stl: -0.761, blk: 1.871, tpm: 1.048, fgImpact: 2.332, ftImpact: 0.77, to: -1.684 } },
          { name: "Eric Dailey Jr.", min: 17, pts: 13, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: 2.08, zScores: { pts: 0.805, reb: 0.678, ast: 1.443, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 1.468, ftImpact: -1.505, to: 0.051 } },
          { name: "Xavier Booker", min: 17, pts: 9, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 5, composite: 1.82, zScores: { pts: 0.208, reb: 1.411, ast: -0.791, stl: -0.761, blk: 0.699, tpm: 0.178, fgImpact: -0.638, ftImpact: 0.594, to: 0.918 } },
          { name: "Jaylen Petty", min: 27, pts: 22, reb: 7, ast: 4, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 12, ftm: 3, fta: 3, composite: 8.91, zScores: { pts: 2.147, reb: 1.411, ast: 1.443, stl: -0.761, blk: -0.474, tpm: 3.658, fgImpact: 1.149, ftImpact: 1.154, to: -0.816 } },
          { name: "Azavier Robinson", min: 21, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.45, zScores: { pts: 0.059, reb: 0.311, ast: 0.326, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 1.354, ftImpact: 0, to: -0.816 } },
          { name: "Gunars Grinvalds", min: 6, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.388, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.865, ftImpact: 0, to: 0.051 } },
          { name: "Sergej Macura", min: 13, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.537, reb: 0.678, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.114, ftImpact: 0, to: 0.051 } },
          { name: "Brandon Williams", min: 14, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.12, zScores: { pts: -0.388, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.489, ftImpact: -0.56, to: 0.918 } },
          { name: "Joe Philon III", min: 22, pts: 10, reb: 6, ast: 6, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 3, composite: 6.22, zScores: { pts: 0.357, reb: 1.044, ast: 2.56, stl: 2.451, blk: -0.474, tpm: -0.692, fgImpact: 0.227, ftImpact: -0.175, to: 0.918 } },
          { name: "Javonte Floyd", min: 5, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -0.836, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Filip Jovic", min: 17, pts: 10, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 0.96, zScores: { pts: 0.357, reb: -0.79, ast: 0.326, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 0.978, ftImpact: -0.175, to: 0.051 } },
          { name: "Jordan Houegban", min: 4, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.687, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Markell Alston", min: 8, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: -0.687, reb: -0.79, ast: 0.885, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.057, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401909793",
      line: "Kansas Jayhawks 90 @ Ohio State Buckeyes 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 90,
        players: [
          { name: "Trey Kaufman-Renn", min: 36, pts: 11, reb: 16, ast: 8, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 6.27, zScores: { pts: 0.507, reb: 4.713, ast: 3.677, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.092, ftImpact: 0, to: -2.551 } },
          { name: "Leroy Blyden Jr.", min: 36, pts: 16, reb: 0, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 3, composite: 1.31, zScores: { pts: 1.252, reb: -1.157, ast: 0.885, stl: -0.761, blk: 0.699, tpm: 1.048, fgImpact: 0.341, ftImpact: -0.175, to: -0.816 } },
          { name: "Taylen Kinney", min: 37, pts: 14, reb: 1, ast: 11, stl: 0, blk: 3, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 4, fta: 6, composite: 9.53, zScores: { pts: 0.954, reb: -0.79, ast: 5.352, stl: -0.761, blk: 3.044, tpm: 1.048, fgImpact: 0.978, ftImpact: -0.351, to: 0.051 } },
          { name: "Tyran Stokes", min: 26, pts: 18, reb: 8, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 7, fta: 8, composite: 6.32, zScores: { pts: 1.55, reb: 1.778, ast: 1.443, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -0.467, ftImpact: 1.749, to: -0.816 } },
          { name: "Tre White", min: 37, pts: 20, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 5, fta: 5, composite: 7.73, zScores: { pts: 1.849, reb: 0.678, ast: -0.791, stl: 0.31, blk: 0.699, tpm: 1.918, fgImpact: 1.092, ftImpact: 1.924, to: 0.051 } },
          { name: "Keanu Dawes", min: 21, pts: 11, reb: 4, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 4, composite: -1.06, zScores: { pts: 0.507, reb: 0.311, ast: -0.791, stl: 1.381, blk: -0.474, tpm: 1.048, fgImpact: 0.227, ftImpact: -2.45, to: -0.816 } },
          { name: "Kohl Rosario", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Trent Perry", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 82,
        players: [
          { name: "Andrija Jelavic", min: 26, pts: 7, reb: 8, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.75, zScores: { pts: -0.09, reb: 1.778, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.922, ftImpact: 0, to: 0.918 } },
          { name: "Amare Bynum", min: 32, pts: 8, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 5, composite: -3.86, zScores: { pts: 0.059, reb: 0.311, ast: 0.326, stl: -0.761, blk: 0.699, tpm: 0.178, fgImpact: -1.332, ftImpact: -3.395, to: 0.051 } },
          { name: "Justin Pippen", min: 28, pts: 14, reb: 4, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 5, fta: 6, composite: 3.22, zScores: { pts: 0.954, reb: 0.311, ast: 2.56, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.651, ftImpact: 0.979, to: 0.051 } },
          { name: "John Mobley Jr.", min: 38, pts: 32, reb: 1, ast: 7, stl: 2, blk: 0, to: 4, tpm: 7, fgm: 10, fga: 15, ftm: 5, fta: 6, composite: 13.15, zScores: { pts: 3.638, reb: -0.79, ast: 3.118, stl: 1.381, blk: -0.474, tpm: 5.399, fgImpact: 2.446, ftImpact: 0.979, to: -2.551 } },
          { name: "Curtis Givens III", min: 11, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -0.056, ast: -0.791, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -1.502, ftImpact: 0, to: -0.816 } },
          { name: "Lee Aaliya", min: 23, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -3.06, zScores: { pts: -0.239, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.922, ftImpact: -1.89, to: 0.918 } },
          { name: "Anthony Thompson", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Josh Ojianwuna", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Jimmie Williams", min: 16, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -2.34, zScores: { pts: -0.239, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.013, ftImpact: 0.385, to: 0.051 } },
          { name: "LJ Smith", min: 14, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0, zScores: { pts: -0.09, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.114, ftImpact: 0.77, to: 0.918 } }
        ]
      }
    },
      {
      id: "401920883",
      line: "Jacksonville Dolphins 52 @ USC Trojans 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JAX", name: "Jacksonville Dolphins", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "USC", name: "USC Trojans", score: 97,
        players: [
          { name: "Adonis Ratliff", min: 15, pts: 13, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -1.04, zScores: { pts: 0.805, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: -0.9, ftImpact: 0.77, to: -0.816 } },
          { name: "Jacob Cofie", min: 27, pts: 19, reb: 7, ast: 2, stl: 1, blk: 3, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 10, zScores: { pts: 1.7, reb: 1.411, ast: 0.326, stl: 0.31, blk: 3.044, tpm: 1.048, fgImpact: 1.9, ftImpact: 0.209, to: 0.051 } },
          { name: "Darius Ratliff", min: 23, pts: 9, reb: 10, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 6.93, zScores: { pts: 0.208, reb: 2.512, ast: -0.232, stl: 0.31, blk: 1.871, tpm: 0.178, fgImpact: 0.489, ftImpact: 1.539, to: 0.051 } },
          { name: "Aaron Hunkin-Claytor", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Alijah Arenas", min: 21, pts: 14, reb: 0, ast: 2, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 5.18, zScores: { pts: 0.954, reb: -1.157, ast: 0.326, stl: 1.381, blk: 0.699, tpm: 1.918, fgImpact: -0.148, ftImpact: 1.154, to: 0.051 } },
          { name: "Christian Collins", min: 21, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -1.74, zScores: { pts: -0.537, reb: 0.311, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.502, ftImpact: 1.539, to: 0.051 } },
          { name: "Joshua Hughes", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.836, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Onyeka Joe Agu", min: 5, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 3, composite: -1.76, zScores: { pts: -0.388, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 1.154, to: 0.918 } },
          { name: "Isaac Bruns", min: 7, pts: 6, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.239, reb: -0.79, ast: -0.232, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 1.297, ftImpact: 0, to: 0.918 } },
          { name: "Jalen Cox", min: 26, pts: 8, reb: 4, ast: 4, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.64, zScores: { pts: 0.059, reb: 0.311, ast: 1.443, stl: 2.451, blk: -0.474, tpm: -0.692, fgImpact: 1.354, ftImpact: 0, to: -0.816 } },
          { name: "KJ Lewis", min: 24, pts: 5, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: 0.4, zScores: { pts: -0.388, reb: -0.056, ast: 1.443, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -1.07, ftImpact: 0.209, to: 0.051 } },
          { name: "Jadis Jones", min: 16, pts: 12, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 4, composite: 1.59, zScores: { pts: 0.656, reb: 0.678, ast: 0.885, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 2.162, ftImpact: -1.12, to: -0.816 } }
        ]
      }
    },
      {
      id: "401909735",
      line: "West Virginia Mountaineers 83 @ Wake Forest Demon Deacons 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 83,
        players: [
          { name: "Brenen Lorient", min: 29, pts: 19, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 12, ftm: 3, fta: 3, composite: 6.81, zScores: { pts: 1.7, reb: 0.678, ast: 0.885, stl: 0.31, blk: 0.699, tpm: 1.048, fgImpact: 1.149, ftImpact: 1.154, to: -0.816 } },
          { name: "Mouhamed Sylla", min: 22, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.537, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.489, ftImpact: 0, to: -0.816 } },
          { name: "Miles Sadler", min: 30, pts: 22, reb: 1, ast: 9, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 16, ftm: 7, fta: 8, composite: 5.32, zScores: { pts: 2.147, reb: -0.79, ast: 4.235, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.354, ftImpact: 1.749, to: -1.684 } },
          { name: "Seydou Traore", min: 31, pts: 11, reb: 4, ast: 0, stl: 3, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: 2.88, zScores: { pts: 0.507, reb: 0.311, ast: -0.791, stl: 2.451, blk: 0.699, tpm: 1.048, fgImpact: 0.978, ftImpact: -1.505, to: -0.816 } },
          { name: "Joson Sanon", min: 35, pts: 15, reb: 2, ast: 0, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 6.55, zScores: { pts: 1.103, reb: -0.423, ast: -0.791, stl: 2.451, blk: -0.474, tpm: 1.918, fgImpact: 1.843, ftImpact: 0, to: 0.918 } },
          { name: "Javan Buchanan", min: 21, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.537, reb: -0.79, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.865, ftImpact: 0, to: 0.918 } },
          { name: "Amadou Seini", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Martin Somerville", min: 25, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.22, zScores: { pts: -0.239, reb: -1.157, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.114, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 69,
        players: [
          { name: "Gallagher Placide", min: 25, pts: 14, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 2.96, zScores: { pts: 0.954, reb: -0.423, ast: -0.791, stl: -0.761, blk: 0.699, tpm: 1.048, fgImpact: 1.411, ftImpact: 0.77, to: 0.051 } },
          { name: "Gavin Placide", min: 36, pts: 21, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 10, fga: 12, ftm: 1, fta: 3, composite: 5.91, zScores: { pts: 1.998, reb: 1.044, ast: 0.326, stl: -0.761, blk: 1.871, tpm: -0.692, fgImpact: 3.573, ftImpact: -1.505, to: 0.051 } },
          { name: "Kevair Kennedy", min: 39, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 7, composite: 0.27, zScores: { pts: 1.103, reb: -0.056, ast: 1.443, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.284, ftImpact: 0.034, to: -1.684 } },
          { name: "Justin Ray", min: 37, pts: 8, reb: 2, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 1.22, zScores: { pts: 0.059, reb: -0.423, ast: 1.443, stl: 1.381, blk: -0.474, tpm: 1.048, fgImpact: -1.765, ftImpact: 0.77, to: -0.816 } },
          { name: "Jamari McDowell", min: 29, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: 0.059, reb: -0.056, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 0.546, ftImpact: 0, to: -2.551 } },
          { name: "Xander Pintelon", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.134, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: 0.051 } },
          { name: "Antonio Dorn", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Isaac Carr", min: 15, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.687, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.057, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401920571",
      line: "Seton Hall Pirates 69 @ Georgetown Hoyas 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 69,
        players: [
          { name: "Devin Williams", min: 18, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.69, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -0.751, ftImpact: -1.89, to: 0.051 } },
          { name: "Mihailo Petrovic", min: 10, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.74, zScores: { pts: -0.687, reb: -0.423, ast: 0.885, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: -0.56, to: 0.918 } },
          { name: "Roddie Anderson III", min: 28, pts: 8, reb: 8, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.66, zScores: { pts: 0.059, reb: 1.778, ast: 0.885, stl: 2.451, blk: -0.474, tpm: -0.692, fgImpact: 0.603, ftImpact: 0, to: 0.051 } },
          { name: "Elijah Fisher", min: 18, pts: 12, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 0.46, zScores: { pts: 0.656, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -0.205, ftImpact: 1.539, to: 0.051 } },
          { name: "Rodney Brown Jr.", min: 34, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 1.05, zScores: { pts: 0.507, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 0.17, ftImpact: 1.154, to: -0.816 } },
          { name: "Ilay Dolinski", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Terry Copeland Jr.", min: 22, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 5, fta: 6, composite: -0.85, zScores: { pts: 0.208, reb: 0.311, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.114, ftImpact: 0.979, to: -0.816 } },
          { name: "Mayar Wol", min: 17, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.388, reb: -0.423, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.114, ftImpact: 0, to: 0.051 } },
          { name: "Kareem Thomas", min: 9, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -1.127, ftImpact: 0, to: 0.918 } },
          { name: "Trey Parker", min: 22, pts: 13, reb: 5, ast: 1, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 6.82, zScores: { pts: 0.805, reb: 0.678, ast: -0.232, stl: 3.522, blk: -0.474, tpm: 0.178, fgImpact: 0.66, ftImpact: 0.77, to: 0.918 } },
          { name: "Del Jones", min: 21, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 6, fta: 6, composite: -1.61, zScores: { pts: 0.059, reb: 0.311, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.821, ftImpact: 2.309, to: -0.816 } }
        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 66,
        players: [
          { name: "Josiah Parker", min: 27, pts: 10, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 4, composite: -1.42, zScores: { pts: 0.357, reb: 1.411, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.66, ftImpact: -3.78, to: 0.918 } },
          { name: "Vince Iwuchukwu", min: 21, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 6, fta: 8, composite: -1.64, zScores: { pts: 0.059, reb: 0.311, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: 0.419, to: 0.051 } },
          { name: "Kayvaun Mulready", min: 36, pts: 10, reb: 3, ast: 0, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 3.2, zScores: { pts: 0.357, reb: -0.056, ast: -0.791, stl: 2.451, blk: 0.699, tpm: 1.048, fgImpact: -1.332, ftImpact: 0.77, to: 0.051 } },
          { name: "Elmarko Jackson", min: 37, pts: 13, reb: 8, ast: 2, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 6, composite: 2.95, zScores: { pts: 0.805, reb: 1.778, ast: 0.326, stl: 1.381, blk: 0.699, tpm: -0.692, fgImpact: 0.227, ftImpact: 0.979, to: -2.551 } },
          { name: "Jaland Lowe", min: 38, pts: 15, reb: 9, ast: 5, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 16, ftm: 4, fta: 5, composite: 2.41, zScores: { pts: 1.103, reb: 2.145, ast: 2.001, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -1.97, ftImpact: 0.594, to: -2.551 } },
          { name: "Pedro Pastre", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: 0.918 } },
          { name: "Justin Caldwell", min: 7, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.537, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.489, ftImpact: 0, to: 0.918 } },
          { name: "Caleb Williams", min: 13, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -3.06, zScores: { pts: -0.537, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.07, ftImpact: 0.77, to: 0.918 } },
          { name: "Chol Machot", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.14, zScores: { pts: -0.836, reb: -0.056, ast: -0.791, stl: -0.761, blk: 3.044, tpm: -0.692, fgImpact: 0, ftImpact: 0.77, to: -0.816 } },
          { name: "Seal Diouf", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Gabriel Landeira", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401911268",
      line: "Mercyhurst Lakers 67 @ St. Bonaventure Bonnies 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MERC", name: "Mercyhurst Lakers", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 64,
        players: [
          { name: "Ryan Kalambay", min: 18, pts: 3, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.47, zScores: { pts: -0.687, reb: -0.79, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 0.432, ftImpact: -0.56, to: 0.051 } },
          { name: "Zach Philipkoski", min: 30, pts: 7, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 1, fta: 1, composite: -0.78, zScores: { pts: -0.09, reb: -0.056, ast: 0.326, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -1.708, ftImpact: 0.385, to: 0.051 } },
          { name: "Ilia Ermakov", min: 28, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 2.67, zScores: { pts: 0.208, reb: -0.056, ast: 0.326, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -0.581, ftImpact: 0.77, to: 0.918 } },
          { name: "Taj Au-Duke", min: 22, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -2.3, zScores: { pts: 0.208, reb: -0.423, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.957, ftImpact: 0.77, to: -1.684 } },
          { name: "Ari Fulton", min: 20, pts: 5, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.51, zScores: { pts: -0.388, reb: 0.678, ast: -0.232, stl: -0.761, blk: 1.871, tpm: 0.178, fgImpact: 0.114, ftImpact: 0, to: 0.051 } },
          { name: "Cameron Blankenberg", min: 7, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.31, zScores: { pts: -0.985, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: -0.56, to: -0.816 } },
          { name: "Joe Grahovac", min: 22, pts: 10, reb: 5, ast: 3, stl: 0, blk: 5, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 7.19, zScores: { pts: 0.357, reb: 0.678, ast: 0.885, stl: -0.761, blk: 5.389, tpm: 0.178, fgImpact: 0.978, ftImpact: -0.56, to: 0.051 } },
          { name: "Mason Blackwood", min: 23, pts: 8, reb: 5, ast: 1, stl: 3, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: 2.36, zScores: { pts: 0.059, reb: 0.678, ast: -0.232, stl: 2.451, blk: 0.699, tpm: 1.048, fgImpact: -0.581, ftImpact: -0.945, to: -0.816 } },
          { name: "Ryan Heath", min: 18, pts: 10, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 1, composite: 0.73, zScores: { pts: 0.357, reb: -0.056, ast: -0.791, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 1.035, ftImpact: -0.945, to: 0.918 } },
          { name: "Akbar Waheed III", min: 12, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -3.4, zScores: { pts: -0.836, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: -0.945, to: 0.918 } }
        ]
      }
    },
      {
      id: "401909540",
      line: "Providence Friars 60 @ Syracuse Orange 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Prov", name: "Providence Friars", score: 60,
        players: [
          { name: "Arrinten Page", min: 16, pts: 3, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -2.94, zScores: { pts: -0.687, reb: 0.311, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -1.07, ftImpact: -0.56, to: 0.051 } },
          { name: "Malik Mack", min: 30, pts: 16, reb: 2, ast: 2, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 14, ftm: 5, fta: 5, composite: 2.33, zScores: { pts: 1.252, reb: -0.423, ast: 0.326, stl: 2.451, blk: -0.474, tpm: 0.178, fgImpact: -1.219, ftImpact: 1.924, to: -1.684 } },
          { name: "Devin Vanterpool", min: 36, pts: 12, reb: 8, ast: 1, stl: 3, blk: 4, to: 5, tpm: 2, fgm: 4, fga: 13, ftm: 2, fta: 5, composite: 2.78, zScores: { pts: 0.656, reb: 1.778, ast: -0.232, stl: 2.451, blk: 4.216, tpm: 1.048, fgImpact: -1.651, ftImpact: -2.065, to: -3.418 } },
          { name: "Ryan Mela", min: 19, pts: 8, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -0.18, zScores: { pts: 0.059, reb: -0.056, ast: -0.791, stl: -0.761, blk: 0.699, tpm: 0.178, fgImpact: -0.638, ftImpact: 0.209, to: 0.918 } },
          { name: "Miles Byrd", min: 28, pts: 6, reb: 4, ast: 1, stl: 4, blk: 4, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.75, zScores: { pts: -0.239, reb: 0.311, ast: -0.232, stl: 3.522, blk: 4.216, tpm: -0.692, fgImpact: -0.581, ftImpact: 0, to: -2.551 } },
          { name: "Leonardo Marangon", min: 14, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.836, reb: 0.311, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.694, ftImpact: 0, to: 0.918 } },
          { name: "Jacob Bannarbie", min: 19, pts: 7, reb: 9, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 1.68, zScores: { pts: -0.09, reb: 2.145, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 0.922, ftImpact: -0.56, to: -0.816 } },
          { name: "Elijah Saunders", min: 17, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -0.687, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.446, ftImpact: 0, to: 0.051 } },
          { name: "Gavin Hightower", min: 10, pts: 3, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.86, zScores: { pts: -0.687, reb: -0.056, ast: 0.885, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: -0.56, to: 0.051 } },
          { name: "Joe Pinion", min: 11, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.134, reb: 0.311, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -2.254, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: 80,
        players: [
          { name: "Mark Morano", min: 31, pts: 13, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.28, zScores: { pts: 0.805, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: 0.978, ftImpact: 0.77, to: -0.816 } },
          { name: "Amarri Monroe", min: 38, pts: 21, reb: 12, ast: 0, stl: 2, blk: 1, to: 2, tpm: 4, fgm: 7, fga: 15, ftm: 3, fta: 6, composite: 6.85, zScores: { pts: 1.998, reb: 3.246, ast: -0.791, stl: 1.381, blk: 0.699, tpm: 2.788, fgImpact: 0.022, ftImpact: -1.681, to: -0.816 } },
          { name: "Sadiq White Jr.", min: 12, pts: 2, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -0.836, reb: 0.678, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.057, ftImpact: 0, to: -0.816 } },
          { name: "Luke Wilson", min: 26, pts: 7, reb: 4, ast: 2, stl: 0, blk: 5, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 5, fta: 8, composite: 1.57, zScores: { pts: -0.09, reb: 0.311, ast: 0.326, stl: -0.761, blk: 5.389, tpm: -0.692, fgImpact: -0.319, ftImpact: -0.911, to: -1.684 } },
          { name: "Ryan Moesch", min: 37, pts: 29, reb: 5, ast: 5, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 17, ftm: 8, fta: 8, composite: 10.98, zScores: { pts: 3.191, reb: 0.678, ast: 2.001, stl: 1.381, blk: -0.474, tpm: 1.918, fgImpact: 0.887, ftImpact: 3.078, to: -1.684 } },
          { name: "Tasman Goodrick", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Abdramane Siby", min: 14, pts: 4, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 4, fta: 6, composite: -0.87, zScores: { pts: -0.537, reb: -0.423, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 0, ftImpact: -0.351, to: 0.918 } },
          { name: "Kiyan Anthony", min: 13, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -3.09, zScores: { pts: -0.836, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.502, ftImpact: 0.77, to: 0.918 } },
          { name: "Garwey Dual", min: 28, pts: 2, reb: 2, ast: 3, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: 0.24, zScores: { pts: -0.836, reb: -0.423, ast: 0.885, stl: 3.522, blk: 0.699, tpm: -0.692, fgImpact: -1.07, ftImpact: -1.89, to: 0.051 } }
        ]
      }
    },
      {
      id: "401922516",
      line: "Murray State Racers 99 @ Indiana State Sycamores 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mur", name: "Murray State Racers", score: 99,
        players: [
          { name: "Brigham Rogers", min: 14, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: 0.059, reb: -0.056, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 1.354, ftImpact: 0, to: 0.051 } },
          { name: "Talis Soulhac", min: 13, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.1, zScores: { pts: -1.134, reb: -0.423, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.127, ftImpact: 0, to: -0.816 } },
          { name: "Roman Domon", min: 31, pts: 31, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 12, ftm: 10, fta: 13, composite: 7.58, zScores: { pts: 3.489, reb: 0.678, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: 2.765, ftImpact: 1.013, to: -0.816 } },
          { name: "Brayden Shorter", min: 19, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.31, zScores: { pts: 0.059, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.17, ftImpact: 0, to: 0.918 } },
          { name: "Lachlan Crate", min: 14, pts: 2, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 3, composite: -2.67, zScores: { pts: -0.836, reb: -0.056, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 0.057, ftImpact: -2.835, to: 0.918 } },
          { name: "Jonas Boulefaa", min: 14, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 3, composite: -0.4, zScores: { pts: 0.208, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.922, ftImpact: -0.175, to: 0.918 } },
          { name: "Pavle Nikolic", min: 22, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 0.55, zScores: { pts: 0.805, reb: 0.678, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 2.594, ftImpact: 0, to: -1.684 } },
          { name: "Mark Padjen", min: 8, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.836, reb: 0.311, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Mathis Courbon", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.134, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: 0.918 } },
          { name: "Ben Shtolzberg", min: 17, pts: 2, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -0.836, reb: 0.678, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0.77, to: 0.051 } },
          { name: "Kaden Magwood", min: 16, pts: 12, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 1.05, zScores: { pts: 0.656, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.227, ftImpact: 0.77, to: 0.051 } },
          { name: "Christian Jones", min: 22, pts: 12, reb: 4, ast: 6, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 9.32, zScores: { pts: 0.656, reb: 0.311, ast: 2.56, stl: 1.381, blk: 0.699, tpm: 1.048, fgImpact: 0.978, ftImpact: 0.77, to: 0.918 } },
          { name: "Navon Shabazz", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 72,
        players: [
          { name: "Alessio Calamita", min: 22, pts: 2, reb: 2, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 0.85, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: 2.451, blk: 0.699, tpm: -0.692, fgImpact: -0.376, ftImpact: 0.77, to: 0.051 } },
          { name: "Jackson Cooper", min: 28, pts: 11, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 8, composite: -2.09, zScores: { pts: 0.507, reb: 0.311, ast: 1.443, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.17, ftImpact: -0.911, to: -1.684 } },
          { name: "Duce Paschal", min: 30, pts: 18, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 5.23, zScores: { pts: 1.55, reb: 0.311, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 1.9, ftImpact: 0.209, to: 0.918 } },
          { name: "Maguire Mitchell", min: 25, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: 0.059, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -1.332, ftImpact: 0, to: 0.051 } },
          { name: "Meechie White", min: 34, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 7, fta: 9, composite: 4.44, zScores: { pts: 1.7, reb: -0.423, ast: 0.885, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 1.411, ftImpact: 0.804, to: -0.816 } },
          { name: "Kade Speckman", min: 7, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -4.27, zScores: { pts: -1.134, reb: -0.423, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -0.751, ftImpact: -1.89, to: 0.918 } },
          { name: "Aleksa Vlajic", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.687, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.057, ftImpact: 0, to: 0.918 } },
          { name: "Ian Thomas", min: 15, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 2, composite: -3.79, zScores: { pts: -0.239, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 1.297, ftImpact: -1.89, to: 0.918 } },
          { name: "Martin Kaupanger", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "EJ McQuillan", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.71, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: 0.051 } },
          { name: "Chance Puryear", min: 30, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.388, reb: -0.056, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.765, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401921189",
      line: "Monmouth Hawks 59 @ Pennsylvania Quakers 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MONM", name: "Monmouth Hawks", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 73,
        players: [
          { name: "Lucas Lueth", min: 20, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0, to: -0.816 } },
          { name: "Augustus Gerhart", min: 23, pts: 5, reb: 7, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 2.9, zScores: { pts: -0.388, reb: 1.411, ast: 0.885, stl: 1.381, blk: 0.699, tpm: -0.692, fgImpact: 0.114, ftImpact: -0.56, to: 0.051 } },
          { name: "TJ Power", min: 31, pts: 15, reb: 5, ast: 2, stl: 1, blk: 1, to: 6, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 0.63, zScores: { pts: 1.103, reb: 0.678, ast: 0.326, stl: 0.31, blk: 0.699, tpm: 1.918, fgImpact: 0.227, ftImpact: -0.351, to: -4.285 } },
          { name: "Sir Mohammed", min: 28, pts: 13, reb: 4, ast: 9, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 5, fta: 8, composite: 2.36, zScores: { pts: 0.805, reb: 0.311, ast: 4.235, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.275, ftImpact: -0.911, to: 0.051 } },
          { name: "Michael Zanoni", min: 38, pts: 28, reb: 8, ast: 0, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 9, fga: 20, ftm: 4, fta: 4, composite: 10.61, zScores: { pts: 3.042, reb: 1.778, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 4.529, fgImpact: -0.24, ftImpact: 1.539, to: 0.918 } },
          { name: "Dalton Scantlebury", min: 17, pts: 3, reb: 11, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 8, composite: -2.37, zScores: { pts: -0.687, reb: 2.879, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -1.127, ftImpact: -3.571, to: 0.051 } },
          { name: "Ethan Lin", min: 6, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.687, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Isaiah Carroll", min: 25, pts: 4, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.3, zScores: { pts: -0.537, reb: 0.311, ast: -0.791, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: 0.77, to: 0.051 } },
          { name: "AJ Levine", min: 12, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.134, reb: -0.79, ast: 0.885, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: -0.816 } }
        ]
      }
    },
      {
      id: "401920068",
      line: "Rhode Island Rams 87 @ Northeastern Huskies 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "URI", name: "Rhode Island Rams", score: 87,
        players: [
          { name: "Nedas Raupelis", min: 20, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.537, reb: 0.678, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.865, ftImpact: 0, to: 0.051 } },
          { name: "Matas Deniusas", min: 25, pts: 19, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 8, fta: 12, composite: 3.07, zScores: { pts: 1.7, reb: 0.678, ast: -0.232, stl: -0.761, blk: 1.871, tpm: 0.178, fgImpact: 0.284, ftImpact: -0.702, to: 0.051 } },
          { name: "Jason Fontenet II", min: 35, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 0.96, zScores: { pts: 0.507, reb: 1.044, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.581, ftImpact: 1.539, to: -0.816 } },
          { name: "Dylan Williamson", min: 34, pts: 13, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 2.08, zScores: { pts: 0.805, reb: 0.311, ast: 1.443, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.148, ftImpact: 1.539, to: -0.816 } },
          { name: "Jahmere Tripp", min: 22, pts: 13, reb: 2, ast: 3, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 3.94, zScores: { pts: 0.805, reb: -0.423, ast: 0.885, stl: 1.381, blk: 0.699, tpm: 0.178, fgImpact: 1.411, ftImpact: -0.175, to: -0.816 } },
          { name: "Javon Perry", min: 16, pts: 2, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -0.91, zScores: { pts: -0.836, reb: -0.056, ast: -0.232, stl: -0.761, blk: 1.871, tpm: -0.692, fgImpact: 0, ftImpact: -1.12, to: 0.918 } },
          { name: "Mouhamed Sow", min: 15, pts: 9, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.65, zScores: { pts: 0.208, reb: 0.678, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.922, ftImpact: 0.77, to: 0.918 } },
          { name: "Jalen Harper", min: 27, pts: 16, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 3, fta: 4, composite: 1.48, zScores: { pts: 1.252, reb: -0.79, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 1.843, ftImpact: 0.209, to: -0.816 } },
          { name: "Jaen Chatman", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } }
        ]
      },
      home: {
        abbr: "NE", name: "Northeastern Huskies", score: 76,
        players: [

        ]
      }
    },
      {
      id: "401916301",
      line: "South Carolina Gamecocks 75 @ Maryland Terrapins 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 75,
        players: [
          { name: "Juan Fernandez", min: 31, pts: 12, reb: 3, ast: 2, stl: 0, blk: 2, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 1.68, zScores: { pts: 0.656, reb: -0.056, ast: 0.326, stl: -0.761, blk: 1.871, tpm: 0.178, fgImpact: 0.17, ftImpact: 0.979, to: -1.684 } },
          { name: "Aleksas Bieliauskas", min: 33, pts: 10, reb: 11, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 3, composite: 4.13, zScores: { pts: 0.357, reb: 2.879, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.957, ftImpact: 1.154, to: 0.918 } },
          { name: "Camden Heide", min: 25, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.687, reb: 0.311, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.694, ftImpact: 0, to: 0.918 } },
          { name: "Kory Mincy", min: 30, pts: 14, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: -1.25, zScores: { pts: 0.954, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.284, ftImpact: 0.77, to: -1.684 } },
          { name: "Marcus Johnson", min: 32, pts: 28, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 12, fga: 20, ftm: 2, fta: 3, composite: 8.47, zScores: { pts: 3.042, reb: 1.044, ast: 1.443, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 2.184, ftImpact: -0.175, to: 0.051 } },
          { name: "Jakub Necas", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.836, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0, to: 0.918 } },
          { name: "Hayden Assemian", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.134, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Grant Polk", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.502, ftImpact: 0, to: 0.918 } },
          { name: "Davion Hannah", min: 22, pts: 6, reb: 1, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.18, zScores: { pts: -0.239, reb: -0.79, ast: -0.791, stl: 1.381, blk: 1.871, tpm: -0.692, fgImpact: 0.489, ftImpact: 0.77, to: -0.816 } }
        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 66,
        players: [
          { name: "Tomislav Buljan", min: 28, pts: 4, reb: 10, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -1.06, zScores: { pts: -0.537, reb: 2.512, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -0.319, ftImpact: -1.12, to: -1.684 } },
          { name: "Baba Oladotun", min: 24, pts: 7, reb: 3, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 0.95, zScores: { pts: -0.09, reb: -0.056, ast: 0.885, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -0.262, ftImpact: 0.209, to: 0.051 } },
          { name: "Pharrel Payne", min: 28, pts: 14, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 8, fta: 10, composite: 1.14, zScores: { pts: 0.954, reb: 0.311, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.581, ftImpact: 1.188, to: 0.918 } },
          { name: "Mike McNair Jr.", min: 28, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -3.85, zScores: { pts: -0.537, reb: 0.311, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.821, ftImpact: -0.56, to: 0.051 } },
          { name: "DJ Wagner", min: 34, pts: 17, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 3.87, zScores: { pts: 1.401, reb: -0.423, ast: 0.326, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: 1.524, ftImpact: 0.77, to: -0.816 } },
          { name: "Robert Jennings II", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -0.687, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Andre Mills", min: 25, pts: 12, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: -1.1, zScores: { pts: 0.656, reb: 1.044, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.9, ftImpact: 0.209, to: -0.816 } },
          { name: "Kaden House", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Bishop Boswell", min: 19, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -0.388, reb: 0.311, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.013, ftImpact: 0, to: 0.051 } }
        ]
      }
    },
      {
      id: "401918954",
      line: "Eastern Michigan Eagles 55 @ Louisville Cardinals 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EMU", name: "Eastern Michigan Eagles", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Lou", name: "Louisville Cardinals", score: 61,
        players: [
          { name: "Flory Bidunga", min: 32, pts: 10, reb: 7, ast: 0, stl: 2, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: 4.51, zScores: { pts: 0.357, reb: 1.411, ast: -0.791, stl: 1.381, blk: 4.216, tpm: -0.692, fgImpact: -0.205, ftImpact: -0.351, to: -0.816 } },
          { name: "Obinna Ekezie Jr.", min: 12, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -4.24, zScores: { pts: -0.388, reb: 0.311, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.489, ftImpact: -0.56, to: -2.551 } },
          { name: "Adrian Wooley", min: 37, pts: 11, reb: 4, ast: 5, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 15, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: 0.507, reb: 0.311, ast: 2.001, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: -2.402, ftImpact: 0, to: -1.684 } },
          { name: "Karter Knox", min: 32, pts: 11, reb: 6, ast: 0, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 8, composite: -0.52, zScores: { pts: 0.507, reb: 1.044, ast: -0.791, stl: 0.31, blk: 1.871, tpm: 0.178, fgImpact: -0.581, ftImpact: -2.241, to: -0.816 } },
          { name: "Jackson Shelstad", min: 36, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.09, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.957, ftImpact: 0, to: 0.051 } },
          { name: "Boyuan Zhang", min: 7, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.239, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.865, ftImpact: 0, to: 0.051 } },
          { name: "Alvaro Folgueiras", min: 33, pts: 8, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: 3.16, zScores: { pts: 0.059, reb: 1.778, ast: 0.885, stl: 1.381, blk: -0.474, tpm: 1.048, fgImpact: -1.389, ftImpact: -0.175, to: 0.051 } },
          { name: "De'Shayne Montgomery", min: 11, pts: 3, reb: 2, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -1, zScores: { pts: -0.687, reb: -0.423, ast: -0.791, stl: 1.381, blk: 0.699, tpm: -0.692, fgImpact: -0.751, ftImpact: 0.209, to: 0.051 } }
        ]
      }
    },
      {
      id: "401925861",
      line: "Wright State Raiders 78 @ Temple Owls 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WRST", name: "Wright State Raiders", score: 78,
        players: [

        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: 85,
        players: [
          { name: "Mohamed Keita", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.134, reb: -0.056, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } },
          { name: "Dallis Dillard", min: 25, pts: 5, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 2.25, zScores: { pts: -0.388, reb: 0.678, ast: 1.443, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.319, ftImpact: 0.77, to: 0.051 } },
          { name: "Gavin Griffiths", min: 26, pts: 6, reb: 3, ast: 3, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 4.68, zScores: { pts: -0.239, reb: -0.056, ast: 0.885, stl: 1.381, blk: 1.871, tpm: 1.048, fgImpact: -0.262, ftImpact: 0, to: 0.051 } },
          { name: "Cam Scott", min: 36, pts: 19, reb: 4, ast: 2, stl: 3, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 4, fta: 4, composite: 8.45, zScores: { pts: 1.7, reb: 0.311, ast: 0.326, stl: 2.451, blk: 1.871, tpm: 0.178, fgImpact: 0.022, ftImpact: 1.539, to: 0.051 } },
          { name: "Derrian Ford", min: 35, pts: 20, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 15, ftm: 2, fta: 3, composite: 4.92, zScores: { pts: 1.849, reb: -0.423, ast: -0.232, stl: 2.451, blk: -0.474, tpm: 1.048, fgImpact: 0.83, ftImpact: -0.175, to: 0.051 } },
          { name: "Edwin Suarez Jr.", min: 30, pts: 16, reb: 9, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 6, fta: 8, composite: 7.4, zScores: { pts: 1.252, reb: 2.145, ast: -0.232, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: 1.411, ftImpact: 0.419, to: 0.918 } },
          { name: "Jordan Marsh", min: 21, pts: 19, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 4.38, zScores: { pts: 1.7, reb: -0.79, ast: -0.232, stl: 1.381, blk: -0.474, tpm: 1.048, fgImpact: 0.716, ftImpact: 0.979, to: 0.051 } },
          { name: "Dez White", min: 17, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.134, reb: -1.157, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401920200",
      line: "Coppin State Eagles 56 @ Saint Joseph's Hawks 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COPP", name: "Coppin State Eagles", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 72,
        players: [
          { name: "Davis Kemper", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Sean Logan", min: 25, pts: 15, reb: 9, ast: 2, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 6.98, zScores: { pts: 1.103, reb: 2.145, ast: 0.326, stl: -0.761, blk: 4.216, tpm: -0.692, fgImpact: 1.149, ftImpact: -0.56, to: 0.051 } },
          { name: "BJ Ranson", min: 30, pts: 15, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 1.02, zScores: { pts: 1.103, reb: 0.678, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -0.035, ftImpact: -0.56, to: -0.816 } },
          { name: "Khaafiq Myers", min: 19, pts: 4, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.27, zScores: { pts: -0.537, reb: -0.056, ast: 1.443, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -1.389, ftImpact: 0, to: 0.051 } },
          { name: "Jaiden Glover-Toscano", min: 27, pts: 14, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 5, fta: 6, composite: 4.23, zScores: { pts: 0.954, reb: 0.311, ast: 0.885, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -0.9, ftImpact: 0.979, to: 0.918 } },
          { name: "Keoni Sacco", min: 14, pts: 7, reb: 3, ast: 1, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 5, fta: 6, composite: 4.17, zScores: { pts: -0.09, reb: -0.056, ast: -0.232, stl: 0.31, blk: 4.216, tpm: -0.692, fgImpact: -0.319, ftImpact: 0.979, to: 0.051 } },
          { name: "Donovan Flamer", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Luis Nonfon", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Will Lange", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Mekai Johnson", min: 11, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -1.134, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Billy Rayer", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Austin Williford", min: 23, pts: 5, reb: 8, ast: 2, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 3, fta: 6, composite: 1.32, zScores: { pts: -0.388, reb: 1.778, ast: 0.326, stl: 1.381, blk: 1.871, tpm: -0.692, fgImpact: -2.197, ftImpact: -1.681, to: 0.918 } },
          { name: "Logan Carey", min: 22, pts: 7, reb: 1, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: 0.29, zScores: { pts: -0.09, reb: -0.79, ast: 0.885, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: 0.17, ftImpact: -1.89, to: 0.918 } },
          { name: "Owen Verna", min: 14, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.77, zScores: { pts: -0.388, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.694, ftImpact: 0.77, to: -0.816 } }
        ]
      }
    },
      {
      id: "401918999",
      line: "Kennesaw State Owls 90 @ South Florida Bulls 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KENN", name: "Kennesaw State Owls", score: 90,
        players: [

        ]
      },
      home: {
        abbr: "SoFL", name: "South Florida Bulls", score: 82,
        players: [
          { name: "Garrett Johnson", min: 20, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.12, zScores: { pts: -0.388, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.07, ftImpact: 0.77, to: 0.918 } },
          { name: "Zayden High", min: 25, pts: 17, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 10, ftm: 5, fta: 6, composite: 4.53, zScores: { pts: 1.401, reb: 0.678, ast: 0.885, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 1.092, ftImpact: 0.979, to: -0.816 } },
          { name: "Chris Davis Jr.", min: 35, pts: 18, reb: 5, ast: 1, stl: 2, blk: 1, to: 3, tpm: 4, fgm: 7, fga: 18, ftm: 0, fta: 2, composite: 2.18, zScores: { pts: 1.55, reb: 0.678, ast: -0.232, stl: 1.381, blk: 0.699, tpm: 2.788, fgImpact: -1.105, ftImpact: -1.89, to: -1.684 } },
          { name: "Sonny Wilson", min: 37, pts: 16, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 9, composite: -0.45, zScores: { pts: 1.252, reb: -0.056, ast: 1.443, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -0.843, ftImpact: -3.186, to: 0.051 } },
          { name: "Mike James", min: 31, pts: 12, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 2.54, zScores: { pts: 0.656, reb: -1.157, ast: -0.791, stl: 1.381, blk: -0.474, tpm: 1.048, fgImpact: -0.581, ftImpact: 1.539, to: 0.918 } },
          { name: "Tiefing Diawara", min: 15, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.836, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0, to: 0.918 } },
          { name: "Darren Moore", min: 8, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.59, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0.77, to: 0.918 } },
          { name: "Andrej Shoshkikj", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.687, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Josh Omojafo", min: 25, pts: 7, reb: 1, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 5, fta: 5, composite: 1.92, zScores: { pts: -0.09, reb: -0.79, ast: 2.001, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: 1.924, to: 0.051 } }
        ]
      }
    },
      {
      id: "401929203",
      line: "Texas Southern Tigers 55 @ Texas State Bobcats 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TXSO", name: "Texas Southern Tigers", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 102,
        players: [
          { name: "DJ Hall", min: 23, pts: 11, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 2.58, zScores: { pts: 0.507, reb: -0.056, ast: 0.326, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 0.284, ftImpact: 0.385, to: 0.918 } },
          { name: "Paul Djobet", min: 24, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: 0.656, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 1.786, ftImpact: 0, to: 0.918 } },
          { name: "Robert Fields", min: 18, pts: 6, reb: 7, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: 0.53, zScores: { pts: -0.239, reb: 1.411, ast: 0.885, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: 1.539, to: -0.816 } },
          { name: "Dimp Pernell", min: 11, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.09, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.922, ftImpact: 0, to: 0.918 } },
          { name: "Kaden Gumbs", min: 17, pts: 11, reb: 4, ast: 4, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 7.79, zScores: { pts: 0.507, reb: 0.311, ast: 1.443, stl: 2.451, blk: -0.474, tpm: 0.178, fgImpact: 0.922, ftImpact: 1.539, to: 0.918 } },
          { name: "King Sanders", min: 4, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -1.134, reb: -1.157, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "David Abisogun", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.836, reb: -0.423, ast: -0.791, stl: -0.761, blk: 1.871, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Kole Grandison", min: 9, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.537, reb: -1.157, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.865, ftImpact: 0, to: 0.918 } },
          { name: "Ronald Jessamy", min: 15, pts: 10, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 6, fta: 6, composite: 3.4, zScores: { pts: 0.357, reb: 0.311, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.489, ftImpact: 2.309, to: 0.918 } },
          { name: "KJ Younger", min: 14, pts: 13, reb: 1, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 5.31, zScores: { pts: 0.805, reb: -0.79, ast: 0.885, stl: -0.761, blk: 0.699, tpm: 1.048, fgImpact: 1.354, ftImpact: 1.154, to: 0.918 } },
          { name: "Ky Pernell", min: 12, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.45, zScores: { pts: -0.239, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -0.262, ftImpact: 0, to: 0.918 } },
          { name: "Quel'Ron House", min: 12, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.09, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.205, ftImpact: 0, to: 0.051 } },
          { name: "Mark Drone", min: 12, pts: 6, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: 0.06, zScores: { pts: -0.239, reb: -0.79, ast: 0.326, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -1.446, ftImpact: 0.209, to: 0.918 } },
          { name: "Caleb Steger", min: 15, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.21, zScores: { pts: -0.388, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.057, ftImpact: 0.77, to: 0.918 } },
          { name: "Randy Livingston Jr.", min: 4, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.836, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401917174",
      line: "Lafayette Leopards 45 @ Penn State Nittany Lions 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAF", name: "Lafayette Leopards", score: 45,
        players: [

        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 68,
        players: [
          { name: "Roko Prkacin", min: 29, pts: 9, reb: 9, ast: 2, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 3, fta: 6, composite: 2.38, zScores: { pts: 0.208, reb: 2.145, ast: 0.326, stl: 3.522, blk: 0.699, tpm: -0.692, fgImpact: -1.332, ftImpact: -1.681, to: -0.816 } },
          { name: "Brant Byers", min: 32, pts: 12, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 3, fta: 5, composite: 3.01, zScores: { pts: 0.656, reb: 1.044, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: -0.957, ftImpact: -0.736, to: 0.918 } },
          { name: "Josh Reed", min: 30, pts: 22, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 6, fta: 6, composite: 6.11, zScores: { pts: 2.147, reb: 0.678, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 1.9, ftImpact: 2.309, to: 0.051 } },
          { name: "Roberts Blums", min: 27, pts: 7, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 4, composite: -1.9, zScores: { pts: -0.09, reb: 0.311, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.389, ftImpact: -1.12, to: 0.051 } },
          { name: "Dasonte Bowen", min: 31, pts: 10, reb: 5, ast: 7, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 3, composite: 3.06, zScores: { pts: 0.357, reb: 0.678, ast: 3.118, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.581, ftImpact: 1.154, to: -1.684 } },
          { name: "Francois Wibaut", min: 11, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.01, zScores: { pts: -0.985, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: -0.56, to: 0.051 } },
          { name: "Tim Oboh", min: 11, pts: 0, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -1.134, reb: -0.056, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Thomas Allard", min: 29, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 1.39, zScores: { pts: -0.09, reb: 0.311, ast: 0.885, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 0.114, ftImpact: -0.56, to: 0.918 } }
        ]
      }
    },
      {
      id: "401912714",
      line: "Kentucky Wildcats 105 @ North Carolina Tar Heels 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KY", name: "Kentucky Wildcats", score: 105,
        players: [
          { name: "Milan Momcilovic", min: 34, pts: 11, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 3.52, zScores: { pts: 0.507, reb: 1.044, ast: 1.443, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: -1.275, ftImpact: 0, to: 0.051 } },
          { name: "Malachi Moreno", min: 27, pts: 31, reb: 13, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 11, fga: 14, ftm: 9, fta: 12, composite: 14.34, zScores: { pts: 3.489, reb: 3.613, ast: 1.443, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: 3.63, ftImpact: 0.628, to: 0.051 } },
          { name: "Alex Wilkins", min: 17, pts: 20, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 8, ftm: 3, fta: 4, composite: 5.99, zScores: { pts: 1.849, reb: -1.157, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: 2.651, ftImpact: 0.209, to: 0.918 } },
          { name: "Zoom Diallo", min: 27, pts: 10, reb: 4, ast: 4, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.59, zScores: { pts: 0.357, reb: 0.311, ast: 1.443, stl: 1.381, blk: 0.699, tpm: -0.692, fgImpact: -0.092, ftImpact: 0, to: -0.816 } },
          { name: "Kam Williams", min: 35, pts: 15, reb: 7, ast: 6, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 4, fta: 5, composite: 6.22, zScores: { pts: 1.103, reb: 1.411, ast: 2.56, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: 0.284, ftImpact: 0.594, to: -0.816 } },
          { name: "Ousmane N'Diaye", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Reece Potter", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.02, zScores: { pts: -0.836, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0.77, to: 0.918 } },
          { name: "Braydon Hawthorne", min: 13, pts: 0, reb: 0, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -1.134, reb: -1.157, ast: -0.232, stl: 1.381, blk: 0.699, tpm: -0.692, fgImpact: -1.878, ftImpact: 0, to: 0.918 } },
          { name: "Justin McBride", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Franck Kepnang", min: 11, pts: 6, reb: 1, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.239, reb: -0.79, ast: -0.791, stl: -0.761, blk: 1.871, tpm: -0.692, fgImpact: 1.297, ftImpact: 0, to: -1.684 } },
          { name: "Zyon Hawthorne", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Mason Williams", min: 27, pts: 10, reb: 5, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 2.08, zScores: { pts: 0.357, reb: 0.678, ast: 2.56, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.148, ftImpact: -0.56, to: -0.816 } },
          { name: "Jerone Morton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 74,
        players: [
          { name: "Maximo Adams", min: 30, pts: 20, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 16, ftm: 4, fta: 5, composite: 3.81, zScores: { pts: 1.849, reb: 1.778, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -0.354, ftImpact: 0.594, to: 0.918 } },
          { name: "Jarin Stevenson", min: 31, pts: 0, reb: 4, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -1.134, reb: 0.311, ast: 0.885, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: -1.684 } },
          { name: "Sayon Keita", min: 25, pts: 11, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 3, composite: -0.95, zScores: { pts: 0.507, reb: 0.678, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 1.786, ftImpact: -1.505, to: -0.816 } },
          { name: "Matt Able", min: 23, pts: 7, reb: 0, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.09, reb: -1.157, ast: 0.885, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.581, ftImpact: 0, to: -0.816 } },
          { name: "Terrence Brown", min: 34, pts: 21, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 13, ftm: 9, fta: 13, composite: 1.2, zScores: { pts: 1.998, reb: -0.423, ast: 1.443, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -0.035, ftImpact: -0.317, to: -1.684 } },
          { name: "Alex Samodurov", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Cade Bennerman", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Cameron Fens", min: 13, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.16, zScores: { pts: -0.836, reb: 0.311, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: -1.89, to: 0.918 } },
          { name: "Evan Smith", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Isaiah Denis", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.77, zScores: { pts: -0.836, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0.77, to: -0.816 } },
          { name: "Kevin Thomas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Jaydon Young", min: 22, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -0.537, reb: -1.157, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.013, ftImpact: 0, to: -0.816 } },
          { name: "Angelo Brizzi", min: 9, pts: 7, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.03, zScores: { pts: -0.09, reb: -1.157, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.114, ftImpact: 0.77, to: 0.051 } }
        ]
      }
    },
      {
      id: "401921102",
      line: "Rice Owls 81 @ Denver Pioneers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Rice", name: "Rice Owls", score: 81,
        players: [
          { name: "Eternity Eguagie", min: 23, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -5.75, zScores: { pts: -0.537, reb: -0.423, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.638, ftImpact: 0, to: -2.551 } },
          { name: "Jimmy Oladokun Jr.", min: 28, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 4, composite: -3.18, zScores: { pts: 0.059, reb: 0.311, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.546, ftImpact: -1.12, to: -0.816 } },
          { name: "Tristan Vukotic", min: 18, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: 0.208, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: 0.922, ftImpact: 0, to: 0.051 } },
          { name: "Jaxson Thompson", min: 28, pts: 20, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 2.02, zScores: { pts: 1.849, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 1.638, ftImpact: 0, to: -0.816 } },
          { name: "Carmelo Adkins", min: 30, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.26, zScores: { pts: -0.388, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.013, ftImpact: -0.56, to: 0.918 } },
          { name: "Zalan Flasar", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.836, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Alexander Leeth", min: 15, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.35, zScores: { pts: -0.836, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0.77, to: 0.051 } },
          { name: "Jarne Elouna Eyenga", min: 11, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.78, zScores: { pts: -0.687, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0.385, to: 0.051 } },
          { name: "Kaiden Myers", min: 17, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.22, zScores: { pts: 0.208, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.918, fgImpact: 0.922, ftImpact: 0, to: 0.918 } },
          { name: "Dallas Hobbs", min: 15, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -0.59, zScores: { pts: 0.208, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.17, ftImpact: -0.175, to: 0.918 } },
          { name: "Cam Carroll", min: 12, pts: 10, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 1, composite: 2.09, zScores: { pts: 0.357, reb: 0.311, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 1.354, ftImpact: -0.945, to: 0.918 } }
        ]
      },
      home: {
        abbr: "Denv", name: "Denver Pioneers", score: 83,
        players: [
          { name: "Oskar Stumer", min: 32, pts: 13, reb: 4, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 2.54, zScores: { pts: 0.805, reb: 0.311, ast: 0.885, stl: 0.31, blk: 0.699, tpm: 1.048, fgImpact: 0.978, ftImpact: -1.681, to: -0.816 } },
          { name: "Harry Bates", min: 17, pts: 4, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.537, reb: -0.056, ast: 0.326, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.865, ftImpact: 0, to: 0.051 } },
          { name: "Shaun Wysocki", min: 39, pts: 14, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 11, ftm: 0, fta: 2, composite: 2.09, zScores: { pts: 0.954, reb: -0.056, ast: 0.326, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 1.524, ftImpact: -1.89, to: 0.918 } },
          { name: "Carson Johnson", min: 39, pts: 27, reb: 2, ast: 7, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 16, ftm: 6, fta: 6, composite: 10.16, zScores: { pts: 2.893, reb: -0.423, ast: 3.118, stl: 0.31, blk: -0.474, tpm: 3.658, fgImpact: 0.454, ftImpact: 2.309, to: -1.684 } },
          { name: "Kam Martin", min: 31, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.239, reb: -0.423, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -1.389, ftImpact: 0, to: 0.918 } },
          { name: "Charlie Dimmock", min: 19, pts: 7, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.21, zScores: { pts: -0.09, reb: -0.79, ast: -0.232, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 1.297, ftImpact: -0.56, to: 0.918 } },
          { name: "Jordan Rogers", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Spencer Mahoney", min: 11, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: 0.208, reb: 0.678, ast: -0.791, stl: -0.761, blk: 0.699, tpm: 0.178, fgImpact: 0.978, ftImpact: 0, to: -0.816 } },
          { name: "CJ Hyland", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.051 } },
          { name: "Logan Threatt", min: 9, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.687, reb: -1.157, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.432, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401920207",
      line: "VCU Rams 86 @ Mississippi State Bulldogs 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VCU", name: "VCU Rams", score: 86,
        players: [
          { name: "Lazar Djokovic", min: 27, pts: 15, reb: 5, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 3.02, zScores: { pts: 1.103, reb: 0.678, ast: -0.232, stl: -0.761, blk: 1.871, tpm: -0.692, fgImpact: 0.716, ftImpact: 1.154, to: -0.816 } },
          { name: "Michael Belle", min: 34, pts: 9, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 4, composite: -0.08, zScores: { pts: 0.208, reb: 0.678, ast: -0.232, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 1.354, ftImpact: -2.45, to: 0.051 } },
          { name: "Nyk Lewis", min: 40, pts: 13, reb: 10, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: 5.15, zScores: { pts: 0.805, reb: 2.512, ast: 0.326, stl: 1.381, blk: -0.474, tpm: 0.178, fgImpact: -0.148, ftImpact: -0.351, to: 0.918 } },
          { name: "Blake Harper", min: 35, pts: 33, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 13, ftm: 17, fta: 20, composite: 10.13, zScores: { pts: 3.787, reb: 1.044, ast: 0.885, stl: -0.761, blk: -0.474, tpm: 2.788, fgImpact: -0.035, ftImpact: 3.707, to: -0.816 } },
          { name: "Brandon Jennings", min: 10, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.836, reb: -1.157, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0, to: 0.918 } },
          { name: "Torey Alston", min: 27, pts: 7, reb: 8, ast: 3, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: 2.01, zScores: { pts: -0.09, reb: 1.778, ast: 0.885, stl: -0.761, blk: 3.044, tpm: -0.692, fgImpact: 0.17, ftImpact: -1.505, to: -0.816 } },
          { name: "Jordan Tillery", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } },
          { name: "Sammy Jackson", min: 4, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.134, reb: -1.157, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } },
          { name: "Ahmad Nowell", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.08, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.127, ftImpact: 0, to: 0.051 } },
          { name: "Tyrell Ward", min: 11, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.09, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.17, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 90,
        players: [
          { name: "Thomas Bassong", min: 21, pts: 10, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 1, composite: -0.14, zScores: { pts: 0.357, reb: 0.311, ast: -0.791, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 0.66, ftImpact: -0.945, to: 0.051 } },
          { name: "Tristan Reed", min: 31, pts: 18, reb: 13, ast: 2, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 8, fga: 10, ftm: 2, fta: 2, composite: 13.72, zScores: { pts: 1.55, reb: 3.613, ast: 0.326, stl: 0.31, blk: 4.216, tpm: -0.692, fgImpact: 2.708, ftImpact: 0.77, to: 0.918 } },
          { name: "RJ Johnson", min: 29, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 4, composite: -2.33, zScores: { pts: 0.507, reb: -0.056, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -0.524, ftImpact: -2.45, to: 0.051 } },
          { name: "King Grace", min: 21, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -2.48, zScores: { pts: -0.239, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.694, ftImpact: 1.539, to: 0.051 } },
          { name: "Josh Hubbard", min: 40, pts: 34, reb: 0, ast: 1, stl: 3, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 19, ftm: 9, fta: 10, composite: 10.83, zScores: { pts: 3.937, reb: -1.157, ast: -0.232, stl: 2.451, blk: -0.474, tpm: 3.658, fgImpact: 0.943, ftImpact: 2.518, to: -0.816 } },
          { name: "Kimani Hamilton", min: 28, pts: 5, reb: 8, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.3, zScores: { pts: -0.388, reb: 1.778, ast: 0.885, stl: -0.761, blk: 0.699, tpm: 0.178, fgImpact: -1.013, ftImpact: 0, to: 0.918 } },
          { name: "ND Okafor", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.918 } },
          { name: "Tajuan Simpkins", min: 27, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 6, composite: -4.49, zScores: { pts: -0.239, reb: -0.056, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.013, ftImpact: -3.01, to: 0.918 } }
        ]
      }
    },
      {
      id: "401902286",
      line: "Georgia Tech Yellow Jackets 68 @ Butler Bulldogs 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 68,
        players: [
          { name: "Ilja Kurucs", min: 23, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: 0.059, reb: 0.678, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.978, ftImpact: 0, to: 0.051 } },
          { name: "Moustapha Diop", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.46, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: -0.816 } },
          { name: "Victor Valdes", min: 28, pts: 11, reb: 7, ast: 1, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 12, ftm: 3, fta: 3, composite: 1.23, zScores: { pts: 0.507, reb: 1.411, ast: -0.232, stl: 2.451, blk: -0.474, tpm: 1.048, fgImpact: -2.083, ftImpact: 1.154, to: -2.551 } },
          { name: "Nasir Whitlock", min: 21, pts: 10, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: -0.7, zScores: { pts: 0.357, reb: -1.157, ast: 0.326, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.957, ftImpact: 1.539, to: 0.051 } },
          { name: "Kaiden Bailey", min: 20, pts: 7, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.72, zScores: { pts: -0.09, reb: -0.79, ast: 2.001, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.332, ftImpact: 0, to: 0.918 } },
          { name: "Tylis Jordan", min: 27, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 1.25, zScores: { pts: 0.357, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.17, ftImpact: 1.154, to: 0.918 } },
          { name: "Jackson Fields", min: 28, pts: 4, reb: 10, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: 1.33, zScores: { pts: -0.537, reb: 2.512, ast: -0.232, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -1.446, ftImpact: 0.77, to: 0.051 } },
          { name: "Cole Kirouac", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Kayden Allen", min: 12, pts: 14, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 3, composite: -0.36, zScores: { pts: 0.954, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 1.843, ftImpact: -1.505, to: -0.816 } },
          { name: "Kam Craft", min: 32, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -2.78, zScores: { pts: -0.537, reb: -0.423, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.446, ftImpact: -0.56, to: 0.918 } }
        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 76,
        players: [
          { name: "Asim Djulovic", min: 35, pts: 12, reb: 8, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 3, fta: 5, composite: 1.24, zScores: { pts: 0.656, reb: 1.778, ast: 1.443, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.9, ftImpact: -0.736, to: 0.051 } },
          { name: "Samis Calderon", min: 34, pts: 7, reb: 3, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 1.67, zScores: { pts: -0.09, reb: -0.056, ast: 0.326, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: -0.262, ftImpact: 0.209, to: 0.051 } },
          { name: "Drayton Jones", min: 28, pts: 17, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 7, fta: 9, composite: 5.53, zScores: { pts: 1.401, reb: 0.678, ast: -0.232, stl: -0.761, blk: 0.699, tpm: 1.048, fgImpact: 0.978, ftImpact: 0.804, to: 0.918 } },
          { name: "Samu Adler", min: 17, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -1.134, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.878, ftImpact: 0, to: 0.051 } },
          { name: "Eduardo Klafke", min: 37, pts: 11, reb: 7, ast: 5, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 0.44, zScores: { pts: 0.507, reb: 1.411, ast: 2.001, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 0.284, ftImpact: -0.56, to: -3.418 } },
          { name: "Treyson Anderson", min: 12, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -2.79, zScores: { pts: -0.388, reb: 0.678, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.262, ftImpact: -1.89, to: 0.918 } },
          { name: "Baron Walker", min: 21, pts: 16, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 4.61, zScores: { pts: 1.252, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 2.788, fgImpact: 2.219, ftImpact: 0, to: 0.051 } },
          { name: "Jordan Ellerbee", min: 16, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -1.45, zScores: { pts: 0.059, reb: -0.423, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.262, ftImpact: 0.209, to: -0.816 } }
        ]
      }
    },
      {
      id: "401920081",
      line: "George Mason Patriots 66 @ Towson Tigers 56 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GMas", name: "George Mason Patriots", score: 66,
        players: [
          { name: "Michael Marcus Jr.", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.63, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: -1.684 } },
          { name: "Efeosa Oliogu-Elabor", min: 26, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 9, fta: 12, composite: -2.2, zScores: { pts: 0.208, reb: 0.678, ast: 0.326, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.502, ftImpact: 0.628, to: -1.684 } },
          { name: "Makhai Valentine", min: 32, pts: 10, reb: 10, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 7, fta: 7, composite: 3.39, zScores: { pts: 0.357, reb: 2.512, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.446, ftImpact: 2.694, to: 0.051 } },
          { name: "Baraka Okojie", min: 35, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 8, ftm: 4, fta: 6, composite: 1.5, zScores: { pts: 1.103, reb: -0.056, ast: 1.443, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 1.035, ftImpact: -0.351, to: -1.684 } },
          { name: "Brayden O'Connor", min: 32, pts: 15, reb: 4, ast: 3, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 2.57, zScores: { pts: 1.103, reb: 0.311, ast: 0.885, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: 0.603, ftImpact: 1.539, to: -2.551 } },
          { name: "Shane Pendergrass", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } },
          { name: "Elijah Jones", min: 16, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: -0.09, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 0.17, ftImpact: 0, to: 0.918 } },
          { name: "James Nnaji", min: 28, pts: 8, reb: 8, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 6.09, zScores: { pts: 0.059, reb: 1.778, ast: -0.791, stl: 0.31, blk: 4.216, tpm: -0.692, fgImpact: 0.489, ftImpact: 1.539, to: -0.816 } },
          { name: "Lilian Marville", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Malik Presley", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -5.92, zScores: { pts: -0.836, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: -0.945, to: 0.051 } }
        ]
      },
      home: {
        abbr: "TOW", name: "Towson Tigers", score: 56,
        players: [

        ]
      }
    },
      {
      id: "401918975",
      line: "SMU Mustangs 73 @ UNLV Rebels 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SMU", name: "SMU Mustangs", score: 73,
        players: [
          { name: "Jaden Toombs", min: 28, pts: 6, reb: 7, ast: 4, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.239, reb: 1.411, ast: 1.443, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.205, ftImpact: 0, to: -2.551 } },
          { name: "David Terrell Jr.", min: 31, pts: 12, reb: 5, ast: 6, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 6, composite: -0.25, zScores: { pts: 0.656, reb: 0.678, ast: 2.56, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 1.411, ftImpact: -3.01, to: -1.684 } },
          { name: "Rowan Brumbaugh", min: 12, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.836, reb: -0.79, ast: 0.326, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.319, ftImpact: 0, to: 0.918 } },
          { name: "Oziyah Sellers", min: 29, pts: 14, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 7, fta: 9, composite: 1.37, zScores: { pts: 0.954, reb: -0.056, ast: -0.232, stl: 0.31, blk: 0.699, tpm: 0.178, fgImpact: -1.332, ftImpact: 0.804, to: 0.051 } },
          { name: "Jakub Szumert", min: 21, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.537, reb: 1.411, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.114, ftImpact: 0, to: 0.051 } },
          { name: "Jermaine O'Neal Jr.", min: 25, pts: 15, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 9, fta: 11, composite: 3.11, zScores: { pts: 1.103, reb: 0.311, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: 0.546, ftImpact: 1.573, to: 0.051 } },
          { name: "Billy White III", min: 20, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: 0.208, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: 0.546, ftImpact: 0, to: 0.918 } },
          { name: "Johan Munch", min: 12, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.58, zScores: { pts: -0.388, reb: 0.678, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.489, ftImpact: -0.56, to: 0.918 } },
          { name: "Nic Codie", min: 19, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.239, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.17, ftImpact: 0, to: 0.051 } },
          { name: "Jacob Patrick", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: 68,
        players: [
          { name: "Tyler Harris", min: 40, pts: 16, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 17, ftm: 3, fta: 4, composite: 3.08, zScores: { pts: 1.252, reb: 1.778, ast: -0.791, stl: 0.31, blk: 0.699, tpm: 1.918, fgImpact: -2.345, ftImpact: 0.209, to: 0.051 } },
          { name: "Jeremy Foumena", min: 32, pts: 2, reb: 9, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -1.32, zScores: { pts: -0.836, reb: 2.145, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -0.319, ftImpact: -1.89, to: 0.051 } },
          { name: "Cam Miles", min: 18, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.14, zScores: { pts: 0.357, reb: -0.79, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -0.205, ftImpact: 0.77, to: 0.918 } },
          { name: "Terrance Ford Jr.", min: 38, pts: 5, reb: 3, ast: 7, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 3, composite: 0.42, zScores: { pts: -0.388, reb: -0.056, ast: 3.118, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -1.013, ftImpact: -1.505, to: 0.051 } },
          { name: "AJ Storr", min: 35, pts: 26, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 11, fga: 22, ftm: 1, fta: 2, composite: 5.76, zScores: { pts: 2.743, reb: 0.311, ast: -0.232, stl: 1.381, blk: -0.474, tpm: 1.918, fgImpact: 0.625, ftImpact: -0.56, to: 0.051 } },
          { name: "MJ Thomas", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Dontrez Williams", min: 22, pts: 9, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: -1.42, zScores: { pts: 0.208, reb: 0.311, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.013, ftImpact: 0.979, to: -0.816 } },
          { name: "Kota Suttle Jr.", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.134, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401924748",
      line: "St. Joseph's Brooklyn Bears 50 @ Yale Bulldogs 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SJBK", name: "St. Joseph's Brooklyn Bears", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "Yale", name: "Yale Bulldogs", score: 100,
        players: [
          { name: "Daniel Ogunyemi", min: 16, pts: 12, reb: 10, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 2, composite: 4.55, zScores: { pts: 0.656, reb: 2.512, ast: 0.885, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 2.162, ftImpact: 0.77, to: -1.684 } },
          { name: "Jack Sullivan", min: 14, pts: 2, reb: 6, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 4, composite: 1.25, zScores: { pts: -0.836, reb: 1.044, ast: 0.885, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: -1.127, ftImpact: -1.12, to: 0.918 } },
          { name: "Riley Fox", min: 17, pts: 17, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 2.27, zScores: { pts: 1.401, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 2.788, fgImpact: -0.035, ftImpact: -0.56, to: 0.051 } },
          { name: "Jordan Brathwaite", min: 19, pts: 17, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 5.8, zScores: { pts: 1.401, reb: -0.056, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 2.788, fgImpact: 2.219, ftImpact: -0.56, to: 0.918 } },
          { name: "Trevor Mullin", min: 21, pts: 3, reb: 3, ast: 8, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 2.8, zScores: { pts: -0.687, reb: -0.056, ast: 3.677, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.07, ftImpact: 0, to: 0.918 } },
          { name: "Connor May", min: 10, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.46, zScores: { pts: 0.059, reb: -0.056, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: 0.114, ftImpact: 0.77, to: 0.918 } },
          { name: "Brady Wooley", min: 12, pts: 3, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.18, zScores: { pts: -0.687, reb: 1.044, ast: -0.232, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: -0.56, to: 0.051 } },
          { name: "Chris Bolte", min: 12, pts: 7, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 2.41, zScores: { pts: -0.09, reb: 0.311, ast: 0.326, stl: 0.31, blk: 0.699, tpm: 0.178, fgImpact: -1.013, ftImpact: 0.77, to: 0.918 } },
          { name: "Tim Winkler", min: 12, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.75, zScores: { pts: -0.388, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.114, ftImpact: 0.385, to: 0.918 } },
          { name: "Jonas Oware", min: 11, pts: 2, reb: 7, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -0.43, zScores: { pts: -0.836, reb: 1.411, ast: -0.791, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: 0.057, ftImpact: -0.945, to: -0.816 } },
          { name: "Jack Louridas", min: 14, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: 0.208, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.148, ftImpact: 0, to: 0.918 } },
          { name: "Alvin Loving", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.687, reb: -0.423, ast: -0.232, stl: -0.761, blk: 1.871, tpm: 0.178, fgImpact: -0.694, ftImpact: 0, to: -0.816 } },
          { name: "Jacob Tsai", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 3, composite: -4.17, zScores: { pts: -0.836, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -1.127, ftImpact: -0.175, to: 0.918 } },
          { name: "Courtney Wallace", min: 18, pts: 2, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.836, reb: -0.79, ast: 2.001, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.051 } },
          { name: "Jeannot Basima", min: 9, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: 0.059, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: 1.297, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401920803",
      line: "Wisconsin Badgers 74 @ Auburn Tigers 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 74,
        players: [
          { name: "Will Garlock", min: 19, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 4, composite: -6.66, zScores: { pts: -0.687, reb: -0.79, ast: -0.791, stl: 0.31, blk: 0.699, tpm: -0.692, fgImpact: -1.446, ftImpact: -2.45, to: -0.816 } },
          { name: "Nolan Winter", min: 33, pts: 10, reb: 5, ast: 4, stl: 5, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 6.68, zScores: { pts: 0.357, reb: 0.678, ast: 1.443, stl: 4.593, blk: -0.474, tpm: 1.048, fgImpact: -0.148, ftImpact: 0, to: -0.816 } },
          { name: "Owen Foxwell", min: 30, pts: 27, reb: 3, ast: 1, stl: 4, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 13, ftm: 6, fta: 6, composite: 13.25, zScores: { pts: 2.893, reb: -0.056, ast: -0.232, stl: 3.522, blk: -0.474, tpm: 3.658, fgImpact: 1.581, ftImpact: 2.309, to: 0.051 } },
          { name: "Hayden Jones", min: 35, pts: 7, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -3.52, zScores: { pts: -0.09, reb: -0.056, ast: 0.885, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.957, ftImpact: -0.56, to: -0.816 } },
          { name: "Braeden Carrington", min: 25, pts: 3, reb: 5, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -0.06, zScores: { pts: -0.687, reb: 0.678, ast: 0.326, stl: 1.381, blk: 0.699, tpm: 0.178, fgImpact: -1.821, ftImpact: 0, to: -0.816 } },
          { name: "Victory Onuetu", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.6, zScores: { pts: -0.687, reb: -1.157, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 0.432, ftImpact: -0.56, to: 0.918 } },
          { name: "Austin Rapp", min: 15, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.33, zScores: { pts: -0.239, reb: -0.056, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.489, ftImpact: -0.56, to: 0.918 } },
          { name: "Zach Kinziger", min: 29, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 6, fta: 7, composite: 2.76, zScores: { pts: 0.656, reb: -0.056, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -0.262, ftImpact: 1.364, to: 0.918 } },
          { name: "Eian Elmer", min: 6, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -2.94, zScores: { pts: -0.687, reb: -0.056, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.319, ftImpact: -0.945, to: 0.918 } }
        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: 60,
        players: [
          { name: "Adam Olsen", min: 25, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 5, composite: -5.41, zScores: { pts: -0.537, reb: -0.79, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.319, ftImpact: -3.395, to: 0.918 } },
          { name: "Thomas Dowd", min: 31, pts: 9, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.208, reb: 1.411, ast: -0.791, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: 1.73, ftImpact: 0, to: -0.816 } },
          { name: "Narcisse Ngoy", min: 13, pts: 9, reb: 7, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 3.23, zScores: { pts: 0.208, reb: 1.411, ast: -0.791, stl: -0.761, blk: 3.044, tpm: -0.692, fgImpact: 0.546, ftImpact: 0.209, to: 0.051 } },
          { name: "Kevin Overton", min: 17, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -3.09, zScores: { pts: -0.239, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.638, ftImpact: -0.56, to: -0.816 } },
          { name: "Tahaad Pettiford", min: 19, pts: 0, reb: 1, ast: 4, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -7.01, zScores: { pts: -1.134, reb: -0.79, ast: 1.443, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -2.254, ftImpact: 0, to: -3.418 } },
          { name: "Owen Freeman", min: 17, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 1, composite: -2.67, zScores: { pts: -0.239, reb: -0.423, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: 1.297, ftImpact: -0.945, to: -0.816 } },
          { name: "Bukky Oboye", min: 18, pts: 6, reb: 2, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.35, zScores: { pts: -0.239, reb: -0.423, ast: -0.791, stl: 0.31, blk: 1.871, tpm: -0.692, fgImpact: 0.489, ftImpact: 0.77, to: 0.051 } },
          { name: "Caleb Williams", min: 16, pts: 7, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 6, composite: -4.15, zScores: { pts: -0.09, reb: -0.423, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.013, ftImpact: -3.01, to: 0.051 } },
          { name: "George Kimble III", min: 21, pts: 9, reb: 3, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -2.13, zScores: { pts: 0.208, reb: -0.056, ast: 0.326, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 1.354, ftImpact: -0.56, to: -2.551 } },
          { name: "Kolby King", min: 23, pts: 4, reb: 4, ast: 2, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.537, reb: 0.311, ast: 0.326, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: -0.638, ftImpact: 0, to: -2.551 } }
        ]
      }
    },
      {
      id: "401920407",
      line: "Virginia Tech Hokies 69 @ UCF Knights 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 69,
        players: [
          { name: "Miles Heide", min: 26, pts: 0, reb: 8, ast: 2, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: 2.65, zScores: { pts: -1.134, reb: 1.778, ast: 0.326, stl: 2.451, blk: 0.699, tpm: -0.692, fgImpact: -0.751, ftImpact: -0.945, to: 0.918 } },
          { name: "Amani Hansberry", min: 22, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -2.5, zScores: { pts: 0.208, reb: -0.056, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.957, ftImpact: 0.77, to: -1.684 } },
          { name: "Butta Johnson", min: 36, pts: 18, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 2, fta: 3, composite: 3.61, zScores: { pts: 1.55, reb: -1.157, ast: 1.443, stl: -0.761, blk: -0.474, tpm: 2.788, fgImpact: 0.341, ftImpact: -0.175, to: 0.051 } },
          { name: "Ben Hammond", min: 24, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.388, reb: -0.423, ast: -0.232, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -1.765, ftImpact: 0, to: 0.051 } },
          { name: "Isaiah Elohim", min: 31, pts: 20, reb: 3, ast: 0, stl: 1, blk: 2, to: 1, tpm: 4, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 6.85, zScores: { pts: 1.849, reb: -0.056, ast: -0.791, stl: 0.31, blk: 1.871, tpm: 2.788, fgImpact: 0.83, ftImpact: 0, to: 0.051 } },
          { name: "Sin'Cere Jones", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Kuol Atak", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Musa Sagnia", min: 7, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Jaylen Curry", min: 16, pts: 5, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.78, zScores: { pts: -0.388, reb: -0.056, ast: 2.001, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.638, ftImpact: 0, to: 0.918 } },
          { name: "Tyler Johnson", min: 29, pts: 12, reb: 7, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 1.6, zScores: { pts: 0.656, reb: 1.411, ast: -0.232, stl: 1.381, blk: -0.474, tpm: -0.692, fgImpact: 1.411, ftImpact: -0.175, to: -1.684 } }
        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 68,
        players: [
          { name: "Churchill Abass", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.15, zScores: { pts: -1.134, reb: -0.423, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.751, ftImpact: 0, to: -1.684 } },
          { name: "John Bol", min: 28, pts: 9, reb: 9, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.76, zScores: { pts: 0.208, reb: 2.145, ast: 0.326, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: 0.546, ftImpact: 0.209, to: -0.816 } },
          { name: "Arturo Dean", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -5.24, zScores: { pts: -0.537, reb: -0.79, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.489, ftImpact: 0, to: -1.684 } },
          { name: "Riley Kugel", min: 34, pts: 16, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 5.13, zScores: { pts: 1.252, reb: -0.79, ast: 2.001, stl: 0.31, blk: -0.474, tpm: 2.788, fgImpact: 1.035, ftImpact: -0.175, to: -0.816 } },
          { name: "Dior Johnson", min: 36, pts: 14, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 6, fta: 6, composite: 3.67, zScores: { pts: 0.954, reb: 1.044, ast: 1.443, stl: 0.31, blk: -0.474, tpm: -0.692, fgImpact: -1.275, ftImpact: 2.309, to: 0.051 } },
          { name: "Lewis Walker", min: 9, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.537, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: 0.77, to: 0.918 } },
          { name: "Jason Asemota", min: 21, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.388, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -1.013, ftImpact: 0, to: 0.051 } },
          { name: "Elijah Hulsewe", min: 12, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: 0.059, reb: 0.311, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 1.354, ftImpact: 0, to: 0.051 } },
          { name: "Jahda Swann", min: 14, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 5, composite: -2.36, zScores: { pts: -0.388, reb: -0.056, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.057, ftImpact: -0.736, to: 0.918 } },
          { name: "Carmelo Pacheco", min: 19, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.687, reb: -1.157, ast: -0.791, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: 0.057, ftImpact: 0, to: 0.918 } }
        ]
      }
    },
      {
      id: "401920353",
      line: "Sacramento State Hornets 88 @ Fresno State Bulldogs 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento State Hornets", score: 88,
        players: [

        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 68,
        players: [
          { name: "Bradey Henige", min: 20, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.61, zScores: { pts: -0.09, reb: 1.411, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 1.297, ftImpact: -0.56, to: 0.051 } },
          { name: "Roger Fabrega Urpina", min: 35, pts: 6, reb: 1, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 1, composite: -4.9, zScores: { pts: -0.239, reb: -0.79, ast: 0.885, stl: 0.31, blk: -0.474, tpm: 1.048, fgImpact: -2.14, ftImpact: -0.945, to: -2.551 } },
          { name: "Brian Amuneke", min: 30, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 1, fta: 1, composite: 0.95, zScores: { pts: 0.656, reb: 0.311, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 1.918, fgImpact: -0.9, ftImpact: 0.385, to: 0.051 } },
          { name: "Dragos Lungu", min: 26, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -1.3, zScores: { pts: 0.357, reb: 1.044, ast: -0.232, stl: -0.761, blk: -0.474, tpm: 0.178, fgImpact: -0.9, ftImpact: -0.56, to: 0.051 } },
          { name: "Ross Candelino", min: 34, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 14, ftm: 3, fta: 3, composite: 0.06, zScores: { pts: 0.507, reb: 1.044, ast: 0.326, stl: -0.761, blk: -0.474, tpm: 1.048, fgImpact: -2.835, ftImpact: 1.154, to: 0.051 } },
          { name: "Marko Vuckovic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Anthony Granger", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -5.04, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: -0.945, to: 0.918 } },
          { name: "Yeshua Kesse-Beda", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.134, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0, ftImpact: 0, to: 0.918 } },
          { name: "Rylan Parsley", min: 6, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 3, composite: -3.78, zScores: { pts: -0.836, reb: -1.157, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: -0.376, ftImpact: -0.175, to: 0.918 } },
          { name: "Baye Fall", min: 17, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -0.43, zScores: { pts: 0.208, reb: 0.678, ast: -0.232, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 1.354, ftImpact: -0.56, to: 0.051 } },
          { name: "KJ Perry", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.836, reb: -1.157, ast: -0.791, stl: -0.761, blk: -0.474, tpm: -0.692, fgImpact: 0.432, ftImpact: 0, to: 0.918 } },
          { name: "Quentin Rhymes", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.134, reb: -0.423, ast: -0.791, stl: -0.761, blk: 0.699, tpm: -0.692, fgImpact: -0.376, ftImpact: 0, to: 0.051 } },
          { name: "Prophet Johnson", min: 19, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: 1.76, zScores: { pts: 0.208, reb: 0.678, ast: 0.326, stl: 0.31, blk: -0.474, tpm: 0.178, fgImpact: -0.205, ftImpact: -0.175, to: 0.918 } }
        ]
      }
    },
      {
      id: "401918964",
      line: "NC State Wolfpack @ Ole Miss Rebels (12/19 - 7:00 PM EST)",
      completed: false,
      statusText: "12/19 - 7:00 PM EST",
      away: {
        abbr: "NCSU", name: "NC State Wolfpack", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921761",
      line: "Sam Houston Bearkats @ Utah Utes (12/19 - 7:00 PM EST)",
      completed: false,
      statusText: "12/19 - 7:00 PM EST",
      away: {
        abbr: "SHSU", name: "Sam Houston Bearkats", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917579",
      line: "Washington State Cougars @ Seattle U Redhawks (12/19 - 7:30 PM EST)",
      completed: false,
      statusText: "12/19 - 7:30 PM EST",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: null,
        players: [

        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920572",
      line: "Villanova Wildcats @ Creighton Bluejays (12/19 - 8:00 PM EST)",
      completed: false,
      statusText: "12/19 - 8:00 PM EST",
      away: {
        abbr: "Vill", name: "Villanova Wildcats", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917580",
      line: "Wyoming Cowboys @ Portland Pilots (12/19 - 8:00 PM EST)",
      completed: false,
      statusText: "12/19 - 8:00 PM EST",
      away: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Portl", name: "Portland Pilots", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920466",
      line: "DePaul Blue Demons @ St. John's Red Storm (12/19 - 8:30 PM EST)",
      completed: false,
      statusText: "12/19 - 8:30 PM EST",
      away: {
        abbr: "DeP", name: "DePaul Blue Demons", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: null,
        players: [

        ]
      }
    },
      {
      id: "401925870",
      line: "Utah State Aggies @ Tulsa Golden Hurricane (12/19 - 8:30 PM EST)",
      completed: false,
      statusText: "12/19 - 8:30 PM EST",
      away: {
        abbr: "UtSt", name: "Utah State Aggies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918081",
      line: "Clemson Tigers @ Cincinnati Bearcats (12/19 - 9:00 PM EST)",
      completed: false,
      statusText: "12/19 - 9:00 PM EST",
      away: {
        abbr: "Clem", name: "Clemson Tigers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917581",
      line: "Cal State Bakersfield Roadrunners @ Loyola Marymount Lions (12/19 - 9:00 PM EST)",
      completed: false,
      statusText: "12/19 - 9:00 PM EST",
      away: {
        abbr: "CSUB", name: "Cal State Bakersfield Roadrunners", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921677",
      line: "BYU Cougars @ San Diego State Aztecs (12/19 - 10:00 PM EST)",
      completed: false,
      statusText: "12/19 - 10:00 PM EST",
      away: {
        abbr: "BYU", name: "BYU Cougars", score: null,
        players: [

        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909756",
      line: "Baylor Bears @ Washington Huskies (12/19 - 10:00 PM EST)",
      completed: false,
      statusText: "12/19 - 10:00 PM EST",
      away: {
        abbr: "Baylor", name: "Baylor Bears", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Wash", name: "Washington Huskies", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
