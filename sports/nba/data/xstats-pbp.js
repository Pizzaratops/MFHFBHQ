// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-01 · Saison 2026-27 · Stand 2026-11-30
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Tue, 01 Dec 2026 11:46:16 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-11-30",
  "players": 484,
  "games": 303,
  "shots": 53182,
  "assetUpdated": "Tue, 01 Dec 2026 11:46:16 GMT",
  "zoneRates": {
   "C3": 0.37,
   "AB3": 0.3523,
   "RA": 0.6608,
   "PAINT": 0.4385,
   "MID": 0.4036
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 17,
   "tpm": 18,
   "xtpm": 22.67,
   "fgm": 103,
   "xfgm": 121.74,
   "fga": 249
  },
  "AJ Green": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 29.42,
   "fgm": 40,
   "xfgm": 33.85,
   "fga": 93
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
   "gp": 18,
   "tpm": 17,
   "xtpm": 23.82,
   "fgm": 70,
   "xfgm": 80.23,
   "fga": 163
  },
  "Aaron Nesmith": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 31.34,
   "fgm": 60,
   "xfgm": 75.15,
   "fga": 168
  },
  "Aaron Wiggins": {
   "gp": 19,
   "tpm": 53,
   "xtpm": 45.67,
   "fgm": 101,
   "xfgm": 91.31,
   "fga": 219
  },
  "Ace Bailey": {
   "gp": 21,
   "tpm": 34,
   "xtpm": 42.66,
   "fgm": 113,
   "xfgm": 111.05,
   "fga": 251
  },
  "Aday Mara": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 65.63,
   "fga": 111
  },
  "Adem Bona": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 14,
   "xfgm": 20.1,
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
   "gp": 19,
   "tpm": 20,
   "xtpm": 22.02,
   "fgm": 132,
   "xfgm": 131.88,
   "fga": 270
  },
  "Al Horford": {
   "gp": 17,
   "tpm": 14,
   "xtpm": 18.41,
   "fgm": 26,
   "xfgm": 32.91,
   "fga": 81
  },
  "Alex Caruso": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 19.45,
   "fgm": 41,
   "xfgm": 37.19,
   "fga": 87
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
   "xfgm": 8.69,
   "fga": 18
  },
  "Alex Sarr": {
   "gp": 20,
   "tpm": 24,
   "xtpm": 24.8,
   "fgm": 83,
   "xfgm": 75.66,
   "fga": 159
  },
  "Alijah Martin": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 9.99,
   "fgm": 29,
   "xfgm": 23.64,
   "fga": 50
  },
  "Allen Graves": {
   "gp": 19,
   "tpm": 17,
   "xtpm": 18.13,
   "fgm": 39,
   "xfgm": 39.39,
   "fga": 88
  },
  "Alperen Sengun": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 14.88,
   "fgm": 158,
   "xfgm": 150.67,
   "fga": 282
  },
  "Alpha Diallo": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.78,
   "fgm": 4,
   "xfgm": 5.52,
   "fga": 11
  },
  "Amen Thompson": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 7.17,
   "fgm": 133,
   "xfgm": 129.36,
   "fga": 230
  },
  "Andre Drummond": {
   "gp": 18,
   "tpm": 2,
   "xtpm": 1.41,
   "fgm": 29,
   "xfgm": 41.91,
   "fga": 69
  },
  "Andrew Nembhard": {
   "gp": 16,
   "tpm": 34,
   "xtpm": 30.38,
   "fgm": 84,
   "xfgm": 87.36,
   "fga": 202
  },
  "Andrew Wiggins": {
   "gp": 19,
   "tpm": 23,
   "xtpm": 25.61,
   "fgm": 62,
   "xfgm": 61.4,
   "fga": 141
  },
  "Anfernee Simons": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 44.18,
   "fgm": 80,
   "xfgm": 72.92,
   "fga": 180
  },
  "Anthony Black": {
   "gp": 15,
   "tpm": 27,
   "xtpm": 24.5,
   "fgm": 75,
   "xfgm": 76.68,
   "fga": 171
  },
  "Anthony Davis": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 14.83,
   "fgm": 173,
   "xfgm": 163.94,
   "fga": 326
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.92,
   "fgm": 50,
   "xfgm": 46.47,
   "fga": 104
  },
  "Anthony Gill": {
   "gp": 8,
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
   "xfgm": 7.26,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 88,
   "xfgm": 92.71,
   "fga": 162
  },
  "Austin Reaves": {
   "gp": 15,
   "tpm": 38,
   "xtpm": 32.18,
   "fgm": 116,
   "xfgm": 102.92,
   "fga": 236
  },
  "Ayo Dosunmu": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 38.07,
   "fgm": 157,
   "xfgm": 145.86,
   "fga": 294
  },
  "Baba Miller": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 2.84,
   "fgm": 16,
   "xfgm": 14.27,
   "fga": 28
  },
  "Bam Adebayo": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 21.37,
   "fgm": 127,
   "xfgm": 116.12,
   "fga": 241
  },
  "Baylor Scheierman": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 25.24,
   "fgm": 45,
   "xfgm": 44.13,
   "fga": 110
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
   "xfgm": 1.37,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.55,
   "fgm": 23,
   "xfgm": 30.86,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 21,
   "tpm": 39,
   "xtpm": 30.09,
   "fgm": 59,
   "xfgm": 51.93,
   "fga": 125
  },
  "Bilal Coulibaly": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 20.75,
   "fgm": 52,
   "xfgm": 55.82,
   "fga": 116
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
   "gp": 19,
   "tpm": 24,
   "xtpm": 27.46,
   "fgm": 54,
   "xfgm": 59.17,
   "fga": 139
  },
  "Bogdan Bogdanović": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 18.53,
   "fgm": 33,
   "xfgm": 27.9,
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
   "xtpm": 36.41,
   "fgm": 74,
   "xfgm": 69.16,
   "fga": 163
  },
  "Braden Smith": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 6.02,
   "fgm": 23,
   "xfgm": 24.6,
   "fga": 55
  },
  "Branden Carlson": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 5.02,
   "fgm": 11,
   "xfgm": 12.69,
   "fga": 27
  },
  "Brandin Podziemski": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 45.38,
   "fgm": 101,
   "xfgm": 91.53,
   "fga": 221
  },
  "Brandon Ingram": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 7.45,
   "fgm": 22,
   "xfgm": 27.64,
   "fga": 65
  },
  "Brandon Miller": {
   "gp": 17,
   "tpm": 48,
   "xtpm": 59.77,
   "fgm": 119,
   "xfgm": 138.97,
   "fga": 330
  },
  "Brandon Williams": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 10.25,
   "fgm": 44,
   "xfgm": 50.02,
   "fga": 108
  },
  "Brayden Burries": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 28.34,
   "fgm": 90,
   "xfgm": 90.19,
   "fga": 199
  },
  "Brice Sensabaugh": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 31.85,
   "fgm": 85,
   "xfgm": 73.28,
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
   "xtpm": 27.21,
   "fgm": 104,
   "xfgm": 89.18,
   "fga": 194
  },
  "Brooks Barnhizer": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 7,
   "xfgm": 7.32,
   "fga": 13
  },
  "Bruce Thornton": {
   "gp": 12,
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
   "xfgm": 15.7,
   "fga": 29
  },
  "Bryce McGowens": {
   "gp": 10,
   "tpm": 6,
   "xtpm": 5.34,
   "fgm": 14,
   "xfgm": 13.47,
   "fga": 30
  },
  "Bub Carrington": {
   "gp": 19,
   "tpm": 21,
   "xtpm": 17.74,
   "fgm": 25,
   "xfgm": 26.9,
   "fga": 69
  },
  "Buddy Hield": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 34.19,
   "fgm": 69,
   "xfgm": 59.36,
   "fga": 139
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.03,
   "fgm": 74,
   "xfgm": 75.21,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.52,
   "fgm": 128,
   "xfgm": 125.08,
   "fga": 274
  },
  "Caleb Love": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 2.47,
   "fgm": 1,
   "xfgm": 2.9,
   "fga": 8
  },
  "Caleb Martin": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 14.59,
   "fgm": 37,
   "xfgm": 31.53,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.19,
   "fgm": 68,
   "xfgm": 75.2,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 4,
   "xfgm": 7.81,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 21,
   "tpm": 41,
   "xtpm": 28.96,
   "fgm": 87,
   "xfgm": 66.25,
   "fga": 162
  },
  "Cam Whitmore": {
   "gp": 3,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 6,
   "xfgm": 5.15,
   "fga": 10
  },
  "Cameron Boozer": {
   "gp": 16,
   "tpm": 29,
   "xtpm": 31.79,
   "fgm": 88,
   "xfgm": 97.72,
   "fga": 211
  },
  "Cameron Carr": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.58,
   "fgm": 8,
   "xfgm": 8.06,
   "fga": 19
  },
  "Cameron Johnson": {
   "gp": 16,
   "tpm": 32,
   "xtpm": 33.05,
   "fgm": 75,
   "xfgm": 74.66,
   "fga": 169
  },
  "Caris LeVert": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 8.89,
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
   "gp": 21,
   "tpm": 22,
   "xtpm": 22.86,
   "fgm": 30,
   "xfgm": 33.17,
   "fga": 81
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 8,
   "xfgm": 9.28,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 20,
   "tpm": 45,
   "xtpm": 39.56,
   "fgm": 112,
   "xfgm": 106.7,
   "fga": 240
  },
  "Chaney Johnson": {
   "gp": 15,
   "tpm": 8,
   "xtpm": 9.28,
   "fgm": 21,
   "xfgm": 27.21,
   "fga": 58
  },
  "Charles Bassey": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 71,
   "xfgm": 59.95,
   "fga": 106
  },
  "Chaz Lanier": {
   "gp": 10,
   "tpm": 11,
   "xtpm": 8.53,
   "fgm": 15,
   "xfgm": 11.75,
   "fga": 30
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
   "gp": 10,
   "tpm": 2,
   "xtpm": 3.93,
   "fgm": 11,
   "xfgm": 12.95,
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
   "xtpm": 8.16,
   "fgm": 10,
   "xfgm": 10.35,
   "fga": 27
  },
  "Christian Anderson": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 24.06,
   "fgm": 45,
   "xfgm": 41.97,
   "fga": 103
  },
  "Christian Braun": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 30.65,
   "fgm": 96,
   "xfgm": 91.22,
   "fga": 188
  },
  "Clint Capela": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 10.13,
   "fga": 16
  },
  "Coby White": {
   "gp": 12,
   "tpm": 25,
   "xtpm": 28.59,
   "fgm": 68,
   "xfgm": 74.53,
   "fga": 165
  },
  "Cody Williams": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.06,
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
   "xtpm": 41.69,
   "fgm": 69,
   "xfgm": 66.1,
   "fga": 167
  },
  "Collin Murray-Boyles": {
   "gp": 17,
   "tpm": 8,
   "xtpm": 10.64,
   "fgm": 62,
   "xfgm": 69.05,
   "fga": 131
  },
  "Collin Sexton": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 24.17,
   "fgm": 72,
   "xfgm": 78.73,
   "fga": 168
  },
  "Cooper Flagg": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 33.22,
   "fgm": 157,
   "xfgm": 154.66,
   "fga": 331
  },
  "Corey Kispert": {
   "gp": 12,
   "tpm": 22,
   "xtpm": 17.3,
   "fgm": 40,
   "xfgm": 32.26,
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
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.76,
   "fgm": 1,
   "xfgm": 1.76,
   "fga": 5
  },
  "Daeqwon Plowden": {
   "gp": 13,
   "tpm": 8,
   "xtpm": 8.14,
   "fgm": 14,
   "xfgm": 13.63,
   "fga": 33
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
   "xtpm": 57.88,
   "fgm": 106,
   "xfgm": 114.14,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 20,
   "tpm": 2,
   "xtpm": 0.72,
   "fgm": 70,
   "xfgm": 59.14,
   "fga": 102
  },
  "Daniss Jenkins": {
   "gp": 20,
   "tpm": 39,
   "xtpm": 36.23,
   "fgm": 96,
   "xfgm": 96.68,
   "fga": 225
  },
  "Danny Wolf": {
   "gp": 15,
   "tpm": 28,
   "xtpm": 20.27,
   "fgm": 41,
   "xfgm": 43.38,
   "fga": 96
  },
  "Darius Acuff Jr.": {
   "gp": 20,
   "tpm": 57,
   "xtpm": 63.82,
   "fgm": 186,
   "xfgm": 192.78,
   "fga": 451
  },
  "Darius Garland": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 45.83,
   "fgm": 133,
   "xfgm": 122.35,
   "fga": 287
  },
  "Darryn Peterson": {
   "gp": 21,
   "tpm": 38,
   "xtpm": 43.1,
   "fgm": 120,
   "xfgm": 126.55,
   "fga": 296
  },
  "David Jones Garcia": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 4.54,
   "fga": 10
  },
  "Davion Mitchell": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 35.78,
   "fgm": 116,
   "xfgm": 106.31,
   "fga": 226
  },
  "Day'Ron Sharpe": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 7.17,
   "fgm": 76,
   "xfgm": 77.17,
   "fga": 132
  },
  "De'Aaron Fox": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 22.04,
   "fgm": 77,
   "xfgm": 79.25,
   "fga": 171
  },
  "De'Andre Hunter": {
   "gp": 18,
   "tpm": 35,
   "xtpm": 32.96,
   "fgm": 87,
   "xfgm": 85.72,
   "fga": 201
  },
  "De'Anthony Melton": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 40.44,
   "fgm": 61,
   "xfgm": 66.34,
   "fga": 165
  },
  "DeAndre Jordan": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.27,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 6.83,
   "fgm": 54,
   "xfgm": 60.13,
   "fga": 137
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.18,
   "fgm": 24,
   "xfgm": 25.81,
   "fga": 59
  },
  "Deandre Ayton": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 35,
   "xfgm": 31.87,
   "fga": 53
  },
  "Dejounte Murray": {
   "gp": 9,
   "tpm": 8,
   "xtpm": 9.64,
   "fgm": 44,
   "xfgm": 50.52,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 18,
   "tpm": 39,
   "xtpm": 34.96,
   "fgm": 145,
   "xfgm": 141.8,
   "fga": 286
  },
  "Dennis Schröder": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 12.4,
   "fgm": 32,
   "xfgm": 41.77,
   "fga": 88
  },
  "Derik Queen": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 11.34,
   "fgm": 94,
   "xfgm": 99.84,
   "fga": 189
  },
  "Derrick Jones Jr.": {
   "gp": 18,
   "tpm": 28,
   "xtpm": 23.45,
   "fgm": 67,
   "xfgm": 63.39,
   "fga": 133
  },
  "Derrick White": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 40.67,
   "fgm": 93,
   "xfgm": 95.85,
   "fga": 227
  },
  "Desmond Bane": {
   "gp": 18,
   "tpm": 72,
   "xtpm": 60.58,
   "fgm": 112,
   "xfgm": 103.12,
   "fga": 257
  },
  "Devin Booker": {
   "gp": 19,
   "tpm": 39,
   "xtpm": 39.49,
   "fgm": 160,
   "xfgm": 146.31,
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
   "gp": 20,
   "tpm": 36,
   "xtpm": 35.79,
   "fgm": 78,
   "xfgm": 84.97,
   "fga": 199
  },
  "Dillon Brooks": {
   "gp": 19,
   "tpm": 36,
   "xtpm": 31.11,
   "fgm": 107,
   "xfgm": 105.24,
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
   "gp": 19,
   "tpm": 5,
   "xtpm": 4.95,
   "fgm": 106,
   "xfgm": 92.92,
   "fga": 171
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
   "gp": 20,
   "tpm": 20,
   "xtpm": 17.28,
   "fgm": 90,
   "xfgm": 85.7,
   "fga": 160
  },
  "Donovan Mitchell": {
   "gp": 19,
   "tpm": 47,
   "xtpm": 48.0,
   "fgm": 170,
   "xfgm": 160.19,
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
   "xtpm": 11.7,
   "fgm": 25,
   "xfgm": 30.06,
   "fga": 66
  },
  "Dru Smith": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 2.84,
   "fgm": 4,
   "xfgm": 5.03,
   "fga": 12
  },
  "Duncan Robinson": {
   "gp": 13,
   "tpm": 49,
   "xtpm": 41.04,
   "fgm": 65,
   "xfgm": 57.82,
   "fga": 148
  },
  "Duop Reath": {
   "gp": 6,
   "tpm": 3,
   "xtpm": 2.84,
   "fgm": 7,
   "xfgm": 5.48,
   "fga": 12
  },
  "Dylan Cardwell": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 21.47,
   "fga": 37
  },
  "Dylan Harper": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 20.84,
   "fgm": 122,
   "xfgm": 118.53,
   "fga": 238
  },
  "Dyson Daniels": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.01,
   "fgm": 79,
   "xfgm": 85.08,
   "fga": 164
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 6.34,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 14,
   "tpm": 26,
   "xtpm": 30.75,
   "fgm": 48,
   "xfgm": 58.56,
   "fga": 134
  },
  "Elijah Harkless": {
   "gp": 8,
   "tpm": 5,
   "xtpm": 3.56,
   "fgm": 8,
   "xfgm": 12.91,
   "fga": 27
  },
  "Emanuel Sharp": {
   "gp": 20,
   "tpm": 24,
   "xtpm": 24.73,
   "fgm": 35,
   "xfgm": 37.06,
   "fga": 97
  },
  "Evan Mobley": {
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.96,
   "fgm": 76,
   "xfgm": 69.0,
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
   "xtpm": 31.9,
   "fgm": 175,
   "xfgm": 177.09,
   "fga": 372
  },
  "Fred VanVleet": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 45.18,
   "fgm": 86,
   "xfgm": 77.39,
   "fga": 198
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.03,
   "fgm": 27,
   "xfgm": 33.42,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 3,
   "tpm": 4,
   "xtpm": 3.54,
   "fgm": 5,
   "xfgm": 5.73,
   "fga": 15
  },
  "Gary Payton II": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 10.67,
   "fgm": 38,
   "xfgm": 37.29,
   "fga": 76
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.27,
   "fgm": 15,
   "xfgm": 18.67,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 29.17,
   "fgm": 52,
   "xfgm": 53.92,
   "fga": 131
  },
  "Giannis Antetokounmpo": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 13.39,
   "fgm": 196,
   "xfgm": 179.38,
   "fga": 329
  },
  "Goga Bitadze": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 31,
   "xfgm": 29.5,
   "fga": 47
  },
  "Gradey Dick": {
   "gp": 16,
   "tpm": 12,
   "xtpm": 8.9,
   "fgm": 42,
   "xfgm": 42.42,
   "fga": 82
  },
  "Graham Ike": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 20,
   "xfgm": 22.77,
   "fga": 44
  },
  "Grant Nelson": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 4,
   "xfgm": 4.85,
   "fga": 9
  },
  "Grant Williams": {
   "gp": 6,
   "tpm": 10,
   "xtpm": 10.71,
   "fgm": 18,
   "xfgm": 17.17,
   "fga": 42
  },
  "Grayson Allen": {
   "gp": 15,
   "tpm": 49,
   "xtpm": 37.41,
   "fgm": 64,
   "xfgm": 55.21,
   "fga": 141
  },
  "Gui Santos": {
   "gp": 17,
   "tpm": 12,
   "xtpm": 12.79,
   "fgm": 43,
   "xfgm": 45.33,
   "fga": 94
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
   "gp": 20,
   "tpm": 20,
   "xtpm": 18.13,
   "fgm": 33,
   "xfgm": 34.84,
   "fga": 80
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
   "xtpm": 24.13,
   "fgm": 51,
   "xfgm": 69.07,
   "fga": 148
  },
  "Hugo González": {
   "gp": 21,
   "tpm": 12,
   "xtpm": 16.51,
   "fgm": 31,
   "xfgm": 33.67,
   "fga": 74
  },
  "Immanuel Quickley": {
   "gp": 17,
   "tpm": 46,
   "xtpm": 46.38,
   "fgm": 104,
   "xfgm": 99.96,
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
   "xtpm": 22.18,
   "fgm": 45,
   "xfgm": 51.68,
   "fga": 108
  },
  "Isaiah Collier": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 6.01,
   "fgm": 35,
   "xfgm": 37.24,
   "fga": 79
  },
  "Isaiah Crawford": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 3.93,
   "fgm": 11,
   "xfgm": 8.77,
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
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.72,
   "fgm": 72,
   "xfgm": 75.78,
   "fga": 138
  },
  "Isaiah Jackson": {
   "gp": 18,
   "tpm": 3,
   "xtpm": 2.47,
   "fgm": 59,
   "xfgm": 56.17,
   "fga": 97
  },
  "Isaiah Joe": {
   "gp": 10,
   "tpm": 28,
   "xtpm": 25.82,
   "fgm": 47,
   "xfgm": 39.71,
   "fga": 102
  },
  "Isaiah Stewart": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 13.49,
   "fgm": 65,
   "xfgm": 55.44,
   "fga": 111
  },
  "Ivica Zubac": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 67,
   "xfgm": 75.92,
   "fga": 126
  },
  "Ja Morant": {
   "gp": 5,
   "tpm": 8,
   "xtpm": 7.08,
   "fgm": 35,
   "xfgm": 30.78,
   "fga": 65
  },
  "Ja'Kobe Walter": {
   "gp": 19,
   "tpm": 45,
   "xtpm": 47.38,
   "fgm": 73,
   "xfgm": 77.39,
   "fga": 189
  },
  "Ja'Kobi Gillespie": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.82,
   "fgm": 3,
   "xfgm": 4.14,
   "fga": 10
  },
  "Jabari Smith Jr.": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 43.19,
   "fgm": 116,
   "xfgm": 105.73,
   "fga": 239
  },
  "Jabari Walker": {
   "gp": 17,
   "tpm": 10,
   "xtpm": 11.38,
   "fgm": 44,
   "xfgm": 43.53,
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
   "xtpm": 3.88,
   "fgm": 2,
   "xfgm": 4.72,
   "fga": 13
  },
  "Jaden McDaniels": {
   "gp": 21,
   "tpm": 34,
   "xtpm": 32.64,
   "fgm": 154,
   "xfgm": 135.57,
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
   "xtpm": 31.04,
   "fgm": 106,
   "xfgm": 108.6,
   "fga": 227
  },
  "Jake LaRavia": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 16.73,
   "fgm": 47,
   "xfgm": 50.56,
   "fga": 103
  },
  "Jakob Poeltl": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 64,
   "xfgm": 61.95,
   "fga": 110
  },
  "Jalen Brunson": {
   "gp": 20,
   "tpm": 56,
   "xtpm": 52.26,
   "fgm": 177,
   "xfgm": 181.27,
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
   "xtpm": 27.97,
   "fgm": 92,
   "xfgm": 103.05,
   "fga": 219
  },
  "Jalen Johnson": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 23.29,
   "fgm": 116,
   "xfgm": 127.75,
   "fga": 254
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
   "gp": 18,
   "tpm": 7,
   "xtpm": 7.79,
   "fgm": 28,
   "xfgm": 28.33,
   "fga": 56
  },
  "Jalen Smith": {
   "gp": 16,
   "tpm": 33,
   "xtpm": 29.86,
   "fgm": 83,
   "xfgm": 74.84,
   "fga": 157
  },
  "Jalen Suggs": {
   "gp": 11,
   "tpm": 16,
   "xtpm": 18.11,
   "fgm": 36,
   "xfgm": 44.44,
   "fga": 103
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.17,
   "fgm": 15,
   "xfgm": 19.15,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 14.25,
   "fgm": 25,
   "xfgm": 25.41,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 18,
   "tpm": 55,
   "xtpm": 44.21,
   "fgm": 154,
   "xfgm": 136.58,
   "fga": 309
  },
  "Jamal Shead": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 21.95,
   "fgm": 50,
   "xfgm": 58.64,
   "fga": 131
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
   "gp": 19,
   "tpm": 52,
   "xtpm": 48.39,
   "fgm": 102,
   "xfgm": 110.8,
   "fga": 253
  },
  "James Wiseman": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 15,
   "xfgm": 14.93,
   "fga": 25
  },
  "Jamison Battle": {
   "gp": 19,
   "tpm": 37,
   "xtpm": 31.6,
   "fgm": 60,
   "xfgm": 51.29,
   "fga": 124
  },
  "Jarace Walker": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.19,
   "fgm": 36,
   "xfgm": 47.76,
   "fga": 106
  },
  "Jared McCain": {
   "gp": 21,
   "tpm": 45,
   "xtpm": 52.54,
   "fgm": 109,
   "xfgm": 116.53,
   "fga": 267
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.97,
   "fgm": 22,
   "xfgm": 20.12,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.19,
   "fgm": 16,
   "xfgm": 20.78,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 16,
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
   "xfgm": 82.17,
   "fga": 137
  },
  "Jase Richardson": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 12.84,
   "fgm": 26,
   "xfgm": 35.62,
   "fga": 81
  },
  "Javon Small": {
   "gp": 13,
   "tpm": 17,
   "xtpm": 15.91,
   "fgm": 40,
   "xfgm": 45.28,
   "fga": 101
  },
  "Javonte Green": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 28.73,
   "fgm": 50,
   "xfgm": 50.67,
   "fga": 117
  },
  "Jaxson Hayes": {
   "gp": 17,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 58,
   "xfgm": 51.56,
   "fga": 92
  },
  "Jay Huff": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 16.72,
   "fgm": 44,
   "xfgm": 38.73,
   "fga": 83
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.26,
   "fgm": 127,
   "xfgm": 122.95,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.02,
   "fgm": 18,
   "xfgm": 18.43,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 21,
   "tpm": 43,
   "xtpm": 35.35,
   "fgm": 84,
   "xfgm": 70.79,
   "fga": 166
  },
  "Jaylin Sellers": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 6.75,
   "fgm": 12,
   "xfgm": 11.73,
   "fga": 28
  },
  "Jaylin Williams": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 10.73,
   "fgm": 8,
   "xfgm": 14.87,
   "fga": 37
  },
  "Jaylon Tyson": {
   "gp": 11,
   "tpm": 15,
   "xtpm": 18.51,
   "fgm": 32,
   "xfgm": 37.07,
   "fga": 84
  },
  "Jayson Kent": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 9.28,
   "fgm": 14,
   "xfgm": 16.91,
   "fga": 39
  },
  "Jayson Tatum": {
   "gp": 19,
   "tpm": 51,
   "xtpm": 55.8,
   "fgm": 162,
   "xfgm": 172.22,
   "fga": 380
  },
  "Jerami Grant": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 20.45,
   "fgm": 55,
   "xfgm": 53.44,
   "fga": 117
  },
  "Jeremiah Fears": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 32.85,
   "fgm": 130,
   "xfgm": 154.09,
   "fga": 314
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
   "gp": 8,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 5,
   "xfgm": 4.69,
   "fga": 12
  },
  "Jevon Carter": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 20.94,
   "fgm": 29,
   "xfgm": 26.51,
   "fga": 71
  },
  "Joan Beringer": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 36.32,
   "fga": 58
  },
  "Jock Landale": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 7.84,
   "fgm": 22,
   "xfgm": 23.43,
   "fga": 48
  },
  "Joel Embiid": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 15.87,
   "fgm": 93,
   "xfgm": 111.82,
   "fga": 234
  },
  "John Collins": {
   "gp": 20,
   "tpm": 32,
   "xtpm": 24.98,
   "fgm": 88,
   "xfgm": 85.45,
   "fga": 175
  },
  "John Tonje": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 2.84,
   "fgm": 4,
   "xfgm": 5.7,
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
   "xtpm": 29.21,
   "fgm": 96,
   "xfgm": 105.58,
   "fga": 213
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.17,
   "fgm": 6,
   "xfgm": 8.55,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 4.98,
   "fgm": 27,
   "xfgm": 27.37,
   "fga": 55
  },
  "Jordan Goodwin": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 26.62,
   "fgm": 47,
   "xfgm": 45.38,
   "fga": 110
  },
  "Jordan Hawkins": {
   "gp": 11,
   "tpm": 12,
   "xtpm": 14.2,
   "fgm": 25,
   "xfgm": 23.47,
   "fga": 59
  },
  "Jordan McLaughlin": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 6.08,
   "fgm": 15,
   "xfgm": 19.49,
   "fga": 41
  },
  "Jordan Poole": {
   "gp": 16,
   "tpm": 31,
   "xtpm": 26.84,
   "fgm": 54,
   "xfgm": 56.73,
   "fga": 129
  },
  "Jordan Walsh": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 16.82,
   "fgm": 35,
   "xfgm": 36.79,
   "fga": 79
  },
  "Jose Alvarado": {
   "gp": 13,
   "tpm": 14,
   "xtpm": 11.36,
   "fgm": 23,
   "xfgm": 21.25,
   "fga": 51
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.21,
   "fgm": 13,
   "xfgm": 17.72,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 18,
   "tpm": 19,
   "xtpm": 23.66,
   "fgm": 74,
   "xfgm": 84.18,
   "fga": 175
  },
  "Josh Green": {
   "gp": 19,
   "tpm": 16,
   "xtpm": 16.08,
   "fgm": 31,
   "xfgm": 31.77,
   "fga": 75
  },
  "Josh Hart": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 25.54,
   "fgm": 44,
   "xfgm": 57.01,
   "fga": 128
  },
  "Josh Minott": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 8.86,
   "fgm": 12,
   "xfgm": 13.26,
   "fga": 32
  },
  "Josh Okogie": {
   "gp": 20,
   "tpm": 12,
   "xtpm": 15.04,
   "fgm": 24,
   "xfgm": 31.92,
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
   "xtpm": 41.87,
   "fgm": 96,
   "xfgm": 92.96,
   "fga": 210
  },
  "Julian Champagnie": {
   "gp": 22,
   "tpm": 64,
   "xtpm": 54.62,
   "fgm": 87,
   "xfgm": 74.6,
   "fga": 189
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
   "gp": 3,
   "tpm": 6,
   "xtpm": 5.34,
   "fgm": 9,
   "xfgm": 9.25,
   "fga": 23
  },
  "Julius Randle": {
   "gp": 20,
   "tpm": 35,
   "xtpm": 35.04,
   "fgm": 150,
   "xfgm": 148.06,
   "fga": 307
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
   "xtpm": 3.58,
   "fgm": 7,
   "xfgm": 6.4,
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
   "xtpm": 34.56,
   "fgm": 147,
   "xfgm": 139.99,
   "fga": 276
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.38,
   "fgm": 42,
   "xfgm": 40.07,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 21.24,
   "fgm": 48,
   "xfgm": 49.82,
   "fga": 107
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.93,
   "fgm": 12,
   "xfgm": 17.18,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 28.61,
   "fgm": 49,
   "xfgm": 63.85,
   "fga": 151
  },
  "Keegan Murray": {
   "gp": 13,
   "tpm": 13,
   "xtpm": 18.85,
   "fgm": 58,
   "xfgm": 60.52,
   "fga": 139
  },
  "Kel'el Ware": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.86,
   "fgm": 88,
   "xfgm": 97.57,
   "fga": 183
  },
  "Keldon Johnson": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 16.05,
   "fgm": 69,
   "xfgm": 79.62,
   "fga": 155
  },
  "Kelly Oubre Jr.": {
   "gp": 18,
   "tpm": 22,
   "xtpm": 26.02,
   "fgm": 81,
   "xfgm": 79.4,
   "fga": 166
  },
  "Kenrich Williams": {
   "gp": 21,
   "tpm": 32,
   "xtpm": 26.88,
   "fgm": 67,
   "xfgm": 65.06,
   "fga": 142
  },
  "Kentavious Caldwell-Pope": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 23.43,
   "fgm": 46,
   "xfgm": 37.05,
   "fga": 94
  },
  "Keon Ellis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 18.74,
   "fgm": 29,
   "xfgm": 31.2,
   "fga": 76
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
   "gp": 21,
   "tpm": 34,
   "xtpm": 28.73,
   "fgm": 142,
   "xfgm": 120.08,
   "fga": 275
  },
  "Kevin Huerter": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 30.81,
   "fgm": 72,
   "xfgm": 72.1,
   "fga": 166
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
   "gp": 20,
   "tpm": 50,
   "xtpm": 49.09,
   "fgm": 138,
   "xfgm": 129.47,
   "fga": 309
  },
  "Khaman Maluach": {
   "gp": 19,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 58,
   "xfgm": 53.53,
   "fga": 91
  },
  "Khris Middleton": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 7.86,
   "fgm": 18,
   "xfgm": 16.03,
   "fga": 40
  },
  "Kingston Flemings": {
   "gp": 15,
   "tpm": 10,
   "xtpm": 9.56,
   "fgm": 43,
   "xfgm": 45.6,
   "fga": 94
  },
  "Klay Thompson": {
   "gp": 18,
   "tpm": 66,
   "xtpm": 56.77,
   "fgm": 85,
   "xfgm": 75.8,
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
   "gp": 19,
   "tpm": 23,
   "xtpm": 23.36,
   "fgm": 42,
   "xfgm": 46.38,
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
   "xtpm": 14.9,
   "fgm": 52,
   "xfgm": 54.72,
   "fga": 110
  },
  "Kris Murray": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 12.77,
   "fgm": 26,
   "xfgm": 28.19,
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
   "xtpm": 5.67,
   "fgm": 24,
   "xfgm": 25.9,
   "fga": 53
  },
  "Kyle Kuzma": {
   "gp": 20,
   "tpm": 37,
   "xtpm": 38.72,
   "fgm": 96,
   "xfgm": 101.4,
   "fga": 216
  },
  "Kyrie Irving": {
   "gp": 16,
   "tpm": 49,
   "xtpm": 48.55,
   "fgm": 119,
   "xfgm": 114.82,
   "fga": 272
  },
  "Kyshawn George": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 46.01,
   "fgm": 136,
   "xfgm": 131.65,
   "fga": 290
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
   "xtpm": 61.88,
   "fgm": 118,
   "xfgm": 121.0,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 6.71,
   "fgm": 18,
   "xfgm": 18.27,
   "fga": 44
  },
  "Landry Shamet": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 37.2,
   "fgm": 77,
   "xfgm": 66.4,
   "fga": 155
  },
  "Larry Nance Jr.": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 14.34,
   "fgm": 28,
   "xfgm": 25.93,
   "fga": 59
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.81,
   "fgm": 44,
   "xfgm": 46.4,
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
   "xtpm": 22.25,
   "fgm": 104,
   "xfgm": 104.74,
   "fga": 211
  },
  "Leaky Black": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 15.68,
   "fgm": 21,
   "xfgm": 22.24,
   "fga": 56
  },
  "Leonard Miller": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 10.3,
   "fgm": 26,
   "xfgm": 29.39,
   "fga": 59
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.38,
   "fgm": 9,
   "xfgm": 14.0,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 32.18,
   "fgm": 62,
   "xfgm": 73.2,
   "fga": 159
  },
  "Luka Dončić": {
   "gp": 19,
   "tpm": 86,
   "xtpm": 87.17,
   "fgm": 220,
   "xfgm": 199.77,
   "fga": 484
  },
  "Luka Garza": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 16.72,
   "fgm": 40,
   "xfgm": 41.35,
   "fga": 90
  },
  "Luke Kennard": {
   "gp": 18,
   "tpm": 31,
   "xtpm": 26.93,
   "fgm": 50,
   "xfgm": 38.94,
   "fga": 102
  },
  "Luke Kornet": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 35.18,
   "fga": 57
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
   "xtpm": 1.43,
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
   "xtpm": 23.32,
   "fgm": 49,
   "xfgm": 53.46,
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
   "xtpm": 12.12,
   "fgm": 23,
   "xfgm": 21.9,
   "fga": 55
  },
  "Marcus Smart": {
   "gp": 15,
   "tpm": 20,
   "xtpm": 22.44,
   "fgm": 34,
   "xfgm": 36.98,
   "fga": 92
  },
  "Mario Hezonja": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 23.87,
   "fgm": 67,
   "xfgm": 67.29,
   "fga": 141
  },
  "Marvin Bagley III": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 4.26,
   "fgm": 43,
   "xfgm": 45.48,
   "fga": 84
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
   "xtpm": 39.79,
   "fgm": 99,
   "xfgm": 100.75,
   "fga": 215
  },
  "Matisse Thybulle": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 31.65,
   "fgm": 56,
   "xfgm": 50.34,
   "fga": 123
  },
  "Max Christie": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 23.52,
   "fgm": 39,
   "xfgm": 37.96,
   "fga": 92
  },
  "Max Strus": {
   "gp": 13,
   "tpm": 28,
   "xtpm": 26.55,
   "fgm": 36,
   "xfgm": 39.93,
   "fga": 98
  },
  "Meleek Thomas": {
   "gp": 17,
   "tpm": 40,
   "xtpm": 33.01,
   "fgm": 85,
   "xfgm": 77.73,
   "fga": 175
  },
  "Micah Peavy": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.71,
   "fgm": 21,
   "xfgm": 30.18,
   "fga": 65
  },
  "Micah Potter": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 5.32,
   "fgm": 12,
   "xfgm": 9.49,
   "fga": 24
  },
  "Michael Porter Jr.": {
   "gp": 19,
   "tpm": 60,
   "xtpm": 55.19,
   "fgm": 121,
   "xfgm": 114.88,
   "fga": 266
  },
  "Mikal Bridges": {
   "gp": 20,
   "tpm": 22,
   "xtpm": 25.05,
   "fgm": 73,
   "xfgm": 74.41,
   "fga": 167
  },
  "Mike Conley": {
   "gp": 8,
   "tpm": 13,
   "xtpm": 5.69,
   "fgm": 16,
   "xfgm": 9.61,
   "fga": 24
  },
  "Mikel Brown Jr.": {
   "gp": 16,
   "tpm": 32,
   "xtpm": 33.54,
   "fgm": 64,
   "xfgm": 73.38,
   "fga": 172
  },
  "Miles Bridges": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 34.77,
   "fgm": 101,
   "xfgm": 100.6,
   "fga": 216
  },
  "Miles McBride": {
   "gp": 17,
   "tpm": 32,
   "xtpm": 27.37,
   "fgm": 41,
   "xfgm": 37.53,
   "fga": 96
  },
  "Mitchell Robinson": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 33.03,
   "fga": 51
  },
  "Mo Bamba": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 4.62,
   "fgm": 55,
   "xfgm": 46.22,
   "fga": 80
  },
  "Mohamed Diawara": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 6.04,
   "fgm": 7,
   "xfgm": 10.44,
   "fga": 24
  },
  "Morez Johnson Jr.": {
   "gp": 19,
   "tpm": 5,
   "xtpm": 8.1,
   "fgm": 48,
   "xfgm": 56.79,
   "fga": 109
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.34,
   "fgm": 56,
   "xfgm": 49.21,
   "fga": 93
  },
  "Moussa Cissé": {
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 4,
   "xfgm": 3.74,
   "fga": 6
  },
  "Moussa Diabaté": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 63,
   "xfgm": 61.6,
   "fga": 99
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.77,
   "fgm": 54,
   "xfgm": 58.04,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 13,
   "tpm": 7,
   "xtpm": 6.78,
   "fgm": 12,
   "xfgm": 10.75,
   "fga": 25
  },
  "Naji Marshall": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 21.35,
   "fgm": 71,
   "xfgm": 72.93,
   "fga": 159
  },
  "Nate Ament": {
   "gp": 20,
   "tpm": 17,
   "xtpm": 19.24,
   "fgm": 46,
   "xfgm": 53.16,
   "fga": 112
  },
  "Naz Reid": {
   "gp": 19,
   "tpm": 45,
   "xtpm": 47.47,
   "fgm": 126,
   "xfgm": 146.53,
   "fga": 326
  },
  "Neemias Queta": {
   "gp": 20,
   "tpm": 5,
   "xtpm": 2.91,
   "fgm": 83,
   "xfgm": 79.19,
   "fga": 136
  },
  "Nic Claxton": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 31,
   "xfgm": 29.26,
   "fga": 50
  },
  "Nick Martinelli": {
   "gp": 6,
   "tpm": 2,
   "xtpm": 1.06,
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
   "xtpm": 67.04,
   "fgm": 133,
   "xfgm": 143.46,
   "fga": 325
  },
  "Nikola Jokić": {
   "gp": 19,
   "tpm": 25,
   "xtpm": 27.51,
   "fgm": 179,
   "xfgm": 155.86,
   "fga": 338
  },
  "Nikola Jović": {
   "gp": 10,
   "tpm": 5,
   "xtpm": 7.13,
   "fgm": 11,
   "xfgm": 15.24,
   "fga": 34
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
   "gp": 16,
   "tpm": 10,
   "xtpm": 11.71,
   "fgm": 26,
   "xfgm": 25.22,
   "fga": 61
  },
  "Nique Clifford": {
   "gp": 19,
   "tpm": 5,
   "xtpm": 8.16,
   "fgm": 27,
   "xfgm": 30.59,
   "fga": 65
  },
  "Noa Essengue": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 12.12,
   "fgm": 32,
   "xfgm": 36.7,
   "fga": 74
  },
  "Noah Clowney": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 26.05,
   "fgm": 54,
   "xfgm": 52.0,
   "fga": 119
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.44,
   "fgm": 69,
   "xfgm": 61.37,
   "fga": 135
  },
  "Norchad Omier": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.43,
   "fgm": 10,
   "xfgm": 8.91,
   "fga": 16
  },
  "Norman Powell": {
   "gp": 13,
   "tpm": 30,
   "xtpm": 31.05,
   "fgm": 86,
   "xfgm": 86.88,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 16,
   "tpm": 30,
   "xtpm": 33.89,
   "fgm": 75,
   "xfgm": 88.74,
   "fga": 187
  },
  "Obi Toppin": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 26.74,
   "fgm": 73,
   "xfgm": 71.42,
   "fga": 148
  },
  "Olivier-Maxence Prosper": {
   "gp": 15,
   "tpm": 6,
   "xtpm": 8.67,
   "fgm": 31,
   "xfgm": 33.65,
   "fga": 65
  },
  "Onyeka Okongwu": {
   "gp": 19,
   "tpm": 33,
   "xtpm": 36.8,
   "fgm": 99,
   "xfgm": 95.97,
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
   "xfgm": 44.84,
   "fga": 77
  },
  "Ousmane Dieng": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 10.97,
   "fgm": 25,
   "xfgm": 21.71,
   "fga": 51
  },
  "P.J. Washington": {
   "gp": 18,
   "tpm": 37,
   "xtpm": 38.84,
   "fgm": 83,
   "xfgm": 85.01,
   "fga": 195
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
   "gp": 9,
   "tpm": 6,
   "xtpm": 5.71,
   "fgm": 17,
   "xfgm": 17.52,
   "fga": 36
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
   "xtpm": 31.88,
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
   "xtpm": 11.38,
   "fgm": 29,
   "xfgm": 30.42,
   "fga": 64
  },
  "Paul George": {
   "gp": 17,
   "tpm": 55,
   "xtpm": 47.07,
   "fgm": 117,
   "xfgm": 111.31,
   "fga": 262
  },
  "Paul Reed": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 4.97,
   "fgm": 92,
   "xfgm": 86.42,
   "fga": 160
  },
  "Payton Pritchard": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 49.8,
   "fgm": 92,
   "xfgm": 94.75,
   "fga": 235
  },
  "Pelle Larsson": {
   "gp": 16,
   "tpm": 23,
   "xtpm": 18.72,
   "fgm": 58,
   "xfgm": 55.86,
   "fga": 118
  },
  "Pete Nance": {
   "gp": 5,
   "tpm": 3,
   "xtpm": 4.6,
   "fgm": 9,
   "xfgm": 9.4,
   "fga": 22
  },
  "Peyton Watson": {
   "gp": 16,
   "tpm": 20,
   "xtpm": 23.89,
   "fgm": 63,
   "xfgm": 75.95,
   "fga": 159
  },
  "Precious Achiuwa": {
   "gp": 17,
   "tpm": 6,
   "xtpm": 6.39,
   "fgm": 70,
   "xfgm": 66.5,
   "fga": 133
  },
  "Quentin Grimes": {
   "gp": 19,
   "tpm": 33,
   "xtpm": 29.42,
   "fgm": 69,
   "xfgm": 70.53,
   "fga": 154
  },
  "Quenton Jackson": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 21.95,
   "fgm": 62,
   "xfgm": 61.98,
   "fga": 133
  },
  "Quinten Post": {
   "gp": 14,
   "tpm": 7,
   "xtpm": 11.38,
   "fgm": 22,
   "xfgm": 24.06,
   "fga": 55
  },
  "RJ Barrett": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 26.18,
   "fgm": 113,
   "xfgm": 117.96,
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
   "xtpm": 2.84,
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
   "gp": 18,
   "tpm": 38,
   "xtpm": 38.19,
   "fgm": 58,
   "xfgm": 58.82,
   "fga": 149
  },
  "Riley Minix": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 3.89,
   "fgm": 5,
   "xfgm": 7.38,
   "fga": 17
  },
  "Robert Williams III": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 44,
   "xfgm": 39.59,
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
   "gp": 13,
   "tpm": 6,
   "xtpm": 8.23,
   "fgm": 14,
   "xfgm": 14.38,
   "fga": 34
  },
  "Ronald Holland II": {
   "gp": 17,
   "tpm": 13,
   "xtpm": 15.01,
   "fgm": 35,
   "xfgm": 49.07,
   "fga": 100
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.19,
   "fgm": 29,
   "xfgm": 30.82,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 60,
   "xfgm": 70.84,
   "fga": 115
  },
  "Rui Hachimura": {
   "gp": 17,
   "tpm": 39,
   "xtpm": 33.29,
   "fgm": 90,
   "xfgm": 91.08,
   "fga": 205
  },
  "Ryan Conwell": {
   "gp": 17,
   "tpm": 26,
   "xtpm": 26.28,
   "fgm": 39,
   "xfgm": 41.6,
   "fga": 102
  },
  "Ryan Dunn": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 11.49,
   "fgm": 30,
   "xfgm": 31.06,
   "fga": 66
  },
  "Ryan Kalkbrenner": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 33,
   "xfgm": 31.04,
   "fga": 49
  },
  "Ryan Nembhard": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 1.76,
   "fgm": 9,
   "xfgm": 10.41,
   "fga": 22
  },
  "Ryan Rollins": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 35.46,
   "fgm": 85,
   "xfgm": 97.15,
   "fga": 214
  },
  "Saddiq Bey": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 48.63,
   "fgm": 112,
   "xfgm": 121.76,
   "fga": 279
  },
  "Sam Hauser": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 40.11,
   "fgm": 59,
   "xfgm": 50.99,
   "fga": 134
  },
  "Sam Merrill": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 23.43,
   "fgm": 32,
   "xfgm": 35.05,
   "fga": 86
  },
  "Sandro Mamukelashvili": {
   "gp": 21,
   "tpm": 27,
   "xtpm": 27.71,
   "fgm": 67,
   "xfgm": 70.95,
   "fga": 156
  },
  "Santi Aldama": {
   "gp": 11,
   "tpm": 9,
   "xtpm": 11.03,
   "fgm": 26,
   "xfgm": 24.88,
   "fga": 56
  },
  "Scoot Henderson": {
   "gp": 20,
   "tpm": 25,
   "xtpm": 34.75,
   "fgm": 70,
   "xfgm": 85.79,
   "fga": 196
  },
  "Scottie Barnes": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 17.42,
   "fgm": 148,
   "xfgm": 138.68,
   "fga": 294
  },
  "Scotty Pippen Jr.": {
   "gp": 5,
   "tpm": 2,
   "xtpm": 3.19,
   "fgm": 11,
   "xfgm": 11.09,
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
   "gp": 20,
   "tpm": 49,
   "xtpm": 46.55,
   "fgm": 232,
   "xfgm": 216.99,
   "fga": 483
  },
  "Sidy Cissoko": {
   "gp": 20,
   "tpm": 30,
   "xtpm": 29.63,
   "fgm": 55,
   "xfgm": 53.18,
   "fga": 121
  },
  "Simone Fontecchio": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 8.9,
   "fgm": 14,
   "xfgm": 15.46,
   "fga": 36
  },
  "Sion James": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 26.07,
   "fgm": 36,
   "xfgm": 46.53,
   "fga": 108
  },
  "Spencer Jones": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.19,
   "fgm": 14,
   "xfgm": 14.01,
   "fga": 31
  },
  "Stephen Curry": {
   "gp": 10,
   "tpm": 43,
   "xtpm": 33.22,
   "fgm": 80,
   "xfgm": 65.53,
   "fga": 160
  },
  "Stephon Castle": {
   "gp": 22,
   "tpm": 55,
   "xtpm": 49.51,
   "fgm": 141,
   "xfgm": 142.98,
   "fga": 318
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
   "xtpm": 31.21,
   "fgm": 50,
   "xfgm": 50.7,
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
   "gp": 21,
   "tpm": 23,
   "xtpm": 25.08,
   "fgm": 81,
   "xfgm": 88.93,
   "fga": 180
  },
  "Tarris Reed Jr.": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 9,
   "xfgm": 9.59,
   "fga": 17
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
   "gp": 16,
   "tpm": 14,
   "xtpm": 12.82,
   "fgm": 47,
   "xfgm": 42.97,
   "fga": 87
  },
  "Terance Mann": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.3,
   "fgm": 5,
   "xfgm": 7.96,
   "fga": 19
  },
  "Terrence Shannon Jr": {
   "gp": 18,
   "tpm": 23,
   "xtpm": 22.07,
   "fgm": 77,
   "xfgm": 78.23,
   "fga": 162
  },
  "Thomas Bryant": {
   "gp": 14,
   "tpm": 14,
   "xtpm": 13.12,
   "fgm": 35,
   "xfgm": 33.08,
   "fga": 70
  },
  "Tidjane Salaün": {
   "gp": 17,
   "tpm": 15,
   "xtpm": 15.99,
   "fgm": 28,
   "xfgm": 28.76,
   "fga": 66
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
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 9.91,
   "fga": 15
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
   "gp": 20,
   "tpm": 47,
   "xtpm": 47.31,
   "fgm": 81,
   "xfgm": 80.27,
   "fga": 190
  },
  "Trae Young": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 47.33,
   "fgm": 101,
   "xfgm": 108.02,
   "fga": 261
  },
  "Trayce Jackson-Davis": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 20,
   "xfgm": 16.94,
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
   "gp": 19,
   "tpm": 23,
   "xtpm": 30.46,
   "fgm": 55,
   "xfgm": 60.57,
   "fga": 151
  },
  "Tre Jones": {
   "gp": 19,
   "tpm": 6,
   "xtpm": 8.51,
   "fgm": 78,
   "xfgm": 88.01,
   "fga": 159
  },
  "Tre Mann": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 4,
   "xfgm": 6.52,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.52,
   "fgm": 16,
   "xfgm": 17.83,
   "fga": 33
  },
  "Trevon Brazile": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 11.75,
   "fgm": 43,
   "xfgm": 39.71,
   "fga": 78
  },
  "Trey Lyles": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 23.55,
   "fgm": 46,
   "xfgm": 40.82,
   "fga": 96
  },
  "Trey Murphy III": {
   "gp": 13,
   "tpm": 31,
   "xtpm": 29.64,
   "fgm": 74,
   "xfgm": 70.56,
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
   "xtpm": 49.37,
   "fgm": 88,
   "xfgm": 74.55,
   "fga": 186
  },
  "Ty Jerome": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 42.34,
   "fgm": 133,
   "xfgm": 119.33,
   "fga": 289
  },
  "Tyler Herro": {
   "gp": 20,
   "tpm": 57,
   "xtpm": 50.89,
   "fgm": 151,
   "xfgm": 145.76,
   "fga": 324
  },
  "Tyler Kolek": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 11.68,
   "fgm": 24,
   "xfgm": 28.17,
   "fga": 63
  },
  "Tyler Nickel": {
   "gp": 2,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 2,
   "xfgm": 1.72,
   "fga": 4
  },
  "Tyrese Haliburton": {
   "gp": 4,
   "tpm": 10,
   "xtpm": 9.6,
   "fgm": 32,
   "xfgm": 26.84,
   "fga": 62
  },
  "Tyrese Maxey": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 47.0,
   "fgm": 165,
   "xfgm": 159.29,
   "fga": 342
  },
  "Tyrese Proctor": {
   "gp": 19,
   "tpm": 29,
   "xtpm": 23.73,
   "fgm": 62,
   "xfgm": 54.55,
   "fga": 125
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
   "gp": 20,
   "tpm": 31,
   "xtpm": 32.64,
   "fgm": 106,
   "xfgm": 108.47,
   "fga": 228
  },
  "Victor Wembanyama": {
   "gp": 20,
   "tpm": 41,
   "xtpm": 45.85,
   "fgm": 231,
   "xfgm": 215.27,
   "fga": 431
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
   "gp": 20,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 112,
   "xfgm": 106.4,
   "fga": 170
  },
  "Walter Clayton Jr.": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 22.26,
   "fgm": 49,
   "xfgm": 48.32,
   "fga": 113
  },
  "Wendell Carter Jr.": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 17.49,
   "fgm": 86,
   "xfgm": 75.3,
   "fga": 152
  },
  "Will Richard": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 18.88,
   "fgm": 46,
   "xfgm": 45.26,
   "fga": 98
  },
  "Will Riley": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 6.78,
   "fgm": 19,
   "xfgm": 20.76,
   "fga": 43
  },
  "Yang Hansen": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 3.52,
   "fgm": 10,
   "xfgm": 10.12,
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
   "xtpm": 36.76,
   "fgm": 133,
   "xfgm": 136.46,
   "fga": 291
  },
  "Yves Missi": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 22,
   "xfgm": 31.03,
   "fga": 52
  },
  "Zaccharie Risacher": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 24.06,
   "fgm": 72,
   "xfgm": 77.35,
   "fga": 159
  },
  "Zach Collins": {
   "gp": 12,
   "tpm": 4,
   "xtpm": 6.39,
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
   "xtpm": 37.84,
   "fgm": 112,
   "xfgm": 97.8,
   "fga": 226
  },
  "Zeke Nnaji": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 1,
   "xfgm": 1.86,
   "fga": 4
  },
  "Ziaire Williams": {
   "gp": 18,
   "tpm": 26,
   "xtpm": 22.72,
   "fgm": 53,
   "xfgm": 45.54,
   "fga": 102
  },
  "Zion Williamson": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 6.01,
   "fgm": 159,
   "xfgm": 154.15,
   "fga": 264
  },
  "Zuby Ejiofor": {
   "gp": 13,
   "tpm": 8,
   "xtpm": 7.47,
   "fgm": 24,
   "xfgm": 25.53,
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
