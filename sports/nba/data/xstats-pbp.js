// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2027-01-01 · Saison 2026-27 · Stand 2026-12-31
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Fri, 01 Jan 2027 14:38:02 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-31",
  "players": 507,
  "games": 505,
  "shots": 88168,
  "assetUpdated": "Fri, 01 Jan 2027 14:38:02 GMT",
  "zoneRates": {
   "C3": 0.3735,
   "AB3": 0.3545,
   "RA": 0.656,
   "PAINT": 0.4394,
   "MID": 0.4039
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 39.18,
   "fgm": 181,
   "xfgm": 208.65,
   "fga": 429
  },
  "AJ Green": {
   "gp": 34,
   "tpm": 67,
   "xtpm": 59.18,
   "fgm": 74,
   "xfgm": 67.67,
   "fga": 184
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
   "gp": 29,
   "tpm": 25,
   "xtpm": 35.38,
   "fgm": 108,
   "xfgm": 129.38,
   "fga": 260
  },
  "Aaron Nesmith": {
   "gp": 30,
   "tpm": 59,
   "xtpm": 56.61,
   "fgm": 135,
   "xfgm": 135.01,
   "fga": 306
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.67,
   "fgm": 135,
   "xfgm": 129.24,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 34,
   "tpm": 60,
   "xtpm": 66.61,
   "fgm": 202,
   "xfgm": 182.84,
   "fga": 412
  },
  "Aday Mara": {
   "gp": 29,
   "tpm": 2,
   "xtpm": 1.42,
   "fgm": 145,
   "xfgm": 136.1,
   "fga": 235
  },
  "Adem Bona": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.44,
   "fgm": 36,
   "xfgm": 44.28,
   "fga": 73
  },
  "Adou Thiero": {
   "gp": 17,
   "tpm": 1,
   "xtpm": 2.91,
   "fgm": 14,
   "xfgm": 19.1,
   "fga": 34
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.48,
   "fgm": 169,
   "xfgm": 168.18,
   "fga": 345
  },
  "Al Horford": {
   "gp": 29,
   "tpm": 27,
   "xtpm": 35.73,
   "fgm": 47,
   "xfgm": 57.66,
   "fga": 142
  },
  "Alex Caruso": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 31.74,
   "fgm": 65,
   "xfgm": 62.98,
   "fga": 144
  },
  "Alex Karaban": {
   "gp": 12,
   "tpm": 7,
   "xtpm": 7.11,
   "fgm": 8,
   "xfgm": 8.86,
   "fga": 23
  },
  "Alex Morales": {
   "gp": 18,
   "tpm": 3,
   "xtpm": 3.96,
   "fgm": 10,
   "xfgm": 10.7,
   "fga": 22
  },
  "Alex Sarr": {
   "gp": 33,
   "tpm": 47,
   "xtpm": 42.82,
   "fgm": 142,
   "xfgm": 135.61,
   "fga": 284
  },
  "Alijah Martin": {
   "gp": 31,
   "tpm": 24,
   "xtpm": 19.82,
   "fgm": 55,
   "xfgm": 51.49,
   "fga": 109
  },
  "Allen Graves": {
   "gp": 33,
   "tpm": 26,
   "xtpm": 31.2,
   "fgm": 70,
   "xfgm": 81.42,
   "fga": 175
  },
  "Alperen Sengun": {
   "gp": 30,
   "tpm": 27,
   "xtpm": 24.57,
   "fgm": 260,
   "xfgm": 253.31,
   "fga": 470
  },
  "Alpha Diallo": {
   "gp": 13,
   "tpm": 3,
   "xtpm": 4.65,
   "fgm": 9,
   "xfgm": 11.18,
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
   "xtpm": 16.87,
   "fgm": 205,
   "xfgm": 196.19,
   "fga": 356
  },
  "Andre Drummond": {
   "gp": 23,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.97,
   "fga": 77
  },
  "Andrew Nembhard": {
   "gp": 30,
   "tpm": 49,
   "xtpm": 51.57,
   "fgm": 128,
   "xfgm": 144.85,
   "fga": 337
  },
  "Andrew Wiggins": {
   "gp": 31,
   "tpm": 36,
   "xtpm": 39.05,
   "fgm": 84,
   "xfgm": 88.39,
   "fga": 205
  },
  "Anfernee Simons": {
   "gp": 34,
   "tpm": 74,
   "xtpm": 69.03,
   "fgm": 115,
   "xfgm": 112.28,
   "fga": 279
  },
  "Anthony Black": {
   "gp": 29,
   "tpm": 44,
   "xtpm": 44.28,
   "fgm": 131,
   "xfgm": 143.52,
   "fga": 310
  },
  "Anthony Davis": {
   "gp": 27,
   "tpm": 18,
   "xtpm": 19.2,
   "fgm": 250,
   "xfgm": 239.53,
   "fga": 474
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.03,
   "fgm": 50,
   "xfgm": 46.47,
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
   "xfgm": 161.82,
   "fga": 280
  },
  "Austin Reaves": {
   "gp": 28,
   "tpm": 69,
   "xtpm": 65.73,
   "fgm": 235,
   "xfgm": 222.32,
   "fga": 490
  },
  "Ayo Dosunmu": {
   "gp": 35,
   "tpm": 71,
   "xtpm": 62.52,
   "fgm": 243,
   "xfgm": 241.06,
   "fga": 491
  },
  "Baba Miller": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 9.98,
   "fgm": 51,
   "xfgm": 47.39,
   "fga": 93
  },
  "Bam Adebayo": {
   "gp": 34,
   "tpm": 34,
   "xtpm": 40.64,
   "fgm": 224,
   "xfgm": 205.54,
   "fga": 438
  },
  "Baylor Scheierman": {
   "gp": 32,
   "tpm": 46,
   "xtpm": 39.78,
   "fgm": 76,
   "xfgm": 71.16,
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
   "gp": 16,
   "tpm": 10,
   "xtpm": 14.96,
   "fgm": 35,
   "xfgm": 43.11,
   "fga": 92
  },
  "Bennett Stirtz": {
   "gp": 34,
   "tpm": 66,
   "xtpm": 57.0,
   "fgm": 107,
   "xfgm": 98.53,
   "fga": 237
  },
  "Bilal Coulibaly": {
   "gp": 33,
   "tpm": 24,
   "xtpm": 32.04,
   "fgm": 79,
   "xfgm": 83.29,
   "fga": 174
  },
  "Blake Wesley": {
   "gp": 9,
   "tpm": 6,
   "xtpm": 5.75,
   "fgm": 15,
   "xfgm": 17.53,
   "fga": 35
  },
  "Bobby Portis Jr.": {
   "gp": 33,
   "tpm": 44,
   "xtpm": 48.11,
   "fgm": 86,
   "xfgm": 96.12,
   "fga": 230
  },
  "Bogdan Bogdanović": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 25.1,
   "fgm": 42,
   "xfgm": 38.39,
   "fga": 99
  },
  "Bogoljub Marković": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 2,
   "xfgm": 3.14,
   "fga": 6
  },
  "Bones Hyland": {
   "gp": 29,
   "tpm": 77,
   "xtpm": 64.01,
   "fgm": 127,
   "xfgm": 118.57,
   "fga": 279
  },
  "Braden Smith": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 7.52,
   "fgm": 27,
   "xfgm": 29.54,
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
   "gp": 32,
   "tpm": 96,
   "xtpm": 82.71,
   "fgm": 192,
   "xfgm": 167.0,
   "fga": 403
  },
  "Brandon Ingram": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 22.84,
   "fgm": 87,
   "xfgm": 94.13,
   "fga": 219
  },
  "Brandon Miller": {
   "gp": 31,
   "tpm": 80,
   "xtpm": 98.17,
   "fgm": 213,
   "xfgm": 234.22,
   "fga": 555
  },
  "Brandon Williams": {
   "gp": 27,
   "tpm": 21,
   "xtpm": 27.37,
   "fgm": 101,
   "xfgm": 110.35,
   "fga": 242
  },
  "Brayden Burries": {
   "gp": 35,
   "tpm": 47,
   "xtpm": 49.97,
   "fgm": 162,
   "xfgm": 166.55,
   "fga": 361
  },
  "Brice Sensabaugh": {
   "gp": 34,
   "tpm": 68,
   "xtpm": 59.46,
   "fgm": 148,
   "xfgm": 129.19,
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
   "gp": 33,
   "tpm": 61,
   "xtpm": 51.68,
   "fgm": 153,
   "xfgm": 136.4,
   "fga": 306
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
   "xfgm": 10.62,
   "fga": 26
  },
  "Bryce Hopkins": {
   "gp": 13,
   "tpm": 2,
   "xtpm": 2.15,
   "fgm": 19,
   "xfgm": 21.12,
   "fga": 39
  },
  "Bryce McGowens": {
   "gp": 22,
   "tpm": 14,
   "xtpm": 13.7,
   "fgm": 40,
   "xfgm": 41.88,
   "fga": 89
  },
  "Bub Carrington": {
   "gp": 28,
   "tpm": 35,
   "xtpm": 26.77,
   "fgm": 41,
   "xfgm": 39.11,
   "fga": 101
  },
  "Buddy Hield": {
   "gp": 31,
   "tpm": 79,
   "xtpm": 62.54,
   "fgm": 116,
   "xfgm": 100.96,
   "fga": 242
  },
  "CJ McCollum": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 28.02,
   "fgm": 80,
   "xfgm": 82.65,
   "fga": 189
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.72,
   "fgm": 128,
   "xfgm": 125.07,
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
   "xtpm": 28.6,
   "fgm": 69,
   "xfgm": 62.33,
   "fga": 148
  },
  "Caleb Wilson": {
   "gp": 13,
   "tpm": 25,
   "xtpm": 30.67,
   "fgm": 75,
   "xfgm": 88.56,
   "fga": 192
  },
  "Cam Christie": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 7.87,
   "fgm": 16,
   "xfgm": 19.09,
   "fga": 43
  },
  "Cam Spencer": {
   "gp": 35,
   "tpm": 76,
   "xtpm": 59.68,
   "fgm": 168,
   "xfgm": 139.21,
   "fga": 339
  },
  "Cam Thomas": {
   "gp": 13,
   "tpm": 15,
   "xtpm": 14.59,
   "fgm": 47,
   "xfgm": 45.12,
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
   "xtpm": 37.03,
   "fgm": 100,
   "xfgm": 115.19,
   "fga": 248
  },
  "Cameron Carr": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 9.27,
   "fgm": 13,
   "xfgm": 15.3,
   "fga": 37
  },
  "Cameron Johnson": {
   "gp": 29,
   "tpm": 55,
   "xtpm": 58.03,
   "fgm": 124,
   "xfgm": 121.37,
   "fga": 280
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
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 6,
   "xfgm": 7.22,
   "fga": 12
  },
  "Carter Bryant": {
   "gp": 35,
   "tpm": 42,
   "xtpm": 43.11,
   "fgm": 67,
   "xfgm": 67.79,
   "fga": 160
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
   "gp": 34,
   "tpm": 89,
   "xtpm": 80.53,
   "fgm": 216,
   "xfgm": 204.32,
   "fga": 465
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
   "gp": 32,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 124,
   "xfgm": 108.21,
   "fga": 197
  },
  "Chaz Lanier": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 14.37,
   "fgm": 24,
   "xfgm": 19.27,
   "fga": 50
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.15,
   "fgm": 11,
   "xfgm": 14.59,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.33,
   "fgm": 11,
   "xfgm": 15.27,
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
   "xtpm": 11.81,
   "fgm": 13,
   "xfgm": 15.06,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 32,
   "tpm": 49,
   "xtpm": 43.75,
   "fgm": 85,
   "xfgm": 79.18,
   "fga": 194
  },
  "Christian Braun": {
   "gp": 31,
   "tpm": 48,
   "xtpm": 44.49,
   "fgm": 150,
   "xfgm": 141.59,
   "fga": 291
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
   "xtpm": 51.47,
   "fgm": 124,
   "xfgm": 134.07,
   "fga": 300
  },
  "Cody Williams": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 5.86,
   "fgm": 15,
   "xfgm": 15.94,
   "fga": 34
  },
  "Colin Castleton": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 12,
   "xfgm": 10.72,
   "fga": 18
  },
  "Collin Gillespie": {
   "gp": 29,
   "tpm": 69,
   "xtpm": 66.87,
   "fgm": 109,
   "xfgm": 103.04,
   "fga": 262
  },
  "Collin Murray-Boyles": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 15.37,
   "fgm": 113,
   "xfgm": 124.08,
   "fga": 230
  },
  "Collin Sexton": {
   "gp": 33,
   "tpm": 31,
   "xtpm": 38.6,
   "fgm": 121,
   "xfgm": 123.41,
   "fga": 265
  },
  "Cooper Flagg": {
   "gp": 30,
   "tpm": 49,
   "xtpm": 55.13,
   "fgm": 277,
   "xfgm": 268.29,
   "fga": 565
  },
  "Corey Kispert": {
   "gp": 25,
   "tpm": 46,
   "xtpm": 45.09,
   "fgm": 87,
   "xfgm": 82.53,
   "fga": 191
  },
  "Cormac Ryan": {
   "gp": 7,
   "tpm": 5,
   "xtpm": 3.25,
   "fgm": 6,
   "xfgm": 5.65,
   "fga": 13
  },
  "Craig Porter Jr.": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 6.12,
   "fgm": 23,
   "xfgm": 23.76,
   "fga": 49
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
   "gp": 23,
   "tpm": 13,
   "xtpm": 15.67,
   "fgm": 23,
   "xfgm": 27.5,
   "fga": 65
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
   "gp": 11,
   "tpm": 6,
   "xtpm": 6.08,
   "fgm": 10,
   "xfgm": 11.99,
   "fga": 27
  },
  "Damian Lillard": {
   "gp": 19,
   "tpm": 59,
   "xtpm": 62.14,
   "fgm": 114,
   "xfgm": 121.3,
   "fga": 287
  },
  "Daniel Gafford": {
   "gp": 31,
   "tpm": 10,
   "xtpm": 5.35,
   "fgm": 129,
   "xfgm": 110.75,
   "fga": 192
  },
  "Daniss Jenkins": {
   "gp": 33,
   "tpm": 79,
   "xtpm": 69.77,
   "fgm": 174,
   "xfgm": 169.99,
   "fga": 395
  },
  "Danny Wolf": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 48.03,
   "fgm": 88,
   "xfgm": 91.78,
   "fga": 209
  },
  "Darius Acuff Jr.": {
   "gp": 32,
   "tpm": 92,
   "xtpm": 98.97,
   "fgm": 291,
   "xfgm": 312.66,
   "fga": 721
  },
  "Darius Garland": {
   "gp": 29,
   "tpm": 66,
   "xtpm": 63.19,
   "fgm": 200,
   "xfgm": 185.4,
   "fga": 425
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.18,
   "fgm": 146,
   "xfgm": 153.15,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.13,
   "fgm": 5,
   "xfgm": 8.82,
   "fga": 19
  },
  "Davion Mitchell": {
   "gp": 33,
   "tpm": 62,
   "xtpm": 56.25,
   "fgm": 180,
   "xfgm": 172.43,
   "fga": 363
  },
  "Day'Ron Sharpe": {
   "gp": 33,
   "tpm": 11,
   "xtpm": 11.49,
   "fgm": 112,
   "xfgm": 120.82,
   "fga": 209
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.75,
   "fgm": 94,
   "xfgm": 93.3,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 29,
   "tpm": 59,
   "xtpm": 54.18,
   "fgm": 138,
   "xfgm": 133.53,
   "fga": 313
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.52,
   "fgm": 77,
   "xfgm": 81.19,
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
   "xtpm": 9.76,
   "fgm": 80,
   "xfgm": 87.34,
   "fga": 195
  },
  "Dean Wade": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 21.07,
   "fgm": 35,
   "xfgm": 33.72,
   "fga": 80
  },
  "Deandre Ayton": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 47,
   "xfgm": 40.89,
   "fga": 68
  },
  "Dejounte Murray": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 23.25,
   "fgm": 92,
   "xfgm": 102.13,
   "fga": 220
  },
  "Deni Avdija": {
   "gp": 31,
   "tpm": 60,
   "xtpm": 65.41,
   "fgm": 236,
   "xfgm": 247.45,
   "fga": 502
  },
  "Dennis Schröder": {
   "gp": 22,
   "tpm": 21,
   "xtpm": 24.2,
   "fgm": 72,
   "xfgm": 81.39,
   "fga": 177
  },
  "Derik Queen": {
   "gp": 36,
   "tpm": 14,
   "xtpm": 14.27,
   "fgm": 147,
   "xfgm": 156.9,
   "fga": 294
  },
  "Derrick Jones Jr.": {
   "gp": 30,
   "tpm": 42,
   "xtpm": 34.35,
   "fgm": 114,
   "xfgm": 106.21,
   "fga": 216
  },
  "Derrick White": {
   "gp": 31,
   "tpm": 62,
   "xtpm": 66.61,
   "fgm": 151,
   "xfgm": 155.26,
   "fga": 365
  },
  "Desmond Bane": {
   "gp": 32,
   "tpm": 129,
   "xtpm": 107.56,
   "fgm": 202,
   "xfgm": 184.47,
   "fga": 452
  },
  "Devin Booker": {
   "gp": 34,
   "tpm": 81,
   "xtpm": 79.12,
   "fgm": 305,
   "xfgm": 281.69,
   "fga": 658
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
   "gp": 33,
   "tpm": 59,
   "xtpm": 61.09,
   "fgm": 141,
   "xfgm": 145.87,
   "fga": 338
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.54,
   "fgm": 180,
   "xfgm": 160.52,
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
   "gp": 31,
   "tpm": 7,
   "xtpm": 6.04,
   "fgm": 171,
   "xfgm": 161.39,
   "fga": 285
  },
  "Dominick Barlow": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 4.01,
   "fgm": 65,
   "xfgm": 58.86,
   "fga": 100
  },
  "Donovan Clingan": {
   "gp": 33,
   "tpm": 24,
   "xtpm": 25.89,
   "fgm": 156,
   "xfgm": 148.34,
   "fga": 270
  },
  "Donovan Mitchell": {
   "gp": 33,
   "tpm": 88,
   "xtpm": 89.25,
   "fgm": 308,
   "xfgm": 286.8,
   "fga": 625
  },
  "Donte DiVincenzo": {
   "gp": 3,
   "tpm": 7,
   "xtpm": 8.29,
   "fgm": 8,
   "xfgm": 9.38,
   "fga": 25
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
   "xtpm": 17.86,
   "fgm": 38,
   "xfgm": 44.65,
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
   "gp": 3,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 1.77,
   "fga": 4
  },
  "Dru Smith": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 7.5,
   "fgm": 11,
   "xfgm": 17.36,
   "fga": 39
  },
  "Duncan Robinson": {
   "gp": 26,
   "tpm": 87,
   "xtpm": 76.59,
   "fgm": 121,
   "xfgm": 111.82,
   "fga": 283
  },
  "Duop Reath": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 4.65,
   "fgm": 8,
   "xfgm": 9.46,
   "fga": 21
  },
  "Dylan Cardwell": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 31,
   "xfgm": 32.97,
   "fga": 56
  },
  "Dylan Harper": {
   "gp": 29,
   "tpm": 33,
   "xtpm": 40.56,
   "fgm": 215,
   "xfgm": 211.7,
   "fga": 429
  },
  "Dyson Daniels": {
   "gp": 33,
   "tpm": 12,
   "xtpm": 21.05,
   "fgm": 144,
   "xfgm": 149.13,
   "fga": 292
  },
  "Ebuka Okorie": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 10.28,
   "fgm": 40,
   "xfgm": 43.06,
   "fga": 93
  },
  "Egor Dëmin": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 59.82,
   "fgm": 91,
   "xfgm": 105.73,
   "fga": 253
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
   "gp": 32,
   "tpm": 30,
   "xtpm": 34.53,
   "fgm": 53,
   "xfgm": 56.59,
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
   "gp": 23,
   "tpm": 37,
   "xtpm": 30.99,
   "fgm": 145,
   "xfgm": 133.07,
   "fga": 266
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
   "xtpm": 36.76,
   "fgm": 212,
   "xfgm": 213.87,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 27,
   "tpm": 68,
   "xtpm": 66.06,
   "fgm": 113,
   "xfgm": 107.37,
   "fga": 276
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.1,
   "fgm": 27,
   "xfgm": 33.41,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 14.22,
   "fgm": 19,
   "xfgm": 26.22,
   "fga": 66
  },
  "Gary Payton II": {
   "gp": 30,
   "tpm": 11,
   "xtpm": 19.0,
   "fgm": 69,
   "xfgm": 71.98,
   "fga": 144
  },
  "Gary Trent Jr.": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 24.57,
   "fgm": 37,
   "xfgm": 43.04,
   "fga": 106
  },
  "Georges Niang": {
   "gp": 34,
   "tpm": 39,
   "xtpm": 47.6,
   "fgm": 87,
   "xfgm": 91.57,
   "fga": 220
  },
  "Giannis Antetokounmpo": {
   "gp": 32,
   "tpm": 22,
   "xtpm": 24.48,
   "fgm": 326,
   "xfgm": 304.41,
   "fga": 559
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
   "gp": 26,
   "tpm": 21,
   "xtpm": 16.12,
   "fgm": 62,
   "xfgm": 68.01,
   "fga": 134
  },
  "Graham Ike": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.63,
   "fgm": 23,
   "xfgm": 27.16,
   "fga": 54
  },
  "Grant Nelson": {
   "gp": 18,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 23,
   "xfgm": 23.76,
   "fga": 39
  },
  "Grant Williams": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 30.23,
   "fgm": 55,
   "xfgm": 51.43,
   "fga": 125
  },
  "Grayson Allen": {
   "gp": 28,
   "tpm": 82,
   "xtpm": 67.91,
   "fgm": 126,
   "xfgm": 113.68,
   "fga": 277
  },
  "Gui Santos": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 32.21,
   "fgm": 94,
   "xfgm": 94.64,
   "fga": 204
  },
  "Hannes Steinbach": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 19,
   "xfgm": 21.23,
   "fga": 36
  },
  "Harrison Barnes": {
   "gp": 29,
   "tpm": 24,
   "xtpm": 25.88,
   "fgm": 39,
   "xfgm": 47.12,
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
   "xtpm": 34.35,
   "fgm": 66,
   "xfgm": 94.19,
   "fga": 203
  },
  "Hugo González": {
   "gp": 33,
   "tpm": 19,
   "xtpm": 24.21,
   "fgm": 47,
   "xfgm": 52.16,
   "fga": 115
  },
  "Immanuel Quickley": {
   "gp": 29,
   "tpm": 72,
   "xtpm": 77.99,
   "fgm": 171,
   "xfgm": 172.5,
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
   "xtpm": 37.34,
   "fgm": 87,
   "xfgm": 91.16,
   "fga": 190
  },
  "Isaiah Collier": {
   "gp": 23,
   "tpm": 12,
   "xtpm": 8.23,
   "fgm": 48,
   "xfgm": 46.17,
   "fga": 98
  },
  "Isaiah Crawford": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 6.1,
   "fgm": 12,
   "xfgm": 13.76,
   "fga": 30
  },
  "Isaiah Evans": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.72,
   "fgm": 5,
   "xfgm": 8.22,
   "fga": 19
  },
  "Isaiah Hartenstein": {
   "gp": 31,
   "tpm": 8,
   "xtpm": 6.55,
   "fgm": 116,
   "xfgm": 110.46,
   "fga": 206
  },
  "Isaiah Jackson": {
   "gp": 27,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 82,
   "xfgm": 78.63,
   "fga": 135
  },
  "Isaiah Joe": {
   "gp": 22,
   "tpm": 61,
   "xtpm": 58.83,
   "fgm": 103,
   "xfgm": 95.29,
   "fga": 238
  },
  "Isaiah Stewart": {
   "gp": 29,
   "tpm": 25,
   "xtpm": 24.61,
   "fgm": 117,
   "xfgm": 113.68,
   "fga": 222
  },
  "Ivica Zubac": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 144,
   "xfgm": 141.7,
   "fga": 251
  },
  "Ja Morant": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 27.39,
   "fgm": 122,
   "xfgm": 117.2,
   "fga": 250
  },
  "Ja'Kobe Walter": {
   "gp": 33,
   "tpm": 68,
   "xtpm": 74.27,
   "fgm": 112,
   "xfgm": 126.86,
   "fga": 304
  },
  "Ja'Kobi Gillespie": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 12.15,
   "fgm": 17,
   "xfgm": 17.18,
   "fga": 42
  },
  "Jabari Smith Jr.": {
   "gp": 32,
   "tpm": 69,
   "xtpm": 63.14,
   "fgm": 172,
   "xfgm": 163.25,
   "fga": 362
  },
  "Jabari Walker": {
   "gp": 28,
   "tpm": 16,
   "xtpm": 17.5,
   "fgm": 56,
   "xfgm": 59.93,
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
   "xfgm": 7.33,
   "fga": 20
  },
  "Jaden McDaniels": {
   "gp": 34,
   "tpm": 51,
   "xtpm": 50.4,
   "fgm": 245,
   "xfgm": 222.27,
   "fga": 468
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
   "xfgm": 13.16,
   "fga": 26
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.8,
   "fgm": 130,
   "xfgm": 129.16,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 33,
   "tpm": 36,
   "xtpm": 32.22,
   "fgm": 91,
   "xfgm": 94.1,
   "fga": 194
  },
  "Jakob Poeltl": {
   "gp": 28,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 134,
   "xfgm": 122.97,
   "fga": 223
  },
  "Jalen Brunson": {
   "gp": 33,
   "tpm": 74,
   "xtpm": 78.23,
   "fgm": 296,
   "xfgm": 307.99,
   "fga": 699
  },
  "Jalen Duren": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 1.08,
   "fgm": 16,
   "xfgm": 17.0,
   "fga": 32
  },
  "Jalen Green": {
   "gp": 33,
   "tpm": 48,
   "xtpm": 53.9,
   "fgm": 173,
   "xfgm": 192.61,
   "fga": 410
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.12,
   "fgm": 153,
   "xfgm": 160.19,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 9.59,
   "fgm": 21,
   "xfgm": 21.12,
   "fga": 52
  },
  "Jalen Slawson": {
   "gp": 31,
   "tpm": 16,
   "xtpm": 12.8,
   "fgm": 51,
   "xfgm": 46.07,
   "fga": 91
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.85,
   "fgm": 116,
   "xfgm": 107.73,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 25,
   "tpm": 41,
   "xtpm": 48.19,
   "fgm": 109,
   "xfgm": 121.98,
   "fga": 278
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
   "gp": 5,
   "tpm": 6,
   "xtpm": 3.94,
   "fgm": 7,
   "xfgm": 7.0,
   "fga": 16
  },
  "Jamal Cain": {
   "gp": 26,
   "tpm": 16,
   "xtpm": 19.8,
   "fgm": 41,
   "xfgm": 39.72,
   "fga": 94
  },
  "Jamal Murray": {
   "gp": 31,
   "tpm": 100,
   "xtpm": 82.5,
   "fgm": 277,
   "xfgm": 245.75,
   "fga": 560
  },
  "Jamal Shead": {
   "gp": 33,
   "tpm": 28,
   "xtpm": 37.07,
   "fgm": 88,
   "xfgm": 106.25,
   "fga": 237
  },
  "Jamaree Bouyea": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 4.67,
   "fgm": 30,
   "xfgm": 26.98,
   "fga": 54
  },
  "James Harden": {
   "gp": 32,
   "tpm": 93,
   "xtpm": 81.75,
   "fgm": 179,
   "xfgm": 181.52,
   "fga": 418
  },
  "James Wiseman": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 36,
   "xfgm": 34.32,
   "fga": 56
  },
  "Jamison Battle": {
   "gp": 29,
   "tpm": 61,
   "xtpm": 51.87,
   "fgm": 98,
   "xfgm": 85.49,
   "fga": 205
  },
  "Jarace Walker": {
   "gp": 25,
   "tpm": 20,
   "xtpm": 23.53,
   "fgm": 46,
   "xfgm": 55.33,
   "fga": 123
  },
  "Jared McCain": {
   "gp": 34,
   "tpm": 93,
   "xtpm": 88.93,
   "fgm": 201,
   "xfgm": 192.33,
   "fga": 442
  },
  "Jaren Jackson Jr.": {
   "gp": 12,
   "tpm": 11,
   "xtpm": 11.77,
   "fgm": 56,
   "xfgm": 57.77,
   "fga": 126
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
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 15.31,
   "fga": 24
  },
  "Jarrett Allen": {
   "gp": 31,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 156,
   "xfgm": 142.46,
   "fga": 243
  },
  "Jase Richardson": {
   "gp": 21,
   "tpm": 9,
   "xtpm": 13.64,
   "fgm": 37,
   "xfgm": 44.27,
   "fga": 98
  },
  "Javon Small": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 29.16,
   "fgm": 74,
   "xfgm": 79.63,
   "fga": 180
  },
  "Javonte Green": {
   "gp": 28,
   "tpm": 30,
   "xtpm": 34.98,
   "fgm": 56,
   "xfgm": 60.31,
   "fga": 141
  },
  "Jaxson Hayes": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 109,
   "xfgm": 92.28,
   "fga": 160
  },
  "Jay Huff": {
   "gp": 27,
   "tpm": 23,
   "xtpm": 24.39,
   "fgm": 65,
   "xfgm": 57.43,
   "fga": 122
  },
  "Jaylen Brown": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 35.34,
   "fgm": 167,
   "xfgm": 166.1,
   "fga": 351
  },
  "Jaylen Clark": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.17,
   "fgm": 24,
   "xfgm": 27.72,
   "fga": 65
  },
  "Jaylen Wells": {
   "gp": 35,
   "tpm": 62,
   "xtpm": 56.78,
   "fgm": 123,
   "xfgm": 111.09,
   "fga": 262
  },
  "Jaylin Sellers": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 11.06,
   "fgm": 20,
   "xfgm": 19.9,
   "fga": 47
  },
  "Jaylin Williams": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 14.7,
   "fgm": 10,
   "xfgm": 19.27,
   "fga": 49
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.53,
   "fgm": 41,
   "xfgm": 53.72,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 26.53,
   "fgm": 33,
   "xfgm": 38.94,
   "fga": 95
  },
  "Jayson Tatum": {
   "gp": 30,
   "tpm": 93,
   "xtpm": 94.2,
   "fgm": 264,
   "xfgm": 272.65,
   "fga": 613
  },
  "Jerami Grant": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 34.66,
   "fgm": 83,
   "xfgm": 83.87,
   "fga": 185
  },
  "Jeremiah Fears": {
   "gp": 36,
   "tpm": 35,
   "xtpm": 48.02,
   "fgm": 204,
   "xfgm": 247.28,
   "fga": 494
  },
  "Jericho Sims": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 13,
   "xfgm": 15.03,
   "fga": 25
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
   "gp": 27,
   "tpm": 27,
   "xtpm": 27.15,
   "fgm": 35,
   "xfgm": 35.71,
   "fga": 94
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
   "xtpm": 15.02,
   "fgm": 52,
   "xfgm": 46.94,
   "fga": 95
  },
  "Joel Embiid": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 23.06,
   "fgm": 140,
   "xfgm": 162.54,
   "fga": 342
  },
  "John Collins": {
   "gp": 31,
   "tpm": 52,
   "xtpm": 42.34,
   "fgm": 139,
   "xfgm": 133.77,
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
   "gp": 5,
   "tpm": 3,
   "xtpm": 3.25,
   "fgm": 7,
   "xfgm": 8.5,
   "fga": 17
  },
  "Johni Broome": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 15,
   "xfgm": 13.13,
   "fga": 24
  },
  "Johnny Furphy": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 8,
   "xfgm": 9.75,
   "fga": 19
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
   "xtpm": 47.09,
   "fgm": 159,
   "xfgm": 173.11,
   "fga": 350
  },
  "Jonathan Mogbo": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 7,
   "xfgm": 9.63,
   "fga": 19
  },
  "Jordan Clarkson": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 6.1,
   "fgm": 33,
   "xfgm": 33.39,
   "fga": 68
  },
  "Jordan Goodwin": {
   "gp": 30,
   "tpm": 50,
   "xtpm": 49.63,
   "fgm": 85,
   "xfgm": 88.56,
   "fga": 211
  },
  "Jordan Hawkins": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 24.24,
   "fgm": 44,
   "xfgm": 42.05,
   "fga": 104
  },
  "Jordan McLaughlin": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 8.3,
   "fgm": 24,
   "xfgm": 28.89,
   "fga": 59
  },
  "Jordan Poole": {
   "gp": 30,
   "tpm": 50,
   "xtpm": 45.84,
   "fgm": 86,
   "xfgm": 93.75,
   "fga": 216
  },
  "Jordan Walsh": {
   "gp": 31,
   "tpm": 30,
   "xtpm": 29.97,
   "fgm": 67,
   "xfgm": 62.91,
   "fga": 137
  },
  "Jose Alvarado": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 23.25,
   "fgm": 46,
   "xfgm": 42.47,
   "fga": 102
  },
  "Josh Dix": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 12.18,
   "fgm": 16,
   "xfgm": 21.97,
   "fga": 52
  },
  "Josh Giddey": {
   "gp": 31,
   "tpm": 35,
   "xtpm": 44.03,
   "fgm": 128,
   "xfgm": 146.74,
   "fga": 310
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
   "gp": 29,
   "tpm": 46,
   "xtpm": 48.23,
   "fgm": 91,
   "xfgm": 100.25,
   "fga": 227
  },
  "Josh Minott": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.79,
   "fgm": 15,
   "xfgm": 16.17,
   "fga": 40
  },
  "Josh Okogie": {
   "gp": 33,
   "tpm": 19,
   "xtpm": 26.0,
   "fgm": 36,
   "xfgm": 49.16,
   "fga": 117
  },
  "Joshua Jefferson": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 5.37,
   "fgm": 9,
   "xfgm": 7.56,
   "fga": 19
  },
  "Jrue Holiday": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 62.11,
   "fgm": 134,
   "xfgm": 137.14,
   "fga": 309
  },
  "Julian Champagnie": {
   "gp": 36,
   "tpm": 94,
   "xtpm": 89.69,
   "fgm": 126,
   "xfgm": 120.01,
   "fga": 303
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
   "gp": 16,
   "tpm": 26,
   "xtpm": 27.76,
   "fgm": 66,
   "xfgm": 58.56,
   "fga": 142
  },
  "Julius Randle": {
   "gp": 34,
   "tpm": 61,
   "xtpm": 62.28,
   "fgm": 264,
   "xfgm": 257.54,
   "fga": 549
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
   "xfgm": 19.07,
   "fga": 44
  },
  "Jusuf Nurkić": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 5.32,
   "fgm": 34,
   "xfgm": 29.63,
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
   "gp": 32,
   "tpm": 54,
   "xtpm": 48.62,
   "fgm": 240,
   "xfgm": 216.68,
   "fga": 428
  },
  "Karlo Matković": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 20.58,
   "fgm": 44,
   "xfgm": 42.46,
   "fga": 92
  },
  "Kasparas Jakučionis": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 28.57,
   "fgm": 65,
   "xfgm": 68.27,
   "fga": 148
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.96,
   "fgm": 12,
   "xfgm": 17.17,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 32,
   "tpm": 45,
   "xtpm": 50.11,
   "fgm": 99,
   "xfgm": 126.75,
   "fga": 289
  },
  "Keegan Murray": {
   "gp": 18,
   "tpm": 20,
   "xtpm": 26.1,
   "fgm": 76,
   "xfgm": 81.8,
   "fga": 187
  },
  "Kel'el Ware": {
   "gp": 35,
   "tpm": 35,
   "xtpm": 40.19,
   "fgm": 173,
   "xfgm": 182.72,
   "fga": 353
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.89,
   "fgm": 75,
   "xfgm": 86.09,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 32,
   "tpm": 55,
   "xtpm": 55.01,
   "fgm": 146,
   "xfgm": 142.45,
   "fga": 310
  },
  "Kenrich Williams": {
   "gp": 34,
   "tpm": 54,
   "xtpm": 45.93,
   "fgm": 112,
   "xfgm": 108.39,
   "fga": 239
  },
  "Kentavious Caldwell-Pope": {
   "gp": 34,
   "tpm": 46,
   "xtpm": 38.64,
   "fgm": 70,
   "xfgm": 66.11,
   "fga": 164
  },
  "Keon Ellis": {
   "gp": 31,
   "tpm": 25,
   "xtpm": 30.71,
   "fgm": 43,
   "xfgm": 49.64,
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
   "xtpm": 46.74,
   "fgm": 224,
   "xfgm": 192.96,
   "fga": 444
  },
  "Kevin Huerter": {
   "gp": 32,
   "tpm": 47,
   "xtpm": 51.03,
   "fgm": 130,
   "xfgm": 122.31,
   "fga": 284
  },
  "Kevin Porter Jr.": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 11.81,
   "fgm": 56,
   "xfgm": 54.48,
   "fga": 117
  },
  "Kevon Looney": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 6.28,
   "fga": 11
  },
  "Keyonte George": {
   "gp": 33,
   "tpm": 73,
   "xtpm": 80.71,
   "fgm": 217,
   "xfgm": 213.95,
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
   "gp": 34,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 95,
   "xfgm": 91.53,
   "fga": 157
  },
  "Khris Middleton": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 12.56,
   "fgm": 26,
   "xfgm": 26.04,
   "fga": 65
  },
  "Kingston Flemings": {
   "gp": 29,
   "tpm": 18,
   "xtpm": 21.34,
   "fgm": 112,
   "xfgm": 116.99,
   "fga": 236
  },
  "Klay Thompson": {
   "gp": 33,
   "tpm": 114,
   "xtpm": 101.02,
   "fgm": 151,
   "xfgm": 139.2,
   "fga": 364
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
   "xtpm": 4.65,
   "fgm": 15,
   "xfgm": 14.07,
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
   "gp": 32,
   "tpm": 45,
   "xtpm": 39.59,
   "fgm": 74,
   "xfgm": 80.76,
   "fga": 188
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
   "gp": 32,
   "tpm": 20,
   "xtpm": 24.82,
   "fgm": 73,
   "xfgm": 80.0,
   "fga": 166
  },
  "Kris Murray": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 23.84,
   "fgm": 54,
   "xfgm": 54.68,
   "fga": 113
  },
  "Kyle Anderson": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 13.09,
   "fga": 27
  },
  "Kyle Filipowski": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 9.27,
   "fgm": 35,
   "xfgm": 36.87,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 47.15,
   "fgm": 128,
   "xfgm": 135.27,
   "fga": 283
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.75,
   "fgm": 138,
   "xfgm": 140.17,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 67.78,
   "fgm": 200,
   "xfgm": 192.39,
   "fga": 425
  },
  "LJ Cryer": {
   "gp": 20,
   "tpm": 27,
   "xtpm": 25.6,
   "fgm": 38,
   "xfgm": 38.52,
   "fga": 100
  },
  "LaMelo Ball": {
   "gp": 28,
   "tpm": 95,
   "xtpm": 92.19,
   "fgm": 194,
   "xfgm": 202.01,
   "fga": 469
  },
  "Labaron Philon Jr.": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 10.3,
   "fgm": 29,
   "xfgm": 32.03,
   "fga": 75
  },
  "Landry Shamet": {
   "gp": 29,
   "tpm": 71,
   "xtpm": 57.41,
   "fgm": 107,
   "xfgm": 95.27,
   "fga": 228
  },
  "Larry Nance Jr.": {
   "gp": 31,
   "tpm": 22,
   "xtpm": 21.27,
   "fgm": 48,
   "xfgm": 45.67,
   "fga": 99
  },
  "Lauri Markkanen": {
   "gp": 18,
   "tpm": 66,
   "xtpm": 59.42,
   "fgm": 103,
   "xfgm": 100.72,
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
   "xtpm": 39.54,
   "fgm": 169,
   "xfgm": 158.29,
   "fga": 327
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
   "xfgm": 44.64,
   "fga": 88
  },
  "Liam McNeeley": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 6.77,
   "fgm": 9,
   "xfgm": 14.37,
   "fga": 33
  },
  "Luguentz Dort": {
   "gp": 31,
   "tpm": 52,
   "xtpm": 54.05,
   "fgm": 105,
   "xfgm": 122.26,
   "fga": 270
  },
  "Luka Dončić": {
   "gp": 27,
   "tpm": 130,
   "xtpm": 127.5,
   "fgm": 315,
   "xfgm": 283.1,
   "fga": 685
  },
  "Luka Garza": {
   "gp": 30,
   "tpm": 28,
   "xtpm": 24.67,
   "fgm": 61,
   "xfgm": 57.7,
   "fga": 128
  },
  "Luke Kennard": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 37.8,
   "fgm": 69,
   "xfgm": 58.67,
   "fga": 152
  },
  "Luke Kornet": {
   "gp": 33,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 44,
   "xfgm": 47.59,
   "fga": 77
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
   "gp": 28,
   "tpm": 30,
   "xtpm": 33.41,
   "fgm": 75,
   "xfgm": 82.25,
   "fga": 191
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
   "xfgm": 23.57,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 27,
   "tpm": 36,
   "xtpm": 43.27,
   "fgm": 65,
   "xfgm": 72.49,
   "fga": 180
  },
  "Mario Hezonja": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 27.97,
   "fgm": 76,
   "xfgm": 80.36,
   "fga": 167
  },
  "Marvin Bagley III": {
   "gp": 32,
   "tpm": 9,
   "xtpm": 8.94,
   "fgm": 80,
   "xfgm": 79.32,
   "fga": 150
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
   "xtpm": 67.86,
   "fgm": 171,
   "xfgm": 174.67,
   "fga": 373
  },
  "Matisse Thybulle": {
   "gp": 33,
   "tpm": 44,
   "xtpm": 45.88,
   "fgm": 73,
   "xfgm": 69.98,
   "fga": 171
  },
  "Max Christie": {
   "gp": 28,
   "tpm": 43,
   "xtpm": 39.35,
   "fgm": 64,
   "xfgm": 59.65,
   "fga": 147
  },
  "Max Strus": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 54.85,
   "fgm": 79,
   "xfgm": 88.02,
   "fga": 211
  },
  "Maxime Raynaud": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 42,
   "xfgm": 34.98,
   "fga": 70
  },
  "Meleek Thomas": {
   "gp": 29,
   "tpm": 58,
   "xtpm": 50.77,
   "fgm": 122,
   "xfgm": 117.65,
   "fga": 267
  },
  "Micah Peavy": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 13.32,
   "fgm": 27,
   "xfgm": 37.49,
   "fga": 80
  },
  "Micah Potter": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 11.48,
   "fgm": 19,
   "xfgm": 21.99,
   "fga": 51
  },
  "Michael Porter Jr.": {
   "gp": 31,
   "tpm": 93,
   "xtpm": 89.05,
   "fgm": 199,
   "xfgm": 193.54,
   "fga": 445
  },
  "Mikal Bridges": {
   "gp": 34,
   "tpm": 64,
   "xtpm": 68.37,
   "fgm": 165,
   "xfgm": 158.24,
   "fga": 371
  },
  "Mike Conley": {
   "gp": 13,
   "tpm": 16,
   "xtpm": 9.29,
   "fgm": 22,
   "xfgm": 16.71,
   "fga": 40
  },
  "Mikel Brown Jr.": {
   "gp": 29,
   "tpm": 78,
   "xtpm": 69.98,
   "fgm": 147,
   "xfgm": 155.83,
   "fga": 363
  },
  "Miles Bridges": {
   "gp": 34,
   "tpm": 63,
   "xtpm": 62.9,
   "fgm": 197,
   "xfgm": 186.9,
   "fga": 402
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 35.04,
   "fgm": 48,
   "xfgm": 47.94,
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
   "xfgm": 49.86,
   "fga": 87
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.64,
   "fgm": 18,
   "xfgm": 20.64,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 30,
   "tpm": 6,
   "xtpm": 10.65,
   "fgm": 89,
   "xfgm": 99.65,
   "fga": 188
  },
  "Moritz Wagner": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 16.77,
   "fgm": 67,
   "xfgm": 65.13,
   "fga": 126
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
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 106,
   "xfgm": 103.9,
   "fga": 169
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.96,
   "fgm": 54,
   "xfgm": 58.14,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 24,
   "tpm": 21,
   "xtpm": 18.7,
   "fgm": 35,
   "xfgm": 29.83,
   "fga": 71
  },
  "Naji Marshall": {
   "gp": 27,
   "tpm": 26,
   "xtpm": 30.06,
   "fgm": 102,
   "xfgm": 101.86,
   "fga": 222
  },
  "Nate Ament": {
   "gp": 29,
   "tpm": 26,
   "xtpm": 28.34,
   "fgm": 70,
   "xfgm": 79.14,
   "fga": 167
  },
  "Nate Bittle": {
   "gp": 10,
   "tpm": 7,
   "xtpm": 7.5,
   "fgm": 15,
   "xfgm": 14.94,
   "fga": 33
  },
  "Naz Reid": {
   "gp": 32,
   "tpm": 77,
   "xtpm": 78.16,
   "fgm": 206,
   "xfgm": 232.93,
   "fga": 510
  },
  "Neemias Queta": {
   "gp": 30,
   "tpm": 13,
   "xtpm": 6.49,
   "fgm": 133,
   "xfgm": 123.0,
   "fga": 218
  },
  "Nic Claxton": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 80,
   "xfgm": 72.57,
   "fga": 125
  },
  "Nick Martinelli": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 16,
   "xfgm": 13.71,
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
   "gp": 33,
   "tpm": 104,
   "xtpm": 110.27,
   "fgm": 218,
   "xfgm": 244.22,
   "fga": 558
  },
  "Nikola Jokić": {
   "gp": 32,
   "tpm": 42,
   "xtpm": 45.11,
   "fgm": 285,
   "xfgm": 248.35,
   "fga": 540
  },
  "Nikola Jović": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 22.5,
   "fgm": 43,
   "xfgm": 42.39,
   "fga": 98
  },
  "Nikola Topić": {
   "gp": 14,
   "tpm": 7,
   "xtpm": 7.09,
   "fgm": 32,
   "xfgm": 35.75,
   "fga": 72
  },
  "Nikola Vučević": {
   "gp": 30,
   "tpm": 23,
   "xtpm": 25.9,
   "fgm": 64,
   "xfgm": 66.77,
   "fga": 153
  },
  "Nique Clifford": {
   "gp": 30,
   "tpm": 9,
   "xtpm": 11.05,
   "fgm": 43,
   "xfgm": 48.66,
   "fga": 100
  },
  "Noa Essengue": {
   "gp": 29,
   "tpm": 20,
   "xtpm": 24.41,
   "fgm": 61,
   "xfgm": 68.32,
   "fga": 140
  },
  "Noah Clowney": {
   "gp": 34,
   "tpm": 40,
   "xtpm": 44.15,
   "fgm": 82,
   "xfgm": 84.83,
   "fga": 198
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
   "gp": 23,
   "tpm": 56,
   "xtpm": 52.28,
   "fgm": 154,
   "xfgm": 160.63,
   "fga": 350
  },
  "OG Anunoby": {
   "gp": 27,
   "tpm": 58,
   "xtpm": 62.42,
   "fgm": 138,
   "xfgm": 153.06,
   "fga": 329
  },
  "Obi Toppin": {
   "gp": 31,
   "tpm": 55,
   "xtpm": 49.71,
   "fgm": 134,
   "xfgm": 118.36,
   "fga": 254
  },
  "Olivier-Maxence Prosper": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 14.13,
   "fgm": 38,
   "xfgm": 44.84,
   "fga": 90
  },
  "Onyeka Okongwu": {
   "gp": 33,
   "tpm": 67,
   "xtpm": 67.56,
   "fgm": 190,
   "xfgm": 172.87,
   "fga": 383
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
   "gp": 32,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 79,
   "xfgm": 78.36,
   "fga": 138
  },
  "Ousmane Dieng": {
   "gp": 24,
   "tpm": 21,
   "xtpm": 22.13,
   "fgm": 53,
   "xfgm": 55.48,
   "fga": 125
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.92,
   "fgm": 105,
   "xfgm": 102.01,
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
   "gp": 19,
   "tpm": 11,
   "xtpm": 13.31,
   "fgm": 29,
   "xfgm": 31.8,
   "fga": 68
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
   "gp": 32,
   "tpm": 57,
   "xtpm": 55.88,
   "fgm": 257,
   "xfgm": 241.46,
   "fga": 518
  },
  "Pat Spencer": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 5,
   "xfgm": 5.9,
   "fga": 12
  },
  "Patrick Williams": {
   "gp": 24,
   "tpm": 31,
   "xtpm": 23.94,
   "fgm": 57,
   "xfgm": 58.14,
   "fga": 127
  },
  "Paul George": {
   "gp": 27,
   "tpm": 85,
   "xtpm": 75.53,
   "fgm": 184,
   "xfgm": 173.06,
   "fga": 413
  },
  "Paul Reed": {
   "gp": 27,
   "tpm": 9,
   "xtpm": 8.25,
   "fgm": 119,
   "xfgm": 117.9,
   "fga": 222
  },
  "Payton Pritchard": {
   "gp": 30,
   "tpm": 75,
   "xtpm": 72.85,
   "fgm": 161,
   "xfgm": 151.92,
   "fga": 370
  },
  "Pelle Larsson": {
   "gp": 30,
   "tpm": 35,
   "xtpm": 33.51,
   "fgm": 109,
   "xfgm": 103.54,
   "fga": 216
  },
  "Pete Nance": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 19.35,
   "fgm": 34,
   "xfgm": 33.04,
   "fga": 78
  },
  "Peyton Watson": {
   "gp": 29,
   "tpm": 35,
   "xtpm": 40.59,
   "fgm": 123,
   "xfgm": 133.68,
   "fga": 279
  },
  "Precious Achiuwa": {
   "gp": 29,
   "tpm": 8,
   "xtpm": 9.29,
   "fgm": 111,
   "xfgm": 118.51,
   "fga": 227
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
   "gp": 32,
   "tpm": 66,
   "xtpm": 56.05,
   "fgm": 131,
   "xfgm": 127.69,
   "fga": 281
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.26,
   "fgm": 70,
   "xfgm": 68.71,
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
   "gp": 24,
   "tpm": 34,
   "xtpm": 44.14,
   "fgm": 189,
   "xfgm": 198.23,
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
   "gp": 19,
   "tpm": 5,
   "xtpm": 6.83,
   "fgm": 14,
   "xfgm": 18.18,
   "fga": 38
  },
  "RayJ Dennis": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 7.48,
   "fgm": 18,
   "xfgm": 23.6,
   "fga": 52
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
   "gp": 30,
   "tpm": 64,
   "xtpm": 60.56,
   "fgm": 98,
   "xfgm": 97.22,
   "fga": 241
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
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 67,
   "xfgm": 63.52,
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
   "xtpm": 13.32,
   "fgm": 22,
   "xfgm": 20.77,
   "fga": 50
  },
  "Ronald Holland II": {
   "gp": 30,
   "tpm": 19,
   "xtpm": 22.36,
   "fgm": 77,
   "xfgm": 90.09,
   "fga": 179
  },
  "Royce O'Neale": {
   "gp": 21,
   "tpm": 27,
   "xtpm": 28.49,
   "fgm": 33,
   "xfgm": 33.74,
   "fga": 88
  },
  "Rudy Gobert": {
   "gp": 33,
   "tpm": 0,
   "xtpm": 1.77,
   "fgm": 125,
   "xfgm": 139.74,
   "fga": 226
  },
  "Rui Hachimura": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 49.3,
   "fgm": 130,
   "xfgm": 128.89,
   "fga": 290
  },
  "Ryan Conwell": {
   "gp": 32,
   "tpm": 60,
   "xtpm": 56.54,
   "fgm": 82,
   "xfgm": 82.54,
   "fga": 206
  },
  "Ryan Dunn": {
   "gp": 34,
   "tpm": 22,
   "xtpm": 19.89,
   "fgm": 62,
   "xfgm": 60.61,
   "fga": 124
  },
  "Ryan Kalkbrenner": {
   "gp": 32,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 62,
   "xfgm": 57.59,
   "fga": 93
  },
  "Ryan Nembhard": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 7.44,
   "fgm": 21,
   "xfgm": 23.91,
   "fga": 55
  },
  "Ryan Rollins": {
   "gp": 31,
   "tpm": 55,
   "xtpm": 56.07,
   "fgm": 150,
   "xfgm": 165.72,
   "fga": 361
  },
  "Saddiq Bey": {
   "gp": 35,
   "tpm": 69,
   "xtpm": 73.41,
   "fgm": 171,
   "xfgm": 178.97,
   "fga": 407
  },
  "Sam Hauser": {
   "gp": 33,
   "tpm": 72,
   "xtpm": 61.09,
   "fgm": 90,
   "xfgm": 79.97,
   "fga": 206
  },
  "Sam Merrill": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 54.18,
   "fgm": 86,
   "xfgm": 78.78,
   "fga": 195
  },
  "Sandro Mamukelashvili": {
   "gp": 34,
   "tpm": 35,
   "xtpm": 38.57,
   "fgm": 98,
   "xfgm": 104.42,
   "fga": 225
  },
  "Santi Aldama": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 22.56,
   "fgm": 68,
   "xfgm": 60.5,
   "fga": 133
  },
  "Scoot Henderson": {
   "gp": 33,
   "tpm": 52,
   "xtpm": 63.29,
   "fgm": 121,
   "xfgm": 146.54,
   "fga": 333
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.52,
   "fgm": 224,
   "xfgm": 209.37,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 15.3,
   "fgm": 45,
   "xfgm": 46.78,
   "fga": 102
  },
  "Sean Pedulla": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.23,
   "fga": 3
  },
  "Sergio de Larrea": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.15,
   "fgm": 12,
   "xfgm": 9.94,
   "fga": 23
  },
  "Shai Gilgeous-Alexander": {
   "gp": 32,
   "tpm": 70,
   "xtpm": 67.05,
   "fgm": 355,
   "xfgm": 343.85,
   "fga": 757
  },
  "Sidy Cissoko": {
   "gp": 33,
   "tpm": 41,
   "xtpm": 44.69,
   "fgm": 74,
   "xfgm": 81.85,
   "fga": 184
  },
  "Simone Fontecchio": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 12.56,
   "fgm": 20,
   "xfgm": 20.4,
   "fga": 48
  },
  "Sion James": {
   "gp": 32,
   "tpm": 26,
   "xtpm": 35.17,
   "fgm": 57,
   "xfgm": 65.39,
   "fga": 151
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
   "xtpm": 70.41,
   "fgm": 158,
   "xfgm": 130.82,
   "fga": 319
  },
  "Stephon Castle": {
   "gp": 35,
   "tpm": 85,
   "xtpm": 78.29,
   "fgm": 214,
   "xfgm": 221.43,
   "fga": 492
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
   "xtpm": 45.38,
   "fgm": 73,
   "xfgm": 70.02,
   "fga": 176
  },
  "T.J. McConnell": {
   "gp": 20,
   "tpm": 1,
   "xtpm": 2.13,
   "fgm": 69,
   "xfgm": 67.33,
   "fga": 144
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
   "xtpm": 36.8,
   "fgm": 131,
   "xfgm": 128.86,
   "fga": 259
  },
  "Tarris Reed Jr.": {
   "gp": 23,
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
   "xtpm": 28.68,
   "fgm": 93,
   "xfgm": 90.4,
   "fga": 183
  },
  "Terance Mann": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 5.41,
   "fgm": 10,
   "xfgm": 11.91,
   "fga": 27
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.43,
   "fgm": 102,
   "xfgm": 101.47,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 25,
   "tpm": 25,
   "xtpm": 25.34,
   "fgm": 56,
   "xfgm": 55.25,
   "fga": 121
  },
  "Tidjane Salaün": {
   "gp": 29,
   "tpm": 37,
   "xtpm": 27.93,
   "fgm": 52,
   "xfgm": 43.91,
   "fga": 104
  },
  "Tim Hardaway Jr.": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 25.71,
   "fgm": 31,
   "xfgm": 40.88,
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
   "gp": 9,
   "tpm": 11,
   "xtpm": 8.99,
   "fgm": 35,
   "xfgm": 32.96,
   "fga": 71
  },
  "Tolu Smith": {
   "gp": 20,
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
   "xfgm": 7.6,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 33,
   "tpm": 101,
   "xtpm": 92.36,
   "fgm": 163,
   "xfgm": 159.74,
   "fga": 376
  },
  "Trae Young": {
   "gp": 34,
   "tpm": 80,
   "xtpm": 80.32,
   "fgm": 167,
   "xfgm": 174.58,
   "fga": 426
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
   "xfgm": 1.93,
   "fga": 5
  },
  "Tre Johnson": {
   "gp": 31,
   "tpm": 48,
   "xtpm": 53.42,
   "fgm": 95,
   "xfgm": 98.97,
   "fga": 250
  },
  "Tre Jones": {
   "gp": 33,
   "tpm": 10,
   "xtpm": 16.05,
   "fgm": 149,
   "xfgm": 158.39,
   "fga": 295
  },
  "Tre Mann": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 4.63,
   "fgm": 8,
   "xfgm": 11.19,
   "fga": 24
  },
  "Trendon Watford": {
   "gp": 22,
   "tpm": 10,
   "xtpm": 8.58,
   "fgm": 34,
   "xfgm": 35.46,
   "fga": 68
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.48,
   "fgm": 60,
   "xfgm": 52.13,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 35,
   "tpm": 46,
   "xtpm": 44.93,
   "fgm": 90,
   "xfgm": 86.63,
   "fga": 194
  },
  "Trey Murphy III": {
   "gp": 25,
   "tpm": 70,
   "xtpm": 63.45,
   "fgm": 137,
   "xfgm": 131.15,
   "fga": 300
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
   "gp": 31,
   "tpm": 100,
   "xtpm": 88.41,
   "fgm": 156,
   "xfgm": 138.82,
   "fga": 343
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.22,
   "fgm": 152,
   "xfgm": 138.43,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 9.61,
   "fgm": 17,
   "xfgm": 15.01,
   "fga": 37
  },
  "Tyler Herro": {
   "gp": 29,
   "tpm": 85,
   "xtpm": 76.47,
   "fgm": 205,
   "xfgm": 207.03,
   "fga": 471
  },
  "Tyler Kolek": {
   "gp": 28,
   "tpm": 14,
   "xtpm": 17.82,
   "fgm": 38,
   "xfgm": 43.89,
   "fga": 98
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
   "xtpm": 18.17,
   "fgm": 56,
   "xfgm": 47.65,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 33,
   "tpm": 71,
   "xtpm": 79.63,
   "fgm": 270,
   "xfgm": 266.49,
   "fga": 575
  },
  "Tyrese Proctor": {
   "gp": 29,
   "tpm": 31,
   "xtpm": 28.55,
   "fgm": 72,
   "xfgm": 70.47,
   "fga": 161
  },
  "Tyus Jones": {
   "gp": 23,
   "tpm": 4,
   "xtpm": 6.73,
   "fgm": 13,
   "xfgm": 18.26,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 33,
   "tpm": 52,
   "xtpm": 53.88,
   "fgm": 169,
   "xfgm": 179.66,
   "fga": 376
  },
  "Victor Wembanyama": {
   "gp": 32,
   "tpm": 69,
   "xtpm": 72.05,
   "fgm": 362,
   "xfgm": 342.04,
   "fga": 693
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
   "gp": 32,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 162,
   "xfgm": 152.1,
   "fga": 242
  },
  "Walter Clayton Jr.": {
   "gp": 30,
   "tpm": 35,
   "xtpm": 32.71,
   "fgm": 66,
   "xfgm": 64.17,
   "fga": 153
  },
  "Wendell Carter Jr.": {
   "gp": 32,
   "tpm": 32,
   "xtpm": 32.81,
   "fgm": 137,
   "xfgm": 125.29,
   "fga": 253
  },
  "Will Richard": {
   "gp": 31,
   "tpm": 25,
   "xtpm": 25.47,
   "fgm": 60,
   "xfgm": 60.91,
   "fga": 132
  },
  "Will Riley": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 18.98,
   "fgm": 62,
   "xfgm": 58.87,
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
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 33,
   "xfgm": 32.63,
   "fga": 57
  },
  "Yaxel Lendeborg": {
   "gp": 34,
   "tpm": 58,
   "xtpm": 62.61,
   "fgm": 226,
   "xfgm": 230.77,
   "fga": 495
  },
  "Yves Missi": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 50,
   "xfgm": 68.5,
   "fga": 113
  },
  "Zaccharie Risacher": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 38.51,
   "fgm": 122,
   "xfgm": 123.05,
   "fga": 252
  },
  "Zach Collins": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 12.13,
   "fgm": 32,
   "xfgm": 35.93,
   "fga": 76
  },
  "Zach Edey": {
   "gp": 29,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 102,
   "xfgm": 100.32,
   "fga": 173
  },
  "Zach LaVine": {
   "gp": 25,
   "tpm": 66,
   "xtpm": 59.82,
   "fgm": 166,
   "xfgm": 145.05,
   "fga": 338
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
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 4,
   "xfgm": 5.24,
   "fga": 10
  },
  "Ziaire Williams": {
   "gp": 31,
   "tpm": 47,
   "xtpm": 40.81,
   "fgm": 89,
   "xfgm": 77.93,
   "fga": 179
  },
  "Zion Williamson": {
   "gp": 31,
   "tpm": 15,
   "xtpm": 11.75,
   "fgm": 249,
   "xfgm": 253.4,
   "fga": 440
  },
  "Zuby Ejiofor": {
   "gp": 27,
   "tpm": 19,
   "xtpm": 20.06,
   "fgm": 64,
   "xfgm": 67.28,
   "fga": 132
  },
  "Zyon Pullin": {
   "gp": 20,
   "tpm": 4,
   "xtpm": 4.29,
   "fgm": 36,
   "xfgm": 34.3,
   "fga": 71
  }
 }
};
