// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-30 · Saison 2026-27 · Stand 2026-12-29
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Wed, 30 Dec 2026 16:52:42 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-29",
  "players": 506,
  "games": 490,
  "shots": 85598,
  "assetUpdated": "Wed, 30 Dec 2026 16:52:42 GMT",
  "zoneRates": {
   "C3": 0.3734,
   "AB3": 0.3542,
   "RA": 0.6561,
   "PAINT": 0.4389,
   "MID": 0.4031
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 38.45,
   "fgm": 176,
   "xfgm": 202.07,
   "fga": 415
  },
  "AJ Green": {
   "gp": 33,
   "tpm": 64,
   "xtpm": 56.66,
   "fgm": 71,
   "xfgm": 64.34,
   "fga": 175
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 3,
   "xfgm": 5.52,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 34.29,
   "fgm": 106,
   "xfgm": 125.65,
   "fga": 253
  },
  "Aaron Nesmith": {
   "gp": 29,
   "tpm": 58,
   "xtpm": 55.87,
   "fgm": 127,
   "xfgm": 130.54,
   "fga": 297
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.63,
   "fgm": 135,
   "xfgm": 129.15,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 33,
   "tpm": 60,
   "xtpm": 65.51,
   "fgm": 197,
   "xfgm": 178.19,
   "fga": 402
  },
  "Aday Mara": {
   "gp": 28,
   "tpm": 2,
   "xtpm": 1.42,
   "fgm": 144,
   "xfgm": 133.45,
   "fga": 230
  },
  "Adem Bona": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 1.44,
   "fgm": 35,
   "xfgm": 41.88,
   "fga": 69
  },
  "Adou Thiero": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 2.91,
   "fgm": 12,
   "xfgm": 17.79,
   "fga": 32
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.47,
   "fgm": 169,
   "xfgm": 168.1,
   "fga": 345
  },
  "Al Horford": {
   "gp": 28,
   "tpm": 27,
   "xtpm": 33.56,
   "fgm": 46,
   "xfgm": 55.04,
   "fga": 135
  },
  "Alex Caruso": {
   "gp": 22,
   "tpm": 32,
   "xtpm": 28.84,
   "fgm": 62,
   "xfgm": 60.08,
   "fga": 136
  },
  "Alex Karaban": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 4.98,
   "fgm": 5,
   "xfgm": 6.73,
   "fga": 17
  },
  "Alex Morales": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 3.95,
   "fgm": 10,
   "xfgm": 10.7,
   "fga": 22
  },
  "Alex Sarr": {
   "gp": 32,
   "tpm": 45,
   "xtpm": 41.73,
   "fgm": 132,
   "xfgm": 128.59,
   "fga": 271
  },
  "Alijah Martin": {
   "gp": 30,
   "tpm": 24,
   "xtpm": 19.45,
   "fgm": 55,
   "xfgm": 51.12,
   "fga": 108
  },
  "Allen Graves": {
   "gp": 32,
   "tpm": 25,
   "xtpm": 30.47,
   "fgm": 69,
   "xfgm": 80.68,
   "fga": 173
  },
  "Alperen Sengun": {
   "gp": 29,
   "tpm": 27,
   "xtpm": 23.85,
   "fgm": 252,
   "xfgm": 242.9,
   "fga": 450
  },
  "Alpha Diallo": {
   "gp": 13,
   "tpm": 3,
   "xtpm": 4.64,
   "fgm": 9,
   "xfgm": 11.17,
   "fga": 24
  },
  "Amari Williams": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Amen Thompson": {
   "gp": 31,
   "tpm": 18,
   "xtpm": 16.15,
   "fgm": 200,
   "xfgm": 191.28,
   "fga": 347
  },
  "Andre Drummond": {
   "gp": 22,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.53,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 29,
   "tpm": 49,
   "xtpm": 50.47,
   "fgm": 126,
   "xfgm": 141.55,
   "fga": 329
  },
  "Andrew Wiggins": {
   "gp": 31,
   "tpm": 36,
   "xtpm": 39.03,
   "fgm": 84,
   "xfgm": 88.34,
   "fga": 205
  },
  "Anfernee Simons": {
   "gp": 33,
   "tpm": 71,
   "xtpm": 66.84,
   "fgm": 109,
   "xfgm": 107.93,
   "fga": 268
  },
  "Anthony Black": {
   "gp": 28,
   "tpm": 42,
   "xtpm": 42.81,
   "fgm": 124,
   "xfgm": 137.23,
   "fga": 298
  },
  "Anthony Davis": {
   "gp": 27,
   "tpm": 18,
   "xtpm": 19.18,
   "fgm": 250,
   "xfgm": 239.4,
   "fga": 474
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.02,
   "fgm": 50,
   "xfgm": 46.44,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 3.63,
   "fga": 6
  },
  "Asa Newell": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.87,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 31,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 144,
   "xfgm": 157.64,
   "fga": 273
  },
  "Austin Reaves": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 62.85,
   "fgm": 227,
   "xfgm": 215.45,
   "fga": 475
  },
  "Ayo Dosunmu": {
   "gp": 34,
   "tpm": 70,
   "xtpm": 61.07,
   "fgm": 235,
   "xfgm": 232.12,
   "fga": 474
  },
  "Baba Miller": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 9.98,
   "fgm": 51,
   "xfgm": 47.38,
   "fga": 93
  },
  "Bam Adebayo": {
   "gp": 33,
   "tpm": 32,
   "xtpm": 38.79,
   "fgm": 217,
   "xfgm": 198.24,
   "fga": 421
  },
  "Baylor Scheierman": {
   "gp": 31,
   "tpm": 45,
   "xtpm": 38.68,
   "fgm": 74,
   "xfgm": 68.97,
   "fga": 170
  },
  "Ben Saraf": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 2.76,
   "fga": 5
  },
  "Ben Sheppard": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 1,
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 11.02,
   "fgm": 25,
   "xfgm": 32.88,
   "fga": 70
  },
  "Bennett Stirtz": {
   "gp": 33,
   "tpm": 64,
   "xtpm": 55.54,
   "fgm": 102,
   "xfgm": 94.65,
   "fga": 229
  },
  "Bilal Coulibaly": {
   "gp": 32,
   "tpm": 23,
   "xtpm": 30.96,
   "fgm": 75,
   "xfgm": 80.24,
   "fga": 168
  },
  "Blake Wesley": {
   "gp": 8,
   "tpm": 5,
   "xtpm": 5.37,
   "fgm": 9,
   "xfgm": 13.87,
   "fga": 29
  },
  "Bobby Portis Jr.": {
   "gp": 33,
   "tpm": 44,
   "xtpm": 48.08,
   "fgm": 86,
   "xfgm": 96.05,
   "fga": 230
  },
  "Bogdan Bogdanović": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.94,
   "fgm": 39,
   "xfgm": 33.8,
   "fga": 88
  },
  "Bogoljub Marković": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.32,
   "fga": 4
  },
  "Bones Hyland": {
   "gp": 29,
   "tpm": 77,
   "xtpm": 63.97,
   "fgm": 127,
   "xfgm": 118.51,
   "fga": 279
  },
  "Braden Smith": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 27,
   "xfgm": 29.51,
   "fga": 66
  },
  "Branden Carlson": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 7.18,
   "fgm": 15,
   "xfgm": 18.09,
   "fga": 38
  },
  "Brandin Podziemski": {
   "gp": 31,
   "tpm": 90,
   "xtpm": 78.76,
   "fgm": 182,
   "xfgm": 158.23,
   "fga": 382
  },
  "Brandon Ingram": {
   "gp": 15,
   "tpm": 19,
   "xtpm": 21.39,
   "fgm": 83,
   "xfgm": 87.81,
   "fga": 207
  },
  "Brandon Miller": {
   "gp": 30,
   "tpm": 79,
   "xtpm": 95.63,
   "fgm": 209,
   "xfgm": 227.66,
   "fga": 540
  },
  "Brandon Williams": {
   "gp": 26,
   "tpm": 20,
   "xtpm": 25.58,
   "fgm": 96,
   "xfgm": 103.1,
   "fga": 226
  },
  "Brayden Burries": {
   "gp": 34,
   "tpm": 43,
   "xtpm": 47.45,
   "fgm": 152,
   "xfgm": 157.85,
   "fga": 344
  },
  "Brice Sensabaugh": {
   "gp": 33,
   "tpm": 65,
   "xtpm": 55.52,
   "fgm": 144,
   "xfgm": 123.88,
   "fga": 300
  },
  "Bronny James": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 5,
   "xfgm": 3.66,
   "fga": 8
  },
  "Brook Lopez": {
   "gp": 32,
   "tpm": 61,
   "xtpm": 50.58,
   "fgm": 149,
   "xfgm": 133.08,
   "fga": 299
  },
  "Brooks Barnhizer": {
   "gp": 21,
   "tpm": 1,
   "xtpm": 1.81,
   "fgm": 10,
   "xfgm": 12.1,
   "fga": 23
  },
  "Bruce Thornton": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 4.98,
   "fgm": 13,
   "xfgm": 10.61,
   "fga": 26
  },
  "Bryce Hopkins": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 19,
   "xfgm": 19.37,
   "fga": 36
  },
  "Bryce McGowens": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 12.22,
   "fgm": 39,
   "xfgm": 36.89,
   "fga": 79
  },
  "Bub Carrington": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 26.76,
   "fgm": 40,
   "xfgm": 38.64,
   "fga": 100
  },
  "Buddy Hield": {
   "gp": 30,
   "tpm": 77,
   "xtpm": 59.31,
   "fgm": 113,
   "xfgm": 96.41,
   "fga": 231
  },
  "CJ McCollum": {
   "gp": 15,
   "tpm": 25,
   "xtpm": 26.23,
   "fgm": 75,
   "xfgm": 77.6,
   "fga": 177
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.7,
   "fgm": 128,
   "xfgm": 124.98,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 3.54,
   "fgm": 2,
   "xfgm": 4.42,
   "fga": 12
  },
  "Caleb Martin": {
   "gp": 24,
   "tpm": 35,
   "xtpm": 28.59,
   "fgm": 69,
   "xfgm": 62.28,
   "fga": 148
  },
  "Caleb Wilson": {
   "gp": 12,
   "tpm": 25,
   "xtpm": 28.17,
   "fgm": 74,
   "xfgm": 83.85,
   "fga": 181
  },
  "Cam Christie": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.87,
   "fgm": 15,
   "xfgm": 18.02,
   "fga": 41
  },
  "Cam Spencer": {
   "gp": 35,
   "tpm": 76,
   "xtpm": 59.64,
   "fgm": 168,
   "xfgm": 139.09,
   "fga": 339
  },
  "Cam Thomas": {
   "gp": 12,
   "tpm": 15,
   "xtpm": 13.87,
   "fgm": 45,
   "xfgm": 42.85,
   "fga": 98
  },
  "Cam Whitmore": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 7,
   "xfgm": 5.79,
   "fga": 11
  },
  "Cameron Boozer": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 37.01,
   "fgm": 100,
   "xfgm": 115.13,
   "fga": 248
  },
  "Cameron Carr": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 9.27,
   "fgm": 13,
   "xfgm": 15.29,
   "fga": 37
  },
  "Cameron Johnson": {
   "gp": 28,
   "tpm": 51,
   "xtpm": 55.46,
   "fgm": 116,
   "xfgm": 115.81,
   "fga": 267
  },
  "Caris LeVert": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.19,
   "fgm": 10,
   "xfgm": 13.22,
   "fga": 27
  },
  "Carson Cooper": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 4.16,
   "fga": 7
  },
  "Carter Bryant": {
   "gp": 34,
   "tpm": 42,
   "xtpm": 42.35,
   "fgm": 67,
   "xfgm": 67.04,
   "fga": 158
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.58,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 34,
   "tpm": 89,
   "xtpm": 80.47,
   "fgm": 216,
   "xfgm": 204.21,
   "fga": 465
  },
  "Chaney Johnson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 9.7,
   "fgm": 22,
   "xfgm": 27.55,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 31,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 120,
   "xfgm": 103.35,
   "fga": 187
  },
  "Chaz Lanier": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 13.28,
   "fgm": 23,
   "xfgm": 18.18,
   "fga": 47
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 11,
   "xfgm": 14.58,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.33,
   "fgm": 11,
   "xfgm": 13.96,
   "fga": 28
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
   "gp": 11,
   "tpm": 10,
   "xtpm": 11.8,
   "fgm": 13,
   "xfgm": 15.05,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 31,
   "tpm": 47,
   "xtpm": 41.93,
   "fgm": 80,
   "xfgm": 74.31,
   "fga": 184
  },
  "Christian Braun": {
   "gp": 30,
   "tpm": 47,
   "xtpm": 43.73,
   "fgm": 143,
   "xfgm": 136.04,
   "fga": 281
  },
  "Clint Capela": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 16.63,
   "fga": 27
  },
  "Coby White": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 51.44,
   "fgm": 124,
   "xfgm": 134.0,
   "fga": 300
  },
  "Cody Williams": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 3.26,
   "fgm": 7,
   "xfgm": 10.49,
   "fga": 22
  },
  "Colin Castleton": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 8.76,
   "fga": 15
  },
  "Collin Gillespie": {
   "gp": 27,
   "tpm": 64,
   "xtpm": 60.78,
   "fgm": 101,
   "xfgm": 93.42,
   "fga": 238
  },
  "Collin Murray-Boyles": {
   "gp": 26,
   "tpm": 14,
   "xtpm": 15.01,
   "fgm": 108,
   "xfgm": 118.45,
   "fga": 220
  },
  "Collin Sexton": {
   "gp": 32,
   "tpm": 31,
   "xtpm": 37.85,
   "fgm": 119,
   "xfgm": 121.31,
   "fga": 261
  },
  "Cooper Flagg": {
   "gp": 30,
   "tpm": 49,
   "xtpm": 55.09,
   "fgm": 277,
   "xfgm": 268.13,
   "fga": 565
  },
  "Corey Kispert": {
   "gp": 24,
   "tpm": 44,
   "xtpm": 42.23,
   "fgm": 81,
   "xfgm": 75.94,
   "fga": 177
  },
  "Cormac Ryan": {
   "gp": 6,
   "tpm": 5,
   "xtpm": 3.25,
   "fgm": 6,
   "xfgm": 5.65,
   "fga": 13
  },
  "Craig Porter Jr.": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 5.76,
   "fgm": 21,
   "xfgm": 22.74,
   "fga": 47
  },
  "DaRon Holmes II": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 2.48,
   "fgm": 3,
   "xfgm": 4.45,
   "fga": 10
  },
  "Daeqwon Plowden": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 14.95,
   "fgm": 22,
   "xfgm": 24.59,
   "fga": 59
  },
  "Dailyn Swain": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.9,
   "fgm": 12,
   "xfgm": 14.37,
   "fga": 30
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
   "gp": 10,
   "tpm": 6,
   "xtpm": 6.08,
   "fgm": 10,
   "xfgm": 11.55,
   "fga": 26
  },
  "Damian Lillard": {
   "gp": 19,
   "tpm": 59,
   "xtpm": 62.1,
   "fgm": 114,
   "xfgm": 121.22,
   "fga": 287
  },
  "Daniel Gafford": {
   "gp": 31,
   "tpm": 10,
   "xtpm": 5.35,
   "fgm": 129,
   "xfgm": 110.74,
   "fga": 192
  },
  "Daniss Jenkins": {
   "gp": 32,
   "tpm": 76,
   "xtpm": 66.89,
   "fgm": 169,
   "xfgm": 165.06,
   "fga": 383
  },
  "Danny Wolf": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 44.77,
   "fgm": 83,
   "xfgm": 86.98,
   "fga": 197
  },
  "Darius Acuff Jr.": {
   "gp": 31,
   "tpm": 91,
   "xtpm": 96.42,
   "fgm": 281,
   "xfgm": 302.37,
   "fga": 698
  },
  "Darius Garland": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 61.02,
   "fgm": 192,
   "xfgm": 178.39,
   "fga": 410
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.14,
   "fgm": 146,
   "xfgm": 153.04,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.13,
   "fgm": 5,
   "xfgm": 8.81,
   "fga": 19
  },
  "Davion Mitchell": {
   "gp": 32,
   "tpm": 61,
   "xtpm": 55.5,
   "fgm": 176,
   "xfgm": 169.26,
   "fga": 357
  },
  "Day'Ron Sharpe": {
   "gp": 32,
   "tpm": 11,
   "xtpm": 11.13,
   "fgm": 109,
   "xfgm": 118.06,
   "fga": 204
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.73,
   "fgm": 94,
   "xfgm": 93.25,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 29,
   "tpm": 59,
   "xtpm": 54.15,
   "fgm": 138,
   "xfgm": 133.44,
   "fga": 313
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.49,
   "fgm": 77,
   "xfgm": 81.13,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.19,
   "fga": 14
  },
  "DeMar DeRozan": {
   "gp": 26,
   "tpm": 4,
   "xtpm": 9.75,
   "fgm": 80,
   "xfgm": 87.25,
   "fga": 195
  },
  "Dean Wade": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 20.32,
   "fgm": 34,
   "xfgm": 32.98,
   "fga": 78
  },
  "Deandre Ayton": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 47,
   "xfgm": 40.89,
   "fga": 68
  },
  "Dejounte Murray": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 22.17,
   "fgm": 90,
   "xfgm": 98.19,
   "fga": 211
  },
  "Deni Avdija": {
   "gp": 31,
   "tpm": 60,
   "xtpm": 65.36,
   "fgm": 236,
   "xfgm": 247.38,
   "fga": 502
  },
  "Dennis Schröder": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 23.47,
   "fgm": 69,
   "xfgm": 78.47,
   "fga": 171
  },
  "Derik Queen": {
   "gp": 34,
   "tpm": 14,
   "xtpm": 14.26,
   "fgm": 133,
   "xfgm": 144.63,
   "fga": 273
  },
  "Derrick Jones Jr.": {
   "gp": 30,
   "tpm": 42,
   "xtpm": 34.33,
   "fgm": 114,
   "xfgm": 106.19,
   "fga": 216
  },
  "Derrick White": {
   "gp": 30,
   "tpm": 61,
   "xtpm": 63.71,
   "fgm": 149,
   "xfgm": 149.68,
   "fga": 353
  },
  "Desmond Bane": {
   "gp": 31,
   "tpm": 126,
   "xtpm": 104.3,
   "fgm": 193,
   "xfgm": 177.5,
   "fga": 436
  },
  "Devin Booker": {
   "gp": 32,
   "tpm": 74,
   "xtpm": 73.4,
   "fgm": 282,
   "xfgm": 262.88,
   "fga": 614
  },
  "Devin Carter": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 0,
   "xfgm": 2.16,
   "fga": 5
  },
  "Devin Vassell": {
   "gp": 32,
   "tpm": 57,
   "xtpm": 59.28,
   "fgm": 135,
   "xfgm": 140.53,
   "fga": 327
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.51,
   "fgm": 180,
   "xfgm": 160.39,
   "fga": 367
  },
  "Dillon Mitchell": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Domantas Sabonis": {
   "gp": 30,
   "tpm": 7,
   "xtpm": 6.04,
   "fgm": 167,
   "xfgm": 156.77,
   "fga": 278
  },
  "Dominick Barlow": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 4.01,
   "fgm": 63,
   "xfgm": 56.49,
   "fga": 96
  },
  "Donovan Clingan": {
   "gp": 33,
   "tpm": 24,
   "xtpm": 25.88,
   "fgm": 156,
   "xfgm": 148.33,
   "fga": 270
  },
  "Donovan Mitchell": {
   "gp": 32,
   "tpm": 85,
   "xtpm": 85.99,
   "fgm": 292,
   "xfgm": 273.91,
   "fga": 599
  },
  "Donte DiVincenzo": {
   "gp": 2,
   "tpm": 6,
   "xtpm": 6.47,
   "fgm": 7,
   "xfgm": 7.57,
   "fga": 20
  },
  "Dorian Finney-Smith": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 3.23,
   "fgm": 3,
   "xfgm": 4.54,
   "fga": 11
  },
  "Drake Powell": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 4,
   "xfgm": 2.24,
   "fga": 5
  },
  "Draymond Green": {
   "gp": 24,
   "tpm": 14,
   "xtpm": 17.84,
   "fgm": 38,
   "xfgm": 44.63,
   "fga": 98
  },
  "Drew Peterson": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.29,
   "fga": 5
  },
  "Drew Timme": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Dru Smith": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 7.5,
   "fgm": 11,
   "xfgm": 17.35,
   "fga": 39
  },
  "Duncan Robinson": {
   "gp": 25,
   "tpm": 84,
   "xtpm": 74.04,
   "fgm": 117,
   "xfgm": 108.37,
   "fga": 274
  },
  "Duop Reath": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.27,
   "fgm": 8,
   "xfgm": 9.08,
   "fga": 20
  },
  "Dylan Cardwell": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 31,
   "xfgm": 31.87,
   "fga": 54
  },
  "Dylan Harper": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 39.1,
   "fgm": 213,
   "xfgm": 206.48,
   "fga": 418
  },
  "Dyson Daniels": {
   "gp": 32,
   "tpm": 12,
   "xtpm": 20.32,
   "fgm": 139,
   "xfgm": 141.81,
   "fga": 279
  },
  "Ebuka Okorie": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 9.21,
   "fgm": 36,
   "xfgm": 40.0,
   "fga": 86
  },
  "Egor Dëmin": {
   "gp": 26,
   "tpm": 52,
   "xtpm": 57.98,
   "fgm": 86,
   "xfgm": 102.56,
   "fga": 245
  },
  "Elijah Harkless": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.02,
   "fgm": 11,
   "xfgm": 18.05,
   "fga": 37
  },
  "Emanuel Sharp": {
   "gp": 31,
   "tpm": 30,
   "xtpm": 34.51,
   "fgm": 53,
   "xfgm": 56.55,
   "fga": 143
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
   "gp": 22,
   "tpm": 37,
   "xtpm": 30.61,
   "fgm": 135,
   "xfgm": 125.89,
   "fga": 253
  },
  "Felix Okpara": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 2.85,
   "fga": 5
  },
  "Franz Wagner": {
   "gp": 23,
   "tpm": 25,
   "xtpm": 36.73,
   "fgm": 212,
   "xfgm": 213.75,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 27,
   "tpm": 68,
   "xtpm": 66.02,
   "fgm": 113,
   "xfgm": 107.27,
   "fga": 276
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.1,
   "fgm": 27,
   "xfgm": 33.4,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 14.21,
   "fgm": 19,
   "xfgm": 26.2,
   "fga": 66
  },
  "Gary Payton II": {
   "gp": 30,
   "tpm": 11,
   "xtpm": 18.98,
   "fgm": 69,
   "xfgm": 71.96,
   "fga": 144
  },
  "Gary Trent Jr.": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 24.55,
   "fgm": 37,
   "xfgm": 43.01,
   "fga": 106
  },
  "Georges Niang": {
   "gp": 33,
   "tpm": 37,
   "xtpm": 46.51,
   "fgm": 83,
   "xfgm": 88.48,
   "fga": 213
  },
  "Giannis Antetokounmpo": {
   "gp": 31,
   "tpm": 21,
   "xtpm": 23.73,
   "fgm": 318,
   "xfgm": 296.1,
   "fga": 541
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.7,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 25,
   "tpm": 19,
   "xtpm": 15.05,
   "fgm": 59,
   "xfgm": 66.49,
   "fga": 130
  },
  "Graham Ike": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.62,
   "fgm": 23,
   "xfgm": 27.15,
   "fga": 54
  },
  "Grant Nelson": {
   "gp": 17,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 20,
   "xfgm": 21.14,
   "fga": 35
  },
  "Grant Williams": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 30.21,
   "fgm": 55,
   "xfgm": 51.4,
   "fga": 125
  },
  "Grayson Allen": {
   "gp": 27,
   "tpm": 79,
   "xtpm": 65.36,
   "fgm": 119,
   "xfgm": 107.17,
   "fga": 263
  },
  "Gui Santos": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 30.75,
   "fgm": 89,
   "xfgm": 90.97,
   "fga": 195
  },
  "Hannes Steinbach": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 18,
   "xfgm": 20.58,
   "fga": 35
  },
  "Harrison Barnes": {
   "gp": 29,
   "tpm": 24,
   "xtpm": 25.87,
   "fgm": 39,
   "xfgm": 47.1,
   "fga": 108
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
   "gp": 32,
   "tpm": 28,
   "xtpm": 33.96,
   "fgm": 66,
   "xfgm": 91.4,
   "fga": 197
  },
  "Hugo González": {
   "gp": 32,
   "tpm": 18,
   "xtpm": 23.84,
   "fgm": 45,
   "xfgm": 51.13,
   "fga": 113
  },
  "Immanuel Quickley": {
   "gp": 29,
   "tpm": 72,
   "xtpm": 77.93,
   "fgm": 171,
   "xfgm": 172.36,
   "fga": 420
  },
  "Isaac Jones": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 3,
   "xfgm": 3.0,
   "fga": 5
  },
  "Isaac Okoro": {
   "gp": 32,
   "tpm": 33,
   "xtpm": 36.25,
   "fgm": 84,
   "xfgm": 88.76,
   "fga": 185
  },
  "Isaiah Collier": {
   "gp": 22,
   "tpm": 12,
   "xtpm": 8.22,
   "fgm": 48,
   "xfgm": 46.14,
   "fga": 98
  },
  "Isaiah Crawford": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 4.66,
   "fgm": 11,
   "xfgm": 11.67,
   "fga": 25
  },
  "Isaiah Evans": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.35,
   "fgm": 5,
   "xfgm": 7.85,
   "fga": 18
  },
  "Isaiah Hartenstein": {
   "gp": 30,
   "tpm": 8,
   "xtpm": 6.17,
   "fgm": 116,
   "xfgm": 109.62,
   "fga": 204
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.88,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 21,
   "tpm": 60,
   "xtpm": 57.0,
   "fgm": 98,
   "xfgm": 90.18,
   "fga": 227
  },
  "Isaiah Stewart": {
   "gp": 29,
   "tpm": 25,
   "xtpm": 24.59,
   "fgm": 117,
   "xfgm": 113.65,
   "fga": 222
  },
  "Ivica Zubac": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 139,
   "xfgm": 135.75,
   "fga": 240
  },
  "Ja Morant": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 27.37,
   "fgm": 122,
   "xfgm": 117.14,
   "fga": 250
  },
  "Ja'Kobe Walter": {
   "gp": 32,
   "tpm": 67,
   "xtpm": 71.7,
   "fgm": 109,
   "xfgm": 122.78,
   "fga": 294
  },
  "Ja'Kobi Gillespie": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 11.43,
   "fgm": 16,
   "xfgm": 15.81,
   "fga": 39
  },
  "Jabari Smith Jr.": {
   "gp": 31,
   "tpm": 65,
   "xtpm": 60.97,
   "fgm": 161,
   "xfgm": 155.24,
   "fga": 345
  },
  "Jabari Walker": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 16.78,
   "fgm": 55,
   "xfgm": 59.22,
   "fga": 113
  },
  "Jaden Akins": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 0,
   "xfgm": 0.37,
   "fga": 1
  },
  "Jaden Bradley": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 4.6,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 6.04,
   "fgm": 5,
   "xfgm": 7.32,
   "fga": 20
  },
  "Jaden McDaniels": {
   "gp": 33,
   "tpm": 50,
   "xtpm": 49.31,
   "fgm": 240,
   "xfgm": 216.31,
   "fga": 456
  },
  "Jae'Sean Tate": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 5,
   "xfgm": 11.33,
   "fga": 20
  },
  "Jahmai Mashack": {
   "gp": 20,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 7,
   "xfgm": 13.15,
   "fga": 26
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.77,
   "fgm": 130,
   "xfgm": 129.11,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 32,
   "tpm": 34,
   "xtpm": 30.38,
   "fgm": 85,
   "xfgm": 88.52,
   "fga": 183
  },
  "Jakob Poeltl": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 125,
   "xfgm": 115.27,
   "fga": 209
  },
  "Jalen Brunson": {
   "gp": 31,
   "tpm": 72,
   "xtpm": 73.88,
   "fgm": 280,
   "xfgm": 287.89,
   "fga": 652
  },
  "Jalen Duren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 0.73,
   "fgm": 13,
   "xfgm": 13.39,
   "fga": 25
  },
  "Jalen Green": {
   "gp": 31,
   "tpm": 43,
   "xtpm": 50.31,
   "fgm": 158,
   "xfgm": 180.26,
   "fga": 384
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.1,
   "fgm": 153,
   "xfgm": 160.12,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 8.87,
   "fgm": 19,
   "xfgm": 20.39,
   "fga": 50
  },
  "Jalen Slawson": {
   "gp": 30,
   "tpm": 16,
   "xtpm": 12.44,
   "fgm": 48,
   "xfgm": 43.73,
   "fga": 87
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.82,
   "fgm": 116,
   "xfgm": 107.7,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 46.75,
   "fgm": 107,
   "xfgm": 119.03,
   "fga": 271
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 15,
   "xfgm": 19.11,
   "fga": 39
  },
  "Jalen Wilson": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 3,
   "xfgm": 4.91,
   "fga": 11
  },
  "Jamal Cain": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 16.86,
   "fgm": 35,
   "xfgm": 33.26,
   "fga": 80
  },
  "Jamal Murray": {
   "gp": 30,
   "tpm": 97,
   "xtpm": 79.61,
   "fgm": 266,
   "xfgm": 234.55,
   "fga": 536
  },
  "Jamal Shead": {
   "gp": 32,
   "tpm": 27,
   "xtpm": 35.63,
   "fgm": 81,
   "xfgm": 99.55,
   "fga": 223
  },
  "Jamaree Bouyea": {
   "gp": 18,
   "tpm": 4,
   "xtpm": 3.21,
   "fgm": 24,
   "xfgm": 24.2,
   "fga": 48
  },
  "James Harden": {
   "gp": 31,
   "tpm": 90,
   "xtpm": 79.57,
   "fgm": 174,
   "xfgm": 176.48,
   "fga": 407
  },
  "James Wiseman": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 29,
   "xfgm": 29.07,
   "fga": 48
  },
  "Jamison Battle": {
   "gp": 28,
   "tpm": 59,
   "xtpm": 50.4,
   "fgm": 95,
   "xfgm": 82.7,
   "fga": 199
  },
  "Jarace Walker": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 22.45,
   "fgm": 44,
   "xfgm": 54.24,
   "fga": 120
  },
  "Jared McCain": {
   "gp": 33,
   "tpm": 87,
   "xtpm": 84.95,
   "fgm": 193,
   "xfgm": 185.51,
   "fga": 426
  },
  "Jaren Jackson Jr.": {
   "gp": 11,
   "tpm": 11,
   "xtpm": 10.7,
   "fgm": 52,
   "xfgm": 52.5,
   "fga": 115
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.25,
   "fgm": 16,
   "xfgm": 20.78,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 15.31,
   "fga": 24
  },
  "Jarrett Allen": {
   "gp": 30,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 149,
   "xfgm": 135.23,
   "fga": 231
  },
  "Jase Richardson": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 13.63,
   "fgm": 33,
   "xfgm": 41.83,
   "fga": 93
  },
  "Javon Small": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 29.14,
   "fgm": 74,
   "xfgm": 79.58,
   "fga": 180
  },
  "Javonte Green": {
   "gp": 27,
   "tpm": 28,
   "xtpm": 33.88,
   "fgm": 54,
   "xfgm": 58.76,
   "fga": 137
  },
  "Jaxson Hayes": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 109,
   "xfgm": 92.26,
   "fga": 160
  },
  "Jay Huff": {
   "gp": 26,
   "tpm": 22,
   "xtpm": 23.65,
   "fgm": 64,
   "xfgm": 56.69,
   "fga": 120
  },
  "Jaylen Brown": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 32.82,
   "fgm": 153,
   "xfgm": 156.85,
   "fga": 330
  },
  "Jaylen Clark": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.16,
   "fgm": 24,
   "xfgm": 27.71,
   "fga": 65
  },
  "Jaylen Wells": {
   "gp": 35,
   "tpm": 62,
   "xtpm": 56.75,
   "fgm": 123,
   "xfgm": 111.02,
   "fga": 262
  },
  "Jaylin Sellers": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 11.06,
   "fgm": 20,
   "xfgm": 19.89,
   "fga": 47
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.99,
   "fgm": 9,
   "xfgm": 18.55,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.52,
   "fgm": 41,
   "xfgm": 53.7,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 26.52,
   "fgm": 33,
   "xfgm": 38.92,
   "fga": 95
  },
  "Jayson Tatum": {
   "gp": 29,
   "tpm": 91,
   "xtpm": 91.28,
   "fgm": 258,
   "xfgm": 266.59,
   "fga": 599
  },
  "Jerami Grant": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 34.64,
   "fgm": 83,
   "xfgm": 83.84,
   "fga": 185
  },
  "Jeremiah Fears": {
   "gp": 34,
   "tpm": 35,
   "xtpm": 45.86,
   "fgm": 188,
   "xfgm": 229.15,
   "fga": 462
  },
  "Jericho Sims": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 13,
   "xfgm": 14.38,
   "fga": 24
  },
  "Jett Howard": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.21,
   "fgm": 5,
   "xfgm": 4.71,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 26.78,
   "fgm": 34,
   "xfgm": 34.93,
   "fga": 92
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.04,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 19,
   "tpm": 13,
   "xtpm": 15.01,
   "fgm": 52,
   "xfgm": 46.93,
   "fga": 95
  },
  "Joel Embiid": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 23.04,
   "fgm": 140,
   "xfgm": 162.43,
   "fga": 342
  },
  "John Collins": {
   "gp": 31,
   "tpm": 52,
   "xtpm": 42.31,
   "fgm": 139,
   "xfgm": 133.73,
   "fga": 279
  },
  "John Tonje": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.29,
   "fgm": 6,
   "xfgm": 8.45,
   "fga": 19
  },
  "John Ukomadu": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 5,
   "xfgm": 5.05,
   "fga": 10
  },
  "Johni Broome": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 12,
   "xfgm": 10.06,
   "fga": 19
  },
  "Johnny Furphy": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 8,
   "xfgm": 8.39,
   "fga": 16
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
   "gp": 31,
   "tpm": 50,
   "xtpm": 47.06,
   "fgm": 159,
   "xfgm": 173.06,
   "fga": 350
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 6,
   "xfgm": 8.53,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 5.39,
   "fgm": 30,
   "xfgm": 30.29,
   "fga": 61
  },
  "Jordan Goodwin": {
   "gp": 28,
   "tpm": 47,
   "xtpm": 45.66,
   "fgm": 78,
   "xfgm": 81.11,
   "fga": 193
  },
  "Jordan Hawkins": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 24.22,
   "fgm": 44,
   "xfgm": 42.02,
   "fga": 104
  },
  "Jordan McLaughlin": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 8.3,
   "fgm": 24,
   "xfgm": 28.88,
   "fga": 59
  },
  "Jordan Poole": {
   "gp": 29,
   "tpm": 49,
   "xtpm": 44.74,
   "fgm": 84,
   "xfgm": 90.05,
   "fga": 208
  },
  "Jordan Walsh": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 29.58,
   "fgm": 66,
   "xfgm": 61.86,
   "fga": 135
  },
  "Jose Alvarado": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 21.46,
   "fgm": 44,
   "xfgm": 39.39,
   "fga": 94
  },
  "Josh Dix": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 12.18,
   "fgm": 16,
   "xfgm": 21.96,
   "fga": 52
  },
  "Josh Giddey": {
   "gp": 30,
   "tpm": 34,
   "xtpm": 42.23,
   "fgm": 126,
   "xfgm": 142.27,
   "fga": 300
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.19,
   "fgm": 32,
   "xfgm": 32.22,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 44.64,
   "fgm": 83,
   "xfgm": 94.02,
   "fga": 212
  },
  "Josh Minott": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 11.41,
   "fgm": 15,
   "xfgm": 15.79,
   "fga": 39
  },
  "Josh Okogie": {
   "gp": 32,
   "tpm": 19,
   "xtpm": 25.63,
   "fgm": 36,
   "xfgm": 48.78,
   "fga": 116
  },
  "Joshua Jefferson": {
   "gp": 6,
   "tpm": 6,
   "xtpm": 3.95,
   "fgm": 7,
   "xfgm": 6.14,
   "fga": 15
  },
  "Jrue Holiday": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 62.07,
   "fgm": 134,
   "xfgm": 137.08,
   "fga": 309
  },
  "Julian Champagnie": {
   "gp": 35,
   "tpm": 91,
   "xtpm": 87.15,
   "fgm": 122,
   "xfgm": 116.82,
   "fga": 295
  },
  "Julian Phillips": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 0.35,
   "fga": 1
  },
  "Julian Reese": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 2,
   "xfgm": 2.59,
   "fga": 5
  },
  "Julian Strawther": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 25.24,
   "fgm": 61,
   "xfgm": 53.9,
   "fga": 130
  },
  "Julius Randle": {
   "gp": 33,
   "tpm": 60,
   "xtpm": 60.11,
   "fgm": 258,
   "xfgm": 251.55,
   "fga": 536
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 12,
   "xfgm": 10.81,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 17,
   "tpm": 10,
   "xtpm": 9.98,
   "fgm": 20,
   "xfgm": 19.06,
   "fga": 44
  },
  "Jusuf Nurkić": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 5.31,
   "fgm": 34,
   "xfgm": 29.62,
   "fga": 59
  },
  "Kam Jones": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Karim López": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.79,
   "fgm": 3,
   "xfgm": 3.1,
   "fga": 7
  },
  "Karl-Anthony Towns": {
   "gp": 30,
   "tpm": 52,
   "xtpm": 47.52,
   "fgm": 228,
   "xfgm": 206.6,
   "fga": 407
  },
  "Karlo Matković": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.86,
   "fgm": 43,
   "xfgm": 41.09,
   "fga": 89
  },
  "Kasparas Jakučionis": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 26.05,
   "fgm": 62,
   "xfgm": 64.5,
   "fga": 138
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.96,
   "fgm": 12,
   "xfgm": 17.16,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 31,
   "tpm": 44,
   "xtpm": 48.66,
   "fgm": 94,
   "xfgm": 121.57,
   "fga": 278
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.38,
   "fgm": 73,
   "xfgm": 77.53,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 34,
   "tpm": 30,
   "xtpm": 38.01,
   "fgm": 161,
   "xfgm": 173.57,
   "fga": 335
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.88,
   "fgm": 75,
   "xfgm": 86.07,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 31,
   "tpm": 54,
   "xtpm": 53.21,
   "fgm": 142,
   "xfgm": 137.77,
   "fga": 300
  },
  "Kenrich Williams": {
   "gp": 33,
   "tpm": 50,
   "xtpm": 44.49,
   "fgm": 107,
   "xfgm": 105.87,
   "fga": 233
  },
  "Kentavious Caldwell-Pope": {
   "gp": 33,
   "tpm": 43,
   "xtpm": 36.1,
   "fgm": 66,
   "xfgm": 62.74,
   "fga": 155
  },
  "Keon Ellis": {
   "gp": 30,
   "tpm": 25,
   "xtpm": 30.69,
   "fgm": 43,
   "xfgm": 49.61,
   "fga": 122
  },
  "Keshad Johnson": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 0,
   "xfgm": 0.35,
   "fga": 1
  },
  "Kevin Durant": {
   "gp": 32,
   "tpm": 49,
   "xtpm": 46.71,
   "fgm": 224,
   "xfgm": 192.78,
   "fga": 444
  },
  "Kevin Huerter": {
   "gp": 31,
   "tpm": 45,
   "xtpm": 49.91,
   "fgm": 125,
   "xfgm": 119.62,
   "fga": 278
  },
  "Kevin Porter Jr.": {
   "gp": 13,
   "tpm": 13,
   "xtpm": 11.1,
   "fgm": 51,
   "xfgm": 49.86,
   "fga": 108
  },
  "Kevon Looney": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.87,
   "fga": 10
  },
  "Keyonte George": {
   "gp": 32,
   "tpm": 71,
   "xtpm": 77.82,
   "fgm": 214,
   "xfgm": 209.2,
   "fga": 488
  },
  "Khalifa Diop": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.66,
   "fga": 1
  },
  "Khaman Maluach": {
   "gp": 32,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 94,
   "xfgm": 90.43,
   "fga": 155
  },
  "Khris Middleton": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 12.55,
   "fgm": 26,
   "xfgm": 26.01,
   "fga": 65
  },
  "Kingston Flemings": {
   "gp": 28,
   "tpm": 17,
   "xtpm": 19.91,
   "fgm": 107,
   "xfgm": 110.96,
   "fga": 224
  },
  "Klay Thompson": {
   "gp": 32,
   "tpm": 111,
   "xtpm": 98.82,
   "fgm": 148,
   "xfgm": 136.96,
   "fga": 358
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.88,
   "fga": 25
  },
  "Kobe Brown": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 4.64,
   "fgm": 15,
   "xfgm": 14.06,
   "fga": 30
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
   "gp": 31,
   "tpm": 44,
   "xtpm": 38.5,
   "fgm": 73,
   "xfgm": 77.9,
   "fga": 182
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
   "gp": 31,
   "tpm": 20,
   "xtpm": 24.8,
   "fgm": 71,
   "xfgm": 78.23,
   "fga": 163
  },
  "Kris Murray": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 23.83,
   "fgm": 54,
   "xfgm": 54.67,
   "fga": 113
  },
  "Kyle Anderson": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 13.08,
   "fga": 27
  },
  "Kyle Filipowski": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 9.27,
   "fgm": 35,
   "xfgm": 36.86,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 47.12,
   "fgm": 128,
   "xfgm": 135.23,
   "fga": 283
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.71,
   "fgm": 138,
   "xfgm": 140.07,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 67.74,
   "fgm": 200,
   "xfgm": 192.29,
   "fga": 425
  },
  "LJ Cryer": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 24.52,
   "fgm": 38,
   "xfgm": 37.42,
   "fga": 97
  },
  "LaMelo Ball": {
   "gp": 27,
   "tpm": 91,
   "xtpm": 88.19,
   "fgm": 186,
   "xfgm": 190.95,
   "fga": 445
  },
  "Labaron Philon Jr.": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 9.23,
   "fgm": 29,
   "xfgm": 30.94,
   "fga": 72
  },
  "Landry Shamet": {
   "gp": 28,
   "tpm": 71,
   "xtpm": 56.66,
   "fgm": 106,
   "xfgm": 93.42,
   "fga": 224
  },
  "Larry Nance Jr.": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 20.2,
   "fgm": 47,
   "xfgm": 43.54,
   "fga": 94
  },
  "Lauri Markkanen": {
   "gp": 17,
   "tpm": 61,
   "xtpm": 55.47,
   "fgm": 96,
   "xfgm": 94.4,
   "fga": 230
  },
  "Lawson Lovering": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 3.94,
   "fga": 7
  },
  "LeBron James": {
   "gp": 25,
   "tpm": 47,
   "xtpm": 39.51,
   "fgm": 169,
   "xfgm": 158.22,
   "fga": 327
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.4,
   "fgm": 32,
   "xfgm": 35.67,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 14.3,
   "fgm": 41,
   "xfgm": 44.64,
   "fga": 88
  },
  "Liam McNeeley": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.41,
   "fgm": 9,
   "xfgm": 14.01,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 30,
   "tpm": 50,
   "xtpm": 51.89,
   "fgm": 99,
   "xfgm": 117.67,
   "fga": 259
  },
  "Luka Dončić": {
   "gp": 26,
   "tpm": 125,
   "xtpm": 122.78,
   "fgm": 302,
   "xfgm": 271.12,
   "fga": 658
  },
  "Luka Garza": {
   "gp": 29,
   "tpm": 27,
   "xtpm": 23.94,
   "fgm": 60,
   "xfgm": 56.97,
   "fga": 126
  },
  "Luke Kennard": {
   "gp": 26,
   "tpm": 35,
   "xtpm": 35.28,
   "fgm": 64,
   "xfgm": 54.88,
   "fga": 142
  },
  "Luke Kornet": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 42,
   "xfgm": 46.29,
   "fga": 75
  },
  "Malachi Smith": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.98,
   "fgm": 12,
   "xfgm": 14.14,
   "fga": 30
  },
  "Malevy Leons": {
   "gp": 16,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 6,
   "xfgm": 10.7,
   "fga": 21
  },
  "Malik Dia": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 2.61,
   "fga": 6
  },
  "Malik Monk": {
   "gp": 27,
   "tpm": 30,
   "xtpm": 32.68,
   "fgm": 72,
   "xfgm": 79.74,
   "fga": 186
  },
  "Maliq Brown": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Marcus Sasser": {
   "gp": 17,
   "tpm": 10,
   "xtpm": 12.9,
   "fgm": 23,
   "xfgm": 23.55,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 26,
   "tpm": 34,
   "xtpm": 39.31,
   "fgm": 62,
   "xfgm": 68.1,
   "fga": 168
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.95,
   "fgm": 76,
   "xfgm": 79.69,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 31,
   "tpm": 8,
   "xtpm": 8.58,
   "fgm": 78,
   "xfgm": 76.31,
   "fga": 144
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
   "gp": 32,
   "tpm": 65,
   "xtpm": 64.63,
   "fgm": 166,
   "xfgm": 169.67,
   "fga": 361
  },
  "Matisse Thybulle": {
   "gp": 32,
   "tpm": 43,
   "xtpm": 44.4,
   "fgm": 72,
   "xfgm": 68.49,
   "fga": 167
  },
  "Max Christie": {
   "gp": 28,
   "tpm": 43,
   "xtpm": 39.33,
   "fgm": 64,
   "xfgm": 59.62,
   "fga": 147
  },
  "Max Strus": {
   "gp": 26,
   "tpm": 53,
   "xtpm": 52.34,
   "fgm": 76,
   "xfgm": 85.5,
   "fga": 204
  },
  "Maxime Raynaud": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 39,
   "xfgm": 32.55,
   "fga": 65
  },
  "Meleek Thomas": {
   "gp": 28,
   "tpm": 55,
   "xtpm": 48.93,
   "fgm": 118,
   "xfgm": 115.12,
   "fga": 261
  },
  "Micah Peavy": {
   "gp": 21,
   "tpm": 11,
   "xtpm": 13.32,
   "fgm": 27,
   "xfgm": 37.48,
   "fga": 80
  },
  "Micah Potter": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 11.47,
   "fgm": 19,
   "xfgm": 21.98,
   "fga": 51
  },
  "Michael Porter Jr.": {
   "gp": 31,
   "tpm": 93,
   "xtpm": 88.99,
   "fgm": 199,
   "xfgm": 193.42,
   "fga": 445
  },
  "Mikal Bridges": {
   "gp": 32,
   "tpm": 57,
   "xtpm": 62.62,
   "fgm": 155,
   "xfgm": 150.71,
   "fga": 351
  },
  "Mike Conley": {
   "gp": 13,
   "tpm": 16,
   "xtpm": 9.29,
   "fgm": 22,
   "xfgm": 16.7,
   "fga": 40
  },
  "Mikel Brown Jr.": {
   "gp": 28,
   "tpm": 75,
   "xtpm": 67.81,
   "fgm": 140,
   "xfgm": 150.21,
   "fga": 350
  },
  "Miles Bridges": {
   "gp": 32,
   "tpm": 55,
   "xtpm": 56.8,
   "fgm": 182,
   "xfgm": 174.62,
   "fga": 373
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 35.02,
   "fgm": 48,
   "xfgm": 47.91,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 52,
   "xfgm": 49.44,
   "fga": 77
  },
  "Mo Bamba": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 4.64,
   "fgm": 56,
   "xfgm": 47.31,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.63,
   "fgm": 18,
   "xfgm": 20.63,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 30,
   "tpm": 6,
   "xtpm": 10.65,
   "fgm": 89,
   "xfgm": 99.62,
   "fga": 188
  },
  "Moritz Wagner": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 16.05,
   "fgm": 65,
   "xfgm": 62.66,
   "fga": 121
  },
  "Moussa Cissé": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 9.41,
   "fga": 15
  },
  "Moussa Diabaté": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 103,
   "xfgm": 100.4,
   "fga": 163
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.94,
   "fgm": 54,
   "xfgm": 58.1,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 16.5,
   "fgm": 31,
   "xfgm": 26.54,
   "fga": 63
  },
  "Naji Marshall": {
   "gp": 27,
   "tpm": 26,
   "xtpm": 30.04,
   "fgm": 102,
   "xfgm": 101.8,
   "fga": 222
  },
  "Nate Ament": {
   "gp": 28,
   "tpm": 25,
   "xtpm": 27.97,
   "fgm": 64,
   "xfgm": 73.77,
   "fga": 158
  },
  "Nate Bittle": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 6.79,
   "fgm": 15,
   "xfgm": 13.57,
   "fga": 30
  },
  "Naz Reid": {
   "gp": 31,
   "tpm": 76,
   "xtpm": 76.34,
   "fgm": 201,
   "xfgm": 225.39,
   "fga": 495
  },
  "Neemias Queta": {
   "gp": 29,
   "tpm": 12,
   "xtpm": 6.14,
   "fgm": 130,
   "xfgm": 117.82,
   "fga": 209
  },
  "Nic Claxton": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 78,
   "xfgm": 70.37,
   "fga": 121
  },
  "Nick Martinelli": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 16,
   "xfgm": 13.7,
   "fga": 28
  },
  "Nick Richards": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 7,
   "xfgm": 6.2,
   "fga": 12
  },
  "Nickeil Alexander-Walker": {
   "gp": 32,
   "tpm": 98,
   "xtpm": 107.7,
   "fgm": 208,
   "xfgm": 236.43,
   "fga": 540
  },
  "Nikola Jokić": {
   "gp": 31,
   "tpm": 42,
   "xtpm": 44.73,
   "fgm": 278,
   "xfgm": 242.59,
   "fga": 528
  },
  "Nikola Jović": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 22.13,
   "fgm": 42,
   "xfgm": 40.71,
   "fga": 95
  },
  "Nikola Topić": {
   "gp": 13,
   "tpm": 7,
   "xtpm": 6.38,
   "fgm": 30,
   "xfgm": 32.44,
   "fga": 65
  },
  "Nikola Vučević": {
   "gp": 29,
   "tpm": 20,
   "xtpm": 24.8,
   "fgm": 59,
   "xfgm": 64.11,
   "fga": 147
  },
  "Nique Clifford": {
   "gp": 30,
   "tpm": 9,
   "xtpm": 11.04,
   "fgm": 43,
   "xfgm": 48.64,
   "fga": 100
  },
  "Noa Essengue": {
   "gp": 28,
   "tpm": 18,
   "xtpm": 22.25,
   "fgm": 57,
   "xfgm": 64.85,
   "fga": 132
  },
  "Noah Clowney": {
   "gp": 33,
   "tpm": 39,
   "xtpm": 43.41,
   "fgm": 81,
   "xfgm": 84.08,
   "fga": 196
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.55,
   "fgm": 69,
   "xfgm": 61.36,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.87,
   "fgm": 15,
   "xfgm": 16.22,
   "fga": 29
  },
  "Norman Powell": {
   "gp": 22,
   "tpm": 53,
   "xtpm": 50.47,
   "fgm": 149,
   "xfgm": 155.15,
   "fga": 338
  },
  "OG Anunoby": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 59.53,
   "fgm": 128,
   "xfgm": 146.06,
   "fga": 312
  },
  "Obi Toppin": {
   "gp": 30,
   "tpm": 55,
   "xtpm": 49.32,
   "fgm": 132,
   "xfgm": 116.44,
   "fga": 250
  },
  "Olivier-Maxence Prosper": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 14.12,
   "fgm": 38,
   "xfgm": 44.83,
   "fga": 90
  },
  "Onyeka Okongwu": {
   "gp": 32,
   "tpm": 66,
   "xtpm": 66.8,
   "fgm": 184,
   "xfgm": 168.35,
   "fga": 374
  },
  "Oscar Tshiebwe": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.69,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 30,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 71,
   "xfgm": 71.78,
   "fga": 126
  },
  "Ousmane Dieng": {
   "gp": 23,
   "tpm": 20,
   "xtpm": 20.66,
   "fgm": 52,
   "xfgm": 52.9,
   "fga": 119
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.89,
   "fgm": 105,
   "xfgm": 101.95,
   "fga": 237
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
   "gp": 17,
   "tpm": 9,
   "xtpm": 10.76,
   "fgm": 24,
   "xfgm": 26.85,
   "fga": 57
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.14,
   "fgm": 16,
   "xfgm": 10.77,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 31,
   "tpm": 57,
   "xtpm": 55.13,
   "fgm": 255,
   "xfgm": 236.04,
   "fga": 507
  },
  "Pat Spencer": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 5,
   "xfgm": 5.89,
   "fga": 12
  },
  "Patrick Williams": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 23.2,
   "fgm": 55,
   "xfgm": 56.73,
   "fga": 124
  },
  "Paul George": {
   "gp": 26,
   "tpm": 81,
   "xtpm": 72.99,
   "fgm": 175,
   "xfgm": 166.64,
   "fga": 398
  },
  "Paul Reed": {
   "gp": 26,
   "tpm": 9,
   "xtpm": 7.89,
   "fgm": 118,
   "xfgm": 115.31,
   "fga": 217
  },
  "Payton Pritchard": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 68.55,
   "fgm": 151,
   "xfgm": 143.82,
   "fga": 351
  },
  "Pelle Larsson": {
   "gp": 29,
   "tpm": 34,
   "xtpm": 32.03,
   "fgm": 105,
   "xfgm": 99.65,
   "fga": 208
  },
  "Pete Nance": {
   "gp": 17,
   "tpm": 18,
   "xtpm": 18.98,
   "fgm": 32,
   "xfgm": 31.36,
   "fga": 75
  },
  "Peyton Watson": {
   "gp": 28,
   "tpm": 34,
   "xtpm": 39.48,
   "fgm": 120,
   "xfgm": 130.14,
   "fga": 272
  },
  "Precious Achiuwa": {
   "gp": 28,
   "tpm": 8,
   "xtpm": 9.29,
   "fgm": 110,
   "xfgm": 114.97,
   "fga": 221
  },
  "Quadir Copeland": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 1.97,
   "fga": 3
  },
  "Quentin Grimes": {
   "gp": 31,
   "tpm": 65,
   "xtpm": 54.56,
   "fgm": 127,
   "xfgm": 122.9,
   "fga": 272
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.24,
   "fgm": 70,
   "xfgm": 68.69,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.45,
   "fgm": 23,
   "xfgm": 24.48,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 23,
   "tpm": 32,
   "xtpm": 41.63,
   "fgm": 177,
   "xfgm": 188.48,
   "fga": 384
  },
  "Rafael Castro": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Rasheer Fleming": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 6.12,
   "fgm": 12,
   "xfgm": 16.81,
   "fga": 35
  },
  "RayJ Dennis": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 7.48,
   "fgm": 18,
   "xfgm": 23.58,
   "fga": 52
  },
  "Rayan Rupert": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 6,
   "xfgm": 6.37,
   "fga": 14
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
   "gp": 29,
   "tpm": 61,
   "xtpm": 58.4,
   "fgm": 93,
   "xfgm": 93.06,
   "fga": 231
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.92,
   "fgm": 5,
   "xfgm": 7.38,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 67,
   "xfgm": 63.53,
   "fga": 102
  },
  "Rocco Zikarsky": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Ron Harper Jr.": {
   "gp": 19,
   "tpm": 13,
   "xtpm": 13.32,
   "fgm": 22,
   "xfgm": 20.76,
   "fga": 50
  },
  "Ronald Holland II": {
   "gp": 29,
   "tpm": 18,
   "xtpm": 21.62,
   "fgm": 73,
   "xfgm": 85.21,
   "fga": 170
  },
  "Royce O'Neale": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 28.12,
   "fgm": 32,
   "xfgm": 33.37,
   "fga": 87
  },
  "Rudy Gobert": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 116,
   "xfgm": 131.53,
   "fga": 213
  },
  "Rui Hachimura": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 49.26,
   "fgm": 130,
   "xfgm": 128.81,
   "fga": 290
  },
  "Ryan Conwell": {
   "gp": 31,
   "tpm": 56,
   "xtpm": 54.36,
   "fgm": 76,
   "xfgm": 79.04,
   "fga": 198
  },
  "Ryan Dunn": {
   "gp": 32,
   "tpm": 20,
   "xtpm": 18.82,
   "fgm": 57,
   "xfgm": 56.25,
   "fga": 115
  },
  "Ryan Kalkbrenner": {
   "gp": 31,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 62,
   "xfgm": 56.94,
   "fga": 92
  },
  "Ryan Nembhard": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 7.44,
   "fgm": 20,
   "xfgm": 23.48,
   "fga": 54
  },
  "Ryan Rollins": {
   "gp": 31,
   "tpm": 55,
   "xtpm": 56.03,
   "fgm": 150,
   "xfgm": 165.64,
   "fga": 361
  },
  "Saddiq Bey": {
   "gp": 34,
   "tpm": 69,
   "xtpm": 71.9,
   "fgm": 166,
   "xfgm": 173.32,
   "fga": 396
  },
  "Sam Hauser": {
   "gp": 32,
   "tpm": 70,
   "xtpm": 58.9,
   "fgm": 88,
   "xfgm": 77.12,
   "fga": 199
  },
  "Sam Merrill": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 51.31,
   "fgm": 83,
   "xfgm": 75.25,
   "fga": 186
  },
  "Sandro Mamukelashvili": {
   "gp": 33,
   "tpm": 35,
   "xtpm": 38.19,
   "fgm": 97,
   "xfgm": 102.71,
   "fga": 222
  },
  "Santi Aldama": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 22.54,
   "fgm": 68,
   "xfgm": 60.48,
   "fga": 133
  },
  "Scoot Henderson": {
   "gp": 33,
   "tpm": 52,
   "xtpm": 63.25,
   "fgm": 121,
   "xfgm": 146.46,
   "fga": 333
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.51,
   "fgm": 224,
   "xfgm": 209.21,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 15.29,
   "fgm": 45,
   "xfgm": 46.76,
   "fga": 102
  },
  "Sergio de Larrea": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.14,
   "fgm": 12,
   "xfgm": 9.93,
   "fga": 23
  },
  "Shai Gilgeous-Alexander": {
   "gp": 31,
   "tpm": 68,
   "xtpm": 64.52,
   "fgm": 343,
   "xfgm": 329.76,
   "fga": 727
  },
  "Sidy Cissoko": {
   "gp": 33,
   "tpm": 41,
   "xtpm": 44.67,
   "fgm": 74,
   "xfgm": 81.83,
   "fga": 184
  },
  "Simone Fontecchio": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 12.2,
   "fgm": 20,
   "xfgm": 20.04,
   "fga": 47
  },
  "Sion James": {
   "gp": 31,
   "tpm": 25,
   "xtpm": 34.09,
   "fgm": 55,
   "xfgm": 63.65,
   "fga": 147
  },
  "Spencer Jones": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 8.32,
   "fgm": 16,
   "xfgm": 15.76,
   "fga": 35
  },
  "Stephen Curry": {
   "gp": 19,
   "tpm": 91,
   "xtpm": 70.36,
   "fgm": 158,
   "xfgm": 130.72,
   "fga": 319
  },
  "Stephon Castle": {
   "gp": 34,
   "tpm": 81,
   "xtpm": 74.69,
   "fgm": 207,
   "xfgm": 214.26,
   "fga": 476
  },
  "Steven Adams": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 18,
   "xfgm": 20.57,
   "fga": 34
  },
  "Svi Mykhailiuk": {
   "gp": 28,
   "tpm": 46,
   "xtpm": 42.16,
   "fgm": 66,
   "xfgm": 66.35,
   "fga": 166
  },
  "T.J. McConnell": {
   "gp": 19,
   "tpm": 1,
   "xtpm": 2.13,
   "fgm": 62,
   "xfgm": 63.5,
   "fga": 135
  },
  "Tacko Fall": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 12,
   "xfgm": 8.75,
   "fga": 14
  },
  "Tari Eason": {
   "gp": 31,
   "tpm": 39,
   "xtpm": 36.78,
   "fgm": 131,
   "xfgm": 128.83,
   "fga": 259
  },
  "Tarris Reed Jr.": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 23.79,
   "fga": 43
  },
  "Taurean Prince": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.44,
   "fgm": 2,
   "xfgm": 2.53,
   "fga": 6
  },
  "Taylor Hendricks": {
   "gp": 30,
   "tpm": 28,
   "xtpm": 28.66,
   "fgm": 93,
   "xfgm": 90.38,
   "fga": 183
  },
  "Terance Mann": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 5.04,
   "fgm": 9,
   "xfgm": 9.78,
   "fga": 23
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.41,
   "fgm": 102,
   "xfgm": 101.44,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 24,
   "tpm": 25,
   "xtpm": 25.32,
   "fgm": 55,
   "xfgm": 54.14,
   "fga": 119
  },
  "Tidjane Salaün": {
   "gp": 28,
   "tpm": 35,
   "xtpm": 26.85,
   "fgm": 50,
   "xfgm": 42.17,
   "fga": 100
  },
  "Tim Hardaway Jr.": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 25.69,
   "fgm": 31,
   "xfgm": 40.85,
   "fga": 101
  },
  "Tobe Awaka": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 6,
   "xfgm": 3.91,
   "fga": 7
  },
  "Tobi Lawal": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.16,
   "fgm": 5,
   "xfgm": 6.1,
   "fga": 12
  },
  "Tobias Harris": {
   "gp": 8,
   "tpm": 10,
   "xtpm": 8.62,
   "fgm": 29,
   "xfgm": 30.16,
   "fga": 65
  },
  "Tolu Smith": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 24,
   "xfgm": 25.16,
   "fga": 40
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.59,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 33,
   "tpm": 101,
   "xtpm": 92.3,
   "fgm": 163,
   "xfgm": 159.67,
   "fga": 376
  },
  "Trae Young": {
   "gp": 33,
   "tpm": 78,
   "xtpm": 77.43,
   "fgm": 163,
   "xfgm": 170.32,
   "fga": 415
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.61,
   "fga": 32
  },
  "Tre Donaldson": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 0,
   "xfgm": 1.92,
   "fga": 5
  },
  "Tre Johnson": {
   "gp": 30,
   "tpm": 46,
   "xtpm": 50.9,
   "fgm": 91,
   "xfgm": 94.24,
   "fga": 238
  },
  "Tre Jones": {
   "gp": 32,
   "tpm": 10,
   "xtpm": 15.68,
   "fgm": 146,
   "xfgm": 154.49,
   "fga": 287
  },
  "Tre Mann": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 6,
   "xfgm": 7.94,
   "fga": 17
  },
  "Trendon Watford": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 8.22,
   "fgm": 32,
   "xfgm": 32.26,
   "fga": 62
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.47,
   "fgm": 60,
   "xfgm": 52.13,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 34,
   "tpm": 45,
   "xtpm": 43.81,
   "fgm": 88,
   "xfgm": 84.84,
   "fga": 190
  },
  "Trey Murphy III": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 59.12,
   "fgm": 129,
   "xfgm": 125.04,
   "fga": 285
  },
  "Tristan Enaruna": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.79,
   "fgm": 3,
   "xfgm": 5.07,
   "fga": 10
  },
  "Tristan da Silva": {
   "gp": 30,
   "tpm": 97,
   "xtpm": 85.85,
   "fgm": 152,
   "xfgm": 135.59,
   "fga": 335
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.19,
   "fgm": 152,
   "xfgm": 138.29,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 8,
   "tpm": 13,
   "xtpm": 9.25,
   "fgm": 15,
   "xfgm": 13.12,
   "fga": 33
  },
  "Tyler Herro": {
   "gp": 28,
   "tpm": 85,
   "xtpm": 73.94,
   "fgm": 201,
   "xfgm": 200.51,
   "fga": 455
  },
  "Tyler Kolek": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 17.45,
   "fgm": 38,
   "xfgm": 43.52,
   "fga": 97
  },
  "Tyler Nickel": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 2,
   "xfgm": 2.07,
   "fga": 5
  },
  "Tyreke Key": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 0,
   "xfgm": 1.36,
   "fga": 3
  },
  "Tyrese Haliburton": {
   "gp": 8,
   "tpm": 22,
   "xtpm": 18.16,
   "fgm": 56,
   "xfgm": 47.62,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 32,
   "tpm": 70,
   "xtpm": 76.74,
   "fgm": 258,
   "xfgm": 256.42,
   "fga": 552
  },
  "Tyrese Proctor": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 28.53,
   "fgm": 72,
   "xfgm": 70.42,
   "fga": 161
  },
  "Tyus Jones": {
   "gp": 23,
   "tpm": 4,
   "xtpm": 6.73,
   "fgm": 13,
   "xfgm": 18.24,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 32,
   "tpm": 52,
   "xtpm": 53.49,
   "fgm": 167,
   "xfgm": 177.7,
   "fga": 372
  },
  "Victor Wembanyama": {
   "gp": 31,
   "tpm": 66,
   "xtpm": 69.52,
   "fgm": 350,
   "xfgm": 330.8,
   "fga": 671
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.33,
   "fgm": 6,
   "xfgm": 7.93,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 32,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 162,
   "xfgm": 152.12,
   "fga": 242
  },
  "Walter Clayton Jr.": {
   "gp": 30,
   "tpm": 35,
   "xtpm": 32.68,
   "fgm": 66,
   "xfgm": 64.13,
   "fga": 153
  },
  "Wendell Carter Jr.": {
   "gp": 31,
   "tpm": 29,
   "xtpm": 31.35,
   "fgm": 132,
   "xfgm": 122.51,
   "fga": 247
  },
  "Will Richard": {
   "gp": 30,
   "tpm": 25,
   "xtpm": 25.45,
   "fgm": 60,
   "xfgm": 60.88,
   "fga": 132
  },
  "Will Riley": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 18.96,
   "fgm": 62,
   "xfgm": 58.85,
   "fga": 123
  },
  "Yang Hansen": {
   "gp": 14,
   "tpm": 5,
   "xtpm": 3.9,
   "fgm": 13,
   "xfgm": 12.22,
   "fga": 26
  },
  "Yanic Konan Niederhäuser": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.14,
   "fgm": 25,
   "xfgm": 25.93,
   "fga": 46
  },
  "Yaxel Lendeborg": {
   "gp": 33,
   "tpm": 57,
   "xtpm": 60.8,
   "fgm": 220,
   "xfgm": 226.25,
   "fga": 484
  },
  "Yves Missi": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 64.99,
   "fga": 107
  },
  "Zaccharie Risacher": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 38.48,
   "fgm": 122,
   "xfgm": 123.01,
   "fga": 252
  },
  "Zach Collins": {
   "gp": 20,
   "tpm": 13,
   "xtpm": 11.41,
   "fgm": 31,
   "xfgm": 34.11,
   "fga": 72
  },
  "Zach Edey": {
   "gp": 29,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 102,
   "xfgm": 100.31,
   "fga": 173
  },
  "Zach LaVine": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 57.28,
   "fgm": 155,
   "xfgm": 137.74,
   "fga": 322
  },
  "Zack Austin": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 2,
   "xfgm": 2.58,
   "fga": 7
  },
  "Zeke Nnaji": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 4,
   "xfgm": 5.23,
   "fga": 10
  },
  "Ziaire Williams": {
   "gp": 30,
   "tpm": 47,
   "xtpm": 40.05,
   "fgm": 89,
   "xfgm": 77.17,
   "fga": 177
  },
  "Zion Williamson": {
   "gp": 30,
   "tpm": 15,
   "xtpm": 11.75,
   "fgm": 244,
   "xfgm": 245.28,
   "fga": 425
  },
  "Zuby Ejiofor": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 19.69,
   "fgm": 61,
   "xfgm": 63.85,
   "fga": 126
  },
  "Zyon Pullin": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 3.93,
   "fgm": 34,
   "xfgm": 29.8,
   "fga": 63
  }
 }
};
