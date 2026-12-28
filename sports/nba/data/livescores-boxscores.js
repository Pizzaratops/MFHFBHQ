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
    "2026-12-13": {
    games: [
      {
      id: "401910098",
      line: "Boston Celtics 115 @ Brooklyn Nets 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BOS", name: "Boston Celtics", score: 115,
        players: [
          { name: "Jayson Tatum", min: 38, pts: 36, reb: 6, ast: 11, stl: 1, blk: 0, to: 6, tpm: 5, fgm: 10, fga: 24, ftm: 11, fta: 13, composite: 6.54, zScores: { pts: 2.751, reb: 0.566, ast: 3.457, stl: 0.223, blk: -0.556, tpm: 2.545, fgImpact: -0.723, ftImpact: 1.4, to: -3.127 } },
          { name: "Mitchell Robinson", min: 28, pts: 7, reb: 7, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -0.1, zScores: { pts: -0.412, reb: 0.865, ast: -1.006, stl: 0.223, blk: 1.583, tpm: -0.839, fgImpact: 0.801, ftImpact: -0.923, to: -0.389 } },
          { name: "Derrick White", min: 36, pts: 22, reb: 0, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 3, fta: 3, composite: 1.97, zScores: { pts: 1.224, reb: -1.226, ast: 0.617, stl: 0.223, blk: -0.556, tpm: 1.191, fgImpact: -0.197, ftImpact: 1.082, to: -0.389 } },
          { name: "Ron Harper Jr.", min: 13, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.521, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: 0.514, fgImpact: 0.428, ftImpact: 0, to: 0.98 } },
          { name: "Jordan Walsh", min: 13, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.63, reb: -0.33, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: 0.428, ftImpact: 0, to: 0.98 } },
          { name: "Sam Hauser", min: 30, pts: 16, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 4.64, zScores: { pts: 0.57, reb: -0.33, ast: 0.211, stl: -0.81, blk: 0.514, tpm: 1.868, fgImpact: 0.91, ftImpact: 0.721, to: 0.98 } },
          { name: "Amari Williams", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.175, reb: -1.226, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0, ftImpact: 0, to: 0.296 } },
          { name: "Luka Garza", min: 17, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -0.957, reb: -0.33, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.581, ftImpact: 0, to: 0.296 } },
          { name: "Mike Conley", min: 15, pts: 6, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.521, reb: -0.927, ast: 1.023, stl: -0.81, blk: -0.556, tpm: 0.514, fgImpact: 0.11, ftImpact: 0, to: 0.296 } },
          { name: "Baylor Scheierman", min: 30, pts: 12, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.34, zScores: { pts: 0.133, reb: 0.268, ast: 0.211, stl: 0.223, blk: -0.556, tpm: 1.868, fgImpact: -0.734, ftImpact: 0, to: -1.074 } },
          { name: "Hugo Gonzalez", min: 17, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -2.42, zScores: { pts: -0.848, reb: 0.566, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.263, ftImpact: 0.361, to: 0.98 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 105,
        players: [
          { name: "Julius Randle", min: 32, pts: 26, reb: 8, ast: 4, stl: 0, blk: 0, to: 6, tpm: 2, fgm: 8, fga: 12, ftm: 8, fta: 10, composite: 1.49, zScores: { pts: 1.66, reb: 1.163, ast: 0.617, stl: -0.81, blk: -0.556, tpm: 0.514, fgImpact: 1.711, ftImpact: 0.318, to: -3.127 } },
          { name: "Trey Murphy III", min: 34, pts: 12, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: -0.27, zScores: { pts: 0.133, reb: -0.031, ast: 0.211, stl: -0.81, blk: -0.556, tpm: 0.514, fgImpact: -0.789, ftImpact: 1.442, to: -0.389 } },
          { name: "Danny Wolf", min: 32, pts: 8, reb: 6, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.303, reb: 0.566, ast: 0.617, stl: -0.81, blk: -0.556, tpm: 0.514, fgImpact: -0.471, ftImpact: 0, to: -1.074 } },
          { name: "Day'Ron Sharpe", min: 27, pts: 13, reb: 9, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 4.97, zScores: { pts: 0.243, reb: 1.462, ast: -0.601, stl: 1.256, blk: 0.514, tpm: -0.162, fgImpact: 1.283, ftImpact: 0, to: 0.98 } },
          { name: "Mikel Brown Jr.", min: 30, pts: 18, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 17, ftm: 2, fta: 2, composite: 0.56, zScores: { pts: 0.788, reb: 0.268, ast: 0.617, stl: -0.81, blk: -0.556, tpm: 1.868, fgImpact: -1.261, ftImpact: 0.721, to: -1.074 } },
          { name: "Josh Minott", min: 8, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.848, reb: -1.226, ast: -1.006, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -0.263, ftImpact: 0, to: 0.98 } },
          { name: "Noah Clowney", min: 28, pts: 9, reb: 3, ast: 2, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 1.49, zScores: { pts: -0.194, reb: -0.33, ast: -0.195, stl: 0.223, blk: 1.583, tpm: 0.514, fgImpact: -0.208, ftImpact: -0.202, to: 0.296 } },
          { name: "Tyler Bilodeau", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.67, zScores: { pts: -1.175, reb: -0.628, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.636, ftImpact: 0, to: 0.98 } },
          { name: "Chaney Johnson", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.848, reb: -0.927, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: 0.373, ftImpact: 0, to: 0.296 } },
          { name: "Jordan Poole", min: 8, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.848, reb: -0.927, ast: -0.195, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -0.263, ftImpact: 0, to: 0.98 } },
          { name: "Keon Ellis", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.65, zScores: { pts: -1.175, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.636, ftImpact: 0, to: 0.296 } },
          { name: "Egor Demin", min: 17, pts: 10, reb: 0, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.65, zScores: { pts: -0.085, reb: -1.226, ast: 0.617, stl: 0.223, blk: -0.556, tpm: 0.514, fgImpact: -0.471, ftImpact: 0.721, to: -0.389 } }
        ]
      }
    },
      {
      id: "401910099",
      line: "Toronto Raptors 110 @ Oklahoma City Thunder 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 110,
        players: [
          { name: "RJ Barrett", min: 29, pts: 16, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 6, composite: -1.73, zScores: { pts: 0.57, reb: -0.628, ast: 1.023, stl: 0.223, blk: -0.556, tpm: 0.514, fgImpact: -0.68, ftImpact: -1.124, to: -1.074 } },
          { name: "Scottie Barnes", min: 35, pts: 24, reb: 14, ast: 6, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 22, ftm: 6, fta: 7, composite: 5.4, zScores: { pts: 1.442, reb: 2.955, ast: 1.428, stl: 1.256, blk: -0.556, tpm: -0.839, fgImpact: -0.778, ftImpact: 0.88, to: -0.389 } },
          { name: "Jakob Poeltl", min: 33, pts: 14, reb: 13, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 4.05, zScores: { pts: 0.352, reb: 2.657, ast: -0.601, stl: 0.223, blk: 1.583, tpm: -0.839, fgImpact: 0.384, ftImpact: 0, to: 0.296 } },
          { name: "Immanuel Quickley", min: 33, pts: 12, reb: 5, ast: 11, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 5, fta: 5, composite: 3, zScores: { pts: 0.133, reb: 0.268, ast: 3.457, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -1.425, ftImpact: 1.803, to: 0.296 } },
          { name: "Ja'Kobe Walter", min: 36, pts: 21, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 9, ftm: 6, fta: 7, composite: 3.37, zScores: { pts: 1.115, reb: 0.566, ast: -0.601, stl: -0.81, blk: -0.556, tpm: 1.191, fgImpact: 1.283, ftImpact: 0.88, to: 0.296 } },
          { name: "Jamison Battle", min: 17, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -1.71, zScores: { pts: -0.412, reb: -0.031, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -0.844, ftImpact: 0.721, to: 0.98 } },
          { name: "Allen Graves", min: 13, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.175, reb: -0.33, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -1.272, ftImpact: 0, to: 0.98 } },
          { name: "Nate Bittle", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -6.07, zScores: { pts: -0.957, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.581, ftImpact: 0, to: -0.389 } },
          { name: "Jamal Shead", min: 20, pts: 9, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 4, fta: 4, composite: -1.2, zScores: { pts: -0.194, reb: -0.927, ast: 0.211, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -0.844, ftImpact: 1.442, to: -0.389 } },
          { name: "Alijah Martin", min: 17, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: -0.63, reb: -0.031, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: 0.428, ftImpact: 0, to: 0.98 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 116,
        players: [
          { name: "Aday Mara", min: 33, pts: 17, reb: 12, ast: 4, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 7, fta: 12, composite: 2.72, zScores: { pts: 0.679, reb: 2.358, ast: 0.617, stl: -0.81, blk: 3.723, tpm: -0.839, fgImpact: 0.592, ftImpact: -3.892, to: 0.296 } },
          { name: "Alex Caruso", min: 30, pts: 11, reb: 7, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 6, fta: 8, composite: -0.26, zScores: { pts: 0.024, reb: 0.865, ast: 0.617, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -1.162, ftImpact: -0.403, to: 0.296 } },
          { name: "Shai Gilgeous-Alexander", min: 36, pts: 32, reb: 1, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 13, fga: 19, ftm: 6, fta: 7, composite: 5.3, zScores: { pts: 2.315, reb: -0.927, ast: 0.617, stl: 1.256, blk: -0.556, tpm: -0.839, fgImpact: 2.94, ftImpact: 0.88, to: -0.389 } },
          { name: "Jared McCain", min: 30, pts: 17, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 1, fta: 1, composite: 2.46, zScores: { pts: 0.679, reb: -0.628, ast: 0.211, stl: 0.223, blk: -0.556, tpm: 1.868, fgImpact: 0.011, ftImpact: 0.361, to: 0.296 } },
          { name: "Ajay Mitchell", min: 35, pts: 14, reb: 5, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: 1.53, zScores: { pts: 0.352, reb: 0.268, ast: 0.211, stl: 1.256, blk: 0.514, tpm: -0.162, fgImpact: -0.998, ftImpact: -0.202, to: 0.296 } },
          { name: "Jaylin Williams", min: 15, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 5, composite: -3.79, zScores: { pts: -0.739, reb: 0.268, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -0.636, ftImpact: 0.159, to: -1.074 } },
          { name: "Kenrich Williams", min: 25, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -2.78, zScores: { pts: -0.521, reb: 0.566, ast: -0.195, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -1.162, ftImpact: -0.923, to: 0.98 } },
          { name: "Nique Clifford", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.175, reb: -1.226, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0, ftImpact: 0, to: 0.98 } },
          { name: "Nikola Topic", min: 9, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.739, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0.746, ftImpact: 0, to: 0.98 } },
          { name: "Bennett Stirtz", min: 24, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.12, zScores: { pts: 0.024, reb: -0.33, ast: -0.601, stl: -0.81, blk: -0.556, tpm: 1.191, fgImpact: 0.22, ftImpact: 0, to: 0.98 } }
        ]
      }
    },
      {
      id: "401910100",
      line: "Detroit Pistons 108 @ Indiana Pacers 122 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 108,
        players: [
          { name: "Duncan Robinson", min: 32, pts: 18, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 13, ftm: 7, fta: 8, composite: 0.6, zScores: { pts: 0.788, reb: -0.33, ast: -0.195, stl: 0.223, blk: -0.556, tpm: 1.191, fgImpact: -1.37, ftImpact: 1.241, to: -0.389 } },
          { name: "John Collins", min: 33, pts: 19, reb: 9, ast: 2, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 8, fga: 13, ftm: 1, fta: 2, composite: 6.28, zScores: { pts: 0.897, reb: 1.462, ast: -0.195, stl: 1.256, blk: 1.583, tpm: 0.514, fgImpact: 1.393, ftImpact: -0.923, to: 0.296 } },
          { name: "Isaiah Joe", min: 32, pts: 5, reb: 3, ast: 4, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 2, composite: -5.6, zScores: { pts: -0.63, reb: -0.33, ast: 0.617, stl: -0.81, blk: 0.514, tpm: -0.162, fgImpact: -1.162, ftImpact: -2.567, to: -1.074 } },
          { name: "Ausar Thompson", min: 30, pts: 9, reb: 8, ast: 2, stl: 0, blk: 5, to: 4, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 0.82, zScores: { pts: -0.194, reb: 1.163, ast: -0.195, stl: -0.81, blk: 4.793, tpm: -0.839, fgImpact: -0.416, ftImpact: -0.923, to: -1.758 } },
          { name: "Daniss Jenkins", min: 33, pts: 23, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 13, ftm: 6, fta: 6, composite: 5.32, zScores: { pts: 1.333, reb: -0.628, ast: 0.617, stl: 0.223, blk: -0.556, tpm: 2.545, fgImpact: 0.011, ftImpact: 2.164, to: -0.389 } },
          { name: "Tolu Smith", min: 21, pts: 6, reb: 8, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 6, composite: -0.28, zScores: { pts: -0.521, reb: 1.163, ast: 0.617, stl: -0.81, blk: 0.514, tpm: -0.839, fgImpact: -0.263, ftImpact: -1.124, to: 0.98 } },
          { name: "Ronald Holland II", min: 19, pts: 5, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -1.58, zScores: { pts: -0.63, reb: 0.268, ast: -0.195, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 0.055, ftImpact: -0.202, to: 0.296 } },
          { name: "Kevin Huerter", min: 25, pts: 10, reb: 1, ast: 2, stl: 0, blk: 2, to: 3, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.085, reb: -0.927, ast: -0.195, stl: -0.81, blk: 1.583, tpm: 0.514, fgImpact: -0.098, ftImpact: 0, to: -1.074 } },
          { name: "Ebuka Okorie", min: 15, pts: 13, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 5, composite: -1.73, zScores: { pts: 0.243, reb: -0.927, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 1.228, ftImpact: -1.485, to: 0.98 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 122,
        players: [
          { name: "Pascal Siakam", min: 30, pts: 19, reb: 5, ast: 3, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 6, fga: 17, ftm: 5, fta: 5, composite: 5.57, zScores: { pts: 0.897, reb: 0.268, ast: 0.211, stl: 1.256, blk: 1.583, tpm: 0.514, fgImpact: -1.261, ftImpact: 1.803, to: 0.296 } },
          { name: "Ivica Zubac", min: 36, pts: 28, reb: 16, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 13, fga: 20, ftm: 2, fta: 2, composite: 7.08, zScores: { pts: 1.878, reb: 3.553, ast: 0.211, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 2.622, ftImpact: 0.721, to: 0.296 } },
          { name: "Andrew Nembhard", min: 38, pts: 11, reb: 3, ast: 10, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 1.11, zScores: { pts: 0.024, reb: -0.33, ast: 3.051, stl: 0.223, blk: -0.556, tpm: 1.191, fgImpact: -0.734, ftImpact: 0, to: -1.758 } },
          { name: "Aaron Nesmith", min: 34, pts: 32, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 8, fga: 14, ftm: 10, fta: 11, composite: 9.33, zScores: { pts: 2.315, reb: 0.566, ast: 0.211, stl: -0.81, blk: -0.556, tpm: 3.222, fgImpact: 1.075, ftImpact: 2.323, to: 0.98 } },
          { name: "Braden Smith", min: 9, pts: 2, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.29, zScores: { pts: -0.957, reb: -0.33, ast: -0.601, stl: 0.223, blk: 0.514, tpm: -0.839, fgImpact: -0.318, ftImpact: 0.721, to: 0.296 } },
          { name: "Larry Nance Jr.", min: 10, pts: 0, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.175, reb: -1.226, ast: -0.195, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -0.318, ftImpact: 0, to: 0.98 } },
          { name: "Obi Toppin", min: 18, pts: 9, reb: 4, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: -0.194, reb: -0.031, ast: 0.211, stl: 2.289, blk: -0.556, tpm: -0.162, fgImpact: 0.22, ftImpact: 0, to: 0.296 } },
          { name: "Jalen Slawson", min: 14, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.63, reb: -0.628, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: 0.428, ftImpact: 0, to: 0.98 } },
          { name: "Jay Huff", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.175, reb: -1.226, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0, ftImpact: 0, to: 0.98 } },
          { name: "T.J. McConnell", min: 18, pts: 8, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -0.79, zScores: { pts: -0.303, reb: -0.33, ast: -0.195, stl: 1.256, blk: -0.556, tpm: -0.839, fgImpact: -0.153, ftImpact: 0.721, to: -0.389 } },
          { name: "Kelly Oubre Jr.", min: 31, pts: 8, reb: 4, ast: 2, stl: 2, blk: 3, to: 1, tpm: 2, fgm: 2, fga: 11, ftm: 2, fta: 2, composite: 2.8, zScores: { pts: -0.303, reb: -0.031, ast: -0.195, stl: 1.256, blk: 2.653, tpm: 0.514, fgImpact: -2.116, ftImpact: 0.721, to: 0.296 } }
        ]
      }
    },
      {
      id: "401910101",
      line: "Houston Rockets 107 @ Chicago Bulls 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 107,
        players: [
          { name: "Kevin Durant", min: 38, pts: 26, reb: 3, ast: 6, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 10, fga: 19, ftm: 5, fta: 7, composite: 3.73, zScores: { pts: 1.66, reb: -0.33, ast: 1.428, stl: 0.223, blk: 0.514, tpm: -0.162, fgImpact: 0.867, ftImpact: -0.764, to: 0.296 } },
          { name: "Jabari Smith Jr.", min: 34, pts: 9, reb: 9, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 10, ftm: 3, fta: 3, composite: -0.23, zScores: { pts: -0.194, reb: 1.462, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -1.107, ftImpact: 1.082, to: 0.296 } },
          { name: "Alperen Sengun", min: 33, pts: 18, reb: 8, ast: 11, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 2.56, zScores: { pts: 0.788, reb: 1.163, ast: 3.457, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 1.448, ftImpact: 0, to: -3.127 } },
          { name: "Fred VanVleet", min: 34, pts: 3, reb: 1, ast: 7, stl: 5, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 2.77, zScores: { pts: -0.848, reb: -0.927, ast: 1.834, stl: 4.355, blk: -0.556, tpm: -0.162, fgImpact: -1.217, ftImpact: 0, to: 0.296 } },
          { name: "Amen Thompson", min: 38, pts: 31, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 13, fga: 19, ftm: 3, fta: 3, composite: 7.69, zScores: { pts: 2.206, reb: 0.865, ast: -0.601, stl: -0.81, blk: 0.514, tpm: 0.514, fgImpact: 2.94, ftImpact: 1.082, to: 0.98 } },
          { name: "Tari Eason", min: 23, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.085, reb: -0.031, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 1.228, ftImpact: 0, to: -1.074 } },
          { name: "Clint Capela", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -1.175, reb: -1.226, ast: -1.006, stl: -0.81, blk: 1.583, tpm: -0.839, fgImpact: -0.318, ftImpact: 0, to: 0.98 } },
          { name: "Marcus Smart", min: 23, pts: 10, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -0.14, zScores: { pts: -0.085, reb: -0.33, ast: 0.211, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -0.098, ftImpact: 0.361, to: 0.296 } },
          { name: "Reed Sheppard", min: 13, pts: 0, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.175, reb: -1.226, ast: -0.195, stl: -0.81, blk: 0.514, tpm: -0.839, fgImpact: -1.59, ftImpact: 0, to: 0.98 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 115,
        players: [
          { name: "Jalen Smith", min: 24, pts: 4, reb: 10, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: -0.739, reb: 1.761, ast: 0.617, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -0.526, ftImpact: 0, to: 0.98 } },
          { name: "Isaac Okoro", min: 28, pts: 18, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 3.91, zScores: { pts: 0.788, reb: 0.865, ast: -0.195, stl: -0.81, blk: -0.556, tpm: 1.191, fgImpact: 1.974, ftImpact: 0.361, to: 0.296 } },
          { name: "Matas Buzelis", min: 37, pts: 18, reb: 8, ast: 2, stl: 0, blk: 2, to: 4, tpm: 3, fgm: 7, fga: 15, ftm: 1, fta: 1, composite: 2.39, zScores: { pts: 0.788, reb: 1.163, ast: -0.195, stl: -0.81, blk: 1.583, tpm: 1.191, fgImpact: 0.066, ftImpact: 0.361, to: -1.758 } },
          { name: "Buddy Hield", min: 18, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 0.81, zScores: { pts: 0.352, reb: -0.33, ast: -0.601, stl: -0.81, blk: -0.556, tpm: 1.868, fgImpact: 0.592, ftImpact: 0, to: 0.296 } },
          { name: "Josh Giddey", min: 26, pts: 9, reb: 3, ast: 11, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: -0.05, zScores: { pts: -0.194, reb: -0.33, ast: 3.457, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -1.107, ftImpact: 0.721, to: -1.074 } },
          { name: "Patrick Williams", min: 16, pts: 3, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.848, reb: -1.226, ast: -0.195, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: 0.055, ftImpact: 0, to: 0.296 } },
          { name: "Noa Essengue", min: 15, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.41, zScores: { pts: -0.739, reb: -0.33, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -0.581, ftImpact: 0.721, to: 0.296 } },
          { name: "Nic Claxton", min: 24, pts: 15, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 3, fta: 4, composite: 1.95, zScores: { pts: 0.461, reb: 0.268, ast: -1.006, stl: 0.223, blk: 0.514, tpm: -0.839, fgImpact: 2.237, ftImpact: -0.202, to: 0.296 } },
          { name: "Tre Jones", min: 25, pts: 11, reb: 0, ast: 5, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: -2.17, zScores: { pts: 0.024, reb: -1.226, ast: 1.023, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 0.538, ftImpact: 1.082, to: -2.443 } },
          { name: "Jordan Hawkins", min: 28, pts: 19, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 3.63, zScores: { pts: 0.897, reb: -0.927, ast: -1.006, stl: 2.289, blk: -0.556, tpm: 1.191, fgImpact: 0.757, ftImpact: 0, to: 0.98 } }
        ]
      }
    },
      {
      id: "401910102",
      line: "LA Clippers 106 @ San Antonio Spurs 111 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 106,
        players: [
          { name: "Brandon Ingram", min: 41, pts: 22, reb: 6, ast: 6, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 8, fga: 19, ftm: 5, fta: 6, composite: 1.69, zScores: { pts: 1.224, reb: 0.566, ast: 1.428, stl: -0.81, blk: 0.514, tpm: -0.162, fgImpact: -0.515, ftImpact: 0.52, to: -1.074 } },
          { name: "Derrick Jones Jr.", min: 32, pts: 16, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 8, ftm: 0, fta: 2, composite: 0.1, zScores: { pts: 0.57, reb: -0.33, ast: -1.006, stl: 0.223, blk: -0.556, tpm: 1.868, fgImpact: 1.601, ftImpact: -2.567, to: 0.296 } },
          { name: "Rui Hachimura", min: 33, pts: 14, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 3.11, zScores: { pts: 0.352, reb: 1.163, ast: -0.601, stl: 0.223, blk: 0.514, tpm: 0.514, fgImpact: 0.647, ftImpact: 0, to: 0.296 } },
          { name: "Brook Lopez", min: 27, pts: 0, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -1.175, reb: -0.628, ast: -0.195, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: -0.636, ftImpact: 0, to: 0.98 } },
          { name: "Darius Garland", min: 38, pts: 28, reb: 4, ast: 7, stl: 1, blk: 0, to: 8, tpm: 1, fgm: 12, fga: 21, ftm: 3, fta: 5, composite: -1.18, zScores: { pts: 1.878, reb: -0.031, ast: 1.834, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: 1.613, ftImpact: -1.485, to: -4.497 } },
          { name: "Isaiah Jackson", min: 25, pts: 6, reb: 6, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -1.73, zScores: { pts: -0.521, reb: 0.566, ast: -0.195, stl: 1.256, blk: -0.556, tpm: -0.839, fgImpact: 0.11, ftImpact: -1.845, to: 0.296 } },
          { name: "Kris Dunn", min: 14, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -0.739, reb: -1.226, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0.11, ftImpact: 0, to: 0.296 } },
          { name: "Max Strus", min: 24, pts: 3, reb: 9, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -3.05, zScores: { pts: -0.848, reb: 1.462, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -0.899, ftImpact: -1.283, to: -0.389 } },
          { name: "Kobe Sanders", min: 14, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.521, reb: -0.33, ast: -0.601, stl: 0.223, blk: -0.556, tpm: 0.514, fgImpact: 0.11, ftImpact: 0, to: 0.296 } },
          { name: "Keaton Wagler", min: 17, pts: 7, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -1.47, zScores: { pts: -0.412, reb: -0.628, ast: 0.211, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: -1.162, ftImpact: 0.721, to: 0.296 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 111,
        players: [
          { name: "Harrison Barnes", min: 19, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.739, reb: -0.628, ast: -0.601, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 0.11, ftImpact: 0, to: 0.296 } },
          { name: "Julian Champagnie", min: 30, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -5.07, zScores: { pts: -0.957, reb: -0.031, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -1.853, ftImpact: 0, to: 0.98 } },
          { name: "Victor Wembanyama", min: 39, pts: 46, reb: 15, ast: 8, stl: 3, blk: 3, to: 2, tpm: 2, fgm: 18, fga: 35, ftm: 8, fta: 9, composite: 17.31, zScores: { pts: 3.841, reb: 3.254, ast: 2.24, stl: 2.289, blk: 2.653, tpm: 0.514, fgImpact: 1.306, ftImpact: 1.601, to: -0.389 } },
          { name: "Devin Vassell", min: 38, pts: 12, reb: 5, ast: 1, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: 0.68, zScores: { pts: 0.133, reb: 0.268, ast: -0.601, stl: 2.289, blk: -0.556, tpm: 0.514, fgImpact: -0.416, ftImpact: -0.562, to: -0.389 } },
          { name: "Stephon Castle", min: 40, pts: 17, reb: 6, ast: 6, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 6, fga: 15, ftm: 4, fta: 8, composite: -1.79, zScores: { pts: 0.679, reb: 0.566, ast: 1.428, stl: 1.256, blk: 0.514, tpm: -0.162, fgImpact: -0.625, ftImpact: -3.691, to: -1.758 } },
          { name: "Tobias Harris", min: 15, pts: 6, reb: 4, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.1, zScores: { pts: -0.521, reb: -0.031, ast: -0.601, stl: 0.223, blk: 0.514, tpm: -0.162, fgImpact: -0.208, ftImpact: -0.923, to: -0.389 } },
          { name: "Carter Bryant", min: 31, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -3.41, zScores: { pts: -0.521, reb: 0.566, ast: -0.195, stl: 0.223, blk: -0.556, tpm: -0.162, fgImpact: 0.428, ftImpact: -3.489, to: 0.296 } },
          { name: "Luke Kornet", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.175, reb: -1.226, ast: -0.601, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0, ftImpact: 0, to: 0.98 } },
          { name: "Tarris Reed Jr.", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.175, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.318, ftImpact: 0, to: 0.98 } },
          { name: "Jordan McLaughlin", min: 15, pts: 1, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.32, zScores: { pts: -1.066, reb: -0.628, ast: 0.211, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.318, ftImpact: -0.923, to: -0.389 } },
          { name: "Ja'Kobi Gillespie", min: 24, pts: 17, reb: 1, ast: 2, stl: 5, blk: 1, to: 1, tpm: 5, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 8.87, zScores: { pts: 0.679, reb: -0.927, ast: -0.195, stl: 4.355, blk: 0.514, tpm: 2.545, fgImpact: 1.601, ftImpact: 0, to: 0.296 } }
        ]
      }
    },
      {
      id: "401910103",
      line: "New Orleans Pelicans 122 @ Sacramento Kings 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 122,
        players: [
          { name: "Michael Porter Jr.", min: 34, pts: 28, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 17, ftm: 5, fta: 7, composite: 4.04, zScores: { pts: 1.878, reb: 0.865, ast: -0.601, stl: 0.223, blk: -0.556, tpm: 1.191, fgImpact: 1.503, ftImpact: -0.764, to: 0.296 } },
          { name: "Zion Williamson", min: 35, pts: 23, reb: 3, ast: 3, stl: 0, blk: 3, to: 4, tpm: 0, fgm: 11, fga: 19, ftm: 1, fta: 2, composite: 1.1, zScores: { pts: 1.333, reb: -0.33, ast: 0.211, stl: -0.81, blk: 2.653, tpm: -0.839, fgImpact: 1.558, ftImpact: -0.923, to: -1.758 } },
          { name: "Yves Missi", min: 19, pts: 8, reb: 10, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 1.78, zScores: { pts: -0.303, reb: 1.761, ast: -0.195, stl: -0.81, blk: 1.583, tpm: -0.839, fgImpact: 0.165, ftImpact: -0.562, to: 0.98 } },
          { name: "Jalen Green", min: 26, pts: 4, reb: 3, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 1, composite: -4.12, zScores: { pts: -0.739, reb: -0.33, ast: -0.195, stl: 1.256, blk: 0.514, tpm: -0.839, fgImpact: -2.116, ftImpact: -1.283, to: -0.389 } },
          { name: "Jeremiah Fears", min: 23, pts: 12, reb: 5, ast: 4, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: 1.5, zScores: { pts: 0.133, reb: 0.268, ast: 0.617, stl: -0.81, blk: 0.514, tpm: 0.514, fgImpact: -0.789, ftImpact: 1.442, to: -0.389 } },
          { name: "Herbert Jones", min: 24, pts: 8, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -0.19, zScores: { pts: -0.303, reb: -0.33, ast: -0.601, stl: 1.256, blk: -0.556, tpm: -0.162, fgImpact: -0.153, ftImpact: 0.361, to: 0.296 } },
          { name: "Saddiq Bey", min: 16, pts: 7, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.31, zScores: { pts: -0.412, reb: -0.33, ast: -0.195, stl: -0.81, blk: -0.556, tpm: -0.162, fgImpact: -0.263, ftImpact: 1.442, to: 0.98 } },
          { name: "Trendon Watford", min: 11, pts: 5, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.63, reb: -0.33, ast: -0.601, stl: -0.81, blk: 0.514, tpm: -0.162, fgImpact: 0.428, ftImpact: 0, to: 0.296 } },
          { name: "Derik Queen", min: 28, pts: 14, reb: 10, ast: 5, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 6, fta: 8, composite: 4.17, zScores: { pts: 0.352, reb: 1.761, ast: 1.023, stl: 0.223, blk: 1.583, tpm: -0.839, fgImpact: 0.856, ftImpact: -0.403, to: -0.389 } },
          { name: "Bryce McGowens", min: 23, pts: 13, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 3, fta: 4, composite: 3.02, zScores: { pts: 0.243, reb: -0.628, ast: 0.211, stl: 2.289, blk: -0.556, tpm: 0.514, fgImpact: 0.856, ftImpact: -0.202, to: 0.296 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 110,
        players: [
          { name: "Domantas Sabonis", min: 19, pts: 6, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.521, reb: 0.865, ast: -0.601, stl: -0.81, blk: 1.583, tpm: -0.839, fgImpact: -0.153, ftImpact: 0, to: -0.389 } },
          { name: "De'Andre Hunter", min: 34, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 12, ftm: 3, fta: 4, composite: -1.66, zScores: { pts: 0.352, reb: -0.628, ast: -0.601, stl: 0.223, blk: -0.556, tpm: 1.191, fgImpact: -1.052, ftImpact: -0.202, to: -0.389 } },
          { name: "Leaky Black", min: 19, pts: 1, reb: 4, ast: 4, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -0.69, zScores: { pts: -1.066, reb: -0.031, ast: 0.617, stl: -0.81, blk: 2.653, tpm: -0.839, fgImpact: -1.272, ftImpact: -0.923, to: 0.98 } },
          { name: "Zach LaVine", min: 32, pts: 20, reb: 8, ast: 3, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 5, fta: 7, composite: 3.49, zScores: { pts: 1.006, reb: 1.163, ast: 0.211, stl: 0.223, blk: 0.514, tpm: 1.191, fgImpact: 0.329, ftImpact: -0.764, to: -0.389 } },
          { name: "Darius Acuff Jr.", min: 38, pts: 36, reb: 5, ast: 5, stl: 2, blk: 0, to: 3, tpm: 7, fgm: 11, fga: 23, ftm: 7, fta: 8, composite: 9.09, zScores: { pts: 2.751, reb: 0.268, ast: 1.023, stl: 1.256, blk: -0.556, tpm: 3.899, fgImpact: 0.286, ftImpact: 1.241, to: -1.074 } },
          { name: "Precious Achiuwa", min: 25, pts: 8, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -3.36, zScores: { pts: -0.303, reb: 0.566, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -1.425, ftImpact: 0.721, to: 0.296 } },
          { name: "Dylan Cardwell", min: 5, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.957, reb: -1.226, ast: -1.006, stl: 0.223, blk: -0.556, tpm: -0.839, fgImpact: 0.373, ftImpact: 0, to: 0.296 } },
          { name: "Maxime Raynaud", min: 24, pts: 16, reb: 6, ast: 5, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 4.63, zScores: { pts: 0.57, reb: 0.566, ast: 1.023, stl: -0.81, blk: 0.514, tpm: 0.514, fgImpact: 1.919, ftImpact: 0.721, to: -0.389 } },
          { name: "Gabe Vincent", min: 15, pts: 0, reb: 4, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.175, reb: -0.031, ast: -0.601, stl: -0.81, blk: 0.514, tpm: -0.839, fgImpact: -0.636, ftImpact: 0, to: -1.074 } },
          { name: "Malik Monk", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.95, zScores: { pts: -1.175, reb: -1.226, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: -0.636, ftImpact: 0, to: 0.296 } },
          { name: "Daeqwon Plowden", min: 2, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: -3.62, zScores: { pts: -0.63, reb: -0.927, ast: -1.006, stl: -0.81, blk: -0.556, tpm: -0.839, fgImpact: 0.373, ftImpact: -0.202, to: 0.98 } },
          { name: "Emanuel Sharp", min: 19, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.957, reb: -0.927, ast: -0.601, stl: 0.223, blk: 0.514, tpm: -0.839, fgImpact: -0.581, ftImpact: 0, to: 0.296 } }
        ]
      }
    }
    ]
  },
    "2026-12-14": {
    games: [
      {
      id: "401910104",
      line: "Toronto Raptors 99 @ Charlotte Hornets 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 99,
        players: [
          { name: "Jamison Battle", min: 30, pts: 15, reb: 11, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 4.21, zScores: { pts: 0.532, reb: 2.147, ast: -0.159, stl: 1.516, blk: -0.556, tpm: 0.462, fgImpact: 0.503, ftImpact: -0.445, to: 0.213 } },
          { name: "Scottie Barnes", min: 36, pts: 29, reb: 6, ast: 6, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 10, fga: 20, ftm: 9, fta: 12, composite: 3.71, zScores: { pts: 2.133, reb: 0.691, ast: 1.479, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 0.328, ftImpact: -1.335, to: 0.213 } },
          { name: "Jakob Poeltl", min: 29, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 2, composite: -4.69, zScores: { pts: -0.039, reb: -0.765, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 1.18, ftImpact: -2.57, to: -0.489 } },
          { name: "Immanuel Quickley", min: 32, pts: 17, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 15, ftm: 9, fta: 11, composite: -3.99, zScores: { pts: 0.761, reb: 0.4, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -2.241, ftImpact: -0.05, to: -0.489 } },
          { name: "Ja'Kobe Walter", min: 30, pts: 2, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 2, composite: -2.05, zScores: { pts: -0.954, reb: -0.183, ast: -0.159, stl: 1.516, blk: -0.556, tpm: -0.812, fgImpact: -2.372, ftImpact: 0.56, to: 0.915 } },
          { name: "Kyle Anderson", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -0.954, reb: -0.765, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0, to: 0.915 } },
          { name: "Allen Graves", min: 15, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: -1.34, zScores: { pts: -0.382, reb: -0.474, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.033, ftImpact: 1.12, to: 0.915 } },
          { name: "Nate Bittle", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.84, reb: -1.056, ast: -0.569, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: -0.306, ftImpact: 0, to: 0.213 } },
          { name: "Malachi Smith", min: 15, pts: 8, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.71, zScores: { pts: -0.268, reb: -0.474, ast: -0.569, stl: 0.338, blk: 0.677, tpm: 0.462, fgImpact: 0.066, ftImpact: 0.56, to: 0.915 } },
          { name: "Jamal Shead", min: 18, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -0.84, reb: -1.056, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.645, ftImpact: 0, to: 0.213 } },
          { name: "Jaden Bradley", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.213 } },
          { name: "Alijah Martin", min: 16, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.84, reb: -0.183, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -0.306, ftImpact: 0, to: -0.489 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 110,
        players: [
          { name: "Moussa Diabate", min: 26, pts: 10, reb: 16, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 3.81, zScores: { pts: -0.039, reb: 3.603, ast: -0.159, stl: -0.84, blk: 1.911, tpm: -0.812, fgImpact: 0.098, ftImpact: -0.165, to: 0.213 } },
          { name: "Brandon Miller", min: 33, pts: 23, reb: 4, ast: 4, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 10, fga: 20, ftm: 1, fta: 1, composite: 4.29, zScores: { pts: 1.447, reb: 0.109, ast: 0.66, stl: 1.516, blk: 0.677, tpm: 0.462, fgImpact: 0.328, ftImpact: 0.28, to: -1.191 } },
          { name: "Naz Reid", min: 33, pts: 4, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.725, reb: 1.565, ast: 0.25, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -1.29, ftImpact: 0, to: -0.489 } },
          { name: "Grayson Allen", min: 29, pts: 16, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: 0.647, reb: -1.056, ast: -0.159, stl: -0.84, blk: -0.556, tpm: 1.737, fgImpact: 1.213, ftImpact: 0, to: 0.915 } },
          { name: "Coby White", min: 30, pts: 21, reb: 2, ast: 6, stl: 2, blk: 0, to: 7, tpm: 1, fgm: 4, fga: 12, ftm: 12, fta: 12, composite: 1.15, zScores: { pts: 1.218, reb: -0.474, ast: 1.479, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: -1.224, ftImpact: 3.361, to: -3.997 } },
          { name: "Grant Williams", min: 22, pts: 8, reb: 0, ast: 0, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.268, reb: -1.056, ast: -0.979, stl: 0.338, blk: 1.911, tpm: 0.462, fgImpact: 0.437, ftImpact: 0, to: 0.213 } },
          { name: "Tidjane Salaun", min: 15, pts: 9, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: -0.154, reb: -0.474, ast: -0.979, stl: -0.84, blk: 0.677, tpm: 1.1, fgImpact: 0.776, ftImpact: 0, to: 0.915 } },
          { name: "Ryan Kalkbrenner", min: 18, pts: 5, reb: 3, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 0.37, zScores: { pts: -0.611, reb: -0.183, ast: 0.25, stl: -0.84, blk: 1.911, tpm: -0.812, fgImpact: 0.743, ftImpact: -1.005, to: 0.915 } },
          { name: "Dennis Schroder", min: 12, pts: 2, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.954, reb: -0.474, ast: 0.66, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.645, ftImpact: 0, to: 0.915 } },
          { name: "Sion James", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.183, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Christian Anderson", min: 16, pts: 12, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.8, zScores: { pts: 0.189, reb: -0.183, ast: -0.159, stl: 1.516, blk: 0.677, tpm: 1.737, fgImpact: 0.809, ftImpact: 0, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910105",
      line: "Brooklyn Nets 108 @ Detroit Pistons 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 108,
        players: [
          { name: "Julius Randle", min: 35, pts: 25, reb: 11, ast: 1, stl: 0, blk: 0, to: 6, tpm: 3, fgm: 9, fga: 21, ftm: 4, fta: 5, composite: -1.22, zScores: { pts: 1.676, reb: 2.147, ast: -0.569, stl: -0.84, blk: -0.556, tpm: 1.1, fgImpact: -0.722, ftImpact: -0.165, to: -3.296 } },
          { name: "Noah Clowney", min: 38, pts: 21, reb: 4, ast: 1, stl: 1, blk: 2, to: 0, tpm: 2, fgm: 6, fga: 13, ftm: 7, fta: 7, composite: 6.2, zScores: { pts: 1.218, reb: 0.109, ast: -0.569, stl: 0.338, blk: 1.911, tpm: 0.462, fgImpact: -0.142, ftImpact: 1.961, to: 0.915 } },
          { name: "Danny Wolf", min: 15, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.183, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: -0.489 } },
          { name: "Day'Ron Sharpe", min: 27, pts: 5, reb: 8, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 5, fta: 6, composite: 1.73, zScores: { pts: -0.611, reb: 1.273, ast: 0.66, stl: 0.338, blk: 1.911, tpm: -0.812, fgImpact: -1.355, ftImpact: 0.115, to: 0.213 } },
          { name: "Mikel Brown Jr.", min: 31, pts: 22, reb: 2, ast: 8, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 16, ftm: 3, fta: 3, composite: 7.23, zScores: { pts: 1.333, reb: -0.474, ast: 2.298, stl: 1.516, blk: -0.556, tpm: 1.1, fgImpact: 0.262, ftImpact: 0.84, to: 0.915 } },
          { name: "Grant Nelson", min: 21, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: -0.497, reb: -0.474, ast: -0.979, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: 1.115, ftImpact: 0, to: 0.915 } },
          { name: "Chaney Johnson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Jordan Poole", min: 23, pts: 10, reb: 1, ast: 2, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 1, composite: -2.59, zScores: { pts: -0.039, reb: -0.765, ast: -0.159, stl: 1.516, blk: -0.556, tpm: 0.462, fgImpact: 0.131, ftImpact: -1.285, to: -1.892 } },
          { name: "Keon Ellis", min: 23, pts: 0, reb: 2, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -1.183, reb: -0.474, ast: -0.159, stl: 2.693, blk: -0.556, tpm: -0.812, fgImpact: -1.355, ftImpact: 0, to: 0.915 } },
          { name: "Egor Demin", min: 27, pts: 19, reb: 4, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 9, fta: 9, composite: 4.65, zScores: { pts: 0.99, reb: 0.109, ast: 0.25, stl: 0.338, blk: 0.677, tpm: 0.462, fgImpact: -0.208, ftImpact: 2.521, to: -0.489 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 106,
        players: [
          { name: "Duncan Robinson", min: 32, pts: 10, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: -0.61, zScores: { pts: -0.039, reb: -0.183, ast: -0.159, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: -0.241, ftImpact: 0.84, to: -0.489 } },
          { name: "John Collins", min: 18, pts: 8, reb: 1, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 4, composite: -6.99, zScores: { pts: -0.268, reb: -0.765, ast: -0.159, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: -0.918, ftImpact: -2.01, to: -1.892 } },
          { name: "Isaiah Joe", min: 35, pts: 15, reb: 4, ast: 7, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 4.67, zScores: { pts: 0.532, reb: 0.109, ast: 1.889, stl: 1.516, blk: -0.556, tpm: 1.1, fgImpact: -0.547, ftImpact: 1.12, to: -0.489 } },
          { name: "Ausar Thompson", min: 32, pts: 12, reb: 9, ast: 6, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 4.82, zScores: { pts: 0.189, reb: 1.565, ast: 1.479, stl: 1.516, blk: 0.677, tpm: -0.812, fgImpact: 0.841, ftImpact: 0.56, to: -1.191 } },
          { name: "Daniss Jenkins", min: 35, pts: 21, reb: 2, ast: 3, stl: 0, blk: 0, to: 4, tpm: 5, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: 1.218, reb: -0.474, ast: 0.25, stl: -0.84, blk: -0.556, tpm: 2.375, fgImpact: 0.94, ftImpact: 0, to: -1.892 } },
          { name: "Tolu Smith", min: 25, pts: 4, reb: 9, ast: 3, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.26, zScores: { pts: -0.725, reb: 1.565, ast: 0.25, stl: -0.84, blk: 1.911, tpm: -0.812, fgImpact: 0.404, ftImpact: 0, to: -0.489 } },
          { name: "Ronald Holland II", min: 16, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: -1.1, zScores: { pts: -0.154, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.776, ftImpact: -0.445, to: 0.915 } },
          { name: "Isaac Jones", min: 5, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -3.53, zScores: { pts: -0.725, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.372, ftImpact: 0.56, to: 0.213 } },
          { name: "Kevin Huerter", min: 19, pts: 8, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.94, zScores: { pts: -0.268, reb: -0.765, ast: 0.25, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.098, ftImpact: 0.56, to: 0.213 } },
          { name: "Chaz Lanier", min: 10, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.611, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.404, ftImpact: 0, to: 0.213 } },
          { name: "Ebuka Okorie", min: 15, pts: 10, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -1.5, zScores: { pts: -0.039, reb: -1.056, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.131, ftImpact: 0.56, to: 0.915 } }
        ]
      }
    },
      {
      id: "401910106",
      line: "Philadelphia 76ers 101 @ Orlando Magic 133 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 101,
        players: [
          { name: "LeBron James", min: 29, pts: 14, reb: 1, ast: 6, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 3.29, zScores: { pts: 0.418, reb: -0.765, ast: 1.479, stl: 2.693, blk: 0.677, tpm: 0.462, fgImpact: -0.481, ftImpact: 0, to: -1.191 } },
          { name: "Joel Embiid", min: 29, pts: 26, reb: 9, ast: 4, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 8, fga: 14, ftm: 10, fta: 10, composite: 6.07, zScores: { pts: 1.79, reb: 1.565, ast: 0.66, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 0.94, ftImpact: 2.801, to: -1.892 } },
          { name: "Kentavious Caldwell-Pope", min: 25, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.41, zScores: { pts: -0.497, reb: -0.474, ast: -0.569, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.612, ftImpact: 0.56, to: 0.213 } },
          { name: "Tyrese Maxey", min: 31, pts: 15, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 1.52, zScores: { pts: 0.532, reb: -0.183, ast: -0.159, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: 0.197, ftImpact: 0.56, to: 0.915 } },
          { name: "VJ Edgecombe", min: 34, pts: 5, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.611, reb: -0.183, ast: 0.66, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -1.629, ftImpact: 0, to: -0.489 } },
          { name: "Jabari Walker", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.84, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.033, ftImpact: 0, to: 0.915 } },
          { name: "Justin Edwards", min: 12, pts: 6, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: -0.497, reb: -1.056, ast: -0.569, stl: 0.338, blk: 0.677, tpm: 0.462, fgImpact: 0.404, ftImpact: 0, to: 0.915 } },
          { name: "Dominick Barlow", min: 14, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.37, zScores: { pts: -0.497, reb: -0.474, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: 0.066, ftImpact: -1.005, to: 0.915 } },
          { name: "Tacko Fall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Adem Bona", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.954, reb: -0.183, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.306, ftImpact: 0, to: 0.915 } },
          { name: "Anfernee Simons", min: 20, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.268, reb: -0.765, ast: -0.569, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: -0.241, ftImpact: 0, to: 0.915 } },
          { name: "Caleb Love", min: 9, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -3.45, zScores: { pts: -0.84, reb: -1.056, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0.28, to: 0.915 } },
          { name: "Labaron Philon Jr.", min: 14, pts: 7, reb: 0, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -2.85, zScores: { pts: -0.382, reb: -1.056, ast: -0.159, stl: 1.516, blk: -0.556, tpm: -0.812, fgImpact: 0.098, ftImpact: -1.005, to: -0.489 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 133,
        players: [
          { name: "Tristan da Silva", min: 33, pts: 17, reb: 5, ast: 5, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 0.8, zScores: { pts: 0.761, reb: 0.4, ast: 1.069, stl: -0.84, blk: -0.556, tpm: 1.1, fgImpact: 0.197, ftImpact: 0.56, to: -1.892 } },
          { name: "Wendell Carter Jr.", min: 26, pts: 7, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.382, reb: 0.982, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.579, ftImpact: 0, to: -0.489 } },
          { name: "Goga Bitadze", min: 28, pts: 16, reb: 7, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 2, composite: 5.05, zScores: { pts: 0.647, reb: 0.982, ast: 0.66, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: 2.262, ftImpact: 0.56, to: 0.915 } },
          { name: "Desmond Bane", min: 28, pts: 18, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 4.68, zScores: { pts: 0.875, reb: -0.183, ast: 0.66, stl: 1.516, blk: -0.556, tpm: 1.737, fgImpact: -0.142, ftImpact: 0.56, to: 0.213 } },
          { name: "Jalen Suggs", min: 31, pts: 26, reb: 10, ast: 7, stl: 3, blk: 1, to: 4, tpm: 3, fgm: 10, fga: 17, ftm: 3, fta: 5, composite: 7.73, zScores: { pts: 1.79, reb: 1.856, ast: 1.889, stl: 2.693, blk: 0.677, tpm: 1.1, fgImpact: 1.344, ftImpact: -1.73, to: -1.892 } },
          { name: "Jamal Cain", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.84, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.033, ftImpact: 0, to: 0.915 } },
          { name: "Nikola Vucevic", min: 13, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.86, zScores: { pts: -0.725, reb: 0.4, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.645, ftImpact: 0.56, to: 0.915 } },
          { name: "Colin Castleton", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.56, zScores: { pts: -1.183, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.915 } },
          { name: "Jevon Carter", min: 12, pts: 2, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.954, reb: -0.765, ast: 0.25, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0, to: 0.213 } },
          { name: "Kevin Porter Jr.", min: 21, pts: 10, reb: 5, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: -0.039, reb: 0.4, ast: -0.979, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.098, ftImpact: 0.56, to: -1.191 } },
          { name: "Alex Morales", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.183, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Anthony Black", min: 31, pts: 26, reb: 3, ast: 8, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 13, ftm: 1, fta: 2, composite: 7.27, zScores: { pts: 1.79, reb: -0.183, ast: 2.298, stl: 0.338, blk: -0.556, tpm: 2.375, fgImpact: 2.699, ftImpact: -1.005, to: -0.489 } },
          { name: "Jase Richardson", min: 4, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.725, reb: -1.056, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.404, ftImpact: 0, to: 0.915 } }
        ]
      }
    },
      {
      id: "401910107",
      line: "Washington Wizards 103 @ Boston Celtics 134 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 103,
        players: [
          { name: "Anthony Davis", min: 33, pts: 25, reb: 13, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 15, ftm: 11, fta: 11, composite: 4.81, zScores: { pts: 1.676, reb: 2.73, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.11, ftImpact: 3.081, to: 0.213 } },
          { name: "AJ Dybantsa", min: 34, pts: 15, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 17, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: 0.532, reb: 0.109, ast: 0.66, stl: 0.338, blk: -0.556, tpm: 1.1, fgImpact: -2.208, ftImpact: 0.56, to: -0.489 } },
          { name: "Kyshawn George", min: 31, pts: 5, reb: 9, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.23, zScores: { pts: -0.611, reb: 1.565, ast: 0.66, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.612, ftImpact: -1.005, to: -1.191 } },
          { name: "Alex Sarr", min: 31, pts: 17, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 5.04, zScores: { pts: 0.761, reb: 0.109, ast: -0.159, stl: -0.84, blk: 1.911, tpm: 1.1, fgImpact: 1.246, ftImpact: 0, to: 0.915 } },
          { name: "Trae Young", min: 31, pts: 17, reb: 3, ast: 6, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 2.01, zScores: { pts: 0.761, reb: -0.183, ast: 1.479, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: 0.535, ftImpact: 0.84, to: -0.489 } },
          { name: "Khris Middleton", min: 5, pts: 1, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 3, composite: -5.85, zScores: { pts: -1.068, reb: -1.056, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: -2.29, to: 0.915 } },
          { name: "Felix Okpara", min: 3, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.725, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.743, ftImpact: 0, to: 0.915 } },
          { name: "John Ukomadu", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.11, zScores: { pts: -1.068, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: -1.005, to: 0.915 } },
          { name: "Tre Mann", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.183, reb: -0.765, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Bub Carrington", min: 17, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.56, zScores: { pts: -0.611, reb: -1.056, ast: -0.979, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: -0.645, ftImpact: 0.56, to: -0.489 } },
          { name: "Bilal Coulibaly", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.57, zScores: { pts: -1.183, reb: -0.765, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -1.355, ftImpact: 0, to: -0.489 } },
          { name: "Will Riley", min: 18, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.611, reb: -0.765, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.273, ftImpact: 0, to: 0.915 } },
          { name: "Tre Johnson", min: 19, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.268, reb: -0.474, ast: -0.569, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -0.918, ftImpact: 0, to: -0.489 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 134,
        players: [
          { name: "Paul George", min: 25, pts: 10, reb: 3, ast: 6, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -2.13, zScores: { pts: -0.039, reb: -0.183, ast: 1.479, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -1.596, ftImpact: 0.56, to: -2.594 } },
          { name: "Sam Hauser", min: 22, pts: 14, reb: 1, ast: 4, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 5.1, zScores: { pts: 0.418, reb: -0.765, ast: 0.66, stl: 1.516, blk: -0.556, tpm: 1.737, fgImpact: 1.18, ftImpact: 0, to: 0.915 } },
          { name: "Neemias Queta", min: 27, pts: 17, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: 0.761, reb: 0.982, ast: 0.66, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 1.617, ftImpact: 0, to: 0.213 } },
          { name: "Derrick White", min: 31, pts: 23, reb: 4, ast: 9, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 4, fta: 5, composite: 4.08, zScores: { pts: 1.447, reb: 0.109, ast: 2.708, stl: 0.338, blk: -0.556, tpm: 1.1, fgImpact: -0.416, ftImpact: -0.165, to: -0.489 } },
          { name: "Jordan Walsh", min: 18, pts: 11, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.25, zScores: { pts: 0.075, reb: 0.4, ast: -0.979, stl: -0.84, blk: -0.556, tpm: 1.1, fgImpact: 0.131, ftImpact: 0, to: 0.915 } },
          { name: "Dillon Mitchell", min: 6, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.954, reb: -1.056, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.372, ftImpact: 0, to: 0.915 } },
          { name: "Luka Garza", min: 21, pts: 20, reb: 1, ast: 3, stl: 0, blk: 3, to: 0, tpm: 3, fgm: 7, fga: 11, ftm: 3, fta: 6, composite: 3.14, zScores: { pts: 1.104, reb: -0.765, ast: 0.25, stl: -0.84, blk: 3.144, tpm: 1.1, fgImpact: 1.246, ftImpact: -3.015, to: 0.915 } },
          { name: "Mike Conley", min: 10, pts: 0, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -1.183, reb: -0.765, ast: 1.069, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -1.016, ftImpact: 0, to: 0.915 } },
          { name: "Ron Harper Jr.", min: 20, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -0.497, reb: -0.474, ast: -0.569, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.404, ftImpact: 0, to: 0.915 } },
          { name: "Devin Carter", min: 4, pts: 0, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -1.183, reb: -0.474, ast: 0.25, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.213 } },
          { name: "Baylor Scheierman", min: 26, pts: 25, reb: 14, ast: 5, stl: 2, blk: 0, to: 2, tpm: 5, fgm: 9, fga: 12, ftm: 2, fta: 2, composite: 11.5, zScores: { pts: 1.676, reb: 3.021, ast: 1.069, stl: 1.516, blk: -0.556, tpm: 2.375, fgImpact: 2.328, ftImpact: 0.56, to: -0.489 } },
          { name: "Hugo Gonzalez", min: 28, pts: 6, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.43, zScores: { pts: -0.497, reb: 1.273, ast: -0.159, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: -0.273, ftImpact: -2.01, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910108",
      line: "Miami Heat 125 @ Chicago Bulls 120 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 125,
        players: [
          { name: "Giannis Antetokounmpo", min: 33, pts: 28, reb: 13, ast: 10, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 11, fga: 16, ftm: 6, fta: 12, composite: 2.54, zScores: { pts: 2.019, reb: 2.73, ast: 3.118, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 2.393, ftImpact: -6.031, to: -1.892 } },
          { name: "Bam Adebayo", min: 35, pts: 30, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 12, fga: 18, ftm: 4, fta: 4, composite: 6.72, zScores: { pts: 2.248, reb: 0.982, ast: -0.569, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 2.426, ftImpact: 1.12, to: 0.213 } },
          { name: "Klay Thompson", min: 28, pts: 14, reb: 3, ast: 3, stl: 0, blk: 2, to: 1, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 3.33, zScores: { pts: 0.418, reb: -0.183, ast: 0.25, stl: -0.84, blk: 1.911, tpm: 1.737, fgImpact: -0.175, ftImpact: 0, to: 0.213 } },
          { name: "Davion Mitchell", min: 35, pts: 10, reb: 4, ast: 14, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: -0.039, reb: 0.109, ast: 4.756, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -1.224, ftImpact: 0, to: -1.892 } },
          { name: "Pelle Larsson", min: 28, pts: 7, reb: 2, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 1.65, zScores: { pts: -0.382, reb: -0.474, ast: 0.25, stl: 2.693, blk: -0.556, tpm: -0.812, fgImpact: 0.437, ftImpact: 0.28, to: 0.213 } },
          { name: "Andrew Wiggins", min: 18, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 6, fta: 6, composite: -3.19, zScores: { pts: -0.497, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -1.694, ftImpact: 1.68, to: -0.489 } },
          { name: "Bobby Portis", min: 15, pts: 3, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.84, reb: 0.109, ast: -0.979, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: -1.661, ftImpact: 0, to: 0.915 } },
          { name: "Nikola Jovic", min: 16, pts: 15, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 0.85, zScores: { pts: 0.532, reb: -0.474, ast: -0.979, stl: -0.84, blk: -0.556, tpm: 1.737, fgImpact: 1.519, ftImpact: -1.005, to: 0.915 } },
          { name: "Dru Smith", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -0.84, reb: -0.474, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -0.984, ftImpact: 0, to: 0.915 } },
          { name: "Ryan Conwell", min: 20, pts: 9, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -1.05, zScores: { pts: -0.154, reb: -1.056, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -0.273, ftImpact: 0.84, to: -0.489 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 120,
        players: [
          { name: "Jalen Smith", min: 29, pts: 4, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 9, ftm: 1, fta: 2, composite: -1.84, zScores: { pts: -0.725, reb: 0.982, ast: 0.25, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: -2.339, ftImpact: -1.005, to: 0.213 } },
          { name: "Isaac Okoro", min: 27, pts: 12, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: -2.34, zScores: { pts: 0.189, reb: 0.109, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.208, ftImpact: -1.45, to: 0.213 } },
          { name: "Matas Buzelis", min: 22, pts: 12, reb: 5, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 1.86, zScores: { pts: 0.189, reb: 0.4, ast: -0.979, stl: -0.84, blk: 3.144, tpm: -0.812, fgImpact: 0.131, ftImpact: 1.12, to: -0.489 } },
          { name: "Norman Powell", min: 34, pts: 34, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 13, fga: 24, ftm: 3, fta: 4, composite: 2.81, zScores: { pts: 2.705, reb: -0.183, ast: -0.159, stl: -0.84, blk: -0.556, tpm: 2.375, fgImpact: 1.103, ftImpact: -0.445, to: -1.191 } },
          { name: "Josh Giddey", min: 30, pts: 14, reb: 8, ast: 7, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.02, zScores: { pts: 0.418, reb: 1.273, ast: 1.889, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -0.175, ftImpact: 0.56, to: -1.191 } },
          { name: "Patrick Williams", min: 22, pts: 10, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: -0.039, reb: 0.4, ast: -0.979, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: 1.148, ftImpact: 0, to: 0.213 } },
          { name: "Noa Essengue", min: 20, pts: 9, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.04, zScores: { pts: -0.154, reb: -0.474, ast: -0.159, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: 0.131, ftImpact: 0, to: 0.915 } },
          { name: "Nic Claxton", min: 25, pts: 6, reb: 6, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2, zScores: { pts: -0.497, reb: 0.691, ast: 0.25, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 0.437, ftImpact: 0, to: 0.915 } },
          { name: "Buddy Hield", min: 13, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.497, reb: -0.474, ast: -0.569, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: -0.273, ftImpact: 0, to: 0.213 } },
          { name: "Tre Jones", min: 18, pts: 13, reb: 3, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 1.36, zScores: { pts: 0.304, reb: -0.183, ast: 0.66, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: 0.503, ftImpact: 0.84, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910109",
      line: "Milwaukee Bucks 104 @ Dallas Mavericks 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 104,
        players: [
          { name: "Nate Ament", min: 32, pts: 19, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 2.19, zScores: { pts: 0.99, reb: 0.109, ast: -0.979, stl: 0.338, blk: -0.556, tpm: 1.1, fgImpact: -0.142, ftImpact: 1.12, to: 0.213 } },
          { name: "Kel'el Ware", min: 32, pts: 12, reb: 8, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.93, zScores: { pts: 0.189, reb: 1.273, ast: 0.25, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.164, ftImpact: 0, to: -1.191 } },
          { name: "Caris LeVert", min: 25, pts: 3, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.84, reb: -0.183, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.645, ftImpact: 0, to: 0.915 } },
          { name: "Tyler Herro", min: 27, pts: 8, reb: 2, ast: 5, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -0.268, reb: -0.474, ast: 1.069, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: -1.596, ftImpact: 0, to: -1.892 } },
          { name: "Ryan Rollins", min: 32, pts: 24, reb: 3, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 11, fga: 14, ftm: 1, fta: 1, composite: 5.69, zScores: { pts: 1.561, reb: -0.183, ast: 0.66, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: 3.071, ftImpact: 0.28, to: -0.489 } },
          { name: "Pete Nance", min: 26, pts: 3, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.84, reb: -0.765, ast: -0.159, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: -0.645, ftImpact: 0, to: 0.213 } },
          { name: "Ousmane Dieng", min: 16, pts: 4, reb: 2, ast: 4, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 0.44, zScores: { pts: -0.725, reb: -0.474, ast: 0.66, stl: 1.516, blk: 1.911, tpm: -0.812, fgImpact: -0.306, ftImpact: 0.56, to: -1.892 } },
          { name: "Jericho Sims", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "AJ Green", min: 22, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.039, reb: -0.474, ast: -0.569, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: 0.809, ftImpact: 0, to: -0.489 } },
          { name: "Brayden Burries", min: 25, pts: 21, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 16, ftm: 2, fta: 2, composite: 3.31, zScores: { pts: 1.218, reb: 0.691, ast: 0.66, stl: -0.84, blk: -0.556, tpm: 1.1, fgImpact: 0.262, ftImpact: 0.56, to: 0.213 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 119,
        players: [
          { name: "Caleb Martin", min: 28, pts: 4, reb: 2, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.725, reb: -0.474, ast: 1.069, stl: 1.516, blk: -0.556, tpm: -0.812, fgImpact: -0.951, ftImpact: 0, to: 0.915 } },
          { name: "Daniel Gafford", min: 29, pts: 16, reb: 11, ast: 1, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 10, ftm: 1, fta: 2, composite: 6.21, zScores: { pts: 0.647, reb: 2.147, ast: -0.569, stl: 2.693, blk: 0.677, tpm: -0.175, fgImpact: 1.585, ftImpact: -1.005, to: 0.213 } },
          { name: "P.J. Washington", min: 27, pts: 14, reb: 7, ast: 1, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 4.06, zScores: { pts: 0.418, reb: 0.982, ast: -0.569, stl: 1.516, blk: 0.677, tpm: 0.462, fgImpact: 0.503, ftImpact: 0.56, to: -0.489 } },
          { name: "Santi Aldama", min: 15, pts: 3, reb: 1, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 3, composite: -3.17, zScores: { pts: -0.84, reb: -0.765, ast: 0.25, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: -0.645, ftImpact: -2.29, to: 0.915 } },
          { name: "Cooper Flagg", min: 38, pts: 35, reb: 7, ast: 11, stl: 2, blk: 1, to: 4, tpm: 2, fgm: 12, fga: 23, ftm: 9, fta: 9, composite: 11.34, zScores: { pts: 2.819, reb: 0.982, ast: 3.527, stl: 1.516, blk: 0.677, tpm: 0.462, fgImpact: 0.732, ftImpact: 2.521, to: -1.892 } },
          { name: "Naji Marshall", min: 19, pts: 3, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -5, zScores: { pts: -0.84, reb: -0.183, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.678, ftImpact: -0.445, to: -0.489 } },
          { name: "Morez Johnson Jr.", min: 22, pts: 2, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.954, reb: 1.273, ast: -0.569, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: -0.984, ftImpact: 0, to: 0.213 } },
          { name: "Zaccharie Risacher", min: 28, pts: 18, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 1.55, zScores: { pts: 0.875, reb: -0.474, ast: -0.979, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 1.617, ftImpact: 0, to: 0.213 } },
          { name: "Moussa Cisse", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -0.954, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.372, ftImpact: 0, to: 0.915 } },
          { name: "Marcus Sasser", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.915 } },
          { name: "Max Christie", min: 12, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.497, reb: -0.765, ast: -0.979, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: -0.273, ftImpact: 0, to: 0.915 } },
          { name: "Walter Clayton Jr.", min: 21, pts: 16, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 6, fta: 6, composite: 2.21, zScores: { pts: 0.647, reb: -0.474, ast: -0.569, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.47, ftImpact: 1.68, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910110",
      line: "Golden State Warriors 129 @ Memphis Grizzlies 135 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 129,
        players: [
          { name: "Draymond Green", min: 32, pts: 10, reb: 4, ast: 7, stl: 2, blk: 0, to: 6, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -0.41, zScores: { pts: -0.039, reb: 0.109, ast: 1.889, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: 1.148, ftImpact: -1.005, to: -3.296 } },
          { name: "Gui Santos", min: 22, pts: 6, reb: 2, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 5, composite: -2.66, zScores: { pts: -0.497, reb: -0.474, ast: 0.25, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: -0.306, ftImpact: -0.165, to: -0.489 } },
          { name: "Yaxel Lendeborg", min: 33, pts: 12, reb: 8, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 1.37, zScores: { pts: 0.189, reb: 1.273, ast: 0.25, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: -0.885, ftImpact: 0.56, to: 0.915 } },
          { name: "Stephen Curry", min: 33, pts: 40, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 8, fgm: 13, fga: 23, ftm: 6, fta: 6, composite: 11.91, zScores: { pts: 3.391, reb: 0.109, ast: 0.25, stl: -0.84, blk: 0.677, tpm: 4.287, fgImpact: 1.442, ftImpact: 1.68, to: 0.915 } },
          { name: "Brandin Podziemski", min: 30, pts: 4, reb: 6, ast: 5, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -5.8, zScores: { pts: -0.725, reb: 0.691, ast: 1.069, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -1.661, ftImpact: -1.005, to: -2.594 } },
          { name: "Georges Niang", min: 16, pts: 7, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: -0.382, reb: -0.765, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.404, ftImpact: 0.56, to: 0.213 } },
          { name: "Al Horford", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Charles Bassey", min: 15, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -3.91, zScores: { pts: -0.611, reb: -0.474, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.743, ftImpact: -1.005, to: 0.213 } },
          { name: "Gary Payton II", min: 14, pts: 4, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.725, reb: -0.765, ast: 0.25, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.404, ftImpact: 0, to: 0.915 } },
          { name: "De'Anthony Melton", min: 25, pts: 19, reb: 2, ast: 2, stl: 1, blk: 2, to: 1, tpm: 5, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 6.97, zScores: { pts: 0.99, reb: -0.474, ast: -0.159, stl: 0.338, blk: 1.911, tpm: 2.375, fgImpact: 1.213, ftImpact: 0.56, to: 0.213 } },
          { name: "Brandon Williams", min: 15, pts: 22, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 8, fga: 13, ftm: 3, fta: 3, composite: 2.86, zScores: { pts: 1.333, reb: -0.765, ast: -0.979, stl: -0.84, blk: 0.677, tpm: 1.1, fgImpact: 1.279, ftImpact: 0.84, to: 0.213 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 135,
        players: [
          { name: "Kris Murray", min: 26, pts: 4, reb: 5, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.725, reb: 0.4, ast: 0.66, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: -0.273, ftImpact: 0, to: -0.489 } },
          { name: "Cedric Coward", min: 36, pts: 44, reb: 6, ast: 6, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 16, fga: 26, ftm: 8, fta: 10, composite: 11.16, zScores: { pts: 3.848, reb: 0.691, ast: 1.479, stl: 1.516, blk: -0.556, tpm: 1.737, fgImpact: 2.557, ftImpact: -0.33, to: 0.213 } },
          { name: "Jaylen Wells", min: 23, pts: 6, reb: 0, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.32, zScores: { pts: -0.497, reb: -1.056, ast: -0.159, stl: 1.516, blk: -0.556, tpm: -0.175, fgImpact: 0.404, ftImpact: -1.005, to: 0.213 } },
          { name: "Zach Edey", min: 26, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.74, zScores: { pts: -0.039, reb: 0.691, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.809, ftImpact: 0.56, to: 0.915 } },
          { name: "Cam Spencer", min: 35, pts: 12, reb: 1, ast: 6, stl: 3, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 12, ftm: 1, fta: 1, composite: 1.3, zScores: { pts: 0.189, reb: -0.765, ast: 1.479, stl: 2.693, blk: -0.556, tpm: 1.1, fgImpact: -1.224, ftImpact: 0.28, to: -1.892 } },
          { name: "Jerami Grant", min: 25, pts: 18, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: 1.43, zScores: { pts: 0.875, reb: -0.183, ast: -0.159, stl: -0.84, blk: -0.556, tpm: 1.737, fgImpact: 0.503, ftImpact: -0.165, to: 0.213 } },
          { name: "Taylor Hendricks", min: 14, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -3.05, zScores: { pts: -0.497, reb: -0.474, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.612, ftImpact: -1.005, to: 0.915 } },
          { name: "Isaiah Stewart", min: 20, pts: 15, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 3.94, zScores: { pts: 0.532, reb: 1.273, ast: -0.569, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 1.213, ftImpact: 0.28, to: 0.915 } },
          { name: "Scotty Pippen Jr.", min: 10, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.497, reb: -1.056, ast: -0.569, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: -0.273, ftImpact: 0, to: 0.213 } },
          { name: "Jahmai Mashack", min: 11, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.86, zScores: { pts: -1.068, reb: -0.474, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: -1.005, to: 0.213 } },
          { name: "Javon Small", min: 14, pts: 13, reb: 1, ast: 7, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 1.51, zScores: { pts: 0.304, reb: -0.765, ast: 1.889, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -0.241, ftImpact: 1.68, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910111",
      line: "New York Knicks 113 @ Houston Rockets 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 113,
        players: [
          { name: "OG Anunoby", min: 31, pts: 17, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 3.04, zScores: { pts: 0.761, reb: 0.4, ast: 0.25, stl: 0.338, blk: -0.556, tpm: 1.737, fgImpact: 0.197, ftImpact: -1.005, to: 0.915 } },
          { name: "Karl-Anthony Towns", min: 28, pts: 17, reb: 13, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 5, fta: 6, composite: 3, zScores: { pts: 0.761, reb: 2.73, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 1.552, ftImpact: 0.115, to: 0.213 } },
          { name: "Josh Hart", min: 27, pts: 4, reb: 7, ast: 9, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 0.86, zScores: { pts: -0.725, reb: 0.982, ast: 2.708, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -1.29, ftImpact: 0, to: 0.213 } },
          { name: "Mikal Bridges", min: 41, pts: 30, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 12, fga: 20, ftm: 0, fta: 0, composite: 5.19, zScores: { pts: 2.248, reb: -0.183, ast: 0.25, stl: -0.84, blk: -0.556, tpm: 3.012, fgImpact: 1.748, ftImpact: 0, to: -0.489 } },
          { name: "Jalen Brunson", min: 36, pts: 17, reb: 3, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 4, fta: 5, composite: -0.43, zScores: { pts: 0.761, reb: -0.183, ast: 0.25, stl: -0.84, blk: 1.911, tpm: -0.175, fgImpact: -1.498, ftImpact: -0.165, to: -0.489 } },
          { name: "Dalton Knecht", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.183, reb: -1.056, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.678, ftImpact: 0, to: 0.915 } },
          { name: "Pacome Dadiet", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.915 } },
          { name: "Mohamed Diawara", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.65, zScores: { pts: -1.183, reb: -0.474, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -1.016, ftImpact: 0, to: 0.213 } },
          { name: "James Wiseman", min: 17, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.67, zScores: { pts: -0.497, reb: 0.691, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.273, ftImpact: 0.56, to: 0.213 } },
          { name: "Landry Shamet", min: 34, pts: 19, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 5.19, zScores: { pts: 0.99, reb: 0.4, ast: -0.159, stl: 1.516, blk: -0.556, tpm: 2.375, fgImpact: -0.142, ftImpact: 0.56, to: 0.213 } },
          { name: "Tyler Kolek", min: 12, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -1.13, zScores: { pts: -0.84, reb: -0.474, ast: 0.66, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: -0.645, ftImpact: 0.28, to: 0.915 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 107,
        players: [
          { name: "Kevin Durant", min: 37, pts: 27, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 9, fga: 29, ftm: 7, fta: 7, composite: 2.76, zScores: { pts: 1.905, reb: 1.565, ast: 0.25, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: -3.432, ftImpact: 1.961, to: 0.213 } },
          { name: "Jabari Smith Jr.", min: 38, pts: 17, reb: 8, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 16, ftm: 6, fta: 6, composite: 1.85, zScores: { pts: 0.761, reb: 1.273, ast: 0.66, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -1.869, ftImpact: 1.68, to: 0.915 } },
          { name: "Tari Eason", min: 37, pts: 16, reb: 7, ast: 3, stl: 2, blk: 3, to: 1, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 7.1, zScores: { pts: 0.647, reb: 0.982, ast: 0.25, stl: 1.516, blk: 3.144, tpm: 0.462, fgImpact: -0.11, ftImpact: 0, to: 0.213 } },
          { name: "Marcus Smart", min: 33, pts: 9, reb: 5, ast: 4, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 1, fga: 12, ftm: 6, fta: 8, composite: -7.5, zScores: { pts: -0.154, reb: 0.4, ast: 0.66, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -3.356, ftImpact: -0.89, to: -2.594 } },
          { name: "Amen Thompson", min: 42, pts: 26, reb: 17, ast: 6, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 10, fga: 15, ftm: 4, fta: 5, composite: 8.13, zScores: { pts: 1.79, reb: 3.894, ast: 1.479, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 2.022, ftImpact: -0.165, to: -1.191 } },
          { name: "Isaiah Crawford", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.183, reb: -1.056, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.915 } },
          { name: "Steven Adams", min: 18, pts: 6, reb: 13, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 2.56, zScores: { pts: -0.497, reb: 2.73, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.743, ftImpact: 0.56, to: 0.213 } },
          { name: "Bogdan Bogdanovic", min: 10, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.497, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: 0.066, ftImpact: 0, to: 0.915 } },
          { name: "Reed Sheppard", min: 19, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.91, zScores: { pts: -1.183, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -1.694, ftImpact: 0, to: 0.915 } }
        ]
      }
    },
      {
      id: "401910112",
      line: "Atlanta Hawks 106 @ Phoenix Suns 124 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 106,
        players: [
          { name: "Onyeka Okongwu", min: 28, pts: 18, reb: 5, ast: 2, stl: 1, blk: 2, to: 0, tpm: 4, fgm: 7, fga: 13, ftm: 0, fta: 1, composite: 5.3, zScores: { pts: 0.875, reb: 0.4, ast: -0.159, stl: 0.338, blk: 1.911, tpm: 1.737, fgImpact: 0.568, ftImpact: -1.285, to: 0.915 } },
          { name: "Nickeil Alexander-Walker", min: 31, pts: 15, reb: 1, ast: 3, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 2.53, zScores: { pts: 0.532, reb: -0.765, ast: 0.25, stl: 1.516, blk: 0.677, tpm: 1.1, fgImpact: -0.853, ftImpact: 0.56, to: -0.489 } },
          { name: "Luguentz Dort", min: 29, pts: 5, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -1.75, zScores: { pts: -0.611, reb: -0.183, ast: -0.569, stl: 0.338, blk: 0.677, tpm: -0.175, fgImpact: -2, ftImpact: 0.56, to: 0.213 } },
          { name: "Dyson Daniels", min: 30, pts: 7, reb: 15, ast: 11, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 5.45, zScores: { pts: -0.382, reb: 3.312, ast: 3.527, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: -0.273, ftImpact: -0.445, to: -0.489 } },
          { name: "Kingston Flemings", min: 34, pts: 18, reb: 2, ast: 6, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 12, ftm: 2, fta: 2, composite: 1.36, zScores: { pts: 0.875, reb: -0.474, ast: 1.479, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 1.617, ftImpact: 0.56, to: -0.489 } },
          { name: "Dorian Finney-Smith", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.213 } },
          { name: "Corey Kispert", min: 19, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -4.21, zScores: { pts: -0.382, reb: -0.474, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -1.29, ftImpact: 0.56, to: -0.489 } },
          { name: "Jalen Wilson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.915 } },
          { name: "Zuby Ejiofor", min: 19, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -3.38, zScores: { pts: -0.382, reb: 0.109, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.273, ftImpact: 0.84, to: -0.489 } },
          { name: "Jock Landale", min: 11, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.68, zScores: { pts: -0.382, reb: -0.183, ast: -0.979, stl: -0.84, blk: 0.677, tpm: -0.175, fgImpact: -0.273, ftImpact: 0.56, to: 0.915 } },
          { name: "Aaron Wiggins", min: 28, pts: 18, reb: 1, ast: 2, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: -0.34, zScores: { pts: 0.875, reb: -0.765, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 1.737, fgImpact: -0.481, ftImpact: 0.56, to: -1.892 } },
          { name: "RayJ Dennis", min: 4, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.725, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.743, ftImpact: 0, to: 0.915 } }
        ]
      },
      home: {
        abbr: "PHX", name: "Phoenix Suns", score: 124,
        players: [
          { name: "Dillon Brooks", min: 31, pts: 16, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 16, ftm: 3, fta: 4, composite: -2.13, zScores: { pts: 0.647, reb: -0.474, ast: 0.66, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -1.159, ftImpact: -0.445, to: 0.213 } },
          { name: "Miles Bridges", min: 33, pts: 19, reb: 8, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 13, ftm: 3, fta: 5, composite: 0, zScores: { pts: 0.99, reb: 1.273, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.568, ftImpact: -1.73, to: -1.191 } },
          { name: "Khaman Maluach", min: 24, pts: 12, reb: 10, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 1.53, zScores: { pts: 0.189, reb: 1.856, ast: 0.25, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.809, ftImpact: 1.12, to: -0.489 } },
          { name: "Devin Booker", min: 33, pts: 33, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 12, fga: 21, ftm: 5, fta: 6, composite: 4.45, zScores: { pts: 2.591, reb: -0.765, ast: -0.159, stl: -0.84, blk: -0.556, tpm: 1.737, fgImpact: 1.41, ftImpact: 0.115, to: 0.915 } },
          { name: "Collin Gillespie", min: 32, pts: 25, reb: 4, ast: 4, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 9.1, zScores: { pts: 1.676, reb: 0.109, ast: 0.66, stl: 1.516, blk: -0.556, tpm: 3.649, fgImpact: 1.279, ftImpact: 0.56, to: 0.213 } },
          { name: "Drew Timme", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Oso Ighodaro", min: 21, pts: 4, reb: 7, ast: 2, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.41, zScores: { pts: -0.725, reb: 0.982, ast: -0.159, stl: 0.338, blk: 3.144, tpm: -0.812, fgImpact: -0.273, ftImpact: 0, to: 0.915 } },
          { name: "Ryan Dunn", min: 24, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.725, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.404, ftImpact: 0, to: 0.915 } },
          { name: "Rasheer Fleming", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } },
          { name: "Dejounte Murray", min: 18, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 2, composite: -6.5, zScores: { pts: 0.075, reb: -0.474, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: 0.503, ftImpact: -2.57, to: -1.892 } },
          { name: "Jordan Goodwin", min: 17, pts: 0, reb: 3, ast: 3, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -1.183, reb: -0.183, ast: 0.25, stl: 1.516, blk: 1.911, tpm: -0.812, fgImpact: -1.355, ftImpact: 0, to: 0.915 } },
          { name: "Jamaree Bouyea", min: 3, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.183, reb: -0.765, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.915 } }
        ]
      }
    },
      {
      id: "401910113",
      line: "Minnesota Timberwolves 119 @ Utah Jazz 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 119,
        players: [
          { name: "Jaden McDaniels", min: 39, pts: 21, reb: 13, ast: 7, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 13, ftm: 3, fta: 4, composite: 3.84, zScores: { pts: 1.218, reb: 2.73, ast: 1.889, stl: -0.84, blk: -0.556, tpm: 0.462, fgImpact: 1.279, ftImpact: -0.445, to: -1.892 } },
          { name: "Jonathan Kuminga", min: 29, pts: 7, reb: 3, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 13, ftm: 0, fta: 2, composite: -7.03, zScores: { pts: -0.382, reb: -0.183, ast: -0.569, stl: 0.338, blk: 0.677, tpm: -0.175, fgImpact: -2.274, ftImpact: -2.57, to: -1.892 } },
          { name: "Rudy Gobert", min: 36, pts: 9, reb: 12, ast: 2, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 6, composite: 1.59, zScores: { pts: -0.154, reb: 2.438, ast: -0.159, stl: -0.84, blk: 3.144, tpm: -0.812, fgImpact: 0.776, ftImpact: -3.015, to: 0.213 } },
          { name: "Ayo Dosunmu", min: 36, pts: 18, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 17, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: 0.875, reb: 0.109, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: -0.787, ftImpact: 0.56, to: 0.915 } },
          { name: "LaMelo Ball", min: 30, pts: 29, reb: 4, ast: 7, stl: 0, blk: 0, to: 1, tpm: 7, fgm: 10, fga: 18, ftm: 2, fta: 2, composite: 8.16, zScores: { pts: 2.133, reb: 0.109, ast: 1.889, stl: -0.84, blk: -0.556, tpm: 3.649, fgImpact: 1.005, ftImpact: 0.56, to: 0.213 } },
          { name: "Trey Lyles", min: 18, pts: 11, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -2.56, zScores: { pts: 0.075, reb: 0.109, ast: -0.979, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 0.131, ftImpact: -1.005, to: -1.191 } },
          { name: "Johni Broome", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.183, reb: -1.056, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: 0.213 } },
          { name: "Joan Beringer", min: 8, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.183, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0, to: -0.489 } },
          { name: "Bones Hyland", min: 25, pts: 20, reb: 8, ast: 5, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 16, ftm: 2, fta: 3, composite: 4.48, zScores: { pts: 1.104, reb: 1.273, ast: 1.069, stl: 1.516, blk: -0.556, tpm: 1.737, fgImpact: -0.448, ftImpact: -0.725, to: -0.489 } },
          { name: "Zyon Pullin", min: 15, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.76, zScores: { pts: -0.725, reb: -0.765, ast: 0.25, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0.56, to: 0.915 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 115,
        players: [
          { name: "Lauri Markkanen", min: 35, pts: 19, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 14, ftm: 1, fta: 1, composite: 3.83, zScores: { pts: 0.99, reb: 0.4, ast: -0.979, stl: 1.516, blk: -0.556, tpm: 1.737, fgImpact: 0.229, ftImpact: 0.28, to: 0.213 } },
          { name: "Jusuf Nurkic", min: 21, pts: 2, reb: 9, ast: 6, stl: 2, blk: 3, to: 4, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: -0.954, reb: 1.565, ast: 1.479, stl: 1.516, blk: 3.144, tpm: -0.812, fgImpact: -0.984, ftImpact: 0, to: -1.892 } },
          { name: "Keyonte George", min: 38, pts: 25, reb: 2, ast: 8, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 20, ftm: 2, fta: 2, composite: 4.3, zScores: { pts: 1.676, reb: -0.474, ast: 2.298, stl: -0.84, blk: -0.556, tpm: 1.1, fgImpact: 0.328, ftImpact: 0.56, to: 0.213 } },
          { name: "Ace Bailey", min: 33, pts: 17, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 4.33, zScores: { pts: 0.761, reb: -0.183, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 1.1, fgImpact: 1.552, ftImpact: 0.56, to: 0.915 } },
          { name: "Darryn Peterson", min: 10, pts: 1, reb: 1, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.62, zScores: { pts: -1.068, reb: -0.765, ast: -0.159, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: -0.339, ftImpact: -1.005, to: -0.489 } },
          { name: "Jaren Jackson Jr.", min: 17, pts: 13, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: 0.304, reb: 0.109, ast: -0.159, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.142, ftImpact: 0, to: -0.489 } },
          { name: "Brice Sensabaugh", min: 22, pts: 6, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.62, zScores: { pts: -0.497, reb: 0.691, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.951, ftImpact: -1.005, to: -0.489 } },
          { name: "Jaxson Hayes", min: 21, pts: 16, reb: 3, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 4, fta: 4, composite: 5.86, zScores: { pts: 0.647, reb: -0.183, ast: -0.159, stl: 0.338, blk: 3.144, tpm: -0.812, fgImpact: 1.552, ftImpact: 1.12, to: 0.213 } },
          { name: "Svi Mykhailiuk", min: 25, pts: 6, reb: 1, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: 1.01, zScores: { pts: -0.497, reb: -0.765, ast: -0.159, stl: 1.516, blk: 0.677, tpm: -0.812, fgImpact: -0.984, ftImpact: 1.12, to: 0.915 } },
          { name: "Josh Okogie", min: 6, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.183, reb: -0.765, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: -0.339, ftImpact: 0, to: 0.213 } },
          { name: "Cam Thomas", min: 12, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.44, zScores: { pts: -0.039, reb: -0.474, ast: -0.159, stl: 0.338, blk: -0.556, tpm: 0.462, fgImpact: 0.098, ftImpact: 0.56, to: 0.213 } }
        ]
      }
    },
      {
      id: "401910114",
      line: "New Orleans Pelicans 103 @ Los Angeles Lakers 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 103,
        players: [
          { name: "Michael Porter Jr.", min: 33, pts: 13, reb: 2, ast: 1, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 15, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: 0.304, reb: -0.474, ast: -0.569, stl: 0.338, blk: 0.677, tpm: 1.1, fgImpact: -1.53, ftImpact: 0, to: -0.489 } },
          { name: "Zion Williamson", min: 34, pts: 24, reb: 5, ast: 3, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 8, fga: 14, ftm: 6, fta: 10, composite: 1.44, zScores: { pts: 1.561, reb: 0.4, ast: 0.25, stl: -0.84, blk: 1.911, tpm: 0.462, fgImpact: 0.94, ftImpact: -3.46, to: 0.213 } },
          { name: "Yves Missi", min: 17, pts: 6, reb: 8, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.497, reb: 1.273, ast: -0.569, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.437, ftImpact: 0, to: -1.191 } },
          { name: "Jalen Green", min: 30, pts: 21, reb: 6, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 8, fga: 17, ftm: 5, fta: 5, composite: 3.13, zScores: { pts: 1.218, reb: 0.691, ast: 0.66, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: -0.077, ftImpact: 1.4, to: 0.213 } },
          { name: "Jeremiah Fears", min: 30, pts: 14, reb: 1, ast: 5, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 0.19, zScores: { pts: 0.418, reb: -0.765, ast: 1.069, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 0.503, ftImpact: 0.56, to: -1.892 } },
          { name: "Herbert Jones", min: 18, pts: 0, reb: 1, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -1.183, reb: -0.765, ast: -0.569, stl: 2.693, blk: -0.556, tpm: -0.812, fgImpact: -1.694, ftImpact: 0, to: -0.489 } },
          { name: "Saddiq Bey", min: 23, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.611, reb: -0.183, ast: -0.569, stl: 0.338, blk: -0.556, tpm: -0.175, fgImpact: -0.612, ftImpact: 0, to: 0.213 } },
          { name: "Trendon Watford", min: 16, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.18, zScores: { pts: -0.725, reb: 0.109, ast: -0.159, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0.56, to: 0.213 } },
          { name: "Derik Queen", min: 24, pts: 14, reb: 7, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: 0.418, reb: 0.982, ast: 0.25, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 0.229, ftImpact: 0, to: -0.489 } },
          { name: "Bryce McGowens", min: 17, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.43, zScores: { pts: -0.954, reb: -0.765, ast: -0.979, stl: -0.84, blk: -0.556, tpm: -0.812, fgImpact: 0, ftImpact: 0.56, to: 0.915 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 111,
        players: [
          { name: "Jake LaRavia", min: 29, pts: 15, reb: 8, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 2.1, zScores: { pts: 0.532, reb: 1.273, ast: 0.25, stl: -0.84, blk: 0.677, tpm: 0.462, fgImpact: 0.535, ftImpact: -1.005, to: 0.213 } },
          { name: "Walker Kessler", min: 34, pts: 10, reb: 10, ast: 2, stl: 2, blk: 6, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 2, composite: 9.07, zScores: { pts: -0.039, reb: 1.856, ast: -0.159, stl: 1.516, blk: 6.844, tpm: -0.812, fgImpact: 1.519, ftImpact: -2.57, to: 0.915 } },
          { name: "Matisse Thybulle", min: 27, pts: 9, reb: 2, ast: 0, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: -0.154, reb: -0.474, ast: -0.979, stl: 3.871, blk: -0.556, tpm: -0.175, fgImpact: 0.131, ftImpact: 0, to: 0.915 } },
          { name: "Austin Reaves", min: 36, pts: 31, reb: 3, ast: 10, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 11, fga: 24, ftm: 8, fta: 10, composite: 1.19, zScores: { pts: 2.362, reb: -0.183, ast: 3.118, stl: -0.84, blk: -0.556, tpm: -0.175, fgImpact: -0.317, ftImpact: -0.33, to: -1.892 } },
          { name: "Quentin Grimes", min: 40, pts: 19, reb: 8, ast: 5, stl: 2, blk: 0, to: 5, tpm: 5, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 4.83, zScores: { pts: 0.99, reb: 1.273, ast: 1.069, stl: 1.516, blk: -0.556, tpm: 2.375, fgImpact: 0.197, ftImpact: 0.56, to: -2.594 } },
          { name: "Jarred Vanderbilt", min: 4, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.954, reb: -0.183, ast: -0.979, stl: 0.338, blk: -0.556, tpm: -0.812, fgImpact: 0.033, ftImpact: 0, to: 0.213 } },
          { name: "Sandro Mamukelashvili", min: 22, pts: 9, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -1.6, zScores: { pts: -0.154, reb: -0.183, ast: -0.569, stl: -0.84, blk: 0.677, tpm: -0.812, fgImpact: -0.208, ftImpact: 0.28, to: 0.213 } },
          { name: "Ziaire Williams", min: 17, pts: 4, reb: 3, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: -0.725, reb: -0.183, ast: 0.25, stl: 1.516, blk: -0.556, tpm: -0.812, fgImpact: -0.612, ftImpact: 0, to: 0.213 } },
          { name: "Adou Thiero", min: 11, pts: 3, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.69, zScores: { pts: -0.84, reb: -0.765, ast: -0.569, stl: 0.338, blk: 0.677, tpm: -0.812, fgImpact: 0.372, ftImpact: -1.005, to: 0.915 } },
          { name: "Collin Sexton", min: 18, pts: 9, reb: 1, ast: 4, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.154, reb: -0.765, ast: 0.66, stl: 0.338, blk: -0.556, tpm: 1.1, fgImpact: 0.437, ftImpact: 0, to: -2.594 } }
        ]
      }
    }
    ]
  },
    "2026-12-15": {
    games: [
      {
      id: "401910115",
      line: "San Antonio Spurs 117 @ Cleveland Cavaliers 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 117,
        players: [
          { name: "Julian Champagnie", min: 32, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 3, composite: -2.03, zScores: { pts: -0.569, reb: 0.008, ast: -0.113, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: -1.521, ftImpact: 0.703, to: 0.924 } },
          { name: "Carter Bryant", min: 26, pts: 5, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.683, reb: -0.332, ast: 0.251, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: -0.661, ftImpact: 0, to: 0.924 } },
          { name: "Victor Wembanyama", min: 31, pts: 39, reb: 12, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 14, fga: 27, ftm: 9, fta: 10, composite: 9.66, zScores: { pts: 3.204, reb: 2.729, ast: -0.477, stl: 1.128, blk: -0.498, tpm: 0.877, fgImpact: 1.323, ftImpact: 1.119, to: 0.255 } },
          { name: "Devin Vassell", min: 36, pts: 16, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 0.89, zScores: { pts: 0.574, reb: -0.672, ast: -0.841, stl: -0.846, blk: 1.592, tpm: 0.877, fgImpact: 0.794, ftImpact: -1.51, to: 0.924 } },
          { name: "Stephon Castle", min: 36, pts: 23, reb: 6, ast: 14, stl: 2, blk: 0, to: 5, tpm: 3, fgm: 8, fga: 18, ftm: 4, fta: 8, composite: 3.12, zScores: { pts: 1.375, reb: 0.688, ast: 4.255, stl: 1.128, blk: -0.498, tpm: 1.872, fgImpact: -0.265, ftImpact: -3.019, to: -2.42 } },
          { name: "Tobias Harris", min: 22, pts: 11, reb: 6, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 1.68, zScores: { pts: 0.003, reb: 0.688, ast: -0.113, stl: 1.128, blk: -0.498, tpm: -0.118, fgImpact: -0.132, ftImpact: 0.468, to: 0.255 } },
          { name: "Harrison Barnes", min: 13, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.97, zScores: { pts: -0.798, reb: -0.672, ast: -0.477, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: -0.728, ftImpact: -0.755, to: 0.924 } },
          { name: "Tarris Reed Jr.", min: 18, pts: 8, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.83, zScores: { pts: -0.34, reb: 0.008, ast: -0.841, stl: 0.141, blk: 1.592, tpm: -1.114, fgImpact: 0.992, ftImpact: 0.468, to: 0.924 } },
          { name: "Jordan McLaughlin", min: 15, pts: 5, reb: 1, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.2, zScores: { pts: -0.683, reb: -1.012, ast: 0.615, stl: 2.114, blk: -0.498, tpm: -0.118, fgImpact: 0.529, ftImpact: 0, to: 0.255 } },
          { name: "Ja'Kobi Gillespie", min: 11, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.255, reb: -1.012, ast: -0.113, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: -0.794, ftImpact: 0, to: 0.924 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 113,
        players: [
          { name: "Jarrett Allen", min: 32, pts: 15, reb: 12, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 1, fta: 3, composite: 2.6, zScores: { pts: 0.46, reb: 2.729, ast: -0.113, stl: -0.846, blk: 1.592, tpm: -1.114, fgImpact: 2.05, ftImpact: -1.744, to: -0.414 } },
          { name: "Evan Mobley", min: 35, pts: 12, reb: 8, ast: 4, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 4, ftm: 4, fta: 6, composite: 2.59, zScores: { pts: 0.117, reb: 1.369, ast: 0.615, stl: -0.846, blk: 1.592, tpm: 0.877, fgImpact: 0.992, ftImpact: -1.041, to: -1.083 } },
          { name: "James Harden", min: 36, pts: 24, reb: 5, ast: 9, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 11, fta: 12, composite: 5.51, zScores: { pts: 1.489, reb: 0.348, ast: 2.435, stl: -0.846, blk: -0.498, tpm: 1.872, fgImpact: -0.463, ftImpact: 1.588, to: -0.414 } },
          { name: "Donovan Mitchell", min: 36, pts: 23, reb: 6, ast: 7, stl: 4, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 20, ftm: 5, fta: 6, composite: 4.62, zScores: { pts: 1.375, reb: 0.688, ast: 1.707, stl: 3.101, blk: -0.498, tpm: 0.877, fgImpact: -1.058, ftImpact: 0.182, to: -1.752 } },
          { name: "Sam Merrill", min: 30, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.117, reb: -0.672, ast: -0.113, stl: -0.846, blk: -0.498, tpm: 2.867, fgImpact: 0.661, ftImpact: 0, to: 0.924 } },
          { name: "Norchad Omier", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.35, zScores: { pts: -0.798, reb: 0.348, ast: -0.841, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: -0.331, ftImpact: 0.468, to: 0.255 } },
          { name: "Peyton Watson", min: 21, pts: 10, reb: 2, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: -2.73, zScores: { pts: -0.112, reb: -0.672, ast: -0.841, stl: -0.846, blk: 1.592, tpm: -1.114, fgImpact: -0.595, ftImpact: 0.937, to: -1.083 } },
          { name: "Jaylon Tyson", min: 13, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.17, zScores: { pts: -1.255, reb: -1.353, ast: -0.841, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: -1.19, ftImpact: 0, to: 0.924 } },
          { name: "Tyrese Proctor", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.255, reb: -1.012, ast: -0.841, stl: -0.846, blk: 1.592, tpm: -1.114, fgImpact: -0.397, ftImpact: 0, to: 0.255 } },
          { name: "Meleek Thomas", min: 17, pts: 13, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 0.5, zScores: { pts: 0.231, reb: -0.672, ast: -0.477, stl: -0.846, blk: -0.498, tpm: 0.877, fgImpact: 0.728, ftImpact: 0.234, to: 0.924 } }
        ]
      }
    },
      {
      id: "401910116",
      line: "Denver Nuggets 120 @ Portland Trail Blazers 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 120,
        players: [
          { name: "Aaron Gordon", min: 27, pts: 8, reb: 8, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 1.63, zScores: { pts: -0.34, reb: 1.369, ast: -0.113, stl: 1.128, blk: -0.498, tpm: -1.114, fgImpact: -0.661, ftImpact: 0.937, to: 0.924 } },
          { name: "Cameron Johnson", min: 26, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.83, zScores: { pts: -0.226, reb: -0.332, ast: -0.113, stl: 1.128, blk: -0.498, tpm: -0.118, fgImpact: 0.595, ftImpact: 0.468, to: 0.924 } },
          { name: "Nikola Jokic", min: 34, pts: 30, reb: 5, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 20, ftm: 11, fta: 16, composite: 0.41, zScores: { pts: 2.175, reb: 0.348, ast: 1.343, stl: 0.141, blk: -0.498, tpm: -0.118, fgImpact: -0.198, ftImpact: -2.369, to: -0.414 } },
          { name: "Jamal Murray", min: 33, pts: 20, reb: 2, ast: 2, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 11, ftm: 8, fta: 8, composite: 3.58, zScores: { pts: 1.032, reb: -0.672, ast: -0.113, stl: 0.141, blk: 1.592, tpm: 0.877, fgImpact: -0.066, ftImpact: 1.874, to: -1.083 } },
          { name: "Christian Braun", min: 32, pts: 9, reb: 7, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: -1.56, zScores: { pts: -0.226, reb: 1.029, ast: -0.477, stl: 1.128, blk: -0.498, tpm: -0.118, fgImpact: 0.198, ftImpact: -1.51, to: -1.083 } },
          { name: "Marvin Bagley III", min: 14, pts: 10, reb: 1, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 4.15, zScores: { pts: -0.112, reb: -1.012, ast: -0.113, stl: 0.141, blk: 1.592, tpm: 0.877, fgImpact: 1.852, ftImpact: 0, to: 0.924 } },
          { name: "Trevon Brazile", min: 21, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.06, zScores: { pts: -1.026, reb: 0.348, ast: -0.841, stl: 0.141, blk: -0.498, tpm: -1.114, fgImpact: -0.794, ftImpact: 0.468, to: 0.255 } },
          { name: "DeMar DeRozan", min: 22, pts: 17, reb: 4, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 1.19, zScores: { pts: 0.689, reb: 0.008, ast: -0.477, stl: 0.141, blk: -0.498, tpm: -0.118, fgImpact: 1.124, ftImpact: 1.405, to: -1.083 } },
          { name: "Julian Strawther", min: 16, pts: 10, reb: 1, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.112, reb: -1.012, ast: 0.615, stl: 1.128, blk: -0.498, tpm: -1.114, fgImpact: 1.124, ftImpact: 0, to: -1.083 } },
          { name: "Ryan Nembhard", min: 15, pts: 5, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.59, zScores: { pts: -0.683, reb: -0.672, ast: 0.251, stl: 0.141, blk: -0.498, tpm: -0.118, fgImpact: -0.265, ftImpact: 0, to: 0.255 } }
        ]
      },
      home: {
        abbr: "POR", name: "Portland Trail Blazers", score: 111,
        players: [
          { name: "Toumani Camara", min: 35, pts: 13, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: 0.231, reb: 0.008, ast: -0.113, stl: -0.846, blk: -0.498, tpm: 1.872, fgImpact: -2.116, ftImpact: 0.468, to: -0.414 } },
          { name: "Deni Avdija", min: 37, pts: 25, reb: 3, ast: 6, stl: 1, blk: 2, to: 5, tpm: 1, fgm: 5, fga: 11, ftm: 14, fta: 19, composite: 2.17, zScores: { pts: 1.603, reb: -0.332, ast: 1.343, stl: 0.141, blk: 3.682, tpm: -0.118, fgImpact: -0.066, ftImpact: -1.666, to: -2.42 } },
          { name: "Donovan Clingan", min: 27, pts: 13, reb: 8, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 1, fta: 1, composite: 2.93, zScores: { pts: 0.231, reb: 1.369, ast: 0.251, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: 2.381, ftImpact: 0.234, to: 0.924 } },
          { name: "Ja Morant", min: 34, pts: 21, reb: 7, ast: 4, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 18, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: 1.146, reb: 1.029, ast: 0.615, stl: 1.128, blk: -0.498, tpm: -0.118, fgImpact: 0.595, ftImpact: 0.468, to: -1.752 } },
          { name: "Jayson Kent", min: 26, pts: 10, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.4, zScores: { pts: -0.112, reb: 0.348, ast: -0.477, stl: 0.141, blk: -0.498, tpm: 0.877, fgImpact: -0.132, ftImpact: 0, to: 0.255 } },
          { name: "John Tonje", min: 1, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.912, reb: -1.012, ast: -0.841, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: 0.463, ftImpact: 0, to: 0.924 } },
          { name: "Robert Williams III", min: 15, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.53, zScores: { pts: -1.255, reb: 1.029, ast: -0.841, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: -1.587, ftImpact: 0, to: -0.414 } },
          { name: "Micah Potter", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.98, zScores: { pts: -1.255, reb: -1.353, ast: -0.841, stl: -0.846, blk: -0.498, tpm: -1.114, fgImpact: 0, ftImpact: 0, to: 0.924 } },
          { name: "Branden Carlson", min: 8, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.912, reb: -1.012, ast: -0.477, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: -0.331, ftImpact: 0, to: 0.924 } },
          { name: "Scoot Henderson", min: 29, pts: 11, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 11, ftm: 3, fta: 4, composite: -1.75, zScores: { pts: 0.003, reb: 0.008, ast: -0.113, stl: 1.128, blk: -0.498, tpm: 0.877, fgImpact: -1.786, ftImpact: -0.286, to: -1.083 } },
          { name: "Chris Youngblood", min: 1, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.912, reb: -1.353, ast: -0.477, stl: -0.846, blk: -0.498, tpm: -0.118, fgImpact: 0.463, ftImpact: 0, to: 0.924 } },
          { name: "Sidy Cissoko", min: 24, pts: 9, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 6, fta: 6, composite: 0.73, zScores: { pts: -0.226, reb: 0.348, ast: -0.841, stl: 1.128, blk: -0.498, tpm: -0.118, fgImpact: -0.728, ftImpact: 1.405, to: 0.255 } }
        ]
      }
    }
    ]
  },
    "2026-12-16": {
    games: [
      {
      id: "401910117",
      line: "Washington Wizards 114 @ Boston Celtics 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 114,
        players: [
          { name: "Anthony Davis", min: 38, pts: 31, reb: 19, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 12, fga: 26, ftm: 6, fta: 7, composite: 8.82, zScores: { pts: 2.656, reb: 4.767, ast: 0.284, stl: 0.308, blk: 0.68, tpm: -0.113, fgImpact: -0.024, ftImpact: 0.79, to: -0.528 } },
          { name: "AJ Dybantsa", min: 32, pts: 19, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 16, ftm: 4, fta: 5, composite: 0.15, zScores: { pts: 1.154, reb: 0.41, ast: 0.679, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.309, ftImpact: 0.106, to: -0.528 } },
          { name: "Kyshawn George", min: 29, pts: 9, reb: 2, ast: 1, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -1.17, zScores: { pts: -0.098, reb: -0.524, ast: -0.505, stl: 3.535, blk: -0.486, tpm: -0.816, fgImpact: -0.834, ftImpact: -0.919, to: -0.528 } },
          { name: "Alex Sarr", min: 18, pts: 5, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 1, composite: -1.75, zScores: { pts: -0.598, reb: 1.344, ast: -0.505, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -1.655, ftImpact: 0.342, to: 0.223 } },
          { name: "Trae Young", min: 36, pts: 17, reb: 2, ast: 12, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 5, fga: 12, ftm: 7, fta: 9, composite: -0.86, zScores: { pts: 0.904, reb: -0.524, ast: 3.836, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.423, ftImpact: -0.129, to: -3.53 } },
          { name: "Khris Middleton", min: 13, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.849, reb: -1.146, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.057, ftImpact: 0, to: 0.973 } },
          { name: "Bub Carrington", min: 14, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: -0.098, reb: 0.099, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 1.232, ftImpact: 0, to: -0.528 } },
          { name: "Bilal Coulibaly", min: 24, pts: 6, reb: 3, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: -0.473, reb: -0.213, ast: -0.505, stl: 2.459, blk: -0.486, tpm: -0.816, fgImpact: -0.183, ftImpact: 0, to: 0.223 } },
          { name: "Will Riley", min: 28, pts: 15, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 1.78, zScores: { pts: 0.653, reb: -0.835, ast: -0.9, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: 1.106, ftImpact: 0, to: 0.973 } },
          { name: "Tre Johnson", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.223 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 119,
        players: [
          { name: "Jayson Tatum", min: 40, pts: 36, reb: 7, ast: 6, stl: 2, blk: 0, to: 6, tpm: 4, fgm: 12, fga: 27, ftm: 8, fta: 10, composite: 4.98, zScores: { pts: 3.282, reb: 1.032, ast: 1.468, stl: 1.384, blk: -0.486, tpm: 1.998, fgImpact: -0.378, ftImpact: 0.213, to: -3.53 } },
          { name: "Sam Hauser", min: 34, pts: 13, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: 0.403, reb: 0.099, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -0.423, ftImpact: 0, to: -0.528 } },
          { name: "Neemias Queta", min: 28, pts: 18, reb: 11, ast: 6, stl: 2, blk: 4, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 6, fta: 8, composite: 9.61, zScores: { pts: 1.029, reb: 2.277, ast: 1.468, stl: 1.384, blk: 4.176, tpm: -0.816, fgImpact: 0.342, ftImpact: -0.471, to: 0.223 } },
          { name: "Devin Carter", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.224, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0, to: 0.973 } },
          { name: "Jordan Walsh", min: 25, pts: 12, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: -0.49, zScores: { pts: 0.278, reb: 0.099, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 1.289, ftImpact: 0.683, to: -1.278 } },
          { name: "Mitchell Robinson", min: 20, pts: 9, reb: 5, ast: 2, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 7, fta: 10, composite: 3.11, zScores: { pts: -0.098, reb: 0.41, ast: -0.11, stl: 0.308, blk: 4.176, tpm: -0.816, fgImpact: 0.411, ftImpact: -1.39, to: 0.223 } },
          { name: "Mike Conley", min: 28, pts: 12, reb: 4, ast: 8, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 6, fta: 6, composite: 3.3, zScores: { pts: 0.278, reb: 0.099, ast: 2.257, stl: 1.384, blk: -0.486, tpm: -0.816, fgImpact: -0.183, ftImpact: 2.05, to: -1.278 } },
          { name: "Ron Harper Jr.", min: 17, pts: 5, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: -0.598, reb: -0.835, ast: -0.11, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: 0.114, ftImpact: 0, to: 0.973 } },
          { name: "Baylor Scheierman", min: 30, pts: 14, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 2.18, zScores: { pts: 0.528, reb: 1.032, ast: -0.11, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 0.228, ftImpact: 1.367, to: -1.278 } },
          { name: "Hugo Gonzalez", min: 11, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.224, reb: -0.524, ast: -0.9, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: -0.528 } }
        ]
      }
    },
      {
      id: "401910118",
      line: "LA Clippers 86 @ Charlotte Hornets 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 86,
        players: [
          { name: "Brandon Ingram", min: 26, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: -3.88, zScores: { pts: 0.278, reb: 0.099, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.126, ftImpact: -0.235, to: -2.029 } },
          { name: "Derrick Jones Jr.", min: 20, pts: 8, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -0.06, zScores: { pts: -0.223, reb: -0.213, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.525, ftImpact: 0.683, to: 0.973 } },
          { name: "Rui Hachimura", min: 19, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.473, reb: 0.721, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: -0.948, ftImpact: 0, to: 0.223 } },
          { name: "Brook Lopez", min: 22, pts: 7, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -0.348, reb: -0.213, ast: -0.9, stl: -0.767, blk: 1.845, tpm: -0.113, fgImpact: -1.952, ftImpact: 0, to: 0.223 } },
          { name: "Darius Garland", min: 23, pts: 10, reb: 1, ast: 6, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: 1.23, zScores: { pts: 0.028, reb: -0.835, ast: 1.468, stl: 2.459, blk: -0.486, tpm: 0.591, fgImpact: -0.891, ftImpact: -0.577, to: -0.528 } },
          { name: "Isaiah Jackson", min: 17, pts: 4, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 4, composite: -1.94, zScores: { pts: -0.723, reb: 1.032, ast: 0.284, stl: 1.384, blk: -0.486, tpm: -0.816, fgImpact: -1.005, ftImpact: -1.838, to: 0.223 } },
          { name: "Baba Miller", min: 16, pts: 4, reb: 2, ast: 1, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.723, reb: -0.524, ast: -0.505, stl: 0.308, blk: 3.01, tpm: -0.816, fgImpact: 0.114, ftImpact: 0, to: 0.223 } },
          { name: "Nick Martinelli", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0, to: 0.973 } },
          { name: "Kris Dunn", min: 16, pts: 0, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.224, reb: -0.524, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -1.061, ftImpact: 0, to: 0.973 } },
          { name: "Max Strus", min: 20, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.849, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.005, ftImpact: 0, to: 0.973 } },
          { name: "Kobe Sanders", min: 24, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -0.098, reb: -0.213, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -0.537, ftImpact: 0, to: 0.223 } },
          { name: "Gradey Dick", min: 9, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.72, zScores: { pts: -0.098, reb: -0.524, ast: -0.9, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.878, ftImpact: 0.683, to: 0.973 } },
          { name: "Keaton Wagler", min: 26, pts: 14, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 3, fta: 6, composite: -2.64, zScores: { pts: 0.528, reb: -0.213, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -0.777, ftImpact: -2.756, to: 0.973 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 109,
        players: [
          { name: "Moussa Diabate", min: 25, pts: 10, reb: 10, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: 0.028, reb: 1.966, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.639, ftImpact: 0, to: 0.223 } },
          { name: "Brandon Miller", min: 32, pts: 23, reb: 13, ast: 6, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 22, ftm: 8, fta: 9, composite: 5.84, zScores: { pts: 1.655, reb: 2.9, ast: 1.468, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: -2.432, ftImpact: 1.473, to: 0.973 } },
          { name: "Naz Reid", min: 32, pts: 7, reb: 6, ast: 3, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.348, reb: 0.721, ast: 0.284, stl: 0.308, blk: 0.68, tpm: -0.113, fgImpact: -1.244, ftImpact: 0, to: -2.779 } },
          { name: "Grayson Allen", min: 28, pts: 7, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 0.51, zScores: { pts: -0.348, reb: -0.213, ast: 1.073, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -0.948, ftImpact: 0.683, to: -0.528 } },
          { name: "Coby White", min: 28, pts: 21, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 2.67, zScores: { pts: 1.404, reb: 0.41, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 1.517, ftImpact: 0.683, to: -1.278 } },
          { name: "Grant Williams", min: 20, pts: 6, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.41, zScores: { pts: -0.473, reb: -0.524, ast: -0.505, stl: 0.308, blk: 0.68, tpm: 0.591, fgImpact: 0.114, ftImpact: 0, to: 0.223 } },
          { name: "Tidjane Salaun", min: 14, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: -0.098, reb: 0.41, ast: -0.9, stl: -0.767, blk: 0.68, tpm: 1.294, fgImpact: 0.878, ftImpact: 0, to: -0.528 } },
          { name: "Ryan Kalkbrenner", min: 21, pts: 7, reb: 10, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.75, zScores: { pts: -0.348, reb: 1.966, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.878, ftImpact: -0.919, to: 0.973 } },
          { name: "Dennis Schroder", min: 18, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -2.86, zScores: { pts: -0.598, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: -0.235, to: 0.973 } },
          { name: "Sion James", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Christian Anderson", min: 19, pts: 14, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.46, zScores: { pts: 0.528, reb: -0.524, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 1.998, fgImpact: 0.992, ftImpact: 0, to: 0.223 } }
        ]
      }
    },
      {
      id: "401910119",
      line: "Phoenix Suns 120 @ Detroit Pistons 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 120,
        players: [
          { name: "Dillon Brooks", min: 33, pts: 28, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 21, ftm: 8, fta: 8, composite: 4.38, zScores: { pts: 2.28, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: -0.549, ftImpact: 2.734, to: 0.223 } },
          { name: "Miles Bridges", min: 25, pts: 12, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -0.16, zScores: { pts: 0.278, reb: 0.41, ast: 0.284, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -0.48, ftImpact: -0.919, to: 0.223 } },
          { name: "Khaman Maluach", min: 21, pts: 15, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 3, fta: 4, composite: 1.92, zScores: { pts: 0.653, reb: 1.032, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 2.465, ftImpact: -0.235, to: 0.973 } },
          { name: "Devin Booker", min: 36, pts: 40, reb: 4, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 13, fga: 29, ftm: 12, fta: 13, composite: 8.04, zScores: { pts: 3.782, reb: 0.099, ast: 0.679, stl: 1.384, blk: -0.486, tpm: 0.591, fgImpact: -0.321, ftImpact: 2.84, to: -0.528 } },
          { name: "Dejounte Murray", min: 25, pts: 7, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -0.348, reb: 0.099, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -0.891, ftImpact: 0, to: -0.528 } },
          { name: "Oso Ighodaro", min: 25, pts: 4, reb: 4, ast: 5, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 4.14, zScores: { pts: -0.723, reb: 0.099, ast: 1.073, stl: 3.535, blk: 0.68, tpm: -0.816, fgImpact: 0.822, ftImpact: 0, to: -0.528 } },
          { name: "Ryan Dunn", min: 16, pts: 2, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.59, zScores: { pts: -0.974, reb: 0.099, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.411, ftImpact: 0, to: 0.973 } },
          { name: "Rasheer Fleming", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Duop Reath", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Jordan Goodwin", min: 30, pts: 6, reb: 8, ast: 7, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3.84, zScores: { pts: -0.473, reb: 1.344, ast: 1.863, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 0.468, ftImpact: 0, to: 0.223 } },
          { name: "Jamaree Bouyea", min: 23, pts: 6, reb: 5, ast: 4, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: -0.473, reb: 0.41, ast: 0.679, stl: 0.308, blk: 1.845, tpm: -0.816, fgImpact: 0.525, ftImpact: 0, to: -0.528 } },
          { name: "Pat Spencer", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 108,
        players: [
          { name: "Duncan Robinson", min: 30, pts: 17, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 6, fta: 8, composite: 0.68, zScores: { pts: 0.904, reb: -0.213, ast: 0.679, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -0.48, ftImpact: -0.471, to: 0.223 } },
          { name: "John Collins", min: 30, pts: 15, reb: 5, ast: 2, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 2.2, zScores: { pts: 0.653, reb: 0.41, ast: -0.11, stl: -0.767, blk: 0.68, tpm: 1.294, fgImpact: 0.639, ftImpact: 0.683, to: -1.278 } },
          { name: "Jalen Duren", min: 17, pts: 11, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: 0.36, zScores: { pts: 0.153, reb: 0.721, ast: 0.284, stl: -0.767, blk: 0.68, tpm: 0.591, fgImpact: -0.537, ftImpact: -0.235, to: -0.528 } },
          { name: "Ausar Thompson", min: 28, pts: 12, reb: 11, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 2.34, zScores: { pts: 0.278, reb: 2.277, ast: 1.073, stl: 1.384, blk: -0.486, tpm: -0.816, fgImpact: 0.992, ftImpact: -1.838, to: -0.528 } },
          { name: "Daniss Jenkins", min: 31, pts: 14, reb: 5, ast: 5, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 1.89, zScores: { pts: 0.528, reb: 0.41, ast: 1.073, stl: -0.767, blk: 0.68, tpm: 0.591, fgImpact: -0.777, ftImpact: 0.683, to: -0.528 } },
          { name: "Tolu Smith", min: 16, pts: 0, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.224, reb: 0.721, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.415, ftImpact: 0, to: 0.973 } },
          { name: "Ronald Holland II", min: 21, pts: 11, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 0.29, zScores: { pts: 0.153, reb: -0.213, ast: -0.11, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -0.48, ftImpact: 0.683, to: -0.528 } },
          { name: "Kevin Huerter", min: 22, pts: 10, reb: 3, ast: 3, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -0.18, zScores: { pts: 0.028, reb: -0.213, ast: 0.284, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -0.126, ftImpact: 0.342, to: -1.278 } },
          { name: "Elijah Harkless", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Chaz Lanier", min: 23, pts: 14, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.12, zScores: { pts: 0.528, reb: -0.835, ast: 0.284, stl: 0.308, blk: -0.486, tpm: 1.998, fgImpact: 1.346, ftImpact: 0, to: 0.973 } },
          { name: "Ebuka Okorie", min: 19, pts: 4, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -0.723, reb: -1.146, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.948, ftImpact: 0, to: -0.528 } }
        ]
      }
    },
      {
      id: "401910120",
      line: "Golden State Warriors 106 @ Indiana Pacers 129 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 106,
        players: [
          { name: "Draymond Green", min: 25, pts: 0, reb: 2, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.224, reb: -0.524, ast: 1.073, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -1.415, ftImpact: 0, to: -0.528 } },
          { name: "Gui Santos", min: 25, pts: 16, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 1.48, zScores: { pts: 0.778, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.342, ftImpact: 0.683, to: 0.973 } },
          { name: "Yaxel Lendeborg", min: 29, pts: 15, reb: 5, ast: 4, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 16, ftm: 2, fta: 4, composite: -5.31, zScores: { pts: 0.653, reb: 0.41, ast: 0.679, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.074, ftImpact: -1.838, to: -2.779 } },
          { name: "Charles Bassey", min: 19, pts: 4, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.723, reb: 0.721, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.948, ftImpact: 0, to: 0.973 } },
          { name: "Brandin Podziemski", min: 31, pts: 26, reb: 4, ast: 4, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 11, ftm: 10, fta: 11, composite: 7.71, zScores: { pts: 2.03, reb: 0.099, ast: 0.679, stl: 2.459, blk: -0.486, tpm: 0.591, fgImpact: 1.46, ftImpact: 2.156, to: -1.278 } },
          { name: "Georges Niang", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.29, zScores: { pts: -0.974, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.358, ftImpact: 0, to: 0.223 } },
          { name: "Graham Ike", min: 6, pts: 1, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.16, zScores: { pts: -1.099, reb: -0.835, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: -0.919, to: 0.223 } },
          { name: "Malevy Leons", min: 7, pts: 6, reb: 0, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.35, zScores: { pts: -0.473, reb: -1.146, ast: -0.505, stl: 1.384, blk: 0.68, tpm: -0.113, fgImpact: 0.468, ftImpact: -0.919, to: 0.973 } },
          { name: "Al Horford", min: 15, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.598, reb: -1.146, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.114, ftImpact: 0, to: 0.223 } },
          { name: "Gary Payton II", min: 17, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.723, reb: 0.099, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.24, ftImpact: 0, to: 0.223 } },
          { name: "Brandon Williams", min: 17, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 0.91, zScores: { pts: 0.153, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.171, ftImpact: 1.367, to: 0.223 } },
          { name: "LJ Cryer", min: 15, pts: 10, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.36, zScores: { pts: 0.028, reb: 0.099, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.171, ftImpact: 0.683, to: 0.223 } },
          { name: "Will Richard", min: 21, pts: 6, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.43, zScores: { pts: -0.473, reb: -0.213, ast: -0.9, stl: 1.384, blk: 0.68, tpm: -0.816, fgImpact: 0.114, ftImpact: 0.683, to: 0.973 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 129,
        players: [
          { name: "Pascal Siakam", min: 23, pts: 14, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 1.07, zScores: { pts: 0.528, reb: -0.524, ast: -0.11, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: 0.639, ftImpact: -0.235, to: 0.973 } },
          { name: "Ivica Zubac", min: 24, pts: 7, reb: 8, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -1.78, zScores: { pts: -0.348, reb: 1.344, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.525, ftImpact: -0.919, to: -1.278 } },
          { name: "Andrew Nembhard", min: 29, pts: 8, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: -0.223, reb: -0.524, ast: 1.468, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 1.289, ftImpact: 0, to: -0.528 } },
          { name: "Aaron Nesmith", min: 23, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: 0.403, reb: -0.835, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 1.346, ftImpact: 0, to: -2.029 } },
          { name: "Tyrese Haliburton", min: 19, pts: 13, reb: 2, ast: 7, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 0.33, zScores: { pts: 0.403, reb: -0.524, ast: 1.863, stl: -0.767, blk: 0.68, tpm: 0.591, fgImpact: 0.285, ftImpact: -0.919, to: -1.278 } },
          { name: "Larry Nance Jr.", min: 10, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.43, zScores: { pts: -0.974, reb: -0.835, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0.683, to: 0.973 } },
          { name: "Obi Toppin", min: 24, pts: 15, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 5.26, zScores: { pts: 0.653, reb: 0.099, ast: -0.11, stl: 0.308, blk: 0.68, tpm: 1.294, fgImpact: 2.111, ftImpact: 0, to: 0.223 } },
          { name: "Jalen Slawson", min: 21, pts: 5, reb: 7, ast: 4, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3, zScores: { pts: -0.598, reb: 1.032, ast: 0.679, stl: 1.384, blk: 0.68, tpm: -0.113, fgImpact: 0.468, ftImpact: 0, to: -0.528 } },
          { name: "Jarace Walker", min: 10, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.8, zScores: { pts: -0.473, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.468, ftImpact: 0.683, to: 0.223 } },
          { name: "Jay Huff", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 3, composite: -2.83, zScores: { pts: -0.598, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: 1.025, to: 0.223 } },
          { name: "T.J. McConnell", min: 16, pts: 8, reb: 3, ast: 7, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: -0.223, reb: -0.213, ast: 1.863, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.582, ftImpact: 0, to: -0.528 } },
          { name: "Kelly Oubre Jr.", min: 30, pts: 33, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 8, fgm: 12, fga: 18, ftm: 1, fta: 1, composite: 9.56, zScores: { pts: 2.906, reb: -0.524, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 4.811, fgImpact: 2.806, ftImpact: 0.342, to: 0.973 } }
        ]
      }
    },
      {
      id: "401910121",
      line: "Cleveland Cavaliers 130 @ Orlando Magic 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 130,
        players: [
          { name: "Jarrett Allen", min: 28, pts: 14, reb: 7, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 4, fta: 6, composite: 1.4, zScores: { pts: 0.528, reb: 1.032, ast: 0.284, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.639, ftImpact: -1.154, to: 0.973 } },
          { name: "Evan Mobley", min: 35, pts: 24, reb: 12, ast: 2, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 10, fga: 17, ftm: 1, fta: 2, composite: 7.15, zScores: { pts: 1.78, reb: 2.588, ast: -0.11, stl: -0.767, blk: 0.68, tpm: 1.294, fgImpact: 1.631, ftImpact: -0.919, to: 0.973 } },
          { name: "James Harden", min: 33, pts: 26, reb: 4, ast: 7, stl: 3, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 15, ftm: 6, fta: 6, composite: 9.54, zScores: { pts: 2.03, reb: 0.099, ast: 1.863, stl: 2.459, blk: -0.486, tpm: 1.998, fgImpact: 0.809, ftImpact: 2.05, to: -1.278 } },
          { name: "Donovan Mitchell", min: 34, pts: 18, reb: 3, ast: 7, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 15, ftm: 3, fta: 4, composite: 3.06, zScores: { pts: 1.029, reb: -0.213, ast: 1.863, stl: 0.308, blk: -0.486, tpm: 1.294, fgImpact: -0.72, ftImpact: -0.235, to: 0.223 } },
          { name: "Sam Merrill", min: 30, pts: 12, reb: 3, ast: 2, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.57, zScores: { pts: 0.278, reb: -0.213, ast: -0.11, stl: 1.384, blk: 0.68, tpm: 1.998, fgImpact: 0.582, ftImpact: 0, to: 0.973 } },
          { name: "Mario Hezonja", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -3.95, zScores: { pts: -0.849, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: 0.342, to: 0.973 } },
          { name: "Thomas Bryant", min: 15, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.64, zScores: { pts: -0.598, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.057, ftImpact: 0.683, to: 0.223 } },
          { name: "Norchad Omier", min: 3, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -0.974, reb: -1.146, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.411, ftImpact: 0, to: -0.528 } },
          { name: "Peyton Watson", min: 18, pts: 7, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.36, zScores: { pts: -0.348, reb: 0.099, ast: -0.505, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -1.301, ftImpact: 0.683, to: 0.223 } },
          { name: "Jaylon Tyson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Craig Porter Jr.", min: 17, pts: 11, reb: 3, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 4.72, zScores: { pts: 0.153, reb: -0.213, ast: 0.284, stl: 1.384, blk: 0.68, tpm: -0.113, fgImpact: 1.643, ftImpact: 0.683, to: 0.223 } },
          { name: "Tyrese Proctor", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.224, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Meleek Thomas", min: 18, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.223, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.525, ftImpact: 0, to: -1.278 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 112,
        players: [
          { name: "Tristan da Silva", min: 25, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -0.348, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.598, ftImpact: 0, to: 0.223 } },
          { name: "Wendell Carter Jr.", min: 21, pts: 11, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.55, zScores: { pts: 0.153, reb: 1.344, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 0.935, ftImpact: 0, to: 0.973 } },
          { name: "Goga Bitadze", min: 32, pts: 9, reb: 9, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: -0.098, reb: 1.655, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -0.48, ftImpact: -0.919, to: 0.973 } },
          { name: "Desmond Bane", min: 31, pts: 22, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 7, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 4.12, zScores: { pts: 1.529, reb: -0.213, ast: 0.284, stl: -0.767, blk: -0.486, tpm: 4.108, fgImpact: 1.106, ftImpact: -0.919, to: -0.528 } },
          { name: "Jalen Suggs", min: 26, pts: 11, reb: 3, ast: 7, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 12, ftm: 6, fta: 6, composite: -1.93, zScores: { pts: 0.153, reb: -0.213, ast: 1.863, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -2.717, ftImpact: 2.05, to: -2.779 } },
          { name: "Jamal Cain", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.51, zScores: { pts: -1.099, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: -0.919, to: 0.973 } },
          { name: "Nikola Vucevic", min: 12, pts: 13, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 2.3, zScores: { pts: 0.403, reb: 0.721, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.992, ftImpact: 0.683, to: 0.973 } },
          { name: "Colin Castleton", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -2.93, zScores: { pts: -0.849, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.411, ftImpact: 0.342, to: 0.973 } },
          { name: "Jevon Carter", min: 19, pts: 9, reb: 0, ast: 3, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.33, zScores: { pts: -0.098, reb: -1.146, ast: 0.284, stl: 2.459, blk: -0.486, tpm: 0.591, fgImpact: 0.171, ftImpact: -0.919, to: -0.528 } },
          { name: "Kevin Porter Jr.", min: 21, pts: 15, reb: 4, ast: 6, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 2.38, zScores: { pts: 0.653, reb: 0.099, ast: 1.468, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 1.757, ftImpact: 0.342, to: -1.278 } },
          { name: "Alex Morales", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.224, reb: -1.146, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Anthony Black", min: 31, pts: 7, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 5, fta: 7, composite: -1.37, zScores: { pts: -0.348, reb: -0.213, ast: -0.505, stl: 1.384, blk: 0.68, tpm: -0.816, fgImpact: -1.712, ftImpact: -0.812, to: 0.973 } },
          { name: "Jase Richardson", min: 8, pts: 4, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.723, reb: -0.524, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.822, ftImpact: 0, to: 0.223 } }
        ]
      }
    },
      {
      id: "401910122",
      line: "Dallas Mavericks 124 @ Brooklyn Nets 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 124,
        players: [
          { name: "Caleb Martin", min: 36, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 0.44, zScores: { pts: 0.153, reb: 0.099, ast: -0.11, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 0.582, ftImpact: -0.919, to: 0.223 } },
          { name: "Daniel Gafford", min: 30, pts: 9, reb: 7, ast: 3, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: -0.88, zScores: { pts: -0.098, reb: 1.032, ast: 0.284, stl: -0.767, blk: 1.845, tpm: -0.816, fgImpact: 0.171, ftImpact: -2.756, to: 0.223 } },
          { name: "Morez Johnson Jr.", min: 30, pts: 12, reb: 9, ast: 1, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: 0.278, reb: 1.655, ast: -0.505, stl: 1.384, blk: 1.845, tpm: -0.816, fgImpact: 0.342, ftImpact: 0, to: 0.223 } },
          { name: "Cooper Flagg", min: 41, pts: 35, reb: 7, ast: 13, stl: 4, blk: 1, to: 3, tpm: 1, fgm: 8, fga: 16, ftm: 18, fta: 20, composite: 15.33, zScores: { pts: 3.156, reb: 1.032, ast: 4.23, stl: 3.535, blk: 0.68, tpm: -0.113, fgImpact: 0.455, ftImpact: 3.629, to: -1.278 } },
          { name: "Kyrie Irving", min: 20, pts: 5, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.598, reb: -0.524, ast: 0.679, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.655, ftImpact: 0, to: 0.223 } },
          { name: "Naji Marshall", min: 29, pts: 24, reb: 0, ast: 1, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 7, fta: 8, composite: 5.46, zScores: { pts: 1.78, reb: -1.146, ast: -0.505, stl: 2.459, blk: -0.486, tpm: 1.294, fgImpact: 1.46, ftImpact: 1.131, to: -0.528 } },
          { name: "Santi Aldama", min: 15, pts: 10, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 1, fta: 1, composite: 1.05, zScores: { pts: 0.028, reb: -0.835, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: 1.643, ftImpact: 0.342, to: 0.973 } },
          { name: "Zaccharie Risacher", min: 26, pts: 13, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 1.49, zScores: { pts: 0.403, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 1.7, ftImpact: -0.577, to: 0.973 } },
          { name: "Max Christie", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Walter Clayton Jr.", min: 9, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.86, zScores: { pts: -0.598, reb: -1.146, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.297, ftImpact: 0.683, to: 0.973 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 118,
        players: [
          { name: "Julius Randle", min: 35, pts: 28, reb: 5, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 9, fga: 14, ftm: 8, fta: 8, composite: 7.85, zScores: { pts: 2.28, reb: 0.41, ast: 0.284, stl: 1.384, blk: -0.486, tpm: 0.591, fgImpact: 1.928, ftImpact: 2.734, to: -1.278 } },
          { name: "Trey Murphy III", min: 33, pts: 19, reb: 5, ast: 3, stl: 0, blk: 1, to: 4, tpm: 4, fgm: 6, fga: 14, ftm: 3, fta: 3, composite: 2.39, zScores: { pts: 1.154, reb: 0.41, ast: 0.284, stl: -0.767, blk: 0.68, tpm: 1.998, fgImpact: -0.366, ftImpact: 1.025, to: -2.029 } },
          { name: "Danny Wolf", min: 32, pts: 10, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: 0.028, reb: 0.099, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.935, ftImpact: 0, to: -1.278 } },
          { name: "Day'Ron Sharpe", min: 34, pts: 9, reb: 11, ast: 6, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 5.63, zScores: { pts: -0.098, reb: 2.277, ast: 1.468, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: -0.183, ftImpact: 1.025, to: 0.973 } },
          { name: "Mikel Brown Jr.", min: 31, pts: 21, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 16, ftm: 2, fta: 2, composite: 2.75, zScores: { pts: 1.404, reb: -0.524, ast: -0.505, stl: 0.308, blk: -0.486, tpm: 2.701, fgImpact: -0.309, ftImpact: 0.683, to: -0.528 } },
          { name: "Grant Nelson", min: 14, pts: 2, reb: 6, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: -0.974, reb: 0.721, ast: 0.679, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 0.057, ftImpact: 0, to: 0.223 } },
          { name: "Noah Clowney", min: 19, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.849, reb: -0.213, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: -1.005, ftImpact: 0, to: 0.973 } },
          { name: "Jordan Poole", min: 16, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.223, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: -0.183, ftImpact: 0, to: -0.528 } },
          { name: "Keon Ellis", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -0.974, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: 0, to: 0.973 } },
          { name: "Egor Demin", min: 21, pts: 16, reb: 0, ast: 2, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: -0.03, zScores: { pts: 0.778, reb: -1.146, ast: -0.11, stl: 0.308, blk: -0.486, tpm: 1.998, fgImpact: -0.777, ftImpact: 0.683, to: -1.278 } }
        ]
      }
    },
      {
      id: "401910123",
      line: "San Antonio Spurs 106 @ Toronto Raptors 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 106,
        players: [
          { name: "Julian Champagnie", min: 31, pts: 6, reb: 7, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 1.35, zScores: { pts: -0.473, reb: 1.032, ast: -0.11, stl: 0.308, blk: 0.68, tpm: 0.591, fgImpact: -1.655, ftImpact: 0, to: 0.973 } },
          { name: "Victor Wembanyama", min: 27, pts: 26, reb: 16, ast: 3, stl: 0, blk: 8, to: 2, tpm: 2, fgm: 10, fga: 20, ftm: 4, fta: 4, composite: 16.22, zScores: { pts: 2.03, reb: 3.833, ast: 0.284, stl: -0.767, blk: 8.837, tpm: 0.591, fgImpact: 0.569, ftImpact: 1.367, to: -0.528 } },
          { name: "Devin Vassell", min: 27, pts: 13, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 3.13, zScores: { pts: 0.403, reb: -0.524, ast: 0.284, stl: 1.384, blk: -0.486, tpm: 0.591, fgImpact: 0.228, ftImpact: 1.025, to: 0.223 } },
          { name: "Stephon Castle", min: 28, pts: 21, reb: 2, ast: 8, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 13, ftm: 5, fta: 6, composite: 4.75, zScores: { pts: 1.404, reb: -0.524, ast: 2.257, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 1.517, ftImpact: 0.448, to: -0.528 } },
          { name: "Dylan Harper", min: 32, pts: 17, reb: 4, ast: 7, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 18, ftm: 0, fta: 0, composite: 1.04, zScores: { pts: 0.904, reb: 0.099, ast: 1.863, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -0.252, ftImpact: 0, to: -1.278 } },
          { name: "Harrison Barnes", min: 14, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.43, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.061, ftImpact: 0, to: 0.973 } },
          { name: "David Jones Garcia", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Carter Bryant", min: 28, pts: 10, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.42, zScores: { pts: 0.028, reb: -0.524, ast: -0.9, stl: 1.384, blk: -0.486, tpm: 0.591, fgImpact: 0.171, ftImpact: 0.683, to: -0.528 } },
          { name: "Maliq Brown", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Tarris Reed Jr.", min: 20, pts: 6, reb: 8, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.473, reb: 1.344, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.171, ftImpact: 0, to: -2.029 } },
          { name: "Jordan McLaughlin", min: 17, pts: 4, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.723, reb: 0.721, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.114, ftImpact: 0, to: 0.973 } },
          { name: "Ja'Kobi Gillespie", min: 11, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -0.849, reb: -1.146, ast: -0.9, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -0.297, ftImpact: 0, to: 0.223 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 93,
        players: [
          { name: "RJ Barrett", min: 33, pts: 17, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 7, composite: -2.33, zScores: { pts: 0.904, reb: 0.099, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.285, ftImpact: -0.812, to: -2.029 } },
          { name: "Scottie Barnes", min: 27, pts: 15, reb: 4, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 5, fta: 6, composite: -0.02, zScores: { pts: 0.653, reb: 0.099, ast: 0.284, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -0.069, ftImpact: 0.448, to: -0.528 } },
          { name: "Allen Graves", min: 32, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.723, reb: 1.032, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.301, ftImpact: 0, to: 0.973 } },
          { name: "Jakob Poeltl", min: 30, pts: 24, reb: 4, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 11, fga: 16, ftm: 2, fta: 5, composite: 0.67, zScores: { pts: 1.78, reb: 0.099, ast: -0.505, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 2.749, ftImpact: -3.098, to: -0.528 } },
          { name: "Immanuel Quickley", min: 28, pts: 9, reb: 5, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: -0.098, reb: 0.41, ast: 1.468, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.188, ftImpact: 0, to: 0.223 } },
          { name: "Kyle Anderson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Nate Bittle", min: 7, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.224, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0, to: 0.973 } },
          { name: "Malachi Smith", min: 13, pts: 6, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.18, zScores: { pts: -0.473, reb: -0.835, ast: -0.9, stl: 2.459, blk: -0.486, tpm: -0.113, fgImpact: 0.468, ftImpact: -0.919, to: 0.973 } },
          { name: "Jamal Shead", min: 20, pts: 3, reb: 3, ast: 8, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -0.87, zScores: { pts: -0.849, reb: -0.213, ast: 2.257, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -1.061, ftImpact: -0.235, to: 0.223 } },
          { name: "Ja'Kobe Walter", min: 32, pts: 12, reb: 2, ast: 4, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 3, fta: 3, composite: 1.97, zScores: { pts: 0.278, reb: -0.524, ast: 0.679, stl: 0.308, blk: 0.68, tpm: 1.294, fgImpact: -1.244, ftImpact: 1.025, to: -0.528 } },
          { name: "Alijah Martin", min: 16, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -5.77, zScores: { pts: -0.849, reb: 0.099, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.358, ftImpact: -0.919, to: 0.223 } }
        ]
      }
    },
      {
      id: "401910124",
      line: "Utah Jazz 96 @ Chicago Bulls 131 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 96,
        players: [
          { name: "Lauri Markkanen", min: 26, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 12, ftm: 2, fta: 5, composite: -4.77, zScores: { pts: 0.153, reb: 0.721, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -1.952, ftImpact: -3.098, to: -0.528 } },
          { name: "Jusuf Nurkic", min: 22, pts: 6, reb: 5, ast: 2, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -2.86, zScores: { pts: -0.473, reb: 0.41, ast: -0.11, stl: 1.384, blk: -0.486, tpm: -0.816, fgImpact: 0.525, ftImpact: -1.26, to: -2.029 } },
          { name: "Svi Mykhailiuk", min: 21, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.849, reb: -0.835, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.005, ftImpact: 0, to: 0.973 } },
          { name: "Keyonte George", min: 28, pts: 17, reb: 2, ast: 2, stl: 0, blk: 0, to: 5, tpm: 4, fgm: 5, fga: 12, ftm: 3, fta: 3, composite: -1.16, zScores: { pts: 0.904, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.998, fgImpact: -0.423, ftImpact: 1.025, to: -2.779 } },
          { name: "Ace Bailey", min: 30, pts: 14, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 1, fta: 3, composite: -2.72, zScores: { pts: 0.528, reb: -0.835, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.342, ftImpact: -2.179, to: 0.223 } },
          { name: "Jaren Jackson Jr.", min: 16, pts: 12, reb: 1, ast: 1, stl: 4, blk: 3, to: 2, tpm: 1, fgm: 5, fga: 13, ftm: 1, fta: 1, composite: 4.41, zScores: { pts: 0.278, reb: -0.835, ast: -0.505, stl: 3.535, blk: 3.01, tpm: -0.113, fgImpact: -0.777, ftImpact: 0.342, to: -0.528 } },
          { name: "Kyle Filipowski", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.51, zScores: { pts: -1.099, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: -0.919, to: 0.973 } },
          { name: "Brice Sensabaugh", min: 25, pts: 13, reb: 13, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 1.92, zScores: { pts: 0.403, reb: 2.9, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.777, ftImpact: 0.683, to: 0.973 } },
          { name: "Mo Bamba", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Jaxson Hayes", min: 16, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.25, zScores: { pts: -0.974, reb: -0.524, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.651, ftImpact: 0, to: -0.528 } },
          { name: "Josh Okogie", min: 11, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.85, zScores: { pts: -0.598, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.822, ftImpact: -1.26, to: 0.973 } },
          { name: "Cam Thomas", min: 16, pts: 7, reb: 2, ast: 7, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -1.21, zScores: { pts: -0.348, reb: -0.524, ast: 1.863, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.183, ftImpact: -0.919, to: 0.973 } },
          { name: "Isaiah Collier", min: 16, pts: 5, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.05, zScores: { pts: -0.598, reb: -0.835, ast: 0.679, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.468, ftImpact: -0.919, to: 0.223 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 131,
        players: [
          { name: "Jalen Smith", min: 24, pts: 12, reb: 8, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 3.55, zScores: { pts: 0.278, reb: 1.344, ast: 0.679, stl: 0.308, blk: 0.68, tpm: 0.591, fgImpact: -0.48, ftImpact: 0.683, to: -0.528 } },
          { name: "Isaac Okoro", min: 26, pts: 15, reb: 2, ast: 1, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 3.93, zScores: { pts: 0.653, reb: -0.524, ast: -0.505, stl: 3.535, blk: -0.486, tpm: 0.591, fgImpact: 2.111, ftImpact: -0.919, to: -0.528 } },
          { name: "Matas Buzelis", min: 28, pts: 19, reb: 3, ast: 4, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 5.92, zScores: { pts: 1.154, reb: -0.213, ast: 0.679, stl: -0.767, blk: 1.845, tpm: 1.294, fgImpact: 0.342, ftImpact: 1.367, to: 0.223 } },
          { name: "Norman Powell", min: 25, pts: 14, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 1.63, zScores: { pts: 0.528, reb: -0.524, ast: -0.11, stl: -0.767, blk: 0.68, tpm: 0.591, fgImpact: -0.423, ftImpact: 0.683, to: 0.973 } },
          { name: "Josh Giddey", min: 26, pts: 9, reb: 10, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.45, zScores: { pts: -0.098, reb: 1.966, ast: 1.468, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.935, ftImpact: 0, to: -0.528 } },
          { name: "Zach Collins", min: 6, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.974, reb: 0.41, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: 0, to: 0.973 } },
          { name: "Drew Peterson", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.974, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.057, ftImpact: 0, to: 0.973 } },
          { name: "Patrick Williams", min: 21, pts: 11, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 3.19, zScores: { pts: 0.153, reb: -0.213, ast: -0.9, stl: 1.384, blk: 0.68, tpm: 0.591, fgImpact: 0.935, ftImpact: 0.342, to: 0.223 } },
          { name: "Leonard Miller", min: 7, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -3.43, zScores: { pts: -0.348, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.114, ftImpact: -0.235, to: 0.223 } },
          { name: "Noa Essengue", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -6.16, zScores: { pts: -0.849, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.297, ftImpact: -2.179, to: 0.973 } },
          { name: "Nic Claxton", min: 18, pts: 6, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.37, zScores: { pts: -0.473, reb: 0.41, ast: -0.505, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.878, ftImpact: 0, to: 0.223 } },
          { name: "Buddy Hield", min: 16, pts: 16, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 4.59, zScores: { pts: 0.778, reb: 0.41, ast: 0.284, stl: -0.767, blk: -0.486, tpm: 1.998, fgImpact: 1.403, ftImpact: 0, to: 0.973 } },
          { name: "Tre Jones", min: 17, pts: 13, reb: 0, ast: 11, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 1.77, zScores: { pts: 0.403, reb: -1.146, ast: 3.441, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 1.757, ftImpact: 0.342, to: -2.029 } },
          { name: "Dailyn Swain", min: 13, pts: 2, reb: 3, ast: 5, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.974, reb: -0.213, ast: 1.073, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -1.358, ftImpact: 0, to: 0.973 } }
        ]
      }
    },
      {
      id: "401910125",
      line: "Miami Heat 106 @ Memphis Grizzlies 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 106,
        players: [
          { name: "Giannis Antetokounmpo", min: 34, pts: 12, reb: 20, ast: 3, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 4, composite: 2.85, zScores: { pts: 0.278, reb: 5.078, ast: 0.284, stl: 0.308, blk: 1.845, tpm: -0.816, fgImpact: 0.695, ftImpact: -5.042, to: 0.223 } },
          { name: "Bam Adebayo", min: 38, pts: 30, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 10, fga: 19, ftm: 8, fta: 8, composite: 7.05, zScores: { pts: 2.531, reb: 0.41, ast: -0.505, stl: 1.384, blk: -0.486, tpm: 0.591, fgImpact: 0.923, ftImpact: 2.734, to: -0.528 } },
          { name: "Klay Thompson", min: 22, pts: 11, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: 0.153, reb: -0.524, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: -0.834, ftImpact: 0, to: 0.973 } },
          { name: "Davion Mitchell", min: 37, pts: 16, reb: 6, ast: 10, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 14, ftm: 1, fta: 1, composite: 4.88, zScores: { pts: 0.778, reb: 0.721, ast: 3.046, stl: 0.308, blk: 0.68, tpm: -0.113, fgImpact: 0.399, ftImpact: 0.342, to: -1.278 } },
          { name: "Pelle Larsson", min: 30, pts: 8, reb: 4, ast: 5, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -2.71, zScores: { pts: -0.223, reb: 0.099, ast: 1.073, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: -1.655, ftImpact: 0.683, to: -2.029 } },
          { name: "Andrew Wiggins", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -0.849, reb: -0.524, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -1.712, ftImpact: 0, to: 0.973 } },
          { name: "Bobby Portis", min: 16, pts: 6, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.473, reb: 0.099, ast: -0.505, stl: 0.308, blk: 0.68, tpm: 0.591, fgImpact: -0.24, ftImpact: 0, to: 0.973 } },
          { name: "Nikola Jovic", min: 9, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.473, reb: -1.146, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.822, ftImpact: 0, to: -0.528 } },
          { name: "Dru Smith", min: 10, pts: 0, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.224, reb: -0.835, ast: 0.679, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: -0.528 } },
          { name: "Ryan Conwell", min: 27, pts: 14, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 0.82, zScores: { pts: 0.528, reb: -1.146, ast: -0.505, stl: 1.384, blk: -0.486, tpm: 1.998, fgImpact: -0.423, ftImpact: 0, to: -0.528 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 113,
        players: [
          { name: "Kris Murray", min: 31, pts: 7, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.07, zScores: { pts: -0.348, reb: 0.721, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.878, ftImpact: 0, to: 0.223 } },
          { name: "Cedric Coward", min: 33, pts: 27, reb: 10, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 12, fga: 22, ftm: 1, fta: 2, composite: 3.33, zScores: { pts: 2.155, reb: 1.966, ast: 0.679, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 1.391, ftImpact: -0.919, to: -1.278 } },
          { name: "Jaylen Wells", min: 24, pts: 11, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 15, ftm: 1, fta: 1, composite: -0.07, zScores: { pts: 0.153, reb: 0.41, ast: -0.11, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: -2.249, ftImpact: 0.342, to: 0.973 } },
          { name: "Zach Edey", min: 26, pts: 6, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.14, zScores: { pts: -0.473, reb: 0.721, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -0.24, ftImpact: 0.683, to: 0.973 } },
          { name: "Cam Spencer", min: 32, pts: 20, reb: 4, ast: 11, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 15, ftm: 7, fta: 8, composite: 7.21, zScores: { pts: 1.279, reb: 0.099, ast: 3.441, stl: 2.459, blk: -0.486, tpm: 1.294, fgImpact: -1.484, ftImpact: 1.131, to: -0.528 } },
          { name: "Jerami Grant", min: 21, pts: 11, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: -2.91, zScores: { pts: 0.153, reb: -1.146, ast: 0.284, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.48, ftImpact: -0.577, to: 0.223 } },
          { name: "Taylor Hendricks", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.974, reb: -0.524, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: -0.297, ftImpact: 0, to: 0.973 } },
          { name: "Isaiah Stewart", min: 20, pts: 11, reb: 5, ast: 0, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 1.7, zScores: { pts: 0.153, reb: 0.41, ast: -0.9, stl: 0.308, blk: 1.845, tpm: 0.591, fgImpact: 0.228, ftImpact: 0.342, to: -1.278 } },
          { name: "Scotty Pippen Jr.", min: 12, pts: 3, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.849, reb: 0.099, ast: -0.11, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -0.297, ftImpact: 0, to: -1.278 } },
          { name: "Jahmai Mashack", min: 12, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -1.05, zScores: { pts: -0.723, reb: -0.524, ast: -0.505, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 0.822, ftImpact: -1.26, to: 0.973 } },
          { name: "Javon Small", min: 17, pts: 11, reb: 1, ast: 6, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: 0.153, reb: -0.835, ast: 1.468, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 0.582, ftImpact: 0, to: -1.278 } }
        ]
      }
    },
      {
      id: "401910126",
      line: "New York Knicks 114 @ New Orleans Pelicans 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 114,
        players: [
          { name: "OG Anunoby", min: 34, pts: 20, reb: 10, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 16, ftm: 4, fta: 4, composite: 3.75, zScores: { pts: 1.279, reb: 1.966, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: -0.309, ftImpact: 1.367, to: 0.223 } },
          { name: "Karl-Anthony Towns", min: 36, pts: 16, reb: 11, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 5, fta: 6, composite: 4.09, zScores: { pts: 0.778, reb: 2.277, ast: 0.679, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: 0.639, ftImpact: 0.448, to: -0.528 } },
          { name: "Josh Hart", min: 35, pts: 18, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 4.79, zScores: { pts: 1.029, reb: 0.099, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 2.701, fgImpact: 1.757, ftImpact: 0.342, to: 0.223 } },
          { name: "Mikal Bridges", min: 32, pts: 5, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 13, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -0.598, reb: -0.835, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -3.071, ftImpact: 0, to: -0.528 } },
          { name: "Jalen Brunson", min: 39, pts: 25, reb: 1, ast: 12, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 16, ftm: 8, fta: 9, composite: 3.44, zScores: { pts: 1.905, reb: -0.835, ast: 3.836, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.455, ftImpact: 1.473, to: -2.029 } },
          { name: "Tyler Nickel", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Dalton Knecht", min: 12, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.348, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.878, ftImpact: 0, to: 0.223 } },
          { name: "James Wiseman", min: 12, pts: 4, reb: 6, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 4, composite: -6.58, zScores: { pts: -0.723, reb: 0.721, ast: -0.9, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 0.468, ftImpact: -5.042, to: -1.278 } },
          { name: "Landry Shamet", min: 29, pts: 17, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 4.19, zScores: { pts: 0.904, reb: -0.213, ast: -0.505, stl: 0.308, blk: 0.68, tpm: 1.998, fgImpact: 0.285, ftImpact: -0.235, to: 0.973 } },
          { name: "Jose Alvarado", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Tyler Kolek", min: 9, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.974, reb: -1.146, ast: 0.284, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.057, ftImpact: 0, to: 0.223 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 113,
        players: [
          { name: "Michael Porter Jr.", min: 31, pts: 15, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 2.8, zScores: { pts: 0.653, reb: 0.41, ast: -0.505, stl: -0.767, blk: 0.68, tpm: 1.294, fgImpact: 0.639, ftImpact: -0.577, to: 0.973 } },
          { name: "Zion Williamson", min: 36, pts: 28, reb: 5, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 9, fga: 16, ftm: 10, fta: 12, composite: 1.76, zScores: { pts: 2.28, reb: 0.41, ast: -0.11, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 1.22, ftImpact: 0.896, to: -2.029 } },
          { name: "Yves Missi", min: 20, pts: 4, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.57, zScores: { pts: -0.723, reb: -0.835, ast: -0.9, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: 0.057, ftImpact: 0.683, to: 0.973 } },
          { name: "Jalen Green", min: 29, pts: 18, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 3, fta: 5, composite: 1.41, zScores: { pts: 1.029, reb: -0.524, ast: 1.468, stl: 0.308, blk: -0.486, tpm: 1.294, fgImpact: 0.342, ftImpact: -1.496, to: -0.528 } },
          { name: "Jeremiah Fears", min: 29, pts: 12, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 0.23, zScores: { pts: 0.278, reb: 0.41, ast: 1.073, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: -0.48, ftImpact: -0.235, to: -0.528 } },
          { name: "Herbert Jones", min: 29, pts: 9, reb: 3, ast: 0, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.02, zScores: { pts: -0.098, reb: -0.213, ast: -0.9, stl: 2.459, blk: -0.486, tpm: -0.113, fgImpact: -0.537, ftImpact: 0.683, to: 0.223 } },
          { name: "Saddiq Bey", min: 24, pts: 15, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 1, composite: 1.91, zScores: { pts: 0.653, reb: 0.41, ast: -0.505, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.695, ftImpact: 0.342, to: 0.973 } },
          { name: "Trendon Watford", min: 15, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.473, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 0.114, ftImpact: 0, to: 0.223 } },
          { name: "Derik Queen", min: 18, pts: 6, reb: 5, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 0.73, zScores: { pts: -0.473, reb: 0.41, ast: -0.505, stl: 0.308, blk: 1.845, tpm: -0.816, fgImpact: -0.948, ftImpact: 0.683, to: 0.223 } },
          { name: "Bryce McGowens", min: 7, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.224, reb: -0.835, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } }
        ]
      }
    },
      {
      id: "401910127",
      line: "Sacramento Kings 102 @ Oklahoma City Thunder 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 102,
        players: [
          { name: "Domantas Sabonis", min: 21, pts: 12, reb: 10, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 0.03, zScores: { pts: 0.278, reb: 1.966, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.126, ftImpact: 1.367, to: -1.278 } },
          { name: "De'Andre Hunter", min: 33, pts: 14, reb: 7, ast: 1, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.72, zScores: { pts: 0.528, reb: 1.032, ast: -0.505, stl: -0.767, blk: 0.68, tpm: 1.998, fgImpact: 0.285, ftImpact: 0, to: -0.528 } },
          { name: "Keegan Murray", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.78, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -1.415, ftImpact: 0, to: 0.973 } },
          { name: "Zach LaVine", min: 29, pts: 14, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.36, zScores: { pts: 0.528, reb: -0.213, ast: -0.11, stl: 1.384, blk: -0.486, tpm: 1.998, fgImpact: 0.285, ftImpact: 0, to: 0.973 } },
          { name: "Darius Acuff Jr.", min: 34, pts: 10, reb: 3, ast: 7, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 20, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: 0.028, reb: -0.213, ast: 1.863, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: -3.254, ftImpact: 0, to: -1.278 } },
          { name: "Leaky Black", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.224, reb: -0.835, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Precious Achiuwa", min: 17, pts: 12, reb: 8, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 6, composite: 0.23, zScores: { pts: 0.278, reb: 1.344, ast: -0.505, stl: -0.767, blk: 1.845, tpm: -0.816, fgImpact: 1.289, ftImpact: -1.154, to: -1.278 } },
          { name: "Alex Karaban", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Dylan Cardwell", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: 0.973 } },
          { name: "Maxime Raynaud", min: 23, pts: 10, reb: 9, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: 0.028, reb: 1.655, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.992, ftImpact: 0, to: -2.029 } },
          { name: "Gabe Vincent", min: 16, pts: 8, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -4.08, zScores: { pts: -0.223, reb: -1.146, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: -0.537, ftImpact: -0.919, to: 0.223 } },
          { name: "Malik Monk", min: 19, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 4, ftm: 5, fta: 5, composite: 0.66, zScores: { pts: 0.278, reb: -0.524, ast: -0.11, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.878, ftImpact: 1.708, to: -1.278 } },
          { name: "Daeqwon Plowden", min: 7, pts: 3, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.04, zScores: { pts: -0.849, reb: -1.146, ast: -0.505, stl: 1.384, blk: -0.486, tpm: -0.113, fgImpact: -0.297, ftImpact: 0, to: 0.973 } },
          { name: "Emanuel Sharp", min: 19, pts: 7, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: -0.348, reb: -0.835, ast: -0.505, stl: 0.308, blk: 0.68, tpm: -0.113, fgImpact: 0.171, ftImpact: 0, to: 0.973 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 113,
        players: [
          { name: "Aday Mara", min: 31, pts: 21, reb: 8, ast: 2, stl: 2, blk: 5, to: 2, tpm: 0, fgm: 10, fga: 13, ftm: 1, fta: 2, composite: 10.15, zScores: { pts: 1.404, reb: 1.344, ast: -0.11, stl: 1.384, blk: 5.341, tpm: -0.816, fgImpact: 3.046, ftImpact: -0.919, to: -0.528 } },
          { name: "Alex Caruso", min: 8, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.723, reb: -0.213, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.24, ftImpact: 0, to: 0.973 } },
          { name: "Shai Gilgeous-Alexander", min: 30, pts: 27, reb: 5, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 18, ftm: 13, fta: 16, composite: 3.15, zScores: { pts: 2.155, reb: 0.41, ast: 1.073, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: -1.781, ftImpact: 0.661, to: 0.223 } },
          { name: "Jared McCain", min: 29, pts: 16, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: 0.778, reb: -0.835, ast: -0.505, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 1.403, ftImpact: 0.683, to: -0.528 } },
          { name: "Ajay Mitchell", min: 26, pts: 16, reb: 3, ast: 5, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: -1.17, zScores: { pts: 0.778, reb: -0.213, ast: 1.073, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.752, ftImpact: -0.919, to: -1.278 } },
          { name: "Jaylin Williams", min: 21, pts: 0, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: -1.224, reb: 1.344, ast: -0.11, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: -1.061, ftImpact: 0, to: 0.223 } },
          { name: "Brooks Barnhizer", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Kenrich Williams", min: 29, pts: 6, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 2, fta: 4, composite: -4.27, zScores: { pts: -0.473, reb: -0.213, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -2.009, ftImpact: -1.838, to: 0.973 } },
          { name: "Nique Clifford", min: 23, pts: 11, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.65, zScores: { pts: 0.153, reb: 1.032, ast: -0.505, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.285, ftImpact: 0, to: 0.973 } },
          { name: "Josh Dix", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.973 } },
          { name: "Nikola Topic", min: 14, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -4.48, zScores: { pts: -0.473, reb: -0.213, ast: -0.11, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.171, ftImpact: -1.26, to: -0.528 } },
          { name: "Bennett Stirtz", min: 24, pts: 6, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -0.473, reb: -0.213, ast: 0.679, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: -0.24, ftImpact: 0, to: 0.223 } }
        ]
      }
    },
      {
      id: "401910128",
      line: "Milwaukee Bucks 111 @ Houston Rockets 122 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 111,
        players: [
          { name: "Pete Nance", min: 30, pts: 7, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.57, zScores: { pts: -0.348, reb: 0.41, ast: -0.9, stl: -0.767, blk: -0.486, tpm: 0.591, fgImpact: 0.114, ftImpact: 0.342, to: -0.528 } },
          { name: "Kel'el Ware", min: 28, pts: 7, reb: 9, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 13, ftm: 1, fta: 1, composite: 0.02, zScores: { pts: -0.348, reb: 1.655, ast: 0.284, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: -2.306, ftImpact: 0.342, to: 0.223 } },
          { name: "Caris LeVert", min: 21, pts: 5, reb: 3, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 5, fta: 6, composite: -1.17, zScores: { pts: -0.598, reb: -0.213, ast: -0.505, stl: 1.384, blk: 0.68, tpm: -0.816, fgImpact: -1.769, ftImpact: 0.448, to: 0.223 } },
          { name: "Tyler Herro", min: 28, pts: 15, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 5, fga: 18, ftm: 2, fta: 3, composite: -3.57, zScores: { pts: 0.653, reb: -0.524, ast: -0.505, stl: -0.767, blk: 0.68, tpm: 1.294, fgImpact: -2.546, ftImpact: -0.577, to: -1.278 } },
          { name: "Ryan Rollins", min: 23, pts: 16, reb: 3, ast: 5, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 1.81, zScores: { pts: 0.778, reb: -0.213, ast: 1.073, stl: 0.308, blk: 0.68, tpm: -0.113, fgImpact: 1.049, ftImpact: 1.025, to: -2.779 } },
          { name: "Ousmane Dieng", min: 27, pts: 12, reb: 5, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: 0.278, reb: 0.41, ast: 0.679, stl: 0.308, blk: 0.68, tpm: 0.591, fgImpact: -0.48, ftImpact: 0.683, to: -0.528 } },
          { name: "Jericho Sims", min: 21, pts: 4, reb: 7, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 0.61, zScores: { pts: -0.723, reb: 1.032, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.651, ftImpact: 0.683, to: 0.973 } },
          { name: "Gary Trent Jr.", min: 12, pts: 12, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 0.21, zScores: { pts: 0.278, reb: -1.146, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 0.582, ftImpact: 0.342, to: 0.223 } },
          { name: "Cormac Ryan", min: 7, pts: 7, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.86, zScores: { pts: -0.348, reb: -1.146, ast: -0.9, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: 0.822, ftImpact: -0.919, to: 0.223 } },
          { name: "AJ Green", min: 16, pts: 8, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.51, zScores: { pts: -0.223, reb: 0.41, ast: -0.505, stl: 0.308, blk: -0.486, tpm: 0.591, fgImpact: -0.24, ftImpact: 0.683, to: 0.973 } },
          { name: "Brayden Burries", min: 27, pts: 18, reb: 3, ast: 6, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 14, ftm: 3, fta: 4, composite: 4.53, zScores: { pts: 1.029, reb: -0.213, ast: 1.468, stl: 2.459, blk: -0.486, tpm: -0.113, fgImpact: 0.399, ftImpact: -0.235, to: 0.223 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 122,
        players: [
          { name: "Kevin Durant", min: 30, pts: 21, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 14, ftm: 7, fta: 8, composite: 0.86, zScores: { pts: 1.404, reb: -0.835, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.399, ftImpact: 1.131, to: -0.528 } },
          { name: "Jabari Smith Jr.", min: 24, pts: 14, reb: 10, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 3.83, zScores: { pts: 0.528, reb: 1.966, ast: -0.11, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.695, ftImpact: 0.683, to: 0.973 } },
          { name: "Alperen Sengun", min: 26, pts: 15, reb: 6, ast: 5, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 6, composite: 2.89, zScores: { pts: 0.653, reb: 0.721, ast: 1.073, stl: 2.459, blk: 0.68, tpm: -0.816, fgImpact: 1.403, ftImpact: -2.756, to: -0.528 } },
          { name: "Fred VanVleet", min: 24, pts: 11, reb: 3, ast: 5, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.57, zScores: { pts: 0.153, reb: -0.213, ast: 1.073, stl: 1.384, blk: 0.68, tpm: 1.294, fgImpact: 0.228, ftImpact: 0, to: 0.973 } },
          { name: "Amen Thompson", min: 21, pts: 10, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 4, composite: -1.73, zScores: { pts: 0.028, reb: 0.099, ast: 1.073, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 0.582, ftImpact: -3.44, to: 0.223 } },
          { name: "Jae'Sean Tate", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -6.66, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: -1.278 } },
          { name: "Tari Eason", min: 20, pts: 15, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 7, ftm: 2, fta: 3, composite: 2.81, zScores: { pts: 0.653, reb: 0.41, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.113, fgImpact: 2.111, ftImpact: -0.577, to: 0.223 } },
          { name: "Isaiah Crawford", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.224, reb: -0.835, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0, to: 0.973 } },
          { name: "Steven Adams", min: 9, pts: 2, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.974, reb: 0.41, ast: -0.505, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.411, ftImpact: 0, to: -0.528 } },
          { name: "Clint Capela", min: 14, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.723, reb: 0.721, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.24, ftImpact: 0, to: 0.223 } },
          { name: "Marcus Smart", min: 19, pts: 7, reb: 1, ast: 5, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 1.7, zScores: { pts: -0.348, reb: -0.835, ast: 1.073, stl: 0.308, blk: 1.845, tpm: 0.591, fgImpact: -0.24, ftImpact: -0.919, to: 0.223 } },
          { name: "Bogdan Bogdanovic", min: 10, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.224, reb: -1.146, ast: -0.9, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: -0.354, ftImpact: 0, to: -0.528 } },
          { name: "Reed Sheppard", min: 21, pts: 13, reb: 3, ast: 4, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: 5.04, zScores: { pts: 0.403, reb: -0.213, ast: 0.679, stl: 1.384, blk: 0.68, tpm: 0.591, fgImpact: -0.48, ftImpact: 1.025, to: 0.973 } },
          { name: "Bruce Thornton", min: 9, pts: 10, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: -1.35, zScores: { pts: 0.028, reb: -1.146, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.113, fgImpact: 0.878, ftImpact: -0.235, to: 0.223 } }
        ]
      }
    },
      {
      id: "401910129",
      line: "Los Angeles Lakers 121 @ Minnesota Timberwolves 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 121,
        players: [
          { name: "Jake LaRavia", min: 28, pts: 6, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.473, reb: 0.099, ast: 0.679, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.171, ftImpact: 0, to: 0.223 } },
          { name: "Walker Kessler", min: 34, pts: 7, reb: 12, ast: 4, stl: 0, blk: 4, to: 4, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 3.64, zScores: { pts: -0.348, reb: 2.588, ast: 0.679, stl: -0.767, blk: 4.176, tpm: -0.816, fgImpact: -0.183, ftImpact: 0.342, to: -2.029 } },
          { name: "Matisse Thybulle", min: 25, pts: 0, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -1.224, reb: 0.099, ast: -0.11, stl: 1.384, blk: -0.486, tpm: -0.816, fgImpact: -0.708, ftImpact: 0, to: 0.973 } },
          { name: "Luka Doncic", min: 35, pts: 42, reb: 4, ast: 4, stl: 0, blk: 0, to: 5, tpm: 8, fgm: 13, fga: 28, ftm: 8, fta: 10, composite: 5.83, zScores: { pts: 4.033, reb: 0.099, ast: 0.679, stl: -0.767, blk: -0.486, tpm: 4.811, fgImpact: 0.033, ftImpact: 0.213, to: -2.779 } },
          { name: "Austin Reaves", min: 39, pts: 35, reb: 10, ast: 4, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 11, fga: 22, ftm: 8, fta: 8, composite: 10.08, zScores: { pts: 3.156, reb: 1.966, ast: 0.679, stl: -0.767, blk: -0.486, tpm: 2.701, fgImpact: 0.626, ftImpact: 2.734, to: -0.528 } },
          { name: "Sandro Mamukelashvili", min: 17, pts: 4, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.723, reb: -1.146, ast: 0.284, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.948, ftImpact: 0, to: 0.973 } },
          { name: "Ziaire Williams", min: 13, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.849, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.411, ftImpact: 0, to: 0.973 } },
          { name: "Adou Thiero", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.29, zScores: { pts: -0.723, reb: -0.835, ast: -0.9, stl: -0.767, blk: 0.68, tpm: -0.816, fgImpact: 0.411, ftImpact: 0.683, to: 0.973 } },
          { name: "Collin Sexton", min: 11, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -0.473, reb: -0.835, ast: -0.505, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: -0.183, ftImpact: 0, to: 0.223 } },
          { name: "Quentin Grimes", min: 32, pts: 14, reb: 4, ast: 1, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: 3.67, zScores: { pts: 0.528, reb: 0.099, ast: -0.505, stl: 1.384, blk: -0.486, tpm: 1.294, fgImpact: 0.171, ftImpact: 1.708, to: -0.528 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 118,
        players: [
          { name: "Jaden McDaniels", min: 39, pts: 15, reb: 5, ast: 4, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 3.65, zScores: { pts: 0.653, reb: 0.41, ast: 0.679, stl: 0.308, blk: 1.845, tpm: -0.113, fgImpact: 0.399, ftImpact: 0, to: -0.528 } },
          { name: "Jonathan Kuminga", min: 34, pts: 18, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 6, composite: -1.97, zScores: { pts: 1.029, reb: 0.41, ast: -0.11, stl: -0.767, blk: -0.486, tpm: 1.294, fgImpact: 0.695, ftImpact: -2.756, to: -1.278 } },
          { name: "Rudy Gobert", min: 18, pts: 5, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.73, zScores: { pts: -0.598, reb: 0.41, ast: 0.284, stl: 0.308, blk: -0.486, tpm: -0.816, fgImpact: 0.114, ftImpact: -0.919, to: 0.973 } },
          { name: "Ayo Dosunmu", min: 42, pts: 28, reb: 10, ast: 3, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 12, fga: 19, ftm: 3, fta: 4, composite: 8.17, zScores: { pts: 2.28, reb: 1.966, ast: 0.284, stl: 1.384, blk: 0.68, tpm: -0.113, fgImpact: 2.452, ftImpact: -0.235, to: -0.528 } },
          { name: "LaMelo Ball", min: 39, pts: 22, reb: 5, ast: 17, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 27, ftm: 1, fta: 1, composite: 5.9, zScores: { pts: 1.529, reb: 0.41, ast: 5.809, stl: 0.308, blk: -0.486, tpm: 2.701, fgImpact: -3.437, ftImpact: 0.342, to: -1.278 } },
          { name: "Trey Lyles", min: 26, pts: 21, reb: 7, ast: 2, stl: 1, blk: 2, to: 3, tpm: 4, fgm: 7, fga: 9, ftm: 3, fta: 4, composite: 7.13, zScores: { pts: 1.404, reb: 1.032, ast: -0.11, stl: 0.308, blk: 1.845, tpm: 1.998, fgImpact: 2.168, ftImpact: -0.235, to: -1.278 } },
          { name: "Johni Broome", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.974, reb: -0.213, ast: -0.9, stl: -0.767, blk: -0.486, tpm: -0.816, fgImpact: 0.057, ftImpact: 0, to: 0.973 } },
          { name: "Jaylen Clark", min: 17, pts: 5, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3, zScores: { pts: -0.598, reb: -1.146, ast: 0.284, stl: -0.767, blk: -0.486, tpm: -0.113, fgImpact: 0.114, ftImpact: -1.26, to: 0.973 } },
          { name: "Zyon Pullin", min: 18, pts: 2, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.974, reb: -0.524, ast: -0.11, stl: 0.308, blk: 0.68, tpm: -0.816, fgImpact: -0.297, ftImpact: 0, to: 0.973 } }
        ]
      }
    }
    ]
  },
    "2026-12-17": {
    games: [
      {
      id: "401910130",
      line: "Portland Trail Blazers 108 @ Indiana Pacers 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 108,
        players: [
          { name: "Toumani Camara", min: 37, pts: 18, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.96, zScores: { pts: 0.769, reb: 0.506, ast: -0.878, stl: -0.805, blk: -0.497, tpm: 3.141, fgImpact: 0.982, ftImpact: 0, to: -0.263 } },
          { name: "Deni Avdija", min: 36, pts: 22, reb: 10, ast: 7, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 20, ftm: 5, fta: 9, composite: -1.88, zScores: { pts: 1.213, reb: 1.71, ast: 1.385, stl: -0.805, blk: -0.497, tpm: -0.165, fgImpact: -0.885, ftImpact: -3.075, to: -0.756 } },
          { name: "Donovan Clingan", min: 30, pts: 9, reb: 9, ast: 3, stl: 1, blk: 5, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 4.66, zScores: { pts: -0.229, reb: 1.409, ast: 0.092, stl: 0.106, blk: 4.826, tpm: -0.826, fgImpact: -0.167, ftImpact: -0.287, to: -0.263 } },
          { name: "Ja Morant", min: 36, pts: 21, reb: 5, ast: 13, stl: 2, blk: 0, to: 5, tpm: 1, fgm: 10, fga: 17, ftm: 0, fta: 0, composite: 4.77, zScores: { pts: 1.102, reb: 0.206, ast: 3.324, stl: 1.018, blk: -0.497, tpm: -0.165, fgImpact: 1.528, ftImpact: 0, to: -1.742 } },
          { name: "Jayson Kent", min: 34, pts: 14, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 0.04, zScores: { pts: 0.325, reb: -0.095, ast: -0.555, stl: -0.805, blk: -0.497, tpm: 1.818, fgImpact: -0.443, ftImpact: 0.551, to: -0.263 } },
          { name: "Robert Williams III", min: 15, pts: 10, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 1.31, zScores: { pts: -0.118, reb: 0.807, ast: -0.555, stl: 0.106, blk: 0.568, tpm: -0.826, fgImpact: 1.587, ftImpact: 0, to: -0.263 } },
          { name: "Scoot Henderson", min: 22, pts: 6, reb: 1, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.562, reb: -0.998, ast: 0.415, stl: 1.018, blk: -0.497, tpm: 0.496, fgImpact: -1.868, ftImpact: 0, to: -0.263 } },
          { name: "Chris Youngblood", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.228, reb: -1.299, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0, ftImpact: 0, to: 0.723 } },
          { name: "Sidy Cissoko", min: 27, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.74, zScores: { pts: -0.34, reb: -0.095, ast: -0.878, stl: -0.805, blk: -0.497, tpm: 0.496, fgImpact: 0.108, ftImpact: 0.551, to: 0.723 } }
        ]
      },
      home: {
        abbr: "IND", name: "Indiana Pacers", score: 100,
        players: [
          { name: "Pascal Siakam", min: 36, pts: 18, reb: 1, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 16, ftm: 3, fta: 4, composite: -1.37, zScores: { pts: 0.769, reb: -0.998, ast: 0.092, stl: -0.805, blk: 0.568, tpm: -0.165, fgImpact: -0.281, ftImpact: -0.287, to: -0.263 } },
          { name: "Ivica Zubac", min: 28, pts: 16, reb: 10, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 2.63, zScores: { pts: 0.547, reb: 1.71, ast: -0.232, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: 1.036, ftImpact: 0.551, to: 0.23 } },
          { name: "Andrew Nembhard", min: 37, pts: 10, reb: 5, ast: 9, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: 1.85, zScores: { pts: -0.118, reb: 0.206, ast: 2.031, stl: 0.106, blk: -0.497, tpm: 0.496, fgImpact: -1.209, ftImpact: 1.102, to: -0.263 } },
          { name: "Aaron Nesmith", min: 33, pts: 22, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 5, fta: 6, composite: 2.59, zScores: { pts: 1.213, reb: -0.697, ast: -0.555, stl: 0.106, blk: -0.497, tpm: 1.157, fgImpact: 1.366, ftImpact: 0.264, to: 0.23 } },
          { name: "Braden Smith", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.17, zScores: { pts: -1.228, reb: -0.998, ast: -0.555, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0, ftImpact: 0, to: -0.263 } },
          { name: "Obi Toppin", min: 21, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.229, reb: -0.998, ast: -0.232, stl: -0.805, blk: -0.497, tpm: 1.157, fgImpact: -0.826, ftImpact: 0, to: -0.263 } },
          { name: "Jalen Slawson", min: 27, pts: 8, reb: 9, ast: 4, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 2.95, zScores: { pts: -0.34, reb: 1.409, ast: 0.415, stl: 1.018, blk: 0.568, tpm: -0.165, fgImpact: 0.162, ftImpact: -0.838, to: 0.723 } },
          { name: "Jarace Walker", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.228, reb: -1.299, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0, ftImpact: 0, to: 0.723 } },
          { name: "Jay Huff", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.228, reb: -0.998, ast: -0.555, stl: -0.805, blk: 0.568, tpm: -0.826, fgImpact: -0.988, ftImpact: 0, to: 0.723 } },
          { name: "T.J. McConnell", min: 16, pts: 6, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -2.49, zScores: { pts: -0.562, reb: -0.998, ast: 0.092, stl: 1.018, blk: -0.497, tpm: -0.826, fgImpact: 0.162, ftImpact: -1.113, to: 0.23 } },
          { name: "Kelly Oubre Jr.", min: 24, pts: 9, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 1, fta: 4, composite: -5.41, zScores: { pts: -0.229, reb: -0.396, ast: -0.878, stl: 1.018, blk: -0.497, tpm: -0.826, fgImpact: -0.772, ftImpact: -3.064, to: 0.23 } },
          { name: "Kobe Brown", min: 1, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.006, reb: -0.998, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0.054, ftImpact: 0, to: 0.723 } }
        ]
      }
    },
      {
      id: "401910131",
      line: "Dallas Mavericks 108 @ Philadelphia 76ers 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 108,
        players: [
          { name: "Caleb Martin", min: 24, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.006, reb: -0.396, ast: 0.092, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: -0.934, ftImpact: 0, to: 0.23 } },
          { name: "Daniel Gafford", min: 27, pts: 18, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 9, ftm: 2, fta: 2, composite: 2.39, zScores: { pts: 0.769, reb: 1.108, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 2.737, ftImpact: 0.551, to: 0.23 } },
          { name: "Morez Johnson Jr.", min: 8, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -5.65, zScores: { pts: -0.895, reb: -0.697, ast: -0.555, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: -1.263, ftImpact: -0.838, to: 0.723 } },
          { name: "Cooper Flagg", min: 39, pts: 19, reb: 13, ast: 13, stl: 1, blk: 2, to: 10, tpm: 1, fgm: 7, fga: 20, ftm: 4, fta: 4, composite: 3.69, zScores: { pts: 0.88, reb: 2.612, ast: 3.324, stl: 0.106, blk: 1.632, tpm: -0.165, fgImpact: -1.598, ftImpact: 1.102, to: -4.206 } },
          { name: "Zaccharie Risacher", min: 22, pts: 12, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.9, zScores: { pts: 0.104, reb: -0.396, ast: -0.555, stl: -0.805, blk: 0.568, tpm: 0.496, fgImpact: 0.216, ftImpact: 0.551, to: 0.723 } },
          { name: "Naji Marshall", min: 25, pts: 15, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: -0.32, zScores: { pts: 0.436, reb: -0.095, ast: -0.555, stl: 0.106, blk: -0.497, tpm: -0.165, fgImpact: -0.389, ftImpact: 1.102, to: -0.263 } },
          { name: "Santi Aldama", min: 39, pts: 23, reb: 9, ast: 5, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 10, fga: 15, ftm: 0, fta: 0, composite: 5.25, zScores: { pts: 1.324, reb: 1.409, ast: 0.738, stl: -0.805, blk: -0.497, tpm: 1.157, fgImpact: 2.186, ftImpact: 0, to: -0.263 } },
          { name: "Moussa Cisse", min: 19, pts: 2, reb: 9, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.15, zScores: { pts: -1.006, reb: 1.409, ast: -0.878, stl: 0.106, blk: 0.568, tpm: -0.826, fgImpact: 0.054, ftImpact: 0, to: 0.723 } },
          { name: "Marcus Sasser", min: 9, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.89, zScores: { pts: -1.228, reb: -1.299, ast: -0.878, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: -0.988, ftImpact: 0, to: 0.723 } },
          { name: "Max Christie", min: 12, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -0.895, reb: -0.998, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.165, fgImpact: -0.275, ftImpact: 0, to: 0.723 } },
          { name: "Walter Clayton Jr.", min: 15, pts: 11, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -0.007, reb: -0.998, ast: 0.415, stl: -0.805, blk: -0.497, tpm: 1.157, fgImpact: 0.216, ftImpact: 0, to: -0.263 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 111,
        players: [
          { name: "LeBron James", min: 38, pts: 21, reb: 7, ast: 6, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 5.89, zScores: { pts: 1.102, reb: 0.807, ast: 1.061, stl: 0.106, blk: 0.568, tpm: 1.157, fgImpact: 1.366, ftImpact: -0.011, to: -0.263 } },
          { name: "Joel Embiid", min: 31, pts: 30, reb: 3, ast: 1, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 11, fga: 19, ftm: 7, fta: 8, composite: 4.06, zScores: { pts: 2.1, reb: -0.396, ast: -0.555, stl: 1.93, blk: -0.497, tpm: -0.165, fgImpact: 1.582, ftImpact: 0.816, to: -0.756 } },
          { name: "Jaylen Brown", min: 25, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -0.562, reb: -0.396, ast: -0.232, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: -1.484, ftImpact: 0, to: 0.23 } },
          { name: "Tyrese Maxey", min: 33, pts: 31, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 9, fga: 16, ftm: 8, fta: 8, composite: 7.18, zScores: { pts: 2.211, reb: -0.697, ast: 0.415, stl: -0.805, blk: -0.497, tpm: 2.479, fgImpact: 1.144, ftImpact: 2.204, to: 0.723 } },
          { name: "VJ Edgecombe", min: 40, pts: 16, reb: 5, ast: 4, stl: 4, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 4.55, zScores: { pts: 0.547, reb: 0.206, ast: 0.415, stl: 2.841, blk: -0.497, tpm: 1.157, fgImpact: -0.005, ftImpact: -0.838, to: 0.723 } },
          { name: "Dean Wade", min: 23, pts: 3, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.22, zScores: { pts: -0.895, reb: 0.206, ast: 0.415, stl: 0.106, blk: -0.497, tpm: -0.165, fgImpact: 0.383, ftImpact: 0, to: 0.23 } },
          { name: "Dominick Barlow", min: 18, pts: 2, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -1.006, reb: -0.095, ast: -0.878, stl: -0.805, blk: 1.632, tpm: -0.826, fgImpact: -0.275, ftImpact: 0, to: 0.723 } },
          { name: "Adem Bona", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.228, reb: -1.299, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0, ftImpact: 0, to: 0.723 } },
          { name: "Kentavious Caldwell-Pope", min: 16, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.228, reb: -0.998, ast: -0.232, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: -0.988, ftImpact: 0, to: 0.723 } },
          { name: "Anfernee Simons", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.006, reb: -0.998, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: -0.605, ftImpact: 0, to: 0.23 } }
        ]
      }
    },
      {
      id: "401910132",
      line: "Atlanta Hawks 122 @ Denver Nuggets 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 122,
        players: [
          { name: "Onyeka Okongwu", min: 29, pts: 17, reb: 8, ast: 2, stl: 2, blk: 3, to: 1, tpm: 3, fgm: 7, fga: 17, ftm: 0, fta: 0, composite: 6.03, zScores: { pts: 0.658, reb: 1.108, ast: -0.232, stl: 1.018, blk: 2.697, tpm: 1.157, fgImpact: -0.61, ftImpact: 0, to: 0.23 } },
          { name: "Nickeil Alexander-Walker", min: 33, pts: 32, reb: 4, ast: 4, stl: 0, blk: 1, to: 3, tpm: 5, fgm: 10, fga: 23, ftm: 7, fta: 7, composite: 5.61, zScores: { pts: 2.322, reb: -0.095, ast: 0.415, stl: -0.805, blk: 0.568, tpm: 2.479, fgImpact: -0.448, ftImpact: 1.929, to: -0.756 } },
          { name: "Luguentz Dort", min: 33, pts: 11, reb: 5, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 5, fta: 6, composite: -0.85, zScores: { pts: -0.007, reb: 0.206, ast: 0.415, stl: 1.018, blk: -0.497, tpm: -0.826, fgImpact: -1.155, ftImpact: 0.264, to: -0.263 } },
          { name: "Dyson Daniels", min: 35, pts: 12, reb: 11, ast: 8, stl: 5, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 8.13, zScores: { pts: 0.104, reb: 2.011, ast: 1.708, stl: 3.753, blk: -0.497, tpm: -0.826, fgImpact: 0.599, ftImpact: 0.551, to: 0.723 } },
          { name: "Kingston Flemings", min: 35, pts: 19, reb: 6, ast: 3, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 8, fga: 13, ftm: 1, fta: 1, composite: 1.96, zScores: { pts: 0.88, reb: 0.506, ast: 0.092, stl: 1.018, blk: -0.497, tpm: 0.496, fgImpact: 1.42, ftImpact: 0.276, to: -2.235 } },
          { name: "Corey Kispert", min: 25, pts: 16, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: 0.85, zScores: { pts: 0.547, reb: -0.095, ast: -0.232, stl: -0.805, blk: -0.497, tpm: 0.496, fgImpact: -0.389, ftImpact: 1.102, to: 0.723 } },
          { name: "Zuby Ejiofor", min: 20, pts: 9, reb: 8, ast: 1, stl: 0, blk: 3, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 4, composite: 0.53, zScores: { pts: -0.229, reb: 1.108, ast: -0.555, stl: -0.805, blk: 2.697, tpm: 0.496, fgImpact: 0.162, ftImpact: -3.064, to: 0.723 } },
          { name: "Jock Landale", min: 19, pts: 4, reb: 5, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.16, zScores: { pts: -0.784, reb: 0.206, ast: -0.555, stl: 1.018, blk: -0.497, tpm: -0.826, fgImpact: -0.221, ftImpact: -2.226, to: 0.723 } },
          { name: "Aaron Wiggins", min: 11, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.78, zScores: { pts: -1.006, reb: -1.299, ast: -0.555, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: -0.988, ftImpact: 0.551, to: -0.263 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 115,
        players: [
          { name: "Cameron Johnson", min: 27, pts: 8, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 0.21, zScores: { pts: -0.34, reb: -0.396, ast: -0.555, stl: 1.93, blk: -0.497, tpm: 0.496, fgImpact: -1.155, ftImpact: 0, to: 0.723 } },
          { name: "Trevon Brazile", min: 30, pts: 11, reb: 9, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.17, zScores: { pts: -0.007, reb: 1.409, ast: -0.878, stl: -0.805, blk: 1.632, tpm: -0.165, fgImpact: 1.258, ftImpact: 0, to: 0.723 } },
          { name: "Nikola Jokic", min: 39, pts: 29, reb: 11, ast: 9, stl: 2, blk: 1, to: 10, tpm: 2, fgm: 12, fga: 20, ftm: 3, fta: 5, composite: 4.47, zScores: { pts: 1.989, reb: 2.011, ast: 2.031, stl: 1.018, blk: 0.568, tpm: 0.496, fgImpact: 1.965, ftImpact: -1.4, to: -4.206 } },
          { name: "Jamal Murray", min: 39, pts: 33, reb: 5, ast: 10, stl: 2, blk: 1, to: 3, tpm: 4, fgm: 11, fga: 27, ftm: 7, fta: 7, composite: 8.52, zScores: { pts: 2.433, reb: 0.206, ast: 2.354, stl: 1.018, blk: 0.568, tpm: 1.818, fgImpact: -1.053, ftImpact: 1.929, to: -0.756 } },
          { name: "Christian Braun", min: 33, pts: 6, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.562, reb: -0.396, ast: 0.092, stl: 0.106, blk: -0.497, tpm: -0.826, fgImpact: 0.162, ftImpact: 0, to: -0.263 } },
          { name: "Marvin Bagley III", min: 20, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.562, reb: 0.206, ast: -0.878, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: 0.821, ftImpact: 0, to: 0.723 } },
          { name: "DeMar DeRozan", min: 21, pts: 12, reb: 4, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 8, fta: 9, composite: 0.13, zScores: { pts: 0.104, reb: -0.095, ast: 0.415, stl: -0.805, blk: 0.568, tpm: -0.826, fgImpact: -0.551, ftImpact: 1.091, to: 0.23 } },
          { name: "Julian Strawther", min: 22, pts: 10, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.118, reb: -0.998, ast: -0.232, stl: 0.106, blk: -0.497, tpm: 0.496, fgImpact: 0.216, ftImpact: 0, to: -0.263 } },
          { name: "Ryan Nembhard", min: 9, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.228, reb: -0.697, ast: -0.232, stl: -0.805, blk: -0.497, tpm: -0.826, fgImpact: -0.659, ftImpact: 0, to: 0.723 } }
        ]
      }
    }
    ]
  },
    "2026-12-18": {
    games: [
      {
      id: "401910133",
      line: "Oklahoma City Thunder 109 @ Charlotte Hornets 121 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 109,
        players: [
          { name: "Isaiah Hartenstein", min: 30, pts: 11, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.11, zScores: { pts: -0.004, reb: 0.343, ast: 0.584, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 1.484, ftImpact: 0, to: 0.227 } },
          { name: "Kenrich Williams", min: 30, pts: 12, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: -0.54, zScores: { pts: 0.118, reb: 0.04, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 1.159, ftImpact: -0.686, to: 0.227 } },
          { name: "Shai Gilgeous-Alexander", min: 35, pts: 20, reb: 2, ast: 4, stl: 2, blk: 2, to: 2, tpm: 2, fgm: 5, fga: 21, ftm: 8, fta: 8, composite: 3.2, zScores: { pts: 1.091, reb: -0.566, ast: 0.584, stl: 1.325, blk: 1.965, tpm: 0.449, fgImpact: -3.389, ftImpact: 2.274, to: -0.529 } },
          { name: "Jared McCain", min: 31, pts: 23, reb: 1, ast: 5, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 8, fga: 16, ftm: 3, fta: 4, composite: 3.3, zScores: { pts: 1.456, reb: -0.869, ast: 0.997, stl: -0.752, blk: -0.554, tpm: 1.86, fgImpact: 0.295, ftImpact: -0.118, to: 0.982 } },
          { name: "Ajay Mitchell", min: 15, pts: 12, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 0.31, zScores: { pts: 0.118, reb: -0.566, ast: 0.584, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 1.159, ftImpact: -0.686, to: 0.227 } },
          { name: "Jaylin Williams", min: 17, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.977, reb: 0.343, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.938, ftImpact: 0, to: 0.982 } },
          { name: "Brooks Barnhizer", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Aday Mara", min: 26, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -4.13, zScores: { pts: -0.612, reb: 0.04, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.111, ftImpact: -0.971, to: 0.227 } },
          { name: "Nique Clifford", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.342, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Nikola Topic", min: 22, pts: 15, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: 0.483, reb: -0.566, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 1.882, ftImpact: 0, to: -0.529 } },
          { name: "Bennett Stirtz", min: 26, pts: 7, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.49, reb: -0.263, ast: -1.07, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: -1.514, ftImpact: 0, to: 0.982 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 121,
        players: [
          { name: "Moussa Diabate", min: 16, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: -2.66, zScores: { pts: -0.49, reb: 0.04, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 1.085, ftImpact: 0.284, to: -1.284 } },
          { name: "Brandon Miller", min: 17, pts: 7, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: -1.13, zScores: { pts: -0.49, reb: 0.343, ast: 0.584, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -1.55, ftImpact: 0.569, to: 0.982 } },
          { name: "Naz Reid", min: 36, pts: 14, reb: 8, ast: 6, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 2.17, zScores: { pts: 0.361, reb: 1.252, ast: 1.411, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.509, ftImpact: -0.686, to: -0.529 } },
          { name: "Dennis Schroder", min: 23, pts: 6, reb: 1, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.612, reb: -0.869, ast: 1.411, stl: 0.287, blk: -0.554, tpm: 0.449, fgImpact: -0.901, ftImpact: 0, to: -0.529 } },
          { name: "Grayson Allen", min: 36, pts: 28, reb: 1, ast: 4, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 10, fga: 16, ftm: 3, fta: 3, composite: 5.31, zScores: { pts: 2.064, reb: -0.869, ast: 0.584, stl: 0.287, blk: -0.554, tpm: 2.566, fgImpact: 1.668, ftImpact: 0.853, to: -1.284 } },
          { name: "Grant Williams", min: 29, pts: 11, reb: 4, ast: 1, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.12, zScores: { pts: -0.004, reb: 0.04, ast: -0.657, stl: -0.752, blk: 1.965, tpm: 1.155, fgImpact: 0.147, ftImpact: 0, to: 0.227 } },
          { name: "Tidjane Salaun", min: 18, pts: 12, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 5.37, zScores: { pts: 0.118, reb: -0.263, ast: 0.17, stl: 2.363, blk: -0.554, tpm: 1.86, fgImpact: 1.447, ftImpact: 0, to: 0.227 } },
          { name: "Ryan Kalkbrenner", min: 26, pts: 16, reb: 13, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 3, composite: 1.72, zScores: { pts: 0.604, reb: 2.766, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 2.207, ftImpact: -0.402, to: -0.529 } },
          { name: "Sion James", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.28, zScores: { pts: -0.855, reb: -0.566, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.938, ftImpact: -0.686, to: 0.982 } },
          { name: "Christian Anderson", min: 25, pts: 16, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: 0.604, reb: -0.263, ast: 0.584, stl: -0.752, blk: -0.554, tpm: 1.86, fgImpact: -0.104, ftImpact: 0, to: -0.529 } }
        ]
      }
    },
      {
      id: "401910135",
      line: "New York Knicks 105 @ Washington Wizards 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 105,
        players: [
          { name: "OG Anunoby", min: 33, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: -3.72, zScores: { pts: -0.126, reb: -0.566, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.864, ftImpact: -0.118, to: -1.284 } },
          { name: "Karl-Anthony Towns", min: 33, pts: 23, reb: 15, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 10, ftm: 7, fta: 8, composite: 5.85, zScores: { pts: 1.456, reb: 3.372, ast: 0.584, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 1.557, ftImpact: 1.019, to: -1.284 } },
          { name: "Josh Hart", min: 32, pts: 5, reb: 7, ast: 8, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 2.19, zScores: { pts: -0.734, reb: 0.949, ast: 2.238, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: -0.251, ftImpact: 0, to: -0.529 } },
          { name: "Mikal Bridges", min: 35, pts: 18, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 4.56, zScores: { pts: 0.847, reb: 0.343, ast: 0.584, stl: 1.325, blk: -0.554, tpm: 1.86, fgImpact: -0.067, ftImpact: 0, to: 0.227 } },
          { name: "Jalen Brunson", min: 37, pts: 28, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 10, fga: 22, ftm: 6, fta: 10, composite: -2.07, zScores: { pts: 2.064, reb: -0.869, ast: 0.584, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.281, ftImpact: -2.177, to: -0.529 } },
          { name: "Dalton Knecht", min: 17, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.16, zScores: { pts: -0.977, reb: -0.263, ast: -1.07, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: -1.262, ftImpact: 0, to: -1.284 } },
          { name: "Pacome Dadiet", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "James Wiseman", min: 15, pts: 4, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.27, zScores: { pts: -0.855, reb: 1.252, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.288, ftImpact: 0.569, to: 0.982 } },
          { name: "Jose Alvarado", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.369, reb: -0.869, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.111, ftImpact: 0, to: 0.982 } },
          { name: "Tyler Kolek", min: 17, pts: 6, reb: 2, ast: 4, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: -0.612, reb: -0.566, ast: 0.584, stl: 0.287, blk: 0.705, tpm: 0.449, fgImpact: -0.576, ftImpact: 0, to: -0.529 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 108,
        players: [
          { name: "AJ Dybantsa", min: 36, pts: 18, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 14, ftm: 5, fta: 6, composite: -0.09, zScores: { pts: 0.847, reb: 0.646, ast: -0.243, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: -1.115, ftImpact: 0.451, to: -0.529 } },
          { name: "Kyshawn George", min: 34, pts: 18, reb: 6, ast: 6, stl: 0, blk: 3, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 6, fta: 7, composite: 6, zScores: { pts: 0.847, reb: 0.646, ast: 1.411, stl: -0.752, blk: 3.224, tpm: 0.449, fgImpact: -0.79, ftImpact: 0.735, to: 0.227 } },
          { name: "Alex Sarr", min: 29, pts: 18, reb: 5, ast: 2, stl: 1, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 5.21, zScores: { pts: 0.847, reb: 0.343, ast: -0.243, stl: 0.287, blk: 1.965, tpm: 1.155, fgImpact: 0.184, ftImpact: 0.451, to: 0.227 } },
          { name: "Trae Young", min: 33, pts: 13, reb: 2, ast: 10, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 13, ftm: 7, fta: 7, composite: 1.81, zScores: { pts: 0.239, reb: -0.566, ast: 3.064, stl: 1.325, blk: -0.554, tpm: 0.449, fgImpact: -2.85, ftImpact: 1.99, to: -1.284 } },
          { name: "Will Riley", min: 28, pts: 10, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 1.75, zScores: { pts: -0.126, reb: -0.566, ast: -0.657, stl: 0.287, blk: 0.705, tpm: 0.449, fgImpact: 0.111, ftImpact: 0.569, to: 0.982 } },
          { name: "Khris Middleton", min: 16, pts: 5, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.734, reb: -1.172, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.251, ftImpact: 0, to: 0.227 } },
          { name: "Deandre Ayton", min: 20, pts: 8, reb: 11, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.32, zScores: { pts: -0.369, reb: 2.16, ast: -1.07, stl: -0.752, blk: 1.965, tpm: -0.963, fgImpact: 1.122, ftImpact: 0, to: 0.227 } },
          { name: "Bub Carrington", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.977, reb: -0.869, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.037, ftImpact: 0, to: 0.227 } },
          { name: "Bilal Coulibaly", min: 20, pts: 6, reb: 4, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.62, zScores: { pts: -0.612, reb: 0.04, ast: -1.07, stl: 2.363, blk: -0.554, tpm: -0.963, fgImpact: 0.435, ftImpact: 0, to: 0.982 } },
          { name: "Tre Johnson", min: 20, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -2.61, zScores: { pts: -0.247, reb: -0.263, ast: -0.243, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.539, ftImpact: -0.686, to: 0.227 } }
        ]
      }
    },
      {
      id: "401910139",
      line: "Golden State Warriors 112 @ Toronto Raptors 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 112,
        players: [
          { name: "Gui Santos", min: 27, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -2.02, zScores: { pts: 0.118, reb: 0.04, ast: -0.243, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.509, ftImpact: -0.402, to: 0.227 } },
          { name: "Yaxel Lendeborg", min: 29, pts: 6, reb: 2, ast: 6, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.612, reb: -0.566, ast: 1.411, stl: -0.752, blk: 1.965, tpm: -0.963, fgImpact: -1.189, ftImpact: 0, to: -2.039 } },
          { name: "Charles Bassey", min: 24, pts: 8, reb: 4, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.89, zScores: { pts: -0.369, reb: 0.04, ast: 0.584, stl: 0.287, blk: 1.965, tpm: -0.963, fgImpact: 1.122, ftImpact: 0, to: 0.227 } },
          { name: "Stephen Curry", min: 34, pts: 19, reb: 7, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 7, fta: 7, composite: 4.64, zScores: { pts: 0.969, reb: 0.949, ast: 1.824, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.465, ftImpact: 1.99, to: 0.227 } },
          { name: "Brandin Podziemski", min: 37, pts: 14, reb: 6, ast: 4, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: 0.361, reb: 0.646, ast: 0.584, stl: 0.287, blk: -0.554, tpm: 0.449, fgImpact: -0.753, ftImpact: 0, to: -2.794 } },
          { name: "Georges Niang", min: 14, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.098, reb: -0.869, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.613, ftImpact: 0, to: -0.529 } },
          { name: "Al Horford", min: 22, pts: 9, reb: 6, ast: 4, stl: 0, blk: 2, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 5.09, zScores: { pts: -0.247, reb: 0.646, ast: 0.584, stl: -0.752, blk: 1.965, tpm: 1.155, fgImpact: 0.76, ftImpact: 0, to: 0.982 } },
          { name: "Gary Payton II", min: 24, pts: 18, reb: 3, ast: 3, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: 0.847, reb: -0.263, ast: 0.17, stl: 2.363, blk: -0.554, tpm: 0.449, fgImpact: 1.919, ftImpact: 0, to: -0.529 } },
          { name: "Brandon Williams", min: 18, pts: 12, reb: 0, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: -1.33, zScores: { pts: 0.118, reb: -1.172, ast: -0.243, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: 0.184, ftImpact: 0.569, to: 0.227 } },
          { name: "Will Richard", min: 13, pts: 12, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: 0.118, reb: -0.869, ast: -0.657, stl: 0.287, blk: -0.554, tpm: 1.86, fgImpact: 1.447, ftImpact: 0, to: 0.982 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 115,
        players: [
          { name: "RJ Barrett", min: 39, pts: 19, reb: 8, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 19, ftm: 5, fta: 6, composite: 0.96, zScores: { pts: 0.969, reb: 1.252, ast: 1.411, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -1.366, ftImpact: 0.451, to: -0.529 } },
          { name: "Allen Graves", min: 27, pts: 12, reb: 9, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 0.65, zScores: { pts: 0.118, reb: 1.555, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.14, ftImpact: -0.686, to: 0.982 } },
          { name: "Jakob Poeltl", min: 15, pts: 8, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 0.37, zScores: { pts: -0.369, reb: 0.343, ast: -1.07, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 0.074, ftImpact: 1.137, to: 0.227 } },
          { name: "Immanuel Quickley", min: 38, pts: 30, reb: 1, ast: 6, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 19, ftm: 8, fta: 8, composite: 4.4, zScores: { pts: 2.307, reb: -0.869, ast: 1.411, stl: -0.752, blk: -0.554, tpm: 1.86, fgImpact: 0.007, ftImpact: 2.274, to: -1.284 } },
          { name: "Jamal Shead", min: 31, pts: 4, reb: 1, ast: 8, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.855, reb: -0.869, ast: 2.238, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: -0.251, ftImpact: 0, to: 0.227 } },
          { name: "Kyle Anderson", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.2, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.325, ftImpact: 0, to: 0.982 } },
          { name: "Collin Murray-Boyles", min: 28, pts: 17, reb: 7, ast: 6, stl: 5, blk: 3, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 10, fta: 10, composite: 12.16, zScores: { pts: 0.726, reb: 0.949, ast: 1.411, stl: 4.439, blk: 3.224, tpm: -0.257, fgImpact: 0.111, ftImpact: 2.843, to: -1.284 } },
          { name: "Malachi Smith", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.342, reb: -0.869, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -1.299, ftImpact: 0, to: 0.982 } },
          { name: "Ja'Kobe Walter", min: 34, pts: 16, reb: 8, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 3, fta: 5, composite: 2.99, zScores: { pts: 0.604, reb: 1.252, ast: 0.17, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: 0.184, ftImpact: -1.089, to: 0.982 } },
          { name: "Alijah Martin", min: 17, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.247, reb: -0.263, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.797, ftImpact: 0, to: 0.227 } }
        ]
      }
    },
      {
      id: "401910136",
      line: "Utah Jazz 129 @ Boston Celtics 144 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 129,
        players: [
          { name: "Lauri Markkanen", min: 27, pts: 13, reb: 4, ast: 3, stl: 1, blk: 2, to: 2, tpm: 3, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 2.54, zScores: { pts: 0.239, reb: 0.04, ast: 0.17, stl: 0.287, blk: 1.965, tpm: 1.155, fgImpact: -0.79, ftImpact: 0, to: -0.529 } },
          { name: "Jaxson Hayes", min: 18, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5, zScores: { pts: -1.22, reb: 0.343, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.325, ftImpact: -0.686, to: 0.227 } },
          { name: "Keyonte George", min: 27, pts: 9, reb: 1, ast: 5, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 9, ftm: 3, fta: 5, composite: -6.1, zScores: { pts: -0.247, reb: -0.869, ast: 0.997, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.864, ftImpact: -1.089, to: -2.794 } },
          { name: "Isaiah Collier", min: 21, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -2.76, zScores: { pts: -0.369, reb: -0.566, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.399, ftImpact: 0.569, to: -1.284 } },
          { name: "Ace Bailey", min: 30, pts: 18, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 3, fta: 4, composite: 3.45, zScores: { pts: 0.847, reb: -0.263, ast: 0.997, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: 0.871, ftImpact: -0.118, to: 0.227 } },
          { name: "Jaren Jackson Jr.", min: 17, pts: 17, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 8, ftm: 4, fta: 6, composite: -1.53, zScores: { pts: 0.726, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 1.521, ftImpact: -0.804, to: 0.227 } },
          { name: "Brice Sensabaugh", min: 21, pts: 20, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 10, ftm: 3, fta: 3, composite: 2.12, zScores: { pts: 1.091, reb: -0.869, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 1.557, ftImpact: 0.853, to: -0.529 } },
          { name: "Jusuf Nurkic", min: 26, pts: 9, reb: 12, ast: 8, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 6, composite: 0.09, zScores: { pts: -0.247, reb: 2.463, ast: 2.238, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 0.76, ftImpact: -3.314, to: -1.284 } },
          { name: "Svi Mykhailiuk", min: 18, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -4.6, zScores: { pts: -0.612, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.074, ftImpact: -1.941, to: 0.982 } },
          { name: "Josh Okogie", min: 13, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: -0.36, zScores: { pts: -0.247, reb: 0.04, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 0.074, ftImpact: 1.137, to: 0.227 } },
          { name: "Cam Thomas", min: 23, pts: 19, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 6, fta: 7, composite: 4.08, zScores: { pts: 0.969, reb: 0.04, ast: 0.997, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.509, ftImpact: 0.735, to: 0.982 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 144,
        players: [
          { name: "Paul George", min: 22, pts: 23, reb: 1, ast: 1, stl: 3, blk: 0, to: 0, tpm: 5, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 6.92, zScores: { pts: 1.456, reb: -0.869, ast: -0.657, stl: 2.363, blk: -0.554, tpm: 2.566, fgImpact: 1.631, ftImpact: 0, to: 0.982 } },
          { name: "Jayson Tatum", min: 30, pts: 35, reb: 6, ast: 11, stl: 2, blk: 0, to: 2, tpm: 7, fgm: 11, fga: 21, ftm: 6, fta: 6, composite: 13.69, zScores: { pts: 2.915, reb: 0.646, ast: 3.478, stl: 1.325, blk: -0.554, tpm: 3.978, fgImpact: 0.73, ftImpact: 1.706, to: -0.529 } },
          { name: "Neemias Queta", min: 12, pts: 2, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -1.098, reb: 0.343, ast: 0.17, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.037, ftImpact: 0, to: 0.982 } },
          { name: "Derrick White", min: 27, pts: 11, reb: 6, ast: 5, stl: 2, blk: 2, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 6.56, zScores: { pts: -0.004, reb: 0.646, ast: 0.997, stl: 1.325, blk: 1.965, tpm: 1.155, fgImpact: 0.435, ftImpact: 0.569, to: -0.529 } },
          { name: "Jordan Walsh", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.369, reb: -0.869, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.214, ftImpact: 0, to: 0.982 } },
          { name: "Sam Hauser", min: 24, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 1.72, zScores: { pts: 0.361, reb: -0.263, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 1.159, ftImpact: 0.284, to: 0.982 } },
          { name: "Luka Garza", min: 18, pts: 10, reb: 5, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: -0.126, reb: 0.343, ast: 0.997, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.177, ftImpact: 0, to: 0.982 } },
          { name: "Mitchell Robinson", min: 18, pts: 4, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -1.51, zScores: { pts: -0.855, reb: 0.949, ast: -1.07, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 0.399, ftImpact: -1.941, to: 0.982 } },
          { name: "Payton Pritchard", min: 31, pts: 16, reb: 2, ast: 6, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 16, ftm: 0, fta: 2, composite: -0.19, zScores: { pts: 0.604, reb: -0.566, ast: 1.411, stl: 1.325, blk: -0.554, tpm: 0.449, fgImpact: -0.392, ftImpact: -1.941, to: -0.529 } },
          { name: "Ron Harper Jr.", min: 12, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.612, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.074, ftImpact: 0, to: 0.982 } },
          { name: "Hugo Gonzalez", min: 29, pts: 15, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 16, ftm: 1, fta: 2, composite: 0.63, zScores: { pts: 0.483, reb: -0.263, ast: -0.243, stl: 0.287, blk: 0.705, tpm: 0.449, fgImpact: -1.078, ftImpact: -0.686, to: 0.982 } }
        ]
      }
    },
      {
      id: "401910137",
      line: "Orlando Magic 101 @ Brooklyn Nets 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 101,
        players: [
          { name: "Tristan da Silva", min: 33, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 12, ftm: 1, fta: 2, composite: -1.51, zScores: { pts: 0.118, reb: 0.04, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: -1.152, ftImpact: -0.686, to: 0.982 } },
          { name: "Nikola Vucevic", min: 33, pts: 6, reb: 11, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.612, reb: 2.16, ast: -0.243, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -1.838, ftImpact: 0, to: 0.982 } },
          { name: "Goga Bitadze", min: 34, pts: 11, reb: 12, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 3.28, zScores: { pts: -0.004, reb: 2.463, ast: -0.657, stl: -0.752, blk: 1.965, tpm: -0.963, fgImpact: 1.122, ftImpact: -0.118, to: 0.227 } },
          { name: "Desmond Bane", min: 37, pts: 12, reb: 5, ast: 4, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 14, ftm: 2, fta: 3, composite: 1.77, zScores: { pts: 0.118, reb: 0.343, ast: 0.584, stl: 0.287, blk: 1.965, tpm: 0.449, fgImpact: -1.802, ftImpact: -0.402, to: 0.227 } },
          { name: "Jalen Suggs", min: 36, pts: 45, reb: 7, ast: 7, stl: 2, blk: 0, to: 4, tpm: 3, fgm: 17, fga: 28, ftm: 8, fta: 11, composite: 8.73, zScores: { pts: 4.131, reb: 0.949, ast: 1.824, stl: 1.325, blk: -0.554, tpm: 1.155, fgImpact: 2.576, ftImpact: -0.638, to: -2.039 } },
          { name: "Jevon Carter", min: 17, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.29, zScores: { pts: -1.098, reb: -1.172, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.65, ftImpact: 0.569, to: 0.982 } },
          { name: "Kevin Porter Jr.", min: 18, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -4.58, zScores: { pts: -0.855, reb: -0.869, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -1.299, ftImpact: 1.137, to: 0.227 } },
          { name: "Anthony Black", min: 33, pts: 9, reb: 5, ast: 5, stl: 4, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: 3.37, zScores: { pts: -0.247, reb: 0.343, ast: 0.997, stl: 3.401, blk: 0.705, tpm: -0.257, fgImpact: -1.802, ftImpact: 0, to: 0.227 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 97,
        players: [
          { name: "Julius Randle", min: 37, pts: 24, reb: 9, ast: 3, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 19, ftm: 3, fta: 4, composite: 1.76, zScores: { pts: 1.577, reb: 1.555, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.007, ftImpact: -0.118, to: -1.284 } },
          { name: "Trey Murphy III", min: 35, pts: 13, reb: 5, ast: 2, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 0, fta: 1, composite: 1.99, zScores: { pts: 0.239, reb: 0.343, ast: -0.243, stl: 1.325, blk: 0.705, tpm: 1.155, fgImpact: -0.79, ftImpact: -0.971, to: 0.227 } },
          { name: "Danny Wolf", min: 20, pts: 5, reb: 7, ast: 2, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 2, composite: 1.18, zScores: { pts: -0.734, reb: 0.949, ast: -0.243, stl: -0.752, blk: 3.224, tpm: -0.257, fgImpact: -2.562, ftImpact: 0.569, to: 0.982 } },
          { name: "Day'Ron Sharpe", min: 27, pts: 9, reb: 13, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 5, fta: 9, composite: 2.56, zScores: { pts: -0.247, reb: 2.766, ast: 0.584, stl: 0.287, blk: 1.965, tpm: -0.963, fgImpact: 0.399, ftImpact: -2.462, to: 0.227 } },
          { name: "Mikel Brown Jr.", min: 32, pts: 20, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 19, ftm: 0, fta: 0, composite: 0.74, zScores: { pts: 1.091, reb: -0.566, ast: 0.584, stl: 0.287, blk: -0.554, tpm: 1.86, fgImpact: -0.68, ftImpact: 0, to: -1.284 } },
          { name: "Grant Nelson", min: 15, pts: 4, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.59, zScores: { pts: -0.855, reb: -0.263, ast: 0.17, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 0.362, ftImpact: -0.686, to: 0.982 } },
          { name: "Noah Clowney", min: 27, pts: 6, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -1.45, zScores: { pts: -0.612, reb: 0.949, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -1.262, ftImpact: -0.118, to: 0.982 } },
          { name: "Moritz Wagner", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.098, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.288, ftImpact: 0, to: -0.529 } },
          { name: "Jordan Poole", min: 20, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.369, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -1.838, ftImpact: 0, to: 0.982 } },
          { name: "Keon Ellis", min: 21, pts: 6, reb: 2, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.612, reb: -0.566, ast: 0.584, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.074, ftImpact: 0, to: -0.529 } }
        ]
      }
    },
      {
      id: "401910138",
      line: "Cleveland Cavaliers 109 @ Detroit Pistons 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 109,
        players: [
          { name: "Jarrett Allen", min: 28, pts: 12, reb: 7, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 8, fta: 10, composite: 1.06, zScores: { pts: 0.118, reb: 0.949, ast: -0.243, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 0.399, ftImpact: 0.333, to: -0.529 } },
          { name: "Evan Mobley", min: 29, pts: 12, reb: 6, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 5, composite: -4.69, zScores: { pts: 0.118, reb: 0.646, ast: 0.584, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.14, ftImpact: -2.344, to: -1.284 } },
          { name: "James Harden", min: 36, pts: 13, reb: 7, ast: 7, stl: 1, blk: 3, to: 4, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 6.35, zScores: { pts: 0.239, reb: 0.949, ast: 1.824, stl: 0.287, blk: 3.224, tpm: 1.155, fgImpact: 0.147, ftImpact: 0.569, to: -2.039 } },
          { name: "Donovan Mitchell", min: 35, pts: 26, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 19, ftm: 4, fta: 5, composite: 3, zScores: { pts: 1.82, reb: -0.263, ast: 0.17, stl: 0.287, blk: -0.554, tpm: 0.449, fgImpact: 0.694, ftImpact: 0.166, to: 0.227 } },
          { name: "Sam Merrill", min: 32, pts: 6, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -1.05, zScores: { pts: -0.612, reb: -0.263, ast: 0.997, stl: 1.325, blk: -0.554, tpm: 0.449, fgImpact: 0.074, ftImpact: -1.941, to: -0.529 } },
          { name: "Thomas Bryant", min: 13, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.734, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.074, ftImpact: -0.686, to: 0.982 } },
          { name: "Peyton Watson", min: 30, pts: 17, reb: 3, ast: 0, stl: 1, blk: 2, to: 0, tpm: 2, fgm: 7, fga: 11, ftm: 1, fta: 4, composite: 1.68, zScores: { pts: 0.726, reb: -0.263, ast: -1.07, stl: 0.287, blk: 1.965, tpm: 0.449, fgImpact: 1.233, ftImpact: -2.628, to: 0.982 } },
          { name: "Craig Porter Jr.", min: 14, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -1.098, reb: -0.566, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.613, ftImpact: 0, to: 0.982 } },
          { name: "Meleek Thomas", min: 23, pts: 16, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: -0.08, zScores: { pts: 0.604, reb: -0.263, ast: -0.243, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: -0.14, ftImpact: -0.118, to: 0.227 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 118,
        players: [
          { name: "Duncan Robinson", min: 29, pts: 11, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.14, zScores: { pts: -0.004, reb: -0.869, ast: -0.243, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.147, ftImpact: 0, to: 0.982 } },
          { name: "John Collins", min: 30, pts: 13, reb: 13, ast: 3, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: 0.239, reb: 2.766, ast: 0.17, stl: 0.287, blk: 0.705, tpm: -0.257, fgImpact: 0.221, ftImpact: 0, to: -1.284 } },
          { name: "Isaiah Joe", min: 31, pts: 13, reb: 0, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 12, ftm: 4, fta: 4, composite: -1.1, zScores: { pts: 0.239, reb: -1.172, ast: 0.17, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: -1.838, ftImpact: 1.137, to: -0.529 } },
          { name: "Ausar Thompson", min: 31, pts: 18, reb: 13, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 6, fta: 8, composite: 2.64, zScores: { pts: 0.847, reb: 2.766, ast: 0.584, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 1.196, ftImpact: -0.236, to: -1.284 } },
          { name: "Daniss Jenkins", min: 36, pts: 15, reb: 1, ast: 5, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 16, ftm: 0, fta: 1, composite: 0.18, zScores: { pts: 0.483, reb: -0.869, ast: 0.997, stl: 0.287, blk: 0.705, tpm: 1.155, fgImpact: -1.078, ftImpact: -0.971, to: -0.529 } },
          { name: "Tolu Smith", min: 18, pts: 9, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 1, fta: 2, composite: -1.97, zScores: { pts: -0.247, reb: 0.343, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 1.447, ftImpact: -0.686, to: -0.529 } },
          { name: "Ronald Holland II", min: 16, pts: 11, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 6, fta: 6, composite: 1.12, zScores: { pts: -0.004, reb: -0.566, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.399, ftImpact: 1.706, to: 0.982 } },
          { name: "Kevin Huerter", min: 34, pts: 17, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 3.49, zScores: { pts: 0.726, reb: -0.566, ast: 1.411, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: 1.557, ftImpact: 0, to: -0.529 } },
          { name: "Chaz Lanier", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -0.977, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.037, ftImpact: 0, to: 0.982 } },
          { name: "Ebuka Okorie", min: 12, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: -1.28, zScores: { pts: -0.369, reb: -0.869, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.539, ftImpact: 0.284, to: 0.982 } }
        ]
      }
    },
      {
      id: "401910134",
      line: "LA Clippers 106 @ Miami Heat 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAC", name: "LA Clippers", score: 106,
        players: [
          { name: "Brandon Ingram", min: 9, pts: 5, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.88, zScores: { pts: -0.734, reb: 0.04, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.399, ftImpact: 0.284, to: 0.227 } },
          { name: "Isaiah Jackson", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.098, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.037, ftImpact: 0, to: 0.982 } },
          { name: "Brook Lopez", min: 18, pts: 9, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.247, reb: -0.566, ast: -0.243, stl: -0.752, blk: 0.705, tpm: 1.155, fgImpact: 0.111, ftImpact: 0, to: 0.227 } },
          { name: "Darius Garland", min: 27, pts: 16, reb: 2, ast: 7, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 2.1, zScores: { pts: 0.604, reb: -0.566, ast: 1.824, stl: 0.287, blk: -0.554, tpm: 0.449, fgImpact: 0.583, ftImpact: 0, to: -0.529 } },
          { name: "Kobe Sanders", min: 26, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.612, reb: -0.566, ast: -1.07, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: -0.214, ftImpact: 0, to: 0.227 } },
          { name: "Baba Miller", min: 31, pts: 7, reb: 5, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: -0.49, reb: 0.343, ast: 0.17, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: -0.214, ftImpact: 0, to: -0.529 } },
          { name: "Nick Martinelli", min: 11, pts: 4, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.855, reb: 0.343, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.074, ftImpact: 0, to: 0.227 } },
          { name: "Yanic Konan Niederhauser", min: 20, pts: 9, reb: 7, ast: 0, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 5, composite: -3.78, zScores: { pts: -0.247, reb: 0.949, ast: -1.07, stl: -0.752, blk: 1.965, tpm: -0.963, fgImpact: -0.539, ftImpact: -1.089, to: -2.039 } },
          { name: "Max Strus", min: 26, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -0.369, reb: -0.566, ast: -0.243, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.864, ftImpact: 0, to: -0.529 } },
          { name: "Jalen Pickett", min: 12, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: -3, zScores: { pts: -0.369, reb: -0.869, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.901, ftImpact: -0.402, to: 0.227 } },
          { name: "Cam Christie", min: 15, pts: 7, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -2.44, zScores: { pts: -0.49, reb: -0.869, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 0.435, ftImpact: -0.971, to: 0.227 } },
          { name: "Gradey Dick", min: 18, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -4.03, zScores: { pts: -0.734, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.288, ftImpact: 0.569, to: 0.227 } },
          { name: "Keaton Wagler", min: 24, pts: 20, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 2.91, zScores: { pts: 1.091, reb: 0.04, ast: -0.657, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: -0.104, ftImpact: 1.421, to: 0.227 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 117,
        players: [
          { name: "Giannis Antetokounmpo", min: 32, pts: 30, reb: 14, ast: 6, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 13, fga: 18, ftm: 4, fta: 12, composite: 1.98, zScores: { pts: 2.307, reb: 3.069, ast: 1.411, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 3.078, ftImpact: -6.629, to: -1.284 } },
          { name: "Bam Adebayo", min: 36, pts: 18, reb: 10, ast: 4, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 13, ftm: 6, fta: 8, composite: 2.42, zScores: { pts: 0.847, reb: 1.857, ast: 0.584, stl: 0.287, blk: 0.705, tpm: 0.449, fgImpact: -0.79, ftImpact: -0.236, to: -1.284 } },
          { name: "Klay Thompson", min: 27, pts: 14, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.14, zScores: { pts: 0.361, reb: 0.04, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 1.86, fgImpact: -0.14, ftImpact: 0, to: 0.982 } },
          { name: "Dru Smith", min: 26, pts: 4, reb: 2, ast: 4, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: -0.855, reb: -0.566, ast: 0.584, stl: 3.401, blk: -0.554, tpm: -0.963, fgImpact: -0.251, ftImpact: 0, to: 0.227 } },
          { name: "Pelle Larsson", min: 26, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 5, fta: 5, composite: 0.53, zScores: { pts: 0.847, reb: -0.263, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 1.196, ftImpact: 1.421, to: -1.284 } },
          { name: "Bobby Portis", min: 14, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.098, reb: -0.566, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -1.262, ftImpact: 0, to: 0.227 } },
          { name: "Simone Fontecchio", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.65, ftImpact: 0, to: 0.982 } },
          { name: "Myron Gardner", min: 13, pts: 3, reb: 2, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: -0.977, reb: -0.566, ast: -0.657, stl: 1.325, blk: 0.705, tpm: -0.257, fgImpact: 0.037, ftImpact: 0, to: -1.284 } },
          { name: "Nikola Jovic", min: 23, pts: 5, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -2.27, zScores: { pts: -0.734, reb: 0.343, ast: 0.584, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.938, ftImpact: 0.569, to: -0.529 } },
          { name: "Nick Richards", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Tim Hardaway Jr.", min: 19, pts: 14, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 0.28, zScores: { pts: 0.361, reb: 0.343, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.465, ftImpact: 0.569, to: 0.982 } },
          { name: "Tre Donaldson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Ryan Conwell", min: 20, pts: 9, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.247, reb: -0.566, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.111, ftImpact: 0, to: -0.529 } }
        ]
      }
    },
      {
      id: "401910140",
      line: "Houston Rockets 131 @ Memphis Grizzlies 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 131,
        players: [
          { name: "Kevin Durant", min: 29, pts: 16, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 4, fta: 5, composite: 0.87, zScores: { pts: 0.604, reb: -0.869, ast: 0.17, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: 1.521, ftImpact: 0.166, to: -0.529 } },
          { name: "Jabari Smith Jr.", min: 29, pts: 13, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 2.16, zScores: { pts: 0.239, reb: 0.646, ast: -0.657, stl: -0.752, blk: 1.965, tpm: -0.257, fgImpact: 0.184, ftImpact: 0.569, to: 0.227 } },
          { name: "Alperen Sengun", min: 34, pts: 25, reb: 5, ast: 7, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 10, fga: 17, ftm: 4, fta: 5, composite: 6.05, zScores: { pts: 1.699, reb: 0.343, ast: 1.824, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 1.343, ftImpact: 0.166, to: 0.982 } },
          { name: "Fred VanVleet", min: 27, pts: 9, reb: 3, ast: 7, stl: 5, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 4.98, zScores: { pts: -0.247, reb: -0.263, ast: 1.824, stl: 4.439, blk: -0.554, tpm: -0.257, fgImpact: -1.514, ftImpact: 0.569, to: 0.982 } },
          { name: "Amen Thompson", min: 32, pts: 16, reb: 5, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 1.13, zScores: { pts: 0.604, reb: 0.343, ast: 0.584, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 0.546, ftImpact: -0.118, to: -0.529 } },
          { name: "Jae'Sean Tate", min: 3, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.07, zScores: { pts: -1.22, reb: -0.566, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.65, ftImpact: -0.686, to: 0.982 } },
          { name: "Tari Eason", min: 26, pts: 15, reb: 7, ast: 2, stl: 2, blk: 3, to: 1, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 8.31, zScores: { pts: 0.483, reb: 0.949, ast: -0.243, stl: 1.325, blk: 3.224, tpm: 1.155, fgImpact: 1.196, ftImpact: 0, to: 0.227 } },
          { name: "Isaiah Crawford", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.342, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Clint Capela", min: 14, pts: 2, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -1.098, reb: 0.343, ast: -1.07, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 0.037, ftImpact: 0, to: 0.982 } },
          { name: "Marcus Smart", min: 23, pts: 22, reb: 0, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 3.05, zScores: { pts: 1.334, reb: -1.172, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 1.86, fgImpact: 1.557, ftImpact: 1.137, to: -0.529 } },
          { name: "Reed Sheppard", min: 21, pts: 12, reb: 1, ast: 1, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 2.08, zScores: { pts: 0.118, reb: -0.869, ast: -0.657, stl: 3.401, blk: -0.554, tpm: -0.257, fgImpact: -0.177, ftImpact: 0.853, to: 0.227 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 104,
        players: [
          { name: "Kris Murray", min: 23, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.42, zScores: { pts: -1.342, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.65, ftImpact: 0, to: -0.529 } },
          { name: "Cedric Coward", min: 24, pts: 11, reb: 5, ast: 0, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -4.31, zScores: { pts: -0.004, reb: 0.343, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.827, ftImpact: 0.569, to: -2.794 } },
          { name: "Jaylen Wells", min: 24, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -7.01, zScores: { pts: -1.342, reb: 0.04, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -2.599, ftImpact: 0, to: 0.227 } },
          { name: "Zach Edey", min: 19, pts: 9, reb: 6, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 1.07, zScores: { pts: -0.247, reb: 0.646, ast: -1.07, stl: 0.287, blk: 0.705, tpm: -0.257, fgImpact: 0.399, ftImpact: 1.137, to: -0.529 } },
          { name: "Cam Spencer", min: 27, pts: 25, reb: 5, ast: 3, stl: 1, blk: 1, to: 5, tpm: 2, fgm: 6, fga: 8, ftm: 11, fta: 11, composite: 5.51, zScores: { pts: 1.699, reb: 0.343, ast: 0.17, stl: 0.287, blk: 0.705, tpm: 0.449, fgImpact: 1.521, ftImpact: 3.127, to: -2.794 } },
          { name: "Jerami Grant", min: 21, pts: 12, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 0.26, zScores: { pts: 0.118, reb: -0.869, ast: -0.243, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: 0.147, ftImpact: 1.137, to: 0.982 } },
          { name: "Olivier-Maxence Prosper", min: 5, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: -2.43, zScores: { pts: -0.612, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.723, ftImpact: 0.284, to: 0.982 } },
          { name: "Taylor Hendricks", min: 22, pts: 13, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 1.02, zScores: { pts: 0.239, reb: -0.263, ast: -0.657, stl: -0.752, blk: 1.965, tpm: 0.449, fgImpact: -0.827, ftImpact: -0.118, to: 0.982 } },
          { name: "Isaiah Stewart", min: 21, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -6.22, zScores: { pts: -0.977, reb: 0.04, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -1.299, ftImpact: -0.118, to: -0.529 } },
          { name: "Scotty Pippen Jr.", min: 18, pts: 12, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: -0.17, zScores: { pts: 0.118, reb: -0.869, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: 0.834, ftImpact: 0.284, to: 0.227 } },
          { name: "Jahmai Mashack", min: 16, pts: 3, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.977, reb: -0.566, ast: -0.657, stl: 0.287, blk: 0.705, tpm: -0.257, fgImpact: -0.613, ftImpact: 0, to: 0.982 } },
          { name: "Javon Small", min: 21, pts: 10, reb: 3, ast: 5, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -1.18, zScores: { pts: -0.126, reb: -0.263, ast: 0.997, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: -0.214, ftImpact: 0.569, to: -1.284 } }
        ]
      }
    },
      {
      id: "401910141",
      line: "Phoenix Suns 119 @ Milwaukee Bucks 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 119,
        players: [
          { name: "Dillon Brooks", min: 8, pts: 6, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.612, reb: -1.172, ast: -0.243, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: 1.085, ftImpact: 0, to: 0.982 } },
          { name: "Miles Bridges", min: 34, pts: 26, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 15, ftm: 9, fta: 9, composite: 4.02, zScores: { pts: 1.82, reb: 0.343, ast: -0.243, stl: 0.287, blk: -0.554, tpm: 1.155, fgImpact: -0.067, ftImpact: 2.558, to: -1.284 } },
          { name: "Khaman Maluach", min: 31, pts: 14, reb: 12, ast: 1, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 7, fga: 7, ftm: 0, fta: 0, composite: 3.73, zScores: { pts: 0.361, reb: 2.463, ast: -0.657, stl: 1.325, blk: 0.705, tpm: -0.963, fgImpact: 2.532, ftImpact: 0, to: -2.039 } },
          { name: "Devin Booker", min: 36, pts: 34, reb: 7, ast: 6, stl: 0, blk: 0, to: 4, tpm: 6, fgm: 11, fga: 26, ftm: 6, fta: 10, composite: 2.01, zScores: { pts: 2.793, reb: 0.949, ast: 1.411, stl: -0.752, blk: -0.554, tpm: 3.272, fgImpact: -0.894, ftImpact: -2.177, to: -2.039 } },
          { name: "Dejounte Murray", min: 27, pts: 9, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -3.18, zScores: { pts: -0.247, reb: 0.04, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.864, ftImpact: 0.569, to: -1.284 } },
          { name: "Oso Ighodaro", min: 16, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.098, reb: -0.263, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.288, ftImpact: 0, to: 0.227 } },
          { name: "Ryan Dunn", min: 24, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.03, zScores: { pts: -0.734, reb: 0.949, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.251, ftImpact: 0, to: 0.227 } },
          { name: "Rasheer Fleming", min: 18, pts: 7, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.49, reb: 0.04, ast: -1.07, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 0.435, ftImpact: 0, to: 0.227 } },
          { name: "Jordan Goodwin", min: 24, pts: 6, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.612, reb: -0.263, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.111, ftImpact: 0, to: 0.227 } },
          { name: "Jamaree Bouyea", min: 21, pts: 10, reb: 1, ast: 5, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 0.42, zScores: { pts: -0.126, reb: -0.869, ast: 0.997, stl: 0.287, blk: 0.705, tpm: -0.257, fgImpact: 0.111, ftImpact: 0.853, to: -1.284 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 113,
        players: [
          { name: "Kyle Kuzma", min: 34, pts: 17, reb: 5, ast: 5, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 13, ftm: 2, fta: 3, composite: 2.17, zScores: { pts: 0.726, reb: 0.343, ast: 0.997, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 0.583, ftImpact: -0.402, to: 0.227 } },
          { name: "Ousmane Dieng", min: 18, pts: 2, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -1.098, reb: -0.869, ast: -0.243, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: -0.288, ftImpact: 0, to: 0.982 } },
          { name: "Kel'el Ware", min: 36, pts: 27, reb: 8, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 11, fga: 18, ftm: 4, fta: 4, composite: 3.79, zScores: { pts: 1.942, reb: 1.252, ast: -0.657, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 1.705, ftImpact: 1.137, to: -1.284 } },
          { name: "Ryan Rollins", min: 33, pts: 19, reb: 5, ast: 7, stl: 2, blk: 0, to: 6, tpm: 3, fgm: 8, fga: 19, ftm: 0, fta: 0, composite: 0.83, zScores: { pts: 0.969, reb: 0.343, ast: 1.824, stl: 1.325, blk: -0.554, tpm: 1.155, fgImpact: -0.68, ftImpact: 0, to: -3.549 } },
          { name: "Brayden Burries", min: 38, pts: 16, reb: 8, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: 2.75, zScores: { pts: 0.604, reb: 1.252, ast: 0.584, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: 0.258, ftImpact: -0.686, to: 0.227 } },
          { name: "Pete Nance", min: 16, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -3.08, zScores: { pts: -1.098, reb: -0.566, ast: -0.657, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: -1.299, ftImpact: 0.569, to: 0.982 } },
          { name: "Gary Trent Jr.", min: 25, pts: 16, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 12, ftm: 3, fta: 3, composite: 2.03, zScores: { pts: 0.604, reb: -0.869, ast: -0.243, stl: 1.325, blk: -0.554, tpm: 1.155, fgImpact: -0.465, ftImpact: 0.853, to: 0.227 } },
          { name: "AJ Green", min: 21, pts: 6, reb: 1, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.83, zScores: { pts: -0.612, reb: -0.869, ast: 0.17, stl: -0.752, blk: 0.705, tpm: 0.449, fgImpact: -0.901, ftImpact: 0, to: 0.982 } },
          { name: "Kasparas Jakucionis", min: 19, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: -1.72, zScores: { pts: -0.369, reb: -0.263, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.76, ftImpact: 0.569, to: -0.529 } }
        ]
      }
    },
      {
      id: "401910142",
      line: "Los Angeles Lakers 131 @ Minnesota Timberwolves 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 131,
        players: [
          { name: "Jake LaRavia", min: 34, pts: 11, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.87, zScores: { pts: -0.004, reb: -0.566, ast: 0.17, stl: 0.287, blk: -0.554, tpm: 0.449, fgImpact: 0.797, ftImpact: -0.686, to: 0.982 } },
          { name: "Walker Kessler", min: 30, pts: 12, reb: 8, ast: 3, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 3.54, zScores: { pts: 0.118, reb: 1.252, ast: 0.17, stl: -0.752, blk: 1.965, tpm: -0.963, fgImpact: 1.521, ftImpact: 0, to: 0.227 } },
          { name: "Matisse Thybulle", min: 6, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.227 } },
          { name: "Luka Doncic", min: 37, pts: 42, reb: 8, ast: 11, stl: 1, blk: 0, to: 6, tpm: 6, fgm: 14, fga: 27, ftm: 8, fta: 10, composite: 9.13, zScores: { pts: 3.766, reb: 1.252, ast: 3.478, stl: 0.287, blk: -0.554, tpm: 3.272, fgImpact: 0.841, ftImpact: 0.333, to: -3.549 } },
          { name: "Austin Reaves", min: 38, pts: 35, reb: 6, ast: 8, stl: 1, blk: 1, to: 0, tpm: 6, fgm: 11, fga: 21, ftm: 7, fta: 7, composite: 13.76, zScores: { pts: 2.915, reb: 0.646, ast: 2.238, stl: 0.287, blk: 0.705, tpm: 3.272, fgImpact: 0.73, ftImpact: 1.99, to: 0.982 } },
          { name: "Sandro Mamukelashvili", min: 9, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.342, reb: -0.566, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.65, ftImpact: 0, to: 0.982 } },
          { name: "Ziaire Williams", min: 20, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -0.977, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.037, ftImpact: 0, to: 0.227 } },
          { name: "Adou Thiero", min: 19, pts: 11, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 5, fta: 8, composite: -1.68, zScores: { pts: -0.004, reb: -0.869, ast: -0.657, stl: 0.287, blk: 0.705, tpm: -0.963, fgImpact: 1.085, ftImpact: -1.491, to: 0.227 } },
          { name: "Collin Sexton", min: 17, pts: 8, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -0.06, zScores: { pts: -0.369, reb: -0.263, ast: -0.243, stl: 0.287, blk: 0.705, tpm: -0.257, fgImpact: -0.214, ftImpact: -0.686, to: 0.982 } },
          { name: "Quentin Grimes", min: 31, pts: 9, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: -1.43, zScores: { pts: -0.247, reb: -0.566, ast: 0.17, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 0.111, ftImpact: -0.971, to: 0.227 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 116,
        players: [
          { name: "Jaden McDaniels", min: 39, pts: 24, reb: 8, ast: 4, stl: 3, blk: 2, to: 2, tpm: 2, fgm: 11, fga: 20, ftm: 0, fta: 0, composite: 8.72, zScores: { pts: 1.577, reb: 1.252, ast: 0.584, stl: 2.363, blk: 1.965, tpm: 0.449, fgImpact: 1.055, ftImpact: 0, to: -0.529 } },
          { name: "Jonathan Kuminga", min: 37, pts: 20, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 1.61, zScores: { pts: 1.091, reb: 0.949, ast: -0.657, stl: -0.752, blk: -0.554, tpm: 1.155, fgImpact: 1.594, ftImpact: -0.686, to: -0.529 } },
          { name: "Rudy Gobert", min: 40, pts: 13, reb: 10, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 6, composite: -1.65, zScores: { pts: 0.239, reb: 1.857, ast: -0.657, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: 0.509, ftImpact: -2.059, to: -0.529 } },
          { name: "Ayo Dosunmu", min: 39, pts: 16, reb: 4, ast: 4, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 3.98, zScores: { pts: 0.604, reb: 0.04, ast: 0.584, stl: 0.287, blk: 1.965, tpm: 0.449, fgImpact: 0.583, ftImpact: 0, to: -0.529 } },
          { name: "LaMelo Ball", min: 32, pts: 28, reb: 3, ast: 8, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 22, ftm: 4, fta: 4, composite: 3.44, zScores: { pts: 2.064, reb: -0.263, ast: 2.238, stl: -0.752, blk: -0.554, tpm: 0.449, fgImpact: 0.406, ftImpact: 1.137, to: -1.284 } },
          { name: "Trey Lyles", min: 17, pts: 2, reb: 4, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.17, zScores: { pts: -1.098, reb: 0.04, ast: 0.584, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.975, ftImpact: 0.569, to: 0.982 } },
          { name: "Johni Broome", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.342, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.227 } },
          { name: "Jaylen Clark", min: 11, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.734, reb: 0.04, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.901, ftImpact: -0.686, to: 0.982 } },
          { name: "Bones Hyland", min: 19, pts: 8, reb: 0, ast: 7, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 11, ftm: 1, fta: 1, composite: -0.49, zScores: { pts: -0.369, reb: -1.172, ast: 1.824, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -1.514, ftImpact: 0.284, to: 0.982 } },
          { name: "Zyon Pullin", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.342, reb: -1.172, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } }
        ]
      }
    },
      {
      id: "401910143",
      line: "Sacramento Kings 123 @ New Orleans Pelicans 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 123,
        players: [
          { name: "Domantas Sabonis", min: 37, pts: 22, reb: 19, ast: 3, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 10, fga: 17, ftm: 2, fta: 3, composite: 6.06, zScores: { pts: 1.334, reb: 4.584, ast: 0.17, stl: 1.325, blk: 0.705, tpm: -0.963, fgImpact: 1.343, ftImpact: -0.402, to: -2.039 } },
          { name: "De'Andre Hunter", min: 36, pts: 12, reb: 6, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 6, composite: -0.85, zScores: { pts: 0.118, reb: 0.646, ast: 0.17, stl: -0.752, blk: 0.705, tpm: 0.449, fgImpact: 0.147, ftImpact: -3.314, to: 0.982 } },
          { name: "Precious Achiuwa", min: 37, pts: 21, reb: 11, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 6, fta: 9, composite: 7.39, zScores: { pts: 1.212, reb: 2.16, ast: -0.243, stl: 1.325, blk: 1.965, tpm: -0.257, fgImpact: 2.207, ftImpact: -1.207, to: 0.227 } },
          { name: "Zach LaVine", min: 27, pts: 24, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 8, fga: 12, ftm: 3, fta: 3, composite: 4.63, zScores: { pts: 1.577, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: 2.566, fgImpact: 1.594, ftImpact: 0.853, to: 0.982 } },
          { name: "Darius Acuff Jr.", min: 37, pts: 20, reb: 3, ast: 11, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 26, ftm: 3, fta: 4, composite: -0.86, zScores: { pts: 1.091, reb: -0.263, ast: 3.478, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -2.953, ftImpact: -0.118, to: -0.529 } },
          { name: "Leaky Black", min: 20, pts: 8, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -0.369, reb: 0.04, ast: -0.657, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: 0.797, ftImpact: 0, to: 0.982 } },
          { name: "Maxime Raynaud", min: 11, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: -0.612, reb: 0.04, ast: -0.243, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0.435, ftImpact: 0, to: 0.982 } },
          { name: "Gabe Vincent", min: 11, pts: 0, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.342, reb: -1.172, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.975, ftImpact: 0, to: 0.227 } },
          { name: "Malik Monk", min: 11, pts: 7, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -2.77, zScores: { pts: -0.49, reb: -0.566, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.399, ftImpact: 0.569, to: -1.284 } },
          { name: "Emanuel Sharp", min: 13, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.977, reb: 0.04, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.288, ftImpact: 0, to: 0.982 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 112,
        players: [
          { name: "Michael Porter Jr.", min: 31, pts: 24, reb: 6, ast: 3, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 8, fga: 19, ftm: 4, fta: 4, composite: 5.65, zScores: { pts: 1.577, reb: 0.646, ast: 0.17, stl: -0.752, blk: 0.705, tpm: 1.86, fgImpact: -0.68, ftImpact: 1.137, to: 0.982 } },
          { name: "Zion Williamson", min: 36, pts: 20, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 15, ftm: 12, fta: 12, composite: 0.39, zScores: { pts: 1.091, reb: 0.646, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -2.126, ftImpact: 3.411, to: -0.529 } },
          { name: "Yves Missi", min: 19, pts: 9, reb: 4, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 0.25, zScores: { pts: -0.247, reb: 0.04, ast: 0.17, stl: -0.752, blk: 0.705, tpm: -0.963, fgImpact: 0.435, ftImpact: -0.118, to: 0.982 } },
          { name: "Jalen Green", min: 34, pts: 23, reb: 5, ast: 4, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 8, fga: 16, ftm: 5, fta: 5, composite: 6.05, zScores: { pts: 1.456, reb: 0.343, ast: 0.584, stl: 1.325, blk: 0.705, tpm: 0.449, fgImpact: 0.295, ftImpact: 1.421, to: -0.529 } },
          { name: "Jeremiah Fears", min: 34, pts: 8, reb: 7, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 10, ftm: 6, fta: 6, composite: -1.32, zScores: { pts: -0.369, reb: 0.949, ast: 0.997, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -2.562, ftImpact: 1.706, to: 0.227 } },
          { name: "Herbert Jones", min: 22, pts: 3, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -0.977, reb: -1.172, ast: -1.07, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: -0.938, ftImpact: 0, to: 0.227 } },
          { name: "Saddiq Bey", min: 23, pts: 16, reb: 3, ast: 2, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 3, composite: 4.42, zScores: { pts: 0.604, reb: -0.263, ast: -0.243, stl: 2.363, blk: 0.705, tpm: 0.449, fgImpact: 0.221, ftImpact: -0.402, to: 0.982 } },
          { name: "Trendon Watford", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.45, zScores: { pts: -0.855, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: 0.362, ftImpact: -0.686, to: 0.227 } },
          { name: "DeAndre Jordan", min: 7, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.72, zScores: { pts: -1.22, reb: -0.869, ast: -0.657, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: -0.686, to: 0.982 } },
          { name: "Derik Queen", min: 16, pts: 4, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.855, reb: 0.343, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.074, ftImpact: 0, to: -0.529 } },
          { name: "Terance Mann", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } }
        ]
      }
    },
      {
      id: "401910144",
      line: "Chicago Bulls 111 @ San Antonio Spurs 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 111,
        players: [
          { name: "Jalen Smith", min: 28, pts: 13, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 2, composite: -1.31, zScores: { pts: 0.239, reb: 0.343, ast: -1.07, stl: -0.752, blk: 0.705, tpm: -0.257, fgImpact: 1.196, ftImpact: -1.941, to: 0.227 } },
          { name: "Isaac Okoro", min: 35, pts: 14, reb: 1, ast: 5, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 3, fta: 4, composite: 5.11, zScores: { pts: 0.361, reb: -0.869, ast: 0.997, stl: 2.363, blk: -0.554, tpm: 1.155, fgImpact: 0.797, ftImpact: -0.118, to: 0.982 } },
          { name: "Matas Buzelis", min: 25, pts: 12, reb: 2, ast: 1, stl: 0, blk: 3, to: 4, tpm: 3, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.06, zScores: { pts: 0.118, reb: -0.566, ast: -0.657, stl: -0.752, blk: 3.224, tpm: 1.155, fgImpact: 0.147, ftImpact: -0.686, to: -2.039 } },
          { name: "Norman Powell", min: 31, pts: 24, reb: 1, ast: 1, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 16, ftm: 8, fta: 10, composite: -1.14, zScores: { pts: 1.577, reb: -0.869, ast: -0.657, stl: 0.287, blk: -0.554, tpm: 1.86, fgImpact: -1.078, ftImpact: 0.333, to: -2.039 } },
          { name: "Josh Giddey", min: 33, pts: 13, reb: 10, ast: 10, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 11, ftm: 0, fta: 1, composite: 3.97, zScores: { pts: 0.239, reb: 1.857, ast: 3.064, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: 0.546, ftImpact: -0.971, to: -1.284 } },
          { name: "Patrick Williams", min: 25, pts: 5, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.734, reb: -0.263, ast: 0.17, stl: -0.752, blk: -0.554, tpm: -0.257, fgImpact: -0.901, ftImpact: 0, to: 0.982 } },
          { name: "Nic Claxton", min: 20, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.369, reb: 0.04, ast: -0.657, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 1.122, ftImpact: 0, to: 0.982 } },
          { name: "Buddy Hield", min: 20, pts: 7, reb: 4, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.49, reb: 0.04, ast: 0.584, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: 0.111, ftImpact: 0, to: -1.284 } },
          { name: "Tre Jones", min: 19, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 1.52, zScores: { pts: 0.483, reb: -0.263, ast: 0.584, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.871, ftImpact: 0.853, to: 0.227 } },
          { name: "Jordan Hawkins", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.89, zScores: { pts: -1.342, reb: -0.869, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.325, ftImpact: 0, to: 0.982 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 107,
        players: [
          { name: "Julian Champagnie", min: 31, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.361, reb: 0.343, ast: -1.07, stl: 0.287, blk: -0.554, tpm: 1.86, fgImpact: -0.14, ftImpact: 0, to: 0.982 } },
          { name: "Victor Wembanyama", min: 34, pts: 28, reb: 13, ast: 3, stl: 1, blk: 5, to: 2, tpm: 3, fgm: 9, fga: 18, ftm: 7, fta: 11, composite: 10.09, zScores: { pts: 2.064, reb: 2.766, ast: 0.17, stl: 0.287, blk: 5.743, tpm: 1.155, fgImpact: 0.332, ftImpact: -1.893, to: -0.529 } },
          { name: "Devin Vassell", min: 35, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.369, reb: -0.263, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: -0.827, ftImpact: 0, to: 0.227 } },
          { name: "Stephon Castle", min: 36, pts: 15, reb: 4, ast: 10, stl: 3, blk: 1, to: 5, tpm: 2, fgm: 3, fga: 11, ftm: 7, fta: 8, composite: 3.82, zScores: { pts: 0.483, reb: 0.04, ast: 3.064, stl: 2.363, blk: 0.705, tpm: 0.449, fgImpact: -1.514, ftImpact: 1.019, to: -2.794 } },
          { name: "Dylan Harper", min: 32, pts: 25, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 10, fga: 23, ftm: 4, fta: 4, composite: 3.29, zScores: { pts: 1.699, reb: -0.263, ast: 0.584, stl: 1.325, blk: -0.554, tpm: -0.257, fgImpact: -0.606, ftImpact: 1.137, to: 0.227 } },
          { name: "Tobias Harris", min: 23, pts: 10, reb: 12, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.126, reb: 2.463, ast: -0.657, stl: 1.325, blk: -0.554, tpm: -0.963, fgImpact: 0.184, ftImpact: 0, to: -1.284 } },
          { name: "Carter Bryant", min: 20, pts: 3, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.977, reb: -1.172, ast: -0.243, stl: 0.287, blk: -0.554, tpm: -0.257, fgImpact: -0.613, ftImpact: 0, to: 0.227 } },
          { name: "Luke Kornet", min: 12, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.2, zScores: { pts: -0.855, reb: 0.04, ast: -1.07, stl: 0.287, blk: -0.554, tpm: -0.963, fgImpact: 0.362, ftImpact: 0.569, to: 0.982 } },
          { name: "Tarris Reed Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } },
          { name: "Jordan McLaughlin", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -1.342, reb: -0.566, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: -0.325, ftImpact: 0, to: 0.227 } },
          { name: "Ja'Kobi Gillespie", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.342, reb: -1.172, ast: -1.07, stl: -0.752, blk: -0.554, tpm: -0.963, fgImpact: 0, ftImpact: 0, to: 0.982 } }
        ]
      }
    }
    ]
  },
    "2026-12-19": {
    games: [
      {
      id: "401910145",
      line: "Portland Trail Blazers 119 @ Charlotte Hornets 108 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 119,
        players: [
          { name: "Toumani Camara", min: 39, pts: 23, reb: 3, ast: 2, stl: 2, blk: 0, to: 3, tpm: 7, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 4.63, zScores: { pts: 1.348, reb: -0.486, ast: -0.287, stl: 0.91, blk: -0.511, tpm: 4.037, fgImpact: 0.776, ftImpact: 0, to: -1.156 } },
          { name: "Deni Avdija", min: 40, pts: 16, reb: 12, ast: 9, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 17, ftm: 4, fta: 7, composite: -1.15, zScores: { pts: 0.559, reb: 2.42, ast: 2.496, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: -1.637, ftImpact: -2.276, to: -1.875 } },
          { name: "Donovan Clingan", min: 31, pts: 4, reb: 10, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.793, reb: 1.774, ast: -0.684, stl: 0.033, blk: -0.511, tpm: -0.891, fgImpact: 0.124, ftImpact: 0, to: -0.437 } },
          { name: "Ja Morant", min: 39, pts: 31, reb: 3, ast: 7, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 11, fga: 19, ftm: 5, fta: 5, composite: 6.39, zScores: { pts: 2.249, reb: -0.486, ast: 1.701, stl: 0.033, blk: -0.511, tpm: 1.925, fgImpact: 1.519, ftImpact: 1.84, to: -1.875 } },
          { name: "Jayson Kent", min: 18, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -0.568, reb: -0.163, ast: -1.082, stl: 0.033, blk: -0.511, tpm: 0.517, fgImpact: -0.432, ftImpact: 0, to: 0.282 } },
          { name: "Robert Williams III", min: 21, pts: 10, reb: 10, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 2, composite: 1.28, zScores: { pts: -0.117, reb: 1.774, ast: -0.287, stl: 0.033, blk: 1.559, tpm: -0.891, fgImpact: 1.424, ftImpact: -2.498, to: 0.282 } },
          { name: "Jrue Holiday", min: 34, pts: 9, reb: 9, ast: 6, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 3, composite: -0.74, zScores: { pts: -0.23, reb: 1.451, ast: 1.303, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -0.926, ftImpact: -0.513, to: -1.156 } },
          { name: "Scoot Henderson", min: 29, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 0.01, zScores: { pts: 0.784, reb: -0.486, ast: 0.111, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.652, ftImpact: 0.222, to: -0.437 } },
          { name: "Sidy Cissoko", min: 14, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -6.19, zScores: { pts: -1.018, reb: -0.809, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: 0.062, ftImpact: -2.498, to: 1.001 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 108,
        players: [
          { name: "Moussa Diabate", min: 36, pts: 5, reb: 9, ast: 4, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 1.39, zScores: { pts: -0.68, reb: 1.451, ast: 0.508, stl: -0.843, blk: 2.594, tpm: -0.891, fgImpact: -0.154, ftImpact: -0.881, to: 0.282 } },
          { name: "Brandon Miller", min: 38, pts: 18, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 18, ftm: 4, fta: 4, composite: 0.98, zScores: { pts: 0.784, reb: -0.809, ast: 0.508, stl: 0.033, blk: -0.511, tpm: 0.517, fgImpact: -1.296, ftImpact: 1.472, to: 0.282 } },
          { name: "Naz Reid", min: 43, pts: 28, reb: 8, ast: 3, stl: 3, blk: 2, to: 5, tpm: 2, fgm: 12, fga: 23, ftm: 2, fta: 2, composite: 6.18, zScores: { pts: 1.911, reb: 1.128, ast: 0.111, stl: 1.786, blk: 1.559, tpm: 0.517, fgImpact: 1.025, ftImpact: 0.736, to: -2.594 } },
          { name: "Grayson Allen", min: 39, pts: 8, reb: 4, ast: 2, stl: 6, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: -0.342, reb: -0.163, ast: -0.287, stl: 4.415, blk: -0.511, tpm: -0.891, fgImpact: -1.421, ftImpact: 0, to: 1.001 } },
          { name: "Coby White", min: 36, pts: 30, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 8, fga: 18, ftm: 8, fta: 8, composite: 8.25, zScores: { pts: 2.136, reb: -1.132, ast: 0.508, stl: 0.033, blk: -0.511, tpm: 3.333, fgImpact: -0.059, ftImpact: 2.943, to: 1.001 } },
          { name: "Grant Williams", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.68, reb: -1.132, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: 0.124, ftImpact: 0, to: 1.001 } },
          { name: "Tidjane Salaun", min: 12, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.22, zScores: { pts: -0.568, reb: -0.809, ast: -0.684, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.681, ftImpact: 0, to: 1.001 } },
          { name: "Ryan Kalkbrenner", min: 17, pts: 4, reb: 6, ast: 0, stl: 1, blk: 5, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: -0.793, reb: 0.482, ast: -1.082, stl: 0.033, blk: 4.664, tpm: -0.891, fgImpact: 0.681, ftImpact: 0, to: -0.437 } },
          { name: "Dennis Schroder", min: 16, pts: 2, reb: 0, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -2.83, zScores: { pts: -1.018, reb: -1.455, ast: 0.508, stl: 0.91, blk: -0.511, tpm: -0.891, fgImpact: -1.391, ftImpact: 0.736, to: 0.282 } },
          { name: "Christian Anderson", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.018, reb: -0.486, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: 0.062, ftImpact: 0, to: 0.282 } }
        ]
      }
    },
      {
      id: "401910146",
      line: "Orlando Magic 91 @ Atlanta Hawks 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORL", name: "Orlando Magic", score: 91,
        players: [
          { name: "Tristan da Silva", min: 36, pts: 17, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: -0.9, zScores: { pts: 0.672, reb: -0.163, ast: -0.287, stl: -0.843, blk: -0.511, tpm: 1.221, fgImpact: -0.245, ftImpact: -1.027, to: 0.282 } },
          { name: "Wendell Carter Jr.", min: 35, pts: 7, reb: 10, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1, zScores: { pts: -0.455, reb: 1.774, ast: -0.287, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -0.926, ftImpact: 0, to: -0.437 } },
          { name: "Goga Bitadze", min: 23, pts: 4, reb: 12, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.06, zScores: { pts: -0.793, reb: 2.42, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: 0.681, ftImpact: 0, to: -0.437 } },
          { name: "Desmond Bane", min: 35, pts: 22, reb: 2, ast: 4, stl: 0, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 15, ftm: 3, fta: 3, composite: 4.79, zScores: { pts: 1.235, reb: -0.809, ast: 0.508, stl: -0.843, blk: 0.524, tpm: 2.629, fgImpact: 0.157, ftImpact: 1.104, to: 0.282 } },
          { name: "Jalen Suggs", min: 32, pts: 21, reb: 9, ast: 3, stl: 0, blk: 0, to: 5, tpm: 2, fgm: 8, fga: 17, ftm: 3, fta: 4, composite: -0.67, zScores: { pts: 1.122, reb: 1.451, ast: 0.111, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.22, ftImpact: -0.145, to: -2.594 } },
          { name: "Nikola Vucevic", min: 31, pts: 3, reb: 9, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: -0.906, reb: 1.451, ast: 1.303, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -1.051, ftImpact: 0, to: 0.282 } },
          { name: "Kevin Porter Jr.", min: 23, pts: 13, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 18, ftm: 3, fta: 4, composite: -4.34, zScores: { pts: 0.221, reb: -0.163, ast: -0.684, stl: 0.91, blk: -0.511, tpm: -0.891, fgImpact: -1.915, ftImpact: -0.145, to: -1.156 } },
          { name: "Anthony Black", min: 26, pts: 4, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.04, zScores: { pts: -0.793, reb: 0.159, ast: 0.508, stl: -0.843, blk: 0.524, tpm: -0.891, fgImpact: -0.71, ftImpact: 0, to: 1.001 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 99,
        players: [
          { name: "Onyeka Okongwu", min: 26, pts: 9, reb: 8, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -0.23, reb: 1.128, ast: 0.111, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: -0.586, ftImpact: 0, to: 1.001 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 24, reb: 7, ast: 6, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 7, fga: 21, ftm: 7, fta: 9, composite: 2.76, zScores: { pts: 1.46, reb: 0.805, ast: 1.303, stl: 0.033, blk: 0.524, tpm: 1.221, fgImpact: -1.512, ftImpact: 0.077, to: -1.156 } },
          { name: "Luguentz Dort", min: 30, pts: 6, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.568, reb: -0.163, ast: -1.082, stl: 0.91, blk: -0.511, tpm: 0.517, fgImpact: -0.988, ftImpact: 0, to: 1.001 } },
          { name: "Dyson Daniels", min: 33, pts: 8, reb: 9, ast: 7, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: 2.86, zScores: { pts: -0.342, reb: 1.451, ast: 1.701, stl: 2.662, blk: 0.524, tpm: -0.891, fgImpact: -0.029, ftImpact: -2.498, to: 0.282 } },
          { name: "Kingston Flemings", min: 33, pts: 12, reb: 2, ast: 6, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.108, reb: -0.809, ast: 1.303, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.868, ftImpact: 0, to: 0.282 } },
          { name: "Corey Kispert", min: 31, pts: 15, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: -0.48, zScores: { pts: 0.446, reb: -0.486, ast: 0.906, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.095, ftImpact: -0.881, to: 0.282 } },
          { name: "Jalen Wilson", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.906, reb: -1.132, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: 0.062, ftImpact: 0, to: 1.001 } },
          { name: "Zuby Ejiofor", min: 18, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3.3, zScores: { pts: -0.342, reb: -0.486, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: -0.37, ftImpact: -0.881, to: 1.001 } },
          { name: "Jock Landale", min: 22, pts: 9, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 1.4, zScores: { pts: -0.23, reb: 0.159, ast: 0.508, stl: -0.843, blk: 0.524, tpm: -0.891, fgImpact: 0.805, ftImpact: 0.368, to: 1.001 } },
          { name: "RayJ Dennis", min: 9, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -0.68, reb: -1.455, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: -0.432, ftImpact: 0, to: 0.282 } }
        ]
      }
    },
      {
      id: "401910147",
      line: "Chicago Bulls 107 @ Dallas Mavericks 128 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 107,
        players: [
          { name: "Isaac Okoro", min: 24, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5, zScores: { pts: -1.018, reb: -0.163, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -0.772, ftImpact: 0, to: 0.282 } },
          { name: "Matas Buzelis", min: 25, pts: 19, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 5.34, zScores: { pts: 0.897, reb: -0.486, ast: -1.082, stl: 0.91, blk: 0.524, tpm: 1.221, fgImpact: 0.868, ftImpact: 2.207, to: 0.282 } },
          { name: "Nic Claxton", min: 22, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.8, zScores: { pts: -0.568, reb: -0.163, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -0.154, ftImpact: 0.736, to: 0.282 } },
          { name: "Norman Powell", min: 26, pts: 16, reb: 4, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 4, fta: 5, composite: -0.51, zScores: { pts: 0.559, reb: -0.163, ast: -1.082, stl: 0.91, blk: -0.511, tpm: 0.517, fgImpact: -0.524, ftImpact: 0.222, to: -0.437 } },
          { name: "Josh Giddey", min: 24, pts: 2, reb: 4, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 11, ftm: 0, fta: 0, composite: -5.72, zScores: { pts: -1.018, reb: -0.163, ast: 1.303, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -2.442, ftImpact: 0, to: -1.156 } },
          { name: "Zach Collins", min: 16, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.568, reb: -1.132, ast: -1.082, stl: -0.843, blk: -0.511, tpm: 0.517, fgImpact: 0.403, ftImpact: 0, to: -0.437 } },
          { name: "Patrick Williams", min: 27, pts: 8, reb: 6, ast: 5, stl: 1, blk: 3, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 5.1, zScores: { pts: -0.342, reb: 0.482, ast: 0.906, stl: 0.033, blk: 2.594, tpm: 0.517, fgImpact: -0.092, ftImpact: 0, to: 1.001 } },
          { name: "Leonard Miller", min: 21, pts: 15, reb: 4, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 3.07, zScores: { pts: 0.446, reb: -0.163, ast: -0.287, stl: 0.91, blk: 0.524, tpm: -0.187, fgImpact: 1.549, ftImpact: 0, to: 0.282 } },
          { name: "Buddy Hield", min: 18, pts: 3, reb: 4, ast: 3, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.906, reb: -0.163, ast: 0.111, stl: 0.033, blk: 1.559, tpm: -0.187, fgImpact: -1.329, ftImpact: 0, to: 0.282 } },
          { name: "Tre Jones", min: 21, pts: 23, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 9, ftm: 8, fta: 10, composite: 2.13, zScores: { pts: 1.348, reb: -1.132, ast: 0.906, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: 1.827, ftImpact: 0.445, to: 0.282 } },
          { name: "Jordan Hawkins", min: 10, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.793, reb: -1.455, ast: -0.684, stl: 0.033, blk: -0.511, tpm: -0.891, fgImpact: 0.403, ftImpact: 0, to: 0.282 } },
          { name: "Dailyn Swain", min: 8, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -3.84, zScores: { pts: -0.906, reb: -1.455, ast: -0.684, stl: 0.033, blk: -0.511, tpm: -0.891, fgImpact: -0.278, ftImpact: -0.145, to: 1.001 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 128,
        players: [
          { name: "Caleb Martin", min: 28, pts: 7, reb: 3, ast: 5, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: -0.455, reb: -0.486, ast: 0.906, stl: 0.033, blk: 1.559, tpm: -0.187, fgImpact: -0.926, ftImpact: 0, to: 1.001 } },
          { name: "Daniel Gafford", min: 20, pts: 7, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -4.12, zScores: { pts: -0.455, reb: 0.159, ast: -1.082, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: 0.124, ftImpact: -1.763, to: -0.437 } },
          { name: "Morez Johnson Jr.", min: 35, pts: 14, reb: 9, ast: 5, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 7.09, zScores: { pts: 0.334, reb: 1.451, ast: 0.906, stl: 0.033, blk: 2.594, tpm: -0.891, fgImpact: 0.93, ftImpact: 0.736, to: 1.001 } },
          { name: "Cooper Flagg", min: 33, pts: 48, reb: 7, ast: 8, stl: 3, blk: 2, to: 4, tpm: 2, fgm: 18, fga: 24, ftm: 10, fta: 12, composite: 14.69, zScores: { pts: 4.164, reb: 0.805, ast: 2.098, stl: 1.786, blk: 1.559, tpm: 0.517, fgImpact: 4.459, ftImpact: 1.181, to: -1.875 } },
          { name: "Zaccharie Risacher", min: 33, pts: 15, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: 0.446, reb: 0.159, ast: -0.287, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: 1.549, ftImpact: 0, to: 1.001 } },
          { name: "Naji Marshall", min: 23, pts: 10, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.14, zScores: { pts: -0.117, reb: 0.159, ast: -0.287, stl: 0.91, blk: -0.511, tpm: -0.891, fgImpact: 0.311, ftImpact: 0, to: 0.282 } },
          { name: "Santi Aldama", min: 25, pts: 7, reb: 8, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.455, reb: 1.128, ast: 0.508, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -0.926, ftImpact: 0, to: -0.437 } },
          { name: "Moussa Cisse", min: 10, pts: 3, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.28, zScores: { pts: -0.906, reb: 0.482, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -1.051, ftImpact: -0.881, to: 1.001 } },
          { name: "Marcus Sasser", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.74, zScores: { pts: -1.243, reb: -1.455, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: 0, ftImpact: 0, to: 0.282 } },
          { name: "Max Christie", min: 12, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -5.3, zScores: { pts: -0.906, reb: -0.809, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: 0.34, ftImpact: -0.881, to: 0.282 } },
          { name: "Walter Clayton Jr.", min: 19, pts: 14, reb: 0, ast: 2, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 6, fta: 6, composite: 0.75, zScores: { pts: 0.334, reb: -1.455, ast: -0.287, stl: -0.843, blk: 0.524, tpm: 0.517, fgImpact: 0.187, ftImpact: 2.207, to: -0.437 } }
        ]
      }
    },
      {
      id: "401910148",
      line: "Los Angeles Lakers 114 @ Denver Nuggets 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 114,
        players: [
          { name: "Ziaire Williams", min: 32, pts: 14, reb: 6, ast: 3, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 5.38, zScores: { pts: 0.334, reb: 0.482, ast: 0.111, stl: 0.91, blk: 0.524, tpm: 1.221, fgImpact: 1.146, ftImpact: 0.368, to: 0.282 } },
          { name: "Jake LaRavia", min: 37, pts: 13, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 0.63, zScores: { pts: 0.221, reb: -0.809, ast: -0.684, stl: 1.786, blk: -0.511, tpm: 0.517, fgImpact: -0.029, ftImpact: -0.145, to: 0.282 } },
          { name: "Walker Kessler", min: 35, pts: 12, reb: 13, ast: 0, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 4, composite: 2.73, zScores: { pts: 0.108, reb: 2.743, ast: -1.082, stl: 0.033, blk: 2.594, tpm: -0.891, fgImpact: 1.424, ftImpact: -1.763, to: -0.437 } },
          { name: "Austin Reaves", min: 36, pts: 27, reb: 4, ast: 8, stl: 2, blk: 1, to: 6, tpm: 4, fgm: 8, fga: 21, ftm: 7, fta: 9, composite: 2.96, zScores: { pts: 1.798, reb: -0.163, ast: 2.098, stl: 0.91, blk: 0.524, tpm: 1.925, fgImpact: -0.893, ftImpact: 0.077, to: -3.313 } },
          { name: "Quentin Grimes", min: 37, pts: 25, reb: 3, ast: 7, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 15, ftm: 7, fta: 9, composite: 4.12, zScores: { pts: 1.573, reb: -0.486, ast: 1.701, stl: -0.843, blk: 0.524, tpm: 0.517, fgImpact: 0.776, ftImpact: 0.077, to: 0.282 } },
          { name: "Jarred Vanderbilt", min: 11, pts: 0, reb: 5, ast: 1, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.49, zScores: { pts: -1.243, reb: 0.159, ast: -0.684, stl: 2.662, blk: -0.511, tpm: -0.891, fgImpact: 0, ftImpact: 0, to: 1.001 } },
          { name: "Sandro Mamukelashvili", min: 19, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: -1.64, zScores: { pts: -0.568, reb: 0.482, ast: -0.287, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -0.772, ftImpact: 1.472, to: 0.282 } },
          { name: "Collin Sexton", min: 23, pts: 14, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 4, fta: 4, composite: -0.27, zScores: { pts: 0.334, reb: -0.809, ast: 0.508, stl: 0.033, blk: -0.511, tpm: -0.891, fgImpact: 0.033, ftImpact: 1.472, to: -0.437 } },
          { name: "Cameron Carr", min: 8, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -0.906, reb: -0.809, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: -0.494, ftImpact: 0, to: 0.282 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 106,
        players: [
          { name: "Cameron Johnson", min: 29, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 1.22, zScores: { pts: 0.334, reb: 0.159, ast: -1.082, stl: 0.033, blk: -0.511, tpm: 0.517, fgImpact: 0.033, ftImpact: 0.736, to: 1.001 } },
          { name: "Rui Hachimura", min: 33, pts: 9, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.23, reb: 0.482, ast: -1.082, stl: -0.843, blk: -0.511, tpm: -0.187, fgImpact: -0.308, ftImpact: 0, to: 1.001 } },
          { name: "Nikola Jokic", min: 37, pts: 18, reb: 4, ast: 7, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 12, ftm: 7, fta: 8, composite: 0.86, zScores: { pts: 0.784, reb: -0.163, ast: 1.701, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -0.245, ftImpact: 1.326, to: -1.875 } },
          { name: "Jamal Murray", min: 39, pts: 29, reb: 7, ast: 10, stl: 3, blk: 0, to: 5, tpm: 3, fgm: 10, fga: 19, ftm: 6, fta: 8, composite: 6.23, zScores: { pts: 2.023, reb: 0.805, ast: 2.894, stl: 1.786, blk: -0.511, tpm: 1.221, fgImpact: 0.9, ftImpact: -0.291, to: -2.594 } },
          { name: "Christian Braun", min: 33, pts: 9, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.65, zScores: { pts: -0.23, reb: 0.159, ast: 0.508, stl: 0.033, blk: -0.511, tpm: 0.517, fgImpact: 0.187, ftImpact: -0.881, to: -0.437 } },
          { name: "Derrick Jones Jr.", min: 21, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 2, composite: -2.65, zScores: { pts: 0.108, reb: -0.486, ast: -0.684, stl: 0.033, blk: -0.511, tpm: 0.517, fgImpact: 0.589, ftImpact: -2.498, to: 0.282 } },
          { name: "Marvin Bagley III", min: 11, pts: 6, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.568, reb: -0.809, ast: -1.082, stl: 0.033, blk: 0.524, tpm: -0.891, fgImpact: 0.743, ftImpact: 0, to: 1.001 } },
          { name: "DeMar DeRozan", min: 13, pts: 4, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: -0.793, reb: -0.163, ast: -0.684, stl: 0.91, blk: -0.511, tpm: -0.891, fgImpact: -0.772, ftImpact: 0.736, to: 1.001 } },
          { name: "Kris Dunn", min: 16, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.68, reb: -1.132, ast: -0.287, stl: 0.033, blk: -0.511, tpm: -0.187, fgImpact: -0.154, ftImpact: 0, to: 0.282 } },
          { name: "Julian Strawther", min: 9, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.98, zScores: { pts: -1.243, reb: -0.809, ast: -0.684, stl: -0.843, blk: -0.511, tpm: -0.891, fgImpact: -0.556, ftImpact: 0, to: -0.437 } }
        ]
      }
    }
    ]
  },
    "2026-12-20": {
    games: [
      {
      id: "401910149",
      line: "Washington Wizards 102 @ Brooklyn Nets 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 102,
        players: [
          { name: "Anthony Davis", min: 35, pts: 23, reb: 9, ast: 3, stl: 3, blk: 3, to: 1, tpm: 0, fgm: 8, fga: 15, ftm: 7, fta: 8, composite: 9.75, zScores: { pts: 1.398, reb: 1.425, ast: 0.19, stl: 2.367, blk: 2.76, tpm: -0.809, fgImpact: 0.978, ftImpact: 1.229, to: 0.215 } },
          { name: "AJ Dybantsa", min: 37, pts: 10, reb: 9, ast: 6, stl: 3, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 8, ftm: 6, fta: 9, composite: -0.14, zScores: { pts: -0.097, reb: 1.425, ast: 1.337, stl: 2.367, blk: 0.571, tpm: -0.809, fgImpact: -1.194, ftImpact: -1.672, to: -2.063 } },
          { name: "Kyshawn George", min: 33, pts: 18, reb: 3, ast: 1, stl: 0, blk: 1, to: 4, tpm: 3, fgm: 6, fga: 13, ftm: 3, fta: 4, composite: -1.6, zScores: { pts: 0.823, reb: -0.424, ast: -0.574, stl: -0.875, blk: 0.571, tpm: 1, fgImpact: 0.141, ftImpact: -0.2, to: -2.063 } },
          { name: "Alex Sarr", min: 28, pts: 11, reb: 9, ast: 2, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 2.46, zScores: { pts: 0.018, reb: 1.425, ast: -0.192, stl: 0.206, blk: 1.666, tpm: 0.397, fgImpact: -0.357, ftImpact: -0.915, to: 0.215 } },
          { name: "Trae Young", min: 37, pts: 21, reb: 3, ast: 9, stl: 0, blk: 0, to: 5, tpm: 5, fgm: 6, fga: 15, ftm: 4, fta: 5, composite: 0.83, zScores: { pts: 1.168, reb: -0.424, ast: 2.483, stl: -0.875, blk: -0.523, tpm: 2.206, fgImpact: -0.536, ftImpact: 0.157, to: -2.822 } },
          { name: "Khris Middleton", min: 13, pts: 2, reb: 3, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.017, reb: -0.424, ast: -0.956, stl: 1.286, blk: -0.523, tpm: -0.809, fgImpact: -0.259, ftImpact: 0, to: -1.304 } },
          { name: "Tre Mann", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -0.902, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.419, ftImpact: 0, to: 0.974 } },
          { name: "Bub Carrington", min: 15, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -0.327, reb: -0.732, ast: -0.956, stl: 0.206, blk: -0.523, tpm: 0.397, fgImpact: 0.24, ftImpact: 0, to: 0.974 } },
          { name: "Bilal Coulibaly", min: 17, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.017, reb: -0.732, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.419, ftImpact: 0, to: 0.215 } },
          { name: "Will Riley", min: 22, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -0.787, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.16, ftImpact: 0, to: 0.974 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 105,
        players: [
          { name: "Julius Randle", min: 38, pts: 15, reb: 8, ast: 8, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 16, ftm: 1, fta: 4, composite: -2.94, zScores: { pts: 0.478, reb: 1.117, ast: 2.101, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: -0.875, ftImpact: -3.459, to: -1.304 } },
          { name: "Trey Murphy III", min: 33, pts: 22, reb: 0, ast: 2, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 9, ftm: 5, fta: 6, composite: 4.94, zScores: { pts: 1.283, reb: -1.348, ast: -0.192, stl: 1.286, blk: -0.523, tpm: 2.206, fgImpact: 1.496, ftImpact: 0.515, to: 0.215 } },
          { name: "Danny Wolf", min: 21, pts: 5, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: -0.672, reb: -0.424, ast: -0.574, stl: 2.367, blk: -0.523, tpm: -0.206, fgImpact: -1.194, ftImpact: 0, to: 0.974 } },
          { name: "Day'Ron Sharpe", min: 27, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: 0.018, reb: 0.5, ast: -0.192, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 1.416, ftImpact: 0, to: -0.544 } },
          { name: "Mikel Brown Jr.", min: 32, pts: 20, reb: 8, ast: 4, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 4, zScores: { pts: 1.053, reb: 1.117, ast: 0.572, stl: 0.206, blk: -0.523, tpm: 1.603, fgImpact: 0.56, ftImpact: 0.715, to: -1.304 } },
          { name: "Grant Nelson", min: 9, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.787, reb: -1.04, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 0.837, ftImpact: 0, to: 0.974 } },
          { name: "Noah Clowney", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.49, zScores: { pts: -1.247, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.016, ftImpact: 0, to: 0.974 } },
          { name: "Moritz Wagner", min: 13, pts: 5, reb: 6, ast: 4, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -0.43, zScores: { pts: -0.672, reb: 0.5, ast: 0.572, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -0.856, ftImpact: -0.915, to: 0.974 } },
          { name: "Jordan Poole", min: 16, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.69, zScores: { pts: -0.902, reb: -1.04, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.206, fgImpact: -0.597, ftImpact: 0, to: -2.063 } },
          { name: "Keon Ellis", min: 18, pts: 3, reb: 0, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.63, zScores: { pts: -0.902, reb: -1.348, ast: -0.956, stl: 1.286, blk: -0.523, tpm: -0.809, fgImpact: 0.08, ftImpact: -0.915, to: -0.544 } },
          { name: "Egor Demin", min: 25, pts: 17, reb: 6, ast: 4, stl: 2, blk: 1, to: 1, tpm: 5, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 6.2, zScores: { pts: 0.708, reb: 0.5, ast: 0.572, stl: 1.286, blk: 0.571, tpm: 2.206, fgImpact: 0.141, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910150",
      line: "Houston Rockets 106 @ Toronto Raptors 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 106,
        players: [
          { name: "Kevin Durant", min: 35, pts: 21, reb: 1, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 1.61, zScores: { pts: 1.168, reb: -1.04, ast: -0.192, stl: 0.206, blk: 0.571, tpm: -0.206, fgImpact: 0.978, ftImpact: 1.429, to: -1.304 } },
          { name: "Jabari Smith Jr.", min: 12, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.88, zScores: { pts: -0.557, reb: -0.116, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.16, ftImpact: -0.557, to: 0.974 } },
          { name: "Alperen Sengun", min: 36, pts: 26, reb: 10, ast: 7, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 8, fga: 14, ftm: 8, fta: 10, composite: 8.54, zScores: { pts: 1.743, reb: 1.733, ast: 1.719, stl: 1.286, blk: 0.571, tpm: 0.397, fgImpact: 1.317, ftImpact: 0.314, to: -0.544 } },
          { name: "Fred VanVleet", min: 34, pts: 22, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 6, fgm: 8, fga: 20, ftm: 0, fta: 0, composite: 3.36, zScores: { pts: 1.283, reb: -0.424, ast: 0.19, stl: 1.286, blk: -0.523, tpm: 2.808, fgImpact: -0.715, ftImpact: 0, to: -0.544 } },
          { name: "Amen Thompson", min: 31, pts: 4, reb: 8, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -5.34, zScores: { pts: -0.787, reb: 1.117, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -1.274, ftImpact: -0.915, to: -1.304 } },
          { name: "Jae'Sean Tate", min: 6, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.247, reb: 0.192, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.354, ftImpact: 0, to: 0.974 } },
          { name: "Tari Eason", min: 28, pts: 13, reb: 3, ast: 2, stl: 2, blk: 2, to: 3, tpm: 3, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.68, zScores: { pts: 0.248, reb: -0.424, ast: -0.192, stl: 1.286, blk: 1.666, tpm: 1, fgImpact: 0.4, ftImpact: 0, to: -1.304 } },
          { name: "Clint Capela", min: 10, pts: 4, reb: 9, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -0.787, reb: 1.425, ast: -0.956, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 0.499, ftImpact: 0, to: 0.215 } },
          { name: "Marcus Smart", min: 21, pts: 4, reb: 6, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.787, reb: 0.5, ast: -0.192, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -1.533, ftImpact: 0, to: -0.544 } },
          { name: "Bogdan Bogdanovic", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.247, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } },
          { name: "Reed Sheppard", min: 20, pts: 6, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: -0.557, reb: -0.732, ast: 0.19, stl: 1.286, blk: -0.523, tpm: 0.397, fgImpact: -0.179, ftImpact: 0, to: -0.544 } }
        ]
      },
      home: {
        abbr: "TOR", name: "Toronto Raptors", score: 108,
        players: [
          { name: "RJ Barrett", min: 36, pts: 16, reb: 9, ast: 4, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 6, fga: 15, ftm: 4, fta: 6, composite: -0.85, zScores: { pts: 0.593, reb: 1.425, ast: 0.572, stl: 2.367, blk: -0.523, tpm: -0.809, fgImpact: -0.536, ftImpact: -1.115, to: -2.822 } },
          { name: "Collin Murray-Boyles", min: 31, pts: 20, reb: 8, ast: 6, stl: 3, blk: 5, to: 2, tpm: 0, fgm: 7, fga: 15, ftm: 6, fta: 7, composite: 10.56, zScores: { pts: 1.053, reb: 1.117, ast: 1.337, stl: 2.367, blk: 4.949, tpm: -0.809, fgImpact: 0.221, ftImpact: 0.872, to: -0.544 } },
          { name: "Allen Graves", min: 30, pts: 4, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.64, zScores: { pts: -0.787, reb: 0.5, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.259, ftImpact: 0.715, to: 0.974 } },
          { name: "Immanuel Quickley", min: 29, pts: 18, reb: 1, ast: 7, stl: 2, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 4.39, zScores: { pts: 0.823, reb: -1.04, ast: 1.719, stl: 1.286, blk: -0.523, tpm: 1.603, fgImpact: 0.4, ftImpact: 1.429, to: -1.304 } },
          { name: "Jamal Shead", min: 27, pts: 11, reb: 0, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: 0.018, reb: -1.348, ast: 0.955, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -0.616, ftImpact: 0, to: 0.215 } },
          { name: "Jamison Battle", min: 22, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -1.02, zScores: { pts: -0.097, reb: 0.5, ast: -0.574, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: -0.776, ftImpact: 0.715, to: 0.215 } },
          { name: "Nate Bittle", min: 12, pts: 6, reb: 4, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.557, reb: -0.116, ast: -0.574, stl: 0.206, blk: 1.666, tpm: -0.809, fgImpact: -0.099, ftImpact: 0, to: 0.974 } },
          { name: "Malachi Smith", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.247, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } },
          { name: "Ja'Kobe Walter", min: 32, pts: 17, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 4.02, zScores: { pts: 0.708, reb: -0.424, ast: -0.192, stl: 1.286, blk: -0.523, tpm: 1, fgImpact: 0.48, ftImpact: 0.715, to: 0.974 } },
          { name: "Alijah Martin", min: 15, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.34, zScores: { pts: -0.557, reb: 0.192, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -0.179, ftImpact: -0.915, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910151",
      line: "Phoenix Suns 105 @ Memphis Grizzlies 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 105,
        players: [
          { name: "Miles Bridges", min: 38, pts: 19, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 3, fta: 4, composite: 2.94, zScores: { pts: 0.938, reb: 0.5, ast: -0.574, stl: 1.286, blk: -0.523, tpm: 0.397, fgImpact: 0.898, ftImpact: -0.2, to: 0.215 } },
          { name: "Ryan Dunn", min: 20, pts: 2, reb: 6, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -1.017, reb: 0.5, ast: -0.192, stl: 1.286, blk: -0.523, tpm: -0.809, fgImpact: 0.419, ftImpact: 0, to: -0.544 } },
          { name: "Khaman Maluach", min: 22, pts: 4, reb: 6, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.787, reb: 0.5, ast: -0.574, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -0.856, ftImpact: 0, to: -0.544 } },
          { name: "Devin Booker", min: 39, pts: 35, reb: 9, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 11, fga: 24, ftm: 12, fta: 14, composite: 8.64, zScores: { pts: 2.779, reb: 1.425, ast: 0.955, stl: 1.286, blk: -0.523, tpm: -0.206, fgImpact: 0.202, ftImpact: 1.744, to: 0.974 } },
          { name: "Dejounte Murray", min: 32, pts: 15, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.478, reb: -0.424, ast: 0.955, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: 0.221, ftImpact: 0, to: 0.215 } },
          { name: "Oso Ighodaro", min: 25, pts: 6, reb: 7, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: -0.557, reb: 0.808, ast: -0.192, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 0.579, ftImpact: 0, to: -0.544 } },
          { name: "Rasheer Fleming", min: 14, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.49, zScores: { pts: -0.672, reb: -0.116, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.16, ftImpact: -1.272, to: 0.974 } },
          { name: "Luke Kennard", min: 14, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.017, reb: -0.732, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.936, ftImpact: 0, to: 0.215 } },
          { name: "Jordan Goodwin", min: 20, pts: 12, reb: 2, ast: 2, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.3, zScores: { pts: 0.133, reb: -0.732, ast: -0.192, stl: 1.286, blk: 0.571, tpm: 1.603, fgImpact: 0.658, ftImpact: 0, to: 0.974 } },
          { name: "Jamaree Bouyea", min: 16, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.672, reb: -1.348, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -1.194, ftImpact: 0, to: 0.974 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 96,
        players: [
          { name: "Kris Murray", min: 31, pts: 8, reb: 6, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.15, zScores: { pts: -0.327, reb: 0.5, ast: -0.574, stl: 0.206, blk: 0.571, tpm: 0.397, fgImpact: 0.917, ftImpact: 0, to: -0.544 } },
          { name: "Cedric Coward", min: 36, pts: 31, reb: 6, ast: 3, stl: 1, blk: 1, to: 6, tpm: 7, fgm: 11, fga: 25, ftm: 2, fta: 2, composite: 4.19, zScores: { pts: 2.319, reb: 0.5, ast: 0.19, stl: 0.206, blk: 0.571, tpm: 3.411, fgImpact: -0.136, ftImpact: 0.715, to: -3.582 } },
          { name: "Jaylen Wells", min: 23, pts: 6, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: -2.01, zScores: { pts: -0.557, reb: 0.192, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -0.936, ftImpact: -0.2, to: 0.974 } },
          { name: "Zach Edey", min: 25, pts: 6, reb: 8, ast: 3, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: -0.557, reb: 1.117, ast: 0.19, stl: -0.875, blk: 3.855, tpm: -0.809, fgImpact: 0.24, ftImpact: 0, to: 0.215 } },
          { name: "Cam Spencer", min: 36, pts: 11, reb: 6, ast: 7, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 16, ftm: 2, fta: 2, composite: -0.5, zScores: { pts: 0.018, reb: 0.5, ast: 1.719, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -2.389, ftImpact: 0.715, to: -0.544 } },
          { name: "Jerami Grant", min: 20, pts: 9, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 0.56, zScores: { pts: -0.212, reb: -0.732, ast: -0.956, stl: 0.206, blk: 0.571, tpm: -0.206, fgImpact: -0.517, ftImpact: 1.429, to: 0.974 } },
          { name: "Taylor Hendricks", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.6, zScores: { pts: -1.017, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.597, ftImpact: 0, to: 0.215 } },
          { name: "Isaiah Stewart", min: 22, pts: 14, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 0.87, zScores: { pts: 0.363, reb: 0.192, ast: -0.956, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 0.738, ftImpact: 1.429, to: 0.215 } },
          { name: "Scotty Pippen Jr.", min: 15, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -0.672, reb: -0.732, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.16, ftImpact: 0, to: -1.304 } },
          { name: "Jahmai Mashack", min: 11, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.247, reb: -1.04, ast: -0.192, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } },
          { name: "Javon Small", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -0.787, reb: -0.732, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.517, ftImpact: 0, to: -0.544 } }
        ]
      }
    },
      {
      id: "401910152",
      line: "Utah Jazz 115 @ Cleveland Cavaliers 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 115,
        players: [
          { name: "Lauri Markkanen", min: 35, pts: 20, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 15, ftm: 5, fta: 6, composite: 3.18, zScores: { pts: 1.053, reb: 1.425, ast: -0.192, stl: -0.875, blk: 0.571, tpm: 1, fgImpact: -0.536, ftImpact: 0.515, to: 0.215 } },
          { name: "Jaren Jackson Jr.", min: 21, pts: 10, reb: 7, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 11, ftm: 4, fta: 6, composite: -1.12, zScores: { pts: -0.097, reb: 0.808, ast: -0.192, stl: 1.286, blk: -0.523, tpm: -0.809, fgImpact: -1.453, ftImpact: -1.115, to: 0.974 } },
          { name: "Jusuf Nurkic", min: 20, pts: 4, reb: 8, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.18, zScores: { pts: -0.787, reb: 1.117, ast: 1.337, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.179, ftImpact: 0, to: -0.544 } },
          { name: "Keyonte George", min: 36, pts: 21, reb: 6, ast: 12, stl: 3, blk: 0, to: 5, tpm: 2, fgm: 8, fga: 19, ftm: 3, fta: 4, composite: 4.14, zScores: { pts: 1.168, reb: 0.5, ast: 3.63, stl: 2.367, blk: -0.523, tpm: 0.397, fgImpact: -0.376, ftImpact: -0.2, to: -2.822 } },
          { name: "Ace Bailey", min: 34, pts: 24, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 5, fgm: 9, fga: 13, ftm: 1, fta: 2, composite: 4.06, zScores: { pts: 1.513, reb: -0.116, ast: -0.956, stl: -0.875, blk: 0.571, tpm: 2.206, fgImpact: 2.413, ftImpact: -0.915, to: 0.215 } },
          { name: "Brice Sensabaugh", min: 19, pts: 9, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: -2.42, zScores: { pts: -0.212, reb: -0.732, ast: -0.956, stl: 1.286, blk: -0.523, tpm: -0.206, fgImpact: -0.019, ftImpact: -1.272, to: 0.215 } },
          { name: "Jaxson Hayes", min: 28, pts: 19, reb: 7, ast: 5, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 9, ftm: 3, fta: 5, composite: 2.58, zScores: { pts: 0.938, reb: 0.808, ast: 0.955, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 3.01, ftImpact: -1.472, to: -0.544 } },
          { name: "Svi Mykhailiuk", min: 22, pts: 3, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.902, reb: -0.424, ast: 0.19, stl: -0.875, blk: 0.571, tpm: -0.206, fgImpact: -0.259, ftImpact: 0, to: 0.974 } },
          { name: "Josh Okogie", min: 14, pts: 0, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.247, reb: -0.116, ast: -0.956, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -1.354, ftImpact: 0, to: 0.974 } },
          { name: "Cam Thomas", min: 12, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -5.8, zScores: { pts: -0.672, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.936, ftImpact: 0.715, to: -1.304 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 119,
        players: [
          { name: "Jarrett Allen", min: 27, pts: 11, reb: 5, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 5, composite: 1.57, zScores: { pts: 0.018, reb: 0.192, ast: -0.956, stl: 0.206, blk: 2.76, tpm: -0.809, fgImpact: 0.658, ftImpact: -1.472, to: 0.974 } },
          { name: "Evan Mobley", min: 36, pts: 13, reb: 9, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 13, ftm: 3, fta: 6, composite: -3.47, zScores: { pts: 0.248, reb: 1.425, ast: -0.574, stl: -0.875, blk: 0.571, tpm: 0.397, fgImpact: -1.373, ftImpact: -2.744, to: -0.544 } },
          { name: "James Harden", min: 34, pts: 22, reb: 4, ast: 8, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 6, fta: 6, composite: 5.52, zScores: { pts: 1.283, reb: -0.116, ast: 2.101, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: 0.898, ftImpact: 2.144, to: 0.215 } },
          { name: "Donovan Mitchell", min: 37, pts: 28, reb: 2, ast: 4, stl: 3, blk: 0, to: 4, tpm: 5, fgm: 8, fga: 17, ftm: 7, fta: 7, composite: 6.6, zScores: { pts: 1.973, reb: -0.732, ast: 0.572, stl: 2.367, blk: -0.523, tpm: 2.206, fgImpact: 0.301, ftImpact: 2.501, to: -2.063 } },
          { name: "Sam Merrill", min: 22, pts: 6, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.557, reb: -0.424, ast: 0.572, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: 0.499, ftImpact: 0, to: 0.215 } },
          { name: "Thomas Bryant", min: 12, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.35, zScores: { pts: 0.133, reb: -0.424, ast: -0.192, stl: -0.875, blk: -0.523, tpm: 1.603, fgImpact: 0.658, ftImpact: 0, to: 0.974 } },
          { name: "Peyton Watson", min: 26, pts: 16, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 0.57, zScores: { pts: 0.593, reb: -0.424, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 1.914, ftImpact: 0.715, to: -0.544 } },
          { name: "Craig Porter Jr.", min: 26, pts: 6, reb: 7, ast: 8, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: 3.34, zScores: { pts: -0.557, reb: 0.808, ast: 2.101, stl: 1.286, blk: 0.571, tpm: -0.206, fgImpact: 0.08, ftImpact: -0.2, to: -0.544 } },
          { name: "Meleek Thomas", min: 20, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.672, reb: -0.732, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -0.856, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910153",
      line: "Sacramento Kings 107 @ Miami Heat 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 107,
        players: [
          { name: "Domantas Sabonis", min: 36, pts: 20, reb: 15, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 14, ftm: 2, fta: 3, composite: 4.36, zScores: { pts: 1.053, reb: 3.273, ast: 0.19, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 2.074, ftImpact: -0.557, to: -0.544 } },
          { name: "De'Andre Hunter", min: 38, pts: 18, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 2.93, zScores: { pts: 0.823, reb: -0.116, ast: 0.19, stl: 0.206, blk: -0.523, tpm: 1, fgImpact: 0.818, ftImpact: 1.072, to: -0.544 } },
          { name: "Precious Achiuwa", min: 34, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: -2.34, zScores: { pts: -0.327, reb: 0.192, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.114, ftImpact: 0.715, to: 0.974 } },
          { name: "Zach LaVine", min: 34, pts: 19, reb: 4, ast: 3, stl: 2, blk: 2, to: 2, tpm: 3, fgm: 7, fga: 16, ftm: 2, fta: 3, composite: 3.74, zScores: { pts: 0.938, reb: -0.116, ast: 0.19, stl: 1.286, blk: 1.666, tpm: 1, fgImpact: -0.117, ftImpact: -0.557, to: -0.544 } },
          { name: "Darius Acuff Jr.", min: 33, pts: 25, reb: 3, ast: 13, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 10, fga: 22, ftm: 3, fta: 4, composite: 4.67, zScores: { pts: 1.628, reb: -0.424, ast: 4.012, stl: 0.206, blk: -0.523, tpm: 0.397, fgImpact: 0.123, ftImpact: -0.2, to: -0.544 } },
          { name: "Leaky Black", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.247, reb: -0.424, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.677, ftImpact: 0, to: 0.974 } },
          { name: "Dylan Cardwell", min: 5, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.247, reb: -0.116, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.677, ftImpact: 0, to: 0.974 } },
          { name: "Maxime Raynaud", min: 12, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.787, reb: -0.116, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.16, ftImpact: 0, to: 0.215 } },
          { name: "Gabe Vincent", min: 13, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -0.672, reb: -0.732, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.517, ftImpact: 0, to: 0.974 } },
          { name: "Malik Monk", min: 10, pts: 6, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.557, reb: -1.348, ast: -0.956, stl: 0.206, blk: -0.523, tpm: 0.397, fgImpact: 0.499, ftImpact: 0, to: 0.215 } },
          { name: "Daeqwon Plowden", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.88, zScores: { pts: -1.247, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.215 } },
          { name: "Emanuel Sharp", min: 13, pts: 2, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.93, zScores: { pts: -1.017, reb: -0.732, ast: -0.192, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -0.936, ftImpact: 0, to: 0.974 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 119,
        players: [
          { name: "Giannis Antetokounmpo", min: 33, pts: 33, reb: 10, ast: 6, stl: 3, blk: 6, to: 3, tpm: 1, fgm: 10, fga: 18, ftm: 12, fta: 14, composite: 15.74, zScores: { pts: 2.549, reb: 1.733, ast: 1.337, stl: 2.367, blk: 6.043, tpm: -0.206, fgImpact: 1.477, ftImpact: 1.744, to: -1.304 } },
          { name: "Bam Adebayo", min: 34, pts: 30, reb: 15, ast: 2, stl: 3, blk: 1, to: 3, tpm: 2, fgm: 9, fga: 18, ftm: 10, fta: 14, composite: 6.52, zScores: { pts: 2.204, reb: 3.273, ast: -0.192, stl: 2.367, blk: 0.571, tpm: 0.397, fgImpact: 0.72, ftImpact: -1.515, to: -1.304 } },
          { name: "Klay Thompson", min: 27, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.018, reb: -0.732, ast: -0.574, stl: 0.206, blk: -0.523, tpm: 1, fgImpact: 0.32, ftImpact: 0, to: 0.974 } },
          { name: "Davion Mitchell", min: 32, pts: 9, reb: 3, ast: 9, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 11, ftm: 1, fta: 1, composite: -0.16, zScores: { pts: -0.212, reb: -0.424, ast: 2.483, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.696, ftImpact: 0.357, to: -0.544 } },
          { name: "Pelle Larsson", min: 30, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -2.83, zScores: { pts: -0.327, reb: -0.116, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.16, ftImpact: -0.2, to: 0.215 } },
          { name: "Bobby Portis", min: 19, pts: 6, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 1, composite: -0.84, zScores: { pts: -0.557, reb: 1.425, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.856, ftImpact: 0.357, to: 0.974 } },
          { name: "Nikola Jovic", min: 25, pts: 15, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 1, composite: 1.7, zScores: { pts: 0.478, reb: -0.116, ast: 0.955, stl: -0.875, blk: -0.523, tpm: 1, fgImpact: 1.834, ftImpact: -1.272, to: 0.215 } },
          { name: "Tim Hardaway Jr.", min: 16, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -3.14, zScores: { pts: -0.787, reb: -0.732, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -1.613, ftImpact: 0.715, to: 0.974 } },
          { name: "Ryan Conwell", min: 24, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -6.89, zScores: { pts: -0.902, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -2.29, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910154",
      line: "Oklahoma City Thunder 120 @ Atlanta Hawks 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 120,
        players: [
          { name: "Isaiah Hartenstein", min: 30, pts: 10, reb: 16, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.75, zScores: { pts: -0.097, reb: 3.581, ast: 0.19, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: 1.416, ftImpact: 0, to: -1.304 } },
          { name: "Kenrich Williams", min: 28, pts: 14, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: 0.363, reb: -0.732, ast: -0.192, stl: 0.206, blk: 0.571, tpm: 0.397, fgImpact: 1.077, ftImpact: 0.715, to: 0.215 } },
          { name: "Shai Gilgeous-Alexander", min: 38, pts: 34, reb: 6, ast: 6, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 12, fga: 25, ftm: 10, fta: 10, composite: 9.96, zScores: { pts: 2.664, reb: 0.5, ast: 1.337, stl: 1.286, blk: 0.571, tpm: -0.809, fgImpact: 0.621, ftImpact: 3.574, to: 0.215 } },
          { name: "Jared McCain", min: 30, pts: 25, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 8, fga: 12, ftm: 4, fta: 6, composite: 1.46, zScores: { pts: 1.628, reb: -0.732, ast: -0.574, stl: -0.875, blk: -0.523, tpm: 2.206, fgImpact: 1.994, ftImpact: -1.115, to: -0.544 } },
          { name: "Bennett Stirtz", min: 29, pts: 13, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 3.38, zScores: { pts: 0.248, reb: -0.732, ast: 0.955, stl: 0.206, blk: -0.523, tpm: 1, fgImpact: 0.579, ftImpact: 1.429, to: 0.215 } },
          { name: "Brooks Barnhizer", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -1.247, reb: -0.424, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.215 } },
          { name: "Aday Mara", min: 25, pts: 12, reb: 7, ast: 2, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 2.48, zScores: { pts: 0.133, reb: 0.808, ast: -0.192, stl: 2.367, blk: 0.571, tpm: -0.809, fgImpact: 0.141, ftImpact: 0, to: -0.544 } },
          { name: "Nique Clifford", min: 24, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 0.03, zScores: { pts: -0.212, reb: -0.424, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: 0.499, ftImpact: 1.429, to: 0.215 } },
          { name: "Josh Dix", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.247, reb: -1.04, ast: -0.956, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.974 } },
          { name: "Nikola Topic", min: 18, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -7.48, zScores: { pts: -0.902, reb: -0.732, ast: 0.19, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.613, ftImpact: -0.915, to: -1.304 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 110,
        players: [
          { name: "Onyeka Okongwu", min: 36, pts: 28, reb: 10, ast: 5, stl: 2, blk: 1, to: 3, tpm: 6, fgm: 9, fga: 17, ftm: 4, fta: 4, composite: 10.51, zScores: { pts: 1.973, reb: 1.733, ast: 0.955, stl: 1.286, blk: 0.571, tpm: 2.808, fgImpact: 1.058, ftImpact: 1.429, to: -1.304 } },
          { name: "Nickeil Alexander-Walker", min: 36, pts: 22, reb: 3, ast: 2, stl: 0, blk: 1, to: 5, tpm: 3, fgm: 8, fga: 19, ftm: 3, fta: 4, composite: -2.03, zScores: { pts: 1.283, reb: -0.424, ast: -0.192, stl: -0.875, blk: 0.571, tpm: 1, fgImpact: -0.376, ftImpact: -0.2, to: -2.822 } },
          { name: "Luguentz Dort", min: 33, pts: 15, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 2.57, zScores: { pts: 0.478, reb: 0.192, ast: -0.192, stl: 0.206, blk: -0.523, tpm: 1, fgImpact: -0.277, ftImpact: 0.715, to: 0.974 } },
          { name: "Dyson Daniels", min: 34, pts: 6, reb: 6, ast: 7, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.39, zScores: { pts: -0.557, reb: 0.5, ast: 1.719, stl: 2.367, blk: -0.523, tpm: -0.809, fgImpact: 0.24, ftImpact: 0, to: -0.544 } },
          { name: "Kingston Flemings", min: 36, pts: 14, reb: 6, ast: 8, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 2.19, zScores: { pts: 0.363, reb: 0.5, ast: 2.101, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: 0.56, ftImpact: 0, to: -1.304 } },
          { name: "Dorian Finney-Smith", min: 4, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -1.017, reb: -1.04, ast: -0.956, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 0.419, ftImpact: 0, to: 0.974 } },
          { name: "Corey Kispert", min: 21, pts: 9, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.04, zScores: { pts: -0.212, reb: -0.732, ast: -0.192, stl: 1.286, blk: -0.523, tpm: -0.206, fgImpact: -0.357, ftImpact: 0, to: 0.974 } },
          { name: "Zuby Ejiofor", min: 18, pts: 12, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.58, zScores: { pts: 0.133, reb: -1.04, ast: -0.956, stl: -0.875, blk: 0.571, tpm: 0.397, fgImpact: 0.658, ftImpact: 0.715, to: 0.974 } },
          { name: "Jock Landale", min: 12, pts: 0, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.98, zScores: { pts: -1.247, reb: -0.424, ast: -0.192, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: -0.677, ftImpact: -2.544, to: 0.215 } },
          { name: "RayJ Dennis", min: 11, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -5.53, zScores: { pts: -1.017, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.693, ftImpact: 0.715, to: 0.974 } }
        ]
      }
    },
      {
      id: "401910155",
      line: "San Antonio Spurs 109 @ New Orleans Pelicans 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 109,
        players: [
          { name: "Julian Champagnie", min: 33, pts: 24, reb: 9, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 8, fta: 9, composite: 5.93, zScores: { pts: 1.513, reb: 1.425, ast: -0.574, stl: 0.206, blk: -0.523, tpm: 1.603, fgImpact: 0.48, ftImpact: 1.587, to: 0.215 } },
          { name: "Victor Wembanyama", min: 35, pts: 27, reb: 12, ast: 1, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 8, fga: 17, ftm: 11, fta: 12, composite: 7.46, zScores: { pts: 1.858, reb: 2.349, ast: -0.574, stl: -0.875, blk: 3.855, tpm: -0.809, fgImpact: 0.301, ftImpact: 2.659, to: -1.304 } },
          { name: "Devin Vassell", min: 31, pts: 21, reb: 6, ast: 5, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 15, ftm: 2, fta: 2, composite: 7.05, zScores: { pts: 1.168, reb: 0.5, ast: 0.955, stl: 1.286, blk: -0.523, tpm: 1, fgImpact: 0.978, ftImpact: 0.715, to: 0.974 } },
          { name: "Stephon Castle", min: 32, pts: 16, reb: 4, ast: 9, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 7, fga: 17, ftm: 0, fta: 0, composite: 3.46, zScores: { pts: 0.593, reb: -0.116, ast: 2.483, stl: 1.286, blk: 0.571, tpm: 0.397, fgImpact: -0.456, ftImpact: 0, to: -1.304 } },
          { name: "Dylan Harper", min: 34, pts: 13, reb: 7, ast: 7, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 13, ftm: 3, fta: 4, composite: -1.55, zScores: { pts: 0.248, reb: 0.808, ast: 1.719, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.616, ftImpact: -0.2, to: -1.304 } },
          { name: "Harrison Barnes", min: 20, pts: 3, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.902, reb: -1.04, ast: -0.574, stl: 1.286, blk: -0.523, tpm: -0.206, fgImpact: -0.597, ftImpact: 0, to: 0.974 } },
          { name: "David Jones Garcia", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.247, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } },
          { name: "Carter Bryant", min: 30, pts: 5, reb: 7, ast: 2, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 1.36, zScores: { pts: -0.672, reb: 0.808, ast: -0.192, stl: 2.367, blk: 0.571, tpm: -0.206, fgImpact: -1.533, ftImpact: 0, to: 0.215 } },
          { name: "Luke Kornet", min: 13, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.247, reb: -0.424, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.974 } },
          { name: "Tarris Reed Jr.", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.247, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } },
          { name: "Jordan McLaughlin", min: 8, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -1.247, reb: -0.424, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -1.016, ftImpact: 0, to: 0.974 } },
          { name: "Ja'Kobi Gillespie", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.247, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.974 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 96,
        players: [
          { name: "Michael Porter Jr.", min: 30, pts: 12, reb: 11, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 1.77, zScores: { pts: 0.133, reb: 2.041, ast: 0.19, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.357, ftImpact: 1.429, to: -0.544 } },
          { name: "Zion Williamson", min: 40, pts: 17, reb: 4, ast: 3, stl: 1, blk: 2, to: 2, tpm: 1, fgm: 7, fga: 16, ftm: 2, fta: 4, composite: -0.04, zScores: { pts: 0.708, reb: -0.116, ast: 0.19, stl: 0.206, blk: 1.666, tpm: -0.206, fgImpact: -0.117, ftImpact: -1.83, to: -0.544 } },
          { name: "Yves Missi", min: 19, pts: 9, reb: 9, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.85, zScores: { pts: -0.212, reb: 1.425, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: 0.32, ftImpact: -0.915, to: 0.215 } },
          { name: "Jalen Green", min: 32, pts: 15, reb: 5, ast: 5, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 17, ftm: 2, fta: 2, composite: 2.35, zScores: { pts: 0.478, reb: 0.192, ast: 0.955, stl: 1.286, blk: -0.523, tpm: 1, fgImpact: -1.97, ftImpact: 0.715, to: 0.215 } },
          { name: "Jeremiah Fears", min: 37, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 16, ftm: 0, fta: 0, composite: -4.42, zScores: { pts: 0.133, reb: -0.424, ast: -0.192, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: -1.632, ftImpact: 0, to: -1.304 } },
          { name: "Herbert Jones", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.16, zScores: { pts: -1.247, reb: -1.348, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.215 } },
          { name: "Saddiq Bey", min: 17, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -2.39, zScores: { pts: -0.327, reb: -0.732, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.099, ftImpact: 0.357, to: 0.974 } },
          { name: "Derik Queen", min: 24, pts: 8, reb: 10, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 6, composite: -4.88, zScores: { pts: -0.327, reb: 1.733, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: -0.437, ftImpact: -4.374, to: 0.215 } },
          { name: "Terance Mann", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.017, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.419, ftImpact: 0, to: 0.974 } },
          { name: "Bryce McGowens", min: 23, pts: 13, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 4, fta: 5, composite: -1.32, zScores: { pts: 0.248, reb: -0.424, ast: 0.19, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.658, ftImpact: 0.157, to: -0.544 } }
        ]
      }
    },
      {
      id: "401910156",
      line: "Detroit Pistons 115 @ Boston Celtics 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 115,
        players: [
          { name: "Duncan Robinson", min: 34, pts: 15, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.65, zScores: { pts: 0.478, reb: -0.424, ast: 1.337, stl: 0.206, blk: -0.523, tpm: 2.206, fgImpact: 0.4, ftImpact: 0, to: 0.974 } },
          { name: "John Collins", min: 30, pts: 16, reb: 10, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: 1.56, zScores: { pts: 0.593, reb: 1.733, ast: 0.572, stl: -0.875, blk: -0.523, tpm: 1, fgImpact: -0.955, ftImpact: -0.2, to: 0.215 } },
          { name: "Isaiah Joe", min: 27, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: -3.08, zScores: { pts: -0.557, reb: -0.116, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.274, ftImpact: 1.429, to: 0.215 } },
          { name: "Ausar Thompson", min: 30, pts: 12, reb: 8, ast: 7, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 4, composite: 0.27, zScores: { pts: 0.133, reb: 1.117, ast: 1.719, stl: 1.286, blk: -0.523, tpm: -0.809, fgImpact: -0.277, ftImpact: -1.83, to: -0.544 } },
          { name: "Daniss Jenkins", min: 31, pts: 23, reb: 1, ast: 4, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 8, fga: 12, ftm: 3, fta: 3, composite: 3.22, zScores: { pts: 1.398, reb: -1.04, ast: 0.572, stl: 0.206, blk: -0.523, tpm: 1.603, fgImpact: 1.994, ftImpact: 1.072, to: -2.063 } },
          { name: "Paul Reed", min: 18, pts: 4, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.787, reb: 0.192, ast: -0.574, stl: 0.206, blk: 0.571, tpm: -0.809, fgImpact: -0.856, ftImpact: 0, to: 0.974 } },
          { name: "Ronald Holland II", min: 18, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.442, reb: -0.116, ast: -0.192, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.437, ftImpact: 0, to: 0.215 } },
          { name: "Javonte Green", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 1, composite: -5.02, zScores: { pts: -0.902, reb: -1.348, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.936, ftImpact: 0.357, to: 0.974 } },
          { name: "Kevin Huerter", min: 29, pts: 15, reb: 2, ast: 6, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.65, zScores: { pts: 0.478, reb: -0.732, ast: 1.337, stl: 1.286, blk: 0.571, tpm: 1, fgImpact: 1.496, ftImpact: 0, to: 0.215 } },
          { name: "Ebuka Okorie", min: 16, pts: 14, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 4, composite: -2.36, zScores: { pts: 0.363, reb: -1.348, ast: -0.574, stl: 0.206, blk: -0.523, tpm: 0.397, fgImpact: 0.738, ftImpact: -1.83, to: 0.215 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 118,
        players: [
          { name: "Paul George", min: 32, pts: 30, reb: 4, ast: 2, stl: 1, blk: 0, to: 4, tpm: 6, fgm: 12, fga: 18, ftm: 0, fta: 0, composite: 5.31, zScores: { pts: 2.204, reb: -0.116, ast: -0.192, stl: 0.206, blk: -0.523, tpm: 2.808, fgImpact: 2.991, ftImpact: 0, to: -2.063 } },
          { name: "Jayson Tatum", min: 36, pts: 35, reb: 9, ast: 4, stl: 1, blk: 1, to: 4, tpm: 4, fgm: 11, fga: 26, ftm: 9, fta: 11, composite: 5.29, zScores: { pts: 2.779, reb: 1.425, ast: 0.572, stl: 0.206, blk: 0.571, tpm: 1.603, fgImpact: -0.475, ftImpact: 0.672, to: -2.063 } },
          { name: "Luka Garza", min: 20, pts: 6, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: -0.557, reb: -0.424, ast: -0.956, stl: 0.206, blk: 0.571, tpm: 0.397, fgImpact: 0.837, ftImpact: 0, to: 0.974 } },
          { name: "Derrick White", min: 36, pts: 16, reb: 5, ast: 7, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 16, ftm: 1, fta: 1, composite: 2.14, zScores: { pts: 0.593, reb: 0.192, ast: 1.719, stl: -0.875, blk: 0.571, tpm: 1, fgImpact: -0.875, ftImpact: 0.357, to: -0.544 } },
          { name: "Jordan Walsh", min: 19, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.98, zScores: { pts: -1.017, reb: -0.116, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0.715, to: 0.215 } },
          { name: "Sam Hauser", min: 13, pts: 3, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.902, reb: -1.348, ast: 0.572, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.597, ftImpact: 0, to: 0.215 } },
          { name: "Mitchell Robinson", min: 26, pts: 12, reb: 11, ast: 4, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 6, composite: 6.79, zScores: { pts: 0.133, reb: 2.041, ast: 0.572, stl: -0.875, blk: 4.949, tpm: -0.809, fgImpact: 1.674, ftImpact: -1.115, to: 0.215 } },
          { name: "Payton Pritchard", min: 31, pts: 12, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 12, ftm: 2, fta: 4, composite: -1.84, zScores: { pts: 0.133, reb: -0.732, ast: 0.572, stl: 0.206, blk: -0.523, tpm: 0.397, fgImpact: -1.035, ftImpact: -1.83, to: 0.974 } },
          { name: "Baylor Scheierman", min: 18, pts: 2, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -1.017, reb: 1.425, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0.08, ftImpact: 0, to: 0.215 } },
          { name: "Hugo Gonzalez", min: 9, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.247, reb: 0.192, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.354, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910157",
      line: "Golden State Warriors 116 @ Milwaukee Bucks 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 116,
        players: [
          { name: "Gui Santos", min: 24, pts: 2, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.017, reb: 0.192, ast: 0.19, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.597, ftImpact: 0, to: -0.544 } },
          { name: "Yaxel Lendeborg", min: 34, pts: 26, reb: 6, ast: 4, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 10, fga: 16, ftm: 4, fta: 6, composite: 5.26, zScores: { pts: 1.743, reb: 0.5, ast: 0.572, stl: -0.875, blk: 1.666, tpm: 0.397, fgImpact: 2.154, ftImpact: -1.115, to: 0.215 } },
          { name: "Charles Bassey", min: 29, pts: 13, reb: 13, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 2.43, zScores: { pts: 0.248, reb: 2.657, ast: 0.19, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 1.157, ftImpact: -0.915, to: 0.215 } },
          { name: "Stephen Curry", min: 31, pts: 31, reb: 2, ast: 6, stl: 1, blk: 0, to: 4, tpm: 6, fgm: 9, fga: 16, ftm: 7, fta: 9, composite: 4.71, zScores: { pts: 2.319, reb: -0.732, ast: 1.337, stl: 0.206, blk: -0.523, tpm: 2.808, fgImpact: 1.397, ftImpact: -0.043, to: -2.063 } },
          { name: "Brandin Podziemski", min: 34, pts: 15, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 0.72, zScores: { pts: 0.478, reb: 0.192, ast: 0.19, stl: 0.206, blk: -0.523, tpm: 1, fgImpact: 0.48, ftImpact: 0, to: -1.304 } },
          { name: "Georges Niang", min: 17, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.017, reb: -1.04, ast: 0.19, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.597, ftImpact: 0, to: 0.974 } },
          { name: "Al Horford", min: 18, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.017, reb: -0.424, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.809, fgImpact: -1.274, ftImpact: 0, to: 0.974 } },
          { name: "Gary Payton II", min: 19, pts: 11, reb: 7, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.55, zScores: { pts: 0.018, reb: 0.808, ast: 0.955, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: 0.4, ftImpact: 0, to: 0.974 } },
          { name: "Brandon Williams", min: 19, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 9, fta: 10, composite: -1.26, zScores: { pts: 0.018, reb: -0.424, ast: -0.192, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -0.936, ftImpact: 1.944, to: -0.544 } },
          { name: "Will Richard", min: 16, pts: 3, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.902, reb: 0.5, ast: -0.956, stl: -0.875, blk: 0.571, tpm: -0.206, fgImpact: -0.597, ftImpact: 0, to: 0.215 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 101,
        players: [
          { name: "Kyle Kuzma", min: 26, pts: 7, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 10, ftm: 2, fta: 6, composite: -6.54, zScores: { pts: -0.442, reb: -0.116, ast: 0.572, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -1.872, ftImpact: -4.374, to: 0.215 } },
          { name: "Kel'el Ware", min: 32, pts: 20, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 9, fga: 16, ftm: 0, fta: 0, composite: 3.07, zScores: { pts: 1.053, reb: 0.5, ast: -0.192, stl: -0.875, blk: 0.571, tpm: 0.397, fgImpact: 1.397, ftImpact: 0, to: 0.215 } },
          { name: "AJ Green", min: 19, pts: 1, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 1, composite: -4.41, zScores: { pts: -1.132, reb: -0.116, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: -2.032, ftImpact: 0.357, to: 0.215 } },
          { name: "Ryan Rollins", min: 29, pts: 24, reb: 7, ast: 5, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 9, fga: 14, ftm: 2, fta: 2, composite: 8.65, zScores: { pts: 1.513, reb: 0.808, ast: 0.955, stl: 1.286, blk: -0.523, tpm: 1.603, fgImpact: 2.074, ftImpact: 0.715, to: 0.215 } },
          { name: "Brayden Burries", min: 33, pts: 4, reb: 6, ast: 4, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -0.46, zScores: { pts: -0.787, reb: 0.5, ast: 0.572, stl: 2.367, blk: -0.523, tpm: -0.809, fgImpact: -1.952, ftImpact: 0.715, to: -0.544 } },
          { name: "Pete Nance", min: 20, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.787, reb: -1.04, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.179, ftImpact: 0, to: 0.974 } },
          { name: "Ousmane Dieng", min: 24, pts: 9, reb: 7, ast: 7, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.64, zScores: { pts: -0.212, reb: 0.808, ast: 1.719, stl: 1.286, blk: 0.571, tpm: -0.206, fgImpact: -0.019, ftImpact: 0, to: -1.304 } },
          { name: "Gary Trent Jr.", min: 28, pts: 26, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 8, fga: 15, ftm: 4, fta: 4, composite: 3.78, zScores: { pts: 1.743, reb: -1.04, ast: -0.956, stl: -0.875, blk: -0.523, tpm: 2.808, fgImpact: 0.978, ftImpact: 1.429, to: 0.215 } },
          { name: "Cormac Ryan", min: 14, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.672, reb: -0.732, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.206, fgImpact: -0.517, ftImpact: 0, to: 0.974 } },
          { name: "Kasparas Jakucionis", min: 14, pts: 1, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -6.42, zScores: { pts: -1.132, reb: -0.116, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -1.693, ftImpact: -0.915, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910158",
      line: "Indiana Pacers 132 @ LA Clippers 124 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 132,
        players: [
          { name: "Pascal Siakam", min: 36, pts: 24, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 19, ftm: 4, fta: 4, composite: 2.92, zScores: { pts: 1.513, reb: 0.192, ast: 0.19, stl: -0.875, blk: -0.523, tpm: 0.397, fgImpact: 0.381, ftImpact: 1.429, to: 0.215 } },
          { name: "Jalen Slawson", min: 13, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.247, reb: -0.732, ast: -0.574, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 0, ftImpact: 0, to: 0.215 } },
          { name: "Ivica Zubac", min: 29, pts: 16, reb: 13, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 4, composite: 2.61, zScores: { pts: 0.593, reb: 2.657, ast: -0.574, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 1.914, ftImpact: -1.83, to: 0.974 } },
          { name: "Andrew Nembhard", min: 33, pts: 21, reb: 5, ast: 10, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 8, fga: 17, ftm: 2, fta: 2, composite: 2.78, zScores: { pts: 1.168, reb: 0.192, ast: 2.866, stl: -0.875, blk: -0.523, tpm: 1, fgImpact: 0.301, ftImpact: 0.715, to: -2.063 } },
          { name: "Aaron Nesmith", min: 31, pts: 16, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 14, ftm: 1, fta: 3, composite: -1.52, zScores: { pts: 0.593, reb: -0.116, ast: -0.192, stl: -0.875, blk: -0.523, tpm: 1, fgImpact: -0.197, ftImpact: -2.187, to: 0.974 } },
          { name: "Larry Nance Jr.", min: 16, pts: 7, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.39, zScores: { pts: -0.442, reb: -0.424, ast: -0.192, stl: 1.286, blk: 0.571, tpm: -0.206, fgImpact: 0.579, ftImpact: 0, to: 0.215 } },
          { name: "Obi Toppin", min: 17, pts: 16, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.55, zScores: { pts: 0.593, reb: 0.808, ast: -0.192, stl: -0.875, blk: -0.523, tpm: 1.603, fgImpact: 1.157, ftImpact: 0, to: 0.974 } },
          { name: "T.J. McConnell", min: 16, pts: 13, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 1.16, zScores: { pts: 0.248, reb: -0.732, ast: 1.337, stl: 0.206, blk: -0.523, tpm: -0.809, fgImpact: 1.416, ftImpact: -0.2, to: 0.215 } },
          { name: "Kelly Oubre Jr.", min: 26, pts: 12, reb: 1, ast: 2, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 1.66, zScores: { pts: 0.133, reb: -1.04, ast: -0.192, stl: 0.206, blk: 1.666, tpm: -0.206, fgImpact: 0.32, ftImpact: -0.2, to: 0.974 } },
          { name: "Blake Wesley", min: 16, pts: 7, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.76, zScores: { pts: -0.442, reb: -1.04, ast: -0.574, stl: -0.875, blk: 0.571, tpm: -0.206, fgImpact: -0.597, ftImpact: 1.429, to: 0.974 } },
          { name: "Johnny Furphy", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.247, reb: -0.424, ast: -0.956, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.974 } }
        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: 124,
        players: [
          { name: "Brandon Ingram", min: 30, pts: 22, reb: 3, ast: 2, stl: 2, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 14, ftm: 3, fta: 3, composite: 4.61, zScores: { pts: 1.283, reb: -0.424, ast: -0.192, stl: 1.286, blk: 0.571, tpm: 1, fgImpact: 1.317, ftImpact: 1.072, to: -1.304 } },
          { name: "Baba Miller", min: 26, pts: 15, reb: 9, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 2.16, zScores: { pts: 0.478, reb: 1.425, ast: 0.19, stl: -0.875, blk: -0.523, tpm: -0.809, fgImpact: 1.496, ftImpact: -0.2, to: 0.974 } },
          { name: "Brook Lopez", min: 28, pts: 21, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 5.11, zScores: { pts: 1.168, reb: 1.117, ast: -0.574, stl: -0.875, blk: 0.571, tpm: 1, fgImpact: 1.576, ftImpact: 0.157, to: 0.974 } },
          { name: "Darius Garland", min: 37, pts: 18, reb: 3, ast: 13, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 8, fga: 21, ftm: 1, fta: 1, composite: 0.05, zScores: { pts: 0.823, reb: -0.424, ast: 4.012, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -1.053, ftImpact: 0.357, to: -2.063 } },
          { name: "Kobe Sanders", min: 29, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: -4.31, zScores: { pts: -0.212, reb: -1.348, ast: -0.192, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -0.099, ftImpact: -1.83, to: 0.974 } },
          { name: "Isaiah Jackson", min: 8, pts: 0, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -1.247, reb: -0.424, ast: -0.956, stl: 1.286, blk: 0.571, tpm: -0.809, fgImpact: -0.339, ftImpact: 0, to: 0.974 } },
          { name: "Max Strus", min: 36, pts: 25, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 7, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 5.93, zScores: { pts: 1.628, reb: 0.192, ast: -0.192, stl: -0.875, blk: -0.523, tpm: 3.411, fgImpact: 2.074, ftImpact: 0, to: 0.215 } },
          { name: "Gradey Dick", min: 17, pts: 5, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.672, reb: 0.5, ast: -0.192, stl: -0.875, blk: -0.523, tpm: -0.206, fgImpact: -1.533, ftImpact: 0, to: 0.974 } },
          { name: "Keaton Wagler", min: 28, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: -0.212, reb: -0.424, ast: -0.192, stl: 1.286, blk: -0.523, tpm: -0.206, fgImpact: -0.357, ftImpact: 0, to: 0.974 } }
        ]
      }
    }
    ]
  },
    "2026-12-21": {
    games: [
      {
      id: "401910159",
      line: "Philadelphia 76ers 96 @ Charlotte Hornets 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 96,
        players: [
          { name: "LeBron James", min: 34, pts: 21, reb: 5, ast: 9, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 7.46, zScores: { pts: 1.416, reb: 0.289, ast: 2.682, stl: 0.237, blk: -0.585, tpm: 2.628, fgImpact: 0.575, ftImpact: 0, to: 0.215 } },
          { name: "Adem Bona", min: 25, pts: 4, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.774, reb: -0.322, ast: -0.998, stl: -0.702, blk: 2.07, tpm: -0.852, fgImpact: 0.072, ftImpact: 0.644, to: 0.96 } },
          { name: "Jaylen Brown", min: 32, pts: 25, reb: 3, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 9, fga: 19, ftm: 6, fta: 11, composite: 0.1, zScores: { pts: 1.931, reb: -0.322, ast: -0.18, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: 0.342, ftImpact: -2.711, to: 0.215 } },
          { name: "Tyrese Maxey", min: 36, pts: 18, reb: 1, ast: 3, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 15, ftm: 7, fta: 9, composite: 1.73, zScores: { pts: 1.03, reb: -0.933, ast: 0.229, stl: -0.702, blk: 2.07, tpm: -0.156, fgImpact: -1.167, ftImpact: 0.398, to: 0.96 } },
          { name: "VJ Edgecombe", min: 37, pts: 9, reb: 7, ast: 5, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.78, zScores: { pts: -0.13, reb: 0.9, ast: 1.047, stl: 1.176, blk: -0.585, tpm: -0.852, fgImpact: 0.288, ftImpact: -0.607, to: -2.02 } },
          { name: "Dean Wade", min: 21, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.517, reb: -0.933, ast: -0.589, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 0.449, ftImpact: 0, to: 0.96 } },
          { name: "Jabari Walker", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.18, zScores: { pts: -1.161, reb: -0.933, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: -0.607, to: 0.96 } },
          { name: "Dominick Barlow", min: 14, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.774, reb: -0.628, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.755, ftImpact: 0, to: -0.53 } },
          { name: "Kentavious Caldwell-Pope", min: 22, pts: 3, reb: 3, ast: 1, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: -0.903, reb: -0.322, ast: -0.589, stl: 3.055, blk: -0.585, tpm: -0.156, fgImpact: 0.072, ftImpact: 0, to: 0.96 } },
          { name: "Anfernee Simons", min: 14, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.645, reb: -1.239, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: -1.078, ftImpact: 0, to: 0.96 } }
        ]
      },
      home: {
        abbr: "CHA", name: "Charlotte Hornets", score: 107,
        players: [
          { name: "Moussa Diabate", min: 21, pts: 3, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.82, zScores: { pts: -0.903, reb: 0.9, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: -0.607, to: 0.215 } },
          { name: "Brandon Miller", min: 31, pts: 14, reb: 5, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: -1.49, zScores: { pts: 0.514, reb: 0.289, ast: 0.229, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 0.431, ftImpact: -0.929, to: -1.275 } },
          { name: "Naz Reid", min: 37, pts: 17, reb: 16, ast: 3, stl: 1, blk: 2, to: 6, tpm: 2, fgm: 6, fga: 18, ftm: 3, fta: 6, composite: 0.9, zScores: { pts: 0.901, reb: 3.65, ast: 0.229, stl: 0.237, blk: 2.07, tpm: 0.54, fgImpact: -1.401, ftImpact: -1.82, to: -3.51 } },
          { name: "Grayson Allen", min: 36, pts: 22, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 13, ftm: 1, fta: 2, composite: 6.16, zScores: { pts: 1.545, reb: 0.594, ast: 0.638, stl: 0.237, blk: -0.585, tpm: 2.628, fgImpact: 1.491, ftImpact: -0.607, to: 0.215 } },
          { name: "Coby White", min: 25, pts: 18, reb: 0, ast: 4, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: -0.58, zScores: { pts: 1.03, reb: -1.239, ast: 0.638, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 1.114, ftImpact: 0.644, to: -2.02 } },
          { name: "Grant Williams", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.76, zScores: { pts: -1.29, reb: -0.933, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.611, ftImpact: 0, to: 0.215 } },
          { name: "Tidjane Salaun", min: 15, pts: 10, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 1.3, zScores: { pts: -0.001, reb: -0.628, ast: -0.998, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 1.132, ftImpact: 0.644, to: 0.96 } },
          { name: "Ryan Kalkbrenner", min: 26, pts: 10, reb: 7, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.4, zScores: { pts: -0.001, reb: 0.9, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: 1.276, ftImpact: 0, to: 0.215 } },
          { name: "Dennis Schroder", min: 18, pts: 6, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.517, reb: 0.594, ast: 0.229, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.216, ftImpact: 0, to: 0.215 } },
          { name: "Christian Anderson", min: 18, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.94, zScores: { pts: -0.388, reb: -0.017, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -0.467, ftImpact: -0.607, to: -0.53 } }
        ]
      }
    },
      {
      id: "401910160",
      line: "New York Knicks 100 @ Cleveland Cavaliers 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NY", name: "New York Knicks", score: 100,
        players: [
          { name: "OG Anunoby", min: 34, pts: 15, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 0.84, zScores: { pts: 0.643, reb: 0.289, ast: 0.229, stl: -0.702, blk: -0.585, tpm: 1.236, fgImpact: -0.485, ftImpact: 0, to: 0.215 } },
          { name: "Karl-Anthony Towns", min: 36, pts: 22, reb: 19, ast: 6, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 8, fga: 12, ftm: 4, fta: 5, composite: 8.28, zScores: { pts: 1.545, reb: 4.566, ast: 1.456, stl: -0.702, blk: 0.743, tpm: 0.54, fgImpact: 1.797, ftImpact: 0.36, to: -2.02 } },
          { name: "Josh Hart", min: 35, pts: 9, reb: 8, ast: 4, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 11, ftm: 3, fta: 4, composite: 0.94, zScores: { pts: -0.13, reb: 1.205, ast: 0.638, stl: 1.176, blk: 0.743, tpm: 0.54, fgImpact: -1.994, ftImpact: 0.038, to: -1.275 } },
          { name: "Mikal Bridges", min: 36, pts: 14, reb: 6, ast: 5, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 5.28, zScores: { pts: 0.514, reb: 0.594, ast: 1.047, stl: 2.115, blk: 0.743, tpm: 0.54, fgImpact: -0.485, ftImpact: 0, to: 0.215 } },
          { name: "Tyler Kolek", min: 20, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -0.55, zScores: { pts: 0.385, reb: -0.933, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 1.236, fgImpact: -0.628, ftImpact: 0.644, to: 0.215 } },
          { name: "Dalton Knecht", min: 17, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -0.903, reb: -0.322, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.844, ftImpact: 0, to: 0.96 } },
          { name: "Pacome Dadiet", min: 14, pts: 12, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: -0.08, zScores: { pts: 0.257, reb: -1.239, ast: -0.589, stl: 0.237, blk: -0.585, tpm: 1.236, fgImpact: -0.395, ftImpact: 0.038, to: 0.96 } },
          { name: "James Wiseman", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.032, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.215 } },
          { name: "Jose Alvarado", min: 29, pts: 10, reb: 3, ast: 5, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: -0.001, reb: -0.322, ast: 1.047, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: 0.898, ftImpact: 0, to: -0.53 } },
          { name: "Jaden Akins", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.29, reb: -1.239, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: 0, to: 0.96 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 107,
        players: [
          { name: "Jarrett Allen", min: 32, pts: 11, reb: 11, ast: 5, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 5.01, zScores: { pts: 0.128, reb: 2.122, ast: 1.047, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: 0.593, ftImpact: 0.038, to: 0.96 } },
          { name: "Evan Mobley", min: 36, pts: 22, reb: 12, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 12, ftm: 0, fta: 0, composite: 6.8, zScores: { pts: 1.545, reb: 2.427, ast: 0.229, stl: -0.702, blk: -0.585, tpm: 1.932, fgImpact: 2.479, ftImpact: 0, to: -0.53 } },
          { name: "James Harden", min: 35, pts: 17, reb: 2, ast: 7, stl: 1, blk: 1, to: 4, tpm: 3, fgm: 4, fga: 11, ftm: 6, fta: 7, composite: 2.71, zScores: { pts: 0.901, reb: -0.628, ast: 1.865, stl: 0.237, blk: 0.743, tpm: 1.236, fgImpact: -0.628, ftImpact: 1.004, to: -2.02 } },
          { name: "Donovan Mitchell", min: 35, pts: 18, reb: 4, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 17, ftm: 4, fta: 4, composite: 1.05, zScores: { pts: 1.03, reb: -0.017, ast: 1.865, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -1.095, ftImpact: 1.289, to: -1.275 } },
          { name: "Sam Merrill", min: 34, pts: 26, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 8, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 8.45, zScores: { pts: 2.06, reb: -0.628, ast: -0.18, stl: 0.237, blk: -0.585, tpm: 4.716, fgImpact: 1.868, ftImpact: 0, to: 0.96 } },
          { name: "Thomas Bryant", min: 17, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.259, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 0.216, ftImpact: 0, to: 0.96 } },
          { name: "Norchad Omier", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.29, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: 0, to: 0.96 } },
          { name: "Craig Porter Jr.", min: 29, pts: 0, reb: 8, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.29, reb: 1.205, ast: 0.229, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -1.832, ftImpact: 0, to: -0.53 } },
          { name: "Meleek Thomas", min: 18, pts: 5, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: -0.645, reb: -0.017, ast: 0.229, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: -1.688, ftImpact: 0, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910161",
      line: "Sacramento Kings 103 @ Orlando Magic 136 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAC", name: "Sacramento Kings", score: 103,
        players: [
          { name: "Domantas Sabonis", min: 22, pts: 9, reb: 9, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 1.44, zScores: { pts: -0.13, reb: 1.511, ast: -0.18, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.898, ftImpact: 0.322, to: 0.215 } },
          { name: "De'Andre Hunter", min: 27, pts: 18, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 6, ftm: 6, fta: 7, composite: 3.37, zScores: { pts: 1.03, reb: 0.289, ast: -0.589, stl: -0.702, blk: 0.743, tpm: 0.54, fgImpact: 1.581, ftImpact: 1.004, to: -0.53 } },
          { name: "Precious Achiuwa", min: 24, pts: 7, reb: 2, ast: 3, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: -0.388, reb: -0.628, ast: 0.229, stl: 0.237, blk: 2.07, tpm: -0.156, fgImpact: -0.7, ftImpact: 0, to: 0.215 } },
          { name: "Zach LaVine", min: 18, pts: 7, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.92, zScores: { pts: -0.388, reb: -0.933, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: -0.162, ftImpact: 0.644, to: 0.215 } },
          { name: "Darius Acuff Jr.", min: 29, pts: 17, reb: 1, ast: 6, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 7, fga: 19, ftm: 1, fta: 2, composite: -0.71, zScores: { pts: 0.901, reb: -0.933, ast: 1.456, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: -1.024, ftImpact: -0.607, to: -2.02 } },
          { name: "Leaky Black", min: 15, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -1.032, reb: -0.933, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.96 } },
          { name: "Dylan Cardwell", min: 15, pts: 10, reb: 9, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: 0.04, zScores: { pts: -0.001, reb: 1.511, ast: -0.998, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: 0.593, ftImpact: -1.213, to: 0.96 } },
          { name: "Maxime Raynaud", min: 21, pts: 9, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.53, zScores: { pts: -0.13, reb: 0.9, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.593, ftImpact: -0.607, to: 0.215 } },
          { name: "Gabe Vincent", min: 15, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -4.45, zScores: { pts: -0.259, reb: -0.933, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.09, ftImpact: -0.607, to: -0.53 } },
          { name: "Malik Monk", min: 19, pts: 12, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 3, fta: 3, composite: -1.67, zScores: { pts: 0.257, reb: -0.933, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.628, ftImpact: 0.967, to: -0.53 } },
          { name: "Daeqwon Plowden", min: 10, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 4, composite: -7.24, zScores: { pts: -1.161, reb: -0.628, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.221, ftImpact: -2.465, to: 0.96 } },
          { name: "Emanuel Sharp", min: 26, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 1, composite: -4.04, zScores: { pts: -0.903, reb: -0.628, ast: -0.589, stl: 1.176, blk: -0.585, tpm: -0.852, fgImpact: -1.455, ftImpact: 0.322, to: -0.53 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 136,
        players: [
          { name: "Tristan da Silva", min: 31, pts: 13, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: 0.385, reb: -0.017, ast: -0.18, stl: 0.237, blk: -0.585, tpm: 1.236, fgImpact: -0.557, ftImpact: 0, to: 0.96 } },
          { name: "Nikola Vucevic", min: 26, pts: 18, reb: 7, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 9, ftm: 2, fta: 4, composite: 4.71, zScores: { pts: 1.03, reb: 0.9, ast: 0.229, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: 2.03, ftImpact: -1.213, to: 0.215 } },
          { name: "Wendell Carter Jr.", min: 26, pts: 15, reb: 7, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 6, composite: 1.62, zScores: { pts: 0.643, reb: 0.9, ast: -0.18, stl: -0.702, blk: 2.07, tpm: -0.852, fgImpact: 1.347, ftImpact: -1.82, to: 0.215 } },
          { name: "Desmond Bane", min: 27, pts: 30, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 9, fga: 13, ftm: 5, fta: 5, composite: 10.38, zScores: { pts: 2.576, reb: -0.628, ast: -0.18, stl: 1.176, blk: -0.585, tpm: 4.02, fgImpact: 2.174, ftImpact: 1.611, to: 0.215 } },
          { name: "Jalen Suggs", min: 25, pts: 22, reb: 2, ast: 11, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 10, fta: 10, composite: 8.1, zScores: { pts: 1.545, reb: -0.628, ast: 3.5, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 0.054, ftImpact: 3.222, to: 0.215 } },
          { name: "Jamal Cain", min: 6, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.645, reb: 0.289, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.755, ftImpact: 0, to: 0.96 } },
          { name: "Colin Castleton", min: 17, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -3.01, zScores: { pts: -1.032, reb: -0.322, ast: -0.589, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: 0, ftImpact: -1.213, to: 0.96 } },
          { name: "Jevon Carter", min: 17, pts: 0, reb: 4, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -1.29, reb: -0.017, ast: -0.589, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: -0.611, ftImpact: 0, to: -0.53 } },
          { name: "Kevin Porter Jr.", min: 19, pts: 12, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 7, fta: 8, composite: 0.65, zScores: { pts: 0.257, reb: -0.322, ast: -0.18, stl: 1.176, blk: -0.585, tpm: -0.156, fgImpact: -1.078, ftImpact: 1.327, to: 0.215 } },
          { name: "Alex Morales", min: 6, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -4.25, zScores: { pts: -0.645, reb: -1.239, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.755, ftImpact: -0.607, to: 0.215 } },
          { name: "Anthony Black", min: 28, pts: 11, reb: 5, ast: 4, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.07, zScores: { pts: 0.128, reb: 0.289, ast: 0.638, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: 0.665, ftImpact: 0, to: -0.53 } },
          { name: "Jase Richardson", min: 12, pts: 3, reb: 0, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.903, reb: -1.239, ast: 0.229, stl: 1.176, blk: -0.585, tpm: -0.156, fgImpact: -0.233, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910162",
      line: "Portland Trail Blazers 95 @ Brooklyn Nets 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 95,
        players: [
          { name: "Toumani Camara", min: 31, pts: 13, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 0.57, zScores: { pts: 0.385, reb: 0.289, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 1.236, fgImpact: -0.323, ftImpact: 0.644, to: 0.215 } },
          { name: "Deni Avdija", min: 32, pts: 12, reb: 6, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 20, ftm: 2, fta: 7, composite: -5.37, zScores: { pts: 0.257, reb: 0.594, ast: 1.456, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -2.694, ftImpact: -4, to: 0.215 } },
          { name: "Donovan Clingan", min: 21, pts: 13, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 7, composite: -0.23, zScores: { pts: 0.385, reb: 1.205, ast: -0.998, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: 1.581, ftImpact: -2.749, to: 0.215 } },
          { name: "Ja Morant", min: 17, pts: 11, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: 0.128, reb: -0.933, ast: 1.047, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.359, ftImpact: 0, to: 0.215 } },
          { name: "Jayson Kent", min: 21, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -0.774, reb: -0.322, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.467, ftImpact: 0, to: 0.215 } },
          { name: "Robert Williams III", min: 9, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.774, reb: -0.322, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.449, ftImpact: 0, to: 0.215 } },
          { name: "Micah Potter", min: 6, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 3, composite: -3.49, zScores: { pts: -0.774, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.377, ftImpact: -0.284, to: 0.96 } },
          { name: "Branden Carlson", min: 11, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.45, zScores: { pts: -0.774, reb: -0.628, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: 0.644, to: 0.96 } },
          { name: "Yang Hansen", min: 6, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.774, reb: -0.628, ast: -0.18, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.449, ftImpact: 0, to: 0.215 } },
          { name: "Jrue Holiday", min: 28, pts: 14, reb: 3, ast: 6, stl: 5, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: 6.67, zScores: { pts: 0.514, reb: -0.322, ast: 1.456, stl: 3.994, blk: 0.743, tpm: 1.236, fgImpact: -0.557, ftImpact: -0.607, to: 0.215 } },
          { name: "Scoot Henderson", min: 32, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: 0.128, reb: -0.322, ast: -0.998, stl: 1.176, blk: -0.585, tpm: 1.236, fgImpact: -1.545, ftImpact: 0, to: -0.53 } },
          { name: "Sidy Cissoko", min: 24, pts: 1, reb: 1, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -4.37, zScores: { pts: -1.161, reb: -0.933, ast: -0.18, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: -1.832, ftImpact: -0.607, to: 0.215 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 112,
        players: [
          { name: "Julius Randle", min: 22, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -3.2, zScores: { pts: -0.001, reb: 0.289, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.323, ftImpact: -0.607, to: -0.53 } },
          { name: "Grant Nelson", min: 24, pts: 4, reb: 2, ast: 7, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.774, reb: -0.628, ast: 1.865, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.144, ftImpact: 0, to: 0.215 } },
          { name: "Danny Wolf", min: 25, pts: 8, reb: 10, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: -0.259, reb: 1.816, ast: 0.229, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: -1.311, ftImpact: 0, to: 0.215 } },
          { name: "Keon Ellis", min: 22, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 6, fta: 6, composite: -0.18, zScores: { pts: 0.385, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.395, ftImpact: 1.933, to: 0.96 } },
          { name: "Egor Demin", min: 30, pts: 19, reb: 2, ast: 2, stl: 1, blk: 2, to: 5, tpm: 3, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 1.93, zScores: { pts: 1.158, reb: -0.628, ast: -0.18, stl: 0.237, blk: 2.07, tpm: 1.236, fgImpact: -0.485, ftImpact: 1.289, to: -2.765 } },
          { name: "Noah Clowney", min: 24, pts: 7, reb: 4, ast: 4, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 3.44, zScores: { pts: -0.388, reb: -0.017, ast: 0.638, stl: 1.176, blk: 0.743, tpm: -0.156, fgImpact: -0.162, ftImpact: 0.644, to: 0.96 } },
          { name: "Joshua Jefferson", min: 26, pts: 6, reb: 9, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.54, zScores: { pts: -0.517, reb: 1.511, ast: -0.589, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: 0.449, ftImpact: -0.607, to: -0.53 } },
          { name: "Tyler Bilodeau", min: 32, pts: 19, reb: 6, ast: 4, stl: 1, blk: 2, to: 0, tpm: 4, fgm: 5, fga: 6, ftm: 5, fta: 5, composite: 10.78, zScores: { pts: 1.158, reb: 0.594, ast: 0.638, stl: 0.237, blk: 2.07, tpm: 1.932, fgImpact: 1.581, ftImpact: 1.611, to: 0.96 } },
          { name: "Moritz Wagner", min: 17, pts: 9, reb: 5, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 8, ftm: 3, fta: 4, composite: -2.67, zScores: { pts: -0.13, reb: 0.289, ast: 0.229, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -1.078, ftImpact: 0.038, to: -1.275 } },
          { name: "Jordan Poole", min: 18, pts: 17, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 9, ftm: 7, fta: 7, composite: 0.61, zScores: { pts: 0.901, reb: -0.322, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -0.018, ftImpact: 2.256, to: -1.275 } }
        ]
      }
    },
      {
      id: "401910163",
      line: "Chicago Bulls 122 @ Miami Heat 128 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 122,
        players: [
          { name: "Isaac Okoro", min: 25, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 4, composite: -6.25, zScores: { pts: -0.903, reb: -0.322, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.233, ftImpact: -3.716, to: 0.96 } },
          { name: "Matas Buzelis", min: 31, pts: 14, reb: 8, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: 0.514, reb: 1.205, ast: 0.638, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: -0.485, ftImpact: 0, to: -0.53 } },
          { name: "Nic Claxton", min: 32, pts: 17, reb: 9, ast: 3, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 5.5, zScores: { pts: 0.901, reb: 1.511, ast: 0.229, stl: 0.237, blk: 2.07, tpm: -0.852, fgImpact: 1.797, ftImpact: -0.607, to: 0.215 } },
          { name: "Norman Powell", min: 36, pts: 40, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 10, fga: 24, ftm: 17, fta: 19, composite: 7.88, zScores: { pts: 3.864, reb: -0.628, ast: 0.229, stl: 1.176, blk: -0.585, tpm: 1.236, fgImpact: -0.502, ftImpact: 3.62, to: -0.53 } },
          { name: "Josh Giddey", min: 35, pts: 14, reb: 10, ast: 14, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 8.04, zScores: { pts: 0.514, reb: 1.816, ast: 4.727, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: 0.737, ftImpact: 0, to: -1.275 } },
          { name: "Zach Collins", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -1.032, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.96 } },
          { name: "Patrick Williams", min: 18, pts: 9, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.86, zScores: { pts: -0.13, reb: -0.017, ast: -0.998, stl: 1.176, blk: -0.585, tpm: 1.236, fgImpact: 0.216, ftImpact: 0, to: 0.96 } },
          { name: "Leonard Miller", min: 9, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -1.032, reb: -0.628, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.215 } },
          { name: "Noa Essengue", min: 14, pts: 9, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -0.13, reb: 0.289, ast: -0.998, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: 0.288, ftImpact: 0, to: 0.96 } },
          { name: "Buddy Hield", min: 13, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.24, zScores: { pts: -1.29, reb: -0.628, ast: -0.18, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.221, ftImpact: 0, to: 0.215 } },
          { name: "Tre Jones", min: 20, pts: 12, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: -1.16, zScores: { pts: 0.257, reb: 0.289, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.054, ftImpact: 0.322, to: -1.275 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 128,
        players: [
          { name: "Giannis Antetokounmpo", min: 29, pts: 24, reb: 9, ast: 4, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 17, ftm: 9, fta: 12, composite: 2.26, zScores: { pts: 1.803, reb: 1.511, ast: 0.638, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: -0.413, ftImpact: 0.113, to: -1.275 } },
          { name: "Bam Adebayo", min: 36, pts: 24, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 8, fga: 13, ftm: 8, fta: 13, composite: 1.78, zScores: { pts: 1.803, reb: 1.205, ast: -0.998, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: 1.491, ftImpact: -2.067, to: 0.215 } },
          { name: "Klay Thompson", min: 30, pts: 18, reb: 1, ast: 2, stl: 5, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 9.19, zScores: { pts: 1.03, reb: -0.933, ast: -0.18, stl: 3.994, blk: 0.743, tpm: 1.932, fgImpact: 0.359, ftImpact: 1.289, to: 0.96 } },
          { name: "Davion Mitchell", min: 33, pts: 14, reb: 3, ast: 9, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: -0.29, zScores: { pts: 0.514, reb: -0.322, ast: 2.682, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 1.653, ftImpact: -0.607, to: -2.765 } },
          { name: "Pelle Larsson", min: 33, pts: 20, reb: 10, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 13, ftm: 2, fta: 5, composite: 1, zScores: { pts: 1.287, reb: 1.816, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 1.491, ftImpact: -2.142, to: -0.53 } },
          { name: "Andrew Wiggins", min: 18, pts: 5, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.645, reb: -0.933, ast: 0.229, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.162, ftImpact: 0, to: 0.96 } },
          { name: "Bobby Portis", min: 19, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: -0.259, reb: -0.017, ast: -0.589, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: -0.09, ftImpact: 0, to: 0.96 } },
          { name: "Myron Gardner", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.032, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.377, ftImpact: 0, to: 0.96 } },
          { name: "Nikola Jovic", min: 22, pts: 10, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: -0.9, zScores: { pts: -0.001, reb: -0.628, ast: 0.638, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -0.09, ftImpact: -0.284, to: 0.215 } },
          { name: "Ryan Conwell", min: 15, pts: 3, reb: 1, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.903, reb: -0.933, ast: 0.638, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: -0.539, ftImpact: 0, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910164",
      line: "Phoenix Suns 119 @ Minnesota Timberwolves 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 119,
        players: [
          { name: "Miles Bridges", min: 38, pts: 23, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 8, fga: 14, ftm: 4, fta: 4, composite: 5.97, zScores: { pts: 1.674, reb: -0.017, ast: -0.589, stl: 0.237, blk: 0.743, tpm: 1.236, fgImpact: 1.186, ftImpact: 1.289, to: 0.215 } },
          { name: "Ryan Dunn", min: 18, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.774, reb: -0.933, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.449, ftImpact: 0, to: 0.96 } },
          { name: "Khaman Maluach", min: 23, pts: 2, reb: 7, ast: 1, stl: 0, blk: 4, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.74, zScores: { pts: -1.032, reb: 0.9, ast: -0.589, stl: -0.702, blk: 4.725, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.215 } },
          { name: "Devin Booker", min: 37, pts: 40, reb: 4, ast: 7, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 10, fga: 29, ftm: 17, fta: 18, composite: 7.1, zScores: { pts: 3.864, reb: -0.017, ast: 1.865, stl: 0.237, blk: -0.585, tpm: 1.236, fgImpact: -2.029, ftImpact: 4.549, to: -2.02 } },
          { name: "Dejounte Murray", min: 31, pts: 18, reb: 5, ast: 5, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 17, ftm: 4, fta: 4, composite: 0.96, zScores: { pts: 1.03, reb: 0.289, ast: 1.047, stl: 1.176, blk: -0.585, tpm: -0.852, fgImpact: -0.413, ftImpact: 1.289, to: -2.02 } },
          { name: "Oso Ighodaro", min: 23, pts: 4, reb: 9, ast: 3, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 5.55, zScores: { pts: -0.774, reb: 1.511, ast: 0.229, stl: -0.702, blk: 4.725, tpm: -0.852, fgImpact: 0.449, ftImpact: 0, to: 0.96 } },
          { name: "Rasheer Fleming", min: 13, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -1.161, reb: 0.289, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: -0.607, to: 0.96 } },
          { name: "Luke Kennard", min: 18, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: 0.257, reb: -0.628, ast: -0.18, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 0.97, ftImpact: 0, to: 0.96 } },
          { name: "Jordan Goodwin", min: 24, pts: 9, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 0.37, zScores: { pts: -0.13, reb: 0.594, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -0.162, ftImpact: 0.038, to: 0.96 } },
          { name: "Jamaree Bouyea", min: 15, pts: 6, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.3, zScores: { pts: -0.517, reb: -0.933, ast: 0.638, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.539, ftImpact: 1.289, to: 0.96 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 113,
        players: [
          { name: "Jaden McDaniels", min: 32, pts: 13, reb: 4, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 1.55, zScores: { pts: 0.385, reb: -0.017, ast: -0.998, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: 0.593, ftImpact: 1.289, to: -0.53 } },
          { name: "Jonathan Kuminga", min: 29, pts: 7, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 3, fta: 6, composite: -2.86, zScores: { pts: -0.388, reb: 0.594, ast: 0.229, stl: 0.237, blk: 0.743, tpm: -0.852, fgImpact: -1.078, ftImpact: -1.82, to: -0.53 } },
          { name: "Rudy Gobert", min: 36, pts: 13, reb: 14, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 3.05, zScores: { pts: 0.385, reb: 3.038, ast: 1.456, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.054, ftImpact: 0.038, to: 0.215 } },
          { name: "Ayo Dosunmu", min: 24, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -0.388, reb: -0.628, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.395, ftImpact: 0, to: -1.275 } },
          { name: "LaMelo Ball", min: 35, pts: 39, reb: 4, ast: 7, stl: 1, blk: 1, to: 1, tpm: 6, fgm: 16, fga: 29, ftm: 1, fta: 2, composite: 11.56, zScores: { pts: 3.735, reb: -0.017, ast: 1.865, stl: 0.237, blk: 0.743, tpm: 3.324, fgImpact: 2.066, ftImpact: -0.607, to: 0.215 } },
          { name: "Trey Lyles", min: 22, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.96, zScores: { pts: -0.388, reb: 0.289, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.216, ftImpact: 0, to: 0.96 } },
          { name: "Johni Broome", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.29, reb: -0.933, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: 0, to: 0.96 } },
          { name: "Jaylen Clark", min: 17, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -3.05, zScores: { pts: -0.774, reb: -1.239, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: -0.284, to: 0.96 } },
          { name: "Terrence Shannon Jr.", min: 24, pts: 16, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 5, fta: 8, composite: -2.52, zScores: { pts: 0.772, reb: -0.933, ast: -0.18, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.97, ftImpact: -1.176, to: -0.53 } },
          { name: "Zyon Pullin", min: 19, pts: 7, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -1.8, zScores: { pts: -0.388, reb: -0.933, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.162, ftImpact: 0.967, to: 0.215 } }
        ]
      }
    },
      {
      id: "401910165",
      line: "Memphis Grizzlies 102 @ New Orleans Pelicans 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 102,
        players: [
          { name: "Kris Murray", min: 28, pts: 7, reb: 7, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: -0.388, reb: 0.9, ast: 1.456, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: 0.521, ftImpact: 0, to: 0.215 } },
          { name: "Cedric Coward", min: 31, pts: 18, reb: 9, ast: 6, stl: 2, blk: 0, to: 7, tpm: 4, fgm: 5, fga: 13, ftm: 4, fta: 4, composite: 3, zScores: { pts: 1.03, reb: 1.511, ast: 1.456, stl: 1.176, blk: -0.585, tpm: 1.932, fgImpact: -0.557, ftImpact: 1.289, to: -4.255 } },
          { name: "Jaylen Wells", min: 11, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.388, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: 0.826, ftImpact: 0, to: 0.215 } },
          { name: "Zach Edey", min: 15, pts: 11, reb: 8, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 3, composite: -0.86, zScores: { pts: 0.128, reb: 1.205, ast: -0.589, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: 1.276, ftImpact: -1.536, to: -0.53 } },
          { name: "Cam Spencer", min: 34, pts: 14, reb: 3, ast: 7, stl: 3, blk: 1, to: 7, tpm: 3, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 1.34, zScores: { pts: 0.514, reb: -0.322, ast: 1.865, stl: 2.115, blk: 0.743, tpm: 1.236, fgImpact: 0.054, ftImpact: -0.607, to: -4.255 } },
          { name: "Jerami Grant", min: 26, pts: 9, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: -0.13, reb: -0.017, ast: -0.18, stl: 1.176, blk: -0.585, tpm: 1.236, fgImpact: -0.7, ftImpact: 0, to: 0.215 } },
          { name: "Olivier-Maxence Prosper", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.29, reb: -0.933, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.221, ftImpact: 0, to: 0.96 } },
          { name: "Taylor Hendricks", min: 12, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.53, zScores: { pts: -0.903, reb: -0.628, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.377, ftImpact: -0.607, to: 0.96 } },
          { name: "Cameron Boozer", min: 20, pts: 11, reb: 6, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: -0.82, zScores: { pts: 0.128, reb: 0.594, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -0.7, ftImpact: 0.682, to: -0.53 } },
          { name: "Isaiah Stewart", min: 21, pts: 12, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 3.97, zScores: { pts: 0.257, reb: 0.289, ast: -0.998, stl: -0.702, blk: 3.398, tpm: -0.852, fgImpact: 0.97, ftImpact: 0.644, to: 0.96 } },
          { name: "Scotty Pippen Jr.", min: 17, pts: 0, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.29, reb: -0.322, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -1.832, ftImpact: 0, to: -0.53 } },
          { name: "Javon Small", min: 14, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.001, reb: -0.017, ast: -0.589, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 0.593, ftImpact: 0, to: 0.215 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 90,
        players: [
          { name: "Michael Porter Jr.", min: 31, pts: 11, reb: 10, ast: 4, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 20, ftm: 3, fta: 3, composite: -1.59, zScores: { pts: 0.128, reb: 1.816, ast: 0.638, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: -4.059, ftImpact: 0.967, to: -1.275 } },
          { name: "Zion Williamson", min: 29, pts: 8, reb: 3, ast: 0, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 0.28, zScores: { pts: -0.259, reb: -0.322, ast: -0.998, stl: 2.115, blk: 0.743, tpm: -0.852, fgImpact: -0.162, ftImpact: 1.289, to: -1.275 } },
          { name: "Yves Missi", min: 23, pts: 7, reb: 6, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.49, zScores: { pts: -0.388, reb: 0.594, ast: -0.998, stl: 0.237, blk: 2.07, tpm: -0.852, fgImpact: 0.216, ftImpact: -0.607, to: 0.215 } },
          { name: "Jalen Green", min: 34, pts: 16, reb: 4, ast: 5, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 15, ftm: 4, fta: 4, composite: 2.91, zScores: { pts: 0.772, reb: -0.017, ast: 1.047, stl: 0.237, blk: 0.743, tpm: 0.54, fgImpact: -1.167, ftImpact: 1.289, to: -0.53 } },
          { name: "Jeremiah Fears", min: 36, pts: 16, reb: 3, ast: 5, stl: 6, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 16, ftm: 0, fta: 2, composite: 4.51, zScores: { pts: 0.772, reb: -0.322, ast: 1.047, stl: 4.933, blk: 0.743, tpm: -0.852, fgImpact: 0.575, ftImpact: -1.858, to: -0.53 } },
          { name: "Herbert Jones", min: 12, pts: 3, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.903, reb: -0.933, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: -0.539, ftImpact: 0, to: -0.53 } },
          { name: "Saddiq Bey", min: 26, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 0.94, zScores: { pts: 0.385, reb: -0.017, ast: -0.589, stl: 0.237, blk: -0.585, tpm: 1.236, fgImpact: 0.054, ftImpact: 0, to: 0.215 } },
          { name: "Trendon Watford", min: 20, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 5, ftm: 0, fta: 1, composite: -0.64, zScores: { pts: 0.257, reb: -0.322, ast: -0.998, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 1.886, ftImpact: -0.929, to: 0.215 } },
          { name: "Derik Queen", min: 16, pts: 2, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.38, zScores: { pts: -1.032, reb: -0.017, ast: 0.229, stl: 1.176, blk: 0.743, tpm: -0.852, fgImpact: -0.844, ftImpact: 0, to: 0.215 } },
          { name: "Bryce McGowens", min: 14, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.032, reb: -0.322, ast: -0.589, stl: 1.176, blk: -0.585, tpm: -0.852, fgImpact: -0.539, ftImpact: 0, to: -0.53 } }
        ]
      }
    },
      {
      id: "401910166",
      line: "Milwaukee Bucks 103 @ San Antonio Spurs 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 103,
        players: [
          { name: "Pete Nance", min: 30, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 1, composite: -3.96, zScores: { pts: -0.645, reb: -0.322, ast: -0.18, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.467, ftImpact: 0.322, to: -0.53 } },
          { name: "Kel'el Ware", min: 25, pts: 12, reb: 10, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 5, composite: -0.19, zScores: { pts: 0.257, reb: 1.816, ast: -0.18, stl: 1.176, blk: -0.585, tpm: -0.156, fgImpact: 0.665, ftImpact: -3.394, to: 0.215 } },
          { name: "AJ Green", min: 31, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: 1.48, zScores: { pts: 0.643, reb: -0.017, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 2.628, fgImpact: -0.862, ftImpact: 0, to: 0.96 } },
          { name: "Ryan Rollins", min: 33, pts: 20, reb: 3, ast: 6, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 17, ftm: 2, fta: 2, composite: 4.13, zScores: { pts: 1.287, reb: -0.322, ast: 1.456, stl: 2.115, blk: -0.585, tpm: 0.54, fgImpact: 0.27, ftImpact: 0.644, to: -1.275 } },
          { name: "Brayden Burries", min: 33, pts: 18, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 14, ftm: 3, fta: 3, composite: 0.94, zScores: { pts: 1.03, reb: 0.289, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 1.236, fgImpact: -0.179, ftImpact: 0.967, to: -0.53 } },
          { name: "Ousmane Dieng", min: 27, pts: 12, reb: 4, ast: 6, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: -0.52, zScores: { pts: 0.257, reb: -0.017, ast: 1.456, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.359, ftImpact: 0.644, to: -2.02 } },
          { name: "Nate Ament", min: 19, pts: 4, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -2.18, zScores: { pts: -0.774, reb: -0.933, ast: 0.638, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.221, ftImpact: 1.289, to: 0.96 } },
          { name: "Bogoljub Markovic", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.29, reb: -0.933, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Jericho Sims", min: 20, pts: 6, reb: 8, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.78, zScores: { pts: -0.517, reb: 1.205, ast: -0.998, stl: 1.176, blk: -0.585, tpm: -0.852, fgImpact: 1.132, ftImpact: 0, to: 0.215 } },
          { name: "Gary Trent Jr.", min: 19, pts: 9, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -2.61, zScores: { pts: -0.13, reb: -0.933, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: -1.311, ftImpact: 0.644, to: 0.215 } },
          { name: "Cormac Ryan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.29, reb: -1.239, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0, ftImpact: 0, to: 0.96 } },
          { name: "Kam Jones", min: 1, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.032, reb: -1.239, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.377, ftImpact: 0, to: 0.96 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 118,
        players: [
          { name: "Julian Champagnie", min: 35, pts: 8, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.259, reb: 0.9, ast: 0.638, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: -1.616, ftImpact: 0, to: 0.215 } },
          { name: "Carter Bryant", min: 27, pts: 19, reb: 8, ast: 1, stl: 5, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 9.68, zScores: { pts: 1.158, reb: 1.205, ast: -0.589, stl: 3.994, blk: -0.585, tpm: 1.932, fgImpact: 2.03, ftImpact: 0.322, to: 0.215 } },
          { name: "Luke Kornet", min: 22, pts: 6, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.12, zScores: { pts: -0.517, reb: 0.289, ast: 0.229, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.233, ftImpact: 1.289, to: 0.96 } },
          { name: "Stephon Castle", min: 31, pts: 25, reb: 3, ast: 6, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 22, ftm: 3, fta: 5, composite: 1.91, zScores: { pts: 1.931, reb: -0.322, ast: 1.456, stl: 0.237, blk: -0.585, tpm: 1.932, fgImpact: -0.574, ftImpact: -0.891, to: -1.275 } },
          { name: "Dylan Harper", min: 32, pts: 30, reb: 5, ast: 7, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 21, ftm: 6, fta: 6, composite: 6.68, zScores: { pts: 2.576, reb: 0.289, ast: 1.865, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 1.096, ftImpact: 1.933, to: -1.275 } },
          { name: "Tobias Harris", min: 26, pts: 16, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 2.93, zScores: { pts: 0.772, reb: -0.322, ast: -0.18, stl: 1.176, blk: -0.585, tpm: 1.236, fgImpact: 1.042, ftImpact: 0.322, to: -0.53 } },
          { name: "Harrison Barnes", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.29, reb: -1.239, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.611, ftImpact: 0, to: 0.96 } },
          { name: "David Jones Garcia", min: 10, pts: 2, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -1.032, reb: -0.017, ast: 0.229, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: 0.072, ftImpact: 0, to: 0.215 } },
          { name: "Tarris Reed Jr.", min: 21, pts: 6, reb: 9, ast: 2, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.69, zScores: { pts: -0.517, reb: 1.511, ast: -0.18, stl: 1.176, blk: 2.07, tpm: -0.852, fgImpact: 0.521, ftImpact: 0, to: 0.96 } },
          { name: "Jordan McLaughlin", min: 14, pts: 4, reb: 1, ast: 1, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.66, zScores: { pts: -0.774, reb: -0.933, ast: -0.589, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: 0.377, ftImpact: -0.607, to: -2.02 } },
          { name: "Ja'Kobi Gillespie", min: 15, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.032, reb: -0.933, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.233, ftImpact: 0, to: 0.96 } }
        ]
      }
    },
      {
      id: "401910167",
      line: "Indiana Pacers 108 @ Los Angeles Lakers 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 108,
        players: [
          { name: "Pascal Siakam", min: 36, pts: 22, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 9, fga: 18, ftm: 2, fta: 3, composite: 3.56, zScores: { pts: 1.545, reb: 0.289, ast: -0.18, stl: -0.702, blk: 0.743, tpm: 0.54, fgImpact: 0.647, ftImpact: -0.284, to: 0.96 } },
          { name: "Jalen Slawson", min: 16, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.517, reb: -0.628, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 0.755, ftImpact: 0, to: -1.275 } },
          { name: "Ivica Zubac", min: 25, pts: 8, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.259, reb: 1.511, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.288, ftImpact: 0, to: 0.215 } },
          { name: "Andrew Nembhard", min: 37, pts: 12, reb: 2, ast: 9, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: 1.27, zScores: { pts: 0.257, reb: -0.628, ast: 2.682, stl: 1.176, blk: -0.585, tpm: 0.54, fgImpact: -1.545, ftImpact: 0.644, to: -1.275 } },
          { name: "Aaron Nesmith", min: 33, pts: 23, reb: 4, ast: 5, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 17, ftm: 5, fta: 5, composite: 6.45, zScores: { pts: 1.674, reb: -0.017, ast: 1.047, stl: 0.237, blk: -0.585, tpm: 1.932, fgImpact: -0.413, ftImpact: 1.611, to: 0.96 } },
          { name: "Larry Nance Jr.", min: 5, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 1, composite: -1.66, zScores: { pts: -0.388, reb: -0.933, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: 1.132, ftImpact: -0.929, to: 0.96 } },
          { name: "Obi Toppin", min: 20, pts: 12, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.15, zScores: { pts: 0.257, reb: 0.289, ast: 0.229, stl: 0.237, blk: -0.585, tpm: 0.54, fgImpact: 0.97, ftImpact: 0, to: 0.215 } },
          { name: "Jay Huff", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.29, reb: -0.628, ast: -0.998, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -0.611, ftImpact: 0, to: 0.215 } },
          { name: "Kelly Oubre Jr.", min: 29, pts: 11, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 6, fta: 8, composite: 1.61, zScores: { pts: 0.128, reb: -0.322, ast: -0.998, stl: -0.702, blk: 3.398, tpm: -0.156, fgImpact: -0.772, ftImpact: 0.076, to: 0.96 } },
          { name: "Blake Wesley", min: 19, pts: 3, reb: 3, ast: 6, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.95, zScores: { pts: -0.903, reb: -0.322, ast: 1.456, stl: 1.176, blk: -0.585, tpm: -0.156, fgImpact: 0.072, ftImpact: 0, to: 0.215 } },
          { name: "Johnny Furphy", min: 10, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -5.47, zScores: { pts: -0.774, reb: -0.628, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.539, ftImpact: -1.213, to: -0.53 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 109,
        players: [
          { name: "Jake LaRavia", min: 33, pts: 9, reb: 5, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: -0.13, reb: 0.289, ast: -0.589, stl: 0.237, blk: 0.743, tpm: -0.156, fgImpact: 0.898, ftImpact: 0, to: -0.53 } },
          { name: "Walker Kessler", min: 34, pts: 17, reb: 20, ast: 3, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 7, fga: 9, ftm: 3, fta: 6, composite: 6.78, zScores: { pts: 0.901, reb: 4.872, ast: 0.229, stl: -0.702, blk: 3.398, tpm: -0.852, fgImpact: 2.03, ftImpact: -1.82, to: -1.275 } },
          { name: "Matisse Thybulle", min: 23, pts: 3, reb: 1, ast: 3, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: -0.903, reb: -0.933, ast: 0.229, stl: 1.176, blk: 0.743, tpm: -0.156, fgImpact: -0.539, ftImpact: 0, to: 0.96 } },
          { name: "Luka Doncic", min: 36, pts: 39, reb: 6, ast: 7, stl: 0, blk: 1, to: 2, tpm: 5, fgm: 14, fga: 31, ftm: 6, fta: 8, composite: 8.5, zScores: { pts: 3.735, reb: 0.594, ast: 1.865, stl: -0.702, blk: 0.743, tpm: 2.628, fgImpact: 0.09, ftImpact: 0.076, to: -0.53 } },
          { name: "Austin Reaves", min: 37, pts: 16, reb: 2, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 16, ftm: 6, fta: 8, composite: -3.21, zScores: { pts: 0.772, reb: -0.628, ast: 1.456, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.473, ftImpact: 0.076, to: -1.275 } },
          { name: "Jarred Vanderbilt", min: 11, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -1.032, reb: -0.017, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: 0.377, ftImpact: 0, to: 0.96 } },
          { name: "Sandro Mamukelashvili", min: 11, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.645, reb: -0.628, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: 0.144, ftImpact: 0, to: 0.215 } },
          { name: "Ziaire Williams", min: 23, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.645, reb: -0.322, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.162, ftImpact: 0, to: 0.96 } },
          { name: "Collin Sexton", min: 12, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: -0.001, reb: -0.933, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 0.593, ftImpact: 0, to: 0.96 } },
          { name: "Quentin Grimes", min: 20, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -5.43, zScores: { pts: -0.903, reb: -0.322, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.072, ftImpact: -0.607, to: -0.53 } }
        ]
      }
    },
      {
      id: "401910168",
      line: "Denver Nuggets 126 @ LA Clippers 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 126,
        players: [
          { name: "Cameron Johnson", min: 20, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.83, zScores: { pts: 0.257, reb: -0.322, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 1.276, ftImpact: 0, to: 0.96 } },
          { name: "Rui Hachimura", min: 22, pts: 23, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 13, ftm: 3, fta: 3, composite: 4.05, zScores: { pts: 1.674, reb: -0.017, ast: -0.18, stl: -0.702, blk: -0.585, tpm: 1.932, fgImpact: 1.491, ftImpact: 0.967, to: -0.53 } },
          { name: "Nikola Jokic", min: 29, pts: 13, reb: 8, ast: 12, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 7.19, zScores: { pts: 0.385, reb: 1.205, ast: 3.909, stl: 1.176, blk: -0.585, tpm: -0.156, fgImpact: 1.042, ftImpact: 0, to: 0.215 } },
          { name: "Jamal Murray", min: 26, pts: 15, reb: 3, ast: 5, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 1.19, zScores: { pts: 0.643, reb: -0.322, ast: 1.047, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: -0.179, ftImpact: 0.644, to: -0.53 } },
          { name: "Christian Braun", min: 19, pts: 4, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.774, reb: -0.017, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.162, ftImpact: 0, to: 0.215 } },
          { name: "Derrick Jones Jr.", min: 18, pts: 9, reb: 11, ast: 0, stl: 2, blk: 3, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 6.79, zScores: { pts: -0.13, reb: 2.122, ast: -0.998, stl: 1.176, blk: 3.398, tpm: -0.156, fgImpact: 0.521, ftImpact: 0.644, to: 0.215 } },
          { name: "Alpha Diallo", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -5.1, zScores: { pts: -0.903, reb: -0.628, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.233, ftImpact: -1.858, to: 0.96 } },
          { name: "Marvin Bagley III", min: 19, pts: 13, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 5, fta: 7, composite: -1.19, zScores: { pts: 0.385, reb: 0.594, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.593, ftImpact: -0.247, to: 0.215 } },
          { name: "Spencer Jones", min: 9, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.517, reb: -1.239, ast: -0.998, stl: -0.702, blk: -0.585, tpm: 0.54, fgImpact: 0.449, ftImpact: 0, to: 0.215 } },
          { name: "DeMar DeRozan", min: 17, pts: 9, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 5, fta: 6, composite: -0.57, zScores: { pts: -0.13, reb: -0.017, ast: -0.18, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -1.078, ftImpact: 0.682, to: 0.96 } },
          { name: "Kris Dunn", min: 20, pts: 4, reb: 3, ast: 7, stl: 6, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: 7.3, zScores: { pts: -0.774, reb: -0.322, ast: 1.865, stl: 4.933, blk: 2.07, tpm: -0.156, fgImpact: 0.072, ftImpact: -0.607, to: 0.215 } },
          { name: "Tyus Jones", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.29, reb: -0.628, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -0.305, ftImpact: 0, to: 0.96 } },
          { name: "Julian Strawther", min: 17, pts: 13, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: 0.385, reb: -0.322, ast: -0.589, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: 1.347, ftImpact: 0, to: 0.215 } },
          { name: "Ryan Nembhard", min: 9, pts: 2, reb: 0, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.84, zScores: { pts: -1.032, reb: -1.239, ast: 0.638, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.611, ftImpact: 0.644, to: 0.96 } }
        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: 88,
        players: [
          { name: "Aaron Gordon", min: 23, pts: 13, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: -2.21, zScores: { pts: 0.385, reb: 0.9, ast: -0.589, stl: -0.702, blk: 0.743, tpm: -0.852, fgImpact: -0.862, ftImpact: 0.038, to: -1.275 } },
          { name: "Brandon Ingram", min: 24, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 3, composite: -3.05, zScores: { pts: -0.517, reb: -0.322, ast: -0.998, stl: 0.237, blk: -0.585, tpm: -0.156, fgImpact: -1.15, ftImpact: 0.967, to: -0.53 } },
          { name: "Brook Lopez", min: 20, pts: 12, reb: 0, ast: 1, stl: 2, blk: 1, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.78, zScores: { pts: 0.257, reb: -1.239, ast: -0.589, stl: 1.176, blk: 0.743, tpm: 1.932, fgImpact: 0.288, ftImpact: 0, to: 0.215 } },
          { name: "Kobe Sanders", min: 19, pts: 4, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.77, zScores: { pts: -0.774, reb: -0.933, ast: -0.18, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.539, ftImpact: 0.644, to: 0.215 } },
          { name: "Keaton Wagler", min: 31, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 17, ftm: 5, fta: 7, composite: -6.96, zScores: { pts: -0.388, reb: 0.289, ast: -0.18, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -4.508, ftImpact: -0.247, to: 0.215 } },
          { name: "Baba Miller", min: 23, pts: 7, reb: 5, ast: 4, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: -3.5, zScores: { pts: -0.388, reb: 0.289, ast: 0.638, stl: 0.237, blk: -0.585, tpm: -0.852, fgImpact: -0.395, ftImpact: 0.322, to: -2.765 } },
          { name: "Nick Martinelli", min: 9, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.517, reb: -0.933, ast: -0.998, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: 0.826, ftImpact: 0, to: 0.96 } },
          { name: "Yanic Konan Niederhauser", min: 20, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.76, zScores: { pts: -0.001, reb: 0.594, ast: -0.998, stl: -0.702, blk: 0.743, tpm: -0.156, fgImpact: 0.898, ftImpact: -0.607, to: -0.53 } },
          { name: "Max Strus", min: 20, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.645, reb: -0.017, ast: -0.589, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -0.162, ftImpact: 0, to: 0.215 } },
          { name: "Jalen Pickett", min: 23, pts: 5, reb: 0, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -0.645, reb: -1.239, ast: 1.047, stl: -0.702, blk: -0.585, tpm: -0.156, fgImpact: -1.078, ftImpact: 0, to: -0.53 } },
          { name: "Cam Christie", min: 9, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: 0.128, reb: -0.322, ast: -0.589, stl: -0.702, blk: -0.585, tpm: 1.236, fgImpact: 0.898, ftImpact: 0, to: 0.96 } },
          { name: "Gradey Dick", min: 19, pts: 2, reb: 11, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -3.04, zScores: { pts: -1.032, reb: 2.122, ast: 0.229, stl: -0.702, blk: -0.585, tpm: -0.852, fgImpact: -1.221, ftImpact: -1.213, to: 0.215 } }
        ]
      }
    }
    ]
  },
    "2026-12-22": {
    games: [
      {
      id: "401910169",
      line: "Toronto Raptors 102 @ Washington Wizards 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 102,
        players: [
          { name: "RJ Barrett", min: 33, pts: 9, reb: 5, ast: 3, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 16, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -0.286, reb: 0.27, ast: 0.075, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: -2.418, ftImpact: 0, to: -1.73 } },
          { name: "Collin Murray-Boyles", min: 35, pts: 22, reb: 11, ast: 4, stl: 4, blk: 2, to: 0, tpm: 1, fgm: 10, fga: 19, ftm: 1, fta: 2, composite: 9.23, zScores: { pts: 1.204, reb: 1.971, ast: 0.424, stl: 3.765, blk: 1.709, tpm: -0.243, fgImpact: 0.39, ftImpact: -0.935, to: 0.942 } },
          { name: "Allen Graves", min: 24, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.088, reb: -0.014, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.859, fgImpact: -1.524, ftImpact: 0, to: 0.942 } },
          { name: "Immanuel Quickley", min: 35, pts: 40, reb: 3, ast: 6, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 26, ftm: 16, fta: 16, composite: 8.82, zScores: { pts: 3.268, reb: -0.297, ast: 1.124, stl: 1.468, blk: -0.744, tpm: 1.607, fgImpact: -1.755, ftImpact: 3.88, to: 0.274 } },
          { name: "Jamal Shead", min: 33, pts: 8, reb: 5, ast: 4, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -0.81, zScores: { pts: -0.4, reb: 0.27, ast: 0.424, stl: 0.32, blk: 0.483, tpm: -0.859, fgImpact: -0.29, ftImpact: 0.97, to: -1.73 } },
          { name: "Jamison Battle", min: 24, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -0.09, zScores: { pts: -0.056, reb: -0.297, ast: -0.975, stl: 0.32, blk: -0.744, tpm: 0.99, fgImpact: -0.273, ftImpact: 0, to: 0.942 } },
          { name: "Nate Bittle", min: 4, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -1.088, reb: -0.297, ast: -0.975, stl: -0.828, blk: 0.483, tpm: -0.859, fgImpact: 0.008, ftImpact: 0, to: 0.942 } },
          { name: "Malachi Smith", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.317, reb: -1.148, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.859, fgImpact: 0, ftImpact: 0, to: 0.942 } },
          { name: "Ja'Kobe Walter", min: 31, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -2.36, zScores: { pts: -0.744, reb: 0.27, ast: -0.275, stl: -0.828, blk: -0.744, tpm: -0.243, fgImpact: -1.217, ftImpact: 0.485, to: 0.942 } },
          { name: "Alijah Martin", min: 16, pts: 3, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.973, reb: -0.014, ast: -0.975, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: 0.008, ftImpact: 0, to: 0.274 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 109,
        players: [
          { name: "Anthony Davis", min: 33, pts: 15, reb: 16, ast: 1, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 7.06, zScores: { pts: 0.402, reb: 3.388, ast: -0.625, stl: -0.828, blk: 2.935, tpm: -0.243, fgImpact: 1.276, ftImpact: 0.485, to: 0.274 } },
          { name: "AJ Dybantsa", min: 35, pts: 23, reb: 6, ast: 5, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 9, fga: 15, ftm: 4, fta: 6, composite: 1.75, zScores: { pts: 1.319, reb: 0.553, ast: 0.774, stl: 0.32, blk: 0.483, tpm: -0.243, fgImpact: 0.994, ftImpact: -1.386, to: -1.062 } },
          { name: "Kyshawn George", min: 37, pts: 23, reb: 5, ast: 3, stl: 1, blk: 1, to: 5, tpm: 2, fgm: 8, fga: 16, ftm: 5, fta: 5, composite: 1.72, zScores: { pts: 1.319, reb: 0.27, ast: 0.075, stl: 0.32, blk: 0.483, tpm: 0.374, fgImpact: 0.067, ftImpact: 1.212, to: -2.398 } },
          { name: "Alex Sarr", min: 27, pts: 12, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 2, composite: -0.78, zScores: { pts: 0.058, reb: 0.27, ast: -0.625, stl: -0.828, blk: 1.709, tpm: 0.374, fgImpact: 0.348, ftImpact: -2.356, to: 0.274 } },
          { name: "Trae Young", min: 34, pts: 12, reb: 4, ast: 11, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: -0.71, zScores: { pts: 0.058, reb: -0.014, ast: 2.874, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: -0.273, ftImpact: -1.628, to: -1.062 } },
          { name: "Khris Middleton", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.26, zScores: { pts: -1.317, reb: -0.865, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.859, fgImpact: -0.613, ftImpact: 0, to: 0.942 } },
          { name: "Bub Carrington", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.95, zScores: { pts: -1.317, reb: -0.865, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.859, fgImpact: -0.306, ftImpact: 0, to: 0.942 } },
          { name: "Bilal Coulibaly", min: 26, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -4.24, zScores: { pts: -0.4, reb: -0.581, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.243, fgImpact: -0.29, ftImpact: -0.45, to: 0.274 } },
          { name: "Will Riley", min: 26, pts: 13, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: 0.173, reb: -0.014, ast: -0.275, stl: -0.828, blk: 0.483, tpm: -0.243, fgImpact: 1.276, ftImpact: 0, to: -0.394 } },
          { name: "Tre Johnson", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -0.973, reb: -0.581, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.243, fgImpact: -0.605, ftImpact: 0, to: -0.394 } }
        ]
      }
    },
      {
      id: "401910170",
      line: "Detroit Pistons 127 @ Oklahoma City Thunder 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 127,
        players: [
          { name: "Duncan Robinson", min: 33, pts: 22, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 8, fga: 11, ftm: 1, fta: 2, composite: 2.6, zScores: { pts: 1.204, reb: 0.27, ast: -0.275, stl: 0.32, blk: -0.744, tpm: 2.223, fgImpact: 1.599, ftImpact: -0.935, to: -1.062 } },
          { name: "John Collins", min: 31, pts: 17, reb: 5, ast: 0, stl: 0, blk: 2, to: 5, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 0.55, zScores: { pts: 0.631, reb: 0.27, ast: -0.975, stl: -0.828, blk: 1.709, tpm: 0.99, fgImpact: 0.663, ftImpact: 0.485, to: -2.398 } },
          { name: "Isaiah Joe", min: 30, pts: 14, reb: 0, ast: 8, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.29, zScores: { pts: 0.287, reb: -1.148, ast: 1.824, stl: -0.828, blk: -0.744, tpm: 1.607, fgImpact: 0.348, ftImpact: 0, to: 0.942 } },
          { name: "Ausar Thompson", min: 31, pts: 12, reb: 5, ast: 13, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 6.58, zScores: { pts: 0.058, reb: 0.27, ast: 3.574, stl: 1.468, blk: 0.483, tpm: -0.859, fgImpact: 0.34, ftImpact: 0.97, to: 0.274 } },
          { name: "Daniss Jenkins", min: 36, pts: 21, reb: 5, ast: 6, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 4.09, zScores: { pts: 1.09, reb: 0.27, ast: 1.124, stl: -0.828, blk: -0.744, tpm: 2.223, fgImpact: 0.68, ftImpact: 0, to: 0.274 } },
          { name: "Paul Reed", min: 21, pts: 12, reb: 8, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.49, zScores: { pts: 0.058, reb: 1.12, ast: -0.275, stl: 1.468, blk: 0.483, tpm: -0.859, fgImpact: -0.265, ftImpact: 0.485, to: 0.274 } },
          { name: "Ronald Holland II", min: 12, pts: 9, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 0.69, zScores: { pts: -0.286, reb: -0.581, ast: -0.625, stl: 0.32, blk: 0.483, tpm: -0.243, fgImpact: -0.29, ftImpact: 0.97, to: 0.942 } },
          { name: "Javonte Green", min: 9, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -0.629, reb: -1.148, ast: -0.625, stl: -0.828, blk: -0.744, tpm: 0.374, fgImpact: -0.29, ftImpact: 0, to: 0.942 } },
          { name: "Kevin Huerter", min: 25, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.4, reb: -0.297, ast: -0.275, stl: 0.32, blk: -0.744, tpm: -0.859, fgImpact: 0.033, ftImpact: 0, to: 0.274 } },
          { name: "Ebuka Okorie", min: 12, pts: 6, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -3.14, zScores: { pts: -0.629, reb: -1.148, ast: -0.625, stl: -0.828, blk: 0.483, tpm: -0.859, fgImpact: -0.29, ftImpact: 0.485, to: 0.274 } }
        ]
      },
      home: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 117,
        players: [
          { name: "Isaiah Hartenstein", min: 34, pts: 19, reb: 12, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 10, ftm: 1, fta: 4, composite: -1.47, zScores: { pts: 0.861, reb: 2.254, ast: -0.275, stl: -0.828, blk: -0.744, tpm: 0.374, fgImpact: 1.906, ftImpact: -3.291, to: -1.73 } },
          { name: "Kenrich Williams", min: 26, pts: 14, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: 0.287, reb: -0.581, ast: -0.975, stl: -0.828, blk: -0.744, tpm: 0.374, fgImpact: 1.889, ftImpact: 0, to: 0.942 } },
          { name: "Shai Gilgeous-Alexander", min: 36, pts: 31, reb: 2, ast: 4, stl: 3, blk: 2, to: 3, tpm: 1, fgm: 10, fga: 27, ftm: 10, fta: 10, composite: 5.46, zScores: { pts: 2.236, reb: -0.581, ast: 0.424, stl: 2.617, blk: 1.709, tpm: -0.243, fgImpact: -2.062, ftImpact: 2.425, to: -1.062 } },
          { name: "Jared McCain", min: 31, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 7, fta: 7, composite: -1.29, zScores: { pts: 0.402, reb: -0.014, ast: -0.275, stl: -0.828, blk: -0.744, tpm: 0.374, fgImpact: -1.507, ftImpact: 1.697, to: -0.394 } },
          { name: "Bennett Stirtz", min: 25, pts: 5, reb: 2, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.744, reb: -0.581, ast: 0.075, stl: -0.828, blk: 0.483, tpm: -0.243, fgImpact: 0.017, ftImpact: 0, to: 0.274 } },
          { name: "Brooks Barnhizer", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.317, reb: -0.865, ast: -0.975, stl: -0.828, blk: -0.744, tpm: -0.859, fgImpact: 0, ftImpact: 0, to: 0.942 } },
          { name: "Aday Mara", min: 30, pts: 16, reb: 7, ast: 6, stl: 1, blk: 2, to: 6, tpm: 0, fgm: 8, fga: 9, ftm: 0, fta: 0, composite: 2.79, zScores: { pts: 0.517, reb: 0.837, ast: 1.124, stl: 0.32, blk: 1.709, tpm: -0.859, fgImpact: 2.212, ftImpact: 0, to: -3.066 } },
          { name: "Nique Clifford", min: 20, pts: 12, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: 0.058, reb: -0.865, ast: -0.275, stl: -0.828, blk: -0.744, tpm: 0.374, fgImpact: 1.574, ftImpact: 0, to: 0.274 } },
          { name: "Josh Dix", min: 16, pts: 0, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.317, reb: 0.27, ast: -0.275, stl: 0.32, blk: -0.744, tpm: -0.859, fgImpact: -0.613, ftImpact: 0, to: 0.274 } },
          { name: "Nikola Topic", min: 17, pts: 5, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.744, reb: -0.581, ast: 0.075, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: -0.596, ftImpact: 0, to: 0.274 } }
        ]
      }
    },
      {
      id: "401910171",
      line: "Dallas Mavericks 128 @ Golden State Warriors 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 128,
        players: [
          { name: "Caleb Martin", min: 26, pts: 16, reb: 1, ast: 4, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: 0.517, reb: -0.865, ast: 0.424, stl: 0.32, blk: 0.483, tpm: 1.607, fgImpact: -0.563, ftImpact: 0, to: -0.394 } },
          { name: "Daniel Gafford", min: 33, pts: 13, reb: 13, ast: 6, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 3.91, zScores: { pts: 0.173, reb: 2.538, ast: 1.124, stl: 0.32, blk: 0.483, tpm: -0.243, fgImpact: 1.268, ftImpact: -0.693, to: -1.062 } },
          { name: "Morez Johnson Jr.", min: 31, pts: 16, reb: 13, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 4, composite: 1.93, zScores: { pts: 0.517, reb: 2.538, ast: -0.275, stl: -0.828, blk: 0.483, tpm: -0.859, fgImpact: 1.284, ftImpact: -1.871, to: 0.942 } },
          { name: "Cooper Flagg", min: 37, pts: 29, reb: 8, ast: 7, stl: 1, blk: 2, to: 4, tpm: 3, fgm: 9, fga: 17, ftm: 8, fta: 9, composite: 7.03, zScores: { pts: 2.007, reb: 1.12, ast: 1.474, stl: 0.32, blk: 1.709, tpm: 0.99, fgImpact: 0.382, ftImpact: 0.762, to: -1.73 } },
          { name: "Zaccharie Risacher", min: 29, pts: 20, reb: 2, ast: 2, stl: 1, blk: 3, to: 0, tpm: 2, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 5.85, zScores: { pts: 0.975, reb: -0.581, ast: -0.275, stl: 0.32, blk: 2.935, tpm: 0.374, fgImpact: 0.68, ftImpact: 0.485, to: 0.942 } },
          { name: "Naji Marshall", min: 12, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.973, reb: -1.148, ast: -0.625, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: 0.315, ftImpact: 0, to: -0.394 } },
          { name: "Santi Aldama", min: 19, pts: 6, reb: 3, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -2.43, zScores: { pts: -0.629, reb: -0.297, ast: 0.075, stl: 0.32, blk: 0.483, tpm: -0.859, fgImpact: -0.596, ftImpact: -1.871, to: 0.942 } },
          { name: "Moussa Cisse", min: 5, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.317, reb: 0.27, ast: -0.975, stl: -0.828, blk: 0.483, tpm: -0.859, fgImpact: 0, ftImpact: 0, to: -0.394 } },
          { name: "Max Christie", min: 30, pts: 22, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: 1.204, reb: -0.581, ast: 0.075, stl: -0.828, blk: -0.744, tpm: 2.839, fgImpact: 0.68, ftImpact: 0, to: 0.274 } },
          { name: "Walter Clayton Jr.", min: 17, pts: 3, reb: 1, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -0.973, reb: -0.865, ast: 0.774, stl: -0.828, blk: -0.744, tpm: -0.243, fgImpact: -0.911, ftImpact: 0, to: -0.394 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 118,
        players: [
          { name: "Malevy Leons", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -1.088, reb: -0.297, ast: -0.975, stl: -0.828, blk: 1.709, tpm: -0.859, fgImpact: 0.315, ftImpact: 0, to: 0.942 } },
          { name: "Gui Santos", min: 27, pts: 18, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 2.15, zScores: { pts: 0.746, reb: -0.297, ast: 0.075, stl: 0.32, blk: -0.744, tpm: 1.607, fgImpact: 0.357, ftImpact: 0.485, to: -0.394 } },
          { name: "Yaxel Lendeborg", min: 33, pts: 13, reb: 4, ast: 6, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 19, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.173, reb: -0.014, ast: 1.124, stl: 0.32, blk: 0.483, tpm: -0.243, fgImpact: -2.095, ftImpact: 0, to: 0.942 } },
          { name: "Charles Bassey", min: 30, pts: 13, reb: 13, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 1.4, zScores: { pts: 0.173, reb: 2.538, ast: -0.275, stl: -0.828, blk: 0.483, tpm: -0.859, fgImpact: 0.348, ftImpact: -0.45, to: 0.274 } },
          { name: "Brandin Podziemski", min: 33, pts: 29, reb: 4, ast: 11, stl: 1, blk: 0, to: 0, tpm: 7, fgm: 9, fga: 14, ftm: 4, fta: 5, composite: 9.93, zScores: { pts: 2.007, reb: -0.014, ast: 2.874, stl: 0.32, blk: -0.744, tpm: 3.456, fgImpact: 1.301, ftImpact: -0.208, to: 0.942 } },
          { name: "Georges Niang", min: 15, pts: 11, reb: 2, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.056, reb: -0.581, ast: 0.075, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: -0.571, ftImpact: 0, to: -1.062 } },
          { name: "Graham Ike", min: 18, pts: 4, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.12, zScores: { pts: -0.859, reb: -0.581, ast: 0.424, stl: 1.468, blk: -0.744, tpm: -0.859, fgImpact: 0.323, ftImpact: 0, to: 0.942 } },
          { name: "Gary Payton II", min: 13, pts: 4, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.859, reb: -0.297, ast: -0.625, stl: 1.468, blk: -0.744, tpm: -0.859, fgImpact: -1.209, ftImpact: 0, to: 0.942 } },
          { name: "Brandon Williams", min: 16, pts: 4, reb: 1, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -0.859, reb: -0.865, ast: 0.075, stl: 2.617, blk: -0.744, tpm: -0.859, fgImpact: -1.516, ftImpact: 0, to: -0.394 } },
          { name: "LJ Cryer", min: 15, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.744, reb: -0.581, ast: -0.625, stl: -0.828, blk: -0.744, tpm: -0.243, fgImpact: -0.29, ftImpact: 0, to: 0.274 } },
          { name: "Will Richard", min: 25, pts: 15, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: -1.06, zScores: { pts: 0.402, reb: -0.581, ast: -0.625, stl: 0.32, blk: -0.744, tpm: -0.243, fgImpact: 0.348, ftImpact: -0.208, to: 0.274 } }
        ]
      }
    }
    ]
  },
    "2026-12-23": {
    games: [
      {
      id: "401910172",
      line: "Detroit Pistons 102 @ Atlanta Hawks 129 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 102,
        players: [
          { name: "Duncan Robinson", min: 22, pts: 8, reb: 1, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.216, reb: -0.846, ast: 1.049, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.176, ftImpact: 0, to: -0.565 } },
          { name: "John Collins", min: 21, pts: 11, reb: 1, ast: 2, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 1.71, zScores: { pts: 0.146, reb: -0.846, ast: -0.132, stl: -0.725, blk: 2.39, tpm: 0.504, fgImpact: 0.2, ftImpact: -0.691, to: 0.86 } },
          { name: "Isaiah Joe", min: 24, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 14, ftm: 1, fta: 1, composite: -1.48, zScores: { pts: 0.869, reb: -0.846, ast: -0.132, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.35, ftImpact: 0.3, to: -1.277 } },
          { name: "Ausar Thompson", min: 23, pts: 7, reb: 8, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: -0.336, reb: 1.369, ast: -0.132, stl: 2.308, blk: -0.527, tpm: -0.156, fgImpact: -0.176, ftImpact: 0, to: 0.147 } },
          { name: "Daniss Jenkins", min: 21, pts: 10, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: -1.37, zScores: { pts: 0.025, reb: 0.103, ast: 0.655, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.176, ftImpact: -1.381, to: 0.147 } },
          { name: "Paul Reed", min: 16, pts: 10, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: 0.025, reb: 1.053, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.576, ftImpact: 0, to: 0.147 } },
          { name: "Tolu Smith", min: 11, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.939, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.376, ftImpact: 0, to: 0.86 } },
          { name: "Ronald Holland II", min: 15, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: -2.77, zScores: { pts: -0.336, reb: -0.846, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: -0.502, ftImpact: 0.3, to: 0.147 } },
          { name: "Javonte Green", min: 21, pts: 0, reb: 1, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: 0.286, blk: 2.39, tpm: -0.816, fgImpact: -1.63, ftImpact: 0, to: 0.86 } },
          { name: "Kevin Huerter", min: 25, pts: 12, reb: 5, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 1.74, zScores: { pts: 0.266, reb: 0.42, ast: 1.836, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.778, ftImpact: 0.6, to: 0.147 } },
          { name: "Elijah Harkless", min: 13, pts: 4, reb: 0, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -2.06, zScores: { pts: -0.698, reb: -1.162, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.05, ftImpact: -1.381, to: 0.86 } },
          { name: "Chaz Lanier", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.45, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.86 } },
          { name: "Ebuka Okorie", min: 20, pts: 14, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 6, fta: 7, composite: -0.77, zScores: { pts: 0.508, reb: 0.103, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.452, ftImpact: 0.809, to: 0.86 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 129,
        players: [
          { name: "Onyeka Okongwu", min: 26, pts: 21, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 4, fta: 6, composite: 4.71, zScores: { pts: 1.352, reb: 0.42, ast: -0.132, stl: 0.286, blk: 0.931, tpm: 1.164, fgImpact: 1.328, ftImpact: -0.781, to: 0.147 } },
          { name: "Nickeil Alexander-Walker", min: 32, pts: 19, reb: 2, ast: 5, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 15, ftm: 6, fta: 7, composite: 4.69, zScores: { pts: 1.11, reb: -0.53, ast: 1.049, stl: 1.297, blk: 0.931, tpm: -0.156, fgImpact: -0.678, ftImpact: 0.809, to: 0.86 } },
          { name: "Luguentz Dort", min: 29, pts: 27, reb: 9, ast: 4, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 11, ftm: 9, fta: 9, composite: 9.46, zScores: { pts: 2.075, reb: 1.686, ast: 0.655, stl: 0.286, blk: -0.527, tpm: 1.824, fgImpact: 1.328, ftImpact: 2.7, to: -0.565 } },
          { name: "Dyson Daniels", min: 31, pts: 2, reb: 6, ast: 6, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: -0.939, reb: 0.736, ast: 1.442, stl: 2.308, blk: -0.527, tpm: -0.816, fgImpact: -0.276, ftImpact: 0, to: 0.147 } },
          { name: "Kingston Flemings", min: 26, pts: 11, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: -1.13, zScores: { pts: 0.146, reb: -0.53, ast: 1.049, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 1.228, ftImpact: -0.691, to: -1.277 } },
          { name: "Corey Kispert", min: 29, pts: 16, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: 0.749, reb: 0.42, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 1.824, fgImpact: 0.902, ftImpact: 0.6, to: -0.565 } },
          { name: "Jalen Wilson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Zuby Ejiofor", min: 21, pts: 13, reb: 9, ast: 0, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 5.05, zScores: { pts: 0.387, reb: 1.686, ast: -0.919, stl: -0.725, blk: 2.39, tpm: 0.504, fgImpact: 1.554, ftImpact: -0.691, to: 0.86 } },
          { name: "Jock Landale", min: 21, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: 0.02, zScores: { pts: 0.146, reb: 0.736, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 1.88, ftImpact: -0.691, to: 0.147 } },
          { name: "RayJ Dennis", min: 22, pts: 9, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -1.13, zScores: { pts: -0.095, reb: 0.103, ast: 1.049, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.176, ftImpact: -0.091, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910173",
      line: "Charlotte Hornets 129 @ Orlando Magic 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHA", name: "Charlotte Hornets", score: 129,
        players: [
          { name: "Brandon Miller", min: 39, pts: 35, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 13, fga: 21, ftm: 5, fta: 5, composite: 8.9, zScores: { pts: 3.04, reb: -0.213, ast: 0.262, stl: 1.297, blk: -0.527, tpm: 1.824, fgImpact: 2.28, ftImpact: 1.5, to: -0.565 } },
          { name: "Naz Reid", min: 36, pts: 23, reb: 9, ast: 4, stl: 1, blk: 2, to: 3, tpm: 6, fgm: 8, fga: 14, ftm: 1, fta: 3, composite: 7.85, zScores: { pts: 1.593, reb: 1.686, ast: 0.655, stl: 0.286, blk: 2.39, tpm: 3.143, fgImpact: 1.052, ftImpact: -1.681, to: -1.277 } },
          { name: "Ryan Kalkbrenner", min: 31, pts: 7, reb: 9, ast: 6, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 4.58, zScores: { pts: -0.336, reb: 1.686, ast: 1.442, stl: 0.286, blk: 2.39, tpm: -0.816, fgImpact: 0.476, ftImpact: -0.691, to: 0.147 } },
          { name: "Grayson Allen", min: 8, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.18, reb: -0.846, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -1.304, ftImpact: 0, to: 0.86 } },
          { name: "Coby White", min: 13, pts: 7, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 5, fta: 5, composite: -0.56, zScores: { pts: -0.336, reb: -0.53, ast: 0.262, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -1.254, ftImpact: 1.5, to: 0.86 } },
          { name: "Grant Williams", min: 26, pts: 20, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 1.48, zScores: { pts: 1.231, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: 1.654, ftImpact: -0.091, to: 0.147 } },
          { name: "Tidjane Salaun", min: 15, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: -0.457, reb: -0.53, ast: -0.919, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: 0.426, ftImpact: 0, to: 0.86 } },
          { name: "Hannes Steinbach", min: 14, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.74, zScores: { pts: -0.457, reb: 0.103, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.752, ftImpact: 0.6, to: 0.86 } },
          { name: "Dennis Schroder", min: 26, pts: 19, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 4.45, zScores: { pts: 1.11, reb: -0.213, ast: 0.655, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: 0.626, ftImpact: 1.2, to: 0.147 } },
          { name: "Sion James", min: 9, pts: 4, reb: 1, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.36, zScores: { pts: -0.698, reb: -0.846, ast: 0.262, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.05, ftImpact: -0.391, to: 0.86 } },
          { name: "Christian Anderson", min: 23, pts: 2, reb: 2, ast: 6, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.939, reb: -0.53, ast: 1.442, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.602, ftImpact: 0, to: 0.86 } },
          { name: "Liam McNeeley", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 114,
        players: [
          { name: "Tristan da Silva", min: 39, pts: 10, reb: 6, ast: 3, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.63, zScores: { pts: 0.025, reb: 0.736, ast: 0.262, stl: 3.319, blk: -0.527, tpm: 0.504, fgImpact: -0.126, ftImpact: 0, to: -0.565 } },
          { name: "Nikola Vucevic", min: 25, pts: 16, reb: 8, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 5.32, zScores: { pts: 0.749, reb: 1.369, ast: -0.526, stl: 0.286, blk: 0.931, tpm: 1.164, fgImpact: 0.576, ftImpact: -0.091, to: 0.86 } },
          { name: "Wendell Carter Jr.", min: 35, pts: 10, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -2.72, zScores: { pts: 0.025, reb: -0.213, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.452, ftImpact: -0.691, to: 0.147 } },
          { name: "Desmond Bane", min: 39, pts: 28, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 17, ftm: 8, fta: 9, composite: 3.41, zScores: { pts: 2.196, reb: -0.213, ast: 0.655, stl: -0.725, blk: -0.527, tpm: 1.824, fgImpact: 0.074, ftImpact: 1.409, to: -1.277 } },
          { name: "Jalen Suggs", min: 35, pts: 15, reb: 7, ast: 9, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 4, fta: 5, composite: 5.13, zScores: { pts: 0.628, reb: 1.053, ast: 2.623, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: -0.452, ftImpact: 0.209, to: 0.147 } },
          { name: "Jamal Cain", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Colin Castleton", min: 12, pts: 6, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.457, reb: 0.736, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.802, ftImpact: 0, to: 0.86 } },
          { name: "Jevon Carter", min: 4, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.18, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Kevin Porter Jr.", min: 15, pts: 10, reb: 2, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: -1, zScores: { pts: 0.025, reb: -0.53, ast: 0.262, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 0.526, ftImpact: 0.6, to: -1.277 } },
          { name: "Alex Morales", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Anthony Black", min: 34, pts: 19, reb: 3, ast: 3, stl: 2, blk: 2, to: 3, tpm: 3, fgm: 5, fga: 12, ftm: 6, fta: 8, composite: 4.15, zScores: { pts: 1.11, reb: -0.213, ast: 0.262, stl: 1.297, blk: 2.39, tpm: 1.164, fgImpact: -0.402, ftImpact: -0.181, to: -1.277 } }
        ]
      }
    },
      {
      id: "401910174",
      line: "Cleveland Cavaliers 125 @ Washington Wizards 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 125,
        players: [
          { name: "Jarrett Allen", min: 26, pts: 19, reb: 11, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 8, fga: 9, ftm: 3, fta: 4, composite: 6.14, zScores: { pts: 1.11, reb: 2.318, ast: -0.132, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 2.682, ftImpact: -0.091, to: 0.86 } },
          { name: "Evan Mobley", min: 33, pts: 14, reb: 10, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 8, fta: 12, composite: 0.58, zScores: { pts: 0.508, reb: 2.002, ast: 0.655, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.828, ftImpact: -1.562, to: 0.86 } },
          { name: "James Harden", min: 36, pts: 26, reb: 2, ast: 11, stl: 1, blk: 1, to: 4, tpm: 5, fgm: 8, fga: 15, ftm: 5, fta: 8, composite: 5.8, zScores: { pts: 1.955, reb: -0.53, ast: 3.41, stl: 0.286, blk: 0.931, tpm: 2.483, fgImpact: 0.726, ftImpact: -1.472, to: -1.989 } },
          { name: "Donovan Mitchell", min: 34, pts: 21, reb: 2, ast: 6, stl: 4, blk: 0, to: 4, tpm: 2, fgm: 9, fga: 15, ftm: 1, fta: 2, composite: 4.31, zScores: { pts: 1.352, reb: -0.53, ast: 1.442, stl: 3.319, blk: -0.527, tpm: 0.504, fgImpact: 1.428, ftImpact: -0.691, to: -1.989 } },
          { name: "Sam Merrill", min: 30, pts: 8, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: -0.216, reb: -0.846, ast: 0.262, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -0.176, ftImpact: 0, to: 0.147 } },
          { name: "Thomas Bryant", min: 15, pts: 11, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.42, zScores: { pts: 0.146, reb: 0.736, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.2, ftImpact: -0.691, to: 0.86 } },
          { name: "Peyton Watson", min: 25, pts: 13, reb: 5, ast: 2, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 6.24, zScores: { pts: 0.387, reb: 0.42, ast: -0.132, stl: 1.297, blk: 2.39, tpm: -0.156, fgImpact: 0.576, ftImpact: 0.6, to: 0.86 } },
          { name: "Craig Porter Jr.", min: 20, pts: 8, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -0.216, reb: -0.213, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 1.128, ftImpact: 0, to: 0.147 } },
          { name: "Meleek Thomas", min: 20, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -0.578, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -1.204, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 112,
        players: [
          { name: "AJ Dybantsa", min: 33, pts: 18, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 5, fta: 6, composite: -0.46, zScores: { pts: 0.99, reb: 0.42, ast: 0.655, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.352, ftImpact: 0.509, to: -1.277 } },
          { name: "Kyshawn George", min: 35, pts: 26, reb: 2, ast: 5, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 11, fga: 18, ftm: 1, fta: 4, composite: 2.01, zScores: { pts: 1.955, reb: -0.53, ast: 1.049, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: 1.854, ftImpact: -2.672, to: -0.565 } },
          { name: "Alex Sarr", min: 31, pts: 9, reb: 4, ast: 2, stl: 1, blk: 3, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 5.53, zScores: { pts: -0.095, reb: 0.103, ast: -0.132, stl: 0.286, blk: 3.849, tpm: 1.164, fgImpact: -0.502, ftImpact: 0, to: 0.86 } },
          { name: "Trae Young", min: 33, pts: 19, reb: 3, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 16, ftm: 7, fta: 7, composite: 1.72, zScores: { pts: 1.11, reb: -0.213, ast: 1.442, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -1.707, ftImpact: 2.1, to: -1.277 } },
          { name: "Bilal Coulibaly", min: 25, pts: 15, reb: 6, ast: 2, stl: 1, blk: 3, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 8.99, zScores: { pts: 0.628, reb: 0.736, ast: -0.132, stl: 0.286, blk: 3.849, tpm: 1.164, fgImpact: 1.604, ftImpact: 0, to: 0.86 } },
          { name: "Khris Middleton", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: 0, to: 0.147 } },
          { name: "Deandre Ayton", min: 17, pts: 4, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.698, reb: 0.42, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.426, ftImpact: 0, to: -0.565 } },
          { name: "Bub Carrington", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Will Riley", min: 26, pts: 6, reb: 1, ast: 3, stl: 4, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 4, composite: -0.12, zScores: { pts: -0.457, reb: -0.846, ast: 0.262, stl: 3.319, blk: -0.527, tpm: -0.156, fgImpact: 0.1, ftImpact: -2.672, to: 0.86 } },
          { name: "Tre Johnson", min: 24, pts: 15, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 1.69, zScores: { pts: 0.628, reb: -0.213, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: 0.952, ftImpact: 0, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910175",
      line: "Portland Trail Blazers 104 @ Boston Celtics 107 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 104,
        players: [
          { name: "Toumani Camara", min: 41, pts: 25, reb: 7, ast: 2, stl: 2, blk: 0, to: 2, tpm: 6, fgm: 9, fga: 18, ftm: 1, fta: 2, composite: 5.86, zScores: { pts: 1.834, reb: 1.053, ast: -0.132, stl: 1.297, blk: -0.527, tpm: 3.143, fgImpact: 0.45, ftImpact: -0.691, to: -0.565 } },
          { name: "Deni Avdija", min: 44, pts: 27, reb: 12, ast: 9, stl: 2, blk: 1, to: 6, tpm: 1, fgm: 9, fga: 21, ftm: 8, fta: 8, composite: 7.86, zScores: { pts: 2.075, reb: 2.635, ast: 2.623, stl: 1.297, blk: 0.931, tpm: -0.156, fgImpact: -0.529, ftImpact: 2.4, to: -3.413 } },
          { name: "Donovan Clingan", min: 31, pts: 9, reb: 6, ast: 1, stl: 2, blk: 3, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.07, zScores: { pts: -0.095, reb: 0.736, ast: -0.526, stl: 1.297, blk: 3.849, tpm: -0.156, fgImpact: 0.526, ftImpact: 0, to: -0.565 } },
          { name: "Scoot Henderson", min: 37, pts: 7, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 12, ftm: 2, fta: 2, composite: -2.45, zScores: { pts: -0.336, reb: 0.103, ast: 0.655, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -2.509, ftImpact: 0.6, to: -0.565 } },
          { name: "Jayson Kent", min: 16, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.79, zScores: { pts: -1.18, reb: -0.53, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.63, ftImpact: 0, to: 0.147 } },
          { name: "Robert Williams III", min: 19, pts: 3, reb: 8, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: 1.03, zScores: { pts: -0.819, reb: 1.369, ast: -0.919, stl: -0.725, blk: 2.39, tpm: -0.816, fgImpact: 0.376, ftImpact: -0.691, to: 0.86 } },
          { name: "Micah Potter", min: 15, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -1.85, zScores: { pts: -0.336, reb: -0.213, ast: -0.919, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: -0.552, ftImpact: -0.691, to: 0.147 } },
          { name: "Jrue Holiday", min: 36, pts: 15, reb: 2, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 17, ftm: 1, fta: 2, composite: -1.89, zScores: { pts: 0.628, reb: -0.53, ast: 1.049, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -1.331, ftImpact: -0.691, to: -1.277 } },
          { name: "Sidy Cissoko", min: 27, pts: 11, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.146, reb: -0.846, ast: -0.132, stl: -0.725, blk: 0.931, tpm: 1.164, fgImpact: 0.852, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 107,
        players: [
          { name: "Paul George", min: 43, pts: 21, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 22, ftm: 2, fta: 2, composite: 1.02, zScores: { pts: 1.352, reb: -0.213, ast: -0.526, stl: 1.297, blk: -0.527, tpm: 1.164, fgImpact: -1.557, ftImpact: 0.6, to: -0.565 } },
          { name: "Jayson Tatum", min: 41, pts: 26, reb: 6, ast: 4, stl: 1, blk: 1, to: 7, tpm: 2, fgm: 9, fga: 27, ftm: 6, fta: 9, composite: -2.71, zScores: { pts: 1.955, reb: 0.736, ast: 0.655, stl: 0.286, blk: 0.931, tpm: 0.504, fgImpact: -2.485, ftImpact: -1.172, to: -4.126 } },
          { name: "Neemias Queta", min: 27, pts: 17, reb: 16, ast: 2, stl: 0, blk: 1, to: 5, tpm: 3, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 3.66, zScores: { pts: 0.869, reb: 3.901, ast: -0.132, stl: -0.725, blk: 0.931, tpm: 1.164, fgImpact: 0.35, ftImpact: 0, to: -2.701 } },
          { name: "Derrick White", min: 38, pts: 15, reb: 9, ast: 6, stl: 4, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 15, ftm: 6, fta: 6, composite: 7.72, zScores: { pts: 0.628, reb: 1.686, ast: 1.442, stl: 3.319, blk: 0.931, tpm: -0.156, fgImpact: -2.083, ftImpact: 1.8, to: 0.147 } },
          { name: "Jordan Walsh", min: 15, pts: 7, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: -0.336, reb: 0.736, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.476, ftImpact: 0, to: 0.86 } },
          { name: "Sam Hauser", min: 16, pts: 0, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.18, reb: -0.53, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.86 } },
          { name: "Mitchell Robinson", min: 24, pts: 4, reb: 11, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: 2.69, zScores: { pts: -0.698, reb: 2.318, ast: -0.919, stl: 2.308, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 1.2, to: 0.147 } },
          { name: "Payton Pritchard", min: 30, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 15, ftm: 2, fta: 2, composite: -1.62, zScores: { pts: 0.146, reb: 0.103, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -2.083, ftImpact: 0.6, to: 0.147 } },
          { name: "Baylor Scheierman", min: 28, pts: 6, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.37, zScores: { pts: -0.457, reb: 0.103, ast: -0.526, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: 0.1, ftImpact: 0, to: 0.147 } },
          { name: "Hugo Gonzalez", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910176",
      line: "San Antonio Spurs 94 @ Brooklyn Nets 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 94,
        players: [
          { name: "Julian Champagnie", min: 32, pts: 11, reb: 7, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.32, zScores: { pts: 0.146, reb: 1.053, ast: -0.132, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: 0.526, ftImpact: -0.691, to: 0.147 } },
          { name: "Victor Wembanyama", min: 34, pts: 25, reb: 16, ast: 0, stl: 2, blk: 2, to: 4, tpm: 1, fgm: 7, fga: 19, ftm: 10, fta: 13, composite: 5.11, zScores: { pts: 1.834, reb: 3.901, ast: -0.919, stl: 1.297, blk: 2.39, tpm: -0.156, fgImpact: -1.281, ftImpact: 0.028, to: -1.989 } },
          { name: "Devin Vassell", min: 32, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.578, reb: -0.53, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.226, ftImpact: 0, to: 0.147 } },
          { name: "Stephon Castle", min: 33, pts: 14, reb: 1, ast: 7, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 10, ftm: 3, fta: 6, composite: -0.37, zScores: { pts: 0.508, reb: -0.846, ast: 1.836, stl: 1.297, blk: -0.527, tpm: 1.164, fgImpact: -0.452, ftImpact: -2.072, to: -1.277 } },
          { name: "Dylan Harper", min: 35, pts: 21, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 14, ftm: 6, fta: 10, composite: -0.48, zScores: { pts: 1.352, reb: 1.369, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.35, ftImpact: -2.162, to: 0.147 } },
          { name: "Tobias Harris", min: 23, pts: 5, reb: 8, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 1, composite: -0.67, zScores: { pts: -0.578, reb: 1.369, ast: 0.655, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.204, ftImpact: 0.3, to: 0.86 } },
          { name: "Harrison Barnes", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.46, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: -1.981, to: 0.86 } },
          { name: "Carter Bryant", min: 17, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: -1.13, zScores: { pts: -0.216, reb: -0.846, ast: -0.919, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 0.802, ftImpact: 0.3, to: 0.147 } },
          { name: "Luke Kornet", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: 0, to: 0.147 } },
          { name: "Tarris Reed Jr.", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.43, zScores: { pts: -0.819, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.05, ftImpact: -0.691, to: 0.86 } },
          { name: "Jordan McLaughlin", min: 4, pts: 0, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.18, reb: -1.162, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Ja'Kobi Gillespie", min: 13, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.88, zScores: { pts: -0.939, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0.6, to: 0.147 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 90,
        players: [
          { name: "Julius Randle", min: 39, pts: 19, reb: 14, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 16, ftm: 5, fta: 8, composite: 1.32, zScores: { pts: 1.11, reb: 3.268, ast: 1.049, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.302, ftImpact: -1.472, to: -1.277 } },
          { name: "Trey Murphy III", min: 35, pts: 13, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 1.83, zScores: { pts: 0.387, reb: 1.053, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: -0.452, ftImpact: 0.6, to: 0.86 } },
          { name: "Danny Wolf", min: 22, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.336, reb: 0.103, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.15, ftImpact: 0, to: 0.147 } },
          { name: "Day'Ron Sharpe", min: 24, pts: 7, reb: 7, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 0.1, zScores: { pts: -0.336, reb: 1.053, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: -0.226, ftImpact: -0.091, to: -0.565 } },
          { name: "Mikel Brown Jr.", min: 36, pts: 12, reb: 1, ast: 5, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 4, fga: 17, ftm: 2, fta: 2, composite: -3.09, zScores: { pts: 0.266, reb: -0.846, ast: 1.049, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: -2.735, ftImpact: 0.6, to: -2.701 } },
          { name: "Grant Nelson", min: 13, pts: 3, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.57, zScores: { pts: -0.819, reb: -0.53, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.05, ftImpact: -0.691, to: 0.147 } },
          { name: "Noah Clowney", min: 4, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.23, zScores: { pts: -1.18, reb: -0.213, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.147 } },
          { name: "Joshua Jefferson", min: 8, pts: 3, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.67, zScores: { pts: -0.819, reb: -0.846, ast: -0.526, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: 0.05, ftImpact: 0, to: 0.86 } },
          { name: "Tyler Bilodeau", min: 17, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.457, reb: -0.213, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.226, ftImpact: 0, to: 0.147 } },
          { name: "Moritz Wagner", min: 11, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.57, zScores: { pts: -0.698, reb: -0.53, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.602, ftImpact: 0.6, to: 0.86 } },
          { name: "Jordan Poole", min: 9, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.578, reb: -0.846, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.1, ftImpact: 0, to: 0.147 } },
          { name: "Egor Demin", min: 21, pts: 11, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 15, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: 0.146, reb: -0.53, ast: -0.919, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: -2.083, ftImpact: 0, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910177",
      line: "Chicago Bulls 143 @ Miami Heat 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHI", name: "Chicago Bulls", score: 143,
        players: [
          { name: "Isaac Okoro", min: 21, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 0.23, zScores: { pts: 0.266, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 1.228, ftImpact: 0, to: 0.86 } },
          { name: "Matas Buzelis", min: 22, pts: 12, reb: 4, ast: 2, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -0.51, zScores: { pts: 0.266, reb: 0.103, ast: -0.132, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: -0.778, ftImpact: 0.6, to: -1.277 } },
          { name: "Nic Claxton", min: 20, pts: 9, reb: 9, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 3, composite: 0.14, zScores: { pts: -0.095, reb: 1.686, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 1.178, ftImpact: -1.681, to: 0.86 } },
          { name: "Norman Powell", min: 23, pts: 12, reb: 0, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: -1.51, zScores: { pts: 0.266, reb: -1.162, ast: 0.655, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -1.154, ftImpact: 1.2, to: -0.565 } },
          { name: "Josh Giddey", min: 23, pts: 5, reb: 7, ast: 7, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.578, reb: 1.053, ast: 1.836, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -1.204, ftImpact: 0, to: -0.565 } },
          { name: "Zach Collins", min: 21, pts: 11, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.14, zScores: { pts: 0.146, reb: -0.213, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: 1.178, ftImpact: 0, to: 0.86 } },
          { name: "Drew Peterson", min: 7, pts: 2, reb: 3, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.939, reb: -0.213, ast: 0.262, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: -0.276, ftImpact: 0, to: 0.147 } },
          { name: "Leonard Miller", min: 20, pts: 14, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 1.13, zScores: { pts: 0.508, reb: 1.053, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.526, ftImpact: 0.509, to: 0.86 } },
          { name: "Tobe Awaka", min: 7, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.457, reb: -0.53, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 1.128, ftImpact: 0, to: 0.86 } },
          { name: "Buddy Hield", min: 20, pts: 25, reb: 4, ast: 3, stl: 3, blk: 1, to: 0, tpm: 7, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 11.09, zScores: { pts: 1.834, reb: 0.103, ast: 0.262, stl: 2.308, blk: 0.931, tpm: 3.803, fgImpact: 1.378, ftImpact: -0.391, to: 0.86 } },
          { name: "Tre Jones", min: 22, pts: 15, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 3, composite: 2.81, zScores: { pts: 0.628, reb: -0.53, ast: 1.442, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 1.278, ftImpact: 0.9, to: 0.147 } },
          { name: "Jordan Hawkins", min: 7, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: -0.336, reb: -0.53, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.226, ftImpact: 0.6, to: 0.86 } },
          { name: "Dailyn Swain", min: 8, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.939, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.276, ftImpact: 0, to: 0.86 } },
          { name: "Jaylin Sellers", min: 21, pts: 11, reb: 2, ast: 3, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 2.83, zScores: { pts: 0.146, reb: -0.53, ast: 0.262, stl: 3.319, blk: -0.527, tpm: 0.504, fgImpact: 0.2, ftImpact: -0.691, to: 0.147 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 110,
        players: [
          { name: "Giannis Antetokounmpo", min: 25, pts: 28, reb: 9, ast: 3, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 12, fga: 18, ftm: 2, fta: 2, composite: 9.47, zScores: { pts: 2.196, reb: 1.686, ast: 0.262, stl: 1.297, blk: 0.931, tpm: 0.504, fgImpact: 2.556, ftImpact: 0.6, to: -0.565 } },
          { name: "Bam Adebayo", min: 28, pts: 4, reb: 6, ast: 7, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: -0.698, reb: 0.736, ast: 1.836, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: -1.204, ftImpact: 0, to: -0.565 } },
          { name: "Klay Thompson", min: 23, pts: 14, reb: 3, ast: 1, stl: 0, blk: 3, to: 1, tpm: 3, fgm: 5, fga: 14, ftm: 1, fta: 1, composite: 3.45, zScores: { pts: 0.508, reb: -0.213, ast: -0.526, stl: -0.725, blk: 3.849, tpm: 1.164, fgImpact: -1.054, ftImpact: 0.3, to: 0.147 } },
          { name: "Davion Mitchell", min: 32, pts: 12, reb: 2, ast: 9, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 0.86, zScores: { pts: 0.266, reb: -0.53, ast: 2.623, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -0.452, ftImpact: -0.091, to: -0.565 } },
          { name: "Pelle Larsson", min: 24, pts: 11, reb: 0, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 4, ftm: 1, fta: 1, composite: 0.84, zScores: { pts: 0.146, reb: -1.162, ast: 0.655, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 1.504, ftImpact: 0.3, to: 0.147 } },
          { name: "Andrew Wiggins", min: 14, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -1.33, zScores: { pts: -0.336, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.276, ftImpact: 1.2, to: 0.86 } },
          { name: "Bobby Portis", min: 16, pts: 2, reb: 4, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: -0.09, zScores: { pts: -0.939, reb: 0.103, ast: -0.526, stl: 0.286, blk: 3.849, tpm: -0.816, fgImpact: -0.928, ftImpact: -1.981, to: 0.86 } },
          { name: "Simone Fontecchio", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.18, reb: -0.53, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.147 } },
          { name: "Myron Gardner", min: 16, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -3.16, zScores: { pts: -0.578, reb: -0.53, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 0.426, ftImpact: -0.991, to: -0.565 } },
          { name: "Nikola Jovic", min: 17, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.95, zScores: { pts: -0.698, reb: -0.53, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.156, fgImpact: -0.602, ftImpact: -0.691, to: -0.565 } },
          { name: "Nick Richards", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.52, zScores: { pts: -0.939, reb: -0.53, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: -0.978, ftImpact: 0.6, to: 0.86 } },
          { name: "Tim Hardaway Jr.", min: 10, pts: 13, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: -0.75, zScores: { pts: 0.387, reb: -0.53, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: 0.526, ftImpact: -1.381, to: 0.86 } },
          { name: "Dru Smith", min: 7, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.43, zScores: { pts: -1.18, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: -0.565 } },
          { name: "Ryan Conwell", min: 13, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.216, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.176, ftImpact: 0, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910178",
      line: "Utah Jazz 127 @ New York Knicks 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 127,
        players: [
          { name: "Lauri Markkanen", min: 40, pts: 30, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 7, fgm: 9, fga: 15, ftm: 5, fta: 6, composite: 9.44, zScores: { pts: 2.437, reb: 0.42, ast: -0.526, stl: 0.286, blk: 0.931, tpm: 3.803, fgImpact: 1.428, ftImpact: 0.509, to: 0.147 } },
          { name: "Jaren Jackson Jr.", min: 19, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: -3.73, zScores: { pts: -0.216, reb: 0.42, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.552, ftImpact: 1.2, to: -1.989 } },
          { name: "Brice Sensabaugh", min: 24, pts: 8, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: -0.216, reb: -0.53, ast: -0.919, stl: 0.286, blk: 0.931, tpm: 0.504, fgImpact: 0.476, ftImpact: 0, to: 0.147 } },
          { name: "Keyonte George", min: 37, pts: 17, reb: 6, ast: 17, stl: 3, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 16, ftm: 6, fta: 7, composite: 6.12, zScores: { pts: 0.869, reb: 0.736, ast: 5.771, stl: 2.308, blk: -0.527, tpm: -0.156, fgImpact: -1.707, ftImpact: 0.809, to: -1.989 } },
          { name: "Ace Bailey", min: 31, pts: 22, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 13, ftm: 2, fta: 2, composite: 4.83, zScores: { pts: 1.472, reb: -0.213, ast: -0.526, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: 2.08, ftImpact: 0.6, to: 0.147 } },
          { name: "Jusuf Nurkic", min: 17, pts: 6, reb: 2, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -0.44, zScores: { pts: -0.457, reb: -0.53, ast: 1.442, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.426, ftImpact: 0.6, to: 0.147 } },
          { name: "Jaxson Hayes", min: 20, pts: 11, reb: 6, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: -0.33, zScores: { pts: 0.146, reb: 0.736, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 0.15, ftImpact: 1.5, to: -1.277 } },
          { name: "Svi Mykhailiuk", min: 22, pts: 6, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.457, reb: -0.846, ast: 0.262, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -0.226, ftImpact: 0, to: 0.147 } },
          { name: "Josh Okogie", min: 17, pts: 3, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.819, reb: -0.213, ast: -0.526, stl: 2.308, blk: -0.527, tpm: -0.156, fgImpact: 0.05, ftImpact: 0, to: 0.86 } },
          { name: "Cam Thomas", min: 13, pts: 16, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 2.21, zScores: { pts: 0.749, reb: 0.103, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.576, ftImpact: 1.2, to: 0.86 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 114,
        players: [
          { name: "OG Anunoby", min: 31, pts: 12, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: -1.52, zScores: { pts: 0.266, reb: 0.103, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.452, ftImpact: -0.391, to: -0.565 } },
          { name: "Karl-Anthony Towns", min: 38, pts: 22, reb: 15, ast: 3, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 8, fga: 13, ftm: 6, fta: 6, composite: 10.8, zScores: { pts: 1.472, reb: 3.584, ast: 0.262, stl: 1.297, blk: 2.39, tpm: -0.816, fgImpact: 1.378, ftImpact: 1.8, to: -0.565 } },
          { name: "Josh Hart", min: 41, pts: 11, reb: 7, ast: 9, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: 0.146, reb: 1.053, ast: 2.623, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 0.25, ftImpact: 0, to: -1.277 } },
          { name: "Mikal Bridges", min: 40, pts: 27, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 7, fgm: 10, fga: 18, ftm: 0, fta: 0, composite: 7.46, zScores: { pts: 2.075, reb: -0.846, ast: 0.655, stl: 0.286, blk: -0.527, tpm: 3.803, fgImpact: 1.152, ftImpact: 0, to: 0.86 } },
          { name: "Jalen Brunson", min: 38, pts: 29, reb: 2, ast: 7, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 9, fga: 20, ftm: 9, fta: 9, composite: 3.68, zScores: { pts: 2.316, reb: -0.53, ast: 1.836, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -0.203, ftImpact: 2.7, to: -2.701 } },
          { name: "Pacome Dadiet", min: 17, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.939, reb: -0.846, ast: -0.526, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: -0.602, ftImpact: 0, to: 0.86 } },
          { name: "Andre Drummond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "James Wiseman", min: 8, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -3.89, zScores: { pts: -0.578, reb: -0.53, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.752, ftImpact: -0.691, to: 0.147 } },
          { name: "Jose Alvarado", min: 16, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -0.457, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.226, ftImpact: 0, to: -0.565 } },
          { name: "Tyler Kolek", min: 10, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -1.18, reb: -0.53, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910179",
      line: "Houston Rockets 124 @ Philadelphia 76ers 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOU", name: "Houston Rockets", score: 124,
        players: [
          { name: "Kevin Durant", min: 30, pts: 26, reb: 6, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 16, ftm: 7, fta: 8, composite: 4.11, zScores: { pts: 1.955, reb: 0.736, ast: 0.262, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: 0.4, ftImpact: 1.109, to: -1.277 } },
          { name: "Alperen Sengun", min: 32, pts: 27, reb: 11, ast: 7, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 10, fga: 20, ftm: 6, fta: 7, composite: 4.14, zScores: { pts: 2.075, reb: 2.318, ast: 1.836, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.5, ftImpact: 0.809, to: -1.989 } },
          { name: "Marcus Smart", min: 29, pts: 16, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 6, ftm: 2, fta: 3, composite: 4.02, zScores: { pts: 0.749, reb: 0.42, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 1.824, fgImpact: 1.554, ftImpact: -0.391, to: 0.86 } },
          { name: "Fred VanVleet", min: 24, pts: 2, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.939, reb: -0.213, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.05, ftImpact: 0, to: -0.565 } },
          { name: "Amen Thompson", min: 30, pts: 20, reb: 4, ast: 3, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 8, fga: 12, ftm: 2, fta: 4, composite: 1.35, zScores: { pts: 1.231, reb: 0.103, ast: 0.262, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: 1.704, ftImpact: -1.381, to: -1.277 } },
          { name: "Jae'Sean Tate", min: 5, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.7, zScores: { pts: -0.698, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.376, ftImpact: 0.6, to: 0.86 } },
          { name: "Tari Eason", min: 28, pts: 12, reb: 7, ast: 1, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 3.84, zScores: { pts: 0.266, reb: 1.053, ast: -0.526, stl: 1.297, blk: 0.931, tpm: 1.164, fgImpact: 0.2, ftImpact: -0.691, to: 0.147 } },
          { name: "Isaiah Crawford", min: 5, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.18, reb: -0.53, ast: -0.919, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.147 } },
          { name: "Julian Phillips", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -0.819, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.376, ftImpact: 0, to: 0.86 } },
          { name: "Steven Adams", min: 13, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 4, composite: -6.42, zScores: { pts: -0.939, reb: 0.103, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: -1.381, to: -0.565 } },
          { name: "Bogdan Bogdanovic", min: 13, pts: 3, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: -0.819, reb: -0.213, ast: 0.262, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 0.05, ftImpact: 0, to: 0.86 } },
          { name: "Quadir Copeland", min: 5, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -4.4, zScores: { pts: -0.819, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.276, ftImpact: 0.3, to: 0.147 } },
          { name: "Reed Sheppard", min: 17, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -0.819, reb: -0.53, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -1.254, ftImpact: 0, to: 0.86 } },
          { name: "Bruce Thornton", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.819, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.05, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 97,
        players: [
          { name: "Dean Wade", min: 23, pts: 6, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.457, reb: 0.42, ast: -0.132, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: -0.226, ftImpact: 0, to: 0.86 } },
          { name: "Adem Bona", min: 19, pts: 8, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 0.41, zScores: { pts: -0.216, reb: 0.42, ast: -0.919, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.852, ftImpact: -0.991, to: 0.86 } },
          { name: "Jaylen Brown", min: 31, pts: 20, reb: 5, ast: 6, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 17, ftm: 6, fta: 8, composite: 3.04, zScores: { pts: 1.231, reb: 0.42, ast: 1.442, stl: 1.297, blk: 0.931, tpm: 0.504, fgImpact: -1.331, ftImpact: -0.181, to: -1.277 } },
          { name: "Tyrese Maxey", min: 31, pts: 17, reb: 6, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 18, ftm: 5, fta: 7, composite: -1.54, zScores: { pts: 0.869, reb: 0.736, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: -1.657, ftImpact: -0.481, to: -1.277 } },
          { name: "VJ Edgecombe", min: 29, pts: 7, reb: 1, ast: 3, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 14, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -0.336, reb: -0.846, ast: 0.262, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: -2.459, ftImpact: 0, to: -1.989 } },
          { name: "Jabari Walker", min: 20, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: -0.73, zScores: { pts: -0.095, reb: -0.846, ast: -0.919, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: 1.128, ftImpact: 0.3, to: -0.565 } },
          { name: "Justin Edwards", min: 7, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.578, reb: -0.53, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.426, ftImpact: 0, to: 0.86 } },
          { name: "Dominick Barlow", min: 13, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.698, reb: -0.846, ast: -0.919, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 0.426, ftImpact: 0, to: 0.147 } },
          { name: "Tacko Fall", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.63, zScores: { pts: -0.939, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0.6, to: 0.86 } },
          { name: "Kentavious Caldwell-Pope", min: 20, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.578, reb: 0.103, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -0.226, ftImpact: 0, to: 0.86 } },
          { name: "Anfernee Simons", min: 26, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.18, zScores: { pts: 0.266, reb: -0.53, ast: -0.132, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: 0.852, ftImpact: 0.6, to: 0.86 } },
          { name: "Labaron Philon Jr.", min: 7, pts: 0, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.18, reb: -1.162, ast: -0.132, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.86 } },
          { name: "Rayan Rupert", min: 5, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.939, reb: -0.846, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 0.376, ftImpact: 0, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910180",
      line: "Toronto Raptors 104 @ Memphis Grizzlies 141 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 104,
        players: [
          { name: "RJ Barrett", min: 29, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 17, ftm: 1, fta: 1, composite: -0.49, zScores: { pts: 1.11, reb: -0.213, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.074, ftImpact: 0.3, to: -1.277 } },
          { name: "Collin Murray-Boyles", min: 25, pts: 14, reb: 6, ast: 4, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: 1.84, zScores: { pts: 0.508, reb: 0.736, ast: 0.655, stl: 2.308, blk: -0.527, tpm: -0.156, fgImpact: 1.278, ftImpact: -1.681, to: -1.277 } },
          { name: "Allen Graves", min: 29, pts: 3, reb: 8, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 5, ftm: 3, fta: 4, composite: -5.04, zScores: { pts: -0.819, reb: 1.369, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.63, ftImpact: -0.091, to: -1.277 } },
          { name: "Immanuel Quickley", min: 21, pts: 12, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 1.77, zScores: { pts: 0.266, reb: 0.103, ast: 0.655, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.15, ftImpact: 1.2, to: 0.147 } },
          { name: "Jamal Shead", min: 23, pts: 14, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 5, fta: 6, composite: 0.11, zScores: { pts: 0.508, reb: -0.53, ast: 0.655, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -0.778, ftImpact: 0.509, to: 0.147 } },
          { name: "Kyle Anderson", min: 12, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.77, zScores: { pts: -1.18, reb: -0.846, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: -0.565 } },
          { name: "Nate Bittle", min: 25, pts: 20, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 6, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.65, zScores: { pts: 1.231, reb: -0.53, ast: -0.526, stl: -0.725, blk: 0.931, tpm: 3.143, fgImpact: 1.98, ftImpact: 0, to: 0.147 } },
          { name: "Tyreke Key", min: 18, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -2.84, zScores: { pts: -0.819, reb: -0.53, ast: -0.526, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: -0.091, to: 0.147 } },
          { name: "Malachi Smith", min: 15, pts: 3, reb: 2, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.819, reb: -0.53, ast: 0.655, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: -0.928, ftImpact: 0, to: 0.86 } },
          { name: "Ja'Kobe Walter", min: 21, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -4.96, zScores: { pts: -0.578, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.928, ftImpact: 0.6, to: -0.565 } },
          { name: "Alijah Martin", min: 22, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.65, zScores: { pts: 0.146, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.526, ftImpact: -0.691, to: 0.86 } }
        ]
      },
      home: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 141,
        players: [
          { name: "Kris Murray", min: 22, pts: 6, reb: 1, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.15, zScores: { pts: -0.457, reb: -0.846, ast: -0.132, stl: 0.286, blk: 0.931, tpm: 0.504, fgImpact: 0.426, ftImpact: 0, to: -0.565 } },
          { name: "Cedric Coward", min: 25, pts: 24, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 11, ftm: 5, fta: 6, composite: 6.31, zScores: { pts: 1.713, reb: -0.213, ast: -0.132, stl: 0.286, blk: -0.527, tpm: 2.483, fgImpact: 1.328, ftImpact: 0.509, to: 0.86 } },
          { name: "Jaylen Wells", min: 27, pts: 14, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 2.46, zScores: { pts: 0.508, reb: -0.53, ast: -0.132, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: 1.228, ftImpact: -0.091, to: 0.86 } },
          { name: "Zach Edey", min: 22, pts: 9, reb: 5, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: -0.98, zScores: { pts: -0.095, reb: 0.42, ast: -0.132, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 0.802, ftImpact: -0.091, to: -1.277 } },
          { name: "Cam Spencer", min: 32, pts: 21, reb: 2, ast: 11, stl: 3, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 12, ftm: 3, fta: 3, composite: 9.17, zScores: { pts: 1.352, reb: -0.53, ast: 3.41, stl: 2.308, blk: -0.527, tpm: 1.824, fgImpact: 1.002, ftImpact: 0.9, to: -0.565 } },
          { name: "Jerami Grant", min: 20, pts: 19, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 6, ftm: 2, fta: 2, composite: 5.63, zScores: { pts: 1.11, reb: 0.103, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 2.483, fgImpact: 2.256, ftImpact: 0.6, to: 0.86 } },
          { name: "Olivier-Maxence Prosper", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Taylor Hendricks", min: 15, pts: 10, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.14, zScores: { pts: 0.025, reb: 0.103, ast: -0.919, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: 0.476, ftImpact: 0.6, to: 0.147 } },
          { name: "Cameron Boozer", min: 21, pts: 9, reb: 5, ast: 6, stl: 0, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: -2.72, zScores: { pts: -0.095, reb: 0.42, ast: 1.442, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.226, ftImpact: 0.509, to: -2.701 } },
          { name: "Isaiah Stewart", min: 12, pts: 9, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: -0.095, reb: 0.42, ast: -0.919, stl: -0.725, blk: 2.39, tpm: -0.156, fgImpact: 0.526, ftImpact: 0, to: 0.147 } },
          { name: "Scotty Pippen Jr.", min: 22, pts: 20, reb: 3, ast: 4, stl: 4, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 11, ftm: 2, fta: 3, composite: 7.47, zScores: { pts: 1.231, reb: -0.213, ast: 0.655, stl: 3.319, blk: -0.527, tpm: 0.504, fgImpact: 2.03, ftImpact: -0.391, to: 0.86 } },
          { name: "Javon Small", min: 16, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -1.18, reb: -0.53, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: 0, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910181",
      line: "Minnesota Timberwolves 104 @ Milwaukee Bucks 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 104,
        players: [
          { name: "Jaden McDaniels", min: 36, pts: 9, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 14, ftm: 1, fta: 2, composite: -2.4, zScores: { pts: -0.095, reb: 0.736, ast: -0.132, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: -1.757, ftImpact: -0.691, to: 0.147 } },
          { name: "Jonathan Kuminga", min: 37, pts: 23, reb: 8, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 9, fga: 14, ftm: 3, fta: 5, composite: 3.5, zScores: { pts: 1.593, reb: 1.369, ast: -0.132, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: 1.754, ftImpact: -1.081, to: -1.277 } },
          { name: "Rudy Gobert", min: 40, pts: 23, reb: 18, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 9, fga: 10, ftm: 5, fta: 18, composite: 0.79, zScores: { pts: 1.593, reb: 4.533, ast: 0.262, stl: 0.286, blk: 2.39, tpm: -0.816, fgImpact: 3.058, ftImpact: -11.377, to: 0.86 } },
          { name: "Ayo Dosunmu", min: 36, pts: 14, reb: 2, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 1.55, zScores: { pts: 0.508, reb: -0.53, ast: 1.442, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 0.024, ftImpact: 0, to: 0.147 } },
          { name: "LaMelo Ball", min: 31, pts: 11, reb: 5, ast: 8, stl: 0, blk: 0, to: 6, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: 0.146, reb: 0.42, ast: 2.229, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.076, ftImpact: 0, to: -3.413 } },
          { name: "Trey Lyles", min: 20, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.216, reb: -0.213, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.176, ftImpact: 0, to: 0.86 } },
          { name: "Rocco Zikarsky", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Jaylen Clark", min: 14, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.18, reb: 0.42, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.147 } },
          { name: "Bones Hyland", min: 19, pts: 16, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 14, ftm: 2, fta: 3, composite: 1.31, zScores: { pts: 0.749, reb: -0.213, ast: -0.526, stl: 1.297, blk: -0.527, tpm: 1.824, fgImpact: -1.054, ftImpact: -0.391, to: 0.147 } },
          { name: "Zyon Pullin", min: 5, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -1.18, reb: -0.53, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 96,
        players: [
          { name: "Kyle Kuzma", min: 31, pts: 23, reb: 6, ast: 4, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 10, fga: 19, ftm: 2, fta: 3, composite: 2.04, zScores: { pts: 1.593, reb: 0.736, ast: 0.655, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: 0.826, ftImpact: -0.391, to: -1.989 } },
          { name: "Pete Nance", min: 26, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -3.63, zScores: { pts: -0.698, reb: -0.213, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -1.254, ftImpact: -0.691, to: 0.147 } },
          { name: "Kel'el Ware", min: 33, pts: 19, reb: 19, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 11.48, zScores: { pts: 1.11, reb: 4.85, ast: -0.132, stl: 1.297, blk: 2.39, tpm: -0.156, fgImpact: 1.378, ftImpact: 0.6, to: 0.147 } },
          { name: "Ryan Rollins", min: 37, pts: 21, reb: 5, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 24, ftm: 1, fta: 1, composite: 1.93, zScores: { pts: 1.352, reb: 0.42, ast: 0.655, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: -1.507, ftImpact: 0.3, to: -0.565 } },
          { name: "Brayden Burries", min: 36, pts: 15, reb: 7, ast: 2, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 18, ftm: 4, fta: 6, composite: 0.93, zScores: { pts: 0.628, reb: 1.053, ast: -0.132, stl: 2.308, blk: 0.931, tpm: -0.156, fgImpact: -2.359, ftImpact: -0.781, to: -0.565 } },
          { name: "Ousmane Dieng", min: 23, pts: 0, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.18, reb: -0.846, ast: 0.655, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.147 } },
          { name: "Bogoljub Markovic", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Jericho Sims", min: 14, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -0.939, reb: -0.846, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.376, ftImpact: 0, to: 0.147 } },
          { name: "AJ Green", min: 32, pts: 12, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 10, ftm: 3, fta: 3, composite: 0.36, zScores: { pts: 0.266, reb: 0.42, ast: -0.132, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: -1.154, ftImpact: 0.9, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910182",
      line: "Oklahoma City Thunder 108 @ New Orleans Pelicans 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 108,
        players: [
          { name: "Isaiah Hartenstein", min: 32, pts: 13, reb: 11, ast: 6, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 7.08, zScores: { pts: 0.387, reb: 2.318, ast: 1.442, stl: -0.725, blk: 2.39, tpm: -0.156, fgImpact: 1.278, ftImpact: 0, to: 0.147 } },
          { name: "Kenrich Williams", min: 32, pts: 10, reb: 8, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.43, zScores: { pts: 0.025, reb: 1.369, ast: 1.049, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.126, ftImpact: 0, to: 0.86 } },
          { name: "Shai Gilgeous-Alexander", min: 35, pts: 20, reb: 4, ast: 4, stl: 0, blk: 2, to: 3, tpm: 3, fgm: 7, fga: 16, ftm: 3, fta: 3, composite: 4.14, zScores: { pts: 1.231, reb: 0.103, ast: 0.655, stl: -0.725, blk: 2.39, tpm: 1.164, fgImpact: -0.302, ftImpact: 0.9, to: -1.277 } },
          { name: "Jared McCain", min: 34, pts: 22, reb: 5, ast: 3, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 16, ftm: 0, fta: 0, composite: 5.28, zScores: { pts: 1.472, reb: 0.42, ast: 0.262, stl: 1.297, blk: -0.527, tpm: 1.824, fgImpact: 1.102, ftImpact: 0, to: -0.565 } },
          { name: "Bennett Stirtz", min: 24, pts: 10, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.35, zScores: { pts: 0.025, reb: 0.42, ast: 0.262, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.452, ftImpact: 0, to: 0.147 } },
          { name: "Aday Mara", min: 31, pts: 25, reb: 7, ast: 7, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 11, fga: 15, ftm: 3, fta: 7, composite: 8.67, zScores: { pts: 1.834, reb: 1.053, ast: 1.836, stl: 0.286, blk: 3.849, tpm: -0.816, fgImpact: 2.832, ftImpact: -3.062, to: 0.86 } },
          { name: "Micah Peavy", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Nique Clifford", min: 23, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.56, zScores: { pts: -0.457, reb: -0.53, ast: -0.526, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 0.1, ftImpact: 0.6, to: 0.86 } },
          { name: "Josh Dix", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.18, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: 0, to: 0.86 } },
          { name: "Nikola Topic", min: 13, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -0.939, reb: 0.103, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.276, ftImpact: 0, to: -1.277 } }
        ]
      },
      home: {
        abbr: "NO", name: "New Orleans Pelicans", score: 98,
        players: [
          { name: "Michael Porter Jr.", min: 28, pts: 11, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: 0.146, reb: 1.686, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -1.054, ftImpact: 0, to: 0.86 } },
          { name: "Yves Missi", min: 19, pts: 2, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -3.44, zScores: { pts: -0.939, reb: 0.736, ast: 0.655, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.304, ftImpact: -1.381, to: 0.86 } },
          { name: "Jalen Green", min: 35, pts: 19, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 21, ftm: 1, fta: 1, composite: -3.53, zScores: { pts: 1.11, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -1.231, ftImpact: 0.3, to: -1.277 } },
          { name: "Bryce McGowens", min: 23, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -3.88, zScores: { pts: -0.095, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.2, ftImpact: -0.691, to: 0.147 } },
          { name: "Jeremiah Fears", min: 39, pts: 24, reb: 5, ast: 6, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 13, ftm: 4, fta: 4, composite: 7.27, zScores: { pts: 1.713, reb: 0.42, ast: 1.442, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: 2.08, ftImpact: 1.2, to: 0.147 } },
          { name: "Herbert Jones", min: 17, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.578, reb: -0.53, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.156, fgImpact: 0.426, ftImpact: 0, to: 0.147 } },
          { name: "Saddiq Bey", min: 31, pts: 16, reb: 6, ast: 2, stl: 4, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 6.28, zScores: { pts: 0.749, reb: 0.736, ast: -0.132, stl: 3.319, blk: 0.931, tpm: 0.504, fgImpact: 0.024, ftImpact: 0, to: 0.147 } },
          { name: "Trendon Watford", min: 22, pts: 5, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 5, composite: -3.51, zScores: { pts: -0.578, reb: 0.736, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.928, ftImpact: -1.081, to: 0.147 } },
          { name: "DeAndre Jordan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Derik Queen", min: 25, pts: 7, reb: 6, ast: 3, stl: 3, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 4.79, zScores: { pts: -0.336, reb: 0.736, ast: 0.262, stl: 2.308, blk: 2.39, tpm: -0.156, fgImpact: 0.15, ftImpact: 0, to: -0.565 } }
        ]
      }
    },
      {
      id: "401910183",
      line: "Indiana Pacers 111 @ Phoenix Suns 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 111,
        players: [
          { name: "Pascal Siakam", min: 25, pts: 20, reb: 8, ast: 1, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 7, fga: 13, ftm: 5, fta: 6, composite: 1.62, zScores: { pts: 1.231, reb: 1.369, ast: -0.526, stl: 0.286, blk: 0.931, tpm: -0.156, fgImpact: 0.676, ftImpact: 0.509, to: -2.701 } },
          { name: "Jalen Slawson", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.147 } },
          { name: "Ivica Zubac", min: 27, pts: 13, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 1.68, zScores: { pts: 0.387, reb: 1.369, ast: -0.526, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 1.604, ftImpact: -0.691, to: 0.147 } },
          { name: "Andrew Nembhard", min: 27, pts: 4, reb: 5, ast: 9, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: -0.698, reb: 0.42, ast: 2.623, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: -1.204, ftImpact: 0, to: 0.86 } },
          { name: "Aaron Nesmith", min: 26, pts: 24, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 8, ftm: 7, fta: 8, composite: 6.15, zScores: { pts: 1.713, reb: -0.213, ast: -0.132, stl: 1.297, blk: -0.527, tpm: 1.164, fgImpact: 2.306, ftImpact: 1.109, to: -0.565 } },
          { name: "Larry Nance Jr.", min: 11, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -4.05, zScores: { pts: -0.698, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.05, ftImpact: 0.6, to: 0.147 } },
          { name: "Obi Toppin", min: 23, pts: 25, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 10, fga: 15, ftm: 0, fta: 0, composite: 7.01, zScores: { pts: 1.834, reb: 0.42, ast: -0.919, stl: -0.725, blk: 0.931, tpm: 2.483, fgImpact: 2.13, ftImpact: 0, to: 0.86 } },
          { name: "Jarace Walker", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.819, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.376, ftImpact: 0, to: 0.86 } },
          { name: "Jay Huff", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -0.939, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.05, ftImpact: 0, to: 0.86 } },
          { name: "T.J. McConnell", min: 21, pts: 6, reb: 4, ast: 8, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.457, reb: 0.103, ast: 2.229, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: -1.154, ftImpact: 0, to: -1.277 } },
          { name: "Kelly Oubre Jr.", min: 26, pts: 6, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 1, fta: 3, composite: -1.94, zScores: { pts: -0.457, reb: 1.053, ast: -0.919, stl: 0.286, blk: 0.931, tpm: -0.156, fgImpact: -1.856, ftImpact: -1.681, to: 0.86 } },
          { name: "Blake Wesley", min: 27, pts: 2, reb: 5, ast: 6, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.939, reb: 0.42, ast: 1.442, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.602, ftImpact: 0, to: -1.277 } },
          { name: "Johnny Furphy", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -0.939, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.05, ftImpact: 0, to: 0.86 } }
        ]
      },
      home: {
        abbr: "PHX", name: "Phoenix Suns", score: 82,
        players: [
          { name: "Miles Bridges", min: 27, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: -2.66, zScores: { pts: -0.216, reb: 0.103, ast: -0.919, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -1.204, ftImpact: 1.2, to: -0.565 } },
          { name: "Ryan Dunn", min: 21, pts: 6, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 2, composite: -2.36, zScores: { pts: -0.457, reb: 0.42, ast: -0.919, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 0.476, ftImpact: -1.981, to: 0.147 } },
          { name: "Khaman Maluach", min: 17, pts: 4, reb: 4, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 2.3, zScores: { pts: -0.698, reb: 0.103, ast: -0.919, stl: -0.725, blk: 3.849, tpm: -0.816, fgImpact: 0.05, ftImpact: 0.6, to: 0.86 } },
          { name: "Devin Booker", min: 28, pts: 26, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 20, ftm: 10, fta: 11, composite: 0.29, zScores: { pts: 1.955, reb: -0.53, ast: -0.526, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -1.607, ftImpact: 2.009, to: -1.277 } },
          { name: "Dejounte Murray", min: 17, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 6, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -6.84, zScores: { pts: -0.819, reb: -0.53, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.928, ftImpact: 0, to: -3.413 } },
          { name: "Oso Ighodaro", min: 27, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.698, reb: 0.103, ast: 0.262, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0.426, ftImpact: 0, to: 0.147 } },
          { name: "Rasheer Fleming", min: 22, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: -0.336, reb: 0.42, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 0.15, ftImpact: 0, to: 0.147 } },
          { name: "Duop Reath", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.77, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.304, ftImpact: 0, to: 0.86 } },
          { name: "Luke Kennard", min: 13, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.18, reb: -0.846, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.147 } },
          { name: "Jordan Goodwin", min: 24, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.56, zScores: { pts: -0.457, reb: -0.213, ast: -0.132, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: -0.878, ftImpact: 0, to: 0.86 } },
          { name: "Jamaree Bouyea", min: 31, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: 0.146, reb: 0.103, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -0.076, ftImpact: 0, to: 0.147 } },
          { name: "Pat Spencer", min: 9, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: -1.52, zScores: { pts: -0.336, reb: -0.846, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 0.802, ftImpact: 0.3, to: 0.147 } }
        ]
      }
    },
      {
      id: "401910184",
      line: "Denver Nuggets 132 @ Los Angeles Lakers 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 132,
        players: [
          { name: "Cameron Johnson", min: 20, pts: 11, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.24, zScores: { pts: 0.146, reb: 0.42, ast: 0.655, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: 1.554, ftImpact: 0, to: 0.86 } },
          { name: "Rui Hachimura", min: 30, pts: 12, reb: 6, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 1.49, zScores: { pts: 0.266, reb: 0.736, ast: -0.919, stl: 1.297, blk: -0.527, tpm: 0.504, fgImpact: -0.728, ftImpact: 0, to: 0.86 } },
          { name: "Nikola Jokic", min: 30, pts: 14, reb: 6, ast: 10, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 6.27, zScores: { pts: 0.508, reb: 0.736, ast: 3.017, stl: 0.286, blk: 0.931, tpm: 0.504, fgImpact: 0.25, ftImpact: 0.6, to: -0.565 } },
          { name: "Jamal Murray", min: 30, pts: 39, reb: 7, ast: 7, stl: 0, blk: 1, to: 4, tpm: 8, fgm: 12, fga: 16, ftm: 7, fta: 7, composite: 14.4, zScores: { pts: 3.522, reb: 1.053, ast: 1.836, stl: -0.725, blk: 0.931, tpm: 4.463, fgImpact: 3.208, ftImpact: 2.1, to: -1.989 } },
          { name: "Christian Braun", min: 18, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.095, reb: -0.53, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.526, ftImpact: 0, to: -1.277 } },
          { name: "Derrick Jones Jr.", min: 23, pts: 12, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 3, fta: 5, composite: 0.85, zScores: { pts: 0.266, reb: 0.103, ast: -0.526, stl: -0.725, blk: 0.931, tpm: -0.156, fgImpact: 1.178, ftImpact: -1.081, to: 0.86 } },
          { name: "Alpha Diallo", min: 5, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.819, reb: -0.846, ast: -0.526, stl: -0.725, blk: 0.931, tpm: -0.156, fgImpact: -0.276, ftImpact: 0, to: 0.86 } },
          { name: "Marvin Bagley III", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.939, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.928, ftImpact: 0, to: 0.86 } },
          { name: "DaRon Holmes II", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -0.939, reb: -0.53, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.602, ftImpact: 0, to: 0.86 } },
          { name: "Spencer Jones", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.18, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "DeMar DeRozan", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.18, reb: -0.846, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.978, ftImpact: 0, to: 0.86 } },
          { name: "Kris Dunn", min: 20, pts: 11, reb: 2, ast: 5, stl: 5, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 6.63, zScores: { pts: 0.146, reb: -0.53, ast: 1.049, stl: 4.33, blk: -0.527, tpm: 1.164, fgImpact: 0.852, ftImpact: 0, to: 0.147 } },
          { name: "Tyus Jones", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.04, zScores: { pts: -1.06, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: -0.691, to: 0.86 } },
          { name: "Julian Strawther", min: 21, pts: 15, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.6, zScores: { pts: 0.628, reb: 0.736, ast: -0.132, stl: 0.286, blk: -0.527, tpm: 1.164, fgImpact: 0.3, ftImpact: 0, to: 0.147 } },
          { name: "Ryan Nembhard", min: 5, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.38, zScores: { pts: -1.06, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: -0.691, to: 0.86 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 110,
        players: [
          { name: "Jake LaRavia", min: 18, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4, zScores: { pts: -0.698, reb: -0.213, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.928, ftImpact: -0.691, to: 0.86 } },
          { name: "Walker Kessler", min: 25, pts: 5, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 0.38, zScores: { pts: -0.578, reb: 0.103, ast: -0.919, stl: -0.725, blk: 2.39, tpm: -0.816, fgImpact: 0.752, ftImpact: -0.691, to: 0.86 } },
          { name: "Matisse Thybulle", min: 16, pts: 0, reb: 4, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -1.18, reb: 0.103, ast: -0.919, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: -0.565 } },
          { name: "Luka Doncic", min: 24, pts: 24, reb: 2, ast: 8, stl: 2, blk: 0, to: 6, tpm: 4, fgm: 7, fga: 15, ftm: 6, fta: 7, composite: 3.43, zScores: { pts: 1.713, reb: -0.53, ast: 2.229, stl: 1.297, blk: -0.527, tpm: 1.824, fgImpact: 0.024, ftImpact: 0.809, to: -3.413 } },
          { name: "Austin Reaves", min: 27, pts: 18, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 17, ftm: 3, fta: 3, composite: -0.98, zScores: { pts: 0.99, reb: -0.213, ast: 0.655, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.629, ftImpact: 0.9, to: -1.277 } },
          { name: "Kevon Looney", min: 7, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.01, zScores: { pts: -0.939, reb: -0.213, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0.6, to: 0.86 } },
          { name: "Jarred Vanderbilt", min: 11, pts: 0, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -1.18, reb: 0.736, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Sandro Mamukelashvili", min: 16, pts: 7, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 0.13, zScores: { pts: -0.336, reb: 0.736, ast: -0.919, stl: -0.725, blk: 0.931, tpm: 0.504, fgImpact: -0.226, ftImpact: -0.691, to: 0.86 } },
          { name: "Ziaire Williams", min: 18, pts: 16, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 1.27, zScores: { pts: 0.749, reb: -0.846, ast: -0.919, stl: 0.286, blk: -0.527, tpm: 0.504, fgImpact: 1.278, ftImpact: 0.6, to: 0.147 } },
          { name: "Adou Thiero", min: 16, pts: 3, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -2.42, zScores: { pts: -0.819, reb: 0.736, ast: -0.526, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.928, ftImpact: -0.691, to: 0.86 } },
          { name: "Collin Sexton", min: 13, pts: 10, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: 0.025, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: 0.2, ftImpact: 0, to: -0.565 } },
          { name: "Quentin Grimes", min: 22, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -3.46, zScores: { pts: -0.698, reb: 0.103, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.304, ftImpact: 1.2, to: -0.565 } },
          { name: "Bronny James", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Jaden Hardy", min: 6, pts: 6, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.457, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.226, ftImpact: 0, to: 0.86 } },
          { name: "Cameron Carr", min: 12, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: 0.146, reb: -0.53, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: -0.778, ftImpact: 0, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910185",
      line: "Dallas Mavericks 117 @ Sacramento Kings 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DAL", name: "Dallas Mavericks", score: 117,
        players: [
          { name: "Caleb Martin", min: 28, pts: 26, reb: 6, ast: 0, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 9, fga: 15, ftm: 4, fta: 4, composite: 6.16, zScores: { pts: 1.955, reb: 0.736, ast: -0.919, stl: 0.286, blk: 0.931, tpm: 1.824, fgImpact: 1.428, ftImpact: 1.2, to: -1.277 } },
          { name: "Daniel Gafford", min: 34, pts: 12, reb: 7, ast: 5, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: -0.69, zScores: { pts: 0.266, reb: 1.053, ast: 1.049, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 1.278, ftImpact: -0.991, to: -1.277 } },
          { name: "Morez Johnson Jr.", min: 33, pts: 14, reb: 5, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 6, ftm: 4, fta: 6, composite: 0.25, zScores: { pts: 0.508, reb: 0.42, ast: -0.132, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 1.554, ftImpact: -0.781, to: -1.277 } },
          { name: "Cooper Flagg", min: 38, pts: 39, reb: 7, ast: 15, stl: 1, blk: 1, to: 5, tpm: 2, fgm: 9, fga: 18, ftm: 19, fta: 23, composite: 10.77, zScores: { pts: 3.522, reb: 1.053, ast: 4.984, stl: 0.286, blk: 0.931, tpm: 0.504, fgImpact: 0.45, ftImpact: 1.738, to: -2.701 } },
          { name: "Zaccharie Risacher", min: 35, pts: 14, reb: 7, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: 0.508, reb: 1.053, ast: -0.919, stl: -0.725, blk: 2.39, tpm: -0.816, fgImpact: 0.024, ftImpact: 0, to: -1.277 } },
          { name: "Santi Aldama", min: 24, pts: 2, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.939, reb: 0.42, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.602, ftImpact: 0, to: 0.147 } },
          { name: "Sergio de Larrea", min: 9, pts: 1, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.02, zScores: { pts: -1.06, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: -0.691, to: 0.86 } },
          { name: "Moussa Cisse", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.45, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: -1.981, to: 0.86 } },
          { name: "Marcus Sasser", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Max Christie", min: 23, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.62, zScores: { pts: -0.095, reb: -0.53, ast: -0.919, stl: -0.725, blk: -0.527, tpm: 1.164, fgImpact: 0.15, ftImpact: 0, to: 0.86 } },
          { name: "Walter Clayton Jr.", min: 10, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.76, zScores: { pts: -1.18, reb: -1.162, ast: -0.132, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.652, ftImpact: 0, to: -0.565 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 111,
        players: [
          { name: "Domantas Sabonis", min: 36, pts: 14, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 0.97, zScores: { pts: 0.508, reb: 1.053, ast: -0.132, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: 1.278, ftImpact: 0.6, to: -1.277 } },
          { name: "De'Andre Hunter", min: 25, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -0.578, reb: -0.213, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -0.552, ftImpact: 0, to: -0.565 } },
          { name: "Precious Achiuwa", min: 42, pts: 18, reb: 7, ast: 1, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 9, fga: 16, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: 0.99, reb: 1.053, ast: -0.526, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 1.102, ftImpact: 0, to: -2.701 } },
          { name: "Zach LaVine", min: 33, pts: 25, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 9, fga: 19, ftm: 4, fta: 5, composite: 3.98, zScores: { pts: 1.834, reb: -0.53, ast: 0.262, stl: 1.297, blk: -0.527, tpm: 1.164, fgImpact: 0.124, ftImpact: 0.209, to: 0.147 } },
          { name: "Darius Acuff Jr.", min: 42, pts: 28, reb: 3, ast: 11, stl: 0, blk: 1, to: 4, tpm: 6, fgm: 10, fga: 24, ftm: 2, fta: 2, composite: 6.55, zScores: { pts: 2.196, reb: -0.213, ast: 3.41, stl: -0.725, blk: 0.931, tpm: 3.143, fgImpact: -0.805, ftImpact: 0.6, to: -1.989 } },
          { name: "Maxime Raynaud", min: 12, pts: 4, reb: 1, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.48, zScores: { pts: -0.698, reb: -0.846, ast: -0.132, stl: 0.286, blk: 0.931, tpm: -0.816, fgImpact: 0.05, ftImpact: 0.6, to: 0.147 } },
          { name: "Gabe Vincent", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.18, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: 0, ftImpact: 0, to: 0.86 } },
          { name: "Malik Monk", min: 18, pts: 9, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 0.44, zScores: { pts: -0.095, reb: -1.162, ast: 0.262, stl: 0.286, blk: -0.527, tpm: -0.156, fgImpact: -0.226, ftImpact: 1.2, to: 0.86 } },
          { name: "Daeqwon Plowden", min: 13, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.819, reb: -0.53, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: 0.376, ftImpact: 0, to: 0.86 } },
          { name: "Emanuel Sharp", min: 14, pts: 5, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 0.53, zScores: { pts: -0.578, reb: -0.846, ast: -0.919, stl: 2.308, blk: -0.527, tpm: -0.816, fgImpact: 0.752, ftImpact: 0.3, to: 0.86 } }
        ]
      }
    },
      {
      id: "401910186",
      line: "Golden State Warriors 109 @ LA Clippers 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GS", name: "Golden State Warriors", score: 109,
        players: [
          { name: "Draymond Green", min: 31, pts: 4, reb: 5, ast: 8, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.698, reb: 0.42, ast: 2.229, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.552, ftImpact: 0, to: -1.277 } },
          { name: "Gui Santos", min: 23, pts: 2, reb: 1, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.939, reb: -0.846, ast: -0.132, stl: 0.286, blk: 2.39, tpm: -0.816, fgImpact: -0.276, ftImpact: 0, to: 0.86 } },
          { name: "Yaxel Lendeborg", min: 34, pts: 9, reb: 10, ast: 8, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 2, fta: 2, composite: 1.34, zScores: { pts: -0.095, reb: 2.002, ast: 2.229, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -2.133, ftImpact: 0.6, to: 0.147 } },
          { name: "Stephen Curry", min: 31, pts: 32, reb: 10, ast: 3, stl: 2, blk: 1, to: 1, tpm: 5, fgm: 8, fga: 22, ftm: 11, fta: 11, composite: 11.54, zScores: { pts: 2.678, reb: 2.002, ast: 0.262, stl: 1.297, blk: 0.931, tpm: 2.483, fgImpact: -1.557, ftImpact: 3.3, to: 0.147 } },
          { name: "Brandin Podziemski", min: 37, pts: 24, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 9, fga: 18, ftm: 1, fta: 1, composite: 3.74, zScores: { pts: 1.713, reb: 0.42, ast: -0.526, stl: -0.725, blk: -0.527, tpm: 2.483, fgImpact: 0.45, ftImpact: 0.3, to: 0.147 } },
          { name: "Georges Niang", min: 16, pts: 5, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.45, zScores: { pts: -0.578, reb: 0.103, ast: -0.132, stl: -0.725, blk: 0.931, tpm: -0.156, fgImpact: -0.928, ftImpact: 0.6, to: -0.565 } },
          { name: "Al Horford", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.17, zScores: { pts: -1.18, reb: -0.846, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -1.304, ftImpact: 0, to: 0.147 } },
          { name: "Charles Bassey", min: 16, pts: 12, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 1.85, zScores: { pts: 0.266, reb: 0.42, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 1.228, ftImpact: 0.6, to: 0.86 } },
          { name: "Gary Payton II", min: 13, pts: 4, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.698, reb: 0.42, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.226, ftImpact: 0, to: -0.565 } },
          { name: "Brandon Williams", min: 16, pts: 17, reb: 1, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 3.08, zScores: { pts: 0.869, reb: -0.846, ast: -0.132, stl: 2.308, blk: -0.527, tpm: 0.504, fgImpact: 0.25, ftImpact: 0.509, to: 0.147 } },
          { name: "Will Richard", min: 11, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.51, zScores: { pts: -1.18, reb: -1.162, ast: -0.919, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.147 } }
        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: 114,
        players: [
          { name: "Aaron Gordon", min: 32, pts: 19, reb: 4, ast: 5, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 11, ftm: 7, fta: 8, composite: 0.56, zScores: { pts: 1.11, reb: 0.103, ast: 1.049, stl: -0.725, blk: -0.527, tpm: 0.504, fgImpact: -0.076, ftImpact: 1.109, to: -1.989 } },
          { name: "Brandon Ingram", min: 36, pts: 11, reb: 3, ast: 6, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 13, ftm: 4, fta: 4, composite: -2.95, zScores: { pts: 0.146, reb: -0.213, ast: 1.442, stl: -0.725, blk: -0.527, tpm: -0.156, fgImpact: -2.133, ftImpact: 1.2, to: -1.989 } },
          { name: "Baba Miller", min: 27, pts: 11, reb: 6, ast: 3, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 6, composite: 3.24, zScores: { pts: 0.146, reb: 0.736, ast: 0.262, stl: 0.286, blk: 2.39, tpm: -0.156, fgImpact: -0.502, ftImpact: -0.781, to: 0.86 } },
          { name: "Yanic Konan Niederhauser", min: 15, pts: 8, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.216, reb: 0.42, ast: -0.919, stl: -0.725, blk: 0.931, tpm: -0.816, fgImpact: 1.178, ftImpact: 0, to: 0.86 } },
          { name: "Darius Garland", min: 8, pts: 2, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: -0.939, reb: -1.162, ast: -0.132, stl: 1.297, blk: -0.527, tpm: -0.816, fgImpact: 0.05, ftImpact: 0, to: 0.86 } },
          { name: "Brook Lopez", min: 22, pts: 18, reb: 7, ast: 3, stl: 0, blk: 1, to: 0, tpm: 5, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 7.76, zScores: { pts: 0.99, reb: 1.053, ast: 0.262, stl: -0.725, blk: 0.931, tpm: 2.483, fgImpact: 1.604, ftImpact: 0.3, to: 0.86 } },
          { name: "Max Strus", min: 37, pts: 18, reb: 12, ast: 4, stl: 2, blk: 0, to: 3, tpm: 4, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 5.95, zScores: { pts: 0.99, reb: 2.635, ast: 0.655, stl: 1.297, blk: -0.527, tpm: 1.824, fgImpact: 0.35, ftImpact: 0, to: -1.277 } },
          { name: "Jalen Pickett", min: 17, pts: 6, reb: 0, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.457, reb: -1.162, ast: 1.049, stl: 0.286, blk: -0.527, tpm: -0.816, fgImpact: -0.502, ftImpact: 0, to: 0.147 } },
          { name: "Kobe Sanders", min: 26, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: 0.749, reb: 0.103, ast: -0.919, stl: 0.286, blk: -0.527, tpm: 1.824, fgImpact: 0.3, ftImpact: 0, to: 0.147 } },
          { name: "Cam Christie", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.18, reb: -1.162, ast: -0.526, stl: -0.725, blk: -0.527, tpm: -0.816, fgImpact: -0.326, ftImpact: 0, to: 0.86 } },
          { name: "Gradey Dick", min: 13, pts: 5, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.62, zScores: { pts: -0.578, reb: -0.213, ast: 0.262, stl: 1.297, blk: -0.527, tpm: -0.156, fgImpact: -0.928, ftImpact: 0.6, to: 0.86 } }
        ]
      }
    }
    ]
  },
    "2026-12-25": {
    games: [
      {
      id: "401909097",
      line: "San Antonio Spurs 93 @ New York Knicks 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SA", name: "San Antonio Spurs", score: 93,
        players: [
          { name: "Julian Champagnie", min: 35, pts: 7, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 0.12, zScores: { pts: -0.285, reb: 0.317, ast: -0.07, stl: 0.201, blk: 0.686, tpm: 0.745, fgImpact: -0.148, ftImpact: -0.893, to: -0.433 } },
          { name: "Victor Wembanyama", min: 35, pts: 41, reb: 13, ast: 0, stl: 2, blk: 2, to: 4, tpm: 2, fgm: 10, fga: 24, ftm: 19, fta: 22, composite: 10.86, zScores: { pts: 3.568, reb: 2.805, ast: -0.906, stl: 1.235, blk: 1.955, tpm: 0.745, fgImpact: -0.426, ftImpact: 3.659, to: -1.772 } },
          { name: "Devin Vassell", min: 37, pts: 15, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 16, ftm: 2, fta: 2, composite: 2.48, zScores: { pts: 0.622, reb: 0.939, ast: -0.488, stl: 0.201, blk: -0.584, tpm: 1.555, fgImpact: -1.462, ftImpact: 0.792, to: 0.907 } },
          { name: "Stephon Castle", min: 35, pts: 4, reb: 3, ast: 7, stl: 2, blk: 1, to: 5, tpm: 1, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -2.18, zScores: { pts: -0.625, reb: -0.306, ast: 2.018, stl: 1.235, blk: 0.686, tpm: -0.065, fgImpact: -1.792, ftImpact: -0.893, to: -2.442 } },
          { name: "Dylan Harper", min: 35, pts: 4, reb: 3, ast: 9, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 13, ftm: 0, fta: 2, composite: -6.7, zScores: { pts: -0.625, reb: -0.306, ast: 2.853, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -2.646, ftImpact: -2.578, to: -1.103 } },
          { name: "Tobias Harris", min: 22, pts: 8, reb: 8, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 4.54, zScores: { pts: -0.171, reb: 1.25, ast: -0.488, stl: 0.201, blk: 1.955, tpm: -0.065, fgImpact: 0.559, ftImpact: 0.396, to: 0.907 } },
          { name: "Carter Bryant", min: 16, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.511, reb: 0.006, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.772, ftImpact: 0, to: 0.907 } },
          { name: "Luke Kornet", min: 13, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: -0.625, reb: -0.306, ast: -0.906, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: 0.789, ftImpact: 0, to: 0.907 } },
          { name: "Ja'Kobi Gillespie", min: 11, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.511, reb: -1.239, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.23, ftImpact: 0.792, to: 0.907 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 91,
        players: [
          { name: "OG Anunoby", min: 36, pts: 8, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: -0.171, reb: 0.628, ast: 0.347, stl: 0.201, blk: 0.686, tpm: -0.874, fgImpact: -0.92, ftImpact: 0, to: -0.433 } },
          { name: "Karl-Anthony Towns", min: 35, pts: 15, reb: 11, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 4.76, zScores: { pts: 0.622, reb: 2.183, ast: -0.07, stl: 1.235, blk: -0.584, tpm: -0.065, fgImpact: 1.201, ftImpact: 0, to: 0.237 } },
          { name: "Josh Hart", min: 33, pts: 17, reb: 10, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 2.16, zScores: { pts: 0.848, reb: 1.872, ast: 0.347, stl: 0.201, blk: -0.584, tpm: 1.555, fgImpact: 0.806, ftImpact: -1.786, to: -1.103 } },
          { name: "Mikal Bridges", min: 38, pts: 0, reb: 6, ast: 5, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 0, fga: 9, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -1.078, reb: 0.628, ast: 1.183, stl: 0.201, blk: 1.955, tpm: -0.874, fgImpact: -2.811, ftImpact: 0, to: -1.103 } },
          { name: "Jalen Brunson", min: 38, pts: 32, reb: 7, ast: 5, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 10, fga: 23, ftm: 11, fta: 13, composite: 3.75, zScores: { pts: 2.548, reb: 0.939, ast: 1.183, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.114, ftImpact: 1.779, to: -1.103 } },
          { name: "Pacome Dadiet", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.625, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.477, ftImpact: 0, to: 0.907 } },
          { name: "James Wiseman", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.851, reb: -0.617, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.082, ftImpact: 0, to: 0.907 } },
          { name: "Jordan Clarkson", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.625, reb: -0.617, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.165, ftImpact: 0, to: 0.237 } },
          { name: "Jose Alvarado", min: 24, pts: 9, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.69, zScores: { pts: -0.058, reb: -0.306, ast: -0.488, stl: 2.269, blk: -0.584, tpm: -0.065, fgImpact: 0.017, ftImpact: 0, to: 0.907 } },
          { name: "Tyler Kolek", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.55, zScores: { pts: -1.078, reb: -0.928, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0, ftImpact: 0, to: 0.237 } }
        ]
      }
    },
      {
      id: "401909098",
      line: "Miami Heat 85 @ Boston Celtics 131 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIA", name: "Miami Heat", score: 85,
        players: [
          { name: "Giannis Antetokounmpo", min: 28, pts: 21, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 15, ftm: 5, fta: 6, composite: 3.54, zScores: { pts: 1.302, reb: 0.939, ast: -0.488, stl: -0.833, blk: 0.686, tpm: 0.745, fgImpact: 0.264, ftImpact: 0.691, to: 0.237 } },
          { name: "Bam Adebayo", min: 22, pts: 10, reb: 7, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 10, ftm: 4, fta: 6, composite: -4.1, zScores: { pts: 0.055, reb: 0.939, ast: -0.07, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -1.002, ftImpact: -0.994, to: -1.772 } },
          { name: "Klay Thompson", min: 19, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -0.851, reb: -0.617, ast: -0.07, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -1.479, ftImpact: 0, to: -1.103 } },
          { name: "Davion Mitchell", min: 20, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.99, zScores: { pts: -0.625, reb: -0.306, ast: -0.07, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.855, ftImpact: -0.893, to: 0.237 } },
          { name: "Pelle Larsson", min: 18, pts: 4, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.625, reb: -0.928, ast: -0.906, stl: 0.201, blk: 0.686, tpm: -0.874, fgImpact: -0.148, ftImpact: 0, to: 0.907 } },
          { name: "Andrew Wiggins", min: 27, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: -3.1, zScores: { pts: -0.058, reb: -0.306, ast: -0.906, stl: 0.201, blk: -0.584, tpm: -0.065, fgImpact: 0.954, ftImpact: -2.578, to: 0.237 } },
          { name: "Bobby Portis", min: 20, pts: 8, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.59, zScores: { pts: -0.171, reb: -0.617, ast: -0.07, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: -1.002, ftImpact: 0, to: 0.907 } },
          { name: "Simone Fontecchio", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -1.078, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.312, ftImpact: 0, to: 0.907 } },
          { name: "Myron Gardner", min: 8, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.398, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: 0.745, fgImpact: 0.477, ftImpact: 0, to: -0.433 } },
          { name: "Nikola Jovic", min: 18, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.5, zScores: { pts: -0.511, reb: -1.239, ast: -0.07, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.23, ftImpact: 0.792, to: 0.237 } },
          { name: "Nick Richards", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.078, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0, ftImpact: 0, to: 0.237 } },
          { name: "Tim Hardaway Jr.", min: 10, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.398, reb: -1.239, ast: -0.906, stl: -0.833, blk: -0.584, tpm: 0.745, fgImpact: -0.148, ftImpact: 0, to: 0.907 } },
          { name: "Dru Smith", min: 24, pts: 7, reb: 4, ast: 4, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 4, fta: 4, composite: 1.97, zScores: { pts: -0.285, reb: 0.006, ast: 0.765, stl: 1.235, blk: 0.686, tpm: -0.065, fgImpact: -0.855, ftImpact: 1.584, to: -1.103 } },
          { name: "Ryan Conwell", min: 18, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -0.738, reb: -0.617, ast: 0.765, stl: 0.201, blk: -0.584, tpm: -0.065, fgImpact: -1.479, ftImpact: 0, to: -0.433 } }
        ]
      },
      home: {
        abbr: "BOS", name: "Boston Celtics", score: 131,
        players: [
          { name: "Paul George", min: 25, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.398, reb: -0.306, ast: -0.07, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: -1.709, ftImpact: 0, to: -0.433 } },
          { name: "Jayson Tatum", min: 30, pts: 30, reb: 4, ast: 9, stl: 4, blk: 2, to: 3, tpm: 5, fgm: 12, fga: 22, ftm: 1, fta: 2, composite: 13.23, zScores: { pts: 2.321, reb: 0.006, ast: 2.853, stl: 3.303, blk: 1.955, tpm: 3.175, fgImpact: 1.612, ftImpact: -0.893, to: -1.103 } },
          { name: "Neemias Queta", min: 28, pts: 15, reb: 9, ast: 3, stl: 0, blk: 3, to: 3, tpm: 1, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 6.6, zScores: { pts: 0.622, reb: 1.561, ast: 0.347, stl: -0.833, blk: 3.225, tpm: -0.065, fgImpact: 2.056, ftImpact: 0.792, to: -1.103 } },
          { name: "Derrick White", min: 23, pts: 20, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 8, fga: 12, ftm: 2, fta: 3, composite: 4.66, zScores: { pts: 1.188, reb: 0.628, ast: -0.07, stl: -0.833, blk: 0.686, tpm: 0.745, fgImpact: 1.908, ftImpact: -0.497, to: 0.907 } },
          { name: "Jordan Walsh", min: 19, pts: 10, reb: 7, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 1.19, zScores: { pts: 0.055, reb: 0.939, ast: -0.488, stl: 0.201, blk: 0.686, tpm: 0.745, fgImpact: -0.065, ftImpact: -1.786, to: 0.907 } },
          { name: "Sam Hauser", min: 15, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.738, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 0.082, ftImpact: 0, to: 0.237 } },
          { name: "Dillon Mitchell", min: 7, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -1.078, reb: -0.306, ast: -0.906, stl: 1.235, blk: -0.584, tpm: -0.874, fgImpact: 0, ftImpact: 0, to: 0.907 } },
          { name: "Chris Cenac Jr.", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.59, zScores: { pts: -0.851, reb: -0.617, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0.792, to: 0.907 } },
          { name: "Luka Garza", min: 7, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -0.32, zScores: { pts: 0.055, reb: 0.317, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 1.266, ftImpact: -0.893, to: 0.907 } },
          { name: "Mitchell Robinson", min: 14, pts: 0, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -1.078, reb: 0.628, ast: -0.488, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.907 } },
          { name: "Mike Conley", min: 7, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.078, reb: -0.928, ast: -0.07, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.312, ftImpact: 0, to: 0.907 } },
          { name: "Payton Pritchard", min: 27, pts: 19, reb: 2, ast: 6, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 3.31, zScores: { pts: 1.075, reb: -0.617, ast: 1.6, stl: -0.833, blk: -0.584, tpm: 1.555, fgImpact: 2.22, ftImpact: 0, to: -1.103 } },
          { name: "Ron Harper Jr.", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.078, reb: -0.928, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.907 } },
          { name: "Baylor Scheierman", min: 16, pts: 13, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.08, zScores: { pts: 0.395, reb: 0.006, ast: -0.488, stl: -0.833, blk: -0.584, tpm: 1.555, fgImpact: 0.329, ftImpact: 0.792, to: 0.907 } },
          { name: "Hugo Gonzalez", min: 12, pts: 3, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.738, reb: -1.239, ast: -0.906, stl: -0.833, blk: 0.686, tpm: -0.065, fgImpact: -0.23, ftImpact: 0, to: 0.907 } }
        ]
      }
    },
      {
      id: "401909099",
      line: "Philadelphia 76ers 126 @ Los Angeles Lakers 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: 126,
        players: [
          { name: "LeBron James", min: 32, pts: 24, reb: 12, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 14, ftm: 6, fta: 7, composite: 7.37, zScores: { pts: 1.642, reb: 2.494, ast: 1.6, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 1.283, ftImpact: 1.088, to: -1.103 } },
          { name: "Adem Bona", min: 17, pts: 4, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -1.81, zScores: { pts: -0.625, reb: -0.617, ast: -0.488, stl: 2.269, blk: -0.584, tpm: -0.874, fgImpact: 0.165, ftImpact: -1.289, to: 0.237 } },
          { name: "Jaylen Brown", min: 26, pts: 12, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 11, ftm: 4, fta: 5, composite: -1.68, zScores: { pts: 0.282, reb: -0.306, ast: 0.347, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -0.608, ftImpact: 0.295, to: -0.433 } },
          { name: "Tyrese Maxey", min: 37, pts: 29, reb: 4, ast: 4, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 11, fga: 23, ftm: 5, fta: 6, composite: 7.4, zScores: { pts: 2.208, reb: 0.006, ast: 0.765, stl: 0.201, blk: 1.955, tpm: 0.745, fgImpact: 0.593, ftImpact: 0.691, to: 0.237 } },
          { name: "VJ Edgecombe", min: 31, pts: 21, reb: 6, ast: 4, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 8, fga: 12, ftm: 4, fta: 5, composite: 7.66, zScores: { pts: 1.302, reb: 0.628, ast: 0.765, stl: 1.235, blk: 0.686, tpm: -0.065, fgImpact: 1.908, ftImpact: 0.295, to: 0.907 } },
          { name: "Dean Wade", min: 22, pts: 5, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.34, zScores: { pts: -0.511, reb: 0.006, ast: 0.347, stl: -0.833, blk: 0.686, tpm: -0.065, fgImpact: 0.477, ftImpact: 0, to: 0.237 } },
          { name: "Jabari Walker", min: 5, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.078, reb: -0.306, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.312, ftImpact: 0, to: 0.907 } },
          { name: "Justin Edwards", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.95, zScores: { pts: -1.078, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.312, ftImpact: 0, to: -0.433 } },
          { name: "Dominick Barlow", min: 23, pts: 10, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.84, zScores: { pts: 0.055, reb: 0.006, ast: -0.906, stl: 0.201, blk: 0.686, tpm: -0.874, fgImpact: 0.642, ftImpact: 0.792, to: 0.237 } },
          { name: "Tacko Fall", min: 4, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: -0.398, reb: -0.306, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.789, ftImpact: 0.792, to: 0.907 } },
          { name: "Kentavious Caldwell-Pope", min: 17, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.398, reb: -0.306, ast: -0.906, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: -0.46, ftImpact: 0, to: 0.237 } },
          { name: "Anfernee Simons", min: 18, pts: 9, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.38, zScores: { pts: -0.058, reb: -0.928, ast: 0.765, stl: -0.833, blk: -0.584, tpm: 1.555, fgImpact: 0.559, ftImpact: 0, to: 0.907 } },
          { name: "Labaron Philon Jr.", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.078, reb: -1.239, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.907 } }
        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: 104,
        players: [
          { name: "Jake LaRavia", min: 28, pts: 5, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -1.22, zScores: { pts: -0.511, reb: 0.317, ast: -0.488, stl: 1.235, blk: -0.584, tpm: -0.065, fgImpact: -1.479, ftImpact: 0.792, to: -0.433 } },
          { name: "Walker Kessler", min: 28, pts: 7, reb: 15, ast: 1, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: 3.07, zScores: { pts: -0.285, reb: 3.427, ast: -0.488, stl: -0.833, blk: 4.495, tpm: -0.874, fgImpact: 0.247, ftImpact: -2.182, to: -0.433 } },
          { name: "Matisse Thybulle", min: 27, pts: 13, reb: 2, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.62, zScores: { pts: 0.395, reb: -0.617, ast: -0.906, stl: 1.235, blk: 0.686, tpm: 1.555, fgImpact: 1.036, ftImpact: 0, to: 0.237 } },
          { name: "Austin Reaves", min: 34, pts: 25, reb: 7, ast: 6, stl: 0, blk: 0, to: 6, tpm: 1, fgm: 7, fga: 18, ftm: 10, fta: 12, composite: 0.41, zScores: { pts: 1.755, reb: 0.939, ast: 1.6, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.673, ftImpact: 1.383, to: -3.112 } },
          { name: "Quentin Grimes", min: 32, pts: 18, reb: 2, ast: 5, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 13, ftm: 3, fta: 6, composite: -1.93, zScores: { pts: 0.962, reb: -0.617, ast: 1.183, stl: -0.833, blk: -0.584, tpm: 1.555, fgImpact: 0.182, ftImpact: -2.679, to: -1.103 } },
          { name: "Jarred Vanderbilt", min: 14, pts: 2, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.851, reb: 0.628, ast: -0.906, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -0.23, ftImpact: 0, to: 0.907 } },
          { name: "Sandro Mamukelashvili", min: 13, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.285, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 0.872, ftImpact: 0, to: 0.237 } },
          { name: "Ziaire Williams", min: 19, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -0.625, reb: -0.617, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -1.085, ftImpact: 0, to: 0.907 } },
          { name: "Adou Thiero", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -4.59, zScores: { pts: -1.078, reb: -0.928, ast: -0.906, stl: 0.201, blk: 1.955, tpm: -0.874, fgImpact: -0.625, ftImpact: -2.578, to: 0.237 } },
          { name: "Collin Sexton", min: 20, pts: 14, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 3, composite: 1.23, zScores: { pts: 0.508, reb: 0.006, ast: 1.183, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 0.099, ftImpact: -0.497, to: -0.433 } },
          { name: "Bronny James", min: 6, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.285, reb: -0.928, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 1.184, ftImpact: 0, to: 0.907 } },
          { name: "Jaden Hardy", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.078, reb: -1.239, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.312, ftImpact: 0, to: 0.907 } },
          { name: "Cameron Carr", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3.8, zScores: { pts: -0.851, reb: -0.928, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.937, ftImpact: 0.792, to: 0.907 } }
        ]
      }
    },
      {
      id: "401909100",
      line: "Oklahoma City Thunder 114 @ Minnesota Timberwolves 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 114,
        players: [
          { name: "Isaiah Hartenstein", min: 32, pts: 8, reb: 9, ast: 2, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 4.88, zScores: { pts: -0.171, reb: 1.561, ast: -0.07, stl: 2.269, blk: 0.686, tpm: 0.745, fgImpact: -0.378, ftImpact: 0, to: 0.237 } },
          { name: "Alex Caruso", min: 30, pts: 7, reb: 2, ast: 5, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 3, fta: 3, composite: -3.01, zScores: { pts: -0.285, reb: -0.617, ast: 1.183, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -1.085, ftImpact: 1.188, to: -1.103 } },
          { name: "Kenrich Williams", min: 28, pts: 2, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.851, reb: 0.628, ast: 0.347, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -1.167, ftImpact: 0, to: 0.237 } },
          { name: "Shai Gilgeous-Alexander", min: 38, pts: 38, reb: 4, ast: 7, stl: 3, blk: 3, to: 5, tpm: 2, fgm: 15, fga: 23, ftm: 6, fta: 6, composite: 14.85, zScores: { pts: 3.228, reb: 0.006, ast: 2.018, stl: 2.269, blk: 3.225, tpm: 0.745, fgImpact: 3.421, ftImpact: 2.377, to: -2.442 } },
          { name: "Jared McCain", min: 34, pts: 31, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 11, fga: 20, ftm: 4, fta: 4, composite: 8.41, zScores: { pts: 2.435, reb: 0.317, ast: -0.488, stl: 0.201, blk: -0.584, tpm: 3.175, fgImpact: 1.53, ftImpact: 1.584, to: 0.237 } },
          { name: "Aday Mara", min: 25, pts: 13, reb: 10, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 2.55, zScores: { pts: 0.395, reb: 1.872, ast: -0.906, stl: 0.201, blk: 0.686, tpm: -0.874, fgImpact: 1.036, ftImpact: -0.101, to: 0.237 } },
          { name: "Micah Peavy", min: 16, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.54, zScores: { pts: -0.285, reb: -0.617, ast: -0.488, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 0.477, ftImpact: -0.893, to: 0.907 } },
          { name: "Nique Clifford", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.078, reb: -0.928, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.907 } },
          { name: "Nikola Topic", min: 12, pts: 6, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.72, zScores: { pts: -0.398, reb: -0.617, ast: 0.765, stl: 1.235, blk: -0.584, tpm: -0.874, fgImpact: 0.165, ftImpact: 0.792, to: 0.237 } },
          { name: "Bennett Stirtz", min: 18, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -0.851, reb: -0.928, ast: -0.07, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -1.479, ftImpact: 0, to: 0.237 } }
        ]
      },
      home: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 107,
        players: [
          { name: "Jaden McDaniels", min: 36, pts: 22, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 19, ftm: 0, fta: 0, composite: 3.81, zScores: { pts: 1.415, reb: 0.317, ast: 0.347, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 1.136, ftImpact: 0, to: 0.237 } },
          { name: "Rudy Gobert", min: 33, pts: 10, reb: 13, ast: 5, stl: 0, blk: 0, to: 6, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: -2.42, zScores: { pts: 0.055, reb: 2.805, ast: 1.183, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: -0.065, ftImpact: -0.994, to: -3.112 } },
          { name: "Ayo Dosunmu", min: 35, pts: 18, reb: 7, ast: 4, stl: 0, blk: 2, to: 4, tpm: 3, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: 3.57, zScores: { pts: 0.962, reb: 0.939, ast: 0.765, stl: -0.833, blk: 1.955, tpm: 1.555, fgImpact: 0.889, ftImpact: -0.893, to: -1.772 } },
          { name: "Jaylen Clark", min: 16, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.738, reb: -0.617, ast: -0.07, stl: 0.201, blk: -0.584, tpm: -0.065, fgImpact: -1.167, ftImpact: 0, to: 0.907 } },
          { name: "LaMelo Ball", min: 35, pts: 21, reb: 6, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 19, ftm: 4, fta: 4, composite: 4.4, zScores: { pts: 1.302, reb: 0.628, ast: 0.765, stl: 1.235, blk: -0.584, tpm: 1.555, fgImpact: -0.985, ftImpact: 1.584, to: -1.103 } },
          { name: "Trey Lyles", min: 27, pts: 9, reb: 6, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.67, zScores: { pts: -0.058, reb: 0.628, ast: 0.347, stl: -0.833, blk: 0.686, tpm: -0.065, fgImpact: -0.065, ftImpact: 0.792, to: 0.237 } },
          { name: "Johni Broome", min: 10, pts: 2, reb: 4, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.04, zScores: { pts: -0.851, reb: 0.006, ast: -0.07, stl: -0.833, blk: 1.955, tpm: -0.874, fgImpact: 0.395, ftImpact: 0, to: 0.237 } },
          { name: "Donte DiVincenzo", min: 24, pts: 13, reb: 0, ast: 3, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 1.8, zScores: { pts: 0.395, reb: -1.239, ast: 0.347, stl: 0.201, blk: 0.686, tpm: 2.365, fgImpact: -0.295, ftImpact: -0.893, to: 0.237 } },
          { name: "Zyon Pullin", min: 24, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -1.68, zScores: { pts: -0.058, reb: -0.928, ast: -0.488, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 0.247, ftImpact: 0.792, to: 0.237 } }
        ]
      }
    },
      {
      id: "401909101",
      line: "Denver Nuggets 116 @ Golden State Warriors 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DEN", name: "Denver Nuggets", score: 116,
        players: [
          { name: "Cameron Johnson", min: 32, pts: 15, reb: 5, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 4.56, zScores: { pts: 0.622, reb: 0.317, ast: -0.07, stl: 1.235, blk: 0.686, tpm: -0.065, fgImpact: 0.806, ftImpact: 0.792, to: 0.237 } },
          { name: "Derrick Jones Jr.", min: 33, pts: 10, reb: 8, ast: 0, stl: 3, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 3, fta: 5, composite: 2.09, zScores: { pts: 0.055, reb: 1.25, ast: -0.906, stl: 2.269, blk: 1.955, tpm: -0.065, fgImpact: -1.315, ftImpact: -1.39, to: 0.237 } },
          { name: "Nikola Jokic", min: 36, pts: 22, reb: 14, ast: 14, stl: 3, blk: 1, to: 5, tpm: 0, fgm: 8, fga: 13, ftm: 6, fta: 9, composite: 9.22, zScores: { pts: 1.415, reb: 3.116, ast: 4.942, stl: 2.269, blk: 0.686, tpm: -0.874, fgImpact: 1.596, ftImpact: -1.491, to: -2.442 } },
          { name: "Jamal Murray", min: 37, pts: 27, reb: 3, ast: 7, stl: 2, blk: 1, to: 1, tpm: 5, fgm: 9, fga: 24, ftm: 4, fta: 5, composite: 8.19, zScores: { pts: 1.982, reb: -0.306, ast: 2.018, stl: 1.235, blk: 0.686, tpm: 3.175, fgImpact: -1.133, ftImpact: 0.295, to: 0.237 } },
          { name: "Christian Braun", min: 30, pts: 13, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: 0.395, reb: -0.306, ast: -0.906, stl: 0.201, blk: -0.584, tpm: -0.065, fgImpact: 1.119, ftImpact: 0, to: -0.433 } },
          { name: "Marvin Bagley III", min: 12, pts: 6, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: -0.398, reb: -0.306, ast: -0.488, stl: -0.833, blk: 0.686, tpm: -0.874, fgImpact: 0.872, ftImpact: 0, to: 0.907 } },
          { name: "Bryce Hopkins", min: 9, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.625, reb: 0.317, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.789, ftImpact: 0, to: 0.237 } },
          { name: "Kris Dunn", min: 26, pts: 0, reb: 1, ast: 3, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.2, zScores: { pts: -1.078, reb: -0.928, ast: 0.347, stl: 3.303, blk: -0.584, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.237 } },
          { name: "Julian Strawther", min: 25, pts: 19, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 3, fta: 3, composite: 2.71, zScores: { pts: 1.075, reb: -0.306, ast: -0.07, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 0.889, ftImpact: 1.188, to: -0.433 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 108,
        players: [
          { name: "Draymond Green", min: 20, pts: 3, reb: 2, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 1, composite: -4.99, zScores: { pts: -0.738, reb: -0.617, ast: -0.07, stl: -0.833, blk: 0.686, tpm: -0.874, fgImpact: -1.167, ftImpact: 0.396, to: -1.772 } },
          { name: "Gui Santos", min: 30, pts: 17, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 12, ftm: 2, fta: 4, composite: 0.66, zScores: { pts: 0.848, reb: 0.628, ast: 0.347, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: 1.201, ftImpact: -1.786, to: 0.907 } },
          { name: "Yaxel Lendeborg", min: 36, pts: 15, reb: 7, ast: 8, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 2.14, zScores: { pts: 0.622, reb: 0.939, ast: 2.436, stl: 0.201, blk: -0.584, tpm: -0.065, fgImpact: 0.806, ftImpact: -1.786, to: -0.433 } },
          { name: "Stephen Curry", min: 30, pts: 23, reb: 3, ast: 2, stl: 0, blk: 1, to: 6, tpm: 4, fgm: 6, fga: 13, ftm: 7, fta: 7, composite: 3.21, zScores: { pts: 1.528, reb: -0.306, ast: -0.07, stl: -0.833, blk: 0.686, tpm: 2.365, fgImpact: 0.182, ftImpact: 2.773, to: -3.112 } },
          { name: "Brandin Podziemski", min: 34, pts: 16, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 4.51, zScores: { pts: 0.735, reb: 0.317, ast: 0.347, stl: 1.235, blk: -0.584, tpm: 1.555, fgImpact: 0.099, ftImpact: -0.101, to: 0.907 } },
          { name: "Georges Niang", min: 12, pts: 7, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.285, reb: -1.239, ast: -0.07, stl: -0.833, blk: -0.584, tpm: -0.065, fgImpact: -0.065, ftImpact: 0, to: -0.433 } },
          { name: "Al Horford", min: 24, pts: 12, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.47, zScores: { pts: 0.282, reb: 0.939, ast: -0.07, stl: 0.201, blk: -0.584, tpm: 0.745, fgImpact: 0.724, ftImpact: 0, to: 0.237 } },
          { name: "Charles Bassey", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -0.851, reb: -0.617, ast: -0.906, stl: -0.833, blk: -0.584, tpm: -0.874, fgImpact: 0.082, ftImpact: 0, to: 0.237 } },
          { name: "Gary Payton II", min: 14, pts: 4, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.625, reb: 0.317, ast: -0.488, stl: 1.235, blk: -0.584, tpm: -0.874, fgImpact: -0.46, ftImpact: 0, to: -0.433 } },
          { name: "Brandon Williams", min: 20, pts: 9, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: -0.53, zScores: { pts: -0.058, reb: 0.006, ast: 0.347, stl: 0.201, blk: -0.584, tpm: -0.874, fgImpact: -0.378, ftImpact: -0.101, to: 0.907 } },
          { name: "Will Richard", min: 14, pts: 0, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -1.078, reb: -0.617, ast: -0.07, stl: 0.201, blk: 0.686, tpm: -0.874, fgImpact: -0.625, ftImpact: 0, to: 0.907 } }
        ]
      }
    }
    ]
  },
    "2026-12-26": {
    games: [
      {
      id: "401910187",
      line: "Portland Trail Blazers 113 @ Washington Wizards 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 113,
        players: [
          { name: "Toumani Camara", min: 35, pts: 16, reb: 7, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 17, ftm: 0, fta: 1, composite: 1.6, zScores: { pts: 0.679, reb: 0.9, ast: -0.119, stl: 1.21, blk: -0.613, tpm: 0.753, fgImpact: -0.508, ftImpact: -0.92, to: 0.22 } },
          { name: "Deni Avdija", min: 34, pts: 9, reb: 6, ast: 4, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 11, ftm: 3, fta: 5, composite: -1.41, zScores: { pts: -0.15, reb: 0.595, ast: 0.65, stl: 1.21, blk: 0.665, tpm: -0.789, fgImpact: -1.347, ftImpact: -1.043, to: -1.198 } },
          { name: "Donovan Clingan", min: 24, pts: 22, reb: 14, ast: 1, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 11, fga: 18, ftm: 0, fta: 0, composite: 10.63, zScores: { pts: 1.39, reb: 3.033, ast: -0.504, stl: 0.225, blk: 4.5, tpm: -0.789, fgImpact: 1.853, ftImpact: 0, to: 0.928 } },
          { name: "Ja Morant", min: 36, pts: 35, reb: 8, ast: 9, stl: 0, blk: 0, to: 6, tpm: 3, fgm: 12, fga: 26, ftm: 8, fta: 9, composite: 4.83, zScores: { pts: 2.929, reb: 1.205, ast: 2.575, stl: -0.761, blk: -0.613, tpm: 1.523, fgImpact: 0.086, ftImpact: 1.205, to: -3.323 } },
          { name: "Jayson Kent", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.861, reb: -0.928, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: -0.246, ftImpact: 0, to: 0.928 } },
          { name: "Robert Williams III", min: 17, pts: 6, reb: 10, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -0.506, reb: 1.814, ast: -0.504, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 1.086, ftImpact: 0, to: 0.22 } },
          { name: "Yang Hansen", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.216, reb: -1.233, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0, ftImpact: 0, to: 0.928 } },
          { name: "Jrue Holiday", min: 29, pts: 13, reb: 4, ast: 4, stl: 5, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 5, composite: 4.66, zScores: { pts: 0.323, reb: -0.014, ast: 0.65, stl: 4.166, blk: -0.613, tpm: 0.753, fgImpact: -0.739, ftImpact: 1.328, to: -1.198 } },
          { name: "Gary Trent Jr.", min: 11, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -1.216, reb: -0.624, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -2.129, ftImpact: 0, to: 0.928 } },
          { name: "Scoot Henderson", min: 25, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 11, ftm: 3, fta: 4, composite: -3.62, zScores: { pts: -0.15, reb: -0.319, ast: -0.889, stl: 0.225, blk: -0.613, tpm: 0.753, fgImpact: -2.013, ftImpact: -0.123, to: -0.489 } },
          { name: "Sidy Cissoko", min: 12, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.216, reb: -0.624, ast: -0.504, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.608, ftImpact: 0, to: 0.22 } }
        ]
      },
      home: {
        abbr: "WSH", name: "Washington Wizards", score: 123,
        players: [
          { name: "AJ Dybantsa", min: 34, pts: 25, reb: 3, ast: 5, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 9, ftm: 15, fta: 16, composite: 6.58, zScores: { pts: 1.745, reb: -0.319, ast: 1.035, stl: 1.21, blk: 1.943, tpm: -0.789, fgImpact: 0.593, ftImpact: 3.064, to: -1.906 } },
          { name: "Alex Sarr", min: 32, pts: 24, reb: 10, ast: 0, stl: 4, blk: 4, to: 1, tpm: 4, fgm: 10, fga: 18, ftm: 0, fta: 3, composite: 11.17, zScores: { pts: 1.626, reb: 1.814, ast: -0.889, stl: 3.181, blk: 4.5, tpm: 2.294, fgImpact: 1.186, ftImpact: -2.76, to: 0.22 } },
          { name: "Trae Young", min: 34, pts: 13, reb: 5, ast: 10, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 8, ftm: 6, fta: 6, composite: 5.38, zScores: { pts: 0.323, reb: 0.29, ast: 2.959, stl: 3.181, blk: -0.613, tpm: -0.018, fgImpact: -0.435, ftImpact: 1.594, to: -1.906 } },
          { name: "Bilal Coulibaly", min: 19, pts: 0, reb: 1, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.216, reb: -0.928, ast: 0.65, stl: 0.225, blk: 0.665, tpm: -0.789, fgImpact: -1.521, ftImpact: 0, to: -0.489 } },
          { name: "Will Riley", min: 42, pts: 24, reb: 9, ast: 2, stl: 2, blk: 2, to: 4, tpm: 4, fgm: 9, fga: 16, ftm: 2, fta: 2, composite: 8.22, zScores: { pts: 1.626, reb: 1.509, ast: -0.119, stl: 1.21, blk: 1.943, tpm: 2.294, fgImpact: 1.129, ftImpact: 0.531, to: -1.906 } },
          { name: "Felix Okpara", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0, to: 0.928 } },
          { name: "John Ukomadu", min: 17, pts: 7, reb: 6, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 1.3, zScores: { pts: -0.387, reb: 0.595, ast: -0.504, stl: 0.225, blk: 1.943, tpm: -0.789, fgImpact: 0.116, ftImpact: -0.123, to: 0.22 } },
          { name: "Deandre Ayton", min: 15, pts: 8, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.269, reb: 0.29, ast: -0.119, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 1.448, ftImpact: 0, to: 0.22 } },
          { name: "Bub Carrington", min: 23, pts: 9, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: -0.15, reb: -0.624, ast: 1.035, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: -0.435, ftImpact: 0, to: 0.928 } },
          { name: "Tre Johnson", min: 23, pts: 13, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.323, reb: -0.624, ast: -0.119, stl: -0.761, blk: -0.613, tpm: 1.523, fgImpact: -0.015, ftImpact: 0, to: 0.22 } }
        ]
      }
    },
      {
      id: "401910188",
      line: "Charlotte Hornets 111 @ Atlanta Hawks 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHA", name: "Charlotte Hornets", score: 111,
        players: [
          { name: "Brandon Miller", min: 36, pts: 19, reb: 5, ast: 7, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 15, ftm: 3, fta: 3, composite: 2.21, zScores: { pts: 1.034, reb: 0.29, ast: 1.805, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: 0.101, ftImpact: 0.797, to: -1.198 } },
          { name: "Naz Reid", min: 34, pts: 31, reb: 10, ast: 3, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 12, fga: 18, ftm: 4, fta: 7, composite: 5.29, zScores: { pts: 2.456, reb: 1.814, ast: 0.266, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: 2.519, ftImpact: -1.697, to: -1.198 } },
          { name: "Ryan Kalkbrenner", min: 26, pts: 3, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: -0.861, reb: 0.29, ast: 0.65, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: 0.362, ftImpact: 0, to: -0.489 } },
          { name: "Dennis Schroder", min: 33, pts: 20, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 12, ftm: 3, fta: 3, composite: 3.03, zScores: { pts: 1.153, reb: -0.624, ast: 1.035, stl: -0.761, blk: -0.613, tpm: 1.523, fgImpact: 1.013, ftImpact: 0.797, to: -0.489 } },
          { name: "Christian Anderson", min: 26, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.506, reb: -0.928, ast: -0.504, stl: 0.225, blk: -0.613, tpm: 0.753, fgImpact: -0.797, ftImpact: 0, to: 0.22 } },
          { name: "Royce O'Neale", min: 14, pts: 8, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.269, reb: -1.233, ast: -0.504, stl: 0.225, blk: -0.613, tpm: 0.753, fgImpact: 0.478, ftImpact: 0, to: 0.928 } },
          { name: "Grant Williams", min: 24, pts: 3, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -0.861, reb: -0.319, ast: -0.504, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: -1.767, ftImpact: 0, to: -0.489 } },
          { name: "Tidjane Salaun", min: 12, pts: 0, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -1.216, reb: -0.014, ast: -0.119, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -1.521, ftImpact: 0, to: 0.928 } },
          { name: "Hannes Steinbach", min: 16, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -0.82, zScores: { pts: -0.506, reb: 0.29, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 0.42, ftImpact: 0.531, to: 0.22 } },
          { name: "Sion James", min: 20, pts: 15, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 3.81, zScores: { pts: 0.56, reb: -0.624, ast: -0.504, stl: 1.21, blk: -0.613, tpm: 1.523, fgImpact: 1.506, ftImpact: 0.531, to: 0.22 } }
        ]
      },
      home: {
        abbr: "ATL", name: "Atlanta Hawks", score: 107,
        players: [
          { name: "Onyeka Okongwu", min: 33, pts: 29, reb: 8, ast: 3, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 11, fga: 16, ftm: 4, fta: 4, composite: 7.44, zScores: { pts: 2.219, reb: 1.205, ast: 0.266, stl: -0.761, blk: 0.665, tpm: 1.523, fgImpact: 2.461, ftImpact: 1.062, to: -1.198 } },
          { name: "Nickeil Alexander-Walker", min: 31, pts: 12, reb: 4, ast: 4, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 15, ftm: 3, fta: 4, composite: 2.88, zScores: { pts: 0.205, reb: -0.014, ast: 0.65, stl: 1.21, blk: 1.943, tpm: -0.018, fgImpact: -1.898, ftImpact: -0.123, to: 0.928 } },
          { name: "Luguentz Dort", min: 33, pts: 19, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 3.63, zScores: { pts: 1.034, reb: -0.624, ast: -0.889, stl: 0.225, blk: -0.613, tpm: 2.294, fgImpact: 1.013, ftImpact: 0.266, to: 0.928 } },
          { name: "Dyson Daniels", min: 35, pts: 22, reb: 14, ast: 4, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 10, fga: 16, ftm: 0, fta: 0, composite: 9.42, zScores: { pts: 1.39, reb: 3.033, ast: 0.65, stl: 2.196, blk: -0.613, tpm: 0.753, fgImpact: 1.795, ftImpact: 0, to: 0.22 } },
          { name: "Kingston Flemings", min: 35, pts: 12, reb: 1, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: 0.205, reb: -0.928, ast: 2.19, stl: 1.21, blk: -0.613, tpm: -0.789, fgImpact: 0.651, ftImpact: 0, to: -0.489 } },
          { name: "Dorian Finney-Smith", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0, to: 0.928 } },
          { name: "Corey Kispert", min: 18, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -5.63, zScores: { pts: -1.216, reb: -0.624, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -2.433, ftImpact: 0, to: 0.928 } },
          { name: "Zuby Ejiofor", min: 20, pts: 6, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.506, reb: -0.319, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.131, ftImpact: 0, to: 0.928 } },
          { name: "Jock Landale", min: 15, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -2.3, zScores: { pts: -0.624, reb: -0.319, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.116, ftImpact: 0.266, to: 0.928 } },
          { name: "RayJ Dennis", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.92, zScores: { pts: -0.979, reb: -0.624, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.55, ftImpact: 0, to: -0.489 } }
        ]
      }
    },
      {
      id: "401910189",
      line: "Indiana Pacers 118 @ Utah Jazz 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 118,
        players: [
          { name: "Pascal Siakam", min: 34, pts: 20, reb: 5, ast: 8, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 16, ftm: 6, fta: 6, composite: 3.11, zScores: { pts: 1.153, reb: 0.29, ast: 2.19, stl: -0.761, blk: 0.665, tpm: 0.753, fgImpact: -0.87, ftImpact: 1.594, to: -1.906 } },
          { name: "Ivica Zubac", min: 34, pts: 14, reb: 14, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 4, composite: 0.93, zScores: { pts: 0.442, reb: 3.033, ast: -0.119, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: 1.259, ftImpact: -1.308, to: -1.198 } },
          { name: "Kelly Oubre Jr.", min: 30, pts: 18, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 4.31, zScores: { pts: 0.916, reb: 1.205, ast: -0.889, stl: 0.225, blk: -0.613, tpm: 0.753, fgImpact: 0.897, ftImpact: 1.594, to: 0.22 } },
          { name: "Andrew Nembhard", min: 31, pts: 10, reb: 4, ast: 6, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 16, ftm: 1, fta: 2, composite: -0.68, zScores: { pts: -0.032, reb: -0.014, ast: 1.42, stl: 1.21, blk: -0.613, tpm: -0.018, fgImpact: -2.202, ftImpact: -0.654, to: 0.22 } },
          { name: "Aaron Nesmith", min: 34, pts: 18, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 6, ftm: 6, fta: 7, composite: 1.49, zScores: { pts: 0.916, reb: -0.928, ast: 0.266, stl: -0.761, blk: -0.613, tpm: 2.294, fgImpact: 0.84, ftImpact: 0.674, to: -1.198 } },
          { name: "Larry Nance Jr.", min: 12, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.624, reb: -0.319, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: 0.42, ftImpact: 0, to: 0.22 } },
          { name: "Obi Toppin", min: 17, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -3.48, zScores: { pts: -0.506, reb: -0.624, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.55, ftImpact: -0.123, to: 0.22 } },
          { name: "Jalen Slawson", min: 7, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.861, reb: -0.319, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: 0.058, ftImpact: 0, to: 0.928 } },
          { name: "T.J. McConnell", min: 17, pts: 10, reb: 3, ast: 4, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 1.62, zScores: { pts: -0.032, reb: -0.319, ast: 0.65, stl: 0.225, blk: 0.665, tpm: -0.789, fgImpact: 0.289, ftImpact: 0, to: 0.928 } },
          { name: "Blake Wesley", min: 14, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.34, zScores: { pts: -0.624, reb: -1.233, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: 0.058, ftImpact: 0.531, to: 0.928 } },
          { name: "Johnny Furphy", min: 12, pts: 9, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: -1.46, zScores: { pts: -0.15, reb: 0.29, ast: -0.889, stl: 1.21, blk: -0.613, tpm: -0.789, fgImpact: 0.84, ftImpact: -1.574, to: 0.22 } }
        ]
      },
      home: {
        abbr: "UTAH", name: "Utah Jazz", score: 114,
        players: [
          { name: "Lauri Markkanen", min: 37, pts: 19, reb: 8, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 6, fta: 6, composite: 5.36, zScores: { pts: 1.034, reb: 1.205, ast: -0.119, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: 0.289, ftImpact: 1.594, to: 0.22 } },
          { name: "Jaren Jackson Jr.", min: 22, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 5, composite: -0.4, zScores: { pts: 0.56, reb: -0.014, ast: -0.504, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: 0.289, ftImpact: -1.043, to: 0.928 } },
          { name: "Brice Sensabaugh", min: 21, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.387, reb: -0.928, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: 0.782, ftImpact: 0, to: 0.22 } },
          { name: "Keyonte George", min: 35, pts: 17, reb: 3, ast: 8, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 16, ftm: 3, fta: 3, composite: 0.07, zScores: { pts: 0.797, reb: -0.319, ast: 2.19, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: -0.87, ftImpact: 0.797, to: -1.906 } },
          { name: "Ace Bailey", min: 33, pts: 13, reb: 9, ast: 2, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.323, reb: 1.509, ast: -0.119, stl: 0.225, blk: 0.665, tpm: -0.018, fgImpact: -1.174, ftImpact: 0, to: -0.489 } },
          { name: "Jaxson Hayes", min: 26, pts: 12, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 2.07, zScores: { pts: 0.205, reb: 0.595, ast: -0.504, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 1.202, ftImpact: 0.531, to: 0.928 } },
          { name: "Svi Mykhailiuk", min: 21, pts: 6, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.506, reb: -1.233, ast: -0.889, stl: -0.761, blk: 0.665, tpm: 0.753, fgImpact: -0.797, ftImpact: 0, to: 0.22 } },
          { name: "Josh Okogie", min: 15, pts: 3, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.861, reb: 0.29, ast: -0.504, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: -0.855, ftImpact: 0, to: 0.928 } },
          { name: "Cam Thomas", min: 24, pts: 18, reb: 2, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 14, ftm: 2, fta: 4, composite: 0.02, zScores: { pts: 0.916, reb: -0.624, ast: 1.035, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: 0.405, ftImpact: -1.308, to: 0.22 } },
          { name: "Isaiah Collier", min: 6, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.743, reb: -0.928, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.42, ftImpact: 0, to: 0.928 } }
        ]
      }
    },
      {
      id: "401910190",
      line: "New Orleans Pelicans 110 @ Brooklyn Nets 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NO", name: "New Orleans Pelicans", score: 110,
        players: [
          { name: "Michael Porter Jr.", min: 32, pts: 19, reb: 9, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 17, ftm: 8, fta: 8, composite: 2.91, zScores: { pts: 1.034, reb: 1.509, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: -1.84, ftImpact: 2.125, to: 0.22 } },
          { name: "Zion Williamson", min: 39, pts: 29, reb: 4, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 12, fga: 23, ftm: 4, fta: 7, composite: 3.94, zScores: { pts: 2.219, reb: -0.014, ast: 0.65, stl: 2.196, blk: -0.613, tpm: -0.018, fgImpact: 0.998, ftImpact: -1.697, to: 0.22 } },
          { name: "DeAndre Jordan", min: 17, pts: 2, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -3, zScores: { pts: -0.979, reb: 0.9, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: 0.058, ftImpact: -1.84, to: 0.928 } },
          { name: "Jalen Green", min: 19, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: -2.28, zScores: { pts: 0.087, reb: -0.928, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.435, ftImpact: 1.062, to: 0.22 } },
          { name: "Jeremiah Fears", min: 32, pts: 15, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 7, fta: 8, composite: -0.18, zScores: { pts: 0.56, reb: 0.29, ast: 0.65, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.681, ftImpact: 0.939, to: 0.22 } },
          { name: "Herbert Jones", min: 19, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -5.52, zScores: { pts: -0.861, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.058, ftImpact: -0.654, to: 0.22 } },
          { name: "Saddiq Bey", min: 25, pts: 17, reb: 8, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 5, composite: 5.78, zScores: { pts: 0.797, reb: 1.205, ast: -0.119, stl: 1.21, blk: -0.613, tpm: 0.753, fgImpact: 0.289, ftImpact: 1.328, to: 0.928 } },
          { name: "Trendon Watford", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.28, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0, ftImpact: 0, to: 0.22 } },
          { name: "Derik Queen", min: 15, pts: 8, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 6, composite: -2.8, zScores: { pts: -0.269, reb: 0.29, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.724, ftImpact: -0.777, to: -0.489 } },
          { name: "Yves Missi", min: 17, pts: 6, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -0.506, reb: 0.595, ast: -0.889, stl: -0.761, blk: 1.943, tpm: -0.789, fgImpact: 0.782, ftImpact: 0, to: 0.22 } },
          { name: "Bryce McGowens", min: 18, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.216, reb: -0.624, ast: -0.889, stl: 0.225, blk: 0.665, tpm: -0.789, fgImpact: -0.912, ftImpact: 0, to: -1.198 } }
        ]
      },
      home: {
        abbr: "BKN", name: "Brooklyn Nets", score: 113,
        players: [
          { name: "Julius Randle", min: 39, pts: 33, reb: 9, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 12, fga: 24, ftm: 6, fta: 7, composite: 6.48, zScores: { pts: 2.693, reb: 1.509, ast: 0.266, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: 0.694, ftImpact: 0.674, to: -0.489 } },
          { name: "Trey Murphy III", min: 35, pts: 27, reb: 5, ast: 3, stl: 1, blk: 2, to: 3, tpm: 4, fgm: 8, fga: 12, ftm: 7, fta: 7, composite: 9.34, zScores: { pts: 1.982, reb: 0.29, ast: 0.266, stl: 0.225, blk: 1.943, tpm: 2.294, fgImpact: 1.679, ftImpact: 1.859, to: -1.198 } },
          { name: "Danny Wolf", min: 29, pts: 0, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -1.216, reb: -0.014, ast: -0.119, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -1.521, ftImpact: 0, to: 0.928 } },
          { name: "Day'Ron Sharpe", min: 29, pts: 6, reb: 8, ast: 5, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.43, zScores: { pts: -0.506, reb: 1.205, ast: 1.035, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 0.116, ftImpact: 0.531, to: 0.928 } },
          { name: "Mikel Brown Jr.", min: 31, pts: 23, reb: 6, ast: 4, stl: 1, blk: 0, to: 4, tpm: 5, fgm: 7, fga: 16, ftm: 4, fta: 5, composite: 3.46, zScores: { pts: 1.508, reb: 0.595, ast: 0.65, stl: 0.225, blk: -0.613, tpm: 3.065, fgImpact: -0.204, ftImpact: 0.143, to: -1.906 } },
          { name: "Grant Nelson", min: 15, pts: 1, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.84, zScores: { pts: -1.098, reb: 0.595, ast: -0.119, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.608, ftImpact: -0.654, to: 0.22 } },
          { name: "Noah Clowney", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.18, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.608, ftImpact: 0, to: 0.928 } },
          { name: "Joshua Jefferson", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.861, reb: -0.928, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: 0.058, ftImpact: 0, to: 0.928 } },
          { name: "Tyler Bilodeau", min: 23, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -1.45, zScores: { pts: -0.15, reb: 0.29, ast: -0.504, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: -0.739, ftImpact: -0.654, to: 0.928 } },
          { name: "Moritz Wagner", min: 4, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.216, reb: -0.928, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0, ftImpact: 0, to: 0.22 } },
          { name: "Jordan Poole", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.82, zScores: { pts: -0.979, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0.531, to: 0.22 } },
          { name: "Egor Demin", min: 17, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 6, fta: 6, composite: -2.64, zScores: { pts: -0.15, reb: -1.233, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.855, ftImpact: 1.594, to: -0.489 } }
        ]
      }
    },
      {
      id: "401910191",
      line: "Toronto Raptors 84 @ Orlando Magic 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOR", name: "Toronto Raptors", score: 84,
        players: [
          { name: "RJ Barrett", min: 38, pts: 28, reb: 9, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 12, fga: 21, ftm: 3, fta: 6, composite: 2.41, zScores: { pts: 2.1, reb: 1.509, ast: 1.035, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: 1.606, ftImpact: -1.963, to: -0.489 } },
          { name: "Collin Murray-Boyles", min: 27, pts: 12, reb: 9, ast: 2, stl: 4, blk: 2, to: 3, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 6.67, zScores: { pts: 0.205, reb: 1.509, ast: -0.119, stl: 3.181, blk: 1.943, tpm: -0.018, fgImpact: 0.897, ftImpact: 0.266, to: -1.198 } },
          { name: "Jakob Poeltl", min: 24, pts: 5, reb: 9, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -1.71, zScores: { pts: -0.624, reb: 1.509, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -1.101, ftImpact: -0.654, to: 0.928 } },
          { name: "Immanuel Quickley", min: 35, pts: 17, reb: 5, ast: 6, stl: 4, blk: 0, to: 5, tpm: 0, fgm: 7, fga: 22, ftm: 3, fta: 4, composite: -0.48, zScores: { pts: 0.797, reb: 0.29, ast: 1.42, stl: 3.181, blk: -0.613, tpm: -0.789, fgImpact: -2.028, ftImpact: -0.123, to: -2.615 } },
          { name: "Ja'Kobe Walter", min: 37, pts: 5, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 4, composite: -5.16, zScores: { pts: -0.624, reb: -0.928, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: -2.375, ftImpact: -1.308, to: 0.22 } },
          { name: "Allen Graves", min: 29, pts: 9, reb: 7, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: -0.15, reb: 0.9, ast: -0.889, stl: 1.21, blk: -0.613, tpm: -0.018, fgImpact: -0.377, ftImpact: 0, to: -0.489 } },
          { name: "Nate Bittle", min: 7, pts: 4, reb: 2, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: -0.743, reb: -0.624, ast: -0.889, stl: 0.225, blk: 1.943, tpm: -0.789, fgImpact: 0.42, ftImpact: 0, to: 0.928 } },
          { name: "Malachi Smith", min: 11, pts: 4, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.743, reb: -1.233, ast: -0.504, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: 0.116, ftImpact: 0, to: 0.928 } },
          { name: "Jamal Shead", min: 17, pts: 0, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.216, reb: -0.624, ast: 0.65, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.912, ftImpact: 0, to: -1.198 } },
          { name: "Alijah Martin", min: 15, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.216, reb: -0.928, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0, to: 0.928 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 94,
        players: [
          { name: "Tristan da Silva", min: 35, pts: 17, reb: 3, ast: 0, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: -0.61, zScores: { pts: 0.797, reb: -0.319, ast: -0.889, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: 0.043, ftImpact: 0.531, to: -1.906 } },
          { name: "Nikola Vucevic", min: 28, pts: 7, reb: 12, ast: 4, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.36, zScores: { pts: -0.387, reb: 2.423, ast: 0.65, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: -0.435, ftImpact: 0, to: 0.22 } },
          { name: "Wendell Carter Jr.", min: 36, pts: 7, reb: 12, ast: 4, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 3.23, zScores: { pts: -0.387, reb: 2.423, ast: 0.65, stl: -0.761, blk: 1.943, tpm: -0.018, fgImpact: -0.131, ftImpact: 0, to: -0.489 } },
          { name: "Desmond Bane", min: 38, pts: 29, reb: 2, ast: 6, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 9, fga: 16, ftm: 8, fta: 8, composite: 7.21, zScores: { pts: 2.219, reb: -0.624, ast: 1.42, stl: -0.761, blk: 0.665, tpm: 1.523, fgImpact: 1.129, ftImpact: 2.125, to: -0.489 } },
          { name: "Jalen Suggs", min: 33, pts: 8, reb: 7, ast: 3, stl: 4, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 15, ftm: 3, fta: 3, composite: -1.6, zScores: { pts: -0.269, reb: 0.9, ast: 0.266, stl: 3.181, blk: -0.613, tpm: -0.018, fgImpact: -3.23, ftImpact: 0.797, to: -2.615 } },
          { name: "Jamal Cain", min: 11, pts: 5, reb: 5, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.67, zScores: { pts: -0.624, reb: 0.29, ast: -0.504, stl: -0.761, blk: 1.943, tpm: -0.018, fgImpact: 0.42, ftImpact: 0, to: 0.928 } },
          { name: "Jevon Carter", min: 17, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -1.216, reb: -0.928, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.912, ftImpact: 0, to: 0.928 } },
          { name: "Kevin Porter Jr.", min: 5, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.861, reb: -0.624, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: 0.362, ftImpact: 0, to: -1.198 } },
          { name: "Anthony Black", min: 37, pts: 18, reb: 7, ast: 6, stl: 3, blk: 2, to: 7, tpm: 1, fgm: 6, fga: 17, ftm: 5, fta: 7, composite: 1.64, zScores: { pts: 0.916, reb: 0.9, ast: 1.42, stl: 2.196, blk: 1.943, tpm: -0.018, fgImpact: -1.174, ftImpact: -0.512, to: -4.032 } }
        ]
      }
    },
      {
      id: "401910192",
      line: "Detroit Pistons 115 @ Chicago Bulls 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DET", name: "Detroit Pistons", score: 115,
        players: [
          { name: "Duncan Robinson", min: 31, pts: 16, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 2.44, zScores: { pts: 0.679, reb: -0.624, ast: -0.119, stl: 0.225, blk: -0.613, tpm: 2.294, fgImpact: -0.681, ftImpact: 1.062, to: 0.22 } },
          { name: "John Collins", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0, to: 0.928 } },
          { name: "Isaiah Joe", min: 32, pts: 28, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 7, fgm: 10, fga: 17, ftm: 1, fta: 1, composite: 7.33, zScores: { pts: 2.1, reb: -1.233, ast: 0.266, stl: 0.225, blk: -0.613, tpm: 4.606, fgImpact: 1.491, ftImpact: 0.266, to: 0.22 } },
          { name: "Ausar Thompson", min: 24, pts: 12, reb: 3, ast: 5, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 3.76, zScores: { pts: 0.205, reb: -0.319, ast: 1.035, stl: 1.21, blk: 0.665, tpm: -0.789, fgImpact: 0.289, ftImpact: 0.531, to: 0.928 } },
          { name: "Daniss Jenkins", min: 37, pts: 9, reb: 4, ast: 13, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 3, fta: 3, composite: 2.44, zScores: { pts: -0.15, reb: -0.014, ast: 4.114, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -1.347, ftImpact: 0.797, to: 0.22 } },
          { name: "Paul Reed", min: 21, pts: 8, reb: 5, ast: 3, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 4, composite: 2.57, zScores: { pts: -0.269, reb: 0.29, ast: 0.266, stl: 1.21, blk: 0.665, tpm: -0.789, fgImpact: -0.797, ftImpact: 1.062, to: 0.928 } },
          { name: "Tolu Smith", min: 24, pts: 8, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 6, composite: -3.96, zScores: { pts: -0.269, reb: 1.509, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.782, ftImpact: -3.148, to: 0.22 } },
          { name: "Ronald Holland II", min: 23, pts: 16, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 1, fta: 4, composite: 3.48, zScores: { pts: 0.679, reb: 1.205, ast: -0.504, stl: 0.225, blk: 1.943, tpm: -0.018, fgImpact: 2.23, ftImpact: -2.494, to: 0.22 } },
          { name: "Javonte Green", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -2.92, zScores: { pts: -0.861, reb: -1.233, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -0.246, ftImpact: 0.266, to: 0.928 } },
          { name: "Kevin Huerter", min: 29, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.387, reb: -0.928, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: -1.043, ftImpact: 0, to: 0.22 } },
          { name: "Ebuka Okorie", min: 13, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.269, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 1.144, ftImpact: 0, to: 0.928 } }
        ]
      },
      home: {
        abbr: "CHI", name: "Chicago Bulls", score: 106,
        players: [
          { name: "Isaac Okoro", min: 27, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.861, reb: -0.928, ast: -0.504, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: 0.058, ftImpact: 0, to: 0.928 } },
          { name: "Matas Buzelis", min: 27, pts: 15, reb: 8, ast: 6, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 5, fga: 7, ftm: 4, fta: 5, composite: 2.79, zScores: { pts: 0.56, reb: 1.205, ast: 1.42, stl: 0.225, blk: 0.665, tpm: -0.018, fgImpact: 1.202, ftImpact: 0.143, to: -2.615 } },
          { name: "Nic Claxton", min: 35, pts: 18, reb: 15, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 7, ftm: 4, fta: 10, composite: -0.12, zScores: { pts: 0.916, reb: 3.338, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 2.534, ftImpact: -4.457, to: 0.22 } },
          { name: "Norman Powell", min: 31, pts: 21, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 9, fga: 17, ftm: 2, fta: 3, composite: 0.98, zScores: { pts: 1.271, reb: -0.928, ast: -0.889, stl: 0.225, blk: 0.665, tpm: -0.018, fgImpact: 0.824, ftImpact: -0.389, to: 0.22 } },
          { name: "Josh Giddey", min: 32, pts: 11, reb: 7, ast: 9, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 4, composite: -3.32, zScores: { pts: 0.087, reb: 0.9, ast: 2.575, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.319, ftImpact: -2.494, to: -1.906 } },
          { name: "Zach Collins", min: 12, pts: 0, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.216, reb: 0.29, ast: 0.266, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.608, ftImpact: 0, to: 0.22 } },
          { name: "Caleb Wilson", min: 22, pts: 8, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 6, composite: -2.66, zScores: { pts: -0.269, reb: -0.014, ast: -0.119, stl: -0.761, blk: 1.943, tpm: -0.789, fgImpact: -0.435, ftImpact: -3.148, to: 0.928 } },
          { name: "Noa Essengue", min: 12, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -3.1, zScores: { pts: -0.387, reb: -0.624, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.478, ftImpact: 0.266, to: 0.22 } },
          { name: "Buddy Hield", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.269, reb: -0.928, ast: -0.504, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: -1.043, ftImpact: 0, to: 0.22 } },
          { name: "Tre Jones", min: 24, pts: 15, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 5, composite: 1.88, zScores: { pts: 0.56, reb: 0.29, ast: 0.65, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.289, ftImpact: 1.328, to: 0.928 } }
        ]
      }
    },
      {
      id: "401910193",
      line: "Phoenix Suns 109 @ Dallas Mavericks 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PHX", name: "Phoenix Suns", score: 109,
        players: [
          { name: "Miles Bridges", min: 38, pts: 16, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 3.62, zScores: { pts: 0.679, reb: 0.29, ast: 0.65, stl: 0.225, blk: -0.613, tpm: 0.753, fgImpact: 0.709, ftImpact: 0, to: 0.928 } },
          { name: "Ryan Dunn", min: 23, pts: 7, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.35, zScores: { pts: -0.387, reb: 0.29, ast: -0.119, stl: 0.225, blk: 0.665, tpm: -0.018, fgImpact: 0.478, ftImpact: 0, to: 0.22 } },
          { name: "Khaman Maluach", min: 18, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 0.65, zScores: { pts: -0.032, reb: 0.595, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -0.131, ftImpact: 1.062, to: 0.928 } },
          { name: "Devin Booker", min: 38, pts: 31, reb: 5, ast: 4, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 11, fga: 19, ftm: 5, fta: 8, composite: 6.21, zScores: { pts: 2.456, reb: 0.29, ast: 0.65, stl: 0.225, blk: 0.665, tpm: 2.294, fgImpact: 1.548, ftImpact: -1.432, to: -0.489 } },
          { name: "Dejounte Murray", min: 22, pts: 9, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.15, reb: -1.233, ast: -0.504, stl: 1.21, blk: -0.613, tpm: -0.018, fgImpact: -0.681, ftImpact: 0, to: -0.489 } },
          { name: "Oso Ighodaro", min: 29, pts: 4, reb: 1, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -3.92, zScores: { pts: -0.743, reb: -0.928, ast: -0.119, stl: 2.196, blk: -0.613, tpm: -0.789, fgImpact: 0.116, ftImpact: -1.84, to: -1.198 } },
          { name: "Rasheer Fleming", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.98, zScores: { pts: -1.216, reb: -0.928, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0, ftImpact: 0, to: 0.22 } },
          { name: "Luke Kennard", min: 15, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5.29, zScores: { pts: -0.979, reb: -0.624, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.855, ftImpact: 0, to: 0.22 } },
          { name: "Jordan Goodwin", min: 26, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 2.6, zScores: { pts: 0.679, reb: -0.319, ast: -0.119, stl: 0.225, blk: -0.613, tpm: 1.523, fgImpact: 0.955, ftImpact: -0.654, to: 0.928 } },
          { name: "Collin Gillespie", min: 27, pts: 14, reb: 3, ast: 5, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 4.24, zScores: { pts: 0.442, reb: -0.319, ast: 1.035, stl: 0.225, blk: 0.665, tpm: 2.294, fgImpact: -0.319, ftImpact: 0, to: 0.22 } }
        ]
      },
      home: {
        abbr: "DAL", name: "Dallas Mavericks", score: 117,
        players: [
          { name: "Caleb Martin", min: 34, pts: 13, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: 2.78, zScores: { pts: 0.323, reb: -0.014, ast: 0.266, stl: -0.761, blk: 0.665, tpm: 0.753, fgImpact: 0.535, ftImpact: 0.797, to: 0.22 } },
          { name: "Daniel Gafford", min: 34, pts: 11, reb: 7, ast: 0, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 0.69, zScores: { pts: 0.087, reb: 0.9, ast: -0.889, stl: 0.225, blk: 1.943, tpm: -0.789, fgImpact: 0.535, ftImpact: -0.123, to: -1.198 } },
          { name: "Morez Johnson Jr.", min: 30, pts: 8, reb: 10, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -0.269, reb: 1.814, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.535, ftImpact: 0, to: 0.22 } },
          { name: "Cooper Flagg", min: 40, pts: 41, reb: 7, ast: 15, stl: 1, blk: 1, to: 6, tpm: 0, fgm: 13, fga: 23, ftm: 15, fta: 16, composite: 10.93, zScores: { pts: 3.64, reb: 0.9, ast: 4.884, stl: 0.225, blk: 0.665, tpm: -0.789, fgImpact: 1.664, ftImpact: 3.064, to: -3.323 } },
          { name: "Zaccharie Risacher", min: 20, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.861, reb: -0.624, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.855, ftImpact: 0, to: 0.928 } },
          { name: "Naji Marshall", min: 15, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 5, composite: -1.81, zScores: { pts: -0.032, reb: -0.928, ast: -0.504, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: 0.173, ftImpact: -1.043, to: 0.928 } },
          { name: "Santi Aldama", min: 26, pts: 18, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 8, ftm: 3, fta: 3, composite: 1.79, zScores: { pts: 0.916, reb: -0.319, ast: -0.119, stl: -0.761, blk: -0.613, tpm: 1.523, fgImpact: 1.563, ftImpact: 0.797, to: -1.198 } },
          { name: "Sergio de Larrea", min: 9, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.979, reb: -0.624, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.058, ftImpact: 0, to: 0.22 } },
          { name: "Moussa Cisse", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.216, reb: -1.233, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: 0, ftImpact: 0, to: 0.22 } },
          { name: "Max Christie", min: 22, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: 0.087, reb: -0.319, ast: -0.889, stl: -0.761, blk: -0.613, tpm: 1.523, fgImpact: 1.144, ftImpact: 0, to: 0.22 } },
          { name: "Walter Clayton Jr.", min: 8, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.216, reb: -1.233, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0, to: 0.22 } }
        ]
      }
    },
      {
      id: "401910194",
      line: "Memphis Grizzlies 122 @ LA Clippers 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: 122,
        players: [
          { name: "Kris Murray", min: 24, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.743, reb: -0.319, ast: 0.266, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.189, ftImpact: 0, to: -0.489 } },
          { name: "Cedric Coward", min: 28, pts: 15, reb: 6, ast: 6, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 14, ftm: 3, fta: 3, composite: 1.34, zScores: { pts: 0.56, reb: 0.595, ast: 1.42, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: -0.927, ftImpact: 0.797, to: -0.489 } },
          { name: "Jaylen Wells", min: 25, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.743, reb: 0.29, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.189, ftImpact: 0, to: 0.928 } },
          { name: "Zach Edey", min: 17, pts: 9, reb: 4, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 5, composite: 0.27, zScores: { pts: -0.15, reb: -0.014, ast: -0.889, stl: -0.761, blk: 3.221, tpm: -0.789, fgImpact: 0.478, ftImpact: -1.043, to: 0.22 } },
          { name: "Cam Spencer", min: 31, pts: 20, reb: 4, ast: 11, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 14, ftm: 3, fta: 3, composite: 9.72, zScores: { pts: 1.153, reb: -0.014, ast: 3.344, stl: 2.196, blk: -0.613, tpm: 1.523, fgImpact: 0.405, ftImpact: 0.797, to: 0.928 } },
          { name: "Jerami Grant", min: 19, pts: 7, reb: 4, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 5, fta: 7, composite: 1.91, zScores: { pts: -0.387, reb: -0.014, ast: -0.119, stl: 1.21, blk: 1.943, tpm: -0.789, fgImpact: 0.362, ftImpact: -0.512, to: 0.22 } },
          { name: "Olivier-Maxence Prosper", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -4.11, zScores: { pts: -0.979, reb: -1.233, ast: -0.889, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.304, ftImpact: 0.531, to: 0.928 } },
          { name: "Taylor Hendricks", min: 19, pts: 23, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 10, fga: 15, ftm: 3, fta: 4, composite: 1.73, zScores: { pts: 1.508, reb: -0.014, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 2.099, ftImpact: -0.123, to: 0.928 } },
          { name: "Cameron Boozer", min: 20, pts: 11, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 4, fta: 5, composite: -2.3, zScores: { pts: 0.087, reb: 0.595, ast: -0.504, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.739, ftImpact: 0.143, to: -0.489 } },
          { name: "Isaiah Stewart", min: 12, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -0.743, reb: -0.928, ast: -0.889, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: 0.42, ftImpact: 0, to: 0.22 } },
          { name: "Scotty Pippen Jr.", min: 23, pts: 18, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 8, fga: 14, ftm: 0, fta: 0, composite: 3.44, zScores: { pts: 0.916, reb: -0.319, ast: -0.504, stl: 1.21, blk: -0.613, tpm: 0.753, fgImpact: 1.071, ftImpact: 0, to: 0.928 } },
          { name: "Javon Small", min: 19, pts: 5, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.04, zScores: { pts: -0.624, reb: -0.624, ast: 0.65, stl: 0.225, blk: -0.613, tpm: -0.018, fgImpact: 0.116, ftImpact: 0, to: 0.928 } }
        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: 100,
        players: [
          { name: "Aaron Gordon", min: 22, pts: 10, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -1.67, zScores: { pts: -0.032, reb: 0.595, ast: 0.266, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: -0.377, ftImpact: 0.531, to: -0.489 } },
          { name: "Brandon Ingram", min: 29, pts: 19, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 12, ftm: 7, fta: 8, composite: -1.98, zScores: { pts: 1.034, reb: -0.928, ast: -0.889, stl: -0.761, blk: -0.613, tpm: 0.753, fgImpact: -0.319, ftImpact: 0.939, to: -1.198 } },
          { name: "Baba Miller", min: 30, pts: 10, reb: 10, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -0.84, zScores: { pts: -0.032, reb: 1.814, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.018, fgImpact: 0.231, ftImpact: -0.654, to: -1.198 } },
          { name: "Yanic Konan Niederhauser", min: 14, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 6, composite: -3.7, zScores: { pts: -0.387, reb: 0.29, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.789, fgImpact: 0.42, ftImpact: -1.963, to: 0.22 } },
          { name: "Keaton Wagler", min: 17, pts: 7, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 5, fta: 6, composite: -1.71, zScores: { pts: -0.387, reb: -0.014, ast: -0.504, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -0.55, ftImpact: 0.408, to: 0.22 } },
          { name: "Zeke Nnaji", min: 7, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.979, reb: -0.319, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -0.246, ftImpact: 0, to: 0.928 } },
          { name: "Nick Martinelli", min: 7, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -2.42, zScores: { pts: -0.506, reb: -0.624, ast: -0.889, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: 0.478, ftImpact: -0.92, to: 0.928 } },
          { name: "Brook Lopez", min: 22, pts: 14, reb: 2, ast: 0, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 7, fta: 8, composite: 2.89, zScores: { pts: 0.442, reb: -0.624, ast: -0.889, stl: 1.21, blk: 1.943, tpm: -0.018, fgImpact: -1.043, ftImpact: 0.939, to: 0.928 } },
          { name: "Max Strus", min: 20, pts: 5, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 3, composite: -3.49, zScores: { pts: -0.624, reb: -0.319, ast: -0.119, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.855, ftImpact: 0.797, to: -1.198 } },
          { name: "Jalen Pickett", min: 25, pts: 7, reb: 3, ast: 7, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 3.1, zScores: { pts: -0.387, reb: -0.319, ast: 1.805, stl: 1.21, blk: 0.665, tpm: 0.753, fgImpact: -0.189, ftImpact: -0.654, to: 0.22 } },
          { name: "Kobe Sanders", min: 18, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.57, zScores: { pts: -0.743, reb: -0.624, ast: -0.119, stl: -0.761, blk: -0.613, tpm: -0.018, fgImpact: -0.55, ftImpact: -0.654, to: -0.489 } },
          { name: "Cam Christie", min: 9, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.979, reb: -0.928, ast: -0.504, stl: 0.225, blk: -0.613, tpm: -0.789, fgImpact: -0.55, ftImpact: 0, to: 0.928 } },
          { name: "Gradey Dick", min: 20, pts: 7, reb: 6, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -0.44, zScores: { pts: -0.387, reb: 0.595, ast: -0.119, stl: -0.761, blk: 0.665, tpm: -0.789, fgImpact: -0.131, ftImpact: 0.266, to: 0.22 } }
        ]
      }
    }
    ]
  },
    "2026-12-27": {
    games: [
      {
      id: "401910195",
      line: "Oklahoma City Thunder 119 @ Houston Rockets 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OKC", name: "Oklahoma City Thunder", score: 119,
        players: [
          { name: "Aday Mara", min: 29, pts: 13, reb: 6, ast: 2, stl: 0, blk: 3, to: 2, tpm: 1, fgm: 6, fga: 13, ftm: 0, fta: 2, composite: 0.65, zScores: { pts: 0.362, reb: 0.614, ast: -0.161, stl: -0.756, blk: 3.571, tpm: -0.161, fgImpact: 0.061, ftImpact: -2.172, to: -0.704 } },
          { name: "Micah Peavy", min: 31, pts: 8, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.232, reb: 0.914, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.258, ftImpact: 0, to: -0.704 } },
          { name: "Jared McCain", min: 31, pts: 29, reb: 5, ast: 5, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 16, ftm: 4, fta: 7, composite: 4.24, zScores: { pts: 2.261, reb: 0.313, ast: 1.094, stl: -0.756, blk: -0.538, tpm: 2.717, fgImpact: 1.948, ftImpact: -2.097, to: -0.704 } },
          { name: "Nique Clifford", min: 18, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -0.945, reb: 0.013, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -1.239, ftImpact: 0, to: 0.857 } },
          { name: "Bennett Stirtz", min: 36, pts: 19, reb: 5, ast: 8, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 5.02, zScores: { pts: 1.074, reb: 0.313, ast: 2.348, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: 0.061, ftImpact: 1.16, to: 0.077 } },
          { name: "Brooks Barnhizer", min: 23, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: -2.23, zScores: { pts: 0.005, reb: -0.887, ast: -0.579, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -0.849, ftImpact: 0.365, to: 0.077 } },
          { name: "Kenrich Williams", min: 24, pts: 10, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 1.69, zScores: { pts: 0.005, reb: -0.287, ast: -0.161, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: 0.258, ftImpact: 0.29, to: 0.857 } },
          { name: "Josh Dix", min: 26, pts: 8, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.232, reb: 0.614, ast: -0.579, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: 0.193, ftImpact: 0, to: 0.857 } },
          { name: "Nikola Topic", min: 22, pts: 20, reb: 3, ast: 1, stl: 1, blk: 0, to: 4, tpm: 5, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 1.21, zScores: { pts: 1.193, reb: -0.287, ast: -0.579, stl: 0.336, blk: -0.538, tpm: 2.717, fgImpact: 1.428, ftImpact: -0.796, to: -2.264 } }
        ]
      },
      home: {
        abbr: "HOU", name: "Houston Rockets", score: 102,
        players: [
          { name: "Kevin Durant", min: 36, pts: 18, reb: 4, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 14, ftm: 6, fta: 6, composite: 1.19, zScores: { pts: 0.955, reb: 0.013, ast: 0.258, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: -0.265, ftImpact: 1.741, to: -0.704 } },
          { name: "Jabari Smith Jr.", min: 29, pts: 13, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 5, fta: 5, composite: 1.53, zScores: { pts: 0.362, reb: -0.287, ast: -0.579, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: -0.133, ftImpact: 1.451, to: 0.077 } },
          { name: "Alperen Sengun", min: 40, pts: 36, reb: 18, ast: 4, stl: 2, blk: 2, to: 5, tpm: 1, fgm: 13, fga: 27, ftm: 9, fta: 10, composite: 10.44, zScores: { pts: 3.093, reb: 4.215, ast: 0.676, stl: 1.429, blk: 2.201, tpm: -0.161, fgImpact: 0.512, ftImpact: 1.525, to: -3.045 } },
          { name: "Fred VanVleet", min: 31, pts: 8, reb: 0, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.68, zScores: { pts: -0.232, reb: -1.187, ast: 1.094, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: -0.784, ftImpact: 0, to: 0.077 } },
          { name: "Amen Thompson", min: 32, pts: 11, reb: 10, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 2.11, zScores: { pts: 0.124, reb: 1.814, ast: -0.161, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: 0.193, ftImpact: 0.365, to: 0.857 } },
          { name: "Jae'Sean Tate", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Tari Eason", min: 25, pts: 11, reb: 7, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 2.96, zScores: { pts: 0.124, reb: 0.914, ast: -0.579, stl: 2.521, blk: -0.538, tpm: -0.88, fgImpact: 1.235, ftImpact: 0.87, to: -0.704 } },
          { name: "Isaiah Crawford", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.182, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Steven Adams", min: 6, pts: 1, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 4, composite: -5.56, zScores: { pts: -1.063, reb: -0.587, ast: -0.997, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: 0, ftImpact: -2.967, to: 0.857 } },
          { name: "Oscar Tshiebwe", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Marcus Smart", min: 16, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.182, reb: -0.887, ast: -0.161, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -1.629, ftImpact: 0, to: 0.857 } },
          { name: "Bogdan Bogdanovic", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.182, reb: -1.187, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Reed Sheppard", min: 16, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 2, fta: 4, composite: -5.99, zScores: { pts: -0.707, reb: -0.887, ast: -0.997, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: -1.891, ftImpact: -1.591, to: 0.077 } }
        ]
      }
    },
      {
      id: "401910196",
      line: "Washington Wizards 104 @ Cleveland Cavaliers 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WSH", name: "Washington Wizards", score: 104,
        players: [
          { name: "Anthony Davis", min: 34, pts: 22, reb: 10, ast: 1, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 10, fga: 17, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: 1.43, reb: 1.814, ast: -0.579, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: 1.622, ftImpact: 0, to: -2.264 } },
          { name: "AJ Dybantsa", min: 32, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: -2.58, zScores: { pts: 0.243, reb: 0.013, ast: 0.258, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.33, ftImpact: 0.58, to: -2.264 } },
          { name: "Alex Sarr", min: 31, pts: 6, reb: 4, ast: 1, stl: 0, blk: 3, to: 0, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: 1.37, zScores: { pts: -0.47, reb: 0.013, ast: -0.579, stl: -0.756, blk: 3.571, tpm: 0.559, fgImpact: -1.826, ftImpact: 0, to: 0.857 } },
          { name: "Trae Young", min: 34, pts: 24, reb: 5, ast: 13, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 9, fga: 21, ftm: 1, fta: 1, composite: 7.34, zScores: { pts: 1.668, reb: 0.313, ast: 4.439, stl: 0.336, blk: -0.538, tpm: 2.717, fgImpact: -0.398, ftImpact: 0.29, to: -1.484 } },
          { name: "Bub Carrington", min: 26, pts: 14, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 1.83, zScores: { pts: 0.48, reb: 0.013, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: 0.909, ftImpact: -0.506, to: -0.704 } },
          { name: "John Ukomadu", min: 14, pts: 8, reb: 9, ast: 1, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.73, zScores: { pts: -0.232, reb: 1.514, ast: -0.579, stl: 2.521, blk: -0.538, tpm: 0.559, fgImpact: 0.193, ftImpact: 0, to: -0.704 } },
          { name: "Tre Mann", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -0.826, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.261, ftImpact: 0, to: 0.077 } },
          { name: "Bilal Coulibaly", min: 20, pts: 2, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: -0.945, reb: -0.887, ast: -0.161, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Will Riley", min: 22, pts: 6, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.76, zScores: { pts: -0.47, reb: -0.587, ast: 0.258, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.129, ftImpact: 0.29, to: 0.077 } },
          { name: "Tre Johnson", min: 18, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -3.49, zScores: { pts: -0.351, reb: -0.587, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -1.175, ftImpact: 0.58, to: 0.077 } }
        ]
      },
      home: {
        abbr: "CLE", name: "Cleveland Cavaliers", score: 123,
        players: [
          { name: "Jarrett Allen", min: 31, pts: 16, reb: 10, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 6, composite: 3.59, zScores: { pts: 0.718, reb: 1.814, ast: -0.161, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: 1.364, ftImpact: -1.011, to: 0.857 } },
          { name: "Evan Mobley", min: 33, pts: 17, reb: 6, ast: 4, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 14, ftm: 3, fta: 6, composite: 2.7, zScores: { pts: 0.836, reb: 0.614, ast: 0.676, stl: 0.336, blk: 2.201, tpm: -0.88, fgImpact: 0.451, ftImpact: -2.387, to: 0.857 } },
          { name: "James Harden", min: 36, pts: 29, reb: 5, ast: 7, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 9, fga: 15, ftm: 9, fta: 9, composite: 7.86, zScores: { pts: 2.261, reb: 0.313, ast: 1.93, stl: 1.429, blk: -0.538, tpm: 0.559, fgImpact: 1.557, ftImpact: 2.611, to: -2.264 } },
          { name: "Donovan Mitchell", min: 37, pts: 34, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 14, fga: 24, ftm: 1, fta: 1, composite: 8.27, zScores: { pts: 2.855, reb: 0.013, ast: 1.094, stl: 0.336, blk: -0.538, tpm: 2.717, fgImpact: 2.205, ftImpact: 0.29, to: -0.704 } },
          { name: "Sam Merrill", min: 29, pts: 10, reb: 8, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: 0.005, reb: 1.214, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: 0.258, ftImpact: 0, to: -1.484 } },
          { name: "Thomas Bryant", min: 12, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.182, reb: 0.013, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.857 } },
          { name: "Khalifa Diop", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.182, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Peyton Watson", min: 23, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -0.826, reb: -0.287, ast: -0.997, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Craig Porter Jr.", min: 20, pts: 5, reb: 3, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: -0.588, reb: -0.287, ast: -0.579, stl: 2.521, blk: -0.538, tpm: -0.161, fgImpact: 0.129, ftImpact: 0, to: 0.077 } },
          { name: "Tyrese Proctor", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.182, reb: -1.187, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Meleek Thomas", min: 17, pts: 9, reb: 1, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.113, reb: -0.887, ast: 1.094, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.068, ftImpact: 0, to: -0.704 } }
        ]
      }
    },
      {
      id: "401910197",
      line: "Charlotte Hornets 129 @ Miami Heat 123 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHA", name: "Charlotte Hornets", score: 129,
        players: [
          { name: "Grant Williams", min: 31, pts: 19, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 3.96, zScores: { pts: 1.074, reb: 0.614, ast: -0.997, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: 1.103, ftImpact: 0.29, to: 0.077 } },
          { name: "Brandon Miller", min: 36, pts: 33, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 10, fga: 20, ftm: 9, fta: 9, composite: 8.54, zScores: { pts: 2.736, reb: 0.313, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 1.998, fgImpact: 0.644, ftImpact: 2.611, to: 0.857 } },
          { name: "Ryan Kalkbrenner", min: 28, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.27, zScores: { pts: -0.47, reb: 0.013, ast: -0.579, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: 0.129, ftImpact: 0.58, to: 0.857 } },
          { name: "Dennis Schroder", min: 34, pts: 17, reb: 2, ast: 7, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 3.78, zScores: { pts: 0.836, reb: -0.587, ast: 1.93, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 1.038, ftImpact: 1.16, to: 0.857 } },
          { name: "Grayson Allen", min: 34, pts: 24, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 14, ftm: 6, fta: 8, composite: 2.14, zScores: { pts: 1.668, reb: 0.614, ast: -0.161, stl: -0.756, blk: -0.538, tpm: 1.998, fgImpact: 0.451, ftImpact: -0.431, to: -0.704 } },
          { name: "Royce O'Neale", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.79, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.077 } },
          { name: "Tidjane Salaun", min: 16, pts: 11, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 2, zScores: { pts: 0.124, reb: 0.313, ast: -0.997, stl: 0.336, blk: 0.831, tpm: 1.278, fgImpact: 0.845, ftImpact: -1.591, to: 0.857 } },
          { name: "Hannes Steinbach", min: 19, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.28, zScores: { pts: -0.707, reb: 0.914, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.587, ftImpact: 0.58, to: 0.857 } },
          { name: "Sion James", min: 15, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: -0.232, reb: -0.587, ast: -0.579, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: 0.193, ftImpact: 0, to: 0.857 } },
          { name: "Christian Anderson", min: 20, pts: 7, reb: 1, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.72, zScores: { pts: -0.351, reb: -0.887, ast: 1.512, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.197, ftImpact: 0.58, to: 0.077 } }
        ]
      },
      home: {
        abbr: "MIA", name: "Miami Heat", score: 123,
        players: [
          { name: "Giannis Antetokounmpo", min: 35, pts: 27, reb: 10, ast: 5, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 10, fga: 17, ftm: 4, fta: 10, composite: 1.85, zScores: { pts: 2.024, reb: 1.814, ast: 1.094, stl: -0.756, blk: 0.831, tpm: 1.278, fgImpact: 1.622, ftImpact: -5.354, to: -0.704 } },
          { name: "Bam Adebayo", min: 36, pts: 26, reb: 10, ast: 6, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 9, fga: 14, ftm: 7, fta: 8, composite: 8.83, zScores: { pts: 1.905, reb: 1.814, ast: 1.512, stl: -0.756, blk: 0.831, tpm: -0.161, fgImpact: 1.883, ftImpact: 0.945, to: 0.857 } },
          { name: "Klay Thompson", min: 22, pts: 16, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 0.54, zScores: { pts: 0.718, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: -0.004, ftImpact: 0.87, to: 0.857 } },
          { name: "Davion Mitchell", min: 37, pts: 11, reb: 2, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: 0.124, reb: -0.587, ast: 1.512, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.648, ftImpact: 0, to: 0.077 } },
          { name: "Pelle Larsson", min: 25, pts: 13, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 0.38, zScores: { pts: 0.362, reb: 0.013, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.394, ftImpact: 1.16, to: 0.857 } },
          { name: "Andrew Wiggins", min: 24, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.232, reb: -0.587, ast: -0.997, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: -0.133, ftImpact: 0, to: 0.077 } },
          { name: "Bobby Portis", min: 12, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.72, zScores: { pts: 0.124, reb: 0.013, ast: -0.579, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: 0.519, ftImpact: 0.58, to: 0.077 } },
          { name: "Nikola Jovic", min: 12, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.66, zScores: { pts: -0.945, reb: -0.587, ast: 0.258, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0.58, to: 0.857 } },
          { name: "Dru Smith", min: 10, pts: 0, reb: 2, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -1.182, reb: -0.587, ast: 1.512, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.978, ftImpact: 0, to: 0.857 } },
          { name: "Ryan Conwell", min: 26, pts: 9, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 0.21, zScores: { pts: -0.113, reb: -0.887, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: -0.133, ftImpact: 0.29, to: 0.857 } }
        ]
      }
    },
      {
      id: "401910198",
      line: "Brooklyn Nets 106 @ New York Knicks 115 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BKN", name: "Brooklyn Nets", score: 106,
        players: [
          { name: "Julius Randle", min: 30, pts: 23, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 21, ftm: 2, fta: 4, composite: -1.19, zScores: { pts: 1.549, reb: 0.914, ast: -0.161, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: -0.398, ftImpact: -1.591, to: -1.484 } },
          { name: "Trey Murphy III", min: 26, pts: 9, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -3.92, zScores: { pts: -0.113, reb: -0.287, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.72, ftImpact: -0.796, to: 0.077 } },
          { name: "Danny Wolf", min: 24, pts: 8, reb: 7, ast: 4, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 1, composite: 0.7, zScores: { pts: -0.232, reb: 0.914, ast: 0.676, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: -0.784, ftImpact: -1.086, to: 0.857 } },
          { name: "Day'Ron Sharpe", min: 28, pts: 11, reb: 8, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.1, zScores: { pts: 0.124, reb: 1.214, ast: 1.512, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 1.625, ftImpact: 0, to: 0.077 } },
          { name: "Mikel Brown Jr.", min: 28, pts: 10, reb: 2, ast: 5, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: -1.42, zScores: { pts: 0.005, reb: -0.587, ast: 1.094, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: -0.458, ftImpact: -0.215, to: -2.264 } },
          { name: "Josh Minott", min: 5, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.43, zScores: { pts: -0.351, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 0.781, ftImpact: -0.796, to: 0.857 } },
          { name: "Grant Nelson", min: 12, pts: 2, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.37, zScores: { pts: -0.945, reb: -0.887, ast: 0.258, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: -0.652, ftImpact: 0.58, to: 0.077 } },
          { name: "Noah Clowney", min: 22, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: 0.005, reb: 0.614, ast: -0.997, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: -0.72, ftImpact: 0, to: 0.857 } },
          { name: "Joshua Jefferson", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -1.182, reb: -0.587, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.077 } },
          { name: "Tyler Bilodeau", min: 16, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -3.48, zScores: { pts: -0.232, reb: -0.587, ast: -0.997, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: -0.197, ftImpact: -1.591, to: 0.857 } },
          { name: "Moritz Wagner", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -0.826, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.064, ftImpact: 0, to: 0.077 } },
          { name: "Jordan Poole", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Keon Ellis", min: 14, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.19, zScores: { pts: -0.47, reb: -0.287, ast: -0.579, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: 0.455, ftImpact: -0.796, to: 0.857 } },
          { name: "Egor Demin", min: 19, pts: 9, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.113, reb: -0.587, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: -1.11, ftImpact: 0, to: 0.077 } }
        ]
      },
      home: {
        abbr: "NY", name: "New York Knicks", score: 115,
        players: [
          { name: "OG Anunoby", min: 26, pts: 14, reb: 2, ast: 1, stl: 1, blk: 3, to: 2, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: 3.36, zScores: { pts: 0.48, reb: -0.587, ast: -0.579, stl: 0.336, blk: 3.571, tpm: 0.559, fgImpact: 1.364, ftImpact: -1.086, to: -0.704 } },
          { name: "Karl-Anthony Towns", min: 35, pts: 24, reb: 13, ast: 4, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 10, ftm: 8, fta: 8, composite: 6.13, zScores: { pts: 1.668, reb: 2.714, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 1.754, ftImpact: 2.321, to: -2.264 } },
          { name: "Josh Hart", min: 35, pts: 3, reb: 11, ast: 6, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: -0.826, reb: 2.114, ast: 1.512, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Mikal Bridges", min: 36, pts: 27, reb: 0, ast: 2, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 11, fga: 24, ftm: 2, fta: 2, composite: 4.93, zScores: { pts: 2.024, reb: -1.187, ast: -0.161, stl: 1.429, blk: 0.831, tpm: 1.278, fgImpact: 0.057, ftImpact: 0.58, to: 0.077 } },
          { name: "Jalen Brunson", min: 36, pts: 27, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 20, ftm: 8, fta: 9, composite: 4.86, zScores: { pts: 2.024, reb: -0.287, ast: 1.93, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: -0.072, ftImpact: 1.235, to: -0.704 } },
          { name: "Dalton Knecht", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Pacome Dadiet", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -0.945, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "James Wiseman", min: 13, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.945, reb: 0.313, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.39, ftImpact: 0, to: 0.857 } },
          { name: "Jordan Clarkson", min: 14, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.826, reb: -0.587, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.064, ftImpact: 0, to: 0.857 } },
          { name: "Landry Shamet", min: 23, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: -0.47, reb: -0.287, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: -0.849, ftImpact: 0, to: 0.857 } },
          { name: "Jose Alvarado", min: 16, pts: 7, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: -0.351, reb: -0.587, ast: 0.676, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: 0.519, ftImpact: 0, to: 0.857 } },
          { name: "Tyler Kolek", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401910199",
      line: "Milwaukee Bucks 92 @ Orlando Magic 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIL", name: "Milwaukee Bucks", score: 92,
        players: [
          { name: "Pete Nance", min: 16, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -0.826, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.064, ftImpact: 0, to: -0.704 } },
          { name: "Kel'el Ware", min: 31, pts: 16, reb: 11, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 16, ftm: 4, fta: 7, composite: -4, zScores: { pts: 0.718, reb: 2.114, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.917, ftImpact: -2.097, to: -1.484 } },
          { name: "Tyler Herro", min: 30, pts: 13, reb: 7, ast: 4, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 17, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: 0.362, reb: 0.914, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: -1.959, ftImpact: 0, to: -1.484 } },
          { name: "AJ Green", min: 29, pts: 6, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.47, reb: -0.887, ast: -0.997, stl: 1.429, blk: 0.831, tpm: 0.559, fgImpact: -0.849, ftImpact: 0, to: 0.077 } },
          { name: "Ryan Rollins", min: 25, pts: 6, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 4, fta: 5, composite: -2.47, zScores: { pts: -0.47, reb: -0.287, ast: 1.094, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -1.565, ftImpact: 0.075, to: 0.857 } },
          { name: "Nate Ament", min: 18, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: -1.03, zScores: { pts: -0.113, reb: -0.287, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.197, ftImpact: 1.16, to: 0.857 } },
          { name: "Bogoljub Markovic", min: 17, pts: 2, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.945, reb: 0.013, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Jericho Sims", min: 16, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -4.95, zScores: { pts: -0.588, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.781, ftImpact: -0.796, to: -0.704 } },
          { name: "Cormac Ryan", min: 5, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -1.182, reb: -1.187, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.857 } },
          { name: "Brayden Burries", min: 24, pts: 16, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: -0.07, zScores: { pts: 0.718, reb: -0.587, ast: -0.579, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: 0.648, ftImpact: 0.075, to: -0.704 } },
          { name: "Kasparas Jakucionis", min: 26, pts: 16, reb: 4, ast: 6, stl: 5, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 7.13, zScores: { pts: 0.718, reb: 0.013, ast: 1.512, stl: 4.706, blk: -0.538, tpm: -0.161, fgImpact: 0.712, ftImpact: 0.87, to: -0.704 } }
        ]
      },
      home: {
        abbr: "ORL", name: "Orlando Magic", score: 113,
        players: [
          { name: "Tristan da Silva", min: 28, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.718, reb: -0.287, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 0.559, fgImpact: 0.777, ftImpact: 0, to: -0.704 } },
          { name: "Nikola Vucevic", min: 26, pts: 2, reb: 7, ast: 4, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 0.08, zScores: { pts: -0.945, reb: 0.914, ast: 0.676, stl: 1.429, blk: 0.831, tpm: -0.88, fgImpact: -1.239, ftImpact: 0, to: -0.704 } },
          { name: "Wendell Carter Jr.", min: 28, pts: 13, reb: 8, ast: 6, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 1, composite: 6.23, zScores: { pts: 0.362, reb: 1.214, ast: 1.512, stl: -0.756, blk: 2.201, tpm: 0.559, fgImpact: -0.004, ftImpact: 0.29, to: 0.857 } },
          { name: "Desmond Bane", min: 29, pts: 19, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 4.07, zScores: { pts: 1.074, reb: -0.287, ast: 0.258, stl: 0.336, blk: -0.538, tpm: 1.278, fgImpact: 0.712, ftImpact: 1.16, to: 0.077 } },
          { name: "Jalen Suggs", min: 31, pts: 9, reb: 2, ast: 3, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.2, zScores: { pts: -0.113, reb: -0.587, ast: 0.258, stl: 2.521, blk: 0.831, tpm: -0.161, fgImpact: -0.068, ftImpact: 0, to: -1.484 } },
          { name: "Jamal Cain", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -5.43, zScores: { pts: -0.707, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.064, ftImpact: -1.591, to: 0.857 } },
          { name: "Colin Castleton", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.46, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.077 } },
          { name: "Jevon Carter", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -1.182, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.857 } },
          { name: "Kevin Porter Jr.", min: 24, pts: 27, reb: 8, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 15, ftm: 3, fta: 3, composite: 8.93, zScores: { pts: 2.024, reb: 1.214, ast: 0.676, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: 2.273, ftImpact: 0.87, to: 0.077 } },
          { name: "Alex Morales", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.826, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.39, ftImpact: 0, to: 0.857 } },
          { name: "Anthony Black", min: 36, pts: 20, reb: 7, ast: 5, stl: 1, blk: 2, to: 4, tpm: 1, fgm: 5, fga: 11, ftm: 9, fta: 9, composite: 5.92, zScores: { pts: 1.193, reb: 0.914, ast: 1.094, stl: 0.336, blk: 2.201, tpm: -0.161, fgImpact: -0.004, ftImpact: 2.611, to: -2.264 } }
        ]
      }
    },
      {
      id: "401910200",
      line: "Utah Jazz 122 @ Sacramento Kings 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTAH", name: "Utah Jazz", score: 122,
        players: [
          { name: "Lauri Markkanen", min: 38, pts: 25, reb: 4, ast: 3, stl: 1, blk: 2, to: 1, tpm: 6, fgm: 7, fga: 13, ftm: 5, fta: 5, composite: 10.34, zScores: { pts: 1.786, reb: 0.013, ast: 0.258, stl: 0.336, blk: 2.201, tpm: 3.436, fgImpact: 0.777, ftImpact: 1.451, to: 0.077 } },
          { name: "Jaren Jackson Jr.", min: 21, pts: 7, reb: 7, ast: 5, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: -0.351, reb: 0.914, ast: 1.094, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: -1.11, ftImpact: 0, to: 0.857 } },
          { name: "Svi Mykhailiuk", min: 28, pts: 10, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.19, zScores: { pts: 0.005, reb: -0.287, ast: -0.579, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: 1.561, ftImpact: 0, to: 0.857 } },
          { name: "Keyonte George", min: 38, pts: 21, reb: 1, ast: 14, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 9, fga: 23, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: 1.311, reb: -0.887, ast: 4.857, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -1.049, ftImpact: 0.58, to: -3.045 } },
          { name: "Ace Bailey", min: 32, pts: 19, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 4.44, zScores: { pts: 1.074, reb: 0.614, ast: -0.997, stl: 0.336, blk: -0.538, tpm: 1.278, fgImpact: 1.819, ftImpact: 0, to: 0.857 } },
          { name: "Kyle Filipowski", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.182, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Brice Sensabaugh", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.182, reb: -0.587, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.857 } },
          { name: "Jaxson Hayes", min: 27, pts: 10, reb: 4, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 4.91, zScores: { pts: 0.005, reb: 0.013, ast: -0.161, stl: 0.336, blk: 3.571, tpm: -0.88, fgImpact: 1.951, ftImpact: 0, to: 0.077 } },
          { name: "Josh Okogie", min: 10, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.588, reb: 0.013, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.197, ftImpact: 0, to: 0.857 } },
          { name: "Cam Thomas", min: 24, pts: 18, reb: 2, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 14, ftm: 6, fta: 6, composite: -1.14, zScores: { pts: 0.955, reb: -0.587, ast: 0.676, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.265, ftImpact: 1.741, to: -1.484 } },
          { name: "Isaiah Collier", min: 10, pts: 7, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 6, composite: -2.42, zScores: { pts: -0.351, reb: -0.587, ast: 0.676, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: 0.455, ftImpact: -2.387, to: 0.857 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento Kings", score: 117,
        players: [
          { name: "Domantas Sabonis", min: 29, pts: 25, reb: 12, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 10, fga: 10, ftm: 3, fta: 4, composite: 10.56, zScores: { pts: 1.786, reb: 2.414, ast: 1.93, stl: 1.429, blk: -0.538, tpm: 0.559, fgImpact: 3.903, ftImpact: -0.215, to: -0.704 } },
          { name: "De'Andre Hunter", min: 36, pts: 9, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: -0.113, reb: 0.914, ast: 0.676, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.784, ftImpact: 0.58, to: 0.077 } },
          { name: "Precious Achiuwa", min: 33, pts: 8, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 4, fta: 4, composite: -0.47, zScores: { pts: -0.232, reb: 0.313, ast: -0.579, stl: 0.336, blk: 0.831, tpm: -0.88, fgImpact: -1.5, ftImpact: 1.16, to: 0.077 } },
          { name: "Zach LaVine", min: 36, pts: 19, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 10, fta: 11, composite: 3.31, zScores: { pts: 1.074, reb: 0.313, ast: 0.676, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: -1.372, ftImpact: 1.815, to: 0.077 } },
          { name: "Darius Acuff Jr.", min: 36, pts: 37, reb: 0, ast: 5, stl: 1, blk: 0, to: 4, tpm: 4, fgm: 13, fga: 24, ftm: 7, fta: 8, composite: 5.08, zScores: { pts: 3.211, reb: -1.187, ast: 1.094, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: 1.489, ftImpact: 0.945, to: -2.264 } },
          { name: "Dylan Cardwell", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.857 } },
          { name: "Maxime Raynaud", min: 18, pts: 6, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.47, reb: 0.313, ast: 0.258, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.519, ftImpact: 0, to: 0.857 } },
          { name: "Gabe Vincent", min: 12, pts: 3, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: -0.826, reb: -0.587, ast: -0.161, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -0.587, ftImpact: 0, to: 0.857 } },
          { name: "Malik Monk", min: 13, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.351, reb: -0.587, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.133, ftImpact: 0, to: 0.077 } },
          { name: "Daeqwon Plowden", min: 14, pts: 3, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.84, zScores: { pts: -0.826, reb: 0.313, ast: -0.579, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: 0.064, ftImpact: 0, to: 0.857 } },
          { name: "Emanuel Sharp", min: 13, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.7, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.077 } }
        ]
      }
    },
      {
      id: "401910201",
      line: "Portland Trail Blazers 97 @ Detroit Pistons 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "POR", name: "Portland Trail Blazers", score: 97,
        players: [
          { name: "Toumani Camara", min: 37, pts: 24, reb: 11, ast: 3, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 8, fga: 20, ftm: 2, fta: 2, composite: 5.27, zScores: { pts: 1.668, reb: 2.114, ast: 0.258, stl: -0.756, blk: -0.538, tpm: 3.436, fgImpact: -0.788, ftImpact: 0.58, to: -0.704 } },
          { name: "Deni Avdija", min: 35, pts: 13, reb: 9, ast: 5, stl: 0, blk: 1, to: 7, tpm: 0, fgm: 4, fga: 12, ftm: 5, fta: 11, composite: -8.55, zScores: { pts: 0.362, reb: 1.514, ast: 1.094, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: -1.046, ftImpact: -5.064, to: -4.606 } },
          { name: "Donovan Clingan", min: 18, pts: 10, reb: 10, ast: 0, stl: 1, blk: 3, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.87, zScores: { pts: 0.005, reb: 1.814, ast: -0.997, stl: 0.336, blk: 3.571, tpm: -0.161, fgImpact: 0.584, ftImpact: -0.796, to: -1.484 } },
          { name: "Ja Morant", min: 39, pts: 12, reb: 3, ast: 6, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 3.56, zScores: { pts: 0.243, reb: -0.287, ast: 1.512, stl: 1.429, blk: 0.831, tpm: -0.88, fgImpact: 0.258, ftImpact: 1.16, to: -0.704 } },
          { name: "Jayson Kent", min: 8, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.182, reb: -0.287, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.857 } },
          { name: "Micah Potter", min: 10, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.945, reb: 0.013, ast: -0.579, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Yang Hansen", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.945, reb: -0.887, ast: -0.997, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: 0.39, ftImpact: 0, to: 0.857 } },
          { name: "Jrue Holiday", min: 29, pts: 15, reb: 2, ast: 4, stl: 1, blk: 1, to: 4, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 2.1, zScores: { pts: 0.599, reb: -0.587, ast: 0.676, stl: 0.336, blk: 0.831, tpm: 1.278, fgImpact: 0.648, ftImpact: 0.58, to: -2.264 } },
          { name: "Gary Trent Jr.", min: 16, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -0.826, reb: -0.887, ast: -0.579, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -1.239, ftImpact: 0, to: -0.704 } },
          { name: "Scoot Henderson", min: 18, pts: 14, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 6, fta: 8, composite: 0.25, zScores: { pts: 0.48, reb: -0.887, ast: -0.579, stl: 0.336, blk: 0.831, tpm: 0.559, fgImpact: -0.133, ftImpact: -0.431, to: 0.077 } },
          { name: "Sidy Cissoko", min: 22, pts: 2, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.945, reb: -0.587, ast: -0.161, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.077 } }
        ]
      },
      home: {
        abbr: "DET", name: "Detroit Pistons", score: 104,
        players: [
          { name: "Duncan Robinson", min: 31, pts: 12, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: 0.243, reb: 0.013, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: -1.372, ftImpact: 0, to: 0.077 } },
          { name: "Paul Reed", min: 26, pts: 15, reb: 11, ast: 1, stl: 2, blk: 3, to: 2, tpm: 1, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 7.7, zScores: { pts: 0.599, reb: 2.114, ast: -0.579, stl: 1.429, blk: 3.571, tpm: -0.161, fgImpact: 1.428, ftImpact: 0, to: -0.704 } },
          { name: "Isaiah Joe", min: 32, pts: 13, reb: 5, ast: 3, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 11, ftm: 6, fta: 6, composite: 3.45, zScores: { pts: 0.362, reb: 0.313, ast: 0.258, stl: 3.613, blk: -0.538, tpm: -0.161, fgImpact: -1.436, ftImpact: 1.741, to: -0.704 } },
          { name: "Ausar Thompson", min: 37, pts: 10, reb: 15, ast: 9, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 13, ftm: 4, fta: 6, composite: 3.16, zScores: { pts: 0.005, reb: 3.314, ast: 2.767, stl: 0.336, blk: 2.201, tpm: -0.88, fgImpact: -2.088, ftImpact: -1.011, to: -1.484 } },
          { name: "Daniss Jenkins", min: 29, pts: 9, reb: 0, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.113, reb: -1.187, ast: 1.094, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -0.72, ftImpact: 0, to: -0.704 } },
          { name: "Ronald Holland II", min: 17, pts: 15, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 5, fta: 8, composite: -1.73, zScores: { pts: 0.599, reb: -0.587, ast: -0.997, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: 0.974, ftImpact: -1.807, to: 0.077 } },
          { name: "Isaac Jones", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.64, zScores: { pts: -0.707, reb: -0.587, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.39, ftImpact: 0.58, to: 0.857 } },
          { name: "Javonte Green", min: 5, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.45, zScores: { pts: -0.945, reb: -1.187, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0.58, to: 0.857 } },
          { name: "Kevin Huerter", min: 32, pts: 19, reb: 6, ast: 4, stl: 1, blk: 2, to: 1, tpm: 4, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 7.61, zScores: { pts: 1.074, reb: 0.614, ast: 0.676, stl: 0.336, blk: 2.201, tpm: 1.998, fgImpact: 1.428, ftImpact: -0.796, to: 0.077 } },
          { name: "Chaz Lanier", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.182, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.857 } },
          { name: "Ebuka Okorie", min: 18, pts: 5, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -0.588, reb: -0.587, ast: 0.676, stl: 2.521, blk: -0.538, tpm: -0.161, fgImpact: -1.5, ftImpact: 0, to: 0.077 } }
        ]
      }
    },
      {
      id: "401910202",
      line: "Atlanta Hawks 96 @ San Antonio Spurs 132 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ATL", name: "Atlanta Hawks", score: 96,
        players: [
          { name: "Onyeka Okongwu", min: 25, pts: 12, reb: 9, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 2.46, zScores: { pts: 0.243, reb: 1.514, ast: 0.258, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 0.322, ftImpact: 0, to: 0.857 } },
          { name: "Nickeil Alexander-Walker", min: 26, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 14, ftm: 4, fta: 5, composite: -6.97, zScores: { pts: -0.351, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -3.846, ftImpact: 0.075, to: 0.077 } },
          { name: "Luguentz Dort", min: 23, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -0.945, reb: -0.287, ast: -0.579, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: -1.891, ftImpact: 0, to: 0.077 } },
          { name: "Dyson Daniels", min: 26, pts: 13, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 14, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.362, reb: 1.214, ast: 0.258, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: -0.265, ftImpact: 0, to: 0.077 } },
          { name: "Kingston Flemings", min: 30, pts: 13, reb: 1, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 14, ftm: 3, fta: 4, composite: 0.55, zScores: { pts: 0.362, reb: -0.887, ast: 1.094, stl: 2.521, blk: -0.538, tpm: -0.88, fgImpact: -0.981, ftImpact: -0.215, to: 0.077 } },
          { name: "Dorian Finney-Smith", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.92, zScores: { pts: -1.182, reb: -1.187, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.857 } },
          { name: "Jalen Wilson", min: 26, pts: 16, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 10, fta: 10, composite: 1.37, zScores: { pts: 0.718, reb: 0.614, ast: -0.579, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: -0.849, ftImpact: 2.901, to: -0.704 } },
          { name: "Rafael Castro", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.43, zScores: { pts: -0.826, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.39, ftImpact: -0.796, to: 0.857 } },
          { name: "Zuby Ejiofor", min: 29, pts: 10, reb: 10, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: -1.59, zScores: { pts: 0.005, reb: 1.814, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.458, ftImpact: -0.215, to: -0.704 } },
          { name: "Jock Landale", min: 19, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.28, zScores: { pts: 0.124, reb: 0.614, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 1.3, ftImpact: 0, to: 0.857 } },
          { name: "RayJ Dennis", min: 23, pts: 9, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.15, zScores: { pts: -0.113, reb: 0.313, ast: -0.161, stl: -0.756, blk: 0.831, tpm: -0.161, fgImpact: -0.458, ftImpact: 0.58, to: 0.077 } }
        ]
      },
      home: {
        abbr: "SA", name: "San Antonio Spurs", score: 132,
        players: [
          { name: "Julian Champagnie", min: 23, pts: 11, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: 0.124, reb: 1.214, ast: -0.161, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: -0.068, ftImpact: 0, to: 0.857 } },
          { name: "Luke Kornet", min: 22, pts: 2, reb: 6, ast: 1, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: -0.945, reb: 0.614, ast: -0.579, stl: 0.336, blk: 3.571, tpm: -0.88, fgImpact: 0.39, ftImpact: 0, to: 0.077 } },
          { name: "Devin Vassell", min: 27, pts: 11, reb: 7, ast: 5, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 3.85, zScores: { pts: 0.124, reb: 0.914, ast: 1.094, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: -0.068, ftImpact: 0.29, to: 0.857 } },
          { name: "Stephon Castle", min: 28, pts: 24, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 9, fta: 13, composite: -0.03, zScores: { pts: 1.668, reb: 0.013, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: 0.061, ftImpact: -1.732, to: -0.704 } },
          { name: "Dylan Harper", min: 28, pts: 26, reb: 4, ast: 8, stl: 3, blk: 0, to: 2, tpm: 4, fgm: 11, fga: 19, ftm: 0, fta: 1, composite: 8.14, zScores: { pts: 1.905, reb: 0.013, ast: 2.348, stl: 2.521, blk: -0.538, tpm: 1.998, fgImpact: 1.686, ftImpact: -1.086, to: -0.704 } },
          { name: "Tobias Harris", min: 28, pts: 11, reb: 7, ast: 3, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: 1.32, zScores: { pts: 0.124, reb: 0.914, ast: 0.258, stl: 0.336, blk: 0.831, tpm: 0.559, fgImpact: -0.784, ftImpact: -0.215, to: -0.704 } },
          { name: "Harrison Barnes", min: 18, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.27, zScores: { pts: -0.47, reb: -0.887, ast: -0.161, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 0.129, ftImpact: 0, to: 0.857 } },
          { name: "David Jones Garcia", min: 7, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -3.53, zScores: { pts: -0.47, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: -0.197, ftImpact: -0.796, to: 0.857 } },
          { name: "Carter Bryant", min: 25, pts: 21, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 3.76, zScores: { pts: 1.311, reb: -0.287, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 1.998, fgImpact: 1.819, ftImpact: -0.796, to: 0.077 } },
          { name: "Tarris Reed Jr.", min: 17, pts: 7, reb: 9, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 1.86, zScores: { pts: -0.351, reb: 1.514, ast: -0.161, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: 0.519, ftImpact: 0.29, to: 0.857 } },
          { name: "Ja'Kobi Gillespie", min: 18, pts: 7, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.42, zScores: { pts: -0.351, reb: 0.313, ast: 0.676, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: 0.193, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401910203",
      line: "Indiana Pacers 102 @ Denver Nuggets 125 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IND", name: "Indiana Pacers", score: 102,
        players: [
          { name: "Obi Toppin", min: 23, pts: 13, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 2.4, zScores: { pts: 0.362, reb: 0.013, ast: -0.161, stl: 0.336, blk: -0.538, tpm: 1.278, fgImpact: 1.235, ftImpact: 0.58, to: -0.704 } },
          { name: "Ivica Zubac", min: 25, pts: 13, reb: 11, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: -1.1, zScores: { pts: 0.362, reb: 2.114, ast: -0.161, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 1.038, ftImpact: -0.796, to: -1.484 } },
          { name: "Kelly Oubre Jr.", min: 29, pts: 14, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -1.12, zScores: { pts: 0.48, reb: -0.587, ast: -0.997, stl: -0.756, blk: 0.831, tpm: 1.278, fgImpact: -0.655, ftImpact: -0.796, to: 0.077 } },
          { name: "Andrew Nembhard", min: 26, pts: 2, reb: 2, ast: 7, stl: 0, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 4, composite: -8.69, zScores: { pts: -0.945, reb: -0.587, ast: 1.93, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -2.281, ftImpact: -1.591, to: -3.045 } },
          { name: "Blake Wesley", min: 19, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.29, zScores: { pts: -0.945, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -1.565, ftImpact: 0, to: 0.857 } },
          { name: "Larry Nance Jr.", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -0.945, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0, to: 0.857 } },
          { name: "Jalen Slawson", min: 21, pts: 11, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 1.85, zScores: { pts: 0.124, reb: 0.313, ast: 0.258, stl: -0.756, blk: 0.831, tpm: 0.559, fgImpact: 1.235, ftImpact: -0.796, to: 0.077 } },
          { name: "Jarace Walker", min: 23, pts: 13, reb: 4, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 0.42, zScores: { pts: 0.362, reb: 0.013, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 1.3, ftImpact: 0.29, to: -1.484 } },
          { name: "Jay Huff", min: 23, pts: 21, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 13, ftm: 0, fta: 0, composite: 5.18, zScores: { pts: 1.311, reb: -0.287, ast: -0.579, stl: 0.336, blk: 0.831, tpm: 1.278, fgImpact: 2.209, ftImpact: 0, to: 0.077 } },
          { name: "T.J. McConnell", min: 10, pts: 2, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.945, reb: -0.287, ast: 1.094, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.587, ftImpact: 0, to: 0.857 } },
          { name: "Kobe Brown", min: 15, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.29, zScores: { pts: -0.588, reb: 0.313, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.455, ftImpact: -0.796, to: 0.077 } },
          { name: "Braden Smith", min: 21, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -3.26, zScores: { pts: -0.707, reb: -0.587, ast: 0.258, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: 0.064, ftImpact: -0.506, to: -0.704 } }
        ]
      },
      home: {
        abbr: "DEN", name: "Denver Nuggets", score: 125,
        players: [
          { name: "Cameron Johnson", min: 28, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 3, composite: -3.13, zScores: { pts: -0.47, reb: -0.287, ast: -0.161, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: -1.239, ftImpact: 0.87, to: -1.484 } },
          { name: "Derrick Jones Jr.", min: 29, pts: 7, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.351, reb: 0.013, ast: -0.997, stl: 1.429, blk: -0.538, tpm: -0.161, fgImpact: -0.458, ftImpact: 0, to: 0.857 } },
          { name: "Nikola Jokic", min: 30, pts: 24, reb: 7, ast: 12, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 9, fga: 18, ftm: 5, fta: 6, composite: 9.41, zScores: { pts: 1.668, reb: 0.914, ast: 4.021, stl: 0.336, blk: 0.831, tpm: -0.161, fgImpact: 0.58, ftImpact: 0.365, to: 0.857 } },
          { name: "Jamal Murray", min: 37, pts: 38, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 14, fga: 25, ftm: 6, fta: 7, composite: 8.32, zScores: { pts: 3.33, reb: 0.013, ast: 0.258, stl: 1.429, blk: -0.538, tpm: 1.998, fgImpact: 1.879, ftImpact: 0.655, to: -0.704 } },
          { name: "Christian Braun", min: 20, pts: 9, reb: 4, ast: 2, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.92, zScores: { pts: -0.113, reb: 0.013, ast: -0.161, stl: 2.521, blk: 0.831, tpm: -0.161, fgImpact: 0.909, ftImpact: 0, to: 0.077 } },
          { name: "Alpha Diallo", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.326, ftImpact: 0, to: 0.857 } },
          { name: "Marvin Bagley III", min: 15, pts: 6, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.14, zScores: { pts: -0.47, reb: 0.313, ast: -0.997, stl: 0.336, blk: 0.831, tpm: -0.88, fgImpact: -0.133, ftImpact: 0, to: 0.857 } },
          { name: "DaRon Holmes II", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.38, zScores: { pts: -1.182, reb: -0.887, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Bryce Hopkins", min: 14, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.707, reb: 0.914, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.129, ftImpact: 0, to: 0.857 } },
          { name: "Cam Whitmore", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -0.945, reb: -0.887, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.39, ftImpact: 0, to: 0.857 } },
          { name: "Kris Dunn", min: 26, pts: 4, reb: 8, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: -0.707, reb: 1.214, ast: 0.676, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.523, ftImpact: 0, to: 0.857 } },
          { name: "Tyus Jones", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.182, reb: -1.187, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Julian Strawther", min: 25, pts: 18, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 7, fta: 7, composite: 2.21, zScores: { pts: 0.955, reb: -0.287, ast: 0.258, stl: 0.336, blk: -0.538, tpm: -0.161, fgImpact: 0.322, ftImpact: 2.031, to: -0.704 } },
          { name: "Ryan Nembhard", min: 4, pts: 7, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: -1.94, zScores: { pts: -0.351, reb: -1.187, ast: -0.579, stl: -0.756, blk: -0.538, tpm: -0.161, fgImpact: 0.39, ftImpact: 1.16, to: 0.077 } }
        ]
      }
    },
      {
      id: "401910204",
      line: "Minnesota Timberwolves 104 @ Golden State Warriors 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MIN", name: "Minnesota Timberwolves", score: 104,
        players: [
          { name: "Jaden McDaniels", min: 33, pts: 22, reb: 5, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 10, fga: 18, ftm: 0, fta: 0, composite: 1.5, zScores: { pts: 1.43, reb: 0.313, ast: 0.676, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: 1.296, ftImpact: 0, to: -1.484 } },
          { name: "Jonathan Kuminga", min: 17, pts: 11, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 0.2, zScores: { pts: 0.124, reb: 0.013, ast: 0.258, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: -0.068, ftImpact: -0.215, to: 0.077 } },
          { name: "Rudy Gobert", min: 36, pts: 17, reb: 15, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 5, fta: 9, composite: 0.62, zScores: { pts: 0.836, reb: 3.314, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: 1.364, ftImpact: -2.893, to: 0.077 } },
          { name: "Ayo Dosunmu", min: 34, pts: 8, reb: 2, ast: 6, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 14, ftm: 1, fta: 2, composite: 0.25, zScores: { pts: -0.232, reb: -0.587, ast: 1.512, stl: 1.429, blk: 2.201, tpm: -0.161, fgImpact: -2.413, ftImpact: -0.796, to: -0.704 } },
          { name: "LaMelo Ball", min: 32, pts: 15, reb: 5, ast: 6, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 16, ftm: 1, fta: 1, composite: -1.2, zScores: { pts: 0.599, reb: 0.313, ast: 1.512, stl: -0.756, blk: -0.538, tpm: 0.559, fgImpact: -0.917, ftImpact: 0.29, to: -2.264 } },
          { name: "Trey Lyles", min: 23, pts: 5, reb: 11, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.04, zScores: { pts: -0.588, reb: 2.114, ast: -0.579, stl: -0.756, blk: 0.831, tpm: -0.161, fgImpact: -0.197, ftImpact: 0, to: -0.704 } },
          { name: "Johni Broome", min: 12, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -0.707, reb: -0.887, ast: -0.997, stl: -0.756, blk: 0.831, tpm: -0.88, fgImpact: 0.455, ftImpact: 0, to: 0.857 } },
          { name: "Cody Williams", min: 16, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: 0.124, reb: -0.287, ast: -0.997, stl: -0.756, blk: -0.538, tpm: 1.278, fgImpact: 0.909, ftImpact: 0, to: -0.704 } },
          { name: "Isaiah Evans", min: 18, pts: 7, reb: 5, ast: 2, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.87, zScores: { pts: -0.351, reb: 0.313, ast: -0.161, stl: -0.756, blk: 2.201, tpm: -0.161, fgImpact: 0.129, ftImpact: 0.58, to: 0.077 } },
          { name: "Zyon Pullin", min: 18, pts: 4, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -3.37, zScores: { pts: -0.707, reb: -0.587, ast: 0.676, stl: 1.429, blk: -0.538, tpm: -0.88, fgImpact: -0.197, ftImpact: -1.086, to: -1.484 } }
        ]
      },
      home: {
        abbr: "GS", name: "Golden State Warriors", score: 105,
        players: [
          { name: "Draymond Green", min: 25, pts: 8, reb: 3, ast: 2, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 4.02, zScores: { pts: -0.232, reb: -0.287, ast: -0.161, stl: 1.429, blk: 2.201, tpm: -0.161, fgImpact: 1.171, ftImpact: -0.796, to: 0.857 } },
          { name: "Gui Santos", min: 30, pts: 14, reb: 10, ast: 2, stl: 0, blk: 2, to: 1, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 5.32, zScores: { pts: 0.48, reb: 1.814, ast: -0.161, stl: -0.756, blk: 2.201, tpm: 1.998, fgImpact: -0.33, ftImpact: 0, to: 0.077 } },
          { name: "Yaxel Lendeborg", min: 34, pts: 28, reb: 11, ast: 4, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 9, fga: 16, ftm: 6, fta: 6, composite: 9.59, zScores: { pts: 2.143, reb: 2.114, ast: 0.676, stl: 0.336, blk: 0.831, tpm: 1.998, fgImpact: 1.232, ftImpact: 1.741, to: -1.484 } },
          { name: "Stephen Curry", min: 32, pts: 23, reb: 8, ast: 4, stl: 2, blk: 2, to: 2, tpm: 5, fgm: 7, fga: 21, ftm: 4, fta: 4, composite: 8.41, zScores: { pts: 1.549, reb: 1.214, ast: 0.676, stl: 1.429, blk: 2.201, tpm: 2.717, fgImpact: -1.83, ftImpact: 1.16, to: -0.704 } },
          { name: "Brandin Podziemski", min: 36, pts: 12, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 17, ftm: 2, fta: 2, composite: 1.94, zScores: { pts: 0.243, reb: -0.287, ast: 0.676, stl: 2.521, blk: -0.538, tpm: 0.559, fgImpact: -2.675, ftImpact: 0.58, to: 0.857 } },
          { name: "Georges Niang", min: 11, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.28, zScores: { pts: -0.707, reb: -0.887, ast: -0.997, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.261, ftImpact: 0.58, to: 0.077 } },
          { name: "Al Horford", min: 17, pts: 3, reb: 2, ast: 1, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 1.47, zScores: { pts: -0.826, reb: -0.587, ast: -0.579, stl: 2.521, blk: 0.831, tpm: -0.161, fgImpact: -0.587, ftImpact: 0, to: 0.857 } },
          { name: "Charles Bassey", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.945, reb: -0.587, ast: -0.997, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: 0.39, ftImpact: 0, to: 0.857 } },
          { name: "Gary Payton II", min: 21, pts: 4, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -0.707, reb: 0.313, ast: 0.676, stl: 0.336, blk: -0.538, tpm: -0.88, fgImpact: -0.849, ftImpact: 0, to: 0.077 } },
          { name: "Brandon Williams", min: 16, pts: 7, reb: 3, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 10, ftm: 3, fta: 4, composite: -2.84, zScores: { pts: -0.351, reb: -0.287, ast: 0.258, stl: 0.336, blk: 0.831, tpm: -0.88, fgImpact: -1.826, ftImpact: -0.215, to: -0.704 } },
          { name: "Will Richard", min: 12, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -1.182, reb: -0.587, ast: 0.258, stl: -0.756, blk: -0.538, tpm: -0.88, fgImpact: -0.652, ftImpact: 0, to: 0.077 } }
        ]
      }
    },
      {
      id: "401910205",
      line: "Philadelphia 76ers @ LA Clippers (6:15 - 4th)",
      completed: false,
      statusText: "6:15 - 4th",
      away: {
        abbr: "PHI", name: "Philadelphia 76ers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LAC", name: "LA Clippers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401910206",
      line: "Memphis Grizzlies @ Los Angeles Lakers (10:30 - 4th)",
      completed: false,
      statusText: "10:30 - 4th",
      away: {
        abbr: "MEM", name: "Memphis Grizzlies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LAL", name: "Los Angeles Lakers", score: null,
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
