// ============================================================
//  FANTASY BOOTLEG POWER SCORE — automatisch generiert von
//  scripts/build-fantasy-power-score.js. NICHT MANUELL EDITIEREN.
//
//  9-Kategorien-Spinnennetz für die 12 TTHQ-Fantasy-Teams. Basis:
//  aktueller Kader (ROSTERS_LIVE) × Live Projections (Projection +
//  bisherige Saison, Fallback Vorjahr 2025/26) -- siehe Sync-Script.
//  FANTASY_POWER_SCORE.teams[i].values = Kader-Summe (PTS/REB/AST/
//  STL/BLK/3PM/TO) bzw. spielegewichteter Durchschnitt (FG%/FT%).
//  .rank = Liga-Rang (1-12) je Kategorie. Frontend berechnet daraus
//  den Radar-Plot-Wert per (N+1)-Rang-Trick.
// ============================================================
const FANTASY_POWER_SCORE = {
  "generatedAt": "2026-12-16T07:01:24.435Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 28 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
  "categories": [
    {
      "key": "pts",
      "label": "Points",
      "lowerIsBetter": false
    },
    {
      "key": "reb",
      "label": "Rebounds",
      "lowerIsBetter": false
    },
    {
      "key": "ast",
      "label": "Assists",
      "lowerIsBetter": false
    },
    {
      "key": "stl",
      "label": "Steals",
      "lowerIsBetter": false
    },
    {
      "key": "blk",
      "label": "Blocks",
      "lowerIsBetter": false
    },
    {
      "key": "tpm",
      "label": "3-Pointers",
      "lowerIsBetter": false
    },
    {
      "key": "fgPct",
      "label": "FG%",
      "lowerIsBetter": false
    },
    {
      "key": "ftPct",
      "label": "FT%",
      "lowerIsBetter": false
    },
    {
      "key": "to",
      "label": "Turnovers",
      "lowerIsBetter": true
    }
  ],
  "teams": [
    {
      "id": 1,
      "name": "Fighting Illini",
      "owner": "Kong Power",
      "values": {
        "pts": 438.4,
        "reb": 160.9,
        "ast": 104.1,
        "stl": 27.41,
        "blk": 18.88,
        "tpm": 39.8,
        "to": 54.7,
        "fgPct": 48.1,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 1,
        "reb": 1,
        "ast": 1,
        "stl": 1,
        "blk": 2,
        "tpm": 4,
        "fgPct": 1,
        "ftPct": 4,
        "to": 12
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 2,
      "name": "Seagulls",
      "owner": "Möwe",
      "values": {
        "pts": 323.2,
        "reb": 112.1,
        "ast": 74.9,
        "stl": 23.44,
        "blk": 12.86,
        "tpm": 41.8,
        "to": 40.5,
        "fgPct": 46.6,
        "ftPct": 79.7
      },
      "rank": {
        "pts": 6,
        "reb": 10,
        "ast": 7,
        "stl": 6,
        "blk": 8,
        "tpm": 3,
        "fgPct": 8,
        "ftPct": 3,
        "to": 7
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 3,
      "name": "Neukoelln Hustlers",
      "owner": "Timo Xtremo",
      "values": {
        "pts": 348.4,
        "reb": 116.2,
        "ast": 79.5,
        "stl": 25.19,
        "blk": 12.12,
        "tpm": 46.3,
        "to": 38.7,
        "fgPct": 45.2,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 3,
        "reb": 7,
        "ast": 5,
        "stl": 2,
        "blk": 10,
        "tpm": 2,
        "fgPct": 12,
        "ftPct": 8,
        "to": 6
      },
      "includedCount": 28,
      "projCount": 27,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 4,
      "name": "Leaveland Cavaliers",
      "owner": "Sven",
      "values": {
        "pts": 379.7,
        "reb": 130,
        "ast": 83.8,
        "stl": 24.17,
        "blk": 13.25,
        "tpm": 47.8,
        "to": 44.7,
        "fgPct": 45.9,
        "ftPct": 81.5
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 3,
        "blk": 7,
        "tpm": 1,
        "fgPct": 11,
        "ftPct": 2,
        "to": 10
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 5,
      "name": "Anadolu Ballers",
      "owner": "Murat Oguz",
      "values": {
        "pts": 314.7,
        "reb": 114.7,
        "ast": 72.6,
        "stl": 21.35,
        "blk": 12.45,
        "tpm": 37,
        "to": 37.4,
        "fgPct": 46.1,
        "ftPct": 81.6
      },
      "rank": {
        "pts": 8,
        "reb": 8,
        "ast": 8,
        "stl": 10,
        "blk": 9,
        "tpm": 6,
        "fgPct": 10,
        "ftPct": 1,
        "to": 4
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 6,
      "name": "3-POINT MAFIA",
      "owner": "Patrick & Bennet",
      "values": {
        "pts": 280.9,
        "reb": 114,
        "ast": 58.9,
        "stl": 19.85,
        "blk": 14.36,
        "tpm": 35.4,
        "to": 35.7,
        "fgPct": 46.8,
        "ftPct": 76.8
      },
      "rank": {
        "pts": 11,
        "reb": 9,
        "ast": 12,
        "stl": 11,
        "blk": 5,
        "tpm": 7,
        "fgPct": 6,
        "ftPct": 10,
        "to": 2
      },
      "includedCount": 27,
      "projCount": 27,
      "skippedCount": 1,
      "skippedPlayers": [
        "Thomas Sorber"
      ]
    },
    {
      "id": 7,
      "name": "Always Money In The BananaStand",
      "owner": "KraftPaket Knödel",
      "values": {
        "pts": 341.1,
        "reb": 149,
        "ast": 82.2,
        "stl": 23.91,
        "blk": 19.33,
        "tpm": 34.2,
        "to": 44.8,
        "fgPct": 47.3,
        "ftPct": 75.5
      },
      "rank": {
        "pts": 5,
        "reb": 2,
        "ast": 4,
        "stl": 4,
        "blk": 1,
        "tpm": 8,
        "fgPct": 4,
        "ftPct": 12,
        "to": 11
      },
      "includedCount": 27,
      "projCount": 27,
      "skippedCount": 1,
      "skippedPlayers": [
        "Henri Veesaar"
      ]
    },
    {
      "id": 8,
      "name": "Kawhi So Serious",
      "owner": "Harald Peterson",
      "values": {
        "pts": 315.9,
        "reb": 148.6,
        "ast": 77.7,
        "stl": 23.04,
        "blk": 16.71,
        "tpm": 33.6,
        "to": 42,
        "fgPct": 47.7,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 7,
        "reb": 3,
        "ast": 6,
        "stl": 7,
        "blk": 3,
        "tpm": 10,
        "fgPct": 2,
        "ftPct": 11,
        "to": 8
      },
      "includedCount": 27,
      "projCount": 27,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 9,
      "name": "Cooking Show",
      "owner": "Stefan Estepham",
      "values": {
        "pts": 304.5,
        "reb": 109.4,
        "ast": 65.2,
        "stl": 22.67,
        "blk": 11.48,
        "tpm": 32.1,
        "to": 35.8,
        "fgPct": 47.6,
        "ftPct": 78
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 8,
        "blk": 11,
        "tpm": 11,
        "fgPct": 3,
        "ftPct": 9,
        "to": 3
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 10,
      "name": "S-Town Grizzlies",
      "owner": "Jan Schattschneider",
      "values": {
        "pts": 305.5,
        "reb": 117.8,
        "ast": 68.8,
        "stl": 22.17,
        "blk": 15.69,
        "tpm": 33.8,
        "to": 38.1,
        "fgPct": 46.9,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 9,
        "reb": 6,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
        "fgPct": 5,
        "ftPct": 7,
        "to": 5
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 11,
      "name": "Double Dribble Trouble",
      "owner": "Nils",
      "values": {
        "pts": 344.1,
        "reb": 118.8,
        "ast": 88,
        "stl": 23.9,
        "blk": 13.55,
        "tpm": 38,
        "to": 44.2,
        "fgPct": 46.7,
        "ftPct": 78.9
      },
      "rank": {
        "pts": 4,
        "reb": 5,
        "ast": 2,
        "stl": 5,
        "blk": 6,
        "tpm": 5,
        "fgPct": 7,
        "ftPct": 6,
        "to": 9
      },
      "includedCount": 28,
      "projCount": 28,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 12,
      "name": "Vancouver Curry-Wurst",
      "owner": "German Bratwurst",
      "values": {
        "pts": 270.5,
        "reb": 85,
        "ast": 59.1,
        "stl": 18.78,
        "blk": 9.73,
        "tpm": 30.8,
        "to": 35.3,
        "fgPct": 46.5,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 9,
        "ftPct": 5,
        "to": 1
      },
      "includedCount": 27,
      "projCount": 27,
      "skippedCount": 1,
      "skippedPlayers": [
        "Ben Simmons"
      ]
    }
  ]
};
