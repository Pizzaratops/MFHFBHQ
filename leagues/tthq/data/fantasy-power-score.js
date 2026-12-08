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
  "generatedAt": "2026-12-08T03:01:27.388Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 24 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 442.6,
        "reb": 162.9,
        "ast": 105.3,
        "stl": 27.92,
        "blk": 19.42,
        "tpm": 40.4,
        "to": 54.6,
        "fgPct": 48.1,
        "ftPct": 78.9
      },
      "rank": {
        "pts": 1,
        "reb": 1,
        "ast": 1,
        "stl": 1,
        "blk": 1,
        "tpm": 4,
        "fgPct": 1,
        "ftPct": 5,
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
        "pts": 332.3,
        "reb": 119.2,
        "ast": 73.6,
        "stl": 24.35,
        "blk": 14.35,
        "tpm": 42.1,
        "to": 40.8,
        "fgPct": 46.8,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 6,
        "reb": 6,
        "ast": 7,
        "stl": 5,
        "blk": 6,
        "tpm": 3,
        "fgPct": 6,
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
        "pts": 345.8,
        "reb": 111.1,
        "ast": 78.8,
        "stl": 25.18,
        "blk": 12.09,
        "tpm": 45.7,
        "to": 38.4,
        "fgPct": 45.4,
        "ftPct": 78.3
      },
      "rank": {
        "pts": 4,
        "reb": 10,
        "ast": 5,
        "stl": 2,
        "blk": 10,
        "tpm": 2,
        "fgPct": 12,
        "ftPct": 7,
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
        "pts": 383.7,
        "reb": 132.2,
        "ast": 85.9,
        "stl": 24.64,
        "blk": 13.79,
        "tpm": 48,
        "to": 45.6,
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
        "fgPct": 10,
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
        "pts": 316.3,
        "reb": 114.9,
        "ast": 72.2,
        "stl": 20.39,
        "blk": 12.19,
        "tpm": 37.6,
        "to": 37,
        "fgPct": 46.1,
        "ftPct": 81.4
      },
      "rank": {
        "pts": 7,
        "reb": 8,
        "ast": 8,
        "stl": 10,
        "blk": 9,
        "tpm": 6,
        "fgPct": 11,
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
        "pts": 282.3,
        "reb": 114.2,
        "ast": 59.5,
        "stl": 19.79,
        "blk": 14.84,
        "tpm": 35.7,
        "to": 35.8,
        "fgPct": 46.7,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 11,
        "reb": 9,
        "ast": 11,
        "stl": 11,
        "blk": 5,
        "tpm": 7,
        "fgPct": 7,
        "ftPct": 10,
        "to": 3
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
        "pts": 336.9,
        "reb": 146.6,
        "ast": 81.8,
        "stl": 23.39,
        "blk": 19.01,
        "tpm": 33.5,
        "to": 43.9,
        "fgPct": 47.5,
        "ftPct": 75.6
      },
      "rank": {
        "pts": 5,
        "reb": 3,
        "ast": 4,
        "stl": 6,
        "blk": 2,
        "tpm": 8,
        "fgPct": 3,
        "ftPct": 12,
        "to": 9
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
        "pts": 314.7,
        "reb": 147.6,
        "ast": 77.6,
        "stl": 22.77,
        "blk": 16.74,
        "tpm": 33.1,
        "to": 41.5,
        "fgPct": 47.7,
        "ftPct": 76.4
      },
      "rank": {
        "pts": 8,
        "reb": 2,
        "ast": 6,
        "stl": 8,
        "blk": 3,
        "tpm": 9,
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
        "pts": 299.5,
        "reb": 110.1,
        "ast": 66.7,
        "stl": 22.88,
        "blk": 11.89,
        "tpm": 31.4,
        "to": 35.4,
        "fgPct": 47.5,
        "ftPct": 78.3
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 7,
        "blk": 11,
        "tpm": 11,
        "fgPct": 4,
        "ftPct": 8,
        "to": 2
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
        "pts": 303.7,
        "reb": 118.5,
        "ast": 69.4,
        "stl": 22.11,
        "blk": 15.24,
        "tpm": 33.1,
        "to": 38,
        "fgPct": 47,
        "ftPct": 77.9
      },
      "rank": {
        "pts": 9,
        "reb": 7,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 10,
        "fgPct": 5,
        "ftPct": 9,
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
        "pts": 348.8,
        "reb": 120.9,
        "ast": 89,
        "stl": 24.53,
        "blk": 14.06,
        "tpm": 37.9,
        "to": 44.7,
        "fgPct": 46.7,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 3,
        "reb": 5,
        "ast": 2,
        "stl": 4,
        "blk": 7,
        "tpm": 5,
        "fgPct": 8,
        "ftPct": 4,
        "to": 10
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
        "pts": 267.8,
        "reb": 86.4,
        "ast": 59.1,
        "stl": 18.77,
        "blk": 9.68,
        "tpm": 30.3,
        "to": 34.7,
        "fgPct": 46.5,
        "ftPct": 78.9
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 12,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 9,
        "ftPct": 6,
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
