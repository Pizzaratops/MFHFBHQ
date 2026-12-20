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
  "generatedAt": "2026-12-20T03:02:03.510Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 30 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 438.3,
        "reb": 159.9,
        "ast": 105.1,
        "stl": 27.11,
        "blk": 18.92,
        "tpm": 40,
        "to": 54.9,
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
        "pts": 327.7,
        "reb": 113.9,
        "ast": 75.6,
        "stl": 23.91,
        "blk": 13.17,
        "tpm": 42.4,
        "to": 41.3,
        "fgPct": 46.5,
        "ftPct": 79.7
      },
      "rank": {
        "pts": 6,
        "reb": 9,
        "ast": 7,
        "stl": 5,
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
        "pts": 343.3,
        "reb": 114.8,
        "ast": 79.2,
        "stl": 25.16,
        "blk": 11.85,
        "tpm": 45.5,
        "to": 38.6,
        "fgPct": 45.1,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 5,
        "reb": 8,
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
        "pts": 376,
        "reb": 128.8,
        "ast": 83.8,
        "stl": 23.92,
        "blk": 13.14,
        "tpm": 47.6,
        "to": 44.5,
        "fgPct": 45.9,
        "ftPct": 81.4
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 4,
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
        "pts": 315.2,
        "reb": 114.9,
        "ast": 72.7,
        "stl": 21.66,
        "blk": 12.4,
        "tpm": 37.2,
        "to": 37.4,
        "fgPct": 46.1,
        "ftPct": 81.5
      },
      "rank": {
        "pts": 8,
        "reb": 7,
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
        "pts": 280.6,
        "reb": 112.7,
        "ast": 58.7,
        "stl": 19.39,
        "blk": 14.36,
        "tpm": 35.7,
        "to": 35.7,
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
        "pts": 344.4,
        "reb": 148.9,
        "ast": 83.4,
        "stl": 23.86,
        "blk": 19.13,
        "tpm": 34.4,
        "to": 45.4,
        "fgPct": 47.3,
        "ftPct": 75.6
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 4,
        "stl": 6,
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
        "pts": 316,
        "reb": 147.8,
        "ast": 77.3,
        "stl": 23.01,
        "blk": 16.57,
        "tpm": 33.5,
        "to": 42.1,
        "fgPct": 47.7,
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
        "pts": 307.1,
        "reb": 109.6,
        "ast": 65.9,
        "stl": 22.94,
        "blk": 11.48,
        "tpm": 32.5,
        "to": 36,
        "fgPct": 47.5,
        "ftPct": 78
      },
      "rank": {
        "pts": 9,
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
        "pts": 306.6,
        "reb": 117.8,
        "ast": 69.4,
        "stl": 21.98,
        "blk": 15.42,
        "tpm": 34,
        "to": 38.3,
        "fgPct": 46.8,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 10,
        "reb": 6,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
        "fgPct": 6,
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
        "pts": 343.6,
        "reb": 119.6,
        "ast": 88.3,
        "stl": 24.18,
        "blk": 13.55,
        "tpm": 38,
        "to": 44.2,
        "fgPct": 46.6,
        "ftPct": 78.7
      },
      "rank": {
        "pts": 4,
        "reb": 5,
        "ast": 2,
        "stl": 3,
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
        "pts": 272.7,
        "reb": 86.4,
        "ast": 58.9,
        "stl": 18.71,
        "blk": 10.01,
        "tpm": 31.1,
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
