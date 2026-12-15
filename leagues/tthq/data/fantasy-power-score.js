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
  "generatedAt": "2026-12-15T04:00:38.790Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 27 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 439.1,
        "reb": 161,
        "ast": 104.2,
        "stl": 27.56,
        "blk": 18.97,
        "tpm": 39.8,
        "to": 54.7,
        "fgPct": 48,
        "ftPct": 79.2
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
        "pts": 323.5,
        "reb": 111.9,
        "ast": 74.9,
        "stl": 23.49,
        "blk": 12.97,
        "tpm": 41.8,
        "to": 40.6,
        "fgPct": 46.6,
        "ftPct": 79.6
      },
      "rank": {
        "pts": 6,
        "reb": 10,
        "ast": 7,
        "stl": 6,
        "blk": 8,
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
        "pts": 348.4,
        "reb": 116.2,
        "ast": 79.5,
        "stl": 25.12,
        "blk": 12.05,
        "tpm": 46.3,
        "to": 38.6,
        "fgPct": 45.3,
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
        "ftPct": 9,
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
        "pts": 380.3,
        "reb": 130.2,
        "ast": 83.8,
        "stl": 24.35,
        "blk": 13.33,
        "tpm": 47.9,
        "to": 44.9,
        "fgPct": 45.9,
        "ftPct": 81.5
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 3,
        "stl": 3,
        "blk": 7,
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
        "pts": 314.9,
        "reb": 114.9,
        "ast": 72.6,
        "stl": 21.43,
        "blk": 12.5,
        "tpm": 37.1,
        "to": 37.5,
        "fgPct": 46.1,
        "ftPct": 81.7
      },
      "rank": {
        "pts": 8,
        "reb": 8,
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
        "pts": 280.3,
        "reb": 113.8,
        "ast": 58.7,
        "stl": 19.86,
        "blk": 14.5,
        "tpm": 35.2,
        "to": 35.4,
        "fgPct": 46.8,
        "ftPct": 76.7
      },
      "rank": {
        "pts": 11,
        "reb": 9,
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
        "pts": 340.3,
        "reb": 148.5,
        "ast": 82.1,
        "stl": 23.92,
        "blk": 19.33,
        "tpm": 34.1,
        "to": 44.5,
        "fgPct": 47.3,
        "ftPct": 75.6
      },
      "rank": {
        "pts": 5,
        "reb": 3,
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
        "pts": 316.5,
        "reb": 148.6,
        "ast": 77.8,
        "stl": 22.92,
        "blk": 16.52,
        "tpm": 33.7,
        "to": 41.8,
        "fgPct": 47.8,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 7,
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
        "pts": 304.5,
        "reb": 109.5,
        "ast": 65.1,
        "stl": 22.65,
        "blk": 11.46,
        "tpm": 32.1,
        "to": 35.7,
        "fgPct": 47.6,
        "ftPct": 78.2
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 8,
        "blk": 11,
        "tpm": 11,
        "fgPct": 3,
        "ftPct": 8,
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
        "pts": 304.8,
        "reb": 117.7,
        "ast": 68.8,
        "stl": 22.07,
        "blk": 15.6,
        "tpm": 33.6,
        "to": 38.2,
        "fgPct": 46.9,
        "ftPct": 78.3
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
        "pts": 344.8,
        "reb": 119.2,
        "ast": 88.4,
        "stl": 23.97,
        "blk": 13.49,
        "tpm": 38.2,
        "to": 44.2,
        "fgPct": 46.7,
        "ftPct": 78.9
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
        "pts": 270.1,
        "reb": 84.9,
        "ast": 59.1,
        "stl": 18.72,
        "blk": 9.73,
        "tpm": 30.8,
        "to": 35.1,
        "fgPct": 46.5,
        "ftPct": 79.1
      },
      "rank": {
        "pts": 12,
        "reb": 12,
        "ast": 11,
        "stl": 12,
        "blk": 12,
        "tpm": 12,
        "fgPct": 9,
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
