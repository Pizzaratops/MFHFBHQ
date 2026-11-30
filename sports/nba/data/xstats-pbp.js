// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-11-30 · Saison 2026-27 · Stand 2026-11-29
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Mon, 30 Nov 2026 12:48:18 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-11-29",
  "players": 484,
  "games": 296,
  "shots": 52003,
  "assetUpdated": "Mon, 30 Nov 2026 12:48:18 GMT",
  "zoneRates": {
   "C3": 0.3702,
   "AB3": 0.3515,
   "RA": 0.6605,
   "PAINT": 0.4384,
   "MID": 0.4037
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 16,
   "tpm": 16,
   "xtpm": 21.22,
   "fgm": 97,
   "xfgm": 114.84,
   "fga": 235
  },
  "AJ Green": {
   "gp": 20,
   "tpm": 30,
   "xtpm": 26.55,
   "fgm": 34,
   "xfgm": 30.14,
   "fga": 83
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 3,
   "xfgm": 5.54,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 23.78,
   "fgm": 70,
   "xfgm": 80.17,
   "fga": 163
  },
  "Aaron Nesmith": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 31.29,
   "fgm": 60,
   "xfgm": 75.08,
   "fga": 168
  },
  "Aaron Wiggins": {
   "gp": 19,
   "tpm": 53,
   "xtpm": 45.59,
   "fgm": 101,
   "xfgm": 91.21,
   "fga": 219
  },
  "Ace Bailey": {
   "gp": 21,
   "tpm": 34,
   "xtpm": 42.59,
   "fgm": 113,
   "xfgm": 110.96,
   "fga": 251
  },
  "Aday Mara": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 65.61,
   "fga": 111
  },
  "Adem Bona": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 14,
   "xfgm": 20.09,
   "fga": 34
  },
  "Adou Thiero": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.74,
   "fgm": 4,
   "xfgm": 8.44,
   "fga": 14
  },
  "Ajay Mitchell": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 20.54,
   "fgm": 125,
   "xfgm": 125.09,
   "fga": 256
  },
  "Al Horford": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 18.37,
   "fgm": 26,
   "xfgm": 32.88,
   "fga": 81
  },
  "Alex Caruso": {
   "gp": 14,
   "tpm": 23,
   "xtpm": 18.0,
   "fgm": 36,
   "xfgm": 33.32,
   "fga": 79
  },
  "Alex Karaban": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.53,
   "fgm": 2,
   "xfgm": 4.19,
   "fga": 11
  },
  "Alex Morales": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.22,
   "fgm": 7,
   "xfgm": 8.69,
   "fga": 18
  },
  "Alex Sarr": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 24.03,
   "fgm": 79,
   "xfgm": 73.11,
   "fga": 154
  },
  "Alijah Martin": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 9.97,
   "fgm": 29,
   "xfgm": 23.62,
   "fga": 50
  },
  "Allen Graves": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 18.1,
   "fgm": 39,
   "xfgm": 39.35,
   "fga": 88
  },
  "Alperen Sengun": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 13.77,
   "fgm": 148,
   "xfgm": 142.9,
   "fga": 268
  },
  "Alpha Diallo": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 3,
   "xfgm": 3.72,
   "fga": 7
  },
  "Amen Thompson": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 6.44,
   "fgm": 124,
   "xfgm": 121.54,
   "fga": 217
  },
  "Andre Drummond": {
   "gp": 18,
   "tpm": 2,
   "xtpm": 1.41,
   "fgm": 29,
   "xfgm": 41.89,
   "fga": 69
  },
  "Andrew Nembhard": {
   "gp": 16,
   "tpm": 34,
   "xtpm": 30.33,
   "fgm": 84,
   "xfgm": 87.29,
   "fga": 202
  },
  "Andrew Wiggins": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 25.57,
   "fgm": 62,
   "xfgm": 61.35,
   "fga": 141
  },
  "Anfernee Simons": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 44.09,
   "fgm": 80,
   "xfgm": 72.82,
   "fga": 180
  },
  "Anthony Black": {
   "gp": 15,
   "tpm": 27,
   "xtpm": 24.46,
   "fgm": 75,
   "xfgm": 76.62,
   "fga": 171
  },
  "Anthony Davis": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 14.1,
   "fgm": 166,
   "xfgm": 156.13,
   "fga": 310
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.89,
   "fgm": 50,
   "xfgm": 46.43,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 3.65,
   "fga": 6
  },
  "Asa Newell": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 85,
   "xfgm": 88.71,
   "fga": 156
  },
  "Austin Reaves": {
   "gp": 14,
   "tpm": 35,
   "xtpm": 28.57,
   "fgm": 110,
   "xfgm": 94.52,
   "fga": 217
  },
  "Ayo Dosunmu": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 38.01,
   "fgm": 157,
   "xfgm": 145.76,
   "fga": 294
  },
  "Baba Miller": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 16,
   "xfgm": 14.26,
   "fga": 28
  },
  "Bam Adebayo": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 21.33,
   "fgm": 127,
   "xfgm": 116.06,
   "fga": 241
  },
  "Baylor Scheierman": {
   "gp": 20,
   "tpm": 25,
   "xtpm": 23.05,
   "fgm": 39,
   "xfgm": 39.74,
   "fga": 100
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
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 9.18,
   "fgm": 23,
   "xfgm": 30.48,
   "fga": 64
  },
  "Bennett Stirtz": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 28.27,
   "fgm": 56,
   "xfgm": 49.71,
   "fga": 119
  },
  "Bilal Coulibaly": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 20.37,
   "fgm": 52,
   "xfgm": 54.77,
   "fga": 114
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
   "gp": 19,
   "tpm": 24,
   "xtpm": 27.42,
   "fgm": 54,
   "xfgm": 59.12,
   "fga": 139
  },
  "Bogdan Bogdanović": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 18.5,
   "fgm": 33,
   "xfgm": 27.88,
   "fga": 73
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
   "gp": 21,
   "tpm": 41,
   "xtpm": 36.34,
   "fgm": 74,
   "xfgm": 69.08,
   "fga": 163
  },
  "Braden Smith": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 6.01,
   "fgm": 23,
   "xfgm": 24.58,
   "fga": 55
  },
  "Branden Carlson": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 5.01,
   "fgm": 11,
   "xfgm": 12.68,
   "fga": 27
  },
  "Brandin Podziemski": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 45.29,
   "fgm": 101,
   "xfgm": 91.44,
   "fga": 221
  },
  "Brandon Ingram": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 7.44,
   "fgm": 22,
   "xfgm": 27.62,
   "fga": 65
  },
  "Brandon Miller": {
   "gp": 16,
   "tpm": 46,
   "xtpm": 56.14,
   "fgm": 111,
   "xfgm": 130.26,
   "fga": 310
  },
  "Brandon Williams": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 10.23,
   "fgm": 44,
   "xfgm": 49.99,
   "fga": 108
  },
  "Brayden Burries": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 28.29,
   "fgm": 87,
   "xfgm": 87.26,
   "fga": 194
  },
  "Brice Sensabaugh": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 31.79,
   "fgm": 85,
   "xfgm": 73.2,
   "fga": 179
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
   "gp": 19,
   "tpm": 32,
   "xtpm": 27.16,
   "fgm": 104,
   "xfgm": 89.11,
   "fga": 194
  },
  "Brooks Barnhizer": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 7,
   "xfgm": 6.97,
   "fga": 12
  },
  "Bruce Thornton": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 3.53,
   "fgm": 9,
   "xfgm": 8.07,
   "fga": 20
  },
  "Bryce Hopkins": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 1.78,
   "fgm": 14,
   "xfgm": 12.7,
   "fga": 24
  },
  "Bryce McGowens": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 9.23,
   "fga": 19
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.71,
   "fgm": 25,
   "xfgm": 26.87,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 34.12,
   "fgm": 69,
   "xfgm": 59.28,
   "fga": 139
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 24.98,
   "fgm": 74,
   "xfgm": 75.15,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.45,
   "fgm": 128,
   "xfgm": 125.0,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 2.46,
   "fgm": 1,
   "xfgm": 2.9,
   "fga": 8
  },
  "Caleb Martin": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 14.56,
   "fgm": 37,
   "xfgm": 31.51,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.15,
   "fgm": 68,
   "xfgm": 75.14,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 4,
   "xfgm": 7.8,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 21,
   "tpm": 41,
   "xtpm": 28.9,
   "fgm": 87,
   "xfgm": 66.18,
   "fga": 162
  },
  "Cam Whitmore": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 3.78,
   "fga": 7
  },
  "Cameron Boozer": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 31.73,
   "fgm": 88,
   "xfgm": 97.64,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.57,
   "fgm": 8,
   "xfgm": 8.05,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 15,
   "tpm": 31,
   "xtpm": 30.49,
   "fgm": 69,
   "xfgm": 66.85,
   "fga": 153
  },
  "Caris LeVert": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 6,
   "xfgm": 7.34,
   "fga": 14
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
   "gp": 20,
   "tpm": 19,
   "xtpm": 20.72,
   "fgm": 26,
   "xfgm": 30.37,
   "fga": 74
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.55,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 20,
   "tpm": 45,
   "xtpm": 39.48,
   "fgm": 112,
   "xfgm": 106.6,
   "fga": 240
  },
  "Chaney Johnson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.27,
   "fgm": 21,
   "xfgm": 27.19,
   "fga": 58
  },
  "Charles Bassey": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 71,
   "xfgm": 59.93,
   "fga": 106
  },
  "Chaz Lanier": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 6.4,
   "fgm": 11,
   "xfgm": 8.57,
   "fga": 22
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.13,
   "fgm": 11,
   "xfgm": 14.63,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.92,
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
   "gp": 6,
   "tpm": 8,
   "xtpm": 8.14,
   "fgm": 10,
   "xfgm": 10.34,
   "fga": 27
  },
  "Christian Anderson": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 22.96,
   "fgm": 42,
   "xfgm": 39.54,
   "fga": 98
  },
  "Christian Braun": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 30.6,
   "fgm": 96,
   "xfgm": 91.15,
   "fga": 188
  },
  "Clint Capela": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.46,
   "fga": 15
  },
  "Coby White": {
   "gp": 11,
   "tpm": 18,
   "xtpm": 24.31,
   "fgm": 57,
   "xfgm": 65.94,
   "fga": 145
  },
  "Cody Williams": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 0,
   "xfgm": 2.38,
   "fga": 5
  },
  "Colin Castleton": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.52,
   "fga": 6
  },
  "Collin Gillespie": {
   "gp": 19,
   "tpm": 41,
   "xtpm": 41.61,
   "fgm": 69,
   "xfgm": 66.01,
   "fga": 167
  },
  "Collin Murray-Boyles": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 10.62,
   "fgm": 62,
   "xfgm": 69.01,
   "fga": 131
  },
  "Collin Sexton": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 23.07,
   "fgm": 71,
   "xfgm": 77.22,
   "fga": 164
  },
  "Cooper Flagg": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 31.03,
   "fgm": 152,
   "xfgm": 148.76,
   "fga": 318
  },
  "Corey Kispert": {
   "gp": 12,
   "tpm": 22,
   "xtpm": 17.26,
   "fgm": 40,
   "xfgm": 32.22,
   "fga": 74
  },
  "Craig Porter Jr.": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.53,
   "fga": 23
  },
  "DaRon Holmes II": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 1,
   "xfgm": 1.41,
   "fga": 4
  },
  "Daeqwon Plowden": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 7.07,
   "fgm": 13,
   "xfgm": 11.24,
   "fga": 28
  },
  "Dailyn Swain": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 5,
   "xfgm": 6.5,
   "fga": 14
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
   "xtpm": 57.76,
   "fgm": 106,
   "xfgm": 114.01,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 0.72,
   "fgm": 69,
   "xfgm": 58.02,
   "fga": 100
  },
  "Daniss Jenkins": {
   "gp": 19,
   "tpm": 39,
   "xtpm": 35.12,
   "fgm": 94,
   "xfgm": 93.57,
   "fga": 218
  },
  "Danny Wolf": {
   "gp": 14,
   "tpm": 27,
   "xtpm": 19.89,
   "fgm": 40,
   "xfgm": 42.32,
   "fga": 94
  },
  "Darius Acuff Jr.": {
   "gp": 19,
   "tpm": 55,
   "xtpm": 61.22,
   "fgm": 172,
   "xfgm": 181.63,
   "fga": 426
  },
  "Darius Garland": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 45.74,
   "fgm": 133,
   "xfgm": 122.23,
   "fga": 287
  },
  "Darryn Peterson": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 43.02,
   "fgm": 120,
   "xfgm": 126.44,
   "fga": 296
  },
  "David Jones Garcia": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 2,
   "xfgm": 4.53,
   "fga": 10
  },
  "Davion Mitchell": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 35.71,
   "fgm": 116,
   "xfgm": 106.22,
   "fga": 226
  },
  "Day'Ron Sharpe": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 7.16,
   "fgm": 69,
   "xfgm": 71.86,
   "fga": 123
  },
  "De'Aaron Fox": {
   "gp": 18,
   "tpm": 13,
   "xtpm": 18.82,
   "fgm": 70,
   "xfgm": 69.9,
   "fga": 150
  },
  "De'Andre Hunter": {
   "gp": 17,
   "tpm": 35,
   "xtpm": 31.49,
   "fgm": 85,
   "xfgm": 81.86,
   "fga": 192
  },
  "De'Anthony Melton": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 40.37,
   "fgm": 61,
   "xfgm": 66.26,
   "fga": 165
  },
  "DeAndre Jordan": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 6.6,
   "fga": 10
  },
  "DeMar DeRozan": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 6.83,
   "fgm": 54,
   "xfgm": 60.12,
   "fga": 137
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.15,
   "fgm": 24,
   "xfgm": 25.78,
   "fga": 59
  },
  "Deandre Ayton": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 33,
   "xfgm": 30.54,
   "fga": 51
  },
  "Dejounte Murray": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 9.62,
   "fgm": 44,
   "xfgm": 50.49,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 18,
   "tpm": 39,
   "xtpm": 34.9,
   "fgm": 145,
   "xfgm": 141.69,
   "fga": 286
  },
  "Dennis Schröder": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 12.38,
   "fgm": 32,
   "xfgm": 41.74,
   "fga": 88
  },
  "Derik Queen": {
   "gp": 21,
   "tpm": 12,
   "xtpm": 10.62,
   "fgm": 92,
   "xfgm": 98.25,
   "fga": 185
  },
  "Derrick Jones Jr.": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 23.41,
   "fgm": 67,
   "xfgm": 63.33,
   "fga": 133
  },
  "Derrick White": {
   "gp": 19,
   "tpm": 34,
   "xtpm": 39.19,
   "fgm": 88,
   "xfgm": 90.39,
   "fga": 215
  },
  "Desmond Bane": {
   "gp": 18,
   "tpm": 72,
   "xtpm": 60.47,
   "fgm": 112,
   "xfgm": 103.01,
   "fga": 257
  },
  "Devin Booker": {
   "gp": 19,
   "tpm": 39,
   "xtpm": 39.41,
   "fgm": 160,
   "xfgm": 146.22,
   "fga": 343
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
   "gp": 19,
   "tpm": 31,
   "xtpm": 32.56,
   "fgm": 73,
   "xfgm": 80.63,
   "fga": 188
  },
  "Dillon Brooks": {
   "gp": 19,
   "tpm": 36,
   "xtpm": 31.05,
   "fgm": 107,
   "xfgm": 105.15,
   "fga": 239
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
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.94,
   "fgm": 104,
   "xfgm": 90.46,
   "fga": 167
  },
  "Dominick Barlow": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 18,
   "xfgm": 16.09,
   "fga": 27
  },
  "Donovan Clingan": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 17.24,
   "fgm": 90,
   "xfgm": 85.64,
   "fga": 160
  },
  "Donovan Mitchell": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 47.9,
   "fgm": 170,
   "xfgm": 160.06,
   "fga": 346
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
   "gp": 17,
   "tpm": 11,
   "xtpm": 11.68,
   "fgm": 25,
   "xfgm": 30.04,
   "fga": 66
  },
  "Dru Smith": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 4,
   "xfgm": 5.03,
   "fga": 12
  },
  "Duncan Robinson": {
   "gp": 12,
   "tpm": 47,
   "xtpm": 38.5,
   "fgm": 63,
   "xfgm": 54.84,
   "fga": 140
  },
  "Duop Reath": {
   "gp": 6,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 7,
   "xfgm": 5.47,
   "fga": 12
  },
  "Dylan Cardwell": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 17,
   "xfgm": 18.16,
   "fga": 32
  },
  "Dylan Harper": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 20.8,
   "fgm": 122,
   "xfgm": 118.46,
   "fga": 238
  },
  "Dyson Daniels": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 10.99,
   "fgm": 79,
   "xfgm": 85.03,
   "fga": 164
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 4,
   "xfgm": 6.33,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 13,
   "tpm": 25,
   "xtpm": 28.92,
   "fgm": 45,
   "xfgm": 54.73,
   "fga": 126
  },
  "Elijah Harkless": {
   "gp": 7,
   "tpm": 4,
   "xtpm": 3.2,
   "fgm": 7,
   "xfgm": 11.48,
   "fga": 24
  },
  "Emanuel Sharp": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 23.63,
   "fgm": 33,
   "xfgm": 35.96,
   "fga": 94
  },
  "Evan Mobley": {
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.93,
   "fgm": 76,
   "xfgm": 68.95,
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
   "gp": 19,
   "tpm": 22,
   "xtpm": 31.84,
   "fgm": 175,
   "xfgm": 176.98,
   "fga": 372
  },
  "Fred VanVleet": {
   "gp": 17,
   "tpm": 48,
   "xtpm": 42.98,
   "fgm": 83,
   "xfgm": 74.12,
   "fga": 190
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.01,
   "fgm": 27,
   "xfgm": 33.4,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 1.76,
   "fgm": 1,
   "xfgm": 2.63,
   "fga": 7
  },
  "Gary Payton II": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 10.66,
   "fgm": 38,
   "xfgm": 37.26,
   "fga": 76
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.25,
   "fgm": 15,
   "xfgm": 18.65,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 29.12,
   "fgm": 52,
   "xfgm": 53.87,
   "fga": 131
  },
  "Giannis Antetokounmpo": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 13.36,
   "fgm": 196,
   "xfgm": 179.3,
   "fga": 329
  },
  "Goga Bitadze": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 31,
   "xfgm": 29.49,
   "fga": 47
  },
  "Gradey Dick": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 8.88,
   "fgm": 42,
   "xfgm": 42.39,
   "fga": 82
  },
  "Graham Ike": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 20,
   "xfgm": 22.76,
   "fga": 44
  },
  "Grant Nelson": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 4,
   "xfgm": 3.84,
   "fga": 7
  },
  "Grant Williams": {
   "gp": 5,
   "tpm": 9,
   "xtpm": 9.64,
   "fgm": 14,
   "xfgm": 14.59,
   "fga": 36
  },
  "Grayson Allen": {
   "gp": 14,
   "tpm": 46,
   "xtpm": 35.23,
   "fgm": 61,
   "xfgm": 51.7,
   "fga": 132
  },
  "Gui Santos": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 12.77,
   "fgm": 43,
   "xfgm": 45.3,
   "fga": 94
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.4,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 17.74,
   "fgm": 32,
   "xfgm": 34.46,
   "fga": 79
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
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.09,
   "fgm": 51,
   "xfgm": 69.02,
   "fga": 148
  },
  "Hugo González": {
   "gp": 20,
   "tpm": 11,
   "xtpm": 15.75,
   "fgm": 29,
   "xfgm": 32.25,
   "fga": 71
  },
  "Immanuel Quickley": {
   "gp": 17,
   "tpm": 46,
   "xtpm": 46.29,
   "fgm": 104,
   "xfgm": 99.86,
   "fga": 245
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
   "gp": 19,
   "tpm": 19,
   "xtpm": 22.15,
   "fgm": 45,
   "xfgm": 51.64,
   "fga": 108
  },
  "Isaiah Collier": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 5.99,
   "fgm": 35,
   "xfgm": 37.22,
   "fga": 79
  },
  "Isaiah Crawford": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.92,
   "fgm": 11,
   "xfgm": 8.76,
   "fga": 19
  },
  "Isaiah Evans": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 2.87,
   "fgm": 2,
   "xfgm": 4.85,
   "fga": 11
  },
  "Isaiah Hartenstein": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 69,
   "xfgm": 73.11,
   "fga": 133
  },
  "Isaiah Jackson": {
   "gp": 18,
   "tpm": 3,
   "xtpm": 2.46,
   "fgm": 59,
   "xfgm": 56.14,
   "fga": 97
  },
  "Isaiah Joe": {
   "gp": 9,
   "tpm": 24,
   "xtpm": 22.26,
   "fgm": 41,
   "xfgm": 34.86,
   "fga": 89
  },
  "Isaiah Stewart": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 13.47,
   "fgm": 65,
   "xfgm": 55.4,
   "fga": 111
  },
  "Ivica Zubac": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 67,
   "xfgm": 75.89,
   "fga": 126
  },
  "Ja Morant": {
   "gp": 5,
   "tpm": 8,
   "xtpm": 7.07,
   "fgm": 35,
   "xfgm": 30.76,
   "fga": 65
  },
  "Ja'Kobe Walter": {
   "gp": 19,
   "tpm": 45,
   "xtpm": 47.31,
   "fgm": 73,
   "xfgm": 77.31,
   "fga": 189
  },
  "Ja'Kobi Gillespie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.46,
   "fgm": 3,
   "xfgm": 3.78,
   "fga": 9
  },
  "Jabari Smith Jr.": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 41.33,
   "fgm": 110,
   "xfgm": 101.07,
   "fga": 229
  },
  "Jabari Walker": {
   "gp": 17,
   "tpm": 10,
   "xtpm": 11.36,
   "fgm": 44,
   "xfgm": 43.5,
   "fga": 82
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
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 3.51,
   "fga": 7
  },
  "Jaden Hardy": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 3.87,
   "fgm": 2,
   "xfgm": 4.71,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 21,
   "tpm": 34,
   "xtpm": 32.6,
   "fgm": 154,
   "xfgm": 135.49,
   "fga": 283
  },
  "Jae'Sean Tate": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 4,
   "xfgm": 6.19,
   "fga": 11
  },
  "Jahmai Mashack": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 2,
   "xfgm": 5.04,
   "fga": 11
  },
  "Jaime Jaquez Jr.": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 30.99,
   "fgm": 106,
   "xfgm": 108.52,
   "fga": 227
  },
  "Jake LaRavia": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 15.65,
   "fgm": 45,
   "xfgm": 47.48,
   "fga": 97
  },
  "Jakob Poeltl": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 64,
   "xfgm": 61.92,
   "fga": 110
  },
  "Jalen Brunson": {
   "gp": 20,
   "tpm": 56,
   "xtpm": 52.16,
   "fgm": 177,
   "xfgm": 181.14,
   "fga": 413
  },
  "Jalen Duren": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.23,
   "fga": 17
  },
  "Jalen Green": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 27.92,
   "fgm": 92,
   "xfgm": 102.98,
   "fga": 219
  },
  "Jalen Johnson": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 23.24,
   "fgm": 116,
   "xfgm": 127.67,
   "fga": 254
  },
  "Jalen Pickett": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.05,
   "fgm": 4,
   "xfgm": 3.4,
   "fga": 8
  },
  "Jalen Slawson": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 7.77,
   "fgm": 28,
   "xfgm": 28.31,
   "fga": 56
  },
  "Jalen Smith": {
   "gp": 16,
   "tpm": 33,
   "xtpm": 29.81,
   "fgm": 83,
   "xfgm": 74.78,
   "fga": 157
  },
  "Jalen Suggs": {
   "gp": 11,
   "tpm": 16,
   "xtpm": 18.08,
   "fgm": 36,
   "xfgm": 44.41,
   "fga": 103
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.16,
   "fgm": 15,
   "xfgm": 19.13,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 14.23,
   "fgm": 25,
   "xfgm": 25.38,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 18,
   "tpm": 55,
   "xtpm": 44.13,
   "fgm": 154,
   "xfgm": 136.48,
   "fga": 309
  },
  "Jamal Shead": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 21.91,
   "fgm": 50,
   "xfgm": 58.59,
   "fga": 131
  },
  "Jamaree Bouyea": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 7,
   "xfgm": 3.98,
   "fga": 8
  },
  "James Harden": {
   "gp": 19,
   "tpm": 52,
   "xtpm": 48.29,
   "fgm": 102,
   "xfgm": 110.68,
   "fga": 253
  },
  "James Wiseman": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 14.92,
   "fga": 25
  },
  "Jamison Battle": {
   "gp": 19,
   "tpm": 37,
   "xtpm": 31.55,
   "fgm": 60,
   "xfgm": 51.23,
   "fga": 124
  },
  "Jarace Walker": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.15,
   "fgm": 36,
   "xfgm": 47.71,
   "fga": 106
  },
  "Jared McCain": {
   "gp": 20,
   "tpm": 43,
   "xtpm": 49.94,
   "fgm": 100,
   "xfgm": 109.51,
   "fga": 252
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.96,
   "fgm": 22,
   "xfgm": 20.11,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.18,
   "fgm": 16,
   "xfgm": 20.76,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 11.23,
   "fga": 17
  },
  "Jarrett Allen": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 88,
   "xfgm": 82.14,
   "fga": 137
  },
  "Jase Richardson": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 12.82,
   "fgm": 26,
   "xfgm": 35.59,
   "fga": 81
  },
  "Javon Small": {
   "gp": 13,
   "tpm": 17,
   "xtpm": 15.87,
   "fgm": 40,
   "xfgm": 45.24,
   "fga": 101
  },
  "Javonte Green": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 26.2,
   "fgm": 44,
   "xfgm": 44.42,
   "fga": 104
  },
  "Jaxson Hayes": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 58,
   "xfgm": 51.54,
   "fga": 92
  },
  "Jay Huff": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 16.69,
   "fgm": 44,
   "xfgm": 38.69,
   "fga": 83
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.22,
   "fgm": 127,
   "xfgm": 122.88,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.01,
   "fgm": 18,
   "xfgm": 18.42,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 21,
   "tpm": 43,
   "xtpm": 35.3,
   "fgm": 84,
   "xfgm": 70.74,
   "fga": 166
  },
  "Jaylin Sellers": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 6.74,
   "fgm": 12,
   "xfgm": 11.72,
   "fga": 28
  },
  "Jaylin Williams": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 10.71,
   "fgm": 8,
   "xfgm": 14.86,
   "fga": 37
  },
  "Jaylon Tyson": {
   "gp": 11,
   "tpm": 15,
   "xtpm": 18.48,
   "fgm": 32,
   "xfgm": 37.04,
   "fga": 84
  },
  "Jayson Kent": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 9.27,
   "fgm": 14,
   "xfgm": 16.9,
   "fga": 39
  },
  "Jayson Tatum": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 52.88,
   "fgm": 155,
   "xfgm": 163.22,
   "fga": 361
  },
  "Jerami Grant": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 20.43,
   "fgm": 55,
   "xfgm": 53.41,
   "fga": 117
  },
  "Jeremiah Fears": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 31.38,
   "fgm": 124,
   "xfgm": 146.31,
   "fga": 297
  },
  "Jericho Sims": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 5,
   "xfgm": 6.75,
   "fga": 12
  },
  "Jett Howard": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 5,
   "xfgm": 4.69,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 20.91,
   "fgm": 29,
   "xfgm": 26.47,
   "fga": 71
  },
  "Joan Beringer": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 36.31,
   "fga": 58
  },
  "Jock Landale": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 7.83,
   "fgm": 22,
   "xfgm": 23.41,
   "fga": 48
  },
  "Joel Embiid": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 15.84,
   "fgm": 93,
   "xfgm": 111.77,
   "fga": 234
  },
  "John Collins": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 21.72,
   "fgm": 76,
   "xfgm": 77.33,
   "fga": 158
  },
  "John Tonje": {
   "gp": 5,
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
   "gp": 20,
   "tpm": 30,
   "xtpm": 29.18,
   "fgm": 96,
   "xfgm": 105.53,
   "fga": 213
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.17,
   "fgm": 6,
   "xfgm": 8.54,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 4.98,
   "fgm": 27,
   "xfgm": 27.36,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 26.57,
   "fgm": 47,
   "xfgm": 45.33,
   "fga": 110
  },
  "Jordan Hawkins": {
   "gp": 11,
   "tpm": 12,
   "xtpm": 14.17,
   "fgm": 25,
   "xfgm": 23.44,
   "fga": 59
  },
  "Jordan McLaughlin": {
   "gp": 14,
   "tpm": 3,
   "xtpm": 5.35,
   "fgm": 15,
   "xfgm": 18.76,
   "fga": 39
  },
  "Jordan Poole": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 25.01,
   "fgm": 51,
   "xfgm": 53.58,
   "fga": 121
  },
  "Jordan Walsh": {
   "gp": 18,
   "tpm": 12,
   "xtpm": 16.08,
   "fgm": 28,
   "xfgm": 32.73,
   "fga": 72
  },
  "Jose Alvarado": {
   "gp": 13,
   "tpm": 14,
   "xtpm": 11.34,
   "fgm": 23,
   "xfgm": 21.23,
   "fga": 51
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.2,
   "fgm": 13,
   "xfgm": 17.7,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 23.61,
   "fgm": 74,
   "xfgm": 84.11,
   "fga": 175
  },
  "Josh Green": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 16.06,
   "fgm": 31,
   "xfgm": 31.74,
   "fga": 75
  },
  "Josh Hart": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 25.5,
   "fgm": 44,
   "xfgm": 56.96,
   "fga": 128
  },
  "Josh Minott": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 8.84,
   "fgm": 12,
   "xfgm": 13.25,
   "fga": 32
  },
  "Josh Okogie": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 15.03,
   "fgm": 24,
   "xfgm": 31.9,
   "fga": 75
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
   "gp": 20,
   "tpm": 49,
   "xtpm": 41.8,
   "fgm": 96,
   "xfgm": 92.87,
   "fga": 210
  },
  "Julian Champagnie": {
   "gp": 21,
   "tpm": 57,
   "xtpm": 50.29,
   "fgm": 79,
   "xfgm": 69.16,
   "fga": 175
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
   "gp": 2,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 4,
   "xfgm": 5.3,
   "fga": 13
  },
  "Julius Randle": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 31.79,
   "fgm": 144,
   "xfgm": 141.48,
   "fga": 292
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 12,
   "xfgm": 10.84,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.57,
   "fgm": 7,
   "xfgm": 6.39,
   "fga": 15
  },
  "Jusuf Nurkić": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 6,
   "xfgm": 5.71,
   "fga": 13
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
   "gp": 19,
   "tpm": 38,
   "xtpm": 34.49,
   "fgm": 147,
   "xfgm": 139.88,
   "fga": 276
  },
  "Karlo Matković": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 19.0,
   "fgm": 42,
   "xfgm": 39.25,
   "fga": 85
  },
  "Kasparas Jakučionis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 21.2,
   "fgm": 48,
   "xfgm": 49.77,
   "fga": 107
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.92,
   "fgm": 12,
   "xfgm": 17.17,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 28.55,
   "fgm": 49,
   "xfgm": 63.79,
   "fga": 151
  },
  "Keegan Murray": {
   "gp": 12,
   "tpm": 12,
   "xtpm": 17.41,
   "fgm": 53,
   "xfgm": 54.71,
   "fga": 127
  },
  "Kel'el Ware": {
   "gp": 21,
   "tpm": 17,
   "xtpm": 19.76,
   "fgm": 81,
   "xfgm": 90.29,
   "fga": 170
  },
  "Keldon Johnson": {
   "gp": 21,
   "tpm": 9,
   "xtpm": 14.97,
   "fgm": 64,
   "xfgm": 74.12,
   "fga": 144
  },
  "Kelly Oubre Jr.": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 25.98,
   "fgm": 81,
   "xfgm": 79.34,
   "fga": 166
  },
  "Kenrich Williams": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 25.07,
   "fgm": 63,
   "xfgm": 60.16,
   "fga": 132
  },
  "Kentavious Caldwell-Pope": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 23.39,
   "fgm": 46,
   "xfgm": 37.01,
   "fga": 94
  },
  "Keon Ellis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 16.95,
   "fgm": 28,
   "xfgm": 29.4,
   "fga": 71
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
   "gp": 20,
   "tpm": 32,
   "xtpm": 27.98,
   "fgm": 137,
   "xfgm": 117.34,
   "fga": 269
  },
  "Kevin Huerter": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 30.75,
   "fgm": 72,
   "xfgm": 72.03,
   "fga": 166
  },
  "Kevon Looney": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.24,
   "fga": 9
  },
  "Keyonte George": {
   "gp": 20,
   "tpm": 50,
   "xtpm": 48.99,
   "fgm": 138,
   "xfgm": 129.36,
   "fga": 309
  },
  "Khaman Maluach": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 58,
   "xfgm": 53.5,
   "fga": 91
  },
  "Khris Middleton": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 7.14,
   "fgm": 16,
   "xfgm": 14.91,
   "fga": 37
  },
  "Kingston Flemings": {
   "gp": 15,
   "tpm": 10,
   "xtpm": 9.55,
   "fgm": 43,
   "xfgm": 45.58,
   "fga": 94
  },
  "Klay Thompson": {
   "gp": 18,
   "tpm": 66,
   "xtpm": 56.67,
   "fgm": 85,
   "xfgm": 75.7,
   "fga": 202
  },
  "Koa Peat": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 12,
   "xfgm": 10.78,
   "fga": 18
  },
  "Kobe Brown": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 4.26,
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
   "gp": 19,
   "tpm": 23,
   "xtpm": 23.31,
   "fgm": 42,
   "xfgm": 46.33,
   "fga": 109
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
   "gp": 19,
   "tpm": 13,
   "xtpm": 14.88,
   "fgm": 52,
   "xfgm": 54.68,
   "fga": 110
  },
  "Kris Murray": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 12.77,
   "fgm": 26,
   "xfgm": 28.18,
   "fga": 59
  },
  "Kyle Anderson": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 8.27,
   "fga": 17
  },
  "Kyle Filipowski": {
   "gp": 14,
   "tpm": 3,
   "xtpm": 5.66,
   "fgm": 24,
   "xfgm": 25.88,
   "fga": 53
  },
  "Kyle Kuzma": {
   "gp": 19,
   "tpm": 35,
   "xtpm": 36.89,
   "fgm": 88,
   "xfgm": 92.99,
   "fga": 200
  },
  "Kyrie Irving": {
   "gp": 15,
   "tpm": 48,
   "xtpm": 46.33,
   "fgm": 116,
   "xfgm": 110.24,
   "fga": 261
  },
  "Kyshawn George": {
   "gp": 20,
   "tpm": 50,
   "xtpm": 44.5,
   "fgm": 130,
   "xfgm": 125.75,
   "fga": 278
  },
  "LJ Cryer": {
   "gp": 15,
   "tpm": 22,
   "xtpm": 20.46,
   "fgm": 31,
   "xfgm": 31.23,
   "fga": 81
  },
  "LaMelo Ball": {
   "gp": 19,
   "tpm": 63,
   "xtpm": 61.76,
   "fgm": 118,
   "xfgm": 120.86,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 6.7,
   "fgm": 18,
   "xfgm": 18.25,
   "fga": 44
  },
  "Landry Shamet": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 37.13,
   "fgm": 77,
   "xfgm": 66.33,
   "fga": 155
  },
  "Larry Nance Jr.": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 14.32,
   "fgm": 28,
   "xfgm": 25.91,
   "fga": 59
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.76,
   "fgm": 44,
   "xfgm": 46.34,
   "fga": 113
  },
  "Lawson Lovering": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 1,
   "xfgm": 0.44,
   "fga": 1
  },
  "LeBron James": {
   "gp": 16,
   "tpm": 21,
   "xtpm": 22.2,
   "fgm": 104,
   "xfgm": 104.67,
   "fga": 211
  },
  "Leaky Black": {
   "gp": 15,
   "tpm": 17,
   "xtpm": 15.3,
   "fgm": 20,
   "xfgm": 20.76,
   "fga": 53
  },
  "Leonard Miller": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 10.29,
   "fgm": 26,
   "xfgm": 29.37,
   "fga": 59
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.36,
   "fgm": 9,
   "xfgm": 13.99,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 32.12,
   "fgm": 62,
   "xfgm": 73.12,
   "fga": 159
  },
  "Luka Dončić": {
   "gp": 18,
   "tpm": 84,
   "xtpm": 83.11,
   "fgm": 211,
   "xfgm": 188.5,
   "fga": 458
  },
  "Luka Garza": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 16.34,
   "fgm": 39,
   "xfgm": 39.86,
   "fga": 87
  },
  "Luke Kennard": {
   "gp": 18,
   "tpm": 31,
   "xtpm": 26.88,
   "fgm": 50,
   "xfgm": 38.89,
   "fga": 102
  },
  "Luke Kornet": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 30,
   "xfgm": 33.41,
   "fga": 54
  },
  "Malachi Smith": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 1,
   "xfgm": 1.8,
   "fga": 4
  },
  "Malevy Leons": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 3,
   "xfgm": 6.92,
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
   "xtpm": 23.28,
   "fgm": 49,
   "xfgm": 53.41,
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
   "gp": 12,
   "tpm": 10,
   "xtpm": 11.75,
   "fgm": 23,
   "xfgm": 21.53,
   "fga": 54
  },
  "Marcus Smart": {
   "gp": 14,
   "tpm": 20,
   "xtpm": 20.26,
   "fgm": 33,
   "xfgm": 32.6,
   "fga": 82
  },
  "Mario Hezonja": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 23.83,
   "fgm": 67,
   "xfgm": 67.24,
   "fga": 141
  },
  "Marvin Bagley III": {
   "gp": 18,
   "tpm": 4,
   "xtpm": 3.9,
   "fgm": 41,
   "xfgm": 43.38,
   "fga": 80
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
   "gp": 19,
   "tpm": 40,
   "xtpm": 39.73,
   "fgm": 99,
   "xfgm": 100.66,
   "fga": 215
  },
  "Matisse Thybulle": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 30.55,
   "fgm": 50,
   "xfgm": 46.37,
   "fga": 115
  },
  "Max Christie": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 20.98,
   "fgm": 34,
   "xfgm": 35.42,
   "fga": 85
  },
  "Max Strus": {
   "gp": 13,
   "tpm": 28,
   "xtpm": 26.5,
   "fgm": 36,
   "xfgm": 39.88,
   "fga": 98
  },
  "Meleek Thomas": {
   "gp": 17,
   "tpm": 40,
   "xtpm": 32.95,
   "fgm": 85,
   "xfgm": 77.66,
   "fga": 175
  },
  "Micah Peavy": {
   "gp": 14,
   "tpm": 9,
   "xtpm": 9.97,
   "fgm": 21,
   "xfgm": 28.77,
   "fga": 62
  },
  "Micah Potter": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 5.31,
   "fgm": 12,
   "xfgm": 9.48,
   "fga": 24
  },
  "Michael Porter Jr.": {
   "gp": 18,
   "tpm": 54,
   "xtpm": 50.1,
   "fgm": 112,
   "xfgm": 107.36,
   "fga": 248
  },
  "Mikal Bridges": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 25.02,
   "fgm": 73,
   "xfgm": 74.36,
   "fga": 167
  },
  "Mike Conley": {
   "gp": 7,
   "tpm": 12,
   "xtpm": 4.98,
   "fgm": 14,
   "xfgm": 7.8,
   "fga": 20
  },
  "Mikel Brown Jr.": {
   "gp": 15,
   "tpm": 31,
   "xtpm": 30.97,
   "fgm": 60,
   "xfgm": 68.02,
   "fga": 159
  },
  "Miles Bridges": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 34.71,
   "fgm": 101,
   "xfgm": 100.52,
   "fga": 216
  },
  "Miles McBride": {
   "gp": 17,
   "tpm": 32,
   "xtpm": 27.33,
   "fgm": 41,
   "xfgm": 37.48,
   "fga": 96
  },
  "Mitchell Robinson": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 31.7,
   "fga": 49
  },
  "Mo Bamba": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 4.61,
   "fgm": 55,
   "xfgm": 46.19,
   "fga": 80
  },
  "Mohamed Diawara": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 6.03,
   "fgm": 7,
   "xfgm": 10.43,
   "fga": 24
  },
  "Morez Johnson Jr.": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 7.73,
   "fgm": 44,
   "xfgm": 53.1,
   "fga": 103
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.32,
   "fgm": 56,
   "xfgm": 49.17,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.74,
   "fga": 6
  },
  "Moussa Diabaté": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 60,
   "xfgm": 58.94,
   "fga": 95
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.72,
   "fgm": 54,
   "xfgm": 57.98,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 13,
   "tpm": 7,
   "xtpm": 6.77,
   "fgm": 12,
   "xfgm": 10.74,
   "fga": 25
  },
  "Naji Marshall": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 20.59,
   "fgm": 67,
   "xfgm": 69.08,
   "fga": 152
  },
  "Nate Ament": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 18.85,
   "fgm": 46,
   "xfgm": 52.77,
   "fga": 111
  },
  "Naz Reid": {
   "gp": 18,
   "tpm": 43,
   "xtpm": 45.63,
   "fgm": 122,
   "xfgm": 141.13,
   "fga": 315
  },
  "Neemias Queta": {
   "gp": 19,
   "tpm": 5,
   "xtpm": 2.91,
   "fgm": 78,
   "xfgm": 74.1,
   "fga": 128
  },
  "Nic Claxton": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 31,
   "xfgm": 29.25,
   "fga": 50
  },
  "Nick Martinelli": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.05,
   "fgm": 7,
   "xfgm": 5.23,
   "fga": 11
  },
  "Nick Richards": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 1.45,
   "fga": 3
  },
  "Nickeil Alexander-Walker": {
   "gp": 19,
   "tpm": 66,
   "xtpm": 66.92,
   "fgm": 133,
   "xfgm": 143.31,
   "fga": 325
  },
  "Nikola Jokić": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 25.7,
   "fgm": 168,
   "xfgm": 147.46,
   "fga": 320
  },
  "Nikola Jović": {
   "gp": 10,
   "tpm": 5,
   "xtpm": 7.12,
   "fgm": 11,
   "xfgm": 15.23,
   "fga": 34
  },
  "Nikola Topić": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 4,
   "xfgm": 4.35,
   "fga": 10
  },
  "Nikola Vučević": {
   "gp": 16,
   "tpm": 10,
   "xtpm": 11.69,
   "fgm": 26,
   "xfgm": 25.2,
   "fga": 61
  },
  "Nique Clifford": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 7.79,
   "fgm": 26,
   "xfgm": 29.15,
   "fga": 62
  },
  "Noa Essengue": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 12.1,
   "fgm": 32,
   "xfgm": 36.67,
   "fga": 74
  },
  "Noah Clowney": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 23.87,
   "fgm": 49,
   "xfgm": 48.93,
   "fga": 111
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.41,
   "fgm": 69,
   "xfgm": 61.32,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 10,
   "xfgm": 8.91,
   "fga": 16
  },
  "Norman Powell": {
   "gp": 13,
   "tpm": 30,
   "xtpm": 30.99,
   "fgm": 86,
   "xfgm": 86.8,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 16,
   "tpm": 30,
   "xtpm": 33.84,
   "fgm": 75,
   "xfgm": 88.67,
   "fga": 187
  },
  "Obi Toppin": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 26.7,
   "fgm": 73,
   "xfgm": 71.36,
   "fga": 148
  },
  "Olivier-Maxence Prosper": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 8.66,
   "fgm": 31,
   "xfgm": 33.64,
   "fga": 65
  },
  "Onyeka Okongwu": {
   "gp": 19,
   "tpm": 33,
   "xtpm": 36.73,
   "fgm": 99,
   "xfgm": 95.87,
   "fga": 207
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.77,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 44.83,
   "fga": 77
  },
  "Ousmane Dieng": {
   "gp": 11,
   "tpm": 10,
   "xtpm": 8.84,
   "fgm": 19,
   "xfgm": 17.64,
   "fga": 41
  },
  "P.J. Washington": {
   "gp": 17,
   "tpm": 36,
   "xtpm": 36.67,
   "fgm": 78,
   "xfgm": 80.41,
   "fga": 185
  },
  "PJ Hall": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 0,
   "xfgm": 1.05,
   "fga": 3
  },
  "Pacôme Dadiet": {
   "gp": 9,
   "tpm": 6,
   "xtpm": 5.7,
   "fgm": 17,
   "xfgm": 17.51,
   "fga": 36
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
   "gp": 19,
   "tpm": 31,
   "xtpm": 31.82,
   "fgm": 154,
   "xfgm": 149.77,
   "fga": 314
  },
  "Pat Spencer": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 0.7,
   "fgm": 2,
   "xfgm": 2.87,
   "fga": 6
  },
  "Patrick Williams": {
   "gp": 12,
   "tpm": 12,
   "xtpm": 11.36,
   "fgm": 29,
   "xfgm": 30.39,
   "fga": 64
  },
  "Paul George": {
   "gp": 17,
   "tpm": 55,
   "xtpm": 46.98,
   "fgm": 117,
   "xfgm": 111.21,
   "fga": 262
  },
  "Paul Reed": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 4.96,
   "fgm": 92,
   "xfgm": 86.38,
   "fga": 160
  },
  "Payton Pritchard": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 47.55,
   "fgm": 86,
   "xfgm": 90.78,
   "fga": 225
  },
  "Pelle Larsson": {
   "gp": 16,
   "tpm": 23,
   "xtpm": 18.69,
   "fgm": 58,
   "xfgm": 55.81,
   "fga": 118
  },
  "Pete Nance": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.18,
   "fgm": 7,
   "xfgm": 7.32,
   "fga": 17
  },
  "Peyton Watson": {
   "gp": 16,
   "tpm": 20,
   "xtpm": 23.85,
   "fgm": 63,
   "xfgm": 75.9,
   "fga": 159
  },
  "Precious Achiuwa": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 5.31,
   "fgm": 66,
   "xfgm": 60.82,
   "fga": 120
  },
  "Quentin Grimes": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 28.29,
   "fgm": 68,
   "xfgm": 66.97,
   "fga": 147
  },
  "Quenton Jackson": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 21.91,
   "fgm": 62,
   "xfgm": 61.93,
   "fga": 133
  },
  "Quinten Post": {
   "gp": 14,
   "tpm": 7,
   "xtpm": 11.36,
   "fgm": 22,
   "xfgm": 24.04,
   "fga": 55
  },
  "RJ Barrett": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 26.13,
   "fgm": 113,
   "xfgm": 117.88,
   "fga": 239
  },
  "Rasheer Fleming": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.13,
   "fgm": 2,
   "xfgm": 4.33,
   "fga": 10
  },
  "RayJ Dennis": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.83,
   "fgm": 7,
   "xfgm": 8.95,
   "fga": 20
  },
  "Rayan Rupert": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 2.5,
   "fgm": 5,
   "xfgm": 5.36,
   "fga": 12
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
   "gp": 17,
   "tpm": 35,
   "xtpm": 36.01,
   "fgm": 54,
   "xfgm": 55.14,
   "fga": 140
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
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 39.57,
   "fga": 64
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
   "gp": 12,
   "tpm": 6,
   "xtpm": 7.86,
   "fgm": 13,
   "xfgm": 13.58,
   "fga": 32
  },
  "Ronald Holland II": {
   "gp": 16,
   "tpm": 13,
   "xtpm": 14.27,
   "fgm": 34,
   "xfgm": 46.34,
   "fga": 95
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.14,
   "fgm": 29,
   "xfgm": 30.77,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 60,
   "xfgm": 70.81,
   "fga": 115
  },
  "Rui Hachimura": {
   "gp": 17,
   "tpm": 39,
   "xtpm": 33.23,
   "fgm": 90,
   "xfgm": 91.01,
   "fga": 205
  },
  "Ryan Conwell": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 26.24,
   "fgm": 39,
   "xfgm": 41.55,
   "fga": 102
  },
  "Ryan Dunn": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 11.47,
   "fgm": 30,
   "xfgm": 31.04,
   "fga": 66
  },
  "Ryan Kalkbrenner": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 30,
   "xfgm": 28.17,
   "fga": 44
  },
  "Ryan Nembhard": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 1.05,
   "fgm": 5,
   "xfgm": 4.5,
   "fga": 10
  },
  "Ryan Rollins": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 32.56,
   "fgm": 77,
   "xfgm": 88.96,
   "fga": 196
  },
  "Saddiq Bey": {
   "gp": 21,
   "tpm": 43,
   "xtpm": 46.09,
   "fgm": 109,
   "xfgm": 116.78,
   "fga": 267
  },
  "Sam Hauser": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 38.62,
   "fgm": 57,
   "xfgm": 49.49,
   "fga": 130
  },
  "Sam Merrill": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 23.39,
   "fgm": 32,
   "xfgm": 35.01,
   "fga": 86
  },
  "Sandro Mamukelashvili": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 25.52,
   "fgm": 61,
   "xfgm": 67.65,
   "fga": 148
  },
  "Santi Aldama": {
   "gp": 10,
   "tpm": 8,
   "xtpm": 9.58,
   "fgm": 21,
   "xfgm": 21.23,
   "fga": 48
  },
  "Scoot Henderson": {
   "gp": 20,
   "tpm": 25,
   "xtpm": 34.69,
   "fgm": 70,
   "xfgm": 85.71,
   "fga": 196
  },
  "Scottie Barnes": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 17.39,
   "fgm": 148,
   "xfgm": 138.63,
   "fga": 294
  },
  "Scotty Pippen Jr.": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 3.18,
   "fgm": 11,
   "xfgm": 11.08,
   "fga": 26
  },
  "Sergio de Larrea": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 9,
   "xfgm": 7.61,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 44.35,
   "fgm": 219,
   "xfgm": 204.61,
   "fga": 456
  },
  "Sidy Cissoko": {
   "gp": 20,
   "tpm": 30,
   "xtpm": 29.59,
   "fgm": 55,
   "xfgm": 53.13,
   "fga": 121
  },
  "Simone Fontecchio": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 8.88,
   "fgm": 14,
   "xfgm": 15.45,
   "fga": 36
  },
  "Sion James": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 25.68,
   "fgm": 36,
   "xfgm": 45.7,
   "fga": 106
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.18,
   "fgm": 14,
   "xfgm": 14.0,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 10,
   "tpm": 43,
   "xtpm": 33.16,
   "fgm": 80,
   "xfgm": 65.46,
   "fga": 160
  },
  "Stephon Castle": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 44.83,
   "fgm": 131,
   "xfgm": 133.24,
   "fga": 296
  },
  "Steven Adams": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 12.54,
   "fga": 21
  },
  "Svi Mykhailiuk": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 31.16,
   "fgm": 50,
   "xfgm": 50.64,
   "fga": 127
  },
  "T.J. McConnell": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 27,
   "xfgm": 24.59,
   "fga": 53
  },
  "Tacko Fall": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.08,
   "fga": 5
  },
  "Tari Eason": {
   "gp": 20,
   "tpm": 23,
   "xtpm": 25.05,
   "fgm": 80,
   "xfgm": 86.67,
   "fga": 176
  },
  "Tarris Reed Jr.": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 9.59,
   "fga": 17
  },
  "Taurean Prince": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 2,
   "xfgm": 2.52,
   "fga": 6
  },
  "Taylor Hendricks": {
   "gp": 16,
   "tpm": 14,
   "xtpm": 12.8,
   "fgm": 47,
   "xfgm": 42.94,
   "fga": 87
  },
  "Terance Mann": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.29,
   "fgm": 5,
   "xfgm": 7.96,
   "fga": 19
  },
  "Terrence Shannon Jr": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 22.04,
   "fgm": 77,
   "xfgm": 78.17,
   "fga": 162
  },
  "Thomas Bryant": {
   "gp": 14,
   "tpm": 14,
   "xtpm": 13.1,
   "fgm": 35,
   "xfgm": 33.05,
   "fga": 70
  },
  "Tidjane Salaün": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 15.62,
   "fgm": 27,
   "xfgm": 27.72,
   "fga": 64
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.89,
   "fgm": 16,
   "xfgm": 25.72,
   "fga": 64
  },
  "Tobe Awaka": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 2.42,
   "fga": 4
  },
  "Tobi Lawal": {
   "gp": 8,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 5,
   "xfgm": 6.11,
   "fga": 12
  },
  "Tolu Smith": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 5.28,
   "fga": 8
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.62,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 20,
   "tpm": 47,
   "xtpm": 47.24,
   "fgm": 81,
   "xfgm": 80.19,
   "fga": 190
  },
  "Trae Young": {
   "gp": 20,
   "tpm": 43,
   "xtpm": 44.07,
   "fgm": 92,
   "xfgm": 101.93,
   "fga": 246
  },
  "Trayce Jackson-Davis": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 20,
   "xfgm": 16.93,
   "fga": 29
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
   "gp": 18,
   "tpm": 22,
   "xtpm": 28.62,
   "fgm": 54,
   "xfgm": 58.73,
   "fga": 146
  },
  "Tre Jones": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 8.49,
   "fgm": 78,
   "xfgm": 87.97,
   "fga": 159
  },
  "Tre Mann": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 4,
   "xfgm": 6.51,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 2.46,
   "fgm": 15,
   "xfgm": 15.89,
   "fga": 28
  },
  "Trevon Brazile": {
   "gp": 18,
   "tpm": 11,
   "xtpm": 10.68,
   "fgm": 40,
   "xfgm": 35.32,
   "fga": 70
  },
  "Trey Lyles": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 23.52,
   "fgm": 46,
   "xfgm": 40.79,
   "fga": 96
  },
  "Trey Murphy III": {
   "gp": 13,
   "tpm": 31,
   "xtpm": 29.58,
   "fgm": 74,
   "xfgm": 70.48,
   "fga": 157
  },
  "Tristan Enaruna": {
   "gp": 3,
   "tpm": 0,
   "xtpm": 1.78,
   "fgm": 3,
   "xfgm": 5.08,
   "fga": 10
  },
  "Tristan da Silva": {
   "gp": 17,
   "tpm": 58,
   "xtpm": 49.29,
   "fgm": 88,
   "xfgm": 74.46,
   "fga": 186
  },
  "Ty Jerome": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 42.26,
   "fgm": 133,
   "xfgm": 119.23,
   "fga": 289
  },
  "Tyler Herro": {
   "gp": 19,
   "tpm": 55,
   "xtpm": 49.03,
   "fgm": 144,
   "xfgm": 139.92,
   "fga": 311
  },
  "Tyler Kolek": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 11.66,
   "fgm": 24,
   "xfgm": 28.14,
   "fga": 63
  },
  "Tyler Nickel": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 1.05,
   "fgm": 2,
   "xfgm": 1.72,
   "fga": 4
  },
  "Tyrese Haliburton": {
   "gp": 4,
   "tpm": 10,
   "xtpm": 9.58,
   "fgm": 32,
   "xfgm": 26.82,
   "fga": 62
  },
  "Tyrese Maxey": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 46.9,
   "fgm": 165,
   "xfgm": 159.16,
   "fga": 342
  },
  "Tyrese Proctor": {
   "gp": 19,
   "tpm": 29,
   "xtpm": 23.68,
   "fgm": 62,
   "xfgm": 54.5,
   "fga": 125
  },
  "Tyus Jones": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 6.33,
   "fgm": 12,
   "xfgm": 16.1,
   "fga": 38
  },
  "VJ Edgecombe": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 32.58,
   "fgm": 106,
   "xfgm": 108.39,
   "fga": 228
  },
  "Victor Wembanyama": {
   "gp": 20,
   "tpm": 41,
   "xtpm": 45.76,
   "fgm": 231,
   "xfgm": 215.13,
   "fga": 431
  },
  "Vít Krejčí": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 5.29,
   "fgm": 6,
   "xfgm": 7.89,
   "fga": 20
  },
  "Walker Kessler": {
   "gp": 19,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 107,
   "xfgm": 101.36,
   "fga": 162
  },
  "Walter Clayton Jr.": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 21.87,
   "fgm": 48,
   "xfgm": 46.6,
   "fga": 109
  },
  "Wendell Carter Jr.": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 17.47,
   "fgm": 86,
   "xfgm": 75.26,
   "fga": 152
  },
  "Will Richard": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 18.85,
   "fgm": 46,
   "xfgm": 45.22,
   "fga": 98
  },
  "Will Riley": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 6.4,
   "fgm": 19,
   "xfgm": 19.71,
   "fga": 41
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.52,
   "fgm": 10,
   "xfgm": 10.11,
   "fga": 22
  },
  "Yanic Konan Niederhäuser": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 7,
   "xfgm": 9.03,
   "fga": 16
  },
  "Yaxel Lendeborg": {
   "gp": 20,
   "tpm": 37,
   "xtpm": 36.69,
   "fgm": 133,
   "xfgm": 136.36,
   "fga": 291
  },
  "Yves Missi": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 22,
   "xfgm": 31.01,
   "fga": 52
  },
  "Zaccharie Risacher": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 22.94,
   "fgm": 71,
   "xfgm": 74.45,
   "fga": 153
  },
  "Zach Collins": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.38,
   "fgm": 17,
   "xfgm": 23.25,
   "fga": 47
  },
  "Zach Edey": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 54,
   "xfgm": 50.04,
   "fga": 88
  },
  "Zach LaVine": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 37.76,
   "fgm": 112,
   "xfgm": 97.72,
   "fga": 226
  },
  "Zeke Nnaji": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.85,
   "fga": 4
  },
  "Ziaire Williams": {
   "gp": 17,
   "tpm": 25,
   "xtpm": 22.33,
   "fgm": 51,
   "xfgm": 44.04,
   "fga": 99
  },
  "Zion Williamson": {
   "gp": 18,
   "tpm": 6,
   "xtpm": 5.29,
   "fgm": 145,
   "xfgm": 145.07,
   "fga": 245
  },
  "Zuby Ejiofor": {
   "gp": 13,
   "tpm": 8,
   "xtpm": 7.46,
   "fgm": 24,
   "xfgm": 25.51,
   "fga": 49
  },
  "Zyon Pullin": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 6,
   "xfgm": 3.35,
   "fga": 8
  }
 }
};
