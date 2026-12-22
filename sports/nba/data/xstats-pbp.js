// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-22 · Saison 2026-27 · Stand 2026-12-21
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Tue, 22 Dec 2026 11:58:12 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-21",
  "players": 501,
  "games": 434,
  "shots": 75934,
  "assetUpdated": "Tue, 22 Dec 2026 11:58:12 GMT",
  "zoneRates": {
   "C3": 0.3727,
   "AB3": 0.3539,
   "RA": 0.6562,
   "PAINT": 0.4393,
   "MID": 0.4023
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 25,
   "tpm": 28,
   "xtpm": 33.81,
   "fgm": 151,
   "xfgm": 177.29,
   "fga": 365
  },
  "AJ Green": {
   "gp": 30,
   "tpm": 57,
   "xtpm": 48.77,
   "fgm": 64,
   "xfgm": 56.04,
   "fga": 152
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
   "gp": 24,
   "tpm": 20,
   "xtpm": 27.52,
   "fgm": 85,
   "xfgm": 99.51,
   "fga": 201
  },
  "Aaron Nesmith": {
   "gp": 26,
   "tpm": 49,
   "xtpm": 51.19,
   "fgm": 110,
   "xfgm": 117.62,
   "fga": 268
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.57,
   "fgm": 135,
   "xfgm": 129.11,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 30,
   "tpm": 54,
   "xtpm": 59.67,
   "fgm": 174,
   "xfgm": 158.84,
   "fga": 360
  },
  "Aday Mara": {
   "gp": 23,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 110,
   "xfgm": 105.11,
   "fga": 179
  },
  "Adem Bona": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 26,
   "xfgm": 32.91,
   "fga": 54
  },
  "Adou Thiero": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 1.12,
   "fgm": 10,
   "xfgm": 13.15,
   "fga": 22
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.44,
   "fgm": 169,
   "xfgm": 168.1,
   "fga": 345
  },
  "Al Horford": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 28.54,
   "fgm": 40,
   "xfgm": 48.48,
   "fga": 118
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.34,
   "fgm": 57,
   "xfgm": 52.99,
   "fga": 121
  },
  "Alex Karaban": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.56,
   "fgm": 2,
   "xfgm": 4.21,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 3.6,
   "fgm": 9,
   "xfgm": 10.34,
   "fga": 21
  },
  "Alex Sarr": {
   "gp": 28,
   "tpm": 34,
   "xtpm": 34.54,
   "fgm": 112,
   "xfgm": 107.9,
   "fga": 226
  },
  "Alijah Martin": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 15.44,
   "fgm": 48,
   "xfgm": 43.65,
   "fga": 90
  },
  "Allen Graves": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 25.78,
   "fgm": 63,
   "xfgm": 68.13,
   "fga": 147
  },
  "Alperen Sengun": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 20.29,
   "fgm": 221,
   "xfgm": 209.75,
   "fga": 390
  },
  "Alpha Diallo": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 7,
   "xfgm": 9.4,
   "fga": 19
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
   "gp": 28,
   "tpm": 16,
   "xtpm": 13.99,
   "fgm": 182,
   "xfgm": 174.53,
   "fga": 316
  },
  "Andre Drummond": {
   "gp": 21,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.54,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 25,
   "tpm": 48,
   "xtpm": 46.53,
   "fgm": 115,
   "xfgm": 123.35,
   "fga": 288
  },
  "Andrew Wiggins": {
   "gp": 27,
   "tpm": 32,
   "xtpm": 36.48,
   "fgm": 76,
   "xfgm": 81.09,
   "fga": 189
  },
  "Anfernee Simons": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 57.88,
   "fgm": 95,
   "xfgm": 95.53,
   "fga": 236
  },
  "Anthony Black": {
   "gp": 24,
   "tpm": 37,
   "xtpm": 35.28,
   "fgm": 107,
   "xfgm": 115.39,
   "fga": 251
  },
  "Anthony Davis": {
   "gp": 25,
   "tpm": 15,
   "xtpm": 17.4,
   "fgm": 234,
   "xfgm": 226.56,
   "fga": 449
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.0,
   "fgm": 50,
   "xfgm": 46.42,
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
   "gp": 27,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 129,
   "xfgm": 135.52,
   "fga": 236
  },
  "Austin Reaves": {
   "gp": 23,
   "tpm": 58,
   "xtpm": 56.07,
   "fgm": 192,
   "xfgm": 180.56,
   "fga": 403
  },
  "Ayo Dosunmu": {
   "gp": 30,
   "tpm": 64,
   "xtpm": 53.91,
   "fgm": 212,
   "xfgm": 205.32,
   "fga": 418
  },
  "Baba Miller": {
   "gp": 23,
   "tpm": 5,
   "xtpm": 7.12,
   "fgm": 37,
   "xfgm": 35.11,
   "fga": 68
  },
  "Bam Adebayo": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 35.51,
   "fgm": 197,
   "xfgm": 178.02,
   "fga": 377
  },
  "Baylor Scheierman": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 33.96,
   "fgm": 65,
   "xfgm": 61.26,
   "fga": 151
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
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.59,
   "fgm": 23,
   "xfgm": 30.8,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 28,
   "tpm": 55,
   "xtpm": 44.45,
   "fgm": 85,
   "xfgm": 76.43,
   "fga": 184
  },
  "Bilal Coulibaly": {
   "gp": 28,
   "tpm": 19,
   "xtpm": 26.66,
   "fgm": 66,
   "xfgm": 70.73,
   "fga": 147
  },
  "Blake Wesley": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.52,
   "fgm": 2,
   "xfgm": 4.27,
   "fga": 10
  },
  "Bobby Portis Jr.": {
   "gp": 29,
   "tpm": 39,
   "xtpm": 42.27,
   "fgm": 79,
   "xfgm": 87.61,
   "fga": 209
  },
  "Bogdan Bogdanović": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 22.56,
   "fgm": 38,
   "xfgm": 32.76,
   "fga": 86
  },
  "Bogoljub Marković": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Bones Hyland": {
   "gp": 28,
   "tpm": 73,
   "xtpm": 60.02,
   "fgm": 122,
   "xfgm": 112.81,
   "fga": 265
  },
  "Braden Smith": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 26,
   "xfgm": 28.45,
   "fga": 64
  },
  "Branden Carlson": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 7.17,
   "fgm": 15,
   "xfgm": 18.08,
   "fga": 38
  },
  "Brandin Podziemski": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 63.02,
   "fgm": 149,
   "xfgm": 129.05,
   "fga": 310
  },
  "Brandon Ingram": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 17.77,
   "fgm": 68,
   "xfgm": 68.41,
   "fga": 163
  },
  "Brandon Miller": {
   "gp": 26,
   "tpm": 67,
   "xtpm": 85.62,
   "fgm": 173,
   "xfgm": 197.07,
   "fga": 471
  },
  "Brandon Williams": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 19.15,
   "fgm": 75,
   "xfgm": 80.64,
   "fga": 174
  },
  "Brayden Burries": {
   "gp": 31,
   "tpm": 37,
   "xtpm": 42.05,
   "fgm": 135,
   "xfgm": 138.95,
   "fga": 303
  },
  "Brice Sensabaugh": {
   "gp": 30,
   "tpm": 62,
   "xtpm": 52.96,
   "fgm": 138,
   "xfgm": 119.39,
   "fga": 289
  },
  "Bronny James": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 1.8,
   "fga": 4
  },
  "Brook Lopez": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 41.24,
   "fgm": 133,
   "xfgm": 119.37,
   "fga": 265
  },
  "Brooks Barnhizer": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.1,
   "fgm": 8,
   "xfgm": 8.98,
   "fga": 16
  },
  "Bruce Thornton": {
   "gp": 15,
   "tpm": 5,
   "xtpm": 4.27,
   "fgm": 12,
   "xfgm": 9.9,
   "fga": 24
  },
  "Bryce Hopkins": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 15,
   "xfgm": 15.64,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 11.1,
   "fgm": 35,
   "xfgm": 30.96,
   "fga": 67
  },
  "Bub Carrington": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 22.11,
   "fgm": 33,
   "xfgm": 32.78,
   "fga": 84
  },
  "Buddy Hield": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 50.71,
   "fgm": 99,
   "xfgm": 85.01,
   "fga": 202
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.15,
   "fgm": 74,
   "xfgm": 75.21,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.67,
   "fgm": 128,
   "xfgm": 124.95,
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
   "gp": 20,
   "tpm": 24,
   "xtpm": 21.46,
   "fgm": 49,
   "xfgm": 45.79,
   "fga": 108
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.32,
   "fgm": 68,
   "xfgm": 75.11,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 5.35,
   "fgm": 11,
   "xfgm": 12.25,
   "fga": 28
  },
  "Cam Spencer": {
   "gp": 31,
   "tpm": 67,
   "xtpm": 51.1,
   "fgm": 145,
   "xfgm": 119.87,
   "fga": 291
  },
  "Cam Thomas": {
   "gp": 9,
   "tpm": 11,
   "xtpm": 8.55,
   "fgm": 27,
   "xfgm": 26.53,
   "fga": 61
  },
  "Cam Whitmore": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 6,
   "xfgm": 5.14,
   "fga": 10
  },
  "Cameron Boozer": {
   "gp": 17,
   "tpm": 29,
   "xtpm": 33.38,
   "fgm": 91,
   "xfgm": 102.36,
   "fga": 220
  },
  "Cameron Carr": {
   "gp": 9,
   "tpm": 4,
   "xtpm": 6.05,
   "fgm": 9,
   "xfgm": 9.52,
   "fga": 23
  },
  "Cameron Johnson": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 48.59,
   "fgm": 104,
   "xfgm": 102.62,
   "fga": 235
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
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 2,
   "xfgm": 2.19,
   "fga": 4
  },
  "Carter Bryant": {
   "gp": 30,
   "tpm": 33,
   "xtpm": 34.47,
   "fgm": 48,
   "xfgm": 51.94,
   "fga": 125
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
   "gp": 30,
   "tpm": 79,
   "xtpm": 69.36,
   "fgm": 192,
   "xfgm": 180.23,
   "fga": 409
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
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 105,
   "xfgm": 90.34,
   "fga": 162
  },
  "Chaz Lanier": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 11.83,
   "fgm": 23,
   "xfgm": 16.73,
   "fga": 43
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
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.95,
   "fgm": 11,
   "xfgm": 12.92,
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
   "gp": 11,
   "tpm": 10,
   "xtpm": 11.79,
   "fgm": 13,
   "xfgm": 15.04,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 36.23,
   "fgm": 71,
   "xfgm": 64.11,
   "fga": 158
  },
  "Christian Braun": {
   "gp": 26,
   "tpm": 40,
   "xtpm": 39.4,
   "fgm": 123,
   "xfgm": 119.31,
   "fga": 246
  },
  "Clint Capela": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 16.63,
   "fga": 27
  },
  "Coby White": {
   "gp": 20,
   "tpm": 51,
   "xtpm": 49.98,
   "fgm": 123,
   "xfgm": 131.23,
   "fga": 294
  },
  "Cody Williams": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 2.18,
   "fgm": 1,
   "xfgm": 5.24,
   "fga": 11
  },
  "Colin Castleton": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 4.6,
   "fga": 8
  },
  "Collin Gillespie": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 54.69,
   "fgm": 92,
   "xfgm": 85.02,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 13.17,
   "fgm": 81,
   "xfgm": 91.82,
   "fga": 173
  },
  "Collin Sexton": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 34.26,
   "fgm": 102,
   "xfgm": 105.5,
   "fga": 227
  },
  "Cooper Flagg": {
   "gp": 26,
   "tpm": 39,
   "xtpm": 46.18,
   "fgm": 233,
   "xfgm": 227.16,
   "fga": 478
  },
  "Corey Kispert": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 36.18,
   "fgm": 72,
   "xfgm": 65.74,
   "fga": 153
  },
  "Cormac Ryan": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 2.53,
   "fgm": 6,
   "xfgm": 4.94,
   "fga": 11
  },
  "Craig Porter Jr.": {
   "gp": 20,
   "tpm": 3,
   "xtpm": 4.3,
   "fgm": 16,
   "xfgm": 19.09,
   "fga": 39
  },
  "DaRon Holmes II": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.77,
   "fgm": 1,
   "xfgm": 1.77,
   "fga": 5
  },
  "Daeqwon Plowden": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 12.82,
   "fgm": 17,
   "xfgm": 20.05,
   "fga": 49
  },
  "Dailyn Swain": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.89,
   "fgm": 11,
   "xfgm": 12.62,
   "fga": 27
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
   "gp": 9,
   "tpm": 6,
   "xtpm": 6.07,
   "fgm": 10,
   "xfgm": 11.55,
   "fga": 26
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.16,
   "fgm": 106,
   "xfgm": 114.22,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 27,
   "tpm": 9,
   "xtpm": 3.93,
   "fgm": 113,
   "xfgm": 96.2,
   "fga": 165
  },
  "Daniss Jenkins": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 59.32,
   "fgm": 151,
   "xfgm": 145.69,
   "fga": 340
  },
  "Danny Wolf": {
   "gp": 24,
   "tpm": 50,
   "xtpm": 38.3,
   "fgm": 72,
   "xfgm": 76.36,
   "fga": 171
  },
  "Darius Acuff Jr.": {
   "gp": 28,
   "tpm": 79,
   "xtpm": 87.14,
   "fgm": 254,
   "xfgm": 275.31,
   "fga": 635
  },
  "Darius Garland": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 60.62,
   "fgm": 191,
   "xfgm": 177.56,
   "fga": 408
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.1,
   "fgm": 146,
   "xfgm": 153.02,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.77,
   "fgm": 3,
   "xfgm": 6.08,
   "fga": 14
  },
  "Davion Mitchell": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 50.13,
   "fgm": 162,
   "xfgm": 154.05,
   "fga": 325
  },
  "Day'Ron Sharpe": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 9.35,
   "fgm": 98,
   "xfgm": 102.54,
   "fga": 177
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.71,
   "fgm": 94,
   "xfgm": 93.25,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 26,
   "tpm": 56,
   "xtpm": 49.11,
   "fgm": 132,
   "xfgm": 124.1,
   "fga": 290
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.45,
   "fgm": 77,
   "xfgm": 81.1,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.22,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 25,
   "tpm": 4,
   "xtpm": 9.74,
   "fgm": 80,
   "xfgm": 85.68,
   "fga": 192
  },
  "Dean Wade": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 15.69,
   "fgm": 27,
   "xfgm": 27.25,
   "fga": 63
  },
  "Deandre Ayton": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 41,
   "xfgm": 36.74,
   "fga": 61
  },
  "Dejounte Murray": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 17.51,
   "fgm": 75,
   "xfgm": 83.37,
   "fga": 177
  },
  "Deni Avdija": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 57.86,
   "fgm": 207,
   "xfgm": 216.05,
   "fga": 440
  },
  "Dennis Schröder": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 17.42,
   "fgm": 44,
   "xfgm": 59.55,
   "fga": 128
  },
  "Derik Queen": {
   "gp": 31,
   "tpm": 13,
   "xtpm": 13.9,
   "fgm": 125,
   "xfgm": 134.91,
   "fga": 255
  },
  "Derrick Jones Jr.": {
   "gp": 26,
   "tpm": 39,
   "xtpm": 32.14,
   "fgm": 103,
   "xfgm": 93.53,
   "fga": 191
  },
  "Derrick White": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 57.95,
   "fgm": 133,
   "xfgm": 133.25,
   "fga": 316
  },
  "Desmond Bane": {
   "gp": 27,
   "tpm": 116,
   "xtpm": 92.18,
   "fgm": 169,
   "xfgm": 155.0,
   "fga": 382
  },
  "Devin Booker": {
   "gp": 29,
   "tpm": 63,
   "xtpm": 64.85,
   "fgm": 252,
   "xfgm": 238.67,
   "fga": 556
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
   "gp": 28,
   "tpm": 51,
   "xtpm": 52.48,
   "fgm": 120,
   "xfgm": 121.74,
   "fga": 284
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.47,
   "fgm": 180,
   "xfgm": 160.36,
   "fga": 367
  },
  "Dillon Mitchell": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Domantas Sabonis": {
   "gp": 27,
   "tpm": 5,
   "xtpm": 5.33,
   "fgm": 149,
   "xfgm": 139.24,
   "fga": 249
  },
  "Dominick Barlow": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.2,
   "fgm": 44,
   "xfgm": 40.02,
   "fga": 67
  },
  "Donovan Clingan": {
   "gp": 29,
   "tpm": 22,
   "xtpm": 23.02,
   "fgm": 132,
   "xfgm": 126.24,
   "fga": 232
  },
  "Donovan Mitchell": {
   "gp": 29,
   "tpm": 76,
   "xtpm": 75.99,
   "fgm": 262,
   "xfgm": 248.73,
   "fga": 541
  },
  "Dorian Finney-Smith": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.16,
   "fgm": 3,
   "xfgm": 3.47,
   "fga": 8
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
   "gp": 21,
   "tpm": 13,
   "xtpm": 15.33,
   "fgm": 32,
   "xfgm": 37.96,
   "fga": 83
  },
  "Drew Peterson": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.88,
   "fga": 2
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
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.99,
   "fgm": 8,
   "xfgm": 12.88,
   "fga": 28
  },
  "Duncan Robinson": {
   "gp": 21,
   "tpm": 69,
   "xtpm": 62.59,
   "fgm": 98,
   "xfgm": 91.92,
   "fga": 232
  },
  "Duop Reath": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 8,
   "xfgm": 7.28,
   "fga": 16
  },
  "Dylan Cardwell": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 27,
   "xfgm": 27.94,
   "fga": 48
  },
  "Dylan Harper": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 31.58,
   "fgm": 184,
   "xfgm": 177.95,
   "fga": 357
  },
  "Dyson Daniels": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 17.08,
   "fgm": 113,
   "xfgm": 117.4,
   "fga": 232
  },
  "Ebuka Okorie": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 5.66,
   "fgm": 24,
   "xfgm": 26.49,
   "fga": 57
  },
  "Egor Dëmin": {
   "gp": 22,
   "tpm": 43,
   "xtpm": 47.58,
   "fgm": 76,
   "xfgm": 89.08,
   "fga": 209
  },
  "Elijah Harkless": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 4.66,
   "fgm": 10,
   "xfgm": 17.03,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 28,
   "tpm": 30,
   "xtpm": 33.07,
   "fgm": 51,
   "xfgm": 53.79,
   "fga": 136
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
   "gp": 19,
   "tpm": 35,
   "xtpm": 26.68,
   "fgm": 119,
   "xfgm": 107.75,
   "fga": 218
  },
  "Felix Okpara": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 2.19,
   "fga": 4
  },
  "Franz Wagner": {
   "gp": 23,
   "tpm": 25,
   "xtpm": 36.7,
   "fgm": 212,
   "xfgm": 213.77,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 24,
   "tpm": 64,
   "xtpm": 61.72,
   "fgm": 106,
   "xfgm": 100.1,
   "fga": 257
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.08,
   "fgm": 27,
   "xfgm": 33.39,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 11,
   "tpm": 10,
   "xtpm": 12.78,
   "fgm": 18,
   "xfgm": 22.8,
   "fga": 58
  },
  "Gary Payton II": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.1,
   "fgm": 58,
   "xfgm": 57.47,
   "fga": 115
  },
  "Gary Trent Jr.": {
   "gp": 14,
   "tpm": 22,
   "xtpm": 20.27,
   "fgm": 35,
   "xfgm": 36.6,
   "fga": 90
  },
  "Georges Niang": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 39.01,
   "fgm": 66,
   "xfgm": 73.76,
   "fga": 177
  },
  "Giannis Antetokounmpo": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 18.76,
   "fgm": 285,
   "xfgm": 262.15,
   "fga": 476
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.71,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 11.48,
   "fgm": 49,
   "xfgm": 54.2,
   "fga": 105
  },
  "Graham Ike": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 4.27,
   "fgm": 20,
   "xfgm": 23.5,
   "fga": 46
  },
  "Grant Nelson": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 17,
   "xfgm": 16.14,
   "fga": 27
  },
  "Grant Williams": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 24.78,
   "fgm": 39,
   "xfgm": 37.19,
   "fga": 93
  },
  "Grayson Allen": {
   "gp": 24,
   "tpm": 72,
   "xtpm": 59.3,
   "fgm": 108,
   "xfgm": 96.52,
   "fga": 237
  },
  "Gui Santos": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 23.57,
   "fgm": 68,
   "xfgm": 71.31,
   "fga": 150
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.32,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 27,
   "tpm": 22,
   "xtpm": 24.37,
   "fgm": 37,
   "xfgm": 44.95,
   "fga": 103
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
   "gp": 29,
   "tpm": 27,
   "xtpm": 32.14,
   "fgm": 61,
   "xfgm": 86.53,
   "fga": 187
  },
  "Hugo González": {
   "gp": 29,
   "tpm": 17,
   "xtpm": 22.38,
   "fgm": 44,
   "xfgm": 49.23,
   "fga": 108
  },
  "Immanuel Quickley": {
   "gp": 25,
   "tpm": 63,
   "xtpm": 66.17,
   "fgm": 143,
   "xfgm": 143.25,
   "fga": 351
  },
  "Isaac Jones": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 2,
   "xfgm": 2.34,
   "fga": 4
  },
  "Isaac Okoro": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 33.03,
   "fgm": 75,
   "xfgm": 81.61,
   "fga": 169
  },
  "Isaiah Collier": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 8.22,
   "fgm": 44,
   "xfgm": 42.9,
   "fga": 92
  },
  "Isaiah Crawford": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.66,
   "fgm": 11,
   "xfgm": 10.35,
   "fga": 23
  },
  "Isaiah Evans": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.89,
   "fgm": 2,
   "xfgm": 5.3,
   "fga": 12
  },
  "Isaiah Hartenstein": {
   "gp": 26,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 92,
   "xfgm": 92.51,
   "fga": 169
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
   "gp": 17,
   "tpm": 46,
   "xtpm": 44.54,
   "fgm": 73,
   "xfgm": 69.35,
   "fga": 176
  },
  "Isaiah Stewart": {
   "gp": 25,
   "tpm": 20,
   "xtpm": 20.31,
   "fgm": 102,
   "xfgm": 98.0,
   "fga": 191
  },
  "Ivica Zubac": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 117,
   "xfgm": 117.16,
   "fga": 204
  },
  "Ja Morant": {
   "gp": 14,
   "tpm": 24,
   "xtpm": 23.43,
   "fgm": 101,
   "xfgm": 97.16,
   "fga": 209
  },
  "Ja'Kobe Walter": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 63.4,
   "fgm": 103,
   "xfgm": 110.53,
   "fga": 264
  },
  "Ja'Kobi Gillespie": {
   "gp": 11,
   "tpm": 8,
   "xtpm": 7.45,
   "fgm": 11,
   "xfgm": 10.52,
   "fga": 26
  },
  "Jabari Smith Jr.": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 56.3,
   "fgm": 153,
   "xfgm": 147.32,
   "fga": 326
  },
  "Jabari Walker": {
   "gp": 24,
   "tpm": 11,
   "xtpm": 14.64,
   "fgm": 50,
   "xfgm": 55.77,
   "fga": 105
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
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 4.6,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.89,
   "fgm": 2,
   "xfgm": 4.73,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 29,
   "tpm": 45,
   "xtpm": 43.17,
   "fgm": 204,
   "xfgm": 181.46,
   "fga": 384
  },
  "Jae'Sean Tate": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 4,
   "xfgm": 10.02,
   "fga": 18
  },
  "Jahmai Mashack": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 7,
   "xfgm": 13.15,
   "fga": 26
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.73,
   "fgm": 130,
   "xfgm": 129.09,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 28,
   "tpm": 29,
   "xtpm": 25.02,
   "fgm": 74,
   "xfgm": 77.26,
   "fga": 157
  },
  "Jakob Poeltl": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 113,
   "xfgm": 105.08,
   "fga": 190
  },
  "Jalen Brunson": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 68.14,
   "fgm": 252,
   "xfgm": 259.69,
   "fga": 589
  },
  "Jalen Duren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 0.73,
   "fgm": 13,
   "xfgm": 13.4,
   "fga": 25
  },
  "Jalen Green": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 45.94,
   "fgm": 143,
   "xfgm": 162.42,
   "fga": 346
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.08,
   "fgm": 153,
   "xfgm": 160.13,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 8,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 8,
   "xfgm": 9.23,
   "fga": 23
  },
  "Jalen Slawson": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 10.3,
   "fgm": 41,
   "xfgm": 39.23,
   "fga": 77
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.78,
   "fgm": 116,
   "xfgm": 107.66,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 20,
   "tpm": 35,
   "xtpm": 38.15,
   "fgm": 93,
   "xfgm": 99.6,
   "fga": 226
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
   "gp": 2,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 1,
   "xfgm": 1.36,
   "fga": 3
  },
  "Jamal Cain": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 15.41,
   "fgm": 28,
   "xfgm": 27.88,
   "fga": 69
  },
  "Jamal Murray": {
   "gp": 26,
   "tpm": 79,
   "xtpm": 65.37,
   "fgm": 224,
   "xfgm": 198.02,
   "fga": 450
  },
  "Jamal Shead": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 31.32,
   "fgm": 75,
   "xfgm": 88.69,
   "fga": 198
  },
  "Jamaree Bouyea": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 19,
   "xfgm": 18.49,
   "fga": 37
  },
  "James Harden": {
   "gp": 28,
   "tpm": 80,
   "xtpm": 70.98,
   "fgm": 151,
   "xfgm": 158.29,
   "fga": 363
  },
  "James Wiseman": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 25,
   "xfgm": 26.01,
   "fga": 43
  },
  "Jamison Battle": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 46.8,
   "fgm": 89,
   "xfgm": 76.48,
   "fga": 184
  },
  "Jarace Walker": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 20.64,
   "fgm": 38,
   "xfgm": 50.9,
   "fga": 112
  },
  "Jared McCain": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 69.26,
   "fgm": 155,
   "xfgm": 152.85,
   "fga": 350
  },
  "Jaren Jackson Jr.": {
   "gp": 8,
   "tpm": 8,
   "xtpm": 7.84,
   "fgm": 42,
   "xfgm": 40.67,
   "fga": 89
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.24,
   "fgm": 16,
   "xfgm": 20.78,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 13.12,
   "fga": 20
  },
  "Jarrett Allen": {
   "gp": 27,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 131,
   "xfgm": 121.27,
   "fga": 206
  },
  "Jase Richardson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 13.62,
   "fgm": 33,
   "xfgm": 40.73,
   "fga": 91
  },
  "Javon Small": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 26.64,
   "fgm": 69,
   "xfgm": 72.05,
   "fga": 163
  },
  "Javonte Green": {
   "gp": 23,
   "tpm": 26,
   "xtpm": 29.96,
   "fgm": 51,
   "xfgm": 53.74,
   "fga": 124
  },
  "Jaxson Hayes": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 96,
   "xfgm": 81.13,
   "fga": 142
  },
  "Jay Huff": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 20.79,
   "fgm": 54,
   "xfgm": 49.25,
   "fga": 105
  },
  "Jaylen Brown": {
   "gp": 18,
   "tpm": 29,
   "xtpm": 29.23,
   "fgm": 139,
   "xfgm": 137.73,
   "fga": 289
  },
  "Jaylen Clark": {
   "gp": 15,
   "tpm": 10,
   "xtpm": 11.61,
   "fgm": 23,
   "xfgm": 24.07,
   "fga": 56
  },
  "Jaylen Wells": {
   "gp": 31,
   "tpm": 56,
   "xtpm": 52.41,
   "fgm": 109,
   "xfgm": 99.78,
   "fga": 237
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.28,
   "fgm": 16,
   "xfgm": 16.4,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.97,
   "fgm": 9,
   "xfgm": 18.53,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.49,
   "fgm": 41,
   "xfgm": 53.68,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 23.62,
   "fgm": 32,
   "xfgm": 34.93,
   "fga": 85
  },
  "Jayson Tatum": {
   "gp": 26,
   "tpm": 82,
   "xtpm": 80.92,
   "fgm": 231,
   "xfgm": 236.92,
   "fga": 533
  },
  "Jerami Grant": {
   "gp": 21,
   "tpm": 36,
   "xtpm": 30.27,
   "fgm": 75,
   "xfgm": 75.98,
   "fga": 167
  },
  "Jeremiah Fears": {
   "gp": 31,
   "tpm": 33,
   "xtpm": 42.98,
   "fgm": 170,
   "xfgm": 210.47,
   "fga": 426
  },
  "Jericho Sims": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 10,
   "xfgm": 12.41,
   "fga": 21
  },
  "Jett Howard": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.2,
   "fgm": 5,
   "xfgm": 4.7,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 24.98,
   "fgm": 33,
   "xfgm": 32.29,
   "fga": 85
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.05,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.87,
   "fgm": 38,
   "xfgm": 36.48,
   "fga": 75
  },
  "Joel Embiid": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 21.26,
   "fgm": 130,
   "xfgm": 150.28,
   "fga": 316
  },
  "John Collins": {
   "gp": 28,
   "tpm": 47,
   "xtpm": 38.69,
   "fgm": 129,
   "xfgm": 125.09,
   "fga": 260
  },
  "John Tonje": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.28,
   "fgm": 6,
   "xfgm": 8.44,
   "fga": 19
  },
  "John Ukomadu": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Johni Broome": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 4,
   "xfgm": 4.89,
   "fga": 9
  },
  "Johnny Furphy": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 1,
   "xfgm": 2.16,
   "fga": 5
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
   "gp": 29,
   "tpm": 48,
   "xtpm": 44.14,
   "fgm": 146,
   "xfgm": 162.09,
   "fga": 327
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
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.01,
   "fgm": 27,
   "xfgm": 27.32,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 39.21,
   "fgm": 70,
   "xfgm": 72.92,
   "fga": 172
  },
  "Jordan Hawkins": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 23.49,
   "fgm": 42,
   "xfgm": 39.75,
   "fga": 99
  },
  "Jordan McLaughlin": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 8.29,
   "fgm": 24,
   "xfgm": 28.22,
   "fga": 58
  },
  "Jordan Poole": {
   "gp": 25,
   "tpm": 46,
   "xtpm": 41.17,
   "fgm": 78,
   "xfgm": 83.04,
   "fga": 191
  },
  "Jordan Walsh": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 24.87,
   "fgm": 57,
   "xfgm": 54.34,
   "fga": 117
  },
  "Jose Alvarado": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 16.77,
   "fgm": 35,
   "xfgm": 31.67,
   "fga": 75
  },
  "Josh Dix": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 9.61,
   "fgm": 13,
   "xfgm": 18.08,
   "fga": 42
  },
  "Josh Giddey": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 38.64,
   "fgm": 113,
   "xfgm": 128.23,
   "fga": 270
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.17,
   "fgm": 32,
   "xfgm": 32.21,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 24,
   "tpm": 36,
   "xtpm": 39.96,
   "fgm": 71,
   "xfgm": 83.28,
   "fga": 188
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.67,
   "fgm": 13,
   "xfgm": 15.05,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 22.36,
   "fgm": 32,
   "xfgm": 43.99,
   "fga": 104
  },
  "Joshua Jefferson": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 2,
   "xfgm": 3.19,
   "fga": 7
  },
  "Jrue Holiday": {
   "gp": 24,
   "tpm": 56,
   "xtpm": 50.26,
   "fgm": 112,
   "xfgm": 115.5,
   "fga": 258
  },
  "Julian Champagnie": {
   "gp": 31,
   "tpm": 81,
   "xtpm": 78.84,
   "fgm": 109,
   "xfgm": 105.23,
   "fga": 267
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
   "gp": 11,
   "tpm": 16,
   "xtpm": 17.79,
   "fgm": 40,
   "xfgm": 36.21,
   "fga": 87
  },
  "Julius Randle": {
   "gp": 29,
   "tpm": 51,
   "xtpm": 52.22,
   "fgm": 220,
   "xfgm": 215.11,
   "fga": 455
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
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.84,
   "fgm": 15,
   "xfgm": 14.52,
   "fga": 34
  },
  "Jusuf Nurkić": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 4.96,
   "fgm": 32,
   "xfgm": 28.18,
   "fga": 56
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
   "gp": 27,
   "tpm": 49,
   "xtpm": 44.28,
   "fgm": 206,
   "xfgm": 187.86,
   "fga": 372
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.49,
   "fgm": 42,
   "xfgm": 40.06,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 22.8,
   "fgm": 52,
   "xfgm": 56.26,
   "fga": 120
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.96,
   "fgm": 12,
   "xfgm": 17.15,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 28,
   "tpm": 36,
   "xtpm": 42.92,
   "fgm": 81,
   "xfgm": 108.05,
   "fga": 248
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.35,
   "fgm": 73,
   "xfgm": 77.52,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 31,
   "tpm": 29,
   "xtpm": 33.35,
   "fgm": 140,
   "xfgm": 151.04,
   "fga": 291
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.86,
   "fgm": 75,
   "xfgm": 86.07,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 44.88,
   "fgm": 125,
   "xfgm": 119.42,
   "fga": 258
  },
  "Kenrich Williams": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 38.39,
   "fgm": 90,
   "xfgm": 91.12,
   "fga": 200
  },
  "Kentavious Caldwell-Pope": {
   "gp": 29,
   "tpm": 39,
   "xtpm": 32.49,
   "fgm": 60,
   "xfgm": 56.17,
   "fga": 139
  },
  "Keon Ellis": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 29.96,
   "fgm": 41,
   "xfgm": 48.44,
   "fga": 119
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
   "gp": 29,
   "tpm": 46,
   "xtpm": 42.05,
   "fgm": 206,
   "xfgm": 174.38,
   "fga": 401
  },
  "Kevin Huerter": {
   "gp": 27,
   "tpm": 38,
   "xtpm": 42.36,
   "fgm": 107,
   "xfgm": 102.76,
   "fga": 238
  },
  "Kevin Porter Jr.": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 7.84,
   "fgm": 29,
   "xfgm": 31.85,
   "fga": 72
  },
  "Kevon Looney": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.22,
   "fga": 9
  },
  "Keyonte George": {
   "gp": 29,
   "tpm": 67,
   "xtpm": 67.79,
   "fgm": 194,
   "xfgm": 185.87,
   "fga": 433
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
   "gp": 29,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 89,
   "xfgm": 84.09,
   "fga": 144
  },
  "Khris Middleton": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 11.83,
   "fgm": 26,
   "xfgm": 24.44,
   "fga": 61
  },
  "Kingston Flemings": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.42,
   "fgm": 84,
   "xfgm": 88.47,
   "fga": 179
  },
  "Klay Thompson": {
   "gp": 28,
   "tpm": 101,
   "xtpm": 88.81,
   "fgm": 133,
   "xfgm": 121.5,
   "fga": 317
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.89,
   "fga": 25
  },
  "Kobe Brown": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.28,
   "fgm": 13,
   "xfgm": 12.61,
   "fga": 27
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
   "gp": 27,
   "tpm": 32,
   "xtpm": 31.65,
   "fgm": 59,
   "xfgm": 64.99,
   "fga": 152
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
   "gp": 27,
   "tpm": 16,
   "xtpm": 20.4,
   "fgm": 62,
   "xfgm": 68.14,
   "fga": 141
  },
  "Kris Murray": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 21.61,
   "fgm": 50,
   "xfgm": 51.15,
   "fga": 105
  },
  "Kyle Anderson": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 11.77,
   "fga": 24
  },
  "Kyle Filipowski": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.26,
   "fgm": 35,
   "xfgm": 36.86,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 25,
   "tpm": 43,
   "xtpm": 45.31,
   "fgm": 118,
   "xfgm": 125.15,
   "fga": 264
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.66,
   "fgm": 138,
   "xfgm": 140.02,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 63.41,
   "fgm": 181,
   "xfgm": 177.03,
   "fga": 391
  },
  "LJ Cryer": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 23.08,
   "fgm": 36,
   "xfgm": 34.71,
   "fga": 90
  },
  "LaMelo Ball": {
   "gp": 23,
   "tpm": 83,
   "xtpm": 78.5,
   "fgm": 163,
   "xfgm": 164.74,
   "fga": 386
  },
  "Labaron Philon Jr.": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.81,
   "fgm": 28,
   "xfgm": 26.28,
   "fga": 62
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.49,
   "fgm": 104,
   "xfgm": 90.84,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 26,
   "tpm": 20,
   "xtpm": 18.74,
   "fgm": 43,
   "xfgm": 38.58,
   "fga": 84
  },
  "Lauri Markkanen": {
   "gp": 14,
   "tpm": 45,
   "xtpm": 44.75,
   "fgm": 75,
   "xfgm": 79.55,
   "fga": 192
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
   "gp": 23,
   "tpm": 42,
   "xtpm": 36.25,
   "fgm": 155,
   "xfgm": 147.45,
   "fga": 303
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.38,
   "fgm": 32,
   "xfgm": 35.65,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 13.23,
   "fgm": 37,
   "xfgm": 40.94,
   "fga": 81
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.41,
   "fgm": 9,
   "xfgm": 14.0,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 44.04,
   "fgm": 83,
   "xfgm": 100.56,
   "fga": 220
  },
  "Luka Dončić": {
   "gp": 24,
   "tpm": 115,
   "xtpm": 114.19,
   "fgm": 282,
   "xfgm": 254.17,
   "fga": 617
  },
  "Luka Garza": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.86,
   "fgm": 55,
   "xfgm": 53.49,
   "fga": 119
  },
  "Luke Kennard": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 32.77,
   "fgm": 62,
   "xfgm": 50.62,
   "fga": 131
  },
  "Luke Kornet": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 41.54,
   "fga": 67
  },
  "Malachi Smith": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.2,
   "fgm": 9,
   "xfgm": 9.74,
   "fga": 21
  },
  "Malevy Leons": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 5,
   "xfgm": 9.61,
   "fga": 19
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
   "gp": 24,
   "tpm": 26,
   "xtpm": 28.05,
   "fgm": 62,
   "xfgm": 66.42,
   "fga": 156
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
   "gp": 16,
   "tpm": 10,
   "xtpm": 12.89,
   "fgm": 23,
   "xfgm": 23.53,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 34.63,
   "fgm": 55,
   "xfgm": 62.37,
   "fga": 153
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.93,
   "fgm": 76,
   "xfgm": 79.67,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 27,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 68,
   "xfgm": 64.52,
   "fga": 122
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
   "gp": 29,
   "tpm": 62,
   "xtpm": 58.85,
   "fgm": 150,
   "xfgm": 153.5,
   "fga": 326
  },
  "Matisse Thybulle": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 39.35,
   "fgm": 66,
   "xfgm": 61.69,
   "fga": 150
  },
  "Max Christie": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 31.11,
   "fgm": 48,
   "xfgm": 48.78,
   "fga": 119
  },
  "Max Strus": {
   "gp": 22,
   "tpm": 44,
   "xtpm": 43.03,
   "fgm": 59,
   "xfgm": 68.36,
   "fga": 165
  },
  "Maxime Raynaud": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 29,
   "xfgm": 22.92,
   "fga": 47
  },
  "Meleek Thomas": {
   "gp": 25,
   "tpm": 53,
   "xtpm": 45.68,
   "fgm": 111,
   "xfgm": 106.23,
   "fga": 241
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.83,
   "fgm": 21,
   "xfgm": 31.87,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 8.92,
   "fgm": 16,
   "xfgm": 18.13,
   "fga": 42
  },
  "Michael Porter Jr.": {
   "gp": 28,
   "tpm": 89,
   "xtpm": 83.61,
   "fgm": 185,
   "xfgm": 176.52,
   "fga": 408
  },
  "Mikal Bridges": {
   "gp": 29,
   "tpm": 47,
   "xtpm": 51.18,
   "fgm": 134,
   "xfgm": 130.02,
   "fga": 300
  },
  "Mike Conley": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 8.92,
   "fgm": 22,
   "xfgm": 16.34,
   "fga": 39
  },
  "Mikel Brown Jr.": {
   "gp": 24,
   "tpm": 64,
   "xtpm": 56.05,
   "fgm": 122,
   "xfgm": 125.56,
   "fga": 293
  },
  "Miles Bridges": {
   "gp": 29,
   "tpm": 52,
   "xtpm": 52.44,
   "fgm": 166,
   "xfgm": 156.72,
   "fga": 336
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 34.99,
   "fgm": 48,
   "xfgm": 47.87,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 44.85,
   "fga": 70
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.64,
   "fgm": 56,
   "xfgm": 47.31,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.62,
   "fgm": 18,
   "xfgm": 20.62,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 26,
   "tpm": 5,
   "xtpm": 9.91,
   "fgm": 70,
   "xfgm": 84.88,
   "fga": 160
  },
  "Moritz Wagner": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 13.92,
   "fgm": 61,
   "xfgm": 58.13,
   "fga": 111
  },
  "Moussa Cissé": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 9.41,
   "fga": 15
  },
  "Moussa Diabaté": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 97,
   "xfgm": 94.5,
   "fga": 153
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.92,
   "fgm": 54,
   "xfgm": 58.07,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 11.87,
   "fgm": 22,
   "xfgm": 20.81,
   "fga": 48
  },
  "Naji Marshall": {
   "gp": 24,
   "tpm": 22,
   "xtpm": 27.48,
   "fgm": 93,
   "xfgm": 95.75,
   "fga": 207
  },
  "Nate Ament": {
   "gp": 26,
   "tpm": 21,
   "xtpm": 24.33,
   "fgm": 59,
   "xfgm": 67.94,
   "fga": 143
  },
  "Nate Bittle": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 3.6,
   "fgm": 5,
   "xfgm": 7.32,
   "fga": 16
  },
  "Naz Reid": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 68.05,
   "fgm": 173,
   "xfgm": 204.9,
   "fga": 449
  },
  "Neemias Queta": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 4.71,
   "fgm": 110,
   "xfgm": 102.03,
   "fga": 179
  },
  "Nic Claxton": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 64,
   "xfgm": 59.01,
   "fga": 103
  },
  "Nick Martinelli": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 12,
   "xfgm": 9.88,
   "fga": 21
  },
  "Nick Richards": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 7,
   "xfgm": 4.74,
   "fga": 9
  },
  "Nickeil Alexander-Walker": {
   "gp": 28,
   "tpm": 89,
   "xtpm": 94.06,
   "fgm": 190,
   "xfgm": 208.04,
   "fga": 474
  },
  "Nikola Jokić": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 37.91,
   "fgm": 244,
   "xfgm": 212.1,
   "fga": 461
  },
  "Nikola Jović": {
   "gp": 20,
   "tpm": 23,
   "xtpm": 18.89,
   "fgm": 38,
   "xfgm": 35.28,
   "fga": 82
  },
  "Nikola Topić": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.83,
   "fgm": 17,
   "xfgm": 17.72,
   "fga": 34
  },
  "Nikola Vučević": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 18.61,
   "fgm": 46,
   "xfgm": 50.95,
   "fga": 116
  },
  "Nique Clifford": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 9.97,
   "fgm": 35,
   "xfgm": 39.11,
   "fga": 82
  },
  "Noa Essengue": {
   "gp": 26,
   "tpm": 18,
   "xtpm": 20.77,
   "fgm": 54,
   "xfgm": 60.97,
   "fga": 124
  },
  "Noah Clowney": {
   "gp": 29,
   "tpm": 37,
   "xtpm": 39.79,
   "fgm": 76,
   "xfgm": 78.54,
   "fga": 182
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.54,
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
   "gp": 19,
   "tpm": 47,
   "xtpm": 45.08,
   "fgm": 131,
   "xfgm": 135.02,
   "fga": 295
  },
  "OG Anunoby": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 53.37,
   "fgm": 114,
   "xfgm": 130.98,
   "fga": 281
  },
  "Obi Toppin": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 41.82,
   "fgm": 111,
   "xfgm": 101.73,
   "fga": 217
  },
  "Olivier-Maxence Prosper": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 12.32,
   "fgm": 37,
   "xfgm": 42.37,
   "fga": 84
  },
  "Onyeka Okongwu": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 60.02,
   "fgm": 156,
   "xfgm": 145.17,
   "fga": 323
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.69,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 65,
   "xfgm": 64.79,
   "fga": 114
  },
  "Ousmane Dieng": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.58,
   "fgm": 48,
   "xfgm": 47.66,
   "fga": 108
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.83,
   "fgm": 105,
   "xfgm": 101.92,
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
   "gp": 14,
   "tpm": 9,
   "xtpm": 9.33,
   "fgm": 20,
   "xfgm": 21.48,
   "fga": 47
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.14,
   "fgm": 16,
   "xfgm": 10.76,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 28,
   "tpm": 52,
   "xtpm": 50.13,
   "fgm": 231,
   "xfgm": 216.55,
   "fga": 462
  },
  "Pat Spencer": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 3.7,
   "fga": 8
  },
  "Patrick Williams": {
   "gp": 22,
   "tpm": 28,
   "xtpm": 22.45,
   "fgm": 53,
   "xfgm": 55.55,
   "fga": 121
  },
  "Paul George": {
   "gp": 23,
   "tpm": 72,
   "xtpm": 63.34,
   "fgm": 157,
   "xfgm": 146.94,
   "fga": 350
  },
  "Paul Reed": {
   "gp": 22,
   "tpm": 8,
   "xtpm": 6.43,
   "fgm": 99,
   "xfgm": 95.62,
   "fga": 179
  },
  "Payton Pritchard": {
   "gp": 26,
   "tpm": 59,
   "xtpm": 59.24,
   "fgm": 129,
   "xfgm": 126.86,
   "fga": 309
  },
  "Pelle Larsson": {
   "gp": 25,
   "tpm": 30,
   "xtpm": 28.07,
   "fgm": 91,
   "xfgm": 87.16,
   "fga": 182
  },
  "Pete Nance": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 15.74,
   "fgm": 29,
   "xfgm": 27.68,
   "fga": 65
  },
  "Peyton Watson": {
   "gp": 25,
   "tpm": 29,
   "xtpm": 36.2,
   "fgm": 107,
   "xfgm": 119.46,
   "fga": 250
  },
  "Precious Achiuwa": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 8.22,
   "fgm": 97,
   "xfgm": 99.7,
   "fga": 193
  },
  "Quentin Grimes": {
   "gp": 27,
   "tpm": 52,
   "xtpm": 44.93,
   "fgm": 107,
   "xfgm": 104.38,
   "fga": 229
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.22,
   "fgm": 70,
   "xfgm": 68.67,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.44,
   "fgm": 23,
   "xfgm": 24.47,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 34.82,
   "fgm": 143,
   "xfgm": 151.58,
   "fga": 310
  },
  "Rasheer Fleming": {
   "gp": 14,
   "tpm": 3,
   "xtpm": 5.05,
   "fgm": 9,
   "xfgm": 12.27,
   "fga": 26
  },
  "RayJ Dennis": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.99,
   "fgm": 11,
   "xfgm": 14.31,
   "fga": 33
  },
  "Rayan Rupert": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 5,
   "xfgm": 5.72,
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
   "gp": 26,
   "tpm": 53,
   "xtpm": 51.96,
   "fgm": 83,
   "xfgm": 82.96,
   "fga": 205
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
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 57,
   "xfgm": 56.32,
   "fga": 91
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
   "gp": 18,
   "tpm": 13,
   "xtpm": 12.95,
   "fgm": 22,
   "xfgm": 19.74,
   "fga": 48
  },
  "Ronald Holland II": {
   "gp": 25,
   "tpm": 16,
   "xtpm": 18.69,
   "fgm": 56,
   "xfgm": 69.42,
   "fga": 141
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.32,
   "fgm": 29,
   "xfgm": 30.92,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 93,
   "xfgm": 111.23,
   "fga": 181
  },
  "Rui Hachimura": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 46.7,
   "fgm": 125,
   "xfgm": 122.73,
   "fga": 277
  },
  "Ryan Conwell": {
   "gp": 27,
   "tpm": 51,
   "xtpm": 47.88,
   "fgm": 69,
   "xfgm": 70.37,
   "fga": 176
  },
  "Ryan Dunn": {
   "gp": 29,
   "tpm": 18,
   "xtpm": 15.56,
   "fgm": 45,
   "xfgm": 45.11,
   "fga": 93
  },
  "Ryan Kalkbrenner": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 55,
   "xfgm": 48.71,
   "fga": 78
  },
  "Ryan Nembhard": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 6.37,
   "fgm": 19,
   "xfgm": 22.01,
   "fga": 50
  },
  "Ryan Rollins": {
   "gp": 29,
   "tpm": 53,
   "xtpm": 51.7,
   "fgm": 140,
   "xfgm": 151.42,
   "fga": 330
  },
  "Saddiq Bey": {
   "gp": 31,
   "tpm": 63,
   "xtpm": 65.41,
   "fgm": 148,
   "xfgm": 157.02,
   "fga": 360
  },
  "Sam Hauser": {
   "gp": 29,
   "tpm": 67,
   "xtpm": 55.29,
   "fgm": 85,
   "xfgm": 73.11,
   "fga": 188
  },
  "Sam Merrill": {
   "gp": 24,
   "tpm": 50,
   "xtpm": 44.17,
   "fgm": 71,
   "xfgm": 64.86,
   "fga": 160
  },
  "Sandro Mamukelashvili": {
   "gp": 29,
   "tpm": 32,
   "xtpm": 35.67,
   "fgm": 85,
   "xfgm": 91.9,
   "fga": 201
  },
  "Santi Aldama": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 16.43,
   "fgm": 50,
   "xfgm": 45.06,
   "fga": 99
  },
  "Scoot Henderson": {
   "gp": 29,
   "tpm": 47,
   "xtpm": 56.04,
   "fgm": 114,
   "xfgm": 132.98,
   "fga": 301
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.49,
   "fgm": 224,
   "xfgm": 209.17,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 10.3,
   "fgm": 27,
   "xfgm": 29.3,
   "fga": 65
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 9,
   "xfgm": 7.62,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 58.81,
   "fgm": 294,
   "xfgm": 287.34,
   "fga": 636
  },
  "Sidy Cissoko": {
   "gp": 29,
   "tpm": 37,
   "xtpm": 41.36,
   "fgm": 68,
   "xfgm": 76.15,
   "fga": 171
  },
  "Simone Fontecchio": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 11.83,
   "fgm": 20,
   "xfgm": 19.67,
   "fga": 46
  },
  "Sion James": {
   "gp": 27,
   "tpm": 20,
   "xtpm": 30.5,
   "fgm": 43,
   "xfgm": 55.46,
   "fga": 128
  },
  "Spencer Jones": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 8.31,
   "fgm": 16,
   "xfgm": 15.09,
   "fga": 34
  },
  "Stephen Curry": {
   "gp": 16,
   "tpm": 77,
   "xtpm": 56.46,
   "fgm": 137,
   "xfgm": 108.82,
   "fga": 263
  },
  "Stephon Castle": {
   "gp": 30,
   "tpm": 72,
   "xtpm": 66.1,
   "fgm": 190,
   "xfgm": 197.19,
   "fga": 436
  },
  "Steven Adams": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 18.61,
   "fga": 31
  },
  "Svi Mykhailiuk": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 37.8,
   "fgm": 58,
   "xfgm": 60.05,
   "fga": 150
  },
  "T.J. McConnell": {
   "gp": 15,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 53,
   "xfgm": 49.85,
   "fga": 106
  },
  "Tacko Fall": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 7.44,
   "fga": 12
  },
  "Tari Eason": {
   "gp": 29,
   "tpm": 36,
   "xtpm": 34.97,
   "fgm": 123,
   "xfgm": 122.47,
   "fga": 246
  },
  "Tarris Reed Jr.": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 18,
   "xfgm": 19.63,
   "fga": 36
  },
  "Taurean Prince": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 2,
   "xfgm": 2.53,
   "fga": 6
  },
  "Taylor Hendricks": {
   "gp": 26,
   "tpm": 23,
   "xtpm": 24.33,
   "fgm": 73,
   "xfgm": 73.37,
   "fga": 150
  },
  "Terance Mann": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 4.32,
   "fgm": 7,
   "xfgm": 9.07,
   "fga": 21
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.38,
   "fgm": 102,
   "xfgm": 101.43,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 22.09,
   "fgm": 50,
   "xfgm": 47.63,
   "fga": 105
  },
  "Tidjane Salaün": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 22.9,
   "fgm": 45,
   "xfgm": 36.9,
   "fga": 87
  },
  "Tim Hardaway Jr.": {
   "gp": 15,
   "tpm": 12,
   "xtpm": 20.29,
   "fgm": 22,
   "xfgm": 33.69,
   "fga": 83
  },
  "Tobe Awaka": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 2.41,
   "fga": 4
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
   "gp": 4,
   "tpm": 5,
   "xtpm": 3.58,
   "fgm": 17,
   "xfgm": 16.69,
   "fga": 34
  },
  "Tolu Smith": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 20,
   "xfgm": 21.88,
   "fga": 35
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
   "gp": 29,
   "tpm": 85,
   "xtpm": 77.98,
   "fgm": 136,
   "xfgm": 132.79,
   "fga": 312
  },
  "Trae Young": {
   "gp": 29,
   "tpm": 69,
   "xtpm": 68.16,
   "fgm": 142,
   "xfgm": 147.6,
   "fga": 361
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
   "gp": 26,
   "tpm": 38,
   "xtpm": 44.11,
   "fgm": 77,
   "xfgm": 81.51,
   "fga": 205
  },
  "Tre Jones": {
   "gp": 29,
   "tpm": 9,
   "xtpm": 14.23,
   "fgm": 129,
   "xfgm": 136.47,
   "fga": 255
  },
  "Tre Mann": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 5,
   "xfgm": 6.85,
   "fga": 14
  },
  "Trendon Watford": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 7.13,
   "fgm": 30,
   "xfgm": 28.55,
   "fga": 55
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.45,
   "fgm": 60,
   "xfgm": 52.12,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 30,
   "tpm": 39,
   "xtpm": 37.67,
   "fgm": 77,
   "xfgm": 74.12,
   "fga": 166
  },
  "Trey Murphy III": {
   "gp": 20,
   "tpm": 54,
   "xtpm": 50.82,
   "fgm": 110,
   "xfgm": 106.52,
   "fga": 242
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
   "gp": 26,
   "tpm": 88,
   "xtpm": 75.39,
   "fgm": 131,
   "xfgm": 113.56,
   "fga": 283
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.15,
   "fgm": 152,
   "xfgm": 138.25,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 2.83,
   "fgm": 6,
   "xfgm": 4.14,
   "fga": 10
  },
  "Tyler Herro": {
   "gp": 26,
   "tpm": 77,
   "xtpm": 68.2,
   "fgm": 188,
   "xfgm": 187.66,
   "fga": 423
  },
  "Tyler Kolek": {
   "gp": 24,
   "tpm": 14,
   "xtpm": 16.73,
   "fgm": 38,
   "xfgm": 42.8,
   "fga": 95
  },
  "Tyler Nickel": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 2,
   "xfgm": 2.07,
   "fga": 5
  },
  "Tyrese Haliburton": {
   "gp": 8,
   "tpm": 22,
   "xtpm": 18.14,
   "fgm": 56,
   "xfgm": 47.61,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 28,
   "tpm": 58,
   "xtpm": 64.98,
   "fgm": 220,
   "xfgm": 221.7,
   "fga": 476
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.79,
   "fgm": 70,
   "xfgm": 69.25,
   "fga": 158
  },
  "Tyus Jones": {
   "gp": 20,
   "tpm": 4,
   "xtpm": 6.72,
   "fgm": 13,
   "xfgm": 18.24,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 46.01,
   "fgm": 144,
   "xfgm": 153.88,
   "fga": 323
  },
  "Victor Wembanyama": {
   "gp": 28,
   "tpm": 60,
   "xtpm": 62.7,
   "fgm": 325,
   "xfgm": 303.64,
   "fga": 612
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
   "gp": 28,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 150,
   "xfgm": 140.54,
   "fga": 224
  },
  "Walter Clayton Jr.": {
   "gp": 26,
   "tpm": 34,
   "xtpm": 30.53,
   "fgm": 65,
   "xfgm": 60.67,
   "fga": 144
  },
  "Wendell Carter Jr.": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 26.25,
   "fgm": 118,
   "xfgm": 106.47,
   "fga": 214
  },
  "Will Richard": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 23.31,
   "fgm": 54,
   "xfgm": 52.82,
   "fga": 115
  },
  "Will Riley": {
   "gp": 26,
   "tpm": 14,
   "xtpm": 15.02,
   "fgm": 43,
   "xfgm": 43.37,
   "fga": 91
  },
  "Yang Hansen": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 12,
   "xfgm": 11.56,
   "fga": 25
  },
  "Yanic Konan Niederhäuser": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.79,
   "fgm": 14,
   "xfgm": 16.64,
   "fga": 30
  },
  "Yaxel Lendeborg": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 51.17,
   "fgm": 189,
   "xfgm": 190.43,
   "fga": 405
  },
  "Yves Missi": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 58.66,
   "fga": 96
  },
  "Zaccharie Risacher": {
   "gp": 27,
   "tpm": 27,
   "xtpm": 32.4,
   "fgm": 102,
   "xfgm": 102.92,
   "fga": 210
  },
  "Zach Collins": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 9.26,
   "fgm": 25,
   "xfgm": 29.77,
   "fga": 62
  },
  "Zach Edey": {
   "gp": 25,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 85,
   "xfgm": 81.95,
   "fga": 143
  },
  "Zach LaVine": {
   "gp": 21,
   "tpm": 58,
   "xtpm": 49.76,
   "fgm": 140,
   "xfgm": 120.62,
   "fga": 281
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
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 3.57,
   "fga": 7
  },
  "Ziaire Williams": {
   "gp": 26,
   "tpm": 43,
   "xtpm": 34.63,
   "fgm": 78,
   "xfgm": 65.21,
   "fga": 150
  },
  "Zion Williamson": {
   "gp": 28,
   "tpm": 14,
   "xtpm": 11.38,
   "fgm": 228,
   "xfgm": 228.97,
   "fga": 396
  },
  "Zuby Ejiofor": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 15.05,
   "fgm": 46,
   "xfgm": 48.71,
   "fga": 96
  },
  "Zyon Pullin": {
   "gp": 15,
   "tpm": 2,
   "xtpm": 2.12,
   "fgm": 27,
   "xfgm": 21.9,
   "fga": 46
  }
 }
};
