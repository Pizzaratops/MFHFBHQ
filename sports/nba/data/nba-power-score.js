// ============================================================
//  NBA BOOTLEG POWER SCORE — automatisch generiert von
//  scripts/build-nba-power-score.js. NICHT MANUELL EDITIEREN.
//
//  NBA_POWER_SCORE.weeks[i].cumulative / .isolated = je 30 Teams mit
//  Rohwerten (values) + Liga-Rang (rank) je Kategorie (siehe categories).
//  Frontend berechnet daraus den Radar-Plot-Wert per (N+1)-Rang-Trick
//  (flipRankForRadar in scripts/lib/nba-sportsdataverse.js / js/nba-power-score.js).
//  Volle Team-Namen: NBA_TEAM_NAMES (js/nba-teams.js).
// ============================================================
const NBA_POWER_SCORE = {
  "season": 2027,
  "generatedAt": "2027-01-02T15:15:15.949Z",
  "categories": [
    {
      "key": "ortg",
      "label": "Offensive Rating",
      "lowerIsBetter": false
    },
    {
      "key": "drtg",
      "label": "Defensive Rating",
      "lowerIsBetter": true
    },
    {
      "key": "ptsPg",
      "label": "Points Scored",
      "lowerIsBetter": false
    },
    {
      "key": "oppPtsPg",
      "label": "Points Allowed",
      "lowerIsBetter": true
    },
    {
      "key": "tovPg",
      "label": "Turnovers",
      "lowerIsBetter": true
    },
    {
      "key": "drebPg",
      "label": "Def. Rebounds",
      "lowerIsBetter": false
    }
  ],
  "weeks": [
    {
      "matchupPeriodId": 1,
      "label": "Woche 1",
      "throughDate": "2026-10-25",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.7,
            "drtg": 105,
            "ptsPg": 124.7,
            "oppPtsPg": 109,
            "tovPg": 14,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 4,
            "drtg": 7,
            "ptsPg": 3,
            "oppPtsPg": 9,
            "tovPg": 6,
            "drebPg": 20
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.8,
            "drtg": 114.1,
            "ptsPg": 110,
            "oppPtsPg": 112,
            "tovPg": 12,
            "drebPg": 27
          },
          "rank": {
            "ortg": 10,
            "drtg": 20,
            "ptsPg": 22,
            "oppPtsPg": 12,
            "tovPg": 2,
            "drebPg": 29
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.3,
            "drtg": 116.3,
            "ptsPg": 111,
            "oppPtsPg": 123.7,
            "tovPg": 18.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 24,
            "drtg": 23,
            "ptsPg": 21,
            "oppPtsPg": 24,
            "tovPg": 26,
            "drebPg": 28
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 99.4,
            "drtg": 110.5,
            "ptsPg": 102,
            "oppPtsPg": 113.7,
            "tovPg": 20.3,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 17,
            "ptsPg": 29,
            "oppPtsPg": 14,
            "tovPg": 28,
            "drebPg": 16
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.3,
            "drtg": 115.7,
            "ptsPg": 114.7,
            "oppPtsPg": 128,
            "tovPg": 17.7,
            "drebPg": 34
          },
          "rank": {
            "ortg": 26,
            "drtg": 22,
            "ptsPg": 14,
            "oppPtsPg": 28,
            "tovPg": 23,
            "drebPg": 11
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 105,
            "drtg": 105.8,
            "ptsPg": 115.5,
            "oppPtsPg": 117.5,
            "tovPg": 22,
            "drebPg": 36
          },
          "rank": {
            "ortg": 22,
            "drtg": 8,
            "ptsPg": 12,
            "oppPtsPg": 20,
            "tovPg": 29,
            "drebPg": 3
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.1,
            "drtg": 115.1,
            "ptsPg": 112.3,
            "oppPtsPg": 118.3,
            "tovPg": 17.7,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 15,
            "drtg": 21,
            "ptsPg": 18,
            "oppPtsPg": 21,
            "tovPg": 24,
            "drebPg": 17
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108.3,
            "drtg": 108.3,
            "ptsPg": 112.5,
            "oppPtsPg": 115.5,
            "tovPg": 16.5,
            "drebPg": 35.5
          },
          "rank": {
            "ortg": 16,
            "drtg": 13,
            "ptsPg": 17,
            "oppPtsPg": 16,
            "tovPg": 18,
            "drebPg": 5
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.1,
            "drtg": 102.7,
            "ptsPg": 118.3,
            "oppPtsPg": 105.7,
            "tovPg": 17,
            "drebPg": 38.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 6,
            "ptsPg": 10,
            "oppPtsPg": 5,
            "tovPg": 21,
            "drebPg": 1
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 120.9,
            "ptsPg": 111.7,
            "oppPtsPg": 123,
            "tovPg": 16.7,
            "drebPg": 23
          },
          "rank": {
            "ortg": 12,
            "drtg": 29,
            "ptsPg": 20,
            "oppPtsPg": 22,
            "tovPg": 19,
            "drebPg": 30
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.7,
            "drtg": 107.9,
            "ptsPg": 121,
            "oppPtsPg": 111.3,
            "tovPg": 14.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 2,
            "drtg": 12,
            "ptsPg": 6,
            "oppPtsPg": 11,
            "tovPg": 9,
            "drebPg": 21
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.6,
            "drtg": 111.6,
            "ptsPg": 121.3,
            "oppPtsPg": 116.7,
            "tovPg": 15.3,
            "drebPg": 33
          },
          "rank": {
            "ortg": 8,
            "drtg": 19,
            "ptsPg": 5,
            "oppPtsPg": 19,
            "tovPg": 14,
            "drebPg": 12
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.5,
            "drtg": 106.5,
            "ptsPg": 113,
            "oppPtsPg": 109.7,
            "tovPg": 22.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 18,
            "drtg": 9,
            "ptsPg": 16,
            "oppPtsPg": 10,
            "tovPg": 30,
            "drebPg": 22
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 124.8,
            "drtg": 109.3,
            "ptsPg": 128,
            "oppPtsPg": 115,
            "tovPg": 16.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 1,
            "drtg": 15,
            "ptsPg": 1,
            "oppPtsPg": 15,
            "tovPg": 16,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.3,
            "drtg": 107.3,
            "ptsPg": 119,
            "oppPtsPg": 107.7,
            "tovPg": 16.7,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 6,
            "drtg": 11,
            "ptsPg": 8,
            "oppPtsPg": 7,
            "tovPg": 20,
            "drebPg": 6
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.2,
            "drtg": 117.8,
            "ptsPg": 109,
            "oppPtsPg": 124.7,
            "tovPg": 14.3,
            "drebPg": 30
          },
          "rank": {
            "ortg": 27,
            "drtg": 24,
            "ptsPg": 26,
            "oppPtsPg": 26,
            "tovPg": 8,
            "drebPg": 24
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.6,
            "drtg": 117.9,
            "ptsPg": 119,
            "oppPtsPg": 129,
            "tovPg": 19,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 14,
            "drtg": 25,
            "ptsPg": 9,
            "oppPtsPg": 30,
            "tovPg": 27,
            "drebPg": 7
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.7,
            "drtg": 94.8,
            "ptsPg": 121,
            "oppPtsPg": 97.7,
            "tovPg": 16.3,
            "drebPg": 38
          },
          "rank": {
            "ortg": 5,
            "drtg": 2,
            "ptsPg": 7,
            "oppPtsPg": 2,
            "tovPg": 17,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.6,
            "drtg": 119.1,
            "ptsPg": 124.7,
            "oppPtsPg": 128,
            "tovPg": 15.7,
            "drebPg": 33
          },
          "rank": {
            "ortg": 9,
            "drtg": 26,
            "ptsPg": 4,
            "oppPtsPg": 29,
            "tovPg": 15,
            "drebPg": 13
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 100.1,
            "drtg": 107.2,
            "ptsPg": 101.7,
            "oppPtsPg": 108,
            "tovPg": 14.7,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 29,
            "drtg": 10,
            "ptsPg": 30,
            "oppPtsPg": 8,
            "tovPg": 10,
            "drebPg": 8
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105.5,
            "drtg": 94.1,
            "ptsPg": 106.7,
            "oppPtsPg": 96.3,
            "tovPg": 12.7,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 21,
            "drtg": 1,
            "ptsPg": 28,
            "oppPtsPg": 1,
            "tovPg": 3,
            "drebPg": 15
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.9,
            "drtg": 109.5,
            "ptsPg": 109.7,
            "oppPtsPg": 116.3,
            "tovPg": 17.3,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 25,
            "drtg": 16,
            "ptsPg": 24,
            "oppPtsPg": 18,
            "tovPg": 22,
            "drebPg": 9
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 102.1,
            "drtg": 101.5,
            "ptsPg": 110,
            "oppPtsPg": 107,
            "tovPg": 11.8,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 5,
            "ptsPg": 23,
            "oppPtsPg": 6,
            "tovPg": 1,
            "drebPg": 14
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108.2,
            "drtg": 120,
            "ptsPg": 107,
            "oppPtsPg": 123,
            "tovPg": 15,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 17,
            "drtg": 28,
            "ptsPg": 27,
            "oppPtsPg": 23,
            "tovPg": 13,
            "drebPg": 26
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 121.1,
            "drtg": 99.4,
            "ptsPg": 126,
            "oppPtsPg": 101.5,
            "tovPg": 13,
            "drebPg": 36
          },
          "rank": {
            "ortg": 3,
            "drtg": 4,
            "ptsPg": 2,
            "oppPtsPg": 3,
            "tovPg": 4,
            "drebPg": 4
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.7,
            "drtg": 120.9,
            "ptsPg": 109.3,
            "oppPtsPg": 124,
            "tovPg": 14.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 23,
            "drtg": 30,
            "ptsPg": 25,
            "oppPtsPg": 25,
            "tovPg": 11,
            "drebPg": 23
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.3,
            "drtg": 110.9,
            "ptsPg": 112,
            "oppPtsPg": 112,
            "tovPg": 13.3,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 18,
            "ptsPg": 19,
            "oppPtsPg": 13,
            "tovPg": 5,
            "drebPg": 18
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106,
            "drtg": 96.6,
            "ptsPg": 113.7,
            "oppPtsPg": 103.7,
            "tovPg": 14,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 20,
            "drtg": 3,
            "ptsPg": 15,
            "oppPtsPg": 4,
            "tovPg": 7,
            "drebPg": 25
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112,
            "drtg": 119.9,
            "ptsPg": 115.3,
            "oppPtsPg": 124.7,
            "tovPg": 17.7,
            "drebPg": 31
          },
          "rank": {
            "ortg": 11,
            "drtg": 27,
            "ptsPg": 13,
            "oppPtsPg": 27,
            "tovPg": 25,
            "drebPg": 19
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 108.6,
            "ptsPg": 118,
            "oppPtsPg": 116,
            "tovPg": 14.7,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 14,
            "ptsPg": 11,
            "oppPtsPg": 17,
            "tovPg": 12,
            "drebPg": 10
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.7,
            "drtg": 105,
            "ptsPg": 124.7,
            "oppPtsPg": 109,
            "tovPg": 14,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 4,
            "drtg": 7,
            "ptsPg": 3,
            "oppPtsPg": 9,
            "tovPg": 6,
            "drebPg": 20
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.8,
            "drtg": 114.1,
            "ptsPg": 110,
            "oppPtsPg": 112,
            "tovPg": 12,
            "drebPg": 27
          },
          "rank": {
            "ortg": 10,
            "drtg": 20,
            "ptsPg": 22,
            "oppPtsPg": 12,
            "tovPg": 2,
            "drebPg": 29
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.3,
            "drtg": 116.3,
            "ptsPg": 111,
            "oppPtsPg": 123.7,
            "tovPg": 18.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 24,
            "drtg": 23,
            "ptsPg": 21,
            "oppPtsPg": 24,
            "tovPg": 26,
            "drebPg": 28
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 99.4,
            "drtg": 110.5,
            "ptsPg": 102,
            "oppPtsPg": 113.7,
            "tovPg": 20.3,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 17,
            "ptsPg": 29,
            "oppPtsPg": 14,
            "tovPg": 28,
            "drebPg": 16
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.3,
            "drtg": 115.7,
            "ptsPg": 114.7,
            "oppPtsPg": 128,
            "tovPg": 17.7,
            "drebPg": 34
          },
          "rank": {
            "ortg": 26,
            "drtg": 22,
            "ptsPg": 14,
            "oppPtsPg": 28,
            "tovPg": 23,
            "drebPg": 11
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 105,
            "drtg": 105.8,
            "ptsPg": 115.5,
            "oppPtsPg": 117.5,
            "tovPg": 22,
            "drebPg": 36
          },
          "rank": {
            "ortg": 22,
            "drtg": 8,
            "ptsPg": 12,
            "oppPtsPg": 20,
            "tovPg": 29,
            "drebPg": 3
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.1,
            "drtg": 115.1,
            "ptsPg": 112.3,
            "oppPtsPg": 118.3,
            "tovPg": 17.7,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 15,
            "drtg": 21,
            "ptsPg": 18,
            "oppPtsPg": 21,
            "tovPg": 24,
            "drebPg": 17
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108.3,
            "drtg": 108.3,
            "ptsPg": 112.5,
            "oppPtsPg": 115.5,
            "tovPg": 16.5,
            "drebPg": 35.5
          },
          "rank": {
            "ortg": 16,
            "drtg": 13,
            "ptsPg": 17,
            "oppPtsPg": 16,
            "tovPg": 18,
            "drebPg": 5
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.1,
            "drtg": 102.7,
            "ptsPg": 118.3,
            "oppPtsPg": 105.7,
            "tovPg": 17,
            "drebPg": 38.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 6,
            "ptsPg": 10,
            "oppPtsPg": 5,
            "tovPg": 21,
            "drebPg": 1
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 120.9,
            "ptsPg": 111.7,
            "oppPtsPg": 123,
            "tovPg": 16.7,
            "drebPg": 23
          },
          "rank": {
            "ortg": 12,
            "drtg": 29,
            "ptsPg": 20,
            "oppPtsPg": 22,
            "tovPg": 19,
            "drebPg": 30
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.7,
            "drtg": 107.9,
            "ptsPg": 121,
            "oppPtsPg": 111.3,
            "tovPg": 14.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 2,
            "drtg": 12,
            "ptsPg": 6,
            "oppPtsPg": 11,
            "tovPg": 9,
            "drebPg": 21
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.6,
            "drtg": 111.6,
            "ptsPg": 121.3,
            "oppPtsPg": 116.7,
            "tovPg": 15.3,
            "drebPg": 33
          },
          "rank": {
            "ortg": 8,
            "drtg": 19,
            "ptsPg": 5,
            "oppPtsPg": 19,
            "tovPg": 14,
            "drebPg": 12
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.5,
            "drtg": 106.5,
            "ptsPg": 113,
            "oppPtsPg": 109.7,
            "tovPg": 22.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 18,
            "drtg": 9,
            "ptsPg": 16,
            "oppPtsPg": 10,
            "tovPg": 30,
            "drebPg": 22
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 124.8,
            "drtg": 109.3,
            "ptsPg": 128,
            "oppPtsPg": 115,
            "tovPg": 16.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 1,
            "drtg": 15,
            "ptsPg": 1,
            "oppPtsPg": 15,
            "tovPg": 16,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.3,
            "drtg": 107.3,
            "ptsPg": 119,
            "oppPtsPg": 107.7,
            "tovPg": 16.7,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 6,
            "drtg": 11,
            "ptsPg": 8,
            "oppPtsPg": 7,
            "tovPg": 20,
            "drebPg": 6
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.2,
            "drtg": 117.8,
            "ptsPg": 109,
            "oppPtsPg": 124.7,
            "tovPg": 14.3,
            "drebPg": 30
          },
          "rank": {
            "ortg": 27,
            "drtg": 24,
            "ptsPg": 26,
            "oppPtsPg": 26,
            "tovPg": 8,
            "drebPg": 24
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.6,
            "drtg": 117.9,
            "ptsPg": 119,
            "oppPtsPg": 129,
            "tovPg": 19,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 14,
            "drtg": 25,
            "ptsPg": 9,
            "oppPtsPg": 30,
            "tovPg": 27,
            "drebPg": 7
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.7,
            "drtg": 94.8,
            "ptsPg": 121,
            "oppPtsPg": 97.7,
            "tovPg": 16.3,
            "drebPg": 38
          },
          "rank": {
            "ortg": 5,
            "drtg": 2,
            "ptsPg": 7,
            "oppPtsPg": 2,
            "tovPg": 17,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.6,
            "drtg": 119.1,
            "ptsPg": 124.7,
            "oppPtsPg": 128,
            "tovPg": 15.7,
            "drebPg": 33
          },
          "rank": {
            "ortg": 9,
            "drtg": 26,
            "ptsPg": 4,
            "oppPtsPg": 29,
            "tovPg": 15,
            "drebPg": 13
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 100.1,
            "drtg": 107.2,
            "ptsPg": 101.7,
            "oppPtsPg": 108,
            "tovPg": 14.7,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 29,
            "drtg": 10,
            "ptsPg": 30,
            "oppPtsPg": 8,
            "tovPg": 10,
            "drebPg": 8
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105.5,
            "drtg": 94.1,
            "ptsPg": 106.7,
            "oppPtsPg": 96.3,
            "tovPg": 12.7,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 21,
            "drtg": 1,
            "ptsPg": 28,
            "oppPtsPg": 1,
            "tovPg": 3,
            "drebPg": 15
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.9,
            "drtg": 109.5,
            "ptsPg": 109.7,
            "oppPtsPg": 116.3,
            "tovPg": 17.3,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 25,
            "drtg": 16,
            "ptsPg": 24,
            "oppPtsPg": 18,
            "tovPg": 22,
            "drebPg": 9
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 102.1,
            "drtg": 101.5,
            "ptsPg": 110,
            "oppPtsPg": 107,
            "tovPg": 11.8,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 5,
            "ptsPg": 23,
            "oppPtsPg": 6,
            "tovPg": 1,
            "drebPg": 14
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108.2,
            "drtg": 120,
            "ptsPg": 107,
            "oppPtsPg": 123,
            "tovPg": 15,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 17,
            "drtg": 28,
            "ptsPg": 27,
            "oppPtsPg": 23,
            "tovPg": 13,
            "drebPg": 26
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 121.1,
            "drtg": 99.4,
            "ptsPg": 126,
            "oppPtsPg": 101.5,
            "tovPg": 13,
            "drebPg": 36
          },
          "rank": {
            "ortg": 3,
            "drtg": 4,
            "ptsPg": 2,
            "oppPtsPg": 3,
            "tovPg": 4,
            "drebPg": 4
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.7,
            "drtg": 120.9,
            "ptsPg": 109.3,
            "oppPtsPg": 124,
            "tovPg": 14.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 23,
            "drtg": 30,
            "ptsPg": 25,
            "oppPtsPg": 25,
            "tovPg": 11,
            "drebPg": 23
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.3,
            "drtg": 110.9,
            "ptsPg": 112,
            "oppPtsPg": 112,
            "tovPg": 13.3,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 18,
            "ptsPg": 19,
            "oppPtsPg": 13,
            "tovPg": 5,
            "drebPg": 18
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106,
            "drtg": 96.6,
            "ptsPg": 113.7,
            "oppPtsPg": 103.7,
            "tovPg": 14,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 20,
            "drtg": 3,
            "ptsPg": 15,
            "oppPtsPg": 4,
            "tovPg": 7,
            "drebPg": 25
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112,
            "drtg": 119.9,
            "ptsPg": 115.3,
            "oppPtsPg": 124.7,
            "tovPg": 17.7,
            "drebPg": 31
          },
          "rank": {
            "ortg": 11,
            "drtg": 27,
            "ptsPg": 13,
            "oppPtsPg": 27,
            "tovPg": 25,
            "drebPg": 19
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 108.6,
            "ptsPg": 118,
            "oppPtsPg": 116,
            "tovPg": 14.7,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 14,
            "ptsPg": 11,
            "oppPtsPg": 17,
            "tovPg": 12,
            "drebPg": 10
          }
        }
      ]
    },
    {
      "matchupPeriodId": 2,
      "label": "Woche 2",
      "throughDate": "2026-11-01",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 7,
          "values": {
            "ortg": 110.3,
            "drtg": 111,
            "ptsPg": 116.3,
            "oppPtsPg": 115.4,
            "tovPg": 14.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 17,
            "drtg": 17,
            "ptsPg": 13,
            "oppPtsPg": 19,
            "tovPg": 6,
            "drebPg": 26
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 6,
          "values": {
            "ortg": 115.8,
            "drtg": 107.1,
            "ptsPg": 118.7,
            "oppPtsPg": 109.2,
            "tovPg": 14.7,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 6,
            "drtg": 9,
            "ptsPg": 8,
            "oppPtsPg": 9,
            "tovPg": 13,
            "drebPg": 22
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 6,
          "values": {
            "ortg": 103.7,
            "drtg": 111.3,
            "ptsPg": 108.2,
            "oppPtsPg": 116,
            "tovPg": 18,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 18,
            "ptsPg": 25,
            "oppPtsPg": 20,
            "tovPg": 28,
            "drebPg": 8
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 7,
          "values": {
            "ortg": 100,
            "drtg": 109.6,
            "ptsPg": 98.3,
            "oppPtsPg": 106.4,
            "tovPg": 17.7,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 30,
            "drtg": 14,
            "ptsPg": 30,
            "oppPtsPg": 4,
            "tovPg": 26,
            "drebPg": 13
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 6,
          "values": {
            "ortg": 104,
            "drtg": 118.1,
            "ptsPg": 113.5,
            "oppPtsPg": 129.3,
            "tovPg": 17.5,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 27,
            "drtg": 27,
            "ptsPg": 16,
            "oppPtsPg": 30,
            "tovPg": 25,
            "drebPg": 19
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 6,
          "values": {
            "ortg": 114.4,
            "drtg": 109.7,
            "ptsPg": 121,
            "oppPtsPg": 116,
            "tovPg": 14.8,
            "drebPg": 36.5
          },
          "rank": {
            "ortg": 7,
            "drtg": 15,
            "ptsPg": 2,
            "oppPtsPg": 21,
            "tovPg": 14,
            "drebPg": 2
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 113.4,
            "drtg": 108.9,
            "ptsPg": 114.3,
            "oppPtsPg": 111.8,
            "tovPg": 15.8,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 9,
            "drtg": 13,
            "ptsPg": 14,
            "oppPtsPg": 14,
            "tovPg": 18,
            "drebPg": 15
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 5,
          "values": {
            "ortg": 113.4,
            "drtg": 112.3,
            "ptsPg": 114,
            "oppPtsPg": 115.2,
            "tovPg": 15.8,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 10,
            "drtg": 20,
            "ptsPg": 15,
            "oppPtsPg": 18,
            "tovPg": 19,
            "drebPg": 20
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 6,
          "values": {
            "ortg": 110.1,
            "drtg": 101.2,
            "ptsPg": 109.8,
            "oppPtsPg": 101.8,
            "tovPg": 15,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 18,
            "drtg": 1,
            "ptsPg": 21,
            "oppPtsPg": 1,
            "tovPg": 16,
            "drebPg": 7
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 7,
          "values": {
            "ortg": 117.2,
            "drtg": 113.9,
            "ptsPg": 117.7,
            "oppPtsPg": 114.9,
            "tovPg": 16.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 4,
            "drtg": 21,
            "ptsPg": 11,
            "oppPtsPg": 16,
            "tovPg": 22,
            "drebPg": 28
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 7,
          "values": {
            "ortg": 120.6,
            "drtg": 106.6,
            "ptsPg": 120.7,
            "oppPtsPg": 108.3,
            "tovPg": 14.4,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 1,
            "drtg": 6,
            "ptsPg": 3,
            "oppPtsPg": 7,
            "tovPg": 8,
            "drebPg": 17
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 7,
          "values": {
            "ortg": 110.5,
            "drtg": 114.2,
            "ptsPg": 112.9,
            "oppPtsPg": 116.7,
            "tovPg": 14.4,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 16,
            "drtg": 24,
            "ptsPg": 18,
            "oppPtsPg": 22,
            "tovPg": 9,
            "drebPg": 21
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 6,
          "values": {
            "ortg": 104.2,
            "drtg": 114,
            "ptsPg": 106.5,
            "oppPtsPg": 113.8,
            "tovPg": 20.5,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 26,
            "drtg": 22,
            "ptsPg": 28,
            "oppPtsPg": 15,
            "tovPg": 30,
            "drebPg": 25
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 7,
          "values": {
            "ortg": 118.8,
            "drtg": 111.5,
            "ptsPg": 120.3,
            "oppPtsPg": 115,
            "tovPg": 17.9,
            "drebPg": 29.9
          },
          "rank": {
            "ortg": 2,
            "drtg": 19,
            "ptsPg": 5,
            "oppPtsPg": 17,
            "tovPg": 27,
            "drebPg": 24
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 117.7,
            "drtg": 103.7,
            "ptsPg": 121.2,
            "oppPtsPg": 106,
            "tovPg": 14.8,
            "drebPg": 36.7
          },
          "rank": {
            "ortg": 3,
            "drtg": 3,
            "ptsPg": 1,
            "oppPtsPg": 3,
            "tovPg": 15,
            "drebPg": 1
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 6,
          "values": {
            "ortg": 111.6,
            "drtg": 115.6,
            "ptsPg": 118.3,
            "oppPtsPg": 121.5,
            "tovPg": 14.5,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 26,
            "ptsPg": 9,
            "oppPtsPg": 26,
            "tovPg": 10,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 6,
          "values": {
            "ortg": 107.6,
            "drtg": 118.7,
            "ptsPg": 113,
            "oppPtsPg": 126.2,
            "tovPg": 16.2,
            "drebPg": 34.5
          },
          "rank": {
            "ortg": 20,
            "drtg": 28,
            "ptsPg": 17,
            "oppPtsPg": 28,
            "tovPg": 21,
            "drebPg": 5
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 7,
          "values": {
            "ortg": 113.9,
            "drtg": 104.3,
            "ptsPg": 120,
            "oppPtsPg": 108.7,
            "tovPg": 15.1,
            "drebPg": 34.6
          },
          "rank": {
            "ortg": 8,
            "drtg": 4,
            "ptsPg": 6,
            "oppPtsPg": 8,
            "tovPg": 17,
            "drebPg": 4
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 110.9,
            "drtg": 109.8,
            "ptsPg": 119.7,
            "oppPtsPg": 117.8,
            "tovPg": 18.2,
            "drebPg": 34
          },
          "rank": {
            "ortg": 15,
            "drtg": 16,
            "ptsPg": 7,
            "oppPtsPg": 24,
            "tovPg": 29,
            "drebPg": 6
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 6,
          "values": {
            "ortg": 106.1,
            "drtg": 108,
            "ptsPg": 107,
            "oppPtsPg": 107.7,
            "tovPg": 14.5,
            "drebPg": 33.2
          },
          "rank": {
            "ortg": 24,
            "drtg": 12,
            "ptsPg": 27,
            "oppPtsPg": 6,
            "tovPg": 11,
            "drebPg": 11
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 106.7,
            "drtg": 106.6,
            "ptsPg": 106.5,
            "oppPtsPg": 107,
            "tovPg": 13.3,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 22,
            "drtg": 7,
            "ptsPg": 29,
            "oppPtsPg": 5,
            "tovPg": 3,
            "drebPg": 14
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 6,
          "values": {
            "ortg": 107,
            "drtg": 114.1,
            "ptsPg": 107.7,
            "oppPtsPg": 116.7,
            "tovPg": 16.8,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 21,
            "drtg": 23,
            "ptsPg": 26,
            "oppPtsPg": 23,
            "tovPg": 23,
            "drebPg": 23
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 7,
          "values": {
            "ortg": 106.2,
            "drtg": 103.5,
            "ptsPg": 108.7,
            "oppPtsPg": 104.9,
            "tovPg": 12.1,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 23,
            "drtg": 2,
            "ptsPg": 23,
            "oppPtsPg": 2,
            "tovPg": 1,
            "drebPg": 18
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.9,
            "drtg": 122.4,
            "ptsPg": 112,
            "oppPtsPg": 124.5,
            "tovPg": 14.3,
            "drebPg": 27.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 30,
            "ptsPg": 19,
            "oppPtsPg": 27,
            "tovPg": 7,
            "drebPg": 30
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 5,
          "values": {
            "ortg": 116.3,
            "drtg": 107,
            "ptsPg": 120.6,
            "oppPtsPg": 109.2,
            "tovPg": 14.6,
            "drebPg": 34.8
          },
          "rank": {
            "ortg": 5,
            "drtg": 8,
            "ptsPg": 4,
            "oppPtsPg": 10,
            "tovPg": 12,
            "drebPg": 3
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 6,
          "values": {
            "ortg": 103.9,
            "drtg": 121.8,
            "ptsPg": 109.3,
            "oppPtsPg": 128.3,
            "tovPg": 15.8,
            "drebPg": 29.2
          },
          "rank": {
            "ortg": 28,
            "drtg": 29,
            "ptsPg": 22,
            "oppPtsPg": 29,
            "tovPg": 20,
            "drebPg": 27
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 112.8,
            "drtg": 107.6,
            "ptsPg": 117.3,
            "oppPtsPg": 110.2,
            "tovPg": 13.2,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 12,
            "drtg": 11,
            "ptsPg": 12,
            "oppPtsPg": 12,
            "tovPg": 2,
            "drebPg": 9
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 6,
          "values": {
            "ortg": 112.2,
            "drtg": 106.1,
            "ptsPg": 118.2,
            "oppPtsPg": 110.3,
            "tovPg": 13.7,
            "drebPg": 29
          },
          "rank": {
            "ortg": 13,
            "drtg": 5,
            "ptsPg": 10,
            "oppPtsPg": 13,
            "tovPg": 4,
            "drebPg": 29
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 6,
          "values": {
            "ortg": 105.2,
            "drtg": 114.8,
            "ptsPg": 108.7,
            "oppPtsPg": 118.8,
            "tovPg": 17.3,
            "drebPg": 33.2
          },
          "rank": {
            "ortg": 25,
            "drtg": 25,
            "ptsPg": 24,
            "oppPtsPg": 25,
            "tovPg": 24,
            "drebPg": 12
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 6,
          "values": {
            "ortg": 109.7,
            "drtg": 107.2,
            "ptsPg": 110.5,
            "oppPtsPg": 109.7,
            "tovPg": 13.7,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 10,
            "ptsPg": 20,
            "oppPtsPg": 11,
            "tovPg": 5,
            "drebPg": 10
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 104.7,
            "drtg": 115.5,
            "ptsPg": 110,
            "oppPtsPg": 120.3,
            "tovPg": 14.5,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 23,
            "drtg": 21,
            "ptsPg": 18,
            "oppPtsPg": 26,
            "tovPg": 16,
            "drebPg": 26
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.7,
            "drtg": 103.8,
            "ptsPg": 123,
            "oppPtsPg": 107.8,
            "tovPg": 16,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 5,
            "ptsPg": 4,
            "oppPtsPg": 10,
            "tovPg": 21,
            "drebPg": 15
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103,
            "drtg": 106.1,
            "ptsPg": 105.3,
            "oppPtsPg": 108.3,
            "tovPg": 17.7,
            "drebPg": 37.7
          },
          "rank": {
            "ortg": 27,
            "drtg": 9,
            "ptsPg": 25,
            "oppPtsPg": 11,
            "tovPg": 27,
            "drebPg": 2
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 100.5,
            "drtg": 108.9,
            "ptsPg": 95.5,
            "oppPtsPg": 101,
            "tovPg": 15.8,
            "drebPg": 34
          },
          "rank": {
            "ortg": 29,
            "drtg": 12,
            "ptsPg": 30,
            "oppPtsPg": 2,
            "tovPg": 20,
            "drebPg": 8
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.8,
            "drtg": 120.6,
            "ptsPg": 112.3,
            "oppPtsPg": 130.7,
            "tovPg": 17.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 27,
            "ptsPg": 16,
            "oppPtsPg": 29,
            "tovPg": 26,
            "drebPg": 22
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 119.4,
            "drtg": 111.8,
            "ptsPg": 123.8,
            "oppPtsPg": 115.3,
            "tovPg": 11.3,
            "drebPg": 36.8
          },
          "rank": {
            "ortg": 3,
            "drtg": 16,
            "ptsPg": 2,
            "oppPtsPg": 18,
            "tovPg": 1,
            "drebPg": 3
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.9,
            "drtg": 102.7,
            "ptsPg": 116.3,
            "oppPtsPg": 105.3,
            "tovPg": 14,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 10,
            "drtg": 4,
            "ptsPg": 12,
            "oppPtsPg": 6,
            "tovPg": 11,
            "drebPg": 11
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.1,
            "drtg": 115.1,
            "ptsPg": 115,
            "oppPtsPg": 115,
            "tovPg": 15.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 9,
            "drtg": 20,
            "ptsPg": 13,
            "oppPtsPg": 16,
            "tovPg": 18,
            "drebPg": 25
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.9,
            "drtg": 99.6,
            "ptsPg": 101.3,
            "oppPtsPg": 98,
            "tovPg": 13,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 25,
            "drtg": 1,
            "ptsPg": 28,
            "oppPtsPg": 1,
            "tovPg": 4,
            "drebPg": 23
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 122.2,
            "drtg": 108.5,
            "ptsPg": 122.3,
            "oppPtsPg": 108.8,
            "tovPg": 16,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 1,
            "drtg": 11,
            "ptsPg": 7,
            "oppPtsPg": 13,
            "tovPg": 22,
            "drebPg": 13
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 119,
            "drtg": 105.6,
            "ptsPg": 120.5,
            "oppPtsPg": 106,
            "tovPg": 14.3,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 5,
            "drtg": 7,
            "ptsPg": 8,
            "oppPtsPg": 7,
            "tovPg": 13,
            "drebPg": 10
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 107.2,
            "drtg": 116.3,
            "ptsPg": 106.5,
            "oppPtsPg": 116.8,
            "tovPg": 13.8,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 20,
            "drtg": 22,
            "ptsPg": 22,
            "oppPtsPg": 19,
            "tovPg": 10,
            "drebPg": 21
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 100.7,
            "drtg": 121.9,
            "ptsPg": 100,
            "oppPtsPg": 118,
            "tovPg": 18.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 28,
            "drtg": 28,
            "ptsPg": 29,
            "oppPtsPg": 24,
            "tovPg": 28,
            "drebPg": 24
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.1,
            "drtg": 113.2,
            "ptsPg": 114.5,
            "oppPtsPg": 115,
            "tovPg": 19,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 12,
            "drtg": 18,
            "ptsPg": 15,
            "oppPtsPg": 17,
            "tovPg": 29,
            "drebPg": 20
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 119,
            "drtg": 100.3,
            "ptsPg": 123.3,
            "oppPtsPg": 104.3,
            "tovPg": 13,
            "drebPg": 38
          },
          "rank": {
            "ortg": 6,
            "drtg": 2,
            "ptsPg": 3,
            "oppPtsPg": 5,
            "tovPg": 5,
            "drebPg": 1
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120,
            "drtg": 113.3,
            "ptsPg": 127.7,
            "oppPtsPg": 118.3,
            "tovPg": 14.7,
            "drebPg": 35
          },
          "rank": {
            "ortg": 2,
            "drtg": 19,
            "ptsPg": 1,
            "oppPtsPg": 25,
            "tovPg": 17,
            "drebPg": 6
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.5,
            "drtg": 119.6,
            "ptsPg": 107,
            "oppPtsPg": 123.3,
            "tovPg": 13.3,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 24,
            "drtg": 25,
            "ptsPg": 20,
            "oppPtsPg": 27,
            "tovPg": 7,
            "drebPg": 12
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.9,
            "drtg": 111.2,
            "ptsPg": 119.3,
            "oppPtsPg": 117,
            "tovPg": 14.3,
            "drebPg": 32
          },
          "rank": {
            "ortg": 16,
            "drtg": 15,
            "ptsPg": 9,
            "oppPtsPg": 20,
            "tovPg": 14,
            "drebPg": 17
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.1,
            "drtg": 100.5,
            "ptsPg": 114.7,
            "oppPtsPg": 107.7,
            "tovPg": 20.7,
            "drebPg": 35
          },
          "rank": {
            "ortg": 21,
            "drtg": 3,
            "ptsPg": 14,
            "oppPtsPg": 9,
            "tovPg": 30,
            "drebPg": 7
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.2,
            "drtg": 108.9,
            "ptsPg": 112.3,
            "oppPtsPg": 107.3,
            "tovPg": 14.3,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 15,
            "drtg": 13,
            "ptsPg": 17,
            "oppPtsPg": 8,
            "tovPg": 15,
            "drebPg": 18
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108,
            "drtg": 119.8,
            "ptsPg": 106.3,
            "oppPtsPg": 117.7,
            "tovPg": 14,
            "drebPg": 33
          },
          "rank": {
            "ortg": 19,
            "drtg": 26,
            "ptsPg": 23,
            "oppPtsPg": 23,
            "tovPg": 12,
            "drebPg": 14
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.5,
            "drtg": 119.1,
            "ptsPg": 105.7,
            "oppPtsPg": 117,
            "tovPg": 16.3,
            "drebPg": 26
          },
          "rank": {
            "ortg": 17,
            "drtg": 24,
            "ptsPg": 24,
            "oppPtsPg": 21,
            "tovPg": 23,
            "drebPg": 29
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.3,
            "drtg": 106.4,
            "ptsPg": 107,
            "oppPtsPg": 102,
            "tovPg": 12.7,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 14,
            "drtg": 10,
            "ptsPg": 21,
            "oppPtsPg": 3,
            "tovPg": 2,
            "drebPg": 19
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 117.7,
            "drtg": 124.8,
            "ptsPg": 117,
            "oppPtsPg": 126,
            "tovPg": 13.5,
            "drebPg": 25.5
          },
          "rank": {
            "ortg": 8,
            "drtg": 30,
            "ptsPg": 10,
            "oppPtsPg": 28,
            "tovPg": 9,
            "drebPg": 30
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 113,
            "drtg": 112.1,
            "ptsPg": 117,
            "oppPtsPg": 114.3,
            "tovPg": 15.7,
            "drebPg": 34
          },
          "rank": {
            "ortg": 13,
            "drtg": 17,
            "ptsPg": 11,
            "oppPtsPg": 15,
            "tovPg": 19,
            "drebPg": 9
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.1,
            "drtg": 122.7,
            "ptsPg": 109.3,
            "oppPtsPg": 132.7,
            "tovPg": 17,
            "drebPg": 28
          },
          "rank": {
            "ortg": 26,
            "drtg": 29,
            "ptsPg": 19,
            "oppPtsPg": 30,
            "tovPg": 24,
            "drebPg": 28
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 119.4,
            "drtg": 104.3,
            "ptsPg": 122.7,
            "oppPtsPg": 108.3,
            "tovPg": 13,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 4,
            "drtg": 6,
            "ptsPg": 5,
            "oppPtsPg": 12,
            "tovPg": 6,
            "drebPg": 4
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.6,
            "drtg": 116.4,
            "ptsPg": 122.7,
            "oppPtsPg": 117,
            "tovPg": 13.3,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 23,
            "ptsPg": 6,
            "oppPtsPg": 22,
            "tovPg": 8,
            "drebPg": 27
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 98.5,
            "drtg": 109.7,
            "ptsPg": 102,
            "oppPtsPg": 113,
            "tovPg": 17,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 14,
            "ptsPg": 27,
            "oppPtsPg": 14,
            "tovPg": 25,
            "drebPg": 5
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108.6,
            "drtg": 105.6,
            "ptsPg": 103,
            "oppPtsPg": 103.3,
            "tovPg": 12.7,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 18,
            "drtg": 8,
            "ptsPg": 26,
            "oppPtsPg": 4,
            "tovPg": 3,
            "drebPg": 16
          }
        }
      ]
    },
    {
      "matchupPeriodId": 3,
      "label": "Woche 3",
      "throughDate": "2026-11-08",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 11,
          "values": {
            "ortg": 111.7,
            "drtg": 111.1,
            "ptsPg": 118.6,
            "oppPtsPg": 115.5,
            "tovPg": 14.5,
            "drebPg": 29.9
          },
          "rank": {
            "ortg": 16,
            "drtg": 15,
            "ptsPg": 4,
            "oppPtsPg": 20,
            "tovPg": 13,
            "drebPg": 27
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 10,
          "values": {
            "ortg": 115.9,
            "drtg": 106.2,
            "ptsPg": 115,
            "oppPtsPg": 104.3,
            "tovPg": 14.3,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 5,
            "drtg": 5,
            "ptsPg": 14,
            "oppPtsPg": 4,
            "tovPg": 11,
            "drebPg": 22
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 10,
          "values": {
            "ortg": 104.7,
            "drtg": 112.3,
            "ptsPg": 106.7,
            "oppPtsPg": 115.7,
            "tovPg": 17,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 28,
            "drtg": 20,
            "ptsPg": 28,
            "oppPtsPg": 21,
            "tovPg": 27,
            "drebPg": 18
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 10,
          "values": {
            "ortg": 98.1,
            "drtg": 113.5,
            "ptsPg": 96.3,
            "oppPtsPg": 110.2,
            "tovPg": 18.1,
            "drebPg": 31
          },
          "rank": {
            "ortg": 30,
            "drtg": 22,
            "ptsPg": 30,
            "oppPtsPg": 10,
            "tovPg": 29,
            "drebPg": 21
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 9,
          "values": {
            "ortg": 105.2,
            "drtg": 121.3,
            "ptsPg": 112.7,
            "oppPtsPg": 129.3,
            "tovPg": 15.8,
            "drebPg": 30.1
          },
          "rank": {
            "ortg": 27,
            "drtg": 30,
            "ptsPg": 16,
            "oppPtsPg": 30,
            "tovPg": 18,
            "drebPg": 24
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 10,
          "values": {
            "ortg": 113.6,
            "drtg": 110,
            "ptsPg": 117,
            "oppPtsPg": 114.1,
            "tovPg": 13.4,
            "drebPg": 36.1
          },
          "rank": {
            "ortg": 9,
            "drtg": 12,
            "ptsPg": 10,
            "oppPtsPg": 17,
            "tovPg": 4,
            "drebPg": 1
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 112.8,
            "drtg": 107.9,
            "ptsPg": 113.9,
            "oppPtsPg": 109.1,
            "tovPg": 15.4,
            "drebPg": 32
          },
          "rank": {
            "ortg": 12,
            "drtg": 9,
            "ptsPg": 15,
            "oppPtsPg": 9,
            "tovPg": 17,
            "drebPg": 15
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 8,
          "values": {
            "ortg": 116.2,
            "drtg": 112.1,
            "ptsPg": 115.3,
            "oppPtsPg": 113.1,
            "tovPg": 13.6,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 4,
            "drtg": 19,
            "ptsPg": 13,
            "oppPtsPg": 14,
            "tovPg": 6,
            "drebPg": 14
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 9,
          "values": {
            "ortg": 112.5,
            "drtg": 103.3,
            "ptsPg": 111.7,
            "oppPtsPg": 103.9,
            "tovPg": 14.2,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 14,
            "drtg": 1,
            "ptsPg": 20,
            "oppPtsPg": 1,
            "tovPg": 10,
            "drebPg": 9
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 10,
          "values": {
            "ortg": 116.9,
            "drtg": 110.4,
            "ptsPg": 118.6,
            "oppPtsPg": 113.6,
            "tovPg": 16.3,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 3,
            "drtg": 14,
            "ptsPg": 5,
            "oppPtsPg": 15,
            "tovPg": 23,
            "drebPg": 19
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 117.1,
            "drtg": 107.2,
            "ptsPg": 116,
            "oppPtsPg": 107,
            "tovPg": 14.6,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 2,
            "drtg": 8,
            "ptsPg": 11,
            "oppPtsPg": 5,
            "tovPg": 14,
            "drebPg": 20
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 10,
          "values": {
            "ortg": 108.2,
            "drtg": 111.7,
            "ptsPg": 110.3,
            "oppPtsPg": 114.2,
            "tovPg": 14.4,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 22,
            "drtg": 18,
            "ptsPg": 22,
            "oppPtsPg": 18,
            "tovPg": 12,
            "drebPg": 11
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 9,
          "values": {
            "ortg": 108.9,
            "drtg": 114.3,
            "ptsPg": 112.4,
            "oppPtsPg": 116.4,
            "tovPg": 18.4,
            "drebPg": 30.1
          },
          "rank": {
            "ortg": 20,
            "drtg": 24,
            "ptsPg": 17,
            "oppPtsPg": 23,
            "tovPg": 30,
            "drebPg": 25
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 11,
          "values": {
            "ortg": 120.4,
            "drtg": 111.6,
            "ptsPg": 121.9,
            "oppPtsPg": 114.5,
            "tovPg": 16.1,
            "drebPg": 29.4
          },
          "rank": {
            "ortg": 1,
            "drtg": 16,
            "ptsPg": 1,
            "oppPtsPg": 19,
            "tovPg": 21,
            "drebPg": 28
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 9,
          "values": {
            "ortg": 113.4,
            "drtg": 108.3,
            "ptsPg": 117.9,
            "oppPtsPg": 111.8,
            "tovPg": 15.8,
            "drebPg": 35.9
          },
          "rank": {
            "ortg": 10,
            "drtg": 10,
            "ptsPg": 9,
            "oppPtsPg": 11,
            "tovPg": 19,
            "drebPg": 2
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 10,
          "values": {
            "ortg": 109.6,
            "drtg": 115.4,
            "ptsPg": 115.8,
            "oppPtsPg": 121.1,
            "tovPg": 15,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 19,
            "drtg": 26,
            "ptsPg": 12,
            "oppPtsPg": 27,
            "tovPg": 15,
            "drebPg": 17
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 10,
          "values": {
            "ortg": 106.5,
            "drtg": 118.2,
            "ptsPg": 108.4,
            "oppPtsPg": 121.6,
            "tovPg": 16.1,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 24,
            "drtg": 28,
            "ptsPg": 25,
            "oppPtsPg": 28,
            "tovPg": 22,
            "drebPg": 12
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 11,
          "values": {
            "ortg": 114.6,
            "drtg": 104.2,
            "ptsPg": 118.1,
            "oppPtsPg": 107,
            "tovPg": 15.2,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 3,
            "ptsPg": 8,
            "oppPtsPg": 6,
            "tovPg": 16,
            "drebPg": 5
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 112.8,
            "drtg": 113.9,
            "ptsPg": 120.5,
            "oppPtsPg": 120.8,
            "tovPg": 16.3,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 13,
            "drtg": 23,
            "ptsPg": 2,
            "oppPtsPg": 26,
            "tovPg": 24,
            "drebPg": 13
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 9,
          "values": {
            "ortg": 111.2,
            "drtg": 106.3,
            "ptsPg": 109.9,
            "oppPtsPg": 104.2,
            "tovPg": 13.6,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 17,
            "drtg": 7,
            "ptsPg": 23,
            "oppPtsPg": 2,
            "tovPg": 7,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 111,
            "drtg": 103.3,
            "ptsPg": 112.2,
            "oppPtsPg": 104.2,
            "tovPg": 11.9,
            "drebPg": 35.9
          },
          "rank": {
            "ortg": 18,
            "drtg": 2,
            "ptsPg": 19,
            "oppPtsPg": 3,
            "tovPg": 1,
            "drebPg": 3
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 9,
          "values": {
            "ortg": 105.6,
            "drtg": 114.5,
            "ptsPg": 107,
            "oppPtsPg": 116.2,
            "tovPg": 17.4,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 26,
            "drtg": 25,
            "ptsPg": 27,
            "oppPtsPg": 22,
            "tovPg": 28,
            "drebPg": 23
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 11,
          "values": {
            "ortg": 108.6,
            "drtg": 106,
            "ptsPg": 111,
            "oppPtsPg": 107.9,
            "tovPg": 12.3,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 21,
            "drtg": 4,
            "ptsPg": 21,
            "oppPtsPg": 7,
            "tovPg": 2,
            "drebPg": 7
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 8,
          "values": {
            "ortg": 112.2,
            "drtg": 116.3,
            "ptsPg": 112.4,
            "oppPtsPg": 118.6,
            "tovPg": 14.1,
            "drebPg": 28.1
          },
          "rank": {
            "ortg": 15,
            "drtg": 27,
            "ptsPg": 18,
            "oppPtsPg": 25,
            "tovPg": 9,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 9,
          "values": {
            "ortg": 115.7,
            "drtg": 111.6,
            "ptsPg": 119.3,
            "oppPtsPg": 113.8,
            "tovPg": 16.3,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 6,
            "drtg": 17,
            "ptsPg": 3,
            "oppPtsPg": 16,
            "tovPg": 25,
            "drebPg": 8
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 10,
          "values": {
            "ortg": 106.3,
            "drtg": 119.6,
            "ptsPg": 109.1,
            "oppPtsPg": 122.4,
            "tovPg": 15.8,
            "drebPg": 30.1
          },
          "rank": {
            "ortg": 25,
            "drtg": 29,
            "ptsPg": 24,
            "oppPtsPg": 29,
            "tovPg": 20,
            "drebPg": 26
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 114.7,
            "drtg": 106.2,
            "ptsPg": 118.4,
            "oppPtsPg": 108.1,
            "tovPg": 12.8,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 6,
            "ptsPg": 6,
            "oppPtsPg": 8,
            "tovPg": 3,
            "drebPg": 4
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 9,
          "values": {
            "ortg": 112.9,
            "drtg": 109.4,
            "ptsPg": 118.2,
            "oppPtsPg": 112.8,
            "tovPg": 14,
            "drebPg": 27.4
          },
          "rank": {
            "ortg": 11,
            "drtg": 11,
            "ptsPg": 7,
            "oppPtsPg": 13,
            "tovPg": 8,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 10,
          "values": {
            "ortg": 102.9,
            "drtg": 113,
            "ptsPg": 106.2,
            "oppPtsPg": 117.9,
            "tovPg": 16.9,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 29,
            "drtg": 21,
            "ptsPg": 29,
            "oppPtsPg": 24,
            "tovPg": 26,
            "drebPg": 10
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 10,
          "values": {
            "ortg": 107.8,
            "drtg": 110.3,
            "ptsPg": 107.8,
            "oppPtsPg": 112.5,
            "tovPg": 13.5,
            "drebPg": 32
          },
          "rank": {
            "ortg": 23,
            "drtg": 13,
            "ptsPg": 26,
            "oppPtsPg": 12,
            "tovPg": 5,
            "drebPg": 16
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.1,
            "drtg": 111.1,
            "ptsPg": 122.8,
            "oppPtsPg": 115.5,
            "tovPg": 14.8,
            "drebPg": 31
          },
          "rank": {
            "ortg": 14,
            "drtg": 15,
            "ptsPg": 3,
            "oppPtsPg": 20,
            "tovPg": 17,
            "drebPg": 15
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.2,
            "drtg": 104.7,
            "ptsPg": 109.5,
            "oppPtsPg": 97,
            "tovPg": 13.8,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 6,
            "ptsPg": 21,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 13
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.3,
            "drtg": 113.7,
            "ptsPg": 104.5,
            "oppPtsPg": 115.3,
            "tovPg": 15.5,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 23,
            "drtg": 18,
            "ptsPg": 25,
            "oppPtsPg": 18,
            "tovPg": 21,
            "drebPg": 24
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 93.6,
            "drtg": 122.7,
            "ptsPg": 91.7,
            "oppPtsPg": 119,
            "tovPg": 19,
            "drebPg": 26.7
          },
          "rank": {
            "ortg": 30,
            "drtg": 29,
            "ptsPg": 30,
            "oppPtsPg": 24,
            "tovPg": 30,
            "drebPg": 29
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.6,
            "drtg": 128.4,
            "ptsPg": 111,
            "oppPtsPg": 129.3,
            "tovPg": 12.3,
            "drebPg": 27
          },
          "rank": {
            "ortg": 21,
            "drtg": 30,
            "ptsPg": 19,
            "oppPtsPg": 30,
            "tovPg": 5,
            "drebPg": 28
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.3,
            "drtg": 110.6,
            "ptsPg": 111,
            "oppPtsPg": 111.3,
            "tovPg": 11.3,
            "drebPg": 35.5
          },
          "rank": {
            "ortg": 16,
            "drtg": 14,
            "ptsPg": 20,
            "oppPtsPg": 12,
            "tovPg": 3,
            "drebPg": 5
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.8,
            "drtg": 106.3,
            "ptsPg": 113.3,
            "oppPtsPg": 105,
            "tovPg": 14.8,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 17,
            "drtg": 8,
            "ptsPg": 15,
            "oppPtsPg": 6,
            "tovPg": 18,
            "drebPg": 14
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120.9,
            "drtg": 111.9,
            "ptsPg": 117.3,
            "oppPtsPg": 109.7,
            "tovPg": 10,
            "drebPg": 33
          },
          "rank": {
            "ortg": 3,
            "drtg": 16,
            "ptsPg": 10,
            "oppPtsPg": 10,
            "tovPg": 2,
            "drebPg": 10
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.5,
            "drtg": 107.6,
            "ptsPg": 115.3,
            "oppPtsPg": 108,
            "tovPg": 12.7,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 6,
            "drtg": 9,
            "ptsPg": 12,
            "oppPtsPg": 8,
            "tovPg": 8,
            "drebPg": 17
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.1,
            "drtg": 102.9,
            "ptsPg": 120.7,
            "oppPtsPg": 110.7,
            "tovPg": 16.3,
            "drebPg": 36
          },
          "rank": {
            "ortg": 9,
            "drtg": 3,
            "ptsPg": 6,
            "oppPtsPg": 11,
            "tovPg": 25,
            "drebPg": 3
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108.9,
            "drtg": 108.7,
            "ptsPg": 105,
            "oppPtsPg": 104,
            "tovPg": 15,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 20,
            "drtg": 10,
            "ptsPg": 24,
            "oppPtsPg": 4,
            "tovPg": 19,
            "drebPg": 27
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 102.7,
            "drtg": 105.7,
            "ptsPg": 104.3,
            "oppPtsPg": 108.3,
            "tovPg": 14.3,
            "drebPg": 36
          },
          "rank": {
            "ortg": 28,
            "drtg": 7,
            "ptsPg": 26,
            "oppPtsPg": 9,
            "tovPg": 14,
            "drebPg": 4
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.9,
            "drtg": 114.8,
            "ptsPg": 124.3,
            "oppPtsPg": 121.7,
            "tovPg": 14.3,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 4,
            "drtg": 19,
            "ptsPg": 2,
            "oppPtsPg": 27,
            "tovPg": 15,
            "drebPg": 18
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 123.2,
            "drtg": 111.9,
            "ptsPg": 124.8,
            "oppPtsPg": 113.5,
            "tovPg": 13,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 1,
            "drtg": 17,
            "ptsPg": 1,
            "oppPtsPg": 15,
            "tovPg": 9,
            "drebPg": 26
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105,
            "drtg": 117.2,
            "ptsPg": 111.3,
            "oppPtsPg": 123.3,
            "tovPg": 17.7,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 24,
            "drtg": 25,
            "ptsPg": 18,
            "oppPtsPg": 28,
            "tovPg": 27,
            "drebPg": 8
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.4,
            "drtg": 115.2,
            "ptsPg": 112,
            "oppPtsPg": 120.5,
            "tovPg": 15.8,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 22,
            "drtg": 21,
            "ptsPg": 17,
            "oppPtsPg": 26,
            "tovPg": 22,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 104.7,
            "drtg": 117.3,
            "ptsPg": 101.5,
            "oppPtsPg": 114.8,
            "tovPg": 16,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 26,
            "drtg": 26,
            "ptsPg": 29,
            "oppPtsPg": 17,
            "tovPg": 24,
            "drebPg": 23
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.9,
            "drtg": 104.1,
            "ptsPg": 114.8,
            "oppPtsPg": 104,
            "tovPg": 15.3,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 10,
            "drtg": 5,
            "ptsPg": 14,
            "oppPtsPg": 5,
            "tovPg": 20,
            "drebPg": 9
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.7,
            "drtg": 120.1,
            "ptsPg": 121.8,
            "oppPtsPg": 125.3,
            "tovPg": 13.5,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 28,
            "ptsPg": 4,
            "oppPtsPg": 29,
            "tovPg": 11,
            "drebPg": 19
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.1,
            "drtg": 102.6,
            "ptsPg": 115.7,
            "oppPtsPg": 97.3,
            "tovPg": 11.7,
            "drebPg": 35
          },
          "rank": {
            "ortg": 2,
            "drtg": 2,
            "ptsPg": 11,
            "oppPtsPg": 2,
            "tovPg": 4,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 117.4,
            "drtg": 98.2,
            "ptsPg": 120.8,
            "oppPtsPg": 100,
            "tovPg": 9.8,
            "drebPg": 40.5
          },
          "rank": {
            "ortg": 7,
            "drtg": 1,
            "ptsPg": 5,
            "oppPtsPg": 3,
            "tovPg": 1,
            "drebPg": 1
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 102.9,
            "drtg": 115.2,
            "ptsPg": 105.7,
            "oppPtsPg": 115.3,
            "tovPg": 18.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 27,
            "drtg": 22,
            "ptsPg": 23,
            "oppPtsPg": 19,
            "tovPg": 29,
            "drebPg": 21
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 113,
            "drtg": 110.4,
            "ptsPg": 115,
            "oppPtsPg": 113.3,
            "tovPg": 12.5,
            "drebPg": 34.8
          },
          "rank": {
            "ortg": 15,
            "drtg": 13,
            "ptsPg": 13,
            "oppPtsPg": 14,
            "tovPg": 7,
            "drebPg": 7
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.5,
            "drtg": 110.2,
            "ptsPg": 112.8,
            "oppPtsPg": 112.8,
            "tovPg": 14,
            "drebPg": 28.8
          },
          "rank": {
            "ortg": 18,
            "drtg": 11,
            "ptsPg": 16,
            "oppPtsPg": 13,
            "tovPg": 13,
            "drebPg": 25
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.9,
            "drtg": 117.4,
            "ptsPg": 117.8,
            "oppPtsPg": 119.5,
            "tovPg": 18.5,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 27,
            "ptsPg": 9,
            "oppPtsPg": 25,
            "tovPg": 28,
            "drebPg": 20
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 110.3,
            "drtg": 116,
            "ptsPg": 108.8,
            "oppPtsPg": 113.5,
            "tovPg": 15.8,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 19,
            "drtg": 23,
            "ptsPg": 22,
            "oppPtsPg": 16,
            "tovPg": 23,
            "drebPg": 12
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 117.6,
            "drtg": 104,
            "ptsPg": 120,
            "oppPtsPg": 105,
            "tovPg": 12.3,
            "drebPg": 38.3
          },
          "rank": {
            "ortg": 5,
            "drtg": 4,
            "ptsPg": 7,
            "oppPtsPg": 7,
            "tovPg": 6,
            "drebPg": 2
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.4,
            "drtg": 116.2,
            "ptsPg": 118.3,
            "oppPtsPg": 117.7,
            "tovPg": 14.7,
            "drebPg": 24.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 24,
            "ptsPg": 8,
            "oppPtsPg": 23,
            "tovPg": 16,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 99.4,
            "drtg": 110.2,
            "ptsPg": 102.5,
            "oppPtsPg": 116.5,
            "tovPg": 16.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 12,
            "ptsPg": 28,
            "oppPtsPg": 21,
            "tovPg": 26,
            "drebPg": 11
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 105,
            "drtg": 114.9,
            "ptsPg": 103.8,
            "oppPtsPg": 116.8,
            "tovPg": 13.3,
            "drebPg": 30
          },
          "rank": {
            "ortg": 25,
            "drtg": 20,
            "ptsPg": 27,
            "oppPtsPg": 22,
            "tovPg": 10,
            "drebPg": 22
          }
        }
      ]
    },
    {
      "matchupPeriodId": 4,
      "label": "Woche 4",
      "throughDate": "2026-11-15",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 14,
          "values": {
            "ortg": 110,
            "drtg": 110.8,
            "ptsPg": 117.8,
            "oppPtsPg": 116.1,
            "tovPg": 15.1,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 21,
            "drtg": 12,
            "ptsPg": 8,
            "oppPtsPg": 20,
            "tovPg": 16,
            "drebPg": 23
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 13,
          "values": {
            "ortg": 117.4,
            "drtg": 104.8,
            "ptsPg": 115.5,
            "oppPtsPg": 102.4,
            "tovPg": 13.9,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 4,
            "drtg": 2,
            "ptsPg": 13,
            "oppPtsPg": 1,
            "tovPg": 13,
            "drebPg": 16
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 12,
          "values": {
            "ortg": 108.7,
            "drtg": 113.6,
            "ptsPg": 110.2,
            "oppPtsPg": 116.4,
            "tovPg": 16.6,
            "drebPg": 31
          },
          "rank": {
            "ortg": 24,
            "drtg": 20,
            "ptsPg": 24,
            "oppPtsPg": 21,
            "tovPg": 27,
            "drebPg": 22
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 13,
          "values": {
            "ortg": 101,
            "drtg": 113.2,
            "ptsPg": 99.1,
            "oppPtsPg": 109.8,
            "tovPg": 18,
            "drebPg": 31.4
          },
          "rank": {
            "ortg": 30,
            "drtg": 19,
            "ptsPg": 30,
            "oppPtsPg": 7,
            "tovPg": 30,
            "drebPg": 21
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 12,
          "values": {
            "ortg": 107.6,
            "drtg": 117.6,
            "ptsPg": 114.6,
            "oppPtsPg": 125.9,
            "tovPg": 16.9,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 25,
            "drtg": 28,
            "ptsPg": 14,
            "oppPtsPg": 30,
            "tovPg": 28,
            "drebPg": 17
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 14,
          "values": {
            "ortg": 115.6,
            "drtg": 113.8,
            "ptsPg": 117.5,
            "oppPtsPg": 115.9,
            "tovPg": 12.9,
            "drebPg": 34.9
          },
          "rank": {
            "ortg": 8,
            "drtg": 21,
            "ptsPg": 9,
            "oppPtsPg": 19,
            "tovPg": 5,
            "drebPg": 2
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 110.9,
            "drtg": 112.8,
            "ptsPg": 112.1,
            "oppPtsPg": 114.6,
            "tovPg": 15.1,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 17,
            "drtg": 17,
            "ptsPg": 20,
            "oppPtsPg": 17,
            "tovPg": 17,
            "drebPg": 24
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 11,
          "values": {
            "ortg": 115.6,
            "drtg": 112.9,
            "ptsPg": 114.6,
            "oppPtsPg": 112.8,
            "tovPg": 12.5,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 9,
            "drtg": 18,
            "ptsPg": 15,
            "oppPtsPg": 13,
            "tovPg": 4,
            "drebPg": 11
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 12,
          "values": {
            "ortg": 114.3,
            "drtg": 107.4,
            "ptsPg": 115.7,
            "oppPtsPg": 110.3,
            "tovPg": 13.6,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 10,
            "drtg": 6,
            "ptsPg": 12,
            "oppPtsPg": 8,
            "tovPg": 9,
            "drebPg": 9
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 13,
          "values": {
            "ortg": 115.7,
            "drtg": 110.6,
            "ptsPg": 116.7,
            "oppPtsPg": 112.4,
            "tovPg": 15.4,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 7,
            "drtg": 11,
            "ptsPg": 10,
            "oppPtsPg": 12,
            "tovPg": 19,
            "drebPg": 14
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 120.3,
            "drtg": 108.8,
            "ptsPg": 118.4,
            "oppPtsPg": 108.2,
            "tovPg": 13.5,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 2,
            "drtg": 7,
            "ptsPg": 6,
            "oppPtsPg": 6,
            "tovPg": 8,
            "drebPg": 19
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 14,
          "values": {
            "ortg": 110.1,
            "drtg": 112.2,
            "ptsPg": 112.1,
            "oppPtsPg": 114.5,
            "tovPg": 13.8,
            "drebPg": 32
          },
          "rank": {
            "ortg": 19,
            "drtg": 16,
            "ptsPg": 21,
            "oppPtsPg": 16,
            "tovPg": 10,
            "drebPg": 13
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 12,
          "values": {
            "ortg": 109.9,
            "drtg": 114,
            "ptsPg": 112.3,
            "oppPtsPg": 116.5,
            "tovPg": 17.2,
            "drebPg": 30
          },
          "rank": {
            "ortg": 22,
            "drtg": 22,
            "ptsPg": 19,
            "oppPtsPg": 22,
            "tovPg": 29,
            "drebPg": 26
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 14,
          "values": {
            "ortg": 120.7,
            "drtg": 111.8,
            "ptsPg": 122.8,
            "oppPtsPg": 114.9,
            "tovPg": 16,
            "drebPg": 29.4
          },
          "rank": {
            "ortg": 1,
            "drtg": 14,
            "ptsPg": 1,
            "oppPtsPg": 18,
            "tovPg": 23,
            "drebPg": 28
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 13,
          "values": {
            "ortg": 117.5,
            "drtg": 109.4,
            "ptsPg": 120.6,
            "oppPtsPg": 111.7,
            "tovPg": 14.9,
            "drebPg": 34.8
          },
          "rank": {
            "ortg": 3,
            "drtg": 9,
            "ptsPg": 2,
            "oppPtsPg": 10,
            "tovPg": 15,
            "drebPg": 3
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 13,
          "values": {
            "ortg": 112.6,
            "drtg": 115.2,
            "ptsPg": 118.7,
            "oppPtsPg": 119.8,
            "tovPg": 13.8,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 12,
            "drtg": 25,
            "ptsPg": 5,
            "oppPtsPg": 27,
            "tovPg": 11,
            "drebPg": 12
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 14,
          "values": {
            "ortg": 105.4,
            "drtg": 117.4,
            "ptsPg": 106.1,
            "oppPtsPg": 119.7,
            "tovPg": 16.1,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 27,
            "ptsPg": 29,
            "oppPtsPg": 26,
            "tovPg": 24,
            "drebPg": 18
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 13,
          "values": {
            "ortg": 114.3,
            "drtg": 103.7,
            "ptsPg": 118.3,
            "oppPtsPg": 106.8,
            "tovPg": 15.2,
            "drebPg": 34.6
          },
          "rank": {
            "ortg": 11,
            "drtg": 1,
            "ptsPg": 7,
            "oppPtsPg": 4,
            "tovPg": 18,
            "drebPg": 4
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 110.1,
            "drtg": 118.8,
            "ptsPg": 115.9,
            "oppPtsPg": 124.9,
            "tovPg": 15.5,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 20,
            "drtg": 29,
            "ptsPg": 11,
            "oppPtsPg": 29,
            "tovPg": 20,
            "drebPg": 25
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 13,
          "values": {
            "ortg": 112,
            "drtg": 106.5,
            "ptsPg": 109.9,
            "oppPtsPg": 104,
            "tovPg": 13.2,
            "drebPg": 34.2
          },
          "rank": {
            "ortg": 14,
            "drtg": 5,
            "ptsPg": 25,
            "oppPtsPg": 2,
            "tovPg": 6,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 111.2,
            "drtg": 106.3,
            "ptsPg": 112.1,
            "oppPtsPg": 107.1,
            "tovPg": 12.1,
            "drebPg": 34.6
          },
          "rank": {
            "ortg": 15,
            "drtg": 4,
            "ptsPg": 22,
            "oppPtsPg": 5,
            "tovPg": 2,
            "drebPg": 5
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 12,
          "values": {
            "ortg": 107.4,
            "drtg": 111.8,
            "ptsPg": 108.3,
            "oppPtsPg": 112.8,
            "tovPg": 16.1,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 26,
            "drtg": 15,
            "ptsPg": 26,
            "oppPtsPg": 14,
            "tovPg": 25,
            "drebPg": 15
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 14,
          "values": {
            "ortg": 111,
            "drtg": 108.9,
            "ptsPg": 112.6,
            "oppPtsPg": 110.4,
            "tovPg": 12.1,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 16,
            "drtg": 8,
            "ptsPg": 18,
            "oppPtsPg": 9,
            "tovPg": 3,
            "drebPg": 7
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 12,
          "values": {
            "ortg": 112.2,
            "drtg": 115.6,
            "ptsPg": 112.7,
            "oppPtsPg": 117.3,
            "tovPg": 13.4,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 26,
            "ptsPg": 17,
            "oppPtsPg": 23,
            "tovPg": 7,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 12,
          "values": {
            "ortg": 116.8,
            "drtg": 110.5,
            "ptsPg": 119.6,
            "oppPtsPg": 111.8,
            "tovPg": 15.8,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 6,
            "drtg": 10,
            "ptsPg": 3,
            "oppPtsPg": 11,
            "tovPg": 21,
            "drebPg": 8
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 13,
          "values": {
            "ortg": 105.5,
            "drtg": 119.2,
            "ptsPg": 107.8,
            "oppPtsPg": 121.2,
            "tovPg": 16.2,
            "drebPg": 29.9
          },
          "rank": {
            "ortg": 27,
            "drtg": 30,
            "ptsPg": 27,
            "oppPtsPg": 28,
            "tovPg": 26,
            "drebPg": 27
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 116.9,
            "drtg": 105.7,
            "ptsPg": 118.8,
            "oppPtsPg": 105.9,
            "tovPg": 11.6,
            "drebPg": 35.6
          },
          "rank": {
            "ortg": 5,
            "drtg": 3,
            "ptsPg": 4,
            "oppPtsPg": 3,
            "tovPg": 1,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 13,
          "values": {
            "ortg": 110.5,
            "drtg": 111.7,
            "ptsPg": 113.8,
            "oppPtsPg": 112.8,
            "tovPg": 13.8,
            "drebPg": 27.9
          },
          "rank": {
            "ortg": 18,
            "drtg": 13,
            "ptsPg": 16,
            "oppPtsPg": 15,
            "tovPg": 12,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 14,
          "values": {
            "ortg": 105.3,
            "drtg": 114.3,
            "ptsPg": 107.1,
            "oppPtsPg": 118,
            "tovPg": 15.9,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 23,
            "ptsPg": 28,
            "oppPtsPg": 24,
            "tovPg": 22,
            "drebPg": 10
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 14,
          "values": {
            "ortg": 108.8,
            "drtg": 115.1,
            "ptsPg": 110.6,
            "oppPtsPg": 118,
            "tovPg": 13.9,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 23,
            "drtg": 24,
            "ptsPg": 23,
            "oppPtsPg": 25,
            "tovPg": 14,
            "drebPg": 20
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.3,
            "drtg": 109.8,
            "ptsPg": 114.7,
            "oppPtsPg": 118.3,
            "tovPg": 17.7,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 27,
            "drtg": 8,
            "ptsPg": 16,
            "oppPtsPg": 22,
            "tovPg": 28,
            "drebPg": 7
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.4,
            "drtg": 100.1,
            "ptsPg": 117.3,
            "oppPtsPg": 96,
            "tovPg": 12.7,
            "drebPg": 35
          },
          "rank": {
            "ortg": 6,
            "drtg": 1,
            "ptsPg": 14,
            "oppPtsPg": 1,
            "tovPg": 13,
            "drebPg": 5
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 129.5,
            "drtg": 120.3,
            "ptsPg": 127.5,
            "oppPtsPg": 120,
            "tovPg": 14.5,
            "drebPg": 27.5
          },
          "rank": {
            "ortg": 1,
            "drtg": 26,
            "ptsPg": 3,
            "oppPtsPg": 25,
            "tovPg": 21,
            "drebPg": 28
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 112,
            "ptsPg": 108.3,
            "oppPtsPg": 108.7,
            "tovPg": 17.7,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 24,
            "drtg": 10,
            "ptsPg": 25,
            "oppPtsPg": 8,
            "tovPg": 29,
            "drebPg": 11
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.9,
            "drtg": 106.4,
            "ptsPg": 120.3,
            "oppPtsPg": 115.7,
            "tovPg": 20.3,
            "drebPg": 36.7
          },
          "rank": {
            "ortg": 13,
            "drtg": 5,
            "ptsPg": 7,
            "oppPtsPg": 17,
            "tovPg": 30,
            "drebPg": 1
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 120.9,
            "drtg": 123.7,
            "ptsPg": 118.8,
            "oppPtsPg": 120.3,
            "tovPg": 11.8,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 27,
            "ptsPg": 11,
            "oppPtsPg": 26,
            "tovPg": 7,
            "drebPg": 16
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.1,
            "drtg": 124.9,
            "ptsPg": 107.5,
            "oppPtsPg": 128.3,
            "tovPg": 14.5,
            "drebPg": 27.5
          },
          "rank": {
            "ortg": 25,
            "drtg": 28,
            "ptsPg": 26,
            "oppPtsPg": 27,
            "tovPg": 22,
            "drebPg": 29
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114,
            "drtg": 115,
            "ptsPg": 113,
            "oppPtsPg": 112,
            "tovPg": 9.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 14,
            "drtg": 19,
            "ptsPg": 18,
            "oppPtsPg": 11,
            "tovPg": 2,
            "drebPg": 14
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 119.4,
            "drtg": 118.8,
            "ptsPg": 127.7,
            "oppPtsPg": 129.3,
            "tovPg": 11.7,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 11,
            "drtg": 24,
            "ptsPg": 2,
            "oppPtsPg": 28,
            "tovPg": 5,
            "drebPg": 20
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 111.6,
            "drtg": 111.3,
            "ptsPg": 110.3,
            "oppPtsPg": 108.3,
            "tovPg": 12.3,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 21,
            "drtg": 9,
            "ptsPg": 22,
            "oppPtsPg": 7,
            "tovPg": 10,
            "drebPg": 8
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 128.2,
            "drtg": 113,
            "ptsPg": 124.3,
            "oppPtsPg": 111.3,
            "tovPg": 10.8,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 2,
            "drtg": 13,
            "ptsPg": 6,
            "oppPtsPg": 9,
            "tovPg": 4,
            "drebPg": 10
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.1,
            "drtg": 113.7,
            "ptsPg": 116.5,
            "oppPtsPg": 115.3,
            "tovPg": 12.3,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 15,
            "ptsPg": 15,
            "oppPtsPg": 16,
            "tovPg": 11,
            "drebPg": 21
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 113,
            "drtg": 113.3,
            "ptsPg": 112,
            "oppPtsPg": 116.7,
            "tovPg": 13.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 16,
            "drtg": 14,
            "ptsPg": 20,
            "oppPtsPg": 20,
            "tovPg": 16,
            "drebPg": 23
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121.9,
            "drtg": 112.3,
            "ptsPg": 126,
            "oppPtsPg": 116.3,
            "tovPg": 15.7,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 7,
            "drtg": 12,
            "ptsPg": 5,
            "oppPtsPg": 19,
            "tovPg": 25,
            "drebPg": 24
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 127.3,
            "drtg": 112,
            "ptsPg": 126.8,
            "oppPtsPg": 111.5,
            "tovPg": 13,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 3,
            "drtg": 11,
            "ptsPg": 4,
            "oppPtsPg": 10,
            "tovPg": 15,
            "drebPg": 13
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.9,
            "drtg": 114.6,
            "ptsPg": 128.3,
            "oppPtsPg": 115.7,
            "tovPg": 10,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 4,
            "drtg": 18,
            "ptsPg": 1,
            "oppPtsPg": 18,
            "tovPg": 3,
            "drebPg": 9
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 102.7,
            "drtg": 115.2,
            "ptsPg": 100.5,
            "oppPtsPg": 115,
            "tovPg": 16,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 29,
            "drtg": 20,
            "ptsPg": 30,
            "oppPtsPg": 15,
            "tovPg": 26,
            "drebPg": 22
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 112.4,
            "drtg": 100.9,
            "ptsPg": 119.5,
            "oppPtsPg": 105.5,
            "tovPg": 15.5,
            "drebPg": 36.5
          },
          "rank": {
            "ortg": 18,
            "drtg": 2,
            "ptsPg": 10,
            "oppPtsPg": 5,
            "tovPg": 24,
            "drebPg": 3
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 102.9,
            "drtg": 131.6,
            "ptsPg": 104.3,
            "oppPtsPg": 135.3,
            "tovPg": 13.5,
            "drebPg": 25.3
          },
          "rank": {
            "ortg": 28,
            "drtg": 30,
            "ptsPg": 27,
            "oppPtsPg": 30,
            "tovPg": 18,
            "drebPg": 30
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 113.7,
            "drtg": 107,
            "ptsPg": 110,
            "oppPtsPg": 103.5,
            "tovPg": 12.3,
            "drebPg": 35
          },
          "rank": {
            "ortg": 15,
            "drtg": 6,
            "ptsPg": 23,
            "oppPtsPg": 4,
            "tovPg": 12,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.5,
            "drtg": 114,
            "ptsPg": 112,
            "oppPtsPg": 114.3,
            "tovPg": 12.8,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 16,
            "ptsPg": 21,
            "oppPtsPg": 13,
            "tovPg": 14,
            "drebPg": 17
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.9,
            "drtg": 103.6,
            "ptsPg": 112.3,
            "oppPtsPg": 102.3,
            "tovPg": 12,
            "drebPg": 36.7
          },
          "rank": {
            "ortg": 17,
            "drtg": 3,
            "ptsPg": 19,
            "oppPtsPg": 3,
            "tovPg": 8,
            "drebPg": 2
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120.2,
            "drtg": 119.3,
            "ptsPg": 118.3,
            "oppPtsPg": 119.7,
            "tovPg": 11.7,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 9,
            "drtg": 25,
            "ptsPg": 12,
            "oppPtsPg": 24,
            "tovPg": 6,
            "drebPg": 12
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.1,
            "drtg": 114.2,
            "ptsPg": 113.3,
            "oppPtsPg": 114.8,
            "tovPg": 12,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 19,
            "drtg": 17,
            "ptsPg": 17,
            "oppPtsPg": 14,
            "tovPg": 9,
            "drebPg": 27
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120.1,
            "drtg": 107,
            "ptsPg": 120.3,
            "oppPtsPg": 106,
            "tovPg": 14,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 10,
            "drtg": 7,
            "ptsPg": 8,
            "oppPtsPg": 6,
            "tovPg": 20,
            "drebPg": 15
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 102.4,
            "drtg": 117.8,
            "ptsPg": 103.3,
            "oppPtsPg": 117.3,
            "tovPg": 17.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 22,
            "ptsPg": 29,
            "oppPtsPg": 21,
            "tovPg": 27,
            "drebPg": 25
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 122.6,
            "drtg": 104.5,
            "ptsPg": 119.8,
            "oppPtsPg": 100.5,
            "tovPg": 8.8,
            "drebPg": 36.5
          },
          "rank": {
            "ortg": 5,
            "drtg": 4,
            "ptsPg": 9,
            "oppPtsPg": 2,
            "tovPg": 1,
            "drebPg": 4
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 104.7,
            "drtg": 117.1,
            "ptsPg": 103.8,
            "oppPtsPg": 112.8,
            "tovPg": 13.5,
            "drebPg": 29
          },
          "rank": {
            "ortg": 26,
            "drtg": 21,
            "ptsPg": 28,
            "oppPtsPg": 12,
            "tovPg": 19,
            "drebPg": 26
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.8,
            "drtg": 117.8,
            "ptsPg": 109.3,
            "oppPtsPg": 118.3,
            "tovPg": 13.3,
            "drebPg": 31
          },
          "rank": {
            "ortg": 20,
            "drtg": 23,
            "ptsPg": 24,
            "oppPtsPg": 23,
            "tovPg": 17,
            "drebPg": 18
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.2,
            "drtg": 126.9,
            "ptsPg": 117.8,
            "oppPtsPg": 131.8,
            "tovPg": 14.8,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 23,
            "drtg": 29,
            "ptsPg": 13,
            "oppPtsPg": 29,
            "tovPg": 23,
            "drebPg": 19
          }
        }
      ]
    },
    {
      "matchupPeriodId": 5,
      "label": "Woche 5",
      "throughDate": "2026-11-22",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 17,
          "values": {
            "ortg": 110.4,
            "drtg": 109,
            "ptsPg": 116.7,
            "oppPtsPg": 113.6,
            "tovPg": 14.8,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 19,
            "drtg": 8,
            "ptsPg": 8,
            "oppPtsPg": 16,
            "tovPg": 15,
            "drebPg": 14
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 17,
          "values": {
            "ortg": 113.3,
            "drtg": 105.1,
            "ptsPg": 111.2,
            "oppPtsPg": 102.1,
            "tovPg": 13.6,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 12,
            "drtg": 2,
            "ptsPg": 20,
            "oppPtsPg": 1,
            "tovPg": 11,
            "drebPg": 19
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 15,
          "values": {
            "ortg": 109.3,
            "drtg": 116.7,
            "ptsPg": 110.9,
            "oppPtsPg": 118.8,
            "tovPg": 16.5,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 26,
            "drtg": 26,
            "ptsPg": 23,
            "oppPtsPg": 25,
            "tovPg": 28,
            "drebPg": 26
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 15,
          "values": {
            "ortg": 101.6,
            "drtg": 113.2,
            "ptsPg": 99.9,
            "oppPtsPg": 110.5,
            "tovPg": 17.9,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 30,
            "drtg": 19,
            "ptsPg": 30,
            "oppPtsPg": 8,
            "tovPg": 30,
            "drebPg": 13
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 16,
          "values": {
            "ortg": 109.8,
            "drtg": 116.7,
            "ptsPg": 116.6,
            "oppPtsPg": 124.6,
            "tovPg": 16.4,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 20,
            "drtg": 27,
            "ptsPg": 9,
            "oppPtsPg": 30,
            "tovPg": 26,
            "drebPg": 20
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 17,
          "values": {
            "ortg": 116.1,
            "drtg": 114,
            "ptsPg": 118.8,
            "oppPtsPg": 116.5,
            "tovPg": 13.2,
            "drebPg": 34.4
          },
          "rank": {
            "ortg": 5,
            "drtg": 22,
            "ptsPg": 4,
            "oppPtsPg": 23,
            "tovPg": 7,
            "drebPg": 3
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 111.8,
            "drtg": 111.3,
            "ptsPg": 112.4,
            "oppPtsPg": 112.5,
            "tovPg": 14.8,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 15,
            "drtg": 10,
            "ptsPg": 17,
            "oppPtsPg": 13,
            "tovPg": 16,
            "drebPg": 23
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 15,
          "values": {
            "ortg": 116.6,
            "drtg": 114.3,
            "ptsPg": 117,
            "oppPtsPg": 115.2,
            "tovPg": 12.9,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 4,
            "drtg": 23,
            "ptsPg": 7,
            "oppPtsPg": 19,
            "tovPg": 5,
            "drebPg": 17
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 16,
          "values": {
            "ortg": 114,
            "drtg": 108.1,
            "ptsPg": 113.4,
            "oppPtsPg": 108.6,
            "tovPg": 13.4,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 10,
            "drtg": 5,
            "ptsPg": 15,
            "oppPtsPg": 5,
            "tovPg": 9,
            "drebPg": 18
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 17,
          "values": {
            "ortg": 111.5,
            "drtg": 111.8,
            "ptsPg": 111.2,
            "oppPtsPg": 112.1,
            "tovPg": 16,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 16,
            "drtg": 14,
            "ptsPg": 21,
            "oppPtsPg": 12,
            "tovPg": 24,
            "drebPg": 24
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 119.7,
            "drtg": 111.4,
            "ptsPg": 118.2,
            "oppPtsPg": 110.6,
            "tovPg": 13.7,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 1,
            "drtg": 12,
            "ptsPg": 5,
            "oppPtsPg": 9,
            "tovPg": 12,
            "drebPg": 15
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 17,
          "values": {
            "ortg": 109.7,
            "drtg": 112.6,
            "ptsPg": 111.6,
            "oppPtsPg": 115.5,
            "tovPg": 13.5,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 24,
            "drtg": 16,
            "ptsPg": 18,
            "oppPtsPg": 21,
            "tovPg": 10,
            "drebPg": 10
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 15,
          "values": {
            "ortg": 109.8,
            "drtg": 115.3,
            "ptsPg": 111.1,
            "oppPtsPg": 117.6,
            "tovPg": 16.9,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 21,
            "drtg": 25,
            "ptsPg": 22,
            "oppPtsPg": 24,
            "tovPg": 29,
            "drebPg": 27
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 17,
          "values": {
            "ortg": 118.1,
            "drtg": 111.3,
            "ptsPg": 120,
            "oppPtsPg": 113.8,
            "tovPg": 15.8,
            "drebPg": 29.2
          },
          "rank": {
            "ortg": 2,
            "drtg": 11,
            "ptsPg": 3,
            "oppPtsPg": 17,
            "tovPg": 22,
            "drebPg": 29
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 118,
            "drtg": 110.5,
            "ptsPg": 120.5,
            "oppPtsPg": 111.5,
            "tovPg": 15.1,
            "drebPg": 33.2
          },
          "rank": {
            "ortg": 3,
            "drtg": 9,
            "ptsPg": 2,
            "oppPtsPg": 11,
            "tovPg": 18,
            "drebPg": 7
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 16,
          "values": {
            "ortg": 115.2,
            "drtg": 115.2,
            "ptsPg": 120.7,
            "oppPtsPg": 119.4,
            "tovPg": 14,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 7,
            "drtg": 24,
            "ptsPg": 1,
            "oppPtsPg": 27,
            "tovPg": 14,
            "drebPg": 12
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 17,
          "values": {
            "ortg": 107.8,
            "drtg": 118.9,
            "ptsPg": 109.4,
            "oppPtsPg": 121.7,
            "tovPg": 15.6,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 27,
            "drtg": 30,
            "ptsPg": 25,
            "oppPtsPg": 28,
            "tovPg": 20,
            "drebPg": 21
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 111.9,
            "drtg": 102.4,
            "ptsPg": 114.9,
            "oppPtsPg": 105.2,
            "tovPg": 15.8,
            "drebPg": 34.9
          },
          "rank": {
            "ortg": 13,
            "drtg": 1,
            "ptsPg": 12,
            "oppPtsPg": 3,
            "tovPg": 23,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 18,
          "values": {
            "ortg": 109.8,
            "drtg": 118.3,
            "ptsPg": 114.3,
            "oppPtsPg": 122.5,
            "tovPg": 14.9,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 22,
            "drtg": 29,
            "ptsPg": 13,
            "oppPtsPg": 29,
            "tovPg": 17,
            "drebPg": 22
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 17,
          "values": {
            "ortg": 111.9,
            "drtg": 106.6,
            "ptsPg": 108.9,
            "oppPtsPg": 103.2,
            "tovPg": 13.2,
            "drebPg": 34
          },
          "rank": {
            "ortg": 14,
            "drtg": 4,
            "ptsPg": 26,
            "oppPtsPg": 2,
            "tovPg": 8,
            "drebPg": 5
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 111.5,
            "drtg": 108.3,
            "ptsPg": 113,
            "oppPtsPg": 109.4,
            "tovPg": 12.1,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 17,
            "drtg": 6,
            "ptsPg": 16,
            "oppPtsPg": 6,
            "tovPg": 2,
            "drebPg": 4
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 16,
          "values": {
            "ortg": 109.6,
            "drtg": 112.9,
            "ptsPg": 108.8,
            "oppPtsPg": 112.9,
            "tovPg": 15.1,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 25,
            "drtg": 17,
            "ptsPg": 27,
            "oppPtsPg": 15,
            "tovPg": 19,
            "drebPg": 16
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 17,
          "values": {
            "ortg": 114.3,
            "drtg": 111.4,
            "ptsPg": 115.5,
            "oppPtsPg": 112.6,
            "tovPg": 11.6,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 13,
            "ptsPg": 11,
            "oppPtsPg": 14,
            "tovPg": 1,
            "drebPg": 9
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 15,
          "values": {
            "ortg": 114.3,
            "drtg": 113.7,
            "ptsPg": 113.9,
            "oppPtsPg": 114.7,
            "tovPg": 13,
            "drebPg": 29.4
          },
          "rank": {
            "ortg": 9,
            "drtg": 20,
            "ptsPg": 14,
            "oppPtsPg": 18,
            "tovPg": 6,
            "drebPg": 28
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 16,
          "values": {
            "ortg": 113.9,
            "drtg": 108.9,
            "ptsPg": 116.1,
            "oppPtsPg": 110.3,
            "tovPg": 15.7,
            "drebPg": 33.2
          },
          "rank": {
            "ortg": 11,
            "drtg": 7,
            "ptsPg": 10,
            "oppPtsPg": 7,
            "tovPg": 21,
            "drebPg": 8
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 16,
          "values": {
            "ortg": 105.5,
            "drtg": 118,
            "ptsPg": 106.8,
            "oppPtsPg": 119.1,
            "tovPg": 16.2,
            "drebPg": 30.4
          },
          "rank": {
            "ortg": 29,
            "drtg": 28,
            "ptsPg": 29,
            "oppPtsPg": 26,
            "tovPg": 25,
            "drebPg": 25
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 17,
          "values": {
            "ortg": 115.7,
            "drtg": 105.5,
            "ptsPg": 117.3,
            "oppPtsPg": 105.4,
            "tovPg": 12.2,
            "drebPg": 35.1
          },
          "rank": {
            "ortg": 6,
            "drtg": 3,
            "ptsPg": 6,
            "oppPtsPg": 4,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 16,
          "values": {
            "ortg": 111.3,
            "drtg": 112.5,
            "ptsPg": 111.6,
            "oppPtsPg": 111.4,
            "tovPg": 12.8,
            "drebPg": 27.6
          },
          "rank": {
            "ortg": 18,
            "drtg": 15,
            "ptsPg": 19,
            "oppPtsPg": 10,
            "tovPg": 4,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 18,
          "values": {
            "ortg": 107.3,
            "drtg": 113.1,
            "ptsPg": 108.6,
            "oppPtsPg": 115.7,
            "tovPg": 16.4,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 28,
            "drtg": 18,
            "ptsPg": 28,
            "oppPtsPg": 22,
            "tovPg": 27,
            "drebPg": 6
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 18,
          "values": {
            "ortg": 109.8,
            "drtg": 113.7,
            "ptsPg": 110.3,
            "oppPtsPg": 115.4,
            "tovPg": 13.7,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 23,
            "drtg": 21,
            "ptsPg": 24,
            "oppPtsPg": 20,
            "tovPg": 13,
            "drebPg": 11
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112,
            "drtg": 100.5,
            "ptsPg": 111.7,
            "oppPtsPg": 102,
            "tovPg": 13,
            "drebPg": 35
          },
          "rank": {
            "ortg": 17,
            "drtg": 2,
            "ptsPg": 14,
            "oppPtsPg": 4,
            "tovPg": 9,
            "drebPg": 3
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 99.7,
            "drtg": 106,
            "ptsPg": 97.3,
            "oppPtsPg": 101.3,
            "tovPg": 12.8,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 6,
            "ptsPg": 29,
            "oppPtsPg": 3,
            "tovPg": 7,
            "drebPg": 22
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 111.7,
            "drtg": 129.6,
            "ptsPg": 113.7,
            "oppPtsPg": 128.3,
            "tovPg": 16,
            "drebPg": 25
          },
          "rank": {
            "ortg": 18,
            "drtg": 30,
            "ptsPg": 13,
            "oppPtsPg": 29,
            "tovPg": 24,
            "drebPg": 30
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 105.6,
            "drtg": 113.7,
            "ptsPg": 105.5,
            "oppPtsPg": 114.5,
            "tovPg": 17.5,
            "drebPg": 34
          },
          "rank": {
            "ortg": 25,
            "drtg": 14,
            "ptsPg": 25,
            "oppPtsPg": 19,
            "tovPg": 27,
            "drebPg": 6
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.5,
            "drtg": 114.1,
            "ptsPg": 122.8,
            "oppPtsPg": 120.5,
            "tovPg": 14.8,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 10,
            "drtg": 16,
            "ptsPg": 6,
            "oppPtsPg": 24,
            "tovPg": 20,
            "drebPg": 21
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.4,
            "drtg": 115.1,
            "ptsPg": 125,
            "oppPtsPg": 119.3,
            "tovPg": 14.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 18,
            "ptsPg": 3,
            "oppPtsPg": 21,
            "tovPg": 15,
            "drebPg": 13
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116,
            "drtg": 104,
            "ptsPg": 114,
            "oppPtsPg": 102.7,
            "tovPg": 13,
            "drebPg": 31
          },
          "rank": {
            "ortg": 11,
            "drtg": 3,
            "ptsPg": 11,
            "oppPtsPg": 5,
            "tovPg": 10,
            "drebPg": 17
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 119.1,
            "drtg": 118.1,
            "ptsPg": 123.5,
            "oppPtsPg": 121.8,
            "tovPg": 14.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 5,
            "drtg": 25,
            "ptsPg": 5,
            "oppPtsPg": 26,
            "tovPg": 16,
            "drebPg": 20
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.8,
            "drtg": 110.5,
            "ptsPg": 106.5,
            "oppPtsPg": 103.5,
            "tovPg": 12.8,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 16,
            "drtg": 12,
            "ptsPg": 21,
            "oppPtsPg": 7,
            "tovPg": 8,
            "drebPg": 23
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 97.4,
            "drtg": 115.7,
            "ptsPg": 93.5,
            "oppPtsPg": 111,
            "tovPg": 18,
            "drebPg": 27.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 20,
            "ptsPg": 30,
            "oppPtsPg": 16,
            "tovPg": 29,
            "drebPg": 27
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.2,
            "drtg": 123.4,
            "ptsPg": 117.7,
            "oppPtsPg": 121.7,
            "tovPg": 14.7,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 28,
            "ptsPg": 9,
            "oppPtsPg": 25,
            "tovPg": 17,
            "drebPg": 16
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.9,
            "drtg": 113.9,
            "ptsPg": 109.7,
            "oppPtsPg": 120,
            "tovPg": 12.3,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 23,
            "drtg": 15,
            "ptsPg": 17,
            "oppPtsPg": 22,
            "tovPg": 6,
            "drebPg": 4
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.3,
            "drtg": 120.4,
            "ptsPg": 106.3,
            "oppPtsPg": 122,
            "tovPg": 16,
            "drebPg": 27.3
          },
          "rank": {
            "ortg": 21,
            "drtg": 26,
            "ptsPg": 22,
            "oppPtsPg": 27,
            "tovPg": 25,
            "drebPg": 28
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106,
            "drtg": 109,
            "ptsPg": 107,
            "oppPtsPg": 109,
            "tovPg": 14.7,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 24,
            "drtg": 11,
            "ptsPg": 20,
            "oppPtsPg": 13,
            "tovPg": 18,
            "drebPg": 24
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 119.7,
            "drtg": 114.4,
            "ptsPg": 120.3,
            "oppPtsPg": 110.8,
            "tovPg": 15.5,
            "drebPg": 28
          },
          "rank": {
            "ortg": 4,
            "drtg": 17,
            "ptsPg": 7,
            "oppPtsPg": 15,
            "tovPg": 22,
            "drebPg": 26
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 126.5,
            "drtg": 115.1,
            "ptsPg": 129.3,
            "oppPtsPg": 117.7,
            "tovPg": 14.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 2,
            "drtg": 19,
            "ptsPg": 1,
            "oppPtsPg": 20,
            "tovPg": 19,
            "drebPg": 19
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.6,
            "drtg": 125.7,
            "ptsPg": 124.3,
            "oppPtsPg": 131,
            "tovPg": 13.3,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 6,
            "drtg": 29,
            "ptsPg": 4,
            "oppPtsPg": 30,
            "tovPg": 13,
            "drebPg": 25
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 104.1,
            "drtg": 98.2,
            "ptsPg": 103.8,
            "oppPtsPg": 100,
            "tovPg": 17.8,
            "drebPg": 35.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 1,
            "ptsPg": 26,
            "oppPtsPg": 1,
            "tovPg": 28,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 108.9,
            "drtg": 116.4,
            "ptsPg": 108.8,
            "oppPtsPg": 114,
            "tovPg": 13,
            "drebPg": 33
          },
          "rank": {
            "ortg": 22,
            "drtg": 22,
            "ptsPg": 19,
            "oppPtsPg": 18,
            "tovPg": 11,
            "drebPg": 10
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.5,
            "drtg": 106.8,
            "ptsPg": 105.8,
            "oppPtsPg": 100.8,
            "tovPg": 13.5,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 19,
            "drtg": 8,
            "ptsPg": 23,
            "oppPtsPg": 2,
            "tovPg": 14,
            "drebPg": 8
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 113.1,
            "drtg": 117.6,
            "ptsPg": 117,
            "oppPtsPg": 120,
            "tovPg": 12,
            "drebPg": 33
          },
          "rank": {
            "ortg": 15,
            "drtg": 24,
            "ptsPg": 10,
            "oppPtsPg": 23,
            "tovPg": 4,
            "drebPg": 11
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.6,
            "drtg": 116.3,
            "ptsPg": 110,
            "oppPtsPg": 113.3,
            "tovPg": 12,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 9,
            "drtg": 21,
            "ptsPg": 16,
            "oppPtsPg": 17,
            "tovPg": 5,
            "drebPg": 18
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 129.6,
            "drtg": 123.3,
            "ptsPg": 129.3,
            "oppPtsPg": 122.7,
            "tovPg": 9,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 1,
            "drtg": 27,
            "ptsPg": 2,
            "oppPtsPg": 28,
            "tovPg": 2,
            "drebPg": 12
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.9,
            "drtg": 106.1,
            "ptsPg": 118.7,
            "oppPtsPg": 104.3,
            "tovPg": 11.3,
            "drebPg": 34
          },
          "rank": {
            "ortg": 3,
            "drtg": 7,
            "ptsPg": 8,
            "oppPtsPg": 8,
            "tovPg": 3,
            "drebPg": 7
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 105,
            "drtg": 104.2,
            "ptsPg": 105.8,
            "oppPtsPg": 105.8,
            "tovPg": 15.5,
            "drebPg": 34.5
          },
          "rank": {
            "ortg": 27,
            "drtg": 4,
            "ptsPg": 24,
            "oppPtsPg": 10,
            "tovPg": 23,
            "drebPg": 5
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105.5,
            "drtg": 112.5,
            "ptsPg": 102.7,
            "oppPtsPg": 110,
            "tovPg": 16.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 26,
            "drtg": 13,
            "ptsPg": 27,
            "oppPtsPg": 14,
            "tovPg": 26,
            "drebPg": 14
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.3,
            "drtg": 104.5,
            "ptsPg": 110.3,
            "oppPtsPg": 102.7,
            "tovPg": 15,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 20,
            "drtg": 5,
            "ptsPg": 15,
            "oppPtsPg": 6,
            "tovPg": 21,
            "drebPg": 15
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 115.4,
            "drtg": 116.4,
            "ptsPg": 102,
            "oppPtsPg": 105.3,
            "tovPg": 8,
            "drebPg": 26
          },
          "rank": {
            "ortg": 12,
            "drtg": 23,
            "ptsPg": 28,
            "oppPtsPg": 9,
            "tovPg": 1,
            "drebPg": 29
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.4,
            "drtg": 108.7,
            "ptsPg": 114,
            "oppPtsPg": 107.8,
            "tovPg": 18.3,
            "drebPg": 36.8
          },
          "rank": {
            "ortg": 13,
            "drtg": 10,
            "ptsPg": 12,
            "oppPtsPg": 12,
            "tovPg": 30,
            "drebPg": 1
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 113.2,
            "drtg": 108.6,
            "ptsPg": 109.3,
            "oppPtsPg": 106.3,
            "tovPg": 13,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 9,
            "ptsPg": 18,
            "oppPtsPg": 11,
            "tovPg": 12,
            "drebPg": 9
          }
        }
      ]
    },
    {
      "matchupPeriodId": 6,
      "label": "Woche 6",
      "throughDate": "2026-11-29",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 19,
          "values": {
            "ortg": 110.7,
            "drtg": 108,
            "ptsPg": 115.9,
            "oppPtsPg": 111.8,
            "tovPg": 14.7,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 20,
            "drtg": 6,
            "ptsPg": 8,
            "oppPtsPg": 16,
            "tovPg": 17,
            "drebPg": 16
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 20,
          "values": {
            "ortg": 111.9,
            "drtg": 106,
            "ptsPg": 110.7,
            "oppPtsPg": 103.3,
            "tovPg": 14.1,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 14,
            "drtg": 3,
            "ptsPg": 21,
            "oppPtsPg": 1,
            "tovPg": 14,
            "drebPg": 17
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 19,
          "values": {
            "ortg": 110,
            "drtg": 117.9,
            "ptsPg": 110.6,
            "oppPtsPg": 119,
            "tovPg": 16.5,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 21,
            "drtg": 29,
            "ptsPg": 22,
            "oppPtsPg": 26,
            "tovPg": 29,
            "drebPg": 28
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 18,
          "values": {
            "ortg": 103.9,
            "drtg": 114.7,
            "ptsPg": 101.7,
            "oppPtsPg": 111.1,
            "tovPg": 16.9,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 30,
            "drtg": 22,
            "ptsPg": 30,
            "oppPtsPg": 12,
            "tovPg": 30,
            "drebPg": 24
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 19,
          "values": {
            "ortg": 110.9,
            "drtg": 116.1,
            "ptsPg": 115.9,
            "oppPtsPg": 121.7,
            "tovPg": 15.6,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 19,
            "drtg": 26,
            "ptsPg": 9,
            "oppPtsPg": 30,
            "tovPg": 22,
            "drebPg": 22
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 20,
          "values": {
            "ortg": 115.1,
            "drtg": 115.3,
            "ptsPg": 117.5,
            "oppPtsPg": 117.3,
            "tovPg": 13.5,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 5,
            "drtg": 25,
            "ptsPg": 4,
            "oppPtsPg": 24,
            "tovPg": 12,
            "drebPg": 5
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 19,
          "values": {
            "ortg": 111.9,
            "drtg": 110.7,
            "ptsPg": 112.8,
            "oppPtsPg": 111.7,
            "tovPg": 14.4,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 15,
            "drtg": 12,
            "ptsPg": 16,
            "oppPtsPg": 14,
            "tovPg": 15,
            "drebPg": 23
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 18,
          "values": {
            "ortg": 115.1,
            "drtg": 114.4,
            "ptsPg": 115.6,
            "oppPtsPg": 115.2,
            "tovPg": 12.8,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 6,
            "drtg": 20,
            "ptsPg": 11,
            "oppPtsPg": 21,
            "tovPg": 5,
            "drebPg": 18
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 19,
          "values": {
            "ortg": 113.5,
            "drtg": 107.2,
            "ptsPg": 112.2,
            "oppPtsPg": 106.8,
            "tovPg": 13.4,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 9,
            "drtg": 4,
            "ptsPg": 18,
            "oppPtsPg": 5,
            "tovPg": 9,
            "drebPg": 20
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 20,
          "values": {
            "ortg": 111.1,
            "drtg": 111.6,
            "ptsPg": 111,
            "oppPtsPg": 111.7,
            "tovPg": 16,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 18,
            "drtg": 13,
            "ptsPg": 19,
            "oppPtsPg": 15,
            "tovPg": 26,
            "drebPg": 21
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 20,
          "values": {
            "ortg": 120.8,
            "drtg": 110.1,
            "ptsPg": 118.7,
            "oppPtsPg": 109,
            "tovPg": 13.3,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 1,
            "drtg": 10,
            "ptsPg": 2,
            "oppPtsPg": 6,
            "tovPg": 7,
            "drebPg": 14
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 20,
          "values": {
            "ortg": 109.3,
            "drtg": 112.8,
            "ptsPg": 110.8,
            "oppPtsPg": 115.1,
            "tovPg": 13.4,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 24,
            "drtg": 17,
            "ptsPg": 20,
            "oppPtsPg": 19,
            "tovPg": 10,
            "drebPg": 8
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 19,
          "values": {
            "ortg": 108.7,
            "drtg": 114.8,
            "ptsPg": 109.2,
            "oppPtsPg": 116.1,
            "tovPg": 16.1,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 26,
            "drtg": 24,
            "ptsPg": 25,
            "oppPtsPg": 22,
            "tovPg": 27,
            "drebPg": 26
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 20,
          "values": {
            "ortg": 116.7,
            "drtg": 109.6,
            "ptsPg": 117.4,
            "oppPtsPg": 111.2,
            "tovPg": 15.6,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 3,
            "drtg": 8,
            "ptsPg": 5,
            "oppPtsPg": 13,
            "tovPg": 23,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 117.3,
            "drtg": 110.4,
            "ptsPg": 118.6,
            "oppPtsPg": 110.2,
            "tovPg": 14.5,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 2,
            "drtg": 11,
            "ptsPg": 3,
            "oppPtsPg": 8,
            "tovPg": 16,
            "drebPg": 9
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 19,
          "values": {
            "ortg": 114.5,
            "drtg": 114.7,
            "ptsPg": 119.3,
            "oppPtsPg": 118.2,
            "tovPg": 14,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 7,
            "drtg": 23,
            "ptsPg": 1,
            "oppPtsPg": 25,
            "tovPg": 13,
            "drebPg": 15
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 21,
          "values": {
            "ortg": 108.1,
            "drtg": 117.1,
            "ptsPg": 109,
            "oppPtsPg": 119.4,
            "tovPg": 15.6,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 27,
            "drtg": 28,
            "ptsPg": 26,
            "oppPtsPg": 27,
            "tovPg": 24,
            "drebPg": 11
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 113.4,
            "drtg": 103.4,
            "ptsPg": 115.9,
            "oppPtsPg": 105.8,
            "tovPg": 15.5,
            "drebPg": 34.9
          },
          "rank": {
            "ortg": 10,
            "drtg": 1,
            "ptsPg": 10,
            "oppPtsPg": 4,
            "tovPg": 21,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 109.1,
            "drtg": 116.7,
            "ptsPg": 113.8,
            "oppPtsPg": 121.1,
            "tovPg": 15,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 25,
            "drtg": 27,
            "ptsPg": 12,
            "oppPtsPg": 29,
            "tovPg": 18,
            "drebPg": 19
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 20,
          "values": {
            "ortg": 111.9,
            "drtg": 107.7,
            "ptsPg": 109.3,
            "oppPtsPg": 104.8,
            "tovPg": 13.3,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 16,
            "drtg": 5,
            "ptsPg": 24,
            "oppPtsPg": 2,
            "tovPg": 8,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 20,
          "values": {
            "ortg": 111.7,
            "drtg": 110,
            "ptsPg": 112.9,
            "oppPtsPg": 110.8,
            "tovPg": 11.5,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 17,
            "drtg": 9,
            "ptsPg": 15,
            "oppPtsPg": 11,
            "tovPg": 1,
            "drebPg": 3
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 19,
          "values": {
            "ortg": 109.8,
            "drtg": 112.1,
            "ptsPg": 107.9,
            "oppPtsPg": 110.6,
            "tovPg": 15.3,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 22,
            "drtg": 15,
            "ptsPg": 28,
            "oppPtsPg": 9,
            "tovPg": 20,
            "drebPg": 12
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 21,
          "values": {
            "ortg": 113.4,
            "drtg": 112.1,
            "ptsPg": 113.8,
            "oppPtsPg": 112.6,
            "tovPg": 11.5,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 11,
            "drtg": 16,
            "ptsPg": 13,
            "oppPtsPg": 17,
            "tovPg": 2,
            "drebPg": 10
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 19,
          "values": {
            "ortg": 113.3,
            "drtg": 113.7,
            "ptsPg": 113.1,
            "oppPtsPg": 114.8,
            "tovPg": 13.1,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 19,
            "ptsPg": 14,
            "oppPtsPg": 18,
            "tovPg": 6,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 20,
          "values": {
            "ortg": 114.2,
            "drtg": 108,
            "ptsPg": 116.5,
            "oppPtsPg": 109.5,
            "tovPg": 15.1,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 7,
            "ptsPg": 7,
            "oppPtsPg": 7,
            "tovPg": 19,
            "drebPg": 4
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 19,
          "values": {
            "ortg": 105.4,
            "drtg": 118.7,
            "ptsPg": 106.5,
            "oppPtsPg": 119.7,
            "tovPg": 15.9,
            "drebPg": 30.2
          },
          "rank": {
            "ortg": 29,
            "drtg": 30,
            "ptsPg": 29,
            "oppPtsPg": 28,
            "tovPg": 25,
            "drebPg": 25
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 115.8,
            "drtg": 105.6,
            "ptsPg": 116.8,
            "oppPtsPg": 105.5,
            "tovPg": 12.4,
            "drebPg": 35.1
          },
          "rank": {
            "ortg": 4,
            "drtg": 2,
            "ptsPg": 6,
            "oppPtsPg": 3,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 19,
          "values": {
            "ortg": 113,
            "drtg": 112,
            "ptsPg": 112.5,
            "oppPtsPg": 110.7,
            "tovPg": 12.6,
            "drebPg": 27.8
          },
          "rank": {
            "ortg": 13,
            "drtg": 14,
            "ptsPg": 17,
            "oppPtsPg": 10,
            "tovPg": 4,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 107.2,
            "drtg": 113.2,
            "ptsPg": 108,
            "oppPtsPg": 115.1,
            "tovPg": 16.3,
            "drebPg": 33.1
          },
          "rank": {
            "ortg": 28,
            "drtg": 18,
            "ptsPg": 27,
            "oppPtsPg": 20,
            "tovPg": 28,
            "drebPg": 7
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 20,
          "values": {
            "ortg": 109.4,
            "drtg": 114.6,
            "ptsPg": 109.7,
            "oppPtsPg": 116.2,
            "tovPg": 13.4,
            "drebPg": 32
          },
          "rank": {
            "ortg": 23,
            "drtg": 21,
            "ptsPg": 23,
            "oppPtsPg": 23,
            "tovPg": 11,
            "drebPg": 13
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.5,
            "drtg": 98.4,
            "ptsPg": 109.5,
            "oppPtsPg": 97,
            "tovPg": 14.5,
            "drebPg": 32
          },
          "rank": {
            "ortg": 9,
            "drtg": 1,
            "ptsPg": 16,
            "oppPtsPg": 2,
            "tovPg": 21,
            "drebPg": 12
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.6,
            "drtg": 111.2,
            "ptsPg": 107.3,
            "oppPtsPg": 109.7,
            "tovPg": 16.7,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 15,
            "ptsPg": 21,
            "oppPtsPg": 13,
            "tovPg": 29,
            "drebPg": 7
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.6,
            "drtg": 122.5,
            "ptsPg": 109.5,
            "oppPtsPg": 119.8,
            "tovPg": 16.5,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 27,
            "ptsPg": 17,
            "oppPtsPg": 27,
            "tovPg": 28,
            "drebPg": 28
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 115.7,
            "drtg": 122.1,
            "ptsPg": 110.7,
            "oppPtsPg": 114,
            "tovPg": 11.7,
            "drebPg": 25.7
          },
          "rank": {
            "ortg": 6,
            "drtg": 26,
            "ptsPg": 12,
            "oppPtsPg": 22,
            "tovPg": 6,
            "drebPg": 30
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.4,
            "drtg": 112.2,
            "ptsPg": 112.3,
            "oppPtsPg": 106.7,
            "tovPg": 11.7,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 4,
            "drtg": 17,
            "ptsPg": 7,
            "oppPtsPg": 10,
            "tovPg": 7,
            "drebPg": 22
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.4,
            "drtg": 123,
            "ptsPg": 109.7,
            "oppPtsPg": 122.3,
            "tovPg": 15.3,
            "drebPg": 27.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 29,
            "ptsPg": 15,
            "oppPtsPg": 28,
            "tovPg": 24,
            "drebPg": 29
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.3,
            "drtg": 105.1,
            "ptsPg": 116.5,
            "oppPtsPg": 105,
            "tovPg": 11.5,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 10,
            "drtg": 6,
            "ptsPg": 5,
            "oppPtsPg": 6,
            "tovPg": 5,
            "drebPg": 10
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.7,
            "drtg": 115.2,
            "ptsPg": 108.7,
            "oppPtsPg": 115,
            "tovPg": 12.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 23,
            "drtg": 23,
            "ptsPg": 19,
            "oppPtsPg": 24,
            "tovPg": 9,
            "drebPg": 23
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.8,
            "drtg": 101.7,
            "ptsPg": 106,
            "oppPtsPg": 97.3,
            "tovPg": 13.7,
            "drebPg": 28.7
          },
          "rank": {
            "ortg": 16,
            "drtg": 3,
            "ptsPg": 24,
            "oppPtsPg": 3,
            "tovPg": 17,
            "drebPg": 27
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108.9,
            "drtg": 110.4,
            "ptsPg": 109.3,
            "oppPtsPg": 109.7,
            "tovPg": 16,
            "drebPg": 33
          },
          "rank": {
            "ortg": 21,
            "drtg": 14,
            "ptsPg": 18,
            "oppPtsPg": 14,
            "tovPg": 27,
            "drebPg": 9
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 127.1,
            "drtg": 102.4,
            "ptsPg": 121,
            "oppPtsPg": 100.3,
            "tovPg": 10.7,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 1,
            "drtg": 4,
            "ptsPg": 1,
            "oppPtsPg": 5,
            "tovPg": 2,
            "drebPg": 8
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.6,
            "drtg": 114,
            "ptsPg": 106.3,
            "oppPtsPg": 113,
            "tovPg": 12.7,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 24,
            "drtg": 21,
            "ptsPg": 23,
            "oppPtsPg": 20,
            "tovPg": 12,
            "drebPg": 6
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 104.5,
            "drtg": 112.9,
            "ptsPg": 102,
            "oppPtsPg": 110.3,
            "tovPg": 12.8,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 30,
            "drtg": 18,
            "ptsPg": 30,
            "oppPtsPg": 16,
            "tovPg": 13,
            "drebPg": 18
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108.1,
            "drtg": 99.2,
            "ptsPg": 102.7,
            "oppPtsPg": 96,
            "tovPg": 14.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 2,
            "ptsPg": 29,
            "oppPtsPg": 1,
            "tovPg": 20,
            "drebPg": 11
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.2,
            "drtg": 109.6,
            "ptsPg": 110.3,
            "oppPtsPg": 105,
            "tovPg": 12.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 12,
            "ptsPg": 13,
            "oppPtsPg": 7,
            "tovPg": 10,
            "drebPg": 20
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 111.1,
            "drtg": 112,
            "ptsPg": 112,
            "oppPtsPg": 111.7,
            "tovPg": 14,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 14,
            "drtg": 16,
            "ptsPg": 9,
            "oppPtsPg": 18,
            "tovPg": 18,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.1,
            "drtg": 109.5,
            "ptsPg": 107.5,
            "oppPtsPg": 109.8,
            "tovPg": 15.5,
            "drebPg": 36
          },
          "rank": {
            "ortg": 20,
            "drtg": 11,
            "ptsPg": 20,
            "oppPtsPg": 15,
            "tovPg": 25,
            "drebPg": 1
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 119.6,
            "drtg": 107.6,
            "ptsPg": 120,
            "oppPtsPg": 108.5,
            "tovPg": 14,
            "drebPg": 35
          },
          "rank": {
            "ortg": 3,
            "drtg": 10,
            "ptsPg": 2,
            "oppPtsPg": 12,
            "tovPg": 19,
            "drebPg": 4
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105.1,
            "drtg": 107,
            "ptsPg": 111,
            "oppPtsPg": 113,
            "tovPg": 15,
            "drebPg": 32
          },
          "rank": {
            "ortg": 28,
            "drtg": 8,
            "ptsPg": 11,
            "oppPtsPg": 21,
            "tovPg": 23,
            "drebPg": 13
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.1,
            "drtg": 113.9,
            "ptsPg": 111.3,
            "oppPtsPg": 114,
            "tovPg": 13.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 20,
            "ptsPg": 10,
            "oppPtsPg": 23,
            "tovPg": 15,
            "drebPg": 24
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.7,
            "drtg": 119.8,
            "ptsPg": 112.3,
            "oppPtsPg": 119,
            "tovPg": 8,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 11,
            "drtg": 25,
            "ptsPg": 8,
            "oppPtsPg": 26,
            "tovPg": 1,
            "drebPg": 17
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.9,
            "drtg": 107.1,
            "ptsPg": 103.3,
            "oppPtsPg": 98.7,
            "tovPg": 16.7,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 15,
            "drtg": 9,
            "ptsPg": 28,
            "oppPtsPg": 4,
            "tovPg": 30,
            "drebPg": 5
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.7,
            "drtg": 115.5,
            "ptsPg": 106.5,
            "oppPtsPg": 112.5,
            "tovPg": 11.3,
            "drebPg": 30
          },
          "rank": {
            "ortg": 17,
            "drtg": 24,
            "ptsPg": 22,
            "oppPtsPg": 19,
            "tovPg": 4,
            "drebPg": 19
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.7,
            "drtg": 113.7,
            "ptsPg": 110.3,
            "oppPtsPg": 115,
            "tovPg": 13.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 18,
            "drtg": 19,
            "ptsPg": 14,
            "oppPtsPg": 25,
            "tovPg": 16,
            "drebPg": 21
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.6,
            "drtg": 104.4,
            "ptsPg": 118,
            "oppPtsPg": 106.3,
            "tovPg": 12.5,
            "drebPg": 36
          },
          "rank": {
            "ortg": 7,
            "drtg": 5,
            "ptsPg": 3,
            "oppPtsPg": 9,
            "tovPg": 11,
            "drebPg": 2
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 105.3,
            "drtg": 122.9,
            "ptsPg": 105,
            "oppPtsPg": 122.7,
            "tovPg": 14.7,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 27,
            "drtg": 28,
            "ptsPg": 25,
            "oppPtsPg": 29,
            "tovPg": 22,
            "drebPg": 25
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.1,
            "drtg": 105.8,
            "ptsPg": 114.8,
            "oppPtsPg": 106,
            "tovPg": 13,
            "drebPg": 35.5
          },
          "rank": {
            "ortg": 5,
            "drtg": 7,
            "ptsPg": 6,
            "oppPtsPg": 8,
            "tovPg": 14,
            "drebPg": 3
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.4,
            "drtg": 109.6,
            "ptsPg": 117.7,
            "oppPtsPg": 107,
            "tovPg": 12,
            "drebPg": 29
          },
          "rank": {
            "ortg": 2,
            "drtg": 13,
            "ptsPg": 4,
            "oppPtsPg": 11,
            "tovPg": 8,
            "drebPg": 26
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.5,
            "drtg": 114.2,
            "ptsPg": 104.3,
            "oppPtsPg": 111.3,
            "tovPg": 15.7,
            "drebPg": 32
          },
          "rank": {
            "ortg": 25,
            "drtg": 22,
            "ptsPg": 26,
            "oppPtsPg": 17,
            "tovPg": 26,
            "drebPg": 14
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 106.3,
            "drtg": 123.5,
            "ptsPg": 103.5,
            "oppPtsPg": 123.5,
            "tovPg": 11,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 26,
            "drtg": 30,
            "ptsPg": 27,
            "oppPtsPg": 30,
            "tovPg": 3,
            "drebPg": 15
          }
        }
      ]
    },
    {
      "matchupPeriodId": 7,
      "label": "Woche 7",
      "throughDate": "2026-12-06",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 22,
          "values": {
            "ortg": 110.5,
            "drtg": 108.5,
            "ptsPg": 115,
            "oppPtsPg": 111.6,
            "tovPg": 14.7,
            "drebPg": 32
          },
          "rank": {
            "ortg": 21,
            "drtg": 6,
            "ptsPg": 9,
            "oppPtsPg": 14,
            "tovPg": 16,
            "drebPg": 14
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 23,
          "values": {
            "ortg": 112.7,
            "drtg": 105.7,
            "ptsPg": 111.3,
            "oppPtsPg": 103,
            "tovPg": 14.2,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 2,
            "ptsPg": 19,
            "oppPtsPg": 1,
            "tovPg": 14,
            "drebPg": 18
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 21,
          "values": {
            "ortg": 110.2,
            "drtg": 117.8,
            "ptsPg": 110.5,
            "oppPtsPg": 118.1,
            "tovPg": 16.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 23,
            "drtg": 29,
            "ptsPg": 22,
            "oppPtsPg": 26,
            "tovPg": 28,
            "drebPg": 29
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 20,
          "values": {
            "ortg": 104.8,
            "drtg": 114.4,
            "ptsPg": 102.3,
            "oppPtsPg": 110.3,
            "tovPg": 16.4,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 30,
            "drtg": 23,
            "ptsPg": 30,
            "oppPtsPg": 10,
            "tovPg": 30,
            "drebPg": 22
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 21,
          "values": {
            "ortg": 110.9,
            "drtg": 115.8,
            "ptsPg": 115.7,
            "oppPtsPg": 121.2,
            "tovPg": 15.6,
            "drebPg": 31
          },
          "rank": {
            "ortg": 18,
            "drtg": 26,
            "ptsPg": 7,
            "oppPtsPg": 30,
            "tovPg": 25,
            "drebPg": 20
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 23,
          "values": {
            "ortg": 114,
            "drtg": 115.6,
            "ptsPg": 116.4,
            "oppPtsPg": 117.1,
            "tovPg": 13.6,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 6,
            "drtg": 25,
            "ptsPg": 5,
            "oppPtsPg": 24,
            "tovPg": 11,
            "drebPg": 8
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 22,
          "values": {
            "ortg": 111.3,
            "drtg": 111.7,
            "ptsPg": 112,
            "oppPtsPg": 112.7,
            "tovPg": 14.5,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 17,
            "drtg": 15,
            "ptsPg": 18,
            "oppPtsPg": 17,
            "tovPg": 15,
            "drebPg": 23
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 21,
          "values": {
            "ortg": 113.8,
            "drtg": 113.9,
            "ptsPg": 114.2,
            "oppPtsPg": 114.6,
            "tovPg": 13,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 7,
            "drtg": 20,
            "ptsPg": 11,
            "oppPtsPg": 19,
            "tovPg": 5,
            "drebPg": 16
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 22,
          "values": {
            "ortg": 112.6,
            "drtg": 106.7,
            "ptsPg": 111.1,
            "oppPtsPg": 106.1,
            "tovPg": 13.3,
            "drebPg": 30.4
          },
          "rank": {
            "ortg": 13,
            "drtg": 3,
            "ptsPg": 20,
            "oppPtsPg": 2,
            "tovPg": 8,
            "drebPg": 24
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 21,
          "values": {
            "ortg": 110.7,
            "drtg": 111.4,
            "ptsPg": 110.9,
            "oppPtsPg": 111.8,
            "tovPg": 16,
            "drebPg": 31
          },
          "rank": {
            "ortg": 20,
            "drtg": 14,
            "ptsPg": 21,
            "oppPtsPg": 16,
            "tovPg": 26,
            "drebPg": 21
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 120.8,
            "drtg": 110.2,
            "ptsPg": 118.4,
            "oppPtsPg": 109.1,
            "tovPg": 13.7,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 1,
            "drtg": 9,
            "ptsPg": 2,
            "oppPtsPg": 7,
            "tovPg": 12,
            "drebPg": 17
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 22,
          "values": {
            "ortg": 110.8,
            "drtg": 112.4,
            "ptsPg": 112.2,
            "oppPtsPg": 114.9,
            "tovPg": 13.3,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 19,
            "drtg": 16,
            "ptsPg": 16,
            "oppPtsPg": 21,
            "tovPg": 9,
            "drebPg": 10
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 22,
          "values": {
            "ortg": 109,
            "drtg": 114,
            "ptsPg": 109.3,
            "oppPtsPg": 114.9,
            "tovPg": 16.2,
            "drebPg": 30
          },
          "rank": {
            "ortg": 26,
            "drtg": 22,
            "ptsPg": 27,
            "oppPtsPg": 22,
            "tovPg": 27,
            "drebPg": 25
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 23,
          "values": {
            "ortg": 116.7,
            "drtg": 110.2,
            "ptsPg": 117.3,
            "oppPtsPg": 111.7,
            "tovPg": 15.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 2,
            "drtg": 10,
            "ptsPg": 4,
            "oppPtsPg": 15,
            "tovPg": 21,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 24,
          "values": {
            "ortg": 115.5,
            "drtg": 109.1,
            "ptsPg": 115.8,
            "oppPtsPg": 108.5,
            "tovPg": 14.7,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 4,
            "drtg": 8,
            "ptsPg": 6,
            "oppPtsPg": 6,
            "tovPg": 17,
            "drebPg": 5
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 21,
          "values": {
            "ortg": 114.2,
            "drtg": 113.9,
            "ptsPg": 118.9,
            "oppPtsPg": 117.5,
            "tovPg": 13.9,
            "drebPg": 32
          },
          "rank": {
            "ortg": 5,
            "drtg": 21,
            "ptsPg": 1,
            "oppPtsPg": 25,
            "tovPg": 13,
            "drebPg": 15
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 24,
          "values": {
            "ortg": 109,
            "drtg": 117.5,
            "ptsPg": 110.2,
            "oppPtsPg": 119.7,
            "tovPg": 15.3,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 27,
            "drtg": 28,
            "ptsPg": 23,
            "oppPtsPg": 28,
            "tovPg": 22,
            "drebPg": 9
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 24,
          "values": {
            "ortg": 113.6,
            "drtg": 104,
            "ptsPg": 115.6,
            "oppPtsPg": 106.3,
            "tovPg": 15.2,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 1,
            "ptsPg": 8,
            "oppPtsPg": 3,
            "tovPg": 20,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 109.6,
            "drtg": 116.5,
            "ptsPg": 114.2,
            "oppPtsPg": 120.8,
            "tovPg": 15,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 25,
            "drtg": 27,
            "ptsPg": 12,
            "oppPtsPg": 29,
            "tovPg": 19,
            "drebPg": 19
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 23,
          "values": {
            "ortg": 111.8,
            "drtg": 109,
            "ptsPg": 109.5,
            "oppPtsPg": 106.5,
            "tovPg": 13,
            "drebPg": 33.2
          },
          "rank": {
            "ortg": 16,
            "drtg": 7,
            "ptsPg": 25,
            "oppPtsPg": 4,
            "tovPg": 6,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 112,
            "drtg": 110.6,
            "ptsPg": 112.7,
            "oppPtsPg": 111,
            "tovPg": 11.6,
            "drebPg": 33.6
          },
          "rank": {
            "ortg": 15,
            "drtg": 11,
            "ptsPg": 14,
            "oppPtsPg": 11,
            "tovPg": 2,
            "drebPg": 4
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 21,
          "values": {
            "ortg": 110.3,
            "drtg": 111.1,
            "ptsPg": 108.2,
            "oppPtsPg": 109.7,
            "tovPg": 15.3,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 12,
            "ptsPg": 28,
            "oppPtsPg": 9,
            "tovPg": 23,
            "drebPg": 12
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 24,
          "values": {
            "ortg": 112.8,
            "drtg": 111.3,
            "ptsPg": 112.9,
            "oppPtsPg": 111.3,
            "tovPg": 11.3,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 9,
            "drtg": 13,
            "ptsPg": 13,
            "oppPtsPg": 12,
            "tovPg": 1,
            "drebPg": 13
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 22,
          "values": {
            "ortg": 112.6,
            "drtg": 113.5,
            "ptsPg": 112.2,
            "oppPtsPg": 114,
            "tovPg": 13.5,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 14,
            "drtg": 19,
            "ptsPg": 17,
            "oppPtsPg": 18,
            "tovPg": 10,
            "drebPg": 28
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 112.8,
            "drtg": 108.3,
            "ptsPg": 114.8,
            "oppPtsPg": 109.3,
            "tovPg": 14.9,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 10,
            "drtg": 5,
            "ptsPg": 10,
            "oppPtsPg": 8,
            "tovPg": 18,
            "drebPg": 3
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 22,
          "values": {
            "ortg": 105.3,
            "drtg": 118.6,
            "ptsPg": 106,
            "oppPtsPg": 119,
            "tovPg": 15.5,
            "drebPg": 30
          },
          "rank": {
            "ortg": 29,
            "drtg": 30,
            "ptsPg": 29,
            "oppPtsPg": 27,
            "tovPg": 24,
            "drebPg": 26
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 24,
          "values": {
            "ortg": 116.7,
            "drtg": 107.4,
            "ptsPg": 117.8,
            "oppPtsPg": 107.4,
            "tovPg": 12.1,
            "drebPg": 34.9
          },
          "rank": {
            "ortg": 3,
            "drtg": 4,
            "ptsPg": 3,
            "oppPtsPg": 5,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 21,
          "values": {
            "ortg": 112.8,
            "drtg": 112.9,
            "ptsPg": 112.4,
            "oppPtsPg": 111.5,
            "tovPg": 12.8,
            "drebPg": 27.4
          },
          "rank": {
            "ortg": 11,
            "drtg": 18,
            "ptsPg": 15,
            "oppPtsPg": 13,
            "tovPg": 4,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 24,
          "values": {
            "ortg": 108.2,
            "drtg": 112.4,
            "ptsPg": 109.5,
            "oppPtsPg": 114.8,
            "tovPg": 16.3,
            "drebPg": 33
          },
          "rank": {
            "ortg": 28,
            "drtg": 17,
            "ptsPg": 26,
            "oppPtsPg": 20,
            "tovPg": 29,
            "drebPg": 7
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 23,
          "values": {
            "ortg": 110.1,
            "drtg": 115.1,
            "ptsPg": 110.1,
            "oppPtsPg": 116.3,
            "tovPg": 13.1,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 24,
            "drtg": 24,
            "ptsPg": 24,
            "oppPtsPg": 23,
            "tovPg": 7,
            "drebPg": 11
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.1,
            "drtg": 112,
            "ptsPg": 108.7,
            "oppPtsPg": 110,
            "tovPg": 14.3,
            "drebPg": 34
          },
          "rank": {
            "ortg": 20,
            "drtg": 15,
            "ptsPg": 21,
            "oppPtsPg": 11,
            "tovPg": 18,
            "drebPg": 7
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.2,
            "drtg": 104,
            "ptsPg": 115.7,
            "oppPtsPg": 101,
            "tovPg": 14.7,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 4,
            "drtg": 4,
            "ptsPg": 8,
            "oppPtsPg": 3,
            "tovPg": 20,
            "drebPg": 17
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 111.9,
            "drtg": 116.8,
            "ptsPg": 110,
            "oppPtsPg": 110,
            "tovPg": 14.5,
            "drebPg": 31
          },
          "rank": {
            "ortg": 14,
            "drtg": 22,
            "ptsPg": 17,
            "oppPtsPg": 12,
            "tovPg": 19,
            "drebPg": 19
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.4,
            "drtg": 112.3,
            "ptsPg": 107,
            "oppPtsPg": 104,
            "tovPg": 12,
            "drebPg": 32
          },
          "rank": {
            "ortg": 13,
            "drtg": 16,
            "ptsPg": 22,
            "oppPtsPg": 6,
            "tovPg": 5,
            "drebPg": 13
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 111,
            "drtg": 113,
            "ptsPg": 113.5,
            "oppPtsPg": 116.5,
            "tovPg": 15,
            "drebPg": 31
          },
          "rank": {
            "ortg": 17,
            "drtg": 18,
            "ptsPg": 11,
            "oppPtsPg": 23,
            "tovPg": 22,
            "drebPg": 20
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.7,
            "drtg": 117.6,
            "ptsPg": 109.3,
            "oppPtsPg": 115.3,
            "tovPg": 14,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 25,
            "drtg": 25,
            "ptsPg": 20,
            "oppPtsPg": 21,
            "tovPg": 13,
            "drebPg": 27
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.5,
            "drtg": 118.3,
            "ptsPg": 106.3,
            "oppPtsPg": 119.3,
            "tovPg": 14.7,
            "drebPg": 30
          },
          "rank": {
            "ortg": 23,
            "drtg": 26,
            "ptsPg": 25,
            "oppPtsPg": 27,
            "tovPg": 21,
            "drebPg": 23
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 106.4,
            "drtg": 110.3,
            "ptsPg": 105.7,
            "oppPtsPg": 111,
            "tovPg": 14,
            "drebPg": 36
          },
          "rank": {
            "ortg": 26,
            "drtg": 12,
            "ptsPg": 26,
            "oppPtsPg": 15,
            "tovPg": 14,
            "drebPg": 3
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107,
            "drtg": 103.8,
            "ptsPg": 104,
            "oppPtsPg": 101.7,
            "tovPg": 12.3,
            "drebPg": 26
          },
          "rank": {
            "ortg": 24,
            "drtg": 3,
            "ptsPg": 27,
            "oppPtsPg": 4,
            "tovPg": 8,
            "drebPg": 29
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 1,
          "values": {
            "ortg": 102.2,
            "drtg": 109.2,
            "ptsPg": 110,
            "oppPtsPg": 114,
            "tovPg": 17,
            "drebPg": 27
          },
          "rank": {
            "ortg": 29,
            "drtg": 10,
            "ptsPg": 18,
            "oppPtsPg": 19,
            "tovPg": 29,
            "drebPg": 28
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121,
            "drtg": 111,
            "ptsPg": 116.7,
            "oppPtsPg": 109.7,
            "tovPg": 16.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 3,
            "drtg": 14,
            "ptsPg": 7,
            "oppPtsPg": 10,
            "tovPg": 27,
            "drebPg": 24
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 127.1,
            "drtg": 109.2,
            "ptsPg": 125.5,
            "oppPtsPg": 113,
            "tovPg": 12,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 1,
            "drtg": 11,
            "ptsPg": 1,
            "oppPtsPg": 18,
            "tovPg": 6,
            "drebPg": 25
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.9,
            "drtg": 108.7,
            "ptsPg": 110,
            "oppPtsPg": 107.7,
            "tovPg": 17,
            "drebPg": 32
          },
          "rank": {
            "ortg": 19,
            "drtg": 9,
            "ptsPg": 19,
            "oppPtsPg": 7,
            "tovPg": 30,
            "drebPg": 14
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117,
            "drtg": 114.3,
            "ptsPg": 117,
            "oppPtsPg": 115.3,
            "tovPg": 14,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 5,
            "drtg": 19,
            "ptsPg": 6,
            "oppPtsPg": 22,
            "tovPg": 15,
            "drebPg": 21
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 101.6,
            "drtg": 100.1,
            "ptsPg": 96,
            "oppPtsPg": 96,
            "tovPg": 15.7,
            "drebPg": 39.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 1,
            "ptsPg": 30,
            "oppPtsPg": 1,
            "tovPg": 25,
            "drebPg": 1
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 111,
            "drtg": 105.7,
            "ptsPg": 115,
            "oppPtsPg": 110.5,
            "tovPg": 13,
            "drebPg": 34.5
          },
          "rank": {
            "ortg": 18,
            "drtg": 6,
            "ptsPg": 9,
            "oppPtsPg": 14,
            "tovPg": 9,
            "drebPg": 5
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 115.4,
            "drtg": 120.4,
            "ptsPg": 118.3,
            "oppPtsPg": 121.3,
            "tovPg": 13,
            "drebPg": 36.7
          },
          "rank": {
            "ortg": 6,
            "drtg": 29,
            "ptsPg": 4,
            "oppPtsPg": 30,
            "tovPg": 10,
            "drebPg": 2
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.9,
            "drtg": 108,
            "ptsPg": 114,
            "oppPtsPg": 110,
            "tovPg": 13,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 10,
            "drtg": 8,
            "ptsPg": 10,
            "oppPtsPg": 13,
            "tovPg": 11,
            "drebPg": 22
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 115.1,
            "drtg": 114.6,
            "ptsPg": 118,
            "oppPtsPg": 117,
            "tovPg": 15,
            "drebPg": 32
          },
          "rank": {
            "ortg": 9,
            "drtg": 21,
            "ptsPg": 5,
            "oppPtsPg": 24,
            "tovPg": 23,
            "drebPg": 15
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 111.5,
            "drtg": 117.4,
            "ptsPg": 110.7,
            "oppPtsPg": 117.3,
            "tovPg": 11,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 15,
            "drtg": 23,
            "ptsPg": 16,
            "oppPtsPg": 25,
            "tovPg": 3,
            "drebPg": 10
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.3,
            "drtg": 114.5,
            "ptsPg": 111,
            "oppPtsPg": 112.3,
            "tovPg": 12,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 12,
            "drtg": 20,
            "ptsPg": 14,
            "oppPtsPg": 16,
            "tovPg": 7,
            "drebPg": 11
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 115.2,
            "drtg": 102.1,
            "ptsPg": 111,
            "oppPtsPg": 100.5,
            "tovPg": 15,
            "drebPg": 34.5
          },
          "rank": {
            "ortg": 8,
            "drtg": 2,
            "ptsPg": 15,
            "oppPtsPg": 2,
            "tovPg": 24,
            "drebPg": 6
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108.6,
            "drtg": 105.4,
            "ptsPg": 106.7,
            "oppPtsPg": 102.3,
            "tovPg": 10,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 21,
            "drtg": 5,
            "ptsPg": 23,
            "oppPtsPg": 5,
            "tovPg": 1,
            "drebPg": 18
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 108,
            "drtg": 112.3,
            "ptsPg": 106.7,
            "oppPtsPg": 108.7,
            "tovPg": 16.3,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 22,
            "drtg": 17,
            "ptsPg": 24,
            "oppPtsPg": 9,
            "tovPg": 28,
            "drebPg": 16
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 103.1,
            "drtg": 110.4,
            "ptsPg": 103.3,
            "oppPtsPg": 108,
            "tovPg": 14,
            "drebPg": 34
          },
          "rank": {
            "ortg": 28,
            "drtg": 13,
            "ptsPg": 28,
            "oppPtsPg": 8,
            "tovPg": 16,
            "drebPg": 8
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.1,
            "drtg": 117.4,
            "ptsPg": 102.7,
            "oppPtsPg": 114.7,
            "tovPg": 13,
            "drebPg": 28.7
          },
          "rank": {
            "ortg": 27,
            "drtg": 24,
            "ptsPg": 29,
            "oppPtsPg": 20,
            "tovPg": 12,
            "drebPg": 26
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 123.3,
            "drtg": 119.9,
            "ptsPg": 124.7,
            "oppPtsPg": 121,
            "tovPg": 10,
            "drebPg": 33
          },
          "rank": {
            "ortg": 2,
            "drtg": 28,
            "ptsPg": 2,
            "oppPtsPg": 29,
            "tovPg": 2,
            "drebPg": 9
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 111.1,
            "drtg": 120.6,
            "ptsPg": 111.5,
            "oppPtsPg": 119.5,
            "tovPg": 14,
            "drebPg": 24
          },
          "rank": {
            "ortg": 16,
            "drtg": 30,
            "ptsPg": 13,
            "oppPtsPg": 28,
            "tovPg": 17,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 115.3,
            "drtg": 106.6,
            "ptsPg": 119.7,
            "oppPtsPg": 112.3,
            "tovPg": 16,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 7,
            "ptsPg": 3,
            "oppPtsPg": 17,
            "tovPg": 26,
            "drebPg": 12
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 114.9,
            "drtg": 118.4,
            "ptsPg": 113,
            "oppPtsPg": 117.3,
            "tovPg": 11,
            "drebPg": 35
          },
          "rank": {
            "ortg": 11,
            "drtg": 27,
            "ptsPg": 12,
            "oppPtsPg": 26,
            "tovPg": 4,
            "drebPg": 4
          }
        }
      ]
    },
    {
      "matchupPeriodId": 8,
      "label": "Woche 8",
      "throughDate": "2026-12-13",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 24,
          "values": {
            "ortg": 110.2,
            "drtg": 108.8,
            "ptsPg": 114.5,
            "oppPtsPg": 111.7,
            "tovPg": 14.7,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 23,
            "drtg": 5,
            "ptsPg": 10,
            "oppPtsPg": 13,
            "tovPg": 16,
            "drebPg": 12
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 26,
          "values": {
            "ortg": 112.5,
            "drtg": 104.9,
            "ptsPg": 110.8,
            "oppPtsPg": 102.1,
            "tovPg": 13.8,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 12,
            "drtg": 2,
            "ptsPg": 22,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 16
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 24,
          "values": {
            "ortg": 110.6,
            "drtg": 116.6,
            "ptsPg": 111,
            "oppPtsPg": 116.8,
            "tovPg": 16.6,
            "drebPg": 30.4
          },
          "rank": {
            "ortg": 21,
            "drtg": 28,
            "ptsPg": 20,
            "oppPtsPg": 25,
            "tovPg": 29,
            "drebPg": 24
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 23,
          "values": {
            "ortg": 105.4,
            "drtg": 114.3,
            "ptsPg": 102.4,
            "oppPtsPg": 109.9,
            "tovPg": 16.4,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 29,
            "drtg": 22,
            "ptsPg": 30,
            "oppPtsPg": 9,
            "tovPg": 28,
            "drebPg": 23
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 24,
          "values": {
            "ortg": 110.7,
            "drtg": 115.3,
            "ptsPg": 114.3,
            "oppPtsPg": 119.7,
            "tovPg": 15.6,
            "drebPg": 30.6
          },
          "rank": {
            "ortg": 20,
            "drtg": 25,
            "ptsPg": 11,
            "oppPtsPg": 28,
            "tovPg": 24,
            "drebPg": 22
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 25,
          "values": {
            "ortg": 112.8,
            "drtg": 116.4,
            "ptsPg": 114.9,
            "oppPtsPg": 117.9,
            "tovPg": 13.9,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 10,
            "drtg": 27,
            "ptsPg": 8,
            "oppPtsPg": 26,
            "tovPg": 13,
            "drebPg": 13
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 112,
            "drtg": 110.5,
            "ptsPg": 112.7,
            "oppPtsPg": 112,
            "tovPg": 14.5,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 16,
            "drtg": 11,
            "ptsPg": 17,
            "oppPtsPg": 14,
            "tovPg": 15,
            "drebPg": 21
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 23,
          "values": {
            "ortg": 114.6,
            "drtg": 114.8,
            "ptsPg": 115.3,
            "oppPtsPg": 116.1,
            "tovPg": 12.9,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 6,
            "drtg": 23,
            "ptsPg": 7,
            "oppPtsPg": 23,
            "tovPg": 6,
            "drebPg": 20
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 24,
          "values": {
            "ortg": 112.5,
            "drtg": 107.1,
            "ptsPg": 110.9,
            "oppPtsPg": 106.2,
            "tovPg": 13.3,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 13,
            "drtg": 4,
            "ptsPg": 21,
            "oppPtsPg": 2,
            "tovPg": 9,
            "drebPg": 26
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 24,
          "values": {
            "ortg": 112.1,
            "drtg": 111.4,
            "ptsPg": 112.8,
            "oppPtsPg": 112.1,
            "tovPg": 16.2,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 14,
            "ptsPg": 16,
            "oppPtsPg": 17,
            "tovPg": 27,
            "drebPg": 18
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 25,
          "values": {
            "ortg": 120.2,
            "drtg": 110.4,
            "ptsPg": 118.3,
            "oppPtsPg": 109.5,
            "tovPg": 13.6,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 1,
            "drtg": 10,
            "ptsPg": 2,
            "oppPtsPg": 8,
            "tovPg": 11,
            "drebPg": 17
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 25,
          "values": {
            "ortg": 112.1,
            "drtg": 112,
            "ptsPg": 113.3,
            "oppPtsPg": 114.1,
            "tovPg": 13.1,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 15,
            "drtg": 16,
            "ptsPg": 13,
            "oppPtsPg": 18,
            "tovPg": 7,
            "drebPg": 10
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 24,
          "values": {
            "ortg": 108.6,
            "drtg": 113.7,
            "ptsPg": 109.3,
            "oppPtsPg": 115.3,
            "tovPg": 16.1,
            "drebPg": 30.4
          },
          "rank": {
            "ortg": 27,
            "drtg": 20,
            "ptsPg": 25,
            "oppPtsPg": 21,
            "tovPg": 26,
            "drebPg": 25
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 24,
          "values": {
            "ortg": 116.4,
            "drtg": 110.2,
            "ptsPg": 117.4,
            "oppPtsPg": 112,
            "tovPg": 15.4,
            "drebPg": 29.6
          },
          "rank": {
            "ortg": 2,
            "drtg": 9,
            "ptsPg": 3,
            "oppPtsPg": 15,
            "tovPg": 21,
            "drebPg": 28
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 26,
          "values": {
            "ortg": 115.3,
            "drtg": 108.9,
            "ptsPg": 115.6,
            "oppPtsPg": 108.3,
            "tovPg": 14.7,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 3,
            "drtg": 6,
            "ptsPg": 6,
            "oppPtsPg": 6,
            "tovPg": 17,
            "drebPg": 2
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 24,
          "values": {
            "ortg": 114.7,
            "drtg": 113.3,
            "ptsPg": 118.8,
            "oppPtsPg": 116.3,
            "tovPg": 14,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 5,
            "drtg": 18,
            "ptsPg": 1,
            "oppPtsPg": 24,
            "tovPg": 14,
            "drebPg": 14
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 26,
          "values": {
            "ortg": 109.3,
            "drtg": 118.4,
            "ptsPg": 110.2,
            "oppPtsPg": 120.7,
            "tovPg": 15.2,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 26,
            "drtg": 30,
            "ptsPg": 24,
            "oppPtsPg": 30,
            "tovPg": 20,
            "drebPg": 11
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 26,
          "values": {
            "ortg": 114,
            "drtg": 104.8,
            "ptsPg": 115.8,
            "oppPtsPg": 106.9,
            "tovPg": 15,
            "drebPg": 33.8
          },
          "rank": {
            "ortg": 7,
            "drtg": 1,
            "ptsPg": 5,
            "oppPtsPg": 5,
            "tovPg": 19,
            "drebPg": 3
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 26,
          "values": {
            "ortg": 110,
            "drtg": 115.6,
            "ptsPg": 114.7,
            "oppPtsPg": 120.3,
            "tovPg": 14.7,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 24,
            "drtg": 26,
            "ptsPg": 9,
            "oppPtsPg": 29,
            "tovPg": 18,
            "drebPg": 19
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 25,
          "values": {
            "ortg": 111.9,
            "drtg": 109.1,
            "ptsPg": 109.2,
            "oppPtsPg": 106.2,
            "tovPg": 12.6,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 18,
            "drtg": 7,
            "ptsPg": 26,
            "oppPtsPg": 3,
            "tovPg": 4,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 25,
          "values": {
            "ortg": 112.8,
            "drtg": 110.5,
            "ptsPg": 113.2,
            "oppPtsPg": 110.7,
            "tovPg": 11.4,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 11,
            "drtg": 12,
            "ptsPg": 15,
            "oppPtsPg": 11,
            "tovPg": 1,
            "drebPg": 4
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 23,
          "values": {
            "ortg": 110.5,
            "drtg": 110.9,
            "ptsPg": 108.3,
            "oppPtsPg": 109.1,
            "tovPg": 15.4,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 22,
            "drtg": 13,
            "ptsPg": 28,
            "oppPtsPg": 7,
            "tovPg": 22,
            "drebPg": 9
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 26,
          "values": {
            "ortg": 112,
            "drtg": 111.7,
            "ptsPg": 111.7,
            "oppPtsPg": 111.5,
            "tovPg": 11.6,
            "drebPg": 32
          },
          "rank": {
            "ortg": 17,
            "drtg": 15,
            "ptsPg": 19,
            "oppPtsPg": 12,
            "tovPg": 2,
            "drebPg": 15
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 24,
          "values": {
            "ortg": 112.9,
            "drtg": 115.2,
            "ptsPg": 112.2,
            "oppPtsPg": 115,
            "tovPg": 13.4,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 9,
            "drtg": 24,
            "ptsPg": 18,
            "oppPtsPg": 19,
            "tovPg": 10,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 25,
          "values": {
            "ortg": 111.6,
            "drtg": 109.4,
            "ptsPg": 114,
            "oppPtsPg": 110.6,
            "tovPg": 15.4,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 19,
            "drtg": 8,
            "ptsPg": 12,
            "oppPtsPg": 10,
            "tovPg": 23,
            "drebPg": 5
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 24,
          "values": {
            "ortg": 105.2,
            "drtg": 117.6,
            "ptsPg": 106.3,
            "oppPtsPg": 118.6,
            "tovPg": 15.6,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 30,
            "drtg": 29,
            "ptsPg": 29,
            "oppPtsPg": 27,
            "tovPg": 25,
            "drebPg": 27
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 27,
          "values": {
            "ortg": 115.1,
            "drtg": 106.4,
            "ptsPg": 116,
            "oppPtsPg": 106.3,
            "tovPg": 12.1,
            "drebPg": 35.2
          },
          "rank": {
            "ortg": 4,
            "drtg": 3,
            "ptsPg": 4,
            "oppPtsPg": 4,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 24,
          "values": {
            "ortg": 113.3,
            "drtg": 113.4,
            "ptsPg": 113.3,
            "oppPtsPg": 112,
            "tovPg": 12.7,
            "drebPg": 27.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 19,
            "ptsPg": 14,
            "oppPtsPg": 16,
            "tovPg": 5,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 26,
          "values": {
            "ortg": 108.5,
            "drtg": 113,
            "ptsPg": 110.4,
            "oppPtsPg": 115.8,
            "tovPg": 16.7,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 17,
            "ptsPg": 23,
            "oppPtsPg": 22,
            "tovPg": 30,
            "drebPg": 7
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 25,
          "values": {
            "ortg": 109.5,
            "drtg": 114.1,
            "ptsPg": 109.1,
            "oppPtsPg": 115.1,
            "tovPg": 13.2,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 25,
            "drtg": 21,
            "ptsPg": 27,
            "oppPtsPg": 20,
            "tovPg": 8,
            "drebPg": 8
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 106.8,
            "drtg": 112.7,
            "ptsPg": 109,
            "oppPtsPg": 112.5,
            "tovPg": 14.5,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 23,
            "drtg": 19,
            "ptsPg": 20,
            "oppPtsPg": 15,
            "tovPg": 13,
            "drebPg": 9
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.6,
            "drtg": 98.8,
            "ptsPg": 106.7,
            "oppPtsPg": 95.3,
            "tovPg": 11,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 3,
            "ptsPg": 22,
            "oppPtsPg": 2,
            "tovPg": 3,
            "drebPg": 11
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 113.7,
            "drtg": 108.1,
            "ptsPg": 114.7,
            "oppPtsPg": 107.3,
            "tovPg": 19,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 10,
            "drtg": 7,
            "ptsPg": 13,
            "oppPtsPg": 10,
            "tovPg": 28,
            "drebPg": 4
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.7,
            "drtg": 113.6,
            "ptsPg": 103.3,
            "oppPtsPg": 107,
            "tovPg": 16.7,
            "drebPg": 28
          },
          "rank": {
            "ortg": 20,
            "drtg": 21,
            "ptsPg": 26,
            "oppPtsPg": 8,
            "tovPg": 24,
            "drebPg": 24
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.1,
            "drtg": 111.6,
            "ptsPg": 104,
            "oppPtsPg": 108.7,
            "tovPg": 15.7,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 17,
            "ptsPg": 25,
            "oppPtsPg": 14,
            "tovPg": 21,
            "drebPg": 23
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 98,
            "drtg": 125.1,
            "ptsPg": 97.5,
            "oppPtsPg": 127.5,
            "tovPg": 18,
            "drebPg": 25
          },
          "rank": {
            "ortg": 30,
            "drtg": 28,
            "ptsPg": 29,
            "oppPtsPg": 27,
            "tovPg": 27,
            "drebPg": 28
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 1,
          "values": {
            "ortg": 126.2,
            "drtg": 86.9,
            "ptsPg": 129,
            "oppPtsPg": 95,
            "tovPg": 15,
            "drebPg": 28
          },
          "rank": {
            "ortg": 1,
            "drtg": 1,
            "ptsPg": 1,
            "oppPtsPg": 1,
            "tovPg": 16,
            "drebPg": 25
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 122.4,
            "drtg": 123.7,
            "ptsPg": 127,
            "oppPtsPg": 132.5,
            "tovPg": 11.5,
            "drebPg": 24.5
          },
          "rank": {
            "ortg": 2,
            "drtg": 27,
            "ptsPg": 2,
            "oppPtsPg": 29,
            "tovPg": 4,
            "drebPg": 29
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 111,
            "drtg": 111.4,
            "ptsPg": 109,
            "oppPtsPg": 107.5,
            "tovPg": 13,
            "drebPg": 30
          },
          "rank": {
            "ortg": 17,
            "drtg": 16,
            "ptsPg": 21,
            "oppPtsPg": 11,
            "tovPg": 10,
            "drebPg": 19
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121.4,
            "drtg": 111,
            "ptsPg": 126,
            "oppPtsPg": 114,
            "tovPg": 17,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 4,
            "drtg": 14,
            "ptsPg": 3,
            "oppPtsPg": 16,
            "tovPg": 25,
            "drebPg": 5
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.7,
            "drtg": 113.2,
            "ptsPg": 117,
            "oppPtsPg": 114,
            "tovPg": 13,
            "drebPg": 31
          },
          "rank": {
            "ortg": 11,
            "drtg": 20,
            "ptsPg": 12,
            "oppPtsPg": 17,
            "tovPg": 11,
            "drebPg": 15
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121.1,
            "drtg": 108.5,
            "ptsPg": 121.7,
            "oppPtsPg": 108,
            "tovPg": 12,
            "drebPg": 33
          },
          "rank": {
            "ortg": 5,
            "drtg": 8,
            "ptsPg": 4,
            "oppPtsPg": 12,
            "tovPg": 5,
            "drebPg": 12
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 104.5,
            "drtg": 111.2,
            "ptsPg": 109.5,
            "oppPtsPg": 119,
            "tovPg": 15.5,
            "drebPg": 34.5
          },
          "rank": {
            "ortg": 25,
            "drtg": 15,
            "ptsPg": 17,
            "oppPtsPg": 23,
            "tovPg": 20,
            "drebPg": 6
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 1,
          "values": {
            "ortg": 109.7,
            "drtg": 111.6,
            "ptsPg": 119,
            "oppPtsPg": 120,
            "tovPg": 16,
            "drebPg": 26
          },
          "rank": {
            "ortg": 21,
            "drtg": 18,
            "ptsPg": 7,
            "oppPtsPg": 24,
            "tovPg": 22,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 112.6,
            "drtg": 106,
            "ptsPg": 113.5,
            "oppPtsPg": 106,
            "tovPg": 15,
            "drebPg": 38.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 5,
            "ptsPg": 14,
            "oppPtsPg": 7,
            "tovPg": 17,
            "drebPg": 1
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.1,
            "drtg": 109.5,
            "ptsPg": 117.7,
            "oppPtsPg": 108.3,
            "tovPg": 15,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 12,
            "ptsPg": 11,
            "oppPtsPg": 13,
            "tovPg": 18,
            "drebPg": 13
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 112.8,
            "drtg": 128.7,
            "ptsPg": 111,
            "oppPtsPg": 133,
            "tovPg": 14.5,
            "drebPg": 29
          },
          "rank": {
            "ortg": 13,
            "drtg": 29,
            "ptsPg": 16,
            "oppPtsPg": 30,
            "tovPg": 14,
            "drebPg": 20
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 119.8,
            "drtg": 114.6,
            "ptsPg": 118.5,
            "oppPtsPg": 114,
            "tovPg": 13.5,
            "drebPg": 27.5
          },
          "rank": {
            "ortg": 6,
            "drtg": 22,
            "ptsPg": 10,
            "oppPtsPg": 18,
            "tovPg": 12,
            "drebPg": 26
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 112.3,
            "drtg": 108.7,
            "ptsPg": 119,
            "oppPtsPg": 117,
            "tovPg": 12.7,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 15,
            "drtg": 9,
            "ptsPg": 8,
            "oppPtsPg": 22,
            "tovPg": 8,
            "drebPg": 8
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113.1,
            "drtg": 110.2,
            "ptsPg": 106,
            "oppPtsPg": 103.5,
            "tovPg": 8.5,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 12,
            "drtg": 13,
            "ptsPg": 23,
            "oppPtsPg": 6,
            "tovPg": 1,
            "drebPg": 21
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 122,
            "drtg": 109.1,
            "ptsPg": 119.5,
            "oppPtsPg": 107,
            "tovPg": 10,
            "drebPg": 32
          },
          "rank": {
            "ortg": 3,
            "drtg": 11,
            "ptsPg": 6,
            "oppPtsPg": 9,
            "tovPg": 2,
            "drebPg": 14
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 112.2,
            "drtg": 109,
            "ptsPg": 109.5,
            "oppPtsPg": 103,
            "tovPg": 17,
            "drebPg": 34
          },
          "rank": {
            "ortg": 16,
            "drtg": 10,
            "ptsPg": 18,
            "oppPtsPg": 5,
            "tovPg": 26,
            "drebPg": 7
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 100.8,
            "drtg": 116.2,
            "ptsPg": 96.5,
            "oppPtsPg": 114,
            "tovPg": 14.5,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 28,
            "drtg": 23,
            "ptsPg": 30,
            "oppPtsPg": 19,
            "tovPg": 15,
            "drebPg": 16
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 116.4,
            "drtg": 134.4,
            "ptsPg": 111.5,
            "oppPtsPg": 127,
            "tovPg": 12,
            "drebPg": 23.5
          },
          "rank": {
            "ortg": 9,
            "drtg": 30,
            "ptsPg": 15,
            "oppPtsPg": 26,
            "tovPg": 6,
            "drebPg": 30
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 99,
            "drtg": 121.6,
            "ptsPg": 104.5,
            "oppPtsPg": 125,
            "tovPg": 21.5,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 29,
            "drtg": 26,
            "ptsPg": 24,
            "oppPtsPg": 25,
            "tovPg": 29,
            "drebPg": 22
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 105,
            "drtg": 107.8,
            "ptsPg": 109.5,
            "oppPtsPg": 114,
            "tovPg": 16.5,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 24,
            "drtg": 6,
            "ptsPg": 19,
            "oppPtsPg": 20,
            "tovPg": 23,
            "drebPg": 10
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 101.8,
            "drtg": 98.2,
            "ptsPg": 101.3,
            "oppPtsPg": 97,
            "tovPg": 12.7,
            "drebPg": 38
          },
          "rank": {
            "ortg": 27,
            "drtg": 2,
            "ptsPg": 27,
            "oppPtsPg": 3,
            "tovPg": 9,
            "drebPg": 2
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.6,
            "drtg": 117,
            "ptsPg": 119,
            "oppPtsPg": 115.3,
            "tovPg": 12.3,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 24,
            "ptsPg": 9,
            "oppPtsPg": 21,
            "tovPg": 7,
            "drebPg": 18
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 110.9,
            "drtg": 119.5,
            "ptsPg": 121.5,
            "oppPtsPg": 128,
            "tovPg": 22.5,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 18,
            "drtg": 25,
            "ptsPg": 5,
            "oppPtsPg": 28,
            "tovPg": 30,
            "drebPg": 17
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 102.3,
            "drtg": 101.9,
            "ptsPg": 98,
            "oppPtsPg": 100.5,
            "tovPg": 15,
            "drebPg": 36.5
          },
          "rank": {
            "ortg": 26,
            "drtg": 4,
            "ptsPg": 28,
            "oppPtsPg": 4,
            "tovPg": 19,
            "drebPg": 3
          }
        }
      ]
    },
    {
      "matchupPeriodId": 9,
      "label": "Woche 9",
      "throughDate": "2026-12-20",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 28,
          "values": {
            "ortg": 110,
            "drtg": 109.4,
            "ptsPg": 113.7,
            "oppPtsPg": 111.8,
            "tovPg": 14.4,
            "drebPg": 31.6
          },
          "rank": {
            "ortg": 23,
            "drtg": 7,
            "ptsPg": 12,
            "oppPtsPg": 14,
            "tovPg": 16,
            "drebPg": 15
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 30,
          "values": {
            "ortg": 114.5,
            "drtg": 105.8,
            "ptsPg": 113.2,
            "oppPtsPg": 103.8,
            "tovPg": 13.8,
            "drebPg": 32
          },
          "rank": {
            "ortg": 4,
            "drtg": 1,
            "ptsPg": 16,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 12
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 28,
          "values": {
            "ortg": 110.4,
            "drtg": 115.9,
            "ptsPg": 110.5,
            "oppPtsPg": 115.6,
            "tovPg": 16.4,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 27,
            "ptsPg": 23,
            "oppPtsPg": 21,
            "tovPg": 29,
            "drebPg": 25
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 27,
          "values": {
            "ortg": 107.3,
            "drtg": 113.4,
            "ptsPg": 103.8,
            "oppPtsPg": 108.9,
            "tovPg": 16.1,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 29,
            "drtg": 19,
            "ptsPg": 30,
            "oppPtsPg": 7,
            "tovPg": 27,
            "drebPg": 21
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 28,
          "values": {
            "ortg": 111.5,
            "drtg": 114.6,
            "ptsPg": 114.7,
            "oppPtsPg": 118.9,
            "tovPg": 15.4,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 20,
            "drtg": 25,
            "ptsPg": 9,
            "oppPtsPg": 28,
            "tovPg": 23,
            "drebPg": 22
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 29,
          "values": {
            "ortg": 113.8,
            "drtg": 116.3,
            "ptsPg": 115.3,
            "oppPtsPg": 117.6,
            "tovPg": 13.9,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 9,
            "drtg": 28,
            "ptsPg": 5,
            "oppPtsPg": 26,
            "tovPg": 13,
            "drebPg": 13
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 27,
          "values": {
            "ortg": 113.7,
            "drtg": 111.1,
            "ptsPg": 113.7,
            "oppPtsPg": 111.7,
            "tovPg": 14.3,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 10,
            "drtg": 13,
            "ptsPg": 13,
            "oppPtsPg": 13,
            "tovPg": 15,
            "drebPg": 24
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 26,
          "values": {
            "ortg": 114,
            "drtg": 114.5,
            "ptsPg": 115.1,
            "oppPtsPg": 116.1,
            "tovPg": 13.3,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 8,
            "drtg": 22,
            "ptsPg": 7,
            "oppPtsPg": 24,
            "tovPg": 7,
            "drebPg": 17
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 28,
          "values": {
            "ortg": 112.6,
            "drtg": 108.6,
            "ptsPg": 111,
            "oppPtsPg": 107.3,
            "tovPg": 13.6,
            "drebPg": 30
          },
          "rank": {
            "ortg": 14,
            "drtg": 4,
            "ptsPg": 21,
            "oppPtsPg": 4,
            "tovPg": 10,
            "drebPg": 27
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 28,
          "values": {
            "ortg": 112.6,
            "drtg": 112.8,
            "ptsPg": 113.2,
            "oppPtsPg": 113.2,
            "tovPg": 16.1,
            "drebPg": 31
          },
          "rank": {
            "ortg": 15,
            "drtg": 17,
            "ptsPg": 17,
            "oppPtsPg": 17,
            "tovPg": 28,
            "drebPg": 19
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 29,
          "values": {
            "ortg": 119.5,
            "drtg": 109.9,
            "ptsPg": 118,
            "oppPtsPg": 109.4,
            "tovPg": 13.6,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 1,
            "drtg": 8,
            "ptsPg": 2,
            "oppPtsPg": 8,
            "tovPg": 11,
            "drebPg": 14
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 28,
          "values": {
            "ortg": 113.1,
            "drtg": 112.1,
            "ptsPg": 114.1,
            "oppPtsPg": 113.9,
            "tovPg": 13.1,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 13,
            "drtg": 14,
            "ptsPg": 10,
            "oppPtsPg": 19,
            "tovPg": 6,
            "drebPg": 11
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 27,
          "values": {
            "ortg": 108.1,
            "drtg": 114.3,
            "ptsPg": 108.9,
            "oppPtsPg": 115.7,
            "tovPg": 15.7,
            "drebPg": 30.2
          },
          "rank": {
            "ortg": 28,
            "drtg": 21,
            "ptsPg": 26,
            "oppPtsPg": 23,
            "tovPg": 25,
            "drebPg": 26
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 28,
          "values": {
            "ortg": 116.8,
            "drtg": 110.4,
            "ptsPg": 117.7,
            "oppPtsPg": 111.9,
            "tovPg": 15.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 2,
            "drtg": 9,
            "ptsPg": 3,
            "oppPtsPg": 15,
            "tovPg": 22,
            "drebPg": 28
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 30,
          "values": {
            "ortg": 114.8,
            "drtg": 110.4,
            "ptsPg": 115.1,
            "oppPtsPg": 109.5,
            "tovPg": 15,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 3,
            "drtg": 10,
            "ptsPg": 8,
            "oppPtsPg": 9,
            "tovPg": 18,
            "drebPg": 5
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 28,
          "values": {
            "ortg": 114.3,
            "drtg": 112.6,
            "ptsPg": 118.5,
            "oppPtsPg": 115.6,
            "tovPg": 14.2,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 6,
            "drtg": 15,
            "ptsPg": 1,
            "oppPtsPg": 22,
            "tovPg": 14,
            "drebPg": 9
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 30,
          "values": {
            "ortg": 108.9,
            "drtg": 118.4,
            "ptsPg": 109.8,
            "oppPtsPg": 120.5,
            "tovPg": 15.2,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 26,
            "drtg": 30,
            "ptsPg": 24,
            "oppPtsPg": 30,
            "tovPg": 21,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 29,
          "values": {
            "ortg": 114.3,
            "drtg": 106.3,
            "ptsPg": 116,
            "oppPtsPg": 108.5,
            "tovPg": 15,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 7,
            "drtg": 3,
            "ptsPg": 4,
            "oppPtsPg": 5,
            "tovPg": 19,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 30,
          "values": {
            "ortg": 109.6,
            "drtg": 115.5,
            "ptsPg": 113.6,
            "oppPtsPg": 119.5,
            "tovPg": 14.4,
            "drebPg": 31
          },
          "rank": {
            "ortg": 24,
            "drtg": 26,
            "ptsPg": 14,
            "oppPtsPg": 29,
            "tovPg": 17,
            "drebPg": 20
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 28,
          "values": {
            "ortg": 111.8,
            "drtg": 109.2,
            "ptsPg": 109.4,
            "oppPtsPg": 106.6,
            "tovPg": 12.7,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 18,
            "drtg": 5,
            "ptsPg": 25,
            "oppPtsPg": 3,
            "tovPg": 5,
            "drebPg": 4
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 28,
          "values": {
            "ortg": 113.4,
            "drtg": 110.8,
            "ptsPg": 113.3,
            "oppPtsPg": 110.7,
            "tovPg": 11.5,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 12,
            "drtg": 11,
            "ptsPg": 15,
            "oppPtsPg": 11,
            "tovPg": 1,
            "drebPg": 6
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 27,
          "values": {
            "ortg": 110.9,
            "drtg": 110.8,
            "ptsPg": 108.4,
            "oppPtsPg": 108.7,
            "tovPg": 15.1,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 21,
            "drtg": 12,
            "ptsPg": 28,
            "oppPtsPg": 6,
            "tovPg": 20,
            "drebPg": 8
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 28,
          "values": {
            "ortg": 112.1,
            "drtg": 112.6,
            "ptsPg": 111.3,
            "oppPtsPg": 112.1,
            "tovPg": 11.5,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 17,
            "drtg": 16,
            "ptsPg": 20,
            "oppPtsPg": 16,
            "tovPg": 2,
            "drebPg": 18
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 28,
          "values": {
            "ortg": 113.7,
            "drtg": 113.8,
            "ptsPg": 112.9,
            "oppPtsPg": 113.7,
            "tovPg": 13.3,
            "drebPg": 29.6
          },
          "rank": {
            "ortg": 11,
            "drtg": 20,
            "ptsPg": 18,
            "oppPtsPg": 18,
            "tovPg": 8,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 28,
          "values": {
            "ortg": 111.8,
            "drtg": 109.3,
            "ptsPg": 113.8,
            "oppPtsPg": 110.4,
            "tovPg": 15.8,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 19,
            "drtg": 6,
            "ptsPg": 11,
            "oppPtsPg": 10,
            "tovPg": 26,
            "drebPg": 3
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 27,
          "values": {
            "ortg": 105.8,
            "drtg": 117,
            "ptsPg": 106.8,
            "oppPtsPg": 118.1,
            "tovPg": 15.4,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 30,
            "drtg": 29,
            "ptsPg": 29,
            "oppPtsPg": 27,
            "tovPg": 24,
            "drebPg": 23
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 31,
          "values": {
            "ortg": 114.4,
            "drtg": 106.1,
            "ptsPg": 115.2,
            "oppPtsPg": 105.9,
            "tovPg": 12.1,
            "drebPg": 35.1
          },
          "rank": {
            "ortg": 5,
            "drtg": 2,
            "ptsPg": 6,
            "oppPtsPg": 2,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 28,
          "values": {
            "ortg": 112.3,
            "drtg": 113.2,
            "ptsPg": 111.9,
            "oppPtsPg": 111.5,
            "tovPg": 12.6,
            "drebPg": 27.8
          },
          "rank": {
            "ortg": 16,
            "drtg": 18,
            "ptsPg": 19,
            "oppPtsPg": 12,
            "tovPg": 4,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 30,
          "values": {
            "ortg": 108.3,
            "drtg": 114.5,
            "ptsPg": 110.8,
            "oppPtsPg": 117.4,
            "tovPg": 16.7,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 27,
            "drtg": 23,
            "ptsPg": 22,
            "oppPtsPg": 25,
            "tovPg": 30,
            "drebPg": 7
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 29,
          "values": {
            "ortg": 109.1,
            "drtg": 114.5,
            "ptsPg": 108.8,
            "oppPtsPg": 115.2,
            "tovPg": 13.5,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 25,
            "drtg": 24,
            "ptsPg": 27,
            "oppPtsPg": 20,
            "tovPg": 9,
            "drebPg": 10
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 108.9,
            "drtg": 113.3,
            "ptsPg": 109.3,
            "oppPtsPg": 112.5,
            "tovPg": 12.8,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 24,
            "drtg": 17,
            "ptsPg": 22,
            "oppPtsPg": 14,
            "tovPg": 7,
            "drebPg": 22
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 126.8,
            "drtg": 111.2,
            "ptsPg": 128.8,
            "oppPtsPg": 115.3,
            "tovPg": 13.5,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 1,
            "drtg": 10,
            "ptsPg": 1,
            "oppPtsPg": 20,
            "tovPg": 12,
            "drebPg": 4
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.1,
            "drtg": 111.5,
            "ptsPg": 107,
            "oppPtsPg": 108.3,
            "tovPg": 15.3,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 23,
            "drtg": 12,
            "ptsPg": 25,
            "oppPtsPg": 5,
            "tovPg": 23,
            "drebPg": 19
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 118.6,
            "drtg": 107.7,
            "ptsPg": 112,
            "oppPtsPg": 103.3,
            "tovPg": 14.3,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 6,
            "drtg": 4,
            "ptsPg": 16,
            "oppPtsPg": 1,
            "tovPg": 17,
            "drebPg": 5
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.6,
            "drtg": 110.3,
            "ptsPg": 117.3,
            "oppPtsPg": 114,
            "tovPg": 14.3,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 9,
            "drtg": 8,
            "ptsPg": 7,
            "oppPtsPg": 17,
            "tovPg": 18,
            "drebPg": 12
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 120.4,
            "drtg": 115.9,
            "ptsPg": 117.8,
            "oppPtsPg": 115.5,
            "tovPg": 13.5,
            "drebPg": 31
          },
          "rank": {
            "ortg": 4,
            "drtg": 21,
            "ptsPg": 5,
            "oppPtsPg": 21,
            "tovPg": 13,
            "drebPg": 14
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 124.3,
            "drtg": 114.6,
            "ptsPg": 119.8,
            "oppPtsPg": 110,
            "tovPg": 13,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 2,
            "drtg": 19,
            "ptsPg": 3,
            "oppPtsPg": 10,
            "tovPg": 8,
            "drebPg": 16
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.5,
            "drtg": 112.8,
            "ptsPg": 113.7,
            "oppPtsPg": 115.7,
            "tovPg": 16.3,
            "drebPg": 32
          },
          "rank": {
            "ortg": 21,
            "drtg": 15,
            "ptsPg": 14,
            "oppPtsPg": 22,
            "tovPg": 27,
            "drebPg": 10
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 113,
            "drtg": 117.9,
            "ptsPg": 111.8,
            "oppPtsPg": 113.8,
            "tovPg": 15.5,
            "drebPg": 28
          },
          "rank": {
            "ortg": 15,
            "drtg": 23,
            "ptsPg": 18,
            "oppPtsPg": 16,
            "tovPg": 25,
            "drebPg": 23
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.9,
            "drtg": 121,
            "ptsPg": 115.8,
            "oppPtsPg": 120,
            "tovPg": 16,
            "drebPg": 28
          },
          "rank": {
            "ortg": 11,
            "drtg": 28,
            "ptsPg": 11,
            "oppPtsPg": 27,
            "tovPg": 26,
            "drebPg": 24
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 114.9,
            "drtg": 106.8,
            "ptsPg": 116.5,
            "oppPtsPg": 109,
            "tovPg": 13.5,
            "drebPg": 34
          },
          "rank": {
            "ortg": 12,
            "drtg": 3,
            "ptsPg": 10,
            "oppPtsPg": 7,
            "tovPg": 14,
            "drebPg": 3
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121.9,
            "drtg": 113.1,
            "ptsPg": 120.3,
            "oppPtsPg": 112.7,
            "tovPg": 13,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 3,
            "drtg": 16,
            "ptsPg": 2,
            "oppPtsPg": 15,
            "tovPg": 9,
            "drebPg": 17
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 104.6,
            "drtg": 119.3,
            "ptsPg": 105.3,
            "oppPtsPg": 119.3,
            "tovPg": 12.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 30,
            "drtg": 25,
            "ptsPg": 29,
            "oppPtsPg": 26,
            "tovPg": 5,
            "drebPg": 20
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 118.8,
            "drtg": 111.3,
            "ptsPg": 119.3,
            "oppPtsPg": 110.8,
            "tovPg": 14.8,
            "drebPg": 31
          },
          "rank": {
            "ortg": 5,
            "drtg": 11,
            "ptsPg": 4,
            "oppPtsPg": 11,
            "tovPg": 20,
            "drebPg": 15
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112,
            "drtg": 120.7,
            "ptsPg": 112,
            "oppPtsPg": 117.8,
            "tovPg": 16.8,
            "drebPg": 26.3
          },
          "rank": {
            "ortg": 18,
            "drtg": 27,
            "ptsPg": 17,
            "oppPtsPg": 24,
            "tovPg": 29,
            "drebPg": 27
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.3,
            "drtg": 107.9,
            "ptsPg": 116.8,
            "oppPtsPg": 111.5,
            "tovPg": 15,
            "drebPg": 32.8
          },
          "rank": {
            "ortg": 17,
            "drtg": 5,
            "ptsPg": 9,
            "oppPtsPg": 13,
            "tovPg": 21,
            "drebPg": 8
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.1,
            "drtg": 118.4,
            "ptsPg": 107.3,
            "oppPtsPg": 119,
            "tovPg": 15,
            "drebPg": 25.5
          },
          "rank": {
            "ortg": 28,
            "drtg": 24,
            "ptsPg": 24,
            "oppPtsPg": 25,
            "tovPg": 22,
            "drebPg": 29
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 116.3,
            "drtg": 119.5,
            "ptsPg": 117.7,
            "oppPtsPg": 122.3,
            "tovPg": 14.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 10,
            "drtg": 26,
            "ptsPg": 6,
            "oppPtsPg": 29,
            "tovPg": 19,
            "drebPg": 18
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 107.3,
            "drtg": 115.3,
            "ptsPg": 106,
            "oppPtsPg": 114.3,
            "tovPg": 12.5,
            "drebPg": 27.5
          },
          "rank": {
            "ortg": 26,
            "drtg": 20,
            "ptsPg": 27,
            "oppPtsPg": 18,
            "tovPg": 6,
            "drebPg": 26
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.7,
            "drtg": 110.4,
            "ptsPg": 110.7,
            "oppPtsPg": 109.3,
            "tovPg": 13.3,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 9,
            "ptsPg": 19,
            "oppPtsPg": 8,
            "tovPg": 11,
            "drebPg": 6
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 118.5,
            "drtg": 113.9,
            "ptsPg": 114,
            "oppPtsPg": 111,
            "tovPg": 11.7,
            "drebPg": 26.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 18,
            "ptsPg": 12,
            "oppPtsPg": 12,
            "tovPg": 2,
            "drebPg": 28
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 113.7,
            "drtg": 110,
            "ptsPg": 109.3,
            "oppPtsPg": 106.8,
            "tovPg": 13.5,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 7,
            "ptsPg": 23,
            "oppPtsPg": 4,
            "tovPg": 15,
            "drebPg": 9
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 114.3,
            "drtg": 124.5,
            "ptsPg": 106,
            "oppPtsPg": 120.5,
            "tovPg": 10,
            "drebPg": 20
          },
          "rank": {
            "ortg": 13,
            "drtg": 29,
            "ptsPg": 28,
            "oppPtsPg": 28,
            "tovPg": 1,
            "drebPg": 30
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 118.5,
            "drtg": 105.7,
            "ptsPg": 117,
            "oppPtsPg": 105.8,
            "tovPg": 13,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 2,
            "ptsPg": 8,
            "oppPtsPg": 3,
            "tovPg": 10,
            "drebPg": 11
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 113,
            "drtg": 108.1,
            "ptsPg": 112.7,
            "oppPtsPg": 109.3,
            "tovPg": 18.7,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 16,
            "drtg": 6,
            "ptsPg": 15,
            "oppPtsPg": 9,
            "tovPg": 30,
            "drebPg": 7
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.3,
            "drtg": 112.1,
            "ptsPg": 110.7,
            "oppPtsPg": 114.7,
            "tovPg": 14,
            "drebPg": 35
          },
          "rank": {
            "ortg": 20,
            "drtg": 13,
            "ptsPg": 20,
            "oppPtsPg": 19,
            "tovPg": 16,
            "drebPg": 1
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.4,
            "drtg": 104,
            "ptsPg": 109.8,
            "oppPtsPg": 103.3,
            "tovPg": 12,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 1,
            "ptsPg": 21,
            "oppPtsPg": 2,
            "tovPg": 3,
            "drebPg": 2
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106,
            "drtg": 112.1,
            "ptsPg": 103.8,
            "oppPtsPg": 108.5,
            "tovPg": 12,
            "drebPg": 28
          },
          "rank": {
            "ortg": 29,
            "drtg": 14,
            "ptsPg": 30,
            "oppPtsPg": 6,
            "tovPg": 4,
            "drebPg": 25
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 107.4,
            "drtg": 124.7,
            "ptsPg": 113.8,
            "oppPtsPg": 128.3,
            "tovPg": 16.5,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 25,
            "drtg": 30,
            "ptsPg": 13,
            "oppPtsPg": 30,
            "tovPg": 28,
            "drebPg": 13
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.7,
            "drtg": 117,
            "ptsPg": 106.8,
            "oppPtsPg": 115.8,
            "tovPg": 15.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 27,
            "drtg": 22,
            "ptsPg": 26,
            "oppPtsPg": 23,
            "tovPg": 24,
            "drebPg": 21
          }
        }
      ]
    },
    {
      "matchupPeriodId": 10,
      "label": "Woche 10",
      "throughDate": "2026-12-27",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 31,
          "values": {
            "ortg": 110.5,
            "drtg": 110.2,
            "ptsPg": 113.4,
            "oppPtsPg": 112.1,
            "tovPg": 13.9,
            "drebPg": 31.9
          },
          "rank": {
            "ortg": 21,
            "drtg": 10,
            "ptsPg": 13,
            "oppPtsPg": 14,
            "tovPg": 13,
            "drebPg": 15
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 32,
          "values": {
            "ortg": 114.4,
            "drtg": 104.7,
            "ptsPg": 113.5,
            "oppPtsPg": 103.3,
            "tovPg": 13.8,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 1,
            "ptsPg": 11,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 9
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 32,
          "values": {
            "ortg": 110.2,
            "drtg": 114.8,
            "ptsPg": 109.8,
            "oppPtsPg": 114.1,
            "tovPg": 16.2,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 22,
            "drtg": 25,
            "ptsPg": 23,
            "oppPtsPg": 20,
            "tovPg": 29,
            "drebPg": 25
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 31,
          "values": {
            "ortg": 109.8,
            "drtg": 114,
            "ptsPg": 105.8,
            "oppPtsPg": 109.1,
            "tovPg": 15.6,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 23,
            "drtg": 19,
            "ptsPg": 30,
            "oppPtsPg": 8,
            "tovPg": 25,
            "drebPg": 19
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 31,
          "values": {
            "ortg": 112.4,
            "drtg": 114.5,
            "ptsPg": 115.5,
            "oppPtsPg": 118.7,
            "tovPg": 15.1,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 15,
            "drtg": 22,
            "ptsPg": 6,
            "oppPtsPg": 28,
            "tovPg": 19,
            "drebPg": 17
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 32,
          "values": {
            "ortg": 114.6,
            "drtg": 115.4,
            "ptsPg": 115.6,
            "oppPtsPg": 116.4,
            "tovPg": 13.6,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 6,
            "drtg": 28,
            "ptsPg": 5,
            "oppPtsPg": 24,
            "tovPg": 10,
            "drebPg": 10
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 30,
          "values": {
            "ortg": 114.9,
            "drtg": 111.7,
            "ptsPg": 114.4,
            "oppPtsPg": 111.8,
            "tovPg": 14.6,
            "drebPg": 30.6
          },
          "rank": {
            "ortg": 5,
            "drtg": 13,
            "ptsPg": 10,
            "oppPtsPg": 12,
            "tovPg": 17,
            "drebPg": 23
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 30,
          "values": {
            "ortg": 115.2,
            "drtg": 112.6,
            "ptsPg": 116.4,
            "oppPtsPg": 114.2,
            "tovPg": 13,
            "drebPg": 32
          },
          "rank": {
            "ortg": 3,
            "drtg": 15,
            "ptsPg": 4,
            "oppPtsPg": 21,
            "tovPg": 6,
            "drebPg": 14
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 32,
          "values": {
            "ortg": 112.9,
            "drtg": 109.5,
            "ptsPg": 111.2,
            "oppPtsPg": 107.9,
            "tovPg": 13.2,
            "drebPg": 29.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 6,
            "ptsPg": 20,
            "oppPtsPg": 4,
            "tovPg": 7,
            "drebPg": 28
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 32,
          "values": {
            "ortg": 112.3,
            "drtg": 113.2,
            "ptsPg": 112.8,
            "oppPtsPg": 113.5,
            "tovPg": 15.8,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 16,
            "drtg": 17,
            "ptsPg": 15,
            "oppPtsPg": 18,
            "tovPg": 27,
            "drebPg": 22
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 31,
          "values": {
            "ortg": 119.2,
            "drtg": 109.8,
            "ptsPg": 117.7,
            "oppPtsPg": 109.4,
            "tovPg": 13.6,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 1,
            "drtg": 8,
            "ptsPg": 1,
            "oppPtsPg": 9,
            "tovPg": 11,
            "drebPg": 13
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 32,
          "values": {
            "ortg": 113,
            "drtg": 111.7,
            "ptsPg": 113.5,
            "oppPtsPg": 113.1,
            "tovPg": 13.4,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 13,
            "drtg": 14,
            "ptsPg": 12,
            "oppPtsPg": 17,
            "tovPg": 9,
            "drebPg": 7
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 31,
          "values": {
            "ortg": 107.5,
            "drtg": 114.5,
            "ptsPg": 108.4,
            "oppPtsPg": 116.1,
            "tovPg": 15.6,
            "drebPg": 30.6
          },
          "rank": {
            "ortg": 29,
            "drtg": 23,
            "ptsPg": 28,
            "oppPtsPg": 23,
            "tovPg": 26,
            "drebPg": 24
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 32,
          "values": {
            "ortg": 116.1,
            "drtg": 111.1,
            "ptsPg": 116.5,
            "oppPtsPg": 112.4,
            "tovPg": 15.3,
            "drebPg": 29.8
          },
          "rank": {
            "ortg": 2,
            "drtg": 11,
            "ptsPg": 3,
            "oppPtsPg": 16,
            "tovPg": 23,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 34,
          "values": {
            "ortg": 115,
            "drtg": 109.5,
            "ptsPg": 115.2,
            "oppPtsPg": 108.5,
            "tovPg": 15.1,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 4,
            "drtg": 7,
            "ptsPg": 7,
            "oppPtsPg": 6,
            "tovPg": 20,
            "drebPg": 4
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 32,
          "values": {
            "ortg": 113.8,
            "drtg": 114.6,
            "ptsPg": 117.6,
            "oppPtsPg": 117.6,
            "tovPg": 14.1,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 10,
            "drtg": 24,
            "ptsPg": 2,
            "oppPtsPg": 26,
            "tovPg": 15,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 33,
          "values": {
            "ortg": 108,
            "drtg": 118.1,
            "ptsPg": 108.7,
            "oppPtsPg": 119.7,
            "tovPg": 15.1,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 28,
            "drtg": 30,
            "ptsPg": 27,
            "oppPtsPg": 30,
            "tovPg": 21,
            "drebPg": 18
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 33,
          "values": {
            "ortg": 113.3,
            "drtg": 106.6,
            "ptsPg": 114.9,
            "oppPtsPg": 108.5,
            "tovPg": 15,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 3,
            "ptsPg": 8,
            "oppPtsPg": 7,
            "tovPg": 18,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 33,
          "values": {
            "ortg": 108.9,
            "drtg": 115.3,
            "ptsPg": 112.3,
            "oppPtsPg": 118.5,
            "tovPg": 14.3,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 27,
            "drtg": 27,
            "ptsPg": 17,
            "oppPtsPg": 27,
            "tovPg": 16,
            "drebPg": 20
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 32,
          "values": {
            "ortg": 111.6,
            "drtg": 109.3,
            "ptsPg": 108.8,
            "oppPtsPg": 106.8,
            "tovPg": 12.7,
            "drebPg": 32.9
          },
          "rank": {
            "ortg": 19,
            "drtg": 5,
            "ptsPg": 26,
            "oppPtsPg": 3,
            "tovPg": 4,
            "drebPg": 5
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 32,
          "values": {
            "ortg": 114,
            "drtg": 111.2,
            "ptsPg": 113.4,
            "oppPtsPg": 110.4,
            "tovPg": 11.8,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 9,
            "drtg": 12,
            "ptsPg": 14,
            "oppPtsPg": 10,
            "tovPg": 2,
            "drebPg": 6
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 31,
          "values": {
            "ortg": 111.7,
            "drtg": 109.9,
            "ptsPg": 109.2,
            "oppPtsPg": 107.9,
            "tovPg": 15.2,
            "drebPg": 32.4
          },
          "rank": {
            "ortg": 18,
            "drtg": 9,
            "ptsPg": 24,
            "oppPtsPg": 5,
            "tovPg": 22,
            "drebPg": 8
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 32,
          "values": {
            "ortg": 112.1,
            "drtg": 112.9,
            "ptsPg": 111,
            "oppPtsPg": 112.3,
            "tovPg": 11.5,
            "drebPg": 30.9
          },
          "rank": {
            "ortg": 17,
            "drtg": 16,
            "ptsPg": 21,
            "oppPtsPg": 15,
            "tovPg": 1,
            "drebPg": 21
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 31,
          "values": {
            "ortg": 113.1,
            "drtg": 114.3,
            "ptsPg": 111.9,
            "oppPtsPg": 113.7,
            "tovPg": 13.3,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 12,
            "drtg": 20,
            "ptsPg": 18,
            "oppPtsPg": 19,
            "tovPg": 8,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 32,
          "values": {
            "ortg": 109.6,
            "drtg": 109,
            "ptsPg": 112.4,
            "oppPtsPg": 110.6,
            "tovPg": 15.9,
            "drebPg": 33.4
          },
          "rank": {
            "ortg": 24,
            "drtg": 4,
            "ptsPg": 16,
            "oppPtsPg": 11,
            "tovPg": 28,
            "drebPg": 3
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 30,
          "values": {
            "ortg": 106.1,
            "drtg": 117.8,
            "ptsPg": 107.1,
            "oppPtsPg": 118.8,
            "tovPg": 15.3,
            "drebPg": 30.4
          },
          "rank": {
            "ortg": 30,
            "drtg": 29,
            "ptsPg": 29,
            "oppPtsPg": 29,
            "tovPg": 24,
            "drebPg": 26
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 35,
          "values": {
            "ortg": 114.2,
            "drtg": 105.3,
            "ptsPg": 114.5,
            "oppPtsPg": 104.6,
            "tovPg": 12.2,
            "drebPg": 35.2
          },
          "rank": {
            "ortg": 8,
            "drtg": 2,
            "ptsPg": 9,
            "oppPtsPg": 2,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 31,
          "values": {
            "ortg": 111,
            "drtg": 113.5,
            "ptsPg": 110.4,
            "oppPtsPg": 111.8,
            "tovPg": 12.8,
            "drebPg": 27.7
          },
          "rank": {
            "ortg": 20,
            "drtg": 18,
            "ptsPg": 22,
            "oppPtsPg": 13,
            "tovPg": 5,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 33,
          "values": {
            "ortg": 109.4,
            "drtg": 114.8,
            "ptsPg": 111.8,
            "oppPtsPg": 117.3,
            "tovPg": 16.3,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 25,
            "drtg": 26,
            "ptsPg": 19,
            "oppPtsPg": 25,
            "tovPg": 30,
            "drebPg": 12
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 33,
          "values": {
            "ortg": 109.2,
            "drtg": 114.4,
            "ptsPg": 109.2,
            "oppPtsPg": 115.2,
            "tovPg": 13.9,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 26,
            "drtg": 21,
            "ptsPg": 25,
            "oppPtsPg": 22,
            "tovPg": 14,
            "drebPg": 11
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 115.6,
            "drtg": 118,
            "ptsPg": 110.7,
            "oppPtsPg": 115,
            "tovPg": 9.3,
            "drebPg": 34.7
          },
          "rank": {
            "ortg": 11,
            "drtg": 25,
            "ptsPg": 15,
            "oppPtsPg": 22,
            "tovPg": 1,
            "drebPg": 7
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 114.1,
            "drtg": 88.9,
            "ptsPg": 119,
            "oppPtsPg": 94.5,
            "tovPg": 15,
            "drebPg": 37.5
          },
          "rank": {
            "ortg": 13,
            "drtg": 1,
            "ptsPg": 5,
            "oppPtsPg": 1,
            "tovPg": 22,
            "drebPg": 1
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 108.6,
            "drtg": 107.4,
            "ptsPg": 105.3,
            "oppPtsPg": 103.5,
            "tovPg": 14.8,
            "drebPg": 32
          },
          "rank": {
            "ortg": 23,
            "drtg": 7,
            "ptsPg": 23,
            "oppPtsPg": 6,
            "tovPg": 20,
            "drebPg": 16
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 126.8,
            "drtg": 118.2,
            "ptsPg": 119,
            "oppPtsPg": 110,
            "tovPg": 12,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 1,
            "drtg": 27,
            "ptsPg": 6,
            "oppPtsPg": 14,
            "tovPg": 5,
            "drebPg": 15
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120.3,
            "drtg": 114.1,
            "ptsPg": 123.7,
            "oppPtsPg": 117.7,
            "tovPg": 12.3,
            "drebPg": 35.3
          },
          "rank": {
            "ortg": 5,
            "drtg": 16,
            "ptsPg": 2,
            "oppPtsPg": 27,
            "tovPg": 8,
            "drebPg": 5
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 122.2,
            "drtg": 106.5,
            "ptsPg": 118.3,
            "oppPtsPg": 105.3,
            "tovPg": 11,
            "drebPg": 36
          },
          "rank": {
            "ortg": 4,
            "drtg": 6,
            "ptsPg": 7,
            "oppPtsPg": 7,
            "tovPg": 3,
            "drebPg": 3
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 125.7,
            "drtg": 116.9,
            "ptsPg": 120.7,
            "oppPtsPg": 112.7,
            "tovPg": 18,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 2,
            "drtg": 24,
            "ptsPg": 4,
            "oppPtsPg": 18,
            "tovPg": 30,
            "drebPg": 20
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 123,
            "drtg": 100,
            "ptsPg": 124.8,
            "oppPtsPg": 102,
            "tovPg": 11.3,
            "drebPg": 36.5
          },
          "rank": {
            "ortg": 3,
            "drtg": 3,
            "ptsPg": 1,
            "oppPtsPg": 4,
            "tovPg": 4,
            "drebPg": 2
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 115.3,
            "drtg": 115.7,
            "ptsPg": 112,
            "oppPtsPg": 112.3,
            "tovPg": 10.5,
            "drebPg": 26
          },
          "rank": {
            "ortg": 12,
            "drtg": 20,
            "ptsPg": 12,
            "oppPtsPg": 17,
            "tovPg": 2,
            "drebPg": 29
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 110,
            "drtg": 116.7,
            "ptsPg": 110,
            "oppPtsPg": 115.5,
            "tovPg": 13,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 22,
            "ptsPg": 17,
            "oppPtsPg": 23,
            "tovPg": 12,
            "drebPg": 23
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 115.7,
            "drtg": 108,
            "ptsPg": 113,
            "oppPtsPg": 108,
            "tovPg": 14.5,
            "drebPg": 35
          },
          "rank": {
            "ortg": 10,
            "drtg": 9,
            "ptsPg": 11,
            "oppPtsPg": 10,
            "tovPg": 19,
            "drebPg": 6
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.2,
            "drtg": 109.1,
            "ptsPg": 109.8,
            "oppPtsPg": 107.5,
            "tovPg": 15.5,
            "drebPg": 34
          },
          "rank": {
            "ortg": 16,
            "drtg": 11,
            "ptsPg": 18,
            "oppPtsPg": 8,
            "tovPg": 24,
            "drebPg": 8
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 103,
            "drtg": 115.4,
            "ptsPg": 104.8,
            "oppPtsPg": 119,
            "tovPg": 14.8,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 26,
            "drtg": 18,
            "ptsPg": 25,
            "oppPtsPg": 28,
            "tovPg": 21,
            "drebPg": 11
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 4,
          "values": {
            "ortg": 111.1,
            "drtg": 116.4,
            "ptsPg": 108.3,
            "oppPtsPg": 116,
            "tovPg": 15,
            "drebPg": 29.3
          },
          "rank": {
            "ortg": 17,
            "drtg": 21,
            "ptsPg": 21,
            "oppPtsPg": 25,
            "tovPg": 23,
            "drebPg": 21
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 116.1,
            "drtg": 102.8,
            "ptsPg": 115.8,
            "oppPtsPg": 101,
            "tovPg": 16,
            "drebPg": 33.3
          },
          "rank": {
            "ortg": 9,
            "drtg": 4,
            "ptsPg": 8,
            "oppPtsPg": 3,
            "tovPg": 27,
            "drebPg": 12
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.8,
            "drtg": 129,
            "ptsPg": 111.5,
            "oppPtsPg": 131.3,
            "tovPg": 13.3,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 20,
            "drtg": 30,
            "ptsPg": 14,
            "oppPtsPg": 30,
            "tovPg": 13,
            "drebPg": 24
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 99.6,
            "drtg": 115.5,
            "ptsPg": 97,
            "oppPtsPg": 111.7,
            "tovPg": 14,
            "drebPg": 28.3
          },
          "rank": {
            "ortg": 28,
            "drtg": 19,
            "ptsPg": 29,
            "oppPtsPg": 16,
            "tovPg": 16,
            "drebPg": 25
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 106.5,
            "drtg": 108.7,
            "ptsPg": 107,
            "oppPtsPg": 108.5,
            "tovPg": 15.5,
            "drebPg": 34
          },
          "rank": {
            "ortg": 25,
            "drtg": 10,
            "ptsPg": 22,
            "oppPtsPg": 12,
            "tovPg": 25,
            "drebPg": 9
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 100.8,
            "drtg": 112.5,
            "ptsPg": 99.3,
            "oppPtsPg": 107.7,
            "tovPg": 13.3,
            "drebPg": 30
          },
          "rank": {
            "ortg": 27,
            "drtg": 13,
            "ptsPg": 28,
            "oppPtsPg": 9,
            "tovPg": 14,
            "drebPg": 19
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 110.3,
            "drtg": 110,
            "ptsPg": 105,
            "oppPtsPg": 108.3,
            "tovPg": 12.8,
            "drebPg": 33
          },
          "rank": {
            "ortg": 18,
            "drtg": 12,
            "ptsPg": 24,
            "oppPtsPg": 11,
            "tovPg": 11,
            "drebPg": 13
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 118.5,
            "drtg": 113.7,
            "ptsPg": 114.5,
            "oppPtsPg": 108.5,
            "tovPg": 13.8,
            "drebPg": 31
          },
          "rank": {
            "ortg": 7,
            "drtg": 14,
            "ptsPg": 9,
            "oppPtsPg": 13,
            "tovPg": 15,
            "drebPg": 18
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 117.1,
            "drtg": 103.7,
            "ptsPg": 114.3,
            "oppPtsPg": 102,
            "tovPg": 15.5,
            "drebPg": 32
          },
          "rank": {
            "ortg": 8,
            "drtg": 5,
            "ptsPg": 10,
            "oppPtsPg": 5,
            "tovPg": 26,
            "drebPg": 17
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.4,
            "drtg": 115,
            "ptsPg": 109.5,
            "oppPtsPg": 113,
            "tovPg": 12,
            "drebPg": 28.8
          },
          "rank": {
            "ortg": 15,
            "drtg": 17,
            "ptsPg": 19,
            "oppPtsPg": 19,
            "tovPg": 6,
            "drebPg": 22
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 107.8,
            "drtg": 118.8,
            "ptsPg": 103.3,
            "oppPtsPg": 113.7,
            "tovPg": 12.7,
            "drebPg": 26
          },
          "rank": {
            "ortg": 24,
            "drtg": 28,
            "ptsPg": 26,
            "oppPtsPg": 20,
            "tovPg": 10,
            "drebPg": 30
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 95.3,
            "drtg": 107.4,
            "ptsPg": 102.3,
            "oppPtsPg": 111.5,
            "tovPg": 16.8,
            "drebPg": 34
          },
          "rank": {
            "ortg": 30,
            "drtg": 8,
            "ptsPg": 27,
            "oppPtsPg": 15,
            "tovPg": 29,
            "drebPg": 10
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.2,
            "drtg": 124.9,
            "ptsPg": 110.3,
            "oppPtsPg": 125,
            "tovPg": 14.3,
            "drebPg": 26.3
          },
          "rank": {
            "ortg": 22,
            "drtg": 29,
            "ptsPg": 16,
            "oppPtsPg": 29,
            "tovPg": 17,
            "drebPg": 27
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 4,
          "values": {
            "ortg": 112.5,
            "drtg": 98.8,
            "ptsPg": 109.3,
            "oppPtsPg": 95,
            "tovPg": 12.5,
            "drebPg": 35.8
          },
          "rank": {
            "ortg": 14,
            "drtg": 2,
            "ptsPg": 20,
            "oppPtsPg": 2,
            "tovPg": 9,
            "drebPg": 4
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 99.2,
            "drtg": 116.8,
            "ptsPg": 96.7,
            "oppPtsPg": 114.7,
            "tovPg": 14.3,
            "drebPg": 26.3
          },
          "rank": {
            "ortg": 29,
            "drtg": 23,
            "ptsPg": 30,
            "oppPtsPg": 21,
            "tovPg": 18,
            "drebPg": 28
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 120.1,
            "drtg": 118.1,
            "ptsPg": 121,
            "oppPtsPg": 116.3,
            "tovPg": 12,
            "drebPg": 28
          },
          "rank": {
            "ortg": 6,
            "drtg": 26,
            "ptsPg": 3,
            "oppPtsPg": 26,
            "tovPg": 7,
            "drebPg": 26
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 4,
          "values": {
            "ortg": 109.7,
            "drtg": 113.8,
            "ptsPg": 112,
            "oppPtsPg": 115.8,
            "tovPg": 16.5,
            "drebPg": 33
          },
          "rank": {
            "ortg": 21,
            "drtg": 15,
            "ptsPg": 13,
            "oppPtsPg": 24,
            "tovPg": 28,
            "drebPg": 14
          }
        }
      ]
    },
    {
      "matchupPeriodId": 11,
      "label": "Woche 11",
      "throughDate": "2027-01-01",
      "cumulative": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 33,
          "values": {
            "ortg": 110.8,
            "drtg": 109.8,
            "ptsPg": 113.8,
            "oppPtsPg": 112,
            "tovPg": 13.7,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 22,
            "drtg": 6,
            "ptsPg": 12,
            "oppPtsPg": 15,
            "tovPg": 11,
            "drebPg": 9
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 35,
          "values": {
            "ortg": 115.2,
            "drtg": 105.3,
            "ptsPg": 114.4,
            "oppPtsPg": 103.7,
            "tovPg": 13.7,
            "drebPg": 32.3
          },
          "rank": {
            "ortg": 5,
            "drtg": 1,
            "ptsPg": 10,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 6
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 34,
          "values": {
            "ortg": 110.9,
            "drtg": 115.2,
            "ptsPg": 110.6,
            "oppPtsPg": 114.3,
            "tovPg": 15.8,
            "drebPg": 30.1
          },
          "rank": {
            "ortg": 21,
            "drtg": 26,
            "ptsPg": 23,
            "oppPtsPg": 21,
            "tovPg": 27,
            "drebPg": 26
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 33,
          "values": {
            "ortg": 109.7,
            "drtg": 113.5,
            "ptsPg": 105.3,
            "oppPtsPg": 108.3,
            "tovPg": 15.4,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 24,
            "drtg": 19,
            "ptsPg": 30,
            "oppPtsPg": 6,
            "tovPg": 24,
            "drebPg": 17
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 33,
          "values": {
            "ortg": 111.7,
            "drtg": 114.3,
            "ptsPg": 114.9,
            "oppPtsPg": 118.4,
            "tovPg": 15.3,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 17,
            "drtg": 21,
            "ptsPg": 6,
            "oppPtsPg": 28,
            "tovPg": 21,
            "drebPg": 18
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 34,
          "values": {
            "ortg": 115.3,
            "drtg": 115.9,
            "ptsPg": 116.3,
            "oppPtsPg": 117.1,
            "tovPg": 13.4,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 3,
            "drtg": 28,
            "ptsPg": 4,
            "oppPtsPg": 23,
            "tovPg": 10,
            "drebPg": 7
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 32,
          "values": {
            "ortg": 115.3,
            "drtg": 111.3,
            "ptsPg": 114.4,
            "oppPtsPg": 111.1,
            "tovPg": 14.5,
            "drebPg": 30.6
          },
          "rank": {
            "ortg": 4,
            "drtg": 12,
            "ptsPg": 11,
            "oppPtsPg": 13,
            "tovPg": 16,
            "drebPg": 25
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 32,
          "values": {
            "ortg": 114.8,
            "drtg": 112.1,
            "ptsPg": 116.1,
            "oppPtsPg": 114.2,
            "tovPg": 13,
            "drebPg": 31.8
          },
          "rank": {
            "ortg": 8,
            "drtg": 14,
            "ptsPg": 5,
            "oppPtsPg": 20,
            "tovPg": 6,
            "drebPg": 14
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 34,
          "values": {
            "ortg": 113.3,
            "drtg": 109,
            "ptsPg": 111.5,
            "oppPtsPg": 107.5,
            "tovPg": 13.1,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 12,
            "drtg": 4,
            "ptsPg": 20,
            "oppPtsPg": 4,
            "tovPg": 8,
            "drebPg": 27
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 34,
          "values": {
            "ortg": 111.9,
            "drtg": 113,
            "ptsPg": 112.4,
            "oppPtsPg": 113.1,
            "tovPg": 15.8,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 16,
            "drtg": 18,
            "ptsPg": 17,
            "oppPtsPg": 17,
            "tovPg": 28,
            "drebPg": 21
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 34,
          "values": {
            "ortg": 118.3,
            "drtg": 110.6,
            "ptsPg": 116.8,
            "oppPtsPg": 110,
            "tovPg": 13.8,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 1,
            "drtg": 10,
            "ptsPg": 2,
            "oppPtsPg": 9,
            "tovPg": 13,
            "drebPg": 15
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 34,
          "values": {
            "ortg": 113.1,
            "drtg": 112.6,
            "ptsPg": 113.6,
            "oppPtsPg": 113.9,
            "tovPg": 13.3,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 13,
            "drtg": 17,
            "ptsPg": 13,
            "oppPtsPg": 19,
            "tovPg": 9,
            "drebPg": 10
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 34,
          "values": {
            "ortg": 107.7,
            "drtg": 115.7,
            "ptsPg": 108.7,
            "oppPtsPg": 117.2,
            "tovPg": 15.5,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 29,
            "drtg": 27,
            "ptsPg": 26,
            "oppPtsPg": 24,
            "tovPg": 26,
            "drebPg": 23
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 34,
          "values": {
            "ortg": 116.5,
            "drtg": 111.2,
            "ptsPg": 116.9,
            "oppPtsPg": 112.4,
            "tovPg": 15.3,
            "drebPg": 29.6
          },
          "rank": {
            "ortg": 2,
            "drtg": 11,
            "ptsPg": 1,
            "oppPtsPg": 16,
            "tovPg": 22,
            "drebPg": 28
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 35,
          "values": {
            "ortg": 114.9,
            "drtg": 110.1,
            "ptsPg": 114.9,
            "oppPtsPg": 108.9,
            "tovPg": 14.8,
            "drebPg": 32.7
          },
          "rank": {
            "ortg": 7,
            "drtg": 8,
            "ptsPg": 7,
            "oppPtsPg": 8,
            "tovPg": 18,
            "drebPg": 4
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 34,
          "values": {
            "ortg": 113.5,
            "drtg": 114.8,
            "ptsPg": 116.8,
            "oppPtsPg": 117.4,
            "tovPg": 14.3,
            "drebPg": 31.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 22,
            "ptsPg": 3,
            "oppPtsPg": 25,
            "tovPg": 15,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 36,
          "values": {
            "ortg": 108.2,
            "drtg": 118.7,
            "ptsPg": 108.4,
            "oppPtsPg": 119.6,
            "tovPg": 14.9,
            "drebPg": 31.1
          },
          "rank": {
            "ortg": 27,
            "drtg": 30,
            "ptsPg": 28,
            "oppPtsPg": 30,
            "tovPg": 19,
            "drebPg": 20
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 35,
          "values": {
            "ortg": 112.9,
            "drtg": 106.7,
            "ptsPg": 114.9,
            "oppPtsPg": 108.7,
            "tovPg": 15.3,
            "drebPg": 33.7
          },
          "rank": {
            "ortg": 15,
            "drtg": 3,
            "ptsPg": 8,
            "oppPtsPg": 7,
            "tovPg": 23,
            "drebPg": 2
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 36,
          "values": {
            "ortg": 108.2,
            "drtg": 115,
            "ptsPg": 111.3,
            "oppPtsPg": 118,
            "tovPg": 14.6,
            "drebPg": 30.8
          },
          "rank": {
            "ortg": 28,
            "drtg": 24,
            "ptsPg": 21,
            "oppPtsPg": 27,
            "tovPg": 17,
            "drebPg": 22
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 34,
          "values": {
            "ortg": 111.7,
            "drtg": 110,
            "ptsPg": 108.8,
            "oppPtsPg": 107.3,
            "tovPg": 12.7,
            "drebPg": 32.6
          },
          "rank": {
            "ortg": 18,
            "drtg": 7,
            "ptsPg": 25,
            "oppPtsPg": 3,
            "tovPg": 4,
            "drebPg": 5
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 34,
          "values": {
            "ortg": 114.4,
            "drtg": 111.3,
            "ptsPg": 113.5,
            "oppPtsPg": 110.2,
            "tovPg": 11.6,
            "drebPg": 32.2
          },
          "rank": {
            "ortg": 9,
            "drtg": 13,
            "ptsPg": 14,
            "oppPtsPg": 10,
            "tovPg": 2,
            "drebPg": 8
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 34,
          "values": {
            "ortg": 111.7,
            "drtg": 110.4,
            "ptsPg": 108.9,
            "oppPtsPg": 108.1,
            "tovPg": 14.9,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 19,
            "drtg": 9,
            "ptsPg": 24,
            "oppPtsPg": 5,
            "tovPg": 20,
            "drebPg": 11
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 35,
          "values": {
            "ortg": 113,
            "drtg": 112.1,
            "ptsPg": 111.7,
            "oppPtsPg": 111.5,
            "tovPg": 11.3,
            "drebPg": 31.2
          },
          "rank": {
            "ortg": 14,
            "drtg": 15,
            "ptsPg": 18,
            "oppPtsPg": 14,
            "tovPg": 1,
            "drebPg": 19
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 34,
          "values": {
            "ortg": 114.1,
            "drtg": 114.2,
            "ptsPg": 112.5,
            "oppPtsPg": 113.3,
            "tovPg": 13,
            "drebPg": 29.2
          },
          "rank": {
            "ortg": 10,
            "drtg": 20,
            "ptsPg": 16,
            "oppPtsPg": 18,
            "tovPg": 7,
            "drebPg": 29
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 33,
          "values": {
            "ortg": 110.4,
            "drtg": 109.2,
            "ptsPg": 113,
            "oppPtsPg": 110.8,
            "tovPg": 15.8,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 23,
            "drtg": 5,
            "ptsPg": 15,
            "oppPtsPg": 12,
            "tovPg": 29,
            "drebPg": 3
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 32,
          "values": {
            "ortg": 105.2,
            "drtg": 118.2,
            "ptsPg": 106.4,
            "oppPtsPg": 119.4,
            "tovPg": 15.4,
            "drebPg": 30.7
          },
          "rank": {
            "ortg": 30,
            "drtg": 29,
            "ptsPg": 29,
            "oppPtsPg": 29,
            "tovPg": 25,
            "drebPg": 24
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 38,
          "values": {
            "ortg": 115,
            "drtg": 105.4,
            "ptsPg": 114.9,
            "oppPtsPg": 104.2,
            "tovPg": 12,
            "drebPg": 35.2
          },
          "rank": {
            "ortg": 6,
            "drtg": 2,
            "ptsPg": 9,
            "oppPtsPg": 2,
            "tovPg": 3,
            "drebPg": 1
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 34,
          "values": {
            "ortg": 111.6,
            "drtg": 112.3,
            "ptsPg": 111,
            "oppPtsPg": 110.5,
            "tovPg": 12.7,
            "drebPg": 28.2
          },
          "rank": {
            "ortg": 20,
            "drtg": 16,
            "ptsPg": 22,
            "oppPtsPg": 11,
            "tovPg": 5,
            "drebPg": 30
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 35,
          "values": {
            "ortg": 109.4,
            "drtg": 115,
            "ptsPg": 111.6,
            "oppPtsPg": 117.4,
            "tovPg": 16.1,
            "drebPg": 32.1
          },
          "rank": {
            "ortg": 25,
            "drtg": 25,
            "ptsPg": 19,
            "oppPtsPg": 26,
            "tovPg": 30,
            "drebPg": 12
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 35,
          "values": {
            "ortg": 109,
            "drtg": 114.8,
            "ptsPg": 108.7,
            "oppPtsPg": 115.3,
            "tovPg": 13.8,
            "drebPg": 32
          },
          "rank": {
            "ortg": 26,
            "drtg": 23,
            "ptsPg": 27,
            "oppPtsPg": 22,
            "tovPg": 14,
            "drebPg": 13
          }
        }
      ],
      "isolated": [
        {
          "abbr": "ATL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 115.5,
            "drtg": 103.5,
            "ptsPg": 120,
            "oppPtsPg": 111,
            "tovPg": 10.5,
            "drebPg": 35.5
          },
          "rank": {
            "ortg": 14,
            "drtg": 3,
            "ptsPg": 6,
            "oppPtsPg": 12,
            "tovPg": 6,
            "drebPg": 4
          }
        },
        {
          "abbr": "BOS",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 123.4,
            "drtg": 111.4,
            "ptsPg": 123.3,
            "oppPtsPg": 109,
            "tovPg": 12.3,
            "drebPg": 31.7
          },
          "rank": {
            "ortg": 5,
            "drtg": 12,
            "ptsPg": 5,
            "oppPtsPg": 10,
            "tovPg": 13,
            "drebPg": 11
          }
        },
        {
          "abbr": "BKN",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 121.7,
            "drtg": 121.1,
            "ptsPg": 123.5,
            "oppPtsPg": 118.5,
            "tovPg": 9.5,
            "drebPg": 24.5
          },
          "rank": {
            "ortg": 8,
            "drtg": 23,
            "ptsPg": 3,
            "oppPtsPg": 24,
            "tovPg": 4,
            "drebPg": 30
          }
        },
        {
          "abbr": "CHA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108,
            "drtg": 106,
            "ptsPg": 97.5,
            "oppPtsPg": 97,
            "tovPg": 13,
            "drebPg": 33
          },
          "rank": {
            "ortg": 24,
            "drtg": 6,
            "ptsPg": 29,
            "oppPtsPg": 2,
            "tovPg": 17,
            "drebPg": 9
          }
        },
        {
          "abbr": "CHI",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 101.1,
            "drtg": 110.9,
            "ptsPg": 105.5,
            "oppPtsPg": 113.5,
            "tovPg": 18,
            "drebPg": 31
          },
          "rank": {
            "ortg": 28,
            "drtg": 11,
            "ptsPg": 23,
            "oppPtsPg": 16,
            "tovPg": 27,
            "drebPg": 13
          }
        },
        {
          "abbr": "CLE",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 127.4,
            "drtg": 124.4,
            "ptsPg": 127.5,
            "oppPtsPg": 128.5,
            "tovPg": 11,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 2,
            "drtg": 26,
            "ptsPg": 2,
            "oppPtsPg": 29,
            "tovPg": 8,
            "drebPg": 14
          }
        },
        {
          "abbr": "DAL",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 121.4,
            "drtg": 106.2,
            "ptsPg": 114.5,
            "oppPtsPg": 101.5,
            "tovPg": 13,
            "drebPg": 30
          },
          "rank": {
            "ortg": 9,
            "drtg": 7,
            "ptsPg": 14,
            "oppPtsPg": 5,
            "tovPg": 18,
            "drebPg": 17
          }
        },
        {
          "abbr": "DEN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 108.5,
            "drtg": 105.3,
            "ptsPg": 112,
            "oppPtsPg": 113.5,
            "tovPg": 12.5,
            "drebPg": 28
          },
          "rank": {
            "ortg": 23,
            "drtg": 5,
            "ptsPg": 16,
            "oppPtsPg": 17,
            "tovPg": 14,
            "drebPg": 23
          }
        },
        {
          "abbr": "DET",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 120.5,
            "drtg": 102,
            "ptsPg": 117,
            "oppPtsPg": 100.5,
            "tovPg": 11,
            "drebPg": 32.5
          },
          "rank": {
            "ortg": 10,
            "drtg": 2,
            "ptsPg": 10,
            "oppPtsPg": 4,
            "tovPg": 9,
            "drebPg": 10
          }
        },
        {
          "abbr": "GSW",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 106.4,
            "drtg": 109.2,
            "ptsPg": 106.5,
            "oppPtsPg": 107.5,
            "tovPg": 16,
            "drebPg": 33.5
          },
          "rank": {
            "ortg": 25,
            "drtg": 10,
            "ptsPg": 21,
            "oppPtsPg": 8,
            "tovPg": 24,
            "drebPg": 8
          }
        },
        {
          "abbr": "HOU",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 109.2,
            "drtg": 119.3,
            "ptsPg": 107.3,
            "oppPtsPg": 117,
            "tovPg": 15.3,
            "drebPg": 27.7
          },
          "rank": {
            "ortg": 20,
            "drtg": 21,
            "ptsPg": 20,
            "oppPtsPg": 21,
            "tovPg": 23,
            "drebPg": 26
          }
        },
        {
          "abbr": "IND",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 2,
          "values": {
            "ortg": 115.6,
            "drtg": 126.9,
            "ptsPg": 115,
            "oppPtsPg": 126.5,
            "tovPg": 11,
            "drebPg": 28
          },
          "rank": {
            "ortg": 13,
            "drtg": 28,
            "ptsPg": 12,
            "oppPtsPg": 27,
            "tovPg": 10,
            "drebPg": 24
          }
        },
        {
          "abbr": "LAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.6,
            "drtg": 128.7,
            "ptsPg": 112,
            "oppPtsPg": 128.3,
            "tovPg": 15,
            "drebPg": 31.3
          },
          "rank": {
            "ortg": 18,
            "drtg": 30,
            "ptsPg": 17,
            "oppPtsPg": 28,
            "tovPg": 22,
            "drebPg": 12
          }
        },
        {
          "abbr": "LAL",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 122.4,
            "drtg": 112.1,
            "ptsPg": 123.5,
            "oppPtsPg": 112,
            "tovPg": 16.5,
            "drebPg": 26.5
          },
          "rank": {
            "ortg": 6,
            "drtg": 14,
            "ptsPg": 4,
            "oppPtsPg": 13,
            "tovPg": 25,
            "drebPg": 27
          }
        },
        {
          "abbr": "MEM",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 1,
          "values": {
            "ortg": 112.6,
            "drtg": 128,
            "ptsPg": 104,
            "oppPtsPg": 123,
            "tovPg": 4,
            "drebPg": 26
          },
          "rank": {
            "ortg": 16,
            "drtg": 29,
            "ptsPg": 25,
            "oppPtsPg": 26,
            "tovPg": 1,
            "drebPg": 29
          }
        },
        {
          "abbr": "MIA",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 109,
            "drtg": 119.1,
            "ptsPg": 104,
            "oppPtsPg": 114.5,
            "tovPg": 18,
            "drebPg": 29
          },
          "rank": {
            "ortg": 21,
            "drtg": 20,
            "ptsPg": 26,
            "oppPtsPg": 18,
            "tovPg": 28,
            "drebPg": 19
          }
        },
        {
          "abbr": "MIL",
          "conference": "East",
          "division": "Central",
          "gamesPlayed": 3,
          "values": {
            "ortg": 110.6,
            "drtg": 125.6,
            "ptsPg": 105.3,
            "oppPtsPg": 119,
            "tovPg": 12.7,
            "drebPg": 30.3
          },
          "rank": {
            "ortg": 19,
            "drtg": 27,
            "ptsPg": 24,
            "oppPtsPg": 25,
            "tovPg": 16,
            "drebPg": 16
          }
        },
        {
          "abbr": "MIN",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 105.3,
            "drtg": 108.5,
            "ptsPg": 113.5,
            "oppPtsPg": 112,
            "tovPg": 19,
            "drebPg": 38
          },
          "rank": {
            "ortg": 27,
            "drtg": 9,
            "ptsPg": 15,
            "oppPtsPg": 14,
            "tovPg": 30,
            "drebPg": 1
          }
        },
        {
          "abbr": "NOP",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 100.7,
            "drtg": 111.5,
            "ptsPg": 101,
            "oppPtsPg": 113,
            "tovPg": 18.3,
            "drebPg": 29.7
          },
          "rank": {
            "ortg": 29,
            "drtg": 13,
            "ptsPg": 27,
            "oppPtsPg": 15,
            "tovPg": 29,
            "drebPg": 18
          }
        },
        {
          "abbr": "NYK",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 2,
          "values": {
            "ortg": 113,
            "drtg": 120.9,
            "ptsPg": 108.5,
            "oppPtsPg": 116,
            "tovPg": 12.5,
            "drebPg": 28
          },
          "rank": {
            "ortg": 15,
            "drtg": 22,
            "ptsPg": 19,
            "oppPtsPg": 19,
            "tovPg": 15,
            "drebPg": 25
          }
        },
        {
          "abbr": "OKC",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 120.4,
            "drtg": 113,
            "ptsPg": 115,
            "oppPtsPg": 106.5,
            "tovPg": 8.5,
            "drebPg": 28.5
          },
          "rank": {
            "ortg": 11,
            "drtg": 15,
            "ptsPg": 13,
            "oppPtsPg": 7,
            "tovPg": 2,
            "drebPg": 22
          }
        },
        {
          "abbr": "ORL",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 3,
          "values": {
            "ortg": 111.9,
            "drtg": 115.5,
            "ptsPg": 106,
            "oppPtsPg": 110.3,
            "tovPg": 11.3,
            "drebPg": 29
          },
          "rank": {
            "ortg": 17,
            "drtg": 17,
            "ptsPg": 22,
            "oppPtsPg": 11,
            "tovPg": 11,
            "drebPg": 20
          }
        },
        {
          "abbr": "PHI",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 121.9,
            "drtg": 103.8,
            "ptsPg": 119.3,
            "oppPtsPg": 103,
            "tovPg": 9.3,
            "drebPg": 34.3
          },
          "rank": {
            "ortg": 7,
            "drtg": 4,
            "ptsPg": 7,
            "oppPtsPg": 6,
            "tovPg": 3,
            "drebPg": 5
          }
        },
        {
          "abbr": "PHO",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 3,
          "values": {
            "ortg": 124.2,
            "drtg": 113.1,
            "ptsPg": 118,
            "oppPtsPg": 108.7,
            "tovPg": 10.7,
            "drebPg": 29
          },
          "rank": {
            "ortg": 4,
            "drtg": 16,
            "ptsPg": 9,
            "oppPtsPg": 9,
            "tovPg": 7,
            "drebPg": 21
          }
        },
        {
          "abbr": "POR",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 1,
          "values": {
            "ortg": 135,
            "drtg": 116.6,
            "ptsPg": 132,
            "oppPtsPg": 118,
            "tovPg": 13,
            "drebPg": 34
          },
          "rank": {
            "ortg": 1,
            "drtg": 18,
            "ptsPg": 1,
            "oppPtsPg": 22,
            "tovPg": 19,
            "drebPg": 6
          }
        },
        {
          "abbr": "SAC",
          "conference": "West",
          "division": "Pacific",
          "gamesPlayed": 2,
          "values": {
            "ortg": 91.9,
            "drtg": 124.1,
            "ptsPg": 95,
            "oppPtsPg": 128.5,
            "tovPg": 16.5,
            "drebPg": 36
          },
          "rank": {
            "ortg": 30,
            "drtg": 25,
            "ptsPg": 30,
            "oppPtsPg": 30,
            "tovPg": 26,
            "drebPg": 2
          }
        },
        {
          "abbr": "SAS",
          "conference": "West",
          "division": "Southwest",
          "gamesPlayed": 3,
          "values": {
            "ortg": 126.1,
            "drtg": 107.2,
            "ptsPg": 119.3,
            "oppPtsPg": 99.3,
            "tovPg": 9.7,
            "drebPg": 35.7
          },
          "rank": {
            "ortg": 3,
            "drtg": 8,
            "ptsPg": 8,
            "oppPtsPg": 3,
            "tovPg": 5,
            "drebPg": 3
          }
        },
        {
          "abbr": "TOR",
          "conference": "East",
          "division": "Atlantic",
          "gamesPlayed": 3,
          "values": {
            "ortg": 117.1,
            "drtg": 99.3,
            "ptsPg": 117,
            "oppPtsPg": 96.7,
            "tovPg": 11.7,
            "drebPg": 34
          },
          "rank": {
            "ortg": 12,
            "drtg": 1,
            "ptsPg": 11,
            "oppPtsPg": 1,
            "tovPg": 12,
            "drebPg": 7
          }
        },
        {
          "abbr": "UTA",
          "conference": "West",
          "division": "Northwest",
          "gamesPlayed": 2,
          "values": {
            "ortg": 109,
            "drtg": 117.8,
            "ptsPg": 109,
            "oppPtsPg": 118,
            "tovPg": 14,
            "drebPg": 30.5
          },
          "rank": {
            "ortg": 22,
            "drtg": 19,
            "ptsPg": 18,
            "oppPtsPg": 23,
            "tovPg": 21,
            "drebPg": 15
          }
        },
        {
          "abbr": "WAS",
          "conference": "East",
          "division": "Southeast",
          "gamesPlayed": 2,
          "values": {
            "ortg": 106.2,
            "drtg": 121.6,
            "ptsPg": 100.5,
            "oppPtsPg": 116.5,
            "tovPg": 13,
            "drebPg": 26.5
          },
          "rank": {
            "ortg": 26,
            "drtg": 24,
            "ptsPg": 28,
            "oppPtsPg": 20,
            "tovPg": 20,
            "drebPg": 28
          }
        }
      ]
    }
  ]
};
