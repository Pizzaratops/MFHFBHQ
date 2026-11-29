// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-11-29 · Saison 2026-27 · Stand 2026-11-28
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Sun, 29 Nov 2026 14:08:08 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-11-28",
  "players": 484,
  "games": 286,
  "shots": 50267,
  "assetUpdated": "Sun, 29 Nov 2026 14:08:08 GMT",
  "zoneRates": {
   "C3": 0.3699,
   "AB3": 0.3515,
   "RA": 0.6612,
   "PAINT": 0.4381,
   "MID": 0.4052
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 16,
   "tpm": 16,
   "xtpm": 21.22,
   "fgm": 97,
   "xfgm": 114.91,
   "fga": 235
  },
  "AJ Green": {
   "gp": 20,
   "tpm": 30,
   "xtpm": 26.54,
   "fgm": 34,
   "xfgm": 30.14,
   "fga": 83
  },
  "AJ Johnson": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 3,
   "xfgm": 5.55,
   "fga": 10
  },
  "Aaron Gordon": {
   "gp": 17,
   "tpm": 16,
   "xtpm": 21.99,
   "fgm": 64,
   "xfgm": 73.63,
   "fga": 150
  },
  "Aaron Nesmith": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 31.28,
   "fgm": 60,
   "xfgm": 75.11,
   "fga": 168
  },
  "Aaron Wiggins": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 43.47,
   "fgm": 95,
   "xfgm": 86.5,
   "fga": 208
  },
  "Ace Bailey": {
   "gp": 20,
   "tpm": 30,
   "xtpm": 40.47,
   "fgm": 106,
   "xfgm": 105.23,
   "fga": 237
  },
  "Aday Mara": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 65.65,
   "fga": 111
  },
  "Adem Bona": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 1.42,
   "fgm": 14,
   "xfgm": 20.11,
   "fga": 34
  },
  "Adou Thiero": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.74,
   "fgm": 4,
   "xfgm": 8.45,
   "fga": 14
  },
  "Ajay Mitchell": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 20.53,
   "fgm": 125,
   "xfgm": 125.16,
   "fga": 256
  },
  "Al Horford": {
   "gp": 16,
   "tpm": 14,
   "xtpm": 16.96,
   "fgm": 25,
   "xfgm": 31.04,
   "fga": 76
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
   "xfgm": 73.14,
   "fga": 154
  },
  "Alijah Martin": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 9.97,
   "fgm": 29,
   "xfgm": 23.62,
   "fga": 50
  },
  "Allen Graves": {
   "gp": 18,
   "tpm": 16,
   "xtpm": 16.68,
   "fgm": 37,
   "xfgm": 36.64,
   "fga": 82
  },
  "Alperen Sengun": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 13.76,
   "fgm": 148,
   "xfgm": 142.98,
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
   "xfgm": 121.62,
   "fga": 217
  },
  "Andre Drummond": {
   "gp": 18,
   "tpm": 2,
   "xtpm": 1.41,
   "fgm": 29,
   "xfgm": 41.93,
   "fga": 69
  },
  "Andrew Nembhard": {
   "gp": 16,
   "tpm": 34,
   "xtpm": 30.32,
   "fgm": 84,
   "xfgm": 87.35,
   "fga": 202
  },
  "Andrew Wiggins": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 24.49,
   "fgm": 59,
   "xfgm": 58.53,
   "fga": 135
  },
  "Anfernee Simons": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 44.08,
   "fgm": 80,
   "xfgm": 72.85,
   "fga": 180
  },
  "Anthony Black": {
   "gp": 14,
   "tpm": 27,
   "xtpm": 24.45,
   "fgm": 72,
   "xfgm": 74.43,
   "fga": 167
  },
  "Anthony Davis": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 14.1,
   "fgm": 166,
   "xfgm": 156.26,
   "fga": 310
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.89,
   "fgm": 50,
   "xfgm": 46.47,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 3.66,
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
   "gp": 17,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 80,
   "xfgm": 82.83,
   "fga": 146
  },
  "Austin Reaves": {
   "gp": 13,
   "tpm": 32,
   "xtpm": 26.45,
   "fgm": 105,
   "xfgm": 88.94,
   "fga": 204
  },
  "Ayo Dosunmu": {
   "gp": 20,
   "tpm": 47,
   "xtpm": 35.53,
   "fgm": 143,
   "xfgm": 136.36,
   "fga": 274
  },
  "Baba Miller": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 16,
   "xfgm": 14.27,
   "fga": 28
  },
  "Bam Adebayo": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 19.9,
   "fgm": 121,
   "xfgm": 110.63,
   "fga": 228
  },
  "Baylor Scheierman": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 21.98,
   "fgm": 35,
   "xfgm": 36.29,
   "fga": 92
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
   "xfgm": 30.5,
   "fga": 64
  },
  "Bennett Stirtz": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 28.26,
   "fgm": 56,
   "xfgm": 49.71,
   "fga": 119
  },
  "Bilal Coulibaly": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 20.37,
   "fgm": 52,
   "xfgm": 54.8,
   "fga": 114
  },
  "Blake Wesley": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 0,
   "xfgm": 2.03,
   "fga": 4
  },
  "Bobby Portis Jr.": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 25.99,
   "fgm": 52,
   "xfgm": 57.32,
   "fga": 134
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
   "gp": 20,
   "tpm": 38,
   "xtpm": 33.52,
   "fgm": 69,
   "xfgm": 64.13,
   "fga": 151
  },
  "Braden Smith": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 6.01,
   "fgm": 23,
   "xfgm": 24.59,
   "fga": 55
  },
  "Branden Carlson": {
   "gp": 13,
   "tpm": 2,
   "xtpm": 4.64,
   "fgm": 11,
   "xfgm": 11.87,
   "fga": 25
  },
  "Brandin Podziemski": {
   "gp": 17,
   "tpm": 44,
   "xtpm": 41.75,
   "fgm": 92,
   "xfgm": 85.51,
   "fga": 206
  },
  "Brandon Ingram": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 5.68,
   "fgm": 18,
   "xfgm": 22.26,
   "fga": 52
  },
  "Brandon Miller": {
   "gp": 16,
   "tpm": 46,
   "xtpm": 56.12,
   "fgm": 111,
   "xfgm": 130.28,
   "fga": 310
  },
  "Brandon Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 9.53,
   "fgm": 41,
   "xfgm": 47.1,
   "fga": 101
  },
  "Brayden Burries": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 28.28,
   "fgm": 87,
   "xfgm": 87.29,
   "fga": 194
  },
  "Brice Sensabaugh": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 30.02,
   "fgm": 80,
   "xfgm": 69.7,
   "fga": 170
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
   "gp": 18,
   "tpm": 31,
   "xtpm": 25.73,
   "fgm": 98,
   "xfgm": 83.76,
   "fga": 182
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
   "xfgm": 12.71,
   "fga": 24
  },
  "Bryce McGowens": {
   "gp": 8,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 6,
   "xfgm": 8.22,
   "fga": 17
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.7,
   "fgm": 25,
   "xfgm": 26.88,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 34.11,
   "fgm": 69,
   "xfgm": 59.29,
   "fga": 139
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 24.97,
   "fgm": 74,
   "xfgm": 75.17,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.45,
   "fgm": 128,
   "xfgm": 125.07,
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
   "xfgm": 31.53,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.14,
   "fgm": 68,
   "xfgm": 75.19,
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
   "gp": 20,
   "tpm": 40,
   "xtpm": 26.43,
   "fgm": 85,
   "xfgm": 61.76,
   "fga": 151
  },
  "Cam Whitmore": {
   "gp": 2,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 3.79,
   "fga": 7
  },
  "Cameron Boozer": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 31.72,
   "fgm": 88,
   "xfgm": 97.66,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.57,
   "fgm": 8,
   "xfgm": 8.06,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 14,
   "tpm": 29,
   "xtpm": 28.01,
   "fgm": 65,
   "xfgm": 62.85,
   "fga": 143
  },
  "Caris LeVert": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 6,
   "xfgm": 7.35,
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
   "gp": 19,
   "tpm": 16,
   "xtpm": 18.16,
   "fgm": 23,
   "xfgm": 27.82,
   "fga": 67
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
   "gp": 19,
   "tpm": 44,
   "xtpm": 37.01,
   "fgm": 108,
   "xfgm": 100.63,
   "fga": 226
  },
  "Chaney Johnson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.27,
   "fgm": 21,
   "xfgm": 27.2,
   "fga": 58
  },
  "Charles Bassey": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 63,
   "xfgm": 52.7,
   "fga": 94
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
   "xfgm": 14.64,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 9,
   "tpm": 2,
   "xtpm": 3.22,
   "fgm": 11,
   "xfgm": 11.37,
   "fga": 22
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
   "xfgm": 39.55,
   "fga": 98
  },
  "Christian Braun": {
   "gp": 17,
   "tpm": 31,
   "xtpm": 29.89,
   "fgm": 92,
   "xfgm": 87.64,
   "fga": 181
  },
  "Clint Capela": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.47,
   "fga": 15
  },
  "Coby White": {
   "gp": 11,
   "tpm": 18,
   "xtpm": 24.31,
   "fgm": 57,
   "xfgm": 65.97,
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
   "gp": 18,
   "tpm": 39,
   "xtpm": 38.42,
   "fgm": 66,
   "xfgm": 61.74,
   "fga": 156
  },
  "Collin Murray-Boyles": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 10.27,
   "fgm": 56,
   "xfgm": 65.17,
   "fga": 124
  },
  "Collin Sexton": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 22.72,
   "fgm": 68,
   "xfgm": 73.17,
   "fga": 157
  },
  "Cooper Flagg": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 31.02,
   "fgm": 152,
   "xfgm": 148.85,
   "fga": 318
  },
  "Corey Kispert": {
   "gp": 11,
   "tpm": 20,
   "xtpm": 15.5,
   "fgm": 35,
   "xfgm": 27.16,
   "fga": 64
  },
  "Craig Porter Jr.": {
   "gp": 13,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.54,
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
   "xfgm": 6.51,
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
   "xtpm": 57.75,
   "fgm": 106,
   "xfgm": 114.04,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 0.72,
   "fgm": 69,
   "xfgm": 58.05,
   "fga": 100
  },
  "Daniss Jenkins": {
   "gp": 18,
   "tpm": 38,
   "xtpm": 34.04,
   "fgm": 90,
   "xfgm": 89.76,
   "fga": 209
  },
  "Danny Wolf": {
   "gp": 14,
   "tpm": 27,
   "xtpm": 19.89,
   "fgm": 40,
   "xfgm": 42.33,
   "fga": 94
  },
  "Darius Acuff Jr.": {
   "gp": 18,
   "tpm": 53,
   "xtpm": 59.1,
   "fgm": 161,
   "xfgm": 170.66,
   "fga": 401
  },
  "Darius Garland": {
   "gp": 18,
   "tpm": 46,
   "xtpm": 44.67,
   "fgm": 129,
   "xfgm": 117.97,
   "fga": 277
  },
  "Darryn Peterson": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 41.95,
   "fgm": 114,
   "xfgm": 120.23,
   "fga": 282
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
   "gp": 18,
   "tpm": 43,
   "xtpm": 35.33,
   "fgm": 110,
   "xfgm": 101.93,
   "fga": 218
  },
  "Day'Ron Sharpe": {
   "gp": 19,
   "tpm": 7,
   "xtpm": 7.16,
   "fgm": 69,
   "xfgm": 71.91,
   "fga": 123
  },
  "De'Aaron Fox": {
   "gp": 17,
   "tpm": 13,
   "xtpm": 18.09,
   "fgm": 69,
   "xfgm": 68.09,
   "fga": 146
  },
  "De'Andre Hunter": {
   "gp": 16,
   "tpm": 35,
   "xtpm": 30.43,
   "fgm": 84,
   "xfgm": 75.66,
   "fga": 178
  },
  "De'Anthony Melton": {
   "gp": 19,
   "tpm": 45,
   "xtpm": 38.57,
   "fgm": 60,
   "xfgm": 62.53,
   "fga": 156
  },
  "DeAndre Jordan": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 6.61,
   "fga": 10
  },
  "DeMar DeRozan": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 6.83,
   "fgm": 52,
   "xfgm": 56.81,
   "fga": 130
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.15,
   "fgm": 24,
   "xfgm": 25.79,
   "fga": 59
  },
  "Deandre Ayton": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 33,
   "xfgm": 30.56,
   "fga": 51
  },
  "Dejounte Murray": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 9.62,
   "fgm": 44,
   "xfgm": 50.52,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 17,
   "tpm": 39,
   "xtpm": 33.83,
   "fgm": 143,
   "xfgm": 138.28,
   "fga": 279
  },
  "Dennis Schröder": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 12.38,
   "fgm": 32,
   "xfgm": 41.77,
   "fga": 88
  },
  "Derik Queen": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 9.56,
   "fgm": 84,
   "xfgm": 89.57,
   "fga": 170
  },
  "Derrick Jones Jr.": {
   "gp": 17,
   "tpm": 27,
   "xtpm": 22.33,
   "fgm": 60,
   "xfgm": 57.44,
   "fga": 122
  },
  "Derrick White": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 38.12,
   "fgm": 83,
   "xfgm": 86.75,
   "fga": 206
  },
  "Desmond Bane": {
   "gp": 17,
   "tpm": 68,
   "xtpm": 57.25,
   "fgm": 102,
   "xfgm": 94.01,
   "fga": 236
  },
  "Devin Booker": {
   "gp": 18,
   "tpm": 37,
   "xtpm": 38.0,
   "fgm": 151,
   "xfgm": 138.47,
   "fga": 324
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
   "gp": 18,
   "tpm": 29,
   "xtpm": 30.8,
   "fgm": 71,
   "xfgm": 77.82,
   "fga": 181
  },
  "Dillon Brooks": {
   "gp": 18,
   "tpm": 34,
   "xtpm": 29.63,
   "fgm": 102,
   "xfgm": 100.06,
   "fga": 227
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
   "gp": 17,
   "tpm": 5,
   "xtpm": 4.94,
   "fgm": 100,
   "xfgm": 81.48,
   "fga": 152
  },
  "Dominick Barlow": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 18,
   "xfgm": 16.1,
   "fga": 27
  },
  "Donovan Clingan": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 16.19,
   "fgm": 87,
   "xfgm": 81.55,
   "fga": 152
  },
  "Donovan Mitchell": {
   "gp": 18,
   "tpm": 45,
   "xtpm": 46.13,
   "fgm": 161,
   "xfgm": 149.9,
   "fga": 325
  },
  "Dorian Finney-Smith": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 1.42,
   "fgm": 1,
   "xfgm": 1.42,
   "fga": 4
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
   "gp": 16,
   "tpm": 9,
   "xtpm": 10.27,
   "fgm": 23,
   "xfgm": 27.54,
   "fga": 60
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
   "xtpm": 38.49,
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
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 16,
   "xfgm": 16.85,
   "fga": 30
  },
  "Dylan Harper": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 19.03,
   "fgm": 113,
   "xfgm": 111.09,
   "fga": 223
  },
  "Dyson Daniels": {
   "gp": 18,
   "tpm": 4,
   "xtpm": 9.56,
   "fgm": 73,
   "xfgm": 80.55,
   "fga": 155
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 4,
   "xfgm": 6.34,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 13,
   "tpm": 25,
   "xtpm": 28.91,
   "fgm": 45,
   "xfgm": 54.75,
   "fga": 126
  },
  "Elijah Harkless": {
   "gp": 6,
   "tpm": 4,
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 9.82,
   "fga": 21
  },
  "Emanuel Sharp": {
   "gp": 18,
   "tpm": 20,
   "xtpm": 21.86,
   "fgm": 30,
   "xfgm": 33.32,
   "fga": 87
  },
  "Evan Mobley": {
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.93,
   "fgm": 76,
   "xfgm": 68.98,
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
   "gp": 18,
   "tpm": 21,
   "xtpm": 31.13,
   "fgm": 166,
   "xfgm": 166.94,
   "fga": 352
  },
  "Fred VanVleet": {
   "gp": 17,
   "tpm": 48,
   "xtpm": 42.97,
   "fgm": 83,
   "xfgm": 74.16,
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
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 0,
   "xfgm": 0.79,
   "fga": 2
  },
  "Gary Payton II": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 9.93,
   "fgm": 37,
   "xfgm": 35.89,
   "fga": 73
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
   "gp": 19,
   "tpm": 23,
   "xtpm": 25.93,
   "fgm": 49,
   "xfgm": 50.68,
   "fga": 122
  },
  "Giannis Antetokounmpo": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 13.36,
   "fgm": 183,
   "xfgm": 165.43,
   "fga": 306
  },
  "Goga Bitadze": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 29,
   "xfgm": 27.53,
   "fga": 44
  },
  "Gradey Dick": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 8.88,
   "fgm": 42,
   "xfgm": 42.42,
   "fga": 82
  },
  "Graham Ike": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.88,
   "fgm": 20,
   "xfgm": 22.77,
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
   "xfgm": 14.6,
   "fga": 36
  },
  "Grayson Allen": {
   "gp": 14,
   "tpm": 46,
   "xtpm": 35.22,
   "fgm": 61,
   "xfgm": 51.69,
   "fga": 132
  },
  "Gui Santos": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 12.41,
   "fgm": 41,
   "xfgm": 44.08,
   "fga": 91
  },
  "Hannes Steinbach": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 15.41,
   "fga": 25
  },
  "Harrison Barnes": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 17.02,
   "fgm": 30,
   "xfgm": 33.74,
   "fga": 77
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
   "gp": 20,
   "tpm": 21,
   "xtpm": 23.36,
   "fgm": 50,
   "xfgm": 65.23,
   "fga": 141
  },
  "Hugo González": {
   "gp": 19,
   "tpm": 11,
   "xtpm": 14.67,
   "fgm": 29,
   "xfgm": 30.74,
   "fga": 67
  },
  "Immanuel Quickley": {
   "gp": 16,
   "tpm": 43,
   "xtpm": 43.8,
   "fgm": 97,
   "xfgm": 94.76,
   "fga": 232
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
   "xtpm": 22.14,
   "fgm": 45,
   "xfgm": 51.66,
   "fga": 108
  },
  "Isaiah Collier": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 5.99,
   "fgm": 35,
   "xfgm": 37.23,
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
   "xfgm": 73.15,
   "fga": 133
  },
  "Isaiah Jackson": {
   "gp": 17,
   "tpm": 2,
   "xtpm": 2.11,
   "fgm": 54,
   "xfgm": 52.53,
   "fga": 91
  },
  "Isaiah Joe": {
   "gp": 8,
   "tpm": 20,
   "xtpm": 19.77,
   "fgm": 34,
   "xfgm": 30.27,
   "fga": 77
  },
  "Isaiah Stewart": {
   "gp": 14,
   "tpm": 12,
   "xtpm": 11.69,
   "fgm": 60,
   "xfgm": 50.78,
   "fga": 101
  },
  "Ivica Zubac": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 67,
   "xfgm": 75.94,
   "fga": 126
  },
  "Ja Morant": {
   "gp": 4,
   "tpm": 6,
   "xtpm": 4.94,
   "fgm": 26,
   "xfgm": 22.03,
   "fga": 48
  },
  "Ja'Kobe Walter": {
   "gp": 18,
   "tpm": 42,
   "xtpm": 45.15,
   "fgm": 68,
   "xfgm": 73.63,
   "fga": 180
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
   "xtpm": 41.32,
   "fgm": 110,
   "xfgm": 101.11,
   "fga": 229
  },
  "Jabari Walker": {
   "gp": 17,
   "tpm": 10,
   "xtpm": 11.36,
   "fgm": 44,
   "xfgm": 43.52,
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
   "gp": 20,
   "tpm": 34,
   "xtpm": 30.47,
   "fgm": 151,
   "xfgm": 130.14,
   "fga": 270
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
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 2,
   "xfgm": 5.04,
   "fga": 11
  },
  "Jaime Jaquez Jr.": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 30.98,
   "fgm": 106,
   "xfgm": 108.56,
   "fga": 227
  },
  "Jake LaRavia": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 14.58,
   "fgm": 43,
   "xfgm": 43.35,
   "fga": 89
  },
  "Jakob Poeltl": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 63,
   "xfgm": 60.64,
   "fga": 107
  },
  "Jalen Brunson": {
   "gp": 19,
   "tpm": 55,
   "xtpm": 50.39,
   "fgm": 169,
   "xfgm": 173.68,
   "fga": 396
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
   "gp": 18,
   "tpm": 22,
   "xtpm": 25.45,
   "fgm": 88,
   "xfgm": 98.5,
   "fga": 207
  },
  "Jalen Johnson": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 22.18,
   "fgm": 105,
   "xfgm": 117.87,
   "fga": 236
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
   "xfgm": 28.33,
   "fga": 56
  },
  "Jalen Smith": {
   "gp": 16,
   "tpm": 33,
   "xtpm": 29.8,
   "fgm": 83,
   "xfgm": 74.81,
   "fga": 157
  },
  "Jalen Suggs": {
   "gp": 10,
   "tpm": 13,
   "xtpm": 15.24,
   "fgm": 32,
   "xfgm": 40.71,
   "fga": 93
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.16,
   "fgm": 15,
   "xfgm": 19.14,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 14.22,
   "fgm": 25,
   "xfgm": 25.38,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 17,
   "tpm": 55,
   "xtpm": 42.34,
   "fgm": 147,
   "xfgm": 127.25,
   "fga": 290
  },
  "Jamal Shead": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 21.55,
   "fgm": 48,
   "xfgm": 56.29,
   "fga": 126
  },
  "Jamaree Bouyea": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 7,
   "xfgm": 3.99,
   "fga": 8
  },
  "James Harden": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 46.17,
   "fgm": 96,
   "xfgm": 103.65,
   "fga": 238
  },
  "James Wiseman": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 13.4,
   "fga": 22
  },
  "Jamison Battle": {
   "gp": 18,
   "tpm": 37,
   "xtpm": 31.19,
   "fgm": 59,
   "xfgm": 50.22,
   "fga": 122
  },
  "Jarace Walker": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.14,
   "fgm": 36,
   "xfgm": 47.73,
   "fga": 106
  },
  "Jared McCain": {
   "gp": 20,
   "tpm": 43,
   "xtpm": 49.93,
   "fgm": 100,
   "xfgm": 109.54,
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
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 13,
   "xfgm": 11.24,
   "fga": 17
  },
  "Jarrett Allen": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 80,
   "xfgm": 76.07,
   "fga": 127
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
   "gp": 12,
   "tpm": 17,
   "xtpm": 15.15,
   "fgm": 39,
   "xfgm": 42.99,
   "fga": 96
  },
  "Javonte Green": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 24.08,
   "fgm": 41,
   "xfgm": 40.56,
   "fga": 95
  },
  "Jaxson Hayes": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 58,
   "xfgm": 49.81,
   "fga": 88
  },
  "Jay Huff": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 16.68,
   "fgm": 44,
   "xfgm": 38.7,
   "fga": 83
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.21,
   "fgm": 127,
   "xfgm": 122.96,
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
   "gp": 20,
   "tpm": 40,
   "xtpm": 33.13,
   "fgm": 79,
   "xfgm": 67.75,
   "fga": 158
  },
  "Jaylin Sellers": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 6.73,
   "fgm": 12,
   "xfgm": 11.73,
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
   "gp": 10,
   "tpm": 15,
   "xtpm": 17.78,
   "fgm": 30,
   "xfgm": 34.84,
   "fga": 79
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
   "gp": 17,
   "tpm": 48,
   "xtpm": 50.41,
   "fgm": 147,
   "xfgm": 155.3,
   "fga": 343
  },
  "Jerami Grant": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 20.42,
   "fgm": 55,
   "xfgm": 53.42,
   "fga": 117
  },
  "Jeremiah Fears": {
   "gp": 20,
   "tpm": 23,
   "xtpm": 29.62,
   "fgm": 121,
   "xfgm": 140.32,
   "fga": 283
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
   "gp": 14,
   "tpm": 23,
   "xtpm": 20.55,
   "fgm": 27,
   "xfgm": 25.25,
   "fga": 68
  },
  "Joan Beringer": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 33,
   "xfgm": 35.24,
   "fga": 56
  },
  "Jock Landale": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 7.82,
   "fgm": 22,
   "xfgm": 23.42,
   "fga": 48
  },
  "Joel Embiid": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 15.83,
   "fgm": 93,
   "xfgm": 111.87,
   "fga": 234
  },
  "John Collins": {
   "gp": 18,
   "tpm": 26,
   "xtpm": 20.27,
   "fgm": 74,
   "xfgm": 73.53,
   "fga": 150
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
   "gp": 19,
   "tpm": 28,
   "xtpm": 27.02,
   "fgm": 91,
   "xfgm": 99.03,
   "fga": 199
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.16,
   "fgm": 6,
   "xfgm": 8.54,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 4.27,
   "fgm": 25,
   "xfgm": 24.9,
   "fga": 50
  },
  "Jordan Goodwin": {
   "gp": 14,
   "tpm": 26,
   "xtpm": 24.1,
   "fgm": 42,
   "xfgm": 42.0,
   "fga": 101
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
   "gp": 13,
   "tpm": 3,
   "xtpm": 4.99,
   "fgm": 15,
   "xfgm": 18.41,
   "fga": 38
  },
  "Jordan Poole": {
   "gp": 14,
   "tpm": 26,
   "xtpm": 22.18,
   "fgm": 46,
   "xfgm": 47.72,
   "fga": 108
  },
  "Jordan Walsh": {
   "gp": 18,
   "tpm": 12,
   "xtpm": 16.07,
   "fgm": 28,
   "xfgm": 32.74,
   "fga": 72
  },
  "Jose Alvarado": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 10.62,
   "fgm": 22,
   "xfgm": 19.84,
   "fga": 48
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.19,
   "fgm": 13,
   "xfgm": 17.71,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 23.6,
   "fgm": 74,
   "xfgm": 84.14,
   "fga": 175
  },
  "Josh Green": {
   "gp": 18,
   "tpm": 15,
   "xtpm": 15.7,
   "fgm": 29,
   "xfgm": 29.86,
   "fga": 71
  },
  "Josh Hart": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 25.49,
   "fgm": 44,
   "xfgm": 56.99,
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
   "gp": 19,
   "tpm": 11,
   "xtpm": 14.32,
   "fgm": 21,
   "xfgm": 29.88,
   "fga": 70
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
   "gp": 19,
   "tpm": 47,
   "xtpm": 38.59,
   "fgm": 90,
   "xfgm": 86.17,
   "fga": 195
  },
  "Julian Champagnie": {
   "gp": 20,
   "tpm": 55,
   "xtpm": 48.17,
   "fgm": 74,
   "xfgm": 65.29,
   "fga": 166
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
   "gp": 1,
   "tpm": 1,
   "xtpm": 1.05,
   "fgm": 2,
   "xfgm": 1.9,
   "fga": 5
  },
  "Julius Randle": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 31.78,
   "fgm": 144,
   "xfgm": 141.54,
   "fga": 292
  },
  "Justin Champagnie": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 12,
   "xfgm": 10.85,
   "fga": 20
  },
  "Justin Edwards": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.57,
   "fgm": 7,
   "xfgm": 6.4,
   "fga": 15
  },
  "Jusuf Nurkić": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 1.89,
   "fga": 4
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
   "gp": 18,
   "tpm": 36,
   "xtpm": 30.97,
   "fgm": 137,
   "xfgm": 128.32,
   "fga": 252
  },
  "Karlo Matković": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 19.0,
   "fgm": 42,
   "xfgm": 39.26,
   "fga": 85
  },
  "Kasparas Jakučionis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 21.2,
   "fgm": 48,
   "xfgm": 49.79,
   "fga": 107
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.92,
   "fgm": 12,
   "xfgm": 17.19,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 27.49,
   "fgm": 48,
   "xfgm": 62.32,
   "fga": 147
  },
  "Keegan Murray": {
   "gp": 11,
   "tpm": 12,
   "xtpm": 17.05,
   "fgm": 53,
   "xfgm": 53.52,
   "fga": 124
  },
  "Kel'el Ware": {
   "gp": 21,
   "tpm": 17,
   "xtpm": 19.76,
   "fgm": 81,
   "xfgm": 90.34,
   "fga": 170
  },
  "Keldon Johnson": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 14.26,
   "fgm": 61,
   "xfgm": 71.46,
   "fga": 139
  },
  "Kelly Oubre Jr.": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 25.97,
   "fgm": 81,
   "xfgm": 79.36,
   "fga": 166
  },
  "Kenrich Williams": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 25.06,
   "fgm": 63,
   "xfgm": 60.19,
   "fga": 132
  },
  "Kentavious Caldwell-Pope": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 23.38,
   "fgm": 46,
   "xfgm": 37.01,
   "fga": 94
  },
  "Keon Ellis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 16.94,
   "fgm": 28,
   "xfgm": 29.41,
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
   "xtpm": 27.97,
   "fgm": 137,
   "xfgm": 117.42,
   "fga": 269
  },
  "Kevin Huerter": {
   "gp": 18,
   "tpm": 25,
   "xtpm": 28.63,
   "fgm": 67,
   "xfgm": 67.95,
   "fga": 156
  },
  "Kevon Looney": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.25,
   "fga": 9
  },
  "Keyonte George": {
   "gp": 19,
   "tpm": 43,
   "xtpm": 44.73,
   "fgm": 126,
   "xfgm": 121.05,
   "fga": 288
  },
  "Khaman Maluach": {
   "gp": 18,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 56,
   "xfgm": 52.0,
   "fga": 88
  },
  "Khris Middleton": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 7.14,
   "fgm": 16,
   "xfgm": 14.93,
   "fga": 37
  },
  "Kingston Flemings": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 8.82,
   "fgm": 42,
   "xfgm": 42.03,
   "fga": 87
  },
  "Klay Thompson": {
   "gp": 17,
   "tpm": 63,
   "xtpm": 54.2,
   "fgm": 81,
   "xfgm": 72.4,
   "fga": 193
  },
  "Koa Peat": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 12,
   "xfgm": 10.79,
   "fga": 18
  },
  "Kobe Brown": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 4.25,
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
   "gp": 18,
   "tpm": 23,
   "xtpm": 23.31,
   "fgm": 42,
   "xfgm": 45.91,
   "fga": 108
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
   "gp": 18,
   "tpm": 12,
   "xtpm": 14.52,
   "fgm": 48,
   "xfgm": 50.39,
   "fga": 102
  },
  "Kris Murray": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 10.93,
   "fgm": 20,
   "xfgm": 23.05,
   "fga": 49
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
   "gp": 13,
   "tpm": 3,
   "xtpm": 4.96,
   "fgm": 22,
   "xfgm": 24.08,
   "fga": 49
  },
  "Kyle Kuzma": {
   "gp": 19,
   "tpm": 35,
   "xtpm": 36.88,
   "fgm": 88,
   "xfgm": 93.02,
   "fga": 200
  },
  "Kyrie Irving": {
   "gp": 15,
   "tpm": 48,
   "xtpm": 46.32,
   "fgm": 116,
   "xfgm": 110.28,
   "fga": 261
  },
  "Kyshawn George": {
   "gp": 20,
   "tpm": 50,
   "xtpm": 44.49,
   "fgm": 130,
   "xfgm": 125.79,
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
   "xtpm": 61.75,
   "fgm": 118,
   "xfgm": 120.88,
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
   "gp": 19,
   "tpm": 46,
   "xtpm": 35.72,
   "fgm": 75,
   "xfgm": 64.28,
   "fga": 150
  },
  "Larry Nance Jr.": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 14.32,
   "fgm": 28,
   "xfgm": 25.92,
   "fga": 59
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.75,
   "fgm": 44,
   "xfgm": 46.36,
   "fga": 113
  },
  "Lawson Lovering": {
   "gp": 3,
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
   "xfgm": 104.74,
   "fga": 211
  },
  "Leaky Black": {
   "gp": 14,
   "tpm": 17,
   "xtpm": 15.3,
   "fgm": 20,
   "xfgm": 20.76,
   "fga": 53
  },
  "Leonard Miller": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 10.28,
   "fgm": 26,
   "xfgm": 29.38,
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
   "gp": 18,
   "tpm": 29,
   "xtpm": 30.71,
   "fgm": 57,
   "xfgm": 68.44,
   "fga": 150
  },
  "Luka Dončić": {
   "gp": 17,
   "tpm": 78,
   "xtpm": 78.88,
   "fgm": 198,
   "xfgm": 176.72,
   "fga": 431
  },
  "Luka Garza": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 15.26,
   "fgm": 37,
   "xfgm": 38.8,
   "fga": 84
  },
  "Luke Kennard": {
   "gp": 17,
   "tpm": 31,
   "xtpm": 26.53,
   "fgm": 50,
   "xfgm": 38.55,
   "fga": 101
  },
  "Luke Kornet": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 30,
   "xfgm": 33.44,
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
   "gp": 17,
   "tpm": 18,
   "xtpm": 20.81,
   "fgm": 44,
   "xfgm": 48.86,
   "fga": 116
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
   "xfgm": 21.54,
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
   "gp": 19,
   "tpm": 21,
   "xtpm": 22.75,
   "fgm": 66,
   "xfgm": 66.19,
   "fga": 138
  },
  "Marvin Bagley III": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 3.55,
   "fgm": 38,
   "xfgm": 40.63,
   "fga": 75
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
   "xtpm": 39.71,
   "fgm": 99,
   "xfgm": 100.7,
   "fga": 215
  },
  "Matisse Thybulle": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 29.47,
   "fgm": 49,
   "xfgm": 44.86,
   "fga": 111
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
   "gp": 12,
   "tpm": 24,
   "xtpm": 24.38,
   "fgm": 32,
   "xfgm": 37.11,
   "fga": 91
  },
  "Meleek Thomas": {
   "gp": 16,
   "tpm": 37,
   "xtpm": 31.54,
   "fgm": 78,
   "xfgm": 72.76,
   "fga": 165
  },
  "Micah Peavy": {
   "gp": 14,
   "tpm": 9,
   "xtpm": 9.97,
   "fgm": 21,
   "xfgm": 28.78,
   "fga": 62
  },
  "Micah Potter": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 4.25,
   "fgm": 10,
   "xfgm": 8.42,
   "fga": 21
  },
  "Michael Porter Jr.": {
   "gp": 18,
   "tpm": 54,
   "xtpm": 50.09,
   "fgm": 112,
   "xfgm": 107.41,
   "fga": 248
  },
  "Mikal Bridges": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 24.29,
   "fgm": 70,
   "xfgm": 70.59,
   "fga": 160
  },
  "Mike Conley": {
   "gp": 6,
   "tpm": 10,
   "xtpm": 4.27,
   "fgm": 12,
   "xfgm": 7.09,
   "fga": 18
  },
  "Mikel Brown Jr.": {
   "gp": 15,
   "tpm": 31,
   "xtpm": 30.97,
   "fgm": 60,
   "xfgm": 68.05,
   "fga": 159
  },
  "Miles Bridges": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 33.65,
   "fgm": 95,
   "xfgm": 93.99,
   "fga": 203
  },
  "Miles McBride": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 24.47,
   "fgm": 37,
   "xfgm": 33.32,
   "fga": 86
  },
  "Mitchell Robinson": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 31.73,
   "fga": 49
  },
  "Mo Bamba": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 4.61,
   "fgm": 54,
   "xfgm": 45.57,
   "fga": 79
  },
  "Mohamed Diawara": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 6.03,
   "fgm": 7,
   "xfgm": 10.44,
   "fga": 24
  },
  "Morez Johnson Jr.": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 7.73,
   "fgm": 44,
   "xfgm": 53.12,
   "fga": 103
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.32,
   "fgm": 56,
   "xfgm": 49.2,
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
   "xfgm": 58.98,
   "fga": 95
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.71,
   "fgm": 54,
   "xfgm": 58.01,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 6.4,
   "fgm": 11,
   "xfgm": 10.37,
   "fga": 24
  },
  "Naji Marshall": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 20.59,
   "fgm": 67,
   "xfgm": 69.09,
   "fga": 152
  },
  "Nate Ament": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 18.85,
   "fgm": 46,
   "xfgm": 52.79,
   "fga": 111
  },
  "Naz Reid": {
   "gp": 18,
   "tpm": 43,
   "xtpm": 45.62,
   "fgm": 122,
   "xfgm": 141.17,
   "fga": 315
  },
  "Neemias Queta": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 2.9,
   "fgm": 72,
   "xfgm": 70.19,
   "fga": 121
  },
  "Nic Claxton": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 31,
   "xfgm": 29.27,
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
   "gp": 18,
   "tpm": 63,
   "xtpm": 64.06,
   "fgm": 127,
   "xfgm": 137.47,
   "fga": 311
  },
  "Nikola Jokić": {
   "gp": 17,
   "tpm": 22,
   "xtpm": 24.64,
   "fgm": 159,
   "xfgm": 140.97,
   "fga": 306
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
   "xfgm": 4.34,
   "fga": 10
  },
  "Nikola Vučević": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.62,
   "fgm": 25,
   "xfgm": 23.69,
   "fga": 57
  },
  "Nique Clifford": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 7.79,
   "fgm": 26,
   "xfgm": 29.16,
   "fga": 62
  },
  "Noa Essengue": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 12.1,
   "fgm": 32,
   "xfgm": 36.69,
   "fga": 74
  },
  "Noah Clowney": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 23.86,
   "fgm": 49,
   "xfgm": 48.94,
   "fga": 111
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.41,
   "fgm": 69,
   "xfgm": 61.33,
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
   "xtpm": 30.98,
   "fgm": 86,
   "xfgm": 86.84,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 15,
   "tpm": 30,
   "xtpm": 33.11,
   "fgm": 71,
   "xfgm": 83.19,
   "fga": 177
  },
  "Obi Toppin": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 26.69,
   "fgm": 73,
   "xfgm": 71.39,
   "fga": 148
  },
  "Olivier-Maxence Prosper": {
   "gp": 14,
   "tpm": 6,
   "xtpm": 7.92,
   "fgm": 31,
   "xfgm": 32.92,
   "fga": 63
  },
  "Onyeka Okongwu": {
   "gp": 18,
   "tpm": 31,
   "xtpm": 35.31,
   "fgm": 96,
   "xfgm": 93.39,
   "fga": 201
  },
  "Oscar Tshiebwe": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 14,
   "xfgm": 12.78,
   "fga": 20
  },
  "Oso Ighodaro": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 43,
   "xfgm": 41.33,
   "fga": 71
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
   "xtpm": 36.66,
   "fgm": 78,
   "xfgm": 80.42,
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
   "gp": 8,
   "tpm": 4,
   "xtpm": 4.27,
   "fgm": 14,
   "xfgm": 14.33,
   "fga": 29
  },
  "Paolo Banchero": {
   "gp": 2,
   "tpm": 3,
   "xtpm": 2.13,
   "fgm": 16,
   "xfgm": 10.78,
   "fga": 23
  },
  "Pascal Siakam": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 31.82,
   "fgm": 154,
   "xfgm": 149.86,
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
   "xfgm": 30.41,
   "fga": 64
  },
  "Paul George": {
   "gp": 16,
   "tpm": 54,
   "xtpm": 45.19,
   "fgm": 113,
   "xfgm": 104.69,
   "fga": 249
  },
  "Paul Reed": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 4.25,
   "fgm": 85,
   "xfgm": 80.27,
   "fga": 148
  },
  "Payton Pritchard": {
   "gp": 19,
   "tpm": 43,
   "xtpm": 45.06,
   "fgm": 83,
   "xfgm": 87.54,
   "fga": 216
  },
  "Pelle Larsson": {
   "gp": 15,
   "tpm": 21,
   "xtpm": 16.93,
   "fgm": 53,
   "xfgm": 50.99,
   "fga": 108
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
   "gp": 15,
   "tpm": 18,
   "xtpm": 22.07,
   "fgm": 59,
   "xfgm": 70.67,
   "fga": 148
  },
  "Precious Achiuwa": {
   "gp": 15,
   "tpm": 5,
   "xtpm": 4.96,
   "fgm": 60,
   "xfgm": 55.21,
   "fga": 109
  },
  "Quentin Grimes": {
   "gp": 17,
   "tpm": 31,
   "xtpm": 26.82,
   "fgm": 65,
   "xfgm": 63.55,
   "fga": 140
  },
  "Quenton Jackson": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 21.9,
   "fgm": 62,
   "xfgm": 61.95,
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
   "xtpm": 26.12,
   "fgm": 113,
   "xfgm": 117.93,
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
   "gp": 4,
   "tpm": 2,
   "xtpm": 2.48,
   "fgm": 7,
   "xfgm": 8.6,
   "fga": 19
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
   "xtpm": 36.0,
   "fgm": 54,
   "xfgm": 55.15,
   "fga": 140
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.88,
   "fgm": 5,
   "xfgm": 7.37,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 39.6,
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
   "gp": 11,
   "tpm": 6,
   "xtpm": 7.16,
   "fgm": 11,
   "xfgm": 11.56,
   "fga": 28
  },
  "Ronald Holland II": {
   "gp": 15,
   "tpm": 11,
   "xtpm": 12.82,
   "fgm": 28,
   "xfgm": 40.28,
   "fga": 84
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
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.05,
   "fgm": 54,
   "xfgm": 66.03,
   "fga": 106
  },
  "Rui Hachimura": {
   "gp": 16,
   "tpm": 36,
   "xtpm": 31.11,
   "fgm": 82,
   "xfgm": 84.69,
   "fga": 190
  },
  "Ryan Conwell": {
   "gp": 16,
   "tpm": 24,
   "xtpm": 24.81,
   "fgm": 37,
   "xfgm": 40.13,
   "fga": 98
  },
  "Ryan Dunn": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 11.47,
   "fgm": 30,
   "xfgm": 30.61,
   "fga": 65
  },
  "Ryan Kalkbrenner": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 30,
   "xfgm": 28.2,
   "fga": 44
  },
  "Ryan Nembhard": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 4,
   "xfgm": 3.36,
   "fga": 7
  },
  "Ryan Rollins": {
   "gp": 19,
   "tpm": 31,
   "xtpm": 32.56,
   "fgm": 77,
   "xfgm": 89.0,
   "fga": 196
  },
  "Saddiq Bey": {
   "gp": 20,
   "tpm": 43,
   "xtpm": 44.67,
   "fgm": 108,
   "xfgm": 111.67,
   "fga": 256
  },
  "Sam Hauser": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 36.48,
   "fgm": 54,
   "xfgm": 45.6,
   "fga": 121
  },
  "Sam Merrill": {
   "gp": 13,
   "tpm": 20,
   "xtpm": 23.03,
   "fgm": 31,
   "xfgm": 34.0,
   "fga": 84
  },
  "Sandro Mamukelashvili": {
   "gp": 19,
   "tpm": 22,
   "xtpm": 24.81,
   "fgm": 61,
   "xfgm": 66.96,
   "fga": 146
  },
  "Santi Aldama": {
   "gp": 10,
   "tpm": 8,
   "xtpm": 9.58,
   "fgm": 21,
   "xfgm": 21.24,
   "fga": 48
  },
  "Scoot Henderson": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 31.87,
   "fgm": 63,
   "xfgm": 77.7,
   "fga": 179
  },
  "Scottie Barnes": {
   "gp": 13,
   "tpm": 13,
   "xtpm": 15.63,
   "fgm": 132,
   "xfgm": 125.58,
   "fga": 265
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
   "xtpm": 44.34,
   "fgm": 219,
   "xfgm": 204.8,
   "fga": 456
  },
  "Sidy Cissoko": {
   "gp": 19,
   "tpm": 28,
   "xtpm": 27.82,
   "fgm": 50,
   "xfgm": 49.4,
   "fga": 113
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
   "xtpm": 25.67,
   "fgm": 36,
   "xfgm": 45.7,
   "fga": 106
  },
  "Spencer Jones": {
   "gp": 10,
   "tpm": 7,
   "xtpm": 6.81,
   "fgm": 14,
   "xfgm": 13.63,
   "fga": 30
  },
  "Stephen Curry": {
   "gp": 10,
   "tpm": 43,
   "xtpm": 33.15,
   "fgm": 80,
   "xfgm": 65.49,
   "fga": 160
  },
  "Stephon Castle": {
   "gp": 20,
   "tpm": 47,
   "xtpm": 42.69,
   "fgm": 125,
   "xfgm": 128.74,
   "fga": 285
  },
  "Steven Adams": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 12.55,
   "fga": 21
  },
  "Svi Mykhailiuk": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 31.15,
   "fgm": 50,
   "xfgm": 50.65,
   "fga": 127
  },
  "T.J. McConnell": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 27,
   "xfgm": 24.62,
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
   "xfgm": 86.71,
   "fga": 176
  },
  "Tarris Reed Jr.": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 8.93,
   "fga": 16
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
   "gp": 15,
   "tpm": 11,
   "xtpm": 10.67,
   "fgm": 42,
   "xfgm": 38.18,
   "fga": 77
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
   "gp": 17,
   "tpm": 22,
   "xtpm": 21.33,
   "fgm": 72,
   "xfgm": 73.98,
   "fga": 153
  },
  "Thomas Bryant": {
   "gp": 13,
   "tpm": 14,
   "xtpm": 11.67,
   "fgm": 34,
   "xfgm": 30.98,
   "fga": 65
  },
  "Tidjane Salaün": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 15.61,
   "fgm": 27,
   "xfgm": 27.72,
   "fga": 64
  },
  "Tim Hardaway Jr.": {
   "gp": 12,
   "tpm": 10,
   "xtpm": 15.17,
   "fgm": 16,
   "xfgm": 25.01,
   "fga": 62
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
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 4.63,
   "fga": 7
  },
  "Tony Bradley": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 7.63,
   "fga": 14
  },
  "Toumani Camara": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 44.76,
   "fgm": 79,
   "xfgm": 76.41,
   "fga": 181
  },
  "Trae Young": {
   "gp": 20,
   "tpm": 43,
   "xtpm": 44.06,
   "fgm": 92,
   "xfgm": 101.98,
   "fga": 246
  },
  "Trayce Jackson-Davis": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 15.18,
   "fga": 26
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
   "xfgm": 58.76,
   "fga": 146
  },
  "Tre Jones": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 8.49,
   "fgm": 78,
   "xfgm": 88.02,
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
   "gp": 7,
   "tpm": 2,
   "xtpm": 2.11,
   "fgm": 12,
   "xfgm": 13.56,
   "fga": 24
  },
  "Trevon Brazile": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 10.67,
   "fgm": 39,
   "xfgm": 34.01,
   "fga": 68
  },
  "Trey Lyles": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 22.1,
   "fgm": 42,
   "xfgm": 37.19,
   "fga": 88
  },
  "Trey Murphy III": {
   "gp": 12,
   "tpm": 27,
   "xtpm": 26.77,
   "fgm": 65,
   "xfgm": 63.14,
   "fga": 141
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
   "gp": 16,
   "tpm": 55,
   "xtpm": 46.8,
   "fgm": 85,
   "xfgm": 71.1,
   "fga": 177
  },
  "Ty Jerome": {
   "gp": 15,
   "tpm": 41,
   "xtpm": 39.79,
   "fgm": 129,
   "xfgm": 112.89,
   "fga": 274
  },
  "Tyler Herro": {
   "gp": 19,
   "tpm": 55,
   "xtpm": 49.02,
   "fgm": 144,
   "xfgm": 139.97,
   "fga": 311
  },
  "Tyler Kolek": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 11.65,
   "fgm": 23,
   "xfgm": 27.04,
   "fga": 61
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
   "xtpm": 46.89,
   "fgm": 165,
   "xfgm": 159.26,
   "fga": 342
  },
  "Tyrese Proctor": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 23.33,
   "fgm": 58,
   "xfgm": 51.98,
   "fga": 120
  },
  "Tyus Jones": {
   "gp": 16,
   "tpm": 4,
   "xtpm": 6.33,
   "fgm": 12,
   "xfgm": 16.11,
   "fga": 38
  },
  "VJ Edgecombe": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 32.57,
   "fgm": 106,
   "xfgm": 108.45,
   "fga": 228
  },
  "Victor Wembanyama": {
   "gp": 19,
   "tpm": 40,
   "xtpm": 43.99,
   "fgm": 218,
   "xfgm": 204.27,
   "fga": 408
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
   "gp": 18,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 102,
   "xfgm": 95.72,
   "fga": 153
  },
  "Walter Clayton Jr.": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 21.86,
   "fgm": 48,
   "xfgm": 46.62,
   "fga": 109
  },
  "Wendell Carter Jr.": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 16.76,
   "fgm": 82,
   "xfgm": 71.95,
   "fga": 146
  },
  "Will Richard": {
   "gp": 18,
   "tpm": 18,
   "xtpm": 18.13,
   "fgm": 45,
   "xfgm": 44.53,
   "fga": 96
  },
  "Will Riley": {
   "gp": 17,
   "tpm": 5,
   "xtpm": 6.4,
   "fgm": 19,
   "xfgm": 19.72,
   "fga": 41
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.51,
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
   "gp": 19,
   "tpm": 34,
   "xtpm": 34.22,
   "fgm": 123,
   "xfgm": 128.26,
   "fga": 273
  },
  "Yves Missi": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 25.31,
   "fga": 43
  },
  "Zaccharie Risacher": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 22.94,
   "fgm": 71,
   "xfgm": 74.49,
   "fga": 153
  },
  "Zach Collins": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.38,
   "fgm": 17,
   "xfgm": 23.26,
   "fga": 47
  },
  "Zach Edey": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 54,
   "xfgm": 50.06,
   "fga": 88
  },
  "Zach LaVine": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 37.75,
   "fgm": 112,
   "xfgm": 97.78,
   "fga": 226
  },
  "Zeke Nnaji": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.86,
   "fga": 4
  },
  "Ziaire Williams": {
   "gp": 16,
   "tpm": 24,
   "xtpm": 20.88,
   "fgm": 49,
   "xfgm": 42.17,
   "fga": 94
  },
  "Zion Williamson": {
   "gp": 18,
   "tpm": 6,
   "xtpm": 5.29,
   "fgm": 145,
   "xfgm": 145.18,
   "fga": 245
  },
  "Zuby Ejiofor": {
   "gp": 12,
   "tpm": 7,
   "xtpm": 6.73,
   "fgm": 21,
   "xfgm": 22.82,
   "fga": 44
  },
  "Zyon Pullin": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 3,
   "xfgm": 2.07,
   "fga": 5
  }
 }
};
