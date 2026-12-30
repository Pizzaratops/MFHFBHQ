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
      line: "Seattle U Redhawks @ Illinois Fighting Illini (4:10 - 2nd)",
      completed: false,
      statusText: "4:10 - 2nd",
      away: {
        abbr: "SeatU", name: "Seattle U Redhawks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: null,
        players: [

        ]
      }
    },
      {
      id: "401906875",
      line: "East Texas A&M Lions @ Texas Longhorns (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "ETAM", name: "East Texas A&M Lions", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Tex", name: "Texas Longhorns", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921190",
      line: "Pennsylvania Quakers @ Michigan State Spartans (1:11 - 1st)",
      completed: false,
      statusText: "1:11 - 1st",
      away: {
        abbr: "Penn", name: "Pennsylvania Quakers", score: null,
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
      id: "401921830",
      line: "Alcorn State Braves @ Vanderbilt Commodores (1:28 - 1st)",
      completed: false,
      statusText: "1:28 - 1st",
      away: {
        abbr: "ALCN", name: "Alcorn State Braves", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909795",
      line: "LSU New Orleans Privateers @ Kansas Jayhawks (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "NOLA", name: "LSU New Orleans Privateers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Kan", name: "Kansas Jayhawks", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918094",
      line: "NC State Wolfpack @ Miami Hurricanes (0:21 - 1st)",
      completed: false,
      statusText: "0:21 - 1st",
      away: {
        abbr: "NCSU", name: "NC State Wolfpack", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920815",
      line: "Prairie View A&M Panthers @ Texas A&M Aggies (1:42 - 1st)",
      completed: false,
      statusText: "1:42 - 1st",
      away: {
        abbr: "PV", name: "Prairie View A&M Panthers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "TAMU", name: "Texas A&M Aggies", score: null,
        players: [

        ]
      }
    },
      {
      id: "401906859",
      line: "Norfolk State Spartans @ Tennessee Volunteers (1:38 - 2nd)",
      completed: false,
      statusText: "1:38 - 2nd",
      away: {
        abbr: "NORF", name: "Norfolk State Spartans", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Tenn", name: "Tennessee Volunteers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401928839",
      line: "Fairleigh Dickinson Knights @ Villanova Wildcats (0:30 - 2nd)",
      completed: false,
      statusText: "0:30 - 2nd",
      away: {
        abbr: "FDU", name: "Fairleigh Dickinson Knights", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Vill", name: "Villanova Wildcats", score: null,
        players: [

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
          { name: "Tyler Harris", min: 24, pts: 9, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 4, fta: 7, composite: 0.78, zScores: { pts: 0.335, reb: 0.624, ast: -0.79, stl: -0.833, blk: 3.232, tpm: 0.218, fgImpact: -1.714, ftImpact: -1.191, to: 0.905 } },
          { name: "MJ Thomas", min: 7, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -0.92, zScores: { pts: -0.925, reb: 0.275, ast: 0.33, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: -0.569, to: 0.905 } },
          { name: "Cam Miles", min: 22, pts: 15, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 6.99, zScores: { pts: 1.28, reb: -0.422, ast: 0.33, stl: 1.18, blk: -0.489, tpm: 1.886, fgImpact: 0.257, ftImpact: 2.068, to: 0.905 } },
          { name: "Terrance Ford Jr.", min: 25, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.42, zScores: { pts: -0.61, reb: -0.074, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.304, ftImpact: 0, to: -0.101 } },
          { name: "AJ Storr", min: 23, pts: 16, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 6.51, zScores: { pts: 1.437, reb: -0.074, ast: -0.23, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: 1.058, ftImpact: 3.102, to: 0.905 } },
          { name: "Moustapha Loum", min: 13, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.6, zScores: { pts: -0.61, reb: 0.624, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0.517, to: 0.905 } },
          { name: "Jackson Kiss", min: 28, pts: 13, reb: 7, ast: 4, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 7.31, zScores: { pts: 0.965, reb: 1.321, ast: 1.45, stl: 0.173, blk: 3.232, tpm: -0.616, fgImpact: 1.426, ftImpact: 0.465, to: -1.106 } },
          { name: "Jalen Cunningham", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -0.61, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.304, ftImpact: 0, to: 0.905 } },
          { name: "Issac Williamson", min: 18, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.27, zScores: { pts: -0.452, reb: -0.771, ast: -0.23, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: -1.041, ftImpact: -0.569, to: -1.106 } },
          { name: "Kota Suttle Jr.", min: 14, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.84, zScores: { pts: -0.767, reb: -0.771, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.041, ftImpact: 0, to: 0.905 } },
          { name: "Sebastian Mack", min: 21, pts: 19, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 5.66, zScores: { pts: 1.909, reb: -0.074, ast: 1.45, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: 1.619, ftImpact: -0.052, to: 0.905 } }
        ]
      }
    },
      {
      id: "401922524",
      line: "Northern Iowa Panthers @ Belmont Bruins (3:19 - 2nd)",
      completed: false,
      statusText: "3:19 - 2nd",
      away: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922521",
      line: "Drake Bulldogs @ Indiana State Sycamores (0:29 - 2nd)",
      completed: false,
      statusText: "0:29 - 2nd",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909758",
      line: "Mississippi Valley State Delta Devils @ Baylor Bears (2:35 - 2nd)",
      completed: false,
      statusText: "2:35 - 2nd",
      away: {
        abbr: "MVSU", name: "Mississippi Valley State Delta Devils", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Baylor", name: "Baylor Bears", score: null,
        players: [

        ]
      }
    },
      {
      id: "401906790",
      line: "North Florida Ospreys @ Georgia Bulldogs (1:32 - 2nd)",
      completed: false,
      statusText: "1:32 - 2nd",
      away: {
        abbr: "UNF", name: "North Florida Ospreys", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UGA", name: "Georgia Bulldogs", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911479",
      line: "Lincoln (CA) Oaklanders @ San José State Spartans (5:44 - 2nd)",
      completed: false,
      statusText: "5:44 - 2nd",
      away: {
        abbr: "LNCA", name: "Lincoln (CA) Oaklanders", score: null,
        players: [

        ]
      },
      home: {
        abbr: "SJSU", name: "San José State Spartans", score: null,
        players: [

        ]
      }
    },
      {
      id: "401925111",
      line: "UT Rio Grande Valley Vaqueros @ Arkansas Razorbacks (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "RGV", name: "UT Rio Grande Valley Vaqueros", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Ark", name: "Arkansas Razorbacks", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922523",
      line: "UIC Flames @ Murray State Racers (3:34 - 1st)",
      completed: false,
      statusText: "3:34 - 1st",
      away: {
        abbr: "UIC", name: "UIC Flames", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922522",
      line: "Illinois State Redbirds @ Evansville Purple Aces (0:00 - 1st)",
      completed: false,
      statusText: "0:00 - 1st",
      away: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: null,
        players: [

        ]
      }
    },
      {
      id: "401919743",
      line: "Chicago State Cougars @ Northwestern Wildcats (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "CHST", name: "Chicago State Cougars", score: null,
        players: [

        ]
      },
      home: {
        abbr: "NW", name: "Northwestern Wildcats", score: null,
        players: [

        ]
      }
    },
      {
      id: "401919055",
      line: "Oral Roberts Golden Eagles @ TCU Horned Frogs (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "ORU", name: "Oral Roberts Golden Eagles", score: null,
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
      id: "401917593",
      line: "Dominican (CA) Penguins @ Santa Clara Broncos (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "DMCA", name: "Dominican (CA) Penguins", score: null,
        players: [

        ]
      },
      home: {
        abbr: "SCla", name: "Santa Clara Broncos", score: null,
        players: [

        ]
      }
    },
      {
      id: "401916312",
      line: "UTSA Roadrunners @ Minnesota Golden Gophers (Halftime)",
      completed: false,
      statusText: "Halftime",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911355",
      line: "Justice Lions @ Grand Canyon Lopes (0:29 - 1st)",
      completed: false,
      statusText: "0:29 - 1st",
      away: {
        abbr: "JUS", name: "Justice Lions", score: null,
        players: [

        ]
      },
      home: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909806",
      line: "Omaha Mavericks @ Kansas State Wildcats (0:04 - 1st)",
      completed: false,
      statusText: "0:04 - 1st",
      away: {
        abbr: "OMA", name: "Omaha Mavericks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "KSU", name: "Kansas State Wildcats", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909782",
      line: "New Hampshire Wildcats @ Iowa State Cyclones (2:09 - 1st)",
      completed: false,
      statusText: "2:09 - 1st",
      away: {
        abbr: "UNH", name: "New Hampshire Wildcats", score: null,
        players: [

        ]
      },
      home: {
        abbr: "IaSt", name: "Iowa State Cyclones", score: null,
        players: [

        ]
      }
    },
      {
      id: "401909770",
      line: "Denver Pioneers @ Colorado Buffaloes (1:08 - 1st)",
      completed: false,
      statusText: "1:08 - 1st",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920805",
      line: "Morgan State Bears @ Auburn Tigers (10:52 - 1st)",
      completed: false,
      statusText: "10:52 - 1st",
      away: {
        abbr: "MORG", name: "Morgan State Bears", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Aub", name: "Auburn Tigers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920731",
      line: "South Dakota Coyotes @ Iowa Hawkeyes (11:38 - 1st)",
      completed: false,
      statusText: "11:38 - 1st",
      away: {
        abbr: "SDAK", name: "South Dakota Coyotes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Iowa", name: "Iowa Hawkeyes", score: null,
        players: [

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
          { name: "Delrecco Gillespie", min: 21, pts: 5, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.03, zScores: { pts: -0.295, reb: 0.624, ast: 0.89, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0.128, ftImpact: -0.569, to: -2.111 } },
          { name: "Chase McCarty", min: 22, pts: 28, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 7, fgm: 8, fga: 9, ftm: 5, fta: 5, composite: 13.49, zScores: { pts: 3.326, reb: -0.771, ast: -0.79, stl: -0.833, blk: 0.751, tpm: 5.222, fgImpact: 3.093, ftImpact: 2.585, to: 0.905 } },
          { name: "Joseph Tugler", min: 22, pts: 9, reb: 4, ast: 5, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: 4.63, zScores: { pts: 0.335, reb: 0.275, ast: 2.01, stl: 1.18, blk: 1.991, tpm: 0.218, fgImpact: -0.112, ftImpact: -2.172, to: 0.905 } },
          { name: "Dedan Thomas Jr.", min: 27, pts: 11, reb: 0, ast: 7, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 6.09, zScores: { pts: 0.65, reb: -1.12, ast: 3.131, stl: 1.18, blk: 0.751, tpm: -0.616, fgImpact: 0.689, ftImpact: 0.517, to: 0.905 } },
          { name: "Mercy Miller", min: 24, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -2.31, zScores: { pts: 0.178, reb: -0.074, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.176, ftImpact: 1.034, to: -2.111 } },
          { name: "Braden East", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -0.767, reb: -0.074, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: 0.905 } },
          { name: "Djafar Silimana", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Arafan Diane", min: 25, pts: 10, reb: 9, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.83, zScores: { pts: 0.492, reb: 2.019, ast: -0.79, stl: -0.833, blk: 3.232, tpm: -0.616, fgImpact: 1.426, ftImpact: 0, to: -0.101 } },
          { name: "Tyus Thomas", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Corey Hadnot II", min: 18, pts: 13, reb: 2, ast: 5, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 6.78, zScores: { pts: 0.965, reb: -0.422, ast: 2.01, stl: 2.186, blk: -0.489, tpm: -0.616, fgImpact: 0.689, ftImpact: 1.551, to: 0.905 } },
          { name: "Ikenna Alozie", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.67, zScores: { pts: -0.767, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: 0.905 } },
          { name: "Bryce Jackson", min: 8, pts: 4, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: -0.452, reb: 0.275, ast: -0.79, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: -0.609, ftImpact: 0, to: 0.905 } },
          { name: "Chendall Weaver", min: 15, pts: 3, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.25, zScores: { pts: -0.61, reb: 0.624, ast: -0.23, stl: -0.833, blk: 0.751, tpm: 0.218, fgImpact: 0.433, ftImpact: 0, to: -0.101 } }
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
          { name: "Nolan Adekunle", min: 20, pts: 3, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.61, reb: 1.321, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: -0.673, ftImpact: 0, to: -0.101 } },
          { name: "Thijs De Ridder", min: 36, pts: 15, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 6.12, zScores: { pts: 1.28, reb: 1.321, ast: 0.33, stl: 0.173, blk: -0.489, tpm: 1.886, fgImpact: 0.689, ftImpact: 1.034, to: -0.101 } },
          { name: "Johann Grunloh", min: 34, pts: 8, reb: 8, ast: 2, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.61, zScores: { pts: 0.178, reb: 1.67, ast: 0.33, stl: 0.173, blk: 1.991, tpm: -0.616, fgImpact: 0.994, ftImpact: 0, to: -2.111 } },
          { name: "Sam Lewis", min: 35, pts: 22, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 6, fgm: 6, fga: 16, ftm: 4, fta: 6, composite: 5.67, zScores: { pts: 2.382, reb: 0.624, ast: 0.89, stl: 0.173, blk: -0.489, tpm: 4.388, fgImpact: -1.089, ftImpact: -0.104, to: -1.106 } },
          { name: "Chance Mallory", min: 34, pts: 17, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: 3.4, zScores: { pts: 1.594, reb: -0.074, ast: 1.45, stl: 0.173, blk: -0.489, tpm: 1.886, fgImpact: 0.016, ftImpact: -0.052, to: -1.106 } },
          { name: "Kalu Anya", min: 8, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -1.082, reb: -1.12, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Jan Vide", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.51, zScores: { pts: -1.082, reb: -0.422, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Elijah Gertrude", min: 15, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: 0.02, reb: -0.074, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: 0.929, ftImpact: 0, to: -0.101 } },
          { name: "Jurian Dixon", min: 12, pts: 2, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.09, zScores: { pts: -0.767, reb: -0.771, ast: -0.23, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: 0.905 } }
        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 65,
        players: [
          { name: "Liutauras Lelevicius", min: 37, pts: 10, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.43, zScores: { pts: 0.492, reb: 1.67, ast: -0.23, stl: 0.173, blk: 0.751, tpm: 1.052, fgImpact: 0.625, ftImpact: 0, to: -0.101 } },
          { name: "Chase Thompson", min: 20, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.7, zScores: { pts: -0.61, reb: -0.771, ast: -0.79, stl: 0.173, blk: 0.751, tpm: 0.218, fgImpact: 0.433, ftImpact: 0, to: -0.101 } },
          { name: "David Fuchs", min: 20, pts: 5, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 1.24, zScores: { pts: -0.295, reb: -0.074, ast: 0.33, stl: 2.186, blk: -0.489, tpm: -0.616, fgImpact: 0.865, ftImpact: -0.569, to: -0.101 } },
          { name: "Ace Buckner", min: 33, pts: 13, reb: 3, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: -2.78, zScores: { pts: 0.965, reb: -0.074, ast: 0.33, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: -0.048, ftImpact: -0.569, to: -3.116 } },
          { name: "Honor Huff", min: 32, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 11, fta: 13, composite: 3.87, zScores: { pts: 1.909, reb: -0.422, ast: 0.89, stl: 0.173, blk: -0.489, tpm: 1.052, fgImpact: -1.65, ftImpact: 3.514, to: -1.106 } },
          { name: "Dylan Faulkner", min: 20, pts: 4, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 5, composite: -3.16, zScores: { pts: -0.452, reb: -0.074, ast: 0.33, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0.064, ftImpact: -2.225, to: -0.101 } },
          { name: "Dallas Thomas", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Cole Certa", min: 26, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: 0.65, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: 0.321, ftImpact: 0, to: -0.101 } }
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
          { name: "Alex Condon", min: 30, pts: 12, reb: 12, ast: 9, stl: 4, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 6, composite: 6.59, zScores: { pts: 0.807, reb: 3.065, ast: 4.251, stl: 3.193, blk: 1.991, tpm: -0.616, fgImpact: 0.321, ftImpact: -3.311, to: -3.116 } },
          { name: "Thomas Haugh", min: 27, pts: 13, reb: 3, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 3, fta: 4, composite: 1.11, zScores: { pts: 0.965, reb: -0.074, ast: 0.33, stl: 1.18, blk: 0.751, tpm: -0.616, fgImpact: -0.785, ftImpact: 0.465, to: -1.106 } },
          { name: "Rueben Chinyelu", min: 28, pts: 14, reb: 18, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 11.2, zScores: { pts: 1.122, reb: 5.158, ast: -0.79, stl: 2.186, blk: 0.751, tpm: -0.616, fgImpact: 1.426, ftImpact: 2.068, to: -0.101 } },
          { name: "Boogie Fland", min: 20, pts: 3, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -2.96, zScores: { pts: -0.61, reb: -0.771, ast: 0.33, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: -0.569, to: -0.101 } },
          { name: "Denzel Aberdeen", min: 22, pts: 10, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 1.16, zScores: { pts: 0.492, reb: -0.074, ast: 0.89, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: 0.192, ftImpact: 1.034, to: -1.106 } },
          { name: "Arturas Butajevas", min: 4, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.72, zScores: { pts: -1.082, reb: -0.074, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: -0.101 } },
          { name: "Jones Lay", min: 10, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -1.082, reb: 0.624, ast: -0.79, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.101 } },
          { name: "Viktor Mikic", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.68, zScores: { pts: -0.767, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 1.034, to: 0.905 } },
          { name: "Urban Klavzar", min: 16, pts: 11, reb: 0, ast: 5, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 7.02, zScores: { pts: 0.65, reb: -1.12, ast: 2.01, stl: 2.186, blk: -0.489, tpm: 1.886, fgImpact: 0.994, ftImpact: 0, to: 0.905 } },
          { name: "CJ Ingram", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.082, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: 0, to: 0.905 } },
          { name: "Alex Kovatchev", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: 0, to: 0.905 } },
          { name: "Isaiah Brown", min: 17, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.452, reb: 1.321, ast: 0.33, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.714, ftImpact: 0, to: 0.905 } },
          { name: "AJ Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.14, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.105, ftImpact: 0, to: -0.101 } },
          { name: "Alex Lloyd", min: 17, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -3.08, zScores: { pts: 0.178, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.609, ftImpact: 0.465, to: -0.101 } }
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
          { name: "Ryan Sullivan", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.49, zScores: { pts: -1.082, reb: -0.771, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: 0, to: 0.905 } },
          { name: "Kenan Parrish", min: 25, pts: 23, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 12, ftm: 2, fta: 2, composite: 9.23, zScores: { pts: 2.539, reb: 0.275, ast: 0.89, stl: -0.833, blk: 0.751, tpm: 1.886, fgImpact: 2.788, ftImpact: 1.034, to: -0.101 } },
          { name: "Joseph Quartey", min: 20, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.31, zScores: { pts: -0.452, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.609, ftImpact: 0, to: 0.905 } },
          { name: "Frankie Mannino", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -1.082, reb: -0.074, ast: -0.79, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.101 } },
          { name: "Jason Singleton", min: 26, pts: 6, reb: 6, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 4, composite: -3.28, zScores: { pts: -0.137, reb: 0.973, ast: 0.33, stl: 2.186, blk: -0.489, tpm: -0.616, fgImpact: 0.929, ftImpact: -4.345, to: -2.111 } },
          { name: "Kabir Narasimhan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Luca Ace-Nasteski", min: 8, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.082, reb: 0.624, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Thomas Batties II", min: 27, pts: 24, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 7.95, zScores: { pts: 2.697, reb: -0.771, ast: -0.23, stl: -0.833, blk: 0.751, tpm: 2.72, fgImpact: 1.683, ftImpact: 1.034, to: 0.905 } },
          { name: "Julian Adigun", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Dutch Dowdell", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Tey Barbour", min: 20, pts: 3, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.83, zScores: { pts: -0.61, reb: -0.771, ast: 0.33, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: 0.064, ftImpact: 0, to: 0.905 } },
          { name: "Austin Hunt", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.082, reb: -0.422, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: -0.101 } },
          { name: "Ben Eisendrath", min: 19, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: -0.53, zScores: { pts: 0.178, reb: -0.771, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 1.298, ftImpact: 1.034, to: -1.106 } },
          { name: "Xavier Nesbitt", min: 1, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.295, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: 0.865, ftImpact: 0, to: 0.905 } },
          { name: "Robert Hinton", min: 19, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.767, reb: -0.422, ast: 0.89, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: -1.106 } }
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
          { name: "Patrick Tivnan Jr.", min: 20, pts: 6, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.96, zScores: { pts: -0.137, reb: -0.422, ast: -0.23, stl: 2.186, blk: -0.489, tpm: 0.218, fgImpact: 0.497, ftImpact: -0.569, to: 0.905 } },
          { name: "Anton Strelnikov", min: 27, pts: 19, reb: 7, ast: 4, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 14, ftm: 3, fta: 6, composite: 7.92, zScores: { pts: 1.909, reb: 1.321, ast: 1.45, stl: 0.173, blk: 3.232, tpm: -0.616, fgImpact: 1.25, ftImpact: -1.708, to: 0.905 } },
          { name: "Cam Hiatt", min: 24, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.42, zScores: { pts: 0.02, reb: 0.275, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -1.281, ftImpact: 0, to: 0.905 } },
          { name: "Landon Williams", min: 24, pts: 3, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.46, zScores: { pts: -0.61, reb: -0.074, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: -1.778, ftImpact: 0, to: -1.106 } },
          { name: "Cameron McNamee", min: 20, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 3, composite: -3.94, zScores: { pts: -0.767, reb: 0.275, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -2.579, ftImpact: -0.052, to: 0.905 } },
          { name: "Dan Civello", min: 13, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.39, zScores: { pts: -0.767, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.673, ftImpact: 0, to: -0.101 } },
          { name: "Acen Jimenez", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.44, zScores: { pts: -0.767, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.105, ftImpact: 1.034, to: -0.101 } },
          { name: "Ernas Valauskas", min: 23, pts: 6, reb: 12, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 2.18, zScores: { pts: -0.137, reb: 3.065, ast: 0.33, stl: 0.173, blk: -0.489, tpm: 1.052, fgImpact: -1.714, ftImpact: 0, to: -0.101 } },
          { name: "Nikola Abusara", min: 17, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.082, reb: -0.074, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.105, ftImpact: 0, to: -0.101 } },
          { name: "Ben Brown", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.082, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } }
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
          { name: "Latrell Allmond", min: 17, pts: 11, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: 0.28, zScores: { pts: 0.65, reb: 0.624, ast: -0.23, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: -0.112, ftImpact: -0.621, to: -0.101 } },
          { name: "Julius Halaifonua", min: 19, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 4, composite: 1.03, zScores: { pts: 0.807, reb: 0.624, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 1.362, ftImpact: 2.068, to: -1.106 } },
          { name: "Anthony Felesi", min: 15, pts: 4, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -0.452, reb: 1.67, ast: -0.79, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0.865, ftImpact: 0, to: -1.106 } },
          { name: "Jacob Walker", min: 19, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: 0.178, reb: -0.771, ast: 0.33, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.217, ftImpact: 0, to: -0.101 } },
          { name: "Kashie Natt", min: 20, pts: 8, reb: 5, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.22, zScores: { pts: 0.178, reb: 0.624, ast: -0.79, stl: 1.18, blk: 0.751, tpm: -0.616, fgImpact: 0.994, ftImpact: 0, to: -0.101 } },
          { name: "Andrija Grbovic", min: 22, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.64, zScores: { pts: 0.02, reb: 0.275, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: -0.977, ftImpact: 1.034, to: -0.101 } },
          { name: "Benjamin Ahmed", min: 17, pts: 13, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 5, fta: 6, composite: 5.22, zScores: { pts: 0.965, reb: 0.275, ast: -0.23, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: 1.731, ftImpact: 1.499, to: 0.905 } },
          { name: "Luka Bogavac", min: 23, pts: 13, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 4, fta: 5, composite: 4.52, zScores: { pts: 0.965, reb: 0.973, ast: 2.01, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: -1.217, ftImpact: 0.982, to: -0.101 } },
          { name: "Ryan Crotty", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.137, reb: -0.074, ast: 0.33, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: -0.977, ftImpact: 0, to: -0.101 } },
          { name: "Parker Robinson", min: 13, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.14, zScores: { pts: -0.767, reb: -0.074, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.041, ftImpact: 0, to: 0.905 } },
          { name: "Jalen Montonati", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.31, zScores: { pts: -0.61, reb: -0.771, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: 0.064, ftImpact: 0, to: -0.101 } }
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
          { name: "Adlan Elamin", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.37, zScores: { pts: -0.767, reb: -0.074, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 1.034, to: 0.905 } },
          { name: "Tyler Tejada", min: 21, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.68, zScores: { pts: -0.137, reb: -0.074, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.24, ftImpact: 1.034, to: 0.905 } },
          { name: "Riley Allenspach", min: 15, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1, zScores: { pts: -0.137, reb: -0.771, ast: -0.23, stl: 0.173, blk: -0.489, tpm: 1.052, fgImpact: 0.497, ftImpact: 0, to: 0.905 } },
          { name: "Elijah Perryman", min: 16, pts: 14, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 5.18, zScores: { pts: 1.122, reb: -1.12, ast: 1.45, stl: 0.173, blk: -0.489, tpm: 2.72, fgImpact: 1.426, ftImpact: 0, to: -0.101 } },
          { name: "MJ Collins Jr.", min: 16, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.96, zScores: { pts: 0.965, reb: -0.074, ast: -0.23, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: 1.49, ftImpact: 0, to: -0.101 } },
          { name: "Deshaun Vaden", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.767, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.433, ftImpact: 0, to: -0.101 } },
          { name: "David Iweze", min: 9, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.96, zScores: { pts: -0.452, reb: 0.275, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.128, ftImpact: -1.086, to: -0.101 } },
          { name: "Amani Lyles", min: 14, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.68, zScores: { pts: -0.295, reb: 1.321, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.128, ftImpact: -0.569, to: -0.101 } },
          { name: "Jayden Hastings", min: 8, pts: 2, reb: 1, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 1.8, zScores: { pts: -0.767, reb: -0.771, ast: -0.79, stl: 0.173, blk: 3.232, tpm: -0.616, fgImpact: 0.433, ftImpact: 0, to: 0.905 } },
          { name: "Trevian Carson", min: 17, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -1.28, zScores: { pts: -0.925, reb: 0.275, ast: 0.33, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: -0.569, to: 0.905 } },
          { name: "Eric Mahaffey", min: 16, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 5, ftm: 3, fta: 4, composite: 3.9, zScores: { pts: 1.122, reb: -0.422, ast: -0.23, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: 2.163, ftImpact: 0.465, to: 0.905 } },
          { name: "Tylen Riley", min: 18, pts: 7, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.45, zScores: { pts: 0.02, reb: -0.771, ast: 1.45, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.545, ftImpact: -0.569, to: -0.101 } },
          { name: "Akai Fleming", min: 17, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.1, zScores: { pts: -0.137, reb: -0.771, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 0.128, ftImpact: -0.052, to: -1.106 } },
          { name: "Myles Colvin", min: 20, pts: 12, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 5.07, zScores: { pts: 0.807, reb: -0.422, ast: 0.33, stl: 2.186, blk: -0.489, tpm: 0.218, fgImpact: 0.994, ftImpact: 1.551, to: -0.101 } }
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
          { name: "Christian Gurdak", min: 21, pts: 21, reb: 4, ast: 1, stl: 2, blk: 3, to: 0, tpm: 2, fgm: 8, fga: 10, ftm: 3, fta: 3, composite: 12.91, zScores: { pts: 2.224, reb: 0.275, ast: -0.23, stl: 1.18, blk: 3.232, tpm: 1.052, fgImpact: 2.724, ftImpact: 1.551, to: 0.905 } },
          { name: "Lino Mark", min: 19, pts: 13, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 5.3, zScores: { pts: 0.965, reb: 0.275, ast: 0.89, stl: 1.18, blk: -0.489, tpm: 1.886, fgImpact: 0.689, ftImpact: 0, to: -0.101 } },
          { name: "Tariq Francis", min: 19, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: 0.335, reb: -0.422, ast: 0.33, stl: 0.173, blk: -0.489, tpm: 1.886, fgImpact: -1.281, ftImpact: 0, to: -1.106 } },
          { name: "Jamichael Davis", min: 23, pts: 14, reb: 7, ast: 3, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 6.48, zScores: { pts: 1.122, reb: 1.321, ast: 0.89, stl: -0.833, blk: 1.991, tpm: 0.218, fgImpact: 0.321, ftImpact: 1.551, to: -0.101 } },
          { name: "Darren Buchanan Jr.", min: 19, pts: 2, reb: 3, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 2.08, zScores: { pts: -0.767, reb: -0.074, ast: 2.01, stl: 1.18, blk: 0.751, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: -0.101 } },
          { name: "Martin Tonejc", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.082, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Mervedi Miteo", min: 13, pts: 7, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 0.4, zScores: { pts: 0.02, reb: -0.422, ast: -0.23, stl: -0.833, blk: 1.991, tpm: -0.616, fgImpact: 0.128, ftImpact: 0.465, to: -0.101 } },
          { name: "Gevonte Ware", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.74, zScores: { pts: -0.767, reb: -0.771, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.064, ftImpact: 0, to: -0.101 } },
          { name: "Diego Garavaglia", min: 13, pts: 5, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.83, zScores: { pts: -0.295, reb: 0.624, ast: 0.33, stl: -0.833, blk: 0.751, tpm: 0.218, fgImpact: 0.128, ftImpact: 0, to: 0.905 } },
          { name: "Kaden Powers", min: 18, pts: 3, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -0.98, zScores: { pts: -0.61, reb: 0.624, ast: 0.33, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: -1.041, ftImpact: -1.086, to: -0.101 } },
          { name: "Max Fradkin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.4, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: 0, to: 0.905 } },
          { name: "Darin Smith Jr.", min: 13, pts: 19, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 6.14, zScores: { pts: 1.909, reb: 0.275, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 2.72, fgImpact: 1.923, ftImpact: 0.517, to: 0.905 } },
          { name: "Imahri Wooten", min: 10, pts: 4, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.13, zScores: { pts: -0.452, reb: -1.12, ast: -0.23, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: 0.433, ftImpact: -0.569, to: -0.101 } },
          { name: "Rasheed Jones", min: 18, pts: 5, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: 1.34, zScores: { pts: -0.295, reb: 0.624, ast: 0.89, stl: 1.18, blk: -0.489, tpm: 0.218, fgImpact: -0.609, ftImpact: -1.086, to: 0.905 } }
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
          { name: "Juan Fernandez", min: 20, pts: 17, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 5, fta: 7, composite: 2.92, zScores: { pts: 1.594, reb: 0.624, ast: 0.33, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: 0.753, ftImpact: 0.413, to: -1.106 } },
          { name: "Aleksas Bieliauskas", min: 21, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.15, zScores: { pts: -0.137, reb: 0.624, ast: 0.33, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.128, ftImpact: -0.052, to: -1.106 } },
          { name: "Camden Heide", min: 21, pts: 13, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -0.08, zScores: { pts: 0.965, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 1.886, fgImpact: 1.058, ftImpact: 0, to: -1.106 } },
          { name: "Kory Mincy", min: 24, pts: 9, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: 5.33, zScores: { pts: 0.335, reb: -0.422, ast: 3.131, stl: 2.186, blk: -0.489, tpm: 0.218, fgImpact: 0.497, ftImpact: 0.982, to: -1.106 } },
          { name: "Marcus Johnson", min: 25, pts: 10, reb: 4, ast: 7, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 6, fta: 8, composite: 3.19, zScores: { pts: 0.492, reb: 0.275, ast: 3.131, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.609, ftImpact: 0.93, to: 0.905 } },
          { name: "Hugo Lopez", min: 3, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -1.082, reb: -0.422, ast: 0.33, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Jakub Necas", min: 20, pts: 17, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 1, composite: 3.98, zScores: { pts: 1.594, reb: -0.422, ast: -0.23, stl: 0.173, blk: 0.751, tpm: 1.052, fgImpact: 2.66, ftImpact: 0.517, to: -2.111 } },
          { name: "Hayden Assemian", min: 12, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.05, zScores: { pts: -0.137, reb: -0.422, ast: 0.33, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: 1.298, ftImpact: 0, to: 0.905 } },
          { name: "Grant Polk", min: 18, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.1, zScores: { pts: -0.137, reb: 0.275, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.24, ftImpact: -0.569, to: 0.905 } },
          { name: "Shane Blakeney", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.61, reb: -0.422, ast: -0.23, stl: -0.833, blk: 0.751, tpm: 0.218, fgImpact: -0.304, ftImpact: 0, to: -0.101 } },
          { name: "Eli Sparkman", min: 5, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.07, zScores: { pts: -0.452, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: 0.064, ftImpact: -0.569, to: 0.905 } },
          { name: "Davion Hannah", min: 21, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.12, zScores: { pts: 0.178, reb: 0.275, ast: 0.33, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: 1.362, ftImpact: 0, to: 0.905 } }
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
          { name: "Mark Morano", min: 31, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.69, zScores: { pts: -0.767, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.673, ftImpact: 0, to: -0.101 } },
          { name: "Amarri Monroe", min: 37, pts: 15, reb: 9, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 15, ftm: 2, fta: 3, composite: 0.53, zScores: { pts: 1.28, reb: 2.019, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 0.218, fgImpact: -0.721, ftImpact: -0.052, to: -1.106 } },
          { name: "Sadiq White Jr.", min: 24, pts: 2, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.04, zScores: { pts: -0.767, reb: 1.321, ast: -0.79, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: -1.778, ftImpact: 0, to: -0.101 } },
          { name: "Luke Wilson", min: 37, pts: 16, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 8, fta: 11, composite: 6.56, zScores: { pts: 1.437, reb: 1.67, ast: -0.23, stl: 0.173, blk: 1.991, tpm: -0.616, fgImpact: 1.362, ftImpact: 0.877, to: -0.101 } },
          { name: "Ryan Moesch", min: 34, pts: 15, reb: 3, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 18, ftm: 1, fta: 2, composite: -0.11, zScores: { pts: 1.28, reb: -0.074, ast: 1.45, stl: 1.18, blk: -0.489, tpm: 1.052, fgImpact: -1.826, ftImpact: -0.569, to: -2.111 } },
          { name: "Francis Folefac", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.09, zScores: { pts: -0.925, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: -0.569, to: 0.905 } },
          { name: "Abdramane Siby", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.368, ftImpact: 0, to: 0.905 } },
          { name: "Aiden Tobiason", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -7.44, zScores: { pts: -0.767, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.41, ftImpact: 0, to: -2.111 } },
          { name: "Kiyan Anthony", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.57, zScores: { pts: -1.082, reb: -1.12, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.105, ftImpact: 0, to: 0.905 } },
          { name: "Garwey Dual", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } }
        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 67,
        players: [
          { name: "Cooper Schwieger", min: 27, pts: 2, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 0.34, zScores: { pts: -0.767, reb: 0.624, ast: -0.79, stl: 1.18, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 1.034, to: 0.905 } },
          { name: "Marcis Ponder", min: 18, pts: 6, reb: 6, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.137, reb: 0.973, ast: -0.79, stl: -0.833, blk: 1.991, tpm: -0.616, fgImpact: 1.298, ftImpact: 0, to: -2.111 } },
          { name: "Elisee Assui", min: 25, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.53, zScores: { pts: -1.082, reb: -0.074, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.105, ftImpact: 0, to: -1.106 } },
          { name: "Kam Taylor", min: 35, pts: 30, reb: 7, ast: 3, stl: 2, blk: 2, to: 3, tpm: 3, fgm: 10, fga: 15, ftm: 7, fta: 10, composite: 11.64, zScores: { pts: 3.641, reb: 1.321, ast: 0.89, stl: 1.18, blk: 1.991, tpm: 1.886, fgImpact: 2.484, ftImpact: 0.36, to: -2.111 } },
          { name: "Anthony Robinson II", min: 33, pts: 15, reb: 4, ast: 6, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 14, ftm: 6, fta: 8, composite: -0.11, zScores: { pts: 1.28, reb: 0.275, ast: 2.571, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -1.954, ftImpact: 0.93, to: -2.111 } },
          { name: "Alex Steen", min: 31, pts: 6, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -1.35, zScores: { pts: -0.137, reb: -0.074, ast: -0.79, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: 0.497, ftImpact: -0.052, to: -1.106 } },
          { name: "Martay Barnes", min: 10, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.767, reb: -0.422, ast: -0.23, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -1.041, ftImpact: 0, to: 0.905 } },
          { name: "Brandon Bass Jr.", min: 21, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -0.137, reb: -0.771, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: -0.24, ftImpact: 0, to: -0.101 } }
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
          { name: "N'famara Dabo", min: 19, pts: 7, reb: 7, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: -0.82, zScores: { pts: 0.02, reb: 1.321, ast: -0.79, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: 0.128, ftImpact: -1.708, to: -0.101 } },
          { name: "Timmy Bollin", min: 32, pts: 6, reb: 5, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -1.56, zScores: { pts: -0.137, reb: 0.624, ast: 0.33, stl: 2.186, blk: -0.489, tpm: -0.616, fgImpact: -0.176, ftImpact: -2.172, to: -1.106 } },
          { name: "Adrian Uchidiuno", min: 28, pts: 9, reb: 4, ast: 1, stl: 4, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 0, fta: 1, composite: 0.76, zScores: { pts: 0.335, reb: 0.275, ast: -0.23, stl: 3.193, blk: 0.751, tpm: 0.218, fgImpact: -1.586, ftImpact: -1.086, to: -1.106 } },
          { name: "Luke Paragon", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -2.45, zScores: { pts: -0.295, reb: -0.074, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -1.041, ftImpact: -0.052, to: 0.905 } },
          { name: "Jeremiah Jenkins", min: 31, pts: 7, reb: 8, ast: 8, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: 3.95, zScores: { pts: 0.02, reb: 1.67, ast: 3.691, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.913, ftImpact: 0.517, to: -0.101 } },
          { name: "Wyatt DeGraaf", min: 16, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.5, zScores: { pts: -0.61, reb: -0.074, ast: -0.79, stl: 0.173, blk: 0.751, tpm: -0.616, fgImpact: -0.673, ftImpact: -0.569, to: 0.905 } },
          { name: "Rykan Woo", min: 11, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: 0.178, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0.994, ftImpact: 0, to: -0.101 } },
          { name: "Brady Loughlin", min: 15, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.137, reb: -0.422, ast: -0.79, stl: 1.18, blk: -0.489, tpm: 1.052, fgImpact: 0.128, ftImpact: 0, to: 0.905 } },
          { name: "Isaiah Langham", min: 13, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.82, zScores: { pts: -0.137, reb: -0.074, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.609, ftImpact: -0.569, to: -0.101 } },
          { name: "Ray Cuevas", min: 11, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -5.43, zScores: { pts: -0.61, reb: 0.624, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.041, ftImpact: -0.569, to: -1.106 } },
          { name: "Jerrell Barron Jr.", min: 6, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.767, reb: -1.12, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: -0.304, ftImpact: 0, to: 0.905 } },
          { name: "Malcolm Wrisby-Jefferson", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.02, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: 0.173, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } }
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
          { name: "Connor Igoe", min: 34, pts: 17, reb: 13, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 17, ftm: 1, fta: 5, composite: 3.97, zScores: { pts: 1.594, reb: 3.414, ast: 2.571, stl: 0.173, blk: 0.751, tpm: 1.052, fgImpact: -0.656, ftImpact: -3.828, to: -1.106 } },
          { name: "Mason Ritter", min: 33, pts: 8, reb: 10, ast: 1, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 8.44, zScores: { pts: 0.178, reb: 2.368, ast: -0.23, stl: -0.833, blk: 5.713, tpm: -0.616, fgImpact: 0.929, ftImpact: 1.034, to: -0.101 } },
          { name: "Josh Pratt", min: 28, pts: 16, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 2, composite: -3.03, zScores: { pts: 1.437, reb: -0.771, ast: -0.23, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: 0.081, ftImpact: -2.172, to: -1.106 } },
          { name: "Gerard O'Keefe", min: 30, pts: 15, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 14, ftm: 1, fta: 2, composite: 3.37, zScores: { pts: 1.28, reb: 0.624, ast: 0.89, stl: -0.833, blk: -0.489, tpm: 2.72, fgImpact: -1.153, ftImpact: -0.569, to: 0.905 } },
          { name: "Josiah Cunningham", min: 22, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.15, zScores: { pts: 0.65, reb: -0.771, ast: -0.79, stl: -0.833, blk: -0.489, tpm: 1.052, fgImpact: 0.994, ftImpact: -0.569, to: 0.905 } },
          { name: "Douglas Langford", min: 9, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.082, reb: -0.771, ast: 0.33, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Nigel Clarkson", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.082, reb: -1.12, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -0.737, ftImpact: 0, to: 0.905 } },
          { name: "Trae Nunn", min: 14, pts: 8, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.178, reb: -0.074, ast: -0.79, stl: 1.18, blk: -0.489, tpm: 1.052, fgImpact: 1.298, ftImpact: 0, to: -0.101 } },
          { name: "Michael Madueme", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.03, zScores: { pts: -1.082, reb: -1.12, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: 0.905 } },
          { name: "Hampton Sanders", min: 24, pts: 5, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.53, zScores: { pts: -0.295, reb: -0.422, ast: 2.01, stl: -0.833, blk: -0.489, tpm: 0.218, fgImpact: -0.609, ftImpact: 0, to: -1.106 } }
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
          { name: "Tomislav Buljan", min: 18, pts: 1, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -0.39, zScores: { pts: -0.925, reb: -0.074, ast: 0.33, stl: 1.18, blk: 0.751, tpm: -0.616, fgImpact: -0.368, ftImpact: -0.569, to: -0.101 } },
          { name: "Baba Oladotun", min: 33, pts: 20, reb: 6, ast: 5, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 9, fga: 16, ftm: 2, fta: 4, composite: 6.67, zScores: { pts: 2.067, reb: 0.973, ast: 2.01, stl: 0.173, blk: 1.991, tpm: -0.616, fgImpact: 1.314, ftImpact: -1.138, to: -0.101 } },
          { name: "Pharrel Payne", min: 34, pts: 19, reb: 11, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 13, ftm: 7, fta: 10, composite: 0.4, zScores: { pts: 1.909, reb: 2.716, ast: -0.79, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0.016, ftImpact: 0.36, to: -3.116 } },
          { name: "Mike McNair Jr.", min: 26, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.78, zScores: { pts: 0.335, reb: -0.422, ast: -0.79, stl: 0.173, blk: -0.489, tpm: 1.886, fgImpact: 0.192, ftImpact: 0, to: -0.101 } },
          { name: "DJ Wagner", min: 33, pts: 14, reb: 2, ast: 3, stl: 5, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 4, composite: 2.99, zScores: { pts: 1.122, reb: -0.422, ast: 0.89, stl: 4.2, blk: -0.489, tpm: 2.72, fgImpact: 1.426, ftImpact: -4.345, to: -2.111 } },
          { name: "Austin Brown", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.082, reb: -0.422, ast: -0.79, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: 0, to: -0.101 } },
          { name: "Robert Jennings II", min: 18, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 2.04, zScores: { pts: -0.295, reb: 0.973, ast: -0.23, stl: -0.833, blk: 0.751, tpm: -0.616, fgImpact: 0.865, ftImpact: 0.517, to: 0.905 } },
          { name: "Guillermo Del Pino", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.2, zScores: { pts: -1.082, reb: -0.771, ast: -0.23, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: 0, ftImpact: -1.086, to: 0.905 } },
          { name: "Bishop Boswell", min: 28, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -3.88, zScores: { pts: -0.767, reb: -0.074, ast: 1.45, stl: -0.833, blk: -0.489, tpm: -0.616, fgImpact: -1.474, ftImpact: 1.034, to: -2.111 } }
        ]
      }
    },
      {
      id: "401917592",
      line: "Pacific Tigers @ Utah State Aggies (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "Pacif", name: "Pacific Tigers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: null,
        players: [

        ]
      }
    },
      {
      id: "401944365",
      line: "Northern New Mexico Eagles @ New Mexico Lobos (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "NNMC", name: "Northern New Mexico Eagles", score: null,
        players: [

        ]
      },
      home: {
        abbr: "NM", name: "New Mexico Lobos", score: null,
        players: [

        ]
      }
    },
      {
      id: "401929618",
      line: "New Mexico Highlands Cowboys @ UTEP Miners (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "NMHU", name: "New Mexico Highlands Cowboys", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UTEP", name: "UTEP Miners", score: null,
        players: [

        ]
      }
    },
      {
      id: "401929183",
      line: "Fresno State Bulldogs @ UC Irvine Anteaters (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "Fres", name: "Fresno State Bulldogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCI", name: "UC Irvine Anteaters", score: null,
        players: [

        ]
      }
    },
      {
      id: "401925019",
      line: "Lamar Cardinals @ Boise State Broncos (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "LAM", name: "Lamar Cardinals", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Bois", name: "Boise State Broncos", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922525",
      line: "Valparaiso Beacons @ Bradley Braves (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: null,
        players: [

        ]
      }
    },
      {
      id: "401920958",
      line: "Southern Illinois Salukis @ Arizona State Sun Devils (12/29 - 9:00 PM EST)",
      completed: false,
      statusText: "12/29 - 9:00 PM EST",
      away: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: null,
        players: [

        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: null,
        players: [

        ]
      }
    },
      {
      id: "401926140",
      line: "San Diego State Aztecs @ UCLA Bruins (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921070",
      line: "Yale Bulldogs @ San Francisco Dons (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "Yale", name: "Yale Bulldogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917594",
      line: "Pepperdine Waves @ Loyola Marymount Lions (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: null,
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
      id: "401917591",
      line: "Princeton Tigers @ Saint Mary's Gaels (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "Princ", name: "Princeton Tigers", score: null,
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
      id: "401911464",
      line: "South Dakota State Jackrabbits @ Nevada Wolf Pack (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "SDST", name: "South Dakota State Jackrabbits", score: null,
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
      id: "401911344",
      line: "Air Force Falcons @ Utah Utes (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "AF", name: "Air Force Falcons", score: null,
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
      id: "401906768",
      line: "Samford Bulldogs @ Alabama Crimson Tide (12/29 - 10:00 PM EST)",
      completed: false,
      statusText: "12/29 - 10:00 PM EST",
      away: {
        abbr: "SAM", name: "Samford Bulldogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
