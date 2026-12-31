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
  "generatedAt": "2026-12-31T05:01:42.154Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 36 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 431.9,
        "reb": 157.2,
        "ast": 103.9,
        "stl": 27.45,
        "blk": 17.85,
        "tpm": 40.3,
        "to": 53.8,
        "fgPct": 47.5,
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
        "pts": 328.2,
        "reb": 120.2,
        "ast": 76.2,
        "stl": 23.83,
        "blk": 13.81,
        "tpm": 39.8,
        "to": 41.2,
        "fgPct": 46.6,
        "ftPct": 79.2
      },
      "rank": {
        "pts": 6,
        "reb": 6,
        "ast": 7,
        "stl": 5,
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
        "pts": 344,
        "reb": 115.4,
        "ast": 78.8,
        "stl": 25.42,
        "blk": 11.77,
        "tpm": 45.6,
        "to": 38.6,
        "fgPct": 45,
        "ftPct": 78.4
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
        "pts": 382.1,
        "reb": 125.6,
        "ast": 85.9,
        "stl": 24.71,
        "blk": 12.34,
        "tpm": 48.5,
        "to": 45.6,
        "fgPct": 45.5,
        "ftPct": 81.2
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
        "pts": 312.6,
        "reb": 113.3,
        "ast": 73.2,
        "stl": 21.35,
        "blk": 12.22,
        "tpm": 37,
        "to": 37.3,
        "fgPct": 45.9,
        "ftPct": 81.1
      },
      "rank": {
        "pts": 8,
        "reb": 10,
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
        "pts": 280,
        "reb": 113.6,
        "ast": 59.6,
        "stl": 19.71,
        "blk": 14.16,
        "tpm": 35.9,
        "to": 35.6,
        "fgPct": 46.4,
        "ftPct": 76.4
      },
      "rank": {
        "pts": 11,
        "reb": 9,
        "ast": 12,
        "stl": 11,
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
        "pts": 347.8,
        "reb": 150.2,
        "ast": 83.4,
        "stl": 23.51,
        "blk": 18.75,
        "tpm": 34.8,
        "to": 44.7,
        "fgPct": 47.5,
        "ftPct": 74.8
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 4,
        "stl": 6,
        "blk": 1,
        "tpm": 8,
        "fgPct": 2,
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
        "pts": 310.4,
        "reb": 145,
        "ast": 76.7,
        "stl": 22.34,
        "blk": 16.01,
        "tpm": 33,
        "to": 41.2,
        "fgPct": 47.5,
        "ftPct": 76.1
      },
      "rank": {
        "pts": 9,
        "reb": 3,
        "ast": 6,
        "stl": 8,
        "blk": 3,
        "tpm": 12,
        "fgPct": 3,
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
        "pts": 313.9,
        "reb": 113,
        "ast": 66.8,
        "stl": 23.42,
        "blk": 12.22,
        "tpm": 33.3,
        "to": 37.1,
        "fgPct": 47.4,
        "ftPct": 77.6
      },
      "rank": {
        "pts": 7,
        "reb": 11,
        "ast": 10,
        "stl": 7,
        "blk": 10,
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
        "pts": 305.8,
        "reb": 117.3,
        "ast": 67.1,
        "stl": 21.76,
        "blk": 14.9,
        "tpm": 33.6,
        "to": 37.8,
        "fgPct": 46.9,
        "ftPct": 78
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
        "pts": 336.1,
        "reb": 120.7,
        "ast": 86.1,
        "stl": 24.19,
        "blk": 14.15,
        "tpm": 38.5,
        "to": 43.9,
        "fgPct": 46.2,
        "ftPct": 78.2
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
        "pts": 275.6,
        "reb": 89.5,
        "ast": 60.5,
        "stl": 19.55,
        "blk": 10.27,
        "tpm": 33.2,
        "to": 34.7,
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
