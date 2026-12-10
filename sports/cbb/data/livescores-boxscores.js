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
      line: "Western Illinois Leathernecks 57 @ Indiana Hoosiers 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WIU", name: "Western Illinois Leathernecks", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "Ind", name: "Indiana Hoosiers", score: 88,
        players: [
          { name: "Aiden Sherrell", min: 26, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 1.7, zScores: { pts: 1.222, reb: 2.605, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.09, ftImpact: 0.8, to: -0.17 } },
          { name: "Samet Yigitoglu", min: 20, pts: 6, reb: 6, ast: 2, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: 2.38, zScores: { pts: -0.159, reb: 1.396, ast: 0.408, stl: 0.508, blk: 3.651, tpm: -0.62, fgImpact: 0.828, ftImpact: -2.401, to: -1.23 } },
          { name: "Markus Burton", min: 24, pts: 13, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.01, zScores: { pts: 0.915, reb: -0.62, ast: 0.408, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: 1.214, ftImpact: 0, to: -0.17 } },
          { name: "Jaeden Mustaf", min: 21, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: -0.006, reb: -0.62, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: 0.828, ftImpact: 0, to: -0.17 } },
          { name: "Darren Harris", min: 25, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: 1.02, zScores: { pts: 0.148, reb: -0.62, ast: 0.408, stl: 0.508, blk: -0.437, tpm: 1.002, fgImpact: -0.477, ftImpact: -0.4, to: 0.89 } },
          { name: "Trevor Manhertz", min: 14, pts: 5, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 1.52, zScores: { pts: -0.313, reb: 0.993, ast: 1.043, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.9, ftImpact: 0.8, to: 0.89 } },
          { name: "Ben Winker", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.08, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: -0.17 } },
          { name: "Vaughn Karvala", min: 10, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -0.773, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.018, ftImpact: 0, to: -0.17 } },
          { name: "Sam Alexis", min: 15, pts: 13, reb: 7, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 3.87, zScores: { pts: 0.915, reb: 1.799, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: 1.673, ftImpact: 0, to: 0.89 } },
          { name: "Trent Sisley", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.08, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -1.323, ftImpact: 0, to: 0.89 } },
          { name: "Clemens Sokolov", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.08, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Justin Monden", min: 2, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.62, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: 0.423, ftImpact: 0, to: 0.89 } },
          { name: "Drew Snively", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -6, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: -1.23 } },
          { name: "Ian Stephens", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Bryce Lindsay", min: 21, pts: 16, reb: 2, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 6.55, zScores: { pts: 1.376, reb: -0.217, ast: 2.315, stl: -0.744, blk: -0.437, tpm: 1.814, fgImpact: 0.35, ftImpact: 1.2, to: 0.89 } },
          { name: "Jordan Rayford", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401920696",
      line: "Princeton Tigers 78 @ Vermont Catamounts 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: 78,
        players: [
          { name: "Jacob Huggins", min: 17, pts: 2, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -0.773, reb: -0.62, ast: -0.863, stl: 0.508, blk: 0.926, tpm: -0.62, fgImpact: -0.459, ftImpact: 0, to: 0.89 } },
          { name: "Malik Abdullahi", min: 19, pts: 11, reb: 8, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 3, composite: 1.6, zScores: { pts: 0.608, reb: 2.202, ast: -0.228, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: -0.513, ftImpact: 1.2, to: -1.23 } },
          { name: "Christopher Kirkpatrick", min: 27, pts: 12, reb: 1, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 2.1, zScores: { pts: 0.762, reb: -0.62, ast: 1.043, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: -0.072, ftImpact: 1.601, to: -0.17 } },
          { name: "Jack Stanton", min: 34, pts: 10, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.19, zScores: { pts: 0.455, reb: 0.186, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 1.002, fgImpact: 0.809, ftImpact: 0, to: 0.89 } },
          { name: "Jackson Hicke", min: 36, pts: 35, reb: 4, ast: 5, stl: 3, blk: 1, to: 1, tpm: 5, fgm: 14, fga: 19, ftm: 2, fta: 2, composite: 18.92, zScores: { pts: 4.292, reb: 0.589, ast: 2.315, stl: 3.013, blk: 0.926, tpm: 3.436, fgImpact: 3.715, ftImpact: 0.8, to: -0.17 } },
          { name: "CJ Happy", min: 17, pts: 4, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.16, zScores: { pts: -0.466, reb: -0.62, ast: 1.679, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.036, ftImpact: 0, to: -0.17 } },
          { name: "Ethan Sabec", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Louis O'Keefe", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Landon Clark", min: 25, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -1.08, reb: -0.217, ast: -0.863, stl: 1.761, blk: -0.437, tpm: -0.62, fgImpact: -0.882, ftImpact: 0, to: 0.89 } },
          { name: "Dalen Davis", min: 15, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -3.35, zScores: { pts: -0.466, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.459, ftImpact: 0.8, to: -0.17 } }
        ]
      },
      home: {
        abbr: "UVM", name: "Vermont Catamounts", score: 73,
        players: [

        ]
      }
    },
      {
      id: "401920203",
      line: "Coppin State Eagles 55 @ VCU Rams 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "COPP", name: "Coppin State Eagles", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "VCU", name: "VCU Rams", score: 93,
        players: [
          { name: "Lazar Djokovic", min: 22, pts: 7, reb: 6, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: 2.55, zScores: { pts: -0.006, reb: 1.396, ast: 0.408, stl: 0.508, blk: 0.926, tpm: -0.62, fgImpact: -0.036, ftImpact: 1.2, to: -1.23 } },
          { name: "Michael Belle", min: 14, pts: 8, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: -1.44, zScores: { pts: 0.148, reb: -0.217, ast: -0.228, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: 0.809, ftImpact: -2.401, to: 0.89 } },
          { name: "Nyk Lewis", min: 24, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: -0.79, zScores: { pts: -0.159, reb: -0.217, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: -1.341, ftImpact: 0, to: 0.89 } },
          { name: "Blake Harper", min: 20, pts: 17, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: 2.76, zScores: { pts: 1.529, reb: -1.023, ast: 1.043, stl: -0.744, blk: -0.437, tpm: 1.814, fgImpact: 0.35, ftImpact: 0.4, to: -0.17 } },
          { name: "Brandon Jennings", min: 20, pts: 10, reb: 10, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 7.67, zScores: { pts: 0.455, reb: 3.008, ast: 2.315, stl: 0.508, blk: -0.437, tpm: 1.002, fgImpact: -0.072, ftImpact: 0, to: 0.89 } },
          { name: "Stefan Plisnic", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.32, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.441, ftImpact: 0, to: 0.89 } },
          { name: "Collin Ross", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.08, reb: -0.217, ast: -0.863, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: -0.882, ftImpact: 0, to: -0.17 } },
          { name: "Torey Alston", min: 16, pts: 11, reb: 5, ast: 1, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 5.17, zScores: { pts: 0.608, reb: 0.993, ast: -0.228, stl: 0.508, blk: 3.651, tpm: -0.62, fgImpact: 1.232, ftImpact: -0.8, to: -0.17 } },
          { name: "Joshua Wyche", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jordan Tillery", min: 19, pts: 9, reb: 2, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 5, fta: 5, composite: 2.99, zScores: { pts: 0.301, reb: -0.217, ast: 0.408, stl: 1.761, blk: -0.437, tpm: -0.62, fgImpact: -0.036, ftImpact: 2.001, to: -0.17 } },
          { name: "Sammy Jackson", min: 16, pts: 1, reb: 0, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -7.78, zScores: { pts: -0.927, reb: -1.023, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -1.323, ftImpact: -0.8, to: -2.291 } },
          { name: "Nyle Ralph-Beyer", min: 7, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -0.62, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.459, ftImpact: 0, to: 0.89 } },
          { name: "Ahmad Nowell", min: 17, pts: 16, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 7, ftm: 1, fta: 1, composite: 3.89, zScores: { pts: 1.376, reb: -0.217, ast: -0.228, stl: -0.744, blk: -0.437, tpm: 1.814, fgImpact: 2.096, ftImpact: 0.4, to: -0.17 } },
          { name: "Tyrell Ward", min: 16, pts: 5, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 3.11, zScores: { pts: -0.313, reb: 0.186, ast: 1.679, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: 0.405, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401911204",
      line: "St. Francis (IL) Fighting Saints 43 @ Fordham Rams 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SFIL", name: "St. Francis (IL) Fighting Saints", score: 43,
        players: [

        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 92,
        players: [
          { name: "Rikus Schulte", min: 18, pts: 10, reb: 2, ast: 3, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.41, zScores: { pts: 0.455, reb: -0.217, ast: 1.043, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: 1.673, ftImpact: 0, to: 0.89 } },
          { name: "Jack Whitbourn", min: 18, pts: 4, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.466, reb: 0.993, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.036, ftImpact: 0, to: 0.89 } },
          { name: "Lateef Patrick Jr.", min: 14, pts: 6, reb: 2, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: -0.159, reb: -0.217, ast: -0.228, stl: 3.013, blk: -0.437, tpm: 1.002, fgImpact: -0.918, ftImpact: 0, to: -0.17 } },
          { name: "Amir Lindsey", min: 14, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -1.03, zScores: { pts: 0.148, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: 0.405, ftImpact: 0, to: 0.89 } },
          { name: "Kelvin Odih", min: 14, pts: 10, reb: 7, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 6.44, zScores: { pts: 0.455, reb: 1.799, ast: 1.043, stl: 1.761, blk: -0.437, tpm: -0.62, fgImpact: -0.054, ftImpact: 1.601, to: 0.89 } },
          { name: "Frank Siaca Bey", min: 12, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -0.773, reb: 0.186, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.018, ftImpact: 0, to: -0.17 } },
          { name: "Roor Akhuar", min: 14, pts: 2, reb: 5, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -0.79, zScores: { pts: -0.773, reb: 0.993, ast: -0.863, stl: 0.508, blk: 0.926, tpm: -0.62, fgImpact: -2.645, ftImpact: 0.8, to: 0.89 } },
          { name: "Abass Bodija", min: 14, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 7, fta: 8, composite: 1.42, zScores: { pts: 1.222, reb: 0.186, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 1.25, ftImpact: 1.601, to: -0.17 } },
          { name: "Akira Jacobs", min: 12, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.62, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: 0.423, ftImpact: 0, to: 0.89 } },
          { name: "Omar Essam", min: 13, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.466, reb: -0.217, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0.405, ftImpact: 0, to: 0.89 } },
          { name: "JJ Laboy", min: 22, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: 0.608, reb: -0.62, ast: -0.863, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: -0.09, ftImpact: 0, to: 0.89 } },
          { name: "Max Miller", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.62, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.018, ftImpact: 0, to: 0.89 } },
          { name: "Aidan Crotty", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.441, ftImpact: 0, to: -0.17 } },
          { name: "Hassan Koureissi", min: 12, pts: 6, reb: 1, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 0.42, zScores: { pts: -0.159, reb: -0.62, ast: -0.228, stl: 3.013, blk: -0.437, tpm: -0.62, fgImpact: -0.9, ftImpact: 1.601, to: -1.23 } },
          { name: "Desmond Bellot Jr.", min: 17, pts: 8, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.41, zScores: { pts: 0.148, reb: 0.186, ast: 1.043, stl: 3.013, blk: -0.437, tpm: -0.62, fgImpact: 1.25, ftImpact: 0, to: -0.17 } }
        ]
      }
    },
      {
      id: "401920955",
      line: "Washington State Cougars 69 @ Southern Illinois Salukis 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 69,
        players: [
          { name: "Ronnie Harrison", min: 28, pts: 9, reb: 4, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: 0.301, reb: 0.589, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: -1.836, ftImpact: 0, to: -2.291 } },
          { name: "Ladji Dembele", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -0.62, reb: -0.62, ast: -0.863, stl: -0.744, blk: 0.926, tpm: 0.191, fgImpact: -1.782, ftImpact: 0, to: 0.89 } },
          { name: "Lazerek Houston", min: 18, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.34, zScores: { pts: -0.773, reb: -0.62, ast: 1.043, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.9, ftImpact: 0, to: -2.291 } },
          { name: "Sebastian Akins", min: 20, pts: 14, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 4, fta: 4, composite: 1.67, zScores: { pts: 1.069, reb: -1.023, ast: -0.228, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.09, ftImpact: 1.601, to: 0.89 } },
          { name: "Jaylen Harrell", min: 21, pts: 4, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -0.466, reb: 0.186, ast: -0.228, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.477, ftImpact: 0, to: -2.291 } },
          { name: "Mohamed Sankhe", min: 12, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.97, zScores: { pts: -0.313, reb: 1.799, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0.405, ftImpact: 0.4, to: -1.23 } },
          { name: "Dominik Robinson", min: 13, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.773, reb: 0.589, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: 0.423, ftImpact: 0, to: -0.17 } },
          { name: "Fraser Roxburgh", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.62, reb: -0.217, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: 0.423, ftImpact: 0, to: 0.89 } },
          { name: "Tyler Kropp", min: 23, pts: 11, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 2.29, zScores: { pts: 0.608, reb: 0.589, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: 1.232, ftImpact: 0, to: -0.17 } },
          { name: "RJ Jones", min: 17, pts: 3, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.62, reb: 0.186, ast: 1.679, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.9, ftImpact: 0, to: -2.291 } },
          { name: "Casey Jones", min: 8, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: -0.466, reb: 0.186, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.018, ftImpact: 0.8, to: -0.17 } },
          { name: "Jamari Phillips", min: 17, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.02, zScores: { pts: 0.301, reb: -0.62, ast: -0.863, stl: 0.508, blk: -0.437, tpm: 1.814, fgImpact: -0.495, ftImpact: 0, to: -1.23 } }
        ]
      },
      home: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 84,
        players: [
          { name: "Max Pikaar", min: 29, pts: 2, reb: 5, ast: 2, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.04, zScores: { pts: -0.773, reb: 0.993, ast: 0.408, stl: 0.508, blk: 3.651, tpm: -0.62, fgImpact: -0.9, ftImpact: 0, to: -1.23 } },
          { name: "Jaheem Webber", min: 33, pts: 16, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 7, fga: 8, ftm: 2, fta: 4, composite: 4.22, zScores: { pts: 1.376, reb: 1.396, ast: -0.228, stl: -0.744, blk: 2.288, tpm: -0.62, fgImpact: 2.519, ftImpact: -1.601, to: -0.17 } },
          { name: "Jeremiah Jackson", min: 28, pts: 16, reb: 2, ast: 1, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 5, fta: 7, composite: 2.53, zScores: { pts: 1.376, reb: -0.217, ast: -0.228, stl: 1.761, blk: 0.926, tpm: 0.191, fgImpact: 0.35, ftImpact: -0.4, to: -1.23 } },
          { name: "Jalen Haynes", min: 33, pts: 15, reb: 5, ast: 7, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 7.11, zScores: { pts: 1.222, reb: 0.993, ast: 3.586, stl: 1.761, blk: 0.926, tpm: 1.002, fgImpact: -0.09, ftImpact: 0, to: -2.291 } },
          { name: "Damien Mayo Jr.", min: 28, pts: 16, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 1.376, reb: 0.186, ast: 0.408, stl: 1.761, blk: -0.437, tpm: 1.002, fgImpact: 0.314, ftImpact: 0, to: -1.23 } },
          { name: "Luke Susko", min: 18, pts: 9, reb: 3, ast: 5, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: 6.36, zScores: { pts: 0.301, reb: 0.186, ast: 2.315, stl: 1.761, blk: -0.437, tpm: 1.002, fgImpact: -0.054, ftImpact: 0.4, to: 0.89 } },
          { name: "Caden Hawkins", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Brock McClure", min: 24, pts: 10, reb: 5, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 2.16, zScores: { pts: 0.455, reb: 0.993, ast: -0.228, stl: 1.761, blk: -0.437, tpm: 1.002, fgImpact: -2.277, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401911526",
      line: "UC Davis Aggies 98 @ North Dakota State Bison 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 98,
        players: [
          { name: "Isaiah Chappell", min: 29, pts: 24, reb: 4, ast: 3, stl: 1, blk: 1, to: 1, tpm: 7, fgm: 8, fga: 12, ftm: 1, fta: 2, composite: 11.38, zScores: { pts: 2.603, reb: 0.589, ast: 1.043, stl: 0.508, blk: 0.926, tpm: 5.058, fgImpact: 1.619, ftImpact: -0.8, to: -0.17 } },
          { name: "Ylan Esso-Essis", min: 29, pts: 22, reb: 6, ast: 1, stl: 1, blk: 3, to: 1, tpm: 4, fgm: 7, fga: 11, ftm: 4, fta: 4, composite: 12.87, zScores: { pts: 2.296, reb: 1.396, ast: -0.228, stl: 0.508, blk: 3.651, tpm: 2.625, fgImpact: 1.196, ftImpact: 1.601, to: -0.17 } },
          { name: "Chase Rawlins", min: 21, pts: 8, reb: 2, ast: 5, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 4.47, zScores: { pts: 0.148, reb: -0.217, ast: 2.315, stl: 1.761, blk: -0.437, tpm: -0.62, fgImpact: 1.691, ftImpact: 0, to: -0.17 } },
          { name: "Jalen Stokes", min: 26, pts: 12, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 4, composite: 3, zScores: { pts: 0.762, reb: 2.202, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 1.691, ftImpact: 1.601, to: -1.23 } },
          { name: "Clarence Massamba", min: 33, pts: 8, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 0.04, zScores: { pts: 0.148, reb: -0.217, ast: 1.679, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: 0.387, ftImpact: -0.8, to: -0.17 } },
          { name: "Omer Suljanovic", min: 13, pts: 8, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 6, fta: 7, composite: 1.3, zScores: { pts: 0.148, reb: 0.186, ast: -0.228, stl: -0.744, blk: 0.926, tpm: -0.62, fgImpact: -0.459, ftImpact: 1.2, to: 0.89 } },
          { name: "Veniamin Abosi", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.56, zScores: { pts: -1.08, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -1.323, ftImpact: 0, to: 0.89 } },
          { name: "Connor Sevilla", min: 29, pts: 16, reb: 0, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 5, composite: 0.69, zScores: { pts: 1.376, reb: -1.023, ast: 2.315, stl: -0.744, blk: -0.437, tpm: 1.002, fgImpact: -0.972, ftImpact: 0.4, to: -1.23 } },
          { name: "Caspian Jones", min: 8, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.441, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "NDSU", name: "North Dakota State Bison", score: 95,
        players: [

        ]
      }
    },
      {
      id: "401917378",
      line: "UC Santa Barbara Gauchos 67 @ Cal State Bakersfield Roadrunners 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 67,
        players: [
          { name: "Eric Dibami", min: 30, pts: 6, reb: 12, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: 0.03, zScores: { pts: -0.159, reb: 3.814, ast: -0.863, stl: -0.744, blk: 2.288, tpm: -0.62, fgImpact: -0.054, ftImpact: -2.401, to: -1.23 } },
          { name: "Marvin McGhee IV", min: 25, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.53, zScores: { pts: -0.466, reb: -0.62, ast: -0.863, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.918, ftImpact: 0, to: 0.89 } },
          { name: "CJ Shaw", min: 28, pts: 18, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 16, ftm: 5, fta: 9, composite: -2.6, zScores: { pts: 1.682, reb: -0.217, ast: 0.408, stl: -0.744, blk: 0.926, tpm: 0.191, fgImpact: -1.872, ftImpact: -2.801, to: -0.17 } },
          { name: "Miro Little", min: 34, pts: 11, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 6, fta: 6, composite: 1.7, zScores: { pts: 0.608, reb: 0.589, ast: 1.043, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: -0.918, ftImpact: 2.401, to: -2.291 } },
          { name: "Aidan Mahaney", min: 32, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 4, composite: -1.13, zScores: { pts: 1.222, reb: 0.186, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 1.814, fgImpact: -0.531, ftImpact: -1.601, to: -0.17 } },
          { name: "Declan Duru Jr.", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.08, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Michael Simcoe", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.08, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Antonio Chol", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.94, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: -0.17 } },
          { name: "Koat Keat Tong", min: 6, pts: 5, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 3, composite: -0.85, zScores: { pts: -0.313, reb: -1.023, ast: -0.228, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0.423, ftImpact: 1.2, to: 0.89 } },
          { name: "Luke Zuffelato", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Viljami Vartiainen", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.62, reb: -0.62, ast: -0.863, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.459, ftImpact: 0, to: -0.17 } },
          { name: "RJ Smith", min: 28, pts: 5, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.97, zScores: { pts: -0.313, reb: 0.186, ast: -0.228, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -0.036, ftImpact: -0.8, to: -1.23 } }
        ]
      },
      home: {
        abbr: "CSUB", name: "Cal State Bakersfield Roadrunners", score: 72,
        players: [

        ]
      }
    },
      {
      id: "401917377",
      line: "California Baptist Lancers 83 @ UC San Diego Tritons 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CBU", name: "California Baptist Lancers", score: 83,
        players: [

        ]
      },
      home: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 77,
        players: [
          { name: "Jake Holmes", min: 15, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.313, reb: -0.217, ast: -0.228, stl: 0.508, blk: -0.437, tpm: 0.191, fgImpact: -0.036, ftImpact: 0, to: -0.17 } },
          { name: "Jaden Vance", min: 30, pts: 18, reb: 5, ast: 2, stl: 0, blk: 3, to: 1, tpm: 3, fgm: 7, fga: 9, ftm: 1, fta: 1, composite: 10.11, zScores: { pts: 1.682, reb: 0.993, ast: 0.408, stl: -0.744, blk: 3.651, tpm: 1.814, fgImpact: 2.078, ftImpact: 0.4, to: -0.17 } },
          { name: "Leo Beath", min: 31, pts: 13, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 7, composite: -4.66, zScores: { pts: 0.915, reb: 1.799, ast: 0.408, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.09, ftImpact: -3.601, to: -2.291 } },
          { name: "Tom Beattie", min: 26, pts: 5, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 6, composite: -3.65, zScores: { pts: -0.313, reb: 0.589, ast: 2.315, stl: -0.744, blk: -0.437, tpm: 0.191, fgImpact: -0.018, ftImpact: -4.002, to: -1.23 } },
          { name: "Treysen Eaglestaff", min: 33, pts: 21, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 13, ftm: 3, fta: 5, composite: 3.95, zScores: { pts: 2.143, reb: 0.186, ast: 1.043, stl: 0.508, blk: -0.437, tpm: 2.625, fgImpact: 0.314, ftImpact: -1.2, to: -1.23 } },
          { name: "Olavi Suutela", min: 14, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: -2.12, zScores: { pts: -0.159, reb: 0.186, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0.828, ftImpact: -1.2, to: 0.89 } },
          { name: "Dimitrije Vukicevic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.08, reb: -1.023, ast: -0.863, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jordan Johnson", min: 9, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -1.08, reb: -0.62, ast: 0.408, stl: -0.744, blk: -0.437, tpm: -0.62, fgImpact: -0.441, ftImpact: 0, to: 0.89 } },
          { name: "Alex Chaikin", min: 17, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -0.05, zScores: { pts: 0.301, reb: -0.62, ast: 0.408, stl: -0.744, blk: -0.437, tpm: 1.002, fgImpact: -0.054, ftImpact: -0.8, to: 0.89 } },
          { name: "Kayde Dotson", min: 24, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.08, reb: 0.186, ast: -0.228, stl: 0.508, blk: -0.437, tpm: -0.62, fgImpact: -2.645, ftImpact: 0, to: 0.89 } }
        ]
      }
    }
    ]
  },
    "2026-12-04": {
    games: [
      {
      id: "401913532",
      line: "UConn Huskies 68 @ Illinois Fighting Illini 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UConn", name: "UConn Huskies", score: 68,
        players: [
          { name: "Colben Landrew", min: 38, pts: 2, reb: 12, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: 1.24, zScores: { pts: -0.853, reb: 3.419, ast: 0.407, stl: 1.298, blk: 0.512, tpm: -0.664, fgImpact: -1.939, ftImpact: 0, to: -0.944 } },
          { name: "Jayden Ross", min: 26, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.47, reb: -0.419, ast: -0.771, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: 0.227, ftImpact: 0, to: -0.05 } },
          { name: "Na'jai Hines", min: 32, pts: 22, reb: 5, ast: 2, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 8, fga: 9, ftm: 6, fta: 9, composite: 9.74, zScores: { pts: 2.974, reb: 0.732, ast: 0.407, stl: 0.306, blk: 3.437, tpm: -0.664, fgImpact: 3.301, ftImpact: -0.7, to: -0.05 } },
          { name: "Braylon Mullins", min: 29, pts: 13, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 14, ftm: 2, fta: 4, composite: -2.53, zScores: { pts: 1.252, reb: -0.419, ast: 0.407, stl: -0.686, blk: -0.463, tpm: 2.352, fgImpact: -1.598, ftImpact: -1.536, to: -1.839 } },
          { name: "Silas Demary Jr.", min: 32, pts: 12, reb: 4, ast: 9, stl: 1, blk: 1, to: 5, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 3.42, zScores: { pts: 1.06, reb: 0.348, ast: 4.532, stl: 0.306, blk: 0.512, tpm: -0.664, fgImpact: -0.117, ftImpact: 1.069, to: -3.627 } },
          { name: "Egor Amosov", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: 0.845 } },
          { name: "Oskar Giltay", min: 8, pts: 4, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.85, zScores: { pts: -0.47, reb: -0.419, ast: -0.771, stl: -0.686, blk: 1.487, tpm: -0.664, fgImpact: 0.455, ftImpact: 1.069, to: 0.845 } },
          { name: "Junior County", min: 20, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -4.32, zScores: { pts: -0.279, reb: -0.803, ast: 0.407, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.115, ftImpact: -0.768, to: -0.944 } },
          { name: "Nils Machowski", min: 8, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -3, zScores: { pts: -0.279, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: -0.799, ftImpact: 0, to: 0.845 } },
          { name: "Jaye Nash", min: 3, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.74, zScores: { pts: -1.044, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: -0.768, to: 0.845 } }
        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 90,
        players: [
          { name: "Tomislav Ivisic", min: 19, pts: 11, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 0.71, zScores: { pts: 0.869, reb: 0.348, ast: 0.407, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: -0.23, ftImpact: 1.069, to: -0.944 } },
          { name: "Ethan Brown", min: 30, pts: 10, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.93, zScores: { pts: 0.678, reb: -0.419, ast: 0.407, stl: 2.291, blk: -0.463, tpm: 1.346, fgImpact: 1.138, ftImpact: 0, to: -0.05 } },
          { name: "Lincoln Williams", min: 21, pts: 0, reb: 2, ast: 1, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 0.48, zScores: { pts: -1.235, reb: -0.419, ast: -0.182, stl: 3.283, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Quentin Coleman", min: 32, pts: 16, reb: 8, ast: 5, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 9.07, zScores: { pts: 1.826, reb: 1.884, ast: 2.175, stl: 1.298, blk: -0.463, tpm: 2.352, fgImpact: 1.707, ftImpact: -0.768, to: -0.944 } },
          { name: "Andrej Stojakovic", min: 26, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 15, ftm: 11, fta: 13, composite: 1.94, zScores: { pts: 2.4, reb: -0.036, ast: 0.997, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.94, ftImpact: 3.276, to: -0.944 } },
          { name: "Zavier Zens", min: 18, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.235, reb: -1.187, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: 0.845 } },
          { name: "David Mirkovic", min: 19, pts: 13, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 1, composite: 2.86, zScores: { pts: 1.252, reb: -0.419, ast: 1.586, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 1.707, ftImpact: -1.303, to: 0.845 } },
          { name: "Landon Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Zvonimir Ivisic", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Jason Jakstys", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.853, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.455, ftImpact: 0, to: 0.845 } },
          { name: "Stefan Vaaks", min: 26, pts: 19, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 10, ftm: 3, fta: 3, composite: 6.82, zScores: { pts: 2.4, reb: -0.036, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 3.357, fgImpact: 1.364, ftImpact: 1.604, to: -0.944 } },
          { name: "Blake Fagbemi", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Lucas Morillo", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } }
        ]
      }
    },
      {
      id: "401909569",
      line: "Harvard Crimson 46 @ Duke Blue Devils 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Harv", name: "Harvard Crimson", score: 46,
        players: [
          { name: "Luca Ace-Nasteski", min: 14, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.853, reb: 0.348, ast: -0.771, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: -0.229, ftImpact: 0, to: -0.05 } },
          { name: "Thomas Batties II", min: 33, pts: 8, reb: 4, ast: 2, stl: 0, blk: 4, to: 2, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 3.52, zScores: { pts: 0.295, reb: 0.348, ast: 0.407, stl: -0.686, blk: 3.437, tpm: 1.346, fgImpact: -0.686, ftImpact: 0, to: -0.944 } },
          { name: "Tey Barbour", min: 24, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.661, reb: 1.116, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: -0.913, ftImpact: 0, to: -0.944 } },
          { name: "Ben Eisendrath", min: 24, pts: 2, reb: 1, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.853, reb: -0.803, ast: 0.997, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: -1.939, ftImpact: 0, to: 0.845 } },
          { name: "Robert Hinton", min: 35, pts: 11, reb: 6, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 13, ftm: 5, fta: 6, composite: 0.04, zScores: { pts: 0.869, reb: 1.116, ast: 0.407, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: -2.054, ftImpact: 1.371, to: -1.839 } },
          { name: "Ryan Sullivan", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Kenan Parrish", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -4.59, zScores: { pts: -0.853, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: -1.303, to: 0.845 } },
          { name: "Julian Adigun", min: 19, pts: 5, reb: 1, ast: 0, stl: 2, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.32, zScores: { pts: -0.279, reb: -0.803, ast: -0.771, stl: 1.298, blk: 2.462, tpm: 0.341, fgImpact: 0.227, ftImpact: 0, to: 0.845 } },
          { name: "Brandon Burrell", min: 6, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Jason Singleton", min: 24, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: -3.87, zScores: { pts: 0.678, reb: -0.419, ast: 0.407, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: -0.23, ftImpact: -0.768, to: -2.733 } },
          { name: "Dutch Dowdell", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.661, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Xavier Nesbitt", min: 7, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } }
        ]
      },
      home: {
        abbr: "Duke", name: "Duke Blue Devils", score: 78,
        players: [
          { name: "Dame Sarr", min: 25, pts: 11, reb: 3, ast: 3, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 6.59, zScores: { pts: 0.869, reb: -0.036, ast: 0.997, stl: 0.306, blk: 1.487, tpm: 2.352, fgImpact: -0.23, ftImpact: 0, to: 0.845 } },
          { name: "Joaquim Boumtje Boumtje", min: 17, pts: 8, reb: 6, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 3, composite: -0.04, zScores: { pts: 0.295, reb: 1.116, ast: -0.182, stl: -0.686, blk: 0.512, tpm: 0.341, fgImpact: 0.682, ftImpact: -2.071, to: -0.05 } },
          { name: "Patrick Ngongba II", min: 23, pts: 18, reb: 6, ast: 3, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 9, ftm: 4, fta: 4, composite: 7.18, zScores: { pts: 2.208, reb: 1.116, ast: 0.997, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: 2.504, ftImpact: 2.139, to: -0.944 } },
          { name: "John Blackwell", min: 25, pts: 5, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: -0.279, reb: 0.732, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: -0.457, ftImpact: 0, to: -0.05 } },
          { name: "Cayden Boozer", min: 21, pts: 4, reb: 5, ast: 5, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 4, composite: -0.1, zScores: { pts: -0.47, reb: 0.732, ast: 2.175, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.026, ftImpact: 2.139, to: -1.839 } },
          { name: "Cameron Williams", min: 16, pts: 4, reb: 8, ast: 2, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.43, zScores: { pts: -0.47, reb: 1.884, ast: 0.407, stl: -0.686, blk: 2.462, tpm: -0.664, fgImpact: -0.457, ftImpact: 0, to: -0.05 } },
          { name: "Drew Scharnowski", min: 11, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.51, zScores: { pts: -0.661, reb: -0.036, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: -0.768, to: 0.845 } },
          { name: "Sebastian Wilkins", min: 14, pts: 6, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 0.83, zScores: { pts: -0.087, reb: 0.732, ast: -0.771, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: -0.115, ftImpact: 1.069, to: 0.845 } },
          { name: "Maxime Meyer", min: 4, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.235, reb: 0.348, ast: -0.771, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: -1.026, ftImpact: 0, to: -0.05 } },
          { name: "Bryson Howard", min: 14, pts: 9, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -1.24, zScores: { pts: 0.487, reb: -0.419, ast: -0.771, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: 0.112, ftImpact: -0.768, to: -0.05 } },
          { name: "Jacob Theodosiou", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Deron Rippey Jr.", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.7, zScores: { pts: -1.235, reb: -1.187, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: -0.944 } },
          { name: "Caleb Foster", min: 17, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: 0.678, reb: -0.803, ast: -0.182, stl: -0.686, blk: -0.463, tpm: 1.346, fgImpact: 1.48, ftImpact: 0, to: 0.845 } }
        ]
      }
    },
      {
      id: "401924706",
      line: "Columbia Lions 79 @ New Haven Chargers 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Colum", name: "Columbia Lions", score: 79,
        players: [
          { name: "Connor Igoe", min: 34, pts: 15, reb: 6, ast: 4, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 1.93, zScores: { pts: 1.634, reb: 1.116, ast: 1.586, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 1.136, ftImpact: 0, to: -2.733 } },
          { name: "Mason Ritter", min: 28, pts: 4, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -0.62, zScores: { pts: -0.47, reb: 1.116, ast: 0.407, stl: -0.686, blk: 1.487, tpm: -0.664, fgImpact: -0.229, ftImpact: -1.536, to: -0.05 } },
          { name: "Michael Madueme", min: 10, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.1, zScores: { pts: -0.47, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.455, ftImpact: 1.069, to: 0.845 } },
          { name: "Josh Pratt", min: 17, pts: 8, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 2.22, zScores: { pts: 0.295, reb: -0.036, ast: -0.771, stl: 0.306, blk: 0.512, tpm: 1.346, fgImpact: -0.457, ftImpact: 1.069, to: -0.05 } },
          { name: "Gerard O'Keefe", min: 30, pts: 13, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 3.22, zScores: { pts: 1.252, reb: -0.803, ast: -0.182, stl: -0.686, blk: -0.463, tpm: 2.352, fgImpact: 0.909, ftImpact: 0, to: 0.845 } },
          { name: "Douglas Langford", min: 17, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -0.1, zScores: { pts: -0.087, reb: 1.116, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.457, ftImpact: 1.069, to: 0.845 } },
          { name: "Gabe Hornberger", min: 13, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: -0.087, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 1.346, fgImpact: -0.115, ftImpact: 0, to: -0.05 } },
          { name: "Hampton Sanders", min: 24, pts: 9, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 2.17, zScores: { pts: 0.487, reb: -1.187, ast: -0.182, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: -0.115, ftImpact: 2.139, to: 0.845 } },
          { name: "Josiah Cunningham", min: 27, pts: 14, reb: 5, ast: 6, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 3, fta: 5, composite: 5.19, zScores: { pts: 1.443, reb: 0.732, ast: 2.764, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: 0.225, ftImpact: -1.002, to: 0.845 } }
        ]
      },
      home: {
        abbr: "NHVN", name: "New Haven Chargers", score: 64,
        players: [

        ]
      }
    },
      {
      id: "401911314",
      line: "Brown Bears 67 @ Bryant Bulldogs 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brown", name: "Brown Bears", score: 67,
        players: [
          { name: "N'famara Dabo", min: 35, pts: 13, reb: 6, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 5, composite: -1.84, zScores: { pts: 1.252, reb: 1.116, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.225, ftImpact: -1.002, to: -1.839 } },
          { name: "Timmy Bollin", min: 29, pts: 8, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.73, zScores: { pts: 0.295, reb: -0.036, ast: 0.997, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.454, ftImpact: 0, to: 0.845 } },
          { name: "Brady Loughlin", min: 24, pts: 6, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.41, zScores: { pts: -0.087, reb: 0.348, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 1.346, fgImpact: -0.115, ftImpact: 0, to: 0.845 } },
          { name: "Isaiah Langham", min: 15, pts: 8, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: 0.295, reb: -0.803, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.454, ftImpact: 0, to: -0.944 } },
          { name: "Jeremiah Jenkins", min: 34, pts: 24, reb: 8, ast: 3, stl: 3, blk: 1, to: 4, tpm: 5, fgm: 8, fga: 11, ftm: 3, fta: 4, composite: 13.59, zScores: { pts: 3.356, reb: 1.884, ast: 0.997, stl: 2.291, blk: 0.512, tpm: 4.362, fgImpact: 2.617, ftImpact: 0.301, to: -2.733 } },
          { name: "Charlie O'Sullivan", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Wyatt DeGraaf", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Kenneth Francis Jr.", min: 28, pts: 8, reb: 1, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: 0.295, reb: -0.803, ast: 0.997, stl: 0.306, blk: 0.512, tpm: -0.664, fgImpact: 0.454, ftImpact: 0, to: 0.845 } },
          { name: "Ray Cuevas", min: 12, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.235, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Luke Paragon", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Malcolm Wrisby-Jefferson", min: 6, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -1.235, reb: -0.803, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: 0.845 } }
        ]
      },
      home: {
        abbr: "BRY", name: "Bryant Bulldogs", score: 64,
        players: [

        ]
      }
    },
      {
      id: "401909801",
      line: "Kansas State Wildcats 57 @ Seton Hall Pirates 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 57,
        players: [
          { name: "Timo Malovec", min: 29, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -5.77, zScores: { pts: -0.853, reb: -0.419, ast: 0.407, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.255, ftImpact: 0, to: -1.839 } },
          { name: "Brock Vice", min: 27, pts: 15, reb: 5, ast: 0, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 2.97, zScores: { pts: 1.634, reb: 0.732, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 2.352, fgImpact: 1.022, ftImpact: 0, to: -1.839 } },
          { name: "Jaylen Alexander", min: 30, pts: 6, reb: 3, ast: 2, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: 1.36, zScores: { pts: -0.087, reb: -0.036, ast: 0.407, stl: 3.283, blk: -0.463, tpm: -0.664, fgImpact: -0.799, ftImpact: -0.233, to: -0.05 } },
          { name: "Brandon Rechsteiner", min: 32, pts: 12, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 13, ftm: 4, fta: 5, composite: 4.18, zScores: { pts: 1.06, reb: 0.732, ast: 1.586, stl: -0.686, blk: 0.512, tpm: 1.346, fgImpact: -2.054, ftImpact: 0.836, to: 0.845 } },
          { name: "Jaden Schutt", min: 32, pts: 6, reb: 6, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 3.63, zScores: { pts: -0.087, reb: 1.116, ast: 1.586, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: -0.002, ftImpact: 0, to: 0.845 } },
          { name: "Dez Lindsay", min: 19, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -5.48, zScores: { pts: -0.087, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.799, ftImpact: -1.536, to: -0.05 } },
          { name: "Pape N'Diaye", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -1.235, reb: -0.036, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.026, ftImpact: 0, to: 0.845 } },
          { name: "JT Rock", min: 6, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.853, reb: -0.419, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Montana Wheeler", min: 15, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.51, zScores: { pts: 0.295, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 1.346, fgImpact: 0.569, ftImpact: 1.069, to: -0.05 } }
        ]
      },
      home: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 72,
        players: [
          { name: "Devin Williams", min: 35, pts: 9, reb: 9, ast: 0, stl: 0, blk: 8, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 7.67, zScores: { pts: 0.487, reb: 2.267, ast: -0.771, stl: -0.686, blk: 7.337, tpm: -0.664, fgImpact: 0.34, ftImpact: 0.301, to: -0.944 } },
          { name: "Mihailo Petrovic", min: 29, pts: 16, reb: 4, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 9, ftm: 7, fta: 8, composite: 4.66, zScores: { pts: 1.826, reb: 0.348, ast: 1.586, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: 0.112, ftImpact: 2.44, to: -1.839 } },
          { name: "Roddie Anderson", min: 33, pts: 5, reb: 3, ast: 2, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 2, fta: 3, composite: 1.03, zScores: { pts: -0.279, reb: -0.036, ast: 0.407, stl: 3.283, blk: -0.463, tpm: 0.341, fgImpact: -1.939, ftImpact: -0.233, to: -0.05 } },
          { name: "Elijah Fisher", min: 29, pts: 11, reb: 9, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 4, fta: 7, composite: 2.56, zScores: { pts: 0.869, reb: 2.267, ast: 0.997, stl: -0.686, blk: 1.487, tpm: 0.341, fgImpact: -0.002, ftImpact: -1.77, to: -0.944 } },
          { name: "Rodney Brown Jr.", min: 21, pts: 7, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: 0.104, reb: 1.116, ast: 0.997, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 0.34, ftImpact: 0, to: -0.05 } },
          { name: "Ilay Dolinski", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -3.56, zScores: { pts: -0.853, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 1.069, to: -0.05 } },
          { name: "Theo Airhienbuwa", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.853, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Mayar Wol", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.16, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Kareem Thomas", min: 13, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 4, composite: -0.92, zScores: { pts: 0.295, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 0.911, ftImpact: 0.301, to: -0.05 } },
          { name: "Trey Parker", min: 26, pts: 12, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 5.25, zScores: { pts: 1.06, reb: 1.116, ast: 0.407, stl: -0.686, blk: 1.487, tpm: 1.346, fgImpact: 0.567, ftImpact: 0, to: -0.05 } }
        ]
      }
    },
      {
      id: "401927393",
      line: "Augustana (IL) Vikings 46 @ Loyola Chicago Ramblers 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AUGC", name: "Augustana (IL) Vikings", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 86,
        players: [
          { name: "Jason Schofield", min: 19, pts: 4, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.47, reb: 0.348, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.227, ftImpact: 0, to: -0.05 } },
          { name: "Guillaume Grotzinger", min: 25, pts: 11, reb: 0, ast: 5, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: 4.17, zScores: { pts: 0.869, reb: -1.187, ast: 2.175, stl: 3.283, blk: -0.463, tpm: -0.664, fgImpact: 0.796, ftImpact: 0.301, to: -0.944 } },
          { name: "Dayan Nessah", min: 17, pts: 4, reb: 5, ast: 5, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 1, composite: 2.41, zScores: { pts: -0.47, reb: 0.732, ast: 2.175, stl: 1.298, blk: 1.487, tpm: -0.664, fgImpact: -0.799, ftImpact: -1.303, to: -0.05 } },
          { name: "Jayden Dawson", min: 16, pts: 6, reb: 2, ast: 1, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 2.86, zScores: { pts: -0.087, reb: -0.419, ast: -0.182, stl: 1.298, blk: 0.512, tpm: 1.346, fgImpact: -0.457, ftImpact: 0, to: 0.845 } },
          { name: "Ryan Agarwal", min: 21, pts: 13, reb: 4, ast: 1, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 7.48, zScores: { pts: 1.252, reb: 0.348, ast: -0.182, stl: 1.298, blk: 0.512, tpm: 1.346, fgImpact: 0.454, ftImpact: 1.604, to: 0.845 } },
          { name: "Elias Rapieque", min: 19, pts: 11, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.67, zScores: { pts: 0.869, reb: 0.348, ast: 0.407, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: 0.909, ftImpact: 0, to: -0.05 } },
          { name: "Xavier Amos", min: 19, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.87, zScores: { pts: 0.295, reb: -0.036, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 1.346, fgImpact: 0.34, ftImpact: 0, to: 0.845 } },
          { name: "Ryan Kreager", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.47, reb: -0.803, ast: -0.771, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: 0.911, ftImpact: 0, to: 0.845 } },
          { name: "Malick Diallo", min: 12, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -3.15, zScores: { pts: -0.47, reb: 0.348, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.911, ftImpact: -1.303, to: -0.05 } },
          { name: "Dayton Williams", min: 15, pts: 4, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: -0.47, reb: -0.036, ast: -0.771, stl: 0.306, blk: 0.512, tpm: -0.664, fgImpact: 0.911, ftImpact: 0, to: -0.05 } },
          { name: "Nic Anderson", min: 12, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 4, composite: -5.73, zScores: { pts: -0.087, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.227, ftImpact: -1.536, to: -0.944 } },
          { name: "Chris Jeffrey", min: 19, pts: 11, reb: 1, ast: 6, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 8.19, zScores: { pts: 0.869, reb: -0.803, ast: 2.764, stl: 3.283, blk: -0.463, tpm: 2.352, fgImpact: 1.138, ftImpact: 0, to: -0.944 } }
        ]
      }
    },
      {
      id: "401927390",
      line: "Wartburg Knights 62 @ Northern Iowa Panthers 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WTBG", name: "Wartburg Knights", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 82,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 22, pts: 10, reb: 9, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 1, fta: 3, composite: -0.1, zScores: { pts: 0.678, reb: 2.267, ast: -0.182, stl: -0.686, blk: 0.512, tpm: 0.341, fgImpact: -0.914, ftImpact: -2.071, to: -0.05 } },
          { name: "Ian Smikle", min: 9, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.74, zScores: { pts: -0.087, reb: -0.036, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 1.024, ftImpact: 0, to: -0.05 } },
          { name: "Geon Hutchins", min: 13, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 2, composite: -6.89, zScores: { pts: -1.235, reb: -0.036, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: -1.368, ftImpact: -2.606, to: -0.05 } },
          { name: "Carson Vis", min: 31, pts: 11, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 6, fta: 7, composite: 1.78, zScores: { pts: 0.869, reb: 0.348, ast: 0.997, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: -1.483, ftImpact: 1.905, to: -0.05 } },
          { name: "Greyson Uelmen", min: 27, pts: 17, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 4.53, zScores: { pts: 2.017, reb: 0.348, ast: -0.182, stl: 1.298, blk: -0.463, tpm: 1.346, fgImpact: 1.707, ftImpact: 0.301, to: -1.839 } },
          { name: "Will Gerdes", min: 9, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -0.853, reb: -0.803, ast: -0.771, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.455, ftImpact: 0, to: -0.944 } },
          { name: "Jules Isebaert", min: 18, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.853, reb: -0.419, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: -0.05 } },
          { name: "Kyle Pock", min: 11, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: 2.19, zScores: { pts: 0.295, reb: 0.732, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 1.366, ftImpact: 0.535, to: 0.845 } },
          { name: "Jalen Wilson", min: 22, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 3, composite: -1.52, zScores: { pts: 0.869, reb: -0.419, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 1.251, ftImpact: -2.071, to: 0.845 } },
          { name: "Jaydon Kimbrough", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.853, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Levi Valdo", min: 26, pts: 10, reb: 8, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 6, composite: -0.35, zScores: { pts: 0.678, reb: 1.884, ast: 0.407, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.796, ftImpact: -4.142, to: 0.845 } },
          { name: "Redek Born", min: 10, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.661, reb: -0.803, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: 0.113, ftImpact: 0, to: 0.845 } }
        ]
      }
    },
      {
      id: "401925832",
      line: "Bradley Braves 49 @ North Texas Mean Green 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Brad", name: "Bradley Braves", score: 49,
        players: [
          { name: "Josh Ibukunoluwa", min: 24, pts: 3, reb: 9, ast: 2, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -2.69, zScores: { pts: -0.661, reb: 2.267, ast: 0.407, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: -1.255, ftImpact: -0.768, to: -1.839 } },
          { name: "Xander Alarie", min: 23, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 0.56, zScores: { pts: 0.869, reb: -0.419, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 1.935, ftImpact: -0.768, to: -0.05 } },
          { name: "Max Gaspa", min: 21, pts: 6, reb: 1, ast: 2, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.087, reb: -0.803, ast: 0.407, stl: -0.686, blk: 0.512, tpm: 1.346, fgImpact: -0.799, ftImpact: 0, to: -1.839 } },
          { name: "Kyle Grill", min: 19, pts: 2, reb: 5, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.81, zScores: { pts: -0.853, reb: 0.732, ast: -0.182, stl: 0.306, blk: 0.512, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Trevon Payton", min: 30, pts: 10, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 16, ftm: 1, fta: 1, composite: -3.55, zScores: { pts: 0.678, reb: -0.036, ast: -0.771, stl: -0.686, blk: 0.512, tpm: 0.341, fgImpact: -2.282, ftImpact: 0.535, to: -1.839 } },
          { name: "Ben Thornbrue", min: 21, pts: 5, reb: 3, ast: 2, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 3.23, zScores: { pts: -0.279, reb: -0.036, ast: 0.407, stl: 0.306, blk: 1.487, tpm: 0.341, fgImpact: -0.913, ftImpact: 1.069, to: 0.845 } },
          { name: "Dimitrije Pavlovic", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -7.53, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: -1.839 } },
          { name: "Jackson Seastrunk", min: 22, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -1.01, zScores: { pts: 0.104, reb: -0.803, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: -0.457, ftImpact: 0.301, to: 0.845 } },
          { name: "Gus Rugaard", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -0.661, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 0.113, ftImpact: 0, to: -0.05 } },
          { name: "Timoty van der Knaap", min: 23, pts: 2, reb: 8, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 6, ftm: 2, fta: 2, composite: -1.5, zScores: { pts: -0.853, reb: 1.884, ast: -0.771, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: -2.052, ftImpact: 1.069, to: -0.944 } }
        ]
      },
      home: {
        abbr: "N TX", name: "North Texas Mean Green", score: 76,
        players: [
          { name: "Ousmane Ndour", min: 19, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 3, composite: -2.91, zScores: { pts: 1.06, reb: 0.732, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 2.733, ftImpact: -3.909, to: -0.944 } },
          { name: "Reece Robinson", min: 18, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.19, zScores: { pts: -0.661, reb: -0.036, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.571, ftImpact: -0.768, to: 0.845 } },
          { name: "Je'Shawn Stevenson", min: 27, pts: 13, reb: 6, ast: 3, stl: 4, blk: 3, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 10.42, zScores: { pts: 1.252, reb: 1.116, ast: 0.997, stl: 3.283, blk: 2.462, tpm: 0.341, fgImpact: 1.022, ftImpact: 0, to: -0.05 } },
          { name: "Amar Amkou", min: 19, pts: 11, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 5.26, zScores: { pts: 0.869, reb: 0.348, ast: -0.771, stl: 0.306, blk: 0.512, tpm: 2.352, fgImpact: 0.796, ftImpact: 0, to: 0.845 } },
          { name: "Cash Chavis", min: 30, pts: 5, reb: 1, ast: 8, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 2.85, zScores: { pts: -0.279, reb: -0.803, ast: 3.943, stl: 1.298, blk: -0.463, tpm: 0.341, fgImpact: -1.141, ftImpact: 0, to: -0.05 } },
          { name: "Ethan Bilyeu", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: 0.845 } },
          { name: "Filip Kalajzic", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.235, reb: -1.187, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "TJ Crumble", min: 17, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -1.13, zScores: { pts: 0.487, reb: -0.036, ast: -0.182, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 1.138, ftImpact: -0.768, to: -0.944 } },
          { name: "Braylon Barnes", min: 4, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.853, reb: -0.419, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Aeneas Alexander", min: 17, pts: 5, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.279, reb: -0.803, ast: -0.771, stl: 0.306, blk: 0.512, tpm: 0.341, fgImpact: -0.457, ftImpact: 0, to: 0.845 } },
          { name: "EJ Horton", min: 19, pts: 8, reb: 1, ast: 0, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 3.39, zScores: { pts: 0.295, reb: -0.803, ast: -0.771, stl: 2.291, blk: 0.512, tpm: -0.664, fgImpact: -0.457, ftImpact: 2.139, to: 0.845 } },
          { name: "Marcus Zelee", min: 6, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.29, zScores: { pts: -0.47, reb: -0.803, ast: -0.771, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: 0.455, ftImpact: 1.069, to: -0.944 } },
          { name: "Cole Franklin", min: 20, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.04, zScores: { pts: -0.47, reb: -0.419, ast: 0.997, stl: 0.306, blk: -0.463, tpm: -0.664, fgImpact: 0.911, ftImpact: 0, to: 0.845 } }
        ]
      }
    },
      {
      id: "401921099",
      line: "Sam Houston Bearkats 71 @ Rice Owls 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SHSU", name: "Sam Houston Bearkats", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: 79,
        players: [
          { name: "Eternity Eguagie", min: 21, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: 0.678, reb: -0.803, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 1.935, ftImpact: 0, to: 0.845 } },
          { name: "Jimmy Oladokun Jr.", min: 25, pts: 10, reb: 10, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.55, zScores: { pts: 0.678, reb: 2.651, ast: 0.407, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: 1.593, ftImpact: 0, to: -0.944 } },
          { name: "Jaxson Thompson", min: 27, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: 0.487, reb: -0.419, ast: 1.586, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: -0.572, ftImpact: 0, to: -0.944 } },
          { name: "Carmelo Adkins", min: 25, pts: 3, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -0.661, reb: 0.348, ast: -0.771, stl: -0.686, blk: 0.512, tpm: 0.341, fgImpact: -0.913, ftImpact: 0, to: -0.05 } },
          { name: "Jacob Dar", min: 32, pts: 14, reb: 6, ast: 1, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 3, composite: 4.81, zScores: { pts: 1.443, reb: 1.116, ast: -0.182, stl: -0.686, blk: 1.487, tpm: 1.346, fgImpact: 0.567, ftImpact: -0.233, to: -0.05 } },
          { name: "Alexander Leeth", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.235, reb: -0.803, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: 0.845 } },
          { name: "Jarne Elouna Eyenga", min: 15, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: 0.104, reb: -0.419, ast: 0.407, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 1.024, ftImpact: 0, to: -0.05 } },
          { name: "Tristan Vukotic", min: 25, pts: 14, reb: 7, ast: 2, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 8.47, zScores: { pts: 1.443, reb: 1.5, ast: 0.407, stl: 0.306, blk: 0.512, tpm: 2.352, fgImpact: 0.567, ftImpact: 0.535, to: 0.845 } },
          { name: "Bodey Howell", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.342, ftImpact: 0, to: 0.845 } },
          { name: "Dallas Hobbs", min: 23, pts: 12, reb: 3, ast: 6, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 5.77, zScores: { pts: 1.06, reb: -0.036, ast: 2.764, stl: 0.306, blk: -0.463, tpm: 1.346, fgImpact: -0.23, ftImpact: 1.069, to: -0.05 } }
        ]
      }
    },
      {
      id: "401917557",
      line: "Hawai'i Rainbow Warriors 61 @ Loyola Marymount Lions 56 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: 61,
        players: [
          { name: "Manie Joses", min: 34, pts: 8, reb: 5, ast: 1, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 5.84, zScores: { pts: 0.295, reb: 0.732, ast: -0.182, stl: 0.306, blk: 3.437, tpm: -0.664, fgImpact: -0.002, ftImpact: 1.069, to: 0.845 } },
          { name: "Marcus Adams Jr.", min: 25, pts: 13, reb: 5, ast: 3, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 6.76, zScores: { pts: 1.252, reb: 0.732, ast: 0.997, stl: 0.306, blk: 1.487, tpm: 1.346, fgImpact: -0.686, ftImpact: 1.371, to: -0.05 } },
          { name: "Bol Dengdit", min: 19, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.853, reb: -0.419, ast: -0.182, stl: -0.686, blk: 0.512, tpm: -0.664, fgImpact: -0.913, ftImpact: 0, to: -0.05 } },
          { name: "Jaden Matingou", min: 32, pts: 11, reb: 2, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 7, composite: 1.54, zScores: { pts: 0.869, reb: -0.419, ast: 2.175, stl: 0.306, blk: -0.463, tpm: 0.341, fgImpact: -0.344, ftImpact: -1.77, to: 0.845 } },
          { name: "Chance Trujillo", min: 37, pts: 13, reb: 8, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 6.62, zScores: { pts: 1.252, reb: 1.884, ast: 0.407, stl: 1.298, blk: -0.463, tpm: 2.352, fgImpact: -0.23, ftImpact: 1.069, to: -0.944 } },
          { name: "Zack Davidson", min: 27, pts: 10, reb: 9, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.14, zScores: { pts: 0.678, reb: 2.267, ast: 0.407, stl: 2.291, blk: -0.463, tpm: -0.664, fgImpact: 0.567, ftImpact: 0, to: -0.944 } },
          { name: "Tanner Cuff", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.98, zScores: { pts: -0.47, reb: 0.348, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.115, ftImpact: 0, to: 0.845 } },
          { name: "Isaiah Kerr", min: 15, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.235, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.026, ftImpact: 0, to: 0.845 } }
        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 56,
        players: [
          { name: "Donovan Rivers", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.85, zScores: { pts: -1.235, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -0.684, ftImpact: 0, to: 0.845 } },
          { name: "Jevon Porter", min: 24, pts: 6, reb: 5, ast: 1, stl: 0, blk: 2, to: 4, tpm: 0, fgm: 0, fga: 7, ftm: 6, fta: 8, composite: -3.92, zScores: { pts: -0.087, reb: 0.732, ast: -0.182, stl: -0.686, blk: 1.487, tpm: -0.664, fgImpact: -2.394, ftImpact: 0.603, to: -2.733 } },
          { name: "Zion Sensley", min: 30, pts: 11, reb: 9, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 3, composite: 2.78, zScores: { pts: 0.869, reb: 2.267, ast: -0.771, stl: 0.306, blk: -0.463, tpm: 1.346, fgImpact: 0.454, ftImpact: -2.071, to: 0.845 } },
          { name: "Mazi Mosley", min: 32, pts: 4, reb: 3, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.47, reb: -0.036, ast: 0.997, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: -1.141, ftImpact: 0, to: -0.944 } },
          { name: "Jasai Miles", min: 30, pts: 8, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 0.82, zScores: { pts: 0.295, reb: 0.348, ast: 0.997, stl: -0.686, blk: -0.463, tpm: 1.346, fgImpact: -1.141, ftImpact: 1.069, to: -0.944 } },
          { name: "JJ Harris", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.661, reb: -1.187, ast: -0.771, stl: -0.686, blk: -0.463, tpm: 0.341, fgImpact: 0.113, ftImpact: 0, to: 0.845 } },
          { name: "Andy Sigiscar", min: 19, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 1, composite: -0.39, zScores: { pts: 1.06, reb: -0.803, ast: -0.771, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 2.391, ftImpact: -1.303, to: 0.845 } },
          { name: "Aaron McBride", min: 23, pts: 12, reb: 9, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 5.95, zScores: { pts: 1.06, reb: 2.267, ast: -0.771, stl: 1.298, blk: -0.463, tpm: -0.664, fgImpact: 1.138, ftImpact: 2.139, to: -0.05 } },
          { name: "Zamir Paschal", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.235, reb: -1.187, ast: -0.182, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: 0, ftImpact: 0, to: -0.05 } },
          { name: "All Wright", min: 24, pts: 0, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.235, reb: -0.036, ast: 0.407, stl: -0.686, blk: -0.463, tpm: -0.664, fgImpact: -1.71, ftImpact: 0, to: 0.845 } }
        ]
      }
    }
    ]
  },
    "2026-12-05": {
    games: [
      {
      id: "401925704",
      line: "Texas State Bobcats 51 @ Houston Cougars 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TxSt", name: "Texas State Bobcats", score: 51,
        players: [
          { name: "DJ Hall", min: 27, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -1.43, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.363, ftImpact: 0.861, to: -2.251 } },
          { name: "Paul Djobet", min: 27, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.762, reb: -0.059, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.343, ftImpact: 0, to: -1.466 } },
          { name: "Robert Fields", min: 28, pts: 5, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 3, composite: -2.65, zScores: { pts: -0.325, reb: 0.297, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: -1.72, to: 0.105 } },
          { name: "Dimp Pernell", min: 17, pts: 3, reb: 2, ast: 0, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.66, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: -0.627, ftImpact: 0, to: -0.68 } },
          { name: "Kaden Gumbs", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "David Abisogun", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.105 } },
          { name: "Kole Grandison", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Ronald Jessamy", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 0, to: 0.89 } },
          { name: "KJ Younger", min: 17, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -1.45, zScores: { pts: -0.18, reb: -0.415, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 0.861, to: -0.68 } },
          { name: "Ky Pernell", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.73, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Quel'Ron House", min: 29, pts: 11, reb: 3, ast: 5, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: 4.79, zScores: { pts: 0.548, reb: -0.059, ast: 1.886, stl: 3.37, blk: 0.873, tpm: -0.654, fgImpact: -0.632, ftImpact: -0.645, to: 0.105 } },
          { name: "Caleb Steger", min: 12, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.325, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 73,
        players: [
          { name: "Delrecco Gillespie", min: 10, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Chase McCarty", min: 12, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.54, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: 0, to: -1.466 } },
          { name: "Joseph Tugler", min: 36, pts: 16, reb: 10, ast: 0, stl: 2, blk: 3, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 5, fta: 5, composite: 11.08, zScores: { pts: 1.275, reb: 2.433, ast: -0.724, stl: 1.334, blk: 3.516, tpm: 0.193, fgImpact: 0.799, ftImpact: 2.152, to: 0.105 } },
          { name: "Dedan Thomas Jr.", min: 37, pts: 11, reb: 2, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 2.09, zScores: { pts: 0.548, reb: -0.415, ast: 3.452, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.721, ftImpact: 0.861, to: -0.68 } },
          { name: "Mercy Miller", min: 38, pts: 36, reb: 10, ast: 2, stl: 4, blk: 0, to: 2, tpm: 5, fgm: 12, fga: 19, ftm: 7, fta: 8, composite: 17.55, zScores: { pts: 4.186, reb: 2.433, ast: 0.32, stl: 3.37, blk: -0.448, tpm: 3.581, fgImpact: 2.847, ftImpact: 1.938, to: -0.68 } },
          { name: "Braden East", min: 10, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 2, composite: -5.62, zScores: { pts: -1.053, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: -2.15, to: 0.89 } },
          { name: "Arafan Diane", min: 23, pts: 2, reb: 5, ast: 2, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 3.46, zScores: { pts: -0.762, reb: 0.653, ast: 0.32, stl: -0.702, blk: 4.838, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: -0.68 } },
          { name: "Corey Hadnot II", min: 21, pts: 5, reb: 1, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 1, composite: -0.44, zScores: { pts: -0.325, reb: -0.771, ast: 0.842, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -1.255, ftImpact: 0.43, to: 0.105 } },
          { name: "Chendall Weaver", min: 13, pts: 1, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.908, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -0.645, to: 0.105 } }
        ]
      }
    },
      {
      id: "401909745",
      line: "Arizona Wildcats 62 @ St. John's Red Storm 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Ariz", name: "Arizona Wildcats", score: 62,
        players: [
          { name: "Ivan Kharchenkov", min: 38, pts: 15, reb: 12, ast: 3, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 6, fga: 19, ftm: 2, fta: 4, composite: 2, zScores: { pts: 1.13, reb: 3.145, ast: 0.842, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: -1.975, ftImpact: -1.29, to: -2.251 } },
          { name: "Motiejus Krivas", min: 31, pts: 12, reb: 10, ast: 3, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 2, fta: 4, composite: 3.58, zScores: { pts: 0.693, reb: 2.433, ast: 0.842, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: -0.275, ftImpact: -1.29, to: -0.68 } },
          { name: "Derek Dixon", min: 28, pts: 5, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.325, reb: -0.415, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.539, ftImpact: 0, to: 0.105 } },
          { name: "Caleb Holt", min: 36, pts: 24, reb: 8, ast: 1, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 18, ftm: 7, fta: 10, composite: 6.04, zScores: { pts: 2.44, reb: 1.721, ast: -0.202, stl: 2.352, blk: -0.448, tpm: 1.887, fgImpact: -0.814, ftImpact: -0.213, to: -0.68 } },
          { name: "JJ Mandaquit", min: 38, pts: 0, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -1.053, reb: 0.297, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -2.146, ftImpact: 0, to: 0.105 } },
          { name: "Maksim Brnovic", min: 16, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Evan Otten", min: 9, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.74, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.105 } },
          { name: "Cameron Holmes", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "StJon", name: "St. John's Red Storm", score: 64,
        players: [
          { name: "Ruben Prey", min: 37, pts: 1, reb: 9, ast: 1, stl: 3, blk: 4, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 1, fta: 4, composite: 2.31, zScores: { pts: -0.908, reb: 2.077, ast: -0.202, stl: 2.352, blk: 4.838, tpm: -0.654, fgImpact: -2.504, ftImpact: -2.795, to: 0.105 } },
          { name: "Keyshawn Hall", min: 34, pts: 20, reb: 7, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 5, fta: 6, composite: 6.17, zScores: { pts: 1.858, reb: 1.365, ast: 0.32, stl: -0.702, blk: 0.873, tpm: 1.887, fgImpact: 0.171, ftImpact: 1.077, to: -0.68 } },
          { name: "Quinn Ellis", min: 37, pts: 12, reb: 7, ast: 9, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 6, composite: 4.06, zScores: { pts: 0.693, reb: 1.365, ast: 3.974, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 0.353, ftImpact: -1.934, to: -1.466 } },
          { name: "Tounde Yessoufou", min: 29, pts: 5, reb: 9, ast: 0, stl: 3, blk: 2, to: 2, tpm: 1, fgm: 2, fga: 12, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: -0.325, reb: 2.077, ast: -0.724, stl: 2.352, blk: 2.195, tpm: 0.193, fgImpact: -2.686, ftImpact: 0, to: -0.68 } },
          { name: "Ian Jackson", min: 19, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: -0.96, zScores: { pts: 0.402, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -1.524, ftImpact: 0.861, to: -0.68 } },
          { name: "Babacar Sane", min: 9, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -0.68 } },
          { name: "Reed Bailey", min: 8, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.91, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: -0.645, to: 0.89 } },
          { name: "Theo Edema", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Lefteris Liotopoulos", min: 24, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 0.61, zScores: { pts: 0.839, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.363, ftImpact: 0.216, to: 0.105 } }
        ]
      }
    },
      {
      id: "401918951",
      line: "Louisville Cardinals 74 @ Michigan Wolverines 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: 74,
        players: [
          { name: "Flory Bidunga", min: 34, pts: 18, reb: 8, ast: 4, stl: 1, blk: 0, to: 7, tpm: 0, fgm: 6, fga: 10, ftm: 6, fta: 8, composite: 0.93, zScores: { pts: 1.566, reb: 1.721, ast: 1.364, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.244, ftImpact: 0.432, to: -4.607 } },
          { name: "Adrian Wooley", min: 13, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.49, zScores: { pts: -1.053, reb: -1.127, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -1.466 } },
          { name: "Karter Knox", min: 34, pts: 15, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: 3.78, zScores: { pts: 1.13, reb: 1.365, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 1.04, fgImpact: -0.275, ftImpact: 0.216, to: -0.68 } },
          { name: "Jackson Shelstad", min: 38, pts: 17, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 16, ftm: 2, fta: 2, composite: 1.17, zScores: { pts: 1.421, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.902, ftImpact: 0.861, to: -0.68 } },
          { name: "Seth Trimble", min: 11, pts: 2, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.762, reb: -0.059, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: -0.68 } },
          { name: "Boyuan Zhang", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Alvaro Folgueiras", min: 19, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -0.68 } },
          { name: "LJ Wells", min: 13, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.96, zScores: { pts: -0.762, reb: -0.771, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.446, ftImpact: -1.075, to: 0.89 } },
          { name: "Obinna Ekezie Jr.", min: 12, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 6, composite: -3.33, zScores: { pts: -0.325, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.446, ftImpact: -1.934, to: 0.105 } },
          { name: "De'Shayne Montgomery", min: 23, pts: 15, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 8, composite: -0.03, zScores: { pts: 1.13, reb: 0.297, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 0.799, ftImpact: -4.085, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 91,
        players: [
          { name: "J.P. Estrella", min: 30, pts: 18, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 9, ftm: 3, fta: 5, composite: 2.28, zScores: { pts: 1.566, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 2.406, ftImpact: -0.859, to: -0.68 } },
          { name: "Moustapha Thiam", min: 31, pts: 25, reb: 6, ast: 3, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 10, fga: 13, ftm: 3, fta: 4, composite: 8.02, zScores: { pts: 2.585, reb: 1.009, ast: 0.842, stl: 0.316, blk: 0.873, tpm: 1.04, fgImpact: 3.386, ftImpact: 0.216, to: -2.251 } },
          { name: "Roddy Gayle Jr.", min: 27, pts: 3, reb: 4, ast: 4, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: 1.13, zScores: { pts: -0.616, reb: 0.297, ast: 1.364, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: -0.645, to: 0.105 } },
          { name: "Trey McKenney", min: 36, pts: 17, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 18, ftm: 3, fta: 4, composite: 2.38, zScores: { pts: 1.421, reb: -0.771, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -1.618, ftImpact: 0.216, to: 0.89 } },
          { name: "Elliot Cadeau", min: 32, pts: 13, reb: 6, ast: 10, stl: 2, blk: 1, to: 4, tpm: 3, fgm: 4, fga: 13, ftm: 2, fta: 2, composite: 7.61, zScores: { pts: 0.839, reb: 1.009, ast: 4.496, stl: 1.334, blk: 0.873, tpm: 1.887, fgImpact: -1.436, ftImpact: 0.861, to: -2.251 } },
          { name: "Quinn Costello", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Oscar Goodman", min: 12, pts: 8, reb: 3, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.31, zScores: { pts: 0.111, reb: -0.059, ast: -0.202, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: 0.622, ftImpact: 0, to: 0.89 } },
          { name: "Jalen Reed", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Marcus Moller", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Ricky Liburd", min: 11, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 3, composite: -3.19, zScores: { pts: -0.18, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.534, ftImpact: -1.72, to: 0.105 } },
          { name: "Joseph Hartman", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Kenny Noland", min: 14, pts: 1, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.53, zScores: { pts: -0.908, reb: -0.415, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -0.645, to: 0.89 } }
        ]
      }
    },
      {
      id: "401925758",
      line: "Drake Bulldogs 67 @ Michigan State Spartans 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 67,
        players: [
          { name: "Gabe Oldham", min: 28, pts: 5, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.17, zScores: { pts: -0.325, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.534, ftImpact: -0.645, to: 0.89 } },
          { name: "Jon Carroll", min: 34, pts: 13, reb: 2, ast: 2, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 5, fta: 8, composite: 2.57, zScores: { pts: 0.839, reb: -0.415, ast: 0.32, stl: 3.37, blk: 0.873, tpm: -0.654, fgImpact: -0.005, ftImpact: -1.074, to: -0.68 } },
          { name: "Dre Kindell", min: 30, pts: 13, reb: 2, ast: 11, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 6.83, zScores: { pts: 0.839, reb: -0.415, ast: 5.018, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: 0.083, ftImpact: 0, to: -1.466 } },
          { name: "Owen Larson", min: 33, pts: 16, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 15, ftm: 0, fta: 0, composite: 3.31, zScores: { pts: 1.275, reb: -0.415, ast: 0.842, stl: 1.334, blk: -0.448, tpm: 2.734, fgImpact: -0.544, ftImpact: 0, to: -1.466 } },
          { name: "Andrew Alia", min: 22, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0, to: 0.105 } },
          { name: "Justin Burns", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Griffen Goodbary", min: 12, pts: 1, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 2, composite: -4.94, zScores: { pts: -0.908, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: -0.645, to: 0.105 } },
          { name: "Bryson Bahl", min: 5, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Eli Shetlar", min: 29, pts: 15, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.11, zScores: { pts: 1.13, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 3.581, fgImpact: 1.156, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 77,
        players: [
          { name: "Jordan Scott", min: 30, pts: 10, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 1.56, zScores: { pts: 0.402, reb: -0.415, ast: 0.32, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.093, ftImpact: 1.722, to: 0.105 } },
          { name: "Coen Carr", min: 31, pts: 10, reb: 12, ast: 3, stl: 3, blk: 5, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 12.37, zScores: { pts: 0.402, reb: 3.145, ast: 0.842, stl: 2.352, blk: 6.16, tpm: -0.654, fgImpact: 0.799, ftImpact: 0, to: -0.68 } },
          { name: "Anton Bonke", min: 11, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: -1.466 } },
          { name: "Jasiah Jervis", min: 20, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.35, zScores: { pts: -0.034, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0.861, to: 0.105 } },
          { name: "Jeremy Fears Jr.", min: 32, pts: 19, reb: 10, ast: 12, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 8, fta: 10, composite: 11.82, zScores: { pts: 1.712, reb: 2.433, ast: 5.54, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 0.441, ftImpact: 1.293, to: -0.68 } },
          { name: "Julius Avent", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Cam Ward", min: 18, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 4, composite: -8.06, zScores: { pts: -0.471, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: -4.301, to: -0.68 } },
          { name: "Kaleb Glenn", min: 11, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Ethan Taylor", min: 13, pts: 8, reb: 2, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3.2, zScores: { pts: 0.111, reb: -0.415, ast: -0.724, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: 0.622, ftImpact: 0.861, to: 0.89 } },
          { name: "Carlos Medlock Jr.", min: 11, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.97, zScores: { pts: -0.762, reb: -1.127, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: -0.68 } },
          { name: "Kur Teng", min: 21, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 1.156, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401926138",
      line: "Gonzaga Bulldogs 81 @ UCLA Bruins 89 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 81,
        players: [
          { name: "Braden Huff", min: 35, pts: 13, reb: 7, ast: 4, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 4.81, zScores: { pts: 0.839, reb: 1.365, ast: 1.364, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.083, ftImpact: 0.216, to: 0.105 } },
          { name: "Massamba Diop", min: 38, pts: 13, reb: 9, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 11, ftm: 1, fta: 1, composite: 4.45, zScores: { pts: 0.839, reb: 2.077, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.887, ftImpact: 0.43, to: 0.105 } },
          { name: "Davis Fogle", min: 37, pts: 16, reb: 8, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 18, ftm: 3, fta: 5, composite: 2.26, zScores: { pts: 1.275, reb: 1.721, ast: 0.32, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: -1.618, ftImpact: -0.859, to: -0.68 } },
          { name: "Xaivian Lee", min: 35, pts: 15, reb: 4, ast: 8, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: 5.1, zScores: { pts: 1.13, reb: 0.297, ast: 3.452, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.441, ftImpact: -1.29, to: -0.68 } },
          { name: "Isiah Harwell", min: 33, pts: 13, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 0.91, zScores: { pts: 0.839, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.353, ftImpact: 1.291, to: -0.68 } },
          { name: "Izan Almansa", min: 16, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -2.69, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.627, ftImpact: 0.43, to: 0.105 } },
          { name: "Chauncey Wiggins", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.61, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: 0, to: 0.89 } },
          { name: "Nathan De Sousa", min: 20, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.31, zScores: { pts: 0.111, reb: 0.297, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.534, ftImpact: 0.861, to: -0.68 } }
        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 89,
        players: [
          { name: "Nikola Kusturica", min: 39, pts: 13, reb: 9, ast: 3, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 4, fga: 13, ftm: 3, fta: 4, composite: 5.41, zScores: { pts: 0.839, reb: 2.077, ast: 0.842, stl: 0.316, blk: 2.195, tpm: 1.04, fgImpact: -1.436, ftImpact: 0.216, to: -0.68 } },
          { name: "Eric Dailey Jr.", min: 34, pts: 11, reb: 7, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.01, zScores: { pts: 0.548, reb: 1.365, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.799, ftImpact: -0.645, to: -0.68 } },
          { name: "Xavier Booker", min: 32, pts: 20, reb: 6, ast: 1, stl: 0, blk: 2, to: 0, tpm: 4, fgm: 8, fga: 10, ftm: 0, fta: 1, composite: 9.56, zScores: { pts: 1.858, reb: 1.009, ast: -0.202, stl: -0.702, blk: 2.195, tpm: 2.734, fgImpact: 2.852, ftImpact: -1.075, to: 0.89 } },
          { name: "Jaylen Petty", min: 34, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 2.82, zScores: { pts: 1.13, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 2.406, ftImpact: 0, to: -0.68 } },
          { name: "Trent Perry", min: 39, pts: 22, reb: 4, ast: 6, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 9, fga: 18, ftm: 1, fta: 1, composite: 5.58, zScores: { pts: 2.149, reb: 0.297, ast: 2.408, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.793, ftImpact: 0.43, to: -2.251 } },
          { name: "Brandon Williams", min: 11, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: -0.762, reb: -0.059, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Joe Philon III", min: 17, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.61, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.89 } },
          { name: "Filip Jovic", min: 13, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -5.09, zScores: { pts: -0.762, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: -1.29, to: 0.105 } },
          { name: "Azavier Robinson", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401921812",
      line: "Hofstra Pride 63 @ LSU Tigers 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HOF", name: "Hofstra Pride", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: 86,
        players: [
          { name: "Saliou Niang", min: 26, pts: 18, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 4, fta: 4, composite: 4.44, zScores: { pts: 1.566, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 2.406, ftImpact: 1.722, to: 0.105 } },
          { name: "Mo Dioubate", min: 24, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 8, composite: 1.03, zScores: { pts: 0.839, reb: 0.297, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: -1.074, to: 0.89 } },
          { name: "Brice Dessert", min: 20, pts: 11, reb: 13, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 4, composite: 4.46, zScores: { pts: 0.548, reb: 3.501, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.068, ftImpact: 0.216, to: -0.68 } },
          { name: "Donovan Dent", min: 26, pts: 13, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: -0.56, zScores: { pts: 0.839, reb: -0.771, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.799, ftImpact: 0.216, to: -0.68 } },
          { name: "Skyy Clark", min: 33, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 6, fta: 7, composite: 0.8, zScores: { pts: 0.548, reb: -0.771, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 1.507, to: -0.68 } },
          { name: "Michael Ruzic", min: 20, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -0.18, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.622, ftImpact: 0, to: -0.68 } },
          { name: "Abdi Bashir Jr.", min: 28, pts: 12, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 3.46, zScores: { pts: 0.693, reb: -0.415, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 2.734, fgImpact: -0.363, ftImpact: 0, to: 0.105 } },
          { name: "Divine Ugochukwu", min: 23, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -2.01, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0.861, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909497",
      line: "Nebraska Cornhuskers 78 @ Creighton Bluejays 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 78,
        players: [
          { name: "Braden Frager", min: 31, pts: 15, reb: 5, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 3.11, zScores: { pts: 1.13, reb: 0.653, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.799, ftImpact: 1.291, to: -1.466 } },
          { name: "Boden Kapke", min: 24, pts: 12, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: -1.06, zScores: { pts: 0.693, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.275, ftImpact: -0.645, to: -0.68 } },
          { name: "Pryce Sandfort", min: 34, pts: 19, reb: 6, ast: 1, stl: 1, blk: 2, to: 0, tpm: 5, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: 9.46, zScores: { pts: 1.712, reb: 1.009, ast: -0.202, stl: 0.316, blk: 2.195, tpm: 3.581, fgImpact: 0.171, ftImpact: -0.214, to: 0.89 } },
          { name: "Cale Jacobsen", min: 37, pts: 11, reb: 5, ast: 5, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 1, fta: 3, composite: 3.82, zScores: { pts: 0.548, reb: 0.653, ast: 1.886, stl: 3.37, blk: -0.448, tpm: -0.654, fgImpact: 0.083, ftImpact: -1.72, to: 0.105 } },
          { name: "Trevan Leonhardt", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Leo Curtis", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Damon Wilkinson", min: 14, pts: 6, reb: 6, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.18, reb: 1.009, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.093, ftImpact: 0, to: -1.466 } },
          { name: "Sam Orme", min: 21, pts: 7, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: -0.034, reb: -0.415, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 0.622, ftImpact: 0, to: 0.89 } },
          { name: "Taj DeGourville", min: 27, pts: 8, reb: 2, ast: 7, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 4.45, zScores: { pts: 0.111, reb: -0.415, ast: 2.93, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: 0.264, ftImpact: -0.645, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 73,
        players: [
          { name: "Jackson McAndrew", min: 31, pts: 17, reb: 12, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 8.19, zScores: { pts: 1.421, reb: 3.145, ast: 0.842, stl: -0.702, blk: 0.873, tpm: 1.887, fgImpact: 0.617, ftImpact: 0, to: 0.105 } },
          { name: "Fredrick King", min: 23, pts: 13, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 7, composite: 1.74, zScores: { pts: 0.839, reb: 0.297, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.872, ftImpact: -3.01, to: 0.89 } },
          { name: "Wes Enis", min: 38, pts: 15, reb: 7, ast: 2, stl: 1, blk: 0, to: 5, tpm: 5, fgm: 5, fga: 17, ftm: 0, fta: 0, composite: 1.16, zScores: { pts: 1.13, reb: 1.365, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 3.581, fgImpact: -2.063, ftImpact: 0, to: -3.036 } },
          { name: "BJ Davis", min: 32, pts: 13, reb: 7, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.839, reb: 1.365, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: -0.632, ftImpact: 0, to: -0.68 } },
          { name: "Austin Swartz", min: 17, pts: 5, reb: 0, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.41, zScores: { pts: -0.325, reb: -1.127, ast: 0.32, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: -0.68 } },
          { name: "Oswin Erhunmwunse", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jasen Green", min: 15, pts: 3, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.02, zScores: { pts: -0.616, reb: 1.009, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: -0.645, to: 0.105 } },
          { name: "Katrelle Harmon", min: 24, pts: 4, reb: 2, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.06, zScores: { pts: -0.471, reb: -0.415, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.897, ftImpact: 0, to: 0.105 } },
          { name: "Hudson Greer", min: 18, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.985, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401921724",
      line: "Stetson Hatters 61 @ Miami Hurricanes 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STET", name: "Stetson Hatters", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 102,
        players: [
          { name: "Malik Reneau", min: 23, pts: 16, reb: 6, ast: 1, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 5.58, zScores: { pts: 1.275, reb: 1.009, ast: -0.202, stl: 0.316, blk: 2.195, tpm: 0.193, fgImpact: 1.333, ftImpact: -0.645, to: 0.105 } },
          { name: "Shelton Henderson", min: 26, pts: 19, reb: 4, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 9, ftm: 2, fta: 2, composite: 7.38, zScores: { pts: 1.712, reb: 0.297, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 3.209, ftImpact: 0.861, to: 0.89 } },
          { name: "Somto Cyril", min: 17, pts: 9, reb: 1, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 2.57, zScores: { pts: 0.257, reb: -0.771, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.426, ftImpact: 0.43, to: 0.89 } },
          { name: "Acaden Lewis", min: 26, pts: 12, reb: 4, ast: 12, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 8.77, zScores: { pts: 0.693, reb: 0.297, ast: 5.54, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.602, ftImpact: 0, to: 0.105 } },
          { name: "Dante Allen", min: 26, pts: 12, reb: 3, ast: 1, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 5.35, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: 3.37, blk: -0.448, tpm: 1.04, fgImpact: -0.005, ftImpact: 0.861, to: 0.105 } },
          { name: "DeSean Goode", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Christopher Birden Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Caleb Gaskins", min: 18, pts: 14, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 3.37, zScores: { pts: 0.984, reb: -0.771, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 2.318, ftImpact: 0, to: 0.105 } },
          { name: "Robert Miller III", min: 14, pts: 6, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.46, zScores: { pts: -0.18, reb: -0.059, ast: -0.724, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: 0.98, ftImpact: 0, to: 0.89 } },
          { name: "Egor Ryzhov", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -3.19, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: -1.075, to: 0.89 } },
          { name: "Nick Dorn", min: 16, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.09, zScores: { pts: 0.257, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.264, ftImpact: 0.861, to: 0.105 } },
          { name: "Quin Berger", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Brent Bland", min: 16, pts: 3, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.616, reb: -0.771, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401920738",
      line: "Northwestern Wildcats 57 @ BYU Cougars 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NW", name: "Northwestern Wildcats", score: 57,
        players: [
          { name: "Okku Federiko", min: 34, pts: 2, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -2.94, zScores: { pts: -0.762, reb: -0.059, ast: 0.32, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: -2.15, to: 0.105 } },
          { name: "Jack Karasinski", min: 25, pts: 17, reb: 2, ast: 1, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 9, ftm: 4, fta: 5, composite: 3.63, zScores: { pts: 1.421, reb: -0.415, ast: -0.202, stl: -0.702, blk: 0.873, tpm: 1.887, fgImpact: 0.799, ftImpact: 0.646, to: -0.68 } },
          { name: "Angelo Ciaravino", min: 19, pts: 9, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: 1.08, zScores: { pts: 0.257, reb: -0.059, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.093, ftImpact: -0.645, to: 0.89 } },
          { name: "Jake West", min: 32, pts: 5, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -0.325, reb: -0.771, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.97, ftImpact: 0, to: -0.68 } },
          { name: "LA Pratt", min: 31, pts: 17, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 10, ftm: 3, fta: 5, composite: 4.82, zScores: { pts: 1.421, reb: 2.077, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 0.441, ftImpact: -0.859, to: -0.68 } },
          { name: "Colin Smith", min: 15, pts: 0, reb: 0, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Symon Ghai", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.105 } },
          { name: "Aleksej Kostic", min: 11, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -1.073, ftImpact: 0, to: 0.105 } },
          { name: "Phoenix Gill", min: 24, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -3.42, zScores: { pts: -0.034, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.539, ftImpact: 0.861, to: -3.036 } },
          { name: "Dylan Williams", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: 91,
        players: [
          { name: "Bruce Branch III", min: 27, pts: 13, reb: 11, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 15, ftm: 1, fta: 1, composite: 4.98, zScores: { pts: 0.839, reb: 2.789, ast: 1.364, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.544, ftImpact: 0.43, to: 0.89 } },
          { name: "Jaxon Kohler", min: 22, pts: 18, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 7.78, zScores: { pts: 1.566, reb: 0.297, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 2.734, fgImpact: 1.244, ftImpact: 0.861, to: 0.89 } },
          { name: "Tyler Betsey", min: 22, pts: 9, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 4.44, zScores: { pts: 0.257, reb: 0.297, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: -0.093, ftImpact: 0, to: 0.89 } },
          { name: "Collin Chandler", min: 25, pts: 21, reb: 4, ast: 3, stl: 3, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 12, ftm: 5, fta: 5, composite: 11.35, zScores: { pts: 2.003, reb: 0.297, ast: 0.842, stl: 2.352, blk: -0.448, tpm: 2.734, fgImpact: 0.529, ftImpact: 2.152, to: 0.89 } },
          { name: "Robert Wright III", min: 30, pts: 14, reb: 4, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 4, fta: 7, composite: 2.15, zScores: { pts: 0.984, reb: 0.297, ast: 3.452, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.632, ftImpact: -1.504, to: -0.68 } },
          { name: "Brooks Bahr", min: 14, pts: 3, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -0.26, zScores: { pts: -0.616, reb: 0.297, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0.43, to: 0.89 } },
          { name: "Dean Rueckert", min: 6, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.616, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Khadim Mboup", min: 16, pts: 5, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.07, zScores: { pts: -0.325, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: -0.645, to: 0.89 } },
          { name: "Brody Kozlowski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jake Wahlin", min: 18, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Dawson Baker", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -5.8, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: -1.466 } },
          { name: "Nate Pickens", min: 9, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -1.053, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401921880",
      line: "USC Trojans 81 @ Oregon Ducks 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USC", name: "USC Trojans", score: 81,
        players: [
          { name: "Adonis Ratliff", min: 23, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: -0.19, zScores: { pts: 0.111, reb: -0.059, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0.534, ftImpact: -0.429, to: -0.68 } },
          { name: "Jacob Cofie", min: 16, pts: 8, reb: 3, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 2.58, zScores: { pts: 0.111, reb: -0.059, ast: -0.202, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: -0.093, ftImpact: 0.861, to: 0.105 } },
          { name: "Darius Ratliff", min: 11, pts: 0, reb: 1, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -1.053, reb: -0.771, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -0.68 } },
          { name: "Alijah Arenas", min: 34, pts: 20, reb: 2, ast: 3, stl: 2, blk: 1, to: 4, tpm: 3, fgm: 7, fga: 14, ftm: 3, fta: 4, composite: 4.96, zScores: { pts: 1.858, reb: -0.415, ast: 0.842, stl: 1.334, blk: 0.873, tpm: 1.887, fgImpact: 0.617, ftImpact: 0.216, to: -2.251 } },
          { name: "Rodney Rice", min: 35, pts: 17, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 11, ftm: 5, fta: 7, composite: 2.12, zScores: { pts: 1.421, reb: -0.059, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: -0.721, ftImpact: 0.002, to: -1.466 } },
          { name: "Christian Collins", min: 29, pts: 16, reb: 5, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 12, ftm: 2, fta: 5, composite: 1.4, zScores: { pts: 1.275, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 0.529, ftImpact: -2.365, to: 0.105 } },
          { name: "Jalen Cox", min: 15, pts: 2, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "KJ Lewis", min: 29, pts: 10, reb: 7, ast: 2, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 2, fga: 5, ftm: 6, fta: 6, composite: 3.01, zScores: { pts: 0.402, reb: 1.365, ast: 0.32, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -0.181, ftImpact: 2.582, to: -3.036 } },
          { name: "Jadis Jones", min: 8, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "Oreg", name: "Oregon Ducks", score: 75,
        players: [
          { name: "Dwayne Aristode", min: 15, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -1.79, zScores: { pts: -0.762, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0.861, to: 0.89 } },
          { name: "Andrew Meadow", min: 35, pts: 15, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 4, fta: 6, composite: 1.35, zScores: { pts: 1.13, reb: -0.059, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.275, ftImpact: -0.429, to: 0.105 } },
          { name: "Sean Stewart", min: 15, pts: 6, reb: 7, ast: 0, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.64, zScores: { pts: -0.18, reb: 1.365, ast: -0.724, stl: 1.334, blk: 2.195, tpm: -0.654, fgImpact: 0.98, ftImpact: 0, to: -0.68 } },
          { name: "Malique Ewin", min: 30, pts: 19, reb: 11, ast: 2, stl: 2, blk: 1, to: 4, tpm: 0, fgm: 8, fga: 10, ftm: 3, fta: 5, composite: 6.12, zScores: { pts: 1.712, reb: 2.789, ast: 0.32, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: 2.852, ftImpact: -0.859, to: -2.251 } },
          { name: "Fred Payne", min: 31, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: -1.89, zScores: { pts: 0.984, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.259, ftImpact: 0, to: -2.251 } },
          { name: "Seven Spurlock", min: 17, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 1, fta: 3, composite: -7.25, zScores: { pts: -0.908, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: -1.72, to: 0.105 } },
          { name: "Tajh Ariza", min: 21, pts: 7, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 5, composite: 0.04, zScores: { pts: -0.034, reb: 0.297, ast: 0.842, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: -0.859, to: 0.105 } },
          { name: "Pharaoh Compton", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Wei Lin", min: 26, pts: 11, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 11, ftm: 5, fta: 5, composite: 0.83, zScores: { pts: 0.548, reb: -0.059, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -2.328, ftImpact: 2.152, to: -0.68 } }
        ]
      }
    },
      {
      id: "401909711",
      line: "Tarleton State Texans 50 @ Pittsburgh Panthers 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TAR", name: "Tarleton State Texans", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 70,
        players: [
          { name: "Akir Souare", min: 10, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.51, zScores: { pts: -0.616, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: -0.645, to: 0.89 } },
          { name: "Baye Ndongo", min: 29, pts: 16, reb: 10, ast: 0, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 8, fga: 11, ftm: 0, fta: 3, composite: 3.73, zScores: { pts: 1.275, reb: 2.433, ast: -0.724, stl: -0.702, blk: 3.516, tpm: -0.654, fgImpact: 2.494, ftImpact: -3.226, to: -0.68 } },
          { name: "Naithan George", min: 39, pts: 15, reb: 4, ast: 9, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 5.32, zScores: { pts: 1.13, reb: 0.297, ast: 3.974, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 0.887, ftImpact: -0.645, to: -2.251 } },
          { name: "A'lahn Sumler", min: 31, pts: 7, reb: 7, ast: 5, stl: 2, blk: 0, to: 5, tpm: 1, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -0.62, zScores: { pts: -0.034, reb: 1.365, ast: 1.886, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -1.882, ftImpact: 0, to: -3.036 } },
          { name: "Jonathan Powell", min: 38, pts: 14, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 12, ftm: 7, fta: 8, composite: -1.03, zScores: { pts: 0.984, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.882, ftImpact: 1.938, to: -0.68 } },
          { name: "Chase Foster", min: 36, pts: 15, reb: 9, ast: 1, stl: 3, blk: 1, to: 4, tpm: 1, fgm: 3, fga: 8, ftm: 8, fta: 8, composite: 7.16, zScores: { pts: 1.13, reb: 2.077, ast: -0.202, stl: 2.352, blk: 0.873, tpm: 0.193, fgImpact: -0.451, ftImpact: 3.443, to: -2.251 } },
          { name: "Armani Mighty", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.18, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -1.075, to: 0.89 } },
          { name: "Jalil Bethea", min: 12, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909754",
      line: "Memphis Tigers 76 @ Baylor Bears 90 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Mem", name: "Memphis Tigers", score: 76,
        players: [
          { name: "Nemanja Popovic", min: 7, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: 0.111, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: 0, to: 0.105 } },
          { name: "Tylik Weeks", min: 27, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: 0.39, zScores: { pts: 0.402, reb: 1.009, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.809, ftImpact: 1.722, to: -1.466 } },
          { name: "Rihards Vavers", min: 30, pts: 10, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.55, zScores: { pts: 0.402, reb: -0.771, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.809, ftImpact: 0.861, to: -1.466 } },
          { name: "Luke Almodovar", min: 33, pts: 18, reb: 1, ast: 1, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 5.72, zScores: { pts: 1.566, reb: -0.771, ast: -0.202, stl: 1.334, blk: 0.873, tpm: 1.04, fgImpact: 1.778, ftImpact: 0, to: 0.105 } },
          { name: "Jayden Reid", min: 35, pts: 13, reb: 7, ast: 7, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 12, ftm: 5, fta: 5, composite: 4.42, zScores: { pts: 0.839, reb: 1.365, ast: 2.93, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: -1.078, ftImpact: 2.152, to: -3.036 } },
          { name: "William Whorton", min: 10, pts: 0, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -0.74, zScores: { pts: -1.053, reb: -0.415, ast: 0.32, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Corneilous Williams", min: 25, pts: 9, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 5, fta: 6, composite: 3.08, zScores: { pts: 0.257, reb: 0.653, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.892, ftImpact: 1.077, to: 0.89 } },
          { name: "Julius Thedford", min: 14, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.325, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.897, ftImpact: 0, to: 0.89 } },
          { name: "Josh Holloway", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Brandin Cummings", min: 10, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: 90,
        players: [
          { name: "Elijah Williams", min: 26, pts: 14, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 9, ftm: 1, fta: 3, composite: -0.54, zScores: { pts: 0.984, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 1.602, ftImpact: -1.72, to: -0.68 } },
          { name: "Juslin Bodo Bodo", min: 13, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -1.053, reb: 0.297, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Brett Decker Jr.", min: 17, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: 0.257, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 0.98, ftImpact: 0, to: 0.105 } },
          { name: "Dylan Mingo", min: 26, pts: 16, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 3.68, zScores: { pts: 1.275, reb: 1.009, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.529, ftImpact: 1.722, to: 0.105 } },
          { name: "Kayden Mingo", min: 35, pts: 18, reb: 6, ast: 9, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 13, ftm: 3, fta: 6, composite: 8.45, zScores: { pts: 1.566, reb: 1.009, ast: 3.974, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: 0.171, ftImpact: -1.934, to: 0.89 } },
          { name: "Evan Chatman", min: 21, pts: 2, reb: 6, ast: 3, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: -0.762, reb: 1.009, ast: 0.842, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: -0.68 } },
          { name: "Isaac Celiscar", min: 25, pts: 18, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.22, zScores: { pts: 1.566, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 1.244, ftImpact: 0.861, to: 0.105 } },
          { name: "Caden Powell", min: 26, pts: 8, reb: 4, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.111, reb: 0.297, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.068, ftImpact: 0, to: -0.68 } },
          { name: "Isaac Williams IV", min: 11, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -4.77, zScores: { pts: -0.325, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: -0.645, to: -0.68 } }
        ]
      }
    },
      {
      id: "401909700",
      line: "Dayton Flyers 81 @ Florida State Seminoles 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Dayt", name: "Dayton Flyers", score: 81,
        players: [
          { name: "Grant Randall", min: 31, pts: 18, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 2, fta: 2, composite: 4.68, zScores: { pts: 1.566, reb: -0.059, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.975, ftImpact: 0.861, to: 0.105 } },
          { name: "Amaël L'Etang", min: 31, pts: 14, reb: 6, ast: 4, stl: 0, blk: 4, to: 2, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 8.38, zScores: { pts: 0.984, reb: 1.009, ast: 1.364, stl: -0.702, blk: 4.838, tpm: 1.04, fgImpact: 0.529, ftImpact: 0, to: -0.68 } },
          { name: "Landen Joseph", min: 32, pts: 22, reb: 0, ast: 3, stl: 1, blk: 1, to: 3, tpm: 6, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 7.08, zScores: { pts: 2.149, reb: -1.127, ast: 0.842, stl: 0.316, blk: 0.873, tpm: 4.428, fgImpact: 1.063, ftImpact: 0, to: -1.466 } },
          { name: "Aiden Derkack", min: 36, pts: 11, reb: 7, ast: 1, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.31, zScores: { pts: 0.548, reb: 1.365, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: 0.861, to: -3.036 } },
          { name: "Zaide Lowery", min: 29, pts: 6, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.18, reb: -0.059, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.181, ftImpact: 0, to: 0.105 } },
          { name: "Jaiun Simon", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Jalen Haynes", min: 15, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 4, composite: -4.41, zScores: { pts: -0.762, reb: -0.771, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -1.789, ftImpact: -1.29, to: 0.89 } },
          { name: "Tristian Ford", min: 18, pts: 8, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: 0.111, reb: -0.059, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.809, ftImpact: 0, to: 0.105 } },
          { name: "Travis Perry", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 95,
        players: [
          { name: "Alex Steen", min: 18, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 2, composite: -0.32, zScores: { pts: 0.111, reb: 0.297, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.784, ftImpact: -2.15, to: 0.105 } },
          { name: "Sebastian Rancik", min: 34, pts: 18, reb: 9, ast: 8, stl: 0, blk: 1, to: 6, tpm: 4, fgm: 7, fga: 12, ftm: 0, fta: 0, composite: 7.51, zScores: { pts: 1.566, reb: 2.077, ast: 3.452, stl: -0.702, blk: 0.873, tpm: 2.734, fgImpact: 1.333, ftImpact: 0, to: -3.822 } },
          { name: "Kam Taylor", min: 30, pts: 17, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 13, ftm: 2, fta: 4, composite: 0.68, zScores: { pts: 1.421, reb: -0.415, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.975, ftImpact: -1.29, to: 0.105 } },
          { name: "Brandon Bass Jr.", min: 16, pts: 8, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.13, zScores: { pts: 0.111, reb: -0.415, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.622, ftImpact: 0, to: 0.105 } },
          { name: "Anthony Robinson II", min: 9, pts: 5, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -0.24, zScores: { pts: -0.325, reb: -1.127, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: 0.861, to: 0.105 } },
          { name: "Cooper Schwieger", min: 11, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.93, zScores: { pts: -0.471, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0.861, to: 0.89 } },
          { name: "Marcis Ponder", min: 22, pts: 10, reb: 14, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 4, fta: 7, composite: 2.51, zScores: { pts: 0.402, reb: 3.857, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.451, ftImpact: -1.504, to: 0.89 } },
          { name: "Elisee Assui", min: 29, pts: 14, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 5, composite: 3.04, zScores: { pts: 0.984, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: 2.152, to: 0.105 } },
          { name: "Martay Barnes", min: 25, pts: 11, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 1, fta: 2, composite: 4.32, zScores: { pts: 0.548, reb: -0.059, ast: 1.364, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: -0.721, ftImpact: -0.645, to: 0.89 } },
          { name: "Jasen Lopez", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401909538",
      line: "Providence Friars 71 @ Rhode Island Rams 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Prov", name: "Providence Friars", score: 71,
        players: [
          { name: "Jacob Bannarbie", min: 24, pts: 7, reb: 7, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 6, composite: -2.69, zScores: { pts: -0.034, reb: 1.365, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: -1.934, to: -1.466 } },
          { name: "Arrinten Page", min: 34, pts: 30, reb: 8, ast: 1, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 8, fga: 17, ftm: 10, fta: 12, composite: 10.58, zScores: { pts: 3.313, reb: 1.721, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 2.734, fgImpact: 0.347, ftImpact: 2.154, to: -0.68 } },
          { name: "Malik Mack", min: 39, pts: 9, reb: 1, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 10, ftm: 3, fta: 4, composite: 0.26, zScores: { pts: 0.257, reb: -0.771, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.167, ftImpact: 0.216, to: 0.105 } },
          { name: "Ryan Mela", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Miles Byrd", min: 35, pts: 7, reb: 7, ast: 0, stl: 3, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 4.11, zScores: { pts: -0.034, reb: 1.365, ast: -0.724, stl: 2.352, blk: 0.873, tpm: 0.193, fgImpact: -0.809, ftImpact: 0, to: 0.89 } },
          { name: "Leonardo Marangon", min: 16, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.325, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.897, ftImpact: 0, to: 0.89 } },
          { name: "Elijah Saunders", min: 13, pts: 4, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -1.16, zScores: { pts: -0.471, reb: -0.771, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.985, ftImpact: 0.861, to: 0.89 } },
          { name: "Samson Aletan", min: 9, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.61, zScores: { pts: -0.908, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -0.645, to: 0.89 } },
          { name: "Ryan Sabol", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Devin Vanterpool", min: 18, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.17, zScores: { pts: 0.111, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.622, ftImpact: -0.645, to: -0.68 } },
          { name: "Gavin Hightower", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "URI", name: "Rhode Island Rams", score: 75,
        players: [
          { name: "Nedas Raupelis", min: 22, pts: 0, reb: 2, ast: 0, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: 0.316, blk: 3.516, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: -0.68 } },
          { name: "Matas Deniusas", min: 26, pts: 15, reb: 7, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 5, ftm: 6, fta: 6, composite: 6.74, zScores: { pts: 1.13, reb: 1.365, ast: 0.32, stl: 0.316, blk: 0.873, tpm: 0.193, fgImpact: 1.426, ftImpact: 2.582, to: -1.466 } },
          { name: "Jonah Hinton", min: 35, pts: 9, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 4, composite: -0.13, zScores: { pts: 0.257, reb: 0.297, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 1.04, fgImpact: -0.809, ftImpact: -2.795, to: 0.89 } },
          { name: "Jason Fontenet II", min: 35, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 0.41, zScores: { pts: -0.034, reb: 0.653, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.539, ftImpact: 0.861, to: 0.105 } },
          { name: "Dylan Williamson", min: 33, pts: 27, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 11, fga: 18, ftm: 0, fta: 0, composite: 8.83, zScores: { pts: 2.876, reb: -0.059, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 3.581, fgImpact: 2.401, ftImpact: 0, to: -0.68 } },
          { name: "Javon Perry", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 6, fta: 8, composite: 3.25, zScores: { pts: 0.111, reb: 0.297, ast: -0.724, stl: -0.702, blk: 3.516, tpm: -0.654, fgImpact: 0.088, ftImpact: 0.432, to: 0.89 } },
          { name: "Mouhamed Sow", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -3.43, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 0.861, to: 0.105 } },
          { name: "Jalen Harper", min: 10, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.75, zScores: { pts: -0.908, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -0.645, to: 0.105 } },
          { name: "Jaen Chatman", min: 7, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401906809",
      line: "Arizona State Sun Devils 59 @ Oklahoma Sooners 54 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 59,
        players: [
          { name: "Paulius Murauskas", min: 40, pts: 24, reb: 14, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 9, fga: 20, ftm: 6, fta: 9, composite: 6.72, zScores: { pts: 2.44, reb: 3.857, ast: 1.364, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.078, ftImpact: -0.643, to: 0.105 } },
          { name: "Ben Defty", min: 26, pts: 6, reb: 5, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.33, zScores: { pts: -0.18, reb: 0.653, ast: -0.724, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: 0.622, ftImpact: 0, to: 0.105 } },
          { name: "Joel Foxwell", min: 40, pts: 9, reb: 6, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 13, ftm: 1, fta: 2, composite: 1.28, zScores: { pts: 0.257, reb: 1.009, ast: 1.886, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -2.24, ftImpact: -0.645, to: 0.105 } },
          { name: "Dillan Shaw", min: 38, pts: 10, reb: 8, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 13, ftm: 0, fta: 0, composite: 0.98, zScores: { pts: 0.402, reb: 1.721, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -1.436, ftImpact: 0, to: 0.105 } },
          { name: "Emmanuel Innocenti", min: 30, pts: 0, reb: 5, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: -1.053, reb: 0.653, ast: 0.842, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.105 } },
          { name: "Jonathan Griman", min: 14, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.176, ftImpact: 0, to: 0.105 } },
          { name: "JRob Croy", min: 10, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0, zScores: { pts: -0.18, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.892, ftImpact: 0, to: 0.89 } },
          { name: "Bryce Ford", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 54,
        players: [
          { name: "Kai Rogers", min: 32, pts: 8, reb: 7, ast: 0, stl: 0, blk: 5, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 1, composite: 6.8, zScores: { pts: 0.111, reb: 1.365, ast: -0.724, stl: -0.702, blk: 6.16, tpm: -0.654, fgImpact: 1.426, ftImpact: -1.075, to: 0.89 } },
          { name: "Derrion Reid", min: 24, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -2.63, zScores: { pts: -0.325, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.176, ftImpact: 0.43, to: -0.68 } },
          { name: "Xzayvier Brown", min: 26, pts: 12, reb: 6, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 14, ftm: 3, fta: 5, composite: -2.79, zScores: { pts: 0.693, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.794, ftImpact: -0.859, to: -0.68 } },
          { name: "Pop Isaacs", min: 22, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -0.616, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.985, ftImpact: 0, to: -0.68 } },
          { name: "B.J. Edwards", min: 34, pts: 17, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 12, ftm: 3, fta: 3, composite: 6.24, zScores: { pts: 1.421, reb: 0.653, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 0.529, ftImpact: 1.291, to: 0.105 } },
          { name: "Gage Mayfield", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Khani Rooths", min: 19, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.762, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: 0, to: 0.89 } },
          { name: "Yaak Yaak", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Dayton Forsythe", min: 23, pts: 6, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -2.3, zScores: { pts: -0.18, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: -0.214, to: 0.89 } },
          { name: "Quincy Wadley", min: 12, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -5.11, zScores: { pts: -0.908, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: -0.645, to: 0.105 } }
        ]
      }
    },
      {
      id: "401911265",
      line: "Florida Atlantic Owls 72 @ St. Bonaventure Bonnies 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 72,
        players: [
          { name: "Josh Harris", min: 29, pts: 10, reb: 10, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 1.49, zScores: { pts: 0.402, reb: 2.433, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.167, ftImpact: 1.722, to: 0.105 } },
          { name: "Tacko Ifaola", min: 20, pts: 4, reb: 7, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: -0.471, reb: 1.365, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.105 } },
          { name: "Felipe Quinones", min: 32, pts: 7, reb: 8, ast: 3, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -1.91, zScores: { pts: -0.034, reb: 1.721, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.093, ftImpact: -2.15, to: -2.251 } },
          { name: "Jelani Hamilton", min: 38, pts: 22, reb: 2, ast: 3, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 6, fga: 17, ftm: 8, fta: 8, composite: 5.45, zScores: { pts: 2.149, reb: -0.415, ast: 0.842, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: -1.26, ftImpact: 3.443, to: -2.251 } },
          { name: "Kanaan Carlyle", min: 32, pts: 10, reb: 3, ast: 2, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 9, ftm: 7, fta: 8, composite: -0.99, zScores: { pts: 0.402, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -2.416, ftImpact: 1.938, to: -2.251 } },
          { name: "David Musis", min: 13, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.325, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: 0.105 } },
          { name: "Mason Porter-Brown", min: 19, pts: 14, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 1.85, zScores: { pts: 0.984, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.799, ftImpact: 0.861, to: 0.105 } },
          { name: "Kieran Mullen", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.91, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Milhan Charles", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 77,
        players: [
          { name: "Benjamin Bill", min: 22, pts: 8, reb: 6, ast: 3, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: 0.61, zScores: { pts: 0.111, reb: 1.009, ast: 0.842, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: -0.451, ftImpact: -1.29, to: -1.466 } },
          { name: "Zach Philipkoski", min: 36, pts: 23, reb: 6, ast: 5, stl: 3, blk: 0, to: 4, tpm: 3, fgm: 9, fga: 15, ftm: 2, fta: 4, composite: 7.31, zScores: { pts: 2.294, reb: 1.009, ast: 1.886, stl: 2.352, blk: -0.448, tpm: 1.887, fgImpact: 1.867, ftImpact: -1.29, to: -2.251 } },
          { name: "Ilia Ermakov", min: 24, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: 0.5, zScores: { pts: -0.18, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 1.722, to: 0.105 } },
          { name: "Taj Au-Duke", min: 33, pts: 13, reb: 5, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 13, ftm: 2, fta: 7, composite: -3.93, zScores: { pts: 0.839, reb: 0.653, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.632, ftImpact: -4.515, to: -0.68 } },
          { name: "Ari Fulton", min: 25, pts: 8, reb: 2, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 3, composite: 2.04, zScores: { pts: 0.111, reb: -0.415, ast: -0.202, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: 0.98, ftImpact: -1.72, to: 0.89 } },
          { name: "Cameron Blankenberg", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Joe Grahovac", min: 7, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -1.63, zScores: { pts: -0.18, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.181, ftImpact: -1.075, to: 0.89 } },
          { name: "Ryan Kalambay", min: 19, pts: 4, reb: 4, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 3, composite: 0.76, zScores: { pts: -0.471, reb: 0.297, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0.446, ftImpact: -0.214, to: 0.89 } },
          { name: "Mason Blackwood", min: 24, pts: 7, reb: 4, ast: 1, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 4, composite: 1.34, zScores: { pts: -0.034, reb: 0.297, ast: -0.202, stl: 1.334, blk: 2.195, tpm: 0.193, fgImpact: -1.255, ftImpact: -1.29, to: 0.105 } },
          { name: "Ryan Heath", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Akbar Waheed III", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401921805",
      line: "App State Mountaineers 65 @ Kentucky Wildcats 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "APP", name: "App State Mountaineers", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 76,
        players: [
          { name: "Ousmane N'Diaye", min: 17, pts: 9, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.51, zScores: { pts: 0.257, reb: 0.653, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: 1.068, ftImpact: 0, to: 0.89 } },
          { name: "Milan Momcilovic", min: 32, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: 0.111, reb: -0.415, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.809, ftImpact: 0, to: 0.105 } },
          { name: "Malachi Moreno", min: 38, pts: 19, reb: 10, ast: 4, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 5, fta: 8, composite: 8.44, zScores: { pts: 1.712, reb: 2.433, ast: 1.364, stl: 2.352, blk: 0.873, tpm: -0.654, fgImpact: 1.333, ftImpact: -1.074, to: 0.105 } },
          { name: "Alex Wilkins", min: 21, pts: 13, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: -0.97, zScores: { pts: 0.839, reb: -0.415, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.275, ftImpact: -0.645, to: -0.68 } },
          { name: "Zoom Diallo", min: 33, pts: 11, reb: 5, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 7, fta: 8, composite: 5.11, zScores: { pts: 0.548, reb: 0.653, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 1.938, to: 0.89 } },
          { name: "Braydon Hawthorne", min: 12, pts: 3, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: 2.195, tpm: 0.193, fgImpact: 0.446, ftImpact: 0, to: 0.105 } },
          { name: "Justin McBride", min: 6, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -6.25, zScores: { pts: -0.908, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -0.645, to: -0.68 } },
          { name: "Franck Kepnang", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Mason Williams", min: 18, pts: 3, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: -0.616, reb: 0.653, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.105 } },
          { name: "Kam Williams", min: 21, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: 0.257, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.353, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929278",
      line: "La Salle Explorers 74 @ Drexel Dragons 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 74,
        players: [
          { name: "Noah Collier", min: 26, pts: 5, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 1, fta: 3, composite: -3.05, zScores: { pts: -0.325, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.897, ftImpact: -1.72, to: 0.89 } },
          { name: "Jaden Johnson", min: 22, pts: 5, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: -0.325, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: 0.89 } },
          { name: "Kam Burton", min: 25, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: 0.111, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.451, ftImpact: 0, to: 0.89 } },
          { name: "Rob Dockery", min: 29, pts: 21, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 10, fta: 12, composite: 6.21, zScores: { pts: 2.003, reb: -0.059, ast: 0.842, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: 0.799, ftImpact: 2.154, to: 0.105 } },
          { name: "Trey Moss", min: 6, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.29, zScores: { pts: -0.471, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0.861, to: 0.89 } },
          { name: "Max Lipacis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Bowyn Beatty", min: 14, pts: 2, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -0.45, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.446, ftImpact: -1.075, to: 0.89 } },
          { name: "Vice Zanki", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.88, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Anthony Finkley", min: 22, pts: 8, reb: 8, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: 1.38, zScores: { pts: 0.111, reb: 1.721, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.264, ftImpact: -1.72, to: 0.105 } },
          { name: "RJ Smith", min: 20, pts: 4, reb: 2, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -1.05, zScores: { pts: -0.471, reb: -0.415, ast: 1.886, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.343, ftImpact: -0.645, to: 0.89 } },
          { name: "Devin Booker", min: 30, pts: 14, reb: 4, ast: 0, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 12, ftm: 3, fta: 3, composite: 4.86, zScores: { pts: 0.984, reb: 0.297, ast: -0.724, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: -0.275, ftImpact: 1.291, to: 0.89 } }
        ]
      },
      home: {
        abbr: "DREX", name: "Drexel Dragons", score: 64,
        players: [

        ]
      }
    },
      {
      id: "401927370",
      line: "Western Kentucky Hilltoppers 65 @ Evansville Purple Aces 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WKU", name: "Western Kentucky Hilltoppers", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 79,
        players: [
          { name: "Gustav Winther", min: 23, pts: 11, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 3.5, zScores: { pts: 0.548, reb: 0.653, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 1.426, ftImpact: 0.216, to: 0.105 } },
          { name: "Aaron Gutman", min: 34, pts: 1, reb: 6, ast: 2, stl: 1, blk: 3, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 5, composite: -1.74, zScores: { pts: -0.908, reb: 1.009, ast: 0.32, stl: 0.316, blk: 3.516, tpm: -0.654, fgImpact: 0, ftImpact: -3.87, to: -1.466 } },
          { name: "Bryce Quinet", min: 35, pts: 20, reb: 1, ast: 3, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 5, fga: 10, ftm: 7, fta: 10, composite: 1.66, zScores: { pts: 1.858, reb: -0.771, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.441, ftImpact: -0.213, to: -2.251 } },
          { name: "Max Langenfeld", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Makuei Riek", min: 40, pts: 19, reb: 2, ast: 2, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 4.51, zScores: { pts: 1.712, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.887, ftImpact: 1.722, to: -1.466 } },
          { name: "James Dyson-Merwe", min: 21, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -0.83, zScores: { pts: 0.111, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.98, ftImpact: -0.645, to: 0.105 } },
          { name: "Caden Symons", min: 34, pts: 16, reb: 14, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 6, fta: 7, composite: 6.99, zScores: { pts: 1.275, reb: 3.857, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.721, ftImpact: 1.507, to: -0.68 } },
          { name: "Luke Ellspermann", min: 9, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.176, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401920908",
      line: "Yale Bulldogs 58 @ Delaware Blue Hens 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Yale", name: "Yale Bulldogs", score: 58,
        players: [
          { name: "Daniel Ogunyemi", min: 24, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 1, fta: 3, composite: -2.72, zScores: { pts: 0.257, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.005, ftImpact: -1.72, to: 0.105 } },
          { name: "Jack Sullivan", min: 23, pts: 3, reb: 8, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.35, zScores: { pts: -0.616, reb: 1.721, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: -0.645, to: 0.105 } },
          { name: "Riley Fox", min: 28, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: 0.548, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -1.078, ftImpact: 0, to: -0.68 } },
          { name: "Jordan Brathwaite", min: 29, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 4, composite: -2.89, zScores: { pts: 0.402, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -1.524, ftImpact: -1.29, to: 0.105 } },
          { name: "Trevor Mullin", min: 32, pts: 16, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 12, ftm: 3, fta: 4, composite: 3.75, zScores: { pts: 1.275, reb: -0.059, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.529, ftImpact: 0.216, to: 0.89 } },
          { name: "Connor May", min: 22, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.03, zScores: { pts: -0.762, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0.861, to: 0.105 } },
          { name: "Brady Wooley", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Chris Bolte", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Tim Winkler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jonas Oware", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jack Louridas", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Alvin Loving", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Courtney Wallace", min: 25, pts: 5, reb: 5, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 1, fta: 2, composite: -1.08, zScores: { pts: -0.325, reb: 0.653, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.97, ftImpact: -0.645, to: 0.105 } },
          { name: "Jeannot Basima", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "DEL", name: "Delaware Blue Hens", score: 76,
        players: [

        ]
      }
    },
      {
      id: "401920777",
      line: "Cornell Big Red 74 @ Colgate Raiders 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Corn", name: "Cornell Big Red", score: 74,
        players: [
          { name: "Quinn Gibson", min: 19, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -0.18, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.264, ftImpact: 0, to: 0.105 } },
          { name: "Kaspar Sepp", min: 29, pts: 23, reb: 7, ast: 9, stl: 0, blk: 1, to: 4, tpm: 2, fgm: 10, fga: 12, ftm: 1, fta: 1, composite: 10.77, zScores: { pts: 2.294, reb: 1.365, ast: 3.974, stl: -0.702, blk: 0.873, tpm: 1.04, fgImpact: 3.743, ftImpact: 0.43, to: -2.251 } },
          { name: "Anthony Nimani", min: 26, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.01, zScores: { pts: -0.034, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.622, ftImpact: 0, to: -0.68 } },
          { name: "Mateen Rafiq", min: 25, pts: 11, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.66, zScores: { pts: 0.548, reb: 1.009, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.71, ftImpact: 0, to: -0.68 } },
          { name: "Jacob Beccles", min: 26, pts: 9, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.29, zScores: { pts: 0.257, reb: -0.771, ast: 0.842, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.71, ftImpact: -0.645, to: 0.105 } },
          { name: "Mikehi Williams", min: 24, pts: 4, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -1.255, ftImpact: 0, to: 0.89 } },
          { name: "Gioacchino Panzini", min: 9, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.93, zScores: { pts: -0.616, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Ian Imegwu", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -5.68, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: 0, to: 0.105 } },
          { name: "Luke Kennevan", min: 5, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.41, zScores: { pts: -0.325, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0.43, to: 0.89 } },
          { name: "Sage Mateo", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -3.6, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0.216, to: 0.105 } },
          { name: "JJ Sanchez", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Ryan Burbach", min: 15, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "COLG", name: "Colgate Raiders", score: 82,
        players: [

        ]
      }
    },
      {
      id: "401919811",
      line: "Long Island University Sharks 57 @ George Washington Revolutionaries 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIU", name: "Long Island University Sharks", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 88,
        players: [
          { name: "Lovro Urbiha", min: 25, pts: 12, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.8, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.71, ftImpact: 0.861, to: 0.89 } },
          { name: "Dylan James", min: 27, pts: 12, reb: 6, ast: 2, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: 3.43, zScores: { pts: 0.693, reb: 1.009, ast: 0.32, stl: -0.702, blk: 3.516, tpm: -0.654, fgImpact: 0.353, ftImpact: -0.429, to: -0.68 } },
          { name: "Omari Witherspoon", min: 19, pts: 10, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.35, zScores: { pts: 0.402, reb: -0.415, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.068, ftImpact: 0.861, to: 0.105 } },
          { name: "Felix Kossaras", min: 23, pts: 13, reb: 3, ast: 0, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.3, zScores: { pts: 0.839, reb: -0.059, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: 1.156, ftImpact: 0, to: -0.68 } },
          { name: "Jean Aranguren", min: 29, pts: 18, reb: 6, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 4, fta: 6, composite: 6.79, zScores: { pts: 1.566, reb: 1.009, ast: 1.364, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 1.244, ftImpact: -0.429, to: 0.105 } },
          { name: "Deng Manyang", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Jayvon Rampersant", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Ryder Frost", min: 20, pts: 8, reb: 4, ast: 2, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 5.96, zScores: { pts: 0.111, reb: 0.297, ast: 0.32, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: 0.534, ftImpact: 0.861, to: 0.89 } },
          { name: "Malachi Arrington", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Promis N'Landu", min: 18, pts: 2, reb: 0, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.762, reb: -1.127, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.701, ftImpact: 0, to: 0.105 } },
          { name: "Jalen Rougier-Roane", min: 9, pts: 8, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 2.52, zScores: { pts: 0.111, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.892, ftImpact: 0.861, to: 0.89 } },
          { name: "Andrew Phillips", min: 16, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.21, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Terrance Arceneaux", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.627, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401919739",
      line: "Illinois State Redbirds 54 @ Chicago State Cougars 63 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 54,
        players: [
          { name: "Noah Cleveland", min: 27, pts: 9, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: -1.11, zScores: { pts: 0.257, reb: 0.653, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 1.068, ftImpact: -1.72, to: -0.68 } },
          { name: "Chase Walker", min: 19, pts: 8, reb: 8, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 4, composite: 2.51, zScores: { pts: 0.111, reb: 1.721, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 1.722, to: -1.466 } },
          { name: "Mason Klabo", min: 29, pts: 11, reb: 6, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 6, fta: 7, composite: 2.31, zScores: { pts: 0.548, reb: 1.009, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 0.193, fgImpact: -1.255, ftImpact: 1.507, to: -0.68 } },
          { name: "Johnny Kinziger", min: 40, pts: 6, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -0.18, reb: 1.009, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -1.612, ftImpact: 0, to: -0.68 } },
          { name: "Malik Messina-Moore", min: 37, pts: 9, reb: 7, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 10, ftm: 4, fta: 6, composite: -2.88, zScores: { pts: 0.257, reb: 1.365, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.97, ftImpact: -0.429, to: -1.466 } },
          { name: "Nick Allen", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.03, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.68 } },
          { name: "Louie Semona III", min: 22, pts: 8, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 14, ftm: 1, fta: 1, composite: -0.84, zScores: { pts: 0.111, reb: -0.059, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -2.597, ftImpact: 0.43, to: 0.89 } },
          { name: "Zaxton King", min: 13, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.105 } },
          { name: "Deng Garang", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "CHST", name: "Chicago State Cougars", score: 63,
        players: [

        ]
      }
    },
      {
      id: "401919051",
      line: "TCU Horned Frogs 76 @ Notre Dame Fighting Irish 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 76,
        players: [
          { name: "Ryan Hunt", min: 13, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.35, zScores: { pts: -0.471, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.105 } },
          { name: "Xavier Edmonds", min: 16, pts: 17, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 12, ftm: 3, fta: 4, composite: 1.91, zScores: { pts: 1.421, reb: 1.365, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.333, ftImpact: 0.216, to: 0.105 } },
          { name: "Tanner Toolson", min: 25, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.985, ftImpact: 0, to: -1.466 } },
          { name: "Brock Harding", min: 35, pts: 10, reb: 4, ast: 8, stl: 5, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 7.67, zScores: { pts: 0.402, reb: 0.297, ast: 3.452, stl: 4.389, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: -0.645, to: -0.68 } },
          { name: "Micah Robinson", min: 34, pts: 8, reb: 5, ast: 4, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 1, fga: 4, ftm: 5, fta: 7, composite: -1.47, zScores: { pts: 0.111, reb: 0.653, ast: 1.364, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: 0.002, to: -3.036 } },
          { name: "DJ Thomas", min: 28, pts: 10, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 4, fta: 4, composite: 2.37, zScores: { pts: 0.402, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.809, ftImpact: 1.722, to: 0.89 } },
          { name: "Robbie Avila", min: 22, pts: 18, reb: 4, ast: 4, stl: 1, blk: 1, to: 2, tpm: 5, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 8.99, zScores: { pts: 1.566, reb: 0.297, ast: 1.364, stl: 0.316, blk: 0.873, tpm: 3.581, fgImpact: 1.244, ftImpact: 0.43, to: -0.68 } },
          { name: "Trent Lincoln", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Gavin Sykes", min: 22, pts: 7, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.58, zScores: { pts: -0.034, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.181, ftImpact: -0.645, to: 0.89 } }
        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 73,
        players: [
          { name: "Brady Koehler", min: 32, pts: 15, reb: 6, ast: 4, stl: 1, blk: 3, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 10.21, zScores: { pts: 1.13, reb: 1.009, ast: 1.364, stl: 0.316, blk: 3.516, tpm: 1.04, fgImpact: 0.441, ftImpact: 1.291, to: 0.105 } },
          { name: "Logan Duncomb", min: 28, pts: 6, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.3, zScores: { pts: -0.18, reb: -0.415, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0.98, ftImpact: 0, to: 0.105 } },
          { name: "Ethan Roberts", min: 17, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.82, zScores: { pts: -0.18, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -1.255, ftImpact: 0, to: 0.105 } },
          { name: "Braeden Smith", min: 37, pts: 7, reb: 6, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -0.49, zScores: { pts: -0.034, reb: 1.009, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.451, ftImpact: -0.645, to: -1.466 } },
          { name: "Braeden Shrewsberry", min: 36, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 16, ftm: 0, fta: 0, composite: 1.71, zScores: { pts: 1.421, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.098, ftImpact: 0, to: 0.105 } },
          { name: "Bryce Ruglass Dortch", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Yoro Diallo", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.74, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0.861, to: 0.105 } },
          { name: "Gan-Erdene Solongo", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jonathan Sanderson", min: 17, pts: 14, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.71, zScores: { pts: 0.984, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 0.799, ftImpact: 0, to: -0.68 } },
          { name: "Logan Imes", min: 17, pts: 4, reb: 2, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.181, ftImpact: 0, to: -0.68 } }
        ]
      }
    },
      {
      id: "401918981",
      line: "Radford Highlanders 79 @ East Carolina Pirates 85 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "RAD", name: "Radford Highlanders", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "ECU", name: "East Carolina Pirates", score: 85,
        players: [
          { name: "Kaseem Watson", min: 37, pts: 10, reb: 6, ast: 0, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 5, fta: 8, composite: 0.86, zScores: { pts: 0.402, reb: 1.009, ast: -0.724, stl: -0.702, blk: 2.195, tpm: 0.193, fgImpact: -0.539, ftImpact: -1.074, to: 0.105 } },
          { name: "Kaden Cooper", min: 15, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.89 } },
          { name: "Maxim Klitschko", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.37, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: -0.645, to: 0.105 } },
          { name: "Cian Medley", min: 41, pts: 15, reb: 3, ast: 10, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 7.94, zScores: { pts: 1.13, reb: -0.059, ast: 4.496, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.441, ftImpact: 0.861, to: -0.68 } },
          { name: "Brycen Blaine", min: 36, pts: 23, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 5, fgm: 8, fga: 16, ftm: 2, fta: 2, composite: 8.29, zScores: { pts: 2.294, reb: 0.297, ast: 1.364, stl: 0.316, blk: -0.448, tpm: 3.581, fgImpact: 0.705, ftImpact: 0.861, to: -0.68 } },
          { name: "Jordyn Buchanan", min: 15, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -3.22, zScores: { pts: -0.616, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.446, ftImpact: -2.15, to: 0.89 } },
          { name: "Jayshayne Woodard", min: 13, pts: 0, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -1.053, reb: 1.365, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.105 } },
          { name: "Matthew Hinton", min: 7, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: -2.43, zScores: { pts: -0.325, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0.216, to: 0.89 } },
          { name: "Eli DeLaurier", min: 20, pts: 6, reb: 6, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.62, zScores: { pts: -0.18, reb: 1.009, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0.861, to: 0.89 } },
          { name: "Trevor Best", min: 30, pts: 17, reb: 6, ast: 1, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 12, ftm: 6, fta: 7, composite: 2.29, zScores: { pts: 1.421, reb: 1.009, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.275, ftImpact: 1.507, to: -2.251 } }
        ]
      }
    },
      {
      id: "401911244",
      line: "Richmond Spiders 59 @ Old Dominion Monarchs 66 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Rich", name: "Richmond Spiders", score: 59,
        players: [
          { name: "Andrew Ball", min: 13, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.79, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0.43, to: 0.89 } },
          { name: "Jamie Kaiser Jr.", min: 32, pts: 10, reb: 5, ast: 2, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.79, zScores: { pts: 0.402, reb: 0.653, ast: 0.32, stl: 3.37, blk: -0.448, tpm: 1.04, fgImpact: 0.353, ftImpact: 0, to: 0.105 } },
          { name: "Amon Dorries", min: 31, pts: 14, reb: 0, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 6, fga: 11, ftm: 2, fta: 4, composite: 0.98, zScores: { pts: 0.984, reb: -1.127, ast: -0.202, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.887, ftImpact: -1.29, to: 0.89 } },
          { name: "Aiden Argabright", min: 28, pts: 11, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: 0.94, zScores: { pts: 0.548, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.71, ftImpact: 0.43, to: -0.68 } },
          { name: "Derin Saran", min: 35, pts: 4, reb: 3, ast: 6, stl: 5, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 4.8, zScores: { pts: -0.471, reb: -0.059, ast: 2.408, stl: 4.389, blk: -0.448, tpm: -0.654, fgImpact: -1.255, ftImpact: 0, to: 0.89 } },
          { name: "Chad Cook", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Sam Simmons Jr.", min: 17, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.85, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0.43, to: 0.89 } },
          { name: "Collin Tanner", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Dominick Stewart", min: 32, pts: 14, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 14, ftm: 3, fta: 3, composite: 1.14, zScores: { pts: 0.984, reb: -1.127, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.99, ftImpact: 1.291, to: 0.105 } }
        ]
      },
      home: {
        abbr: "ODU", name: "Old Dominion Monarchs", score: 66,
        players: [

        ]
      }
    },
      {
      id: "401909529",
      line: "Wisconsin Badgers 52 @ Marquette Golden Eagles 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 52,
        players: [
          { name: "Austin Rapp", min: 23, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -4.24, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.985, ftImpact: -1.075, to: 0.89 } },
          { name: "Nolan Winter", min: 26, pts: 10, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 6, fta: 6, composite: 2.65, zScores: { pts: 0.402, reb: 1.009, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -1.255, ftImpact: 2.582, to: 0.105 } },
          { name: "Owen Foxwell", min: 27, pts: 8, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: -1.62, zScores: { pts: 0.111, reb: -0.771, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.167, ftImpact: 0.861, to: -0.68 } },
          { name: "Braeden Carrington", min: 28, pts: 6, reb: 4, ast: 1, stl: 1, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 2.32, zScores: { pts: -0.18, reb: 0.297, ast: -0.202, stl: 0.316, blk: 2.195, tpm: 1.04, fgImpact: -1.255, ftImpact: 0, to: 0.105 } },
          { name: "Eian Elmer", min: 17, pts: 0, reb: 1, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.6, zScores: { pts: -1.053, reb: -0.771, ast: 0.32, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.105 } },
          { name: "Victory Onuetu", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -0.68 } },
          { name: "Will Garlock", min: 23, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: -1.75, zScores: { pts: 0.111, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.622, ftImpact: 0.861, to: -1.466 } },
          { name: "Hayden Jones", min: 25, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 3, fta: 8, composite: -3.41, zScores: { pts: 0.111, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.176, ftImpact: -4.085, to: 0.89 } },
          { name: "Trey Autry", min: 14, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.05, zScores: { pts: -0.471, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -1.343, ftImpact: -0.645, to: -0.68 } },
          { name: "Zach Kinziger", min: 12, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.325, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: -0.68 } }
        ]
      },
      home: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 85,
        players: [
          { name: "Sananda Fru", min: 25, pts: 11, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 0.548, reb: 0.653, ast: 0.32, stl: 0.316, blk: 0.873, tpm: 0.193, fgImpact: 1.156, ftImpact: 0, to: -0.68 } },
          { name: "Royce Parham", min: 32, pts: 14, reb: 9, ast: 2, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 1, fta: 2, composite: 5.11, zScores: { pts: 0.984, reb: 2.077, ast: 0.32, stl: 0.316, blk: 0.873, tpm: 0.193, fgImpact: 0.887, ftImpact: -0.645, to: 0.105 } },
          { name: "Damarius Owens", min: 19, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: -0.325, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.534, ftImpact: 0, to: 0.89 } },
          { name: "Adrien Stevens", min: 32, pts: 14, reb: 6, ast: 7, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 8.79, zScores: { pts: 0.984, reb: 1.009, ast: 2.93, stl: 1.334, blk: -0.448, tpm: 2.734, fgImpact: -0.721, ftImpact: 0.861, to: 0.105 } },
          { name: "Nigel James Jr.", min: 28, pts: 16, reb: 2, ast: 6, stl: 1, blk: 0, to: 7, tpm: 3, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 1.79, zScores: { pts: 1.275, reb: -0.415, ast: 2.408, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 1.156, ftImpact: 0.216, to: -4.607 } },
          { name: "Joshua Clark", min: 16, pts: 2, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Caedin Hamilton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Michael Phillips II", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Nolan Minessale", min: 20, pts: 11, reb: 3, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 3.25, zScores: { pts: 0.548, reb: -0.059, ast: 0.32, stl: -0.702, blk: 0.873, tpm: 1.887, fgImpact: 1.068, ftImpact: 0, to: -0.68 } },
          { name: "Colin Porter", min: 15, pts: 12, reb: 0, ast: 5, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 6.25, zScores: { pts: 0.693, reb: -1.127, ast: 1.886, stl: 1.334, blk: -0.448, tpm: 2.734, fgImpact: 1.068, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401924899",
      line: "New Mexico State Aggies 64 @ New Mexico Lobos 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NMSU", name: "New Mexico State Aggies", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: 72,
        players: [
          { name: "Federico Grani", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Tunde Vahlberg Fasasi", min: 35, pts: 14, reb: 4, ast: 1, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 8, fta: 8, composite: 6.98, zScores: { pts: 0.984, reb: 0.297, ast: -0.202, stl: -0.702, blk: 2.195, tpm: 1.04, fgImpact: -0.181, ftImpact: 3.443, to: 0.105 } },
          { name: "Hudson Mayes", min: 33, pts: 12, reb: 11, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 6, fta: 10, composite: 3.35, zScores: { pts: 0.693, reb: 2.789, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0.622, ftImpact: -1.718, to: 0.105 } },
          { name: "Uriah Tenette", min: 28, pts: 8, reb: 4, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 6, fta: 8, composite: -1.83, zScores: { pts: 0.111, reb: 0.297, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -2.058, ftImpact: 0.432, to: -1.466 } },
          { name: "Jake Hall", min: 30, pts: 15, reb: 8, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 7, fga: 16, ftm: 0, fta: 0, composite: 0.65, zScores: { pts: 1.13, reb: 1.721, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.098, ftImpact: 0, to: -1.466 } },
          { name: "Fynn Lastring", min: 27, pts: 8, reb: 5, ast: 1, stl: 0, blk: 3, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 4.43, zScores: { pts: 0.111, reb: 0.653, ast: -0.202, stl: -0.702, blk: 3.516, tpm: 1.04, fgImpact: -0.093, ftImpact: 0, to: 0.105 } },
          { name: "Rytis Petraitis", min: 13, pts: 1, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.36, zScores: { pts: -0.908, reb: 0.297, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: -0.645, to: 0.105 } },
          { name: "Dax Hall", min: 22, pts: 14, reb: 4, ast: 1, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 4.1, zScores: { pts: 0.984, reb: 0.297, ast: -0.202, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: 1.872, ftImpact: 0.216, to: -1.466 } },
          { name: "Chris Howell", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.68 } }
        ]
      }
    },
      {
      id: "401928362",
      line: "Southern Jaguars 69 @ Fresno State Bulldogs 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SOU", name: "Southern Jaguars", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 87,
        players: [
          { name: "Bradey Henige", min: 31, pts: 22, reb: 10, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 10, fga: 11, ftm: 2, fta: 4, composite: 7.35, zScores: { pts: 2.149, reb: 2.433, ast: -0.202, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 4.101, ftImpact: -1.29, to: -0.68 } },
          { name: "Roger Fabrega Urpina", min: 36, pts: 12, reb: 5, ast: 7, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 5, composite: 3.86, zScores: { pts: 0.693, reb: 0.653, ast: 2.93, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.426, ftImpact: 0.646, to: -0.68 } },
          { name: "Brian Amuneke", min: 36, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 9, ftm: 7, fta: 8, composite: 0.78, zScores: { pts: 1.13, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.809, ftImpact: 1.938, to: -1.466 } },
          { name: "Dragos Lungu", min: 30, pts: 10, reb: 5, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: 0.95, zScores: { pts: 0.402, reb: 0.653, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.093, ftImpact: -0.429, to: -0.68 } },
          { name: "Ross Candelino", min: 30, pts: 14, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.52, zScores: { pts: 0.984, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.799, ftImpact: -0.645, to: 0.89 } },
          { name: "Marko Vuckovic", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Anthony Granger", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Yeshua Kesse-Beda", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Rylan Parsley", min: 21, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -0.26, zScores: { pts: 0.402, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.264, ftImpact: -0.214, to: 0.89 } },
          { name: "KJ Perry", min: 4, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Quentin Rhymes", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929621",
      line: "UTSA Roadrunners 65 @ South Alabama Jaguars 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 65,
        players: [
          { name: "Jayson Peterson", min: 27, pts: 7, reb: 12, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 5, composite: -1.24, zScores: { pts: -0.034, reb: 3.145, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.622, ftImpact: -3.87, to: 0.105 } },
          { name: "JJ Kelly", min: 33, pts: 15, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 1, fta: 1, composite: 5, zScores: { pts: 1.13, reb: 0.653, ast: -0.202, stl: -0.702, blk: 0.873, tpm: 1.04, fgImpact: 0.887, ftImpact: 0.43, to: 0.89 } },
          { name: "KJ Tenner", min: 36, pts: 21, reb: 1, ast: 6, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 8, fga: 17, ftm: 1, fta: 1, composite: 4.54, zScores: { pts: 2.003, reb: -0.771, ast: 2.408, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 0.347, ftImpact: 0.43, to: -1.466 } },
          { name: "Shey Eberwein", min: 22, pts: 9, reb: 5, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 2.48, zScores: { pts: 0.257, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 0.622, ftImpact: 0.43, to: -0.68 } },
          { name: "Isaiah Watts", min: 27, pts: 10, reb: 5, ast: 1, stl: 3, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 16, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: 0.402, reb: 0.653, ast: -0.202, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: -3.313, ftImpact: 0.861, to: -2.251 } },
          { name: "Mike Broxton Jr.", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.68 } },
          { name: "Ashton Smith", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Naz Price", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.68 } },
          { name: "Preston Turner", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Josiah LeGree", min: 20, pts: 0, reb: 5, ast: 7, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: 3.24, zScores: { pts: -1.053, reb: 0.653, ast: 2.93, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: 0, to: 0.89 } },
          { name: "Dorian Hayes", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -0.616, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Isaiah Coleman", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Demari Williams", min: 13, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -1.053, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: -1.466 } }
        ]
      },
      home: {
        abbr: "USA", name: "South Alabama Jaguars", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401921760",
      line: "Washington Huskies 67 @ Utah Utes 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Wash", name: "Washington Huskies", score: 67,
        players: [
          { name: "Nikola Dzepina", min: 22, pts: 7, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 10, ftm: 1, fta: 2, composite: -1.69, zScores: { pts: -0.034, reb: -0.059, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: -1.167, ftImpact: -0.645, to: 0.105 } },
          { name: "Ryan Beasley", min: 34, pts: 9, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 5, fta: 6, composite: -0.48, zScores: { pts: 0.257, reb: 0.297, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.255, ftImpact: 1.077, to: 0.105 } },
          { name: "LeJuan Watts", min: 36, pts: 20, reb: 10, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 6, fta: 8, composite: 5.48, zScores: { pts: 1.858, reb: 2.433, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -0.544, ftImpact: 0.432, to: 0.105 } },
          { name: "Tayshawn Comer", min: 22, pts: 0, reb: 1, ast: 3, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -1.053, reb: -0.771, ast: 0.842, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: -0.68 } },
          { name: "Steele Venters", min: 15, pts: 6, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.18, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -1.255, ftImpact: 0, to: 0.105 } },
          { name: "Jasir Rencher", min: 24, pts: 12, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 0.93, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.353, ftImpact: 0.216, to: 0.89 } },
          { name: "Lathan Sommerville", min: 20, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -1.21, zScores: { pts: -0.18, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 1.722, to: 0.105 } },
          { name: "Parker Friedrichsen", min: 27, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.16, zScores: { pts: -0.034, reb: 0.653, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.451, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 76,
        players: [
          { name: "Alec Anigbata", min: 33, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 3, composite: -3.77, zScores: { pts: -0.18, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.897, ftImpact: -1.72, to: 0.105 } },
          { name: "Fynn Schott", min: 18, pts: 10, reb: 3, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 5, composite: -0.28, zScores: { pts: 0.402, reb: -0.059, ast: -0.202, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 1.784, ftImpact: -2.365, to: -0.68 } },
          { name: "Jackson Holcombe", min: 26, pts: 11, reb: 9, ast: 5, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 4.98, zScores: { pts: 0.548, reb: 2.077, ast: 1.886, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: 0.71, ftImpact: 0.861, to: -1.466 } },
          { name: "Trey Campbell", min: 28, pts: 11, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.38, zScores: { pts: 0.548, reb: -0.059, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.005, ftImpact: 0, to: -0.68 } },
          { name: "Taison Chatman", min: 32, pts: 15, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 12, ftm: 4, fta: 4, composite: 5.22, zScores: { pts: 1.13, reb: 1.009, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: -1.078, ftImpact: 1.722, to: 0.89 } },
          { name: "Zati Loubaki", min: 22, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.17, zScores: { pts: -0.18, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 1.722, to: 0.105 } },
          { name: "Jaxon Johnson", min: 14, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: 0.48, zScores: { pts: -0.325, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0.861, to: 0.89 } },
          { name: "Lucas Langarita", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Styles Clemmons", min: 12, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: -0.04, zScores: { pts: 0.111, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.534, ftImpact: 0.216, to: 0.89 } },
          { name: "TJ Burch", min: 10, pts: 4, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.471, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401917558",
      line: "Saint Mary's Gaels 65 @ Oklahoma State Cowboys 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 65,
        players: [
          { name: "Vangelis Zougris", min: 30, pts: 11, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 1.06, zScores: { pts: 0.548, reb: 0.653, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 1.156, ftImpact: -0.645, to: -0.68 } },
          { name: "Jazz Gardner", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Mantas Juzenas", min: 37, pts: 18, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 14, ftm: 3, fta: 4, composite: 3.15, zScores: { pts: 1.566, reb: 0.653, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.187, ftImpact: 0.216, to: 0.89 } },
          { name: "Jeremy Dent-Smith", min: 24, pts: 18, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 16, ftm: 3, fta: 3, composite: 0.97, zScores: { pts: 1.566, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.902, ftImpact: 1.291, to: -1.466 } },
          { name: "Joshua Dent", min: 31, pts: 2, reb: 2, ast: 8, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.68, zScores: { pts: -0.762, reb: -0.415, ast: 3.452, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.343, ftImpact: 0, to: -3.822 } },
          { name: "Trent MacLean", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Thomas Ndong", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Kevin Gad", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Flynn Pavely", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Salih Altuntas", min: 8, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Luke Fennell", min: 14, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Darius Bivins", min: 24, pts: 12, reb: 8, ast: 3, stl: 2, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 3, composite: 1.88, zScores: { pts: 0.693, reb: 1.721, ast: 0.842, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 1.514, ftImpact: -1.72, to: -2.251 } },
          { name: "Rory Hawke", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 87,
        players: [
          { name: "Jordan Burks", min: 30, pts: 15, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 13, ftm: 3, fta: 3, composite: 3.16, zScores: { pts: 1.13, reb: 0.297, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.632, ftImpact: 1.291, to: 0.89 } },
          { name: "Julius Halaifonua", min: 20, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 11, ftm: 1, fta: 2, composite: -4.66, zScores: { pts: -0.325, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -2.328, ftImpact: -0.645, to: 0.89 } },
          { name: "Anthony Felesi", min: 18, pts: 2, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -2.81, zScores: { pts: -0.762, reb: 1.721, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: -1.075, to: 0.105 } },
          { name: "Jacob Walker", min: 31, pts: 24, reb: 3, ast: 3, stl: 1, blk: 0, to: 5, tpm: 2, fgm: 10, fga: 15, ftm: 2, fta: 2, composite: 4.62, zScores: { pts: 2.44, reb: -0.059, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 2.67, ftImpact: 0.861, to: -3.036 } },
          { name: "Kashie Natt", min: 35, pts: 16, reb: 12, ast: 3, stl: 8, blk: 0, to: 1, tpm: 1, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 15.03, zScores: { pts: 1.275, reb: 3.145, ast: 0.842, stl: 7.443, blk: -0.448, tpm: 0.193, fgImpact: 2.048, ftImpact: 0.43, to: 0.105 } },
          { name: "Latrell Allmond", min: 6, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -0.84, zScores: { pts: -0.18, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0.861, to: 0.89 } },
          { name: "Andrija Grbovic", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.68 } },
          { name: "Benjamin Ahmed", min: 12, pts: 0, reb: 3, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -1.97, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -0.715, ftImpact: -1.075, to: 0.105 } },
          { name: "Mekhi Ragland", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Luka Bogavac", min: 19, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.471, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 0, to: 0.105 } },
          { name: "Ryan Crotty", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Parker Robinson", min: 16, pts: 13, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 3.89, zScores: { pts: 0.839, reb: -1.127, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 2.229, ftImpact: 0, to: 0.89 } },
          { name: "Jalen Montonati", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929374",
      line: "Oral Roberts Golden Eagles 69 @ Arkansas Razorbacks 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORU", name: "Oral Roberts Golden Eagles", score: 69,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 80,
        players: [
          { name: "Miikka Muurinen", min: 18, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.42, zScores: { pts: -0.616, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: -0.645, to: 0.89 } },
          { name: "Cooper Bowser", min: 32, pts: 14, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.46, zScores: { pts: 0.984, reb: 1.365, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 2.406, ftImpact: 0, to: 0.89 } },
          { name: "Davion Thompson", min: 31, pts: 12, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 4.45, zScores: { pts: 0.693, reb: -0.059, ast: 1.886, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.71, ftImpact: -0.645, to: 0.105 } },
          { name: "Jordan Smith Jr.", min: 36, pts: 31, reb: 4, ast: 2, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 11, ftm: 16, fta: 20, composite: 11.34, zScores: { pts: 3.458, reb: 0.297, ast: 0.32, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: 1.69, ftImpact: 2.586, to: 0.89 } },
          { name: "Billy Richmond III", min: 35, pts: 9, reb: 5, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 3, composite: -1.07, zScores: { pts: 0.257, reb: 0.653, ast: 0.32, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: -0.363, ftImpact: -1.72, to: -1.466 } },
          { name: "Abdou Toure", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: 0.89 } },
          { name: "JJ Andrews", min: 24, pts: 9, reb: 5, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 4.63, zScores: { pts: 0.257, reb: 0.653, ast: 0.32, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: 0.534, ftImpact: -0.429, to: 0.89 } },
          { name: "Maper Maker", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Jeremiah Wilkinson", min: 14, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401926147",
      line: "Denver Pioneers 56 @ SIU Edwardsville Cougars 58 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 56,
        players: [
          { name: "Oskar Stumer", min: 28, pts: 6, reb: 6, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.18, reb: 1.009, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.622, ftImpact: 0, to: -2.251 } },
          { name: "Harry Bates", min: 24, pts: 8, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: 0.111, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.363, ftImpact: 0, to: -0.68 } },
          { name: "Shaun Wysocki", min: 38, pts: 11, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 3, fta: 6, composite: -1.31, zScores: { pts: 0.548, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.71, ftImpact: -1.934, to: 0.89 } },
          { name: "Carson Johnson", min: 40, pts: 11, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 11, ftm: 5, fta: 6, composite: -0.28, zScores: { pts: 0.548, reb: -0.771, ast: 0.842, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.524, ftImpact: 1.077, to: -0.68 } },
          { name: "Kam Martin", min: 25, pts: 2, reb: 7, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.762, reb: 1.365, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.701, ftImpact: 0, to: -0.68 } },
          { name: "Charlie Dimmock", min: 5, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Spencer Mahoney", min: 23, pts: 14, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.21, zScores: { pts: 0.984, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.083, ftImpact: 0.861, to: 0.105 } },
          { name: "Jaelen Nelson", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Logan Threatt", min: 15, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.762, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "SIUE", name: "SIU Edwardsville Cougars", score: 58,
        players: [

        ]
      }
    },
      {
      id: "401917560",
      line: "San Diego Toreros 62 @ Wyoming Cowboys 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USD", name: "San Diego Toreros", score: 62,
        players: [
          { name: "Sekou Konneh", min: 19, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: 0.111, reb: -0.059, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.784, ftImpact: 0, to: 0.89 } },
          { name: "Jevon Hill", min: 21, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: 0.111, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.264, ftImpact: 0, to: 0.89 } },
          { name: "Davion Hill", min: 23, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -0.471, reb: -0.059, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.612, ftImpact: 0, to: -0.68 } },
          { name: "Marqui Worthy Jr.", min: 28, pts: 13, reb: 4, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 6, fta: 9, composite: -1.57, zScores: { pts: 0.839, reb: 0.297, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.451, ftImpact: -0.643, to: -1.466 } },
          { name: "Dusty Stromer", min: 36, pts: 17, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 11, ftm: 3, fta: 4, composite: 1.18, zScores: { pts: 1.421, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.887, ftImpact: 0.216, to: -1.466 } },
          { name: "Brannon Martinsen", min: 11, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.762, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Antonio Munoz", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Terry McMorris", min: 25, pts: 4, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.16, zScores: { pts: -0.471, reb: 0.297, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.27, ftImpact: 0.861, to: 0.105 } },
          { name: "Jose Roberto Tanchyn", min: 15, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.99, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: -1.466 } },
          { name: "Braylon Roman", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.75, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: -0.68 } },
          { name: "Chace Holley", min: 13, pts: 2, reb: 0, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -2.39, zScores: { pts: -0.762, reb: -1.127, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: -2.15, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: 65,
        players: [
          { name: "Gavin Gores", min: 16, pts: 1, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.39, zScores: { pts: -0.908, reb: -0.771, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.715, ftImpact: -0.645, to: -0.68 } },
          { name: "Mike Mora", min: 15, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.616, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -1.343, ftImpact: 0, to: 0.89 } },
          { name: "Nasir Meyer", min: 37, pts: 21, reb: 9, ast: 8, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 13, ftm: 4, fta: 6, composite: 9.28, zScores: { pts: 2.003, reb: 2.077, ast: 3.452, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 1.778, ftImpact: -0.429, to: -0.68 } },
          { name: "Uriyah Rojas", min: 31, pts: 6, reb: 2, ast: 2, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: -2.15, zScores: { pts: -0.18, reb: -0.415, ast: 0.32, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.985, ftImpact: 0.216, to: -1.466 } },
          { name: "Khaden Bennett", min: 33, pts: 12, reb: 3, ast: 1, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 7, composite: -0.2, zScores: { pts: 0.693, reb: -0.059, ast: -0.202, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -0.005, ftImpact: -1.504, to: -0.68 } },
          { name: "Neil Summers", min: 10, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.762, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.105 } },
          { name: "Renars Sondors", min: 19, pts: 4, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.51, zScores: { pts: -0.471, reb: 0.653, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: -0.645, to: 0.89 } },
          { name: "Madden Smiley", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Canin Jefferson", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Parker Gerrits", min: 32, pts: 16, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 8.54, zScores: { pts: 1.275, reb: -0.059, ast: 0.32, stl: 1.334, blk: 0.873, tpm: 1.887, fgImpact: 1.514, ftImpact: 1.291, to: 0.105 } }
        ]
      }
    },
      {
      id: "401911536",
      line: "North Dakota Fighting Hawks 79 @ UTEP Miners 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UND", name: "North Dakota Fighting Hawks", score: 79,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: 75,
        players: [
          { name: "Youssouf Traore", min: 29, pts: 17, reb: 8, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 8, ftm: 5, fta: 7, composite: 0.32, zScores: { pts: 1.421, reb: 1.721, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.96, ftImpact: 0.002, to: -2.251 } },
          { name: "Augusto Cassia", min: 32, pts: 11, reb: 14, ast: 4, stl: 2, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 3, composite: 10.09, zScores: { pts: 0.548, reb: 3.857, ast: 1.364, stl: 1.334, blk: 2.195, tpm: 0.193, fgImpact: 0.71, ftImpact: -0.214, to: 0.105 } },
          { name: "Cam McDaniels", min: 25, pts: 8, reb: 4, ast: 4, stl: 1, blk: 0, to: 7, tpm: 1, fgm: 1, fga: 10, ftm: 5, fta: 6, composite: -4.47, zScores: { pts: 0.111, reb: 0.297, ast: 1.364, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -2.774, ftImpact: 1.077, to: -4.607 } },
          { name: "Reese Miller", min: 31, pts: 11, reb: 1, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: 0.548, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.441, ftImpact: 0, to: -1.466 } },
          { name: "Jace Whiting", min: 33, pts: 11, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: 0.548, reb: 0.297, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.005, ftImpact: 0, to: -0.68 } },
          { name: "Ivan Perasovic", min: 3, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1, zScores: { pts: -0.325, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.892, ftImpact: 0, to: 0.89 } },
          { name: "Reid Cason", min: 8, pts: 4, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 4, fta: 6, composite: -1.75, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: -0.429, to: 0.105 } },
          { name: "Ryan Jackson Jr.", min: 17, pts: 5, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: -0.325, reb: 1.365, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 0.193, fgImpact: 0.534, ftImpact: 0, to: -0.68 } },
          { name: "Donovan Criss", min: 22, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -2.12, zScores: { pts: -0.616, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0.216, to: 0.89 } }
        ]
      }
    },
      {
      id: "401924914",
      line: "UNLV Rebels 62 @ San Diego State Aztecs 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNLV", name: "UNLV Rebels", score: 62,
        players: [
          { name: "Tyrin Jones", min: 35, pts: 11, reb: 9, ast: 2, stl: 0, blk: 5, to: 2, tpm: 0, fgm: 5, fga: 11, ftm: 1, fta: 4, composite: 4.36, zScores: { pts: 0.548, reb: 2.077, ast: 0.32, stl: -0.702, blk: 6.16, tpm: -0.654, fgImpact: 0.083, ftImpact: -2.795, to: -0.68 } },
          { name: "Jeremy Foumena", min: 9, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Cam Miles", min: 31, pts: 12, reb: 2, ast: 2, stl: 2, blk: 1, to: 3, tpm: 4, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: 3, zScores: { pts: 0.693, reb: -0.415, ast: 0.32, stl: 1.334, blk: 0.873, tpm: 2.734, fgImpact: -1.078, ftImpact: 0, to: -1.466 } },
          { name: "Dontrez Williams", min: 15, pts: 6, reb: 2, ast: 0, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -3.6, zScores: { pts: -0.18, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.539, ftImpact: -0.645, to: -1.466 } },
          { name: "AJ Storr", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -5.92, zScores: { pts: -0.762, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.701, ftImpact: 0, to: -0.68 } },
          { name: "Moustapha Loum", min: 1, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.26, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -2.15, to: 0.89 } },
          { name: "Jackson Kiss", min: 15, pts: 1, reb: 1, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -0.17, zScores: { pts: -0.908, reb: -0.771, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -0.645, to: 0.89 } },
          { name: "Tyler Harris", min: 26, pts: 14, reb: 9, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 12, ftm: 2, fta: 6, composite: 0.42, zScores: { pts: 0.984, reb: 2.077, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.275, ftImpact: -3.44, to: 0.89 } },
          { name: "MJ Thomas", min: 14, pts: 5, reb: 8, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -1.92, zScores: { pts: -0.325, reb: 1.721, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: -0.645, to: -0.68 } },
          { name: "Issac Williamson", min: 17, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: -2.87, zScores: { pts: -0.18, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.985, ftImpact: 0.216, to: 0.89 } },
          { name: "Kota Suttle Jr.", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -3.29, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0.43, to: 0.105 } },
          { name: "Terrance Ford Jr.", min: 9, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.053, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Sebastian Mack", min: 10, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.87, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 87,
        players: [
          { name: "Tae Simmons", min: 22, pts: 18, reb: 5, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 4.34, zScores: { pts: 1.566, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 3.298, ftImpact: 0, to: -0.68 } },
          { name: "Bear Cherry", min: 26, pts: 13, reb: 8, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 1, fta: 2, composite: 6.82, zScores: { pts: 0.839, reb: 1.721, ast: 0.32, stl: 1.334, blk: 2.195, tpm: -0.654, fgImpact: 1.602, ftImpact: -0.645, to: 0.105 } },
          { name: "Chance Gladden", min: 25, pts: 5, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: -0.325, reb: -0.415, ast: 1.886, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.534, ftImpact: 0, to: 0.105 } },
          { name: "Elzie Harrington", min: 24, pts: 12, reb: 4, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.78, zScores: { pts: 0.693, reb: 0.297, ast: 1.886, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.602, ftImpact: 0, to: 0.105 } },
          { name: "Latrell Davis", min: 28, pts: 23, reb: 4, ast: 3, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 9, fga: 19, ftm: 3, fta: 5, composite: 6.84, zScores: { pts: 2.294, reb: 0.297, ast: 0.842, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: 0.436, ftImpact: -0.859, to: 0.89 } },
          { name: "Luca Vincini", min: 13, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -0.908, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -0.645, to: 0.89 } },
          { name: "Luka Skoric", min: 17, pts: 5, reb: 10, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: -0.325, reb: 2.433, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -1.97, ftImpact: 0, to: 0.89 } },
          { name: "Thokbor Majak", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jel Malek", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.61, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -2.15, to: 0.89 } },
          { name: "Cooper Cornelius", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "David Torresani", min: 16, pts: 4, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 4, fta: 4, composite: -0.01, zScores: { pts: -0.471, reb: -0.415, ast: 0.842, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: 1.722, to: 0.89 } },
          { name: "Raymar Gonzales", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Zach White", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Isaiah Sy", min: 17, pts: 6, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 0.37, zScores: { pts: -0.18, reb: -0.059, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: -1.255, ftImpact: 0.861, to: 0.89 } }
        ]
      }
    },
      {
      id: "401920384",
      line: "Virginia Tech Hokies 59 @ West Virginia Mountaineers 64 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 59,
        players: [
          { name: "Miles Heide", min: 18, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.29, zScores: { pts: 0.111, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: 0, to: 0.105 } },
          { name: "Amani Hansberry", min: 25, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 1, composite: -4.94, zScores: { pts: -0.616, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -2.058, ftImpact: -1.075, to: -0.68 } },
          { name: "Jaylen Curry", min: 25, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -5.31, zScores: { pts: -0.471, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.612, ftImpact: 0, to: -1.466 } },
          { name: "Ben Hammond", min: 29, pts: 12, reb: 3, ast: 2, stl: 4, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 9, ftm: 10, fta: 10, composite: 5.75, zScores: { pts: 0.693, reb: -0.059, ast: 0.32, stl: 3.37, blk: 0.873, tpm: -0.654, fgImpact: -2.416, ftImpact: 4.304, to: -0.68 } },
          { name: "Isaiah Elohim", min: 24, pts: 10, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: 0.402, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.441, ftImpact: 0, to: 0.89 } },
          { name: "Sin'Cere Jones", min: 7, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Kuol Atak", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Musa Sagnia", min: 21, pts: 0, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.14, zScores: { pts: -1.053, reb: 0.297, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Tyler Johnson", min: 21, pts: 4, reb: 5, ast: 2, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.95, zScores: { pts: -0.471, reb: 0.653, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: -0.68 } },
          { name: "Butta Johnson", min: 26, pts: 18, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 5.66, zScores: { pts: 1.566, reb: -0.059, ast: -0.202, stl: -0.702, blk: 0.873, tpm: 1.887, fgImpact: 0.975, ftImpact: 0.43, to: 0.89 } }
        ]
      },
      home: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: 64,
        players: [
          { name: "Brenen Lorient", min: 30, pts: 6, reb: 6, ast: 6, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.02, zScores: { pts: -0.18, reb: 1.009, ast: 2.408, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.622, ftImpact: 0, to: -0.68 } },
          { name: "Mouhamed Sylla", min: 21, pts: 16, reb: 3, ast: 0, stl: 1, blk: 4, to: 1, tpm: 0, fgm: 7, fga: 9, ftm: 2, fta: 4, composite: 6.21, zScores: { pts: 1.275, reb: -0.059, ast: -0.724, stl: 0.316, blk: 4.838, tpm: -0.654, fgImpact: 2.406, ftImpact: -1.29, to: 0.105 } },
          { name: "Miles Sadler", min: 26, pts: 15, reb: 2, ast: 4, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 8, fta: 8, composite: 5.34, zScores: { pts: 1.13, reb: -0.415, ast: 1.364, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: -0.809, ftImpact: 3.443, to: -1.466 } },
          { name: "Seydou Traore", min: 18, pts: 2, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.39, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Finley Bizjack", min: 31, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.325, reb: -0.771, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -1.255, ftImpact: 0, to: -0.68 } },
          { name: "Javan Buchanan", min: 25, pts: 14, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 5, composite: 1.45, zScores: { pts: 0.984, reb: 0.653, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.441, ftImpact: -0.859, to: 0.89 } },
          { name: "Amadou Seini", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Martin Somerville", min: 23, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.616, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.105 } },
          { name: "Joson Sanon", min: 23, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.985, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929279",
      line: "Temple Owls 88 @ Pennsylvania Quakers 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tem", name: "Temple Owls", score: 88,
        players: [
          { name: "Sir Issac Herron", min: 11, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.43, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jordan Marsh", min: 21, pts: 17, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 3, composite: 3.16, zScores: { pts: 1.421, reb: 0.297, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 1.333, ftImpact: -1.72, to: 0.105 } },
          { name: "Gavin Griffiths", min: 35, pts: 20, reb: 8, ast: 7, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 9.98, zScores: { pts: 1.858, reb: 1.721, ast: 2.93, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 1.778, ftImpact: 0, to: 0.105 } },
          { name: "Cam Scott", min: 24, pts: 18, reb: 2, ast: 4, stl: 2, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 10, ftm: 7, fta: 7, composite: 6.9, zScores: { pts: 1.566, reb: -0.415, ast: 1.364, stl: 1.334, blk: 0.873, tpm: 0.193, fgImpact: 0.441, ftImpact: 3.013, to: -1.466 } },
          { name: "Derrian Ford", min: 34, pts: 8, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: 0.111, reb: -0.059, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.353, ftImpact: 0, to: 0.105 } },
          { name: "Edwin Suarez Jr.", min: 18, pts: 15, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 3, fta: 4, composite: 4.17, zScores: { pts: 1.13, reb: 0.297, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 2.318, ftImpact: 0.216, to: 0.89 } },
          { name: "Baboucarr Njie", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.105 } },
          { name: "Mohamed Keita", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Dallis Dillard", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Dez White", min: 13, pts: 3, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.985, ftImpact: 0, to: 0.89 } },
          { name: "Deuce Drake", min: 15, pts: 1, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -4.09, zScores: { pts: -0.908, reb: -0.415, ast: 1.364, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: -0.645, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 94,
        players: [
          { name: "Lucas Lueth", min: 31, pts: 5, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: 2.32, zScores: { pts: -0.325, reb: 0.297, ast: 0.32, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.088, ftImpact: 0.216, to: 0.89 } },
          { name: "Augustus Gerhart", min: 30, pts: 5, reb: 5, ast: 5, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: 0.06, zScores: { pts: -0.325, reb: 0.653, ast: 1.886, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: -2.795, to: 0.89 } },
          { name: "TJ Power", min: 40, pts: 46, reb: 11, ast: 2, stl: 4, blk: 1, to: 3, tpm: 7, fgm: 13, fga: 22, ftm: 13, fta: 18, composite: 19.6, zScores: { pts: 5.641, reb: 2.789, ast: 0.32, stl: 3.37, blk: 0.873, tpm: 5.275, fgImpact: 2.577, ftImpact: 0.219, to: -1.466 } },
          { name: "Ethan Lin", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Michael Zanoni", min: 37, pts: 27, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 16, ftm: 7, fta: 9, composite: 4.98, zScores: { pts: 2.876, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 1.509, ftImpact: 0.862, to: 0.105 } },
          { name: "Dalton Scantlebury", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.48, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.985, ftImpact: 0, to: 0.89 } },
          { name: "Isaiah Carroll", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Chase Geremia", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Dorian Glogovac", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Jay Jones", min: 8, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "AJ Levine", min: 22, pts: 7, reb: 4, ast: 5, stl: 4, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: 1.42, zScores: { pts: -0.034, reb: 0.297, ast: 1.886, stl: 3.37, blk: -0.448, tpm: -0.654, fgImpact: -0.181, ftImpact: 0.216, to: -3.036 } },
          { name: "Niklas Polonowski", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909508",
      line: "SMU Mustangs 61 @ DePaul Blue Demons 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SMU", name: "SMU Mustangs", score: 61,
        players: [
          { name: "Jaden Toombs", min: 24, pts: 16, reb: 6, ast: 2, stl: 1, blk: 3, to: 4, tpm: 0, fgm: 8, fga: 13, ftm: 0, fta: 0, composite: 5.31, zScores: { pts: 1.275, reb: 1.009, ast: 0.32, stl: 0.316, blk: 3.516, tpm: -0.654, fgImpact: 1.778, ftImpact: 0, to: -2.251 } },
          { name: "David Terrell Jr.", min: 30, pts: 8, reb: 6, ast: 11, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 3.58, zScores: { pts: 0.111, reb: 1.009, ast: 5.018, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.167, ftImpact: 0.861, to: -1.466 } },
          { name: "Rowan Brumbaugh", min: 23, pts: 1, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 1, fta: 2, composite: -3.72, zScores: { pts: -0.908, reb: -0.771, ast: 0.842, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: -0.645, to: -0.68 } },
          { name: "Oziyah Sellers", min: 35, pts: 17, reb: 7, ast: 1, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 7, fga: 11, ftm: 0, fta: 1, composite: 2.7, zScores: { pts: 1.421, reb: 1.365, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 1.69, ftImpact: -1.075, to: -2.251 } },
          { name: "Jakub Szumert", min: 20, pts: 4, reb: 8, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -0.471, reb: 1.721, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 0, to: -0.68 } },
          { name: "Billy White III", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Johan Munch", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 4, composite: -3.7, zScores: { pts: -0.18, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.181, ftImpact: -1.29, to: 0.89 } },
          { name: "Nic Codie", min: 14, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Jaylin Stewart", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Jacob Patrick", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Cameron Lomax", min: 14, pts: 7, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.1, zScores: { pts: -0.034, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.176, ftImpact: 0.861, to: 0.89 } }
        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 57,
        players: [
          { name: "Magoon Gwath", min: 25, pts: 9, reb: 6, ast: 0, stl: 1, blk: 5, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 7.65, zScores: { pts: 0.257, reb: 1.009, ast: -0.724, stl: 0.316, blk: 6.16, tpm: 0.193, fgImpact: 0.264, ftImpact: 0.861, to: -0.68 } },
          { name: "Ade Popoola", min: 18, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 8, ftm: 2, fta: 2, composite: -4.85, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -2.862, ftImpact: 0.861, to: -0.68 } },
          { name: "Noah Meeusen", min: 21, pts: 4, reb: 5, ast: 2, stl: 3, blk: 0, to: 6, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -0.471, reb: 0.653, ast: 0.32, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 0, to: -3.822 } },
          { name: "Koree Cotton", min: 33, pts: 15, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 3.5, zScores: { pts: 1.13, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 0.353, ftImpact: 1.722, to: 0.89 } },
          { name: "Layden Blocker", min: 34, pts: 21, reb: 3, ast: 1, stl: 3, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 14, ftm: 1, fta: 2, composite: 7.26, zScores: { pts: 2.003, reb: -0.059, ast: -0.202, stl: 2.352, blk: -0.448, tpm: 2.734, fgImpact: 1.421, ftImpact: -0.645, to: 0.105 } },
          { name: "Theo Pierre-Justin", min: 9, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Fabian Flores", min: 15, pts: 0, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -1.053, reb: -0.059, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Kruz McClure", min: 25, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -5.66, zScores: { pts: -0.762, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -2.058, ftImpact: 0, to: 0.105 } },
          { name: "Kahmare Holmes", min: 20, pts: 4, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 5, composite: -0.46, zScores: { pts: -0.471, reb: -0.415, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0.646, to: 0.105 } }
        ]
      }
    },
      {
      id: "401919023",
      line: "UAB Blazers 84 @ Troy Trojans 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UAB", name: "UAB Blazers", score: 84,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 22, pts: 7, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 3, fta: 5, composite: -2.8, zScores: { pts: -0.034, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.181, ftImpact: -0.859, to: -0.68 } },
          { name: "Jeremy Elyzee", min: 31, pts: 15, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 1, fta: 2, composite: 5.21, zScores: { pts: 1.13, reb: 1.721, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 2.048, ftImpact: -0.645, to: 0.105 } },
          { name: "Salim London", min: 32, pts: 11, reb: 9, ast: 7, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 7.17, zScores: { pts: 0.548, reb: 2.077, ast: 2.93, stl: 2.352, blk: -0.448, tpm: 1.04, fgImpact: -0.005, ftImpact: -0.645, to: -0.68 } },
          { name: "Justyn Fernandez", min: 23, pts: 17, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 13, ftm: 2, fta: 2, composite: 4.05, zScores: { pts: 1.421, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.171, ftImpact: 0.861, to: 0.105 } },
          { name: "Deuce Jones", min: 33, pts: 18, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 3, fga: 8, ftm: 10, fta: 12, composite: 2.48, zScores: { pts: 1.566, reb: -0.059, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.451, ftImpact: 2.154, to: -1.466 } },
          { name: "Aleks Alston", min: 15, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.762, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Kaleb Davis", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Matt Mbole", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Elijah Duval", min: 10, pts: 4, reb: 1, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.471, reb: -0.771, ast: 0.842, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: -1.466 } },
          { name: "T.J. Caldwell", min: 22, pts: 10, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.89, zScores: { pts: 0.402, reb: 0.653, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: 0.861, to: 0.89 } }
        ]
      },
      home: {
        abbr: "TROY", name: "Troy Trojans", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401922033",
      line: "Montana Grizzlies 47 @ Utah State Aggies 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MONT", name: "Montana Grizzlies", score: 47,
        players: [

        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 97,
        players: [
          { name: "Will Hornseth", min: 22, pts: 8, reb: 9, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.111, reb: 2.077, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: 0, to: 0.105 } },
          { name: "Karson Templin", min: 18, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 0.45, zScores: { pts: 0.402, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: -0.645, to: 0.89 } },
          { name: "Solomon Callaghan", min: 26, pts: 8, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: 0.111, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.093, ftImpact: 0, to: 0.89 } },
          { name: "Mason Falslev", min: 27, pts: 24, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 11, fga: 14, ftm: 1, fta: 2, composite: 5.13, zScores: { pts: 2.44, reb: 0.297, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 3.832, ftImpact: -0.645, to: -0.68 } },
          { name: "Dallin Hall", min: 30, pts: 8, reb: 5, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 4.99, zScores: { pts: 0.111, reb: 0.653, ast: 2.408, stl: 0.316, blk: 0.873, tpm: 1.04, fgImpact: 0.264, ftImpact: 0, to: -0.68 } },
          { name: "Kingston Tosi", min: 24, pts: 13, reb: 8, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 4, composite: 4.49, zScores: { pts: 0.839, reb: 1.721, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.799, ftImpact: 0.216, to: 0.89 } },
          { name: "Connor Turnbull", min: 11, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: -0.12, zScores: { pts: 0.111, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 1.426, ftImpact: 0, to: 0.105 } },
          { name: "Sean Felts", min: 4, pts: 3, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.18, zScores: { pts: -0.616, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: -0.645, to: 0.89 } },
          { name: "Ace Reiser", min: 6, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -3.27, zScores: { pts: -0.471, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: -0.214, to: 0.105 } },
          { name: "Jordan Boyd", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Brayden Boe", min: 21, pts: 9, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: 0.257, reb: -0.771, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: 0, to: 0.89 } },
          { name: "AJ Bates", min: 8, pts: 2, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.53, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401926865",
      line: "Valparaiso Beacons 77 @ UNC Wilmington Seahawks 87 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 77,
        players: [
          { name: "Carter Hopoi", min: 22, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -3.65, zScores: { pts: -1.053, reb: -0.059, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: -1.075, to: 0.105 } },
          { name: "JT Pettigrew", min: 34, pts: 23, reb: 10, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 19, ftm: 4, fta: 6, composite: 4.96, zScores: { pts: 2.294, reb: 2.433, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.436, ftImpact: -0.429, to: -0.68 } },
          { name: "Terron Garrett", min: 37, pts: 15, reb: 3, ast: 2, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 7.62, zScores: { pts: 1.13, reb: -0.059, ast: 0.32, stl: 0.316, blk: 2.195, tpm: 1.887, fgImpact: 0.083, ftImpact: 0.861, to: 0.89 } },
          { name: "Rakim Chaney", min: 44, pts: 17, reb: 6, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 18, ftm: 4, fta: 6, composite: 4.73, zScores: { pts: 1.421, reb: 1.009, ast: 2.93, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: -1.618, ftImpact: -0.429, to: -0.68 } },
          { name: "Justus McNair", min: 13, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 1, composite: -6.68, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: -1.075, to: 0.89 } },
          { name: "Hudson Scroggins", min: 8, pts: 3, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.87, zScores: { pts: -0.616, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0.43, to: 0.105 } },
          { name: "Kobe Walker", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Kai Yu", min: 16, pts: 1, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -4.83, zScores: { pts: -0.908, reb: 1.365, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: -0.645, to: -0.68 } },
          { name: "Sader Servilus", min: 28, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 3, composite: -0.5, zScores: { pts: 0.257, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.451, ftImpact: -0.214, to: 0.105 } },
          { name: "Bruno Alocen", min: 19, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: 0.257, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 0.622, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "UNCW", name: "UNC Wilmington Seahawks", score: 87,
        players: [

        ]
      }
    },
      {
      id: "401921067",
      line: "South Dakota Coyotes 58 @ San Francisco Dons 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDAK", name: "South Dakota Coyotes", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 79,
        players: [
          { name: "Ndewedo Newbury", min: 35, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 5, composite: -1.41, zScores: { pts: 0.402, reb: 1.009, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.093, ftImpact: -0.859, to: -2.251 } },
          { name: "Ismaila Diagne", min: 22, pts: 12, reb: 5, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 7, composite: 4.42, zScores: { pts: 0.693, reb: 0.653, ast: -0.202, stl: 0.316, blk: 3.516, tpm: -0.654, fgImpact: 0.71, ftImpact: -1.504, to: 0.89 } },
          { name: "Andrew Hilman", min: 34, pts: 10, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 2.64, zScores: { pts: 0.402, reb: 1.009, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.264, ftImpact: 0.216, to: 0.89 } },
          { name: "Dylan Bordon", min: 34, pts: 25, reb: 10, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 12, ftm: 9, fta: 10, composite: 11, zScores: { pts: 2.585, reb: 2.433, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 1.333, ftImpact: 2.799, to: 0.105 } },
          { name: "Yoav Vitlem", min: 33, pts: 16, reb: 2, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 3, fta: 3, composite: 4.83, zScores: { pts: 1.275, reb: -0.415, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.887, ftImpact: 1.291, to: 0.89 } },
          { name: "Ziga Daneu", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.9, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -1.075, to: 0.89 } },
          { name: "Jaroslavs Pihtovs", min: 7, pts: 2, reb: 1, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.762, reb: -0.771, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: -0.68 } },
          { name: "Dashel Wiley", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Adam Tyson", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jaylen Hunter-Coleman", min: 14, pts: 2, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: 0.105 } },
          { name: "Wisdom Fode", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Aidan Braccia", min: 11, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } }
        ]
      }
    },
      {
      id: "401921011",
      line: "Kansas City Roos 76 @ Duquesne Dukes 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "KC", name: "Kansas City Roos", score: 76,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 71,
        players: [
          { name: "Kerem Konan", min: 34, pts: 8, reb: 9, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 7, composite: -1.88, zScores: { pts: 0.111, reb: 2.077, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.897, ftImpact: -1.504, to: -0.68 } },
          { name: "Yoav Berman", min: 33, pts: 15, reb: 2, ast: 4, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 3, fga: 5, ftm: 7, fta: 7, composite: 3.35, zScores: { pts: 1.13, reb: -0.415, ast: 1.364, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.622, ftImpact: 3.013, to: -2.251 } },
          { name: "Ege Demir", min: 23, pts: 4, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.176, ftImpact: 0, to: 0.105 } },
          { name: "Izaiah Pasha", min: 20, pts: 2, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -0.762, reb: -1.127, ast: -0.202, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.343, ftImpact: 0, to: 0.105 } },
          { name: "Arness Lawson", min: 11, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -4.44, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: -0.645, to: -0.68 } },
          { name: "Frederik Jellum", min: 23, pts: 14, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 3.43, zScores: { pts: 0.984, reb: -0.059, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: -0.363, ftImpact: 0.861, to: 0.105 } },
          { name: "Stephen Olowoniyi", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jackson Williams", min: 5, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.471, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.89 } },
          { name: "Brandon Hall", min: 23, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.22, zScores: { pts: -0.18, reb: -0.059, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.176, ftImpact: -0.645, to: 0.105 } },
          { name: "Jake DiMichele", min: 27, pts: 15, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 3.98, zScores: { pts: 1.13, reb: -0.415, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 1.602, ftImpact: 0.216, to: 0.89 } }
        ]
      }
    },
      {
      id: "401919035",
      line: "Boise State Broncos 75 @ Wichita State Shockers 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Bois", name: "Boise State Broncos", score: 75,
        players: [
          { name: "Dovydas Butka", min: 25, pts: 22, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 18, ftm: 7, fta: 8, composite: 6.05, zScores: { pts: 2.149, reb: 1.721, ast: -0.202, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.814, ftImpact: 1.938, to: 0.89 } },
          { name: "Spencer Ahrens", min: 30, pts: 15, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 13, ftm: 4, fta: 5, composite: 0.58, zScores: { pts: 1.13, reb: 1.009, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.632, ftImpact: 0.646, to: 0.105 } },
          { name: "Pearson Carmichael", min: 18, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Aginaldo Neto", min: 33, pts: 16, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 11, fta: 14, composite: 2.51, zScores: { pts: 1.275, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 1.509, to: 0.105 } },
          { name: "Damari Wheeler-Thomas", min: 29, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -1.46, zScores: { pts: -0.762, reb: -0.415, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0.861, to: 0.89 } },
          { name: "Jikany Deang", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.89 } },
          { name: "Ethan Lathan", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Julian Bowie", min: 28, pts: 17, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 4.45, zScores: { pts: 1.421, reb: 0.297, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 0.259, ftImpact: 0, to: 0.89 } },
          { name: "Rayzhon Bergersen", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.8, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Lamar Washington", min: 23, pts: 0, reb: 2, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 2, composite: -3.59, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -1.431, ftImpact: -2.15, to: 0.105 } }
        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 93,
        players: [
          { name: "Dillon Battie", min: 28, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: -1.99, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.343, ftImpact: 0.861, to: 0.89 } },
          { name: "William Berg", min: 25, pts: 22, reb: 13, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 7, fga: 11, ftm: 7, fta: 8, composite: 11.65, zScores: { pts: 2.149, reb: 3.501, ast: -0.202, stl: -0.702, blk: 2.195, tpm: 0.193, fgImpact: 1.69, ftImpact: 1.938, to: 0.89 } },
          { name: "Kenyon Giles", min: 29, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 3.69, zScores: { pts: 0.984, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.799, ftImpact: -0.645, to: 0.89 } },
          { name: "Bryce Heard", min: 24, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -0.77, zScores: { pts: -0.034, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.181, ftImpact: -0.645, to: 0.105 } },
          { name: "Jahari Long", min: 21, pts: 10, reb: 5, ast: 6, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 2.42, zScores: { pts: 0.402, reb: 0.653, ast: 2.408, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: -0.451, ftImpact: -0.645, to: -0.68 } },
          { name: "Emmanuel Okorafor", min: 12, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.762, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: 0, to: 0.89 } },
          { name: "Jaret Valencia", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Henry Thengvall", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Cyr Malonga", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Desmeon Jones", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jordan Frison", min: 26, pts: 21, reb: 2, ast: 5, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 9, fga: 11, ftm: 2, fta: 4, composite: 2.27, zScores: { pts: 2.003, reb: -0.415, ast: 1.886, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 3.298, ftImpact: -1.29, to: -2.251 } },
          { name: "Tyrus Rathan-Mayes", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "TJ Williams", min: 10, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.89 } },
          { name: "Michael Gray Jr.", min: 16, pts: 9, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 0.53, zScores: { pts: 0.257, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.622, ftImpact: 0.861, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909557",
      line: "UMass Lowell River Hawks 59 @ Boston College Eagles 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UML", name: "UMass Lowell River Hawks", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: 75,
        players: [
          { name: "Colby Duggan", min: 15, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: 0, to: 0.89 } },
          { name: "Luke Hunger", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0.861, to: 0.89 } },
          { name: "Zak Smrekar", min: 35, pts: 18, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 10, ftm: 3, fta: 4, composite: 6.09, zScores: { pts: 1.566, reb: -0.059, ast: 1.364, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 2.048, ftImpact: 0.216, to: 0.89 } },
          { name: "Money Williams", min: 35, pts: 4, reb: 9, ast: 6, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: 2.8, zScores: { pts: -0.471, reb: 2.077, ast: 2.408, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -1.701, ftImpact: 0.861, to: 0.105 } },
          { name: "Armoni Zeigler", min: 33, pts: 11, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 0.23, zScores: { pts: 0.548, reb: -0.415, ast: 0.32, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: 1.068, ftImpact: -1.934, to: 0.105 } },
          { name: "Brandon Benjamin", min: 26, pts: 25, reb: 6, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 10, fga: 10, ftm: 5, fta: 9, composite: 7.93, zScores: { pts: 2.585, reb: 1.009, ast: -0.724, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: 4.459, ftImpact: -2.149, to: 0.89 } },
          { name: "Andrija Bukumirovic", min: 9, pts: 1, reb: 1, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -2.28, zScores: { pts: -0.908, reb: -0.771, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: -0.645, to: 0.89 } },
          { name: "Aly Tounkara", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Jack Bailey", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Jordan Ghee", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Ernest Shelton", min: 21, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: 0.693, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 1.872, ftImpact: 0, to: 0.89 } },
          { name: "Jacob Furphy", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.105 } },
          { name: "JB Frankel", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929280",
      line: "Villanova Wildcats 74 @ Saint Joseph's Hawks 68 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Vill", name: "Villanova Wildcats", score: 74,
        players: [
          { name: "Devin Royal", min: 37, pts: 17, reb: 8, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 8, ftm: 3, fta: 4, composite: 7.4, zScores: { pts: 1.421, reb: 1.721, ast: 0.842, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: 1.96, ftImpact: 0.216, to: -0.68 } },
          { name: "Kwame Evans Jr.", min: 25, pts: 9, reb: 8, ast: 1, stl: 0, blk: 3, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 4.45, zScores: { pts: 0.257, reb: 1.721, ast: -0.202, stl: -0.702, blk: 3.516, tpm: 0.193, fgImpact: 0.353, ftImpact: 0, to: -0.68 } },
          { name: "Luigi Suigo", min: 27, pts: 8, reb: 7, ast: 2, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 7.1, zScores: { pts: 0.111, reb: 1.365, ast: 0.32, stl: 0.316, blk: 4.838, tpm: -0.654, fgImpact: 0.622, ftImpact: 0.861, to: -0.68 } },
          { name: "Tyler Perkins", min: 36, pts: 24, reb: 5, ast: 4, stl: 1, blk: 1, to: 0, tpm: 4, fgm: 9, fga: 22, ftm: 2, fta: 4, composite: 7.34, zScores: { pts: 2.44, reb: 0.653, ast: 1.364, stl: 0.316, blk: 0.873, tpm: 2.734, fgImpact: -0.638, ftImpact: -1.29, to: 0.89 } },
          { name: "Elijah Crawford", min: 34, pts: 3, reb: 4, ast: 4, stl: 2, blk: 0, to: 5, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.39, zScores: { pts: -0.616, reb: 0.297, ast: 1.364, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: -0.645, to: -3.036 } },
          { name: "Nico Onyekwere", min: 1, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Adam Oumiddoch", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Jake Fiegen", min: 32, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 2.74, zScores: { pts: 0.839, reb: -0.059, ast: -0.202, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: -0.005, ftImpact: 0.861, to: -1.466 } },
          { name: "Darryl Simmons II", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.46, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.431, ftImpact: 0, to: -0.68 } }
        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 68,
        players: [
          { name: "Davis Kemper", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.89, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Sean Logan", min: 36, pts: 9, reb: 5, ast: 2, stl: 2, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: 5.18, zScores: { pts: 0.257, reb: 0.653, ast: 0.32, stl: 1.334, blk: 4.838, tpm: -0.654, fgImpact: 0.264, ftImpact: -1.934, to: 0.105 } },
          { name: "BJ Ranson", min: 34, pts: 12, reb: 5, ast: 0, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 12, ftm: 2, fta: 3, composite: 0.57, zScores: { pts: 0.693, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -1.078, ftImpact: -0.214, to: -0.68 } },
          { name: "Khaafiq Myers", min: 37, pts: 16, reb: 6, ast: 6, stl: 3, blk: 0, to: 4, tpm: 1, fgm: 6, fga: 15, ftm: 3, fta: 4, composite: 4.21, zScores: { pts: 1.275, reb: 1.009, ast: 2.408, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: -0.544, ftImpact: 0.216, to: -2.251 } },
          { name: "Jaiden Glover-Toscano", min: 38, pts: 23, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 17, ftm: 7, fta: 9, composite: 4.37, zScores: { pts: 2.294, reb: -0.415, ast: 0.842, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -0.456, ftImpact: 0.862, to: -0.68 } },
          { name: "Keoni Sacco", min: 4, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.96, zScores: { pts: -0.908, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -0.645, to: 0.89 } },
          { name: "Donovan Flamer", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Mekai Johnson", min: 20, pts: 5, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 3, composite: 0.73, zScores: { pts: -0.325, reb: 0.653, ast: -0.724, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: -0.214, to: 0.89 } },
          { name: "Logan Carey", min: 17, pts: 2, reb: 0, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.19, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Owen Verna", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401920763",
      line: "Middle Tennessee Blue Raiders 65 @ Belmont Bruins 71 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MTSU", name: "Middle Tennessee Blue Raiders", score: 65,
        players: [

        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: 71,
        players: [
          { name: "Vincent Neugebauer", min: 23, pts: 2, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: 0.32, zScores: { pts: -0.762, reb: 0.653, ast: 1.364, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.27, ftImpact: -1.075, to: 0.89 } },
          { name: "Ethan Sage", min: 30, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.34, zScores: { pts: -0.325, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.181, ftImpact: 0, to: 0.89 } },
          { name: "Matthew Zobrist", min: 31, pts: 17, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 3, composite: 5.45, zScores: { pts: 1.421, reb: -0.415, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 1.96, ftImpact: -0.214, to: 0.105 } },
          { name: "Jabez Jenkins", min: 31, pts: 15, reb: 5, ast: 2, stl: 4, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 3, composite: 4.78, zScores: { pts: 1.13, reb: 0.653, ast: 0.32, stl: 3.37, blk: -0.448, tpm: 0.193, fgImpact: 1.244, ftImpact: -0.214, to: -1.466 } },
          { name: "Isaiah West", min: 30, pts: 2, reb: 5, ast: 4, stl: 0, blk: 1, to: 5, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.76, zScores: { pts: -0.762, reb: 0.653, ast: 1.364, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0.861, to: -3.036 } },
          { name: "Charlie Gersmehl", min: 5, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.44, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Kayden Fish", min: 14, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 5, composite: -1.06, zScores: { pts: 0.257, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.622, ftImpact: -0.859, to: 0.105 } },
          { name: "Aleksa Ristic", min: 12, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 4, composite: -5, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0.216, to: -1.466 } },
          { name: "Cooper Haynes", min: 24, pts: 18, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 3.56, zScores: { pts: 1.566, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 3.581, fgImpact: 1.244, ftImpact: -0.645, to: 0.105 } }
        ]
      }
    },
      {
      id: "401917559",
      line: "Florida Gulf Coast Eagles 67 @ Pepperdine Waves 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FGCU", name: "Florida Gulf Coast Eagles", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 75,
        players: [
          { name: "Petar Majstorovic", min: 34, pts: 14, reb: 7, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 8, fta: 15, composite: -4.54, zScores: { pts: 0.984, reb: 1.365, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.167, ftImpact: -4.083, to: -0.68 } },
          { name: "Anthony Robinson", min: 33, pts: 16, reb: 8, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 4, fta: 5, composite: 3.89, zScores: { pts: 1.275, reb: 1.721, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 2.675, ftImpact: 0.646, to: 0.105 } },
          { name: "Evan Haywood", min: 30, pts: 13, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 5, fta: 6, composite: 1.91, zScores: { pts: 0.839, reb: 1.009, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.809, ftImpact: 1.077, to: 0.105 } },
          { name: "Jahari Williamson", min: 36, pts: 11, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 3, composite: 3.47, zScores: { pts: 0.548, reb: 0.297, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.264, ftImpact: 1.291, to: 0.89 } },
          { name: "Will McClendon", min: 29, pts: 14, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 3, fta: 4, composite: 3.24, zScores: { pts: 0.984, reb: 1.009, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: -0.363, ftImpact: 0.216, to: -0.68 } },
          { name: "Oliver Kanden", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Alex Constanza", min: 7, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: -1.466 } },
          { name: "Dontae Russo-Nance", min: 23, pts: 2, reb: 7, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 3, composite: -2.33, zScores: { pts: -0.762, reb: 1.365, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: -0.214, to: -0.68 } },
          { name: "Anto Balian", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0.861, to: 0.89 } }
        ]
      }
    },
      {
      id: "401911350",
      line: "Santa Clara Broncos 78 @ Grand Canyon Lopes 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 78,
        players: [
          { name: "Elijah Mahi", min: 24, pts: 6, reb: 1, ast: 2, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.18, reb: -0.771, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.809, ftImpact: 0, to: -1.466 } },
          { name: "Sidi Gueye", min: 19, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.03, zScores: { pts: -0.471, reb: 0.653, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.105 } },
          { name: "Brad Longcor III", min: 29, pts: 14, reb: 1, ast: 2, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 13, ftm: 3, fta: 4, composite: -1.18, zScores: { pts: 0.984, reb: -0.771, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: -1.436, ftImpact: 0.216, to: -2.251 } },
          { name: "KJ Cochran", min: 32, pts: 18, reb: 7, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 12, ftm: 6, fta: 8, composite: 2.33, zScores: { pts: 1.566, reb: 1.365, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: -0.275, ftImpact: 0.432, to: -1.466 } },
          { name: "Jake Ensminger", min: 21, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.616, reb: -0.415, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.088, ftImpact: 0, to: 0.105 } },
          { name: "Noah Badibanga", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Chris Tadjo", min: 12, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 4, composite: -4.58, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: -1.29, to: -0.68 } },
          { name: "Alex Ensor", min: 6, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.28, zScores: { pts: -0.471, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: 0, to: 0.89 } },
          { name: "Francis Chukwudebelu", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Thierry Darlan", min: 26, pts: 11, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 4.45, zScores: { pts: 0.548, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: -0.093, ftImpact: 0.861, to: 0.105 } },
          { name: "David Castillo", min: 27, pts: 14, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 5, fta: 8, composite: 2.85, zScores: { pts: 0.984, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: 0.71, ftImpact: -1.074, to: 0.89 } }
        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 83,
        players: [
          { name: "Blake Barkley", min: 15, pts: 2, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.762, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 0, to: 0.105 } },
          { name: "Efe Demirel", min: 29, pts: 22, reb: 6, ast: 0, stl: 1, blk: 2, to: 4, tpm: 0, fgm: 6, fga: 6, ftm: 10, fta: 12, composite: 6.87, zScores: { pts: 2.149, reb: 1.009, ast: -0.724, stl: 0.316, blk: 2.195, tpm: -0.654, fgImpact: 2.675, ftImpact: 2.154, to: -2.251 } },
          { name: "Jaden Henley", min: 29, pts: 18, reb: 7, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 10, ftm: 7, fta: 10, composite: 3.38, zScores: { pts: 1.566, reb: 1.365, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.441, ftImpact: -0.213, to: -0.68 } },
          { name: "Tre Holloman", min: 36, pts: 12, reb: 5, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 4.62, zScores: { pts: 0.693, reb: 0.653, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.04, fgImpact: -0.721, ftImpact: 0.861, to: 0.89 } },
          { name: "Dylan Darling", min: 30, pts: 9, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 6, fta: 8, composite: -0.35, zScores: { pts: 0.257, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 0.193, fgImpact: -1.701, ftImpact: 0.432, to: -0.68 } },
          { name: "Amarion Dickerson", min: 24, pts: 7, reb: 3, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: 1.59, zScores: { pts: -0.034, reb: -0.059, ast: 1.364, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.539, ftImpact: 0.216, to: 0.105 } },
          { name: "Tyler Behrend", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.46, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Micah Tucker", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.105 } },
          { name: "Jaden Zimmerman", min: 13, pts: 11, reb: 0, ast: 0, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.16, zScores: { pts: 0.548, reb: -1.127, ast: -0.724, stl: 2.352, blk: -0.448, tpm: 1.887, fgImpact: 0.353, ftImpact: 0, to: -0.68 } },
          { name: "Caleb Shaw", min: 11, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: -0.762, reb: 0.297, ast: 0.842, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909777",
      line: "Purdue Boilermakers 43 @ Iowa State Cyclones 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 43,
        players: [
          { name: "Caden Pierce", min: 21, pts: 6, reb: 3, ast: 1, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.46, zScores: { pts: -0.18, reb: -0.059, ast: -0.202, stl: 0.316, blk: 2.195, tpm: 1.04, fgImpact: -0.181, ftImpact: 0, to: -1.466 } },
          { name: "Daniel Jacobsen", min: 27, pts: 6, reb: 7, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.42, zScores: { pts: -0.18, reb: 1.365, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 1.338, ftImpact: 0, to: 0.105 } },
          { name: "Luke Ertel", min: 30, pts: 12, reb: 2, ast: 6, stl: 0, blk: 0, to: 3, tpm: 4, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.8, zScores: { pts: 0.693, reb: -0.415, ast: 2.408, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: -0.005, ftImpact: 0, to: -1.466 } },
          { name: "C.J. Cox", min: 22, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.325, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.897, ftImpact: 0, to: 0.89 } },
          { name: "Antione West Jr", min: 24, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 12, ftm: 0, fta: 0, composite: -7.19, zScores: { pts: -0.762, reb: -0.771, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -3.489, ftImpact: 0, to: -0.68 } },
          { name: "Enzo Shahrvin", min: 7, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.43, zScores: { pts: -1.053, reb: 0.297, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Raleigh Burgess", min: 6, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -1.053, reb: -0.415, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Omer Mayer", min: 15, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -1.053, reb: -0.415, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Jacob Webber", min: 8, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.18, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.534, ftImpact: 0, to: 0.105 } },
          { name: "Jack Benter", min: 20, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -0.616, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: 0, to: -0.68 } },
          { name: "Gicarri Harris", min: 20, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3, zScores: { pts: -0.616, reb: -0.415, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.627, ftImpact: 0, to: -0.68 } }
        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 69,
        players: [
          { name: "Dominykas Pleta", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Tre Singleton", min: 37, pts: 15, reb: 6, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 4.88, zScores: { pts: 1.13, reb: 1.009, ast: 0.842, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 1.244, ftImpact: 0.43, to: -0.68 } },
          { name: "Ryan Prather Jr.", min: 27, pts: 6, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 12, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.18, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -1.882, ftImpact: 0, to: 0.105 } },
          { name: "Tamin Lipsey", min: 30, pts: 7, reb: 4, ast: 2, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 5, composite: 3.06, zScores: { pts: -0.034, reb: 0.297, ast: 0.32, stl: 3.37, blk: -0.448, tpm: -0.654, fgImpact: 0.176, ftImpact: -0.859, to: 0.89 } },
          { name: "Leon Bond III", min: 32, pts: 15, reb: 3, ast: 0, stl: 2, blk: 1, to: 0, tpm: 2, fgm: 6, fga: 7, ftm: 1, fta: 1, composite: 7.23, zScores: { pts: 1.13, reb: -0.059, ast: -0.724, stl: 1.334, blk: 0.873, tpm: 1.04, fgImpact: 2.318, ftImpact: 0.43, to: 0.89 } },
          { name: "Taj Manning", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.89 } },
          { name: "Blake Buchanan", min: 27, pts: 8, reb: 7, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 0, fta: 2, composite: 1.97, zScores: { pts: 0.111, reb: 1.365, ast: 1.886, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: -0.363, ftImpact: -2.15, to: 0.89 } },
          { name: "Jaquan Johnson", min: 10, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -4.71, zScores: { pts: -0.762, reb: -1.127, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: -1.075, to: 0.89 } },
          { name: "Jamarion Batemon", min: 21, pts: 12, reb: 0, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 3.64, zScores: { pts: 0.693, reb: -1.127, ast: 1.364, stl: 0.316, blk: -0.448, tpm: 1.887, fgImpact: 0.71, ftImpact: -0.645, to: 0.89 } }
        ]
      }
    },
      {
      id: "401909547",
      line: "Xavier Musketeers 81 @ Cincinnati Bearcats 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Xav", name: "Xavier Musketeers", score: 81,
        players: [
          { name: "Gabriel Pozzato", min: 14, pts: 3, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 3, composite: -3.55, zScores: { pts: -0.616, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.27, ftImpact: -1.72, to: 0.105 } },
          { name: "Jovan Milicevic", min: 28, pts: 20, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 7, fga: 14, ftm: 2, fta: 4, composite: 3.49, zScores: { pts: 1.858, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 0.617, ftImpact: -1.29, to: 0.105 } },
          { name: "Mike Nwoko", min: 19, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: -4.84, zScores: { pts: -0.034, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.176, ftImpact: 0.216, to: -2.251 } },
          { name: "Ruben Dominguez", min: 26, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: 0.693, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 2.734, fgImpact: 1.426, ftImpact: 0, to: -0.68 } },
          { name: "Kalek House", min: 20, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -3.42, zScores: { pts: -0.616, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: -0.645, to: 0.89 } },
          { name: "Rolyns Aligbe", min: 10, pts: 1, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.61, zScores: { pts: -0.908, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: -0.645, to: 0.89 } },
          { name: "Nikos Chitikoudis", min: 15, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.627, ftImpact: 0, to: 0.89 } },
          { name: "Filip Borovicanin", min: 27, pts: 6, reb: 6, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 3, composite: 2.95, zScores: { pts: -0.18, reb: 1.009, ast: 2.408, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.181, ftImpact: -0.214, to: 0.89 } },
          { name: "Tru Washington", min: 28, pts: 16, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 5, fta: 7, composite: 3.21, zScores: { pts: 1.275, reb: 1.365, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.083, ftImpact: 0.002, to: 0.105 } },
          { name: "Chance Westry", min: 13, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 2.25, zScores: { pts: 0.548, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.093, ftImpact: 1.722, to: 0.105 } }
        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 95,
        players: [
          { name: "Adlan Elamin", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.32, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0, to: 0.105 } },
          { name: "Tyler Tejada", min: 36, pts: 34, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 11, fga: 17, ftm: 7, fta: 7, composite: 14.05, zScores: { pts: 3.895, reb: 1.009, ast: 0.842, stl: -0.702, blk: -0.448, tpm: 3.581, fgImpact: 2.758, ftImpact: 3.013, to: 0.105 } },
          { name: "Jayden Hastings", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.8, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Elijah Perryman", min: 17, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.325, reb: -0.771, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 0.534, ftImpact: 0, to: -0.68 } },
          { name: "MJ Collins Jr.", min: 29, pts: 18, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 9, ftm: 4, fta: 4, composite: 5.05, zScores: { pts: 1.566, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 1.602, ftImpact: 1.722, to: 0.89 } },
          { name: "David Iweze", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.053, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Amani Lyles", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } },
          { name: "Riley Allenspach", min: 22, pts: 12, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 3, ftm: 5, fta: 6, composite: 2.49, zScores: { pts: 0.693, reb: -0.059, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: 1.338, ftImpact: 1.077, to: 0.105 } },
          { name: "Trevian Carson", min: 18, pts: 8, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.03, zScores: { pts: 0.111, reb: 0.297, ast: -0.724, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 1.338, ftImpact: 0, to: 0.105 } },
          { name: "Eric Mahaffey", min: 12, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.06, zScores: { pts: -0.325, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.446, ftImpact: 0.861, to: 0.89 } },
          { name: "Tylen Riley", min: 23, pts: 11, reb: 3, ast: 6, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 6, fta: 7, composite: 3.44, zScores: { pts: 0.548, reb: -0.059, ast: 2.408, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.897, ftImpact: 1.507, to: 0.89 } },
          { name: "Myles Colvin", min: 12, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401929193",
      line: "Southern Miss Golden Eagles 85 @ Oregon State Beavers 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USM", name: "Southern Miss Golden Eagles", score: 85,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 99,
        players: [
          { name: "DeShawn Gory", min: 36, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: -0.35, zScores: { pts: 0.257, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.264, ftImpact: 0.216, to: 0.105 } },
          { name: "Xavion Staton", min: 20, pts: 5, reb: 7, ast: 0, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 6, composite: -0.23, zScores: { pts: -0.325, reb: 1.365, ast: -0.724, stl: -0.702, blk: 4.838, tpm: -0.654, fgImpact: -0.627, ftImpact: -1.934, to: -1.466 } },
          { name: "Dennis Evans", min: 17, pts: 7, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 5, fta: 6, composite: 0.76, zScores: { pts: -0.034, reb: -0.415, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.446, ftImpact: 1.077, to: 0.89 } },
          { name: "Josiah Lake II", min: 29, pts: 19, reb: 3, ast: 6, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 13, fta: 15, composite: 7.32, zScores: { pts: 1.712, reb: -0.059, ast: 2.408, stl: 1.334, blk: -0.448, tpm: -0.654, fgImpact: 0.264, ftImpact: 3.445, to: -0.68 } },
          { name: "Daniel Freitag", min: 36, pts: 43, reb: 5, ast: 1, stl: 5, blk: 0, to: 5, tpm: 6, fgm: 10, fga: 14, ftm: 17, fta: 19, composite: 19.18, zScores: { pts: 5.205, reb: 0.653, ast: -0.202, stl: 4.389, blk: -0.448, tpm: 4.428, fgImpact: 3.028, ftImpact: 5.167, to: -3.036 } },
          { name: "Peteris Pinnis", min: 12, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.762, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0, to: 0.105 } },
          { name: "Jemai Lake", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.762, reb: -1.127, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Chris Johnson", min: 28, pts: 12, reb: 12, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: 2.15, zScores: { pts: 0.693, reb: 3.145, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.005, ftImpact: -0.859, to: -0.68 } },
          { name: "Legend Smiley", min: 14, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -1.053, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.789, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401917380",
      line: "Cal Poly Mustangs 56 @ UC Santa Barbara Gauchos 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CP", name: "Cal Poly Mustangs", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 72,
        players: [
          { name: "Eric Dibami", min: 23, pts: 9, reb: 9, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: 3.54, zScores: { pts: 0.257, reb: 2.077, ast: 0.32, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0.264, ftImpact: 0.216, to: 0.89 } },
          { name: "Marvin McGhee IV", min: 22, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -0.762, reb: 0.297, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.985, ftImpact: 0, to: 0.105 } },
          { name: "CJ Shaw", min: 31, pts: 19, reb: 3, ast: 2, stl: 2, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 15, ftm: 0, fta: 1, composite: 4.94, zScores: { pts: 1.712, reb: -0.059, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 3.581, fgImpact: 0.259, ftImpact: -1.075, to: -0.68 } },
          { name: "Miro Little", min: 29, pts: 12, reb: 5, ast: 5, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 10, ftm: 4, fta: 5, composite: 2.71, zScores: { pts: 0.693, reb: 0.653, ast: 1.886, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -1.167, ftImpact: 0.646, to: 0.105 } },
          { name: "Aidan Mahaney", min: 29, pts: 11, reb: 1, ast: 2, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 2.31, zScores: { pts: 0.548, reb: -0.771, ast: 0.32, stl: 1.334, blk: -0.448, tpm: 1.887, fgImpact: -1.524, ftImpact: 0.861, to: 0.105 } },
          { name: "Declan Duru Jr.", min: 8, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.56, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.446, ftImpact: 0.861, to: 0.89 } },
          { name: "Michael Simcoe", min: 8, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.96, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0.861, to: 0.89 } },
          { name: "Antonio Chol", min: 12, pts: 3, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.616, reb: 0.297, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: 0.105 } },
          { name: "Jordan Charles", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Luke Zuffelato", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Viljami Vartiainen", min: 9, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.053, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.073, ftImpact: 0, to: 0.89 } },
          { name: "RJ Smith", min: 27, pts: 10, reb: 6, ast: 2, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: 0.402, reb: 1.009, ast: 0.32, stl: -0.702, blk: 0.873, tpm: 1.04, fgImpact: 0.353, ftImpact: 0, to: -0.68 } }
        ]
      }
    },
      {
      id: "401911474",
      line: "Seattle U Redhawks 73 @ San José State Spartans 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 73,
        players: [
          { name: "Will Heimbrodt", min: 33, pts: 11, reb: 12, ast: 1, stl: 4, blk: 2, to: 7, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 6, composite: 1.86, zScores: { pts: 0.548, reb: 3.145, ast: -0.202, stl: 3.37, blk: 2.195, tpm: -0.654, fgImpact: -0.005, ftImpact: -1.934, to: -4.607 } },
          { name: "Halvine Dzellat", min: 29, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: 0.111, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.353, ftImpact: 0, to: -0.68 } },
          { name: "Jaden Bailes", min: 26, pts: 8, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 0.91, zScores: { pts: 0.111, reb: 1.009, ast: 1.364, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.524, ftImpact: 0.861, to: 0.89 } },
          { name: "Tyler Boston", min: 35, pts: 5, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -3.67, zScores: { pts: -0.325, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -1.612, ftImpact: -0.645, to: 0.105 } },
          { name: "Mason Williams", min: 28, pts: 25, reb: 7, ast: 3, stl: 2, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 15, ftm: 9, fta: 9, composite: 12.38, zScores: { pts: 2.585, reb: 1.365, ast: 0.842, stl: 1.334, blk: 0.873, tpm: 2.734, fgImpact: -0.544, ftImpact: 3.874, to: -0.68 } },
          { name: "Ray Adams", min: 12, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -0.762, reb: -0.415, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: 0.89 } },
          { name: "Tomas Thrastarson", min: 4, pts: 0, reb: 0, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.08, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Ladji Coulibaly", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.89 } },
          { name: "Amare Larane", min: 16, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 1, fta: 4, composite: -1.9, zScores: { pts: 0.257, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.98, ftImpact: -2.795, to: -0.68 } },
          { name: "Kaden Hansen", min: 6, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.325, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.176, ftImpact: 0, to: 0.89 } }
        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: 62,
        players: [
          { name: "KJ Martin Jr.", min: 20, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -1.053, reb: 0.297, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -2.504, ftImpact: 0, to: 0.105 } },
          { name: "Robert Vaihola", min: 27, pts: 14, reb: 10, ast: 3, stl: 2, blk: 1, to: 5, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 6, composite: 3.86, zScores: { pts: 0.984, reb: 2.433, ast: 0.842, stl: 1.334, blk: 0.873, tpm: -0.654, fgImpact: 1.514, ftImpact: -0.429, to: -3.036 } },
          { name: "Joey Chammaa", min: 38, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 11, ftm: 7, fta: 9, composite: 2.93, zScores: { pts: 2.003, reb: -0.059, ast: -0.202, stl: 0.316, blk: -0.448, tpm: 1.04, fgImpact: 0.887, ftImpact: 0.862, to: -1.466 } },
          { name: "JaVaughn Hannah", min: 24, pts: 8, reb: 4, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: 0.111, reb: 0.297, ast: -0.724, stl: 2.352, blk: -0.448, tpm: -0.654, fgImpact: 1.068, ftImpact: 0, to: -0.68 } },
          { name: "Mekhi Mason", min: 29, pts: 6, reb: 2, ast: 4, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -1.8, zScores: { pts: -0.18, reb: -0.415, ast: 1.364, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.897, ftImpact: -1.29, to: 0.105 } },
          { name: "Zine Eddine Bedri", min: 11, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 1, composite: -4.1, zScores: { pts: -0.471, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.897, ftImpact: -1.075, to: 0.105 } },
          { name: "Mookie Cook", min: 23, pts: 4, reb: 6, ast: 1, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 0.42, zScores: { pts: -0.471, reb: 1.009, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.627, ftImpact: 0.861, to: -0.68 } },
          { name: "Oliver Kullamae", min: 26, pts: 5, reb: 3, ast: 3, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.05, zScores: { pts: -0.325, reb: -0.059, ast: 0.842, stl: 2.352, blk: -0.448, tpm: 0.193, fgImpact: 0.176, ftImpact: 0, to: -0.68 } },
          { name: "Rokiem Green", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.715, ftImpact: 0, to: 0.89 } }
        ]
      }
    },
      {
      id: "401917384",
      line: "UC San Diego Tritons 57 @ UC Irvine Anteaters 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 57,
        players: [
          { name: "Jake Holmes", min: 16, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 1, composite: -6.17, zScores: { pts: -0.616, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.343, ftImpact: -1.075, to: -0.68 } },
          { name: "Jaden Vance", min: 31, pts: 16, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 5, ftm: 5, fta: 6, composite: 4.47, zScores: { pts: 1.275, reb: 1.365, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 1.887, fgImpact: 1.426, ftImpact: 1.077, to: -0.68 } },
          { name: "Leo Beath", min: 27, pts: 11, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 14, ftm: 2, fta: 2, composite: 1.07, zScores: { pts: 0.548, reb: 1.721, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.794, ftImpact: 0.861, to: 0.89 } },
          { name: "Tom Beattie", min: 26, pts: 4, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.471, reb: 0.653, ast: 0.32, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.539, ftImpact: 0, to: -0.68 } },
          { name: "Treysen Eaglestaff", min: 27, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -6.38, zScores: { pts: -0.471, reb: -0.415, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -1.701, ftImpact: -0.645, to: -1.466 } },
          { name: "Olavi Suutela", min: 12, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -0.325, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.539, ftImpact: 0, to: -0.68 } },
          { name: "Cade Pendleton", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: -1.053, reb: -1.127, ast: -0.202, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.89 } },
          { name: "Dimitrije Vukicevic", min: 13, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.07, zScores: { pts: -1.053, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Jordan Johnson", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.616, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: 0.446, ftImpact: 0, to: 0.89 } },
          { name: "Alex Chaikin", min: 26, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.38, zScores: { pts: 0.257, reb: 0.653, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.093, ftImpact: 0.861, to: -0.68 } },
          { name: "Kayde Dotson", min: 16, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -0.762, reb: -0.059, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.088, ftImpact: 0, to: -0.68 } },
          { name: "Aidan Burke", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } }
        ]
      },
      home: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 77,
        players: [

        ]
      }
    },
      {
      id: "401909765",
      line: "Colorado State Rams 60 @ Colorado Buffaloes 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ColSt", name: "Colorado State Rams", score: 60,
        players: [
          { name: "Kyle Jorgensen", min: 32, pts: 5, reb: 6, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 2, composite: -2.27, zScores: { pts: -0.325, reb: 1.009, ast: -0.724, stl: -0.702, blk: 0.873, tpm: 0.193, fgImpact: -2.774, ftImpact: 0.861, to: -0.68 } },
          { name: "Carey Booth", min: 23, pts: 3, reb: 5, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.55, zScores: { pts: -0.616, reb: 0.653, ast: -0.724, stl: -0.702, blk: 0.873, tpm: -0.654, fgImpact: -0.27, ftImpact: -0.645, to: -1.466 } },
          { name: "Justin Menard", min: 14, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -0.616, reb: -0.771, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 0.193, fgImpact: -0.27, ftImpact: 0, to: -0.68 } },
          { name: "Josh Pascarelli", min: 30, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: -0.325, reb: -0.415, ast: 0.32, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -1.343, ftImpact: 0.861, to: 0.89 } },
          { name: "Jase Butler", min: 32, pts: 14, reb: 5, ast: 1, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: 0.984, reb: 0.653, ast: -0.202, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: 0.887, ftImpact: 0, to: -1.466 } },
          { name: "Eric Fiedler", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -1.053, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Rashaan Mbemba", min: 11, pts: 5, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -1.25, zScores: { pts: -0.325, reb: -0.059, ast: -0.202, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.892, ftImpact: -0.645, to: 0.89 } },
          { name: "Pops Dunson", min: 24, pts: 10, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 6, fta: 7, composite: -0.57, zScores: { pts: 0.402, reb: -0.771, ast: -0.202, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: -1.612, ftImpact: 1.507, to: 0.89 } },
          { name: "Jojo McIver", min: 26, pts: 15, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 11, fta: 12, composite: 5.42, zScores: { pts: 1.13, reb: -0.415, ast: -0.202, stl: 0.316, blk: 0.873, tpm: -0.654, fgImpact: -0.181, ftImpact: 3.659, to: 0.89 } }
        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 75,
        players: [
          { name: "Noah Feddersen", min: 24, pts: 7, reb: 5, ast: 1, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -0.16, zScores: { pts: -0.034, reb: 0.653, ast: -0.202, stl: -0.702, blk: 2.195, tpm: -0.654, fgImpact: -0.093, ftImpact: -0.645, to: -0.68 } },
          { name: "Alex Dickeson", min: 31, pts: 8, reb: 8, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 2.47, zScores: { pts: 0.111, reb: 1.721, ast: 0.32, stl: -0.702, blk: -0.448, tpm: 1.04, fgImpact: -0.539, ftImpact: 0.861, to: 0.105 } },
          { name: "Josiah Sanders", min: 29, pts: 12, reb: 4, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 1.89, zScores: { pts: 0.693, reb: 0.297, ast: 1.364, stl: 0.316, blk: -0.448, tpm: -0.654, fgImpact: 0.353, ftImpact: 0.646, to: -0.68 } },
          { name: "Jalin Holland", min: 32, pts: 6, reb: 7, ast: 0, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 4.35, zScores: { pts: -0.18, reb: 1.365, ast: -0.724, stl: 2.352, blk: 2.195, tpm: -0.654, fgImpact: -0.181, ftImpact: 0.861, to: -0.68 } },
          { name: "Barrington Hargress", min: 32, pts: 13, reb: 3, ast: 7, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 6, fta: 6, composite: 4.86, zScores: { pts: 0.839, reb: -0.059, ast: 2.93, stl: 0.316, blk: -0.448, tpm: 0.193, fgImpact: -0.809, ftImpact: 2.582, to: -0.68 } },
          { name: "Goc Malual", min: 8, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.471, reb: -0.771, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.534, ftImpact: 0, to: 0.89 } },
          { name: "David Gomez", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -1.053, reb: -1.127, ast: -0.724, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: -0.358, ftImpact: 0, to: 0.105 } },
          { name: "Justin Neely", min: 20, pts: 16, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 6, fta: 6, composite: 4.64, zScores: { pts: 1.275, reb: 1.365, ast: 0.32, stl: -0.702, blk: -0.448, tpm: -0.654, fgImpact: 0.799, ftImpact: 2.582, to: 0.105 } },
          { name: "Ian Inman", min: 18, pts: 9, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 2.8, zScores: { pts: 0.257, reb: -0.415, ast: -0.202, stl: 0.316, blk: 0.873, tpm: 1.887, fgImpact: -0.809, ftImpact: 0, to: 0.89 } }
        ]
      }
    }
    ]
  },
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
          { name: "Jordan Scott", min: 30, pts: 10, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 3, composite: 3.36, zScores: { pts: 0.47, reb: 1.722, ast: -0.245, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: -0.284, ftImpact: -0.296, to: -0.115 } },
          { name: "Coen Carr", min: 16, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -2.26, zScores: { pts: -0.298, reb: -1.093, ast: -0.768, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: 0.769, ftImpact: -1.244, to: -0.115 } },
          { name: "Anton Bonke", min: 16, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 4, composite: -6.61, zScores: { pts: -0.759, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: -1.54, to: -1.047 } },
          { name: "Jasiah Jervis", min: 25, pts: 13, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 3.26, zScores: { pts: 0.931, reb: -0.741, ast: -0.768, stl: 0.346, blk: 0.962, tpm: 1.782, fgImpact: -1.014, ftImpact: 0.947, to: 0.816 } },
          { name: "Jeremy Fears Jr.", min: 34, pts: 23, reb: 4, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 8, ftm: 10, fta: 12, composite: 10.51, zScores: { pts: 2.468, reb: 0.315, ast: 2.889, stl: 2.35, blk: -0.468, tpm: 0.178, fgImpact: 1.579, ftImpact: 2.249, to: -1.047 } },
          { name: "Cam Ward", min: 27, pts: 7, reb: 7, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: 4.96, zScores: { pts: 0.009, reb: 1.37, ast: -0.245, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: 0.425, ftImpact: 0.474, to: 0.816 } },
          { name: "Kaleb Glenn", min: 14, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.19, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: -2.488, to: 0.816 } },
          { name: "Ethan Taylor", min: 15, pts: 11, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 3, composite: 0.55, zScores: { pts: 0.624, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 1.174, ftImpact: 1.421, to: -0.115 } },
          { name: "Carlos Medlock Jr.", min: 8, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -0.298, reb: -0.741, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.325, ftImpact: 0, to: 0.816 } },
          { name: "Kur Teng", min: 15, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -1.066, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.094, ftImpact: 0, to: 0.816 } }
        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 66,
        players: [
          { name: "Tomislav Buljan", min: 26, pts: 11, reb: 11, ast: 0, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 2.54, zScores: { pts: 0.624, reb: 2.778, ast: -0.768, stl: 0.346, blk: 0.962, tpm: 0.178, fgImpact: 0.06, ftImpact: -0.593, to: -1.047 } },
          { name: "Baba Oladotun", min: 22, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 10, ftm: 3, fta: 3, composite: -1.16, zScores: { pts: 0.624, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.649, ftImpact: 1.421, to: -1.047 } },
          { name: "Pharrel Payne", min: 37, pts: 16, reb: 10, ast: 2, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 8, fta: 15, composite: -0.31, zScores: { pts: 1.393, reb: 2.426, ast: 0.277, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: 0.445, ftImpact: -4.917, to: -1.047 } },
          { name: "Mike McNair Jr.", min: 37, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.26, zScores: { pts: 0.163, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -0.325, ftImpact: 0.947, to: -1.047 } },
          { name: "Bishop Boswell", min: 23, pts: 2, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -2.6, zScores: { pts: -0.759, reb: -0.741, ast: 0.277, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.458, ftImpact: 0.947, to: -0.115 } },
          { name: "Adama Tambedou", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.69, zScores: { pts: -0.913, reb: -0.741, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: -0.77, to: 0.816 } },
          { name: "Robert Jennings II", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.759, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Andre Mills", min: 13, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 1, fta: 2, composite: -4.89, zScores: { pts: -0.144, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.054, ftImpact: -0.77, to: -0.115 } },
          { name: "Kaden House", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "DJ Wagner", min: 22, pts: 9, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 4, composite: -2.68, zScores: { pts: 0.317, reb: 0.315, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.06, ftImpact: -1.54, to: -0.115 } }
        ]
      }
    },
      {
      id: "401921743",
      line: "Utah State Aggies @ BYU Cougars (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "UtSt", name: "Utah State Aggies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "BYU", name: "BYU Cougars", score: null,
        players: [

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
          { name: "Braden Huff", min: 26, pts: 19, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 11, ftm: 3, fta: 3, composite: 6.08, zScores: { pts: 1.854, reb: 0.315, ast: 2.367, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 1.983, ftImpact: 1.421, to: -0.115 } },
          { name: "Massamba Diop", min: 28, pts: 14, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 0, fta: 4, composite: -0.3, zScores: { pts: 1.085, reb: 1.37, ast: -0.245, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 1.963, ftImpact: -4.975, to: 0.816 } },
          { name: "Davis Fogle", min: 25, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -3.24, zScores: { pts: -0.144, reb: 1.018, ast: 0.277, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.054, ftImpact: -1.54, to: -1.047 } },
          { name: "Xaivian Lee", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.54, zScores: { pts: -0.144, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.769, ftImpact: 0, to: 0.816 } },
          { name: "Isiah Harwell", min: 29, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 4, fta: 7, composite: 2.83, zScores: { pts: 1.393, reb: 0.315, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 2.583, fgImpact: 0.445, ftImpact: -1.837, to: 0.816 } },
          { name: "Parker Jefferson", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.12, zScores: { pts: -0.913, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: -0.77, to: 0.816 } },
          { name: "Luca Foster", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: -0.115 } },
          { name: "Izan Almansa", min: 21, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 0.43, zScores: { pts: 0.778, reb: -0.389, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.304, ftImpact: 1.125, to: -0.115 } },
          { name: "Sam Funches", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Chauncey Wiggins", min: 20, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.46, zScores: { pts: -0.605, reb: -0.037, ast: -0.768, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Nathan De Sousa", min: 18, pts: 7, reb: 0, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 3, composite: -0.69, zScores: { pts: 0.009, reb: -1.093, ast: 0.8, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.04, ftImpact: 1.421, to: -0.115 } },
          { name: "Juwan Ekanga", min: 4, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.759, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Alonzo Metz", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } }
        ]
      }
    },
      {
      id: "401920300",
      line: "Cal State Northridge Matadors @ Fresno State Bulldogs (2:39 - 2nd)",
      completed: false,
      statusText: "2:39 - 2nd",
      away: {
        abbr: "CSUN", name: "Cal State Northridge Matadors", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: null,
        players: [

        ]
      }
    },
      {
      id: "401926120",
      line: "Prairie View A&M Panthers @ Pepperdine Waves (5:42 - 2nd)",
      completed: false,
      statusText: "5:42 - 2nd",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Pepp", name: "Pepperdine Waves", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917564",
      line: "New Mexico State Aggies @ Saint Mary's Gaels (17:37 - 2nd)",
      completed: false,
      statusText: "17:37 - 2nd",
      away: {
        abbr: "NMSU", name: "New Mexico State Aggies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911461",
      line: "Loyola Marymount Lions @ Nevada Wolf Pack (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: null,
        players: [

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
          { name: "Brenen Lorient", min: 25, pts: 4, reb: 6, ast: 2, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 2, composite: -3.2, zScores: { pts: -0.452, reb: 1.018, ast: 0.277, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: -0.689, ftImpact: -2.488, to: -1.978 } },
          { name: "Mouhamed Sylla", min: 22, pts: 11, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 5.79, zScores: { pts: 0.624, reb: 2.074, ast: 0.8, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: 1.923, ftImpact: 0, to: -0.115 } },
          { name: "Miles Sadler", min: 32, pts: 22, reb: 2, ast: 9, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 3, fta: 3, composite: 9.33, zScores: { pts: 2.315, reb: -0.389, ast: 3.934, stl: 2.35, blk: -0.468, tpm: 1.782, fgImpact: -0.569, ftImpact: 1.421, to: -1.047 } },
          { name: "Seydou Traore", min: 22, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: -0.03, zScores: { pts: 0.624, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 1.559, ftImpact: -0.77, to: 0.816 } },
          { name: "Finley Bizjack", min: 17, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: 2.15, zScores: { pts: 0.317, reb: -0.037, ast: -0.245, stl: 1.348, blk: -0.468, tpm: 0.98, fgImpact: -1.034, ftImpact: 0.474, to: 0.816 } },
          { name: "Max Olejasz", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Javan Buchanan", min: 16, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.62, zScores: { pts: -0.144, reb: 1.018, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.04, ftImpact: -0.77, to: -1.047 } },
          { name: "Amadou Seini", min: 13, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.759, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Aliou Dioum", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Jelani McKoy", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Keonte Greybear", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.605, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "MJ Feenane", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Martin Somerville", min: 23, pts: 9, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 3, fta: 3, composite: 5.85, zScores: { pts: 0.317, reb: -0.037, ast: 0.8, stl: 2.35, blk: -0.468, tpm: 0.98, fgImpact: -0.325, ftImpact: 1.421, to: 0.816 } },
          { name: "Joson Sanon", min: 22, pts: 14, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 4.96, zScores: { pts: 1.085, reb: -0.389, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 2.583, fgImpact: 0.809, ftImpact: 0.947, to: 0.816 } }
        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: 59,
        players: [
          { name: "Akir Souare", min: 16, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.452, reb: -0.741, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.769, ftImpact: 0, to: -1.047 } },
          { name: "Baye Ndongo", min: 29, pts: 12, reb: 7, ast: 1, stl: 3, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 7.2, zScores: { pts: 0.778, reb: 1.37, ast: -0.245, stl: 2.35, blk: 2.392, tpm: -0.624, fgImpact: -0.284, ftImpact: 0.651, to: 0.816 } },
          { name: "Naithan George", min: 36, pts: 8, reb: 1, ast: 5, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -0.18, zScores: { pts: 0.163, reb: -0.741, ast: 1.845, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: -0.669, ftImpact: 0.947, to: -1.978 } },
          { name: "A'lahn Sumler", min: 22, pts: 5, reb: 0, ast: 2, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -7.32, zScores: { pts: -0.298, reb: -1.093, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.418, ftImpact: 0, to: -3.84 } },
          { name: "Jonathan Powell", min: 29, pts: 12, reb: 1, ast: 0, stl: 2, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 2.92, zScores: { pts: 0.778, reb: -0.741, ast: -0.768, stl: 1.348, blk: 0.962, tpm: 1.782, fgImpact: 0.445, ftImpact: -0.77, to: -0.115 } },
          { name: "Kraig Gilbert", min: 4, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -2.14, zScores: { pts: -0.144, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.769, ftImpact: -0.77, to: 0.816 } },
          { name: "Dominique Diomande", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.98, zScores: { pts: -1.066, reb: -0.741, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Chase Foster", min: 25, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.074, ftImpact: 0, to: 0.816 } },
          { name: "Armani Mighty", min: 7, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Macari Moore", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Jermal Jones", min: 3, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.452, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.769, ftImpact: 0, to: 0.816 } },
          { name: "Jalil Bethea", min: 18, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 3, composite: 0.87, zScores: { pts: -0.144, reb: -0.389, ast: -0.245, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: -1.074, ftImpact: 1.421, to: 0.816 } }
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
          { name: "Mohamed Sankhe", min: 18, pts: 0, reb: 7, ast: 1, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -4.72, zScores: { pts: -1.066, reb: 1.37, ast: -0.245, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: -2.488, to: -1.978 } },
          { name: "Ronnie Harrison", min: 24, pts: 13, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 4, fta: 4, composite: 2.64, zScores: { pts: 0.931, reb: 1.722, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.014, ftImpact: 1.895, to: 0.816 } },
          { name: "Lazerek Houston", min: 22, pts: 10, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 6, fta: 6, composite: 0.39, zScores: { pts: 0.47, reb: -0.037, ast: -0.245, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.783, ftImpact: 2.842, to: -0.115 } },
          { name: "Sebastian Akins", min: 28, pts: 16, reb: 5, ast: 5, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 8, fga: 16, ftm: 0, fta: 0, composite: 1.41, zScores: { pts: 1.393, reb: 0.667, ast: 1.845, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.16, ftImpact: 0, to: -2.909 } },
          { name: "Jaylen Harrell", min: 27, pts: 8, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 2, fta: 2, composite: 2.14, zScores: { pts: 0.163, reb: 0.315, ast: -0.245, stl: 2.35, blk: -0.468, tpm: 0.98, fgImpact: -1.783, ftImpact: 0.947, to: -0.115 } },
          { name: "Tyler Kropp", min: 15, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.759, reb: 1.018, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: -0.115 } },
          { name: "Ladji Dembele", min: 9, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.72, zScores: { pts: -0.759, reb: 0.315, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0.947, to: -1.978 } },
          { name: "RJ Jones", min: 19, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.59, zScores: { pts: -0.144, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -0.325, ftImpact: 0, to: -0.115 } },
          { name: "Casey Jones", min: 15, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 0.97, zScores: { pts: 0.163, reb: -0.037, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 1.539, ftImpact: 0, to: 0.816 } },
          { name: "Jamari Phillips", min: 23, pts: 10, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 4.04, zScores: { pts: 0.47, reb: 0.667, ast: 0.8, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.08, ftImpact: 0.947, to: 0.816 } }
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
          { name: "Oskar Stumer", min: 28, pts: 5, reb: 8, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 2.68, zScores: { pts: -0.298, reb: 1.722, ast: 0.277, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0.177, to: -0.115 } },
          { name: "Harry Bates", min: 22, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -0.298, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.325, ftImpact: 0, to: -1.978 } },
          { name: "Shaun Wysocki", min: 34, pts: 6, reb: 6, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -0.18, zScores: { pts: -0.144, reb: 1.018, ast: 0.277, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.418, ftImpact: 0.947, to: -0.115 } },
          { name: "Carson Johnson", min: 38, pts: 28, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 9, fga: 20, ftm: 6, fta: 7, composite: 5.07, zScores: { pts: 3.237, reb: -0.389, ast: -0.245, stl: 0.346, blk: -0.468, tpm: 2.583, fgImpact: -0.549, ftImpact: 1.598, to: -1.047 } },
          { name: "Kam Martin", min: 34, pts: 9, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -2.25, zScores: { pts: 0.317, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: -1.034, ftImpact: -0.77, to: -0.115 } },
          { name: "Charlie Dimmock", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Jordan Rogers", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Spencer Mahoney", min: 13, pts: 7, reb: 1, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: -0.51, zScores: { pts: 0.009, reb: -0.741, ast: -0.768, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: -0.345, ftImpact: 1.895, to: -1.047 } },
          { name: "Baba Mbengue", min: 10, pts: 2, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.82, zScores: { pts: -0.759, reb: -0.389, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0.02, ftImpact: -2.488, to: -0.115 } },
          { name: "Will Kirsch", min: 2, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Jaelen Nelson", min: 3, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.066, reb: -0.741, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "CJ Hyland", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Logan Threatt", min: 10, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.86, zScores: { pts: -0.759, reb: 0.315, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0.947, to: -0.115 } }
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
          { name: "Joah Chappelle", min: 22, pts: 8, reb: 14, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 5.21, zScores: { pts: 0.163, reb: 3.833, ast: 0.8, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: -0.669, ftImpact: 0.947, to: -0.115 } },
          { name: "Ryan Blount", min: 28, pts: 12, reb: 6, ast: 2, stl: 3, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 13, ftm: 3, fta: 4, composite: 5.31, zScores: { pts: 0.778, reb: 1.018, ast: 0.277, stl: 2.35, blk: 2.392, tpm: 0.178, fgImpact: -1.743, ftImpact: 0.177, to: -0.115 } },
          { name: "Krystian Lewis", min: 34, pts: 23, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 8, fta: 9, composite: 7.76, zScores: { pts: 2.468, reb: -0.037, ast: -0.245, stl: 1.348, blk: -0.468, tpm: 1.782, fgImpact: 0.485, ftImpact: 2.546, to: -0.115 } },
          { name: "Josiah Moore", min: 29, pts: 14, reb: 9, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 2.15, zScores: { pts: 1.085, reb: 2.074, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 1.194, ftImpact: 1.421, to: -2.909 } },
          { name: "KJ Greene", min: 24, pts: 5, reb: 1, ast: 4, stl: 5, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 1, composite: 1.72, zScores: { pts: -0.298, reb: -0.741, ast: 1.322, stl: 4.353, blk: -0.468, tpm: -0.624, fgImpact: -0.325, ftImpact: 0.474, to: -1.978 } },
          { name: "Carson Schwieger", min: 12, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.605, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.074, ftImpact: 0, to: 0.816 } },
          { name: "Luke Cronin", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Jordann Dumont", min: 7, pts: 0, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.41, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: -1.244, to: -0.115 } },
          { name: "Dame Salane", min: 10, pts: 1, reb: 7, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.51, zScores: { pts: -0.913, reb: 1.37, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: -0.77, to: -0.115 } },
          { name: "Noah Mister", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.452, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0, to: 0.816 } },
          { name: "Ryan Meltzer", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "TJ Nadeau", min: 18, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.144, reb: -0.389, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: -2.148, ftImpact: 0, to: -0.115 } }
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
          { name: "N'famara Dabo", min: 14, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.07, zScores: { pts: 0.163, reb: -0.037, ast: 0.277, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 1.174, ftImpact: 0, to: 0.816 } },
          { name: "Timmy Bollin", min: 15, pts: 6, reb: 4, ast: 2, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.79, zScores: { pts: -0.144, reb: 0.315, ast: 0.277, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 0.06, ftImpact: 0, to: -1.978 } },
          { name: "Brady Loughlin", min: 14, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -1.066, reb: -1.093, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.094, ftImpact: 0, to: 0.816 } },
          { name: "Isaiah Langham", min: 9, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -0.759, reb: 1.018, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.709, ftImpact: 0, to: -1.047 } },
          { name: "Jeremiah Jenkins", min: 18, pts: 10, reb: 5, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: 3.22, zScores: { pts: 0.47, reb: 0.667, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: 0.425, ftImpact: -0.296, to: 0.816 } },
          { name: "Charlie O'Sullivan", min: 11, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 2.74, zScores: { pts: 0.778, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: 1.174, ftImpact: 0.474, to: 0.816 } },
          { name: "Wyatt DeGraaf", min: 14, pts: 0, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -0.76, zScores: { pts: -1.066, reb: 0.667, ast: 0.8, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: -0.115 } },
          { name: "Kenneth Francis Jr.", min: 25, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 2, composite: -3.97, zScores: { pts: -0.759, reb: -0.037, ast: 1.322, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.074, ftImpact: -2.488, to: 0.816 } },
          { name: "Jonah Drezner", min: 4, pts: 1, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -3.84, zScores: { pts: -0.913, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: -0.77, to: 0.816 } },
          { name: "Ray Cuevas", min: 20, pts: 20, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 4, fta: 4, composite: 8.39, zScores: { pts: 2.007, reb: -0.037, ast: -0.768, stl: 1.348, blk: -0.468, tpm: 2.583, fgImpact: 1.943, ftImpact: 1.895, to: -0.115 } },
          { name: "Jerrell Barron Jr.", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: -0.452, reb: 0.315, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.709, ftImpact: 0.947, to: 0.816 } },
          { name: "Adrian Uchidiuno", min: 17, pts: 11, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.75, zScores: { pts: 0.624, reb: -0.037, ast: -0.245, stl: 1.348, blk: -0.468, tpm: 0.178, fgImpact: 0.465, ftImpact: 0, to: -0.115 } },
          { name: "Luke Paragon", min: 13, pts: 8, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -0.27, zScores: { pts: 0.163, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.04, ftImpact: 0.947, to: -0.115 } },
          { name: "Malcolm Wrisby-Jefferson", min: 15, pts: 7, reb: 3, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1, zScores: { pts: 0.009, reb: -0.037, ast: 1.322, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.304, ftImpact: 0, to: -1.047 } }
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
          { name: "Sir Issac Herron", min: 11, pts: 4, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.11, zScores: { pts: -0.452, reb: -0.037, ast: -0.245, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.769, ftImpact: 0, to: 0.816 } },
          { name: "Deuce Drake", min: 21, pts: 12, reb: 3, ast: 10, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 6.5, zScores: { pts: 0.778, reb: -0.037, ast: 4.457, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 1.559, ftImpact: 0, to: -0.115 } },
          { name: "Gavin Griffiths", min: 18, pts: 9, reb: 7, ast: 3, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 4.36, zScores: { pts: 0.317, reb: 1.37, ast: 0.8, stl: -0.655, blk: 0.962, tpm: 1.782, fgImpact: -1.034, ftImpact: 0, to: 0.816 } },
          { name: "Cam Scott", min: 17, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 4.03, zScores: { pts: 1.085, reb: -0.389, ast: 1.322, stl: -0.655, blk: -0.468, tpm: 2.583, fgImpact: -0.264, ftImpact: 0, to: 0.816 } },
          { name: "Derrian Ford", min: 13, pts: 12, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 3.6, zScores: { pts: 0.778, reb: 0.315, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 1.559, ftImpact: 0, to: 0.816 } },
          { name: "Edwin Suarez Jr.", min: 23, pts: 18, reb: 10, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 9, fga: 10, ftm: 0, fta: 0, composite: 10.39, zScores: { pts: 1.7, reb: 2.426, ast: -0.768, stl: 1.348, blk: 2.392, tpm: -0.624, fgImpact: 3.097, ftImpact: 0, to: 0.816 } },
          { name: "Baboucarr Njie", min: 18, pts: 12, reb: 9, ast: 3, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 7.92, zScores: { pts: 0.778, reb: 2.074, ast: 0.8, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: 0.445, ftImpact: 1.895, to: 0.816 } },
          { name: "Christian Beam", min: 10, pts: 8, reb: 4, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.7, zScores: { pts: 0.163, reb: 0.315, ast: -0.245, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: 1.539, ftImpact: 0, to: 0.816 } },
          { name: "Mohamed Keita", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -2.69, zScores: { pts: -0.913, reb: -0.741, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: -0.77, to: 0.816 } },
          { name: "Dallis Dillard", min: 17, pts: 9, reb: 3, ast: 5, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 4.39, zScores: { pts: 0.317, reb: -0.037, ast: 1.845, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: 0.789, ftImpact: 0, to: 0.816 } },
          { name: "Derrick Morton-Rivera", min: 16, pts: 11, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: -0.27, zScores: { pts: 0.624, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: -0.284, ftImpact: -0.77, to: 0.816 } },
          { name: "Cam Wallace", min: 10, pts: 8, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: 0.163, reb: 0.667, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.445, ftImpact: 0, to: -0.115 } },
          { name: "Dez White", min: 20, pts: 22, reb: 7, ast: 9, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 13.12, zScores: { pts: 2.315, reb: 1.37, ast: 3.934, stl: -0.655, blk: -0.468, tpm: 4.187, fgImpact: 1.619, ftImpact: 0, to: 0.816 } },
          { name: "Olin Chamberlain Jr.", min: 4, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.759, reb: -1.093, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } }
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
          { name: "Oscar Goodman", min: 16, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -0.452, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.325, ftImpact: 0, to: 0.816 } },
          { name: "J.P. Estrella", min: 33, pts: 15, reb: 9, ast: 3, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 6.07, zScores: { pts: 1.239, reb: 2.074, ast: 0.8, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 1.214, ftImpact: 0.177, to: -0.115 } },
          { name: "Roddy Gayle Jr.", min: 32, pts: 1, reb: 4, ast: 0, stl: 3, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -6.18, zScores: { pts: -0.913, reb: 0.315, ast: -0.768, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -1.458, ftImpact: -0.77, to: -3.84 } },
          { name: "Trey McKenney", min: 39, pts: 30, reb: 6, ast: 0, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 9, fga: 16, ftm: 8, fta: 10, composite: 6.49, zScores: { pts: 3.544, reb: 1.018, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 2.583, fgImpact: 0.91, ftImpact: 1.302, to: -1.978 } },
          { name: "Elliot Cadeau", min: 32, pts: 17, reb: 5, ast: 5, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 13, ftm: 8, fta: 10, composite: 2.7, zScores: { pts: 1.546, reb: 0.667, ast: 1.845, stl: 1.348, blk: -0.468, tpm: 0.178, fgImpact: -1.743, ftImpact: 1.302, to: -1.978 } },
          { name: "Quinn Costello", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Jalen Reed", min: 7, pts: 4, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: -0.452, reb: -0.741, ast: -0.768, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0, to: -0.115 } },
          { name: "Ricky Liburd", min: 22, pts: 2, reb: 4, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.89, zScores: { pts: -0.759, reb: 0.315, ast: -0.245, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Joseph Hartman", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Kenny Noland", min: 10, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.2, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -1.047 } }
        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 83,
        players: [
          { name: "Dorin Buca", min: 27, pts: 5, reb: 9, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 3, fta: 4, composite: 3.18, zScores: { pts: -0.298, reb: 2.074, ast: 0.277, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 0.385, ftImpact: 0.177, to: -0.115 } },
          { name: "Lino Mark", min: 29, pts: 13, reb: 5, ast: 7, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 9, ftm: 7, fta: 9, composite: 3.56, zScores: { pts: 0.931, reb: 0.667, ast: 2.889, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -1.034, ftImpact: 0.828, to: -1.978 } },
          { name: "Darin Smith Jr.", min: 25, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 5, composite: 0.78, zScores: { pts: 1.239, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: 0.08, ftImpact: 0.651, to: -1.047 } },
          { name: "Tariq Francis", min: 23, pts: 13, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -1.73, zScores: { pts: 0.931, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -0.994, ftImpact: -0.77, to: -0.115 } },
          { name: "Darren Buchanan Jr.", min: 29, pts: 13, reb: 5, ast: 1, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 2, fta: 3, composite: 4.69, zScores: { pts: 0.931, reb: 0.667, ast: -0.245, stl: 2.35, blk: 0.962, tpm: 0.178, fgImpact: 1.194, ftImpact: -0.296, to: -1.047 } },
          { name: "Mervedi Miteo", min: 3, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.96, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: -1.978 } },
          { name: "Gevonte Ware", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: -0.115 } },
          { name: "Diego Garavaglia", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.87, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Kaden Powers", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Imahri Wooten", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.605, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Jamichael Davis", min: 18, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 3, composite: -1.86, zScores: { pts: 0.317, reb: -0.389, ast: 0.277, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0.809, ftImpact: -2.014, to: -0.115 } },
          { name: "Rasheed Jones", min: 23, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: 0.163, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.06, ftImpact: 0, to: 0.816 } }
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
          { name: "Josiah Parker", min: 19, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 2, fta: 2, composite: 1.78, zScores: { pts: 1.239, reb: 2.074, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 1.214, ftImpact: 0.947, to: -1.978 } },
          { name: "Vince Iwuchukwu", min: 22, pts: 15, reb: 5, ast: 1, stl: 1, blk: 5, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 5, composite: 11.87, zScores: { pts: 1.239, reb: 0.667, ast: -0.245, stl: 0.346, blk: 6.68, tpm: -0.624, fgImpact: 1.559, ftImpact: 2.368, to: -0.115 } },
          { name: "Kayvaun Mulready", min: 34, pts: 11, reb: 5, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.28, zScores: { pts: 0.624, reb: 0.667, ast: 1.322, stl: 1.348, blk: -0.468, tpm: 1.782, fgImpact: -1.014, ftImpact: 0, to: -1.978 } },
          { name: "Elmarko Jackson", min: 30, pts: 21, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 14, ftm: 2, fta: 3, composite: 4.89, zScores: { pts: 2.161, reb: 0.315, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 1.782, fgImpact: 0.89, ftImpact: -0.296, to: -0.115 } },
          { name: "Jaland Lowe", min: 27, pts: 23, reb: 4, ast: 9, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 9, fga: 13, ftm: 4, fta: 5, composite: 11.39, zScores: { pts: 2.468, reb: 0.315, ast: 3.934, stl: 3.351, blk: -0.468, tpm: 0.178, fgImpact: 2.003, ftImpact: 0.651, to: -1.047 } },
          { name: "Pedro Pastre", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -1.066, reb: -0.037, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Justin Caldwell", min: 7, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.73, zScores: { pts: -0.759, reb: -0.741, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0.947, to: 0.816 } },
          { name: "Caleb Williams", min: 16, pts: 12, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 4.14, zScores: { pts: 0.778, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: 1.174, ftImpact: 0.474, to: 0.816 } },
          { name: "Chol Machot", min: 12, pts: 2, reb: 3, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 0.72, zScores: { pts: -0.759, reb: -0.037, ast: -0.768, stl: -0.655, blk: 3.821, tpm: -0.624, fgImpact: -1.074, ftImpact: 0, to: 0.816 } },
          { name: "Seal Diouf", min: 2, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.47, zScores: { pts: -0.452, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.769, ftImpact: 0, to: 0.816 } },
          { name: "Athan Olivier IV", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Gabriel Landeira", min: 17, pts: 10, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 3.34, zScores: { pts: 0.47, reb: -0.037, ast: 1.322, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 1.174, ftImpact: 0.474, to: -0.115 } },
          { name: "Michael Van Raaphorst", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Mason Moses", min: 3, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.066, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } }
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
          { name: "Quinn Gibson", min: 19, pts: 8, reb: 5, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.78, zScores: { pts: 0.163, reb: 0.667, ast: 0.277, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 1.174, ftImpact: 0, to: 0.816 } },
          { name: "Gioacchino Panzini", min: 16, pts: 9, reb: 9, ast: 4, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 5.09, zScores: { pts: 0.317, reb: 2.074, ast: 1.322, stl: 1.348, blk: 2.392, tpm: -0.624, fgImpact: 0.08, ftImpact: -0.77, to: -1.047 } },
          { name: "Kaspar Sepp", min: 16, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -4, zScores: { pts: -0.452, reb: -0.037, ast: 0.8, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: -1.54, to: -1.047 } },
          { name: "Mateen Rafiq", min: 18, pts: 23, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 7, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 9.15, zScores: { pts: 2.468, reb: -0.741, ast: -0.245, stl: 0.346, blk: -0.468, tpm: 4.989, fgImpact: 1.963, ftImpact: 0.947, to: -0.115 } },
          { name: "Jacob Beccles", min: 16, pts: 3, reb: 1, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -3.76, zScores: { pts: -0.605, reb: -0.741, ast: 1.845, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.709, ftImpact: -2.488, to: -0.115 } },
          { name: "Mikehi Williams", min: 14, pts: 7, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 4, composite: -2.41, zScores: { pts: 0.009, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.405, ftImpact: -1.54, to: 0.816 } },
          { name: "Blake Lecklitner", min: 7, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -2.41, zScores: { pts: -0.605, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.709, ftImpact: 0.474, to: 0.816 } },
          { name: "Jax Abalos", min: 13, pts: 11, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.624, reb: -0.389, ast: -0.768, stl: -0.655, blk: 0.962, tpm: 1.782, fgImpact: -0.649, ftImpact: 0, to: -0.115 } },
          { name: "Ty Iwanonkiw", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Ian Imegwu", min: 5, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.298, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.405, ftImpact: 0, to: 0.816 } },
          { name: "Luke Kennevan", min: 12, pts: 4, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.61, zScores: { pts: -0.452, reb: -0.037, ast: 0.277, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -0.325, ftImpact: 0, to: -0.115 } },
          { name: "Sage Mateo", min: 12, pts: 5, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -2.29, zScores: { pts: -0.298, reb: -1.093, ast: 0.8, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.325, ftImpact: -1.244, to: 0.816 } },
          { name: "JJ Sanchez", min: 8, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.36, zScores: { pts: -0.759, reb: 0.315, ast: 0.8, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0.947, to: 0.816 } },
          { name: "Trey Williams", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: -1.066, reb: -0.389, ast: -0.245, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Ryan Burbach", min: 18, pts: 10, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 4.44, zScores: { pts: 0.47, reb: 0.667, ast: -0.245, stl: 0.346, blk: 0.962, tpm: 0.98, fgImpact: 0.425, ftImpact: 0.947, to: -0.115 } },
          { name: "Elijah Griffin", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -3.92, zScores: { pts: -1.066, reb: -0.741, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.458, ftImpact: 0, to: 0.816 } },
          { name: "DaMaryon Fishburn", min: 8, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.298, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.405, ftImpact: 0, to: -1.047 } }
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
          { name: "Daniel Ogunyemi", min: 17, pts: 15, reb: 9, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 3.17, zScores: { pts: 1.239, reb: 2.074, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 2.328, ftImpact: -0.77, to: 0.816 } },
          { name: "Jack Sullivan", min: 19, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -3.04, zScores: { pts: -0.452, reb: 0.315, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.709, ftImpact: -1.54, to: 0.816 } },
          { name: "Riley Fox", min: 17, pts: 10, reb: 7, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 0.74, zScores: { pts: 0.47, reb: 1.37, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0.08, ftImpact: 0.947, to: -1.047 } },
          { name: "Jordan Brathwaite", min: 18, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 10, ftm: 2, fta: 2, composite: -5.07, zScores: { pts: -0.452, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -2.897, ftImpact: 0.947, to: -0.115 } },
          { name: "Trevor Mullin", min: 22, pts: 15, reb: 4, ast: 7, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 10.5, zScores: { pts: 1.239, reb: 0.315, ast: 2.889, stl: 2.35, blk: -0.468, tpm: 1.782, fgImpact: 1.559, ftImpact: 0.947, to: -0.115 } },
          { name: "Connor May", min: 15, pts: 4, reb: 6, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.84, zScores: { pts: -0.452, reb: 1.018, ast: 0.8, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0, to: 0.816 } },
          { name: "Brady Wooley", min: 9, pts: 9, reb: 6, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.2, zScores: { pts: 0.317, reb: 1.018, ast: -0.245, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.809, ftImpact: -0.77, to: 0.816 } },
          { name: "Chris Bolte", min: 9, pts: 7, reb: 0, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 1, composite: -2.06, zScores: { pts: 0.009, reb: -1.093, ast: 0.277, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0.06, ftImpact: 0.474, to: -1.047 } },
          { name: "Tim Winkler", min: 10, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -1.066, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Jonas Oware", min: 10, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 4, composite: -6.58, zScores: { pts: -0.605, reb: 0.667, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: -3.258, to: -1.047 } },
          { name: "Jack Louridas", min: 10, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 4, fta: 5, composite: 1.77, zScores: { pts: 0.317, reb: -0.389, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 0.04, ftImpact: 0.651, to: 0.816 } },
          { name: "Alvin Loving", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.759, reb: -0.389, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Jacob Tsai", min: 5, pts: 1, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.32, zScores: { pts: -0.913, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: -0.77, to: 0.816 } },
          { name: "Courtney Wallace", min: 16, pts: 10, reb: 3, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 4.99, zScores: { pts: 0.47, reb: -0.037, ast: 0.8, stl: 2.35, blk: -0.468, tpm: 0.98, fgImpact: 0.06, ftImpact: 0.947, to: -0.115 } },
          { name: "Jeannot Basima", min: 10, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 1, composite: -3.57, zScores: { pts: -0.298, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.769, ftImpact: -1.244, to: -1.047 } }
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
          { name: "Josh Harris", min: 26, pts: 12, reb: 17, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: 3.73, zScores: { pts: 0.778, reb: 4.888, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.264, ftImpact: -0.77, to: 0.816 } },
          { name: "Tacko Ifaola", min: 23, pts: 0, reb: 8, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: -1.066, reb: 1.722, ast: -0.245, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Felipe Quinones", min: 30, pts: 16, reb: 5, ast: 6, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 4.94, zScores: { pts: 1.393, reb: 0.667, ast: 2.367, stl: -0.655, blk: 0.962, tpm: 2.583, fgImpact: 0.849, ftImpact: -1.244, to: -1.978 } },
          { name: "Jelani Hamilton", min: 23, pts: 19, reb: 6, ast: 1, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 5, fga: 11, ftm: 6, fta: 6, composite: 8.18, zScores: { pts: 1.854, reb: 1.018, ast: -0.245, stl: 0.346, blk: 0.962, tpm: 1.782, fgImpact: -0.264, ftImpact: 2.842, to: -0.115 } },
          { name: "Kanaan Carlyle", min: 26, pts: 18, reb: 10, ast: 4, stl: 0, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 19, ftm: 3, fta: 3, composite: 3.12, zScores: { pts: 1.7, reb: 2.426, ast: 1.322, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: -2.432, ftImpact: 1.421, to: -1.978 } },
          { name: "Matthew Puodziukaitis", min: 13, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.066, reb: -0.389, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.094, ftImpact: 0, to: -0.115 } },
          { name: "David Musis", min: 16, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.452, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0, to: -0.115 } },
          { name: "Mason Porter-Brown", min: 25, pts: 12, reb: 4, ast: 2, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 2.35, zScores: { pts: 0.778, reb: 0.315, ast: 0.277, stl: 0.346, blk: 0.962, tpm: 0.98, fgImpact: -0.264, ftImpact: 0, to: -1.047 } },
          { name: "Milhan Charles", min: 13, pts: 4, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.04, zScores: { pts: -0.452, reb: 0.667, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0, to: 0.816 } },
          { name: "Zion Sampaio", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Liam Dayco-Green", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -0.605, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Franck Belibi Jr.", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } }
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
          { name: "Ilja Kurucs", min: 26, pts: 13, reb: 8, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 8, ftm: 1, fta: 2, composite: 3.38, zScores: { pts: 0.931, reb: 1.722, ast: 0.277, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 1.579, ftImpact: -0.77, to: -1.047 } },
          { name: "Moustapha Diop", min: 10, pts: 2, reb: 2, ast: 0, stl: 2, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 2, composite: -0.82, zScores: { pts: -0.759, reb: -0.389, ast: -0.768, stl: 1.348, blk: 2.392, tpm: -0.624, fgImpact: -0.345, ftImpact: -2.488, to: 0.816 } },
          { name: "Victor Valdes", min: 28, pts: 8, reb: 5, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 5, fta: 6, composite: 2.21, zScores: { pts: 0.163, reb: 0.667, ast: 1.322, stl: 1.348, blk: -0.468, tpm: 0.178, fgImpact: -1.074, ftImpact: 1.125, to: -1.047 } },
          { name: "Kaiden Bailey", min: 22, pts: 7, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 3, composite: 0.94, zScores: { pts: 0.009, reb: -0.389, ast: 0.8, stl: 1.348, blk: -0.468, tpm: 0.178, fgImpact: -1.054, ftImpact: -0.296, to: 0.816 } },
          { name: "Kam Craft", min: 26, pts: 11, reb: 3, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 2.23, zScores: { pts: 0.624, reb: -0.037, ast: -0.245, stl: -0.655, blk: 0.962, tpm: 1.782, fgImpact: -1.014, ftImpact: 0, to: 0.816 } },
          { name: "Tylis Jordan", min: 27, pts: 7, reb: 1, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 3, fta: 4, composite: -2.7, zScores: { pts: 0.009, reb: -0.741, ast: 0.277, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -1.054, ftImpact: 0.177, to: -1.047 } },
          { name: "Cole Kirouac", min: 10, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.48, zScores: { pts: -0.913, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: -0.77, to: 0.816 } },
          { name: "Jackson McVey", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Colby Garland", min: 21, pts: 8, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -0.76, zScores: { pts: 0.163, reb: -0.741, ast: 1.322, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: -0.689, ftImpact: 0.177, to: -1.047 } },
          { name: "Nasir Whitlock", min: 24, pts: 12, reb: 1, ast: 2, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.16, zScores: { pts: 0.778, reb: -0.741, ast: 0.277, stl: 3.351, blk: -0.468, tpm: 0.98, fgImpact: 0.1, ftImpact: 0, to: -0.115 } },
          { name: "Kayden Allen", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } }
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
          { name: "Garrett Johnson", min: 33, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -2.1, zScores: { pts: -0.144, reb: 1.018, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.418, ftImpact: -0.77, to: -0.115 } },
          { name: "Zayden High", min: 37, pts: 24, reb: 13, ast: 3, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 7, fga: 10, ftm: 10, fta: 12, composite: 10.96, zScores: { pts: 2.622, reb: 3.481, ast: 0.8, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: 1.599, ftImpact: 2.249, to: -1.047 } },
          { name: "Chris Davis Jr.", min: 38, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 3, fta: 4, composite: 0.51, zScores: { pts: 1.085, reb: -0.037, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 1.782, fgImpact: -1.014, ftImpact: 0.177, to: -0.115 } },
          { name: "Sonny Wilson", min: 42, pts: 16, reb: 1, ast: 6, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 15, ftm: 2, fta: 5, composite: 0.51, zScores: { pts: 1.393, reb: -0.741, ast: 2.367, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.224, ftImpact: -2.784, to: 0.816 } },
          { name: "Mike James", min: 35, pts: 15, reb: 4, ast: 0, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 5.75, zScores: { pts: 1.239, reb: 0.315, ast: -0.768, stl: 2.35, blk: -0.468, tpm: 1.782, fgImpact: 0.465, ftImpact: 0.947, to: -0.115 } },
          { name: "Richard Goods", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Tiefing Diawara", min: 6, pts: 0, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.066, reb: -0.037, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: -0.115 } },
          { name: "Darren Moore", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.24, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Andrej Shoshkikj", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.094, ftImpact: 0, to: 0.816 } },
          { name: "Josh Omojafo", min: 20, pts: 10, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 4, composite: 0.62, zScores: { pts: 0.47, reb: 0.667, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.304, ftImpact: 1.895, to: -0.115 } }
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
          { name: "Jordyn Buchanan", min: 21, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.759, reb: 0.315, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.709, ftImpact: 0, to: -0.115 } },
          { name: "Kaden Cooper", min: 13, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.13, zScores: { pts: -1.066, reb: -0.389, ast: -0.245, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Maxim Klitschko", min: 11, pts: 0, reb: 2, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -1.066, reb: -0.389, ast: 0.277, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Cian Medley", min: 37, pts: 5, reb: 4, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 13, ftm: 0, fta: 0, composite: -5.35, zScores: { pts: -0.298, reb: 0.315, ast: 0.8, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -3.241, ftImpact: 0, to: -1.978 } },
          { name: "Brycen Blaine", min: 39, pts: 6, reb: 7, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 16, ftm: 2, fta: 2, composite: -2.22, zScores: { pts: -0.144, reb: 1.37, ast: 0.8, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -4.335, ftImpact: 0.947, to: -0.115 } },
          { name: "Jayshayne Woodard", min: 20, pts: 3, reb: 4, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -2.75, zScores: { pts: -0.605, reb: 0.315, ast: 0.8, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: -0.709, ftImpact: -2.488, to: -0.115 } },
          { name: "Matthew Hinton", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Eli DeLaurier", min: 23, pts: 8, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.62, zScores: { pts: 0.163, reb: 0.315, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.08, ftImpact: 0, to: 0.816 } },
          { name: "Trevor Best", min: 34, pts: 29, reb: 7, ast: 0, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 12, fga: 23, ftm: 3, fta: 4, composite: 7.52, zScores: { pts: 3.39, reb: 1.37, ast: -0.768, stl: 2.35, blk: -0.468, tpm: 0.98, fgImpact: 0.605, ftImpact: 0.177, to: -0.115 } }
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
          { name: "Benjamin Bill", min: 29, pts: 29, reb: 9, ast: 4, stl: 0, blk: 5, to: 5, tpm: 0, fgm: 14, fga: 16, ftm: 1, fta: 3, composite: 10.99, zScores: { pts: 3.39, reb: 2.074, ast: 1.322, stl: -0.655, blk: 6.68, tpm: -0.624, fgImpact: 4.656, ftImpact: -2.014, to: -3.84 } },
          { name: "Zach Philipkoski", min: 34, pts: 20, reb: 7, ast: 3, stl: 2, blk: 0, to: 1, tpm: 6, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 9.27, zScores: { pts: 2.007, reb: 1.37, ast: 0.8, stl: 1.348, blk: -0.468, tpm: 4.187, fgImpact: 0.14, ftImpact: 0, to: -0.115 } },
          { name: "Ilia Ermakov", min: 31, pts: 7, reb: 3, ast: 9, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 2.37, zScores: { pts: 0.009, reb: -0.037, ast: 3.934, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.418, ftImpact: 0.947, to: -0.115 } },
          { name: "Taj Au-Duke", min: 33, pts: 12, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 3.45, zScores: { pts: 0.778, reb: -0.037, ast: 2.889, stl: 1.348, blk: -0.468, tpm: 0.98, fgImpact: -0.994, ftImpact: 0, to: -1.047 } },
          { name: "Ari Fulton", min: 17, pts: 7, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.16, zScores: { pts: 0.009, reb: 0.667, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.789, ftImpact: 0, to: -0.115 } },
          { name: "Cameron Blankenberg", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Joe Grahovac", min: 2, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.452, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.769, ftImpact: 0, to: -0.115 } },
          { name: "Ryan Kalambay", min: 9, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: -0.115 } },
          { name: "Mason Blackwood", min: 28, pts: 2, reb: 5, ast: 4, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.45, zScores: { pts: -0.759, reb: 0.667, ast: 1.322, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: -0.709, ftImpact: 0, to: 0.816 } },
          { name: "Akbar Waheed III", min: 10, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.83, zScores: { pts: 0.009, reb: -0.389, ast: -0.245, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 0.789, ftImpact: 0, to: -1.047 } }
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
          { name: "Lovro Urbiha", min: 25, pts: 8, reb: 8, ast: 3, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.76, zScores: { pts: 0.163, reb: 1.722, ast: 0.8, stl: 1.348, blk: -0.468, tpm: 0.98, fgImpact: -0.669, ftImpact: 0, to: -0.115 } },
          { name: "Dylan James", min: 26, pts: 13, reb: 7, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 4, composite: 3.93, zScores: { pts: 0.931, reb: 1.37, ast: -0.245, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 1.559, ftImpact: 0.177, to: -0.115 } },
          { name: "Omari Witherspoon", min: 22, pts: 16, reb: 4, ast: 1, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 6, zScores: { pts: 1.393, reb: 0.315, ast: -0.245, stl: 2.35, blk: -0.468, tpm: 0.98, fgImpact: 0.849, ftImpact: 0.947, to: -0.115 } },
          { name: "Felix Kossaras", min: 23, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -1.2, zScores: { pts: -0.144, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 0.04, ftImpact: 0.474, to: -0.115 } },
          { name: "Jean Aranguren", min: 21, pts: 13, reb: 3, ast: 5, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.54, zScores: { pts: 0.931, reb: -0.037, ast: 1.845, stl: -0.655, blk: 0.962, tpm: 1.782, fgImpact: 0.809, ftImpact: 0.947, to: -1.047 } },
          { name: "Deng Manyang", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Jayvon Rampersant", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.15, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: -0.115 } },
          { name: "Ryder Frost", min: 19, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.144, reb: 0.315, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -1.054, ftImpact: 0, to: -0.115 } },
          { name: "Andrija Vukovic", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Malachi Arrington", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Promis N'Landu", min: 21, pts: 16, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 2.1, zScores: { pts: 1.393, reb: -0.741, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.485, ftImpact: 0.947, to: -0.115 } },
          { name: "Jalen Rougier-Roane", min: 15, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.55, zScores: { pts: -0.144, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.405, ftImpact: 0.474, to: 0.816 } },
          { name: "Andrew Phillips", min: 20, pts: 2, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.759, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.074, ftImpact: 0, to: 0.816 } }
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
          { name: "Filip Borovicanin", min: 21, pts: 9, reb: 5, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.38, zScores: { pts: 0.317, reb: 0.667, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 1.174, ftImpact: 0, to: -0.115 } },
          { name: "Jovan Milicevic", min: 22, pts: 5, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 9, ftm: 0, fta: 1, composite: -4.72, zScores: { pts: -0.298, reb: -1.093, ast: -0.245, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: -1.783, ftImpact: -1.244, to: -0.115 } },
          { name: "Mike Nwoko", min: 16, pts: 6, reb: 8, ast: 0, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: -0.144, reb: 1.722, ast: -0.768, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: -0.304, ftImpact: 0, to: -1.047 } },
          { name: "Tru Washington", min: 22, pts: 12, reb: 3, ast: 8, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 8.19, zScores: { pts: 0.778, reb: -0.037, ast: 3.412, stl: 1.348, blk: 0.962, tpm: 0.178, fgImpact: 1.194, ftImpact: 0.474, to: -0.115 } },
          { name: "Chance Westry", min: 27, pts: 17, reb: 2, ast: 8, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 2, fta: 2, composite: 10.64, zScores: { pts: 1.546, reb: -0.389, ast: 3.412, stl: 2.35, blk: -0.468, tpm: 1.782, fgImpact: 1.579, ftImpact: 0.947, to: -0.115 } },
          { name: "Asher Elson", min: 6, pts: 0, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.066, reb: -0.037, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: -1.047 } },
          { name: "Rolyns Aligbe", min: 10, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 0.49, zScores: { pts: -0.144, reb: 0.315, ast: -0.245, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: 0.04, ftImpact: -0.77, to: 0.816 } },
          { name: "Gabriel Pozzato", min: 18, pts: 3, reb: 4, ast: 3, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: -0.605, reb: 0.315, ast: 0.8, stl: 1.348, blk: 0.962, tpm: 0.178, fgImpact: -1.438, ftImpact: 0, to: -0.115 } },
          { name: "Henry Thole", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.88, zScores: { pts: -1.066, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Nikos Chitikoudis", min: 17, pts: 16, reb: 10, ast: 3, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 0, fta: 0, composite: 7.74, zScores: { pts: 1.393, reb: 2.426, ast: 0.8, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 1.619, ftImpact: 0, to: 0.816 } },
          { name: "Kason Westphal", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.05, zScores: { pts: -0.452, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.02, ftImpact: 0.947, to: 0.816 } },
          { name: "Gedeon Basson", min: 4, pts: 0, reb: 0, ast: 1, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: -0.115 } },
          { name: "Ruben Dominguez", min: 22, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 4.01, zScores: { pts: 1.239, reb: -0.389, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 3.385, fgImpact: -0.264, ftImpact: 0, to: -0.115 } },
          { name: "Braden Appelhans", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: 0.816 } },
          { name: "Michael Wolf", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } }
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
          { name: "Josh Scovens", min: 40, pts: 11, reb: 9, ast: 5, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: 4.29, zScores: { pts: 0.624, reb: 2.074, ast: 1.845, stl: 2.35, blk: -0.468, tpm: -0.624, fgImpact: -0.629, ftImpact: -0.77, to: -0.115 } },
          { name: "Jackson Keith", min: 11, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.85, zScores: { pts: -0.913, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: -0.77, to: 0.816 } },
          { name: "Ian Platteeuw", min: 22, pts: 8, reb: 8, ast: 3, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: 0.163, reb: 1.722, ast: 0.8, stl: -0.655, blk: 2.392, tpm: -0.624, fgImpact: 0.08, ftImpact: 0, to: -1.978 } },
          { name: "Sam Brown", min: 36, pts: 26, reb: 2, ast: 1, stl: 2, blk: 0, to: 1, tpm: 7, fgm: 8, fga: 15, ftm: 3, fta: 3, composite: 9.99, zScores: { pts: 2.929, reb: -0.389, ast: -0.245, stl: 1.348, blk: -0.468, tpm: 4.989, fgImpact: 0.525, ftImpact: 1.421, to: -0.115 } },
          { name: "Nick Janowski", min: 30, pts: 12, reb: 3, ast: 5, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 8, ftm: 3, fta: 3, composite: 3.1, zScores: { pts: 0.778, reb: -0.037, ast: 1.845, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 0.08, ftImpact: 1.421, to: -1.047 } },
          { name: "JaQualon Roberts", min: 16, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 3, composite: 1.12, zScores: { pts: 0.47, reb: -0.389, ast: -0.768, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 1.539, ftImpact: -0.296, to: -0.115 } },
          { name: "Eetu Heinonen", min: 19, pts: 4, reb: 4, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 3, composite: -3.25, zScores: { pts: -0.452, reb: 0.315, ast: 0.8, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 0.02, ftImpact: -2.014, to: -1.978 } },
          { name: "Nick Coval", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "John Carter Jr.", min: 23, pts: 8, reb: 2, ast: 0, stl: 0, blk: 2, to: 1, tpm: 2, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 2.96, zScores: { pts: 0.163, reb: -0.389, ast: -0.768, stl: -0.655, blk: 2.392, tpm: 0.98, fgImpact: 0.405, ftImpact: 0.947, to: -0.115 } }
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
          { name: "Sananda Fru", min: 21, pts: 6, reb: 6, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.21, zScores: { pts: -0.144, reb: 1.018, ast: 0.277, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 0.425, ftImpact: 0, to: -1.047 } },
          { name: "Royce Parham", min: 28, pts: 19, reb: 11, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 9, ftm: 1, fta: 2, composite: 8.12, zScores: { pts: 1.854, reb: 2.778, ast: 0.8, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: 2.713, ftImpact: -0.77, to: -0.115 } },
          { name: "Damarius Owens", min: 17, pts: 8, reb: 9, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 3.06, zScores: { pts: 0.163, reb: 2.074, ast: 0.8, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: 0.425, ftImpact: -0.77, to: -0.115 } },
          { name: "Adrien Stevens", min: 18, pts: 11, reb: 2, ast: 2, stl: 4, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 5.13, zScores: { pts: 0.624, reb: -0.389, ast: 0.277, stl: 3.351, blk: 0.962, tpm: 1.782, fgImpact: 0.809, ftImpact: -1.244, to: -1.047 } },
          { name: "Nigel James Jr.", min: 25, pts: 14, reb: 4, ast: 6, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 0, composite: 4.93, zScores: { pts: 1.085, reb: 0.315, ast: 2.367, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 1.599, ftImpact: 0, to: -0.115 } },
          { name: "Joshua Clark", min: 17, pts: 3, reb: 9, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: 1.81, zScores: { pts: -0.605, reb: 2.074, ast: 0.277, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0.02, ftImpact: 0.474, to: -0.115 } },
          { name: "Caedin Hamilton", min: 6, pts: 2, reb: 0, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -0.759, reb: -1.093, ast: 0.277, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Alex Egbuonu", min: 11, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: -0.68, zScores: { pts: 0.47, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -1.014, ftImpact: 0, to: 0.816 } },
          { name: "Michael Phillips II", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -6.86, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.803, ftImpact: 0, to: -1.047 } },
          { name: "Ian Miletic", min: 7, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: -0.605, reb: -0.741, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Colton Crowdis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Nash Walker", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Ethan Johnston", min: 12, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.452, reb: 0.315, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.054, ftImpact: 0, to: 0.816 } },
          { name: "Nolan Minessale", min: 18, pts: 14, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 3, composite: 4.5, zScores: { pts: 1.085, reb: -0.389, ast: 1.322, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 1.194, ftImpact: 1.421, to: 0.816 } }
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
          { name: "Brigham Rogers", min: 24, pts: 6, reb: 4, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: -2.45, zScores: { pts: -0.144, reb: 0.315, ast: -0.245, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: 0.789, ftImpact: -3.731, to: -0.115 } },
          { name: "Talis Soulhac", min: 21, pts: 5, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.54, zScores: { pts: -0.298, reb: -0.037, ast: 1.322, stl: 2.35, blk: -0.468, tpm: 0.178, fgImpact: -0.325, ftImpact: 0, to: 0.816 } },
          { name: "Roman Domon", min: 27, pts: 33, reb: 5, ast: 5, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 12, fga: 15, ftm: 6, fta: 6, composite: 16.36, zScores: { pts: 4.005, reb: 0.667, ast: 1.845, stl: 1.348, blk: -0.468, tpm: 1.782, fgImpact: 3.522, ftImpact: 2.842, to: 0.816 } },
          { name: "Brayden Shorter", min: 22, pts: 8, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: 0.163, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -0.669, ftImpact: 0, to: 0.816 } },
          { name: "Lachlan Crate", min: 11, pts: 0, reb: 4, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 1, composite: -2.16, zScores: { pts: -1.066, reb: 0.315, ast: -0.768, stl: -0.655, blk: 3.821, tpm: -0.624, fgImpact: -1.823, ftImpact: -1.244, to: -0.115 } },
          { name: "Jonas Boulefaa", min: 16, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.13, zScores: { pts: -0.298, reb: -0.037, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.02, ftImpact: 0.947, to: -1.047 } },
          { name: "Pavle Nikolic", min: 19, pts: 11, reb: 4, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 4.28, zScores: { pts: 0.624, reb: 0.315, ast: 1.845, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 1.194, ftImpact: -0.77, to: 0.816 } },
          { name: "Mark Padjen", min: 6, pts: 6, reb: 1, ast: 1, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.88, zScores: { pts: -0.144, reb: -0.741, ast: -0.245, stl: 0.346, blk: 0.962, tpm: 0.98, fgImpact: 0.769, ftImpact: 0, to: -1.047 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Mathis Courbon", min: 13, pts: 6, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 1.04, zScores: { pts: -0.144, reb: -0.037, ast: 0.8, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.405, ftImpact: 0.947, to: 0.816 } },
          { name: "Ben Shtolzberg", min: 11, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.04, zScores: { pts: 0.624, reb: -0.037, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.809, ftImpact: 0.947, to: -0.115 } },
          { name: "Kaden Magwood", min: 10, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 0.01, zScores: { pts: 0.317, reb: -0.389, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.425, ftImpact: -0.77, to: 0.816 } },
          { name: "Christian Jones", min: 16, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -0.605, reb: 1.018, ast: -0.768, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: -0.345, ftImpact: 0, to: -2.909 } },
          { name: "Navon Shabazz", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } }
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
          { name: "Jaheem Webber", min: 21, pts: 11, reb: 6, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 5.47, zScores: { pts: 0.624, reb: 1.018, ast: -0.768, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: 1.194, ftImpact: 0.474, to: 0.816 } },
          { name: "Luke Susko", min: 28, pts: 7, reb: 6, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 9, ftm: 1, fta: 4, composite: -5.97, zScores: { pts: 0.009, reb: 1.018, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: -1.783, ftImpact: -3.258, to: -1.047 } },
          { name: "Jeremiah Jackson", min: 30, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: 0.624, reb: 1.018, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.465, ftImpact: 0, to: -0.115 } },
          { name: "Jalen Haynes", min: 32, pts: 14, reb: 3, ast: 5, stl: 2, blk: 0, to: 6, tpm: 1, fgm: 5, fga: 11, ftm: 3, fta: 3, composite: 0.34, zScores: { pts: 1.085, reb: -0.037, ast: 1.845, stl: 1.348, blk: -0.468, tpm: 0.178, fgImpact: -0.264, ftImpact: 1.421, to: -4.771 } },
          { name: "Damien Mayo Jr.", min: 32, pts: 16, reb: 5, ast: 6, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 15, ftm: 0, fta: 0, composite: 5.09, zScores: { pts: 1.393, reb: 0.667, ast: 2.367, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.525, ftImpact: 0, to: -0.115 } },
          { name: "Ty Laur", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Pietro Ranieri", min: 1, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Daniel Pauliukonis", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Max Pikaar", min: 27, pts: 9, reb: 7, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.44, zScores: { pts: 0.317, reb: 1.37, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 1.539, ftImpact: 0, to: -0.115 } },
          { name: "Jaxson Fugate", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.25, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0.947, to: 0.816 } },
          { name: "Luke Walsh", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "Caden Hawkins", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.066, reb: -0.741, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.094, ftImpact: 0, to: 0.816 } },
          { name: "Brock McClure", min: 14, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: 0.23, zScores: { pts: -0.298, reb: 0.667, ast: -0.245, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.709, ftImpact: 0.947, to: 0.816 } }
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
          { name: "Elijah Williams", min: 17, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.759, reb: -0.037, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Juslin Bodo Bodo", min: 15, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.59, zScores: { pts: -0.759, reb: -0.037, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Brett Decker Jr.", min: 22, pts: 13, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 15, ftm: 2, fta: 2, composite: -0.61, zScores: { pts: 0.931, reb: -0.389, ast: -0.245, stl: 0.346, blk: -0.468, tpm: 1.782, fgImpact: -2.472, ftImpact: 0.947, to: -1.047 } },
          { name: "Dylan Mingo", min: 28, pts: 7, reb: 4, ast: 6, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: 1.82, zScores: { pts: 0.009, reb: 0.315, ast: 2.367, stl: -0.655, blk: 0.962, tpm: 0.178, fgImpact: -0.325, ftImpact: 0.947, to: -1.978 } },
          { name: "Kayden Mingo", min: 28, pts: 13, reb: 4, ast: 4, stl: 4, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 0, fta: 0, composite: 2.88, zScores: { pts: 0.931, reb: 0.315, ast: 1.322, stl: 3.351, blk: -0.468, tpm: 0.178, fgImpact: -1.703, ftImpact: 0, to: -1.047 } },
          { name: "Evan Chatman", min: 15, pts: 3, reb: 2, ast: 1, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: -0.605, reb: -0.389, ast: -0.245, stl: 1.348, blk: 0.962, tpm: 0.178, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Maikcol Perez", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.79, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Isaac Celiscar", min: 21, pts: 17, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 6, composite: 6.94, zScores: { pts: 1.546, reb: 1.722, ast: 0.277, stl: 0.346, blk: 0.962, tpm: 0.98, fgImpact: 0.1, ftImpact: 1.125, to: -0.115 } },
          { name: "Mayo Soyoye", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.759, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.385, ftImpact: 0, to: 0.816 } },
          { name: "Caden Powell", min: 20, pts: 10, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 2.03, zScores: { pts: 0.47, reb: 0.315, ast: -0.245, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: 1.923, ftImpact: 0, to: -0.115 } },
          { name: "Drew Perry", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Isaac Williams IV", min: 26, pts: 16, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 4, fta: 5, composite: 2.72, zScores: { pts: 1.393, reb: -0.037, ast: 0.8, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: 0.1, ftImpact: 0.651, to: -1.047 } },
          { name: "Andre Iguodala II", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.34, zScores: { pts: -1.066, reb: -1.093, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "James Goodis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } }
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
          { name: "Kerem Konan", min: 31, pts: 12, reb: 11, ast: 4, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 9, ftm: 4, fta: 5, composite: 0.66, zScores: { pts: 0.778, reb: 2.778, ast: 1.322, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -0.284, ftImpact: 0.651, to: -3.84 } },
          { name: "Yoav Berman", min: 33, pts: 12, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 3.18, zScores: { pts: 0.778, reb: -0.389, ast: 0.8, stl: 0.346, blk: 0.962, tpm: 2.583, fgImpact: 0.08, ftImpact: 0, to: -1.978 } },
          { name: "Ege Demir", min: 25, pts: 10, reb: 11, ast: 0, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 5.92, zScores: { pts: 0.47, reb: 2.778, ast: -0.768, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: 0.809, ftImpact: -0.296, to: 0.816 } },
          { name: "Jackson Williams", min: 28, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: -0.452, reb: -0.389, ast: -0.245, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: -0.325, ftImpact: 0, to: -0.115 } },
          { name: "Jake DiMichele", min: 28, pts: 5, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -2.94, zScores: { pts: -0.298, reb: 1.018, ast: -0.245, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: -1.803, ftImpact: 0.177, to: -1.047 } },
          { name: "Dimitrios Ntapsis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Chaim Galbut", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Zoje Owinje", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Frederik Jellum", min: 16, pts: 18, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 6, fga: 10, ftm: 0, fta: 2, composite: 2.43, zScores: { pts: 1.7, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 4.187, fgImpact: 0.849, ftImpact: -2.488, to: 0.816 } },
          { name: "Stephen Olowoniyi", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.44, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: -0.115 } },
          { name: "Izaiah Pasha", min: 17, pts: 5, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 4, composite: -0.35, zScores: { pts: -0.298, reb: 0.315, ast: -0.245, stl: 0.346, blk: 0.962, tpm: -0.624, fgImpact: -1.803, ftImpact: 0.177, to: 0.816 } },
          { name: "Brandon Hall", min: 9, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.34, zScores: { pts: -1.066, reb: -0.389, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: -1.047 } },
          { name: "Josh Smith", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Ethan Anish", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: -0.115 } }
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
          { name: "Tajh Ariza", min: 24, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -1.99, zScores: { pts: -0.452, reb: 0.667, ast: -0.768, stl: -0.655, blk: 0.962, tpm: -0.624, fgImpact: -0.689, ftImpact: -1.244, to: 0.816 } },
          { name: "Andrew Meadow", min: 18, pts: 9, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 0.77, zScores: { pts: 0.317, reb: 0.315, ast: -0.245, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 0.08, ftImpact: -0.77, to: 0.816 } },
          { name: "Sean Stewart", min: 22, pts: 7, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 1, composite: 1.72, zScores: { pts: 0.009, reb: 0.315, ast: -0.768, stl: 0.346, blk: 2.392, tpm: -0.624, fgImpact: -0.304, ftImpact: 0.474, to: -0.115 } },
          { name: "Malique Ewin", min: 20, pts: 14, reb: 6, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 7, fga: 8, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: 1.085, reb: 1.018, ast: -0.768, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: 2.328, ftImpact: 0, to: -1.978 } },
          { name: "Fred Payne", min: 19, pts: 16, reb: 1, ast: 5, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 7, fga: 11, ftm: 1, fta: 1, composite: 5.08, zScores: { pts: 1.393, reb: -0.741, ast: 1.845, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: 1.234, ftImpact: 0.474, to: 0.816 } },
          { name: "Dwayne Aristode", min: 22, pts: 10, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 3, fta: 4, composite: 0.1, zScores: { pts: 0.47, reb: -0.389, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.304, ftImpact: 0.177, to: 0.816 } },
          { name: "Seven Spurlock", min: 24, pts: 5, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 3, composite: -1.92, zScores: { pts: -0.298, reb: 1.37, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.325, ftImpact: -2.014, to: 0.816 } },
          { name: "Pharaoh Compton", min: 18, pts: 8, reb: 4, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.31, zScores: { pts: 0.163, reb: 0.315, ast: -0.768, stl: -0.655, blk: 3.821, tpm: -0.624, fgImpact: 1.174, ftImpact: 0, to: -0.115 } },
          { name: "Wei Lin", min: 21, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 3, composite: -1.9, zScores: { pts: 0.624, reb: -0.037, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.98, fgImpact: 0.445, ftImpact: -2.014, to: -1.047 } },
          { name: "Jerry Easter II", min: 12, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: 2.1, zScores: { pts: 0.163, reb: 0.315, ast: 0.277, stl: 1.348, blk: -0.468, tpm: -0.624, fgImpact: -0.689, ftImpact: 1.895, to: -0.115 } }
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
          { name: "Alec Anigbata", min: 23, pts: 7, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -1.34, zScores: { pts: 0.009, reb: 0.667, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -0.304, ftImpact: 0, to: -1.047 } },
          { name: "Fynn Schott", min: 20, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.144, reb: -0.389, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.789, ftImpact: 0, to: 0.816 } },
          { name: "Jackson Holcombe", min: 29, pts: 17, reb: 3, ast: 4, stl: 2, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 2, composite: 6.63, zScores: { pts: 1.546, reb: -0.037, ast: 1.322, stl: 1.348, blk: 0.962, tpm: 0.98, fgImpact: 2.328, ftImpact: -0.77, to: -1.047 } },
          { name: "Trey Campbell", min: 34, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 15, ftm: 1, fta: 2, composite: 1.52, zScores: { pts: 1.239, reb: -0.037, ast: 1.322, stl: 0.346, blk: -0.468, tpm: 0.98, fgImpact: -0.974, ftImpact: -0.77, to: -0.115 } },
          { name: "Taison Chatman", min: 31, pts: 17, reb: 3, ast: 3, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 2.71, zScores: { pts: 1.546, reb: -0.037, ast: 0.8, stl: -0.655, blk: -0.468, tpm: 3.385, fgImpact: 0.12, ftImpact: 0, to: -1.978 } },
          { name: "Zati Loubaki", min: 20, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.13, zScores: { pts: -0.144, reb: 0.667, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0.789, ftImpact: 0, to: 0.816 } },
          { name: "Jaxon Johnson", min: 16, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -0.759, reb: 0.315, ast: -0.245, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.803, ftImpact: 0, to: 0.816 } },
          { name: "Styles Clemmons", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.365, ftImpact: 0, to: 0.816 } },
          { name: "TJ Burch", min: 20, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.18, zScores: { pts: 0.009, reb: -0.741, ast: -0.245, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0.425, ftImpact: -0.77, to: -0.115 } }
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
          { name: "Colby Duggan", min: 24, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -0.605, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: -1.074, ftImpact: 0, to: -1.047 } },
          { name: "Luke Hunger", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -3.98, zScores: { pts: -0.605, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -1.458, ftImpact: 0.177, to: 0.816 } },
          { name: "Zak Smrekar", min: 30, pts: 10, reb: 8, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 6, composite: 0.45, zScores: { pts: 0.47, reb: 1.722, ast: 0.277, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.425, ftImpact: -2.31, to: 0.816 } },
          { name: "Money Williams", min: 31, pts: 10, reb: 3, ast: 7, stl: 5, blk: 1, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 8.92, zScores: { pts: 0.47, reb: -0.037, ast: 2.889, stl: 4.353, blk: 0.962, tpm: -0.624, fgImpact: 0.06, ftImpact: 1.895, to: -1.047 } },
          { name: "Armoni Zeigler", min: 28, pts: 28, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 11, fga: 13, ftm: 4, fta: 4, composite: 8.58, zScores: { pts: 3.237, reb: 0.315, ast: -0.245, stl: 1.348, blk: -0.468, tpm: 0.98, fgImpact: 3.502, ftImpact: 1.895, to: -1.978 } },
          { name: "Brandon Benjamin", min: 30, pts: 18, reb: 7, ast: 3, stl: 2, blk: 3, to: 3, tpm: 0, fgm: 9, fga: 11, ftm: 0, fta: 1, composite: 7.93, zScores: { pts: 1.7, reb: 1.37, ast: 0.8, stl: 1.348, blk: 3.821, tpm: -0.624, fgImpact: 2.733, ftImpact: -1.244, to: -1.978 } },
          { name: "Andrija Bukumirovic", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.759, reb: -0.741, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.345, ftImpact: 0, to: 0.816 } },
          { name: "Aly Tounkara", min: 1, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -1.066, reb: -0.741, ast: -0.768, stl: 0.346, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Jordan Ghee", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -1.066, reb: -1.093, ast: -0.768, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: 0, ftImpact: 0, to: 0.816 } },
          { name: "Ernest Shelton", min: 16, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.87, zScores: { pts: -0.605, reb: -0.389, ast: -0.768, stl: -0.655, blk: -0.468, tpm: 0.178, fgImpact: 0.02, ftImpact: 0, to: 0.816 } },
          { name: "Jacob Furphy", min: 9, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.066, reb: -0.741, ast: 0.277, stl: -0.655, blk: -0.468, tpm: -0.624, fgImpact: -0.729, ftImpact: 0, to: -0.115 } },
          { name: "JB Frankel", min: 11, pts: 3, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: -0.605, reb: -1.093, ast: 0.277, stl: 0.346, blk: -0.468, tpm: 0.178, fgImpact: -0.709, ftImpact: 0, to: 0.816 } }
        ]
      }
    },
      {
      id: "401929006",
      line: "Hawaiʻi Hilo Vulcans @ Hawai'i Rainbow Warriors (12/9 - 11:59 PM EST)",
      completed: false,
      statusText: "12/9 - 11:59 PM EST",
      away: {
        abbr: "HAWH", name: "Hawaiʻi Hilo Vulcans", score: null,
        players: [

        ]
      },
      home: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
