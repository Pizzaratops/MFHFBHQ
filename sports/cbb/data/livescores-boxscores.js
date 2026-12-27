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
    "2026-12-20": {
    games: [
      {
      id: "401913533",
      line: "Illinois Fighting Illini 103 @ Missouri Tigers 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 103,
        players: [
          { name: "David Mirkovic", min: 26, pts: 6, reb: 5, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 2, composite: -2.42, zScores: { pts: -0.194, reb: 0.807, ast: 1.328, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -1.601, ftImpact: -2.236, to: 0.026 } },
          { name: "Tomislav Ivisic", min: 22, pts: 5, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.341, reb: -0.382, ast: 0.262, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: -0.78, ftImpact: 0, to: 0.897 } },
          { name: "Ethan Brown", min: 22, pts: 6, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -1.12, zScores: { pts: -0.194, reb: 0.807, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -1.643, ftImpact: -1.118, to: 0.026 } },
          { name: "Quentin Coleman", min: 24, pts: 17, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 7, fta: 8, composite: 4.37, zScores: { pts: 1.42, reb: 0.807, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 1.069, ftImpact: 1.884, to: -0.845 } },
          { name: "Andrej Stojakovic", min: 31, pts: 33, reb: 7, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 10, fga: 15, ftm: 11, fta: 16, composite: 7.97, zScores: { pts: 3.767, reb: 1.6, ast: 0.795, stl: -0.724, blk: 0.817, tpm: 0.859, fgImpact: 2.57, ftImpact: -0.873, to: -0.845 } },
          { name: "Zavier Zens", min: 10, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.634, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Zvonimir Ivisic", min: 15, pts: 9, reb: 5, ast: 0, stl: 0, blk: 3, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 4.54, zScores: { pts: 0.246, reb: 0.807, ast: -0.804, stl: -0.724, blk: 3.477, tpm: 0.109, fgImpact: 1.418, ftImpact: 0.858, to: -0.845 } },
          { name: "Stefan Vaaks", min: 25, pts: 14, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: -1.98, zScores: { pts: 0.98, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: -1.129, ftImpact: 0.168, to: -1.715 } },
          { name: "Lincoln Williams", min: 25, pts: 10, reb: 4, ast: 2, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 6.48, zScores: { pts: 0.393, reb: 0.411, ast: 0.262, stl: 1.513, blk: 2.147, tpm: -0.641, fgImpact: 1.501, ftImpact: 0, to: 0.897 } }
        ]
      },
      home: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 91,
        players: [
          { name: "Toni Bryant", min: 25, pts: 6, reb: 6, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: -0.194, reb: 1.204, ast: -0.804, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: -1.17, ftImpact: 0, to: 0.897 } },
          { name: "Bryson Tiller", min: 24, pts: 12, reb: 6, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 1.02, zScores: { pts: 0.686, reb: 1.204, ast: -0.271, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: -0.266, ftImpact: 0.597, to: -1.715 } },
          { name: "Jason Crowe Jr.", min: 34, pts: 29, reb: 5, ast: 3, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 11, fga: 24, ftm: 5, fta: 6, composite: 3.56, zScores: { pts: 3.181, reb: 0.807, ast: 0.795, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -0.408, ftImpact: 1.026, to: -2.586 } },
          { name: "Jamier Jones", min: 25, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 2, fta: 5, composite: -3.31, zScores: { pts: 0.98, reb: 0.807, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.679, ftImpact: -2.497, to: -1.715 } },
          { name: "Kennard Davis Jr.", min: 17, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -1.074, reb: 0.411, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.026 } },
          { name: "Nicholas Randall", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.76, zScores: { pts: -0.781, reb: -0.382, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0, ftImpact: 0.858, to: 0.897 } },
          { name: "Aidan Chronister", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.634, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.041, ftImpact: 0, to: 0.897 } },
          { name: "Cord Stansberry", min: 29, pts: 17, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 6, fta: 6, composite: 7.09, zScores: { pts: 1.42, reb: -0.778, ast: 1.328, stl: 0.394, blk: -0.513, tpm: 1.609, fgImpact: 1.028, ftImpact: 2.573, to: 0.026 } },
          { name: "Aaron Rowe", min: 8, pts: 3, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -2.39, zScores: { pts: -0.634, reb: -1.175, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: -0.689, to: 0.026 } },
          { name: "Trent Pierce", min: 30, pts: 5, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: -0.341, reb: 0.014, ast: 0.262, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: -1.253, ftImpact: 0.858, to: 0.897 } }
        ]
      }
    },
      {
      id: "401909703",
      line: "Houston Cougars 81 @ Florida State Seminoles 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Hou", name: "Houston Cougars", score: 81,
        players: [
          { name: "Delrecco Gillespie", min: 30, pts: 8, reb: 5, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 4, fta: 4, composite: -0.44, zScores: { pts: 0.099, reb: 0.807, ast: -0.271, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: -1.643, ftImpact: 1.715, to: -1.715 } },
          { name: "Chase McCarty", min: 32, pts: 22, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 12, ftm: 6, fta: 7, composite: 8.04, zScores: { pts: 2.153, reb: 1.6, ast: -0.804, stl: 1.513, blk: -0.513, tpm: 2.359, fgImpact: 0.248, ftImpact: 1.455, to: 0.026 } },
          { name: "Joseph Tugler", min: 15, pts: 10, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 3, fta: 5, composite: 1.92, zScores: { pts: 0.393, reb: 0.411, ast: -0.271, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: 0.987, ftImpact: -0.95, to: 0.026 } },
          { name: "Dedan Thomas Jr.", min: 36, pts: 11, reb: 6, ast: 8, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 0.9, zScores: { pts: 0.54, reb: 1.204, ast: 3.46, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.129, ftImpact: 0.168, to: -2.586 } },
          { name: "Mercy Miller", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: -0.845 } },
          { name: "Braden East", min: 19, pts: 9, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: 0.246, reb: 1.6, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.165, ftImpact: 0, to: 0.897 } },
          { name: "Arafan Diane", min: 16, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.194, reb: 0.411, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.987, ftImpact: 0, to: 0.897 } },
          { name: "Corey Hadnot II", min: 30, pts: 7, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 4, composite: -2.22, zScores: { pts: -0.047, reb: 0.411, ast: -0.271, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: -2.074, ftImpact: -1.378, to: 0.026 } },
          { name: "Chendall Weaver", min: 16, pts: 8, reb: 2, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: 0.099, reb: -0.382, ast: -0.804, stl: 2.631, blk: -0.513, tpm: -0.641, fgImpact: -0.307, ftImpact: 0.858, to: -0.845 } }
        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 70,
        players: [
          { name: "Sebastian Rancik", min: 36, pts: 20, reb: 5, ast: 2, stl: 1, blk: 1, to: 5, tpm: 1, fgm: 7, fga: 16, ftm: 5, fta: 9, composite: -2.11, zScores: { pts: 1.86, reb: 0.807, ast: 0.262, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: -0.573, ftImpact: -2.328, to: -3.457 } },
          { name: "Marcis Ponder", min: 25, pts: 6, reb: 6, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 5.02, zScores: { pts: -0.194, reb: 1.204, ast: -0.804, stl: -0.724, blk: 3.477, tpm: -0.641, fgImpact: 0.945, ftImpact: 0.858, to: 0.897 } },
          { name: "Jasen Lopez", min: 10, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.05, zScores: { pts: -1.074, reb: -0.778, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0, to: -1.715 } },
          { name: "Kam Taylor", min: 35, pts: 19, reb: 3, ast: 1, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 7, fga: 12, ftm: 4, fta: 6, composite: 3.02, zScores: { pts: 1.713, reb: 0.014, ast: -0.271, stl: 0.394, blk: 2.147, tpm: 0.109, fgImpact: 1.152, ftImpact: -0.521, to: -1.715 } },
          { name: "Anthony Robinson II", min: 30, pts: 3, reb: 6, ast: 4, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.92, zScores: { pts: -0.634, reb: 1.204, ast: 1.328, stl: 2.631, blk: 0.817, tpm: 0.109, fgImpact: -0.821, ftImpact: 0, to: -1.715 } },
          { name: "Alex Steen", min: 12, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -0.47, zScores: { pts: -0.487, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 1.715, to: 0.897 } },
          { name: "Cooper Schwieger", min: 10, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Elisee Assui", min: 17, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: 0.099, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 0.555, ftImpact: 0, to: 0.897 } },
          { name: "Martay Barnes", min: 11, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -3.39, zScores: { pts: -0.634, reb: -0.778, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.821, ftImpact: 0.429, to: 0.026 } },
          { name: "Brandon Bass Jr.", min: 14, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: -0.047, reb: -0.778, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: 0.555, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401920433",
      line: "UConn Huskies 59 @ Virginia Cavaliers 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UConn", name: "UConn Huskies", score: 59,
        players: [
          { name: "Colben Landrew", min: 38, pts: 8, reb: 7, ast: 0, stl: 1, blk: 3, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 2, composite: 0.51, zScores: { pts: 0.099, reb: 1.6, ast: -0.804, stl: 0.394, blk: 3.477, tpm: 0.859, fgImpact: -2.033, ftImpact: -2.236, to: -0.845 } },
          { name: "Jayden Ross", min: 37, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -0.08, zScores: { pts: 0.393, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: -0.266, ftImpact: 0, to: 0.026 } },
          { name: "Na'jai Hines", min: 32, pts: 4, reb: 7, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 3, composite: 0.3, zScores: { pts: -0.487, reb: 1.6, ast: 0.795, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -0.821, ftImpact: -0.26, to: 0.026 } },
          { name: "Braylon Mullins", min: 35, pts: 10, reb: 2, ast: 5, stl: 0, blk: 2, to: 3, tpm: 1, fgm: 3, fga: 12, ftm: 3, fta: 3, composite: 0.51, zScores: { pts: 0.393, reb: -0.382, ast: 1.861, stl: -0.724, blk: 2.147, tpm: 0.109, fgImpact: -2.464, ftImpact: 1.287, to: -1.715 } },
          { name: "Silas Demary Jr.", min: 39, pts: 23, reb: 4, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 8, fga: 17, ftm: 5, fta: 7, composite: 3.94, zScores: { pts: 2.3, reb: 0.411, ast: 2.394, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -0.101, ftImpact: -0.092, to: -1.715 } },
          { name: "Oskar Giltay", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.781, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Junior County", min: 11, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.026 } }
        ]
      },
      home: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 70,
        players: [
          { name: "Nolan Adekunle", min: 30, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -4.1, zScores: { pts: -0.341, reb: -0.778, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -1.253, ftImpact: 0.858, to: -1.715 } },
          { name: "Thijs De Ridder", min: 36, pts: 19, reb: 5, ast: 3, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 12, ftm: 2, fta: 2, composite: 6.18, zScores: { pts: 1.713, reb: 0.807, ast: 0.795, stl: -0.724, blk: 0.817, tpm: 1.609, fgImpact: 1.152, ftImpact: 0.858, to: -0.845 } },
          { name: "Johann Grunloh", min: 36, pts: 12, reb: 8, ast: 2, stl: 1, blk: 4, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 7.79, zScores: { pts: 0.686, reb: 1.997, ast: 0.262, stl: 0.394, blk: 4.807, tpm: 0.109, fgImpact: 1.069, ftImpact: -0.689, to: -0.845 } },
          { name: "Sam Lewis", min: 36, pts: 19, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 11, fta: 12, composite: 7.67, zScores: { pts: 1.713, reb: 1.204, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 0.124, ftImpact: 3.599, to: 0.026 } },
          { name: "Chance Mallory", min: 36, pts: 13, reb: 3, ast: 5, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 5, fta: 6, composite: 4.79, zScores: { pts: 0.833, reb: 0.014, ast: 1.861, stl: 3.749, blk: -0.513, tpm: -0.641, fgImpact: -0.697, ftImpact: 1.026, to: -0.845 } },
          { name: "Kalu Anya", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Jan Vide", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Elijah Gertrude", min: 16, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -5.13, zScores: { pts: -0.781, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0.858, to: -0.845 } },
          { name: "Jurian Dixon", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401919766",
      line: "Fairleigh Dickinson Knights 57 @ Nebraska Cornhuskers 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FDU", name: "Fairleigh Dickinson Knights", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 99,
        players: [
          { name: "Braden Frager", min: 26, pts: 44, reb: 5, ast: 0, stl: 3, blk: 0, to: 0, tpm: 12, fgm: 15, fga: 21, ftm: 2, fta: 3, composite: 21, zScores: { pts: 5.381, reb: 0.807, ast: -0.804, stl: 2.631, blk: -0.513, tpm: 8.359, fgImpact: 4.502, ftImpact: -0.26, to: 0.897 } },
          { name: "Boden Kapke", min: 19, pts: 6, reb: 8, ast: 6, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.66, zScores: { pts: -0.194, reb: 1.997, ast: 2.394, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0.987, ftImpact: 0, to: 0.026 } },
          { name: "Pryce Sandfort", min: 26, pts: 12, reb: 1, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: 1.4, zScores: { pts: 0.686, reb: -0.778, ast: 1.861, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -1.991, ftImpact: 0.858, to: 0.026 } },
          { name: "Cale Jacobsen", min: 18, pts: 6, reb: 0, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.27, zScores: { pts: -0.194, reb: -1.175, ast: 0.262, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: 0.987, ftImpact: 0, to: 0.026 } },
          { name: "Trevan Leonhardt", min: 19, pts: 0, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.33, zScores: { pts: -1.074, reb: -0.382, ast: 1.861, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Leo Curtis", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -5.62, zScores: { pts: -0.781, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: -2.236, to: 0.026 } },
          { name: "Will Cooper", min: 4, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.897 } },
          { name: "Damon Wilkinson", min: 13, pts: 4, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.03, zScores: { pts: -0.487, reb: 0.807, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.514, ftImpact: 0, to: -0.845 } },
          { name: "Sam Orme", min: 19, pts: 13, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.57, zScores: { pts: 0.833, reb: -0.382, ast: -0.271, stl: 1.513, blk: -0.513, tpm: 1.609, fgImpact: 1.028, ftImpact: 0.858, to: 0.897 } },
          { name: "Henry Burt", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Kadyn Betts", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Colin Rice", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.074, reb: -0.778, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -0.863, ftImpact: 0, to: 0.026 } },
          { name: "Connor Essegian", min: 17, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.487, reb: -0.778, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.211, ftImpact: 0, to: 0.026 } },
          { name: "Taj DeGourville", min: 18, pts: 4, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 6, composite: -0.12, zScores: { pts: -0.487, reb: 1.6, ast: 1.328, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: -0.521, to: -0.845 } }
        ]
      }
    },
      {
      id: "401906858",
      line: "Marist Red Foxes 33 @ Tennessee Volunteers 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MRST", name: "Marist Red Foxes", score: 33,
        players: [

        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 62,
        players: [
          { name: "DeWayne Brown II", min: 24, pts: 10, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 3, composite: 0.43, zScores: { pts: 0.393, reb: 1.997, ast: -0.271, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: 1.069, ftImpact: -3.354, to: 0.026 } },
          { name: "Jalen Washington", min: 21, pts: 8, reb: 5, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3.11, zScores: { pts: 0.099, reb: 0.807, ast: -0.271, stl: 0.394, blk: 2.147, tpm: -0.641, fgImpact: 0.555, ftImpact: 0.858, to: -0.845 } },
          { name: "Jalen Haralson", min: 24, pts: 15, reb: 5, ast: 3, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 3, fta: 7, composite: 5.01, zScores: { pts: 1.126, reb: 0.807, ast: 0.795, stl: 3.749, blk: -0.513, tpm: -0.641, fgImpact: 1.973, ftImpact: -3.186, to: 0.897 } },
          { name: "Troy Henderson", min: 13, pts: 1, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.54, zScores: { pts: -0.928, reb: -0.778, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: -0.689, to: 0.897 } },
          { name: "Terrence Hill Jr.", min: 22, pts: 12, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 0.33, zScores: { pts: 0.686, reb: -0.382, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: 0.124, ftImpact: 1.026, to: -0.845 } },
          { name: "Braedan Lue", min: 11, pts: 2, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -0.781, reb: 1.204, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.253, ftImpact: 0, to: 0.897 } },
          { name: "Chris Washington Jr.", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.35, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0.858, to: 0.897 } },
          { name: "Miles Rubin", min: 19, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.71, zScores: { pts: -0.194, reb: 1.204, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.945, ftImpact: 0.858, to: -0.845 } },
          { name: "Marquis Clark", min: 14, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.781, reb: -0.382, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.026 } },
          { name: "Manny Green", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Juke Harris", min: 19, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 5, composite: -3.77, zScores: { pts: -0.487, reb: 0.411, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.39, ftImpact: -2.497, to: -0.845 } },
          { name: "Dai Dai Ames", min: 14, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.28, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: -0.845 } },
          { name: "Tyler Lundblade", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.14, zScores: { pts: -1.074, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401912237",
      line: "Army Black Knights 54 @ Rutgers Scarlet Knights 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ARMY", name: "Army Black Knights", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 85,
        players: [
          { name: "Christian Gurdak", min: 23, pts: 16, reb: 7, ast: 1, stl: 0, blk: 2, to: 2, tpm: 2, fgm: 5, fga: 8, ftm: 4, fta: 7, composite: 3.47, zScores: { pts: 1.273, reb: 1.6, ast: -0.271, stl: -0.724, blk: 2.147, tpm: 0.859, fgImpact: 1.069, ftImpact: -1.639, to: -0.845 } },
          { name: "Lino Mark", min: 29, pts: 10, reb: 10, ast: 10, stl: 1, blk: 3, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 9.89, zScores: { pts: 0.393, reb: 2.789, ast: 4.526, stl: 0.394, blk: 3.477, tpm: 0.109, fgImpact: -0.266, ftImpact: -0.689, to: -0.845 } },
          { name: "Tariq Francis", min: 28, pts: 19, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 2.77, zScores: { pts: 1.713, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 3.109, fgImpact: 0.289, ftImpact: 0, to: -0.845 } },
          { name: "Jamichael Davis", min: 28, pts: 11, reb: 5, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 10, ftm: 1, fta: 1, composite: 3.46, zScores: { pts: 0.54, reb: 0.807, ast: 1.861, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: -0.697, ftImpact: 0.429, to: 0.897 } },
          { name: "Darren Buchanan Jr.", min: 16, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: -0.341, reb: -0.382, ast: -0.804, stl: -0.724, blk: 0.817, tpm: 0.109, fgImpact: 0.514, ftImpact: 0, to: 0.897 } },
          { name: "Martin Tonejc", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Mervedi Miteo", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.53, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0.473, ftImpact: -1.118, to: 0.026 } },
          { name: "Will Sydnor", min: 7, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.781, reb: 0.014, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -0.821, ftImpact: 0, to: 0.897 } },
          { name: "Gevonte Ware", min: 6, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 3, composite: -3.74, zScores: { pts: -0.634, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: -1.807, to: 0.897 } },
          { name: "Diego Garavaglia", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Kaden Powers", min: 14, pts: 7, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.59, zScores: { pts: -0.047, reb: 0.807, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: 0.555, ftImpact: 0, to: 0.026 } },
          { name: "Max Fradkin", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Darin Smith Jr.", min: 18, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -0.634, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -0.39, ftImpact: 0, to: 0.897 } },
          { name: "Imahri Wooten", min: 6, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -3.88, zScores: { pts: -0.341, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.514, ftImpact: -2.236, to: 0.897 } },
          { name: "Rasheed Jones", min: 9, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.781, reb: -0.382, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401909560",
      line: "New Haven Chargers 46 @ Boston College Eagles 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NHVN", name: "New Haven Chargers", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 82,
        players: [
          { name: "Brandon Benjamin", min: 23, pts: 10, reb: 10, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.8, zScores: { pts: 0.393, reb: 2.789, ast: -0.271, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: 1.501, ftImpact: 0, to: 0.026 } },
          { name: "Colby Duggan", min: 12, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.6, zScores: { pts: -0.341, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.041, ftImpact: 0.858, to: -0.845 } },
          { name: "Zak Smrekar", min: 26, pts: 9, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.26, zScores: { pts: 0.246, reb: 0.014, ast: 1.861, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 1.028, ftImpact: -0.689, to: -0.845 } },
          { name: "Money Williams", min: 20, pts: 6, reb: 3, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.194, reb: 0.014, ast: 0.262, stl: 2.631, blk: -0.513, tpm: -0.641, fgImpact: 0.124, ftImpact: 0, to: -1.715 } },
          { name: "Armoni Zeigler", min: 27, pts: 7, reb: 2, ast: 8, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 3.98, zScores: { pts: -0.047, reb: -0.382, ast: 3.46, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: 0.945, ftImpact: 0.858, to: -0.845 } },
          { name: "Andrija Bukumirovic", min: 16, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.487, reb: 0.411, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.349, ftImpact: 0, to: 0.897 } },
          { name: "Aly Tounkara", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Jack Bailey", min: 2, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -3.43, zScores: { pts: -1.074, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: -1.118, to: 0.897 } },
          { name: "Luke Hunger", min: 15, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 4, fta: 4, composite: 2.94, zScores: { pts: 0.393, reb: -0.382, ast: -0.804, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: 1.418, ftImpact: 1.715, to: 0.026 } },
          { name: "Ernest Shelton", min: 22, pts: 18, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 1.76, zScores: { pts: 1.567, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 2.359, fgImpact: 0.248, ftImpact: 0.858, to: -0.845 } },
          { name: "Jacob Furphy", min: 14, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.634, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -1.684, ftImpact: 0, to: 0.897 } },
          { name: "Will Eggemeier", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "JB Frankel", min: 19, pts: 8, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.099, reb: 0.411, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 0.124, ftImpact: 0, to: 0.026 } },
          { name: "Jameson O'Toole", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401919045",
      line: "Northwestern Wildcats 71 @ Oklahoma State Cowboys 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NW", name: "Northwestern Wildcats", score: 71,
        players: [
          { name: "Okku Federiko", min: 21, pts: 2, reb: 3, ast: 4, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: -0.781, reb: 0.014, ast: 1.328, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.026 } },
          { name: "Jack Karasinski", min: 28, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 4, fta: 6, composite: -3.41, zScores: { pts: 0.246, reb: 0.411, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -1.643, ftImpact: -0.521, to: 0.026 } },
          { name: "Phoenix Gill", min: 37, pts: 11, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 2, fta: 7, composite: -0.26, zScores: { pts: 0.54, reb: 1.204, ast: 1.861, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: -0.266, ftImpact: -4.733, to: 0.026 } },
          { name: "Angelo Ciaravino", min: 13, pts: 5, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -0.4, zScores: { pts: -0.341, reb: -0.382, ast: -0.271, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0.168, to: 0.026 } },
          { name: "LA Pratt", min: 28, pts: 16, reb: 1, ast: 0, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 5, fga: 15, ftm: 1, fta: 2, composite: -1.67, zScores: { pts: 1.273, reb: -0.778, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 3.109, fgImpact: -1.95, ftImpact: -0.689, to: -1.715 } },
          { name: "Colin Smith", min: 16, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 3, composite: -1.41, zScores: { pts: -0.341, reb: 0.014, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 1.287, to: -0.845 } },
          { name: "Symon Ghai", min: 15, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 1, composite: -1.28, zScores: { pts: -0.194, reb: 0.807, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 1.418, ftImpact: -1.118, to: -0.845 } },
          { name: "Aleksej Kostic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Dylan Williams", min: 19, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.99, zScores: { pts: 0.54, reb: 0.014, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 1.609, fgImpact: 0.597, ftImpact: 0, to: -0.845 } },
          { name: "Jayden Hodge", min: 21, pts: 6, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: -0.194, reb: 0.411, ast: 0.795, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: -0.739, ftImpact: 0, to: 0.026 } }
        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 96,
        players: [
          { name: "Latrell Allmond", min: 17, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: -1.41, zScores: { pts: 0.54, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.597, ftImpact: -0.26, to: 0.026 } },
          { name: "Julius Halaifonua", min: 14, pts: 7, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.047, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -0.307, ftImpact: 0, to: 0.026 } },
          { name: "Anthony Felesi", min: 25, pts: 6, reb: 6, ast: 3, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.97, zScores: { pts: -0.194, reb: 1.204, ast: 0.795, stl: 1.513, blk: 2.147, tpm: -0.641, fgImpact: 0.987, ftImpact: 0, to: -0.845 } },
          { name: "Jacob Walker", min: 25, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 1, composite: -4.16, zScores: { pts: 0.099, reb: 0.014, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.697, ftImpact: -1.118, to: -0.845 } },
          { name: "Kashie Natt", min: 28, pts: 16, reb: 9, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 6, fta: 6, composite: 10.15, zScores: { pts: 1.273, reb: 2.393, ast: 1.861, stl: 1.513, blk: -0.513, tpm: 0.859, fgImpact: 0.165, ftImpact: 2.573, to: 0.026 } },
          { name: "Andrija Grbovic", min: 20, pts: 6, reb: 7, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 2.68, zScores: { pts: -0.194, reb: 1.6, ast: -0.271, stl: 1.513, blk: -0.513, tpm: 0.859, fgImpact: -1.211, ftImpact: 0, to: 0.897 } },
          { name: "Benjamin Ahmed", min: 13, pts: 5, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 3, fta: 6, composite: -2.48, zScores: { pts: -0.341, reb: 0.411, ast: -0.271, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: -1.684, ftImpact: -2.068, to: 0.897 } },
          { name: "Mekhi Ragland", min: 5, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -1.074, reb: -1.175, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Luka Bogavac", min: 14, pts: 6, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.194, reb: 1.204, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 0.083, ftImpact: 0, to: 0.026 } },
          { name: "Ryan Crotty", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.026 } },
          { name: "Parker Robinson", min: 15, pts: 12, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.37, zScores: { pts: 0.686, reb: -0.778, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 2.359, fgImpact: 0.597, ftImpact: 0, to: 0.897 } },
          { name: "Jalen Montonati", min: 4, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.246, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: 0.987, ftImpact: 0, to: 0.897 } },
          { name: "Kanye Clary", min: 15, pts: 10, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.11, zScores: { pts: 0.393, reb: -0.382, ast: 1.861, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 0.597, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401924848",
      line: "Niagara Purple Eagles 79 @ Duquesne Dukes 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NIA", name: "Niagara Purple Eagles", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 76,
        players: [
          { name: "Kerem Konan", min: 10, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.487, reb: -0.382, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.945, ftImpact: 0, to: 0.026 } },
          { name: "Yoav Berman", min: 34, pts: 14, reb: 8, ast: 6, stl: 2, blk: 2, to: 6, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 6, composite: 6.43, zScores: { pts: 0.98, reb: 1.997, ast: 2.394, stl: 1.513, blk: 2.147, tpm: 0.109, fgImpact: 0.597, ftImpact: 1.026, to: -4.328 } },
          { name: "Ege Demir", min: 20, pts: 4, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.22, zScores: { pts: -0.487, reb: 0.411, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.514, ftImpact: -1.118, to: 0.026 } },
          { name: "Jackson Williams", min: 14, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.194, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 0.083, ftImpact: 0, to: -0.845 } },
          { name: "Jake DiMichele", min: 35, pts: 12, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 4.39, zScores: { pts: 0.686, reb: 0.411, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 1.501, ftImpact: 0.858, to: 0.897 } },
          { name: "Dimitrios Ntapsis", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -5.15, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: -1.118, to: 0.897 } },
          { name: "Frederik Jellum", min: 20, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: 0.099, reb: 0.014, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 0.124, ftImpact: 0, to: 0.026 } },
          { name: "Stephen Olowoniyi", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.9, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Izaiah Pasha", min: 11, pts: 8, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: -0.29, zScores: { pts: 0.099, reb: -0.778, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.514, ftImpact: 0.597, to: 0.897 } },
          { name: "Brandon Hall", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.35, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0.858, to: 0.897 } },
          { name: "Josh Smith", min: 26, pts: 16, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 14, ftm: 4, fta: 6, composite: 0.6, zScores: { pts: 1.273, reb: -0.778, ast: 0.262, stl: 1.513, blk: -0.513, tpm: 0.859, fgImpact: -1.519, ftImpact: -0.521, to: 0.026 } },
          { name: "Arness Lawson", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401920243",
      line: "Sacred Heart Pioneers 63 @ Dartmouth Big Green 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHU", name: "Sacred Heart Pioneers", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 89,
        players: [
          { name: "Patrick Tivnan Jr.", min: 22, pts: 2, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.6, zScores: { pts: -0.781, reb: 0.014, ast: 0.795, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: -1.118, to: 0.897 } },
          { name: "Anton Strelnikov", min: 22, pts: 19, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 8, fga: 11, ftm: 2, fta: 2, composite: 5.36, zScores: { pts: 1.713, reb: -0.778, ast: -0.271, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: 2.488, ftImpact: 0.858, to: 0.026 } },
          { name: "Cam Hiatt", min: 21, pts: 9, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.98, zScores: { pts: 0.246, reb: 0.807, ast: 1.328, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: 0.597, ftImpact: 0, to: 0.897 } },
          { name: "Landon Williams", min: 21, pts: 3, reb: 2, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.634, reb: -0.382, ast: 0.795, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: 0.041, ftImpact: 0, to: 0.026 } },
          { name: "Cameron McNamee", min: 21, pts: 15, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 12, ftm: 1, fta: 2, composite: 1.78, zScores: { pts: 1.126, reb: 0.014, ast: -0.804, stl: 1.513, blk: -0.513, tpm: 0.859, fgImpact: 0.248, ftImpact: -0.689, to: 0.026 } },
          { name: "Jake Pollack", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.9, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Tyler Garrett", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Dan Civello", min: 16, pts: 6, reb: 3, ast: 1, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: -0.194, reb: 0.014, ast: -0.271, stl: 0.394, blk: 2.147, tpm: 0.859, fgImpact: -0.78, ftImpact: 0, to: 0.026 } },
          { name: "Acen Jimenez", min: 19, pts: 5, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 3, composite: 1.63, zScores: { pts: -0.341, reb: -0.382, ast: 1.328, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 1.287, to: 0.026 } },
          { name: "Ernas Valauskas", min: 19, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: 0.54, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: -1.129, ftImpact: 0, to: 0.897 } },
          { name: "CJ Aldrich III", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Nikola Abusara", min: 15, pts: 7, reb: 1, ast: 3, stl: 3, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 6.66, zScores: { pts: -0.047, reb: -0.778, ast: 0.795, stl: 2.631, blk: 4.807, tpm: -0.641, fgImpact: 0.555, ftImpact: -0.689, to: 0.026 } },
          { name: "Ben Brown", min: 17, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: 0.393, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 0.597, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401916311",
      line: "Alcorn State Braves 59 @ Minnesota Golden Gophers 113 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 113,
        players: [
          { name: "Jaylen Crocker-Johnson", min: 21, pts: 17, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.01, zScores: { pts: 1.42, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: 1.111, ftImpact: 0.858, to: 0.897 } },
          { name: "Malick Kordel", min: 19, pts: 17, reb: 5, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 8, fga: 11, ftm: 1, fta: 2, composite: 2.95, zScores: { pts: 1.42, reb: 0.807, ast: -0.804, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: 2.488, ftImpact: -0.689, to: -0.845 } },
          { name: "Isaac Asuma", min: 25, pts: 5, reb: 4, ast: 8, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.98, zScores: { pts: -0.341, reb: 0.411, ast: 3.46, stl: -0.724, blk: 0.817, tpm: 0.109, fgImpact: -0.78, ftImpact: 0, to: 0.026 } },
          { name: "Cade Tyson", min: 27, pts: 15, reb: 4, ast: 4, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 6.53, zScores: { pts: 1.126, reb: 0.411, ast: 1.328, stl: -0.724, blk: 0.817, tpm: 1.609, fgImpact: 0.207, ftImpact: 0.858, to: 0.897 } },
          { name: "Kyan Evans", min: 27, pts: 11, reb: 6, ast: 12, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 9.7, zScores: { pts: 0.54, reb: 1.204, ast: 5.592, stl: 1.513, blk: -0.513, tpm: 1.609, fgImpact: 0.597, ftImpact: 0, to: -0.845 } },
          { name: "Nolen Anderson", min: 6, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 0.66, zScores: { pts: 0.246, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 0.514, ftImpact: 0.168, to: 0.897 } },
          { name: "Bobby Durkin", min: 15, pts: 17, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 5.6, zScores: { pts: 1.42, reb: -0.382, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 3.109, fgImpact: 2.405, ftImpact: 0, to: 0.026 } },
          { name: "Chadrack Mpoyi", min: 13, pts: 4, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.67, zScores: { pts: -0.487, reb: 0.014, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.514, ftImpact: -1.118, to: 0.026 } },
          { name: "Blake Nixon Jr.", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Max Lorenson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Nolan Groves", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Cedric Tomes", min: 4, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.45, zScores: { pts: -0.487, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0.858, to: 0.026 } },
          { name: "Kai Shinholster", min: 18, pts: 7, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.92, zScores: { pts: -0.047, reb: 0.411, ast: 0.795, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.987, ftImpact: 0, to: 0.897 } },
          { name: "Malachi Palmer", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.781, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.897 } },
          { name: "Winters Grady", min: 4, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: -0.341, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.945, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401911207",
      line: "Central Connecticut Blue Devils 57 @ Fordham Rams 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CCSU", name: "Central Connecticut Blue Devils", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 75,
        players: [
          { name: "Roor Akhuar", min: 21, pts: 8, reb: 1, ast: 1, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 4.38, zScores: { pts: 0.099, reb: -0.778, ast: -0.271, stl: 2.631, blk: 0.817, tpm: 0.859, fgImpact: 0.124, ftImpact: 0, to: 0.897 } },
          { name: "Abass Bodija", min: 22, pts: 12, reb: 6, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 2, fta: 2, composite: 3.45, zScores: { pts: 0.686, reb: 1.204, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 2.363, ftImpact: 0.858, to: -0.845 } },
          { name: "Jack Whitbourn", min: 17, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.4, zScores: { pts: -0.194, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.349, ftImpact: 0.858, to: 0.026 } },
          { name: "Lateef Patrick Jr.", min: 28, pts: 19, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 6.29, zScores: { pts: 1.713, reb: 0.014, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 1.609, fgImpact: 1.583, ftImpact: 0.858, to: 0.897 } },
          { name: "Amir Lindsey", min: 33, pts: 10, reb: 4, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.393, reb: 0.411, ast: 2.927, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: -1.129, ftImpact: 0, to: 0.026 } },
          { name: "Frank Siaca Bey", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Akira Jacobs", min: 20, pts: 5, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.341, reb: -0.778, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: -1.211, ftImpact: 0, to: 0.897 } },
          { name: "Rikus Schulte", min: 20, pts: 3, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 1, composite: -1.08, zScores: { pts: -0.634, reb: 1.6, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -1.684, ftImpact: 0.429, to: 0.026 } },
          { name: "Omar Essam", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "JJ Laboy", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.74, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: -2.236, to: 0.897 } },
          { name: "Kelvin Odih", min: 17, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 2.02, zScores: { pts: 0.686, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 1.459, ftImpact: 1.287, to: 0.897 } },
          { name: "Hassan Koureissi", min: 12, pts: 0, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -1.074, reb: 0.807, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401906789",
      line: "Gardner-Webb Runnin' Bulldogs 50 @ Georgia Bulldogs 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GWEB", name: "Gardner-Webb Runnin' Bulldogs", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 71,
        players: [
          { name: "Kanon Catchings", min: 27, pts: 10, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: 0.393, reb: 0.411, ast: 1.861, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: -0.697, ftImpact: 0, to: -0.845 } },
          { name: "Kareem Stagg", min: 28, pts: 12, reb: 5, ast: 2, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 6.25, zScores: { pts: 0.686, reb: 0.807, ast: 0.262, stl: 2.631, blk: 0.817, tpm: 0.859, fgImpact: -0.697, ftImpact: 0.858, to: 0.026 } },
          { name: "James Scott", min: 18, pts: 0, reb: 3, ast: 2, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: -1.074, reb: 0.014, ast: 0.262, stl: -0.724, blk: 3.477, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Marcus Millender", min: 32, pts: 20, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 5.08, zScores: { pts: 1.86, reb: -0.778, ast: -0.271, stl: 1.513, blk: -0.513, tpm: 2.359, fgImpact: 2.015, ftImpact: -0.26, to: -0.845 } },
          { name: "Blue Cain", min: 27, pts: 10, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 3, composite: 3.71, zScores: { pts: 0.393, reb: -0.382, ast: 1.328, stl: 2.631, blk: -0.513, tpm: 0.109, fgImpact: -1.17, ftImpact: 1.287, to: 0.026 } },
          { name: "Hakeem Weems", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "David Ugonna Ike", min: 3, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.781, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Mading Kuany", min: 10, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.02, zScores: { pts: -0.341, reb: -0.778, ast: -0.804, stl: -0.724, blk: 2.147, tpm: 0.109, fgImpact: 0.514, ftImpact: 0, to: 0.897 } },
          { name: "Andrew Osasuyi", min: 18, pts: 6, reb: 2, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.67, zScores: { pts: -0.194, reb: -0.382, ast: -0.804, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: 0.987, ftImpact: 0, to: -0.845 } },
          { name: "Brady Dunlap", min: 16, pts: 6, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: 0.18, zScores: { pts: -0.194, reb: -1.175, ast: 0.262, stl: 1.513, blk: -0.513, tpm: 0.859, fgImpact: -0.349, ftImpact: -1.118, to: 0.897 } },
          { name: "Donovan Williams Jr.", min: 15, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.074, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0, to: 0.897 } },
          { name: "Freddie Dilione V", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.78, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: -0.845 } }
        ]
      }
    },
      {
      id: "401918062",
      line: "Southern Jaguars 57 @ California Golden Bears 101 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SOU", name: "Southern Jaguars", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Cal", name: "California Golden Bears", score: 101,
        players: [
          { name: "Jake Wilkins", min: 25, pts: 9, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.46, zScores: { pts: 0.246, reb: 1.204, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: -0.266, ftImpact: 0, to: 0.026 } },
          { name: "Sammie Yeanay", min: 25, pts: 15, reb: 15, ast: 5, stl: 3, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 13, ftm: 2, fta: 4, composite: 10.24, zScores: { pts: 1.126, reb: 4.771, ast: 1.861, stl: 2.631, blk: 2.147, tpm: 0.109, fgImpact: -0.183, ftImpact: -1.378, to: -0.845 } },
          { name: "Lee Dort", min: 15, pts: 10, reb: 4, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.48, zScores: { pts: 0.393, reb: 0.411, ast: -0.804, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: 1.028, ftImpact: 0.858, to: 0.026 } },
          { name: "Nojus Indrusaitis", min: 28, pts: 21, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 7, fta: 7, composite: 7.93, zScores: { pts: 2.007, reb: 0.807, ast: -0.804, stl: 0.394, blk: -0.513, tpm: 2.359, fgImpact: -0.225, ftImpact: 3.002, to: 0.897 } },
          { name: "Jordan Ross", min: 25, pts: 6, reb: 0, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -3.37, zScores: { pts: -0.194, reb: -1.175, ast: 1.328, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.349, ftImpact: -1.378, to: -0.845 } },
          { name: "Dhiaukuei Manyiel Dut", min: 1, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Amier Ali", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Dominykas Daubaris", min: 9, pts: 5, reb: 1, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -0.9, zScores: { pts: -0.341, reb: -0.778, ast: -0.804, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: 0.041, ftImpact: 0.168, to: 0.026 } },
          { name: "Mantas Kocanas", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Michael Cooper", min: 31, pts: 14, reb: 7, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 14, ftm: 1, fta: 2, composite: 1.57, zScores: { pts: 0.98, reb: 1.6, ast: 0.795, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: -1.519, ftImpact: -0.689, to: 0.026 } },
          { name: "Luke Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Jorell Clark", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "BJ Fisher", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Gabriel Sularski", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Semetri Carr", min: 22, pts: 16, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 7, fta: 8, composite: 5.26, zScores: { pts: 1.273, reb: 0.014, ast: 0.795, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: 1.028, ftImpact: 1.884, to: -0.845 } },
          { name: "Jovani Ruff", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.634, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.041, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401911259",
      line: "Jackson State Tigers 63 @ Saint Louis Billikens 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 79,
        players: [
          { name: "Jax Kerr", min: 21, pts: 11, reb: 6, ast: 4, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 5.69, zScores: { pts: 0.54, reb: 1.204, ast: 1.328, stl: -0.724, blk: 2.147, tpm: 0.109, fgImpact: 1.932, ftImpact: 0, to: -0.845 } },
          { name: "Amari McCottry", min: 27, pts: 18, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 6, fta: 7, composite: 2.24, zScores: { pts: 1.567, reb: 0.411, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.679, ftImpact: 1.455, to: -0.845 } },
          { name: "Quentin Jones", min: 34, pts: 9, reb: 6, ast: 4, stl: 4, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 8.49, zScores: { pts: 0.246, reb: 1.204, ast: 1.328, stl: 3.749, blk: 2.147, tpm: 0.109, fgImpact: -0.307, ftImpact: 0.858, to: -0.845 } },
          { name: "Kellen Thames", min: 25, pts: 2, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -3.33, zScores: { pts: -0.781, reb: -0.382, ast: 0.262, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: -0.821, ftImpact: -1.118, to: -0.845 } },
          { name: "Trey Green", min: 37, pts: 23, reb: 0, ast: 2, stl: 3, blk: 0, to: 3, tpm: 5, fgm: 6, fga: 10, ftm: 6, fta: 6, composite: 8.58, zScores: { pts: 2.3, reb: -1.175, ast: 0.262, stl: 2.631, blk: -0.513, tpm: 3.109, fgImpact: 1.111, ftImpact: 2.573, to: -1.715 } },
          { name: "Jamison White", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: -1.715 } },
          { name: "Sheek Pearson", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.92, zScores: { pts: -0.781, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0.858, to: 0.897 } },
          { name: "Ishan Sharma", min: 26, pts: 10, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 2.87, zScores: { pts: 0.393, reb: 1.204, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: -0.349, ftImpact: 1.715, to: 0.026 } },
          { name: "Elijah Strong", min: 6, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: 0.026 } },
          { name: "Cam Hutson", min: 15, pts: 4, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.43, zScores: { pts: -0.487, reb: 0.014, ast: -0.804, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: 0.041, ftImpact: 0.858, to: 0.026 } }
        ]
      }
    },
      {
      id: "401925835",
      line: "Bethune-Cookman Wildcats 66 @ North Texas Mean Green 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 62,
        players: [
          { name: "Ousmane Ndour", min: 17, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -1.37, zScores: { pts: -0.194, reb: -0.382, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.987, ftImpact: -1.118, to: 0.897 } },
          { name: "Reece Robinson", min: 17, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.047, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -0.307, ftImpact: 0, to: 0.026 } },
          { name: "Je'Shawn Stevenson", min: 38, pts: 28, reb: 3, ast: 2, stl: 3, blk: 1, to: 0, tpm: 3, fgm: 10, fga: 24, ftm: 5, fta: 5, composite: 10.1, zScores: { pts: 3.034, reb: 0.014, ast: 0.262, stl: 2.631, blk: 0.817, tpm: 1.609, fgImpact: -1.312, ftImpact: 2.144, to: 0.897 } },
          { name: "Amar Amkou", min: 19, pts: 6, reb: 1, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.24, zScores: { pts: -0.194, reb: -0.778, ast: -0.804, stl: 2.631, blk: -0.513, tpm: -0.641, fgImpact: -0.349, ftImpact: 0.858, to: 0.026 } },
          { name: "Cash Chavis", min: 18, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0, to: -0.845 } },
          { name: "TJ Crumble", min: 18, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.194, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.555, ftImpact: 0, to: -0.845 } },
          { name: "Aeneas Alexander", min: 26, pts: 5, reb: 8, ast: 1, stl: 2, blk: 1, to: 5, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -2.39, zScores: { pts: -0.341, reb: 1.997, ast: -0.271, stl: 1.513, blk: 0.817, tpm: 0.109, fgImpact: -1.643, ftImpact: -1.118, to: -3.457 } },
          { name: "EJ Horton", min: 27, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -0.781, reb: -0.382, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -1.684, ftImpact: 0, to: -1.715 } },
          { name: "Cole Franklin", min: 20, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.781, reb: -0.382, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401920360",
      line: "Northern Kentucky Norse 66 @ Harvard Crimson 58 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NKU", name: "Northern Kentucky Norse", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "Harv", name: "Harvard Crimson", score: 58,
        players: [
          { name: "Luca Ace-Nasteski", min: 9, pts: 0, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -1.074, reb: 0.014, ast: -0.271, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Thomas Batties II", min: 25, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.19, zScores: { pts: -0.341, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -0.349, ftImpact: 0, to: -1.715 } },
          { name: "Tey Barbour", min: 35, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 10, ftm: 4, fta: 4, composite: -0.36, zScores: { pts: 0.393, reb: 0.411, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -2.505, ftImpact: 1.715, to: -0.845 } },
          { name: "Ben Eisendrath", min: 36, pts: 5, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.04, zScores: { pts: -0.341, reb: -0.778, ast: 1.328, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: -1.253, ftImpact: 0.858, to: -0.845 } },
          { name: "Robert Hinton", min: 39, pts: 21, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 4, fgm: 6, fga: 14, ftm: 5, fta: 6, composite: 5.57, zScores: { pts: 2.007, reb: 0.411, ast: 0.262, stl: -0.724, blk: 0.817, tpm: 2.359, fgImpact: -0.615, ftImpact: 1.026, to: 0.026 } },
          { name: "Julian Adigun", min: 15, pts: 0, reb: 0, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: 0.394, blk: 3.477, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.026 } },
          { name: "Brandon Burrell", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.074, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Frankie Mannino", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.41, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: -0.845 } },
          { name: "Jason Singleton", min: 27, pts: 17, reb: 8, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 11, ftm: 3, fta: 4, composite: 4.94, zScores: { pts: 1.42, reb: 1.997, ast: 0.262, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: 1.583, ftImpact: 0.168, to: -0.845 } },
          { name: "Xavier Nesbitt", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401925920",
      line: "Portland State Vikings 76 @ Oregon Ducks 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PRST", name: "Portland State Vikings", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 86,
        players: [
          { name: "Dwayne Aristode", min: 34, pts: 12, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 4, composite: 0.04, zScores: { pts: 0.686, reb: 1.204, ast: -0.271, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: 0.207, ftImpact: -2.925, to: 0.026 } },
          { name: "Tajh Ariza", min: 16, pts: 2, reb: 3, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: -0.781, reb: 0.014, ast: -0.271, stl: 1.513, blk: 0.817, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.897 } },
          { name: "Malique Ewin", min: 27, pts: 18, reb: 12, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 13, ftm: 8, fta: 8, composite: 9.68, zScores: { pts: 1.567, reb: 3.582, ast: 0.262, stl: 0.394, blk: 2.147, tpm: -0.641, fgImpact: -1.087, ftImpact: 3.431, to: 0.026 } },
          { name: "Tyrone Riley IV", min: 25, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 0.42, zScores: { pts: 0.246, reb: 0.014, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.124, ftImpact: 0.168, to: 0.897 } },
          { name: "Fred Payne", min: 35, pts: 16, reb: 4, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 8, fta: 11, composite: 3.57, zScores: { pts: 1.273, reb: 0.411, ast: 1.861, stl: 2.631, blk: -0.513, tpm: -0.641, fgImpact: -1.56, ftImpact: 0.077, to: 0.026 } },
          { name: "Seven Spurlock", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Pharaoh Compton", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.34, zScores: { pts: -0.781, reb: -0.778, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Sean Stewart", min: 25, pts: 16, reb: 8, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 8, fta: 11, composite: 1.94, zScores: { pts: 1.273, reb: 1.997, ast: 0.262, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 0.597, ftImpact: 0.077, to: -1.715 } },
          { name: "Wei Lin", min: 29, pts: 11, reb: 0, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 4, ftm: 6, fta: 6, composite: -0.56, zScores: { pts: 0.54, reb: -1.175, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.083, ftImpact: 2.573, to: -1.715 } }
        ]
      }
    },
      {
      id: "401923266",
      line: "Florida Atlantic Owls 74 @ Colorado State Rams 96 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 74,
        players: [
          { name: "Josh Harris", min: 34, pts: 4, reb: 10, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 4, composite: -2.52, zScores: { pts: -0.487, reb: 2.789, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -2.115, ftImpact: -1.378, to: 0.026 } },
          { name: "Tacko Ifaola", min: 25, pts: 12, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 2, composite: 2.04, zScores: { pts: 0.686, reb: 1.204, ast: -0.804, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: 2.836, ftImpact: -2.236, to: 0.897 } },
          { name: "Felipe Quinones", min: 33, pts: 4, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 6, composite: -1.16, zScores: { pts: -0.487, reb: 0.014, ast: 1.861, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: -0.521, to: 0.026 } },
          { name: "Jelani Hamilton", min: 35, pts: 32, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 10, fga: 19, ftm: 8, fta: 10, composite: 6.95, zScores: { pts: 3.621, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 2.359, fgImpact: 0.845, ftImpact: 1.195, to: 0.026 } },
          { name: "Kanaan Carlyle", min: 38, pts: 18, reb: 1, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 5, fta: 7, composite: -1.43, zScores: { pts: 1.567, reb: -0.778, ast: 1.328, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -0.615, ftImpact: -0.092, to: -1.715 } },
          { name: "David Musis", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Mason Porter-Brown", min: 13, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -1.074, reb: -0.382, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: 0.897 } },
          { name: "Kieran Mullen", min: 13, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.781, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.39, ftImpact: 0, to: 0.026 } },
          { name: "Milhan Charles", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.897 } }
        ]
      },
      home: {
        abbr: "ColSt", name: "Colorado State Rams", score: 96,
        players: [
          { name: "Kyle Jorgensen", min: 32, pts: 19, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 11, ftm: 2, fta: 4, composite: 4.77, zScores: { pts: 1.713, reb: 1.204, ast: 0.795, stl: -0.724, blk: 0.817, tpm: 1.609, fgImpact: 1.583, ftImpact: -1.378, to: -0.845 } },
          { name: "Carey Booth", min: 32, pts: 18, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 3.28, zScores: { pts: 1.567, reb: 0.014, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 2.359, fgImpact: 0.289, ftImpact: 0, to: 0.026 } },
          { name: "Jojo McIver", min: 27, pts: 10, reb: 1, ast: 4, stl: 2, blk: 2, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: 4.1, zScores: { pts: 0.393, reb: -0.778, ast: 1.328, stl: 1.513, blk: 2.147, tpm: 0.859, fgImpact: 0.597, ftImpact: -1.118, to: -0.845 } },
          { name: "Josh Pascarelli", min: 28, pts: 18, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 7.2, zScores: { pts: 1.567, reb: 0.807, ast: 0.795, stl: -0.724, blk: -0.513, tpm: 2.359, fgImpact: 2.015, ftImpact: 0, to: 0.897 } },
          { name: "Jase Butler", min: 25, pts: 5, reb: 3, ast: 7, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 4.86, zScores: { pts: -0.341, reb: 0.014, ast: 2.927, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: -0.821, ftImpact: 0.858, to: 0.897 } },
          { name: "Rashaan Mbemba", min: 16, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.38, zScores: { pts: 0.099, reb: 0.014, ast: 0.262, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.124, ftImpact: 0.858, to: 0.897 } },
          { name: "Amondo Miller Jr.", min: 9, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.341, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.945, ftImpact: 0, to: 0.026 } },
          { name: "Pops Dunson", min: 13, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.75, zScores: { pts: 0.54, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: 0.597, ftImpact: 0, to: 0.897 } },
          { name: "Jevin Muniz", min: 18, pts: 2, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.21, zScores: { pts: -0.781, reb: -0.382, ast: 1.328, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: -1.118, to: 0.026 } }
        ]
      }
    },
      {
      id: "401917582",
      line: "San Diego Toreros 59 @ Arizona State Sun Devils 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USD", name: "San Diego Toreros", score: 59,
        players: [
          { name: "Sekou Konneh", min: 12, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "Jevon Hill", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.93, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.294, ftImpact: 0, to: 0.897 } },
          { name: "Davion Hill", min: 23, pts: 17, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 3.06, zScores: { pts: 1.42, reb: -0.382, ast: 0.795, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 1.152, ftImpact: -0.689, to: 0.026 } },
          { name: "Marqui Worthy Jr.", min: 21, pts: 15, reb: 1, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: -3.15, zScores: { pts: 1.126, reb: -0.778, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 1.542, ftImpact: -1.807, to: -2.586 } },
          { name: "Dusty Stromer", min: 30, pts: 2, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 9, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.781, reb: 0.411, ast: -0.271, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: -2.978, ftImpact: 0, to: 0.897 } },
          { name: "Brannon Martinsen", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Antonio Munoz", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } },
          { name: "Terry McMorris", min: 23, pts: 4, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -0.71, zScores: { pts: -0.487, reb: 0.807, ast: -0.804, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: 0.083, ftImpact: -1.118, to: 0.026 } },
          { name: "Jose Roberto Tanchyn", min: 28, pts: 11, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.16, zScores: { pts: 0.54, reb: 0.014, ast: -0.271, stl: 0.394, blk: 0.817, tpm: 1.609, fgImpact: 1.028, ftImpact: 0, to: 0.026 } },
          { name: "Braylon Roman", min: 15, pts: 6, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 2, composite: -4.05, zScores: { pts: -0.194, reb: -1.175, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.555, ftImpact: -2.236, to: 0.026 } },
          { name: "Chace Holley", min: 20, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -4.02, zScores: { pts: -0.487, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.78, ftImpact: -1.118, to: 0.897 } }
        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 78,
        players: [
          { name: "Paulius Murauskas", min: 38, pts: 20, reb: 13, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 6, fta: 9, composite: 5.3, zScores: { pts: 1.86, reb: 3.979, ast: 0.795, stl: -0.724, blk: -0.513, tpm: 0.859, fgImpact: 1.542, ftImpact: -0.781, to: -1.715 } },
          { name: "Ben Defty", min: 27, pts: 8, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 6, composite: -1.38, zScores: { pts: 0.099, reb: 0.014, ast: 0.795, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.083, ftImpact: -0.521, to: 0.026 } },
          { name: "Joel Foxwell", min: 38, pts: 20, reb: 6, ast: 5, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 7, fga: 13, ftm: 2, fta: 4, composite: 6.12, zScores: { pts: 1.86, reb: 1.204, ast: 1.861, stl: 0.394, blk: 0.817, tpm: 2.359, fgImpact: 0.721, ftImpact: -1.378, to: -1.715 } },
          { name: "Dillan Shaw", min: 37, pts: 15, reb: 7, ast: 3, stl: 2, blk: 2, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 7.76, zScores: { pts: 1.126, reb: 1.6, ast: 0.795, stl: 1.513, blk: 2.147, tpm: 1.609, fgImpact: -0.183, ftImpact: 0, to: -0.845 } },
          { name: "Emmanuel Innocenti", min: 18, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -7.1, zScores: { pts: -1.074, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -2.588, ftImpact: 0, to: 0.026 } },
          { name: "Ajak Nyuon", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -1.074, reb: -0.382, ast: -0.804, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Jonathan Griman", min: 12, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.194, reb: -0.382, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 1.418, ftImpact: 0, to: 0.897 } },
          { name: "Nate Garcia", min: 2, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.074, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.026 } },
          { name: "JRob Croy", min: 23, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.42, zScores: { pts: 0.246, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: -0.307, ftImpact: 0, to: 0.897 } },
          { name: "Vijay Wallace", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0, to: 0.897 } },
          { name: "Bryce Ford", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.074, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401911236",
      line: "Nevada Wolf Pack 89 @ Loyola Chicago Ramblers 86 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 89,
        players: [
          { name: "Elijah Price", min: 40, pts: 17, reb: 5, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 9, fta: 11, composite: 4.55, zScores: { pts: 1.42, reb: 0.807, ast: 0.795, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: -0.697, ftImpact: 1.624, to: 0.026 } },
          { name: "Simon Majok", min: 18, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 0.2, zScores: { pts: 0.099, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.555, ftImpact: 0.429, to: 0.897 } },
          { name: "Vaughn Weems", min: 37, pts: 19, reb: 5, ast: 3, stl: 2, blk: 2, to: 4, tpm: 2, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 6.57, zScores: { pts: 1.713, reb: 0.807, ast: 0.795, stl: 1.513, blk: 2.147, tpm: 0.859, fgImpact: 1.152, ftImpact: 0.168, to: -2.586 } },
          { name: "Peter Bandelj", min: 27, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.781, reb: 0.411, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.821, ftImpact: 0, to: 0.897 } },
          { name: "Styles Phipps", min: 33, pts: 20, reb: 6, ast: 3, stl: 2, blk: 0, to: 6, tpm: 3, fgm: 6, fga: 15, ftm: 5, fta: 8, composite: -0.12, zScores: { pts: 1.86, reb: 1.204, ast: 0.795, stl: 1.513, blk: -0.513, tpm: 1.609, fgImpact: -1.046, ftImpact: -1.21, to: -4.328 } },
          { name: "TJ Coulter", min: 15, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -0.781, reb: -0.778, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.821, ftImpact: 0, to: 0.026 } },
          { name: "Peyton White", min: 13, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.341, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.945, ftImpact: 0, to: 0.026 } },
          { name: "Myles Walker", min: 11, pts: 2, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.781, reb: -0.778, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.041, ftImpact: 0, to: 0.897 } },
          { name: "Keyon Kensie Jr.", min: 31, pts: 14, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 5, ftm: 5, fta: 5, composite: 5.52, zScores: { pts: 0.98, reb: 0.411, ast: 0.262, stl: 1.513, blk: -0.513, tpm: 0.109, fgImpact: 1.459, ftImpact: 2.144, to: -0.845 } }
        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 86,
        players: [
          { name: "Malick Diallo", min: 31, pts: 10, reb: 6, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 4.2, zScores: { pts: 0.393, reb: 1.204, ast: -0.271, stl: 0.394, blk: 0.817, tpm: -0.641, fgImpact: -0.307, ftImpact: 1.715, to: 0.897 } },
          { name: "Guillaume Grotzinger", min: 29, pts: 17, reb: 2, ast: 2, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 4.9, zScores: { pts: 1.42, reb: -0.382, ast: 0.262, stl: 2.631, blk: -0.513, tpm: 1.609, fgImpact: 1.583, ftImpact: 0, to: -1.715 } },
          { name: "Dayan Nessah", min: 33, pts: 7, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 1.07, zScores: { pts: -0.047, reb: 0.807, ast: 0.795, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: 0.083, ftImpact: 0.168, to: 0.026 } },
          { name: "Jayden Dawson", min: 35, pts: 20, reb: 2, ast: 0, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 14, ftm: 3, fta: 3, composite: 3.14, zScores: { pts: 1.86, reb: -0.382, ast: -0.804, stl: 1.513, blk: -0.513, tpm: 1.609, fgImpact: 0.289, ftImpact: 1.287, to: -1.715 } },
          { name: "Ryan Agarwal", min: 15, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.78, zScores: { pts: -0.634, reb: 0.014, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -1.684, ftImpact: -0.689, to: 0.897 } },
          { name: "Elias Rapieque", min: 20, pts: 5, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -2.98, zScores: { pts: -0.341, reb: 0.807, ast: -0.804, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.349, ftImpact: -0.689, to: -0.845 } },
          { name: "Xavier Amos", min: 16, pts: 11, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 1.89, zScores: { pts: 0.54, reb: -0.778, ast: -0.804, stl: -0.724, blk: 0.817, tpm: 0.109, fgImpact: 0.987, ftImpact: 1.715, to: 0.026 } },
          { name: "Dayton Williams", min: 14, pts: 0, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -1.074, reb: -0.382, ast: -0.271, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: -0.863, ftImpact: 0, to: 0.897 } },
          { name: "Nic Anderson", min: 4, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.634, reb: -1.175, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.473, ftImpact: 0, to: 0.897 } },
          { name: "Chris Jeffrey", min: 28, pts: 10, reb: 4, ast: 5, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 3, composite: -0.56, zScores: { pts: 0.393, reb: 0.411, ast: 1.861, stl: -0.724, blk: 0.817, tpm: -0.641, fgImpact: -0.697, ftImpact: -0.26, to: -1.715 } }
        ]
      }
    },
      {
      id: "401930158",
      line: "Howard Bison 67 @ UTEP Miners 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOW", name: "Howard Bison", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: 80,
        players: [
          { name: "Youssouf Traore", min: 18, pts: 13, reb: 7, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 5, composite: 4.39, zScores: { pts: 0.833, reb: 1.6, ast: -0.271, stl: -0.724, blk: 2.147, tpm: -0.641, fgImpact: 1.501, ftImpact: -0.95, to: 0.897 } },
          { name: "Augusto Cassia", min: 19, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: 2.3, zScores: { pts: 0.54, reb: 0.014, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: 1.418, ftImpact: 0.168, to: -0.845 } },
          { name: "Cam McDaniels", min: 25, pts: 7, reb: 3, ast: 1, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -6.23, zScores: { pts: -0.047, reb: 0.014, ast: -0.271, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: -2.464, ftImpact: 0, to: -3.457 } },
          { name: "Leif Moeller", min: 28, pts: 8, reb: 6, ast: 7, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 2.95, zScores: { pts: 0.099, reb: 1.204, ast: 2.927, stl: 0.394, blk: -0.513, tpm: 0.859, fgImpact: -0.307, ftImpact: 0, to: -1.715 } },
          { name: "Reese Miller", min: 26, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.194, reb: -0.382, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -1.601, ftImpact: 0, to: 0.897 } },
          { name: "Reid Cason", min: 19, pts: 11, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 0.98, zScores: { pts: 0.54, reb: -0.382, ast: -0.804, stl: 1.513, blk: -0.513, tpm: -0.641, fgImpact: 1.932, ftImpact: -0.689, to: 0.026 } },
          { name: "Isaiah Ward", min: 16, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.33, zScores: { pts: -0.341, reb: -0.778, ast: 0.262, stl: 0.394, blk: -0.513, tpm: 0.109, fgImpact: 0.514, ftImpact: 0, to: 0.026 } },
          { name: "Delano Tarpley", min: 3, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 4, composite: -3.57, zScores: { pts: -0.781, reb: 0.807, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: -1.378, to: 0.897 } },
          { name: "Ryan Jackson Jr.", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.31, zScores: { pts: -0.781, reb: -1.175, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: -0.431, ftImpact: 0.858, to: 0.897 } },
          { name: "Donovan Criss", min: 14, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -4.8, zScores: { pts: -0.781, reb: -0.382, ast: -0.271, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.473, ftImpact: -1.118, to: -0.845 } },
          { name: "Jace Whiting", min: 27, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.78, zScores: { pts: 0.833, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: 1.932, ftImpact: 0, to: 0.897 } }
        ]
      }
    },
      {
      id: "401929008",
      line: "UC Irvine Anteaters 72 @ Hawai'i Rainbow Warriors 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 70,
        players: [
          { name: "Manie Joses", min: 35, pts: 12, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 4, composite: -0.31, zScores: { pts: 0.686, reb: 0.014, ast: 0.795, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: -0.225, ftImpact: -2.925, to: 0.026 } },
          { name: "Marcus Adams Jr.", min: 28, pts: 7, reb: 11, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 4.56, zScores: { pts: -0.047, reb: 3.186, ast: -0.271, stl: -0.724, blk: 2.147, tpm: 0.109, fgImpact: -0.739, ftImpact: 0, to: 0.897 } },
          { name: "Bol Dengdit", min: 31, pts: 11, reb: 9, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 2.74, zScores: { pts: 0.54, reb: 2.393, ast: 0.795, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: -1.601, ftImpact: 1.715, to: 0.026 } },
          { name: "Jaden Matingou", min: 22, pts: 15, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 1.29, zScores: { pts: 1.126, reb: -0.382, ast: 0.262, stl: -0.724, blk: -0.513, tpm: 1.609, fgImpact: 1.028, ftImpact: 0.597, to: -1.715 } },
          { name: "Chance Trujillo", min: 29, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.341, reb: 0.014, ast: -0.271, stl: -0.724, blk: -0.513, tpm: 0.109, fgImpact: 0.083, ftImpact: 0, to: 0.026 } },
          { name: "Zack Davidson", min: 9, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -0.194, reb: -0.778, ast: -0.804, stl: -0.724, blk: -0.513, tpm: -0.641, fgImpact: 0.555, ftImpact: 0, to: 0.026 } },
          { name: "Tanner Cuff", min: 26, pts: 9, reb: 3, ast: 6, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 3.24, zScores: { pts: 0.246, reb: 0.014, ast: 2.394, stl: 0.394, blk: 0.817, tpm: 0.109, fgImpact: 0.124, ftImpact: 0.858, to: -1.715 } },
          { name: "Isaiah Kerr", min: 20, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -3.2, zScores: { pts: -0.341, reb: -0.382, ast: -0.271, stl: 0.394, blk: -0.513, tpm: -0.641, fgImpact: -0.78, ftImpact: -0.689, to: 0.026 } }
        ]
      }
    }
    ]
  },
    "2026-12-21": {
    games: [
      {
      id: "401906874",
      line: "Prairie View A&M Panthers 55 @ Texas Longhorns 117 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 117,
        players: [
          { name: "David Punch", min: 21, pts: 19, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 8, ftm: 4, fta: 4, composite: 6.89, zScores: { pts: 1.742, reb: 0.674, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 2.682, ftImpact: 1.647, to: -0.054 } },
          { name: "Matas Vokietaitis", min: 21, pts: 15, reb: 6, ast: 2, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 7, composite: 6.22, zScores: { pts: 1.147, reb: 1.024, ast: 0.27, stl: 0.261, blk: 2.474, tpm: -0.644, fgImpact: 1.801, ftImpact: -0.053, to: -0.054 } },
          { name: "Elyjah Freeman", min: 20, pts: 7, reb: 3, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.97, zScores: { pts: -0.044, reb: -0.027, ast: -0.221, stl: 2.151, blk: -0.457, tpm: 0.124, fgImpact: -0.327, ftImpact: 0.823, to: -0.054 } },
          { name: "Isaiah Johnson", min: 21, pts: 18, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 6, fta: 7, composite: 3.75, zScores: { pts: 1.594, reb: 0.674, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.593, ftImpact: 1.414, to: -0.054 } },
          { name: "Austin Goosby", min: 25, pts: 13, reb: 7, ast: 6, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 6, fta: 6, composite: 7.75, zScores: { pts: 0.849, reb: 1.374, ast: 2.235, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.114, ftImpact: 2.47, to: 0.782 } },
          { name: "Coleman Elkins", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.98, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Marcus Spears Jr.", min: 21, pts: 12, reb: 5, ast: 0, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 6, fta: 14, composite: -1.42, zScores: { pts: 0.7, reb: 0.674, ast: -0.713, stl: 1.206, blk: 2.474, tpm: -0.644, fgImpact: 0.919, ftImpact: -5.978, to: -0.054 } },
          { name: "Lewis Obiorah", min: 10, pts: 10, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 0.38, zScores: { pts: 0.402, reb: 0.324, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 2.203, ftImpact: 0, to: -0.054 } },
          { name: "Mantas Laurencikas", min: 5, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.789, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Joe Sterling", min: 19, pts: 8, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.43, zScores: { pts: 0.104, reb: -1.077, ast: 0.761, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.114, ftImpact: 0, to: 0.782 } },
          { name: "Bo Ogden", min: 14, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.491, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "Amari Evans", min: 15, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: 0.37, zScores: { pts: 0.253, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 1.322, ftImpact: -0.233, to: 0.782 } },
          { name: "Anthon McDermott", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401909692",
      line: "Duke Blue Devils 68 @ Texas Tech Red Raiders 48 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Duke", name: "Duke Blue Devils", score: 68,
        players: [
          { name: "Dame Sarr", min: 18, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 3, composite: -0.76, zScores: { pts: -0.342, reb: 0.324, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: 1.235, to: -0.054 } },
          { name: "Cameron Williams", min: 29, pts: 5, reb: 8, ast: 0, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: -0.342, reb: 1.725, ast: -0.713, stl: 0.261, blk: 1.009, tpm: 0.124, fgImpact: -0.327, ftImpact: 0, to: -1.728 } },
          { name: "Joaquim Boumtje Boumtje", min: 16, pts: 6, reb: 6, ast: 1, stl: 0, blk: 3, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 2.13, zScores: { pts: -0.193, reb: 1.024, ast: -0.221, stl: -0.685, blk: 3.94, tpm: 0.124, fgImpact: -0.327, ftImpact: -0.644, to: -0.891 } },
          { name: "John Blackwell", min: 34, pts: 15, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 8, fta: 11, composite: -0.77, zScores: { pts: 1.147, reb: 0.324, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.691, ftImpact: 0.126, to: -0.891 } },
          { name: "Cayden Boozer", min: 35, pts: 17, reb: 2, ast: 7, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 4.29, zScores: { pts: 1.445, reb: -0.377, ast: 2.726, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 1.474, ftImpact: 0.823, to: -1.728 } },
          { name: "Drew Scharnowski", min: 9, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Sebastian Wilkins", min: 20, pts: 8, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 4, composite: 2.64, zScores: { pts: 0.104, reb: 0.674, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0.881, ftImpact: 1.647, to: -0.054 } },
          { name: "Bryson Howard", min: 17, pts: 9, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.47, zScores: { pts: 0.253, reb: 0.324, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 1.66, fgImpact: 0.517, ftImpact: 0, to: -0.891 } },
          { name: "Deron Rippey Jr.", min: 5, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.57, zScores: { pts: -0.64, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: -0.054 } },
          { name: "Caleb Foster", min: 17, pts: 0, reb: 0, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -1.087, reb: -1.077, ast: 0.761, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } }
        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 48,
        players: [
          { name: "Jamichael Stillwell", min: 18, pts: 2, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.43, zScores: { pts: -0.789, reb: -0.027, ast: -0.713, stl: 1.206, blk: 1.009, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: -0.054 } },
          { name: "Darrion Williams", min: 26, pts: 11, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: 0.551, reb: 0.324, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 1.66, fgImpact: -1.861, ftImpact: 0, to: -0.054 } },
          { name: "Donovan Atwell", min: 33, pts: 9, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.99, zScores: { pts: 0.253, reb: -0.027, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 1.66, fgImpact: -0.289, ftImpact: 0, to: 0.782 } },
          { name: "Cruz Davis", min: 31, pts: 2, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.03, zScores: { pts: -0.789, reb: -0.377, ast: 1.252, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -1.17, ftImpact: 0, to: -0.054 } },
          { name: "Dra Gibbs-Lawhorn", min: 37, pts: 22, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 17, ftm: 6, fta: 6, composite: 4.25, zScores: { pts: 2.189, reb: -0.377, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -0.942, ftImpact: 2.47, to: -0.054 } },
          { name: "Bassala Bagayoko", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: -0.054 } },
          { name: "Josiah Moseley", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.49, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.611, ftImpact: 0, to: 0.782 } },
          { name: "Amari Barrett", min: 8, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.23, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: -2.112, to: -0.891 } },
          { name: "Damarion Dennis", min: 19, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -6.25, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.208, ftImpact: -2.112, to: 0.782 } },
          { name: "DaKari Spear", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401921829",
      line: "Milwaukee Panthers 62 @ Vanderbilt Commodores 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MILW", name: "Milwaukee Panthers", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 93,
        players: [
          { name: "Chandler Bing", min: 30, pts: 9, reb: 7, ast: 2, stl: 3, blk: 2, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 4, composite: 3.88, zScores: { pts: 0.253, reb: 1.374, ast: 0.27, stl: 2.151, blk: 2.474, tpm: 0.892, fgImpact: 0.114, ftImpact: -2.756, to: -0.891 } },
          { name: "Sebastian Williams-Adams", min: 22, pts: 11, reb: 6, ast: 1, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.14, zScores: { pts: 0.551, reb: 1.024, ast: -0.221, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: 0.593, ftImpact: -0.644, to: 0.782 } },
          { name: "Berke Buyuktuncel", min: 21, pts: 7, reb: 13, ast: 2, stl: 0, blk: 4, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 6.91, zScores: { pts: -0.044, reb: 3.476, ast: 0.27, stl: -0.685, blk: 5.405, tpm: 0.124, fgImpact: -0.729, ftImpact: 0.823, to: -1.728 } },
          { name: "Ace Glass", min: 25, pts: 10, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: 0.402, reb: -0.027, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -1.056, ftImpact: 0, to: -0.891 } },
          { name: "Tyler Tanner", min: 33, pts: 17, reb: 5, ast: 4, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 16, ftm: 7, fta: 7, composite: 4.08, zScores: { pts: 1.445, reb: 0.674, ast: 1.252, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -2.226, ftImpact: 2.882, to: -0.054 } },
          { name: "Jackson Sheffield", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Ethan Mgbako", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Bangot Dak", min: 18, pts: 14, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 3.62, zScores: { pts: 0.998, reb: 0.674, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 1.66, fgImpact: 0.555, ftImpact: 0.179, to: -0.054 } },
          { name: "T.O. Barrett", min: 12, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -3, zScores: { pts: -0.193, reb: -0.727, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.729, ftImpact: -0.233, to: -0.054 } },
          { name: "Jayden Leverett", min: 16, pts: 8, reb: 11, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3, zScores: { pts: 0.104, reb: 2.775, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.517, ftImpact: 0.823, to: 0.782 } },
          { name: "Mavrick Hawkins", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Ant Brown Jr.", min: 18, pts: 11, reb: 4, ast: 4, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 5, fta: 6, composite: 2.17, zScores: { pts: 0.551, reb: 0.324, ast: 1.252, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -0.691, ftImpact: 1.003, to: -0.891 } }
        ]
      }
    },
      {
      id: "401906777",
      line: "Florida A&M Rattlers 48 @ Florida Gators 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAMU", name: "Florida A&M Rattlers", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 109,
        players: [
          { name: "Alex Condon", min: 25, pts: 7, reb: 12, ast: 9, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 3, fta: 4, composite: 5.92, zScores: { pts: -0.044, reb: 3.126, ast: 3.708, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -1.937, ftImpact: 0.179, to: 0.782 } },
          { name: "Thomas Haugh", min: 23, pts: 11, reb: 6, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 6.34, zScores: { pts: 0.551, reb: 1.024, ast: 0.27, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: 0.555, ftImpact: 0.823, to: 0.782 } },
          { name: "Rueben Chinyelu", min: 24, pts: 23, reb: 10, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 10, fga: 12, ftm: 3, fta: 5, composite: 7.21, zScores: { pts: 2.338, reb: 2.425, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 3.602, ftImpact: -0.877, to: 0.782 } },
          { name: "Urban Klavzar", min: 20, pts: 7, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.044, reb: -0.727, ast: 0.761, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.289, ftImpact: 0, to: 0.782 } },
          { name: "Denzel Aberdeen", min: 28, pts: 12, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 3.97, zScores: { pts: 0.7, reb: -0.727, ast: 0.761, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: 0.114, ftImpact: 1.647, to: 0.782 } },
          { name: "Arturas Butajevas", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: 0.782 } },
          { name: "Jones Lay", min: 13, pts: 8, reb: 8, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.54, zScores: { pts: 0.104, reb: 1.725, ast: 0.27, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.517, ftImpact: 0.823, to: -0.054 } },
          { name: "Viktor Mikic", min: 5, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.2, zScores: { pts: -0.342, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.881, ftImpact: -0.644, to: 0.782 } },
          { name: "CJ Ingram", min: 10, pts: 2, reb: 0, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.789, reb: -1.077, ast: 0.27, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: -0.891 } },
          { name: "Alex Kovatchev", min: 2, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Isaiah Brown", min: 15, pts: 15, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 6, ftm: 1, fta: 2, composite: 2.04, zScores: { pts: 1.147, reb: -0.377, ast: -0.221, stl: -0.685, blk: 1.009, tpm: 0.892, fgImpact: 2.644, ftImpact: -0.644, to: -1.728 } },
          { name: "AJ Brown", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Alex Lloyd", min: 22, pts: 14, reb: 0, ast: 4, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 7.83, zScores: { pts: 0.998, reb: -1.077, ast: 1.252, stl: 2.151, blk: 1.009, tpm: 0.892, fgImpact: 0.995, ftImpact: 0.823, to: 0.782 } }
        ]
      }
    },
      {
      id: "401909748",
      line: "Northern Illinois Huskies 60 @ Arizona Wildcats 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NIU", name: "Northern Illinois Huskies", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Ariz", name: "Arizona Wildcats", score: 91,
        players: [
          { name: "Ugnius Jarusevicius", min: 9, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.087, reb: 0.324, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } },
          { name: "Motiejus Krivas", min: 28, pts: 31, reb: 13, ast: 3, stl: 3, blk: 5, to: 6, tpm: 0, fgm: 6, fga: 7, ftm: 19, fta: 21, composite: 19.86, zScores: { pts: 3.529, reb: 3.476, ast: 0.761, stl: 2.151, blk: 6.871, tpm: -0.644, fgImpact: 2.241, ftImpact: 5.711, to: -4.238 } },
          { name: "Derek Dixon", min: 30, pts: 6, reb: 1, ast: 6, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -0.193, reb: -0.727, ast: 2.235, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -0.729, ftImpact: 0, to: -0.054 } },
          { name: "Caleb Holt", min: 30, pts: 16, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: 1.296, reb: 1.374, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.266, ftImpact: -0.644, to: -1.728 } },
          { name: "JJ Mandaquit", min: 31, pts: 14, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 2.32, zScores: { pts: 0.998, reb: 0.324, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 1.033, ftImpact: 0, to: -0.054 } },
          { name: "Maksim Brnovic", min: 22, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 1.6, zScores: { pts: 0.104, reb: 1.024, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.517, ftImpact: 0.412, to: 0.782 } },
          { name: "Endurance Aiyamenkhue", min: 2, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.4, zScores: { pts: -0.491, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.881, ftImpact: 0, to: 0.782 } },
          { name: "Mabil Mawut", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Evan Otten", min: 10, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 3, composite: -3.46, zScores: { pts: -0.342, reb: 1.024, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.729, ftImpact: -1.7, to: 0.782 } },
          { name: "Joaquin Rigdon", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Jackson Cook", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Cameron Holmes", min: 22, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.25, zScores: { pts: -0.342, reb: 0.324, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.076, ftImpact: 0.412, to: 0.782 } },
          { name: "Bryce James", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.24, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0.823, to: -0.054 } },
          { name: "Addison Arnold", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } }
        ]
      }
    },
      {
      id: "401911216",
      line: "George Washington Revolutionaries 78 @ Utah State Aggies 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 78,
        players: [
          { name: "Lovro Urbiha", min: 32, pts: 10, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.68, zScores: { pts: 0.402, reb: 1.374, ast: 0.761, stl: 1.206, blk: -0.457, tpm: 0.892, fgImpact: 0.555, ftImpact: 0, to: -0.054 } },
          { name: "Dylan James", min: 27, pts: 10, reb: 8, ast: 4, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 10.56, zScores: { pts: 0.402, reb: 1.725, ast: 1.252, stl: 0.261, blk: 5.405, tpm: -0.644, fgImpact: 0.555, ftImpact: 0.823, to: 0.782 } },
          { name: "Omari Witherspoon", min: 27, pts: 10, reb: 9, ast: 3, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 6, ftm: 4, fta: 6, composite: 2.9, zScores: { pts: 0.402, reb: 2.075, ast: 0.761, stl: 2.151, blk: -0.457, tpm: 0.892, fgImpact: -0.729, ftImpact: -0.465, to: -1.728 } },
          { name: "Felix Kossaras", min: 26, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -0.789, reb: -0.027, ast: 0.761, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -2.378, ftImpact: 0, to: -0.054 } },
          { name: "Jean Aranguren", min: 31, pts: 9, reb: 0, ast: 5, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 10, ftm: 2, fta: 4, composite: -5.34, zScores: { pts: 0.253, reb: -1.077, ast: 1.743, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -1.497, ftImpact: -1.289, to: -3.401 } },
          { name: "Ryder Frost", min: 12, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.28, zScores: { pts: 0.253, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: 0.517, ftImpact: 0, to: 0.782 } },
          { name: "Promis N'Landu", min: 15, pts: 4, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.491, reb: -0.727, ast: 0.27, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.937, ftImpact: 0, to: 0.782 } },
          { name: "Andrew Phillips", min: 14, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -0.43, zScores: { pts: 0.253, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.517, ftImpact: -0.644, to: 0.782 } },
          { name: "Terrance Arceneaux", min: 16, pts: 15, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 6.33, zScores: { pts: 1.147, reb: -0.377, ast: 0.27, stl: 1.206, blk: -0.457, tpm: 3.196, fgImpact: 1.398, ftImpact: 0, to: -0.054 } }
        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 66,
        players: [
          { name: "Will Hornseth", min: 24, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 0.36, zScores: { pts: 0.551, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.995, ftImpact: 0.412, to: 0.782 } },
          { name: "Karson Templin", min: 24, pts: 7, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: -0.47, zScores: { pts: -0.044, reb: 1.374, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.289, ftImpact: 0.412, to: -0.891 } },
          { name: "Solomon Callaghan", min: 34, pts: 15, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 5.26, zScores: { pts: 1.147, reb: -1.077, ast: 0.27, stl: 1.206, blk: -0.457, tpm: 3.196, fgImpact: 0.19, ftImpact: 0, to: 0.782 } },
          { name: "Mason Falslev", min: 38, pts: 12, reb: 6, ast: 4, stl: 4, blk: 0, to: 5, tpm: 2, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 2.49, zScores: { pts: 0.7, reb: 1.024, ast: 1.252, stl: 3.097, blk: -0.457, tpm: 0.892, fgImpact: -0.615, ftImpact: 0, to: -3.401 } },
          { name: "Dallin Hall", min: 37, pts: 11, reb: 4, ast: 5, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.99, zScores: { pts: 0.551, reb: 0.324, ast: 1.743, stl: 2.151, blk: -0.457, tpm: 1.66, fgImpact: -0.251, ftImpact: 0, to: -1.728 } },
          { name: "Kingston Tosi", min: 26, pts: 8, reb: 3, ast: 3, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: 1.05, zScores: { pts: 0.104, reb: -0.027, ast: 0.761, stl: -0.685, blk: 2.474, tpm: 0.892, fgImpact: -1.132, ftImpact: -1.289, to: -0.054 } },
          { name: "Connor Turnbull", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.087, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.891 } },
          { name: "Brayden Boe", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.789, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "AJ Bates", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401921726",
      line: "South Carolina Upstate Spartans 69 @ Miami Hurricanes 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UPST", name: "South Carolina Upstate Spartans", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 97,
        players: [
          { name: "Malik Reneau", min: 15, pts: 9, reb: 5, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 2.73, zScores: { pts: 0.253, reb: 0.674, ast: 0.27, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: 0.555, ftImpact: 0.412, to: -0.054 } },
          { name: "Shelton Henderson", min: 19, pts: 27, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 10, fga: 12, ftm: 7, fta: 8, composite: 6.76, zScores: { pts: 2.934, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 3.602, ftImpact: 1.826, to: 0.782 } },
          { name: "Somto Cyril", min: 22, pts: 12, reb: 10, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 5.63, zScores: { pts: 0.7, reb: 2.425, ast: 0.27, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.957, ftImpact: 1.647, to: -0.054 } },
          { name: "Acaden Lewis", min: 28, pts: 11, reb: 4, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.11, zScores: { pts: 0.551, reb: 0.324, ast: 2.235, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0.593, ftImpact: -0.644, to: -0.054 } },
          { name: "Dante Allen", min: 25, pts: 7, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -2.36, zScores: { pts: -0.044, reb: -0.027, ast: 0.761, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.132, ftImpact: 0.823, to: -1.728 } },
          { name: "DeSean Goode", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -0.789, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Caleb Gaskins", min: 27, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: -2.24, zScores: { pts: 0.253, reb: 0.674, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.251, ftImpact: -2.112, to: -0.054 } },
          { name: "Egor Ryzhov", min: 14, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.491, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "Nick Dorn", min: 24, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: 0.402, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.555, ftImpact: 0, to: -0.891 } },
          { name: "Brent Bland", min: 18, pts: 6, reb: 3, ast: 1, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 4.87, zScores: { pts: -0.193, reb: -0.027, ast: -0.221, stl: 2.151, blk: 1.009, tpm: 0.892, fgImpact: 0.479, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401921771",
      line: "South Carolina State Bulldogs 64 @ West Virginia Mountaineers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCST", name: "South Carolina State Bulldogs", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 89,
        players: [
          { name: "Mouhamed Sylla", min: 24, pts: 5, reb: 11, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 0.78, zScores: { pts: -0.342, reb: 2.775, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.076, ftImpact: -0.644, to: -0.054 } },
          { name: "Martin Somerville", min: 34, pts: 13, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 3.01, zScores: { pts: 0.849, reb: -0.027, ast: 1.743, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -1.094, ftImpact: 1.003, to: 0.782 } },
          { name: "Miles Sadler", min: 33, pts: 27, reb: 7, ast: 7, stl: 4, blk: 0, to: 5, tpm: 0, fgm: 8, fga: 12, ftm: 11, fta: 15, composite: 7.85, zScores: { pts: 2.934, reb: 1.374, ast: 2.726, stl: 3.097, blk: -0.457, tpm: -0.644, fgImpact: 1.915, ftImpact: 0.305, to: -3.401 } },
          { name: "Seydou Traore", min: 32, pts: 12, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: 0.7, reb: 0.674, ast: 0.27, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.631, ftImpact: 0, to: -0.891 } },
          { name: "Joson Sanon", min: 36, pts: 11, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.64, zScores: { pts: 0.551, reb: 0.324, ast: 0.27, stl: 1.206, blk: -0.457, tpm: 0.892, fgImpact: 0.555, ftImpact: -0.644, to: -0.054 } },
          { name: "Max Olejasz", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Amadou Seini", min: 21, pts: 17, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 3, fta: 5, composite: 1.1, zScores: { pts: 1.445, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 2.279, ftImpact: -0.877, to: 0.782 } },
          { name: "Aliou Dioum", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.02, zScores: { pts: -0.938, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: -0.644, to: 0.782 } },
          { name: "Jelani McKoy", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Keonte Greybear", min: 13, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 1, composite: -1.11, zScores: { pts: -0.64, reb: -0.377, ast: -0.221, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -1.17, ftImpact: 0.412, to: 0.782 } },
          { name: "MJ Feenane", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.99, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: -2.112, to: 0.782 } }
        ]
      }
    },
      {
      id: "401920814",
      line: "North Florida Ospreys 73 @ Texas A&M Aggies 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNF", name: "North Florida Ospreys", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 95,
        players: [
          { name: "Jalen Shelley", min: 26, pts: 10, reb: 6, ast: 1, stl: 0, blk: 2, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 0.9, zScores: { pts: 0.402, reb: 1.024, ast: -0.221, stl: -0.685, blk: 2.474, tpm: 0.124, fgImpact: 0.152, ftImpact: -0.644, to: -1.728 } },
          { name: "Cade Phillips", min: 23, pts: 14, reb: 10, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 6, fta: 10, composite: 3.13, zScores: { pts: 0.998, reb: 2.425, ast: -0.221, stl: -0.685, blk: 2.474, tpm: -0.644, fgImpact: -0.251, ftImpact: -1.754, to: 0.782 } },
          { name: "Mackenzie Mgbako", min: 25, pts: 23, reb: 14, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 8, fga: 17, ftm: 6, fta: 6, composite: 10.11, zScores: { pts: 2.338, reb: 3.826, ast: -0.713, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: -0.099, ftImpact: 2.47, to: -0.054 } },
          { name: "Jordan Pope", min: 31, pts: 22, reb: 4, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 17, ftm: 3, fta: 3, composite: 7.15, zScores: { pts: 2.189, reb: 0.324, ast: 1.252, stl: 0.261, blk: -0.457, tpm: 1.66, fgImpact: -0.099, ftImpact: 1.235, to: 0.782 } },
          { name: "Rylan Griffen", min: 32, pts: 9, reb: 1, ast: 6, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 9, ftm: 6, fta: 8, composite: 0.68, zScores: { pts: 0.253, reb: -0.727, ast: 2.235, stl: 0.261, blk: 1.009, tpm: 0.124, fgImpact: -2.781, ftImpact: 0.358, to: -0.054 } },
          { name: "Josh Irving", min: 10, pts: 3, reb: 3, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -0.79, zScores: { pts: -0.64, reb: -0.027, ast: -0.713, stl: 0.261, blk: 2.474, tpm: -0.644, fgImpact: 0.038, ftImpact: -0.644, to: -0.891 } },
          { name: "Chris McDermott", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.087, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Zach Clemence", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.208, ftImpact: 0, to: 0.782 } },
          { name: "Neiko Mundey", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Lukas Walls", min: 5, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Tyshawn Archie", min: 25, pts: 11, reb: 8, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 3.71, zScores: { pts: 0.551, reb: 1.725, ast: 0.27, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0.114, ftImpact: 1.003, to: -0.054 } },
          { name: "Jalen Reece", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401919791",
      line: "Le Moyne Dolphins 66 @ Notre Dame Fighting Irish 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LEM", name: "Le Moyne Dolphins", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 81,
        players: [
          { name: "Brady Koehler", min: 27, pts: 7, reb: 10, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 3, fta: 4, composite: -1.35, zScores: { pts: -0.044, reb: 2.425, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -2.34, ftImpact: 0.179, to: -0.054 } },
          { name: "Logan Duncomb", min: 23, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 7, composite: -5.24, zScores: { pts: 0.402, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.555, ftImpact: -4.457, to: -0.054 } },
          { name: "Ethan Roberts", min: 24, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: -3.01, zScores: { pts: -0.044, reb: -0.727, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.327, ftImpact: -0.233, to: -0.891 } },
          { name: "Braeden Smith", min: 28, pts: 12, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 2.79, zScores: { pts: 0.7, reb: -0.027, ast: 0.761, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: 0.593, ftImpact: -0.233, to: -0.054 } },
          { name: "Braeden Shrewsberry", min: 27, pts: 19, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 4.6, zScores: { pts: 1.742, reb: -0.027, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 3.196, fgImpact: 0.631, ftImpact: 0.823, to: -0.891 } },
          { name: "Bryce Ruglass Dortch", min: 14, pts: 6, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 3, composite: 0.77, zScores: { pts: -0.193, reb: -0.377, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: 0.881, ftImpact: -0.233, to: 0.782 } },
          { name: "Yoro Diallo", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Gan-Erdene Solongo", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.38, zScores: { pts: -0.938, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: -0.644, to: 0.782 } },
          { name: "Nick Shrewsberry", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Devin Brown", min: 10, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.087, reb: -0.027, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: -0.891 } },
          { name: "Brady Stevens", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Jonathan Sanderson", min: 16, pts: 11, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 7, fta: 8, composite: 1.71, zScores: { pts: 0.551, reb: 0.324, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -0.327, ftImpact: 1.826, to: -0.054 } },
          { name: "Logan Imes", min: 20, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -2.59, zScores: { pts: -0.342, reb: 0.674, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.479, ftImpact: -2.112, to: -0.054 } }
        ]
      }
    },
      {
      id: "401928628",
      line: "UIC Flames 71 @ Missouri State Bears 49 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIC", name: "UIC Flames", score: 71,
        players: [
          { name: "DJ Hudson", min: 15, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -1.17, ftImpact: 0, to: -0.891 } },
          { name: "Rashund Washington Jr.", min: 25, pts: 11, reb: 11, ast: 1, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 8.17, zScores: { pts: 0.551, reb: 2.775, ast: -0.221, stl: 2.151, blk: 1.009, tpm: 0.124, fgImpact: 0.995, ftImpact: 0, to: 0.782 } },
          { name: "Mekhi Lowery", min: 27, pts: 4, reb: 4, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.28, zScores: { pts: -0.491, reb: 0.324, ast: 0.27, stl: 0.261, blk: 3.94, tpm: -0.644, fgImpact: -0.327, ftImpact: 0, to: -0.054 } },
          { name: "Benny Gealer", min: 26, pts: 13, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: 2.15, zScores: { pts: 0.849, reb: -0.377, ast: 0.761, stl: 1.206, blk: -0.457, tpm: 1.66, fgImpact: -2.264, ftImpact: 0.823, to: -0.054 } },
          { name: "Gabe Cupps", min: 26, pts: 10, reb: 5, ast: 2, stl: 7, blk: 1, to: 3, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 6.91, zScores: { pts: 0.402, reb: 0.674, ast: 0.27, stl: 5.933, blk: 1.009, tpm: -0.644, fgImpact: 0.995, ftImpact: 0, to: -1.728 } },
          { name: "Dikembe Shaw", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.64, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.767, ftImpact: 0, to: 0.782 } },
          { name: "Nano Barrantes", min: 14, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -1.06, zScores: { pts: -0.193, reb: -0.027, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.479, ftImpact: -0.233, to: -0.054 } },
          { name: "Lucas Scroggins", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: 0.782 } },
          { name: "Jayce Nathaniel", min: 23, pts: 11, reb: 9, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 2, composite: 2.12, zScores: { pts: 0.551, reb: 2.075, ast: -0.221, stl: -0.685, blk: 1.009, tpm: 0.124, fgImpact: 0.593, ftImpact: -2.112, to: 0.782 } },
          { name: "Mario Wooden Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Elijah Garrett", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Ahmad Henderson II", min: 25, pts: 9, reb: 1, ast: 3, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 0.59, zScores: { pts: 0.253, reb: -0.727, ast: 0.761, stl: 2.151, blk: -0.457, tpm: 0.124, fgImpact: -1.459, ftImpact: 0, to: -0.054 } }
        ]
      },
      home: {
        abbr: "MOST", name: "Missouri State Bears", score: 49,
        players: [

        ]
      }
    },
      {
      id: "401919027",
      line: "UNC Asheville Bulldogs 55 @ UAB Blazers 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCA", name: "UNC Asheville Bulldogs", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 65,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 28, pts: 15, reb: 12, ast: 0, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 7, fga: 10, ftm: 1, fta: 2, composite: 2.96, zScores: { pts: 1.147, reb: 3.126, ast: -0.713, stl: 1.206, blk: 1.009, tpm: -0.644, fgImpact: 1.877, ftImpact: -0.644, to: -3.401 } },
          { name: "Tim Holliday", min: 21, pts: 4, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.95, zScores: { pts: -0.491, reb: -1.077, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -1.132, ftImpact: 0, to: 0.782 } },
          { name: "Jeremy Elyzee", min: 33, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.193, reb: -0.377, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.517, ftImpact: 0, to: -0.054 } },
          { name: "Salim London", min: 37, pts: 15, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 5.52, zScores: { pts: 1.147, reb: 0.324, ast: 1.252, stl: 1.206, blk: -0.457, tpm: 0.892, fgImpact: 0.19, ftImpact: 0.179, to: 0.782 } },
          { name: "Deuce Jones", min: 34, pts: 10, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 4, fta: 6, composite: -0.22, zScores: { pts: 0.402, reb: 0.324, ast: 1.252, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -1.535, ftImpact: -0.465, to: -0.891 } },
          { name: "Aleks Alston", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Antallah Sandlin-El", min: 17, pts: 6, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: -0.193, reb: 1.725, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.691, ftImpact: 0, to: 0.782 } },
          { name: "Korie Corbett", min: 16, pts: 3, reb: 0, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.52, zScores: { pts: -0.64, reb: -1.077, ast: -0.713, stl: 1.206, blk: 1.009, tpm: -0.644, fgImpact: 0.038, ftImpact: -0.644, to: -0.054 } },
          { name: "T.J. Caldwell", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.491, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.729, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401911343",
      line: "Eastern Kentucky Colonels 95 @ Air Force Falcons 111 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "EKU", name: "Eastern Kentucky Colonels", score: 95,
        players: [

        ]
      },
      home: {
        abbr: "AF", name: "Air Force Falcons", score: 111,
        players: [
          { name: "Lucas Hobin", min: 29, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 0.91, zScores: { pts: 0.7, reb: 1.024, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: 0.555, ftImpact: 0.412, to: -2.564 } },
          { name: "Caleb Walker", min: 34, pts: 27, reb: 12, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 10, fga: 12, ftm: 7, fta: 9, composite: 10.41, zScores: { pts: 2.934, reb: 3.126, ast: 0.761, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 3.602, ftImpact: 0.77, to: -0.891 } },
          { name: "Josh Gatete", min: 23, pts: 7, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: 2.46, zScores: { pts: -0.044, reb: 1.725, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -0.327, ftImpact: -0.644, to: 0.782 } },
          { name: "Grant Best", min: 32, pts: 16, reb: 5, ast: 11, stl: 4, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 11, ftm: 5, fta: 5, composite: 8.71, zScores: { pts: 1.296, reb: 0.674, ast: 4.691, stl: 3.097, blk: -0.457, tpm: 0.124, fgImpact: -0.213, ftImpact: 2.059, to: -2.564 } },
          { name: "Kam Sanders", min: 32, pts: 29, reb: 8, ast: 1, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 8, fga: 19, ftm: 11, fta: 14, composite: 4.79, zScores: { pts: 3.231, reb: 1.725, ast: -0.221, stl: 0.261, blk: 1.009, tpm: 0.892, fgImpact: -0.904, ftImpact: 1.361, to: -2.564 } },
          { name: "Eli Robinson", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Ethan Greenberg", min: 17, pts: 10, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: 0.402, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -0.251, ftImpact: 0, to: 0.782 } },
          { name: "Justin Hinds", min: 3, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -0.789, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Elliott Taite", min: 11, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.193, reb: -0.377, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "A.J. Patterson", min: 17, pts: 0, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -4.01, zScores: { pts: -1.087, reb: -0.727, ast: 0.27, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: -2.112, to: -0.054 } }
        ]
      }
    },
      {
      id: "401909757",
      line: "Ozarks (MO) Bobcats 49 @ Baylor Bears 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COFO", name: "Ozarks (MO) Bobcats", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: 83,
        players: [
          { name: "Elijah Williams", min: 16, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 6, composite: -4.66, zScores: { pts: 0.253, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.517, ftImpact: -4.868, to: 0.782 } },
          { name: "Juslin Bodo Bodo", min: 14, pts: 11, reb: 4, ast: 1, stl: 3, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: 4.47, zScores: { pts: 0.551, reb: 0.324, ast: -0.221, stl: 2.151, blk: 2.474, tpm: -0.644, fgImpact: 2.203, ftImpact: -0.644, to: -1.728 } },
          { name: "Brett Decker Jr.", min: 26, pts: 6, reb: 6, ast: 0, stl: 3, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: 0.94, zScores: { pts: -0.193, reb: 1.024, ast: -0.713, stl: 2.151, blk: 1.009, tpm: 0.892, fgImpact: -2.34, ftImpact: 0, to: -0.891 } },
          { name: "Dylan Mingo", min: 32, pts: 6, reb: 8, ast: 8, stl: 6, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: 5.75, zScores: { pts: -0.193, reb: 1.725, ast: 3.217, stl: 4.987, blk: -0.457, tpm: -0.644, fgImpact: 0.114, ftImpact: -2.112, to: -0.891 } },
          { name: "Kayden Mingo", min: 20, pts: 6, reb: 1, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.193, reb: -0.727, ast: 1.743, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.691, ftImpact: 0, to: -0.054 } },
          { name: "Evan Chatman", min: 19, pts: 8, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 3.46, zScores: { pts: 0.104, reb: -0.027, ast: -0.713, stl: 1.206, blk: 1.009, tpm: -0.644, fgImpact: 0.919, ftImpact: 0.823, to: 0.782 } },
          { name: "Maikcol Perez", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.49, zScores: { pts: -0.64, reb: -0.377, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.441, ftImpact: -0.644, to: -1.728 } },
          { name: "Tegra Makabu", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Mayo Soyoye", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.208, ftImpact: 0, to: 0.782 } },
          { name: "Caden Powell", min: 16, pts: 4, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -2.3, zScores: { pts: -0.491, reb: 1.024, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.881, ftImpact: -2.112, to: -0.054 } },
          { name: "Drew Perry", min: 6, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.67, zScores: { pts: -0.938, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: -0.644, to: 0.782 } },
          { name: "Isaac Williams IV", min: 19, pts: 20, reb: 1, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 10, ftm: 6, fta: 6, composite: 5.63, zScores: { pts: 1.891, reb: -0.727, ast: 1.743, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 1.877, ftImpact: 2.47, to: -1.728 } },
          { name: "Andre Iguodala II", min: 6, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.193, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.517, ftImpact: 0, to: 0.782 } },
          { name: "James Goodis", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.64, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401925735",
      line: "Detroit Mercy Titans 74 @ Michigan Wolverines 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DETM", name: "Detroit Mercy Titans", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 106,
        players: [
          { name: "Quinn Costello", min: 30, pts: 20, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 7.58, zScores: { pts: 1.891, reb: 1.725, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 3.963, fgImpact: 1.071, ftImpact: 0, to: 0.782 } },
          { name: "Jalen Reed", min: 15, pts: 13, reb: 3, ast: 0, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 7, composite: -2.5, zScores: { pts: 0.849, reb: -0.027, ast: -0.713, stl: -0.685, blk: 2.474, tpm: -0.644, fgImpact: 1.801, ftImpact: -2.989, to: -2.564 } },
          { name: "Roddy Gayle Jr.", min: 25, pts: 14, reb: 6, ast: 1, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 8, ftm: 2, fta: 4, composite: 0.41, zScores: { pts: 0.998, reb: 1.024, ast: -0.221, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: 1.839, ftImpact: -1.289, to: -2.564 } },
          { name: "Trey McKenney", min: 33, pts: 8, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 1.58, zScores: { pts: 0.104, reb: -0.027, ast: 2.235, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.497, ftImpact: 0.823, to: 0.782 } },
          { name: "Elliot Cadeau", min: 31, pts: 30, reb: 7, ast: 10, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 9, fga: 14, ftm: 11, fta: 13, composite: 16.03, zScores: { pts: 3.38, reb: 1.374, ast: 4.2, stl: 3.097, blk: -0.457, tpm: 0.124, fgImpact: 1.953, ftImpact: 2.417, to: -0.054 } },
          { name: "Oscar Goodman", min: 16, pts: 7, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 5, fta: 6, composite: -0.5, zScores: { pts: -0.044, reb: -0.027, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -0.767, ftImpact: 1.003, to: -0.054 } },
          { name: "Harrison Hochberg", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Marcus Moller", min: 10, pts: 4, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.491, reb: -1.077, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "Ricky Liburd", min: 14, pts: 0, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -1.087, reb: 0.674, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Malachi Brown", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Howard Eisley Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Joseph Hartman", min: 6, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.59, zScores: { pts: -0.64, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: -0.644, to: 0.782 } },
          { name: "Kenny Noland", min: 13, pts: 5, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -0.342, reb: -0.377, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.729, ftImpact: 0, to: -0.891 } }
        ]
      }
    },
      {
      id: "401917677",
      line: "San Francisco Dons 48 @ Tulsa Golden Hurricane 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USF", name: "San Francisco Dons", score: 48,
        players: [
          { name: "Ziga Daneu", min: 15, pts: 5, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -1.55, zScores: { pts: -0.342, reb: -0.027, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.767, ftImpact: 0.179, to: -0.054 } },
          { name: "Ismaila Diagne", min: 29, pts: 8, reb: 7, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: 4.44, zScores: { pts: 0.104, reb: 1.374, ast: -0.221, stl: 0.261, blk: 3.94, tpm: -0.644, fgImpact: 0.957, ftImpact: -2.112, to: 0.782 } },
          { name: "Andrew Hilman", min: 23, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -5.92, zScores: { pts: -0.789, reb: 0.324, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.611, ftImpact: -1.289, to: -0.054 } },
          { name: "Dylan Bordon", min: 37, pts: 19, reb: 2, ast: 6, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 12, ftm: 4, fta: 6, composite: 4.19, zScores: { pts: 1.742, reb: -0.377, ast: 2.235, stl: 1.206, blk: -0.457, tpm: 0.124, fgImpact: 1.071, ftImpact: -0.465, to: -0.891 } },
          { name: "Yoav Vitlem", min: 25, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -5.36, zScores: { pts: -0.342, reb: -0.027, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.937, ftImpact: -0.644, to: -0.891 } },
          { name: "Jaroslavs Pihtovs", min: 17, pts: 0, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -2.6, zScores: { pts: -1.087, reb: -0.027, ast: -0.713, stl: -0.685, blk: 2.474, tpm: -0.644, fgImpact: -0.805, ftImpact: -1.056, to: -0.054 } },
          { name: "Dashel Wiley", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Adam Tyson", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Jaylen Hunter-Coleman", min: 20, pts: 0, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: -0.685, blk: 2.474, tpm: -0.644, fgImpact: -1.208, ftImpact: 0, to: -0.054 } },
          { name: "Wisdom Fode", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Abdul Bashir", min: 19, pts: 6, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.193, reb: 1.374, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -2.34, ftImpact: 0, to: -0.054 } },
          { name: "Aidan Braccia", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.64, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.365, ftImpact: 0, to: 0.782 } }
        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 77,
        players: [
          { name: "Macon Emory", min: 16, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -0.98, zScores: { pts: -0.044, reb: 1.024, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -1.132, ftImpact: -0.644, to: 0.782 } },
          { name: "Chris Loofe", min: 25, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: -1.42, zScores: { pts: 0.253, reb: -0.027, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.094, ftImpact: 0.179, to: 0.782 } },
          { name: "Jaylen Lawal", min: 25, pts: 12, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 12, ftm: 4, fta: 4, composite: 1.7, zScores: { pts: 0.7, reb: 1.725, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -2.302, ftImpact: 1.647, to: -0.054 } },
          { name: "Myles Rigsby", min: 31, pts: 12, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: 3.36, zScores: { pts: 0.7, reb: 0.324, ast: -0.221, stl: 2.151, blk: -0.457, tpm: 1.66, fgImpact: 0.957, ftImpact: -1.7, to: -0.054 } },
          { name: "Jeremiah Johnson", min: 27, pts: 9, reb: 4, ast: 10, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: 1.72, zScores: { pts: 0.253, reb: 0.324, ast: 4.2, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.691, ftImpact: -1.289, to: -0.054 } },
          { name: "Derelle Desire", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Aleksa Dimitrijevic", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.789, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Kaleb Banks", min: 22, pts: 14, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 3, zScores: { pts: 0.998, reb: 0.674, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.19, ftImpact: 0.823, to: 0.782 } },
          { name: "Denton Forsythe", min: 13, pts: 0, reb: 1, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -1.087, reb: -0.727, ast: 2.235, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: -0.054 } },
          { name: "Brent Moss", min: 2, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -1.087, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Leon Sifferlin", min: 2, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Kobi Williams", min: 16, pts: 7, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.18, zScores: { pts: -0.044, reb: -1.077, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 1.322, ftImpact: 0, to: 0.782 } },
          { name: "Mike Williams III", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401917583",
      line: "Boise State Broncos 75 @ Santa Clara Broncos 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bois", name: "Boise State Broncos", score: 75,
        players: [
          { name: "Dovydas Butka", min: 33, pts: 17, reb: 9, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: -0.27, zScores: { pts: 1.445, reb: 2.075, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 1.915, ftImpact: -0.644, to: -2.564 } },
          { name: "Spencer Ahrens", min: 30, pts: 13, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 14, ftm: 2, fta: 3, composite: 0.63, zScores: { pts: 0.849, reb: -0.377, ast: -0.221, stl: 0.261, blk: 1.009, tpm: 1.66, fgImpact: -2.264, ftImpact: -0.233, to: -0.054 } },
          { name: "Aginaldo Neto", min: 22, pts: 5, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -0.342, reb: -0.377, ast: 0.761, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -1.535, ftImpact: 0, to: -0.891 } },
          { name: "Julian Bowie", min: 16, pts: 8, reb: 0, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: -2.09, zScores: { pts: 0.104, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.327, ftImpact: 1.235, to: -1.728 } },
          { name: "Damari Wheeler-Thomas", min: 33, pts: 15, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 7, fta: 8, composite: 3.53, zScores: { pts: 1.147, reb: 1.374, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -0.289, ftImpact: 1.826, to: -0.054 } },
          { name: "Kaur Tomann", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Pearson Carmichael", min: 17, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: 0.7, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.593, ftImpact: 0, to: -0.054 } },
          { name: "Lamar Washington", min: 33, pts: 4, reb: 8, ast: 8, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: 3.13, zScores: { pts: -0.491, reb: 1.725, ast: 3.217, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.767, ftImpact: 0.412, to: -0.891 } },
          { name: "Ty Rodgers", min: 10, pts: 1, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.54, zScores: { pts: -0.938, reb: -1.077, ast: 0.761, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: -0.644, to: -0.054 } }
        ]
      },
      home: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 83,
        players: [
          { name: "Elijah Mahi", min: 29, pts: 12, reb: 4, ast: 7, stl: 3, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 6.73, zScores: { pts: 0.7, reb: 0.324, ast: 2.726, stl: 2.151, blk: -0.457, tpm: 2.428, fgImpact: -0.251, ftImpact: 0, to: -0.891 } },
          { name: "Sidi Gueye", min: 18, pts: 0, reb: 11, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: 1.91, zScores: { pts: -1.087, reb: 2.775, ast: -0.221, stl: -0.685, blk: 3.94, tpm: -0.644, fgImpact: 0, ftImpact: -2.112, to: -0.054 } },
          { name: "Brad Longcor III", min: 24, pts: 24, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 9, fga: 14, ftm: 4, fta: 4, composite: 7.46, zScores: { pts: 2.487, reb: -0.377, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: 1.953, ftImpact: 1.647, to: 0.782 } },
          { name: "Jake Ensminger", min: 34, pts: 4, reb: 6, ast: 1, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -3.32, zScores: { pts: -0.491, reb: 1.024, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -1.573, ftImpact: 0.823, to: -2.564 } },
          { name: "Fedor Zugic", min: 25, pts: 8, reb: 1, ast: 2, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: 0.104, reb: -0.727, ast: 0.27, stl: 1.206, blk: 1.009, tpm: 0.892, fgImpact: -0.691, ftImpact: 0, to: -0.891 } },
          { name: "Noah Badibanga", min: 4, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.58, zScores: { pts: -0.491, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0.823, to: 0.782 } },
          { name: "Chris Tadjo", min: 19, pts: 16, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 3, composite: 2.2, zScores: { pts: 1.296, reb: 1.374, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 1.474, ftImpact: -0.233, to: 0.782 } },
          { name: "KJ Cochran", min: 25, pts: 9, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: 0.253, reb: 0.674, ast: 1.252, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -1.459, ftImpact: 0, to: -0.891 } },
          { name: "Thierry Darlan", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -6.45, zScores: { pts: -0.938, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: -0.644, to: -0.891 } },
          { name: "David Castillo", min: 15, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.342, reb: -0.727, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.729, ftImpact: 0, to: -0.891 } }
        ]
      }
    },
      {
      id: "401920408",
      line: "VMI Keydets 54 @ Virginia Tech Hokies 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VMI", name: "VMI Keydets", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 77,
        players: [
          { name: "Miles Heide", min: 25, pts: 4, reb: 9, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: 2.32, zScores: { pts: -0.491, reb: 2.075, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -1.611, ftImpact: 1.647, to: 0.782 } },
          { name: "Amani Hansberry", min: 25, pts: 11, reb: 2, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 1.47, zScores: { pts: 0.551, reb: -0.377, ast: 0.27, stl: 1.206, blk: 1.009, tpm: -0.644, fgImpact: 0.995, ftImpact: -0.644, to: -0.891 } },
          { name: "Butta Johnson", min: 27, pts: 18, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 11, ftm: 1, fta: 1, composite: 4.25, zScores: { pts: 1.594, reb: 0.324, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 3.196, fgImpact: 0.631, ftImpact: 0.412, to: -0.054 } },
          { name: "Ben Hammond", min: 30, pts: 14, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 5.31, zScores: { pts: 0.998, reb: 0.324, ast: 1.252, stl: 1.206, blk: -0.457, tpm: 1.66, fgImpact: 0.19, ftImpact: -0.644, to: 0.782 } },
          { name: "Isaiah Elohim", min: 30, pts: 15, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 1.57, zScores: { pts: 1.147, reb: 0.324, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.631, ftImpact: -0.644, to: -0.891 } },
          { name: "Sin'Cere Jones", min: 10, pts: 2, reb: 1, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: -0.767, ftImpact: 0, to: 0.782 } },
          { name: "Kuol Atak", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Musa Sagnia", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Solomon Davis", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "James Caldarella", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Eltayeb Eltayeb", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: -0.054 } },
          { name: "Ethan Copeland", min: 1, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.64, reb: -1.077, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Ned Hull", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Jaylen Curry", min: 19, pts: 2, reb: 1, ast: 5, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: -0.789, reb: -0.727, ast: 1.743, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: -1.728 } },
          { name: "Tyler Johnson", min: 20, pts: 8, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: -1.02, zScores: { pts: 0.104, reb: 0.674, ast: 0.27, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.114, ftImpact: -1.289, to: -0.054 } }
        ]
      }
    },
      {
      id: "401920347",
      line: "California Baptist Lancers 70 @ Purdue Boilermakers 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CBU", name: "California Baptist Lancers", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 108,
        players: [
          { name: "Caden Pierce", min: 22, pts: 7, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.63, zScores: { pts: -0.044, reb: 0.324, ast: -0.221, stl: 1.206, blk: -0.457, tpm: 0.124, fgImpact: 0.919, ftImpact: 0, to: 0.782 } },
          { name: "Daniel Jacobsen", min: 20, pts: 12, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 6, composite: 1.9, zScores: { pts: 0.7, reb: -0.027, ast: 0.27, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.957, ftImpact: -0.465, to: 0.782 } },
          { name: "C.J. Cox", min: 27, pts: 32, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 9, fgm: 11, fga: 17, ftm: 1, fta: 1, composite: 12.89, zScores: { pts: 3.678, reb: 1.024, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 6.267, fgImpact: 2.431, ftImpact: 0.412, to: -0.054 } },
          { name: "Antione West Jr", min: 27, pts: 14, reb: 4, ast: 8, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 7.2, zScores: { pts: 0.998, reb: 0.324, ast: 3.217, stl: -0.685, blk: -0.457, tpm: 2.428, fgImpact: 0.593, ftImpact: 0, to: 0.782 } },
          { name: "Jack Benter", min: 23, pts: 3, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 1, composite: -2.35, zScores: { pts: -0.64, reb: 1.024, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.573, ftImpact: 0.412, to: -0.054 } },
          { name: "Enzo Shahrvin", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Rivers Knight", min: 3, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Sam King", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Raleigh Burgess", min: 13, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: 3.6, zScores: { pts: 0.551, reb: -0.027, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 1.763, ftImpact: 0.823, to: 0.782 } },
          { name: "Sinan Huan", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Omer Mayer", min: 16, pts: 10, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 3.8, zScores: { pts: 0.402, reb: 0.674, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.114, ftImpact: 0.823, to: 0.782 } },
          { name: "Jacob Webber", min: 8, pts: 9, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -0.37, zScores: { pts: 0.253, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: 0.919, ftImpact: -1.056, to: 0.782 } },
          { name: "Jack Lusk", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Jace Rayl", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Gicarri Harris", min: 25, pts: 10, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 1.81, zScores: { pts: 0.402, reb: 0.674, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -1.056, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401909781",
      line: "Northern Arizona Lumberjacks 52 @ Iowa State Cyclones 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NAU", name: "Northern Arizona Lumberjacks", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 75,
        players: [
          { name: "Tre Singleton", min: 21, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 6, composite: -4.55, zScores: { pts: -0.491, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: -0.465, to: -0.054 } },
          { name: "Blake Buchanan", min: 38, pts: 8, reb: 7, ast: 0, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: -0.49, zScores: { pts: 0.104, reb: 1.374, ast: -0.713, stl: 3.097, blk: -0.457, tpm: -0.644, fgImpact: -0.251, ftImpact: -2.112, to: -0.891 } },
          { name: "Ryan Prather Jr.", min: 32, pts: 16, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: 4.29, zScores: { pts: 1.296, reb: -0.027, ast: 0.27, stl: 1.206, blk: -0.457, tpm: 1.66, fgImpact: -0.615, ftImpact: 0.179, to: 0.782 } },
          { name: "Tamin Lipsey", min: 35, pts: 11, reb: 2, ast: 8, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 3.59, zScores: { pts: 0.551, reb: -0.377, ast: 3.217, stl: 3.097, blk: -0.457, tpm: -0.644, fgImpact: -0.251, ftImpact: 0.179, to: -1.728 } },
          { name: "Leon Bond III", min: 20, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 3, fta: 4, composite: -3.62, zScores: { pts: -0.64, reb: -0.027, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -2.013, ftImpact: 0.179, to: -0.054 } },
          { name: "Taj Manning", min: 20, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -1.087, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: -0.054 } },
          { name: "Jaquan Johnson", min: 12, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 6, composite: -2.53, zScores: { pts: 0.104, reb: -0.377, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.327, ftImpact: -1.933, to: 0.782 } },
          { name: "Jamarion Batemon", min: 22, pts: 25, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 8, ftm: 5, fta: 5, composite: 11.22, zScores: { pts: 2.636, reb: -0.027, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 3.963, fgImpact: 2.682, ftImpact: 2.059, to: 0.782 } }
        ]
      }
    },
      {
      id: "401924863",
      line: "Quinnipiac Bobcats 63 @ Pepperdine Waves 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "QUIN", name: "Quinnipiac Bobcats", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 88,
        players: [
          { name: "Petar Majstorovic", min: 27, pts: 13, reb: 4, ast: 3, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 2.55, zScores: { pts: 0.849, reb: 0.324, ast: 0.761, stl: 2.151, blk: -0.457, tpm: 0.124, fgImpact: 0.152, ftImpact: -0.465, to: -0.891 } },
          { name: "Anthony Robinson", min: 25, pts: 11, reb: 7, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 5, fta: 6, composite: 2.76, zScores: { pts: 0.551, reb: 1.374, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.919, ftImpact: 1.003, to: -0.054 } },
          { name: "Evan Haywood", min: 30, pts: 20, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 2.77, zScores: { pts: 1.891, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 3.196, fgImpact: 0.631, ftImpact: 0.179, to: -0.891 } },
          { name: "Jahari Williamson", min: 28, pts: 18, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 7, ftm: 4, fta: 5, composite: 6.14, zScores: { pts: 1.594, reb: -0.727, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 2.428, fgImpact: 1.398, ftImpact: 0.591, to: 0.782 } },
          { name: "Will McClendon", min: 28, pts: 3, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: -0.64, reb: 0.674, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Oliver Kanden", min: 11, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Faruk Biberovic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Alex Constanza", min: 17, pts: 13, reb: 5, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.19, zScores: { pts: 0.849, reb: 0.674, ast: 0.761, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 1.033, ftImpact: 0, to: -0.054 } },
          { name: "Youri Fritz", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -1.087, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: 0.782 } },
          { name: "Dontae Russo-Nance", min: 22, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.193, reb: 1.024, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.517, ftImpact: 0, to: -1.728 } },
          { name: "Oren Sahar", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Anto Balian", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "David Mager", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401924725",
      line: "Cornell Big Red 66 @ Monmouth Hawks 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Corn", name: "Cornell Big Red", score: 66,
        players: [
          { name: "Quinn Gibson", min: 25, pts: 9, reb: 4, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 1.48, zScores: { pts: 0.253, reb: 0.324, ast: -0.221, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: 0.555, ftImpact: 0.412, to: -0.891 } },
          { name: "Mikehi Williams", min: 27, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.342, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -0.729, ftImpact: 0, to: -1.728 } },
          { name: "Kaspar Sepp", min: 26, pts: 6, reb: 8, ast: 4, stl: 1, blk: 1, to: 5, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.193, reb: 1.725, ast: 1.252, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -0.729, ftImpact: 0.823, to: -3.401 } },
          { name: "Mateen Rafiq", min: 25, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 1.4, zScores: { pts: 0.7, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: 0.555, ftImpact: 0.412, to: -0.891 } },
          { name: "Jacob Beccles", min: 28, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: 0.104, reb: -0.027, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.459, ftImpact: 0, to: -0.054 } },
          { name: "Gioacchino Panzini", min: 16, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: -0.789, reb: -0.377, ast: 0.761, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Ian Imegwu", min: 4, pts: 3, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.64, reb: -0.727, ast: -0.221, stl: -0.685, blk: 1.009, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: -0.891 } },
          { name: "Luke Kennevan", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Sage Mateo", min: 16, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.01, zScores: { pts: 0.104, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 1.322, ftImpact: 0, to: 0.782 } },
          { name: "JJ Sanchez", min: 9, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.64, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Ryan Burbach", min: 17, pts: 10, reb: 5, ast: 1, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.91, zScores: { pts: 0.402, reb: 0.674, ast: -0.221, stl: 0.261, blk: 2.474, tpm: 0.892, fgImpact: 0.152, ftImpact: 0, to: -1.728 } }
        ]
      },
      home: {
        abbr: "MONM", name: "Monmouth Hawks", score: 70,
        players: [

        ]
      }
    },
      {
      id: "401922518",
      line: "Bradley Braves 66 @ Northern Iowa Panthers 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brad", name: "Bradley Braves", score: 66,
        players: [
          { name: "Ben Thornbrue", min: 28, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 4, composite: -5.1, zScores: { pts: -0.193, reb: -0.027, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.535, ftImpact: -1.289, to: -0.054 } },
          { name: "Xander Alarie", min: 23, pts: 13, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.92, zScores: { pts: 0.849, reb: 1.024, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 1.66, fgImpact: 0.995, ftImpact: 0, to: 0.782 } },
          { name: "Dimitrije Pavlovic", min: 32, pts: 9, reb: 3, ast: 8, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 1.59, zScores: { pts: 0.253, reb: -0.027, ast: 3.217, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 1.36, ftImpact: -0.644, to: -1.728 } },
          { name: "Timoty van der Knaap", min: 26, pts: 4, reb: 0, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -0.491, reb: -1.077, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.729, ftImpact: 0, to: -1.728 } },
          { name: "Trevon Payton", min: 32, pts: 15, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.51, zScores: { pts: 1.147, reb: -0.027, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 3.196, fgImpact: 0.995, ftImpact: 0, to: -0.891 } },
          { name: "Noah Williams", min: 27, pts: 14, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 4, fta: 5, composite: 3.53, zScores: { pts: 0.998, reb: 0.674, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.957, ftImpact: 0.591, to: 0.782 } },
          { name: "Gustavo Guimaraes", min: 16, pts: 2, reb: 7, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: 1.5, zScores: { pts: -0.789, reb: 1.374, ast: -0.221, stl: -0.685, blk: 3.94, tpm: -0.644, fgImpact: -0.365, ftImpact: -1.056, to: -0.054 } },
          { name: "Max Gaspa", min: 16, pts: 3, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.64, reb: -0.727, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.573, ftImpact: 0, to: -0.054 } }
        ]
      },
      home: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 69,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 32, pts: 17, reb: 5, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 4.21, zScores: { pts: 1.445, reb: 0.674, ast: -0.713, stl: 0.261, blk: 1.009, tpm: 0.124, fgImpact: 1.474, ftImpact: 0.823, to: -0.891 } },
          { name: "Ian Smikle", min: 17, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -0.789, reb: -0.027, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: -0.891 } },
          { name: "Carson Vis", min: 25, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: -0.491, reb: -0.377, ast: 0.761, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.573, ftImpact: 0.823, to: 0.782 } },
          { name: "Greyson Uelmen", min: 30, pts: 22, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 14, ftm: 10, fta: 12, composite: 2.16, zScores: { pts: 2.189, reb: -0.727, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.577, ftImpact: 2.005, to: 0.782 } },
          { name: "Tate McCubbin", min: 26, pts: 12, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 4.2, zScores: { pts: 0.7, reb: 0.324, ast: -0.713, stl: 1.206, blk: -0.457, tpm: 1.66, fgImpact: 0.517, ftImpact: 0.179, to: 0.782 } },
          { name: "Will Gerdes", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } },
          { name: "Jules Isebaert", min: 23, pts: 2, reb: 1, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.76, zScores: { pts: -0.789, reb: -0.727, ast: 1.743, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0.823, to: 0.782 } },
          { name: "Kyle Pock", min: 18, pts: 6, reb: 2, ast: 1, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3.68, zScores: { pts: -0.193, reb: -0.377, ast: -0.221, stl: 2.151, blk: 1.009, tpm: 0.892, fgImpact: 0.479, ftImpact: 0, to: -0.054 } },
          { name: "Jalen Wilson", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.39, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.208, ftImpact: 0, to: 0.782 } },
          { name: "Levi Valdo", min: 11, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.86, zScores: { pts: -0.938, reb: 0.674, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: -0.644, to: -0.054 } },
          { name: "Geon Hutchins", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.22, zScores: { pts: -0.64, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.441, ftImpact: 0, to: 0.782 } },
          { name: "Redek Born", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: -0.054 } }
        ]
      }
    },
      {
      id: "401919038",
      line: "Jacksonville State Gamecocks 80 @ Wichita State Shockers 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JXST", name: "Jacksonville State Gamecocks", score: 80,
        players: [

        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 79,
        players: [
          { name: "Dillon Battie", min: 30, pts: 16, reb: 8, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 7, fta: 9, composite: 2.36, zScores: { pts: 1.296, reb: 1.725, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: -0.251, ftImpact: 0.77, to: -0.891 } },
          { name: "Cyr Malonga", min: 30, pts: 15, reb: 10, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 5, fta: 6, composite: 5.83, zScores: { pts: 1.147, reb: 2.425, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: 1.398, ftImpact: 1.003, to: -0.054 } },
          { name: "Kenyon Giles", min: 26, pts: 9, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: -3.44, zScores: { pts: 0.253, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.094, ftImpact: -0.233, to: -0.054 } },
          { name: "Bryce Heard", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.09, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: -0.644, to: 0.782 } },
          { name: "Jahari Long", min: 25, pts: 0, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.087, reb: -0.377, ast: 1.252, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -2.013, ftImpact: 0, to: -0.054 } },
          { name: "Jaret Valencia", min: 10, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -2.98, zScores: { pts: -0.64, reb: -0.377, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 0.124, fgImpact: -0.365, ftImpact: -2.112, to: 0.782 } },
          { name: "Jordan Frison", min: 29, pts: 7, reb: 2, ast: 4, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.044, reb: -0.377, ast: 1.252, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.114, ftImpact: 0, to: -2.564 } },
          { name: "TJ Williams", min: 21, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 5, fta: 6, composite: 2.49, zScores: { pts: 0.7, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.919, ftImpact: 1.003, to: 0.782 } },
          { name: "Michael Gray Jr.", min: 20, pts: 14, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: -0.81, zScores: { pts: 0.998, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 2.428, fgImpact: 0.995, ftImpact: -2.112, to: -0.891 } }
        ]
      }
    },
      {
      id: "401911247",
      line: "Lafayette Leopards 76 @ Richmond Spiders 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAF", name: "Lafayette Leopards", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Rich", name: "Richmond Spiders", score: 100,
        players: [
          { name: "Jamie Kaiser Jr.", min: 29, pts: 18, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 7.02, zScores: { pts: 1.594, reb: 1.024, ast: -0.221, stl: 1.206, blk: -0.457, tpm: 1.66, fgImpact: 1.033, ftImpact: 1.235, to: -0.054 } },
          { name: "Amon Dorries", min: 29, pts: 9, reb: 8, ast: 13, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 7.36, zScores: { pts: 0.253, reb: 1.725, ast: 5.673, stl: -0.685, blk: 1.009, tpm: 0.124, fgImpact: 0.152, ftImpact: 0, to: -0.891 } },
          { name: "Aiden Argabright", min: 32, pts: 13, reb: 3, ast: 5, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 5.95, zScores: { pts: 0.849, reb: -0.027, ast: 1.743, stl: 0.261, blk: 1.009, tpm: 1.66, fgImpact: 0.957, ftImpact: -1.289, to: 0.782 } },
          { name: "Derin Saran", min: 29, pts: 9, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 2, composite: -0.48, zScores: { pts: 0.253, reb: 1.024, ast: 0.761, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.555, ftImpact: -2.112, to: -0.891 } },
          { name: "Dominick Stewart", min: 32, pts: 27, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 14, ftm: 8, fta: 8, composite: 10.18, zScores: { pts: 2.934, reb: 0.324, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 1.66, fgImpact: 1.109, ftImpact: 3.294, to: 0.782 } },
          { name: "Chad Cook", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -6.7, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: -1.728 } },
          { name: "Andrew Ball", min: 13, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.71, zScores: { pts: -0.193, reb: -0.027, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.881, ftImpact: 0.823, to: 0.782 } },
          { name: "Sam Simmons Jr.", min: 13, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.22, zScores: { pts: 0.104, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 1.322, ftImpact: 0, to: 0.782 } },
          { name: "Will Harper III", min: 1, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Collin Tanner", min: 11, pts: 8, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.5, zScores: { pts: 0.104, reb: -1.077, ast: 0.27, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.919, ftImpact: 0.823, to: 0.782 } }
        ]
      }
    },
      {
      id: "401909715",
      line: "Cleveland State Vikings 49 @ Pittsburgh Panthers 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLE", name: "Cleveland State Vikings", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 92,
        players: [
          { name: "Chase Foster", min: 30, pts: 14, reb: 10, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 4.36, zScores: { pts: 0.998, reb: 2.425, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -0.577, ftImpact: 0.823, to: 0.782 } },
          { name: "Baye Ndongo", min: 23, pts: 13, reb: 9, ast: 1, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 5, composite: 8.18, zScores: { pts: 0.849, reb: 2.075, ast: -0.221, stl: 2.151, blk: 1.009, tpm: -0.644, fgImpact: 0.957, ftImpact: 2.059, to: -0.054 } },
          { name: "Naithan George", min: 30, pts: 15, reb: 5, ast: 10, stl: 3, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 11.05, zScores: { pts: 1.147, reb: 0.674, ast: 4.2, stl: 2.151, blk: -0.457, tpm: 3.196, fgImpact: 0.19, ftImpact: 0, to: -0.054 } },
          { name: "Jonathan Powell", min: 28, pts: 13, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 12, ftm: 2, fta: 4, composite: -2.38, zScores: { pts: 0.849, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: -1.459, ftImpact: -1.289, to: -0.054 } },
          { name: "Jalil Bethea", min: 32, pts: 15, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 1.96, zScores: { pts: 1.147, reb: 0.324, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: -1.056, ftImpact: 1.647, to: -0.891 } },
          { name: "Kraig Gilbert", min: 4, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.087, reb: -0.377, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: -0.054 } },
          { name: "Timofei Rudovskii", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Dominique Diomande", min: 5, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Armani Mighty", min: 15, pts: 0, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: -1.087, reb: 0.674, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Colin Hawkins", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: 0, to: -0.054 } },
          { name: "Macari Moore", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Jermal Jones", min: 6, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.51, zScores: { pts: -0.342, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.076, ftImpact: -0.644, to: 0.782 } },
          { name: "A'lahn Sumler", min: 17, pts: 13, reb: 1, ast: 5, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 5.38, zScores: { pts: 0.849, reb: -0.727, ast: 1.743, stl: 0.261, blk: 1.009, tpm: 0.892, fgImpact: 0.995, ftImpact: 0.412, to: -0.054 } }
        ]
      }
    },
      {
      id: "401906767",
      line: "Alabama Crimson Tide 69 @ Iowa Hawkeyes 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 69,
        players: [
          { name: "London Jemison", min: 32, pts: 4, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -3.21, zScores: { pts: -0.491, reb: 0.674, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.729, ftImpact: -1.056, to: -0.054 } },
          { name: "Drew Fielder", min: 15, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.79, zScores: { pts: -0.64, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.767, ftImpact: -0.644, to: -0.054 } },
          { name: "Brandon Garrison", min: 26, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 2.86, zScores: { pts: 0.998, reb: 0.674, ast: -0.713, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 1.839, ftImpact: -0.644, to: 0.782 } },
          { name: "Amari Allen", min: 36, pts: 23, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 15, ftm: 5, fta: 6, composite: 6.01, zScores: { pts: 2.338, reb: 0.324, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 2.428, fgImpact: -0.137, ftImpact: 1.003, to: -0.054 } },
          { name: "Aden Holloway", min: 37, pts: 17, reb: 2, ast: 4, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 6.66, zScores: { pts: 1.445, reb: -0.377, ast: 1.252, stl: 2.151, blk: -0.457, tpm: 1.66, fgImpact: 1.877, ftImpact: 0, to: -0.891 } },
          { name: "Collins Onyejiaka", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Anderson Diaz", min: 9, pts: 2, reb: 1, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.789, reb: -0.727, ast: -0.221, stl: 2.151, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: -0.891 } },
          { name: "Qayden Samuels", min: 24, pts: 2, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -5.21, zScores: { pts: -0.789, reb: -0.027, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -1.611, ftImpact: -1.289, to: -0.891 } },
          { name: "Cole Cloer", min: 19, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.73, zScores: { pts: -0.491, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.573, ftImpact: -0.644, to: 0.782 } }
        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 76,
        players: [
          { name: "Cooper Koch", min: 38, pts: 18, reb: 5, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 7, fta: 8, composite: 6.26, zScores: { pts: 1.594, reb: 0.674, ast: -0.221, stl: 2.151, blk: -0.457, tpm: 0.124, fgImpact: -0.213, ftImpact: 1.826, to: 0.782 } },
          { name: "Trevin Jirak", min: 30, pts: 12, reb: 7, ast: 3, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 3, composite: 1.04, zScores: { pts: 0.7, reb: 1.374, ast: 0.761, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.555, ftImpact: 1.235, to: -2.564 } },
          { name: "Tate Sage", min: 34, pts: 16, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 8, fta: 10, composite: 2.55, zScores: { pts: 1.296, reb: 1.725, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -0.289, ftImpact: 1.182, to: -0.891 } },
          { name: "Isaia Howard", min: 38, pts: 12, reb: 10, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 3, fta: 6, composite: 1.63, zScores: { pts: 0.7, reb: 2.425, ast: 0.27, stl: 1.206, blk: -0.457, tpm: 0.124, fgImpact: -0.653, ftImpact: -1.933, to: -0.054 } },
          { name: "Kael Combs", min: 25, pts: 11, reb: 1, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: -0.27, zScores: { pts: 0.551, reb: -0.727, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 1.398, ftImpact: 0, to: -1.728 } },
          { name: "Cam Manyawu", min: 11, pts: 4, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.22, zScores: { pts: -0.491, reb: 0.674, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0.823, to: 0.782 } },
          { name: "Jaidyn Coon", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Ty'Reek Coleman", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -5.03, zScores: { pts: -0.64, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0.179, to: -0.891 } },
          { name: "Peyton McCollum", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401929194",
      line: "New Mexico Lobos 83 @ Oregon State Beavers 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NM", name: "New Mexico Lobos", score: 83,
        players: [
          { name: "Fynn Lastring", min: 15, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -1.208, ftImpact: 0, to: 0.782 } },
          { name: "Tunde Vahlberg Fasasi", min: 26, pts: 16, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 9, ftm: 1, fta: 3, composite: 4.21, zScores: { pts: 1.296, reb: -0.027, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 3.196, fgImpact: 0.593, ftImpact: -1.7, to: 0.782 } },
          { name: "Rytis Petraitis", min: 17, pts: 5, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -1.48, zScores: { pts: -0.342, reb: 0.324, ast: 0.761, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: 0.479, ftImpact: -2.756, to: -0.054 } },
          { name: "Uriah Tenette", min: 28, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: -2.97, zScores: { pts: 0.402, reb: -0.377, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.056, ftImpact: -0.644, to: -0.054 } },
          { name: "Jake Hall", min: 38, pts: 25, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 17, ftm: 4, fta: 4, composite: 5.88, zScores: { pts: 2.636, reb: -0.027, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 1.66, fgImpact: 0.745, ftImpact: 1.647, to: -0.891 } },
          { name: "Benjamin Schuch", min: 16, pts: 3, reb: 2, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.59, zScores: { pts: -0.64, reb: -0.377, ast: -0.713, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: -0.054 } },
          { name: "Federico Grani", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Dax Hall", min: 17, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.044, reb: -0.727, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 0.124, fgImpact: 0.517, ftImpact: 0, to: -0.054 } },
          { name: "Hudson Mayes", min: 25, pts: 17, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 1.63, zScores: { pts: 1.445, reb: 1.024, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 1.877, ftImpact: 0.179, to: -0.891 } },
          { name: "Chris Howell", min: 14, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } }
        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 79,
        players: [
          { name: "DeShawn Gory", min: 34, pts: 15, reb: 6, ast: 2, stl: 0, blk: 1, to: 4, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 3.66, zScores: { pts: 1.147, reb: 1.024, ast: 0.27, stl: -0.685, blk: 1.009, tpm: 1.66, fgImpact: 0.152, ftImpact: 1.647, to: -2.564 } },
          { name: "Xavion Staton", min: 20, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 3, composite: -3.01, zScores: { pts: -0.342, reb: 0.674, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.076, ftImpact: -1.7, to: 0.782 } },
          { name: "Dennis Evans", min: 12, pts: 4, reb: 3, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.12, zScores: { pts: -0.491, reb: -0.027, ast: -0.713, stl: 0.261, blk: 2.474, tpm: -0.644, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "Josiah Lake II", min: 38, pts: 15, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: -0.61, zScores: { pts: 1.147, reb: -0.377, ast: 0.27, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.631, ftImpact: 1.235, to: -1.728 } },
          { name: "Daniel Freitag", min: 26, pts: 12, reb: 5, ast: 2, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: -2.87, zScores: { pts: 0.7, reb: 0.674, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.094, ftImpact: 1.003, to: -3.401 } },
          { name: "Peteris Pinnis", min: 10, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.25, zScores: { pts: -0.789, reb: -0.727, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Jemai Lake", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Chris Johnson", min: 22, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 1, composite: -1.11, zScores: { pts: 0.402, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -0.251, ftImpact: -1.056, to: -0.054 } },
          { name: "Legend Smiley", min: 34, pts: 16, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 4.3, zScores: { pts: 1.296, reb: 0.674, ast: -0.713, stl: -0.685, blk: 1.009, tpm: 0.892, fgImpact: 1.877, ftImpact: 0, to: -0.054 } }
        ]
      }
    },
      {
      id: "401913103",
      line: "The Citadel Bulldogs 54 @ North Carolina Tar Heels 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CIT", name: "The Citadel Bulldogs", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 85,
        players: [
          { name: "Maximo Adams", min: 26, pts: 16, reb: 10, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 6.74, zScores: { pts: 1.296, reb: 2.425, ast: -0.221, stl: 0.261, blk: -0.457, tpm: 2.428, fgImpact: 0.228, ftImpact: 0, to: 0.782 } },
          { name: "Jarin Stevenson", min: 27, pts: 14, reb: 2, ast: 1, stl: 1, blk: 3, to: 1, tpm: 4, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 8.77, zScores: { pts: 0.998, reb: -0.377, ast: -0.221, stl: 0.261, blk: 3.94, tpm: 2.428, fgImpact: 1.801, ftImpact: 0, to: -0.054 } },
          { name: "Sayon Keita", min: 17, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } },
          { name: "Matt Able", min: 27, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: 0.104, reb: -0.377, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: -1.899, ftImpact: 0, to: 0.782 } },
          { name: "Terrence Brown", min: 28, pts: 18, reb: 5, ast: 7, stl: 4, blk: 1, to: 0, tpm: 1, fgm: 8, fga: 14, ftm: 1, fta: 2, composite: 10.47, zScores: { pts: 1.594, reb: 0.674, ast: 2.726, stl: 3.097, blk: 1.009, tpm: 0.124, fgImpact: 1.109, ftImpact: -0.644, to: 0.782 } },
          { name: "Alex Samodurov", min: 11, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "John Holbrook", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Cade Bennerman", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Cameron Fens", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.42, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.054 } },
          { name: "Evan Smith", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Isaiah Denis", min: 3, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.342, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.479, ftImpact: 0, to: 0.782 } },
          { name: "Kevin Thomas", min: 8, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 3, composite: -1.9, zScores: { pts: -0.64, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 1.235, to: 0.782 } },
          { name: "Jaydon Young", min: 19, pts: 18, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.34, zScores: { pts: 1.594, reb: -0.727, ast: 0.27, stl: -0.685, blk: -0.457, tpm: 3.963, fgImpact: 1.436, ftImpact: 0, to: -0.054 } },
          { name: "Angelo Brizzi", min: 23, pts: 3, reb: 2, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -0.64, reb: -0.377, ast: 1.743, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: -1.573, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401909805",
      line: "Lindenwood Lions 62 @ Kansas State Wildcats 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIN", name: "Lindenwood Lions", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 89,
        players: [
          { name: "Timo Malovec", min: 27, pts: 14, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 3.25, zScores: { pts: 0.998, reb: 0.674, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.892, fgImpact: 0.631, ftImpact: 0, to: -0.054 } },
          { name: "Brock Vice", min: 24, pts: 24, reb: 8, ast: 3, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 9, fga: 15, ftm: 3, fta: 4, composite: 10.1, zScores: { pts: 2.487, reb: 1.725, ast: 0.761, stl: -0.685, blk: 2.474, tpm: 1.66, fgImpact: 1.55, ftImpact: 0.179, to: -0.054 } },
          { name: "Isaiah Abraham", min: 13, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.491, reb: -0.027, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.076, ftImpact: 0, to: -0.054 } },
          { name: "Brandon Rechsteiner", min: 30, pts: 14, reb: 2, ast: 6, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 7.52, zScores: { pts: 0.998, reb: -0.377, ast: 2.235, stl: 2.151, blk: -0.457, tpm: 2.428, fgImpact: 0.593, ftImpact: 0, to: -0.054 } },
          { name: "Jaden Schutt", min: 29, pts: 5, reb: 4, ast: 4, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 2.74, zScores: { pts: -0.342, reb: 0.324, ast: 1.252, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: -0.767, ftImpact: 0.823, to: -0.891 } },
          { name: "Devin Hutcherson", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.64, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Dez Lindsay", min: 14, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 5, composite: -2.47, zScores: { pts: 0.104, reb: -0.377, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.919, ftImpact: -2.345, to: 0.782 } },
          { name: "Pape N'Diaye", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "JT Rock", min: 12, pts: 12, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.15, zScores: { pts: 0.7, reb: -0.727, ast: -0.221, stl: -0.685, blk: 1.009, tpm: 0.892, fgImpact: 1.398, ftImpact: 0, to: 0.782 } },
          { name: "Jaylen Alexander", min: 21, pts: 1, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -0.24, zScores: { pts: -0.938, reb: -0.027, ast: 2.235, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: -0.644, to: 0.782 } },
          { name: "Andrej Kostic", min: 8, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: -0.054 } },
          { name: "Montana Wheeler", min: 14, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.19, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.767, ftImpact: 0, to: -0.054 } }
        ]
      }
    },
      {
      id: "401922517",
      line: "Belmont Bruins 67 @ Illinois State Redbirds 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Belm", name: "Belmont Bruins", score: 67,
        players: [
          { name: "Eoin Dillon", min: 33, pts: 8, reb: 3, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: 0.104, reb: -0.027, ast: -0.713, stl: 1.206, blk: -0.457, tpm: 0.892, fgImpact: -2.302, ftImpact: 0, to: 0.782 } },
          { name: "Vincent Neugebauer", min: 28, pts: 8, reb: 5, ast: 1, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: 0.104, reb: 0.674, ast: -0.221, stl: 0.261, blk: 1.009, tpm: -0.644, fgImpact: 1.36, ftImpact: 0, to: -2.564 } },
          { name: "Jack Smiley", min: 33, pts: 14, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 1.94, zScores: { pts: 0.998, reb: -0.727, ast: 1.252, stl: 0.261, blk: -0.457, tpm: 0.892, fgImpact: -0.213, ftImpact: 0.823, to: -0.891 } },
          { name: "Jabez Jenkins", min: 17, pts: 10, reb: 1, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -1.81, zScores: { pts: 0.402, reb: -0.727, ast: -0.221, stl: 0.261, blk: 1.009, tpm: 0.124, fgImpact: 0.555, ftImpact: -0.644, to: -2.564 } },
          { name: "Isaiah West", min: 26, pts: 3, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.05, zScores: { pts: -0.64, reb: 0.674, ast: 1.252, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.038, ftImpact: -0.644, to: -0.891 } },
          { name: "Kayden Fish", min: 12, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -3.34, zScores: { pts: -0.342, reb: 0.324, ast: -0.713, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: -1.573, ftImpact: 0.179, to: -0.891 } },
          { name: "Ethan Sage", min: 14, pts: 6, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 1.17, zScores: { pts: -0.193, reb: -0.377, ast: 0.27, stl: -0.685, blk: 1.009, tpm: 0.124, fgImpact: 0.881, ftImpact: -0.644, to: 0.782 } },
          { name: "Matthew Zobrist", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3, zScores: { pts: -0.789, reb: -1.077, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.365, ftImpact: 0, to: 0.782 } },
          { name: "Aleksa Ristic", min: 20, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 4, composite: 2.22, zScores: { pts: 0.551, reb: 0.324, ast: 0.27, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.957, ftImpact: 0.179, to: 0.782 } },
          { name: "Cooper Haynes", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.087, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } }
        ]
      },
      home: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 75,
        players: [
          { name: "Noah Cleveland", min: 24, pts: 5, reb: 6, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: 1.47, zScores: { pts: -0.342, reb: 1.024, ast: -0.713, stl: 0.261, blk: 2.474, tpm: -0.644, fgImpact: -0.729, ftImpact: -0.644, to: 0.782 } },
          { name: "Chase Walker", min: 24, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 5, ftm: 7, fta: 9, composite: -0.42, zScores: { pts: 0.998, reb: -0.377, ast: 1.252, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.517, ftImpact: 0.77, to: -2.564 } },
          { name: "Mason Klabo", min: 30, pts: 7, reb: 7, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 1.93, zScores: { pts: -0.044, reb: 1.374, ast: 0.27, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: -1.937, ftImpact: 0.823, to: -0.891 } },
          { name: "Johnny Kinziger", min: 35, pts: 25, reb: 5, ast: 2, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 10, fga: 15, ftm: 1, fta: 2, composite: 5.83, zScores: { pts: 2.636, reb: 0.674, ast: 0.27, stl: 0.261, blk: -0.457, tpm: 2.428, fgImpact: 2.393, ftImpact: -0.644, to: -1.728 } },
          { name: "Malik Messina-Moore", min: 33, pts: 11, reb: 4, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 1.42, zScores: { pts: 0.551, reb: 0.324, ast: 1.252, stl: 1.206, blk: -0.457, tpm: 0.124, fgImpact: -1.497, ftImpact: 1.647, to: -1.728 } },
          { name: "Nick Allen", min: 8, pts: 3, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.2, zScores: { pts: -0.64, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: 0.441, ftImpact: -0.644, to: 0.782 } },
          { name: "Louie Semona III", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.64, reb: -0.727, ast: -0.221, stl: -0.685, blk: -0.457, tpm: 0.124, fgImpact: 0.038, ftImpact: 0, to: 0.782 } },
          { name: "Isaac Ericksen", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Zaxton King", min: 14, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Deng Garang", min: 24, pts: 7, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 0.7, zScores: { pts: -0.044, reb: -0.377, ast: -0.221, stl: -0.685, blk: 1.009, tpm: -0.644, fgImpact: 0.479, ftImpact: 1.235, to: -0.054 } }
        ]
      }
    },
      {
      id: "401932059",
      line: "Kent State Golden Flashes 65 @ UTEP Miners 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KENT", name: "Kent State Golden Flashes", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: 61,
        players: [
          { name: "Youssouf Traore", min: 22, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 9, fta: 11, composite: -1.83, zScores: { pts: 1.147, reb: -0.027, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0.517, ftImpact: 1.593, to: -2.564 } },
          { name: "Augusto Cassia", min: 16, pts: 5, reb: 8, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 4.36, zScores: { pts: -0.342, reb: 1.725, ast: 0.27, stl: 1.206, blk: 1.009, tpm: 0.124, fgImpact: 0.441, ftImpact: 0.823, to: -0.891 } },
          { name: "Cam McDaniels", min: 31, pts: 19, reb: 1, ast: 2, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 15, ftm: 4, fta: 6, composite: 2.3, zScores: { pts: 1.742, reb: -0.727, ast: 0.27, stl: 2.151, blk: -0.457, tpm: 1.66, fgImpact: -0.98, ftImpact: -0.465, to: -0.891 } },
          { name: "Leif Moeller", min: 33, pts: 9, reb: 1, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 8, ftm: 6, fta: 6, composite: -0.45, zScores: { pts: 0.253, reb: -0.727, ast: 0.27, stl: 0.261, blk: 1.009, tpm: 0.124, fgImpact: -2.378, ftImpact: 2.47, to: -1.728 } },
          { name: "Reese Miller", min: 27, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -3.83, zScores: { pts: -0.342, reb: -0.377, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.573, ftImpact: 0.179, to: 0.782 } },
          { name: "Reid Cason", min: 17, pts: 6, reb: 6, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 5, composite: 2.38, zScores: { pts: -0.193, reb: 1.024, ast: -0.713, stl: 0.261, blk: 2.474, tpm: -0.644, fgImpact: -0.365, ftImpact: 0.591, to: -0.054 } },
          { name: "Isaiah Ward", min: 9, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.31, zScores: { pts: -1.087, reb: -0.377, ast: -0.713, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: -0.891 } },
          { name: "Delano Tarpley", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.087, reb: -0.727, ast: -0.713, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: 0, ftImpact: 0, to: 0.782 } },
          { name: "Ryan Jackson Jr.", min: 15, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.3, zScores: { pts: -1.087, reb: -1.077, ast: -0.713, stl: 1.206, blk: -0.457, tpm: -0.644, fgImpact: -0.805, ftImpact: 0, to: -1.728 } },
          { name: "Donovan Criss", min: 12, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.087, reb: -1.077, ast: -0.221, stl: 0.261, blk: -0.457, tpm: -0.644, fgImpact: -0.403, ftImpact: 0, to: 0.782 } },
          { name: "Jace Whiting", min: 17, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.789, reb: 0.324, ast: -0.221, stl: -0.685, blk: -0.457, tpm: -0.644, fgImpact: -1.17, ftImpact: 0, to: 0.782 } }
        ]
      }
    },
      {
      id: "401918985",
      line: "Virginia Lynchburg Dragons @ East Carolina Pirates (Canceled)",
      completed: false,
      statusText: "Canceled",
      away: {
        abbr: "VUL", name: "Virginia Lynchburg Dragons", score: null,
        players: [

        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: null,
        players: [

        ]
      }
    }
    ]
  },
    "2026-12-22": {
    games: [
      {
      id: "401921813",
      line: "Louisiana Ragin' Cajuns 66 @ LSU Tigers 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UL", name: "Louisiana Ragin' Cajuns", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: 83,
        players: [
          { name: "Saliou Niang", min: 26, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1, zScores: { pts: -0.176, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0.735, to: -0.828 } },
          { name: "Mo Dioubate", min: 28, pts: 15, reb: 12, ast: 0, stl: 2, blk: 5, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 5, fta: 10, composite: 7.01, zScores: { pts: 1.14, reb: 3.16, ast: -0.781, stl: 1.283, blk: 5.632, tpm: -0.601, fgImpact: 0.617, ftImpact: -3.453, to: 0.014 } },
          { name: "Brice Dessert", min: 22, pts: 13, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 3, fta: 6, composite: 1.79, zScores: { pts: 0.848, reb: 0.316, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 2.141, ftImpact: -2.072, to: 0.856 } },
          { name: "Donovan Dent", min: 38, pts: 13, reb: 1, ast: 10, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: 2.15, zScores: { pts: 0.848, reb: -0.75, ast: 4.643, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 1.426, ftImpact: -1.749, to: -1.67 } },
          { name: "Skyy Clark", min: 29, pts: 8, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: 0.85, zScores: { pts: 0.116, reb: 0.316, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.094, ftImpact: -0.323, to: 0.014 } },
          { name: "Michael Ruzic", min: 21, pts: 14, reb: 7, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 2.24, zScores: { pts: 0.994, reb: 1.382, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.998, ftImpact: -1.381, to: 0.014 } },
          { name: "Abdi Bashir Jr.", min: 18, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 1.7, zScores: { pts: 0.409, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.903, ftImpact: 0.735, to: 0.856 } },
          { name: "Divine Ugochukwu", min: 18, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: -0.828 } }
        ]
      }
    },
      {
      id: "401925759",
      line: "Oakland Golden Grizzlies 57 @ Michigan State Spartans 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OAK", name: "Oakland Golden Grizzlies", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 100,
        players: [
          { name: "Jordan Scott", min: 25, pts: 21, reb: 2, ast: 3, stl: 0, blk: 2, to: 0, tpm: 7, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 11.08, zScores: { pts: 2.018, reb: -0.395, ast: 0.846, stl: -0.708, blk: 1.942, tpm: 5.048, fgImpact: 1.473, ftImpact: 0, to: 0.856 } },
          { name: "Coen Carr", min: 21, pts: 7, reb: 4, ast: 5, stl: 1, blk: 3, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 6.04, zScores: { pts: -0.03, reb: 0.316, ast: 1.931, stl: 0.287, blk: 3.172, tpm: 0.206, fgImpact: 0.142, ftImpact: 0, to: 0.014 } },
          { name: "Anton Bonke", min: 13, pts: 8, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 1.35, zScores: { pts: 0.116, reb: 1.027, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.713, ftImpact: 0, to: 0.014 } },
          { name: "Jasiah Jervis", min: 20, pts: 14, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 2.32, zScores: { pts: 0.994, reb: -0.75, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: 0.617, ftImpact: -0.691, to: -0.828 } },
          { name: "Jeremy Fears Jr.", min: 27, pts: 14, reb: 1, ast: 10, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: 5.55, zScores: { pts: 0.994, reb: -0.75, ast: 4.643, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 1.426, ftImpact: -1.749, to: 0.014 } },
          { name: "Jesse McCulloch", min: 13, pts: 5, reb: 3, ast: 1, stl: 0, blk: 4, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 4.17, zScores: { pts: -0.323, reb: -0.039, ast: -0.239, stl: -0.708, blk: 4.402, tpm: 0.206, fgImpact: 0.856, ftImpact: 0, to: 0.014 } },
          { name: "Julius Avent", min: 6, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: 0, to: 0.014 } },
          { name: "Cam Ward", min: 14, pts: 10, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 3, composite: 0.38, zScores: { pts: 0.409, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.189, ftImpact: -0.323, to: 0.856 } },
          { name: "Kaleb Glenn", min: 11, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -1.054, reb: -0.395, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Ethan Taylor", min: 13, pts: 4, reb: 8, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 4.15, zScores: { pts: -0.469, reb: 1.738, ast: 0.303, stl: 0.287, blk: 1.942, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Carlos Medlock Jr.", min: 20, pts: 10, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.17, zScores: { pts: 0.409, reb: -0.75, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 0.57, ftImpact: 0, to: 0.856 } },
          { name: "Kur Teng", min: 17, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.615, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.334, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401926139",
      line: "UC Riverside Highlanders 50 @ UCLA Bruins 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCR", name: "UC Riverside Highlanders", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 82,
        players: [
          { name: "Nikola Kusturica", min: 28, pts: 18, reb: 9, ast: 3, stl: 0, blk: 4, to: 3, tpm: 2, fgm: 3, fga: 5, ftm: 10, fta: 10, composite: 11.75, zScores: { pts: 1.579, reb: 2.093, ast: 0.846, stl: -0.708, blk: 4.402, tpm: 1.013, fgImpact: 0.523, ftImpact: 3.676, to: -1.67 } },
          { name: "Eric Dailey Jr.", min: 32, pts: 16, reb: 5, ast: 3, stl: 2, blk: 0, to: 5, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 3, composite: 1.19, zScores: { pts: 1.287, reb: 0.672, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: 0.283, ftImpact: -0.323, to: -3.354 } },
          { name: "Xavier Booker", min: 17, pts: 14, reb: 10, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.4, zScores: { pts: 0.994, reb: 2.449, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 2.235, ftImpact: 0, to: 0.014 } },
          { name: "Jaylen Petty", min: 28, pts: 4, reb: 2, ast: 4, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -0.42, zScores: { pts: -0.469, reb: -0.395, ast: 1.388, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: -1.477, ftImpact: -0.691, to: 0.014 } },
          { name: "Azavier Robinson", min: 21, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -0.469, reb: -0.395, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.81, ftImpact: 0, to: 0.856 } },
          { name: "Gunars Grinvalds", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Sergej Macura", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.762, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Brandon Williams", min: 21, pts: 2, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.762, reb: 0.316, ast: 0.303, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Joe Philon III", min: 19, pts: 11, reb: 3, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 4, composite: 0.71, zScores: { pts: 0.555, reb: -0.039, ast: -0.781, stl: 2.279, blk: 0.711, tpm: -0.601, fgImpact: 1.379, ftImpact: -2.807, to: 0.014 } },
          { name: "Javonte Floyd", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.03, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -2.116, to: 0.856 } },
          { name: "Filip Jovic", min: 15, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: -1.47, zScores: { pts: 0.555, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 2.141, ftImpact: -0.691, to: -0.828 } },
          { name: "Markell Alston", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401909794",
      line: "Indiana State Sycamores 61 @ Kansas Jayhawks 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 61,
        players: [
          { name: "Alessio Calamita", min: 19, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.469, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Jackson Cooper", min: 27, pts: 13, reb: 2, ast: 3, stl: 2, blk: 1, to: 4, tpm: 2, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 2.78, zScores: { pts: 0.848, reb: -0.395, ast: 0.846, stl: 1.283, blk: 0.711, tpm: 1.013, fgImpact: 0.617, ftImpact: 0.368, to: -2.512 } },
          { name: "Duce Paschal", min: 19, pts: 6, reb: 4, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 1, composite: -1.25, zScores: { pts: -0.176, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 0.368, to: -0.828 } },
          { name: "Maguire Mitchell", min: 29, pts: 12, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 12, ftm: 1, fta: 1, composite: -1.13, zScores: { pts: 0.701, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: -1.335, ftImpact: 0.368, to: -0.828 } },
          { name: "Meechie White", min: 33, pts: 11, reb: 2, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 1.4, zScores: { pts: 0.555, reb: -0.395, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.526, ftImpact: 0, to: 0.856 } },
          { name: "Kade Speckman", min: 17, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Kingston Land", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Aleksa Vlajic", min: 5, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.615, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "Ian Thomas", min: 13, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 3, composite: -6.15, zScores: { pts: -0.762, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -3.175, to: 0.014 } },
          { name: "DeShawn Denson II", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Martin Kaupanger", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "EJ McQuillan", min: 2, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.615, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "EJ Hazelett III", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Chance Puryear", min: 27, pts: 7, reb: 4, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: 0.12, zScores: { pts: -0.03, reb: 0.316, ast: -0.239, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -0.239, ftImpact: -1.058, to: -0.828 } }
        ]
      },
      home: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 91,
        players: [
          { name: "Keanu Dawes", min: 29, pts: 24, reb: 8, ast: 0, stl: 3, blk: 2, to: 0, tpm: 4, fgm: 8, fga: 11, ftm: 4, fta: 4, composite: 14.87, zScores: { pts: 2.457, reb: 1.738, ast: -0.781, stl: 2.279, blk: 1.942, tpm: 2.627, fgImpact: 2.282, ftImpact: 1.47, to: 0.856 } },
          { name: "Trey Kaufman-Renn", min: 28, pts: 9, reb: 12, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: -0.02, zScores: { pts: 0.263, reb: 3.16, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.142, ftImpact: -2.072, to: 0.014 } },
          { name: "Leroy Blyden Jr.", min: 35, pts: 15, reb: 1, ast: 3, stl: 3, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 3.28, zScores: { pts: 1.14, reb: -0.75, ast: 0.846, stl: 2.279, blk: -0.519, tpm: 1.82, fgImpact: 0.236, ftImpact: 0.735, to: -2.512 } },
          { name: "Taylen Kinney", min: 25, pts: 11, reb: 1, ast: 4, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 5, composite: 2.35, zScores: { pts: 0.555, reb: -0.75, ast: 1.388, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: 0.142, ftImpact: -1.014, to: 0.014 } },
          { name: "Tre White", min: 32, pts: 25, reb: 4, ast: 6, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 6, ftm: 8, fta: 9, composite: 13.06, zScores: { pts: 2.604, reb: 0.316, ast: 2.473, stl: 0.287, blk: -0.519, tpm: 3.434, fgImpact: 2.569, ftImpact: 1.883, to: 0.014 } },
          { name: "Atticus Richmond", min: 2, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -3.46, zScores: { pts: -0.615, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: -2.116, to: 0.856 } },
          { name: "Davion Adkins", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0, to: 0.856 } },
          { name: "Paul Mbiya", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Christian Reeves", min: 7, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Kohl Rosario", min: 14, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: -0.828 } },
          { name: "Will Thengvall", min: 2, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Luke Barnett", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Trent Perry", min: 12, pts: 0, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -1.054, reb: -0.75, ast: 0.303, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401916295",
      line: "Fairleigh Dickinson Knights 61 @ Indiana Hoosiers 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FDU", name: "Fairleigh Dickinson Knights", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 92,
        players: [
          { name: "Aiden Sherrell", min: 26, pts: 12, reb: 8, ast: 0, stl: 1, blk: 1, to: 4, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 6, composite: -0.53, zScores: { pts: 0.701, reb: 1.738, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.57, ftImpact: -0.646, to: -2.512 } },
          { name: "Samet Yigitoglu", min: 21, pts: 10, reb: 11, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 2, composite: 1.67, zScores: { pts: 0.409, reb: 2.804, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.998, ftImpact: -2.116, to: 0.014 } },
          { name: "Markus Burton", min: 29, pts: 3, reb: 3, ast: 8, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: 1.76, zScores: { pts: -0.615, reb: -0.039, ast: 3.558, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.477, ftImpact: -0.691, to: 0.856 } },
          { name: "Jaeden Mustaf", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Darren Harris", min: 35, pts: 39, reb: 8, ast: 3, stl: 1, blk: 0, to: 0, tpm: 9, fgm: 12, fga: 24, ftm: 6, fta: 7, composite: 16.24, zScores: { pts: 4.652, reb: 1.738, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 6.663, fgImpact: 0.567, ftImpact: 1.147, to: 0.856 } },
          { name: "Trevor Manhertz", min: 18, pts: 3, reb: 4, ast: 3, stl: 5, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: 3.15, zScores: { pts: -0.615, reb: 0.316, ast: 0.846, stl: 4.27, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: -0.691, to: 0.856 } },
          { name: "Ben Winker", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Sam Alexis", min: 16, pts: 7, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.62, zScores: { pts: -0.03, reb: -0.039, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.903, ftImpact: -0.691, to: 0.856 } },
          { name: "Trent Sisley", min: 16, pts: 7, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: -0.03, reb: -1.106, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.903, ftImpact: 0, to: 0.856 } },
          { name: "Clemens Sokolov", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Justin Monden", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Drew Snively", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Ian Stephens", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.03, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -2.116, to: 0.856 } },
          { name: "Bryce Lindsay", min: 23, pts: 9, reb: 2, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: 2.58, zScores: { pts: 0.263, reb: -0.395, ast: 1.931, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -1.382, ftImpact: 0.368, to: 0.014 } },
          { name: "Jordan Rayford", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401926775",
      line: "Western Michigan Broncos 62 @ USC Trojans 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WMU", name: "Western Michigan Broncos", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "USC", name: "USC Trojans", score: 82,
        players: [
          { name: "Adonis Ratliff", min: 31, pts: 10, reb: 12, ast: 1, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 13, ftm: 6, fta: 9, composite: 2.27, zScores: { pts: 0.409, reb: 3.16, ast: -0.239, stl: 2.279, blk: 0.711, tpm: -0.601, fgImpact: -3.334, ftImpact: -0.969, to: 0.856 } },
          { name: "Jacob Cofie", min: 21, pts: 6, reb: 3, ast: 4, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 2.79, zScores: { pts: -0.176, reb: -0.039, ast: 1.388, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: 0.094, ftImpact: -0.691, to: 0.014 } },
          { name: "Darius Ratliff", min: 19, pts: 10, reb: 5, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 6, fta: 8, composite: 3.27, zScores: { pts: 0.409, reb: 0.672, ast: -0.239, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.094, ftImpact: 0.089, to: 0.856 } },
          { name: "Jalen Cox", min: 33, pts: 9, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 3, fta: 7, composite: -3.24, zScores: { pts: 0.263, reb: 0.672, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.62, ftImpact: -3.13, to: 0.014 } },
          { name: "KJ Lewis", min: 38, pts: 22, reb: 1, ast: 6, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 7, fga: 11, ftm: 4, fta: 4, composite: 9.63, zScores: { pts: 2.165, reb: -0.75, ast: 2.473, stl: 0.287, blk: 0.711, tpm: 2.627, fgImpact: 1.473, ftImpact: 1.47, to: -0.828 } },
          { name: "Christian Collins", min: 23, pts: 7, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 3, composite: -1.85, zScores: { pts: -0.03, reb: 1.027, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.429, ftImpact: -0.323, to: -0.828 } },
          { name: "Joshua Hughes", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Aaron Hunkin-Claytor", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Isaac Bruns", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Jadis Jones", min: 28, pts: 18, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 8, fta: 8, composite: 5.18, zScores: { pts: 1.579, reb: -0.75, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 1.379, ftImpact: 2.941, to: 0.014 } }
        ]
      }
    },
      {
      id: "401929376",
      line: "Southern Miss Golden Eagles 56 @ Ole Miss Rebels 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USM", name: "Southern Miss Golden Eagles", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 85,
        players: [
          { name: "Micah Handlogten", min: 19, pts: 11, reb: 10, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 2, composite: 5.47, zScores: { pts: 0.555, reb: 2.449, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 2.141, ftImpact: -0.691, to: 0.856 } },
          { name: "Ben Henshall", min: 26, pts: 4, reb: 1, ast: 3, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 0.59, zScores: { pts: -0.469, reb: -0.75, ast: 0.846, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 0.735, to: -0.828 } },
          { name: "Ilias Kamardine", min: 26, pts: 7, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: -1.42, zScores: { pts: -0.03, reb: -0.395, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.001, ftImpact: 0.368, to: -0.828 } },
          { name: "Adam Clark", min: 25, pts: 14, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 11, ftm: 4, fta: 4, composite: 3.34, zScores: { pts: 0.994, reb: -0.395, ast: 1.388, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.145, ftImpact: 1.47, to: 0.856 } },
          { name: "Corey Stephenson", min: 23, pts: 19, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 7, fta: 9, composite: 3.76, zScores: { pts: 1.726, reb: -0.75, ast: -0.239, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: 1.379, ftImpact: 0.457, to: -0.828 } },
          { name: "Daniel Patton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Christian Brown", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "Roman Siulepa", min: 13, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.762, reb: -0.039, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: -0.828 } },
          { name: "Dasear Haskins", min: 13, pts: 0, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -1.054, reb: -0.039, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Stefan Cicic", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Zach Day", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.762, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Jaron Saulsberry", min: 2, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.11, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0.735, to: 0.014 } },
          { name: "Yohance Connor", min: 13, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 8, composite: -2.47, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -1.337, to: 0.856 } },
          { name: "Patton Pinkins", min: 24, pts: 17, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 1, composite: 5.23, zScores: { pts: 1.433, reb: -0.039, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 2.616, ftImpact: 0.368, to: 0.856 } }
        ]
      }
    },
      {
      id: "401921807",
      line: "Sacred Heart Pioneers 66 @ Kentucky Wildcats 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHU", name: "Sacred Heart Pioneers", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 91,
        players: [
          { name: "Milan Momcilovic", min: 37, pts: 15, reb: 3, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 5, fta: 6, composite: 4.5, zScores: { pts: 1.14, reb: -0.039, ast: 1.931, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.954, ftImpact: 0.78, to: 0.856 } },
          { name: "Malachi Moreno", min: 29, pts: 22, reb: 19, ast: 0, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 8, fga: 11, ftm: 6, fta: 10, composite: 7.48, zScores: { pts: 2.165, reb: 5.648, ast: -0.781, stl: -0.708, blk: 3.172, tpm: -0.601, fgImpact: 2.282, ftImpact: -2.027, to: -1.67 } },
          { name: "Alex Wilkins", min: 19, pts: 8, reb: 0, ast: 2, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: 0.116, reb: -1.106, ast: 0.303, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -0.239, ftImpact: 0, to: -1.67 } },
          { name: "Zoom Diallo", min: 30, pts: 13, reb: 5, ast: 7, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 4.88, zScores: { pts: 0.848, reb: 0.672, ast: 3.016, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 0.236, ftImpact: -0.691, to: 0.014 } },
          { name: "Kam Williams", min: 22, pts: 5, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -2.58, zScores: { pts: -0.323, reb: -0.395, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.048, ftImpact: -0.691, to: 0.856 } },
          { name: "Ousmane N'Diaye", min: 16, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.58, zScores: { pts: 0.409, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.951, ftImpact: -0.691, to: 0.856 } },
          { name: "Reece Potter", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Braydon Hawthorne", min: 12, pts: 3, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.24, zScores: { pts: -0.615, reb: -0.395, ast: -0.239, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Justin McBride", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Franck Kepnang", min: 10, pts: 9, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 1, fta: 1, composite: 2.26, zScores: { pts: 0.263, reb: 0.672, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 1.713, ftImpact: 0.368, to: 0.856 } },
          { name: "Zyon Hawthorne", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Mason Williams", min: 18, pts: 6, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.05, zScores: { pts: -0.176, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: 0.735, to: 0.856 } },
          { name: "Jerone Morton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401919013",
      line: "Western Kentucky Hilltoppers 93 @ Tulane Green Wave 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WKU", name: "Western Kentucky Hilltoppers", score: 93,
        players: [

        ]
      },
      home: {
        abbr: "Tul", name: "Tulane Green Wave", score: 88,
        players: [
          { name: "Joah Chappelle", min: 25, pts: 17, reb: 6, ast: 1, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 4, fga: 5, ftm: 7, fta: 9, composite: 6.42, zScores: { pts: 1.433, reb: 1.027, ast: -0.239, stl: 0.287, blk: 1.942, tpm: 1.013, fgImpact: 1.332, ftImpact: 0.457, to: -0.828 } },
          { name: "Ryan Blount", min: 30, pts: 9, reb: 3, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 1.12, zScores: { pts: 0.263, reb: -0.039, ast: 0.303, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: 0.951, ftImpact: -0.691, to: -0.828 } },
          { name: "Krystian Lewis", min: 31, pts: 26, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 5, fgm: 10, fga: 17, ftm: 1, fta: 2, composite: 5.12, zScores: { pts: 2.75, reb: -0.395, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 3.434, fgImpact: 1.615, ftImpact: -0.691, to: -1.67 } },
          { name: "Josiah Moore", min: 30, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: -0.05, zScores: { pts: 0.701, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.57, ftImpact: -1.381, to: 0.014 } },
          { name: "KJ Greene", min: 34, pts: 9, reb: 1, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 7, fta: 10, composite: -3.08, zScores: { pts: 0.263, reb: -0.75, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: -0.601, to: -1.67 } },
          { name: "Carson Schwieger", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Tyler Ringgold", min: 20, pts: 8, reb: 5, ast: 3, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 6, composite: -1.72, zScores: { pts: 0.116, reb: 0.672, ast: 0.846, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: -0.667, ftImpact: -2.072, to: -0.828 } },
          { name: "TJ Nadeau", min: 26, pts: 5, reb: 2, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 1.68, zScores: { pts: -0.323, reb: -0.395, ast: 1.388, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0.735, to: 0.014 } }
        ]
      }
    },
      {
      id: "401929623",
      line: "Huston Tillotson Rams 62 @ UTSA Roadrunners 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HTU", name: "Huston Tillotson Rams", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 107,
        players: [
          { name: "Ashton Smith", min: 17, pts: 11, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 1.6, zScores: { pts: 0.555, reb: -0.039, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.57, ftImpact: 0.045, to: 0.856 } },
          { name: "JJ Kelly", min: 25, pts: 11, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.52, zScores: { pts: 0.555, reb: 1.382, ast: -0.781, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 1.379, ftImpact: 0, to: 0.014 } },
          { name: "KJ Tenner", min: 30, pts: 16, reb: 2, ast: 7, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 6.78, zScores: { pts: 1.287, reb: -0.395, ast: 3.016, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 2.188, ftImpact: 0.735, to: -0.828 } },
          { name: "Shey Eberwein", min: 18, pts: 8, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 5, fta: 7, composite: 0.32, zScores: { pts: 0.116, reb: -0.395, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: -0.278, to: 0.014 } },
          { name: "Isaiah Watts", min: 17, pts: 12, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.17, zScores: { pts: 0.701, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.57, ftImpact: 0.735, to: 0.014 } },
          { name: "Kanyon Taylor", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Chinedum Okpukpara", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.24, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Jayson Peterson", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Mike Broxton Jr.", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Naz Price", min: 12, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -2.35, zScores: { pts: 0.116, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.142, ftImpact: 0.735, to: 0.014 } },
          { name: "Preston Turner", min: 7, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.79, zScores: { pts: 0.116, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.475, ftImpact: 0.735, to: 0.856 } },
          { name: "Josiah LeGree", min: 21, pts: 10, reb: 2, ast: 5, stl: 3, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 6.15, zScores: { pts: 0.409, reb: -0.395, ast: 1.931, stl: 2.279, blk: 0.711, tpm: 1.013, fgImpact: 0.189, ftImpact: 0, to: 0.014 } },
          { name: "Dorian Hayes", min: 7, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.93, zScores: { pts: -0.323, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Isaiah Coleman", min: 11, pts: 5, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.28, zScores: { pts: -0.323, reb: 0.316, ast: 0.303, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: -0.691, to: 0.856 } },
          { name: "Demari Williams", min: 13, pts: 10, reb: 2, ast: 0, stl: 4, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 5.96, zScores: { pts: 0.409, reb: -0.395, ast: -0.781, stl: 3.275, blk: 0.711, tpm: 1.013, fgImpact: 1.713, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401921759",
      line: "Towson Tigers 48 @ UCF Knights 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOW", name: "Towson Tigers", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: 83,
        players: [
          { name: "Churchill Abass", min: 20, pts: 3, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 3, composite: -4.21, zScores: { pts: -0.615, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: -1.749, to: -0.828 } },
          { name: "John Bol", min: 21, pts: 4, reb: 7, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -0.469, reb: 1.382, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: -0.828 } },
          { name: "Jahda Swann", min: 31, pts: 12, reb: 0, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: -0.4, zScores: { pts: 0.701, reb: -1.106, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.379, ftImpact: 0.735, to: -1.67 } },
          { name: "Riley Kugel", min: 30, pts: 19, reb: 4, ast: 4, stl: 5, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 13.27, zScores: { pts: 1.726, reb: 0.316, ast: 1.388, stl: 4.27, blk: -0.519, tpm: 2.627, fgImpact: 2.235, ftImpact: 0.368, to: 0.856 } },
          { name: "Dior Johnson", min: 30, pts: 27, reb: 6, ast: 8, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 16, ftm: 10, fta: 10, composite: 14.51, zScores: { pts: 2.896, reb: 1.027, ast: 3.558, stl: 3.275, blk: -0.519, tpm: 0.206, fgImpact: 0.378, ftImpact: 3.676, to: 0.014 } },
          { name: "Lewis Walker", min: 16, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -1.7, zScores: { pts: -0.03, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: 0.045, to: 0.014 } },
          { name: "Jason Asemota", min: 15, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -2.33, zScores: { pts: -0.03, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: -1.381, to: 0.856 } },
          { name: "Elijah Hulsewe", min: 10, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Tanner Jones", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Carmelo Pacheco", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Cayden Vasko", min: 4, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -1.054, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Arturo Dean", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401918965",
      line: "Alabama A&M Bulldogs 42 @ NC State Wolfpack 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AAMU", name: "Alabama A&M Bulldogs", score: 42,
        players: [

        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 88,
        players: [
          { name: "Zymicah Wilkins", min: 12, pts: 8, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 4, composite: 2.55, zScores: { pts: 0.116, reb: 0.316, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: 1.47, to: 0.014 } },
          { name: "Ven-Allen Lubin", min: 26, pts: 9, reb: 7, ast: 1, stl: 2, blk: 2, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 2.09, zScores: { pts: 0.263, reb: 1.382, ast: -0.239, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: 0.523, ftImpact: 0.045, to: -2.512 } },
          { name: "Preston Edmead", min: 28, pts: 12, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 5.41, zScores: { pts: 0.701, reb: -0.395, ast: 1.388, stl: 2.279, blk: -0.519, tpm: 1.013, fgImpact: 0.189, ftImpact: 0.735, to: 0.014 } },
          { name: "Paul McNeil Jr.", min: 33, pts: 30, reb: 5, ast: 3, stl: 2, blk: 1, to: 0, tpm: 7, fgm: 11, fga: 20, ftm: 1, fta: 3, composite: 12.28, zScores: { pts: 3.335, reb: 0.672, ast: 0.846, stl: 1.283, blk: 0.711, tpm: 5.048, fgImpact: 1.281, ftImpact: -1.749, to: 0.856 } },
          { name: "R.J. Keene II", min: 15, pts: 3, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.59, zScores: { pts: -0.615, reb: 1.027, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Shah Hall", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Robert Jurkovic", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Eemeli Yalaho", min: 12, pts: 0, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -2.66, zScores: { pts: -1.054, reb: -0.039, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: -1.058, to: 0.856 } },
          { name: "Kyle Evans", min: 18, pts: 6, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: 1, zScores: { pts: -0.176, reb: 1.027, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: 1.47, to: 0.014 } },
          { name: "Comeh Emuobor", min: 6, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.323, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Jacari Brim", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Darius Adams", min: 13, pts: 9, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3, zScores: { pts: 0.263, reb: -1.106, ast: 0.303, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 1.713, ftImpact: 0, to: 0.856 } },
          { name: "Kingston Whitty", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Christian Hammond", min: 23, pts: 4, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.469, reb: -0.039, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.429, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401925836",
      line: "Southwest Mustangs 54 @ North Texas Mean Green 116 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USW", name: "Southwest Mustangs", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 116,
        players: [
          { name: "Ousmane Ndour", min: 23, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 1.61, zScores: { pts: 0.263, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.332, ftImpact: 0.368, to: 0.856 } },
          { name: "Reece Robinson", min: 16, pts: 14, reb: 5, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 2.11, zScores: { pts: 0.994, reb: 0.672, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 1.045, ftImpact: -1.381, to: 0.856 } },
          { name: "EJ Horton", min: 22, pts: 10, reb: 7, ast: 4, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 3.44, zScores: { pts: 0.409, reb: 1.382, ast: 1.388, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.189, ftImpact: 0.735, to: -0.828 } },
          { name: "Je'Shawn Stevenson", min: 21, pts: 6, reb: 4, ast: 3, stl: 5, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: 1.93, zScores: { pts: -0.176, reb: 0.316, ast: 0.846, stl: 4.27, blk: -0.519, tpm: -0.601, fgImpact: -1.382, ftImpact: 0, to: -0.828 } },
          { name: "Amar Amkou", min: 24, pts: 5, reb: 8, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: -0.323, reb: 1.738, ast: -0.239, stl: -0.708, blk: 1.942, tpm: 0.206, fgImpact: -0.667, ftImpact: 0, to: 0.014 } },
          { name: "Ethan Bilyeu", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "TJ Crumble", min: 14, pts: 15, reb: 3, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 4.82, zScores: { pts: 1.14, reb: -0.039, ast: 0.303, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 2.616, ftImpact: -0.691, to: 0.856 } },
          { name: "Braylon Barnes", min: 16, pts: 11, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 2.82, zScores: { pts: 0.555, reb: 0.316, ast: -0.781, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: 0.57, ftImpact: 0.368, to: 0.014 } },
          { name: "Aeneas Alexander", min: 16, pts: 17, reb: 6, ast: 1, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 9.05, zScores: { pts: 1.433, reb: 1.027, ast: -0.239, stl: 1.283, blk: 0.711, tpm: 1.82, fgImpact: 1.426, ftImpact: 0.735, to: 0.856 } },
          { name: "Marcus Zelee", min: 12, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.86, zScores: { pts: 0.555, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 1.332, ftImpact: 0, to: 0.014 } },
          { name: "Cole Franklin", min: 16, pts: 6, reb: 1, ast: 2, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.1, zScores: { pts: -0.176, reb: -0.75, ast: 0.303, stl: 2.279, blk: -0.519, tpm: 1.013, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Cash Chavis", min: 18, pts: 12, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: -0.72, zScores: { pts: 0.701, reb: -0.75, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.617, ftImpact: -0.323, to: 0.014 } }
        ]
      }
    },
      {
      id: "401925778",
      line: "UT Martin Skyhawks 79 @ Davidson Wildcats 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTM", name: "UT Martin Skyhawks", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: 98,
        players: [
          { name: "Josh Scovens", min: 37, pts: 21, reb: 5, ast: 2, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 7, fta: 8, composite: 9.23, zScores: { pts: 2.018, reb: 0.672, ast: 0.303, stl: 0.287, blk: 1.942, tpm: -0.601, fgImpact: 2.235, ftImpact: 1.515, to: 0.856 } },
          { name: "Jackson Keith", min: 7, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0, to: 0.856 } },
          { name: "Ian Platteeuw", min: 30, pts: 11, reb: 8, ast: 7, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 5, fga: 5, ftm: 1, fta: 4, composite: 2.29, zScores: { pts: 0.555, reb: 1.738, ast: 3.016, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 2.141, ftImpact: -2.807, to: -2.512 } },
          { name: "Sam Brown", min: 37, pts: 23, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 9, fga: 15, ftm: 2, fta: 3, composite: 4.95, zScores: { pts: 2.311, reb: -0.75, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: 1.568, ftImpact: -0.323, to: -0.828 } },
          { name: "Nick Janowski", min: 38, pts: 17, reb: 3, ast: 2, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 7, fta: 8, composite: 5.89, zScores: { pts: 1.433, reb: -0.039, ast: 0.303, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: -0.192, ftImpact: 1.515, to: 0.856 } },
          { name: "Tom Stoiber", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "JaQualon Roberts", min: 10, pts: 3, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -0.8, zScores: { pts: -0.615, reb: -0.395, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.428, ftImpact: -0.691, to: 0.856 } },
          { name: "Eetu Heinonen", min: 9, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.52, zScores: { pts: -0.615, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.368, to: 0.856 } },
          { name: "John Carter Jr.", min: 29, pts: 20, reb: 4, ast: 2, stl: 1, blk: 1, to: 1, tpm: 6, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 8.08, zScores: { pts: 1.872, reb: 0.316, ast: 0.303, stl: 0.287, blk: 0.711, tpm: 4.241, fgImpact: 0.33, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401921103",
      line: "Texas Southern Tigers 83 @ Rice Owls 79 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "TXSO", name: "Texas Southern Tigers", score: 83,
        players: [

        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: 79,
        players: [
          { name: "Eternity Eguagie", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -4.24, zScores: { pts: -0.469, reb: -0.395, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: -1.381, to: -0.828 } },
          { name: "Jimmy Oladokun Jr.", min: 32, pts: 10, reb: 13, ast: 0, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 4, composite: 5.91, zScores: { pts: 0.409, reb: 3.515, ast: -0.781, stl: -0.708, blk: 5.632, tpm: -0.601, fgImpact: -0.192, ftImpact: -1.381, to: 0.014 } },
          { name: "Tristan Vukotic", min: 8, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -6.06, zScores: { pts: -0.908, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: -0.691, to: 0.014 } },
          { name: "Jaxson Thompson", min: 35, pts: 26, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 19, ftm: 10, fta: 10, composite: 5.63, zScores: { pts: 2.75, reb: 0.672, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -1.574, ftImpact: 3.676, to: 0.014 } },
          { name: "Carmelo Adkins", min: 23, pts: 7, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.03, zScores: { pts: -0.03, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 0.735, to: -1.67 } },
          { name: "Zalan Flasar", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Alexander Leeth", min: 26, pts: 1, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 4, composite: -4.56, zScores: { pts: -0.908, reb: 0.672, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: -2.807, to: 0.856 } },
          { name: "Jarne Elouna Eyenga", min: 10, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.15, zScores: { pts: -0.908, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: -0.691, to: 0.856 } },
          { name: "Kaiden Myers", min: 29, pts: 11, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: 1.89, zScores: { pts: 0.555, reb: 1.027, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.001, ftImpact: 1.47, to: 0.014 } },
          { name: "Bodey Howell", min: 23, pts: 13, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 2.27, zScores: { pts: 0.848, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.236, ftImpact: 0.735, to: 0.856 } },
          { name: "Dallas Hobbs", min: 16, pts: 5, reb: 0, ast: 0, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.323, reb: -1.106, ast: -0.781, stl: 2.279, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 0, to: -0.828 } },
          { name: "Cam Carroll", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.054, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401918082",
      line: "Colgate Raiders 61 @ Clemson Tigers 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COLG", name: "Colgate Raiders", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 72,
        players: [
          { name: "Liutauras Lelevicius", min: 34, pts: 5, reb: 8, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.33, zScores: { pts: -0.323, reb: 1.738, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.096, ftImpact: 0.735, to: -1.67 } },
          { name: "Chase Thompson", min: 24, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.29, zScores: { pts: -0.469, reb: -0.395, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 0.735, to: 0.014 } },
          { name: "David Fuchs", min: 19, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 0.37, zScores: { pts: 0.555, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.998, ftImpact: 0.368, to: 0.014 } },
          { name: "Ace Buckner", min: 36, pts: 34, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 6, fgm: 11, fga: 17, ftm: 6, fta: 6, composite: 15.8, zScores: { pts: 3.921, reb: 1.382, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 4.241, fgImpact: 2.424, ftImpact: 2.206, to: 0.014 } },
          { name: "Cole Certa", min: 33, pts: 7, reb: 0, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 5, fta: 6, composite: -0.11, zScores: { pts: -0.03, reb: -1.106, ast: 1.931, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0.78, to: 0.856 } },
          { name: "Dylan Faulkner", min: 20, pts: 5, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -2.57, zScores: { pts: -0.323, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.287, ftImpact: -1.749, to: 0.856 } },
          { name: "Dallas Thomas", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Honor Huff", min: 31, pts: 6, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.86, zScores: { pts: -0.176, reb: 0.316, ast: -0.781, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -0.287, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401909769",
      line: "North Dakota Fighting Hawks 58 @ Colorado Buffaloes 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UND", name: "North Dakota Fighting Hawks", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 106,
        players: [
          { name: "Noah Feddersen", min: 15, pts: 7, reb: 4, ast: 5, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: 1.77, zScores: { pts: -0.03, reb: 0.316, ast: 1.931, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 0.903, ftImpact: -3.175, to: 0.856 } },
          { name: "Alex Dickeson", min: 24, pts: 11, reb: 2, ast: 4, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 7.17, zScores: { pts: 0.555, reb: -0.395, ast: 1.388, stl: 1.283, blk: 0.711, tpm: 1.82, fgImpact: 0.951, ftImpact: 0, to: 0.856 } },
          { name: "Josiah Sanders", min: 21, pts: 6, reb: 7, ast: 7, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: 2.57, zScores: { pts: -0.176, reb: 1.382, ast: 3.016, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.667, ftImpact: -0.323, to: -0.828 } },
          { name: "Jalin Holland", min: 19, pts: 10, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: 0.67, zScores: { pts: 0.409, reb: -0.039, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.57, ftImpact: -1.058, to: 0.014 } },
          { name: "Barrington Hargress", min: 18, pts: 11, reb: 2, ast: 4, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.65, zScores: { pts: 0.555, reb: -0.395, ast: 1.388, stl: 0.287, blk: 0.711, tpm: 1.82, fgImpact: 0.951, ftImpact: 0, to: -1.67 } },
          { name: "Chase Hill", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Goc Malual", min: 16, pts: 6, reb: 8, ast: 1, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 3.73, zScores: { pts: -0.176, reb: 1.738, ast: -0.239, stl: -0.708, blk: 4.402, tpm: -0.601, fgImpact: 0.142, ftImpact: 0, to: -0.828 } },
          { name: "David Gomez", min: 13, pts: 4, reb: 6, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 3.51, zScores: { pts: -0.469, reb: 1.027, ast: 0.846, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: 0.856 } },
          { name: "Justin Neely", min: 15, pts: 8, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.28, zScores: { pts: 0.116, reb: 0.316, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.142, ftImpact: -0.691, to: 0.014 } },
          { name: "Eric Jacobsen", min: 8, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.17, zScores: { pts: 0.263, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 1.713, ftImpact: 0, to: 0.856 } },
          { name: "Luke Mirhashemi", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Rider Portela", min: 3, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -0.73, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 1.47, to: 0.014 } },
          { name: "Amir Jones", min: 19, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.323, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.014 } },
          { name: "Ian Inman", min: 24, pts: 25, reb: 0, ast: 3, stl: 2, blk: 0, to: 0, tpm: 7, fgm: 9, fga: 14, ftm: 0, fta: 0, composite: 10.96, zScores: { pts: 2.604, reb: -1.106, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 5.048, fgImpact: 1.949, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401921823",
      line: "North Carolina Central Eagles 62 @ South Carolina Gamecocks 98 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCCU", name: "North Carolina Central Eagles", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 98,
        players: [
          { name: "Juan Fernandez", min: 20, pts: 9, reb: 7, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 2.98, zScores: { pts: 0.263, reb: 1.382, ast: 1.388, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.62, ftImpact: 0.735, to: 0.856 } },
          { name: "Aleksas Bieliauskas", min: 16, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 8, composite: -2.77, zScores: { pts: -0.03, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -1.337, to: 0.014 } },
          { name: "Camden Heide", min: 21, pts: 20, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 6.79, zScores: { pts: 1.872, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 3.434, fgImpact: 1.473, ftImpact: -0.691, to: 0.856 } },
          { name: "Kory Mincy", min: 24, pts: 4, reb: 3, ast: 9, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 3.55, zScores: { pts: -0.469, reb: -0.039, ast: 4.101, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -0.334, ftImpact: -0.691, to: 0.014 } },
          { name: "Marcus Johnson", min: 25, pts: 20, reb: 5, ast: 4, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 9.89, zScores: { pts: 1.872, reb: 0.672, ast: 1.388, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: 1.854, ftImpact: 1.47, to: 0.856 } },
          { name: "Hugo Lopez", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "Jakub Necas", min: 16, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.25, zScores: { pts: -0.469, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0.735, to: 0.014 } },
          { name: "Hayden Assemian", min: 15, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.469, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: -0.828 } },
          { name: "Ford Wilder", min: 2, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.054, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Grant Polk", min: 18, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: 0.409, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.951, ftImpact: 0, to: 0.856 } },
          { name: "Shane Blakeney", min: 11, pts: 8, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 4, composite: -2.87, zScores: { pts: 0.116, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.523, ftImpact: -2.807, to: 0.856 } },
          { name: "Eli Sparkman", min: 6, pts: 6, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.83, zScores: { pts: -0.176, reb: -1.106, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Davion Hannah", min: 15, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.55, zScores: { pts: -0.176, reb: 0.316, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0.735, to: -1.67 } }
        ]
      }
    },
      {
      id: "401917584",
      line: "Cal State Bakersfield Roadrunners 72 @ San Diego Toreros 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CSUB", name: "Cal State Bakersfield Roadrunners", score: 72,
        players: [

        ]
      },
      home: {
        abbr: "USD", name: "San Diego Toreros", score: 76,
        players: [
          { name: "Sekou Konneh", min: 15, pts: 3, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.35, zScores: { pts: -0.615, reb: 0.672, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -0.691, to: 0.856 } },
          { name: "Jevon Hill", min: 20, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.615, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.334, ftImpact: 0, to: 0.014 } },
          { name: "Davion Hill", min: 25, pts: 19, reb: 7, ast: 1, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 15, ftm: 6, fta: 8, composite: -0.44, zScores: { pts: 1.726, reb: 1.382, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.86, ftImpact: 0.089, to: -2.512 } },
          { name: "Marqui Worthy Jr.", min: 22, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: 0.51, zScores: { pts: 0.263, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 1.284, ftImpact: 0.735, to: -0.828 } },
          { name: "Dusty Stromer", min: 34, pts: 14, reb: 2, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 9, fta: 9, composite: 5.05, zScores: { pts: 0.994, reb: -0.395, ast: -0.781, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -0.287, ftImpact: 3.308, to: 0.014 } },
          { name: "Brannon Martinsen", min: 11, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.16, zScores: { pts: -0.469, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0.735, to: 0.856 } },
          { name: "Terry McMorris", min: 14, pts: 4, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 5, composite: -1.99, zScores: { pts: -0.469, reb: 0.316, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.428, ftImpact: -2.44, to: 0.014 } },
          { name: "Jose Roberto Tanchyn", min: 24, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -0.762, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.477, ftImpact: 0, to: 0.014 } },
          { name: "Braylon Roman", min: 16, pts: 7, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.92, zScores: { pts: -0.03, reb: -0.75, ast: -0.239, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.142, ftImpact: -0.691, to: 0.014 } },
          { name: "Chace Holley", min: 19, pts: 11, reb: 2, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 5, composite: 2.2, zScores: { pts: 0.555, reb: -0.395, ast: 0.846, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.951, ftImpact: -1.014, to: 0.856 } }
        ]
      }
    },
      {
      id: "401916323",
      line: "Mississippi Valley State Delta Devils 55 @ Ohio State Buckeyes 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 74,
        players: [
          { name: "Andrija Jelavic", min: 16, pts: 10, reb: 4, ast: 4, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 2.83, zScores: { pts: 0.409, reb: 0.316, ast: 1.388, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 2.141, ftImpact: 0, to: -0.828 } },
          { name: "Anthony Thompson", min: 28, pts: 13, reb: 8, ast: 0, stl: 3, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 6.45, zScores: { pts: 0.848, reb: 1.738, ast: -0.781, stl: 2.279, blk: 1.942, tpm: 0.206, fgImpact: 1.045, ftImpact: 0, to: -0.828 } },
          { name: "Amare Bynum", min: 30, pts: 24, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 12, fga: 15, ftm: 0, fta: 0, composite: 6.94, zScores: { pts: 2.457, reb: 0.316, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 3.995, ftImpact: 0, to: 0.014 } },
          { name: "Justin Pippen", min: 29, pts: 4, reb: 4, ast: 10, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: 7.76, zScores: { pts: -0.469, reb: 0.316, ast: 4.643, stl: 3.275, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: 1.47, to: -0.828 } },
          { name: "John Mobley Jr.", min: 27, pts: 8, reb: 0, ast: 4, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: 0.116, reb: -1.106, ast: 1.388, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: -0.62, ftImpact: 0, to: 0.014 } },
          { name: "Lee Aaliya", min: 13, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.22, zScores: { pts: -0.323, reb: 0.672, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: -0.691, to: -0.828 } },
          { name: "Ivan Njegovan", min: 11, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: -0.762, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Jimmie Williams", min: 17, pts: 1, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -3.59, zScores: { pts: -0.908, reb: -0.039, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.524, ftImpact: -0.691, to: 0.014 } },
          { name: "LJ Smith", min: 17, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.44, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0.735, to: 0.014 } },
          { name: "Curtis Givens III", min: 12, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401911317",
      line: "Stony Brook Seawolves 71 @ Brown Bears 78 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "STBK", name: "Stony Brook Seawolves", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "Brown", name: "Brown Bears", score: 78,
        players: [
          { name: "N'famara Dabo", min: 36, pts: 12, reb: 11, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 8, composite: 1.11, zScores: { pts: 0.701, reb: 2.804, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.189, ftImpact: -2.763, to: 0.014 } },
          { name: "Timmy Bollin", min: 37, pts: 22, reb: 5, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 6, fta: 11, composite: 3.99, zScores: { pts: 2.165, reb: 0.672, ast: 0.846, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 1.901, ftImpact: -3.086, to: 0.856 } },
          { name: "Kenneth Francis Jr.", min: 36, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: 0.409, reb: 1.027, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.192, ftImpact: 0, to: 0.014 } },
          { name: "Brady Loughlin", min: 32, pts: 3, reb: 8, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -1.87, zScores: { pts: -0.615, reb: 1.738, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: -2.116, to: 0.014 } },
          { name: "Jeremiah Jenkins", min: 39, pts: 17, reb: 5, ast: 3, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 8.49, zScores: { pts: 1.433, reb: 0.672, ast: 0.846, stl: 1.283, blk: 0.711, tpm: 1.82, fgImpact: 0.236, ftImpact: 1.47, to: 0.014 } },
          { name: "Wyatt DeGraaf", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Rykan Woo", min: 13, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 5, fta: 6, composite: -1.73, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0.78, to: 0.856 } },
          { name: "Isaiah Langham", min: 11, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.667, ftImpact: 0, to: -0.828 } },
          { name: "Ray Cuevas", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.615, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.477, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401909736",
      line: "Presbyterian Blue Hose 76 @ Wake Forest Demon Deacons 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PRES", name: "Presbyterian Blue Hose", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: 94,
        players: [
          { name: "Gallagher Placide", min: 32, pts: 16, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 6, fta: 8, composite: 4.17, zScores: { pts: 1.287, reb: 1.738, ast: -0.781, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: -0.192, ftImpact: 0.089, to: 0.014 } },
          { name: "Gavin Placide", min: 33, pts: 16, reb: 11, ast: 1, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 9, composite: 0.77, zScores: { pts: 1.287, reb: 2.804, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.998, ftImpact: -0.969, to: -2.512 } },
          { name: "Kevair Kennedy", min: 39, pts: 24, reb: 6, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 13, ftm: 18, fta: 19, composite: 4.86, zScores: { pts: 2.457, reb: 1.027, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -2.525, ftImpact: 5.559, to: -1.67 } },
          { name: "Justin Ray", min: 36, pts: 18, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 6, ftm: 6, fta: 6, composite: 6.77, zScores: { pts: 1.579, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 2.627, fgImpact: 0.951, ftImpact: 2.206, to: 0.014 } },
          { name: "Jamari McDowell", min: 18, pts: 4, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.8, zScores: { pts: -0.469, reb: 0.316, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: 0.014 } },
          { name: "Xander Pintelon", min: 7, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.762, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Ring Nyeri", min: 4, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: -0.323, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Antonio Dorn", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Isaac Carr", min: 27, pts: 9, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 0.73, zScores: { pts: 0.263, reb: -0.039, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.57, ftImpact: 0.368, to: 0.014 } }
        ]
      }
    },
      {
      id: "401909724",
      line: "Binghamton Bearcats 44 @ Syracuse Orange 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BING", name: "Binghamton Bearcats", score: 44,
        players: [

        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: 92,
        players: [
          { name: "Mark Morano", min: 35, pts: 10, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.83, zScores: { pts: 0.409, reb: 0.672, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -0.192, ftImpact: 0, to: 0.856 } },
          { name: "Amarri Monroe", min: 24, pts: 13, reb: 7, ast: 2, stl: 2, blk: 3, to: 0, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 5, composite: 6.61, zScores: { pts: 0.848, reb: 1.382, ast: 0.303, stl: 1.283, blk: 3.172, tpm: 0.206, fgImpact: 0.998, ftImpact: -2.44, to: 0.856 } },
          { name: "Luke Wilson", min: 15, pts: 1, reb: 6, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -0.32, zScores: { pts: -0.908, reb: 1.027, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: -0.691, to: 0.856 } },
          { name: "Ryan Moesch", min: 37, pts: 30, reb: 5, ast: 11, stl: 5, blk: 2, to: 6, tpm: 3, fgm: 9, fga: 15, ftm: 9, fta: 9, composite: 17.91, zScores: { pts: 3.335, reb: 0.672, ast: 5.186, stl: 4.27, blk: 1.942, tpm: 1.82, fgImpact: 1.568, ftImpact: 3.308, to: -4.196 } },
          { name: "Kiyan Anthony", min: 37, pts: 21, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 19, ftm: 3, fta: 4, composite: 4.25, zScores: { pts: 2.018, reb: -0.039, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 2.627, fgImpact: -1.574, ftImpact: 0.045, to: 0.014 } },
          { name: "Tasman Goodrick", min: 16, pts: 4, reb: 11, ast: 3, stl: 5, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: 5.09, zScores: { pts: -0.469, reb: 2.804, ast: 0.846, stl: 4.27, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: -2.116, to: 0.014 } },
          { name: "Abdramane Siby", min: 22, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 3, composite: 2.3, zScores: { pts: 0.409, reb: 1.027, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 1.713, ftImpact: -0.323, to: 0.856 } },
          { name: "Iker Martinez", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.14, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Ethan Butler", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -3.06, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.368, to: 0.856 } },
          { name: "Garwey Dual", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.054, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401917587",
      line: "Portland Pilots 83 @ Long Beach State Beach 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Portl", name: "Portland Pilots", score: 83,
        players: [
          { name: "Timo George", min: 20, pts: 10, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 1, composite: 0.94, zScores: { pts: 0.409, reb: -0.039, ast: 0.303, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 1.76, ftImpact: -1.058, to: -0.828 } },
          { name: "James O'Donnell", min: 29, pts: 7, reb: 6, ast: 2, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: -1.71, zScores: { pts: -0.03, reb: 1.027, ast: 0.303, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.094, ftImpact: -2.072, to: -1.67 } },
          { name: "Riley Parker", min: 23, pts: 5, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: -0.323, reb: 0.672, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.048, ftImpact: 0, to: -0.828 } },
          { name: "Jaxon Olvera", min: 33, pts: 9, reb: 8, ast: 4, stl: 0, blk: 0, to: 6, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -2.71, zScores: { pts: 0.263, reb: 1.738, ast: 1.388, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -1.001, ftImpact: -0.691, to: -4.196 } },
          { name: "Hunter Adam", min: 30, pts: 24, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 11, ftm: 5, fta: 5, composite: 9.61, zScores: { pts: 2.457, reb: 0.316, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 3.434, fgImpact: 1.473, ftImpact: 1.838, to: 0.014 } },
          { name: "Austin Foxwell", min: 21, pts: 19, reb: 0, ast: 2, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 5.41, zScores: { pts: 1.726, reb: -1.106, ast: 0.303, stl: 1.283, blk: -0.519, tpm: 2.627, fgImpact: 2.616, ftImpact: -0.691, to: -0.828 } },
          { name: "Kaia Isaac", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.14, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Dante Censori-Hercules", min: 22, pts: 0, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: -1.054, reb: 0.316, ast: 0.846, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "RJ Nance Jr.", min: 17, pts: 9, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: -0.33, zScores: { pts: 0.263, reb: -0.395, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 1.47, to: -0.828 } }
        ]
      },
      home: {
        abbr: "LBSU", name: "Long Beach State Beach", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401921164",
      line: "North Carolina A&T Aggies 70 @ Charlotte 49ers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCAT", name: "North Carolina A&T Aggies", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 89,
        players: [
          { name: "Arden Conyers", min: 19, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.615, reb: -0.039, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Dylan Grant", min: 21, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -3.08, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: -1.381, to: 0.856 } },
          { name: "Michael Walz", min: 26, pts: 9, reb: 0, ast: 5, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.22, zScores: { pts: 0.263, reb: -1.106, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 0.523, ftImpact: 0, to: 0.014 } },
          { name: "Keyshuan Tillery", min: 34, pts: 31, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 10, fga: 16, ftm: 6, fta: 6, composite: 11.31, zScores: { pts: 3.482, reb: 0.316, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 3.434, fgImpact: 1.996, ftImpact: 2.206, to: -0.828 } },
          { name: "Dorian Finister", min: 25, pts: 10, reb: 5, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.75, zScores: { pts: 0.409, reb: 0.672, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 0.189, ftImpact: 0, to: 0.856 } },
          { name: "Miguel Allen", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.762, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Jayden Fort", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Tyler McKinley", min: 15, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 0.76, zScores: { pts: 0.409, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 2.141, ftImpact: 0, to: 0.856 } },
          { name: "Peyton Marshall", min: 12, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.054, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0, to: 0.014 } },
          { name: "Frank Oguche", min: 21, pts: 3, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 1.42, zScores: { pts: -0.615, reb: 0.316, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "Chaze Harris", min: 21, pts: 17, reb: 2, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 4.3, zScores: { pts: 1.433, reb: -0.395, ast: -0.239, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: 2.235, ftImpact: 0.735, to: -1.67 } }
        ]
      }
    },
      {
      id: "401919814",
      line: "Long Island University Sharks 49 @ San Diego State Aztecs 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIU", name: "Long Island University Sharks", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 86,
        players: [
          { name: "Tae Simmons", min: 18, pts: 13, reb: 7, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 5, fta: 7, composite: 4.31, zScores: { pts: 0.848, reb: 1.382, ast: 0.303, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.192, ftImpact: -0.278, to: 0.856 } },
          { name: "Bear Cherry", min: 21, pts: 12, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 4, composite: 1.18, zScores: { pts: 0.701, reb: 1.382, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.998, ftImpact: -1.381, to: 0.856 } },
          { name: "Chance Gladden", min: 26, pts: 10, reb: 0, ast: 4, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.67, zScores: { pts: 0.409, reb: -1.106, ast: 1.388, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 1.332, ftImpact: 0, to: 0.856 } },
          { name: "Elzie Harrington", min: 27, pts: 13, reb: 6, ast: 8, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 10.79, zScores: { pts: 0.848, reb: 1.027, ast: 3.558, stl: 2.279, blk: 1.942, tpm: -0.601, fgImpact: 0.617, ftImpact: 1.103, to: 0.014 } },
          { name: "Latrell Davis", min: 23, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 1, composite: -0.88, zScores: { pts: 0.116, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -1.001, ftImpact: -1.058, to: 0.014 } },
          { name: "Luca Vincini", min: 12, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 6, composite: -1.2, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.78, to: 0.014 } },
          { name: "Luka Skoric", min: 15, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.054, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.905, ftImpact: 0, to: 0.856 } },
          { name: "Thokbor Majak", min: 5, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.762, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Jel Malek", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Cooper Cornelius", min: 2, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "David Torresani", min: 13, pts: 4, reb: 2, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.469, reb: -0.395, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: -1.67 } },
          { name: "Raymar Gonzales", min: 2, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.615, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Zach White", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.762, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Isaiah Sy", min: 24, pts: 12, reb: 4, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 7, fta: 7, composite: 3.68, zScores: { pts: 0.701, reb: 0.316, ast: -0.239, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -1.048, ftImpact: 2.573, to: -0.828 } }
        ]
      }
    },
      {
      id: "401918063",
      line: "Northeastern Huskies 57 @ California Golden Bears 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NE", name: "Northeastern Huskies", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Cal", name: "California Golden Bears", score: 73,
        players: [
          { name: "Jake Wilkins", min: 28, pts: 9, reb: 11, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 5, fta: 6, composite: 5.35, zScores: { pts: 0.263, reb: 2.804, ast: 0.303, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -1.048, ftImpact: 0.78, to: 0.856 } },
          { name: "Sammie Yeanay", min: 22, pts: 16, reb: 6, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 11, ftm: 2, fta: 2, composite: 3.01, zScores: { pts: 1.287, reb: 1.027, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 1.473, ftImpact: 0.735, to: -1.67 } },
          { name: "Lee Dort", min: 26, pts: 11, reb: 9, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 2.28, zScores: { pts: 0.555, reb: 2.093, ast: -0.781, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.236, ftImpact: 0.368, to: -0.828 } },
          { name: "Nojus Indrusaitis", min: 34, pts: 15, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 13, ftm: 5, fta: 6, composite: 0.85, zScores: { pts: 1.14, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -1.716, ftImpact: 0.78, to: 0.856 } },
          { name: "Jordan Ross", min: 20, pts: 0, reb: 5, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.054, reb: 0.672, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0, to: -1.67 } },
          { name: "Amier Ali", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Dominykas Daubaris", min: 9, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.44, zScores: { pts: -0.762, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "Mantas Kocanas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Dionycius Bakare", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Michael Cooper", min: 25, pts: 7, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.001, ftImpact: 0, to: -0.828 } },
          { name: "Jorell Clark", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Gabriel Sularski", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Semetri Carr", min: 21, pts: 8, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 6, fta: 8, composite: 0.81, zScores: { pts: 0.116, reb: 0.672, ast: 1.388, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.477, ftImpact: 0.089, to: 0.856 } },
          { name: "Jovani Ruff", min: 10, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.69, zScores: { pts: -0.323, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0.735, to: 0.856 } }
        ]
      }
    },
      {
      id: "401917588",
      line: "Wyoming Cowboys 67 @ Loyola Marymount Lions 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 67,
        players: [
          { name: "Gavin Gores", min: 31, pts: 14, reb: 7, ast: 4, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 8.56, zScores: { pts: 0.994, reb: 1.382, ast: 1.388, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: 1.426, ftImpact: 0.735, to: 0.014 } },
          { name: "Mike Mora", min: 22, pts: 8, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.03, zScores: { pts: 0.116, reb: -0.395, ast: -0.239, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: 0.523, ftImpact: 0, to: 0.014 } },
          { name: "Nasir Meyer", min: 35, pts: 16, reb: 3, ast: 3, stl: 1, blk: 2, to: 2, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: 5.35, zScores: { pts: 1.287, reb: -0.039, ast: 0.846, stl: 0.287, blk: 1.942, tpm: 2.627, fgImpact: 0.283, ftImpact: -1.058, to: -0.828 } },
          { name: "Uriyah Rojas", min: 26, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 6, composite: -5.26, zScores: { pts: -0.176, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -1.477, ftImpact: -0.646, to: -0.828 } },
          { name: "Khaden Bennett", min: 32, pts: 10, reb: 4, ast: 6, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.34, zScores: { pts: 0.409, reb: 0.316, ast: 2.473, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: 0.189, ftImpact: 0, to: -0.828 } },
          { name: "Neil Summers", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Renars Sondors", min: 17, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: 0.116, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -0.62, ftImpact: 0, to: 0.856 } },
          { name: "Linus Ruf", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Madden Smiley", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Canin Jefferson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Parker Gerrits", min: 23, pts: 3, reb: 4, ast: 3, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.615, reb: 0.316, ast: 0.846, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -1.477, ftImpact: 0, to: -1.67 } }
        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 71,
        players: [
          { name: "Aaron McBride", min: 32, pts: 8, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 0.85, zScores: { pts: 0.116, reb: 1.027, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: -0.646, to: 0.856 } },
          { name: "Jevon Porter", min: 36, pts: 21, reb: 6, ast: 0, stl: 3, blk: 2, to: 4, tpm: 1, fgm: 6, fga: 10, ftm: 8, fta: 8, composite: 8.16, zScores: { pts: 2.018, reb: 1.027, ast: -0.781, stl: 2.279, blk: 1.942, tpm: 0.206, fgImpact: 1.045, ftImpact: 2.941, to: -2.512 } },
          { name: "Zion Sensley", min: 34, pts: 13, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 4.37, zScores: { pts: 0.848, reb: 1.382, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 1.82, fgImpact: -0.192, ftImpact: 0.735, to: 0.014 } },
          { name: "Mazi Mosley", min: 22, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.762, reb: -0.75, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0, to: -0.828 } },
          { name: "Jasai Miles", min: 32, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.176, reb: -0.039, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.094, ftImpact: 0, to: -1.67 } },
          { name: "Andy Sigiscar", min: 12, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.762, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "AJ Thomas", min: 19, pts: 14, reb: 0, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 5, fta: 6, composite: 2.6, zScores: { pts: 0.994, reb: -1.106, ast: -0.239, stl: 2.279, blk: -0.519, tpm: 0.206, fgImpact: 0.189, ftImpact: 0.78, to: 0.014 } },
          { name: "All Wright", min: 13, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -0.323, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401912219",
      line: "American University Eagles 57 @ Pennsylvania Quakers 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMER", name: "American University Eagles", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 73,
        players: [
          { name: "Lucas Lueth", min: 38, pts: 3, reb: 5, ast: 2, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: 1.95, zScores: { pts: -0.615, reb: 0.672, ast: 0.303, stl: 1.283, blk: 1.942, tpm: 0.206, fgImpact: -1.857, ftImpact: 0, to: 0.014 } },
          { name: "Augustus Gerhart", min: 25, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.1, zScores: { pts: -0.176, reb: -0.039, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.284, ftImpact: 0, to: 0.014 } },
          { name: "TJ Power", min: 37, pts: 27, reb: 13, ast: 3, stl: 2, blk: 1, to: 3, tpm: 5, fgm: 7, fga: 17, ftm: 8, fta: 12, composite: 8.91, zScores: { pts: 2.896, reb: 3.515, ast: 0.846, stl: 1.283, blk: 0.711, tpm: 3.434, fgImpact: -0.812, ftImpact: -1.292, to: -1.67 } },
          { name: "Sir Mohammed", min: 15, pts: 6, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -0.176, reb: 0.672, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.62, ftImpact: 0, to: -0.828 } },
          { name: "Michael Zanoni", min: 35, pts: 16, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: 3.26, zScores: { pts: 1.287, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.479, ftImpact: 0.735, to: 0.856 } },
          { name: "Dalton Scantlebury", min: 7, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.75, zScores: { pts: -0.908, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.856 } },
          { name: "Ethan Lin", min: 9, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.615, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Isaiah Carroll", min: 13, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.03, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 1.284, ftImpact: 0, to: -0.828 } },
          { name: "Dorian Glogovac", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "AJ Levine", min: 18, pts: 4, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -1.02, zScores: { pts: -0.469, reb: -0.75, ast: 1.388, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.334, ftImpact: -0.691, to: 0.856 } }
        ]
      }
    },
      {
      id: "401911062",
      line: "Buffalo Bulls 59 @ Rhode Island Rams 67 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "BUF", name: "Buffalo Bulls", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "URI", name: "Rhode Island Rams", score: 67,
        players: [
          { name: "Nedas Raupelis", min: 18, pts: 4, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0, zScores: { pts: -0.469, reb: 0.672, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: 0.014 } },
          { name: "Matas Deniusas", min: 26, pts: 8, reb: 5, ast: 0, stl: 0, blk: 1, to: 5, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -2.18, zScores: { pts: 0.116, reb: 0.672, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.475, ftImpact: -0.323, to: -3.354 } },
          { name: "Jason Fontenet II", min: 36, pts: 10, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 3, fta: 4, composite: -0.78, zScores: { pts: 0.409, reb: 0.316, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.001, ftImpact: 0.045, to: -0.828 } },
          { name: "Dylan Williamson", min: 38, pts: 20, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 15, ftm: 4, fta: 6, composite: 2.33, zScores: { pts: 1.872, reb: -0.75, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 2.627, fgImpact: -0.86, ftImpact: -0.646, to: 0.014 } },
          { name: "Jahmere Tripp", min: 31, pts: 13, reb: 3, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 14, ftm: 2, fta: 2, composite: 1.39, zScores: { pts: 0.848, reb: -0.039, ast: -0.239, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -1.288, ftImpact: 0.735, to: -0.828 } },
          { name: "Javon Perry", min: 23, pts: 0, reb: 4, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: -1.054, reb: 0.316, ast: -0.781, stl: 0.287, blk: 1.942, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Mouhamed Sow", min: 12, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.762, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Jalen Harper", min: 29, pts: 7, reb: 6, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -1.68, zScores: { pts: -0.03, reb: 1.027, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.667, ftImpact: 0.045, to: -1.67 } },
          { name: "Jaen Chatman", min: 12, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -0.615, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.477, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401909704",
      line: "Bethune-Cookman Wildcats 73 @ Florida State Seminoles 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 73,
        players: [

        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 76,
        players: [
          { name: "Cooper Schwieger", min: 24, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.14, zScores: { pts: -0.03, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.523, ftImpact: 0, to: 0.856 } },
          { name: "Sebastian Rancik", min: 36, pts: 30, reb: 11, ast: 1, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 8, fga: 17, ftm: 13, fta: 16, composite: 3.13, zScores: { pts: 3.335, reb: 2.804, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.003, ftImpact: 1.604, to: -3.354 } },
          { name: "Marcis Ponder", min: 12, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.4, zScores: { pts: -1.054, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: -1.67 } },
          { name: "Martay Barnes", min: 17, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.3, zScores: { pts: -0.615, reb: -1.106, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0, to: 0.856 } },
          { name: "Kam Taylor", min: 31, pts: 21, reb: 2, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 10, fta: 11, composite: 2.4, zScores: { pts: 2.018, reb: -0.395, ast: -0.239, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -0.907, ftImpact: 2.618, to: -1.67 } },
          { name: "Alex Steen", min: 20, pts: 2, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1, zScores: { pts: -0.762, reb: 1.382, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Elisee Assui", min: 25, pts: 1, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -1.13, zScores: { pts: -0.908, reb: 0.672, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: -0.691, to: 0.856 } },
          { name: "Jasen Lopez", min: 14, pts: 9, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 6, ftm: 3, fta: 3, composite: 1.49, zScores: { pts: 0.263, reb: -0.395, ast: 0.846, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: -0.667, ftImpact: 1.103, to: -1.67 } },
          { name: "Brandon Bass Jr.", min: 21, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -0.615, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.096, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401920575",
      line: "Providence Friars 64 @ Villanova Wildcats 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Prov", name: "Providence Friars", score: 64,
        players: [
          { name: "Jacob Bannarbie", min: 18, pts: 7, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: -0.59, zScores: { pts: -0.03, reb: 1.738, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.284, ftImpact: -0.691, to: -0.828 } },
          { name: "Arrinten Page", min: 28, pts: 18, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 6, fga: 15, ftm: 4, fta: 4, composite: 4.25, zScores: { pts: 1.579, reb: 1.027, ast: 0.846, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: -0.86, ftImpact: 1.47, to: -0.828 } },
          { name: "Malik Mack", min: 34, pts: 13, reb: 6, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 11, ftm: 4, fta: 8, composite: -1.61, zScores: { pts: 0.848, reb: 1.027, ast: 1.931, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.954, ftImpact: -2.763, to: -1.67 } },
          { name: "Devin Vanterpool", min: 19, pts: 6, reb: 2, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 12, ftm: 2, fta: 3, composite: -4.75, zScores: { pts: -0.176, reb: -0.395, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -2.953, ftImpact: -0.323, to: -0.828 } },
          { name: "Miles Byrd", min: 19, pts: 0, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.73, zScores: { pts: -1.054, reb: -0.395, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Leonardo Marangon", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Elijah Saunders", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.615, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Samson Aletan", min: 10, pts: 0, reb: 5, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.71, zScores: { pts: -1.054, reb: 0.672, ast: -0.781, stl: 0.287, blk: 3.172, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Ryan Mela", min: 19, pts: 0, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 8, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.054, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -3.047, ftImpact: 0, to: 0.856 } },
          { name: "Gavin Hightower", min: 18, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 6, composite: -1.91, zScores: { pts: -0.176, reb: -0.395, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: -0.646, to: -0.828 } },
          { name: "Joe Pinion", min: 20, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 16, ftm: 0, fta: 0, composite: -4.77, zScores: { pts: 0.116, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -3.668, ftImpact: 0, to: -0.828 } }
        ]
      },
      home: {
        abbr: "Vill", name: "Villanova Wildcats", score: 73,
        players: [
          { name: "Kwame Evans Jr.", min: 21, pts: 9, reb: 6, ast: 1, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 4.98, zScores: { pts: 0.263, reb: 1.027, ast: -0.239, stl: 2.279, blk: 0.711, tpm: 1.013, fgImpact: -0.239, ftImpact: -0.691, to: 0.856 } },
          { name: "Luigi Suigo", min: 24, pts: 8, reb: 6, ast: 2, stl: 0, blk: 1, to: 6, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -2.09, zScores: { pts: 0.116, reb: 1.027, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.523, ftImpact: 0.735, to: -4.196 } },
          { name: "Tyler Perkins", min: 33, pts: 11, reb: 2, ast: 3, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 8, composite: 0.23, zScores: { pts: 0.555, reb: -0.395, ast: 0.846, stl: 2.279, blk: 0.711, tpm: -0.601, fgImpact: -1.001, ftImpact: -1.337, to: -0.828 } },
          { name: "Jake Fiegen", min: 38, pts: 9, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.6, zScores: { pts: 0.263, reb: 0.672, ast: -0.781, stl: -0.708, blk: 1.942, tpm: 1.82, fgImpact: -0.62, ftImpact: 0, to: 0.014 } },
          { name: "Elijah Crawford", min: 36, pts: 19, reb: 0, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 13, ftm: 6, fta: 6, composite: 0.49, zScores: { pts: 1.726, reb: -1.106, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.098, ftImpact: 2.206, to: -2.512 } },
          { name: "Devin Royal", min: 32, pts: 17, reb: 11, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 8, fta: 8, composite: 5.51, zScores: { pts: 1.433, reb: 2.804, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.57, ftImpact: 2.941, to: -1.67 } },
          { name: "Nico Onyekwere", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.6, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: -0.828 } },
          { name: "Adam Oumiddoch", min: 6, pts: 0, reb: 0, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Carter Fisk", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Darryl Simmons II", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401928355",
      line: "UC Santa Barbara Gauchos 56 @ Fresno State Bulldogs 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 56,
        players: [
          { name: "Eric Dibami", min: 27, pts: 10, reb: 6, ast: 0, stl: 0, blk: 3, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.409, reb: 1.027, ast: -0.781, stl: -0.708, blk: 3.172, tpm: -0.601, fgImpact: -0.145, ftImpact: 0, to: -1.67 } },
          { name: "CJ Shaw", min: 35, pts: 18, reb: 1, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 8, fta: 8, composite: 3.26, zScores: { pts: 1.579, reb: -0.75, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.145, ftImpact: 2.941, to: -0.828 } },
          { name: "RJ Smith", min: 35, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.615, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0, to: 0.856 } },
          { name: "Miro Little", min: 30, pts: 16, reb: 6, ast: 3, stl: 2, blk: 0, to: 6, tpm: 2, fgm: 6, fga: 17, ftm: 2, fta: 4, composite: -2.26, zScores: { pts: 1.287, reb: 1.027, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -1.621, ftImpact: -1.381, to: -4.196 } },
          { name: "Aidan Mahaney", min: 34, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 11, ftm: 2, fta: 2, composite: -4.27, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -3.381, ftImpact: 0.735, to: 0.856 } },
          { name: "Declan Duru Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Michael Simcoe", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: -0.828 } },
          { name: "Antonio Chol", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Koat Keat Tong", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Marvin McGhee IV", min: 18, pts: 5, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: -0.323, reb: 1.382, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.014 } },
          { name: "Viljami Vartiainen", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } }
        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 68,
        players: [
          { name: "Baye Fall", min: 29, pts: 4, reb: 5, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.23, zScores: { pts: -0.469, reb: 0.672, ast: -0.781, stl: 0.287, blk: 3.172, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Roger Fabrega Urpina", min: 24, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.92, zScores: { pts: -0.469, reb: -0.039, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0.735, to: -0.828 } },
          { name: "Brian Amuneke", min: 33, pts: 14, reb: 1, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 3, fta: 5, composite: -0.41, zScores: { pts: 0.994, reb: -0.75, ast: -0.781, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 0.998, ftImpact: -1.014, to: -0.828 } },
          { name: "Dragos Lungu", min: 31, pts: 17, reb: 3, ast: 0, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 12, ftm: 2, fta: 3, composite: 1.68, zScores: { pts: 1.433, reb: -0.039, ast: -0.781, stl: 2.279, blk: -0.519, tpm: 0.206, fgImpact: 1.092, ftImpact: -0.323, to: -1.67 } },
          { name: "Ross Candelino", min: 37, pts: 16, reb: 8, ast: 1, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: 5.99, zScores: { pts: 1.287, reb: 1.738, ast: -0.239, stl: -0.708, blk: 1.942, tpm: 1.013, fgImpact: -0.526, ftImpact: 1.47, to: 0.014 } },
          { name: "Marko Vuckovic", min: 11, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -0.469, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: -0.828 } },
          { name: "Rylan Parsley", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Prophet Johnson", min: 29, pts: 9, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 0.59, zScores: { pts: 0.263, reb: 0.672, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.189, ftImpact: 0.368, to: -0.828 } }
        ]
      }
    },
      {
      id: "401924740",
      line: "Temple Owls 78 @ Princeton Tigers 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tem", name: "Temple Owls", score: 78,
        players: [
          { name: "Mohamed Keita", min: 7, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.054, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "Dallis Dillard", min: 33, pts: 9, reb: 4, ast: 5, stl: 1, blk: 1, to: 5, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 5, composite: -0.56, zScores: { pts: 0.263, reb: 0.316, ast: 1.931, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.903, ftImpact: -1.014, to: -3.354 } },
          { name: "Gavin Griffiths", min: 32, pts: 11, reb: 4, ast: 1, stl: 1, blk: 3, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.27, zScores: { pts: 0.555, reb: 0.316, ast: -0.239, stl: 0.287, blk: 3.172, tpm: 1.82, fgImpact: 0.189, ftImpact: 0, to: -0.828 } },
          { name: "Cam Scott", min: 31, pts: 11, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 0.64, zScores: { pts: 0.555, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: -0.239, ftImpact: 0.735, to: -0.828 } },
          { name: "Derrian Ford", min: 33, pts: 15, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 5, fta: 6, composite: 2.75, zScores: { pts: 1.14, reb: 1.027, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.617, ftImpact: 0.78, to: -0.828 } },
          { name: "Edwin Suarez Jr.", min: 27, pts: 9, reb: 8, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 6, composite: 0.78, zScores: { pts: 0.263, reb: 1.738, ast: -0.239, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.523, ftImpact: -2.072, to: -0.828 } },
          { name: "Jordan Marsh", min: 14, pts: 10, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: 0.409, reb: 0.672, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.236, ftImpact: 0, to: 0.014 } },
          { name: "Dez White", min: 23, pts: 13, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.79, zScores: { pts: 0.848, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: 0.57, ftImpact: 0.735, to: -1.67 } }
        ]
      },
      home: {
        abbr: "Princ", name: "Princeton Tigers", score: 67,
        players: [
          { name: "Jacob Huggins", min: 22, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.48, zScores: { pts: -0.03, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.523, ftImpact: -0.691, to: 0.014 } },
          { name: "Malik Abdullahi", min: 21, pts: 16, reb: 3, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 9, ftm: 4, fta: 5, composite: 1.88, zScores: { pts: 1.287, reb: -0.039, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 1.426, ftImpact: 0.412, to: -1.67 } },
          { name: "Christopher Kirkpatrick", min: 30, pts: 7, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 12, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: -0.03, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -2.953, ftImpact: 0.735, to: 0.856 } },
          { name: "Jack Stanton", min: 32, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.469, reb: 0.316, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -2.191, ftImpact: 0, to: 0.014 } },
          { name: "Jackson Hicke", min: 36, pts: 20, reb: 4, ast: 2, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 10, fta: 10, composite: 8.2, zScores: { pts: 1.872, reb: 0.316, ast: 0.303, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: 0.236, ftImpact: 3.676, to: -0.828 } },
          { name: "CJ Happy", min: 13, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.762, reb: -0.75, ast: 0.303, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Louis O'Keefe", min: 23, pts: 11, reb: 3, ast: 0, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 0.84, zScores: { pts: 0.555, reb: -0.039, ast: -0.781, stl: 3.275, blk: -0.519, tpm: -0.601, fgImpact: -1.001, ftImpact: 0.78, to: -0.828 } },
          { name: "Peyton Seals", min: 5, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -1.054, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Landon Clark", min: 18, pts: 0, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -1.054, reb: 1.027, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.905, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401922519",
      line: "Southern Illinois Salukis 70 @ Drake Bulldogs 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 70,
        players: [
          { name: "Max Pikaar", min: 19, pts: 4, reb: 4, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.469, reb: 0.316, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: -1.67 } },
          { name: "Jaheem Webber", min: 25, pts: 9, reb: 6, ast: 2, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 4, composite: 6.26, zScores: { pts: 0.263, reb: 1.027, ast: 0.303, stl: 0.287, blk: 3.172, tpm: -0.601, fgImpact: 0.903, ftImpact: 0.045, to: 0.856 } },
          { name: "Jeremiah Jackson", min: 34, pts: 7, reb: 2, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 1.72, zScores: { pts: -0.03, reb: -0.395, ast: 1.388, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: -1.048, ftImpact: 0.735, to: 0.856 } },
          { name: "Jalen Haynes", min: 37, pts: 23, reb: 2, ast: 4, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 21, ftm: 4, fta: 7, composite: 1.98, zScores: { pts: 2.311, reb: -0.395, ast: 1.388, stl: 2.279, blk: -0.519, tpm: 1.82, fgImpact: -1.527, ftImpact: -1.704, to: -1.67 } },
          { name: "Damien Mayo Jr.", min: 30, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 3, composite: -3.2, zScores: { pts: 0.409, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.189, ftImpact: -0.323, to: -0.828 } },
          { name: "Prince Aligbe", min: 26, pts: 13, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 0, fta: 0, composite: 3.94, zScores: { pts: 0.848, reb: 0.672, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 1.045, ftImpact: 0, to: 0.014 } },
          { name: "Luke Susko", min: 17, pts: 2, reb: 5, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.762, reb: 0.672, ast: -0.781, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: -0.828 } },
          { name: "Caden Hawkins", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.78, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Brock McClure", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -0.762, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0, to: 0.856 } }
        ]
      },
      home: {
        abbr: "Drake", name: "Drake Bulldogs", score: 79,
        players: [
          { name: "Gabe Oldham", min: 27, pts: 15, reb: 6, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 5, fta: 8, composite: 3.16, zScores: { pts: 1.14, reb: 1.027, ast: 0.303, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.617, ftImpact: -1.337, to: 0.014 } },
          { name: "Jon Carroll", min: 19, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -0.76, zScores: { pts: 0.409, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.189, ftImpact: 0.735, to: 0.014 } },
          { name: "Dre Kindell", min: 33, pts: 18, reb: 1, ast: 4, stl: 3, blk: 1, to: 3, tpm: 3, fgm: 7, fga: 11, ftm: 1, fta: 2, composite: 6.14, zScores: { pts: 1.579, reb: -0.75, ast: 1.388, stl: 2.279, blk: 0.711, tpm: 1.82, fgImpact: 1.473, ftImpact: -0.691, to: -1.67 } },
          { name: "Owen Larson", min: 33, pts: 14, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 1.16, zScores: { pts: 0.994, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -0.145, ftImpact: 0.735, to: -0.828 } },
          { name: "Eli Shetlar", min: 24, pts: 5, reb: 6, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: -0.323, reb: 1.027, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0, to: 0.014 } },
          { name: "Justin Burns", min: 13, pts: 4, reb: 5, ast: 2, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.62, zScores: { pts: -0.469, reb: 0.672, ast: 0.303, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Griffen Goodbary", min: 11, pts: 7, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.99, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: -0.708, blk: 1.942, tpm: 0.206, fgImpact: 0.903, ftImpact: 0, to: 0.856 } },
          { name: "Bryson Bahl", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "LJ Rush", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Andrew Alia", min: 30, pts: 6, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.73, zScores: { pts: -0.176, reb: 0.316, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -1.048, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401921751",
      line: "Marist Red Foxes 55 @ Cincinnati Bearcats 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MRST", name: "Marist Red Foxes", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 73,
        players: [
          { name: "Adlan Elamin", min: 13, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Tyler Tejada", min: 33, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -5.58, zScores: { pts: -0.323, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.429, ftImpact: -0.691, to: -1.67 } },
          { name: "Riley Allenspach", min: 24, pts: 14, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 4.67, zScores: { pts: 0.994, reb: 1.382, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 2.188, ftImpact: 0, to: 0.014 } },
          { name: "Elijah Perryman", min: 24, pts: 15, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.11, zScores: { pts: 1.14, reb: 0.316, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: -0.145, ftImpact: 0.735, to: -0.828 } },
          { name: "MJ Collins Jr.", min: 31, pts: 22, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 13, ftm: 6, fta: 8, composite: 5.6, zScores: { pts: 2.165, reb: 1.027, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 2.627, fgImpact: -0.098, ftImpact: 0.089, to: -0.828 } },
          { name: "David Iweze", min: 14, pts: 3, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.63, zScores: { pts: -0.615, reb: 1.382, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -0.691, to: 0.856 } },
          { name: "Amani Lyles", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Jayden Hastings", min: 10, pts: 2, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 5, composite: -4.01, zScores: { pts: -0.762, reb: 0.316, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -1.143, ftImpact: -2.44, to: 0.856 } },
          { name: "Trevian Carson", min: 10, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Eric Mahaffey", min: 23, pts: 4, reb: 4, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -2.62, zScores: { pts: -0.469, reb: 0.316, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.428, ftImpact: -1.381, to: -1.67 } },
          { name: "Tylen Riley", min: 9, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -4.4, zScores: { pts: -0.176, reb: -0.395, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.094, ftImpact: -0.691, to: -2.512 } },
          { name: "Myles Colvin", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -6.82, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: -1.67 } }
        ]
      }
    },
      {
      id: "401920314",
      line: "Longwood Lancers 74 @ Georgia Tech Yellow Jackets 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LONG", name: "Longwood Lancers", score: 74,
        players: [

        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 84,
        players: [
          { name: "Jackson Fields", min: 21, pts: 7, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.64, zScores: { pts: -0.03, reb: 1.382, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.094, ftImpact: 0.735, to: -0.828 } },
          { name: "Cole Kirouac", min: 7, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.46, zScores: { pts: -0.908, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.856 } },
          { name: "Kayden Allen", min: 16, pts: 7, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.09, zScores: { pts: -0.03, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0.735, to: 0.856 } },
          { name: "Kaiden Bailey", min: 21, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.07, zScores: { pts: 0.555, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: -0.192, ftImpact: 0, to: 0.856 } },
          { name: "Kam Craft", min: 34, pts: 20, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 6.02, zScores: { pts: 1.872, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 4.241, fgImpact: 0.664, ftImpact: 0.735, to: 0.014 } },
          { name: "Ilja Kurucs", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Moustapha Diop", min: 10, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.762, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Victor Valdes", min: 24, pts: 9, reb: 4, ast: 6, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: 4.61, zScores: { pts: 0.263, reb: 0.316, ast: 2.473, stl: 1.283, blk: 0.711, tpm: 1.013, fgImpact: -0.667, ftImpact: 0.045, to: -0.828 } },
          { name: "Tylis Jordan", min: 30, pts: 16, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 8, fta: 9, composite: -0.34, zScores: { pts: 1.287, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.573, ftImpact: 1.883, to: -0.828 } },
          { name: "Jackson McVey", min: 12, pts: 7, reb: 6, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 3.2, zScores: { pts: -0.03, reb: 1.027, ast: 0.303, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.094, ftImpact: 0.735, to: 0.856 } },
          { name: "Nasir Whitlock", min: 20, pts: 4, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -1.44, zScores: { pts: -0.469, reb: -0.039, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: -1.058, to: 0.856 } }
        ]
      }
    },
      {
      id: "401920208",
      line: "Morgan State Bears 71 @ VCU Rams 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MORG", name: "Morgan State Bears", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "VCU", name: "VCU Rams", score: 100,
        players: [
          { name: "Lazar Djokovic", min: 29, pts: 24, reb: 5, ast: 3, stl: 3, blk: 4, to: 2, tpm: 2, fgm: 8, fga: 9, ftm: 6, fta: 11, composite: 10.8, zScores: { pts: 2.457, reb: 0.672, ast: 0.846, stl: 2.279, blk: 4.402, tpm: 1.013, fgImpact: 3.044, ftImpact: -3.086, to: -0.828 } },
          { name: "Michael Belle", min: 19, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 3, composite: -3.88, zScores: { pts: -0.469, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: -3.175, to: 0.014 } },
          { name: "Nyk Lewis", min: 28, pts: 17, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 8, fta: 9, composite: 3.76, zScores: { pts: 1.433, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.189, ftImpact: 1.883, to: 0.014 } },
          { name: "Blake Harper", min: 29, pts: 19, reb: 9, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 8, fta: 8, composite: 8.36, zScores: { pts: 1.726, reb: 2.093, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 1.76, ftImpact: 2.941, to: 0.014 } },
          { name: "Ahmad Nowell", min: 25, pts: 9, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.99, zScores: { pts: 0.263, reb: 0.316, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.62, ftImpact: 0.735, to: 0.014 } },
          { name: "Stefan Plisnic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -6.03, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -2.116, to: 0.856 } },
          { name: "Collin Ross", min: 5, pts: 1, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.08, zScores: { pts: -0.908, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: -0.828 } },
          { name: "Torey Alston", min: 14, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 8, fta: 9, composite: -1.14, zScores: { pts: 0.409, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 1.883, to: -0.828 } },
          { name: "Joshua Wyche", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Jordan Tillery", min: 14, pts: 11, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.57, zScores: { pts: 0.555, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 1.76, ftImpact: 0, to: 0.014 } },
          { name: "Sammy Jackson", min: 15, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.323, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0, to: 0.014 } },
          { name: "Nyle Ralph-Beyer", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Tyrell Ward", min: 16, pts: 0, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.15, zScores: { pts: -1.054, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401920082",
      line: "Bryant Bulldogs 63 @ George Mason Patriots 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BRY", name: "Bryant Bulldogs", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 77,
        players: [
          { name: "Michael Marcus Jr.", min: 13, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2, zScores: { pts: -0.323, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0.735, to: 0.856 } },
          { name: "Efeosa Oliogu-Elabor", min: 23, pts: 17, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 6, fta: 7, composite: 3.6, zScores: { pts: 1.433, reb: 1.027, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.998, ftImpact: 1.147, to: -0.828 } },
          { name: "Makhai Valentine", min: 26, pts: 6, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.06, zScores: { pts: -0.176, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.287, ftImpact: 0.735, to: 0.856 } },
          { name: "Baraka Okojie", min: 29, pts: 17, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 11, fta: 13, composite: 3.13, zScores: { pts: 1.433, reb: -0.395, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.142, ftImpact: 1.927, to: 0.014 } },
          { name: "Brayden O'Connor", min: 26, pts: 14, reb: 10, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 7, fta: 9, composite: 2.8, zScores: { pts: 0.994, reb: 2.449, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.142, ftImpact: 0.457, to: 0.014 } },
          { name: "Bryton Barrett", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Emmett Adair", min: 8, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -5.26, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: -0.691, to: 0.856 } },
          { name: "Shane Pendergrass", min: 12, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.88, zScores: { pts: -0.323, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: 0.735, to: 0.856 } },
          { name: "Elijah Jones", min: 13, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.762, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "James Nnaji", min: 16, pts: 6, reb: 3, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -2.1, zScores: { pts: -0.176, reb: -0.039, ast: -0.781, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.475, ftImpact: -1.381, to: -0.828 } },
          { name: "Lilian Marville", min: 6, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Peyton Miller", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 3, composite: -5.63, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.323, to: -0.828 } },
          { name: "Malik Presley", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401919000",
      line: "South Florida Bulls 86 @ Charleston Cougars 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SoFL", name: "South Florida Bulls", score: 86,
        players: [
          { name: "Zayden High", min: 28, pts: 14, reb: 6, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 2, fta: 2, composite: 3.67, zScores: { pts: 0.994, reb: 1.027, ast: -0.781, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.283, ftImpact: 0.735, to: 0.014 } },
          { name: "Chris Davis Jr.", min: 34, pts: 30, reb: 9, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 11, fga: 18, ftm: 5, fta: 8, composite: 6.2, zScores: { pts: 3.335, reb: 2.093, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 2.043, ftImpact: -1.337, to: -0.828 } },
          { name: "Josh Omojafo", min: 22, pts: 9, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: 0.263, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.57, ftImpact: 0, to: -0.828 } },
          { name: "Sonny Wilson", min: 37, pts: 12, reb: 7, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 17, ftm: 4, fta: 4, composite: 1.73, zScores: { pts: 0.701, reb: 1.382, ast: 1.388, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -3.24, ftImpact: 1.47, to: 0.856 } },
          { name: "Mike James", min: 32, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.17, zScores: { pts: -0.762, reb: -0.395, ast: -0.781, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0.735, to: 0.014 } },
          { name: "Garrett Johnson", min: 14, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -2.92, zScores: { pts: -0.469, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: 0.735, to: 0.014 } },
          { name: "Tiefing Diawara", min: 8, pts: 5, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.61, zScores: { pts: -0.323, reb: -0.75, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.856, ftImpact: 0, to: 0.856 } },
          { name: "Darren Moore", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Andrej Shoshkikj", min: 21, pts: 10, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 4, composite: 2.96, zScores: { pts: 0.409, reb: 0.316, ast: -0.781, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.523, ftImpact: 1.47, to: 0.856 } }
        ]
      },
      home: {
        abbr: "COFC", name: "Charleston Cougars", score: 81,
        players: [

        ]
      }
    },
      {
      id: "401917179",
      line: "Saint Joseph's Hawks 66 @ Penn State Nittany Lions 55 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 66,
        players: [
          { name: "Davis Kemper", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Sean Logan", min: 32, pts: 9, reb: 8, ast: 0, stl: 0, blk: 4, to: 5, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 0.84, zScores: { pts: 0.263, reb: 1.738, ast: -0.781, stl: -0.708, blk: 4.402, tpm: -0.601, fgImpact: 0.57, ftImpact: -0.691, to: -3.354 } },
          { name: "BJ Ranson", min: 36, pts: 26, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 18, ftm: 3, fta: 3, composite: 8.66, zScores: { pts: 2.75, reb: -0.395, ast: -0.239, stl: 1.283, blk: -0.519, tpm: 5.048, fgImpact: -0.384, ftImpact: 1.103, to: 0.014 } },
          { name: "Khaafiq Myers", min: 38, pts: 13, reb: 5, ast: 6, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 13, ftm: 0, fta: 3, composite: 0.02, zScores: { pts: 0.848, reb: 0.672, ast: 2.473, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -0.098, ftImpact: -3.175, to: -1.67 } },
          { name: "Austin Williford", min: 17, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.287, ftImpact: 0, to: -0.828 } },
          { name: "Keoni Sacco", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Donovan Flamer", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Mekai Johnson", min: 28, pts: 5, reb: 6, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.47, zScores: { pts: -0.323, reb: 1.027, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Logan Carey", min: 23, pts: 6, reb: 2, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 5, composite: -2.5, zScores: { pts: -0.176, reb: -0.395, ast: 0.846, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: -0.667, ftImpact: -2.44, to: -0.828 } },
          { name: "Owen Verna", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.615, reb: -1.106, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: -1.096, ftImpact: 0, to: -0.828 } }
        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: 55,
        players: [
          { name: "Roko Prkacin", min: 30, pts: 16, reb: 6, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 2.56, zScores: { pts: 1.287, reb: 1.027, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.283, ftImpact: 1.47, to: -1.67 } },
          { name: "Brant Byers", min: 21, pts: 6, reb: 0, ast: 0, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.176, reb: -1.106, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: -0.667, ftImpact: 0, to: -1.67 } },
          { name: "Josh Reed", min: 27, pts: 6, reb: 5, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 6, fta: 6, composite: 1.65, zScores: { pts: -0.176, reb: 0.672, ast: -0.239, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 2.206, to: -0.828 } },
          { name: "Roberts Blums", min: 29, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: 0.263, reb: -0.039, ast: -0.239, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: -2.097, ftImpact: 0, to: -2.512 } },
          { name: "Dasonte Bowen", min: 32, pts: 5, reb: 9, ast: 6, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: 4.36, zScores: { pts: -0.323, reb: 2.093, ast: 2.473, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.715, ftImpact: 1.103, to: -1.67 } },
          { name: "Francois Wibaut", min: 14, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -6.57, zScores: { pts: -0.908, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: -0.691, to: -0.828 } },
          { name: "Tim Oboh", min: 9, pts: 2, reb: 2, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.762, reb: -0.395, ast: -0.781, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: -1.67 } },
          { name: "Thomas Allard", min: 30, pts: 8, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -0.54, zScores: { pts: 0.116, reb: 0.672, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -1.048, ftImpact: -1.381, to: 0.014 } },
          { name: "Reggie Grodin", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Jay Rodgers", min: 7, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.762, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401911063",
      line: "Central Michigan Chippewas 57 @ Arkansas Razorbacks 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CMU", name: "Central Michigan Chippewas", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 88,
        players: [
          { name: "Cooper Bowser", min: 21, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 1, fta: 2, composite: 1.64, zScores: { pts: 0.848, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 2.569, ftImpact: -0.691, to: 0.856 } },
          { name: "JJ Andrews", min: 24, pts: 2, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -0.762, reb: 1.738, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: -0.828 } },
          { name: "Davion Thompson", min: 35, pts: 15, reb: 3, ast: 9, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: 5.4, zScores: { pts: 1.14, reb: -0.039, ast: 4.101, stl: -0.708, blk: -0.519, tpm: 2.627, fgImpact: -0.526, ftImpact: -0.691, to: 0.014 } },
          { name: "Jeremiah Wilkinson", min: 26, pts: 10, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 5, fta: 7, composite: -2.15, zScores: { pts: 0.409, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.048, ftImpact: -0.278, to: -0.828 } },
          { name: "Billy Richmond III", min: 29, pts: 13, reb: 3, ast: 5, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 6.79, zScores: { pts: 0.848, reb: -0.039, ast: 1.931, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: 1.045, ftImpact: 0.368, to: 0.014 } },
          { name: "Ilia Frolov", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.46, zScores: { pts: -0.908, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.856 } },
          { name: "Paulo Semedo", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Abdou Toure", min: 28, pts: 16, reb: 6, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 8, composite: 4.87, zScores: { pts: 1.287, reb: 1.027, ast: -0.781, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.998, ftImpact: 0.089, to: 0.856 } },
          { name: "Caleb Ourigou", min: 15, pts: 13, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 1.86, zScores: { pts: 0.848, reb: -0.039, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 1.76, ftImpact: 0.045, to: 0.856 } },
          { name: "Miikka Muurinen", min: 10, pts: 1, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -2.49, zScores: { pts: -0.908, reb: 0.316, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: -0.691, to: 0.014 } },
          { name: "Maper Maker", min: 8, pts: 4, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.8, zScores: { pts: -0.469, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.287, ftImpact: 0, to: 0.014 } },
          { name: "Ayden Kelley", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Amere Brown", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401909561",
      line: "Stonehill Skyhawks 55 @ Boston College Eagles 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STO", name: "Stonehill Skyhawks", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 57,
        players: [
          { name: "Brandon Benjamin", min: 30, pts: 13, reb: 15, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 6.9, zScores: { pts: 0.848, reb: 4.226, ast: -0.781, stl: -0.708, blk: 3.172, tpm: -0.601, fgImpact: 1.426, ftImpact: -0.691, to: 0.014 } },
          { name: "Colby Duggan", min: 16, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.176, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.094, ftImpact: 0, to: 0.014 } },
          { name: "Zak Smrekar", min: 33, pts: 2, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 2, composite: -1.84, zScores: { pts: -0.762, reb: 0.672, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -3.047, ftImpact: 0.735, to: 0.856 } },
          { name: "Money Williams", min: 35, pts: 16, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 19, ftm: 3, fta: 3, composite: 2.9, zScores: { pts: 1.287, reb: 0.672, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -2.383, ftImpact: 1.103, to: 0.856 } },
          { name: "Armoni Zeigler", min: 39, pts: 14, reb: 4, ast: 3, stl: 1, blk: 2, to: 0, tpm: 2, fgm: 5, fga: 16, ftm: 2, fta: 2, composite: 4.94, zScores: { pts: 0.994, reb: 0.316, ast: 0.846, stl: 0.287, blk: 1.942, tpm: 1.013, fgImpact: -2.05, ftImpact: 0.735, to: 0.856 } },
          { name: "Andrija Bukumirovic", min: 12, pts: 1, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.04, zScores: { pts: -0.908, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.856 } },
          { name: "Luke Hunger", min: 10, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.323, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0, to: 0.856 } },
          { name: "Ernest Shelton", min: 14, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -5.84, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -2.286, ftImpact: 0, to: 0.856 } },
          { name: "Jacob Furphy", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "JB Frankel", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401911478",
      line: "UC San Diego Tritons 67 @ San José State Spartans 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 67,
        players: [
          { name: "Leo Beath", min: 30, pts: 22, reb: 9, ast: 4, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 18, ftm: 4, fta: 4, composite: 8.68, zScores: { pts: 2.165, reb: 2.093, ast: 1.388, stl: 2.279, blk: -0.519, tpm: 1.013, fgImpact: -0.384, ftImpact: 1.47, to: -0.828 } },
          { name: "Dimitrije Vukicevic", min: 18, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 4, composite: -2.07, zScores: { pts: 0.263, reb: 0.316, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.523, ftImpact: -1.381, to: 0.014 } },
          { name: "Alex Chaikin", min: 15, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.615, reb: 0.672, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.477, ftImpact: 0, to: 0.856 } },
          { name: "Kayde Dotson", min: 27, pts: 11, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 15, ftm: 0, fta: 0, composite: -1.3, zScores: { pts: 0.555, reb: 0.672, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: -1.669, ftImpact: 0, to: -0.828 } },
          { name: "Jasen Brooks", min: 24, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -2.79, zScores: { pts: -0.762, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: -1.058, to: 0.856 } },
          { name: "Jake Holmes", min: 16, pts: 9, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.81, zScores: { pts: 0.263, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 0.523, ftImpact: 0, to: -0.828 } },
          { name: "Olavi Suutela", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -1.054, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Jaden Vance", min: 26, pts: 5, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 4, composite: -2.56, zScores: { pts: -0.323, reb: 1.027, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.477, ftImpact: -1.381, to: 0.856 } },
          { name: "Cade Pendleton", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "Jordan Johnson", min: 26, pts: 4, reb: 7, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.28, zScores: { pts: -0.469, reb: 1.382, ast: 1.931, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: -0.828 } }
        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: 83,
        players: [
          { name: "Robert Vaihola", min: 21, pts: 4, reb: 6, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.99, zScores: { pts: -0.469, reb: 1.027, ast: 0.846, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } },
          { name: "Mookie Cook", min: 26, pts: 4, reb: 5, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.33, zScores: { pts: -0.469, reb: 0.672, ast: 1.388, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: 0, to: 0.856 } },
          { name: "Joey Chammaa", min: 32, pts: 16, reb: 2, ast: 5, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 2, composite: 2.06, zScores: { pts: 1.287, reb: -0.395, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.711, ftImpact: -2.116, to: 0.856 } },
          { name: "JaVaughn Hannah", min: 18, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -6.44, zScores: { pts: -1.054, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.905, ftImpact: 0, to: -0.828 } },
          { name: "Mekhi Mason", min: 29, pts: 20, reb: 9, ast: 3, stl: 1, blk: 5, to: 1, tpm: 4, fgm: 8, fga: 11, ftm: 0, fta: 0, composite: 15.65, zScores: { pts: 1.872, reb: 2.093, ast: 0.846, stl: 0.287, blk: 5.632, tpm: 2.627, fgImpact: 2.282, ftImpact: 0, to: 0.014 } },
          { name: "KJ Martin Jr.", min: 22, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.62, zScores: { pts: -0.762, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: -0.828 } },
          { name: "Zine Eddine Bedri", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Oliver Kullamae", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Pasha Goodarzi", min: 29, pts: 26, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 8, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 9.3, zScores: { pts: 2.75, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 5.856, fgImpact: 1.52, ftImpact: 0.735, to: 0.014 } },
          { name: "Maurice Odum", min: 16, pts: 11, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 1.08, zScores: { pts: 0.555, reb: -0.75, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 0.142, ftImpact: -0.323, to: 0.014 } }
        ]
      }
    },
      {
      id: "401920898",
      line: "Purdue Fort Wayne Mastodons 40 @ Wisconsin Badgers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PFW", name: "Purdue Fort Wayne Mastodons", score: 40,
        players: [

        ]
      },
      home: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 71,
        players: [
          { name: "Will Garlock", min: 15, pts: 7, reb: 9, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 1.92, zScores: { pts: -0.03, reb: 2.093, ast: -0.239, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.142, ftImpact: -0.691, to: 0.014 } },
          { name: "Nolan Winter", min: 19, pts: 14, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 1, fta: 4, composite: 0.7, zScores: { pts: 0.994, reb: 1.027, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.664, ftImpact: -2.807, to: 0.856 } },
          { name: "Owen Foxwell", min: 17, pts: 0, reb: 7, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: 1.05, zScores: { pts: -1.054, reb: 1.382, ast: 0.846, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.143, ftImpact: 0, to: 0.856 } },
          { name: "Hayden Jones", min: 28, pts: 2, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -0.762, reb: 0.672, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: 0.014 } },
          { name: "Braeden Carrington", min: 17, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.5, zScores: { pts: 0.409, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.57, ftImpact: 0, to: 0.014 } },
          { name: "Isaac Riddle", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.52, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Victory Onuetu", min: 13, pts: 2, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: -0.762, reb: 1.738, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0, to: 0.014 } },
          { name: "Austin Rapp", min: 21, pts: 7, reb: 7, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 2, composite: -0.47, zScores: { pts: -0.03, reb: 1.382, ast: 0.303, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -1.382, ftImpact: -2.116, to: -0.828 } },
          { name: "Jalen Brown", min: 15, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 2.22, zScores: { pts: 0.409, reb: -0.395, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.523, ftImpact: 0.735, to: 0.856 } },
          { name: "Trey Autry", min: 12, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.323, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 0, to: 0.856 } },
          { name: "Zach Kinziger", min: 25, pts: 7, reb: 1, ast: 4, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: -0.03, reb: -0.75, ast: 1.388, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: -0.239, ftImpact: 0, to: 0.014 } },
          { name: "Eian Elmer", min: 16, pts: 7, reb: 2, ast: 2, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.77, zScores: { pts: -0.03, reb: -0.395, ast: 0.303, stl: 2.279, blk: 0.711, tpm: 0.206, fgImpact: 0.523, ftImpact: 0, to: -0.828 } }
        ]
      }
    },
      {
      id: "401920854",
      line: "St. Thomas Tommies 59 @ Stanford Cardinal 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STMN", name: "St. Thomas Tommies", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Stan", name: "Stanford Cardinal", score: 72,
        players: [
          { name: "Aidan Cammann", min: 24, pts: 10, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 4.15, zScores: { pts: 0.409, reb: 1.738, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.903, ftImpact: 1.47, to: 0.014 } },
          { name: "Evan Stinson", min: 7, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.856 } },
          { name: "Nick Townsend", min: 33, pts: 8, reb: 6, ast: 5, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 2.07, zScores: { pts: 0.116, reb: 1.027, ast: 1.931, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.62, ftImpact: 0.735, to: -2.512 } },
          { name: "Aziz Olajuwon", min: 28, pts: 15, reb: 5, ast: 0, stl: 1, blk: 3, to: 0, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 7.83, zScores: { pts: 1.14, reb: 0.672, ast: -0.781, stl: 0.287, blk: 3.172, tpm: 1.82, fgImpact: 0.664, ftImpact: 0, to: 0.856 } },
          { name: "Julius Price", min: 28, pts: 14, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 2.87, zScores: { pts: 0.994, reb: -0.039, ast: 0.303, stl: -0.708, blk: 0.711, tpm: 1.82, fgImpact: 0.57, ftImpact: 0.045, to: -0.828 } },
          { name: "Kristers Skrinda", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Donavin Young", min: 19, pts: 8, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 1.26, zScores: { pts: 0.116, reb: 1.027, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.142, ftImpact: 0.735, to: 0.856 } },
          { name: "Elias Obenyah", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -7.66, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: -2.512 } },
          { name: "Isaiah Rogers", min: 18, pts: 9, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.98, zScores: { pts: 0.263, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.142, ftImpact: 0.735, to: 0.856 } },
          { name: "Christian Bliss", min: 32, pts: 6, reb: 4, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.86, zScores: { pts: -0.176, reb: 0.316, ast: 1.931, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: -0.62, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401919742",
      line: "Chicago State Cougars 48 @ Missouri Tigers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "Mizzou", name: "Missouri Tigers", score: 71,
        players: [
          { name: "Toni Bryant", min: 26, pts: 14, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 1.81, zScores: { pts: 0.994, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 2.235, ftImpact: 0, to: 0.856 } },
          { name: "Bryson Tiller", min: 29, pts: 16, reb: 12, ast: 1, stl: 0, blk: 3, to: 4, tpm: 2, fgm: 7, fga: 8, ftm: 0, fta: 1, composite: 6.73, zScores: { pts: 1.287, reb: 3.16, ast: -0.239, stl: -0.708, blk: 3.172, tpm: 1.013, fgImpact: 2.616, ftImpact: -1.058, to: -2.512 } },
          { name: "Jason Crowe Jr.", min: 29, pts: 9, reb: 4, ast: 7, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 5.58, zScores: { pts: 0.263, reb: 0.316, ast: 3.016, stl: 3.275, blk: -0.519, tpm: 1.82, fgImpact: -1.763, ftImpact: 0, to: -0.828 } },
          { name: "Jamier Jones", min: 16, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.34, zScores: { pts: -0.469, reb: 0.316, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.735, to: 0.014 } },
          { name: "Kennard Davis Jr.", min: 27, pts: 9, reb: 4, ast: 3, stl: 2, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 3.76, zScores: { pts: 0.263, reb: 0.316, ast: 0.846, stl: 1.283, blk: 1.942, tpm: 0.206, fgImpact: -1.001, ftImpact: 0.735, to: -0.828 } },
          { name: "Nicholas Randall", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Luke Northweather", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Aidan Chronister", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.176, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.094, ftImpact: 0, to: 0.014 } },
          { name: "Jordan Crawford", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Cord Stansberry", min: 23, pts: 3, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 0.02, zScores: { pts: -0.615, reb: 0.672, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0, to: 0.856 } },
          { name: "Aaron Rowe", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Trent Pierce", min: 22, pts: 10, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.43, zScores: { pts: 0.409, reb: -1.106, ast: -0.239, stl: 0.287, blk: 0.711, tpm: 1.013, fgImpact: -0.239, ftImpact: 0.735, to: 0.856 } }
        ]
      }
    },
      {
      id: "401919054",
      line: "Houston Christian Huskies 79 @ TCU Horned Frogs 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HCU", name: "Houston Christian Huskies", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 99,
        players: [
          { name: "Xavier Edmonds", min: 24, pts: 13, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 5, fta: 5, composite: 2.27, zScores: { pts: 0.848, reb: 0.672, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.57, ftImpact: 1.838, to: -1.67 } },
          { name: "Robbie Avila", min: 27, pts: 15, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 5, fta: 5, composite: 1.96, zScores: { pts: 1.14, reb: -0.75, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.998, ftImpact: 1.838, to: -0.828 } },
          { name: "Tanner Toolson", min: 27, pts: 21, reb: 6, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 9, ftm: 6, fta: 6, composite: 10.85, zScores: { pts: 2.018, reb: 1.027, ast: 0.303, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: 2.235, ftImpact: 2.206, to: 0.856 } },
          { name: "Brock Harding", min: 29, pts: 11, reb: 3, ast: 3, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 4, composite: 1.78, zScores: { pts: 0.555, reb: -0.039, ast: 0.846, stl: 2.279, blk: 0.711, tpm: 0.206, fgImpact: -0.573, ftImpact: -1.381, to: -0.828 } },
          { name: "Micah Robinson", min: 31, pts: 13, reb: 5, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 4, fta: 6, composite: 3.27, zScores: { pts: 0.848, reb: 0.672, ast: 0.303, stl: 2.279, blk: -0.519, tpm: 0.206, fgImpact: 0.951, ftImpact: -0.646, to: -0.828 } },
          { name: "Ryan Hunt", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Milos Sojic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "DJ Thomas", min: 19, pts: 9, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: 1.12, zScores: { pts: 0.263, reb: 0.672, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0.412, to: 0.014 } },
          { name: "Sam Fleming", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Luke Bamgboye", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Ricards Aizpurs", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Trent Lincoln", min: 14, pts: 6, reb: 1, ast: 4, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 3.23, zScores: { pts: -0.176, reb: -0.75, ast: 1.388, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 1.47, to: 0.856 } },
          { name: "Gavin Sykes", min: 19, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 0.89, zScores: { pts: 0.555, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 0.903, ftImpact: -1.381, to: 0.856 } }
        ]
      }
    },
      {
      id: "401918990",
      line: "Little Rock Trojans 67 @ Memphis Tigers 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LR", name: "Little Rock Trojans", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Mem", name: "Memphis Tigers", score: 102,
        players: [
          { name: "Tylik Weeks", min: 22, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 5, ftm: 3, fta: 6, composite: -1.3, zScores: { pts: 0.701, reb: 0.672, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 1.332, ftImpact: -2.072, to: -1.67 } },
          { name: "Maxim Logue", min: 24, pts: 9, reb: 8, ast: 0, stl: 3, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 5, composite: 5.12, zScores: { pts: 0.263, reb: 1.738, ast: -0.781, stl: 2.279, blk: 1.942, tpm: -0.601, fgImpact: 1.284, ftImpact: -1.014, to: 0.014 } },
          { name: "Rihards Vavers", min: 21, pts: 5, reb: 2, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.61, zScores: { pts: -0.323, reb: -0.395, ast: -0.239, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: -0.691, to: -0.828 } },
          { name: "Luke Almodovar", min: 28, pts: 18, reb: 5, ast: 3, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 9, fta: 9, composite: 9.89, zScores: { pts: 1.579, reb: 0.672, ast: 0.846, stl: 0.287, blk: 1.942, tpm: 0.206, fgImpact: 0.189, ftImpact: 3.308, to: 0.856 } },
          { name: "Jayden Reid", min: 26, pts: 19, reb: 1, ast: 9, stl: 3, blk: 1, to: 5, tpm: 2, fgm: 6, fga: 10, ftm: 5, fta: 5, composite: 8.61, zScores: { pts: 1.726, reb: -0.75, ast: 4.101, stl: 2.279, blk: 0.711, tpm: 1.013, fgImpact: 1.045, ftImpact: 1.838, to: -3.354 } },
          { name: "William Whorton", min: 15, pts: 4, reb: 3, ast: 0, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 4.36, zScores: { pts: -0.469, reb: -0.039, ast: -0.781, stl: -0.708, blk: 5.632, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Jerry Deng", min: 7, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.03, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.142, ftImpact: 0, to: 0.856 } },
          { name: "Cello Jackson Jr.", min: 15, pts: 12, reb: 2, ast: 3, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.48, zScores: { pts: 0.701, reb: -0.395, ast: 0.846, stl: 2.279, blk: -0.519, tpm: 1.013, fgImpact: 1.379, ftImpact: 0, to: -0.828 } },
          { name: "Julius Thedford", min: 14, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -4.75, zScores: { pts: -1.054, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: -2.116, to: 0.014 } },
          { name: "Josh Holloway", min: 14, pts: 4, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 2, composite: -3.52, zScores: { pts: -0.469, reb: 0.316, ast: 0.846, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: -2.116, to: 0.014 } },
          { name: "Brandin Cummings", min: 14, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 1.16, zScores: { pts: 0.701, reb: -0.039, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 1.379, ftImpact: 0.368, to: 0.014 } }
        ]
      }
    },
      {
      id: "401911354",
      line: "UMBC Retrievers 54 @ Grand Canyon Lopes 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UMBC", name: "UMBC Retrievers", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 94,
        players: [
          { name: "Blake Barkley", min: 22, pts: 9, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.263, reb: 1.027, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.192, ftImpact: 0, to: 0.856 } },
          { name: "Efe Demirel", min: 18, pts: 9, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 1, composite: 1.46, zScores: { pts: 0.263, reb: -0.75, ast: -0.781, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.951, ftImpact: 0.368, to: 0.014 } },
          { name: "Jaden Henley", min: 26, pts: 15, reb: 9, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 6.33, zScores: { pts: 1.14, reb: 2.093, ast: 3.016, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.236, ftImpact: 0.045, to: 0.014 } },
          { name: "Tre Holloman", min: 29, pts: 21, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 8, fga: 10, ftm: 0, fta: 0, composite: 9.8, zScores: { pts: 2.018, reb: 0.672, ast: 1.388, stl: -0.708, blk: -0.519, tpm: 3.434, fgImpact: 2.663, ftImpact: 0, to: 0.856 } },
          { name: "Dylan Darling", min: 25, pts: 11, reb: 2, ast: 7, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.74, zScores: { pts: 0.555, reb: -0.395, ast: 3.016, stl: 0.287, blk: -0.519, tpm: 1.82, fgImpact: -0.192, ftImpact: 0, to: -0.828 } },
          { name: "Ezra Ausar", min: 10, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -3.75, zScores: { pts: -0.469, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: -1.058, to: -0.828 } },
          { name: "Amarion Dickerson", min: 24, pts: 4, reb: 8, ast: 3, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 1.33, zScores: { pts: -0.469, reb: 1.738, ast: 0.846, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: -1.429, ftImpact: 0, to: 0.014 } },
          { name: "Jack Sawyer", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.762, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Tyler Behrend", min: 22, pts: 12, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 3.39, zScores: { pts: 0.701, reb: 2.093, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 1.807, ftImpact: 0, to: 0.856 } },
          { name: "Micah Tucker", min: 16, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.323, reb: -1.106, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.856, ftImpact: 0, to: 0.014 } },
          { name: "Jaden Zimmerman", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.762, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401909511",
      line: "Canisius Golden Griffins 44 @ DePaul Blue Demons 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAN", name: "Canisius Golden Griffins", score: 44,
        players: [

        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 81,
        players: [
          { name: "Fabian Flores", min: 14, pts: 10, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 1.28, zScores: { pts: 0.409, reb: 0.316, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 1.379, ftImpact: 0, to: 0.014 } },
          { name: "Ade Popoola", min: 9, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.096, ftImpact: 0, to: 0.856 } },
          { name: "Noah Meeusen", min: 29, pts: 12, reb: 11, ast: 5, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 5, fga: 6, ftm: 1, fta: 3, composite: 5.14, zScores: { pts: 0.701, reb: 2.804, ast: 1.931, stl: 1.283, blk: 0.711, tpm: 0.206, fgImpact: 1.76, ftImpact: -1.749, to: -2.512 } },
          { name: "Brandon Maclin", min: 23, pts: 4, reb: 2, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -0.67, zScores: { pts: -0.469, reb: -0.395, ast: 0.303, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: -1.477, ftImpact: -0.691, to: 0.856 } },
          { name: "Layden Blocker", min: 23, pts: 6, reb: 6, ast: 4, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 4.18, zScores: { pts: -0.176, reb: 1.027, ast: 1.388, stl: 3.275, blk: 0.711, tpm: -0.601, fgImpact: -0.62, ftImpact: 0, to: -0.828 } },
          { name: "Jonas Johnson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Andrew Jensen", min: 3, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.762, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Theo Pierre-Justin", min: 11, pts: 5, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.32, zScores: { pts: -0.323, reb: 0.316, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.014 } },
          { name: "Magoon Gwath", min: 16, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -1.04, zScores: { pts: 0.263, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.142, ftImpact: 0.735, to: 0.014 } },
          { name: "Wilson Jacques", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Kruz McClure", min: 29, pts: 4, reb: 4, ast: 8, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 3, composite: -0.21, zScores: { pts: -0.469, reb: 0.316, ast: 3.558, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.477, ftImpact: -0.323, to: 0.014 } },
          { name: "Kahmare Holmes", min: 11, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 4, fta: 5, composite: 1.23, zScores: { pts: 0.555, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.903, ftImpact: 0.412, to: 0.014 } },
          { name: "Nate Kasher", min: 2, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.38, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Noah Smith", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Koree Cotton", min: 23, pts: 13, reb: 3, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 4.28, zScores: { pts: 0.848, reb: -0.039, ast: -0.239, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: 1.76, ftImpact: 0.735, to: 0.014 } }
        ]
      }
    },
      {
      id: "401920804",
      line: "Lehigh Mountain Hawks 59 @ Auburn Tigers 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LEH", name: "Lehigh Mountain Hawks", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: 90,
        players: [
          { name: "Adam Olsen", min: 20, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 1, fta: 3, composite: 1.27, zScores: { pts: 0.409, reb: 1.027, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.82, fgImpact: 0.523, ftImpact: -1.749, to: 0.014 } },
          { name: "Thomas Dowd", min: 23, pts: 5, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.16, zScores: { pts: -0.323, reb: 1.738, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: -0.691, to: 0.014 } },
          { name: "Narcisse Ngoy", min: 19, pts: 8, reb: 4, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 2.89, zScores: { pts: 0.116, reb: 0.316, ast: -0.781, stl: 0.287, blk: 3.172, tpm: -0.601, fgImpact: 0.903, ftImpact: -1.381, to: 0.856 } },
          { name: "George Kimble III", min: 27, pts: 20, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 6, fta: 6, composite: 6.22, zScores: { pts: 1.872, reb: -0.395, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -0.098, ftImpact: 2.206, to: 0.014 } },
          { name: "Kolby King", min: 25, pts: 6, reb: 11, ast: 7, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: 5.61, zScores: { pts: -0.176, reb: 2.804, ast: 3.016, stl: 2.279, blk: -0.519, tpm: -0.601, fgImpact: -0.667, ftImpact: -1.381, to: 0.856 } },
          { name: "Jeremiah Bowman", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Owen Freeman", min: 23, pts: 11, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 0.68, zScores: { pts: 0.555, reb: 1.027, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.192, ftImpact: 0.045, to: 0.856 } },
          { name: "Bukky Oboye", min: 14, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -6.51, zScores: { pts: -0.762, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: -2.116, to: -1.67 } },
          { name: "Caleb Williams", min: 20, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: 0.116, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.335, ftImpact: 0, to: 0.856 } },
          { name: "Simon Walker", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Blake Muschalek", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -1.054, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Tahaad Pettiford", min: 23, pts: 20, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 12, ftm: 5, fta: 6, composite: 2.96, zScores: { pts: 1.872, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 0.283, ftImpact: 0.78, to: -0.828 } }
        ]
      }
    },
      {
      id: "401920574",
      line: "Creighton Bluejays 65 @ Xavier Musketeers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Crei", name: "Creighton Bluejays", score: 65,
        players: [
          { name: "Oswin Erhunmwunse", min: 24, pts: 14, reb: 12, ast: 1, stl: 1, blk: 5, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 0, fta: 2, composite: 10.59, zScores: { pts: 0.994, reb: 3.16, ast: -0.239, stl: 0.287, blk: 5.632, tpm: -0.601, fgImpact: 2.616, ftImpact: -2.116, to: 0.856 } },
          { name: "Jackson McAndrew", min: 31, pts: 14, reb: 7, ast: 0, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 3.75, zScores: { pts: 0.994, reb: 1.382, ast: -0.781, stl: 1.283, blk: 0.711, tpm: 1.82, fgImpact: -0.145, ftImpact: -0.691, to: -0.828 } },
          { name: "Wes Enis", min: 34, pts: 11, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 19, ftm: 4, fta: 4, composite: -5.59, zScores: { pts: 0.555, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -4.81, ftImpact: 1.47, to: -1.67 } },
          { name: "BJ Davis", min: 26, pts: 12, reb: 3, ast: 9, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 5.15, zScores: { pts: 0.701, reb: -0.039, ast: 4.101, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.526, ftImpact: 0.735, to: 0.014 } },
          { name: "Austin Swartz", min: 16, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.054, reb: -0.039, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -2.286, ftImpact: 0, to: -1.67 } },
          { name: "Trevon Carter-Givens", min: 1, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Jasen Green", min: 14, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -3.52, zScores: { pts: -1.054, reb: 0.316, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -2.116, to: 0.856 } },
          { name: "Katrelle Harmon", min: 25, pts: 3, reb: 1, ast: 4, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.615, reb: -0.75, ast: 1.388, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: -0.691, to: -1.67 } },
          { name: "Brody Robinson", min: 7, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.014 } },
          { name: "Hudson Greer", min: 22, pts: 9, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -0.53, zScores: { pts: 0.263, reb: 1.027, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.763, ftImpact: 0.735, to: 0.014 } }
        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: 71,
        players: [
          { name: "Rolyns Aligbe", min: 19, pts: 0, reb: 7, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: 1.28, zScores: { pts: -1.054, reb: 1.382, ast: -0.239, stl: -0.708, blk: 3.172, tpm: -0.601, fgImpact: -1.524, ftImpact: 0, to: 0.856 } },
          { name: "Filip Borovicanin", min: 36, pts: 13, reb: 8, ast: 5, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 5.55, zScores: { pts: 0.848, reb: 1.738, ast: 1.931, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: 0.142, ftImpact: 0.78, to: -1.67 } },
          { name: "Mike Nwoko", min: 10, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 3, composite: -4.81, zScores: { pts: -0.908, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -1.749, to: 0.856 } },
          { name: "Tru Washington", min: 35, pts: 22, reb: 5, ast: 0, stl: 4, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 16, ftm: 3, fta: 4, composite: 5.38, zScores: { pts: 2.165, reb: 0.672, ast: -0.781, stl: 3.275, blk: -0.519, tpm: 1.82, fgImpact: 0.378, ftImpact: 0.045, to: -1.67 } },
          { name: "Chance Westry", min: 33, pts: 16, reb: 4, ast: 8, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 6, fga: 10, ftm: 4, fta: 5, composite: 4.66, zScores: { pts: 1.287, reb: 0.316, ast: 3.558, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 1.045, ftImpact: 0.412, to: -3.354 } },
          { name: "Asher Elson", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: -0.828 } },
          { name: "Gabriel Pozzato", min: 18, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 4, composite: -0.93, zScores: { pts: -0.469, reb: -0.039, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -1.524, ftImpact: 1.47, to: 0.014 } },
          { name: "Nikos Chitikoudis", min: 16, pts: 2, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -2.98, zScores: { pts: -0.762, reb: 0.672, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: -2.116, to: 0.014 } },
          { name: "Ruben Dominguez", min: 27, pts: 13, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 0.45, zScores: { pts: 0.848, reb: -0.395, ast: -0.781, stl: -0.708, blk: 0.711, tpm: 1.82, fgImpact: -0.954, ftImpact: 0.735, to: -0.828 } }
        ]
      }
    },
      {
      id: "401906813",
      line: "Oklahoma Sooners 51 @ SMU Mustangs 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 51,
        players: [
          { name: "Kai Rogers", min: 25, pts: 4, reb: 2, ast: 2, stl: 2, blk: 4, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.19, zScores: { pts: -0.469, reb: -0.395, ast: 0.303, stl: 1.283, blk: 4.402, tpm: -0.601, fgImpact: -0.667, ftImpact: 0, to: -1.67 } },
          { name: "Derrion Reid", min: 29, pts: 11, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 1.87, zScores: { pts: 0.555, reb: 0.316, ast: 0.846, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.573, ftImpact: 0.735, to: 0.014 } },
          { name: "Xzayvier Brown", min: 27, pts: 16, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 2.43, zScores: { pts: 1.287, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.711, ftImpact: 0.368, to: 0.014 } },
          { name: "Pop Isaacs", min: 31, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -1.1, zScores: { pts: 0.116, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -0.667, ftImpact: 0.045, to: -0.828 } },
          { name: "B.J. Edwards", min: 32, pts: 8, reb: 4, ast: 2, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 13, ftm: 1, fta: 2, composite: -0.95, zScores: { pts: 0.116, reb: 0.316, ast: 0.303, stl: 2.279, blk: 0.711, tpm: 0.206, fgImpact: -2.525, ftImpact: -0.691, to: -1.67 } },
          { name: "Gage Mayfield", min: 12, pts: 0, reb: 5, ast: 1, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: -1.054, reb: 0.672, ast: -0.239, stl: -0.708, blk: 3.172, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Tae Davis", min: 17, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.667, ftImpact: 0, to: 0.014 } },
          { name: "Khani Rooths", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Dayton Forsythe", min: 9, pts: 0, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.054, reb: -1.106, ast: 0.303, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } },
          { name: "Quincy Wadley", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      },
      home: {
        abbr: "SMU", name: "SMU Mustangs", score: 73,
        players: [
          { name: "Jaden Toombs", min: 26, pts: 15, reb: 9, ast: 1, stl: 5, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 9.98, zScores: { pts: 1.14, reb: 2.093, ast: -0.239, stl: 4.27, blk: 1.942, tpm: 0.206, fgImpact: 0.664, ftImpact: 0.735, to: -0.828 } },
          { name: "David Terrell Jr.", min: 30, pts: 12, reb: 2, ast: 6, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: 0.701, reb: -0.395, ast: 2.473, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.664, ftImpact: 0, to: -2.512 } },
          { name: "Rowan Brumbaugh", min: 21, pts: 2, reb: 1, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.762, reb: -0.75, ast: 0.846, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: -0.828 } },
          { name: "Oziyah Sellers", min: 35, pts: 16, reb: 4, ast: 3, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 1, composite: 3.63, zScores: { pts: 1.287, reb: 0.316, ast: 0.846, stl: 0.287, blk: 0.711, tpm: 2.627, fgImpact: 0.283, ftImpact: -1.058, to: -1.67 } },
          { name: "Jakub Szumert", min: 20, pts: 6, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: 0.75, zScores: { pts: -0.176, reb: 0.316, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 1.47, to: 0.856 } },
          { name: "Jermaine O'Neal Jr.", min: 21, pts: 8, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: 0.116, reb: -0.395, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.523, ftImpact: 0, to: 0.856 } },
          { name: "Billy White III", min: 7, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Johan Munch", min: 14, pts: 4, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1, zScores: { pts: -0.469, reb: 0.672, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.735, to: 0.856 } },
          { name: "Nic Codie", min: 20, pts: 10, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.79, zScores: { pts: 0.409, reb: 1.027, ast: -0.239, stl: -0.708, blk: 1.942, tpm: 1.013, fgImpact: 1.332, ftImpact: 0, to: 0.014 } },
          { name: "Jacob Patrick", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Cameron Lomax", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401922520",
      line: "Evansville Purple Aces 75 @ Valparaiso Beacons 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 75,
        players: [
          { name: "Gustav Winther", min: 32, pts: 10, reb: 5, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 1, composite: 2.34, zScores: { pts: 0.409, reb: 0.672, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.998, ftImpact: -1.058, to: 0.856 } },
          { name: "AJ Casey", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 4, fta: 6, composite: -6.51, zScores: { pts: -0.176, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.857, ftImpact: -0.646, to: -0.828 } },
          { name: "Bryce Quinet", min: 31, pts: 22, reb: 1, ast: 6, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 7, fga: 15, ftm: 8, fta: 11, composite: -0.58, zScores: { pts: 2.165, reb: -0.75, ast: 2.473, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.05, ftImpact: -0.234, to: -3.354 } },
          { name: "Max Langenfeld", min: 32, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.04, zScores: { pts: 0.848, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: -0.145, ftImpact: 0, to: 0.856 } },
          { name: "Makuei Riek", min: 28, pts: 2, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -3.69, zScores: { pts: -0.762, reb: 0.672, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -2.286, ftImpact: 0.735, to: 0.014 } },
          { name: "Yannick Pinas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "James Dyson-Merwe", min: 6, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -0.762, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: -0.828 } },
          { name: "Caden Symons", min: 23, pts: 11, reb: 9, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 4.02, zScores: { pts: 0.555, reb: 2.093, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.239, ftImpact: 1.47, to: 0.856 } },
          { name: "Junior Kemm", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0, to: 0.856 } },
          { name: "Luke Ellspermann", min: 6, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -3.9, zScores: { pts: -0.615, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.368, to: 0.014 } },
          { name: "Aaron Gutman", min: 15, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -0.14, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.381, ftImpact: 0.735, to: 0.856 } }
        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 82,
        players: [
          { name: "Carter Hopoi", min: 23, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 2, fta: 4, composite: -3.73, zScores: { pts: 0.116, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.382, ftImpact: -1.381, to: 0.856 } },
          { name: "JT Pettigrew", min: 30, pts: 28, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 12, ftm: 6, fta: 7, composite: 9.07, zScores: { pts: 3.043, reb: 1.382, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 2.627, fgImpact: 2.71, ftImpact: 1.147, to: -0.828 } },
          { name: "Terron Garrett", min: 31, pts: 14, reb: 3, ast: 1, stl: 4, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 2.23, zScores: { pts: 0.994, reb: -0.039, ast: -0.239, stl: 3.275, blk: 0.711, tpm: -0.601, fgImpact: -0.098, ftImpact: 0.735, to: -2.512 } },
          { name: "Sader Servilus", min: 27, pts: 6, reb: 5, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.51, zScores: { pts: -0.176, reb: 0.672, ast: -0.239, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: -0.239, ftImpact: 0, to: 0.856 } },
          { name: "Rakim Chaney", min: 29, pts: 11, reb: 6, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 9, fta: 11, composite: 2.57, zScores: { pts: 0.555, reb: 1.027, ast: 2.473, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.857, ftImpact: 1.192, to: 0.014 } },
          { name: "Hudson Scroggins", min: 7, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.762, reb: 0.672, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Kobe Walker", min: 16, pts: 2, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -1.69, zScores: { pts: -0.762, reb: 0.672, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: -2.116, to: 0.856 } },
          { name: "Rajan Roberts", min: 11, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -4.46, zScores: { pts: -0.323, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: -0.691, to: 0.014 } },
          { name: "Justus McNair", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.44, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.524, ftImpact: 0, to: 0.856 } },
          { name: "Bruno Alocen", min: 14, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 4, fta: 4, composite: -2, zScores: { pts: -0.176, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 1.47, to: 0.014 } }
        ]
      }
    },
      {
      id: "401921762",
      line: "Southern Utah Thunderbirds 58 @ Utah Utes 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SUU", name: "Southern Utah Thunderbirds", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 68,
        players: [
          { name: "Jaxon Johnson", min: 23, pts: 3, reb: 8, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.615, reb: 1.738, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.096, ftImpact: 0, to: -1.67 } },
          { name: "Fynn Schott", min: 22, pts: 11, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 6, composite: -0.95, zScores: { pts: 0.555, reb: -0.395, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 1.332, ftImpact: -2.072, to: 0.014 } },
          { name: "Jackson Holcombe", min: 23, pts: 16, reb: 6, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 3, composite: 7.55, zScores: { pts: 1.287, reb: 1.027, ast: 0.303, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: 2.616, ftImpact: -0.323, to: 0.014 } },
          { name: "Trey Campbell", min: 35, pts: 16, reb: 6, ast: 6, stl: 0, blk: 2, to: 3, tpm: 1, fgm: 5, fga: 11, ftm: 5, fta: 6, composite: 5.19, zScores: { pts: 1.287, reb: 1.027, ast: 2.473, stl: -0.708, blk: 1.942, tpm: 0.206, fgImpact: -0.145, ftImpact: 0.78, to: -1.67 } },
          { name: "Taison Chatman", min: 28, pts: 10, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 1.54, zScores: { pts: 0.409, reb: -0.039, ast: -0.239, stl: -0.708, blk: 1.942, tpm: 0.206, fgImpact: -0.192, ftImpact: -0.691, to: 0.856 } },
          { name: "Zati Loubaki", min: 15, pts: 3, reb: 2, ast: 0, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 0.43, zScores: { pts: -0.615, reb: -0.395, ast: -0.781, stl: 2.279, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: -0.691, to: 0.856 } },
          { name: "Alec Anigbata", min: 14, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.6, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.735, to: 0.856 } },
          { name: "Malek Gomma", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -5.3, zScores: { pts: -0.908, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.014 } },
          { name: "Lucas Langarita", min: 11, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Styles Clemmons", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "TJ Burch", min: 21, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.34, zScores: { pts: -0.469, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401921745",
      line: "La Salle Explorers 49 @ BYU Cougars 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 49,
        players: [
          { name: "Anthony Finkley", min: 26, pts: 3, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.615, reb: -0.039, ast: 0.303, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.857, ftImpact: 0, to: -0.828 } },
          { name: "Noah Collier", min: 21, pts: 8, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 6, composite: 0.25, zScores: { pts: 0.116, reb: 1.738, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.094, ftImpact: -0.646, to: 0.014 } },
          { name: "Jaden Johnson", min: 25, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.71, zScores: { pts: -0.176, reb: -0.395, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0.735, to: -0.828 } },
          { name: "Kam Burton", min: 25, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -3.75, zScores: { pts: -0.03, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.429, ftImpact: 0.735, to: -0.828 } },
          { name: "Rob Dockery", min: 28, pts: 12, reb: 6, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 13, ftm: 5, fta: 6, composite: -3.49, zScores: { pts: 0.701, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -2.525, ftImpact: 0.78, to: -1.67 } },
          { name: "Francois Nkoy-Eale", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Bowyn Beatty", min: 17, pts: 4, reb: 4, ast: 3, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: -0.469, reb: 0.316, ast: 0.846, stl: -0.708, blk: 1.942, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: 0.014 } },
          { name: "Vice Zanki", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.615, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Breylon Webb", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "RJ Smith", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Jamison Lynam", min: 8, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.054, reb: -1.106, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.014 } },
          { name: "Devin Booker", min: 19, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.176, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.239, ftImpact: 0, to: 0.014 } },
          { name: "Trey Moss", min: 17, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.054, reb: -0.039, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.524, ftImpact: 0, to: 0.014 } }
        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: 78,
        players: [
          { name: "Bruce Branch III", min: 24, pts: 8, reb: 7, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: 0.64, zScores: { pts: 0.116, reb: 1.382, ast: -0.239, stl: -0.708, blk: 1.942, tpm: 0.206, fgImpact: -1.382, ftImpact: -0.691, to: 0.014 } },
          { name: "Jake Wahlin", min: 21, pts: 3, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.615, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.715, ftImpact: 0, to: 0.014 } },
          { name: "Jaxon Kohler", min: 22, pts: 18, reb: 8, ast: 1, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 7, fga: 14, ftm: 2, fta: 2, composite: 5.17, zScores: { pts: 1.579, reb: 1.738, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 1.013, fgImpact: 0.33, ftImpact: 0.735, to: 0.014 } },
          { name: "Tyler Betsey", min: 22, pts: 17, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 4.96, zScores: { pts: 1.433, reb: -1.106, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 3.434, fgImpact: 1.807, ftImpact: 0, to: 0.856 } },
          { name: "Robert Wright III", min: 28, pts: 18, reb: 1, ast: 8, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 4, fta: 4, composite: 7.85, zScores: { pts: 1.579, reb: -0.75, ast: 3.558, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: 1.045, ftImpact: 1.47, to: -0.828 } },
          { name: "Dovydas Buika", min: 12, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -1.054, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Brooks Bahr", min: 14, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.18, zScores: { pts: -0.469, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: -1.058, to: 0.856 } },
          { name: "Dean Rueckert", min: 5, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.615, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Khadim Mboup", min: 18, pts: 2, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: -0.762, reb: 0.316, ast: 0.846, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -1.477, ftImpact: 0, to: 0.014 } },
          { name: "Brody Kozlowski", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Dawson Baker", min: 19, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: 0.856 } },
          { name: "Petar Ostojic", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Nate Pickens", min: 9, pts: 3, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.47, zScores: { pts: -0.615, reb: -0.75, ast: 0.303, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.428, ftImpact: -1.058, to: 0.014 } }
        ]
      }
    },
      {
      id: "401917585",
      line: "Harvard Crimson 72 @ Saint Mary's Gaels 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Harv", name: "Harvard Crimson", score: 72,
        players: [
          { name: "Luca Ace-Nasteski", min: 11, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.762, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.014 } },
          { name: "Thomas Batties II", min: 21, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.323, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.429, ftImpact: 0, to: 0.014 } },
          { name: "Tey Barbour", min: 25, pts: 14, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 4.57, zScores: { pts: 0.994, reb: -0.75, ast: -0.239, stl: 0.287, blk: 0.711, tpm: 2.627, fgImpact: 0.189, ftImpact: 0.735, to: 0.014 } },
          { name: "Ben Eisendrath", min: 17, pts: 2, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.762, reb: -0.75, ast: 0.846, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -1.096, ftImpact: 0, to: 0.856 } },
          { name: "Robert Hinton", min: 27, pts: 22, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 16, ftm: 5, fta: 6, composite: 1.14, zScores: { pts: 2.165, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.378, ftImpact: 0.78, to: 0.014 } },
          { name: "Avner Dror", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Ryan Sullivan", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -0.762, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.856 } },
          { name: "Kenan Parrish", min: 21, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.32, zScores: { pts: -0.469, reb: -0.039, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.287, ftImpact: 0, to: 0.856 } },
          { name: "Julian Adigun", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Brandon Burrell", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Joseph Quartey", min: 16, pts: 0, reb: 1, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -1.054, reb: -0.75, ast: 1.388, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "Frankie Mannino", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "Jason Singleton", min: 28, pts: 21, reb: 5, ast: 4, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 9, fga: 12, ftm: 3, fta: 5, composite: 6.26, zScores: { pts: 2.018, reb: 0.672, ast: 1.388, stl: 3.275, blk: -0.519, tpm: -0.601, fgImpact: 2.71, ftImpact: -1.014, to: -1.67 } },
          { name: "Dutch Dowdell", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.762, ftImpact: 0, to: 0.856 } },
          { name: "Xavier Nesbitt", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 87,
        players: [
          { name: "Vangelis Zougris", min: 26, pts: 14, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 6, ftm: 2, fta: 2, composite: 4.47, zScores: { pts: 0.994, reb: 1.382, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 2.569, ftImpact: 0.735, to: 0.856 } },
          { name: "Salih Altuntas", min: 13, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.762, reb: -0.75, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0, to: 0.014 } },
          { name: "Mantas Juzenas", min: 33, pts: 24, reb: 4, ast: 5, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 7, fga: 14, ftm: 8, fta: 8, composite: 6.09, zScores: { pts: 2.457, reb: 0.316, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 0.33, ftImpact: 2.941, to: -1.67 } },
          { name: "Jeremy Dent-Smith", min: 29, pts: 6, reb: 1, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 0.85, zScores: { pts: -0.176, reb: -0.75, ast: 0.846, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: -0.334, ftImpact: 0.045, to: 0.014 } },
          { name: "Joshua Dent", min: 35, pts: 12, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 3.62, zScores: { pts: 0.701, reb: -0.039, ast: 1.931, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -0.239, ftImpact: 1.47, to: 0.014 } },
          { name: "Trent MacLean", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Thomas Ndong", min: 9, pts: 7, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 5, fta: 6, composite: 0.23, zScores: { pts: -0.03, reb: -0.039, ast: -0.781, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.78, to: 0.856 } },
          { name: "Kevin Gad", min: 12, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -2.15, zScores: { pts: -0.176, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0.368, to: 0.856 } },
          { name: "Jazz Gardner", min: 3, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.75, zScores: { pts: -0.908, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -0.691, to: 0.856 } },
          { name: "Luke Fennell", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.27, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: -0.828 } },
          { name: "Darius Bivins", min: 27, pts: 15, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 7, fta: 8, composite: 1.58, zScores: { pts: 1.14, reb: 0.672, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.62, ftImpact: 1.515, to: -1.67 } },
          { name: "Rory Hawke", min: 9, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.054, reb: -0.039, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401920725",
      line: "Washington State Cougars 65 @ Eastern Washington Eagles 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 65,
        players: [
          { name: "Dominik Robinson", min: 15, pts: 11, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 7, fta: 7, composite: 2.68, zScores: { pts: 0.555, reb: 0.672, ast: -0.781, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 2.573, to: 0.014 } },
          { name: "Ronnie Harrison", min: 31, pts: 8, reb: 11, ast: 1, stl: 1, blk: 2, to: 4, tpm: 1, fgm: 1, fga: 6, ftm: 5, fta: 6, composite: 1.91, zScores: { pts: 0.116, reb: 2.804, ast: -0.239, stl: 0.287, blk: 1.942, tpm: 0.206, fgImpact: -1.477, ftImpact: 0.78, to: -2.512 } },
          { name: "Lazerek Houston", min: 32, pts: 7, reb: 0, ast: 5, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: -1.81, zScores: { pts: -0.03, reb: -1.106, ast: 1.931, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: -0.239, ftImpact: -1.058, to: -2.512 } },
          { name: "Jaylen Harrell", min: 29, pts: 11, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.52, zScores: { pts: 0.555, reb: 0.672, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.189, ftImpact: 0.735, to: -0.828 } },
          { name: "Jamari Phillips", min: 32, pts: 16, reb: 4, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 15, ftm: 4, fta: 6, composite: 2.68, zScores: { pts: 1.287, reb: 0.316, ast: -0.239, stl: 2.279, blk: -0.519, tpm: 1.013, fgImpact: -1.669, ftImpact: -0.646, to: 0.856 } },
          { name: "Mohamed Sankhe", min: 10, pts: 0, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -3.38, zScores: { pts: -1.054, reb: 1.382, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: -2.116, to: 0.856 } },
          { name: "Fraser Roxburgh", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Tyler Kropp", min: 18, pts: 8, reb: 7, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: 0.116, reb: 1.382, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.951, ftImpact: 0, to: -1.67 } },
          { name: "Ladji Dembele", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.047, ftImpact: 0.735, to: 0.014 } },
          { name: "Brayden Kyman", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } },
          { name: "RJ Jones", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -7.5, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -1.905, ftImpact: 0, to: -0.828 } },
          { name: "Casey Jones", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.14, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.014 } }
        ]
      },
      home: {
        abbr: "EWU", name: "Eastern Washington Eagles", score: 59,
        players: [

        ]
      }
    },
      {
      id: "401920127",
      line: "Cal Poly Mustangs 89 @ UNLV Rebels 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CP", name: "Cal Poly Mustangs", score: 89,
        players: [

        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: 92,
        players: [
          { name: "Tyler Harris", min: 33, pts: 12, reb: 3, ast: 1, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 3.28, zScores: { pts: 0.701, reb: -0.039, ast: -0.239, stl: 1.283, blk: 1.942, tpm: -0.601, fgImpact: -0.192, ftImpact: 0.412, to: 0.014 } },
          { name: "Jeremy Foumena", min: 17, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.762, reb: 1.027, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Cam Miles", min: 33, pts: 30, reb: 2, ast: 3, stl: 4, blk: 0, to: 4, tpm: 5, fgm: 9, fga: 16, ftm: 7, fta: 7, composite: 11.22, zScores: { pts: 3.335, reb: -0.395, ast: 0.846, stl: 3.275, blk: -0.519, tpm: 3.434, fgImpact: 1.187, ftImpact: 2.573, to: -2.512 } },
          { name: "Terrance Ford Jr.", min: 24, pts: 5, reb: 1, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.43, zScores: { pts: -0.323, reb: -0.75, ast: 0.303, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: 0.475, ftImpact: 0.368, to: -1.67 } },
          { name: "AJ Storr", min: 35, pts: 25, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 18, ftm: 6, fta: 7, composite: 2.59, zScores: { pts: 2.604, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.425, ftImpact: 1.147, to: -0.828 } },
          { name: "MJ Thomas", min: 24, pts: 8, reb: 7, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 7, composite: 1.83, zScores: { pts: 0.116, reb: 1.382, ast: 0.303, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: -1.704, to: 0.856 } },
          { name: "Issac Williamson", min: 17, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -2.3, zScores: { pts: -0.469, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: 0.047, ftImpact: -0.691, to: 0.014 } },
          { name: "Dontrez Williams", min: 13, pts: 6, reb: 1, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.47, zScores: { pts: -0.176, reb: -0.75, ast: 0.303, stl: 1.283, blk: 0.711, tpm: -0.601, fgImpact: 0.523, ftImpact: 0, to: -0.828 } },
          { name: "Kota Suttle Jr.", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      }
    },
      {
      id: "401917586",
      line: "Pacific Tigers 83 @ Sacramento State Hornets 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 83,
        players: [
          { name: "Gavin Ripp", min: 16, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.92, zScores: { pts: -0.762, reb: 0.316, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0.735, to: 0.856 } },
          { name: "Jaion Pitt", min: 33, pts: 17, reb: 11, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 15, ftm: 5, fta: 8, composite: 1.22, zScores: { pts: 1.433, reb: 2.804, ast: -0.239, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.86, ftImpact: -1.337, to: 0.014 } },
          { name: "Adriel Nyorha", min: 38, pts: 14, reb: 11, ast: 1, stl: 1, blk: 0, to: 6, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: 0.994, reb: 2.804, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.098, ftImpact: 0, to: -4.196 } },
          { name: "CJ Jones", min: 27, pts: 19, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 9, ftm: 4, fta: 5, composite: 2.75, zScores: { pts: 1.726, reb: -0.039, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: 1.426, ftImpact: 0.412, to: -1.67 } },
          { name: "Dug McDaniel", min: 30, pts: 10, reb: 2, ast: 6, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 16, ftm: 2, fta: 2, composite: 1.35, zScores: { pts: 0.409, reb: -0.395, ast: 2.473, stl: 1.283, blk: -0.519, tpm: 1.013, fgImpact: -3.668, ftImpact: 0.735, to: 0.014 } },
          { name: "Jaylen Thompson", min: 19, pts: 5, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 5, fta: 6, composite: 0.93, zScores: { pts: -0.323, reb: 0.672, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: -0.762, ftImpact: 0.78, to: 0.856 } },
          { name: "Jacob McFarland", min: 12, pts: 2, reb: 8, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.11, zScores: { pts: -0.762, reb: 1.738, ast: -0.781, stl: 0.287, blk: 0.711, tpm: -0.601, fgImpact: -0.334, ftImpact: 0, to: 0.856 } },
          { name: "Damarion Vann-Kelly", min: 19, pts: 14, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 4.1, zScores: { pts: 0.994, reb: 0.316, ast: -0.239, stl: 0.287, blk: -0.519, tpm: 2.627, fgImpact: -0.954, ftImpact: 0.735, to: 0.856 } },
          { name: "Po'Boigh King", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.054, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.381, ftImpact: 0, to: 0.856 } }
        ]
      },
      home: {
        abbr: "SAC", name: "Sacramento State Hornets", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401911529",
      line: "UC Davis Aggies 71 @ Seattle U Redhawks 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 71,
        players: [
          { name: "Isaiah Chappell", min: 28, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.176, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -2.191, ftImpact: 0, to: 0.014 } },
          { name: "Ylan Esso-Essis", min: 18, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.74, zScores: { pts: -0.03, reb: -0.75, ast: -0.239, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -0.287, ftImpact: 0.735, to: 0.856 } },
          { name: "Jalen Stokes", min: 28, pts: 17, reb: 2, ast: 3, stl: 4, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 3, fta: 3, composite: 6.51, zScores: { pts: 1.433, reb: -0.395, ast: 0.846, stl: 3.275, blk: -0.519, tpm: 1.013, fgImpact: 1.426, ftImpact: 1.103, to: -1.67 } },
          { name: "Brayden Fagbemi", min: 35, pts: 20, reb: 5, ast: 6, stl: 4, blk: 1, to: 4, tpm: 2, fgm: 6, fga: 12, ftm: 6, fta: 6, composite: 9.99, zScores: { pts: 1.872, reb: 0.672, ast: 2.473, stl: 3.275, blk: 0.711, tpm: 1.013, fgImpact: 0.283, ftImpact: 2.206, to: -2.512 } },
          { name: "Connor Sevilla", min: 36, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.98, zScores: { pts: -0.03, reb: -0.395, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: -1.429, ftImpact: 0.735, to: 0.856 } },
          { name: "Omer Suljanovic", min: 12, pts: 5, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: -0.57, zScores: { pts: -0.323, reb: -1.106, ast: -0.239, stl: 1.283, blk: -0.519, tpm: -0.601, fgImpact: -0.287, ftImpact: 0.368, to: 0.856 } },
          { name: "Veniamin Abosi", min: 16, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -0.615, reb: -0.395, ast: -0.781, stl: 0.287, blk: -0.519, tpm: 0.206, fgImpact: -1.096, ftImpact: 0, to: -0.828 } },
          { name: "Chase Rawlins", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -0.762, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.428, ftImpact: 0, to: 0.014 } },
          { name: "Clarence Massamba", min: 21, pts: 4, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.469, reb: 0.672, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.856, ftImpact: 0, to: 0.014 } }
        ]
      },
      home: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 85,
        players: [
          { name: "Will Heimbrodt", min: 35, pts: 21, reb: 9, ast: 4, stl: 2, blk: 3, to: 2, tpm: 2, fgm: 8, fga: 12, ftm: 3, fta: 3, composite: 13.14, zScores: { pts: 2.018, reb: 2.093, ast: 1.388, stl: 1.283, blk: 3.172, tpm: 1.013, fgImpact: 1.901, ftImpact: 1.103, to: -0.828 } },
          { name: "Halvine Dzellat", min: 32, pts: 16, reb: 8, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 7.09, zScores: { pts: 1.287, reb: 1.738, ast: -0.781, stl: 0.287, blk: 1.942, tpm: -0.601, fgImpact: 0.998, ftImpact: 2.206, to: 0.014 } },
          { name: "Jaden Bailes", min: 32, pts: 6, reb: 5, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -1.57, zScores: { pts: -0.176, reb: 0.672, ast: -0.781, stl: 0.287, blk: 0.711, tpm: 0.206, fgImpact: -1.81, ftImpact: -0.691, to: 0.014 } },
          { name: "Tyler Boston", min: 31, pts: 18, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 13, ftm: 6, fta: 6, composite: 0.9, zScores: { pts: 1.579, reb: -0.395, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: -0.907, ftImpact: 2.206, to: -1.67 } },
          { name: "Mason Williams", min: 26, pts: 11, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.01, zScores: { pts: 0.555, reb: -0.75, ast: 0.303, stl: -0.708, blk: -0.519, tpm: 1.82, fgImpact: -0.62, ftImpact: 0.735, to: -0.828 } },
          { name: "Tomas Thrastarson", min: 15, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: -2.43, zScores: { pts: 0.116, reb: 0.672, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.951, ftImpact: -2.116, to: 0.014 } },
          { name: "Ladji Coulibaly", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.054, reb: -0.75, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Maleek Arington", min: 24, pts: 5, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -0.323, reb: -0.75, ast: 0.846, stl: 1.283, blk: -0.519, tpm: 0.206, fgImpact: 0.475, ftImpact: 0, to: 0.014 } }
        ]
      }
    },
      {
      id: "401925666",
      line: "Alabama State Hornets 67 @ Hawai'i Rainbow Warriors 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALST", name: "Alabama State Hornets", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 79,
        players: [
          { name: "Manie Joses", min: 15, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.81, zScores: { pts: -0.323, reb: -0.395, ast: -0.781, stl: -0.708, blk: -0.519, tpm: 0.206, fgImpact: 0.856, ftImpact: 0, to: 0.856 } },
          { name: "Marcus Adams Jr.", min: 11, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -0.395, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: -0.715, ftImpact: 0, to: 0.856 } },
          { name: "Bol Dengdit", min: 23, pts: 5, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -2.13, zScores: { pts: -0.323, reb: -0.039, ast: 0.303, stl: -0.708, blk: 0.711, tpm: -0.601, fgImpact: 0.475, ftImpact: -2.807, to: 0.856 } },
          { name: "Jaden Matingou", min: 33, pts: 7, reb: 5, ast: 4, stl: 4, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 2.25, zScores: { pts: -0.03, reb: 0.672, ast: 1.388, stl: 3.275, blk: -0.519, tpm: 0.206, fgImpact: -1.81, ftImpact: 0.735, to: -1.67 } },
          { name: "Chance Trujillo", min: 32, pts: 15, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 1, fta: 2, composite: 2.14, zScores: { pts: 1.14, reb: -0.395, ast: 1.388, stl: 0.287, blk: -0.519, tpm: 1.013, fgImpact: -0.098, ftImpact: -0.691, to: 0.014 } },
          { name: "Zack Davidson", min: 30, pts: 20, reb: 10, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 13, ftm: 6, fta: 8, composite: 3.91, zScores: { pts: 1.872, reb: 2.449, ast: -0.239, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0.711, ftImpact: 0.089, to: 0.856 } },
          { name: "Kellen Hampton", min: 9, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -3.6, zScores: { pts: -0.762, reb: -0.395, ast: -0.239, stl: 0.287, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: -1.381, to: 0.014 } },
          { name: "Tiger Cuff", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.014 } },
          { name: "Scotty Belnap", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Lueth Awan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } },
          { name: "Tanner Cuff", min: 27, pts: 18, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 8, ftm: 4, fta: 4, composite: 7.02, zScores: { pts: 1.579, reb: 0.672, ast: 0.846, stl: -0.708, blk: -0.519, tpm: 1.013, fgImpact: 1.807, ftImpact: 1.47, to: 0.856 } },
          { name: "Isaiah Kerr", min: 15, pts: 5, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.05, zScores: { pts: -0.323, reb: -0.75, ast: -0.239, stl: -0.708, blk: 0.711, tpm: 0.206, fgImpact: 0.094, ftImpact: -1.058, to: 0.014 } },
          { name: "Alois Leyrolles", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.054, reb: -1.106, ast: -0.781, stl: -0.708, blk: -0.519, tpm: -0.601, fgImpact: 0, ftImpact: 0, to: 0.856 } }
        ]
      }
    }
    ]
  },
    "2026-12-23": {
    games: [
      {
      id: "401920577",
      line: "St. John's Red Storm 75 @ Seton Hall Pirates 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StJon", name: "St. John's Red Storm", score: 75,
        players: [
          { name: "Ruben Prey", min: 19, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.62, zScores: { pts: -0.145, reb: -0.83, ast: -0.734, stl: -0.686, blk: 0.967, tpm: 0.24, fgImpact: 0.946, ftImpact: 0, to: 0.866 } },
          { name: "Keyshawn Hall", min: 40, pts: 39, reb: 10, ast: 1, stl: 1, blk: 1, to: 5, tpm: 4, fgm: 12, fga: 19, ftm: 11, fta: 15, composite: 9.94, zScores: { pts: 4.175, reb: 2.356, ast: -0.173, stl: 0.259, blk: 0.967, tpm: 3.041, fgImpact: 2.725, ftImpact: -0.395, to: -3.016 } },
          { name: "Quinn Ellis", min: 35, pts: 7, reb: 8, ast: 8, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 7, composite: -0.63, zScores: { pts: -0.145, reb: 1.648, ast: 3.747, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0.513, ftImpact: -3.228, to: -2.24 } },
          { name: "Lefteris Liotopoulos", min: 20, pts: 0, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -1.089, reb: 0.232, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -1.058, ftImpact: 0, to: 0.866 } },
          { name: "Tounde Yessoufou", min: 33, pts: 12, reb: 3, ast: 1, stl: 7, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 14, ftm: 6, fta: 8, composite: 3.93, zScores: { pts: 0.53, reb: -0.122, ast: -0.173, stl: 5.93, blk: 0.967, tpm: -0.694, fgImpact: -2.581, ftImpact: -0.02, to: 0.089 } },
          { name: "Babacar Sane", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.03, zScores: { pts: -0.819, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0.708, to: 0.866 } },
          { name: "Reed Bailey", min: 16, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.55, reb: -0.83, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0.866, ftImpact: 0, to: -0.687 } },
          { name: "Theo Edema", min: 7, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.24, zScores: { pts: -0.954, reb: -0.83, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: -0.718, to: 0.866 } },
          { name: "Avery Brown", min: 21, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.684, reb: -0.122, ast: -0.173, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: 0.08, ftImpact: 0, to: -0.687 } }
        ]
      },
      home: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 68,
        players: [
          { name: "Terry Copeland Jr.", min: 21, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -3.05, zScores: { pts: -0.55, reb: -0.476, ast: -0.173, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.705, ftImpact: 1.416, to: -0.687 } },
          { name: "Mihailo Petrovic", min: 18, pts: 6, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.6, zScores: { pts: -0.28, reb: -0.83, ast: 0.387, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.192, ftImpact: 0.708, to: -1.463 } },
          { name: "Roddie Anderson III", min: 30, pts: 10, reb: 12, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 1.65, zScores: { pts: 0.26, reb: 3.064, ast: -0.173, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: -1.523, ftImpact: 0.708, to: -0.687 } },
          { name: "Elijah Fisher", min: 22, pts: 14, reb: 6, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 6, fta: 7, composite: 4.21, zScores: { pts: 0.8, reb: 0.94, ast: -0.734, stl: 2.15, blk: -0.49, tpm: -0.694, fgImpact: 0.321, ftImpact: 1.052, to: 0.866 } },
          { name: "Rodney Brown Jr.", min: 22, pts: 8, reb: 1, ast: 0, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -4.04, zScores: { pts: -0.01, reb: -0.83, ast: -0.734, stl: 1.204, blk: -0.49, tpm: 0.24, fgImpact: -0.465, ftImpact: -0.718, to: -2.24 } },
          { name: "Ilay Dolinski", min: 5, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.6, zScores: { pts: -0.954, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: -0.718, to: 0.866 } },
          { name: "Mayar Wol", min: 18, pts: 12, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: -0.08, zScores: { pts: 0.53, reb: 0.94, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: 0.753, ftImpact: -0.718, to: 0.089 } },
          { name: "Devin Williams", min: 14, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.089, reb: 0.232, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -1.411, ftImpact: 0, to: 0.866 } },
          { name: "Kareem Thomas", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.85, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -1.058, ftImpact: 0, to: 0.089 } },
          { name: "Trey Parker", min: 24, pts: 6, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: -0.28, reb: -0.122, ast: -0.173, stl: 1.204, blk: -0.49, tpm: -0.694, fgImpact: 0.593, ftImpact: 0, to: 0.089 } },
          { name: "Del Jones", min: 17, pts: 7, reb: 0, ast: 1, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.57, zScores: { pts: -0.145, reb: -1.184, ast: -0.173, stl: 0.259, blk: 0.967, tpm: 0.24, fgImpact: -0.192, ftImpact: 0.708, to: 0.089 } }
        ]
      }
    },
      {
      id: "401920578",
      line: "Georgetown Hoyas 63 @ UConn Huskies 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 63,
        players: [
          { name: "Josiah Parker", min: 21, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -0.819, reb: -1.184, ast: -0.173, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.625, ftImpact: 0, to: 0.089 } },
          { name: "Vince Iwuchukwu", min: 29, pts: 17, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 7, fta: 10, composite: 1.37, zScores: { pts: 1.205, reb: 0.94, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0.753, ftImpact: -0.739, to: 0.866 } },
          { name: "Kayvaun Mulready", min: 35, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -3.27, zScores: { pts: -0.415, reb: -0.122, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.16, ftImpact: -0.718, to: -0.687 } },
          { name: "Elmarko Jackson", min: 34, pts: 14, reb: 3, ast: 4, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 2.26, zScores: { pts: 0.8, reb: -0.122, ast: 1.507, stl: 1.204, blk: 0.967, tpm: -0.694, fgImpact: 0.128, ftImpact: 0.708, to: -2.24 } },
          { name: "Jaland Lowe", min: 38, pts: 18, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 15, ftm: 6, fta: 8, composite: -0.37, zScores: { pts: 1.34, reb: -1.184, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 1.174, fgImpact: -1.363, ftImpact: -0.02, to: 0.089 } },
          { name: "Pedro Pastre", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: -1.089, reb: -0.83, ast: -0.734, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } },
          { name: "Justin Caldwell", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -3.46, zScores: { pts: -0.819, reb: -0.83, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0.708, to: 0.089 } },
          { name: "Caleb Williams", min: 19, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.08, zScores: { pts: -0.819, reb: -0.122, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -1.058, ftImpact: 0.708, to: 0.866 } },
          { name: "Chol Machot", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.33, zScores: { pts: -0.819, reb: -0.476, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0.708, to: 0.866 } },
          { name: "Seal Diouf", min: 4, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.95, zScores: { pts: -0.954, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.353, ftImpact: -0.718, to: 0.866 } },
          { name: "Gabriel Landeira", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.353, ftImpact: 0, to: 0.089 } },
          { name: "Mason Moses", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } }
        ]
      },
      home: {
        abbr: "UConn", name: "UConn Huskies", score: 87,
        players: [
          { name: "Colben Landrew", min: 32, pts: 13, reb: 9, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 10, ftm: 5, fta: 5, composite: 1.84, zScores: { pts: 0.665, reb: 2.002, ast: 0.947, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.385, ftImpact: 1.771, to: -2.24 } },
          { name: "Jayden Ross", min: 30, pts: 14, reb: 7, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 6, fta: 6, composite: 5.35, zScores: { pts: 0.8, reb: 1.294, ast: 1.507, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: -0.465, ftImpact: 2.125, to: 0.089 } },
          { name: "Oskar Giltay", min: 8, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.819, reb: -1.184, ast: -0.173, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.433, ftImpact: 0, to: 0.866 } },
          { name: "Junior County", min: 31, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 1.48, zScores: { pts: 0.125, reb: -0.476, ast: 1.507, stl: 0.259, blk: -0.49, tpm: 0.24, fgImpact: 0.593, ftImpact: -0.364, to: 0.089 } },
          { name: "Braylon Mullins", min: 33, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 6.23, zScores: { pts: 1.475, reb: -0.476, ast: 0.947, stl: 0.259, blk: -0.49, tpm: 2.108, fgImpact: 0.128, ftImpact: 1.416, to: 0.866 } },
          { name: "Egor Amosov", min: 9, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: 1.204, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.089 } },
          { name: "Jacob Ross", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } },
          { name: "Isaiah Shaw", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } },
          { name: "Na'jai Hines", min: 31, pts: 23, reb: 7, ast: 1, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 9, fga: 10, ftm: 5, fta: 5, composite: 11.98, zScores: { pts: 2.015, reb: 1.294, ast: -0.173, stl: 0.259, blk: 3.881, tpm: -0.694, fgImpact: 3.543, ftImpact: 1.771, to: 0.089 } },
          { name: "Nils Machowski", min: 23, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: -0.145, reb: -0.476, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 0.24, fgImpact: 0.593, ftImpact: 0, to: 0.866 } },
          { name: "Jaye Nash", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } }
        ]
      }
    },
      {
      id: "401929173",
      line: "New Mexico Lobos 73 @ Boise State Broncos 61 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NM", name: "New Mexico Lobos", score: 73,
        players: [
          { name: "Fynn Lastring", min: 19, pts: 6, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.11, zScores: { pts: -0.28, reb: 0.586, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: -0.545, ftImpact: 0, to: 0.866 } },
          { name: "Tunde Vahlberg Fasasi", min: 30, pts: 1, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 4, composite: -7.23, zScores: { pts: -0.954, reb: -0.122, ast: -0.173, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -2.116, ftImpact: -2.863, to: 0.866 } },
          { name: "Hudson Mayes", min: 29, pts: 11, reb: 8, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 1.54, zScores: { pts: 0.395, reb: 1.648, ast: -0.734, stl: 0.259, blk: 0.967, tpm: -0.694, fgImpact: 1.106, ftImpact: -0.718, to: -0.687 } },
          { name: "Uriah Tenette", min: 26, pts: 9, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.87, zScores: { pts: 0.125, reb: 0.232, ast: 0.947, stl: 0.259, blk: -0.49, tpm: 0.24, fgImpact: -0.465, ftImpact: 0.708, to: -0.687 } },
          { name: "Jake Hall", min: 37, pts: 28, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 7, fga: 13, ftm: 10, fta: 11, composite: 8.16, zScores: { pts: 2.69, reb: 1.294, ast: 0.387, stl: -0.686, blk: -0.49, tpm: 3.041, fgImpact: 0.914, ftImpact: 2.469, to: -1.463 } },
          { name: "Benjamin Schuch", min: 9, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.089 } },
          { name: "Federico Grani", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: -0.353, ftImpact: 0, to: 0.089 } },
          { name: "Rytis Petraitis", min: 20, pts: 8, reb: 10, ast: 1, stl: 2, blk: 3, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 5, composite: 3.26, zScores: { pts: -0.01, reb: 2.356, ast: -0.173, stl: 1.204, blk: 3.881, tpm: -0.694, fgImpact: -0.112, ftImpact: -2.509, to: -0.687 } },
          { name: "Dax Hall", min: 23, pts: 10, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 2.58, zScores: { pts: 0.26, reb: -0.122, ast: -0.173, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 2.164, ftImpact: 0, to: 0.866 } },
          { name: "Chris Howell", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.14, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.353, ftImpact: 0, to: 0.089 } }
        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 61,
        players: [
          { name: "Dovydas Butka", min: 28, pts: 13, reb: 5, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 9, composite: -2.73, zScores: { pts: 0.665, reb: 0.586, ast: -0.173, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0.321, ftImpact: -2.519, to: -0.687 } },
          { name: "Spencer Ahrens", min: 37, pts: 19, reb: 6, ast: 0, stl: 1, blk: 1, to: 5, tpm: 3, fgm: 6, fga: 13, ftm: 4, fta: 4, composite: 3.54, zScores: { pts: 1.475, reb: 0.94, ast: -0.734, stl: 0.259, blk: 0.967, tpm: 2.108, fgImpact: 0.128, ftImpact: 1.416, to: -3.016 } },
          { name: "Aginaldo Neto", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.07, zScores: { pts: -1.089, reb: -0.83, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -1.411, ftImpact: 0, to: 0.866 } },
          { name: "Damari Wheeler-Thomas", min: 36, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 6, fta: 8, composite: -2.28, zScores: { pts: -0.01, reb: -0.122, ast: 0.387, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -1.683, ftImpact: -0.02, to: 0.089 } },
          { name: "Lamar Washington", min: 28, pts: 2, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: -0.819, reb: 0.94, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -2.116, ftImpact: 0.708, to: 0.089 } },
          { name: "Kaur Tomann", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } },
          { name: "Pearson Carmichael", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -3.66, zScores: { pts: -0.684, reb: -0.476, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: -0.625, ftImpact: -1.072, to: 0.866 } },
          { name: "Julian Bowie", min: 27, pts: 12, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.78, zScores: { pts: 0.53, reb: 0.586, ast: -0.173, stl: 1.204, blk: 0.967, tpm: 1.174, fgImpact: 0.401, ftImpact: 0, to: 0.089 } },
          { name: "Ty Rodgers", min: 16, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.55, reb: -0.122, ast: 0.947, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.545, ftImpact: 0, to: -0.687 } }
        ]
      }
    },
      {
      id: "401920576",
      line: "Marquette Golden Eagles 80 @ Butler Bulldogs 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 80,
        players: [
          { name: "Sananda Fru", min: 23, pts: 13, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 1.43, zScores: { pts: 0.665, reb: 0.586, ast: -0.173, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 1.459, ftImpact: -0.01, to: -0.687 } },
          { name: "Royce Parham", min: 38, pts: 12, reb: 8, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 1.19, zScores: { pts: 0.53, reb: 1.648, ast: 2.067, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.305, ftImpact: -0.364, to: -1.463 } },
          { name: "Damarius Owens", min: 24, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -3.04, zScores: { pts: -0.28, reb: 0.232, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: -0.625, ftImpact: -0.01, to: -0.687 } },
          { name: "Nolan Minessale", min: 34, pts: 25, reb: 6, ast: 5, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 9, fga: 14, ftm: 5, fta: 5, composite: 9.36, zScores: { pts: 2.285, reb: 0.94, ast: 2.067, stl: 0.259, blk: 0.967, tpm: 1.174, fgImpact: 2.132, ftImpact: 1.771, to: -2.24 } },
          { name: "Adrien Stevens", min: 36, pts: 17, reb: 5, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 6.55, zScores: { pts: 1.205, reb: 0.586, ast: 0.947, stl: 0.259, blk: 0.967, tpm: 1.174, fgImpact: 1.266, ftImpact: -0.718, to: 0.866 } },
          { name: "Joshua Clark", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.819, reb: -0.476, ast: -0.734, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 0.08, ftImpact: 0, to: 0.866 } },
          { name: "Caedin Hamilton", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.43, zScores: { pts: -1.089, reb: -0.83, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.089 } },
          { name: "Michael Phillips II", min: 14, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.684, reb: -0.122, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: 0.433, ftImpact: 0, to: 0.089 } },
          { name: "Colin Porter", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -4.39, zScores: { pts: -0.819, reb: -0.476, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.625, ftImpact: -1.072, to: 0.089 } }
        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 77,
        players: [
          { name: "Asim Djulovic", min: 28, pts: 7, reb: 2, ast: 4, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 4.14, zScores: { pts: -0.145, reb: -0.476, ast: 1.507, stl: 0.259, blk: 2.424, tpm: 0.24, fgImpact: 0.24, ftImpact: 0, to: 0.089 } },
          { name: "Samis Calderon", min: 24, pts: 7, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -0.27, zScores: { pts: -0.145, reb: -0.476, ast: 0.387, stl: 0.259, blk: -0.49, tpm: 0.24, fgImpact: -0.545, ftImpact: -0.364, to: 0.866 } },
          { name: "Drayton Jones", min: 17, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -1.089, reb: 0.232, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -1.411, ftImpact: 0, to: 0.866 } },
          { name: "Eduardo Klafke", min: 39, pts: 26, reb: 1, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 10, fga: 18, ftm: 3, fta: 4, composite: 6.95, zScores: { pts: 2.42, reb: -0.83, ast: 2.067, stl: -0.686, blk: -0.49, tpm: 2.108, fgImpact: 1.507, ftImpact: -0.01, to: 0.866 } },
          { name: "Jalen Jackson", min: 32, pts: 17, reb: 3, ast: 2, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 14, ftm: 4, fta: 5, composite: 4.4, zScores: { pts: 1.205, reb: -0.122, ast: 0.387, stl: 1.204, blk: 0.967, tpm: 2.108, fgImpact: -1.01, ftImpact: 0.344, to: -0.687 } },
          { name: "Treyson Anderson", min: 23, pts: 4, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 3, composite: -1.54, zScores: { pts: -0.55, reb: 1.294, ast: -0.173, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -1.683, ftImpact: -0.364, to: 0.866 } },
          { name: "Samu Adler", min: 18, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: -0.01, reb: -0.476, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 1.174, fgImpact: 0.946, ftImpact: 0, to: 0.089 } },
          { name: "Baron Walker", min: 17, pts: 5, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0, zScores: { pts: -0.415, reb: -0.476, ast: -0.734, stl: 1.204, blk: -0.49, tpm: 0.24, fgImpact: -0.192, ftImpact: 0, to: 0.866 } },
          { name: "Jordan Ellerbee", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.684, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: 0.433, ftImpact: 0, to: 0.089 } }
        ]
      }
    },
      {
      id: "401917589",
      line: "Santa Clara Broncos 100 @ Oregon State Beavers 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 100,
        players: [
          { name: "Elijah Mahi", min: 22, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: 0.26, reb: -0.476, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.401, ftImpact: 0, to: 0.866 } },
          { name: "Sidi Gueye", min: 15, pts: 8, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: -0.01, reb: -0.122, ast: -0.734, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 1.379, ftImpact: 0, to: 0.866 } },
          { name: "Brad Longcor III", min: 29, pts: 17, reb: 7, ast: 4, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 6, fta: 6, composite: 4.96, zScores: { pts: 1.205, reb: 1.294, ast: 1.507, stl: 1.204, blk: -0.49, tpm: 0.24, fgImpact: -0.657, ftImpact: 2.125, to: -1.463 } },
          { name: "Jake Ensminger", min: 36, pts: 9, reb: 11, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 7.13, zScores: { pts: 0.125, reb: 2.71, ast: 0.387, stl: 0.259, blk: 0.967, tpm: 0.24, fgImpact: 0.16, ftImpact: 1.416, to: 0.866 } },
          { name: "Fedor Zugic", min: 29, pts: 15, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 4, fta: 7, composite: 0.92, zScores: { pts: 0.935, reb: -0.83, ast: -0.734, stl: 0.259, blk: -0.49, tpm: 2.108, fgImpact: 1.379, ftImpact: -1.801, to: 0.089 } },
          { name: "Chris Tadjo", min: 9, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.819, reb: -0.83, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.273, ftImpact: 0, to: 0.866 } },
          { name: "KJ Cochran", min: 26, pts: 23, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 16, ftm: 6, fta: 6, composite: 7.15, zScores: { pts: 2.015, reb: 0.586, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 2.108, fgImpact: -0.144, ftImpact: 2.125, to: 0.866 } },
          { name: "Thierry Darlan", min: 19, pts: 12, reb: 5, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 3.49, zScores: { pts: 0.53, reb: 0.586, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 2.108, fgImpact: 0.593, ftImpact: -0.01, to: 0.089 } },
          { name: "David Castillo", min: 15, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.55, reb: -0.122, ast: -0.173, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -1.603, ftImpact: 0, to: 0.866 } }
        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 85,
        players: [
          { name: "DeShawn Gory", min: 29, pts: 8, reb: 5, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 2.13, zScores: { pts: -0.01, reb: 0.586, ast: 1.507, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: 0.946, ftImpact: 0.708, to: -0.687 } },
          { name: "Xavion Staton", min: 25, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: -2.27, zScores: { pts: -0.01, reb: -0.122, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.673, ftImpact: -1.072, to: 0.866 } },
          { name: "Dennis Evans", min: 13, pts: 7, reb: 2, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 4.15, zScores: { pts: -0.145, reb: -0.476, ast: -0.173, stl: -0.686, blk: 3.881, tpm: -0.694, fgImpact: 0.513, ftImpact: 1.062, to: 0.866 } },
          { name: "Josiah Lake II", min: 38, pts: 22, reb: 7, ast: 7, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 8, fta: 10, composite: 7.55, zScores: { pts: 1.88, reb: 1.294, ast: 3.187, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: 1.186, ftImpact: 0.688, to: -0.687 } },
          { name: "Daniel Freitag", min: 32, pts: 13, reb: 5, ast: 5, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 1.03, zScores: { pts: 0.665, reb: 0.586, ast: 2.067, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: -0.032, ftImpact: -0.01, to: -2.24 } },
          { name: "Peteris Pinnis", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.089, reb: -0.83, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0, ftImpact: 0, to: 0.866 } },
          { name: "Jackson Rasmussen", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.36, zScores: { pts: -1.089, reb: -1.184, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: -0.353, ftImpact: 0, to: 0.866 } },
          { name: "Chris Johnson", min: 25, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: 0.53, reb: -0.122, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 1.174, fgImpact: 0.048, ftImpact: 0, to: -1.463 } },
          { name: "Legend Smiley", min: 34, pts: 15, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 4.11, zScores: { pts: 0.935, reb: -0.83, ast: -0.173, stl: 0.259, blk: 0.967, tpm: 2.108, fgImpact: 0.048, ftImpact: 0.708, to: 0.089 } }
        ]
      }
    },
      {
      id: "401911194",
      line: "SE Louisiana Lions 54 @ Dayton Flyers 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SELA", name: "SE Louisiana Lions", score: 54,
        players: [

        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 71,
        players: [
          { name: "Grant Randall", min: 27, pts: 11, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 3, composite: -1.2, zScores: { pts: 0.395, reb: 1.294, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.305, ftImpact: -1.791, to: 0.866 } },
          { name: "Amaël L'Etang", min: 26, pts: 6, reb: 4, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.39, zScores: { pts: -0.28, reb: 0.232, ast: 0.947, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: -0.898, ftImpact: 0.708, to: -0.687 } },
          { name: "Tristian Ford", min: 37, pts: 19, reb: 2, ast: 5, stl: 6, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 5, fta: 9, composite: 6.01, zScores: { pts: 1.475, reb: -0.476, ast: 2.067, stl: 4.985, blk: -0.49, tpm: 1.174, fgImpact: 0.481, ftImpact: -2.519, to: -0.687 } },
          { name: "Aiden Derkack", min: 33, pts: 19, reb: 7, ast: 2, stl: 3, blk: 0, to: 5, tpm: 1, fgm: 8, fga: 10, ftm: 2, fta: 5, composite: 2.29, zScores: { pts: 1.475, reb: 1.294, ast: 0.387, stl: 2.15, blk: -0.49, tpm: 0.24, fgImpact: 2.757, ftImpact: -2.509, to: -3.016 } },
          { name: "Travis Perry", min: 35, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.28, reb: -0.122, ast: -0.734, stl: -0.686, blk: -0.49, tpm: 1.174, fgImpact: -0.898, ftImpact: 0, to: -0.687 } },
          { name: "Jaiun Simon", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.14, zScores: { pts: -0.819, reb: -0.122, ast: -0.734, stl: -0.686, blk: 0.967, tpm: -0.694, fgImpact: 0.08, ftImpact: 0, to: 0.866 } },
          { name: "Jalen Haynes", min: 18, pts: 6, reb: 7, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.28, reb: 1.294, ast: 0.387, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.946, ftImpact: 0, to: -0.687 } },
          { name: "Julian Washington", min: 11, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.819, reb: -0.476, ast: -0.734, stl: 0.259, blk: -0.49, tpm: -0.694, fgImpact: -0.625, ftImpact: 0, to: 0.866 } }
        ]
      }
    },
      {
      id: "401921738",
      line: "Idaho Vandals 60 @ Arizona State Sun Devils 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IDHO", name: "Idaho Vandals", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 72,
        players: [
          { name: "Paulius Murauskas", min: 38, pts: 20, reb: 10, ast: 2, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 7, fga: 17, ftm: 6, fta: 7, composite: 5.27, zScores: { pts: 1.61, reb: 2.356, ast: 0.387, stl: -0.686, blk: 2.424, tpm: -0.694, fgImpact: -0.497, ftImpact: 1.052, to: -0.687 } },
          { name: "Ben Defty", min: 18, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.62, zScores: { pts: -0.28, reb: 0.232, ast: -0.734, stl: -0.686, blk: -0.49, tpm: -0.694, fgImpact: 0.946, ftImpact: 0, to: 0.089 } },
          { name: "Joel Foxwell", min: 37, pts: 10, reb: 6, ast: 9, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 4, fta: 7, composite: 3.84, zScores: { pts: 0.26, reb: 0.94, ast: 4.308, stl: 0.259, blk: -0.49, tpm: 1.174, fgImpact: -0.898, ftImpact: -1.801, to: 0.089 } },
          { name: "Dillan Shaw", min: 33, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 13, ftm: 2, fta: 2, composite: -1.83, zScores: { pts: 0.125, reb: 0.586, ast: -0.173, stl: -0.686, blk: -0.49, tpm: 0.24, fgImpact: -2.228, ftImpact: 0.708, to: 0.089 } },
          { name: "Emmanuel Innocenti", min: 29, pts: 11, reb: 5, ast: 0, stl: 2, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 5.01, zScores: { pts: 0.395, reb: 0.586, ast: -0.734, stl: 1.204, blk: 0.967, tpm: 2.108, fgImpact: -0.385, ftImpact: 0, to: 0.866 } },
          { name: "Jonathan Griman", min: 24, pts: 8, reb: 2, ast: 1, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 4, composite: 2.39, zScores: { pts: -0.01, reb: -0.476, ast: -0.173, stl: 0.259, blk: 3.881, tpm: -0.694, fgImpact: 0.946, ftImpact: -1.437, to: 0.089 } },
          { name: "JRob Croy", min: 21, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 2.02, zScores: { pts: -0.01, reb: -0.476, ast: -0.173, stl: 0.259, blk: -0.49, tpm: 1.174, fgImpact: 0.16, ftImpact: 0.708, to: 0.866 } }
        ]
      }
    }
    ]
  },
    "2026-12-27": {
    games: [
      {
      id: "401925784",
      line: "Cleary University Cougars 77 @ Duquesne Dukes 100 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CLRY", name: "Cleary University Cougars", score: 77,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 100,
        players: [
          { name: "Yoav Berman", min: 26, pts: 13, reb: 10, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 2.96, zScores: { pts: 0.925, reb: 1.787, ast: -0.184, stl: -0.803, blk: 1.326, tpm: -0.686, fgImpact: 0.812, ftImpact: 0.783, to: -0.998 } },
          { name: "Ege Demir", min: 14, pts: 8, reb: 9, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 3, composite: 0.95, zScores: { pts: 0.122, reb: 1.51, ast: -0.723, stl: -0.803, blk: 1.326, tpm: -0.686, fgImpact: -0.817, ftImpact: 0.201, to: 0.82 } },
          { name: "Jackson Williams", min: 17, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 1.7, zScores: { pts: -0.521, reb: -0.433, ast: -0.184, stl: 0.294, blk: 1.326, tpm: -0.686, fgImpact: -0.075, ftImpact: 1.163, to: 0.82 } },
          { name: "Tarence Guinyard", min: 35, pts: 29, reb: 3, ast: 7, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 10, fga: 20, ftm: 5, fta: 8, composite: 6.08, zScores: { pts: 3.496, reb: -0.156, ast: 3.049, stl: -0.803, blk: -0.616, tpm: 2.831, fgImpact: -0.748, ftImpact: 0.022, to: -0.998 } },
          { name: "Jake DiMichele", min: 21, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -0.69, zScores: { pts: 0.282, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 1.072, fgImpact: 0.369, ftImpact: -0.38, to: 0.82 } },
          { name: "Chaim Galbut", min: 1, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -0.682, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: 0.518, ftImpact: 0, to: -0.089 } },
          { name: "Zoje Owinje", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.164, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0, ftImpact: 0, to: 0.82 } },
          { name: "Frederik Jellum", min: 17, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -5.13, zScores: { pts: -0.361, reb: -0.433, ast: -0.184, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: -1.928, ftImpact: 0, to: -0.998 } },
          { name: "Stephen Olowoniyi", min: 22, pts: 5, reb: 17, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 4, composite: -2.96, zScores: { pts: -0.361, reb: 3.73, ast: -0.184, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: -0.742, ftImpact: -2.303, to: -0.998 } },
          { name: "Izaiah Pasha", min: 3, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.93, zScores: { pts: -0.843, reb: -0.433, ast: -0.723, stl: 0.294, blk: -0.616, tpm: -0.686, fgImpact: 0, ftImpact: 1.163, to: -0.089 } },
          { name: "Josh Smith", min: 26, pts: 18, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 7, fga: 15, ftm: 2, fta: 4, composite: 2.44, zScores: { pts: 1.729, reb: -0.433, ast: 0.355, stl: 1.392, blk: -0.616, tpm: 1.072, fgImpact: -1.116, ftImpact: -0.76, to: 0.82 } },
          { name: "Ethan Anish", min: 1, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.843, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0.518, ftImpact: 0, to: 0.82 } },
          { name: "Arness Lawson", min: 16, pts: 2, reb: 6, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -2.62, zScores: { pts: -0.843, reb: 0.677, ast: -0.184, stl: 1.392, blk: -0.616, tpm: -0.686, fgImpact: -1.26, ftImpact: -1.923, to: 0.82 } }
        ]
      }
    },
      {
      id: "401911260",
      line: "Missouri Baptist Spartans 62 @ Saint Louis Billikens 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MOBU", name: "Missouri Baptist Spartans", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 104,
        players: [
          { name: "Jax Kerr", min: 20, pts: 10, reb: 10, ast: 3, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.83, zScores: { pts: 0.443, reb: 1.787, ast: 0.894, stl: -0.803, blk: 1.326, tpm: 1.072, fgImpact: 0.294, ftImpact: 0, to: 0.82 } },
          { name: "Amari McCottry", min: 14, pts: 12, reb: 3, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 6, fta: 6, composite: 3.25, zScores: { pts: 0.764, reb: -0.156, ast: 0.355, stl: 0.294, blk: 1.326, tpm: -0.686, fgImpact: -0.224, ftImpact: 3.488, to: -1.907 } },
          { name: "Quentin Jones", min: 24, pts: 11, reb: 6, ast: 4, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: 2.9, zScores: { pts: 0.604, reb: 0.677, ast: 1.432, stl: 1.392, blk: -0.616, tpm: 1.072, fgImpact: 0.369, ftImpact: 0.783, to: -2.816 } },
          { name: "Kellen Thames", min: 20, pts: 14, reb: 2, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 1, composite: 4.61, zScores: { pts: 1.086, reb: -0.433, ast: 1.971, stl: 2.489, blk: -0.616, tpm: -0.686, fgImpact: 1.848, ftImpact: -0.961, to: -0.089 } },
          { name: "Trey Green", min: 24, pts: 16, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 5.51, zScores: { pts: 1.407, reb: -0.156, ast: 0.894, stl: 1.392, blk: -0.616, tpm: 1.952, fgImpact: -0.967, ftImpact: 0.783, to: 0.82 } },
          { name: "Badara Diakite", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.843, reb: -0.433, ast: -0.723, stl: -0.803, blk: 1.326, tpm: -0.686, fgImpact: 0.518, ftImpact: 0, to: -0.998 } },
          { name: "Jamison White", min: 10, pts: 8, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.99, zScores: { pts: 0.122, reb: 0.677, ast: -0.723, stl: 0.294, blk: -0.616, tpm: -0.686, fgImpact: -0.224, ftImpact: 1.163, to: -0.998 } },
          { name: "Sheek Pearson", min: 12, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.26, zScores: { pts: -0.682, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0.518, ftImpact: -0.38, to: 0.82 } },
          { name: "Ishan Sharma", min: 19, pts: 4, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 4, fta: 7, composite: -4.9, zScores: { pts: -0.521, reb: -0.711, ast: 0.355, stl: 0.294, blk: -0.616, tpm: -0.686, fgImpact: -2.371, ftImpact: -0.559, to: -0.089 } },
          { name: "Elijah Strong", min: 7, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.361, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: 0.443, ftImpact: 0, to: 0.82 } },
          { name: "Yousaf Ahmad", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.682, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: 0.518, ftImpact: 0, to: 0.82 } },
          { name: "Luke Laczkowski", min: 12, pts: 6, reb: 2, ast: 0, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.61, zScores: { pts: -0.2, reb: -0.433, ast: -0.723, stl: 2.489, blk: 1.326, tpm: 1.072, fgImpact: -0.742, ftImpact: 0, to: 0.82 } },
          { name: "Cam Hutson", min: 18, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.443, reb: 0.677, ast: -0.184, stl: -0.803, blk: -0.616, tpm: 1.072, fgImpact: 0.294, ftImpact: 0, to: -0.089 } },
          { name: "Jermel Thomas", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -1.164, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: -0.593, ftImpact: 0, to: 0.82 } },
          { name: "Isaac Holmes", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.164, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0, ftImpact: 0, to: 0.82 } }
        ]
      }
    },
      {
      id: "401920083",
      line: "McDaniel Green Terror 33 @ George Mason Patriots 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MCD", name: "McDaniel Green Terror", score: 33,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 93,
        players: [
          { name: "Michael Marcus Jr.", min: 15, pts: 5, reb: 10, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -0.52, zScores: { pts: -0.361, reb: 1.787, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0.443, ftImpact: -0.38, to: 0.82 } },
          { name: "Efeosa Oliogu-Elabor", min: 18, pts: 12, reb: 4, ast: 2, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 5.55, zScores: { pts: 0.764, reb: 0.122, ast: 0.355, stl: 1.392, blk: 3.267, tpm: -0.686, fgImpact: 1.33, ftImpact: 0, to: -0.998 } },
          { name: "Makhai Valentine", min: 21, pts: 18, reb: 6, ast: 1, stl: 2, blk: 1, to: 0, tpm: 4, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 9.85, zScores: { pts: 1.729, reb: 0.677, ast: -0.184, stl: 1.392, blk: 1.326, tpm: 2.831, fgImpact: 1.255, ftImpact: 0, to: 0.82 } },
          { name: "Baraka Okojie", min: 18, pts: 9, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 3, composite: 4.34, zScores: { pts: 0.282, reb: -0.433, ast: 1.971, stl: 0.294, blk: -0.616, tpm: -0.686, fgImpact: 0.961, ftImpact: 1.744, to: 0.82 } },
          { name: "Brayden O'Connor", min: 20, pts: 3, reb: 5, ast: 7, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -0.25, zScores: { pts: -0.682, reb: 0.399, ast: 3.049, stl: 0.294, blk: -0.616, tpm: -0.686, fgImpact: -2.446, ftImpact: -0.38, to: 0.82 } },
          { name: "Bryton Barrett", min: 17, pts: 4, reb: 0, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 3, composite: -4.5, zScores: { pts: -0.521, reb: -0.988, ast: 0.355, stl: 1.392, blk: -0.616, tpm: -0.686, fgImpact: 0.443, ftImpact: -2.884, to: -0.998 } },
          { name: "Emmett Adair", min: 13, pts: 2, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.21, zScores: { pts: -0.843, reb: 1.232, ast: -0.184, stl: 0.294, blk: 1.326, tpm: -0.686, fgImpact: -1.26, ftImpact: 0, to: -0.089 } },
          { name: "Shane Pendergrass", min: 16, pts: 20, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 13, ftm: 0, fta: 0, composite: 4.13, zScores: { pts: 2.05, reb: -0.156, ast: -0.723, stl: 0.294, blk: -0.616, tpm: 1.072, fgImpact: 2.291, ftImpact: 0, to: -0.089 } },
          { name: "Elijah Jones", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -0.843, reb: -0.711, ast: -0.723, stl: -0.803, blk: 1.326, tpm: -0.686, fgImpact: -0.075, ftImpact: 0, to: -0.089 } },
          { name: "James Nnaji", min: 13, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.361, reb: -0.156, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0.443, ftImpact: -0.38, to: -0.089 } },
          { name: "Peyton Miller", min: 15, pts: 3, reb: 3, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.682, reb: -0.156, ast: -0.184, stl: 0.294, blk: 1.326, tpm: 0.193, fgImpact: 0.518, ftImpact: 0, to: -2.816 } },
          { name: "T.J. Prosise", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.2, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 1.072, fgImpact: 1.036, ftImpact: 0, to: 0.82 } },
          { name: "Malik Presley", min: 16, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.521, reb: -0.433, ast: 0.355, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: -0.15, ftImpact: 0, to: -0.089 } }
        ]
      }
    }
    ]
  }
  }
};
