// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-24 · Saison 2026-27 · Stand 2026-12-23
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Thu, 24 Dec 2026 17:36:42 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-23",
  "players": 504,
  "games": 452,
  "shots": 79012,
  "assetUpdated": "Thu, 24 Dec 2026 17:36:42 GMT",
  "zoneRates": {
   "C3": 0.3731,
   "AB3": 0.3546,
   "RA": 0.6569,
   "PAINT": 0.439,
   "MID": 0.4019
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 27,
   "tpm": 30,
   "xtpm": 36.71,
   "fgm": 166,
   "xfgm": 191.52,
   "fga": 394
  },
  "AJ Green": {
   "gp": 31,
   "tpm": 60,
   "xtpm": 52.4,
   "fgm": 67,
   "xfgm": 59.68,
   "fga": 162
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
   "gp": 25,
   "tpm": 22,
   "xtpm": 30.05,
   "fgm": 90,
   "xfgm": 104.71,
   "fga": 212
  },
  "Aaron Nesmith": {
   "gp": 27,
   "tpm": 52,
   "xtpm": 52.36,
   "fgm": 117,
   "xfgm": 121.66,
   "fga": 276
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.69,
   "fgm": 135,
   "xfgm": 129.23,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 31,
   "tpm": 56,
   "xtpm": 61.55,
   "fgm": 183,
   "xfgm": 165.08,
   "fga": 373
  },
  "Aday Mara": {
   "gp": 25,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 129,
   "xfgm": 118.52,
   "fga": 203
  },
  "Adem Bona": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 1.44,
   "fgm": 30,
   "xfgm": 36.66,
   "fga": 60
  },
  "Adou Thiero": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 1.47,
   "fgm": 11,
   "xfgm": 15.71,
   "fga": 27
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.49,
   "fgm": 169,
   "xfgm": 168.18,
   "fga": 345
  },
  "Al Horford": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 30.03,
   "fgm": 40,
   "xfgm": 49.97,
   "fga": 122
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.39,
   "fgm": 57,
   "xfgm": 53.05,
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
   "gp": 15,
   "tpm": 2,
   "xtpm": 3.6,
   "fgm": 9,
   "xfgm": 10.35,
   "fga": 21
  },
  "Alex Sarr": {
   "gp": 30,
   "tpm": 39,
   "xtpm": 36.73,
   "fgm": 120,
   "xfgm": 115.8,
   "fga": 243
  },
  "Alijah Martin": {
   "gp": 28,
   "tpm": 22,
   "xtpm": 17.28,
   "fgm": 53,
   "xfgm": 47.48,
   "fga": 99
  },
  "Allen Graves": {
   "gp": 30,
   "tpm": 24,
   "xtpm": 27.97,
   "fgm": 64,
   "xfgm": 73.84,
   "fga": 159
  },
  "Alperen Sengun": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 21.39,
   "fgm": 231,
   "xfgm": 221.04,
   "fga": 410
  },
  "Alpha Diallo": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.94,
   "fgm": 8,
   "xfgm": 10.47,
   "fga": 22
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
   "gp": 29,
   "tpm": 18,
   "xtpm": 15.45,
   "fgm": 190,
   "xfgm": 180.65,
   "fga": 328
  },
  "Andre Drummond": {
   "gp": 22,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.58,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 26,
   "tpm": 48,
   "xtpm": 46.62,
   "fgm": 117,
   "xfgm": 127.01,
   "fga": 296
  },
  "Andrew Wiggins": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 37.62,
   "fgm": 77,
   "xfgm": 82.24,
   "fga": 192
  },
  "Anfernee Simons": {
   "gp": 30,
   "tpm": 62,
   "xtpm": 59.05,
   "fgm": 99,
   "xfgm": 98.21,
   "fga": 242
  },
  "Anthony Black": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 37.47,
   "fgm": 112,
   "xfgm": 120.82,
   "fga": 263
  },
  "Anthony Davis": {
   "gp": 26,
   "tpm": 16,
   "xtpm": 17.79,
   "fgm": 240,
   "xfgm": 231.15,
   "fga": 457
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.03,
   "fgm": 50,
   "xfgm": 46.46,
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
   "gp": 29,
   "tpm": 1,
   "xtpm": 2.52,
   "fgm": 136,
   "xfgm": 144.09,
   "fga": 250
  },
  "Austin Reaves": {
   "gp": 24,
   "tpm": 59,
   "xtpm": 57.24,
   "fgm": 199,
   "xfgm": 189.19,
   "fga": 420
  },
  "Ayo Dosunmu": {
   "gp": 31,
   "tpm": 64,
   "xtpm": 55.43,
   "fgm": 219,
   "xfgm": 213.23,
   "fga": 433
  },
  "Baba Miller": {
   "gp": 24,
   "tpm": 6,
   "xtpm": 8.21,
   "fgm": 40,
   "xfgm": 38.85,
   "fga": 76
  },
  "Bam Adebayo": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 35.92,
   "fgm": 199,
   "xfgm": 181.6,
   "fga": 385
  },
  "Baylor Scheierman": {
   "gp": 29,
   "tpm": 41,
   "xtpm": 35.46,
   "fgm": 67,
   "xfgm": 62.76,
   "fga": 155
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
   "xfgm": 30.83,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 30,
   "tpm": 58,
   "xtpm": 47.72,
   "fgm": 91,
   "xfgm": 82.31,
   "fga": 198
  },
  "Bilal Coulibaly": {
   "gp": 30,
   "tpm": 23,
   "xtpm": 29.19,
   "fgm": 74,
   "xfgm": 76.75,
   "fga": 160
  },
  "Blake Wesley": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.87,
   "fgm": 3,
   "xfgm": 6.6,
   "fga": 14
  },
  "Bobby Portis Jr.": {
   "gp": 30,
   "tpm": 39,
   "xtpm": 43.43,
   "fgm": 80,
   "xfgm": 89.86,
   "fga": 214
  },
  "Bogdan Bogdanović": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 22.95,
   "fgm": 39,
   "xfgm": 33.81,
   "fga": 88
  },
  "Bogoljub Marković": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.66,
   "fga": 1
  },
  "Bones Hyland": {
   "gp": 29,
   "tpm": 77,
   "xtpm": 64.03,
   "fgm": 127,
   "xfgm": 118.59,
   "fga": 279
  },
  "Braden Smith": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 7.52,
   "fgm": 26,
   "xfgm": 28.46,
   "fga": 64
  },
  "Branden Carlson": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 7.18,
   "fgm": 15,
   "xfgm": 18.1,
   "fga": 38
  },
  "Brandin Podziemski": {
   "gp": 28,
   "tpm": 82,
   "xtpm": 69.91,
   "fgm": 167,
   "xfgm": 141.97,
   "fga": 342
  },
  "Brandon Ingram": {
   "gp": 13,
   "tpm": 17,
   "xtpm": 18.87,
   "fgm": 71,
   "xfgm": 73.76,
   "fga": 176
  },
  "Brandon Miller": {
   "gp": 27,
   "tpm": 71,
   "xtpm": 88.26,
   "fgm": 186,
   "xfgm": 206.6,
   "fga": 492
  },
  "Brandon Williams": {
   "gp": 23,
   "tpm": 17,
   "xtpm": 22.4,
   "fgm": 82,
   "xfgm": 88.9,
   "fga": 193
  },
  "Brayden Burries": {
   "gp": 32,
   "tpm": 38,
   "xtpm": 44.25,
   "fgm": 140,
   "xfgm": 147.24,
   "fga": 321
  },
  "Brice Sensabaugh": {
   "gp": 31,
   "tpm": 64,
   "xtpm": 54.51,
   "fgm": 141,
   "xfgm": 121.59,
   "fga": 294
  },
  "Bronny James": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 1.81,
   "fga": 4
  },
  "Brook Lopez": {
   "gp": 29,
   "tpm": 54,
   "xtpm": 43.84,
   "fgm": 139,
   "xfgm": 122.64,
   "fga": 273
  },
  "Brooks Barnhizer": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.1,
   "fgm": 8,
   "xfgm": 8.99,
   "fga": 16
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
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.15,
   "fgm": 15,
   "xfgm": 15.66,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 11.87,
   "fgm": 39,
   "xfgm": 35.03,
   "fga": 75
  },
  "Bub Carrington": {
   "gp": 25,
   "tpm": 28,
   "xtpm": 22.51,
   "fgm": 33,
   "xfgm": 33.58,
   "fga": 86
  },
  "Buddy Hield": {
   "gp": 28,
   "tpm": 72,
   "xtpm": 54.72,
   "fgm": 107,
   "xfgm": 90.14,
   "fga": 215
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.2,
   "fgm": 74,
   "xfgm": 75.26,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.73,
   "fgm": 128,
   "xfgm": 125.02,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 3.55,
   "fgm": 2,
   "xfgm": 4.42,
   "fga": 12
  },
  "Caleb Martin": {
   "gp": 22,
   "tpm": 32,
   "xtpm": 26.48,
   "fgm": 64,
   "xfgm": 58.08,
   "fga": 137
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.36,
   "fgm": 68,
   "xfgm": 75.18,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 12,
   "tpm": 7,
   "xtpm": 5.73,
   "fgm": 11,
   "xfgm": 12.63,
   "fga": 29
  },
  "Cam Spencer": {
   "gp": 32,
   "tpm": 71,
   "xtpm": 54.03,
   "fgm": 152,
   "xfgm": 124.76,
   "fga": 303
  },
  "Cam Thomas": {
   "gp": 10,
   "tpm": 13,
   "xtpm": 10.34,
   "fgm": 32,
   "xfgm": 30.73,
   "fga": 70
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
   "gp": 18,
   "tpm": 29,
   "xtpm": 33.8,
   "fgm": 93,
   "xfgm": 105.21,
   "fga": 225
  },
  "Cameron Carr": {
   "gp": 10,
   "tpm": 7,
   "xtpm": 8.92,
   "fgm": 13,
   "xfgm": 13.89,
   "fga": 34
  },
  "Cameron Johnson": {
   "gp": 25,
   "tpm": 49,
   "xtpm": 49.38,
   "fgm": 109,
   "xfgm": 105.63,
   "fga": 241
  },
  "Caris LeVert": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.19,
   "fgm": 10,
   "xfgm": 13.24,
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
   "gp": 31,
   "tpm": 34,
   "xtpm": 35.23,
   "fgm": 51,
   "xfgm": 54.03,
   "fga": 129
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
   "gp": 31,
   "tpm": 84,
   "xtpm": 72.34,
   "fgm": 199,
   "xfgm": 184.55,
   "fga": 420
  },
  "Chaney Johnson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 9.7,
   "fgm": 22,
   "xfgm": 27.56,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 115,
   "xfgm": 98.72,
   "fga": 178
  },
  "Chaz Lanier": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 12.91,
   "fgm": 23,
   "xfgm": 17.81,
   "fga": 46
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.15,
   "fgm": 11,
   "xfgm": 14.6,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.96,
   "fgm": 11,
   "xfgm": 12.94,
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
   "xtpm": 11.81,
   "fgm": 13,
   "xfgm": 15.06,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 28,
   "tpm": 41,
   "xtpm": 37.01,
   "fgm": 72,
   "xfgm": 65.73,
   "fga": 162
  },
  "Christian Braun": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 40.55,
   "fgm": 127,
   "xfgm": 122.63,
   "fga": 253
  },
  "Clint Capela": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 16.65,
   "fga": 27
  },
  "Coby White": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 51.49,
   "fgm": 124,
   "xfgm": 134.08,
   "fga": 300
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
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 7.23,
   "fga": 12
  },
  "Collin Gillespie": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 54.79,
   "fgm": 92,
   "xfgm": 85.12,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 24,
   "tpm": 13,
   "xtpm": 13.92,
   "fgm": 97,
   "xfgm": 107.44,
   "fga": 201
  },
  "Collin Sexton": {
   "gp": 29,
   "tpm": 28,
   "xtpm": 35.4,
   "fgm": 106,
   "xfgm": 109.3,
   "fga": 235
  },
  "Cooper Flagg": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 50.87,
   "fgm": 251,
   "xfgm": 242.75,
   "fga": 513
  },
  "Corey Kispert": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 38.73,
   "fgm": 77,
   "xfgm": 68.96,
   "fga": 161
  },
  "Cormac Ryan": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 2.54,
   "fgm": 6,
   "xfgm": 4.95,
   "fga": 11
  },
  "Craig Porter Jr.": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 5.04,
   "fgm": 19,
   "xfgm": 20.49,
   "fga": 42
  },
  "DaRon Holmes II": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 2.48,
   "fgm": 2,
   "xfgm": 3.8,
   "fga": 9
  },
  "Daeqwon Plowden": {
   "gp": 20,
   "tpm": 11,
   "xtpm": 13.19,
   "fgm": 18,
   "xfgm": 20.43,
   "fga": 50
  },
  "Dailyn Swain": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.9,
   "fgm": 12,
   "xfgm": 14.38,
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
   "gp": 9,
   "tpm": 6,
   "xtpm": 6.08,
   "fgm": 10,
   "xfgm": 11.56,
   "fga": 26
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.27,
   "fgm": 106,
   "xfgm": 114.34,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 29,
   "tpm": 10,
   "xtpm": 4.65,
   "fgm": 124,
   "xfgm": 104.43,
   "fga": 180
  },
  "Daniss Jenkins": {
   "gp": 30,
   "tpm": 75,
   "xtpm": 64.78,
   "fgm": 162,
   "xfgm": 154.88,
   "fga": 361
  },
  "Danny Wolf": {
   "gp": 25,
   "tpm": 51,
   "xtpm": 39.79,
   "fgm": 75,
   "xfgm": 78.97,
   "fga": 177
  },
  "Darius Acuff Jr.": {
   "gp": 29,
   "tpm": 85,
   "xtpm": 91.92,
   "fgm": 264,
   "xfgm": 285.32,
   "fga": 659
  },
  "Darius Garland": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 61.08,
   "fgm": 192,
   "xfgm": 178.46,
   "fga": 410
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.19,
   "fgm": 146,
   "xfgm": 153.11,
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
   "gp": 29,
   "tpm": 57,
   "xtpm": 51.66,
   "fgm": 166,
   "xfgm": 159.58,
   "fga": 335
  },
  "Day'Ron Sharpe": {
   "gp": 29,
   "tpm": 9,
   "xtpm": 9.37,
   "fgm": 100,
   "xfgm": 105.67,
   "fga": 182
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.75,
   "fgm": 94,
   "xfgm": 93.31,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 27,
   "tpm": 57,
   "xtpm": 50.63,
   "fgm": 134,
   "xfgm": 126.72,
   "fga": 296
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.53,
   "fgm": 77,
   "xfgm": 81.18,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.23,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 26,
   "tpm": 4,
   "xtpm": 9.76,
   "fgm": 80,
   "xfgm": 87.2,
   "fga": 195
  },
  "Dean Wade": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 17.49,
   "fgm": 29,
   "xfgm": 29.06,
   "fga": 68
  },
  "Deandre Ayton": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 43,
   "xfgm": 38.3,
   "fga": 64
  },
  "Dejounte Murray": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 18.62,
   "fgm": 76,
   "xfgm": 85.34,
   "fga": 182
  },
  "Deni Avdija": {
   "gp": 28,
   "tpm": 57,
   "xtpm": 60.45,
   "fgm": 216,
   "xfgm": 226.62,
   "fga": 461
  },
  "Dennis Schröder": {
   "gp": 18,
   "tpm": 15,
   "xtpm": 19.22,
   "fgm": 50,
   "xfgm": 64.41,
   "fga": 139
  },
  "Derik Queen": {
   "gp": 32,
   "tpm": 14,
   "xtpm": 14.28,
   "fgm": 128,
   "xfgm": 137.98,
   "fga": 261
  },
  "Derrick Jones Jr.": {
   "gp": 27,
   "tpm": 40,
   "xtpm": 32.55,
   "fgm": 107,
   "xfgm": 96.4,
   "fga": 196
  },
  "Derrick White": {
   "gp": 28,
   "tpm": 57,
   "xtpm": 60.54,
   "fgm": 137,
   "xfgm": 140.0,
   "fga": 331
  },
  "Desmond Bane": {
   "gp": 28,
   "tpm": 120,
   "xtpm": 96.24,
   "fgm": 177,
   "xfgm": 161.89,
   "fga": 399
  },
  "Devin Booker": {
   "gp": 30,
   "tpm": 65,
   "xtpm": 66.38,
   "fgm": 259,
   "xfgm": 247.18,
   "fga": 576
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
   "gp": 29,
   "tpm": 52,
   "xtpm": 53.3,
   "fgm": 122,
   "xfgm": 124.1,
   "fga": 289
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.56,
   "fgm": 180,
   "xfgm": 160.42,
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
   "gp": 28,
   "tpm": 5,
   "xtpm": 5.34,
   "fgm": 155,
   "xfgm": 145.24,
   "fga": 258
  },
  "Dominick Barlow": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.2,
   "fgm": 46,
   "xfgm": 41.81,
   "fga": 70
  },
  "Donovan Clingan": {
   "gp": 30,
   "tpm": 23,
   "xtpm": 24.49,
   "fgm": 136,
   "xfgm": 129.55,
   "fga": 239
  },
  "Donovan Mitchell": {
   "gp": 30,
   "tpm": 78,
   "xtpm": 78.25,
   "fgm": 271,
   "xfgm": 255.39,
   "fga": 556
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
   "gp": 22,
   "tpm": 13,
   "xtpm": 16.09,
   "fgm": 34,
   "xfgm": 40.92,
   "fga": 89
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
   "gp": 14,
   "tpm": 4,
   "xtpm": 5.36,
   "fgm": 8,
   "xfgm": 13.25,
   "fga": 29
  },
  "Duncan Robinson": {
   "gp": 23,
   "tpm": 76,
   "xtpm": 67.69,
   "fgm": 109,
   "xfgm": 99.18,
   "fga": 250
  },
  "Duop Reath": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.27,
   "fgm": 8,
   "xfgm": 9.09,
   "fga": 20
  },
  "Dylan Cardwell": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 27,
   "xfgm": 27.96,
   "fga": 48
  },
  "Dylan Harper": {
   "gp": 25,
   "tpm": 27,
   "xtpm": 33.05,
   "fgm": 191,
   "xfgm": 184.52,
   "fga": 370
  },
  "Dyson Daniels": {
   "gp": 29,
   "tpm": 9,
   "xtpm": 17.47,
   "fgm": 114,
   "xfgm": 118.92,
   "fga": 235
  },
  "Ebuka Okorie": {
   "gp": 13,
   "tpm": 3,
   "xtpm": 7.45,
   "fgm": 30,
   "xfgm": 33.72,
   "fga": 72
  },
  "Egor Dëmin": {
   "gp": 23,
   "tpm": 46,
   "xtpm": 52.37,
   "fgm": 80,
   "xfgm": 94.77,
   "fga": 224
  },
  "Elijah Harkless": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.02,
   "fgm": 11,
   "xfgm": 18.06,
   "fga": 37
  },
  "Emanuel Sharp": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 33.13,
   "fgm": 53,
   "xfgm": 54.73,
   "fga": 138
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
   "gp": 20,
   "tpm": 35,
   "xtpm": 27.45,
   "fgm": 122,
   "xfgm": 112.51,
   "fga": 227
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
   "xtpm": 36.76,
   "fgm": 212,
   "xfgm": 213.87,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 25,
   "tpm": 64,
   "xtpm": 62.18,
   "fgm": 107,
   "xfgm": 100.96,
   "fga": 259
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.1,
   "fgm": 27,
   "xfgm": 33.42,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 12,
   "tpm": 10,
   "xtpm": 12.8,
   "fgm": 18,
   "xfgm": 22.82,
   "fga": 58
  },
  "Gary Payton II": {
   "gp": 27,
   "tpm": 11,
   "xtpm": 17.92,
   "fgm": 62,
   "xfgm": 63.92,
   "fga": 128
  },
  "Gary Trent Jr.": {
   "gp": 14,
   "tpm": 22,
   "xtpm": 20.3,
   "fgm": 35,
   "xfgm": 36.64,
   "fga": 90
  },
  "Georges Niang": {
   "gp": 30,
   "tpm": 33,
   "xtpm": 42.98,
   "fgm": 72,
   "xfgm": 80.58,
   "fga": 194
  },
  "Giannis Antetokounmpo": {
   "gp": 28,
   "tpm": 16,
   "xtpm": 20.21,
   "fgm": 297,
   "xfgm": 272.73,
   "fga": 494
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.77,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 22,
   "tpm": 16,
   "xtpm": 12.56,
   "fgm": 50,
   "xfgm": 56.63,
   "fga": 110
  },
  "Graham Ike": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 4.27,
   "fgm": 22,
   "xfgm": 24.84,
   "fga": 49
  },
  "Grant Nelson": {
   "gp": 14,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 18,
   "xfgm": 17.47,
   "fga": 29
  },
  "Grant Williams": {
   "gp": 16,
   "tpm": 27,
   "xtpm": 26.26,
   "fgm": 46,
   "xfgm": 41.41,
   "fga": 103
  },
  "Grayson Allen": {
   "gp": 25,
   "tpm": 72,
   "xtpm": 59.76,
   "fgm": 108,
   "xfgm": 98.52,
   "fga": 241
  },
  "Gui Santos": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 26.48,
   "fgm": 75,
   "xfgm": 77.54,
   "fga": 164
  },
  "Hannes Steinbach": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 16.43,
   "fga": 27
  },
  "Harrison Barnes": {
   "gp": 28,
   "tpm": 22,
   "xtpm": 24.41,
   "fgm": 37,
   "xfgm": 45.66,
   "fga": 104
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
   "gp": 30,
   "tpm": 28,
   "xtpm": 32.92,
   "fgm": 63,
   "xfgm": 88.0,
   "fga": 190
  },
  "Hugo González": {
   "gp": 30,
   "tpm": 17,
   "xtpm": 22.77,
   "fgm": 44,
   "xfgm": 49.64,
   "fga": 109
  },
  "Immanuel Quickley": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 71.96,
   "fgm": 156,
   "xfgm": 156.45,
   "fga": 383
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
   "gp": 30,
   "tpm": 32,
   "xtpm": 34.5,
   "fgm": 80,
   "xfgm": 84.66,
   "fga": 176
  },
  "Isaiah Collier": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 8.23,
   "fgm": 44,
   "xfgm": 42.91,
   "fga": 92
  },
  "Isaiah Crawford": {
   "gp": 19,
   "tpm": 5,
   "xtpm": 4.67,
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
   "gp": 28,
   "tpm": 4,
   "xtpm": 3.64,
   "fgm": 106,
   "xfgm": 102.77,
   "fga": 188
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.95,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 19,
   "tpm": 52,
   "xtpm": 49.94,
   "fgm": 85,
   "xfgm": 79.53,
   "fga": 199
  },
  "Isaiah Stewart": {
   "gp": 26,
   "tpm": 21,
   "xtpm": 21.05,
   "fgm": 106,
   "xfgm": 102.08,
   "fga": 198
  },
  "Ivica Zubac": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 123,
   "xfgm": 121.4,
   "fga": 212
  },
  "Ja Morant": {
   "gp": 14,
   "tpm": 24,
   "xtpm": 23.48,
   "fgm": 101,
   "xfgm": 97.22,
   "fga": 209
  },
  "Ja'Kobe Walter": {
   "gp": 30,
   "tpm": 63,
   "xtpm": 66.01,
   "fgm": 105,
   "xfgm": 115.13,
   "fga": 275
  },
  "Ja'Kobi Gillespie": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 7.82,
   "fgm": 11,
   "xfgm": 10.89,
   "fga": 27
  },
  "Jabari Smith Jr.": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 56.4,
   "fgm": 153,
   "xfgm": 147.45,
   "fga": 326
  },
  "Jabari Walker": {
   "gp": 25,
   "tpm": 13,
   "xtpm": 15.38,
   "fgm": 53,
   "xfgm": 57.2,
   "fga": 108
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
   "gp": 9,
   "tpm": 4,
   "xtpm": 5.34,
   "fgm": 4,
   "xfgm": 6.62,
   "fga": 18
  },
  "Jaden McDaniels": {
   "gp": 30,
   "tpm": 45,
   "xtpm": 45.36,
   "fgm": 208,
   "xfgm": 188.04,
   "fga": 398
  },
  "Jae'Sean Tate": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 5,
   "xfgm": 10.68,
   "fga": 19
  },
  "Jahmai Mashack": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 7,
   "xfgm": 13.17,
   "fga": 26
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.8,
   "fgm": 130,
   "xfgm": 129.2,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 26.15,
   "fgm": 75,
   "xfgm": 79.31,
   "fga": 162
  },
  "Jakob Poeltl": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 113,
   "xfgm": 105.13,
   "fga": 190
  },
  "Jalen Brunson": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 70.4,
   "fgm": 261,
   "xfgm": 268.35,
   "fga": 609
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
   "gp": 29,
   "tpm": 41,
   "xtpm": 48.89,
   "fgm": 151,
   "xfgm": 172.31,
   "fga": 367
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.13,
   "fgm": 153,
   "xfgm": 160.23,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 4.61,
   "fgm": 11,
   "xfgm": 12.47,
   "fga": 31
  },
  "Jalen Slawson": {
   "gp": 27,
   "tpm": 13,
   "xtpm": 10.32,
   "fgm": 41,
   "xfgm": 39.27,
   "fga": 77
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.86,
   "fgm": 116,
   "xfgm": 107.79,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 41.09,
   "fgm": 97,
   "xfgm": 103.86,
   "fga": 236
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
   "gp": 3,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 1,
   "xfgm": 1.81,
   "fga": 4
  },
  "Jamal Cain": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 15.43,
   "fgm": 28,
   "xfgm": 28.34,
   "fga": 70
  },
  "Jamal Murray": {
   "gp": 27,
   "tpm": 87,
   "xtpm": 69.74,
   "fgm": 236,
   "xfgm": 204.77,
   "fga": 466
  },
  "Jamal Shead": {
   "gp": 30,
   "tpm": 27,
   "xtpm": 34.23,
   "fgm": 81,
   "xfgm": 95.57,
   "fga": 214
  },
  "Jamaree Bouyea": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 3.21,
   "fgm": 24,
   "xfgm": 24.21,
   "fga": 48
  },
  "James Harden": {
   "gp": 29,
   "tpm": 85,
   "xtpm": 73.96,
   "fgm": 159,
   "xfgm": 164.78,
   "fga": 378
  },
  "James Wiseman": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 27,
   "xfgm": 27.34,
   "fga": 45
  },
  "Jamison Battle": {
   "gp": 27,
   "tpm": 58,
   "xtpm": 49.38,
   "fgm": 93,
   "xfgm": 80.17,
   "fga": 193
  },
  "Jarace Walker": {
   "gp": 23,
   "tpm": 16,
   "xtpm": 21.05,
   "fgm": 39,
   "xfgm": 51.33,
   "fga": 113
  },
  "Jared McCain": {
   "gp": 30,
   "tpm": 74,
   "xtpm": 75.77,
   "fgm": 167,
   "xfgm": 164.39,
   "fga": 377
  },
  "Jaren Jackson Jr.": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 8.58,
   "fgm": 44,
   "xfgm": 44.04,
   "fga": 95
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.26,
   "fgm": 16,
   "xfgm": 20.8,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 13.79,
   "fga": 21
  },
  "Jarrett Allen": {
   "gp": 28,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 139,
   "xfgm": 126.62,
   "fga": 215
  },
  "Jase Richardson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 13.64,
   "fgm": 33,
   "xfgm": 40.76,
   "fga": 91
  },
  "Javon Small": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 27.4,
   "fgm": 69,
   "xfgm": 72.82,
   "fga": 165
  },
  "Javonte Green": {
   "gp": 25,
   "tpm": 28,
   "xtpm": 33.2,
   "fgm": 53,
   "xfgm": 57.44,
   "fga": 134
  },
  "Jaxson Hayes": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 99,
   "xfgm": 85.12,
   "fga": 148
  },
  "Jay Huff": {
   "gp": 24,
   "tpm": 19,
   "xtpm": 21.18,
   "fgm": 55,
   "xfgm": 50.32,
   "fga": 107
  },
  "Jaylen Brown": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 31.41,
   "fgm": 145,
   "xfgm": 145.35,
   "fga": 306
  },
  "Jaylen Clark": {
   "gp": 16,
   "tpm": 10,
   "xtpm": 12.33,
   "fgm": 23,
   "xfgm": 25.23,
   "fga": 59
  },
  "Jaylen Wells": {
   "gp": 32,
   "tpm": 57,
   "xtpm": 53.2,
   "fgm": 114,
   "xfgm": 103.4,
   "fga": 244
  },
  "Jaylin Sellers": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 11.07,
   "fgm": 20,
   "xfgm": 19.9,
   "fga": 47
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 14.0,
   "fgm": 9,
   "xfgm": 18.56,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.54,
   "fgm": 41,
   "xfgm": 53.74,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 25.12,
   "fgm": 32,
   "xfgm": 37.09,
   "fga": 90
  },
  "Jayson Tatum": {
   "gp": 27,
   "tpm": 84,
   "xtpm": 84.64,
   "fgm": 240,
   "xfgm": 249.82,
   "fga": 560
  },
  "Jerami Grant": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 32.13,
   "fgm": 81,
   "xfgm": 78.52,
   "fga": 173
  },
  "Jeremiah Fears": {
   "gp": 32,
   "tpm": 35,
   "xtpm": 44.14,
   "fgm": 179,
   "xfgm": 217.32,
   "fga": 439
  },
  "Jericho Sims": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 11,
   "xfgm": 13.08,
   "fga": 22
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
   "gp": 23,
   "tpm": 26,
   "xtpm": 25.38,
   "fgm": 33,
   "xfgm": 32.69,
   "fga": 86
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.09,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 12.9,
   "fgm": 43,
   "xfgm": 39.36,
   "fga": 80
  },
  "Joel Embiid": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 21.29,
   "fgm": 130,
   "xfgm": 150.33,
   "fga": 316
  },
  "John Collins": {
   "gp": 30,
   "tpm": 52,
   "xtpm": 42.34,
   "fgm": 139,
   "xfgm": 133.39,
   "fga": 278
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
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 3.22,
   "fga": 7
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
   "gp": 30,
   "tpm": 50,
   "xtpm": 45.64,
   "fgm": 155,
   "xfgm": 169.33,
   "fga": 341
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 6,
   "xfgm": 8.54,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.02,
   "fgm": 27,
   "xfgm": 27.34,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 41.77,
   "fgm": 72,
   "xfgm": 75.48,
   "fga": 179
  },
  "Jordan Hawkins": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 24.24,
   "fgm": 44,
   "xfgm": 42.04,
   "fga": 104
  },
  "Jordan McLaughlin": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 8.3,
   "fgm": 24,
   "xfgm": 28.25,
   "fga": 58
  },
  "Jordan Poole": {
   "gp": 26,
   "tpm": 47,
   "xtpm": 42.31,
   "fgm": 80,
   "xfgm": 84.6,
   "fga": 195
  },
  "Jordan Walsh": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 25.98,
   "fgm": 60,
   "xfgm": 56.79,
   "fga": 122
  },
  "Jose Alvarado": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 18.59,
   "fgm": 37,
   "xfgm": 33.49,
   "fga": 80
  },
  "Josh Dix": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 11.09,
   "fgm": 13,
   "xfgm": 19.56,
   "fga": 46
  },
  "Josh Giddey": {
   "gp": 28,
   "tpm": 32,
   "xtpm": 39.79,
   "fgm": 115,
   "xfgm": 131.8,
   "fga": 278
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.2,
   "fgm": 32,
   "xfgm": 32.24,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 25,
   "tpm": 37,
   "xtpm": 41.82,
   "fgm": 76,
   "xfgm": 87.28,
   "fga": 198
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.69,
   "fgm": 13,
   "xfgm": 15.07,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 30,
   "tpm": 17,
   "xtpm": 23.12,
   "fgm": 33,
   "xfgm": 44.75,
   "fga": 106
  },
  "Joshua Jefferson": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 3,
   "xfgm": 3.92,
   "fga": 9
  },
  "Jrue Holiday": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 53.91,
   "fgm": 118,
   "xfgm": 122.87,
   "fga": 275
  },
  "Julian Champagnie": {
   "gp": 32,
   "tpm": 83,
   "xtpm": 80.77,
   "fgm": 113,
   "xfgm": 108.48,
   "fga": 274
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
   "gp": 12,
   "tpm": 19,
   "xtpm": 19.6,
   "fgm": 46,
   "xfgm": 41.23,
   "fga": 99
  },
  "Julius Randle": {
   "gp": 30,
   "tpm": 51,
   "xtpm": 54.46,
   "fgm": 227,
   "xfgm": 221.96,
   "fga": 471
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 12,
   "xfgm": 10.82,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 8.57,
   "fgm": 17,
   "xfgm": 15.9,
   "fga": 37
  },
  "Jusuf Nurkić": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 5.32,
   "fgm": 34,
   "xfgm": 29.65,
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
   "xfgm": 3.11,
   "fga": 7
  },
  "Karl-Anthony Towns": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 45.8,
   "fgm": 214,
   "xfgm": 194.95,
   "fga": 385
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.52,
   "fgm": 42,
   "xfgm": 40.11,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 22.84,
   "fgm": 52,
   "xfgm": 56.32,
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
   "xtpm": 43.0,
   "fgm": 81,
   "xfgm": 108.14,
   "fga": 248
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.4,
   "fgm": 73,
   "xfgm": 77.56,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 32,
   "tpm": 30,
   "xtpm": 34.82,
   "fgm": 148,
   "xfgm": 157.87,
   "fga": 304
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.89,
   "fgm": 75,
   "xfgm": 86.14,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 28,
   "tpm": 45,
   "xtpm": 46.75,
   "fgm": 127,
   "xfgm": 123.96,
   "fga": 268
  },
  "Kenrich Williams": {
   "gp": 30,
   "tpm": 48,
   "xtpm": 40.95,
   "fgm": 100,
   "xfgm": 98.05,
   "fga": 215
  },
  "Kentavious Caldwell-Pope": {
   "gp": 30,
   "tpm": 40,
   "xtpm": 33.26,
   "fgm": 62,
   "xfgm": 58.18,
   "fga": 144
  },
  "Keon Ellis": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 30.01,
   "fgm": 41,
   "xfgm": 48.49,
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
   "gp": 30,
   "tpm": 49,
   "xtpm": 44.27,
   "fgm": 214,
   "xfgm": 181.24,
   "fga": 417
  },
  "Kevin Huerter": {
   "gp": 29,
   "tpm": 40,
   "xtpm": 45.27,
   "fgm": 115,
   "xfgm": 111.12,
   "fga": 257
  },
  "Kevin Porter Jr.": {
   "gp": 10,
   "tpm": 8,
   "xtpm": 8.23,
   "fgm": 33,
   "xfgm": 35.7,
   "fga": 79
  },
  "Kevon Looney": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.88,
   "fga": 10
  },
  "Keyonte George": {
   "gp": 30,
   "tpm": 68,
   "xtpm": 71.85,
   "fgm": 199,
   "xfgm": 192.78,
   "fga": 449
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
   "gp": 30,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 90,
   "xfgm": 85.26,
   "fga": 146
  },
  "Khris Middleton": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 12.56,
   "fgm": 26,
   "xfgm": 26.01,
   "fga": 65
  },
  "Kingston Flemings": {
   "gp": 25,
   "tpm": 15,
   "xtpm": 17.8,
   "fgm": 89,
   "xfgm": 92.39,
   "fga": 186
  },
  "Klay Thompson": {
   "gp": 29,
   "tpm": 104,
   "xtpm": 92.51,
   "fgm": 138,
   "xfgm": 126.85,
   "fga": 331
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.9,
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
   "gp": 28,
   "tpm": 36,
   "xtpm": 33.87,
   "fgm": 65,
   "xfgm": 70.69,
   "fga": 164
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
   "gp": 28,
   "tpm": 19,
   "xtpm": 22.28,
   "fgm": 66,
   "xfgm": 70.71,
   "fga": 147
  },
  "Kris Murray": {
   "gp": 28,
   "tpm": 16,
   "xtpm": 22.71,
   "fgm": 52,
   "xfgm": 52.27,
   "fga": 108
  },
  "Kyle Anderson": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 13.09,
   "fga": 27
  },
  "Kyle Filipowski": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.28,
   "fgm": 35,
   "xfgm": 36.89,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 47.16,
   "fgm": 128,
   "xfgm": 135.34,
   "fga": 283
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.76,
   "fgm": 138,
   "xfgm": 140.12,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 67.8,
   "fgm": 200,
   "xfgm": 192.41,
   "fga": 425
  },
  "LJ Cryer": {
   "gp": 18,
   "tpm": 27,
   "xtpm": 24.19,
   "fgm": 38,
   "xfgm": 36.69,
   "fga": 95
  },
  "LaMelo Ball": {
   "gp": 24,
   "tpm": 84,
   "xtpm": 80.42,
   "fgm": 168,
   "xfgm": 169.53,
   "fga": 397
  },
  "Labaron Philon Jr.": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 7.82,
   "fgm": 28,
   "xfgm": 27.78,
   "fga": 65
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.59,
   "fgm": 104,
   "xfgm": 90.95,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 27,
   "tpm": 20,
   "xtpm": 18.77,
   "fgm": 44,
   "xfgm": 39.73,
   "fga": 86
  },
  "Lauri Markkanen": {
   "gp": 15,
   "tpm": 52,
   "xtpm": 49.14,
   "fgm": 84,
   "xfgm": 85.45,
   "fga": 207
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
   "xtpm": 36.32,
   "fgm": 155,
   "xfgm": 147.56,
   "fga": 303
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.41,
   "fgm": 32,
   "xfgm": 35.69,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 14.31,
   "fgm": 41,
   "xfgm": 44.68,
   "fga": 88
  },
  "Liam McNeeley": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 6.42,
   "fgm": 9,
   "xfgm": 14.02,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 27,
   "tpm": 46,
   "xtpm": 46.25,
   "fgm": 90,
   "xfgm": 105.36,
   "fga": 231
  },
  "Luka Dončić": {
   "gp": 25,
   "tpm": 119,
   "xtpm": 117.24,
   "fgm": 289,
   "xfgm": 260.88,
   "fga": 632
  },
  "Luka Garza": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.9,
   "fgm": 55,
   "xfgm": 53.54,
   "fga": 119
  },
  "Luke Kennard": {
   "gp": 24,
   "tpm": 35,
   "xtpm": 33.89,
   "fgm": 62,
   "xfgm": 51.73,
   "fga": 134
  },
  "Luke Kornet": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 37,
   "xfgm": 42.61,
   "fga": 69
  },
  "Malachi Smith": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 4.63,
   "fgm": 10,
   "xfgm": 11.82,
   "fga": 26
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
   "gp": 25,
   "tpm": 27,
   "xtpm": 29.17,
   "fgm": 64,
   "xfgm": 68.64,
   "fga": 161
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
   "xtpm": 12.91,
   "fgm": 23,
   "xfgm": 23.55,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 24,
   "tpm": 32,
   "xtpm": 36.47,
   "fgm": 60,
   "xfgm": 64.86,
   "fga": 159
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.97,
   "fgm": 76,
   "xfgm": 79.75,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 28,
   "tpm": 8,
   "xtpm": 8.23,
   "fgm": 69,
   "xfgm": 66.81,
   "fga": 127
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
   "gp": 30,
   "tpm": 64,
   "xtpm": 60.76,
   "fgm": 154,
   "xfgm": 158.76,
   "fga": 337
  },
  "Matisse Thybulle": {
   "gp": 29,
   "tpm": 39,
   "xtpm": 39.79,
   "fgm": 66,
   "xfgm": 62.14,
   "fga": 151
  },
  "Max Christie": {
   "gp": 26,
   "tpm": 39,
   "xtpm": 36.86,
   "fgm": 59,
   "xfgm": 56.51,
   "fga": 139
  },
  "Max Strus": {
   "gp": 23,
   "tpm": 48,
   "xtpm": 46.69,
   "fgm": 66,
   "xfgm": 74.66,
   "fga": 179
  },
  "Maxime Raynaud": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 30,
   "xfgm": 24.02,
   "fga": 49
  },
  "Meleek Thomas": {
   "gp": 26,
   "tpm": 54,
   "xtpm": 47.53,
   "fgm": 113,
   "xfgm": 109.6,
   "fga": 249
  },
  "Micah Peavy": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 11.85,
   "fgm": 21,
   "xfgm": 31.9,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 10.75,
   "fgm": 18,
   "xfgm": 20.61,
   "fga": 48
  },
  "Michael Porter Jr.": {
   "gp": 29,
   "tpm": 90,
   "xtpm": 85.53,
   "fgm": 190,
   "xfgm": 183.44,
   "fga": 422
  },
  "Mikal Bridges": {
   "gp": 30,
   "tpm": 54,
   "xtpm": 56.23,
   "fgm": 144,
   "xfgm": 137.01,
   "fga": 318
  },
  "Mike Conley": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 8.94,
   "fgm": 22,
   "xfgm": 16.36,
   "fga": 39
  },
  "Mikel Brown Jr.": {
   "gp": 25,
   "tpm": 66,
   "xtpm": 59.7,
   "fgm": 126,
   "xfgm": 133.09,
   "fga": 310
  },
  "Miles Bridges": {
   "gp": 30,
   "tpm": 52,
   "xtpm": 53.26,
   "fgm": 168,
   "xfgm": 161.09,
   "fga": 344
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 35.05,
   "fgm": 48,
   "xfgm": 47.94,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 45.55,
   "fga": 71
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.65,
   "fgm": 56,
   "xfgm": 47.36,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.64,
   "fgm": 18,
   "xfgm": 20.65,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 28,
   "tpm": 5,
   "xtpm": 9.93,
   "fgm": 82,
   "xfgm": 93.28,
   "fga": 176
  },
  "Moritz Wagner": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 15.0,
   "fgm": 62,
   "xfgm": 59.91,
   "fga": 115
  },
  "Moussa Cissé": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 9.42,
   "fga": 15
  },
  "Moussa Diabaté": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 97,
   "xfgm": 94.59,
   "fga": 153
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.97,
   "fgm": 54,
   "xfgm": 58.13,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 21,
   "tpm": 11,
   "xtpm": 12.24,
   "fgm": 24,
   "xfgm": 22.28,
   "fga": 51
  },
  "Naji Marshall": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 27.9,
   "fgm": 94,
   "xfgm": 96.19,
   "fga": 208
  },
  "Nate Ament": {
   "gp": 26,
   "tpm": 21,
   "xtpm": 24.37,
   "fgm": 59,
   "xfgm": 68.01,
   "fga": 143
  },
  "Nate Bittle": {
   "gp": 7,
   "tpm": 7,
   "xtpm": 6.44,
   "fgm": 13,
   "xfgm": 12.13,
   "fga": 27
  },
  "Naz Reid": {
   "gp": 29,
   "tpm": 69,
   "xtpm": 71.38,
   "fgm": 181,
   "xfgm": 211.12,
   "fga": 463
  },
  "Neemias Queta": {
   "gp": 27,
   "tpm": 11,
   "xtpm": 5.78,
   "fgm": 117,
   "xfgm": 109.31,
   "fga": 193
  },
  "Nic Claxton": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 68,
   "xfgm": 62.11,
   "fga": 108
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
   "gp": 11,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 7,
   "xfgm": 6.21,
   "fga": 12
  },
  "Nickeil Alexander-Walker": {
   "gp": 29,
   "tpm": 90,
   "xtpm": 96.35,
   "fgm": 196,
   "xfgm": 215.38,
   "fga": 489
  },
  "Nikola Jokić": {
   "gp": 28,
   "tpm": 37,
   "xtpm": 39.4,
   "fgm": 249,
   "xfgm": 216.43,
   "fga": 471
  },
  "Nikola Jović": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 20.02,
   "fgm": 39,
   "xfgm": 36.86,
   "fga": 86
  },
  "Nikola Topić": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.55,
   "fgm": 20,
   "xfgm": 22.17,
   "fga": 43
  },
  "Nikola Vučević": {
   "gp": 26,
   "tpm": 17,
   "xtpm": 20.81,
   "fgm": 51,
   "xfgm": 54.46,
   "fga": 125
  },
  "Nique Clifford": {
   "gp": 27,
   "tpm": 9,
   "xtpm": 10.69,
   "fgm": 42,
   "xfgm": 44.22,
   "fga": 91
  },
  "Noa Essengue": {
   "gp": 26,
   "tpm": 18,
   "xtpm": 20.81,
   "fgm": 54,
   "xfgm": 61.04,
   "fga": 124
  },
  "Noah Clowney": {
   "gp": 30,
   "tpm": 37,
   "xtpm": 39.86,
   "fgm": 76,
   "xfgm": 78.62,
   "fga": 182
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.57,
   "fgm": 69,
   "xfgm": 61.4,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.87,
   "fgm": 15,
   "xfgm": 16.23,
   "fga": 29
  },
  "Norman Powell": {
   "gp": 20,
   "tpm": 49,
   "xtpm": 46.6,
   "fgm": 134,
   "xfgm": 139.6,
   "fga": 305
  },
  "OG Anunoby": {
   "gp": 24,
   "tpm": 53,
   "xtpm": 55.95,
   "fgm": 118,
   "xfgm": 135.57,
   "fga": 291
  },
  "Obi Toppin": {
   "gp": 27,
   "tpm": 47,
   "xtpm": 45.09,
   "fgm": 121,
   "xfgm": 108.98,
   "fga": 232
  },
  "Olivier-Maxence Prosper": {
   "gp": 22,
   "tpm": 8,
   "xtpm": 12.33,
   "fgm": 37,
   "xfgm": 42.42,
   "fga": 84
  },
  "Onyeka Okongwu": {
   "gp": 29,
   "tpm": 59,
   "xtpm": 61.9,
   "fgm": 163,
   "xfgm": 150.16,
   "fga": 334
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.7,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 67,
   "xfgm": 66.8,
   "fga": 117
  },
  "Ousmane Dieng": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 19.97,
   "fgm": 48,
   "xfgm": 49.16,
   "fga": 111
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.92,
   "fgm": 105,
   "xfgm": 102.02,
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
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.06,
   "fgm": 21,
   "xfgm": 23.53,
   "fga": 51
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.15,
   "fgm": 16,
   "xfgm": 10.77,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 29,
   "tpm": 53,
   "xtpm": 51.64,
   "fgm": 238,
   "xfgm": 221.97,
   "fga": 475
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
   "gp": 22,
   "tpm": 28,
   "xtpm": 22.49,
   "fgm": 53,
   "xfgm": 55.61,
   "fga": 121
  },
  "Paul George": {
   "gp": 24,
   "tpm": 75,
   "xtpm": 67.73,
   "fgm": 165,
   "xfgm": 156.03,
   "fga": 372
  },
  "Paul Reed": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 7.17,
   "fgm": 109,
   "xfgm": 106.37,
   "fga": 199
  },
  "Payton Pritchard": {
   "gp": 27,
   "tpm": 60,
   "xtpm": 62.18,
   "fgm": 133,
   "xfgm": 133.44,
   "fga": 324
  },
  "Pelle Larsson": {
   "gp": 26,
   "tpm": 32,
   "xtpm": 28.85,
   "fgm": 95,
   "xfgm": 89.29,
   "fga": 186
  },
  "Pete Nance": {
   "gp": 15,
   "tpm": 16,
   "xtpm": 17.56,
   "fgm": 30,
   "xfgm": 29.94,
   "fga": 71
  },
  "Peyton Watson": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 36.99,
   "fgm": 112,
   "xfgm": 124.2,
   "fga": 259
  },
  "Precious Achiuwa": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 8.94,
   "fgm": 106,
   "xfgm": 108.78,
   "fga": 209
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
   "gp": 28,
   "tpm": 52,
   "xtpm": 45.74,
   "fgm": 107,
   "xfgm": 106.54,
   "fga": 233
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.26,
   "fgm": 70,
   "xfgm": 68.74,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.46,
   "fgm": 23,
   "xfgm": 24.5,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 38.44,
   "fgm": 155,
   "xfgm": 167.28,
   "fga": 343
  },
  "Rasheer Fleming": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 5.77,
   "fgm": 12,
   "xfgm": 15.62,
   "fga": 32
  },
  "RayJ Dennis": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 5.36,
   "fgm": 14,
   "xfgm": 18.4,
   "fga": 40
  },
  "Rayan Rupert": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 6,
   "xfgm": 6.38,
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
   "gp": 27,
   "tpm": 54,
   "xtpm": 53.82,
   "fgm": 84,
   "xfgm": 85.23,
   "fga": 211
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.92,
   "fgm": 5,
   "xfgm": 7.39,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 58,
   "xfgm": 57.03,
   "fga": 92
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
   "gp": 18,
   "tpm": 13,
   "xtpm": 12.97,
   "fgm": 22,
   "xfgm": 19.76,
   "fga": 48
  },
  "Ronald Holland II": {
   "gp": 27,
   "tpm": 17,
   "xtpm": 20.9,
   "fgm": 61,
   "xfgm": 75.83,
   "fga": 154
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.37,
   "fgm": 29,
   "xfgm": 30.97,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 102,
   "xfgm": 117.9,
   "fga": 191
  },
  "Rui Hachimura": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 49.31,
   "fgm": 130,
   "xfgm": 128.85,
   "fga": 290
  },
  "Ryan Conwell": {
   "gp": 28,
   "tpm": 53,
   "xtpm": 49.38,
   "fgm": 72,
   "xfgm": 73.42,
   "fga": 183
  },
  "Ryan Dunn": {
   "gp": 30,
   "tpm": 18,
   "xtpm": 15.94,
   "fgm": 48,
   "xfgm": 48.14,
   "fga": 98
  },
  "Ryan Kalkbrenner": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 58,
   "xfgm": 52.04,
   "fga": 83
  },
  "Ryan Nembhard": {
   "gp": 14,
   "tpm": 4,
   "xtpm": 6.74,
   "fgm": 19,
   "xfgm": 22.78,
   "fga": 52
  },
  "Ryan Rollins": {
   "gp": 30,
   "tpm": 55,
   "xtpm": 55.0,
   "fgm": 149,
   "xfgm": 162.72,
   "fga": 354
  },
  "Saddiq Bey": {
   "gp": 32,
   "tpm": 65,
   "xtpm": 68.04,
   "fgm": 155,
   "xfgm": 163.8,
   "fga": 375
  },
  "Sam Hauser": {
   "gp": 30,
   "tpm": 67,
   "xtpm": 56.1,
   "fgm": 85,
   "xfgm": 74.33,
   "fga": 191
  },
  "Sam Merrill": {
   "gp": 25,
   "tpm": 52,
   "xtpm": 46.39,
   "fgm": 74,
   "xfgm": 67.54,
   "fga": 167
  },
  "Sandro Mamukelashvili": {
   "gp": 30,
   "tpm": 34,
   "xtpm": 36.45,
   "fgm": 87,
   "xfgm": 94.45,
   "fga": 206
  },
  "Santi Aldama": {
   "gp": 20,
   "tpm": 17,
   "xtpm": 18.98,
   "fgm": 53,
   "xfgm": 49.37,
   "fga": 109
  },
  "Scoot Henderson": {
   "gp": 30,
   "tpm": 48,
   "xtpm": 59.36,
   "fgm": 116,
   "xfgm": 137.87,
   "fga": 313
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.52,
   "fgm": 224,
   "xfgm": 209.2,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 12.11,
   "fgm": 35,
   "xfgm": 34.83,
   "fga": 76
  },
  "Sergio de Larrea": {
   "gp": 5,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 9,
   "xfgm": 8.06,
   "fga": 19
  },
  "Shai Gilgeous-Alexander": {
   "gp": 29,
   "tpm": 63,
   "xtpm": 61.76,
   "fgm": 311,
   "xfgm": 308.05,
   "fga": 679
  },
  "Sidy Cissoko": {
   "gp": 30,
   "tpm": 40,
   "xtpm": 43.24,
   "fgm": 72,
   "xfgm": 78.72,
   "fga": 177
  },
  "Simone Fontecchio": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 11.85,
   "fgm": 20,
   "xfgm": 19.7,
   "fga": 46
  },
  "Sion James": {
   "gp": 28,
   "tpm": 20,
   "xtpm": 30.9,
   "fgm": 44,
   "xfgm": 56.54,
   "fga": 130
  },
  "Spencer Jones": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 8.32,
   "fgm": 16,
   "xfgm": 15.77,
   "fga": 35
  },
  "Stephen Curry": {
   "gp": 17,
   "tpm": 82,
   "xtpm": 62.61,
   "fgm": 145,
   "xfgm": 117.6,
   "fga": 285
  },
  "Stephon Castle": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 68.34,
   "fgm": 194,
   "xfgm": 201.41,
   "fga": 446
  },
  "Steven Adams": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 19.93,
   "fga": 33
  },
  "Svi Mykhailiuk": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 39.3,
   "fgm": 60,
   "xfgm": 61.96,
   "fga": 155
  },
  "T.J. McConnell": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 1.77,
   "fgm": 56,
   "xfgm": 54.73,
   "fga": 116
  },
  "Tacko Fall": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 7.45,
   "fga": 12
  },
  "Tari Eason": {
   "gp": 30,
   "tpm": 39,
   "xtpm": 36.8,
   "fgm": 127,
   "xfgm": 125.86,
   "fga": 254
  },
  "Tarris Reed Jr.": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 19,
   "xfgm": 20.96,
   "fga": 38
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
   "gp": 27,
   "tpm": 25,
   "xtpm": 25.79,
   "fgm": 76,
   "xfgm": 75.52,
   "fga": 155
  },
  "Terance Mann": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 4.33,
   "fgm": 7,
   "xfgm": 9.08,
   "fga": 21
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.44,
   "fgm": 102,
   "xfgm": 101.51,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 22,
   "tpm": 25,
   "xtpm": 24.28,
   "fgm": 54,
   "xfgm": 51.15,
   "fga": 113
  },
  "Tidjane Salaün": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 24.02,
   "fgm": 47,
   "xfgm": 38.04,
   "fga": 90
  },
  "Tim Hardaway Jr.": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 22.11,
   "fgm": 26,
   "xfgm": 36.61,
   "fga": 90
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
   "xfgm": 6.11,
   "fga": 12
  },
  "Tobias Harris": {
   "gp": 5,
   "tpm": 5,
   "xtpm": 4.29,
   "fgm": 19,
   "xfgm": 20.22,
   "fga": 42
  },
  "Tolu Smith": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 22.56,
   "fga": 36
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
   "gp": 30,
   "tpm": 91,
   "xtpm": 82.06,
   "fgm": 145,
   "xfgm": 140.34,
   "fga": 330
  },
  "Trae Young": {
   "gp": 31,
   "tpm": 72,
   "xtpm": 72.9,
   "fgm": 151,
   "xfgm": 158.38,
   "fga": 386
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
   "gp": 28,
   "tpm": 42,
   "xtpm": 47.03,
   "fgm": 84,
   "xfgm": 86.97,
   "fga": 219
  },
  "Tre Jones": {
   "gp": 30,
   "tpm": 9,
   "xtpm": 14.26,
   "fgm": 135,
   "xfgm": 141.57,
   "fga": 264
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
   "gp": 18,
   "tpm": 9,
   "xtpm": 7.88,
   "fgm": 31,
   "xfgm": 31.27,
   "fga": 60
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.48,
   "fgm": 60,
   "xfgm": 52.18,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 31,
   "tpm": 41,
   "xtpm": 39.51,
   "fgm": 80,
   "xfgm": 77.29,
   "fga": 173
  },
  "Trey Murphy III": {
   "gp": 21,
   "tpm": 57,
   "xtpm": 53.41,
   "fgm": 114,
   "xfgm": 110.46,
   "fga": 252
  },
  "Tristan Enaruna": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.79,
   "fgm": 3,
   "xfgm": 5.08,
   "fga": 10
  },
  "Tristan da Silva": {
   "gp": 27,
   "tpm": 90,
   "xtpm": 76.94,
   "fgm": 135,
   "xfgm": 117.28,
   "fga": 292
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.24,
   "fgm": 152,
   "xfgm": 138.3,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 5,
   "tpm": 7,
   "xtpm": 4.26,
   "fgm": 8,
   "xfgm": 5.97,
   "fga": 15
  },
  "Tyler Herro": {
   "gp": 26,
   "tpm": 77,
   "xtpm": 68.32,
   "fgm": 188,
   "xfgm": 187.8,
   "fga": 423
  },
  "Tyler Kolek": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 17.11,
   "fgm": 38,
   "xfgm": 43.2,
   "fga": 96
  },
  "Tyler Nickel": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 2,
   "xfgm": 2.08,
   "fga": 5
  },
  "Tyreke Key": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 0,
   "xfgm": 1.37,
   "fga": 3
  },
  "Tyrese Haliburton": {
   "gp": 8,
   "tpm": 22,
   "xtpm": 18.18,
   "fgm": 56,
   "xfgm": 47.64,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 29,
   "tpm": 58,
   "xtpm": 66.89,
   "fgm": 226,
   "xfgm": 230.6,
   "fga": 494
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.84,
   "fgm": 70,
   "xfgm": 69.31,
   "fga": 158
  },
  "Tyus Jones": {
   "gp": 21,
   "tpm": 4,
   "xtpm": 6.74,
   "fgm": 13,
   "xfgm": 18.25,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 29,
   "tpm": 45,
   "xtpm": 47.87,
   "fgm": 147,
   "xfgm": 160.79,
   "fga": 337
  },
  "Victor Wembanyama": {
   "gp": 29,
   "tpm": 61,
   "xtpm": 64.59,
   "fgm": 332,
   "xfgm": 313.45,
   "fga": 631
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.34,
   "fgm": 6,
   "xfgm": 7.93,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 29,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 152,
   "xfgm": 141.99,
   "fga": 226
  },
  "Walter Clayton Jr.": {
   "gp": 28,
   "tpm": 35,
   "xtpm": 32.36,
   "fgm": 66,
   "xfgm": 63.38,
   "fga": 151
  },
  "Wendell Carter Jr.": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 27.75,
   "fgm": 122,
   "xfgm": 111.74,
   "fga": 224
  },
  "Will Richard": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 24.76,
   "fgm": 59,
   "xfgm": 57.37,
   "fga": 125
  },
  "Will Riley": {
   "gp": 28,
   "tpm": 16,
   "xtpm": 16.48,
   "fgm": 51,
   "xfgm": 49.42,
   "fga": 103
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
   "gp": 8,
   "tpm": 1,
   "xtpm": 1.79,
   "fgm": 18,
   "xfgm": 19.5,
   "fga": 35
  },
  "Yaxel Lendeborg": {
   "gp": 30,
   "tpm": 51,
   "xtpm": 54.46,
   "fgm": 198,
   "xfgm": 204.94,
   "fga": 437
  },
  "Yves Missi": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 60.9,
   "fga": 100
  },
  "Zaccharie Risacher": {
   "gp": 29,
   "tpm": 29,
   "xtpm": 36.39,
   "fgm": 117,
   "xfgm": 116.61,
   "fga": 239
  },
  "Zach Collins": {
   "gp": 18,
   "tpm": 11,
   "xtpm": 10.36,
   "fgm": 29,
   "xfgm": 31.98,
   "fga": 67
  },
  "Zach Edey": {
   "gp": 26,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 88,
   "xfgm": 84.41,
   "fga": 147
  },
  "Zach LaVine": {
   "gp": 22,
   "tpm": 61,
   "xtpm": 53.06,
   "fgm": 149,
   "xfgm": 129.08,
   "fga": 300
  },
  "Zack Austin": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.15,
   "fgm": 2,
   "xfgm": 2.59,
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
   "gp": 27,
   "tpm": 45,
   "xtpm": 36.13,
   "fgm": 84,
   "xfgm": 69.32,
   "fga": 159
  },
  "Zion Williamson": {
   "gp": 28,
   "tpm": 14,
   "xtpm": 11.4,
   "fgm": 228,
   "xfgm": 229.16,
   "fga": 396
  },
  "Zuby Ejiofor": {
   "gp": 23,
   "tpm": 17,
   "xtpm": 15.79,
   "fgm": 51,
   "xfgm": 51.89,
   "fga": 102
  },
  "Zyon Pullin": {
   "gp": 16,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 27,
   "xfgm": 21.9,
   "fga": 46
  }
 }
};
