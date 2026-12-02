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
  "generatedAt": "2026-12-02T04:01:27.940Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 22 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 431.3,
        "reb": 161.1,
        "ast": 104.3,
        "stl": 27.66,
        "blk": 19.01,
        "tpm": 38.8,
        "to": 54.7,
        "fgPct": 48.1,
        "ftPct": 78.6
      },
      "rank": {
        "pts": 1,
        "reb": 1,
        "ast": 1,
        "stl": 1,
        "blk": 2,
        "tpm": 4,
        "fgPct": 1,
        "ftPct": 6,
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
        "pts": 329.8,
        "reb": 121.8,
        "ast": 74.6,
        "stl": 23.85,
        "blk": 15.19,
        "tpm": 41,
        "to": 41.1,
        "fgPct": 47,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 6,
        "reb": 5,
        "ast": 7,
        "stl": 5,
        "blk": 5,
        "tpm": 3,
        "fgPct": 5,
        "ftPct": 7,
        "to": 8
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
        "pts": 343.7,
        "reb": 110.6,
        "ast": 78.1,
        "stl": 25.74,
        "blk": 12.13,
        "tpm": 45.1,
        "to": 38.8,
        "fgPct": 45.4,
        "ftPct": 78.7
      },
      "rank": {
        "pts": 4,
        "reb": 9,
        "ast": 5,
        "stl": 2,
        "blk": 9,
        "tpm": 2,
        "fgPct": 12,
        "ftPct": 5,
        "to": 5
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
        "pts": 381.3,
        "reb": 133.3,
        "ast": 85.1,
        "stl": 24.63,
        "blk": 13.68,
        "tpm": 48,
        "to": 45.4,
        "fgPct": 46.1,
        "ftPct": 81.3
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 3,
        "blk": 8,
        "tpm": 1,
        "fgPct": 11,
        "ftPct": 2,
        "to": 11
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
        "pts": 298.7,
        "reb": 108.7,
        "ast": 67.2,
        "stl": 19.17,
        "blk": 11.1,
        "tpm": 34.1,
        "to": 35.3,
        "fgPct": 46.3,
        "ftPct": 81.6
      },
      "rank": {
        "pts": 9,
        "reb": 10,
        "ast": 9,
        "stl": 11,
        "blk": 11,
        "tpm": 7,
        "fgPct": 10,
        "ftPct": 1,
        "to": 3
      },
      "includedCount": 26,
      "projCount": 26,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 6,
      "name": "3-POINT MAFIA",
      "owner": "Patrick & Bennet",
      "values": {
        "pts": 282.3,
        "reb": 114.8,
        "ast": 60.4,
        "stl": 19.88,
        "blk": 14.83,
        "tpm": 35.8,
        "to": 35.5,
        "fgPct": 46.7,
        "ftPct": 76.3
      },
      "rank": {
        "pts": 11,
        "reb": 8,
        "ast": 11,
        "stl": 10,
        "blk": 6,
        "tpm": 6,
        "fgPct": 8,
        "ftPct": 11,
        "to": 4
      },
      "includedCount": 27,
      "projCount": 26,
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
        "pts": 339,
        "reb": 147.4,
        "ast": 83.4,
        "stl": 23.44,
        "blk": 19.1,
        "tpm": 33.6,
        "to": 45.2,
        "fgPct": 47.6,
        "ftPct": 75.6
      },
      "rank": {
        "pts": 5,
        "reb": 3,
        "ast": 4,
        "stl": 6,
        "blk": 1,
        "tpm": 9,
        "fgPct": 3,
        "ftPct": 12,
        "to": 10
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
        "pts": 315.1,
        "reb": 147.6,
        "ast": 77.3,
        "stl": 23.13,
        "blk": 16.8,
        "tpm": 33.2,
        "to": 40.7,
        "fgPct": 47.7,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 7,
        "reb": 2,
        "ast": 6,
        "stl": 7,
        "blk": 3,
        "tpm": 10,
        "fgPct": 2,
        "ftPct": 10,
        "to": 7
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
        "pts": 295.8,
        "reb": 108.1,
        "ast": 66.2,
        "stl": 22.74,
        "blk": 11.87,
        "tpm": 30.5,
        "to": 34.9,
        "fgPct": 47.5,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 8,
        "blk": 10,
        "tpm": 12,
        "fgPct": 4,
        "ftPct": 8,
        "to": 1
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
        "pts": 310.8,
        "reb": 118.8,
        "ast": 70.1,
        "stl": 21.77,
        "blk": 15.22,
        "tpm": 33.9,
        "to": 39.4,
        "fgPct": 46.8,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 8,
        "reb": 7,
        "ast": 8,
        "stl": 9,
        "blk": 4,
        "tpm": 8,
        "fgPct": 6,
        "ftPct": 9,
        "to": 6
      },
      "includedCount": 28,
      "projCount": 27,
      "skippedCount": 0,
      "skippedPlayers": []
    },
    {
      "id": 11,
      "name": "Double Dribble Trouble",
      "owner": "Nils",
      "values": {
        "pts": 349.6,
        "reb": 120.6,
        "ast": 89,
        "stl": 24.45,
        "blk": 14,
        "tpm": 37.9,
        "to": 44.8,
        "fgPct": 46.8,
        "ftPct": 79
      },
      "rank": {
        "pts": 3,
        "reb": 6,
        "ast": 2,
        "stl": 4,
        "blk": 7,
        "tpm": 5,
        "fgPct": 7,
        "ftPct": 3,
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
        "reb": 86.6,
        "ast": 59.6,
        "stl": 18.89,
        "blk": 9.59,
        "tpm": 30.7,
        "to": 35.1,
        "fgPct": 46.6,
        "ftPct": 79
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 12,
        "stl": 12,
        "blk": 12,
        "tpm": 11,
        "fgPct": 9,
        "ftPct": 4,
        "to": 2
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
