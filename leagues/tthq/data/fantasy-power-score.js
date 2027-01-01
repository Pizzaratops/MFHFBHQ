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
  "generatedAt": "2027-01-01T01:21:32.159Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 37 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 434.3,
        "reb": 157.6,
        "ast": 104.6,
        "stl": 27.52,
        "blk": 17.89,
        "tpm": 40.5,
        "to": 53.9,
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
        "pts": 328.1,
        "reb": 119.2,
        "ast": 76.2,
        "stl": 23.46,
        "blk": 13.73,
        "tpm": 39.7,
        "to": 41,
        "fgPct": 46.5,
        "ftPct": 79.3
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
        "pts": 343.8,
        "reb": 115,
        "ast": 78.5,
        "stl": 25.35,
        "blk": 11.77,
        "tpm": 45.6,
        "to": 38.4,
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
        "pts": 382.3,
        "reb": 125.5,
        "ast": 85.7,
        "stl": 24.65,
        "blk": 12.31,
        "tpm": 48.4,
        "to": 45.6,
        "fgPct": 45.6,
        "ftPct": 81.2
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
        "pts": 312.5,
        "reb": 113.4,
        "ast": 73.1,
        "stl": 21.39,
        "blk": 12.24,
        "tpm": 37,
        "to": 37.3,
        "fgPct": 45.8,
        "ftPct": 81
      },
      "rank": {
        "pts": 8,
        "reb": 10,
        "ast": 8,
        "stl": 10,
        "blk": 10,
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
        "pts": 278.1,
        "reb": 112.4,
        "ast": 59.5,
        "stl": 19.49,
        "blk": 14.1,
        "tpm": 35.8,
        "to": 35.6,
        "fgPct": 46.4,
        "ftPct": 76.4
      },
      "rank": {
        "pts": 11,
        "reb": 11,
        "ast": 12,
        "stl": 11,
        "blk": 6,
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
        "pts": 347.4,
        "reb": 149.6,
        "ast": 83.6,
        "stl": 23.4,
        "blk": 18.72,
        "tpm": 34.7,
        "to": 44.5,
        "fgPct": 47.5,
        "ftPct": 74.7
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 4,
        "stl": 7,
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
        "pts": 311,
        "reb": 145,
        "ast": 76.8,
        "stl": 22.37,
        "blk": 16.01,
        "tpm": 33.1,
        "to": 41.2,
        "fgPct": 47.6,
        "ftPct": 76.1
      },
      "rank": {
        "pts": 9,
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
      "owner": "Felix",
      "values": {
        "pts": 315.2,
        "reb": 113.5,
        "ast": 67.1,
        "stl": 23.75,
        "blk": 12.33,
        "tpm": 33.2,
        "to": 37,
        "fgPct": 47.4,
        "ftPct": 77.7
      },
      "rank": {
        "pts": 7,
        "reb": 9,
        "ast": 9,
        "stl": 5,
        "blk": 8,
        "tpm": 10,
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
        "pts": 306.2,
        "reb": 117.2,
        "ast": 67.1,
        "stl": 21.79,
        "blk": 14.86,
        "tpm": 33.9,
        "to": 37.8,
        "fgPct": 46.9,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 10,
        "reb": 7,
        "ast": 10,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
        "fgPct": 5,
        "ftPct": 8,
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
        "pts": 336.7,
        "reb": 121,
        "ast": 86.2,
        "stl": 24.33,
        "blk": 14.17,
        "tpm": 38.5,
        "to": 43.8,
        "fgPct": 46.2,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 5,
        "reb": 5,
        "ast": 2,
        "stl": 4,
        "blk": 5,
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
        "pts": 274.5,
        "reb": 88.9,
        "ast": 60.1,
        "stl": 19.46,
        "blk": 10.14,
        "tpm": 33.2,
        "to": 34.5,
        "fgPct": 46.4,
        "ftPct": 78.9
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 12,
        "blk": 12,
        "tpm": 11,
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
