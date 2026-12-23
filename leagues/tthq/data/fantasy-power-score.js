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
  "generatedAt": "2026-12-23T06:01:49.887Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 32 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 433.5,
        "reb": 162.8,
        "ast": 104.3,
        "stl": 27.34,
        "blk": 18.65,
        "tpm": 39.5,
        "to": 54.3,
        "fgPct": 48,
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
        "pts": 318.2,
        "reb": 112.4,
        "ast": 74,
        "stl": 23.63,
        "blk": 13.22,
        "tpm": 40,
        "to": 39.6,
        "fgPct": 46.5,
        "ftPct": 79.4
      },
      "rank": {
        "pts": 6,
        "reb": 10,
        "ast": 7,
        "stl": 6,
        "blk": 7,
        "tpm": 3,
        "fgPct": 8,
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
        "pts": 347.1,
        "reb": 116.1,
        "ast": 79.4,
        "stl": 25.24,
        "blk": 11.81,
        "tpm": 46.2,
        "to": 38.5,
        "fgPct": 45.1,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 3,
        "reb": 7,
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
        "pts": 371.9,
        "reb": 127.4,
        "ast": 83.4,
        "stl": 24.18,
        "blk": 12.46,
        "tpm": 47.6,
        "to": 44.3,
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
        "pts": 315.7,
        "reb": 114.3,
        "ast": 73.1,
        "stl": 21.46,
        "blk": 12.42,
        "tpm": 37.5,
        "to": 37.6,
        "fgPct": 46,
        "ftPct": 81.1
      },
      "rank": {
        "pts": 8,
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
        "pts": 278.4,
        "reb": 113.3,
        "ast": 58.5,
        "stl": 19.68,
        "blk": 14.23,
        "tpm": 35.6,
        "to": 35.2,
        "fgPct": 46.8,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 11,
        "reb": 9,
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
        "pts": 346.2,
        "reb": 148.6,
        "ast": 83.3,
        "stl": 24.04,
        "blk": 18.65,
        "tpm": 34.8,
        "to": 44.7,
        "fgPct": 47.5,
        "ftPct": 75.3
      },
      "rank": {
        "pts": 4,
        "reb": 2,
        "ast": 4,
        "stl": 4,
        "blk": 2,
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
        "pts": 316.9,
        "reb": 147.2,
        "ast": 76.6,
        "stl": 22.7,
        "blk": 16.28,
        "tpm": 33.7,
        "to": 41.8,
        "fgPct": 47.7,
        "ftPct": 76.4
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
        "pts": 306.4,
        "reb": 110.2,
        "ast": 66.3,
        "stl": 22.71,
        "blk": 11.57,
        "tpm": 32.4,
        "to": 36.6,
        "fgPct": 47.4,
        "ftPct": 77.7
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 7,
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
        "pts": 306.5,
        "reb": 116.5,
        "ast": 69.1,
        "stl": 22.27,
        "blk": 15.14,
        "tpm": 34.4,
        "to": 38.2,
        "fgPct": 46.7,
        "ftPct": 78.5
      },
      "rank": {
        "pts": 9,
        "reb": 6,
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
        "pts": 334.9,
        "reb": 119.9,
        "ast": 86.9,
        "stl": 23.8,
        "blk": 13.59,
        "tpm": 38.1,
        "to": 44.2,
        "fgPct": 46.5,
        "ftPct": 78.1
      },
      "rank": {
        "pts": 5,
        "reb": 5,
        "ast": 2,
        "stl": 5,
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
        "pts": 272.9,
        "reb": 87.7,
        "ast": 58.6,
        "stl": 18.93,
        "blk": 10.15,
        "tpm": 31.5,
        "to": 35.3,
        "fgPct": 46.7,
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
