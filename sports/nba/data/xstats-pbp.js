// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-21 · Saison 2026-27 · Stand 2026-12-20
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Mon, 21 Dec 2026 11:06:24 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-20",
  "players": 500,
  "games": 424,
  "shots": 74206,
  "assetUpdated": "Mon, 21 Dec 2026 11:06:24 GMT",
  "zoneRates": {
   "C3": 0.372,
   "AB3": 0.3542,
   "RA": 0.6571,
   "PAINT": 0.4393,
   "MID": 0.403
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 25,
   "tpm": 28,
   "xtpm": 33.83,
   "fgm": 151,
   "xfgm": 177.44,
   "fga": 365
  },
  "AJ Green": {
   "gp": 29,
   "tpm": 52,
   "xtpm": 44.15,
   "fgm": 59,
   "xfgm": 50.99,
   "fga": 138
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
   "xtpm": 26.82,
   "fgm": 80,
   "xfgm": 91.91,
   "fga": 187
  },
  "Aaron Nesmith": {
   "gp": 25,
   "tpm": 45,
   "xtpm": 47.61,
   "fgm": 103,
   "xfgm": 110.15,
   "fga": 251
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.61,
   "fgm": 135,
   "xfgm": 129.2,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 30,
   "tpm": 54,
   "xtpm": 59.69,
   "fgm": 174,
   "xfgm": 158.95,
   "fga": 360
  },
  "Aday Mara": {
   "gp": 23,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 110,
   "xfgm": 105.22,
   "fga": 179
  },
  "Adem Bona": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 25,
   "xfgm": 31.63,
   "fga": 52
  },
  "Adou Thiero": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 1.12,
   "fgm": 10,
   "xfgm": 13.16,
   "fga": 22
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.45,
   "fgm": 169,
   "xfgm": 168.23,
   "fga": 345
  },
  "Al Horford": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 28.55,
   "fgm": 40,
   "xfgm": 48.51,
   "fga": 118
  },
  "Alex Caruso": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 26.35,
   "fgm": 57,
   "xfgm": 53.03,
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
   "gp": 13,
   "tpm": 2,
   "xtpm": 3.6,
   "fgm": 7,
   "xfgm": 9.04,
   "fga": 19
  },
  "Alex Sarr": {
   "gp": 28,
   "tpm": 34,
   "xtpm": 34.56,
   "fgm": 112,
   "xfgm": 107.99,
   "fga": 226
  },
  "Alijah Martin": {
   "gp": 26,
   "tpm": 19,
   "xtpm": 15.45,
   "fgm": 48,
   "xfgm": 43.68,
   "fga": 90
  },
  "Allen Graves": {
   "gp": 28,
   "tpm": 24,
   "xtpm": 25.79,
   "fgm": 63,
   "xfgm": 68.17,
   "fga": 147
  },
  "Alperen Sengun": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 20.3,
   "fgm": 221,
   "xfgm": 209.95,
   "fga": 390
  },
  "Alpha Diallo": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 2.5,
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
   "gp": 28,
   "tpm": 16,
   "xtpm": 13.99,
   "fgm": 182,
   "xfgm": 174.69,
   "fga": 316
  },
  "Andre Drummond": {
   "gp": 21,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.59,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 24,
   "tpm": 46,
   "xtpm": 44.07,
   "fgm": 111,
   "xfgm": 117.69,
   "fga": 274
  },
  "Andrew Wiggins": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 35.05,
   "fgm": 74,
   "xfgm": 79.04,
   "fga": 184
  },
  "Anfernee Simons": {
   "gp": 28,
   "tpm": 59,
   "xtpm": 56.5,
   "fgm": 93,
   "xfgm": 92.0,
   "fga": 228
  },
  "Anthony Black": {
   "gp": 23,
   "tpm": 36,
   "xtpm": 34.24,
   "fgm": 102,
   "xfgm": 111.33,
   "fga": 242
  },
  "Anthony Davis": {
   "gp": 25,
   "tpm": 15,
   "xtpm": 17.41,
   "fgm": 234,
   "xfgm": 226.76,
   "fga": 449
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 16.01,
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
   "gp": 27,
   "tpm": 0,
   "xtpm": 2.14,
   "fgm": 129,
   "xfgm": 135.66,
   "fga": 236
  },
  "Austin Reaves": {
   "gp": 22,
   "tpm": 58,
   "xtpm": 54.34,
   "fgm": 187,
   "xfgm": 173.86,
   "fga": 387
  },
  "Ayo Dosunmu": {
   "gp": 29,
   "tpm": 63,
   "xtpm": 53.22,
   "fgm": 209,
   "xfgm": 201.56,
   "fga": 410
  },
  "Baba Miller": {
   "gp": 22,
   "tpm": 5,
   "xtpm": 6.41,
   "fgm": 34,
   "xfgm": 31.18,
   "fga": 60
  },
  "Bam Adebayo": {
   "gp": 28,
   "tpm": 30,
   "xtpm": 34.41,
   "fgm": 189,
   "xfgm": 172.28,
   "fga": 364
  },
  "Baylor Scheierman": {
   "gp": 28,
   "tpm": 39,
   "xtpm": 33.97,
   "fgm": 65,
   "xfgm": 61.29,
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
   "xtpm": 9.6,
   "fgm": 23,
   "xfgm": 30.83,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 28,
   "tpm": 55,
   "xtpm": 44.47,
   "fgm": 85,
   "xfgm": 76.49,
   "fga": 184
  },
  "Bilal Coulibaly": {
   "gp": 28,
   "tpm": 19,
   "xtpm": 26.66,
   "fgm": 66,
   "xfgm": 70.78,
   "fga": 147
  },
  "Blake Wesley": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.79,
   "fgm": 1,
   "xfgm": 3.54,
   "fga": 8
  },
  "Bobby Portis Jr.": {
   "gp": 28,
   "tpm": 37,
   "xtpm": 41.22,
   "fgm": 76,
   "xfgm": 84.91,
   "fga": 202
  },
  "Bogdan Bogdanović": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 22.57,
   "fgm": 38,
   "xfgm": 32.78,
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
   "gp": 28,
   "tpm": 73,
   "xtpm": 60.06,
   "fgm": 122,
   "xfgm": 112.9,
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
   "gp": 18,
   "tpm": 3,
   "xtpm": 7.17,
   "fgm": 14,
   "xfgm": 16.78,
   "fga": 36
  },
  "Brandin Podziemski": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 63.05,
   "fgm": 149,
   "xfgm": 129.13,
   "fga": 310
  },
  "Brandon Ingram": {
   "gp": 11,
   "tpm": 15,
   "xtpm": 16.72,
   "fgm": 67,
   "xfgm": 66.16,
   "fga": 157
  },
  "Brandon Miller": {
   "gp": 25,
   "tpm": 65,
   "xtpm": 83.19,
   "fgm": 167,
   "xfgm": 192.08,
   "fga": 459
  },
  "Brandon Williams": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 19.16,
   "fgm": 75,
   "xfgm": 80.7,
   "fga": 174
  },
  "Brayden Burries": {
   "gp": 30,
   "tpm": 34,
   "xtpm": 39.53,
   "fgm": 129,
   "xfgm": 132.82,
   "fga": 289
  },
  "Brice Sensabaugh": {
   "gp": 30,
   "tpm": 62,
   "xtpm": 52.99,
   "fgm": 138,
   "xfgm": 119.46,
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
   "gp": 27,
   "tpm": 45,
   "xtpm": 39.12,
   "fgm": 129,
   "xfgm": 116.22,
   "fga": 257
  },
  "Brooks Barnhizer": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.1,
   "fgm": 8,
   "xfgm": 8.99,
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
   "xfgm": 15.66,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 16,
   "tpm": 14,
   "xtpm": 10.75,
   "fgm": 34,
   "xfgm": 28.91,
   "fga": 63
  },
  "Bub Carrington": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 22.12,
   "fgm": 33,
   "xfgm": 32.8,
   "fga": 84
  },
  "Buddy Hield": {
   "gp": 26,
   "tpm": 65,
   "xtpm": 49.68,
   "fgm": 99,
   "xfgm": 83.58,
   "fga": 198
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.17,
   "fgm": 74,
   "xfgm": 75.26,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.69,
   "fgm": 128,
   "xfgm": 125.06,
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
   "xtpm": 21.47,
   "fgm": 49,
   "xfgm": 45.82,
   "fga": 108
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.33,
   "fgm": 68,
   "xfgm": 75.17,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 3.91,
   "fgm": 7,
   "xfgm": 10.02,
   "fga": 22
  },
  "Cam Spencer": {
   "gp": 30,
   "tpm": 64,
   "xtpm": 48.3,
   "fgm": 140,
   "xfgm": 115.4,
   "fga": 280
  },
  "Cam Thomas": {
   "gp": 9,
   "tpm": 11,
   "xtpm": 8.55,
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
   "gp": 16,
   "tpm": 29,
   "xtpm": 31.97,
   "fgm": 88,
   "xfgm": 97.72,
   "fga": 211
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
   "gp": 23,
   "tpm": 46,
   "xtpm": 47.17,
   "fgm": 99,
   "xfgm": 99.5,
   "fga": 228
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
   "gp": 29,
   "tpm": 29,
   "xtpm": 32.7,
   "fgm": 41,
   "xfgm": 47.78,
   "fga": 116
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
   "gp": 29,
   "tpm": 75,
   "xtpm": 66.9,
   "fgm": 187,
   "xfgm": 174.34,
   "fga": 396
  },
  "Chaney Johnson": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 9.69,
   "fgm": 22,
   "xfgm": 27.56,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 105,
   "xfgm": 90.42,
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
   "xfgm": 14.6,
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
   "gp": 26,
   "tpm": 39,
   "xtpm": 35.19,
   "fgm": 69,
   "xfgm": 61.59,
   "fga": 152
  },
  "Christian Braun": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 39.06,
   "fgm": 121,
   "xfgm": 116.68,
   "fga": 241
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
   "gp": 19,
   "tpm": 49,
   "xtpm": 47.89,
   "fgm": 116,
   "xfgm": 126.4,
   "fga": 282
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
   "xfgm": 4.6,
   "fga": 8
  },
  "Collin Gillespie": {
   "gp": 25,
   "tpm": 58,
   "xtpm": 54.73,
   "fgm": 92,
   "xfgm": 85.08,
   "fga": 216
  },
  "Collin Murray-Boyles": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 13.18,
   "fgm": 81,
   "xfgm": 91.9,
   "fga": 173
  },
  "Collin Sexton": {
   "gp": 27,
   "tpm": 24,
   "xtpm": 33.21,
   "fgm": 98,
   "xfgm": 102.32,
   "fga": 220
  },
  "Cooper Flagg": {
   "gp": 26,
   "tpm": 39,
   "xtpm": 46.21,
   "fgm": 233,
   "xfgm": 227.35,
   "fga": 478
  },
  "Corey Kispert": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 36.2,
   "fgm": 72,
   "xfgm": 65.79,
   "fga": 153
  },
  "Cormac Ryan": {
   "gp": 3,
   "tpm": 5,
   "xtpm": 2.53,
   "fgm": 6,
   "xfgm": 4.94,
   "fga": 11
  },
  "Craig Porter Jr.": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 2.87,
   "fgm": 16,
   "xfgm": 16.36,
   "fga": 33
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
   "gp": 18,
   "tpm": 10,
   "xtpm": 11.74,
   "fgm": 17,
   "xfgm": 18.32,
   "fga": 45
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
   "gp": 8,
   "tpm": 5,
   "xtpm": 4.66,
   "fgm": 9,
   "xfgm": 9.48,
   "fga": 21
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.2,
   "fgm": 106,
   "xfgm": 114.31,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 27,
   "tpm": 9,
   "xtpm": 3.93,
   "fgm": 113,
   "xfgm": 96.3,
   "fga": 165
  },
  "Daniss Jenkins": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 59.33,
   "fgm": 151,
   "xfgm": 145.78,
   "fga": 340
  },
  "Danny Wolf": {
   "gp": 23,
   "tpm": 48,
   "xtpm": 36.19,
   "fgm": 69,
   "xfgm": 71.43,
   "fga": 160
  },
  "Darius Acuff Jr.": {
   "gp": 27,
   "tpm": 77,
   "xtpm": 85.44,
   "fgm": 247,
   "xfgm": 267.29,
   "fga": 616
  },
  "Darius Garland": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 60.66,
   "fgm": 191,
   "xfgm": 177.69,
   "fga": 408
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.13,
   "fgm": 146,
   "xfgm": 153.11,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 2,
   "xfgm": 5.33,
   "fga": 12
  },
  "Davion Mitchell": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 49.45,
   "fgm": 156,
   "xfgm": 150.18,
   "fga": 317
  },
  "Day'Ron Sharpe": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 9.35,
   "fgm": 98,
   "xfgm": 102.65,
   "fga": 177
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.72,
   "fgm": 94,
   "xfgm": 93.31,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 25,
   "tpm": 54,
   "xtpm": 48.42,
   "fgm": 127,
   "xfgm": 121.53,
   "fga": 284
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.47,
   "fgm": 77,
   "xfgm": 81.14,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.23,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 24,
   "tpm": 4,
   "xtpm": 9.03,
   "fgm": 78,
   "xfgm": 82.25,
   "fga": 184
  },
  "Dean Wade": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 14.61,
   "fgm": 25,
   "xfgm": 26.19,
   "fga": 60
  },
  "Deandre Ayton": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 41,
   "xfgm": 36.78,
   "fga": 61
  },
  "Dejounte Murray": {
   "gp": 15,
   "tpm": 13,
   "xtpm": 15.39,
   "fgm": 68,
   "xfgm": 76.11,
   "fga": 160
  },
  "Deni Avdija": {
   "gp": 26,
   "tpm": 56,
   "xtpm": 55.05,
   "fgm": 202,
   "xfgm": 206.15,
   "fga": 420
  },
  "Dennis Schröder": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 17.07,
   "fgm": 41,
   "xfgm": 56.91,
   "fga": 122
  },
  "Derik Queen": {
   "gp": 30,
   "tpm": 13,
   "xtpm": 13.55,
   "fgm": 124,
   "xfgm": 132.77,
   "fga": 250
  },
  "Derrick Jones Jr.": {
   "gp": 25,
   "tpm": 38,
   "xtpm": 31.08,
   "fgm": 100,
   "xfgm": 91.23,
   "fga": 186
  },
  "Derrick White": {
   "gp": 27,
   "tpm": 56,
   "xtpm": 57.99,
   "fgm": 133,
   "xfgm": 133.32,
   "fga": 316
  },
  "Desmond Bane": {
   "gp": 26,
   "tpm": 109,
   "xtpm": 89.0,
   "fgm": 160,
   "xfgm": 150.17,
   "fga": 369
  },
  "Devin Booker": {
   "gp": 28,
   "tpm": 60,
   "xtpm": 61.35,
   "fgm": 242,
   "xfgm": 225.89,
   "fga": 527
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
   "xtpm": 52.5,
   "fgm": 120,
   "xfgm": 121.82,
   "fga": 284
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.5,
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
   "gp": 26,
   "tpm": 5,
   "xtpm": 5.33,
   "fgm": 145,
   "xfgm": 136.12,
   "fga": 243
  },
  "Dominick Barlow": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 2.2,
   "fgm": 42,
   "xfgm": 38.75,
   "fga": 65
  },
  "Donovan Clingan": {
   "gp": 28,
   "tpm": 22,
   "xtpm": 23.04,
   "fgm": 127,
   "xfgm": 122.44,
   "fga": 226
  },
  "Donovan Mitchell": {
   "gp": 28,
   "tpm": 74,
   "xtpm": 72.83,
   "fgm": 256,
   "xfgm": 241.45,
   "fga": 524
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
   "xtpm": 15.34,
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
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.99,
   "fgm": 8,
   "xfgm": 12.89,
   "fga": 28
  },
  "Duncan Robinson": {
   "gp": 21,
   "tpm": 69,
   "xtpm": 62.63,
   "fgm": 98,
   "xfgm": 91.98,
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
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 23,
   "xfgm": 23.59,
   "fga": 41
  },
  "Dylan Harper": {
   "gp": 23,
   "tpm": 24,
   "xtpm": 30.18,
   "fgm": 173,
   "xfgm": 168.17,
   "fga": 336
  },
  "Dyson Daniels": {
   "gp": 28,
   "tpm": 9,
   "xtpm": 17.09,
   "fgm": 113,
   "xfgm": 117.48,
   "fga": 232
  },
  "Ebuka Okorie": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 5.67,
   "fgm": 24,
   "xfgm": 26.51,
   "fga": 57
  },
  "Egor Dëmin": {
   "gp": 21,
   "tpm": 40,
   "xtpm": 44.4,
   "fgm": 70,
   "xfgm": 83.1,
   "fga": 194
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
   "gp": 27,
   "tpm": 30,
   "xtpm": 32.02,
   "fgm": 50,
   "xfgm": 50.86,
   "fga": 129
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
   "gp": 18,
   "tpm": 31,
   "xtpm": 25.26,
   "fgm": 110,
   "xfgm": 101.8,
   "fga": 206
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
   "xtpm": 36.72,
   "fgm": 212,
   "xfgm": 213.91,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 24,
   "tpm": 64,
   "xtpm": 61.76,
   "fgm": 106,
   "xfgm": 100.18,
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
   "gp": 10,
   "tpm": 9,
   "xtpm": 11.35,
   "fgm": 15,
   "xfgm": 20.1,
   "fga": 51
  },
  "Gary Payton II": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.1,
   "fgm": 58,
   "xfgm": 57.52,
   "fga": 115
  },
  "Gary Trent Jr.": {
   "gp": 13,
   "tpm": 21,
   "xtpm": 18.49,
   "fgm": 32,
   "xfgm": 32.02,
   "fga": 79
  },
  "Georges Niang": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 39.02,
   "fgm": 66,
   "xfgm": 73.79,
   "fga": 177
  },
  "Giannis Antetokounmpo": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 18.07,
   "fgm": 278,
   "xfgm": 253.0,
   "fga": 459
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.78,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 20,
   "tpm": 15,
   "xtpm": 10.77,
   "fgm": 49,
   "xfgm": 52.23,
   "fga": 101
  },
  "Graham Ike": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 4.27,
   "fgm": 20,
   "xfgm": 23.52,
   "fga": 46
  },
  "Grant Nelson": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 15,
   "xfgm": 13.53,
   "fga": 23
  },
  "Grant Williams": {
   "gp": 14,
   "tpm": 24,
   "xtpm": 24.43,
   "fgm": 39,
   "xfgm": 36.45,
   "fga": 91
  },
  "Grayson Allen": {
   "gp": 23,
   "tpm": 67,
   "xtpm": 56.48,
   "fgm": 100,
   "xfgm": 90.88,
   "fga": 224
  },
  "Gui Santos": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 23.57,
   "fgm": 68,
   "xfgm": 71.36,
   "fga": 150
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.34,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 26,
   "tpm": 22,
   "xtpm": 23.65,
   "fgm": 37,
   "xfgm": 44.25,
   "fga": 101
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
   "gp": 28,
   "tpm": 26,
   "xtpm": 31.08,
   "fgm": 60,
   "xfgm": 85.09,
   "fga": 183
  },
  "Hugo González": {
   "gp": 29,
   "tpm": 17,
   "xtpm": 22.37,
   "fgm": 44,
   "xfgm": 49.26,
   "fga": 108
  },
  "Immanuel Quickley": {
   "gp": 25,
   "tpm": 63,
   "xtpm": 66.21,
   "fgm": 143,
   "xfgm": 143.33,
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
   "gp": 28,
   "tpm": 29,
   "xtpm": 31.97,
   "fgm": 74,
   "xfgm": 80.6,
   "fga": 166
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
   "gp": 26,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 92,
   "xfgm": 92.58,
   "fga": 169
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.97,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 17,
   "tpm": 46,
   "xtpm": 44.56,
   "fgm": 73,
   "xfgm": 69.4,
   "fga": 176
  },
  "Isaiah Stewart": {
   "gp": 24,
   "tpm": 20,
   "xtpm": 19.96,
   "fgm": 97,
   "xfgm": 93.57,
   "fga": 183
  },
  "Ivica Zubac": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 113,
   "xfgm": 112.88,
   "fga": 196
  },
  "Ja Morant": {
   "gp": 13,
   "tpm": 23,
   "xtpm": 22.74,
   "fgm": 96,
   "xfgm": 92.39,
   "fga": 199
  },
  "Ja'Kobe Walter": {
   "gp": 28,
   "tpm": 61,
   "xtpm": 63.41,
   "fgm": 103,
   "xfgm": 110.59,
   "fga": 264
  },
  "Ja'Kobi Gillespie": {
   "gp": 10,
   "tpm": 8,
   "xtpm": 6.73,
   "fgm": 10,
   "xfgm": 9.14,
   "fga": 23
  },
  "Jabari Smith Jr.": {
   "gp": 29,
   "tpm": 60,
   "xtpm": 56.32,
   "fgm": 153,
   "xfgm": 147.43,
   "fga": 326
  },
  "Jabari Walker": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 14.29,
   "fgm": 50,
   "xfgm": 55.47,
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
   "xtpm": 3.9,
   "fgm": 2,
   "xfgm": 4.74,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 42.44,
   "fgm": 200,
   "xfgm": 178.46,
   "fga": 377
  },
  "Jae'Sean Tate": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 4,
   "xfgm": 10.03,
   "fga": 18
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
   "xtpm": 38.74,
   "fgm": 130,
   "xfgm": 129.18,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 27,
   "tpm": 28,
   "xtpm": 24.32,
   "fgm": 70,
   "xfgm": 73.99,
   "fga": 151
  },
  "Jakob Poeltl": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 113,
   "xfgm": 105.17,
   "fga": 190
  },
  "Jalen Brunson": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 68.19,
   "fgm": 252,
   "xfgm": 259.89,
   "fga": 589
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
   "gp": 27,
   "tpm": 37,
   "xtpm": 43.48,
   "fgm": 138,
   "xfgm": 155.72,
   "fga": 331
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.1,
   "fgm": 153,
   "xfgm": 160.26,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 7,
   "tpm": 4,
   "xtpm": 2.48,
   "fgm": 6,
   "xfgm": 6.1,
   "fga": 15
  },
  "Jalen Slawson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 9.6,
   "fgm": 39,
   "xfgm": 38.56,
   "fga": 75
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.79,
   "fgm": 116,
   "xfgm": 107.75,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 19,
   "tpm": 33,
   "xtpm": 36.03,
   "fgm": 88,
   "xfgm": 94.49,
   "fga": 215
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
   "gp": 20,
   "tpm": 12,
   "xtpm": 15.04,
   "fgm": 26,
   "xfgm": 26.85,
   "fga": 67
  },
  "Jamal Murray": {
   "gp": 25,
   "tpm": 78,
   "xtpm": 63.64,
   "fgm": 218,
   "xfgm": 191.99,
   "fga": 436
  },
  "Jamal Shead": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 31.33,
   "fgm": 75,
   "xfgm": 88.76,
   "fga": 198
  },
  "Jamaree Bouyea": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 18,
   "xfgm": 16.39,
   "fga": 33
  },
  "James Harden": {
   "gp": 27,
   "tpm": 77,
   "xtpm": 67.82,
   "fgm": 147,
   "xfgm": 154.11,
   "fga": 352
  },
  "James Wiseman": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 24,
   "xfgm": 24.73,
   "fga": 41
  },
  "Jamison Battle": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 46.81,
   "fgm": 89,
   "xfgm": 76.52,
   "fga": 184
  },
  "Jarace Walker": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 20.65,
   "fgm": 38,
   "xfgm": 50.94,
   "fga": 112
  },
  "Jared McCain": {
   "gp": 28,
   "tpm": 68,
   "xtpm": 69.29,
   "fgm": 155,
   "xfgm": 152.95,
   "fga": 350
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
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.48,
   "fga": 19
  },
  "Jarrett Allen": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 1.77,
   "fgm": 127,
   "xfgm": 117.63,
   "fga": 199
  },
  "Jase Richardson": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 12.91,
   "fgm": 32,
   "xfgm": 39.6,
   "fga": 88
  },
  "Javon Small": {
   "gp": 22,
   "tpm": 28,
   "xtpm": 24.87,
   "fgm": 65,
   "xfgm": 69.0,
   "fga": 156
  },
  "Javonte Green": {
   "gp": 23,
   "tpm": 26,
   "xtpm": 29.97,
   "fgm": 51,
   "xfgm": 53.78,
   "fga": 124
  },
  "Jaxson Hayes": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 96,
   "xfgm": 81.2,
   "fga": 142
  },
  "Jay Huff": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.44,
   "fgm": 54,
   "xfgm": 48.49,
   "fga": 103
  },
  "Jaylen Brown": {
   "gp": 17,
   "tpm": 28,
   "xtpm": 27.82,
   "fgm": 130,
   "xfgm": 127.95,
   "fga": 270
  },
  "Jaylen Clark": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 11.25,
   "fgm": 22,
   "xfgm": 23.27,
   "fga": 54
  },
  "Jaylen Wells": {
   "gp": 30,
   "tpm": 55,
   "xtpm": 51.68,
   "fgm": 106,
   "xfgm": 98.0,
   "fga": 233
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.28,
   "fgm": 16,
   "xfgm": 16.41,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.97,
   "fgm": 9,
   "xfgm": 18.54,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.5,
   "fgm": 41,
   "xfgm": 53.71,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 22.57,
   "fgm": 30,
   "xfgm": 32.13,
   "fga": 79
  },
  "Jayson Tatum": {
   "gp": 26,
   "tpm": 82,
   "xtpm": 80.98,
   "fgm": 231,
   "xfgm": 237.13,
   "fga": 533
  },
  "Jerami Grant": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 28.13,
   "fgm": 72,
   "xfgm": 71.91,
   "fga": 158
  },
  "Jeremiah Fears": {
   "gp": 30,
   "tpm": 33,
   "xtpm": 42.29,
   "fgm": 162,
   "xfgm": 201.45,
   "fga": 410
  },
  "Jericho Sims": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 7,
   "xfgm": 10.45,
   "fga": 18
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
   "gp": 21,
   "tpm": 26,
   "xtpm": 24.28,
   "fgm": 33,
   "xfgm": 31.6,
   "fga": 83
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.11,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.88,
   "fgm": 38,
   "xfgm": 36.51,
   "fga": 75
  },
  "Joel Embiid": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 21.27,
   "fgm": 130,
   "xfgm": 150.42,
   "fga": 316
  },
  "John Collins": {
   "gp": 28,
   "tpm": 47,
   "xtpm": 38.7,
   "fgm": 129,
   "xfgm": 125.18,
   "fga": 260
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
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 4,
   "xfgm": 4.45,
   "fga": 8
  },
  "Johnny Furphy": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 0,
   "xfgm": 0.35,
   "fga": 1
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
   "gp": 28,
   "tpm": 48,
   "xtpm": 43.06,
   "fgm": 144,
   "xfgm": 158.07,
   "fga": 319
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
   "xfgm": 27.34,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 37.46,
   "fgm": 68,
   "xfgm": 71.19,
   "fga": 167
  },
  "Jordan Hawkins": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 23.5,
   "fgm": 42,
   "xfgm": 39.78,
   "fga": 99
  },
  "Jordan McLaughlin": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 7.94,
   "fgm": 23,
   "xfgm": 27.88,
   "fga": 57
  },
  "Jordan Poole": {
   "gp": 24,
   "tpm": 44,
   "xtpm": 39.07,
   "fgm": 74,
   "xfgm": 79.01,
   "fga": 182
  },
  "Jordan Walsh": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 24.87,
   "fgm": 57,
   "xfgm": 54.37,
   "fga": 117
  },
  "Jose Alvarado": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 15.36,
   "fgm": 31,
   "xfgm": 28.95,
   "fga": 69
  },
  "Josh Dix": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 9.62,
   "fgm": 13,
   "xfgm": 18.09,
   "fga": 42
  },
  "Josh Giddey": {
   "gp": 26,
   "tpm": 29,
   "xtpm": 36.89,
   "fgm": 107,
   "xfgm": 123.49,
   "fga": 259
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.17,
   "fgm": 32,
   "xfgm": 32.22,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 23,
   "tpm": 34,
   "xtpm": 36.77,
   "fgm": 69,
   "xfgm": 78.82,
   "fga": 177
  },
  "Josh Minott": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 10.68,
   "fgm": 13,
   "xfgm": 15.06,
   "fga": 37
  },
  "Josh Okogie": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 22.35,
   "fgm": 32,
   "xfgm": 44.0,
   "fga": 104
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
   "gp": 23,
   "tpm": 53,
   "xtpm": 47.1,
   "fgm": 107,
   "xfgm": 110.24,
   "fga": 245
  },
  "Julian Champagnie": {
   "gp": 30,
   "tpm": 79,
   "xtpm": 75.29,
   "fgm": 106,
   "xfgm": 100.61,
   "fga": 255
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
   "gp": 10,
   "tpm": 15,
   "xtpm": 16.38,
   "fgm": 34,
   "xfgm": 32.18,
   "fga": 78
  },
  "Julius Randle": {
   "gp": 28,
   "tpm": 50,
   "xtpm": 51.54,
   "fgm": 216,
   "xfgm": 210.47,
   "fga": 445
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
   "xfgm": 28.2,
   "fga": 56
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
   "gp": 26,
   "tpm": 47,
   "xtpm": 42.9,
   "fgm": 198,
   "xfgm": 182.26,
   "fga": 360
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.48,
   "fgm": 42,
   "xfgm": 40.08,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 22.81,
   "fgm": 52,
   "xfgm": 56.3,
   "fga": 120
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
   "gp": 27,
   "tpm": 36,
   "xtpm": 39.76,
   "fgm": 80,
   "xfgm": 100.2,
   "fga": 231
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.36,
   "fgm": 73,
   "xfgm": 77.56,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 30,
   "tpm": 28,
   "xtpm": 32.31,
   "fgm": 135,
   "xfgm": 146.84,
   "fga": 282
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.86,
   "fgm": 75,
   "xfgm": 86.13,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 26,
   "tpm": 43,
   "xtpm": 44.16,
   "fgm": 123,
   "xfgm": 115.92,
   "fga": 251
  },
  "Kenrich Williams": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 38.42,
   "fgm": 90,
   "xfgm": 91.21,
   "fga": 200
  },
  "Kentavious Caldwell-Pope": {
   "gp": 28,
   "tpm": 38,
   "xtpm": 31.79,
   "fgm": 59,
   "xfgm": 55.49,
   "fga": 137
  },
  "Keon Ellis": {
   "gp": 27,
   "tpm": 23,
   "xtpm": 28.52,
   "fgm": 38,
   "xfgm": 44.86,
   "fga": 111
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
   "xtpm": 42.06,
   "fgm": 206,
   "xfgm": 174.51,
   "fga": 401
  },
  "Kevin Huerter": {
   "gp": 27,
   "tpm": 38,
   "xtpm": 42.38,
   "fgm": 107,
   "xfgm": 102.82,
   "fga": 238
  },
  "Kevin Porter Jr.": {
   "gp": 8,
   "tpm": 7,
   "xtpm": 6.77,
   "fgm": 27,
   "xfgm": 28.42,
   "fga": 64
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
   "xtpm": 67.83,
   "fgm": 194,
   "xfgm": 186.0,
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
   "gp": 28,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 88,
   "xfgm": 82.87,
   "fga": 142
  },
  "Khris Middleton": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 11.83,
   "fgm": 26,
   "xfgm": 24.46,
   "fga": 61
  },
  "Kingston Flemings": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.43,
   "fgm": 84,
   "xfgm": 88.54,
   "fga": 179
  },
  "Klay Thompson": {
   "gp": 27,
   "tpm": 97,
   "xtpm": 85.97,
   "fgm": 128,
   "xfgm": 117.65,
   "fga": 307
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
   "gp": 26,
   "tpm": 32,
   "xtpm": 31.31,
   "fgm": 58,
   "xfgm": 62.97,
   "fga": 148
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
   "gp": 26,
   "tpm": 15,
   "xtpm": 19.68,
   "fgm": 61,
   "xfgm": 67.47,
   "fga": 139
  },
  "Kris Murray": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 20.87,
   "fgm": 47,
   "xfgm": 48.47,
   "fga": 100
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
   "xtpm": 9.26,
   "fgm": 35,
   "xfgm": 36.89,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 25,
   "tpm": 43,
   "xtpm": 45.32,
   "fgm": 118,
   "xfgm": 125.25,
   "fga": 264
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.69,
   "fgm": 138,
   "xfgm": 140.12,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 63.44,
   "fgm": 181,
   "xfgm": 177.15,
   "fga": 391
  },
  "LJ Cryer": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 23.1,
   "fgm": 36,
   "xfgm": 34.73,
   "fga": 90
  },
  "LaMelo Ball": {
   "gp": 22,
   "tpm": 77,
   "xtpm": 75.01,
   "fgm": 147,
   "xfgm": 150.36,
   "fga": 357
  },
  "Labaron Philon Jr.": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 7.81,
   "fgm": 28,
   "xfgm": 26.29,
   "fga": 62
  },
  "Landry Shamet": {
   "gp": 27,
   "tpm": 69,
   "xtpm": 54.52,
   "fgm": 104,
   "xfgm": 90.91,
   "fga": 217
  },
  "Larry Nance Jr.": {
   "gp": 25,
   "tpm": 19,
   "xtpm": 18.39,
   "fgm": 40,
   "xfgm": 36.94,
   "fga": 81
  },
  "Lauri Markkanen": {
   "gp": 14,
   "tpm": 45,
   "xtpm": 44.77,
   "fgm": 75,
   "xfgm": 79.61,
   "fga": 192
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
   "xtpm": 32.73,
   "fgm": 147,
   "xfgm": 140.97,
   "fga": 287
  },
  "Leaky Black": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 19.01,
   "fgm": 31,
   "xfgm": 34.64,
   "fga": 81
  },
  "Leonard Miller": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 13.23,
   "fgm": 36,
   "xfgm": 39.67,
   "fga": 79
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.41,
   "fgm": 9,
   "xfgm": 14.01,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 26,
   "tpm": 42,
   "xtpm": 44.07,
   "fgm": 83,
   "xfgm": 100.65,
   "fga": 220
  },
  "Luka Dončić": {
   "gp": 23,
   "tpm": 110,
   "xtpm": 108.25,
   "fgm": 268,
   "xfgm": 242.06,
   "fga": 586
  },
  "Luka Garza": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.87,
   "fgm": 55,
   "xfgm": 53.52,
   "fga": 119
  },
  "Luke Kennard": {
   "gp": 22,
   "tpm": 33,
   "xtpm": 31.33,
   "fgm": 57,
   "xfgm": 47.21,
   "fga": 123
  },
  "Luke Kornet": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 36,
   "xfgm": 39.62,
   "fga": 64
  },
  "Malachi Smith": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.21,
   "fgm": 9,
   "xfgm": 9.75,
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
   "gp": 23,
   "tpm": 25,
   "xtpm": 27.01,
   "fgm": 58,
   "xfgm": 61.49,
   "fga": 145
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
   "xfgm": 23.54,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 34.64,
   "fgm": 55,
   "xfgm": 62.4,
   "fga": 153
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.93,
   "fgm": 76,
   "xfgm": 79.73,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 6.8,
   "fgm": 64,
   "xfgm": 61.02,
   "fga": 115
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
   "gp": 28,
   "tpm": 60,
   "xtpm": 56.75,
   "fgm": 144,
   "xfgm": 146.28,
   "fga": 311
  },
  "Matisse Thybulle": {
   "gp": 27,
   "tpm": 38,
   "xtpm": 37.94,
   "fgm": 65,
   "xfgm": 60.3,
   "fga": 146
  },
  "Max Christie": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 31.12,
   "fgm": 48,
   "xfgm": 48.81,
   "fga": 119
  },
  "Max Strus": {
   "gp": 21,
   "tpm": 43,
   "xtpm": 41.62,
   "fgm": 57,
   "xfgm": 66.32,
   "fga": 160
  },
  "Maxime Raynaud": {
   "gp": 7,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 25,
   "xfgm": 19.72,
   "fga": 40
  },
  "Meleek Thomas": {
   "gp": 24,
   "tpm": 52,
   "xtpm": 42.83,
   "fgm": 109,
   "xfgm": 102.55,
   "fga": 231
  },
  "Micah Peavy": {
   "gp": 18,
   "tpm": 9,
   "xtpm": 11.83,
   "fgm": 21,
   "xfgm": 31.89,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 8.93,
   "fgm": 15,
   "xfgm": 17.48,
   "fga": 41
  },
  "Michael Porter Jr.": {
   "gp": 27,
   "tpm": 87,
   "xtpm": 80.06,
   "fgm": 182,
   "xfgm": 167.92,
   "fga": 388
  },
  "Mikal Bridges": {
   "gp": 28,
   "tpm": 45,
   "xtpm": 48.34,
   "fgm": 128,
   "xfgm": 124.1,
   "fga": 285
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
   "xtpm": 56.09,
   "fgm": 122,
   "xfgm": 125.66,
   "fga": 293
  },
  "Miles Bridges": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 50.3,
   "fgm": 158,
   "xfgm": 150.32,
   "fga": 322
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 35.0,
   "fgm": 48,
   "xfgm": 47.9,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 44.91,
   "fga": 70
  },
  "Mo Bamba": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 4.64,
   "fgm": 56,
   "xfgm": 47.36,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.62,
   "fgm": 18,
   "xfgm": 20.63,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 26,
   "tpm": 5,
   "xtpm": 9.92,
   "fgm": 70,
   "xfgm": 84.96,
   "fga": 160
  },
  "Moritz Wagner": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 12.49,
   "fgm": 59,
   "xfgm": 54.55,
   "fga": 103
  },
  "Moussa Cissé": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 9.42,
   "fga": 15
  },
  "Moussa Diabaté": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 96,
   "xfgm": 93.3,
   "fga": 151
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.93,
   "fgm": 54,
   "xfgm": 58.11,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 11.87,
   "fgm": 21,
   "xfgm": 20.38,
   "fga": 47
  },
  "Naji Marshall": {
   "gp": 24,
   "tpm": 22,
   "xtpm": 27.49,
   "fgm": 93,
   "xfgm": 95.81,
   "fga": 207
  },
  "Nate Ament": {
   "gp": 25,
   "tpm": 21,
   "xtpm": 23.63,
   "fgm": 59,
   "xfgm": 66.18,
   "fga": 139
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
   "gp": 27,
   "tpm": 61,
   "xtpm": 65.59,
   "fgm": 167,
   "xfgm": 195.75,
   "fga": 431
  },
  "Neemias Queta": {
   "gp": 26,
   "tpm": 8,
   "xtpm": 4.71,
   "fgm": 110,
   "xfgm": 102.13,
   "fga": 179
  },
  "Nic Claxton": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 56,
   "xfgm": 52.52,
   "fga": 91
  },
  "Nick Martinelli": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 1.42,
   "fgm": 9,
   "xfgm": 8.0,
   "fga": 17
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
   "xtpm": 94.1,
   "fgm": 190,
   "xfgm": 208.2,
   "fga": 474
  },
  "Nikola Jokić": {
   "gp": 26,
   "tpm": 34,
   "xtpm": 37.23,
   "fgm": 238,
   "xfgm": 207.15,
   "fga": 451
  },
  "Nikola Jović": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 16.77,
   "fgm": 35,
   "xfgm": 32.74,
   "fga": 75
  },
  "Nikola Topić": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.83,
   "fgm": 17,
   "xfgm": 17.74,
   "fga": 34
  },
  "Nikola Vučević": {
   "gp": 24,
   "tpm": 12,
   "xtpm": 17.87,
   "fgm": 39,
   "xfgm": 46.29,
   "fga": 107
  },
  "Nique Clifford": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 9.97,
   "fgm": 35,
   "xfgm": 39.14,
   "fga": 82
  },
  "Noa Essengue": {
   "gp": 25,
   "tpm": 17,
   "xtpm": 20.07,
   "fgm": 50,
   "xfgm": 57.02,
   "fga": 116
  },
  "Noah Clowney": {
   "gp": 28,
   "tpm": 36,
   "xtpm": 38.74,
   "fgm": 74,
   "xfgm": 76.41,
   "fga": 177
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.54,
   "fgm": 69,
   "xfgm": 61.39,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.52,
   "fgm": 15,
   "xfgm": 15.88,
   "fga": 28
  },
  "Norman Powell": {
   "gp": 18,
   "tpm": 44,
   "xtpm": 42.63,
   "fgm": 121,
   "xfgm": 123.95,
   "fga": 271
  },
  "OG Anunoby": {
   "gp": 22,
   "tpm": 48,
   "xtpm": 50.18,
   "fgm": 108,
   "xfgm": 124.15,
   "fga": 266
  },
  "Obi Toppin": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 40.06,
   "fgm": 106,
   "xfgm": 98.5,
   "fga": 209
  },
  "Olivier-Maxence Prosper": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 11.57,
   "fgm": 37,
   "xfgm": 40.35,
   "fga": 80
  },
  "Onyeka Okongwu": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 60.06,
   "fgm": 156,
   "xfgm": 145.27,
   "fga": 323
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.71,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 63,
   "xfgm": 63.1,
   "fga": 111
  },
  "Ousmane Dieng": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 18.53,
   "fgm": 43,
   "xfgm": 42.73,
   "fga": 98
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.84,
   "fgm": 105,
   "xfgm": 101.96,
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
   "gp": 13,
   "tpm": 6,
   "xtpm": 6.45,
   "fgm": 17,
   "xfgm": 18.61,
   "fga": 39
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
   "gp": 27,
   "tpm": 50,
   "xtpm": 48.02,
   "fgm": 222,
   "xfgm": 208.94,
   "fga": 444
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
   "gp": 21,
   "tpm": 25,
   "xtpm": 21.04,
   "fgm": 50,
   "xfgm": 53.3,
   "fga": 115
  },
  "Paul George": {
   "gp": 23,
   "tpm": 72,
   "xtpm": 63.37,
   "fgm": 157,
   "xfgm": 147.06,
   "fga": 350
  },
  "Paul Reed": {
   "gp": 22,
   "tpm": 8,
   "xtpm": 6.43,
   "fgm": 99,
   "xfgm": 95.7,
   "fga": 179
  },
  "Payton Pritchard": {
   "gp": 26,
   "tpm": 59,
   "xtpm": 59.28,
   "fgm": 129,
   "xfgm": 126.95,
   "fga": 309
  },
  "Pelle Larsson": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 26.3,
   "fgm": 83,
   "xfgm": 80.84,
   "fga": 169
  },
  "Pete Nance": {
   "gp": 13,
   "tpm": 15,
   "xtpm": 14.31,
   "fgm": 27,
   "xfgm": 24.94,
   "fga": 59
  },
  "Peyton Watson": {
   "gp": 25,
   "tpm": 29,
   "xtpm": 36.2,
   "fgm": 107,
   "xfgm": 119.55,
   "fga": 250
  },
  "Precious Achiuwa": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 7.16,
   "fgm": 94,
   "xfgm": 95.42,
   "fga": 184
  },
  "Quentin Grimes": {
   "gp": 26,
   "tpm": 52,
   "xtpm": 44.6,
   "fgm": 106,
   "xfgm": 103.45,
   "fga": 227
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.23,
   "fgm": 70,
   "xfgm": 68.73,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.44,
   "fgm": 23,
   "xfgm": 24.49,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 34.84,
   "fgm": 143,
   "xfgm": 151.7,
   "fga": 310
  },
  "Rasheer Fleming": {
   "gp": 13,
   "tpm": 3,
   "xtpm": 5.05,
   "fgm": 9,
   "xfgm": 11.62,
   "fga": 25
  },
  "RayJ Dennis": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.99,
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
   "xtpm": 51.98,
   "fgm": 83,
   "xfgm": 83.02,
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
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 55,
   "xfgm": 54.63,
   "fga": 88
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
   "xfgm": 69.47,
   "fga": 141
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.34,
   "fgm": 29,
   "xfgm": 30.94,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 88,
   "xfgm": 104.35,
   "fga": 170
  },
  "Rui Hachimura": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 44.17,
   "fgm": 117,
   "xfgm": 116.6,
   "fga": 264
  },
  "Ryan Conwell": {
   "gp": 26,
   "tpm": 50,
   "xtpm": 46.46,
   "fgm": 68,
   "xfgm": 68.97,
   "fga": 172
  },
  "Ryan Dunn": {
   "gp": 28,
   "tpm": 18,
   "xtpm": 15.18,
   "fgm": 43,
   "xfgm": 43.45,
   "fga": 90
  },
  "Ryan Kalkbrenner": {
   "gp": 26,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 50,
   "xfgm": 44.39,
   "fga": 71
  },
  "Ryan Nembhard": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.38,
   "fgm": 19,
   "xfgm": 21.19,
   "fga": 48
  },
  "Ryan Rollins": {
   "gp": 28,
   "tpm": 51,
   "xtpm": 49.22,
   "fgm": 132,
   "xfgm": 143.62,
   "fga": 313
  },
  "Saddiq Bey": {
   "gp": 30,
   "tpm": 60,
   "xtpm": 62.89,
   "fgm": 143,
   "xfgm": 152.61,
   "fga": 349
  },
  "Sam Hauser": {
   "gp": 29,
   "tpm": 67,
   "xtpm": 55.31,
   "fgm": 85,
   "xfgm": 73.15,
   "fga": 188
  },
  "Sam Merrill": {
   "gp": 23,
   "tpm": 42,
   "xtpm": 39.57,
   "fgm": 62,
   "xfgm": 59.62,
   "fga": 146
  },
  "Sandro Mamukelashvili": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 34.61,
   "fgm": 83,
   "xfgm": 90.22,
   "fga": 197
  },
  "Santi Aldama": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 16.44,
   "fgm": 50,
   "xfgm": 45.09,
   "fga": 99
  },
  "Scoot Henderson": {
   "gp": 28,
   "tpm": 44,
   "xtpm": 52.83,
   "fgm": 110,
   "xfgm": 127.0,
   "fga": 287
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.49,
   "fgm": 224,
   "xfgm": 209.34,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 11,
   "tpm": 9,
   "xtpm": 8.89,
   "fgm": 27,
   "xfgm": 26.84,
   "fga": 59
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
   "gp": 27,
   "tpm": 59,
   "xtpm": 58.85,
   "fgm": 294,
   "xfgm": 287.59,
   "fga": 636
  },
  "Sidy Cissoko": {
   "gp": 28,
   "tpm": 37,
   "xtpm": 39.91,
   "fgm": 68,
   "xfgm": 73.64,
   "fga": 165
  },
  "Simone Fontecchio": {
   "gp": 14,
   "tpm": 11,
   "xtpm": 11.83,
   "fgm": 20,
   "xfgm": 19.68,
   "fga": 46
  },
  "Sion James": {
   "gp": 26,
   "tpm": 20,
   "xtpm": 30.5,
   "fgm": 43,
   "xfgm": 55.49,
   "fga": 128
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.23,
   "fgm": 14,
   "xfgm": 14.02,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 16,
   "tpm": 77,
   "xtpm": 56.5,
   "fgm": 137,
   "xfgm": 108.9,
   "fga": 263
  },
  "Stephon Castle": {
   "gp": 29,
   "tpm": 68,
   "xtpm": 61.87,
   "fgm": 181,
   "xfgm": 187.87,
   "fga": 414
  },
  "Steven Adams": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 18.63,
   "fga": 31
  },
  "Svi Mykhailiuk": {
   "gp": 25,
   "tpm": 40,
   "xtpm": 37.81,
   "fgm": 58,
   "xfgm": 60.08,
   "fga": 150
  },
  "T.J. McConnell": {
   "gp": 15,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 53,
   "xfgm": 49.89,
   "fga": 106
  },
  "Tacko Fall": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 7.45,
   "fga": 12
  },
  "Tari Eason": {
   "gp": 29,
   "tpm": 36,
   "xtpm": 34.96,
   "fgm": 123,
   "xfgm": 122.56,
   "fga": 246
  },
  "Tarris Reed Jr.": {
   "gp": 19,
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
   "gp": 25,
   "tpm": 23,
   "xtpm": 24.34,
   "fgm": 72,
   "xfgm": 72.77,
   "fga": 149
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
   "gp": 22,
   "tpm": 34,
   "xtpm": 29.69,
   "fgm": 97,
   "xfgm": 97.28,
   "fga": 204
  },
  "Thomas Bryant": {
   "gp": 20,
   "tpm": 21,
   "xtpm": 20.67,
   "fgm": 47,
   "xfgm": 45.14,
   "fga": 99
  },
  "Tidjane Salaün": {
   "gp": 23,
   "tpm": 28,
   "xtpm": 22.19,
   "fgm": 42,
   "xfgm": 35.56,
   "fga": 84
  },
  "Tim Hardaway Jr.": {
   "gp": 15,
   "tpm": 12,
   "xtpm": 20.3,
   "fgm": 22,
   "xfgm": 33.71,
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
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 11,
   "xfgm": 11.81,
   "fga": 24
  },
  "Tolu Smith": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 20,
   "xfgm": 21.91,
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
   "gp": 28,
   "tpm": 82,
   "xtpm": 75.49,
   "fgm": 132,
   "xfgm": 128.6,
   "fga": 302
  },
  "Trae Young": {
   "gp": 29,
   "tpm": 69,
   "xtpm": 68.21,
   "fgm": 142,
   "xfgm": 147.7,
   "fga": 361
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.63,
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
   "xtpm": 44.14,
   "fgm": 77,
   "xfgm": 81.57,
   "fga": 205
  },
  "Tre Jones": {
   "gp": 28,
   "tpm": 8,
   "xtpm": 13.51,
   "fgm": 124,
   "xfgm": 131.92,
   "fga": 244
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
   "gp": 16,
   "tpm": 7,
   "xtpm": 6.39,
   "fgm": 25,
   "xfgm": 25.86,
   "fga": 50
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.45,
   "fgm": 60,
   "xfgm": 52.16,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 29,
   "tpm": 38,
   "xtpm": 36.61,
   "fgm": 74,
   "xfgm": 71.13,
   "fga": 160
  },
  "Trey Murphy III": {
   "gp": 20,
   "tpm": 54,
   "xtpm": 50.85,
   "fgm": 110,
   "xfgm": 106.61,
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
   "gp": 25,
   "tpm": 85,
   "xtpm": 72.58,
   "fgm": 126,
   "xfgm": 107.93,
   "fga": 270
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.18,
   "fgm": 152,
   "xfgm": 138.34,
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
   "xtpm": 68.24,
   "fgm": 188,
   "xfgm": 187.79,
   "fga": 423
  },
  "Tyler Kolek": {
   "gp": 23,
   "tpm": 11,
   "xtpm": 14.59,
   "fgm": 34,
   "xfgm": 38.27,
   "fga": 84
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
   "xtpm": 18.15,
   "fgm": 56,
   "xfgm": 47.64,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 27,
   "tpm": 57,
   "xtpm": 62.54,
   "fgm": 215,
   "xfgm": 215.5,
   "fga": 461
  },
  "Tyrese Proctor": {
   "gp": 26,
   "tpm": 30,
   "xtpm": 27.81,
   "fgm": 70,
   "xfgm": 69.3,
   "fga": 158
  },
  "Tyus Jones": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 6.73,
   "fgm": 13,
   "xfgm": 17.81,
   "fga": 42
  },
  "VJ Edgecombe": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 45.32,
   "fgm": 140,
   "xfgm": 149.58,
   "fga": 315
  },
  "Victor Wembanyama": {
   "gp": 28,
   "tpm": 60,
   "xtpm": 62.75,
   "fgm": 325,
   "xfgm": 303.96,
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
   "gp": 27,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 143,
   "xfgm": 134.8,
   "fga": 215
  },
  "Walter Clayton Jr.": {
   "gp": 26,
   "tpm": 34,
   "xtpm": 30.55,
   "fgm": 65,
   "xfgm": 60.71,
   "fga": 144
  },
  "Wendell Carter Jr.": {
   "gp": 26,
   "tpm": 25,
   "xtpm": 25.19,
   "fgm": 112,
   "xfgm": 101.77,
   "fga": 205
  },
  "Will Richard": {
   "gp": 25,
   "tpm": 24,
   "xtpm": 23.31,
   "fgm": 54,
   "xfgm": 52.86,
   "fga": 115
  },
  "Will Riley": {
   "gp": 26,
   "tpm": 14,
   "xtpm": 15.02,
   "fgm": 43,
   "xfgm": 43.4,
   "fga": 91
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
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 10,
   "xfgm": 13.23,
   "fga": 24
  },
  "Yaxel Lendeborg": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 51.2,
   "fgm": 189,
   "xfgm": 190.57,
   "fga": 405
  },
  "Yves Missi": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 41,
   "xfgm": 55.0,
   "fga": 90
  },
  "Zaccharie Risacher": {
   "gp": 27,
   "tpm": 27,
   "xtpm": 32.41,
   "fgm": 102,
   "xfgm": 103.02,
   "fga": 210
  },
  "Zach Collins": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 8.91,
   "fgm": 24,
   "xfgm": 28.78,
   "fga": 60
  },
  "Zach Edey": {
   "gp": 24,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 80,
   "xfgm": 77.86,
   "fga": 136
  },
  "Zach LaVine": {
   "gp": 20,
   "tpm": 57,
   "xtpm": 49.08,
   "fgm": 138,
   "xfgm": 118.73,
   "fga": 276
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
   "gp": 25,
   "tpm": 42,
   "xtpm": 33.23,
   "fgm": 76,
   "xfgm": 63.18,
   "fga": 145
  },
  "Zion Williamson": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 11.39,
   "fgm": 226,
   "xfgm": 226.15,
   "fga": 391
  },
  "Zuby Ejiofor": {
   "gp": 22,
   "tpm": 15,
   "xtpm": 15.06,
   "fgm": 46,
   "xfgm": 48.76,
   "fga": 96
  },
  "Zyon Pullin": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 25,
   "xfgm": 19.06,
   "fga": 41
  }
 }
};
