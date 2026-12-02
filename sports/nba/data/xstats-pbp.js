// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-02 · Saison 2026-27 · Stand 2026-12-01
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Wed, 02 Dec 2026 13:07:59 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-01",
  "players": 485,
  "games": 311,
  "shots": 54571,
  "assetUpdated": "Wed, 02 Dec 2026 13:07:59 GMT",
  "zoneRates": {
   "C3": 0.3705,
   "AB3": 0.3519,
   "RA": 0.6604,
   "PAINT": 0.4388,
   "MID": 0.405
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 17,
   "tpm": 18,
   "xtpm": 22.65,
   "fgm": 103,
   "xfgm": 121.75,
   "fga": 249
  },
  "AJ Green": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 29.39,
   "fgm": 40,
   "xfgm": 33.83,
   "fga": 93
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
   "xtpm": 23.8,
   "fgm": 70,
   "xfgm": 80.21,
   "fga": 163
  },
  "Aaron Nesmith": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 33.1,
   "fgm": 62,
   "xfgm": 77.36,
   "fga": 174
  },
  "Aaron Wiggins": {
   "gp": 20,
   "tpm": 55,
   "xtpm": 47.75,
   "fgm": 105,
   "xfgm": 94.68,
   "fga": 228
  },
  "Ace Bailey": {
   "gp": 22,
   "tpm": 37,
   "xtpm": 45.47,
   "fgm": 122,
   "xfgm": 117.59,
   "fga": 266
  },
  "Aday Mara": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 0.35,
   "fgm": 72,
   "xfgm": 65.62,
   "fga": 111
  },
  "Adem Bona": {
   "gp": 14,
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
   "xfgm": 8.44,
   "fga": 14
  },
  "Ajay Mitchell": {
   "gp": 19,
   "tpm": 20,
   "xtpm": 22.0,
   "fgm": 132,
   "xfgm": 131.9,
   "fga": 270
  },
  "Al Horford": {
   "gp": 18,
   "tpm": 15,
   "xtpm": 20.5,
   "fgm": 28,
   "xfgm": 35.46,
   "fga": 88
  },
  "Alex Caruso": {
   "gp": 15,
   "tpm": 26,
   "xtpm": 19.43,
   "fgm": 41,
   "xfgm": 37.17,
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
   "xtpm": 24.78,
   "fgm": 83,
   "xfgm": 75.63,
   "fga": 159
  },
  "Alijah Martin": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 9.98,
   "fgm": 29,
   "xfgm": 23.63,
   "fga": 50
  },
  "Allen Graves": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.52,
   "fgm": 44,
   "xfgm": 43.21,
   "fga": 96
  },
  "Alperen Sengun": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 15.6,
   "fgm": 165,
   "xfgm": 159.29,
   "fga": 297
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
   "gp": 21,
   "tpm": 9,
   "xtpm": 7.52,
   "fgm": 140,
   "xfgm": 135.19,
   "fga": 241
  },
  "Andre Drummond": {
   "gp": 18,
   "tpm": 2,
   "xtpm": 1.41,
   "fgm": 29,
   "xfgm": 41.9,
   "fga": 69
  },
  "Andrew Nembhard": {
   "gp": 17,
   "tpm": 35,
   "xtpm": 31.06,
   "fgm": 86,
   "xfgm": 88.97,
   "fga": 206
  },
  "Andrew Wiggins": {
   "gp": 20,
   "tpm": 24,
   "xtpm": 26.67,
   "fgm": 63,
   "xfgm": 63.35,
   "fga": 146
  },
  "Anfernee Simons": {
   "gp": 22,
   "tpm": 51,
   "xtpm": 44.84,
   "fgm": 80,
   "xfgm": 73.6,
   "fga": 182
  },
  "Anthony Black": {
   "gp": 15,
   "tpm": 27,
   "xtpm": 24.49,
   "fgm": 75,
   "xfgm": 76.68,
   "fga": 171
  },
  "Anthony Davis": {
   "gp": 18,
   "tpm": 14,
   "xtpm": 14.82,
   "fgm": 173,
   "xfgm": 164.0,
   "fga": 326
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.91,
   "fgm": 50,
   "xfgm": 46.47,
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
   "xtpm": 2.85,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 2.13,
   "fgm": 88,
   "xfgm": 92.7,
   "fga": 162
  },
  "Austin Reaves": {
   "gp": 15,
   "tpm": 38,
   "xtpm": 32.15,
   "fgm": 116,
   "xfgm": 102.92,
   "fga": 236
  },
  "Ayo Dosunmu": {
   "gp": 22,
   "tpm": 51,
   "xtpm": 39.8,
   "fgm": 160,
   "xfgm": 152.64,
   "fga": 308
  },
  "Baba Miller": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 2.83,
   "fgm": 16,
   "xfgm": 15.81,
   "fga": 31
  },
  "Bam Adebayo": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 22.06,
   "fgm": 129,
   "xfgm": 119.42,
   "fga": 248
  },
  "Baylor Scheierman": {
   "gp": 21,
   "tpm": 28,
   "xtpm": 25.23,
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
   "xfgm": 1.36,
   "fga": 3
  },
  "Bennedict Mathurin": {
   "gp": 13,
   "tpm": 5,
   "xtpm": 9.54,
   "fgm": 23,
   "xfgm": 30.85,
   "fga": 65
  },
  "Bennett Stirtz": {
   "gp": 21,
   "tpm": 39,
   "xtpm": 30.06,
   "fgm": 59,
   "xfgm": 51.91,
   "fga": 125
  },
  "Bilal Coulibaly": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 20.74,
   "fgm": 52,
   "xfgm": 55.81,
   "fga": 116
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
   "gp": 20,
   "tpm": 24,
   "xtpm": 28.15,
   "fgm": 55,
   "xfgm": 61.82,
   "fga": 145
  },
  "Bogdan Bogdanović": {
   "gp": 21,
   "tpm": 22,
   "xtpm": 19.95,
   "fgm": 36,
   "xfgm": 30.18,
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
   "gp": 22,
   "tpm": 44,
   "xtpm": 38.49,
   "fgm": 79,
   "xfgm": 75.39,
   "fga": 176
  },
  "Braden Smith": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 6.02,
   "fgm": 23,
   "xfgm": 24.61,
   "fga": 55
  },
  "Branden Carlson": {
   "gp": 15,
   "tpm": 2,
   "xtpm": 5.37,
   "fgm": 13,
   "xfgm": 14.36,
   "fga": 30
  },
  "Brandin Podziemski": {
   "gp": 19,
   "tpm": 52,
   "xtpm": 48.17,
   "fgm": 108,
   "xfgm": 97.14,
   "fga": 235
  },
  "Brandon Ingram": {
   "gp": 5,
   "tpm": 6,
   "xtpm": 9.56,
   "fgm": 28,
   "xfgm": 33.99,
   "fga": 81
  },
  "Brandon Miller": {
   "gp": 17,
   "tpm": 48,
   "xtpm": 59.71,
   "fgm": 119,
   "xfgm": 138.95,
   "fga": 330
  },
  "Brandon Williams": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 12.35,
   "fgm": 49,
   "xfgm": 55.21,
   "fga": 120
  },
  "Brayden Burries": {
   "gp": 22,
   "tpm": 24,
   "xtpm": 28.32,
   "fgm": 90,
   "xfgm": 90.19,
   "fga": 199
  },
  "Brice Sensabaugh": {
   "gp": 22,
   "tpm": 42,
   "xtpm": 35.36,
   "fgm": 91,
   "xfgm": 79.2,
   "fga": 194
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
   "gp": 20,
   "tpm": 34,
   "xtpm": 28.62,
   "fgm": 106,
   "xfgm": 91.47,
   "fga": 200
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
   "xtpm": 5.33,
   "fgm": 14,
   "xfgm": 13.47,
   "fga": 30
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
   "gp": 18,
   "tpm": 44,
   "xtpm": 35.21,
   "fgm": 71,
   "xfgm": 60.81,
   "fga": 143
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.0,
   "fgm": 74,
   "xfgm": 75.21,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.49,
   "fgm": 128,
   "xfgm": 125.11,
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
   "xtpm": 14.58,
   "fgm": 37,
   "xfgm": 31.54,
   "fga": 73
  },
  "Caleb Wilson": {
   "gp": 10,
   "tpm": 23,
   "xtpm": 25.17,
   "fgm": 68,
   "xfgm": 75.2,
   "fga": 162
  },
  "Cam Christie": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.19,
   "fgm": 4,
   "xfgm": 7.8,
   "fga": 17
  },
  "Cam Spencer": {
   "gp": 22,
   "tpm": 42,
   "xtpm": 30.69,
   "fgm": 95,
   "xfgm": 71.9,
   "fga": 175
  },
  "Cam Thomas": {
   "gp": 1,
   "tpm": 1,
   "xtpm": 1.07,
   "fgm": 2,
   "xfgm": 3.05,
   "fga": 7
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
   "xtpm": 31.76,
   "fgm": 88,
   "xfgm": 97.7,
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
   "gp": 16,
   "tpm": 32,
   "xtpm": 33.02,
   "fgm": 75,
   "xfgm": 74.64,
   "fga": 169
  },
  "Caris LeVert": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 9,
   "xfgm": 8.88,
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
   "xfgm": 33.16,
   "fga": 81
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 21,
   "tpm": 49,
   "xtpm": 41.99,
   "fgm": 121,
   "xfgm": 114.59,
   "fga": 257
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
   "gp": 19,
   "tpm": 0,
   "xtpm": 1.07,
   "fgm": 74,
   "xfgm": 62.55,
   "fga": 111
  },
  "Chaz Lanier": {
   "gp": 10,
   "tpm": 11,
   "xtpm": 8.52,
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
   "xtpm": 8.15,
   "fgm": 10,
   "xfgm": 10.35,
   "fga": 27
  },
  "Christian Anderson": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 24.04,
   "fgm": 45,
   "xfgm": 41.96,
   "fga": 103
  },
  "Christian Braun": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 30.64,
   "fgm": 96,
   "xfgm": 91.2,
   "fga": 188
  },
  "Clint Capela": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 10.12,
   "fga": 16
  },
  "Coby White": {
   "gp": 12,
   "tpm": 25,
   "xtpm": 28.56,
   "fgm": 68,
   "xfgm": 74.51,
   "fga": 165
  },
  "Cody Williams": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 0,
   "xfgm": 2.82,
   "fga": 6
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
   "gp": 20,
   "tpm": 42,
   "xtpm": 43.45,
   "fgm": 70,
   "xfgm": 68.31,
   "fga": 173
  },
  "Collin Murray-Boyles": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 10.98,
   "fgm": 64,
   "xfgm": 73.56,
   "fga": 139
  },
  "Collin Sexton": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 24.15,
   "fgm": 72,
   "xfgm": 78.72,
   "fga": 168
  },
  "Cooper Flagg": {
   "gp": 19,
   "tpm": 30,
   "xtpm": 33.19,
   "fgm": 157,
   "xfgm": 154.69,
   "fga": 331
  },
  "Corey Kispert": {
   "gp": 13,
   "tpm": 23,
   "xtpm": 19.76,
   "fgm": 41,
   "xfgm": 34.72,
   "fga": 81
  },
  "Craig Porter Jr.": {
   "gp": 14,
   "tpm": 1,
   "xtpm": 2.15,
   "fgm": 10,
   "xfgm": 11.54,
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
   "xtpm": 8.13,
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
   "xtpm": 57.82,
   "fgm": 106,
   "xfgm": 114.1,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 20,
   "tpm": 2,
   "xtpm": 0.72,
   "fgm": 70,
   "xfgm": 59.13,
   "fga": 102
  },
  "Daniss Jenkins": {
   "gp": 20,
   "tpm": 39,
   "xtpm": 36.21,
   "fgm": 96,
   "xfgm": 96.7,
   "fga": 225
  },
  "Danny Wolf": {
   "gp": 15,
   "tpm": 28,
   "xtpm": 20.26,
   "fgm": 41,
   "xfgm": 43.36,
   "fga": 96
  },
  "Darius Acuff Jr.": {
   "gp": 20,
   "tpm": 57,
   "xtpm": 63.75,
   "fgm": 186,
   "xfgm": 192.81,
   "fga": 451
  },
  "Darius Garland": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 48.62,
   "fgm": 144,
   "xfgm": 130.98,
   "fga": 308
  },
  "Darryn Peterson": {
   "gp": 22,
   "tpm": 40,
   "xtpm": 44.47,
   "fgm": 125,
   "xfgm": 129.72,
   "fga": 304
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
   "gp": 20,
   "tpm": 47,
   "xtpm": 37.51,
   "fgm": 122,
   "xfgm": 112.22,
   "fga": 238
  },
  "Day'Ron Sharpe": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 7.17,
   "fgm": 76,
   "xfgm": 77.15,
   "fga": 132
  },
  "De'Aaron Fox": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 22.02,
   "fgm": 77,
   "xfgm": 79.24,
   "fga": 171
  },
  "De'Andre Hunter": {
   "gp": 18,
   "tpm": 35,
   "xtpm": 32.93,
   "fgm": 87,
   "xfgm": 85.73,
   "fga": 201
  },
  "De'Anthony Melton": {
   "gp": 21,
   "tpm": 47,
   "xtpm": 42.17,
   "fgm": 65,
   "xfgm": 69.8,
   "fga": 174
  },
  "DeAndre Jordan": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 7.26,
   "fga": 11
  },
  "DeMar DeRozan": {
   "gp": 17,
   "tpm": 3,
   "xtpm": 6.83,
   "fgm": 54,
   "xfgm": 60.21,
   "fga": 137
  },
  "Dean Wade": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.17,
   "fgm": 24,
   "xfgm": 25.8,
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
   "xtpm": 9.63,
   "fgm": 44,
   "xfgm": 50.52,
   "fga": 102
  },
  "Deni Avdija": {
   "gp": 19,
   "tpm": 39,
   "xtpm": 36.69,
   "fgm": 150,
   "xfgm": 148.8,
   "fga": 300
  },
  "Dennis Schröder": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 12.39,
   "fgm": 32,
   "xfgm": 41.77,
   "fga": 88
  },
  "Derik Queen": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 11.34,
   "fgm": 94,
   "xfgm": 99.83,
   "fga": 189
  },
  "Derrick Jones Jr.": {
   "gp": 19,
   "tpm": 28,
   "xtpm": 24.13,
   "fgm": 71,
   "xfgm": 66.71,
   "fga": 139
  },
  "Derrick White": {
   "gp": 20,
   "tpm": 36,
   "xtpm": 40.64,
   "fgm": 93,
   "xfgm": 95.83,
   "fga": 227
  },
  "Desmond Bane": {
   "gp": 18,
   "tpm": 72,
   "xtpm": 60.53,
   "fgm": 112,
   "xfgm": 103.11,
   "fga": 257
  },
  "Devin Booker": {
   "gp": 20,
   "tpm": 41,
   "xtpm": 42.26,
   "fgm": 165,
   "xfgm": 152.89,
   "fga": 359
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
   "xtpm": 35.76,
   "fgm": 78,
   "xfgm": 84.98,
   "fga": 199
  },
  "Dillon Brooks": {
   "gp": 20,
   "tpm": 39,
   "xtpm": 32.84,
   "fgm": 117,
   "xfgm": 110.83,
   "fga": 253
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
   "xfgm": 92.91,
   "fga": 171
  },
  "Dominick Barlow": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 0.72,
   "fgm": 26,
   "xfgm": 23.79,
   "fga": 39
  },
  "Donovan Clingan": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 18.32,
   "fgm": 97,
   "xfgm": 92.66,
   "fga": 172
  },
  "Donovan Mitchell": {
   "gp": 20,
   "tpm": 48,
   "xtpm": 50.06,
   "fgm": 181,
   "xfgm": 172.1,
   "fga": 371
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
   "gp": 18,
   "tpm": 12,
   "xtpm": 13.11,
   "fgm": 26,
   "xfgm": 31.48,
   "fga": 70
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
   "gp": 13,
   "tpm": 49,
   "xtpm": 41.01,
   "fgm": 65,
   "xfgm": 57.79,
   "fga": 148
  },
  "Duop Reath": {
   "gp": 6,
   "tpm": 3,
   "xtpm": 2.83,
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
   "xtpm": 20.82,
   "fgm": 122,
   "xfgm": 118.53,
   "fga": 238
  },
  "Dyson Daniels": {
   "gp": 20,
   "tpm": 8,
   "xtpm": 11.35,
   "fgm": 79,
   "xfgm": 85.41,
   "fga": 165
  },
  "Ebuka Okorie": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 1.06,
   "fgm": 4,
   "xfgm": 6.33,
   "fga": 12
  },
  "Egor Dëmin": {
   "gp": 14,
   "tpm": 26,
   "xtpm": 30.73,
   "fgm": 48,
   "xfgm": 58.53,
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
   "xtpm": 24.71,
   "fgm": 35,
   "xfgm": 37.05,
   "fga": 97
  },
  "Evan Mobley": {
   "gp": 12,
   "tpm": 23,
   "xtpm": 16.95,
   "fgm": 76,
   "xfgm": 68.97,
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
   "xtpm": 31.88,
   "fgm": 175,
   "xfgm": 177.1,
   "fga": 372
  },
  "Fred VanVleet": {
   "gp": 18,
   "tpm": 50,
   "xtpm": 45.14,
   "fgm": 86,
   "xfgm": 77.39,
   "fga": 198
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.02,
   "fgm": 27,
   "xfgm": 33.41,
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
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.74,
   "fgm": 41,
   "xfgm": 41.0,
   "fga": 83
  },
  "Gary Trent Jr.": {
   "gp": 10,
   "tpm": 9,
   "xtpm": 10.26,
   "fgm": 15,
   "xfgm": 18.66,
   "fga": 45
  },
  "Georges Niang": {
   "gp": 21,
   "tpm": 27,
   "xtpm": 31.28,
   "fgm": 54,
   "xfgm": 56.48,
   "fga": 138
  },
  "Giannis Antetokounmpo": {
   "gp": 19,
   "tpm": 10,
   "xtpm": 14.08,
   "fgm": 207,
   "xfgm": 188.23,
   "fga": 344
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
   "xtpm": 8.89,
   "fgm": 42,
   "xfgm": 42.41,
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
   "xtpm": 37.38,
   "fgm": 64,
   "xfgm": 55.17,
   "fga": 141
  },
  "Gui Santos": {
   "gp": 18,
   "tpm": 13,
   "xtpm": 13.84,
   "fgm": 46,
   "xfgm": 47.92,
   "fga": 100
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
   "gp": 20,
   "tpm": 20,
   "xtpm": 18.11,
   "fgm": 33,
   "xfgm": 34.83,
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
   "xtpm": 24.12,
   "fgm": 51,
   "xfgm": 69.06,
   "fga": 148
  },
  "Hugo González": {
   "gp": 21,
   "tpm": 12,
   "xtpm": 16.5,
   "fgm": 31,
   "xfgm": 33.67,
   "fga": 74
  },
  "Immanuel Quickley": {
   "gp": 18,
   "tpm": 49,
   "xtpm": 48.47,
   "fgm": 110,
   "xfgm": 105.47,
   "fga": 259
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
   "gp": 20,
   "tpm": 19,
   "xtpm": 23.25,
   "fgm": 46,
   "xfgm": 54.06,
   "fga": 113
  },
  "Isaiah Collier": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 6.0,
   "fgm": 35,
   "xfgm": 37.25,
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
   "gp": 19,
   "tpm": 3,
   "xtpm": 2.46,
   "fgm": 63,
   "xfgm": 59.9,
   "fga": 103
  },
  "Isaiah Joe": {
   "gp": 10,
   "tpm": 28,
   "xtpm": 25.8,
   "fgm": 47,
   "xfgm": 39.7,
   "fga": 102
  },
  "Isaiah Stewart": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 14.89,
   "fgm": 69,
   "xfgm": 61.2,
   "fga": 122
  },
  "Ivica Zubac": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 68,
   "xfgm": 77.66,
   "fga": 129
  },
  "Ja Morant": {
   "gp": 6,
   "tpm": 9,
   "xtpm": 8.5,
   "fgm": 39,
   "xfgm": 38.14,
   "fga": 79
  },
  "Ja'Kobe Walter": {
   "gp": 20,
   "tpm": 46,
   "xtpm": 48.06,
   "fgm": 78,
   "xfgm": 81.78,
   "fga": 197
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
   "gp": 22,
   "tpm": 52,
   "xtpm": 44.56,
   "fgm": 120,
   "xfgm": 108.85,
   "fga": 246
  },
  "Jabari Walker": {
   "gp": 18,
   "tpm": 10,
   "xtpm": 11.72,
   "fgm": 46,
   "xfgm": 46.5,
   "fga": 87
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
   "gp": 22,
   "tpm": 37,
   "xtpm": 34.41,
   "fgm": 161,
   "xfgm": 142.3,
   "fga": 298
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
   "gp": 11,
   "tpm": 1,
   "xtpm": 1.78,
   "fgm": 2,
   "xfgm": 5.7,
   "fga": 12
  },
  "Jaime Jaquez Jr.": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 31.02,
   "fgm": 106,
   "xfgm": 108.59,
   "fga": 227
  },
  "Jake LaRavia": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 16.73,
   "fgm": 47,
   "xfgm": 50.54,
   "fga": 103
  },
  "Jakob Poeltl": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 69,
   "xfgm": 67.22,
   "fga": 119
  },
  "Jalen Brunson": {
   "gp": 21,
   "tpm": 57,
   "xtpm": 53.97,
   "fgm": 190,
   "xfgm": 194.64,
   "fga": 443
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
   "gp": 20,
   "tpm": 24,
   "xtpm": 28.32,
   "fgm": 97,
   "xfgm": 109.77,
   "fga": 232
  },
  "Jalen Johnson": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 24.69,
   "fgm": 127,
   "xfgm": 136.82,
   "fga": 273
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
   "xtpm": 7.78,
   "fgm": 28,
   "xfgm": 28.33,
   "fga": 56
  },
  "Jalen Smith": {
   "gp": 17,
   "tpm": 39,
   "xtpm": 33.38,
   "fgm": 93,
   "xfgm": 81.43,
   "fga": 172
  },
  "Jalen Suggs": {
   "gp": 11,
   "tpm": 16,
   "xtpm": 18.1,
   "fgm": 36,
   "xfgm": 44.44,
   "fga": 103
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.17,
   "fgm": 15,
   "xfgm": 19.14,
   "fga": 39
  },
  "Jamal Cain": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 14.24,
   "fgm": 25,
   "xfgm": 25.41,
   "fga": 64
  },
  "Jamal Murray": {
   "gp": 18,
   "tpm": 55,
   "xtpm": 44.17,
   "fgm": 154,
   "xfgm": 136.62,
   "fga": 309
  },
  "Jamal Shead": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 22.98,
   "fgm": 54,
   "xfgm": 62.55,
   "fga": 140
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
   "xtpm": 48.34,
   "fgm": 102,
   "xfgm": 110.77,
   "fga": 253
  },
  "James Wiseman": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 15.59,
   "fga": 26
  },
  "Jamison Battle": {
   "gp": 20,
   "tpm": 38,
   "xtpm": 33.02,
   "fgm": 62,
   "xfgm": 53.37,
   "fga": 129
  },
  "Jarace Walker": {
   "gp": 19,
   "tpm": 15,
   "xtpm": 20.17,
   "fgm": 36,
   "xfgm": 47.74,
   "fga": 106
  },
  "Jared McCain": {
   "gp": 21,
   "tpm": 45,
   "xtpm": 52.51,
   "fgm": 109,
   "xfgm": 116.51,
   "fga": 267
  },
  "Jaren Jackson Jr.": {
   "gp": 4,
   "tpm": 5,
   "xtpm": 4.96,
   "fgm": 22,
   "xfgm": 20.12,
   "fga": 44
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.19,
   "fgm": 16,
   "xfgm": 20.77,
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
   "gp": 18,
   "tpm": 3,
   "xtpm": 1.76,
   "fgm": 91,
   "xfgm": 85.45,
   "fga": 143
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
   "gp": 14,
   "tpm": 17,
   "xtpm": 16.6,
   "fgm": 42,
   "xfgm": 47.92,
   "fga": 107
  },
  "Javonte Green": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 28.71,
   "fgm": 50,
   "xfgm": 50.64,
   "fga": 117
  },
  "Jaxson Hayes": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 60,
   "xfgm": 53.97,
   "fga": 96
  },
  "Jay Huff": {
   "gp": 16,
   "tpm": 15,
   "xtpm": 16.71,
   "fgm": 44,
   "xfgm": 38.71,
   "fga": 83
  },
  "Jaylen Brown": {
   "gp": 16,
   "tpm": 28,
   "xtpm": 26.25,
   "fgm": 127,
   "xfgm": 122.98,
   "fga": 259
  },
  "Jaylen Clark": {
   "gp": 12,
   "tpm": 9,
   "xtpm": 9.02,
   "fgm": 18,
   "xfgm": 18.44,
   "fga": 43
  },
  "Jaylen Wells": {
   "gp": 22,
   "tpm": 44,
   "xtpm": 36.75,
   "fgm": 86,
   "xfgm": 72.86,
   "fga": 171
  },
  "Jaylin Sellers": {
   "gp": 7,
   "tpm": 8,
   "xtpm": 6.74,
   "fgm": 12,
   "xfgm": 11.73,
   "fga": 28
  },
  "Jaylin Williams": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 10.72,
   "fgm": 8,
   "xfgm": 14.87,
   "fga": 37
  },
  "Jaylon Tyson": {
   "gp": 12,
   "tpm": 17,
   "xtpm": 20.28,
   "fgm": 36,
   "xfgm": 40.6,
   "fga": 92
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
   "xtpm": 55.75,
   "fgm": 162,
   "xfgm": 172.24,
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
   "xtpm": 32.82,
   "fgm": 130,
   "xfgm": 154.08,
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
   "xtpm": 20.93,
   "fgm": 29,
   "xfgm": 26.5,
   "fga": 71
  },
  "Joan Beringer": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 38,
   "xfgm": 38.95,
   "fga": 62
  },
  "Jock Landale": {
   "gp": 9,
   "tpm": 5,
   "xtpm": 7.83,
   "fgm": 22,
   "xfgm": 23.42,
   "fga": 48
  },
  "Joel Embiid": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 16.56,
   "fgm": 97,
   "xfgm": 118.16,
   "fga": 247
  },
  "John Collins": {
   "gp": 20,
   "tpm": 32,
   "xtpm": 24.97,
   "fgm": 88,
   "xfgm": 85.43,
   "fga": 175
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
   "gp": 21,
   "tpm": 32,
   "xtpm": 30.67,
   "fgm": 103,
   "xfgm": 113.2,
   "fga": 228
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
   "gp": 16,
   "tpm": 29,
   "xtpm": 27.65,
   "fgm": 47,
   "xfgm": 47.52,
   "fga": 115
  },
  "Jordan Hawkins": {
   "gp": 12,
   "tpm": 17,
   "xtpm": 18.08,
   "fgm": 31,
   "xfgm": 28.23,
   "fga": 72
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
   "xtpm": 26.82,
   "fgm": 54,
   "xfgm": 56.71,
   "fga": 129
  },
  "Jordan Walsh": {
   "gp": 19,
   "tpm": 14,
   "xtpm": 16.82,
   "fgm": 35,
   "xfgm": 36.78,
   "fga": 79
  },
  "Jose Alvarado": {
   "gp": 14,
   "tpm": 15,
   "xtpm": 12.08,
   "fgm": 26,
   "xfgm": 23.06,
   "fga": 55
  },
  "Josh Dix": {
   "gp": 11,
   "tpm": 6,
   "xtpm": 9.21,
   "fgm": 13,
   "xfgm": 17.71,
   "fga": 41
  },
  "Josh Giddey": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 24.69,
   "fgm": 76,
   "xfgm": 88.73,
   "fga": 184
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.08,
   "fgm": 32,
   "xfgm": 32.17,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 16,
   "tpm": 19,
   "xtpm": 25.52,
   "fgm": 44,
   "xfgm": 57.0,
   "fga": 128
  },
  "Josh Minott": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 8.85,
   "fgm": 12,
   "xfgm": 13.25,
   "fga": 32
  },
  "Josh Okogie": {
   "gp": 21,
   "tpm": 13,
   "xtpm": 15.76,
   "fgm": 25,
   "xfgm": 33.09,
   "fga": 78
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
   "gp": 21,
   "tpm": 50,
   "xtpm": 43.97,
   "fgm": 100,
   "xfgm": 99.21,
   "fga": 223
  },
  "Julian Champagnie": {
   "gp": 22,
   "tpm": 64,
   "xtpm": 54.58,
   "fgm": 87,
   "xfgm": 74.56,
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
   "xtpm": 5.33,
   "fgm": 9,
   "xfgm": 9.25,
   "fga": 23
  },
  "Julius Randle": {
   "gp": 20,
   "tpm": 35,
   "xtpm": 35.01,
   "fgm": 150,
   "xfgm": 148.05,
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
   "xtpm": 3.57,
   "fgm": 7,
   "xfgm": 6.4,
   "fga": 15
  },
  "Jusuf Nurkić": {
   "gp": 3,
   "tpm": 4,
   "xtpm": 2.46,
   "fgm": 10,
   "xfgm": 8.62,
   "fga": 19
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
   "gp": 20,
   "tpm": 40,
   "xtpm": 36.28,
   "fgm": 157,
   "xfgm": 147.61,
   "fga": 291
  },
  "Karlo Matković": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.37,
   "fgm": 42,
   "xfgm": 40.06,
   "fga": 87
  },
  "Kasparas Jakučionis": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 21.23,
   "fgm": 48,
   "xfgm": 49.79,
   "fga": 107
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.93,
   "fgm": 12,
   "xfgm": 17.19,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 20,
   "tpm": 25,
   "xtpm": 28.93,
   "fgm": 51,
   "xfgm": 66.14,
   "fga": 156
  },
  "Keegan Murray": {
   "gp": 13,
   "tpm": 13,
   "xtpm": 18.84,
   "fgm": 58,
   "xfgm": 60.53,
   "fga": 139
  },
  "Kel'el Ware": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 20.84,
   "fgm": 88,
   "xfgm": 97.53,
   "fga": 183
  },
  "Keldon Johnson": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 16.04,
   "fgm": 69,
   "xfgm": 79.6,
   "fga": 155
  },
  "Kelly Oubre Jr.": {
   "gp": 19,
   "tpm": 25,
   "xtpm": 28.52,
   "fgm": 87,
   "xfgm": 83.43,
   "fga": 176
  },
  "Kenrich Williams": {
   "gp": 21,
   "tpm": 32,
   "xtpm": 26.86,
   "fgm": 67,
   "xfgm": 65.04,
   "fga": 142
  },
  "Kentavious Caldwell-Pope": {
   "gp": 22,
   "tpm": 31,
   "xtpm": 24.47,
   "fgm": 49,
   "xfgm": 40.45,
   "fga": 102
  },
  "Keon Ellis": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 18.72,
   "fgm": 29,
   "xfgm": 31.19,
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
   "gp": 22,
   "tpm": 37,
   "xtpm": 30.82,
   "fgm": 149,
   "xfgm": 123.96,
   "fga": 285
  },
  "Kevin Huerter": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 30.78,
   "fgm": 72,
   "xfgm": 72.08,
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
   "gp": 21,
   "tpm": 52,
   "xtpm": 50.8,
   "fgm": 144,
   "xfgm": 134.99,
   "fga": 322
  },
  "Khaman Maluach": {
   "gp": 20,
   "tpm": 2,
   "xtpm": 2.5,
   "fgm": 60,
   "xfgm": 55.93,
   "fga": 95
  },
  "Khris Middleton": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 7.85,
   "fgm": 18,
   "xfgm": 16.04,
   "fga": 40
  },
  "Kingston Flemings": {
   "gp": 16,
   "tpm": 10,
   "xtpm": 10.26,
   "fgm": 44,
   "xfgm": 49.14,
   "fga": 101
  },
  "Klay Thompson": {
   "gp": 19,
   "tpm": 73,
   "xtpm": 62.42,
   "fgm": 94,
   "xfgm": 84.02,
   "fga": 223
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
   "xtpm": 23.34,
   "fgm": 42,
   "xfgm": 46.37,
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
   "gp": 20,
   "tpm": 13,
   "xtpm": 15.24,
   "fgm": 53,
   "xfgm": 55.72,
   "fga": 112
  },
  "Kris Murray": {
   "gp": 18,
   "tpm": 7,
   "xtpm": 13.5,
   "fgm": 29,
   "xfgm": 30.89,
   "fga": 64
  },
  "Kyle Anderson": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 7,
   "xfgm": 8.28,
   "fga": 17
  },
  "Kyle Filipowski": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 7.09,
   "fgm": 27,
   "xfgm": 28.64,
   "fga": 59
  },
  "Kyle Kuzma": {
   "gp": 20,
   "tpm": 37,
   "xtpm": 38.69,
   "fgm": 96,
   "xfgm": 101.36,
   "fga": 216
  },
  "Kyrie Irving": {
   "gp": 16,
   "tpm": 49,
   "xtpm": 48.51,
   "fgm": 119,
   "xfgm": 114.83,
   "fga": 272
  },
  "Kyshawn George": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 45.97,
   "fgm": 136,
   "xfgm": 131.63,
   "fga": 290
  },
  "LJ Cryer": {
   "gp": 15,
   "tpm": 22,
   "xtpm": 20.48,
   "fgm": 31,
   "xfgm": 31.26,
   "fga": 81
  },
  "LaMelo Ball": {
   "gp": 19,
   "tpm": 63,
   "xtpm": 61.82,
   "fgm": 118,
   "xfgm": 120.97,
   "fga": 290
  },
  "Labaron Philon Jr.": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 7.06,
   "fgm": 18,
   "xfgm": 18.62,
   "fga": 45
  },
  "Landry Shamet": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 38.23,
   "fgm": 79,
   "xfgm": 67.43,
   "fga": 158
  },
  "Larry Nance Jr.": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 15.76,
   "fgm": 32,
   "xfgm": 29.34,
   "fga": 66
  },
  "Lauri Markkanen": {
   "gp": 8,
   "tpm": 29,
   "xtpm": 25.78,
   "fgm": 44,
   "xfgm": 46.39,
   "fga": 113
  },
  "Lawson Lovering": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 2,
   "xfgm": 2.64,
   "fga": 5
  },
  "LeBron James": {
   "gp": 17,
   "tpm": 23,
   "xtpm": 23.3,
   "fgm": 113,
   "xfgm": 110.57,
   "fga": 223
  },
  "Leaky Black": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 15.67,
   "fgm": 21,
   "xfgm": 22.23,
   "fga": 56
  },
  "Leonard Miller": {
   "gp": 12,
   "tpm": 5,
   "xtpm": 10.3,
   "fgm": 26,
   "xfgm": 29.38,
   "fga": 59
  },
  "Liam McNeeley": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 6.37,
   "fgm": 9,
   "xfgm": 14.0,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 33.56,
   "fgm": 68,
   "xfgm": 79.85,
   "fga": 172
  },
  "Luka Dončić": {
   "gp": 19,
   "tpm": 86,
   "xtpm": 87.09,
   "fgm": 220,
   "xfgm": 199.77,
   "fga": 484
  },
  "Luka Garza": {
   "gp": 21,
   "tpm": 18,
   "xtpm": 16.71,
   "fgm": 40,
   "xfgm": 41.34,
   "fga": 90
  },
  "Luke Kennard": {
   "gp": 19,
   "tpm": 32,
   "xtpm": 27.62,
   "fgm": 54,
   "xfgm": 41.36,
   "fga": 108
  },
  "Luke Kornet": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 35.17,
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
   "xtpm": 23.3,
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
   "xtpm": 12.11,
   "fgm": 23,
   "xfgm": 21.91,
   "fga": 55
  },
  "Marcus Smart": {
   "gp": 16,
   "tpm": 20,
   "xtpm": 23.13,
   "fgm": 37,
   "xfgm": 39.66,
   "fga": 98
  },
  "Mario Hezonja": {
   "gp": 21,
   "tpm": 23,
   "xtpm": 24.91,
   "fgm": 70,
   "xfgm": 69.43,
   "fga": 146
  },
  "Marvin Bagley III": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 4.26,
   "fgm": 43,
   "xfgm": 45.47,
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
   "gp": 20,
   "tpm": 43,
   "xtpm": 41.53,
   "fgm": 108,
   "xfgm": 108.38,
   "fga": 230
  },
  "Matisse Thybulle": {
   "gp": 21,
   "tpm": 35,
   "xtpm": 31.64,
   "fgm": 56,
   "xfgm": 50.32,
   "fga": 123
  },
  "Max Christie": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 23.5,
   "fgm": 39,
   "xfgm": 37.95,
   "fga": 92
  },
  "Max Strus": {
   "gp": 14,
   "tpm": 29,
   "xtpm": 27.95,
   "fgm": 37,
   "xfgm": 43.09,
   "fga": 105
  },
  "Meleek Thomas": {
   "gp": 18,
   "tpm": 43,
   "xtpm": 34.76,
   "fgm": 89,
   "xfgm": 82.13,
   "fga": 185
  },
  "Micah Peavy": {
   "gp": 15,
   "tpm": 9,
   "xtpm": 10.71,
   "fgm": 21,
   "xfgm": 30.17,
   "fga": 65
  },
  "Micah Potter": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 6.02,
   "fgm": 12,
   "xfgm": 10.85,
   "fga": 27
  },
  "Michael Porter Jr.": {
   "gp": 19,
   "tpm": 60,
   "xtpm": 55.14,
   "fgm": 121,
   "xfgm": 114.85,
   "fga": 266
  },
  "Mikal Bridges": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 26.8,
   "fgm": 83,
   "xfgm": 81.18,
   "fga": 181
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
   "xtpm": 33.5,
   "fgm": 64,
   "xfgm": 73.37,
   "fga": 172
  },
  "Miles Bridges": {
   "gp": 20,
   "tpm": 32,
   "xtpm": 36.51,
   "fgm": 109,
   "xfgm": 106.95,
   "fga": 230
  },
  "Miles McBride": {
   "gp": 18,
   "tpm": 33,
   "xtpm": 28.06,
   "fgm": 42,
   "xfgm": 38.63,
   "fga": 99
  },
  "Mitchell Robinson": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 34,
   "xfgm": 33.02,
   "fga": 51
  },
  "Mo Bamba": {
   "gp": 16,
   "tpm": 7,
   "xtpm": 4.61,
   "fgm": 55,
   "xfgm": 46.2,
   "fga": 80
  },
  "Mohamed Diawara": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 6.39,
   "fgm": 10,
   "xfgm": 12.11,
   "fga": 27
  },
  "Morez Johnson Jr.": {
   "gp": 19,
   "tpm": 5,
   "xtpm": 8.09,
   "fgm": 48,
   "xfgm": 56.78,
   "fga": 109
  },
  "Moritz Wagner": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 11.34,
   "fgm": 56,
   "xfgm": 49.18,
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
   "xfgm": 61.58,
   "fga": 99
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.75,
   "fgm": 54,
   "xfgm": 58.03,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 14,
   "tpm": 7,
   "xtpm": 7.48,
   "fgm": 13,
   "xfgm": 12.11,
   "fga": 28
  },
  "Naji Marshall": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 21.34,
   "fgm": 71,
   "xfgm": 72.93,
   "fga": 159
  },
  "Nate Ament": {
   "gp": 20,
   "tpm": 17,
   "xtpm": 19.23,
   "fgm": 46,
   "xfgm": 53.15,
   "fga": 112
  },
  "Naz Reid": {
   "gp": 19,
   "tpm": 45,
   "xtpm": 47.43,
   "fgm": 126,
   "xfgm": 146.52,
   "fga": 326
  },
  "Neemias Queta": {
   "gp": 20,
   "tpm": 5,
   "xtpm": 2.91,
   "fgm": 83,
   "xfgm": 79.17,
   "fga": 136
  },
  "Nic Claxton": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 32,
   "xfgm": 30.79,
   "fga": 53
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
   "gp": 20,
   "tpm": 68,
   "xtpm": 70.18,
   "fgm": 138,
   "xfgm": 149.13,
   "fga": 340
  },
  "Nikola Jokić": {
   "gp": 19,
   "tpm": 25,
   "xtpm": 27.49,
   "fgm": 179,
   "xfgm": 155.9,
   "fga": 338
  },
  "Nikola Jović": {
   "gp": 11,
   "tpm": 5,
   "xtpm": 7.13,
   "fgm": 11,
   "xfgm": 15.9,
   "fga": 35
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
   "xtpm": 8.15,
   "fgm": 27,
   "xfgm": 30.59,
   "fga": 65
  },
  "Noa Essengue": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 13.19,
   "fgm": 36,
   "xfgm": 40.41,
   "fga": 81
  },
  "Noah Clowney": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 26.04,
   "fgm": 54,
   "xfgm": 51.99,
   "fga": 119
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.43,
   "fgm": 69,
   "xfgm": 61.36,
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
   "xtpm": 31.02,
   "fgm": 86,
   "xfgm": 86.87,
   "fga": 193
  },
  "OG Anunoby": {
   "gp": 17,
   "tpm": 31,
   "xtpm": 35.28,
   "fgm": 80,
   "xfgm": 94.09,
   "fga": 198
  },
  "Obi Toppin": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 28.51,
   "fgm": 76,
   "xfgm": 75.15,
   "fga": 156
  },
  "Olivier-Maxence Prosper": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 9.37,
   "fgm": 31,
   "xfgm": 35.01,
   "fga": 68
  },
  "Onyeka Okongwu": {
   "gp": 20,
   "tpm": 34,
   "xtpm": 38.88,
   "fgm": 105,
   "xfgm": 101.33,
   "fga": 219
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
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 49,
   "xfgm": 46.37,
   "fga": 80
  },
  "Ousmane Dieng": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 10.96,
   "fgm": 25,
   "xfgm": 21.7,
   "fga": 51
  },
  "P.J. Washington": {
   "gp": 18,
   "tpm": 37,
   "xtpm": 38.82,
   "fgm": 83,
   "xfgm": 85.0,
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
   "gp": 10,
   "tpm": 6,
   "xtpm": 6.06,
   "fgm": 17,
   "xfgm": 18.27,
   "fga": 38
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
   "gp": 20,
   "tpm": 34,
   "xtpm": 33.97,
   "fgm": 171,
   "xfgm": 160.75,
   "fga": 337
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
   "gp": 13,
   "tpm": 14,
   "xtpm": 13.85,
   "fgm": 32,
   "xfgm": 35.97,
   "fga": 76
  },
  "Paul George": {
   "gp": 17,
   "tpm": 55,
   "xtpm": 47.03,
   "fgm": 117,
   "xfgm": 111.33,
   "fga": 262
  },
  "Paul Reed": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 4.96,
   "fgm": 92,
   "xfgm": 86.42,
   "fga": 160
  },
  "Payton Pritchard": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 49.75,
   "fgm": 92,
   "xfgm": 94.75,
   "fga": 235
  },
  "Pelle Larsson": {
   "gp": 17,
   "tpm": 24,
   "xtpm": 19.76,
   "fgm": 62,
   "xfgm": 59.53,
   "fga": 126
  },
  "Pete Nance": {
   "gp": 5,
   "tpm": 3,
   "xtpm": 4.59,
   "fgm": 9,
   "xfgm": 9.4,
   "fga": 22
  },
  "Peyton Watson": {
   "gp": 17,
   "tpm": 21,
   "xtpm": 24.97,
   "fgm": 70,
   "xfgm": 80.55,
   "fga": 169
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
   "xtpm": 29.39,
   "fgm": 69,
   "xfgm": 70.51,
   "fga": 154
  },
  "Quenton Jackson": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 23.34,
   "fgm": 66,
   "xfgm": 66.02,
   "fga": 141
  },
  "Quinten Post": {
   "gp": 14,
   "tpm": 7,
   "xtpm": 11.37,
   "fgm": 22,
   "xfgm": 24.06,
   "fga": 55
  },
  "RJ Barrett": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 26.15,
   "fgm": 113,
   "xfgm": 117.94,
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
   "gp": 19,
   "tpm": 40,
   "xtpm": 38.88,
   "fgm": 61,
   "xfgm": 60.63,
   "fga": 153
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
   "gp": 13,
   "tpm": 6,
   "xtpm": 8.22,
   "fgm": 14,
   "xfgm": 14.38,
   "fga": 34
  },
  "Ronald Holland II": {
   "gp": 17,
   "tpm": 13,
   "xtpm": 15.0,
   "fgm": 35,
   "xfgm": 49.06,
   "fga": 100
  },
  "Royce O'Neale": {
   "gp": 18,
   "tpm": 24,
   "xtpm": 26.17,
   "fgm": 29,
   "xfgm": 30.79,
   "fga": 81
  },
  "Rudy Gobert": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 66,
   "xfgm": 79.97,
   "fga": 130
  },
  "Rui Hachimura": {
   "gp": 18,
   "tpm": 42,
   "xtpm": 35.39,
   "fgm": 97,
   "xfgm": 96.24,
   "fga": 217
  },
  "Ryan Conwell": {
   "gp": 18,
   "tpm": 26,
   "xtpm": 28.39,
   "fgm": 40,
   "xfgm": 44.81,
   "fga": 110
  },
  "Ryan Dunn": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 11.48,
   "fgm": 30,
   "xfgm": 31.06,
   "fga": 66
  },
  "Ryan Kalkbrenner": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 33,
   "xfgm": 31.03,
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
   "xtpm": 35.43,
   "fgm": 85,
   "xfgm": 97.14,
   "fga": 214
  },
  "Saddiq Bey": {
   "gp": 22,
   "tpm": 45,
   "xtpm": 48.6,
   "fgm": 112,
   "xfgm": 121.76,
   "fga": 279
  },
  "Sam Hauser": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 40.08,
   "fgm": 59,
   "xfgm": 50.97,
   "fga": 134
  },
  "Sam Merrill": {
   "gp": 15,
   "tpm": 27,
   "xtpm": 26.97,
   "fgm": 39,
   "xfgm": 39.69,
   "fga": 98
  },
  "Sandro Mamukelashvili": {
   "gp": 21,
   "tpm": 27,
   "xtpm": 27.69,
   "fgm": 67,
   "xfgm": 70.93,
   "fga": 156
  },
  "Santi Aldama": {
   "gp": 11,
   "tpm": 9,
   "xtpm": 11.02,
   "fgm": 26,
   "xfgm": 24.87,
   "fga": 56
  },
  "Scoot Henderson": {
   "gp": 21,
   "tpm": 25,
   "xtpm": 35.8,
   "fgm": 75,
   "xfgm": 91.48,
   "fga": 206
  },
  "Scottie Barnes": {
   "gp": 15,
   "tpm": 17,
   "xtpm": 19.54,
   "fgm": 165,
   "xfgm": 153.95,
   "fga": 326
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
   "xfgm": 7.62,
   "fga": 18
  },
  "Shai Gilgeous-Alexander": {
   "gp": 20,
   "tpm": 49,
   "xtpm": 46.51,
   "fgm": 232,
   "xfgm": 217.11,
   "fga": 483
  },
  "Sidy Cissoko": {
   "gp": 21,
   "tpm": 30,
   "xtpm": 31.04,
   "fgm": 57,
   "xfgm": 56.57,
   "fga": 128
  },
  "Simone Fontecchio": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 8.89,
   "fgm": 14,
   "xfgm": 15.46,
   "fga": 36
  },
  "Sion James": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 26.06,
   "fgm": 36,
   "xfgm": 46.52,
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
   "xtpm": 33.19,
   "fgm": 80,
   "xfgm": 65.53,
   "fga": 160
  },
  "Stephon Castle": {
   "gp": 22,
   "tpm": 55,
   "xtpm": 49.47,
   "fgm": 141,
   "xfgm": 142.96,
   "fga": 318
  },
  "Steven Adams": {
   "gp": 7,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 11,
   "xfgm": 13.2,
   "fga": 22
  },
  "Svi Mykhailiuk": {
   "gp": 20,
   "tpm": 33,
   "xtpm": 31.19,
   "fgm": 50,
   "xfgm": 50.69,
   "fga": 127
  },
  "T.J. McConnell": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.7,
   "fgm": 34,
   "xfgm": 30.52,
   "fga": 65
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
   "gp": 22,
   "tpm": 23,
   "xtpm": 25.82,
   "fgm": 87,
   "xfgm": 93.14,
   "fga": 188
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
   "gp": 17,
   "tpm": 17,
   "xtpm": 14.58,
   "fgm": 51,
   "xfgm": 46.47,
   "fga": 95
  },
  "Terance Mann": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.3,
   "fgm": 5,
   "xfgm": 7.97,
   "fga": 19
  },
  "Terrence Shannon Jr": {
   "gp": 19,
   "tpm": 26,
   "xtpm": 23.86,
   "fgm": 82,
   "xfgm": 83.09,
   "fga": 173
  },
  "Thomas Bryant": {
   "gp": 15,
   "tpm": 14,
   "xtpm": 14.89,
   "fgm": 36,
   "xfgm": 35.51,
   "fga": 76
  },
  "Tidjane Salaün": {
   "gp": 17,
   "tpm": 15,
   "xtpm": 15.98,
   "fgm": 28,
   "xfgm": 28.75,
   "fga": 66
  },
  "Tim Hardaway Jr.": {
   "gp": 13,
   "tpm": 10,
   "xtpm": 15.91,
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
   "gp": 21,
   "tpm": 53,
   "xtpm": 50.86,
   "fgm": 91,
   "xfgm": 87.78,
   "fga": 206
  },
  "Trae Young": {
   "gp": 21,
   "tpm": 48,
   "xtpm": 47.28,
   "fgm": 101,
   "xfgm": 108.03,
   "fga": 261
  },
  "Trayce Jackson-Davis": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 17.6,
   "fga": 30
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
   "xtpm": 30.43,
   "fgm": 55,
   "xfgm": 60.58,
   "fga": 151
  },
  "Tre Jones": {
   "gp": 20,
   "tpm": 6,
   "xtpm": 9.56,
   "fgm": 81,
   "xfgm": 92.53,
   "fga": 168
  },
  "Tre Mann": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.11,
   "fgm": 4,
   "xfgm": 6.51,
   "fga": 13
  },
  "Trendon Watford": {
   "gp": 9,
   "tpm": 3,
   "xtpm": 3.52,
   "fgm": 16,
   "xfgm": 17.82,
   "fga": 33
  },
  "Trevon Brazile": {
   "gp": 19,
   "tpm": 12,
   "xtpm": 11.74,
   "fgm": 43,
   "xfgm": 39.69,
   "fga": 78
  },
  "Trey Lyles": {
   "gp": 22,
   "tpm": 26,
   "xtpm": 25.34,
   "fgm": 50,
   "xfgm": 43.71,
   "fga": 103
  },
  "Trey Murphy III": {
   "gp": 13,
   "tpm": 31,
   "xtpm": 29.62,
   "fgm": 74,
   "xfgm": 70.53,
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
   "xtpm": 49.34,
   "fgm": 88,
   "xfgm": 74.52,
   "fga": 186
  },
  "Ty Jerome": {
   "gp": 17,
   "tpm": 42,
   "xtpm": 43.71,
   "fgm": 138,
   "xfgm": 125.47,
   "fga": 303
  },
  "Tyler Herro": {
   "gp": 20,
   "tpm": 57,
   "xtpm": 50.84,
   "fgm": 151,
   "xfgm": 145.73,
   "fga": 324
  },
  "Tyler Kolek": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 11.67,
   "fgm": 25,
   "xfgm": 28.82,
   "fga": 64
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
   "gp": 5,
   "tpm": 12,
   "xtpm": 11.0,
   "fgm": 35,
   "xfgm": 29.76,
   "fga": 69
  },
  "Tyrese Maxey": {
   "gp": 21,
   "tpm": 50,
   "xtpm": 50.12,
   "fgm": 175,
   "xfgm": 169.89,
   "fga": 364
  },
  "Tyrese Proctor": {
   "gp": 20,
   "tpm": 29,
   "xtpm": 24.41,
   "fgm": 63,
   "xfgm": 58.26,
   "fga": 133
  },
  "Tyus Jones": {
   "gp": 17,
   "tpm": 4,
   "xtpm": 6.33,
   "fgm": 13,
   "xfgm": 16.99,
   "fga": 40
  },
  "VJ Edgecombe": {
   "gp": 21,
   "tpm": 32,
   "xtpm": 34.41,
   "fgm": 110,
   "xfgm": 114.66,
   "fga": 240
  },
  "Victor Wembanyama": {
   "gp": 20,
   "tpm": 41,
   "xtpm": 45.8,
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
   "xfgm": 106.36,
   "fga": 170
  },
  "Walter Clayton Jr.": {
   "gp": 19,
   "tpm": 24,
   "xtpm": 22.24,
   "fgm": 49,
   "xfgm": 48.31,
   "fga": 113
  },
  "Wendell Carter Jr.": {
   "gp": 19,
   "tpm": 19,
   "xtpm": 17.48,
   "fgm": 86,
   "xfgm": 75.3,
   "fga": 152
  },
  "Will Richard": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 19.23,
   "fgm": 46,
   "xfgm": 46.27,
   "fga": 100
  },
  "Will Riley": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 6.78,
   "fgm": 19,
   "xfgm": 20.75,
   "fga": 43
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
   "gp": 21,
   "tpm": 41,
   "xtpm": 39.89,
   "fgm": 140,
   "xfgm": 142.91,
   "fga": 306
  },
  "Yves Missi": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 22,
   "xfgm": 31.02,
   "fga": 52
  },
  "Zaccharie Risacher": {
   "gp": 20,
   "tpm": 20,
   "xtpm": 24.04,
   "fgm": 72,
   "xfgm": 77.32,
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
   "xfgm": 50.05,
   "fga": 88
  },
  "Zach LaVine": {
   "gp": 16,
   "tpm": 42,
   "xtpm": 37.8,
   "fgm": 112,
   "xfgm": 97.82,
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
   "xtpm": 22.71,
   "fgm": 53,
   "xfgm": 45.52,
   "fga": 102
  },
  "Zion Williamson": {
   "gp": 19,
   "tpm": 8,
   "xtpm": 6.0,
   "fgm": 159,
   "xfgm": 154.11,
   "fga": 264
  },
  "Zuby Ejiofor": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.82,
   "fgm": 26,
   "xfgm": 27.85,
   "fga": 53
  },
  "Zyon Pullin": {
   "gp": 7,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 8,
   "xfgm": 6.04,
   "fga": 13
  }
 }
};
