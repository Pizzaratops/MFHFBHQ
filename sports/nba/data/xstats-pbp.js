// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-31 · Saison 2026-27 · Stand 2026-12-30
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Thu, 31 Dec 2026 13:16:17 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-30",
  "players": 506,
  "games": 496,
  "shots": 86605,
  "assetUpdated": "Thu, 31 Dec 2026 13:16:17 GMT",
  "zoneRates": {
   "C3": 0.3728,
   "AB3": 0.3542,
   "RA": 0.6559,
   "PAINT": 0.4389,
   "MID": 0.404
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 39.14,
   "fgm": 181,
   "xfgm": 208.55,
   "fga": 429
  },
  "AJ Green": {
   "gp": 33,
   "tpm": 64,
   "xtpm": 56.65,
   "fgm": 71,
   "xfgm": 64.33,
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
   "xtpm": 34.28,
   "fgm": 106,
   "xfgm": 125.63,
   "fga": 253
  },
  "Aaron Nesmith": {
   "gp": 29,
   "tpm": 58,
   "xtpm": 55.85,
   "fgm": 127,
   "xfgm": 130.52,
   "fga": 297
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.61,
   "fgm": 135,
   "xfgm": 129.14,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 34,
   "tpm": 60,
   "xtpm": 66.55,
   "fgm": 202,
   "xfgm": 182.72,
   "fga": 412
  },
  "Aday Mara": {
   "gp": 28,
   "tpm": 2,
   "xtpm": 1.42,
   "fgm": 144,
   "xfgm": 133.42,
   "fga": 230
  },
  "Adem Bona": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.44,
   "fgm": 36,
   "xfgm": 44.27,
   "fga": 73
  },
  "Adou Thiero": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 2.91,
   "fgm": 12,
   "xfgm": 17.78,
   "fga": 32
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.46,
   "fgm": 169,
   "xfgm": 168.09,
   "fga": 345
  },
  "Al Horford": {
   "gp": 29,
   "tpm": 27,
   "xtpm": 35.7,
   "fgm": 47,
   "xfgm": 57.61,
   "fga": 142
  },
  "Alex Caruso": {
   "gp": 22,
   "tpm": 32,
   "xtpm": 28.84,
   "fgm": 62,
   "xfgm": 60.07,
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
   "gp": 33,
   "tpm": 47,
   "xtpm": 42.78,
   "fgm": 142,
   "xfgm": 135.53,
   "fga": 284
  },
  "Alijah Martin": {
   "gp": 31,
   "tpm": 24,
   "xtpm": 19.8,
   "fgm": 55,
   "xfgm": 51.46,
   "fga": 109
  },
  "Allen Graves": {
   "gp": 33,
   "tpm": 26,
   "xtpm": 31.17,
   "fgm": 70,
   "xfgm": 81.37,
   "fga": 175
  },
  "Alperen Sengun": {
   "gp": 30,
   "tpm": 27,
   "xtpm": 24.55,
   "fgm": 260,
   "xfgm": 253.2,
   "fga": 470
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
   "gp": 32,
   "tpm": 18,
   "xtpm": 16.85,
   "fgm": 205,
   "xfgm": 196.11,
   "fga": 356
  },
  "Andre Drummond": {
   "gp": 22,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.52,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 29,
   "tpm": 49,
   "xtpm": 50.46,
   "fgm": 126,
   "xfgm": 141.57,
   "fga": 329
  },
  "Andrew Wiggins": {
   "gp": 31,
   "tpm": 36,
   "xtpm": 39.01,
   "fgm": 84,
   "xfgm": 88.32,
   "fga": 205
  },
  "Anfernee Simons": {
   "gp": 34,
   "tpm": 74,
   "xtpm": 68.97,
   "fgm": 115,
   "xfgm": 112.2,
   "fga": 279
  },
  "Anthony Black": {
   "gp": 28,
   "tpm": 42,
   "xtpm": 42.8,
   "fgm": 124,
   "xfgm": 137.21,
   "fga": 298
  },
  "Anthony Davis": {
   "gp": 27,
   "tpm": 18,
   "xtpm": 19.18,
   "fgm": 250,
   "xfgm": 239.43,
   "fga": 474
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.01,
   "fgm": 50,
   "xfgm": 46.45,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 3,
   "xfgm": 3.99,
   "fga": 7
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
   "gp": 32,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 148,
   "xfgm": 161.77,
   "fga": 280
  },
  "Austin Reaves": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 62.84,
   "fgm": 227,
   "xfgm": 215.44,
   "fga": 475
  },
  "Ayo Dosunmu": {
   "gp": 34,
   "tpm": 70,
   "xtpm": 61.05,
   "fgm": 235,
   "xfgm": 232.08,
   "fga": 474
  },
  "Baba Miller": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 9.97,
   "fgm": 51,
   "xfgm": 47.36,
   "fga": 93
  },
  "Bam Adebayo": {
   "gp": 33,
   "tpm": 32,
   "xtpm": 38.77,
   "fgm": 217,
   "xfgm": 198.24,
   "fga": 421
  },
  "Baylor Scheierman": {
   "gp": 32,
   "tpm": 46,
   "xtpm": 39.74,
   "fgm": 76,
   "xfgm": 71.1,
   "fga": 175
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
   "gp": 15,
   "tpm": 8,
   "xtpm": 12.82,
   "fgm": 29,
   "xfgm": 36.84,
   "fga": 79
  },
  "Bennett Stirtz": {
   "gp": 33,
   "tpm": 64,
   "xtpm": 55.53,
   "fgm": 102,
   "xfgm": 94.63,
   "fga": 229
  },
  "Bilal Coulibaly": {
   "gp": 33,
   "tpm": 24,
   "xtpm": 32.01,
   "fgm": 79,
   "xfgm": 83.24,
   "fga": 174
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
   "xtpm": 48.05,
   "fgm": 86,
   "xfgm": 96.04,
   "fga": 230
  },
  "Bogdan Bogdanović": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 25.07,
   "fgm": 42,
   "xfgm": 38.35,
   "fga": 99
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
   "xtpm": 63.95,
   "fgm": 127,
   "xfgm": 118.5,
   "fga": 279
  },
  "Braden Smith": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 27,
   "xfgm": 29.52,
   "fga": 66
  },
  "Branden Carlson": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 7.18,
   "fgm": 15,
   "xfgm": 18.08,
   "fga": 38
  },
  "Brandin Podziemski": {
   "gp": 32,
   "tpm": 96,
   "xtpm": 82.63,
   "fgm": 192,
   "xfgm": 166.87,
   "fga": 403
  },
  "Brandon Ingram": {
   "gp": 15,
   "tpm": 19,
   "xtpm": 21.38,
   "fgm": 83,
   "xfgm": 87.86,
   "fga": 207
  },
  "Brandon Miller": {
   "gp": 30,
   "tpm": 79,
   "xtpm": 95.61,
   "fgm": 209,
   "xfgm": 227.65,
   "fga": 540
  },
  "Brandon Williams": {
   "gp": 27,
   "tpm": 21,
   "xtpm": 27.35,
   "fgm": 101,
   "xfgm": 110.27,
   "fga": 242
  },
  "Brayden Burries": {
   "gp": 34,
   "tpm": 43,
   "xtpm": 47.44,
   "fgm": 152,
   "xfgm": 157.84,
   "fga": 344
  },
  "Brice Sensabaugh": {
   "gp": 34,
   "tpm": 68,
   "xtpm": 59.41,
   "fgm": 148,
   "xfgm": 129.09,
   "fga": 314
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
   "xtpm": 50.57,
   "fgm": 149,
   "xfgm": 133.06,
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
   "xfgm": 19.36,
   "fga": 36
  },
  "Bryce McGowens": {
   "gp": 21,
   "tpm": 14,
   "xtpm": 12.58,
   "fgm": 40,
   "xfgm": 39.44,
   "fga": 84
  },
  "Bub Carrington": {
   "gp": 28,
   "tpm": 35,
   "xtpm": 26.75,
   "fgm": 41,
   "xfgm": 39.08,
   "fga": 101
  },
  "Buddy Hield": {
   "gp": 31,
   "tpm": 79,
   "xtpm": 62.48,
   "fgm": 116,
   "xfgm": 100.9,
   "fga": 242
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
   "xtpm": 32.69,
   "fgm": 128,
   "xfgm": 125.0,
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
   "xtpm": 28.58,
   "fgm": 69,
   "xfgm": 62.29,
   "fga": 148
  },
  "Caleb Wilson": {
   "gp": 13,
   "tpm": 25,
   "xtpm": 30.64,
   "fgm": 75,
   "xfgm": 88.51,
   "fga": 192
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
   "xtpm": 59.63,
   "fgm": 168,
   "xfgm": 139.11,
   "fga": 339
  },
  "Cam Thomas": {
   "gp": 13,
   "tpm": 15,
   "xtpm": 14.58,
   "fgm": 47,
   "xfgm": 45.09,
   "fga": 103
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
   "xtpm": 37.0,
   "fgm": 100,
   "xfgm": 115.11,
   "fga": 248
  },
  "Cameron Carr": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 9.26,
   "fgm": 13,
   "xfgm": 15.29,
   "fga": 37
  },
  "Cameron Johnson": {
   "gp": 28,
   "tpm": 51,
   "xtpm": 55.44,
   "fgm": 116,
   "xfgm": 115.79,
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
   "xtpm": 42.33,
   "fgm": 67,
   "xfgm": 67.02,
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
   "xtpm": 80.45,
   "fgm": 216,
   "xfgm": 204.17,
   "fga": 465
  },
  "Chaney Johnson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 9.69,
   "fgm": 22,
   "xfgm": 27.54,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 124,
   "xfgm": 108.16,
   "fga": 197
  },
  "Chaz Lanier": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 14.35,
   "fgm": 24,
   "xfgm": 19.25,
   "fga": 50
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
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.32,
   "fgm": 11,
   "xfgm": 15.26,
   "fga": 30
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
   "xtpm": 41.92,
   "fgm": 80,
   "xfgm": 74.31,
   "fga": 184
  },
  "Christian Braun": {
   "gp": 30,
   "tpm": 47,
   "xtpm": 43.71,
   "fgm": 143,
   "xfgm": 136.01,
   "fga": 281
  },
  "Clint Capela": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 18,
   "xfgm": 21.0,
   "fga": 34
  },
  "Coby White": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 51.43,
   "fgm": 124,
   "xfgm": 133.99,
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
   "xfgm": 8.75,
   "fga": 15
  },
  "Collin Gillespie": {
   "gp": 28,
   "tpm": 67,
   "xtpm": 63.6,
   "fgm": 107,
   "xfgm": 99.32,
   "fga": 252
  },
  "Collin Murray-Boyles": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 15.36,
   "fgm": 113,
   "xfgm": 124.03,
   "fga": 230
  },
  "Collin Sexton": {
   "gp": 32,
   "tpm": 31,
   "xtpm": 37.84,
   "fgm": 119,
   "xfgm": 121.29,
   "fga": 261
  },
  "Cooper Flagg": {
   "gp": 30,
   "tpm": 49,
   "xtpm": 55.08,
   "fgm": 277,
   "xfgm": 268.14,
   "fga": 565
  },
  "Corey Kispert": {
   "gp": 24,
   "tpm": 44,
   "xtpm": 42.22,
   "fgm": 81,
   "xfgm": 75.92,
   "fga": 177
  },
  "Cormac Ryan": {
   "gp": 6,
   "tpm": 5,
   "xtpm": 3.24,
   "fgm": 6,
   "xfgm": 5.65,
   "fga": 13
  },
  "Craig Porter Jr.": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 5.76,
   "fgm": 21,
   "xfgm": 22.73,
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
   "xfgm": 24.58,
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
   "xtpm": 62.09,
   "fgm": 114,
   "xfgm": 121.22,
   "fga": 287
  },
  "Daniel Gafford": {
   "gp": 31,
   "tpm": 10,
   "xtpm": 5.35,
   "fgm": 129,
   "xfgm": 110.71,
   "fga": 192
  },
  "Daniss Jenkins": {
   "gp": 33,
   "tpm": 79,
   "xtpm": 69.7,
   "fgm": 174,
   "xfgm": 169.87,
   "fga": 395
  },
  "Danny Wolf": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 44.76,
   "fgm": 83,
   "xfgm": 86.96,
   "fga": 197
  },
  "Darius Acuff Jr.": {
   "gp": 31,
   "tpm": 91,
   "xtpm": 96.41,
   "fgm": 281,
   "xfgm": 302.4,
   "fga": 698
  },
  "Darius Garland": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 61.01,
   "fgm": 192,
   "xfgm": 178.4,
   "fga": 410
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.13,
   "fgm": 146,
   "xfgm": 153.03,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.12,
   "fgm": 5,
   "xfgm": 8.81,
   "fga": 19
  },
  "Davion Mitchell": {
   "gp": 32,
   "tpm": 61,
   "xtpm": 55.49,
   "fgm": 176,
   "xfgm": 169.22,
   "fga": 357
  },
  "Day'Ron Sharpe": {
   "gp": 32,
   "tpm": 11,
   "xtpm": 11.13,
   "fgm": 109,
   "xfgm": 118.02,
   "fga": 204
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.72,
   "fgm": 94,
   "xfgm": 93.24,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 29,
   "tpm": 59,
   "xtpm": 54.13,
   "fgm": 138,
   "xfgm": 133.43,
   "fga": 313
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.48,
   "fgm": 77,
   "xfgm": 81.12,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 11.15,
   "fga": 17
  },
  "DeMar DeRozan": {
   "gp": 26,
   "tpm": 4,
   "xtpm": 9.75,
   "fgm": 80,
   "xfgm": 87.29,
   "fga": 195
  },
  "Dean Wade": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 21.04,
   "fgm": 35,
   "xfgm": 33.7,
   "fga": 80
  },
  "Deandre Ayton": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 47,
   "xfgm": 40.88,
   "fga": 68
  },
  "Dejounte Murray": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 23.23,
   "fgm": 92,
   "xfgm": 102.07,
   "fga": 220
  },
  "Deni Avdija": {
   "gp": 31,
   "tpm": 60,
   "xtpm": 65.35,
   "fgm": 236,
   "xfgm": 247.33,
   "fga": 502
  },
  "Dennis Schröder": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 23.47,
   "fgm": 69,
   "xfgm": 78.48,
   "fga": 171
  },
  "Derik Queen": {
   "gp": 35,
   "tpm": 14,
   "xtpm": 14.26,
   "fgm": 138,
   "xfgm": 148.3,
   "fga": 280
  },
  "Derrick Jones Jr.": {
   "gp": 30,
   "tpm": 42,
   "xtpm": 34.32,
   "fgm": 114,
   "xfgm": 106.16,
   "fga": 216
  },
  "Derrick White": {
   "gp": 31,
   "tpm": 62,
   "xtpm": 66.55,
   "fgm": 151,
   "xfgm": 155.14,
   "fga": 365
  },
  "Desmond Bane": {
   "gp": 31,
   "tpm": 126,
   "xtpm": 104.27,
   "fgm": 193,
   "xfgm": 177.5,
   "fga": 436
  },
  "Devin Booker": {
   "gp": 33,
   "tpm": 79,
   "xtpm": 76.57,
   "fgm": 293,
   "xfgm": 271.36,
   "fga": 634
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
   "xtpm": 59.26,
   "fgm": 135,
   "xfgm": 140.54,
   "fga": 327
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.5,
   "fgm": 180,
   "xfgm": 160.41,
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
   "xfgm": 156.74,
   "fga": 278
  },
  "Dominick Barlow": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 4.01,
   "fgm": 65,
   "xfgm": 58.84,
   "fga": 100
  },
  "Donovan Clingan": {
   "gp": 33,
   "tpm": 24,
   "xtpm": 25.87,
   "fgm": 156,
   "xfgm": 148.29,
   "fga": 270
  },
  "Donovan Mitchell": {
   "gp": 32,
   "tpm": 85,
   "xtpm": 85.97,
   "fgm": 292,
   "xfgm": 273.9,
   "fga": 599
  },
  "Donte DiVincenzo": {
   "gp": 2,
   "tpm": 6,
   "xtpm": 6.47,
   "fgm": 7,
   "xfgm": 7.56,
   "fga": 20
  },
  "Dorian Finney-Smith": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 3.22,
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
   "gp": 2,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 1.41,
   "fga": 3
  },
  "Dru Smith": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 7.49,
   "fgm": 11,
   "xfgm": 17.35,
   "fga": 39
  },
  "Duncan Robinson": {
   "gp": 26,
   "tpm": 87,
   "xtpm": 76.52,
   "fgm": 121,
   "xfgm": 111.73,
   "fga": 283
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
   "xfgm": 31.86,
   "fga": 54
  },
  "Dylan Harper": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 39.09,
   "fgm": 213,
   "xfgm": 206.47,
   "fga": 418
  },
  "Dyson Daniels": {
   "gp": 32,
   "tpm": 12,
   "xtpm": 20.32,
   "fgm": 139,
   "xfgm": 141.77,
   "fga": 279
  },
  "Ebuka Okorie": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 10.27,
   "fgm": 40,
   "xfgm": 43.04,
   "fga": 93
  },
  "Egor Dëmin": {
   "gp": 26,
   "tpm": 52,
   "xtpm": 57.97,
   "fgm": 86,
   "xfgm": 102.54,
   "fga": 245
  },
  "Elijah Harkless": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.01,
   "fgm": 11,
   "xfgm": 18.04,
   "fga": 37
  },
  "Emanuel Sharp": {
   "gp": 31,
   "tpm": 30,
   "xtpm": 34.5,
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
   "xfgm": 125.87,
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
   "xtpm": 36.72,
   "fgm": 212,
   "xfgm": 213.73,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 27,
   "tpm": 68,
   "xtpm": 66.0,
   "fgm": 113,
   "xfgm": 107.29,
   "fga": 276
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.09,
   "fgm": 27,
   "xfgm": 33.39,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 14.2,
   "fgm": 19,
   "xfgm": 26.2,
   "fga": 66
  },
  "Gary Payton II": {
   "gp": 30,
   "tpm": 11,
   "xtpm": 18.98,
   "fgm": 69,
   "xfgm": 71.94,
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
   "gp": 34,
   "tpm": 39,
   "xtpm": 47.55,
   "fgm": 87,
   "xfgm": 91.49,
   "fga": 220
  },
  "Giannis Antetokounmpo": {
   "gp": 31,
   "tpm": 21,
   "xtpm": 23.73,
   "fgm": 318,
   "xfgm": 296.09,
   "fga": 541
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.69,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 25,
   "tpm": 19,
   "xtpm": 15.04,
   "fgm": 59,
   "xfgm": 66.48,
   "fga": 130
  },
  "Graham Ike": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.62,
   "fgm": 23,
   "xfgm": 27.14,
   "fga": 54
  },
  "Grant Nelson": {
   "gp": 17,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 20,
   "xfgm": 21.13,
   "fga": 35
  },
  "Grant Williams": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 30.2,
   "fgm": 55,
   "xfgm": 51.39,
   "fga": 125
  },
  "Grayson Allen": {
   "gp": 27,
   "tpm": 79,
   "xtpm": 65.35,
   "fgm": 119,
   "xfgm": 107.15,
   "fga": 263
  },
  "Gui Santos": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 32.17,
   "fgm": 94,
   "xfgm": 94.58,
   "fga": 204
  },
  "Hannes Steinbach": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 18,
   "xfgm": 20.57,
   "fga": 35
  },
  "Harrison Barnes": {
   "gp": 29,
   "tpm": 24,
   "xtpm": 25.85,
   "fgm": 39,
   "xfgm": 47.08,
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
   "gp": 33,
   "tpm": 28,
   "xtpm": 34.32,
   "fgm": 66,
   "xfgm": 94.13,
   "fga": 203
  },
  "Hugo González": {
   "gp": 33,
   "tpm": 19,
   "xtpm": 24.18,
   "fgm": 47,
   "xfgm": 52.12,
   "fga": 115
  },
  "Immanuel Quickley": {
   "gp": 29,
   "tpm": 72,
   "xtpm": 77.92,
   "fgm": 171,
   "xfgm": 172.37,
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
   "gp": 33,
   "tpm": 35,
   "xtpm": 37.3,
   "fgm": 87,
   "xfgm": 91.11,
   "fga": 190
  },
  "Isaiah Collier": {
   "gp": 23,
   "tpm": 12,
   "xtpm": 8.22,
   "fgm": 48,
   "xfgm": 46.14,
   "fga": 98
  },
  "Isaiah Crawford": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 6.1,
   "fgm": 12,
   "xfgm": 13.75,
   "fga": 30
  },
  "Isaiah Evans": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.34,
   "fgm": 5,
   "xfgm": 7.84,
   "fga": 18
  },
  "Isaiah Hartenstein": {
   "gp": 30,
   "tpm": 8,
   "xtpm": 6.17,
   "fgm": 116,
   "xfgm": 109.59,
   "fga": 204
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.86,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 22,
   "tpm": 61,
   "xtpm": 58.77,
   "fgm": 103,
   "xfgm": 95.22,
   "fga": 238
  },
  "Isaiah Stewart": {
   "gp": 29,
   "tpm": 25,
   "xtpm": 24.59,
   "fgm": 117,
   "xfgm": 113.63,
   "fga": 222
  },
  "Ivica Zubac": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 139,
   "xfgm": 135.72,
   "fga": 240
  },
  "Ja Morant": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 27.36,
   "fgm": 122,
   "xfgm": 117.13,
   "fga": 250
  },
  "Ja'Kobe Walter": {
   "gp": 33,
   "tpm": 68,
   "xtpm": 74.19,
   "fgm": 112,
   "xfgm": 126.76,
   "fga": 304
  },
  "Ja'Kobi Gillespie": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 11.43,
   "fgm": 16,
   "xfgm": 15.8,
   "fga": 39
  },
  "Jabari Smith Jr.": {
   "gp": 32,
   "tpm": 69,
   "xtpm": 63.08,
   "fgm": 172,
   "xfgm": 163.16,
   "fga": 362
  },
  "Jabari Walker": {
   "gp": 28,
   "tpm": 16,
   "xtpm": 17.48,
   "fgm": 56,
   "xfgm": 59.91,
   "fga": 115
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
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 6.07,
   "fga": 12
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
   "xtpm": 49.28,
   "fgm": 240,
   "xfgm": 216.28,
   "fga": 456
  },
  "Jae'Sean Tate": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.44,
   "fgm": 5,
   "xfgm": 12.34,
   "fga": 22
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
   "xtpm": 38.75,
   "fgm": 130,
   "xfgm": 129.08,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 32,
   "tpm": 34,
   "xtpm": 30.36,
   "fgm": 85,
   "xfgm": 88.5,
   "fga": 183
  },
  "Jakob Poeltl": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 134,
   "xfgm": 122.91,
   "fga": 223
  },
  "Jalen Brunson": {
   "gp": 32,
   "tpm": 73,
   "xtpm": 76.39,
   "fgm": 288,
   "xfgm": 298.09,
   "fga": 676
  },
  "Jalen Duren": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 1.08,
   "fgm": 16,
   "xfgm": 16.99,
   "fga": 32
  },
  "Jalen Green": {
   "gp": 32,
   "tpm": 45,
   "xtpm": 52.08,
   "fgm": 165,
   "xfgm": 186.83,
   "fga": 398
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.1,
   "fgm": 153,
   "xfgm": 160.1,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 8.87,
   "fgm": 19,
   "xfgm": 20.4,
   "fga": 50
  },
  "Jalen Slawson": {
   "gp": 30,
   "tpm": 16,
   "xtpm": 12.43,
   "fgm": 48,
   "xfgm": 43.73,
   "fga": 87
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.81,
   "fgm": 116,
   "xfgm": 107.67,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 46.73,
   "fgm": 107,
   "xfgm": 119.02,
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
   "xfgm": 4.9,
   "fga": 11
  },
  "Jamal Cain": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 16.85,
   "fgm": 35,
   "xfgm": 33.25,
   "fga": 80
  },
  "Jamal Murray": {
   "gp": 30,
   "tpm": 97,
   "xtpm": 79.59,
   "fgm": 266,
   "xfgm": 234.59,
   "fga": 536
  },
  "Jamal Shead": {
   "gp": 33,
   "tpm": 28,
   "xtpm": 37.04,
   "fgm": 88,
   "xfgm": 106.18,
   "fga": 237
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
   "xtpm": 79.56,
   "fgm": 174,
   "xfgm": 176.46,
   "fga": 407
  },
  "James Wiseman": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 31.03,
   "fga": 51
  },
  "Jamison Battle": {
   "gp": 29,
   "tpm": 61,
   "xtpm": 51.82,
   "fgm": 98,
   "xfgm": 85.43,
   "fga": 205
  },
  "Jarace Walker": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 22.44,
   "fgm": 44,
   "xfgm": 54.23,
   "fga": 120
  },
  "Jared McCain": {
   "gp": 33,
   "tpm": 87,
   "xtpm": 84.92,
   "fgm": 193,
   "xfgm": 185.47,
   "fga": 426
  },
  "Jaren Jackson Jr.": {
   "gp": 12,
   "tpm": 11,
   "xtpm": 11.76,
   "fgm": 56,
   "xfgm": 57.72,
   "fga": 126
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
   "xfgm": 135.2,
   "fga": 231
  },
  "Jase Richardson": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 13.63,
   "fgm": 33,
   "xfgm": 41.82,
   "fga": 93
  },
  "Javon Small": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 29.13,
   "fgm": 74,
   "xfgm": 79.57,
   "fga": 180
  },
  "Javonte Green": {
   "gp": 28,
   "tpm": 30,
   "xtpm": 34.95,
   "fgm": 56,
   "xfgm": 60.26,
   "fga": 141
  },
  "Jaxson Hayes": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 109,
   "xfgm": 92.24,
   "fga": 160
  },
  "Jay Huff": {
   "gp": 26,
   "tpm": 22,
   "xtpm": 23.64,
   "fgm": 64,
   "xfgm": 56.67,
   "fga": 120
  },
  "Jaylen Brown": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 35.3,
   "fgm": 167,
   "xfgm": 166.01,
   "fga": 351
  },
  "Jaylen Clark": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.15,
   "fgm": 24,
   "xfgm": 27.69,
   "fga": 65
  },
  "Jaylen Wells": {
   "gp": 35,
   "tpm": 62,
   "xtpm": 56.72,
   "fgm": 123,
   "xfgm": 111.0,
   "fga": 262
  },
  "Jaylin Sellers": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 11.05,
   "fgm": 20,
   "xfgm": 19.89,
   "fga": 47
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.98,
   "fgm": 9,
   "xfgm": 18.54,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.51,
   "fgm": 41,
   "xfgm": 53.69,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 26.51,
   "fgm": 33,
   "xfgm": 38.91,
   "fga": 95
  },
  "Jayson Tatum": {
   "gp": 30,
   "tpm": 93,
   "xtpm": 94.11,
   "fgm": 264,
   "xfgm": 272.51,
   "fga": 613
  },
  "Jerami Grant": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 34.61,
   "fgm": 83,
   "xfgm": 83.81,
   "fga": 185
  },
  "Jeremiah Fears": {
   "gp": 35,
   "tpm": 35,
   "xtpm": 46.56,
   "fgm": 192,
   "xfgm": 234.67,
   "fga": 472
  },
  "Jericho Sims": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 13,
   "xfgm": 14.37,
   "fga": 24
  },
  "Jett Howard": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.21,
   "fgm": 5,
   "xfgm": 4.7,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 26.77,
   "fgm": 34,
   "xfgm": 34.92,
   "fga": 92
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.03,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 19,
   "tpm": 13,
   "xtpm": 15.01,
   "fgm": 52,
   "xfgm": 46.91,
   "fga": 95
  },
  "Joel Embiid": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 23.04,
   "fgm": 140,
   "xfgm": 162.46,
   "fga": 342
  },
  "John Collins": {
   "gp": 31,
   "tpm": 52,
   "xtpm": 42.29,
   "fgm": 139,
   "xfgm": 133.7,
   "fga": 279
  },
  "John Tonje": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.29,
   "fgm": 6,
   "xfgm": 8.44,
   "fga": 19
  },
  "John Ukomadu": {
   "gp": 5,
   "tpm": 3,
   "xtpm": 3.24,
   "fgm": 7,
   "xfgm": 8.49,
   "fga": 17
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
   "xfgm": 8.38,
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
   "xtpm": 47.03,
   "fgm": 159,
   "xfgm": 173.01,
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
   "gp": 16,
   "tpm": 8,
   "xtpm": 6.1,
   "fgm": 32,
   "xfgm": 31.43,
   "fga": 64
  },
  "Jordan Goodwin": {
   "gp": 29,
   "tpm": 48,
   "xtpm": 47.44,
   "fgm": 79,
   "xfgm": 83.73,
   "fga": 200
  },
  "Jordan Hawkins": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 24.21,
   "fgm": 44,
   "xfgm": 42.02,
   "fga": 104
  },
  "Jordan McLaughlin": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 8.29,
   "fgm": 24,
   "xfgm": 28.87,
   "fga": 59
  },
  "Jordan Poole": {
   "gp": 29,
   "tpm": 49,
   "xtpm": 44.74,
   "fgm": 84,
   "xfgm": 90.04,
   "fga": 208
  },
  "Jordan Walsh": {
   "gp": 31,
   "tpm": 30,
   "xtpm": 29.94,
   "fgm": 67,
   "xfgm": 62.86,
   "fga": 137
  },
  "Jose Alvarado": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 22.52,
   "fgm": 44,
   "xfgm": 40.85,
   "fga": 98
  },
  "Josh Dix": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 12.17,
   "fgm": 16,
   "xfgm": 21.96,
   "fga": 52
  },
  "Josh Giddey": {
   "gp": 31,
   "tpm": 35,
   "xtpm": 43.99,
   "fgm": 128,
   "xfgm": 146.65,
   "fga": 310
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.18,
   "fgm": 32,
   "xfgm": 32.22,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 46.77,
   "fgm": 88,
   "xfgm": 98.12,
   "fga": 222
  },
  "Josh Minott": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 11.41,
   "fgm": 15,
   "xfgm": 15.78,
   "fga": 39
  },
  "Josh Okogie": {
   "gp": 33,
   "tpm": 19,
   "xtpm": 25.97,
   "fgm": 36,
   "xfgm": 49.12,
   "fga": 117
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
   "xtpm": 62.05,
   "fgm": 134,
   "xfgm": 137.05,
   "fga": 309
  },
  "Julian Champagnie": {
   "gp": 35,
   "tpm": 91,
   "xtpm": 87.12,
   "fgm": 122,
   "xfgm": 116.78,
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
   "xfgm": 53.89,
   "fga": 130
  },
  "Julius Randle": {
   "gp": 33,
   "tpm": 60,
   "xtpm": 60.1,
   "fgm": 258,
   "xfgm": 251.54,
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
   "xtpm": 9.97,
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
   "gp": 31,
   "tpm": 53,
   "xtpm": 47.87,
   "fgm": 234,
   "xfgm": 210.44,
   "fga": 415
  },
  "Karlo Matković": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.21,
   "fgm": 44,
   "xfgm": 42.08,
   "fga": 91
  },
  "Kasparas Jakučionis": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 26.04,
   "fgm": 62,
   "xfgm": 64.48,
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
   "xtpm": 48.65,
   "fgm": 94,
   "xfgm": 121.57,
   "fga": 278
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.37,
   "fgm": 73,
   "xfgm": 77.53,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 34,
   "tpm": 30,
   "xtpm": 38.01,
   "fgm": 161,
   "xfgm": 173.54,
   "fga": 335
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.87,
   "fgm": 75,
   "xfgm": 86.04,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 31,
   "tpm": 54,
   "xtpm": 53.18,
   "fgm": 142,
   "xfgm": 137.73,
   "fga": 300
  },
  "Kenrich Williams": {
   "gp": 33,
   "tpm": 50,
   "xtpm": 44.48,
   "fgm": 107,
   "xfgm": 105.86,
   "fga": 233
  },
  "Kentavious Caldwell-Pope": {
   "gp": 34,
   "tpm": 46,
   "xtpm": 38.6,
   "fgm": 70,
   "xfgm": 66.06,
   "fga": 164
  },
  "Keon Ellis": {
   "gp": 30,
   "tpm": 25,
   "xtpm": 30.68,
   "fgm": 43,
   "xfgm": 49.6,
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
   "xtpm": 46.69,
   "fgm": 224,
   "xfgm": 192.84,
   "fga": 444
  },
  "Kevin Huerter": {
   "gp": 32,
   "tpm": 47,
   "xtpm": 50.98,
   "fgm": 130,
   "xfgm": 122.22,
   "fga": 284
  },
  "Kevin Porter Jr.": {
   "gp": 13,
   "tpm": 13,
   "xtpm": 11.09,
   "fgm": 51,
   "xfgm": 49.87,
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
   "gp": 33,
   "tpm": 73,
   "xtpm": 80.64,
   "fgm": 217,
   "xfgm": 213.8,
   "fga": 500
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
   "gp": 33,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 95,
   "xfgm": 91.5,
   "fga": 157
  },
  "Khris Middleton": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 12.54,
   "fgm": 26,
   "xfgm": 26.02,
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
   "xtpm": 98.79,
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
   "xtpm": 38.49,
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
   "xtpm": 24.79,
   "fgm": 71,
   "xfgm": 78.2,
   "fga": 163
  },
  "Kris Murray": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 23.8,
   "fgm": 54,
   "xfgm": 54.64,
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
   "xtpm": 9.26,
   "fgm": 35,
   "xfgm": 36.85,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 47.1,
   "fgm": 128,
   "xfgm": 135.2,
   "fga": 283
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.69,
   "fgm": 138,
   "xfgm": 140.08,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 67.72,
   "fgm": 200,
   "xfgm": 192.27,
   "fga": 425
  },
  "LJ Cryer": {
   "gp": 20,
   "tpm": 27,
   "xtpm": 25.57,
   "fgm": 38,
   "xfgm": 38.49,
   "fga": 100
  },
  "LaMelo Ball": {
   "gp": 27,
   "tpm": 91,
   "xtpm": 88.17,
   "fgm": 186,
   "xfgm": 190.93,
   "fga": 445
  },
  "Labaron Philon Jr.": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 10.29,
   "fgm": 29,
   "xfgm": 32.01,
   "fga": 75
  },
  "Landry Shamet": {
   "gp": 29,
   "tpm": 71,
   "xtpm": 57.36,
   "fgm": 107,
   "xfgm": 95.21,
   "fga": 228
  },
  "Larry Nance Jr.": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 20.19,
   "fgm": 47,
   "xfgm": 43.52,
   "fga": 94
  },
  "Lauri Markkanen": {
   "gp": 18,
   "tpm": 66,
   "xtpm": 59.37,
   "fgm": 103,
   "xfgm": 100.65,
   "fga": 246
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
   "xtpm": 39.5,
   "fgm": 169,
   "xfgm": 158.21,
   "fga": 327
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.39,
   "fgm": 32,
   "xfgm": 35.66,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 14.3,
   "fgm": 41,
   "xfgm": 44.63,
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
   "xtpm": 51.88,
   "fgm": 99,
   "xfgm": 117.65,
   "fga": 259
  },
  "Luka Dončić": {
   "gp": 26,
   "tpm": 125,
   "xtpm": 122.76,
   "fgm": 302,
   "xfgm": 271.14,
   "fga": 658
  },
  "Luka Garza": {
   "gp": 30,
   "tpm": 28,
   "xtpm": 24.64,
   "fgm": 61,
   "xfgm": 57.66,
   "fga": 128
  },
  "Luke Kennard": {
   "gp": 27,
   "tpm": 38,
   "xtpm": 36.7,
   "fgm": 67,
   "xfgm": 57.15,
   "fga": 148
  },
  "Luke Kornet": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 42,
   "xfgm": 46.27,
   "fga": 75
  },
  "Malachi Smith": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.98,
   "fgm": 12,
   "xfgm": 14.13,
   "fga": 30
  },
  "Malevy Leons": {
   "gp": 17,
   "tpm": 2,
   "xtpm": 2.54,
   "fgm": 8,
   "xfgm": 15.01,
   "fga": 28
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
   "gp": 27,
   "tpm": 36,
   "xtpm": 43.23,
   "fgm": 65,
   "xfgm": 72.43,
   "fga": 180
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.94,
   "fgm": 76,
   "xfgm": 79.66,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 31,
   "tpm": 8,
   "xtpm": 8.57,
   "fgm": 78,
   "xfgm": 76.3,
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
   "gp": 33,
   "tpm": 68,
   "xtpm": 67.79,
   "fgm": 171,
   "xfgm": 174.57,
   "fga": 373
  },
  "Matisse Thybulle": {
   "gp": 32,
   "tpm": 43,
   "xtpm": 44.38,
   "fgm": 72,
   "xfgm": 68.46,
   "fga": 167
  },
  "Max Christie": {
   "gp": 28,
   "tpm": 43,
   "xtpm": 39.31,
   "fgm": 64,
   "xfgm": 59.61,
   "fga": 147
  },
  "Max Strus": {
   "gp": 26,
   "tpm": 53,
   "xtpm": 52.32,
   "fgm": 76,
   "xfgm": 85.48,
   "fga": 204
  },
  "Maxime Raynaud": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 39,
   "xfgm": 32.54,
   "fga": 65
  },
  "Meleek Thomas": {
   "gp": 28,
   "tpm": 55,
   "xtpm": 48.91,
   "fgm": 118,
   "xfgm": 115.1,
   "fga": 261
  },
  "Micah Peavy": {
   "gp": 21,
   "tpm": 11,
   "xtpm": 13.31,
   "fgm": 27,
   "xfgm": 37.47,
   "fga": 80
  },
  "Micah Potter": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 11.46,
   "fgm": 19,
   "xfgm": 21.97,
   "fga": 51
  },
  "Michael Porter Jr.": {
   "gp": 31,
   "tpm": 93,
   "xtpm": 88.97,
   "fgm": 199,
   "xfgm": 193.43,
   "fga": 445
  },
  "Mikal Bridges": {
   "gp": 33,
   "tpm": 59,
   "xtpm": 64.74,
   "fgm": 160,
   "xfgm": 154.57,
   "fga": 361
  },
  "Mike Conley": {
   "gp": 13,
   "tpm": 16,
   "xtpm": 9.28,
   "fgm": 22,
   "xfgm": 16.69,
   "fga": 40
  },
  "Mikel Brown Jr.": {
   "gp": 28,
   "tpm": 75,
   "xtpm": 67.79,
   "fgm": 140,
   "xfgm": 150.21,
   "fga": 350
  },
  "Miles Bridges": {
   "gp": 33,
   "tpm": 61,
   "xtpm": 59.63,
   "fgm": 193,
   "xfgm": 180.5,
   "fga": 387
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 35.01,
   "fgm": 48,
   "xfgm": 47.9,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 53,
   "xfgm": 50.08,
   "fga": 78
  },
  "Mo Bamba": {
   "gp": 21,
   "tpm": 7,
   "xtpm": 5.0,
   "fgm": 59,
   "xfgm": 49.84,
   "fga": 87
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.63,
   "fgm": 18,
   "xfgm": 20.62,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 30,
   "tpm": 6,
   "xtpm": 10.64,
   "fgm": 89,
   "xfgm": 99.6,
   "fga": 188
  },
  "Moritz Wagner": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 16.05,
   "fgm": 65,
   "xfgm": 62.64,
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
   "xfgm": 100.37,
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
   "xfgm": 26.53,
   "fga": 63
  },
  "Naji Marshall": {
   "gp": 27,
   "tpm": 26,
   "xtpm": 30.03,
   "fgm": 102,
   "xfgm": 101.79,
   "fga": 222
  },
  "Nate Ament": {
   "gp": 28,
   "tpm": 25,
   "xtpm": 27.96,
   "fgm": 64,
   "xfgm": 73.75,
   "fga": 158
  },
  "Nate Bittle": {
   "gp": 10,
   "tpm": 7,
   "xtpm": 7.49,
   "fgm": 15,
   "xfgm": 14.93,
   "fga": 33
  },
  "Naz Reid": {
   "gp": 31,
   "tpm": 76,
   "xtpm": 76.31,
   "fgm": 201,
   "xfgm": 225.35,
   "fga": 495
  },
  "Neemias Queta": {
   "gp": 30,
   "tpm": 13,
   "xtpm": 6.49,
   "fgm": 133,
   "xfgm": 122.96,
   "fga": 218
  },
  "Nic Claxton": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 80,
   "xfgm": 72.54,
   "fga": 125
  },
  "Nick Martinelli": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.12,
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
   "xtpm": 107.67,
   "fgm": 208,
   "xfgm": 236.41,
   "fga": 540
  },
  "Nikola Jokić": {
   "gp": 31,
   "tpm": 42,
   "xtpm": 44.72,
   "fgm": 278,
   "xfgm": 242.6,
   "fga": 528
  },
  "Nikola Jović": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 22.13,
   "fgm": 42,
   "xfgm": 40.7,
   "fga": 95
  },
  "Nikola Topić": {
   "gp": 13,
   "tpm": 7,
   "xtpm": 6.37,
   "fgm": 30,
   "xfgm": 32.43,
   "fga": 65
  },
  "Nikola Vučević": {
   "gp": 29,
   "tpm": 20,
   "xtpm": 24.79,
   "fgm": 59,
   "xfgm": 64.1,
   "fga": 147
  },
  "Nique Clifford": {
   "gp": 30,
   "tpm": 9,
   "xtpm": 11.03,
   "fgm": 43,
   "xfgm": 48.64,
   "fga": 100
  },
  "Noa Essengue": {
   "gp": 29,
   "tpm": 20,
   "xtpm": 24.38,
   "fgm": 61,
   "xfgm": 68.28,
   "fga": 140
  },
  "Noah Clowney": {
   "gp": 33,
   "tpm": 39,
   "xtpm": 43.39,
   "fgm": 81,
   "xfgm": 84.05,
   "fga": 196
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.55,
   "fgm": 69,
   "xfgm": 61.35,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.87,
   "fgm": 15,
   "xfgm": 16.21,
   "fga": 29
  },
  "Norman Powell": {
   "gp": 23,
   "tpm": 56,
   "xtpm": 52.23,
   "fgm": 154,
   "xfgm": 160.54,
   "fga": 350
  },
  "OG Anunoby": {
   "gp": 27,
   "tpm": 58,
   "xtpm": 62.35,
   "fgm": 138,
   "xfgm": 152.97,
   "fga": 329
  },
  "Obi Toppin": {
   "gp": 30,
   "tpm": 55,
   "xtpm": 49.3,
   "fgm": 132,
   "xfgm": 116.4,
   "fga": 250
  },
  "Olivier-Maxence Prosper": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 14.11,
   "fgm": 38,
   "xfgm": 44.82,
   "fga": 90
  },
  "Onyeka Okongwu": {
   "gp": 32,
   "tpm": 66,
   "xtpm": 66.79,
   "fgm": 184,
   "xfgm": 168.32,
   "fga": 374
  },
  "Oscar Tshiebwe": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.68,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 31,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 73,
   "xfgm": 73.73,
   "fga": 130
  },
  "Ousmane Dieng": {
   "gp": 23,
   "tpm": 20,
   "xtpm": 20.65,
   "fgm": 52,
   "xfgm": 52.89,
   "fga": 119
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.86,
   "fgm": 105,
   "xfgm": 101.93,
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
   "gp": 18,
   "tpm": 9,
   "xtpm": 10.76,
   "fgm": 24,
   "xfgm": 27.5,
   "fga": 58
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
   "xtpm": 55.12,
   "fgm": 255,
   "xfgm": 236.04,
   "fga": 507
  },
  "Pat Spencer": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 5,
   "xfgm": 5.9,
   "fga": 12
  },
  "Patrick Williams": {
   "gp": 24,
   "tpm": 31,
   "xtpm": 23.92,
   "fgm": 57,
   "xfgm": 58.1,
   "fga": 127
  },
  "Paul George": {
   "gp": 27,
   "tpm": 85,
   "xtpm": 75.46,
   "fgm": 184,
   "xfgm": 172.96,
   "fga": 413
  },
  "Paul Reed": {
   "gp": 27,
   "tpm": 9,
   "xtpm": 8.24,
   "fgm": 119,
   "xfgm": 117.84,
   "fga": 222
  },
  "Payton Pritchard": {
   "gp": 30,
   "tpm": 75,
   "xtpm": 72.79,
   "fgm": 161,
   "xfgm": 151.82,
   "fga": 370
  },
  "Pelle Larsson": {
   "gp": 29,
   "tpm": 34,
   "xtpm": 32.02,
   "fgm": 105,
   "xfgm": 99.62,
   "fga": 208
  },
  "Pete Nance": {
   "gp": 17,
   "tpm": 18,
   "xtpm": 18.98,
   "fgm": 32,
   "xfgm": 31.35,
   "fga": 75
  },
  "Peyton Watson": {
   "gp": 28,
   "tpm": 34,
   "xtpm": 39.46,
   "fgm": 120,
   "xfgm": 130.11,
   "fga": 272
  },
  "Precious Achiuwa": {
   "gp": 28,
   "tpm": 8,
   "xtpm": 9.28,
   "fgm": 110,
   "xfgm": 114.95,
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
   "xtpm": 54.54,
   "fgm": 127,
   "xfgm": 122.88,
   "fga": 272
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.23,
   "fgm": 70,
   "xfgm": 68.67,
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
   "gp": 24,
   "tpm": 34,
   "xtpm": 44.1,
   "fgm": 189,
   "xfgm": 198.12,
   "fga": 404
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
   "gp": 18,
   "tpm": 4,
   "xtpm": 6.11,
   "fgm": 12,
   "xfgm": 16.8,
   "fga": 35
  },
  "RayJ Dennis": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 7.47,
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
   "gp": 30,
   "tpm": 64,
   "xtpm": 60.51,
   "fgm": 98,
   "xfgm": 97.15,
   "fga": 241
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.91,
   "fgm": 5,
   "xfgm": 7.38,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 67,
   "xfgm": 63.51,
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
   "gp": 20,
   "tpm": 13,
   "xtpm": 13.31,
   "fgm": 22,
   "xfgm": 20.75,
   "fga": 50
  },
  "Ronald Holland II": {
   "gp": 30,
   "tpm": 19,
   "xtpm": 22.33,
   "fgm": 77,
   "xfgm": 90.04,
   "fga": 179
  },
  "Royce O'Neale": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 28.11,
   "fgm": 32,
   "xfgm": 33.36,
   "fga": 87
  },
  "Rudy Gobert": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 116,
   "xfgm": 131.49,
   "fga": 213
  },
  "Rui Hachimura": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 49.25,
   "fgm": 130,
   "xfgm": 128.82,
   "fga": 290
  },
  "Ryan Conwell": {
   "gp": 31,
   "tpm": 56,
   "xtpm": 54.34,
   "fgm": 76,
   "xfgm": 79.01,
   "fga": 198
  },
  "Ryan Dunn": {
   "gp": 33,
   "tpm": 21,
   "xtpm": 19.52,
   "fgm": 58,
   "xfgm": 57.59,
   "fga": 118
  },
  "Ryan Kalkbrenner": {
   "gp": 31,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 62,
   "xfgm": 56.92,
   "fga": 92
  },
  "Ryan Nembhard": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 7.44,
   "fgm": 20,
   "xfgm": 23.49,
   "fga": 54
  },
  "Ryan Rollins": {
   "gp": 31,
   "tpm": 55,
   "xtpm": 56.01,
   "fgm": 150,
   "xfgm": 165.62,
   "fga": 361
  },
  "Saddiq Bey": {
   "gp": 34,
   "tpm": 69,
   "xtpm": 71.88,
   "fgm": 166,
   "xfgm": 173.3,
   "fga": 396
  },
  "Sam Hauser": {
   "gp": 33,
   "tpm": 72,
   "xtpm": 61.03,
   "fgm": 90,
   "xfgm": 79.9,
   "fga": 206
  },
  "Sam Merrill": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 51.3,
   "fgm": 83,
   "xfgm": 75.23,
   "fga": 186
  },
  "Sandro Mamukelashvili": {
   "gp": 33,
   "tpm": 35,
   "xtpm": 38.18,
   "fgm": 97,
   "xfgm": 102.69,
   "fga": 222
  },
  "Santi Aldama": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 22.54,
   "fgm": 68,
   "xfgm": 60.46,
   "fga": 133
  },
  "Scoot Henderson": {
   "gp": 33,
   "tpm": 52,
   "xtpm": 63.23,
   "fgm": 121,
   "xfgm": 146.44,
   "fga": 333
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.5,
   "fgm": 224,
   "xfgm": 209.26,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 15.28,
   "fgm": 45,
   "xfgm": 46.75,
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
   "xtpm": 64.51,
   "fgm": 343,
   "xfgm": 329.87,
   "fga": 727
  },
  "Sidy Cissoko": {
   "gp": 33,
   "tpm": 41,
   "xtpm": 44.64,
   "fgm": 74,
   "xfgm": 81.79,
   "fga": 184
  },
  "Simone Fontecchio": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 12.19,
   "fgm": 20,
   "xfgm": 20.03,
   "fga": 47
  },
  "Sion James": {
   "gp": 31,
   "tpm": 25,
   "xtpm": 34.07,
   "fgm": 55,
   "xfgm": 63.63,
   "fga": 147
  },
  "Spencer Jones": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 8.31,
   "fgm": 16,
   "xfgm": 15.75,
   "fga": 35
  },
  "Stephen Curry": {
   "gp": 19,
   "tpm": 91,
   "xtpm": 70.35,
   "fgm": 158,
   "xfgm": 130.72,
   "fga": 319
  },
  "Stephon Castle": {
   "gp": 34,
   "tpm": 81,
   "xtpm": 74.67,
   "fgm": 207,
   "xfgm": 214.24,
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
   "gp": 29,
   "tpm": 53,
   "xtpm": 45.33,
   "fgm": 73,
   "xfgm": 69.96,
   "fga": 176
  },
  "T.J. McConnell": {
   "gp": 19,
   "tpm": 1,
   "xtpm": 2.12,
   "fgm": 62,
   "xfgm": 63.52,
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
   "xtpm": 36.76,
   "fgm": 131,
   "xfgm": 128.79,
   "fga": 259
  },
  "Tarris Reed Jr.": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 23.78,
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
   "xtpm": 28.65,
   "fgm": 93,
   "xfgm": 90.35,
   "fga": 183
  },
  "Terance Mann": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 5.03,
   "fgm": 10,
   "xfgm": 10.88,
   "fga": 25
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.4,
   "fgm": 102,
   "xfgm": 101.41,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 24,
   "tpm": 25,
   "xtpm": 25.31,
   "fgm": 55,
   "xfgm": 54.12,
   "fga": 119
  },
  "Tidjane Salaün": {
   "gp": 28,
   "tpm": 35,
   "xtpm": 26.84,
   "fgm": 50,
   "xfgm": 42.16,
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
   "xtpm": 8.61,
   "fgm": 29,
   "xfgm": 30.16,
   "fga": 65
  },
  "Tolu Smith": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 24,
   "xfgm": 25.15,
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
   "xtpm": 92.27,
   "fgm": 163,
   "xfgm": 159.62,
   "fga": 376
  },
  "Trae Young": {
   "gp": 34,
   "tpm": 80,
   "xtpm": 80.25,
   "fgm": 167,
   "xfgm": 174.46,
   "fga": 426
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.6,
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
   "gp": 31,
   "tpm": 48,
   "xtpm": 53.37,
   "fgm": 95,
   "xfgm": 98.9,
   "fga": 250
  },
  "Tre Jones": {
   "gp": 33,
   "tpm": 10,
   "xtpm": 16.03,
   "fgm": 149,
   "xfgm": 158.32,
   "fga": 295
  },
  "Tre Mann": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 4.62,
   "fgm": 8,
   "xfgm": 11.19,
   "fga": 24
  },
  "Trendon Watford": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 8.22,
   "fgm": 33,
   "xfgm": 32.69,
   "fga": 63
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.46,
   "fgm": 60,
   "xfgm": 52.11,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 34,
   "tpm": 45,
   "xtpm": 43.79,
   "fgm": 88,
   "xfgm": 84.81,
   "fga": 190
  },
  "Trey Murphy III": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 59.11,
   "fgm": 129,
   "xfgm": 125.03,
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
   "xtpm": 85.82,
   "fgm": 152,
   "xfgm": 135.55,
   "fga": 335
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.18,
   "fgm": 152,
   "xfgm": 138.33,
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
   "xtpm": 73.93,
   "fgm": 201,
   "xfgm": 200.49,
   "fga": 455
  },
  "Tyler Kolek": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 17.45,
   "fgm": 38,
   "xfgm": 43.51,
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
   "gp": 2,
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
   "gp": 33,
   "tpm": 71,
   "xtpm": 79.56,
   "fgm": 270,
   "xfgm": 266.35,
   "fga": 575
  },
  "Tyrese Proctor": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 28.52,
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
   "gp": 33,
   "tpm": 52,
   "xtpm": 53.83,
   "fgm": 169,
   "xfgm": 179.57,
   "fga": 376
  },
  "Victor Wembanyama": {
   "gp": 31,
   "tpm": 66,
   "xtpm": 69.51,
   "fgm": 350,
   "xfgm": 330.82,
   "fga": 671
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.33,
   "fgm": 6,
   "xfgm": 7.92,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 32,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 162,
   "xfgm": 152.08,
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
   "xtpm": 31.33,
   "fgm": 132,
   "xfgm": 122.48,
   "fga": 247
  },
  "Will Richard": {
   "gp": 31,
   "tpm": 25,
   "xtpm": 25.44,
   "fgm": 60,
   "xfgm": 60.87,
   "fga": 132
  },
  "Will Riley": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 18.96,
   "fgm": 62,
   "xfgm": 58.84,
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
   "xfgm": 25.92,
   "fga": 46
  },
  "Yaxel Lendeborg": {
   "gp": 34,
   "tpm": 58,
   "xtpm": 62.56,
   "fgm": 226,
   "xfgm": 230.63,
   "fga": 495
  },
  "Yves Missi": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 66.94,
   "fga": 110
  },
  "Zaccharie Risacher": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 38.47,
   "fgm": 122,
   "xfgm": 122.99,
   "fga": 252
  },
  "Zach Collins": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 12.12,
   "fgm": 32,
   "xfgm": 35.91,
   "fga": 76
  },
  "Zach Edey": {
   "gp": 29,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 102,
   "xfgm": 100.29,
   "fga": 173
  },
  "Zach LaVine": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 57.26,
   "fgm": 155,
   "xfgm": 137.76,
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
   "xtpm": 40.04,
   "fgm": 89,
   "xfgm": 77.14,
   "fga": 177
  },
  "Zion Williamson": {
   "gp": 31,
   "tpm": 15,
   "xtpm": 11.74,
   "fgm": 249,
   "xfgm": 253.32,
   "fga": 440
  },
  "Zuby Ejiofor": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 19.68,
   "fgm": 61,
   "xfgm": 63.83,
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
