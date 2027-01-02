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
  "generatedAt": "2027-01-02T03:01:29.727Z",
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
        "pts": 435.3,
        "reb": 158,
        "ast": 104.6,
        "stl": 27.5,
        "blk": 17.9,
        "tpm": 40.6,
        "to": 54.1,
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
        "pts": 329.5,
        "reb": 120.4,
        "ast": 76.9,
        "stl": 24.02,
        "blk": 13.97,
        "tpm": 39.5,
        "to": 41.6,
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
        "pts": 342.7,
        "reb": 114.4,
        "ast": 78.3,
        "stl": 25.23,
        "blk": 11.69,
        "tpm": 45.3,
        "to": 38.2,
        "fgPct": 45,
        "ftPct": 78.6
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
        "pts": 381.2,
        "reb": 125.2,
        "ast": 85.4,
        "stl": 24.64,
        "blk": 12.33,
        "tpm": 48.3,
        "to": 45.5,
        "fgPct": 45.6,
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
        "pts": 315.3,
        "reb": 114,
        "ast": 73.5,
        "stl": 21.62,
        "blk": 12.3,
        "tpm": 37.3,
        "to": 37.8,
        "fgPct": 45.9,
        "ftPct": 81.2
      },
      "rank": {
        "pts": 8,
        "reb": 9,
        "ast": 8,
        "stl": 10,
        "blk": 10,
        "tpm": 6,
        "fgPct": 10,
        "ftPct": 1,
        "to": 5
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
        "pts": 278.2,
        "reb": 112.1,
        "ast": 59.5,
        "stl": 19.47,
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
        "pts": 345.6,
        "reb": 148.7,
        "ast": 83.2,
        "stl": 23.21,
        "blk": 18.57,
        "tpm": 34.4,
        "to": 44.3,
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
        "pts": 311.2,
        "reb": 144.1,
        "ast": 77,
        "stl": 22.42,
        "blk": 15.95,
        "tpm": 33.3,
        "to": 40.9,
        "fgPct": 47.5,
        "ftPct": 76
      },
      "rank": {
        "pts": 9,
        "reb": 3,
        "ast": 6,
        "stl": 8,
        "blk": 3,
        "tpm": 10,
        "fgPct": 3,
        "ftPct": 11,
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
      "owner": "Felix",
      "values": {
        "pts": 315.5,
        "reb": 113.4,
        "ast": 67.3,
        "stl": 23.71,
        "blk": 12.31,
        "tpm": 33.3,
        "to": 37,
        "fgPct": 47.4,
        "ftPct": 77.7
      },
      "rank": {
        "pts": 7,
        "reb": 10,
        "ast": 10,
        "stl": 6,
        "blk": 9,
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
        "pts": 307.8,
        "reb": 117.5,
        "ast": 67.4,
        "stl": 21.83,
        "blk": 14.77,
        "tpm": 34.2,
        "to": 37.7,
        "fgPct": 47,
        "ftPct": 78.1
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
        "to": 4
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
        "reb": 121.1,
        "ast": 86.5,
        "stl": 24.33,
        "blk": 14.17,
        "tpm": 38.6,
        "to": 44,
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
        "pts": 274.2,
        "reb": 88.8,
        "ast": 60.1,
        "stl": 19.43,
        "blk": 10.17,
        "tpm": 33.1,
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
