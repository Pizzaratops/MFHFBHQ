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
          { name: "Will Heimbrodt", min: 12, pts: 4, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.57, zScores: { pts: -0.508, reb: -0.061, ast: -0.292, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Halvine Dzellat", min: 34, pts: 14, reb: 8, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 10, ftm: 0, fta: 1, composite: 2.28, zScores: { pts: 0.991, reb: 1.744, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.775, ftImpact: -0.988, to: -0.082 } },
          { name: "Jaden Bailes", min: 20, pts: 9, reb: 1, ast: 3, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -2.11, zScores: { pts: 0.241, reb: -0.783, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: -1.802, ftImpact: 0, to: -0.991 } },
          { name: "Tyler Boston", min: 34, pts: 10, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 12, ftm: 3, fta: 4, composite: -0.81, zScores: { pts: 0.391, reb: 0.661, ast: 1.201, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -2.183, ftImpact: 0.261, to: -0.082 } },
          { name: "Mason Williams", min: 29, pts: 14, reb: 5, ast: 3, stl: 0, blk: 0, to: 4, tpm: 4, fgm: 5, fga: 16, ftm: 0, fta: 0, composite: -1.25, zScores: { pts: 0.991, reb: 0.661, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: -2.112, ftImpact: 0, to: -2.807 } },
          { name: "Yuto Kawashima", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Tomas Thrastarson", min: 9, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.61, zScores: { pts: -1.108, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -1.899 } },
          { name: "Junseok Yeo", min: 25, pts: 12, reb: 8, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 4, fta: 4, composite: 4.54, zScores: { pts: 0.691, reb: 1.744, ast: 0.206, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: -1.802, ftImpact: 1.665, to: -0.082 } },
          { name: "Ladji Coulibaly", min: 7, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Amare Larane", min: 10, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -0.508, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: -0.082 } },
          { name: "Kaden Hansen", min: 3, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -2.18, zScores: { pts: -0.508, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 1.665, to: 0.826 } },
          { name: "Maleek Arington", min: 16, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.86, zScores: { pts: -0.658, reb: -0.783, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: -0.082 } }
        ]
      },
      home: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: 99,
        players: [
          { name: "David Mirkovic", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.78, zScores: { pts: -0.508, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0.832, to: 0.826 } },
          { name: "Tomislav Ivisic", min: 25, pts: 13, reb: 1, ast: 6, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 2.24, zScores: { pts: 0.841, reb: -0.783, ast: 2.196, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: -0.204, ftImpact: 0.832, to: -0.991 } },
          { name: "Ethan Brown", min: 26, pts: 11, reb: 2, ast: 4, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 4.84, zScores: { pts: 0.541, reb: -0.422, ast: 1.201, stl: 2.203, blk: -0.465, tpm: 1.726, fgImpact: 0.142, ftImpact: 0, to: -0.082 } },
          { name: "Quentin Coleman", min: 28, pts: 24, reb: 12, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 8, fga: 15, ftm: 5, fta: 7, composite: 7.58, zScores: { pts: 2.489, reb: 3.188, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.666, ftImpact: 0.106, to: -0.082 } },
          { name: "Andrej Stojakovic", min: 27, pts: 21, reb: 5, ast: 4, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 7, fga: 14, ftm: 6, fta: 8, composite: 5.85, zScores: { pts: 2.04, reb: 0.661, ast: 1.201, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: 0.249, ftImpact: 0.522, to: 0.826 } },
          { name: "Zavier Zens", min: 14, pts: 0, reb: 3, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.05, zScores: { pts: -1.108, reb: -0.061, ast: -0.292, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Landon Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Zvonimir Ivisic", min: 14, pts: 9, reb: 2, ast: 0, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 3.43, zScores: { pts: 0.241, reb: -0.422, ast: -0.789, stl: -0.739, blk: 3.759, tpm: 0.143, fgImpact: 0.488, ftImpact: 0.832, to: -0.082 } },
          { name: "Jason Jakstys", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Stefan Vaaks", min: 23, pts: 4, reb: 8, ast: 6, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: 3.9, zScores: { pts: -0.508, reb: 1.744, ast: 2.196, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.988, to: -0.082 } },
          { name: "Blake Fagbemi", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "Lincoln Williams", min: 20, pts: 11, reb: 5, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 3, fta: 4, composite: 1.02, zScores: { pts: 0.541, reb: 0.661, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 1.287, ftImpact: 0.261, to: -0.991 } },
          { name: "Lucas Morillo", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } }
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
          { name: "David Punch", min: 28, pts: 10, reb: 7, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 5.56, zScores: { pts: 0.391, reb: 1.383, ast: -0.292, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: 0.832, to: 0.826 } },
          { name: "Matas Vokietaitis", min: 27, pts: 22, reb: 11, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 7, fga: 8, ftm: 8, fta: 11, composite: 6.69, zScores: { pts: 2.19, reb: 2.827, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 2.539, ftImpact: 0.367, to: -0.991 } },
          { name: "Elyjah Freeman", min: 24, pts: 10, reb: 4, ast: 4, stl: 2, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 5.05, zScores: { pts: 0.391, reb: 0.3, ast: 1.201, stl: 1.222, blk: 0.943, tpm: 0.935, fgImpact: 0.142, ftImpact: 0, to: -0.082 } },
          { name: "Isaiah Johnson", min: 27, pts: 12, reb: 1, ast: 4, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 5, fta: 7, composite: 1.61, zScores: { pts: 0.691, reb: -0.783, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.488, ftImpact: 0.106, to: -0.991 } },
          { name: "Austin Goosby", min: 23, pts: 8, reb: 3, ast: 1, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.68, zScores: { pts: 0.091, reb: -0.061, ast: -0.292, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.107, ftImpact: 0.832, to: -1.899 } },
          { name: "Coleman Elkins", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } },
          { name: "Marcus Spears Jr.", min: 19, pts: 11, reb: 4, ast: 2, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 7, fta: 9, composite: 0.62, zScores: { pts: 0.541, reb: 0.3, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.071, ftImpact: 0.938, to: -0.991 } },
          { name: "Lewis Obiorah", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.61, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Mantas Laurencikas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Joe Sterling", min: 15, pts: 15, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.44, zScores: { pts: 1.141, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 3.309, fgImpact: 1.323, ftImpact: 0, to: 0.826 } },
          { name: "Bo Ogden", min: 14, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.28, zScores: { pts: -0.508, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: -0.571, to: -0.082 } },
          { name: "Amari Evans", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 4, composite: -1.51, zScores: { pts: -0.508, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 1.665, to: -0.082 } },
          { name: "Anthon McDermott", min: 2, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.13, zScores: { pts: -0.958, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -0.571, to: 0.826 } }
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
          { name: "Delrecco Gillespie", min: 21, pts: 5, reb: 5, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.84, zScores: { pts: -0.358, reb: 0.661, ast: 0.703, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.571, to: -1.899 } },
          { name: "Chase McCarty", min: 22, pts: 28, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 7, fgm: 8, fga: 9, ftm: 5, fta: 5, composite: 12.48, zScores: { pts: 3.089, reb: -0.783, ast: -0.789, stl: -0.739, blk: 0.943, tpm: 4.892, fgImpact: 2.956, ftImpact: 2.081, to: 0.826 } },
          { name: "Joseph Tugler", min: 22, pts: 9, reb: 4, ast: 5, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 2, composite: 4.57, zScores: { pts: 0.241, reb: 0.3, ast: 1.698, stl: 1.222, blk: 2.351, tpm: 0.143, fgImpact: -0.24, ftImpact: -1.975, to: 0.826 } },
          { name: "Dedan Thomas Jr.", min: 27, pts: 11, reb: 0, ast: 7, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: 5.41, zScores: { pts: 0.541, reb: -1.144, ast: 2.693, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.559, ftImpact: 0.416, to: 0.826 } },
          { name: "Mercy Miller", min: 24, pts: 8, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -2.47, zScores: { pts: 0.091, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: 0.832, to: -1.899 } },
          { name: "Braden East", min: 11, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -0.808, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Djafar Silimana", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Arafan Diane", min: 25, pts: 10, reb: 9, ast: 0, stl: 0, blk: 3, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 5.32, zScores: { pts: 0.391, reb: 2.105, ast: -0.789, stl: -0.739, blk: 3.759, tpm: -0.648, fgImpact: 1.323, ftImpact: 0, to: -0.082 } },
          { name: "Tyus Thomas", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Corey Hadnot II", min: 18, pts: 13, reb: 2, ast: 5, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 3, composite: 5.84, zScores: { pts: 0.841, reb: -0.422, ast: 1.698, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.559, ftImpact: 1.249, to: 0.826 } },
          { name: "Ikenna Alozie", min: 4, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Bryce Jackson", min: 8, pts: 4, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: -0.508, reb: 0.3, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 0, to: 0.826 } },
          { name: "Chendall Weaver", min: 15, pts: 3, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: -0.658, reb: 0.661, ast: -0.292, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: -0.082 } }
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
          { name: "Augustus Gerhart", min: 20, pts: 3, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 1, composite: -0.68, zScores: { pts: -0.658, reb: 1.022, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0.416, to: -0.082 } },
          { name: "TJ Power", min: 25, pts: 11, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 0.39, zScores: { pts: 0.541, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: -0.24, ftImpact: 0, to: -0.082 } },
          { name: "AJ Levine", min: 17, pts: 0, reb: 1, ast: 4, stl: 1, blk: 0, to: 6, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -8.32, zScores: { pts: -1.108, reb: -0.783, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: -0.988, to: -4.624 } },
          { name: "Niklas Polonowski", min: 14, pts: 6, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: -2.13, zScores: { pts: -0.208, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: -0.571, to: 0.826 } },
          { name: "Michael Zanoni", min: 25, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 16, ftm: 1, fta: 1, composite: -3.05, zScores: { pts: 0.391, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -2.911, ftImpact: 0.416, to: 0.826 } },
          { name: "William Kruse", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.77, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.571, to: 0.826 } },
          { name: "Lucas Lueth", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -6.73, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.988, to: -0.082 } },
          { name: "Dalton Scantlebury", min: 7, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -3.74, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: -1.975, to: 0.826 } },
          { name: "Finley Billy", min: 6, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Michael Pereira", min: 5, pts: 1, reb: 2, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.27, zScores: { pts: -0.958, reb: -0.422, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: -0.571, to: -0.082 } },
          { name: "Ethan Lin", min: 12, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -0.808, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.082 } },
          { name: "Isaiah Carroll", min: 15, pts: 11, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.74, zScores: { pts: 0.541, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 1.287, ftImpact: 0, to: 0.826 } },
          { name: "Chase Geremia", min: 12, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Dorian Glogovac", min: 10, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 7, fta: 8, composite: -0.23, zScores: { pts: 0.541, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: 1.926, to: -0.082 } },
          { name: "Payton Kamin", min: 10, pts: 5, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 6, composite: -3.42, zScores: { pts: -0.358, reb: -0.783, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: -1.714, to: 0.826 } },
          { name: "Jay Jones", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "MSU", name: "Michigan State Spartans", score: 110,
        players: [
          { name: "Jordan Scott", min: 19, pts: 10, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 1.33, zScores: { pts: 0.391, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 1.287, ftImpact: 0, to: -0.082 } },
          { name: "Coen Carr", min: 22, pts: 12, reb: 8, ast: 1, stl: 1, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 5.31, zScores: { pts: 0.691, reb: 1.744, ast: -0.292, stl: 0.241, blk: 2.351, tpm: 0.143, fgImpact: 0.178, ftImpact: -0.571, to: 0.826 } },
          { name: "Anton Bonke", min: 12, pts: 4, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.28, zScores: { pts: -0.508, reb: -0.061, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.728, ftImpact: 0.832, to: -0.082 } },
          { name: "Jasiah Jervis", min: 23, pts: 17, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 4.48, zScores: { pts: 1.44, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.976, ftImpact: 0.416, to: 0.826 } },
          { name: "Jeremy Fears Jr.", min: 26, pts: 13, reb: 2, ast: 17, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 9.32, zScores: { pts: 0.841, reb: -0.422, ast: 7.668, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.559, ftImpact: 0.832, to: -0.082 } },
          { name: "Colin Walton", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Brennan Walton", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "Jesse McCulloch", min: 16, pts: 11, reb: 10, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 3.96, zScores: { pts: 0.541, reb: 2.466, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.941, ftImpact: -0.571, to: 0.826 } },
          { name: "Julius Avent", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.48, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.988, to: 0.826 } },
          { name: "Cam Ward", min: 21, pts: 7, reb: 11, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 5, composite: -2.21, zScores: { pts: -0.058, reb: 2.827, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -1.038, ftImpact: -3.535, to: 0.826 } },
          { name: "Kaleb Glenn", min: 16, pts: 10, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 1.65, zScores: { pts: 0.391, reb: 1.383, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.524, ftImpact: 0, to: -0.082 } },
          { name: "Matthew Watkins", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.98, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.988, to: 0.826 } },
          { name: "Carlos Medlock Jr.", min: 15, pts: 8, reb: 0, ast: 3, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: 0.091, reb: -1.144, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: -1.802, ftImpact: 0, to: -0.991 } },
          { name: "Kur Teng", min: 20, pts: 14, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 5.14, zScores: { pts: 0.991, reb: -0.061, ast: 0.206, stl: -0.739, blk: 0.943, tpm: 1.726, fgImpact: 0.905, ftImpact: 1.249, to: -0.082 } }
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
          { name: "Nolan Adekunle", min: 20, pts: 3, reb: 7, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.95, zScores: { pts: -0.658, reb: 1.383, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Thijs De Ridder", min: 36, pts: 15, reb: 7, ast: 2, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 5.54, zScores: { pts: 1.141, reb: 1.383, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.559, ftImpact: 0.832, to: -0.082 } },
          { name: "Johann Grunloh", min: 34, pts: 8, reb: 8, ast: 2, stl: 1, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.99, zScores: { pts: 0.091, reb: 1.744, ast: 0.206, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: -1.899 } },
          { name: "Sam Lewis", min: 35, pts: 22, reb: 5, ast: 3, stl: 1, blk: 0, to: 2, tpm: 6, fgm: 6, fga: 16, ftm: 4, fta: 6, composite: 4.82, zScores: { pts: 2.19, reb: 0.661, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 4.1, fgImpact: -1.314, ftImpact: -0.31, to: -0.991 } },
          { name: "Chance Mallory", min: 34, pts: 17, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 2, fta: 3, composite: 2.77, zScores: { pts: 1.44, reb: -0.061, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: -0.169, ftImpact: -0.155, to: -0.991 } },
          { name: "Kalu Anya", min: 8, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Jan Vide", min: 6, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.61, zScores: { pts: -1.108, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Elijah Gertrude", min: 15, pts: 7, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.058, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.87, ftImpact: 0, to: -0.082 } },
          { name: "Jurian Dixon", min: 12, pts: 2, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.29, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "Clem", name: "Clemson Tigers", score: 65,
        players: [
          { name: "Liutauras Lelevicius", min: 37, pts: 10, reb: 8, ast: 1, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 4.4, zScores: { pts: 0.391, reb: 1.744, ast: -0.292, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 0.524, ftImpact: 0, to: -0.082 } },
          { name: "Chase Thompson", min: 20, pts: 3, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.57, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: 0.241, blk: 0.943, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "David Fuchs", min: 20, pts: 5, reb: 3, ast: 2, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 1.06, zScores: { pts: -0.358, reb: -0.061, ast: 0.206, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: -0.571, to: -0.082 } },
          { name: "Ace Buckner", min: 33, pts: 13, reb: 3, ast: 2, stl: 0, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: -2.87, zScores: { pts: 0.841, reb: -0.061, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -0.204, ftImpact: -0.571, to: -2.807 } },
          { name: "Honor Huff", min: 32, pts: 19, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 11, ftm: 11, fta: 13, composite: 2.54, zScores: { pts: 1.74, reb: -0.422, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.802, ftImpact: 2.603, to: -0.991 } },
          { name: "Dylan Faulkner", min: 20, pts: 4, reb: 3, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 5, composite: -2.99, zScores: { pts: -0.508, reb: -0.061, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.036, ftImpact: -2.131, to: -0.082 } },
          { name: "Dallas Thomas", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Cole Certa", min: 26, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: 0.541, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.178, ftImpact: 0, to: -0.082 } }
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
          { name: "Alex Condon", min: 30, pts: 12, reb: 12, ast: 9, stl: 4, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 6, composite: 6.71, zScores: { pts: 0.691, reb: 3.188, ast: 3.688, stl: 3.184, blk: 2.351, tpm: -0.648, fgImpact: 0.178, ftImpact: -3.118, to: -2.807 } },
          { name: "Thomas Haugh", min: 27, pts: 13, reb: 3, ast: 2, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 13, ftm: 3, fta: 4, composite: 0.81, zScores: { pts: 0.841, reb: -0.061, ast: 0.206, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.967, ftImpact: 0.261, to: -0.991 } },
          { name: "Rueben Chinyelu", min: 28, pts: 14, reb: 18, ast: 0, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 4, composite: 10.96, zScores: { pts: 0.991, reb: 5.354, ast: -0.789, stl: 2.203, blk: 0.943, tpm: -0.648, fgImpact: 1.323, ftImpact: 1.665, to: -0.082 } },
          { name: "Boogie Fland", min: 20, pts: 3, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.11, zScores: { pts: -0.658, reb: -0.783, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: -0.571, to: -0.082 } },
          { name: "Denzel Aberdeen", min: 22, pts: 10, reb: 3, ast: 3, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.71, zScores: { pts: 0.391, reb: -0.061, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.107, ftImpact: 0.832, to: -0.991 } },
          { name: "Arturas Butajevas", min: 4, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.66, zScores: { pts: -1.108, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Jones Lay", min: 10, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.76, zScores: { pts: -1.108, reb: 0.661, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Viktor Mikic", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.94, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0.832, to: 0.826 } },
          { name: "Urban Klavzar", min: 16, pts: 11, reb: 0, ast: 5, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 6.29, zScores: { pts: 0.541, reb: -1.144, ast: 1.698, stl: 2.203, blk: -0.465, tpm: 1.726, fgImpact: 0.905, ftImpact: 0, to: 0.826 } },
          { name: "CJ Ingram", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Alex Kovatchev", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Isaiah Brown", min: 17, pts: 4, reb: 7, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.508, reb: 1.383, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.837, ftImpact: 0, to: 0.826 } },
          { name: "AJ Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -6.12, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: -0.082 } },
          { name: "Alex Lloyd", min: 17, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -3.42, zScores: { pts: 0.091, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: 0.261, to: -0.082 } }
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
          { name: "Chandler Bing", min: 21, pts: 15, reb: 5, ast: 1, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 1, fta: 3, composite: 1.63, zScores: { pts: 1.141, reb: 0.661, ast: -0.292, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.249, ftImpact: -1.559, to: -0.082 } },
          { name: "Sebastian Williams-Adams", min: 18, pts: 7, reb: 2, ast: 2, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 6, composite: -1.58, zScores: { pts: -0.058, reb: -0.422, ast: 0.206, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.87, ftImpact: -4.522, to: 0.826 } },
          { name: "Berke Buyuktuncel", min: 23, pts: 7, reb: 3, ast: 3, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.78, zScores: { pts: -0.058, reb: -0.061, ast: 0.703, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.488, ftImpact: 0, to: 0.826 } },
          { name: "Ace Glass", min: 26, pts: 12, reb: 8, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 5.34, zScores: { pts: 0.691, reb: 1.744, ast: 2.693, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.559, ftImpact: 0, to: -0.082 } },
          { name: "Tyler Tanner", min: 22, pts: 15, reb: 2, ast: 3, stl: 4, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 5.63, zScores: { pts: 1.141, reb: -0.422, ast: 0.703, stl: 3.184, blk: -0.465, tpm: 0.143, fgImpact: 0.595, ftImpact: 0.832, to: -0.082 } },
          { name: "Jackson Sheffield", min: 5, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -1.108, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Ethan Mgbako", min: 7, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 4, composite: -4.43, zScores: { pts: -0.358, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: -2.547, to: 0.826 } },
          { name: "Bangot Dak", min: 19, pts: 12, reb: 6, ast: 0, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 1, fta: 3, composite: 3.27, zScores: { pts: 0.691, reb: 1.022, ast: -0.789, stl: -0.739, blk: 2.351, tpm: 0.143, fgImpact: 1.323, ftImpact: -1.559, to: 0.826 } },
          { name: "T.O. Barrett", min: 16, pts: 6, reb: 3, ast: 4, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 3.19, zScores: { pts: -0.208, reb: -0.061, ast: 1.201, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 1.252, ftImpact: 0, to: -0.082 } },
          { name: "Jayden Leverett", min: 12, pts: 6, reb: 8, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.56, zScores: { pts: -0.208, reb: 1.744, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: 0, to: 0.826 } },
          { name: "Chase Byington", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Baylor Allen", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Mavrick Hawkins", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.79, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.991 } },
          { name: "Ant Brown Jr.", min: 19, pts: 19, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 5, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 3.53, zScores: { pts: 1.74, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 3.309, fgImpact: 2.157, ftImpact: 0, to: -1.899 } }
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
          { name: "Tae Simmons", min: 32, pts: 14, reb: 8, ast: 1, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 6, fta: 6, composite: 7.83, zScores: { pts: 0.991, reb: 1.744, ast: -0.292, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 0.524, ftImpact: 2.497, to: -0.991 } },
          { name: "Bear Cherry", min: 18, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: 0.091, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.524, ftImpact: 0, to: -0.082 } },
          { name: "Chance Gladden", min: 26, pts: 20, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 5, fta: 5, composite: 6.51, zScores: { pts: 1.89, reb: 0.3, ast: 1.201, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.595, ftImpact: 2.081, to: -0.082 } },
          { name: "Isaiah Sy", min: 27, pts: 9, reb: 6, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 5, ftm: 4, fta: 5, composite: -1.62, zScores: { pts: 0.241, reb: 1.022, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.311, ftImpact: 0.677, to: -1.899 } },
          { name: "Latrell Davis", min: 37, pts: 20, reb: 4, ast: 4, stl: 2, blk: 0, to: 5, tpm: 3, fgm: 6, fga: 19, ftm: 5, fta: 5, composite: 1.78, zScores: { pts: 1.89, reb: 0.3, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: -2.459, ftImpact: 2.081, to: -3.716 } },
          { name: "Luca Vincini", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Luka Skoric", min: 19, pts: 13, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 4.3, zScores: { pts: 0.841, reb: 0.661, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.905, ftImpact: 0.832, to: 0.826 } },
          { name: "David Torresani", min: 19, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -6.31, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: -0.988, to: -0.991 } },
          { name: "Zach White", min: 11, pts: 0, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.61, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } }
        ]
      },
      home: {
        abbr: "UCLA", name: "UCLA Bruins", score: 85,
        players: [
          { name: "Nikola Kusturica", min: 34, pts: 17, reb: 3, ast: 2, stl: 4, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 14, ftm: 5, fta: 6, composite: 3.08, zScores: { pts: 1.44, reb: -0.061, ast: 0.206, stl: 3.184, blk: -0.465, tpm: 0.935, fgImpact: -1.349, ftImpact: 1.094, to: -1.899 } },
          { name: "Eric Dailey Jr.", min: 29, pts: 15, reb: 10, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 4, composite: 4.95, zScores: { pts: 1.141, reb: 2.466, ast: -0.292, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.976, ftImpact: -1.143, to: -0.082 } },
          { name: "Xavier Booker", min: 32, pts: 17, reb: 7, ast: 2, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 5, fga: 7, ftm: 5, fta: 7, composite: 6.49, zScores: { pts: 1.44, reb: 1.383, ast: 0.206, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 1.323, ftImpact: 0.106, to: -0.082 } },
          { name: "Jaylen Petty", min: 35, pts: 16, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 12, ftm: 2, fta: 2, composite: 4.17, zScores: { pts: 1.29, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 2.517, fgImpact: -0.586, ftImpact: 0.832, to: 0.826 } },
          { name: "Trent Perry", min: 35, pts: 20, reb: 5, ast: 8, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 17, ftm: 7, fta: 9, composite: 2.93, zScores: { pts: 1.89, reb: 0.661, ast: 3.191, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.695, ftImpact: 0.938, to: -0.991 } },
          { name: "Sergej Macura", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Joe Philon III", min: 13, pts: 0, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Filip Jovic", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 1, composite: -4.05, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.988, to: 0.826 } },
          { name: "Azavier Robinson", min: 15, pts: 0, reb: 2, ast: 0, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -5.44, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: -1.975, to: -1.899 } }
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
          { name: "Trey Kaufman-Renn", min: 24, pts: 12, reb: 9, ast: 4, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 6, fga: 6, ftm: 0, fta: 2, composite: 4.98, zScores: { pts: 0.691, reb: 2.105, ast: 1.201, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 2.503, ftImpact: -1.975, to: -0.082 } },
          { name: "Leroy Blyden Jr.", min: 23, pts: 12, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.96, zScores: { pts: 0.691, reb: -0.783, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.905, ftImpact: 0.832, to: -0.082 } },
          { name: "Taylen Kinney", min: 23, pts: 6, reb: 1, ast: 6, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.77, zScores: { pts: -0.208, reb: -0.783, ast: 2.196, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.107, ftImpact: 0, to: -0.082 } },
          { name: "Tyran Stokes", min: 26, pts: 14, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 18, ftm: 0, fta: 1, composite: -0.82, zScores: { pts: 0.991, reb: -0.061, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: -2.077, ftImpact: -0.988, to: -0.082 } },
          { name: "Tre White", min: 24, pts: 14, reb: 3, ast: 4, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 5, fta: 5, composite: 6.68, zScores: { pts: 0.991, reb: -0.061, ast: 1.201, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: -0.24, ftImpact: 2.081, to: 0.826 } },
          { name: "Atticus Richmond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Davion Adkins", min: 8, pts: 4, reb: 0, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 2, composite: -2.15, zScores: { pts: -0.508, reb: -1.144, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: -1.975, to: 0.826 } },
          { name: "Keanu Dawes", min: 20, pts: 10, reb: 8, ast: 2, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 4.9, zScores: { pts: 0.391, reb: 1.744, ast: 0.206, stl: 1.222, blk: 0.943, tpm: 0.143, fgImpact: 0.905, ftImpact: -0.571, to: -0.082 } },
          { name: "Paul Mbiya", min: 6, pts: 8, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 2, composite: -2.52, zScores: { pts: 0.091, reb: 0.3, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 1.287, ftImpact: -1.975, to: -0.991 } },
          { name: "Christian Reeves", min: 7, pts: 3, reb: 5, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -0.75, zScores: { pts: -0.658, reb: 0.661, ast: -0.789, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: -0.346, ftImpact: -0.571, to: -0.991 } },
          { name: "Kohl Rosario", min: 14, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: -3.19, zScores: { pts: -0.508, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.311, ftImpact: -0.988, to: 0.826 } },
          { name: "Will Thengvall", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Luke Barnett", min: 5, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Trent Perry", min: 15, pts: 4, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.06, zScores: { pts: -0.508, reb: -0.422, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: 0.826 } }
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
          { name: "Gavin Ripp", min: 30, pts: 4, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.75, zScores: { pts: -0.508, reb: 1.744, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "Jaion Pitt", min: 24, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 1, composite: -2.51, zScores: { pts: 0.241, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.524, ftImpact: 0.416, to: -0.991 } },
          { name: "Adriel Nyorha", min: 31, pts: 6, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -0.208, reb: -0.422, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -1.074, ftImpact: 0, to: -0.082 } },
          { name: "CJ Jones", min: 29, pts: 8, reb: 5, ast: 2, stl: 1, blk: 0, to: 5, tpm: 1, fgm: 2, fga: 17, ftm: 3, fta: 4, composite: -7.47, zScores: { pts: 0.091, reb: 0.661, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -4.891, ftImpact: 0.261, to: -3.716 } },
          { name: "Dug McDaniel", min: 35, pts: 12, reb: 5, ast: 6, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 17, ftm: 2, fta: 2, composite: -0.1, zScores: { pts: 0.691, reb: 0.661, ast: 2.196, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -3.293, ftImpact: 0.832, to: -1.899 } },
          { name: "Jaylen Thompson", min: 19, pts: 6, reb: 7, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.37, zScores: { pts: -0.208, reb: 1.383, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.107, ftImpact: 0, to: -0.991 } },
          { name: "Jacob McFarland", min: 12, pts: 2, reb: 2, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: 1.59, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.988, to: 0.826 } },
          { name: "Damarion Vann-Kelly", min: 16, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 6, ftm: 3, fta: 4, composite: -2.03, zScores: { pts: -0.208, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.491, ftImpact: 0.261, to: 0.826 } },
          { name: "Po'Boigh King", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 81,
        players: [
          { name: "Will Hornseth", min: 25, pts: 9, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 0.11, zScores: { pts: 0.241, reb: 1.383, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.621, ftImpact: -0.571, to: 0.826 } },
          { name: "Karson Templin", min: 19, pts: 3, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -0.658, reb: 0.3, ast: -0.292, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: -1.873, ftImpact: 0, to: -0.082 } },
          { name: "Solomon Callaghan", min: 28, pts: 5, reb: 4, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.44, zScores: { pts: -0.358, reb: 0.3, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.071, ftImpact: 0, to: -0.082 } },
          { name: "Mason Falslev", min: 32, pts: 17, reb: 6, ast: 3, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 14, ftm: 1, fta: 1, composite: 5.64, zScores: { pts: 1.44, reb: 1.022, ast: 0.703, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 1.047, ftImpact: 0.416, to: -0.082 } },
          { name: "Dallin Hall", min: 32, pts: 12, reb: 4, ast: 4, stl: 3, blk: 1, to: 2, tpm: 3, fgm: 3, fga: 9, ftm: 3, fta: 5, composite: 4.31, zScores: { pts: 0.691, reb: 0.3, ast: 1.201, stl: 2.203, blk: 0.943, tpm: 1.726, fgImpact: -1.038, ftImpact: -0.727, to: -0.991 } },
          { name: "Kingston Tosi", min: 28, pts: 16, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 6, ftm: 5, fta: 5, composite: 3.44, zScores: { pts: 1.29, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 1.704, ftImpact: 2.081, to: -0.082 } },
          { name: "Sean Felts", min: 7, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -0.358, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Ace Reiser", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Jordan Boyd", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Brayden Boe", min: 13, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 4, composite: -1.31, zScores: { pts: 0.691, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.559, ftImpact: -2.547, to: -0.082 } },
          { name: "AJ Bates", min: 13, pts: 0, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -1.108, reb: 0.661, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } }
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
          { name: "Kyle Evans", min: 27, pts: 5, reb: 4, ast: 1, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 3.71, zScores: { pts: -0.358, reb: 0.3, ast: -0.292, stl: -0.739, blk: 3.759, tpm: 0.143, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Ven-Allen Lubin", min: 26, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -4.53, zScores: { pts: 0.091, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.038, ftImpact: 0.832, to: -0.991 } },
          { name: "Preston Edmead", min: 34, pts: 15, reb: 3, ast: 4, stl: 3, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 11, ftm: 4, fta: 5, composite: 5.34, zScores: { pts: 1.141, reb: -0.061, ast: 1.201, stl: 2.203, blk: -0.465, tpm: 1.726, fgImpact: -1.003, ftImpact: 0.677, to: -0.082 } },
          { name: "Paul McNeil Jr.", min: 34, pts: 23, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 15, ftm: 6, fta: 7, composite: 6.07, zScores: { pts: 2.34, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 3.309, fgImpact: -0.932, ftImpact: 1.51, to: -0.082 } },
          { name: "R.J. Keene II", min: 15, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.29, zScores: { pts: -1.108, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } },
          { name: "Shah Hall", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Robert Jurkovic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Eemeli Yalaho", min: 15, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.41, zScores: { pts: -0.658, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Zymicah Wilkins", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: -2.22, zScores: { pts: -0.508, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0.832, to: 0.826 } },
          { name: "Darius Adams", min: 19, pts: 11, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 6, composite: 0.25, zScores: { pts: 0.541, reb: -0.422, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.107, ftImpact: -1.714, to: 0.826 } },
          { name: "Christian Hammond", min: 20, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.65, zScores: { pts: -0.208, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -0.311, ftImpact: 0, to: -0.991 } }
        ]
      },
      home: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: 85,
        players: [
          { name: "Malik Reneau", min: 24, pts: 10, reb: 6, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 1.13, zScores: { pts: 0.391, reb: 1.022, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.524, ftImpact: 0.832, to: -0.991 } },
          { name: "Shelton Henderson", min: 34, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 13, ftm: 1, fta: 2, composite: -0.86, zScores: { pts: 1.141, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.63, ftImpact: -0.571, to: -0.082 } },
          { name: "Somto Cyril", min: 29, pts: 8, reb: 10, ast: 0, stl: 1, blk: 4, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 7.24, zScores: { pts: 0.091, reb: 2.466, ast: -0.789, stl: 0.241, blk: 5.167, tpm: -0.648, fgImpact: 0.87, ftImpact: 0.832, to: -0.991 } },
          { name: "Acaden Lewis", min: 34, pts: 16, reb: 7, ast: 6, stl: 3, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 12, ftm: 3, fta: 3, composite: 8.63, zScores: { pts: 1.29, reb: 1.383, ast: 2.196, stl: 2.203, blk: 0.943, tpm: 0.143, fgImpact: 0.213, ftImpact: 1.249, to: -0.991 } },
          { name: "Dante Allen", min: 32, pts: 13, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 1, fta: 2, composite: 1.22, zScores: { pts: 0.841, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.178, ftImpact: -0.571, to: -0.082 } },
          { name: "Caleb Gaskins", min: 20, pts: 9, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 7, fta: 8, composite: -0.13, zScores: { pts: 0.241, reb: 0.661, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 1.926, to: -0.082 } },
          { name: "Egor Ryzhov", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -3.77, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.571, to: 0.826 } },
          { name: "Nick Dorn", min: 18, pts: 11, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 2.88, zScores: { pts: 0.541, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.87, ftImpact: 0.832, to: 0.826 } },
          { name: "Brent Bland", min: 4, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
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
          { name: "Jalen Shelley", min: 22, pts: 11, reb: 7, ast: 4, stl: 3, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 3.89, zScores: { pts: 0.541, reb: 1.383, ast: 1.201, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.107, ftImpact: 0.677, to: -1.899 } },
          { name: "Cade Phillips", min: 13, pts: 19, reb: 3, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 7, fga: 7, ftm: 5, fta: 6, composite: 6.69, zScores: { pts: 1.74, reb: -0.061, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 2.92, ftImpact: 1.094, to: 0.826 } },
          { name: "Zach Clemence", min: 16, pts: 8, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: -0.49, zScores: { pts: 0.091, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.107, ftImpact: 0.832, to: 0.826 } },
          { name: "PJ Haggerty", min: 18, pts: 13, reb: 5, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 3, fta: 5, composite: 3.64, zScores: { pts: 0.841, reb: 0.661, ast: 3.191, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.559, ftImpact: -0.727, to: -0.991 } },
          { name: "Jordan Pope", min: 19, pts: 10, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.52, zScores: { pts: 0.391, reb: -1.144, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.107, ftImpact: 0.832, to: -0.082 } },
          { name: "Josh Irving", min: 12, pts: 2, reb: 5, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.28, zScores: { pts: -0.808, reb: 0.661, ast: -0.292, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Preston Clark", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Jamie Vinson", min: 8, pts: 2, reb: 6, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 0.3, zScores: { pts: -0.808, reb: 1.022, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "Chris McDermott", min: 7, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.11, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Mackenzie Mgbako", min: 19, pts: 12, reb: 7, ast: 0, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 6, composite: 5.31, zScores: { pts: 0.691, reb: 1.383, ast: -0.789, stl: 2.203, blk: 0.943, tpm: 0.143, fgImpact: -0.275, ftImpact: 1.094, to: -0.082 } },
          { name: "Kyle Moran", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Tyshawn Archie", min: 16, pts: 10, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 1.94, zScores: { pts: 0.391, reb: -0.422, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.142, ftImpact: 0, to: -0.082 } },
          { name: "Jalen Reece", min: 17, pts: 9, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 2, fta: 2, composite: 1.27, zScores: { pts: 0.241, reb: -0.422, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.488, ftImpact: 0.832, to: -0.991 } },
          { name: "Jeremiah Green", min: 9, pts: 10, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 1, composite: -2.69, zScores: { pts: 0.391, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 1.323, ftImpact: -0.988, to: -0.991 } },
          { name: "Rylan Griffen", min: 20, pts: 14, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 5.17, zScores: { pts: 0.991, reb: -0.783, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 1.287, ftImpact: 0.832, to: 0.826 } }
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
          { name: "DeWayne Brown II", min: 31, pts: 15, reb: 11, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 11, ftm: 3, fta: 5, composite: 5.99, zScores: { pts: 1.141, reb: 2.827, ast: 2.196, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.595, ftImpact: -0.727, to: 0.826 } },
          { name: "Jalen Washington", min: 15, pts: 6, reb: 6, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 4, composite: -2.14, zScores: { pts: -0.208, reb: 1.022, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.074, ftImpact: -1.143, to: -0.082 } },
          { name: "Jalen Haralson", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.75, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } },
          { name: "Troy Henderson", min: 16, pts: 5, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.1, zScores: { pts: -0.358, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: 0.832, to: 0.826 } },
          { name: "Terrence Hill Jr.", min: 35, pts: 20, reb: 3, ast: 7, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 9, ftm: 4, fta: 5, composite: 7.79, zScores: { pts: 1.89, reb: -0.061, ast: 2.693, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 1.358, ftImpact: 0.677, to: -0.082 } },
          { name: "Braedan Lue", min: 12, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.41, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } },
          { name: "Miles Rubin", min: 25, pts: 18, reb: 3, ast: 3, stl: 4, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 10, ftm: 2, fta: 4, composite: 10.79, zScores: { pts: 1.59, reb: -0.061, ast: 0.703, stl: 3.184, blk: 3.759, tpm: -0.648, fgImpact: 2.574, ftImpact: -1.143, to: 0.826 } },
          { name: "Marquis Clark", min: 2, pts: 0, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.14, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Juke Harris", min: 18, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: -1.45, zScores: { pts: 0.541, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.142, ftImpact: -0.571, to: -0.082 } },
          { name: "Dai Dai Ames", min: 18, pts: 2, reb: 1, ast: 1, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Tyler Lundblade", min: 14, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: 0, to: -0.082 } }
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
          { name: "Ryan Sullivan", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Kenan Parrish", min: 25, pts: 23, reb: 4, ast: 3, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 9, fga: 12, ftm: 2, fta: 2, composite: 8.63, zScores: { pts: 2.34, reb: 0.3, ast: 0.703, stl: -0.739, blk: 0.943, tpm: 1.726, fgImpact: 2.61, ftImpact: 0.832, to: -0.082 } },
          { name: "Joseph Quartey", min: 20, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.44, zScores: { pts: -0.508, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 0, to: 0.826 } },
          { name: "Frankie Mannino", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.5, zScores: { pts: -1.108, reb: -0.061, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Jason Singleton", min: 26, pts: 6, reb: 6, ast: 2, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 4, composite: -2.87, zScores: { pts: -0.208, reb: 1.022, ast: 0.206, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.87, ftImpact: -3.951, to: -1.899 } },
          { name: "Kabir Narasimhan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Luca Ace-Nasteski", min: 8, pts: 0, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.108, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Thomas Batties II", min: 27, pts: 24, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 7.26, zScores: { pts: 2.489, reb: -0.783, ast: -0.292, stl: -0.739, blk: 0.943, tpm: 2.517, fgImpact: 1.465, ftImpact: 0.832, to: 0.826 } },
          { name: "Julian Adigun", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Dutch Dowdell", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Tey Barbour", min: 20, pts: 3, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.658, reb: -0.783, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Austin Hunt", min: 8, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -1.108, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Ben Eisendrath", min: 19, pts: 8, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 3, ftm: 2, fta: 2, composite: -0.76, zScores: { pts: 0.091, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.252, ftImpact: 0.832, to: -0.991 } },
          { name: "Xavier Nesbitt", min: 1, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.358, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "Robert Hinton", min: 19, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -0.808, reb: -0.422, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: -0.991 } }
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
          { name: "Patrick Tivnan Jr.", min: 20, pts: 6, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 1.67, zScores: { pts: -0.208, reb: -0.422, ast: -0.292, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: -0.571, to: 0.826 } },
          { name: "Anton Strelnikov", min: 27, pts: 19, reb: 7, ast: 4, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 14, ftm: 3, fta: 6, composite: 7.84, zScores: { pts: 1.74, reb: 1.383, ast: 1.201, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 1.047, ftImpact: -1.714, to: 0.826 } },
          { name: "Cam Hiatt", min: 24, pts: 7, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.058, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.42, ftImpact: 0, to: 0.826 } },
          { name: "Landon Williams", min: 24, pts: 3, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -0.658, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.873, ftImpact: 0, to: -0.991 } },
          { name: "Cameron McNamee", min: 20, pts: 2, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 7, ftm: 2, fta: 3, composite: -4.17, zScores: { pts: -0.808, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -2.672, ftImpact: -0.155, to: 0.826 } },
          { name: "Dan Civello", min: 13, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.4, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Acen Jimenez", min: 16, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.63, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0.832, to: -0.082 } },
          { name: "Ernas Valauskas", min: 23, pts: 6, reb: 12, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: 1.98, zScores: { pts: -0.208, reb: 3.188, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.837, ftImpact: 0, to: -0.082 } },
          { name: "Nikola Abusara", min: 17, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.56, zScores: { pts: -1.108, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: -0.082 } },
          { name: "Ben Brown", min: 16, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } }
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
          { name: "Latrell Allmond", min: 17, pts: 11, reb: 5, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 5, composite: -0.03, zScores: { pts: 0.541, reb: 0.661, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.24, ftImpact: -0.727, to: -0.082 } },
          { name: "Julius Halaifonua", min: 19, pts: 12, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 4, composite: 0.67, zScores: { pts: 0.691, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 1.287, ftImpact: 1.665, to: -0.991 } },
          { name: "Anthony Felesi", min: 15, pts: 4, reb: 8, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.15, zScores: { pts: -0.508, reb: 1.744, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: -0.991 } },
          { name: "Jacob Walker", min: 19, pts: 8, reb: 1, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 12, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: 0.091, reb: -0.783, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.385, ftImpact: 0, to: -0.082 } },
          { name: "Kashie Natt", min: 20, pts: 8, reb: 5, ast: 0, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.3, zScores: { pts: 0.091, reb: 0.661, ast: -0.789, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: -0.082 } },
          { name: "Andrija Grbovic", min: 22, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -0.95, zScores: { pts: -0.058, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.074, ftImpact: 0.832, to: -0.082 } },
          { name: "Benjamin Ahmed", min: 17, pts: 13, reb: 4, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 5, fta: 6, composite: 4.55, zScores: { pts: 0.841, reb: 0.3, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.669, ftImpact: 1.094, to: 0.826 } },
          { name: "Luka Bogavac", min: 23, pts: 13, reb: 6, ast: 5, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 12, ftm: 4, fta: 5, composite: 3.67, zScores: { pts: 0.841, reb: 1.022, ast: 1.698, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -1.385, ftImpact: 0.677, to: -0.082 } },
          { name: "Ryan Crotty", min: 21, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -1.49, zScores: { pts: -0.208, reb: -0.061, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -1.074, ftImpact: 0, to: -0.082 } },
          { name: "Parker Robinson", min: 13, pts: 2, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.32, zScores: { pts: -0.808, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Jalen Montonati", min: 14, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.36, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: -0.082 } }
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
          { name: "Adlan Elamin", min: 9, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.62, zScores: { pts: -0.808, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0.832, to: 0.826 } },
          { name: "Tyler Tejada", min: 21, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -1.07, zScores: { pts: -0.208, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.311, ftImpact: 0.832, to: 0.826 } },
          { name: "Riley Allenspach", min: 15, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: -0.208, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "Elijah Perryman", min: 16, pts: 14, reb: 0, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 4.58, zScores: { pts: 0.991, reb: -1.144, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 2.517, fgImpact: 1.323, ftImpact: 0, to: -0.082 } },
          { name: "MJ Collins Jr.", min: 16, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 2.66, zScores: { pts: 0.841, reb: -0.061, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 1.358, ftImpact: 0, to: -0.082 } },
          { name: "Deshaun Vaden", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -4.26, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "David Iweze", min: 9, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -3.85, zScores: { pts: -0.508, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.988, to: -0.082 } },
          { name: "Amani Lyles", min: 14, pts: 5, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -1.7, zScores: { pts: -0.358, reb: 1.383, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.571, to: -0.082 } },
          { name: "Jayden Hastings", min: 8, pts: 2, reb: 1, ast: 0, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: 2.22, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Trevian Carson", min: 17, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -1.45, zScores: { pts: -0.958, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: -0.571, to: 0.826 } },
          { name: "Eric Mahaffey", min: 16, pts: 14, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 5, ftm: 3, fta: 4, composite: 3.37, zScores: { pts: 0.991, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 2.086, ftImpact: 0.261, to: 0.826 } },
          { name: "Tylen Riley", min: 18, pts: 7, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.82, zScores: { pts: -0.058, reb: -0.783, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.657, ftImpact: -0.571, to: -0.082 } },
          { name: "Akai Fleming", min: 17, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -3.23, zScores: { pts: -0.208, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.155, to: -0.991 } },
          { name: "Myles Colvin", min: 20, pts: 12, reb: 2, ast: 2, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 3, composite: 4.43, zScores: { pts: 0.691, reb: -0.422, ast: 0.206, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.905, ftImpact: 1.249, to: -0.082 } }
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
          { name: "Christian Gurdak", min: 21, pts: 21, reb: 4, ast: 1, stl: 2, blk: 3, to: 0, tpm: 2, fgm: 8, fga: 10, ftm: 3, fta: 3, composite: 12.61, zScores: { pts: 2.04, reb: 0.3, ast: -0.292, stl: 1.222, blk: 3.759, tpm: 0.935, fgImpact: 2.574, ftImpact: 1.249, to: 0.826 } },
          { name: "Lino Mark", min: 19, pts: 13, reb: 4, ast: 3, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.8, zScores: { pts: 0.841, reb: 0.3, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 0.559, ftImpact: 0, to: -0.082 } },
          { name: "Tariq Francis", min: 19, pts: 9, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.88, zScores: { pts: 0.241, reb: -0.422, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: -1.42, ftImpact: 0, to: -0.991 } },
          { name: "Jamichael Davis", min: 23, pts: 14, reb: 7, ast: 3, stl: 0, blk: 2, to: 1, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 6.18, zScores: { pts: 0.991, reb: 1.383, ast: 0.703, stl: -0.739, blk: 2.351, tpm: 0.143, fgImpact: 0.178, ftImpact: 1.249, to: -0.082 } },
          { name: "Darren Buchanan Jr.", min: 19, pts: 2, reb: 3, ast: 5, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.92, zScores: { pts: -0.808, reb: -0.061, ast: 1.698, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: -0.082 } },
          { name: "Martin Tonejc", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Mervedi Miteo", min: 13, pts: 7, reb: 2, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 0.44, zScores: { pts: -0.058, reb: -0.422, ast: -0.292, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.071, ftImpact: 0.261, to: -0.082 } },
          { name: "Gevonte Ware", min: 6, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.082 } },
          { name: "Diego Garavaglia", min: 13, pts: 5, reb: 5, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.75, zScores: { pts: -0.358, reb: 0.661, ast: 0.206, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Kaden Powers", min: 18, pts: 3, reb: 5, ast: 2, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 1, composite: -1.07, zScores: { pts: -0.658, reb: 0.661, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -1.109, ftImpact: -0.988, to: -0.082 } },
          { name: "Max Fradkin", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Darin Smith Jr.", min: 13, pts: 19, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 10, ftm: 1, fta: 1, composite: 5.58, zScores: { pts: 1.74, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 1.775, ftImpact: 0.416, to: 0.826 } },
          { name: "Imahri Wooten", min: 10, pts: 4, reb: 0, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 1, fta: 2, composite: -1.28, zScores: { pts: -0.508, reb: -1.144, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: -0.571, to: -0.082 } },
          { name: "Rasheed Jones", min: 18, pts: 5, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: 1.05, zScores: { pts: -0.358, reb: 0.661, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: -0.988, to: 0.826 } }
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
          { name: "Juan Fernandez", min: 20, pts: 17, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 11, ftm: 5, fta: 7, composite: 2.55, zScores: { pts: 1.44, reb: 0.661, ast: 0.206, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.595, ftImpact: 0.106, to: -0.991 } },
          { name: "Aleksas Bieliauskas", min: 21, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -2.27, zScores: { pts: -0.208, reb: 0.661, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.155, to: -0.991 } },
          { name: "Camden Heide", min: 21, pts: 13, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: -0.26, zScores: { pts: 0.841, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.941, ftImpact: 0, to: -0.991 } },
          { name: "Kory Mincy", min: 24, pts: 9, reb: 2, ast: 7, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: 4.53, zScores: { pts: 0.241, reb: -0.422, ast: 2.693, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0.677, to: -0.991 } },
          { name: "Marcus Johnson", min: 25, pts: 10, reb: 4, ast: 7, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 6, fta: 8, composite: 2.19, zScores: { pts: 0.391, reb: 0.3, ast: 2.693, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 0.522, to: 0.826 } },
          { name: "Hugo Lopez", min: 3, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -1.108, reb: -0.422, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Jakub Necas", min: 20, pts: 17, reb: 2, ast: 1, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 7, fga: 8, ftm: 1, fta: 1, composite: 3.9, zScores: { pts: 1.44, reb: -0.422, ast: -0.292, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 2.539, ftImpact: 0.416, to: -1.899 } },
          { name: "Hayden Assemian", min: 12, pts: 6, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.76, zScores: { pts: -0.208, reb: -0.422, ast: 0.206, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.252, ftImpact: 0, to: 0.826 } },
          { name: "Grant Polk", min: 18, pts: 6, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -1.32, zScores: { pts: -0.208, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.311, ftImpact: -0.571, to: 0.826 } },
          { name: "Shane Blakeney", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.45, zScores: { pts: -0.658, reb: -0.422, ast: -0.292, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: -0.346, ftImpact: 0, to: -0.082 } },
          { name: "Eli Sparkman", min: 5, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.21, zScores: { pts: -0.508, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: -0.571, to: 0.826 } },
          { name: "Davion Hannah", min: 21, pts: 8, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.82, zScores: { pts: 0.091, reb: 0.3, ast: 0.206, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.287, ftImpact: 0, to: 0.826 } }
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
          { name: "Mark Morano", min: 31, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Amarri Monroe", min: 37, pts: 15, reb: 9, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 15, ftm: 2, fta: 3, composite: 0.3, zScores: { pts: 1.141, reb: 2.105, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.932, ftImpact: -0.155, to: -0.991 } },
          { name: "Sadiq White Jr.", min: 24, pts: 2, reb: 7, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.06, zScores: { pts: -0.808, reb: 1.383, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -1.873, ftImpact: 0, to: -0.082 } },
          { name: "Luke Wilson", min: 37, pts: 16, reb: 8, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 8, fta: 11, composite: 6.26, zScores: { pts: 1.29, reb: 1.744, ast: -0.292, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 1.287, ftImpact: 0.367, to: -0.082 } },
          { name: "Ryan Moesch", min: 34, pts: 15, reb: 3, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 18, ftm: 1, fta: 2, composite: -0.58, zScores: { pts: 1.141, reb: -0.061, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: -2.077, ftImpact: -0.571, to: -1.899 } },
          { name: "Francis Folefac", min: 3, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.13, zScores: { pts: -0.958, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -0.571, to: 0.826 } },
          { name: "Abdramane Siby", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Aiden Tobiason", min: 12, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -7.26, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.491, ftImpact: 0, to: -1.899 } },
          { name: "Kiyan Anthony", min: 12, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.71, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: 0.826 } },
          { name: "Garwey Dual", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "FSU", name: "Florida State Seminoles", score: 67,
        players: [
          { name: "Cooper Schwieger", min: 27, pts: 2, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: 0.07, zScores: { pts: -0.808, reb: 0.661, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0.832, to: 0.826 } },
          { name: "Marcis Ponder", min: 18, pts: 6, reb: 6, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 0.34, zScores: { pts: -0.208, reb: 1.022, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 1.252, ftImpact: 0, to: -1.899 } },
          { name: "Elisee Assui", min: 25, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.108, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: -0.991 } },
          { name: "Kam Taylor", min: 35, pts: 30, reb: 7, ast: 3, stl: 2, blk: 2, to: 3, tpm: 3, fgm: 10, fga: 15, ftm: 7, fta: 10, composite: 11.09, zScores: { pts: 3.389, reb: 1.383, ast: 0.703, stl: 1.222, blk: 2.351, tpm: 1.726, fgImpact: 2.263, ftImpact: -0.049, to: -1.899 } },
          { name: "Anthony Robinson II", min: 33, pts: 15, reb: 4, ast: 6, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 14, ftm: 6, fta: 8, composite: -0.95, zScores: { pts: 1.141, reb: 0.3, ast: 2.196, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -2.148, ftImpact: 0.522, to: -1.899 } },
          { name: "Alex Steen", min: 31, pts: 6, reb: 3, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -1.22, zScores: { pts: -0.208, reb: -0.061, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.155, to: -0.991 } },
          { name: "Martay Barnes", min: 10, pts: 2, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.808, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Brandon Bass Jr.", min: 21, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.95, zScores: { pts: -0.208, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -0.311, ftImpact: 0, to: -0.082 } }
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
          { name: "N'famara Dabo", min: 19, pts: 7, reb: 7, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 6, composite: -0.65, zScores: { pts: -0.058, reb: 1.383, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.071, ftImpact: -1.714, to: -0.082 } },
          { name: "Timmy Bollin", min: 32, pts: 6, reb: 5, ast: 2, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -1.49, zScores: { pts: -0.208, reb: 0.661, ast: 0.206, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: -1.975, to: -0.991 } },
          { name: "Adrian Uchidiuno", min: 28, pts: 9, reb: 4, ast: 1, stl: 4, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 0, fta: 1, composite: 0.78, zScores: { pts: 0.241, reb: 0.3, ast: -0.292, stl: 3.184, blk: 0.943, tpm: 0.143, fgImpact: -1.766, ftImpact: -0.988, to: -0.991 } },
          { name: "Luke Paragon", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 3, composite: -2.71, zScores: { pts: -0.358, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.109, ftImpact: -0.155, to: 0.826 } },
          { name: "Jeremiah Jenkins", min: 31, pts: 7, reb: 8, ast: 8, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 9, ftm: 1, fta: 1, composite: 3.3, zScores: { pts: -0.058, reb: 1.744, ast: 3.191, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.038, ftImpact: 0.416, to: -0.082 } },
          { name: "Wyatt DeGraaf", min: 16, pts: 3, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -1.44, zScores: { pts: -0.658, reb: -0.061, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: -0.728, ftImpact: -0.571, to: 0.826 } },
          { name: "Rykan Woo", min: 11, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: 0.091, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: -0.082 } },
          { name: "Brady Loughlin", min: 15, pts: 6, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.17, zScores: { pts: -0.208, reb: -0.422, ast: -0.789, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Isaiah Langham", min: 13, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -2.97, zScores: { pts: -0.208, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: -0.571, to: -0.082 } },
          { name: "Ray Cuevas", min: 11, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -5.31, zScores: { pts: -0.658, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: -0.571, to: -0.991 } },
          { name: "Jerrell Barron Jr.", min: 6, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.13, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Malcolm Wrisby-Jefferson", min: 3, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } }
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
          { name: "Connor Igoe", min: 34, pts: 17, reb: 13, ast: 6, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 7, fga: 17, ftm: 1, fta: 5, composite: 3.88, zScores: { pts: 1.44, reb: 3.549, ast: 2.196, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: -0.896, ftImpact: -3.535, to: -0.991 } },
          { name: "Mason Ritter", min: 33, pts: 8, reb: 10, ast: 1, stl: 0, blk: 5, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 9.07, zScores: { pts: 0.091, reb: 2.466, ast: -0.292, stl: -0.739, blk: 6.575, tpm: -0.648, fgImpact: 0.87, ftImpact: 0.832, to: -0.082 } },
          { name: "Josh Pratt", min: 28, pts: 16, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 15, ftm: 0, fta: 2, composite: -3.15, zScores: { pts: 1.29, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -0.133, ftImpact: -1.975, to: -0.991 } },
          { name: "Gerard O'Keefe", min: 30, pts: 15, reb: 5, ast: 3, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 14, ftm: 1, fta: 2, composite: 2.72, zScores: { pts: 1.141, reb: 0.661, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: -1.349, ftImpact: -0.571, to: 0.826 } },
          { name: "Josiah Cunningham", min: 22, pts: 11, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: -0.14, zScores: { pts: 0.541, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.905, ftImpact: -0.571, to: 0.826 } },
          { name: "Douglas Langford", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -1.108, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Nigel Clarkson", min: 5, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.33, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Trae Nunn", min: 14, pts: 8, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 2.1, zScores: { pts: 0.091, reb: -0.061, ast: -0.789, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 1.252, ftImpact: 0, to: -0.082 } },
          { name: "Michael Madueme", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Hampton Sanders", min: 24, pts: 5, reb: 2, ast: 5, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.83, zScores: { pts: -0.358, reb: -0.422, ast: 1.698, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: 0, to: -0.991 } }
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
          { name: "Tomislav Buljan", min: 18, pts: 1, reb: 3, ast: 2, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -0.33, zScores: { pts: -0.958, reb: -0.061, ast: 0.206, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.382, ftImpact: -0.571, to: -0.082 } },
          { name: "Baba Oladotun", min: 33, pts: 20, reb: 6, ast: 5, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 9, fga: 16, ftm: 2, fta: 4, composite: 6.41, zScores: { pts: 1.89, reb: 1.022, ast: 1.698, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 1.083, ftImpact: -1.143, to: -0.082 } },
          { name: "Pharrel Payne", min: 34, pts: 19, reb: 11, ast: 0, stl: 0, blk: 1, to: 4, tpm: 0, fgm: 6, fga: 13, ftm: 7, fta: 10, composite: 0.31, zScores: { pts: 1.74, reb: 2.827, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.169, ftImpact: -0.049, to: -2.807 } },
          { name: "Mike McNair Jr.", min: 26, pts: 9, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.56, zScores: { pts: 0.241, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.107, ftImpact: 0, to: -0.082 } },
          { name: "DJ Wagner", min: 33, pts: 14, reb: 2, ast: 3, stl: 5, blk: 0, to: 3, tpm: 4, fgm: 5, fga: 7, ftm: 0, fta: 4, composite: 2.96, zScores: { pts: 0.991, reb: -0.422, ast: 0.703, stl: 4.165, blk: -0.465, tpm: 2.517, fgImpact: 1.323, ftImpact: -3.951, to: -1.899 } },
          { name: "Austin Brown", min: 2, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.25, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Robert Jennings II", min: 18, pts: 5, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 2, zScores: { pts: -0.358, reb: 1.022, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.834, ftImpact: 0.416, to: 0.826 } },
          { name: "Guillermo Del Pino", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -4.2, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -0.988, to: 0.826 } },
          { name: "Bishop Boswell", min: 28, pts: 2, reb: 3, ast: 4, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -4.11, zScores: { pts: -0.808, reb: -0.061, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0.832, to: -1.899 } }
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
          { name: "Kwame Evans Jr.", min: 32, pts: 7, reb: 12, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 2.87, zScores: { pts: -0.058, reb: 3.188, ast: 0.206, stl: 0.241, blk: 0.943, tpm: 0.143, fgImpact: 0.107, ftImpact: 0, to: -1.899 } },
          { name: "Luigi Suigo", min: 24, pts: 16, reb: 9, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 2, composite: 2.03, zScores: { pts: 1.29, reb: 2.105, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.775, ftImpact: 0.832, to: -2.807 } },
          { name: "Tyler Perkins", min: 36, pts: 34, reb: 9, ast: 3, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 10, fga: 15, ftm: 11, fta: 14, composite: 12.1, zScores: { pts: 3.988, reb: 2.105, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 2.263, ftImpact: 1.616, to: -0.082 } },
          { name: "Jake Fiegen", min: 38, pts: 6, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.208, reb: -0.422, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.837, ftImpact: 0, to: -0.082 } },
          { name: "Elijah Crawford", min: 34, pts: 6, reb: 2, ast: 6, stl: 2, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: -0.208, reb: -0.422, ast: 2.196, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.657, ftImpact: 0, to: -1.899 } },
          { name: "Nico Onyekwere", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Adam Oumiddoch", min: 20, pts: 9, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -0.01, zScores: { pts: 0.241, reb: 0.3, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: -0.275, ftImpact: -1.975, to: -0.991 } },
          { name: "Carter Fisk", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Wade Chiddick", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Darryl Simmons II", min: 11, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -6, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0, to: -0.082 } }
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
          { name: "Tyler Harris", min: 24, pts: 9, reb: 5, ast: 0, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 2, fga: 9, ftm: 4, fta: 7, composite: 0.97, zScores: { pts: 0.241, reb: 0.661, ast: -0.789, stl: -0.739, blk: 3.759, tpm: 0.143, fgImpact: -1.837, ftImpact: -1.298, to: 0.826 } },
          { name: "MJ Thomas", min: 7, pts: 1, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.07, zScores: { pts: -0.958, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -0.571, to: 0.826 } },
          { name: "Cam Miles", min: 22, pts: 15, reb: 2, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 6.04, zScores: { pts: 1.141, reb: -0.422, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 0.142, ftImpact: 1.665, to: 0.826 } },
          { name: "Terrance Ford Jr.", min: 25, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.658, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: 0, to: -0.082 } },
          { name: "AJ Storr", min: 23, pts: 16, reb: 3, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 6, fta: 6, composite: 5.74, zScores: { pts: 1.29, reb: -0.061, ast: -0.292, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.941, ftImpact: 2.497, to: 0.826 } },
          { name: "Moustapha Loum", min: 13, pts: 3, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -1.74, zScores: { pts: -0.658, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.416, to: 0.826 } },
          { name: "Jackson Kiss", min: 28, pts: 13, reb: 7, ast: 4, stl: 1, blk: 3, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 7.37, zScores: { pts: 0.841, reb: 1.383, ast: 1.201, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 1.323, ftImpact: 0.261, to: -0.991 } },
          { name: "Jalen Cunningham", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.17, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Issac Williamson", min: 18, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.33, zScores: { pts: -0.508, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.109, ftImpact: -0.571, to: -0.991 } },
          { name: "Kota Suttle Jr.", min: 14, pts: 2, reb: 1, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.04, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Sebastian Mack", min: 21, pts: 19, reb: 3, ast: 4, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 13, ftm: 2, fta: 3, composite: 4.9, zScores: { pts: 1.74, reb: -0.061, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 1.429, ftImpact: -0.155, to: 0.826 } }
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
          { name: "Isaiah Johnson-Arigu", min: 29, pts: 21, reb: 8, ast: 0, stl: 1, blk: 1, to: 3, tpm: 3, fgm: 8, fga: 13, ftm: 2, fta: 2, composite: 6.27, zScores: { pts: 2.04, reb: 1.744, ast: -0.789, stl: 0.241, blk: 0.943, tpm: 1.726, fgImpact: 1.429, ftImpact: 0.832, to: -1.899 } },
          { name: "Ian Smikle", min: 11, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -6.8, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: -1.975, to: -0.991 } },
          { name: "Carson Vis", min: 29, pts: 8, reb: 3, ast: 5, stl: 4, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.74, zScores: { pts: 0.091, reb: -0.061, ast: 1.698, stl: 3.184, blk: -0.465, tpm: 0.935, fgImpact: -0.657, ftImpact: 0, to: -0.991 } },
          { name: "Greyson Uelmen", min: 27, pts: 17, reb: 2, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 5, fta: 7, composite: 1.23, zScores: { pts: 1.44, reb: -0.422, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.178, ftImpact: 0.106, to: -0.991 } },
          { name: "Tate McCubbin", min: 30, pts: 13, reb: 1, ast: 3, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 4, fga: 9, ftm: 2, fta: 4, composite: 4.17, zScores: { pts: 0.841, reb: -0.783, ast: 0.703, stl: 2.203, blk: 0.943, tpm: 1.726, fgImpact: -0.24, ftImpact: -1.143, to: -0.082 } },
          { name: "Will Gerdes", min: 9, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Jules Isebaert", min: 22, pts: 0, reb: 3, ast: 6, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -1.108, reb: -0.061, ast: 2.196, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Kyle Pock", min: 19, pts: 5, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.35, zScores: { pts: -0.358, reb: 1.383, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: -0.988, to: -0.991 } },
          { name: "Jalen Wilson", min: 11, pts: 3, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.29, zScores: { pts: -0.658, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Geon Hutchins", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.21, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: 0.826 } },
          { name: "Redek Born", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: 58,
        players: [
          { name: "Eoin Dillon", min: 36, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.208, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.456, ftImpact: 0, to: -0.991 } },
          { name: "Vincent Neugebauer", min: 22, pts: 14, reb: 10, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 6, ftm: 8, fta: 8, composite: 3.76, zScores: { pts: 0.991, reb: 2.466, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.107, ftImpact: 3.33, to: -1.899 } },
          { name: "Jack Smiley", min: 33, pts: 13, reb: 5, ast: 4, stl: 1, blk: 0, to: 5, tpm: 3, fgm: 5, fga: 14, ftm: 0, fta: 1, composite: -1.85, zScores: { pts: 0.841, reb: 0.661, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: -1.349, ftImpact: -0.988, to: -3.716 } },
          { name: "Jabez Jenkins", min: 23, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -5.32, zScores: { pts: -0.808, reb: 0.3, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0.832, to: -3.716 } },
          { name: "Isaiah West", min: 30, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 9, ftm: 1, fta: 2, composite: 1.09, zScores: { pts: 0.691, reb: 0.3, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.559, ftImpact: -0.571, to: -0.991 } },
          { name: "Kayden Fish", min: 17, pts: 6, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.58, zScores: { pts: -0.208, reb: -0.061, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.834, ftImpact: 0.832, to: -0.082 } },
          { name: "Ethan Sage", min: 12, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Matthew Zobrist", min: 15, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Aleksa Ristic", min: 12, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.658, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.728, ftImpact: 0, to: -0.082 } }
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
          { name: "Gabe Oldham", min: 18, pts: 2, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: -1.37, zScores: { pts: -0.808, reb: 0.3, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.382, ftImpact: 0.832, to: -0.082 } },
          { name: "Jon Carroll", min: 34, pts: 18, reb: 10, ast: 3, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 7, fga: 17, ftm: 4, fta: 7, composite: -1.11, zScores: { pts: 1.59, reb: 2.466, ast: 0.703, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.896, ftImpact: -1.298, to: -2.807 } },
          { name: "Dre Kindell", min: 35, pts: 15, reb: 3, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 14, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: 1.141, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.55, ftImpact: 0.832, to: -1.899 } },
          { name: "Owen Larson", min: 33, pts: 15, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 0.3, zScores: { pts: 1.141, reb: 0.661, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: -0.586, ftImpact: -0.155, to: -0.991 } },
          { name: "Eli Shetlar", min: 21, pts: 3, reb: 6, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.08, zScores: { pts: -0.658, reb: 1.022, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.491, ftImpact: 0, to: -0.082 } },
          { name: "Justin Burns", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Bryson Bahl", min: 22, pts: 9, reb: 5, ast: 3, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 4.09, zScores: { pts: 0.241, reb: 0.661, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 0.107, ftImpact: -0.571, to: 0.826 } },
          { name: "Andrew Alia", min: 26, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 2, composite: -1.78, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0.832, to: 0.826 } }
        ]
      },
      home: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: 74,
        players: [
          { name: "Alessio Calamita", min: 18, pts: 4, reb: 5, ast: 3, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -0.21, zScores: { pts: -0.508, reb: 0.661, ast: 0.703, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.988, to: -0.082 } },
          { name: "Jackson Cooper", min: 23, pts: 8, reb: 4, ast: 0, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: 0.091, reb: 0.3, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: -1.899 } },
          { name: "Duce Paschal", min: 6, pts: 3, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.44, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0.416, to: 0.826 } },
          { name: "Maguire Mitchell", min: 34, pts: 20, reb: 6, ast: 1, stl: 2, blk: 1, to: 2, tpm: 3, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 7.43, zScores: { pts: 1.89, reb: 1.022, ast: -0.292, stl: 1.222, blk: 0.943, tpm: 1.726, fgImpact: -0.169, ftImpact: 2.081, to: -0.991 } },
          { name: "Meechie White", min: 26, pts: 18, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 8, fta: 8, composite: 7.18, zScores: { pts: 1.59, reb: 0.3, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.142, ftImpact: 3.33, to: -0.082 } },
          { name: "Kade Speckman", min: 13, pts: 0, reb: 0, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Ian Thomas", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "EJ McQuillan", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Karmani Gregory", min: 37, pts: 9, reb: 4, ast: 7, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 5.14, zScores: { pts: 0.241, reb: 0.3, ast: 2.693, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -0.657, ftImpact: 0.832, to: 0.826 } },
          { name: "Chance Puryear", min: 32, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.25, zScores: { pts: 0.691, reb: -0.061, ast: -0.789, stl: -0.739, blk: 0.943, tpm: 0.935, fgImpact: 0.524, ftImpact: 0.832, to: -0.082 } }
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
          { name: "Elijah Williams", min: 23, pts: 20, reb: 4, ast: 0, stl: 0, blk: 1, to: 2, tpm: 4, fgm: 8, fga: 14, ftm: 0, fta: 2, composite: 2.2, zScores: { pts: 1.89, reb: 0.3, ast: -0.789, stl: -0.739, blk: 0.943, tpm: 2.517, fgImpact: 1.047, ftImpact: -1.975, to: -0.991 } },
          { name: "Juslin Bodo Bodo", min: 16, pts: 8, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 1, composite: 1.53, zScores: { pts: 0.091, reb: 0.661, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 1.669, ftImpact: -0.988, to: -0.082 } },
          { name: "Brett Decker Jr.", min: 21, pts: 8, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.091, reb: 0.3, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.802, ftImpact: 0, to: -0.082 } },
          { name: "Dylan Mingo", min: 26, pts: 8, reb: 6, ast: 5, stl: 4, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 6.73, zScores: { pts: 0.091, reb: 1.022, ast: 1.698, stl: 3.184, blk: 0.943, tpm: -0.648, fgImpact: 0.524, ftImpact: 0, to: -0.082 } },
          { name: "Kayden Mingo", min: 23, pts: 17, reb: 8, ast: 7, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 11, ftm: 0, fta: 0, composite: 9.67, zScores: { pts: 1.44, reb: 1.744, ast: 2.693, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 1.394, ftImpact: 0, to: -0.082 } },
          { name: "Evan Chatman", min: 15, pts: 8, reb: 5, ast: 3, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 6, composite: 3.51, zScores: { pts: 0.091, reb: 0.661, ast: 0.703, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.31, to: 0.826 } },
          { name: "Maikcol Perez", min: 9, pts: 7, reb: 5, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: 0.18, zScores: { pts: -0.058, reb: 0.661, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.488, ftImpact: -0.571, to: 0.826 } },
          { name: "Isaac Celiscar", min: 18, pts: 6, reb: 4, ast: 5, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.11, zScores: { pts: -0.208, reb: 0.3, ast: 1.698, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.657, ftImpact: 0, to: 0.826 } },
          { name: "Tegra Makabu", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Mayo Soyoye", min: 5, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.808, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Caden Powell", min: 14, pts: 5, reb: 10, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 5.35, zScores: { pts: -0.358, reb: 2.466, ast: 0.206, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.834, ftImpact: 0.416, to: 0.826 } },
          { name: "Drew Perry", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Isaac Williams IV", min: 22, pts: 18, reb: 1, ast: 5, stl: 3, blk: 1, to: 1, tpm: 3, fgm: 7, fga: 15, ftm: 1, fta: 3, composite: 5.6, zScores: { pts: 1.59, reb: -0.783, ast: 1.698, stl: 2.203, blk: 0.943, tpm: 1.726, fgImpact: -0.133, ftImpact: -1.559, to: -0.082 } },
          { name: "Andre Iguodala II", min: 2, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.69, zScores: { pts: -0.358, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "James Goodis", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.98, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } }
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
          { name: "Kanon Catchings", min: 27, pts: 21, reb: 6, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 9, fga: 15, ftm: 0, fta: 0, composite: 8.04, zScores: { pts: 2.04, reb: 1.022, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 1.465, ftImpact: 0, to: 0.826 } },
          { name: "Kareem Stagg", min: 18, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.12, zScores: { pts: -0.658, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.728, ftImpact: 0, to: 0.826 } },
          { name: "James Scott", min: 17, pts: 7, reb: 5, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 3, fta: 4, composite: 2.51, zScores: { pts: -0.058, reb: 0.661, ast: -0.292, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 0.071, ftImpact: 0.261, to: -0.082 } },
          { name: "Marcus Millender", min: 26, pts: 9, reb: 2, ast: 4, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 3.82, zScores: { pts: 0.241, reb: -0.422, ast: 1.201, stl: 3.184, blk: -0.465, tpm: 1.726, fgImpact: -0.657, ftImpact: 0, to: -0.991 } },
          { name: "Blue Cain", min: 24, pts: 17, reb: 4, ast: 6, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 11, ftm: 5, fta: 6, composite: 3.83, zScores: { pts: 1.44, reb: 0.3, ast: 2.196, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.595, ftImpact: 1.094, to: -1.899 } },
          { name: "Hakeem Weems", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.83, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "David Ugonna Ike", min: 9, pts: 1, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.51, zScores: { pts: -0.958, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: -0.571, to: 0.826 } },
          { name: "Mading Kuany", min: 10, pts: 10, reb: 2, ast: 0, stl: 1, blk: 1, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: 1.54, zScores: { pts: 0.391, reb: -0.422, ast: -0.789, stl: 0.241, blk: 0.943, tpm: 1.726, fgImpact: 0.107, ftImpact: -0.571, to: -0.082 } },
          { name: "Andrew Osasuyi", min: 14, pts: 8, reb: 7, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 3.72, zScores: { pts: 0.091, reb: 1.383, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 1.669, ftImpact: 0, to: 0.826 } },
          { name: "Brady Dunlap", min: 13, pts: 9, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.38, zScores: { pts: 0.241, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: -0.275, ftImpact: 0, to: 0.826 } },
          { name: "Kemauri Millender", min: 2, pts: 3, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Donovan Williams Jr.", min: 13, pts: 2, reb: 3, ast: 3, stl: 2, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 0.54, zScores: { pts: -0.808, reb: -0.061, ast: 0.703, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Freddie Dilione V", min: 23, pts: 16, reb: 4, ast: 5, stl: 4, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 11.13, zScores: { pts: 1.29, reb: 0.3, ast: 1.698, stl: 3.184, blk: -0.465, tpm: 2.517, fgImpact: 0.941, ftImpact: 0.832, to: 0.826 } },
          { name: "Brandon Klatsky", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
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
          { name: "Robert Vaihola", min: 12, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 2.21, zScores: { pts: 0.091, reb: 0.3, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.669, ftImpact: 0, to: 0.826 } },
          { name: "Mookie Cook", min: 12, pts: 3, reb: 2, ast: 6, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 2.88, zScores: { pts: -0.658, reb: -0.422, ast: 2.196, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Joey Chammaa", min: 12, pts: 11, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 1, fta: 2, composite: 2.41, zScores: { pts: 0.541, reb: -0.422, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.704, ftImpact: -0.571, to: 0.826 } },
          { name: "JaVaughn Hannah", min: 14, pts: 7, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 1.2, zScores: { pts: -0.058, reb: -0.783, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.107, ftImpact: 0, to: 0.826 } },
          { name: "Mekhi Mason", min: 12, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: 0.841, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.559, ftImpact: 0, to: 0.826 } },
          { name: "KJ Martin Jr.", min: 15, pts: 0, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.45, zScores: { pts: -1.108, reb: 1.383, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -1.908, ftImpact: 0, to: -0.082 } },
          { name: "Zine Eddine Bedri", min: 15, pts: 11, reb: 11, ast: 4, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 5, fga: 10, ftm: 1, fta: 1, composite: 6.67, zScores: { pts: 0.541, reb: 2.827, ast: 1.201, stl: 2.203, blk: 0.943, tpm: -0.648, fgImpact: 0.178, ftImpact: 0.416, to: -0.991 } },
          { name: "Luke Howard", min: 9, pts: 13, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 4.51, zScores: { pts: 0.841, reb: 1.022, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 2.086, ftImpact: 0, to: 0.826 } },
          { name: "Moses Dau", min: 4, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.09, zScores: { pts: -0.808, reb: 0.661, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Oliver Kullamae", min: 16, pts: 3, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: -0.658, reb: -0.061, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: 0, to: -0.082 } },
          { name: "Brayden Barrett", min: 13, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -0.808, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Cade Krueger", min: 9, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.3, zScores: { pts: -0.808, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: 0.826 } },
          { name: "Rokiem Green", min: 16, pts: 4, reb: 3, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.17, zScores: { pts: -0.508, reb: -0.061, ast: 0.206, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -1.837, ftImpact: 0, to: -0.082 } },
          { name: "Pasha Goodarzi", min: 26, pts: 27, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 9, fgm: 9, fga: 18, ftm: 0, fta: 0, composite: 8.51, zScores: { pts: 2.939, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 6.475, fgImpact: 0.32, ftImpact: 0, to: 0.826 } },
          { name: "Maurice Odum", min: 15, pts: 2, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.59, zScores: { pts: -0.808, reb: 0.3, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: -0.082 } }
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
          { name: "Caleb Ourigou", min: 15, pts: 5, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.11, zScores: { pts: -0.358, reb: 0.661, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.571, to: -0.082 } },
          { name: "JJ Andrews", min: 26, pts: 8, reb: 6, ast: 1, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: 0.091, reb: 1.022, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: 0.832, to: -0.082 } },
          { name: "Davion Thompson", min: 23, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 4, fta: 4, composite: -3.04, zScores: { pts: -0.208, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.491, ftImpact: 1.665, to: -0.082 } },
          { name: "Jordan Smith Jr.", min: 31, pts: 17, reb: 6, ast: 6, stl: 2, blk: 1, to: 4, tpm: 2, fgm: 7, fga: 14, ftm: 1, fta: 2, composite: 4.63, zScores: { pts: 1.44, reb: 1.022, ast: 2.196, stl: 1.222, blk: 0.943, tpm: 0.935, fgImpact: 0.249, ftImpact: -0.571, to: -2.807 } },
          { name: "Billy Richmond III", min: 37, pts: 13, reb: 5, ast: 8, stl: 4, blk: 2, to: 4, tpm: 0, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 7.21, zScores: { pts: 0.841, reb: 0.661, ast: 3.191, stl: 3.184, blk: 2.351, tpm: -0.648, fgImpact: 0.178, ftImpact: 0.261, to: -2.807 } },
          { name: "Abdou Toure", min: 10, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 1, composite: -4.58, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: -0.988, to: 0.826 } },
          { name: "Miikka Muurinen", min: 10, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -0.358, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0, to: -0.082 } },
          { name: "Cooper Bowser", min: 25, pts: 18, reb: 7, ast: 4, stl: 2, blk: 2, to: 2, tpm: 0, fgm: 7, fga: 7, ftm: 4, fta: 4, composite: 10.69, zScores: { pts: 1.59, reb: 1.383, ast: 1.201, stl: 1.222, blk: 2.351, tpm: -0.648, fgImpact: 2.92, ftImpact: 1.665, to: -0.991 } },
          { name: "Maper Maker", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.66, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Jeremiah Wilkinson", min: 19, pts: 12, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: -2.23, zScores: { pts: 0.691, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.142, ftImpact: -1.143, to: -0.082 } }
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
          { name: "DJ Hudson", min: 17, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: -0.43, zScores: { pts: 0.391, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.704, ftImpact: 0, to: -0.082 } },
          { name: "Rashund Washington Jr.", min: 29, pts: 10, reb: 7, ast: 1, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -1.22, zScores: { pts: 0.391, reb: 1.383, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.142, ftImpact: 0.832, to: -2.807 } },
          { name: "Mekhi Lowery", min: 30, pts: 5, reb: 2, ast: 3, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 2, composite: 0.21, zScores: { pts: -0.358, reb: -0.422, ast: 0.703, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: -0.571, to: -0.082 } },
          { name: "Benny Gealer", min: 26, pts: 17, reb: 1, ast: 1, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 11, ftm: 7, fta: 7, composite: 5.85, zScores: { pts: 1.44, reb: -0.783, ast: -0.292, stl: 3.184, blk: -0.465, tpm: 0.935, fgImpact: -1.003, ftImpact: 2.914, to: -0.082 } },
          { name: "Gabe Cupps", min: 23, pts: 3, reb: 4, ast: 5, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -4.51, zScores: { pts: -0.658, reb: 0.3, ast: 1.698, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0.261, to: -3.716 } },
          { name: "Dikembe Shaw", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.86, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } },
          { name: "Nano Barrantes", min: 15, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -6.11, zScores: { pts: -0.358, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: -1.714, to: -0.991 } },
          { name: "Lucas Scroggins", min: 9, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.64, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.082 } },
          { name: "Jayce Nathaniel", min: 21, pts: 6, reb: 9, ast: 1, stl: 2, blk: 0, to: 6, tpm: 0, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: -2.77, zScores: { pts: -0.208, reb: 2.105, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 0.832, to: -4.624 } },
          { name: "Elijah Garrett", min: 8, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Ahmad Henderson II", min: 16, pts: 6, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 8, ftm: 1, fta: 2, composite: -4.38, zScores: { pts: -0.208, reb: -0.783, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.456, ftImpact: -0.571, to: -0.991 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 102,
        players: [
          { name: "Brigham Rogers", min: 21, pts: 6, reb: 6, ast: 2, stl: 1, blk: 4, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 3, composite: 1.79, zScores: { pts: -0.208, reb: 1.022, ast: 0.206, stl: 0.241, blk: 5.167, tpm: -0.648, fgImpact: 0.87, ftImpact: -2.963, to: -1.899 } },
          { name: "Talis Soulhac", min: 15, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 3, fta: 4, composite: -3.27, zScores: { pts: -0.658, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0.261, to: -0.082 } },
          { name: "Roman Domon", min: 30, pts: 32, reb: 4, ast: 5, stl: 3, blk: 0, to: 3, tpm: 3, fgm: 9, fga: 15, ftm: 11, fta: 12, composite: 12.31, zScores: { pts: 3.688, reb: 0.3, ast: 1.698, stl: 2.203, blk: -0.465, tpm: 1.726, fgImpact: 1.465, ftImpact: 3.591, to: -1.899 } },
          { name: "Brayden Shorter", min: 19, pts: 17, reb: 3, ast: 1, stl: 2, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 5.67, zScores: { pts: 1.44, reb: -0.061, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 2.517, fgImpact: 0.976, ftImpact: 0.416, to: -0.082 } },
          { name: "Lachlan Crate", min: 11, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: -3.04, zScores: { pts: -0.208, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: -1.143, to: -0.082 } },
          { name: "Jonas Boulefaa", min: 19, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -0.208, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.071, ftImpact: 0, to: -0.991 } },
          { name: "Pavle Nikolic", min: 22, pts: 12, reb: 4, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 2, fta: 2, composite: 2.69, zScores: { pts: 0.691, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.704, ftImpact: 0.832, to: 0.826 } },
          { name: "Mark Padjen", min: 5, pts: 0, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.5, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Mathis Courbon", min: 8, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Ben Shtolzberg", min: 12, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.358, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "Kaden Magwood", min: 14, pts: 10, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: 0.37, zScores: { pts: 0.391, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -0.275, ftImpact: 0.832, to: -0.082 } },
          { name: "Christian Jones", min: 22, pts: 2, reb: 1, ast: 11, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 4.21, zScores: { pts: -0.808, reb: -0.783, ast: 4.683, stl: 3.184, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.991 } },
          { name: "Navon Shabazz", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } }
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
          { name: "Noah Cleveland", min: 29, pts: 16, reb: 12, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 8.73, zScores: { pts: 1.29, reb: 3.188, ast: 1.698, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.775, ftImpact: -0.155, to: 0.826 } },
          { name: "Chase Walker", min: 18, pts: 17, reb: 4, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 6, fga: 9, ftm: 5, fta: 6, composite: -0.76, zScores: { pts: 1.44, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 1.358, ftImpact: 1.094, to: -2.807 } },
          { name: "Mason Klabo", min: 34, pts: 7, reb: 6, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 2, composite: 2.63, zScores: { pts: -0.058, reb: 1.022, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: 0.832, to: -0.082 } },
          { name: "Johnny Kinziger", min: 26, pts: 8, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: 1.23, zScores: { pts: 0.091, reb: -0.061, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.038, ftImpact: 0, to: 0.826 } },
          { name: "Malik Messina-Moore", min: 32, pts: 21, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 9, fga: 15, ftm: 2, fta: 2, composite: 7.2, zScores: { pts: 2.04, reb: -0.061, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 1.465, ftImpact: 0.832, to: 0.826 } },
          { name: "Nick Allen", min: 16, pts: 10, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 5.17, zScores: { pts: 0.391, reb: 0.661, ast: 0.206, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 1.287, ftImpact: 0.832, to: 0.826 } },
          { name: "Louie Semona III", min: 13, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -3.45, zScores: { pts: -0.958, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.571, to: 0.826 } },
          { name: "Zaxton King", min: 17, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -4.87, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0, to: 0.826 } },
          { name: "Deng Garang", min: 15, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -0.808, reb: 0.3, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "Evans", name: "Evansville Purple Aces", score: 59,
        players: [
          { name: "Gustav Winther", min: 16, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -4.04, zScores: { pts: -0.808, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: -0.988, to: 0.826 } },
          { name: "AJ Casey", min: 28, pts: 8, reb: 8, ast: 2, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 3, fta: 6, composite: -0.46, zScores: { pts: 0.091, reb: 1.744, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: -1.714, to: -0.991 } },
          { name: "Bryce Quinet", min: 33, pts: 2, reb: 3, ast: 6, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 10, ftm: 2, fta: 2, composite: -4, zScores: { pts: -0.808, reb: -0.061, ast: 2.196, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -3.817, ftImpact: 0.832, to: -1.899 } },
          { name: "Max Langenfeld", min: 26, pts: 14, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 1, composite: 1.38, zScores: { pts: 0.991, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.178, ftImpact: -0.988, to: 0.826 } },
          { name: "Makuei Riek", min: 26, pts: 13, reb: 2, ast: 2, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 3, fta: 6, composite: 1.02, zScores: { pts: 0.841, reb: -0.422, ast: 0.206, stl: -0.739, blk: 0.943, tpm: 0.935, fgImpact: 0.142, ftImpact: -1.714, to: 0.826 } },
          { name: "Yannick Pinas", min: 3, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -1.108, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "James Dyson-Merwe", min: 11, pts: 2, reb: 5, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 2, composite: -6.25, zScores: { pts: -0.808, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: -1.975, to: -1.899 } },
          { name: "Caden Symons", min: 24, pts: 16, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 1, fta: 3, composite: -0.43, zScores: { pts: 1.29, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.976, ftImpact: -1.559, to: -0.082 } },
          { name: "Junior Kemm", min: 20, pts: 0, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.77, zScores: { pts: -1.108, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: 0.826 } },
          { name: "Luke Ellspermann", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Aaron Gutman", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -3, zScores: { pts: -0.808, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0.832, to: 0.826 } }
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
          { name: "Okku Federiko", min: 22, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: -0.208, reb: 0.3, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 1.252, ftImpact: 0, to: 0.826 } },
          { name: "Jack Karasinski", min: 27, pts: 15, reb: 3, ast: 2, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 3.83, zScores: { pts: 1.141, reb: -0.061, ast: 0.206, stl: 0.241, blk: 0.943, tpm: 1.726, fgImpact: -0.204, ftImpact: 0.832, to: -0.991 } },
          { name: "Jake West", min: 31, pts: 8, reb: 1, ast: 9, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.51, zScores: { pts: 0.091, reb: -0.783, ast: 3.688, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.87, ftImpact: 0, to: -0.082 } },
          { name: "Jayden Hodge", min: 20, pts: 9, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.92, zScores: { pts: 0.241, reb: 0.661, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: -0.571, to: -0.082 } },
          { name: "LA Pratt", min: 26, pts: 11, reb: 1, ast: 2, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 3.04, zScores: { pts: 0.541, reb: -0.783, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.142, ftImpact: 0.416, to: 0.826 } },
          { name: "Elijah Eschmeyer", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Yohan Traore", min: 18, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -5.61, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: -1.975, to: 0.826 } },
          { name: "Colin Smith", min: 6, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -1.51, zScores: { pts: -0.208, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0.416, to: 0.826 } },
          { name: "Symon Ghai", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Aleksej Kostic", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Phoenix Gill", min: 21, pts: 2, reb: 2, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -2.93, zScores: { pts: -0.808, reb: -0.422, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.873, ftImpact: 0, to: 0.826 } },
          { name: "Dylan Williams", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Angelo Ciaravino", min: 27, pts: 24, reb: 7, ast: 4, stl: 1, blk: 1, to: 0, tpm: 3, fgm: 10, fga: 12, ftm: 1, fta: 2, composite: 11.65, zScores: { pts: 2.489, reb: 1.383, ast: 1.201, stl: 0.241, blk: 0.943, tpm: 1.726, fgImpact: 3.408, ftImpact: -0.571, to: 0.826 } }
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
          { name: "Xavier Edmonds", min: 26, pts: 12, reb: 8, ast: 4, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 3, composite: 5.38, zScores: { pts: 0.691, reb: 1.744, ast: 1.201, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 0.941, ftImpact: -0.155, to: -0.991 } },
          { name: "Robbie Avila", min: 24, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 0.23, zScores: { pts: 0.691, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.941, ftImpact: 0.832, to: 0.826 } },
          { name: "Tanner Toolson", min: 33, pts: 14, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 2, composite: 5.28, zScores: { pts: 0.991, reb: -0.061, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 1.323, ftImpact: -0.571, to: -0.082 } },
          { name: "Brock Harding", min: 35, pts: 13, reb: 3, ast: 11, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 2, fta: 2, composite: 9.3, zScores: { pts: 0.841, reb: -0.061, ast: 4.683, stl: 2.203, blk: 0.943, tpm: 0.143, fgImpact: -0.204, ftImpact: 0.832, to: -0.082 } },
          { name: "Micah Robinson", min: 33, pts: 12, reb: 7, ast: 2, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 4, fga: 8, ftm: 4, fta: 6, composite: -1.57, zScores: { pts: 0.691, reb: 1.383, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.142, ftImpact: -0.31, to: -2.807 } },
          { name: "Ryan Hunt", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "DJ Thomas", min: 22, pts: 9, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.56, zScores: { pts: 0.241, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.905, ftImpact: 0, to: 0.826 } },
          { name: "Luke Bamgboye", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -1.35, zScores: { pts: -0.508, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 1.665, to: 0.826 } },
          { name: "Trent Lincoln", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Gavin Sykes", min: 14, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 0, fta: 0, composite: -4.06, zScores: { pts: -0.808, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.873, ftImpact: 0, to: 0.826 } }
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
          { name: "Elijah Mahi", min: 14, pts: 8, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.67, zScores: { pts: 0.091, reb: -0.783, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.107, ftImpact: 0, to: 0.826 } },
          { name: "Chris Tadjo", min: 9, pts: 7, reb: 5, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 1.43, zScores: { pts: -0.058, reb: 0.661, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 1.252, ftImpact: -0.571, to: 0.826 } },
          { name: "Brad Longcor III", min: 14, pts: 6, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -0.62, zScores: { pts: -0.208, reb: 0.3, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.311, ftImpact: 0.832, to: -0.082 } },
          { name: "Jake Ensminger", min: 17, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 3, composite: -0.93, zScores: { pts: 0.091, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.488, ftImpact: -0.155, to: -0.991 } },
          { name: "Fedor Zugic", min: 14, pts: 13, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 2.33, zScores: { pts: 0.841, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.524, ftImpact: 0.832, to: 0.826 } },
          { name: "Noah Badibanga", min: 13, pts: 9, reb: 4, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 3, fta: 6, composite: 1.27, zScores: { pts: 0.241, reb: 0.3, ast: 0.206, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.87, ftImpact: -1.714, to: 0.826 } },
          { name: "Francis Chukwudebelu", min: 22, pts: 9, reb: 7, ast: 0, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 6.67, zScores: { pts: 0.241, reb: 1.383, ast: -0.789, stl: 1.222, blk: 2.351, tpm: 0.143, fgImpact: 1.287, ftImpact: 0, to: 0.826 } },
          { name: "Brayde Kuykendall", min: 13, pts: 17, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 5, fta: 8, composite: 1.27, zScores: { pts: 1.44, reb: -0.422, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.976, ftImpact: -0.882, to: 0.826 } },
          { name: "Eli Jolin", min: 13, pts: 12, reb: 4, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 5.15, zScores: { pts: 0.691, reb: 0.3, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.941, ftImpact: 0, to: 0.826 } },
          { name: "Sash Gavalyugov", min: 13, pts: 14, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 3.72, zScores: { pts: 0.991, reb: -0.422, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 1.323, ftImpact: 0.832, to: -1.899 } },
          { name: "KJ Cochran", min: 16, pts: 15, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 5.07, zScores: { pts: 1.141, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.905, ftImpact: 1.665, to: 0.826 } },
          { name: "Thierry Darlan", min: 21, pts: 10, reb: 8, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 3, ftm: 1, fta: 1, composite: 6.84, zScores: { pts: 0.391, reb: 1.744, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 1.252, ftImpact: 0.416, to: 0.826 } },
          { name: "David Castillo", min: 21, pts: 11, reb: 4, ast: 4, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 10, ftm: 4, fta: 4, composite: 4.01, zScores: { pts: 0.541, reb: 0.3, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -1.42, ftImpact: 1.665, to: 0.826 } }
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
          { name: "Ashton Smith", min: 18, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.57, zScores: { pts: -0.508, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "JJ Kelly", min: 33, pts: 14, reb: 2, ast: 1, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 14, ftm: 1, fta: 7, composite: -3.08, zScores: { pts: 0.991, reb: -0.422, ast: -0.292, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: -0.55, ftImpact: -5.51, to: 0.826 } },
          { name: "KJ Tenner", min: 31, pts: 15, reb: 3, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 17, ftm: 1, fta: 2, composite: -0.75, zScores: { pts: 1.141, reb: -0.061, ast: 1.698, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -1.695, ftImpact: -0.571, to: -0.991 } },
          { name: "Shey Eberwein", min: 21, pts: 2, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -0.808, reb: -0.783, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: 0, to: -0.082 } },
          { name: "Isaiah Watts", min: 31, pts: 11, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 14, ftm: 1, fta: 1, composite: -0.5, zScores: { pts: 0.541, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -2.148, ftImpact: 0.416, to: 0.826 } },
          { name: "Jayson Peterson", min: 15, pts: 2, reb: 4, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -0.08, zScores: { pts: -0.808, reb: 0.3, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.988, to: 0.826 } },
          { name: "Mike Broxton Jr.", min: 7, pts: 0, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.18, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Josiah LeGree", min: 20, pts: 0, reb: 1, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 7, ftm: 0, fta: 0, composite: -5.79, zScores: { pts: -1.108, reb: -0.783, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -2.672, ftImpact: 0, to: -0.082 } },
          { name: "Isaiah Coleman", min: 15, pts: 4, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -2.02, zScores: { pts: -0.508, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0.832, to: 0.826 } },
          { name: "Demari Williams", min: 9, pts: 4, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -3.21, zScores: { pts: -0.508, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.988, to: -0.082 } }
        ]
      },
      home: {
        abbr: "Minn", name: "Minnesota Golden Gophers", score: 91,
        players: [
          { name: "Jaylen Crocker-Johnson", min: 24, pts: 16, reb: 9, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 4.43, zScores: { pts: 1.29, reb: 2.105, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.595, ftImpact: 0, to: -0.082 } },
          { name: "Malick Kordel", min: 21, pts: 21, reb: 6, ast: 6, stl: 0, blk: 3, to: 2, tpm: 0, fgm: 9, fga: 10, ftm: 3, fta: 4, composite: 10.27, zScores: { pts: 2.04, reb: 1.022, ast: 2.196, stl: -0.739, blk: 3.759, tpm: -0.648, fgImpact: 3.373, ftImpact: 0.261, to: -0.991 } },
          { name: "Isaac Asuma", min: 32, pts: 23, reb: 2, ast: 5, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 11, fga: 13, ftm: 0, fta: 0, composite: 11.98, zScores: { pts: 2.34, reb: -0.422, ast: 1.698, stl: 1.222, blk: 2.351, tpm: 0.143, fgImpact: 3.826, ftImpact: 0, to: 0.826 } },
          { name: "Cade Tyson", min: 27, pts: 12, reb: 6, ast: 4, stl: 0, blk: 2, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 7.26, zScores: { pts: 0.691, reb: 1.022, ast: 1.201, stl: -0.739, blk: 2.351, tpm: 0.935, fgImpact: 0.142, ftImpact: 0.832, to: 0.826 } },
          { name: "Kyan Evans", min: 25, pts: 7, reb: 1, ast: 7, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 3, fta: 4, composite: -2.33, zScores: { pts: -0.058, reb: -0.783, ast: 2.693, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 0.261, to: -1.899 } },
          { name: "Nolen Anderson", min: 8, pts: 2, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.99, zScores: { pts: -0.808, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0.832, to: 0.826 } },
          { name: "Bobby Durkin", min: 18, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.93, zScores: { pts: -0.508, reb: -0.061, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0.832, to: -0.082 } },
          { name: "Chadrack Mpoyi", min: 10, pts: 0, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -1.108, reb: 0.661, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } },
          { name: "Nolan Groves", min: 12, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.28, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.082 } },
          { name: "Cedric Tomes", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Kai Shinholster", min: 18, pts: 4, reb: 4, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 1.7, zScores: { pts: -0.508, reb: 0.3, ast: -0.789, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: -0.082 } },
          { name: "Winters Grady", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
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
          { name: "Amarion Dickerson", min: 30, pts: 15, reb: 7, ast: 3, stl: 1, blk: 1, to: 2, tpm: 4, fgm: 4, fga: 8, ftm: 3, fta: 4, composite: 6.34, zScores: { pts: 1.141, reb: 1.383, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 2.517, fgImpact: 0.142, ftImpact: 0.261, to: -0.991 } },
          { name: "Blake Barkley", min: 16, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 3, fta: 4, composite: -2.92, zScores: { pts: -0.658, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0.261, to: 0.826 } },
          { name: "Efe Demirel", min: 21, pts: 16, reb: 4, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 6, fta: 7, composite: 9.07, zScores: { pts: 1.29, reb: 0.3, ast: -0.292, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 2.086, ftImpact: 1.51, to: 0.826 } },
          { name: "Jaden Henley", min: 24, pts: 15, reb: 7, ast: 4, stl: 5, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 11, ftm: 3, fta: 4, composite: 9.24, zScores: { pts: 1.141, reb: 1.383, ast: 1.201, stl: 4.165, blk: -0.465, tpm: 0.935, fgImpact: -0.204, ftImpact: 0.261, to: 0.826 } },
          { name: "Tre Holloman", min: 28, pts: 16, reb: 1, ast: 7, stl: 3, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 10.79, zScores: { pts: 1.29, reb: -0.783, ast: 2.693, stl: 2.203, blk: 2.351, tpm: 2.517, fgImpact: 0.595, ftImpact: 0, to: -0.082 } },
          { name: "Tyler Behrend", min: 20, pts: 9, reb: 7, ast: 1, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.43, zScores: { pts: 0.241, reb: 1.383, ast: -0.292, stl: 0.241, blk: 0.943, tpm: 0.143, fgImpact: -0.24, ftImpact: 0, to: -0.991 } },
          { name: "Ezra Ausar", min: 19, pts: 18, reb: 7, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 7, ftm: 6, fta: 12, composite: 1.47, zScores: { pts: 1.59, reb: 1.383, ast: -0.292, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 2.121, ftImpact: -3.429, to: -0.991 } },
          { name: "Micah Tucker", min: 19, pts: 8, reb: 0, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: 0.38, zScores: { pts: 0.091, reb: -1.144, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.802, ftImpact: 0, to: 0.826 } },
          { name: "Jaden Zimmerman", min: 21, pts: 11, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.96, zScores: { pts: 0.541, reb: 1.383, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.559, ftImpact: 0, to: 0.826 } },
          { name: "Jaqari Miles", min: 2, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } }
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
          { name: "Timo Malovec", min: 25, pts: 7, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 5, fta: 6, composite: -1.18, zScores: { pts: -0.058, reb: -0.061, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.491, ftImpact: 1.094, to: -0.991 } },
          { name: "Brock Vice", min: 23, pts: 13, reb: 6, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 5, fta: 5, composite: 3.27, zScores: { pts: 0.841, reb: 1.022, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.142, ftImpact: 2.081, to: -0.991 } },
          { name: "Isaiah Abraham", min: 24, pts: 11, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 2.54, zScores: { pts: 0.541, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.142, ftImpact: 0, to: 0.826 } },
          { name: "Brandon Rechsteiner", min: 31, pts: 16, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 2, fta: 3, composite: 2.87, zScores: { pts: 1.29, reb: 0.3, ast: 1.698, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: -0.586, ftImpact: -0.155, to: -0.991 } },
          { name: "Jaden Schutt", min: 26, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -0.208, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -1.074, ftImpact: 0, to: -0.082 } },
          { name: "Nash Stark", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Devin Hutcherson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Dez Lindsay", min: 16, pts: 11, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 1.62, zScores: { pts: 0.541, reb: -1.144, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.107, ftImpact: 1.665, to: 0.826 } },
          { name: "Pape N'Diaye", min: 7, pts: 4, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.23, zScores: { pts: -0.508, reb: -1.144, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "JT Rock", min: 7, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -4.6, zScores: { pts: -0.508, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: -0.988, to: -0.991 } },
          { name: "Jaylen Alexander", min: 23, pts: 4, reb: 5, ast: 4, stl: 4, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 4.7, zScores: { pts: -0.508, reb: 0.661, ast: 1.201, stl: 3.184, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "Andrej Kostic", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Montana Wheeler", min: 13, pts: 0, reb: 0, ast: 1, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } }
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
          { name: "Tre Singleton", min: 28, pts: 19, reb: 11, ast: 1, stl: 4, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 12, ftm: 5, fta: 7, composite: 6.97, zScores: { pts: 1.74, reb: 2.827, ast: -0.292, stl: 3.184, blk: 0.943, tpm: -0.648, fgImpact: 1.012, ftImpact: 0.106, to: -1.899 } },
          { name: "Blake Buchanan", min: 23, pts: 1, reb: 9, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -2.34, zScores: { pts: -0.958, reb: 2.105, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.571, to: -0.991 } },
          { name: "Killyan Toure", min: 25, pts: 19, reb: 5, ast: 5, stl: 6, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 10, ftm: 1, fta: 2, composite: 11.64, zScores: { pts: 1.74, reb: 0.661, ast: 1.698, stl: 5.146, blk: -0.465, tpm: 0.935, fgImpact: 2.574, ftImpact: -0.571, to: -0.082 } },
          { name: "Jamarion Batemon", min: 32, pts: 17, reb: 6, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 13, ftm: 8, fta: 8, composite: 2.68, zScores: { pts: 1.44, reb: 1.022, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.766, ftImpact: 3.33, to: -0.991 } },
          { name: "Tamin Lipsey", min: 32, pts: 26, reb: 4, ast: 6, stl: 3, blk: 0, to: 0, tpm: 4, fgm: 9, fga: 14, ftm: 4, fta: 4, composite: 13.88, zScores: { pts: 2.789, reb: 0.3, ast: 2.196, stl: 2.203, blk: -0.465, tpm: 2.517, fgImpact: 1.846, ftImpact: 1.665, to: 0.826 } },
          { name: "Dorian Rinaldo-Komlan", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Dominykas Pleta", min: 16, pts: 4, reb: 7, ast: 2, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: 2.93, zScores: { pts: -0.508, reb: 1.383, ast: 0.206, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.832, to: 0.826 } },
          { name: "Taj Manning", min: 10, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.11, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Xzavion Mitchell", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Anthony Rise", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Jaquan Johnson", min: 16, pts: 11, reb: 0, ast: 3, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 1, composite: 2.87, zScores: { pts: 0.541, reb: -1.144, ast: 0.703, stl: 2.203, blk: -0.465, tpm: 0.935, fgImpact: -0.24, ftImpact: 0.416, to: -0.082 } },
          { name: "Yusef Gray Jr.", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.68, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -1.975, to: 0.826 } },
          { name: "Leon Bond III", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.54, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } }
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
          { name: "Oskar Stumer", min: 30, pts: 0, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -1.108, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: -0.991 } },
          { name: "Harry Bates", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.41, zScores: { pts: -0.508, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: -0.991 } },
          { name: "Shaun Wysocki", min: 38, pts: 18, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 12, ftm: 1, fta: 1, composite: 2.94, zScores: { pts: 1.59, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 1.811, ftImpact: 0.416, to: -0.082 } },
          { name: "Carson Johnson", min: 40, pts: 19, reb: 1, ast: 5, stl: 1, blk: 0, to: 4, tpm: 2, fgm: 8, fga: 16, ftm: 1, fta: 2, composite: 0.27, zScores: { pts: 1.74, reb: -0.783, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.284, ftImpact: -0.571, to: -2.807 } },
          { name: "Kam Martin", min: 33, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 6, composite: 0.11, zScores: { pts: 0.541, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.107, ftImpact: -0.31, to: 0.826 } },
          { name: "Charlie Dimmock", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.49, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Jordan Rogers", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Spencer Mahoney", min: 23, pts: 10, reb: 7, ast: 1, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 11, ftm: 4, fta: 7, composite: 0.24, zScores: { pts: 0.391, reb: 1.383, ast: -0.292, stl: 0.241, blk: 2.351, tpm: -0.648, fgImpact: -1.802, ftImpact: -1.298, to: -0.082 } },
          { name: "Baba Mbengue", min: 7, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.91, zScores: { pts: -1.108, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "CJ Hyland", min: 1, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Logan Threatt", min: 7, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.21, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0.832, to: 0.826 } }
        ]
      },
      home: {
        abbr: "Col", name: "Colorado Buffaloes", score: 73,
        players: [
          { name: "Noah Feddersen", min: 19, pts: 5, reb: 4, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 1, fta: 1, composite: 0.44, zScores: { pts: -0.358, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: 0.416, to: -0.082 } },
          { name: "Alex Dickeson", min: 29, pts: 4, reb: 1, ast: 4, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: -0.508, reb: -0.783, ast: 1.201, stl: 2.203, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Josiah Sanders", min: 21, pts: 9, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 2, fta: 2, composite: -1.01, zScores: { pts: 0.241, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.275, ftImpact: 0.832, to: 0.826 } },
          { name: "Jalin Holland", min: 23, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: -0.52, zScores: { pts: 0.841, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.621, ftImpact: 1.665, to: -0.991 } },
          { name: "Barrington Hargress", min: 33, pts: 19, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 6, fta: 6, composite: 4.71, zScores: { pts: 1.74, reb: -0.061, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.976, ftImpact: 2.497, to: -0.082 } },
          { name: "Goc Malual", min: 14, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.65, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "David Gomez", min: 14, pts: 7, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 1, fta: 2, composite: -1.35, zScores: { pts: -0.058, reb: -0.061, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.107, ftImpact: -0.571, to: -0.082 } },
          { name: "Justin Neely", min: 20, pts: 11, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: -0.3, zScores: { pts: 0.541, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.524, ftImpact: -1.143, to: 0.826 } },
          { name: "Amir Jones", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Ian Inman", min: 26, pts: 3, reb: 5, ast: 1, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 8, ftm: 1, fta: 2, composite: -7.77, zScores: { pts: -0.658, reb: 0.661, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -2.254, ftImpact: -0.571, to: -2.807 } }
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
          { name: "Adam Olsen", min: 22, pts: 13, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 9, ftm: 1, fta: 2, composite: 0.73, zScores: { pts: 0.841, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: -0.24, ftImpact: -0.571, to: 0.826 } },
          { name: "Thomas Dowd", min: 20, pts: 6, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.41, zScores: { pts: -0.208, reb: 0.661, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.87, ftImpact: 0, to: -0.082 } },
          { name: "Narcisse Ngoy", min: 18, pts: 20, reb: 12, ast: 0, stl: 1, blk: 4, to: 0, tpm: 0, fgm: 8, fga: 10, ftm: 4, fta: 9, composite: 9.18, zScores: { pts: 1.89, reb: 3.188, ast: -0.789, stl: 0.241, blk: 5.167, tpm: -0.648, fgImpact: 2.574, ftImpact: -3.274, to: 0.826 } },
          { name: "George Kimble III", min: 20, pts: 21, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 7, fga: 10, ftm: 4, fta: 4, composite: 6.55, zScores: { pts: 2.04, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 1.775, ftImpact: 1.665, to: -0.082 } },
          { name: "Kolby King", min: 20, pts: 2, reb: 7, ast: 8, stl: 2, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: 2.16, zScores: { pts: -0.808, reb: 1.383, ast: 3.191, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.991 } },
          { name: "Jeremiah Bowman", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.73, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Owen Freeman", min: 17, pts: 8, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 3, composite: 0.26, zScores: { pts: 0.091, reb: -0.422, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.107, ftImpact: -0.155, to: 0.826 } },
          { name: "Bukky Oboye", min: 19, pts: 9, reb: 2, ast: 2, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: 3.58, zScores: { pts: 0.241, reb: -0.422, ast: 0.206, stl: 1.222, blk: 2.351, tpm: -0.648, fgImpact: 1.287, ftImpact: -0.571, to: -0.082 } },
          { name: "Caleb Williams", min: 18, pts: 9, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.7, zScores: { pts: 0.241, reb: -0.422, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.905, ftImpact: 0, to: 0.826 } },
          { name: "Drake Cardwell", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Simon Walker", min: 4, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.32, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "Blake Muschalek", min: 13, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: -1.39, zScores: { pts: -0.208, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: 0.832, to: 0.826 } },
          { name: "Tahaad Pettiford", min: 23, pts: 12, reb: 7, ast: 4, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 4, fta: 5, composite: 3.78, zScores: { pts: 0.691, reb: 1.383, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: 0.107, ftImpact: 0.677, to: -0.991 } }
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
          { name: "Cooper Koch", min: 23, pts: 2, reb: 5, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.9, zScores: { pts: -0.808, reb: 0.661, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0.832, to: 0.826 } },
          { name: "Trevin Jirak", min: 23, pts: 15, reb: 4, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 4.72, zScores: { pts: 1.141, reb: 0.3, ast: 0.703, stl: -0.739, blk: 2.351, tpm: 0.143, fgImpact: 0.976, ftImpact: 0.832, to: -0.991 } },
          { name: "Tate Sage", min: 21, pts: 11, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 3.18, zScores: { pts: 0.541, reb: -0.061, ast: 0.206, stl: -0.739, blk: 0.943, tpm: 0.143, fgImpact: 1.323, ftImpact: 0, to: 0.826 } },
          { name: "Isaia Howard", min: 33, pts: 16, reb: 4, ast: 0, stl: 2, blk: 2, to: 1, tpm: 4, fgm: 6, fga: 10, ftm: 0, fta: 2, composite: 5.81, zScores: { pts: 1.29, reb: 0.3, ast: -0.789, stl: 1.222, blk: 2.351, tpm: 2.517, fgImpact: 0.976, ftImpact: -1.975, to: -0.082 } },
          { name: "Kael Combs", min: 20, pts: 8, reb: 2, ast: 3, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 0.71, zScores: { pts: 0.091, reb: -0.422, ast: 0.703, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 1.287, ftImpact: 0, to: -0.082 } },
          { name: "Trey Thompson", min: 6, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.55, zScores: { pts: -0.658, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Joey Matteoni", min: 2, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "Cam Manyawu", min: 14, pts: 5, reb: 9, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: 1.32, zScores: { pts: -0.358, reb: 2.105, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.261, to: 0.826 } },
          { name: "Jaidyn Coon", min: 15, pts: 2, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.85, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: -0.991 } },
          { name: "Ty'Reek Coleman", min: 20, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 4, composite: -1.58, zScores: { pts: 0.091, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: 1.665, to: -0.082 } },
          { name: "Peyton McCollum", min: 19, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -3.78, zScores: { pts: -1.108, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.908, ftImpact: 0, to: 0.826 } },
          { name: "Ethan Harris", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Jacob Koch", min: 1, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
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
          { name: "Fynn Lastring", min: 14, pts: 3, reb: 3, ast: 3, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: 1.79, zScores: { pts: -0.658, reb: -0.061, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 0.143, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Tunde Vahlberg Fasasi", min: 21, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 0.65, zScores: { pts: 0.241, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.142, ftImpact: 0, to: 0.826 } },
          { name: "Hudson Mayes", min: 17, pts: 12, reb: 7, ast: 5, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 4, ftm: 4, fta: 6, composite: 6.49, zScores: { pts: 0.691, reb: 1.383, ast: 1.698, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 1.669, ftImpact: -0.31, to: 0.826 } },
          { name: "Uriah Tenette", min: 18, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 1, fta: 1, composite: 3.72, zScores: { pts: 0.991, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 1.323, ftImpact: 0.416, to: 0.826 } },
          { name: "Jake Hall", min: 17, pts: 17, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 6, fga: 11, ftm: 4, fta: 5, composite: 3.96, zScores: { pts: 1.44, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.595, ftImpact: 0.677, to: 0.826 } },
          { name: "Benjamin Schuch", min: 19, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.73, zScores: { pts: -0.808, reb: -0.061, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.991 } },
          { name: "Nate Muriithi", min: 6, pts: 7, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.4, zScores: { pts: -0.058, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0.832, to: 0.826 } },
          { name: "Federico Grani", min: 14, pts: 8, reb: 7, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 2.47, zScores: { pts: 0.091, reb: 1.383, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: 0.826 } },
          { name: "Imran Suljanovic", min: 21, pts: 19, reb: 8, ast: 1, stl: 0, blk: 2, to: 3, tpm: 3, fgm: 6, fga: 14, ftm: 4, fta: 5, composite: 4.76, zScores: { pts: 1.74, reb: 1.744, ast: -0.292, stl: -0.739, blk: 2.351, tpm: 1.726, fgImpact: -0.55, ftImpact: 0.677, to: -1.899 } },
          { name: "Dax Hall", min: 24, pts: 20, reb: 3, ast: 11, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 11.11, zScores: { pts: 1.89, reb: -0.061, ast: 4.683, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 2.991, ftImpact: 0, to: -0.082 } },
          { name: "Chris Howell", min: 17, pts: 7, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 2, fta: 3, composite: -0.06, zScores: { pts: -0.058, reb: 1.022, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.071, ftImpact: -0.155, to: -0.082 } },
          { name: "AJ Pierre-Jerome", min: 12, pts: 2, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 4, composite: -1.99, zScores: { pts: -0.808, reb: 0.3, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: -1.143, to: 0.826 } }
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
          { name: "Youssouf Traore", min: 21, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -3.06, zScores: { pts: -0.058, reb: 0.661, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.87, ftImpact: -0.571, to: -2.807 } },
          { name: "Augusto Cassia", min: 22, pts: 10, reb: 4, ast: 3, stl: 1, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 5.17, zScores: { pts: 0.391, reb: 0.3, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 0.071, ftImpact: 1.665, to: -0.082 } },
          { name: "Cam McDaniels", min: 20, pts: 16, reb: 5, ast: 2, stl: 3, blk: 0, to: 3, tpm: 4, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 4.73, zScores: { pts: 1.29, reb: 0.661, ast: 0.206, stl: 2.203, blk: -0.465, tpm: 2.517, fgImpact: 0.213, ftImpact: 0, to: -1.899 } },
          { name: "Leif Moeller", min: 26, pts: 12, reb: 7, ast: 6, stl: 2, blk: 2, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 4, fta: 4, composite: 12.14, zScores: { pts: 0.691, reb: 1.383, ast: 2.196, stl: 1.222, blk: 2.351, tpm: 0.935, fgImpact: 0.87, ftImpact: 1.665, to: 0.826 } },
          { name: "Reese Miller", min: 23, pts: 13, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.37, zScores: { pts: 0.841, reb: -0.061, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.559, ftImpact: 0, to: 0.826 } },
          { name: "Ivan Perasovic", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.35, zScores: { pts: -0.808, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Reid Cason", min: 9, pts: 9, reb: 2, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: 2.83, zScores: { pts: 0.241, reb: -0.422, ast: -0.292, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 1.252, ftImpact: 0.261, to: 0.826 } },
          { name: "Janusz Ratowski", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Isaiah Ward", min: 17, pts: 4, reb: 3, ast: 4, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 2.4, zScores: { pts: -0.508, reb: -0.061, ast: 1.201, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "Delano Tarpley", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.63, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Kaleb Jackson", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.12, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "Ryan Jackson Jr.", min: 11, pts: 8, reb: 1, ast: 0, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: 2.4, zScores: { pts: 0.091, reb: -0.783, ast: -0.789, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: 0.834, ftImpact: 1.249, to: -0.082 } },
          { name: "Donovan Criss", min: 13, pts: 0, reb: 2, ast: 3, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 1, composite: -4.32, zScores: { pts: -1.108, reb: -0.422, ast: 0.703, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: -1.145, ftImpact: -0.988, to: -1.899 } },
          { name: "Jace Whiting", min: 24, pts: 24, reb: 2, ast: 3, stl: 0, blk: 0, to: 2, tpm: 6, fgm: 9, fga: 11, ftm: 0, fta: 0, composite: 7.67, zScores: { pts: 2.489, reb: -0.422, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 4.1, fgImpact: 2.991, ftImpact: 0, to: -0.991 } }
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
          { name: "Bradey Henige", min: 23, pts: 14, reb: 5, ast: 0, stl: 2, blk: 3, to: 0, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 3, composite: 3.31, zScores: { pts: 0.991, reb: 0.661, ast: -0.789, stl: 1.222, blk: 3.759, tpm: -0.648, fgImpact: 0.249, ftImpact: -2.963, to: 0.826 } },
          { name: "Brian Amuneke", min: 32, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 7, fta: 8, composite: -1.91, zScores: { pts: -0.058, reb: 1.383, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 1.926, to: -0.991 } },
          { name: "Prophet Johnson", min: 30, pts: 8, reb: 4, ast: 2, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 2, fga: 6, ftm: 4, fta: 6, composite: -4.99, zScores: { pts: 0.091, reb: 0.3, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: -0.31, to: -3.716 } },
          { name: "Dragos Lungu", min: 24, pts: 3, reb: 5, ast: 3, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 11, ftm: 1, fta: 2, composite: -5.05, zScores: { pts: -0.658, reb: 0.661, ast: 0.703, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -3.399, ftImpact: -0.571, to: -1.899 } },
          { name: "Ross Candelino", min: 34, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -1.56, zScores: { pts: -0.058, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: -0.155, to: -0.082 } },
          { name: "Marko Vuckovic", min: 8, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.94, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.109, ftImpact: -0.571, to: 0.826 } },
          { name: "Anthony Granger", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -0.85, zScores: { pts: -0.508, reb: -0.422, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.832, to: 0.826 } },
          { name: "Yeshua Kesse-Beda", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.28, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } },
          { name: "Rylan Parsley", min: 13, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -4.24, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: -0.988, to: 0.826 } },
          { name: "Baye Fall", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.38, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "KJ Perry", min: 13, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 6, ftm: 0, fta: 0, composite: -5.64, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -2.29, ftImpact: 0, to: 0.826 } },
          { name: "Quentin Rhymes", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.5, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } }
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
          { name: "Dovydas Butka", min: 33, pts: 25, reb: 12, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 9, fga: 12, ftm: 7, fta: 9, composite: 7.22, zScores: { pts: 2.639, reb: 3.188, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 2.61, ftImpact: 0.938, to: -0.991 } },
          { name: "Spencer Ahrens", min: 29, pts: 20, reb: 7, ast: 3, stl: 0, blk: 1, to: 3, tpm: 5, fgm: 6, fga: 9, ftm: 3, fta: 5, composite: 6.22, zScores: { pts: 1.89, reb: 1.383, ast: 0.703, stl: -0.739, blk: 0.943, tpm: 3.309, fgImpact: 1.358, ftImpact: -0.727, to: -1.899 } },
          { name: "Aginaldo Neto", min: 23, pts: 6, reb: 1, ast: 5, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.22, zScores: { pts: -0.208, reb: -0.783, ast: 1.698, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 1.665, to: -0.991 } },
          { name: "Julian Bowie", min: 18, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.21, zScores: { pts: 0.241, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 1.726, fgImpact: 0.107, ftImpact: 0, to: -0.082 } },
          { name: "Damari Wheeler-Thomas", min: 30, pts: 20, reb: 2, ast: 7, stl: 2, blk: 1, to: 3, tpm: 2, fgm: 3, fga: 6, ftm: 12, fta: 13, composite: 9.48, zScores: { pts: 1.89, reb: -0.422, ast: 2.693, stl: 1.222, blk: 0.943, tpm: 0.935, fgImpact: 0.107, ftImpact: 4.007, to: -1.899 } },
          { name: "Kaur Tomann", min: 7, pts: 4, reb: 2, ast: 1, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 2, fta: 2, composite: 0.96, zScores: { pts: -0.508, reb: -0.422, ast: -0.292, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0.832, to: 0.826 } },
          { name: "Pearson Carmichael", min: 21, pts: 20, reb: 4, ast: 2, stl: 0, blk: 0, to: 4, tpm: 5, fgm: 7, fga: 13, ftm: 1, fta: 1, composite: 2.74, zScores: { pts: 1.89, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 3.309, fgImpact: 0.63, ftImpact: 0.416, to: -2.807 } },
          { name: "Rayzhon Bergersen", min: 10, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.01, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Lamar Washington", min: 18, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 8, fta: 8, composite: 2.32, zScores: { pts: 0.691, reb: -0.422, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.453, ftImpact: 3.33, to: -0.082 } },
          { name: "Ty Rodgers", min: 11, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.108, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } }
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
          { name: "Carter Hopoi", min: 14, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: -0.808, reb: -0.061, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "JT Pettigrew", min: 34, pts: 24, reb: 8, ast: 3, stl: 1, blk: 1, to: 2, tpm: 3, fgm: 7, fga: 17, ftm: 7, fta: 7, composite: 8.87, zScores: { pts: 2.489, reb: 1.744, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 1.726, fgImpact: -0.896, ftImpact: 2.914, to: -0.991 } },
          { name: "Terron Garrett", min: 13, pts: 8, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: -0.58, zScores: { pts: 0.091, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -0.275, ftImpact: 0, to: 0.826 } },
          { name: "Sader Servilus", min: 32, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 3, fta: 6, composite: -5.08, zScores: { pts: -0.208, reb: -0.061, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.346, ftImpact: -1.714, to: -1.899 } },
          { name: "Rakim Chaney", min: 32, pts: 15, reb: 2, ast: 3, stl: 2, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 10, ftm: 3, fta: 3, composite: 2.64, zScores: { pts: 1.141, reb: -0.422, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.178, ftImpact: 1.249, to: -1.899 } },
          { name: "Hudson Scroggins", min: 22, pts: 5, reb: 5, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 1, composite: 1.79, zScores: { pts: -0.358, reb: 0.661, ast: -0.789, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0.071, ftImpact: 0.416, to: 0.826 } },
          { name: "Kobe Walker", min: 6, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.94, zScores: { pts: -1.108, reb: -0.422, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Rajan Roberts", min: 12, pts: 2, reb: 0, ast: 5, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: 0.37, zScores: { pts: -0.808, reb: -1.144, ast: 1.698, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0.832, to: 0.826 } },
          { name: "Justus McNair", min: 12, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 1, composite: -2.83, zScores: { pts: -0.208, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -0.692, ftImpact: -0.988, to: -0.082 } },
          { name: "Bruno Alocen", min: 23, pts: 10, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 3, ftm: 2, fta: 3, composite: 0.29, zScores: { pts: 0.391, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 1.252, ftImpact: -0.155, to: -0.082 } }
        ]
      },
      home: {
        abbr: "Brad", name: "Bradley Braves", score: 82,
        players: [
          { name: "Xander Alarie", min: 30, pts: 21, reb: 4, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 8, ftm: 7, fta: 10, composite: 3.39, zScores: { pts: 2.04, reb: 0.3, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 1.74, ftImpact: -0.049, to: -0.082 } },
          { name: "Noah Williams", min: 29, pts: 5, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 5, fta: 6, composite: -2.31, zScores: { pts: -0.358, reb: 1.022, ast: -0.292, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.908, ftImpact: 1.094, to: -0.991 } },
          { name: "Dietrich Richardson", min: 26, pts: 19, reb: 3, ast: 4, stl: 3, blk: 1, to: 5, tpm: 1, fgm: 7, fga: 11, ftm: 4, fta: 5, composite: 4.52, zScores: { pts: 1.74, reb: -0.061, ast: 1.201, stl: 2.203, blk: 0.943, tpm: 0.143, fgImpact: 1.394, ftImpact: 0.677, to: -3.716 } },
          { name: "Timoty van der Knaap", min: 15, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.01, zScores: { pts: -0.358, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: -0.571, to: 0.826 } },
          { name: "Trevon Payton", min: 26, pts: 14, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 2.53, zScores: { pts: 0.991, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.142, ftImpact: 0.832, to: 0.826 } },
          { name: "Ben Thornbrue", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.09, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Josh Ibukunoluwa", min: 23, pts: 4, reb: 8, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 0.06, zScores: { pts: -0.508, reb: 1.744, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: -0.991 } },
          { name: "Gustavo Guimaraes", min: 13, pts: 2, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 4, composite: -2.21, zScores: { pts: -0.808, reb: 0.3, ast: 0.206, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -1.145, ftImpact: -1.143, to: 0.826 } },
          { name: "Dimitrije Pavlovic", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } },
          { name: "Max Gaspa", min: 20, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: 0.391, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -0.657, ftImpact: 0.832, to: 0.826 } }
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
          { name: "Max Pikaar", min: 21, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.67, zScores: { pts: -0.508, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.071, ftImpact: 0, to: 0.826 } },
          { name: "Jaheem Webber", min: 13, pts: 4, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 0.2, zScores: { pts: -0.508, reb: 0.661, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "Jeremiah Jackson", min: 20, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 5, ftm: 1, fta: 1, composite: -0.81, zScores: { pts: 0.091, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.488, ftImpact: 0.416, to: 0.826 } },
          { name: "Jalen Haynes", min: 31, pts: 25, reb: 4, ast: 2, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 10, fga: 22, ftm: 3, fta: 4, composite: 3.77, zScores: { pts: 2.639, reb: 0.3, ast: 0.206, stl: 2.203, blk: -0.465, tpm: 0.935, fgImpact: -0.408, ftImpact: 0.261, to: -1.899 } },
          { name: "Damien Mayo Jr.", min: 24, pts: 10, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: -3.63, zScores: { pts: 0.391, reb: -0.783, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.586, ftImpact: 0, to: -0.991 } },
          { name: "Ty Laur", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Pietro Ranieri", min: 11, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.108, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: 0.826 } },
          { name: "Prince Aligbe", min: 26, pts: 11, reb: 9, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 1, fta: 2, composite: -2.17, zScores: { pts: 0.541, reb: 2.105, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.204, ftImpact: -0.571, to: -1.899 } },
          { name: "Luke Susko", min: 10, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 3, composite: -4.19, zScores: { pts: -0.808, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.155, to: 0.826 } },
          { name: "Jaxson Fugate", min: 6, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 2, composite: -4.99, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: -1.975, to: 0.826 } },
          { name: "Luke Walsh", min: 14, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.12, zScores: { pts: -0.808, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0, to: 0.826 } },
          { name: "Caden Hawkins", min: 8, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Brock McClure", min: 15, pts: 3, reb: 4, ast: 0, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 3, composite: -3.26, zScores: { pts: -0.658, reb: 0.3, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -1.491, ftImpact: -1.559, to: 0.826 } }
        ]
      },
      home: {
        abbr: "AzSt", name: "Arizona State Sun Devils", score: 92,
        players: [
          { name: "Paulius Murauskas", min: 38, pts: 20, reb: 12, ast: 4, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 8, fga: 15, ftm: 3, fta: 4, composite: 5.23, zScores: { pts: 1.89, reb: 3.188, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.666, ftImpact: 0.261, to: -1.899 } },
          { name: "Ben Defty", min: 15, pts: 10, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 0.77, zScores: { pts: 0.391, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 1.287, ftImpact: 0.832, to: 0.826 } },
          { name: "Joel Foxwell", min: 35, pts: 24, reb: 2, ast: 4, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 8, fga: 14, ftm: 5, fta: 5, composite: 6.98, zScores: { pts: 2.489, reb: -0.422, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: 1.047, ftImpact: 2.081, to: -1.899 } },
          { name: "Dillan Shaw", min: 30, pts: 16, reb: 7, ast: 1, stl: 1, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 10, ftm: 3, fta: 4, composite: 2.42, zScores: { pts: 1.29, reb: 1.383, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.178, ftImpact: 0.261, to: -1.899 } },
          { name: "Emmanuel Innocenti", min: 29, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.92, zScores: { pts: 0.091, reb: -0.422, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.488, ftImpact: 0, to: 0.826 } },
          { name: "Ajak Nyuon", min: 1, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Jonathan Griman", min: 23, pts: 11, reb: 6, ast: 0, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 3.24, zScores: { pts: 0.541, reb: 1.022, ast: -0.789, stl: 0.241, blk: 3.759, tpm: -0.648, fgImpact: 0.905, ftImpact: -1.714, to: -0.082 } },
          { name: "Filip Malesevic", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Nate Garcia", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Jokubas Rudaitis", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "JRob Croy", min: 19, pts: 0, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 0, fta: 0, composite: -2.26, zScores: { pts: -1.108, reb: -0.783, ast: 1.201, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0, to: 0.826 } },
          { name: "Vijay Wallace", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.47, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: 0.826 } },
          { name: "Bryce Ford", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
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
          { name: "Daniel Ogunyemi", min: 26, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 3, fta: 5, composite: -1.39, zScores: { pts: -0.058, reb: 0.3, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.834, ftImpact: -0.727, to: -0.082 } },
          { name: "Jack Sullivan", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.358, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: 0, to: 0.826 } },
          { name: "Riley Fox", min: 34, pts: 15, reb: 5, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 0.39, zScores: { pts: 1.141, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.595, ftImpact: 0.832, to: -0.991 } },
          { name: "Jordan Brathwaite", min: 27, pts: 7, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.058, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -1.038, ftImpact: 0, to: 0.826 } },
          { name: "Trevor Mullin", min: 25, pts: 12, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: -4.88, zScores: { pts: 0.691, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.967, ftImpact: -0.571, to: -1.899 } },
          { name: "Connor May", min: 15, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -3.37, zScores: { pts: -0.658, reb: -0.061, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.416, to: -0.082 } },
          { name: "Jonas Oware", min: 18, pts: 1, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.36, zScores: { pts: -0.958, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: -0.571, to: -0.082 } },
          { name: "Alvin Loving", min: 12, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.67, zScores: { pts: -0.508, reb: -0.422, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: 0.832, to: -0.082 } },
          { name: "Courtney Wallace", min: 24, pts: 7, reb: 3, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 7, ftm: 1, fta: 2, composite: -2.62, zScores: { pts: -0.058, reb: -0.061, ast: 0.206, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: -0.571, to: -0.991 } }
        ]
      },
      home: {
        abbr: "USF", name: "San Francisco Dons", score: 77,
        players: [
          { name: "Ziga Daneu", min: 37, pts: 12, reb: 4, ast: 2, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 10, ftm: 3, fta: 7, composite: 0.38, zScores: { pts: 0.691, reb: 0.3, ast: 0.206, stl: 1.222, blk: -0.465, tpm: 1.726, fgImpact: -1.42, ftImpact: -2.702, to: 0.826 } },
          { name: "Ismaila Diagne", min: 34, pts: 15, reb: 8, ast: 1, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 6, fga: 10, ftm: 3, fta: 8, composite: 3.08, zScores: { pts: 1.141, reb: 1.744, ast: -0.292, stl: -0.739, blk: 3.759, tpm: -0.648, fgImpact: 0.976, ftImpact: -3.69, to: 0.826 } },
          { name: "Andrew Hilman", min: 36, pts: 13, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 3, composite: 2.62, zScores: { pts: 0.841, reb: -0.061, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.559, ftImpact: -0.155, to: 0.826 } },
          { name: "Dylan Bordon", min: 37, pts: 13, reb: 5, ast: 8, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 14, ftm: 2, fta: 4, composite: 1.2, zScores: { pts: 0.841, reb: 0.661, ast: 3.191, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -1.349, ftImpact: -1.143, to: -1.899 } },
          { name: "Yoav Vitlem", min: 27, pts: 12, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 6, ftm: 3, fta: 6, composite: 1.37, zScores: { pts: 0.691, reb: 1.022, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.905, ftImpact: -1.714, to: 0.826 } },
          { name: "Jaroslavs Pihtovs", min: 6, pts: 4, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.5, zScores: { pts: -0.508, reb: -0.422, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.834, ftImpact: 0, to: 0.826 } },
          { name: "Jaylen Hunter-Coleman", min: 14, pts: 2, reb: 5, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -1.55, zScores: { pts: -0.808, reb: 0.661, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.988, to: 0.826 } },
          { name: "Aidan Braccia", min: 9, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -0.658, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } }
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
          { name: "Petar Majstorovic", min: 38, pts: 6, reb: 6, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 7, ftm: 0, fta: 2, composite: -4.98, zScores: { pts: -0.208, reb: 1.022, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.275, ftImpact: -1.975, to: -1.899 } },
          { name: "Anthony Robinson", min: 30, pts: 13, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 7, ftm: 3, fta: 6, composite: 0.33, zScores: { pts: 0.841, reb: 2.105, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 1.323, ftImpact: -1.714, to: -0.082 } },
          { name: "Evan Haywood", min: 24, pts: 21, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 13, ftm: 5, fta: 5, composite: 5.69, zScores: { pts: 2.04, reb: 0.3, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: -0.169, ftImpact: 2.081, to: -0.082 } },
          { name: "Jahari Williamson", min: 23, pts: 7, reb: 1, ast: 1, stl: 3, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: 1.6, zScores: { pts: -0.058, reb: -0.783, ast: -0.292, stl: 2.203, blk: -0.465, tpm: 0.143, fgImpact: -0.728, ftImpact: 1.665, to: -0.082 } },
          { name: "Will McClendon", min: 32, pts: 5, reb: 7, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 10, ftm: 2, fta: 3, composite: -2.43, zScores: { pts: -0.358, reb: 1.383, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -3.018, ftImpact: -0.155, to: -1.899 } },
          { name: "Alex Constanza", min: 24, pts: 22, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 8, fga: 14, ftm: 5, fta: 8, composite: 1.31, zScores: { pts: 2.19, reb: 0.3, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 1.047, ftImpact: -0.882, to: -0.991 } },
          { name: "Youri Fritz", min: 9, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -1.108, reb: -1.144, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Dontae Russo-Nance", min: 18, pts: 3, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -3.33, zScores: { pts: -0.658, reb: -0.061, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.728, ftImpact: -0.571, to: -0.082 } },
          { name: "Anto Balian", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } }
        ]
      },
      home: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: 80,
        players: [
          { name: "Aaron McBride", min: 20, pts: 3, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.32, zScores: { pts: -0.658, reb: -0.783, ast: 0.703, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: -0.571, to: 0.826 } },
          { name: "Jevon Porter", min: 20, pts: 11, reb: 3, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -0.67, zScores: { pts: 0.541, reb: -0.061, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -0.621, ftImpact: 0.832, to: -0.991 } },
          { name: "AJ Thomas", min: 26, pts: 16, reb: 2, ast: 5, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 7, ftm: 9, fta: 14, composite: 1.01, zScores: { pts: 1.29, reb: -0.422, ast: 1.698, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: -0.275, ftImpact: -1.192, to: -0.991 } },
          { name: "Zion Sensley", min: 32, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 1.36, zScores: { pts: 0.691, reb: 1.022, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -0.204, ftImpact: 0, to: -0.082 } },
          { name: "Jasai Miles", min: 20, pts: 16, reb: 2, ast: 3, stl: 1, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 7, ftm: 0, fta: 0, composite: 5, zScores: { pts: 1.29, reb: -0.422, ast: 0.703, stl: 0.241, blk: -0.465, tpm: 2.517, fgImpact: 2.121, ftImpact: 0, to: -0.991 } },
          { name: "Christian Humphrey-Rembert", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Andy Sigiscar", min: 14, pts: 2, reb: 1, ast: 1, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 1, composite: -3.89, zScores: { pts: -0.808, reb: -0.783, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.417, ftImpact: -0.988, to: -0.991 } },
          { name: "Donovan Rivers", min: 13, pts: 0, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -2.33, zScores: { pts: -1.108, reb: 0.661, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0, ftImpact: -1.975, to: 0.826 } },
          { name: "Zamir Paschal", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.98, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: -0.082 } },
          { name: "All Wright", min: 31, pts: 13, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 2.74, zScores: { pts: 0.841, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.905, ftImpact: -0.571, to: 0.826 } },
          { name: "Mazi Mosley", min: 18, pts: 7, reb: 5, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 7, ftm: 5, fta: 5, composite: -0.42, zScores: { pts: -0.058, reb: 0.661, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.873, ftImpact: 2.081, to: -0.082 } }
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
          { name: "Jacob Huggins", min: 16, pts: 0, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -1.108, reb: -0.422, ast: 0.703, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Malik Abdullahi", min: 17, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.77, zScores: { pts: -1.108, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.145, ftImpact: 0, to: 0.826 } },
          { name: "Christopher Kirkpatrick", min: 36, pts: 30, reb: 5, ast: 6, stl: 1, blk: 0, to: 0, tpm: 6, fgm: 11, fga: 21, ftm: 2, fta: 2, composite: 12.55, zScores: { pts: 3.389, reb: 0.661, ast: 2.196, stl: 0.241, blk: -0.465, tpm: 4.1, fgImpact: 0.772, ftImpact: 0.832, to: 0.826 } },
          { name: "Jack Stanton", min: 30, pts: 6, reb: 6, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: 2.17, zScores: { pts: -0.208, reb: 1.022, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: -1.456, ftImpact: 0, to: -0.082 } },
          { name: "Jackson Hicke", min: 37, pts: 17, reb: 6, ast: 10, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 7.41, zScores: { pts: 1.44, reb: 1.022, ast: 4.186, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.249, ftImpact: 0, to: -0.991 } },
          { name: "CJ Happy", min: 15, pts: 6, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -2.8, zScores: { pts: -0.208, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.071, ftImpact: -0.571, to: -0.082 } },
          { name: "William Higgs", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.71, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Louis O'Keefe", min: 24, pts: 14, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 12, ftm: 0, fta: 0, composite: 3.06, zScores: { pts: 0.991, reb: 0.661, ast: -0.292, stl: 1.222, blk: -0.465, tpm: 2.517, fgImpact: -0.586, ftImpact: 0, to: -0.991 } },
          { name: "Peyton Seals", min: 3, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.05, zScores: { pts: -0.658, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Landon Clark", min: 21, pts: 11, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: -0.93, zScores: { pts: 0.541, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.524, ftImpact: -0.571, to: -0.082 } }
        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: 97,
        players: [
          { name: "Vangelis Zougris", min: 28, pts: 10, reb: 9, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 2.43, zScores: { pts: 0.391, reb: 2.105, ast: 1.201, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.905, ftImpact: -1.143, to: 0.826 } },
          { name: "Salih Altuntas", min: 13, pts: 8, reb: 1, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -0.6, zScores: { pts: 0.091, reb: -0.783, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: 0, to: -0.082 } },
          { name: "Mantas Juzenas", min: 38, pts: 23, reb: 11, ast: 3, stl: 1, blk: 2, to: 3, tpm: 1, fgm: 6, fga: 9, ftm: 10, fta: 10, composite: 12.23, zScores: { pts: 2.34, reb: 2.827, ast: 0.703, stl: 0.241, blk: 2.351, tpm: 0.143, fgImpact: 1.358, ftImpact: 4.162, to: -1.899 } },
          { name: "Jeremy Dent-Smith", min: 36, pts: 17, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 6, fga: 16, ftm: 0, fta: 0, composite: 1.57, zScores: { pts: 1.44, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: 3.309, fgImpact: -1.314, ftImpact: 0, to: -0.082 } },
          { name: "Joshua Dent", min: 38, pts: 13, reb: 6, ast: 5, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 12, ftm: 3, fta: 3, composite: 2.16, zScores: { pts: 0.841, reb: 1.022, ast: 1.698, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: -1.385, ftImpact: 1.249, to: -0.991 } },
          { name: "Thomas Ndong", min: 12, pts: 8, reb: 6, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 0.59, zScores: { pts: 0.091, reb: 1.022, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.87, ftImpact: 0.832, to: -0.082 } },
          { name: "Kevin Gad", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Darius Bivins", min: 28, pts: 16, reb: 4, ast: 5, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 6.71, zScores: { pts: 1.29, reb: 0.3, ast: 1.698, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.976, ftImpact: 0.832, to: -0.082 } },
          { name: "Rory Hawke", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.37, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: 0, to: 0.826 } }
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
          { name: "Elijah Price", min: 30, pts: 12, reb: 8, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 5.27, zScores: { pts: 0.691, reb: 1.744, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -0.657, ftImpact: 1.665, to: -0.082 } },
          { name: "Simon Majok", min: 21, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 5, composite: -4.38, zScores: { pts: -0.358, reb: 0.3, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.036, ftImpact: -0.727, to: -0.991 } },
          { name: "Vaughn Weems", min: 29, pts: 16, reb: 6, ast: 1, stl: 4, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 7.93, zScores: { pts: 1.29, reb: 1.022, ast: -0.292, stl: 3.184, blk: -0.465, tpm: 0.935, fgImpact: 0.595, ftImpact: 0.832, to: 0.826 } },
          { name: "Peter Bandelj", min: 24, pts: 6, reb: 2, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: 1.9, zScores: { pts: -0.208, reb: -0.422, ast: 0.703, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: -0.692, ftImpact: 0, to: 0.826 } },
          { name: "Styles Phipps", min: 29, pts: 17, reb: 1, ast: 8, stl: 4, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 9, ftm: 7, fta: 8, composite: 7.41, zScores: { pts: 1.44, reb: -0.783, ast: 3.191, stl: 3.184, blk: -0.465, tpm: -0.648, fgImpact: 0.559, ftImpact: 1.926, to: -0.991 } },
          { name: "Kade Snyder", min: 2, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Hudson Lucas", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.45, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Cedric Lath", min: 3, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.9, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: -0.082 } },
          { name: "TJ Coulter", min: 12, pts: 3, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 4, ftm: 3, fta: 4, composite: -3.89, zScores: { pts: -0.658, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -1.527, ftImpact: 0.261, to: 0.826 } },
          { name: "Peyton White", min: 20, pts: 15, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 5, fga: 7, ftm: 2, fta: 2, composite: 5.2, zScores: { pts: 1.141, reb: -0.061, ast: -0.789, stl: -0.739, blk: 0.943, tpm: 1.726, fgImpact: 1.323, ftImpact: 0.832, to: 0.826 } },
          { name: "Myles Walker", min: 9, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.45, zScores: { pts: -1.108, reb: -1.144, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "SJ Madison", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -1.108, reb: -1.144, ast: -0.789, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: 0.826 } },
          { name: "Keyon Kensie Jr.", min: 15, pts: 4, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: -0.76, zScores: { pts: -0.508, reb: 0.661, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 1.665, to: 0.826 } },
          { name: "John Mattingly", min: 2, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.75, zScores: { pts: -0.208, reb: -1.144, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.935, fgImpact: 0.834, ftImpact: 0, to: 0.826 } }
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
          { name: "Lucas Hobin", min: 34, pts: 15, reb: 7, ast: 1, stl: 3, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 5, ftm: 7, fta: 10, composite: 6.17, zScores: { pts: 1.141, reb: 1.383, ast: -0.292, stl: 2.203, blk: -0.465, tpm: 0.935, fgImpact: 0.488, ftImpact: -0.049, to: 0.826 } },
          { name: "Caleb Walker", min: 35, pts: 22, reb: 7, ast: 0, stl: 1, blk: 1, to: 3, tpm: 0, fgm: 7, fga: 13, ftm: 8, fta: 11, composite: 2.42, zScores: { pts: 2.19, reb: 1.383, ast: -0.789, stl: 0.241, blk: 0.943, tpm: -0.648, fgImpact: 0.63, ftImpact: 0.367, to: -1.899 } },
          { name: "Josh Gatete", min: 25, pts: 0, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -2.89, zScores: { pts: -1.108, reb: 0.3, ast: -0.789, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.763, ftImpact: 0, to: -0.082 } },
          { name: "Grant Best", min: 32, pts: 15, reb: 7, ast: 5, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 8, ftm: 3, fta: 5, composite: 5.14, zScores: { pts: 1.141, reb: 1.383, ast: 1.698, stl: 1.222, blk: -0.465, tpm: 0.935, fgImpact: 0.941, ftImpact: -0.727, to: -0.991 } },
          { name: "Kam Sanders", min: 39, pts: 28, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 25, ftm: 12, fta: 12, composite: 6.4, zScores: { pts: 3.089, reb: -0.061, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.935, fgImpact: -3.95, ftImpact: 4.995, to: -0.082 } },
          { name: "Ethan Greenberg", min: 15, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.68, zScores: { pts: -0.808, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.728, ftImpact: 0, to: -0.082 } },
          { name: "Justin Hinds", min: 18, pts: 9, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 3, composite: -1.06, zScores: { pts: 0.241, reb: 1.022, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 1.669, ftImpact: -2.963, to: 0.826 } },
          { name: "Elliott Taite", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 2, fta: 4, composite: -3.27, zScores: { pts: -0.358, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: 0.036, ftImpact: -1.143, to: 0.826 } },
          { name: "A.J. Patterson", min: 8, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -5.15, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.763, ftImpact: 0.832, to: -0.991 } }
        ]
      },
      home: {
        abbr: "Utah", name: "Utah Utes", score: 95,
        players: [
          { name: "Jaxon Johnson", min: 13, pts: 9, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 2.34, zScores: { pts: 0.241, reb: -0.422, ast: -0.292, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.488, ftImpact: 0, to: 0.826 } },
          { name: "Fynn Schott", min: 25, pts: 12, reb: 12, ast: 0, stl: 2, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 10, composite: 0.26, zScores: { pts: 0.691, reb: 3.188, ast: -0.789, stl: 1.222, blk: 0.943, tpm: -0.648, fgImpact: 0.905, ftImpact: -4.261, to: -0.991 } },
          { name: "Jackson Holcombe", min: 25, pts: 15, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 9, ftm: 5, fta: 10, composite: -0.47, zScores: { pts: 1.141, reb: -0.061, ast: 1.698, stl: 0.241, blk: -0.465, tpm: -0.648, fgImpact: 0.559, ftImpact: -2.857, to: -0.082 } },
          { name: "Trey Campbell", min: 41, pts: 12, reb: 9, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 15, ftm: 1, fta: 2, composite: 2.03, zScores: { pts: 0.691, reb: 2.105, ast: 1.698, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: -1.731, ftImpact: -0.571, to: -0.082 } },
          { name: "Taison Chatman", min: 35, pts: 20, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 5, fgm: 7, fga: 15, ftm: 1, fta: 2, composite: 6.24, zScores: { pts: 1.89, reb: -0.061, ast: 0.703, stl: 0.241, blk: 0.943, tpm: 3.309, fgImpact: -0.133, ftImpact: -0.571, to: -0.082 } },
          { name: "Zati Loubaki", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.808, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0.417, ftImpact: 0, to: 0.826 } },
          { name: "Alec Anigbata", min: 26, pts: 4, reb: 7, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -0.64, zScores: { pts: -0.508, reb: 1.383, ast: -0.292, stl: -0.739, blk: 0.943, tpm: -0.648, fgImpact: -0.692, ftImpact: 0, to: -0.082 } },
          { name: "Malek Gomma", min: 7, pts: 0, reb: 5, ast: 2, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 1.55, zScores: { pts: -1.108, reb: 0.661, ast: 0.206, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Lucas Langarita", min: 24, pts: 12, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 4, fga: 8, ftm: 0, fta: 2, composite: -1.12, zScores: { pts: 0.691, reb: -0.422, ast: -0.789, stl: -0.739, blk: -0.465, tpm: 2.517, fgImpact: 0.142, ftImpact: -1.975, to: -0.082 } },
          { name: "Styles Clemmons", min: 7, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 6, composite: -6.48, zScores: { pts: -0.508, reb: -0.783, ast: 0.206, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.346, ftImpact: -3.118, to: -0.082 } },
          { name: "TJ Burch", min: 11, pts: 5, reb: 0, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 6, ftm: 1, fta: 2, composite: -5.35, zScores: { pts: -0.358, reb: -1.144, ast: -0.789, stl: 1.222, blk: -0.465, tpm: -0.648, fgImpact: -0.692, ftImpact: -0.571, to: -1.899 } }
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
          { name: "London Jemison", min: 15, pts: 5, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -2.27, zScores: { pts: -0.358, reb: -0.422, ast: -0.789, stl: 0.241, blk: -0.465, tpm: 0.143, fgImpact: 0.453, ftImpact: -0.988, to: -0.082 } },
          { name: "Drew Fielder", min: 28, pts: 7, reb: 9, ast: 3, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 3, composite: -0.15, zScores: { pts: -0.058, reb: 2.105, ast: 0.703, stl: -0.739, blk: -0.465, tpm: 0.143, fgImpact: -0.692, ftImpact: -0.155, to: -0.991 } },
          { name: "Brandon Garrison", min: 23, pts: 10, reb: 9, ast: 0, stl: 1, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: 1.77, zScores: { pts: 0.391, reb: 2.105, ast: -0.789, stl: 0.241, blk: 0.943, tpm: 0.935, fgImpact: 0.905, ftImpact: -1.975, to: -0.991 } },
          { name: "Anderson Diaz", min: 28, pts: 21, reb: 2, ast: 2, stl: 4, blk: 0, to: 2, tpm: 3, fgm: 8, fga: 18, ftm: 2, fta: 2, composite: 5.63, zScores: { pts: 2.04, reb: -0.422, ast: 0.206, stl: 3.184, blk: -0.465, tpm: 1.726, fgImpact: -0.479, ftImpact: 0.832, to: -0.991 } },
          { name: "Aden Holloway", min: 35, pts: 22, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 16, ftm: 3, fta: 3, composite: 6.83, zScores: { pts: 2.19, reb: -0.422, ast: 1.201, stl: 0.241, blk: -0.465, tpm: 1.726, fgImpact: 0.284, ftImpact: 1.249, to: 0.826 } },
          { name: "Jamarion Davis-Fleming", min: 17, pts: 0, reb: 1, ast: 1, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -1.108, reb: -0.783, ast: -0.292, stl: -0.739, blk: 2.351, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.082 } },
          { name: "Jaxon Richardson", min: 15, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.54, zScores: { pts: -1.108, reb: 1.383, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: 0, ftImpact: 0, to: 0.826 } },
          { name: "Qayden Samuels", min: 26, pts: 17, reb: 11, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 12, ftm: 4, fta: 4, composite: 8.16, zScores: { pts: 1.44, reb: 2.827, ast: 1.201, stl: 1.222, blk: -0.465, tpm: 0.143, fgImpact: 0.213, ftImpact: 1.665, to: -0.082 } },
          { name: "Cole Cloer", min: 13, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.9, zScores: { pts: -1.108, reb: -0.783, ast: -0.789, stl: -0.739, blk: -0.465, tpm: -0.648, fgImpact: -0.382, ftImpact: 0, to: -0.991 } }
        ]
      }
    }
    ]
  },
    "2026-12-30": {
    games: [
      {
      id: "401918098",
      line: "Duke Blue Devils 80 @ Georgia Tech Yellow Jackets 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Duke", name: "Duke Blue Devils", score: 80,
        players: [
          { name: "Dame Sarr", min: 21, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -3.25, zScores: { pts: -0.525, reb: 0.296, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.196, ftImpact: 0, to: -0.774 } },
          { name: "Cameron Williams", min: 23, pts: 8, reb: 8, ast: 0, stl: 0, blk: 4, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 5.64, zScores: { pts: 0.061, reb: 1.716, ast: -0.747, stl: -0.709, blk: 4.206, tpm: 0.845, fgImpact: 0.232, ftImpact: 0, to: 0.041 } },
          { name: "Joaquim Boumtje Boumtje", min: 31, pts: 28, reb: 9, ast: 2, stl: 3, blk: 4, to: 0, tpm: 2, fgm: 7, fga: 9, ftm: 12, fta: 18, composite: 14.2, zScores: { pts: 2.991, reb: 2.071, ast: 0.285, stl: 2.372, blk: 4.206, tpm: 0.845, fgImpact: 2.295, ftImpact: -1.721, to: 0.857 } },
          { name: "John Blackwell", min: 26, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 3, fga: 13, ftm: 0, fta: 0, composite: -2.2, zScores: { pts: 0.207, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: -2.225, ftImpact: 0, to: 0.041 } },
          { name: "Cayden Boozer", min: 30, pts: 5, reb: 4, ast: 5, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: 0.85, zScores: { pts: -0.379, reb: 0.296, ast: 1.832, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.898, ftImpact: 0, to: 0.041 } },
          { name: "Drew Scharnowski", min: 7, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.08, zScores: { pts: -1.111, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Sebastian Wilkins", min: 18, pts: 5, reb: 10, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 3, fta: 3, composite: -0.02, zScores: { pts: -0.379, reb: 2.426, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: 1.27, to: 0.041 } },
          { name: "Bryson Howard", min: 7, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -5.19, zScores: { pts: -0.672, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: -0.71, to: 0.857 } },
          { name: "Deron Rippey Jr.", min: 17, pts: 12, reb: 2, ast: 2, stl: 0, blk: 1, to: 2, tpm: 3, fgm: 4, fga: 4, ftm: 1, fta: 3, composite: 1.2, zScores: { pts: 0.647, reb: -0.414, ast: 0.285, stl: -0.709, blk: 0.707, tpm: 1.594, fgImpact: 1.713, ftImpact: -1.844, to: -0.774 } },
          { name: "Caleb Foster", min: 20, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 10, ftm: 0, fta: 0, composite: -2.76, zScores: { pts: -0.232, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -1.951, ftImpact: 0, to: 0.041 } }
        ]
      },
      home: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: 60,
        players: [
          { name: "Victor Valdes", min: 19, pts: 0, reb: 2, ast: 6, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -1.111, reb: -0.414, ast: 2.348, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.755, ftImpact: 0, to: -0.774 } },
          { name: "Jackson Fields", min: 28, pts: 0, reb: 6, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -2.41, zScores: { pts: -1.111, reb: 1.006, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -1.755, ftImpact: 0, to: 0.857 } },
          { name: "Jackson McVey", min: 22, pts: 6, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: -0.4, zScores: { pts: -0.232, reb: -0.769, ast: -0.747, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.934, ftImpact: 0, to: 0.041 } },
          { name: "Kaiden Bailey", min: 19, pts: 5, reb: 3, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.55, zScores: { pts: -0.379, reb: -0.059, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.547, ftImpact: 0, to: -0.774 } },
          { name: "Kam Craft", min: 26, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -2.65, zScores: { pts: -0.672, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -1.326, ftImpact: 0, to: 0.041 } },
          { name: "Ilja Kurucs", min: 14, pts: 7, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: -1.28, zScores: { pts: -0.086, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.934, ftImpact: -0.71, to: 0.857 } },
          { name: "Moustapha Diop", min: 14, pts: 0, reb: 3, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.74, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.857 } },
          { name: "Tylis Jordan", min: 27, pts: 19, reb: 4, ast: 2, stl: 0, blk: 2, to: 1, tpm: 3, fgm: 5, fga: 8, ftm: 6, fta: 7, composite: 7.55, zScores: { pts: 1.672, reb: 0.296, ast: 0.285, stl: -0.709, blk: 1.874, tpm: 1.594, fgImpact: 1.088, ftImpact: 1.407, to: 0.041 } },
          { name: "Cole Kirouac", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Nasir Whitlock", min: 25, pts: 20, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 18, ftm: 2, fta: 3, composite: 1.35, zScores: { pts: 1.819, reb: -1.124, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: -0.084, ftImpact: -0.287, to: 0.041 } },
          { name: "Kayden Allen", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401920581",
      line: "St. John's Red Storm 58 @ Providence Friars 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StJon", name: "St. John's Red Storm", score: 58,
        players: [
          { name: "Ruben Prey", min: 28, pts: 7, reb: 7, ast: 1, stl: 3, blk: 1, to: 2, tpm: 0, fgm: 1, fga: 7, ftm: 5, fta: 6, composite: 2, zScores: { pts: -0.086, reb: 1.361, ast: -0.231, stl: 2.372, blk: 0.707, tpm: -0.654, fgImpact: -1.677, ftImpact: 0.983, to: -0.774 } },
          { name: "Keyshawn Hall", min: 29, pts: 9, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 15, ftm: 3, fta: 4, composite: -3.78, zScores: { pts: 0.207, reb: 0.296, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -2.927, ftImpact: 0.137, to: 0.041 } },
          { name: "Quinn Ellis", min: 36, pts: 14, reb: 6, ast: 3, stl: 2, blk: 1, to: 4, tpm: 1, fgm: 5, fga: 8, ftm: 3, fta: 4, composite: 3.71, zScores: { pts: 0.94, reb: 1.006, ast: 0.8, stl: 1.345, blk: 0.707, tpm: 0.096, fgImpact: 1.088, ftImpact: 0.137, to: -2.406 } },
          { name: "Tounde Yessoufou", min: 33, pts: 10, reb: 5, ast: 0, stl: 3, blk: 1, to: 1, tpm: 1, fgm: 4, fga: 15, ftm: 1, fta: 2, composite: 0.62, zScores: { pts: 0.354, reb: 0.651, ast: -0.747, stl: 2.372, blk: 0.707, tpm: 0.096, fgImpact: -2.148, ftImpact: -0.71, to: 0.041 } },
          { name: "Ian Jackson", min: 19, pts: 8, reb: 1, ast: 0, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 10, ftm: 1, fta: 1, composite: -2, zScores: { pts: 0.061, reb: -0.769, ast: -0.747, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -1.172, ftImpact: 0.423, to: -0.774 } },
          { name: "Babacar Sane", min: 11, pts: 0, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.49, zScores: { pts: -1.111, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: -1.59 } },
          { name: "Reed Bailey", min: 19, pts: 4, reb: 9, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 4, fta: 5, composite: 1.07, zScores: { pts: -0.525, reb: 2.071, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0.56, to: 0.857 } },
          { name: "Lefteris Liotopoulos", min: 13, pts: 6, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 4, fta: 4, composite: -0.26, zScores: { pts: -0.232, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: 1.693, to: 0.857 } },
          { name: "Avery Brown", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -5.46, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.041 } },
          { name: "Kyle Cuffe Jr.", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "Prov", name: "Providence Friars", score: 79,
        players: [
          { name: "Arrinten Page", min: 25, pts: 17, reb: 10, ast: 2, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 7, fga: 10, ftm: 2, fta: 3, composite: 3.3, zScores: { pts: 1.379, reb: 2.426, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 1.944, ftImpact: -0.287, to: -2.406 } },
          { name: "Malik Mack", min: 36, pts: 12, reb: 6, ast: 7, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 2, composite: 3.59, zScores: { pts: 0.647, reb: 1.006, ast: 2.863, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: 0.386, ftImpact: -2.267, to: -0.774 } },
          { name: "Miles Byrd", min: 17, pts: 6, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.85, zScores: { pts: -0.232, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.154, ftImpact: 0, to: 0.041 } },
          { name: "Derek Simpson", min: 36, pts: 15, reb: 1, ast: 8, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 6.31, zScores: { pts: 1.086, reb: -0.769, ast: 3.379, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: 1.088, ftImpact: 0.847, to: -0.774 } },
          { name: "Joe Pinion", min: 29, pts: 10, reb: 3, ast: 0, stl: 2, blk: 1, to: 5, tpm: 3, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: -1.21, zScores: { pts: 0.354, reb: -0.059, ast: -0.747, stl: 1.345, blk: 0.707, tpm: 1.594, fgImpact: -0.47, ftImpact: -0.71, to: -3.222 } },
          { name: "Jacob Bannarbie", min: 6, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.51, zScores: { pts: -0.965, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: -0.71, to: 0.857 } },
          { name: "Elijah Saunders", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Samson Aletan", min: 9, pts: 5, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.25, zScores: { pts: -0.379, reb: -0.769, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: 0.423, to: 0.857 } },
          { name: "Devin Vanterpool", min: 26, pts: 12, reb: 7, ast: 0, stl: 3, blk: 4, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 9.88, zScores: { pts: 0.647, reb: 1.361, ast: -0.747, stl: 2.372, blk: 4.206, tpm: 0.845, fgImpact: 0.309, ftImpact: 0.847, to: 0.041 } },
          { name: "Ryan Mela", min: 13, pts: 1, reb: 0, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 1, fta: 2, composite: -4.13, zScores: { pts: -0.965, reb: -1.124, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: -0.71, to: 0.041 } }
        ]
      }
    },
      {
      id: "401921892",
      line: "USC Trojans 76 @ Purdue Boilermakers 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "USC", name: "USC Trojans", score: 76,
        players: [
          { name: "Adonis Ratliff", min: 9, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.9, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0, to: 0.857 } },
          { name: "Jacob Cofie", min: 36, pts: 8, reb: 9, ast: 2, stl: 2, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 9, ftm: 1, fta: 4, composite: 2.79, zScores: { pts: 0.061, reb: 2.071, ast: 0.285, stl: 1.345, blk: 1.874, tpm: 0.096, fgImpact: -0.821, ftImpact: -2.977, to: 0.857 } },
          { name: "Darius Ratliff", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.05, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: -0.774 } },
          { name: "Alijah Arenas", min: 27, pts: 12, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 3, fga: 10, ftm: 6, fta: 6, composite: -0.16, zScores: { pts: 0.647, reb: 0.651, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.172, ftImpact: 2.54, to: -0.774 } },
          { name: "Rodney Rice", min: 38, pts: 42, reb: 2, ast: 5, stl: 1, blk: 0, to: 1, tpm: 6, fgm: 16, fga: 30, ftm: 4, fta: 6, composite: 11.57, zScores: { pts: 5.042, reb: -0.414, ast: 1.832, stl: 0.318, blk: -0.459, tpm: 3.842, fgImpact: 1.938, ftImpact: -0.574, to: 0.041 } },
          { name: "Christian Collins", min: 19, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -0.672, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Jalen Cox", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "KJ Lewis", min: 30, pts: 2, reb: 4, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -1.93, zScores: { pts: -0.818, reb: 0.296, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: -1.133, to: 0.857 } },
          { name: "Jadis Jones", min: 29, pts: 7, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 1, fta: 2, composite: -1.42, zScores: { pts: -0.086, reb: 0.296, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.583, ftImpact: -0.71, to: 0.041 } }
        ]
      },
      home: {
        abbr: "Pur", name: "Purdue Boilermakers", score: 81,
        players: [
          { name: "Caden Pierce", min: 30, pts: 8, reb: 8, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 2, ftm: 4, fta: 4, composite: 1.5, zScores: { pts: 0.061, reb: 1.716, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.856, ftImpact: 1.693, to: -0.774 } },
          { name: "Daniel Jacobsen", min: 34, pts: 19, reb: 7, ast: 3, stl: 0, blk: 4, to: 2, tpm: 0, fgm: 7, fga: 7, ftm: 5, fta: 8, composite: 7.62, zScores: { pts: 1.672, reb: 1.361, ast: 0.8, stl: -0.709, blk: 4.206, tpm: -0.654, fgImpact: 2.997, ftImpact: -1.284, to: -0.774 } },
          { name: "Luke Ertel", min: 31, pts: 16, reb: 0, ast: 5, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 13, ftm: 5, fta: 5, composite: 1.76, zScores: { pts: 1.233, reb: -1.124, ast: 1.832, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.667, ftImpact: 2.117, to: -1.59 } },
          { name: "C.J. Cox", min: 26, pts: 2, reb: 8, ast: 2, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -4.02, zScores: { pts: -0.818, reb: 1.716, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.976, ftImpact: 0, to: -2.406 } },
          { name: "Antione West Jr", min: 13, pts: 4, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -2.54, zScores: { pts: -0.525, reb: -0.059, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.154, ftImpact: -1.133, to: 0.041 } },
          { name: "Raleigh Burgess", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 1, composite: -2.65, zScores: { pts: -0.672, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0.423, to: 0.857 } },
          { name: "Omer Mayer", min: 9, pts: 2, reb: 0, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.68, zScores: { pts: -0.818, reb: -1.124, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0, to: 0.041 } },
          { name: "Jack Benter", min: 32, pts: 16, reb: 3, ast: 3, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 0, fta: 1, composite: 4.28, zScores: { pts: 1.233, reb: -0.059, ast: 0.8, stl: -0.709, blk: -0.459, tpm: 2.343, fgImpact: 2.218, ftImpact: -1.133, to: 0.041 } },
          { name: "Gicarri Harris", min: 19, pts: 11, reb: 2, ast: 1, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 4, fta: 4, composite: 1.92, zScores: { pts: 0.5, reb: -0.414, ast: -0.231, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: 0.232, ftImpact: 1.693, to: 0.041 } }
        ]
      }
    },
      {
      id: "401926066",
      line: "New Haven Chargers 53 @ Nebraska Cornhuskers 93 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "NHVN", name: "New Haven Chargers", score: 53,
        players: [

        ]
      },
      home: {
        abbr: "Nebras", name: "Nebraska Cornhuskers", score: 93,
        players: [
          { name: "Braden Frager", min: 28, pts: 31, reb: 8, ast: 3, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 13, fga: 19, ftm: 0, fta: 0, composite: 13.22, zScores: { pts: 3.43, reb: 1.716, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 3.092, fgImpact: 3.461, ftImpact: 0, to: 0.857 } },
          { name: "Boden Kapke", min: 20, pts: 11, reb: 11, ast: 2, stl: 3, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: 8.15, zScores: { pts: 0.5, reb: 2.781, ast: 0.285, stl: 2.372, blk: -0.459, tpm: 0.845, fgImpact: 1.362, ftImpact: 0.423, to: 0.041 } },
          { name: "Pryce Sandfort", min: 25, pts: 12, reb: 4, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 3.03, zScores: { pts: 0.647, reb: 0.296, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: -0.744, ftImpact: 0, to: 0.857 } },
          { name: "Cale Jacobsen", min: 21, pts: 8, reb: 0, ast: 5, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 3.78, zScores: { pts: 0.061, reb: -1.124, ast: 1.832, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.934, ftImpact: 0.847, to: 0.857 } },
          { name: "Trevan Leonhardt", min: 18, pts: 2, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -0.91, zScores: { pts: -0.818, reb: -0.414, ast: -0.231, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: -0.702, ftImpact: 0.847, to: 0.041 } },
          { name: "Leo Curtis", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Will Cooper", min: 4, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Damon Wilkinson", min: 15, pts: 6, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.05, zScores: { pts: -0.232, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.583, ftImpact: 0, to: 0.041 } },
          { name: "Sam Orme", min: 15, pts: 6, reb: 0, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.25, zScores: { pts: -0.232, reb: -1.124, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 0.845, fgImpact: 0.154, ftImpact: 0, to: 0.857 } },
          { name: "Kadyn Betts", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Colin Rice", min: 7, pts: 2, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.16, zScores: { pts: -0.818, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Connor Essegian", min: 20, pts: 15, reb: 1, ast: 5, stl: 0, blk: 1, to: 1, tpm: 3, fgm: 6, fga: 10, ftm: 0, fta: 1, composite: 3.81, zScores: { pts: 1.086, reb: -0.769, ast: 1.832, stl: -0.709, blk: 0.707, tpm: 1.594, fgImpact: 1.165, ftImpact: -1.133, to: 0.041 } },
          { name: "Taj DeGourville", min: 19, pts: 0, reb: 5, ast: 7, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: 2.65, zScores: { pts: -1.111, reb: 0.651, ast: 2.863, stl: 2.372, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.041 } }
        ]
      }
    },
      {
      id: "401925736",
      line: "Toledo Rockets 61 @ Michigan Wolverines 86 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "TOL", name: "Toledo Rockets", score: 61,
        players: [

        ]
      },
      home: {
        abbr: "Mich", name: "Michigan Wolverines", score: 86,
        players: [
          { name: "Quinn Costello", min: 24, pts: 11, reb: 7, ast: 0, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 0, fta: 0, composite: 1.4, zScores: { pts: 0.5, reb: 1.361, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: -0.667, ftImpact: 0, to: 0.857 } },
          { name: "Moustapha Thiam", min: 24, pts: 14, reb: 3, ast: 1, stl: 0, blk: 3, to: 1, tpm: 1, fgm: 6, fga: 10, ftm: 1, fta: 2, composite: 3.57, zScores: { pts: 0.94, reb: -0.059, ast: -0.231, stl: -0.709, blk: 3.04, tpm: 0.096, fgImpact: 1.165, ftImpact: -0.71, to: 0.041 } },
          { name: "Roddy Gayle Jr.", min: 22, pts: 7, reb: 4, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 0.1, zScores: { pts: -0.086, reb: 0.296, ast: 0.285, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.934, ftImpact: -0.71, to: 0.041 } },
          { name: "Trey McKenney", min: 33, pts: 16, reb: 9, ast: 5, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 9, ftm: 4, fta: 4, composite: 6.68, zScores: { pts: 1.233, reb: 2.071, ast: 1.832, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.737, ftImpact: 1.693, to: -1.59 } },
          { name: "Elliot Cadeau", min: 33, pts: 16, reb: 3, ast: 11, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 10, ftm: 6, fta: 7, composite: 5.51, zScores: { pts: 1.233, reb: -0.059, ast: 4.926, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.386, ftImpact: 1.407, to: -1.59 } },
          { name: "Oscar Goodman", min: 10, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.86, zScores: { pts: -0.525, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.505, ftImpact: 0, to: 0.857 } },
          { name: "Harrison Hochberg", min: 2, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.81, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0.847, to: 0.857 } },
          { name: "Jalen Reed", min: 11, pts: 4, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.61, zScores: { pts: -0.525, reb: -0.414, ast: 0.285, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.856, ftImpact: 0, to: 0.041 } },
          { name: "Marcus Moller", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.58, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.774 } },
          { name: "Ricky Liburd", min: 23, pts: 4, reb: 10, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: 2.89, zScores: { pts: -0.525, reb: 2.426, ast: -0.747, stl: 0.318, blk: 1.874, tpm: -0.654, fgImpact: 0.154, ftImpact: 0, to: 0.041 } },
          { name: "Malachi Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.27, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Howard Eisley Jr.", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Kenny Noland", min: 12, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: 0.061, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.583, ftImpact: 0, to: 0.041 } }
        ]
      }
    },
      {
      id: "401927750",
      line: "Temple Owls 59 @ Rice Owls 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tem", name: "Temple Owls", score: 59,
        players: [
          { name: "Mohamed Keita", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Dallis Dillard", min: 24, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 0.05, zScores: { pts: 0.061, reb: -0.414, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.232, ftImpact: 0.847, to: 0.857 } },
          { name: "Gavin Griffiths", min: 33, pts: 5, reb: 4, ast: 1, stl: 1, blk: 3, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 2, fta: 3, composite: 1.22, zScores: { pts: -0.379, reb: 0.296, ast: -0.231, stl: 0.318, blk: 3.04, tpm: 0.096, fgImpact: -1.677, ftImpact: -0.287, to: 0.041 } },
          { name: "Cam Scott", min: 35, pts: 10, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 11, ftm: 2, fta: 2, composite: 0.99, zScores: { pts: 0.354, reb: 1.006, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -1.523, ftImpact: 0.847, to: 0.857 } },
          { name: "Derrian Ford", min: 35, pts: 14, reb: 4, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 6, fga: 12, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: 0.94, reb: 0.296, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.463, ftImpact: 0, to: -1.59 } },
          { name: "Edwin Suarez Jr.", min: 23, pts: 8, reb: 8, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 4, fta: 5, composite: 1.48, zScores: { pts: 0.061, reb: 1.716, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: 0.56, to: 0.041 } },
          { name: "Baboucarr Njie", min: 14, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 1, composite: -4.34, zScores: { pts: -0.525, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.154, ftImpact: -1.133, to: 0.857 } },
          { name: "Sir Issac Herron", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Jordan Marsh", min: 16, pts: 10, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 2, fta: 2, composite: -0.65, zScores: { pts: 0.354, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.042, ftImpact: 0.847, to: 0.857 } },
          { name: "Dez White", min: 11, pts: 0, reb: 3, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -1.88, zScores: { pts: -1.111, reb: -0.059, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "Rice", name: "Rice Owls", score: 60,
        players: [
          { name: "Eternity Eguagie", min: 30, pts: 11, reb: 6, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 5, fta: 6, composite: 1.23, zScores: { pts: 0.5, reb: 1.006, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.232, ftImpact: 0.983, to: 0.041 } },
          { name: "Jimmy Oladokun Jr.", min: 31, pts: 10, reb: 14, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 0, fta: 1, composite: -1.06, zScores: { pts: 0.354, reb: 3.846, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.035, ftImpact: -1.133, to: -1.59 } },
          { name: "Jaxson Thompson", min: 30, pts: 15, reb: 1, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 6, fga: 15, ftm: 3, fta: 4, composite: -3.48, zScores: { pts: 1.086, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.589, ftImpact: 0.137, to: -0.774 } },
          { name: "Carmelo Adkins", min: 23, pts: 2, reb: 6, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 2, composite: -5.23, zScores: { pts: -0.818, reb: 1.006, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: -2.267, to: 0.041 } },
          { name: "Dallas Hobbs", min: 30, pts: 13, reb: 4, ast: 0, stl: 1, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: 0.73, zScores: { pts: 0.793, reb: 0.296, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: 0.309, ftImpact: -1.42, to: 0.041 } },
          { name: "Zalan Flasar", min: 8, pts: 0, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.111, reb: -0.769, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Alexander Leeth", min: 10, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.857 } },
          { name: "Tristan Vukotic", min: 10, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.33, zScores: { pts: -0.672, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Kaiden Myers", min: 6, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.09, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "Bodey Howell", min: 4, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } },
          { name: "Cam Carroll", min: 18, pts: 4, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -1.56, zScores: { pts: -0.525, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0.847, to: 0.857 } }
        ]
      }
    },
      {
      id: "401918097",
      line: "Stanford Cardinal 49 @ Notre Dame Fighting Irish 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Stan", name: "Stanford Cardinal", score: 49,
        players: [
          { name: "Aidan Cammann", min: 24, pts: 8, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 1, composite: 0.48, zScores: { pts: 0.061, reb: 0.296, ast: -0.747, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: 0.232, ftImpact: -1.133, to: 0.041 } },
          { name: "Nick Townsend", min: 26, pts: 4, reb: 4, ast: 3, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -1.72, zScores: { pts: -0.525, reb: 0.296, ast: 0.8, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: -0.71, to: -1.59 } },
          { name: "Aziz Olajuwon", min: 19, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.16, zScores: { pts: -0.232, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -0.196, ftImpact: 0, to: 0.041 } },
          { name: "Julius Price", min: 29, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -5.83, zScores: { pts: -0.525, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.6, ftImpact: 0, to: -1.59 } },
          { name: "Christian Bliss", min: 16, pts: 4, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 1, composite: -4.31, zScores: { pts: -0.525, reb: -0.769, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.898, ftImpact: -1.133, to: 0.041 } },
          { name: "Drew Anderson", min: 7, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -4.34, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0, ftImpact: -2.267, to: 0.857 } },
          { name: "Kristers Skrinda", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Donavin Young", min: 17, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -2.44, zScores: { pts: -0.818, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0.847, to: 0.857 } },
          { name: "Evan Stinson", min: 26, pts: 14, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 7, fga: 14, ftm: 0, fta: 0, composite: 0.09, zScores: { pts: 0.94, reb: -0.414, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.541, ftImpact: 0, to: 0.041 } },
          { name: "Tallis Toure", min: 2, pts: 1, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -4.51, zScores: { pts: -0.965, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: -0.71, to: 0.857 } },
          { name: "Myles Jones", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.65, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Elias Obenyah", min: 15, pts: 2, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -0.818, reb: -0.414, ast: -0.747, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.041 } },
          { name: "Isaiah Rogers", min: 12, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.79, zScores: { pts: -0.525, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.505, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "ND", name: "Notre Dame Fighting Irish", score: 60,
        players: [
          { name: "Brady Koehler", min: 31, pts: 17, reb: 9, ast: 2, stl: 1, blk: 0, to: 2, tpm: 2, fgm: 7, fga: 15, ftm: 1, fta: 2, composite: 3.14, zScores: { pts: 1.379, reb: 2.071, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.19, ftImpact: -0.71, to: -0.774 } },
          { name: "Logan Duncomb", min: 7, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "Braeden Smith", min: 33, pts: 9, reb: 3, ast: 6, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 8, ftm: 1, fta: 1, composite: 4.53, zScores: { pts: 0.207, reb: -0.059, ast: 2.348, stl: 2.372, blk: -0.459, tpm: -0.654, fgImpact: 0.309, ftImpact: 0.423, to: 0.041 } },
          { name: "Braeden Shrewsberry", min: 33, pts: 19, reb: 6, ast: 1, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 7, fga: 15, ftm: 2, fta: 2, composite: 4.37, zScores: { pts: 1.672, reb: 1.006, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 1.594, fgImpact: 0.19, ftImpact: 0.847, to: -1.59 } },
          { name: "Logan Imes", min: 28, pts: 5, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 3, fta: 3, composite: -1.39, zScores: { pts: -0.379, reb: -0.059, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -1.677, ftImpact: 1.27, to: 0.857 } },
          { name: "Bryce Ruglass Dortch", min: 26, pts: 7, reb: 11, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 1, composite: 3.04, zScores: { pts: -0.086, reb: 2.781, ast: -0.747, stl: -0.709, blk: 1.874, tpm: -0.654, fgImpact: 0.934, ftImpact: 0.423, to: -0.774 } },
          { name: "Yoro Diallo", min: 12, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.21, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Gan-Erdene Solongo", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Nick Shrewsberry", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Devin Brown", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Brady Stevens", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Jonathan Sanderson", min: 20, pts: 3, reb: 3, ast: 0, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 6, ftm: 1, fta: 2, composite: -4.87, zScores: { pts: -0.672, reb: -0.059, ast: -0.747, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: -0.71, to: -1.59 } }
        ]
      }
    },
      {
      id: "401921891",
      line: "Oregon Ducks 76 @ Ohio State Buckeyes 94 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Oreg", name: "Oregon Ducks", score: 76,
        players: [
          { name: "Dwayne Aristode", min: 27, pts: 4, reb: 4, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.6, zScores: { pts: -0.525, reb: 0.296, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.547, ftImpact: 0, to: -0.774 } },
          { name: "Andrew Meadow", min: 30, pts: 12, reb: 2, ast: 3, stl: 0, blk: 1, to: 2, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.96, zScores: { pts: 0.647, reb: -0.414, ast: 0.8, stl: -0.709, blk: 0.707, tpm: 0.845, fgImpact: 1.011, ftImpact: 0.847, to: -0.774 } },
          { name: "Malique Ewin", min: 18, pts: 5, reb: 5, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 3, fta: 4, composite: -3.34, zScores: { pts: -0.379, reb: 0.651, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: 0.137, to: -1.59 } },
          { name: "Tyrone Riley IV", min: 30, pts: 12, reb: 6, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 4, fga: 11, ftm: 2, fta: 3, composite: -0.19, zScores: { pts: 0.647, reb: 1.006, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -0.744, ftImpact: -0.287, to: -0.774 } },
          { name: "Fred Payne", min: 32, pts: 23, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 8, fga: 13, ftm: 3, fta: 3, composite: 7.15, zScores: { pts: 2.258, reb: -0.059, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: 1.671, ftImpact: 1.27, to: 0.041 } },
          { name: "Seven Spurlock", min: 7, pts: 5, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.71, zScores: { pts: -0.379, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.856, ftImpact: 0, to: 0.041 } },
          { name: "Pharaoh Compton", min: 13, pts: 0, reb: 3, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.99, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "Sean Stewart", min: 22, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -0.232, reb: 0.651, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.232, ftImpact: 0, to: 0.041 } },
          { name: "Wei Lin", min: 15, pts: 7, reb: 1, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -1.96, zScores: { pts: -0.086, reb: -0.769, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.898, ftImpact: 0.847, to: -0.774 } },
          { name: "Jerry Easter II", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.57, zScores: { pts: -0.818, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: 94,
        players: [
          { name: "Andrija Jelavic", min: 34, pts: 9, reb: 7, ast: 4, stl: 3, blk: 2, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 1, fta: 2, composite: 5.65, zScores: { pts: 0.207, reb: 1.361, ast: 1.316, stl: 2.372, blk: 1.874, tpm: -0.654, fgImpact: 0.66, ftImpact: -0.71, to: -0.774 } },
          { name: "Anthony Thompson", min: 37, pts: 11, reb: 3, ast: 4, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 3.59, zScores: { pts: 0.5, reb: -0.059, ast: 1.316, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: 1.362, ftImpact: 0, to: 0.041 } },
          { name: "Amare Bynum", min: 31, pts: 21, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 8, fga: 11, ftm: 4, fta: 7, composite: 2.8, zScores: { pts: 1.965, reb: -0.414, ast: 0.8, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 2.373, ftImpact: -1.707, to: 0.857 } },
          { name: "Justin Pippen", min: 30, pts: 14, reb: 5, ast: 8, stl: 6, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 7, fta: 10, composite: 10.01, zScores: { pts: 0.94, reb: 0.651, ast: 3.379, stl: 5.454, blk: -0.459, tpm: 0.096, fgImpact: -0.47, ftImpact: -0.437, to: 0.857 } },
          { name: "John Mobley Jr.", min: 37, pts: 30, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 7, fgm: 10, fga: 17, ftm: 3, fta: 3, composite: 8.54, zScores: { pts: 3.284, reb: -0.769, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 4.591, fgImpact: 1.825, ftImpact: 1.27, to: -0.774 } },
          { name: "Lee Aaliya", min: 10, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.87, zScores: { pts: -0.232, reb: -0.059, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.856, ftImpact: 0.847, to: 0.857 } },
          { name: "Ivan Njegovan", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "Jimmie Williams", min: 5, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -5.11, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "LJ Smith", min: 10, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.46, zScores: { pts: -0.672, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Curtis Givens III", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401920580",
      line: "Seton Hall Pirates 64 @ DePaul Blue Demons 73 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Seton", name: "Seton Hall Pirates", score: 64,
        players: [
          { name: "Devin Williams", min: 20, pts: 3, reb: 3, ast: 0, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: 1.24, zScores: { pts: -0.672, reb: -0.059, ast: -0.747, stl: -0.709, blk: 4.206, tpm: -0.654, fgImpact: -0.274, ftImpact: -0.71, to: 0.857 } },
          { name: "Mihailo Petrovic", min: 23, pts: 9, reb: 0, ast: 6, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 4, ftm: 0, fta: 0, composite: 1.3, zScores: { pts: 0.207, reb: -1.124, ast: 2.348, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 1.713, ftImpact: 0, to: -0.774 } },
          { name: "Roddie Anderson III", min: 30, pts: 12, reb: 5, ast: 1, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 12, ftm: 1, fta: 2, composite: 0.25, zScores: { pts: 0.647, reb: 0.651, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.316, ftImpact: -0.71, to: -0.774 } },
          { name: "Elijah Fisher", min: 24, pts: 9, reb: 4, ast: 0, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 3, fta: 4, composite: -1.07, zScores: { pts: 0.207, reb: 0.296, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 1.284, ftImpact: 0.137, to: -1.59 } },
          { name: "Rodney Brown Jr.", min: 35, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 3, tpm: 2, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -2.82, zScores: { pts: -0.232, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: -0.898, ftImpact: 0, to: -1.59 } },
          { name: "Ilay Dolinski", min: 4, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 4, fta: 4, composite: -1.31, zScores: { pts: -0.525, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 1.693, to: 0.857 } },
          { name: "Terry Copeland Jr.", min: 16, pts: 9, reb: 1, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 2, composite: -3.04, zScores: { pts: 0.207, reb: -0.769, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 1.362, ftImpact: -0.71, to: -1.59 } },
          { name: "Mayar Wol", min: 16, pts: 6, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.06, zScores: { pts: -0.232, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -0.196, ftImpact: 0, to: 0.857 } },
          { name: "Kareem Thomas", min: 5, pts: 0, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Trey Parker", min: 13, pts: 2, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -1.58, zScores: { pts: -0.818, reb: -0.059, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.702, ftImpact: 0.847, to: 0.041 } },
          { name: "Del Jones", min: 14, pts: 4, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 4, fta: 4, composite: -0.66, zScores: { pts: -0.525, reb: -1.124, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 1.693, to: 0.857 } }
        ]
      },
      home: {
        abbr: "DeP", name: "DePaul Blue Demons", score: 73,
        players: [
          { name: "Magoon Gwath", min: 18, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.39, zScores: { pts: -0.525, reb: -0.769, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.547, ftImpact: 0, to: 0.857 } },
          { name: "Noah Meeusen", min: 25, pts: 4, reb: 7, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 2, fta: 2, composite: 1.22, zScores: { pts: -0.525, reb: 1.361, ast: 0.8, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: 0.847, to: 0.857 } },
          { name: "Brandon Maclin", min: 35, pts: 6, reb: 3, ast: 7, stl: 4, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: 2.05, zScores: { pts: -0.232, reb: -0.059, ast: 2.863, stl: 3.4, blk: -0.459, tpm: -0.654, fgImpact: -1.249, ftImpact: 0.847, to: -2.406 } },
          { name: "Koree Cotton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.82, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.041 } },
          { name: "Layden Blocker", min: 34, pts: 18, reb: 4, ast: 6, stl: 2, blk: 0, to: 3, tpm: 3, fgm: 5, fga: 8, ftm: 5, fta: 5, composite: 8.26, zScores: { pts: 1.526, reb: 0.296, ast: 2.348, stl: 1.345, blk: -0.459, tpm: 1.594, fgImpact: 1.088, ftImpact: 2.117, to: -1.59 } },
          { name: "Theo Pierre-Justin", min: 25, pts: 17, reb: 7, ast: 1, stl: 0, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 7, ftm: 1, fta: 1, composite: 6.37, zScores: { pts: 1.379, reb: 1.361, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 2.343, fgImpact: 2.218, ftImpact: 0.423, to: 0.041 } },
          { name: "Fabian Flores", min: 22, pts: 13, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 1, fta: 2, composite: 3.59, zScores: { pts: 0.793, reb: 0.296, ast: -0.231, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 2.218, ftImpact: -0.71, to: 0.857 } },
          { name: "Ade Popoola", min: 13, pts: 8, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.87, zScores: { pts: 0.061, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -1.172, ftImpact: 0, to: 0.857 } },
          { name: "Kruz McClure", min: 25, pts: 3, reb: 1, ast: 4, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 1, fta: 2, composite: -2.45, zScores: { pts: -0.672, reb: -0.769, ast: 1.316, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.677, ftImpact: -0.71, to: 0.857 } }
        ]
      }
    },
      {
      id: "401918096",
      line: "California Golden Bears 62 @ North Carolina Tar Heels 79 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Cal", name: "California Golden Bears", score: 62,
        players: [
          { name: "Jake Wilkins", min: 21, pts: 7, reb: 4, ast: 0, stl: 3, blk: 3, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 2.91, zScores: { pts: -0.086, reb: 0.296, ast: -0.747, stl: 2.372, blk: 3.04, tpm: 0.096, fgImpact: -0.47, ftImpact: 0, to: -1.59 } },
          { name: "Sammie Yeanay", min: 22, pts: 6, reb: 3, ast: 2, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 10, ftm: 0, fta: 0, composite: -0.09, zScores: { pts: -0.232, reb: -0.059, ast: 0.285, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -1.172, ftImpact: 0, to: 0.857 } },
          { name: "Lee Dort", min: 18, pts: 2, reb: 5, ast: 0, stl: 3, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.24, zScores: { pts: -0.818, reb: 0.651, ast: -0.747, stl: 2.372, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: 0, to: 0.041 } },
          { name: "Nojus Indrusaitis", min: 28, pts: 10, reb: 3, ast: 0, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 2, fga: 16, ftm: 5, fta: 6, composite: -3.99, zScores: { pts: 0.354, reb: -0.059, ast: -0.747, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: -4.057, ftImpact: 0.983, to: -1.59 } },
          { name: "Jordan Ross", min: 21, pts: 1, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 4, ftm: 1, fta: 2, composite: -4.47, zScores: { pts: -0.965, reb: -0.414, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.404, ftImpact: -0.71, to: 0.041 } },
          { name: "Dominykas Daubaris", min: 22, pts: 15, reb: 5, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 3.2, zScores: { pts: 1.086, reb: 0.651, ast: -0.747, stl: -0.709, blk: 1.874, tpm: -0.654, fgImpact: 1.516, ftImpact: 0.137, to: 0.041 } },
          { name: "Michael Cooper", min: 30, pts: 11, reb: 4, ast: 0, stl: 2, blk: 0, to: 1, tpm: 3, fgm: 4, fga: 20, ftm: 0, fta: 0, composite: -1.33, zScores: { pts: 0.5, reb: 0.296, ast: -0.747, stl: 1.345, blk: -0.459, tpm: 1.594, fgImpact: -3.902, ftImpact: 0, to: 0.041 } },
          { name: "Semetri Carr", min: 19, pts: 2, reb: 4, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.26, zScores: { pts: -0.818, reb: 0.296, ast: 1.316, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0, to: 0.041 } },
          { name: "Jovani Ruff", min: 19, pts: 8, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 0.53, zScores: { pts: 0.061, reb: 0.651, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 1.011, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: 79,
        players: [
          { name: "Maximo Adams", min: 29, pts: 23, reb: 16, ast: 1, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 8, fga: 12, ftm: 3, fta: 4, composite: 12.15, zScores: { pts: 2.258, reb: 4.556, ast: -0.231, stl: 0.318, blk: 0.707, tpm: 2.343, fgImpact: 2.022, ftImpact: 0.137, to: 0.041 } },
          { name: "Jarin Stevenson", min: 35, pts: 12, reb: 6, ast: 0, stl: 3, blk: 1, to: 3, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 4, composite: 4.09, zScores: { pts: 0.647, reb: 1.006, ast: -0.747, stl: 2.372, blk: 0.707, tpm: -0.654, fgImpact: 0.66, ftImpact: 1.693, to: -1.59 } },
          { name: "Sayon Keita", min: 30, pts: 10, reb: 12, ast: 1, stl: 0, blk: 8, to: 2, tpm: 0, fgm: 5, fga: 7, ftm: 0, fta: 0, composite: 11.43, zScores: { pts: 0.354, reb: 3.136, ast: -0.231, stl: -0.709, blk: 8.87, tpm: -0.654, fgImpact: 1.439, ftImpact: 0, to: -0.774 } },
          { name: "Matt Able", min: 25, pts: 5, reb: 3, ast: 5, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 8, ftm: 2, fta: 2, composite: -0.82, zScores: { pts: -0.379, reb: -0.059, ast: 1.832, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -2.028, ftImpact: 0.847, to: 0.041 } },
          { name: "Terrence Brown", min: 34, pts: 14, reb: 4, ast: 7, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 17, ftm: 6, fta: 8, composite: 0.17, zScores: { pts: 0.94, reb: 0.296, ast: 2.863, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -2.849, ftImpact: 0.273, to: -1.59 } },
          { name: "Alex Samodurov", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 1, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.7, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.774 } },
          { name: "Cameron Fens", min: 10, pts: 3, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -4.03, zScores: { pts: -0.672, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: -0.71, to: -0.774 } },
          { name: "Jaydon Young", min: 23, pts: 9, reb: 5, ast: 0, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 8, ftm: 0, fta: 0, composite: 0.32, zScores: { pts: 0.207, reb: 0.651, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: -0.47, ftImpact: 0, to: -0.774 } },
          { name: "Angelo Brizzi", min: 9, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.672, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.428, ftImpact: 0, to: 0.041 } }
        ]
      }
    },
      {
      id: "401927339",
      line: "Saint Louis Billikens 82 @ Fordham Rams 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "StLou", name: "Saint Louis Billikens", score: 82,
        players: [
          { name: "Jax Kerr", min: 30, pts: 12, reb: 6, ast: 3, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 2.4, zScores: { pts: 0.647, reb: 1.006, ast: 0.8, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 1.011, ftImpact: 0.847, to: -1.59 } },
          { name: "Amari McCottry", min: 32, pts: 18, reb: 6, ast: 0, stl: 4, blk: 0, to: 1, tpm: 0, fgm: 8, fga: 15, ftm: 2, fta: 4, composite: 3.66, zScores: { pts: 1.526, reb: 1.006, ast: -0.747, stl: 3.4, blk: -0.459, tpm: -0.654, fgImpact: 0.969, ftImpact: -1.42, to: 0.041 } },
          { name: "Quentin Jones", min: 30, pts: 6, reb: 1, ast: 4, stl: 3, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 10, ftm: 2, fta: 2, composite: 1.68, zScores: { pts: -0.232, reb: -0.769, ast: 1.316, stl: 2.372, blk: 0.707, tpm: -0.654, fgImpact: -1.951, ftImpact: 0.847, to: 0.041 } },
          { name: "Kellen Thames", min: 26, pts: 14, reb: 6, ast: 5, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 4, fta: 8, composite: 4.63, zScores: { pts: 0.94, reb: 1.006, ast: 1.832, stl: 1.345, blk: 0.707, tpm: -0.654, fgImpact: 1.439, ftImpact: -2.84, to: 0.857 } },
          { name: "Trey Green", min: 27, pts: 7, reb: 3, ast: 3, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.07, zScores: { pts: -0.086, reb: -0.059, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 0.232, ftImpact: 0, to: -0.774 } },
          { name: "Alon Michaeli", min: 9, pts: 2, reb: 0, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -4.11, zScores: { pts: -0.818, reb: -1.124, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0.847, to: -0.774 } },
          { name: "Jamison White", min: 6, pts: 3, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -3.79, zScores: { pts: -0.672, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: -0.71, to: 0.857 } },
          { name: "Ishan Sharma", min: 30, pts: 20, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 13, ftm: 0, fta: 0, composite: 6.31, zScores: { pts: 1.819, reb: 0.296, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 3.842, fgImpact: 0.892, ftImpact: 0, to: 0.857 } },
          { name: "Cam Hutson", min: 10, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.041 } }
        ]
      },
      home: {
        abbr: "Ford", name: "Fordham Rams", score: 91,
        players: [
          { name: "Roor Akhuar", min: 21, pts: 10, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 4, fta: 4, composite: 2.63, zScores: { pts: 0.354, reb: 0.296, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 0.845, fgImpact: 0.154, ftImpact: 1.693, to: 0.041 } },
          { name: "Abass Bodija", min: 30, pts: 20, reb: 4, ast: 0, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 7, fga: 15, ftm: 5, fta: 8, composite: -0.2, zScores: { pts: 1.819, reb: 0.296, ast: -0.747, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: 0.19, ftImpact: -1.284, to: -1.59 } },
          { name: "Rikus Schulte", min: 22, pts: 6, reb: 4, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -0.2, zScores: { pts: -0.232, reb: 0.296, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.583, ftImpact: 0, to: 0.041 } },
          { name: "Lateef Patrick Jr.", min: 31, pts: 13, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 13, ftm: 1, fta: 3, composite: -0.18, zScores: { pts: 0.793, reb: 0.296, ast: 0.285, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: -0.667, ftImpact: -1.844, to: -0.774 } },
          { name: "Amir Lindsey", min: 32, pts: 19, reb: 2, ast: 7, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 5, fga: 7, ftm: 8, fta: 9, composite: 6.18, zScores: { pts: 1.672, reb: -0.414, ast: 2.863, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 1.439, ftImpact: 2.253, to: -1.59 } },
          { name: "Akira Jacobs", min: 13, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.52, zScores: { pts: -0.818, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.041 } },
          { name: "Jack Whitbourn", min: 25, pts: 12, reb: 14, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 6, fta: 7, composite: 4.98, zScores: { pts: 0.647, reb: 3.846, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.583, ftImpact: 1.407, to: 0.041 } },
          { name: "JJ Laboy", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.111, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Hassan Koureissi", min: 20, pts: 9, reb: 1, ast: 3, stl: 0, blk: 2, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 1.73, zScores: { pts: 0.207, reb: -0.769, ast: 0.8, stl: -0.709, blk: 1.874, tpm: 0.096, fgImpact: 1.011, ftImpact: 0, to: -0.774 } }
        ]
      }
    },
      {
      id: "401927338",
      line: "Richmond Spiders 74 @ George Mason Patriots 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Rich", name: "Richmond Spiders", score: 74,
        players: [
          { name: "Andrew Ball", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Jamie Kaiser Jr.", min: 39, pts: 17, reb: 4, ast: 3, stl: 1, blk: 0, to: 0, tpm: 5, fgm: 6, fga: 12, ftm: 0, fta: 2, composite: 4.48, zScores: { pts: 1.379, reb: 0.296, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 3.092, fgImpact: 0.463, ftImpact: -2.267, to: 0.857 } },
          { name: "Amon Dorries", min: 20, pts: 14, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 4, fta: 5, composite: 2.55, zScores: { pts: 0.94, reb: -0.059, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 1.79, ftImpact: 0.56, to: 0.857 } },
          { name: "Aiden Argabright", min: 37, pts: 10, reb: 1, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 7, fta: 7, composite: 2.07, zScores: { pts: 0.354, reb: -0.769, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: 2.963, to: -0.774 } },
          { name: "Derin Saran", min: 31, pts: 6, reb: 4, ast: 3, stl: 2, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 3, fta: 4, composite: 0.23, zScores: { pts: -0.232, reb: 0.296, ast: 0.8, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: 0.137, to: -0.774 } },
          { name: "Chad Cook", min: 16, pts: 10, reb: 1, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 0.93, zScores: { pts: 0.354, reb: -0.769, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.66, ftImpact: 0.847, to: 0.857 } },
          { name: "Sam Simmons Jr.", min: 5, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.24, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Will Harper III", min: 9, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 2, composite: -6.21, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: -2.267, to: 0.857 } },
          { name: "Collin Tanner", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.6, zScores: { pts: -1.111, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.041 } },
          { name: "Dominick Stewart", min: 27, pts: 17, reb: 1, ast: 0, stl: 1, blk: 1, to: 4, tpm: 2, fgm: 7, fga: 14, ftm: 1, fta: 1, composite: 0.29, zScores: { pts: 1.379, reb: -0.769, ast: -0.747, stl: 0.318, blk: 0.707, tpm: 0.845, fgImpact: 0.541, ftImpact: 0.423, to: -2.406 } }
        ]
      },
      home: {
        abbr: "GMas", name: "George Mason Patriots", score: 87,
        players: [
          { name: "Michael Marcus Jr.", min: 27, pts: 14, reb: 8, ast: 0, stl: 1, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 4, fta: 4, composite: 6.64, zScores: { pts: 0.94, reb: 1.716, ast: -0.747, stl: 0.318, blk: 0.707, tpm: 0.845, fgImpact: 0.309, ftImpact: 1.693, to: 0.857 } },
          { name: "Efeosa Oliogu-Elabor", min: 31, pts: 16, reb: 3, ast: 2, stl: 0, blk: 1, to: 3, tpm: 2, fgm: 6, fga: 6, ftm: 2, fta: 5, composite: 0.73, zScores: { pts: 1.233, reb: -0.059, ast: 0.285, stl: -0.709, blk: 0.707, tpm: 0.845, fgImpact: 2.569, ftImpact: -2.554, to: -1.59 } },
          { name: "Makhai Valentine", min: 28, pts: 6, reb: 7, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 7, ftm: 4, fta: 4, composite: -0.05, zScores: { pts: -0.232, reb: 1.361, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.677, ftImpact: 1.693, to: 0.857 } },
          { name: "Baraka Okojie", min: 30, pts: 12, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 5, fta: 5, composite: 3.89, zScores: { pts: 0.647, reb: -0.414, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 0.232, ftImpact: 2.117, to: 0.041 } },
          { name: "Brayden O'Connor", min: 33, pts: 25, reb: 4, ast: 5, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 6, fga: 14, ftm: 12, fta: 14, composite: 6.57, zScores: { pts: 2.551, reb: 0.296, ast: 1.832, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: -0.238, ftImpact: 2.813, to: -0.774 } },
          { name: "Bryton Barrett", min: 14, pts: 3, reb: 2, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.89, zScores: { pts: -0.672, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: -0.71, to: 0.857 } },
          { name: "Shane Pendergrass", min: 13, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -2.37, zScores: { pts: -0.379, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.505, ftImpact: 0, to: -0.774 } },
          { name: "James Nnaji", min: 13, pts: 6, reb: 3, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 3, composite: -1.43, zScores: { pts: -0.232, reb: -0.059, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: -0.287, to: 0.041 } },
          { name: "Lilian Marville", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Malik Presley", min: 8, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927337",
      line: "Rhode Island Rams 62 @ Saint Joseph's Hawks 75 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "URI", name: "Rhode Island Rams", score: 62,
        players: [
          { name: "Nedas Raupelis", min: 20, pts: 6, reb: 3, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.94, zScores: { pts: -0.232, reb: -0.059, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.856, ftImpact: 0.847, to: 0.041 } },
          { name: "Matas Deniusas", min: 34, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 8, ftm: 1, fta: 1, composite: -5.53, zScores: { pts: -0.379, reb: 0.651, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.249, ftImpact: 0.423, to: -2.406 } },
          { name: "Jonah Hinton", min: 30, pts: 3, reb: 1, ast: 2, stl: 1, blk: 1, to: 3, tpm: 1, fgm: 1, fga: 8, ftm: 0, fta: 0, composite: -3.65, zScores: { pts: -0.672, reb: -0.769, ast: 0.285, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: -2.028, ftImpact: 0, to: -1.59 } },
          { name: "Jason Fontenet II", min: 18, pts: 5, reb: 2, ast: 2, stl: 3, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: 0.6, zScores: { pts: -0.379, reb: -0.414, ast: 0.285, stl: 2.372, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: 0.847, to: -0.774 } },
          { name: "Dylan Williamson", min: 24, pts: 5, reb: 1, ast: 2, stl: 3, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 8, ftm: 0, fta: 1, composite: -0.38, zScores: { pts: -0.379, reb: -0.769, ast: 0.285, stl: 2.372, blk: -0.459, tpm: 0.096, fgImpact: -1.249, ftImpact: -1.133, to: 0.857 } },
          { name: "Javon Perry", min: 15, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 1, fta: 1, composite: -1.95, zScores: { pts: -0.672, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0.423, to: 0.857 } },
          { name: "Mouhamed Sow", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.76, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.041 } },
          { name: "Jalen Harper", min: 14, pts: 7, reb: 0, ast: 1, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -1.68, zScores: { pts: -0.086, reb: -1.124, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 0.583, ftImpact: 0, to: -0.774 } },
          { name: "Jaen Chatman", min: 18, pts: 20, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 9, ftm: 0, fta: 0, composite: 5.77, zScores: { pts: 1.819, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 3.842, fgImpact: 2.295, ftImpact: 0, to: 0.857 } },
          { name: "Jahmere Tripp", min: 20, pts: 8, reb: 5, ast: 2, stl: 1, blk: 2, to: 3, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 0.061, reb: 0.651, ast: 0.285, stl: 0.318, blk: 1.874, tpm: 0.845, fgImpact: 0.934, ftImpact: 0, to: -1.59 } }
        ]
      },
      home: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: 75,
        players: [
          { name: "Davis Kemper", min: 14, pts: 0, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Sean Logan", min: 33, pts: 18, reb: 11, ast: 2, stl: 1, blk: 3, to: 1, tpm: 0, fgm: 9, fga: 12, ftm: 0, fta: 0, composite: 10.14, zScores: { pts: 1.526, reb: 2.781, ast: 0.285, stl: 0.318, blk: 3.04, tpm: -0.654, fgImpact: 2.801, ftImpact: 0, to: 0.041 } },
          { name: "BJ Ranson", min: 29, pts: 15, reb: 5, ast: 0, stl: 3, blk: 0, to: 0, tpm: 3, fgm: 5, fga: 13, ftm: 2, fta: 3, composite: 4.4, zScores: { pts: 1.086, reb: 0.651, ast: -0.747, stl: 2.372, blk: -0.459, tpm: 1.594, fgImpact: -0.667, ftImpact: -0.287, to: 0.857 } },
          { name: "Khaafiq Myers", min: 36, pts: 14, reb: 5, ast: 9, stl: 1, blk: 0, to: 4, tpm: 1, fgm: 5, fga: 10, ftm: 3, fta: 6, composite: 1.29, zScores: { pts: 0.94, reb: 0.651, ast: 3.895, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 0.386, ftImpact: -2.13, to: -2.406 } },
          { name: "Jaiden Glover-Toscano", min: 35, pts: 19, reb: 4, ast: 1, stl: 4, blk: 2, to: 1, tpm: 2, fgm: 6, fga: 16, ftm: 5, fta: 6, composite: 7.94, zScores: { pts: 1.672, reb: 0.296, ast: -0.231, stl: 3.4, blk: 1.874, tpm: 0.845, fgImpact: -0.94, ftImpact: 0.983, to: 0.041 } },
          { name: "Keoni Sacco", min: 6, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.111, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.041 } },
          { name: "Mekai Johnson", min: 11, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.54, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: -0.774 } },
          { name: "Austin Williford", min: 18, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -3.72, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.041 } },
          { name: "Logan Carey", min: 18, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 3, ftm: 1, fta: 2, composite: 1.45, zScores: { pts: 0.207, reb: -0.059, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: 1.284, ftImpact: -0.71, to: -0.774 } }
        ]
      }
    },
      {
      id: "401927336",
      line: "La Salle Explorers 66 @ Dayton Flyers 81 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LaSal", name: "La Salle Explorers", score: 66,
        players: [
          { name: "Vice Zanki", min: 20, pts: 3, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.15, zScores: { pts: -0.672, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: 0, to: 0.857 } },
          { name: "Noah Collier", min: 27, pts: 1, reb: 9, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -0.85, zScores: { pts: -0.965, reb: 2.071, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.702, ftImpact: -0.71, to: 0.857 } },
          { name: "Jaden Johnson", min: 28, pts: 8, reb: 1, ast: 6, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: 1.26, zScores: { pts: 0.061, reb: -0.769, ast: 2.348, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.47, ftImpact: 0.847, to: 0.041 } },
          { name: "Kam Burton", min: 32, pts: 22, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 6, fgm: 7, fga: 12, ftm: 2, fta: 3, composite: 5.79, zScores: { pts: 2.112, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 3.842, fgImpact: 1.242, ftImpact: -0.287, to: 0.857 } },
          { name: "Rob Dockery", min: 33, pts: 15, reb: 5, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 11, ftm: 5, fta: 9, composite: -0.46, zScores: { pts: 1.086, reb: 0.651, ast: -0.231, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.035, ftImpact: -2.417, to: 0.041 } },
          { name: "Eunique Rink", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Bowyn Beatty", min: 11, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.87, zScores: { pts: -0.818, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } },
          { name: "Anthony Finkley", min: 17, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.21, zScores: { pts: -0.379, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.547, ftImpact: 0, to: -1.59 } },
          { name: "RJ Smith", min: 15, pts: 10, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: -2.09, zScores: { pts: 0.354, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.309, ftImpact: 0.847, to: -0.774 } },
          { name: "Devin Booker", min: 12, pts: 0, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.23, zScores: { pts: -1.111, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Trey Moss", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.58, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: -0.774 } }
        ]
      },
      home: {
        abbr: "Dayt", name: "Dayton Flyers", score: 81,
        players: [
          { name: "Grant Randall", min: 26, pts: 9, reb: 5, ast: 1, stl: 0, blk: 2, to: 0, tpm: 1, fgm: 3, fga: 4, ftm: 2, fta: 2, composite: 4.52, zScores: { pts: 0.207, reb: 0.651, ast: -0.231, stl: -0.709, blk: 1.874, tpm: 0.096, fgImpact: 0.934, ftImpact: 0.847, to: 0.857 } },
          { name: "Amaël L'Etang", min: 20, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.02, zScores: { pts: -0.672, reb: 0.296, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: -0.71, to: -0.774 } },
          { name: "Tristian Ford", min: 26, pts: 19, reb: 3, ast: 0, stl: 0, blk: 1, to: 3, tpm: 3, fgm: 7, fga: 12, ftm: 2, fta: 4, composite: 0.69, zScores: { pts: 1.672, reb: -0.059, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 1.594, fgImpact: 1.242, ftImpact: -1.42, to: -1.59 } },
          { name: "Aiden Derkack", min: 33, pts: 19, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 10, ftm: 4, fta: 5, composite: 8.19, zScores: { pts: 1.672, reb: 0.651, ast: 0.8, stl: 1.345, blk: -0.459, tpm: 1.594, fgImpact: 1.165, ftImpact: 0.56, to: 0.857 } },
          { name: "Zaide Lowery", min: 36, pts: 10, reb: 3, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 3.34, zScores: { pts: 0.354, reb: -0.059, ast: 1.316, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: -0.042, ftImpact: 0, to: 0.041 } },
          { name: "Jaiun Simon", min: 14, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.111, reb: -1.124, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Jalen Haynes", min: 20, pts: 9, reb: 5, ast: 7, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 6, composite: 1.42, zScores: { pts: 0.207, reb: 0.651, ast: 2.863, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.583, ftImpact: -2.13, to: 0.041 } },
          { name: "Travis Perry", min: 25, pts: 12, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 2.49, zScores: { pts: 0.647, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: 0.66, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927334",
      line: "Davidson Wildcats 85 @ Duquesne Dukes 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "David", name: "Davidson Wildcats", score: 85,
        players: [
          { name: "Josh Scovens", min: 32, pts: 21, reb: 6, ast: 0, stl: 1, blk: 2, to: 1, tpm: 0, fgm: 10, fga: 15, ftm: 1, fta: 4, composite: 3.35, zScores: { pts: 1.965, reb: 1.006, ast: -0.747, stl: 0.318, blk: 1.874, tpm: -0.654, fgImpact: 2.527, ftImpact: -2.977, to: 0.041 } },
          { name: "Jackson Keith", min: 10, pts: 0, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.111, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Ian Platteeuw", min: 26, pts: 11, reb: 8, ast: 7, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 7.22, zScores: { pts: 0.5, reb: 1.716, ast: 2.863, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 2.141, ftImpact: 0, to: 0.041 } },
          { name: "Sam Brown", min: 34, pts: 18, reb: 4, ast: 6, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 6.67, zScores: { pts: 1.526, reb: 0.296, ast: 2.348, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: -0.589, ftImpact: 0.847, to: 0.041 } },
          { name: "Nick Janowski", min: 36, pts: 10, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 7, ftm: 2, fta: 4, composite: 1.17, zScores: { pts: 0.354, reb: 0.296, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: -0.119, ftImpact: -1.42, to: 0.041 } },
          { name: "Tom Stoiber", min: 9, pts: 5, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.19, zScores: { pts: -0.379, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.856, ftImpact: 0, to: 0.857 } },
          { name: "JaQualon Roberts", min: 13, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -0.818, reb: -0.414, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } },
          { name: "Malik Davis", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Eetu Heinonen", min: 8, pts: 4, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.74, zScores: { pts: -0.525, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0.847, to: 0.041 } },
          { name: "Nick Coval", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "John Carter Jr.", min: 29, pts: 14, reb: 2, ast: 4, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 11, ftm: 0, fta: 0, composite: 4.94, zScores: { pts: 0.94, reb: -0.414, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: 0.035, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "Duques", name: "Duquesne Dukes", score: 57,
        players: [
          { name: "Yoav Berman", min: 31, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 8, ftm: 2, fta: 4, composite: -6.86, zScores: { pts: -0.525, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -2.028, ftImpact: -1.42, to: -0.774 } },
          { name: "Ege Demir", min: 27, pts: 6, reb: 10, ast: 0, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 1, composite: 2.5, zScores: { pts: -0.232, reb: 2.426, ast: -0.747, stl: -0.709, blk: 4.206, tpm: -0.654, fgImpact: 0.934, ftImpact: -1.133, to: -1.59 } },
          { name: "Jackson Williams", min: 16, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 2, fta: 2, composite: -3.3, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0.847, to: 0.041 } },
          { name: "Tarence Guinyard", min: 36, pts: 19, reb: 3, ast: 6, stl: 2, blk: 0, to: 5, tpm: 1, fgm: 6, fga: 15, ftm: 6, fta: 6, composite: 3.67, zScores: { pts: 1.672, reb: -0.059, ast: 2.348, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.589, ftImpact: 2.54, to: -3.222 } },
          { name: "Jake DiMichele", min: 27, pts: 9, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.73, zScores: { pts: 0.207, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: -0.119, ftImpact: 0, to: 0.857 } },
          { name: "Frederik Jellum", min: 11, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Stephen Olowoniyi", min: 13, pts: 0, reb: 7, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -2.51, zScores: { pts: -1.111, reb: 1.361, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.857 } },
          { name: "Izaiah Pasha", min: 5, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.111, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.857 } },
          { name: "Josh Smith", min: 17, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 0, fta: 0, composite: -5.89, zScores: { pts: -0.525, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.898, ftImpact: 0, to: -0.774 } },
          { name: "Arness Lawson", min: 17, pts: 13, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 3, fta: 3, composite: 2.4, zScores: { pts: 0.793, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 1.79, ftImpact: 1.27, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927748",
      line: "Tulane Green Wave 81 @ UAB Blazers 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Tul", name: "Tulane Green Wave", score: 81,
        players: [
          { name: "Joah Chappelle", min: 30, pts: 9, reb: 3, ast: 1, stl: 2, blk: 4, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 6.71, zScores: { pts: 0.207, reb: -0.059, ast: -0.231, stl: 1.345, blk: 4.206, tpm: -0.654, fgImpact: 0.583, ftImpact: 1.27, to: 0.041 } },
          { name: "Ryan Blount", min: 14, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.56, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Krystian Lewis", min: 38, pts: 18, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 14, ftm: 6, fta: 8, composite: 1.08, zScores: { pts: 1.526, reb: 0.296, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -1.018, ftImpact: 0.273, to: 0.041 } },
          { name: "Josiah Moore", min: 35, pts: 20, reb: 4, ast: 3, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 16, ftm: 1, fta: 1, composite: 5.24, zScores: { pts: 1.819, reb: 0.296, ast: 0.8, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: 0.618, ftImpact: 0.423, to: 0.857 } },
          { name: "KJ Greene", min: 33, pts: 8, reb: 1, ast: 4, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: 0.97, zScores: { pts: 0.061, reb: -0.769, ast: 1.316, stl: 1.345, blk: 0.707, tpm: -0.654, fgImpact: -0.47, ftImpact: -1.42, to: 0.857 } },
          { name: "Carson Schwieger", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Tyler Ringgold", min: 21, pts: 11, reb: 9, ast: 0, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.02, zScores: { pts: 0.5, reb: 2.071, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 1.011, ftImpact: 0.847, to: -1.59 } },
          { name: "TJ Nadeau", min: 27, pts: 15, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 8, ftm: 0, fta: 0, composite: 2.78, zScores: { pts: 1.086, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: 1.867, ftImpact: 0, to: 0.041 } }
        ]
      },
      home: {
        abbr: "UAB", name: "UAB Blazers", score: 80,
        players: [
          { name: "KyeRon Lindsay-Martin", min: 24, pts: 9, reb: 12, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 10, ftm: 1, fta: 2, composite: 1.91, zScores: { pts: 0.207, reb: 3.136, ast: -0.747, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: -0.393, ftImpact: -0.71, to: 0.041 } },
          { name: "Tim Holliday", min: 20, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 11, ftm: 0, fta: 0, composite: -0.84, zScores: { pts: 0.207, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: -1.523, ftImpact: 0, to: 0.857 } },
          { name: "Jeremy Elyzee", min: 28, pts: 10, reb: 6, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 1.86, zScores: { pts: 0.354, reb: 1.006, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 1.011, ftImpact: 0.847, to: 0.041 } },
          { name: "Salim London", min: 38, pts: 14, reb: 5, ast: 7, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 5.41, zScores: { pts: 0.94, reb: 0.651, ast: 2.863, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.386, ftImpact: 0.847, to: 0.041 } },
          { name: "Deuce Jones", min: 31, pts: 14, reb: 4, ast: 5, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 5, fga: 8, ftm: 4, fta: 5, composite: 2.12, zScores: { pts: 0.94, reb: 0.296, ast: 1.832, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 1.088, ftImpact: 0.56, to: -0.774 } },
          { name: "Aleks Alston", min: 19, pts: 6, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 2, fta: 2, composite: 0.68, zScores: { pts: -0.232, reb: -0.414, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: 0.847, to: 0.857 } },
          { name: "Antallah Sandlin-El", min: 10, pts: 7, reb: 2, ast: 0, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 1.53, zScores: { pts: -0.086, reb: -0.414, ast: -0.747, stl: 1.345, blk: 0.707, tpm: 0.096, fgImpact: 0.583, ftImpact: 0, to: 0.041 } },
          { name: "Elijah Duval", min: 4, pts: 0, reb: 0, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.92, zScores: { pts: -1.111, reb: -1.124, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Korie Corbett", min: 8, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.111, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "T.J. Caldwell", min: 18, pts: 11, reb: 3, ast: 3, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 4, fga: 11, ftm: 2, fta: 3, composite: 1.16, zScores: { pts: 0.5, reb: -0.059, ast: 0.8, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: -0.744, ftImpact: -0.287, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927751",
      line: "South Florida Bulls 88 @ Tulsa Golden Hurricane 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SoFL", name: "South Florida Bulls", score: 88,
        players: [
          { name: "Zayden High", min: 32, pts: 20, reb: 11, ast: 4, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 4, fga: 6, ftm: 11, fta: 12, composite: 8.6, zScores: { pts: 1.819, reb: 2.781, ast: 1.316, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 1.011, ftImpact: 3.523, to: -0.774 } },
          { name: "Chris Davis Jr.", min: 35, pts: 26, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 6, fgm: 9, fga: 19, ftm: 2, fta: 2, composite: 4.94, zScores: { pts: 2.698, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 3.842, fgImpact: 0.344, ftImpact: 0.847, to: -0.774 } },
          { name: "Josh Omojafo", min: 20, pts: 11, reb: 2, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 6, fta: 9, composite: -3.56, zScores: { pts: 0.5, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.196, ftImpact: -0.86, to: -0.774 } },
          { name: "Sonny Wilson", min: 38, pts: 14, reb: 7, ast: 5, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 6, fga: 12, ftm: 2, fta: 4, composite: 3.45, zScores: { pts: 0.94, reb: 1.361, ast: 1.832, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: 0.463, ftImpact: -1.42, to: 0.041 } },
          { name: "Mike James", min: 35, pts: 9, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 4, ftm: 1, fta: 2, composite: 1.7, zScores: { pts: 0.207, reb: -0.059, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.934, ftImpact: -0.71, to: 0.857 } },
          { name: "Joshua Lewis", min: 10, pts: 2, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 1, composite: -3.64, zScores: { pts: -0.818, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: -1.133, to: 0.857 } },
          { name: "Garrett Johnson", min: 18, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.52, zScores: { pts: -0.818, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: 0, to: -0.774 } },
          { name: "Tiefing Diawara", min: 6, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -3.69, zScores: { pts: -0.818, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.041 } },
          { name: "Andrej Shoshkikj", min: 6, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.01, zScores: { pts: -0.818, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.041 } }
        ]
      },
      home: {
        abbr: "Tuls", name: "Tulsa Golden Hurricane", score: 87,
        players: [
          { name: "Macon Emory", min: 16, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: 0.08, zScores: { pts: 0.061, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.154, ftImpact: 0.847, to: 0.857 } },
          { name: "Chris Loofe", min: 27, pts: 15, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 6, ftm: 5, fta: 6, composite: 4.73, zScores: { pts: 1.086, reb: 2.071, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 1.79, ftImpact: 0.983, to: 0.857 } },
          { name: "Jaylen Lawal", min: 26, pts: 11, reb: 4, ast: 2, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 7, fta: 8, composite: 2.29, zScores: { pts: 0.5, reb: 0.296, ast: 0.285, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -0.898, ftImpact: 1.83, to: 0.041 } },
          { name: "Myles Rigsby", min: 26, pts: 12, reb: 3, ast: 2, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 7, ftm: 5, fta: 5, composite: 1.23, zScores: { pts: 0.647, reb: -0.059, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.119, ftImpact: 2.117, to: -1.59 } },
          { name: "Jeremiah Johnson", min: 28, pts: 16, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 14, ftm: 6, fta: 7, composite: 1.6, zScores: { pts: 1.233, reb: -0.059, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -1.797, ftImpact: 1.407, to: 0.857 } },
          { name: "Derelle Desire", min: 4, pts: 0, reb: 1, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.38, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.041 } },
          { name: "Aleksa Dimitrijevic", min: 9, pts: 0, reb: 2, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.03, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.041 } },
          { name: "Kaleb Banks", min: 25, pts: 13, reb: 7, ast: 1, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: 3.82, zScores: { pts: 0.793, reb: 1.361, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: 1.011, ftImpact: -1.42, to: 0.857 } },
          { name: "Denton Forsythe", min: 12, pts: 3, reb: 1, ast: 3, stl: 0, blk: 1, to: 3, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.22, zScores: { pts: -0.672, reb: -0.769, ast: 0.8, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.625, ftImpact: -0.71, to: -1.59 } },
          { name: "Kobi Williams", min: 23, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 3, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 0.37, zScores: { pts: 0.207, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 1.594, fgImpact: -0.119, ftImpact: 0, to: 0.857 } },
          { name: "Mike Williams III", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927340",
      line: "VCU Rams 64 @ St. Bonaventure Bonnies 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "VCU", name: "VCU Rams", score: 64,
        players: [
          { name: "Lazar Djokovic", min: 22, pts: 6, reb: 5, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: -2.46, zScores: { pts: -0.232, reb: 0.651, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.898, ftImpact: 0.847, to: -0.774 } },
          { name: "Michael Belle", min: 13, pts: 2, reb: 0, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -4.18, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: -0.774 } },
          { name: "Nyk Lewis", min: 32, pts: 8, reb: 9, ast: 3, stl: 2, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 1, fta: 2, composite: 3.59, zScores: { pts: 0.061, reb: 2.071, ast: 0.8, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.47, ftImpact: -0.71, to: 0.857 } },
          { name: "Blake Harper", min: 34, pts: 16, reb: 5, ast: 3, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 16, ftm: 5, fta: 6, composite: 3.53, zScores: { pts: 1.233, reb: 0.651, ast: 0.8, stl: 2.372, blk: 0.707, tpm: 0.096, fgImpact: -1.719, ftImpact: 0.983, to: -1.59 } },
          { name: "Brandon Jennings", min: 31, pts: 14, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 9, ftm: 0, fta: 0, composite: 1.88, zScores: { pts: 0.94, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 1.516, ftImpact: 0, to: 0.041 } },
          { name: "Torey Alston", min: 25, pts: 8, reb: 5, ast: 2, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 2, fta: 5, composite: -1.59, zScores: { pts: 0.061, reb: 0.651, ast: 0.285, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.583, ftImpact: -2.554, to: 0.041 } },
          { name: "Jordan Tillery", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.29, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.702, ftImpact: 0, to: 0.857 } },
          { name: "Sammy Jackson", min: 4, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Ahmad Nowell", min: 14, pts: 4, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 1, fta: 2, composite: -4.05, zScores: { pts: -0.525, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.976, ftImpact: -0.71, to: 0.041 } },
          { name: "Tyrell Ward", min: 21, pts: 6, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 4, composite: -3.03, zScores: { pts: -0.232, reb: 0.296, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.856, ftImpact: -1.42, to: 0.041 } }
        ]
      },
      home: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: 78,
        players: [
          { name: "Benjamin Bill", min: 31, pts: 8, reb: 3, ast: 9, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 2, composite: 1.89, zScores: { pts: 0.061, reb: -0.059, ast: 3.895, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.66, ftImpact: -2.267, to: -0.774 } },
          { name: "Zach Philipkoski", min: 31, pts: 20, reb: 6, ast: 5, stl: 4, blk: 0, to: 2, tpm: 4, fgm: 7, fga: 11, ftm: 2, fta: 4, composite: 9.34, zScores: { pts: 1.819, reb: 1.006, ast: 1.832, stl: 3.4, blk: -0.459, tpm: 2.343, fgImpact: 1.593, ftImpact: -1.42, to: -0.774 } },
          { name: "Ilia Ermakov", min: 28, pts: 8, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 7, ftm: 3, fta: 6, composite: -1.6, zScores: { pts: 0.061, reb: 0.651, ast: -0.231, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: -0.898, ftImpact: -2.13, to: 0.857 } },
          { name: "Taj Au-Duke", min: 31, pts: 12, reb: 2, ast: 2, stl: 0, blk: 0, to: 3, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 4, composite: -2.16, zScores: { pts: 0.647, reb: -0.414, ast: 0.285, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.66, ftImpact: -1.42, to: -1.59 } },
          { name: "Ari Fulton", min: 24, pts: 13, reb: 5, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 10, ftm: 4, fta: 4, composite: 0.97, zScores: { pts: 0.793, reb: 0.651, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.393, ftImpact: 1.693, to: 0.041 } },
          { name: "Cameron Blankenberg", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Joe Grahovac", min: 13, pts: 4, reb: 1, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.31, zScores: { pts: -0.525, reb: -0.769, ast: -0.747, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: 0, to: 0.857 } },
          { name: "Ryan Kalambay", min: 8, pts: 4, reb: 2, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.91, zScores: { pts: -0.525, reb: -0.414, ast: -0.747, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: 0.505, ftImpact: 0, to: 0.041 } },
          { name: "Mason Blackwood", min: 23, pts: 3, reb: 9, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 1, fta: 3, composite: -1.1, zScores: { pts: -0.672, reb: 2.071, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.625, ftImpact: -1.844, to: 0.857 } },
          { name: "Ryan Heath", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Akbar Waheed III", min: 9, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -0.54, zScores: { pts: -0.232, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: 0.154, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927335",
      line: "George Washington Revolutionaries 98 @ Loyola Chicago Ramblers 93 (Final/2OT)",
      completed: true,
      statusText: "Final/2OT",
      away: {
        abbr: "GrgWas", name: "George Washington Revolutionaries", score: 98,
        players: [
          { name: "Lovro Urbiha", min: 42, pts: 17, reb: 4, ast: 2, stl: 3, blk: 1, to: 2, tpm: 4, fgm: 6, fga: 10, ftm: 1, fta: 1, composite: 8.2, zScores: { pts: 1.379, reb: 0.296, ast: 0.285, stl: 2.372, blk: 0.707, tpm: 2.343, fgImpact: 1.165, ftImpact: 0.423, to: -0.774 } },
          { name: "Dylan James", min: 24, pts: 8, reb: 9, ast: 1, stl: 2, blk: 2, to: 1, tpm: 0, fgm: 4, fga: 7, ftm: 0, fta: 1, composite: 4.03, zScores: { pts: 0.061, reb: 2.071, ast: -0.231, stl: 1.345, blk: 1.874, tpm: -0.654, fgImpact: 0.66, ftImpact: -1.133, to: 0.041 } },
          { name: "Omari Witherspoon", min: 43, pts: 28, reb: 4, ast: 2, stl: 3, blk: 1, to: 6, tpm: 3, fgm: 6, fga: 16, ftm: 13, fta: 15, composite: 6.5, zScores: { pts: 2.991, reb: 0.296, ast: 0.285, stl: 2.372, blk: 0.707, tpm: 1.594, fgImpact: -0.94, ftImpact: 3.236, to: -4.037 } },
          { name: "Felix Kossaras", min: 43, pts: 14, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 4, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 4.04, zScores: { pts: 0.94, reb: -0.769, ast: 0.285, stl: -0.709, blk: 0.707, tpm: 2.343, fgImpact: 0.386, ftImpact: 0, to: 0.857 } },
          { name: "Jean Aranguren", min: 18, pts: 0, reb: 2, ast: 5, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 2, composite: -2.25, zScores: { pts: -1.111, reb: -0.414, ast: 1.832, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: -0.702, ftImpact: -2.267, to: 0.041 } },
          { name: "Ryder Frost", min: 9, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -2.12, zScores: { pts: -0.232, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -0.547, ftImpact: 0, to: 0.857 } },
          { name: "Aidan Shaw", min: 5, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.35, zScores: { pts: -0.818, reb: -0.769, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } },
          { name: "Promis N'Landu", min: 32, pts: 16, reb: 4, ast: 4, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 11, ftm: 5, fta: 6, composite: 4.89, zScores: { pts: 1.233, reb: 0.296, ast: 1.316, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: 0.035, ftImpact: 0.983, to: 0.041 } },
          { name: "Andrew Phillips", min: 18, pts: 2, reb: 0, ast: 2, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -0.75, zScores: { pts: -0.818, reb: -1.124, ast: 0.285, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0.847, to: 0.857 } },
          { name: "Terrance Arceneaux", min: 16, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.9, zScores: { pts: -0.379, reb: -0.414, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.154, ftImpact: 0, to: 0.041 } }
        ]
      },
      home: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: 93,
        players: [
          { name: "Jason Schofield", min: 28, pts: 13, reb: 8, ast: 1, stl: 0, blk: 1, to: 3, tpm: 1, fgm: 5, fga: 10, ftm: 2, fta: 4, composite: -0.25, zScores: { pts: 0.793, reb: 1.716, ast: -0.231, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: 0.386, ftImpact: -1.42, to: -1.59 } },
          { name: "Guillaume Grotzinger", min: 41, pts: 21, reb: 3, ast: 9, stl: 1, blk: 1, to: 6, tpm: 4, fgm: 7, fga: 13, ftm: 3, fta: 7, composite: 2.76, zScores: { pts: 1.965, reb: -0.059, ast: 3.895, stl: 0.318, blk: 0.707, tpm: 2.343, fgImpact: 0.892, ftImpact: -3.264, to: -4.037 } },
          { name: "Dayan Nessah", min: 38, pts: 13, reb: 12, ast: 1, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 3, fga: 5, ftm: 7, fta: 7, composite: 6.17, zScores: { pts: 0.793, reb: 3.136, ast: -0.231, stl: -0.709, blk: 1.874, tpm: -0.654, fgImpact: 0.583, ftImpact: 2.963, to: -1.59 } },
          { name: "Jayden Dawson", min: 44, pts: 20, reb: 6, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 16, ftm: 2, fta: 2, composite: 6.34, zScores: { pts: 1.819, reb: 1.006, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: -0.161, ftImpact: 0.847, to: 0.857 } },
          { name: "Ryan Agarwal", min: 39, pts: 14, reb: 1, ast: 0, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 11, ftm: 2, fta: 2, composite: 2.59, zScores: { pts: 0.94, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: -0.744, ftImpact: 0.847, to: 0.857 } },
          { name: "Elias Rapieque", min: 17, pts: 3, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 4, composite: -5.46, zScores: { pts: -0.672, reb: -0.769, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 0.096, fgImpact: -0.274, ftImpact: -4.534, to: 0.041 } },
          { name: "Xavier Amos", min: 9, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -3.24, zScores: { pts: -0.525, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.274, ftImpact: -0.71, to: 0.857 } },
          { name: "Malick Diallo", min: 17, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.78, zScores: { pts: -0.818, reb: 0.296, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.274, ftImpact: 0, to: 0.041 } },
          { name: "Dayton Williams", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Chris Jeffrey", min: 14, pts: 3, reb: 0, ast: 2, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -0.51, zScores: { pts: -0.672, reb: -1.124, ast: 0.285, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: -0.976, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401920899",
      line: "Colorado State Rams 61 @ Wisconsin Badgers 69 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ColSt", name: "Colorado State Rams", score: 61,
        players: [
          { name: "Kyle Jorgensen", min: 20, pts: 9, reb: 3, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: 0.59, zScores: { pts: 0.207, reb: -0.059, ast: -0.747, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: -0.821, ftImpact: 0.847, to: 0.041 } },
          { name: "Carey Booth", min: 36, pts: 12, reb: 9, ast: 0, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 2, composite: 4.9, zScores: { pts: 0.647, reb: 2.071, ast: -0.747, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: 0.309, ftImpact: 0.847, to: 0.041 } },
          { name: "Jojo McIver", min: 30, pts: 4, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 2, composite: -1.7, zScores: { pts: -0.525, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: 0.847, to: 0.041 } },
          { name: "Josh Pascarelli", min: 28, pts: 12, reb: 2, ast: 4, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 7, ftm: 2, fta: 2, composite: 3.8, zScores: { pts: 0.647, reb: -0.414, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.66, ftImpact: 0.847, to: 0.041 } },
          { name: "Jase Butler", min: 34, pts: 15, reb: 3, ast: 4, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 7, fta: 9, composite: 2.13, zScores: { pts: 1.086, reb: -0.059, ast: 1.316, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.66, ftImpact: 0.696, to: -0.774 } },
          { name: "Eric Fiedler", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.3, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Rashaan Mbemba", min: 14, pts: 2, reb: 1, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 3, ftm: 2, fta: 2, composite: -4.11, zScores: { pts: -0.818, reb: -0.769, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0.847, to: -0.774 } },
          { name: "Amondo Miller Jr.", min: 3, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Pops Dunson", min: 8, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -5.09, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.625, ftImpact: 0, to: 0.041 } },
          { name: "Jevin Muniz", min: 25, pts: 5, reb: 4, ast: 2, stl: 2, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 3.01, zScores: { pts: -0.379, reb: 0.296, ast: 0.285, stl: 1.345, blk: 0.707, tpm: 0.096, fgImpact: -0.196, ftImpact: 0, to: 0.857 } }
        ]
      },
      home: {
        abbr: "Wisc", name: "Wisconsin Badgers", score: 69,
        players: [
          { name: "Will Garlock", min: 13, pts: 4, reb: 8, ast: 0, stl: 0, blk: 1, to: 6, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -3.39, zScores: { pts: -0.525, reb: 1.716, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.856, ftImpact: 0, to: -4.037 } },
          { name: "Nolan Winter", min: 36, pts: 21, reb: 10, ast: 0, stl: 1, blk: 2, to: 0, tpm: 3, fgm: 7, fga: 13, ftm: 4, fta: 5, composite: 9.74, zScores: { pts: 1.965, reb: 2.426, ast: -0.747, stl: 0.318, blk: 1.874, tpm: 1.594, fgImpact: 0.892, ftImpact: 0.56, to: 0.857 } },
          { name: "Owen Foxwell", min: 30, pts: 10, reb: 5, ast: 3, stl: 4, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 14, ftm: 0, fta: 0, composite: 3.84, zScores: { pts: 0.354, reb: 0.651, ast: 0.8, stl: 3.4, blk: -0.459, tpm: 0.845, fgImpact: -1.797, ftImpact: 0, to: 0.041 } },
          { name: "Hayden Jones", min: 32, pts: 9, reb: 8, ast: 4, stl: 0, blk: 1, to: 1, tpm: 1, fgm: 3, fga: 6, ftm: 2, fta: 2, composite: 4.45, zScores: { pts: 0.207, reb: 1.716, ast: 1.316, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: 0.232, ftImpact: 0.847, to: 0.041 } },
          { name: "Braeden Carrington", min: 32, pts: 7, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 2, fga: 12, ftm: 1, fta: 2, composite: -2.93, zScores: { pts: -0.086, reb: 0.296, ast: 1.316, stl: -0.709, blk: -0.459, tpm: 0.845, fgImpact: -2.653, ftImpact: -0.71, to: -0.774 } },
          { name: "Victory Onuetu", min: 2, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.52, zScores: { pts: -0.818, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } },
          { name: "Austin Rapp", min: 22, pts: 9, reb: 6, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 8, ftm: 2, fta: 4, composite: -1.64, zScores: { pts: 0.207, reb: 1.006, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: -0.47, ftImpact: -1.42, to: 0.857 } },
          { name: "Jalen Brown", min: 16, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 4, ftm: 2, fta: 4, composite: -6.37, zScores: { pts: -0.818, reb: -0.414, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.404, ftImpact: -1.42, to: -0.774 } },
          { name: "Zach Kinziger", min: 17, pts: 5, reb: 2, ast: 1, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 4, composite: -2.72, zScores: { pts: -0.379, reb: -0.414, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.274, ftImpact: -1.42, to: 0.041 } }
        ]
      }
    },
      {
      id: "401920579",
      line: "Xavier Musketeers 83 @ Georgetown Hoyas 85 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Xav", name: "Xavier Musketeers", score: 83,
        players: [
          { name: "Nikos Chitikoudis", min: 19, pts: 10, reb: 5, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 1.25, zScores: { pts: 0.354, reb: 0.651, ast: -0.231, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 1.088, ftImpact: 0, to: 0.041 } },
          { name: "Filip Borovicanin", min: 14, pts: 2, reb: 4, ast: 3, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.64, zScores: { pts: -0.818, reb: 0.296, ast: 0.8, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.326, ftImpact: 0, to: -0.774 } },
          { name: "Jovan Milicevic", min: 32, pts: 4, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 8, ftm: 0, fta: 0, composite: -0.99, zScores: { pts: -0.525, reb: 0.296, ast: 0.285, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -1.249, ftImpact: 0, to: 0.857 } },
          { name: "Tru Washington", min: 37, pts: 11, reb: 4, ast: 3, stl: 2, blk: 2, to: 1, tpm: 3, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: 6.76, zScores: { pts: 0.5, reb: 0.296, ast: 0.8, stl: 1.345, blk: 1.874, tpm: 1.594, fgImpact: 0.309, ftImpact: 0, to: 0.041 } },
          { name: "Chance Westry", min: 34, pts: 23, reb: 1, ast: 6, stl: 3, blk: 0, to: 5, tpm: 2, fgm: 7, fga: 14, ftm: 7, fta: 9, composite: 4.61, zScores: { pts: 2.258, reb: -0.769, ast: 2.348, stl: 2.372, blk: -0.459, tpm: 0.845, fgImpact: 0.541, ftImpact: 0.696, to: -3.222 } },
          { name: "Rolyns Aligbe", min: 15, pts: 4, reb: 0, ast: 0, stl: 2, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 2, composite: -1.9, zScores: { pts: -0.525, reb: -1.124, ast: -0.747, stl: 1.345, blk: 0.707, tpm: -0.654, fgImpact: 0.505, ftImpact: -2.267, to: 0.857 } },
          { name: "Gabriel Pozzato", min: 26, pts: 26, reb: 6, ast: 1, stl: 2, blk: 1, to: 1, tpm: 5, fgm: 9, fga: 12, ftm: 3, fta: 4, composite: 11.6, zScores: { pts: 2.698, reb: 1.006, ast: -0.231, stl: 1.345, blk: 0.707, tpm: 3.092, fgImpact: 2.801, ftImpact: 0.137, to: 0.041 } },
          { name: "Ruben Dominguez", min: 23, pts: 3, reb: 0, ast: 1, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 3, fta: 3, composite: -0.23, zScores: { pts: -0.672, reb: -1.124, ast: -0.231, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: -0.702, ftImpact: 1.27, to: 0.857 } }
        ]
      },
      home: {
        abbr: "GTown", name: "Georgetown Hoyas", score: 85,
        players: [
          { name: "Josiah Parker", min: 32, pts: 5, reb: 6, ast: 8, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: 4.54, zScores: { pts: -0.379, reb: 1.006, ast: 3.379, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: 0.154, ftImpact: -0.71, to: 0.857 } },
          { name: "Caleb Williams", min: 34, pts: 19, reb: 6, ast: 4, stl: 1, blk: 0, to: 1, tpm: 5, fgm: 7, fga: 7, ftm: 0, fta: 0, composite: 9.98, zScores: { pts: 1.672, reb: 1.006, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 3.092, fgImpact: 2.997, ftImpact: 0, to: 0.041 } },
          { name: "Vince Iwuchukwu", min: 22, pts: 12, reb: 5, ast: 0, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 4, fga: 7, ftm: 4, fta: 8, composite: -2.03, zScores: { pts: 0.647, reb: 0.651, ast: -0.747, stl: 0.318, blk: 0.707, tpm: -0.654, fgImpact: 0.66, ftImpact: -2.84, to: -0.774 } },
          { name: "Kayvaun Mulready", min: 38, pts: 15, reb: 1, ast: 3, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 13, ftm: 1, fta: 2, composite: 2.8, zScores: { pts: 1.086, reb: -0.769, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: -0.667, ftImpact: -0.71, to: 0.857 } },
          { name: "Jaland Lowe", min: 36, pts: 28, reb: 1, ast: 6, stl: 2, blk: 1, to: 8, tpm: 4, fgm: 9, fga: 15, ftm: 6, fta: 8, composite: 5.32, zScores: { pts: 2.991, reb: -0.769, ast: 2.348, stl: 1.345, blk: 0.707, tpm: 2.343, fgImpact: 1.748, ftImpact: 0.273, to: -5.669 } },
          { name: "Chol Machot", min: 18, pts: 6, reb: 4, ast: 0, stl: 0, blk: 4, to: 3, tpm: 0, fgm: 3, fga: 3, ftm: 0, fta: 0, composite: 1.85, zScores: { pts: -0.232, reb: 0.296, ast: -0.747, stl: -0.709, blk: 4.206, tpm: -0.654, fgImpact: 1.284, ftImpact: 0, to: -1.59 } },
          { name: "Gabriel Landeira", min: 20, pts: 0, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.36, zScores: { pts: -1.111, reb: 0.651, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401918099",
      line: "Louisville Cardinals 84 @ Virginia Tech Hokies 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Lou", name: "Louisville Cardinals", score: 84,
        players: [
          { name: "Alvaro Folgueiras", min: 28, pts: 11, reb: 6, ast: 1, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 1.91, zScores: { pts: 0.5, reb: 1.006, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: -0.042, ftImpact: 0, to: -0.774 } },
          { name: "Flory Bidunga", min: 30, pts: 15, reb: 8, ast: 4, stl: 0, blk: 2, to: 3, tpm: 0, fgm: 5, fga: 11, ftm: 5, fta: 8, composite: 1.79, zScores: { pts: 1.086, reb: 1.716, ast: 1.316, stl: -0.709, blk: 1.874, tpm: -0.654, fgImpact: 0.035, ftImpact: -1.284, to: -1.59 } },
          { name: "Adrian Wooley", min: 29, pts: 8, reb: 5, ast: 3, stl: 1, blk: 0, to: 3, tpm: 1, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: -1.65, zScores: { pts: 0.061, reb: 0.651, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.821, ftImpact: -0.71, to: -1.59 } },
          { name: "Karter Knox", min: 30, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 5, ftm: 5, fta: 6, composite: -0.49, zScores: { pts: 0.354, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.196, ftImpact: 0.983, to: -0.774 } },
          { name: "Jackson Shelstad", min: 39, pts: 16, reb: 3, ast: 5, stl: 2, blk: 0, to: 2, tpm: 2, fgm: 5, fga: 12, ftm: 4, fta: 4, composite: 5.34, zScores: { pts: 1.233, reb: -0.059, ast: 1.832, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: -0.316, ftImpact: 1.693, to: -0.774 } },
          { name: "Boyuan Zhang", min: 1, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "LJ Wells", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.41, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.041 } },
          { name: "Obinna Ekezie Jr.", min: 16, pts: 10, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 2, fgm: 4, fga: 6, ftm: 0, fta: 2, composite: 0.7, zScores: { pts: 0.354, reb: 0.651, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 0.845, fgImpact: 1.011, ftImpact: -2.267, to: 0.857 } },
          { name: "De'Shayne Montgomery", min: 22, pts: 14, reb: 3, ast: 3, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 5, fga: 7, ftm: 3, fta: 4, composite: 4.42, zScores: { pts: 0.94, reb: -0.059, ast: 0.8, stl: 0.318, blk: 0.707, tpm: 0.096, fgImpact: 1.439, ftImpact: 0.137, to: 0.041 } }
        ]
      },
      home: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: 80,
        players: [
          { name: "Miles Heide", min: 26, pts: 6, reb: 4, ast: 0, stl: 3, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 2.37, zScores: { pts: -0.232, reb: 0.296, ast: -0.747, stl: 2.372, blk: -0.459, tpm: -0.654, fgImpact: 0.934, ftImpact: 0, to: 0.857 } },
          { name: "Amani Hansberry", min: 32, pts: 15, reb: 7, ast: 2, stl: 1, blk: 1, to: 3, tpm: 2, fgm: 5, fga: 14, ftm: 3, fta: 6, composite: -0.14, zScores: { pts: 1.086, reb: 1.361, ast: 0.285, stl: 0.318, blk: 0.707, tpm: 0.845, fgImpact: -1.018, ftImpact: -2.13, to: -1.59 } },
          { name: "Butta Johnson", min: 36, pts: 17, reb: 4, ast: 3, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 6, fga: 11, ftm: 2, fta: 2, composite: 4.82, zScores: { pts: 1.379, reb: 0.296, ast: 0.8, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: 0.814, ftImpact: 0.847, to: -0.774 } },
          { name: "Ben Hammond", min: 25, pts: 5, reb: 3, ast: 3, stl: 3, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 9, ftm: 1, fta: 1, composite: -1.14, zScores: { pts: -0.379, reb: -0.059, ast: 0.8, stl: 2.372, blk: -0.459, tpm: -0.654, fgImpact: -1.6, ftImpact: 0.423, to: -1.59 } },
          { name: "Isaiah Elohim", min: 30, pts: 8, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 9, ftm: 2, fta: 2, composite: -0.66, zScores: { pts: 0.061, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: -0.821, ftImpact: 0.847, to: 0.857 } },
          { name: "Sin'Cere Jones", min: 8, pts: 4, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -2.44, zScores: { pts: -0.525, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0.847, to: 0.857 } },
          { name: "Musa Sagnia", min: 13, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -1.48, zScores: { pts: -0.818, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Jaylen Curry", min: 18, pts: 21, reb: 1, ast: 1, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 7, fga: 13, ftm: 5, fta: 6, composite: 4.61, zScores: { pts: 1.965, reb: -0.769, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: 0.892, ftImpact: 0.983, to: 0.041 } },
          { name: "Tyler Johnson", min: 12, pts: 2, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -1.64, zScores: { pts: -0.818, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.428, ftImpact: 0, to: 0.857 } }
        ]
      }
    },
      {
      id: "401927749",
      line: "East Carolina Pirates 73 @ Memphis Tigers 89 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "ECU", name: "East Carolina Pirates", score: 73,
        players: [
          { name: "Daithi Quinn", min: 12, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.43, zScores: { pts: -0.672, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.077, ftImpact: 0, to: 0.041 } },
          { name: "Larry Olayinka", min: 12, pts: 2, reb: 1, ast: 1, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 2, composite: 2.24, zScores: { pts: -0.818, reb: -0.769, ast: -0.231, stl: 0.318, blk: 3.04, tpm: -0.654, fgImpact: -0.351, ftImpact: 0.847, to: 0.857 } },
          { name: "Kaden Cooper", min: 21, pts: 12, reb: 3, ast: 0, stl: 0, blk: 1, to: 2, tpm: 1, fgm: 4, fga: 7, ftm: 3, fta: 4, composite: -0.04, zScores: { pts: 0.647, reb: -0.059, ast: -0.747, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: 0.66, ftImpact: 0.137, to: -0.774 } },
          { name: "Cian Medley", min: 33, pts: 8, reb: 1, ast: 2, stl: 0, blk: 1, to: 4, tpm: 1, fgm: 2, fga: 5, ftm: 3, fta: 4, composite: -2.8, zScores: { pts: 0.061, reb: -0.769, ast: 0.285, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: -0.196, ftImpact: 0.137, to: -2.406 } },
          { name: "Brycen Blaine", min: 22, pts: 17, reb: 6, ast: 1, stl: 1, blk: 0, to: 4, tpm: 3, fgm: 4, fga: 12, ftm: 6, fta: 7, composite: 1.51, zScores: { pts: 1.379, reb: 1.006, ast: -0.231, stl: 0.318, blk: -0.459, tpm: 1.594, fgImpact: -1.095, ftImpact: 1.407, to: -2.406 } },
          { name: "Jordyn Buchanan", min: 6, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.26, zScores: { pts: -0.818, reb: -1.124, ast: -0.231, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0.847, to: 0.857 } },
          { name: "Jayshayne Woodard", min: 7, pts: 1, reb: 1, ast: 4, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.72, zScores: { pts: -0.965, reb: -0.769, ast: 1.316, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: -0.71, to: -0.774 } },
          { name: "Kaseem Watson", min: 25, pts: 10, reb: 9, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 2, composite: 0.76, zScores: { pts: 0.354, reb: 2.071, ast: -0.231, stl: -0.709, blk: -0.459, tpm: 0.096, fgImpact: 0.309, ftImpact: -0.71, to: 0.041 } },
          { name: "Matthew Hinton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Maxim Klitschko", min: 21, pts: 5, reb: 5, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 1, fta: 2, composite: -0.83, zScores: { pts: -0.379, reb: 0.651, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.154, ftImpact: -0.71, to: 0.857 } },
          { name: "Eli DeLaurier", min: 3, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.58, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0, to: 0.857 } },
          { name: "Ashton McCullough", min: 6, pts: 2, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.81, zScores: { pts: -0.818, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0.847, to: 0.857 } },
          { name: "Trevor Best", min: 29, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 3, fga: 10, ftm: 3, fta: 7, composite: -9.26, zScores: { pts: 0.207, reb: -0.059, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.172, ftImpact: -3.264, to: -2.406 } }
        ]
      },
      home: {
        abbr: "Mem", name: "Memphis Tigers", score: 89,
        players: [
          { name: "Tylik Weeks", min: 23, pts: 10, reb: 4, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 5, fga: 14, ftm: 0, fta: 0, composite: -1.73, zScores: { pts: 0.354, reb: 0.296, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -1.018, ftImpact: 0, to: 0.041 } },
          { name: "Maxim Logue", min: 14, pts: 3, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 2, composite: -1.55, zScores: { pts: -0.672, reb: 0.296, ast: -0.747, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: 0.077, ftImpact: -0.71, to: 0.857 } },
          { name: "Rihards Vavers", min: 30, pts: 9, reb: 3, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 3, fga: 9, ftm: 1, fta: 2, composite: 0.97, zScores: { pts: 0.207, reb: -0.059, ast: -0.231, stl: 1.345, blk: -0.459, tpm: 0.845, fgImpact: -0.821, ftImpact: -0.71, to: 0.857 } },
          { name: "Luke Almodovar", min: 24, pts: 16, reb: 1, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 5, fga: 13, ftm: 5, fta: 6, composite: 1.88, zScores: { pts: 1.233, reb: -0.769, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.667, ftImpact: 0.983, to: 0.857 } },
          { name: "Jayden Reid", min: 28, pts: 23, reb: 5, ast: 4, stl: 6, blk: 0, to: 3, tpm: 3, fgm: 6, fga: 13, ftm: 8, fta: 11, composite: 9.32, zScores: { pts: 2.258, reb: 0.651, ast: 1.316, stl: 5.454, blk: -0.459, tpm: 1.594, fgImpact: 0.112, ftImpact: -0.014, to: -1.59 } },
          { name: "William Whorton", min: 6, pts: 0, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.85, zScores: { pts: -1.111, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Corneilous Williams", min: 20, pts: 10, reb: 5, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 2, fta: 2, composite: 1.71, zScores: { pts: 0.354, reb: 0.651, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 1.362, ftImpact: 0.847, to: 0.041 } },
          { name: "Cello Jackson Jr.", min: 13, pts: 4, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -2.79, zScores: { pts: -0.525, reb: -0.059, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.196, ftImpact: 0, to: 0.041 } },
          { name: "Parker Pounds", min: 2, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.43, zScores: { pts: -1.111, reb: -1.124, ast: -0.231, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Julius Thedford", min: 11, pts: 4, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -0.34, zScores: { pts: -0.525, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.077, ftImpact: 0.847, to: 0.857 } },
          { name: "Josh Holloway", min: 13, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 4, ftm: 6, fta: 6, composite: 0.67, zScores: { pts: 0.354, reb: -0.059, ast: -0.747, stl: 0.318, blk: -0.459, tpm: -0.654, fgImpact: 0.154, ftImpact: 2.54, to: -0.774 } },
          { name: "Brandin Cummings", min: 16, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.07, zScores: { pts: -1.111, reb: -0.414, ast: 0.285, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -1.053, ftImpact: 0, to: 0.041 } }
        ]
      }
    },
      {
      id: "401929195",
      line: "Western Oregon Wolves 50 @ Oregon State Beavers 109 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WORU", name: "Western Oregon Wolves", score: 50,
        players: [

        ]
      },
      home: {
        abbr: "OrSt", name: "Oregon State Beavers", score: 109,
        players: [
          { name: "DeShawn Gory", min: 26, pts: 8, reb: 10, ast: 5, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 9, ftm: 0, fta: 0, composite: 2.5, zScores: { pts: 0.061, reb: 2.426, ast: 1.832, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.042, ftImpact: 0, to: 0.041 } },
          { name: "Xavion Staton", min: 23, pts: 16, reb: 9, ast: 1, stl: 0, blk: 4, to: 0, tpm: 0, fgm: 7, fga: 9, ftm: 2, fta: 2, composite: 9.91, zScores: { pts: 1.233, reb: 2.071, ast: -0.231, stl: -0.709, blk: 4.206, tpm: -0.654, fgImpact: 2.295, ftImpact: 0.847, to: 0.857 } },
          { name: "Josiah Lake II", min: 23, pts: 11, reb: 3, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 9, ftm: 3, fta: 4, composite: 2.43, zScores: { pts: 0.5, reb: -0.059, ast: 0.8, stl: 1.345, blk: -0.459, tpm: -0.654, fgImpact: -0.042, ftImpact: 0.137, to: 0.857 } },
          { name: "Legend Smiley", min: 18, pts: 14, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 2, fta: 2, composite: 3.67, zScores: { pts: 0.94, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: 2.343, fgImpact: 1.011, ftImpact: 0.847, to: 0.857 } },
          { name: "Daniel Freitag", min: 23, pts: 15, reb: 3, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 3, fta: 5, composite: 3.34, zScores: { pts: 1.086, reb: -0.059, ast: 1.832, stl: 0.318, blk: -0.459, tpm: 0.845, fgImpact: 0.737, ftImpact: -0.997, to: 0.041 } },
          { name: "Kahu Treacher", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.94, zScores: { pts: -1.111, reb: -0.769, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Peteris Pinnis", min: 19, pts: 5, reb: 4, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 1, fta: 2, composite: -0.5, zScores: { pts: -0.379, reb: 0.296, ast: 0.285, stl: -0.709, blk: 0.707, tpm: -0.654, fgImpact: -0.196, ftImpact: -0.71, to: 0.857 } },
          { name: "Jackson Rasmussen", min: 11, pts: 5, reb: 2, ast: 2, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.379, reb: -0.414, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: -0.196, ftImpact: 0, to: 0.041 } },
          { name: "Chisom Okpara", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -3.59, zScores: { pts: -1.111, reb: -0.414, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: -0.351, ftImpact: 0, to: 0.857 } },
          { name: "Yabi Aklog", min: 11, pts: 8, reb: 3, ast: 2, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 3, fta: 4, composite: 1.88, zScores: { pts: 0.061, reb: -0.059, ast: 0.285, stl: -0.709, blk: 0.707, tpm: 0.096, fgImpact: 0.505, ftImpact: 0.137, to: 0.857 } },
          { name: "Jemai Lake", min: 17, pts: 13, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 5, ftm: 2, fta: 3, composite: 4.26, zScores: { pts: 0.793, reb: 0.296, ast: 1.316, stl: 0.318, blk: -0.459, tpm: 0.096, fgImpact: 2.141, ftImpact: -0.287, to: 0.041 } },
          { name: "Sean Blakely Drummond", min: 2, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.95, zScores: { pts: -1.111, reb: -1.124, ast: -0.747, stl: -0.709, blk: -0.459, tpm: -0.654, fgImpact: 0, ftImpact: 0, to: 0.857 } },
          { name: "Chris Johnson", min: 18, pts: 14, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 5, fga: 8, ftm: 0, fta: 0, composite: 4.96, zScores: { pts: 0.94, reb: -0.414, ast: 0.285, stl: 0.318, blk: -0.459, tpm: 2.343, fgImpact: 1.088, ftImpact: 0, to: 0.857 } }
        ]
      }
    }
    ]
  },
    "2026-12-31": {
    games: [
      {
      id: "401920583",
      line: "UConn Huskies 72 @ Butler Bulldogs 60 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UConn", name: "UConn Huskies", score: 72,
        players: [
          { name: "Colben Landrew", min: 27, pts: 12, reb: 6, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 7, ftm: 2, fta: 4, composite: 2, zScores: { pts: 0.655, reb: 1.152, ast: 0.982, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 1.371, ftImpact: -1.164, to: 0.778 } },
          { name: "Jayden Ross", min: 36, pts: 13, reb: 7, ast: 2, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 9, ftm: 4, fta: 6, composite: 2.97, zScores: { pts: 0.8, reb: 1.547, ast: 0.353, stl: 0.507, blk: -0.474, tpm: 0.136, fgImpact: -0.207, ftImpact: -0.469, to: 0.778 } },
          { name: "Na'jai Hines", min: 27, pts: 17, reb: 4, ast: 2, stl: 1, blk: 4, to: 4, tpm: 0, fgm: 7, fga: 11, ftm: 3, fta: 6, composite: 4.35, zScores: { pts: 1.381, reb: 0.36, ast: 0.353, stl: 0.507, blk: 5.246, tpm: -0.684, fgImpact: 1.459, ftImpact: -1.746, to: -2.523 } },
          { name: "Junior County", min: 34, pts: 12, reb: 3, ast: 4, stl: 2, blk: 1, to: 4, tpm: 2, fgm: 3, fga: 7, ftm: 4, fta: 6, composite: 2.53, zScores: { pts: 0.655, reb: -0.035, ast: 1.611, stl: 1.628, blk: 0.956, tpm: 0.955, fgImpact: -0.251, ftImpact: -0.469, to: -2.523 } },
          { name: "Braylon Mullins", min: 29, pts: 11, reb: 5, ast: 3, stl: 3, blk: 1, to: 3, tpm: 1, fgm: 3, fga: 8, ftm: 4, fta: 4, composite: 5.15, zScores: { pts: 0.51, reb: 0.756, ast: 0.982, stl: 2.749, blk: 0.956, tpm: 0.136, fgImpact: -0.634, ftImpact: 1.391, to: -1.698 } },
          { name: "Egor Amosov", min: 13, pts: 0, reb: 4, ast: 3, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -1.56, zScores: { pts: -1.086, reb: 0.36, ast: 0.982, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.047 } },
          { name: "Jacob Ross", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Oskar Giltay", min: 13, pts: 0, reb: 2, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -2.29, zScores: { pts: -1.086, reb: -0.431, ast: -0.276, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: 0, ftImpact: -0.93, to: 0.778 } },
          { name: "Nils Machowski", min: 19, pts: 7, reb: 1, ast: 0, stl: 1, blk: 1, to: 1, tpm: 1, fgm: 2, fga: 6, ftm: 2, fta: 4, composite: -2.09, zScores: { pts: -0.07, reb: -0.827, ast: -0.906, stl: 0.507, blk: 0.956, tpm: 0.136, fgImpact: -0.678, ftImpact: -1.164, to: -0.047 } },
          { name: "Jaye Nash", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } }
        ]
      },
      home: {
        abbr: "Butl", name: "Butler Bulldogs", score: 60,
        players: [
          { name: "Asim Djulovic", min: 26, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -3.75, zScores: { pts: -0.796, reb: -0.827, ast: 0.353, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.489, ftImpact: 0, to: 0.778 } },
          { name: "Samis Calderon", min: 16, pts: 0, reb: 2, ast: 0, stl: 1, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -1.63, zScores: { pts: -1.086, reb: -0.431, ast: -0.906, stl: 0.507, blk: 0.956, tpm: -0.684, fgImpact: -0.767, ftImpact: 0, to: 0.778 } },
          { name: "Drayton Jones", min: 26, pts: 14, reb: 7, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 8, fta: 9, composite: 6.07, zScores: { pts: 0.945, reb: 1.547, ast: -0.276, stl: -0.614, blk: 2.386, tpm: -0.684, fgImpact: 0.133, ftImpact: 1.852, to: 0.778 } },
          { name: "Eduardo Klafke", min: 36, pts: 16, reb: 4, ast: 3, stl: 3, blk: 0, to: 2, tpm: 4, fgm: 6, fga: 14, ftm: 0, fta: 2, composite: 4.22, zScores: { pts: 1.236, reb: 0.36, ast: 0.982, stl: 2.749, blk: -0.474, tpm: 2.595, fgImpact: -0.502, ftImpact: -1.859, to: -0.873 } },
          { name: "Jalen Jackson", min: 30, pts: 9, reb: 6, ast: 6, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 3, fga: 12, ftm: 3, fta: 4, composite: -0.16, zScores: { pts: 0.22, reb: 1.152, ast: 2.869, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -2.167, ftImpact: 0.113, to: -1.698 } },
          { name: "Treyson Anderson", min: 14, pts: 5, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.36, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -0.295, ftImpact: 0, to: 0.778 } },
          { name: "Samu Adler", min: 23, pts: 8, reb: 1, ast: 0, stl: 2, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 8, ftm: 2, fta: 2, composite: -1.17, zScores: { pts: 0.075, reb: -0.827, ast: -0.906, stl: 1.628, blk: -0.474, tpm: -0.684, fgImpact: -0.634, ftImpact: 0.695, to: -0.047 } },
          { name: "Baron Walker", min: 17, pts: 3, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -2.64, zScores: { pts: -0.651, reb: -0.431, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -1.106, ftImpact: 0, to: 0.778 } },
          { name: "Jordan Ellerbee", min: 12, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 3, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -4.74, zScores: { pts: -0.651, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -0.339, ftImpact: 0, to: -1.698 } }
        ]
      }
    },
      {
      id: "401924709",
      line: "Sarah Lawrence Gryphons 52 @ Columbia Lions 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "SLC", name: "Sarah Lawrence Gryphons", score: 52,
        players: [

        ]
      },
      home: {
        abbr: "Colum", name: "Columbia Lions", score: 112,
        players: [
          { name: "Connor Igoe", min: 14, pts: 9, reb: 5, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 4, composite: -0.35, zScores: { pts: 0.22, reb: 0.756, ast: 1.611, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 1.327, ftImpact: -2.441, to: -0.047 } },
          { name: "Mason Ritter", min: 17, pts: 8, reb: 6, ast: 6, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 5.86, zScores: { pts: 0.075, reb: 1.152, ast: 2.869, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: 1.327, ftImpact: 0, to: 0.778 } },
          { name: "Josh Pratt", min: 21, pts: 14, reb: 1, ast: 5, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 6, fga: 13, ftm: 0, fta: 0, composite: 3.18, zScores: { pts: 0.945, reb: -0.827, ast: 2.24, stl: 0.507, blk: -0.474, tpm: 0.955, fgImpact: -0.118, ftImpact: 0, to: -0.047 } },
          { name: "Gerard O'Keefe", min: 19, pts: 12, reb: 2, ast: 2, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: 4.93, zScores: { pts: 0.655, reb: -0.431, ast: 0.353, stl: 0.507, blk: -0.474, tpm: 2.595, fgImpact: 0.943, ftImpact: 0, to: 0.778 } },
          { name: "Josiah Cunningham", min: 12, pts: 8, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 3, fta: 3, composite: -0.33, zScores: { pts: 0.075, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.855, ftImpact: 1.043, to: 0.778 } },
          { name: "Luke Cruz", min: 4, pts: 0, reb: 1, ast: 1, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -1.086, reb: -0.827, ast: -0.276, stl: -0.614, blk: 2.386, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Douglas Langford", min: 19, pts: 10, reb: 9, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 5, fga: 5, ftm: 0, fta: 0, composite: 4.06, zScores: { pts: 0.365, reb: 2.339, ast: -0.906, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: 2.138, ftImpact: 0, to: 0.778 } },
          { name: "Leland Coleman", min: 8, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -3.2, zScores: { pts: -0.36, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.088, ftImpact: 0, to: -0.873 } },
          { name: "Nigel Clarkson", min: 11, pts: 2, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.796, reb: -0.431, ast: 0.353, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 0, to: -0.873 } },
          { name: "Richard Nweke", min: 4, pts: 0, reb: 3, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -1.086, reb: -0.035, ast: -0.276, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.047 } },
          { name: "Trae Nunn", min: 20, pts: 13, reb: 6, ast: 3, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 4.18, zScores: { pts: 0.8, reb: 1.152, ast: 0.982, stl: -0.614, blk: -0.474, tpm: 1.775, fgImpact: 0.604, ftImpact: 0, to: -0.047 } },
          { name: "Nino Zarkovic", min: 6, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -2.99, zScores: { pts: -0.651, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.428, ftImpact: 0, to: -0.873 } },
          { name: "Michael Madueme", min: 13, pts: 7, reb: 4, ast: 1, stl: 1, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 4, fta: 4, composite: 3.44, zScores: { pts: -0.07, reb: 0.36, ast: -0.276, stl: 0.507, blk: 0.956, tpm: 0.136, fgImpact: -0.339, ftImpact: 1.391, to: 0.778 } },
          { name: "Gabe Hornberger", min: 14, pts: 12, reb: 4, ast: 1, stl: 0, blk: 0, to: 0, tpm: 4, fgm: 4, fga: 7, ftm: 0, fta: 0, composite: 3.58, zScores: { pts: 0.655, reb: 0.36, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 2.595, fgImpact: 0.56, ftImpact: 0, to: 0.778 } },
          { name: "Hampton Sanders", min: 18, pts: 9, reb: 4, ast: 5, stl: 1, blk: 0, to: 2, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 4.27, zScores: { pts: 0.22, reb: 0.36, ast: 2.24, stl: 0.507, blk: -0.474, tpm: 1.775, fgImpact: 0.516, ftImpact: 0, to: -0.873 } }
        ]
      }
    },
      {
      id: "401929147",
      line: "Life Pacific Warriors 67 @ San Diego State Aztecs 99 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "LPU", name: "Life Pacific Warriors", score: 67,
        players: [

        ]
      },
      home: {
        abbr: "SDSU", name: "San Diego State Aztecs", score: 99,
        players: [
          { name: "Luka Skoric", min: 22, pts: 5, reb: 5, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 3, composite: -0.42, zScores: { pts: -0.36, reb: 0.756, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 1.043, to: 0.778 } },
          { name: "Bear Cherry", min: 17, pts: 23, reb: 9, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 8, fga: 12, ftm: 7, fta: 9, composite: 5.78, zScores: { pts: 2.251, reb: 2.339, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 1.887, ftImpact: 0.574, to: 0.778 } },
          { name: "Chance Gladden", min: 20, pts: 14, reb: 4, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 12, fta: 12, composite: 5.67, zScores: { pts: 0.945, reb: 0.36, ast: 1.611, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -0.722, ftImpact: 4.172, to: -0.047 } },
          { name: "Isaiah Sy", min: 25, pts: 14, reb: 7, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 4, fga: 8, ftm: 5, fta: 5, composite: 5.22, zScores: { pts: 0.945, reb: 1.547, ast: 0.982, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.177, ftImpact: 1.738, to: 0.778 } },
          { name: "Latrell Davis", min: 23, pts: 16, reb: 4, ast: 2, stl: 2, blk: 0, to: 2, tpm: 4, fgm: 5, fga: 10, ftm: 2, fta: 2, composite: 5.74, zScores: { pts: 1.236, reb: 0.36, ast: 0.353, stl: 1.628, blk: -0.474, tpm: 2.595, fgImpact: 0.221, ftImpact: 0.695, to: -0.873 } },
          { name: "Luca Vincini", min: 14, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -3.28, zScores: { pts: -0.796, reb: -0.431, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 0, to: -0.047 } },
          { name: "Samson Mashebinu", min: 7, pts: 4, reb: 4, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 2, composite: -1.3, zScores: { pts: -0.506, reb: 0.36, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 0.695, to: 0.778 } },
          { name: "Thokbor Majak", min: 8, pts: 0, reb: 2, ast: 0, stl: 0, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -0.94, zScores: { pts: -1.086, reb: -0.431, ast: -0.906, stl: -0.614, blk: 2.386, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Jel Malek", min: 5, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.506, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.088, ftImpact: 0, to: 0.778 } },
          { name: "Cooper Cornelius", min: 5, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -3.62, zScores: { pts: -0.941, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: -0.582, to: 0.778 } },
          { name: "David Torresani", min: 21, pts: 2, reb: 1, ast: 4, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 1, composite: -4.25, zScores: { pts: -0.796, reb: -0.827, ast: 1.611, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.489, ftImpact: -0.93, to: -0.047 } },
          { name: "Raymar Gonzales", min: 8, pts: 5, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -4.22, zScores: { pts: -0.36, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.088, ftImpact: 0, to: -0.873 } },
          { name: "Zach White", min: 25, pts: 9, reb: 4, ast: 1, stl: 0, blk: 1, to: 0, tpm: 3, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: 3.72, zScores: { pts: 0.22, reb: 0.36, ast: -0.276, stl: -0.614, blk: 0.956, tpm: 1.775, fgImpact: 0.516, ftImpact: 0, to: 0.778 } }
        ]
      }
    },
      {
      id: "401920582",
      line: "Marquette Golden Eagles 81 @ Creighton Bluejays 91 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Marq", name: "Marquette Golden Eagles", score: 81,
        players: [
          { name: "Sananda Fru", min: 21, pts: 6, reb: 6, ast: 0, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 4, ftm: 2, fta: 2, composite: -2.66, zScores: { pts: -0.215, reb: 1.152, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.088, ftImpact: 0.695, to: -1.698 } },
          { name: "Royce Parham", min: 35, pts: 22, reb: 5, ast: 1, stl: 0, blk: 1, to: 3, tpm: 4, fgm: 7, fga: 14, ftm: 4, fta: 5, composite: 4.6, zScores: { pts: 2.106, reb: 0.756, ast: -0.276, stl: -0.614, blk: 0.956, tpm: 2.595, fgImpact: 0.309, ftImpact: 0.461, to: -1.698 } },
          { name: "Damarius Owens", min: 17, pts: 2, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 1, composite: -2.51, zScores: { pts: -0.796, reb: -0.431, ast: 0.982, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.339, ftImpact: -0.93, to: 0.778 } },
          { name: "Nolan Minessale", min: 35, pts: 15, reb: 14, ast: 5, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 16, ftm: 7, fta: 9, composite: 2.98, zScores: { pts: 1.091, reb: 4.317, ast: 2.24, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -2.89, ftImpact: 0.574, to: -1.698 } },
          { name: "Adrien Stevens", min: 31, pts: 9, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 16, ftm: 2, fta: 3, composite: -1.82, zScores: { pts: 0.22, reb: -0.035, ast: 0.982, stl: 0.507, blk: -0.474, tpm: 0.136, fgImpact: -3.701, ftImpact: -0.234, to: 0.778 } },
          { name: "Joshua Clark", min: 11, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.42, zScores: { pts: -1.086, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Caedin Hamilton", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Alex Egbuonu", min: 11, pts: 5, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -1.6, zScores: { pts: -0.36, reb: -0.431, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.472, ftImpact: 0, to: -0.047 } },
          { name: "Michael Phillips II", min: 13, pts: 6, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 3, ftm: 1, fta: 5, composite: -4.23, zScores: { pts: -0.215, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.472, ftImpact: -3.37, to: 0.778 } },
          { name: "Colin Porter", min: 23, pts: 16, reb: 2, ast: 1, stl: 0, blk: 0, to: 1, tpm: 5, fgm: 5, fga: 8, ftm: 1, fta: 2, composite: 3.21, zScores: { pts: 1.236, reb: -0.431, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 3.414, fgImpact: 0.988, ftImpact: -0.582, to: -0.047 } }
        ]
      },
      home: {
        abbr: "Crei", name: "Creighton Bluejays", score: 91,
        players: [
          { name: "Oswin Erhunmwunse", min: 14, pts: 9, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 5, ftm: 1, fta: 1, composite: -0.04, zScores: { pts: 0.22, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 1.327, ftImpact: 0.348, to: 0.778 } },
          { name: "Jackson McAndrew", min: 29, pts: 12, reb: 8, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 8, ftm: 2, fta: 4, composite: 1.98, zScores: { pts: 0.655, reb: 1.943, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: 0.177, ftImpact: -1.164, to: 0.778 } },
          { name: "Wes Enis", min: 33, pts: 27, reb: 6, ast: 4, stl: 2, blk: 0, to: 1, tpm: 2, fgm: 8, fga: 17, ftm: 9, fta: 11, composite: 8.9, zScores: { pts: 2.832, reb: 1.152, ast: 1.611, stl: 1.628, blk: -0.474, tpm: 0.955, fgImpact: -0.03, ftImpact: 1.27, to: -0.047 } },
          { name: "BJ Davis", min: 31, pts: 12, reb: 4, ast: 6, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 5, fga: 10, ftm: 2, fta: 3, composite: 2.05, zScores: { pts: 0.655, reb: 0.36, ast: 2.869, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.221, ftImpact: -0.234, to: -0.047 } },
          { name: "Austin Swartz", min: 11, pts: 0, reb: 1, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.14, zScores: { pts: -1.086, reb: -0.827, ast: -0.276, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Trevon Carter-Givens", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Jasen Green", min: 12, pts: 2, reb: 4, ast: 1, stl: 1, blk: 2, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 2, fta: 4, composite: 0.73, zScores: { pts: -0.796, reb: 0.36, ast: -0.276, stl: 0.507, blk: 2.386, tpm: -0.684, fgImpact: -0.383, ftImpact: -1.164, to: 0.778 } },
          { name: "Fredrick King", min: 18, pts: 4, reb: 6, ast: 0, stl: 0, blk: 3, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 2, composite: 1.27, zScores: { pts: -0.506, reb: 1.152, ast: -0.906, stl: -0.614, blk: 3.816, tpm: -0.684, fgImpact: 0.088, ftImpact: -1.859, to: 0.778 } },
          { name: "Katrelle Harmon", min: 28, pts: 13, reb: 3, ast: 4, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 3, fga: 8, ftm: 7, fta: 8, composite: -0.75, zScores: { pts: 0.8, reb: -0.035, ast: 1.611, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -0.634, ftImpact: 1.504, to: -3.349 } },
          { name: "Brody Robinson", min: 3, pts: 2, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -2.59, zScores: { pts: -0.796, reb: -1.222, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0.695, to: 0.778 } },
          { name: "Hudson Greer", min: 20, pts: 10, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 5, ftm: 0, fta: 0, composite: 2.52, zScores: { pts: 0.365, reb: -0.035, ast: -0.906, stl: 0.507, blk: -0.474, tpm: 0.955, fgImpact: 1.327, ftImpact: 0, to: 0.778 } }
        ]
      }
    },
      {
      id: "401917387",
      line: "UC San Diego Tritons 101 @ Cal State Fullerton Titans 92 (Final/OT)",
      completed: true,
      statusText: "Final/OT",
      away: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: 101,
        players: [
          { name: "Jake Holmes", min: 20, pts: 5, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -1.61, zScores: { pts: -0.36, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.855, ftImpact: 0, to: -0.047 } },
          { name: "Jaden Vance", min: 34, pts: 6, reb: 9, ast: 2, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 7, ftm: 2, fta: 2, composite: 1.41, zScores: { pts: -0.215, reb: 2.339, ast: 0.353, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -1.062, ftImpact: 0.695, to: -0.047 } },
          { name: "Leo Beath", min: 37, pts: 8, reb: 6, ast: 6, stl: 4, blk: 0, to: 3, tpm: 0, fgm: 2, fga: 7, ftm: 4, fta: 6, composite: 3.58, zScores: { pts: 0.075, reb: 1.152, ast: 2.869, stl: 3.871, blk: -0.474, tpm: -0.684, fgImpact: -1.062, ftImpact: -0.469, to: -1.698 } },
          { name: "Jordan Johnson", min: 23, pts: 4, reb: 4, ast: 6, stl: 1, blk: 0, to: 4, tpm: 0, fgm: 1, fga: 2, ftm: 2, fta: 3, composite: -0.64, zScores: { pts: -0.506, reb: 0.36, ast: 2.869, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: -0.234, to: -2.523 } },
          { name: "Kayde Dotson", min: 36, pts: 19, reb: 3, ast: 1, stl: 1, blk: 0, to: 0, tpm: 4, fgm: 7, fga: 14, ftm: 1, fta: 3, composite: 3.56, zScores: { pts: 1.671, reb: -0.035, ast: -0.276, stl: 0.507, blk: -0.474, tpm: 2.595, fgImpact: 0.309, ftImpact: -1.511, to: 0.778 } },
          { name: "Olavi Suutela", min: 5, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -2.81, zScores: { pts: -0.506, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.855, ftImpact: 0, to: -0.047 } },
          { name: "Cade Pendleton", min: 3, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.086, reb: -0.827, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Dimitrije Vukicevic", min: 6, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 4, tpm: 0, fgm: 2, fga: 3, ftm: 0, fta: 1, composite: -6.99, zScores: { pts: -0.506, reb: -0.827, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.472, ftImpact: -0.93, to: -2.523 } },
          { name: "Alex Chaikin", min: 25, pts: 20, reb: 4, ast: 4, stl: 3, blk: 1, to: 1, tpm: 4, fgm: 5, fga: 5, ftm: 6, fta: 8, composite: 12.4, zScores: { pts: 1.816, reb: 0.36, ast: 1.611, stl: 2.749, blk: 0.956, tpm: 2.595, fgImpact: 2.138, ftImpact: 0.227, to: -0.047 } },
          { name: "Tom Beattie", min: 24, pts: 20, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 4, fgm: 8, fga: 10, ftm: 0, fta: 0, composite: 5.03, zScores: { pts: 1.816, reb: -0.431, ast: 0.353, stl: -0.614, blk: -0.474, tpm: 2.595, fgImpact: 2.654, ftImpact: 0, to: -0.873 } },
          { name: "Nate Calmese", min: 12, pts: 11, reb: 1, ast: 1, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 6, ftm: 1, fta: 2, composite: 0.71, zScores: { pts: 0.51, reb: -0.827, ast: -0.276, stl: 0.507, blk: -0.474, tpm: 0.955, fgImpact: 0.943, ftImpact: -0.582, to: -0.047 } }
        ]
      },
      home: {
        abbr: "CSUF", name: "Cal State Fullerton Titans", score: 92,
        players: [

        ]
      }
    },
      {
      id: "401927752",
      line: "Charlotte 49ers 77 @ Florida Atlantic Owls 82 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UNCC", name: "Charlotte 49ers", score: 77,
        players: [
          { name: "Arden Conyers", min: 21, pts: 3, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -2.1, zScores: { pts: -0.651, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -0.339, ftImpact: 0, to: 0.778 } },
          { name: "Dylan Grant", min: 19, pts: 5, reb: 1, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 3, fta: 4, composite: -1.88, zScores: { pts: -0.36, reb: -0.827, ast: -0.906, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: -0.339, ftImpact: 0.113, to: 0.778 } },
          { name: "Michael Walz", min: 22, pts: 6, reb: 6, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 1.01, zScores: { pts: -0.215, reb: 1.152, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: -0.295, ftImpact: 0, to: 0.778 } },
          { name: "Keyshuan Tillery", min: 35, pts: 25, reb: 8, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 6, fga: 18, ftm: 11, fta: 11, composite: 6.88, zScores: { pts: 2.542, reb: 1.943, ast: 1.611, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: -2.035, ftImpact: 3.824, to: -0.873 } },
          { name: "Dorian Finister", min: 20, pts: 6, reb: 0, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 5, ftm: 2, fta: 2, composite: -2.64, zScores: { pts: -0.215, reb: -1.222, ast: -0.906, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -0.295, ftImpact: 0.695, to: -0.047 } },
          { name: "Jayden Fort", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Tyler McKinley", min: 14, pts: 3, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 2, composite: -4.73, zScores: { pts: -0.651, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.339, ftImpact: -0.582, to: -0.047 } },
          { name: "Peyton Marshall", min: 18, pts: 7, reb: 8, ast: 0, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 5, fta: 8, composite: 0.31, zScores: { pts: -0.07, reb: 1.943, ast: -0.906, stl: 0.507, blk: 0.956, tpm: -0.684, fgImpact: -0.339, ftImpact: -1.05, to: -0.047 } },
          { name: "Frank Oguche", min: 20, pts: 6, reb: 0, ast: 0, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -1.77, zScores: { pts: -0.215, reb: -1.222, ast: -0.906, stl: -0.614, blk: 0.956, tpm: 0.955, fgImpact: -0.678, ftImpact: 0, to: -0.047 } },
          { name: "Chaze Harris", min: 25, pts: 16, reb: 4, ast: 1, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 6, fga: 9, ftm: 3, fta: 4, composite: 4.09, zScores: { pts: 1.236, reb: 0.36, ast: -0.276, stl: 1.628, blk: -0.474, tpm: 0.136, fgImpact: 1.415, ftImpact: 0.113, to: -0.047 } }
        ]
      },
      home: {
        abbr: "FAU", name: "Florida Atlantic Owls", score: 82,
        players: [
          { name: "Josh Harris", min: 36, pts: 16, reb: 9, ast: 1, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 8, fga: 14, ftm: 0, fta: 1, composite: 0.84, zScores: { pts: 1.236, reb: 2.339, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 1.12, ftImpact: -0.93, to: -0.873 } },
          { name: "Tacko Ifaola", min: 25, pts: 0, reb: 10, ast: 0, stl: 0, blk: 2, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: 0.96, zScores: { pts: -1.086, reb: 2.735, ast: -0.906, stl: -0.614, blk: 2.386, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.873 } },
          { name: "Felipe Quinones", min: 23, pts: 6, reb: 5, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 8, ftm: 0, fta: 1, composite: -0.41, zScores: { pts: -0.215, reb: 0.756, ast: 1.611, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.634, ftImpact: -0.93, to: 0.778 } },
          { name: "Jelani Hamilton", min: 33, pts: 14, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 2, fgm: 4, fga: 9, ftm: 4, fta: 4, composite: 2.13, zScores: { pts: 0.945, reb: -0.035, ast: -0.906, stl: 0.507, blk: -0.474, tpm: 0.955, fgImpact: -0.207, ftImpact: 1.391, to: -0.047 } },
          { name: "Kanaan Carlyle", min: 36, pts: 33, reb: 3, ast: 2, stl: 4, blk: 1, to: 0, tpm: 4, fgm: 11, fga: 20, ftm: 7, fta: 9, composite: 14.05, zScores: { pts: 3.702, reb: -0.035, ast: 0.353, stl: 3.871, blk: 0.956, tpm: 2.595, fgImpact: 1.253, ftImpact: 0.574, to: 0.778 } },
          { name: "Mason Porter-Brown", min: 12, pts: 1, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 1, fta: 2, composite: -4.39, zScores: { pts: -0.941, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.767, ftImpact: -0.582, to: 0.778 } },
          { name: "Kieran Mullen", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 2, fta: 4, composite: -4.51, zScores: { pts: -0.506, reb: -0.827, ast: -0.906, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: -0.722, ftImpact: -1.164, to: -0.047 } },
          { name: "Braeden Speed", min: 22, pts: 8, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: 0.35, zScores: { pts: 0.075, reb: -0.035, ast: 0.353, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: 0.133, ftImpact: 0, to: -0.047 } }
        ]
      }
    },
      {
      id: "401927753",
      line: "North Texas Mean Green 78 @ Wichita State Shockers 80 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "N TX", name: "North Texas Mean Green", score: 78,
        players: [
          { name: "Ousmane Ndour", min: 16, pts: 0, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.086, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.047 } },
          { name: "Reece Robinson", min: 26, pts: 6, reb: 3, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 6, ftm: 0, fta: 2, composite: -2.76, zScores: { pts: -0.215, reb: -0.035, ast: -0.906, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: 0.133, ftImpact: -1.859, to: 0.778 } },
          { name: "EJ Horton", min: 16, pts: 4, reb: 1, ast: 0, stl: 2, blk: 1, to: 5, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: -4.17, zScores: { pts: -0.506, reb: -0.827, ast: -0.906, stl: 1.628, blk: 0.956, tpm: 0.136, fgImpact: -0.722, ftImpact: -0.582, to: -3.349 } },
          { name: "Je'Shawn Stevenson", min: 37, pts: 32, reb: 2, ast: 2, stl: 1, blk: 1, to: 1, tpm: 4, fgm: 12, fga: 15, ftm: 4, fta: 4, composite: 12.86, zScores: { pts: 3.557, reb: -0.431, ast: 0.353, stl: 0.507, blk: 0.956, tpm: 2.595, fgImpact: 3.98, ftImpact: 1.391, to: -0.047 } },
          { name: "Amar Amkou", min: 17, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 3, fta: 4, composite: -0.72, zScores: { pts: -0.36, reb: 0.756, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 0.113, to: 0.778 } },
          { name: "Mitchell Holmes", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.2, zScores: { pts: -1.086, reb: -0.827, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "TJ Crumble", min: 13, pts: 0, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -4.13, zScores: { pts: -1.086, reb: -0.431, ast: 0.353, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.15, ftImpact: 0, to: -0.047 } },
          { name: "Aeneas Alexander", min: 25, pts: 12, reb: 5, ast: 0, stl: 2, blk: 0, to: 4, tpm: 2, fgm: 5, fga: 10, ftm: 0, fta: 0, composite: 0.31, zScores: { pts: 0.655, reb: 0.756, ast: -0.906, stl: 1.628, blk: -0.474, tpm: 0.955, fgImpact: 0.221, ftImpact: 0, to: -2.523 } },
          { name: "Cole Franklin", min: 24, pts: 4, reb: 1, ast: 2, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.31, zScores: { pts: -0.506, reb: -0.827, ast: 0.353, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: 0.855, ftImpact: 0, to: 0.778 } },
          { name: "Cash Chavis", min: 24, pts: 15, reb: 3, ast: 3, stl: 2, blk: 0, to: 3, tpm: 1, fgm: 6, fga: 10, ftm: 2, fta: 2, composite: 3.36, zScores: { pts: 1.091, reb: -0.035, ast: 0.982, stl: 1.628, blk: -0.474, tpm: 0.136, fgImpact: 1.032, ftImpact: 0.695, to: -1.698 } }
        ]
      },
      home: {
        abbr: "WichSt", name: "Wichita State Shockers", score: 80,
        players: [
          { name: "Dillon Battie", min: 23, pts: 5, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 1, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: -0.71, zScores: { pts: -0.36, reb: -0.035, ast: -0.906, stl: 0.507, blk: -0.474, tpm: 0.136, fgImpact: 0.472, ftImpact: 0, to: -0.047 } },
          { name: "William Berg", min: 27, pts: 15, reb: 3, ast: 0, stl: 0, blk: 2, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 9, fta: 11, composite: 2.98, zScores: { pts: 1.091, reb: -0.035, ast: -0.906, stl: -0.614, blk: 2.386, tpm: -0.684, fgImpact: 0.516, ftImpact: 1.27, to: -0.047 } },
          { name: "Kenyon Giles", min: 22, pts: 14, reb: 1, ast: 1, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 3.38, zScores: { pts: 0.945, reb: -0.827, ast: -0.276, stl: 1.628, blk: -0.474, tpm: 0.955, fgImpact: 0.649, ftImpact: 0, to: 0.778 } },
          { name: "Bryce Heard", min: 17, pts: 2, reb: 1, ast: 0, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.26, zScores: { pts: -0.796, reb: -0.827, ast: -0.906, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: -0.339, ftImpact: 0, to: -0.047 } },
          { name: "Jahari Long", min: 30, pts: 15, reb: 2, ast: 4, stl: 3, blk: 0, to: 3, tpm: 2, fgm: 5, fga: 12, ftm: 3, fta: 4, composite: 3.37, zScores: { pts: 1.091, reb: -0.431, ast: 1.611, stl: 2.749, blk: -0.474, tpm: 0.955, fgImpact: -0.546, ftImpact: 0.113, to: -1.698 } },
          { name: "Emmanuel Okorafor", min: 13, pts: 7, reb: 7, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 4, ftm: 1, fta: 4, composite: -2.79, zScores: { pts: -0.07, reb: 1.547, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.899, ftImpact: -2.441, to: -0.047 } },
          { name: "Jordan Frison", min: 25, pts: 17, reb: 2, ast: 4, stl: 1, blk: 0, to: 2, tpm: 1, fgm: 5, fga: 7, ftm: 6, fta: 10, composite: 1.6, zScores: { pts: 1.381, reb: -0.431, ast: 1.611, stl: 0.507, blk: -0.474, tpm: 0.136, fgImpact: 1.371, ftImpact: -1.632, to: -0.873 } },
          { name: "TJ Williams", min: 17, pts: 2, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.47, zScores: { pts: -0.796, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.339, ftImpact: 0, to: 0.778 } },
          { name: "Michael Gray Jr.", min: 26, pts: 3, reb: 1, ast: 1, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 3, ftm: 1, fta: 1, composite: -3.56, zScores: { pts: -0.651, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.339, ftImpact: 0.348, to: -0.047 } }
        ]
      }
    },
      {
      id: "401924727",
      line: "Cornell Big Red 66 @ Gonzaga Bulldogs 112 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Corn", name: "Cornell Big Red", score: 66,
        players: [
          { name: "Quinn Gibson", min: 18, pts: 13, reb: 4, ast: 0, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 9, ftm: 2, fta: 2, composite: 0.56, zScores: { pts: 0.8, reb: 0.36, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 0.604, ftImpact: 0.695, to: -0.047 } },
          { name: "Mikehi Williams", min: 19, pts: 4, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.71, zScores: { pts: -0.506, reb: -0.827, ast: 0.353, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.088, ftImpact: 0, to: -0.047 } },
          { name: "Kaspar Sepp", min: 20, pts: 7, reb: 2, ast: 3, stl: 0, blk: 0, to: 4, tpm: 1, fgm: 2, fga: 8, ftm: 2, fta: 2, composite: -3.74, zScores: { pts: -0.07, reb: -0.431, ast: 0.982, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -1.445, ftImpact: 0.695, to: -2.523 } },
          { name: "Mateen Rafiq", min: 20, pts: 6, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 9, ftm: 0, fta: 0, composite: -2.5, zScores: { pts: -0.215, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: -1.828, ftImpact: 0, to: 0.778 } },
          { name: "Jacob Beccles", min: 16, pts: 4, reb: 2, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 2, ftm: 4, fta: 4, composite: 0.14, zScores: { pts: -0.506, reb: -0.431, ast: -0.276, stl: 0.507, blk: 0.956, tpm: -0.684, fgImpact: -0.767, ftImpact: 1.391, to: -0.047 } },
          { name: "Blake Lecklitner", min: 6, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.97, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.767, ftImpact: 0, to: 0.778 } },
          { name: "Jax Abalos", min: 15, pts: 15, reb: 3, ast: 0, stl: 0, blk: 0, to: 1, tpm: 3, fgm: 6, fga: 11, ftm: 0, fta: 0, composite: 1.44, zScores: { pts: 1.091, reb: -0.035, ast: -0.906, stl: -0.614, blk: -0.474, tpm: 1.775, fgImpact: 0.649, ftImpact: 0, to: -0.047 } },
          { name: "Ty Iwanonkiw", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -4.59, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Gioacchino Panzini", min: 15, pts: 2, reb: 1, ast: 2, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 6, ftm: 0, fta: 0, composite: -4.58, zScores: { pts: -0.796, reb: -0.827, ast: 0.353, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.489, ftImpact: 0, to: -0.047 } },
          { name: "Ian Imegwu", min: 7, pts: 6, reb: 0, ast: 1, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -1.81, zScores: { pts: -0.215, reb: -1.222, ast: -0.276, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: 0.088, ftImpact: 0, to: -0.047 } },
          { name: "Luke Kennevan", min: 7, pts: 4, reb: 2, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 4, ftm: 0, fta: 0, composite: -2.75, zScores: { pts: -0.506, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.088, ftImpact: 0, to: 0.778 } },
          { name: "Sage Mateo", min: 18, pts: 5, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 1, fgm: 1, fga: 3, ftm: 2, fta: 2, composite: -2.3, zScores: { pts: -0.36, reb: -0.827, ast: 0.353, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -0.339, ftImpact: 0.695, to: -0.873 } },
          { name: "JJ Sanchez", min: 7, pts: 0, reb: 0, ast: 3, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -2.7, zScores: { pts: -1.086, reb: -1.222, ast: 0.982, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Trey Williams", min: 4, pts: 0, reb: 2, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 1, composite: -5.17, zScores: { pts: -1.086, reb: -0.431, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: -0.93, to: -0.047 } },
          { name: "Ryan Burbach", min: 14, pts: 0, reb: 6, ast: 0, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 1, ftm: 0, fta: 0, composite: -1.1, zScores: { pts: -1.086, reb: 1.152, ast: -0.906, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -0.383, ftImpact: 0, to: 0.778 } },
          { name: "Elijah Griffin", min: 6, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 2, ftm: 0, fta: 0, composite: -4.35, zScores: { pts: -1.086, reb: -1.222, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -0.767, ftImpact: 0, to: 0.778 } },
          { name: "DaMaryon Fishburn", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.03, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: -0.047 } }
        ]
      },
      home: {
        abbr: "Gonz", name: "Gonzaga Bulldogs", score: 112,
        players: [
          { name: "Braden Huff", min: 26, pts: 21, reb: 7, ast: 1, stl: 2, blk: 3, to: 0, tpm: 0, fgm: 8, fga: 11, ftm: 5, fta: 7, composite: 10.92, zScores: { pts: 1.961, reb: 1.547, ast: -0.276, stl: 1.628, blk: 3.816, tpm: -0.684, fgImpact: 2.27, ftImpact: -0.121, to: 0.778 } },
          { name: "Massamba Diop", min: 20, pts: 2, reb: 6, ast: 1, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: 0.56, zScores: { pts: -0.796, reb: 1.152, ast: -0.276, stl: -0.614, blk: 0.956, tpm: -0.684, fgImpact: 0.044, ftImpact: 0, to: 0.778 } },
          { name: "Davis Fogle", min: 28, pts: 20, reb: 7, ast: 4, stl: 1, blk: 0, to: 0, tpm: 3, fgm: 8, fga: 11, ftm: 1, fta: 5, composite: 6.46, zScores: { pts: 1.816, reb: 1.547, ast: 1.611, stl: 0.507, blk: -0.474, tpm: 1.775, fgImpact: 2.27, ftImpact: -3.37, to: 0.778 } },
          { name: "Xaivian Lee", min: 19, pts: 8, reb: 6, ast: 2, stl: 1, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 5, ftm: 4, fta: 4, composite: 1.15, zScores: { pts: 0.075, reb: 1.152, ast: 0.353, stl: 0.507, blk: -0.474, tpm: -0.684, fgImpact: -0.295, ftImpact: 1.391, to: -0.873 } },
          { name: "Isiah Harwell", min: 19, pts: 10, reb: 4, ast: 4, stl: 0, blk: 1, to: 1, tpm: 2, fgm: 2, fga: 11, ftm: 4, fta: 4, composite: 2.38, zScores: { pts: 0.365, reb: 0.36, ast: 1.611, stl: -0.614, blk: 0.956, tpm: 0.955, fgImpact: -2.595, ftImpact: 1.391, to: -0.047 } },
          { name: "Parker Jefferson", min: 2, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.086, reb: -0.827, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Luca Foster", min: 7, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.36, zScores: { pts: -1.086, reb: -1.222, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.15, ftImpact: 0, to: 0.778 } },
          { name: "Izan Almansa", min: 25, pts: 12, reb: 6, ast: 2, stl: 1, blk: 3, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 4, fta: 4, composite: 8.91, zScores: { pts: 0.655, reb: 1.152, ast: 0.353, stl: 0.507, blk: 3.816, tpm: -0.684, fgImpact: 0.943, ftImpact: 1.391, to: 0.778 } },
          { name: "Sam Funches", min: 2, pts: 2, reb: 2, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 2, fta: 2, composite: -1.8, zScores: { pts: -0.796, reb: -0.431, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0.695, to: 0.778 } },
          { name: "Chauncey Wiggins", min: 20, pts: 12, reb: 2, ast: 3, stl: 0, blk: 0, to: 1, tpm: 2, fgm: 5, fga: 9, ftm: 0, fta: 0, composite: 1.63, zScores: { pts: 0.655, reb: -0.431, ast: 0.982, stl: -0.614, blk: -0.474, tpm: 0.955, fgImpact: 0.604, ftImpact: 0, to: -0.047 } },
          { name: "Nathan De Sousa", min: 12, pts: 8, reb: 4, ast: 1, stl: 2, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 8, ftm: 0, fta: 0, composite: -0.89, zScores: { pts: 0.075, reb: 0.36, ast: -0.276, stl: 1.628, blk: -0.474, tpm: -0.684, fgImpact: 0.177, ftImpact: 0, to: -1.698 } },
          { name: "Juwan Ekanga", min: 4, pts: 2, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 2, ftm: 0, fta: 0, composite: -2.85, zScores: { pts: -0.796, reb: -0.827, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.044, ftImpact: 0, to: 0.778 } },
          { name: "Alonzo Metz", min: 2, pts: 5, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: -0.69, zScores: { pts: -0.36, reb: -1.222, ast: -0.906, stl: 0.507, blk: -0.474, tpm: 0.136, fgImpact: 0.855, ftImpact: 0, to: 0.778 } },
          { name: "Javon Bennett", min: 14, pts: 10, reb: 1, ast: 3, stl: 2, blk: 0, to: 1, tpm: 1, fgm: 3, fga: 5, ftm: 3, fta: 3, composite: 3.32, zScores: { pts: 0.365, reb: -0.827, ast: 0.982, stl: 1.628, blk: -0.474, tpm: 0.136, fgImpact: 0.516, ftImpact: 1.043, to: -0.047 } }
        ]
      }
    },
      {
      id: "401917389",
      line: "UC Santa Barbara Gauchos 64 @ California Baptist Lancers 57 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: 64,
        players: [
          { name: "Eric Dibami", min: 22, pts: 3, reb: 6, ast: 1, stl: 1, blk: 1, to: 1, tpm: 0, fgm: 1, fga: 2, ftm: 1, fta: 5, composite: -2.37, zScores: { pts: -0.651, reb: 1.152, ast: -0.276, stl: 0.507, blk: 0.956, tpm: -0.684, fgImpact: 0.044, ftImpact: -3.37, to: -0.047 } },
          { name: "Marvin McGhee IV", min: 28, pts: 5, reb: 4, ast: 1, stl: 2, blk: 1, to: 1, tpm: 1, fgm: 1, fga: 7, ftm: 2, fta: 2, composite: 1.22, zScores: { pts: -0.36, reb: 0.36, ast: -0.276, stl: 1.628, blk: 0.956, tpm: 0.136, fgImpact: -1.873, ftImpact: 0.695, to: -0.047 } },
          { name: "CJ Shaw", min: 34, pts: 22, reb: 5, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 8, fga: 13, ftm: 5, fta: 5, composite: 5.46, zScores: { pts: 2.106, reb: 0.756, ast: 0.353, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: 1.504, ftImpact: 1.738, to: -0.047 } },
          { name: "Miro Little", min: 25, pts: 5, reb: 1, ast: 4, stl: 0, blk: 0, to: 5, tpm: 1, fgm: 1, fga: 5, ftm: 2, fta: 2, composite: -4.29, zScores: { pts: -0.36, reb: -0.827, ast: 1.611, stl: -0.614, blk: -0.474, tpm: 0.136, fgImpact: -1.106, ftImpact: 0.695, to: -3.349 } },
          { name: "Aidan Mahaney", min: 32, pts: 17, reb: 2, ast: 1, stl: 4, blk: 0, to: 0, tpm: 3, fgm: 6, fga: 15, ftm: 2, fta: 2, composite: 6.43, zScores: { pts: 1.381, reb: -0.431, ast: -0.276, stl: 3.871, blk: -0.474, tpm: 1.775, fgImpact: -0.885, ftImpact: 0.695, to: 0.778 } },
          { name: "Michael Simcoe", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.81, zScores: { pts: -1.086, reb: -0.827, ast: -0.906, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0, ftImpact: 0, to: 0.778 } },
          { name: "Antonio Chol", min: 11, pts: 3, reb: 5, ast: 1, stl: 0, blk: 1, to: 0, tpm: 1, fgm: 1, fga: 4, ftm: 0, fta: 1, composite: -0.57, zScores: { pts: -0.651, reb: 0.756, ast: -0.276, stl: -0.614, blk: 0.956, tpm: 0.136, fgImpact: -0.722, ftImpact: -0.93, to: 0.778 } },
          { name: "Koat Keat Tong", min: 15, pts: 5, reb: 5, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 1, composite: -0.06, zScores: { pts: -0.36, reb: 0.756, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: 0.472, ftImpact: 0.348, to: 0.778 } },
          { name: "Viljami Vartiainen", min: 7, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 0, fta: 0, composite: -5.5, zScores: { pts: -1.086, reb: -1.222, ast: -0.276, stl: -0.614, blk: -0.474, tpm: -0.684, fgImpact: -1.917, ftImpact: 0, to: 0.778 } },
          { name: "RJ Smith", min: 22, pts: 4, reb: 5, ast: 2, stl: 1, blk: 1, to: 2, tpm: 1, fgm: 1, fga: 4, ftm: 1, fta: 2, composite: 0.03, zScores: { pts: -0.506, reb: 0.756, ast: 0.353, stl: 0.507, blk: 0.956, tpm: 0.136, fgImpact: -0.722, ftImpact: -0.582, to: -0.873 } }
        ]
      },
      home: {
        abbr: "CBU", name: "California Baptist Lancers", score: 57,
        players: [

        ]
      }
    }
    ]
  },
    "2027-01-01": {
    games: [
      {
      id: "401929294",
      line: "Westminster (UT) Griffins 57 @ Utah State Aggies 87 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "WUUT", name: "Westminster (UT) Griffins", score: 57,
        players: [

        ]
      },
      home: {
        abbr: "UtSt", name: "Utah State Aggies", score: 87,
        players: [
          { name: "Will Hornseth", min: 23, pts: 16, reb: 6, ast: 4, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 6, fga: 7, ftm: 4, fta: 4, composite: 6.93, zScores: { pts: 1.222, reb: 1.25, ast: 1.598, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 2.105, ftImpact: 1.635, to: 0.701 } },
          { name: "Karson Templin", min: 24, pts: 11, reb: 7, ast: 1, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 5, fga: 9, ftm: 1, fta: 1, composite: -0.6, zScores: { pts: 0.521, reb: 1.64, ast: -0.372, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0.398, ftImpact: 0.409, to: -1.62 } },
          { name: "Solomon Callaghan", min: 15, pts: 2, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -4.21, zScores: { pts: -0.74, reb: -0.699, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: -0.862, ftImpact: 0, to: 0.701 } },
          { name: "Mason Falslev", min: 35, pts: 15, reb: 6, ast: 6, stl: 3, blk: 1, to: 0, tpm: 0, fgm: 7, fga: 12, ftm: 1, fta: 3, composite: 9.04, zScores: { pts: 1.081, reb: 1.25, ast: 2.91, stl: 3.054, blk: 1.334, tpm: -0.602, fgImpact: 0.815, ftImpact: -1.499, to: 0.701 } },
          { name: "Dallin Hall", min: 31, pts: 10, reb: 6, ast: 5, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 11, ftm: 0, fta: 0, composite: 4.65, zScores: { pts: 0.381, reb: 1.25, ast: 2.254, stl: 0.602, blk: -0.349, tpm: 1.123, fgImpact: -1.309, ftImpact: 0, to: 0.701 } },
          { name: "Kingston Tosi", min: 22, pts: 11, reb: 3, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 4, fga: 6, ftm: 2, fta: 3, composite: 0.8, zScores: { pts: 0.521, reb: 0.081, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: 0.833, ftImpact: -0.136, to: -0.073 } },
          { name: "Sean Felts", min: 8, pts: 6, reb: 0, ast: 0, stl: 0, blk: 0, to: 1, tpm: 0, fgm: 3, fga: 5, ftm: 0, fta: 0, composite: -3.54, zScores: { pts: -0.18, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0.41, ftImpact: 0, to: -0.073 } },
          { name: "Ace Reiser", min: 5, pts: 3, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -3.16, zScores: { pts: -0.6, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: -0.434, ftImpact: 0, to: 0.701 } },
          { name: "Jordan Boyd", min: 3, pts: 0, reb: 0, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.36, zScores: { pts: -1.021, reb: -1.089, ast: -0.372, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: 0.701 } },
          { name: "Brayden Boe", min: 25, pts: 11, reb: 8, ast: 3, stl: 2, blk: 0, to: 0, tpm: 2, fgm: 4, fga: 9, ftm: 1, fta: 4, composite: 3.89, zScores: { pts: 0.521, reb: 2.03, ast: 0.941, stl: 1.828, blk: -0.349, tpm: 1.123, fgImpact: -0.452, ftImpact: -2.453, to: 0.701 } },
          { name: "AJ Bates", min: 9, pts: 2, reb: 3, ast: 3, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -0.23, zScores: { pts: -0.74, reb: 0.081, ast: 0.941, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -0.862, ftImpact: 0, to: 0.701 } }
        ]
      }
    },
      {
      id: "401922526",
      line: "Drake Bulldogs 67 @ Murray State Racers 88 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "Drake", name: "Drake Bulldogs", score: 67,
        players: [
          { name: "Gabe Oldham", min: 34, pts: 12, reb: 9, ast: 1, stl: 0, blk: 0, to: 6, tpm: 0, fgm: 4, fga: 5, ftm: 4, fta: 7, composite: -2.77, zScores: { pts: 0.661, reb: 2.42, ast: -0.372, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 1.261, ftImpact: -1.226, to: -3.942 } },
          { name: "Jon Carroll", min: 37, pts: 10, reb: 6, ast: 2, stl: 1, blk: 0, to: 3, tpm: 0, fgm: 4, fga: 6, ftm: 2, fta: 4, composite: -0.31, zScores: { pts: 0.381, reb: 1.25, ast: 0.285, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: 0.833, ftImpact: -1.09, to: -1.62 } },
          { name: "Dre Kindell", min: 31, pts: 10, reb: 0, ast: 1, stl: 1, blk: 0, to: 5, tpm: 0, fgm: 4, fga: 10, ftm: 2, fta: 2, composite: -4.66, zScores: { pts: 0.381, reb: -1.089, ast: -0.372, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -0.88, ftImpact: 0.818, to: -3.168 } },
          { name: "Owen Larson", min: 27, pts: 11, reb: 1, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 6, ftm: 3, fta: 4, composite: -0.34, zScores: { pts: 0.521, reb: -0.699, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: -0.018, ftImpact: 0.273, to: -0.847 } },
          { name: "Eli Shetlar", min: 17, pts: 3, reb: 2, ast: 3, stl: 0, blk: 0, to: 0, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.27, zScores: { pts: -0.6, reb: -0.309, ast: 0.941, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: -1.291, ftImpact: 0, to: 0.701 } },
          { name: "Justin Burns", min: 9, pts: 6, reb: 3, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 2, fta: 2, composite: 0.32, zScores: { pts: -0.18, reb: 0.081, ast: -0.372, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0.845, ftImpact: 0.818, to: 0.701 } },
          { name: "Bryson Bahl", min: 17, pts: 7, reb: 2, ast: 2, stl: 0, blk: 3, to: 0, tpm: 1, fgm: 3, fga: 7, ftm: 0, fta: 0, composite: 4.53, zScores: { pts: -0.04, reb: -0.309, ast: 0.285, stl: -0.625, blk: 4.699, tpm: 0.261, fgImpact: -0.446, ftImpact: 0, to: 0.701 } },
          { name: "Dothan Ijadimbola", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 2, composite: -5.92, zScores: { pts: -1.021, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: -1.908, to: 0.701 } },
          { name: "Andrew Alia", min: 27, pts: 8, reb: 2, ast: 2, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 4, ftm: 0, fta: 0, composite: 0.22, zScores: { pts: 0.1, reb: -0.309, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: 0.839, ftImpact: 0, to: -0.847 } }
        ]
      },
      home: {
        abbr: "Mur", name: "Murray State Racers", score: 88,
        players: [
          { name: "Brigham Rogers", min: 23, pts: 5, reb: 2, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 2, fga: 3, ftm: 1, fta: 2, composite: 0.13, zScores: { pts: -0.32, reb: -0.309, ast: -0.372, stl: 3.054, blk: -0.349, tpm: -0.602, fgImpact: 0.416, ftImpact: -0.545, to: -0.847 } },
          { name: "Talis Soulhac", min: 19, pts: 2, reb: 1, ast: 1, stl: 3, blk: 0, to: 2, tpm: 0, fgm: 1, fga: 1, ftm: 0, fta: 0, composite: -0.13, zScores: { pts: -0.74, reb: -0.699, ast: -0.372, stl: 3.054, blk: -0.349, tpm: -0.602, fgImpact: 0.422, ftImpact: 0, to: -0.847 } },
          { name: "Roman Domon", min: 37, pts: 41, reb: 5, ast: 4, stl: 1, blk: 0, to: 1, tpm: 4, fgm: 14, fga: 22, ftm: 9, fta: 11, composite: 14.47, zScores: { pts: 4.725, reb: 0.861, ast: 1.598, stl: 0.602, blk: -0.349, tpm: 2.849, fgImpact: 2.486, ftImpact: 1.772, to: -0.073 } },
          { name: "Brayden Shorter", min: 22, pts: 6, reb: 3, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 5, ftm: 0, fta: 0, composite: 0.6, zScores: { pts: -0.18, reb: 0.081, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: -0.44, ftImpact: 0, to: 0.701 } },
          { name: "Lachlan Crate", min: 16, pts: 8, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 4, fga: 6, ftm: 0, fta: 0, composite: -1.67, zScores: { pts: 0.1, reb: -0.699, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0.833, ftImpact: 0, to: 0.701 } },
          { name: "Jonas Boulefaa", min: 17, pts: 12, reb: 3, ast: 0, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 5, fga: 6, ftm: 0, fta: 0, composite: 2.25, zScores: { pts: 0.661, reb: 0.081, ast: -1.028, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: 1.683, ftImpact: 0, to: 0.701 } },
          { name: "Pavle Nikolic", min: 13, pts: 3, reb: 4, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: -1.92, zScores: { pts: -0.6, reb: 0.471, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: -1.291, ftImpact: 0, to: -0.073 } },
          { name: "Dillon Butler", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.021, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: 0.701 } },
          { name: "Mathis Courbon", min: 4, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.021, reb: -0.699, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: 0.701 } },
          { name: "Ben Shtolzberg", min: 9, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 3, ftm: 0, fta: 0, composite: -5.3, zScores: { pts: -1.021, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: -1.285, ftImpact: 0, to: 0.701 } },
          { name: "Kaden Magwood", min: 18, pts: 7, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 1, fgm: 3, fga: 6, ftm: 0, fta: 0, composite: -0.3, zScores: { pts: -0.04, reb: -1.089, ast: -0.372, stl: 0.602, blk: -0.349, tpm: 0.261, fgImpact: -0.018, ftImpact: 0, to: 0.701 } },
          { name: "Christian Jones", min: 20, pts: 4, reb: 5, ast: 3, stl: 2, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 5, ftm: 0, fta: 1, composite: 1.52, zScores: { pts: -0.46, reb: 0.861, ast: 0.941, stl: 1.828, blk: -0.349, tpm: -0.602, fgImpact: -0.44, ftImpact: -0.954, to: 0.701 } },
          { name: "Navon Shabazz", min: 1, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -4.01, zScores: { pts: -1.021, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: 0.701 } }
        ]
      }
    },
      {
      id: "401922527",
      line: "UIC Flames 66 @ Belmont Bruins 78 (Final)",
      completed: true,
      statusText: "Final",
      away: {
        abbr: "UIC", name: "UIC Flames", score: 66,
        players: [
          { name: "DJ Hudson", min: 17, pts: 2, reb: 7, ast: 1, stl: 1, blk: 2, to: 2, tpm: 0, fgm: 1, fga: 5, ftm: 0, fta: 0, composite: 1.41, zScores: { pts: -0.74, reb: 1.64, ast: -0.372, stl: 0.602, blk: 3.016, tpm: -0.602, fgImpact: -1.291, ftImpact: 0, to: -0.847 } },
          { name: "Rashund Washington Jr.", min: 33, pts: 14, reb: 6, ast: 1, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 4, fga: 11, ftm: 6, fta: 6, composite: 2.54, zScores: { pts: 0.941, reb: 1.25, ast: -0.372, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -1.309, ftImpact: 2.453, to: -0.073 } },
          { name: "Mekhi Lowery", min: 31, pts: 10, reb: 4, ast: 3, stl: 1, blk: 2, to: 1, tpm: 1, fgm: 4, fga: 8, ftm: 1, fta: 3, composite: 4.08, zScores: { pts: 0.381, reb: 0.471, ast: 0.941, stl: 0.602, blk: 3.016, tpm: 0.261, fgImpact: -0.024, ftImpact: -1.499, to: -0.073 } },
          { name: "Benny Gealer", min: 34, pts: 26, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 6, fgm: 6, fga: 14, ftm: 8, fta: 9, composite: 7.55, zScores: { pts: 2.623, reb: -0.309, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 4.575, fgImpact: -0.892, ftImpact: 2.317, to: -0.073 } },
          { name: "Gabe Cupps", min: 23, pts: 2, reb: 1, ast: 4, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -1.13, zScores: { pts: -0.74, reb: -0.699, ast: 1.598, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -0.862, ftImpact: 0, to: -0.073 } },
          { name: "Nano Barrantes", min: 5, pts: 0, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -3.62, zScores: { pts: -1.021, reb: -0.699, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: 0.701 } },
          { name: "Lucas Scroggins", min: 11, pts: 4, reb: 4, ast: 0, stl: 0, blk: 1, to: 0, tpm: 0, fgm: 2, fga: 2, ftm: 0, fta: 0, composite: 0.63, zScores: { pts: -0.46, reb: 0.471, ast: -1.028, stl: -0.625, blk: 1.334, tpm: -0.602, fgImpact: 0.845, ftImpact: 0, to: 0.701 } },
          { name: "Jayce Nathaniel", min: 16, pts: 2, reb: 3, ast: 0, stl: 1, blk: 0, to: 1, tpm: 0, fgm: 1, fga: 4, ftm: 0, fta: 0, composite: -2.97, zScores: { pts: -0.74, reb: 0.081, ast: -1.028, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -0.862, ftImpact: 0, to: -0.073 } },
          { name: "Andy Johnson", min: 17, pts: 2, reb: 0, ast: 1, stl: 1, blk: 0, to: 0, tpm: 0, fgm: 0, fga: 5, ftm: 2, fta: 2, composite: -3.17, zScores: { pts: -0.74, reb: -1.089, ast: -0.372, stl: 0.602, blk: -0.349, tpm: -0.602, fgImpact: -2.141, ftImpact: 0.818, to: 0.701 } },
          { name: "Ahmad Henderson II", min: 13, pts: 4, reb: 1, ast: 0, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 2, fga: 6, ftm: 0, fta: 0, composite: -3.93, zScores: { pts: -0.46, reb: -0.699, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: -0.868, ftImpact: 0, to: 0.701 } }
        ]
      },
      home: {
        abbr: "Belm", name: "Belmont Bruins", score: 78,
        players: [
          { name: "Eoin Dillon", min: 25, pts: 10, reb: 4, ast: 4, stl: 0, blk: 0, to: 2, tpm: 2, fgm: 3, fga: 10, ftm: 2, fta: 2, composite: 0.84, zScores: { pts: 0.381, reb: 0.471, ast: 1.598, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: -1.731, ftImpact: 0.818, to: -0.847 } },
          { name: "Vincent Neugebauer", min: 28, pts: 14, reb: 10, ast: 2, stl: 0, blk: 0, to: 3, tpm: 0, fgm: 6, fga: 6, ftm: 2, fta: 2, composite: 4.19, zScores: { pts: 0.941, reb: 2.81, ast: 0.285, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 2.534, ftImpact: 0.818, to: -1.62 } },
          { name: "Matthew Zobrist", min: 28, pts: 6, reb: 4, ast: 2, stl: 0, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 0, fta: 0, composite: 1.84, zScores: { pts: -0.18, reb: 0.471, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 1.123, fgImpact: 0.416, ftImpact: 0, to: 0.701 } },
          { name: "Jack Smiley", min: 34, pts: 13, reb: 2, ast: 5, stl: 1, blk: 1, to: 2, tpm: 0, fgm: 6, fga: 10, ftm: 1, fta: 5, composite: 0.65, zScores: { pts: 0.801, reb: -0.309, ast: 2.254, stl: 0.602, blk: 1.334, tpm: -0.602, fgImpact: 0.821, ftImpact: -3.407, to: -0.847 } },
          { name: "Jabez Jenkins", min: 27, pts: 13, reb: 3, ast: 1, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 5, fga: 8, ftm: 2, fta: 2, composite: 1.37, zScores: { pts: 0.801, reb: 0.081, ast: -0.372, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: 0.827, ftImpact: 0.818, to: -0.073 } },
          { name: "Charlie Gersmehl", min: 11, pts: 9, reb: 1, ast: 1, stl: 0, blk: 0, to: 0, tpm: 0, fgm: 3, fga: 5, ftm: 3, fta: 4, composite: -1.02, zScores: { pts: 0.241, reb: -0.699, ast: -0.372, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0.41, ftImpact: 0.273, to: 0.701 } },
          { name: "Kayden Fish", min: 3, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 2, tpm: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, composite: -5.56, zScores: { pts: -1.021, reb: -1.089, ast: -1.028, stl: -0.625, blk: -0.349, tpm: -0.602, fgImpact: 0, ftImpact: 0, to: -0.847 } },
          { name: "Ethan Sage", min: 15, pts: 1, reb: 3, ast: 1, stl: 0, blk: 1, to: 1, tpm: 0, fgm: 0, fga: 0, ftm: 1, fta: 2, composite: -1.68, zScores: { pts: -0.88, reb: 0.081, ast: -0.372, stl: -0.625, blk: 1.334, tpm: -0.602, fgImpact: 0, ftImpact: -0.545, to: -0.073 } },
          { name: "Aleksa Ristic", min: 14, pts: 3, reb: 2, ast: 2, stl: 0, blk: 0, to: 1, tpm: 1, fgm: 1, fga: 3, ftm: 0, fta: 0, composite: -1.84, zScores: { pts: -0.6, reb: -0.309, ast: 0.285, stl: -0.625, blk: -0.349, tpm: 0.261, fgImpact: -0.434, ftImpact: 0, to: -0.073 } },
          { name: "Cooper Haynes", min: 15, pts: 9, reb: 0, ast: 0, stl: 1, blk: 0, to: 0, tpm: 2, fgm: 2, fga: 3, ftm: 3, fta: 3, composite: 1.84, zScores: { pts: 0.241, reb: -1.089, ast: -1.028, stl: 0.602, blk: -0.349, tpm: 1.123, fgImpact: 0.416, ftImpact: 1.226, to: 0.701 } }
        ]
      }
    }
    ]
  },
    "2027-01-02": {
    games: [
      {
      id: "401922769",
      line: "Arizona Wildcats @ Iowa State Cyclones (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "Ariz", name: "Arizona Wildcats", score: null,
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
      id: "401922774",
      line: "Texas Tech Red Raiders @ Cincinnati Bearcats (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "TxTch", name: "Texas Tech Red Raiders", score: null,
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
      id: "401922772",
      line: "Kansas State Wildcats @ Baylor Bears (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "KSU", name: "Kansas State Wildcats", score: null,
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
      id: "401921898",
      line: "Rutgers Scarlet Knights @ Purdue Boilermakers (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "Rut", name: "Rutgers Scarlet Knights", score: null,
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
      id: "401921893",
      line: "Ohio State Buckeyes @ Iowa Hawkeyes (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "OhSt", name: "Ohio State Buckeyes", score: null,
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
      id: "401920585",
      line: "Seton Hall Pirates @ Xavier Musketeers (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "Seton", name: "Seton Hall Pirates", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Xav", name: "Xavier Musketeers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918105",
      line: "Georgia Tech Yellow Jackets @ Syracuse Orange (1/2 - 12:00 PM EST)",
      completed: false,
      statusText: "1/2 - 12:00 PM EST",
      away: {
        abbr: "GaTec", name: "Georgia Tech Yellow Jackets", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Syr", name: "Syracuse Orange", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927217",
      line: "Duquesne Dukes @ VCU Rams (1/2 - 12:30 PM EST)",
      completed: false,
      statusText: "1/2 - 12:30 PM EST",
      away: {
        abbr: "Duques", name: "Duquesne Dukes", score: null,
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
      id: "401902308",
      line: "Georgia Bulldogs @ Ole Miss Rebels (1/2 - 1:00 PM EST)",
      completed: false,
      statusText: "1/2 - 1:00 PM EST",
      away: {
        abbr: "UGA", name: "Georgia Bulldogs", score: null,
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
      id: "401918104",
      line: "Clemson Tigers @ NC State Wolfpack (1/2 - 1:00 PM EST)",
      completed: false,
      statusText: "1/2 - 1:00 PM EST",
      away: {
        abbr: "Clem", name: "Clemson Tigers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "NCSU", name: "NC State Wolfpack", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922776",
      line: "West Virginia Mountaineers @ Kansas Jayhawks (1/2 - 1:30 PM EST)",
      completed: false,
      statusText: "1/2 - 1:30 PM EST",
      away: {
        abbr: "WVU", name: "West Virginia Mountaineers", score: null,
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
      id: "401921782",
      line: "USC Trojans @ Indiana Hoosiers (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "USC", name: "USC Trojans", score: null,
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
      id: "401918103",
      line: "Miami Hurricanes @ Pittsburgh Panthers (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "Mia-FL", name: "Miami Hurricanes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Pitt", name: "Pittsburgh Panthers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927638",
      line: "UTSA Roadrunners @ Temple Owls (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "UTSA", name: "UTSA Roadrunners", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Tem", name: "Temple Owls", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927637",
      line: "East Carolina Pirates @ UAB Blazers (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "ECU", name: "East Carolina Pirates", score: null,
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
      id: "401922528",
      line: "Evansville Purple Aces @ Northern Iowa Panthers (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "Evans", name: "Evansville Purple Aces", score: null,
        players: [

        ]
      },
      home: {
        abbr: "NrthIA", name: "Northern Iowa Panthers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921897",
      line: "Oregon Ducks @ Penn State Nittany Lions (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "Oreg", name: "Oregon Ducks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "PSU", name: "Penn State Nittany Lions", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921895",
      line: "Washington Huskies @ Michigan Wolverines (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "Wash", name: "Washington Huskies", score: null,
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
      id: "401920584",
      line: "Providence Friars @ DePaul Blue Demons (1/2 - 2:00 PM EST)",
      completed: false,
      statusText: "1/2 - 2:00 PM EST",
      away: {
        abbr: "Prov", name: "Providence Friars", score: null,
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
      id: "401918100",
      line: "California Golden Bears @ Duke Blue Devils (1/2 - 2:15 PM EST)",
      completed: false,
      statusText: "1/2 - 2:15 PM EST",
      away: {
        abbr: "Cal", name: "California Golden Bears", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Duke", name: "Duke Blue Devils", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927216",
      line: "Dayton Flyers @ Davidson Wildcats (1/2 - 2:30 PM EST)",
      completed: false,
      statusText: "1/2 - 2:30 PM EST",
      away: {
        abbr: "Dayt", name: "Dayton Flyers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "David", name: "Davidson Wildcats", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922530",
      line: "Southern Illinois Salukis @ Valparaiso Beacons (1/2 - 3:00 PM EST)",
      completed: false,
      statusText: "1/2 - 3:00 PM EST",
      away: {
        abbr: "SIU", name: "Southern Illinois Salukis", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Valpa", name: "Valparaiso Beacons", score: null,
        players: [

        ]
      }
    },
      {
      id: "401902304",
      line: "South Carolina Gamecocks @ LSU Tigers (1/2 - 3:30 PM EST)",
      completed: false,
      statusText: "1/2 - 3:30 PM EST",
      away: {
        abbr: "SouthCar", name: "South Carolina Gamecocks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LSU", name: "LSU Tigers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921896",
      line: "Michigan State Spartans @ Nebraska Cornhuskers (1/2 - 3:45 PM EST)",
      completed: false,
      statusText: "1/2 - 3:45 PM EST",
      away: {
        abbr: "MSU", name: "Michigan State Spartans", score: null,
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
      id: "401902306",
      line: "Kentucky Wildcats @ Oklahoma Sooners (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "KY", name: "Kentucky Wildcats", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Okla", name: "Oklahoma Sooners", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927222",
      line: "St. Bonaventure Bonnies @ Saint Louis Billikens (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "StBon", name: "St. Bonaventure Bonnies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StLou", name: "Saint Louis Billikens", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927221",
      line: "Saint Joseph's Hawks @ George Washington Revolutionaries (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "StJos", name: "Saint Joseph's Hawks", score: null,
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
      id: "401927218",
      line: "Fordham Rams @ La Salle Explorers (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "Ford", name: "Fordham Rams", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LaSal", name: "La Salle Explorers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922775",
      line: "Utah Utes @ UCF Knights (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "Utah", name: "Utah Utes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCF", name: "UCF Knights", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918107",
      line: "North Carolina Tar Heels @ Boston College Eagles (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "UNC", name: "North Carolina Tar Heels", score: null,
        players: [

        ]
      },
      home: {
        abbr: "BC", name: "Boston College Eagles", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917395",
      line: "UC Santa Barbara Gauchos @ UC Riverside Highlanders (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "UCSB", name: "UC Santa Barbara Gauchos", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCR", name: "UC Riverside Highlanders", score: null,
        players: [

        ]
      }
    },
      {
      id: "401902303",
      line: "Missouri Tigers @ Arkansas Razorbacks (1/2 - 4:00 PM EST)",
      completed: false,
      statusText: "1/2 - 4:00 PM EST",
      away: {
        abbr: "Mizzou", name: "Missouri Tigers", score: null,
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
      id: "401927219",
      line: "George Mason Patriots @ Rhode Island Rams (1/2 - 4:30 PM EST)",
      completed: false,
      statusText: "1/2 - 4:30 PM EST",
      away: {
        abbr: "GMas", name: "George Mason Patriots", score: null,
        players: [

        ]
      },
      home: {
        abbr: "URI", name: "Rhode Island Rams", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922529",
      line: "Indiana State Sycamores @ Illinois State Redbirds (1/2 - 5:00 PM EST)",
      completed: false,
      statusText: "1/2 - 5:00 PM EST",
      away: {
        abbr: "IndSt", name: "Indiana State Sycamores", score: null,
        players: [

        ]
      },
      home: {
        abbr: "IlSt", name: "Illinois State Redbirds", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911422",
      line: "Hawai'i Rainbow Warriors @ San José State Spartans (1/2 - 5:00 PM EST)",
      completed: false,
      statusText: "1/2 - 5:00 PM EST",
      away: {
        abbr: "HI", name: "Hawai'i Rainbow Warriors", score: null,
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
      id: "401902310",
      line: "Florida Gators @ Texas Longhorns (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "Fla", name: "Florida Gators", score: null,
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
      id: "401918102",
      line: "SMU Mustangs @ Virginia Cavaliers (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "SMU", name: "SMU Mustangs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UVA", name: "Virginia Cavaliers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921894",
      line: "UCLA Bruins @ Maryland Terrapins (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "UCLA", name: "UCLA Bruins", score: null,
        players: [

        ]
      },
      home: {
        abbr: "MD", name: "Maryland Terrapins", score: null,
        players: [

        ]
      }
    },
      {
      id: "401927220",
      line: "Loyola Chicago Ramblers @ Richmond Spiders (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "LoyIL", name: "Loyola Chicago Ramblers", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Rich", name: "Richmond Spiders", score: null,
        players: [

        ]
      }
    },
      {
      id: "401918101",
      line: "Stanford Cardinal @ Louisville Cardinals (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "Stan", name: "Stanford Cardinal", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Lou", name: "Louisville Cardinals", score: null,
        players: [

        ]
      }
    },
      {
      id: "401902305",
      line: "Alabama Crimson Tide @ Mississippi State Bulldogs (1/2 - 6:00 PM EST)",
      completed: false,
      statusText: "1/2 - 6:00 PM EST",
      away: {
        abbr: "Bama", name: "Alabama Crimson Tide", score: null,
        players: [

        ]
      },
      home: {
        abbr: "MissSt", name: "Mississippi State Bulldogs", score: null,
        players: [

        ]
      }
    },
      {
      id: "401929178",
      line: "CSU Pueblo Thunderwolves @ Colorado State Rams (1/2 - 6:30 PM EST)",
      completed: false,
      statusText: "1/2 - 6:30 PM EST",
      away: {
        abbr: "CSUP", name: "CSU Pueblo Thunderwolves", score: null,
        players: [

        ]
      },
      home: {
        abbr: "ColSt", name: "Colorado State Rams", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917599",
      line: "Denver Pioneers @ San Francisco Dons (1/2 - 7:00 PM EST)",
      completed: false,
      statusText: "1/2 - 7:00 PM EST",
      away: {
        abbr: "Denv", name: "Denver Pioneers", score: null,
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
      id: "401917597",
      line: "Santa Clara Broncos @ Pacific Tigers (1/2 - 7:00 PM EST)",
      completed: false,
      statusText: "1/2 - 7:00 PM EST",
      away: {
        abbr: "SCla", name: "Santa Clara Broncos", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Pacif", name: "Pacific Tigers", score: null,
        players: [

        ]
      }
    },
      {
      id: "401921836",
      line: "Illinois Fighting Illini @ Wisconsin Badgers (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "Ill", name: "Illinois Fighting Illini", score: null,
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
      id: "401922773",
      line: "TCU Horned Frogs @ Houston Cougars (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "TCU", name: "TCU Horned Frogs", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Hou", name: "Houston Cougars", score: null,
        players: [

        ]
      }
    },
      {
      id: "401902309",
      line: "Vanderbilt Commodores @ Tennessee Volunteers (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "Vand", name: "Vanderbilt Commodores", score: null,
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
      id: "401924917",
      line: "North Dakota Fighting Hawks @ UNLV Rebels (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "UND", name: "North Dakota Fighting Hawks", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UNLV", name: "UNLV Rebels", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922771",
      line: "Colorado Buffaloes @ Oklahoma State Cowboys (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "Col", name: "Colorado Buffaloes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "OkSt", name: "Oklahoma State Cowboys", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917598",
      line: "Pepperdine Waves @ Portland Pilots (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "Pepp", name: "Pepperdine Waves", score: null,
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
      id: "401911537",
      line: "New Mexico Lobos @ UTEP Miners (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "NM", name: "New Mexico Lobos", score: null,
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
      id: "401911403",
      line: "Grand Canyon Lopes @ UC Davis Aggies (1/2 - 8:00 PM EST)",
      completed: false,
      statusText: "1/2 - 8:00 PM EST",
      away: {
        abbr: "GrCan", name: "Grand Canyon Lopes", score: null,
        players: [

        ]
      },
      home: {
        abbr: "UCDav", name: "UC Davis Aggies", score: null,
        players: [

        ]
      }
    },
      {
      id: "401911438",
      line: "Nevada Wolf Pack @ Wyoming Cowboys (1/2 - 8:15 PM EST)",
      completed: false,
      statusText: "1/2 - 8:15 PM EST",
      away: {
        abbr: "Nev", name: "Nevada Wolf Pack", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Wyo", name: "Wyoming Cowboys", score: null,
        players: [

        ]
      }
    },
      {
      id: "401902307",
      line: "Auburn Tigers @ Texas A&M Aggies (1/2 - 8:30 PM EST)",
      completed: false,
      statusText: "1/2 - 8:30 PM EST",
      away: {
        abbr: "Aub", name: "Auburn Tigers", score: null,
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
      id: "401918106",
      line: "Virginia Tech Hokies @ Wake Forest Demon Deacons (1/2 - 8:30 PM EST)",
      completed: false,
      statusText: "1/2 - 8:30 PM EST",
      away: {
        abbr: "VaTec", name: "Virginia Tech Hokies", score: null,
        players: [

        ]
      },
      home: {
        abbr: "Wake", name: "Wake Forest Demon Deacons", score: null,
        players: [

        ]
      }
    },
      {
      id: "401917396",
      line: "UC San Diego Tritons @ Long Beach State Beach (1/2 - 9:00 PM EST)",
      completed: false,
      statusText: "1/2 - 9:00 PM EST",
      away: {
        abbr: "UCSD", name: "UC San Diego Tritons", score: null,
        players: [

        ]
      },
      home: {
        abbr: "LBSU", name: "Long Beach State Beach", score: null,
        players: [

        ]
      }
    },
      {
      id: "401922770",
      line: "BYU Cougars @ Arizona State Sun Devils (1/2 - 10:00 PM EST)",
      completed: false,
      statusText: "1/2 - 10:00 PM EST",
      away: {
        abbr: "BYU", name: "BYU Cougars", score: null,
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
      id: "401917596",
      line: "Loyola Marymount Lions @ Seattle U Redhawks (1/2 - 10:00 PM EST)",
      completed: false,
      statusText: "1/2 - 10:00 PM EST",
      away: {
        abbr: "LoyMa", name: "Loyola Marymount Lions", score: null,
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
      id: "401917595",
      line: "San Diego Toreros @ Saint Mary's Gaels (1/2 - 10:00 PM EST)",
      completed: false,
      statusText: "1/2 - 10:00 PM EST",
      away: {
        abbr: "USD", name: "San Diego Toreros", score: null,
        players: [

        ]
      },
      home: {
        abbr: "StMar", name: "Saint Mary's Gaels", score: null,
        players: [

        ]
      }
    }
    ]
  }
  }
};
