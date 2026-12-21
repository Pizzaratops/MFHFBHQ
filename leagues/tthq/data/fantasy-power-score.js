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
  "generatedAt": "2026-12-21T04:01:48.769Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 31 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 432,
        "reb": 159,
        "ast": 103.5,
        "stl": 27.41,
        "blk": 18.47,
        "tpm": 39.7,
        "to": 54.2,
        "fgPct": 47.8,
        "ftPct": 78.9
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
        "pts": 326.7,
        "reb": 115.2,
        "ast": 75.1,
        "stl": 24.11,
        "blk": 13.31,
        "tpm": 42.3,
        "to": 40.9,
        "fgPct": 46.4,
        "ftPct": 79.5
      },
      "rank": {
        "pts": 6,
        "reb": 8,
        "ast": 7,
        "stl": 4,
        "blk": 7,
        "tpm": 3,
        "fgPct": 9,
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
        "pts": 345,
        "reb": 115.7,
        "ast": 78.9,
        "stl": 25.07,
        "blk": 11.78,
        "tpm": 45.8,
        "to": 38.3,
        "fgPct": 45.2,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 4,
        "reb": 6,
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
        "pts": 375.3,
        "reb": 128.2,
        "ast": 83.9,
        "stl": 24.15,
        "blk": 13.11,
        "tpm": 47.9,
        "to": 44.5,
        "fgPct": 45.9,
        "ftPct": 81.1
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
        "pts": 314.5,
        "reb": 114.1,
        "ast": 72.7,
        "stl": 21.53,
        "blk": 12.49,
        "tpm": 37.2,
        "to": 37.6,
        "fgPct": 46.1,
        "ftPct": 81.2
      },
      "rank": {
        "pts": 8,
        "reb": 9,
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
        "pts": 278.4,
        "reb": 112.8,
        "ast": 58.3,
        "stl": 19.74,
        "blk": 14.19,
        "tpm": 35.5,
        "to": 34.9,
        "fgPct": 46.8,
        "ftPct": 76.8
      },
      "rank": {
        "pts": 11,
        "reb": 10,
        "ast": 12,
        "stl": 11,
        "blk": 5,
        "tpm": 7,
        "fgPct": 5,
        "ftPct": 10,
        "to": 1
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
        "pts": 345.4,
        "reb": 148.8,
        "ast": 83.2,
        "stl": 24.08,
        "blk": 18.61,
        "tpm": 34.7,
        "to": 44.9,
        "fgPct": 47.5,
        "ftPct": 75.3
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 4,
        "stl": 5,
        "blk": 1,
        "tpm": 8,
        "fgPct": 3,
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
        "pts": 316.7,
        "reb": 147.3,
        "ast": 76.6,
        "stl": 22.85,
        "blk": 16.29,
        "tpm": 33.8,
        "to": 42,
        "fgPct": 47.6,
        "ftPct": 76.5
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
        "pts": 306.4,
        "reb": 109.4,
        "ast": 65.6,
        "stl": 22.6,
        "blk": 11.41,
        "tpm": 32.4,
        "to": 36.5,
        "fgPct": 47.4,
        "ftPct": 77.6
      },
      "rank": {
        "pts": 9,
        "reb": 11,
        "ast": 10,
        "stl": 8,
        "blk": 11,
        "tpm": 11,
        "fgPct": 4,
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
        "pts": 304.3,
        "reb": 115.7,
        "ast": 68.6,
        "stl": 21.93,
        "blk": 15.02,
        "tpm": 34.4,
        "to": 38.1,
        "fgPct": 46.7,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 10,
        "reb": 7,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
        "fgPct": 6,
        "ftPct": 6,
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
        "pts": 334.7,
        "reb": 119.3,
        "ast": 86.4,
        "stl": 23.81,
        "blk": 13.47,
        "tpm": 38,
        "to": 44,
        "fgPct": 46.5,
        "ftPct": 78
      },
      "rank": {
        "pts": 5,
        "reb": 5,
        "ast": 2,
        "stl": 6,
        "blk": 6,
        "tpm": 5,
        "fgPct": 8,
        "ftPct": 8,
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
        "pts": 272.8,
        "reb": 88.1,
        "ast": 58.7,
        "stl": 19.18,
        "blk": 10.12,
        "tpm": 31.6,
        "to": 35,
        "fgPct": 46.6,
        "ftPct": 78.9
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 7,
        "ftPct": 5,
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
