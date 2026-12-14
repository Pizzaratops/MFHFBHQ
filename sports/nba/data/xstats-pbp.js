// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-14 · Saison 2026-27 · Stand 2026-12-13
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Mon, 14 Dec 2026 11:29:54 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-13",
  "players": 495,
  "games": 369,
  "shots": 64664,
  "assetUpdated": "Mon, 14 Dec 2026 11:29:54 GMT",
  "zoneRates": {
   "C3": 0.3711,
   "AB3": 0.353,
   "RA": 0.6581,
   "PAINT": 0.4381,
   "MID": 0.4048
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 27.33,
   "fgm": 132,
   "xfgm": 152.13,
   "fga": 310
  },
  "AJ Green": {
   "gp": 25,
   "tpm": 46,
   "xtpm": 36.92,
   "fgm": 51,
   "xfgm": 41.35,
   "fga": 114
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
   "gp": 22,
   "tpm": 20,
   "xtpm": 26.36,
   "fgm": 78,
   "xfgm": 88.71,
   "fga": 181
  },
  "Aaron Nesmith": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 41.74,
   "fgm": 85,
   "xfgm": 96.52,
   "fga": 219
  },
  "Aaron Wiggins": {
   "gp": 24,
   "tpm": 66,
   "xtpm": 59.21,
   "fgm": 129,
   "xfgm": 121.65,
   "fga": 291
  },
  "Ace Bailey": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 51.29,
   "fgm": 147,
   "xfgm": 139.93,
   "fga": 317
  },
  "Aday Mara": {
   "gp": 20,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 91,
   "xfgm": 86.68,
   "fga": 147
  },
  "Adem Bona": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 24,
   "xfgm": 29.69,
   "fga": 49
  },
  "Adou Thiero": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 1.11,
   "fgm": 5,
   "xfgm": 9.89,
   "fga": 17
  },
  "Ajay Mitchell": {
   "gp": 23,
   "tpm": 24,
   "xtpm": 25.25,
   "fgm": 157,
   "xfgm": 158.59,
   "fga": 325
  },
  "Al Horford": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 24.19,
   "fgm": 34,
   "xfgm": 43.06,
   "fga": 104
  },
  "Alex Caruso": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 25.56,
   "fgm": 55,
   "xfgm": 50.27,
   "fga": 116
  },
  "Alex Karaban": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.55,
   "fgm": 2,
   "xfgm": 4.21,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.23,
   "fgm": 7,
   "xfgm": 8.68,
   "fga": 18
  },
  "Alex Sarr": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 28.04,
   "fgm": 94,
   "xfgm": 88.82,
   "fga": 186
  },
  "Alijah Martin": {
   "gp": 22,
   "tpm": 16,
   "xtpm": 11.78,
   "fgm": 40,
   "xfgm": 34.37,
   "fga": 70
  },
  "Allen Graves": {
   "gp": 24,
   "tpm": 22,
   "xtpm": 23.54,
   "fgm": 54,
   "xfgm": 55.67,
   "fga": 123
  },
  "Alperen Sengun": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 18.11,
   "fgm": 197,
   "xfgm": 188.23,
   "fga": 350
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
   "gp": 24,
   "tpm": 11,
   "xtpm": 9.34,
   "fgm": 161,
   "xfgm": 155.23,
   "fga": 277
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
   "gp": 21,
   "tpm": 41,
   "xtpm": 39.33,
   "fgm": 97,
   "xfgm": 104.69,
   "fga": 244
  },
  "Andrew Wiggins": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 32.08,
   "fgm": 73,
   "xfgm": 74.08,
   "fga": 172
  },
  "Anfernee Simons": {
   "gp": 26,
   "tpm": 57,
   "xtpm": 53.12,
   "fgm": 89,
   "xfgm": 87.81,
   "fga": 217
  },
  "Anthony Black": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 28.48,
   "fgm": 85,
   "xfgm": 91.5,
   "fga": 201
  },
  "Anthony Davis": {
   "gp": 22,
   "tpm": 14,
   "xtpm": 15.57,
   "fgm": 207,
   "xfgm": 197.96,
   "fga": 393
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.96,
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
   "xtpm": 2.86,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 108,
   "xfgm": 115.14,
   "fga": 199
  },
  "Austin Reaves": {
   "gp": 18,
   "tpm": 42,
   "xtpm": 40.04,
   "fgm": 146,
   "xfgm": 132.04,
   "fga": 299
  },
  "Ayo Dosunmu": {
   "gp": 26,
   "tpm": 58,
   "xtpm": 47.33,
   "fgm": 183,
   "xfgm": 176.55,
   "fga": 361
  },
  "Baba Miller": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 3.55,
   "fgm": 23,
   "xfgm": 20.65,
   "fga": 40
  },
  "Bam Adebayo": {
   "gp": 24,
   "tpm": 22,
   "xtpm": 26.43,
   "fgm": 153,
   "xfgm": 140.91,
   "fga": 296
  },
  "Baylor Scheierman": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 29.22,
   "fgm": 51,
   "xfgm": 52.47,
   "fga": 129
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
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.57,
   "fgm": 23,
   "xfgm": 30.82,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 25,
   "tpm": 49,
   "xtpm": 38.66,
   "fgm": 77,
   "xfgm": 68.06,
   "fga": 163
  },
  "Bilal Coulibaly": {
   "gp": 24,
   "tpm": 19,
   "xtpm": 22.97,
   "fgm": 59,
   "xfgm": 62.53,
   "fga": 130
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
   "gp": 24,
   "tpm": 33,
   "xtpm": 33.94,
   "fgm": 70,
   "xfgm": 75.25,
   "fga": 177
  },
  "Bogdan Bogdanović": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 20.71,
   "fgm": 36,
   "xfgm": 30.93,
   "fga": 81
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
   "gp": 26,
   "tpm": 68,
   "xtpm": 54.22,
   "fgm": 112,
   "xfgm": 101.04,
   "fga": 238
  },
  "Braden Smith": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 7.49,
   "fgm": 26,
   "xfgm": 28.44,
   "fga": 64
  },
  "Branden Carlson": {
   "gp": 17,
   "tpm": 2,
   "xtpm": 6.45,
   "fgm": 13,
   "xfgm": 15.4,
   "fga": 33
  },
  "Brandin Podziemski": {
   "gp": 22,
   "tpm": 62,
   "xtpm": 54.01,
   "fgm": 129,
   "xfgm": 109.85,
   "fga": 265
  },
  "Brandon Ingram": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 14.19,
   "fgm": 53,
   "xfgm": 54.95,
   "fga": 131
  },
  "Brandon Miller": {
   "gp": 21,
   "tpm": 59,
   "xtpm": 71.96,
   "fgm": 142,
   "xfgm": 162.66,
   "fga": 390
  },
  "Brandon Williams": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 13.81,
   "fgm": 58,
   "xfgm": 65.11,
   "fga": 140
  },
  "Brayden Burries": {
   "gp": 26,
   "tpm": 29,
   "xtpm": 32.68,
   "fgm": 106,
   "xfgm": 108.17,
   "fga": 237
  },
  "Brice Sensabaugh": {
   "gp": 26,
   "tpm": 56,
   "xtpm": 46.45,
   "fgm": 120,
   "xfgm": 102.5,
   "fga": 250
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
   "gp": 24,
   "tpm": 38,
   "xtpm": 33.29,
   "fgm": 116,
   "xfgm": 104.26,
   "fga": 228
  },
  "Brooks Barnhizer": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 8,
   "xfgm": 8.62,
   "fga": 15
  },
  "Bruce Thornton": {
   "gp": 14,
   "tpm": 4,
   "xtpm": 3.55,
   "fgm": 9,
   "xfgm": 8.08,
   "fga": 20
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
   "gp": 13,
   "tpm": 13,
   "xtpm": 10.01,
   "fgm": 30,
   "xfgm": 25.11,
   "fga": 55
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.78,
   "fgm": 25,
   "xfgm": 26.94,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 22,
   "tpm": 57,
   "xtpm": 43.13,
   "fgm": 87,
   "xfgm": 72.35,
   "fga": 171
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.08,
   "fgm": 74,
   "xfgm": 75.18,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.59,
   "fgm": 128,
   "xfgm": 125.0,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 3.18,
   "fgm": 1,
   "xfgm": 3.62,
   "fga": 10
  },
  "Caleb Martin": {
   "gp": 16,
   "tpm": 21,
   "xtpm": 15.7,
   "fgm": 39,
   "xfgm": 34.15,
   "fga": 79
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.25,
   "fgm": 68,
   "xfgm": 75.14,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.2,
   "fgm": 4,
   "xfgm": 7.8,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 38.94,
   "fgm": 121,
   "xfgm": 94.42,
   "fga": 229
  },
  "Cam Thomas": {
   "gp": 5,
   "tpm": 5,
   "xtpm": 4.25,
   "fgm": 15,
   "xfgm": 14.93,
   "fga": 34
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
   "xtpm": 31.86,
   "fgm": 88,
   "xfgm": 97.62,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.59,
   "fgm": 8,
   "xfgm": 8.06,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 20,
   "tpm": 41,
   "xtpm": 42.04,
   "fgm": 88,
   "xfgm": 88.12,
   "fga": 202
  },
  "Caris LeVert": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 9.27,
   "fga": 18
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
   "gp": 25,
   "tpm": 24,
   "xtpm": 25.8,
   "fgm": 33,
   "xfgm": 37.17,
   "fga": 91
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.57,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 25,
   "tpm": 61,
   "xtpm": 53.16,
   "fgm": 144,
   "xfgm": 138.19,
   "fga": 312
  },
  "Chaney Johnson": {
   "gp": 16,
   "tpm": 9,
   "xtpm": 9.66,
   "fgm": 22,
   "xfgm": 27.54,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 91,
   "xfgm": 77.28,
   "fga": 138
  },
  "Chaz Lanier": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 8.9,
   "fgm": 15,
   "xfgm": 12.12,
   "fga": 31
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 11,
   "xfgm": 14.6,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.94,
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
   "gp": 9,
   "tpm": 9,
   "xtpm": 11.41,
   "fgm": 12,
   "xfgm": 14.66,
   "fga": 38
  },
  "Christian Anderson": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 27.65,
   "fgm": 53,
   "xfgm": 50.21,
   "fga": 123
  },
  "Christian Braun": {
   "gp": 22,
   "tpm": 37,
   "xtpm": 36.07,
   "fgm": 112,
   "xfgm": 108.07,
   "fga": 223
  },
  "Clint Capela": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 10.53,
   "fga": 17
  },
  "Coby White": {
   "gp": 16,
   "tpm": 39,
   "xtpm": 41.38,
   "fgm": 96,
   "xfgm": 106.54,
   "fga": 239
  },
  "Cody Williams": {
   "gp": 14,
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
   "gp": 24,
   "tpm": 51,
   "xtpm": 50.67,
   "fgm": 84,
   "xfgm": 79.97,
   "fga": 203
  },
  "Collin Murray-Boyles": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 12.08,
   "fgm": 71,
   "xfgm": 80.17,
   "fga": 152
  },
  "Collin Sexton": {
   "gp": 23,
   "tpm": 20,
   "xtpm": 27.75,
   "fgm": 84,
   "xfgm": 88.53,
   "fga": 190
  },
  "Cooper Flagg": {
   "gp": 22,
   "tpm": 33,
   "xtpm": 38.27,
   "fgm": 188,
   "xfgm": 186.5,
   "fga": 395
  },
  "Corey Kispert": {
   "gp": 17,
   "tpm": 31,
   "xtpm": 26.55,
   "fgm": 55,
   "xfgm": 47.6,
   "fga": 110
  },
  "Cormac Ryan": {
   "gp": 1,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 1.36,
   "fga": 3
  },
  "Craig Porter Jr.": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.52,
   "fga": 23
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
   "gp": 16,
   "tpm": 9,
   "xtpm": 10.29,
   "fgm": 16,
   "xfgm": 16.87,
   "fga": 41
  },
  "Dailyn Swain": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.82,
   "fgm": 10,
   "xfgm": 9.4,
   "fga": 20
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
   "gp": 5,
   "tpm": 3,
   "xtpm": 2.51,
   "fgm": 5,
   "xfgm": 3.6,
   "fga": 9
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.01,
   "fgm": 106,
   "xfgm": 114.15,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 2.49,
   "fgm": 93,
   "xfgm": 79.36,
   "fga": 136
  },
  "Daniss Jenkins": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 48.09,
   "fgm": 124,
   "xfgm": 123.58,
   "fga": 285
  },
  "Danny Wolf": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 31.04,
   "fgm": 62,
   "xfgm": 59.77,
   "fga": 135
  },
  "Darius Acuff Jr.": {
   "gp": 24,
   "tpm": 74,
   "xtpm": 77.37,
   "fgm": 224,
   "xfgm": 235.96,
   "fga": 548
  },
  "Darius Garland": {
   "gp": 24,
   "tpm": 58,
   "xtpm": 54.42,
   "fgm": 173,
   "xfgm": 157.68,
   "fga": 365
  },
  "Darryn Peterson": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 50.61,
   "fgm": 146,
   "xfgm": 152.52,
   "fga": 355
  },
  "David Jones Garcia": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 4.97,
   "fga": 11
  },
  "Davion Mitchell": {
   "gp": 24,
   "tpm": 52,
   "xtpm": 43.98,
   "fgm": 141,
   "xfgm": 132.26,
   "fga": 280
  },
  "Day'Ron Sharpe": {
   "gp": 24,
   "tpm": 8,
   "xtpm": 8.25,
   "fgm": 88,
   "xfgm": 90.9,
   "fga": 156
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.64,
   "fgm": 94,
   "xfgm": 93.2,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 42.25,
   "fgm": 112,
   "xfgm": 109.52,
   "fga": 255
  },
  "De'Anthony Melton": {
   "gp": 23,
   "tpm": 49,
   "xtpm": 44.46,
   "fgm": 71,
   "xfgm": 77.47,
   "fga": 190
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
   "gp": 21,
   "tpm": 3,
   "xtpm": 8.65,
   "fgm": 70,
   "xfgm": 73.65,
   "fga": 165
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.21,
   "fgm": 24,
   "xfgm": 25.8,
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
   "gp": 11,
   "tpm": 9,
   "xtpm": 10.36,
   "fgm": 50,
   "xfgm": 58.13,
   "fga": 118
  },
  "Deni Avdija": {
   "gp": 23,
   "tpm": 52,
   "xtpm": 47.43,
   "fgm": 184,
   "xfgm": 183.26,
   "fga": 372
  },
  "Dennis Schröder": {
   "gp": 12,
   "tpm": 10,
   "xtpm": 14.9,
   "fgm": 37,
   "xfgm": 48.08,
   "fga": 103
  },
  "Derik Queen": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 11.72,
   "fgm": 110,
   "xfgm": 115.72,
   "fga": 217
  },
  "Derrick Jones Jr.": {
   "gp": 23,
   "tpm": 36,
   "xtpm": 28.85,
   "fgm": 92,
   "xfgm": 84.01,
   "fga": 172
  },
  "Derrick White": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 50.37,
   "fgm": 116,
   "xfgm": 116.77,
   "fga": 277
  },
  "Desmond Bane": {
   "gp": 22,
   "tpm": 91,
   "xtpm": 75.28,
   "fgm": 136,
   "xfgm": 127.54,
   "fga": 315
  },
  "Devin Booker": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 50.54,
   "fgm": 195,
   "xfgm": 181.96,
   "fga": 427
  },
  "Devin Carter": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 0,
   "xfgm": 1.14,
   "fga": 3
  },
  "Devin Vassell": {
   "gp": 24,
   "tpm": 44,
   "xtpm": 44.81,
   "fgm": 98,
   "xfgm": 102.59,
   "fga": 239
  },
  "Dillon Brooks": {
   "gp": 24,
   "tpm": 52,
   "xtpm": 40.75,
   "fgm": 162,
   "xfgm": 142.58,
   "fga": 327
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
   "gp": 23,
   "tpm": 5,
   "xtpm": 5.31,
   "fgm": 122,
   "xfgm": 111.23,
   "fga": 203
  },
  "Dominick Barlow": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 1.1,
   "fgm": 39,
   "xfgm": 35.28,
   "fga": 58
  },
  "Donovan Clingan": {
   "gp": 25,
   "tpm": 22,
   "xtpm": 22.26,
   "fgm": 116,
   "xfgm": 111.45,
   "fga": 208
  },
  "Donovan Mitchell": {
   "gp": 24,
   "tpm": 62,
   "xtpm": 61.63,
   "fgm": 224,
   "xfgm": 210.85,
   "fga": 453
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
   "xtpm": 0.71,
   "fgm": 4,
   "xfgm": 2.24,
   "fga": 5
  },
  "Draymond Green": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 13.15,
   "fgm": 28,
   "xfgm": 34.1,
   "fga": 74
  },
  "Dru Smith": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.92,
   "fgm": 5,
   "xfgm": 7.87,
   "fga": 18
  },
  "Duncan Robinson": {
   "gp": 17,
   "tpm": 57,
   "xtpm": 53.56,
   "fgm": 82,
   "xfgm": 77.91,
   "fga": 197
  },
  "Duop Reath": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.2,
   "fgm": 8,
   "xfgm": 6.92,
   "fga": 15
  },
  "Dylan Cardwell": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 23,
   "xfgm": 22.06,
   "fga": 38
  },
  "Dylan Harper": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 24.77,
   "fgm": 150,
   "xfgm": 141.67,
   "fga": 282
  },
  "Dyson Daniels": {
   "gp": 24,
   "tpm": 9,
   "xtpm": 14.57,
   "fgm": 99,
   "xfgm": 104.2,
   "fga": 203
  },
  "Ebuka Okorie": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 2.47,
   "fgm": 10,
   "xfgm": 12.49,
   "fga": 25
  },
  "Egor Dëmin": {
   "gp": 18,
   "tpm": 29,
   "xtpm": 36.12,
   "fgm": 55,
   "xfgm": 69.5,
   "fga": 159
  },
  "Elijah Harkless": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 4.64,
   "fgm": 10,
   "xfgm": 17.04,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 28.69,
   "fgm": 45,
   "xfgm": 44.67,
   "fga": 115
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
   "gp": 14,
   "tpm": 24,
   "xtpm": 18.77,
   "fgm": 88,
   "xfgm": 81.78,
   "fga": 161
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
   "gp": 23,
   "tpm": 25,
   "xtpm": 36.6,
   "fgm": 212,
   "xfgm": 213.75,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 21,
   "tpm": 54,
   "xtpm": 51.67,
   "fgm": 91,
   "xfgm": 84.72,
   "fga": 218
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.05,
   "fgm": 27,
   "xfgm": 33.38,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 7,
   "tpm": 7,
   "xtpm": 8.14,
   "fgm": 10,
   "xfgm": 13.08,
   "fga": 34
  },
  "Gary Payton II": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 12.48,
   "fgm": 41,
   "xfgm": 42.08,
   "fga": 86
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.29,
   "fgm": 15,
   "xfgm": 18.68,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 35.67,
   "fgm": 61,
   "xfgm": 66.25,
   "fga": 160
  },
  "Giannis Antetokounmpo": {
   "gp": 22,
   "tpm": 12,
   "xtpm": 15.89,
   "fgm": 238,
   "xfgm": 216.81,
   "fga": 395
  },
  "Goga Bitadze": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 42,
   "xfgm": 42.83,
   "fga": 69
  },
  "Gradey Dick": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 8.92,
   "fgm": 43,
   "xfgm": 43.65,
   "fga": 85
  },
  "Graham Ike": {
   "gp": 15,
   "tpm": 5,
   "xtpm": 3.9,
   "fgm": 20,
   "xfgm": 23.16,
   "fga": 45
  },
  "Grant Nelson": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 8,
   "xfgm": 8.79,
   "fga": 15
  },
  "Grant Williams": {
   "gp": 10,
   "tpm": 16,
   "xtpm": 18.61,
   "fgm": 28,
   "xfgm": 28.28,
   "fga": 70
  },
  "Grayson Allen": {
   "gp": 19,
   "tpm": 57,
   "xtpm": 46.38,
   "fgm": 78,
   "xfgm": 70.92,
   "fga": 178
  },
  "Gui Santos": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 18.87,
   "fgm": 55,
   "xfgm": 57.68,
   "fga": 122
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
   "gp": 23,
   "tpm": 20,
   "xtpm": 20.36,
   "fgm": 35,
   "xfgm": 39.65,
   "fga": 90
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
   "gp": 24,
   "tpm": 24,
   "xtpm": 27.4,
   "fgm": 56,
   "xfgm": 76.6,
   "fga": 165
  },
  "Hugo González": {
   "gp": 25,
   "tpm": 15,
   "xtpm": 18.0,
   "fgm": 36,
   "xfgm": 37.07,
   "fga": 82
  },
  "Immanuel Quickley": {
   "gp": 21,
   "tpm": 54,
   "xtpm": 56.07,
   "fgm": 121,
   "xfgm": 120.13,
   "fga": 295
  },
  "Isaac Jones": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 1,
   "xfgm": 1.69,
   "fga": 3
  },
  "Isaac Okoro": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 27.21,
   "fgm": 59,
   "xfgm": 67.35,
   "fga": 139
  },
  "Isaiah Collier": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 7.47,
   "fgm": 40,
   "xfgm": 40.18,
   "fga": 86
  },
  "Isaiah Crawford": {
   "gp": 15,
   "tpm": 5,
   "xtpm": 4.29,
   "fgm": 11,
   "xfgm": 9.12,
   "fga": 20
  },
  "Isaiah Evans": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.88,
   "fgm": 2,
   "xfgm": 5.29,
   "fga": 12
  },
  "Isaiah Hartenstein": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.45,
   "fgm": 82,
   "xfgm": 86.16,
   "fga": 156
  },
  "Isaiah Jackson": {
   "gp": 23,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 78,
   "xfgm": 72.28,
   "fga": 124
  },
  "Isaiah Joe": {
   "gp": 14,
   "tpm": 40,
   "xtpm": 37.64,
   "fgm": 65,
   "xfgm": 58.65,
   "fga": 148
  },
  "Isaiah Stewart": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 17.05,
   "fgm": 82,
   "xfgm": 77.12,
   "fga": 153
  },
  "Ivica Zubac": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 96,
   "xfgm": 99.11,
   "fga": 169
  },
  "Ja Morant": {
   "gp": 10,
   "tpm": 17,
   "xtpm": 17.02,
   "fgm": 66,
   "xfgm": 66.98,
   "fga": 145
  },
  "Ja'Kobe Walter": {
   "gp": 24,
   "tpm": 52,
   "xtpm": 53.55,
   "fgm": 89,
   "xfgm": 93.78,
   "fga": 225
  },
  "Ja'Kobi Gillespie": {
   "gp": 6,
   "tpm": 7,
   "xtpm": 5.3,
   "fgm": 9,
   "xfgm": 7.27,
   "fga": 18
  },
  "Jabari Smith Jr.": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 50.09,
   "fgm": 135,
   "xfgm": 127.04,
   "fga": 285
  },
  "Jabari Walker": {
   "gp": 22,
   "tpm": 10,
   "xtpm": 13.54,
   "fgm": 49,
   "xfgm": 54.78,
   "fga": 102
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
   "xfgm": 4.6,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.88,
   "fgm": 2,
   "xfgm": 4.73,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 25,
   "tpm": 39,
   "xtpm": 37.7,
   "fgm": 174,
   "xfgm": 155.88,
   "fga": 330
  },
  "Jae'Sean Tate": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 4,
   "xfgm": 6.17,
   "fga": 11
  },
  "Jahmai Mashack": {
   "gp": 15,
   "tpm": 2,
   "xtpm": 2.49,
   "fgm": 4,
   "xfgm": 9.47,
   "fga": 19
  },
  "Jaime Jaquez Jr.": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 38.62,
   "fgm": 130,
   "xfgm": 129.08,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 23,
   "tpm": 22,
   "xtpm": 19.25,
   "fgm": 53,
   "xfgm": 58.21,
   "fga": 119
  },
  "Jakob Poeltl": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 95,
   "xfgm": 90.92,
   "fga": 163
  },
  "Jalen Brunson": {
   "gp": 25,
   "tpm": 64,
   "xtpm": 62.62,
   "fgm": 228,
   "xfgm": 234.32,
   "fga": 534
  },
  "Jalen Duren": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.21,
   "fga": 17
  },
  "Jalen Green": {
   "gp": 23,
   "tpm": 29,
   "xtpm": 33.72,
   "fgm": 111,
   "xfgm": 127.17,
   "fga": 269
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.0,
   "fgm": 153,
   "xfgm": 160.19,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 3.4,
   "fga": 8
  },
  "Jalen Slawson": {
   "gp": 22,
   "tpm": 9,
   "xtpm": 8.51,
   "fgm": 34,
   "xfgm": 33.56,
   "fga": 66
  },
  "Jalen Smith": {
   "gp": 21,
   "tpm": 44,
   "xtpm": 40.22,
   "fgm": 105,
   "xfgm": 95.1,
   "fga": 203
  },
  "Jalen Suggs": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 26.27,
   "fgm": 51,
   "xfgm": 59.94,
   "fga": 141
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 15,
   "xfgm": 19.11,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 18,
   "tpm": 11,
   "xtpm": 14.28,
   "fgm": 25,
   "xfgm": 25.42,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 22,
   "tpm": 69,
   "xtpm": 54.94,
   "fgm": 192,
   "xfgm": 167.46,
   "fga": 379
  },
  "Jamal Shead": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 27.66,
   "fgm": 67,
   "xfgm": 77.14,
   "fga": 173
  },
  "Jamaree Bouyea": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 10,
   "xfgm": 7.18,
   "fga": 14
  },
  "James Harden": {
   "gp": 23,
   "tpm": 65,
   "xtpm": 58.77,
   "fgm": 123,
   "xfgm": 133.46,
   "fga": 304
  },
  "James Wiseman": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 19,
   "xfgm": 17.95,
   "fga": 30
  },
  "Jamison Battle": {
   "gp": 24,
   "tpm": 51,
   "xtpm": 42.37,
   "fgm": 81,
   "xfgm": 68.8,
   "fga": 166
  },
  "Jarace Walker": {
   "gp": 20,
   "tpm": 15,
   "xtpm": 20.23,
   "fgm": 36,
   "xfgm": 49.23,
   "fga": 109
  },
  "Jared McCain": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 60.88,
   "fgm": 133,
   "xfgm": 136.92,
   "fga": 313
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.98,
   "fgm": 22,
   "xfgm": 20.1,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.22,
   "fgm": 16,
   "xfgm": 20.77,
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
   "gp": 22,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 109,
   "xfgm": 101.13,
   "fga": 170
  },
  "Jase Richardson": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 12.87,
   "fgm": 28,
   "xfgm": 36.69,
   "fga": 83
  },
  "Javon Small": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 20.9,
   "fgm": 53,
   "xfgm": 57.15,
   "fga": 129
  },
  "Javonte Green": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 29.17,
   "fgm": 50,
   "xfgm": 51.47,
   "fga": 119
  },
  "Jaxson Hayes": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 81,
   "xfgm": 67.85,
   "fga": 120
  },
  "Jay Huff": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 18.93,
   "fgm": 53,
   "xfgm": 45.9,
   "fga": 97
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.32,
   "fgm": 127,
   "xfgm": 122.82,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.04,
   "fgm": 18,
   "xfgm": 18.43,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 26,
   "tpm": 51,
   "xtpm": 43.65,
   "fgm": 99,
   "xfgm": 85.52,
   "fga": 202
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.25,
   "fgm": 16,
   "xfgm": 16.39,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 10,
   "tpm": 7,
   "xtpm": 11.46,
   "fgm": 8,
   "xfgm": 15.59,
   "fga": 39
  },
  "Jaylon Tyson": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 25.71,
   "fgm": 41,
   "xfgm": 52.29,
   "fga": 118
  },
  "Jayson Kent": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 14.67,
   "fgm": 20,
   "xfgm": 22.28,
   "fga": 54
  },
  "Jayson Tatum": {
   "gp": 23,
   "tpm": 67,
   "xtpm": 68.67,
   "fgm": 197,
   "xfgm": 205.77,
   "fga": 459
  },
  "Jerami Grant": {
   "gp": 16,
   "tpm": 27,
   "xtpm": 21.95,
   "fgm": 57,
   "xfgm": 57.05,
   "fga": 125
  },
  "Jeremiah Fears": {
   "gp": 26,
   "tpm": 28,
   "xtpm": 37.9,
   "fgm": 147,
   "xfgm": 179.31,
   "fga": 365
  },
  "Jericho Sims": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 6,
   "xfgm": 8.05,
   "fga": 14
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
   "gp": 18,
   "tpm": 24,
   "xtpm": 21.36,
   "fgm": 29,
   "xfgm": 27.37,
   "fga": 73
  },
  "Joan Beringer": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.15,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 11,
   "tpm": 10,
   "xtpm": 9.62,
   "fgm": 30,
   "xfgm": 27.57,
   "fga": 57
  },
  "Joel Embiid": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 19.08,
   "fgm": 111,
   "xfgm": 134.65,
   "fga": 283
  },
  "John Collins": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 32.12,
   "fgm": 110,
   "xfgm": 104.9,
   "fga": 216
  },
  "John Tonje": {
   "gp": 7,
   "tpm": 2,
   "xtpm": 3.92,
   "fgm": 5,
   "xfgm": 8.09,
   "fga": 18
  },
  "Johni Broome": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 3,
   "xfgm": 3.44,
   "fga": 6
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
   "gp": 25,
   "tpm": 41,
   "xtpm": 37.16,
   "fgm": 127,
   "xfgm": 140.6,
   "fga": 283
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
   "xtpm": 5.0,
   "fgm": 27,
   "xfgm": 27.32,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 32.7,
   "fgm": 59,
   "xfgm": 62.75,
   "fga": 147
  },
  "Jordan Hawkins": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 22.72,
   "fgm": 40,
   "xfgm": 38.2,
   "fga": 95
  },
  "Jordan McLaughlin": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 7.19,
   "fgm": 19,
   "xfgm": 21.44,
   "fga": 46
  },
  "Jordan Poole": {
   "gp": 20,
   "tpm": 37,
   "xtpm": 32.22,
   "fgm": 63,
   "xfgm": 66.19,
   "fga": 151
  },
  "Jordan Walsh": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 19.37,
   "fgm": 46,
   "xfgm": 45.62,
   "fga": 97
  },
  "Jose Alvarado": {
   "gp": 18,
   "tpm": 16,
   "xtpm": 13.9,
   "fgm": 28,
   "xfgm": 26.39,
   "fga": 63
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.23,
   "fgm": 13,
   "xfgm": 17.72,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 22,
   "tpm": 25,
   "xtpm": 30.77,
   "fgm": 91,
   "xfgm": 105.37,
   "fga": 220
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.12,
   "fgm": 32,
   "xfgm": 32.18,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 20,
   "tpm": 28,
   "xtpm": 31.3,
   "fgm": 59,
   "xfgm": 69.9,
   "fga": 156
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.65,
   "fgm": 13,
   "xfgm": 15.03,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 25,
   "tpm": 14,
   "xtpm": 19.41,
   "fgm": 28,
   "xfgm": 39.51,
   "fga": 93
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
   "xtpm": 45.89,
   "fgm": 104,
   "xfgm": 104.66,
   "fga": 235
  },
  "Julian Champagnie": {
   "gp": 26,
   "tpm": 68,
   "xtpm": 63.68,
   "fgm": 92,
   "xfgm": 85.58,
   "fga": 217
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
   "gp": 7,
   "tpm": 13,
   "xtpm": 13.14,
   "fgm": 25,
   "xfgm": 24.43,
   "fga": 60
  },
  "Julius Randle": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 42.53,
   "fgm": 183,
   "xfgm": 179.8,
   "fga": 375
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.49,
   "fgm": 12,
   "xfgm": 10.82,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 7.12,
   "fgm": 13,
   "xfgm": 13.41,
   "fga": 31
  },
  "Jusuf Nurkić": {
   "gp": 7,
   "tpm": 5,
   "xtpm": 3.88,
   "fgm": 23,
   "xfgm": 18.57,
   "fga": 37
  },
  "Karim López": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 3,
   "xfgm": 3.1,
   "fga": 7
  },
  "Karl-Anthony Towns": {
   "gp": 23,
   "tpm": 44,
   "xtpm": 40.28,
   "fgm": 180,
   "xfgm": 169.34,
   "fga": 333
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.43,
   "fgm": 42,
   "xfgm": 40.04,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 22.02,
   "fgm": 49,
   "xfgm": 51.37,
   "fga": 111
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.94,
   "fgm": 12,
   "xfgm": 17.17,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 24,
   "tpm": 31,
   "xtpm": 34.32,
   "fgm": 65,
   "xfgm": 83.49,
   "fga": 195
  },
  "Keegan Murray": {
   "gp": 16,
   "tpm": 20,
   "xtpm": 24.93,
   "fgm": 73,
   "xfgm": 75.8,
   "fga": 175
  },
  "Kel'el Ware": {
   "gp": 26,
   "tpm": 23,
   "xtpm": 26.55,
   "fgm": 107,
   "xfgm": 117.9,
   "fga": 225
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.81,
   "fgm": 75,
   "xfgm": 86.09,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 23,
   "tpm": 34,
   "xtpm": 36.13,
   "fgm": 103,
   "xfgm": 100.05,
   "fga": 214
  },
  "Kenrich Williams": {
   "gp": 25,
   "tpm": 41,
   "xtpm": 34.37,
   "fgm": 78,
   "xfgm": 79.21,
   "fga": 175
  },
  "Kentavious Caldwell-Pope": {
   "gp": 26,
   "tpm": 38,
   "xtpm": 30.63,
   "fgm": 57,
   "xfgm": 51.12,
   "fga": 128
  },
  "Keon Ellis": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 25.21,
   "fgm": 34,
   "xfgm": 39.58,
   "fga": 98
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
   "gp": 25,
   "tpm": 43,
   "xtpm": 37.29,
   "fgm": 176,
   "xfgm": 144.69,
   "fga": 335
  },
  "Kevin Huerter": {
   "gp": 23,
   "tpm": 31,
   "xtpm": 36.9,
   "fgm": 87,
   "xfgm": 88.45,
   "fga": 204
  },
  "Kevin Porter Jr.": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 2.84,
   "fgm": 13,
   "xfgm": 12.66,
   "fga": 28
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
   "gp": 25,
   "tpm": 58,
   "xtpm": 58.38,
   "fgm": 168,
   "xfgm": 157.87,
   "fga": 373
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
   "gp": 24,
   "tpm": 2,
   "xtpm": 3.21,
   "fgm": 69,
   "xfgm": 66.99,
   "fga": 116
  },
  "Khris Middleton": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 9.31,
   "fgm": 22,
   "xfgm": 20.27,
   "fga": 50
  },
  "Kingston Flemings": {
   "gp": 20,
   "tpm": 11,
   "xtpm": 12.41,
   "fgm": 56,
   "xfgm": 65.37,
   "fga": 132
  },
  "Klay Thompson": {
   "gp": 23,
   "tpm": 83,
   "xtpm": 74.33,
   "fgm": 110,
   "xfgm": 101.32,
   "fga": 266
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
   "xtpm": 4.27,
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
   "gp": 23,
   "tpm": 28,
   "xtpm": 27.66,
   "fgm": 49,
   "xfgm": 53.05,
   "fga": 126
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
   "gp": 24,
   "tpm": 14,
   "xtpm": 17.43,
   "fgm": 59,
   "xfgm": 64.35,
   "fga": 131
  },
  "Kris Murray": {
   "gp": 22,
   "tpm": 10,
   "xtpm": 17.89,
   "fgm": 39,
   "xfgm": 41.15,
   "fga": 85
  },
  "Kyle Anderson": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.79,
   "fga": 20
  },
  "Kyle Filipowski": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 8.88,
   "fgm": 35,
   "xfgm": 36.5,
   "fga": 75
  },
  "Kyle Kuzma": {
   "gp": 23,
   "tpm": 41,
   "xtpm": 43.06,
   "fgm": 109,
   "xfgm": 113.22,
   "fga": 241
  },
  "Kyrie Irving": {
   "gp": 19,
   "tpm": 51,
   "xtpm": 55.38,
   "fgm": 136,
   "xfgm": 136.59,
   "fga": 320
  },
  "Kyshawn George": {
   "gp": 25,
   "tpm": 65,
   "xtpm": 56.44,
   "fgm": 164,
   "xfgm": 157.81,
   "fga": 348
  },
  "LJ Cryer": {
   "gp": 16,
   "tpm": 24,
   "xtpm": 21.61,
   "fgm": 33,
   "xfgm": 32.36,
   "fga": 84
  },
  "LaMelo Ball": {
   "gp": 19,
   "tpm": 63,
   "xtpm": 62.02,
   "fgm": 118,
   "xfgm": 121.02,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 7.43,
   "fgm": 25,
   "xfgm": 23.48,
   "fga": 56
  },
  "Landry Shamet": {
   "gp": 25,
   "tpm": 60,
   "xtpm": 47.23,
   "fgm": 93,
   "xfgm": 81.94,
   "fga": 194
  },
  "Larry Nance Jr.": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 17.27,
   "fgm": 37,
   "xfgm": 33.21,
   "fga": 74
  },
  "Lauri Markkanen": {
   "gp": 10,
   "tpm": 32,
   "xtpm": 30.47,
   "fgm": 54,
   "xfgm": 57.5,
   "fga": 138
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
   "gp": 20,
   "tpm": 32,
   "xtpm": 28.71,
   "fgm": 134,
   "xfgm": 128.94,
   "fga": 262
  },
  "Leaky Black": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 17.87,
   "fgm": 27,
   "xfgm": 30.23,
   "fga": 73
  },
  "Leonard Miller": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 11.41,
   "fgm": 27,
   "xfgm": 32.18,
   "fga": 65
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.39,
   "fgm": 9,
   "xfgm": 14.0,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 36.49,
   "fgm": 72,
   "xfgm": 83.72,
   "fga": 182
  },
  "Luka Dončić": {
   "gp": 21,
   "tpm": 96,
   "xtpm": 96.58,
   "fgm": 241,
   "xfgm": 219.18,
   "fga": 531
  },
  "Luka Garza": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 17.83,
   "fgm": 42,
   "xfgm": 44.36,
   "fga": 97
  },
  "Luke Kennard": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 30.17,
   "fgm": 56,
   "xfgm": 45.21,
   "fga": 118
  },
  "Luke Kornet": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 38.35,
   "fga": 62
  },
  "Malachi Smith": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 5,
   "xfgm": 4.77,
   "fga": 10
  },
  "Malevy Leons": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 1.8,
   "fgm": 3,
   "xfgm": 7.94,
   "fga": 16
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
   "gp": 20,
   "tpm": 21,
   "xtpm": 24.43,
   "fgm": 51,
   "xfgm": 56.94,
   "fga": 135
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
   "xtpm": 12.15,
   "fgm": 23,
   "xfgm": 21.93,
   "fga": 55
  },
  "Marcus Smart": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 26.4,
   "fgm": 43,
   "xfgm": 47.86,
   "fga": 117
  },
  "Mario Hezonja": {
   "gp": 23,
   "tpm": 23,
   "xtpm": 27.49,
   "fgm": 75,
   "xfgm": 78.01,
   "fga": 163
  },
  "Marvin Bagley III": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 5.7,
   "fgm": 54,
   "xfgm": 55.12,
   "fga": 103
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
   "gp": 24,
   "tpm": 51,
   "xtpm": 49.84,
   "fgm": 125,
   "xfgm": 129.17,
   "fga": 275
  },
  "Matisse Thybulle": {
   "gp": 24,
   "tpm": 37,
   "xtpm": 35.29,
   "fgm": 61,
   "xfgm": 55.9,
   "fga": 136
  },
  "Max Christie": {
   "gp": 20,
   "tpm": 27,
   "xtpm": 28.55,
   "fgm": 44,
   "xfgm": 44.93,
   "fga": 109
  },
  "Max Strus": {
   "gp": 18,
   "tpm": 33,
   "xtpm": 33.68,
   "fgm": 44,
   "xfgm": 55.11,
   "fga": 132
  },
  "Maxime Raynaud": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 15,
   "xfgm": 11.67,
   "fga": 23
  },
  "Meleek Thomas": {
   "gp": 20,
   "tpm": 44,
   "xtpm": 36.63,
   "fgm": 94,
   "xfgm": 88.7,
   "fga": 199
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.79,
   "fgm": 21,
   "xfgm": 31.87,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 8.9,
   "fgm": 15,
   "xfgm": 17.45,
   "fga": 41
  },
  "Michael Porter Jr.": {
   "gp": 23,
   "tpm": 77,
   "xtpm": 67.37,
   "fgm": 160,
   "xfgm": 145.88,
   "fga": 335
  },
  "Mikal Bridges": {
   "gp": 25,
   "tpm": 34,
   "xtpm": 37.89,
   "fgm": 107,
   "xfgm": 104.69,
   "fga": 237
  },
  "Mike Conley": {
   "gp": 10,
   "tpm": 16,
   "xtpm": 7.13,
   "fgm": 19,
   "xfgm": 11.7,
   "fga": 29
  },
  "Mikel Brown Jr.": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 44.61,
   "fgm": 92,
   "xfgm": 96.82,
   "fga": 228
  },
  "Miles Bridges": {
   "gp": 24,
   "tpm": 39,
   "xtpm": 41.97,
   "fgm": 133,
   "xfgm": 125.76,
   "fga": 271
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 34.89,
   "fgm": 48,
   "xfgm": 47.81,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 42,
   "xfgm": 39.92,
   "fga": 62
  },
  "Mo Bamba": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 4.63,
   "fgm": 56,
   "xfgm": 46.73,
   "fga": 81
  },
  "Mohamed Diawara": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.5,
   "fgm": 18,
   "xfgm": 19.52,
   "fga": 46
  },
  "Morez Johnson Jr.": {
   "gp": 22,
   "tpm": 5,
   "xtpm": 8.83,
   "fgm": 56,
   "xfgm": 66.58,
   "fga": 127
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.37,
   "fgm": 56,
   "xfgm": 49.09,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.73,
   "fga": 6
  },
  "Moussa Diabaté": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 83,
   "xfgm": 79.14,
   "fga": 128
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.84,
   "fgm": 54,
   "xfgm": 58.06,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.11,
   "fgm": 20,
   "xfgm": 19.63,
   "fga": 45
  },
  "Naji Marshall": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.46,
   "fgm": 76,
   "xfgm": 79.81,
   "fga": 172
  },
  "Nate Ament": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 22.11,
   "fgm": 53,
   "xfgm": 59.66,
   "fga": 126
  },
  "Nate Bittle": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.1,
   "fgm": 1,
   "xfgm": 1.75,
   "fga": 4
  },
  "Naz Reid": {
   "gp": 23,
   "tpm": 55,
   "xtpm": 56.83,
   "fgm": 145,
   "xfgm": 171.21,
   "fga": 381
  },
  "Neemias Queta": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 3.62,
   "fgm": 95,
   "xfgm": 88.2,
   "fga": 153
  },
  "Nic Claxton": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 41.44,
   "fga": 72
  },
  "Nick Martinelli": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 7,
   "xfgm": 5.22,
   "fga": 11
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
   "gp": 24,
   "tpm": 75,
   "xtpm": 80.01,
   "fgm": 160,
   "xfgm": 175.17,
   "fga": 398
  },
  "Nikola Jokić": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 33.22,
   "fgm": 212,
   "xfgm": 182.11,
   "fga": 399
  },
  "Nikola Jović": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.09,
   "fgm": 21,
   "xfgm": 23.68,
   "fga": 54
  },
  "Nikola Topić": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 6,
   "xfgm": 5.66,
   "fga": 12
  },
  "Nikola Vučević": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 14.62,
   "fgm": 29,
   "xfgm": 31.98,
   "fga": 77
  },
  "Nique Clifford": {
   "gp": 22,
   "tpm": 5,
   "xtpm": 8.53,
   "fgm": 28,
   "xfgm": 32.44,
   "fga": 69
  },
  "Noa Essengue": {
   "gp": 23,
   "tpm": 16,
   "xtpm": 18.58,
   "fgm": 45,
   "xfgm": 50.97,
   "fga": 105
  },
  "Noah Clowney": {
   "gp": 24,
   "tpm": 32,
   "xtpm": 32.91,
   "fgm": 66,
   "xfgm": 65.33,
   "fga": 150
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.48,
   "fgm": 69,
   "xfgm": 61.31,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.51,
   "fgm": 13,
   "xfgm": 13.25,
   "fga": 24
  },
  "Norman Powell": {
   "gp": 14,
   "tpm": 31,
   "xtpm": 32.53,
   "fgm": 92,
   "xfgm": 93.03,
   "fga": 206
  },
  "OG Anunoby": {
   "gp": 19,
   "tpm": 41,
   "xtpm": 42.91,
   "fgm": 92,
   "xfgm": 106.72,
   "fga": 229
  },
  "Obi Toppin": {
   "gp": 22,
   "tpm": 30,
   "xtpm": 33.57,
   "fgm": 91,
   "xfgm": 87.48,
   "fga": 183
  },
  "Olivier-Maxence Prosper": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 11.18,
   "fgm": 35,
   "xfgm": 39.56,
   "fga": 78
  },
  "Onyeka Okongwu": {
   "gp": 24,
   "tpm": 42,
   "xtpm": 48.21,
   "fgm": 129,
   "xfgm": 121.16,
   "fga": 265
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
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 55,
   "xfgm": 54.12,
   "fga": 96
  },
  "Ousmane Dieng": {
   "gp": 16,
   "tpm": 16,
   "xtpm": 14.9,
   "fgm": 33,
   "xfgm": 31.27,
   "fga": 73
  },
  "P.J. Washington": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 47.55,
   "fgm": 100,
   "xfgm": 98.17,
   "fga": 228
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
   "gp": 11,
   "tpm": 6,
   "xtpm": 6.07,
   "fgm": 17,
   "xfgm": 18.25,
   "fga": 38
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
   "gp": 24,
   "tpm": 46,
   "xtpm": 42.21,
   "fgm": 201,
   "xfgm": 189.91,
   "fga": 400
  },
  "Pat Spencer": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 2,
   "xfgm": 3.27,
   "fga": 7
  },
  "Patrick Williams": {
   "gp": 17,
   "tpm": 18,
   "xtpm": 17.07,
   "fgm": 37,
   "xfgm": 41.72,
   "fga": 90
  },
  "Paul George": {
   "gp": 20,
   "tpm": 59,
   "xtpm": 54.64,
   "fgm": 133,
   "xfgm": 130.09,
   "fga": 307
  },
  "Paul Reed": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 5.33,
   "fgm": 97,
   "xfgm": 92.48,
   "fga": 172
  },
  "Payton Pritchard": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 55.2,
   "fgm": 118,
   "xfgm": 114.57,
   "fga": 281
  },
  "Pelle Larsson": {
   "gp": 20,
   "tpm": 24,
   "xtpm": 21.94,
   "fgm": 70,
   "xfgm": 67.74,
   "fga": 142
  },
  "Pete Nance": {
   "gp": 9,
   "tpm": 12,
   "xtpm": 9.96,
   "fgm": 22,
   "xfgm": 17.78,
   "fga": 42
  },
  "Peyton Watson": {
   "gp": 21,
   "tpm": 26,
   "xtpm": 32.52,
   "fgm": 88,
   "xfgm": 101.32,
   "fga": 213
  },
  "Precious Achiuwa": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 6.78,
   "fgm": 80,
   "xfgm": 81.87,
   "fga": 161
  },
  "Quentin Grimes": {
   "gp": 22,
   "tpm": 39,
   "xtpm": 35.86,
   "fgm": 86,
   "xfgm": 86.02,
   "fga": 188
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.15,
   "fgm": 70,
   "xfgm": 68.68,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.41,
   "fgm": 23,
   "xfgm": 24.46,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 16,
   "tpm": 25,
   "xtpm": 29.78,
   "fgm": 125,
   "xfgm": 129.83,
   "fga": 265
  },
  "Rasheer Fleming": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 3.23,
   "fgm": 4,
   "xfgm": 7.18,
   "fga": 16
  },
  "RayJ Dennis": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.84,
   "fgm": 7,
   "xfgm": 8.95,
   "fga": 20
  },
  "Rayan Rupert": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.86,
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
   "gp": 22,
   "tpm": 48,
   "xtpm": 45.42,
   "fgm": 73,
   "xfgm": 70.17,
   "fga": 176
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.9,
   "fgm": 5,
   "xfgm": 7.38,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 45,
   "xfgm": 44.42,
   "fga": 72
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
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.32,
   "fgm": 16,
   "xfgm": 15.46,
   "fga": 37
  },
  "Ronald Holland II": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 16.46,
   "fgm": 44,
   "xfgm": 57.17,
   "fga": 116
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.25,
   "fgm": 29,
   "xfgm": 30.86,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 78,
   "xfgm": 93.49,
   "fga": 153
  },
  "Rui Hachimura": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 41.19,
   "fgm": 111,
   "xfgm": 109.18,
   "fga": 247
  },
  "Ryan Conwell": {
   "gp": 22,
   "tpm": 40,
   "xtpm": 37.01,
   "fgm": 57,
   "xfgm": 56.67,
   "fga": 140
  },
  "Ryan Dunn": {
   "gp": 24,
   "tpm": 17,
   "xtpm": 14.41,
   "fgm": 37,
   "xfgm": 37.43,
   "fga": 80
  },
  "Ryan Kalkbrenner": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 36,
   "xfgm": 34.65,
   "fga": 55
  },
  "Ryan Nembhard": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.94,
   "fgm": 17,
   "xfgm": 18.48,
   "fga": 41
  },
  "Ryan Rollins": {
   "gp": 24,
   "tpm": 42,
   "xtpm": 42.65,
   "fgm": 98,
   "xfgm": 115.46,
   "fga": 256
  },
  "Saddiq Bey": {
   "gp": 26,
   "tpm": 54,
   "xtpm": 56.62,
   "fgm": 126,
   "xfgm": 136.37,
   "fga": 313
  },
  "Sam Hauser": {
   "gp": 25,
   "tpm": 56,
   "xtpm": 47.65,
   "fgm": 69,
   "xfgm": 60.49,
   "fga": 158
  },
  "Sam Merrill": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 32.72,
   "fgm": 50,
   "xfgm": 51.47,
   "fga": 125
  },
  "Sandro Mamukelashvili": {
   "gp": 24,
   "tpm": 31,
   "xtpm": 31.67,
   "fgm": 76,
   "xfgm": 78.74,
   "fga": 174
  },
  "Santi Aldama": {
   "gp": 14,
   "tpm": 12,
   "xtpm": 12.11,
   "fgm": 32,
   "xfgm": 29.4,
   "fga": 66
  },
  "Scoot Henderson": {
   "gp": 25,
   "tpm": 38,
   "xtpm": 46.22,
   "fgm": 99,
   "xfgm": 112.87,
   "fga": 255
  },
  "Scottie Barnes": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 21.72,
   "fgm": 209,
   "xfgm": 194.73,
   "fga": 411
  },
  "Scotty Pippen Jr.": {
   "gp": 7,
   "tpm": 4,
   "xtpm": 4.96,
   "fgm": 17,
   "xfgm": 17.89,
   "fga": 39
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 9,
   "xfgm": 7.61,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 52.66,
   "fgm": 271,
   "xfgm": 259.11,
   "fga": 572
  },
  "Sidy Cissoko": {
   "gp": 25,
   "tpm": 34,
   "xtpm": 37.24,
   "fgm": 64,
   "xfgm": 69.04,
   "fga": 155
  },
  "Simone Fontecchio": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 11.07,
   "fgm": 20,
   "xfgm": 18.93,
   "fga": 44
  },
  "Sion James": {
   "gp": 23,
   "tpm": 19,
   "xtpm": 28.62,
   "fgm": 42,
   "xfgm": 53.18,
   "fga": 122
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.21,
   "fgm": 14,
   "xfgm": 14.0,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 13,
   "tpm": 61,
   "xtpm": 44.95,
   "fgm": 110,
   "xfgm": 87.14,
   "fga": 212
  },
  "Stephon Castle": {
   "gp": 25,
   "tpm": 61,
   "xtpm": 55.27,
   "fgm": 155,
   "xfgm": 159.7,
   "fga": 355
  },
  "Steven Adams": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 16.67,
   "fga": 28
  },
  "Svi Mykhailiuk": {
   "gp": 21,
   "tpm": 36,
   "xtpm": 33.07,
   "fgm": 53,
   "xfgm": 52.96,
   "fga": 133
  },
  "T.J. McConnell": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 41,
   "xfgm": 40.34,
   "fga": 86
  },
  "Tacko Fall": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 7.46,
   "fga": 12
  },
  "Tari Eason": {
   "gp": 25,
   "tpm": 27,
   "xtpm": 28.41,
   "fgm": 99,
   "xfgm": 102.11,
   "fga": 205
  },
  "Tarris Reed Jr.": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 11.53,
   "fga": 21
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
   "gp": 21,
   "tpm": 20,
   "xtpm": 19.99,
   "fgm": 64,
   "xfgm": 61.21,
   "fga": 125
  },
  "Terance Mann": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.31,
   "fgm": 6,
   "xfgm": 8.63,
   "fga": 20
  },
  "Terrence Shannon Jr": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 29.59,
   "fgm": 97,
   "xfgm": 97.2,
   "fga": 204
  },
  "Thomas Bryant": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 17.43,
   "fgm": 40,
   "xfgm": 39.95,
   "fga": 86
  },
  "Tidjane Salaün": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 17.13,
   "fgm": 30,
   "xfgm": 30.5,
   "fga": 70
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.96,
   "fgm": 16,
   "xfgm": 25.78,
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
   "xtpm": 2.15,
   "fgm": 5,
   "xfgm": 6.1,
   "fga": 12
  },
  "Tobias Harris": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.55,
   "fga": 5
  },
  "Tolu Smith": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 15.79,
   "fga": 24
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
   "gp": 25,
   "tpm": 66,
   "xtpm": 63.12,
   "fgm": 114,
   "xfgm": 113.2,
   "fga": 263
  },
  "Trae Young": {
   "gp": 25,
   "tpm": 60,
   "xtpm": 58.04,
   "fgm": 123,
   "xfgm": 127.02,
   "fga": 310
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
   "gp": 23,
   "tpm": 34,
   "xtpm": 40.45,
   "fgm": 71,
   "xfgm": 74.76,
   "fga": 188
  },
  "Tre Jones": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 12.76,
   "fgm": 100,
   "xfgm": 113.02,
   "fga": 208
  },
  "Tre Mann": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 2.12,
   "fgm": 4,
   "xfgm": 6.5,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.59,
   "fgm": 21,
   "xfgm": 22.76,
   "fga": 43
  },
  "Trevon Brazile": {
   "gp": 23,
   "tpm": 17,
   "xtpm": 14.97,
   "fgm": 55,
   "xfgm": 47.43,
   "fga": 94
  },
  "Trey Lyles": {
   "gp": 26,
   "tpm": 32,
   "xtpm": 32.21,
   "fgm": 63,
   "xfgm": 61.71,
   "fga": 140
  },
  "Trey Murphy III": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 40.67,
   "fgm": 93,
   "xfgm": 91.68,
   "fga": 206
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
   "gp": 21,
   "tpm": 75,
   "xtpm": 59.82,
   "fgm": 108,
   "xfgm": 88.84,
   "fga": 223
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.03,
   "fgm": 152,
   "xfgm": 138.18,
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
   "gp": 24,
   "tpm": 72,
   "xtpm": 62.69,
   "fgm": 180,
   "xfgm": 175.72,
   "fga": 394
  },
  "Tyler Kolek": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 12.43,
   "fgm": 30,
   "xfgm": 33.04,
   "fga": 72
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
   "gp": 7,
   "tpm": 20,
   "xtpm": 16.68,
   "fgm": 51,
   "xfgm": 42.71,
   "fga": 101
  },
  "Tyrese Maxey": {
   "gp": 25,
   "tpm": 51,
   "xtpm": 57.75,
   "fgm": 200,
   "xfgm": 203.25,
   "fga": 433
  },
  "Tyrese Proctor": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 27.72,
   "fgm": 70,
   "xfgm": 68.4,
   "fga": 156
  },
  "Tyus Jones": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 6.71,
   "fgm": 13,
   "xfgm": 17.78,
   "fga": 42
  },
  "VJ Edgecombe": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 41.6,
   "fgm": 132,
   "xfgm": 139.83,
   "fga": 293
  },
  "Victor Wembanyama": {
   "gp": 24,
   "tpm": 53,
   "xtpm": 55.48,
   "fgm": 284,
   "xfgm": 263.4,
   "fga": 530
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.31,
   "fgm": 6,
   "xfgm": 7.91,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 23,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 124,
   "xfgm": 117.62,
   "fga": 188
  },
  "Walter Clayton Jr.": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 24.1,
   "fgm": 53,
   "xfgm": 51.2,
   "fga": 120
  },
  "Wendell Carter Jr.": {
   "gp": 23,
   "tpm": 20,
   "xtpm": 20.06,
   "fgm": 102,
   "xfgm": 91.27,
   "fga": 181
  },
  "Will Richard": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.01,
   "fgm": 47,
   "xfgm": 47.62,
   "fga": 103
  },
  "Will Riley": {
   "gp": 22,
   "tpm": 10,
   "xtpm": 11.07,
   "fgm": 29,
   "xfgm": 30.49,
   "fga": 64
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.53,
   "fgm": 10,
   "xfgm": 10.11,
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
   "gp": 24,
   "tpm": 44,
   "xtpm": 43.61,
   "fgm": 166,
   "xfgm": 165.7,
   "fga": 352
  },
  "Yves Missi": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 30,
   "xfgm": 42.54,
   "fga": 70
  },
  "Zaccharie Risacher": {
   "gp": 23,
   "tpm": 21,
   "xtpm": 27.35,
   "fgm": 78,
   "xfgm": 83.97,
   "fga": 174
  },
  "Zach Collins": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 7.47,
   "fgm": 21,
   "xfgm": 26.26,
   "fga": 54
  },
  "Zach Edey": {
   "gp": 20,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 69,
   "xfgm": 66.13,
   "fga": 116
  },
  "Zach LaVine": {
   "gp": 17,
   "tpm": 45,
   "xtpm": 40.76,
   "fgm": 118,
   "xfgm": 103.06,
   "fga": 238
  },
  "Zack Austin": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 2,
   "xfgm": 2.57,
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
   "gp": 21,
   "tpm": 37,
   "xtpm": 29.93,
   "fgm": 67,
   "xfgm": 55.95,
   "fga": 129
  },
  "Zion Williamson": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 8.84,
   "fgm": 198,
   "xfgm": 191.13,
   "fga": 330
  },
  "Zuby Ejiofor": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 10.36,
   "fgm": 34,
   "xfgm": 36.43,
   "fga": 70
  },
  "Zyon Pullin": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.12,
   "fgm": 23,
   "xfgm": 16.7,
   "fga": 36
  }
 }
};
