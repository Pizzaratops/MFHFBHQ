// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-07 · Saison 2026-27 · Stand 2026-12-06
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Mon, 07 Dec 2026 12:43:56 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-06",
  "players": 491,
  "games": 336,
  "shots": 58933,
  "assetUpdated": "Mon, 07 Dec 2026 12:43:56 GMT",
  "zoneRates": {
   "C3": 0.3699,
   "AB3": 0.3518,
   "RA": 0.6585,
   "PAINT": 0.4401,
   "MID": 0.407
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 25.47,
   "fgm": 122,
   "xfgm": 137.64,
   "fga": 282
  },
  "AJ Green": {
   "gp": 23,
   "tpm": 43,
   "xtpm": 34.31,
   "fgm": 48,
   "xfgm": 38.76,
   "fga": 107
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 3,
   "xfgm": 5.53,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 25.57,
   "fgm": 75,
   "xfgm": 85.82,
   "fga": 175
  },
  "Aaron Nesmith": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 34.86,
   "fgm": 67,
   "xfgm": 81.92,
   "fga": 184
  },
  "Aaron Wiggins": {
   "gp": 22,
   "tpm": 60,
   "xtpm": 52.3,
   "fgm": 118,
   "xfgm": 106.89,
   "fga": 257
  },
  "Ace Bailey": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 48.28,
   "fgm": 137,
   "xfgm": 131.02,
   "fga": 295
  },
  "Aday Mara": {
   "gp": 18,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 82,
   "xfgm": 77.37,
   "fga": 131
  },
  "Adem Bona": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 21,
   "xfgm": 27.08,
   "fga": 45
  },
  "Adou Thiero": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.74,
   "fgm": 4,
   "xfgm": 8.42,
   "fga": 14
  },
  "Ajay Mitchell": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 23.75,
   "fgm": 143,
   "xfgm": 143.72,
   "fga": 294
  },
  "Al Horford": {
   "gp": 18,
   "tpm": 15,
   "xtpm": 20.49,
   "fgm": 28,
   "xfgm": 35.46,
   "fga": 88
  },
  "Alex Caruso": {
   "gp": 17,
   "tpm": 29,
   "xtpm": 21.92,
   "fgm": 52,
   "xfgm": 44.7,
   "fga": 103
  },
  "Alex Karaban": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.54,
   "fgm": 2,
   "xfgm": 4.19,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.22,
   "fgm": 7,
   "xfgm": 8.68,
   "fga": 18
  },
  "Alex Sarr": {
   "gp": 22,
   "tpm": 25,
   "xtpm": 25.12,
   "fgm": 85,
   "xfgm": 78.99,
   "fga": 166
  },
  "Alijah Martin": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 10.68,
   "fgm": 34,
   "xfgm": 29.56,
   "fga": 61
  },
  "Allen Graves": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 21.31,
   "fgm": 53,
   "xfgm": 51.52,
   "fga": 113
  },
  "Alperen Sengun": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 17.35,
   "fgm": 180,
   "xfgm": 172.47,
   "fga": 322
  },
  "Alpha Diallo": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 5,
   "xfgm": 6.93,
   "fga": 14
  },
  "Amen Thompson": {
   "gp": 22,
   "tpm": 9,
   "xtpm": 7.88,
   "fgm": 144,
   "xfgm": 139.55,
   "fga": 249
  },
  "Andre Drummond": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 1.76,
   "fgm": 31,
   "xfgm": 43.47,
   "fga": 72
  },
  "Andrew Nembhard": {
   "gp": 18,
   "tpm": 37,
   "xtpm": 34.94,
   "fgm": 89,
   "xfgm": 93.76,
   "fga": 219
  },
  "Andrew Wiggins": {
   "gp": 21,
   "tpm": 25,
   "xtpm": 28.06,
   "fgm": 65,
   "xfgm": 66.26,
   "fga": 153
  },
  "Anfernee Simons": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 48.34,
   "fgm": 83,
   "xfgm": 79.02,
   "fga": 196
  },
  "Anthony Black": {
   "gp": 17,
   "tpm": 27,
   "xtpm": 25.9,
   "fgm": 79,
   "xfgm": 84.92,
   "fga": 187
  },
  "Anthony Davis": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 15.52,
   "fgm": 195,
   "xfgm": 184.42,
   "fga": 367
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.9,
   "fgm": 50,
   "xfgm": 46.48,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 3.64,
   "fga": 6
  },
  "Asa Newell": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 7.24,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 98,
   "xfgm": 103.74,
   "fga": 180
  },
  "Austin Reaves": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 38.14,
   "fgm": 132,
   "xfgm": 119.76,
   "fga": 273
  },
  "Ayo Dosunmu": {
   "gp": 24,
   "tpm": 53,
   "xtpm": 42.95,
   "fgm": 167,
   "xfgm": 162.65,
   "fga": 330
  },
  "Baba Miller": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 3.18,
   "fgm": 17,
   "xfgm": 16.59,
   "fga": 33
  },
  "Bam Adebayo": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 23.84,
   "fgm": 137,
   "xfgm": 127.15,
   "fga": 265
  },
  "Baylor Scheierman": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 26.64,
   "fgm": 46,
   "xfgm": 46.89,
   "fga": 116
  },
  "Ben Saraf": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 2.77,
   "fga": 5
  },
  "Ben Sheppard": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.53,
   "fgm": 23,
   "xfgm": 30.83,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 23,
   "tpm": 43,
   "xtpm": 34.64,
   "fgm": 65,
   "xfgm": 59.11,
   "fga": 143
  },
  "Bilal Coulibaly": {
   "gp": 22,
   "tpm": 17,
   "xtpm": 21.45,
   "fgm": 55,
   "xfgm": 58.21,
   "fga": 121
  },
  "Blake Wesley": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 0,
   "xfgm": 2.02,
   "fga": 4
  },
  "Bobby Portis Jr.": {
   "gp": 21,
   "tpm": 26,
   "xtpm": 29.93,
   "fgm": 58,
   "xfgm": 65.13,
   "fga": 153
  },
  "Bogdan Bogdanović": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 19.94,
   "fgm": 36,
   "xfgm": 30.2,
   "fga": 79
  },
  "Bogoljub Marković": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Bones Hyland": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 44.82,
   "fgm": 96,
   "xfgm": 88.08,
   "fga": 205
  },
  "Braden Smith": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.46,
   "fgm": 26,
   "xfgm": 28.05,
   "fga": 63
  },
  "Branden Carlson": {
   "gp": 16,
   "tpm": 2,
   "xtpm": 5.72,
   "fgm": 13,
   "xfgm": 14.69,
   "fga": 31
  },
  "Brandin Podziemski": {
   "gp": 19,
   "tpm": 52,
   "xtpm": 48.15,
   "fgm": 108,
   "xfgm": 97.17,
   "fga": 235
  },
  "Brandon Ingram": {
   "gp": 6,
   "tpm": 8,
   "xtpm": 10.96,
   "fgm": 40,
   "xfgm": 43.15,
   "fga": 102
  },
  "Brandon Miller": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 63.21,
   "fgm": 124,
   "xfgm": 146.24,
   "fga": 348
  },
  "Brandon Williams": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 12.35,
   "fgm": 49,
   "xfgm": 55.23,
   "fga": 120
  },
  "Brayden Burries": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 30.07,
   "fgm": 97,
   "xfgm": 98.55,
   "fga": 217
  },
  "Brice Sensabaugh": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 39.56,
   "fgm": 103,
   "xfgm": 89.55,
   "fga": 219
  },
  "Bronny James": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 1.8,
   "fga": 4
  },
  "Brook Lopez": {
   "gp": 22,
   "tpm": 38,
   "xtpm": 32.12,
   "fgm": 114,
   "xfgm": 100.85,
   "fga": 221
  },
  "Brooks Barnhizer": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 8,
   "xfgm": 8.63,
   "fga": 15
  },
  "Bruce Thornton": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 3.54,
   "fgm": 9,
   "xfgm": 8.09,
   "fga": 20
  },
  "Bryce Hopkins": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 15,
   "xfgm": 15.68,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 11,
   "tpm": 9,
   "xtpm": 7.46,
   "fgm": 23,
   "xfgm": 20.42,
   "fga": 44
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.72,
   "fgm": 25,
   "xfgm": 26.91,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 19,
   "tpm": 49,
   "xtpm": 37.33,
   "fgm": 76,
   "xfgm": 63.55,
   "fga": 150
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.0,
   "fgm": 74,
   "xfgm": 75.24,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.47,
   "fgm": 128,
   "xfgm": 125.15,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 3.17,
   "fgm": 1,
   "xfgm": 3.61,
   "fga": 10
  },
  "Caleb Martin": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 14.57,
   "fgm": 37,
   "xfgm": 31.53,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.16,
   "fgm": 68,
   "xfgm": 75.16,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 4,
   "xfgm": 7.8,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 24,
   "tpm": 49,
   "xtpm": 35.27,
   "fgm": 106,
   "xfgm": 82.04,
   "fga": 200
  },
  "Cam Thomas": {
   "gp": 3,
   "tpm": 4,
   "xtpm": 3.54,
   "fgm": 9,
   "xfgm": 10.57,
   "fga": 24
  },
  "Cam Whitmore": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 6,
   "xfgm": 5.14,
   "fga": 10
  },
  "Cameron Boozer": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 31.75,
   "fgm": 88,
   "xfgm": 97.65,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.57,
   "fgm": 8,
   "xfgm": 8.05,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 18,
   "tpm": 36,
   "xtpm": 36.88,
   "fgm": 80,
   "xfgm": 80.45,
   "fga": 183
  },
  "Caris LeVert": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 8.88,
   "fga": 17
  },
  "Carson Cooper": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 1.32,
   "fga": 2
  },
  "Carter Bryant": {
   "gp": 23,
   "tpm": 23,
   "xtpm": 24.99,
   "fgm": 31,
   "xfgm": 35.28,
   "fga": 87
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.55,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 23,
   "tpm": 52,
   "xtpm": 45.55,
   "fgm": 129,
   "xfgm": 124.05,
   "fga": 278
  },
  "Chaney Johnson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.27,
   "fgm": 21,
   "xfgm": 27.19,
   "fga": 58
  },
  "Charles Bassey": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 74,
   "xfgm": 62.48,
   "fga": 111
  },
  "Chaz Lanier": {
   "gp": 11,
   "tpm": 11,
   "xtpm": 8.87,
   "fgm": 15,
   "xfgm": 12.1,
   "fga": 31
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 11,
   "xfgm": 14.61,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.92,
   "fgm": 11,
   "xfgm": 12.93,
   "fga": 26
  },
  "Chris Mañon": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.67,
   "fga": 3
  },
  "Chris Youngblood": {
   "gp": 8,
   "tpm": 9,
   "xtpm": 9.92,
   "fgm": 12,
   "xfgm": 12.78,
   "fga": 33
  },
  "Christian Anderson": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 25.09,
   "fgm": 47,
   "xfgm": 44.33,
   "fga": 109
  },
  "Christian Braun": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 32.02,
   "fgm": 102,
   "xfgm": 98.86,
   "fga": 203
  },
  "Clint Capela": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 10.1,
   "fga": 16
  },
  "Coby White": {
   "gp": 13,
   "tpm": 29,
   "xtpm": 32.07,
   "fgm": 76,
   "xfgm": 82.1,
   "fga": 183
  },
  "Cody Williams": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 2.17,
   "fgm": 1,
   "xfgm": 5.24,
   "fga": 11
  },
  "Colin Castleton": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.51,
   "fga": 6
  },
  "Collin Gillespie": {
   "gp": 22,
   "tpm": 48,
   "xtpm": 48.03,
   "fgm": 81,
   "xfgm": 76.14,
   "fga": 193
  },
  "Collin Murray-Boyles": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 10.98,
   "fgm": 64,
   "xfgm": 73.48,
   "fga": 139
  },
  "Collin Sexton": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.2,
   "fgm": 79,
   "xfgm": 84.35,
   "fga": 179
  },
  "Cooper Flagg": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 37.07,
   "fgm": 180,
   "xfgm": 179.11,
   "fga": 380
  },
  "Corey Kispert": {
   "gp": 15,
   "tpm": 28,
   "xtpm": 22.92,
   "fgm": 48,
   "xfgm": 39.83,
   "fga": 93
  },
  "Craig Porter Jr.": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.53,
   "fga": 23
  },
  "DaRon Holmes II": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.76,
   "fgm": 1,
   "xfgm": 1.76,
   "fga": 5
  },
  "Daeqwon Plowden": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.26,
   "fgm": 15,
   "xfgm": 16.19,
   "fga": 40
  },
  "Dailyn Swain": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 5,
   "xfgm": 6.5,
   "fga": 14
  },
  "Dalen Terry": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.45,
   "fga": 3
  },
  "Dalton Knecht": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 5,
   "xfgm": 3.6,
   "fga": 9
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 57.8,
   "fgm": 106,
   "xfgm": 114.09,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 22,
   "tpm": 5,
   "xtpm": 1.78,
   "fgm": 84,
   "xfgm": 73.27,
   "fga": 125
  },
  "Daniss Jenkins": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 41.54,
   "fgm": 110,
   "xfgm": 110.25,
   "fga": 255
  },
  "Danny Wolf": {
   "gp": 16,
   "tpm": 30,
   "xtpm": 22.4,
   "fgm": 45,
   "xfgm": 46.78,
   "fga": 104
  },
  "Darius Acuff Jr.": {
   "gp": 22,
   "tpm": 63,
   "xtpm": 70.06,
   "fgm": 204,
   "xfgm": 213.38,
   "fga": 498
  },
  "Darius Garland": {
   "gp": 22,
   "tpm": 54,
   "xtpm": 50.36,
   "fgm": 152,
   "xfgm": 140.84,
   "fga": 329
  },
  "Darryn Peterson": {
   "gp": 24,
   "tpm": 43,
   "xtpm": 47.97,
   "fgm": 140,
   "xfgm": 143.08,
   "fga": 333
  },
  "David Jones Garcia": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 4.54,
   "fga": 10
  },
  "Davion Mitchell": {
   "gp": 21,
   "tpm": 49,
   "xtpm": 38.55,
   "fgm": 129,
   "xfgm": 116.48,
   "fga": 247
  },
  "Day'Ron Sharpe": {
   "gp": 21,
   "tpm": 7,
   "xtpm": 7.51,
   "fgm": 79,
   "xfgm": 80.41,
   "fga": 138
  },
  "De'Aaron Fox": {
   "gp": 21,
   "tpm": 17,
   "xtpm": 24.84,
   "fgm": 90,
   "xfgm": 89.73,
   "fga": 193
  },
  "De'Andre Hunter": {
   "gp": 20,
   "tpm": 39,
   "xtpm": 37.51,
   "fgm": 99,
   "xfgm": 97.52,
   "fga": 228
  },
  "De'Anthony Melton": {
   "gp": 21,
   "tpm": 47,
   "xtpm": 42.15,
   "fgm": 65,
   "xfgm": 69.81,
   "fga": 174
  },
  "DeAndre Jordan": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.24,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 8.62,
   "fgm": 63,
   "xfgm": 67.57,
   "fga": 152
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.16,
   "fgm": 24,
   "xfgm": 25.77,
   "fga": 59
  },
  "Deandre Ayton": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 33.57,
   "fga": 56
  },
  "Dejounte Murray": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 9.63,
   "fgm": 44,
   "xfgm": 50.5,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 21,
   "tpm": 46,
   "xtpm": 41.27,
   "fgm": 165,
   "xfgm": 164.01,
   "fga": 331
  },
  "Dennis Schröder": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 12.39,
   "fgm": 32,
   "xfgm": 41.74,
   "fga": 88
  },
  "Derik Queen": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 11.33,
   "fgm": 98,
   "xfgm": 104.14,
   "fga": 196
  },
  "Derrick Jones Jr.": {
   "gp": 21,
   "tpm": 32,
   "xtpm": 26.23,
   "fgm": 83,
   "xfgm": 75.1,
   "fga": 155
  },
  "Derrick White": {
   "gp": 22,
   "tpm": 42,
   "xtpm": 44.17,
   "fgm": 103,
   "xfgm": 104.2,
   "fga": 247
  },
  "Desmond Bane": {
   "gp": 20,
   "tpm": 82,
   "xtpm": 69.0,
   "fgm": 125,
   "xfgm": 117.49,
   "fga": 291
  },
  "Devin Booker": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 47.2,
   "fgm": 183,
   "xfgm": 168.61,
   "fga": 396
  },
  "Devin Carter": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 0,
   "xfgm": 1.14,
   "fga": 3
  },
  "Devin Vassell": {
   "gp": 22,
   "tpm": 39,
   "xtpm": 40.03,
   "fgm": 88,
   "xfgm": 93.42,
   "fga": 218
  },
  "Dillon Brooks": {
   "gp": 22,
   "tpm": 44,
   "xtpm": 36.36,
   "fgm": 140,
   "xfgm": 127.25,
   "fga": 291
  },
  "Dillon Mitchell": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Domantas Sabonis": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 5.3,
   "fgm": 117,
   "xfgm": 103.95,
   "fga": 191
  },
  "Dominick Barlow": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 30,
   "xfgm": 27.47,
   "fga": 45
  },
  "Donovan Clingan": {
   "gp": 23,
   "tpm": 22,
   "xtpm": 20.77,
   "fgm": 108,
   "xfgm": 102.42,
   "fga": 191
  },
  "Donovan Mitchell": {
   "gp": 22,
   "tpm": 54,
   "xtpm": 55.71,
   "fgm": 200,
   "xfgm": 191.26,
   "fga": 412
  },
  "Dorian Finney-Smith": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 2,
   "xfgm": 2.81,
   "fga": 7
  },
  "Drake Powell": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 2.24,
   "fga": 5
  },
  "Draymond Green": {
   "gp": 18,
   "tpm": 12,
   "xtpm": 13.11,
   "fgm": 26,
   "xfgm": 31.46,
   "fga": 70
  },
  "Dru Smith": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 4,
   "xfgm": 5.03,
   "fga": 12
  },
  "Duncan Robinson": {
   "gp": 15,
   "tpm": 51,
   "xtpm": 45.28,
   "fgm": 72,
   "xfgm": 65.59,
   "fga": 166
  },
  "Duop Reath": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 8,
   "xfgm": 6.92,
   "fga": 15
  },
  "Dylan Cardwell": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 21.44,
   "fga": 37
  },
  "Dylan Harper": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 24.33,
   "fgm": 148,
   "xfgm": 140.16,
   "fga": 279
  },
  "Dyson Daniels": {
   "gp": 22,
   "tpm": 9,
   "xtpm": 13.46,
   "fgm": 94,
   "xfgm": 95.15,
   "fga": 186
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 6.33,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 15,
   "tpm": 27,
   "xtpm": 32.47,
   "fgm": 49,
   "xfgm": 60.64,
   "fga": 140
  },
  "Elijah Harkless": {
   "gp": 10,
   "tpm": 6,
   "xtpm": 4.63,
   "fgm": 10,
   "xfgm": 17.05,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 26.81,
   "fgm": 42,
   "xfgm": 41.6,
   "fga": 107
  },
  "Ernest Udeh Jr.": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Evan Mobley": {
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.94,
   "fgm": 76,
   "xfgm": 68.89,
   "fga": 137
  },
  "Felix Okpara": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 1.1,
   "fga": 2
  },
  "Franz Wagner": {
   "gp": 21,
   "tpm": 25,
   "xtpm": 34.36,
   "fgm": 197,
   "xfgm": 198.43,
   "fga": 414
  },
  "Fred VanVleet": {
   "gp": 19,
   "tpm": 51,
   "xtpm": 47.25,
   "fgm": 88,
   "xfgm": 80.43,
   "fga": 206
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.01,
   "fgm": 27,
   "xfgm": 33.39,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 5,
   "tpm": 7,
   "xtpm": 6.35,
   "fgm": 10,
   "xfgm": 10.65,
   "fga": 28
  },
  "Gary Payton II": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.74,
   "fgm": 41,
   "xfgm": 40.95,
   "fga": 83
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.26,
   "fgm": 15,
   "xfgm": 18.66,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 21,
   "tpm": 27,
   "xtpm": 31.27,
   "fgm": 54,
   "xfgm": 56.48,
   "fga": 138
  },
  "Giannis Antetokounmpo": {
   "gp": 20,
   "tpm": 11,
   "xtpm": 14.42,
   "fgm": 220,
   "xfgm": 199.07,
   "fga": 364
  },
  "Goga Bitadze": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 36,
   "xfgm": 33.81,
   "fga": 54
  },
  "Gradey Dick": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 8.89,
   "fgm": 43,
   "xfgm": 43.67,
   "fga": 85
  },
  "Graham Ike": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 20,
   "xfgm": 22.74,
   "fga": 44
  },
  "Grant Nelson": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 4.84,
   "fga": 9
  },
  "Grant Williams": {
   "gp": 7,
   "tpm": 13,
   "xtpm": 14.24,
   "fgm": 23,
   "xfgm": 21.76,
   "fga": 54
  },
  "Grayson Allen": {
   "gp": 16,
   "tpm": 51,
   "xtpm": 40.58,
   "fgm": 68,
   "xfgm": 59.49,
   "fga": 152
  },
  "Gui Santos": {
   "gp": 18,
   "tpm": 13,
   "xtpm": 13.83,
   "fgm": 46,
   "xfgm": 47.88,
   "fga": 100
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.37,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 18.47,
   "fgm": 33,
   "xfgm": 36.48,
   "fga": 83
  },
  "Harrison Ingram": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Herbert Jones": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.1,
   "fgm": 51,
   "xfgm": 69.0,
   "fga": 148
  },
  "Hugo González": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 16.86,
   "fgm": 32,
   "xfgm": 34.43,
   "fga": 76
  },
  "Immanuel Quickley": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 48.45,
   "fgm": 110,
   "xfgm": 105.56,
   "fga": 259
  },
  "Isaac Jones": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 1,
   "xfgm": 1.69,
   "fga": 3
  },
  "Isaac Okoro": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 24.29,
   "fgm": 48,
   "xfgm": 56.33,
   "fga": 118
  },
  "Isaiah Collier": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 7.09,
   "fgm": 39,
   "xfgm": 39.46,
   "fga": 84
  },
  "Isaiah Crawford": {
   "gp": 14,
   "tpm": 5,
   "xtpm": 4.28,
   "fgm": 11,
   "xfgm": 9.11,
   "fga": 20
  },
  "Isaiah Evans": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 2.87,
   "fgm": 2,
   "xfgm": 4.84,
   "fga": 11
  },
  "Isaiah Hartenstein": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 1.09,
   "fgm": 77,
   "xfgm": 81.8,
   "fga": 148
  },
  "Isaiah Jackson": {
   "gp": 21,
   "tpm": 3,
   "xtpm": 2.81,
   "fgm": 73,
   "xfgm": 67.4,
   "fga": 116
  },
  "Isaiah Joe": {
   "gp": 12,
   "tpm": 37,
   "xtpm": 32.58,
   "fgm": 59,
   "xfgm": 50.59,
   "fga": 129
  },
  "Isaiah Stewart": {
   "gp": 18,
   "tpm": 15,
   "xtpm": 16.29,
   "fgm": 75,
   "xfgm": 69.87,
   "fga": 139
  },
  "Ivica Zubac": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 72,
   "xfgm": 79.93,
   "fga": 133
  },
  "Ja Morant": {
   "gp": 8,
   "tpm": 15,
   "xtpm": 13.44,
   "fgm": 55,
   "xfgm": 54.4,
   "fga": 116
  },
  "Ja'Kobe Walter": {
   "gp": 21,
   "tpm": 47,
   "xtpm": 49.46,
   "fgm": 81,
   "xfgm": 85.3,
   "fga": 205
  },
  "Ja'Kobi Gillespie": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.81,
   "fgm": 3,
   "xfgm": 4.13,
   "fga": 10
  },
  "Jabari Smith Jr.": {
   "gp": 23,
   "tpm": 53,
   "xtpm": 45.62,
   "fgm": 127,
   "xfgm": 115.95,
   "fga": 261
  },
  "Jabari Walker": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 13.5,
   "fgm": 49,
   "xfgm": 52.79,
   "fga": 99
  },
  "Jaden Akins": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Jaden Bradley": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 4.62,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.87,
   "fgm": 2,
   "xfgm": 4.72,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 35.8,
   "fgm": 166,
   "xfgm": 147.62,
   "fga": 310
  },
  "Jae'Sean Tate": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 4,
   "xfgm": 6.18,
   "fga": 11
  },
  "Jahmai Mashack": {
   "gp": 13,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 4,
   "xfgm": 8.82,
   "fga": 18
  },
  "Jaime Jaquez Jr.": {
   "gp": 22,
   "tpm": 35,
   "xtpm": 34.19,
   "fgm": 114,
   "xfgm": 117.38,
   "fga": 247
  },
  "Jake LaRavia": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 19.18,
   "fgm": 52,
   "xfgm": 56.44,
   "fga": 116
  },
  "Jakob Poeltl": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 76,
   "xfgm": 72.65,
   "fga": 130
  },
  "Jalen Brunson": {
   "gp": 23,
   "tpm": 61,
   "xtpm": 57.47,
   "fgm": 211,
   "xfgm": 213.91,
   "fga": 487
  },
  "Jalen Duren": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.23,
   "fga": 17
  },
  "Jalen Green": {
   "gp": 20,
   "tpm": 24,
   "xtpm": 28.31,
   "fgm": 97,
   "xfgm": 109.74,
   "fga": 232
  },
  "Jalen Johnson": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 26.79,
   "fgm": 147,
   "xfgm": 151.68,
   "fga": 305
  },
  "Jalen Pickett": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 3.41,
   "fga": 8
  },
  "Jalen Slawson": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 7.78,
   "fgm": 30,
   "xfgm": 29.82,
   "fga": 59
  },
  "Jalen Smith": {
   "gp": 18,
   "tpm": 41,
   "xtpm": 35.12,
   "fgm": 98,
   "xfgm": 85.45,
   "fga": 181
  },
  "Jalen Suggs": {
   "gp": 13,
   "tpm": 18,
   "xtpm": 21.25,
   "fgm": 42,
   "xfgm": 50.66,
   "fga": 118
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.17,
   "fgm": 15,
   "xfgm": 19.14,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.24,
   "fgm": 25,
   "xfgm": 25.42,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 20,
   "tpm": 63,
   "xtpm": 49.8,
   "fgm": 175,
   "xfgm": 153.88,
   "fga": 346
  },
  "Jamal Shead": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 24.73,
   "fgm": 61,
   "xfgm": 70.17,
   "fga": 158
  },
  "Jamaree Bouyea": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.07,
   "fgm": 7,
   "xfgm": 5.22,
   "fga": 11
  },
  "James Harden": {
   "gp": 21,
   "tpm": 60,
   "xtpm": 54.67,
   "fgm": 111,
   "xfgm": 122.32,
   "fga": 280
  },
  "James Wiseman": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 19,
   "xfgm": 17.32,
   "fga": 29
  },
  "Jamison Battle": {
   "gp": 21,
   "tpm": 40,
   "xtpm": 34.41,
   "fgm": 66,
   "xfgm": 58.04,
   "fga": 139
  },
  "Jarace Walker": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.16,
   "fgm": 36,
   "xfgm": 47.71,
   "fga": 106
  },
  "Jared McCain": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 56.76,
   "fgm": 119,
   "xfgm": 125.1,
   "fga": 287
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.96,
   "fgm": 22,
   "xfgm": 20.13,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.18,
   "fgm": 16,
   "xfgm": 20.76,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 11.19,
   "fga": 17
  },
  "Jarrett Allen": {
   "gp": 20,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 104,
   "xfgm": 96.2,
   "fga": 162
  },
  "Jase Richardson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 12.83,
   "fgm": 26,
   "xfgm": 35.62,
   "fga": 81
  },
  "Javon Small": {
   "gp": 16,
   "tpm": 18,
   "xtpm": 17.64,
   "fgm": 46,
   "xfgm": 50.92,
   "fga": 114
  },
  "Javonte Green": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 29.07,
   "fgm": 50,
   "xfgm": 51.4,
   "fga": 119
  },
  "Jaxson Hayes": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 61.83,
   "fga": 110
  },
  "Jay Huff": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 17.79,
   "fgm": 49,
   "xfgm": 43.04,
   "fga": 91
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.23,
   "fgm": 127,
   "xfgm": 122.99,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.01,
   "fgm": 18,
   "xfgm": 18.43,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 39.58,
   "fgm": 93,
   "xfgm": 78.33,
   "fga": 184
  },
  "Jaylin Sellers": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 6.74,
   "fgm": 12,
   "xfgm": 11.73,
   "fga": 28
  },
  "Jaylin Williams": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 10.72,
   "fgm": 8,
   "xfgm": 14.86,
   "fga": 37
  },
  "Jaylon Tyson": {
   "gp": 14,
   "tpm": 18,
   "xtpm": 23.16,
   "fgm": 38,
   "xfgm": 47.18,
   "fga": 106
  },
  "Jayson Kent": {
   "gp": 12,
   "tpm": 10,
   "xtpm": 10.35,
   "fgm": 15,
   "xfgm": 17.97,
   "fga": 42
  },
  "Jayson Tatum": {
   "gp": 21,
   "tpm": 55,
   "xtpm": 59.99,
   "fgm": 177,
   "xfgm": 189.24,
   "fga": 418
  },
  "Jerami Grant": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 20.43,
   "fgm": 55,
   "xfgm": 53.41,
   "fga": 117
  },
  "Jeremiah Fears": {
   "gp": 23,
   "tpm": 24,
   "xtpm": 33.86,
   "fgm": 138,
   "xfgm": 165.06,
   "fga": 335
  },
  "Jericho Sims": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 5,
   "xfgm": 6.74,
   "fga": 12
  },
  "Jett Howard": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 5,
   "xfgm": 4.69,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 16,
   "tpm": 24,
   "xtpm": 20.92,
   "fgm": 29,
   "xfgm": 26.5,
   "fga": 71
  },
  "Joan Beringer": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.2,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 10,
   "tpm": 5,
   "xtpm": 7.83,
   "fgm": 23,
   "xfgm": 24.05,
   "fga": 49
  },
  "Joel Embiid": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 17.96,
   "fgm": 104,
   "xfgm": 124.21,
   "fga": 261
  },
  "John Collins": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 28.47,
   "fgm": 96,
   "xfgm": 95.23,
   "fga": 195
  },
  "John Tonje": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 2.83,
   "fgm": 4,
   "xfgm": 5.69,
   "fga": 13
  },
  "Johni Broome": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Jonas Aidoo": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Jonathan Kuminga": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 32.78,
   "fgm": 116,
   "xfgm": 130.69,
   "fga": 261
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.17,
   "fgm": 6,
   "xfgm": 8.53,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 4.98,
   "fgm": 27,
   "xfgm": 27.36,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 18,
   "tpm": 30,
   "xtpm": 29.07,
   "fgm": 49,
   "xfgm": 52.85,
   "fga": 126
  },
  "Jordan Hawkins": {
   "gp": 13,
   "tpm": 17,
   "xtpm": 19.83,
   "fgm": 31,
   "xfgm": 30.4,
   "fga": 78
  },
  "Jordan McLaughlin": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 6.07,
   "fgm": 16,
   "xfgm": 19.91,
   "fga": 42
  },
  "Jordan Poole": {
   "gp": 17,
   "tpm": 32,
   "xtpm": 27.86,
   "fgm": 56,
   "xfgm": 59.48,
   "fga": 135
  },
  "Jordan Walsh": {
   "gp": 21,
   "tpm": 17,
   "xtpm": 18.25,
   "fgm": 43,
   "xfgm": 42.78,
   "fga": 91
  },
  "Jose Alvarado": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 12.42,
   "fgm": 26,
   "xfgm": 23.85,
   "fga": 57
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.2,
   "fgm": 13,
   "xfgm": 17.7,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 20,
   "tpm": 21,
   "xtpm": 26.44,
   "fgm": 81,
   "xfgm": 93.49,
   "fga": 194
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.07,
   "fgm": 32,
   "xfgm": 32.16,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 18,
   "tpm": 27,
   "xtpm": 29.79,
   "fgm": 53,
   "xfgm": 64.53,
   "fga": 145
  },
  "Josh Minott": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 8.85,
   "fgm": 12,
   "xfgm": 13.24,
   "fga": 32
  },
  "Josh Okogie": {
   "gp": 23,
   "tpm": 14,
   "xtpm": 18.27,
   "fgm": 28,
   "xfgm": 37.76,
   "fga": 89
  },
  "Joshua Jefferson": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 0,
   "xfgm": 1.82,
   "fga": 4
  },
  "Jrue Holiday": {
   "gp": 22,
   "tpm": 52,
   "xtpm": 45.73,
   "fgm": 104,
   "xfgm": 104.62,
   "fga": 235
  },
  "Julian Champagnie": {
   "gp": 24,
   "tpm": 66,
   "xtpm": 58.11,
   "fgm": 89,
   "xfgm": 78.07,
   "fga": 199
  },
  "Julian Reese": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 2,
   "xfgm": 2.6,
   "fga": 5
  },
  "Julian Strawther": {
   "gp": 5,
   "tpm": 8,
   "xtpm": 9.22,
   "fgm": 12,
   "xfgm": 15.5,
   "fga": 39
  },
  "Julius Randle": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 36.75,
   "fgm": 156,
   "xfgm": 154.33,
   "fga": 321
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 12,
   "xfgm": 10.82,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 6.74,
   "fgm": 12,
   "xfgm": 12.38,
   "fga": 29
  },
  "Jusuf Nurkić": {
   "gp": 5,
   "tpm": 4,
   "xtpm": 3.17,
   "fgm": 13,
   "xfgm": 12.18,
   "fga": 26
  },
  "Karim López": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 3,
   "xfgm": 3.09,
   "fga": 7
  },
  "Karl-Anthony Towns": {
   "gp": 21,
   "tpm": 41,
   "xtpm": 37.68,
   "fgm": 166,
   "xfgm": 155.39,
   "fga": 306
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.36,
   "fgm": 42,
   "xfgm": 40.0,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 21.94,
   "fgm": 49,
   "xfgm": 51.33,
   "fga": 111
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.93,
   "fgm": 12,
   "xfgm": 17.18,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 22,
   "tpm": 29,
   "xtpm": 31.38,
   "fgm": 61,
   "xfgm": 76.66,
   "fga": 178
  },
  "Keegan Murray": {
   "gp": 15,
   "tpm": 18,
   "xtpm": 22.73,
   "fgm": 67,
   "xfgm": 69.16,
   "fga": 161
  },
  "Kel'el Ware": {
   "gp": 24,
   "tpm": 19,
   "xtpm": 22.94,
   "fgm": 99,
   "xfgm": 106.93,
   "fga": 202
  },
  "Keldon Johnson": {
   "gp": 24,
   "tpm": 11,
   "xtpm": 16.03,
   "fgm": 73,
   "xfgm": 82.58,
   "fga": 161
  },
  "Kelly Oubre Jr.": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 29.21,
   "fgm": 91,
   "xfgm": 86.03,
   "fga": 181
  },
  "Kenrich Williams": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 30.72,
   "fgm": 73,
   "xfgm": 71.24,
   "fga": 158
  },
  "Kentavious Caldwell-Pope": {
   "gp": 24,
   "tpm": 34,
   "xtpm": 27.69,
   "fgm": 52,
   "xfgm": 46.34,
   "fga": 116
  },
  "Keon Ellis": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 21.18,
   "fgm": 32,
   "xfgm": 35.18,
   "fga": 86
  },
  "Keshad Johnson": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Kevin Durant": {
   "gp": 23,
   "tpm": 37,
   "xtpm": 31.16,
   "fgm": 155,
   "xfgm": 128.89,
   "fga": 296
  },
  "Kevin Huerter": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 32.9,
   "fgm": 79,
   "xfgm": 79.82,
   "fga": 184
  },
  "Kevin Porter Jr.": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 3.53,
   "fga": 9
  },
  "Kevon Looney": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.24,
   "fga": 9
  },
  "Keyonte George": {
   "gp": 23,
   "tpm": 54,
   "xtpm": 53.95,
   "fgm": 153,
   "xfgm": 144.79,
   "fga": 345
  },
  "Khalifa Diop": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.66,
   "fga": 1
  },
  "Khaman Maluach": {
   "gp": 22,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 68,
   "xfgm": 62.98,
   "fga": 107
  },
  "Khris Middleton": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 9.27,
   "fgm": 19,
   "xfgm": 17.89,
   "fga": 45
  },
  "Kingston Flemings": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 10.61,
   "fgm": 50,
   "xfgm": 57.35,
   "fga": 116
  },
  "Klay Thompson": {
   "gp": 20,
   "tpm": 76,
   "xtpm": 66.28,
   "fgm": 99,
   "xfgm": 89.25,
   "fga": 236
  },
  "Koa Peat": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 12.08,
   "fga": 20
  },
  "Kobe Brown": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 4.26,
   "fgm": 12,
   "xfgm": 11.51,
   "fga": 25
  },
  "Kobe Bufkin": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Kobe Sanders": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 25.09,
   "fgm": 45,
   "xfgm": 50.09,
   "fga": 118
  },
  "Kon Knueppel": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 0,
   "xfgm": 0.35,
   "fga": 1
  },
  "Kris Dunn": {
   "gp": 22,
   "tpm": 14,
   "xtpm": 15.96,
   "fgm": 57,
   "xfgm": 60.1,
   "fga": 121
  },
  "Kris Murray": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 16.38,
   "fgm": 34,
   "xfgm": 37.67,
   "fga": 78
  },
  "Kyle Anderson": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.83,
   "fga": 20
  },
  "Kyle Filipowski": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 8.5,
   "fgm": 31,
   "xfgm": 33.32,
   "fga": 69
  },
  "Kyle Kuzma": {
   "gp": 22,
   "tpm": 40,
   "xtpm": 42.19,
   "fgm": 106,
   "xfgm": 110.04,
   "fga": 235
  },
  "Kyrie Irving": {
   "gp": 18,
   "tpm": 51,
   "xtpm": 53.43,
   "fgm": 130,
   "xfgm": 129.65,
   "fga": 304
  },
  "Kyshawn George": {
   "gp": 23,
   "tpm": 60,
   "xtpm": 51.65,
   "fgm": 154,
   "xfgm": 146.71,
   "fga": 323
  },
  "LJ Cryer": {
   "gp": 15,
   "tpm": 22,
   "xtpm": 20.48,
   "fgm": 31,
   "xfgm": 31.27,
   "fga": 81
  },
  "LaMelo Ball": {
   "gp": 19,
   "tpm": 63,
   "xtpm": 61.8,
   "fgm": 118,
   "xfgm": 120.97,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 7.05,
   "fgm": 21,
   "xfgm": 21.47,
   "fga": 51
  },
  "Landry Shamet": {
   "gp": 23,
   "tpm": 55,
   "xtpm": 42.08,
   "fgm": 87,
   "xfgm": 74.29,
   "fga": 175
  },
  "Larry Nance Jr.": {
   "gp": 21,
   "tpm": 17,
   "xtpm": 16.12,
   "fgm": 34,
   "xfgm": 30.98,
   "fga": 69
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.77,
   "fgm": 44,
   "xfgm": 46.39,
   "fga": 113
  },
  "Lawson Lovering": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 3.95,
   "fga": 7
  },
  "LeBron James": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 25.79,
   "fgm": 123,
   "xfgm": 117.74,
   "fga": 239
  },
  "Leaky Black": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 17.09,
   "fgm": 27,
   "xfgm": 27.75,
   "fga": 68
  },
  "Leonard Miller": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 11.01,
   "fgm": 27,
   "xfgm": 31.15,
   "fga": 63
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.37,
   "fgm": 9,
   "xfgm": 13.99,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 36.36,
   "fgm": 72,
   "xfgm": 83.66,
   "fga": 182
  },
  "Luka Dončić": {
   "gp": 21,
   "tpm": 96,
   "xtpm": 96.24,
   "fgm": 241,
   "xfgm": 219.28,
   "fga": 531
  },
  "Luka Garza": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 17.4,
   "fgm": 41,
   "xfgm": 42.44,
   "fga": 93
  },
  "Luke Kennard": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 30.07,
   "fgm": 56,
   "xfgm": 45.16,
   "fga": 118
  },
  "Luke Kornet": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 38.39,
   "fga": 62
  },
  "Malachi Smith": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 5,
   "xfgm": 4.78,
   "fga": 10
  },
  "Malevy Leons": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 3,
   "xfgm": 6.92,
   "fga": 14
  },
  "Malik Dia": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 2.62,
   "fga": 6
  },
  "Malik Monk": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 23.29,
   "fgm": 49,
   "xfgm": 53.49,
   "fga": 128
  },
  "Maliq Brown": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Marcus Sasser": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 12.11,
   "fgm": 23,
   "xfgm": 21.92,
   "fga": 55
  },
  "Marcus Smart": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 23.49,
   "fgm": 38,
   "xfgm": 41.57,
   "fga": 102
  },
  "Mario Hezonja": {
   "gp": 22,
   "tpm": 23,
   "xtpm": 25.97,
   "fgm": 73,
   "xfgm": 72.62,
   "fga": 153
  },
  "Marvin Bagley III": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 4.61,
   "fgm": 48,
   "xfgm": 49.73,
   "fga": 92
  },
  "Mason Plumlee": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Matas Buzelis": {
   "gp": 21,
   "tpm": 44,
   "xtpm": 43.3,
   "fgm": 112,
   "xfgm": 115.98,
   "fga": 245
  },
  "Matisse Thybulle": {
   "gp": 23,
   "tpm": 36,
   "xtpm": 33.41,
   "fgm": 58,
   "xfgm": 52.75,
   "fga": 129
  },
  "Max Christie": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 27.03,
   "fgm": 43,
   "xfgm": 42.78,
   "fga": 104
  },
  "Max Strus": {
   "gp": 16,
   "tpm": 31,
   "xtpm": 30.05,
   "fgm": 41,
   "xfgm": 49.56,
   "fga": 118
  },
  "Maxime Raynaud": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.74,
   "fga": 8
  },
  "Meleek Thomas": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 35.45,
   "fgm": 91,
   "xfgm": 85.0,
   "fga": 191
  },
  "Micah Peavy": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 11.75,
   "fgm": 21,
   "xfgm": 31.87,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 7.42,
   "fgm": 13,
   "xfgm": 14.9,
   "fga": 35
  },
  "Michael Porter Jr.": {
   "gp": 20,
   "tpm": 66,
   "xtpm": 59.36,
   "fgm": 133,
   "xfgm": 125.16,
   "fga": 288
  },
  "Mikal Bridges": {
   "gp": 23,
   "tpm": 29,
   "xtpm": 33.13,
   "fgm": 94,
   "xfgm": 94.54,
   "fga": 212
  },
  "Mike Conley": {
   "gp": 9,
   "tpm": 14,
   "xtpm": 6.03,
   "fgm": 17,
   "xfgm": 9.96,
   "fga": 25
  },
  "Mikel Brown Jr.": {
   "gp": 17,
   "tpm": 37,
   "xtpm": 35.96,
   "fgm": 72,
   "xfgm": 79.03,
   "fga": 186
  },
  "Miles Bridges": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 38.62,
   "fgm": 118,
   "xfgm": 115.35,
   "fga": 248
  },
  "Miles McBride": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 32.64,
   "fgm": 46,
   "xfgm": 44.52,
   "fga": 114
  },
  "Mitchell Robinson": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 35.56,
   "fga": 55
  },
  "Mo Bamba": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 4.61,
   "fgm": 55,
   "xfgm": 46.11,
   "fga": 80
  },
  "Mohamed Diawara": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 10.31,
   "fgm": 16,
   "xfgm": 17.34,
   "fga": 40
  },
  "Morez Johnson Jr.": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 8.44,
   "fgm": 53,
   "xfgm": 62.13,
   "fga": 119
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.33,
   "fgm": 56,
   "xfgm": 49.09,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.73,
   "fga": 6
  },
  "Moussa Diabaté": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 67,
   "xfgm": 64.3,
   "fga": 104
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.73,
   "fgm": 54,
   "xfgm": 58.02,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 8.9,
   "fgm": 17,
   "xfgm": 14.36,
   "fga": 34
  },
  "Naji Marshall": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 21.68,
   "fgm": 72,
   "xfgm": 77.2,
   "fga": 167
  },
  "Nate Ament": {
   "gp": 22,
   "tpm": 17,
   "xtpm": 20.62,
   "fgm": 47,
   "xfgm": 55.16,
   "fga": 117
  },
  "Nate Bittle": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Naz Reid": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 48.82,
   "fgm": 128,
   "xfgm": 151.46,
   "fga": 337
  },
  "Neemias Queta": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 3.26,
   "fgm": 92,
   "xfgm": 86.86,
   "fga": 150
  },
  "Nic Claxton": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 32.73,
   "fga": 57
  },
  "Nick Martinelli": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 7,
   "xfgm": 5.23,
   "fga": 11
  },
  "Nick Richards": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 1.45,
   "fga": 3
  },
  "Nickeil Alexander-Walker": {
   "gp": 22,
   "tpm": 71,
   "xtpm": 74.46,
   "fgm": 148,
   "xfgm": 160.5,
   "fga": 365
  },
  "Nikola Jokić": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 30.29,
   "fgm": 197,
   "xfgm": 171.07,
   "fga": 372
  },
  "Nikola Jović": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 7.48,
   "fgm": 11,
   "xfgm": 16.23,
   "fga": 36
  },
  "Nikola Topić": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 4.35,
   "fga": 10
  },
  "Nikola Vučević": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 13.14,
   "fgm": 29,
   "xfgm": 30.13,
   "fga": 72
  },
  "Nique Clifford": {
   "gp": 20,
   "tpm": 5,
   "xtpm": 8.5,
   "fgm": 28,
   "xfgm": 32.47,
   "fga": 69
  },
  "Noa Essengue": {
   "gp": 20,
   "tpm": 13,
   "xtpm": 14.61,
   "fgm": 40,
   "xfgm": 44.18,
   "fga": 89
  },
  "Noah Clowney": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 28.86,
   "fgm": 59,
   "xfgm": 57.64,
   "fga": 132
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.42,
   "fgm": 69,
   "xfgm": 61.37,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 10,
   "xfgm": 8.89,
   "fga": 16
  },
  "Norman Powell": {
   "gp": 13,
   "tpm": 30,
   "xtpm": 31.01,
   "fgm": 86,
   "xfgm": 86.86,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 18,
   "tpm": 34,
   "xtpm": 38.08,
   "fgm": 85,
   "xfgm": 99.8,
   "fga": 212
  },
  "Obi Toppin": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 29.56,
   "fgm": 79,
   "xfgm": 76.55,
   "fga": 160
  },
  "Olivier-Maxence Prosper": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 9.72,
   "fgm": 31,
   "xfgm": 35.31,
   "fga": 69
  },
  "Onyeka Okongwu": {
   "gp": 22,
   "tpm": 35,
   "xtpm": 41.68,
   "fgm": 114,
   "xfgm": 109.33,
   "fga": 237
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.73,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 53,
   "xfgm": 51.15,
   "fga": 90
  },
  "Ousmane Dieng": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 13.42,
   "fgm": 31,
   "xfgm": 28.3,
   "fga": 66
  },
  "P.J. Washington": {
   "gp": 20,
   "tpm": 45,
   "xtpm": 45.61,
   "fgm": 96,
   "xfgm": 95.92,
   "fga": 222
  },
  "PJ Hall": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 0,
   "xfgm": 1.06,
   "fga": 3
  },
  "Pacôme Dadiet": {
   "gp": 10,
   "tpm": 6,
   "xtpm": 6.05,
   "fgm": 17,
   "xfgm": 18.25,
   "fga": 38
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.13,
   "fgm": 16,
   "xfgm": 10.79,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 36.08,
   "fgm": 181,
   "xfgm": 170.12,
   "fga": 355
  },
  "Pat Spencer": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 2.87,
   "fga": 6
  },
  "Patrick Williams": {
   "gp": 14,
   "tpm": 16,
   "xtpm": 14.9,
   "fgm": 34,
   "xfgm": 37.64,
   "fga": 80
  },
  "Paul George": {
   "gp": 19,
   "tpm": 58,
   "xtpm": 51.63,
   "fgm": 130,
   "xfgm": 124.09,
   "fga": 292
  },
  "Paul Reed": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 5.31,
   "fgm": 97,
   "xfgm": 92.64,
   "fga": 172
  },
  "Payton Pritchard": {
   "gp": 23,
   "tpm": 53,
   "xtpm": 52.9,
   "fgm": 109,
   "xfgm": 106.14,
   "fga": 262
  },
  "Pelle Larsson": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 20.11,
   "fgm": 62,
   "xfgm": 59.83,
   "fga": 127
  },
  "Pete Nance": {
   "gp": 7,
   "tpm": 6,
   "xtpm": 6.37,
   "fgm": 14,
   "xfgm": 12.49,
   "fga": 29
  },
  "Peyton Watson": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 29.56,
   "fgm": 84,
   "xfgm": 93.88,
   "fga": 197
  },
  "Precious Achiuwa": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 6.39,
   "fgm": 74,
   "xfgm": 71.56,
   "fga": 143
  },
  "Quentin Grimes": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 32.92,
   "fgm": 79,
   "xfgm": 78.59,
   "fga": 171
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.07,
   "fgm": 70,
   "xfgm": 68.68,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 11.37,
   "fgm": 22,
   "xfgm": 24.04,
   "fga": 55
  },
  "RJ Barrett": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 26.14,
   "fgm": 113,
   "xfgm": 117.86,
   "fga": 239
  },
  "Rasheer Fleming": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 2.85,
   "fgm": 3,
   "xfgm": 5.71,
   "fga": 13
  },
  "RayJ Dennis": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.83,
   "fgm": 7,
   "xfgm": 8.95,
   "fga": 20
  },
  "Rayan Rupert": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.85,
   "fgm": 5,
   "xfgm": 5.71,
   "fga": 13
  },
  "Reece Beekman": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Reed Sheppard": {
   "gp": 20,
   "tpm": 44,
   "xtpm": 41.01,
   "fgm": 68,
   "xfgm": 64.75,
   "fga": 162
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.89,
   "fgm": 5,
   "xfgm": 7.37,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 44,
   "xfgm": 42.49,
   "fga": 69
  },
  "Rocco Zikarsky": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Ron Harper Jr.": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 8.22,
   "fgm": 14,
   "xfgm": 14.37,
   "fga": 34
  },
  "Ronald Holland II": {
   "gp": 19,
   "tpm": 13,
   "xtpm": 15.35,
   "fgm": 41,
   "xfgm": 53.06,
   "fga": 108
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.16,
   "fgm": 29,
   "xfgm": 30.77,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 70,
   "xfgm": 83.08,
   "fga": 135
  },
  "Rui Hachimura": {
   "gp": 19,
   "tpm": 43,
   "xtpm": 37.17,
   "fgm": 100,
   "xfgm": 99.77,
   "fga": 225
  },
  "Ryan Conwell": {
   "gp": 19,
   "tpm": 29,
   "xtpm": 29.45,
   "fgm": 43,
   "xfgm": 46.96,
   "fga": 115
  },
  "Ryan Dunn": {
   "gp": 22,
   "tpm": 16,
   "xtpm": 12.92,
   "fgm": 35,
   "xfgm": 35.54,
   "fga": 75
  },
  "Ryan Kalkbrenner": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 32.27,
   "fga": 51
  },
  "Ryan Nembhard": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.52,
   "fgm": 16,
   "xfgm": 16.69,
   "fga": 36
  },
  "Ryan Rollins": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 40.73,
   "fgm": 94,
   "xfgm": 109.13,
   "fga": 242
  },
  "Saddiq Bey": {
   "gp": 23,
   "tpm": 48,
   "xtpm": 51.43,
   "fgm": 119,
   "xfgm": 129.0,
   "fga": 294
  },
  "Sam Hauser": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 43.62,
   "fgm": 63,
   "xfgm": 55.16,
   "fga": 145
  },
  "Sam Merrill": {
   "gp": 17,
   "tpm": 30,
   "xtpm": 29.79,
   "fgm": 46,
   "xfgm": 45.79,
   "fga": 112
  },
  "Sandro Mamukelashvili": {
   "gp": 23,
   "tpm": 29,
   "xtpm": 30.16,
   "fgm": 72,
   "xfgm": 75.79,
   "fga": 167
  },
  "Santi Aldama": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 11.37,
   "fgm": 28,
   "xfgm": 26.71,
   "fga": 60
  },
  "Scoot Henderson": {
   "gp": 23,
   "tpm": 32,
   "xtpm": 40.73,
   "fgm": 89,
   "xfgm": 103.58,
   "fga": 233
  },
  "Scottie Barnes": {
   "gp": 15,
   "tpm": 17,
   "xtpm": 19.53,
   "fgm": 165,
   "xfgm": 154.08,
   "fga": 326
  },
  "Scotty Pippen Jr.": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 3.18,
   "fgm": 11,
   "xfgm": 11.1,
   "fga": 26
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 9,
   "xfgm": 7.63,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 22,
   "tpm": 52,
   "xtpm": 50.01,
   "fgm": 250,
   "xfgm": 239.45,
   "fga": 529
  },
  "Sidy Cissoko": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 34.21,
   "fgm": 58,
   "xfgm": 62.31,
   "fga": 141
  },
  "Simone Fontecchio": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 8.89,
   "fgm": 14,
   "xfgm": 15.44,
   "fga": 36
  },
  "Sion James": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 26.75,
   "fgm": 39,
   "xfgm": 48.93,
   "fga": 113
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.18,
   "fgm": 14,
   "xfgm": 13.99,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 10,
   "tpm": 43,
   "xtpm": 33.18,
   "fgm": 80,
   "xfgm": 65.56,
   "fga": 160
  },
  "Stephon Castle": {
   "gp": 23,
   "tpm": 58,
   "xtpm": 50.86,
   "fgm": 145,
   "xfgm": 147.43,
   "fga": 328
  },
  "Steven Adams": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 13.62,
   "fga": 23
  },
  "Svi Mykhailiuk": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 31.18,
   "fgm": 50,
   "xfgm": 50.69,
   "fga": 127
  },
  "T.J. McConnell": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 34,
   "xfgm": 30.57,
   "fga": 65
  },
  "Tacko Fall": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 6.15,
   "fga": 10
  },
  "Tari Eason": {
   "gp": 23,
   "tpm": 24,
   "xtpm": 26.52,
   "fgm": 90,
   "xfgm": 95.07,
   "fga": 192
  },
  "Tarris Reed Jr.": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 9.58,
   "fga": 17
  },
  "Taurean Prince": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 2,
   "xfgm": 2.52,
   "fga": 6
  },
  "Taylor Hendricks": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 17.07,
   "fgm": 57,
   "xfgm": 52.2,
   "fga": 107
  },
  "Terance Mann": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.29,
   "fgm": 5,
   "xfgm": 7.96,
   "fga": 19
  },
  "Terrence Shannon Jr": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 27.03,
   "fgm": 94,
   "xfgm": 93.68,
   "fga": 195
  },
  "Thomas Bryant": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 17.37,
   "fgm": 40,
   "xfgm": 39.92,
   "fga": 86
  },
  "Tidjane Salaün": {
   "gp": 18,
   "tpm": 16,
   "xtpm": 17.07,
   "fgm": 30,
   "xfgm": 30.46,
   "fga": 70
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.9,
   "fgm": 16,
   "xfgm": 25.75,
   "fga": 64
  },
  "Tobe Awaka": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 2.42,
   "fga": 4
  },
  "Tobi Lawal": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 5,
   "xfgm": 6.1,
   "fga": 12
  },
  "Tolu Smith": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.88,
   "fga": 15
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.62,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 23,
   "tpm": 58,
   "xtpm": 55.44,
   "fgm": 100,
   "xfgm": 97.73,
   "fga": 228
  },
  "Trae Young": {
   "gp": 23,
   "tpm": 53,
   "xtpm": 51.86,
   "fgm": 109,
   "xfgm": 114.81,
   "fga": 279
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.67,
   "fga": 32
  },
  "Tre Donaldson": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 0,
   "xfgm": 1.92,
   "fga": 5
  },
  "Tre Johnson": {
   "gp": 21,
   "tpm": 29,
   "xtpm": 36.06,
   "fgm": 63,
   "xfgm": 67.97,
   "fga": 171
  },
  "Tre Jones": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 10.96,
   "fgm": 86,
   "xfgm": 97.33,
   "fga": 179
  },
  "Tre Mann": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 4,
   "xfgm": 6.5,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.52,
   "fgm": 17,
   "xfgm": 18.2,
   "fga": 34
  },
  "Trevon Brazile": {
   "gp": 21,
   "tpm": 14,
   "xtpm": 12.79,
   "fgm": 47,
   "xfgm": 41.99,
   "fga": 83
  },
  "Trey Lyles": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 28.91,
   "fgm": 58,
   "xfgm": 54.51,
   "fga": 125
  },
  "Trey Murphy III": {
   "gp": 14,
   "tpm": 34,
   "xtpm": 33.12,
   "fgm": 80,
   "xfgm": 78.18,
   "fga": 174
  },
  "Tristan Enaruna": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.78,
   "fgm": 3,
   "xfgm": 5.07,
   "fga": 10
  },
  "Tristan da Silva": {
   "gp": 19,
   "tpm": 69,
   "xtpm": 54.63,
   "fgm": 101,
   "xfgm": 82.0,
   "fga": 205
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 46.86,
   "fgm": 152,
   "xfgm": 138.39,
   "fga": 334
  },
  "Tyler Herro": {
   "gp": 22,
   "tpm": 64,
   "xtpm": 56.1,
   "fgm": 166,
   "xfgm": 161.52,
   "fga": 361
  },
  "Tyler Kolek": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.66,
   "fgm": 25,
   "xfgm": 28.8,
   "fga": 64
  },
  "Tyler Nickel": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 2,
   "xfgm": 2.07,
   "fga": 5
  },
  "Tyrese Haliburton": {
   "gp": 5,
   "tpm": 12,
   "xtpm": 11.0,
   "fgm": 35,
   "xfgm": 29.77,
   "fga": 69
  },
  "Tyrese Maxey": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 54.36,
   "fgm": 187,
   "xfgm": 188.62,
   "fga": 403
  },
  "Tyrese Proctor": {
   "gp": 22,
   "tpm": 30,
   "xtpm": 26.18,
   "fgm": 67,
   "xfgm": 63.48,
   "fga": 145
  },
  "Tyus Jones": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 6.33,
   "fgm": 13,
   "xfgm": 17.01,
   "fga": 40
  },
  "VJ Edgecombe": {
   "gp": 23,
   "tpm": 39,
   "xtpm": 39.69,
   "fgm": 126,
   "xfgm": 130.69,
   "fga": 275
  },
  "Victor Wembanyama": {
   "gp": 22,
   "tpm": 47,
   "xtpm": 50.01,
   "fgm": 255,
   "xfgm": 234.01,
   "fga": 471
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.3,
   "fgm": 6,
   "xfgm": 7.9,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 22,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 120,
   "xfgm": 115.32,
   "fga": 184
  },
  "Walter Clayton Jr.": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 23.31,
   "fgm": 50,
   "xfgm": 50.04,
   "fga": 117
  },
  "Wendell Carter Jr.": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 19.27,
   "fgm": 93,
   "xfgm": 82.49,
   "fga": 166
  },
  "Will Richard": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.21,
   "fgm": 46,
   "xfgm": 46.22,
   "fga": 100
  },
  "Will Riley": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 9.27,
   "fgm": 25,
   "xfgm": 27.4,
   "fga": 57
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.52,
   "fgm": 10,
   "xfgm": 10.11,
   "fga": 22
  },
  "Yanic Konan Niederhäuser": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 7,
   "xfgm": 9.02,
   "fga": 16
  },
  "Yaxel Lendeborg": {
   "gp": 21,
   "tpm": 41,
   "xtpm": 39.88,
   "fgm": 140,
   "xfgm": 142.88,
   "fga": 306
  },
  "Yves Missi": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 23,
   "xfgm": 34.92,
   "fga": 58
  },
  "Zaccharie Risacher": {
   "gp": 22,
   "tpm": 20,
   "xtpm": 26.53,
   "fgm": 77,
   "xfgm": 82.81,
   "fga": 171
  },
  "Zach Collins": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 6.74,
   "fgm": 18,
   "xfgm": 24.02,
   "fga": 49
  },
  "Zach Edey": {
   "gp": 18,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 60,
   "xfgm": 58.34,
   "fga": 102
  },
  "Zach LaVine": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 37.79,
   "fgm": 112,
   "xfgm": 97.85,
   "fga": 226
  },
  "Zack Austin": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 0.7,
   "fga": 2
  },
  "Zeke Nnaji": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.52,
   "fga": 5
  },
  "Ziaire Williams": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 28.05,
   "fgm": 65,
   "xfgm": 53.68,
   "fga": 123
  },
  "Zion Williamson": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 6.35,
   "fgm": 167,
   "xfgm": 161.22,
   "fga": 276
  },
  "Zuby Ejiofor": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 8.16,
   "fgm": 29,
   "xfgm": 31.87,
   "fga": 60
  },
  "Zyon Pullin": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 11,
   "xfgm": 9.7,
   "fga": 21
  }
 }
};
