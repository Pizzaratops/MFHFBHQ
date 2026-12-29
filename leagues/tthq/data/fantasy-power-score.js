// ============================================================
//  FANTASY BOOTLEG POWER SCORE — automatisch generiert von
//  scripts/build-fantasy-power-score.js. NICHT MANUELL EDITIEREN.
//
//  9-Kategorien-Spinnennetz für die 12 TTHQ-Fantasy-Teams. Basis:
//  aktueller Kader (ROSTERS_LIVE) × Live Projections (Projection +
//  bisherige Saison, Fallback Vorjahr) -- siehe Sync-Script.
//  FANTASY_POWER_SCORE.teams[i].values = Kader-Summe (PTS/REB/AST/
//  STL/BLK/3PM/TO) bzw. spielegewichteter Durchschnitt (FG%/FT%).
//  .rank = Liga-Rang (1-12) je Kategorie. Frontend berechnet daraus
//  den Radar-Plot-Wert per (N+1)-Rang-Trick.
// ============================================================
const FANTASY_POWER_SCORE = {
  "generatedAt": "2026-12-29T06:01:46.305Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 35 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 433.7,
        "reb": 157.2,
        "ast": 104.1,
        "stl": 27.46,
        "blk": 17.83,
        "tpm": 40.6,
        "to": 54,
        "fgPct": 47.6,
        "ftPct": 79
      },
      "rank": {
        "pts": 1,
        "reb": 1,
        "ast": 1,
        "stl": 1,
        "blk": 2,
        "tpm": 3,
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
        "pts": 325.7,
        "reb": 119.7,
        "ast": 75.5,
        "stl": 23.67,
        "blk": 13.81,
        "tpm": 39.6,
        "to": 40.8,
        "fgPct": 46.6,
        "ftPct": 79.2
      },
      "rank": {
        "pts": 6,
        "reb": 6,
        "ast": 7,
        "stl": 6,
        "blk": 7,
        "tpm": 4,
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
        "pts": 344.2,
        "reb": 115.6,
        "ast": 78.6,
        "stl": 25.41,
        "blk": 11.82,
        "tpm": 45.8,
        "to": 38.7,
        "fgPct": 45,
        "ftPct": 78.5
      },
      "rank": {
        "pts": 4,
        "reb": 8,
        "ast": 5,
        "stl": 2,
        "blk": 11,
        "tpm": 2,
        "fgPct": 12,
        "ftPct": 6,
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
        "pts": 380.7,
        "reb": 125.2,
        "ast": 85.4,
        "stl": 24.72,
        "blk": 12.19,
        "tpm": 48.4,
        "to": 45.6,
        "fgPct": 45.6,
        "ftPct": 81.1
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 3,
        "blk": 9,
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
        "pts": 310.8,
        "reb": 113.1,
        "ast": 73.4,
        "stl": 21.32,
        "blk": 12.29,
        "tpm": 37,
        "to": 37.5,
        "fgPct": 45.9,
        "ftPct": 80.9
      },
      "rank": {
        "pts": 9,
        "reb": 10,
        "ast": 8,
        "stl": 10,
        "blk": 8,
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
        "pts": 282.2,
        "reb": 113.8,
        "ast": 59.2,
        "stl": 19.59,
        "blk": 14.17,
        "tpm": 35.9,
        "to": 35.3,
        "fgPct": 46.5,
        "ftPct": 76.4
      },
      "rank": {
        "pts": 11,
        "reb": 9,
        "ast": 12,
        "stl": 12,
        "blk": 5,
        "tpm": 7,
        "fgPct": 7,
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
        "pts": 349,
        "reb": 150.7,
        "ast": 83.6,
        "stl": 23.73,
        "blk": 18.93,
        "tpm": 35,
        "to": 44.9,
        "fgPct": 47.5,
        "ftPct": 74.8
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
        "pts": 311.1,
        "reb": 145.6,
        "ast": 77,
        "stl": 22.45,
        "blk": 16.08,
        "tpm": 32.9,
        "to": 41.5,
        "fgPct": 47.6,
        "ftPct": 75.9
      },
      "rank": {
        "pts": 8,
        "reb": 3,
        "ast": 6,
        "stl": 8,
        "blk": 3,
        "tpm": 12,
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
        "pts": 312.2,
        "reb": 112.6,
        "ast": 66.4,
        "stl": 23.22,
        "blk": 12.06,
        "tpm": 33.1,
        "to": 37.1,
        "fgPct": 47.4,
        "ftPct": 77.8
      },
      "rank": {
        "pts": 7,
        "reb": 11,
        "ast": 10,
        "stl": 7,
        "blk": 10,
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
        "pts": 310.8,
        "reb": 118.1,
        "ast": 69.6,
        "stl": 22.32,
        "blk": 15.05,
        "tpm": 34.5,
        "to": 38.7,
        "fgPct": 46.8,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 10,
        "reb": 7,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
        "fgPct": 5,
        "ftPct": 8,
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
        "pts": 337.1,
        "reb": 120.5,
        "ast": 86.3,
        "stl": 24.12,
        "blk": 14.1,
        "tpm": 38.5,
        "to": 43.9,
        "fgPct": 46.2,
        "ftPct": 78.3
      },
      "rank": {
        "pts": 5,
        "reb": 5,
        "ast": 2,
        "stl": 4,
        "blk": 6,
        "tpm": 5,
        "fgPct": 9,
        "ftPct": 7,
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
        "pts": 276.6,
        "reb": 90,
        "ast": 60.8,
        "stl": 19.64,
        "blk": 10.19,
        "tpm": 33.3,
        "to": 34.8,
        "fgPct": 46.4,
        "ftPct": 79
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 11,
        "blk": 12,
        "tpm": 10,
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
