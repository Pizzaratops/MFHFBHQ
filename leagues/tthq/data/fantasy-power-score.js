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
  "generatedAt": "2026-12-19T03:01:54.755Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 29 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 437.7,
        "reb": 159.9,
        "ast": 105.3,
        "stl": 27.27,
        "blk": 18.83,
        "tpm": 40.2,
        "to": 54.6,
        "fgPct": 47.9,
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
        "pts": 327.4,
        "reb": 114.3,
        "ast": 75.5,
        "stl": 23.83,
        "blk": 13.25,
        "tpm": 42.3,
        "to": 41.1,
        "fgPct": 46.5,
        "ftPct": 79.6
      },
      "rank": {
        "pts": 6,
        "reb": 8,
        "ast": 7,
        "stl": 6,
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
        "pts": 344.4,
        "reb": 115.5,
        "ast": 79.4,
        "stl": 25.11,
        "blk": 11.98,
        "tpm": 45.6,
        "to": 38.7,
        "fgPct": 45.1,
        "ftPct": 78.3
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
        "pts": 379.4,
        "reb": 129.1,
        "ast": 84.2,
        "stl": 24.07,
        "blk": 13.18,
        "tpm": 47.9,
        "to": 44.8,
        "fgPct": 45.9,
        "ftPct": 81.5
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
        "pts": 313.5,
        "reb": 114.2,
        "ast": 72.1,
        "stl": 21.23,
        "blk": 12.32,
        "tpm": 37,
        "to": 37.4,
        "fgPct": 46.1,
        "ftPct": 81.4
      },
      "rank": {
        "pts": 8,
        "reb": 9,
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
        "pts": 278.8,
        "reb": 112.6,
        "ast": 58.4,
        "stl": 19.47,
        "blk": 14.32,
        "tpm": 35.3,
        "to": 35.6,
        "fgPct": 46.8,
        "ftPct": 76.9
      },
      "rank": {
        "pts": 11,
        "reb": 10,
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
        "reb": 147.8,
        "ast": 82.8,
        "stl": 23.84,
        "blk": 19.12,
        "tpm": 34.3,
        "to": 44.8,
        "fgPct": 47.3,
        "ftPct": 75.6
      },
      "rank": {
        "pts": 5,
        "reb": 2,
        "ast": 4,
        "stl": 5,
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
        "pts": 315.1,
        "reb": 147.2,
        "ast": 76.8,
        "stl": 22.88,
        "blk": 16.56,
        "tpm": 33.5,
        "to": 41.9,
        "fgPct": 47.8,
        "ftPct": 76.5
      },
      "rank": {
        "pts": 7,
        "reb": 3,
        "ast": 6,
        "stl": 8,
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
        "pts": 306.7,
        "reb": 109.3,
        "ast": 65.8,
        "stl": 23,
        "blk": 11.54,
        "tpm": 32.5,
        "to": 36.2,
        "fgPct": 47.5,
        "ftPct": 78
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 7,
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
        "pts": 306.8,
        "reb": 117.9,
        "ast": 69.4,
        "stl": 22.05,
        "blk": 15.5,
        "tpm": 34.1,
        "to": 38.4,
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
        "pts": 343.4,
        "reb": 119.5,
        "ast": 88.1,
        "stl": 24.01,
        "blk": 13.58,
        "tpm": 38,
        "to": 44.3,
        "fgPct": 46.7,
        "ftPct": 78.7
      },
      "rank": {
        "pts": 4,
        "reb": 5,
        "ast": 2,
        "stl": 4,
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
        "pts": 271.7,
        "reb": 86.1,
        "ast": 59,
        "stl": 18.66,
        "blk": 9.82,
        "tpm": 31,
        "to": 35.2,
        "fgPct": 46.6,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 8,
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
