// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-09 · Saison 2026-27 · Stand 2026-12-08
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Wed, 09 Dec 2026 12:52:02 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-08",
  "players": 492,
  "games": 342,
  "shots": 59974,
  "assetUpdated": "Wed, 09 Dec 2026 12:52:02 GMT",
  "zoneRates": {
   "C3": 0.3698,
   "AB3": 0.3521,
   "RA": 0.6579,
   "PAINT": 0.4389,
   "MID": 0.406
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 25.5,
   "fgm": 122,
   "xfgm": 137.48,
   "fga": 282
  },
  "AJ Green": {
   "gp": 23,
   "tpm": 43,
   "xtpm": 34.34,
   "fgm": 48,
   "xfgm": 38.78,
   "fga": 107
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 3,
   "xfgm": 5.53,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 25.58,
   "fgm": 75,
   "xfgm": 85.76,
   "fga": 175
  },
  "Aaron Nesmith": {
   "gp": 20,
   "tpm": 28,
   "xtpm": 36.29,
   "fgm": 73,
   "xfgm": 85.44,
   "fga": 193
  },
  "Aaron Wiggins": {
   "gp": 23,
   "tpm": 64,
   "xtpm": 56.59,
   "fgm": 124,
   "xfgm": 114.34,
   "fga": 275
  },
  "Ace Bailey": {
   "gp": 24,
   "tpm": 40,
   "xtpm": 48.32,
   "fgm": 137,
   "xfgm": 130.91,
   "fga": 295
  },
  "Aday Mara": {
   "gp": 18,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 82,
   "xfgm": 77.27,
   "fga": 131
  },
  "Adem Bona": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 21,
   "xfgm": 27.05,
   "fga": 45
  },
  "Adou Thiero": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.74,
   "fgm": 4,
   "xfgm": 8.42,
   "fga": 14
  },
  "Ajay Mitchell": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 23.77,
   "fgm": 143,
   "xfgm": 143.54,
   "fga": 294
  },
  "Al Horford": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.88,
   "fgm": 28,
   "xfgm": 37.8,
   "fga": 92
  },
  "Alex Caruso": {
   "gp": 17,
   "tpm": 29,
   "xtpm": 21.94,
   "fgm": 52,
   "xfgm": 44.69,
   "fga": 103
  },
  "Alex Karaban": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.54,
   "fgm": 2,
   "xfgm": 4.2,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.22,
   "fgm": 7,
   "xfgm": 8.67,
   "fga": 18
  },
  "Alex Sarr": {
   "gp": 22,
   "tpm": 25,
   "xtpm": 25.14,
   "fgm": 85,
   "xfgm": 78.94,
   "fga": 166
  },
  "Alijah Martin": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 11.04,
   "fgm": 37,
   "xfgm": 32.53,
   "fga": 66
  },
  "Allen Graves": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 22.05,
   "fgm": 53,
   "xfgm": 52.22,
   "fga": 115
  },
  "Alperen Sengun": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 17.36,
   "fgm": 180,
   "xfgm": 172.26,
   "fga": 322
  },
  "Alpha Diallo": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 5,
   "xfgm": 6.92,
   "fga": 14
  },
  "Amen Thompson": {
   "gp": 22,
   "tpm": 9,
   "xtpm": 7.89,
   "fgm": 144,
   "xfgm": 139.38,
   "fga": 249
  },
  "Andre Drummond": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 1.76,
   "fgm": 31,
   "xfgm": 43.43,
   "fga": 72
  },
  "Andrew Nembhard": {
   "gp": 19,
   "tpm": 38,
   "xtpm": 36.06,
   "fgm": 91,
   "xfgm": 95.43,
   "fga": 223
  },
  "Andrew Wiggins": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 29.85,
   "fgm": 68,
   "xfgm": 69.92,
   "fga": 162
  },
  "Anfernee Simons": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 48.39,
   "fgm": 83,
   "xfgm": 79.01,
   "fga": 196
  },
  "Anthony Black": {
   "gp": 17,
   "tpm": 27,
   "xtpm": 25.92,
   "fgm": 79,
   "xfgm": 84.83,
   "fga": 187
  },
  "Anthony Davis": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 15.53,
   "fgm": 195,
   "xfgm": 184.15,
   "fga": 367
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.92,
   "fgm": 50,
   "xfgm": 46.44,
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
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 7.24,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 98,
   "xfgm": 103.61,
   "fga": 180
  },
  "Austin Reaves": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 38.17,
   "fgm": 132,
   "xfgm": 119.64,
   "fga": 273
  },
  "Ayo Dosunmu": {
   "gp": 24,
   "tpm": 53,
   "xtpm": 42.98,
   "fgm": 167,
   "xfgm": 162.51,
   "fga": 330
  },
  "Baba Miller": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 3.19,
   "fgm": 17,
   "xfgm": 16.57,
   "fga": 33
  },
  "Bam Adebayo": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 24.21,
   "fgm": 144,
   "xfgm": 133.64,
   "fga": 279
  },
  "Baylor Scheierman": {
   "gp": 24,
   "tpm": 28,
   "xtpm": 26.66,
   "fgm": 47,
   "xfgm": 47.96,
   "fga": 118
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
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.54,
   "fgm": 23,
   "xfgm": 30.81,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 23,
   "tpm": 43,
   "xtpm": 34.67,
   "fgm": 65,
   "xfgm": 59.11,
   "fga": 143
  },
  "Bilal Coulibaly": {
   "gp": 22,
   "tpm": 17,
   "xtpm": 21.46,
   "fgm": 55,
   "xfgm": 58.18,
   "fga": 121
  },
  "Blake Wesley": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 0,
   "xfgm": 2.02,
   "fga": 4
  },
  "Bobby Portis Jr.": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 30.66,
   "fgm": 62,
   "xfgm": 68.54,
   "fga": 161
  },
  "Bogdan Bogdanović": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 19.95,
   "fgm": 36,
   "xfgm": 30.19,
   "fga": 79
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
   "gp": 24,
   "tpm": 55,
   "xtpm": 44.86,
   "fgm": 96,
   "xfgm": 88.05,
   "fga": 205
  },
  "Braden Smith": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 7.47,
   "fgm": 26,
   "xfgm": 28.01,
   "fga": 63
  },
  "Branden Carlson": {
   "gp": 16,
   "tpm": 2,
   "xtpm": 5.72,
   "fgm": 13,
   "xfgm": 14.68,
   "fga": 31
  },
  "Brandin Podziemski": {
   "gp": 20,
   "tpm": 55,
   "xtpm": 51.03,
   "fgm": 112,
   "xfgm": 101.71,
   "fga": 246
  },
  "Brandon Ingram": {
   "gp": 6,
   "tpm": 8,
   "xtpm": 10.97,
   "fgm": 40,
   "xfgm": 43.08,
   "fga": 102
  },
  "Brandon Miller": {
   "gp": 19,
   "tpm": 52,
   "xtpm": 65.75,
   "fgm": 129,
   "xfgm": 150.81,
   "fga": 360
  },
  "Brandon Williams": {
   "gp": 15,
   "tpm": 10,
   "xtpm": 12.71,
   "fgm": 53,
   "xfgm": 59.03,
   "fga": 127
  },
  "Brayden Burries": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 30.09,
   "fgm": 97,
   "xfgm": 98.45,
   "fga": 217
  },
  "Brice Sensabaugh": {
   "gp": 24,
   "tpm": 47,
   "xtpm": 39.6,
   "fgm": 103,
   "xfgm": 89.48,
   "fga": 219
  },
  "Bronny James": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 1.8,
   "fga": 4
  },
  "Brook Lopez": {
   "gp": 22,
   "tpm": 38,
   "xtpm": 32.15,
   "fgm": 114,
   "xfgm": 100.76,
   "fga": 221
  },
  "Brooks Barnhizer": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 8,
   "xfgm": 8.62,
   "fga": 15
  },
  "Bruce Thornton": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 3.54,
   "fgm": 9,
   "xfgm": 8.08,
   "fga": 20
  },
  "Bryce Hopkins": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 15,
   "xfgm": 15.66,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 12,
   "tpm": 11,
   "xtpm": 8.91,
   "fgm": 26,
   "xfgm": 22.51,
   "fga": 49
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.73,
   "fgm": 25,
   "xfgm": 26.9,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 39.49,
   "fgm": 80,
   "xfgm": 67.0,
   "fga": 158
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.02,
   "fgm": 74,
   "xfgm": 75.17,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.5,
   "fgm": 128,
   "xfgm": 125.02,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 3.17,
   "fgm": 1,
   "xfgm": 3.61,
   "fga": 10
  },
  "Caleb Martin": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 14.58,
   "fgm": 37,
   "xfgm": 31.51,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.18,
   "fgm": 68,
   "xfgm": 75.1,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 4,
   "xfgm": 7.79,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 25,
   "tpm": 50,
   "xtpm": 36.36,
   "fgm": 111,
   "xfgm": 87.54,
   "fga": 213
  },
  "Cam Thomas": {
   "gp": 3,
   "tpm": 4,
   "xtpm": 3.54,
   "fgm": 9,
   "xfgm": 10.56,
   "fga": 24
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
   "xtpm": 31.78,
   "fgm": 88,
   "xfgm": 97.58,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.58,
   "fgm": 8,
   "xfgm": 8.05,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 18,
   "tpm": 36,
   "xtpm": 36.91,
   "fgm": 80,
   "xfgm": 80.42,
   "fga": 183
  },
  "Caris LeVert": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 8.87,
   "fga": 17
  },
  "Carson Cooper": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 1.32,
   "fga": 2
  },
  "Carter Bryant": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 25.37,
   "fgm": 31,
   "xfgm": 35.65,
   "fga": 88
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 8,
   "xfgm": 9.26,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 49.13,
   "fgm": 136,
   "xfgm": 131.16,
   "fga": 295
  },
  "Chaney Johnson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.28,
   "fgm": 21,
   "xfgm": 27.17,
   "fga": 58
  },
  "Charles Bassey": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 80,
   "xfgm": 68.97,
   "fga": 122
  },
  "Chaz Lanier": {
   "gp": 11,
   "tpm": 11,
   "xtpm": 8.87,
   "fgm": 15,
   "xfgm": 12.1,
   "fga": 31
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 11,
   "xfgm": 14.6,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.93,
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
   "gp": 8,
   "tpm": 9,
   "xtpm": 9.93,
   "fgm": 12,
   "xfgm": 12.78,
   "fga": 33
  },
  "Christian Anderson": {
   "gp": 20,
   "tpm": 25,
   "xtpm": 25.81,
   "fgm": 48,
   "xfgm": 45.46,
   "fga": 112
  },
  "Christian Braun": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 32.05,
   "fgm": 102,
   "xfgm": 98.8,
   "fga": 203
  },
  "Clint Capela": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 10.09,
   "fga": 16
  },
  "Coby White": {
   "gp": 14,
   "tpm": 33,
   "xtpm": 35.29,
   "fgm": 84,
   "xfgm": 91.79,
   "fga": 205
  },
  "Cody Williams": {
   "gp": 13,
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
   "gp": 22,
   "tpm": 48,
   "xtpm": 48.07,
   "fgm": 81,
   "xfgm": 76.13,
   "fga": 193
  },
  "Collin Murray-Boyles": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 11.69,
   "fgm": 66,
   "xfgm": 75.64,
   "fga": 144
  },
  "Collin Sexton": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.21,
   "fgm": 79,
   "xfgm": 84.28,
   "fga": 179
  },
  "Cooper Flagg": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 37.1,
   "fgm": 180,
   "xfgm": 178.9,
   "fga": 380
  },
  "Corey Kispert": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 24.35,
   "fgm": 52,
   "xfgm": 43.43,
   "fga": 101
  },
  "Craig Porter Jr.": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.51,
   "fga": 23
  },
  "DaRon Holmes II": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.76,
   "fgm": 1,
   "xfgm": 1.76,
   "fga": 5
  },
  "Daeqwon Plowden": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.27,
   "fgm": 15,
   "xfgm": 16.19,
   "fga": 40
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
   "gp": 4,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 5,
   "xfgm": 3.6,
   "fga": 9
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 57.86,
   "fgm": 106,
   "xfgm": 114.05,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 22,
   "tpm": 5,
   "xtpm": 1.78,
   "fgm": 84,
   "xfgm": 73.18,
   "fga": 125
  },
  "Daniss Jenkins": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 41.57,
   "fgm": 110,
   "xfgm": 110.16,
   "fga": 255
  },
  "Danny Wolf": {
   "gp": 17,
   "tpm": 36,
   "xtpm": 25.25,
   "fgm": 53,
   "xfgm": 52.23,
   "fga": 116
  },
  "Darius Acuff Jr.": {
   "gp": 22,
   "tpm": 63,
   "xtpm": 70.13,
   "fgm": 204,
   "xfgm": 213.16,
   "fga": 498
  },
  "Darius Garland": {
   "gp": 22,
   "tpm": 54,
   "xtpm": 50.41,
   "fgm": 152,
   "xfgm": 140.71,
   "fga": 329
  },
  "Darryn Peterson": {
   "gp": 24,
   "tpm": 43,
   "xtpm": 48.02,
   "fgm": 140,
   "xfgm": 142.92,
   "fga": 333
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
   "gp": 22,
   "tpm": 50,
   "xtpm": 39.64,
   "fgm": 132,
   "xfgm": 121.85,
   "fga": 258
  },
  "Day'Ron Sharpe": {
   "gp": 22,
   "tpm": 7,
   "xtpm": 7.52,
   "fgm": 81,
   "xfgm": 82.74,
   "fga": 142
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.57,
   "fgm": 94,
   "xfgm": 93.19,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 20,
   "tpm": 39,
   "xtpm": 37.54,
   "fgm": 99,
   "xfgm": 97.44,
   "fga": 228
  },
  "De'Anthony Melton": {
   "gp": 22,
   "tpm": 47,
   "xtpm": 42.89,
   "fgm": 68,
   "xfgm": 74.44,
   "fga": 183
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
   "gp": 19,
   "tpm": 3,
   "xtpm": 8.63,
   "fgm": 63,
   "xfgm": 67.45,
   "fga": 152
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.17,
   "fgm": 24,
   "xfgm": 25.77,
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
   "gp": 9,
   "tpm": 8,
   "xtpm": 9.63,
   "fgm": 44,
   "xfgm": 50.44,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 21,
   "tpm": 46,
   "xtpm": 41.31,
   "fgm": 165,
   "xfgm": 163.88,
   "fga": 331
  },
  "Dennis Schröder": {
   "gp": 10,
   "tpm": 8,
   "xtpm": 13.1,
   "fgm": 34,
   "xfgm": 44.36,
   "fga": 94
  },
  "Derik Queen": {
   "gp": 24,
   "tpm": 13,
   "xtpm": 11.69,
   "fgm": 99,
   "xfgm": 106.53,
   "fga": 201
  },
  "Derrick Jones Jr.": {
   "gp": 21,
   "tpm": 32,
   "xtpm": 26.25,
   "fgm": 83,
   "xfgm": 75.06,
   "fga": 155
  },
  "Derrick White": {
   "gp": 23,
   "tpm": 44,
   "xtpm": 46.71,
   "fgm": 108,
   "xfgm": 109.04,
   "fga": 259
  },
  "Desmond Bane": {
   "gp": 20,
   "tpm": 82,
   "xtpm": 69.06,
   "fgm": 125,
   "xfgm": 117.47,
   "fga": 291
  },
  "Devin Booker": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 47.24,
   "fgm": 183,
   "xfgm": 168.4,
   "fga": 396
  },
  "Devin Carter": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 0,
   "xfgm": 1.14,
   "fga": 3
  },
  "Devin Vassell": {
   "gp": 23,
   "tpm": 42,
   "xtpm": 42.93,
   "fgm": 94,
   "xfgm": 97.98,
   "fga": 229
  },
  "Dillon Brooks": {
   "gp": 22,
   "tpm": 44,
   "xtpm": 36.4,
   "fgm": 140,
   "xfgm": 127.1,
   "fga": 291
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
   "gp": 21,
   "tpm": 5,
   "xtpm": 5.3,
   "fgm": 117,
   "xfgm": 103.81,
   "fga": 191
  },
  "Dominick Barlow": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 30,
   "xfgm": 27.45,
   "fga": 45
  },
  "Donovan Clingan": {
   "gp": 23,
   "tpm": 22,
   "xtpm": 20.79,
   "fgm": 108,
   "xfgm": 102.35,
   "fga": 191
  },
  "Donovan Mitchell": {
   "gp": 22,
   "tpm": 54,
   "xtpm": 55.76,
   "fgm": 200,
   "xfgm": 191.09,
   "fga": 412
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
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 2.24,
   "fga": 5
  },
  "Draymond Green": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 13.12,
   "fgm": 28,
   "xfgm": 34.08,
   "fga": 74
  },
  "Dru Smith": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 4,
   "xfgm": 5.03,
   "fga": 12
  },
  "Duncan Robinson": {
   "gp": 15,
   "tpm": 51,
   "xtpm": 45.32,
   "fgm": 72,
   "xfgm": 65.59,
   "fga": 166
  },
  "Duop Reath": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 8,
   "xfgm": 6.92,
   "fga": 15
  },
  "Dylan Cardwell": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 21.41,
   "fga": 37
  },
  "Dylan Harper": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 24.7,
   "fgm": 150,
   "xfgm": 141.67,
   "fga": 282
  },
  "Dyson Daniels": {
   "gp": 23,
   "tpm": 9,
   "xtpm": 14.17,
   "fgm": 98,
   "xfgm": 100.57,
   "fga": 196
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 6.32,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 16,
   "tpm": 27,
   "xtpm": 33.21,
   "fgm": 51,
   "xfgm": 62.65,
   "fga": 144
  },
  "Elijah Harkless": {
   "gp": 10,
   "tpm": 6,
   "xtpm": 4.63,
   "fgm": 10,
   "xfgm": 17.04,
   "fga": 35
  },
  "Emanuel Sharp": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 26.83,
   "fgm": 42,
   "xfgm": 41.59,
   "fga": 107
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
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.96,
   "fgm": 76,
   "xfgm": 68.84,
   "fga": 137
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
   "gp": 21,
   "tpm": 25,
   "xtpm": 34.39,
   "fgm": 197,
   "xfgm": 198.17,
   "fga": 414
  },
  "Fred VanVleet": {
   "gp": 19,
   "tpm": 51,
   "xtpm": 47.29,
   "fgm": 88,
   "xfgm": 80.4,
   "fga": 206
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.02,
   "fgm": 27,
   "xfgm": 33.36,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 5,
   "tpm": 7,
   "xtpm": 6.36,
   "fgm": 10,
   "xfgm": 10.65,
   "fga": 28
  },
  "Gary Payton II": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.74,
   "fgm": 41,
   "xfgm": 40.92,
   "fga": 83
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.27,
   "fgm": 15,
   "xfgm": 18.66,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 22,
   "tpm": 27,
   "xtpm": 33.07,
   "fgm": 55,
   "xfgm": 59.55,
   "fga": 145
  },
  "Giannis Antetokounmpo": {
   "gp": 20,
   "tpm": 11,
   "xtpm": 14.44,
   "fgm": 220,
   "xfgm": 198.84,
   "fga": 364
  },
  "Goga Bitadze": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 36,
   "xfgm": 33.77,
   "fga": 54
  },
  "Gradey Dick": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 8.89,
   "fgm": 43,
   "xfgm": 43.64,
   "fga": 85
  },
  "Graham Ike": {
   "gp": 14,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 20,
   "xfgm": 23.16,
   "fga": 45
  },
  "Grant Nelson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 7,
   "xfgm": 7.47,
   "fga": 13
  },
  "Grant Williams": {
   "gp": 8,
   "tpm": 13,
   "xtpm": 15.67,
   "fgm": 23,
   "xfgm": 23.62,
   "fga": 59
  },
  "Grayson Allen": {
   "gp": 17,
   "tpm": 53,
   "xtpm": 42.03,
   "fgm": 71,
   "xfgm": 63.31,
   "fga": 160
  },
  "Gui Santos": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 15.27,
   "fgm": 49,
   "xfgm": 52.34,
   "fga": 109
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
   "gp": 22,
   "tpm": 20,
   "xtpm": 19.58,
   "fgm": 33,
   "xfgm": 37.57,
   "fga": 86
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
   "gp": 22,
   "tpm": 22,
   "xtpm": 25.57,
   "fgm": 52,
   "xfgm": 71.5,
   "fga": 154
  },
  "Hugo González": {
   "gp": 24,
   "tpm": 15,
   "xtpm": 17.59,
   "fgm": 35,
   "xfgm": 35.58,
   "fga": 79
  },
  "Immanuel Quickley": {
   "gp": 19,
   "tpm": 50,
   "xtpm": 50.97,
   "fgm": 113,
   "xfgm": 111.03,
   "fga": 272
  },
  "Isaac Jones": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 1,
   "xfgm": 1.69,
   "fga": 3
  },
  "Isaac Okoro": {
   "gp": 22,
   "tpm": 20,
   "xtpm": 24.3,
   "fgm": 48,
   "xfgm": 58.29,
   "fga": 121
  },
  "Isaiah Collier": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 7.1,
   "fgm": 39,
   "xfgm": 39.4,
   "fga": 84
  },
  "Isaiah Crawford": {
   "gp": 14,
   "tpm": 5,
   "xtpm": 4.28,
   "fgm": 11,
   "xfgm": 9.1,
   "fga": 20
  },
  "Isaiah Evans": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 2.87,
   "fgm": 2,
   "xfgm": 4.84,
   "fga": 11
  },
  "Isaiah Hartenstein": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 1.09,
   "fgm": 77,
   "xfgm": 81.68,
   "fga": 148
  },
  "Isaiah Jackson": {
   "gp": 21,
   "tpm": 3,
   "xtpm": 2.82,
   "fgm": 73,
   "xfgm": 67.32,
   "fga": 116
  },
  "Isaiah Joe": {
   "gp": 12,
   "tpm": 37,
   "xtpm": 32.61,
   "fgm": 59,
   "xfgm": 50.58,
   "fga": 129
  },
  "Isaiah Stewart": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 16.3,
   "fgm": 78,
   "xfgm": 73.1,
   "fga": 145
  },
  "Ivica Zubac": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 77,
   "xfgm": 82.47,
   "fga": 138
  },
  "Ja Morant": {
   "gp": 8,
   "tpm": 15,
   "xtpm": 13.45,
   "fgm": 55,
   "xfgm": 54.34,
   "fga": 116
  },
  "Ja'Kobe Walter": {
   "gp": 22,
   "tpm": 48,
   "xtpm": 50.2,
   "fgm": 82,
   "xfgm": 86.82,
   "fga": 209
  },
  "Ja'Kobi Gillespie": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.82,
   "fgm": 3,
   "xfgm": 4.13,
   "fga": 10
  },
  "Jabari Smith Jr.": {
   "gp": 23,
   "tpm": 53,
   "xtpm": 45.66,
   "fgm": 127,
   "xfgm": 115.88,
   "fga": 261
  },
  "Jabari Walker": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 13.51,
   "fgm": 49,
   "xfgm": 52.76,
   "fga": 99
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
   "xfgm": 4.61,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.87,
   "fgm": 2,
   "xfgm": 4.72,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 35.82,
   "fgm": 166,
   "xfgm": 147.45,
   "fga": 310
  },
  "Jae'Sean Tate": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 4,
   "xfgm": 6.17,
   "fga": 11
  },
  "Jahmai Mashack": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 4,
   "xfgm": 9.47,
   "fga": 19
  },
  "Jaime Jaquez Jr.": {
   "gp": 22,
   "tpm": 35,
   "xtpm": 34.21,
   "fgm": 114,
   "xfgm": 117.27,
   "fga": 247
  },
  "Jake LaRavia": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 19.19,
   "fgm": 52,
   "xfgm": 56.41,
   "fga": 116
  },
  "Jakob Poeltl": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 84,
   "xfgm": 78.9,
   "fga": 141
  },
  "Jalen Brunson": {
   "gp": 23,
   "tpm": 61,
   "xtpm": 57.52,
   "fgm": 211,
   "xfgm": 213.65,
   "fga": 487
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
   "gp": 21,
   "tpm": 27,
   "xtpm": 30.44,
   "fgm": 104,
   "xfgm": 114.79,
   "fga": 244
  },
  "Jalen Johnson": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 28.58,
   "fgm": 152,
   "xfgm": 158.54,
   "fga": 319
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
   "gp": 20,
   "tpm": 7,
   "xtpm": 7.78,
   "fgm": 31,
   "xfgm": 30.46,
   "fga": 60
  },
  "Jalen Smith": {
   "gp": 19,
   "tpm": 41,
   "xtpm": 36.91,
   "fgm": 99,
   "xfgm": 88.94,
   "fga": 189
  },
  "Jalen Suggs": {
   "gp": 13,
   "tpm": 18,
   "xtpm": 21.27,
   "fgm": 42,
   "xfgm": 50.62,
   "fga": 118
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.17,
   "fgm": 15,
   "xfgm": 19.12,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.25,
   "fgm": 25,
   "xfgm": 25.4,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 20,
   "tpm": 63,
   "xtpm": 49.85,
   "fgm": 175,
   "xfgm": 153.74,
   "fga": 346
  },
  "Jamal Shead": {
   "gp": 22,
   "tpm": 22,
   "xtpm": 25.46,
   "fgm": 61,
   "xfgm": 70.82,
   "fga": 160
  },
  "Jamaree Bouyea": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.07,
   "fgm": 7,
   "xfgm": 5.21,
   "fga": 11
  },
  "James Harden": {
   "gp": 21,
   "tpm": 60,
   "xtpm": 54.72,
   "fgm": 111,
   "xfgm": 122.27,
   "fga": 280
  },
  "James Wiseman": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 19,
   "xfgm": 17.29,
   "fga": 29
  },
  "Jamison Battle": {
   "gp": 22,
   "tpm": 43,
   "xtpm": 35.87,
   "fgm": 71,
   "xfgm": 60.99,
   "fga": 146
  },
  "Jarace Walker": {
   "gp": 20,
   "tpm": 15,
   "xtpm": 20.18,
   "fgm": 36,
   "xfgm": 49.19,
   "fga": 109
  },
  "Jared McCain": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 56.8,
   "fgm": 119,
   "xfgm": 125.04,
   "fga": 287
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.97,
   "fgm": 22,
   "xfgm": 20.1,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.19,
   "fgm": 16,
   "xfgm": 20.75,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 11.18,
   "fga": 17
  },
  "Jarrett Allen": {
   "gp": 20,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 104,
   "xfgm": 96.09,
   "fga": 162
  },
  "Jase Richardson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 12.84,
   "fgm": 26,
   "xfgm": 35.59,
   "fga": 81
  },
  "Javon Small": {
   "gp": 17,
   "tpm": 19,
   "xtpm": 19.09,
   "fgm": 47,
   "xfgm": 52.96,
   "fga": 119
  },
  "Javonte Green": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 29.09,
   "fgm": 50,
   "xfgm": 51.39,
   "fga": 119
  },
  "Jaxson Hayes": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 61.74,
   "fga": 110
  },
  "Jay Huff": {
   "gp": 18,
   "tpm": 16,
   "xtpm": 17.8,
   "fgm": 49,
   "xfgm": 43.02,
   "fga": 91
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.25,
   "fgm": 127,
   "xfgm": 122.84,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.02,
   "fgm": 18,
   "xfgm": 18.42,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 25,
   "tpm": 49,
   "xtpm": 42.47,
   "fgm": 96,
   "xfgm": 83.54,
   "fga": 197
  },
  "Jaylin Sellers": {
   "gp": 8,
   "tpm": 11,
   "xtpm": 9.23,
   "fgm": 16,
   "xfgm": 16.37,
   "fga": 39
  },
  "Jaylin Williams": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 10.72,
   "fgm": 8,
   "xfgm": 14.86,
   "fga": 37
  },
  "Jaylon Tyson": {
   "gp": 14,
   "tpm": 18,
   "xtpm": 23.17,
   "fgm": 38,
   "xfgm": 47.17,
   "fga": 106
  },
  "Jayson Kent": {
   "gp": 12,
   "tpm": 10,
   "xtpm": 10.35,
   "fgm": 15,
   "xfgm": 17.96,
   "fga": 42
  },
  "Jayson Tatum": {
   "gp": 22,
   "tpm": 62,
   "xtpm": 63.92,
   "fgm": 187,
   "xfgm": 195.52,
   "fga": 435
  },
  "Jerami Grant": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 20.44,
   "fgm": 55,
   "xfgm": 53.37,
   "fga": 117
  },
  "Jeremiah Fears": {
   "gp": 24,
   "tpm": 26,
   "xtpm": 35.67,
   "fgm": 143,
   "xfgm": 171.06,
   "fga": 348
  },
  "Jericho Sims": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 5,
   "xfgm": 6.73,
   "fga": 12
  },
  "Jett Howard": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 5,
   "xfgm": 4.69,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 16,
   "tpm": 24,
   "xtpm": 20.94,
   "fgm": 29,
   "xfgm": 26.51,
   "fga": 71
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
   "gp": 10,
   "tpm": 5,
   "xtpm": 7.84,
   "fgm": 23,
   "xfgm": 24.03,
   "fga": 49
  },
  "Joel Embiid": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 17.98,
   "fgm": 104,
   "xfgm": 124.04,
   "fga": 261
  },
  "John Collins": {
   "gp": 22,
   "tpm": 34,
   "xtpm": 28.49,
   "fgm": 96,
   "xfgm": 95.16,
   "fga": 195
  },
  "John Tonje": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 2.83,
   "fgm": 4,
   "xfgm": 5.69,
   "fga": 13
  },
  "Johni Broome": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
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
   "gp": 23,
   "tpm": 35,
   "xtpm": 32.79,
   "fgm": 116,
   "xfgm": 130.57,
   "fga": 261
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
   "xtpm": 4.98,
   "fgm": 27,
   "xfgm": 27.33,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 18,
   "tpm": 30,
   "xtpm": 29.09,
   "fgm": 49,
   "xfgm": 52.83,
   "fga": 126
  },
  "Jordan Hawkins": {
   "gp": 14,
   "tpm": 17,
   "xtpm": 20.2,
   "fgm": 32,
   "xfgm": 31.16,
   "fga": 80
  },
  "Jordan McLaughlin": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 6.81,
   "fgm": 19,
   "xfgm": 21.07,
   "fga": 45
  },
  "Jordan Poole": {
   "gp": 18,
   "tpm": 35,
   "xtpm": 29.65,
   "fgm": 61,
   "xfgm": 63.2,
   "fga": 143
  },
  "Jordan Walsh": {
   "gp": 22,
   "tpm": 17,
   "xtpm": 18.61,
   "fgm": 44,
   "xfgm": 44.43,
   "fga": 94
  },
  "Jose Alvarado": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 12.43,
   "fgm": 26,
   "xfgm": 23.84,
   "fga": 57
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.21,
   "fgm": 13,
   "xfgm": 17.7,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 20,
   "tpm": 21,
   "xtpm": 26.46,
   "fgm": 81,
   "xfgm": 93.42,
   "fga": 194
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.08,
   "fgm": 32,
   "xfgm": 32.15,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 18,
   "tpm": 27,
   "xtpm": 29.81,
   "fgm": 53,
   "xfgm": 64.51,
   "fga": 145
  },
  "Josh Minott": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 9.56,
   "fgm": 12,
   "xfgm": 13.95,
   "fga": 34
  },
  "Josh Okogie": {
   "gp": 23,
   "tpm": 14,
   "xtpm": 18.28,
   "fgm": 28,
   "xfgm": 37.74,
   "fga": 89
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
   "xtpm": 45.76,
   "fgm": 104,
   "xfgm": 104.57,
   "fga": 235
  },
  "Julian Champagnie": {
   "gp": 25,
   "tpm": 68,
   "xtpm": 61.36,
   "fgm": 91,
   "xfgm": 81.95,
   "fga": 209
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
   "gp": 5,
   "tpm": 8,
   "xtpm": 9.23,
   "fgm": 12,
   "xfgm": 15.49,
   "fga": 39
  },
  "Julius Randle": {
   "gp": 22,
   "tpm": 37,
   "xtpm": 38.54,
   "fgm": 162,
   "xfgm": 162.7,
   "fga": 339
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 12,
   "xfgm": 10.82,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 6.74,
   "fgm": 12,
   "xfgm": 12.38,
   "fga": 29
  },
  "Jusuf Nurkić": {
   "gp": 5,
   "tpm": 4,
   "xtpm": 3.17,
   "fgm": 13,
   "xfgm": 12.16,
   "fga": 26
  },
  "Karim López": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 3,
   "xfgm": 3.09,
   "fga": 7
  },
  "Karl-Anthony Towns": {
   "gp": 21,
   "tpm": 41,
   "xtpm": 37.72,
   "fgm": 166,
   "xfgm": 155.28,
   "fga": 306
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.37,
   "fgm": 42,
   "xfgm": 39.99,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 21.96,
   "fgm": 49,
   "xfgm": 51.31,
   "fga": 111
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.93,
   "fgm": 12,
   "xfgm": 17.17,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 22,
   "tpm": 29,
   "xtpm": 31.41,
   "fgm": 61,
   "xfgm": 76.61,
   "fga": 178
  },
  "Keegan Murray": {
   "gp": 15,
   "tpm": 18,
   "xtpm": 22.75,
   "fgm": 67,
   "xfgm": 69.08,
   "fga": 161
  },
  "Kel'el Ware": {
   "gp": 24,
   "tpm": 19,
   "xtpm": 22.96,
   "fgm": 99,
   "xfgm": 106.86,
   "fga": 202
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.76,
   "fgm": 75,
   "xfgm": 86.08,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 32.06,
   "fgm": 97,
   "xfgm": 90.78,
   "fga": 193
  },
  "Kenrich Williams": {
   "gp": 23,
   "tpm": 38,
   "xtpm": 30.74,
   "fgm": 73,
   "xfgm": 71.21,
   "fga": 158
  },
  "Kentavious Caldwell-Pope": {
   "gp": 24,
   "tpm": 34,
   "xtpm": 27.72,
   "fgm": 52,
   "xfgm": 46.32,
   "fga": 116
  },
  "Keon Ellis": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 22.63,
   "fgm": 34,
   "xfgm": 37.01,
   "fga": 91
  },
  "Keshad Johnson": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Kevin Durant": {
   "gp": 23,
   "tpm": 37,
   "xtpm": 31.18,
   "fgm": 155,
   "xfgm": 128.72,
   "fga": 296
  },
  "Kevin Huerter": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 32.93,
   "fgm": 79,
   "xfgm": 79.77,
   "fga": 184
  },
  "Kevin Porter Jr.": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 3.53,
   "fga": 9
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
   "gp": 23,
   "tpm": 54,
   "xtpm": 54.0,
   "fgm": 153,
   "xfgm": 144.64,
   "fga": 345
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
   "gp": 22,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 68,
   "xfgm": 62.91,
   "fga": 107
  },
  "Khris Middleton": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 9.28,
   "fgm": 19,
   "xfgm": 17.88,
   "fga": 45
  },
  "Kingston Flemings": {
   "gp": 19,
   "tpm": 11,
   "xtpm": 12.03,
   "fgm": 51,
   "xfgm": 59.35,
   "fga": 121
  },
  "Klay Thompson": {
   "gp": 21,
   "tpm": 76,
   "xtpm": 67.74,
   "fgm": 102,
   "xfgm": 92.61,
   "fga": 244
  },
  "Koa Peat": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 12.06,
   "fga": 20
  },
  "Kobe Brown": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 4.26,
   "fgm": 12,
   "xfgm": 11.5,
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
   "gp": 21,
   "tpm": 24,
   "xtpm": 25.11,
   "fgm": 45,
   "xfgm": 50.07,
   "fga": 118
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
   "gp": 22,
   "tpm": 14,
   "xtpm": 15.97,
   "fgm": 57,
   "xfgm": 60.06,
   "fga": 121
  },
  "Kris Murray": {
   "gp": 21,
   "tpm": 9,
   "xtpm": 17.49,
   "fgm": 36,
   "xfgm": 39.42,
   "fga": 82
  },
  "Kyle Anderson": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.81,
   "fga": 20
  },
  "Kyle Filipowski": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 8.5,
   "fgm": 31,
   "xfgm": 33.29,
   "fga": 69
  },
  "Kyle Kuzma": {
   "gp": 22,
   "tpm": 40,
   "xtpm": 42.22,
   "fgm": 106,
   "xfgm": 109.99,
   "fga": 235
  },
  "Kyrie Irving": {
   "gp": 18,
   "tpm": 51,
   "xtpm": 53.48,
   "fgm": 130,
   "xfgm": 129.55,
   "fga": 304
  },
  "Kyshawn George": {
   "gp": 23,
   "tpm": 60,
   "xtpm": 51.7,
   "fgm": 154,
   "xfgm": 146.6,
   "fga": 323
  },
  "LJ Cryer": {
   "gp": 15,
   "tpm": 22,
   "xtpm": 20.5,
   "fgm": 31,
   "xfgm": 31.27,
   "fga": 81
  },
  "LaMelo Ball": {
   "gp": 19,
   "tpm": 63,
   "xtpm": 61.86,
   "fgm": 118,
   "xfgm": 120.91,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 7.06,
   "fgm": 21,
   "xfgm": 21.44,
   "fga": 51
  },
  "Landry Shamet": {
   "gp": 23,
   "tpm": 55,
   "xtpm": 42.12,
   "fgm": 87,
   "xfgm": 74.28,
   "fga": 175
  },
  "Larry Nance Jr.": {
   "gp": 22,
   "tpm": 18,
   "xtpm": 16.85,
   "fgm": 37,
   "xfgm": 32.8,
   "fga": 73
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.8,
   "fgm": 44,
   "xfgm": 46.37,
   "fga": 113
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
   "gp": 18,
   "tpm": 28,
   "xtpm": 25.81,
   "fgm": 123,
   "xfgm": 117.62,
   "fga": 239
  },
  "Leaky Black": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 17.1,
   "fgm": 27,
   "xfgm": 27.75,
   "fga": 68
  },
  "Leonard Miller": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 11.37,
   "fgm": 27,
   "xfgm": 32.14,
   "fga": 65
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.37,
   "fgm": 9,
   "xfgm": 13.99,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 36.4,
   "fgm": 72,
   "xfgm": 83.64,
   "fga": 182
  },
  "Luka Dončić": {
   "gp": 21,
   "tpm": 96,
   "xtpm": 96.33,
   "fgm": 241,
   "xfgm": 219.12,
   "fga": 531
  },
  "Luka Garza": {
   "gp": 23,
   "tpm": 18,
   "xtpm": 17.41,
   "fgm": 41,
   "xfgm": 42.42,
   "fga": 93
  },
  "Luke Kennard": {
   "gp": 21,
   "tpm": 33,
   "xtpm": 30.09,
   "fgm": 56,
   "xfgm": 45.16,
   "fga": 118
  },
  "Luke Kornet": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 38.35,
   "fga": 62
  },
  "Malachi Smith": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 5,
   "xfgm": 4.77,
   "fga": 10
  },
  "Malevy Leons": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 3,
   "xfgm": 6.91,
   "fga": 14
  },
  "Malik Dia": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 2.61,
   "fga": 6
  },
  "Malik Monk": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 23.31,
   "fgm": 49,
   "xfgm": 53.45,
   "fga": 128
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
   "xtpm": 12.11,
   "fgm": 23,
   "xfgm": 21.91,
   "fga": 55
  },
  "Marcus Smart": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 23.51,
   "fgm": 38,
   "xfgm": 41.55,
   "fga": 102
  },
  "Mario Hezonja": {
   "gp": 22,
   "tpm": 23,
   "xtpm": 25.99,
   "fgm": 73,
   "xfgm": 72.58,
   "fga": 153
  },
  "Marvin Bagley III": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 4.61,
   "fgm": 48,
   "xfgm": 49.67,
   "fga": 92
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
   "gp": 22,
   "tpm": 46,
   "xtpm": 44.74,
   "fgm": 114,
   "xfgm": 118.83,
   "fga": 252
  },
  "Matisse Thybulle": {
   "gp": 23,
   "tpm": 36,
   "xtpm": 33.44,
   "fgm": 58,
   "xfgm": 52.74,
   "fga": 129
  },
  "Max Christie": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 27.05,
   "fgm": 43,
   "xfgm": 42.77,
   "fga": 104
  },
  "Max Strus": {
   "gp": 16,
   "tpm": 31,
   "xtpm": 30.07,
   "fgm": 41,
   "xfgm": 49.56,
   "fga": 118
  },
  "Maxime Raynaud": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.73,
   "fga": 8
  },
  "Meleek Thomas": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 35.48,
   "fgm": 91,
   "xfgm": 84.95,
   "fga": 191
  },
  "Micah Peavy": {
   "gp": 17,
   "tpm": 9,
   "xtpm": 11.76,
   "fgm": 21,
   "xfgm": 31.84,
   "fga": 69
  },
  "Micah Potter": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 7.43,
   "fgm": 13,
   "xfgm": 14.89,
   "fga": 35
  },
  "Michael Porter Jr.": {
   "gp": 21,
   "tpm": 71,
   "xtpm": 62.23,
   "fgm": 141,
   "xfgm": 131.41,
   "fga": 302
  },
  "Mikal Bridges": {
   "gp": 23,
   "tpm": 29,
   "xtpm": 33.16,
   "fgm": 94,
   "xfgm": 94.45,
   "fga": 212
  },
  "Mike Conley": {
   "gp": 9,
   "tpm": 14,
   "xtpm": 6.04,
   "fgm": 17,
   "xfgm": 9.96,
   "fga": 25
  },
  "Mikel Brown Jr.": {
   "gp": 18,
   "tpm": 39,
   "xtpm": 37.42,
   "fgm": 76,
   "xfgm": 82.58,
   "fga": 194
  },
  "Miles Bridges": {
   "gp": 22,
   "tpm": 36,
   "xtpm": 38.65,
   "fgm": 118,
   "xfgm": 115.26,
   "fga": 248
  },
  "Miles McBride": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 32.66,
   "fgm": 46,
   "xfgm": 44.53,
   "fga": 114
  },
  "Mitchell Robinson": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 39,
   "xfgm": 37.28,
   "fga": 58
  },
  "Mo Bamba": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 4.61,
   "fgm": 55,
   "xfgm": 46.06,
   "fga": 80
  },
  "Mohamed Diawara": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 10.32,
   "fgm": 16,
   "xfgm": 17.34,
   "fga": 40
  },
  "Morez Johnson Jr.": {
   "gp": 21,
   "tpm": 5,
   "xtpm": 8.45,
   "fgm": 53,
   "xfgm": 62.06,
   "fga": 119
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.34,
   "fgm": 56,
   "xfgm": 49.06,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.73,
   "fga": 6
  },
  "Moussa Diabaté": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 72,
   "xfgm": 70.37,
   "fga": 114
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.76,
   "fgm": 54,
   "xfgm": 58.0,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 16,
   "tpm": 9,
   "xtpm": 10.35,
   "fgm": 20,
   "xfgm": 18.87,
   "fga": 43
  },
  "Naji Marshall": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 21.69,
   "fgm": 72,
   "xfgm": 77.12,
   "fga": 167
  },
  "Nate Ament": {
   "gp": 22,
   "tpm": 17,
   "xtpm": 20.64,
   "fgm": 47,
   "xfgm": 55.13,
   "fga": 117
  },
  "Nate Bittle": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Naz Reid": {
   "gp": 21,
   "tpm": 49,
   "xtpm": 50.29,
   "fgm": 136,
   "xfgm": 160.6,
   "fga": 355
  },
  "Neemias Queta": {
   "gp": 23,
   "tpm": 7,
   "xtpm": 3.61,
   "fgm": 95,
   "xfgm": 88.21,
   "fga": 153
  },
  "Nic Claxton": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 37,
   "xfgm": 37.07,
   "fga": 64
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
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 4,
   "xfgm": 2.33,
   "fga": 5
  },
  "Nickeil Alexander-Walker": {
   "gp": 23,
   "tpm": 72,
   "xtpm": 76.98,
   "fgm": 153,
   "xfgm": 167.63,
   "fga": 381
  },
  "Nikola Jokić": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 30.32,
   "fgm": 197,
   "xfgm": 170.83,
   "fga": 372
  },
  "Nikola Jović": {
   "gp": 13,
   "tpm": 7,
   "xtpm": 9.6,
   "fgm": 16,
   "xfgm": 20.53,
   "fga": 46
  },
  "Nikola Topić": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 4.35,
   "fga": 10
  },
  "Nikola Vučević": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 13.15,
   "fgm": 29,
   "xfgm": 30.1,
   "fga": 72
  },
  "Nique Clifford": {
   "gp": 20,
   "tpm": 5,
   "xtpm": 8.5,
   "fgm": 28,
   "xfgm": 32.44,
   "fga": 69
  },
  "Noa Essengue": {
   "gp": 21,
   "tpm": 15,
   "xtpm": 16.02,
   "fgm": 42,
   "xfgm": 46.44,
   "fga": 95
  },
  "Noah Clowney": {
   "gp": 22,
   "tpm": 28,
   "xtpm": 30.29,
   "fgm": 61,
   "xfgm": 61.18,
   "fga": 140
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.44,
   "fgm": 69,
   "xfgm": 61.3,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 10,
   "xfgm": 8.88,
   "fga": 16
  },
  "Norman Powell": {
   "gp": 13,
   "tpm": 30,
   "xtpm": 31.04,
   "fgm": 86,
   "xfgm": 86.79,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 18,
   "tpm": 34,
   "xtpm": 38.1,
   "fgm": 85,
   "xfgm": 99.75,
   "fga": 212
  },
  "Obi Toppin": {
   "gp": 20,
   "tpm": 28,
   "xtpm": 31.36,
   "fgm": 83,
   "xfgm": 80.05,
   "fga": 168
  },
  "Olivier-Maxence Prosper": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 11.15,
   "fgm": 34,
   "xfgm": 38.21,
   "fga": 76
  },
  "Onyeka Okongwu": {
   "gp": 23,
   "tpm": 40,
   "xtpm": 45.97,
   "fgm": 121,
   "xfgm": 115.07,
   "fga": 252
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
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 53,
   "xfgm": 51.08,
   "fga": 90
  },
  "Ousmane Dieng": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 13.43,
   "fgm": 31,
   "xfgm": 28.29,
   "fga": 66
  },
  "P.J. Washington": {
   "gp": 20,
   "tpm": 45,
   "xtpm": 45.64,
   "fgm": 96,
   "xfgm": 95.87,
   "fga": 222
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
   "gp": 10,
   "tpm": 6,
   "xtpm": 6.06,
   "fgm": 17,
   "xfgm": 18.24,
   "fga": 38
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.13,
   "fgm": 16,
   "xfgm": 10.77,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 22,
   "tpm": 40,
   "xtpm": 38.23,
   "fgm": 188,
   "xfgm": 175.11,
   "fga": 367
  },
  "Pat Spencer": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 2.86,
   "fga": 6
  },
  "Patrick Williams": {
   "gp": 15,
   "tpm": 17,
   "xtpm": 15.62,
   "fgm": 36,
   "xfgm": 39.21,
   "fga": 84
  },
  "Paul George": {
   "gp": 20,
   "tpm": 59,
   "xtpm": 54.5,
   "fgm": 133,
   "xfgm": 130.04,
   "fga": 307
  },
  "Paul Reed": {
   "gp": 21,
   "tpm": 8,
   "xtpm": 5.32,
   "fgm": 97,
   "xfgm": 92.51,
   "fga": 172
  },
  "Payton Pritchard": {
   "gp": 24,
   "tpm": 55,
   "xtpm": 55.06,
   "fgm": 118,
   "xfgm": 114.52,
   "fga": 281
  },
  "Pelle Larsson": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 21.18,
   "fgm": 66,
   "xfgm": 64.58,
   "fga": 136
  },
  "Pete Nance": {
   "gp": 7,
   "tpm": 6,
   "xtpm": 6.37,
   "fgm": 14,
   "xfgm": 12.48,
   "fga": 29
  },
  "Peyton Watson": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 29.58,
   "fgm": 84,
   "xfgm": 93.81,
   "fga": 197
  },
  "Precious Achiuwa": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 6.39,
   "fgm": 74,
   "xfgm": 71.45,
   "fga": 143
  },
  "Quentin Grimes": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 32.94,
   "fgm": 79,
   "xfgm": 78.55,
   "fga": 171
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.09,
   "fgm": 70,
   "xfgm": 68.64,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 11.37,
   "fgm": 22,
   "xfgm": 24.03,
   "fga": 55
  },
  "RJ Barrett": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 26.17,
   "fgm": 113,
   "xfgm": 117.75,
   "fga": 239
  },
  "Rasheer Fleming": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 2.85,
   "fgm": 3,
   "xfgm": 5.7,
   "fga": 13
  },
  "RayJ Dennis": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.83,
   "fgm": 7,
   "xfgm": 8.94,
   "fga": 20
  },
  "Rayan Rupert": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.85,
   "fgm": 5,
   "xfgm": 5.7,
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
   "gp": 20,
   "tpm": 44,
   "xtpm": 41.04,
   "fgm": 68,
   "xfgm": 64.75,
   "fga": 162
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.89,
   "fgm": 5,
   "xfgm": 7.37,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 44,
   "xfgm": 42.45,
   "fga": 69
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
   "gp": 14,
   "tpm": 6,
   "xtpm": 8.22,
   "fgm": 14,
   "xfgm": 14.37,
   "fga": 34
  },
  "Ronald Holland II": {
   "gp": 19,
   "tpm": 13,
   "xtpm": 15.35,
   "fgm": 41,
   "xfgm": 53.02,
   "fga": 108
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.18,
   "fgm": 29,
   "xfgm": 30.79,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 70,
   "xfgm": 82.99,
   "fga": 135
  },
  "Rui Hachimura": {
   "gp": 19,
   "tpm": 43,
   "xtpm": 37.21,
   "fgm": 100,
   "xfgm": 99.69,
   "fga": 225
  },
  "Ryan Conwell": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 30.88,
   "fgm": 45,
   "xfgm": 48.37,
   "fga": 119
  },
  "Ryan Dunn": {
   "gp": 22,
   "tpm": 16,
   "xtpm": 12.92,
   "fgm": 35,
   "xfgm": 35.52,
   "fga": 75
  },
  "Ryan Kalkbrenner": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 32.9,
   "fga": 52
  },
  "Ryan Nembhard": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.52,
   "fgm": 16,
   "xfgm": 16.67,
   "fga": 36
  },
  "Ryan Rollins": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 40.76,
   "fgm": 94,
   "xfgm": 109.05,
   "fga": 242
  },
  "Saddiq Bey": {
   "gp": 24,
   "tpm": 50,
   "xtpm": 52.89,
   "fgm": 121,
   "xfgm": 131.65,
   "fga": 301
  },
  "Sam Hauser": {
   "gp": 24,
   "tpm": 52,
   "xtpm": 45.41,
   "fgm": 64,
   "xfgm": 56.94,
   "fga": 150
  },
  "Sam Merrill": {
   "gp": 17,
   "tpm": 30,
   "xtpm": 29.81,
   "fgm": 46,
   "xfgm": 45.79,
   "fga": 112
  },
  "Sandro Mamukelashvili": {
   "gp": 23,
   "tpm": 29,
   "xtpm": 30.18,
   "fgm": 72,
   "xfgm": 75.74,
   "fga": 167
  },
  "Santi Aldama": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 11.37,
   "fgm": 28,
   "xfgm": 26.7,
   "fga": 60
  },
  "Scoot Henderson": {
   "gp": 23,
   "tpm": 32,
   "xtpm": 40.76,
   "fgm": 89,
   "xfgm": 103.51,
   "fga": 233
  },
  "Scottie Barnes": {
   "gp": 16,
   "tpm": 18,
   "xtpm": 20.6,
   "fgm": 188,
   "xfgm": 171.91,
   "fga": 364
  },
  "Scotty Pippen Jr.": {
   "gp": 6,
   "tpm": 4,
   "xtpm": 4.24,
   "fgm": 15,
   "xfgm": 15.87,
   "fga": 35
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 9,
   "xfgm": 7.62,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 22,
   "tpm": 52,
   "xtpm": 50.06,
   "fgm": 250,
   "xfgm": 239.14,
   "fga": 529
  },
  "Sidy Cissoko": {
   "gp": 23,
   "tpm": 30,
   "xtpm": 34.23,
   "fgm": 58,
   "xfgm": 62.3,
   "fga": 141
  },
  "Simone Fontecchio": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.98,
   "fgm": 18,
   "xfgm": 17.85,
   "fga": 41
  },
  "Sion James": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 26.76,
   "fgm": 41,
   "xfgm": 50.89,
   "fga": 116
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.18,
   "fgm": 14,
   "xfgm": 13.98,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 11,
   "tpm": 52,
   "xtpm": 37.43,
   "fgm": 94,
   "xfgm": 74.26,
   "fga": 181
  },
  "Stephon Castle": {
   "gp": 24,
   "tpm": 60,
   "xtpm": 53.02,
   "fgm": 149,
   "xfgm": 152.49,
   "fga": 340
  },
  "Steven Adams": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 13.6,
   "fga": 23
  },
  "Svi Mykhailiuk": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 31.2,
   "fgm": 50,
   "xfgm": 50.68,
   "fga": 127
  },
  "T.J. McConnell": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 36,
   "xfgm": 33.5,
   "fga": 72
  },
  "Tacko Fall": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 6.14,
   "fga": 10
  },
  "Tari Eason": {
   "gp": 23,
   "tpm": 24,
   "xtpm": 26.54,
   "fgm": 90,
   "xfgm": 94.99,
   "fga": 192
  },
  "Tarris Reed Jr.": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 11.1,
   "fga": 20
  },
  "Taurean Prince": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 2,
   "xfgm": 2.52,
   "fga": 6
  },
  "Taylor Hendricks": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 18.86,
   "fgm": 61,
   "xfgm": 57.02,
   "fga": 117
  },
  "Terance Mann": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 4.3,
   "fgm": 6,
   "xfgm": 8.62,
   "fga": 20
  },
  "Terrence Shannon Jr": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 27.05,
   "fgm": 94,
   "xfgm": 93.6,
   "fga": 195
  },
  "Thomas Bryant": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 17.38,
   "fgm": 40,
   "xfgm": 39.9,
   "fga": 86
  },
  "Tidjane Salaün": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 17.08,
   "fgm": 30,
   "xfgm": 30.46,
   "fga": 70
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.92,
   "fgm": 16,
   "xfgm": 25.75,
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
  "Tolu Smith": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.87,
   "fga": 15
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
   "gp": 23,
   "tpm": 58,
   "xtpm": 55.48,
   "fgm": 100,
   "xfgm": 97.72,
   "fga": 228
  },
  "Trae Young": {
   "gp": 23,
   "tpm": 53,
   "xtpm": 51.91,
   "fgm": 109,
   "xfgm": 114.73,
   "fga": 279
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
   "xtpm": 1.07,
   "fgm": 0,
   "xfgm": 1.92,
   "fga": 5
  },
  "Tre Johnson": {
   "gp": 21,
   "tpm": 29,
   "xtpm": 36.1,
   "fgm": 63,
   "xfgm": 67.93,
   "fga": 171
  },
  "Tre Jones": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 11.67,
   "fgm": 90,
   "xfgm": 103.85,
   "fga": 191
  },
  "Tre Mann": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 4,
   "xfgm": 6.5,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 3.87,
   "fgm": 18,
   "xfgm": 20.29,
   "fga": 38
  },
  "Trevon Brazile": {
   "gp": 21,
   "tpm": 14,
   "xtpm": 12.8,
   "fgm": 47,
   "xfgm": 41.97,
   "fga": 83
  },
  "Trey Lyles": {
   "gp": 24,
   "tpm": 30,
   "xtpm": 28.93,
   "fgm": 58,
   "xfgm": 54.49,
   "fga": 125
  },
  "Trey Murphy III": {
   "gp": 15,
   "tpm": 35,
   "xtpm": 34.92,
   "fgm": 83,
   "xfgm": 82.06,
   "fga": 183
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
   "gp": 19,
   "tpm": 69,
   "xtpm": 54.67,
   "fgm": 101,
   "xfgm": 82.0,
   "fga": 205
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 46.91,
   "fgm": 152,
   "xfgm": 138.22,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.01,
   "fga": 2
  },
  "Tyler Herro": {
   "gp": 22,
   "tpm": 64,
   "xtpm": 56.15,
   "fgm": 166,
   "xfgm": 161.39,
   "fga": 361
  },
  "Tyler Kolek": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.67,
   "fgm": 25,
   "xfgm": 28.78,
   "fga": 64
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
   "gp": 6,
   "tpm": 18,
   "xtpm": 13.82,
   "fgm": 46,
   "xfgm": 35.72,
   "fga": 84
  },
  "Tyrese Maxey": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 54.41,
   "fgm": 187,
   "xfgm": 188.46,
   "fga": 403
  },
  "Tyrese Proctor": {
   "gp": 22,
   "tpm": 30,
   "xtpm": 26.2,
   "fgm": 67,
   "xfgm": 63.44,
   "fga": 145
  },
  "Tyus Jones": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 6.34,
   "fgm": 13,
   "xfgm": 16.99,
   "fga": 40
  },
  "VJ Edgecombe": {
   "gp": 23,
   "tpm": 39,
   "xtpm": 39.72,
   "fgm": 126,
   "xfgm": 130.59,
   "fga": 275
  },
  "Victor Wembanyama": {
   "gp": 23,
   "tpm": 51,
   "xtpm": 53.23,
   "fgm": 266,
   "xfgm": 245.23,
   "fga": 495
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.3,
   "fgm": 6,
   "xfgm": 7.9,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 22,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 120,
   "xfgm": 115.2,
   "fga": 184
  },
  "Walter Clayton Jr.": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 23.33,
   "fgm": 50,
   "xfgm": 50.02,
   "fga": 117
  },
  "Wendell Carter Jr.": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 19.28,
   "fgm": 93,
   "xfgm": 82.41,
   "fga": 166
  },
  "Will Richard": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.6,
   "fgm": 46,
   "xfgm": 46.56,
   "fga": 101
  },
  "Will Riley": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 9.28,
   "fgm": 25,
   "xfgm": 27.39,
   "fga": 57
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.52,
   "fgm": 10,
   "xfgm": 10.1,
   "fga": 22
  },
  "Yanic Konan Niederhäuser": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 7,
   "xfgm": 9.01,
   "fga": 16
  },
  "Yaxel Lendeborg": {
   "gp": 22,
   "tpm": 41,
   "xtpm": 40.29,
   "fgm": 143,
   "xfgm": 149.41,
   "fga": 319
  },
  "Yves Missi": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 24,
   "xfgm": 36.19,
   "fga": 60
  },
  "Zaccharie Risacher": {
   "gp": 22,
   "tpm": 20,
   "xtpm": 26.55,
   "fgm": 77,
   "xfgm": 82.76,
   "fga": 171
  },
  "Zach Collins": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 7.45,
   "fgm": 21,
   "xfgm": 26.25,
   "fga": 54
  },
  "Zach Edey": {
   "gp": 19,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 62,
   "xfgm": 61.55,
   "fga": 108
  },
  "Zach LaVine": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 37.82,
   "fgm": 112,
   "xfgm": 97.78,
   "fga": 226
  },
  "Zack Austin": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 0.7,
   "fga": 2
  },
  "Zeke Nnaji": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.51,
   "fga": 5
  },
  "Ziaire Williams": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 28.07,
   "fgm": 65,
   "xfgm": 53.66,
   "fga": 123
  },
  "Zion Williamson": {
   "gp": 21,
   "tpm": 10,
   "xtpm": 7.76,
   "fgm": 177,
   "xfgm": 170.56,
   "fga": 293
  },
  "Zuby Ejiofor": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 8.54,
   "fgm": 29,
   "xfgm": 32.63,
   "fga": 62
  },
  "Zyon Pullin": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 11,
   "xfgm": 9.68,
   "fga": 21
  }
 }
};
