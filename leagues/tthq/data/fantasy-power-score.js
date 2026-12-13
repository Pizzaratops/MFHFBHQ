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
  "generatedAt": "2026-12-13T04:01:22.086Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 26 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 441.7,
        "reb": 162.5,
        "ast": 105.1,
        "stl": 27.72,
        "blk": 19.08,
        "tpm": 39.5,
        "to": 55,
        "fgPct": 48,
        "ftPct": 79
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
        "pts": 328.2,
        "reb": 117.3,
        "ast": 75.7,
        "stl": 24.16,
        "blk": 14.05,
        "tpm": 41.9,
        "to": 41,
        "fgPct": 46.7,
        "ftPct": 79.3
      },
      "rank": {
        "pts": 6,
        "reb": 7,
        "ast": 7,
        "stl": 4,
        "blk": 6,
        "tpm": 3,
        "fgPct": 7,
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
        "pts": 349.5,
        "reb": 115.3,
        "ast": 79.5,
        "stl": 25.25,
        "blk": 12.14,
        "tpm": 46.4,
        "to": 38.3,
        "fgPct": 45.4,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 3,
        "reb": 9,
        "ast": 5,
        "stl": 2,
        "blk": 10,
        "tpm": 2,
        "fgPct": 12,
        "ftPct": 8,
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
        "pts": 379.4,
        "reb": 130.4,
        "ast": 85.3,
        "stl": 24.48,
        "blk": 13.64,
        "tpm": 47.7,
        "to": 45.2,
        "fgPct": 45.9,
        "ftPct": 81.4
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 3,
        "blk": 8,
        "tpm": 1,
        "fgPct": 11,
        "ftPct": 1,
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
        "pts": 316,
        "reb": 115.5,
        "ast": 73,
        "stl": 21.23,
        "blk": 12.45,
        "tpm": 37.2,
        "to": 37.5,
        "fgPct": 46,
        "ftPct": 81.4
      },
      "rank": {
        "pts": 7,
        "reb": 8,
        "ast": 8,
        "stl": 10,
        "blk": 9,
        "tpm": 6,
        "fgPct": 10,
        "ftPct": 2,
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
        "pts": 281.5,
        "reb": 113.4,
        "ast": 58.6,
        "stl": 19.79,
        "blk": 14.5,
        "tpm": 35.4,
        "to": 35.4,
        "fgPct": 46.8,
        "ftPct": 76.7
      },
      "rank": {
        "pts": 11,
        "reb": 10,
        "ast": 11,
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
        "pts": 337.3,
        "reb": 147.4,
        "ast": 81.5,
        "stl": 23.66,
        "blk": 19.05,
        "tpm": 33.7,
        "to": 44,
        "fgPct": 47.3,
        "ftPct": 75.7
      },
      "rank": {
        "pts": 5,
        "reb": 3,
        "ast": 4,
        "stl": 6,
        "blk": 2,
        "tpm": 8,
        "fgPct": 4,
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
        "pts": 315.1,
        "reb": 148.6,
        "ast": 77.7,
        "stl": 22.76,
        "blk": 16.5,
        "tpm": 33.4,
        "to": 42.1,
        "fgPct": 47.7,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 8,
        "reb": 2,
        "ast": 6,
        "stl": 7,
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
        "pts": 301.4,
        "reb": 110.5,
        "ast": 66,
        "stl": 22.68,
        "blk": 11.86,
        "tpm": 32,
        "to": 35.7,
        "fgPct": 47.6,
        "ftPct": 78.1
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
        "reb": 117.9,
        "ast": 69.4,
        "stl": 21.97,
        "blk": 15.63,
        "tpm": 33.3,
        "to": 38.5,
        "fgPct": 46.9,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 9,
        "reb": 6,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 10,
        "fgPct": 5,
        "ftPct": 7,
        "to": 6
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
        "pts": 347.9,
        "reb": 120.3,
        "ast": 87.8,
        "stl": 24.13,
        "blk": 13.73,
        "tpm": 38.3,
        "to": 44.4,
        "fgPct": 46.7,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 4,
        "reb": 5,
        "ast": 2,
        "stl": 5,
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
        "pts": 267,
        "reb": 85.1,
        "ast": 58.5,
        "stl": 18.46,
        "blk": 9.62,
        "tpm": 30.4,
        "to": 34.7,
        "fgPct": 46.4,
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
