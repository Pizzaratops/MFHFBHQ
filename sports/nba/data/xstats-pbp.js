// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-17 · Saison 2026-27 · Stand 2026-12-16
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Thu, 17 Dec 2026 11:41:25 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-16",
  "players": 499,
  "games": 395,
  "shots": 69134,
  "assetUpdated": "Thu, 17 Dec 2026 11:41:25 GMT",
  "zoneRates": {
   "C3": 0.3718,
   "AB3": 0.3537,
   "RA": 0.6578,
   "PAINT": 0.4389,
   "MID": 0.4055
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 23,
   "tpm": 25,
   "xtpm": 31.27,
   "fgm": 144,
   "xfgm": 167.2,
   "fga": 343
  },
  "AJ Green": {
   "gp": 27,
   "tpm": 50,
   "xtpm": 39.85,
   "fgm": 57,
   "xfgm": 46.05,
   "fga": 125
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
   "gp": 23,
   "tpm": 20,
   "xtpm": 26.78,
   "fgm": 80,
   "xfgm": 91.95,
   "fga": 187
  },
  "Aaron Nesmith": {
   "gp": 23,
   "tpm": 39,
   "xtpm": 43.6,
   "fgm": 90,
   "xfgm": 99.29,
   "fga": 226
  },
  "Aaron Wiggins": {
   "gp": 25,
   "tpm": 70,
   "xtpm": 62.17,
   "fgm": 135,
   "xfgm": 127.92,
   "fga": 305
  },
  "Ace Bailey": {
   "gp": 28,
   "tpm": 46,
   "xtpm": 54.62,
   "fgm": 159,
   "xfgm": 149.25,
   "fga": 337
  },
  "Aday Mara": {
   "gp": 21,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 101,
   "xfgm": 94.12,
   "fga": 160
  },
  "Adem Bona": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 25,
   "xfgm": 31.66,
   "fga": 52
  },
  "Adou Thiero": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 1.12,
   "fgm": 7,
   "xfgm": 11.2,
   "fga": 19
  },
  "Ajay Mitchell": {
   "gp": 24,
   "tpm": 25,
   "xtpm": 26.36,
   "fgm": 164,
   "xfgm": 165.49,
   "fga": 338
  },
  "Al Horford": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 25.29,
   "fgm": 36,
   "xfgm": 44.84,
   "fga": 108
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.32,
   "fgm": 57,
   "xfgm": 53.01,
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
   "gp": 13,
   "tpm": 2,
   "xtpm": 3.59,
   "fgm": 7,
   "xfgm": 9.04,
   "fga": 19
  },
  "Alex Sarr": {
   "gp": 26,
   "tpm": 29,
   "xtpm": 30.95,
   "fgm": 103,
   "xfgm": 99.0,
   "fga": 206
  },
  "Alijah Martin": {
   "gp": 24,
   "tpm": 17,
   "xtpm": 13.98,
   "fgm": 42,
   "xfgm": 38.54,
   "fga": 79
  },
  "Allen Graves": {
   "gp": 26,
   "tpm": 23,
   "xtpm": 24.31,
   "fgm": 57,
   "xfgm": 60.83,
   "fga": 133
  },
  "Alperen Sengun": {
   "gp": 24,
   "tpm": 21,
   "xtpm": 18.86,
   "fgm": 203,
   "xfgm": 193.41,
   "fga": 359
  },
  "Alpha Diallo": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.49,
   "fgm": 6,
   "xfgm": 7.72,
   "fga": 16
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
   "gp": 26,
   "tpm": 14,
   "xtpm": 12.19,
   "fgm": 175,
   "xfgm": 166.22,
   "fga": 299
  },
  "Andre Drummond": {
   "gp": 21,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.63,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 39.76,
   "fgm": 101,
   "xfgm": 107.16,
   "fga": 249
  },
  "Andrew Wiggins": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 35.01,
   "fgm": 74,
   "xfgm": 79.02,
   "fga": 184
  },
  "Anfernee Simons": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 55.36,
   "fgm": 92,
   "xfgm": 90.48,
   "fga": 224
  },
  "Anthony Black": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 31.36,
   "fgm": 96,
   "xfgm": 100.58,
   "fga": 221
  },
  "Anthony Davis": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.03,
   "fgm": 226,
   "xfgm": 218.8,
   "fga": 434
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.99,
   "fgm": 50,
   "xfgm": 46.5,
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
   "gp": 25,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 118,
   "xfgm": 124.37,
   "fga": 215
  },
  "Austin Reaves": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 46.83,
   "fgm": 168,
   "xfgm": 154.66,
   "fga": 345
  },
  "Ayo Dosunmu": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 51.01,
   "fgm": 202,
   "xfgm": 195.59,
   "fga": 397
  },
  "Baba Miller": {
   "gp": 20,
   "tpm": 4,
   "xtpm": 4.26,
   "fgm": 25,
   "xfgm": 22.47,
   "fga": 44
  },
  "Bam Adebayo": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 30.45,
   "fgm": 175,
   "xfgm": 158.01,
   "fga": 333
  },
  "Baylor Scheierman": {
   "gp": 27,
   "tpm": 39,
   "xtpm": 33.57,
   "fgm": 64,
   "xfgm": 60.51,
   "fga": 149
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
   "xtpm": 0.71,
   "fgm": 1,
   "xfgm": 1.37,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.59,
   "fgm": 23,
   "xfgm": 30.85,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 26,
   "tpm": 51,
   "xtpm": 40.5,
   "fgm": 79,
   "xfgm": 69.91,
   "fga": 168
  },
  "Bilal Coulibaly": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 25.9,
   "fgm": 62,
   "xfgm": 67.43,
   "fga": 141
  },
  "Blake Wesley": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 0,
   "xfgm": 2.02,
   "fga": 4
  },
  "Bobby Portis Jr.": {
   "gp": 26,
   "tpm": 36,
   "xtpm": 37.56,
   "fgm": 73,
   "xfgm": 79.78,
   "fga": 189
  },
  "Bogdan Bogdanović": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 22.54,
   "fgm": 38,
   "xfgm": 32.77,
   "fga": 86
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
   "gp": 27,
   "tpm": 72,
   "xtpm": 57.85,
   "fgm": 119,
   "xfgm": 108.17,
   "fga": 254
  },
  "Braden Smith": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 7.5,
   "fgm": 26,
   "xfgm": 28.48,
   "fga": 64
  },
  "Branden Carlson": {
   "gp": 18,
   "tpm": 3,
   "xtpm": 7.16,
   "fgm": 14,
   "xfgm": 16.78,
   "fga": 36
  },
  "Brandin Podziemski": {
   "gp": 24,
   "tpm": 65,
   "xtpm": 57.29,
   "fgm": 137,
   "xfgm": 117.33,
   "fga": 283
  },
  "Brandon Ingram": {
   "gp": 9,
   "tpm": 12,
   "xtpm": 14.93,
   "fgm": 57,
   "xfgm": 58.97,
   "fga": 140
  },
  "Brandon Miller": {
   "gp": 23,
   "tpm": 62,
   "xtpm": 78.83,
   "fgm": 159,
   "xfgm": 180.66,
   "fga": 432
  },
  "Brandon Williams": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 17.37,
   "fgm": 69,
   "xfgm": 73.45,
   "fga": 159
  },
  "Brayden Burries": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 36.3,
   "fgm": 121,
   "xfgm": 122.75,
   "fga": 267
  },
  "Brice Sensabaugh": {
   "gp": 28,
   "tpm": 58,
   "xtpm": 49.01,
   "fgm": 127,
   "xfgm": 111.21,
   "fga": 270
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
   "gp": 25,
   "tpm": 39,
   "xtpm": 36.21,
   "fgm": 119,
   "xfgm": 108.97,
   "fga": 240
  },
  "Brooks Barnhizer": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 8,
   "xfgm": 8.62,
   "fga": 15
  },
  "Bruce Thornton": {
   "gp": 15,
   "tpm": 5,
   "xtpm": 4.26,
   "fgm": 12,
   "xfgm": 9.9,
   "fga": 24
  },
  "Bryce Hopkins": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 15,
   "xfgm": 15.67,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 15,
   "tpm": 13,
   "xtpm": 10.38,
   "fgm": 30,
   "xfgm": 25.48,
   "fga": 56
  },
  "Bub Carrington": {
   "gp": 21,
   "tpm": 25,
   "xtpm": 19.97,
   "fgm": 29,
   "xfgm": 29.58,
   "fga": 76
  },
  "Buddy Hield": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 46.76,
   "fgm": 95,
   "xfgm": 77.86,
   "fga": 185
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.13,
   "fgm": 74,
   "xfgm": 75.27,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.65,
   "fgm": 128,
   "xfgm": 125.14,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 3.54,
   "fgm": 2,
   "xfgm": 4.41,
   "fga": 12
  },
  "Caleb Martin": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 18.59,
   "fgm": 45,
   "xfgm": 39.59,
   "fga": 93
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.29,
   "fgm": 68,
   "xfgm": 75.21,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.2,
   "fgm": 4,
   "xfgm": 7.81,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 45.03,
   "fgm": 130,
   "xfgm": 105.24,
   "fga": 256
  },
  "Cam Thomas": {
   "gp": 7,
   "tpm": 7,
   "xtpm": 6.4,
   "fgm": 21,
   "xfgm": 20.53,
   "fga": 47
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
   "xtpm": 31.92,
   "fgm": 88,
   "xfgm": 97.71,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.6,
   "fgm": 8,
   "xfgm": 8.07,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 21,
   "tpm": 42,
   "xtpm": 43.2,
   "fgm": 91,
   "xfgm": 90.36,
   "fga": 207
  },
  "Caris LeVert": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.18,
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
   "gp": 27,
   "tpm": 27,
   "xtpm": 29.07,
   "fgm": 38,
   "xfgm": 42.41,
   "fga": 103
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.57,
   "fgm": 8,
   "xfgm": 9.28,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 27,
   "tpm": 67,
   "xtpm": 60.01,
   "fgm": 172,
   "xfgm": 159.46,
   "fga": 360
  },
  "Chaney Johnson": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 9.68,
   "fgm": 22,
   "xfgm": 27.56,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 95,
   "xfgm": 82.13,
   "fga": 147
  },
  "Chaz Lanier": {
   "gp": 15,
   "tpm": 16,
   "xtpm": 11.45,
   "fgm": 22,
   "xfgm": 15.95,
   "fga": 41
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 11,
   "xfgm": 14.61,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.95,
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
   "gp": 10,
   "tpm": 10,
   "xtpm": 11.78,
   "fgm": 13,
   "xfgm": 15.04,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 24,
   "tpm": 35,
   "xtpm": 31.96,
   "fgm": 62,
   "xfgm": 55.39,
   "fga": 137
  },
  "Christian Braun": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 37.57,
   "fgm": 115,
   "xfgm": 110.89,
   "fga": 229
  },
  "Clint Capela": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 13.6,
   "fga": 22
  },
  "Coby White": {
   "gp": 18,
   "tpm": 43,
   "xtpm": 44.64,
   "fgm": 108,
   "xfgm": 118.27,
   "fga": 264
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
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 4.61,
   "fga": 8
  },
  "Collin Gillespie": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 54.65,
   "fgm": 92,
   "xfgm": 85.05,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 12.1,
   "fgm": 71,
   "xfgm": 80.21,
   "fga": 152
  },
  "Collin Sexton": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 30.65,
   "fgm": 90,
   "xfgm": 93.66,
   "fga": 202
  },
  "Cooper Flagg": {
   "gp": 24,
   "tpm": 36,
   "xtpm": 42.96,
   "fgm": 208,
   "xfgm": 206.08,
   "fga": 434
  },
  "Corey Kispert": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 28.37,
   "fgm": 57,
   "xfgm": 51.18,
   "fga": 118
  },
  "Cormac Ryan": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 1.45,
   "fgm": 4,
   "xfgm": 2.11,
   "fga": 5
  },
  "Craig Porter Jr.": {
   "gp": 17,
   "tpm": 2,
   "xtpm": 2.51,
   "fgm": 14,
   "xfgm": 13.63,
   "fga": 27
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
   "gp": 17,
   "tpm": 10,
   "xtpm": 11.37,
   "fgm": 17,
   "xfgm": 17.95,
   "fga": 44
  },
  "Dailyn Swain": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.54,
   "fgm": 11,
   "xfgm": 12.28,
   "fga": 26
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
   "gp": 7,
   "tpm": 4,
   "xtpm": 3.59,
   "fgm": 8,
   "xfgm": 6.66,
   "fga": 15
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.12,
   "fgm": 106,
   "xfgm": 114.3,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 3.57,
   "fgm": 103,
   "xfgm": 88.56,
   "fga": 152
  },
  "Daniss Jenkins": {
   "gp": 26,
   "tpm": 61,
   "xtpm": 54.25,
   "fgm": 137,
   "xfgm": 134.34,
   "fga": 312
  },
  "Danny Wolf": {
   "gp": 21,
   "tpm": 46,
   "xtpm": 32.51,
   "fgm": 66,
   "xfgm": 63.0,
   "fga": 142
  },
  "Darius Acuff Jr.": {
   "gp": 25,
   "tpm": 74,
   "xtpm": 79.99,
   "fgm": 229,
   "xfgm": 244.67,
   "fga": 568
  },
  "Darius Garland": {
   "gp": 25,
   "tpm": 60,
   "xtpm": 55.94,
   "fgm": 176,
   "xfgm": 161.94,
   "fga": 374
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.06,
   "fgm": 146,
   "xfgm": 153.09,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 2,
   "xfgm": 5.33,
   "fga": 12
  },
  "Davion Mitchell": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 47.61,
   "fgm": 152,
   "xfgm": 145.13,
   "fga": 306
  },
  "Day'Ron Sharpe": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 8.63,
   "fgm": 91,
   "xfgm": 97.41,
   "fga": 167
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.68,
   "fgm": 94,
   "xfgm": 93.3,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 23,
   "tpm": 49,
   "xtpm": 44.8,
   "fgm": 117,
   "xfgm": 113.46,
   "fga": 265
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.41,
   "fgm": 77,
   "xfgm": 81.11,
   "fga": 199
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
   "gp": 22,
   "tpm": 4,
   "xtpm": 9.02,
   "fgm": 75,
   "xfgm": 77.3,
   "fga": 173
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.24,
   "fgm": 24,
   "xfgm": 25.83,
   "fga": 59
  },
  "Deandre Ayton": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 33.52,
   "fga": 56
  },
  "Dejounte Murray": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 12.52,
   "fgm": 58,
   "xfgm": 66.17,
   "fga": 136
  },
  "Deni Avdija": {
   "gp": 24,
   "tpm": 53,
   "xtpm": 48.94,
   "fgm": 189,
   "xfgm": 189.41,
   "fga": 383
  },
  "Dennis Schröder": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 15.28,
   "fgm": 39,
   "xfgm": 51.48,
   "fga": 110
  },
  "Derik Queen": {
   "gp": 28,
   "tpm": 13,
   "xtpm": 12.45,
   "fgm": 119,
   "xfgm": 127.01,
   "fga": 238
  },
  "Derrick Jones Jr.": {
   "gp": 24,
   "tpm": 36,
   "xtpm": 29.61,
   "fgm": 95,
   "xfgm": 86.75,
   "fga": 177
  },
  "Derrick White": {
   "gp": 25,
   "tpm": 50,
   "xtpm": 53.29,
   "fgm": 124,
   "xfgm": 124.75,
   "fga": 295
  },
  "Desmond Bane": {
   "gp": 24,
   "tpm": 102,
   "xtpm": 82.14,
   "fgm": 149,
   "xfgm": 137.74,
   "fga": 340
  },
  "Devin Booker": {
   "gp": 26,
   "tpm": 53,
   "xtpm": 56.67,
   "fgm": 220,
   "xfgm": 203.4,
   "fga": 477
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
   "gp": 26,
   "tpm": 48,
   "xtpm": 48.13,
   "fgm": 108,
   "xfgm": 110.43,
   "fga": 258
  },
  "Dillon Brooks": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 45.44,
   "fgm": 177,
   "xfgm": 158.79,
   "fga": 364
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
   "gp": 24,
   "tpm": 5,
   "xtpm": 5.32,
   "fgm": 126,
   "xfgm": 116.48,
   "fga": 212
  },
  "Dominick Barlow": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 1.82,
   "fgm": 41,
   "xfgm": 37.09,
   "fga": 62
  },
  "Donovan Clingan": {
   "gp": 26,
   "tpm": 22,
   "xtpm": 22.66,
   "fgm": 122,
   "xfgm": 115.79,
   "fga": 215
  },
  "Donovan Mitchell": {
   "gp": 26,
   "tpm": 67,
   "xtpm": 66.71,
   "fgm": 238,
   "xfgm": 226.38,
   "fga": 488
  },
  "Dorian Finney-Smith": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 2.16,
   "fgm": 2,
   "xfgm": 2.82,
   "fga": 7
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
   "xtpm": 15.32,
   "fgm": 32,
   "xfgm": 37.99,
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
   "gp": 12,
   "tpm": 4,
   "xtpm": 4.63,
   "fgm": 6,
   "xfgm": 10.12,
   "fga": 23
  },
  "Duncan Robinson": {
   "gp": 19,
   "tpm": 61,
   "xtpm": 57.94,
   "fgm": 89,
   "xfgm": 84.73,
   "fga": 214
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
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 23,
   "xfgm": 22.5,
   "fga": 39
  },
  "Dylan Harper": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 26.23,
   "fgm": 158,
   "xfgm": 151.04,
   "fga": 300
  },
  "Dyson Daniels": {
   "gp": 25,
   "tpm": 9,
   "xtpm": 14.59,
   "fgm": 101,
   "xfgm": 106.68,
   "fga": 208
  },
  "Ebuka Okorie": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 3.54,
   "fgm": 16,
   "xfgm": 18.73,
   "fga": 40
  },
  "Egor Dëmin": {
   "gp": 20,
   "tpm": 35,
   "xtpm": 41.51,
   "fgm": 64,
   "xfgm": 77.87,
   "fga": 181
  },
  "Elijah Harkless": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 4.65,
   "fgm": 10,
   "xfgm": 17.05,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 25,
   "tpm": 29,
   "xtpm": 30.16,
   "fgm": 48,
   "xfgm": 47.47,
   "fga": 121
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
   "gp": 16,
   "tpm": 29,
   "xtpm": 20.92,
   "fgm": 101,
   "xfgm": 91.6,
   "fga": 182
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
   "xtpm": 36.67,
   "fgm": 212,
   "xfgm": 213.96,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 22,
   "tpm": 57,
   "xtpm": 53.89,
   "fgm": 95,
   "xfgm": 88.08,
   "fga": 226
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.07,
   "fgm": 27,
   "xfgm": 33.41,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 8,
   "tpm": 8,
   "xtpm": 9.21,
   "fgm": 13,
   "xfgm": 16.51,
   "fga": 42
  },
  "Gary Payton II": {
   "gp": 23,
   "tpm": 8,
   "xtpm": 13.59,
   "fgm": 45,
   "xfgm": 46.26,
   "fga": 94
  },
  "Gary Trent Jr.": {
   "gp": 11,
   "tpm": 12,
   "xtpm": 12.08,
   "fgm": 19,
   "xfgm": 21.35,
   "fga": 52
  },
  "Georges Niang": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 37.52,
   "fgm": 64,
   "xfgm": 70.11,
   "fga": 169
  },
  "Giannis Antetokounmpo": {
   "gp": 24,
   "tpm": 12,
   "xtpm": 16.62,
   "fgm": 255,
   "xfgm": 233.71,
   "fga": 423
  },
  "Goga Bitadze": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 53,
   "xfgm": 54.45,
   "fga": 87
  },
  "Gradey Dick": {
   "gp": 18,
   "tpm": 13,
   "xtpm": 9.29,
   "fgm": 46,
   "xfgm": 46.0,
   "fga": 89
  },
  "Graham Ike": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 4.26,
   "fgm": 20,
   "xfgm": 23.53,
   "fga": 46
  },
  "Grant Nelson": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 12,
   "xfgm": 11.86,
   "fga": 20
  },
  "Grant Williams": {
   "gp": 12,
   "tpm": 20,
   "xtpm": 20.82,
   "fgm": 33,
   "xfgm": 31.99,
   "fga": 79
  },
  "Grayson Allen": {
   "gp": 21,
   "tpm": 62,
   "xtpm": 50.02,
   "fgm": 86,
   "xfgm": 77.84,
   "fga": 194
  },
  "Gui Santos": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 22.09,
   "fgm": 62,
   "xfgm": 64.42,
   "fga": 137
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.35,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 22.2,
   "fgm": 36,
   "xfgm": 42.82,
   "fga": 97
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
   "gp": 26,
   "tpm": 25,
   "xtpm": 29.59,
   "fgm": 59,
   "xfgm": 82.98,
   "fga": 178
  },
  "Hugo González": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 18.74,
   "fgm": 38,
   "xfgm": 39.98,
   "fga": 88
  },
  "Immanuel Quickley": {
   "gp": 23,
   "tpm": 55,
   "xtpm": 59.04,
   "fgm": 129,
   "xfgm": 131.9,
   "fga": 322
  },
  "Isaac Jones": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 2,
   "xfgm": 2.35,
   "fga": 4
  },
  "Isaac Okoro": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 29.44,
   "fgm": 69,
   "xfgm": 75.71,
   "fga": 155
  },
  "Isaiah Collier": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 7.48,
   "fgm": 42,
   "xfgm": 41.76,
   "fga": 89
  },
  "Isaiah Crawford": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 4.65,
   "fgm": 11,
   "xfgm": 10.35,
   "fga": 23
  },
  "Isaiah Evans": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.88,
   "fgm": 2,
   "xfgm": 5.3,
   "fga": 12
  },
  "Isaiah Hartenstein": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.45,
   "fgm": 82,
   "xfgm": 86.2,
   "fga": 156
  },
  "Isaiah Jackson": {
   "gp": 24,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 79,
   "xfgm": 75.28,
   "fga": 129
  },
  "Isaiah Joe": {
   "gp": 15,
   "tpm": 43,
   "xtpm": 39.85,
   "fgm": 69,
   "xfgm": 62.6,
   "fga": 158
  },
  "Isaiah Stewart": {
   "gp": 22,
   "tpm": 20,
   "xtpm": 18.87,
   "fgm": 92,
   "xfgm": 86.41,
   "fga": 170
  },
  "Ivica Zubac": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 99,
   "xfgm": 101.54,
   "fga": 174
  },
  "Ja Morant": {
   "gp": 11,
   "tpm": 18,
   "xtpm": 18.82,
   "fgm": 75,
   "xfgm": 75.84,
   "fga": 163
  },
  "Ja'Kobe Walter": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 58.68,
   "fgm": 92,
   "xfgm": 100.68,
   "fga": 242
  },
  "Ja'Kobi Gillespie": {
   "gp": 8,
   "tpm": 8,
   "xtpm": 6.72,
   "fgm": 10,
   "xfgm": 9.13,
   "fga": 23
  },
  "Jabari Smith Jr.": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 54.44,
   "fgm": 146,
   "xfgm": 140.18,
   "fga": 312
  },
  "Jabari Walker": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 14.28,
   "fgm": 50,
   "xfgm": 55.5,
   "fga": 104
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
   "xtpm": 3.89,
   "fgm": 2,
   "xfgm": 4.74,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 40.97,
   "fgm": 189,
   "xfgm": 168.41,
   "fga": 357
  },
  "Jae'Sean Tate": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 4,
   "xfgm": 6.61,
   "fga": 12
  },
  "Jahmai Mashack": {
   "gp": 17,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 6,
   "xfgm": 11.15,
   "fga": 22
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.69,
   "fgm": 130,
   "xfgm": 129.19,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 21.78,
   "fgm": 62,
   "xfgm": 66.88,
   "fga": 136
  },
  "Jakob Poeltl": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 111,
   "xfgm": 103.02,
   "fga": 186
  },
  "Jalen Brunson": {
   "gp": 27,
   "tpm": 66,
   "xtpm": 65.58,
   "fgm": 242,
   "xfgm": 250.72,
   "fga": 567
  },
  "Jalen Duren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 0.73,
   "fgm": 13,
   "xfgm": 13.41,
   "fga": 25
  },
  "Jalen Green": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 37.71,
   "fgm": 125,
   "xfgm": 141.02,
   "fga": 298
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.06,
   "fgm": 153,
   "xfgm": 160.32,
   "fga": 323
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
   "gp": 23,
   "tpm": 10,
   "xtpm": 8.88,
   "fgm": 36,
   "xfgm": 35.25,
   "fga": 69
  },
  "Jalen Smith": {
   "gp": 23,
   "tpm": 47,
   "xtpm": 45.64,
   "fgm": 110,
   "xfgm": 102.71,
   "fga": 222
  },
  "Jalen Suggs": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 30.26,
   "fgm": 63,
   "xfgm": 73.59,
   "fga": 170
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 15,
   "xfgm": 19.13,
   "fga": 39
  },
  "Jalen Wilson": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 0,
   "xfgm": 0.35,
   "fga": 1
  },
  "Jamal Cain": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 15.02,
   "fgm": 26,
   "xfgm": 26.83,
   "fga": 67
  },
  "Jamal Murray": {
   "gp": 23,
   "tpm": 71,
   "xtpm": 56.83,
   "fgm": 197,
   "xfgm": 172.67,
   "fga": 390
  },
  "Jamal Shead": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 28.8,
   "fgm": 68,
   "xfgm": 80.47,
   "fga": 180
  },
  "Jamaree Bouyea": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 13,
   "xfgm": 9.79,
   "fga": 19
  },
  "James Harden": {
   "gp": 25,
   "tpm": 72,
   "xtpm": 64.54,
   "fgm": 136,
   "xfgm": 144.76,
   "fga": 331
  },
  "James Wiseman": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 23,
   "xfgm": 22.77,
   "fga": 38
  },
  "Jamison Battle": {
   "gp": 25,
   "tpm": 53,
   "xtpm": 44.24,
   "fgm": 86,
   "xfgm": 72.87,
   "fga": 175
  },
  "Jarace Walker": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 20.62,
   "fgm": 38,
   "xfgm": 50.94,
   "fga": 112
  },
  "Jared McCain": {
   "gp": 26,
   "tpm": 59,
   "xtpm": 62.78,
   "fgm": 139,
   "xfgm": 141.02,
   "fga": 322
  },
  "Jaren Jackson Jr.": {
   "gp": 6,
   "tpm": 7,
   "xtpm": 6.4,
   "fgm": 33,
   "xfgm": 32.01,
   "fga": 70
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.23,
   "fgm": 16,
   "xfgm": 20.79,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.5,
   "fga": 19
  },
  "Jarrett Allen": {
   "gp": 24,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 121,
   "xfgm": 112.03,
   "fga": 189
  },
  "Jase Richardson": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 12.9,
   "fgm": 32,
   "xfgm": 39.59,
   "fga": 88
  },
  "Javon Small": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 23.06,
   "fgm": 60,
   "xfgm": 63.29,
   "fga": 143
  },
  "Javonte Green": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 29.22,
   "fgm": 50,
   "xfgm": 51.52,
   "fga": 119
  },
  "Jaxson Hayes": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 88,
   "xfgm": 74.67,
   "fga": 132
  },
  "Jay Huff": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.34,
   "fgm": 54,
   "xfgm": 47.41,
   "fga": 100
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.37,
   "fgm": 127,
   "xfgm": 122.94,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 10.16,
   "fgm": 20,
   "xfgm": 20.0,
   "fga": 47
  },
  "Jaylen Wells": {
   "gp": 28,
   "tpm": 54,
   "xtpm": 47.69,
   "fgm": 105,
   "xfgm": 93.26,
   "fga": 220
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.27,
   "fgm": 16,
   "xfgm": 16.41,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 12.54,
   "fgm": 8,
   "xfgm": 16.68,
   "fga": 42
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.46,
   "fgm": 41,
   "xfgm": 53.71,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 15,
   "tpm": 17,
   "xtpm": 17.18,
   "fgm": 24,
   "xfgm": 26.1,
   "fga": 63
  },
  "Jayson Tatum": {
   "gp": 24,
   "tpm": 71,
   "xtpm": 73.42,
   "fgm": 209,
   "xfgm": 218.04,
   "fga": 486
  },
  "Jerami Grant": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 25.96,
   "fgm": 66,
   "xfgm": 65.42,
   "fga": 144
  },
  "Jeremiah Fears": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 40.1,
   "fgm": 156,
   "xfgm": 188.45,
   "fga": 384
  },
  "Jericho Sims": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 7,
   "xfgm": 10.46,
   "fga": 18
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
   "gp": 20,
   "tpm": 26,
   "xtpm": 23.54,
   "fgm": 33,
   "xfgm": 30.87,
   "fga": 81
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.15,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 12,
   "tpm": 11,
   "xtpm": 10.35,
   "fgm": 32,
   "xfgm": 30.27,
   "fga": 62
  },
  "Joel Embiid": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 19.47,
   "fgm": 119,
   "xfgm": 141.69,
   "fga": 297
  },
  "John Collins": {
   "gp": 26,
   "tpm": 43,
   "xtpm": 34.67,
   "fgm": 118,
   "xfgm": 113.36,
   "fga": 234
  },
  "John Tonje": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.28,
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
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 4,
   "xfgm": 4.45,
   "fga": 8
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
   "gp": 27,
   "tpm": 45,
   "xtpm": 41.92,
   "fgm": 136,
   "xfgm": 151.75,
   "fga": 307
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
   "xtpm": 5.01,
   "fgm": 27,
   "xfgm": 27.35,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 34.58,
   "fgm": 61,
   "xfgm": 65.97,
   "fga": 154
  },
  "Jordan Hawkins": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 22.76,
   "fgm": 40,
   "xfgm": 38.26,
   "fga": 95
  },
  "Jordan McLaughlin": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.55,
   "fgm": 23,
   "xfgm": 25.76,
   "fga": 53
  },
  "Jordan Poole": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 35.48,
   "fgm": 70,
   "xfgm": 72.53,
   "fga": 166
  },
  "Jordan Walsh": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 22.65,
   "fgm": 54,
   "xfgm": 51.52,
   "fga": 110
  },
  "Jose Alvarado": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 13.92,
   "fgm": 28,
   "xfgm": 26.43,
   "fga": 63
  },
  "Josh Dix": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 9.25,
   "fgm": 13,
   "xfgm": 17.74,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 33.66,
   "fgm": 100,
   "xfgm": 113.11,
   "fga": 237
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.15,
   "fgm": 32,
   "xfgm": 32.22,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 22,
   "tpm": 33,
   "xtpm": 35.31,
   "fgm": 67,
   "xfgm": 76.76,
   "fga": 172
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
   "gp": 27,
   "tpm": 15,
   "xtpm": 20.15,
   "fgm": 30,
   "xfgm": 40.71,
   "fga": 96
  },
  "Joshua Jefferson": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 0,
   "xfgm": 1.82,
   "fga": 4
  },
  "Jrue Holiday": {
   "gp": 22,
   "tpm": 52,
   "xtpm": 45.97,
   "fgm": 104,
   "xfgm": 104.77,
   "fga": 235
  },
  "Julian Champagnie": {
   "gp": 28,
   "tpm": 71,
   "xtpm": 68.07,
   "fgm": 95,
   "xfgm": 91.43,
   "fga": 232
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
   "gp": 8,
   "tpm": 13,
   "xtpm": 13.89,
   "fgm": 30,
   "xfgm": 28.2,
   "fga": 68
  },
  "Julius Randle": {
   "gp": 26,
   "tpm": 45,
   "xtpm": 46.85,
   "fgm": 201,
   "xfgm": 195.08,
   "fga": 410
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.49,
   "fgm": 12,
   "xfgm": 10.83,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.84,
   "fgm": 15,
   "xfgm": 14.53,
   "fga": 34
  },
  "Jusuf Nurkić": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 4.6,
   "fgm": 27,
   "xfgm": 23.46,
   "fga": 47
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
   "gp": 25,
   "tpm": 45,
   "xtpm": 41.77,
   "fgm": 191,
   "xfgm": 177.6,
   "fga": 350
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.46,
   "fgm": 42,
   "xfgm": 40.07,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 22.06,
   "fgm": 49,
   "xfgm": 51.41,
   "fga": 111
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.95,
   "fgm": 12,
   "xfgm": 17.19,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 35.8,
   "fgm": 70,
   "xfgm": 89.52,
   "fga": 208
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.33,
   "fgm": 73,
   "xfgm": 77.57,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 28,
   "tpm": 25,
   "xtpm": 29.08,
   "fgm": 115,
   "xfgm": 129.57,
   "fga": 248
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.84,
   "fgm": 75,
   "xfgm": 86.15,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 24,
   "tpm": 42,
   "xtpm": 40.49,
   "fgm": 115,
   "xfgm": 107.95,
   "fga": 232
  },
  "Kenrich Williams": {
   "gp": 26,
   "tpm": 41,
   "xtpm": 36.93,
   "fgm": 80,
   "xfgm": 83.75,
   "fga": 185
  },
  "Kentavious Caldwell-Pope": {
   "gp": 27,
   "tpm": 38,
   "xtpm": 31.04,
   "fgm": 59,
   "xfgm": 54.12,
   "fga": 134
  },
  "Keon Ellis": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 26.69,
   "fgm": 35,
   "xfgm": 42.6,
   "fga": 105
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
   "gp": 27,
   "tpm": 45,
   "xtpm": 39.85,
   "fgm": 192,
   "xfgm": 163.98,
   "fga": 378
  },
  "Kevin Huerter": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 39.46,
   "fgm": 94,
   "xfgm": 94.75,
   "fga": 219
  },
  "Kevin Porter Jr.": {
   "gp": 6,
   "tpm": 7,
   "xtpm": 5.32,
   "fgm": 22,
   "xfgm": 18.09,
   "fga": 42
  },
  "Kevon Looney": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.23,
   "fga": 9
  },
  "Keyonte George": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 63.81,
   "fgm": 183,
   "xfgm": 173.88,
   "fga": 405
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
   "gp": 26,
   "tpm": 2,
   "xtpm": 3.22,
   "fgm": 79,
   "xfgm": 74.46,
   "fga": 128
  },
  "Khris Middleton": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 10.03,
   "fgm": 23,
   "xfgm": 21.41,
   "fga": 53
  },
  "Kingston Flemings": {
   "gp": 21,
   "tpm": 11,
   "xtpm": 13.14,
   "fgm": 64,
   "xfgm": 71.83,
   "fga": 144
  },
  "Klay Thompson": {
   "gp": 25,
   "tpm": 90,
   "xtpm": 80.85,
   "fgm": 119,
   "xfgm": 110.06,
   "fga": 288
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.91,
   "fga": 25
  },
  "Kobe Brown": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 4.28,
   "fgm": 12,
   "xfgm": 11.52,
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
   "gp": 24,
   "tpm": 31,
   "xtpm": 29.48,
   "fgm": 52,
   "xfgm": 56.38,
   "fga": 134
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
   "gp": 25,
   "tpm": 14,
   "xtpm": 18.17,
   "fgm": 59,
   "xfgm": 65.54,
   "fga": 134
  },
  "Kris Murray": {
   "gp": 24,
   "tpm": 11,
   "xtpm": 19.4,
   "fgm": 44,
   "xfgm": 45.71,
   "fga": 94
  },
  "Kyle Anderson": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 11.34,
   "fga": 23
  },
  "Kyle Filipowski": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.25,
   "fgm": 35,
   "xfgm": 36.89,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 23,
   "tpm": 41,
   "xtpm": 43.14,
   "fgm": 109,
   "xfgm": 113.31,
   "fga": 241
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.61,
   "fgm": 138,
   "xfgm": 140.14,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 59.04,
   "fgm": 170,
   "xfgm": 165.67,
   "fga": 365
  },
  "LJ Cryer": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 23.06,
   "fgm": 36,
   "xfgm": 34.71,
   "fga": 90
  },
  "LaMelo Ball": {
   "gp": 21,
   "tpm": 75,
   "xtpm": 71.7,
   "fgm": 136,
   "xfgm": 139.9,
   "fga": 335
  },
  "Labaron Philon Jr.": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.8,
   "fgm": 28,
   "xfgm": 26.28,
   "fga": 62
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.44,
   "fgm": 104,
   "xfgm": 90.89,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 17.66,
   "fgm": 37,
   "xfgm": 34.26,
   "fga": 76
  },
  "Lauri Markkanen": {
   "gp": 12,
   "tpm": 39,
   "xtpm": 36.89,
   "fgm": 64,
   "xfgm": 68.3,
   "fga": 164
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
   "gp": 21,
   "tpm": 34,
   "xtpm": 31.27,
   "fgm": 140,
   "xfgm": 135.5,
   "fga": 276
  },
  "Leaky Black": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 17.9,
   "fgm": 27,
   "xfgm": 30.27,
   "fga": 73
  },
  "Leonard Miller": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 12.15,
   "fgm": 29,
   "xfgm": 34.23,
   "fga": 69
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.4,
   "fgm": 9,
   "xfgm": 14.01,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 23,
   "tpm": 37,
   "xtpm": 38.33,
   "fgm": 73,
   "xfgm": 87.28,
   "fga": 190
  },
  "Luka Dončić": {
   "gp": 22,
   "tpm": 104,
   "xtpm": 102.42,
   "fgm": 254,
   "xfgm": 231.54,
   "fga": 559
  },
  "Luka Garza": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 20.01,
   "fgm": 49,
   "xfgm": 49.18,
   "fga": 108
  },
  "Luke Kennard": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 30.23,
   "fgm": 56,
   "xfgm": 45.29,
   "fga": 118
  },
  "Luke Kornet": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 38.34,
   "fga": 62
  },
  "Malachi Smith": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.49,
   "fgm": 9,
   "xfgm": 7.73,
   "fga": 17
  },
  "Malevy Leons": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 5,
   "xfgm": 9.62,
   "fga": 19
  },
  "Malik Dia": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 2.62,
   "fga": 6
  },
  "Malik Monk": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 25.19,
   "fgm": 54,
   "xfgm": 59.04,
   "fga": 139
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
   "gp": 14,
   "tpm": 10,
   "xtpm": 12.17,
   "fgm": 23,
   "xfgm": 22.4,
   "fga": 56
  },
  "Marcus Smart": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 30.71,
   "fgm": 46,
   "xfgm": 54.79,
   "fga": 134
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.9,
   "fgm": 76,
   "xfgm": 79.74,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 6.42,
   "fgm": 58,
   "xfgm": 56.95,
   "fga": 107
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
   "gp": 26,
   "tpm": 54,
   "xtpm": 53.49,
   "fgm": 135,
   "xfgm": 139.19,
   "fga": 295
  },
  "Matisse Thybulle": {
   "gp": 26,
   "tpm": 38,
   "xtpm": 37.89,
   "fgm": 65,
   "xfgm": 60.26,
   "fga": 146
  },
  "Max Christie": {
   "gp": 22,
   "tpm": 29,
   "xtpm": 30.37,
   "fgm": 46,
   "xfgm": 47.19,
   "fga": 115
  },
  "Max Strus": {
   "gp": 19,
   "tpm": 34,
   "xtpm": 34.83,
   "fgm": 45,
   "xfgm": 57.35,
   "fga": 137
  },
  "Maxime Raynaud": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 20,
   "xfgm": 15.56,
   "fga": 31
  },
  "Meleek Thomas": {
   "gp": 22,
   "tpm": 48,
   "xtpm": 39.57,
   "fgm": 102,
   "xfgm": 94.95,
   "fga": 213
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.82,
   "fgm": 21,
   "xfgm": 31.9,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 8.92,
   "fgm": 15,
   "xfgm": 17.47,
   "fga": 41
  },
  "Michael Porter Jr.": {
   "gp": 25,
   "tpm": 83,
   "xtpm": 73.53,
   "fgm": 170,
   "xfgm": 155.27,
   "fga": 359
  },
  "Mikal Bridges": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 44.72,
   "fgm": 121,
   "xfgm": 118.46,
   "fga": 270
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
   "gp": 22,
   "tpm": 56,
   "xtpm": 50.0,
   "fgm": 107,
   "xfgm": 110.99,
   "fga": 260
  },
  "Miles Bridges": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 45.58,
   "fgm": 144,
   "xfgm": 136.66,
   "fga": 294
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 34.95,
   "fgm": 48,
   "xfgm": 47.88,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 43,
   "xfgm": 40.57,
   "fga": 63
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.63,
   "fgm": 56,
   "xfgm": 47.4,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.6,
   "fgm": 18,
   "xfgm": 20.62,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 24,
   "tpm": 5,
   "xtpm": 9.55,
   "fgm": 63,
   "xfgm": 76.09,
   "fga": 144
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.39,
   "fgm": 56,
   "xfgm": 49.11,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 4.17,
   "fga": 7
  },
  "Moussa Diabaté": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 91,
   "xfgm": 88.56,
   "fga": 143
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.89,
   "fgm": 54,
   "xfgm": 58.13,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.13,
   "fgm": 20,
   "xfgm": 19.65,
   "fga": 45
  },
  "Naji Marshall": {
   "gp": 22,
   "tpm": 21,
   "xtpm": 24.98,
   "fgm": 83,
   "xfgm": 85.66,
   "fga": 185
  },
  "Nate Ament": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 23.6,
   "fgm": 59,
   "xfgm": 66.2,
   "fga": 139
  },
  "Nate Bittle": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 2.51,
   "fgm": 2,
   "xfgm": 3.61,
   "fga": 9
  },
  "Naz Reid": {
   "gp": 25,
   "tpm": 56,
   "xtpm": 60.51,
   "fgm": 150,
   "xfgm": 180.24,
   "fga": 399
  },
  "Neemias Queta": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 4.71,
   "fgm": 109,
   "xfgm": 101.1,
   "fga": 177
  },
  "Nic Claxton": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 50,
   "xfgm": 46.72,
   "fga": 81
  },
  "Nick Martinelli": {
   "gp": 7,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 7,
   "xfgm": 6.11,
   "fga": 13
  },
  "Nick Richards": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 7,
   "xfgm": 4.74,
   "fga": 9
  },
  "Nickeil Alexander-Walker": {
   "gp": 25,
   "tpm": 78,
   "xtpm": 83.35,
   "fgm": 165,
   "xfgm": 180.3,
   "fga": 411
  },
  "Nikola Jokić": {
   "gp": 24,
   "tpm": 31,
   "xtpm": 34.35,
   "fgm": 221,
   "xfgm": 192.18,
   "fga": 419
  },
  "Nikola Jović": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 14.61,
   "fgm": 28,
   "xfgm": 26.64,
   "fga": 62
  },
  "Nikola Topić": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 9.09,
   "fga": 18
  },
  "Nikola Vučević": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 15.71,
   "fgm": 35,
   "xfgm": 38.14,
   "fga": 89
  },
  "Nique Clifford": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 9.6,
   "fgm": 33,
   "xfgm": 37.7,
   "fga": 79
  },
  "Noa Essengue": {
   "gp": 25,
   "tpm": 17,
   "xtpm": 20.04,
   "fgm": 50,
   "xfgm": 57.04,
   "fga": 116
  },
  "Noah Clowney": {
   "gp": 26,
   "tpm": 35,
   "xtpm": 36.57,
   "fgm": 73,
   "xfgm": 72.73,
   "fga": 168
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.52,
   "fgm": 69,
   "xfgm": 61.38,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.51,
   "fgm": 15,
   "xfgm": 15.89,
   "fga": 28
  },
  "Norman Powell": {
   "gp": 16,
   "tpm": 38,
   "xtpm": 38.31,
   "fgm": 110,
   "xfgm": 110.11,
   "fga": 242
  },
  "OG Anunoby": {
   "gp": 21,
   "tpm": 47,
   "xtpm": 49.04,
   "fgm": 105,
   "xfgm": 119.88,
   "fga": 257
  },
  "Obi Toppin": {
   "gp": 23,
   "tpm": 33,
   "xtpm": 35.04,
   "fgm": 97,
   "xfgm": 90.93,
   "fga": 190
  },
  "Olivier-Maxence Prosper": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 11.2,
   "fgm": 35,
   "xfgm": 39.58,
   "fga": 78
  },
  "Onyeka Okongwu": {
   "gp": 25,
   "tpm": 46,
   "xtpm": 51.13,
   "fgm": 136,
   "xfgm": 126.95,
   "fga": 278
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.72,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 59,
   "xfgm": 58.31,
   "fga": 103
  },
  "Ousmane Dieng": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 17.42,
   "fgm": 38,
   "xfgm": 36.81,
   "fga": 86
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.78,
   "fgm": 105,
   "xfgm": 101.94,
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
   "gp": 12,
   "tpm": 6,
   "xtpm": 6.44,
   "fgm": 17,
   "xfgm": 18.62,
   "fga": 39
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.14,
   "fgm": 16,
   "xfgm": 10.78,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 25,
   "tpm": 47,
   "xtpm": 43.35,
   "fgm": 206,
   "xfgm": 193.93,
   "fga": 409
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
   "gp": 19,
   "tpm": 22,
   "xtpm": 18.87,
   "fgm": 45,
   "xfgm": 46.56,
   "fga": 101
  },
  "Paul George": {
   "gp": 21,
   "tpm": 61,
   "xtpm": 56.87,
   "fgm": 136,
   "xfgm": 134.73,
   "fga": 318
  },
  "Paul Reed": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 5.34,
   "fgm": 97,
   "xfgm": 92.52,
   "fga": 172
  },
  "Payton Pritchard": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 55.31,
   "fgm": 118,
   "xfgm": 114.74,
   "fga": 281
  },
  "Pelle Larsson": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 24.48,
   "fgm": 75,
   "xfgm": 74.23,
   "fga": 156
  },
  "Pete Nance": {
   "gp": 11,
   "tpm": 15,
   "xtpm": 12.51,
   "fgm": 25,
   "xfgm": 20.99,
   "fga": 50
  },
  "Peyton Watson": {
   "gp": 23,
   "tpm": 27,
   "xtpm": 34.74,
   "fgm": 93,
   "xfgm": 109.02,
   "fga": 229
  },
  "Precious Achiuwa": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 6.79,
   "fgm": 84,
   "xfgm": 84.78,
   "fga": 166
  },
  "Quentin Grimes": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 40.56,
   "fgm": 95,
   "xfgm": 93.55,
   "fga": 206
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.2,
   "fgm": 70,
   "xfgm": 68.74,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.43,
   "fgm": 23,
   "xfgm": 24.49,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 17,
   "tpm": 27,
   "xtpm": 30.9,
   "fgm": 130,
   "xfgm": 134.68,
   "fga": 275
  },
  "Rasheer Fleming": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 3.24,
   "fgm": 4,
   "xfgm": 7.19,
   "fga": 16
  },
  "RayJ Dennis": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 9,
   "xfgm": 9.83,
   "fga": 22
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
   "gp": 24,
   "tpm": 50,
   "xtpm": 49.4,
   "fgm": 77,
   "xfgm": 76.57,
   "fga": 191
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
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 45,
   "xfgm": 46.79,
   "fga": 76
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
   "gp": 17,
   "tpm": 11,
   "xtpm": 11.5,
   "fgm": 20,
   "xfgm": 18.3,
   "fga": 44
  },
  "Ronald Holland II": {
   "gp": 23,
   "tpm": 14,
   "xtpm": 17.2,
   "fgm": 51,
   "xfgm": 64.5,
   "fga": 130
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.3,
   "fgm": 29,
   "xfgm": 30.91,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 83,
   "xfgm": 98.53,
   "fga": 161
  },
  "Rui Hachimura": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 42.68,
   "fgm": 113,
   "xfgm": 112.22,
   "fga": 254
  },
  "Ryan Conwell": {
   "gp": 24,
   "tpm": 46,
   "xtpm": 41.75,
   "fgm": 64,
   "xfgm": 63.39,
   "fga": 157
  },
  "Ryan Dunn": {
   "gp": 26,
   "tpm": 17,
   "xtpm": 14.44,
   "fgm": 40,
   "xfgm": 40.1,
   "fga": 84
  },
  "Ryan Kalkbrenner": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 41,
   "xfgm": 38.37,
   "fga": 61
  },
  "Ryan Nembhard": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 5.66,
   "fgm": 19,
   "xfgm": 20.5,
   "fga": 46
  },
  "Ryan Rollins": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 44.88,
   "fgm": 115,
   "xfgm": 127.59,
   "fga": 280
  },
  "Saddiq Bey": {
   "gp": 28,
   "tpm": 57,
   "xtpm": 59.98,
   "fgm": 134,
   "xfgm": 143.71,
   "fga": 330
  },
  "Sam Hauser": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 52.36,
   "fgm": 79,
   "xfgm": 68.67,
   "fga": 177
  },
  "Sam Merrill": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 37.39,
   "fgm": 58,
   "xfgm": 56.81,
   "fga": 139
  },
  "Sandro Mamukelashvili": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 33.5,
   "fgm": 82,
   "xfgm": 87.39,
   "fga": 190
  },
  "Santi Aldama": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 13.2,
   "fgm": 37,
   "xfgm": 32.9,
   "fga": 74
  },
  "Scoot Henderson": {
   "gp": 26,
   "tpm": 40,
   "xtpm": 48.84,
   "fgm": 102,
   "xfgm": 117.69,
   "fga": 266
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.46,
   "fgm": 224,
   "xfgm": 209.6,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 7.09,
   "fgm": 20,
   "xfgm": 20.88,
   "fga": 47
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
   "gp": 25,
   "tpm": 57,
   "xtpm": 54.88,
   "fgm": 277,
   "xfgm": 267.08,
   "fga": 590
  },
  "Sidy Cissoko": {
   "gp": 26,
   "tpm": 35,
   "xtpm": 38.39,
   "fgm": 65,
   "xfgm": 70.84,
   "fga": 159
  },
  "Simone Fontecchio": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 11.09,
   "fgm": 20,
   "xfgm": 18.95,
   "fga": 44
  },
  "Sion James": {
   "gp": 25,
   "tpm": 19,
   "xtpm": 29.03,
   "fgm": 42,
   "xfgm": 53.59,
   "fga": 123
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.22,
   "fgm": 14,
   "xfgm": 14.02,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 14,
   "tpm": 69,
   "xtpm": 50.0,
   "fgm": 123,
   "xfgm": 97.24,
   "fga": 235
  },
  "Stephon Castle": {
   "gp": 27,
   "tpm": 64,
   "xtpm": 58.95,
   "fgm": 171,
   "xfgm": 173.89,
   "fga": 386
  },
  "Steven Adams": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 18.64,
   "fga": 31
  },
  "Svi Mykhailiuk": {
   "gp": 23,
   "tpm": 37,
   "xtpm": 35.62,
   "fgm": 55,
   "xfgm": 57.51,
   "fga": 143
  },
  "T.J. McConnell": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 45,
   "xfgm": 43.84,
   "fga": 93
  },
  "Tacko Fall": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 7.46,
   "fga": 12
  },
  "Tari Eason": {
   "gp": 27,
   "tpm": 30,
   "xtpm": 31.32,
   "fgm": 112,
   "xfgm": 113.54,
   "fga": 227
  },
  "Tarris Reed Jr.": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 15,
   "xfgm": 16.8,
   "fga": 31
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
   "gp": 23,
   "tpm": 21,
   "xtpm": 21.81,
   "fgm": 67,
   "xfgm": 65.23,
   "fga": 134
  },
  "Terance Mann": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.32,
   "fgm": 6,
   "xfgm": 8.64,
   "fga": 20
  },
  "Terrence Shannon Jr": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 29.65,
   "fgm": 97,
   "xfgm": 97.29,
   "fga": 204
  },
  "Thomas Bryant": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 18.17,
   "fgm": 41,
   "xfgm": 40.69,
   "fga": 88
  },
  "Tidjane Salaün": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 20.04,
   "fgm": 36,
   "xfgm": 33.42,
   "fga": 78
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.99,
   "fgm": 16,
   "xfgm": 25.81,
   "fga": 64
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
   "xfgm": 6.11,
   "fga": 12
  },
  "Tobias Harris": {
   "gp": 2,
   "tpm": 2,
   "xtpm": 1.43,
   "fgm": 6,
   "xfgm": 6.48,
   "fga": 14
  },
  "Tolu Smith": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 19.95,
   "fga": 31
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.61,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 26,
   "tpm": 69,
   "xtpm": 66.8,
   "fgm": 118,
   "xfgm": 119.3,
   "fga": 277
  },
  "Trae Young": {
   "gp": 27,
   "tpm": 62,
   "xtpm": 61.02,
   "fgm": 134,
   "xfgm": 136.75,
   "fga": 333
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.64,
   "fga": 32
  },
  "Tre Donaldson": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 0,
   "xfgm": 1.92,
   "fga": 5
  },
  "Tre Johnson": {
   "gp": 25,
   "tpm": 36,
   "xtpm": 42.66,
   "fgm": 74,
   "xfgm": 78.27,
   "fga": 197
  },
  "Tre Jones": {
   "gp": 26,
   "tpm": 7,
   "xtpm": 12.79,
   "fgm": 111,
   "xfgm": 121.84,
   "fga": 225
  },
  "Tre Mann": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 2.12,
   "fgm": 4,
   "xfgm": 6.51,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 6.03,
   "fgm": 24,
   "xfgm": 25.51,
   "fga": 49
  },
  "Trevon Brazile": {
   "gp": 24,
   "tpm": 17,
   "xtpm": 15.37,
   "fgm": 55,
   "xfgm": 48.48,
   "fga": 96
  },
  "Trey Lyles": {
   "gp": 28,
   "tpm": 38,
   "xtpm": 35.84,
   "fgm": 74,
   "xfgm": 69.73,
   "fga": 157
  },
  "Trey Murphy III": {
   "gp": 18,
   "tpm": 46,
   "xtpm": 44.66,
   "fgm": 99,
   "xfgm": 97.4,
   "fga": 220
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
   "gp": 23,
   "tpm": 79,
   "xtpm": 66.02,
   "fgm": 117,
   "xfgm": 98.09,
   "fga": 246
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.12,
   "fgm": 152,
   "xfgm": 138.4,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 1,
   "xfgm": 1.72,
   "fga": 4
  },
  "Tyler Herro": {
   "gp": 26,
   "tpm": 77,
   "xtpm": 68.15,
   "fgm": 188,
   "xfgm": 187.78,
   "fga": 423
  },
  "Tyler Kolek": {
   "gp": 22,
   "tpm": 9,
   "xtpm": 13.51,
   "fgm": 32,
   "xfgm": 35.67,
   "fga": 78
  },
  "Tyler Nickel": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 2,
   "xfgm": 2.07,
   "fga": 5
  },
  "Tyrese Haliburton": {
   "gp": 8,
   "tpm": 22,
   "xtpm": 18.13,
   "fgm": 56,
   "xfgm": 47.63,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 26,
   "tpm": 52,
   "xtpm": 59.62,
   "fgm": 206,
   "xfgm": 208.68,
   "fga": 445
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.77,
   "fgm": 70,
   "xfgm": 69.32,
   "fga": 158
  },
  "Tyus Jones": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 6.72,
   "fgm": 13,
   "xfgm": 17.81,
   "fga": 42
  },
  "VJ Edgecombe": {
   "gp": 26,
   "tpm": 41,
   "xtpm": 43.12,
   "fgm": 134,
   "xfgm": 143.59,
   "fga": 302
  },
  "Victor Wembanyama": {
   "gp": 26,
   "tpm": 57,
   "xtpm": 59.83,
   "fgm": 308,
   "xfgm": 286.82,
   "fga": 577
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.32,
   "fgm": 6,
   "xfgm": 7.92,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 25,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 132,
   "xfgm": 125.94,
   "fga": 201
  },
  "Walter Clayton Jr.": {
   "gp": 24,
   "tpm": 29,
   "xtpm": 26.62,
   "fgm": 58,
   "xfgm": 55.27,
   "fga": 130
  },
  "Wendell Carter Jr.": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 23.32,
   "fgm": 109,
   "xfgm": 97.15,
   "fga": 195
  },
  "Will Richard": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 20.75,
   "fgm": 49,
   "xfgm": 49.68,
   "fga": 107
  },
  "Will Riley": {
   "gp": 24,
   "tpm": 12,
   "xtpm": 13.21,
   "fgm": 38,
   "xfgm": 38.55,
   "fga": 81
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.54,
   "fgm": 10,
   "xfgm": 10.12,
   "fga": 22
  },
  "Yanic Konan Niederhäuser": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 7,
   "xfgm": 9.01,
   "fga": 16
  },
  "Yaxel Lendeborg": {
   "gp": 26,
   "tpm": 47,
   "xtpm": 47.6,
   "fgm": 176,
   "xfgm": 177.88,
   "fga": 379
  },
  "Yves Missi": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 46.93,
   "fga": 77
  },
  "Zaccharie Risacher": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 29.89,
   "fgm": 91,
   "xfgm": 93.76,
   "fga": 192
  },
  "Zach Collins": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 7.84,
   "fgm": 22,
   "xfgm": 27.73,
   "fga": 57
  },
  "Zach Edey": {
   "gp": 22,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 75,
   "xfgm": 72.29,
   "fga": 127
  },
  "Zach LaVine": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 43.33,
   "fgm": 123,
   "xfgm": 107.44,
   "fga": 248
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
   "xfgm": 3.58,
   "fga": 7
  },
  "Ziaire Williams": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 31.04,
   "fgm": 70,
   "xfgm": 59.49,
   "fga": 136
  },
  "Zion Williamson": {
   "gp": 25,
   "tpm": 13,
   "xtpm": 10.65,
   "fgm": 215,
   "xfgm": 208.26,
   "fga": 360
  },
  "Zuby Ejiofor": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 11.09,
   "fgm": 36,
   "xfgm": 39.13,
   "fga": 75
  },
  "Zyon Pullin": {
   "gp": 13,
   "tpm": 2,
   "xtpm": 2.12,
   "fgm": 25,
   "xfgm": 19.07,
   "fga": 41
  }
 }
};
