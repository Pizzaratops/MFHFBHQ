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
  "generatedAt": "2026-12-28T03:01:36.864Z",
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
        "pts": 431.3,
        "reb": 156.7,
        "ast": 103.6,
        "stl": 27.06,
        "blk": 17.78,
        "tpm": 40.3,
        "to": 53.9,
        "fgPct": 47.6,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 1,
        "reb": 1,
        "ast": 1,
        "stl": 1,
        "blk": 2,
        "tpm": 3,
        "fgPct": 1,
        "ftPct": 3,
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
        "pts": 317.7,
        "reb": 113.5,
        "ast": 74.2,
        "stl": 23.31,
        "blk": 12.98,
        "tpm": 40,
        "to": 39.5,
        "fgPct": 46.4,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 6,
        "reb": 9,
        "ast": 7,
        "stl": 6,
        "blk": 7,
        "tpm": 4,
        "fgPct": 8,
        "ftPct": 4,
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
        "pts": 344.7,
        "reb": 115,
        "ast": 78.5,
        "stl": 25.1,
        "blk": 11.73,
        "tpm": 46,
        "to": 38.3,
        "fgPct": 45.1,
        "ftPct": 78.4
      },
      "rank": {
        "pts": 4,
        "reb": 7,
        "ast": 5,
        "stl": 2,
        "blk": 10,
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
        "pts": 380.1,
        "reb": 125.1,
        "ast": 85.2,
        "stl": 24.63,
        "blk": 12.07,
        "tpm": 48.5,
        "to": 45.4,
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
        "pts": 311,
        "reb": 113.7,
        "ast": 73.1,
        "stl": 21.21,
        "blk": 12.36,
        "tpm": 37,
        "to": 37.4,
        "fgPct": 45.9,
        "ftPct": 81.1
      },
      "rank": {
        "pts": 9,
        "reb": 8,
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
        "pts": 280.1,
        "reb": 113.2,
        "ast": 58.5,
        "stl": 19.51,
        "blk": 14.17,
        "tpm": 35.8,
        "to": 35.1,
        "fgPct": 46.6,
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
        "pts": 347.8,
        "reb": 149.8,
        "ast": 83.6,
        "stl": 23.97,
        "blk": 18.88,
        "tpm": 34.9,
        "to": 44.7,
        "fgPct": 47.4,
        "ftPct": 75.2
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 4,
        "stl": 5,
        "blk": 1,
        "tpm": 8,
        "fgPct": 4,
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
        "pts": 311.3,
        "reb": 145.6,
        "ast": 76.8,
        "stl": 22.76,
        "blk": 16.08,
        "tpm": 32.9,
        "to": 41.6,
        "fgPct": 47.5,
        "ftPct": 76.2
      },
      "rank": {
        "pts": 8,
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
        "pts": 310.3,
        "reb": 111.4,
        "ast": 65.8,
        "stl": 23.09,
        "blk": 11.6,
        "tpm": 32.9,
        "to": 36.4,
        "fgPct": 47.5,
        "ftPct": 77.6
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
        "pts": 311.5,
        "reb": 118,
        "ast": 69.7,
        "stl": 22.47,
        "blk": 15.38,
        "tpm": 34.7,
        "to": 38.7,
        "fgPct": 46.8,
        "ftPct": 78.3
      },
      "rank": {
        "pts": 7,
        "reb": 6,
        "ast": 9,
        "stl": 9,
        "blk": 4,
        "tpm": 9,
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
        "pts": 335.8,
        "reb": 120.2,
        "ast": 85.8,
        "stl": 24.15,
        "blk": 13.87,
        "tpm": 38.5,
        "to": 44.1,
        "fgPct": 46.4,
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
        "pts": 267.6,
        "reb": 86.1,
        "ast": 58.4,
        "stl": 18.69,
        "blk": 10.06,
        "tpm": 31,
        "to": 34.1,
        "fgPct": 46.6,
        "ftPct": 79
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 12,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 7,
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
