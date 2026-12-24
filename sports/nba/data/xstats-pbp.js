// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-24 · Saison 2026-27 · Stand 2026-12-22
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Wed, 23 Dec 2026 14:47:46 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-22",
  "players": 501,
  "games": 437,
  "shots": 76455,
  "assetUpdated": "Wed, 23 Dec 2026 14:47:46 GMT",
  "zoneRates": {
   "C3": 0.3724,
   "AB3": 0.3544,
   "RA": 0.6563,
   "PAINT": 0.4395,
   "MID": 0.4026
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 26,
   "tpm": 29,
   "xtpm": 35.27,
   "fgm": 160,
   "xfgm": 184.47,
   "fga": 380
  },
  "AJ Green": {
   "gp": 30,
   "tpm": 57,
   "xtpm": 48.82,
   "fgm": 64,
   "xfgm": 56.1,
   "fga": 152
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 3,
   "xfgm": 5.53,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 24,
   "tpm": 20,
   "xtpm": 27.54,
   "fgm": 85,
   "xfgm": 99.55,
   "fga": 201
  },
  "Aaron Nesmith": {
   "gp": 26,
   "tpm": 49,
   "xtpm": 51.24,
   "fgm": 110,
   "xfgm": 117.69,
   "fga": 268
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.65,
   "fgm": 135,
   "xfgm": 129.21,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 30,
   "tpm": 54,
   "xtpm": 59.73,
   "fgm": 174,
   "xfgm": 158.94,
   "fga": 360
  },
  "Aday Mara": {
   "gp": 24,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 118,
   "xfgm": 110.18,
   "fga": 188
  },
  "Adem Bona": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 1.44,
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
   "xtpm": 27.47,
   "fgm": 169,
   "xfgm": 168.18,
   "fga": 345
  },
  "Al Horford": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 28.57,
   "fgm": 40,
   "xfgm": 48.52,
   "fga": 118
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.37,
   "fgm": 57,
   "xfgm": 53.02,
   "fga": 121
  },
  "Alex Karaban": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.56,
   "fgm": 2,
   "xfgm": 4.22,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 3.6,
   "fgm": 9,
   "xfgm": 10.35,
   "fga": 21
  },
  "Alex Sarr": {
   "gp": 29,
   "tpm": 36,
   "xtpm": 35.28,
   "fgm": 117,
   "xfgm": 112.14,
   "fga": 235
  },
  "Alijah Martin": {
   "gp": 27,
   "tpm": 20,
   "xtpm": 16.18,
   "fgm": 49,
   "xfgm": 44.39,
   "fga": 92
  },
  "Allen Graves": {
   "gp": 29,
   "tpm": 24,
   "xtpm": 26.89,
   "fgm": 64,
   "xfgm": 71.65,
   "fga": 154
  },
  "Alperen Sengun": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 20.31,
   "fgm": 221,
   "xfgm": 209.83,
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
   "xtpm": 14.0,
   "fgm": 182,
   "xfgm": 174.58,
   "fga": 316
  },
  "Andre Drummond": {
   "gp": 21,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.55,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 25,
   "tpm": 48,
   "xtpm": 46.59,
   "fgm": 115,
   "xfgm": 123.44,
   "fga": 288
  },
  "Andrew Wiggins": {
   "gp": 27,
   "tpm": 32,
   "xtpm": 36.51,
   "fgm": 76,
   "xfgm": 81.14,
   "fga": 189
  },
  "Anfernee Simons": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 57.95,
   "fgm": 95,
   "xfgm": 95.62,
   "fga": 236
  },
  "Anthony Black": {
   "gp": 24,
   "tpm": 37,
   "xtpm": 35.32,
   "fgm": 107,
   "xfgm": 115.46,
   "fga": 251
  },
  "Anthony Davis": {
   "gp": 26,
   "tpm": 16,
   "xtpm": 17.77,
   "fgm": 240,
   "xfgm": 231.17,
   "fga": 457
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.02,
   "fgm": 50,
   "xfgm": 46.45,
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
   "xtpm": 2.87,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 133,
   "xfgm": 139.94,
   "fga": 243
  },
  "Austin Reaves": {
   "gp": 23,
   "tpm": 58,
   "xtpm": 56.14,
   "fgm": 192,
   "xfgm": 180.68,
   "fga": 403
  },
  "Ayo Dosunmu": {
   "gp": 30,
   "tpm": 64,
   "xtpm": 53.97,
   "fgm": 212,
   "xfgm": 205.41,
   "fga": 418
  },
  "Baba Miller": {
   "gp": 23,
   "tpm": 5,
   "xtpm": 7.12,
   "fgm": 37,
   "xfgm": 35.12,
   "fga": 68
  },
  "Bam Adebayo": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 35.54,
   "fgm": 197,
   "xfgm": 178.11,
   "fga": 377
  },
  "Baylor Scheierman": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 33.99,
   "fgm": 65,
   "xfgm": 61.31,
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
   "xfgm": 1.37,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.61,
   "fgm": 23,
   "xfgm": 30.82,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 29,
   "tpm": 56,
   "xtpm": 44.85,
   "fgm": 87,
   "xfgm": 78.39,
   "fga": 188
  },
  "Bilal Coulibaly": {
   "gp": 29,
   "tpm": 20,
   "xtpm": 27.39,
   "fgm": 68,
   "xfgm": 73.18,
   "fga": 152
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
   "xtpm": 42.31,
   "fgm": 79,
   "xfgm": 87.67,
   "fga": 209
  },
  "Bogdan Bogdanović": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 22.58,
   "fgm": 38,
   "xfgm": 32.79,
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
   "xtpm": 60.09,
   "fgm": 122,
   "xfgm": 112.89,
   "fga": 265
  },
  "Braden Smith": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 26,
   "xfgm": 28.47,
   "fga": 64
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
   "gp": 27,
   "tpm": 77,
   "xtpm": 66.3,
   "fgm": 158,
   "xfgm": 134.45,
   "fga": 324
  },
  "Brandon Ingram": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 17.79,
   "fgm": 68,
   "xfgm": 68.46,
   "fga": 163
  },
  "Brandon Miller": {
   "gp": 26,
   "tpm": 67,
   "xtpm": 85.72,
   "fgm": 173,
   "xfgm": 197.22,
   "fga": 471
  },
  "Brandon Williams": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 20.59,
   "fgm": 77,
   "xfgm": 84.3,
   "fga": 183
  },
  "Brayden Burries": {
   "gp": 31,
   "tpm": 37,
   "xtpm": 42.09,
   "fgm": 135,
   "xfgm": 139.03,
   "fga": 303
  },
  "Brice Sensabaugh": {
   "gp": 30,
   "tpm": 62,
   "xtpm": 53.02,
   "fgm": 138,
   "xfgm": 119.49,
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
   "xtpm": 41.29,
   "fgm": 133,
   "xfgm": 119.45,
   "fga": 265
  },
  "Brooks Barnhizer": {
   "gp": 19,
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
   "xfgm": 9.91,
   "fga": 24
  },
  "Bryce Hopkins": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 15,
   "xfgm": 15.65,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 11.11,
   "fgm": 35,
   "xfgm": 30.98,
   "fga": 67
  },
  "Bub Carrington": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 22.49,
   "fgm": 33,
   "xfgm": 33.16,
   "fga": 85
  },
  "Buddy Hield": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 50.77,
   "fgm": 99,
   "xfgm": 85.08,
   "fga": 202
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.18,
   "fgm": 74,
   "xfgm": 75.26,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.71,
   "fgm": 128,
   "xfgm": 125.03,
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
   "gp": 21,
   "tpm": 28,
   "xtpm": 24.32,
   "fgm": 55,
   "xfgm": 51.39,
   "fga": 122
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.34,
   "fgm": 68,
   "xfgm": 75.15,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 5.35,
   "fgm": 11,
   "xfgm": 12.26,
   "fga": 28
  },
  "Cam Spencer": {
   "gp": 31,
   "tpm": 67,
   "xtpm": 51.16,
   "fgm": 145,
   "xfgm": 119.97,
   "fga": 291
  },
  "Cam Thomas": {
   "gp": 9,
   "tpm": 11,
   "xtpm": 8.56,
   "fgm": 27,
   "xfgm": 26.55,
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
   "xtpm": 33.42,
   "fgm": 91,
   "xfgm": 102.42,
   "fga": 220
  },
  "Cameron Carr": {
   "gp": 9,
   "tpm": 4,
   "xtpm": 6.06,
   "fgm": 9,
   "xfgm": 9.53,
   "fga": 23
  },
  "Cameron Johnson": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 48.63,
   "fgm": 104,
   "xfgm": 102.68,
   "fga": 235
  },
  "Caris LeVert": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.19,
   "fgm": 10,
   "xfgm": 13.23,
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
   "xtpm": 34.49,
   "fgm": 48,
   "xfgm": 51.97,
   "fga": 125
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.58,
   "fgm": 8,
   "xfgm": 9.28,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 30,
   "tpm": 79,
   "xtpm": 69.43,
   "fgm": 192,
   "xfgm": 180.35,
   "fga": 409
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
   "gp": 27,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 110,
   "xfgm": 94.97,
   "fga": 171
  },
  "Chaz Lanier": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 11.84,
   "fgm": 23,
   "xfgm": 16.74,
   "fga": 43
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 11,
   "xfgm": 14.59,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.95,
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
   "gp": 11,
   "tpm": 10,
   "xtpm": 11.8,
   "fgm": 13,
   "xfgm": 15.05,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 36.28,
   "fgm": 71,
   "xfgm": 64.17,
   "fga": 158
  },
  "Christian Braun": {
   "gp": 26,
   "tpm": 40,
   "xtpm": 39.44,
   "fgm": 123,
   "xfgm": 119.36,
   "fga": 246
  },
  "Clint Capela": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 16.64,
   "fga": 27
  },
  "Coby White": {
   "gp": 20,
   "tpm": 51,
   "xtpm": 50.04,
   "fgm": 123,
   "xfgm": 131.32,
   "fga": 294
  },
  "Cody Williams": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 2.18,
   "fgm": 1,
   "xfgm": 5.25,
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
   "xtpm": 54.76,
   "fgm": 92,
   "xfgm": 85.1,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 23,
   "tpm": 12,
   "xtpm": 13.56,
   "fgm": 91,
   "xfgm": 102.01,
   "fga": 192
  },
  "Collin Sexton": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 34.29,
   "fgm": 102,
   "xfgm": 105.56,
   "fga": 227
  },
  "Cooper Flagg": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 48.72,
   "fgm": 242,
   "xfgm": 234.56,
   "fga": 495
  },
  "Corey Kispert": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 36.22,
   "fgm": 72,
   "xfgm": 65.79,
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
   "xtpm": 4.31,
   "fgm": 16,
   "xfgm": 19.1,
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
   "xtpm": 12.83,
   "fgm": 17,
   "xfgm": 20.06,
   "fga": 49
  },
  "Dailyn Swain": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.9,
   "fgm": 11,
   "xfgm": 12.63,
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
   "xtpm": 6.08,
   "fgm": 10,
   "xfgm": 11.55,
   "fga": 26
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.23,
   "fgm": 106,
   "xfgm": 114.31,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 28,
   "tpm": 10,
   "xtpm": 4.29,
   "fgm": 118,
   "xfgm": 98.99,
   "fga": 171
  },
  "Daniss Jenkins": {
   "gp": 29,
   "tpm": 73,
   "xtpm": 62.58,
   "fgm": 159,
   "xfgm": 152.06,
   "fga": 354
  },
  "Danny Wolf": {
   "gp": 24,
   "tpm": 50,
   "xtpm": 38.34,
   "fgm": 72,
   "xfgm": 76.4,
   "fga": 171
  },
  "Darius Acuff Jr.": {
   "gp": 28,
   "tpm": 79,
   "xtpm": 87.26,
   "fgm": 254,
   "xfgm": 275.51,
   "fga": 635
  },
  "Darius Garland": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 60.69,
   "fgm": 191,
   "xfgm": 177.69,
   "fga": 408
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.16,
   "fgm": 146,
   "xfgm": 153.14,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.77,
   "fgm": 3,
   "xfgm": 6.09,
   "fga": 14
  },
  "Davion Mitchell": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 50.19,
   "fgm": 162,
   "xfgm": 154.14,
   "fga": 325
  },
  "Day'Ron Sharpe": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 9.36,
   "fgm": 98,
   "xfgm": 102.57,
   "fga": 177
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.73,
   "fgm": 94,
   "xfgm": 93.3,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 26,
   "tpm": 56,
   "xtpm": 49.16,
   "fgm": 132,
   "xfgm": 124.19,
   "fga": 290
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.5,
   "fgm": 77,
   "xfgm": 81.16,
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
   "xtpm": 9.75,
   "fgm": 80,
   "xfgm": 85.72,
   "fga": 192
  },
  "Dean Wade": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 15.7,
   "fgm": 27,
   "xfgm": 27.27,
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
   "xtpm": 17.53,
   "fgm": 75,
   "xfgm": 83.42,
   "fga": 177
  },
  "Deni Avdija": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 57.93,
   "fgm": 207,
   "xfgm": 216.16,
   "fga": 440
  },
  "Dennis Schröder": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 17.44,
   "fgm": 44,
   "xfgm": 59.59,
   "fga": 128
  },
  "Derik Queen": {
   "gp": 31,
   "tpm": 13,
   "xtpm": 13.91,
   "fgm": 125,
   "xfgm": 134.96,
   "fga": 255
  },
  "Derrick Jones Jr.": {
   "gp": 26,
   "tpm": 39,
   "xtpm": 32.17,
   "fgm": 103,
   "xfgm": 93.57,
   "fga": 191
  },
  "Derrick White": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 58.02,
   "fgm": 133,
   "xfgm": 133.35,
   "fga": 316
  },
  "Desmond Bane": {
   "gp": 27,
   "tpm": 116,
   "xtpm": 92.28,
   "fgm": 169,
   "xfgm": 155.13,
   "fga": 382
  },
  "Devin Booker": {
   "gp": 29,
   "tpm": 63,
   "xtpm": 64.93,
   "fgm": 252,
   "xfgm": 238.85,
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
   "xtpm": 52.53,
   "fgm": 120,
   "xfgm": 121.82,
   "fga": 284
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.53,
   "fgm": 180,
   "xfgm": 160.47,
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
   "xfgm": 139.28,
   "fga": 249
  },
  "Dominick Barlow": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.2,
   "fgm": 44,
   "xfgm": 40.03,
   "fga": 67
  },
  "Donovan Clingan": {
   "gp": 29,
   "tpm": 22,
   "xtpm": 23.05,
   "fgm": 132,
   "xfgm": 126.29,
   "fga": 232
  },
  "Donovan Mitchell": {
   "gp": 29,
   "tpm": 76,
   "xtpm": 76.08,
   "fgm": 262,
   "xfgm": 248.88,
   "fga": 541
  },
  "Dorian Finney-Smith": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.16,
   "fgm": 3,
   "xfgm": 3.48,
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
   "xtpm": 15.35,
   "fgm": 32,
   "xfgm": 37.98,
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
   "xtpm": 5.0,
   "fgm": 8,
   "xfgm": 12.89,
   "fga": 28
  },
  "Duncan Robinson": {
   "gp": 22,
   "tpm": 74,
   "xtpm": 65.5,
   "fgm": 106,
   "xfgm": 96.34,
   "fga": 243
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
   "xfgm": 27.95,
   "fga": 48
  },
  "Dylan Harper": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 31.61,
   "fgm": 184,
   "xfgm": 178.03,
   "fga": 357
  },
  "Dyson Daniels": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 17.1,
   "fgm": 113,
   "xfgm": 117.45,
   "fga": 232
  },
  "Ebuka Okorie": {
   "gp": 12,
   "tpm": 3,
   "xtpm": 6.02,
   "fgm": 26,
   "xfgm": 28.58,
   "fga": 62
  },
  "Egor Dëmin": {
   "gp": 22,
   "tpm": 43,
   "xtpm": 47.63,
   "fgm": 76,
   "xfgm": 89.15,
   "fga": 209
  },
  "Elijah Harkless": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 4.66,
   "fgm": 10,
   "xfgm": 17.04,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 28,
   "tpm": 30,
   "xtpm": 33.1,
   "fgm": 51,
   "xfgm": 53.84,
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
   "xtpm": 26.71,
   "fgm": 119,
   "xfgm": 107.8,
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
   "xtpm": 36.74,
   "fgm": 212,
   "xfgm": 213.88,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 24,
   "tpm": 64,
   "xtpm": 61.79,
   "fgm": 106,
   "xfgm": 100.2,
   "fga": 257
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.09,
   "fgm": 27,
   "xfgm": 33.41,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 11,
   "tpm": 10,
   "xtpm": 12.79,
   "fgm": 18,
   "xfgm": 22.82,
   "fga": 58
  },
  "Gary Payton II": {
   "gp": 26,
   "tpm": 11,
   "xtpm": 17.55,
   "fgm": 60,
   "xfgm": 61.13,
   "fga": 123
  },
  "Gary Trent Jr.": {
   "gp": 14,
   "tpm": 22,
   "xtpm": 20.29,
   "fgm": 35,
   "xfgm": 36.63,
   "fga": 90
  },
  "Georges Niang": {
   "gp": 29,
   "tpm": 32,
   "xtpm": 41.53,
   "fgm": 71,
   "xfgm": 78.7,
   "fga": 189
  },
  "Giannis Antetokounmpo": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 18.78,
   "fgm": 285,
   "xfgm": 262.24,
   "fga": 476
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.72,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 11.49,
   "fgm": 49,
   "xfgm": 54.22,
   "fga": 105
  },
  "Graham Ike": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 4.27,
   "fgm": 22,
   "xfgm": 24.83,
   "fga": 49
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
   "xtpm": 24.8,
   "fgm": 39,
   "xfgm": 37.22,
   "fga": 93
  },
  "Grayson Allen": {
   "gp": 24,
   "tpm": 72,
   "xtpm": 59.37,
   "fgm": 108,
   "xfgm": 96.6,
   "fga": 237
  },
  "Gui Santos": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 25.73,
   "fgm": 74,
   "xfgm": 76.12,
   "fga": 161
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
   "xtpm": 24.39,
   "fgm": 37,
   "xfgm": 44.97,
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
   "xtpm": 32.17,
   "fgm": 61,
   "xfgm": 86.58,
   "fga": 187
  },
  "Hugo González": {
   "gp": 29,
   "tpm": 17,
   "xtpm": 22.39,
   "fgm": 44,
   "xfgm": 49.25,
   "fga": 108
  },
  "Immanuel Quickley": {
   "gp": 26,
   "tpm": 67,
   "xtpm": 70.14,
   "fgm": 153,
   "xfgm": 154.04,
   "fga": 377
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
   "xtpm": 33.06,
   "fgm": 75,
   "xfgm": 81.64,
   "fga": 169
  },
  "Isaiah Collier": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 8.22,
   "fgm": 44,
   "xfgm": 42.92,
   "fga": 92
  },
  "Isaiah Crawford": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.66,
   "fgm": 11,
   "xfgm": 10.36,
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
   "gp": 27,
   "tpm": 3,
   "xtpm": 2.91,
   "fgm": 100,
   "xfgm": 97.86,
   "fga": 179
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.9,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 47.07,
   "fgm": 78,
   "xfgm": 72.99,
   "fga": 185
  },
  "Isaiah Stewart": {
   "gp": 25,
   "tpm": 20,
   "xtpm": 20.33,
   "fgm": 102,
   "xfgm": 98.04,
   "fga": 191
  },
  "Ivica Zubac": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 117,
   "xfgm": 117.19,
   "fga": 204
  },
  "Ja Morant": {
   "gp": 14,
   "tpm": 24,
   "xtpm": 23.46,
   "fgm": 101,
   "xfgm": 97.22,
   "fga": 209
  },
  "Ja'Kobe Walter": {
   "gp": 29,
   "tpm": 62,
   "xtpm": 64.16,
   "fgm": 104,
   "xfgm": 113.29,
   "fga": 270
  },
  "Ja'Kobi Gillespie": {
   "gp": 11,
   "tpm": 8,
   "xtpm": 7.46,
   "fgm": 11,
   "xfgm": 10.53,
   "fga": 26
  },
  "Jabari Smith Jr.": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 56.36,
   "fgm": 153,
   "xfgm": 147.41,
   "fga": 326
  },
  "Jabari Walker": {
   "gp": 24,
   "tpm": 11,
   "xtpm": 14.66,
   "fgm": 50,
   "xfgm": 55.79,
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
   "xfgm": 4.61,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.9,
   "fgm": 2,
   "xfgm": 4.74,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 29,
   "tpm": 45,
   "xtpm": 43.2,
   "fgm": 204,
   "xfgm": 181.54,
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
   "xfgm": 13.16,
   "fga": 26
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.76,
   "fgm": 130,
   "xfgm": 129.15,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 28,
   "tpm": 29,
   "xtpm": 25.04,
   "fgm": 74,
   "xfgm": 77.3,
   "fga": 157
  },
  "Jakob Poeltl": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 113,
   "xfgm": 105.11,
   "fga": 190
  },
  "Jalen Brunson": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 68.23,
   "fgm": 252,
   "xfgm": 259.86,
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
   "xtpm": 45.99,
   "fgm": 143,
   "xfgm": 162.51,
   "fga": 346
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.12,
   "fgm": 153,
   "xfgm": 160.21,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 8,
   "tpm": 5,
   "xtpm": 3.9,
   "fgm": 8,
   "xfgm": 9.24,
   "fga": 23
  },
  "Jalen Slawson": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 10.31,
   "fgm": 41,
   "xfgm": 39.25,
   "fga": 77
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.82,
   "fgm": 116,
   "xfgm": 107.72,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 20,
   "tpm": 35,
   "xtpm": 38.19,
   "fgm": 93,
   "xfgm": 99.66,
   "fga": 226
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 15,
   "xfgm": 19.12,
   "fga": 39
  },
  "Jalen Wilson": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 1,
   "xfgm": 1.37,
   "fga": 3
  },
  "Jamal Cain": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 15.42,
   "fgm": 28,
   "xfgm": 27.89,
   "fga": 69
  },
  "Jamal Murray": {
   "gp": 26,
   "tpm": 79,
   "xtpm": 65.45,
   "fgm": 224,
   "xfgm": 198.15,
   "fga": 450
  },
  "Jamal Shead": {
   "gp": 29,
   "tpm": 26,
   "xtpm": 32.41,
   "fgm": 77,
   "xfgm": 90.91,
   "fga": 203
  },
  "Jamaree Bouyea": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 19,
   "xfgm": 18.5,
   "fga": 37
  },
  "James Harden": {
   "gp": 28,
   "tpm": 80,
   "xtpm": 71.06,
   "fgm": 151,
   "xfgm": 158.41,
   "fga": 363
  },
  "James Wiseman": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 25,
   "xfgm": 26.02,
   "fga": 43
  },
  "Jamison Battle": {
   "gp": 27,
   "tpm": 58,
   "xtpm": 49.34,
   "fgm": 93,
   "xfgm": 80.12,
   "fga": 193
  },
  "Jarace Walker": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 20.66,
   "fgm": 38,
   "xfgm": 50.93,
   "fga": 112
  },
  "Jared McCain": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 72.17,
   "fgm": 158,
   "xfgm": 157.54,
   "fga": 361
  },
  "Jaren Jackson Jr.": {
   "gp": 8,
   "tpm": 8,
   "xtpm": 7.85,
   "fgm": 42,
   "xfgm": 40.69,
   "fga": 89
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.25,
   "fgm": 16,
   "xfgm": 20.79,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 13.13,
   "fga": 20
  },
  "Jarrett Allen": {
   "gp": 27,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 131,
   "xfgm": 121.3,
   "fga": 206
  },
  "Jase Richardson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 13.63,
   "fgm": 33,
   "xfgm": 40.75,
   "fga": 91
  },
  "Javon Small": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 26.67,
   "fgm": 69,
   "xfgm": 72.1,
   "fga": 163
  },
  "Javonte Green": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 31.76,
   "fgm": 53,
   "xfgm": 55.55,
   "fga": 129
  },
  "Jaxson Hayes": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 96,
   "xfgm": 81.15,
   "fga": 142
  },
  "Jay Huff": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 20.81,
   "fgm": 54,
   "xfgm": 49.27,
   "fga": 105
  },
  "Jaylen Brown": {
   "gp": 18,
   "tpm": 29,
   "xtpm": 29.26,
   "fgm": 139,
   "xfgm": 137.8,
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
   "xtpm": 52.45,
   "fgm": 109,
   "xfgm": 99.84,
   "fga": 237
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.29,
   "fgm": 16,
   "xfgm": 16.41,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.98,
   "fgm": 9,
   "xfgm": 18.55,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.51,
   "fgm": 41,
   "xfgm": 53.71,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 23.64,
   "fgm": 32,
   "xfgm": 34.96,
   "fga": 85
  },
  "Jayson Tatum": {
   "gp": 26,
   "tpm": 82,
   "xtpm": 81.02,
   "fgm": 231,
   "xfgm": 237.08,
   "fga": 533
  },
  "Jerami Grant": {
   "gp": 21,
   "tpm": 36,
   "xtpm": 30.29,
   "fgm": 75,
   "xfgm": 76.02,
   "fga": 167
  },
  "Jeremiah Fears": {
   "gp": 31,
   "tpm": 33,
   "xtpm": 43.03,
   "fgm": 170,
   "xfgm": 210.57,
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
   "xtpm": 3.21,
   "fgm": 5,
   "xfgm": 4.71,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 25.01,
   "fgm": 33,
   "xfgm": 32.32,
   "fga": 85
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.06,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.88,
   "fgm": 38,
   "xfgm": 36.49,
   "fga": 75
  },
  "Joel Embiid": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 21.28,
   "fgm": 130,
   "xfgm": 150.37,
   "fga": 316
  },
  "John Collins": {
   "gp": 29,
   "tpm": 50,
   "xtpm": 40.89,
   "fgm": 135,
   "xfgm": 129.72,
   "fga": 270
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
   "xtpm": 44.16,
   "fgm": 146,
   "xfgm": 162.14,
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
   "xtpm": 5.02,
   "fgm": 27,
   "xfgm": 27.33,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 39.26,
   "fgm": 70,
   "xfgm": 72.97,
   "fga": 172
  },
  "Jordan Hawkins": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 23.52,
   "fgm": 42,
   "xfgm": 39.78,
   "fga": 99
  },
  "Jordan McLaughlin": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 8.3,
   "fgm": 24,
   "xfgm": 28.23,
   "fga": 58
  },
  "Jordan Poole": {
   "gp": 25,
   "tpm": 46,
   "xtpm": 41.22,
   "fgm": 78,
   "xfgm": 83.1,
   "fga": 191
  },
  "Jordan Walsh": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 24.89,
   "fgm": 57,
   "xfgm": 54.36,
   "fga": 117
  },
  "Jose Alvarado": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 16.78,
   "fgm": 35,
   "xfgm": 31.69,
   "fga": 75
  },
  "Josh Dix": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 10.35,
   "fgm": 13,
   "xfgm": 18.82,
   "fga": 44
  },
  "Josh Giddey": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 38.68,
   "fgm": 113,
   "xfgm": 128.3,
   "fga": 270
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
   "gp": 24,
   "tpm": 36,
   "xtpm": 40.0,
   "fgm": 71,
   "xfgm": 83.33,
   "fga": 188
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.69,
   "fgm": 13,
   "xfgm": 15.06,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 22.37,
   "fgm": 32,
   "xfgm": 44.01,
   "fga": 104
  },
  "Joshua Jefferson": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 1.44,
   "fgm": 2,
   "xfgm": 3.19,
   "fga": 7
  },
  "Jrue Holiday": {
   "gp": 24,
   "tpm": 56,
   "xtpm": 50.31,
   "fgm": 112,
   "xfgm": 115.57,
   "fga": 258
  },
  "Julian Champagnie": {
   "gp": 31,
   "tpm": 81,
   "xtpm": 78.92,
   "fgm": 109,
   "xfgm": 105.31,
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
   "xtpm": 17.81,
   "fgm": 40,
   "xfgm": 36.24,
   "fga": 87
  },
  "Julius Randle": {
   "gp": 29,
   "tpm": 51,
   "xtpm": 52.28,
   "fgm": 220,
   "xfgm": 215.23,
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
   "xtpm": 7.85,
   "fgm": 15,
   "xfgm": 14.53,
   "fga": 34
  },
  "Jusuf Nurkić": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 4.96,
   "fgm": 32,
   "xfgm": 28.19,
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
   "xtpm": 44.34,
   "fgm": 206,
   "xfgm": 187.96,
   "fga": 372
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.5,
   "fgm": 42,
   "xfgm": 40.07,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 22.83,
   "fgm": 52,
   "xfgm": 56.29,
   "fga": 120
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
   "gp": 28,
   "tpm": 36,
   "xtpm": 42.97,
   "fgm": 81,
   "xfgm": 108.13,
   "fga": 248
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.38,
   "fgm": 73,
   "xfgm": 77.57,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 31,
   "tpm": 29,
   "xtpm": 33.39,
   "fgm": 140,
   "xfgm": 151.11,
   "fga": 291
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.87,
   "fgm": 75,
   "xfgm": 86.1,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 44.91,
   "fgm": 125,
   "xfgm": 119.48,
   "fga": 258
  },
  "Kenrich Williams": {
   "gp": 29,
   "tpm": 46,
   "xtpm": 39.15,
   "fgm": 96,
   "xfgm": 94.26,
   "fga": 206
  },
  "Kentavious Caldwell-Pope": {
   "gp": 29,
   "tpm": 39,
   "xtpm": 32.52,
   "fgm": 60,
   "xfgm": 56.21,
   "fga": 139
  },
  "Keon Ellis": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 29.99,
   "fgm": 41,
   "xfgm": 48.47,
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
   "xtpm": 42.09,
   "fgm": 206,
   "xfgm": 174.5,
   "fga": 401
  },
  "Kevin Huerter": {
   "gp": 28,
   "tpm": 38,
   "xtpm": 43.12,
   "fgm": 111,
   "xfgm": 106.61,
   "fga": 246
  },
  "Kevin Porter Jr.": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 7.85,
   "fgm": 29,
   "xfgm": 31.87,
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
   "xtpm": 67.87,
   "fgm": 194,
   "xfgm": 186.01,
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
   "xfgm": 84.11,
   "fga": 144
  },
  "Khris Middleton": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 12.19,
   "fgm": 26,
   "xfgm": 25.22,
   "fga": 63
  },
  "Kingston Flemings": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.44,
   "fgm": 84,
   "xfgm": 88.51,
   "fga": 179
  },
  "Klay Thompson": {
   "gp": 28,
   "tpm": 101,
   "xtpm": 88.9,
   "fgm": 133,
   "xfgm": 121.61,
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
   "xtpm": 4.29,
   "fgm": 13,
   "xfgm": 12.62,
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
   "xtpm": 31.69,
   "fgm": 59,
   "xfgm": 65.04,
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
   "xtpm": 20.42,
   "fgm": 62,
   "xfgm": 68.18,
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
   "xfgm": 11.78,
   "fga": 24
  },
  "Kyle Filipowski": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.27,
   "fgm": 35,
   "xfgm": 36.88,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 25,
   "tpm": 43,
   "xtpm": 45.35,
   "fgm": 118,
   "xfgm": 125.21,
   "fga": 264
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.72,
   "fgm": 138,
   "xfgm": 140.12,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 30,
   "tpm": 72,
   "xtpm": 65.63,
   "fgm": 189,
   "xfgm": 184.47,
   "fga": 407
  },
  "LJ Cryer": {
   "gp": 18,
   "tpm": 27,
   "xtpm": 24.17,
   "fgm": 38,
   "xfgm": 36.68,
   "fga": 95
  },
  "LaMelo Ball": {
   "gp": 23,
   "tpm": 83,
   "xtpm": 78.59,
   "fgm": 163,
   "xfgm": 164.87,
   "fga": 386
  },
  "Labaron Philon Jr.": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.81,
   "fgm": 28,
   "xfgm": 26.3,
   "fga": 62
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.55,
   "fgm": 104,
   "xfgm": 90.91,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 26,
   "tpm": 20,
   "xtpm": 18.75,
   "fgm": 43,
   "xfgm": 38.6,
   "fga": 84
  },
  "Lauri Markkanen": {
   "gp": 14,
   "tpm": 45,
   "xtpm": 44.8,
   "fgm": 75,
   "xfgm": 79.61,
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
   "xtpm": 36.29,
   "fgm": 155,
   "xfgm": 147.52,
   "fga": 303
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.39,
   "fgm": 32,
   "xfgm": 35.67,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 13.24,
   "fgm": 37,
   "xfgm": 40.96,
   "fga": 81
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.42,
   "fgm": 9,
   "xfgm": 14.01,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 44.09,
   "fgm": 83,
   "xfgm": 100.62,
   "fga": 220
  },
  "Luka Dončić": {
   "gp": 24,
   "tpm": 115,
   "xtpm": 114.34,
   "fgm": 282,
   "xfgm": 254.39,
   "fga": 617
  },
  "Luka Garza": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.88,
   "fgm": 55,
   "xfgm": 53.52,
   "fga": 119
  },
  "Luke Kennard": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 32.8,
   "fgm": 62,
   "xfgm": 50.66,
   "fga": 131
  },
  "Luke Kornet": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 41.55,
   "fga": 67
  },
  "Malachi Smith": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.21,
   "fgm": 9,
   "xfgm": 9.75,
   "fga": 21
  },
  "Malevy Leons": {
   "gp": 15,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 6,
   "xfgm": 10.05,
   "fga": 20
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
   "xtpm": 28.09,
   "fgm": 62,
   "xfgm": 66.47,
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
   "xtpm": 12.9,
   "fgm": 23,
   "xfgm": 23.55,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 34.67,
   "fgm": 55,
   "xfgm": 62.42,
   "fga": 153
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.95,
   "fgm": 76,
   "xfgm": 79.7,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 27,
   "tpm": 8,
   "xtpm": 7.51,
   "fgm": 68,
   "xfgm": 64.55,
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
   "xtpm": 58.91,
   "fgm": 150,
   "xfgm": 153.58,
   "fga": 326
  },
  "Matisse Thybulle": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 39.38,
   "fgm": 66,
   "xfgm": 61.73,
   "fga": 150
  },
  "Max Christie": {
   "gp": 25,
   "tpm": 36,
   "xtpm": 35.06,
   "fgm": 56,
   "xfgm": 54.27,
   "fga": 133
  },
  "Max Strus": {
   "gp": 22,
   "tpm": 44,
   "xtpm": 43.08,
   "fgm": 59,
   "xfgm": 68.42,
   "fga": 165
  },
  "Maxime Raynaud": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 29,
   "xfgm": 22.93,
   "fga": 47
  },
  "Meleek Thomas": {
   "gp": 25,
   "tpm": 53,
   "xtpm": 45.72,
   "fgm": 111,
   "xfgm": 106.29,
   "fga": 241
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.84,
   "fgm": 21,
   "xfgm": 31.89,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 8.93,
   "fgm": 16,
   "xfgm": 18.14,
   "fga": 42
  },
  "Michael Porter Jr.": {
   "gp": 28,
   "tpm": 89,
   "xtpm": 83.7,
   "fgm": 185,
   "xfgm": 176.65,
   "fga": 408
  },
  "Mikal Bridges": {
   "gp": 29,
   "tpm": 47,
   "xtpm": 51.22,
   "fgm": 134,
   "xfgm": 130.1,
   "fga": 300
  },
  "Mike Conley": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 8.93,
   "fgm": 22,
   "xfgm": 16.35,
   "fga": 39
  },
  "Mikel Brown Jr.": {
   "gp": 24,
   "tpm": 64,
   "xtpm": 56.12,
   "fgm": 122,
   "xfgm": 125.66,
   "fga": 293
  },
  "Miles Bridges": {
   "gp": 29,
   "tpm": 52,
   "xtpm": 52.49,
   "fgm": 166,
   "xfgm": 156.8,
   "fga": 336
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
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 44.86,
   "fga": 70
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.64,
   "fgm": 56,
   "xfgm": 47.33,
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
   "gp": 27,
   "tpm": 5,
   "xtpm": 9.92,
   "fgm": 77,
   "xfgm": 89.75,
   "fga": 170
  },
  "Moritz Wagner": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 13.93,
   "fgm": 61,
   "xfgm": 58.15,
   "fga": 111
  },
  "Moussa Cissé": {
   "gp": 17,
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
   "xfgm": 94.52,
   "fga": 153
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.95,
   "fgm": 54,
   "xfgm": 58.11,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 11.88,
   "fgm": 22,
   "xfgm": 20.82,
   "fga": 48
  },
  "Naji Marshall": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 27.88,
   "fgm": 94,
   "xfgm": 96.17,
   "fga": 208
  },
  "Nate Ament": {
   "gp": 26,
   "tpm": 21,
   "xtpm": 24.35,
   "fgm": 59,
   "xfgm": 67.97,
   "fga": 143
  },
  "Nate Bittle": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 3.95,
   "fgm": 6,
   "xfgm": 8.33,
   "fga": 18
  },
  "Naz Reid": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 68.12,
   "fgm": 173,
   "xfgm": 205.02,
   "fga": 449
  },
  "Neemias Queta": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 4.72,
   "fgm": 110,
   "xfgm": 102.06,
   "fga": 179
  },
  "Nic Claxton": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 64,
   "xfgm": 59.02,
   "fga": 103
  },
  "Nick Martinelli": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 12,
   "xfgm": 9.89,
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
   "xtpm": 94.16,
   "fgm": 190,
   "xfgm": 208.18,
   "fga": 474
  },
  "Nikola Jokić": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 37.96,
   "fgm": 244,
   "xfgm": 212.22,
   "fga": 461
  },
  "Nikola Jović": {
   "gp": 20,
   "tpm": 23,
   "xtpm": 18.91,
   "fgm": 38,
   "xfgm": 35.3,
   "fga": 82
  },
  "Nikola Topić": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.54,
   "fgm": 19,
   "xfgm": 20.41,
   "fga": 40
  },
  "Nikola Vučević": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 18.63,
   "fgm": 46,
   "xfgm": 50.98,
   "fga": 116
  },
  "Nique Clifford": {
   "gp": 26,
   "tpm": 9,
   "xtpm": 10.69,
   "fgm": 40,
   "xfgm": 41.59,
   "fga": 87
  },
  "Noa Essengue": {
   "gp": 26,
   "tpm": 18,
   "xtpm": 20.79,
   "fgm": 54,
   "xfgm": 61.0,
   "fga": 124
  },
  "Noah Clowney": {
   "gp": 29,
   "tpm": 37,
   "xtpm": 39.83,
   "fgm": 76,
   "xfgm": 78.58,
   "fga": 182
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.56,
   "fgm": 69,
   "xfgm": 61.39,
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
   "xtpm": 45.14,
   "fgm": 131,
   "xfgm": 135.1,
   "fga": 295
  },
  "OG Anunoby": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 53.42,
   "fgm": 114,
   "xfgm": 131.04,
   "fga": 281
  },
  "Obi Toppin": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 41.86,
   "fgm": 111,
   "xfgm": 101.78,
   "fga": 217
  },
  "Olivier-Maxence Prosper": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 12.32,
   "fgm": 37,
   "xfgm": 42.39,
   "fga": 84
  },
  "Onyeka Okongwu": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 60.09,
   "fgm": 156,
   "xfgm": 145.26,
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
   "xfgm": 64.81,
   "fga": 114
  },
  "Ousmane Dieng": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.6,
   "fgm": 48,
   "xfgm": 47.7,
   "fga": 108
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.88,
   "fgm": 105,
   "xfgm": 101.97,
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
   "xtpm": 9.34,
   "fgm": 20,
   "xfgm": 21.49,
   "fga": 47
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
   "gp": 28,
   "tpm": 52,
   "xtpm": 50.19,
   "fgm": 231,
   "xfgm": 216.67,
   "fga": 462
  },
  "Pat Spencer": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 3.71,
   "fga": 8
  },
  "Patrick Williams": {
   "gp": 22,
   "tpm": 28,
   "xtpm": 22.47,
   "fgm": 53,
   "xfgm": 55.58,
   "fga": 121
  },
  "Paul George": {
   "gp": 23,
   "tpm": 72,
   "xtpm": 63.41,
   "fgm": 157,
   "xfgm": 147.05,
   "fga": 350
  },
  "Paul Reed": {
   "gp": 23,
   "tpm": 8,
   "xtpm": 6.81,
   "fgm": 104,
   "xfgm": 101.39,
   "fga": 190
  },
  "Payton Pritchard": {
   "gp": 26,
   "tpm": 59,
   "xtpm": 59.31,
   "fgm": 129,
   "xfgm": 126.96,
   "fga": 309
  },
  "Pelle Larsson": {
   "gp": 25,
   "tpm": 30,
   "xtpm": 28.11,
   "fgm": 91,
   "xfgm": 87.21,
   "fga": 182
  },
  "Pete Nance": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 15.76,
   "fgm": 29,
   "xfgm": 27.69,
   "fga": 65
  },
  "Peyton Watson": {
   "gp": 25,
   "tpm": 29,
   "xtpm": 36.23,
   "fgm": 107,
   "xfgm": 119.52,
   "fga": 250
  },
  "Precious Achiuwa": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 8.22,
   "fgm": 97,
   "xfgm": 99.74,
   "fga": 193
  },
  "Quentin Grimes": {
   "gp": 27,
   "tpm": 52,
   "xtpm": 44.98,
   "fgm": 107,
   "xfgm": 104.44,
   "fga": 229
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.24,
   "fgm": 70,
   "xfgm": 68.71,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.45,
   "fgm": 23,
   "xfgm": 24.49,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 20,
   "tpm": 28,
   "xtpm": 35.92,
   "fgm": 147,
   "xfgm": 159.3,
   "fga": 326
  },
  "Rasheer Fleming": {
   "gp": 14,
   "tpm": 3,
   "xtpm": 5.05,
   "fgm": 9,
   "xfgm": 12.28,
   "fga": 26
  },
  "RayJ Dennis": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 5.0,
   "fgm": 11,
   "xfgm": 14.32,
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
   "xtpm": 52.01,
   "fgm": 83,
   "xfgm": 83.03,
   "fga": 205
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
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 57,
   "xfgm": 56.33,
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
   "xtpm": 12.96,
   "fgm": 22,
   "xfgm": 19.75,
   "fga": 48
  },
  "Ronald Holland II": {
   "gp": 26,
   "tpm": 17,
   "xtpm": 19.8,
   "fgm": 58,
   "xfgm": 71.64,
   "fga": 146
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.35,
   "fgm": 29,
   "xfgm": 30.95,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 93,
   "xfgm": 111.26,
   "fga": 181
  },
  "Rui Hachimura": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 46.75,
   "fgm": 125,
   "xfgm": 122.81,
   "fga": 277
  },
  "Ryan Conwell": {
   "gp": 27,
   "tpm": 51,
   "xtpm": 47.92,
   "fgm": 69,
   "xfgm": 70.43,
   "fga": 176
  },
  "Ryan Dunn": {
   "gp": 29,
   "tpm": 18,
   "xtpm": 15.56,
   "fgm": 45,
   "xfgm": 45.13,
   "fga": 93
  },
  "Ryan Kalkbrenner": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 55,
   "xfgm": 48.72,
   "fga": 78
  },
  "Ryan Nembhard": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 6.38,
   "fgm": 19,
   "xfgm": 22.03,
   "fga": 50
  },
  "Ryan Rollins": {
   "gp": 29,
   "tpm": 53,
   "xtpm": 51.75,
   "fgm": 140,
   "xfgm": 151.5,
   "fga": 330
  },
  "Saddiq Bey": {
   "gp": 31,
   "tpm": 63,
   "xtpm": 65.47,
   "fgm": 148,
   "xfgm": 157.12,
   "fga": 360
  },
  "Sam Hauser": {
   "gp": 29,
   "tpm": 67,
   "xtpm": 55.35,
   "fgm": 85,
   "xfgm": 73.17,
   "fga": 188
  },
  "Sam Merrill": {
   "gp": 24,
   "tpm": 50,
   "xtpm": 44.22,
   "fgm": 71,
   "xfgm": 64.91,
   "fga": 160
  },
  "Sandro Mamukelashvili": {
   "gp": 29,
   "tpm": 32,
   "xtpm": 35.71,
   "fgm": 85,
   "xfgm": 91.95,
   "fga": 201
  },
  "Santi Aldama": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 17.88,
   "fgm": 52,
   "xfgm": 47.62,
   "fga": 105
  },
  "Scoot Henderson": {
   "gp": 29,
   "tpm": 47,
   "xtpm": 56.09,
   "fgm": 114,
   "xfgm": 133.06,
   "fga": 301
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.51,
   "fgm": 224,
   "xfgm": 209.27,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 10.31,
   "fgm": 27,
   "xfgm": 29.31,
   "fga": 65
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 9,
   "xfgm": 7.63,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 28,
   "tpm": 60,
   "xtpm": 59.95,
   "fgm": 304,
   "xfgm": 300.32,
   "fga": 663
  },
  "Sidy Cissoko": {
   "gp": 29,
   "tpm": 37,
   "xtpm": 41.39,
   "fgm": 68,
   "xfgm": 76.19,
   "fga": 171
  },
  "Simone Fontecchio": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 11.84,
   "fgm": 20,
   "xfgm": 19.68,
   "fga": 46
  },
  "Sion James": {
   "gp": 27,
   "tpm": 20,
   "xtpm": 30.52,
   "fgm": 43,
   "xfgm": 55.49,
   "fga": 128
  },
  "Spencer Jones": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 8.31,
   "fgm": 16,
   "xfgm": 15.1,
   "fga": 34
  },
  "Stephen Curry": {
   "gp": 16,
   "tpm": 77,
   "xtpm": 56.53,
   "fgm": 137,
   "xfgm": 108.91,
   "fga": 263
  },
  "Stephon Castle": {
   "gp": 30,
   "tpm": 72,
   "xtpm": 66.17,
   "fgm": 190,
   "xfgm": 197.31,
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
   "xtpm": 37.84,
   "fgm": 58,
   "xfgm": 60.1,
   "fga": 150
  },
  "T.J. McConnell": {
   "gp": 15,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 53,
   "xfgm": 49.88,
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
   "xtpm": 34.99,
   "fgm": 123,
   "xfgm": 122.51,
   "fga": 246
  },
  "Tarris Reed Jr.": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 18,
   "xfgm": 19.64,
   "fga": 36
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
   "gp": 26,
   "tpm": 23,
   "xtpm": 24.35,
   "fgm": 73,
   "xfgm": 73.4,
   "fga": 150
  },
  "Terance Mann": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 4.33,
   "fgm": 7,
   "xfgm": 9.07,
   "fga": 21
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.41,
   "fgm": 102,
   "xfgm": 101.48,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 22.12,
   "fgm": 50,
   "xfgm": 47.66,
   "fga": 105
  },
  "Tidjane Salaün": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 22.92,
   "fgm": 45,
   "xfgm": 36.93,
   "fga": 87
  },
  "Tim Hardaway Jr.": {
   "gp": 15,
   "tpm": 12,
   "xtpm": 20.31,
   "fgm": 22,
   "xfgm": 33.72,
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
   "xfgm": 21.89,
   "fga": 35
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.6,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 29,
   "tpm": 85,
   "xtpm": 78.05,
   "fgm": 136,
   "xfgm": 132.88,
   "fga": 312
  },
  "Trae Young": {
   "gp": 30,
   "tpm": 70,
   "xtpm": 70.02,
   "fgm": 146,
   "xfgm": 151.47,
   "fga": 370
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.62,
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
   "gp": 27,
   "tpm": 39,
   "xtpm": 44.87,
   "fgm": 78,
   "xfgm": 83.13,
   "fga": 209
  },
  "Tre Jones": {
   "gp": 29,
   "tpm": 9,
   "xtpm": 14.25,
   "fgm": 129,
   "xfgm": 136.52,
   "fga": 255
  },
  "Tre Mann": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 5,
   "xfgm": 6.86,
   "fga": 14
  },
  "Trendon Watford": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 7.14,
   "fgm": 30,
   "xfgm": 28.56,
   "fga": 55
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.47,
   "fgm": 60,
   "xfgm": 52.14,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 30,
   "tpm": 39,
   "xtpm": 37.7,
   "fgm": 77,
   "xfgm": 74.15,
   "fga": 166
  },
  "Trey Murphy III": {
   "gp": 20,
   "tpm": 54,
   "xtpm": 50.88,
   "fgm": 110,
   "xfgm": 106.59,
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
   "xtpm": 75.47,
   "fgm": 131,
   "xfgm": 113.65,
   "fga": 283
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.21,
   "fgm": 152,
   "xfgm": 138.36,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 2.84,
   "fgm": 6,
   "xfgm": 4.15,
   "fga": 10
  },
  "Tyler Herro": {
   "gp": 26,
   "tpm": 77,
   "xtpm": 68.28,
   "fgm": 188,
   "xfgm": 187.78,
   "fga": 423
  },
  "Tyler Kolek": {
   "gp": 24,
   "tpm": 14,
   "xtpm": 16.75,
   "fgm": 38,
   "xfgm": 42.83,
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
   "xtpm": 18.16,
   "fgm": 56,
   "xfgm": 47.64,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 28,
   "tpm": 58,
   "xtpm": 65.05,
   "fgm": 220,
   "xfgm": 221.83,
   "fga": 476
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.82,
   "fgm": 70,
   "xfgm": 69.29,
   "fga": 158
  },
  "Tyus Jones": {
   "gp": 20,
   "tpm": 4,
   "xtpm": 6.73,
   "fgm": 13,
   "xfgm": 18.26,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 46.06,
   "fgm": 144,
   "xfgm": 153.96,
   "fga": 323
  },
  "Victor Wembanyama": {
   "gp": 28,
   "tpm": 60,
   "xtpm": 62.78,
   "fgm": 325,
   "xfgm": 303.79,
   "fga": 612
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
   "gp": 28,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 150,
   "xfgm": 140.57,
   "fga": 224
  },
  "Walter Clayton Jr.": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 31.99,
   "fgm": 66,
   "xfgm": 62.57,
   "fga": 149
  },
  "Wendell Carter Jr.": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 26.27,
   "fgm": 118,
   "xfgm": 106.51,
   "fga": 214
  },
  "Will Richard": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 24.39,
   "fgm": 59,
   "xfgm": 56.98,
   "fga": 124
  },
  "Will Riley": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 15.76,
   "fgm": 49,
   "xfgm": 47.37,
   "fga": 99
  },
  "Yang Hansen": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 3.9,
   "fgm": 12,
   "xfgm": 11.57,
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
   "gp": 29,
   "tpm": 50,
   "xtpm": 52.3,
   "fgm": 195,
   "xfgm": 198.85,
   "fga": 424
  },
  "Yves Missi": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 58.67,
   "fga": 96
  },
  "Zaccharie Risacher": {
   "gp": 28,
   "tpm": 29,
   "xtpm": 34.2,
   "fgm": 110,
   "xfgm": 109.14,
   "fga": 224
  },
  "Zach Collins": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 9.27,
   "fgm": 25,
   "xfgm": 29.79,
   "fga": 62
  },
  "Zach Edey": {
   "gp": 25,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 85,
   "xfgm": 81.97,
   "fga": 143
  },
  "Zach LaVine": {
   "gp": 21,
   "tpm": 58,
   "xtpm": 49.82,
   "fgm": 140,
   "xfgm": 120.71,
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
   "xtpm": 34.67,
   "fgm": 78,
   "xfgm": 65.26,
   "fga": 150
  },
  "Zion Williamson": {
   "gp": 28,
   "tpm": 14,
   "xtpm": 11.4,
   "fgm": 228,
   "xfgm": 229.03,
   "fga": 396
  },
  "Zuby Ejiofor": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 15.07,
   "fgm": 46,
   "xfgm": 48.73,
   "fga": 96
  },
  "Zyon Pullin": {
   "gp": 15,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 27,
   "xfgm": 21.91,
   "fga": 46
  }
 }
};
