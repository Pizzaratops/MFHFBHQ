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
  "generatedAt": "2026-12-25T02:01:38.944Z",
  "sourceSeason": "Live Projections 2026/27 (Projection + bisherige Saison, bis zu 33 Spiele) je aktuellem Kader, pro Spiel; fehlende Spieler mit Vorjahreswerten 2025/26",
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
        "pts": 434.1,
        "reb": 163.1,
        "ast": 104.2,
        "stl": 27.09,
        "blk": 18.67,
        "tpm": 39.3,
        "to": 54.7,
        "fgPct": 48,
        "ftPct": 78.9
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
        "pts": 319.9,
        "reb": 113,
        "ast": 74.2,
        "stl": 23.64,
        "blk": 13.19,
        "tpm": 40.2,
        "to": 40,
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
        "pts": 347.5,
        "reb": 116,
        "ast": 79.1,
        "stl": 25.23,
        "blk": 11.77,
        "tpm": 46.5,
        "to": 38.5,
        "fgPct": 45.1,
        "ftPct": 78.3
      },
      "rank": {
        "pts": 4,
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
        "pts": 373.2,
        "reb": 127.5,
        "ast": 83.7,
        "stl": 24.08,
        "blk": 12.42,
        "tpm": 47.8,
        "to": 44.5,
        "fgPct": 45.8,
        "ftPct": 81.1
      },
      "rank": {
        "pts": 2,
        "reb": 4,
        "ast": 4,
        "stl": 3,
        "blk": 9,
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
        "pts": 312.7,
        "reb": 113.7,
        "ast": 72.7,
        "stl": 21.28,
        "blk": 12.43,
        "tpm": 37.2,
        "to": 37.3,
        "fgPct": 45.9,
        "ftPct": 81.2
      },
      "rank": {
        "pts": 8,
        "reb": 9,
        "ast": 8,
        "stl": 10,
        "blk": 8,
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
        "pts": 281.2,
        "reb": 114,
        "ast": 59,
        "stl": 19.82,
        "blk": 14.35,
        "tpm": 36.1,
        "to": 35.5,
        "fgPct": 46.8,
        "ftPct": 76.6
      },
      "rank": {
        "pts": 11,
        "reb": 8,
        "ast": 11,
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
        "pts": 347.6,
        "reb": 149.6,
        "ast": 84.2,
        "stl": 23.98,
        "blk": 18.82,
        "tpm": 34.9,
        "to": 44.5,
        "fgPct": 47.5,
        "ftPct": 75
      },
      "rank": {
        "pts": 3,
        "reb": 2,
        "ast": 3,
        "stl": 5,
        "blk": 1,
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
        "pts": 315.4,
        "reb": 146.9,
        "ast": 77,
        "stl": 22.85,
        "blk": 16.22,
        "tpm": 33.5,
        "to": 41.9,
        "fgPct": 47.7,
        "ftPct": 76.4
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
        "pts": 305.5,
        "reb": 109.9,
        "ast": 65.5,
        "stl": 22.64,
        "blk": 11.48,
        "tpm": 32.3,
        "to": 36.3,
        "fgPct": 47.4,
        "ftPct": 77.7
      },
      "rank": {
        "pts": 10,
        "reb": 11,
        "ast": 10,
        "stl": 8,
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
        "pts": 307.6,
        "reb": 116.8,
        "ast": 69.3,
        "stl": 22.24,
        "blk": 15.1,
        "tpm": 34.6,
        "to": 38.3,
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
        "pts": 337,
        "reb": 120.7,
        "ast": 86.4,
        "stl": 24.04,
        "blk": 13.78,
        "tpm": 38.6,
        "to": 44.3,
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
        "pts": 269.2,
        "reb": 87,
        "ast": 58.2,
        "stl": 19.02,
        "blk": 10.11,
        "tpm": 31.2,
        "to": 34.5,
        "fgPct": 46.6,
        "ftPct": 78.9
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
