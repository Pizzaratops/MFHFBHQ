// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-18 · Saison 2026-27 · Stand 2026-12-17
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Fri, 18 Dec 2026 11:10:05 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-17",
  "players": 499,
  "games": 398,
  "shots": 69662,
  "assetUpdated": "Fri, 18 Dec 2026 11:10:05 GMT",
  "zoneRates": {
   "C3": 0.3716,
   "AB3": 0.3535,
   "RA": 0.6583,
   "PAINT": 0.439,
   "MID": 0.4057
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 23,
   "tpm": 25,
   "xtpm": 31.25,
   "fgm": 144,
   "xfgm": 167.26,
   "fga": 343
  },
  "AJ Green": {
   "gp": 27,
   "tpm": 50,
   "xtpm": 39.83,
   "fgm": 57,
   "xfgm": 46.03,
   "fga": 125
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 3,
   "xfgm": 5.54,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 23,
   "tpm": 20,
   "xtpm": 26.77,
   "fgm": 80,
   "xfgm": 91.99,
   "fga": 187
  },
  "Aaron Nesmith": {
   "gp": 24,
   "tpm": 42,
   "xtpm": 45.01,
   "fgm": 97,
   "xfgm": 103.74,
   "fga": 237
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.49,
   "fgm": 135,
   "xfgm": 129.15,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 28,
   "tpm": 46,
   "xtpm": 54.6,
   "fgm": 159,
   "xfgm": 149.27,
   "fga": 337
  },
  "Aday Mara": {
   "gp": 21,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 101,
   "xfgm": 94.18,
   "fga": 160
  },
  "Adem Bona": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 25,
   "xfgm": 31.68,
   "fga": 52
  },
  "Adou Thiero": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 1.11,
   "fgm": 7,
   "xfgm": 11.21,
   "fga": 19
  },
  "Ajay Mitchell": {
   "gp": 24,
   "tpm": 25,
   "xtpm": 26.34,
   "fgm": 164,
   "xfgm": 165.55,
   "fga": 338
  },
  "Al Horford": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 25.28,
   "fgm": 36,
   "xfgm": 44.83,
   "fga": 108
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.31,
   "fgm": 57,
   "xfgm": 53.01,
   "fga": 121
  },
  "Alex Karaban": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.55,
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
   "xtpm": 30.94,
   "fgm": 103,
   "xfgm": 99.02,
   "fga": 206
  },
  "Alijah Martin": {
   "gp": 24,
   "tpm": 17,
   "xtpm": 13.97,
   "fgm": 42,
   "xfgm": 38.55,
   "fga": 79
  },
  "Allen Graves": {
   "gp": 26,
   "tpm": 23,
   "xtpm": 24.29,
   "fgm": 57,
   "xfgm": 60.84,
   "fga": 133
  },
  "Alperen Sengun": {
   "gp": 24,
   "tpm": 21,
   "xtpm": 18.85,
   "fgm": 203,
   "xfgm": 193.51,
   "fga": 359
  },
  "Alpha Diallo": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.49,
   "fgm": 6,
   "xfgm": 7.73,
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
   "xtpm": 12.18,
   "fgm": 175,
   "xfgm": 166.32,
   "fga": 299
  },
  "Andre Drummond": {
   "gp": 21,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.66,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 23,
   "tpm": 43,
   "xtpm": 41.86,
   "fgm": 103,
   "xfgm": 110.14,
   "fga": 257
  },
  "Andrew Wiggins": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 34.99,
   "fgm": 74,
   "xfgm": 79.02,
   "fga": 184
  },
  "Anfernee Simons": {
   "gp": 28,
   "tpm": 59,
   "xtpm": 56.39,
   "fgm": 93,
   "xfgm": 91.97,
   "fga": 228
  },
  "Anthony Black": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 31.35,
   "fgm": 96,
   "xfgm": 100.6,
   "fga": 221
  },
  "Anthony Davis": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.02,
   "fgm": 226,
   "xfgm": 218.91,
   "fga": 434
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.98,
   "fgm": 50,
   "xfgm": 46.51,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 3.65,
   "fga": 6
  },
  "Asa Newell": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.86,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 118,
   "xfgm": 124.45,
   "fga": 215
  },
  "Austin Reaves": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 46.81,
   "fgm": 168,
   "xfgm": 154.68,
   "fga": 345
  },
  "Ayo Dosunmu": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 50.99,
   "fgm": 202,
   "xfgm": 195.65,
   "fga": 397
  },
  "Baba Miller": {
   "gp": 20,
   "tpm": 4,
   "xtpm": 4.26,
   "fgm": 25,
   "xfgm": 22.48,
   "fga": 44
  },
  "Bam Adebayo": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 30.43,
   "fgm": 175,
   "xfgm": 158.06,
   "fga": 333
  },
  "Baylor Scheierman": {
   "gp": 27,
   "tpm": 39,
   "xtpm": 33.56,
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
   "xtpm": 9.58,
   "fgm": 23,
   "xfgm": 30.86,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 26,
   "tpm": 51,
   "xtpm": 40.48,
   "fgm": 79,
   "xfgm": 69.91,
   "fga": 168
  },
  "Bilal Coulibaly": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 25.89,
   "fgm": 62,
   "xfgm": 67.45,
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
   "xtpm": 37.54,
   "fgm": 73,
   "xfgm": 79.79,
   "fga": 189
  },
  "Bogdan Bogdanović": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 22.53,
   "fgm": 38,
   "xfgm": 32.76,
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
   "xtpm": 57.82,
   "fgm": 119,
   "xfgm": 108.17,
   "fga": 254
  },
  "Braden Smith": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 7.5,
   "fgm": 26,
   "xfgm": 28.49,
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
   "xtpm": 57.26,
   "fgm": 137,
   "xfgm": 117.32,
   "fga": 283
  },
  "Brandon Ingram": {
   "gp": 9,
   "tpm": 12,
   "xtpm": 14.92,
   "fgm": 57,
   "xfgm": 58.98,
   "fga": 140
  },
  "Brandon Miller": {
   "gp": 23,
   "tpm": 62,
   "xtpm": 78.79,
   "fgm": 159,
   "xfgm": 180.66,
   "fga": 432
  },
  "Brandon Williams": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 17.36,
   "fgm": 69,
   "xfgm": 73.46,
   "fga": 159
  },
  "Brayden Burries": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 36.28,
   "fgm": 121,
   "xfgm": 122.77,
   "fga": 267
  },
  "Brice Sensabaugh": {
   "gp": 28,
   "tpm": 58,
   "xtpm": 48.99,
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
   "xtpm": 36.19,
   "fgm": 119,
   "xfgm": 108.99,
   "fga": 240
  },
  "Brooks Barnhizer": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 8,
   "xfgm": 8.63,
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
   "xfgm": 15.68,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 15,
   "tpm": 13,
   "xtpm": 10.38,
   "fgm": 30,
   "xfgm": 25.49,
   "fga": 56
  },
  "Bub Carrington": {
   "gp": 21,
   "tpm": 25,
   "xtpm": 19.96,
   "fgm": 29,
   "xfgm": 29.57,
   "fga": 76
  },
  "Buddy Hield": {
   "gp": 24,
   "tpm": 63,
   "xtpm": 46.74,
   "fgm": 95,
   "xfgm": 77.85,
   "fga": 185
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.12,
   "fgm": 74,
   "xfgm": 75.28,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.63,
   "fgm": 128,
   "xfgm": 125.17,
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
   "gp": 19,
   "tpm": 23,
   "xtpm": 19.29,
   "fgm": 46,
   "xfgm": 41.55,
   "fga": 98
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.28,
   "fgm": 68,
   "xfgm": 75.23,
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
   "xtpm": 45.01,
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
   "xtpm": 31.91,
   "fgm": 88,
   "xfgm": 97.73,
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
   "gp": 22,
   "tpm": 44,
   "xtpm": 45.65,
   "fgm": 94,
   "xfgm": 94.34,
   "fga": 217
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
   "xtpm": 29.05,
   "fgm": 38,
   "xfgm": 42.4,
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
   "xtpm": 59.98,
   "fgm": 172,
   "xfgm": 159.47,
   "fga": 360
  },
  "Chaney Johnson": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 9.67,
   "fgm": 22,
   "xfgm": 27.57,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 95,
   "xfgm": 82.18,
   "fga": 147
  },
  "Chaz Lanier": {
   "gp": 15,
   "tpm": 16,
   "xtpm": 11.44,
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
   "xtpm": 3.94,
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
   "xtpm": 11.77,
   "fgm": 13,
   "xfgm": 15.03,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 24,
   "tpm": 35,
   "xtpm": 31.94,
   "fgm": 62,
   "xfgm": 55.38,
   "fga": 137
  },
  "Christian Braun": {
   "gp": 24,
   "tpm": 38,
   "xtpm": 37.91,
   "fgm": 118,
   "xfgm": 113.69,
   "fga": 235
  },
  "Clint Capela": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 13.61,
   "fga": 22
  },
  "Coby White": {
   "gp": 18,
   "tpm": 43,
   "xtpm": 44.62,
   "fgm": 108,
   "xfgm": 118.28,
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
   "xtpm": 54.62,
   "fgm": 92,
   "xfgm": 85.04,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 12.09,
   "fgm": 71,
   "xfgm": 80.24,
   "fga": 152
  },
  "Collin Sexton": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 30.64,
   "fgm": 90,
   "xfgm": 93.68,
   "fga": 202
  },
  "Cooper Flagg": {
   "gp": 25,
   "tpm": 37,
   "xtpm": 44.35,
   "fgm": 215,
   "xfgm": 215.37,
   "fga": 454
  },
  "Corey Kispert": {
   "gp": 19,
   "tpm": 34,
   "xtpm": 30.83,
   "fgm": 62,
   "xfgm": 56.29,
   "fga": 130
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
   "xfgm": 13.64,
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
   "xtpm": 58.09,
   "fgm": 106,
   "xfgm": 114.3,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 3.57,
   "fgm": 111,
   "xfgm": 94.33,
   "fga": 161
  },
  "Daniss Jenkins": {
   "gp": 26,
   "tpm": 61,
   "xtpm": 54.22,
   "fgm": 137,
   "xfgm": 134.35,
   "fga": 312
  },
  "Danny Wolf": {
   "gp": 21,
   "tpm": 46,
   "xtpm": 32.5,
   "fgm": 66,
   "xfgm": 63.0,
   "fga": 142
  },
  "Darius Acuff Jr.": {
   "gp": 25,
   "tpm": 74,
   "xtpm": 79.95,
   "fgm": 229,
   "xfgm": 244.7,
   "fga": 568
  },
  "Darius Garland": {
   "gp": 25,
   "tpm": 60,
   "xtpm": 55.91,
   "fgm": 176,
   "xfgm": 161.96,
   "fga": 374
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.03,
   "fgm": 146,
   "xfgm": 153.11,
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
   "xtpm": 47.59,
   "fgm": 152,
   "xfgm": 145.17,
   "fga": 306
  },
  "Day'Ron Sharpe": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 8.63,
   "fgm": 91,
   "xfgm": 97.47,
   "fga": 167
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.67,
   "fgm": 94,
   "xfgm": 93.32,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 23,
   "tpm": 49,
   "xtpm": 44.78,
   "fgm": 117,
   "xfgm": 113.47,
   "fga": 265
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.38,
   "fgm": 77,
   "xfgm": 81.1,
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
   "gp": 23,
   "tpm": 4,
   "xtpm": 9.02,
   "fgm": 77,
   "xfgm": 80.04,
   "fga": 179
  },
  "Dean Wade": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 14.58,
   "fgm": 25,
   "xfgm": 26.18,
   "fga": 60
  },
  "Deandre Ayton": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 33.54,
   "fga": 56
  },
  "Dejounte Murray": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 12.52,
   "fgm": 58,
   "xfgm": 66.19,
   "fga": 136
  },
  "Deni Avdija": {
   "gp": 25,
   "tpm": 54,
   "xtpm": 51.76,
   "fgm": 197,
   "xfgm": 198.68,
   "fga": 403
  },
  "Dennis Schröder": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 15.27,
   "fgm": 39,
   "xfgm": 51.49,
   "fga": 110
  },
  "Derik Queen": {
   "gp": 28,
   "tpm": 13,
   "xtpm": 12.45,
   "fgm": 119,
   "xfgm": 127.08,
   "fga": 238
  },
  "Derrick Jones Jr.": {
   "gp": 24,
   "tpm": 36,
   "xtpm": 29.6,
   "fgm": 95,
   "xfgm": 86.77,
   "fga": 177
  },
  "Derrick White": {
   "gp": 25,
   "tpm": 50,
   "xtpm": 53.26,
   "fgm": 124,
   "xfgm": 124.75,
   "fga": 295
  },
  "Desmond Bane": {
   "gp": 24,
   "tpm": 102,
   "xtpm": 82.1,
   "fgm": 149,
   "xfgm": 137.72,
   "fga": 340
  },
  "Devin Booker": {
   "gp": 26,
   "tpm": 53,
   "xtpm": 56.64,
   "fgm": 220,
   "xfgm": 203.43,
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
   "xtpm": 48.11,
   "fgm": 108,
   "xfgm": 110.43,
   "fga": 258
  },
  "Dillon Brooks": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 45.41,
   "fgm": 177,
   "xfgm": 158.81,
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
   "xfgm": 116.54,
   "fga": 212
  },
  "Dominick Barlow": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 2.19,
   "fgm": 42,
   "xfgm": 38.81,
   "fga": 65
  },
  "Donovan Clingan": {
   "gp": 27,
   "tpm": 22,
   "xtpm": 23.0,
   "fgm": 125,
   "xfgm": 119.93,
   "fga": 222
  },
  "Donovan Mitchell": {
   "gp": 26,
   "tpm": 67,
   "xtpm": 66.68,
   "fgm": 238,
   "xfgm": 226.44,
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
   "xtpm": 15.31,
   "fgm": 32,
   "xfgm": 38.0,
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
   "xtpm": 57.91,
   "fgm": 89,
   "xfgm": 84.71,
   "fga": 214
  },
  "Duop Reath": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.55,
   "fgm": 8,
   "xfgm": 7.28,
   "fga": 16
  },
  "Dylan Cardwell": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 23,
   "xfgm": 22.52,
   "fga": 39
  },
  "Dylan Harper": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 26.22,
   "fgm": 158,
   "xfgm": 151.1,
   "fga": 300
  },
  "Dyson Daniels": {
   "gp": 26,
   "tpm": 9,
   "xtpm": 15.29,
   "fgm": 106,
   "xfgm": 110.73,
   "fga": 217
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
   "xtpm": 41.49,
   "fgm": 64,
   "xfgm": 77.87,
   "fga": 181
  },
  "Elijah Harkless": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 4.65,
   "fgm": 10,
   "xfgm": 17.06,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 25,
   "tpm": 29,
   "xtpm": 30.14,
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
   "xtpm": 20.91,
   "fgm": 101,
   "xfgm": 91.63,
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
   "xtpm": 36.65,
   "fgm": 212,
   "xfgm": 214.03,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 22,
   "tpm": 57,
   "xtpm": 53.86,
   "fgm": 95,
   "xfgm": 88.07,
   "fga": 226
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.07,
   "fgm": 27,
   "xfgm": 33.42,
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
   "xtpm": 13.58,
   "fgm": 45,
   "xfgm": 46.28,
   "fga": 94
  },
  "Gary Trent Jr.": {
   "gp": 11,
   "tpm": 12,
   "xtpm": 12.07,
   "fgm": 19,
   "xfgm": 21.34,
   "fga": 52
  },
  "Georges Niang": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 37.5,
   "fgm": 64,
   "xfgm": 70.1,
   "fga": 169
  },
  "Giannis Antetokounmpo": {
   "gp": 24,
   "tpm": 12,
   "xtpm": 16.62,
   "fgm": 255,
   "xfgm": 233.85,
   "fga": 423
  },
  "Goga Bitadze": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 53,
   "xfgm": 54.49,
   "fga": 87
  },
  "Gradey Dick": {
   "gp": 18,
   "tpm": 13,
   "xtpm": 9.28,
   "fgm": 46,
   "xfgm": 46.02,
   "fga": 89
  },
  "Graham Ike": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 4.26,
   "fgm": 20,
   "xfgm": 23.54,
   "fga": 46
  },
  "Grant Nelson": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 12,
   "xfgm": 11.87,
   "fga": 20
  },
  "Grant Williams": {
   "gp": 12,
   "tpm": 20,
   "xtpm": 20.81,
   "fgm": 33,
   "xfgm": 31.99,
   "fga": 79
  },
  "Grayson Allen": {
   "gp": 21,
   "tpm": 62,
   "xtpm": 49.99,
   "fgm": 86,
   "xfgm": 77.83,
   "fga": 194
  },
  "Gui Santos": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 22.08,
   "fgm": 62,
   "xfgm": 64.44,
   "fga": 137
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.36,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 22.19,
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
   "xtpm": 29.58,
   "fgm": 59,
   "xfgm": 82.99,
   "fga": 178
  },
  "Hugo González": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 18.73,
   "fgm": 38,
   "xfgm": 39.98,
   "fga": 88
  },
  "Immanuel Quickley": {
   "gp": 23,
   "tpm": 55,
   "xtpm": 59.01,
   "fgm": 129,
   "xfgm": 131.89,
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
   "xtpm": 29.42,
   "fgm": 69,
   "xfgm": 75.73,
   "fga": 155
  },
  "Isaiah Collier": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 7.48,
   "fgm": 42,
   "xfgm": 41.77,
   "fga": 89
  },
  "Isaiah Crawford": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 4.65,
   "fgm": 11,
   "xfgm": 10.36,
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
   "xfgm": 86.25,
   "fga": 156
  },
  "Isaiah Jackson": {
   "gp": 24,
   "tpm": 3,
   "xtpm": 3.55,
   "fgm": 79,
   "xfgm": 75.33,
   "fga": 129
  },
  "Isaiah Joe": {
   "gp": 15,
   "tpm": 43,
   "xtpm": 39.83,
   "fgm": 69,
   "xfgm": 62.59,
   "fga": 158
  },
  "Isaiah Stewart": {
   "gp": 22,
   "tpm": 20,
   "xtpm": 18.86,
   "fgm": 92,
   "xfgm": 86.44,
   "fga": 170
  },
  "Ivica Zubac": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 106,
   "xfgm": 107.32,
   "fga": 186
  },
  "Ja Morant": {
   "gp": 12,
   "tpm": 19,
   "xtpm": 20.22,
   "fgm": 85,
   "xfgm": 83.6,
   "fga": 180
  },
  "Ja'Kobe Walter": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 58.65,
   "fgm": 92,
   "xfgm": 100.67,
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
   "xtpm": 54.41,
   "fgm": 146,
   "xfgm": 140.2,
   "fga": 312
  },
  "Jabari Walker": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 14.27,
   "fgm": 50,
   "xfgm": 55.52,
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
   "xfgm": 4.73,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 40.95,
   "fgm": 189,
   "xfgm": 168.46,
   "fga": 357
  },
  "Jae'Sean Tate": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 4,
   "xfgm": 6.62,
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
   "xtpm": 38.67,
   "fgm": 130,
   "xfgm": 129.23,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 21.76,
   "fgm": 62,
   "xfgm": 66.91,
   "fga": 136
  },
  "Jakob Poeltl": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 111,
   "xfgm": 103.08,
   "fga": 186
  },
  "Jalen Brunson": {
   "gp": 27,
   "tpm": 66,
   "xtpm": 65.55,
   "fgm": 242,
   "xfgm": 250.77,
   "fga": 567
  },
  "Jalen Duren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 0.73,
   "fgm": 13,
   "xfgm": 13.42,
   "fga": 25
  },
  "Jalen Green": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 37.69,
   "fgm": 125,
   "xfgm": 141.06,
   "fga": 298
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.04,
   "fgm": 153,
   "xfgm": 160.38,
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
   "gp": 24,
   "tpm": 11,
   "xtpm": 9.58,
   "fgm": 39,
   "xfgm": 38.6,
   "fga": 75
  },
  "Jalen Smith": {
   "gp": 23,
   "tpm": 47,
   "xtpm": 45.61,
   "fgm": 110,
   "xfgm": 102.72,
   "fga": 222
  },
  "Jalen Suggs": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 30.25,
   "fgm": 63,
   "xfgm": 73.59,
   "fga": 170
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 15,
   "xfgm": 19.14,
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
   "xtpm": 15.01,
   "fgm": 26,
   "xfgm": 26.83,
   "fga": 67
  },
  "Jamal Murray": {
   "gp": 24,
   "tpm": 75,
   "xtpm": 61.04,
   "fgm": 208,
   "xfgm": 184.08,
   "fga": 417
  },
  "Jamal Shead": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 28.78,
   "fgm": 68,
   "xfgm": 80.48,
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
   "xtpm": 64.5,
   "fgm": 136,
   "xfgm": 144.77,
   "fga": 331
  },
  "James Wiseman": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 23,
   "xfgm": 22.79,
   "fga": 38
  },
  "Jamison Battle": {
   "gp": 25,
   "tpm": 53,
   "xtpm": 44.22,
   "fgm": 86,
   "xfgm": 72.87,
   "fga": 175
  },
  "Jarace Walker": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 20.61,
   "fgm": 38,
   "xfgm": 50.95,
   "fga": 112
  },
  "Jared McCain": {
   "gp": 26,
   "tpm": 59,
   "xtpm": 62.74,
   "fgm": 139,
   "xfgm": 141.03,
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
   "xfgm": 12.51,
   "fga": 19
  },
  "Jarrett Allen": {
   "gp": 24,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 121,
   "xfgm": 112.11,
   "fga": 189
  },
  "Jase Richardson": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 12.89,
   "fgm": 32,
   "xfgm": 39.6,
   "fga": 88
  },
  "Javon Small": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 23.05,
   "fgm": 60,
   "xfgm": 63.3,
   "fga": 143
  },
  "Javonte Green": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 29.21,
   "fgm": 50,
   "xfgm": 51.52,
   "fga": 119
  },
  "Jaxson Hayes": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 88,
   "xfgm": 74.72,
   "fga": 132
  },
  "Jay Huff": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.4,
   "fgm": 54,
   "xfgm": 48.49,
   "fga": 103
  },
  "Jaylen Brown": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 27.77,
   "fgm": 130,
   "xfgm": 128.09,
   "fga": 270
  },
  "Jaylen Clark": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 10.15,
   "fgm": 20,
   "xfgm": 19.99,
   "fga": 47
  },
  "Jaylen Wells": {
   "gp": 28,
   "tpm": 54,
   "xtpm": 47.67,
   "fgm": 105,
   "xfgm": 93.26,
   "fga": 220
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.26,
   "fgm": 16,
   "xfgm": 16.41,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 12.54,
   "fgm": 8,
   "xfgm": 16.67,
   "fga": 42
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.45,
   "fgm": 41,
   "xfgm": 53.72,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 16,
   "tpm": 21,
   "xtpm": 20.74,
   "fgm": 28,
   "xfgm": 29.67,
   "fga": 73
  },
  "Jayson Tatum": {
   "gp": 24,
   "tpm": 71,
   "xtpm": 73.38,
   "fgm": 209,
   "xfgm": 218.08,
   "fga": 486
  },
  "Jerami Grant": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 25.94,
   "fgm": 66,
   "xfgm": 65.43,
   "fga": 144
  },
  "Jeremiah Fears": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 40.07,
   "fgm": 156,
   "xfgm": 188.52,
   "fga": 384
  },
  "Jericho Sims": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 7,
   "xfgm": 10.47,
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
   "xtpm": 23.53,
   "fgm": 33,
   "xfgm": 30.86,
   "fga": 81
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.18,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 11.42,
   "fgm": 34,
   "xfgm": 32.68,
   "fga": 67
  },
  "Joel Embiid": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 21.23,
   "fgm": 130,
   "xfgm": 150.65,
   "fga": 316
  },
  "John Collins": {
   "gp": 26,
   "tpm": 43,
   "xtpm": 34.65,
   "fgm": 118,
   "xfgm": 113.39,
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
   "xfgm": 4.46,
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
   "xtpm": 41.9,
   "fgm": 136,
   "xfgm": 151.8,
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
   "xtpm": 5.0,
   "fgm": 27,
   "xfgm": 27.36,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 34.56,
   "fgm": 61,
   "xfgm": 65.97,
   "fga": 154
  },
  "Jordan Hawkins": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 22.75,
   "fgm": 40,
   "xfgm": 38.25,
   "fga": 95
  },
  "Jordan McLaughlin": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.55,
   "fgm": 23,
   "xfgm": 25.77,
   "fga": 53
  },
  "Jordan Poole": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 35.46,
   "fgm": 70,
   "xfgm": 72.54,
   "fga": 166
  },
  "Jordan Walsh": {
   "gp": 25,
   "tpm": 23,
   "xtpm": 22.63,
   "fgm": 54,
   "xfgm": 51.53,
   "fga": 110
  },
  "Jose Alvarado": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 13.91,
   "fgm": 28,
   "xfgm": 26.42,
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
   "xtpm": 33.64,
   "fgm": 100,
   "xfgm": 113.14,
   "fga": 237
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.14,
   "fgm": 32,
   "xfgm": 32.22,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 22,
   "tpm": 33,
   "xtpm": 35.29,
   "fgm": 67,
   "xfgm": 76.77,
   "fga": 172
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.66,
   "fgm": 13,
   "xfgm": 15.05,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 20.14,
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
   "xtpm": 45.95,
   "fgm": 104,
   "xfgm": 104.78,
   "fga": 235
  },
  "Julian Champagnie": {
   "gp": 28,
   "tpm": 71,
   "xtpm": 68.03,
   "fgm": 95,
   "xfgm": 91.41,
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
   "gp": 9,
   "tpm": 15,
   "xtpm": 15.65,
   "fgm": 34,
   "xfgm": 31.47,
   "fga": 76
  },
  "Julius Randle": {
   "gp": 26,
   "tpm": 45,
   "xtpm": 46.83,
   "fgm": 201,
   "xfgm": 195.13,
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
   "xtpm": 7.83,
   "fgm": 15,
   "xfgm": 14.54,
   "fga": 34
  },
  "Jusuf Nurkić": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 4.6,
   "fgm": 27,
   "xfgm": 23.47,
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
   "xtpm": 41.75,
   "fgm": 191,
   "xfgm": 177.67,
   "fga": 350
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.45,
   "fgm": 42,
   "xfgm": 40.08,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 22.05,
   "fgm": 49,
   "xfgm": 51.42,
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
   "xtpm": 35.78,
   "fgm": 70,
   "xfgm": 89.53,
   "fga": 208
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.32,
   "fgm": 73,
   "xfgm": 77.58,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 28,
   "tpm": 25,
   "xtpm": 29.06,
   "fgm": 115,
   "xfgm": 129.62,
   "fga": 248
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.83,
   "fgm": 75,
   "xfgm": 86.18,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 25,
   "tpm": 42,
   "xtpm": 42.63,
   "fgm": 119,
   "xfgm": 112.29,
   "fga": 243
  },
  "Kenrich Williams": {
   "gp": 26,
   "tpm": 41,
   "xtpm": 36.91,
   "fgm": 80,
   "xfgm": 83.76,
   "fga": 185
  },
  "Kentavious Caldwell-Pope": {
   "gp": 28,
   "tpm": 38,
   "xtpm": 31.73,
   "fgm": 59,
   "xfgm": 55.48,
   "fga": 137
  },
  "Keon Ellis": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 26.68,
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
   "xtpm": 39.83,
   "fgm": 192,
   "xfgm": 164.01,
   "fga": 378
  },
  "Kevin Huerter": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 39.44,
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
   "xtpm": 63.78,
   "fgm": 183,
   "xfgm": 173.9,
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
   "xfgm": 74.51,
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
   "gp": 22,
   "tpm": 13,
   "xtpm": 14.9,
   "fgm": 72,
   "xfgm": 78.23,
   "fga": 157
  },
  "Klay Thompson": {
   "gp": 25,
   "tpm": 90,
   "xtpm": 80.81,
   "fgm": 119,
   "xfgm": 110.03,
   "fga": 288
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.92,
   "fga": 25
  },
  "Kobe Brown": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.28,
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
   "gp": 24,
   "tpm": 31,
   "xtpm": 29.47,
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
   "xtpm": 18.16,
   "fgm": 59,
   "xfgm": 65.56,
   "fga": 134
  },
  "Kris Murray": {
   "gp": 24,
   "tpm": 11,
   "xtpm": 19.39,
   "fgm": 44,
   "xfgm": 45.72,
   "fga": 94
  },
  "Kyle Anderson": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 11.35,
   "fga": 23
  },
  "Kyle Filipowski": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.25,
   "fgm": 35,
   "xfgm": 36.9,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 23,
   "tpm": 41,
   "xtpm": 43.12,
   "fgm": 109,
   "xfgm": 113.33,
   "fga": 241
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.58,
   "fgm": 138,
   "xfgm": 140.15,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 27,
   "tpm": 65,
   "xtpm": 59.01,
   "fgm": 170,
   "xfgm": 165.7,
   "fga": 365
  },
  "LJ Cryer": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 23.05,
   "fgm": 36,
   "xfgm": 34.7,
   "fga": 90
  },
  "LaMelo Ball": {
   "gp": 21,
   "tpm": 75,
   "xtpm": 71.67,
   "fgm": 136,
   "xfgm": 139.89,
   "fga": 335
  },
  "Labaron Philon Jr.": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.8,
   "fgm": 28,
   "xfgm": 26.29,
   "fga": 62
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.41,
   "fgm": 104,
   "xfgm": 90.88,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 17.65,
   "fgm": 37,
   "xfgm": 34.26,
   "fga": 76
  },
  "Lauri Markkanen": {
   "gp": 12,
   "tpm": 39,
   "xtpm": 36.87,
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
   "gp": 22,
   "tpm": 37,
   "xtpm": 32.67,
   "fgm": 147,
   "xfgm": 141.1,
   "fga": 287
  },
  "Leaky Black": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 17.89,
   "fgm": 27,
   "xfgm": 30.27,
   "fga": 73
  },
  "Leonard Miller": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 12.15,
   "fgm": 29,
   "xfgm": 34.24,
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
   "gp": 24,
   "tpm": 37,
   "xtpm": 40.43,
   "fgm": 76,
   "xfgm": 91.61,
   "fga": 200
  },
  "Luka Dončić": {
   "gp": 22,
   "tpm": 104,
   "xtpm": 102.37,
   "fgm": 254,
   "xfgm": 231.53,
   "fga": 559
  },
  "Luka Garza": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 20.0,
   "fgm": 49,
   "xfgm": 49.19,
   "fga": 108
  },
  "Luke Kennard": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 30.21,
   "fgm": 56,
   "xfgm": 45.28,
   "fga": 118
  },
  "Luke Kornet": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 38.37,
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
   "xtpm": 25.17,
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
   "gp": 15,
   "tpm": 10,
   "xtpm": 12.87,
   "fgm": 23,
   "xfgm": 23.55,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 30.69,
   "fgm": 46,
   "xfgm": 54.79,
   "fga": 134
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.88,
   "fgm": 76,
   "xfgm": 79.76,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 6.79,
   "fgm": 61,
   "xfgm": 58.67,
   "fga": 111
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
   "xtpm": 53.46,
   "fgm": 135,
   "xfgm": 139.22,
   "fga": 295
  },
  "Matisse Thybulle": {
   "gp": 26,
   "tpm": 38,
   "xtpm": 37.87,
   "fgm": 65,
   "xfgm": 60.26,
   "fga": 146
  },
  "Max Christie": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 31.06,
   "fgm": 47,
   "xfgm": 48.34,
   "fga": 118
  },
  "Max Strus": {
   "gp": 19,
   "tpm": 34,
   "xtpm": 34.81,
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
   "xtpm": 39.55,
   "fgm": 102,
   "xfgm": 94.96,
   "fga": 213
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.81,
   "fgm": 21,
   "xfgm": 31.9,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 8.91,
   "fgm": 15,
   "xfgm": 17.47,
   "fga": 41
  },
  "Michael Porter Jr.": {
   "gp": 25,
   "tpm": 83,
   "xtpm": 73.49,
   "fgm": 170,
   "xfgm": 155.28,
   "fga": 359
  },
  "Mikal Bridges": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 44.7,
   "fgm": 121,
   "xfgm": 118.47,
   "fga": 270
  },
  "Mike Conley": {
   "gp": 12,
   "tpm": 16,
   "xtpm": 8.91,
   "fgm": 22,
   "xfgm": 16.34,
   "fga": 39
  },
  "Mikel Brown Jr.": {
   "gp": 22,
   "tpm": 56,
   "xtpm": 49.97,
   "fgm": 107,
   "xfgm": 111.0,
   "fga": 260
  },
  "Miles Bridges": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 45.56,
   "fgm": 144,
   "xfgm": 136.69,
   "fga": 294
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 34.93,
   "fgm": 48,
   "xfgm": 47.87,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 43,
   "xfgm": 40.6,
   "fga": 63
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.63,
   "fgm": 56,
   "xfgm": 47.43,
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
   "gp": 25,
   "tpm": 5,
   "xtpm": 9.55,
   "fgm": 64,
   "xfgm": 79.42,
   "fga": 150
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.39,
   "fgm": 56,
   "xfgm": 49.13,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 6,
   "xfgm": 5.49,
   "fga": 9
  },
  "Moussa Diabaté": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 91,
   "xfgm": 88.63,
   "fga": 143
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.88,
   "fgm": 54,
   "xfgm": 58.13,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.12,
   "fgm": 20,
   "xfgm": 19.65,
   "fga": 45
  },
  "Naji Marshall": {
   "gp": 23,
   "tpm": 22,
   "xtpm": 26.73,
   "fgm": 88,
   "xfgm": 91.18,
   "fga": 197
  },
  "Nate Ament": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 23.59,
   "fgm": 59,
   "xfgm": 66.21,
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
   "xtpm": 60.48,
   "fgm": 150,
   "xfgm": 180.27,
   "fga": 399
  },
  "Neemias Queta": {
   "gp": 25,
   "tpm": 8,
   "xtpm": 4.7,
   "fgm": 109,
   "xfgm": 101.17,
   "fga": 177
  },
  "Nic Claxton": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 50,
   "xfgm": 46.75,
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
   "gp": 26,
   "tpm": 83,
   "xtpm": 87.55,
   "fgm": 175,
   "xfgm": 189.73,
   "fga": 434
  },
  "Nikola Jokić": {
   "gp": 25,
   "tpm": 33,
   "xtpm": 36.1,
   "fgm": 233,
   "xfgm": 201.42,
   "fga": 439
  },
  "Nikola Jović": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 14.6,
   "fgm": 28,
   "xfgm": 26.64,
   "fga": 62
  },
  "Nikola Topić": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 9.1,
   "fga": 18
  },
  "Nikola Vučević": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 15.7,
   "fgm": 35,
   "xfgm": 38.14,
   "fga": 89
  },
  "Nique Clifford": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 9.6,
   "fgm": 33,
   "xfgm": 37.71,
   "fga": 79
  },
  "Noa Essengue": {
   "gp": 25,
   "tpm": 17,
   "xtpm": 20.03,
   "fgm": 50,
   "xfgm": 57.05,
   "fga": 116
  },
  "Noah Clowney": {
   "gp": 26,
   "tpm": 35,
   "xtpm": 36.55,
   "fgm": 73,
   "xfgm": 72.73,
   "fga": 168
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.51,
   "fgm": 69,
   "xfgm": 61.39,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.51,
   "fgm": 15,
   "xfgm": 15.9,
   "fga": 28
  },
  "Norman Powell": {
   "gp": 16,
   "tpm": 38,
   "xtpm": 38.29,
   "fgm": 110,
   "xfgm": 110.13,
   "fga": 242
  },
  "OG Anunoby": {
   "gp": 21,
   "tpm": 47,
   "xtpm": 49.01,
   "fgm": 105,
   "xfgm": 119.9,
   "fga": 257
  },
  "Obi Toppin": {
   "gp": 24,
   "tpm": 36,
   "xtpm": 37.87,
   "fgm": 100,
   "xfgm": 94.24,
   "fga": 199
  },
  "Olivier-Maxence Prosper": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 11.19,
   "fgm": 35,
   "xfgm": 39.59,
   "fga": 78
  },
  "Onyeka Okongwu": {
   "gp": 26,
   "tpm": 49,
   "xtpm": 53.93,
   "fgm": 143,
   "xfgm": 133.75,
   "fga": 295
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
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 59,
   "xfgm": 58.34,
   "fga": 103
  },
  "Ousmane Dieng": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 17.41,
   "fgm": 38,
   "xfgm": 36.81,
   "fga": 86
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.75,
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
   "xfgm": 18.63,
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
   "gp": 26,
   "tpm": 48,
   "xtpm": 45.45,
   "fgm": 213,
   "xfgm": 201.13,
   "fga": 425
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
   "xtpm": 18.86,
   "fgm": 45,
   "xfgm": 46.57,
   "fga": 101
  },
  "Paul George": {
   "gp": 21,
   "tpm": 61,
   "xtpm": 56.84,
   "fgm": 136,
   "xfgm": 134.74,
   "fga": 318
  },
  "Paul Reed": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 5.34,
   "fgm": 97,
   "xfgm": 92.57,
   "fga": 172
  },
  "Payton Pritchard": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 55.28,
   "fgm": 118,
   "xfgm": 114.74,
   "fga": 281
  },
  "Pelle Larsson": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 24.47,
   "fgm": 75,
   "xfgm": 74.25,
   "fga": 156
  },
  "Pete Nance": {
   "gp": 11,
   "tpm": 15,
   "xtpm": 12.5,
   "fgm": 25,
   "xfgm": 20.99,
   "fga": 50
  },
  "Peyton Watson": {
   "gp": 23,
   "tpm": 27,
   "xtpm": 34.73,
   "fgm": 93,
   "xfgm": 109.04,
   "fga": 229
  },
  "Precious Achiuwa": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 6.79,
   "fgm": 84,
   "xfgm": 84.82,
   "fga": 166
  },
  "Quentin Grimes": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 40.54,
   "fgm": 95,
   "xfgm": 93.57,
   "fga": 206
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.18,
   "fgm": 70,
   "xfgm": 68.75,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.42,
   "fgm": 23,
   "xfgm": 24.49,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 17,
   "tpm": 27,
   "xtpm": 30.88,
   "fgm": 130,
   "xfgm": 134.73,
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
   "xfgm": 9.84,
   "fga": 22
  },
  "Rayan Rupert": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.86,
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
   "xtpm": 49.37,
   "fgm": 77,
   "xfgm": 76.56,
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
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 50,
   "xfgm": 50.78,
   "fga": 82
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
   "xtpm": 11.49,
   "fgm": 20,
   "xfgm": 18.3,
   "fga": 44
  },
  "Ronald Holland II": {
   "gp": 23,
   "tpm": 14,
   "xtpm": 17.19,
   "fgm": 51,
   "xfgm": 64.52,
   "fga": 130
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.29,
   "fgm": 29,
   "xfgm": 30.9,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 83,
   "xfgm": 98.6,
   "fga": 161
  },
  "Rui Hachimura": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 42.66,
   "fgm": 113,
   "xfgm": 112.23,
   "fga": 254
  },
  "Ryan Conwell": {
   "gp": 24,
   "tpm": 46,
   "xtpm": 41.72,
   "fgm": 64,
   "xfgm": 63.38,
   "fga": 157
  },
  "Ryan Dunn": {
   "gp": 26,
   "tpm": 17,
   "xtpm": 14.43,
   "fgm": 40,
   "xfgm": 40.11,
   "fga": 84
  },
  "Ryan Kalkbrenner": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 41,
   "xfgm": 38.4,
   "fga": 61
  },
  "Ryan Nembhard": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.36,
   "fgm": 19,
   "xfgm": 21.21,
   "fga": 48
  },
  "Ryan Rollins": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 44.85,
   "fgm": 115,
   "xfgm": 127.62,
   "fga": 280
  },
  "Saddiq Bey": {
   "gp": 28,
   "tpm": 57,
   "xtpm": 59.95,
   "fgm": 134,
   "xfgm": 143.72,
   "fga": 330
  },
  "Sam Hauser": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 52.33,
   "fgm": 79,
   "xfgm": 68.66,
   "fga": 177
  },
  "Sam Merrill": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 37.37,
   "fgm": 58,
   "xfgm": 56.81,
   "fga": 139
  },
  "Sandro Mamukelashvili": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 33.48,
   "fgm": 82,
   "xfgm": 87.41,
   "fga": 190
  },
  "Santi Aldama": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 15.31,
   "fgm": 47,
   "xfgm": 40.3,
   "fga": 89
  },
  "Scoot Henderson": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 51.68,
   "fgm": 104,
   "xfgm": 121.37,
   "fga": 276
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.45,
   "fgm": 224,
   "xfgm": 209.68,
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
   "xtpm": 54.85,
   "fgm": 277,
   "xfgm": 267.15,
   "fga": 590
  },
  "Sidy Cissoko": {
   "gp": 27,
   "tpm": 37,
   "xtpm": 39.84,
   "fgm": 67,
   "xfgm": 72.32,
   "fga": 163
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
   "xtpm": 29.02,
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
   "xtpm": 49.97,
   "fgm": 123,
   "xfgm": 97.24,
   "fga": 235
  },
  "Stephon Castle": {
   "gp": 27,
   "tpm": 64,
   "xtpm": 58.92,
   "fgm": 171,
   "xfgm": 173.92,
   "fga": 386
  },
  "Steven Adams": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 18.65,
   "fga": 31
  },
  "Svi Mykhailiuk": {
   "gp": 23,
   "tpm": 37,
   "xtpm": 35.61,
   "fgm": 55,
   "xfgm": 57.51,
   "fga": 143
  },
  "T.J. McConnell": {
   "gp": 14,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 48,
   "xfgm": 46.71,
   "fga": 99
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
   "xtpm": 31.3,
   "fgm": 112,
   "xfgm": 113.58,
   "fga": 227
  },
  "Tarris Reed Jr.": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 15,
   "xfgm": 16.81,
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
   "xtpm": 21.8,
   "fgm": 67,
   "xfgm": 65.25,
   "fga": 134
  },
  "Terance Mann": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.31,
   "fgm": 6,
   "xfgm": 8.64,
   "fga": 20
  },
  "Terrence Shannon Jr": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 29.63,
   "fgm": 97,
   "xfgm": 97.31,
   "fga": 204
  },
  "Thomas Bryant": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 18.16,
   "fgm": 41,
   "xfgm": 40.69,
   "fga": 88
  },
  "Tidjane Salaün": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 20.03,
   "fgm": 36,
   "xfgm": 33.42,
   "fga": 78
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.98,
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
   "xfgm": 19.97,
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
   "gp": 27,
   "tpm": 75,
   "xtpm": 70.33,
   "fgm": 124,
   "xfgm": 122.87,
   "fga": 287
  },
  "Trae Young": {
   "gp": 27,
   "tpm": 62,
   "xtpm": 60.99,
   "fgm": 134,
   "xfgm": 136.75,
   "fga": 333
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.65,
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
   "xtpm": 42.64,
   "fgm": 74,
   "xfgm": 78.26,
   "fga": 197
  },
  "Tre Jones": {
   "gp": 26,
   "tpm": 7,
   "xtpm": 12.78,
   "fgm": 111,
   "xfgm": 121.91,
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
   "xfgm": 25.53,
   "fga": 49
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.42,
   "fgm": 60,
   "xfgm": 52.2,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 28,
   "tpm": 38,
   "xtpm": 35.82,
   "fgm": 74,
   "xfgm": 69.74,
   "fga": 157
  },
  "Trey Murphy III": {
   "gp": 18,
   "tpm": 46,
   "xtpm": 44.63,
   "fgm": 99,
   "xfgm": 97.41,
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
   "xtpm": 65.98,
   "fgm": 117,
   "xfgm": 98.08,
   "fga": 246
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.09,
   "fgm": 152,
   "xfgm": 138.41,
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
   "xtpm": 68.11,
   "fgm": 188,
   "xfgm": 187.8,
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
   "xtpm": 18.12,
   "fgm": 56,
   "xfgm": 47.64,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 27,
   "tpm": 57,
   "xtpm": 62.42,
   "fgm": 215,
   "xfgm": 215.66,
   "fga": 461
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.76,
   "fgm": 70,
   "xfgm": 69.33,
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
   "gp": 27,
   "tpm": 44,
   "xtpm": 45.24,
   "fgm": 140,
   "xfgm": 149.68,
   "fga": 315
  },
  "Victor Wembanyama": {
   "gp": 26,
   "tpm": 57,
   "xtpm": 59.8,
   "fgm": 308,
   "xfgm": 286.93,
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
   "xfgm": 126.03,
   "fga": 201
  },
  "Walter Clayton Jr.": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 29.08,
   "fgm": 62,
   "xfgm": 58.19,
   "fga": 138
  },
  "Wendell Carter Jr.": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 23.3,
   "fgm": 109,
   "xfgm": 97.18,
   "fga": 195
  },
  "Will Richard": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 20.74,
   "fgm": 49,
   "xfgm": 49.69,
   "fga": 107
  },
  "Will Riley": {
   "gp": 24,
   "tpm": 12,
   "xtpm": 13.21,
   "fgm": 38,
   "xfgm": 38.56,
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
   "xtpm": 47.57,
   "fgm": 176,
   "xfgm": 177.93,
   "fga": 379
  },
  "Yves Missi": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 46.96,
   "fga": 77
  },
  "Zaccharie Risacher": {
   "gp": 26,
   "tpm": 26,
   "xtpm": 31.29,
   "fgm": 95,
   "xfgm": 97.84,
   "fga": 200
  },
  "Zach Collins": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 7.83,
   "fgm": 22,
   "xfgm": 27.74,
   "fga": 57
  },
  "Zach Edey": {
   "gp": 22,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 75,
   "xfgm": 72.34,
   "fga": 127
  },
  "Zach LaVine": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 43.31,
   "fgm": 123,
   "xfgm": 107.45,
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
   "xtpm": 31.03,
   "fgm": 70,
   "xfgm": 59.49,
   "fga": 136
  },
  "Zion Williamson": {
   "gp": 25,
   "tpm": 13,
   "xtpm": 10.64,
   "fgm": 215,
   "xfgm": 208.39,
   "fga": 360
  },
  "Zuby Ejiofor": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 12.15,
   "fgm": 39,
   "xfgm": 41.74,
   "fga": 81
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
