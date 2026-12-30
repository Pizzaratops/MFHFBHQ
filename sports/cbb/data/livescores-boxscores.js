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
          { name: "Elijah Strong", min: 8, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.361, reb: -0.711, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: 0.443, ftImpact: 0, to: 0.82 } },
          { name: "Yousaf Ahmad", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -0.682, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 0.193, fgImpact: 0.518, ftImpact: 0, to: 0.82 } },
          { name: "Luke Laczkowski", min: 12, pts: 6, reb: 2, ast: 0, stl: 3, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.61, zScores: { pts: -0.2, reb: -0.433, ast: -0.723, stl: 2.489, blk: 1.326, tpm: 1.072, fgImpact: -0.742, ftImpact: 0, to: 0.82 } },
          { name: "Cam Hutson", min: 18, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 0.79, zScores: { pts: 0.443, reb: 0.677, ast: -0.184, stl: -0.803, blk: -0.616, tpm: 1.072, fgImpact: 0.294, ftImpact: 0, to: -0.089 } },
          { name: "Jermel Thomas", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.75, zScores: { pts: -1.164, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: -0.593, ftImpact: 0, to: 0.82 } },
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
          { name: "James Nnaji", min: 14, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -3.37, zScores: { pts: -0.361, reb: -0.156, ast: -0.723, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: 0.443, ftImpact: -0.38, to: -0.089 } },
          { name: "Peyton Miller", min: 15, pts: 3, reb: 3, ast: 1, stl: 1, blk: 1, to: 4, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.51, zScores: { pts: -0.682, reb: -0.156, ast: -0.184, stl: 0.294, blk: 1.326, tpm: 0.193, fgImpact: 0.518, ftImpact: 0, to: -2.816 } },
          { name: "T.J. Prosise", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.2, reb: -0.988, ast: -0.723, stl: -0.803, blk: -0.616, tpm: 1.072, fgImpact: 1.036, ftImpact: 0, to: 0.82 } },
          { name: "Malik Presley", min: 16, pts: 4, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.521, reb: -0.433, ast: 0.355, stl: -0.803, blk: -0.616, tpm: -0.686, fgImpact: -0.15, ftImpact: 0, to: -0.089 } }
        ]
      }
    }
    ]
  },
    "2026-12-28": {
    games: [
      {
      id: "401921814",
      line: "Washington State Cougars 63 @ LSU Tigers 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WaSt", name: "Washington State Cougars", score: 63,
        players: [
          { name: "Dominik Robinson", min: 10, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.06, zScores: { pts: -0.906, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.409, ftImpact: 0, to: 0.846 } },
          { name: "Ronnie Harrison", min: 23, pts: 6, reb: 1, ast: 3, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 1.58, zScores: { pts: -0.194, reb: -0.746, ast: 0.678, stl: 0.159, blk: 2.638, tpm: -0.581, fgImpact: -1.309, ftImpact: 1.001, to: -0.063 } },
          { name: "Lazerek Houston", min: 30, pts: 7, reb: 2, ast: 2, stl: 3, blk: 1, to: 7, tpm: 1, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -0.015, reb: -0.392, ast: 0.161, stl: 1.878, blk: 1.064, tpm: 0.164, fgImpact: -2.176, ftImpact: 0, to: -5.52 } },
          { name: "Jaylen Harrell", min: 28, pts: 4, reb: 3, ast: 3, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.18, zScores: { pts: -0.55, reb: -0.039, ast: 0.678, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.458, ftImpact: 0, to: -1.882 } },
          { name: "Jamari Phillips", min: 29, pts: 14, reb: 6, ast: 1, stl: 1, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.41, zScores: { pts: 1.232, reb: 1.021, ast: -0.356, stl: 0.159, blk: -0.509, tpm: 2.399, fgImpact: 0.344, ftImpact: 0, to: -1.882 } },
          { name: "Mohamed Sankhe", min: 20, pts: 10, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 4, ftm: 2, fta: 2, composite: -0.17, zScores: { pts: 0.519, reb: 0.315, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 1.636, ftImpact: 1.001, to: -0.973 } },
          { name: "Fraser Roxburgh", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.262, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Tyler Kropp", min: 21, pts: 11, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 7, ftm: 0, fta: 2, composite: -0.68, zScores: { pts: 0.697, reb: -0.392, ast: -0.356, stl: 0.159, blk: -0.509, tpm: 1.654, fgImpact: 0.36, ftImpact: -2.234, to: -0.063 } },
          { name: "Ladji Dembele", min: 13, pts: 6, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.09, zScores: { pts: -0.194, reb: -0.746, ast: -0.873, stl: -0.701, blk: 1.064, tpm: 0.164, fgImpact: -0.033, ftImpact: -0.616, to: 0.846 } },
          { name: "Brayden Kyman", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } },
          { name: "RJ Jones", min: 15, pts: 3, reb: 3, ast: 3, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: -0.728, reb: -0.039, ast: 0.678, stl: -0.701, blk: 1.064, tpm: 0.164, fgImpact: -0.442, ftImpact: 0, to: -0.063 } },
          { name: "Casey Jones", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.51, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: -0.063 } }
        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: 86,
        players: [
          { name: "Saliou Niang", min: 28, pts: 15, reb: 7, ast: 3, stl: 3, blk: 2, to: 0, tpm: 1, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 8.45, zScores: { pts: 1.41, reb: 1.375, ast: 0.678, stl: 1.878, blk: 2.638, tpm: 0.164, fgImpact: -0.539, ftImpact: 0, to: 0.846 } },
          { name: "Mo Dioubate", min: 23, pts: 15, reb: 9, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 7, composite: 6.98, zScores: { pts: 1.41, reb: 2.082, ast: 0.161, stl: 1.019, blk: 1.064, tpm: -0.581, fgImpact: 1.62, ftImpact: 0.27, to: -0.063 } },
          { name: "Brice Dessert", min: 27, pts: 20, reb: 10, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 8, fga: 11, ftm: 4, fta: 7, composite: 4.75, zScores: { pts: 2.3, reb: 2.435, ast: -0.356, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 1.996, ftImpact: -1.348, to: -0.063 } },
          { name: "Donovan Dent", min: 29, pts: 7, reb: 3, ast: 8, stl: 4, blk: 2, to: 3, tpm: 0, fgm: 1, fga: 8, ftm: 5, fta: 8, composite: 2.71, zScores: { pts: -0.015, reb: -0.039, ast: 3.264, stl: 2.738, blk: 2.638, tpm: -0.581, fgImpact: -2.568, ftImpact: -0.847, to: -1.882 } },
          { name: "Skyy Clark", min: 30, pts: 7, reb: 3, ast: 1, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.015, reb: -0.039, ast: -0.356, stl: 1.019, blk: -0.509, tpm: 0.164, fgImpact: -0.474, ftImpact: 0, to: -1.882 } },
          { name: "Michael Ruzic", min: 18, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 0.59, zScores: { pts: 0.163, reb: 0.668, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.033, ftImpact: 2.003, to: -0.063 } },
          { name: "Abdi Bashir Jr.", min: 22, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: 0.341, reb: -0.392, ast: -0.873, stl: 0.159, blk: -0.509, tpm: 1.654, fgImpact: -1.75, ftImpact: 0, to: 0.846 } },
          { name: "Divine Ugochukwu", min: 23, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 2, composite: -5.41, zScores: { pts: -0.372, reb: -0.392, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -2.159, ftImpact: -0.616, to: -0.063 } }
        ]
      }
    },
      {
      id: "401909749",
      line: "Incarnate Word Cardinals 61 @ Arizona Wildcats 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIW", name: "Incarnate Word Cardinals", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Ariz", name: "Arizona Wildcats", score: 91,
        players: [
          { name: "Ivan Kharchenkov", min: 15, pts: 11, reb: 1, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.69, zScores: { pts: 0.697, reb: -0.746, ast: 0.678, stl: 1.019, blk: -0.509, tpm: 0.164, fgImpact: 0.36, ftImpact: 1.001, to: -0.973 } },
          { name: "Motiejus Krivas", min: 22, pts: 17, reb: 9, ast: 2, stl: 1, blk: 3, to: 3, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 4, composite: 8.99, zScores: { pts: 1.766, reb: 2.082, ast: 0.161, stl: 0.159, blk: 4.211, tpm: 0.164, fgImpact: 0.328, ftImpact: 2.003, to: -1.882 } },
          { name: "Derek Dixon", min: 29, pts: 21, reb: 3, ast: 3, stl: 0, blk: 0, to: 0, tpm: 5, fgm: 7, fga: 14, ftm: 2, fta: 3, composite: 5.67, zScores: { pts: 2.478, reb: -0.039, ast: 0.678, stl: -0.701, blk: -0.509, tpm: 3.144, fgImpact: -0.114, ftImpact: -0.116, to: 0.846 } },
          { name: "Caleb Holt", min: 26, pts: 14, reb: 4, ast: 2, stl: 2, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 9, ftm: 7, fta: 10, composite: 1.81, zScores: { pts: 1.232, reb: 0.315, ast: 0.161, stl: 1.019, blk: 1.064, tpm: 0.164, fgImpact: -1.325, ftImpact: 0.154, to: -0.973 } },
          { name: "JJ Mandaquit", min: 21, pts: 6, reb: 4, ast: 7, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 5.52, zScores: { pts: -0.194, reb: 0.315, ast: 2.747, stl: 1.019, blk: -0.509, tpm: 0.909, fgImpact: 0.393, ftImpact: 0, to: 0.846 } },
          { name: "Maksim Brnovic", min: 21, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.59, zScores: { pts: -0.728, reb: 0.315, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.867, ftImpact: -0.616, to: -0.063 } },
          { name: "Endurance Aiyamenkhue", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: 0.846 } },
          { name: "Mabil Mawut", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Evan Otten", min: 11, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: -0.45, zScores: { pts: -0.372, reb: -0.039, ast: -0.873, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 0.818, ftImpact: -0.616, to: 0.846 } },
          { name: "Ugnius Jarusevicius", min: 3, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.54, zScores: { pts: -0.55, reb: -1.099, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.409, ftImpact: 1.001, to: 0.846 } },
          { name: "Joaquin Rigdon", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: 0.846 } },
          { name: "Jackson Cook", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Cameron Holmes", min: 24, pts: 7, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.39, zScores: { pts: -0.015, reb: 0.315, ast: -0.873, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: 0.802, ftImpact: -0.616, to: 0.846 } },
          { name: "Bryce James", min: 13, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.728, reb: -0.392, ast: 0.161, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.442, ftImpact: 0, to: 0.846 } },
          { name: "Addison Arnold", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: 2.638, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } }
        ]
      }
    },
      {
      id: "401921138",
      line: "Mississippi Valley State Delta Devils 55 @ Texas Tech Red Raiders 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: 93,
        players: [
          { name: "Jamichael Stillwell", min: 23, pts: 14, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 2, fta: 2, composite: 3.54, zScores: { pts: 1.232, reb: 1.021, ast: 0.161, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: 2.029, ftImpact: 1.001, to: -0.973 } },
          { name: "Darrion Williams", min: 31, pts: 6, reb: 5, ast: 8, stl: 2, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: -0.02, zScores: { pts: -0.194, reb: 0.668, ast: 3.264, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.9, ftImpact: 0, to: -2.791 } },
          { name: "Damarion Dennis", min: 24, pts: 11, reb: 1, ast: 2, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.7, zScores: { pts: 0.697, reb: -0.746, ast: 0.161, stl: 1.019, blk: 2.638, tpm: 0.164, fgImpact: -0.081, ftImpact: 0, to: 0.846 } },
          { name: "Donovan Atwell", min: 32, pts: 19, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 6, fga: 14, ftm: 1, fta: 1, composite: 4.97, zScores: { pts: 2.122, reb: -0.392, ast: 0.161, stl: -0.701, blk: -0.509, tpm: 3.889, fgImpact: -0.948, ftImpact: 0.501, to: 0.846 } },
          { name: "Dra Gibbs-Lawhorn", min: 32, pts: 8, reb: 4, ast: 5, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: 0.163, reb: 0.315, ast: 1.713, stl: -0.701, blk: 1.064, tpm: 0.909, fgImpact: -0.883, ftImpact: 1.001, to: -0.973 } },
          { name: "Trey Hall", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.262, reb: -1.099, ast: -0.356, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } },
          { name: "Bassala Bagayoko", min: 19, pts: 8, reb: 11, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 2, composite: 3.29, zScores: { pts: 0.163, reb: 2.789, ast: -0.356, stl: -0.701, blk: 2.638, tpm: -0.581, fgImpact: 1.636, ftImpact: -2.234, to: -0.063 } },
          { name: "LaTrell Hoover", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Marial Akuentok", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Josiah Moseley", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -1.262, reb: -0.392, ast: -0.873, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: -0.063 } },
          { name: "Amari Barrett", min: 3, pts: 5, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.372, reb: -0.746, ast: -0.873, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: 0.393, ftImpact: 0, to: 0.846 } },
          { name: "DaKari Spear", min: 24, pts: 22, reb: 7, ast: 3, stl: 1, blk: 1, to: 1, tpm: 5, fgm: 8, fga: 11, ftm: 1, fta: 1, composite: 11.51, zScores: { pts: 2.657, reb: 1.375, ast: 0.678, stl: 0.159, blk: 1.064, tpm: 3.144, fgImpact: 1.996, ftImpact: 0.501, to: -0.063 } }
        ]
      }
    },
      {
      id: "401921041",
      line: "Jackson State Tigers 49 @ Ole Miss Rebels 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JKST", name: "Jackson State Tigers", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Miss", name: "Ole Miss Rebels", score: 94,
        players: [
          { name: "Micah Handlogten", min: 19, pts: 8, reb: 3, ast: 1, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 4.19, zScores: { pts: 0.163, reb: -0.039, ast: -0.356, stl: 1.878, blk: 1.064, tpm: -0.581, fgImpact: 1.211, ftImpact: 0, to: 0.846 } },
          { name: "Ben Henshall", min: 23, pts: 12, reb: 2, ast: 4, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 0.26, zScores: { pts: 0.875, reb: -0.392, ast: 1.195, stl: -0.701, blk: -0.509, tpm: 0.909, fgImpact: 0.769, ftImpact: 0, to: -1.882 } },
          { name: "Ilias Kamardine", min: 29, pts: 18, reb: 4, ast: 5, stl: 4, blk: 1, to: 0, tpm: 3, fgm: 7, fga: 10, ftm: 1, fta: 2, composite: 11.24, zScores: { pts: 1.944, reb: 0.315, ast: 1.713, stl: 2.738, blk: 1.064, tpm: 1.654, fgImpact: 1.587, ftImpact: -0.616, to: 0.846 } },
          { name: "Adam Clark", min: 24, pts: 6, reb: 0, ast: 9, stl: 7, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 4, fta: 6, composite: 5.98, zScores: { pts: -0.194, reb: -1.099, ast: 3.781, stl: 5.317, blk: -0.509, tpm: -0.581, fgImpact: -0.442, ftImpact: -0.231, to: -0.063 } },
          { name: "Corey Stephenson", min: 24, pts: 10, reb: 5, ast: 3, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: 5.39, zScores: { pts: 0.519, reb: 0.668, ast: 0.678, stl: 1.019, blk: 2.638, tpm: -0.581, fgImpact: -0.49, ftImpact: 1.001, to: -0.063 } },
          { name: "Daniel Patton", min: 2, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.39, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: 0.159, blk: 1.064, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Christian Brown", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.11, zScores: { pts: -0.906, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 1.001, to: 0.846 } },
          { name: "Roman Siulepa", min: 15, pts: 1, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.81, zScores: { pts: -1.084, reb: -0.392, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: -0.616, to: -0.063 } },
          { name: "Santiago Trouet", min: 18, pts: 8, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 1.43, zScores: { pts: 0.163, reb: 0.315, ast: -0.873, stl: 0.159, blk: 2.638, tpm: -0.581, fgImpact: -1.325, ftImpact: 1.001, to: -0.063 } },
          { name: "Dasear Haskins", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.23, zScores: { pts: -1.262, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: -0.063 } },
          { name: "Stefan Cicic", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.83, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Zach Day", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Jaron Saulsberry", min: 2, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -2.58, zScores: { pts: -0.55, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: 0.409, ftImpact: -0.616, to: 0.846 } },
          { name: "Yohance Connor", min: 10, pts: 8, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 6, fta: 7, composite: 2.13, zScores: { pts: 0.163, reb: -0.746, ast: -0.356, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: 0.409, ftImpact: 1.887, to: 0.846 } },
          { name: "Patton Pinkins", min: 19, pts: 17, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 12, ftm: 1, fta: 2, composite: 1.98, zScores: { pts: 1.766, reb: -0.392, ast: -0.873, stl: 1.019, blk: -0.509, tpm: 0.909, fgImpact: 0.737, ftImpact: -0.616, to: -0.063 } }
        ]
      }
    },
      {
      id: "401911400",
      line: "Gardner-Webb Runnin' Bulldogs 60 @ Kentucky Wildcats 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "GWEB", name: "Gardner-Webb Runnin' Bulldogs", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "KY", name: "Kentucky Wildcats", score: 73,
        players: [
          { name: "Milan Momcilovic", min: 35, pts: 7, reb: 4, ast: 4, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 10, ftm: 5, fta: 5, composite: 2.73, zScores: { pts: -0.015, reb: 0.315, ast: 1.195, stl: 0.159, blk: 2.638, tpm: -0.581, fgImpact: -3.419, ftImpact: 2.503, to: -0.063 } },
          { name: "Malachi Moreno", min: 31, pts: 11, reb: 12, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 3, composite: 3.07, zScores: { pts: 0.697, reb: 3.142, ast: 1.195, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 1.62, ftImpact: -1.733, to: -0.063 } },
          { name: "Alex Wilkins", min: 27, pts: 11, reb: 2, ast: 4, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 4, fga: 10, ftm: 0, fta: 0, composite: 0.01, zScores: { pts: 0.697, reb: -0.392, ast: 1.195, stl: 0.159, blk: -0.509, tpm: 1.654, fgImpact: -0.916, ftImpact: 0, to: -1.882 } },
          { name: "Zoom Diallo", min: 31, pts: 10, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 6, fta: 9, composite: 1, zScores: { pts: 0.519, reb: 0.315, ast: 0.678, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.033, ftImpact: -0.347, to: -0.063 } },
          { name: "Kam Williams", min: 31, pts: 21, reb: 6, ast: 2, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 9.34, zScores: { pts: 2.478, reb: 1.021, ast: 0.161, stl: -0.701, blk: 2.638, tpm: 1.654, fgImpact: 1.146, ftImpact: 1.001, to: -0.063 } },
          { name: "Ousmane N'Diaye", min: 4, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -1.262, reb: -0.039, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: 0.846 } },
          { name: "Braydon Hawthorne", min: 12, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } },
          { name: "Franck Kepnang", min: 9, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.194, reb: -0.039, ast: -0.873, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 0.802, ftImpact: 0, to: -0.063 } },
          { name: "Mason Williams", min: 20, pts: 7, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.15, zScores: { pts: -0.015, reb: -0.392, ast: 0.161, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.883, ftImpact: 1.001, to: -0.973 } }
        ]
      }
    },
      {
      id: "401923267",
      line: "St. Thomas (FL) Bobcats 61 @ Florida Atlantic Owls 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STFL", name: "St. Thomas (FL) Bobcats", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 109,
        players: [
          { name: "Matthew Puodziukaitis", min: 15, pts: 4, reb: 4, ast: 0, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: -0.55, reb: 0.315, ast: -0.873, stl: 1.878, blk: -0.509, tpm: -0.581, fgImpact: -0.033, ftImpact: 0, to: -0.973 } },
          { name: "Tacko Ifaola", min: 21, pts: 11, reb: 10, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 1, composite: 2.19, zScores: { pts: 0.697, reb: 2.435, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.769, ftImpact: 0.501, to: -0.063 } },
          { name: "Felipe Quinones", min: 28, pts: 9, reb: 3, ast: 6, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 1, composite: 1.75, zScores: { pts: 0.341, reb: -0.039, ast: 2.23, stl: -0.701, blk: 1.064, tpm: 0.164, fgImpact: 0.786, ftImpact: -1.117, to: -0.973 } },
          { name: "Jelani Hamilton", min: 27, pts: 20, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 6, fgm: 7, fga: 15, ftm: 0, fta: 0, composite: 6.86, zScores: { pts: 2.3, reb: -0.039, ast: 1.713, stl: 1.019, blk: -0.509, tpm: 3.889, fgImpact: -0.539, ftImpact: 0, to: -0.973 } },
          { name: "Kanaan Carlyle", min: 24, pts: 20, reb: 4, ast: 4, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 8, fga: 14, ftm: 2, fta: 2, composite: 5.98, zScores: { pts: 2.3, reb: 0.315, ast: 1.195, stl: 1.019, blk: -0.509, tpm: 0.909, fgImpact: 0.72, ftImpact: 1.001, to: -0.973 } },
          { name: "David Musis", min: 14, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 1.85, zScores: { pts: 0.163, reb: 1.021, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.033, ftImpact: 2.003, to: 0.846 } },
          { name: "Mason Porter-Brown", min: 18, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: -0.69, zScores: { pts: 0.519, reb: -0.039, ast: -0.873, stl: 0.159, blk: -0.509, tpm: 0.909, fgImpact: -0.474, ftImpact: -1.232, to: 0.846 } },
          { name: "Kieran Mullen", min: 14, pts: 10, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.01, zScores: { pts: 0.519, reb: 2.082, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 1.62, ftImpact: 0, to: -0.063 } },
          { name: "Milhan Charles", min: 12, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: -1.49, zScores: { pts: -0.194, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.818, ftImpact: 1.001, to: -0.063 } },
          { name: "Zion Sampaio", min: 8, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -0.372, reb: -0.746, ast: -0.356, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: 0.818, ftImpact: 0, to: -0.063 } },
          { name: "Braeden Speed", min: 18, pts: 5, reb: 8, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 3, composite: 1.8, zScores: { pts: -0.372, reb: 1.728, ast: 1.713, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.867, ftImpact: 1.502, to: -0.973 } },
          { name: "Franck Belibi Jr.", min: 1, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -5.04, zScores: { pts: -1.084, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: -0.616, to: 0.846 } }
        ]
      }
    },
      {
      id: "401911269",
      line: "Roberts Wesleyan Redhawks 41 @ St. Bonaventure Bonnies 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RWC", name: "Roberts Wesleyan Redhawks", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 88,
        players: [
          { name: "Benjamin Bill", min: 19, pts: 17, reb: 5, ast: 3, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 8, ftm: 1, fta: 3, composite: 5.33, zScores: { pts: 1.766, reb: 0.668, ast: 0.678, stl: 2.738, blk: -0.509, tpm: -0.581, fgImpact: 3.273, ftImpact: -1.733, to: -0.973 } },
          { name: "Zach Philipkoski", min: 20, pts: 8, reb: 0, ast: 4, stl: 3, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 1.09, zScores: { pts: 0.163, reb: -1.099, ast: 1.195, stl: 1.878, blk: -0.509, tpm: 0.909, fgImpact: -0.474, ftImpact: 0, to: -0.973 } },
          { name: "Ilia Ermakov", min: 16, pts: 7, reb: 2, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.015, reb: -0.392, ast: -0.356, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: 1.227, ftImpact: 0, to: -0.973 } },
          { name: "Taj Au-Duke", min: 20, pts: 6, reb: 4, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -0.76, zScores: { pts: -0.194, reb: 0.315, ast: 2.23, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.883, ftImpact: -1.232, to: -0.063 } },
          { name: "Ari Fulton", min: 18, pts: 6, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: -0.194, reb: 1.728, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.049, ftImpact: 0, to: 0.846 } },
          { name: "Cameron Blankenberg", min: 12, pts: 4, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.63, zScores: { pts: -0.55, reb: 0.315, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.393, ftImpact: 0, to: 0.846 } },
          { name: "Joe Grahovac", min: 11, pts: 4, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: -0.55, reb: -0.039, ast: 0.161, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.442, ftImpact: 1.001, to: 0.846 } },
          { name: "John Ikpotokin", min: 10, pts: 4, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.55, reb: -0.746, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.818, ftImpact: 0, to: -0.063 } },
          { name: "Ryan Kalambay", min: 10, pts: 7, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 3, fta: 5, composite: -0.29, zScores: { pts: -0.015, reb: 1.021, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: 0.393, ftImpact: -0.732, to: 0.846 } },
          { name: "Mason Blackwood", min: 16, pts: 6, reb: 2, ast: 1, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 1.45, zScores: { pts: -0.194, reb: -0.392, ast: -0.356, stl: 1.878, blk: 1.064, tpm: 0.164, fgImpact: -0.033, ftImpact: -0.616, to: -0.063 } },
          { name: "Chiek Diallo", min: 11, pts: 10, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 2, composite: -1.86, zScores: { pts: 0.519, reb: -0.039, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 1.195, ftImpact: -2.234, to: 0.846 } },
          { name: "Leo Kirk", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.66, zScores: { pts: -1.262, reb: -1.099, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Ryan Heath", min: 17, pts: 4, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.55, reb: -0.746, ast: 0.678, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.458, ftImpact: 0, to: -0.063 } },
          { name: "Akbar Waheed III", min: 14, pts: 2, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -2.86, zScores: { pts: -0.906, reb: -1.099, ast: -0.356, stl: 0.159, blk: 1.064, tpm: -0.581, fgImpact: -0.867, ftImpact: -1.117, to: 0.846 } },
          { name: "Jack DeRose", min: 4, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.728, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.016, ftImpact: 0, to: 0.846 } }
        ]
      }
    },
      {
      id: "401917590",
      line: "Evergreen State Geoducks 78 @ Portland Pilots 119 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ESC", name: "Evergreen State Geoducks", score: 78,
        players: [

        ]
      },
      home: {
        abbr: "Portl", name: "Portland Pilots", score: 119,
        players: [
          { name: "Timo George", min: 13, pts: 13, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 2.8, zScores: { pts: 1.053, reb: 0.315, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 1.62, ftImpact: 1.502, to: -0.063 } },
          { name: "James O'Donnell", min: 20, pts: 13, reb: 9, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 5, fta: 5, composite: 3.82, zScores: { pts: 1.053, reb: 2.082, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.786, ftImpact: 2.503, to: -0.973 } },
          { name: "Riley Parker", min: 15, pts: 3, reb: 0, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.33, zScores: { pts: -0.728, reb: -1.099, ast: 1.713, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.016, ftImpact: 0, to: 0.846 } },
          { name: "Jaxon Olvera", min: 19, pts: 15, reb: 3, ast: 3, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 5, ftm: 3, fta: 4, composite: 4.98, zScores: { pts: 1.41, reb: -0.039, ast: 0.678, stl: 0.159, blk: -0.509, tpm: 0.909, fgImpact: 2.045, ftImpact: 0.385, to: -0.063 } },
          { name: "Hunter Adam", min: 22, pts: 23, reb: 4, ast: 2, stl: 0, blk: 2, to: 0, tpm: 7, fgm: 7, fga: 13, ftm: 2, fta: 2, composite: 12.04, zScores: { pts: 2.835, reb: 0.315, ast: 0.161, stl: -0.701, blk: 2.638, tpm: 4.634, fgImpact: 0.311, ftImpact: 1.001, to: 0.846 } },
          { name: "Henry Sewell", min: 8, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.194, reb: -0.039, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.049, ftImpact: 0, to: 0.846 } },
          { name: "Omer Sukur", min: 6, pts: 4, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -0.49, zScores: { pts: -0.55, reb: 1.375, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.409, ftImpact: 1.001, to: -0.063 } },
          { name: "Vito Perkovic", min: 7, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.55, reb: 0.315, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.883, ftImpact: 0, to: 0.846 } },
          { name: "Dylan Moran", min: 8, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.04, zScores: { pts: -0.372, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.033, ftImpact: 0, to: -0.973 } },
          { name: "Austin Foxwell", min: 18, pts: 9, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: -1.01, zScores: { pts: 0.341, reb: -1.099, ast: 0.161, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: -0.049, ftImpact: -0.116, to: -0.063 } },
          { name: "Kaia Isaac", min: 11, pts: 0, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -1.262, reb: -0.039, ast: 0.161, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: -0.063 } },
          { name: "Marchelo Moreira", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.84, zScores: { pts: -0.906, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.016, ftImpact: 0, to: 0.846 } },
          { name: "Dante Censori-Hercules", min: 20, pts: 12, reb: 6, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 1, composite: 4.78, zScores: { pts: 0.875, reb: 1.021, ast: 1.195, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: 2.029, ftImpact: -1.117, to: 0.846 } },
          { name: "RJ Nance Jr.", min: 12, pts: 5, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 0.03, zScores: { pts: -0.372, reb: -1.099, ast: 1.195, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: -0.442, ftImpact: 1.001, to: -0.063 } },
          { name: "Carlin Briggs", min: 17, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: -3.3, zScores: { pts: -0.372, reb: -0.746, ast: 0.161, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.033, ftImpact: 0.501, to: -1.882 } }
        ]
      }
    },
      {
      id: "401906799",
      line: "Campbell Fighting Camels 67 @ Mississippi State Bulldogs 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CAM", name: "Campbell Fighting Camels", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: 89,
        players: [
          { name: "Thomas Bassong", min: 24, pts: 7, reb: 4, ast: 1, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 1, composite: -2.09, zScores: { pts: -0.015, reb: 0.315, ast: -0.356, stl: -0.701, blk: 1.064, tpm: 0.164, fgImpact: -0.474, ftImpact: -1.117, to: -0.973 } },
          { name: "Kimani Hamilton", min: 22, pts: 20, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 11, ftm: 0, fta: 2, composite: 4.31, zScores: { pts: 2.3, reb: 0.668, ast: -0.356, stl: 1.019, blk: -0.509, tpm: 2.399, fgImpact: 1.996, ftImpact: -2.234, to: -0.973 } },
          { name: "Tristan Reed", min: 29, pts: 12, reb: 17, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 7, ftm: 0, fta: 3, composite: 5.2, zScores: { pts: 0.875, reb: 4.909, ast: 0.161, stl: 0.159, blk: 1.064, tpm: -0.581, fgImpact: 2.029, ftImpact: -3.351, to: -0.063 } },
          { name: "RJ Johnson", min: 32, pts: 8, reb: 2, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 1, fta: 3, composite: -1.93, zScores: { pts: 0.163, reb: -0.392, ast: 1.195, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.049, ftImpact: -1.733, to: -0.063 } },
          { name: "Josh Hubbard", min: 36, pts: 23, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 5, fgm: 7, fga: 13, ftm: 4, fta: 5, composite: 5.12, zScores: { pts: 2.835, reb: -0.039, ast: 0.161, stl: -0.701, blk: -0.509, tpm: 3.144, fgImpact: 0.311, ftImpact: 0.886, to: -0.973 } },
          { name: "Kendyl Sanders", min: 15, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -3.27, zScores: { pts: -0.906, reb: 0.668, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.016, ftImpact: -2.234, to: 0.846 } },
          { name: "ND Okafor", min: 8, pts: 2, reb: 1, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.28, zScores: { pts: -0.906, reb: -0.746, ast: -0.356, stl: 0.159, blk: 1.064, tpm: -0.581, fgImpact: -0.851, ftImpact: 1.001, to: -0.063 } },
          { name: "Tajuan Simpkins", min: 25, pts: 12, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 6, fta: 6, composite: 3.73, zScores: { pts: 0.875, reb: 0.315, ast: 1.195, stl: 0.159, blk: -0.509, tpm: 0.909, fgImpact: -2.159, ftImpact: 3.004, to: -0.063 } },
          { name: "Ashton Magee", min: 9, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.728, reb: -0.039, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.016, ftImpact: 0, to: 0.846 } }
        ]
      }
    },
      {
      id: "401906814",
      line: "UL Monroe Warhawks 60 @ Oklahoma Sooners 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ULM", name: "UL Monroe Warhawks", score: 60,
        players: [

        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: 69,
        players: [
          { name: "Tae Davis", min: 18, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 5, composite: -4.88, zScores: { pts: -0.194, reb: -0.039, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.818, ftImpact: -2.349, to: -0.973 } },
          { name: "Kai Rogers", min: 16, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -1.39, zScores: { pts: -0.55, reb: -0.039, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.409, ftImpact: 1.001, to: -0.063 } },
          { name: "Derrion Reid", min: 28, pts: 13, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 5, composite: 2.72, zScores: { pts: 1.053, reb: 1.021, ast: -0.873, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 1.62, ftImpact: -0.732, to: 0.846 } },
          { name: "Xzayvier Brown", min: 34, pts: 13, reb: 4, ast: 6, stl: 5, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: 7.45, zScores: { pts: 1.053, reb: 0.315, ast: 2.23, stl: 3.598, blk: -0.509, tpm: 1.654, fgImpact: -0.916, ftImpact: 1.001, to: -0.973 } },
          { name: "Pop Isaacs", min: 31, pts: 15, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 4.43, zScores: { pts: 1.41, reb: -0.392, ast: 0.161, stl: 0.159, blk: -0.509, tpm: 0.909, fgImpact: 0.344, ftImpact: 1.502, to: 0.846 } },
          { name: "Gage Mayfield", min: 12, pts: 4, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 4, fta: 4, composite: 0.57, zScores: { pts: -0.55, reb: 0.668, ast: -0.356, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 0, ftImpact: 2.003, to: -0.973 } },
          { name: "Khani Rooths", min: 14, pts: 1, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -2.09, zScores: { pts: -1.084, reb: -0.039, ast: 0.161, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: -0.616, to: 0.846 } },
          { name: "Dayton Forsythe", min: 14, pts: 3, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.728, reb: -0.746, ast: 0.161, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: -1.292, ftImpact: 0, to: -0.063 } },
          { name: "Quincy Wadley", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.72, zScores: { pts: -0.55, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.393, ftImpact: 0, to: 0.846 } },
          { name: "B.J. Edwards", min: 27, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -3.2, zScores: { pts: -0.194, reb: -0.039, ast: 0.161, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.458, ftImpact: 1.001, to: -1.882 } }
        ]
      }
    },
      {
      id: "401911530",
      line: "Pacific Union Pioneers 49 @ UC Davis Aggies 103 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PUC", name: "Pacific Union Pioneers", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: 103,
        players: [
          { name: "Isaiah Chappell", min: 20, pts: 6, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.98, zScores: { pts: -0.194, reb: 0.315, ast: 1.713, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.049, ftImpact: 0, to: -0.973 } },
          { name: "Ylan Esso-Essis", min: 13, pts: 13, reb: 4, ast: 1, stl: 1, blk: 2, to: 2, tpm: 2, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 5.34, zScores: { pts: 1.053, reb: 0.315, ast: -0.356, stl: 0.159, blk: 2.638, tpm: 0.909, fgImpact: 1.211, ftImpact: 0.385, to: -0.973 } },
          { name: "Jalen Stokes", min: 14, pts: 9, reb: 2, ast: 0, stl: 3, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.08, zScores: { pts: 0.341, reb: -0.392, ast: -0.873, stl: 1.878, blk: -0.509, tpm: 1.654, fgImpact: -0.049, ftImpact: 0, to: -0.973 } },
          { name: "Brayden Fagbemi", min: 16, pts: 4, reb: 2, ast: 3, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.49, zScores: { pts: -0.55, reb: -0.392, ast: 0.678, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: 0.818, ftImpact: 0, to: -0.973 } },
          { name: "Connor Sevilla", min: 18, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 2.32, zScores: { pts: 0.697, reb: -0.746, ast: 0.161, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: 0.786, ftImpact: 1.502, to: 0.846 } },
          { name: "Julian Dabrowski", min: 6, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -5.57, zScores: { pts: -0.55, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.867, ftImpact: -1.232, to: 0.846 } },
          { name: "Omer Suljanovic", min: 16, pts: 14, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 5, ftm: 3, fta: 4, composite: 1.44, zScores: { pts: 1.232, reb: 0.668, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: 2.045, ftImpact: 0.385, to: -0.973 } },
          { name: "Veniamin Abosi", min: 21, pts: 10, reb: 8, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: 3.91, zScores: { pts: 0.519, reb: 1.728, ast: 0.161, stl: -0.701, blk: 2.638, tpm: -0.581, fgImpact: -0.474, ftImpact: -0.231, to: 0.846 } },
          { name: "Aleks Szymczyk", min: 9, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 2, composite: -3.84, zScores: { pts: -0.194, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.802, ftImpact: -2.234, to: 0.846 } },
          { name: "Koby Moir", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.262, reb: -0.746, ast: -0.873, stl: 0.159, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } },
          { name: "Chase Rawlins", min: 25, pts: 7, reb: 2, ast: 7, stl: 5, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 3, composite: 2.58, zScores: { pts: -0.015, reb: -0.392, ast: 2.747, stl: 3.598, blk: -0.509, tpm: -0.581, fgImpact: -0.474, ftImpact: -1.733, to: -0.063 } },
          { name: "Clarence Massamba", min: 17, pts: 10, reb: 6, ast: 5, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 3.22, zScores: { pts: 0.519, reb: 1.021, ast: 1.713, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: 0.786, ftImpact: -0.616, to: 0.846 } },
          { name: "Caspian Jones", min: 16, pts: 9, reb: 4, ast: 1, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.1, zScores: { pts: 0.341, reb: 0.315, ast: -0.356, stl: 0.159, blk: -0.509, tpm: 1.654, fgImpact: 0.376, ftImpact: 0, to: -1.882 } }
        ]
      }
    },
      {
      id: "401924726",
      line: "Cornell Big Red 64 @ Washington Huskies 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Corn", name: "Cornell Big Red", score: 64,
        players: [
          { name: "Quinn Gibson", min: 21, pts: 10, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 4, fta: 5, composite: 3.08, zScores: { pts: 0.519, reb: 1.021, ast: -0.356, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: 0.376, ftImpact: 0.886, to: 0.846 } },
          { name: "Mikehi Williams", min: 22, pts: 6, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: -0.194, reb: -0.039, ast: -0.356, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.474, ftImpact: 0, to: -0.973 } },
          { name: "Kaspar Sepp", min: 22, pts: 5, reb: 1, ast: 3, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -5.37, zScores: { pts: -0.372, reb: -0.746, ast: 0.678, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.883, ftImpact: -1.117, to: -1.882 } },
          { name: "Mateen Rafiq", min: 18, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 3, fta: 3, composite: -3.9, zScores: { pts: -0.728, reb: -0.392, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -2.977, ftImpact: 1.502, to: 0.846 } },
          { name: "Jacob Beccles", min: 25, pts: 1, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 6, ftm: 1, fta: 2, composite: -5.92, zScores: { pts: -1.084, reb: -0.392, ast: 0.678, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -2.552, ftImpact: -0.616, to: -1.882 } },
          { name: "Blake Lecklitner", min: 4, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: -1.26, zScores: { pts: -0.372, reb: -0.392, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.818, ftImpact: 0.501, to: 0.846 } },
          { name: "Jax Abalos", min: 10, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.81, zScores: { pts: 0.341, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 1.654, fgImpact: 0.802, ftImpact: 0, to: 0.846 } },
          { name: "Ty Iwanonkiw", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Gioacchino Panzini", min: 11, pts: 3, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.29, zScores: { pts: -0.728, reb: 0.668, ast: -0.873, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: -0.016, ftImpact: 0, to: 0.846 } },
          { name: "Ian Imegwu", min: 7, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -5.12, zScores: { pts: -0.906, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -1.292, ftImpact: 0, to: 0.846 } },
          { name: "Luke Kennevan", min: 11, pts: 6, reb: 2, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 1, composite: -0.19, zScores: { pts: -0.194, reb: -0.392, ast: -0.356, stl: 0.159, blk: 1.064, tpm: -0.581, fgImpact: 0.376, ftImpact: -1.117, to: 0.846 } },
          { name: "Sage Mateo", min: 15, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.8, zScores: { pts: -0.906, reb: -0.392, ast: -0.356, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -1.292, ftImpact: 0, to: -0.063 } },
          { name: "JJ Sanchez", min: 8, pts: 0, reb: 0, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.54, zScores: { pts: -1.262, reb: -1.099, ast: 1.195, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0, to: 0.846 } },
          { name: "Trey Williams", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -1.262, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0, ftImpact: 0, to: 0.846 } },
          { name: "Ryan Burbach", min: 17, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -2.08, zScores: { pts: 0.341, reb: -0.039, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.909, fgImpact: 0.376, ftImpact: -0.616, to: -0.973 } },
          { name: "Elijah Griffin", min: 4, pts: 0, reb: 0, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.28, zScores: { pts: -1.262, reb: -1.099, ast: 0.161, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.851, ftImpact: 0, to: 0.846 } },
          { name: "DaMaryon Fishburn", min: 3, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.728, reb: -1.099, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: 0.409, ftImpact: 0, to: 0.846 } }
        ]
      },
      home: {
        abbr: "Wash", name: "Washington Huskies", score: 85,
        players: [
          { name: "Nikola Dzepina", min: 7, pts: 5, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.91, zScores: { pts: -0.372, reb: -1.099, ast: -0.873, stl: -0.701, blk: 1.064, tpm: 0.164, fgImpact: -0.033, ftImpact: 0, to: -0.063 } },
          { name: "Lathan Sommerville", min: 24, pts: 12, reb: 10, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 2, fta: 6, composite: 0.05, zScores: { pts: 0.875, reb: 2.435, ast: 1.713, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: 0.344, ftImpact: -3.466, to: -0.063 } },
          { name: "Ryan Beasley", min: 25, pts: 9, reb: 3, ast: 7, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.34, zScores: { pts: 0.341, reb: -0.039, ast: 2.747, stl: 1.019, blk: -0.509, tpm: 1.654, fgImpact: -0.9, ftImpact: 0, to: -0.973 } },
          { name: "LeJuan Watts", min: 32, pts: 10, reb: 13, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: 3.69, zScores: { pts: 0.519, reb: 3.496, ast: 0.678, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: 0.36, ftImpact: -1.232, to: -0.063 } },
          { name: "Steele Venters", min: 22, pts: 16, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 4.76, zScores: { pts: 1.588, reb: 0.668, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 2.399, fgImpact: 0.344, ftImpact: 1.001, to: 0.846 } },
          { name: "Wini Braga", min: 9, pts: 3, reb: 2, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -5.04, zScores: { pts: -0.728, reb: -0.392, ast: -0.873, stl: -0.701, blk: 1.064, tpm: -0.581, fgImpact: -0.425, ftImpact: 0.385, to: -2.791 } },
          { name: "Jasir Rencher", min: 18, pts: 4, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: -0.55, reb: 1.021, ast: -0.873, stl: -0.701, blk: -0.509, tpm: -0.581, fgImpact: -0.442, ftImpact: 1.001, to: -0.063 } },
          { name: "BJ Roy", min: 5, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -0.728, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.016, ftImpact: 0, to: 0.846 } },
          { name: "Harun Zrno", min: 16, pts: 3, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 3, fta: 4, composite: -0.39, zScores: { pts: -0.728, reb: -0.039, ast: -0.356, stl: 1.019, blk: -0.509, tpm: -0.581, fgImpact: -0.425, ftImpact: 0.385, to: 0.846 } },
          { name: "Tayshawn Comer", min: 23, pts: 11, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -1.07, zScores: { pts: 0.697, reb: -0.746, ast: 0.161, stl: 0.159, blk: -0.509, tpm: 0.164, fgImpact: -0.932, ftImpact: 0, to: -0.063 } },
          { name: "Parker Friedrichsen", min: 19, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: -1.97, zScores: { pts: 0.341, reb: -0.746, ast: -0.873, stl: -0.701, blk: -0.509, tpm: 0.164, fgImpact: -0.49, ftImpact: 0, to: 0.846 } }
        ]
      }
    }
    ]
  },
    "2026-12-29": {
    games: [
      {
      id: "401913534",
      line: "Seattle U Redhawks 76 @ Illinois Fighting Illini 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: 76,
        players: [
          { name: "Will Heimbrodt", min: 12, pts: 4, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.56, zScores: { pts: -0.512, reb: -0.065, ast: -0.294, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Halvine Dzellat", min: 34, pts: 14, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 1, composite: 2.27, zScores: { pts: 0.987, reb: 1.741, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.772, ftImpact: -0.984, to: -0.079 } },
          { name: "Jaden Bailes", min: 20, pts: 9, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: 0.237, reb: -0.787, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: -1.799, ftImpact: 0, to: -0.987 } },
          { name: "Tyler Boston", min: 34, pts: 10, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 12, ftm: 3, fta: 4, composite: -0.82, zScores: { pts: 0.387, reb: 0.658, ast: 1.197, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -2.18, ftImpact: 0.26, to: -0.079 } },
          { name: "Mason Williams", min: 29, pts: 14, reb: 5, ast: 3, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 5, fga: 16, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: 0.987, reb: 0.658, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: -2.109, ftImpact: 0, to: -2.803 } },
          { name: "Yuto Kawashima", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Tomas Thrastarson", min: 9, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.62, zScores: { pts: -1.112, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -1.895 } },
          { name: "Junseok Yeo", min: 25, pts: 12, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 4, fta: 4, composite: 4.52, zScores: { pts: 0.687, reb: 1.741, ast: 0.203, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: -1.799, ftImpact: 1.659, to: -0.079 } },
          { name: "Ladji Coulibaly", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Amare Larane", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -0.512, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: -0.079 } },
          { name: "Kaden Hansen", min: 3, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -2.2, zScores: { pts: -0.512, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 1.659, to: 0.829 } },
          { name: "Maleek Arington", min: 16, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: -0.662, reb: -0.787, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: -0.079 } }
        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 99,
        players: [
          { name: "David Mirkovic", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.8, zScores: { pts: -0.512, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0.829, to: 0.829 } },
          { name: "Tomislav Ivisic", min: 25, pts: 13, reb: 1, ast: 6, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.22, zScores: { pts: 0.837, reb: -0.787, ast: 2.192, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: -0.204, ftImpact: 0.829, to: -0.987 } },
          { name: "Ethan Brown", min: 26, pts: 11, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 4.83, zScores: { pts: 0.537, reb: -0.426, ast: 1.197, stl: 2.199, blk: -0.467, tpm: 1.722, fgImpact: 0.142, ftImpact: 0, to: -0.079 } },
          { name: "Quentin Coleman", min: 28, pts: 24, reb: 12, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 15, ftm: 5, fta: 7, composite: 7.56, zScores: { pts: 2.486, reb: 3.186, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.665, ftImpact: 0.105, to: -0.079 } },
          { name: "Andrej Stojakovic", min: 27, pts: 21, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 14, ftm: 6, fta: 8, composite: 5.83, zScores: { pts: 2.037, reb: 0.658, ast: 1.197, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: 0.248, ftImpact: 0.52, to: 0.829 } },
          { name: "Zavier Zens", min: 14, pts: 0, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.07, zScores: { pts: -1.112, reb: -0.065, ast: -0.294, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Landon Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Zvonimir Ivisic", min: 14, pts: 9, reb: 2, ast: 0, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3.41, zScores: { pts: 0.237, reb: -0.426, ast: -0.791, stl: -0.742, blk: 3.752, tpm: 0.141, fgImpact: 0.487, ftImpact: 0.829, to: -0.079 } },
          { name: "Jason Jakstys", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Stefan Vaaks", min: 23, pts: 4, reb: 8, ast: 6, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: 3.89, zScores: { pts: -0.512, reb: 1.741, ast: 2.192, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.984, to: -0.079 } },
          { name: "Blake Fagbemi", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "Lincoln Williams", min: 20, pts: 11, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 1.01, zScores: { pts: 0.537, reb: 0.658, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 1.285, ftImpact: 0.26, to: -0.987 } },
          { name: "Lucas Morillo", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.37, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401906875",
      line: "East Texas A&M Lions 66 @ Texas Longhorns 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ETAM", name: "East Texas A&M Lions", score: 66,
        players: [

        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: 97,
        players: [
          { name: "David Punch", min: 28, pts: 10, reb: 7, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.54, zScores: { pts: 0.387, reb: 1.38, ast: -0.294, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: 0.829, to: 0.829 } },
          { name: "Matas Vokietaitis", min: 27, pts: 22, reb: 11, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 8, ftm: 8, fta: 11, composite: 6.68, zScores: { pts: 2.187, reb: 2.825, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 2.534, ftImpact: 0.365, to: -0.987 } },
          { name: "Elyjah Freeman", min: 24, pts: 10, reb: 4, ast: 4, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.03, zScores: { pts: 0.387, reb: 0.297, ast: 1.197, stl: 1.219, blk: 0.94, tpm: 0.931, fgImpact: 0.142, ftImpact: 0, to: -0.079 } },
          { name: "Isaiah Johnson", min: 27, pts: 12, reb: 1, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 5, fta: 7, composite: 1.6, zScores: { pts: 0.687, reb: -0.787, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.487, ftImpact: 0.105, to: -0.987 } },
          { name: "Austin Goosby", min: 23, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.7, zScores: { pts: 0.087, reb: -0.065, ast: -0.294, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.106, ftImpact: 0.829, to: -1.895 } },
          { name: "Coleman Elkins", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.01, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } },
          { name: "Marcus Spears Jr.", min: 19, pts: 11, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 7, fta: 9, composite: 0.6, zScores: { pts: 0.537, reb: 0.297, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.071, ftImpact: 0.935, to: -0.987 } },
          { name: "Lewis Obiorah", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.63, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Mantas Laurencikas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Joe Sterling", min: 15, pts: 15, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.42, zScores: { pts: 1.137, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 3.303, fgImpact: 1.32, ftImpact: 0, to: 0.829 } },
          { name: "Bo Ogden", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.29, zScores: { pts: -0.512, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: -0.569, to: -0.079 } },
          { name: "Amari Evans", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -1.53, zScores: { pts: -0.512, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 1.659, to: -0.079 } },
          { name: "Anthon McDermott", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.14, zScores: { pts: -0.962, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -0.569, to: 0.829 } }
        ]
      }
    },
      {
      id: "401925102",
      line: "Texas A&M-Corpus Christi Islanders 58 @ Houston Cougars 95 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "AMCC", name: "Texas A&M-Corpus Christi Islanders", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: 95,
        players: [
          { name: "Delrecco Gillespie", min: 21, pts: 5, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.85, zScores: { pts: -0.362, reb: 0.658, ast: 0.7, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.569, to: -1.895 } },
          { name: "Chase McCarty", min: 22, pts: 28, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 7, fgm: 8, fga: 9, ftm: 5, fta: 5, composite: 12.44, zScores: { pts: 3.086, reb: -0.787, ast: -0.791, stl: -0.742, blk: 0.94, tpm: 4.885, fgImpact: 2.951, ftImpact: 2.073, to: 0.829 } },
          { name: "Joseph Tugler", min: 22, pts: 9, reb: 4, ast: 5, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: 4.56, zScores: { pts: 0.237, reb: 0.297, ast: 1.694, stl: 1.219, blk: 2.346, tpm: 0.141, fgImpact: -0.239, ftImpact: -1.968, to: 0.829 } },
          { name: "Dedan Thomas Jr.", min: 27, pts: 11, reb: 0, ast: 7, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 5.39, zScores: { pts: 0.537, reb: -1.148, ast: 2.689, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.558, ftImpact: 0.415, to: 0.829 } },
          { name: "Mercy Miller", min: 24, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -2.49, zScores: { pts: 0.087, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: 0.829, to: -1.895 } },
          { name: "Braden East", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.812, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Djafar Silimana", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Arafan Diane", min: 25, pts: 10, reb: 9, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 5.3, zScores: { pts: 0.387, reb: 2.103, ast: -0.791, stl: -0.742, blk: 3.752, tpm: -0.65, fgImpact: 1.32, ftImpact: 0, to: -0.079 } },
          { name: "Tyus Thomas", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Corey Hadnot II", min: 18, pts: 13, reb: 2, ast: 5, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 5.82, zScores: { pts: 0.837, reb: -0.426, ast: 1.694, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.558, ftImpact: 1.244, to: 0.829 } },
          { name: "Ikenna Alozie", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Bryce Jackson", min: 8, pts: 4, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: -0.512, reb: 0.297, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 0, to: 0.829 } },
          { name: "Chendall Weaver", min: 15, pts: 3, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.38, zScores: { pts: -0.662, reb: 0.658, ast: -0.294, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401921190",
      line: "Pennsylvania Quakers 65 @ Michigan State Spartans 110 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: 65,
        players: [
          { name: "Augustus Gerhart", min: 20, pts: 3, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -0.7, zScores: { pts: -0.662, reb: 1.019, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0.415, to: -0.079 } },
          { name: "TJ Power", min: 25, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: 0.537, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: -0.239, ftImpact: 0, to: -0.079 } },
          { name: "AJ Levine", min: 17, pts: 0, reb: 1, ast: 4, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -8.33, zScores: { pts: -1.112, reb: -0.787, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: -0.984, to: -4.619 } },
          { name: "Niklas Polonowski", min: 14, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.15, zScores: { pts: -0.212, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: -0.569, to: 0.829 } },
          { name: "Michael Zanoni", min: 25, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 16, ftm: 1, fta: 1, composite: -3.06, zScores: { pts: 0.387, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -2.906, ftImpact: 0.415, to: 0.829 } },
          { name: "William Kruse", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.78, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.569, to: 0.829 } },
          { name: "Lucas Lueth", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -6.73, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.984, to: -0.079 } },
          { name: "Dalton Scantlebury", min: 7, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -3.75, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: -1.968, to: 0.829 } },
          { name: "Finley Billy", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Michael Pereira", min: 5, pts: 1, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.28, zScores: { pts: -0.962, reb: -0.426, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: -0.569, to: -0.079 } },
          { name: "Ethan Lin", min: 12, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.812, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.079 } },
          { name: "Isaiah Carroll", min: 15, pts: 11, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.72, zScores: { pts: 0.537, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 1.285, ftImpact: 0, to: 0.829 } },
          { name: "Chase Geremia", min: 12, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Dorian Glogovac", min: 10, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 7, fta: 8, composite: -0.25, zScores: { pts: 0.537, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: 1.919, to: -0.079 } },
          { name: "Payton Kamin", min: 10, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 6, composite: -3.43, zScores: { pts: -0.362, reb: -0.787, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: -1.708, to: 0.829 } },
          { name: "Jay Jones", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 110,
        players: [
          { name: "Jordan Scott", min: 19, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.32, zScores: { pts: 0.387, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 1.285, ftImpact: 0, to: -0.079 } },
          { name: "Coen Carr", min: 22, pts: 12, reb: 8, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 5.3, zScores: { pts: 0.687, reb: 1.741, ast: -0.294, stl: 0.239, blk: 2.346, tpm: 0.141, fgImpact: 0.177, ftImpact: -0.569, to: 0.829 } },
          { name: "Anton Bonke", min: 12, pts: 4, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.3, zScores: { pts: -0.512, reb: -0.065, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.727, ftImpact: 0.829, to: -0.079 } },
          { name: "Jasiah Jervis", min: 23, pts: 17, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 4.46, zScores: { pts: 1.437, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.975, ftImpact: 0.415, to: 0.829 } },
          { name: "Jeremy Fears Jr.", min: 26, pts: 13, reb: 2, ast: 17, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 9.29, zScores: { pts: 0.837, reb: -0.426, ast: 7.66, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.558, ftImpact: 0.829, to: -0.079 } },
          { name: "Colin Walton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Brennan Walton", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "Jesse McCulloch", min: 16, pts: 11, reb: 10, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 3.95, zScores: { pts: 0.537, reb: 2.464, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.939, ftImpact: -0.569, to: 0.829 } },
          { name: "Julius Avent", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.49, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.984, to: 0.829 } },
          { name: "Cam Ward", min: 21, pts: 7, reb: 11, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 5, composite: -2.21, zScores: { pts: -0.062, reb: 2.825, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -1.037, ftImpact: -3.521, to: 0.829 } },
          { name: "Kaleb Glenn", min: 16, pts: 10, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.64, zScores: { pts: 0.387, reb: 1.38, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.523, ftImpact: 0, to: -0.079 } },
          { name: "Matthew Watkins", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.99, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.984, to: 0.829 } },
          { name: "Carlos Medlock Jr.", min: 15, pts: 8, reb: 0, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: 0.087, reb: -1.148, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: -1.799, ftImpact: 0, to: -0.987 } },
          { name: "Kur Teng", min: 20, pts: 14, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 5.11, zScores: { pts: 0.987, reb: -0.065, ast: 0.203, stl: -0.742, blk: 0.94, tpm: 1.722, fgImpact: 0.904, ftImpact: 1.244, to: -0.079 } }
        ]
      }
    },
      {
      id: "401918095",
      line: "Virginia Cavaliers 74 @ Clemson Tigers 65 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UVA", name: "Virginia Cavaliers", score: 74,
        players: [
          { name: "Nolan Adekunle", min: 20, pts: 3, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.97, zScores: { pts: -0.662, reb: 1.38, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Thijs De Ridder", min: 36, pts: 15, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 5.52, zScores: { pts: 1.137, reb: 1.38, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.558, ftImpact: 0.829, to: -0.079 } },
          { name: "Johann Grunloh", min: 34, pts: 8, reb: 8, ast: 2, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.98, zScores: { pts: 0.087, reb: 1.741, ast: 0.203, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: -1.895 } },
          { name: "Sam Lewis", min: 35, pts: 22, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 6, fgm: 6, fga: 16, ftm: 4, fta: 6, composite: 4.8, zScores: { pts: 2.187, reb: 0.658, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 4.094, fgImpact: -1.311, ftImpact: -0.309, to: -0.987 } },
          { name: "Chance Mallory", min: 34, pts: 17, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: 2.75, zScores: { pts: 1.437, reb: -0.065, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: -0.168, ftImpact: -0.155, to: -0.987 } },
          { name: "Kalu Anya", min: 8, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Jan Vide", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.112, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Elijah Gertrude", min: 15, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -0.062, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.868, ftImpact: 0, to: -0.079 } },
          { name: "Jurian Dixon", min: 12, pts: 2, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.31, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 65,
        players: [
          { name: "Liutauras Lelevicius", min: 37, pts: 10, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.39, zScores: { pts: 0.387, reb: 1.741, ast: -0.294, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 0.523, ftImpact: 0, to: -0.079 } },
          { name: "Chase Thompson", min: 20, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: 0.239, blk: 0.94, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "David Fuchs", min: 20, pts: 5, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 1.04, zScores: { pts: -0.362, reb: -0.065, ast: 0.203, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: -0.569, to: -0.079 } },
          { name: "Ace Buckner", min: 33, pts: 13, reb: 3, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: -2.88, zScores: { pts: 0.837, reb: -0.065, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -0.204, ftImpact: -0.569, to: -2.803 } },
          { name: "Honor Huff", min: 32, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 11, fta: 13, composite: 2.52, zScores: { pts: 1.737, reb: -0.426, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.799, ftImpact: 2.594, to: -0.987 } },
          { name: "Dylan Faulkner", min: 20, pts: 4, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 5, composite: -2.99, zScores: { pts: -0.512, reb: -0.065, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.035, ftImpact: -2.123, to: -0.079 } },
          { name: "Dallas Thomas", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Cole Certa", min: 26, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: 0.537, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.177, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401906778",
      line: "Long Island University Sharks 48 @ Florida Gators 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LIU", name: "Long Island University Sharks", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "Fla", name: "Florida Gators", score: 77,
        players: [
          { name: "Alex Condon", min: 30, pts: 12, reb: 12, ast: 9, stl: 4, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 6, composite: 6.7, zScores: { pts: 0.687, reb: 3.186, ast: 3.683, stl: 3.179, blk: 2.346, tpm: -0.65, fgImpact: 0.177, ftImpact: -3.107, to: -2.803 } },
          { name: "Thomas Haugh", min: 27, pts: 13, reb: 3, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 3, fta: 4, composite: 0.79, zScores: { pts: 0.837, reb: -0.065, ast: 0.203, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.966, ftImpact: 0.26, to: -0.987 } },
          { name: "Rueben Chinyelu", min: 28, pts: 14, reb: 18, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 10.94, zScores: { pts: 0.987, reb: 5.353, ast: -0.791, stl: 2.199, blk: 0.94, tpm: -0.65, fgImpact: 1.32, ftImpact: 1.659, to: -0.079 } },
          { name: "Boogie Fland", min: 20, pts: 3, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.12, zScores: { pts: -0.662, reb: -0.787, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: -0.569, to: -0.079 } },
          { name: "Denzel Aberdeen", min: 22, pts: 10, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.69, zScores: { pts: 0.387, reb: -0.065, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.106, ftImpact: 0.829, to: -0.987 } },
          { name: "Arturas Butajevas", min: 4, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.67, zScores: { pts: -1.112, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Jones Lay", min: 10, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -1.112, reb: 0.658, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Viktor Mikic", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.95, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0.829, to: 0.829 } },
          { name: "Urban Klavzar", min: 16, pts: 11, reb: 0, ast: 5, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 6.27, zScores: { pts: 0.537, reb: -1.148, ast: 1.694, stl: 2.199, blk: -0.467, tpm: 1.722, fgImpact: 0.904, ftImpact: 0, to: 0.829 } },
          { name: "CJ Ingram", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Alex Kovatchev", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Isaiah Brown", min: 17, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.512, reb: 1.38, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.834, ftImpact: 0, to: 0.829 } },
          { name: "AJ Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.13, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: -0.079 } },
          { name: "Alex Lloyd", min: 17, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -3.43, zScores: { pts: 0.087, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: 0.26, to: -0.079 } }
        ]
      }
    },
      {
      id: "401921830",
      line: "Alcorn State Braves 71 @ Vanderbilt Commodores 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: 71,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: 106,
        players: [
          { name: "Chandler Bing", min: 21, pts: 15, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 1, fta: 3, composite: 1.62, zScores: { pts: 1.137, reb: 0.658, ast: -0.294, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.248, ftImpact: -1.553, to: -0.079 } },
          { name: "Sebastian Williams-Adams", min: 18, pts: 7, reb: 2, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 6, composite: -1.59, zScores: { pts: -0.062, reb: -0.426, ast: 0.203, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.868, ftImpact: -4.505, to: 0.829 } },
          { name: "Berke Buyuktuncel", min: 23, pts: 7, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.76, zScores: { pts: -0.062, reb: -0.065, ast: 0.7, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.487, ftImpact: 0, to: 0.829 } },
          { name: "Ace Glass", min: 26, pts: 12, reb: 8, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 5.32, zScores: { pts: 0.687, reb: 1.741, ast: 2.689, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.558, ftImpact: 0, to: -0.079 } },
          { name: "Tyler Tanner", min: 22, pts: 15, reb: 2, ast: 3, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 5.61, zScores: { pts: 1.137, reb: -0.426, ast: 0.7, stl: 3.179, blk: -0.467, tpm: 0.141, fgImpact: 0.594, ftImpact: 0.829, to: -0.079 } },
          { name: "Jackson Sheffield", min: 5, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.112, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Ethan Mgbako", min: 7, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -4.44, zScores: { pts: -0.362, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: -2.537, to: 0.829 } },
          { name: "Bangot Dak", min: 19, pts: 12, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 3, composite: 3.26, zScores: { pts: 0.687, reb: 1.019, ast: -0.791, stl: -0.742, blk: 2.346, tpm: 0.141, fgImpact: 1.32, ftImpact: -1.553, to: 0.829 } },
          { name: "T.O. Barrett", min: 16, pts: 6, reb: 3, ast: 4, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 3.17, zScores: { pts: -0.212, reb: -0.065, ast: 1.197, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 1.249, ftImpact: 0, to: -0.079 } },
          { name: "Jayden Leverett", min: 12, pts: 6, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: -0.212, reb: 1.741, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: 0, to: 0.829 } },
          { name: "Chase Byington", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Baylor Allen", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Mavrick Hawkins", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.8, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.987 } },
          { name: "Ant Brown Jr.", min: 19, pts: 19, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 3.51, zScores: { pts: 1.737, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 3.303, fgImpact: 2.153, ftImpact: 0, to: -1.895 } }
        ]
      }
    },
      {
      id: "401926140",
      line: "San Diego State Aztecs 84 @ UCLA Bruins 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 84,
        players: [
          { name: "Tae Simmons", min: 32, pts: 14, reb: 8, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 6, fta: 6, composite: 7.8, zScores: { pts: 0.987, reb: 1.741, ast: -0.294, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 0.523, ftImpact: 2.488, to: -0.987 } },
          { name: "Bear Cherry", min: 18, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: 0.087, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.523, ftImpact: 0, to: -0.079 } },
          { name: "Chance Gladden", min: 26, pts: 20, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 5, fta: 5, composite: 6.48, zScores: { pts: 1.887, reb: 0.297, ast: 1.197, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.594, ftImpact: 2.073, to: -0.079 } },
          { name: "Isaiah Sy", min: 27, pts: 9, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 5, composite: -1.64, zScores: { pts: 0.237, reb: 1.019, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.31, ftImpact: 0.675, to: -1.895 } },
          { name: "Latrell Davis", min: 37, pts: 20, reb: 4, ast: 4, stl: 2, blk: 0, to: 5, tpm: 3, fgm: 6, fga: 19, ftm: 5, fta: 5, composite: 1.76, zScores: { pts: 1.887, reb: 0.297, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: -2.454, ftImpact: 2.073, to: -3.711 } },
          { name: "Luca Vincini", min: 10, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Luka Skoric", min: 19, pts: 13, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 4.28, zScores: { pts: 0.837, reb: 0.658, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.904, ftImpact: 0.829, to: 0.829 } },
          { name: "David Torresani", min: 19, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -6.32, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: -0.984, to: -0.987 } },
          { name: "Zach White", min: 11, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.62, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } }
        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 85,
        players: [
          { name: "Nikola Kusturica", min: 34, pts: 17, reb: 3, ast: 2, stl: 4, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 14, ftm: 5, fta: 6, composite: 3.07, zScores: { pts: 1.437, reb: -0.065, ast: 0.203, stl: 3.179, blk: -0.467, tpm: 0.931, fgImpact: -1.347, ftImpact: 1.089, to: -1.895 } },
          { name: "Eric Dailey Jr.", min: 29, pts: 15, reb: 10, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 4.94, zScores: { pts: 1.137, reb: 2.464, ast: -0.294, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.975, ftImpact: -1.139, to: -0.079 } },
          { name: "Xavier Booker", min: 32, pts: 17, reb: 7, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 5, fta: 7, composite: 6.48, zScores: { pts: 1.437, reb: 1.38, ast: 0.203, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 1.32, ftImpact: 0.105, to: -0.079 } },
          { name: "Jaylen Petty", min: 35, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 4.15, zScores: { pts: 1.287, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 2.513, fgImpact: -0.585, ftImpact: 0.829, to: 0.829 } },
          { name: "Trent Perry", min: 35, pts: 20, reb: 5, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 7, fta: 9, composite: 2.92, zScores: { pts: 1.887, reb: 0.658, ast: 3.186, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.692, ftImpact: 0.935, to: -0.987 } },
          { name: "Sergej Macura", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Joe Philon III", min: 13, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Filip Jovic", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.06, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.984, to: 0.829 } },
          { name: "Azavier Robinson", min: 15, pts: 0, reb: 2, ast: 0, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.45, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: -1.968, to: -1.895 } }
        ]
      }
    },
      {
      id: "401909795",
      line: "LSU New Orleans Privateers 58 @ Kansas Jayhawks 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NOLA", name: "LSU New Orleans Privateers", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "Kan", name: "Kansas Jayhawks", score: 93,
        players: [
          { name: "Trey Kaufman-Renn", min: 24, pts: 12, reb: 9, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 2, composite: 4.97, zScores: { pts: 0.687, reb: 2.103, ast: 1.197, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 2.499, ftImpact: -1.968, to: -0.079 } },
          { name: "Leroy Blyden Jr.", min: 23, pts: 12, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.94, zScores: { pts: 0.687, reb: -0.787, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.904, ftImpact: 0.829, to: -0.079 } },
          { name: "Taylen Kinney", min: 23, pts: 6, reb: 1, ast: 6, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.75, zScores: { pts: -0.212, reb: -0.787, ast: 2.192, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.106, ftImpact: 0, to: -0.079 } },
          { name: "Tyran Stokes", min: 26, pts: 14, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 18, ftm: 0, fta: 1, composite: -0.82, zScores: { pts: 0.987, reb: -0.065, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: -2.073, ftImpact: -0.984, to: -0.079 } },
          { name: "Tre White", min: 24, pts: 14, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 5, fta: 5, composite: 6.66, zScores: { pts: 0.987, reb: -0.065, ast: 1.197, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: -0.239, ftImpact: 2.073, to: 0.829 } },
          { name: "Atticus Richmond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Davion Adkins", min: 8, pts: 4, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -2.16, zScores: { pts: -0.512, reb: -1.148, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: -1.968, to: 0.829 } },
          { name: "Keanu Dawes", min: 20, pts: 10, reb: 8, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 4.89, zScores: { pts: 0.387, reb: 1.741, ast: 0.203, stl: 1.219, blk: 0.94, tpm: 0.141, fgImpact: 0.904, ftImpact: -0.569, to: -0.079 } },
          { name: "Paul Mbiya", min: 6, pts: 8, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -2.53, zScores: { pts: 0.087, reb: 0.297, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 1.285, ftImpact: -1.968, to: -0.987 } },
          { name: "Christian Reeves", min: 7, pts: 3, reb: 5, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.76, zScores: { pts: -0.662, reb: 0.658, ast: -0.791, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: -0.346, ftImpact: -0.569, to: -0.987 } },
          { name: "Kohl Rosario", min: 14, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -3.19, zScores: { pts: -0.512, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.31, ftImpact: -0.984, to: 0.829 } },
          { name: "Will Thengvall", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Luke Barnett", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Trent Perry", min: 15, pts: 4, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.04, zScores: { pts: -0.512, reb: -0.426, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401917592",
      line: "Pacific Tigers 53 @ Utah State Aggies 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: 53,
        players: [
          { name: "Gavin Ripp", min: 30, pts: 4, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.74, zScores: { pts: -0.512, reb: 1.741, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "Jaion Pitt", min: 24, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: -2.53, zScores: { pts: 0.237, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.523, ftImpact: 0.415, to: -0.987 } },
          { name: "Adriel Nyorha", min: 31, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.86, zScores: { pts: -0.212, reb: -0.426, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -1.072, ftImpact: 0, to: -0.079 } },
          { name: "CJ Jones", min: 29, pts: 8, reb: 5, ast: 2, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 17, ftm: 3, fta: 4, composite: -7.47, zScores: { pts: 0.087, reb: 0.658, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -4.882, ftImpact: 0.26, to: -3.711 } },
          { name: "Dug McDaniel", min: 35, pts: 12, reb: 5, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 17, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: 0.687, reb: 0.658, ast: 2.192, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -3.287, ftImpact: 0.829, to: -1.895 } },
          { name: "Jaylen Thompson", min: 19, pts: 6, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.38, zScores: { pts: -0.212, reb: 1.38, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.106, ftImpact: 0, to: -0.987 } },
          { name: "Jacob McFarland", min: 12, pts: 2, reb: 2, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: 1.57, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.984, to: 0.829 } },
          { name: "Damarion Vann-Kelly", min: 16, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -2.04, zScores: { pts: -0.212, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.488, ftImpact: 0.26, to: 0.829 } },
          { name: "Po'Boigh King", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 81,
        players: [
          { name: "Will Hornseth", min: 25, pts: 9, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 0.1, zScores: { pts: 0.237, reb: 1.38, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.62, ftImpact: -0.569, to: 0.829 } },
          { name: "Karson Templin", min: 19, pts: 3, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -0.662, reb: 0.297, ast: -0.294, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: -1.869, ftImpact: 0, to: -0.079 } },
          { name: "Solomon Callaghan", min: 28, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.46, zScores: { pts: -0.362, reb: 0.297, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.071, ftImpact: 0, to: -0.079 } },
          { name: "Mason Falslev", min: 32, pts: 17, reb: 6, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 14, ftm: 1, fta: 1, composite: 5.62, zScores: { pts: 1.437, reb: 1.019, ast: 0.7, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 1.046, ftImpact: 0.415, to: -0.079 } },
          { name: "Dallin Hall", min: 32, pts: 12, reb: 4, ast: 4, stl: 3, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 3, fta: 5, composite: 4.29, zScores: { pts: 0.687, reb: 0.297, ast: 1.197, stl: 2.199, blk: 0.94, tpm: 1.722, fgImpact: -1.037, ftImpact: -0.724, to: -0.987 } },
          { name: "Kingston Tosi", min: 28, pts: 16, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 5, fta: 5, composite: 3.42, zScores: { pts: 1.287, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 1.701, ftImpact: 2.073, to: -0.079 } },
          { name: "Sean Felts", min: 7, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.11, zScores: { pts: -0.362, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Ace Reiser", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Jordan Boyd", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Brayden Boe", min: 13, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 4, composite: -1.32, zScores: { pts: 0.687, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.558, ftImpact: -2.537, to: -0.079 } },
          { name: "AJ Bates", min: 13, pts: 0, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -1.112, reb: 0.658, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401918094",
      line: "NC State Wolfpack 75 @ Miami Hurricanes 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NCSU", name: "NC State Wolfpack", score: 75,
        players: [
          { name: "Kyle Evans", min: 27, pts: 5, reb: 4, ast: 1, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.69, zScores: { pts: -0.362, reb: 0.297, ast: -0.294, stl: -0.742, blk: 3.752, tpm: 0.141, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Ven-Allen Lubin", min: 26, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 3, composite: -5.53, zScores: { pts: 0.087, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.037, ftImpact: -0.155, to: -0.987 } },
          { name: "Preston Edmead", min: 34, pts: 15, reb: 3, ast: 4, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 4, fta: 5, composite: 5.32, zScores: { pts: 1.137, reb: -0.065, ast: 1.197, stl: 2.199, blk: -0.467, tpm: 1.722, fgImpact: -1.001, ftImpact: 0.675, to: -0.079 } },
          { name: "Paul McNeil Jr.", min: 34, pts: 23, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 7.03, zScores: { pts: 2.337, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 3.303, fgImpact: -0.93, ftImpact: 2.488, to: -0.079 } },
          { name: "R.J. Keene II", min: 15, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -1.112, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } },
          { name: "Shah Hall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Robert Jurkovic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Eemeli Yalaho", min: 15, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.43, zScores: { pts: -0.662, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Zymicah Wilkins", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.24, zScores: { pts: -0.512, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0.829, to: 0.829 } },
          { name: "Darius Adams", min: 19, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: 0.24, zScores: { pts: 0.537, reb: -0.426, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.106, ftImpact: -1.708, to: 0.829 } },
          { name: "Christian Hammond", min: 20, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.67, zScores: { pts: -0.212, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -0.31, ftImpact: 0, to: -0.987 } }
        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 85,
        players: [
          { name: "Malik Reneau", min: 24, pts: 10, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.11, zScores: { pts: 0.387, reb: 1.019, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.523, ftImpact: 0.829, to: -0.987 } },
          { name: "Shelton Henderson", min: 34, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: -0.87, zScores: { pts: 1.137, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.629, ftImpact: -0.569, to: -0.079 } },
          { name: "Somto Cyril", min: 29, pts: 8, reb: 10, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 7.22, zScores: { pts: 0.087, reb: 2.464, ast: -0.791, stl: 0.239, blk: 5.158, tpm: -0.65, fgImpact: 0.868, ftImpact: 0.829, to: -0.987 } },
          { name: "Acaden Lewis", min: 34, pts: 16, reb: 7, ast: 6, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 12, ftm: 3, fta: 3, composite: 8.61, zScores: { pts: 1.287, reb: 1.38, ast: 2.192, stl: 2.199, blk: 0.94, tpm: 0.141, fgImpact: 0.213, ftImpact: 1.244, to: -0.987 } },
          { name: "Dante Allen", min: 32, pts: 13, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.21, zScores: { pts: 0.837, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.177, ftImpact: -0.569, to: -0.079 } },
          { name: "Caleb Gaskins", min: 20, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 7, fta: 8, composite: -0.14, zScores: { pts: 0.237, reb: 0.658, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 1.919, to: -0.079 } },
          { name: "Egor Ryzhov", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.78, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.569, to: 0.829 } },
          { name: "Nick Dorn", min: 18, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 2.86, zScores: { pts: 0.537, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.868, ftImpact: 0.829, to: 0.829 } },
          { name: "Brent Bland", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.96, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401920815",
      line: "Prairie View A&M Panthers 70 @ Texas A&M Aggies 120 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: 120,
        players: [
          { name: "Jalen Shelley", min: 22, pts: 11, reb: 7, ast: 4, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 3.87, zScores: { pts: 0.537, reb: 1.38, ast: 1.197, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.106, ftImpact: 0.675, to: -1.895 } },
          { name: "Cade Phillips", min: 13, pts: 19, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 7, ftm: 5, fta: 6, composite: 6.67, zScores: { pts: 1.737, reb: -0.065, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 2.915, ftImpact: 1.089, to: 0.829 } },
          { name: "Zach Clemence", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.5, zScores: { pts: 0.087, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.106, ftImpact: 0.829, to: 0.829 } },
          { name: "PJ Haggerty", min: 18, pts: 13, reb: 5, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 5, composite: 3.63, zScores: { pts: 0.837, reb: 0.658, ast: 3.186, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.558, ftImpact: -0.724, to: -0.987 } },
          { name: "Jordan Pope", min: 19, pts: 10, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.5, zScores: { pts: 0.387, reb: -1.148, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.106, ftImpact: 0.829, to: -0.079 } },
          { name: "Josh Irving", min: 12, pts: 2, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.812, reb: 0.658, ast: -0.294, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Preston Clark", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Jamie Vinson", min: 8, pts: 2, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.28, zScores: { pts: -0.812, reb: 1.019, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "Chris McDermott", min: 7, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Mackenzie Mgbako", min: 19, pts: 12, reb: 7, ast: 0, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 5.29, zScores: { pts: 0.687, reb: 1.38, ast: -0.791, stl: 2.199, blk: 0.94, tpm: 0.141, fgImpact: -0.275, ftImpact: 1.089, to: -0.079 } },
          { name: "Kyle Moran", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Tyshawn Archie", min: 16, pts: 10, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.92, zScores: { pts: 0.387, reb: -0.426, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.142, ftImpact: 0, to: -0.079 } },
          { name: "Jalen Reece", min: 17, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.25, zScores: { pts: 0.237, reb: -0.426, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.487, ftImpact: 0.829, to: -0.987 } },
          { name: "Jeremiah Green", min: 9, pts: 10, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 1, composite: -2.71, zScores: { pts: 0.387, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 1.32, ftImpact: -0.984, to: -0.987 } },
          { name: "Rylan Griffen", min: 20, pts: 14, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 5.15, zScores: { pts: 0.987, reb: -0.787, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 1.285, ftImpact: 0.829, to: 0.829 } }
        ]
      }
    },
      {
      id: "401906859",
      line: "Norfolk State Spartans 62 @ Tennessee Volunteers 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NORF", name: "Norfolk State Spartans", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: 80,
        players: [
          { name: "DeWayne Brown II", min: 31, pts: 15, reb: 11, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 5, composite: 5.97, zScores: { pts: 1.137, reb: 2.825, ast: 2.192, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.594, ftImpact: -0.724, to: 0.829 } },
          { name: "Jalen Washington", min: 15, pts: 6, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -2.14, zScores: { pts: -0.212, reb: 1.019, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.072, ftImpact: -1.139, to: -0.079 } },
          { name: "Jalen Haralson", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } },
          { name: "Troy Henderson", min: 16, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.11, zScores: { pts: -0.362, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: 0.829, to: 0.829 } },
          { name: "Terrence Hill Jr.", min: 35, pts: 20, reb: 3, ast: 7, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 4, fta: 5, composite: 7.77, zScores: { pts: 1.887, reb: -0.065, ast: 2.689, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 1.356, ftImpact: 0.675, to: -0.079 } },
          { name: "Braedan Lue", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.42, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } },
          { name: "Miles Rubin", min: 25, pts: 18, reb: 3, ast: 3, stl: 4, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 10, ftm: 2, fta: 4, composite: 10.76, zScores: { pts: 1.587, reb: -0.065, ast: 0.7, stl: 3.179, blk: 3.752, tpm: -0.65, fgImpact: 2.57, ftImpact: -1.139, to: 0.829 } },
          { name: "Marquis Clark", min: 2, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Juke Harris", min: 18, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -1.46, zScores: { pts: 0.537, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.142, ftImpact: -0.569, to: -0.079 } },
          { name: "Dai Dai Ames", min: 18, pts: 2, reb: 1, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.1, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Tyler Lundblade", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401920361",
      line: "Harvard Crimson 75 @ Bryant Bulldogs 51 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Harv", name: "Harvard Crimson", score: 75,
        players: [
          { name: "Ryan Sullivan", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Kenan Parrish", min: 25, pts: 23, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 12, ftm: 2, fta: 2, composite: 8.61, zScores: { pts: 2.337, reb: 0.297, ast: 0.7, stl: -0.742, blk: 0.94, tpm: 1.722, fgImpact: 2.605, ftImpact: 0.829, to: -0.079 } },
          { name: "Joseph Quartey", min: 20, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -0.512, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 0, to: 0.829 } },
          { name: "Frankie Mannino", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.52, zScores: { pts: -1.112, reb: -0.065, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Jason Singleton", min: 26, pts: 6, reb: 6, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 4, composite: -2.87, zScores: { pts: -0.212, reb: 1.019, ast: 0.203, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.868, ftImpact: -3.936, to: -1.895 } },
          { name: "Kabir Narasimhan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Luca Ace-Nasteski", min: 8, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -1.112, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Thomas Batties II", min: 27, pts: 24, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 7.24, zScores: { pts: 2.486, reb: -0.787, ast: -0.294, stl: -0.742, blk: 0.94, tpm: 2.513, fgImpact: 1.462, ftImpact: 0.829, to: 0.829 } },
          { name: "Julian Adigun", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Dutch Dowdell", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Tey Barbour", min: 20, pts: 3, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.51, zScores: { pts: -0.662, reb: -0.787, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Austin Hunt", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.55, zScores: { pts: -1.112, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Ben Eisendrath", min: 19, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: -0.78, zScores: { pts: 0.087, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.249, ftImpact: 0.829, to: -0.987 } },
          { name: "Xavier Nesbitt", min: 1, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.362, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "Robert Hinton", min: 19, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -0.812, reb: -0.426, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: -0.987 } }
        ]
      },
      home: {
        abbr: "BRY", name: "Bryant Bulldogs", score: 51,
        players: [

        ]
      }
    },
      {
      id: "401919855",
      line: "Stonehill Skyhawks 55 @ Dartmouth Big Green 47 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "STO", name: "Stonehill Skyhawks", score: 55,
        players: [

        ]
      },
      home: {
        abbr: "Dart", name: "Dartmouth Big Green", score: 47,
        players: [
          { name: "Patrick Tivnan Jr.", min: 20, pts: 6, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.65, zScores: { pts: -0.212, reb: -0.426, ast: -0.294, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: -0.569, to: 0.829 } },
          { name: "Anton Strelnikov", min: 27, pts: 19, reb: 7, ast: 4, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 14, ftm: 3, fta: 6, composite: 7.82, zScores: { pts: 1.737, reb: 1.38, ast: 1.197, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 1.046, ftImpact: -1.708, to: 0.829 } },
          { name: "Cam Hiatt", min: 24, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.72, zScores: { pts: -0.062, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.418, ftImpact: 0, to: 0.829 } },
          { name: "Landon Williams", min: 24, pts: 3, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -0.662, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.869, ftImpact: 0, to: -0.987 } },
          { name: "Cameron McNamee", min: 20, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 3, composite: -4.18, zScores: { pts: -0.812, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -2.667, ftImpact: -0.155, to: 0.829 } },
          { name: "Dan Civello", min: 13, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.42, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Acen Jimenez", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.64, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0.829, to: -0.079 } },
          { name: "Ernas Valauskas", min: 23, pts: 6, reb: 12, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 1.97, zScores: { pts: -0.212, reb: 3.186, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.834, ftImpact: 0, to: -0.079 } },
          { name: "Nikola Abusara", min: 17, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.112, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: -0.079 } },
          { name: "Ben Brown", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401919046",
      line: "Houston Christian Huskies 52 @ Oklahoma State Cowboys 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "HCU", name: "Houston Christian Huskies", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: 87,
        players: [
          { name: "Latrell Allmond", min: 17, pts: 11, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: -0.04, zScores: { pts: 0.537, reb: 0.658, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.239, ftImpact: -0.724, to: -0.079 } },
          { name: "Julius Halaifonua", min: 19, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 4, composite: 0.65, zScores: { pts: 0.687, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 1.285, ftImpact: 1.659, to: -0.987 } },
          { name: "Anthony Felesi", min: 15, pts: 4, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.17, zScores: { pts: -0.512, reb: 1.741, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: -0.987 } },
          { name: "Jacob Walker", min: 19, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: 0.087, reb: -0.787, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.382, ftImpact: 0, to: -0.079 } },
          { name: "Kashie Natt", min: 20, pts: 8, reb: 5, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.29, zScores: { pts: 0.087, reb: 0.658, ast: -0.791, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: -0.079 } },
          { name: "Andrija Grbovic", min: 22, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.97, zScores: { pts: -0.062, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.072, ftImpact: 0.829, to: -0.079 } },
          { name: "Benjamin Ahmed", min: 17, pts: 13, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 5, fta: 6, composite: 4.53, zScores: { pts: 0.837, reb: 0.297, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.666, ftImpact: 1.089, to: 0.829 } },
          { name: "Luka Bogavac", min: 23, pts: 13, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 4, fta: 5, composite: 3.66, zScores: { pts: 0.837, reb: 1.019, ast: 1.694, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -1.382, ftImpact: 0.675, to: -0.079 } },
          { name: "Ryan Crotty", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -0.212, reb: -0.065, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -1.072, ftImpact: 0, to: -0.079 } },
          { name: "Parker Robinson", min: 13, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.812, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Jalen Montonati", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401921752",
      line: "Bethune-Cookman Wildcats 59 @ Cincinnati Bearcats 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "BCU", name: "Bethune-Cookman Wildcats", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Cin", name: "Cincinnati Bearcats", score: 94,
        players: [
          { name: "Adlan Elamin", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.63, zScores: { pts: -0.812, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0.829, to: 0.829 } },
          { name: "Tyler Tejada", min: 21, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.08, zScores: { pts: -0.212, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.31, ftImpact: 0.829, to: 0.829 } },
          { name: "Riley Allenspach", min: 15, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: -0.212, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "Elijah Perryman", min: 16, pts: 14, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.56, zScores: { pts: 0.987, reb: -1.148, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 2.513, fgImpact: 1.32, ftImpact: 0, to: -0.079 } },
          { name: "MJ Collins Jr.", min: 16, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.65, zScores: { pts: 0.837, reb: -0.065, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 1.356, ftImpact: 0, to: -0.079 } },
          { name: "Deshaun Vaden", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "David Iweze", min: 9, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.86, zScores: { pts: -0.512, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.984, to: -0.079 } },
          { name: "Amani Lyles", min: 14, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.71, zScores: { pts: -0.362, reb: 1.38, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.569, to: -0.079 } },
          { name: "Jayden Hastings", min: 8, pts: 2, reb: 1, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 2.2, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Trevian Carson", min: 17, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -1.46, zScores: { pts: -0.962, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: -0.569, to: 0.829 } },
          { name: "Eric Mahaffey", min: 16, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 5, ftm: 3, fta: 4, composite: 3.35, zScores: { pts: 0.987, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 2.082, ftImpact: 0.26, to: 0.829 } },
          { name: "Tylen Riley", min: 18, pts: 7, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.83, zScores: { pts: -0.062, reb: -0.787, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.656, ftImpact: -0.569, to: -0.079 } },
          { name: "Akai Fleming", min: 17, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.24, zScores: { pts: -0.212, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.155, to: -0.987 } },
          { name: "Myles Colvin", min: 20, pts: 12, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 4.41, zScores: { pts: 0.687, reb: -0.426, ast: 0.203, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.904, ftImpact: 1.244, to: -0.079 } }
        ]
      }
    },
      {
      id: "401926137",
      line: "Delaware State Hornets 51 @ Rutgers Scarlet Knights 104 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DSU", name: "Delaware State Hornets", score: 51,
        players: [

        ]
      },
      home: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: 104,
        players: [
          { name: "Christian Gurdak", min: 21, pts: 21, reb: 4, ast: 1, stl: 2, blk: 3, to: 0, tpm: 2, fgm: 8, fga: 10, ftm: 3, fta: 3, composite: 12.58, zScores: { pts: 2.037, reb: 0.297, ast: -0.294, stl: 1.219, blk: 3.752, tpm: 0.931, fgImpact: 2.57, ftImpact: 1.244, to: 0.829 } },
          { name: "Lino Mark", min: 19, pts: 13, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.79, zScores: { pts: 0.837, reb: 0.297, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 0.558, ftImpact: 0, to: -0.079 } },
          { name: "Tariq Francis", min: 19, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.9, zScores: { pts: 0.237, reb: -0.426, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: -1.418, ftImpact: 0, to: -0.987 } },
          { name: "Jamichael Davis", min: 23, pts: 14, reb: 7, ast: 3, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 6.15, zScores: { pts: 0.987, reb: 1.38, ast: 0.7, stl: -0.742, blk: 2.346, tpm: 0.141, fgImpact: 0.177, ftImpact: 1.244, to: -0.079 } },
          { name: "Darren Buchanan Jr.", min: 19, pts: 2, reb: 3, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: -0.812, reb: -0.065, ast: 1.694, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: -0.079 } },
          { name: "Martin Tonejc", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Mervedi Miteo", min: 13, pts: 7, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 0.42, zScores: { pts: -0.062, reb: -0.426, ast: -0.294, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.071, ftImpact: 0.26, to: -0.079 } },
          { name: "Gevonte Ware", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.8, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.079 } },
          { name: "Diego Garavaglia", min: 13, pts: 5, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: -0.362, reb: 0.658, ast: 0.203, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Kaden Powers", min: 18, pts: 3, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -1.08, zScores: { pts: -0.662, reb: 0.658, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -1.107, ftImpact: -0.984, to: -0.079 } },
          { name: "Max Fradkin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Darin Smith Jr.", min: 13, pts: 19, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 5.56, zScores: { pts: 1.737, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 1.772, ftImpact: 0.415, to: 0.829 } },
          { name: "Imahri Wooten", min: 10, pts: 4, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.29, zScores: { pts: -0.512, reb: -1.148, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: -0.569, to: -0.079 } },
          { name: "Rasheed Jones", min: 18, pts: 5, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: 1.04, zScores: { pts: -0.362, reb: 0.658, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: -0.984, to: 0.829 } }
        ]
      }
    },
      {
      id: "401921824",
      line: "South Carolina State Bulldogs 63 @ South Carolina Gamecocks 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SCST", name: "South Carolina State Bulldogs", score: 63,
        players: [

        ]
      },
      home: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: 99,
        players: [
          { name: "Juan Fernandez", min: 20, pts: 17, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 5, fta: 7, composite: 2.54, zScores: { pts: 1.437, reb: 0.658, ast: 0.203, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.594, ftImpact: 0.105, to: -0.987 } },
          { name: "Aleksas Bieliauskas", min: 21, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.28, zScores: { pts: -0.212, reb: 0.658, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.155, to: -0.987 } },
          { name: "Camden Heide", min: 21, pts: 13, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -0.28, zScores: { pts: 0.837, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.939, ftImpact: 0, to: -0.987 } },
          { name: "Kory Mincy", min: 24, pts: 9, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: 4.51, zScores: { pts: 0.237, reb: -0.426, ast: 2.689, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0.675, to: -0.987 } },
          { name: "Marcus Johnson", min: 25, pts: 10, reb: 4, ast: 7, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 6, fta: 8, composite: 2.17, zScores: { pts: 0.387, reb: 0.297, ast: 2.689, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 0.52, to: 0.829 } },
          { name: "Hugo Lopez", min: 3, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -1.112, reb: -0.426, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Jakub Necas", min: 20, pts: 17, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 1, composite: 3.88, zScores: { pts: 1.437, reb: -0.426, ast: -0.294, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 2.534, ftImpact: 0.415, to: -1.895 } },
          { name: "Hayden Assemian", min: 12, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: -0.212, reb: -0.426, ast: 0.203, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.249, ftImpact: 0, to: 0.829 } },
          { name: "Grant Polk", min: 18, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.33, zScores: { pts: -0.212, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.31, ftImpact: -0.569, to: 0.829 } },
          { name: "Shane Blakeney", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.47, zScores: { pts: -0.662, reb: -0.426, ast: -0.294, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: -0.346, ftImpact: 0, to: -0.079 } },
          { name: "Eli Sparkman", min: 5, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.22, zScores: { pts: -0.512, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: -0.569, to: 0.829 } },
          { name: "Davion Hannah", min: 21, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.8, zScores: { pts: 0.087, reb: 0.297, ast: 0.203, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.285, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401918093",
      line: "Syracuse Orange 53 @ Florida State Seminoles 67 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Syr", name: "Syracuse Orange", score: 53,
        players: [
          { name: "Mark Morano", min: 31, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Amarri Monroe", min: 37, pts: 15, reb: 9, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 15, ftm: 2, fta: 3, composite: 0.29, zScores: { pts: 1.137, reb: 2.103, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.93, ftImpact: -0.155, to: -0.987 } },
          { name: "Sadiq White Jr.", min: 24, pts: 2, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.07, zScores: { pts: -0.812, reb: 1.38, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -1.869, ftImpact: 0, to: -0.079 } },
          { name: "Luke Wilson", min: 37, pts: 16, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 8, fta: 11, composite: 6.24, zScores: { pts: 1.287, reb: 1.741, ast: -0.294, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 1.285, ftImpact: 0.365, to: -0.079 } },
          { name: "Ryan Moesch", min: 34, pts: 15, reb: 3, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 18, ftm: 1, fta: 2, composite: -0.58, zScores: { pts: 1.137, reb: -0.065, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: -2.073, ftImpact: -0.569, to: -1.895 } },
          { name: "Francis Folefac", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.14, zScores: { pts: -0.962, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -0.569, to: 0.829 } },
          { name: "Abdramane Siby", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Aiden Tobiason", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -7.27, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.488, ftImpact: 0, to: -1.895 } },
          { name: "Kiyan Anthony", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: 0.829 } },
          { name: "Garwey Dual", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 67,
        players: [
          { name: "Cooper Schwieger", min: 27, pts: 2, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: -0.812, reb: 0.658, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0.829, to: 0.829 } },
          { name: "Marcis Ponder", min: 18, pts: 6, reb: 6, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: -0.212, reb: 1.019, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 1.249, ftImpact: 0, to: -1.895 } },
          { name: "Elisee Assui", min: 25, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.112, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: -0.987 } },
          { name: "Kam Taylor", min: 35, pts: 30, reb: 7, ast: 3, stl: 2, blk: 2, to: 3, tpm: 3, fgm: 10, fga: 15, ftm: 7, fta: 10, composite: 11.07, zScores: { pts: 3.386, reb: 1.38, ast: 0.7, stl: 1.219, blk: 2.346, tpm: 1.722, fgImpact: 2.259, ftImpact: -0.049, to: -1.895 } },
          { name: "Anthony Robinson II", min: 33, pts: 15, reb: 4, ast: 6, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 14, ftm: 6, fta: 8, composite: -0.96, zScores: { pts: 1.137, reb: 0.297, ast: 2.192, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -2.144, ftImpact: 0.52, to: -1.895 } },
          { name: "Alex Steen", min: 31, pts: 6, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -1.23, zScores: { pts: -0.212, reb: -0.065, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.155, to: -0.987 } },
          { name: "Martay Barnes", min: 10, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.812, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Brandon Bass Jr.", min: 21, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.96, zScores: { pts: -0.212, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -0.31, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401911318",
      line: "Maine Black Bears 46 @ Brown Bears 62 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ME", name: "Maine Black Bears", score: 46,
        players: [

        ]
      },
      home: {
        abbr: "Brown", name: "Brown Bears", score: 62,
        players: [
          { name: "N'famara Dabo", min: 19, pts: 7, reb: 7, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: -0.66, zScores: { pts: -0.062, reb: 1.38, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.071, ftImpact: -1.708, to: -0.079 } },
          { name: "Timmy Bollin", min: 32, pts: 6, reb: 5, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -1.5, zScores: { pts: -0.212, reb: 0.658, ast: 0.203, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: -1.968, to: -0.987 } },
          { name: "Adrian Uchidiuno", min: 28, pts: 9, reb: 4, ast: 1, stl: 4, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 0, fta: 1, composite: 0.76, zScores: { pts: 0.237, reb: 0.297, ast: -0.294, stl: 3.179, blk: 0.94, tpm: 0.141, fgImpact: -1.763, ftImpact: -0.984, to: -0.987 } },
          { name: "Luke Paragon", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -2.72, zScores: { pts: -0.362, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.107, ftImpact: -0.155, to: 0.829 } },
          { name: "Jeremiah Jenkins", min: 31, pts: 7, reb: 8, ast: 8, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: 3.29, zScores: { pts: -0.062, reb: 1.741, ast: 3.186, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.037, ftImpact: 0.415, to: -0.079 } },
          { name: "Wyatt DeGraaf", min: 16, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.46, zScores: { pts: -0.662, reb: -0.065, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: -0.727, ftImpact: -0.569, to: 0.829 } },
          { name: "Rykan Woo", min: 11, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: 0.087, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: -0.079 } },
          { name: "Brady Loughlin", min: 15, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.15, zScores: { pts: -0.212, reb: -0.426, ast: -0.791, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Isaiah Langham", min: 13, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.98, zScores: { pts: -0.212, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: -0.569, to: -0.079 } },
          { name: "Ray Cuevas", min: 11, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -5.32, zScores: { pts: -0.662, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: -0.569, to: -0.987 } },
          { name: "Jerrell Barron Jr.", min: 6, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.15, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Malcolm Wrisby-Jefferson", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401923321",
      line: "Columbia Lions 80 @ UAlbany Great Danes 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Colum", name: "Columbia Lions", score: 80,
        players: [
          { name: "Connor Igoe", min: 34, pts: 17, reb: 13, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 17, ftm: 1, fta: 5, composite: 3.88, zScores: { pts: 1.437, reb: 3.547, ast: 2.192, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: -0.895, ftImpact: -3.521, to: -0.987 } },
          { name: "Mason Ritter", min: 33, pts: 8, reb: 10, ast: 1, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 9.05, zScores: { pts: 0.087, reb: 2.464, ast: -0.294, stl: -0.742, blk: 6.565, tpm: -0.65, fgImpact: 0.868, ftImpact: 0.829, to: -0.079 } },
          { name: "Josh Pratt", min: 28, pts: 16, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 2, composite: -3.16, zScores: { pts: 1.287, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -0.133, ftImpact: -1.968, to: -0.987 } },
          { name: "Gerard O'Keefe", min: 30, pts: 15, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 14, ftm: 1, fta: 2, composite: 2.71, zScores: { pts: 1.137, reb: 0.658, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: -1.347, ftImpact: -0.569, to: 0.829 } },
          { name: "Josiah Cunningham", min: 22, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.15, zScores: { pts: 0.537, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.904, ftImpact: -0.569, to: 0.829 } },
          { name: "Douglas Langford", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.112, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Nigel Clarkson", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Trae Nunn", min: 14, pts: 8, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.09, zScores: { pts: 0.087, reb: -0.065, ast: -0.791, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 1.249, ftImpact: 0, to: -0.079 } },
          { name: "Michael Madueme", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Hampton Sanders", min: 24, pts: 5, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.362, reb: -0.426, ast: 1.694, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: 0, to: -0.987 } }
        ]
      },
      home: {
        abbr: "UALB", name: "UAlbany Great Danes", score: 75,
        players: [

        ]
      }
    },
      {
      id: "401916302",
      line: "Radford Highlanders 53 @ Maryland Terrapins 70 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RAD", name: "Radford Highlanders", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: 70,
        players: [
          { name: "Tomislav Buljan", min: 18, pts: 1, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -0.34, zScores: { pts: -0.962, reb: -0.065, ast: 0.203, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.381, ftImpact: -0.569, to: -0.079 } },
          { name: "Baba Oladotun", min: 33, pts: 20, reb: 6, ast: 5, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 9, fga: 16, ftm: 2, fta: 4, composite: 6.4, zScores: { pts: 1.887, reb: 1.019, ast: 1.694, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 1.081, ftImpact: -1.139, to: -0.079 } },
          { name: "Pharrel Payne", min: 34, pts: 19, reb: 11, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 13, ftm: 7, fta: 10, composite: 0.3, zScores: { pts: 1.737, reb: 2.825, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.168, ftImpact: -0.049, to: -2.803 } },
          { name: "Mike McNair Jr.", min: 26, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: 0.237, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.106, ftImpact: 0, to: -0.079 } },
          { name: "DJ Wagner", min: 33, pts: 14, reb: 2, ast: 3, stl: 5, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 4, composite: 2.96, zScores: { pts: 0.987, reb: -0.426, ast: 0.7, stl: 4.159, blk: -0.467, tpm: 2.513, fgImpact: 1.32, ftImpact: -3.936, to: -1.895 } },
          { name: "Austin Brown", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.27, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Robert Jennings II", min: 18, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 1.99, zScores: { pts: -0.362, reb: 1.019, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.833, ftImpact: 0.415, to: 0.829 } },
          { name: "Guillermo Del Pino", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.21, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -0.984, to: 0.829 } },
          { name: "Bishop Boswell", min: 28, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -4.13, zScores: { pts: -0.812, reb: -0.065, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0.829, to: -1.895 } }
        ]
      }
    },
      {
      id: "401928839",
      line: "Fairleigh Dickinson Knights 59 @ Villanova Wildcats 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "FDU", name: "Fairleigh Dickinson Knights", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "Vill", name: "Villanova Wildcats", score: 78,
        players: [
          { name: "Kwame Evans Jr.", min: 32, pts: 7, reb: 12, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.86, zScores: { pts: -0.062, reb: 3.186, ast: 0.203, stl: 0.239, blk: 0.94, tpm: 0.141, fgImpact: 0.106, ftImpact: 0, to: -1.895 } },
          { name: "Luigi Suigo", min: 24, pts: 16, reb: 9, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 2.02, zScores: { pts: 1.287, reb: 2.103, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.772, ftImpact: 0.829, to: -2.803 } },
          { name: "Tyler Perkins", min: 36, pts: 34, reb: 9, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 15, ftm: 11, fta: 14, composite: 12.07, zScores: { pts: 3.986, reb: 2.103, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 2.259, ftImpact: 1.61, to: -0.079 } },
          { name: "Jake Fiegen", min: 38, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.212, reb: -0.426, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.834, ftImpact: 0, to: -0.079 } },
          { name: "Elijah Crawford", min: 34, pts: 6, reb: 2, ast: 6, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.51, zScores: { pts: -0.212, reb: -0.426, ast: 2.192, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.656, ftImpact: 0, to: -1.895 } },
          { name: "Nico Onyekwere", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Adam Oumiddoch", min: 20, pts: 9, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -0.02, zScores: { pts: 0.237, reb: 0.297, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: -0.275, ftImpact: -1.968, to: -0.987 } },
          { name: "Carter Fisk", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Wade Chiddick", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Darryl Simmons II", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6.02, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401924916",
      line: "Westminster (UT) Griffins 62 @ UNLV Rebels 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WUUT", name: "Westminster (UT) Griffins", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: 88,
        players: [
          { name: "Tyler Harris", min: 24, pts: 9, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 4, fta: 7, composite: 0.96, zScores: { pts: 0.237, reb: 0.658, ast: -0.791, stl: -0.742, blk: 3.752, tpm: 0.141, fgImpact: -1.834, ftImpact: -1.293, to: 0.829 } },
          { name: "MJ Thomas", min: 7, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.08, zScores: { pts: -0.962, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -0.569, to: 0.829 } },
          { name: "Cam Miles", min: 22, pts: 15, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 6.02, zScores: { pts: 1.137, reb: -0.426, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 0.142, ftImpact: 1.659, to: 0.829 } },
          { name: "Terrance Ford Jr.", min: 25, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.662, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: 0, to: -0.079 } },
          { name: "AJ Storr", min: 23, pts: 16, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 5.71, zScores: { pts: 1.287, reb: -0.065, ast: -0.294, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.939, ftImpact: 2.488, to: 0.829 } },
          { name: "Moustapha Loum", min: 13, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.76, zScores: { pts: -0.662, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.415, to: 0.829 } },
          { name: "Jackson Kiss", min: 28, pts: 13, reb: 7, ast: 4, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 7.35, zScores: { pts: 0.837, reb: 1.38, ast: 1.197, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 1.32, ftImpact: 0.26, to: -0.987 } },
          { name: "Jalen Cunningham", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.19, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Issac Williamson", min: 18, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.34, zScores: { pts: -0.512, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.107, ftImpact: -0.569, to: -0.987 } },
          { name: "Kota Suttle Jr.", min: 14, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.05, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Sebastian Mack", min: 21, pts: 19, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 4.88, zScores: { pts: 1.737, reb: -0.065, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 1.427, ftImpact: -0.155, to: 0.829 } }
        ]
      }
    },
      {
      id: "401922524",
      line: "Northern Iowa Panthers 69 @ Belmont Bruins 58 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: 69,
        players: [
          { name: "Isaiah Johnson-Arigu", min: 29, pts: 21, reb: 8, ast: 0, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 6.25, zScores: { pts: 2.037, reb: 1.741, ast: -0.791, stl: 0.239, blk: 0.94, tpm: 1.722, fgImpact: 1.427, ftImpact: 0.829, to: -1.895 } },
          { name: "Ian Smikle", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -6.81, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: -1.968, to: -0.987 } },
          { name: "Carson Vis", min: 29, pts: 8, reb: 3, ast: 5, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.72, zScores: { pts: 0.087, reb: -0.065, ast: 1.694, stl: 3.179, blk: -0.467, tpm: 0.931, fgImpact: -0.656, ftImpact: 0, to: -0.987 } },
          { name: "Greyson Uelmen", min: 27, pts: 17, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 7, composite: 1.21, zScores: { pts: 1.437, reb: -0.426, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.177, ftImpact: 0.105, to: -0.987 } },
          { name: "Tate McCubbin", min: 30, pts: 13, reb: 1, ast: 3, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 4, composite: 4.15, zScores: { pts: 0.837, reb: -0.787, ast: 0.7, stl: 2.199, blk: 0.94, tpm: 1.722, fgImpact: -0.239, ftImpact: -1.139, to: -0.079 } },
          { name: "Will Gerdes", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Jules Isebaert", min: 22, pts: 0, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.58, zScores: { pts: -1.112, reb: -0.065, ast: 2.192, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Kyle Pock", min: 19, pts: 5, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.36, zScores: { pts: -0.362, reb: 1.38, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: -0.984, to: -0.987 } },
          { name: "Jalen Wilson", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.662, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Geon Hutchins", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.22, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: 0.829 } },
          { name: "Redek Born", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: 58,
        players: [
          { name: "Eoin Dillon", min: 36, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.212, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.453, ftImpact: 0, to: -0.987 } },
          { name: "Vincent Neugebauer", min: 22, pts: 14, reb: 10, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 8, fta: 8, composite: 3.74, zScores: { pts: 0.987, reb: 2.464, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.106, ftImpact: 3.318, to: -1.895 } },
          { name: "Jack Smiley", min: 33, pts: 13, reb: 5, ast: 4, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 5, fga: 14, ftm: 0, fta: 1, composite: -1.86, zScores: { pts: 0.837, reb: 0.658, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: -1.347, ftImpact: -0.984, to: -3.711 } },
          { name: "Jabez Jenkins", min: 23, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -5.33, zScores: { pts: -0.812, reb: 0.297, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0.829, to: -3.711 } },
          { name: "Isaiah West", min: 30, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.08, zScores: { pts: 0.687, reb: 0.297, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.558, ftImpact: -0.569, to: -0.987 } },
          { name: "Kayden Fish", min: 17, pts: 6, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.56, zScores: { pts: -0.212, reb: -0.065, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.833, ftImpact: 0.829, to: -0.079 } },
          { name: "Ethan Sage", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Matthew Zobrist", min: 15, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Aleksa Ristic", min: 12, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -0.662, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.727, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401922521",
      line: "Drake Bulldogs 66 @ Indiana State Sycamores 74 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 66,
        players: [
          { name: "Gabe Oldham", min: 18, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.39, zScores: { pts: -0.812, reb: 0.297, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.381, ftImpact: 0.829, to: -0.079 } },
          { name: "Jon Carroll", min: 34, pts: 18, reb: 10, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 17, ftm: 4, fta: 7, composite: -1.12, zScores: { pts: 1.587, reb: 2.464, ast: 0.7, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.895, ftImpact: -1.293, to: -2.803 } },
          { name: "Dre Kindell", min: 35, pts: 15, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: -0.92, zScores: { pts: 1.137, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.549, ftImpact: 0.829, to: -1.895 } },
          { name: "Owen Larson", min: 33, pts: 15, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 0.29, zScores: { pts: 1.137, reb: 0.658, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: -0.585, ftImpact: -0.155, to: -0.987 } },
          { name: "Eli Shetlar", min: 21, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.662, reb: 1.019, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.488, ftImpact: 0, to: -0.079 } },
          { name: "Justin Burns", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Bryson Bahl", min: 22, pts: 9, reb: 5, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 4.07, zScores: { pts: 0.237, reb: 0.658, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 0.106, ftImpact: -0.569, to: 0.829 } },
          { name: "Andrew Alia", min: 26, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -1.79, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0.829, to: 0.829 } }
        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 74,
        players: [
          { name: "Alessio Calamita", min: 18, pts: 4, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -0.22, zScores: { pts: -0.512, reb: 0.658, ast: 0.7, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.984, to: -0.079 } },
          { name: "Jackson Cooper", min: 23, pts: 8, reb: 4, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: 0.087, reb: 0.297, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: -1.895 } },
          { name: "Duce Paschal", min: 6, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.46, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0.415, to: 0.829 } },
          { name: "Maguire Mitchell", min: 34, pts: 20, reb: 6, ast: 1, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 7.41, zScores: { pts: 1.887, reb: 1.019, ast: -0.294, stl: 1.219, blk: 0.94, tpm: 1.722, fgImpact: -0.168, ftImpact: 2.073, to: -0.987 } },
          { name: "Meechie White", min: 26, pts: 18, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 8, fta: 8, composite: 7.15, zScores: { pts: 1.587, reb: 0.297, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.142, ftImpact: 3.318, to: -0.079 } },
          { name: "Kade Speckman", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Ian Thomas", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "EJ McQuillan", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.58, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Karmani Gregory", min: 37, pts: 9, reb: 4, ast: 7, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 5.12, zScores: { pts: 0.237, reb: 0.297, ast: 2.689, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -0.656, ftImpact: 0.829, to: 0.829 } },
          { name: "Chance Puryear", min: 32, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.23, zScores: { pts: 0.687, reb: -0.065, ast: -0.791, stl: -0.742, blk: 0.94, tpm: 0.931, fgImpact: 0.523, ftImpact: 0.829, to: -0.079 } }
        ]
      }
    },
      {
      id: "401909758",
      line: "Mississippi Valley State Delta Devils 49 @ Baylor Bears 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: 49,
        players: [

        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: 112,
        players: [
          { name: "Elijah Williams", min: 23, pts: 20, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 8, fga: 14, ftm: 0, fta: 2, composite: 2.19, zScores: { pts: 1.887, reb: 0.297, ast: -0.791, stl: -0.742, blk: 0.94, tpm: 2.513, fgImpact: 1.046, ftImpact: -1.968, to: -0.987 } },
          { name: "Juslin Bodo Bodo", min: 16, pts: 8, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 1, composite: 1.51, zScores: { pts: 0.087, reb: 0.658, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 1.666, ftImpact: -0.984, to: -0.079 } },
          { name: "Brett Decker Jr.", min: 21, pts: 8, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 0.9, zScores: { pts: 0.087, reb: 0.297, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.799, ftImpact: 0, to: -0.079 } },
          { name: "Dylan Mingo", min: 26, pts: 8, reb: 6, ast: 5, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 6.71, zScores: { pts: 0.087, reb: 1.019, ast: 1.694, stl: 3.179, blk: 0.94, tpm: -0.65, fgImpact: 0.523, ftImpact: 0, to: -0.079 } },
          { name: "Kayden Mingo", min: 23, pts: 17, reb: 8, ast: 7, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 9.65, zScores: { pts: 1.437, reb: 1.741, ast: 2.689, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 1.391, ftImpact: 0, to: -0.079 } },
          { name: "Evan Chatman", min: 15, pts: 8, reb: 5, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 3.5, zScores: { pts: 0.087, reb: 0.658, ast: 0.7, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.309, to: 0.829 } },
          { name: "Maikcol Perez", min: 9, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 0.17, zScores: { pts: -0.062, reb: 0.658, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.487, ftImpact: -0.569, to: 0.829 } },
          { name: "Isaac Celiscar", min: 18, pts: 6, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: -0.212, reb: 0.297, ast: 1.694, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.656, ftImpact: 0, to: 0.829 } },
          { name: "Tegra Makabu", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Mayo Soyoye", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -0.812, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Caden Powell", min: 14, pts: 5, reb: 10, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 5.34, zScores: { pts: -0.362, reb: 2.464, ast: 0.203, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.833, ftImpact: 0.415, to: 0.829 } },
          { name: "Drew Perry", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Isaac Williams IV", min: 22, pts: 18, reb: 1, ast: 5, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 1, fta: 3, composite: 5.59, zScores: { pts: 1.587, reb: -0.787, ast: 1.694, stl: 2.199, blk: 0.94, tpm: 1.722, fgImpact: -0.133, ftImpact: -1.553, to: -0.079 } },
          { name: "Andre Iguodala II", min: 2, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.362, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "James Goodis", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401906790",
      line: "North Florida Ospreys 61 @ Georgia Bulldogs 106 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNF", name: "North Florida Ospreys", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: 106,
        players: [
          { name: "Kanon Catchings", min: 27, pts: 21, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 8.02, zScores: { pts: 2.037, reb: 1.019, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 1.462, ftImpact: 0, to: 0.829 } },
          { name: "Kareem Stagg", min: 18, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.662, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.727, ftImpact: 0, to: 0.829 } },
          { name: "James Scott", min: 17, pts: 7, reb: 5, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 2.49, zScores: { pts: -0.062, reb: 0.658, ast: -0.294, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 0.071, ftImpact: 0.26, to: -0.079 } },
          { name: "Marcus Millender", min: 26, pts: 9, reb: 2, ast: 4, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.8, zScores: { pts: 0.237, reb: -0.426, ast: 1.197, stl: 3.179, blk: -0.467, tpm: 1.722, fgImpact: -0.656, ftImpact: 0, to: -0.987 } },
          { name: "Blue Cain", min: 24, pts: 17, reb: 4, ast: 6, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 3.82, zScores: { pts: 1.437, reb: 0.297, ast: 2.192, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.594, ftImpact: 1.089, to: -1.895 } },
          { name: "Hakeem Weems", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.84, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "David Ugonna Ike", min: 9, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.52, zScores: { pts: -0.962, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: -0.569, to: 0.829 } },
          { name: "Mading Kuany", min: 10, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 1.53, zScores: { pts: 0.387, reb: -0.426, ast: -0.791, stl: 0.239, blk: 0.94, tpm: 1.722, fgImpact: 0.106, ftImpact: -0.569, to: -0.079 } },
          { name: "Andrew Osasuyi", min: 14, pts: 8, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.7, zScores: { pts: 0.087, reb: 1.38, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 1.666, ftImpact: 0, to: 0.829 } },
          { name: "Brady Dunlap", min: 13, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.36, zScores: { pts: 0.237, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: -0.275, ftImpact: 0, to: 0.829 } },
          { name: "Kemauri Millender", min: 2, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.82, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Donovan Williams Jr.", min: 13, pts: 2, reb: 3, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.812, reb: -0.065, ast: 0.7, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Freddie Dilione V", min: 23, pts: 16, reb: 4, ast: 5, stl: 4, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 11.1, zScores: { pts: 1.287, reb: 0.297, ast: 1.694, stl: 3.179, blk: -0.467, tpm: 2.513, fgImpact: 0.939, ftImpact: 0.829, to: 0.829 } },
          { name: "Brandon Klatsky", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401911479",
      line: "Lincoln (CA) Oaklanders 48 @ San José State Spartans 108 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LNCA", name: "Lincoln (CA) Oaklanders", score: 48,
        players: [

        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: 108,
        players: [
          { name: "Robert Vaihola", min: 12, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.19, zScores: { pts: 0.087, reb: 0.297, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.666, ftImpact: 0, to: 0.829 } },
          { name: "Mookie Cook", min: 12, pts: 3, reb: 2, ast: 6, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.86, zScores: { pts: -0.662, reb: -0.426, ast: 2.192, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Joey Chammaa", min: 12, pts: 11, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 2.39, zScores: { pts: 0.537, reb: -0.426, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.701, ftImpact: -0.569, to: 0.829 } },
          { name: "JaVaughn Hannah", min: 14, pts: 7, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.18, zScores: { pts: -0.062, reb: -0.787, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.106, ftImpact: 0, to: 0.829 } },
          { name: "Mekhi Mason", min: 12, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.38, zScores: { pts: 0.837, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.558, ftImpact: 0, to: 0.829 } },
          { name: "KJ Martin Jr.", min: 15, pts: 0, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.46, zScores: { pts: -1.112, reb: 1.38, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -1.905, ftImpact: 0, to: -0.079 } },
          { name: "Zine Eddine Bedri", min: 15, pts: 11, reb: 11, ast: 4, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 6.65, zScores: { pts: 0.537, reb: 2.825, ast: 1.197, stl: 2.199, blk: 0.94, tpm: -0.65, fgImpact: 0.177, ftImpact: 0.415, to: -0.987 } },
          { name: "Luke Howard", min: 9, pts: 13, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 4.49, zScores: { pts: 0.837, reb: 1.019, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 2.082, ftImpact: 0, to: 0.829 } },
          { name: "Moses Dau", min: 4, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.812, reb: 0.658, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Oliver Kullamae", min: 16, pts: 3, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.84, zScores: { pts: -0.662, reb: -0.065, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: 0, to: -0.079 } },
          { name: "Brayden Barrett", min: 13, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.53, zScores: { pts: -0.812, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Cade Krueger", min: 9, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.812, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: 0.829 } },
          { name: "Rokiem Green", min: 16, pts: 4, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.18, zScores: { pts: -0.512, reb: -0.065, ast: 0.203, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -1.834, ftImpact: 0, to: -0.079 } },
          { name: "Pasha Goodarzi", min: 26, pts: 27, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 9, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 8.49, zScores: { pts: 2.936, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 6.466, fgImpact: 0.319, ftImpact: 0, to: 0.829 } },
          { name: "Maurice Odum", min: 15, pts: 2, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.812, reb: 0.297, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401925111",
      line: "UT Rio Grande Valley Vaqueros 67 @ Arkansas Razorbacks 84 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "RGV", name: "UT Rio Grande Valley Vaqueros", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: 84,
        players: [
          { name: "Caleb Ourigou", min: 15, pts: 5, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.12, zScores: { pts: -0.362, reb: 0.658, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.569, to: -0.079 } },
          { name: "JJ Andrews", min: 26, pts: 8, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.39, zScores: { pts: 0.087, reb: 1.019, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: 0.829, to: -0.079 } },
          { name: "Davion Thompson", min: 23, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: -3.06, zScores: { pts: -0.212, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.488, ftImpact: 1.659, to: -0.079 } },
          { name: "Jordan Smith Jr.", min: 31, pts: 17, reb: 6, ast: 6, stl: 2, blk: 1, to: 4, tpm: 2, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: 4.61, zScores: { pts: 1.437, reb: 1.019, ast: 2.192, stl: 1.219, blk: 0.94, tpm: 0.931, fgImpact: 0.248, ftImpact: -0.569, to: -2.803 } },
          { name: "Billy Richmond III", min: 37, pts: 13, reb: 5, ast: 8, stl: 4, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 7.19, zScores: { pts: 0.837, reb: 0.658, ast: 3.186, stl: 3.179, blk: 2.346, tpm: -0.65, fgImpact: 0.177, ftImpact: 0.26, to: -2.803 } },
          { name: "Abdou Toure", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.59, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: -0.984, to: 0.829 } },
          { name: "Miikka Muurinen", min: 10, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.362, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0, to: -0.079 } },
          { name: "Cooper Bowser", min: 25, pts: 18, reb: 7, ast: 4, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 7, fga: 7, ftm: 4, fta: 4, composite: 10.67, zScores: { pts: 1.587, reb: 1.38, ast: 1.197, stl: 1.219, blk: 2.346, tpm: -0.65, fgImpact: 2.915, ftImpact: 1.659, to: -0.987 } },
          { name: "Maper Maker", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Jeremiah Wilkinson", min: 19, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: -2.24, zScores: { pts: 0.687, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.142, ftImpact: -1.139, to: -0.079 } }
        ]
      }
    },
      {
      id: "401922523",
      line: "UIC Flames 64 @ Murray State Racers 102 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIC", name: "UIC Flames", score: 64,
        players: [
          { name: "DJ Hudson", min: 17, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: -0.45, zScores: { pts: 0.387, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.701, ftImpact: 0, to: -0.079 } },
          { name: "Rashund Washington Jr.", min: 29, pts: 10, reb: 7, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -1.24, zScores: { pts: 0.387, reb: 1.38, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.142, ftImpact: 0.829, to: -2.803 } },
          { name: "Mekhi Lowery", min: 30, pts: 5, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 0.2, zScores: { pts: -0.362, reb: -0.426, ast: 0.7, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: -0.569, to: -0.079 } },
          { name: "Benny Gealer", min: 26, pts: 17, reb: 1, ast: 1, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 7, fta: 7, composite: 5.82, zScores: { pts: 1.437, reb: -0.787, ast: -0.294, stl: 3.179, blk: -0.467, tpm: 0.931, fgImpact: -1.001, ftImpact: 2.903, to: -0.079 } },
          { name: "Gabe Cupps", min: 23, pts: 3, reb: 4, ast: 5, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -4.52, zScores: { pts: -0.662, reb: 0.297, ast: 1.694, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0.26, to: -3.711 } },
          { name: "Dikembe Shaw", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } },
          { name: "Nano Barrantes", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -6.12, zScores: { pts: -0.362, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: -1.708, to: -0.987 } },
          { name: "Lucas Scroggins", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.079 } },
          { name: "Jayce Nathaniel", min: 21, pts: 6, reb: 9, ast: 1, stl: 2, blk: 0, to: 6, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.78, zScores: { pts: -0.212, reb: 2.103, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 0.829, to: -4.619 } },
          { name: "Elijah Garrett", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Ahmad Henderson II", min: 16, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.212, reb: -0.787, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.453, ftImpact: -0.569, to: -0.987 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 102,
        players: [
          { name: "Brigham Rogers", min: 21, pts: 6, reb: 6, ast: 2, stl: 1, blk: 4, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: 1.78, zScores: { pts: -0.212, reb: 1.019, ast: 0.203, stl: 0.239, blk: 5.158, tpm: -0.65, fgImpact: 0.868, ftImpact: -2.952, to: -1.895 } },
          { name: "Talis Soulhac", min: 15, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -3.28, zScores: { pts: -0.662, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0.26, to: -0.079 } },
          { name: "Roman Domon", min: 30, pts: 32, reb: 4, ast: 5, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 15, ftm: 11, fta: 12, composite: 12.28, zScores: { pts: 3.686, reb: 0.297, ast: 1.694, stl: 2.199, blk: -0.467, tpm: 1.722, fgImpact: 1.462, ftImpact: 3.578, to: -1.895 } },
          { name: "Brayden Shorter", min: 19, pts: 17, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 5.65, zScores: { pts: 1.437, reb: -0.065, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 2.513, fgImpact: 0.975, ftImpact: 0.415, to: -0.079 } },
          { name: "Lachlan Crate", min: 11, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: -3.05, zScores: { pts: -0.212, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: -1.139, to: -0.079 } },
          { name: "Jonas Boulefaa", min: 19, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2, zScores: { pts: -0.212, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.071, ftImpact: 0, to: -0.987 } },
          { name: "Pavle Nikolic", min: 22, pts: 12, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 2.67, zScores: { pts: 0.687, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.701, ftImpact: 0.829, to: 0.829 } },
          { name: "Mark Padjen", min: 5, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Mathis Courbon", min: 8, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Ben Shtolzberg", min: 12, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: -0.362, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "Kaden Magwood", min: 14, pts: 10, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 0.35, zScores: { pts: 0.387, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -0.275, ftImpact: 0.829, to: -0.079 } },
          { name: "Christian Jones", min: 22, pts: 2, reb: 1, ast: 11, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 4.19, zScores: { pts: -0.812, reb: -0.787, ast: 4.677, stl: 3.179, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.987 } },
          { name: "Navon Shabazz", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401922522",
      line: "Illinois State Redbirds 82 @ Evansville Purple Aces 59 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: 82,
        players: [
          { name: "Noah Cleveland", min: 29, pts: 16, reb: 12, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 8.72, zScores: { pts: 1.287, reb: 3.186, ast: 1.694, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.772, ftImpact: -0.155, to: 0.829 } },
          { name: "Chase Walker", min: 18, pts: 17, reb: 4, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 9, ftm: 5, fta: 6, composite: -0.78, zScores: { pts: 1.437, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 1.356, ftImpact: 1.089, to: -2.803 } },
          { name: "Mason Klabo", min: 34, pts: 7, reb: 6, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 2.61, zScores: { pts: -0.062, reb: 1.019, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: 0.829, to: -0.079 } },
          { name: "Johnny Kinziger", min: 26, pts: 8, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.22, zScores: { pts: 0.087, reb: -0.065, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.037, ftImpact: 0, to: 0.829 } },
          { name: "Malik Messina-Moore", min: 32, pts: 21, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 7.18, zScores: { pts: 2.037, reb: -0.065, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 1.462, ftImpact: 0.829, to: 0.829 } },
          { name: "Nick Allen", min: 16, pts: 10, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 5.15, zScores: { pts: 0.387, reb: 0.658, ast: 0.203, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 1.285, ftImpact: 0.829, to: 0.829 } },
          { name: "Louie Semona III", min: 13, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.46, zScores: { pts: -0.962, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.569, to: 0.829 } },
          { name: "Zaxton King", min: 17, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.88, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0, to: 0.829 } },
          { name: "Deng Garang", min: 15, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.19, zScores: { pts: -0.812, reb: 0.297, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 59,
        players: [
          { name: "Gustav Winther", min: 16, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -4.05, zScores: { pts: -0.812, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: -0.984, to: 0.829 } },
          { name: "AJ Casey", min: 28, pts: 8, reb: 8, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 6, composite: -0.46, zScores: { pts: 0.087, reb: 1.741, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: -1.708, to: -0.987 } },
          { name: "Bryce Quinet", min: 33, pts: 2, reb: 3, ast: 6, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 10, ftm: 2, fta: 2, composite: -4.01, zScores: { pts: -0.812, reb: -0.065, ast: 2.192, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -3.81, ftImpact: 0.829, to: -1.895 } },
          { name: "Max Langenfeld", min: 26, pts: 14, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 1, composite: 1.37, zScores: { pts: 0.987, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.177, ftImpact: -0.984, to: 0.829 } },
          { name: "Makuei Riek", min: 26, pts: 13, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 6, composite: 1.01, zScores: { pts: 0.837, reb: -0.426, ast: 0.203, stl: -0.742, blk: 0.94, tpm: 0.931, fgImpact: 0.142, ftImpact: -1.708, to: 0.829 } },
          { name: "Yannick Pinas", min: 3, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.73, zScores: { pts: -1.112, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "James Dyson-Merwe", min: 11, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -6.25, zScores: { pts: -0.812, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: -1.968, to: -1.895 } },
          { name: "Caden Symons", min: 24, pts: 16, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 3, composite: -0.44, zScores: { pts: 1.287, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.975, ftImpact: -1.553, to: -0.079 } },
          { name: "Junior Kemm", min: 20, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.78, zScores: { pts: -1.112, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: 0.829 } },
          { name: "Luke Ellspermann", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Aaron Gutman", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3.01, zScores: { pts: -0.812, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0.829, to: 0.829 } }
        ]
      }
    },
      {
      id: "401919743",
      line: "Chicago State Cougars 62 @ Northwestern Wildcats 83 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: 62,
        players: [

        ]
      },
      home: {
        abbr: "NW", name: "Northwestern Wildcats", score: 83,
        players: [
          { name: "Okku Federiko", min: 22, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.42, zScores: { pts: -0.212, reb: 0.297, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 1.249, ftImpact: 0, to: 0.829 } },
          { name: "Jack Karasinski", min: 27, pts: 15, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.81, zScores: { pts: 1.137, reb: -0.065, ast: 0.203, stl: 0.239, blk: 0.94, tpm: 1.722, fgImpact: -0.204, ftImpact: 0.829, to: -0.987 } },
          { name: "Jake West", min: 31, pts: 8, reb: 1, ast: 9, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.5, zScores: { pts: 0.087, reb: -0.787, ast: 3.683, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.868, ftImpact: 0, to: -0.079 } },
          { name: "Jayden Hodge", min: 20, pts: 9, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.9, zScores: { pts: 0.237, reb: 0.658, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: -0.569, to: -0.079 } },
          { name: "LA Pratt", min: 26, pts: 11, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 3.02, zScores: { pts: 0.537, reb: -0.787, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.142, ftImpact: 0.415, to: 0.829 } },
          { name: "Yohan Traore", min: 18, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -5.62, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: -1.968, to: 0.829 } },
          { name: "Colin Smith", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.52, zScores: { pts: -0.212, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0.415, to: 0.829 } },
          { name: "Phoenix Gill", min: 21, pts: 2, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.94, zScores: { pts: -0.812, reb: -0.426, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.869, ftImpact: 0, to: 0.829 } },
          { name: "Dylan Williams", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Angelo Ciaravino", min: 27, pts: 24, reb: 7, ast: 4, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 10, fga: 12, ftm: 1, fta: 2, composite: 11.63, zScores: { pts: 2.486, reb: 1.38, ast: 1.197, stl: 0.239, blk: 0.94, tpm: 1.722, fgImpact: 3.402, ftImpact: -0.569, to: 0.829 } }
        ]
      }
    },
      {
      id: "401919055",
      line: "Oral Roberts Golden Eagles 67 @ TCU Horned Frogs 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ORU", name: "Oral Roberts Golden Eagles", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "TCU", name: "TCU Horned Frogs", score: 78,
        players: [
          { name: "Xavier Edmonds", min: 26, pts: 12, reb: 8, ast: 4, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 5.36, zScores: { pts: 0.687, reb: 1.741, ast: 1.197, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 0.939, ftImpact: -0.155, to: -0.987 } },
          { name: "Robbie Avila", min: 24, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 0.21, zScores: { pts: 0.687, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.939, ftImpact: 0.829, to: 0.829 } },
          { name: "Tanner Toolson", min: 33, pts: 14, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 5.27, zScores: { pts: 0.987, reb: -0.065, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 1.32, ftImpact: -0.569, to: -0.079 } },
          { name: "Brock Harding", min: 35, pts: 13, reb: 3, ast: 11, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 9.28, zScores: { pts: 0.837, reb: -0.065, ast: 4.677, stl: 2.199, blk: 0.94, tpm: 0.141, fgImpact: -0.204, ftImpact: 0.829, to: -0.079 } },
          { name: "Micah Robinson", min: 33, pts: 12, reb: 7, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: -1.58, zScores: { pts: 0.687, reb: 1.38, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.142, ftImpact: -0.309, to: -2.803 } },
          { name: "Ryan Hunt", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "DJ Thomas", min: 22, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: 0.237, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.904, ftImpact: 0, to: 0.829 } },
          { name: "Luke Bamgboye", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -1.36, zScores: { pts: -0.512, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 1.659, to: 0.829 } },
          { name: "Trent Lincoln", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Gavin Sykes", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -0.812, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.869, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401917593",
      line: "Dominican (CA) Penguins 70 @ Santa Clara Broncos 139 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "DMCA", name: "Dominican (CA) Penguins", score: 70,
        players: [

        ]
      },
      home: {
        abbr: "SCla", name: "Santa Clara Broncos", score: 139,
        players: [
          { name: "Elijah Mahi", min: 14, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.66, zScores: { pts: 0.087, reb: -0.787, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.106, ftImpact: 0, to: 0.829 } },
          { name: "Chris Tadjo", min: 9, pts: 7, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 1.41, zScores: { pts: -0.062, reb: 0.658, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 1.249, ftImpact: -0.569, to: 0.829 } },
          { name: "Brad Longcor III", min: 14, pts: 6, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.63, zScores: { pts: -0.212, reb: 0.297, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.31, ftImpact: 0.829, to: -0.079 } },
          { name: "Jake Ensminger", min: 17, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: -0.95, zScores: { pts: 0.087, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.487, ftImpact: -0.155, to: -0.987 } },
          { name: "Fedor Zugic", min: 14, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.31, zScores: { pts: 0.837, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.523, ftImpact: 0.829, to: 0.829 } },
          { name: "Noah Badibanga", min: 13, pts: 9, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 6, composite: 1.25, zScores: { pts: 0.237, reb: 0.297, ast: 0.203, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.868, ftImpact: -1.708, to: 0.829 } },
          { name: "Francis Chukwudebelu", min: 22, pts: 9, reb: 7, ast: 0, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 6.64, zScores: { pts: 0.237, reb: 1.38, ast: -0.791, stl: 1.219, blk: 2.346, tpm: 0.141, fgImpact: 1.285, ftImpact: 0, to: 0.829 } },
          { name: "Brayde Kuykendall", min: 13, pts: 17, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 5, fta: 8, composite: 1.26, zScores: { pts: 1.437, reb: -0.426, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.975, ftImpact: -0.879, to: 0.829 } },
          { name: "Eli Jolin", min: 13, pts: 12, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 5.14, zScores: { pts: 0.687, reb: 0.297, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.939, ftImpact: 0, to: 0.829 } },
          { name: "Sash Gavalyugov", min: 13, pts: 14, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 3.7, zScores: { pts: 0.987, reb: -0.426, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 1.32, ftImpact: 0.829, to: -1.895 } },
          { name: "KJ Cochran", min: 16, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 5.04, zScores: { pts: 1.137, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.904, ftImpact: 1.659, to: 0.829 } },
          { name: "Thierry Darlan", min: 21, pts: 10, reb: 8, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: 6.82, zScores: { pts: 0.387, reb: 1.741, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 1.249, ftImpact: 0.415, to: 0.829 } },
          { name: "David Castillo", min: 21, pts: 11, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 3.99, zScores: { pts: 0.537, reb: 0.297, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -1.418, ftImpact: 1.659, to: 0.829 } }
        ]
      }
    },
      {
      id: "401916312",
      line: "UTSA Roadrunners 56 @ Minnesota Golden Gophers 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: 56,
        players: [
          { name: "Ashton Smith", min: 18, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.58, zScores: { pts: -0.512, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "JJ Kelly", min: 33, pts: 14, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 14, ftm: 1, fta: 7, composite: -3.07, zScores: { pts: 0.987, reb: -0.426, ast: -0.294, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: -0.549, ftImpact: -5.489, to: 0.829 } },
          { name: "KJ Tenner", min: 31, pts: 15, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 17, ftm: 1, fta: 2, composite: -0.76, zScores: { pts: 1.137, reb: -0.065, ast: 1.694, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -1.692, ftImpact: -0.569, to: -0.987 } },
          { name: "Shey Eberwein", min: 21, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -0.812, reb: -0.787, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: 0, to: -0.079 } },
          { name: "Isaiah Watts", min: 31, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 14, ftm: 1, fta: 1, composite: -0.52, zScores: { pts: 0.537, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -2.144, ftImpact: 0.415, to: 0.829 } },
          { name: "Jayson Peterson", min: 15, pts: 2, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -0.09, zScores: { pts: -0.812, reb: 0.297, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.984, to: 0.829 } },
          { name: "Mike Broxton Jr.", min: 7, pts: 0, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.2, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Josiah LeGree", min: 20, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -5.8, zScores: { pts: -1.112, reb: -0.787, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -2.667, ftImpact: 0, to: -0.079 } },
          { name: "Isaiah Coleman", min: 15, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.04, zScores: { pts: -0.512, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0.829, to: 0.829 } },
          { name: "Demari Williams", min: 9, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -3.22, zScores: { pts: -0.512, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.984, to: -0.079 } }
        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 91,
        players: [
          { name: "Jaylen Crocker-Johnson", min: 24, pts: 16, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 4.42, zScores: { pts: 1.287, reb: 2.103, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.594, ftImpact: 0, to: -0.079 } },
          { name: "Malick Kordel", min: 21, pts: 21, reb: 6, ast: 6, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 9, fga: 10, ftm: 3, fta: 4, composite: 10.25, zScores: { pts: 2.037, reb: 1.019, ast: 2.192, stl: -0.742, blk: 3.752, tpm: -0.65, fgImpact: 3.367, ftImpact: 0.26, to: -0.987 } },
          { name: "Isaac Asuma", min: 32, pts: 23, reb: 2, ast: 5, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 11, fga: 13, ftm: 0, fta: 0, composite: 11.96, zScores: { pts: 2.337, reb: -0.426, ast: 1.694, stl: 1.219, blk: 2.346, tpm: 0.141, fgImpact: 3.819, ftImpact: 0, to: 0.829 } },
          { name: "Cade Tyson", min: 27, pts: 12, reb: 6, ast: 4, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 7.24, zScores: { pts: 0.687, reb: 1.019, ast: 1.197, stl: -0.742, blk: 2.346, tpm: 0.931, fgImpact: 0.142, ftImpact: 0.829, to: 0.829 } },
          { name: "Kyan Evans", min: 25, pts: 7, reb: 1, ast: 7, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -2.34, zScores: { pts: -0.062, reb: -0.787, ast: 2.689, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 0.26, to: -1.895 } },
          { name: "Nolen Anderson", min: 8, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: -0.812, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0.829, to: 0.829 } },
          { name: "Bobby Durkin", min: 18, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.95, zScores: { pts: -0.512, reb: -0.065, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0.829, to: -0.079 } },
          { name: "Chadrack Mpoyi", min: 10, pts: 0, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -1.112, reb: 0.658, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } },
          { name: "Nolan Groves", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.079 } },
          { name: "Cedric Tomes", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Kai Shinholster", min: 18, pts: 4, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.68, zScores: { pts: -0.512, reb: 0.297, ast: -0.791, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: -0.079 } },
          { name: "Winters Grady", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401911355",
      line: "Justice Lions 84 @ Grand Canyon Lopes 114 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "JUS", name: "Justice Lions", score: 84,
        players: [

        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: 114,
        players: [
          { name: "Amarion Dickerson", min: 30, pts: 15, reb: 7, ast: 3, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 6.32, zScores: { pts: 1.137, reb: 1.38, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 2.513, fgImpact: 0.142, ftImpact: 0.26, to: -0.987 } },
          { name: "Blake Barkley", min: 16, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -2.93, zScores: { pts: -0.662, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0.26, to: 0.829 } },
          { name: "Efe Demirel", min: 21, pts: 16, reb: 4, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 6, fta: 7, composite: 9.05, zScores: { pts: 1.287, reb: 0.297, ast: -0.294, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 2.082, ftImpact: 1.504, to: 0.829 } },
          { name: "Jaden Henley", min: 24, pts: 15, reb: 7, ast: 4, stl: 5, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 9.22, zScores: { pts: 1.137, reb: 1.38, ast: 1.197, stl: 4.159, blk: -0.467, tpm: 0.931, fgImpact: -0.204, ftImpact: 0.26, to: 0.829 } },
          { name: "Tre Holloman", min: 28, pts: 16, reb: 1, ast: 7, stl: 3, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 10.76, zScores: { pts: 1.287, reb: -0.787, ast: 2.689, stl: 2.199, blk: 2.346, tpm: 2.513, fgImpact: 0.594, ftImpact: 0, to: -0.079 } },
          { name: "Tyler Behrend", min: 20, pts: 9, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.42, zScores: { pts: 0.237, reb: 1.38, ast: -0.294, stl: 0.239, blk: 0.94, tpm: 0.141, fgImpact: -0.239, ftImpact: 0, to: -0.987 } },
          { name: "Ezra Ausar", min: 19, pts: 18, reb: 7, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 6, fta: 12, composite: 1.47, zScores: { pts: 1.587, reb: 1.38, ast: -0.294, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 2.118, ftImpact: -3.416, to: -0.987 } },
          { name: "Micah Tucker", min: 19, pts: 8, reb: 0, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: 0.087, reb: -1.148, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.799, ftImpact: 0, to: 0.829 } },
          { name: "Jaden Zimmerman", min: 21, pts: 11, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: 0.537, reb: 1.38, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.558, ftImpact: 0, to: 0.829 } },
          { name: "Jaqari Miles", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401909806",
      line: "Omaha Mavericks 59 @ Kansas State Wildcats 76 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "OMA", name: "Omaha Mavericks", score: 59,
        players: [

        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: 76,
        players: [
          { name: "Timo Malovec", min: 25, pts: 7, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 5, fta: 6, composite: -1.19, zScores: { pts: -0.062, reb: -0.065, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.488, ftImpact: 1.089, to: -0.987 } },
          { name: "Brock Vice", min: 23, pts: 13, reb: 6, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 5, composite: 3.25, zScores: { pts: 0.837, reb: 1.019, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.142, ftImpact: 2.073, to: -0.987 } },
          { name: "Isaiah Abraham", min: 24, pts: 11, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.52, zScores: { pts: 0.537, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.142, ftImpact: 0, to: 0.829 } },
          { name: "Brandon Rechsteiner", min: 31, pts: 16, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 2.86, zScores: { pts: 1.287, reb: 0.297, ast: 1.694, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: -0.585, ftImpact: -0.155, to: -0.987 } },
          { name: "Jaden Schutt", min: 26, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.212, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -1.072, ftImpact: 0, to: -0.079 } },
          { name: "Nash Stark", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Devin Hutcherson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Dez Lindsay", min: 16, pts: 11, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 1.6, zScores: { pts: 0.537, reb: -1.148, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.106, ftImpact: 1.659, to: 0.829 } },
          { name: "Pape N'Diaye", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.24, zScores: { pts: -0.512, reb: -1.148, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "JT Rock", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -4.61, zScores: { pts: -0.512, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: -0.984, to: -0.987 } },
          { name: "Jaylen Alexander", min: 23, pts: 4, reb: 5, ast: 4, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 4.69, zScores: { pts: -0.512, reb: 0.658, ast: 1.197, stl: 3.179, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "Andrej Kostic", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Montana Wheeler", min: 13, pts: 0, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.82, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } }
        ]
      }
    },
      {
      id: "401909782",
      line: "New Hampshire Wildcats 41 @ Iowa State Cyclones 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNH", name: "New Hampshire Wildcats", score: 41,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: 97,
        players: [
          { name: "Tre Singleton", min: 28, pts: 19, reb: 11, ast: 1, stl: 4, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 12, ftm: 5, fta: 7, composite: 6.96, zScores: { pts: 1.737, reb: 2.825, ast: -0.294, stl: 3.179, blk: 0.94, tpm: -0.65, fgImpact: 1.01, ftImpact: 0.105, to: -1.895 } },
          { name: "Blake Buchanan", min: 23, pts: 1, reb: 9, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.35, zScores: { pts: -0.962, reb: 2.103, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.569, to: -0.987 } },
          { name: "Killyan Toure", min: 25, pts: 19, reb: 5, ast: 5, stl: 6, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 10, ftm: 1, fta: 2, composite: 11.61, zScores: { pts: 1.737, reb: 0.658, ast: 1.694, stl: 5.139, blk: -0.467, tpm: 0.931, fgImpact: 2.57, ftImpact: -0.569, to: -0.079 } },
          { name: "Jamarion Batemon", min: 32, pts: 17, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 8, fta: 8, composite: 2.66, zScores: { pts: 1.437, reb: 1.019, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.763, ftImpact: 3.318, to: -0.987 } },
          { name: "Tamin Lipsey", min: 32, pts: 26, reb: 4, ast: 6, stl: 3, blk: 0, to: 0, tpm: 4, fgm: 9, fga: 14, ftm: 4, fta: 4, composite: 13.85, zScores: { pts: 2.786, reb: 0.297, ast: 2.192, stl: 2.199, blk: -0.467, tpm: 2.513, fgImpact: 1.843, ftImpact: 1.659, to: 0.829 } },
          { name: "Dorian Rinaldo-Komlan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Dominykas Pleta", min: 16, pts: 4, reb: 7, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 2.91, zScores: { pts: -0.512, reb: 1.38, ast: 0.203, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.829, to: 0.829 } },
          { name: "Taj Manning", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Xzavion Mitchell", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.1, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Anthony Rise", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Jaquan Johnson", min: 16, pts: 11, reb: 0, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 2.85, zScores: { pts: 0.537, reb: -1.148, ast: 0.7, stl: 2.199, blk: -0.467, tpm: 0.931, fgImpact: -0.239, ftImpact: 0.415, to: -0.079 } },
          { name: "Yusef Gray Jr.", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.69, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -1.968, to: 0.829 } },
          { name: "Leon Bond III", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.56, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } }
        ]
      }
    },
      {
      id: "401909770",
      line: "Denver Pioneers 66 @ Colorado Buffaloes 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: 66,
        players: [
          { name: "Oskar Stumer", min: 30, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.1, zScores: { pts: -1.112, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: -0.987 } },
          { name: "Harry Bates", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -0.512, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: -0.987 } },
          { name: "Shaun Wysocki", min: 38, pts: 18, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 12, ftm: 1, fta: 1, composite: 2.92, zScores: { pts: 1.587, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 1.808, ftImpact: 0.415, to: -0.079 } },
          { name: "Carson Johnson", min: 40, pts: 19, reb: 1, ast: 5, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 16, ftm: 1, fta: 2, composite: 0.26, zScores: { pts: 1.737, reb: -0.787, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.284, ftImpact: -0.569, to: -2.803 } },
          { name: "Kam Martin", min: 33, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 0.1, zScores: { pts: 0.537, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.106, ftImpact: -0.309, to: 0.829 } },
          { name: "Charlie Dimmock", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Jordan Rogers", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Spencer Mahoney", min: 23, pts: 10, reb: 7, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 4, fta: 7, composite: 0.24, zScores: { pts: 0.387, reb: 1.38, ast: -0.294, stl: 0.239, blk: 2.346, tpm: -0.65, fgImpact: -1.799, ftImpact: -1.293, to: -0.079 } },
          { name: "Baba Mbengue", min: 7, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -1.112, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "CJ Hyland", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Logan Threatt", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.23, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0.829, to: 0.829 } }
        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 73,
        players: [
          { name: "Noah Feddersen", min: 19, pts: 5, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 0.43, zScores: { pts: -0.362, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: 0.415, to: -0.079 } },
          { name: "Alex Dickeson", min: 29, pts: 4, reb: 1, ast: 4, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: -0.512, reb: -0.787, ast: 1.197, stl: 2.199, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Josiah Sanders", min: 21, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -1.02, zScores: { pts: 0.237, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.275, ftImpact: 0.829, to: 0.829 } },
          { name: "Jalin Holland", min: 23, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: -0.54, zScores: { pts: 0.837, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.62, ftImpact: 1.659, to: -0.987 } },
          { name: "Barrington Hargress", min: 33, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 6, fta: 6, composite: 4.69, zScores: { pts: 1.737, reb: -0.065, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.975, ftImpact: 2.488, to: -0.079 } },
          { name: "Goc Malual", min: 14, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.66, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "David Gomez", min: 14, pts: 7, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -1.36, zScores: { pts: -0.062, reb: -0.065, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.106, ftImpact: -0.569, to: -0.079 } },
          { name: "Justin Neely", min: 20, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: -0.31, zScores: { pts: 0.537, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.523, ftImpact: -1.139, to: 0.829 } },
          { name: "Amir Jones", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Ian Inman", min: 26, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -7.78, zScores: { pts: -0.662, reb: 0.658, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -2.25, ftImpact: -0.569, to: -2.803 } }
        ]
      }
    },
      {
      id: "401920805",
      line: "Morgan State Bears 56 @ Auburn Tigers 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "MORG", name: "Morgan State Bears", score: 56,
        players: [

        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: 109,
        players: [
          { name: "Adam Olsen", min: 22, pts: 13, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 0.72, zScores: { pts: 0.837, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: -0.239, ftImpact: -0.569, to: 0.829 } },
          { name: "Thomas Dowd", min: 20, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.42, zScores: { pts: -0.212, reb: 0.658, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.868, ftImpact: 0, to: -0.079 } },
          { name: "Narcisse Ngoy", min: 18, pts: 20, reb: 12, ast: 0, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 8, fga: 10, ftm: 4, fta: 9, composite: 9.17, zScores: { pts: 1.887, reb: 3.186, ast: -0.791, stl: 0.239, blk: 5.158, tpm: -0.65, fgImpact: 2.57, ftImpact: -3.261, to: 0.829 } },
          { name: "George Kimble III", min: 20, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 6.52, zScores: { pts: 2.037, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 1.772, ftImpact: 1.659, to: -0.079 } },
          { name: "Kolby King", min: 20, pts: 2, reb: 7, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.14, zScores: { pts: -0.812, reb: 1.38, ast: 3.186, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.987 } },
          { name: "Jeremiah Bowman", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Owen Freeman", min: 17, pts: 8, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 0.25, zScores: { pts: 0.087, reb: -0.426, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.106, ftImpact: -0.155, to: 0.829 } },
          { name: "Bukky Oboye", min: 19, pts: 9, reb: 2, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 3.57, zScores: { pts: 0.237, reb: -0.426, ast: 0.203, stl: 1.219, blk: 2.346, tpm: -0.65, fgImpact: 1.285, ftImpact: -0.569, to: -0.079 } },
          { name: "Caleb Williams", min: 18, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.68, zScores: { pts: 0.237, reb: -0.426, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.904, ftImpact: 0, to: 0.829 } },
          { name: "Drake Cardwell", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Simon Walker", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.33, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "Blake Muschalek", min: 13, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.4, zScores: { pts: -0.212, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: 0.829, to: 0.829 } },
          { name: "Tahaad Pettiford", min: 23, pts: 12, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 3.76, zScores: { pts: 0.687, reb: 1.38, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: 0.106, ftImpact: 0.675, to: -0.987 } }
        ]
      }
    },
      {
      id: "401920731",
      line: "South Dakota Coyotes 45 @ Iowa Hawkeyes 72 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDAK", name: "South Dakota Coyotes", score: 45,
        players: [

        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: 72,
        players: [
          { name: "Cooper Koch", min: 23, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: -0.812, reb: 0.658, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0.829, to: 0.829 } },
          { name: "Trevin Jirak", min: 23, pts: 15, reb: 4, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.7, zScores: { pts: 1.137, reb: 0.297, ast: 0.7, stl: -0.742, blk: 2.346, tpm: 0.141, fgImpact: 0.975, ftImpact: 0.829, to: -0.987 } },
          { name: "Tate Sage", min: 21, pts: 11, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.16, zScores: { pts: 0.537, reb: -0.065, ast: 0.203, stl: -0.742, blk: 0.94, tpm: 0.141, fgImpact: 1.32, ftImpact: 0, to: 0.829 } },
          { name: "Isaia Howard", min: 33, pts: 16, reb: 4, ast: 0, stl: 2, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 2, composite: 5.8, zScores: { pts: 1.287, reb: 0.297, ast: -0.791, stl: 1.219, blk: 2.346, tpm: 2.513, fgImpact: 0.975, ftImpact: -1.968, to: -0.079 } },
          { name: "Kael Combs", min: 20, pts: 8, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.69, zScores: { pts: 0.087, reb: -0.426, ast: 0.7, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 1.285, ftImpact: 0, to: -0.079 } },
          { name: "Trey Thompson", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -0.662, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Joey Matteoni", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "Cam Manyawu", min: 14, pts: 5, reb: 9, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 1.31, zScores: { pts: -0.362, reb: 2.103, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.26, to: 0.829 } },
          { name: "Jaidyn Coon", min: 15, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.86, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: -0.987 } },
          { name: "Ty'Reek Coleman", min: 20, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: -1.6, zScores: { pts: 0.087, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: 1.659, to: -0.079 } },
          { name: "Peyton McCollum", min: 19, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.79, zScores: { pts: -1.112, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.905, ftImpact: 0, to: 0.829 } },
          { name: "Ethan Harris", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Jacob Koch", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401944365",
      line: "Northern New Mexico Eagles 58 @ New Mexico Lobos 120 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NNMC", name: "Northern New Mexico Eagles", score: 58,
        players: [

        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: 120,
        players: [
          { name: "Fynn Lastring", min: 14, pts: 3, reb: 3, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.78, zScores: { pts: -0.662, reb: -0.065, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 0.141, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Tunde Vahlberg Fasasi", min: 21, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.64, zScores: { pts: 0.237, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.142, ftImpact: 0, to: 0.829 } },
          { name: "Hudson Mayes", min: 17, pts: 12, reb: 7, ast: 5, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 6, composite: 6.48, zScores: { pts: 0.687, reb: 1.38, ast: 1.694, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 1.666, ftImpact: -0.309, to: 0.829 } },
          { name: "Uriah Tenette", min: 18, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 3.71, zScores: { pts: 0.987, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 1.32, ftImpact: 0.415, to: 0.829 } },
          { name: "Jake Hall", min: 17, pts: 17, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 3.95, zScores: { pts: 1.437, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.594, ftImpact: 0.675, to: 0.829 } },
          { name: "Benjamin Schuch", min: 19, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -0.812, reb: -0.065, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.987 } },
          { name: "Nate Muriithi", min: 6, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.38, zScores: { pts: -0.062, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0.829, to: 0.829 } },
          { name: "Federico Grani", min: 14, pts: 8, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.45, zScores: { pts: 0.087, reb: 1.38, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: 0.829 } },
          { name: "Imran Suljanovic", min: 21, pts: 19, reb: 8, ast: 1, stl: 0, blk: 2, to: 3, tpm: 3, fgm: 6, fga: 14, ftm: 4, fta: 5, composite: 4.74, zScores: { pts: 1.737, reb: 1.741, ast: -0.294, stl: -0.742, blk: 2.346, tpm: 1.722, fgImpact: -0.549, ftImpact: 0.675, to: -1.895 } },
          { name: "Dax Hall", min: 24, pts: 20, reb: 3, ast: 11, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 11.09, zScores: { pts: 1.887, reb: -0.065, ast: 4.677, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 2.986, ftImpact: 0, to: -0.079 } },
          { name: "Chris Howell", min: 17, pts: 7, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -0.07, zScores: { pts: -0.062, reb: 1.019, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.071, ftImpact: -0.155, to: -0.079 } },
          { name: "AJ Pierre-Jerome", min: 12, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -2, zScores: { pts: -0.812, reb: 0.297, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: -1.139, to: 0.829 } }
        ]
      }
    },
      {
      id: "401929618",
      line: "New Mexico Highlands Cowboys 61 @ UTEP Miners 107 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NMHU", name: "New Mexico Highlands Cowboys", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: 107,
        players: [
          { name: "Youssouf Traore", min: 21, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -3.07, zScores: { pts: -0.062, reb: 0.658, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.868, ftImpact: -0.569, to: -2.803 } },
          { name: "Augusto Cassia", min: 22, pts: 10, reb: 4, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 5.14, zScores: { pts: 0.387, reb: 0.297, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 0.071, ftImpact: 1.659, to: -0.079 } },
          { name: "Cam McDaniels", min: 20, pts: 16, reb: 5, ast: 2, stl: 3, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 4.71, zScores: { pts: 1.287, reb: 0.658, ast: 0.203, stl: 2.199, blk: -0.467, tpm: 2.513, fgImpact: 0.213, ftImpact: 0, to: -1.895 } },
          { name: "Leif Moeller", min: 26, pts: 12, reb: 7, ast: 6, stl: 2, blk: 2, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 12.11, zScores: { pts: 0.687, reb: 1.38, ast: 2.192, stl: 1.219, blk: 2.346, tpm: 0.931, fgImpact: 0.868, ftImpact: 1.659, to: 0.829 } },
          { name: "Reese Miller", min: 23, pts: 13, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.35, zScores: { pts: 0.837, reb: -0.065, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.558, ftImpact: 0, to: 0.829 } },
          { name: "Ivan Perasovic", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -0.812, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Reid Cason", min: 9, pts: 9, reb: 2, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: 2.81, zScores: { pts: 0.237, reb: -0.426, ast: -0.294, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 1.249, ftImpact: 0.26, to: 0.829 } },
          { name: "Janusz Ratowski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Isaiah Ward", min: 17, pts: 4, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.38, zScores: { pts: -0.512, reb: -0.065, ast: 1.197, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "Delano Tarpley", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Kaleb Jackson", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "Ryan Jackson Jr.", min: 11, pts: 8, reb: 1, ast: 0, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: 2.38, zScores: { pts: 0.087, reb: -0.787, ast: -0.791, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: 0.833, ftImpact: 1.244, to: -0.079 } },
          { name: "Donovan Criss", min: 13, pts: 0, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -4.33, zScores: { pts: -1.112, reb: -0.426, ast: 0.7, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: -1.143, ftImpact: -0.984, to: -1.895 } },
          { name: "Jace Whiting", min: 24, pts: 24, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 7.65, zScores: { pts: 2.486, reb: -0.426, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 4.094, fgImpact: 2.986, ftImpact: 0, to: -0.987 } }
        ]
      }
    },
      {
      id: "401929183",
      line: "Fresno State Bulldogs 48 @ UC Irvine Anteaters 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: 48,
        players: [
          { name: "Bradey Henige", min: 23, pts: 14, reb: 5, ast: 0, stl: 2, blk: 3, to: 0, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 3, composite: 3.3, zScores: { pts: 0.987, reb: 0.658, ast: -0.791, stl: 1.219, blk: 3.752, tpm: -0.65, fgImpact: 0.248, ftImpact: -2.952, to: 0.829 } },
          { name: "Brian Amuneke", min: 32, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 7, fta: 8, composite: -1.92, zScores: { pts: -0.062, reb: 1.38, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 1.919, to: -0.987 } },
          { name: "Prophet Johnson", min: 30, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 6, composite: -5, zScores: { pts: 0.087, reb: 0.297, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: -0.309, to: -3.711 } },
          { name: "Dragos Lungu", min: 24, pts: 3, reb: 5, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 11, ftm: 1, fta: 2, composite: -5.06, zScores: { pts: -0.662, reb: 0.658, ast: 0.7, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -3.393, ftImpact: -0.569, to: -1.895 } },
          { name: "Ross Candelino", min: 34, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -1.57, zScores: { pts: -0.062, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: -0.155, to: -0.079 } },
          { name: "Marko Vuckovic", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.95, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.107, ftImpact: -0.569, to: 0.829 } },
          { name: "Anthony Granger", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.87, zScores: { pts: -0.512, reb: -0.426, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.829, to: 0.829 } },
          { name: "Yeshua Kesse-Beda", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.3, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } },
          { name: "Rylan Parsley", min: 13, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -4.25, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: -0.984, to: 0.829 } },
          { name: "Baye Fall", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "KJ Perry", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -5.64, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -2.286, ftImpact: 0, to: 0.829 } },
          { name: "Quentin Rhymes", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.51, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } }
        ]
      },
      home: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: 94,
        players: [

        ]
      }
    },
      {
      id: "401925019",
      line: "Lamar Cardinals 106 @ Boise State Broncos 118 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LAM", name: "Lamar Cardinals", score: 106,
        players: [

        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: 118,
        players: [
          { name: "Dovydas Butka", min: 33, pts: 25, reb: 12, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 12, ftm: 7, fta: 9, composite: 7.2, zScores: { pts: 2.636, reb: 3.186, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 2.605, ftImpact: 0.935, to: -0.987 } },
          { name: "Spencer Ahrens", min: 29, pts: 20, reb: 7, ast: 3, stl: 0, blk: 1, to: 3, tpm: 5, fgm: 6, fga: 9, ftm: 3, fta: 5, composite: 6.21, zScores: { pts: 1.887, reb: 1.38, ast: 0.7, stl: -0.742, blk: 0.94, tpm: 3.303, fgImpact: 1.356, ftImpact: -0.724, to: -1.895 } },
          { name: "Aginaldo Neto", min: 23, pts: 6, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.24, zScores: { pts: -0.212, reb: -0.787, ast: 1.694, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 1.659, to: -0.987 } },
          { name: "Julian Bowie", min: 18, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.19, zScores: { pts: 0.237, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 1.722, fgImpact: 0.106, ftImpact: 0, to: -0.079 } },
          { name: "Damari Wheeler-Thomas", min: 30, pts: 20, reb: 2, ast: 7, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 12, fta: 13, composite: 9.44, zScores: { pts: 1.887, reb: -0.426, ast: 2.689, stl: 1.219, blk: 0.94, tpm: 0.931, fgImpact: 0.106, ftImpact: 3.992, to: -1.895 } },
          { name: "Kaur Tomann", min: 7, pts: 4, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.94, zScores: { pts: -0.512, reb: -0.426, ast: -0.294, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0.829, to: 0.829 } },
          { name: "Pearson Carmichael", min: 21, pts: 20, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 5, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 2.72, zScores: { pts: 1.887, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 3.303, fgImpact: 0.629, ftImpact: 0.415, to: -2.803 } },
          { name: "Rayzhon Bergersen", min: 10, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.02, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Lamar Washington", min: 18, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 8, fta: 8, composite: 2.3, zScores: { pts: 0.687, reb: -0.426, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.452, ftImpact: 3.318, to: -0.079 } },
          { name: "Ty Rodgers", min: 11, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -1.112, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } }
        ]
      }
    },
      {
      id: "401922525",
      line: "Valparaiso Beacons 78 @ Bradley Braves 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: 78,
        players: [
          { name: "Carter Hopoi", min: 14, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.812, reb: -0.065, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "JT Pettigrew", min: 34, pts: 24, reb: 8, ast: 3, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 17, ftm: 7, fta: 7, composite: 8.85, zScores: { pts: 2.486, reb: 1.741, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 1.722, fgImpact: -0.895, ftImpact: 2.903, to: -0.987 } },
          { name: "Terron Garrett", min: 13, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.59, zScores: { pts: 0.087, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -0.275, ftImpact: 0, to: 0.829 } },
          { name: "Sader Servilus", min: 32, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -5.09, zScores: { pts: -0.212, reb: -0.065, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.346, ftImpact: -1.708, to: -1.895 } },
          { name: "Rakim Chaney", min: 32, pts: 15, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 2.62, zScores: { pts: 1.137, reb: -0.426, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.177, ftImpact: 1.244, to: -1.895 } },
          { name: "Hudson Scroggins", min: 22, pts: 5, reb: 5, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.77, zScores: { pts: -0.362, reb: 0.658, ast: -0.791, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0.071, ftImpact: 0.415, to: 0.829 } },
          { name: "Kobe Walker", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -1.112, reb: -0.426, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Rajan Roberts", min: 12, pts: 2, reb: 0, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: 0.35, zScores: { pts: -0.812, reb: -1.148, ast: 1.694, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0.829, to: 0.829 } },
          { name: "Justus McNair", min: 12, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -2.84, zScores: { pts: -0.212, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -0.691, ftImpact: -0.984, to: -0.079 } },
          { name: "Bruno Alocen", min: 23, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: 0.27, zScores: { pts: 0.387, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 1.249, ftImpact: -0.155, to: -0.079 } }
        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 82,
        players: [
          { name: "Xander Alarie", min: 30, pts: 21, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 7, fta: 10, composite: 3.37, zScores: { pts: 2.037, reb: 0.297, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 1.737, ftImpact: -0.049, to: -0.079 } },
          { name: "Noah Williams", min: 29, pts: 5, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 5, fta: 6, composite: -2.32, zScores: { pts: -0.362, reb: 1.019, ast: -0.294, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.905, ftImpact: 1.089, to: -0.987 } },
          { name: "Dietrich Richardson", min: 26, pts: 19, reb: 3, ast: 4, stl: 3, blk: 1, to: 5, tpm: 1, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 4.5, zScores: { pts: 1.737, reb: -0.065, ast: 1.197, stl: 2.199, blk: 0.94, tpm: 0.141, fgImpact: 1.391, ftImpact: 0.675, to: -3.711 } },
          { name: "Timoty van der Knaap", min: 15, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.02, zScores: { pts: -0.362, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: -0.569, to: 0.829 } },
          { name: "Trevon Payton", min: 26, pts: 14, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.51, zScores: { pts: 0.987, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.142, ftImpact: 0.829, to: 0.829 } },
          { name: "Ben Thornbrue", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.1, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Josh Ibukunoluwa", min: 23, pts: 4, reb: 8, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.05, zScores: { pts: -0.512, reb: 1.741, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: -0.987 } },
          { name: "Gustavo Guimaraes", min: 13, pts: 2, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 4, composite: -2.22, zScores: { pts: -0.812, reb: 0.297, ast: 0.203, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -1.143, ftImpact: -1.139, to: 0.829 } },
          { name: "Dimitrije Pavlovic", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } },
          { name: "Max Gaspa", min: 20, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.03, zScores: { pts: 0.387, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -0.656, ftImpact: 0.829, to: 0.829 } }
        ]
      }
    },
      {
      id: "401920958",
      line: "Southern Illinois Salukis 71 @ Arizona State Sun Devils 92 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: 71,
        players: [
          { name: "Max Pikaar", min: 21, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.69, zScores: { pts: -0.512, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.071, ftImpact: 0, to: 0.829 } },
          { name: "Jaheem Webber", min: 13, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.18, zScores: { pts: -0.512, reb: 0.658, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "Jeremiah Jackson", min: 20, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -0.83, zScores: { pts: 0.087, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.487, ftImpact: 0.415, to: 0.829 } },
          { name: "Jalen Haynes", min: 31, pts: 25, reb: 4, ast: 2, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 10, fga: 22, ftm: 3, fta: 4, composite: 3.76, zScores: { pts: 2.636, reb: 0.297, ast: 0.203, stl: 2.199, blk: -0.467, tpm: 0.931, fgImpact: -0.407, ftImpact: 0.26, to: -1.895 } },
          { name: "Damien Mayo Jr.", min: 24, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: 0.387, reb: -0.787, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.585, ftImpact: 0, to: -0.987 } },
          { name: "Ty Laur", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Pietro Ranieri", min: 11, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.112, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: 0.829 } },
          { name: "Prince Aligbe", min: 26, pts: 11, reb: 9, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: -2.18, zScores: { pts: 0.537, reb: 2.103, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.204, ftImpact: -0.569, to: -1.895 } },
          { name: "Luke Susko", min: 10, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 3, composite: -4.2, zScores: { pts: -0.812, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.155, to: 0.829 } },
          { name: "Jaxson Fugate", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.99, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: -1.968, to: 0.829 } },
          { name: "Luke Walsh", min: 14, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -0.812, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0, to: 0.829 } },
          { name: "Caden Hawkins", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Brock McClure", min: 15, pts: 3, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 3, composite: -3.27, zScores: { pts: -0.662, reb: 0.297, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -1.488, ftImpact: -1.553, to: 0.829 } }
        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 92,
        players: [
          { name: "Paulius Murauskas", min: 38, pts: 20, reb: 12, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 15, ftm: 3, fta: 4, composite: 5.21, zScores: { pts: 1.887, reb: 3.186, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.665, ftImpact: 0.26, to: -1.895 } },
          { name: "Ben Defty", min: 15, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 0.75, zScores: { pts: 0.387, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 1.285, ftImpact: 0.829, to: 0.829 } },
          { name: "Joel Foxwell", min: 35, pts: 24, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 14, ftm: 5, fta: 5, composite: 6.96, zScores: { pts: 2.486, reb: -0.426, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: 1.046, ftImpact: 2.073, to: -1.895 } },
          { name: "Dillan Shaw", min: 30, pts: 16, reb: 7, ast: 1, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 2.41, zScores: { pts: 1.287, reb: 1.38, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.177, ftImpact: 0.26, to: -1.895 } },
          { name: "Emmanuel Innocenti", min: 29, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.9, zScores: { pts: 0.087, reb: -0.426, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.487, ftImpact: 0, to: 0.829 } },
          { name: "Ajak Nyuon", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Jonathan Griman", min: 23, pts: 11, reb: 6, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 3.22, zScores: { pts: 0.537, reb: 1.019, ast: -0.791, stl: 0.239, blk: 3.752, tpm: -0.65, fgImpact: 0.904, ftImpact: -1.708, to: -0.079 } },
          { name: "Filip Malesevic", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Nate Garcia", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.08, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Jokubas Rudaitis", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "JRob Croy", min: 19, pts: 0, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.27, zScores: { pts: -1.112, reb: -0.787, ast: 1.197, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0, to: 0.829 } },
          { name: "Vijay Wallace", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.48, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: 0.829 } },
          { name: "Bryce Ford", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401921070",
      line: "Yale Bulldogs 61 @ San Francisco Dons 77 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Yale", name: "Yale Bulldogs", score: 61,
        players: [
          { name: "Daniel Ogunyemi", min: 26, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 5, composite: -1.41, zScores: { pts: -0.062, reb: 0.297, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.833, ftImpact: -0.724, to: -0.079 } },
          { name: "Jack Sullivan", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.73, zScores: { pts: -0.362, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: 0, to: 0.829 } },
          { name: "Riley Fox", min: 34, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 0.37, zScores: { pts: 1.137, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.594, ftImpact: 0.829, to: -0.987 } },
          { name: "Jordan Brathwaite", min: 27, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.062, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -1.037, ftImpact: 0, to: 0.829 } },
          { name: "Trevor Mullin", min: 25, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -4.89, zScores: { pts: 0.687, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.966, ftImpact: -0.569, to: -1.895 } },
          { name: "Connor May", min: 15, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -3.39, zScores: { pts: -0.662, reb: -0.065, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.415, to: -0.079 } },
          { name: "Jonas Oware", min: 18, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.36, zScores: { pts: -0.962, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: -0.569, to: -0.079 } },
          { name: "Alvin Loving", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.69, zScores: { pts: -0.512, reb: -0.426, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: 0.829, to: -0.079 } },
          { name: "Courtney Wallace", min: 24, pts: 7, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.63, zScores: { pts: -0.062, reb: -0.065, ast: 0.203, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: -0.569, to: -0.987 } }
        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 77,
        players: [
          { name: "Ziga Daneu", min: 37, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 10, ftm: 3, fta: 7, composite: 0.38, zScores: { pts: 0.687, reb: 0.297, ast: 0.203, stl: 1.219, blk: -0.467, tpm: 1.722, fgImpact: -1.418, ftImpact: -2.692, to: 0.829 } },
          { name: "Ismaila Diagne", min: 34, pts: 15, reb: 8, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 8, composite: 3.07, zScores: { pts: 1.137, reb: 1.741, ast: -0.294, stl: -0.742, blk: 3.752, tpm: -0.65, fgImpact: 0.975, ftImpact: -3.676, to: 0.829 } },
          { name: "Andrew Hilman", min: 36, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 2.6, zScores: { pts: 0.837, reb: -0.065, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.558, ftImpact: -0.155, to: 0.829 } },
          { name: "Dylan Bordon", min: 37, pts: 13, reb: 5, ast: 8, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 14, ftm: 2, fta: 4, composite: 1.19, zScores: { pts: 0.837, reb: 0.658, ast: 3.186, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -1.347, ftImpact: -1.139, to: -1.895 } },
          { name: "Yoav Vitlem", min: 27, pts: 12, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 1.36, zScores: { pts: 0.687, reb: 1.019, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.904, ftImpact: -1.708, to: 0.829 } },
          { name: "Jaroslavs Pihtovs", min: 6, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.52, zScores: { pts: -0.512, reb: -0.426, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.833, ftImpact: 0, to: 0.829 } },
          { name: "Jaylen Hunter-Coleman", min: 14, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.56, zScores: { pts: -0.812, reb: 0.658, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.984, to: 0.829 } },
          { name: "Aidan Braccia", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.662, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401917594",
      line: "Pepperdine Waves 77 @ Loyola Marymount Lions 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: 77,
        players: [
          { name: "Petar Majstorovic", min: 38, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -4.99, zScores: { pts: -0.212, reb: 1.019, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.275, ftImpact: -1.968, to: -1.895 } },
          { name: "Anthony Robinson", min: 30, pts: 13, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 6, composite: 0.32, zScores: { pts: 0.837, reb: 2.103, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 1.32, ftImpact: -1.708, to: -0.079 } },
          { name: "Evan Haywood", min: 24, pts: 21, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 5.67, zScores: { pts: 2.037, reb: 0.297, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: -0.168, ftImpact: 2.073, to: -0.079 } },
          { name: "Jahari Williamson", min: 23, pts: 7, reb: 1, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 1.58, zScores: { pts: -0.062, reb: -0.787, ast: -0.294, stl: 2.199, blk: -0.467, tpm: 0.141, fgImpact: -0.727, ftImpact: 1.659, to: -0.079 } },
          { name: "Will McClendon", min: 32, pts: 5, reb: 7, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 3, composite: -2.44, zScores: { pts: -0.362, reb: 1.38, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -3.012, ftImpact: -0.155, to: -1.895 } },
          { name: "Alex Constanza", min: 24, pts: 22, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 14, ftm: 5, fta: 8, composite: 1.3, zScores: { pts: 2.187, reb: 0.297, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 1.046, ftImpact: -0.879, to: -0.987 } },
          { name: "Youri Fritz", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.112, reb: -1.148, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Dontae Russo-Nance", min: 18, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.35, zScores: { pts: -0.662, reb: -0.065, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.727, ftImpact: -0.569, to: -0.079 } },
          { name: "Anto Balian", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } }
        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 80,
        players: [
          { name: "Aaron McBride", min: 20, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.33, zScores: { pts: -0.662, reb: -0.787, ast: 0.7, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: -0.569, to: 0.829 } },
          { name: "Jevon Porter", min: 20, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -0.69, zScores: { pts: 0.537, reb: -0.065, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -0.62, ftImpact: 0.829, to: -0.987 } },
          { name: "AJ Thomas", min: 26, pts: 16, reb: 2, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 9, fta: 14, composite: 1, zScores: { pts: 1.287, reb: -0.426, ast: 1.694, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: -0.275, ftImpact: -1.188, to: -0.987 } },
          { name: "Zion Sensley", min: 32, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.35, zScores: { pts: 0.687, reb: 1.019, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -0.204, ftImpact: 0, to: -0.079 } },
          { name: "Jasai Miles", min: 20, pts: 16, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 4.98, zScores: { pts: 1.287, reb: -0.426, ast: 0.7, stl: 0.239, blk: -0.467, tpm: 2.513, fgImpact: 2.118, ftImpact: 0, to: -0.987 } },
          { name: "Christian Humphrey-Rembert", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Andy Sigiscar", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.9, zScores: { pts: -0.812, reb: -0.787, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.416, ftImpact: -0.984, to: -0.987 } },
          { name: "Donovan Rivers", min: 13, pts: 0, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -2.34, zScores: { pts: -1.112, reb: 0.658, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0, ftImpact: -1.968, to: 0.829 } },
          { name: "Zamir Paschal", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.99, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: -0.079 } },
          { name: "All Wright", min: 31, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.72, zScores: { pts: 0.837, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.904, ftImpact: -0.569, to: 0.829 } },
          { name: "Mazi Mosley", min: 18, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 5, fta: 5, composite: -0.44, zScores: { pts: -0.062, reb: 0.658, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.869, ftImpact: 2.073, to: -0.079 } }
        ]
      }
    },
      {
      id: "401917591",
      line: "Princeton Tigers 87 @ Saint Mary's Gaels 97 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: 87,
        players: [
          { name: "Jacob Huggins", min: 16, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.112, reb: -0.426, ast: 0.7, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Malik Abdullahi", min: 17, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.112, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.143, ftImpact: 0, to: 0.829 } },
          { name: "Christopher Kirkpatrick", min: 36, pts: 30, reb: 5, ast: 6, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 11, fga: 21, ftm: 2, fta: 2, composite: 12.53, zScores: { pts: 3.386, reb: 0.658, ast: 2.192, stl: 0.239, blk: -0.467, tpm: 4.094, fgImpact: 0.771, ftImpact: 0.829, to: 0.829 } },
          { name: "Jack Stanton", min: 30, pts: 6, reb: 6, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 2.16, zScores: { pts: -0.212, reb: 1.019, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: -1.453, ftImpact: 0, to: -0.079 } },
          { name: "Jackson Hicke", min: 37, pts: 17, reb: 6, ast: 10, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 7.39, zScores: { pts: 1.437, reb: 1.019, ast: 4.18, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.248, ftImpact: 0, to: -0.987 } },
          { name: "CJ Happy", min: 15, pts: 6, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.82, zScores: { pts: -0.212, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.071, ftImpact: -0.569, to: -0.079 } },
          { name: "William Higgs", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Louis O'Keefe", min: 24, pts: 14, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 3.04, zScores: { pts: 0.987, reb: 0.658, ast: -0.294, stl: 1.219, blk: -0.467, tpm: 2.513, fgImpact: -0.585, ftImpact: 0, to: -0.987 } },
          { name: "Peyton Seals", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.662, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Landon Clark", min: 21, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.95, zScores: { pts: 0.537, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.523, ftImpact: -0.569, to: -0.079 } }
        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 97,
        players: [
          { name: "Vangelis Zougris", min: 28, pts: 10, reb: 9, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 2.42, zScores: { pts: 0.387, reb: 2.103, ast: 1.197, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.904, ftImpact: -1.139, to: 0.829 } },
          { name: "Salih Altuntas", min: 13, pts: 8, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.62, zScores: { pts: 0.087, reb: -0.787, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: 0, to: -0.079 } },
          { name: "Mantas Juzenas", min: 38, pts: 23, reb: 11, ast: 3, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 10, fta: 10, composite: 12.19, zScores: { pts: 2.337, reb: 2.825, ast: 0.7, stl: 0.239, blk: 2.346, tpm: 0.141, fgImpact: 1.356, ftImpact: 4.147, to: -1.895 } },
          { name: "Jeremy Dent-Smith", min: 36, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 16, ftm: 0, fta: 0, composite: 1.56, zScores: { pts: 1.437, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: 3.303, fgImpact: -1.311, ftImpact: 0, to: -0.079 } },
          { name: "Joshua Dent", min: 38, pts: 13, reb: 6, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 12, ftm: 3, fta: 3, composite: 2.15, zScores: { pts: 0.837, reb: 1.019, ast: 1.694, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: -1.382, ftImpact: 1.244, to: -0.987 } },
          { name: "Thomas Ndong", min: 12, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.57, zScores: { pts: 0.087, reb: 1.019, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.868, ftImpact: 0.829, to: -0.079 } },
          { name: "Kevin Gad", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Darius Bivins", min: 28, pts: 16, reb: 4, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 6.69, zScores: { pts: 1.287, reb: 0.297, ast: 1.694, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.975, ftImpact: 0.829, to: -0.079 } },
          { name: "Rory Hawke", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401911464",
      line: "South Dakota State Jackrabbits 64 @ Nevada Wolf Pack 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SDST", name: "South Dakota State Jackrabbits", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: 86,
        players: [
          { name: "Elijah Price", min: 30, pts: 12, reb: 8, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 5.25, zScores: { pts: 0.687, reb: 1.741, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -0.656, ftImpact: 1.659, to: -0.079 } },
          { name: "Simon Majok", min: 21, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 5, composite: -4.39, zScores: { pts: -0.362, reb: 0.297, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.035, ftImpact: -0.724, to: -0.987 } },
          { name: "Vaughn Weems", min: 29, pts: 16, reb: 6, ast: 1, stl: 4, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 7.91, zScores: { pts: 1.287, reb: 1.019, ast: -0.294, stl: 3.179, blk: -0.467, tpm: 0.931, fgImpact: 0.594, ftImpact: 0.829, to: 0.829 } },
          { name: "Peter Bandelj", min: 24, pts: 6, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: -0.212, reb: -0.426, ast: 0.7, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: -0.691, ftImpact: 0, to: 0.829 } },
          { name: "Styles Phipps", min: 29, pts: 17, reb: 1, ast: 8, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 7, fta: 8, composite: 7.39, zScores: { pts: 1.437, reb: -0.787, ast: 3.186, stl: 3.179, blk: -0.467, tpm: -0.65, fgImpact: 0.558, ftImpact: 1.919, to: -0.987 } },
          { name: "Kade Snyder", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.22, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Hudson Lucas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Cedric Lath", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.91, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: -0.079 } },
          { name: "TJ Coulter", min: 12, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -3.9, zScores: { pts: -0.662, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -1.524, ftImpact: 0.26, to: 0.829 } },
          { name: "Peyton White", min: 20, pts: 15, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 5.18, zScores: { pts: 1.137, reb: -0.065, ast: -0.791, stl: -0.742, blk: 0.94, tpm: 1.722, fgImpact: 1.32, ftImpact: 0.829, to: 0.829 } },
          { name: "Myles Walker", min: 9, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.112, reb: -1.148, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "SJ Madison", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.48, zScores: { pts: -1.112, reb: -1.148, ast: -0.791, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: 0.829 } },
          { name: "Keyon Kensie Jr.", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -0.78, zScores: { pts: -0.512, reb: 0.658, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 1.659, to: 0.829 } },
          { name: "John Mattingly", min: 2, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.77, zScores: { pts: -0.212, reb: -1.148, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.931, fgImpact: 0.833, ftImpact: 0, to: 0.829 } }
        ]
      }
    },
      {
      id: "401911344",
      line: "Air Force Falcons 98 @ Utah Utes 95 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "AF", name: "Air Force Falcons", score: 98,
        players: [
          { name: "Lucas Hobin", min: 34, pts: 15, reb: 7, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 7, fta: 10, composite: 6.15, zScores: { pts: 1.137, reb: 1.38, ast: -0.294, stl: 2.199, blk: -0.467, tpm: 0.931, fgImpact: 0.487, ftImpact: -0.049, to: 0.829 } },
          { name: "Caleb Walker", min: 35, pts: 22, reb: 7, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 13, ftm: 8, fta: 11, composite: 2.4, zScores: { pts: 2.187, reb: 1.38, ast: -0.791, stl: 0.239, blk: 0.94, tpm: -0.65, fgImpact: 0.629, ftImpact: 0.365, to: -1.895 } },
          { name: "Josh Gatete", min: 25, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -1.112, reb: 0.297, ast: -0.791, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.762, ftImpact: 0, to: -0.079 } },
          { name: "Grant Best", min: 32, pts: 15, reb: 7, ast: 5, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 8, ftm: 3, fta: 5, composite: 5.12, zScores: { pts: 1.137, reb: 1.38, ast: 1.694, stl: 1.219, blk: -0.467, tpm: 0.931, fgImpact: 0.939, ftImpact: -0.724, to: -0.987 } },
          { name: "Kam Sanders", min: 39, pts: 28, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 25, ftm: 12, fta: 12, composite: 6.37, zScores: { pts: 3.086, reb: -0.065, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.931, fgImpact: -3.943, ftImpact: 4.976, to: -0.079 } },
          { name: "Ethan Greenberg", min: 15, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -0.812, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.727, ftImpact: 0, to: -0.079 } },
          { name: "Justin Hinds", min: 18, pts: 9, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 3, composite: -1.06, zScores: { pts: 0.237, reb: 1.019, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 1.666, ftImpact: -2.952, to: 0.829 } },
          { name: "Elliott Taite", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -3.28, zScores: { pts: -0.362, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: 0.035, ftImpact: -1.139, to: 0.829 } },
          { name: "A.J. Patterson", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -5.17, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.762, ftImpact: 0.829, to: -0.987 } }
        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 95,
        players: [
          { name: "Jaxon Johnson", min: 13, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.33, zScores: { pts: 0.237, reb: -0.426, ast: -0.294, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.487, ftImpact: 0, to: 0.829 } },
          { name: "Fynn Schott", min: 25, pts: 12, reb: 12, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 10, composite: 0.26, zScores: { pts: 0.687, reb: 3.186, ast: -0.791, stl: 1.219, blk: 0.94, tpm: -0.65, fgImpact: 0.904, ftImpact: -4.245, to: -0.987 } },
          { name: "Jackson Holcombe", min: 25, pts: 15, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 5, fta: 10, composite: -0.48, zScores: { pts: 1.137, reb: -0.065, ast: 1.694, stl: 0.239, blk: -0.467, tpm: -0.65, fgImpact: 0.558, ftImpact: -2.847, to: -0.079 } },
          { name: "Trey Campbell", min: 41, pts: 12, reb: 9, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 15, ftm: 1, fta: 2, composite: 2.02, zScores: { pts: 0.687, reb: 2.103, ast: 1.694, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: -1.728, ftImpact: -0.569, to: -0.079 } },
          { name: "Taison Chatman", min: 35, pts: 20, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 15, ftm: 1, fta: 2, composite: 6.22, zScores: { pts: 1.887, reb: -0.065, ast: 0.7, stl: 0.239, blk: 0.94, tpm: 3.303, fgImpact: -0.133, ftImpact: -0.569, to: -0.079 } },
          { name: "Zati Loubaki", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3, zScores: { pts: -0.812, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0.416, ftImpact: 0, to: 0.829 } },
          { name: "Alec Anigbata", min: 26, pts: 4, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.512, reb: 1.38, ast: -0.294, stl: -0.742, blk: 0.94, tpm: -0.65, fgImpact: -0.691, ftImpact: 0, to: -0.079 } },
          { name: "Malek Gomma", min: 7, pts: 0, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: -1.112, reb: 0.658, ast: 0.203, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Lucas Langarita", min: 24, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: -1.13, zScores: { pts: 0.687, reb: -0.426, ast: -0.791, stl: -0.742, blk: -0.467, tpm: 2.513, fgImpact: 0.142, ftImpact: -1.968, to: -0.079 } },
          { name: "Styles Clemmons", min: 7, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 6, composite: -6.49, zScores: { pts: -0.512, reb: -0.787, ast: 0.203, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.346, ftImpact: -3.107, to: -0.079 } },
          { name: "TJ Burch", min: 11, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -5.36, zScores: { pts: -0.362, reb: -1.148, ast: -0.791, stl: 1.219, blk: -0.467, tpm: -0.65, fgImpact: -0.691, ftImpact: -0.569, to: -1.895 } }
        ]
      }
    },
      {
      id: "401906768",
      line: "Samford Bulldogs 64 @ Alabama Crimson Tide 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SAM", name: "Samford Bulldogs", score: 64,
        players: [

        ]
      },
      home: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: 82,
        players: [
          { name: "London Jemison", min: 15, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.28, zScores: { pts: -0.362, reb: -0.426, ast: -0.791, stl: 0.239, blk: -0.467, tpm: 0.141, fgImpact: 0.452, ftImpact: -0.984, to: -0.079 } },
          { name: "Drew Fielder", min: 28, pts: 7, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -0.16, zScores: { pts: -0.062, reb: 2.103, ast: 0.7, stl: -0.742, blk: -0.467, tpm: 0.141, fgImpact: -0.691, ftImpact: -0.155, to: -0.987 } },
          { name: "Brandon Garrison", min: 23, pts: 10, reb: 9, ast: 0, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: 1.76, zScores: { pts: 0.387, reb: 2.103, ast: -0.791, stl: 0.239, blk: 0.94, tpm: 0.931, fgImpact: 0.904, ftImpact: -1.968, to: -0.987 } },
          { name: "Anderson Diaz", min: 28, pts: 21, reb: 2, ast: 2, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 2, fta: 2, composite: 5.61, zScores: { pts: 2.037, reb: -0.426, ast: 0.203, stl: 3.179, blk: -0.467, tpm: 1.722, fgImpact: -0.478, ftImpact: 0.829, to: -0.987 } },
          { name: "Aden Holloway", min: 35, pts: 22, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 16, ftm: 3, fta: 3, composite: 6.81, zScores: { pts: 2.187, reb: -0.426, ast: 1.197, stl: 0.239, blk: -0.467, tpm: 1.722, fgImpact: 0.284, ftImpact: 1.244, to: 0.829 } },
          { name: "Jamarion Davis-Fleming", min: 17, pts: 0, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.7, zScores: { pts: -1.112, reb: -0.787, ast: -0.294, stl: -0.742, blk: 2.346, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.079 } },
          { name: "Jaxon Richardson", min: 15, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -1.112, reb: 1.38, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: 0, ftImpact: 0, to: 0.829 } },
          { name: "Qayden Samuels", min: 26, pts: 17, reb: 11, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 8.14, zScores: { pts: 1.437, reb: 2.825, ast: 1.197, stl: 1.219, blk: -0.467, tpm: 0.141, fgImpact: 0.213, ftImpact: 1.659, to: -0.079 } },
          { name: "Cole Cloer", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.92, zScores: { pts: -1.112, reb: -0.787, ast: -0.791, stl: -0.742, blk: -0.467, tpm: -0.65, fgImpact: -0.381, ftImpact: 0, to: -0.987 } }
        ]
      }
    }
    ]
  },
    "2026-12-30": {
    games: [
      {
      id: "401925736",
      line: "Toledo Rockets @ Michigan Wolverines (12/30 - 12:00 PM EST)",
      completed: false,
      statusText: "12/30 - 12:00 PM EST",
      away: {
        abbr: "TOL", name: "Toledo Rockets", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: null,
        players: [

        ]
      }
    },
      {
      id: "401926066",
      line: "New Haven Chargers @ Nebraska Cornhuskers (12/30 - 2:00 PM EST)",
      completed: false,
      statusText: "12/30 - 2:00 PM EST",
      away: {
        abbr: "NHVN", name: "New Haven Chargers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927750",
      line: "Temple Owls @ Rice Owls (12/30 - 2:00 PM EST)",
      completed: false,
      statusText: "12/30 - 2:00 PM EST",
      away: {
        abbr: "Tem", name: "Temple Owls", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918097",
      line: "Stanford Cardinal @ Notre Dame Fighting Irish (12/30 - 2:00 PM EST)",
      completed: false,
      statusText: "12/30 - 2:00 PM EST",
      away: {
        abbr: "Stan", name: "Stanford Cardinal", score: null,
        players: [

        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921891",
      line: "Oregon Ducks @ Ohio State Buckeyes (12/30 - 4:00 PM EST)",
      completed: false,
      statusText: "12/30 - 4:00 PM EST",
      away: {
        abbr: "Oreg", name: "Oregon Ducks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920580",
      line: "Seton Hall Pirates @ DePaul Blue Demons (12/30 - 4:00 PM EST)",
      completed: false,
      statusText: "12/30 - 4:00 PM EST",
      away: {
        abbr: "Seton", name: "Seton Hall Pirates", score: null,
        players: [

        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918096",
      line: "California Golden Bears @ North Carolina Tar Heels (12/30 - 4:00 PM EST)",
      completed: false,
      statusText: "12/30 - 4:00 PM EST",
      away: {
        abbr: "Cal", name: "California Golden Bears", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920581",
      line: "St. John's Red Storm @ Providence Friars (12/30 - 6:00 PM EST)",
      completed: false,
      statusText: "12/30 - 6:00 PM EST",
      away: {
        abbr: "StJon", name: "St. John's Red Storm", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Prov", name: "Providence Friars", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921892",
      line: "USC Trojans @ Purdue Boilermakers (12/30 - 6:00 PM EST)",
      completed: false,
      statusText: "12/30 - 6:00 PM EST",
      away: {
        abbr: "USC", name: "USC Trojans", score: null,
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
      id: "401927339",
      line: "Saint Louis Billikens @ Fordham Rams (12/30 - 7:00 PM EST)",
      completed: false,
      statusText: "12/30 - 7:00 PM EST",
      away: {
        abbr: "StLou", name: "Saint Louis Billikens", score: null,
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
      id: "401927338",
      line: "Richmond Spiders @ George Mason Patriots (12/30 - 7:00 PM EST)",
      completed: false,
      statusText: "12/30 - 7:00 PM EST",
      away: {
        abbr: "Rich", name: "Richmond Spiders", score: null,
        players: [

        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927337",
      line: "Rhode Island Rams @ Saint Joseph's Hawks (12/30 - 7:00 PM EST)",
      completed: false,
      statusText: "12/30 - 7:00 PM EST",
      away: {
        abbr: "URI", name: "Rhode Island Rams", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927336",
      line: "La Salle Explorers @ Dayton Flyers (12/30 - 7:00 PM EST)",
      completed: false,
      statusText: "12/30 - 7:00 PM EST",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927334",
      line: "Davidson Wildcats @ Duquesne Dukes (12/30 - 7:00 PM EST)",
      completed: false,
      statusText: "12/30 - 7:00 PM EST",
      away: {
        abbr: "David", name: "Davidson Wildcats", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918098",
      line: "Duke Blue Devils @ Georgia Tech Yellow Jackets (12/30 - 7:30 PM EST)",
      completed: false,
      statusText: "12/30 - 7:30 PM EST",
      away: {
        abbr: "Duke", name: "Duke Blue Devils", score: null,
        players: [

        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927748",
      line: "Tulane Green Wave @ UAB Blazers (12/30 - 7:30 PM EST)",
      completed: false,
      statusText: "12/30 - 7:30 PM EST",
      away: {
        abbr: "Tul", name: "Tulane Green Wave", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927751",
      line: "South Florida Bulls @ Tulsa Golden Hurricane (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "SoFL", name: "South Florida Bulls", score: null,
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
      id: "401927340",
      line: "VCU Rams @ St. Bonaventure Bonnies (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "VCU", name: "VCU Rams", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927335",
      line: "George Washington Revolutionaries @ Loyola Chicago Ramblers (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920899",
      line: "Colorado State Rams @ Wisconsin Badgers (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "ColSt", name: "Colorado State Rams", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920579",
      line: "Xavier Musketeers @ Georgetown Hoyas (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "Xav", name: "Xavier Musketeers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918099",
      line: "Louisville Cardinals @ Virginia Tech Hokies (12/30 - 8:00 PM EST)",
      completed: false,
      statusText: "12/30 - 8:00 PM EST",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: null,
        players: [

        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927749",
      line: "East Carolina Pirates @ Memphis Tigers (12/30 - 9:30 PM EST)",
      completed: false,
      statusText: "12/30 - 9:30 PM EST",
      away: {
        abbr: "ECU", name: "East Carolina Pirates", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Mem", name: "Memphis Tigers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401929195",
      line: "Western Oregon Wolves @ Oregon State Beavers (12/30 - 10:00 PM EST)",
      completed: false,
      statusText: "12/30 - 10:00 PM EST",
      away: {
        abbr: "WORU", name: "Western Oregon Wolves", score: null,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
