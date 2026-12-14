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
    "2026-12-06": {
    games: [
      {
      id: "401906776",
      line: "Vermont Catamounts 47 @ Florida Gators 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UVM", name: "Vermont Catamounts", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 87,
        players: [
          { name: "Alex Condon", min: 30, pts: 15, reb: 7, ast: 6, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 9, ftm: 2, fta: 4, composite: 5.81, zScores: { pts: 1.13, reb: 1.316, ast: 2.607, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: 1.456, ftImpact: -1.068, to: -0.933 } },
          { name: "Thomas Haugh", min: 31, pts: 9, reb: 6, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 5, composite: 2.65, zScores: { pts: 0.24, reb: 0.972, ast: 0.902, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: 0.155, ftImpact: -0.624, to: 0.807 } },
          { name: "Rueben Chinyelu", min: 26, pts: 14, reb: 13, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 7, ftm: 0, fta: 0, composite: 4.16, zScores: { pts: 0.981, reb: 3.38, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 3.034, ftImpact: 0, to: -1.803 } },
          { name: "Urban Klavzar", min: 28, pts: 20, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 6.39, zScores: { pts: 1.871, reb: -0.06, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 3.928, fgImpact: 1.126, ftImpact: 0, to: -0.063 } },
          { name: "Denzel Aberdeen", min: 26, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -3.94, zScores: { pts: 0.092, reb: -0.748, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -0.99, ftImpact: -0.534, to: -0.933 } },
          { name: "Arturas Butajevas", min: 3, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.501, reb: 0.972, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: 0, to: 0.807 } },
          { name: "Jones Lay", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.797, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.433, ftImpact: 0, to: 0.807 } },
          { name: "Isaiah Brown", min: 16, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.38, zScores: { pts: -0.945, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: 0.807 } },
          { name: "AJ Brown", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Alex Lloyd", min: 23, pts: 14, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 4.12, zScores: { pts: 0.981, reb: -0.404, ast: 0.334, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: 0.641, ftImpact: 1.333, to: -0.063 } }
        ]
      }
    },
      {
      id: "401909791",
      line: "Kansas Jayhawks 97 @ Missouri Tigers 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 97,
        players: [
          { name: "Trey Kaufman-Renn", min: 24, pts: 12, reb: 15, ast: 3, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: 0.685, reb: 4.068, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.692, ftImpact: 0, to: -2.672 } },
          { name: "Leroy Blyden Jr.", min: 28, pts: 14, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.8, zScores: { pts: 0.981, reb: -0.06, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: 0.641, ftImpact: -0.534, to: -0.063 } },
          { name: "Taylen Kinney", min: 28, pts: 6, reb: 2, ast: 6, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 4, fta: 4, composite: -0.79, zScores: { pts: -0.204, reb: -0.404, ast: 2.607, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.857, ftImpact: 1.777, to: -0.933 } },
          { name: "Tyran Stokes", min: 34, pts: 21, reb: 8, ast: 4, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 9, fga: 19, ftm: 1, fta: 4, composite: 4.51, zScores: { pts: 2.019, reb: 1.66, ast: 1.471, stl: 2.275, blk: -0.477, tpm: 0.902, fgImpact: 0.085, ftImpact: -2.49, to: -0.933 } },
          { name: "Tre White", min: 28, pts: 24, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 8, fga: 12, ftm: 2, fta: 2, composite: 9.56, zScores: { pts: 2.464, reb: -0.06, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 3.928, fgImpact: 1.941, ftImpact: 0.889, to: 0.807 } },
          { name: "Atticus Richmond", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Davion Adkins", min: 3, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.36, zScores: { pts: -0.501, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.433, ftImpact: -0.534, to: 0.807 } },
          { name: "Keanu Dawes", min: 18, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.501, reb: 0.284, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.485, ftImpact: 0, to: -0.063 } },
          { name: "Paul Mbiya", min: 3, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.797, reb: 0.628, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: 0, to: 0.807 } },
          { name: "Christian Reeves", min: 13, pts: 10, reb: 5, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 3, composite: 0.75, zScores: { pts: 0.389, reb: 0.628, ast: -0.803, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: 1.786, ftImpact: -2.934, to: 0.807 } },
          { name: "Kohl Rosario", min: 7, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Will Thengvall", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Luke Barnett", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Trent Perry", min: 8, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -1.094, reb: -0.748, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } }
        ]
      },
      home: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 64,
        players: [
          { name: "Toni Bryant", min: 23, pts: 9, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 4.88, zScores: { pts: 0.24, reb: 0.628, ast: -0.803, stl: -0.685, blk: 3.504, tpm: 0.146, fgImpact: 0.155, ftImpact: 0.889, to: 0.807 } },
          { name: "Bryson Tiller", min: 26, pts: 6, reb: 10, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 4, fta: 6, composite: -2, zScores: { pts: -0.204, reb: 2.348, ast: -0.803, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: -2.238, ftImpact: -0.179, to: -1.803 } },
          { name: "Jason Crowe Jr.", min: 31, pts: 17, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 15, ftm: 8, fta: 9, composite: 1.49, zScores: { pts: 1.426, reb: -0.404, ast: 0.334, stl: 1.288, blk: -0.477, tpm: 0.146, fgImpact: -2.464, ftImpact: 2.576, to: -0.933 } },
          { name: "Trent Pierce", min: 13, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.094, reb: 0.284, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: -0.933 } },
          { name: "Kennard Davis Jr.", min: 34, pts: 2, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.797, reb: 0.628, ast: 0.334, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -1.093, ftImpact: 0, to: -0.063 } },
          { name: "Nicholas Randall", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Trent Burns", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -2.95, zScores: { pts: -0.649, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.433, ftImpact: -0.978, to: 0.807 } },
          { name: "Jordan Crawford", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Cord Stansberry", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Aaron Rowe", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Jamier Jones", min: 32, pts: 16, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 12, ftm: 2, fta: 5, composite: -1.77, zScores: { pts: 1.278, reb: -0.748, ast: 0.334, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 1.126, ftImpact: -2.046, to: -0.933 } },
          { name: "Mark Mitchell Jr.", min: 23, pts: 11, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 6, fta: 9, composite: -0.89, zScores: { pts: 0.537, reb: -0.404, ast: -0.235, stl: -0.685, blk: 0.85, tpm: 0.146, fgImpact: 0.104, ftImpact: -0.269, to: -0.933 } }
        ]
      }
    },
      {
      id: "401906855",
      line: "NC State Wolfpack 79 @ Tennessee Volunteers 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 79,
        players: [
          { name: "Zymicah Wilkins", min: 25, pts: 7, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: 0.78, zScores: { pts: -0.056, reb: 1.316, ast: 0.902, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: -0.99, ftImpact: -0.534, to: -0.063 } },
          { name: "Ven-Allen Lubin", min: 36, pts: 14, reb: 6, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 6, fga: 12, ftm: 2, fta: 3, composite: 4.62, zScores: { pts: 0.981, reb: 0.972, ast: -0.235, stl: 0.302, blk: 2.177, tpm: -0.61, fgImpact: 0.311, ftImpact: -0.09, to: 0.807 } },
          { name: "Preston Edmead", min: 38, pts: 22, reb: 0, ast: 7, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 6, fta: 7, composite: 8.43, zScores: { pts: 2.167, reb: -1.092, ast: 3.176, stl: 0.302, blk: -0.477, tpm: 2.415, fgImpact: 0.311, ftImpact: 1.687, to: -0.063 } },
          { name: "Paul McNeil Jr.", min: 36, pts: 19, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 13, ftm: 4, fta: 4, composite: 4.71, zScores: { pts: 1.723, reb: -0.748, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 3.171, fgImpact: -0.886, ftImpact: 1.777, to: -0.063 } },
          { name: "R.J. Keene II", min: 24, pts: 0, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: -1.094, reb: 1.316, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: -0.063 } },
          { name: "Robert Jurkovic", min: 8, pts: 0, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: -1.094, reb: 0.284, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Eemeli Yalaho", min: 11, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Darius Adams", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Christian Hammond", min: 20, pts: 17, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 4.3, zScores: { pts: 1.426, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 3.171, fgImpact: 1.022, ftImpact: 0.889, to: -0.063 } }
        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 78,
        players: [
          { name: "DeWayne Brown II", min: 33, pts: 10, reb: 14, ast: 3, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 5.5, zScores: { pts: 0.389, reb: 3.724, ast: 0.902, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: 1.404, ftImpact: 0, to: -1.803 } },
          { name: "Miles Rubin", min: 25, pts: 8, reb: 4, ast: 1, stl: 1, blk: 7, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 10.42, zScores: { pts: 0.092, reb: 0.284, ast: -0.235, stl: 0.302, blk: 8.811, tpm: -0.61, fgImpact: 0.971, ftImpact: 0, to: 0.807 } },
          { name: "Jalen Haralson", min: 28, pts: 21, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 9, fga: 12, ftm: 3, fta: 7, composite: 1.74, zScores: { pts: 2.019, reb: 0.284, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 2.756, ftImpact: -2.58, to: -0.063 } },
          { name: "Juke Harris", min: 21, pts: 8, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: 0.092, reb: -0.748, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.608, ftImpact: 0.889, to: 0.807 } },
          { name: "Terrence Hill Jr.", min: 31, pts: 17, reb: 1, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 4.89, zScores: { pts: 1.426, reb: -0.748, ast: 2.607, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: 1.456, ftImpact: 0.355, to: -0.933 } },
          { name: "Braedan Lue", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Jalen Washington", min: 10, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 4, composite: -7.55, zScores: { pts: -0.945, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -2.49, to: -0.063 } },
          { name: "Troy Henderson", min: 7, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Dai Dai Ames", min: 16, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.352, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.485, ftImpact: 0, to: -0.933 } },
          { name: "Tyler Lundblade", min: 17, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: 0.092, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: 0.919, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401918059",
      line: "Vanderbilt Commodores 87 @ California Golden Bears 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 87,
        players: [
          { name: "Chandler Bing", min: 25, pts: 16, reb: 4, ast: 1, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 9, ftm: 0, fta: 1, composite: 6.58, zScores: { pts: 1.278, reb: 0.284, ast: -0.235, stl: 2.275, blk: 0.85, tpm: 0.902, fgImpact: 2.271, ftImpact: -0.978, to: -0.063 } },
          { name: "Sebastian Williams-Adams", min: 26, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 4, composite: 3.77, zScores: { pts: 1.13, reb: 0.284, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: 1.786, ftImpact: -1.068, to: 0.807 } },
          { name: "Berke Buyuktuncel", min: 30, pts: 10, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.12, zScores: { pts: 0.389, reb: -0.404, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: 0.537, ftImpact: 0.355, to: -0.063 } },
          { name: "Ace Glass", min: 33, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 2.89, zScores: { pts: 1.574, reb: -0.06, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: 0.796, ftImpact: 0, to: -0.063 } },
          { name: "Tyler Tanner", min: 34, pts: 16, reb: 2, ast: 6, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 1, fta: 3, composite: 5.94, zScores: { pts: 1.278, reb: -0.404, ast: 2.607, stl: 1.288, blk: -0.477, tpm: 1.659, fgImpact: 0.692, ftImpact: -1.512, to: 0.807 } },
          { name: "Jackson Sheffield", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: -0.933 } },
          { name: "Bangot Dak", min: 14, pts: 8, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.092, reb: -0.404, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.971, ftImpact: 0, to: 0.807 } },
          { name: "T.O. Barrett", min: 15, pts: 0, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -5.29, zScores: { pts: -1.094, reb: 0.972, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: -1.956, to: -0.063 } },
          { name: "Jayden Leverett", min: 7, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.41, zScores: { pts: -0.797, reb: -0.06, ast: -0.803, stl: -0.685, blk: 3.504, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Ant Brown Jr.", min: 13, pts: 2, reb: 5, ast: 3, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -5.11, zScores: { pts: -0.797, reb: 0.628, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -2.29, ftImpact: 0.889, to: -2.672 } }
        ]
      },
      home: {
        abbr: "Cal", name: "California Golden Bears", score: 70,
        players: [
          { name: "Jake Wilkins", min: 29, pts: 18, reb: 4, ast: 3, stl: 4, blk: 1, to: 2, tpm: 4, fgm: 7, fga: 15, ftm: 0, fta: 2, composite: 6.38, zScores: { pts: 1.574, reb: 0.284, ast: 0.902, stl: 3.262, blk: 0.85, tpm: 2.415, fgImpact: -0.019, ftImpact: -1.956, to: -0.933 } },
          { name: "Sammie Yeanay", min: 15, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -5.31, zScores: { pts: -0.352, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -1.805, ftImpact: 0, to: -0.933 } },
          { name: "Lee Dort", min: 26, pts: 8, reb: 8, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 5, composite: 1.34, zScores: { pts: 0.092, reb: 1.66, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.104, ftImpact: 0.799, to: -0.063 } },
          { name: "Nojus Indrusaitis", min: 32, pts: 10, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 1, fta: 1, composite: 0.11, zScores: { pts: 0.389, reb: 0.284, ast: 2.039, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -2.083, ftImpact: 0.444, to: -0.933 } },
          { name: "Jordan Ross", min: 27, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: -1.37, zScores: { pts: 0.685, reb: 0.284, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.971, ftImpact: 0.799, to: -2.672 } },
          { name: "Dominykas Daubaris", min: 16, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.352, reb: -0.404, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.485, ftImpact: 0, to: -0.063 } },
          { name: "Michael Cooper", min: 28, pts: 7, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 0.62, zScores: { pts: -0.056, reb: 0.972, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.99, ftImpact: 0, to: 0.807 } },
          { name: "Semetri Carr", min: 17, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.649, reb: -0.404, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: -0.063 } },
          { name: "Jovani Ruff", min: 10, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.797, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401921881",
      line: "Maryland Terrapins 66 @ Ohio State Buckeyes 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MD", name: "Maryland Terrapins", score: 66,
        players: [
          { name: "Robert Jennings II", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Pharrel Payne", min: 37, pts: 19, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 8, fga: 11, ftm: 3, fta: 7, composite: 0.3, zScores: { pts: 1.723, reb: 1.316, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 2.323, ftImpact: -2.58, to: -1.803 } },
          { name: "Mike McNair Jr.", min: 37, pts: 15, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.63, zScores: { pts: 1.13, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 3.171, fgImpact: 0.641, ftImpact: 0, to: -0.933 } },
          { name: "Andre Mills", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.62, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: 0, to: -0.063 } },
          { name: "Kaden House", min: 16, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: 0, to: 0.807 } },
          { name: "Tomislav Buljan", min: 25, pts: 8, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: -1.9, zScores: { pts: 0.092, reb: 1.66, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.919, ftImpact: -1.068, to: -0.933 } },
          { name: "Adama Tambedou", min: 3, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.797, reb: 0.284, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: 0, to: 0.807 } },
          { name: "Baba Oladotun", min: 29, pts: 14, reb: 5, ast: 5, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 14, ftm: 0, fta: 2, composite: 3.76, zScores: { pts: 0.981, reb: 0.628, ast: 2.039, stl: 1.288, blk: -0.477, tpm: 0.902, fgImpact: -0.453, ftImpact: -1.956, to: 0.807 } },
          { name: "Austin Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: -0.063 } },
          { name: "Bishop Boswell", min: 35, pts: 8, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.45, zScores: { pts: 0.092, reb: 0.972, ast: 2.039, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: 0.207, ftImpact: 0, to: -0.063 } }
        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 65,
        players: [
          { name: "Andrija Jelavic", min: 31, pts: 12, reb: 6, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 2.88, zScores: { pts: 0.685, reb: 0.972, ast: 0.902, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 1.022, ftImpact: -1.068, to: 0.807 } },
          { name: "Anthony Thompson", min: 13, pts: 3, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.03, zScores: { pts: -0.649, reb: 0.284, ast: -0.803, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: -1.093, ftImpact: 0, to: -0.063 } },
          { name: "Amare Bynum", min: 37, pts: 15, reb: 5, ast: 0, stl: 0, blk: 1, to: 5, tpm: 0, fgm: 7, fga: 10, ftm: 1, fta: 3, composite: -2.66, zScores: { pts: 1.13, reb: 0.628, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 1.889, ftImpact: -1.512, to: -3.542 } },
          { name: "Justin Pippen", min: 31, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -1.51, zScores: { pts: -0.501, reb: 0.284, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -2.238, ftImpact: 0.889, to: -0.063 } },
          { name: "John Mobley Jr.", min: 39, pts: 27, reb: 3, ast: 8, stl: 1, blk: 1, to: 0, tpm: 6, fgm: 6, fga: 15, ftm: 9, fta: 9, composite: 15.64, zScores: { pts: 2.908, reb: -0.06, ast: 3.744, stl: 0.302, blk: 0.85, tpm: 3.928, fgImpact: -0.834, ftImpact: 3.998, to: 0.807 } },
          { name: "Josh Ojianwuna", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -1.094, reb: -0.748, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Ivan Njegovan", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Jimmie Williams", min: 23, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.797, reb: -0.748, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.33, ftImpact: 0, to: -0.933 } },
          { name: "LJ Smith", min: 7, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.797, reb: -1.092, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Curtis Givens III", min: 6, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -1.094, reb: -0.748, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401921822",
      line: "UT Martin Skyhawks 57 @ South Carolina Gamecocks 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTM", name: "UT Martin Skyhawks", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 64,
        players: [
          { name: "Juan Fernandez", min: 36, pts: 14, reb: 8, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 11, ftm: 6, fta: 7, composite: 6.4, zScores: { pts: 0.981, reb: 1.66, ast: 0.334, stl: 0.302, blk: 2.177, tpm: -0.61, fgImpact: -0.938, ftImpact: 1.687, to: 0.807 } },
          { name: "Aleksas Bieliauskas", min: 24, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -0.204, reb: 0.628, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.99, ftImpact: 0, to: -1.803 } },
          { name: "Camden Heide", min: 26, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -0.75, zScores: { pts: -0.352, reb: 0.284, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0.355, to: -0.063 } },
          { name: "Kory Mincy", min: 32, pts: 9, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 10, ftm: 4, fta: 4, composite: 1.84, zScores: { pts: 0.24, reb: 0.628, ast: 1.471, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -2.186, ftImpact: 1.777, to: -0.063 } },
          { name: "Marcus Johnson", min: 29, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: 0.39, zScores: { pts: 1.278, reb: 0.284, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: -0.071, ftImpact: -0.09, to: -0.933 } },
          { name: "Jakub Necas", min: 28, pts: 12, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 6, fta: 6, composite: 3.5, zScores: { pts: 0.685, reb: -0.06, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.155, ftImpact: 2.666, to: -0.063 } },
          { name: "Shane Blakeney", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.68, zScores: { pts: -0.797, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0.889, to: -0.063 } },
          { name: "Davion Hannah", min: 16, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.29, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -1.956, to: 0.807 } }
        ]
      }
    },
      {
      id: "401923396",
      line: "Southern Indiana Screaming Eagles 65 @ Indiana State Sycamores 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USI", name: "Southern Indiana Screaming Eagles", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 64,
        players: [
          { name: "Alessio Calamita", min: 24, pts: 10, reb: 5, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: 1.16, zScores: { pts: 0.389, reb: 0.628, ast: -0.803, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: 0.537, ftImpact: 0.799, to: -0.933 } },
          { name: "Jackson Cooper", min: 27, pts: 11, reb: 7, ast: 7, stl: 3, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 4.29, zScores: { pts: 0.537, reb: 1.316, ast: 3.176, stl: 2.275, blk: 0.85, tpm: -0.61, fgImpact: -0.938, ftImpact: 0.355, to: -2.672 } },
          { name: "Duce Paschal", min: 23, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -0.501, reb: -0.404, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.66, ftImpact: 0, to: -0.933 } },
          { name: "Maguire Mitchell", min: 21, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.204, reb: -0.06, ast: -0.803, stl: -0.685, blk: 0.85, tpm: 0.902, fgImpact: -2.186, ftImpact: 0, to: 0.807 } },
          { name: "Karmani Gregory", min: 36, pts: 9, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: 0.24, reb: -0.748, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -0.938, ftImpact: 0, to: -0.063 } },
          { name: "Kade Speckman", min: 6, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.38, zScores: { pts: -0.945, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: 0.807 } },
          { name: "Aleksa Vlajic", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.797, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Ian Thomas", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Meechie White", min: 27, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 3, composite: -0.08, zScores: { pts: 0.685, reb: -0.404, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 1.022, ftImpact: -1.512, to: 0.807 } },
          { name: "EJ McQuillan", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Chance Puryear", min: 23, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 5, composite: -1.39, zScores: { pts: 0.24, reb: 0.628, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.537, ftImpact: -2.046, to: -0.063 } }
        ]
      }
    },
      {
      id: "401920749",
      line: "Princeton Tigers 72 @ Northeastern Huskies 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: 72,
        players: [
          { name: "Jacob Huggins", min: 23, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -3.05, zScores: { pts: -0.352, reb: -0.06, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.485, ftImpact: -2.49, to: 0.807 } },
          { name: "Malik Abdullahi", min: 19, pts: 4, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.501, reb: 0.972, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: 0, to: -1.803 } },
          { name: "Christopher Kirkpatrick", min: 31, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 3, fta: 3, composite: 0.5, zScores: { pts: 0.685, reb: -0.06, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -1.701, ftImpact: 1.333, to: -0.063 } },
          { name: "Jack Stanton", min: 22, pts: 5, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.83, zScores: { pts: -0.352, reb: -0.748, ast: 0.902, stl: 1.288, blk: -0.477, tpm: 0.146, fgImpact: -0.66, ftImpact: 0, to: -0.933 } },
          { name: "Jackson Hicke", min: 34, pts: 22, reb: 5, ast: 2, stl: 3, blk: 2, to: 4, tpm: 2, fgm: 8, fga: 13, ftm: 4, fta: 4, composite: 9.15, zScores: { pts: 2.167, reb: 0.628, ast: 0.334, stl: 2.275, blk: 2.177, tpm: 0.902, fgImpact: 1.559, ftImpact: 1.777, to: -2.672 } },
          { name: "CJ Happy", min: 12, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.056, reb: -0.06, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.226, ftImpact: 0, to: -0.933 } },
          { name: "Ethan Sabec", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Louis O'Keefe", min: 19, pts: 13, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.34, zScores: { pts: 0.833, reb: 0.284, ast: -0.235, stl: 1.288, blk: -0.477, tpm: 1.659, fgImpact: 1.786, ftImpact: 0, to: -1.803 } },
          { name: "Landon Clark", min: 19, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.48, zScores: { pts: -0.501, reb: -0.06, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.867, ftImpact: 0, to: 0.807 } },
          { name: "Dalen Davis", min: 17, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -7.52, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -2.29, ftImpact: 0, to: -1.803 } }
        ]
      },
      home: {
        abbr: "NE", name: "Northeastern Huskies", score: 77,
        players: [

        ]
      }
    },
      {
      id: "401918078",
      line: "Le Moyne Dolphins 40 @ Clemson Tigers 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LEM", name: "Le Moyne Dolphins", score: 40,
        players: [

        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 64,
        players: [
          { name: "Liutauras Lelevicius", min: 32, pts: 5, reb: 7, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: -0.352, reb: 1.316, ast: -0.235, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: -1.041, ftImpact: 0, to: -0.063 } },
          { name: "Chase Thompson", min: 34, pts: 3, reb: 6, ast: 4, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 2.05, zScores: { pts: -0.649, reb: 0.972, ast: 1.471, stl: 1.288, blk: 0.85, tpm: 0.146, fgImpact: -1.093, ftImpact: 0, to: -0.933 } },
          { name: "Dylan Faulkner", min: 32, pts: 22, reb: 8, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 11, ftm: 4, fta: 5, composite: 7.22, zScores: { pts: 2.167, reb: 1.66, ast: -0.803, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 3.138, ftImpact: 0.799, to: -0.933 } },
          { name: "Ace Buckner", min: 29, pts: 21, reb: 2, ast: 5, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 7, fga: 11, ftm: 4, fta: 4, composite: 5.75, zScores: { pts: 2.019, reb: -0.404, ast: 2.039, stl: 0.302, blk: -0.477, tpm: 1.659, fgImpact: 1.508, ftImpact: 1.777, to: -2.672 } },
          { name: "Cole Certa", min: 27, pts: 3, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -4.46, zScores: { pts: -0.649, reb: -1.092, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -2.238, ftImpact: -0.534, to: -0.063 } },
          { name: "Blake Davidson", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.094, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: -0.063 } },
          { name: "Trent Steinour", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "David Fuchs", min: 12, pts: 6, reb: 8, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: 0.51, zScores: { pts: -0.204, reb: 1.66, ast: -0.235, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: -1.068, to: -0.933 } },
          { name: "Dallas Thomas", min: 24, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.38, zScores: { pts: -0.501, reb: -0.404, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: -0.534, to: -0.933 } },
          { name: "Will Stevens", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Amare James", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401912217",
      line: "American University Eagles 58 @ UCF Knights 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMER", name: "American University Eagles", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 86,
        players: [
          { name: "Churchill Abass", min: 18, pts: 4, reb: 5, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.84, zScores: { pts: -0.501, reb: 0.628, ast: -0.235, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0.889, to: 0.807 } },
          { name: "John Bol", min: 21, pts: 5, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 4, composite: -2.37, zScores: { pts: -0.352, reb: -0.404, ast: -0.235, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: -2.49, to: 0.807 } },
          { name: "Arturo Dean", min: 27, pts: 11, reb: 9, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.54, zScores: { pts: 0.537, reb: 2.004, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.123, ftImpact: 0, to: 0.807 } },
          { name: "Riley Kugel", min: 23, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: 0.685, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.692, ftImpact: 0, to: -1.803 } },
          { name: "Dior Johnson", min: 24, pts: 16, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 0.64, zScores: { pts: 1.278, reb: -0.06, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: -0.019, ftImpact: 0, to: -0.063 } },
          { name: "Dylan Mann", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Lewis Walker", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Jason Asemota", min: 22, pts: 15, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 2, composite: 3.74, zScores: { pts: 1.13, reb: 1.66, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: 1.837, ftImpact: -1.956, to: 0.807 } },
          { name: "Elijah Hulsewe", min: 18, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 3.63, zScores: { pts: 0.685, reb: 0.972, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 2.601, ftImpact: 0, to: 0.807 } },
          { name: "Jahda Swann", min: 16, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.204, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.155, ftImpact: 0, to: -0.063 } },
          { name: "Carmelo Pacheco", min: 20, pts: 0, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -1.094, reb: -0.748, ast: -0.235, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Cayden Vasko", min: 4, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -0.352, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.485, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401909732",
      line: "Wake Forest Demon Deacons 88 @ Massachusetts Minutemen 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 88,
        players: [
          { name: "Gavin Placide", min: 34, pts: 10, reb: 8, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 0.389, reb: 1.66, ast: 0.334, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.641, ftImpact: 0, to: 0.807 } },
          { name: "Antonio Dorn", min: 15, pts: 2, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 3, composite: -2.57, zScores: { pts: -0.797, reb: -0.748, ast: 0.334, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.763, ftImpact: -0.09, to: -0.063 } },
          { name: "Kevair Kennedy", min: 35, pts: 19, reb: 2, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 12, ftm: 7, fta: 9, composite: 3.22, zScores: { pts: 1.723, reb: -0.404, ast: 2.039, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: 0.311, ftImpact: 1.153, to: -1.803 } },
          { name: "Justin Ray", min: 31, pts: 28, reb: 1, ast: 3, stl: 4, blk: 0, to: 2, tpm: 6, fgm: 10, fga: 18, ftm: 2, fta: 3, composite: 10.18, zScores: { pts: 3.056, reb: -0.748, ast: 0.902, stl: 3.262, blk: -0.477, tpm: 3.928, fgImpact: 1.281, ftImpact: -0.09, to: -0.933 } },
          { name: "Jamari McDowell", min: 30, pts: 14, reb: 5, ast: 4, stl: 3, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 7, zScores: { pts: 0.981, reb: 0.628, ast: 1.471, stl: 2.275, blk: -0.477, tpm: 2.415, fgImpact: 0.641, ftImpact: 0, to: -0.933 } },
          { name: "Xander Pintelon", min: 11, pts: 0, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Ring Nyeri", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Vincent Ricchiuti", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.649, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Gallagher Placide", min: 19, pts: 8, reb: 6, ast: 2, stl: 5, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 5.26, zScores: { pts: 0.092, reb: 0.972, ast: 0.334, stl: 4.248, blk: -0.477, tpm: 0.902, fgImpact: 0.104, ftImpact: 0.889, to: -1.803 } },
          { name: "Justin Abson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Anson Beard Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Isaac Carr", min: 17, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.501, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.041, ftImpact: 0, to: 0.807 } }
        ]
      },
      home: {
        abbr: "MASS", name: "Massachusetts Minutemen", score: 59,
        players: [

        ]
      }
    },
      {
      id: "401925823",
      line: "North Alabama Lions 78 @ Charlotte 49ers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNA", name: "North Alabama Lions", score: 78,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 89,
        players: [
          { name: "Arden Conyers", min: 22, pts: 19, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 7, ftm: 5, fta: 6, composite: 3.18, zScores: { pts: 1.723, reb: -0.404, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 2.415, fgImpact: 1.404, ftImpact: 1.243, to: -1.803 } },
          { name: "Dylan Grant", min: 30, pts: 12, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.49, zScores: { pts: 0.685, reb: 0.628, ast: -0.235, stl: -0.685, blk: 0.85, tpm: 0.902, fgImpact: 1.404, ftImpact: 0, to: -0.063 } },
          { name: "Peyton Marshall", min: 18, pts: 5, reb: 2, ast: 0, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 3.01, zScores: { pts: -0.352, reb: -0.404, ast: -0.803, stl: 2.275, blk: 2.177, tpm: -0.61, fgImpact: 0.433, ftImpact: 0.355, to: -0.063 } },
          { name: "Keyshuan Tillery", min: 32, pts: 19, reb: 5, ast: 7, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 7, fta: 10, composite: 10.23, zScores: { pts: 1.723, reb: 0.628, ast: 3.176, stl: 2.275, blk: -0.477, tpm: 0.902, fgImpact: 1.022, ftImpact: 0.175, to: 0.807 } },
          { name: "Chaze Harris", min: 27, pts: 10, reb: 3, ast: 5, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 0.46, zScores: { pts: 0.389, reb: -0.06, ast: 2.039, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.226, ftImpact: 1.777, to: -2.672 } },
          { name: "Miguel Allen", min: 6, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -2.85, zScores: { pts: -0.649, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0.355, to: 0.807 } },
          { name: "Jayden Fort", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Tyler McKinley", min: 17, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.92, zScores: { pts: -0.649, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.433, ftImpact: -0.534, to: 0.807 } },
          { name: "Michael Walz", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Frank Oguche", min: 17, pts: 9, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: 0.24, reb: -0.748, ast: -0.803, stl: 0.302, blk: 0.85, tpm: 1.659, fgImpact: 0.155, ftImpact: 0, to: -0.063 } },
          { name: "Dorian Finister", min: 21, pts: 9, reb: 8, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 1, composite: -0.19, zScores: { pts: 0.24, reb: 1.66, ast: 0.334, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: -0.938, ftImpact: -0.978, to: -1.803 } }
        ]
      }
    },
      {
      id: "401925776",
      line: "Davidson Wildcats 98 @ Charleston Cougars 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "David", name: "Davidson Wildcats", score: 98,
        players: [
          { name: "Josh Scovens", min: 27, pts: 13, reb: 9, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 4.48, zScores: { pts: 0.833, reb: 2.004, ast: 0.902, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: -0.071, ftImpact: -0.534, to: 0.807 } },
          { name: "Jackson Keith", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Ian Platteeuw", min: 28, pts: 17, reb: 9, ast: 7, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 4, fta: 8, composite: 6.78, zScores: { pts: 1.426, reb: 2.004, ast: 3.176, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: 1.074, ftImpact: -2.136, to: -0.063 } },
          { name: "Sam Brown", min: 31, pts: 23, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 8, fga: 13, ftm: 1, fta: 2, composite: 7.65, zScores: { pts: 2.315, reb: 0.284, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 3.928, fgImpact: 1.559, ftImpact: -0.534, to: -0.063 } },
          { name: "Nick Janowski", min: 34, pts: 20, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 8, fga: 17, ftm: 0, fta: 0, composite: 5, zScores: { pts: 1.871, reb: 0.284, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 2.415, fgImpact: 0.033, ftImpact: 0, to: 0.807 } },
          { name: "Tom Stoiber", min: 13, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.352, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.278, ftImpact: 0, to: 0.807 } },
          { name: "JaQualon Roberts", min: 11, pts: 0, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Eetu Heinonen", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.37, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Nick Coval", min: 11, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.74, zScores: { pts: -0.649, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: 0.807 } },
          { name: "John Carter Jr.", min: 20, pts: 15, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 5.55, zScores: { pts: 1.13, reb: 0.284, ast: -0.803, stl: 1.288, blk: -0.477, tpm: 3.171, fgImpact: 1.022, ftImpact: 0, to: -0.063 } }
        ]
      },
      home: {
        abbr: "COFC", name: "Charleston Cougars", score: 79,
        players: [

        ]
      }
    },
      {
      id: "401920240",
      line: "Maine Maritime Mariners 61 @ Dartmouth Big Green 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UMMA", name: "Maine Maritime Mariners", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 98,
        players: [
          { name: "Patrick Tivnan Jr.", min: 15, pts: 11, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 0.16, zScores: { pts: 0.537, reb: 0.972, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: -0.556, ftImpact: -0.534, to: 0.807 } },
          { name: "Anton Strelnikov", min: 16, pts: 8, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: -0.62, zScores: { pts: 0.092, reb: -1.092, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.537, ftImpact: -0.09, to: 0.807 } },
          { name: "Cam Hiatt", min: 18, pts: 12, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 5.57, zScores: { pts: 0.685, reb: -0.404, ast: 0.902, stl: 1.288, blk: -0.477, tpm: 1.659, fgImpact: -0.226, ftImpact: 1.333, to: 0.807 } },
          { name: "Landon Williams", min: 19, pts: 0, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -1.094, reb: 1.316, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: 0, to: -0.063 } },
          { name: "Cameron McNamee", min: 20, pts: 12, reb: 9, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 6, fta: 7, composite: 3.86, zScores: { pts: 0.685, reb: 2.004, ast: 0.334, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: -0.99, ftImpact: 1.687, to: -0.063 } },
          { name: "Jake Pollack", min: 12, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: 0.092, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: 0.155, ftImpact: 0, to: 0.807 } },
          { name: "Tyler Garrett", min: 16, pts: 12, reb: 13, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 3, fta: 10, composite: -0.73, zScores: { pts: 0.685, reb: 3.38, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 1.734, ftImpact: -5.514, to: 0.807 } },
          { name: "Dan Civello", min: 17, pts: 17, reb: 2, ast: 3, stl: 0, blk: 2, to: 0, tpm: 4, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 8.32, zScores: { pts: 1.426, reb: -0.404, ast: 0.902, stl: -0.685, blk: 2.177, tpm: 2.415, fgImpact: 2.219, ftImpact: -0.534, to: 0.807 } },
          { name: "Acen Jimenez", min: 19, pts: 0, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -1.094, reb: -0.748, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: 0, to: -0.933 } },
          { name: "CJ Aldrich III", min: 13, pts: 0, reb: 3, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -1.094, reb: -0.06, ast: 1.471, stl: 1.288, blk: -0.477, tpm: -0.61, fgImpact: -1.527, ftImpact: 0, to: -0.933 } },
          { name: "Nikola Abusara", min: 16, pts: 7, reb: 5, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.21, zScores: { pts: -0.056, reb: 0.628, ast: -0.235, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 0.155, ftImpact: -0.534, to: -0.933 } },
          { name: "Ben Brown", min: 19, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 0.88, zScores: { pts: 0.537, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: -0.99, ftImpact: 0.889, to: 0.807 } }
        ]
      }
    },
      {
      id: "401919009",
      line: "Louisiana Ragin' Cajuns 78 @ Tulane Green Wave 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UL", name: "Louisiana Ragin' Cajuns", score: 78,
        players: [

        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 73,
        players: [
          { name: "Tyler Ringgold", min: 25, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -5.01, zScores: { pts: -0.204, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.041, ftImpact: -1.068, to: -0.063 } },
          { name: "Ryan Blount", min: 25, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.34, zScores: { pts: -0.649, reb: -0.06, ast: -0.803, stl: -0.685, blk: 0.85, tpm: 0.146, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Krystian Lewis", min: 36, pts: 19, reb: 2, ast: 2, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 4, fga: 8, ftm: 9, fta: 12, composite: 2.31, zScores: { pts: 1.723, reb: -0.404, ast: 0.334, stl: 0.302, blk: 0.85, tpm: 0.902, fgImpact: 0.207, ftImpact: 1.064, to: -2.672 } },
          { name: "Josiah Moore", min: 30, pts: 13, reb: 3, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 6, composite: 6.15, zScores: { pts: 0.833, reb: -0.06, ast: 2.039, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 0.971, ftImpact: 1.243, to: -0.063 } },
          { name: "KJ Greene", min: 35, pts: 10, reb: 2, ast: 6, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 5, composite: 4.56, zScores: { pts: 0.389, reb: -0.404, ast: 2.607, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 0.919, ftImpact: 0.799, to: -0.933 } },
          { name: "Joah Chappelle", min: 22, pts: 5, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 5, composite: -1.99, zScores: { pts: -0.352, reb: 0.972, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: -0.624, to: -0.063 } },
          { name: "Carson Schwieger", min: 8, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 3, composite: -1.19, zScores: { pts: -0.649, reb: -1.092, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 1.333, to: 0.807 } },
          { name: "TJ Nadeau", min: 19, pts: 14, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.07, zScores: { pts: 0.981, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 2.415, fgImpact: -0.123, ftImpact: 0, to: -0.063 } }
        ]
      }
    },
      {
      id: "401911340",
      line: "Navy Midshipmen 74 @ Air Force Falcons 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NAVY", name: "Navy Midshipmen", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "AF", name: "Air Force Falcons", score: 88,
        players: [
          { name: "Lucas Hobin", min: 25, pts: 9, reb: 2, ast: 1, stl: 4, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: 3.79, zScores: { pts: 0.24, reb: -0.404, ast: -0.235, stl: 3.262, blk: -0.477, tpm: 0.902, fgImpact: -0.66, ftImpact: 0.355, to: 0.807 } },
          { name: "Brendan Martin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Caleb Walker", min: 33, pts: 19, reb: 13, ast: 2, stl: 1, blk: 0, to: 7, tpm: 0, fgm: 7, fga: 10, ftm: 5, fta: 7, composite: 1.52, zScores: { pts: 1.723, reb: 3.38, ast: 0.334, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 1.889, ftImpact: 0.265, to: -5.282 } },
          { name: "Grant Best", min: 23, pts: 13, reb: 9, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 7, fta: 10, composite: 1.21, zScores: { pts: 0.833, reb: 2.004, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.99, ftImpact: 0.175, to: -0.933 } },
          { name: "Kam Sanders", min: 27, pts: 20, reb: 2, ast: 6, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 7, fga: 14, ftm: 4, fta: 7, composite: 1.33, zScores: { pts: 1.871, reb: -0.404, ast: 2.607, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: 0.363, ftImpact: -1.157, to: -2.672 } },
          { name: "Mayson Thomas", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Eli Robinson", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Josh Gatete", min: 24, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -1.094, reb: -0.404, ast: -0.803, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Ethan Greenberg", min: 22, pts: 17, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 4.19, zScores: { pts: 1.426, reb: -0.748, ast: -0.235, stl: 1.288, blk: -0.477, tpm: 3.171, fgImpact: 0.692, ftImpact: 0, to: -0.933 } },
          { name: "Justin Hinds", min: 19, pts: 8, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: 1.43, zScores: { pts: 0.092, reb: 0.972, ast: -0.803, stl: 0.302, blk: 0.85, tpm: 0.902, fgImpact: 0.155, ftImpact: -0.978, to: -0.063 } },
          { name: "A.J. Patterson", min: 16, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.797, reb: -0.748, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401911257",
      line: "Southeast Missouri State Redhawks 73 @ Saint Louis Billikens 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SEMO", name: "Southeast Missouri State Redhawks", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 98,
        players: [
          { name: "Jax Kerr", min: 18, pts: 5, reb: 7, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 2.06, zScores: { pts: -0.352, reb: 1.316, ast: -0.235, stl: -0.685, blk: 3.504, tpm: -0.61, fgImpact: -0.278, ftImpact: -0.534, to: -0.063 } },
          { name: "Ishan Sharma", min: 30, pts: 13, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 6, fta: 7, composite: 2.02, zScores: { pts: 0.833, reb: -0.404, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.226, ftImpact: 1.687, to: 0.807 } },
          { name: "Cam Hutson", min: 28, pts: 8, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: -2.09, zScores: { pts: 0.092, reb: -0.748, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.919, ftImpact: 0.889, to: -1.803 } },
          { name: "Quentin Jones", min: 32, pts: 17, reb: 6, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 4, fta: 5, composite: 6.98, zScores: { pts: 1.426, reb: 0.972, ast: 1.471, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: 1.074, ftImpact: 0.799, to: -0.063 } },
          { name: "Kellen Thames", min: 29, pts: 20, reb: 9, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 9, fga: 14, ftm: 2, fta: 5, composite: 4.14, zScores: { pts: 1.871, reb: 2.004, ast: -0.803, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 1.993, ftImpact: -2.046, to: -0.063 } },
          { name: "Alon Michaeli", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Badara Diakite", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.34, zScores: { pts: -0.945, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: -0.534, to: 0.807 } },
          { name: "Jamison White", min: 5, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: -0.18, zScores: { pts: -0.056, reb: 0.284, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.919, ftImpact: 0.444, to: 0.807 } },
          { name: "Sheek Pearson", min: 9, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.501, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.867, ftImpact: 0, to: 0.807 } },
          { name: "Elijah Strong", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Yousaf Ahmad", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Luke Laczkowski", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Amari McCottry", min: 17, pts: 12, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 6, fta: 6, composite: 1.6, zScores: { pts: 0.685, reb: -0.404, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.608, ftImpact: 2.666, to: -0.063 } },
          { name: "Jermel Thomas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Trey Green", min: 19, pts: 11, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.9, zScores: { pts: 0.537, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 1.659, fgImpact: -0.608, ftImpact: 0.889, to: 0.807 } }
        ]
      }
    },
      {
      id: "401928860",
      line: "Calumet St. Joseph Crimson Wave 47 @ UIC Flames 131 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CSJ", name: "Calumet St. Joseph Crimson Wave", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "UIC", name: "UIC Flames", score: 131,
        players: [
          { name: "DJ Hudson", min: 16, pts: 10, reb: 10, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.63, zScores: { pts: 0.389, reb: 2.348, ast: 0.334, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 1.404, ftImpact: 0, to: -0.063 } },
          { name: "Rashund Washington Jr.", min: 21, pts: 13, reb: 6, ast: 6, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 0, fta: 2, composite: 4.5, zScores: { pts: 0.833, reb: 0.972, ast: 2.607, stl: 1.288, blk: 0.85, tpm: 0.146, fgImpact: 0.692, ftImpact: -1.956, to: -0.933 } },
          { name: "Mekhi Lowery", min: 20, pts: 12, reb: 8, ast: 5, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 9.54, zScores: { pts: 0.685, reb: 1.66, ast: 2.039, stl: 2.275, blk: 0.85, tpm: -0.61, fgImpact: 1.837, ftImpact: 0, to: 0.807 } },
          { name: "Benny Gealer", min: 18, pts: 20, reb: 2, ast: 6, stl: 5, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 8.87, zScores: { pts: 1.871, reb: -0.404, ast: 2.607, stl: 4.248, blk: -0.477, tpm: 2.415, fgImpact: 0.414, ftImpact: 0, to: -1.803 } },
          { name: "Gabe Cupps", min: 18, pts: 10, reb: 2, ast: 3, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.24, zScores: { pts: 0.389, reb: -0.404, ast: 0.902, stl: 2.275, blk: -0.477, tpm: 0.902, fgImpact: 0.589, ftImpact: 0, to: -0.933 } },
          { name: "Dikembe Shaw", min: 18, pts: 12, reb: 7, ast: 1, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 5.99, zScores: { pts: 0.685, reb: 1.316, ast: -0.235, stl: 2.275, blk: 0.85, tpm: 0.902, fgImpact: 0.259, ftImpact: 0, to: -0.063 } },
          { name: "Nano Barrantes", min: 11, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.37, zScores: { pts: -0.797, reb: 0.628, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.433, ftImpact: 0, to: 0.807 } },
          { name: "Lucas Scroggins", min: 21, pts: 10, reb: 9, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 3, composite: 2.43, zScores: { pts: 0.389, reb: 2.004, ast: -0.235, stl: 0.302, blk: 2.177, tpm: -0.61, fgImpact: 1.404, ftImpact: -2.934, to: -0.063 } },
          { name: "Jayce Nathaniel", min: 16, pts: 21, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 9, fga: 10, ftm: 3, fta: 5, composite: 6.17, zScores: { pts: 2.019, reb: 1.316, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 3.519, ftImpact: -0.624, to: 0.807 } },
          { name: "Mario Wooden Jr.", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.17, zScores: { pts: -0.797, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: 0, to: -0.063 } },
          { name: "Elijah Garrett", min: 18, pts: 8, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 6, fta: 6, composite: 4.31, zScores: { pts: 0.092, reb: -0.404, ast: 3.176, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: -1.475, ftImpact: 2.666, to: -0.933 } },
          { name: "Ahmad Henderson II", min: 17, pts: 11, reb: 4, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.81, zScores: { pts: 0.537, reb: 0.284, ast: 0.334, stl: 2.275, blk: -0.477, tpm: 0.146, fgImpact: 0.641, ftImpact: 0, to: -0.933 } }
        ]
      }
    },
      {
      id: "401902284",
      line: "Butler Bulldogs 80 @ North Carolina Tar Heels 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Butl", name: "Butler Bulldogs", score: 80,
        players: [
          { name: "Asim Djulovic", min: 32, pts: 7, reb: 5, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: 1.48, zScores: { pts: -0.056, reb: 0.628, ast: -0.235, stl: -0.685, blk: 2.177, tpm: 0.146, fgImpact: -2.186, ftImpact: 0.889, to: 0.807 } },
          { name: "Samis Calderon", min: 23, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.08, zScores: { pts: 0.092, reb: 0.284, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 1.352, ftImpact: 0, to: -0.063 } },
          { name: "Drayton Jones", min: 28, pts: 2, reb: 7, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: -0.797, reb: 1.316, ast: 0.334, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.33, ftImpact: 0, to: -0.063 } },
          { name: "Eduardo Klafke", min: 30, pts: 15, reb: 8, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 15, ftm: 4, fta: 4, composite: 5.7, zScores: { pts: 1.13, reb: 1.66, ast: 0.902, stl: 2.275, blk: -0.477, tpm: 0.146, fgImpact: -1.649, ftImpact: 1.777, to: -0.063 } },
          { name: "Jalen Jackson", min: 36, pts: 23, reb: 2, ast: 6, stl: 3, blk: 0, to: 6, tpm: 3, fgm: 9, fga: 19, ftm: 2, fta: 2, composite: 4.54, zScores: { pts: 2.315, reb: -0.404, ast: 2.607, stl: 2.275, blk: -0.477, tpm: 1.659, fgImpact: 0.085, ftImpact: 0.889, to: -4.412 } },
          { name: "Treyson Anderson", min: 21, pts: 11, reb: 5, ast: 1, stl: 1, blk: 2, to: 1, tpm: 3, fgm: 4, fga: 15, ftm: 0, fta: 0, composite: 2.54, zScores: { pts: 0.537, reb: 0.628, ast: -0.235, stl: 0.302, blk: 2.177, tpm: 1.659, fgImpact: -2.464, ftImpact: 0, to: -0.063 } },
          { name: "Samu Adler", min: 19, pts: 14, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 1, composite: 3.15, zScores: { pts: 0.981, reb: 0.628, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 1.837, ftImpact: 0.444, to: -0.063 } },
          { name: "Baron Walker", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Jordan Ellerbee", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.24, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: -0.063 } }
        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 84,
        players: [
          { name: "Maximo Adams", min: 17, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -1.094, reb: -0.06, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Jarin Stevenson", min: 29, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 1, composite: -2.87, zScores: { pts: -0.501, reb: 0.284, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.041, ftImpact: -0.978, to: 0.807 } },
          { name: "Sayon Keita", min: 25, pts: 11, reb: 10, ast: 0, stl: 2, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 3, composite: 3.31, zScores: { pts: 0.537, reb: 2.348, ast: -0.803, stl: 1.288, blk: 3.504, tpm: -0.61, fgImpact: -0.504, ftImpact: -1.512, to: -0.933 } },
          { name: "Matt Able", min: 32, pts: 8, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: -0.12, zScores: { pts: 0.092, reb: -0.404, ast: -0.235, stl: 2.275, blk: -0.477, tpm: 0.146, fgImpact: -1.805, ftImpact: 0.355, to: -0.063 } },
          { name: "Terrence Brown", min: 31, pts: 28, reb: 6, ast: 1, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 9, fga: 16, ftm: 9, fta: 11, composite: 9.4, zScores: { pts: 3.056, reb: 0.972, ast: -0.235, stl: 2.275, blk: 0.85, tpm: 0.146, fgImpact: 1.23, ftImpact: 2.042, to: -0.933 } },
          { name: "Alex Samodurov", min: 11, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2, zScores: { pts: -0.501, reb: -0.748, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.33, ftImpact: 0.889, to: -0.063 } },
          { name: "Cameron Fens", min: 14, pts: 8, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: 0.092, reb: 1.66, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.589, ftImpact: 0, to: 0.807 } },
          { name: "Jaydon Young", min: 18, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: 0.537, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: 0.207, ftImpact: 0, to: -0.063 } },
          { name: "Angelo Brizzi", min: 23, pts: 10, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 6, fta: 7, composite: 1.53, zScores: { pts: 0.389, reb: -0.404, ast: 1.471, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: 1.687, to: -0.933 } }
        ]
      }
    },
      {
      id: "401911315",
      line: "Brown Bears 65 @ Central Connecticut Blue Devils 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brown", name: "Brown Bears", score: 65,
        players: [
          { name: "N'famara Dabo", min: 24, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 3, composite: -2.77, zScores: { pts: -0.352, reb: -0.748, ast: -0.803, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: -1.041, ftImpact: -1.512, to: 0.807 } },
          { name: "Timmy Bollin", min: 32, pts: 6, reb: 7, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -1.29, zScores: { pts: -0.204, reb: 1.316, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.608, ftImpact: -0.978, to: -0.933 } },
          { name: "Brady Loughlin", min: 22, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: -0.204, reb: 0.628, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: -1.041, ftImpact: 0, to: 0.807 } },
          { name: "Isaiah Langham", min: 10, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 6, composite: -4.26, zScores: { pts: -0.501, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: -0.179, to: -0.063 } },
          { name: "Jeremiah Jenkins", min: 33, pts: 15, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 4, fta: 5, composite: 1.8, zScores: { pts: 1.13, reb: -0.404, ast: 0.902, stl: 0.302, blk: 0.85, tpm: 0.146, fgImpact: -0.123, ftImpact: 0.799, to: -1.803 } },
          { name: "Wyatt DeGraaf", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.501, reb: -0.06, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.104, ftImpact: 0, to: -0.063 } },
          { name: "Kenneth Francis Jr.", min: 32, pts: 13, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 3, composite: 4.1, zScores: { pts: 0.833, reb: 0.972, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 1.022, ftImpact: 1.333, to: 0.807 } },
          { name: "Ray Cuevas", min: 12, pts: 0, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -1.094, reb: -0.06, ast: -0.235, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -1.145, ftImpact: 0, to: 0.807 } },
          { name: "Jerrell Barron Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Adrian Uchidiuno", min: 12, pts: 9, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: 0.24, reb: -0.748, ast: -0.803, stl: 1.288, blk: -0.477, tpm: 0.146, fgImpact: 0.207, ftImpact: 0, to: 0.807 } },
          { name: "Malcolm Wrisby-Jefferson", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -0.649, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: -0.933 } }
        ]
      },
      home: {
        abbr: "CCSU", name: "Central Connecticut Blue Devils", score: 76,
        players: [

        ]
      }
    },
      {
      id: "401929364",
      line: "North Dakota State Bison 95 @ Washington State Cougars 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 95,
        players: [

        ]
      },
      home: {
        abbr: "WaSt", name: "Washington State Cougars", score: 86,
        players: [
          { name: "Ronnie Harrison", min: 36, pts: 17, reb: 10, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 13, ftm: 0, fta: 1, composite: 2.17, zScores: { pts: 1.426, reb: 2.348, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 1.559, ftImpact: -0.978, to: -0.933 } },
          { name: "Ladji Dembele", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 4, composite: -2.39, zScores: { pts: -0.501, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.145, ftImpact: 1.777, to: 0.807 } },
          { name: "Lazerek Houston", min: 28, pts: 10, reb: 2, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: 1.69, zScores: { pts: 0.389, reb: -0.404, ast: 3.176, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: -0.174, ftImpact: -0.978, to: -0.063 } },
          { name: "Sebastian Akins", min: 27, pts: 10, reb: 2, ast: 5, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: 0.389, reb: -0.404, ast: 2.039, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: 0.589, ftImpact: 0, to: -0.933 } },
          { name: "Jaylen Harrell", min: 23, pts: 15, reb: 2, ast: 4, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 7, fta: 8, composite: 3.85, zScores: { pts: 1.13, reb: -0.404, ast: 1.471, stl: -0.685, blk: 0.85, tpm: 0.902, fgImpact: -0.608, ftImpact: 2.132, to: -0.933 } },
          { name: "Mohamed Sankhe", min: 11, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.06, zScores: { pts: -0.649, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: -0.534, to: -0.933 } },
          { name: "Dominik Robinson", min: 11, pts: 1, reb: 1, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: 0.97, zScores: { pts: -0.945, reb: -0.748, ast: 0.902, stl: 0.302, blk: 2.177, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: 0.807 } },
          { name: "Fraser Roxburgh", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Tyler Kropp", min: 6, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -0.797, reb: -0.748, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: -0.933 } },
          { name: "RJ Jones", min: 21, pts: 12, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.68, zScores: { pts: 0.685, reb: -0.404, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 2.415, fgImpact: 0.589, ftImpact: 0, to: 0.807 } },
          { name: "Jamari Phillips", min: 24, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 1, composite: -0.05, zScores: { pts: 0.685, reb: -0.06, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: -0.123, ftImpact: -0.978, to: -0.063 } }
        ]
      }
    },
      {
      id: "401925833",
      line: "Mississippi Valley State Delta Devils 60 @ North Texas Mean Green 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 67,
        players: [
          { name: "Ousmane Ndour", min: 21, pts: 9, reb: 7, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 4, composite: 1.22, zScores: { pts: 0.24, reb: 1.316, ast: 0.334, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: -0.174, ftImpact: -2.49, to: 0.807 } },
          { name: "Reece Robinson", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.93, zScores: { pts: -0.797, reb: -0.748, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.052, ftImpact: 0, to: 0.807 } },
          { name: "Je'Shawn Stevenson", min: 35, pts: 16, reb: 7, ast: 3, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 4.16, zScores: { pts: 1.278, reb: 1.316, ast: 0.902, stl: -0.685, blk: 0.85, tpm: 1.659, fgImpact: 0.311, ftImpact: -0.534, to: -0.933 } },
          { name: "Amar Amkou", min: 28, pts: 13, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 1.76, zScores: { pts: 0.833, reb: 1.316, ast: -0.235, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: -0.123, ftImpact: 0.355, to: -0.933 } },
          { name: "Cash Chavis", min: 30, pts: 4, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -0.501, reb: 0.628, ast: 0.902, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -2.568, ftImpact: 0, to: -0.933 } },
          { name: "TJ Crumble", min: 15, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.501, reb: 0.284, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.66, ftImpact: 0, to: -0.063 } },
          { name: "Braylon Barnes", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Aeneas Alexander", min: 12, pts: 13, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: 0.833, reb: 0.628, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 1.659, fgImpact: 0.641, ftImpact: 0, to: -0.933 } },
          { name: "EJ Horton", min: 23, pts: 3, reb: 0, ast: 3, stl: 3, blk: 2, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: -0.649, reb: -1.092, ast: 0.902, stl: 2.275, blk: 2.177, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: -1.803 } },
          { name: "Cole Franklin", min: 28, pts: 3, reb: 7, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: 3.69, zScores: { pts: -0.649, reb: 1.316, ast: 0.334, stl: 1.288, blk: 2.177, tpm: -0.61, fgImpact: 0.433, ftImpact: -0.534, to: -0.063 } }
        ]
      }
    },
      {
      id: "401920812",
      line: "Arkansas-Pine Bluff Golden Lions 42 @ Texas A&M Aggies 120 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAPB", name: "Arkansas-Pine Bluff Golden Lions", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 120,
        players: [
          { name: "Jalen Shelley", min: 16, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 4, composite: -0.12, zScores: { pts: 0.685, reb: -0.06, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 1.404, ftImpact: -1.068, to: -0.063 } },
          { name: "Mackenzie Mgbako", min: 17, pts: 13, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 4.75, zScores: { pts: 0.833, reb: 1.66, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: 0.259, ftImpact: 0.889, to: 0.807 } },
          { name: "Zach Clemence", min: 11, pts: 3, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: 0.68, zScores: { pts: -0.649, reb: 0.284, ast: -0.235, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: -0.763, ftImpact: 0.355, to: 0.807 } },
          { name: "Jordan Pope", min: 17, pts: 19, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 4, ftm: 7, fta: 8, composite: 5.45, zScores: { pts: 1.723, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 2.415, fgImpact: 1.734, ftImpact: 2.132, to: -0.063 } },
          { name: "Jalen Reece", min: 18, pts: 4, reb: 2, ast: 7, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: 1.71, zScores: { pts: -0.501, reb: -0.404, ast: 3.176, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -1.475, ftImpact: 0.889, to: 0.807 } },
          { name: "Josh Irving", min: 13, pts: 17, reb: 7, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 7, fta: 10, composite: 5.59, zScores: { pts: 1.426, reb: 1.316, ast: -0.803, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: 1.786, ftImpact: 0.175, to: 0.807 } },
          { name: "Preston Clark", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Jamie Vinson", min: 11, pts: 0, reb: 4, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: -1.094, reb: 0.284, ast: -0.235, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Chris McDermott", min: 10, pts: 0, reb: 7, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.12, zScores: { pts: -1.094, reb: 1.316, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: -1.956, to: -1.803 } },
          { name: "Cade Phillips", min: 12, pts: 6, reb: 4, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: 0.58, zScores: { pts: -0.204, reb: 0.284, ast: -0.235, stl: 0.302, blk: 2.177, tpm: -0.61, fgImpact: 0.867, ftImpact: -1.068, to: -0.933 } },
          { name: "Kyle Moran", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Neiko Mundey", min: 15, pts: 8, reb: 4, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.29, zScores: { pts: 0.092, reb: 0.284, ast: -0.803, stl: 2.275, blk: -0.477, tpm: -0.61, fgImpact: 0.589, ftImpact: 0, to: -0.063 } },
          { name: "Lukas Walls", min: 15, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 3.7, zScores: { pts: 0.685, reb: -0.404, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: -0.226, ftImpact: 1.777, to: 0.807 } },
          { name: "Tyshawn Archie", min: 14, pts: 12, reb: 1, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 5, fta: 5, composite: 3.82, zScores: { pts: 0.685, reb: -0.748, ast: 0.334, stl: 1.288, blk: -0.477, tpm: 0.146, fgImpact: 1.3, ftImpact: 2.221, to: -0.933 } },
          { name: "Jeremiah Green", min: 13, pts: 8, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -0.07, zScores: { pts: 0.092, reb: -0.748, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 0.104, ftImpact: 0.355, to: 0.807 } },
          { name: "Rylan Griffen", min: 14, pts: 6, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -0.204, reb: -1.092, ast: -0.235, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: 0.155, ftImpact: 0, to: -0.063 } }
        ]
      }
    },
      {
      id: "401920800",
      line: "Eastern Kentucky Colonels 60 @ Auburn Tigers 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EKU", name: "Eastern Kentucky Colonels", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: 95,
        players: [
          { name: "Adam Olsen", min: 20, pts: 18, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 5, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 8.27, zScores: { pts: 1.574, reb: -0.748, ast: -0.803, stl: 0.302, blk: 0.85, tpm: 3.171, fgImpact: 1.786, ftImpact: 1.333, to: 0.807 } },
          { name: "Thomas Dowd", min: 21, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 3, composite: -3.77, zScores: { pts: -0.352, reb: 0.628, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: -1.512, to: -0.063 } },
          { name: "Narcisse Ngoy", min: 24, pts: 17, reb: 14, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 8, fga: 8, ftm: 1, fta: 5, composite: 5.62, zScores: { pts: 1.426, reb: 3.724, ast: -0.803, stl: -0.685, blk: 3.504, tpm: -0.61, fgImpact: 3.468, ftImpact: -3.468, to: -0.933 } },
          { name: "Kevin Overton", min: 20, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.23, zScores: { pts: 0.537, reb: -0.404, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: 0.971, ftImpact: 0.889, to: -0.063 } },
          { name: "Tahaad Pettiford", min: 15, pts: 5, reb: 4, ast: 6, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 2.59, zScores: { pts: -0.352, reb: 0.284, ast: 2.607, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: 0.104, ftImpact: -0.534, to: -0.063 } },
          { name: "Owen Freeman", min: 19, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.2, zScores: { pts: -0.352, reb: 0.628, ast: 0.334, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: 0.355, to: -0.063 } },
          { name: "Bukky Oboye", min: 16, pts: 8, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.64, zScores: { pts: 0.092, reb: -0.748, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 1.734, ftImpact: 0, to: 0.807 } },
          { name: "Caleb Williams", min: 20, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.352, reb: -0.748, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.278, ftImpact: 0, to: -0.063 } },
          { name: "George Kimble III", min: 25, pts: 3, reb: 2, ast: 8, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 0.86, zScores: { pts: -0.649, reb: -0.404, ast: 3.744, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.33, ftImpact: -0.534, to: 0.807 } },
          { name: "Kolby King", min: 20, pts: 18, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 5, fta: 5, composite: 5.78, zScores: { pts: 1.574, reb: -1.092, ast: -0.235, stl: 0.302, blk: -0.477, tpm: 1.659, fgImpact: 1.022, ftImpact: 2.221, to: 0.807 } }
        ]
      }
    },
      {
      id: "401920311",
      line: "Murray State Racers 88 @ Georgia Tech Yellow Jackets 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mur", name: "Murray State Racers", score: 88,
        players: [
          { name: "Brigham Rogers", min: 30, pts: 5, reb: 8, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 4.35, zScores: { pts: -0.352, reb: 1.66, ast: 0.902, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: 0.433, ftImpact: 0.355, to: 0.807 } },
          { name: "Talis Soulhac", min: 21, pts: 11, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: 3.73, zScores: { pts: 0.537, reb: -0.06, ast: -0.235, stl: 1.288, blk: -0.477, tpm: 0.902, fgImpact: -0.278, ftImpact: 1.243, to: 0.807 } },
          { name: "Roman Domon", min: 34, pts: 34, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 9, fga: 18, ftm: 12, fta: 14, composite: 6.99, zScores: { pts: 3.946, reb: 0.284, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 2.415, fgImpact: 0.466, ftImpact: 3.375, to: -2.672 } },
          { name: "Brayden Shorter", min: 20, pts: 3, reb: 1, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.649, reb: -0.748, ast: -0.803, stl: 1.288, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: -0.933 } },
          { name: "Lachlan Crate", min: 20, pts: 6, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 1, composite: 0.22, zScores: { pts: -0.204, reb: 0.628, ast: -0.803, stl: -0.685, blk: 2.177, tpm: 0.146, fgImpact: -1.423, ftImpact: 0.444, to: -0.063 } },
          { name: "Jonas Boulefaa", min: 8, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.094, reb: 1.316, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: -0.063 } },
          { name: "Pavle Nikolic", min: 11, pts: 6, reb: 1, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: -0.204, reb: -0.748, ast: -0.803, stl: -0.685, blk: 2.177, tpm: 0.902, fgImpact: 0.867, ftImpact: 0, to: -0.063 } },
          { name: "Mark Padjen", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Dillon Butler", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Ben Shtolzberg", min: 13, pts: 1, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -1.64, zScores: { pts: -0.945, reb: 0.284, ast: 0.902, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: 0.807 } },
          { name: "Kaden Magwood", min: 21, pts: 15, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 3.28, zScores: { pts: 1.13, reb: -0.06, ast: -0.235, stl: 1.288, blk: -0.477, tpm: 1.659, fgImpact: -0.834, ftImpact: 0, to: 0.807 } },
          { name: "Christian Jones", min: 17, pts: 7, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: 0.38, zScores: { pts: -0.056, reb: 0.628, ast: 0.334, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: -0.66, ftImpact: -0.534, to: -0.063 } },
          { name: "Navon Shabazz", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } }
        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 77,
        players: [
          { name: "Victor Valdes", min: 32, pts: 18, reb: 4, ast: 3, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 13, ftm: 4, fta: 6, composite: 2.76, zScores: { pts: 1.574, reb: 0.284, ast: 0.902, stl: 0.302, blk: 0.85, tpm: 0.902, fgImpact: -0.071, ftImpact: -0.179, to: -1.803 } },
          { name: "Tylis Jordan", min: 19, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 3, composite: -2.05, zScores: { pts: 0.092, reb: 0.628, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.608, ftImpact: -0.09, to: -0.063 } },
          { name: "Jackson Fields", min: 20, pts: 2, reb: 4, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: -0.797, reb: 0.284, ast: -0.235, stl: -0.685, blk: 2.177, tpm: -0.61, fgImpact: -1.093, ftImpact: 0, to: -0.063 } },
          { name: "Colby Garland", min: 33, pts: 24, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 15, ftm: 3, fta: 3, composite: 5.25, zScores: { pts: 2.464, reb: -0.06, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 1.659, fgImpact: 1.611, ftImpact: 1.333, to: -0.933 } },
          { name: "Kam Craft", min: 32, pts: 6, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: -1.21, zScores: { pts: -0.204, reb: 0.628, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -1.093, ftImpact: 0.355, to: -0.063 } },
          { name: "Ilja Kurucs", min: 14, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: -5.05, zScores: { pts: -0.501, reb: -0.06, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.104, ftImpact: -1.956, to: -0.063 } },
          { name: "Moustapha Diop", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Cole Kirouac", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.797, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.433, ftImpact: 0, to: 0.807 } },
          { name: "Jackson McVey", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.797, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.433, ftImpact: 0, to: 0.807 } },
          { name: "Cody Cross", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Haiden Harper", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Courtland Muldrew", min: 8, pts: 1, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.92, zScores: { pts: -0.945, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: -0.063 } },
          { name: "Nasir Whitlock", min: 11, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: -2.94, zScores: { pts: -0.204, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -1.475, ftImpact: 1.777, to: -0.063 } },
          { name: "Kayden Allen", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.82, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: -0.063 } },
          { name: "Kaiden Bailey", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.501, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.867, ftImpact: 0, to: 0.807 } }
        ]
      }
    },
      {
      id: "401917561",
      line: "Pacific Tigers 49 @ Stanford Cardinal 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 49,
        players: [
          { name: "Gavin Ripp", min: 26, pts: 6, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: -0.204, reb: 1.316, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.919, ftImpact: 0, to: -0.933 } },
          { name: "Jaylen Thompson", min: 26, pts: 3, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.649, reb: 1.66, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.712, ftImpact: 0, to: 0.807 } },
          { name: "Jaion Pitt", min: 37, pts: 6, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 12, ftm: 2, fta: 3, composite: -2.75, zScores: { pts: -0.204, reb: 0.972, ast: 0.902, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: -2.95, ftImpact: -0.09, to: -0.933 } },
          { name: "Adriel Nyorha", min: 36, pts: 9, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 4, composite: -2.13, zScores: { pts: 0.24, reb: 0.628, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -1.753, ftImpact: -1.068, to: -0.063 } },
          { name: "CJ Jones", min: 40, pts: 16, reb: 4, ast: 3, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 6, fga: 17, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: 1.278, reb: 0.284, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 2.415, fgImpact: -1.598, ftImpact: 0, to: -2.672 } },
          { name: "Jorge Carot", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Jacob McFarland", min: 13, pts: 3, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.12, zScores: { pts: -0.649, reb: 0.284, ast: -0.235, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: -0.33, ftImpact: -0.534, to: 0.807 } },
          { name: "Damarion Vann-Kelly", min: 19, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.204, reb: -0.404, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.902, fgImpact: -2.186, ftImpact: 0, to: 0.807 } }
        ]
      },
      home: {
        abbr: "Stan", name: "Stanford Cardinal", score: 62,
        players: [
          { name: "Evan Stinson", min: 13, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.094, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Nick Townsend", min: 34, pts: 20, reb: 8, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 7, fta: 8, composite: 5.69, zScores: { pts: 1.871, reb: 1.66, ast: 0.902, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: 1.074, ftImpact: 2.132, to: -0.933 } },
          { name: "Austin Maurer", min: 32, pts: 9, reb: 3, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.95, zScores: { pts: 0.24, reb: -0.06, ast: -0.803, stl: 0.302, blk: 3.504, tpm: -0.61, fgImpact: 0.971, ftImpact: -0.534, to: -0.063 } },
          { name: "Aziz Olajuwon", min: 28, pts: 7, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -0.62, zScores: { pts: -0.056, reb: 0.972, ast: -0.803, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -1.423, ftImpact: -0.09, to: 0.807 } },
          { name: "Julius Price", min: 37, pts: 15, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 3.31, zScores: { pts: 1.13, reb: -0.748, ast: 0.334, stl: -0.685, blk: 0.85, tpm: 0.902, fgImpact: 0.259, ftImpact: 1.333, to: -0.063 } },
          { name: "Kristers Skrinda", min: 7, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3, zScores: { pts: -1.094, reb: 0.628, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.763, ftImpact: 0, to: 0.807 } },
          { name: "Aidan Cammann", min: 7, pts: 3, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: -0.649, reb: -0.748, ast: -0.235, stl: -0.685, blk: 2.177, tpm: 0.146, fgImpact: -0.33, ftImpact: 0, to: -0.063 } },
          { name: "Elias Obenyah", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.094, reb: -1.092, ast: -0.235, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: 0, to: 0.807 } },
          { name: "Isaiah Rogers", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.72, zScores: { pts: -0.945, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: -0.382, ftImpact: -0.534, to: 0.807 } },
          { name: "Christian Bliss", min: 29, pts: 7, reb: 6, ast: 2, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 3.08, zScores: { pts: -0.056, reb: 0.972, ast: 0.334, stl: 2.275, blk: -0.477, tpm: 0.146, fgImpact: -1.805, ftImpact: 0.889, to: 0.807 } }
        ]
      }
    },
      {
      id: "401925868",
      line: "Tulsa Golden Hurricane 75 @ Missouri State Bears 50 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 75,
        players: [
          { name: "Macon Emory", min: 17, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.68, zScores: { pts: -0.501, reb: -0.06, ast: 0.334, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.712, ftImpact: -0.534, to: 0.807 } },
          { name: "Chris Loofe", min: 27, pts: 11, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 3.82, zScores: { pts: 0.537, reb: 0.628, ast: -0.235, stl: 0.302, blk: 0.85, tpm: -0.61, fgImpact: 0.207, ftImpact: 1.333, to: 0.807 } },
          { name: "Jaylen Lawal", min: 22, pts: 13, reb: 7, ast: 5, stl: 4, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 8, composite: 4.37, zScores: { pts: 0.833, reb: 1.316, ast: 2.039, stl: 3.262, blk: -0.477, tpm: 0.902, fgImpact: -0.99, ftImpact: -0.713, to: -1.803 } },
          { name: "Myles Rigsby", min: 29, pts: 8, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 1.3, zScores: { pts: 0.092, reb: 0.284, ast: 0.902, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: -0.226, ftImpact: -0.534, to: 0.807 } },
          { name: "Jeremiah Johnson", min: 15, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.73, zScores: { pts: -0.352, reb: -0.748, ast: -0.235, stl: -0.685, blk: -0.477, tpm: 0.146, fgImpact: -0.33, ftImpact: 0.889, to: -0.933 } },
          { name: "Derelle Desire", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.094, reb: -0.748, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Aleksa Dimitrijevic", min: 13, pts: 4, reb: 2, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.55, zScores: { pts: -0.501, reb: -0.404, ast: 0.902, stl: -0.685, blk: 0.85, tpm: -0.61, fgImpact: 0.052, ftImpact: -0.09, to: -0.063 } },
          { name: "Kaleb Banks", min: 15, pts: 10, reb: 1, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 1, composite: 0.4, zScores: { pts: 0.389, reb: -0.748, ast: -0.803, stl: -0.685, blk: 2.177, tpm: 0.902, fgImpact: 0.207, ftImpact: -0.978, to: -0.063 } },
          { name: "Denton Forsythe", min: 23, pts: 7, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 1.16, zScores: { pts: -0.056, reb: 0.284, ast: 0.902, stl: 0.302, blk: -0.477, tpm: 0.146, fgImpact: 0.104, ftImpact: 0.889, to: -0.933 } },
          { name: "Brent Moss", min: 3, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.501, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0.867, ftImpact: 0, to: 0.807 } },
          { name: "Leon Sifferlin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Carter Benton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } },
          { name: "Kobi Williams", min: 24, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -2.43, zScores: { pts: 0.24, reb: -0.404, ast: -0.803, stl: -0.685, blk: -0.477, tpm: 0.902, fgImpact: -0.608, ftImpact: -0.534, to: -0.063 } },
          { name: "Mike Williams III", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.094, reb: -1.092, ast: -0.803, stl: -0.685, blk: -0.477, tpm: -0.61, fgImpact: 0, ftImpact: 0, to: 0.807 } }
        ]
      },
      home: {
        abbr: "MOST", name: "Missouri State Bears", score: 50,
        players: [

        ]
      }
    }
    ]
  },
    "2026-12-07": {
    games: [
      {
      id: "401921882",
      line: "Indiana Hoosiers 91 @ Iowa Hawkeyes 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 91,
        players: [
          { name: "Aiden Sherrell", min: 33, pts: 9, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 4.33, zScores: { pts: 0.334, reb: 2.071, ast: 0.211, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0.907, ftImpact: 1.121, to: -0.267 } },
          { name: "Samet Yigitoglu", min: 15, pts: 11, reb: 7, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: -2.62, zScores: { pts: 0.664, reb: 1.386, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.924, ftImpact: -0.579, to: -2.481 } },
          { name: "Markus Burton", min: 30, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: 0.334, reb: -0.329, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: -1.284, ftImpact: 0, to: 0.839 } },
          { name: "Jaeden Mustaf", min: 35, pts: 12, reb: 3, ast: 6, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 3.37, zScores: { pts: 0.83, reb: 0.014, ast: 2.274, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: 0.924, ftImpact: -0.579, to: -0.267 } },
          { name: "Darren Harris", min: 30, pts: 24, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 12, ftm: 3, fta: 4, composite: 6.15, zScores: { pts: 2.811, reb: -0.329, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 3.378, fgImpact: 1.831, ftImpact: 0.168, to: -0.267 } },
          { name: "Trevor Manhertz", min: 10, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -1.152, reb: -0.671, ast: 0.211, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Vaughn Karvala", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Sam Alexis", min: 15, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 4.01, zScores: { pts: 0.664, reb: 0.014, ast: 0.211, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: 1.355, ftImpact: 0.748, to: 0.839 } },
          { name: "Trent Sisley", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -1.152, reb: -0.671, ast: -0.821, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Justin Monden", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Drew Snively", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.821, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.449, ftImpact: 0, to: 0.839 } },
          { name: "Bryce Lindsay", min: 28, pts: 13, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 2.87, zScores: { pts: 0.995, reb: 0.7, ast: 1.242, stl: -0.632, blk: -0.5, tpm: 1.794, fgImpact: -0.853, ftImpact: 1.495, to: -1.374 } }
        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 71,
        players: [
          { name: "Cooper Koch", min: 26, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: -1.79, zScores: { pts: 0.169, reb: 0.014, ast: -0.305, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: -1.742, ftImpact: 1.495, to: -1.374 } },
          { name: "Trevin Jirak", min: 18, pts: 9, reb: 0, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 1.42, zScores: { pts: 0.334, reb: -1.014, ast: 0.211, stl: 0.467, blk: 1.167, tpm: 1.003, fgImpact: 0.458, ftImpact: 0.168, to: -1.374 } },
          { name: "Tate Sage", min: 24, pts: 11, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 1.67, zScores: { pts: 0.664, reb: -0.329, ast: 0.211, stl: -0.632, blk: -0.5, tpm: 1.003, fgImpact: 0.035, ftImpact: 0.374, to: 0.839 } },
          { name: "Isaia Howard", min: 33, pts: 9, reb: 4, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: 2.7, zScores: { pts: 0.334, reb: 0.357, ast: 0.726, stl: 0.467, blk: 1.167, tpm: -0.581, fgImpact: -0.422, ftImpact: 0.916, to: -0.267 } },
          { name: "Kael Combs", min: 30, pts: 13, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 3.4, zScores: { pts: 0.995, reb: -1.014, ast: 0.726, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: 0.924, ftImpact: 0.748, to: 0.839 } },
          { name: "Trey Thompson", min: 14, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.32, zScores: { pts: -0.491, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.871, ftImpact: 0.748, to: 0.839 } },
          { name: "Joey Matteoni", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.491, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.898, ftImpact: 0, to: 0.839 } },
          { name: "Cam Manyawu", min: 8, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 3, composite: -0.81, zScores: { pts: -0.161, reb: 0.357, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.898, ftImpact: -0.206, to: 0.839 } },
          { name: "Jaidyn Coon", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -4.8, zScores: { pts: -0.821, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.449, ftImpact: -0.953, to: -0.267 } },
          { name: "Ty'Reek Coleman", min: 14, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.656, reb: -1.014, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: -0.431, ftImpact: 0, to: -0.267 } },
          { name: "Peyton McCollum", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.152, reb: -1.014, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.88, ftImpact: 0, to: 0.839 } },
          { name: "Ethan Harris", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3.07, zScores: { pts: -0.821, reb: 0.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -1.32, ftImpact: 0.748, to: 0.839 } }
        ]
      }
    },
      {
      id: "401918458",
      line: "William & Mary Tribe 72 @ Ole Miss Rebels 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "W&M", name: "William & Mary Tribe", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 93,
        players: [
          { name: "Santiago Trouet", min: 18, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.03, zScores: { pts: -0.161, reb: 0.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.018, ftImpact: -0.206, to: 0.839 } },
          { name: "Ilias Kamardine", min: 21, pts: 7, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.13, zScores: { pts: 0.004, reb: -0.329, ast: 0.211, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0.027, ftImpact: -0.579, to: 0.839 } },
          { name: "Adam Clark", min: 35, pts: 8, reb: 4, ast: 9, stl: 5, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 3.93, zScores: { pts: 0.169, reb: 0.357, ast: 3.821, stl: 4.864, blk: -0.5, tpm: -0.581, fgImpact: -1.724, ftImpact: 0, to: -2.481 } },
          { name: "Corey Stephenson", min: 29, pts: 17, reb: 12, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 7, fta: 7, composite: 8.4, zScores: { pts: 1.655, reb: 3.1, ast: 0.211, stl: 1.566, blk: 1.167, tpm: -0.581, fgImpact: 0.044, ftImpact: 2.616, to: -1.374 } },
          { name: "Patton Pinkins", min: 25, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: -0.05, zScores: { pts: 0.83, reb: 0.357, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 1.003, fgImpact: -1.284, ftImpact: 0.748, to: -0.267 } },
          { name: "Daniel Patton", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.152, reb: -0.329, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: -0.267 } },
          { name: "Christian Brown", min: 11, pts: 9, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 1, fta: 2, composite: 0.56, zScores: { pts: 0.334, reb: 0.7, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 1.795, ftImpact: -0.579, to: 0.839 } },
          { name: "Dasear Haskins", min: 9, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -3.35, zScores: { pts: -0.491, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.458, ftImpact: -0.953, to: 0.839 } },
          { name: "Stefan Cicic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Ben Henshall", min: 28, pts: 19, reb: 4, ast: 7, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 14, ftm: 1, fta: 1, composite: 8.83, zScores: { pts: 1.985, reb: 0.357, ast: 2.79, stl: 0.467, blk: 1.167, tpm: 1.003, fgImpact: 0.951, ftImpact: 0.374, to: -0.267 } },
          { name: "Zach Day", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.656, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: 0.009, ftImpact: 0, to: -0.267 } },
          { name: "Jaron Saulsberry", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Yohance Connor", min: 14, pts: 8, reb: 1, ast: 4, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.58, zScores: { pts: 0.169, reb: -0.671, ast: 1.242, stl: -0.632, blk: 1.167, tpm: 1.003, fgImpact: 0.467, ftImpact: 0, to: 0.839 } }
        ]
      }
    },
      {
      id: "401921188",
      line: "Pennsylvania Quakers 82 @ Lafayette Leopards 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 82,
        players: [
          { name: "Lucas Lueth", min: 36, pts: 9, reb: 8, ast: 3, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 6.37, zScores: { pts: 0.334, reb: 1.729, ast: 0.726, stl: -0.632, blk: 4.5, tpm: -0.581, fgImpact: 0.035, ftImpact: -0.579, to: 0.839 } },
          { name: "Augustus Gerhart", min: 17, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -0.161, reb: 0.357, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.907, ftImpact: 0, to: -2.481 } },
          { name: "TJ Power", min: 28, pts: 14, reb: 8, ast: 2, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 5.11, zScores: { pts: 1.16, reb: 1.729, ast: 0.211, stl: 0.467, blk: 1.167, tpm: 2.586, fgImpact: -0.836, ftImpact: 0, to: -1.374 } },
          { name: "AJ Levine", min: 21, pts: 8, reb: 2, ast: 8, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.78, zScores: { pts: 0.169, reb: -0.329, ast: 3.306, stl: -0.632, blk: -0.5, tpm: 1.003, fgImpact: 0.027, ftImpact: 0, to: -0.267 } },
          { name: "Michael Zanoni", min: 37, pts: 27, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 20, ftm: 3, fta: 3, composite: 7.2, zScores: { pts: 3.306, reb: 0.7, ast: -0.305, stl: 0.467, blk: -0.5, tpm: 2.586, fgImpact: 0.089, ftImpact: 1.121, to: -0.267 } },
          { name: "Dalton Scantlebury", min: 15, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.491, reb: 0.357, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.458, ftImpact: 0, to: -0.267 } },
          { name: "Ethan Lin", min: 8, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.152, reb: -0.671, ast: 0.211, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: -0.88, ftImpact: 0, to: -0.267 } },
          { name: "Isaiah Carroll", min: 18, pts: 6, reb: 0, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 6, composite: -3.25, zScores: { pts: -0.161, reb: -1.014, ast: -0.821, stl: 0.467, blk: 1.167, tpm: 0.211, fgImpact: 0.458, ftImpact: -4.392, to: 0.839 } },
          { name: "Dorian Glogovac", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.821, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.431, ftImpact: 0, to: 0.839 } },
          { name: "Jay Jones", min: 14, pts: 6, reb: 6, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 8, composite: 0.61, zScores: { pts: -0.161, reb: 1.043, ast: 1.242, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0.009, ftImpact: -2.317, to: 0.839 } },
          { name: "Niklas Polonowski", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } }
        ]
      },
      home: {
        abbr: "LAF", name: "Lafayette Leopards", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401920871",
      line: "NJIT Highlanders 33 @ Seton Hall Pirates 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NJIT", name: "NJIT Highlanders", score: 33,
        players: [

        ]
      },
      home: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 70,
        players: [
          { name: "Devin Williams", min: 11, pts: 6, reb: 9, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.43, zScores: { pts: -0.161, reb: 2.071, ast: -0.305, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0.027, ftImpact: 0, to: 0.839 } },
          { name: "Mihailo Petrovic", min: 19, pts: 5, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.33, zScores: { pts: -0.326, reb: 0.357, ast: 0.726, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: 0.009, ftImpact: 0.748, to: -0.267 } },
          { name: "Roddie Anderson III", min: 22, pts: 3, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.656, reb: -0.329, ast: 1.758, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: -2.631, ftImpact: 0, to: 0.839 } },
          { name: "Elijah Fisher", min: 12, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 3, composite: -1.69, zScores: { pts: 0.334, reb: -0.671, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 1.355, ftImpact: -1.533, to: 0.839 } },
          { name: "Rodney Brown Jr.", min: 26, pts: 5, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 1.21, zScores: { pts: -0.326, reb: 0.357, ast: 0.726, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: -1.311, ftImpact: 0.748, to: 0.839 } },
          { name: "Ilay Dolinski", min: 20, pts: 10, reb: 10, ast: 2, stl: 2, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 8.52, zScores: { pts: 0.499, reb: 2.414, ast: 0.211, stl: 1.566, blk: 2.833, tpm: 1.003, fgImpact: 0.467, ftImpact: -0.206, to: -0.267 } },
          { name: "Terry Copeland Jr.", min: 7, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: -0.42, zScores: { pts: 0.334, reb: 0.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.907, ftImpact: 1.121, to: -0.267 } },
          { name: "Mayar Wol", min: 21, pts: 3, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.1, zScores: { pts: -0.656, reb: 1.043, ast: -0.821, stl: 0.467, blk: 1.167, tpm: -0.581, fgImpact: -0.871, ftImpact: -0.579, to: -0.267 } },
          { name: "Abdulai Fanta Kabba", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -0.821, reb: -0.329, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.449, ftImpact: 0, to: -1.374 } },
          { name: "Kareem Thomas", min: 17, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -0.491, reb: 0.014, ast: -0.305, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: -0.422, ftImpact: 0, to: -2.481 } },
          { name: "Trey Parker", min: 16, pts: 3, reb: 3, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.91, zScores: { pts: -0.656, reb: 0.014, ast: 0.726, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0.009, ftImpact: -0.579, to: -1.374 } },
          { name: "Darien Moore Jr.", min: 24, pts: 11, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 1.61, zScores: { pts: 0.664, reb: -0.671, ast: -0.305, stl: 0.467, blk: 1.167, tpm: 0.211, fgImpact: -0.405, ftImpact: 0.748, to: -0.267 } }
        ]
      }
    },
      {
      id: "401920204",
      line: "North Carolina Central Eagles 63 @ VCU Rams 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCCU", name: "North Carolina Central Eagles", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "VCU", name: "VCU Rams", score: 93,
        players: [
          { name: "Lazar Djokovic", min: 21, pts: 10, reb: 10, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 2.13, zScores: { pts: 0.499, reb: 2.414, ast: 0.211, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: 0.027, ftImpact: 0.168, to: -0.267 } },
          { name: "Michael Belle", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.161, reb: -0.329, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.907, ftImpact: 0, to: -1.374 } },
          { name: "Nyk Lewis", min: 19, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: -1.21, zScores: { pts: -0.326, reb: -0.671, ast: 0.211, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: -2.191, ftImpact: 0.748, to: 0.839 } },
          { name: "Blake Harper", min: 25, pts: 19, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 13, ftm: 1, fta: 3, composite: 3.45, zScores: { pts: 1.985, reb: 0.7, ast: 0.211, stl: 1.566, blk: -0.5, tpm: 1.003, fgImpact: 1.391, ftImpact: -1.533, to: -1.374 } },
          { name: "Brandon Jennings", min: 26, pts: 3, reb: 4, ast: 8, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: -0.656, reb: 0.357, ast: 3.306, stl: -0.632, blk: 1.167, tpm: 0.211, fgImpact: -0.871, ftImpact: 0, to: -0.267 } },
          { name: "Stefan Plisnic", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -3.58, zScores: { pts: -1.152, reb: -1.014, ast: -0.305, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: 0, ftImpact: -1.906, to: 0.839 } },
          { name: "Collin Ross", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Torey Alston", min: 20, pts: 10, reb: 3, ast: 4, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 7.12, zScores: { pts: 0.499, reb: 0.014, ast: 1.242, stl: 0.467, blk: 2.833, tpm: -0.581, fgImpact: 1.804, ftImpact: 0, to: 0.839 } },
          { name: "Joshua Wyche", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.152, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Jordan Tillery", min: 15, pts: 12, reb: 0, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.83, reb: -1.014, ast: 1.242, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 2.253, ftImpact: 0, to: 0.839 } },
          { name: "Sammy Jackson", min: 18, pts: 11, reb: 2, ast: 6, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 6.13, zScores: { pts: 0.664, reb: -0.329, ast: 2.274, stl: 0.467, blk: -0.5, tpm: 1.794, fgImpact: 0.915, ftImpact: 0, to: 0.839 } },
          { name: "Nyle Ralph-Beyer", min: 5, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.96, zScores: { pts: -0.821, reb: -0.671, ast: -0.821, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: -0.871, ftImpact: 0, to: 0.839 } },
          { name: "Ahmad Nowell", min: 19, pts: 11, reb: 0, ast: 1, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.07, zScores: { pts: 0.664, reb: -1.014, ast: -0.305, stl: 2.665, blk: -0.5, tpm: 1.794, fgImpact: 0.035, ftImpact: 0, to: -0.267 } },
          { name: "Tyrell Ward", min: 11, pts: 4, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.17, zScores: { pts: -0.491, reb: -0.671, ast: 0.211, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: 0.898, ftImpact: 0, to: 0.839 } }
        ]
      }
    },
      {
      id: "401911205",
      line: "Fairleigh Dickinson Knights 88 @ Fordham Rams 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FDU", name: "Fairleigh Dickinson Knights", score: 88,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 89,
        players: [
          { name: "Roor Akhuar", min: 20, pts: 10, reb: 7, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 3.11, zScores: { pts: 0.499, reb: 1.386, ast: -0.821, stl: -0.632, blk: 2.833, tpm: 0.211, fgImpact: 0.475, ftImpact: -0.579, to: -0.267 } },
          { name: "Abass Bodija", min: 24, pts: 15, reb: 8, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 1, fta: 4, composite: 5.01, zScores: { pts: 1.325, reb: 1.729, ast: 0.726, stl: 0.467, blk: 1.167, tpm: -0.581, fgImpact: 1.822, ftImpact: -2.486, to: 0.839 } },
          { name: "Jack Whitbourn", min: 12, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.52, zScores: { pts: -0.986, reb: -0.671, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: -0.579, to: -0.267 } },
          { name: "Lateef Patrick Jr.", min: 35, pts: 34, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 8, fgm: 12, fga: 17, ftm: 2, fta: 2, composite: 14.31, zScores: { pts: 4.462, reb: -0.329, ast: -0.305, stl: 1.566, blk: -0.5, tpm: 5.753, fgImpact: 3.186, ftImpact: 0.748, to: -0.267 } },
          { name: "Amir Lindsey", min: 34, pts: 15, reb: 0, ast: 7, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 6.05, zScores: { pts: 1.325, reb: -1.014, ast: 2.79, stl: -0.632, blk: -0.5, tpm: 1.794, fgImpact: 1.804, ftImpact: 0.748, to: -0.267 } },
          { name: "Akira Jacobs", min: 15, pts: 0, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.152, reb: 1.729, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -1.76, ftImpact: 0, to: -1.374 } },
          { name: "Rikus Schulte", min: 25, pts: 6, reb: 7, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.161, reb: 1.386, ast: 0.726, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: -0.853, ftImpact: 0, to: -1.374 } },
          { name: "JJ Laboy", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.44, ftImpact: 0, to: 0.839 } },
          { name: "Kelvin Odih", min: 14, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -4.63, zScores: { pts: -0.326, reb: -1.014, ast: -0.821, stl: 1.566, blk: -0.5, tpm: -0.581, fgImpact: -1.751, ftImpact: 0.168, to: -1.374 } },
          { name: "Hassan Koureissi", min: 15, pts: 3, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -1.07, zScores: { pts: -0.656, reb: -0.329, ast: 0.726, stl: 1.566, blk: -0.5, tpm: 0.211, fgImpact: -0.871, ftImpact: -0.953, to: -0.267 } },
          { name: "Desmond Bellot Jr.", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.85, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.88, ftImpact: 0, to: -0.267 } }
        ]
      }
    },
      {
      id: "401906796",
      line: "Alabama A&M Bulldogs 57 @ Mississippi State Bulldogs 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AAMU", name: "Alabama A&M Bulldogs", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 89,
        players: [
          { name: "Kimani Hamilton", min: 17, pts: 9, reb: 5, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 6.24, zScores: { pts: 0.334, reb: 0.7, ast: 0.211, stl: 1.566, blk: 1.167, tpm: 0.211, fgImpact: 0.467, ftImpact: 0.748, to: 0.839 } },
          { name: "ND Okafor", min: 11, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.821, reb: 0.7, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.871, ftImpact: 0, to: 0.839 } },
          { name: "Tajuan Simpkins", min: 24, pts: 8, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -0.54, zScores: { pts: 0.169, reb: -0.329, ast: 0.726, stl: 0.467, blk: -0.5, tpm: 1.003, fgImpact: -0.853, ftImpact: -0.953, to: -0.267 } },
          { name: "King Grace", min: 18, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.2, zScores: { pts: -0.161, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.422, ftImpact: 0.748, to: 0.839 } },
          { name: "Josh Hubbard", min: 30, pts: 23, reb: 1, ast: 6, stl: 4, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 14, ftm: 6, fta: 7, composite: 11.5, zScores: { pts: 2.646, reb: -0.671, ast: 2.274, stl: 3.765, blk: -0.5, tpm: 1.794, fgImpact: 0.062, ftImpact: 1.29, to: 0.839 } },
          { name: "Thomas Bassong", min: 26, pts: 8, reb: 9, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.77, zScores: { pts: 0.169, reb: 2.071, ast: -0.821, stl: 0.467, blk: 1.167, tpm: -0.581, fgImpact: 0.027, ftImpact: 0.748, to: -2.481 } },
          { name: "Kendyl Sanders", min: 20, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.169, reb: -0.329, ast: -0.305, stl: 0.467, blk: -0.5, tpm: 1.003, fgImpact: 0.907, ftImpact: 0, to: 0.839 } },
          { name: "Tristan Reed", min: 14, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 7, composite: -1.62, zScores: { pts: 0.004, reb: 0.7, ast: -0.305, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: 0.009, ftImpact: -0.037, to: -1.374 } },
          { name: "Tee Bartlett", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: -0.267 } },
          { name: "Gai Chol", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.152, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Willie Burnett III", min: 15, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 3, composite: -1.98, zScores: { pts: -0.491, reb: -0.329, ast: -0.305, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: -0.871, ftImpact: -0.206, to: 0.839 } },
          { name: "RJ Johnson", min: 20, pts: 14, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 2.88, zScores: { pts: 1.16, reb: 0.357, ast: -0.305, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: 0.484, ftImpact: 0.168, to: 0.839 } },
          { name: "Ashton Magee", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -5.86, zScores: { pts: -1.152, reb: -0.671, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.44, ftImpact: -1.906, to: 0.839 } }
        ]
      }
    },
      {
      id: "401917562",
      line: "Florida Gulf Coast Eagles 69 @ Loyola Marymount Lions 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FGCU", name: "Florida Gulf Coast Eagles", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 73,
        players: [
          { name: "Jevon Porter", min: 29, pts: 7, reb: 10, ast: 2, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 9, ftm: 5, fta: 6, composite: 2.39, zScores: { pts: 0.004, reb: 2.414, ast: 0.211, stl: -0.632, blk: 4.5, tpm: -0.581, fgImpact: -3.071, ftImpact: 0.916, to: -1.374 } },
          { name: "Zion Sensley", min: 34, pts: 12, reb: 12, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 12, ftm: 1, fta: 3, composite: 2.45, zScores: { pts: 0.83, reb: 3.1, ast: -0.821, stl: 0.467, blk: -0.5, tpm: 1.794, fgImpact: -1.724, ftImpact: -1.533, to: 0.839 } },
          { name: "All Wright", min: 23, pts: 9, reb: 1, ast: 4, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: 0.334, reb: -0.671, ast: 1.242, stl: -0.632, blk: 1.167, tpm: 1.794, fgImpact: -1.733, ftImpact: 0, to: -0.267 } },
          { name: "Mazi Mosley", min: 26, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: -0.28, zScores: { pts: 0.664, reb: -0.671, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 0.211, fgImpact: 0.475, ftImpact: 0.748, to: -0.267 } },
          { name: "Jasai Miles", min: 32, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: 0.499, reb: 0.357, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 1.003, fgImpact: -0.845, ftImpact: 0, to: 0.839 } },
          { name: "JJ Harris", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Andy Sigiscar", min: 10, pts: 2, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 4, composite: -5.6, zScores: { pts: -0.821, reb: -1.014, ast: -0.305, stl: -0.632, blk: 1.167, tpm: -0.581, fgImpact: -0.88, ftImpact: -1.159, to: -1.374 } },
          { name: "Donovan Rivers", min: 9, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -3.43, zScores: { pts: -0.491, reb: 0.357, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.458, ftImpact: -0.953, to: -0.267 } },
          { name: "Aaron McBride", min: 20, pts: 12, reb: 9, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 6.41, zScores: { pts: 0.83, reb: 2.071, ast: 0.211, stl: 1.566, blk: -0.5, tpm: -0.581, fgImpact: 0.475, ftImpact: 1.495, to: 0.839 } },
          { name: "Zamir Paschal", min: 16, pts: 6, reb: 3, ast: 2, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: -0.161, reb: 0.014, ast: 0.211, stl: 2.665, blk: 1.167, tpm: -0.581, fgImpact: 0.467, ftImpact: 0, to: -1.374 } }
        ]
      }
    },
      {
      id: "401906810",
      line: "Alabama State Hornets 45 @ Oklahoma Sooners 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALST", name: "Alabama State Hornets", score: 45,
        players: [

        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 86,
        players: [
          { name: "Kai Rogers", min: 21, pts: 16, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 6, fta: 6, composite: 7.94, zScores: { pts: 1.49, reb: 1.386, ast: -0.305, stl: 1.566, blk: -0.5, tpm: -0.581, fgImpact: 1.804, ftImpact: 2.243, to: 0.839 } },
          { name: "Derrion Reid", min: 21, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 8, fta: 8, composite: 3.1, zScores: { pts: 1.16, reb: -0.329, ast: -0.305, stl: 0.467, blk: -0.5, tpm: -0.581, fgImpact: 0.467, ftImpact: 2.99, to: -0.267 } },
          { name: "Khani Rooths", min: 25, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 0.73, zScores: { pts: 0.499, reb: 0.7, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.915, ftImpact: -0.206, to: 0.839 } },
          { name: "Pop Isaacs", min: 23, pts: 9, reb: 4, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.97, zScores: { pts: 0.334, reb: 0.357, ast: 1.242, stl: 1.566, blk: -0.5, tpm: 1.003, fgImpact: 0.027, ftImpact: -0.579, to: -2.481 } },
          { name: "B.J. Edwards", min: 30, pts: 6, reb: 2, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 6, composite: -2.22, zScores: { pts: -0.161, reb: -0.329, ast: 0.211, stl: 2.665, blk: -0.5, tpm: -0.581, fgImpact: -1.302, ftImpact: -3.065, to: 0.839 } },
          { name: "Finley Keeffe", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.152, reb: -1.014, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.839 } },
          { name: "Gage Mayfield", min: 19, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -3.21, zScores: { pts: -0.326, reb: -0.329, ast: 0.211, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.898, ftImpact: -0.579, to: -1.374 } },
          { name: "Yaak Yaak", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.35, zScores: { pts: -0.821, reb: -0.329, ast: -0.821, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: 0.449, ftImpact: -0.953, to: 0.839 } },
          { name: "Ben Moser", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.152, reb: -0.671, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.44, ftImpact: 0, to: 0.839 } },
          { name: "Dayton Forsythe", min: 15, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: -0.161, reb: -0.329, ast: -0.305, stl: -0.632, blk: -0.5, tpm: 1.003, fgImpact: 0.898, ftImpact: 0, to: -0.267 } },
          { name: "Quincy Wadley", min: 20, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 9, fta: 9, composite: -1.67, zScores: { pts: 0.664, reb: -0.329, ast: -0.305, stl: -0.632, blk: -0.5, tpm: -0.581, fgImpact: -0.871, ftImpact: 3.364, to: -2.481 } },
          { name: "Tyler Hendricks", min: 16, pts: 7, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: 0.004, reb: 0.357, ast: 0.211, stl: 0.467, blk: -0.5, tpm: 0.211, fgImpact: -0.413, ftImpact: 0, to: -0.267 } }
        ]
      }
    }
    ]
  },
    "2026-12-08": {
    games: [
      {
      id: "401906764",
      line: "Alabama Crimson Tide 78 @ Houston Cougars 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 78,
        players: [
          { name: "London Jemison", min: 13, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -4.87, zScores: { pts: 0.012, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.515, ftImpact: -1.12, to: -1.778 } },
          { name: "Drew Fielder", min: 23, pts: 9, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 4, fta: 6, composite: -0.12, zScores: { pts: 0.328, reb: 1.026, ast: 0.259, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: -2.201, ftImpact: -0.613, to: 0.884 } },
          { name: "Brandon Garrison", min: 25, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.146, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: -1.056, ftImpact: 0, to: -0.003 } },
          { name: "Amari Allen", min: 38, pts: 15, reb: 10, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 8, fta: 8, composite: 7.16, zScores: { pts: 1.277, reb: 2.439, ast: 1.861, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.775, ftImpact: 3.254, to: -0.003 } },
          { name: "Aden Holloway", min: 32, pts: 20, reb: 2, ast: 5, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 8.14, zScores: { pts: 2.068, reb: -0.388, ast: 1.861, stl: -0.744, blk: -0.419, tpm: 2.725, fgImpact: 1.412, ftImpact: 1.627, to: -0.003 } },
          { name: "Jaxon Richardson", min: 16, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.095, reb: -0.742, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Collins Onyejiaka", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -0.003 } },
          { name: "Anderson Diaz", min: 10, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.87, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0.814, to: -0.891 } },
          { name: "Qayden Samuels", min: 20, pts: 8, reb: 9, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 0.87, zScores: { pts: 0.17, reb: 2.086, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -1.438, ftImpact: 0.814, to: -0.891 } },
          { name: "Cole Cloer", min: 18, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: 0.328, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: 0.133, ftImpact: 0, to: -0.003 } }
        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 84,
        players: [
          { name: "Delrecco Gillespie", min: 23, pts: 3, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -0.54, zScores: { pts: -0.62, reb: 0.319, ast: 0.259, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: 0.426, ftImpact: -1.12, to: -0.003 } },
          { name: "Chase McCarty", min: 18, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.482, ftImpact: 0, to: 0.884 } },
          { name: "Joseph Tugler", min: 33, pts: 17, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 4.21, zScores: { pts: 1.593, reb: 0.319, ast: 1.861, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.882, ftImpact: -0.713, to: -0.003 } },
          { name: "Dedan Thomas Jr.", min: 36, pts: 26, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 15, ftm: 8, fta: 9, composite: 6.89, zScores: { pts: 3.016, reb: 0.672, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.737, ftImpact: 2.134, to: -0.891 } },
          { name: "Mercy Miller", min: 32, pts: 6, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 1, fta: 3, composite: -2.43, zScores: { pts: -0.146, reb: -0.035, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: -1.82, ftImpact: -1.834, to: -0.003 } },
          { name: "Braden East", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Arafan Diane", min: 17, pts: 8, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: 2.75, zScores: { pts: 0.17, reb: 1.026, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 1.278, ftImpact: -0.307, to: 0.884 } },
          { name: "Corey Hadnot II", min: 20, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 8, composite: -0.45, zScores: { pts: 0.803, reb: -0.035, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.248, ftImpact: -1.327, to: -0.003 } },
          { name: "Chendall Weaver", min: 18, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 1.32, zScores: { pts: 0.486, reb: 0.319, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: -0.307, to: 0.884 } }
        ]
      }
    },
      {
      id: "401921883",
      line: "Illinois Fighting Illini 91 @ Minnesota Golden Gophers 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 91,
        players: [
          { name: "Tomislav Ivisic", min: 29, pts: 10, reb: 6, ast: 4, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 5.6, zScores: { pts: 0.486, reb: 1.026, ast: 1.327, stl: 0.305, blk: 0.724, tpm: 1.054, fgImpact: -0.204, ftImpact: 0, to: 0.884 } },
          { name: "Ethan Brown", min: 27, pts: 6, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 2.02, zScores: { pts: -0.146, reb: 0.319, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -1.82, ftImpact: 0, to: 0.884 } },
          { name: "Lincoln Williams", min: 19, pts: 6, reb: 2, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: -0.146, reb: -0.388, ast: 0.259, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 0.515, ftImpact: 0, to: 0.884 } },
          { name: "Quentin Coleman", min: 30, pts: 10, reb: 5, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 0.82, zScores: { pts: 0.486, reb: 0.672, ast: -0.274, stl: 2.401, blk: -0.419, tpm: -0.616, fgImpact: -0.541, ftImpact: 0, to: -0.891 } },
          { name: "Andrej Stojakovic", min: 29, pts: 20, reb: 8, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 10, fta: 13, composite: 5.47, zScores: { pts: 2.068, reb: 1.733, ast: 1.861, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.159, ftImpact: 0.707, to: -0.003 } },
          { name: "Zavier Zens", min: 19, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.62, reb: 0.672, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.719, ftImpact: 0, to: 0.884 } },
          { name: "David Mirkovic", min: 16, pts: 12, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 3.54, zScores: { pts: 0.803, reb: -0.388, ast: 1.327, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 0.941, ftImpact: 0.814, to: -0.891 } },
          { name: "Jason Jakstys", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -1.095, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Stefan Vaaks", min: 28, pts: 24, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 9, fga: 17, ftm: 0, fta: 0, composite: 7.82, zScores: { pts: 2.7, reb: 0.319, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 4.395, fgImpact: 0.782, ftImpact: 0, to: -0.003 } }
        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 77,
        players: [
          { name: "Grayson Grove", min: 19, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -3.11, zScores: { pts: -0.462, reb: 0.672, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.674, ftImpact: -1.12, to: -0.003 } },
          { name: "Bobby Durkin", min: 19, pts: 3, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.62, zScores: { pts: -0.62, reb: -0.742, ast: 1.327, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.337, ftImpact: 0, to: 0.884 } },
          { name: "Jaylen Crocker-Johnson", min: 32, pts: 12, reb: 6, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 3.37, zScores: { pts: 0.803, reb: 1.026, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -0.541, ftImpact: 0, to: 0.884 } },
          { name: "Isaac Asuma", min: 25, pts: 7, reb: 4, ast: 4, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 1, composite: 0.07, zScores: { pts: 0.012, reb: 0.319, ast: 1.327, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: -0.63, ftImpact: 0.407, to: -1.778 } },
          { name: "Kyan Evans", min: 23, pts: 21, reb: 4, ast: 5, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 8.06, zScores: { pts: 2.226, reb: 0.319, ast: 1.861, stl: -0.744, blk: -0.419, tpm: 3.56, fgImpact: 2.219, ftImpact: 0.814, to: -1.778 } },
          { name: "Nolen Anderson", min: 7, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.304, reb: -0.742, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.089, ftImpact: 0, to: 0.884 } },
          { name: "Malick Kordel", min: 9, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -1.095, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Kai Shinholster", min: 34, pts: 5, reb: 1, ast: 4, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.92, zScores: { pts: -0.304, reb: -0.742, ast: 1.327, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: -0.674, ftImpact: 0, to: -1.778 } },
          { name: "Cade Tyson", min: 32, pts: 20, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 5.01, zScores: { pts: 2.068, reb: -0.035, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 1.501, ftImpact: 0.814, to: -0.003 } }
        ]
      }
    },
      {
      id: "401906871",
      line: "Jackson State Tigers 41 @ Texas Longhorns 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 83,
        players: [
          { name: "David Punch", min: 26, pts: 6, reb: 12, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 5, composite: -1.19, zScores: { pts: -0.146, reb: 3.146, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.089, ftImpact: -2.547, to: -1.778 } },
          { name: "Matas Vokietaitis", min: 26, pts: 17, reb: 12, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 11, fta: 16, composite: 4.21, zScores: { pts: 1.593, reb: 3.146, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 0.897, ftImpact: -1.127, to: -0.003 } },
          { name: "Elyjah Freeman", min: 22, pts: 12, reb: 5, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 5.61, zScores: { pts: 0.803, reb: 0.672, ast: -0.274, stl: 2.401, blk: -0.419, tpm: 1.054, fgImpact: 0.559, ftImpact: 0.814, to: -0.003 } },
          { name: "Isaiah Johnson", min: 19, pts: 11, reb: 1, ast: 3, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 0.85, zScores: { pts: 0.645, reb: -0.742, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 0.897, ftImpact: 0.1, to: -1.778 } },
          { name: "Austin Goosby", min: 28, pts: 11, reb: 3, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 1, composite: -0.19, zScores: { pts: 0.645, reb: -0.035, ast: 0.793, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.541, ftImpact: 0.407, to: -1.778 } },
          { name: "Coleman Elkins", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Marcus Spears Jr.", min: 22, pts: 12, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 5, fta: 10, composite: -0.13, zScores: { pts: 0.803, reb: 0.672, ast: -0.274, stl: -0.744, blk: 1.867, tpm: 0.219, fgImpact: 0.897, ftImpact: -3.567, to: -0.003 } },
          { name: "Lewis Obiorah", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Mantas Laurencikas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Joe Sterling", min: 14, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.304, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.674, ftImpact: 0, to: 0.884 } },
          { name: "Bo Ogden", min: 11, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: -0.003 } },
          { name: "Amari Evans", min: 20, pts: 9, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: 4.08, zScores: { pts: 0.328, reb: -0.388, ast: -0.808, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: 0.852, ftImpact: 1.22, to: 0.884 } },
          { name: "Anthon McDermott", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401906786",
      line: "Georgia Bulldogs 63 @ Duke Blue Devils 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 63,
        players: [
          { name: "Kanon Catchings", min: 27, pts: 15, reb: 5, ast: 1, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 16, ftm: 3, fta: 6, composite: -3.21, zScores: { pts: 1.277, reb: 0.672, ast: -0.274, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -2.068, ftImpact: -2.14, to: -2.665 } },
          { name: "Kareem Stagg", min: 23, pts: 10, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: 1.14, zScores: { pts: 0.486, reb: -1.095, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: 0.133, ftImpact: -1.834, to: 0.884 } },
          { name: "James Scott", min: 26, pts: 2, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: -0.778, reb: 0.672, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Marcus Millender", min: 35, pts: 9, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 13, ftm: 1, fta: 3, composite: 0.83, zScores: { pts: 0.328, reb: 1.026, ast: 1.861, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -2.538, ftImpact: -1.834, to: -0.003 } },
          { name: "Blue Cain", min: 35, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 4, fta: 5, composite: -1.01, zScores: { pts: 0.961, reb: 0.319, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.731, ftImpact: 0.507, to: -0.891 } },
          { name: "David Ugonna Ike", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.45, zScores: { pts: -0.778, reb: -0.035, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0, ftImpact: 0.814, to: -0.003 } },
          { name: "Mading Kuany", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Andrew Osasuyi", min: 4, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Brady Dunlap", min: 16, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.55, zScores: { pts: 0.328, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 0.515, ftImpact: 0, to: -0.003 } },
          { name: "Freddie Dilione V", min: 17, pts: 1, reb: 0, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -2.68, zScores: { pts: -0.937, reb: -1.095, ast: -0.274, stl: 2.401, blk: -0.419, tpm: -0.616, fgImpact: -1.908, ftImpact: -0.713, to: 0.884 } }
        ]
      },
      home: {
        abbr: "Duke", name: "Duke Blue Devils", score: 74,
        players: [
          { name: "Dame Sarr", min: 33, pts: 10, reb: 10, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 8, composite: -1.82, zScores: { pts: 0.486, reb: 2.439, ast: 0.259, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -0.63, ftImpact: -2.854, to: -0.891 } },
          { name: "Joaquim Boumtje Boumtje", min: 25, pts: 21, reb: 11, ast: 0, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 12, ftm: 4, fta: 4, composite: 6.91, zScores: { pts: 2.226, reb: 2.793, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: 1.074, ftImpact: 1.627, to: -1.778 } },
          { name: "Patrick Ngongba II", min: 26, pts: 3, reb: 6, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: 0.14, zScores: { pts: -0.62, reb: 1.026, ast: 1.861, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: -0.713, to: -1.778 } },
          { name: "John Blackwell", min: 25, pts: 17, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 8, ftm: 6, fta: 6, composite: 4.43, zScores: { pts: 1.593, reb: -0.035, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: 0.178, ftImpact: 2.441, to: -1.778 } },
          { name: "Cayden Boozer", min: 33, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 0.02, zScores: { pts: 0.328, reb: 0.319, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.674, ftImpact: 1.627, to: -0.891 } },
          { name: "Cameron Williams", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Sebastian Wilkins", min: 12, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Bryson Howard", min: 20, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: -0.32, zScores: { pts: 0.328, reb: 0.319, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.204, ftImpact: 0.407, to: 0.884 } },
          { name: "Caleb Foster", min: 22, pts: 3, reb: 5, ast: 3, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.62, reb: 0.672, ast: 0.793, stl: 1.353, blk: 0.724, tpm: 0.219, fgImpact: -0.719, ftImpact: 0, to: -2.665 } }
        ]
      }
    },
      {
      id: "401920684",
      line: "Wagner Seahawks 55 @ St. John's Red Storm 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WAG", name: "Wagner Seahawks", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: 85,
        players: [
          { name: "Ruben Prey", min: 17, pts: 2, reb: 2, ast: 2, stl: 2, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 2.62, zScores: { pts: -0.778, reb: -0.388, ast: 0.259, stl: 1.353, blk: 3.011, tpm: -0.616, fgImpact: -1.101, ftImpact: 0, to: 0.884 } },
          { name: "Keyshawn Hall", min: 29, pts: 20, reb: 6, ast: 2, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 12, ftm: 4, fta: 4, composite: 8.29, zScores: { pts: 2.068, reb: 1.026, ast: 0.259, stl: 1.353, blk: 0.724, tpm: 1.054, fgImpact: 1.074, ftImpact: 1.627, to: -0.891 } },
          { name: "Quinn Ellis", min: 28, pts: 9, reb: 5, ast: 8, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 6.13, zScores: { pts: 0.328, reb: 0.672, ast: 3.463, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 0.897, ftImpact: 0.1, to: -0.891 } },
          { name: "Tounde Yessoufou", min: 24, pts: 14, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 6.62, zScores: { pts: 1.119, reb: 1.733, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: 0.604, ftImpact: 1.22, to: -0.003 } },
          { name: "Ian Jackson", min: 29, pts: 19, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 18, ftm: 2, fta: 2, composite: 2.63, zScores: { pts: 1.909, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: -1.216, ftImpact: 0.814, to: 0.884 } },
          { name: "Babacar Sane", min: 21, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.22, zScores: { pts: -0.462, reb: 0.672, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0.814, to: -0.003 } },
          { name: "Reed Bailey", min: 12, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.9, zScores: { pts: -0.778, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0.814, to: 0.884 } },
          { name: "Lazar Stojkovic", min: 6, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -0.146, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "Theo Edema", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.83, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Casper Pohto", min: 5, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -0.003 } },
          { name: "Lefteris Liotopoulos", min: 10, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.62, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.337, ftImpact: 0, to: -0.003 } },
          { name: "Avery Brown", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.891 } },
          { name: "Kyle Cuffe Jr.", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.65, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0.814, to: -0.003 } }
        ]
      }
    },
      {
      id: "401921135",
      line: "Omaha Mavericks 38 @ Texas Tech Red Raiders 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OMA", name: "Omaha Mavericks", score: 38,
        players: [

        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 79,
        players: [
          { name: "Jamichael Stillwell", min: 28, pts: 10, reb: 11, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 6, fta: 11, composite: -4.66, zScores: { pts: 0.486, reb: 2.793, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: -3.161, to: -2.665 } },
          { name: "Darrion Williams", min: 23, pts: 13, reb: 8, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 8.56, zScores: { pts: 0.961, reb: 1.733, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 1.89, fgImpact: 1.367, ftImpact: 0, to: 0.884 } },
          { name: "Donovan Atwell", min: 18, pts: 3, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 1, fta: 1, composite: -3.17, zScores: { pts: -0.62, reb: -0.742, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -2.627, ftImpact: 0.407, to: 0.884 } },
          { name: "Cruz Davis", min: 30, pts: 4, reb: 4, ast: 5, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: 0.59, zScores: { pts: -0.462, reb: 0.319, ast: 1.861, stl: 3.449, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: -1.427, to: -1.778 } },
          { name: "Dra Gibbs-Lawhorn", min: 25, pts: 11, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 12, ftm: 1, fta: 2, composite: -1.52, zScores: { pts: 0.645, reb: -0.388, ast: -0.808, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -1.349, ftImpact: -0.713, to: -0.891 } },
          { name: "Trey Hall", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Bassala Bagayoko", min: 8, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 3, composite: -4.86, zScores: { pts: -0.937, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: -1.834, to: 0.884 } },
          { name: "LaTrell Hoover", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Marial Akuentok", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Josiah Moseley", min: 14, pts: 8, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 6, composite: -3.82, zScores: { pts: 0.17, reb: -1.095, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.897, ftImpact: -3.668, to: 0.884 } },
          { name: "Amari Barrett", min: 3, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.778, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: 0, to: 0.884 } },
          { name: "Damarion Dennis", min: 22, pts: 18, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 7.66, zScores: { pts: 1.751, reb: -0.035, ast: 0.259, stl: 2.401, blk: -0.419, tpm: 1.054, fgImpact: 1.838, ftImpact: 0.814, to: -0.003 } },
          { name: "DaKari Spear", min: 19, pts: 7, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.26, zScores: { pts: 0.012, reb: -0.742, ast: -0.274, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: 0.089, ftImpact: 0.814, to: -0.891 } }
        ]
      }
    },
      {
      id: "401920431",
      line: "Bethune-Cookman Wildcats 42 @ Virginia Cavaliers 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 70,
        players: [
          { name: "Nolan Adekunle", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.77, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.527, ftImpact: 0, to: -0.003 } },
          { name: "Thijs De Ridder", min: 17, pts: 1, reb: 11, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -0.61, zScores: { pts: -0.937, reb: 2.793, ast: 0.793, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -1.908, ftImpact: -0.713, to: -0.003 } },
          { name: "Johann Grunloh", min: 29, pts: 14, reb: 12, ast: 2, stl: 0, blk: 8, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 6, fta: 6, composite: 13.62, zScores: { pts: 1.119, reb: 3.146, ast: 0.259, stl: -0.744, blk: 8.728, tpm: -0.616, fgImpact: 0.178, ftImpact: 2.441, to: -0.891 } },
          { name: "Sam Lewis", min: 19, pts: 3, reb: 4, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -0.62, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.864, ftImpact: 0, to: -2.665 } },
          { name: "Chance Mallory", min: 22, pts: 15, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 3.41, zScores: { pts: 1.277, reb: -0.388, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 0.648, ftImpact: 0, to: 0.884 } },
          { name: "Silas Barksdale", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Kalu Anya", min: 22, pts: 5, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -0.77, zScores: { pts: -0.304, reb: 0.319, ast: 0.793, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: -0.713, to: -0.891 } },
          { name: "Carter Lang", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Favour Ibe", min: 6, pts: 2, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -2.85, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: -2.241, to: 0.884 } },
          { name: "Quincy Watson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Nick Rotter", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Christian Harmon", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Martin Carrere", min: 16, pts: 9, reb: 4, ast: 3, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.36, zScores: { pts: 0.328, reb: 0.319, ast: 0.793, stl: 0.305, blk: 0.724, tpm: 1.89, fgImpact: 0.897, ftImpact: 0, to: -0.891 } },
          { name: "Jan Vide", min: 12, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.58, zScores: { pts: -0.62, reb: -0.388, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: -0.713, to: -0.003 } },
          { name: "Elijah Gertrude", min: 15, pts: 0, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -1.095, reb: -0.742, ast: 0.259, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: -0.003 } },
          { name: "Jurian Dixon", min: 19, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 3.3, zScores: { pts: 1.435, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 1.03, ftImpact: 1.22, to: -0.003 } }
        ]
      }
    },
      {
      id: "401920688",
      line: "Mississippi Valley State Delta Devils 50 @ UConn Huskies 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "UConn", name: "UConn Huskies", score: 86,
        players: [
          { name: "Colben Landrew", min: 31, pts: 15, reb: 12, ast: 1, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 5.27, zScores: { pts: 1.277, reb: 3.146, ast: -0.274, stl: 2.401, blk: -0.419, tpm: 0.219, fgImpact: -0.115, ftImpact: 0.814, to: -1.778 } },
          { name: "Jayden Ross", min: 30, pts: 25, reb: 4, ast: 1, stl: 1, blk: 2, to: 1, tpm: 5, fgm: 8, fga: 16, ftm: 4, fta: 4, composite: 10.61, zScores: { pts: 2.858, reb: 0.319, ast: -0.274, stl: 0.305, blk: 1.867, tpm: 3.56, fgImpact: 0.356, ftImpact: 1.627, to: -0.003 } },
          { name: "Na'jai Hines", min: 28, pts: 12, reb: 10, ast: 2, stl: 1, blk: 5, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 10.16, zScores: { pts: 0.803, reb: 2.439, ast: 0.259, stl: 0.305, blk: 5.298, tpm: -0.616, fgImpact: 1.749, ftImpact: 0.814, to: -0.891 } },
          { name: "Braylon Mullins", min: 28, pts: 19, reb: 6, ast: 5, stl: 3, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 12.01, zScores: { pts: 1.909, reb: 1.026, ast: 1.861, stl: 2.401, blk: 0.724, tpm: 2.725, fgImpact: 1.03, ftImpact: 1.22, to: -0.891 } },
          { name: "Silas Demary Jr.", min: 31, pts: 10, reb: 1, ast: 8, stl: 4, blk: 1, to: 4, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 6.33, zScores: { pts: 0.486, reb: -0.742, ast: 3.463, stl: 3.449, blk: 0.724, tpm: 1.054, fgImpact: -0.248, ftImpact: 0.814, to: -2.665 } },
          { name: "Egor Amosov", min: 14, pts: 3, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.62, reb: -0.742, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -1.101, ftImpact: 0, to: 0.884 } },
          { name: "Oskar Giltay", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.095, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Junior County", min: 17, pts: 2, reb: 1, ast: 6, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: -0.778, reb: -0.742, ast: 2.395, stl: 2.401, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0, to: 0.884 } },
          { name: "Nils Machowski", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Jaye Nash", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401917563",
      line: "USC Trojans 66 @ San Diego Toreros 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USC", name: "USC Trojans", score: 66,
        players: [
          { name: "Adonis Ratliff", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: 3.011, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Jacob Cofie", min: 36, pts: 0, reb: 8, ast: 3, stl: 1, blk: 6, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 5.4, zScores: { pts: -1.095, reb: 1.733, ast: 0.793, stl: 0.305, blk: 6.441, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: -1.778 } },
          { name: "Darius Ratliff", min: 9, pts: 2, reb: 1, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.73, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.003 } },
          { name: "Jalen Cox", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -7.19, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.527, ftImpact: 0, to: -0.891 } },
          { name: "Alijah Arenas", min: 39, pts: 22, reb: 6, ast: 2, stl: 3, blk: 0, to: 6, tpm: 3, fgm: 7, fga: 21, ftm: 5, fta: 9, composite: -1.71, zScores: { pts: 2.384, reb: 1.026, ast: 0.259, stl: 2.401, blk: -0.419, tpm: 1.89, fgImpact: -2.361, ftImpact: -2.447, to: -4.44 } },
          { name: "Christian Collins", min: 33, pts: 13, reb: 11, ast: 1, stl: 2, blk: 2, to: 4, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 6.11, zScores: { pts: 0.961, reb: 2.793, ast: -0.274, stl: 1.353, blk: 1.867, tpm: 1.054, fgImpact: -0.204, ftImpact: 1.22, to: -2.665 } },
          { name: "Aaron Hunkin-Claytor", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "KJ Lewis", min: 31, pts: 18, reb: 5, ast: 1, stl: 0, blk: 2, to: 4, tpm: 1, fgm: 6, fga: 12, ftm: 5, fta: 5, composite: 3.13, zScores: { pts: 1.751, reb: 0.672, ast: -0.274, stl: -0.744, blk: 1.867, tpm: 0.219, fgImpact: 0.267, ftImpact: 2.034, to: -2.665 } },
          { name: "Jadis Jones", min: 31, pts: 11, reb: 9, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 5, fta: 6, composite: 6.73, zScores: { pts: 0.645, reb: 2.086, ast: 0.259, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 1.278, ftImpact: 0.914, to: -0.003 } }
        ]
      },
      home: {
        abbr: "USD", name: "San Diego Toreros", score: 59,
        players: [
          { name: "Sekou Konneh", min: 22, pts: 4, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -2.07, zScores: { pts: -0.462, reb: 1.733, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.674, ftImpact: -1.12, to: -0.003 } },
          { name: "Jevon Hill", min: 19, pts: 16, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 2.7, zScores: { pts: 1.435, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 2.725, fgImpact: 0.941, ftImpact: 0.507, to: -0.891 } },
          { name: "Davion Hill", min: 22, pts: 14, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 5, fta: 7, composite: 1.6, zScores: { pts: 1.119, reb: -0.035, ast: 0.259, stl: 2.401, blk: -0.419, tpm: 0.219, fgImpact: -1.731, ftImpact: -0.207, to: -0.003 } },
          { name: "Marqui Worthy Jr.", min: 28, pts: 4, reb: 5, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 11, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.462, reb: 0.672, ast: 0.793, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: -2.583, ftImpact: 0, to: -0.891 } },
          { name: "Dusty Stromer", min: 35, pts: 11, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.96, zScores: { pts: 0.645, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: -0.967, ftImpact: 0, to: -0.003 } },
          { name: "Brannon Martinsen", min: 4, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.1, zScores: { pts: -0.937, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: -0.713, to: 0.884 } },
          { name: "Antonio Munoz", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.08, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: -0.891 } },
          { name: "Terry McMorris", min: 24, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.462, reb: 1.379, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.674, ftImpact: 0, to: -0.891 } },
          { name: "Jose Roberto Tanchyn", min: 18, pts: 0, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: 2.401, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: 0.884 } },
          { name: "Braylon Roman", min: 7, pts: 2, reb: 0, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.01, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 2.401, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Chace Holley", min: 19, pts: 3, reb: 4, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 3, fta: 4, composite: -1.14, zScores: { pts: -0.62, reb: 0.319, ast: 1.327, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: -2.672, ftImpact: 0.1, to: -0.003 } }
        ]
      }
    },
      {
      id: "401921884",
      line: "Nebraska Cornhuskers 98 @ Penn State Nittany Lions 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 98,
        players: [
          { name: "Braden Frager", min: 28, pts: 23, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 13, ftm: 1, fta: 1, composite: 5.79, zScores: { pts: 2.542, reb: 1.026, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 2.725, fgImpact: 2.308, ftImpact: 0.407, to: -1.778 } },
          { name: "Boden Kapke", min: 23, pts: 14, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 4.33, zScores: { pts: 1.119, reb: -0.035, ast: 0.259, stl: 1.353, blk: 0.724, tpm: 0.219, fgImpact: 1.412, ftImpact: -0.713, to: -0.003 } },
          { name: "Pryce Sandfort", min: 32, pts: 12, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.23, zScores: { pts: 0.803, reb: 1.026, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.604, ftImpact: 0, to: -0.891 } },
          { name: "Cale Jacobsen", min: 28, pts: 9, reb: 3, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: 2.02, zScores: { pts: 0.328, reb: -0.035, ast: 0.793, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: 0.914, to: -0.003 } },
          { name: "Trevan Leonhardt", min: 22, pts: 2, reb: 2, ast: 5, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 4.42, zScores: { pts: -0.778, reb: -0.388, ast: 1.861, stl: 3.449, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Leo Curtis", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Will Cooper", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Damon Wilkinson", min: 15, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -4.5, zScores: { pts: -0.462, reb: 0.319, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: -1.12, to: -0.891 } },
          { name: "Sam Orme", min: 25, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 7, ftm: 2, fta: 2, composite: 8.07, zScores: { pts: 1.909, reb: -0.035, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 2.983, ftImpact: 0.814, to: 0.884 } },
          { name: "Kadyn Betts", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.76, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0.814, to: 0.884 } },
          { name: "Colin Rice", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Connor Essegian", min: 6, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -2.65, zScores: { pts: -0.146, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.471, ftImpact: 0.407, to: -0.891 } },
          { name: "Taj DeGourville", min: 14, pts: 7, reb: 2, ast: 5, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 4.7, zScores: { pts: 0.012, reb: -0.388, ast: 1.861, stl: 2.401, blk: -0.419, tpm: 0.219, fgImpact: 0.133, ftImpact: 0, to: 0.884 } }
        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 69,
        players: [
          { name: "Roko Prkacin", min: 15, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.76, zScores: { pts: -0.462, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0.814, to: -0.891 } },
          { name: "Ivan Juric", min: 23, pts: 11, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 5, composite: -1.71, zScores: { pts: 0.645, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: -1.02, to: -0.003 } },
          { name: "Josh Reed", min: 23, pts: 12, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: 1.06, zScores: { pts: 0.803, reb: 1.026, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -0.586, ftImpact: -0.307, to: -0.003 } },
          { name: "Thomas Allard", min: 28, pts: 13, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 3, composite: 0.87, zScores: { pts: 0.961, reb: -0.742, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: -0.204, ftImpact: -0.307, to: -0.891 } },
          { name: "Dasonte Bowen", min: 27, pts: 0, reb: 0, ast: 7, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.095, reb: -1.095, ast: 2.929, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: -1.778 } },
          { name: "Francois Wibaut", min: 15, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -2.2, zScores: { pts: 0.328, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 1.323, ftImpact: -2.241, to: -0.003 } },
          { name: "Brant Byers", min: 19, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.095, reb: -0.388, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -2.29, ftImpact: 0, to: -0.003 } },
          { name: "Tim Oboh", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Andy Gemao", min: 9, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.42, zScores: { pts: -0.62, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: -0.713, to: -0.891 } },
          { name: "Roberts Blums", min: 31, pts: 15, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 2.79, zScores: { pts: 1.277, reb: 0.319, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 1.89, fgImpact: -0.923, ftImpact: 0.814, to: -1.778 } },
          { name: "Jay Rodgers", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.04, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401921012",
      line: "Denver Pioneers 77 @ Kansas City Roos 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 77,
        players: [
          { name: "Oskar Stumer", min: 38, pts: 10, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 3.51, zScores: { pts: 0.486, reb: 0.672, ast: 1.327, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.133, ftImpact: 1.627, to: -0.003 } },
          { name: "Harry Bates", min: 17, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -1.778 } },
          { name: "Shaun Wysocki", min: 38, pts: 13, reb: 9, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 1, fta: 4, composite: 2.27, zScores: { pts: 0.961, reb: 2.086, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 0.986, ftImpact: -2.954, to: -0.003 } },
          { name: "Carson Johnson", min: 40, pts: 23, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 19, ftm: 4, fta: 5, composite: 2.15, zScores: { pts: 2.542, reb: -0.742, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: -0.789, ftImpact: 0.507, to: -0.891 } },
          { name: "Kam Martin", min: 30, pts: 25, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 13, ftm: 4, fta: 4, composite: 8.42, zScores: { pts: 2.858, reb: 0.319, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 3.56, fgImpact: 1.501, ftImpact: 1.627, to: -0.003 } },
          { name: "Charlie Dimmock", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Spencer Mahoney", min: 17, pts: 3, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.03, zScores: { pts: -0.62, reb: 0.672, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: -0.713, to: -0.891 } },
          { name: "Baba Mbengue", min: 13, pts: 1, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.51, zScores: { pts: -0.937, reb: -0.035, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -0.382, ftImpact: -0.713, to: -0.003 } },
          { name: "Jaelen Nelson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: -0.003 } },
          { name: "Logan Threatt", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      },
      home: {
        abbr: "KC", name: "Kansas City Roos", score: 74,
        players: [

        ]
      }
    },
      {
      id: "401927371",
      line: "Evansville Purple Aces 76 @ Ball State Cardinals 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 76,
        players: [
          { name: "Gustav Winther", min: 30, pts: 10, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 5, fta: 9, composite: -0.46, zScores: { pts: 0.486, reb: 1.026, ast: 0.793, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: -0.674, ftImpact: -2.447, to: -0.891 } },
          { name: "Aaron Gutman", min: 17, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.68, zScores: { pts: -0.778, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0.814, to: -0.891 } },
          { name: "Bryce Quinet", min: 39, pts: 26, reb: 6, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 18, ftm: 6, fta: 8, composite: 7.46, zScores: { pts: 3.016, reb: 1.026, ast: 2.929, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.4, ftImpact: 0.2, to: -0.003 } },
          { name: "Max Langenfeld", min: 30, pts: 8, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.87, zScores: { pts: 0.17, reb: -0.035, ast: -0.808, stl: -0.744, blk: 1.867, tpm: 1.054, fgImpact: -0.63, ftImpact: 0, to: -0.003 } },
          { name: "Makuei Riek", min: 34, pts: 11, reb: 9, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 0.06, zScores: { pts: 0.645, reb: 2.086, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.178, ftImpact: 0.1, to: -0.891 } },
          { name: "James Dyson-Merwe", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -1.778 } },
          { name: "Caden Symons", min: 27, pts: 9, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: 0.328, reb: 0.672, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.559, ftImpact: 0, to: -0.891 } },
          { name: "Luke Ellspermann", min: 15, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.32, zScores: { pts: 0.17, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.897, ftImpact: 0.814, to: 0.884 } }
        ]
      },
      home: {
        abbr: "BALL", name: "Ball State Cardinals", score: 67,
        players: [

        ]
      }
    },
      {
      id: "401925815",
      line: "La Salle Explorers 73 @ Monmouth Hawks 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 73,
        players: [
          { name: "Anthony Finkley", min: 33, pts: 16, reb: 4, ast: 4, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 6.66, zScores: { pts: 1.435, reb: 0.319, ast: 1.327, stl: 3.449, blk: -0.419, tpm: 1.89, fgImpact: 0.267, ftImpact: -0.713, to: -0.891 } },
          { name: "Noah Collier", min: 28, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.74, zScores: { pts: 0.486, reb: 0.672, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: 0.814, to: 0.884 } },
          { name: "Jaden Johnson", min: 29, pts: 14, reb: 1, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 6.23, zScores: { pts: 1.119, reb: -0.742, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: 0.559, ftImpact: 1.627, to: 0.884 } },
          { name: "Kam Burton", min: 17, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -4.81, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -2.672, ftImpact: 0, to: 0.884 } },
          { name: "Rob Dockery", min: 26, pts: 11, reb: 5, ast: 4, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 7, composite: -0.83, zScores: { pts: 0.645, reb: 0.672, ast: 1.327, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.133, ftImpact: -0.207, to: -2.665 } },
          { name: "Eunique Rink", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Bowyn Beatty", min: 10, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 4, composite: -5.42, zScores: { pts: -0.62, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: -2.954, to: -0.003 } },
          { name: "Vice Zanki", min: 4, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.462, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "RJ Smith", min: 13, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.45, zScores: { pts: -0.778, reb: -1.095, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0.814, to: -0.003 } },
          { name: "Devin Booker", min: 25, pts: 13, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: 0.961, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.89, fgImpact: -1.304, ftImpact: 0, to: -0.891 } },
          { name: "Trey Moss", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -1.095, reb: -0.035, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } }
        ]
      },
      home: {
        abbr: "MONM", name: "Monmouth Hawks", score: 68,
        players: [

        ]
      }
    },
      {
      id: "401924739",
      line: "Bryant & Stratton-Albany Bobcats 66 @ Princeton Tigers 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "B&SA", name: "Bryant & Stratton-Albany Bobcats", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "Princ", name: "Princeton Tigers", score: 103,
        players: [
          { name: "Jacob Huggins", min: 19, pts: 13, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 8, composite: -1.49, zScores: { pts: 0.961, reb: -0.035, ast: 1.327, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.367, ftImpact: -4.381, to: -0.003 } },
          { name: "Malik Abdullahi", min: 19, pts: 7, reb: 9, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 3.57, zScores: { pts: 0.012, reb: 2.086, ast: 1.861, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.897, ftImpact: -0.713, to: -0.891 } },
          { name: "Christopher Kirkpatrick", min: 19, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 1.02, zScores: { pts: 0.803, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.133, ftImpact: 0.507, to: -0.003 } },
          { name: "Jack Stanton", min: 11, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.778, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0, to: 0.884 } },
          { name: "Landon Clark", min: 13, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: -0.003 } },
          { name: "Will Kutzler", min: 7, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.11, zScores: { pts: -0.146, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: 0.814, to: -0.003 } },
          { name: "Cash McSweeney", min: 12, pts: 10, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.5, zScores: { pts: 0.486, reb: 0.319, ast: 0.793, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.749, ftImpact: 0, to: 0.884 } },
          { name: "Jacob Hammond", min: 10, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: 0.486, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.604, ftImpact: 0, to: -0.003 } },
          { name: "William Higgs", min: 15, pts: 9, reb: 3, ast: 4, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 3, composite: 0.73, zScores: { pts: 0.328, reb: -0.035, ast: 1.327, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 1.323, ftImpact: -1.834, to: -0.891 } },
          { name: "Noah Cohen", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -4.08, zScores: { pts: -0.62, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0.1, to: 0.884 } },
          { name: "Louis O'Keefe", min: 16, pts: 5, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.19, zScores: { pts: -0.304, reb: -0.035, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: 0.471, ftImpact: 0, to: -0.891 } },
          { name: "Sebastian Whitfield", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -5.8, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: -2.241, to: 0.884 } },
          { name: "Jake Sussberg", min: 17, pts: 6, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -0.19, zScores: { pts: -0.146, reb: -0.388, ast: 0.793, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: -0.307, to: 0.884 } },
          { name: "Ryan Mandes", min: 6, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Cooper Mueller", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Peyton Seals", min: 14, pts: 18, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 5.94, zScores: { pts: 1.751, reb: -0.742, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 2.725, fgImpact: 2.601, ftImpact: 0, to: -0.003 } }
        ]
      }
    },
      {
      id: "401924707",
      line: "Hofstra Pride 69 @ Columbia Lions 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOF", name: "Hofstra Pride", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "Colum", name: "Columbia Lions", score: 59,
        players: [
          { name: "Connor Igoe", min: 29, pts: 5, reb: 7, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.304, reb: 1.379, ast: 1.861, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.056, ftImpact: 0, to: -0.891 } },
          { name: "Mason Ritter", min: 31, pts: 12, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.54, zScores: { pts: 0.803, reb: 1.733, ast: -0.274, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 1.03, ftImpact: 0, to: 0.884 } },
          { name: "Josh Pratt", min: 22, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: 0.17, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: -1.012, ftImpact: 0, to: 0.884 } },
          { name: "Gerard O'Keefe", min: 32, pts: 7, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: 0.012, reb: -1.095, ast: -0.274, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: -2.157, ftImpact: 0, to: 0.884 } },
          { name: "Josiah Cunningham", min: 31, pts: 15, reb: 5, ast: 2, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 0.96, zScores: { pts: 1.277, reb: 0.672, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: 1.03, ftImpact: -0.713, to: -3.553 } },
          { name: "Douglas Langford", min: 19, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.8, zScores: { pts: -0.62, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: -0.713, to: -0.891 } },
          { name: "Michael Madueme", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: -0.003 } },
          { name: "Gabe Hornberger", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.527, ftImpact: 0, to: 0.884 } },
          { name: "Hampton Sanders", min: 19, pts: 9, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 2.19, zScores: { pts: 0.328, reb: -0.742, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.897, ftImpact: 0.814, to: -0.003 } }
        ]
      }
    },
      {
      id: "401923318",
      line: "UAlbany Great Danes 70 @ Cornell Big Red 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UALB", name: "UAlbany Great Danes", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Corn", name: "Cornell Big Red", score: 89,
        players: [
          { name: "Quinn Gibson", min: 18, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 1.18, zScores: { pts: -0.146, reb: 0.672, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: 0.814, to: -0.003 } },
          { name: "Kaspar Sepp", min: 20, pts: 5, reb: 4, ast: 5, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 2, composite: -0.81, zScores: { pts: -0.304, reb: 0.319, ast: 1.861, stl: 0.305, blk: 1.867, tpm: 0.219, fgImpact: -1.056, ftImpact: -2.241, to: -1.778 } },
          { name: "Anthony Nimani", min: 20, pts: 5, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.81, zScores: { pts: -0.304, reb: 1.026, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -1.101, ftImpact: 0.814, to: -0.003 } },
          { name: "Mateen Rafiq", min: 15, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.45, zScores: { pts: -0.146, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: -0.293, ftImpact: -2.241, to: -0.003 } },
          { name: "Jacob Beccles", min: 18, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 0.81, zScores: { pts: 0.328, reb: -0.742, ast: -0.808, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: -0.674, ftImpact: 1.627, to: 0.884 } },
          { name: "Carson Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Mikehi Williams", min: 18, pts: 9, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: 0.328, reb: -0.742, ast: 1.327, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 1.323, ftImpact: 0, to: -0.003 } },
          { name: "Blake Lecklitner", min: 3, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -0.62, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Jax Abalos", min: 5, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: -0.304, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.044, ftImpact: 0.814, to: 0.884 } },
          { name: "Ty Iwanonkiw", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Gioacchino Panzini", min: 17, pts: 5, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 3, composite: -0.8, zScores: { pts: -0.304, reb: 0.672, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.337, ftImpact: -0.307, to: -0.891 } },
          { name: "Ian Imegwu", min: 9, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: 0.17, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.133, ftImpact: 0, to: -0.003 } },
          { name: "Luke Kennevan", min: 13, pts: 3, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -0.92, zScores: { pts: -0.62, reb: -1.095, ast: 0.259, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: -0.713, to: 0.884 } },
          { name: "Sage Mateo", min: 10, pts: 2, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: 0, to: 0.884 } },
          { name: "JJ Sanchez", min: 8, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: -0.146, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.852, ftImpact: 0, to: -0.003 } },
          { name: "Trey Williams", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Ryan Burbach", min: 19, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 4.34, zScores: { pts: 1.277, reb: 0.319, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 1.412, ftImpact: 0, to: 0.884 } },
          { name: "Elijah Griffin", min: 2, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -4.34, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: -2.241, to: 0.884 } }
        ]
      }
    },
      {
      id: "401920198",
      line: "Boston University Terriers 63 @ Saint Joseph's Hawks 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BU", name: "Boston University Terriers", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 74,
        players: [
          { name: "Davis Kemper", min: 18, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.146, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.852, ftImpact: 0, to: -0.891 } },
          { name: "Sean Logan", min: 24, pts: 7, reb: 7, ast: 3, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 5.92, zScores: { pts: 0.012, reb: 1.379, ast: 0.793, stl: -0.744, blk: 5.298, tpm: -0.616, fgImpact: 0.515, ftImpact: -0.713, to: -0.003 } },
          { name: "Khaafiq Myers", min: 27, pts: 15, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 6, fta: 6, composite: 3.72, zScores: { pts: 1.277, reb: 0.319, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.559, ftImpact: 2.441, to: -1.778 } },
          { name: "Logan Carey", min: 25, pts: 5, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.304, reb: -1.095, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.471, ftImpact: 0, to: -0.891 } },
          { name: "Jaiden Glover-Toscano", min: 34, pts: 20, reb: 7, ast: 0, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 17, ftm: 0, fta: 0, composite: 3.44, zScores: { pts: 2.068, reb: 1.379, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 2.725, fgImpact: -0.026, ftImpact: 0, to: -1.778 } },
          { name: "Keoni Sacco", min: 13, pts: 6, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 6, composite: -0.24, zScores: { pts: -0.146, reb: 0.319, ast: 0.793, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.044, ftImpact: -0.613, to: -0.003 } },
          { name: "BJ Ranson", min: 24, pts: 6, reb: 1, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: 0.25, zScores: { pts: -0.146, reb: -0.742, ast: 1.327, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -2.201, ftImpact: 0.814, to: 0.884 } },
          { name: "Mekai Johnson", min: 12, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.41, zScores: { pts: -0.304, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.044, ftImpact: 0.814, to: 0.884 } },
          { name: "Austin Williford", min: 18, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.72, zScores: { pts: -0.462, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.337, ftImpact: -0.713, to: 0.884 } },
          { name: "Owen Verna", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401920079",
      line: "Morgan State Bears 64 @ George Mason Patriots 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MORG", name: "Morgan State Bears", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 93,
        players: [
          { name: "Michael Marcus Jr.", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.88, zScores: { pts: 0.17, reb: 0.319, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.133, ftImpact: 0.814, to: 0.884 } },
          { name: "Efeosa Oliogu-Elabor", min: 20, pts: 3, reb: 6, ast: 7, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 3, fta: 4, composite: 0.79, zScores: { pts: -0.62, reb: 1.026, ast: 2.929, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.908, ftImpact: 0.1, to: -0.003 } },
          { name: "Makhai Valentine", min: 27, pts: 30, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 8, fgm: 11, fga: 13, ftm: 0, fta: 1, composite: 14.99, zScores: { pts: 3.649, reb: 0.672, ast: -0.274, stl: 1.353, blk: 0.724, tpm: 6.065, fgImpact: 3.924, ftImpact: -1.12, to: -0.003 } },
          { name: "Baraka Okojie", min: 21, pts: 8, reb: 1, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 4, fta: 4, composite: 0.2, zScores: { pts: 0.17, reb: -0.742, ast: 1.861, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.82, ftImpact: 1.627, to: 0.884 } },
          { name: "Brayden O'Connor", min: 26, pts: 6, reb: 1, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 0.32, zScores: { pts: -0.146, reb: -0.742, ast: 2.395, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.337, ftImpact: 0.1, to: -0.003 } },
          { name: "Bryton Barrett", min: 7, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 3, composite: -5.15, zScores: { pts: -0.778, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: -0.307, to: -0.891 } },
          { name: "Emmett Adair", min: 6, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.304, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.293, ftImpact: 0, to: 0.884 } },
          { name: "Ryan-Preston Mendy", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Shane Pendergrass", min: 15, pts: 7, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 0.31, zScores: { pts: 0.012, reb: 1.026, ast: -0.808, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: -1.82, ftImpact: 0.814, to: 0.884 } },
          { name: "Elijah Jones", min: 13, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: 0.012, reb: 0.319, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.515, ftImpact: 0, to: 0.884 } },
          { name: "James Nnaji", min: 15, pts: 9, reb: 6, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 7, composite: 0.53, zScores: { pts: 0.328, reb: 1.026, ast: -0.808, stl: 1.353, blk: 0.724, tpm: -0.616, fgImpact: 0.897, ftImpact: -3.261, to: 0.884 } },
          { name: "Lilian Marville", min: 8, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Peyton Miller", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Malik Presley", min: 20, pts: 8, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.57, zScores: { pts: 0.17, reb: -0.388, ast: 0.259, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.515, ftImpact: 0.814, to: 0.884 } }
        ]
      }
    },
      {
      id: "401919812",
      line: "Long Island University Sharks 46 @ Notre Dame Fighting Irish 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIU", name: "Long Island University Sharks", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 80,
        players: [
          { name: "Brady Koehler", min: 24, pts: 14, reb: 6, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 5, fta: 6, composite: 4.62, zScores: { pts: 1.119, reb: 1.026, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 1.89, fgImpact: -0.63, ftImpact: 0.914, to: -0.891 } },
          { name: "Logan Duncomb", min: 22, pts: 10, reb: 10, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 2, composite: -2.82, zScores: { pts: 0.486, reb: 2.439, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 1.749, ftImpact: -2.241, to: -2.665 } },
          { name: "Ethan Roberts", min: 22, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 3.52, zScores: { pts: 0.803, reb: 0.672, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -0.248, ftImpact: 1.627, to: -0.003 } },
          { name: "Braeden Smith", min: 21, pts: 4, reb: 1, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -1.15, zScores: { pts: -0.462, reb: -0.742, ast: 1.861, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 1.627, to: -0.891 } },
          { name: "Braeden Shrewsberry", min: 25, pts: 15, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 2.43, zScores: { pts: 1.277, reb: -0.388, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 0.604, ftImpact: 0.1, to: -0.891 } },
          { name: "Luke Devine", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Bryce Ruglass Dortch", min: 16, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.59, zScores: { pts: -0.62, reb: 1.026, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: -0.713, to: 0.884 } },
          { name: "Yoro Diallo", min: 11, pts: 0, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -1.095, reb: 0.319, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Gan-Erdene Solongo", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Jake Burow", min: 1, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Devin Brown", min: 14, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.095, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Brady Stevens", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.76, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0.814, to: 0.884 } },
          { name: "Jonathan Sanderson", min: 16, pts: 11, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 1.69, zScores: { pts: 0.645, reb: -0.388, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.178, ftImpact: 1.22, to: -0.003 } },
          { name: "Logan Imes", min: 19, pts: 5, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.72, zScores: { pts: -0.304, reb: -0.035, ast: -0.274, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: 0.089, ftImpact: 0, to: -0.003 } }
        ]
      }
    },
      {
      id: "401919024",
      line: "Belmont Bruins 68 @ UAB Blazers 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Belm", name: "Belmont Bruins", score: 68,
        players: [
          { name: "Vincent Neugebauer", min: 28, pts: 18, reb: 10, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 8, fga: 11, ftm: 2, fta: 4, composite: 3.48, zScores: { pts: 1.751, reb: 2.439, ast: -0.274, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 2.264, ftImpact: -1.427, to: -1.778 } },
          { name: "Ethan Sage", min: 29, pts: 1, reb: 2, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -2.1, zScores: { pts: -0.937, reb: -0.388, ast: 0.793, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: -0.382, ftImpact: -0.713, to: -0.891 } },
          { name: "Matthew Zobrist", min: 18, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: -0.778, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.891 } },
          { name: "Jabez Jenkins", min: 33, pts: 5, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 4, composite: -5.57, zScores: { pts: -0.304, reb: 1.379, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.438, ftImpact: -2.954, to: -1.778 } },
          { name: "Isaiah West", min: 33, pts: 12, reb: 8, ast: 5, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 3.54, zScores: { pts: 0.803, reb: 1.733, ast: 1.861, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: 0.559, ftImpact: 0.1, to: -2.665 } },
          { name: "Charlie Gersmehl", min: 5, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Kayden Fish", min: 12, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -2.93, zScores: { pts: -0.462, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 1.627, to: -0.003 } },
          { name: "Aleksa Ristic", min: 10, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.62, reb: -0.742, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.426, ftImpact: 0, to: -0.891 } },
          { name: "Cooper Haynes", min: 32, pts: 21, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 6, fta: 9, composite: 4.54, zScores: { pts: 2.226, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 3.56, fgImpact: 0.986, ftImpact: -0.92, to: -0.003 } }
        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 62,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 35, pts: 12, reb: 6, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 3.78, zScores: { pts: 0.803, reb: 1.026, ast: -0.808, stl: 1.353, blk: 1.867, tpm: -0.616, fgImpact: -0.586, ftImpact: 1.627, to: -0.891 } },
          { name: "Jeremy Elyzee", min: 22, pts: 3, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 6, composite: -4.37, zScores: { pts: -0.62, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: -2.14, to: -0.003 } },
          { name: "Salim London", min: 36, pts: 7, reb: 2, ast: 4, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: 3.26, zScores: { pts: 0.012, reb: -0.388, ast: 1.327, stl: 3.449, blk: -0.419, tpm: -0.616, fgImpact: -1.393, ftImpact: 0.407, to: 0.884 } },
          { name: "Justyn Fernandez", min: 21, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: 0.328, reb: -0.388, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.731, ftImpact: 0, to: -0.891 } },
          { name: "Deuce Jones", min: 27, pts: 7, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 7, fta: 8, composite: -2.08, zScores: { pts: 0.012, reb: -0.035, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.908, ftImpact: 1.727, to: -0.891 } },
          { name: "Aleks Alston", min: 19, pts: 6, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 1.54, zScores: { pts: -0.146, reb: 0.672, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 1.627, to: 0.884 } },
          { name: "Matt Mbole", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Elijah Duval", min: 14, pts: 6, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 2, composite: -2.8, zScores: { pts: -0.146, reb: 0.319, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.63, ftImpact: -2.241, to: 0.884 } },
          { name: "T.J. Caldwell", min: 22, pts: 12, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 0.04, zScores: { pts: 0.803, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 1.323, ftImpact: 0.814, to: -0.891 } }
        ]
      }
    },
      {
      id: "401909733",
      line: "Hampton Pirates 64 @ Wake Forest Demon Deacons 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HAMP", name: "Hampton Pirates", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 106,
        players: [
          { name: "Gallagher Placide", min: 25, pts: 21, reb: 5, ast: 0, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 11, ftm: 3, fta: 5, composite: 6.46, zScores: { pts: 2.226, reb: 0.672, ast: -0.808, stl: 1.353, blk: 0.724, tpm: 1.054, fgImpact: 2.264, ftImpact: -1.02, to: -0.003 } },
          { name: "Gavin Placide", min: 25, pts: 16, reb: 10, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 9, ftm: 2, fta: 6, composite: 0.79, zScores: { pts: 1.435, reb: 2.439, ast: -0.274, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: 2.219, ftImpact: -3.668, to: -1.778 } },
          { name: "Kevair Kennedy", min: 29, pts: 19, reb: 5, ast: 8, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 3, fta: 5, composite: 7.06, zScores: { pts: 1.909, reb: 0.672, ast: 3.463, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.882, ftImpact: -1.02, to: 0.884 } },
          { name: "Justin Ray", min: 30, pts: 16, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 6.3, zScores: { pts: 1.435, reb: -0.742, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 2.175, ftImpact: 0.814, to: 0.884 } },
          { name: "Jamari McDowell", min: 24, pts: 6, reb: 4, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.2, zScores: { pts: -0.146, reb: 0.319, ast: 0.793, stl: -0.744, blk: 0.724, tpm: 1.054, fgImpact: 0.089, ftImpact: 0, to: -0.891 } },
          { name: "Xander Pintelon", min: 19, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.61, zScores: { pts: 0.328, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 0.515, ftImpact: 0, to: 0.884 } },
          { name: "Ring Nyeri", min: 6, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 4, fta: 4, composite: 0.46, zScores: { pts: 0.012, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.426, ftImpact: 1.627, to: 0.884 } },
          { name: "Vincent Ricchiuti", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: -0.003 } },
          { name: "Vincent Chaudhri", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Justin Abson", min: 11, pts: 3, reb: 3, ast: 1, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: 4.63, zScores: { pts: -0.62, reb: -0.035, ast: -0.274, stl: 0.305, blk: 4.154, tpm: -0.616, fgImpact: 0.426, ftImpact: 0.407, to: 0.884 } },
          { name: "Maddox Watson", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Anson Beard Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Isaac Carr", min: 17, pts: 9, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.03, zScores: { pts: 0.328, reb: -1.095, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.133, ftImpact: 0.814, to: -0.003 } }
        ]
      }
    },
      {
      id: "401909721",
      line: "Colgate Raiders 57 @ Syracuse Orange 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COLG", name: "Colgate Raiders", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: 81,
        players: [
          { name: "Mark Morano", min: 21, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.67, zScores: { pts: 0.645, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 1.323, ftImpact: 0, to: -0.003 } },
          { name: "Amarri Monroe", min: 23, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 4.18, zScores: { pts: 0.803, reb: -0.035, ast: 0.259, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.941, ftImpact: 1.22, to: 0.884 } },
          { name: "Sadiq White Jr.", min: 28, pts: 13, reb: 8, ast: 0, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 5.08, zScores: { pts: 0.961, reb: 1.733, ast: -0.808, stl: 1.353, blk: 0.724, tpm: 0.219, fgImpact: 1.793, ftImpact: 0, to: -0.891 } },
          { name: "Luke Wilson", min: 26, pts: 22, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 8, ftm: 6, fta: 7, composite: 4.84, zScores: { pts: 2.384, reb: 0.672, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 3.409, ftImpact: 1.32, to: -0.891 } },
          { name: "Ryan Moesch", min: 39, pts: 9, reb: 7, ast: 12, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 2, fta: 2, composite: 5.68, zScores: { pts: 0.328, reb: 1.379, ast: 5.598, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -2.538, ftImpact: 0.814, to: -0.003 } },
          { name: "Francis Folefac", min: 16, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.79, zScores: { pts: -0.778, reb: -0.035, ast: -0.274, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Abdramane Siby", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Iker Martinez", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Ethan Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Aiden Tobiason", min: 24, pts: 9, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.03, zScores: { pts: 0.328, reb: 0.319, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: -0.248, ftImpact: 0, to: -0.891 } },
          { name: "Kiyan Anthony", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.62, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.719, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401909539",
      line: "Fairfield Stags 56 @ Providence Friars 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAIR", name: "Fairfield Stags", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Prov", name: "Providence Friars", score: 93,
        players: [
          { name: "Jacob Bannarbie", min: 17, pts: 4, reb: 0, ast: 3, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.462, reb: -1.095, ast: 0.793, stl: 1.353, blk: 0.724, tpm: -0.616, fgImpact: 0.089, ftImpact: 0, to: -0.891 } },
          { name: "Arrinten Page", min: 22, pts: 18, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 5.93, zScores: { pts: 1.751, reb: 1.026, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 0.693, ftImpact: 0.407, to: -0.003 } },
          { name: "Malik Mack", min: 24, pts: 13, reb: 5, ast: 8, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 10.94, zScores: { pts: 0.961, reb: 0.672, ast: 3.463, stl: 1.353, blk: -0.419, tpm: 1.89, fgImpact: 1.323, ftImpact: 0.814, to: 0.884 } },
          { name: "Devin Vanterpool", min: 22, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -2.23, zScores: { pts: 0.012, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.63, ftImpact: 0, to: -0.003 } },
          { name: "Miles Byrd", min: 16, pts: 11, reb: 5, ast: 2, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 7.15, zScores: { pts: 0.645, reb: 0.672, ast: 0.259, stl: 2.401, blk: 0.724, tpm: 1.89, fgImpact: 0.559, ftImpact: 0, to: -0.003 } },
          { name: "Leonardo Marangon", min: 9, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.22, zScores: { pts: -0.462, reb: -0.035, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.719, ftImpact: -0.713, to: 0.884 } },
          { name: "Javon Bardwell", min: 15, pts: 7, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -1, zScores: { pts: 0.012, reb: 0.672, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -1.012, ftImpact: -0.713, to: -0.003 } },
          { name: "Elijah Saunders", min: 15, pts: 15, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: 1.277, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 3.56, fgImpact: 0.604, ftImpact: 0, to: -1.778 } },
          { name: "Samson Aletan", min: 16, pts: 2, reb: 4, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.34, zScores: { pts: -0.778, reb: 0.319, ast: -0.274, stl: -0.744, blk: 3.011, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -0.003 } },
          { name: "John Jackson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Ryan Sabol", min: 14, pts: 6, reb: 1, ast: 2, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.24, zScores: { pts: -0.146, reb: -0.742, ast: 0.259, stl: 2.401, blk: -0.419, tpm: 1.054, fgImpact: -1.056, ftImpact: 0, to: 0.884 } },
          { name: "Ryan Mela", min: 9, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.62, zScores: { pts: -0.462, reb: -0.035, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0.814, to: 0.884 } },
          { name: "Gavin Hightower", min: 20, pts: 2, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.778, reb: 0.319, ast: 1.327, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.891 } }
        ]
      }
    },
      {
      id: "401921806",
      line: "Bryant Bulldogs 42 @ Kentucky Wildcats 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BRY", name: "Bryant Bulldogs", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 75,
        players: [
          { name: "Ousmane N'Diaye", min: 16, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -1.095, reb: 0.319, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Milan Momcilovic", min: 27, pts: 12, reb: 5, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: 3.71, zScores: { pts: 0.803, reb: 0.672, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -0.586, ftImpact: -0.307, to: 0.884 } },
          { name: "Malachi Moreno", min: 25, pts: 19, reb: 11, ast: 3, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 7, fga: 11, ftm: 5, fta: 6, composite: 7.64, zScores: { pts: 1.909, reb: 2.793, ast: 0.793, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 1.456, ftImpact: 0.914, to: -1.778 } },
          { name: "Alex Wilkins", min: 19, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -0.462, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: -0.891 } },
          { name: "Zoom Diallo", min: 24, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: 0.17, reb: -0.035, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: 0, to: -0.891 } },
          { name: "Reece Potter", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -7.43, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: -2.241, to: -0.003 } },
          { name: "Braydon Hawthorne", min: 20, pts: 7, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.68, zScores: { pts: 0.012, reb: -0.035, ast: -0.274, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: 0.897, ftImpact: 0, to: 0.884 } },
          { name: "Justin McBride", min: 16, pts: 4, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.01, zScores: { pts: -0.462, reb: 0.319, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.089, ftImpact: 0, to: -0.003 } },
          { name: "Franck Kepnang", min: 9, pts: 2, reb: 3, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -0.778, reb: -0.035, ast: -0.274, stl: -0.744, blk: 3.011, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.003 } },
          { name: "Mason Williams", min: 19, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 2.82, zScores: { pts: 0.803, reb: -0.388, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 1.367, ftImpact: 0, to: 0.884 } },
          { name: "Jerone Morton", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Kam Williams", min: 15, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.58, zScores: { pts: 0.012, reb: 0.319, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.515, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401929000",
      line: "Saint Xavier Cougars 53 @ Valparaiso Beacons 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STX", name: "Saint Xavier Cougars", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 96,
        players: [
          { name: "Carter Hopoi", min: 18, pts: 19, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 5, fta: 6, composite: 4.35, zScores: { pts: 1.909, reb: -0.035, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 2.219, ftImpact: 0.914, to: 0.884 } },
          { name: "JT Pettigrew", min: 25, pts: 15, reb: 7, ast: 5, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 5.69, zScores: { pts: 1.277, reb: 1.379, ast: 1.861, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: -0.071, ftImpact: 0, to: -0.003 } },
          { name: "Terron Garrett", min: 21, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: 0.012, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.897, ftImpact: 0, to: -0.003 } },
          { name: "Sader Servilus", min: 12, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.462, reb: -0.035, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: 0, to: 0.884 } },
          { name: "Rakim Chaney", min: 24, pts: 6, reb: 3, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.51, zScores: { pts: -0.146, reb: -0.035, ast: 1.861, stl: 1.353, blk: 0.724, tpm: -0.616, fgImpact: -0.63, ftImpact: 0, to: -0.003 } },
          { name: "Hudson Scroggins", min: 18, pts: 8, reb: 10, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.96, zScores: { pts: 0.17, reb: 2.439, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: 0, to: 0.884 } },
          { name: "George Richardson", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Kobe Walker", min: 14, pts: 10, reb: 9, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.66, zScores: { pts: 0.486, reb: 2.086, ast: -0.274, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 1.749, ftImpact: 0, to: -0.891 } },
          { name: "Kai Yu", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Dylan Moles", min: 10, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.146, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.089, ftImpact: 0, to: 0.884 } },
          { name: "Rajan Roberts", min: 12, pts: 4, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -3.61, zScores: { pts: -0.462, reb: -0.742, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: -1.12, to: -0.003 } },
          { name: "Camden Webster", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Nick Lombardi", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Justus McNair", min: 19, pts: 8, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.33, zScores: { pts: 0.17, reb: -0.388, ast: -0.808, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -0.63, ftImpact: 0, to: -0.003 } },
          { name: "Bruno Alocen", min: 17, pts: 5, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: -0.304, reb: -0.035, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.089, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401927359",
      line: "Green Bay Phoenix 70 @ Bradley Braves 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GB", name: "Green Bay Phoenix", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 60,
        players: [
          { name: "Ben Thornbrue", min: 26, pts: 14, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 4.31, zScores: { pts: 1.119, reb: -0.388, ast: -0.808, stl: 0.305, blk: 0.724, tpm: 1.054, fgImpact: -0.204, ftImpact: 1.627, to: 0.884 } },
          { name: "Josh Ibukunoluwa", min: 24, pts: 6, reb: 7, ast: 2, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.146, reb: 1.379, ast: 0.259, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: -0.63, ftImpact: 0, to: -2.665 } },
          { name: "Max Gaspa", min: 21, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.62, reb: -0.742, ast: 0.793, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.426, ftImpact: 0, to: -0.891 } },
          { name: "Timoty van der Knaap", min: 22, pts: 7, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -1.72, zScores: { pts: 0.012, reb: 1.026, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.897, ftImpact: -0.713, to: -0.891 } },
          { name: "Trevon Payton", min: 35, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 3, fta: 3, composite: 0.17, zScores: { pts: 0.328, reb: 0.672, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: -2.201, ftImpact: 1.22, to: -0.003 } },
          { name: "Xander Alarie", min: 27, pts: 13, reb: 6, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 6, fta: 9, composite: 1.84, zScores: { pts: 0.961, reb: 1.026, ast: 0.259, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: -0.63, ftImpact: -0.92, to: -0.003 } },
          { name: "Dimitrije Pavlovic", min: 19, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.462, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: -0.003 } },
          { name: "Kyle Grill", min: 15, pts: 2, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.778, reb: 0.672, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0, to: -0.003 } },
          { name: "Jackson Seastrunk", min: 8, pts: 2, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -4.44, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: -2.241, to: 0.884 } },
          { name: "Gus Rugaard", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401925110",
      line: "UT Rio Grande Valley Vaqueros 51 @ Texas State Bobcats 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RGV", name: "UT Rio Grande Valley Vaqueros", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 57,
        players: [
          { name: "DJ Hall", min: 30, pts: 15, reb: 10, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 13, ftm: 3, fta: 3, composite: 4.17, zScores: { pts: 1.277, reb: 2.439, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.115, ftImpact: 1.22, to: 0.884 } },
          { name: "Paul Djobet", min: 34, pts: 9, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: 2.05, zScores: { pts: 0.328, reb: 1.733, ast: -0.274, stl: -0.744, blk: 0.724, tpm: 1.89, fgImpact: -0.248, ftImpact: -2.241, to: 0.884 } },
          { name: "Robert Fields", min: 22, pts: 4, reb: 10, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: 0.03, zScores: { pts: -0.462, reb: 2.439, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: -0.293, ftImpact: -2.241, to: 0.884 } },
          { name: "Dimp Pernell", min: 31, pts: 7, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 0.9, zScores: { pts: 0.012, reb: 0.319, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.248, ftImpact: 0.407, to: 0.884 } },
          { name: "Kaden Gumbs", min: 18, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.778, reb: -0.035, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -1.482, ftImpact: 0, to: -0.003 } },
          { name: "David Abisogun", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Kole Grandison", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.57, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: -0.003 } },
          { name: "Ronald Jessamy", min: 9, pts: 3, reb: 4, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 6, composite: -1.83, zScores: { pts: -0.62, reb: 0.319, ast: -0.274, stl: -0.744, blk: 3.011, tpm: -0.616, fgImpact: -0.763, ftImpact: -2.14, to: -0.003 } },
          { name: "KJ Younger", min: 9, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -4.69, zScores: { pts: -0.462, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.101, ftImpact: -0.307, to: -0.891 } },
          { name: "Ky Pernell", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Quel'Ron House", min: 22, pts: 13, reb: 3, ast: 2, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: -2.56, zScores: { pts: 0.961, reb: -0.035, ast: 0.259, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -0.541, ftImpact: 0.1, to: -2.665 } },
          { name: "Caleb Steger", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401919052",
      line: "Alabama State Hornets 51 @ TCU Horned Frogs 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALST", name: "Alabama State Hornets", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 88,
        players: [
          { name: "Xavier Edmonds", min: 21, pts: 19, reb: 8, ast: 4, stl: 2, blk: 3, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 5, fta: 5, composite: 12.97, zScores: { pts: 1.909, reb: 1.733, ast: 1.327, stl: 1.353, blk: 3.011, tpm: -0.616, fgImpact: 2.219, ftImpact: 2.034, to: -0.003 } },
          { name: "Robbie Avila", min: 20, pts: 9, reb: 4, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 5, fta: 6, composite: 2.6, zScores: { pts: 0.328, reb: 0.319, ast: 0.259, stl: 1.353, blk: 0.724, tpm: -0.616, fgImpact: -0.674, ftImpact: 0.914, to: -0.003 } },
          { name: "Tanner Toolson", min: 25, pts: 10, reb: 2, ast: 2, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 0.73, zScores: { pts: 0.486, reb: -0.388, ast: 0.259, stl: 1.353, blk: 0.724, tpm: 0.219, fgImpact: -0.248, ftImpact: 0.1, to: -1.778 } },
          { name: "Brock Harding", min: 26, pts: 6, reb: 1, ast: 6, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.82, zScores: { pts: -0.146, reb: -0.742, ast: 2.395, stl: 1.353, blk: -0.419, tpm: 1.054, fgImpact: -0.674, ftImpact: 0, to: -0.003 } },
          { name: "Micah Robinson", min: 17, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.74, zScores: { pts: 0.012, reb: 0.672, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.293, ftImpact: 0.814, to: -1.778 } },
          { name: "Ryan Hunt", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.43, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.003 } },
          { name: "Milos Sojic", min: 6, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -2.2, zScores: { pts: -0.462, reb: -0.742, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: -2.241, to: 0.884 } },
          { name: "DJ Thomas", min: 18, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.76, zScores: { pts: -0.146, reb: 1.026, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: 0.814, to: 0.884 } },
          { name: "Sam Fleming", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Jack Wegman", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Ricards Aizpurs", min: 10, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 5, fta: 8, composite: -4.1, zScores: { pts: -0.304, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: -1.327, to: -0.003 } },
          { name: "Trent Lincoln", min: 22, pts: 6, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -1.95, zScores: { pts: -0.146, reb: -0.742, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: -1.427, to: 0.884 } },
          { name: "Gavin Sykes", min: 18, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 0.56, zScores: { pts: 0.803, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.604, ftImpact: 0.407, to: 0.884 } },
          { name: "Gavin Murphy", min: 1, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401918974",
      line: "UTSA Roadrunners 46 @ SMU Mustangs 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 46,
        players: [
          { name: "Jayson Peterson", min: 18, pts: 6, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.146, reb: 0.319, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.515, ftImpact: 0, to: -0.003 } },
          { name: "JJ Kelly", min: 31, pts: 10, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: -0.31, zScores: { pts: 0.486, reb: -0.035, ast: -0.808, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: -0.248, ftImpact: 0.1, to: -0.003 } },
          { name: "KJ Tenner", min: 25, pts: 4, reb: 1, ast: 5, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.462, reb: -0.742, ast: 1.861, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -1.82, ftImpact: 0, to: -0.003 } },
          { name: "Shey Eberwein", min: 26, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: 0.012, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.393, ftImpact: 0, to: -0.891 } },
          { name: "Isaiah Watts", min: 20, pts: 5, reb: 4, ast: 2, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 10, ftm: 1, fta: 1, composite: -0.86, zScores: { pts: -0.304, reb: 0.319, ast: 0.259, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: -2.201, ftImpact: 0.407, to: -0.891 } },
          { name: "Chinedum Okpukpara", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Mike Broxton Jr.", min: 8, pts: 4, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.462, reb: -1.095, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: 0, to: 0.884 } },
          { name: "Ashton Smith", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Josiah LeGree", min: 14, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.62, zScores: { pts: -1.095, reb: -0.742, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.908, ftImpact: 0, to: -0.891 } },
          { name: "Dorian Hayes", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.908, ftImpact: 0, to: 0.884 } },
          { name: "Isaiah Coleman", min: 24, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: 0.17, reb: -0.035, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.204, ftImpact: 0, to: -2.665 } },
          { name: "Demari Williams", min: 11, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.11, zScores: { pts: -0.778, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0.814, to: 0.884 } }
        ]
      },
      home: {
        abbr: "SMU", name: "SMU Mustangs", score: 103,
        players: [
          { name: "Jaden Toombs", min: 23, pts: 14, reb: 12, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 11, ftm: 0, fta: 1, composite: 6.69, zScores: { pts: 1.119, reb: 3.146, ast: 0.793, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: 1.456, ftImpact: -1.12, to: 0.884 } },
          { name: "David Terrell Jr.", min: 22, pts: 17, reb: 4, ast: 4, stl: 4, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 9, ftm: 5, fta: 5, composite: 6.43, zScores: { pts: 1.593, reb: 0.319, ast: 1.327, stl: 3.449, blk: -0.419, tpm: -0.616, fgImpact: 1.412, ftImpact: 2.034, to: -2.665 } },
          { name: "Rowan Brumbaugh", min: 24, pts: 4, reb: 2, ast: 6, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.93, zScores: { pts: -0.462, reb: -0.388, ast: 2.395, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: 0.089, ftImpact: 0, to: 0.884 } },
          { name: "Oziyah Sellers", min: 25, pts: 17, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 5, fta: 5, composite: 3.87, zScores: { pts: 1.593, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 1.367, ftImpact: 2.034, to: -0.003 } },
          { name: "Jakub Szumert", min: 17, pts: 8, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 0.14, zScores: { pts: 0.17, reb: 0.672, ast: -0.274, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.515, ftImpact: -0.307, to: -0.003 } },
          { name: "Billy White III", min: 18, pts: 8, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: 0.17, reb: 0.672, ast: -0.274, stl: -0.744, blk: 0.724, tpm: 1.054, fgImpact: 0.897, ftImpact: 0, to: -0.003 } },
          { name: "Johan Munch", min: 18, pts: 12, reb: 6, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 4, composite: 3.11, zScores: { pts: 0.803, reb: 1.026, ast: 0.259, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 2.131, ftImpact: -1.427, to: -0.003 } },
          { name: "Nic Codie", min: 12, pts: 2, reb: 1, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: -0.778, reb: -0.742, ast: 0.793, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Nigel Walls", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: -0.003 } },
          { name: "Jacob Patrick", min: 14, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.462, reb: -0.742, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "Niccolo Kalischer-Stork", min: 1, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.462, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "Cameron Lomax", min: 16, pts: 10, reb: 0, ast: 6, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 3, composite: 1.97, zScores: { pts: 0.486, reb: -1.095, ast: 2.395, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.248, ftImpact: 1.22, to: -0.891 } },
          { name: "Gehrig Normand", min: 3, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.62, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.044, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401928815",
      line: "Oakland Golden Grizzlies 64 @ Arkansas Razorbacks 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OAK", name: "Oakland Golden Grizzlies", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 91,
        players: [
          { name: "Miikka Muurinen", min: 22, pts: 11, reb: 9, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 3.49, zScores: { pts: 0.645, reb: 2.086, ast: -0.808, stl: -0.744, blk: 1.867, tpm: 0.219, fgImpact: -0.586, ftImpact: 0.814, to: -0.003 } },
          { name: "Cooper Bowser", min: 23, pts: 4, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.64, zScores: { pts: -0.462, reb: 0.672, ast: -0.808, stl: -0.744, blk: 3.011, tpm: -0.616, fgImpact: -0.293, ftImpact: 0, to: 0.884 } },
          { name: "Davion Thompson", min: 32, pts: 8, reb: 2, ast: 11, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 4.49, zScores: { pts: 0.17, reb: -0.388, ast: 5.064, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.63, ftImpact: -0.713, to: 0.884 } },
          { name: "Jordan Smith Jr.", min: 33, pts: 19, reb: 2, ast: 7, stl: 5, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 13, ftm: 0, fta: 1, composite: 7.27, zScores: { pts: 1.909, reb: -0.388, ast: 2.929, stl: 4.498, blk: -0.419, tpm: 0.219, fgImpact: 2.308, ftImpact: -1.12, to: -2.665 } },
          { name: "Billy Richmond III", min: 28, pts: 23, reb: 4, ast: 5, stl: 2, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 12, ftm: 4, fta: 6, composite: 8.18, zScores: { pts: 2.542, reb: 0.319, ast: 1.861, stl: 1.353, blk: 0.724, tpm: 1.89, fgImpact: 1.882, ftImpact: -0.613, to: -1.778 } },
          { name: "Ilia Frolov", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Abdou Toure", min: 15, pts: 4, reb: 1, ast: 3, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: -0.462, reb: -0.742, ast: 0.793, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "Caleb Ourigou", min: 10, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 0, composite: 0.91, zScores: { pts: 0.803, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 2.557, ftImpact: 0, to: 0.884 } },
          { name: "JJ Andrews", min: 20, pts: 2, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 0.97, zScores: { pts: -0.778, reb: 0.672, ast: -0.274, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: -0.763, ftImpact: 0.814, to: 0.884 } },
          { name: "Maper Maker", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.095, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Ayden Kelley", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Jeremiah Wilkinson", min: 10, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.146, reb: -0.742, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -0.293, ftImpact: 0, to: -0.003 } },
          { name: "Amere Brown", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401922234",
      line: "Queens University Royals 85 @ Colorado State Rams 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUC", name: "Queens University Royals", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "ColSt", name: "Colorado State Rams", score: 88,
        players: [
          { name: "Kyle Jorgensen", min: 33, pts: 23, reb: 9, ast: 4, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 14, ftm: 2, fta: 2, composite: 11.61, zScores: { pts: 2.542, reb: 2.086, ast: 1.327, stl: 0.305, blk: 0.724, tpm: 1.89, fgImpact: 1.927, ftImpact: 0.814, to: -0.003 } },
          { name: "Carey Booth", min: 30, pts: 17, reb: 4, ast: 0, stl: 0, blk: 4, to: 2, tpm: 1, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 5.73, zScores: { pts: 1.593, reb: 0.319, ast: -0.808, stl: -0.744, blk: 4.154, tpm: 0.219, fgImpact: 1.074, ftImpact: 0.814, to: -0.891 } },
          { name: "Jojo McIver", min: 25, pts: 13, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 2.51, zScores: { pts: 0.961, reb: -0.035, ast: -0.808, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 1.749, ftImpact: 1.22, to: -0.891 } },
          { name: "Josh Pascarelli", min: 27, pts: 8, reb: 5, ast: 3, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 2.24, zScores: { pts: 0.17, reb: 0.672, ast: 0.793, stl: 2.401, blk: 0.724, tpm: 0.219, fgImpact: -0.248, ftImpact: -0.713, to: -1.778 } },
          { name: "Jase Butler", min: 30, pts: 8, reb: 3, ast: 6, stl: 0, blk: 0, to: 5, tpm: 0, fgm: 1, fga: 2, ftm: 6, fta: 6, composite: -0.32, zScores: { pts: 0.17, reb: -0.035, ast: 2.395, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 2.441, to: -3.553 } },
          { name: "Eric Fiedler", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Rashaan Mbemba", min: 12, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: 0.17, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 1.323, ftImpact: 0, to: -0.891 } },
          { name: "Amondo Miller Jr.", min: 10, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.778, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Pops Dunson", min: 13, pts: 2, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.93, zScores: { pts: -0.778, reb: -0.742, ast: 1.327, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: -0.003 } },
          { name: "Justin Menard", min: 15, pts: 7, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 3, composite: 0.92, zScores: { pts: 0.012, reb: -0.742, ast: 0.793, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: -0.674, ftImpact: 1.22, to: -0.003 } }
        ]
      }
    },
      {
      id: "401921885",
      line: "Purdue Boilermakers 65 @ Wisconsin Badgers 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 65,
        players: [
          { name: "Caden Pierce", min: 30, pts: 5, reb: 10, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: 2.68, zScores: { pts: -0.304, reb: 2.439, ast: -0.274, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: 0.852, ftImpact: -1.12, to: 0.884 } },
          { name: "Daniel Jacobsen", min: 33, pts: 8, reb: 5, ast: 1, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: 2.95, zScores: { pts: 0.17, reb: 0.672, ast: -0.274, stl: -0.744, blk: 4.154, tpm: -0.616, fgImpact: 0.133, ftImpact: -1.427, to: 0.884 } },
          { name: "Luke Ertel", min: 32, pts: 24, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 12, ftm: 6, fta: 7, composite: 6.34, zScores: { pts: 2.7, reb: -0.035, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 2.725, fgImpact: 1.074, ftImpact: 1.32, to: -0.003 } },
          { name: "C.J. Cox", min: 24, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.462, reb: 0.319, ast: 0.793, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.438, ftImpact: 0, to: -0.003 } },
          { name: "Antione West Jr", min: 28, pts: 10, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: -2.6, zScores: { pts: 0.486, reb: 0.672, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -1.393, ftImpact: 0.1, to: -1.778 } },
          { name: "Enzo Shahrvin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Raleigh Burgess", min: 4, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.462, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.852, ftImpact: 0, to: 0.884 } },
          { name: "Omer Mayer", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.763, ftImpact: 0, to: 0.884 } },
          { name: "Jacob Webber", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Jack Benter", min: 24, pts: 6, reb: 0, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 1.06, zScores: { pts: -0.146, reb: -1.095, ast: 0.793, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: 0.089, ftImpact: -0.713, to: 0.884 } },
          { name: "Gicarri Harris", min: 13, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -4.67, zScores: { pts: -0.462, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: -1.12, to: 0.884 } }
        ]
      },
      home: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 62,
        players: [
          { name: "Will Garlock", min: 18, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: -0.462, reb: -0.035, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: 0, to: 0.884 } },
          { name: "Nolan Winter", min: 33, pts: 17, reb: 12, ast: 0, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 4.53, zScores: { pts: 1.593, reb: 3.146, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.648, ftImpact: 1.627, to: -1.778 } },
          { name: "Owen Foxwell", min: 32, pts: 12, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 4, fta: 5, composite: -0.68, zScores: { pts: 0.803, reb: -0.035, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.967, ftImpact: 0.507, to: -0.003 } },
          { name: "Hayden Jones", min: 31, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.462, reb: 0.672, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.293, ftImpact: 0, to: 0.884 } },
          { name: "Braeden Carrington", min: 34, pts: 14, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 15, ftm: 2, fta: 2, composite: 0.69, zScores: { pts: 1.119, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: -1.686, ftImpact: 0.814, to: -0.003 } },
          { name: "Victory Onuetu", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: 0, to: 0.884 } },
          { name: "Austin Rapp", min: 21, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.25, zScores: { pts: -1.095, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.527, ftImpact: 0, to: -0.003 } },
          { name: "Zach Kinziger", min: 9, pts: 7, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 0.92, zScores: { pts: 0.012, reb: -0.388, ast: -0.808, stl: 0.305, blk: 0.724, tpm: -0.616, fgImpact: 0.471, ftImpact: 1.22, to: -0.003 } },
          { name: "Eian Elmer", min: 17, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -2.15, zScores: { pts: -0.462, reb: -0.388, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -1.482, ftImpact: 0.814, to: 0.884 } }
        ]
      }
    },
      {
      id: "401911351",
      line: "Northwestern State Demons 54 @ Grand Canyon Lopes 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NWST", name: "Northwestern State Demons", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 70,
        players: [
          { name: "Blake Barkley", min: 21, pts: 2, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.778, reb: 1.026, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0, to: 0.884 } },
          { name: "Efe Demirel", min: 27, pts: 12, reb: 3, ast: 1, stl: 1, blk: 5, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 6.77, zScores: { pts: 0.803, reb: -0.035, ast: -0.274, stl: 0.305, blk: 5.298, tpm: -0.616, fgImpact: 1.367, ftImpact: 0.814, to: -0.891 } },
          { name: "Jaden Henley", min: 31, pts: 22, reb: 10, ast: 4, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 11, ftm: 5, fta: 6, composite: 7.47, zScores: { pts: 2.384, reb: 2.439, ast: 1.327, stl: -0.744, blk: -0.419, tpm: 1.89, fgImpact: 1.456, ftImpact: 0.914, to: -1.778 } },
          { name: "Tre Holloman", min: 30, pts: 13, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 3.14, zScores: { pts: 0.961, reb: -0.742, ast: 0.793, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.559, ftImpact: 1.627, to: 0.884 } },
          { name: "Dylan Darling", min: 28, pts: 4, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 9, ftm: 2, fta: 2, composite: -2.79, zScores: { pts: -0.462, reb: -0.035, ast: 0.259, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -2.627, ftImpact: 0.814, to: -0.003 } },
          { name: "Amarion Dickerson", min: 20, pts: 2, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 5, composite: -2.48, zScores: { pts: -0.778, reb: 1.026, ast: -0.808, stl: -0.744, blk: 1.867, tpm: -0.616, fgImpact: -0.763, ftImpact: -2.547, to: 0.884 } },
          { name: "Tyler Behrend", min: 13, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -0.49, zScores: { pts: -0.304, reb: 1.026, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.089, ftImpact: 0.407, to: 0.884 } },
          { name: "Jaden Zimmerman", min: 15, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: -0.69, zScores: { pts: 0.486, reb: -0.388, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.559, ftImpact: 0.407, to: -0.003 } },
          { name: "Caleb Shaw", min: 15, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.095, reb: -1.095, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.891 } }
        ]
      }
    },
      {
      id: "401909802",
      line: "IU Indianapolis Jaguars 66 @ Kansas State Wildcats 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IUIN", name: "IU Indianapolis Jaguars", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 81,
        players: [
          { name: "Timo Malovec", min: 23, pts: 17, reb: 4, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 6, fta: 6, composite: 7.53, zScores: { pts: 1.593, reb: 0.319, ast: 1.327, stl: 0.305, blk: 0.724, tpm: 0.219, fgImpact: 0.604, ftImpact: 2.441, to: -0.003 } },
          { name: "Brock Vice", min: 24, pts: 22, reb: 10, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 10, fga: 14, ftm: 2, fta: 4, composite: 4.59, zScores: { pts: 2.384, reb: 2.439, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 2.734, ftImpact: -1.427, to: -0.003 } },
          { name: "Isaiah Abraham", min: 21, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -6.52, zScores: { pts: -0.462, reb: -0.035, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.82, ftImpact: 0, to: -2.665 } },
          { name: "Brandon Rechsteiner", min: 36, pts: 9, reb: 3, ast: 4, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 2.32, zScores: { pts: 0.328, reb: -0.035, ast: 1.327, stl: 2.401, blk: -0.419, tpm: 1.89, fgImpact: -1.393, ftImpact: 0, to: -1.778 } },
          { name: "Jaden Schutt", min: 29, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -3.18, zScores: { pts: -0.146, reb: -0.388, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.674, ftImpact: 0.814, to: -1.778 } },
          { name: "Pape N'Diaye", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -0.003 } },
          { name: "JT Rock", min: 5, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.15, zScores: { pts: -1.095, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.382, ftImpact: -1.12, to: 0.884 } },
          { name: "Jaylen Alexander", min: 27, pts: 10, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: 1.72, zScores: { pts: 0.486, reb: 2.086, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.515, ftImpact: 0.507, to: -0.891 } },
          { name: "Andrej Kostic", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -1.095, reb: -0.388, ast: -0.274, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: -1.145, ftImpact: 0, to: 0.884 } },
          { name: "Montana Wheeler", min: 19, pts: 11, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: 3.6, zScores: { pts: 0.645, reb: -0.742, ast: 0.793, stl: 1.353, blk: -0.419, tpm: 1.89, fgImpact: 1.278, ftImpact: -0.307, to: -0.891 } }
        ]
      }
    },
      {
      id: "401909509",
      line: "Maine Black Bears 52 @ DePaul Blue Demons 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ME", name: "Maine Black Bears", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 74,
        players: [
          { name: "Magoon Gwath", min: 20, pts: 10, reb: 10, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 7, composite: -1.29, zScores: { pts: 0.486, reb: 2.439, ast: -0.808, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -0.248, ftImpact: -3.261, to: -0.003 } },
          { name: "Ade Popoola", min: 11, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -3.64, zScores: { pts: -0.778, reb: 0.319, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -2.29, ftImpact: 0.814, to: 0.884 } },
          { name: "Noah Meeusen", min: 34, pts: 16, reb: 4, ast: 8, stl: 2, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 1, composite: 8.66, zScores: { pts: 1.435, reb: 0.319, ast: 3.463, stl: 1.353, blk: 0.724, tpm: 2.725, fgImpact: 0.648, ftImpact: -1.12, to: -0.891 } },
          { name: "Koree Cotton", min: 17, pts: 1, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.937, reb: 0.672, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -2.29, ftImpact: -0.713, to: 0.884 } },
          { name: "Layden Blocker", min: 33, pts: 9, reb: 6, ast: 3, stl: 3, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 3, composite: 4.61, zScores: { pts: 0.328, reb: 1.026, ast: 0.793, stl: 2.401, blk: 1.867, tpm: -0.616, fgImpact: -0.63, ftImpact: 1.22, to: -1.778 } },
          { name: "Theo Pierre-Justin", min: 23, pts: 19, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 7.3, zScores: { pts: 1.909, reb: -0.035, ast: -0.808, stl: 1.353, blk: 0.724, tpm: 1.89, fgImpact: 1.456, ftImpact: 0.814, to: -0.003 } },
          { name: "Wilson Jacques", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: 0.724, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Fabian Flores", min: 17, pts: 4, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: -0.462, reb: 1.026, ast: 1.327, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.089, ftImpact: 0, to: 0.884 } },
          { name: "Kruz McClure", min: 20, pts: 1, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -4.93, zScores: { pts: -0.937, reb: 0.672, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -1.527, ftImpact: -0.713, to: -0.891 } },
          { name: "Kahmare Holmes", min: 19, pts: 12, reb: 2, ast: 1, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 5.86, zScores: { pts: 0.803, reb: -0.388, ast: -0.274, stl: 1.353, blk: 1.867, tpm: 0.219, fgImpact: 0.178, ftImpact: 1.22, to: 0.884 } },
          { name: "Brandon Maclin", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } }
        ]
      }
    },
      {
      id: "401929457",
      line: "Grace (CA) Talons 50 @ San Francisco Dons 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GRCU", name: "Grace (CA) Talons", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 111,
        players: [
          { name: "Ndewedo Newbury", min: 12, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.93, zScores: { pts: -0.462, reb: -0.035, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.719, ftImpact: 0.814, to: -0.003 } },
          { name: "Ismaila Diagne", min: 19, pts: 9, reb: 8, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 3.92, zScores: { pts: 0.328, reb: 1.733, ast: -0.808, stl: 0.305, blk: 1.867, tpm: -0.616, fgImpact: 0.941, ftImpact: -0.713, to: 0.884 } },
          { name: "Andrew Hilman", min: 16, pts: 12, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 4.81, zScores: { pts: 0.803, reb: -0.035, ast: 1.327, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.749, ftImpact: 0.814, to: 0.884 } },
          { name: "Dylan Bordon", min: 16, pts: 3, reb: 2, ast: 0, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.62, reb: -0.388, ast: -0.808, stl: 3.449, blk: -0.419, tpm: 0.219, fgImpact: -0.719, ftImpact: 0, to: -0.003 } },
          { name: "Yoav Vitlem", min: 16, pts: 5, reb: 4, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.11, zScores: { pts: -0.304, reb: 0.319, ast: 1.861, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: 0.089, ftImpact: 0, to: -0.003 } },
          { name: "Ziga Daneu", min: 16, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: 0.17, reb: -0.035, ast: -0.274, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 1.704, ftImpact: 0, to: 0.884 } },
          { name: "Jaroslavs Pihtovs", min: 19, pts: 10, reb: 12, ast: 1, stl: 3, blk: 3, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 6.6, zScores: { pts: 0.486, reb: 3.146, ast: -0.274, stl: 2.401, blk: 3.011, tpm: -0.616, fgImpact: -0.586, ftImpact: 0.814, to: -1.778 } },
          { name: "Dashel Wiley", min: 6, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.778, reb: -0.035, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Adam Tyson", min: 14, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.44, zScores: { pts: -0.146, reb: -0.388, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 0.471, ftImpact: 0, to: 0.884 } },
          { name: "Jaylen Hunter-Coleman", min: 14, pts: 6, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: -0.146, reb: -0.742, ast: 0.793, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.133, ftImpact: 0, to: -0.003 } },
          { name: "Wisdom Fode", min: 8, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.778, reb: -0.388, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: -0.003 } },
          { name: "Abdul Bashir", min: 26, pts: 27, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 8, fgm: 8, fga: 18, ftm: 3, fta: 3, composite: 8.76, zScores: { pts: 3.174, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 6.065, fgImpact: -0.408, ftImpact: 1.22, to: 0.884 } },
          { name: "Aidan Braccia", min: 18, pts: 17, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: 4.33, zScores: { pts: 1.593, reb: -1.095, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 3.56, fgImpact: 1.412, ftImpact: -1.12, to: 0.884 } }
        ]
      }
    },
      {
      id: "401925924",
      line: "Southern Utah Thunderbirds 63 @ Washington Huskies 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SUU", name: "Southern Utah Thunderbirds", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "Wash", name: "Washington Huskies", score: 87,
        players: [
          { name: "Nikola Dzepina", min: 28, pts: 17, reb: 5, ast: 4, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 6, ftm: 4, fta: 4, composite: 10.96, zScores: { pts: 1.593, reb: 0.672, ast: 1.327, stl: 1.353, blk: 0.724, tpm: 0.219, fgImpact: 2.557, ftImpact: 1.627, to: 0.884 } },
          { name: "Jasir Rencher", min: 19, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: 0.012, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.63, ftImpact: 0, to: -0.003 } },
          { name: "Ryan Beasley", min: 28, pts: 17, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 6, fta: 7, composite: 4.9, zScores: { pts: 1.593, reb: 0.319, ast: 2.395, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.222, ftImpact: 1.32, to: -0.003 } },
          { name: "LeJuan Watts", min: 22, pts: 10, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -1.4, zScores: { pts: 0.486, reb: 0.319, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: -0.586, ftImpact: 0.814, to: -0.891 } },
          { name: "Steele Venters", min: 25, pts: 3, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.62, reb: 1.026, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.719, ftImpact: 0, to: -0.003 } },
          { name: "Wini Braga", min: 14, pts: 8, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: -0.21, zScores: { pts: 0.17, reb: 0.319, ast: 0.259, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.089, ftImpact: 1.627, to: -0.891 } },
          { name: "Lathan Sommerville", min: 18, pts: 9, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.66, zScores: { pts: 0.328, reb: 0.672, ast: -0.274, stl: 1.353, blk: -0.419, tpm: -0.616, fgImpact: 0.515, ftImpact: 0.1, to: -0.003 } },
          { name: "Tristan Devers", min: 12, pts: 2, reb: 0, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.778, reb: -1.095, ast: 0.793, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.044, ftImpact: 0, to: 0.884 } },
          { name: "Lat Ford", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -0.742, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "Harun Zrno", min: 18, pts: 6, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: 0.98, zScores: { pts: -0.146, reb: -1.095, ast: 0.259, stl: -0.744, blk: 0.724, tpm: 0.219, fgImpact: 0.471, ftImpact: 0.407, to: 0.884 } },
          { name: "Parker Friedrichsen", min: 12, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: 0.17, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: 1.054, fgImpact: 1.278, ftImpact: 0, to: -0.891 } }
        ]
      }
    },
      {
      id: "401921736",
      line: "Mercer Bears 63 @ Arizona State Sun Devils 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MER", name: "Mercer Bears", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 88,
        players: [
          { name: "Paulius Murauskas", min: 34, pts: 27, reb: 9, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 9, fga: 19, ftm: 7, fta: 7, composite: 9.06, zScores: { pts: 3.174, reb: 2.086, ast: 0.793, stl: -0.744, blk: 0.724, tpm: 1.054, fgImpact: 0.018, ftImpact: 2.848, to: -0.891 } },
          { name: "Ben Defty", min: 17, pts: 8, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: 0.17, reb: 1.379, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0.941, ftImpact: 0, to: -0.891 } },
          { name: "Joel Foxwell", min: 34, pts: 16, reb: 3, ast: 7, stl: 5, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 6, composite: 9.45, zScores: { pts: 1.435, reb: -0.035, ast: 2.929, stl: 4.498, blk: -0.419, tpm: 1.054, fgImpact: 0.604, ftImpact: -0.613, to: -0.003 } },
          { name: "Dillan Shaw", min: 31, pts: 19, reb: 9, ast: 4, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 12, ftm: 4, fta: 6, composite: 7.73, zScores: { pts: 1.909, reb: 2.086, ast: 1.327, stl: -0.744, blk: 0.724, tpm: 1.89, fgImpact: 0.267, ftImpact: -0.613, to: 0.884 } },
          { name: "Emmanuel Innocenti", min: 25, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.62, reb: 0.672, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -1.482, ftImpact: 0, to: -0.891 } },
          { name: "Jonathan Griman", min: 20, pts: 5, reb: 7, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 3, composite: 0.51, zScores: { pts: -0.304, reb: 1.379, ast: -0.274, stl: 1.353, blk: 0.724, tpm: -0.616, fgImpact: 0.089, ftImpact: -1.834, to: -0.003 } },
          { name: "Filip Malesevic", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.095, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Nate Garcia", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.778, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0.426, ftImpact: 0, to: 0.884 } },
          { name: "Jokubas Rudaitis", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: 0.305, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.003 } },
          { name: "JRob Croy", min: 24, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -0.62, reb: -0.388, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: -1.101, ftImpact: 0, to: -1.778 } },
          { name: "Vijay Wallace", min: 4, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.38, zScores: { pts: -0.304, reb: -1.095, ast: -0.274, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 0.471, ftImpact: -1.12, to: 0.884 } },
          { name: "Bryce Ford", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } }
        ]
      }
    },
      {
      id: "401911475",
      line: "Long Beach State Beach 71 @ San José State Spartans 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LBSU", name: "Long Beach State Beach", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: 80,
        players: [
          { name: "Robert Vaihola", min: 27, pts: 10, reb: 11, ast: 1, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 2, composite: 3.63, zScores: { pts: 0.486, reb: 2.793, ast: -0.274, stl: 2.401, blk: 0.724, tpm: -0.616, fgImpact: 2.131, ftImpact: -2.241, to: -1.778 } },
          { name: "Mookie Cook", min: 23, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: 0.486, reb: -0.388, ast: -0.274, stl: 0.305, blk: -0.419, tpm: 1.054, fgImpact: 0.559, ftImpact: 0, to: -0.003 } },
          { name: "Oliver Kullamae", min: 30, pts: 3, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.62, reb: -0.388, ast: 1.327, stl: 0.305, blk: -0.419, tpm: 0.219, fgImpact: 0.044, ftImpact: 0, to: -1.778 } },
          { name: "Joey Chammaa", min: 33, pts: 20, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 10, fta: 10, composite: 4.6, zScores: { pts: 2.068, reb: -0.388, ast: 0.793, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.159, ftImpact: 4.068, to: -0.003 } },
          { name: "Mekhi Mason", min: 35, pts: 17, reb: 3, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 14, ftm: 4, fta: 6, composite: 1.01, zScores: { pts: 1.593, reb: -0.035, ast: 2.395, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: -0.497, ftImpact: -0.613, to: -0.891 } },
          { name: "KJ Martin Jr.", min: 18, pts: 7, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: 0.45, zScores: { pts: 0.012, reb: 0.319, ast: -0.808, stl: 1.353, blk: -0.419, tpm: 0.219, fgImpact: 0.089, ftImpact: -0.307, to: -0.003 } },
          { name: "Zine Eddine Bedri", min: 13, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.04, zScores: { pts: 0.328, reb: -0.035, ast: 0.259, stl: -0.744, blk: -0.419, tpm: 0.219, fgImpact: 1.323, ftImpact: 0, to: -0.891 } },
          { name: "Brayden Barrett", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.095, reb: -0.742, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Cade Krueger", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.095, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.884 } },
          { name: "Rokiem Green", min: 16, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.78, zScores: { pts: -0.462, reb: -1.095, ast: -0.808, stl: -0.744, blk: -0.419, tpm: -0.616, fgImpact: -0.337, ftImpact: 0.814, to: 0.884 } }
        ]
      }
    }
    ]
  },
    "2026-12-09": {
    games: [
      {
      id: "401921886",
      line: "Michigan State Spartans 76 @ Maryland Terrapins 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MSU", name: "Michigan State Spartans", score: 76,
        players: [
          { name: "Jordan Scott", min: 30, pts: 10, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 3, composite: 3.3, zScores: { pts: 0.438, reb: 1.688, ast: -0.255, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: -0.27, ftImpact: -0.26, to: -0.064 } },
          { name: "Coen Carr", min: 16, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.26, zScores: { pts: -0.328, reb: -1.109, ast: -0.786, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: 0.773, ftImpact: -1.153, to: -0.064 } },
          { name: "Anton Bonke", min: 16, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 4, composite: -6.49, zScores: { pts: -0.788, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -1.413, to: -0.956 } },
          { name: "Jasiah Jervis", min: 25, pts: 13, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 3.12, zScores: { pts: 0.897, reb: -0.759, ast: -0.786, stl: 0.355, blk: 0.931, tpm: 1.755, fgImpact: -0.996, ftImpact: 0.893, to: 0.828 } },
          { name: "Jeremy Fears Jr.", min: 34, pts: 23, reb: 4, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 10, fta: 12, composite: 10.58, zScores: { pts: 2.43, reb: 0.29, ast: 2.93, stl: 2.425, blk: -0.45, tpm: 0.156, fgImpact: 1.592, ftImpact: 2.159, to: -0.956 } },
          { name: "Cam Ward", min: 27, pts: 7, reb: 7, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 4.79, zScores: { pts: -0.022, reb: 1.339, ast: -0.255, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: 0.433, ftImpact: 0.447, to: 0.828 } },
          { name: "Kaleb Glenn", min: 14, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.07, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -2.306, to: 0.828 } },
          { name: "Ethan Taylor", min: 15, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 0.43, zScores: { pts: 0.591, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 1.183, ftImpact: 1.34, to: -0.064 } },
          { name: "Carlos Medlock Jr.", min: 8, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.328, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.316, ftImpact: 0, to: 0.828 } },
          { name: "Kur Teng", min: 15, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.095, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.089, ftImpact: 0, to: 0.828 } }
        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 66,
        players: [
          { name: "Tomislav Buljan", min: 26, pts: 11, reb: 11, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 2.58, zScores: { pts: 0.591, reb: 2.738, ast: -0.786, stl: 0.355, blk: 0.931, tpm: 0.156, fgImpact: 0.07, ftImpact: -0.52, to: -0.956 } },
          { name: "Baba Oladotun", min: 22, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: -1.21, zScores: { pts: 0.591, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.633, ftImpact: 1.34, to: -0.956 } },
          { name: "Pharrel Payne", min: 37, pts: 16, reb: 10, ast: 2, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 8, fta: 15, composite: 0.01, zScores: { pts: 1.357, reb: 2.388, ast: 0.276, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 0.456, ftImpact: -4.499, to: -0.956 } },
          { name: "Mike McNair Jr.", min: 37, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.32, zScores: { pts: 0.131, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -0.316, ftImpact: 0.893, to: -0.956 } },
          { name: "Bishop Boswell", min: 23, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -2.63, zScores: { pts: -0.788, reb: -0.759, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.452, ftImpact: 0.893, to: -0.064 } },
          { name: "Adama Tambedou", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.76, zScores: { pts: -0.941, reb: -0.759, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: 0.828 } },
          { name: "Robert Jennings II", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.788, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Andre Mills", min: 13, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -4.86, zScores: { pts: -0.175, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.043, ftImpact: -0.707, to: -0.064 } },
          { name: "Kaden House", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "DJ Wagner", min: 22, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: -2.59, zScores: { pts: 0.284, reb: 0.29, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.07, ftImpact: -1.413, to: -0.064 } }
        ]
      }
    },
      {
      id: "401921743",
      line: "Utah State Aggies 95 @ BYU Cougars 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UtSt", name: "Utah State Aggies", score: 95,
        players: [
          { name: "Will Hornseth", min: 28, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 3, composite: -1.38, zScores: { pts: 0.744, reb: 0.29, ast: 0.276, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 2.319, ftImpact: -3.459, to: -1.847 } },
          { name: "Karson Templin", min: 22, pts: 5, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.328, reb: -0.06, ast: -0.255, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -0.68, ftImpact: 0, to: -0.064 } },
          { name: "Solomon Callaghan", min: 28, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.34, zScores: { pts: 0.744, reb: 0.29, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 2.554, fgImpact: 0.456, ftImpact: 0, to: -1.847 } },
          { name: "Mason Falslev", min: 34, pts: 25, reb: 13, ast: 8, stl: 2, blk: 0, to: 7, tpm: 1, fgm: 11, fga: 17, ftm: 2, fta: 4, composite: 5.98, zScores: { pts: 2.736, reb: 3.437, ast: 3.46, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: 2.072, ftImpact: -1.413, to: -5.414 } },
          { name: "Dallin Hall", min: 36, pts: 18, reb: 8, ast: 8, stl: 2, blk: 1, to: 5, tpm: 4, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 9.82, zScores: { pts: 1.664, reb: 1.688, ast: 3.46, stl: 1.39, blk: 0.931, tpm: 2.554, fgImpact: 0.866, ftImpact: 0.893, to: -3.63 } },
          { name: "Kingston Tosi", min: 26, pts: 12, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 1, composite: 1.84, zScores: { pts: 0.744, reb: 0.639, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 1.955, ftImpact: -1.153, to: 0.828 } },
          { name: "Connor Turnbull", min: 9, pts: 7, reb: 4, ast: 1, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: 6.71, zScores: { pts: -0.022, reb: 0.29, ast: -0.255, stl: -0.679, blk: 5.075, tpm: -0.643, fgImpact: 0.773, ftImpact: 1.34, to: 0.828 } },
          { name: "Brayden Boe", min: 15, pts: 4, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -1.98, zScores: { pts: -0.482, reb: -0.759, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.047, ftImpact: -1.153, to: 0.828 } },
          { name: "AJ Bates", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.064 } }
        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: 82,
        players: [
          { name: "Bruce Branch III", min: 29, pts: 7, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 4, composite: -3.7, zScores: { pts: -0.022, reb: -0.41, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -1.769, ftImpact: -1.413, to: -0.956 } },
          { name: "Jake Wahlin", min: 27, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.68, zScores: { pts: 0.131, reb: -0.06, ast: -0.255, stl: 0.355, blk: 0.931, tpm: 0.955, fgImpact: 0.796, ftImpact: 0, to: 0.828 } },
          { name: "Jaxon Kohler", min: 28, pts: 17, reb: 7, ast: 1, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 4, fta: 6, composite: 4.29, zScores: { pts: 1.51, reb: 1.339, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 1.755, fgImpact: 0.48, ftImpact: -0.52, to: -0.956 } },
          { name: "Tyler Betsey", min: 29, pts: 14, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 1, fta: 1, composite: 3.41, zScores: { pts: 1.051, reb: 0.29, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: -0.61, ftImpact: 0.447, to: 0.828 } },
          { name: "Robert Wright III", min: 33, pts: 16, reb: 3, ast: 5, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 24, ftm: 2, fta: 3, composite: -1.08, zScores: { pts: 1.357, reb: -0.06, ast: 1.868, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -3.468, ftImpact: -0.26, to: -1.847 } },
          { name: "Brooks Bahr", min: 13, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.482, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Dean Rueckert", min: 5, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.635, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: 0, to: -0.064 } },
          { name: "Khadim Mboup", min: 15, pts: 1, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.64, zScores: { pts: -0.941, reb: 0.639, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: 0.828 } },
          { name: "Dawson Baker", min: 12, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: 0.438, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.456, ftImpact: 0, to: -0.956 } },
          { name: "Nate Pickens", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.43, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0.893, to: 0.828 } }
        ]
      }
    },
      {
      id: "401909712",
      line: "West Virginia Mountaineers 93 @ Pittsburgh Panthers 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 93,
        players: [
          { name: "Brenen Lorient", min: 25, pts: 4, reb: 6, ast: 2, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 2, composite: -3.06, zScores: { pts: -0.482, reb: 0.989, ast: 0.276, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: -0.68, ftImpact: -2.306, to: -1.847 } },
          { name: "Mouhamed Sylla", min: 22, pts: 11, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 5.71, zScores: { pts: 0.591, reb: 2.038, ast: 0.807, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: 1.932, ftImpact: 0, to: -0.064 } },
          { name: "Miles Sadler", min: 32, pts: 22, reb: 2, ast: 9, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 3, fta: 3, composite: 9.43, zScores: { pts: 2.277, reb: -0.41, ast: 3.991, stl: 2.425, blk: -0.45, tpm: 1.755, fgImpact: -0.54, ftImpact: 1.34, to: -0.956 } },
          { name: "Seydou Traore", min: 22, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 0, zScores: { pts: 0.591, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 1.569, ftImpact: -0.707, to: 0.828 } },
          { name: "Finley Bizjack", min: 17, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: 2.12, zScores: { pts: 0.284, reb: -0.06, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 0.955, fgImpact: -1.019, ftImpact: 0.447, to: 0.828 } },
          { name: "Max Olejasz", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Javan Buchanan", min: 16, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.56, zScores: { pts: -0.175, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.047, ftImpact: -0.707, to: -0.956 } },
          { name: "Amadou Seini", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.788, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Aliou Dioum", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Jelani McKoy", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Keonte Greybear", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.635, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "MJ Feenane", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Martin Somerville", min: 23, pts: 9, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: 5.81, zScores: { pts: 0.284, reb: -0.06, ast: 0.807, stl: 2.425, blk: -0.45, tpm: 0.955, fgImpact: -0.316, ftImpact: 1.34, to: 0.828 } },
          { name: "Joson Sanon", min: 22, pts: 14, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 4.85, zScores: { pts: 1.051, reb: -0.41, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 2.554, fgImpact: 0.82, ftImpact: 0.893, to: 0.828 } }
        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 59,
        players: [
          { name: "Akir Souare", min: 16, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -0.482, reb: -0.759, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.773, ftImpact: 0, to: -0.956 } },
          { name: "Baye Ndongo", min: 29, pts: 12, reb: 7, ast: 1, stl: 3, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 7.11, zScores: { pts: 0.744, reb: 1.339, ast: -0.255, stl: 2.425, blk: 2.312, tpm: -0.643, fgImpact: -0.27, ftImpact: 0.633, to: 0.828 } },
          { name: "Naithan George", min: 36, pts: 8, reb: 1, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.07, zScores: { pts: 0.131, reb: -0.759, ast: 1.868, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -0.656, ftImpact: 0.893, to: -1.847 } },
          { name: "A'lahn Sumler", min: 22, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -7.17, zScores: { pts: -0.328, reb: -1.109, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.406, ftImpact: 0, to: -3.63 } },
          { name: "Jonathan Powell", min: 29, pts: 12, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.96, zScores: { pts: 0.744, reb: -0.759, ast: -0.786, stl: 1.39, blk: 0.931, tpm: 1.755, fgImpact: 0.456, ftImpact: -0.707, to: -0.064 } },
          { name: "Kraig Gilbert", min: 4, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.15, zScores: { pts: -0.175, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.773, ftImpact: -0.707, to: 0.828 } },
          { name: "Dominique Diomande", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -1.095, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Chase Foster", min: 25, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.066, ftImpact: 0, to: 0.828 } },
          { name: "Armani Mighty", min: 7, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Macari Moore", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Jermal Jones", min: 3, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -0.482, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.773, ftImpact: 0, to: 0.828 } },
          { name: "Jalil Bethea", min: 18, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 3, composite: 0.67, zScores: { pts: -0.175, reb: -0.41, ast: -0.255, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -1.066, ftImpact: 1.34, to: 0.828 } }
        ]
      }
    },
      {
      id: "401925951",
      line: "Washington State Cougars 75 @ Weber State Wildcats 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 75,
        players: [
          { name: "Mohamed Sankhe", min: 18, pts: 0, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -4.56, zScores: { pts: -1.095, reb: 1.339, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: -2.306, to: -1.847 } },
          { name: "Ronnie Harrison", min: 24, pts: 13, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 2.44, zScores: { pts: 0.897, reb: 1.688, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.996, ftImpact: 1.786, to: 0.828 } },
          { name: "Lazerek Houston", min: 22, pts: 10, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 6, fta: 6, composite: 0.23, zScores: { pts: 0.438, reb: -0.06, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.769, ftImpact: 2.679, to: -0.064 } },
          { name: "Sebastian Akins", min: 28, pts: 16, reb: 5, ast: 5, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 1.61, zScores: { pts: 1.357, reb: 0.639, ast: 1.868, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.187, ftImpact: 0, to: -2.739 } },
          { name: "Jaylen Harrell", min: 27, pts: 8, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 2.16, zScores: { pts: 0.131, reb: 0.29, ast: -0.255, stl: 2.425, blk: -0.45, tpm: 0.955, fgImpact: -1.769, ftImpact: 0.893, to: -0.064 } },
          { name: "Tyler Kropp", min: 15, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.788, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: -0.064 } },
          { name: "Ladji Dembele", min: 9, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.74, zScores: { pts: -0.788, reb: 0.29, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0.893, to: -1.847 } },
          { name: "RJ Jones", min: 19, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.175, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -0.316, ftImpact: 0, to: -0.064 } },
          { name: "Casey Jones", min: 15, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.131, reb: -0.06, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 1.546, ftImpact: 0, to: 0.828 } },
          { name: "Jamari Phillips", min: 23, pts: 10, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 3.99, zScores: { pts: 0.438, reb: 0.639, ast: 0.807, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.093, ftImpact: 0.893, to: 0.828 } }
        ]
      },
      home: {
        abbr: "WEB", name: "Weber State Wildcats", score: 76,
        players: [

        ]
      }
    },
      {
      id: "401926230",
      line: "Sam Houston Bearkats 77 @ Denver Pioneers 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHSU", name: "Sam Houston Bearkats", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "Denv", name: "Denver Pioneers", score: 64,
        players: [
          { name: "Oskar Stumer", min: 28, pts: 5, reb: 8, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 2.75, zScores: { pts: -0.328, reb: 1.688, ast: 0.276, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0.187, to: -0.064 } },
          { name: "Harry Bates", min: 22, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -0.328, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.316, ftImpact: 0, to: -1.847 } },
          { name: "Shaun Wysocki", min: 34, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.22, zScores: { pts: -0.175, reb: 0.989, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.406, ftImpact: 0.893, to: -0.064 } },
          { name: "Carson Johnson", min: 38, pts: 28, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 20, ftm: 6, fta: 7, composite: 5.04, zScores: { pts: 3.196, reb: -0.41, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 2.554, fgImpact: -0.516, ftImpact: 1.526, to: -0.956 } },
          { name: "Kam Martin", min: 34, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -2.19, zScores: { pts: 0.284, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: -1.019, ftImpact: -0.707, to: -0.064 } },
          { name: "Charlie Dimmock", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jordan Rogers", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Spencer Mahoney", min: 13, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.67, zScores: { pts: -0.022, reb: -0.759, ast: -0.786, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -0.34, ftImpact: 1.786, to: -0.956 } },
          { name: "Baba Mbengue", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.72, zScores: { pts: -0.788, reb: -0.41, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.023, ftImpact: -2.306, to: -0.064 } },
          { name: "Will Kirsch", min: 2, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Jaelen Nelson", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.095, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "CJ Hyland", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Logan Threatt", min: 10, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.95, zScores: { pts: -0.788, reb: 0.29, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0.893, to: -0.064 } }
        ]
      }
    },
      {
      id: "401919010",
      line: "Dillard Blue Devils 46 @ Tulane Green Wave 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DLRD", name: "Dillard Blue Devils", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 78,
        players: [
          { name: "Joah Chappelle", min: 22, pts: 8, reb: 14, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 5.19, zScores: { pts: 0.131, reb: 3.787, ast: 0.807, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -0.656, ftImpact: 0.893, to: -0.064 } },
          { name: "Ryan Blount", min: 28, pts: 12, reb: 6, ast: 2, stl: 3, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 3, fta: 4, composite: 5.3, zScores: { pts: 0.744, reb: 0.989, ast: 0.276, stl: 2.425, blk: 2.312, tpm: 0.156, fgImpact: -1.722, ftImpact: 0.187, to: -0.064 } },
          { name: "Krystian Lewis", min: 34, pts: 23, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 8, fta: 9, composite: 7.67, zScores: { pts: 2.43, reb: -0.06, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 1.755, fgImpact: 0.503, ftImpact: 2.419, to: -0.064 } },
          { name: "Josiah Moore", min: 29, pts: 14, reb: 9, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 2.17, zScores: { pts: 1.051, reb: 2.038, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 1.206, ftImpact: 1.34, to: -2.739 } },
          { name: "KJ Greene", min: 24, pts: 5, reb: 1, ast: 4, stl: 5, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: 1.93, zScores: { pts: -0.328, reb: -0.759, ast: 1.337, stl: 4.494, blk: -0.45, tpm: -0.643, fgImpact: -0.316, ftImpact: 0.447, to: -1.847 } },
          { name: "Carson Schwieger", min: 12, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -0.635, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.066, ftImpact: 0, to: 0.828 } },
          { name: "Luke Cronin", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jordann Dumont", min: 7, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.29, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: -1.153, to: -0.064 } },
          { name: "Dame Salane", min: 10, pts: 1, reb: 7, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.55, zScores: { pts: -0.941, reb: 1.339, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: -0.064 } },
          { name: "Noah Mister", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.482, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Ryan Meltzer", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "TJ Nadeau", min: 18, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.175, reb: -0.41, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: -2.132, ftImpact: 0, to: -0.064 } }
        ]
      }
    },
      {
      id: "401911316",
      line: "Wheaton (MA) WHEATON (MA) 59 @ Brown Bears 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WCMA", name: "Wheaton (MA) WHEATON (MA)", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Brown", name: "Brown Bears", score: 91,
        players: [
          { name: "N'famara Dabo", min: 14, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.97, zScores: { pts: 0.131, reb: -0.06, ast: 0.276, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 1.183, ftImpact: 0, to: 0.828 } },
          { name: "Timmy Bollin", min: 15, pts: 6, reb: 4, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.74, zScores: { pts: -0.175, reb: 0.29, ast: 0.276, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 0.07, ftImpact: 0, to: -1.847 } },
          { name: "Brady Loughlin", min: 14, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.095, reb: -1.109, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.089, ftImpact: 0, to: 0.828 } },
          { name: "Isaiah Langham", min: 9, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -0.788, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.703, ftImpact: 0, to: -0.956 } },
          { name: "Jeremiah Jenkins", min: 18, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 3.21, zScores: { pts: 0.438, reb: 0.639, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: 0.433, ftImpact: -0.26, to: 0.828 } },
          { name: "Charlie O'Sullivan", min: 11, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 2.63, zScores: { pts: 0.744, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: 1.183, ftImpact: 0.447, to: 0.828 } },
          { name: "Wyatt DeGraaf", min: 14, pts: 0, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.83, zScores: { pts: -1.095, reb: 0.639, ast: 0.807, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: -0.064 } },
          { name: "Kenneth Francis Jr.", min: 25, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: -3.83, zScores: { pts: -0.788, reb: -0.06, ast: 1.337, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.066, ftImpact: -2.306, to: 0.828 } },
          { name: "Jonah Drezner", min: 4, pts: 1, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.82, zScores: { pts: -0.941, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -0.707, to: 0.828 } },
          { name: "Ray Cuevas", min: 20, pts: 20, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 4, fta: 4, composite: 8.3, zScores: { pts: 1.97, reb: -0.06, ast: -0.786, stl: 1.39, blk: -0.45, tpm: 2.554, fgImpact: 1.955, ftImpact: 1.786, to: -0.064 } },
          { name: "Jerrell Barron Jr.", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -0.35, zScores: { pts: -0.482, reb: 0.29, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.703, ftImpact: 0.893, to: 0.828 } },
          { name: "Adrian Uchidiuno", min: 17, pts: 11, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.79, zScores: { pts: 0.591, reb: -0.06, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: 0.48, ftImpact: 0, to: -0.064 } },
          { name: "Luke Paragon", min: 13, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.36, zScores: { pts: 0.131, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.047, ftImpact: 0.893, to: -0.064 } },
          { name: "Malcolm Wrisby-Jefferson", min: 15, pts: 7, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: -0.022, reb: -0.06, ast: 1.337, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.293, ftImpact: 0, to: -0.956 } }
        ]
      }
    },
      {
      id: "401925859",
      line: "Cheyney (PA) Wolves 54 @ Temple Owls 142 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHEY", name: "Cheyney (PA) Wolves", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: 142,
        players: [
          { name: "Sir Issac Herron", min: 11, pts: 4, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.1, zScores: { pts: -0.482, reb: -0.06, ast: -0.255, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.773, ftImpact: 0, to: 0.828 } },
          { name: "Deuce Drake", min: 21, pts: 12, reb: 3, ast: 10, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 6.54, zScores: { pts: 0.744, reb: -0.06, ast: 4.522, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 1.569, ftImpact: 0, to: -0.064 } },
          { name: "Gavin Griffiths", min: 18, pts: 9, reb: 7, ast: 3, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 4.24, zScores: { pts: 0.284, reb: 1.339, ast: 0.807, stl: -0.679, blk: 0.931, tpm: 1.755, fgImpact: -1.019, ftImpact: 0, to: 0.828 } },
          { name: "Cam Scott", min: 17, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 3.98, zScores: { pts: 1.051, reb: -0.41, ast: 1.337, stl: -0.679, blk: -0.45, tpm: 2.554, fgImpact: -0.246, ftImpact: 0, to: 0.828 } },
          { name: "Derrian Ford", min: 13, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 0.744, reb: 0.29, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 1.569, ftImpact: 0, to: 0.828 } },
          { name: "Edwin Suarez Jr.", min: 23, pts: 18, reb: 10, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 9, fga: 10, ftm: 0, fta: 0, composite: 10.27, zScores: { pts: 1.664, reb: 2.388, ast: -0.786, stl: 1.39, blk: 2.312, tpm: -0.643, fgImpact: 3.115, ftImpact: 0, to: 0.828 } },
          { name: "Baboucarr Njie", min: 18, pts: 12, reb: 9, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 7.65, zScores: { pts: 0.744, reb: 2.038, ast: 0.807, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 0.456, ftImpact: 1.786, to: 0.828 } },
          { name: "Christian Beam", min: 10, pts: 8, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 0.131, reb: 0.29, ast: -0.255, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 1.546, ftImpact: 0, to: 0.828 } },
          { name: "Mohamed Keita", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.76, zScores: { pts: -0.941, reb: -0.759, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: 0.828 } },
          { name: "Dallis Dillard", min: 17, pts: 9, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.34, zScores: { pts: 0.284, reb: -0.06, ast: 1.868, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: 0.796, ftImpact: 0, to: 0.828 } },
          { name: "Derrick Morton-Rivera", min: 16, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -0.24, zScores: { pts: 0.591, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: -0.27, ftImpact: -0.707, to: 0.828 } },
          { name: "Cam Wallace", min: 10, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.4, zScores: { pts: 0.131, reb: 0.639, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.456, ftImpact: 0, to: -0.064 } },
          { name: "Dez White", min: 20, pts: 22, reb: 7, ast: 9, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 13.1, zScores: { pts: 2.277, reb: 1.339, ast: 3.991, stl: -0.679, blk: -0.45, tpm: 4.152, fgImpact: 1.639, ftImpact: 0, to: 0.828 } },
          { name: "Olin Chamberlain Jr.", min: 4, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.788, reb: -1.109, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401921887",
      line: "Michigan Wolverines 73 @ Rutgers Scarlet Knights 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mich", name: "Michigan Wolverines", score: 73,
        players: [
          { name: "Oscar Goodman", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.482, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.316, ftImpact: 0, to: 0.828 } },
          { name: "J.P. Estrella", min: 33, pts: 15, reb: 9, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 6.04, zScores: { pts: 1.204, reb: 2.038, ast: 0.807, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 1.229, ftImpact: 0.187, to: -0.064 } },
          { name: "Roddy Gayle Jr.", min: 32, pts: 1, reb: 4, ast: 0, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -5.9, zScores: { pts: -0.941, reb: 0.29, ast: -0.786, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -1.452, ftImpact: -0.707, to: -3.63 } },
          { name: "Trey McKenney", min: 39, pts: 30, reb: 6, ast: 0, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 16, ftm: 8, fta: 10, composite: 6.52, zScores: { pts: 3.503, reb: 0.989, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 2.554, fgImpact: 0.936, ftImpact: 1.266, to: -1.847 } },
          { name: "Elliot Cadeau", min: 32, pts: 17, reb: 5, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 13, ftm: 8, fta: 10, composite: 2.81, zScores: { pts: 1.51, reb: 0.639, ast: 1.868, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: -1.722, ftImpact: 1.266, to: -1.847 } },
          { name: "Quinn Costello", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Jalen Reed", min: 7, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.482, reb: -0.759, ast: -0.786, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: -0.064 } },
          { name: "Ricky Liburd", min: 22, pts: 2, reb: 4, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.76, zScores: { pts: -0.788, reb: 0.29, ast: -0.255, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Joseph Hartman", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Kenny Noland", min: 10, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.956 } }
        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 83,
        players: [
          { name: "Dorin Buca", min: 27, pts: 5, reb: 9, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 3.14, zScores: { pts: -0.328, reb: 2.038, ast: 0.276, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 0.386, ftImpact: 0.187, to: -0.064 } },
          { name: "Lino Mark", min: 29, pts: 13, reb: 5, ast: 7, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 7, fta: 9, composite: 3.75, zScores: { pts: 0.897, reb: 0.639, ast: 2.93, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -1.019, ftImpact: 0.82, to: -1.847 } },
          { name: "Darin Smith Jr.", min: 25, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 0.75, zScores: { pts: 1.204, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: 0.093, ftImpact: 0.633, to: -0.956 } },
          { name: "Tariq Francis", min: 23, pts: 13, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -1.68, zScores: { pts: 0.897, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -0.973, ftImpact: -0.707, to: -0.064 } },
          { name: "Darren Buchanan Jr.", min: 29, pts: 13, reb: 5, ast: 1, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 4.78, zScores: { pts: 0.897, reb: 0.639, ast: -0.255, stl: 2.425, blk: 0.931, tpm: 0.156, fgImpact: 1.206, ftImpact: -0.26, to: -0.956 } },
          { name: "Mervedi Miteo", min: 3, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: -1.847 } },
          { name: "Gevonte Ware", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: -0.064 } },
          { name: "Diego Garavaglia", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Kaden Powers", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Imahri Wooten", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.635, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Jamichael Davis", min: 18, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: -1.69, zScores: { pts: 0.284, reb: -0.41, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.82, ftImpact: -1.86, to: -0.064 } },
          { name: "Rasheed Jones", min: 23, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: 0.131, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.07, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401909519",
      line: "Rider Broncs 87 @ Georgetown Hoyas 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RID", name: "Rider Broncs", score: 87,
        players: [

        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 119,
        players: [
          { name: "Josiah Parker", min: 19, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: 1.204, reb: 2.038, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 1.229, ftImpact: 0.893, to: -1.847 } },
          { name: "Vince Iwuchukwu", min: 22, pts: 15, reb: 5, ast: 1, stl: 1, blk: 5, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 5, composite: 11.49, zScores: { pts: 1.204, reb: 0.639, ast: -0.255, stl: 0.355, blk: 6.456, tpm: -0.643, fgImpact: 1.569, ftImpact: 2.233, to: -0.064 } },
          { name: "Kayvaun Mulready", min: 34, pts: 11, reb: 5, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.42, zScores: { pts: 0.591, reb: 0.639, ast: 1.337, stl: 1.39, blk: -0.45, tpm: 1.755, fgImpact: -0.996, ftImpact: 0, to: -1.847 } },
          { name: "Elmarko Jackson", min: 30, pts: 21, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 14, ftm: 2, fta: 3, composite: 4.94, zScores: { pts: 2.123, reb: 0.29, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: 0.913, ftImpact: -0.26, to: -0.064 } },
          { name: "Jaland Lowe", min: 27, pts: 23, reb: 4, ast: 9, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 13, ftm: 4, fta: 5, composite: 11.58, zScores: { pts: 2.43, reb: 0.29, ast: 3.991, stl: 3.459, blk: -0.45, tpm: 0.156, fgImpact: 2.025, ftImpact: 0.633, to: -0.956 } },
          { name: "Pedro Pastre", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -1.095, reb: -0.06, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Justin Caldwell", min: 7, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.85, zScores: { pts: -0.788, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0.893, to: 0.828 } },
          { name: "Caleb Williams", min: 16, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 4.04, zScores: { pts: 0.744, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: 1.183, ftImpact: 0.447, to: 0.828 } },
          { name: "Chol Machot", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.788, reb: -0.06, ast: -0.786, stl: -0.679, blk: 3.694, tpm: -0.643, fgImpact: -1.066, ftImpact: 0, to: 0.828 } },
          { name: "Seal Diouf", min: 2, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.482, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.773, ftImpact: 0, to: 0.828 } },
          { name: "Athan Olivier IV", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Gabriel Landeira", min: 17, pts: 10, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 3.34, zScores: { pts: 0.438, reb: -0.06, ast: 1.337, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 1.183, ftImpact: 0.447, to: -0.064 } },
          { name: "Michael Van Raaphorst", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Mason Moses", min: 3, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.095, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } }
        ]
      }
    },
      {
      id: "401937694",
      line: "Bryant & Stratton-Syracuse Bobcats 82 @ Cornell Big Red 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "B&SS", name: "Bryant & Stratton-Syracuse Bobcats", score: 82,
        players: [

        ]
      },
      home: {
        abbr: "Corn", name: "Cornell Big Red", score: 99,
        players: [
          { name: "Quinn Gibson", min: 19, pts: 8, reb: 5, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.7, zScores: { pts: 0.131, reb: 0.639, ast: 0.276, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 1.183, ftImpact: 0, to: 0.828 } },
          { name: "Gioacchino Panzini", min: 16, pts: 9, reb: 9, ast: 4, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 5.15, zScores: { pts: 0.284, reb: 2.038, ast: 1.337, stl: 1.39, blk: 2.312, tpm: -0.643, fgImpact: 0.093, ftImpact: -0.707, to: -0.956 } },
          { name: "Kaspar Sepp", min: 16, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -3.85, zScores: { pts: -0.482, reb: -0.06, ast: 0.807, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: -1.413, to: -0.956 } },
          { name: "Mateen Rafiq", min: 18, pts: 23, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 7, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 9.08, zScores: { pts: 2.43, reb: -0.759, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 4.951, fgImpact: 1.979, ftImpact: 0.893, to: -0.064 } },
          { name: "Jacob Beccles", min: 16, pts: 3, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -3.57, zScores: { pts: -0.635, reb: -0.759, ast: 1.868, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.703, ftImpact: -2.306, to: -0.064 } },
          { name: "Mikehi Williams", min: 14, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -2.37, zScores: { pts: -0.022, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.41, ftImpact: -1.413, to: 0.828 } },
          { name: "Blake Lecklitner", min: 7, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -2.5, zScores: { pts: -0.635, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.703, ftImpact: 0.447, to: 0.828 } },
          { name: "Jax Abalos", min: 13, pts: 11, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.591, reb: -0.41, ast: -0.786, stl: -0.679, blk: 0.931, tpm: 1.755, fgImpact: -0.633, ftImpact: 0, to: -0.064 } },
          { name: "Ty Iwanonkiw", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ian Imegwu", min: 5, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: -0.328, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Luke Kennevan", min: 12, pts: 4, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.482, reb: -0.06, ast: 0.276, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -0.316, ftImpact: 0, to: -0.064 } },
          { name: "Sage Mateo", min: 12, pts: 5, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -2.25, zScores: { pts: -0.328, reb: -1.109, ast: 0.807, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.316, ftImpact: -1.153, to: 0.828 } },
          { name: "JJ Sanchez", min: 8, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.47, zScores: { pts: -0.788, reb: 0.29, ast: 0.807, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0.893, to: 0.828 } },
          { name: "Trey Williams", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -1.095, reb: -0.41, ast: -0.255, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ryan Burbach", min: 18, pts: 10, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 4.33, zScores: { pts: 0.438, reb: 0.639, ast: -0.255, stl: 0.355, blk: 0.931, tpm: 0.955, fgImpact: 0.433, ftImpact: 0.893, to: -0.064 } },
          { name: "Elijah Griffin", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.095, reb: -0.759, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.452, ftImpact: 0, to: 0.828 } },
          { name: "DaMaryon Fishburn", min: 8, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.328, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.41, ftImpact: 0, to: -0.956 } }
        ]
      }
    },
      {
      id: "401924746",
      line: "Rhode Island College Anchormen 47 @ Yale Bulldogs 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RIC", name: "Rhode Island College Anchormen", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "Yale", name: "Yale Bulldogs", score: 98,
        players: [
          { name: "Daniel Ogunyemi", min: 17, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 3.15, zScores: { pts: 1.204, reb: 2.038, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 2.342, ftImpact: -0.707, to: 0.828 } },
          { name: "Jack Sullivan", min: 19, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -2.98, zScores: { pts: -0.482, reb: 0.29, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.703, ftImpact: -1.413, to: 0.828 } },
          { name: "Riley Fox", min: 17, pts: 10, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.63, zScores: { pts: 0.438, reb: 1.339, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.093, ftImpact: 0.893, to: -0.956 } },
          { name: "Jordan Brathwaite", min: 18, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 10, ftm: 2, fta: 2, composite: -5.15, zScores: { pts: -0.482, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -2.881, ftImpact: 0.893, to: -0.064 } },
          { name: "Trevor Mullin", min: 22, pts: 15, reb: 4, ast: 7, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 10.55, zScores: { pts: 1.204, reb: 0.29, ast: 2.93, stl: 2.425, blk: -0.45, tpm: 1.755, fgImpact: 1.569, ftImpact: 0.893, to: -0.064 } },
          { name: "Connor May", min: 15, pts: 4, reb: 6, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.81, zScores: { pts: -0.482, reb: 0.989, ast: 0.807, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Brady Wooley", min: 9, pts: 9, reb: 6, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.26, zScores: { pts: 0.284, reb: 0.989, ast: -0.255, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.82, ftImpact: -0.707, to: 0.828 } },
          { name: "Chris Bolte", min: 9, pts: 7, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: -2.03, zScores: { pts: -0.022, reb: -1.109, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.07, ftImpact: 0.447, to: -0.956 } },
          { name: "Tim Winkler", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.095, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Jonas Oware", min: 10, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 4, composite: -6.33, zScores: { pts: -0.635, reb: 0.639, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: -3.013, to: -0.956 } },
          { name: "Jack Louridas", min: 10, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 5, composite: 1.72, zScores: { pts: 0.284, reb: -0.41, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.047, ftImpact: 0.633, to: 0.828 } },
          { name: "Alvin Loving", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.788, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Jacob Tsai", min: 5, pts: 1, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.32, zScores: { pts: -0.941, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -0.707, to: 0.828 } },
          { name: "Courtney Wallace", min: 16, pts: 10, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 5.01, zScores: { pts: 0.438, reb: -0.06, ast: 0.807, stl: 2.425, blk: -0.45, tpm: 0.955, fgImpact: 0.07, ftImpact: 0.893, to: -0.064 } },
          { name: "Jeannot Basima", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -3.48, zScores: { pts: -0.328, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.773, ftImpact: -1.153, to: -0.956 } }
        ]
      }
    },
      {
      id: "401923265",
      line: "Barry Buccaneers 61 @ Florida Atlantic Owls 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BARR", name: "Barry Buccaneers", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 88,
        players: [
          { name: "Josh Harris", min: 26, pts: 12, reb: 17, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 3.7, zScores: { pts: 0.744, reb: 4.836, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.246, ftImpact: -0.707, to: 0.828 } },
          { name: "Tacko Ifaola", min: 23, pts: 0, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.41, zScores: { pts: -1.095, reb: 1.688, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Felipe Quinones", min: 30, pts: 16, reb: 5, ast: 6, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 5.07, zScores: { pts: 1.357, reb: 0.639, ast: 2.399, stl: -0.679, blk: 0.931, tpm: 2.554, fgImpact: 0.866, ftImpact: -1.153, to: -1.847 } },
          { name: "Jelani Hamilton", min: 23, pts: 19, reb: 6, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 6, fta: 6, composite: 7.96, zScores: { pts: 1.817, reb: 0.989, ast: -0.255, stl: 0.355, blk: 0.931, tpm: 1.755, fgImpact: -0.246, ftImpact: 2.679, to: -0.064 } },
          { name: "Kanaan Carlyle", min: 26, pts: 18, reb: 10, ast: 4, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 19, ftm: 3, fta: 3, composite: 3.1, zScores: { pts: 1.664, reb: 2.388, ast: 1.337, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: -2.402, ftImpact: 1.34, to: -1.847 } },
          { name: "Matthew Puodziukaitis", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.095, reb: -0.41, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.089, ftImpact: 0, to: -0.064 } },
          { name: "David Musis", min: 16, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.482, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: -0.064 } },
          { name: "Mason Porter-Brown", min: 25, pts: 12, reb: 4, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: 0.744, reb: 0.29, ast: 0.276, stl: 0.355, blk: 0.931, tpm: 0.955, fgImpact: -0.246, ftImpact: 0, to: -0.956 } },
          { name: "Milhan Charles", min: 13, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.1, zScores: { pts: -0.482, reb: 0.639, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Zion Sampaio", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Liam Dayco-Green", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.635, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Franck Belibi Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920312",
      line: "The Citadel Bulldogs 62 @ Georgia Tech Yellow Jackets 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CIT", name: "The Citadel Bulldogs", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 71,
        players: [
          { name: "Ilja Kurucs", min: 26, pts: 13, reb: 8, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 3.44, zScores: { pts: 0.897, reb: 1.688, ast: 0.276, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 1.592, ftImpact: -0.707, to: -0.956 } },
          { name: "Moustapha Diop", min: 10, pts: 2, reb: 2, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -0.74, zScores: { pts: -0.788, reb: -0.41, ast: -0.786, stl: 1.39, blk: 2.312, tpm: -0.643, fgImpact: -0.34, ftImpact: -2.306, to: 0.828 } },
          { name: "Victor Valdes", min: 28, pts: 8, reb: 5, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 5, fta: 6, composite: 2.26, zScores: { pts: 0.131, reb: 0.639, ast: 1.337, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: -1.066, ftImpact: 1.08, to: -0.956 } },
          { name: "Kaiden Bailey", min: 22, pts: 7, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: 1, zScores: { pts: -0.022, reb: -0.41, ast: 0.807, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: -1.043, ftImpact: -0.26, to: 0.828 } },
          { name: "Kam Craft", min: 26, pts: 11, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.11, zScores: { pts: 0.591, reb: -0.06, ast: -0.255, stl: -0.679, blk: 0.931, tpm: 1.755, fgImpact: -0.996, ftImpact: 0, to: 0.828 } },
          { name: "Tylis Jordan", min: 27, pts: 7, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -2.71, zScores: { pts: -0.022, reb: -0.759, ast: 0.276, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -1.043, ftImpact: 0.187, to: -0.956 } },
          { name: "Cole Kirouac", min: 10, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.49, zScores: { pts: -0.941, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: 0.828 } },
          { name: "Jackson McVey", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Colby Garland", min: 21, pts: 8, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -0.68, zScores: { pts: 0.131, reb: -0.759, ast: 1.337, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -0.68, ftImpact: 0.187, to: -0.956 } },
          { name: "Nasir Whitlock", min: 24, pts: 12, reb: 1, ast: 2, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.28, zScores: { pts: 0.744, reb: -0.759, ast: 0.276, stl: 3.459, blk: -0.45, tpm: 0.955, fgImpact: 0.117, ftImpact: 0, to: -0.064 } },
          { name: "Kayden Allen", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401918998",
      line: "Jacksonville Dolphins 82 @ South Florida Bulls 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "JAX", name: "Jacksonville Dolphins", score: 82,
        players: [

        ]
      },
      home: {
        abbr: "SoFL", name: "South Florida Bulls", score: 85,
        players: [
          { name: "Garrett Johnson", min: 33, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -2.06, zScores: { pts: -0.175, reb: 0.989, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.406, ftImpact: -0.707, to: -0.064 } },
          { name: "Zayden High", min: 37, pts: 24, reb: 13, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 10, fta: 12, composite: 10.98, zScores: { pts: 2.583, reb: 3.437, ast: 0.807, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: 1.616, ftImpact: 2.159, to: -0.956 } },
          { name: "Chris Davis Jr.", min: 38, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 0.49, zScores: { pts: 1.051, reb: -0.06, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: -0.996, ftImpact: 0.187, to: -0.064 } },
          { name: "Sonny Wilson", min: 42, pts: 16, reb: 1, ast: 6, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 15, ftm: 2, fta: 5, composite: 0.67, zScores: { pts: 1.357, reb: -0.759, ast: 2.399, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.2, ftImpact: -2.566, to: 0.828 } },
          { name: "Mike James", min: 35, pts: 15, reb: 4, ast: 0, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 5.75, zScores: { pts: 1.204, reb: 0.29, ast: -0.786, stl: 2.425, blk: -0.45, tpm: 1.755, fgImpact: 0.48, ftImpact: 0.893, to: -0.064 } },
          { name: "Richard Goods", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Tiefing Diawara", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -1.095, reb: -0.06, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: -0.064 } },
          { name: "Darren Moore", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Andrej Shoshkikj", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.089, ftImpact: 0, to: 0.828 } },
          { name: "Josh Omojafo", min: 20, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 0.48, zScores: { pts: 0.438, reb: 0.639, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.293, ftImpact: 1.786, to: -0.064 } }
        ]
      }
    },
      {
      id: "401918982",
      line: "Coastal Carolina Chanticleers 59 @ East Carolina Pirates 53 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CCU", name: "Coastal Carolina Chanticleers", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: 53,
        players: [
          { name: "Jordyn Buchanan", min: 21, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.788, reb: 0.29, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.703, ftImpact: 0, to: -0.064 } },
          { name: "Kaden Cooper", min: 13, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -1.095, reb: -0.41, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Maxim Klitschko", min: 11, pts: 0, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -1.095, reb: -0.41, ast: 0.276, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Cian Medley", min: 37, pts: 5, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 13, ftm: 0, fta: 0, composite: -5.27, zScores: { pts: -0.328, reb: 0.29, ast: 0.807, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -3.221, ftImpact: 0, to: -1.847 } },
          { name: "Brycen Blaine", min: 39, pts: 6, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 16, ftm: 2, fta: 2, composite: -2.25, zScores: { pts: -0.175, reb: 1.339, ast: 0.807, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -4.311, ftImpact: 0.893, to: -0.064 } },
          { name: "Jayshayne Woodard", min: 20, pts: 3, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -2.55, zScores: { pts: -0.635, reb: 0.29, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -0.703, ftImpact: -2.306, to: -0.064 } },
          { name: "Matthew Hinton", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Eli DeLaurier", min: 23, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: 0.131, reb: 0.29, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.093, ftImpact: 0, to: 0.828 } },
          { name: "Trevor Best", min: 34, pts: 29, reb: 7, ast: 0, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 12, fga: 23, ftm: 3, fta: 4, composite: 7.6, zScores: { pts: 3.349, reb: 1.339, ast: -0.786, stl: 2.425, blk: -0.45, tpm: 0.955, fgImpact: 0.643, ftImpact: 0.187, to: -0.064 } }
        ]
      }
    },
      {
      id: "401911266",
      line: "St. Bonaventure Bonnies 90 @ Siena Saints 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 90,
        players: [
          { name: "Benjamin Bill", min: 29, pts: 29, reb: 9, ast: 4, stl: 0, blk: 5, to: 5, tpm: 0, fgm: 14, fga: 16, ftm: 1, fta: 3, composite: 11.05, zScores: { pts: 3.349, reb: 2.038, ast: 1.337, stl: -0.679, blk: 6.456, tpm: -0.643, fgImpact: 4.684, ftImpact: -1.86, to: -3.63 } },
          { name: "Zach Philipkoski", min: 34, pts: 20, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 6, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 9.31, zScores: { pts: 1.97, reb: 1.339, ast: 0.807, stl: 1.39, blk: -0.45, tpm: 4.152, fgImpact: 0.163, ftImpact: 0, to: -0.064 } },
          { name: "Ilia Ermakov", min: 31, pts: 7, reb: 3, ast: 9, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 2.36, zScores: { pts: -0.022, reb: -0.06, ast: 3.991, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.406, ftImpact: 0.893, to: -0.064 } },
          { name: "Taj Au-Duke", min: 33, pts: 12, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 3.58, zScores: { pts: 0.744, reb: -0.06, ast: 2.93, stl: 1.39, blk: -0.45, tpm: 0.955, fgImpact: -0.973, ftImpact: 0, to: -0.956 } },
          { name: "Ari Fulton", min: 17, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.12, zScores: { pts: -0.022, reb: 0.639, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.796, ftImpact: 0, to: -0.064 } },
          { name: "Cameron Blankenberg", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Joe Grahovac", min: 2, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.482, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.773, ftImpact: 0, to: -0.064 } },
          { name: "Ryan Kalambay", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: -0.064 } },
          { name: "Mason Blackwood", min: 28, pts: 2, reb: 5, ast: 4, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.3, zScores: { pts: -0.788, reb: 0.639, ast: 1.337, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: -0.703, ftImpact: 0, to: 0.828 } },
          { name: "Akbar Waheed III", min: 10, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.78, zScores: { pts: -0.022, reb: -0.41, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.796, ftImpact: 0, to: -0.956 } }
        ]
      },
      home: {
        abbr: "SIE", name: "Siena Saints", score: 92,
        players: [

        ]
      }
    },
      {
      id: "401911214",
      line: "American University Eagles 67 @ George Washington Revolutionaries 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMER", name: "American University Eagles", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 88,
        players: [
          { name: "Lovro Urbiha", min: 25, pts: 8, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.8, zScores: { pts: 0.131, reb: 1.688, ast: 0.807, stl: 1.39, blk: -0.45, tpm: 0.955, fgImpact: -0.656, ftImpact: 0, to: -0.064 } },
          { name: "Dylan James", min: 26, pts: 13, reb: 7, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 3.97, zScores: { pts: 0.897, reb: 1.339, ast: -0.255, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 1.569, ftImpact: 0.187, to: -0.064 } },
          { name: "Omari Witherspoon", min: 22, pts: 16, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 6.02, zScores: { pts: 1.357, reb: 0.29, ast: -0.255, stl: 2.425, blk: -0.45, tpm: 0.955, fgImpact: 0.866, ftImpact: 0.893, to: -0.064 } },
          { name: "Felix Kossaras", min: 23, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.23, zScores: { pts: -0.175, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.047, ftImpact: 0.447, to: -0.064 } },
          { name: "Jean Aranguren", min: 21, pts: 13, reb: 3, ast: 5, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.47, zScores: { pts: 0.897, reb: -0.06, ast: 1.868, stl: -0.679, blk: 0.931, tpm: 1.755, fgImpact: 0.82, ftImpact: 0.893, to: -0.956 } },
          { name: "Deng Manyang", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jayvon Rampersant", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.064 } },
          { name: "Ryder Frost", min: 19, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.175, reb: 0.29, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -1.043, ftImpact: 0, to: -0.064 } },
          { name: "Andrija Vukovic", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Malachi Arrington", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Promis N'Landu", min: 21, pts: 16, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 2.03, zScores: { pts: 1.357, reb: -0.759, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.503, ftImpact: 0.893, to: -0.064 } },
          { name: "Jalen Rougier-Roane", min: 15, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.66, zScores: { pts: -0.175, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.41, ftImpact: 0.447, to: 0.828 } },
          { name: "Andrew Phillips", min: 20, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.788, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.066, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401909548",
      line: "Purdue Fort Wayne Mastodons 55 @ Xavier Musketeers 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PFW", name: "Purdue Fort Wayne Mastodons", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: 95,
        players: [
          { name: "Filip Borovicanin", min: 21, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.38, zScores: { pts: 0.284, reb: 0.639, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 1.183, ftImpact: 0, to: -0.064 } },
          { name: "Jovan Milicevic", min: 22, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 1, composite: -4.62, zScores: { pts: -0.328, reb: -1.109, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -1.769, ftImpact: -1.153, to: -0.064 } },
          { name: "Mike Nwoko", min: 16, pts: 6, reb: 8, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.22, zScores: { pts: -0.175, reb: 1.688, ast: -0.786, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -0.293, ftImpact: 0, to: -0.956 } },
          { name: "Tru Washington", min: 22, pts: 12, reb: 3, ast: 8, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 8.21, zScores: { pts: 0.744, reb: -0.06, ast: 3.46, stl: 1.39, blk: 0.931, tpm: 0.156, fgImpact: 1.206, ftImpact: 0.447, to: -0.064 } },
          { name: "Chance Westry", min: 27, pts: 17, reb: 2, ast: 8, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 10.71, zScores: { pts: 1.51, reb: -0.41, ast: 3.46, stl: 2.425, blk: -0.45, tpm: 1.755, fgImpact: 1.592, ftImpact: 0.893, to: -0.064 } },
          { name: "Asher Elson", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.095, reb: -0.06, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: -0.956 } },
          { name: "Rolyns Aligbe", min: 10, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 0.44, zScores: { pts: -0.175, reb: 0.29, ast: -0.255, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: 0.047, ftImpact: -0.707, to: 0.828 } },
          { name: "Gabriel Pozzato", min: 18, pts: 3, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 1.45, zScores: { pts: -0.635, reb: 0.29, ast: 0.807, stl: 1.39, blk: 0.931, tpm: 0.156, fgImpact: -1.429, ftImpact: 0, to: -0.064 } },
          { name: "Henry Thole", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.095, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Nikos Chitikoudis", min: 17, pts: 16, reb: 10, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 7.66, zScores: { pts: 1.357, reb: 2.388, ast: 0.807, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 1.639, ftImpact: 0, to: 0.828 } },
          { name: "Kason Westphal", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: -0.482, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0.893, to: 0.828 } },
          { name: "Gedeon Basson", min: 4, pts: 0, reb: 0, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.064 } },
          { name: "Ruben Dominguez", min: 22, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 4.02, zScores: { pts: 1.204, reb: -0.41, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 3.353, fgImpact: -0.246, ftImpact: 0, to: -0.064 } },
          { name: "Braden Appelhans", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: 0.828 } },
          { name: "Michael Wolf", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920745",
      line: "Campbell Fighting Camels 70 @ Davidson Wildcats 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAM", name: "Campbell Fighting Camels", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: 80,
        players: [
          { name: "Josh Scovens", min: 40, pts: 11, reb: 9, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: 4.45, zScores: { pts: 0.591, reb: 2.038, ast: 1.868, stl: 2.425, blk: -0.45, tpm: -0.643, fgImpact: -0.61, ftImpact: -0.707, to: -0.064 } },
          { name: "Jackson Keith", min: 11, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.86, zScores: { pts: -0.941, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: -0.707, to: 0.828 } },
          { name: "Ian Platteeuw", min: 22, pts: 8, reb: 8, ast: 3, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.86, zScores: { pts: 0.131, reb: 1.688, ast: 0.807, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 0.093, ftImpact: 0, to: -1.847 } },
          { name: "Sam Brown", min: 36, pts: 26, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 15, ftm: 3, fta: 3, composite: 9.94, zScores: { pts: 2.89, reb: -0.41, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 4.951, fgImpact: 0.55, ftImpact: 1.34, to: -0.064 } },
          { name: "Nick Janowski", min: 30, pts: 12, reb: 3, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 3.09, zScores: { pts: 0.744, reb: -0.06, ast: 1.868, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.093, ftImpact: 1.34, to: -0.956 } },
          { name: "JaQualon Roberts", min: 16, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 3, composite: 1.11, zScores: { pts: 0.438, reb: -0.41, ast: -0.786, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 1.546, ftImpact: -0.26, to: -0.064 } },
          { name: "Eetu Heinonen", min: 19, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 3, composite: -3.01, zScores: { pts: -0.482, reb: 0.29, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: -1.86, to: -1.847 } },
          { name: "Nick Coval", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "John Carter Jr.", min: 23, pts: 8, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.76, zScores: { pts: 0.131, reb: -0.41, ast: -0.786, stl: -0.679, blk: 2.312, tpm: 0.955, fgImpact: 0.41, ftImpact: 0.893, to: -0.064 } }
        ]
      }
    },
      {
      id: "401909530",
      line: "New Hampshire Wildcats 45 @ Marquette Golden Eagles 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNH", name: "New Hampshire Wildcats", score: 45,
        players: [

        ]
      },
      home: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 96,
        players: [
          { name: "Sananda Fru", min: 21, pts: 6, reb: 6, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.175, reb: 0.989, ast: 0.276, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 0.433, ftImpact: 0, to: -0.956 } },
          { name: "Royce Parham", min: 28, pts: 19, reb: 11, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 9, ftm: 1, fta: 2, composite: 8.18, zScores: { pts: 1.817, reb: 2.738, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: 2.728, ftImpact: -0.707, to: -0.064 } },
          { name: "Damarius Owens", min: 17, pts: 8, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 3.05, zScores: { pts: 0.131, reb: 2.038, ast: 0.807, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: 0.433, ftImpact: -0.707, to: -0.064 } },
          { name: "Adrien Stevens", min: 18, pts: 11, reb: 2, ast: 2, stl: 4, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 5.31, zScores: { pts: 0.591, reb: -0.41, ast: 0.276, stl: 3.459, blk: 0.931, tpm: 1.755, fgImpact: 0.82, ftImpact: -1.153, to: -0.956 } },
          { name: "Nigel James Jr.", min: 25, pts: 14, reb: 4, ast: 6, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 4.9, zScores: { pts: 1.051, reb: 0.29, ast: 2.399, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 1.616, ftImpact: 0, to: -0.064 } },
          { name: "Joshua Clark", min: 17, pts: 3, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: 1.69, zScores: { pts: -0.635, reb: 2.038, ast: 0.276, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.023, ftImpact: 0.447, to: -0.064 } },
          { name: "Caedin Hamilton", min: 6, pts: 2, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -0.788, reb: -1.109, ast: 0.276, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Alex Egbuonu", min: 11, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: 0.438, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -0.996, ftImpact: 0, to: 0.828 } },
          { name: "Michael Phillips II", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -6.85, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.792, ftImpact: 0, to: -0.956 } },
          { name: "Ian Miletic", min: 7, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.635, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Colton Crowdis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Nash Walker", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Ethan Johnston", min: 12, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.482, reb: 0.29, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.043, ftImpact: 0, to: 0.828 } },
          { name: "Nolan Minessale", min: 18, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 4.38, zScores: { pts: 1.051, reb: -0.41, ast: 1.337, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 1.206, ftImpact: 1.34, to: 0.828 } }
        ]
      }
    },
      {
      id: "401927384",
      line: "Arkansas-Pine Bluff Golden Lions 67 @ Murray State Racers 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAPB", name: "Arkansas-Pine Bluff Golden Lions", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 103,
        players: [
          { name: "Brigham Rogers", min: 24, pts: 6, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: -2.22, zScores: { pts: -0.175, reb: 0.29, ast: -0.255, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: 0.796, ftImpact: -3.459, to: -0.064 } },
          { name: "Talis Soulhac", min: 21, pts: 5, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.59, zScores: { pts: -0.328, reb: -0.06, ast: 1.337, stl: 2.425, blk: -0.45, tpm: 0.156, fgImpact: -0.316, ftImpact: 0, to: 0.828 } },
          { name: "Roman Domon", min: 27, pts: 33, reb: 5, ast: 5, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 12, fga: 15, ftm: 6, fta: 6, composite: 16.22, zScores: { pts: 3.962, reb: 0.639, ast: 1.868, stl: 1.39, blk: -0.45, tpm: 1.755, fgImpact: 3.548, ftImpact: 2.679, to: 0.828 } },
          { name: "Brayden Shorter", min: 22, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.72, zScores: { pts: 0.131, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -0.656, ftImpact: 0, to: 0.828 } },
          { name: "Lachlan Crate", min: 11, pts: 0, reb: 4, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 1, composite: -2.25, zScores: { pts: -1.095, reb: 0.29, ast: -0.786, stl: -0.679, blk: 3.694, tpm: -0.643, fgImpact: -1.815, ftImpact: -1.153, to: -0.064 } },
          { name: "Jonas Boulefaa", min: 16, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.19, zScores: { pts: -0.328, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: 0.893, to: -0.956 } },
          { name: "Pavle Nikolic", min: 19, pts: 11, reb: 4, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 4.37, zScores: { pts: 0.591, reb: 0.29, ast: 1.868, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 1.206, ftImpact: -0.707, to: 0.828 } },
          { name: "Mark Padjen", min: 6, pts: 6, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.87, zScores: { pts: -0.175, reb: -0.759, ast: -0.255, stl: 0.355, blk: 0.931, tpm: 0.955, fgImpact: 0.773, ftImpact: 0, to: -0.956 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Mathis Courbon", min: 13, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.93, zScores: { pts: -0.175, reb: -0.06, ast: 0.807, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0.893, to: 0.828 } },
          { name: "Ben Shtolzberg", min: 11, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 0.95, zScores: { pts: 0.591, reb: -0.06, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.82, ftImpact: 0.893, to: -0.064 } },
          { name: "Kaden Magwood", min: 10, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 0, zScores: { pts: 0.284, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.433, ftImpact: -0.707, to: 0.828 } },
          { name: "Christian Jones", min: 16, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.635, reb: 0.989, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -0.34, ftImpact: 0, to: -2.739 } },
          { name: "Navon Shabazz", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920956",
      line: "Southeast Missouri State Redhawks 55 @ Southern Illinois Salukis 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SEMO", name: "Southeast Missouri State Redhawks", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 77,
        players: [
          { name: "Jaheem Webber", min: 21, pts: 11, reb: 6, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 5.3, zScores: { pts: 0.591, reb: 0.989, ast: -0.786, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: 1.206, ftImpact: 0.447, to: 0.828 } },
          { name: "Luke Susko", min: 28, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 9, ftm: 1, fta: 4, composite: -5.73, zScores: { pts: -0.022, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: -1.769, ftImpact: -3.013, to: -0.956 } },
          { name: "Jeremiah Jackson", min: 30, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: 0.591, reb: 0.989, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.48, ftImpact: 0, to: -0.064 } },
          { name: "Jalen Haynes", min: 32, pts: 14, reb: 3, ast: 5, stl: 2, blk: 0, to: 6, tpm: 1, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 0.53, zScores: { pts: 1.051, reb: -0.06, ast: 1.868, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: -0.246, ftImpact: 1.34, to: -4.522 } },
          { name: "Damien Mayo Jr.", min: 32, pts: 16, reb: 5, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 5.18, zScores: { pts: 1.357, reb: 0.639, ast: 2.399, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.55, ftImpact: 0, to: -0.064 } },
          { name: "Ty Laur", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Pietro Ranieri", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Daniel Pauliukonis", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Max Pikaar", min: 27, pts: 9, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: 0.284, reb: 1.339, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 1.546, ftImpact: 0, to: -0.064 } },
          { name: "Jaxson Fugate", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.39, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0.893, to: 0.828 } },
          { name: "Luke Walsh", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Caden Hawkins", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.095, reb: -0.759, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.089, ftImpact: 0, to: 0.828 } },
          { name: "Brock McClure", min: 14, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.328, reb: 0.639, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.703, ftImpact: 0.893, to: 0.828 } }
        ]
      }
    },
      {
      id: "401909755",
      line: "Queens University Royals 60 @ Baylor Bears 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUC", name: "Queens University Royals", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: 85,
        players: [
          { name: "Elijah Williams", min: 17, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.788, reb: -0.06, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Juslin Bodo Bodo", min: 15, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.788, reb: -0.06, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Brett Decker Jr.", min: 22, pts: 13, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 15, ftm: 2, fta: 2, composite: -0.62, zScores: { pts: 0.897, reb: -0.41, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: -2.448, ftImpact: 0.893, to: -0.956 } },
          { name: "Dylan Mingo", min: 28, pts: 7, reb: 4, ast: 6, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.8, zScores: { pts: -0.022, reb: 0.29, ast: 2.399, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -0.316, ftImpact: 0.893, to: -1.847 } },
          { name: "Kayden Mingo", min: 28, pts: 13, reb: 4, ast: 4, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: 0.897, reb: 0.29, ast: 1.337, stl: 3.459, blk: -0.45, tpm: 0.156, fgImpact: -1.676, ftImpact: 0, to: -0.956 } },
          { name: "Evan Chatman", min: 15, pts: 3, reb: 2, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.03, zScores: { pts: -0.635, reb: -0.41, ast: -0.255, stl: 1.39, blk: 0.931, tpm: 0.156, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Maikcol Perez", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Isaac Celiscar", min: 21, pts: 17, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 6.85, zScores: { pts: 1.51, reb: 1.688, ast: 0.276, stl: 0.355, blk: 0.931, tpm: 0.955, fgImpact: 0.117, ftImpact: 1.08, to: -0.064 } },
          { name: "Mayo Soyoye", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Caden Powell", min: 20, pts: 10, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: 0.438, reb: 0.29, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 1.932, ftImpact: 0, to: -0.064 } },
          { name: "Drew Perry", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Isaac Williams IV", min: 26, pts: 16, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 4, fta: 5, composite: 2.76, zScores: { pts: 1.357, reb: -0.06, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: 0.117, ftImpact: 0.633, to: -0.956 } },
          { name: "Andre Iguodala II", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.4, zScores: { pts: -1.095, reb: -1.109, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "James Goodis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401921688",
      line: "Robert Morris Colonials 43 @ Duquesne Dukes 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RMU", name: "Robert Morris Colonials", score: 43,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 66,
        players: [
          { name: "Kerem Konan", min: 31, pts: 12, reb: 11, ast: 4, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 0.81, zScores: { pts: 0.744, reb: 2.738, ast: 1.337, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.27, ftImpact: 0.633, to: -3.63 } },
          { name: "Yoav Berman", min: 33, pts: 12, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.23, zScores: { pts: 0.744, reb: -0.41, ast: 0.807, stl: 0.355, blk: 0.931, tpm: 2.554, fgImpact: 0.093, ftImpact: 0, to: -1.847 } },
          { name: "Ege Demir", min: 25, pts: 10, reb: 11, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 5.8, zScores: { pts: 0.438, reb: 2.738, ast: -0.786, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: 0.82, ftImpact: -0.26, to: 0.828 } },
          { name: "Jackson Williams", min: 28, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.482, reb: -0.41, ast: -0.255, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: -0.316, ftImpact: 0, to: -0.064 } },
          { name: "Jake DiMichele", min: 28, pts: 5, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -2.89, zScores: { pts: -0.328, reb: 0.989, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.792, ftImpact: 0.187, to: -0.956 } },
          { name: "Dimitrios Ntapsis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Chaim Galbut", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Zoje Owinje", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Frederik Jellum", min: 16, pts: 18, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 6, fga: 10, ftm: 0, fta: 2, composite: 2.53, zScores: { pts: 1.664, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 4.152, fgImpact: 0.866, ftImpact: -2.306, to: 0.828 } },
          { name: "Stephen Olowoniyi", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Izaiah Pasha", min: 17, pts: 5, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -0.43, zScores: { pts: -0.328, reb: 0.29, ast: -0.255, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: -1.792, ftImpact: 0.187, to: 0.828 } },
          { name: "Brandon Hall", min: 9, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.095, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.956 } },
          { name: "Josh Smith", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ethan Anish", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.064 } }
        ]
      }
    },
      {
      id: "401937682",
      line: "Western Oregon Wolves 59 @ Oregon Ducks 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WORU", name: "Western Oregon Wolves", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 92,
        players: [
          { name: "Tajh Ariza", min: 24, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -2.02, zScores: { pts: -0.482, reb: 0.639, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.68, ftImpact: -1.153, to: 0.828 } },
          { name: "Andrew Meadow", min: 18, pts: 9, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 0.83, zScores: { pts: 0.284, reb: 0.29, ast: -0.255, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 0.093, ftImpact: -0.707, to: 0.828 } },
          { name: "Sean Stewart", min: 22, pts: 7, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 1.6, zScores: { pts: -0.022, reb: 0.29, ast: -0.786, stl: 0.355, blk: 2.312, tpm: -0.643, fgImpact: -0.293, ftImpact: 0.447, to: -0.064 } },
          { name: "Malique Ewin", min: 20, pts: 14, reb: 6, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 2.05, zScores: { pts: 1.051, reb: 0.989, ast: -0.786, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 2.342, ftImpact: 0, to: -1.847 } },
          { name: "Fred Payne", min: 19, pts: 16, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 5.05, zScores: { pts: 1.357, reb: -0.759, ast: 1.868, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: 1.253, ftImpact: 0.447, to: 0.828 } },
          { name: "Dwayne Aristode", min: 22, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 0.05, zScores: { pts: 0.438, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.293, ftImpact: 0.187, to: 0.828 } },
          { name: "Seven Spurlock", min: 24, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -1.83, zScores: { pts: -0.328, reb: 1.339, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.316, ftImpact: -1.86, to: 0.828 } },
          { name: "Pharaoh Compton", min: 18, pts: 8, reb: 4, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.13, zScores: { pts: 0.131, reb: 0.29, ast: -0.786, stl: -0.679, blk: 3.694, tpm: -0.643, fgImpact: 1.183, ftImpact: 0, to: -0.064 } },
          { name: "Wei Lin", min: 21, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 3, composite: -1.73, zScores: { pts: 0.591, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.456, ftImpact: -1.86, to: -0.956 } },
          { name: "Jerry Easter II", min: 12, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 2.04, zScores: { pts: 0.131, reb: 0.29, ast: 0.276, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -0.68, ftImpact: 1.786, to: -0.064 } }
        ]
      }
    },
      {
      id: "401929188",
      line: "Incarnate Word Cardinals 55 @ Gonzaga Bulldogs 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIW", name: "Incarnate Word Cardinals", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 88,
        players: [
          { name: "Braden Huff", min: 26, pts: 19, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 11, ftm: 3, fta: 3, composite: 6.01, zScores: { pts: 1.817, reb: 0.29, ast: 2.399, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 2.002, ftImpact: 1.34, to: -0.064 } },
          { name: "Massamba Diop", min: 28, pts: 14, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 4, composite: -0.06, zScores: { pts: 1.051, reb: 1.339, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 1.979, ftImpact: -4.612, to: 0.828 } },
          { name: "Davis Fogle", min: 25, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -3.06, zScores: { pts: -0.175, reb: 0.989, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.043, ftImpact: -1.413, to: -0.956 } },
          { name: "Xaivian Lee", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.47, zScores: { pts: -0.175, reb: -0.06, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.773, ftImpact: 0, to: 0.828 } },
          { name: "Isiah Harwell", min: 29, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 4, fta: 7, composite: 2.93, zScores: { pts: 1.357, reb: 0.29, ast: -0.786, stl: 0.355, blk: -0.45, tpm: 2.554, fgImpact: 0.456, ftImpact: -1.673, to: 0.828 } },
          { name: "Parker Jefferson", min: 1, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.14, zScores: { pts: -0.941, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: -0.707, to: 0.828 } },
          { name: "Luca Foster", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: -0.064 } },
          { name: "Izan Almansa", min: 21, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 0.36, zScores: { pts: 0.744, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.293, ftImpact: 1.08, to: -0.064 } },
          { name: "Sam Funches", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Chauncey Wiggins", min: 20, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.635, reb: -0.06, ast: -0.786, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Nathan De Sousa", min: 18, pts: 7, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: -0.77, zScores: { pts: -0.022, reb: -1.109, ast: 0.807, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.047, ftImpact: 1.34, to: -0.064 } },
          { name: "Juwan Ekanga", min: 4, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.788, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Alonzo Metz", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401920346",
      line: "California Baptist Lancers 80 @ Utah Utes 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CBU", name: "California Baptist Lancers", score: 80,
        players: [

        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 77,
        players: [
          { name: "Alec Anigbata", min: 23, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.022, reb: 0.639, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -0.293, ftImpact: 0, to: -0.956 } },
          { name: "Fynn Schott", min: 20, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.46, zScores: { pts: -0.175, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.796, ftImpact: 0, to: 0.828 } },
          { name: "Jackson Holcombe", min: 29, pts: 17, reb: 3, ast: 4, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 6.74, zScores: { pts: 1.51, reb: -0.06, ast: 1.337, stl: 1.39, blk: 0.931, tpm: 0.955, fgImpact: 2.342, ftImpact: -0.707, to: -0.956 } },
          { name: "Trey Campbell", min: 34, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 1, fta: 2, composite: 1.62, zScores: { pts: 1.204, reb: -0.06, ast: 1.337, stl: 0.355, blk: -0.45, tpm: 0.955, fgImpact: -0.949, ftImpact: -0.707, to: -0.064 } },
          { name: "Taison Chatman", min: 31, pts: 17, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.77, zScores: { pts: 1.51, reb: -0.06, ast: 0.807, stl: -0.679, blk: -0.45, tpm: 3.353, fgImpact: 0.14, ftImpact: 0, to: -1.847 } },
          { name: "Zati Loubaki", min: 20, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: -0.175, reb: 0.639, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.796, ftImpact: 0, to: 0.828 } },
          { name: "Jaxon Johnson", min: 16, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.788, reb: 0.29, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.792, ftImpact: 0, to: 0.828 } },
          { name: "Styles Clemmons", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "TJ Burch", min: 20, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.11, zScores: { pts: -0.022, reb: -0.759, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.433, ftImpact: -0.707, to: -0.064 } }
        ]
      }
    },
      {
      id: "401920300",
      line: "Cal State Northridge Matadors 75 @ Fresno State Bulldogs 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CSUN", name: "Cal State Northridge Matadors", score: 75,
        players: [

        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 89,
        players: [
          { name: "Bradey Henige", min: 21, pts: 9, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: -0.98, zScores: { pts: 0.284, reb: 0.29, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.043, ftImpact: 1.08, to: -0.064 } },
          { name: "Roger Fabrega Urpina", min: 33, pts: 20, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 9, ftm: 5, fta: 6, composite: 5.88, zScores: { pts: 1.97, reb: -0.41, ast: 0.276, stl: 1.39, blk: -0.45, tpm: 1.755, fgImpact: 1.229, ftImpact: 1.08, to: -0.956 } },
          { name: "Brian Amuneke", min: 31, pts: 21, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 5.64, zScores: { pts: 2.123, reb: -0.759, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 2.554, fgImpact: 0.889, ftImpact: 0.187, to: -0.064 } },
          { name: "Dragos Lungu", min: 34, pts: 15, reb: 8, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 4, fta: 5, composite: 4.99, zScores: { pts: 1.204, reb: 1.688, ast: 0.807, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: 1.206, ftImpact: 0.633, to: -0.956 } },
          { name: "Ross Candelino", min: 35, pts: 11, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 3, fta: 4, composite: 2.69, zScores: { pts: 0.591, reb: 0.989, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 0.955, fgImpact: -0.656, ftImpact: 0.187, to: -0.064 } },
          { name: "Marko Vuckovic", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Anthony Granger", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Yeshua Kesse-Beda", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.89, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: -2.306, to: 0.828 } },
          { name: "Rylan Parsley", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Baye Fall", min: 16, pts: 2, reb: 5, ast: 0, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 5.56, zScores: { pts: -0.788, reb: 0.639, ast: -0.786, stl: -0.679, blk: 6.456, tpm: -0.643, fgImpact: -0.363, ftImpact: 0.893, to: 0.828 } },
          { name: "KJ Perry", min: 14, pts: 10, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: -0.83, zScores: { pts: 0.438, reb: -0.41, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.456, ftImpact: -0.26, to: -0.064 } },
          { name: "Quentin Rhymes", min: 2, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.74, zScores: { pts: -0.941, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -0.707, to: -0.064 } }
        ]
      }
    },
      {
      id: "401909558",
      line: "Northeastern Huskies 58 @ Boston College Eagles 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NE", name: "Northeastern Huskies", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 80,
        players: [
          { name: "Colby Duggan", min: 24, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -0.635, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -1.066, ftImpact: 0, to: -0.956 } },
          { name: "Luke Hunger", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -4.04, zScores: { pts: -0.635, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.452, ftImpact: 0.187, to: 0.828 } },
          { name: "Zak Smrekar", min: 30, pts: 10, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 6, composite: 0.57, zScores: { pts: 0.438, reb: 1.688, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.433, ftImpact: -2.12, to: 0.828 } },
          { name: "Money Williams", min: 32, pts: 10, reb: 3, ast: 7, stl: 5, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 8.99, zScores: { pts: 0.438, reb: -0.06, ast: 2.93, stl: 4.494, blk: 0.931, tpm: -0.643, fgImpact: 0.07, ftImpact: 1.786, to: -0.956 } },
          { name: "Armoni Zeigler", min: 28, pts: 28, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 13, ftm: 4, fta: 4, composite: 8.59, zScores: { pts: 3.196, reb: 0.29, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 0.955, fgImpact: 3.524, ftImpact: 1.786, to: -1.847 } },
          { name: "Brandon Benjamin", min: 30, pts: 18, reb: 7, ast: 3, stl: 2, blk: 3, to: 3, tpm: 0, fgm: 9, fga: 11, ftm: 0, fta: 1, composite: 8, zScores: { pts: 1.664, reb: 1.339, ast: 0.807, stl: 1.39, blk: 3.694, tpm: -0.643, fgImpact: 2.752, ftImpact: -1.153, to: -1.847 } },
          { name: "Andrija Bukumirovic", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.34, ftImpact: 0, to: 0.828 } },
          { name: "Aly Tounkara", min: 1, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Jordan Ghee", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Ernest Shelton", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.635, reb: -0.41, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Jacob Furphy", min: 9, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.095, reb: -0.759, ast: 0.276, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: 0, to: -0.064 } },
          { name: "JB Frankel", min: 12, pts: 3, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.635, reb: -1.109, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -0.703, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401926120",
      line: "Prairie View A&M Panthers 68 @ Pepperdine Waves 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: 68,
        players: [

        ]
      },
      home: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 75,
        players: [
          { name: "Petar Majstorovic", min: 34, pts: 21, reb: 5, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 7, fta: 8, composite: 6.67, zScores: { pts: 2.123, reb: 0.639, ast: 1.337, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: 1.253, ftImpact: 1.973, to: -0.956 } },
          { name: "Anthony Robinson", min: 28, pts: 15, reb: 11, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 7, fta: 9, composite: 3.32, zScores: { pts: 1.204, reb: 2.738, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 1.183, ftImpact: 0.82, to: -0.064 } },
          { name: "Evan Haywood", min: 32, pts: 6, reb: 1, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -0.31, zScores: { pts: -0.175, reb: -0.759, ast: 1.337, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: -1.043, ftImpact: -0.707, to: -0.064 } },
          { name: "Jahari Williamson", min: 27, pts: 6, reb: 1, ast: 3, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 4, ftm: 6, fta: 6, composite: -1.34, zScores: { pts: -0.175, reb: -0.759, ast: 0.807, stl: 1.39, blk: -0.45, tpm: -0.643, fgImpact: -1.452, ftImpact: 2.679, to: -2.739 } },
          { name: "Will McClendon", min: 29, pts: 11, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.64, zScores: { pts: 0.591, reb: -0.06, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: -0.293, ftImpact: 0.893, to: -0.956 } },
          { name: "Oliver Kanden", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: 0.828 } },
          { name: "Alex Constanza", min: 21, pts: 13, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 2.18, zScores: { pts: 0.897, reb: -0.06, ast: -0.255, stl: 0.355, blk: 0.931, tpm: 0.156, fgImpact: 0.48, ftImpact: -0.26, to: -0.064 } },
          { name: "Dontae Russo-Nance", min: 23, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.635, reb: -0.06, ast: -0.786, stl: -0.679, blk: 0.931, tpm: 0.156, fgImpact: -0.703, ftImpact: 0, to: -0.064 } },
          { name: "Anto Balian", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.095, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } }
        ]
      }
    },
      {
      id: "401917564",
      line: "New Mexico State Aggies 73 @ Saint Mary's Gaels 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NMSU", name: "New Mexico State Aggies", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 77,
        players: [
          { name: "Vangelis Zougris", min: 28, pts: 16, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 1.9, zScores: { pts: 1.357, reb: 0.29, ast: 0.807, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.503, ftImpact: 0.633, to: -0.956 } },
          { name: "Jazz Gardner", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.15, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: -0.064 } },
          { name: "Mantas Juzenas", min: 30, pts: 2, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 2, composite: -3.77, zScores: { pts: -0.788, reb: 1.339, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -2.905, ftImpact: 0.893, to: -1.847 } },
          { name: "Jeremy Dent-Smith", min: 35, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 0.67, zScores: { pts: 1.051, reb: -0.41, ast: 0.276, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: -0.246, ftImpact: -0.707, to: -0.956 } },
          { name: "Joshua Dent", min: 38, pts: 15, reb: 9, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 4.83, zScores: { pts: 1.204, reb: 2.038, ast: 0.807, stl: -0.679, blk: -0.45, tpm: 1.755, fgImpact: 0.48, ftImpact: -0.26, to: -0.064 } },
          { name: "Thomas Ndong", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.788, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: 0.828 } },
          { name: "Kevin Gad", min: 12, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.175, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.955, fgImpact: 0.41, ftImpact: 0, to: -0.064 } },
          { name: "Salih Altuntas", min: 13, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.04, zScores: { pts: -0.635, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.066, ftImpact: -0.707, to: -0.064 } },
          { name: "Luke Fennell", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.095, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0, ftImpact: 0, to: -0.064 } },
          { name: "Darius Bivins", min: 30, pts: 17, reb: 5, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 8, ftm: 4, fta: 4, composite: 6.11, zScores: { pts: 1.51, reb: 0.639, ast: 1.337, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: 1.592, ftImpact: 1.786, to: -1.847 } }
        ]
      }
    },
      {
      id: "401911461",
      line: "Loyola Marymount Lions 68 @ Nevada Wolf Pack 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 68,
        players: [
          { name: "Jevon Porter", min: 32, pts: 20, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 7, fta: 8, composite: 7.12, zScores: { pts: 1.97, reb: 0.989, ast: -0.255, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: 0.843, ftImpact: 1.973, to: -0.064 } },
          { name: "Zion Sensley", min: 35, pts: 9, reb: 9, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 2, composite: 2.29, zScores: { pts: 0.284, reb: 2.038, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 1.755, fgImpact: -1.019, ftImpact: -2.306, to: 0.828 } },
          { name: "All Wright", min: 22, pts: 5, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 2, composite: -4.35, zScores: { pts: -0.328, reb: -1.109, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -1.406, ftImpact: -2.306, to: -0.064 } },
          { name: "Mazi Mosley", min: 33, pts: 18, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 8, ftm: 4, fta: 4, composite: 3.2, zScores: { pts: 1.664, reb: -0.41, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 2.554, fgImpact: 0.843, ftImpact: 1.786, to: -1.847 } },
          { name: "Jasai Miles", min: 28, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 3, fta: 4, composite: -3.32, zScores: { pts: -0.175, reb: -0.41, ast: 0.276, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -2.155, ftImpact: 0.187, to: -0.064 } },
          { name: "Andy Sigiscar", min: 13, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.788, reb: 0.989, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.023, ftImpact: 0, to: -0.064 } },
          { name: "Donovan Rivers", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: -0.064 } },
          { name: "Aaron McBride", min: 17, pts: 4, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.33, zScores: { pts: -0.482, reb: 0.29, ast: -0.255, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: -0.316, ftImpact: 0, to: 0.828 } },
          { name: "Zamir Paschal", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -0.482, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: -0.956 } }
        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 78,
        players: [
          { name: "Elijah Price", min: 34, pts: 11, reb: 9, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 3, fta: 5, composite: 1.4, zScores: { pts: 0.591, reb: 2.038, ast: 0.276, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.633, ftImpact: -0.967, to: 0.828 } },
          { name: "Peyton White", min: 31, pts: 9, reb: 6, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 2.61, zScores: { pts: 0.284, reb: 0.989, ast: -0.255, stl: 1.39, blk: -0.45, tpm: 0.156, fgImpact: 0.82, ftImpact: -1.153, to: 0.828 } },
          { name: "Vaughn Weems", min: 25, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 10, ftm: 2, fta: 4, composite: -3.16, zScores: { pts: -0.022, reb: 0.639, ast: 0.807, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: -2.132, ftImpact: -1.413, to: -0.064 } },
          { name: "Peter Bandelj", min: 29, pts: 7, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.24, zScores: { pts: -0.022, reb: -0.759, ast: 0.807, stl: 0.355, blk: -0.45, tpm: 0.156, fgImpact: -0.68, ftImpact: 0.893, to: -0.064 } },
          { name: "Styles Phipps", min: 26, pts: 13, reb: 6, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 9, fta: 10, composite: 4.78, zScores: { pts: 0.897, reb: 0.989, ast: 1.868, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -1.043, ftImpact: 2.866, to: -0.064 } },
          { name: "Simon Majok", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: 0.131, reb: 0.29, ast: -0.786, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 0.456, ftImpact: 0, to: -0.064 } },
          { name: "TJ Coulter", min: 19, pts: 17, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 7, composite: 2.92, zScores: { pts: 1.51, reb: -0.41, ast: -0.255, stl: -0.679, blk: 0.931, tpm: 0.955, fgImpact: 0.117, ftImpact: -0.073, to: 0.828 } },
          { name: "Myles Walker", min: 5, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.788, reb: -1.109, ast: -0.786, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Keyon Kensie Jr.", min: 14, pts: 4, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 4, composite: -3.17, zScores: { pts: -0.482, reb: 0.989, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -1.066, ftImpact: -1.413, to: 0.828 } }
        ]
      }
    },
      {
      id: "401929006",
      line: "Hawaiʻi Hilo Vulcans 70 @ Hawai'i Rainbow Warriors 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HAWH", name: "Hawaiʻi Hilo Vulcans", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 92,
        players: [
          { name: "Manie Joses", min: 28, pts: 11, reb: 8, ast: 4, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 3, composite: 0.13, zScores: { pts: 0.591, reb: 1.688, ast: 1.337, stl: -0.679, blk: 2.312, tpm: -0.643, fgImpact: 0.117, ftImpact: -1.86, to: -2.739 } },
          { name: "Marcus Adams Jr.", min: 20, pts: 14, reb: 7, ast: 1, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 7.11, zScores: { pts: 1.051, reb: 1.339, ast: -0.255, stl: -0.679, blk: 2.312, tpm: 1.755, fgImpact: 1.206, ftImpact: 0.447, to: -0.064 } },
          { name: "Bol Dengdit", min: 10, pts: 4, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.11, zScores: { pts: -0.482, reb: -0.06, ast: 0.807, stl: -0.679, blk: 0.931, tpm: -0.643, fgImpact: 0.41, ftImpact: 0, to: 0.828 } },
          { name: "Jaden Matingou", min: 23, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 5, composite: -5.8, zScores: { pts: -0.482, reb: -0.06, ast: -0.786, stl: 0.355, blk: 0.931, tpm: -0.643, fgImpact: -0.703, ftImpact: -2.566, to: -1.847 } },
          { name: "Chance Trujillo", min: 29, pts: 14, reb: 1, ast: 4, stl: 3, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 7.61, zScores: { pts: 1.051, reb: -0.759, ast: 1.337, stl: 2.425, blk: -0.45, tpm: 2.554, fgImpact: -0.27, ftImpact: 0.893, to: 0.828 } },
          { name: "Zack Davidson", min: 22, pts: 21, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 11, fta: 11, composite: 6.22, zScores: { pts: 2.123, reb: 1.688, ast: -0.255, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: 0.48, ftImpact: 4.912, to: -0.956 } },
          { name: "Kellen Hampton", min: 15, pts: 10, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 1.46, zScores: { pts: 0.438, reb: 1.339, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.433, ftImpact: 0.187, to: 0.828 } },
          { name: "Tiger Cuff", min: 13, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.635, reb: -0.759, ast: -0.255, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.386, ftImpact: 0, to: -0.064 } },
          { name: "Scotty Belnap", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.095, reb: -1.109, ast: -0.786, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: 0, to: 0.828 } },
          { name: "Lueth Awan", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.635, reb: -0.759, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.386, ftImpact: 0, to: 0.828 } },
          { name: "Tanner Cuff", min: 10, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 4, composite: -4.38, zScores: { pts: -0.788, reb: -0.759, ast: -0.255, stl: 0.355, blk: -0.45, tpm: -0.643, fgImpact: -0.363, ftImpact: -1.413, to: -0.064 } },
          { name: "Isaiah Kerr", min: 20, pts: 1, reb: 5, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 4, composite: -5.96, zScores: { pts: -0.941, reb: 0.639, ast: 0.807, stl: -0.679, blk: -0.45, tpm: -0.643, fgImpact: -0.726, ftImpact: -3.013, to: -0.956 } },
          { name: "Alois Leyrolles", min: 5, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -0.328, reb: -0.06, ast: -0.786, stl: -0.679, blk: -0.45, tpm: 0.156, fgImpact: 0.41, ftImpact: 0, to: -0.064 } }
        ]
      }
    }
    ]
  },
    "2026-12-10": {
    games: [
      {
      id: "401917565",
      line: "Lamar Cardinals 79 @ Portland Pilots 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAM", name: "Lamar Cardinals", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "Portl", name: "Portland Pilots", score: 88,
        players: [
          { name: "Timo George", min: 13, pts: 7, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: 4, zScores: { pts: -0.001, reb: 0.277, ast: -0.268, stl: -0.735, blk: 2.945, tpm: -0.71, fgImpact: 0.059, ftImpact: 1.634, to: 0.803 } },
          { name: "Kaia Isaac", min: 35, pts: 2, reb: 5, ast: 7, stl: 4, blk: 0, to: 8, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: 1.03, zScores: { pts: -0.811, reb: 0.601, ast: 2.468, stl: 3.171, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 1.09, to: -4.268 } },
          { name: "Riley Parker", min: 29, pts: 17, reb: 4, ast: 3, stl: 0, blk: 1, to: 4, tpm: 5, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 5.97, zScores: { pts: 1.617, reb: 0.277, ast: 0.644, stl: -0.735, blk: 1.219, tpm: 3.687, fgImpact: 0.998, ftImpact: 0, to: -1.733 } },
          { name: "Jaxon Olvera", min: 37, pts: 19, reb: 10, ast: 5, stl: 1, blk: 1, to: 8, tpm: 2, fgm: 6, fga: 8, ftm: 5, fta: 7, composite: 6.29, zScores: { pts: 1.94, reb: 2.223, ast: 1.556, stl: 0.242, blk: 1.219, tpm: 1.049, fgImpact: 1.82, ftImpact: 0.514, to: -4.268 } },
          { name: "Hunter Adam", min: 36, pts: 21, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 7.32, zScores: { pts: 2.264, reb: 1.25, ast: 0.188, stl: -0.735, blk: -0.507, tpm: 1.928, fgImpact: 1.849, ftImpact: 2.179, to: -1.099 } },
          { name: "James O'Donnell", min: 23, pts: 17, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 7, fta: 11, composite: 0.32, zScores: { pts: 1.617, reb: 1.25, ast: -0.268, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 1.379, ftImpact: -0.607, to: -1.099 } },
          { name: "Dante Censori-Hercules", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.3, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: -0.465 } },
          { name: "RJ Nance Jr.", min: 20, pts: 5, reb: 3, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 3, composite: -4.64, zScores: { pts: -0.325, reb: -0.048, ast: 0.644, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -1.175, ftImpact: -1.665, to: -1.099 } }
        ]
      }
    },
      {
      id: "401924269",
      line: "Long Beach State Beach 54 @ Illinois State Redbirds 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LBSU", name: "Long Beach State Beach", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 78,
        players: [
          { name: "Nick Allen", min: 12, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: -1.9, zScores: { pts: -0.001, reb: -0.372, ast: -0.724, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: 0.088, ftImpact: 0.545, to: -0.465 } },
          { name: "Louie Semona III", min: 28, pts: 1, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -3.97, zScores: { pts: -0.972, reb: 0.277, ast: -0.268, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -1.644, ftImpact: -0.56, to: 0.169 } },
          { name: "Chase Walker", min: 24, pts: 23, reb: 5, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 9, fga: 16, ftm: 5, fta: 11, composite: 2.91, zScores: { pts: 2.588, reb: 0.601, ast: 0.644, stl: 1.218, blk: 1.219, tpm: -0.71, fgImpact: 1.085, ftImpact: -3.907, to: 0.169 } },
          { name: "Mason Klabo", min: 30, pts: 18, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: 5.16, zScores: { pts: 1.778, reb: -0.696, ast: 1.556, stl: 0.242, blk: -0.507, tpm: 1.928, fgImpact: 0.616, ftImpact: -0.56, to: 0.803 } },
          { name: "Johnny Kinziger", min: 32, pts: 12, reb: 2, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: 0.808, reb: -0.372, ast: 2.468, stl: -0.735, blk: -0.507, tpm: 1.049, fgImpact: -0.265, ftImpact: 0, to: 0.169 } },
          { name: "Matthew Szafoni", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.134, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Noah Cleveland", min: 19, pts: 1, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.49, zScores: { pts: -0.972, reb: -0.048, ast: 1.556, stl: 1.218, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: -0.56, to: -0.465 } },
          { name: "Jordan Williams", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.134, reb: -1.021, ast: -0.268, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Isaac Ericksen", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Zaxton King", min: 21, pts: 5, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.325, reb: -0.372, ast: -0.724, stl: 1.218, blk: -0.507, tpm: 0.169, fgImpact: 0.059, ftImpact: 0, to: 0.803 } },
          { name: "Deng Garang", min: 25, pts: 11, reb: 11, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 7.6, zScores: { pts: 0.646, reb: 2.548, ast: -0.724, stl: 0.242, blk: 1.219, tpm: 1.928, fgImpact: 0.939, ftImpact: 0, to: 0.803 } }
        ]
      }
    },
      {
      id: "401920385",
      line: "Maryland Eastern Shore Hawks 51 @ Virginia Tech Hokies 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UMES", name: "Maryland Eastern Shore Hawks", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 83,
        players: [
          { name: "Miles Heide", min: 19, pts: 0, reb: 8, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -1.17, zScores: { pts: -1.134, reb: 1.574, ast: 0.188, stl: -0.735, blk: 1.219, tpm: -0.71, fgImpact: 0, ftImpact: -1.105, to: -0.465 } },
          { name: "Amani Hansberry", min: 27, pts: 10, reb: 7, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 2.21, zScores: { pts: 0.484, reb: 1.25, ast: 0.188, stl: 0.242, blk: -0.507, tpm: 0.169, fgImpact: 0.939, ftImpact: 0.545, to: -1.099 } },
          { name: "Butta Johnson", min: 24, pts: 11, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.64, zScores: { pts: 0.646, reb: -1.021, ast: 0.644, stl: -0.735, blk: -0.507, tpm: 1.928, fgImpact: -1.116, ftImpact: 0, to: 0.803 } },
          { name: "Ben Hammond", min: 30, pts: 17, reb: 2, ast: 10, stl: 3, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 9, ftm: 1, fta: 1, composite: 10.43, zScores: { pts: 1.617, reb: -0.372, ast: 3.835, stl: 2.195, blk: -0.507, tpm: 2.808, fgImpact: 1.409, ftImpact: 0.545, to: -1.099 } },
          { name: "Isaiah Elohim", min: 29, pts: 17, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 13, ftm: 0, fta: 1, composite: 3.28, zScores: { pts: 1.617, reb: -0.048, ast: 0.644, stl: 0.242, blk: -0.507, tpm: 0.169, fgImpact: 1.467, ftImpact: -1.105, to: 0.803 } },
          { name: "Sin'Cere Jones", min: 12, pts: 5, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -0.5, zScores: { pts: -0.325, reb: -1.021, ast: -0.268, stl: 0.242, blk: 1.219, tpm: -0.71, fgImpact: -0.353, ftImpact: 0.545, to: 0.169 } },
          { name: "Kuol Atak", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.411, ftImpact: 0, to: 0.803 } },
          { name: "Musa Sagnia", min: 16, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: -1.09, zScores: { pts: 0.16, reb: -0.048, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 1.321, ftImpact: -0.016, to: 0.169 } },
          { name: "Solomon Davis", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -1.134, reb: -1.021, ast: -0.268, stl: -0.735, blk: 1.219, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "James Caldarella", min: 1, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.649, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.44, ftImpact: 0, to: 0.803 } },
          { name: "Eltayeb Eltayeb", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.134, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Ethan Copeland", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.134, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.411, ftImpact: 0, to: 0.803 } },
          { name: "Ned Hull", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -0.649, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.44, ftImpact: 0, to: 0.803 } },
          { name: "Jaylen Curry", min: 11, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.649, reb: -1.021, ast: 0.188, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: -1.615, ftImpact: 0, to: 0.803 } },
          { name: "Tyler Johnson", min: 20, pts: 6, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 3, composite: -2.69, zScores: { pts: -0.163, reb: 0.277, ast: 0.188, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: 0.499, ftImpact: -3.315, to: 0.803 } }
        ]
      }
    },
      {
      id: "401911206",
      line: "Bryant Bulldogs 60 @ Fordham Rams 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BRY", name: "Bryant Bulldogs", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 77,
        players: [
          { name: "Roor Akhuar", min: 30, pts: 8, reb: 9, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: 3.4, zScores: { pts: 0.16, reb: 1.899, ast: -0.268, stl: -0.735, blk: 2.945, tpm: 0.169, fgImpact: 0.088, ftImpact: -1.665, to: 0.803 } },
          { name: "Abass Bodija", min: 26, pts: 14, reb: 7, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 6.34, zScores: { pts: 1.131, reb: 1.25, ast: -0.268, stl: 0.242, blk: 1.219, tpm: -0.71, fgImpact: 2.671, ftImpact: 0, to: 0.803 } },
          { name: "Jack Whitbourn", min: 21, pts: 8, reb: 10, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 0.74, zScores: { pts: 0.16, reb: 2.223, ast: -0.268, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.088, ftImpact: -0.56, to: 0.169 } },
          { name: "Lateef Patrick Jr.", min: 27, pts: 18, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 3.79, zScores: { pts: 1.778, reb: -1.021, ast: -0.724, stl: 0.242, blk: -0.507, tpm: 2.808, fgImpact: 0.587, ftImpact: 1.09, to: -0.465 } },
          { name: "Amir Lindsey", min: 31, pts: 12, reb: 0, ast: 12, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 6.23, zScores: { pts: 0.808, reb: -1.021, ast: 4.747, stl: 0.242, blk: -0.507, tpm: 1.049, fgImpact: 1.379, ftImpact: 0, to: -0.465 } },
          { name: "Frank Siaca Bey", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Akira Jacobs", min: 11, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.325, reb: -0.372, ast: -0.268, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.059, ftImpact: 0, to: 0.169 } },
          { name: "Rikus Schulte", min: 20, pts: 2, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -0.811, reb: 0.926, ast: 0.644, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -2.848, ftImpact: 0, to: 0.169 } },
          { name: "Omar Essam", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "JJ Laboy", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 3, composite: -5.53, zScores: { pts: -0.972, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: -1.665, to: 0.803 } },
          { name: "Max Miller", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Aidan Crotty", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Kelvin Odih", min: 8, pts: 0, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -1.134, reb: 0.601, ast: 0.188, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.411, ftImpact: 0, to: 0.169 } },
          { name: "Hassan Koureissi", min: 12, pts: 7, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.001, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.91, ftImpact: 0, to: 0.169 } },
          { name: "Desmond Bellot Jr.", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.03, zScores: { pts: -0.811, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.411, ftImpact: 1.09, to: 0.803 } }
        ]
      }
    },
      {
      id: "401909778",
      line: "Iowa State Cyclones 73 @ Iowa Hawkeyes 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 73,
        players: [
          { name: "Dominykas Pleta", min: 15, pts: 3, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.33, zScores: { pts: -0.649, reb: -0.372, ast: -0.724, stl: 1.218, blk: -0.507, tpm: -0.71, fgImpact: 0.44, ftImpact: -0.56, to: -0.465 } },
          { name: "Tre Singleton", min: 24, pts: 13, reb: 6, ast: 1, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.73, zScores: { pts: 0.969, reb: 0.926, ast: -0.268, stl: 3.171, blk: -0.507, tpm: 0.169, fgImpact: 0.998, ftImpact: 0, to: -1.733 } },
          { name: "Ryan Prather Jr.", min: 28, pts: 13, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 5, composite: 2.86, zScores: { pts: 0.969, reb: -0.372, ast: -0.268, stl: 0.242, blk: -0.507, tpm: 1.049, fgImpact: -1.145, ftImpact: 2.724, to: 0.169 } },
          { name: "Tamin Lipsey", min: 34, pts: 12, reb: 1, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 11, ftm: 5, fta: 6, composite: 1.73, zScores: { pts: 0.808, reb: -0.696, ast: 1.556, stl: 1.218, blk: -0.507, tpm: 0.169, fgImpact: -1.968, ftImpact: 1.619, to: -0.465 } },
          { name: "Leon Bond III", min: 34, pts: 15, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 4, fta: 4, composite: 5.78, zScores: { pts: 1.293, reb: -0.372, ast: -0.724, stl: 0.242, blk: 1.219, tpm: 0.169, fgImpact: 0.968, ftImpact: 2.179, to: 0.803 } },
          { name: "Taj Manning", min: 9, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -2.45, zScores: { pts: -0.649, reb: -0.372, ast: -0.724, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: 0.029, ftImpact: -0.56, to: 0.803 } },
          { name: "Blake Buchanan", min: 22, pts: 2, reb: 6, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 3.6, zScores: { pts: -0.811, reb: 0.926, ast: 1.556, stl: 1.218, blk: 1.219, tpm: -0.71, fgImpact: 0.029, ftImpact: 0, to: 0.169 } },
          { name: "Jaquan Johnson", min: 11, pts: 3, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.66, zScores: { pts: -0.649, reb: -1.021, ast: -0.268, stl: 1.218, blk: -0.507, tpm: -0.71, fgImpact: 0.029, ftImpact: -0.56, to: 0.803 } },
          { name: "Jamarion Batemon", min: 23, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: 0.322, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 1.928, fgImpact: 0.499, ftImpact: 0, to: 0.169 } }
        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 61,
        players: [
          { name: "Cooper Koch", min: 35, pts: 15, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 13, ftm: 4, fta: 4, composite: 1.69, zScores: { pts: 1.293, reb: -0.048, ast: -0.724, stl: 0.242, blk: -0.507, tpm: 0.169, fgImpact: -1.087, ftImpact: 2.179, to: 0.169 } },
          { name: "Trevin Jirak", min: 25, pts: 4, reb: 3, ast: 2, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 6, composite: -2.59, zScores: { pts: -0.487, reb: -0.048, ast: 0.188, stl: 0.242, blk: 1.219, tpm: -0.71, fgImpact: -1.233, ftImpact: -0.031, to: -1.733 } },
          { name: "Tate Sage", min: 37, pts: 10, reb: 7, ast: 2, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 0.41, zScores: { pts: 0.484, reb: 1.25, ast: 0.188, stl: 0.242, blk: -0.507, tpm: 1.049, fgImpact: 0.088, ftImpact: -0.016, to: -2.367 } },
          { name: "Isaia Howard", min: 34, pts: 12, reb: 9, ast: 0, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 4, fta: 6, composite: 1.16, zScores: { pts: 0.808, reb: 1.899, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 1.049, fgImpact: 0.499, ftImpact: -0.031, to: -1.099 } },
          { name: "Kael Combs", min: 31, pts: 6, reb: 2, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 6, composite: -3.86, zScores: { pts: -0.163, reb: -0.372, ast: 1.1, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: -1.204, ftImpact: -1.681, to: -0.465 } },
          { name: "Cam Manyawu", min: 21, pts: 9, reb: 5, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 5, composite: 2.77, zScores: { pts: 0.322, reb: 0.601, ast: -0.268, stl: 2.195, blk: -0.507, tpm: -0.71, fgImpact: 0.91, ftImpact: -0.576, to: 0.803 } },
          { name: "Jaidyn Coon", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.811, reb: -0.696, ast: -0.268, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0.44, ftImpact: 0, to: 0.803 } },
          { name: "Ty'Reek Coleman", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -5.75, zScores: { pts: -0.649, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.382, ftImpact: -0.56, to: -0.465 } },
          { name: "Peyton McCollum", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.134, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.822, ftImpact: 0, to: 0.803 } }
        ]
      }
    },
      {
      id: "401927394",
      line: "Loyola Chicago Ramblers 71 @ Howard Bison 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 71,
        players: [
          { name: "Jason Schofield", min: 20, pts: 5, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 4, composite: -2.77, zScores: { pts: -0.325, reb: 1.25, ast: 0.644, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -0.764, ftImpact: -2.771, to: 0.169 } },
          { name: "Guillaume Grotzinger", min: 35, pts: 20, reb: 6, ast: 6, stl: 4, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 8, ftm: 4, fta: 4, composite: 14.41, zScores: { pts: 2.102, reb: 0.926, ast: 2.012, stl: 3.171, blk: -0.507, tpm: 1.049, fgImpact: 2.671, ftImpact: 2.179, to: 0.803 } },
          { name: "Dayan Nessah", min: 25, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.001, reb: -0.372, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.088, ftImpact: 0, to: 0.169 } },
          { name: "Jayden Dawson", min: 25, pts: 4, reb: 1, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: -0.487, reb: -0.696, ast: -0.724, stl: 1.218, blk: 1.219, tpm: -0.71, fgImpact: -1.615, ftImpact: 1.09, to: -0.465 } },
          { name: "Ryan Agarwal", min: 31, pts: 11, reb: 5, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 9, ftm: 5, fta: 6, composite: 1.72, zScores: { pts: 0.646, reb: 0.601, ast: 0.188, stl: 1.218, blk: -0.507, tpm: 1.049, fgImpact: -1.997, ftImpact: 1.619, to: -1.099 } },
          { name: "Elias Rapieque", min: 13, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -0.487, reb: -0.696, ast: -0.724, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -0.353, ftImpact: 0, to: -1.733 } },
          { name: "Xavier Amos", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.76, zScores: { pts: -0.811, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.382, ftImpact: 0, to: 0.803 } },
          { name: "Malick Diallo", min: 17, pts: 5, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.22, zScores: { pts: -0.325, reb: 0.926, ast: -0.268, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0.059, ftImpact: -0.56, to: -1.099 } },
          { name: "Dayton Williams", min: 8, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.811, reb: -0.696, ast: -0.724, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -0.382, ftImpact: 0, to: 0.803 } },
          { name: "Chris Jeffrey", min: 17, pts: 11, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 5, fta: 6, composite: 0.88, zScores: { pts: 0.646, reb: 0.277, ast: -0.724, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: 0.499, ftImpact: 1.619, to: -0.465 } }
        ]
      },
      home: {
        abbr: "HOW", name: "Howard Bison", score: 61,
        players: [

        ]
      }
    },
      {
      id: "401921100",
      line: "Nicholls Colonels 59 @ Rice Owls 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NICH", name: "Nicholls Colonels", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: 88,
        players: [
          { name: "Eternity Eguagie", min: 21, pts: 21, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 9, ftm: 3, fta: 5, composite: 6.35, zScores: { pts: 2.264, reb: -0.048, ast: 0.644, stl: 0.242, blk: -0.507, tpm: 1.049, fgImpact: 3.112, ftImpact: -0.576, to: 0.169 } },
          { name: "Jimmy Oladokun Jr.", min: 23, pts: 11, reb: 8, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 5.49, zScores: { pts: 0.646, reb: 1.574, ast: -0.268, stl: -0.735, blk: 2.945, tpm: -0.71, fgImpact: 1.791, ftImpact: -0.56, to: 0.803 } },
          { name: "Tristan Vukotic", min: 18, pts: 10, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 5, fta: 7, composite: 2.95, zScores: { pts: 0.484, reb: -0.048, ast: -0.268, stl: 0.242, blk: 1.219, tpm: 0.169, fgImpact: 0.47, ftImpact: 0.514, to: 0.169 } },
          { name: "Jaxson Thompson", min: 24, pts: 10, reb: 7, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: 1.36, zScores: { pts: 0.484, reb: 1.25, ast: 1.556, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: -1.557, ftImpact: 0.529, to: 0.169 } },
          { name: "Carmelo Adkins", min: 29, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -1.99, zScores: { pts: -0.325, reb: 1.25, ast: 0.188, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.764, ftImpact: -0.56, to: 0.169 } },
          { name: "Zalan Flasar", min: 11, pts: 6, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 4, fta: 6, composite: 0.85, zScores: { pts: -0.163, reb: 0.926, ast: -0.268, stl: -0.735, blk: 1.219, tpm: -0.71, fgImpact: 0.44, ftImpact: -0.031, to: 0.169 } },
          { name: "Alexander Leeth", min: 19, pts: 2, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.811, reb: 0.601, ast: -0.268, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0.44, ftImpact: 0, to: 0.169 } },
          { name: "Jarne Elouna Eyenga", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.94, zScores: { pts: -0.487, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0.029, ftImpact: 1.09, to: 0.803 } },
          { name: "Rohan Amin", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.803 } },
          { name: "Kaiden Myers", min: 17, pts: 9, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: 2.48, zScores: { pts: 0.322, reb: 0.277, ast: -0.724, stl: -0.735, blk: 2.945, tpm: 0.169, fgImpact: 0.528, ftImpact: -1.105, to: 0.803 } },
          { name: "Bodey Howell", min: 17, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -3.18, zScores: { pts: -0.001, reb: -0.696, ast: -0.724, stl: -0.735, blk: -0.507, tpm: 1.049, fgImpact: -1.175, ftImpact: -0.56, to: 0.169 } },
          { name: "Cole Andrews-Heitz", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.07, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.411, ftImpact: 0, to: 0.169 } },
          { name: "Cam Carroll", min: 10, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -0.649, reb: -0.696, ast: -0.268, stl: 0.242, blk: -0.507, tpm: 0.169, fgImpact: -0.793, ftImpact: 0, to: -0.465 } }
        ]
      }
    },
      {
      id: "401911341",
      line: "Air Force Falcons 68 @ Austin Peay Governors 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AF", name: "Air Force Falcons", score: 68,
        players: [
          { name: "Lucas Hobin", min: 32, pts: 18, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 4.63, zScores: { pts: 1.778, reb: 0.601, ast: -0.268, stl: 0.242, blk: -0.507, tpm: 2.808, fgImpact: -0.647, ftImpact: 1.09, to: -0.465 } },
          { name: "Brendan Martin", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: -0.822, ftImpact: 0, to: 0.803 } },
          { name: "Caleb Walker", min: 38, pts: 14, reb: 6, ast: 1, stl: 3, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 11, ftm: 4, fta: 6, composite: 0.74, zScores: { pts: 1.131, reb: 0.926, ast: -0.268, stl: 2.195, blk: -0.507, tpm: -0.71, fgImpact: -0.265, ftImpact: -0.031, to: -1.733 } },
          { name: "Grant Best", min: 26, pts: 5, reb: 10, ast: 7, stl: 4, blk: 0, to: 6, tpm: 0, fgm: 1, fga: 5, ftm: 3, fta: 3, composite: 3.75, zScores: { pts: -0.325, reb: 2.223, ast: 2.468, stl: 3.171, blk: -0.507, tpm: -0.71, fgImpact: -1.204, ftImpact: 1.634, to: -3.001 } },
          { name: "Kam Sanders", min: 34, pts: 18, reb: 6, ast: 1, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 15, ftm: 5, fta: 8, composite: 0.5, zScores: { pts: 1.778, reb: 0.926, ast: -0.268, stl: 0.242, blk: -0.507, tpm: 1.928, fgImpact: -1.909, ftImpact: -0.591, to: -1.099 } },
          { name: "Josh Gatete", min: 17, pts: 4, reb: 0, ast: 1, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 1.15, zScores: { pts: -0.487, reb: -1.021, ast: -0.268, stl: 1.218, blk: 2.945, tpm: 0.169, fgImpact: -0.382, ftImpact: -0.56, to: -0.465 } },
          { name: "Ethan Greenberg", min: 16, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.96, zScores: { pts: -0.163, reb: -0.372, ast: -0.268, stl: -0.735, blk: -0.507, tpm: 1.049, fgImpact: -0.764, ftImpact: 0, to: 0.803 } },
          { name: "Justin Hinds", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.134, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0, ftImpact: 0, to: 0.169 } },
          { name: "Elliott Taite", min: 21, pts: 0, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -3.49, zScores: { pts: -1.134, reb: 0.601, ast: 0.188, stl: 0.242, blk: -0.507, tpm: -0.71, fgImpact: -1.233, ftImpact: -1.105, to: 0.169 } },
          { name: "A.J. Patterson", min: 12, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.649, reb: -0.696, ast: 0.188, stl: -0.735, blk: -0.507, tpm: 0.169, fgImpact: 0.44, ftImpact: 0, to: 0.169 } }
        ]
      },
      home: {
        abbr: "APSU", name: "Austin Peay Governors", score: 76,
        players: [

        ]
      }
    },
      {
      id: "401918060",
      line: "SE Louisiana Lions 62 @ California Golden Bears 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SELA", name: "SE Louisiana Lions", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Cal", name: "California Golden Bears", score: 77,
        players: [
          { name: "Jake Wilkins", min: 21, pts: 7, reb: 6, ast: 0, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 3.4, zScores: { pts: -0.001, reb: 0.926, ast: -0.724, stl: 0.242, blk: 2.945, tpm: 0.169, fgImpact: -0.323, ftImpact: 0, to: 0.169 } },
          { name: "Sammie Yeanay", min: 27, pts: 14, reb: 8, ast: 2, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 6, zScores: { pts: 1.131, reb: 1.574, ast: 0.188, stl: -0.735, blk: 1.219, tpm: 1.049, fgImpact: 1.409, ftImpact: 0, to: 0.169 } },
          { name: "Lee Dort", min: 27, pts: 11, reb: 13, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 6.42, zScores: { pts: 0.646, reb: 3.197, ast: -0.724, stl: 0.242, blk: 1.219, tpm: -0.71, fgImpact: 0.117, ftImpact: 1.634, to: 0.803 } },
          { name: "Nojus Indrusaitis", min: 32, pts: 11, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -1.01, zScores: { pts: 0.646, reb: -0.372, ast: 0.644, stl: -0.735, blk: -0.507, tpm: 1.049, fgImpact: -0.705, ftImpact: -0.56, to: -0.465 } },
          { name: "Jordan Ross", min: 21, pts: 2, reb: 1, ast: 6, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 4, composite: -1.91, zScores: { pts: -0.811, reb: -0.696, ast: 2.012, stl: -0.735, blk: 1.219, tpm: -0.71, fgImpact: -1.233, ftImpact: -1.121, to: 0.169 } },
          { name: "Dominykas Daubaris", min: 19, pts: 4, reb: 1, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.71, zScores: { pts: -0.487, reb: -0.696, ast: -0.268, stl: 0.242, blk: 2.945, tpm: -0.71, fgImpact: 0.881, ftImpact: 0, to: 0.803 } },
          { name: "Michael Cooper", min: 24, pts: 19, reb: 0, ast: 3, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 8, fga: 19, ftm: 0, fta: 0, composite: 6.07, zScores: { pts: 1.94, reb: -1.021, ast: 0.644, stl: 2.195, blk: 1.219, tpm: 1.928, fgImpact: -0.999, ftImpact: 0, to: 0.169 } },
          { name: "Semetri Carr", min: 21, pts: 6, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.5, zScores: { pts: -0.163, reb: 0.277, ast: -0.268, stl: 1.218, blk: -0.507, tpm: 0.169, fgImpact: 0.059, ftImpact: 0.545, to: 0.169 } },
          { name: "Jovani Ruff", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.97, zScores: { pts: -0.649, reb: -1.021, ast: -0.724, stl: -0.735, blk: -0.507, tpm: -0.71, fgImpact: 0.029, ftImpact: 0.545, to: 0.803 } }
        ]
      }
    }
    ]
  },
    "2026-12-11": {
    games: [
      {
      id: "401906856",
      line: "Tennessee Volunteers 63 @ Purdue Boilermakers 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 63,
        players: [
          { name: "DeWayne Brown II", min: 30, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.215, reb: -0.005, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.38, ftImpact: 0, to: -0.856 } },
          { name: "Miles Rubin", min: 18, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.2, zScores: { pts: -0.215, reb: -0.356, ast: -0.782, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: 0.384, ftImpact: 0.816, to: 0.813 } },
          { name: "Jalen Haralson", min: 17, pts: 4, reb: 5, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.475, reb: 0.697, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.384, ftImpact: 0, to: -1.69 } },
          { name: "Juke Harris", min: 33, pts: 19, reb: 2, ast: 1, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 8, fga: 11, ftm: 0, fta: 2, composite: 2.55, zScores: { pts: 1.476, reb: -0.356, ast: -0.26, stl: 0.446, blk: 1.027, tpm: 1.471, fgImpact: 1.93, ftImpact: -2.329, to: -0.856 } },
          { name: "Terrence Hill Jr.", min: 25, pts: 10, reb: 0, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.45, zScores: { pts: 0.306, reb: -1.058, ast: 1.828, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.022, ftImpact: 0, to: -0.021 } },
          { name: "Braedan Lue", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Jalen Washington", min: 22, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: 0.046, reb: -0.005, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 1.161, ftImpact: 0, to: -0.021 } },
          { name: "Troy Henderson", min: 6, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.605, reb: -0.707, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.004, ftImpact: 0, to: -0.021 } },
          { name: "Manny Green", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Dai Dai Ames", min: 19, pts: 3, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.605, reb: -0.707, ast: 1.306, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.79, ftImpact: 0, to: -0.856 } },
          { name: "Tyler Lundblade", min: 14, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.55, zScores: { pts: -0.475, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.79, ftImpact: -0.757, to: -0.021 } }
        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 90,
        players: [
          { name: "Caden Pierce", min: 27, pts: 3, reb: 9, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: 3.25, zScores: { pts: -0.605, reb: 2.101, ast: 2.35, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.397, ftImpact: 0.408, to: -0.021 } },
          { name: "Daniel Jacobsen", min: 31, pts: 17, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 7, fta: 7, composite: 4.09, zScores: { pts: 1.216, reb: -0.005, ast: 1.828, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.764, ftImpact: 2.855, to: -0.856 } },
          { name: "Luke Ertel", min: 32, pts: 19, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 7, fta: 9, composite: 6.45, zScores: { pts: 1.476, reb: -0.356, ast: 1.828, stl: 0.446, blk: -0.429, tpm: 2.163, fgImpact: -0.017, ftImpact: 0.526, to: 0.813 } },
          { name: "C.J. Cox", min: 18, pts: 3, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -0.605, reb: 0.697, ast: 0.784, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.79, ftImpact: 0, to: 0.813 } },
          { name: "Antione West Jr", min: 28, pts: 10, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 5, fta: 6, composite: -1.11, zScores: { pts: 0.306, reb: -1.058, ast: 0.262, stl: 0.446, blk: -0.429, tpm: 0.088, fgImpact: -1.581, ftImpact: 0.875, to: -0.021 } },
          { name: "Enzo Shahrvin", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.995, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Raleigh Burgess", min: 9, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.397, ftImpact: 0, to: 0.813 } },
          { name: "Omer Mayer", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -0.605, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.397, ftImpact: 0, to: -1.69 } },
          { name: "Jacob Webber", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Jack Benter", min: 30, pts: 28, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 8, fgm: 10, fga: 12, ftm: 0, fta: 0, composite: 8.62, zScores: { pts: 2.646, reb: -0.356, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 4.929, fgImpact: 3.1, ftImpact: 0, to: -0.856 } },
          { name: "Gicarri Harris", min: 13, pts: 5, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -0.46, zScores: { pts: -0.345, reb: -0.707, ast: -0.782, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: 0.777, ftImpact: -0.757, to: 0.813 } }
        ]
      }
    },
      {
      id: "401927372",
      line: "Brescia Bearcats 62 @ Evansville Purple Aces 105 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BRES", name: "Brescia Bearcats", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 105,
        players: [
          { name: "Gustav Winther", min: 18, pts: 8, reb: 9, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 7, composite: 1.85, zScores: { pts: 0.046, reb: 2.101, ast: -0.782, stl: 0.446, blk: 2.483, tpm: -0.604, fgImpact: -0.795, ftImpact: -1.863, to: 0.813 } },
          { name: "Aaron Gutman", min: 16, pts: 7, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 0.01, zScores: { pts: -0.084, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.384, ftImpact: 1.224, to: 0.813 } },
          { name: "Bryce Quinet", min: 27, pts: 12, reb: 3, ast: 8, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 3, composite: 2.43, zScores: { pts: 0.566, reb: -0.005, ast: 3.394, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: -0.022, ftImpact: -0.349, to: -1.69 } },
          { name: "Max Langenfeld", min: 28, pts: 15, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 6.6, zScores: { pts: 0.956, reb: -0.356, ast: 1.306, stl: 2.7, blk: -0.429, tpm: 2.854, fgImpact: -0.415, ftImpact: 0, to: -0.021 } },
          { name: "Makuei Riek", min: 17, pts: 9, reb: 2, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 5, fta: 5, composite: 3.3, zScores: { pts: 0.176, reb: -0.356, ast: 0.262, stl: 1.573, blk: 1.027, tpm: -0.604, fgImpact: -0.795, ftImpact: 2.039, to: -0.021 } },
          { name: "Bryce Renn", min: 9, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.44, zScores: { pts: -0.475, reb: 0.346, ast: 0.262, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.389, ftImpact: 0.816, to: 0.813 } },
          { name: "Jake Genschaw", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Yannick Pinas", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -5.94, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.004, ftImpact: -2.329, to: -0.021 } },
          { name: "David Nejezchleb", min: 8, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.345, reb: 0.697, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.402, ftImpact: 0, to: -0.021 } },
          { name: "James Dyson-Merwe", min: 13, pts: 10, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 6, fta: 7, composite: 0.84, zScores: { pts: 0.306, reb: 0.697, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 0.777, ftImpact: 1.282, to: -0.856 } },
          { name: "Caden Symons", min: 24, pts: 25, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 4, fgm: 10, fga: 12, ftm: 1, fta: 2, composite: 8.46, zScores: { pts: 2.256, reb: -0.005, ast: -0.26, stl: 1.573, blk: -0.429, tpm: 2.163, fgImpact: 3.1, ftImpact: -0.757, to: 0.813 } },
          { name: "Junior Kemm", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.93, zScores: { pts: -0.735, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.786, ftImpact: 0.816, to: -0.021 } },
          { name: "Luke Ellspermann", min: 19, pts: 4, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.55, zScores: { pts: -0.475, reb: 1.75, ast: 0.262, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -1.188, ftImpact: 0, to: 0.813 } },
          { name: "Rafayel Masumyan", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.389, ftImpact: 0, to: 0.813 } }
        ]
      }
    },
      {
      id: "401926231",
      line: "Denver Pioneers 81 @ UTSA Roadrunners 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 81,
        players: [
          { name: "Oskar Stumer", min: 34, pts: 4, reb: 8, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.55, zScores: { pts: -0.475, reb: 1.75, ast: 1.306, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.402, ftImpact: -2.329, to: -1.69 } },
          { name: "Harry Bates", min: 33, pts: 19, reb: 9, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 5, fta: 7, composite: 8.08, zScores: { pts: 1.476, reb: 2.101, ast: 0.784, stl: 0.446, blk: 1.027, tpm: -0.604, fgImpact: 2.327, ftImpact: -0.29, to: 0.813 } },
          { name: "Shaun Wysocki", min: 40, pts: 20, reb: 12, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 9.03, zScores: { pts: 1.606, reb: 3.154, ast: 0.784, stl: 0.446, blk: -0.429, tpm: 0.779, fgImpact: 2.712, ftImpact: 0, to: -0.021 } },
          { name: "Carson Johnson", min: 40, pts: 34, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 11, fga: 16, ftm: 7, fta: 7, composite: 9.87, zScores: { pts: 3.427, reb: -0.707, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 2.854, fgImpact: 2.31, ftImpact: 2.855, to: -0.021 } },
          { name: "Kam Martin", min: 31, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -7.24, zScores: { pts: -0.995, reb: -0.356, ast: 0.262, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -2.751, ftImpact: 0, to: -1.69 } },
          { name: "Charlie Dimmock", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.995, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Spencer Mahoney", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.004, ftImpact: 0, to: 0.813 } },
          { name: "Baba Mbengue", min: 3, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.735, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.389, ftImpact: 0, to: -0.021 } },
          { name: "Logan Threatt", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.995, reb: -1.058, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } }
        ]
      },
      home: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 73,
        players: [
          { name: "Jayson Peterson", min: 25, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.93, zScores: { pts: 0.046, reb: -0.005, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 0.773, ftImpact: 0.816, to: 0.813 } },
          { name: "JJ Kelly", min: 29, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.345, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -1.581, ftImpact: 0, to: 0.813 } },
          { name: "KJ Tenner", min: 39, pts: 16, reb: 4, ast: 10, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 18, ftm: 3, fta: 6, composite: 2.75, zScores: { pts: 1.086, reb: 0.346, ast: 4.437, stl: 0.446, blk: 1.027, tpm: 0.088, fgImpact: -2.384, ftImpact: -2.27, to: -0.021 } },
          { name: "Shey Eberwein", min: 14, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.345, reb: -0.707, ast: -0.782, stl: -0.681, blk: 1.027, tpm: 0.088, fgImpact: -0.402, ftImpact: 0, to: -0.021 } },
          { name: "Isaiah Watts", min: 29, pts: 16, reb: 3, ast: 0, stl: 5, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 13, ftm: 2, fta: 2, composite: 7.42, zScores: { pts: 1.086, reb: -0.005, ast: -0.782, stl: 4.954, blk: -0.429, tpm: 2.163, fgImpact: -1.201, ftImpact: 0.816, to: 0.813 } },
          { name: "Mike Broxton Jr.", min: 15, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.995, reb: -1.058, ast: 0.262, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: -0.021 } },
          { name: "Naz Price", min: 29, pts: 6, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: -0.215, reb: -0.005, ast: -0.26, stl: 0.446, blk: 1.027, tpm: 0.779, fgImpact: 0.384, ftImpact: 0, to: 0.813 } },
          { name: "Preston Turner", min: 5, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -0.345, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 0.384, ftImpact: 0, to: 0.813 } },
          { name: "Isaiah Coleman", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.605, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 0.389, ftImpact: 0, to: 0.813 } },
          { name: "Demari Williams", min: 12, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 1.05, zScores: { pts: 0.176, reb: -0.005, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.779, fgImpact: 0.773, ftImpact: 0.408, to: 0.813 } }
        ]
      }
    },
      {
      id: "401918963",
      line: "UNC Greensboro Spartans 49 @ NC State Wolfpack 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCG", name: "UNC Greensboro Spartans", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 80,
        players: [
          { name: "Zymicah Wilkins", min: 17, pts: 10, reb: 8, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 0.09, zScores: { pts: 0.306, reb: 1.75, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.375, ftImpact: -0.349, to: -0.021 } },
          { name: "Ven-Allen Lubin", min: 27, pts: 13, reb: 7, ast: 0, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 3.07, zScores: { pts: 0.696, reb: 1.399, ast: -0.782, stl: -0.681, blk: 3.939, tpm: -0.604, fgImpact: 1.546, ftImpact: -0.757, to: -1.69 } },
          { name: "Preston Edmead", min: 31, pts: 10, reb: 4, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 3, fta: 5, composite: 1.59, zScores: { pts: 0.306, reb: 0.346, ast: 1.306, stl: 0.446, blk: 1.027, tpm: 0.088, fgImpact: -0.799, ftImpact: -1.106, to: -0.021 } },
          { name: "Paul McNeil Jr.", min: 32, pts: 22, reb: 4, ast: 4, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 13, ftm: 3, fta: 3, composite: 8.79, zScores: { pts: 1.866, reb: 0.346, ast: 1.306, stl: 0.446, blk: -0.429, tpm: 2.854, fgImpact: 0.362, ftImpact: 1.224, to: 0.813 } },
          { name: "R.J. Keene II", min: 26, pts: 0, reb: 11, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 1.82, zScores: { pts: -0.995, reb: 2.803, ast: 1.306, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Shah Hall", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Robert Jurkovic", min: 20, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 0.49, zScores: { pts: 0.306, reb: -0.005, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 0.768, ftImpact: 0.408, to: 0.813 } },
          { name: "Eemeli Yalaho", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Darius Adams", min: 12, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 1, fta: 3, composite: -3.3, zScores: { pts: 0.046, reb: -1.058, ast: -0.782, stl: 0.446, blk: -0.429, tpm: 0.088, fgImpact: 1.166, ftImpact: -1.921, to: -0.856 } },
          { name: "Kingston Whitty", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Christian Hammond", min: 23, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -3.91, zScores: { pts: -0.084, reb: 0.346, ast: 0.784, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.799, ftImpact: -0.757, to: -1.69 } }
        ]
      }
    },
      {
      id: "401912236",
      line: "Army Black Knights 82 @ Columbia Lions 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ARMY", name: "Army Black Knights", score: 82,
        players: [

        ]
      },
      home: {
        abbr: "Colum", name: "Columbia Lions", score: 88,
        players: [
          { name: "Connor Igoe", min: 32, pts: 17, reb: 15, ast: 6, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 18, ftm: 3, fta: 5, composite: 5.37, zScores: { pts: 1.216, reb: 4.207, ast: 2.35, stl: 1.573, blk: 1.027, tpm: -0.604, fgImpact: -1.603, ftImpact: -1.106, to: -1.69 } },
          { name: "Douglas Langford", min: 27, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 1, composite: 1.09, zScores: { pts: 0.306, reb: 0.697, ast: 0.262, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 0.764, ftImpact: -1.165, to: 0.813 } },
          { name: "Josh Pratt", min: 20, pts: 9, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: 0.176, reb: -0.707, ast: -0.782, stl: -0.681, blk: 1.027, tpm: 0.088, fgImpact: 0.768, ftImpact: 0, to: -0.021 } },
          { name: "Gerard O'Keefe", min: 26, pts: 11, reb: 0, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: -1.75, zScores: { pts: 0.436, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 1.554, ftImpact: 0.816, to: -1.69 } },
          { name: "Josiah Cunningham", min: 25, pts: 13, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 1.07, zScores: { pts: 0.696, reb: -0.005, ast: 0.784, stl: -0.681, blk: -0.429, tpm: 1.471, fgImpact: 0.768, ftImpact: -1.514, to: -0.021 } },
          { name: "Nigel Clarkson", min: 19, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.215, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.779, fgImpact: -0.009, ftImpact: 0, to: 0.813 } },
          { name: "Richard Nweke", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: -0.021 } },
          { name: "Trae Nunn", min: 16, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.47, zScores: { pts: -0.215, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.009, ftImpact: 0.408, to: -0.021 } },
          { name: "Gabe Hornberger", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.995, reb: -1.058, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Hampton Sanders", min: 26, pts: 16, reb: 4, ast: 9, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 4, ftm: 5, fta: 6, composite: 8.12, zScores: { pts: 1.086, reb: 0.346, ast: 3.916, stl: -0.681, blk: -0.429, tpm: 1.471, fgImpact: 1.554, ftImpact: 0.875, to: -0.021 } }
        ]
      }
    },
      {
      id: "401927355",
      line: "North Carolina Central Eagles 67 @ Drake Bulldogs 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCCU", name: "North Carolina Central Eagles", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Drake", name: "Drake Bulldogs", score: 85,
        players: [
          { name: "Gabe Oldham", min: 26, pts: 12, reb: 7, ast: 4, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 4, composite: 8.47, zScores: { pts: 0.566, reb: 1.399, ast: 1.306, stl: -0.681, blk: 2.483, tpm: -0.604, fgImpact: 1.554, ftImpact: 1.631, to: 0.813 } },
          { name: "Jon Carroll", min: 30, pts: 19, reb: 7, ast: 0, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 8, fga: 11, ftm: 3, fta: 5, composite: 2.89, zScores: { pts: 1.476, reb: 1.399, ast: -0.782, stl: 2.7, blk: -0.429, tpm: -0.604, fgImpact: 1.93, ftImpact: -1.106, to: -1.69 } },
          { name: "Dre Kindell", min: 27, pts: 9, reb: 4, ast: 3, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: -0.45, zScores: { pts: 0.176, reb: 0.346, ast: 0.784, stl: 1.573, blk: 1.027, tpm: -0.604, fgImpact: -0.803, ftImpact: 0.408, to: -3.359 } },
          { name: "Owen Larson", min: 30, pts: 8, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: 0.046, reb: -0.707, ast: 1.306, stl: 0.446, blk: -0.429, tpm: 0.779, fgImpact: -0.799, ftImpact: 0, to: -0.856 } },
          { name: "Eli Shetlar", min: 25, pts: 21, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 6, fgm: 7, fga: 12, ftm: 1, fta: 1, composite: 7.59, zScores: { pts: 1.736, reb: -0.356, ast: -0.782, stl: 0.446, blk: 1.027, tpm: 3.546, fgImpact: 0.755, ftImpact: 0.408, to: 0.813 } },
          { name: "Justin Burns", min: 8, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.475, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.384, ftImpact: 0, to: 0.813 } },
          { name: "Griffen Goodbary", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.41, zScores: { pts: -0.475, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.397, ftImpact: 0.816, to: -0.021 } },
          { name: "Mason Matulis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Bryson Bahl", min: 11, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.605, reb: -0.356, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 0.088, fgImpact: -0.397, ftImpact: 0, to: 0.813 } },
          { name: "LJ Rush", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Dothan Ijadimbola", min: 2, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.96, zScores: { pts: -0.735, reb: -1.058, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.004, ftImpact: 0, to: 0.813 } },
          { name: "Andrew Alia", min: 24, pts: 3, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: -0.605, reb: 0.697, ast: 0.784, stl: 1.573, blk: -0.429, tpm: 0.088, fgImpact: -0.004, ftImpact: 0, to: 0.813 } }
        ]
      }
    },
      {
      id: "401924923",
      line: "Wyoming Cowboys 84 @ Colorado State Rams 88 (Final/2OT)",
      completed: true,
      statusText: "Final/2OT",
      away: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 84,
        players: [
          { name: "Gavin Gores", min: 14, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -5.31, zScores: { pts: -0.735, reb: -0.005, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -1.179, ftImpact: 0.816, to: -3.359 } },
          { name: "Renars Sondors", min: 31, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.605, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -1.183, ftImpact: 0, to: -0.856 } },
          { name: "Nasir Meyer", min: 44, pts: 29, reb: 5, ast: 4, stl: 3, blk: 1, to: 0, tpm: 3, fgm: 11, fga: 21, ftm: 4, fta: 5, composite: 11.6, zScores: { pts: 2.776, reb: 0.697, ast: 1.306, stl: 2.7, blk: 1.027, tpm: 1.471, fgImpact: 0.345, ftImpact: 0.467, to: 0.813 } },
          { name: "Uriyah Rojas", min: 38, pts: 10, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: 0.306, reb: 0.697, ast: 1.306, stl: 0.446, blk: -0.429, tpm: 0.779, fgImpact: -1.196, ftImpact: 0, to: -0.856 } },
          { name: "Khaden Bennett", min: 44, pts: 29, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 11, fga: 19, ftm: 2, fta: 5, composite: 5.22, zScores: { pts: 2.776, reb: 1.399, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 2.854, fgImpact: 1.131, ftImpact: -2.678, to: -0.021 } },
          { name: "Neil Summers", min: 22, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.97, zScores: { pts: -0.605, reb: -0.005, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0.389, ftImpact: -0.757, to: -0.021 } },
          { name: "Mike Mora", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.995, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Madden Smiley", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Canin Jefferson", min: 3, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: -0.605, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 0.389, ftImpact: 0, to: 0.813 } },
          { name: "Parker Gerrits", min: 36, pts: 5, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: -0.345, reb: -0.707, ast: 0.784, stl: -0.681, blk: 1.027, tpm: 0.088, fgImpact: -0.402, ftImpact: 0, to: -0.021 } }
        ]
      },
      home: {
        abbr: "ColSt", name: "Colorado State Rams", score: 88,
        players: [
          { name: "Kyle Jorgensen", min: 39, pts: 18, reb: 11, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 4, fta: 6, composite: 4.64, zScores: { pts: 1.346, reb: 2.803, ast: 0.784, stl: -0.681, blk: -0.429, tpm: 0.779, fgImpact: 0.76, ftImpact: -0.698, to: -0.021 } },
          { name: "Carey Booth", min: 37, pts: 16, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 4, composite: 1.13, zScores: { pts: 1.086, reb: 0.346, ast: -0.782, stl: 0.446, blk: 1.027, tpm: -0.604, fgImpact: 1.148, ftImpact: -1.514, to: -0.021 } },
          { name: "Jojo McIver", min: 43, pts: 15, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 7, fta: 8, composite: 2.76, zScores: { pts: 0.956, reb: 0.346, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 0.779, fgImpact: -1.585, ftImpact: 1.69, to: 0.813 } },
          { name: "Josh Pascarelli", min: 41, pts: 17, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 0.99, zScores: { pts: 1.216, reb: 0.697, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 0.779, fgImpact: 0.755, ftImpact: -0.757, to: -0.856 } },
          { name: "Jase Butler", min: 34, pts: 13, reb: 5, ast: 6, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 5, fta: 9, composite: 2.98, zScores: { pts: 0.696, reb: 0.697, ast: 2.35, stl: 2.7, blk: 1.027, tpm: -0.604, fgImpact: -0.41, ftImpact: -2.619, to: -0.856 } },
          { name: "Eric Fiedler", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Rashaan Mbemba", min: 17, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: -0.021 } },
          { name: "Amondo Miller Jr.", min: 14, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -0.7, zScores: { pts: -0.735, reb: -0.356, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0.816, to: 0.813 } },
          { name: "Pops Dunson", min: 16, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.12, zScores: { pts: -0.605, reb: -0.707, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -1.183, ftImpact: -0.757, to: -0.021 } },
          { name: "Justin Menard", min: 5, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 4, fta: 4, composite: -1.58, zScores: { pts: -0.475, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 1.631, to: 0.813 } }
        ]
      }
    },
      {
      id: "401911402",
      line: "Grand Canyon Lopes 84 @ Memphis Tigers 78 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 84,
        players: [
          { name: "Blake Barkley", min: 19, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.605, reb: -0.707, ast: -0.782, stl: 0.446, blk: 1.027, tpm: 0.088, fgImpact: -1.969, ftImpact: 0, to: 0.813 } },
          { name: "Efe Demirel", min: 37, pts: 23, reb: 13, ast: 0, stl: 2, blk: 4, to: 0, tpm: 0, fgm: 9, fga: 12, ftm: 5, fta: 6, composite: 15.09, zScores: { pts: 1.996, reb: 3.505, ast: -0.782, stl: 1.573, blk: 5.395, tpm: -0.604, fgImpact: 2.319, ftImpact: 0.875, to: 0.813 } },
          { name: "Jaden Henley", min: 39, pts: 25, reb: 8, ast: 2, stl: 3, blk: 1, to: 4, tpm: 2, fgm: 7, fga: 11, ftm: 9, fta: 11, composite: 8.74, zScores: { pts: 2.256, reb: 1.75, ast: 0.262, stl: 2.7, blk: 1.027, tpm: 0.779, fgImpact: 1.148, ftImpact: 1.341, to: -2.525 } },
          { name: "Tre Holloman", min: 38, pts: 13, reb: 3, ast: 4, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 10, ftm: 6, fta: 6, composite: 3.02, zScores: { pts: 0.696, reb: -0.005, ast: 1.306, stl: 1.573, blk: 1.027, tpm: 0.088, fgImpact: -1.585, ftImpact: 2.447, to: -2.525 } },
          { name: "Dylan Darling", min: 31, pts: 4, reb: 8, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -0.99, zScores: { pts: -0.475, reb: 1.75, ast: 0.784, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: -0.402, ftImpact: -2.329, to: -0.856 } },
          { name: "Amarion Dickerson", min: 26, pts: 8, reb: 4, ast: 1, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 2.18, zScores: { pts: 0.046, reb: 0.346, ast: -0.26, stl: -0.681, blk: 5.395, tpm: -0.604, fgImpact: -1.192, ftImpact: 0.816, to: -1.69 } },
          { name: "Tyler Behrend", min: 8, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.605, reb: -0.707, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.397, ftImpact: 0, to: 0.813 } },
          { name: "Jaden Zimmerman", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -0.735, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.397, ftImpact: 0, to: -0.021 } },
          { name: "Caleb Shaw", min: 20, pts: 3, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -0.91, zScores: { pts: -0.605, reb: 0.697, ast: -0.782, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 0, ftImpact: 0.059, to: -0.021 } }
        ]
      },
      home: {
        abbr: "Mem", name: "Memphis Tigers", score: 78,
        players: [
          { name: "Tylik Weeks", min: 28, pts: 22, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 13, ftm: 8, fta: 8, composite: 4.07, zScores: { pts: 1.866, reb: -0.005, ast: 0.262, stl: 0.446, blk: -0.429, tpm: 0.779, fgImpact: -0.419, ftImpact: 3.263, to: -1.69 } },
          { name: "Rihards Vavers", min: 28, pts: 9, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: 0.176, reb: 0.697, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 1.471, fgImpact: -0.406, ftImpact: 0, to: -0.856 } },
          { name: "Corneilous Williams", min: 28, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.475, reb: 0.697, ast: -0.782, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 0.384, ftImpact: 0, to: -0.021 } },
          { name: "Luke Almodovar", min: 41, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 15, ftm: 2, fta: 3, composite: -2.78, zScores: { pts: 0.566, reb: 0.697, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -1.987, ftImpact: -0.349, to: -0.856 } },
          { name: "Jayden Reid", min: 43, pts: 25, reb: 11, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 20, ftm: 11, fta: 13, composite: 3.86, zScores: { pts: 2.256, reb: 2.803, ast: 1.306, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -2.389, ftImpact: 2.157, to: -1.69 } },
          { name: "William Whorton", min: 10, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -3.54, zScores: { pts: -0.995, reb: -0.005, ast: -0.782, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: -0.786, ftImpact: -2.329, to: 0.813 } },
          { name: "Jerry Deng", min: 6, pts: 3, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: -0.605, reb: -0.707, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 0.088, fgImpact: -0.79, ftImpact: 0, to: 0.813 } },
          { name: "Cello Jackson Jr.", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Julius Thedford", min: 13, pts: 1, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -3.36, zScores: { pts: -0.865, reb: -0.005, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -1.179, ftImpact: -0.757, to: 0.813 } },
          { name: "Josh Holloway", min: 22, pts: 2, reb: 2, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -1.47, zScores: { pts: -0.735, reb: -0.356, ast: 0.262, stl: 2.7, blk: -0.429, tpm: -0.604, fgImpact: -0.79, ftImpact: -2.329, to: 0.813 } },
          { name: "Brandin Cummings", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } }
        ]
      }
    },
      {
      id: "401909803",
      line: "Wichita State Shockers 69 @ Kansas State Wildcats 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 69,
        players: [
          { name: "Dillon Battie", min: 30, pts: 9, reb: 8, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 4, composite: 1.36, zScores: { pts: 0.176, reb: 1.75, ast: 0.262, stl: 1.573, blk: 1.027, tpm: 0.088, fgImpact: -1.978, ftImpact: -1.514, to: -0.021 } },
          { name: "William Berg", min: 14, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.475, reb: 1.048, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.402, ftImpact: 0, to: 0.813 } },
          { name: "Kenyon Giles", min: 35, pts: 15, reb: 1, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: 0.956, reb: -0.707, ast: 0.262, stl: 1.573, blk: -0.429, tpm: 1.471, fgImpact: -0.419, ftImpact: 0, to: -0.856 } },
          { name: "Bryce Heard", min: 15, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -3.08, zScores: { pts: -0.084, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.795, ftImpact: 0.816, to: -0.856 } },
          { name: "Jahari Long", min: 34, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 1.76, zScores: { pts: 0.826, reb: -0.005, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.779, fgImpact: 1.546, ftImpact: 0, to: -0.021 } },
          { name: "Emmanuel Okorafor", min: 15, pts: 2, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.735, reb: 0.697, ast: -0.782, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: -0.397, ftImpact: 0, to: -0.021 } },
          { name: "Cyr Malonga", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } },
          { name: "Jordan Frison", min: 24, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -3.99, zScores: { pts: -0.084, reb: -0.356, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -1.581, ftImpact: -0.349, to: -0.856 } },
          { name: "TJ Williams", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -1.183, ftImpact: 0, to: 0.813 } },
          { name: "Michael Gray Jr.", min: 22, pts: 9, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.98, zScores: { pts: 0.176, reb: -0.005, ast: 0.784, stl: 1.573, blk: -0.429, tpm: 0.088, fgImpact: -0.017, ftImpact: 0, to: 0.813 } }
        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 75,
        players: [
          { name: "Timo Malovec", min: 28, pts: 21, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 16, ftm: 2, fta: 2, composite: 2.76, zScores: { pts: 1.736, reb: -0.356, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 1.471, fgImpact: -0.035, ftImpact: 0.816, to: -0.021 } },
          { name: "Brock Vice", min: 28, pts: 18, reb: 13, ast: 0, stl: 0, blk: 1, to: 6, tpm: 4, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 4.75, zScores: { pts: 1.346, reb: 3.505, ast: -0.782, stl: -0.681, blk: 1.027, tpm: 2.163, fgImpact: 1.546, ftImpact: 0.816, to: -4.194 } },
          { name: "Isaiah Abraham", min: 29, pts: 4, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 1, composite: -2.32, zScores: { pts: -0.475, reb: 1.048, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: -1.188, ftImpact: -1.165, to: -0.021 } },
          { name: "Brandon Rechsteiner", min: 33, pts: 19, reb: 4, ast: 7, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 9, fga: 17, ftm: 1, fta: 2, composite: 4.81, zScores: { pts: 1.476, reb: 0.346, ast: 2.872, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: 0.354, ftImpact: -0.757, to: -0.021 } },
          { name: "Jaden Schutt", min: 31, pts: 11, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 0.436, reb: 0.346, ast: -0.26, stl: -0.681, blk: 1.027, tpm: 1.471, fgImpact: 0.375, ftImpact: 0, to: 0.813 } },
          { name: "Pape N'Diaye", min: 10, pts: 2, reb: 0, ast: 0, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 3.47, zScores: { pts: -0.735, reb: -1.058, ast: -0.782, stl: 0.446, blk: 5.395, tpm: -0.604, fgImpact: -0.004, ftImpact: 0, to: 0.813 } },
          { name: "JT Rock", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.995, reb: -0.707, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: -0.786, ftImpact: 0, to: 0.813 } },
          { name: "Jaylen Alexander", min: 27, pts: 0, reb: 2, ast: 8, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.995, reb: -0.356, ast: 3.394, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: -1.69 } },
          { name: "Andrej Kostic", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Montana Wheeler", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -0.995, reb: -1.058, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: 0.813 } }
        ]
      }
    },
      {
      id: "401925016",
      line: "Lamar Cardinals 90 @ Oregon State Beavers 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAM", name: "Lamar Cardinals", score: 90,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 117,
        players: [
          { name: "DeShawn Gory", min: 28, pts: 31, reb: 7, ast: 2, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 12, fga: 18, ftm: 2, fta: 4, composite: 7.51, zScores: { pts: 3.037, reb: 1.399, ast: 0.262, stl: 0.446, blk: -0.429, tpm: 2.854, fgImpact: 2.305, ftImpact: -1.514, to: -0.856 } },
          { name: "Xavion Staton", min: 20, pts: 4, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: -0.475, reb: 1.048, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 0.384, ftImpact: 0, to: 0.813 } },
          { name: "Dennis Evans", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.995, reb: -0.707, ast: -0.26, stl: -0.681, blk: 2.483, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: -0.021 } },
          { name: "Josiah Lake II", min: 24, pts: 22, reb: 5, ast: 7, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 9, ftm: 4, fta: 4, composite: 11.16, zScores: { pts: 1.866, reb: 0.697, ast: 2.872, stl: 0.446, blk: -0.429, tpm: 2.163, fgImpact: 1.934, ftImpact: 1.631, to: -0.021 } },
          { name: "Daniel Freitag", min: 29, pts: 16, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 5, fta: 6, composite: 4.21, zScores: { pts: 1.086, reb: 0.697, ast: 1.828, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 0.764, ftImpact: 0.875, to: -0.021 } },
          { name: "Kahu Treacher", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.8, zScores: { pts: -0.865, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.786, ftImpact: -0.757, to: 0.813 } },
          { name: "Peteris Pinnis", min: 10, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -0.87, zScores: { pts: -0.735, reb: -0.005, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0.816, to: 0.813 } },
          { name: "Jackson Rasmussen", min: 13, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: -0.084, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: 1.166, ftImpact: 0, to: 0.813 } },
          { name: "Yabi Aklog", min: 3, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.66, zScores: { pts: -0.865, reb: -0.356, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: -0.757, to: 0.813 } },
          { name: "Jemai Lake", min: 19, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.475, reb: -0.005, ast: 0.784, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -1.581, ftImpact: 0, to: 0.813 } },
          { name: "Sean Blakely Drummond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Chris Johnson", min: 16, pts: 11, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: 0.436, reb: -0.356, ast: -0.782, stl: 0.446, blk: -0.429, tpm: 1.471, fgImpact: -0.803, ftImpact: 0, to: -0.856 } },
          { name: "Legend Smiley", min: 23, pts: 18, reb: 7, ast: 3, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 6.15, zScores: { pts: 1.346, reb: 1.399, ast: 0.784, stl: 2.7, blk: -0.429, tpm: 0.779, fgImpact: -1.205, ftImpact: 1.631, to: -0.856 } }
        ]
      }
    },
      {
      id: "401917566",
      line: "Prairie View A&M Panthers 66 @ San Diego Toreros 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "USD", name: "San Diego Toreros", score: 87,
        players: [
          { name: "Sekou Konneh", min: 21, pts: 11, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 1, composite: 3.3, zScores: { pts: 0.436, reb: 1.048, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 1.943, ftImpact: 0.408, to: -0.021 } },
          { name: "Jevon Hill", min: 21, pts: 12, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.53, zScores: { pts: 0.566, reb: -0.707, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 2.163, fgImpact: 0.768, ftImpact: 0, to: -0.021 } },
          { name: "Davion Hill", min: 21, pts: 14, reb: 1, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.32, zScores: { pts: 0.826, reb: -0.707, ast: 0.784, stl: 2.7, blk: -0.429, tpm: -0.604, fgImpact: 1.934, ftImpact: 0, to: 0.813 } },
          { name: "Marqui Worthy Jr.", min: 22, pts: 9, reb: 4, ast: 4, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 5, composite: -3.53, zScores: { pts: 0.176, reb: 0.346, ast: 1.306, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.013, ftImpact: -1.106, to: -2.525 } },
          { name: "Dusty Stromer", min: 31, pts: 21, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 5.25, zScores: { pts: 1.736, reb: -0.005, ast: 0.262, stl: -0.681, blk: -0.429, tpm: 2.854, fgImpact: 1.537, ftImpact: 0, to: -0.021 } },
          { name: "Brannon Martinsen", min: 14, pts: 3, reb: 2, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -4.05, zScores: { pts: -0.605, reb: -0.356, ast: -0.782, stl: 0.446, blk: 1.027, tpm: -0.604, fgImpact: -0.397, ftImpact: -1.921, to: -0.856 } },
          { name: "Antonio Munoz", min: 10, pts: 2, reb: 2, ast: 0, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.735, reb: -0.356, ast: -0.782, stl: 0.446, blk: 1.027, tpm: -0.604, fgImpact: 0.389, ftImpact: 0, to: -2.525 } },
          { name: "Terry McMorris", min: 13, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -2.17, zScores: { pts: 0.046, reb: 0.346, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 1.161, ftImpact: -2.329, to: -0.021 } },
          { name: "Jose Roberto Tanchyn", min: 17, pts: 4, reb: 4, ast: 3, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 4.24, zScores: { pts: -0.475, reb: 0.346, ast: 0.784, stl: 1.573, blk: 1.027, tpm: -0.604, fgImpact: 0.777, ftImpact: 0, to: 0.813 } },
          { name: "Braylon Roman", min: 7, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.13, zScores: { pts: -0.605, reb: -1.058, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.004, ftImpact: 0.408, to: -0.021 } },
          { name: "Chace Holley", min: 19, pts: 0, reb: 3, ast: 5, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -0.995, reb: -0.005, ast: 1.828, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: -1.69 } },
          { name: "Caleb Versher", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Boden Grant", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Nick Del Bosque", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } }
        ]
      }
    },
      {
      id: "401927391",
      line: "Northern Iowa Panthers 79 @ UC Irvine Anteaters 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 79,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 26, pts: 21, reb: 6, ast: 1, stl: 0, blk: 2, to: 3, tpm: 3, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 5.67, zScores: { pts: 1.736, reb: 1.048, ast: -0.26, stl: -0.681, blk: 2.483, tpm: 1.471, fgImpact: 0.751, ftImpact: 0.816, to: -1.69 } },
          { name: "Ian Smikle", min: 15, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.735, reb: -0.005, ast: 0.262, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.004, ftImpact: 0, to: 0.813 } },
          { name: "Geon Hutchins", min: 14, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.345, reb: -0.707, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 0.088, fgImpact: -0.009, ftImpact: 0, to: -0.856 } },
          { name: "Carson Vis", min: 32, pts: 6, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.63, zScores: { pts: -0.215, reb: -0.707, ast: -0.782, stl: 1.573, blk: -0.429, tpm: 0.779, fgImpact: -0.402, ftImpact: 0, to: 0.813 } },
          { name: "Greyson Uelmen", min: 32, pts: 26, reb: 3, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 13, ftm: 14, fta: 16, composite: 4.89, zScores: { pts: 2.386, reb: -0.005, ast: 1.828, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: -0.419, ftImpact: 3.381, to: -1.69 } },
          { name: "Will Gerdes", min: 17, pts: 4, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -1.41, zScores: { pts: -0.475, reb: -0.005, ast: -0.26, stl: -0.681, blk: 1.027, tpm: -0.604, fgImpact: 0.777, ftImpact: -1.165, to: -0.021 } },
          { name: "Jules Isebaert", min: 13, pts: 0, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.995, reb: 0.346, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: -0.021 } },
          { name: "Kyle Pock", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Jalen Wilson", min: 9, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: 1.573, blk: -0.429, tpm: -0.604, fgImpact: -1.179, ftImpact: 0, to: -0.021 } },
          { name: "Levi Valdo", min: 13, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -5.35, zScores: { pts: -0.605, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.786, ftImpact: 0.059, to: -1.69 } },
          { name: "Redek Born", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.995, reb: -0.707, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0, to: 0.813 } },
          { name: "Tate McCubbin", min: 24, pts: 12, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: 0.566, reb: -0.707, ast: -0.26, stl: 0.446, blk: -0.429, tpm: 2.163, fgImpact: 0.375, ftImpact: 0, to: 0.813 } }
        ]
      },
      home: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 89,
        players: [

        ]
      }
    },
      {
      id: "401925883",
      line: "Montana State Bobcats 60 @ San Diego State Aztecs 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MTST", name: "Montana State Bobcats", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 81,
        players: [
          { name: "Luka Skoric", min: 19, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -1.81, zScores: { pts: -0.475, reb: -0.005, ast: -0.782, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 0.384, ftImpact: -1.165, to: 0.813 } },
          { name: "Bear Cherry", min: 26, pts: 11, reb: 6, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 4.73, zScores: { pts: 0.436, reb: 1.048, ast: -0.26, stl: 0.446, blk: 2.483, tpm: -0.604, fgImpact: -0.017, ftImpact: 1.224, to: -0.021 } },
          { name: "Chance Gladden", min: 29, pts: 15, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 3.56, zScores: { pts: 0.956, reb: -0.707, ast: 0.262, stl: 0.446, blk: -0.429, tpm: 1.471, fgImpact: 0.764, ftImpact: 0.816, to: -0.021 } },
          { name: "Elzie Harrington", min: 29, pts: 13, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 4, fta: 4, composite: 1.53, zScores: { pts: 0.696, reb: 1.048, ast: 0.784, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -1.589, ftImpact: 1.631, to: -0.021 } },
          { name: "Latrell Davis", min: 24, pts: 17, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 8, ftm: 4, fta: 4, composite: 1.67, zScores: { pts: 1.216, reb: -0.356, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 1.471, fgImpact: 0.764, ftImpact: 1.631, to: -1.69 } },
          { name: "Luca Vincini", min: 14, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.73, zScores: { pts: -0.735, reb: 0.346, ast: -0.26, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: 0, ftImpact: 0.816, to: 0.813 } },
          { name: "Tae Simmons", min: 21, pts: 12, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 2, composite: 0.49, zScores: { pts: 0.566, reb: 0.346, ast: -0.26, stl: 0.446, blk: -0.429, tpm: -0.604, fgImpact: 1.939, ftImpact: -2.329, to: 0.813 } },
          { name: "David Torresani", min: 12, pts: 2, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.735, reb: -1.058, ast: 0.784, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.397, ftImpact: 0, to: -0.021 } },
          { name: "Zach White", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -0.995, reb: -1.058, ast: -0.782, stl: -0.681, blk: -0.429, tpm: -0.604, fgImpact: -0.393, ftImpact: 0, to: -0.021 } },
          { name: "Isaiah Sy", min: 20, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.48, zScores: { pts: -0.345, reb: 0.346, ast: -0.26, stl: -0.681, blk: -0.429, tpm: 0.088, fgImpact: -0.009, ftImpact: 0, to: 0.813 } }
        ]
      }
    }
    ]
  },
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
  }
  }
};
