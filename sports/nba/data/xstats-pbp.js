// ============================================================
//  x3PM / xFGM der laufenden Saison aus Play-by-Play
//  Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data (nicht unser Projekt, frei veröffentlichte Daten)
//  Methode: Josh Lloyd (joshlloydfantasy.com/research/xstats-method)
//  Erzeugt von scripts/xstats-pbp.py am 2026-12-29 · Saison 2026-27 · Stand 2026-12-28
//  Wird von scripts/build-live-projections.js gelesen (3PM, FG%).
//  META {"season": "2026-27", "assetUpdated": "Tue, 29 Dec 2026 13:07:10 GMT"}
// ============================================================
const XSTATS_PBP = {
 "meta": {
  "season": "2026-27",
  "through": "2026-12-28",
  "players": 506,
  "games": 481,
  "shots": 84034,
  "assetUpdated": "Tue, 29 Dec 2026 13:07:10 GMT",
  "zoneRates": {
   "C3": 0.3728,
   "AB3": 0.3537,
   "RA": 0.6564,
   "PAINT": 0.4397,
   "MID": 0.4033
  },
  "source": "Play-by-Play: Ramiro Bentes, github.com/ramirobentes/nba_data"
 },
 "players": {
  "AJ Dybantsa": {
   "gp": 29,
   "tpm": 30,
   "xtpm": 38.39,
   "fgm": 176,
   "xfgm": 202.15,
   "fga": 415
  },
  "AJ Green": {
   "gp": 32,
   "tpm": 62,
   "xtpm": 54.78,
   "fgm": 69,
   "xfgm": 62.06,
   "fga": 169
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
   "gp": 27,
   "tpm": 23,
   "xtpm": 32.81,
   "fgm": 98,
   "xfgm": 117.47,
   "fga": 237
  },
  "Aaron Nesmith": {
   "gp": 28,
   "tpm": 56,
   "xtpm": 54.02,
   "fgm": 121,
   "xfgm": 123.79,
   "fga": 282
  },
  "Aaron Wiggins": {
   "gp": 26,
   "tpm": 70,
   "xtpm": 62.54,
   "fgm": 135,
   "xfgm": 129.13,
   "fga": 308
  },
  "Ace Bailey": {
   "gp": 33,
   "tpm": 60,
   "xtpm": 65.42,
   "fgm": 197,
   "xfgm": 178.2,
   "fga": 402
  },
  "Aday Mara": {
   "gp": 27,
   "tpm": 2,
   "xtpm": 1.41,
   "fgm": 140,
   "xfgm": 129.6,
   "fga": 224
  },
  "Adem Bona": {
   "gp": 24,
   "tpm": 0,
   "xtpm": 1.43,
   "fgm": 33,
   "xfgm": 39.49,
   "fga": 65
  },
  "Adou Thiero": {
   "gp": 15,
   "tpm": 1,
   "xtpm": 2.91,
   "fgm": 12,
   "xfgm": 17.79,
   "fga": 32
  },
  "Ajay Mitchell": {
   "gp": 25,
   "tpm": 26,
   "xtpm": 27.43,
   "fgm": 169,
   "xfgm": 168.19,
   "fga": 345
  },
  "Al Horford": {
   "gp": 28,
   "tpm": 27,
   "xtpm": 33.52,
   "fgm": 46,
   "xfgm": 55.01,
   "fga": 135
  },
  "Alex Caruso": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 27.74,
   "fgm": 59,
   "xfgm": 56.81,
   "fga": 129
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
   "gp": 16,
   "tpm": 3,
   "xtpm": 3.95,
   "fgm": 10,
   "xfgm": 10.7,
   "fga": 22
  },
  "Alex Sarr": {
   "gp": 32,
   "tpm": 45,
   "xtpm": 41.67,
   "fgm": 132,
   "xfgm": 128.59,
   "fga": 271
  },
  "Alijah Martin": {
   "gp": 30,
   "tpm": 24,
   "xtpm": 19.43,
   "fgm": 55,
   "xfgm": 51.11,
   "fga": 108
  },
  "Allen Graves": {
   "gp": 32,
   "tpm": 25,
   "xtpm": 30.43,
   "fgm": 69,
   "xfgm": 80.68,
   "fga": 173
  },
  "Alperen Sengun": {
   "gp": 28,
   "tpm": 26,
   "xtpm": 23.11,
   "fgm": 244,
   "xfgm": 235.6,
   "fga": 437
  },
  "Alpha Diallo": {
   "gp": 13,
   "tpm": 3,
   "xtpm": 4.64,
   "fgm": 9,
   "xfgm": 11.17,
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
   "gp": 30,
   "tpm": 18,
   "xtpm": 15.77,
   "fgm": 193,
   "xfgm": 184.02,
   "fga": 334
  },
  "Andre Drummond": {
   "gp": 22,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 32,
   "xfgm": 45.55,
   "fga": 76
  },
  "Andrew Nembhard": {
   "gp": 28,
   "tpm": 49,
   "xtpm": 49.69,
   "fgm": 121,
   "xfgm": 136.51,
   "fga": 319
  },
  "Andrew Wiggins": {
   "gp": 30,
   "tpm": 36,
   "xtpm": 38.98,
   "fgm": 84,
   "xfgm": 88.33,
   "fga": 205
  },
  "Anfernee Simons": {
   "gp": 32,
   "tpm": 70,
   "xtpm": 64.61,
   "fgm": 108,
   "xfgm": 104.64,
   "fga": 260
  },
  "Anthony Black": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 42.04,
   "fgm": 123,
   "xfgm": 133.96,
   "fga": 291
  },
  "Anthony Davis": {
   "gp": 27,
   "tpm": 18,
   "xtpm": 19.16,
   "fgm": 250,
   "xfgm": 239.56,
   "fga": 474
  },
  "Anthony Edwards": {
   "gp": 4,
   "tpm": 18,
   "xtpm": 15.99,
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
   "xtpm": 2.87,
   "fgm": 7,
   "xfgm": 7.25,
   "fga": 15
  },
  "Ausar Thompson": {
   "gp": 31,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 144,
   "xfgm": 157.74,
   "fga": 273
  },
  "Austin Reaves": {
   "gp": 26,
   "tpm": 64,
   "xtpm": 61.7,
   "fgm": 220,
   "xfgm": 208.35,
   "fga": 460
  },
  "Ayo Dosunmu": {
   "gp": 34,
   "tpm": 70,
   "xtpm": 60.98,
   "fgm": 235,
   "xfgm": 232.16,
   "fga": 474
  },
  "Baba Miller": {
   "gp": 25,
   "tpm": 7,
   "xtpm": 8.9,
   "fgm": 44,
   "xfgm": 42.61,
   "fga": 84
  },
  "Bam Adebayo": {
   "gp": 32,
   "tpm": 31,
   "xtpm": 38.01,
   "fgm": 211,
   "xfgm": 192.89,
   "fga": 409
  },
  "Baylor Scheierman": {
   "gp": 31,
   "tpm": 45,
   "xtpm": 38.62,
   "fgm": 74,
   "xfgm": 68.95,
   "fga": 170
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
   "gp": 14,
   "tpm": 6,
   "xtpm": 11.0,
   "fgm": 25,
   "xfgm": 32.88,
   "fga": 70
  },
  "Bennett Stirtz": {
   "gp": 32,
   "tpm": 61,
   "xtpm": 52.23,
   "fgm": 98,
   "xfgm": 90.3,
   "fga": 218
  },
  "Bilal Coulibaly": {
   "gp": 32,
   "tpm": 23,
   "xtpm": 30.92,
   "fgm": 75,
   "xfgm": 80.22,
   "fga": 168
  },
  "Blake Wesley": {
   "gp": 7,
   "tpm": 3,
   "xtpm": 4.3,
   "fgm": 5,
   "xfgm": 10.84,
   "fga": 23
  },
  "Bobby Portis Jr.": {
   "gp": 32,
   "tpm": 44,
   "xtpm": 47.64,
   "fgm": 86,
   "xfgm": 95.65,
   "fga": 229
  },
  "Bogdan Bogdanović": {
   "gp": 27,
   "tpm": 25,
   "xtpm": 22.91,
   "fgm": 39,
   "xfgm": 33.78,
   "fga": 88
  },
  "Bogoljub Marković": {
   "gp": 6,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 2,
   "xfgm": 2.32,
   "fga": 4
  },
  "Bones Hyland": {
   "gp": 29,
   "tpm": 77,
   "xtpm": 63.88,
   "fgm": 127,
   "xfgm": 118.46,
   "fga": 279
  },
  "Braden Smith": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 7.5,
   "fgm": 27,
   "xfgm": 29.53,
   "fga": 66
  },
  "Branden Carlson": {
   "gp": 19,
   "tpm": 3,
   "xtpm": 7.17,
   "fgm": 15,
   "xfgm": 18.08,
   "fga": 38
  },
  "Brandin Podziemski": {
   "gp": 31,
   "tpm": 90,
   "xtpm": 78.65,
   "fgm": 182,
   "xfgm": 158.21,
   "fga": 382
  },
  "Brandon Ingram": {
   "gp": 14,
   "tpm": 19,
   "xtpm": 19.92,
   "fgm": 76,
   "xfgm": 79.46,
   "fga": 188
  },
  "Brandon Miller": {
   "gp": 29,
   "tpm": 77,
   "xtpm": 93.02,
   "fgm": 203,
   "xfgm": 222.13,
   "fga": 527
  },
  "Brandon Williams": {
   "gp": 26,
   "tpm": 20,
   "xtpm": 25.54,
   "fgm": 96,
   "xfgm": 103.15,
   "fga": 226
  },
  "Brayden Burries": {
   "gp": 33,
   "tpm": 40,
   "xtpm": 44.86,
   "fgm": 145,
   "xfgm": 151.84,
   "fga": 330
  },
  "Brice Sensabaugh": {
   "gp": 33,
   "tpm": 65,
   "xtpm": 55.45,
   "fgm": 144,
   "xfgm": 123.88,
   "fga": 300
  },
  "Bronny James": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 1.06,
   "fgm": 5,
   "xfgm": 3.25,
   "fga": 7
  },
  "Brook Lopez": {
   "gp": 31,
   "tpm": 61,
   "xtpm": 49.45,
   "fgm": 148,
   "xfgm": 131.14,
   "fga": 294
  },
  "Brooks Barnhizer": {
   "gp": 20,
   "tpm": 1,
   "xtpm": 1.81,
   "fgm": 10,
   "xfgm": 12.1,
   "fga": 23
  },
  "Bruce Thornton": {
   "gp": 16,
   "tpm": 6,
   "xtpm": 4.97,
   "fgm": 13,
   "xfgm": 10.61,
   "fga": 26
  },
  "Bryce Hopkins": {
   "gp": 12,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 19,
   "xfgm": 19.38,
   "fga": 36
  },
  "Bryce McGowens": {
   "gp": 20,
   "tpm": 14,
   "xtpm": 12.2,
   "fgm": 39,
   "xfgm": 36.89,
   "fga": 79
  },
  "Bub Carrington": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 26.72,
   "fgm": 40,
   "xfgm": 38.61,
   "fga": 100
  },
  "Buddy Hield": {
   "gp": 29,
   "tpm": 74,
   "xtpm": 57.1,
   "fgm": 110,
   "xfgm": 94.23,
   "fga": 225
  },
  "CJ McCollum": {
   "gp": 14,
   "tpm": 25,
   "xtpm": 25.13,
   "fgm": 74,
   "xfgm": 75.24,
   "fga": 171
  },
  "Cade Cunningham": {
   "gp": 15,
   "tpm": 29,
   "xtpm": 32.66,
   "fgm": 128,
   "xfgm": 125.02,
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
   "gp": 23,
   "tpm": 34,
   "xtpm": 27.84,
   "fgm": 68,
   "xfgm": 60.75,
   "fga": 144
  },
  "Caleb Wilson": {
   "gp": 11,
   "tpm": 23,
   "xtpm": 26.72,
   "fgm": 71,
   "xfgm": 78.53,
   "fga": 170
  },
  "Cam Christie": {
   "gp": 14,
   "tpm": 8,
   "xtpm": 7.86,
   "fgm": 15,
   "xfgm": 18.02,
   "fga": 41
  },
  "Cam Spencer": {
   "gp": 34,
   "tpm": 75,
   "xtpm": 58.14,
   "fgm": 165,
   "xfgm": 134.94,
   "fga": 329
  },
  "Cam Thomas": {
   "gp": 12,
   "tpm": 15,
   "xtpm": 13.85,
   "fgm": 45,
   "xfgm": 42.86,
   "fga": 98
  },
  "Cam Whitmore": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 7,
   "xfgm": 5.79,
   "fga": 11
  },
  "Cameron Boozer": {
   "gp": 20,
   "tpm": 31,
   "xtpm": 36.96,
   "fgm": 100,
   "xfgm": 112.96,
   "fga": 244
  },
  "Cameron Carr": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 9.25,
   "fgm": 13,
   "xfgm": 15.28,
   "fga": 37
  },
  "Cameron Johnson": {
   "gp": 28,
   "tpm": 51,
   "xtpm": 55.38,
   "fgm": 116,
   "xfgm": 115.78,
   "fga": 267
  },
  "Caris LeVert": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 3.18,
   "fgm": 10,
   "xfgm": 13.23,
   "fga": 27
  },
  "Carson Cooper": {
   "gp": 5,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 2,
   "xfgm": 2.85,
   "fga": 5
  },
  "Carter Bryant": {
   "gp": 33,
   "tpm": 39,
   "xtpm": 40.13,
   "fgm": 61,
   "xfgm": 62.21,
   "fga": 148
  },
  "Cason Wallace": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.58,
   "fgm": 8,
   "xfgm": 9.27,
   "fga": 20
  },
  "Cedric Coward": {
   "gp": 33,
   "tpm": 88,
   "xtpm": 78.24,
   "fgm": 209,
   "xfgm": 197.53,
   "fga": 450
  },
  "Chaney Johnson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 9.68,
   "fgm": 22,
   "xfgm": 27.55,
   "fga": 59
  },
  "Charles Bassey": {
   "gp": 31,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 120,
   "xfgm": 103.43,
   "fga": 187
  },
  "Chaz Lanier": {
   "gp": 18,
   "tpm": 17,
   "xtpm": 13.26,
   "fgm": 23,
   "xfgm": 18.16,
   "fga": 47
  },
  "Chet Holmgren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 2.14,
   "fgm": 11,
   "xfgm": 14.59,
   "fga": 27
  },
  "Chris Cenac Jr.": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.32,
   "fgm": 11,
   "xfgm": 13.96,
   "fga": 28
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
   "xtpm": 11.79,
   "fgm": 13,
   "xfgm": 15.04,
   "fga": 39
  },
  "Christian Anderson": {
   "gp": 30,
   "tpm": 44,
   "xtpm": 39.75,
   "fgm": 76,
   "xfgm": 70.47,
   "fga": 174
  },
  "Christian Braun": {
   "gp": 30,
   "tpm": 47,
   "xtpm": 43.67,
   "fgm": 143,
   "xfgm": 136.04,
   "fga": 281
  },
  "Clint Capela": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 16.64,
   "fga": 27
  },
  "Coby White": {
   "gp": 21,
   "tpm": 51,
   "xtpm": 51.37,
   "fgm": 124,
   "xfgm": 133.99,
   "fga": 300
  },
  "Cody Williams": {
   "gp": 16,
   "tpm": 3,
   "xtpm": 3.26,
   "fgm": 7,
   "xfgm": 10.49,
   "fga": 22
  },
  "Colin Castleton": {
   "gp": 9,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 8,
   "xfgm": 7.23,
   "fga": 12
  },
  "Collin Gillespie": {
   "gp": 27,
   "tpm": 64,
   "xtpm": 60.7,
   "fgm": 101,
   "xfgm": 93.36,
   "fga": 238
  },
  "Collin Murray-Boyles": {
   "gp": 26,
   "tpm": 14,
   "xtpm": 14.99,
   "fgm": 108,
   "xfgm": 118.5,
   "fga": 220
  },
  "Collin Sexton": {
   "gp": 31,
   "tpm": 31,
   "xtpm": 37.8,
   "fgm": 116,
   "xfgm": 119.8,
   "fga": 258
  },
  "Cooper Flagg": {
   "gp": 29,
   "tpm": 44,
   "xtpm": 52.17,
   "fgm": 264,
   "xfgm": 254.57,
   "fga": 536
  },
  "Corey Kispert": {
   "gp": 23,
   "tpm": 41,
   "xtpm": 40.4,
   "fgm": 77,
   "xfgm": 72.17,
   "fga": 169
  },
  "Cormac Ryan": {
   "gp": 5,
   "tpm": 5,
   "xtpm": 2.89,
   "fgm": 6,
   "xfgm": 5.3,
   "fga": 12
  },
  "Craig Porter Jr.": {
   "gp": 23,
   "tpm": 6,
   "xtpm": 5.75,
   "fgm": 21,
   "xfgm": 22.74,
   "fga": 47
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
   "gp": 21,
   "tpm": 12,
   "xtpm": 13.87,
   "fgm": 19,
   "xfgm": 21.1,
   "fga": 52
  },
  "Dailyn Swain": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 3.89,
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
   "gp": 10,
   "tpm": 6,
   "xtpm": 6.07,
   "fgm": 10,
   "xfgm": 11.54,
   "fga": 26
  },
  "Damian Lillard": {
   "gp": 18,
   "tpm": 56,
   "xtpm": 58.13,
   "fgm": 106,
   "xfgm": 114.23,
   "fga": 271
  },
  "Daniel Gafford": {
   "gp": 30,
   "tpm": 10,
   "xtpm": 4.99,
   "fgm": 128,
   "xfgm": 108.25,
   "fga": 187
  },
  "Daniss Jenkins": {
   "gp": 32,
   "tpm": 76,
   "xtpm": 66.8,
   "fgm": 169,
   "xfgm": 165.06,
   "fga": 383
  },
  "Danny Wolf": {
   "gp": 27,
   "tpm": 53,
   "xtpm": 43.28,
   "fgm": 78,
   "xfgm": 84.2,
   "fga": 191
  },
  "Darius Acuff Jr.": {
   "gp": 30,
   "tpm": 89,
   "xtpm": 94.17,
   "fgm": 277,
   "xfgm": 296.02,
   "fga": 683
  },
  "Darius Garland": {
   "gp": 28,
   "tpm": 63,
   "xtpm": 60.94,
   "fgm": 192,
   "xfgm": 178.42,
   "fga": 410
  },
  "Darryn Peterson": {
   "gp": 27,
   "tpm": 44,
   "xtpm": 51.07,
   "fgm": 146,
   "xfgm": 153.08,
   "fga": 356
  },
  "David Jones Garcia": {
   "gp": 11,
   "tpm": 1,
   "xtpm": 2.12,
   "fgm": 5,
   "xfgm": 8.81,
   "fga": 19
  },
  "Davion Mitchell": {
   "gp": 31,
   "tpm": 59,
   "xtpm": 54.01,
   "fgm": 172,
   "xfgm": 165.87,
   "fga": 349
  },
  "Day'Ron Sharpe": {
   "gp": 31,
   "tpm": 10,
   "xtpm": 10.06,
   "fgm": 107,
   "xfgm": 111.56,
   "fga": 192
  },
  "De'Aaron Fox": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 25.7,
   "fgm": 94,
   "xfgm": 93.28,
   "fga": 201
  },
  "De'Andre Hunter": {
   "gp": 28,
   "tpm": 58,
   "xtpm": 52.28,
   "fgm": 137,
   "xfgm": 130.38,
   "fga": 305
  },
  "De'Anthony Melton": {
   "gp": 24,
   "tpm": 54,
   "xtpm": 47.43,
   "fgm": 77,
   "xfgm": 81.1,
   "fga": 199
  },
  "DeAndre Jordan": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 10,
   "xfgm": 9.19,
   "fga": 14
  },
  "DeMar DeRozan": {
   "gp": 26,
   "tpm": 4,
   "xtpm": 9.74,
   "fgm": 80,
   "xfgm": 87.31,
   "fga": 195
  },
  "Dean Wade": {
   "gp": 20,
   "tpm": 21,
   "xtpm": 18.88,
   "fgm": 32,
   "xfgm": 31.11,
   "fga": 73
  },
  "Deandre Ayton": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 47,
   "xfgm": 40.91,
   "fga": 68
  },
  "Dejounte Murray": {
   "gp": 19,
   "tpm": 18,
   "xtpm": 22.14,
   "fgm": 90,
   "xfgm": 98.23,
   "fga": 211
  },
  "Deni Avdija": {
   "gp": 30,
   "tpm": 57,
   "xtpm": 62.78,
   "fgm": 223,
   "xfgm": 238.35,
   "fga": 484
  },
  "Dennis Schröder": {
   "gp": 20,
   "tpm": 19,
   "xtpm": 22.36,
   "fgm": 63,
   "xfgm": 74.18,
   "fga": 161
  },
  "Derik Queen": {
   "gp": 34,
   "tpm": 14,
   "xtpm": 14.24,
   "fgm": 133,
   "xfgm": 144.71,
   "fga": 273
  },
  "Derrick Jones Jr.": {
   "gp": 30,
   "tpm": 42,
   "xtpm": 34.28,
   "fgm": 114,
   "xfgm": 106.18,
   "fga": 216
  },
  "Derrick White": {
   "gp": 30,
   "tpm": 61,
   "xtpm": 63.62,
   "fgm": 149,
   "xfgm": 149.69,
   "fga": 353
  },
  "Desmond Bane": {
   "gp": 30,
   "tpm": 126,
   "xtpm": 102.03,
   "fgm": 192,
   "xfgm": 172.89,
   "fga": 426
  },
  "Devin Booker": {
   "gp": 32,
   "tpm": 74,
   "xtpm": 73.3,
   "fgm": 282,
   "xfgm": 262.97,
   "fga": 614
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
   "gp": 31,
   "tpm": 57,
   "xtpm": 57.43,
   "fgm": 131,
   "xfgm": 134.69,
   "fga": 314
  },
  "Dillon Brooks": {
   "gp": 27,
   "tpm": 55,
   "xtpm": 45.45,
   "fgm": 180,
   "xfgm": 160.45,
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
   "gp": 29,
   "tpm": 7,
   "xtpm": 6.03,
   "fgm": 165,
   "xfgm": 150.95,
   "fga": 268
  },
  "Dominick Barlow": {
   "gp": 14,
   "tpm": 2,
   "xtpm": 2.57,
   "fgm": 53,
   "xfgm": 48.51,
   "fga": 81
  },
  "Donovan Clingan": {
   "gp": 32,
   "tpm": 24,
   "xtpm": 25.84,
   "fgm": 151,
   "xfgm": 144.42,
   "fga": 264
  },
  "Donovan Mitchell": {
   "gp": 32,
   "tpm": 85,
   "xtpm": 85.87,
   "fgm": 292,
   "xfgm": 273.95,
   "fga": 599
  },
  "Donte DiVincenzo": {
   "gp": 2,
   "tpm": 6,
   "xtpm": 6.46,
   "fgm": 7,
   "xfgm": 7.56,
   "fga": 20
  },
  "Dorian Finney-Smith": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 3.22,
   "fgm": 3,
   "xfgm": 4.53,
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
   "xtpm": 17.82,
   "fgm": 38,
   "xfgm": 44.63,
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
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 0,
   "xfgm": 0.0,
   "fga": 0
  },
  "Dru Smith": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 7.13,
   "fgm": 9,
   "xfgm": 16.34,
   "fga": 37
  },
  "Duncan Robinson": {
   "gp": 25,
   "tpm": 84,
   "xtpm": 73.94,
   "fgm": 117,
   "xfgm": 108.3,
   "fga": 274
  },
  "Duop Reath": {
   "gp": 10,
   "tpm": 3,
   "xtpm": 4.26,
   "fgm": 8,
   "xfgm": 9.08,
   "fga": 20
  },
  "Dylan Cardwell": {
   "gp": 20,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 27,
   "xfgm": 28.61,
   "fga": 49
  },
  "Dylan Harper": {
   "gp": 27,
   "tpm": 31,
   "xtpm": 37.61,
   "fgm": 204,
   "xfgm": 198.84,
   "fga": 402
  },
  "Dyson Daniels": {
   "gp": 31,
   "tpm": 12,
   "xtpm": 20.3,
   "fgm": 130,
   "xfgm": 133.34,
   "fga": 265
  },
  "Ebuka Okorie": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 9.2,
   "fgm": 36,
   "xfgm": 40.02,
   "fga": 86
  },
  "Egor Dëmin": {
   "gp": 25,
   "tpm": 50,
   "xtpm": 56.84,
   "fgm": 84,
   "xfgm": 100.14,
   "fga": 239
  },
  "Elijah Harkless": {
   "gp": 13,
   "tpm": 6,
   "xtpm": 5.01,
   "fgm": 11,
   "xfgm": 18.05,
   "fga": 37
  },
  "Emanuel Sharp": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 33.4,
   "fgm": 53,
   "xfgm": 55.03,
   "fga": 139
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
   "gp": 22,
   "tpm": 37,
   "xtpm": 30.57,
   "fgm": 135,
   "xfgm": 125.92,
   "fga": 253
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
   "xtpm": 36.68,
   "fgm": 212,
   "xfgm": 213.88,
   "fga": 445
  },
  "Fred VanVleet": {
   "gp": 26,
   "tpm": 66,
   "xtpm": 63.8,
   "fgm": 110,
   "xfgm": 104.29,
   "fga": 268
  },
  "GG Jackson": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 11.08,
   "fgm": 27,
   "xfgm": 33.4,
   "fga": 71
  },
  "Gabe Vincent": {
   "gp": 13,
   "tpm": 11,
   "xtpm": 13.48,
   "fgm": 19,
   "xfgm": 24.39,
   "fga": 62
  },
  "Gary Payton II": {
   "gp": 30,
   "tpm": 11,
   "xtpm": 18.96,
   "fgm": 69,
   "xfgm": 71.97,
   "fga": 144
  },
  "Gary Trent Jr.": {
   "gp": 16,
   "tpm": 23,
   "xtpm": 23.81,
   "fgm": 36,
   "xfgm": 41.63,
   "fga": 103
  },
  "Georges Niang": {
   "gp": 33,
   "tpm": 37,
   "xtpm": 46.44,
   "fgm": 83,
   "xfgm": 88.46,
   "fga": 213
  },
  "Giannis Antetokounmpo": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 22.99,
   "fgm": 314,
   "xfgm": 288.44,
   "fga": 526
  },
  "Goga Bitadze": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.73,
   "fgm": 59,
   "xfgm": 58.73,
   "fga": 94
  },
  "Gradey Dick": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 13.97,
   "fgm": 58,
   "xfgm": 64.35,
   "fga": 125
  },
  "Graham Ike": {
   "gp": 18,
   "tpm": 5,
   "xtpm": 4.62,
   "fgm": 23,
   "xfgm": 27.16,
   "fga": 54
  },
  "Grant Nelson": {
   "gp": 16,
   "tpm": 1,
   "xtpm": 1.08,
   "fgm": 18,
   "xfgm": 20.09,
   "fga": 33
  },
  "Grant Williams": {
   "gp": 18,
   "tpm": 32,
   "xtpm": 29.82,
   "fgm": 54,
   "xfgm": 50.36,
   "fga": 123
  },
  "Grayson Allen": {
   "gp": 26,
   "tpm": 76,
   "xtpm": 62.8,
   "fgm": 115,
   "xfgm": 104.21,
   "fga": 255
  },
  "Gui Santos": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 30.71,
   "fgm": 89,
   "xfgm": 90.98,
   "fga": 195
  },
  "Hannes Steinbach": {
   "gp": 11,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 18,
   "xfgm": 20.15,
   "fga": 34
  },
  "Harrison Barnes": {
   "gp": 29,
   "tpm": 24,
   "xtpm": 25.83,
   "fgm": 39,
   "xfgm": 47.08,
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
   "gp": 32,
   "tpm": 28,
   "xtpm": 33.91,
   "fgm": 66,
   "xfgm": 91.4,
   "fga": 197
  },
  "Hugo González": {
   "gp": 32,
   "tpm": 18,
   "xtpm": 23.8,
   "fgm": 45,
   "xfgm": 51.11,
   "fga": 113
  },
  "Immanuel Quickley": {
   "gp": 29,
   "tpm": 72,
   "xtpm": 77.83,
   "fgm": 171,
   "xfgm": 172.37,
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
   "gp": 31,
   "tpm": 33,
   "xtpm": 35.14,
   "fgm": 81,
   "xfgm": 85.27,
   "fga": 178
  },
  "Isaiah Collier": {
   "gp": 22,
   "tpm": 12,
   "xtpm": 8.21,
   "fgm": 48,
   "xfgm": 46.17,
   "fga": 98
  },
  "Isaiah Crawford": {
   "gp": 20,
   "tpm": 5,
   "xtpm": 4.66,
   "fgm": 11,
   "xfgm": 10.35,
   "fga": 23
  },
  "Isaiah Evans": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 4.34,
   "fgm": 5,
   "xfgm": 7.84,
   "fga": 18
  },
  "Isaiah Hartenstein": {
   "gp": 29,
   "tpm": 6,
   "xtpm": 5.1,
   "fgm": 109,
   "xfgm": 106.43,
   "fga": 196
  },
  "Isaiah Jackson": {
   "gp": 26,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 80,
   "xfgm": 76.92,
   "fga": 132
  },
  "Isaiah Joe": {
   "gp": 21,
   "tpm": 60,
   "xtpm": 56.92,
   "fgm": 98,
   "xfgm": 90.13,
   "fga": 227
  },
  "Isaiah Stewart": {
   "gp": 28,
   "tpm": 22,
   "xtpm": 22.77,
   "fgm": 112,
   "xfgm": 109.04,
   "fga": 212
  },
  "Ivica Zubac": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 135,
   "xfgm": 131.04,
   "fga": 231
  },
  "Ja Morant": {
   "gp": 16,
   "tpm": 27,
   "xtpm": 26.62,
   "fgm": 117,
   "xfgm": 113.67,
   "fga": 243
  },
  "Ja'Kobe Walter": {
   "gp": 32,
   "tpm": 67,
   "xtpm": 71.6,
   "fgm": 109,
   "xfgm": 122.72,
   "fga": 294
  },
  "Ja'Kobi Gillespie": {
   "gp": 14,
   "tpm": 10,
   "xtpm": 10.32,
   "fgm": 15,
   "xfgm": 14.69,
   "fga": 36
  },
  "Jabari Smith Jr.": {
   "gp": 30,
   "tpm": 62,
   "xtpm": 58.04,
   "fgm": 156,
   "xfgm": 150.18,
   "fga": 333
  },
  "Jabari Walker": {
   "gp": 26,
   "tpm": 13,
   "xtpm": 15.7,
   "fgm": 53,
   "xfgm": 57.5,
   "fga": 109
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
   "gp": 12,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 3,
   "xfgm": 4.61,
   "fga": 9
  },
  "Jaden Hardy": {
   "gp": 10,
   "tpm": 4,
   "xtpm": 5.68,
   "fgm": 4,
   "xfgm": 6.96,
   "fga": 19
  },
  "Jaden McDaniels": {
   "gp": 33,
   "tpm": 50,
   "xtpm": 49.24,
   "fgm": 240,
   "xfgm": 216.4,
   "fga": 456
  },
  "Jae'Sean Tate": {
   "gp": 18,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 5,
   "xfgm": 10.68,
   "fga": 19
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
   "xtpm": 38.72,
   "fgm": 130,
   "xfgm": 129.13,
   "fga": 272
  },
  "Jake LaRavia": {
   "gp": 31,
   "tpm": 32,
   "xtpm": 28.92,
   "fgm": 79,
   "xfgm": 84.48,
   "fga": 175
  },
  "Jakob Poeltl": {
   "gp": 27,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 125,
   "xfgm": 115.37,
   "fga": 209
  },
  "Jalen Brunson": {
   "gp": 31,
   "tpm": 72,
   "xtpm": 73.79,
   "fgm": 280,
   "xfgm": 288.0,
   "fga": 652
  },
  "Jalen Duren": {
   "gp": 3,
   "tpm": 2,
   "xtpm": 0.73,
   "fgm": 13,
   "xfgm": 13.4,
   "fga": 25
  },
  "Jalen Green": {
   "gp": 31,
   "tpm": 43,
   "xtpm": 50.24,
   "fgm": 158,
   "xfgm": 180.29,
   "fga": 384
  },
  "Jalen Johnson": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 29.06,
   "fgm": 153,
   "xfgm": 160.19,
   "fga": 323
  },
  "Jalen Pickett": {
   "gp": 11,
   "tpm": 7,
   "xtpm": 7.07,
   "fgm": 16,
   "xfgm": 17.55,
   "fga": 43
  },
  "Jalen Slawson": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 12.06,
   "fgm": 46,
   "xfgm": 42.07,
   "fga": 84
  },
  "Jalen Smith": {
   "gp": 24,
   "tpm": 48,
   "xtpm": 46.76,
   "fgm": 116,
   "xfgm": 107.66,
   "fga": 231
  },
  "Jalen Suggs": {
   "gp": 23,
   "tpm": 40,
   "xtpm": 45.62,
   "fgm": 103,
   "xfgm": 114.02,
   "fga": 260
  },
  "Jalen Williams": {
   "gp": 3,
   "tpm": 3,
   "xtpm": 3.18,
   "fgm": 15,
   "xfgm": 19.12,
   "fga": 39
  },
  "Jalen Wilson": {
   "gp": 4,
   "tpm": 3,
   "xtpm": 2.5,
   "fgm": 3,
   "xfgm": 4.9,
   "fga": 11
  },
  "Jamal Cain": {
   "gp": 24,
   "tpm": 14,
   "xtpm": 16.48,
   "fgm": 31,
   "xfgm": 30.5,
   "fga": 75
  },
  "Jamal Murray": {
   "gp": 30,
   "tpm": 97,
   "xtpm": 79.5,
   "fgm": 266,
   "xfgm": 234.57,
   "fga": 536
  },
  "Jamal Shead": {
   "gp": 32,
   "tpm": 27,
   "xtpm": 35.58,
   "fgm": 81,
   "xfgm": 99.55,
   "fga": 223
  },
  "Jamaree Bouyea": {
   "gp": 18,
   "tpm": 4,
   "xtpm": 3.2,
   "fgm": 24,
   "xfgm": 24.21,
   "fga": 48
  },
  "James Harden": {
   "gp": 31,
   "tpm": 90,
   "xtpm": 79.46,
   "fgm": 174,
   "xfgm": 176.46,
   "fga": 407
  },
  "James Wiseman": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 29,
   "xfgm": 29.09,
   "fga": 48
  },
  "Jamison Battle": {
   "gp": 28,
   "tpm": 59,
   "xtpm": 50.33,
   "fgm": 95,
   "xfgm": 82.66,
   "fga": 199
  },
  "Jarace Walker": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 22.42,
   "fgm": 44,
   "xfgm": 54.23,
   "fga": 120
  },
  "Jared McCain": {
   "gp": 32,
   "tpm": 84,
   "xtpm": 82.01,
   "fgm": 188,
   "xfgm": 180.01,
   "fga": 413
  },
  "Jaren Jackson Jr.": {
   "gp": 11,
   "tpm": 11,
   "xtpm": 10.69,
   "fgm": 52,
   "xfgm": 52.54,
   "fga": 115
  },
  "Jaron Pierre Jr.": {
   "gp": 7,
   "tpm": 9,
   "xtpm": 9.24,
   "fgm": 16,
   "xfgm": 20.78,
   "fga": 47
  },
  "Jarred Vanderbilt": {
   "gp": 23,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 15.32,
   "fga": 24
  },
  "Jarrett Allen": {
   "gp": 30,
   "tpm": 3,
   "xtpm": 2.48,
   "fgm": 149,
   "xfgm": 135.31,
   "fga": 231
  },
  "Jase Richardson": {
   "gp": 19,
   "tpm": 9,
   "xtpm": 13.61,
   "fgm": 33,
   "xfgm": 40.74,
   "fga": 91
  },
  "Javon Small": {
   "gp": 26,
   "tpm": 31,
   "xtpm": 28.75,
   "fgm": 73,
   "xfgm": 76.82,
   "fga": 174
  },
  "Javonte Green": {
   "gp": 27,
   "tpm": 28,
   "xtpm": 33.83,
   "fgm": 54,
   "xfgm": 58.73,
   "fga": 137
  },
  "Jaxson Hayes": {
   "gp": 29,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 109,
   "xfgm": 92.33,
   "fga": 160
  },
  "Jay Huff": {
   "gp": 25,
   "tpm": 22,
   "xtpm": 23.61,
   "fgm": 64,
   "xfgm": 56.67,
   "fga": 120
  },
  "Jaylen Brown": {
   "gp": 21,
   "tpm": 31,
   "xtpm": 32.77,
   "fgm": 153,
   "xfgm": 156.9,
   "fga": 330
  },
  "Jaylen Clark": {
   "gp": 17,
   "tpm": 11,
   "xtpm": 14.14,
   "fgm": 24,
   "xfgm": 27.7,
   "fga": 65
  },
  "Jaylen Wells": {
   "gp": 34,
   "tpm": 59,
   "xtpm": 55.59,
   "fgm": 119,
   "xfgm": 108.0,
   "fga": 255
  },
  "Jaylin Sellers": {
   "gp": 9,
   "tpm": 13,
   "xtpm": 11.04,
   "fgm": 20,
   "xfgm": 19.88,
   "fga": 47
  },
  "Jaylin Williams": {
   "gp": 12,
   "tpm": 8,
   "xtpm": 13.97,
   "fgm": 9,
   "xfgm": 18.53,
   "fga": 47
  },
  "Jaylon Tyson": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 26.48,
   "fgm": 41,
   "xfgm": 53.68,
   "fga": 121
  },
  "Jayson Kent": {
   "gp": 21,
   "tpm": 24,
   "xtpm": 26.48,
   "fgm": 33,
   "xfgm": 38.89,
   "fga": 95
  },
  "Jayson Tatum": {
   "gp": 29,
   "tpm": 91,
   "xtpm": 91.16,
   "fgm": 258,
   "xfgm": 266.6,
   "fga": 599
  },
  "Jerami Grant": {
   "gp": 24,
   "tpm": 41,
   "xtpm": 33.13,
   "fgm": 82,
   "xfgm": 81.28,
   "fga": 179
  },
  "Jeremiah Fears": {
   "gp": 34,
   "tpm": 35,
   "xtpm": 45.8,
   "fgm": 188,
   "xfgm": 229.22,
   "fga": 462
  },
  "Jericho Sims": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 13,
   "xfgm": 14.39,
   "fga": 24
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
   "gp": 25,
   "tpm": 26,
   "xtpm": 26.74,
   "fgm": 33,
   "xfgm": 34.5,
   "fga": 91
  },
  "Joan Beringer": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 47.07,
   "fga": 76
  },
  "Jock Landale": {
   "gp": 18,
   "tpm": 12,
   "xtpm": 13.93,
   "fgm": 50,
   "xfgm": 45.21,
   "fga": 91
  },
  "Joel Embiid": {
   "gp": 22,
   "tpm": 11,
   "xtpm": 22.66,
   "fgm": 135,
   "xfgm": 156.82,
   "fga": 330
  },
  "John Collins": {
   "gp": 31,
   "tpm": 52,
   "xtpm": 42.25,
   "fgm": 139,
   "xfgm": 133.73,
   "fga": 279
  },
  "John Tonje": {
   "gp": 8,
   "tpm": 3,
   "xtpm": 4.28,
   "fgm": 6,
   "xfgm": 8.44,
   "fga": 19
  },
  "John Ukomadu": {
   "gp": 4,
   "tpm": 2,
   "xtpm": 1.77,
   "fgm": 5,
   "xfgm": 5.05,
   "fga": 10
  },
  "Johni Broome": {
   "gp": 10,
   "tpm": 0,
   "xtpm": 1.08,
   "fgm": 12,
   "xfgm": 10.07,
   "fga": 19
  },
  "Johnny Furphy": {
   "gp": 4,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 6,
   "xfgm": 6.64,
   "fga": 13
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
   "xtpm": 46.99,
   "fgm": 159,
   "xfgm": 173.08,
   "fga": 350
  },
  "Jonathan Mogbo": {
   "gp": 5,
   "tpm": 1,
   "xtpm": 2.18,
   "fgm": 6,
   "xfgm": 8.53,
   "fga": 17
  },
  "Jordan Clarkson": {
   "gp": 15,
   "tpm": 7,
   "xtpm": 5.38,
   "fgm": 30,
   "xfgm": 30.3,
   "fga": 61
  },
  "Jordan Goodwin": {
   "gp": 28,
   "tpm": 47,
   "xtpm": 45.6,
   "fgm": 78,
   "xfgm": 81.08,
   "fga": 193
  },
  "Jordan Hawkins": {
   "gp": 18,
   "tpm": 21,
   "xtpm": 24.19,
   "fgm": 44,
   "xfgm": 42.0,
   "fga": 104
  },
  "Jordan McLaughlin": {
   "gp": 24,
   "tpm": 7,
   "xtpm": 8.29,
   "fgm": 24,
   "xfgm": 28.23,
   "fga": 58
  },
  "Jordan Poole": {
   "gp": 28,
   "tpm": 47,
   "xtpm": 42.56,
   "fgm": 80,
   "xfgm": 84.86,
   "fga": 196
  },
  "Jordan Walsh": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 29.54,
   "fgm": 66,
   "xfgm": 61.83,
   "fga": 135
  },
  "Jose Alvarado": {
   "gp": 24,
   "tpm": 24,
   "xtpm": 21.43,
   "fgm": 44,
   "xfgm": 39.38,
   "fga": 94
  },
  "Josh Dix": {
   "gp": 16,
   "tpm": 8,
   "xtpm": 12.16,
   "fgm": 16,
   "xfgm": 21.95,
   "fga": 52
  },
  "Josh Giddey": {
   "gp": 29,
   "tpm": 32,
   "xtpm": 40.76,
   "fgm": 120,
   "xfgm": 138.03,
   "fga": 290
  },
  "Josh Green": {
   "gp": 20,
   "tpm": 16,
   "xtpm": 16.17,
   "fgm": 32,
   "xfgm": 32.21,
   "fga": 76
  },
  "Josh Hart": {
   "gp": 27,
   "tpm": 41,
   "xtpm": 44.58,
   "fgm": 83,
   "xfgm": 93.99,
   "fga": 212
  },
  "Josh Minott": {
   "gp": 16,
   "tpm": 9,
   "xtpm": 11.4,
   "fgm": 15,
   "xfgm": 15.77,
   "fga": 39
  },
  "Josh Okogie": {
   "gp": 32,
   "tpm": 19,
   "xtpm": 25.59,
   "fgm": 36,
   "xfgm": 48.77,
   "fga": 116
  },
  "Joshua Jefferson": {
   "gp": 5,
   "tpm": 3,
   "xtpm": 2.87,
   "fgm": 4,
   "xfgm": 5.06,
   "fga": 12
  },
  "Jrue Holiday": {
   "gp": 27,
   "tpm": 63,
   "xtpm": 58.08,
   "fgm": 126,
   "xfgm": 130.76,
   "fga": 293
  },
  "Julian Champagnie": {
   "gp": 34,
   "tpm": 88,
   "xtpm": 84.89,
   "fgm": 119,
   "xfgm": 113.92,
   "fga": 288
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
   "xfgm": 2.6,
   "fga": 5
  },
  "Julian Strawther": {
   "gp": 15,
   "tpm": 24,
   "xtpm": 25.21,
   "fgm": 61,
   "xfgm": 53.89,
   "fga": 130
  },
  "Julius Randle": {
   "gp": 32,
   "tpm": 57,
   "xtpm": 58.24,
   "fgm": 248,
   "xfgm": 242.68,
   "fga": 516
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
   "gp": 16,
   "tpm": 9,
   "xtpm": 8.9,
   "fgm": 17,
   "xfgm": 16.24,
   "fga": 38
  },
  "Jusuf Nurkić": {
   "gp": 12,
   "tpm": 6,
   "xtpm": 5.31,
   "fgm": 34,
   "xfgm": 29.64,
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
   "gp": 30,
   "tpm": 52,
   "xtpm": 47.46,
   "fgm": 228,
   "xfgm": 206.63,
   "fga": 407
  },
  "Karlo Matković": {
   "gp": 21,
   "tpm": 19,
   "xtpm": 19.84,
   "fgm": 43,
   "xfgm": 41.07,
   "fga": 89
  },
  "Kasparas Jakučionis": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 24.56,
   "fgm": 58,
   "xfgm": 61.53,
   "fga": 131
  },
  "Kawhi Leonard": {
   "gp": 2,
   "tpm": 4,
   "xtpm": 4.95,
   "fgm": 12,
   "xfgm": 17.16,
   "fga": 37
  },
  "Keaton Wagler": {
   "gp": 30,
   "tpm": 40,
   "xtpm": 46.45,
   "fgm": 88,
   "xfgm": 118.14,
   "fga": 269
  },
  "Keegan Murray": {
   "gp": 17,
   "tpm": 20,
   "xtpm": 25.34,
   "fgm": 73,
   "xfgm": 77.55,
   "fga": 179
  },
  "Kel'el Ware": {
   "gp": 33,
   "tpm": 30,
   "xtpm": 36.55,
   "fgm": 154,
   "xfgm": 165.87,
   "fga": 320
  },
  "Keldon Johnson": {
   "gp": 25,
   "tpm": 11,
   "xtpm": 16.85,
   "fgm": 75,
   "xfgm": 86.1,
   "fga": 169
  },
  "Kelly Oubre Jr.": {
   "gp": 30,
   "tpm": 50,
   "xtpm": 50.64,
   "fgm": 137,
   "xfgm": 133.12,
   "fga": 289
  },
  "Kenrich Williams": {
   "gp": 32,
   "tpm": 49,
   "xtpm": 43.35,
   "fgm": 105,
   "xfgm": 104.33,
   "fga": 229
  },
  "Kentavious Caldwell-Pope": {
   "gp": 32,
   "tpm": 43,
   "xtpm": 35.7,
   "fgm": 66,
   "xfgm": 62.36,
   "fga": 154
  },
  "Keon Ellis": {
   "gp": 29,
   "tpm": 25,
   "xtpm": 30.65,
   "fgm": 43,
   "xfgm": 49.58,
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
   "gp": 31,
   "tpm": 49,
   "xtpm": 44.87,
   "fgm": 220,
   "xfgm": 187.26,
   "fga": 431
  },
  "Kevin Huerter": {
   "gp": 31,
   "tpm": 45,
   "xtpm": 49.85,
   "fgm": 125,
   "xfgm": 119.62,
   "fga": 278
  },
  "Kevin Porter Jr.": {
   "gp": 12,
   "tpm": 13,
   "xtpm": 10.35,
   "fgm": 44,
   "xfgm": 43.52,
   "fga": 95
  },
  "Kevon Looney": {
   "gp": 8,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 5,
   "xfgm": 5.88,
   "fga": 10
  },
  "Keyonte George": {
   "gp": 32,
   "tpm": 71,
   "xtpm": 77.71,
   "fgm": 214,
   "xfgm": 209.23,
   "fga": 488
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
   "gp": 32,
   "tpm": 2,
   "xtpm": 3.58,
   "fgm": 94,
   "xfgm": 90.48,
   "fga": 155
  },
  "Khris Middleton": {
   "gp": 23,
   "tpm": 13,
   "xtpm": 12.53,
   "fgm": 26,
   "xfgm": 26.01,
   "fga": 65
  },
  "Kingston Flemings": {
   "gp": 27,
   "tpm": 15,
   "xtpm": 18.82,
   "fgm": 100,
   "xfgm": 104.94,
   "fga": 211
  },
  "Klay Thompson": {
   "gp": 31,
   "tpm": 107,
   "xtpm": 95.86,
   "fgm": 144,
   "xfgm": 133.62,
   "fga": 349
  },
  "Koa Peat": {
   "gp": 14,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 16,
   "xfgm": 14.89,
   "fga": 25
  },
  "Kobe Brown": {
   "gp": 11,
   "tpm": 3,
   "xtpm": 4.64,
   "fgm": 15,
   "xfgm": 14.06,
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
   "gp": 30,
   "tpm": 42,
   "xtpm": 36.98,
   "fgm": 71,
   "xfgm": 76.41,
   "fga": 178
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
   "gp": 31,
   "tpm": 20,
   "xtpm": 24.77,
   "fgm": 71,
   "xfgm": 78.23,
   "fga": 163
  },
  "Kris Murray": {
   "gp": 29,
   "tpm": 16,
   "xtpm": 23.79,
   "fgm": 54,
   "xfgm": 54.65,
   "fga": 113
  },
  "Kyle Anderson": {
   "gp": 16,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 9,
   "xfgm": 13.1,
   "fga": 27
  },
  "Kyle Filipowski": {
   "gp": 21,
   "tpm": 6,
   "xtpm": 9.25,
   "fgm": 35,
   "xfgm": 36.87,
   "fga": 76
  },
  "Kyle Kuzma": {
   "gp": 26,
   "tpm": 44,
   "xtpm": 47.05,
   "fgm": 128,
   "xfgm": 135.22,
   "fga": 283
  },
  "Kyrie Irving": {
   "gp": 20,
   "tpm": 52,
   "xtpm": 57.63,
   "fgm": 138,
   "xfgm": 140.07,
   "fga": 329
  },
  "Kyshawn George": {
   "gp": 31,
   "tpm": 75,
   "xtpm": 67.65,
   "fgm": 200,
   "xfgm": 192.31,
   "fga": 425
  },
  "LJ Cryer": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 24.48,
   "fgm": 38,
   "xfgm": 37.41,
   "fga": 97
  },
  "LaMelo Ball": {
   "gp": 27,
   "tpm": 91,
   "xtpm": 88.07,
   "fgm": 186,
   "xfgm": 190.93,
   "fga": 445
  },
  "Labaron Philon Jr.": {
   "gp": 22,
   "tpm": 6,
   "xtpm": 7.8,
   "fgm": 28,
   "xfgm": 28.88,
   "fga": 67
  },
  "Landry Shamet": {
   "gp": 28,
   "tpm": 71,
   "xtpm": 56.59,
   "fgm": 106,
   "xfgm": 93.36,
   "fga": 224
  },
  "Larry Nance Jr.": {
   "gp": 29,
   "tpm": 21,
   "xtpm": 19.82,
   "fgm": 47,
   "xfgm": 42.51,
   "fga": 92
  },
  "Lauri Markkanen": {
   "gp": 17,
   "tpm": 61,
   "xtpm": 55.39,
   "fgm": 96,
   "xfgm": 94.35,
   "fga": 230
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
   "gp": 24,
   "tpm": 44,
   "xtpm": 37.31,
   "fgm": 163,
   "xfgm": 153.7,
   "fga": 317
  },
  "Leaky Black": {
   "gp": 24,
   "tpm": 18,
   "xtpm": 19.37,
   "fgm": 32,
   "xfgm": 35.66,
   "fga": 83
  },
  "Leonard Miller": {
   "gp": 18,
   "tpm": 8,
   "xtpm": 14.28,
   "fgm": 41,
   "xfgm": 44.63,
   "fga": 88
  },
  "Liam McNeeley": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 6.41,
   "fgm": 9,
   "xfgm": 14.0,
   "fga": 32
  },
  "Luguentz Dort": {
   "gp": 29,
   "tpm": 50,
   "xtpm": 50.4,
   "fgm": 98,
   "xfgm": 113.6,
   "fga": 251
  },
  "Luka Dončić": {
   "gp": 25,
   "tpm": 119,
   "xtpm": 116.96,
   "fgm": 289,
   "xfgm": 260.77,
   "fga": 632
  },
  "Luka Garza": {
   "gp": 29,
   "tpm": 27,
   "xtpm": 23.91,
   "fgm": 60,
   "xfgm": 56.96,
   "fga": 126
  },
  "Luke Kennard": {
   "gp": 26,
   "tpm": 35,
   "xtpm": 35.23,
   "fgm": 64,
   "xfgm": 54.85,
   "fga": 142
  },
  "Luke Kornet": {
   "gp": 31,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 40,
   "xfgm": 44.56,
   "fga": 72
  },
  "Malachi Smith": {
   "gp": 13,
   "tpm": 4,
   "xtpm": 4.97,
   "fgm": 12,
   "xfgm": 14.14,
   "fga": 30
  },
  "Malevy Leons": {
   "gp": 16,
   "tpm": 2,
   "xtpm": 2.16,
   "fgm": 6,
   "xfgm": 10.71,
   "fga": 21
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
   "gp": 26,
   "tpm": 28,
   "xtpm": 29.81,
   "fgm": 67,
   "xfgm": 71.9,
   "fga": 168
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
   "xtpm": 12.89,
   "fgm": 23,
   "xfgm": 23.54,
   "fga": 59
  },
  "Marcus Smart": {
   "gp": 25,
   "tpm": 32,
   "xtpm": 37.84,
   "fgm": 60,
   "xfgm": 66.66,
   "fga": 164
  },
  "Mario Hezonja": {
   "gp": 24,
   "tpm": 23,
   "xtpm": 27.91,
   "fgm": 76,
   "xfgm": 79.68,
   "fga": 166
  },
  "Marvin Bagley III": {
   "gp": 31,
   "tpm": 8,
   "xtpm": 8.57,
   "fgm": 78,
   "xfgm": 76.35,
   "fga": 144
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
   "gp": 31,
   "tpm": 65,
   "xtpm": 61.69,
   "fgm": 159,
   "xfgm": 161.83,
   "fga": 344
  },
  "Matisse Thybulle": {
   "gp": 31,
   "tpm": 43,
   "xtpm": 43.26,
   "fgm": 72,
   "xfgm": 67.37,
   "fga": 164
  },
  "Max Christie": {
   "gp": 27,
   "tpm": 42,
   "xtpm": 38.19,
   "fgm": 63,
   "xfgm": 58.5,
   "fga": 144
  },
  "Max Strus": {
   "gp": 25,
   "tpm": 49,
   "xtpm": 49.79,
   "fgm": 71,
   "xfgm": 81.04,
   "fga": 193
  },
  "Maxime Raynaud": {
   "gp": 10,
   "tpm": 2,
   "xtpm": 1.06,
   "fgm": 33,
   "xfgm": 26.88,
   "fga": 54
  },
  "Meleek Thomas": {
   "gp": 28,
   "tpm": 55,
   "xtpm": 48.86,
   "fgm": 118,
   "xfgm": 115.12,
   "fga": 261
  },
  "Micah Peavy": {
   "gp": 21,
   "tpm": 11,
   "xtpm": 13.3,
   "fgm": 27,
   "xfgm": 37.48,
   "fga": 80
  },
  "Micah Potter": {
   "gp": 20,
   "tpm": 9,
   "xtpm": 11.45,
   "fgm": 19,
   "xfgm": 21.97,
   "fga": 51
  },
  "Michael Porter Jr.": {
   "gp": 31,
   "tpm": 93,
   "xtpm": 88.87,
   "fgm": 199,
   "xfgm": 193.38,
   "fga": 445
  },
  "Mikal Bridges": {
   "gp": 32,
   "tpm": 57,
   "xtpm": 62.53,
   "fgm": 155,
   "xfgm": 150.7,
   "fga": 351
  },
  "Mike Conley": {
   "gp": 13,
   "tpm": 16,
   "xtpm": 9.27,
   "fgm": 22,
   "xfgm": 16.69,
   "fga": 40
  },
  "Mikel Brown Jr.": {
   "gp": 27,
   "tpm": 72,
   "xtpm": 64.87,
   "fgm": 136,
   "xfgm": 143.27,
   "fga": 334
  },
  "Miles Bridges": {
   "gp": 32,
   "tpm": 55,
   "xtpm": 56.72,
   "fgm": 182,
   "xfgm": 174.64,
   "fga": 373
  },
  "Miles McBride": {
   "gp": 21,
   "tpm": 37,
   "xtpm": 34.97,
   "fgm": 48,
   "xfgm": 47.87,
   "fga": 122
  },
  "Mitchell Robinson": {
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 52,
   "xfgm": 49.46,
   "fga": 77
  },
  "Mo Bamba": {
   "gp": 20,
   "tpm": 7,
   "xtpm": 4.64,
   "fgm": 56,
   "xfgm": 47.33,
   "fga": 82
  },
  "Mohamed Diawara": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 13.61,
   "fgm": 18,
   "xfgm": 20.62,
   "fga": 49
  },
  "Morez Johnson Jr.": {
   "gp": 29,
   "tpm": 5,
   "xtpm": 9.9,
   "fgm": 86,
   "xfgm": 97.19,
   "fga": 183
  },
  "Moritz Wagner": {
   "gp": 23,
   "tpm": 23,
   "xtpm": 15.68,
   "fgm": 63,
   "xfgm": 60.56,
   "fga": 117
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
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 97,
   "xfgm": 94.54,
   "fga": 153
  },
  "Myles Turner": {
   "gp": 19,
   "tpm": 27,
   "xtpm": 29.9,
   "fgm": 54,
   "xfgm": 58.08,
   "fga": 137
  },
  "Myron Gardner": {
   "gp": 22,
   "tpm": 13,
   "xtpm": 13.28,
   "fgm": 26,
   "xfgm": 23.32,
   "fga": 54
  },
  "Naji Marshall": {
   "gp": 26,
   "tpm": 24,
   "xtpm": 28.92,
   "fgm": 97,
   "xfgm": 98.55,
   "fga": 214
  },
  "Nate Ament": {
   "gp": 27,
   "tpm": 22,
   "xtpm": 25.38,
   "fgm": 61,
   "xfgm": 69.89,
   "fga": 148
  },
  "Nate Bittle": {
   "gp": 9,
   "tpm": 7,
   "xtpm": 6.78,
   "fgm": 15,
   "xfgm": 13.56,
   "fga": 30
  },
  "Naz Reid": {
   "gp": 30,
   "tpm": 72,
   "xtpm": 73.72,
   "fgm": 193,
   "xfgm": 219.43,
   "fga": 481
  },
  "Neemias Queta": {
   "gp": 29,
   "tpm": 12,
   "xtpm": 6.13,
   "fgm": 130,
   "xfgm": 117.88,
   "fga": 209
  },
  "Nic Claxton": {
   "gp": 21,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 75,
   "xfgm": 66.69,
   "fga": 115
  },
  "Nick Martinelli": {
   "gp": 11,
   "tpm": 2,
   "xtpm": 2.12,
   "fgm": 16,
   "xfgm": 13.71,
   "fga": 28
  },
  "Nick Richards": {
   "gp": 12,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 7,
   "xfgm": 6.21,
   "fga": 12
  },
  "Nickeil Alexander-Walker": {
   "gp": 31,
   "tpm": 92,
   "xtpm": 102.17,
   "fgm": 201,
   "xfgm": 227.09,
   "fga": 518
  },
  "Nikola Jokić": {
   "gp": 31,
   "tpm": 42,
   "xtpm": 44.67,
   "fgm": 278,
   "xfgm": 242.74,
   "fga": 528
  },
  "Nikola Jović": {
   "gp": 23,
   "tpm": 25,
   "xtpm": 21.4,
   "fgm": 40,
   "xfgm": 38.89,
   "fga": 91
  },
  "Nikola Topić": {
   "gp": 12,
   "tpm": 7,
   "xtpm": 5.66,
   "fgm": 29,
   "xfgm": 29.33,
   "fga": 58
  },
  "Nikola Vučević": {
   "gp": 28,
   "tpm": 18,
   "xtpm": 22.94,
   "fgm": 55,
   "xfgm": 60.76,
   "fga": 139
  },
  "Nique Clifford": {
   "gp": 29,
   "tpm": 9,
   "xtpm": 11.02,
   "fgm": 43,
   "xfgm": 48.0,
   "fga": 99
  },
  "Noa Essengue": {
   "gp": 27,
   "tpm": 18,
   "xtpm": 21.49,
   "fgm": 57,
   "xfgm": 63.46,
   "fga": 129
  },
  "Noah Clowney": {
   "gp": 32,
   "tpm": 39,
   "xtpm": 43.35,
   "fgm": 80,
   "xfgm": 83.62,
   "fga": 195
  },
  "Nolan Traore": {
   "gp": 14,
   "tpm": 21,
   "xtpm": 18.53,
   "fgm": 69,
   "xfgm": 61.38,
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
   "gp": 21,
   "tpm": 50,
   "xtpm": 47.92,
   "fgm": 143,
   "xfgm": 147.94,
   "fga": 322
  },
  "OG Anunoby": {
   "gp": 26,
   "tpm": 55,
   "xtpm": 59.44,
   "fgm": 128,
   "xfgm": 146.02,
   "fga": 312
  },
  "Obi Toppin": {
   "gp": 29,
   "tpm": 51,
   "xtpm": 46.76,
   "fgm": 126,
   "xfgm": 112.82,
   "fga": 241
  },
  "Olivier-Maxence Prosper": {
   "gp": 23,
   "tpm": 8,
   "xtpm": 12.67,
   "fgm": 37,
   "xfgm": 42.74,
   "fga": 85
  },
  "Onyeka Okongwu": {
   "gp": 31,
   "tpm": 64,
   "xtpm": 64.59,
   "fgm": 179,
   "xfgm": 162.28,
   "fga": 360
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
   "gp": 30,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 71,
   "xfgm": 71.83,
   "fga": 126
  },
  "Ousmane Dieng": {
   "gp": 22,
   "tpm": 19,
   "xtpm": 19.92,
   "fgm": 48,
   "xfgm": 49.12,
   "fga": 111
  },
  "P.J. Washington": {
   "gp": 22,
   "tpm": 50,
   "xtpm": 49.82,
   "fgm": 105,
   "xfgm": 101.93,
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
   "gp": 17,
   "tpm": 9,
   "xtpm": 10.75,
   "fgm": 24,
   "xfgm": 26.84,
   "fga": 57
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
   "gp": 30,
   "tpm": 55,
   "xtpm": 54.0,
   "fgm": 244,
   "xfgm": 228.75,
   "fga": 491
  },
  "Pat Spencer": {
   "gp": 9,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 5,
   "xfgm": 5.9,
   "fga": 12
  },
  "Patrick Williams": {
   "gp": 22,
   "tpm": 28,
   "xtpm": 22.44,
   "fgm": 53,
   "xfgm": 55.56,
   "fga": 121
  },
  "Paul George": {
   "gp": 26,
   "tpm": 81,
   "xtpm": 72.9,
   "fgm": 175,
   "xfgm": 166.62,
   "fga": 398
  },
  "Paul Reed": {
   "gp": 26,
   "tpm": 9,
   "xtpm": 7.88,
   "fgm": 118,
   "xfgm": 115.39,
   "fga": 217
  },
  "Payton Pritchard": {
   "gp": 29,
   "tpm": 70,
   "xtpm": 68.46,
   "fgm": 151,
   "xfgm": 143.8,
   "fga": 351
  },
  "Pelle Larsson": {
   "gp": 28,
   "tpm": 33,
   "xtpm": 31.28,
   "fgm": 101,
   "xfgm": 96.31,
   "fga": 201
  },
  "Pete Nance": {
   "gp": 16,
   "tpm": 17,
   "xtpm": 18.23,
   "fgm": 31,
   "xfgm": 30.61,
   "fga": 73
  },
  "Peyton Watson": {
   "gp": 28,
   "tpm": 34,
   "xtpm": 39.42,
   "fgm": 120,
   "xfgm": 130.15,
   "fga": 272
  },
  "Precious Achiuwa": {
   "gp": 27,
   "tpm": 8,
   "xtpm": 9.27,
   "fgm": 108,
   "xfgm": 113.3,
   "fga": 218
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
   "gp": 30,
   "tpm": 58,
   "xtpm": 52.01,
   "fgm": 120,
   "xfgm": 119.96,
   "fga": 264
  },
  "Quenton Jackson": {
   "gp": 21,
   "tpm": 21,
   "xtpm": 24.21,
   "fgm": 70,
   "xfgm": 68.68,
   "fga": 146
  },
  "Quinten Post": {
   "gp": 17,
   "tpm": 7,
   "xtpm": 11.43,
   "fgm": 23,
   "xfgm": 24.48,
   "fga": 56
  },
  "RJ Barrett": {
   "gp": 23,
   "tpm": 32,
   "xtpm": 41.58,
   "fgm": 177,
   "xfgm": 188.54,
   "fga": 384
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
   "gp": 17,
   "tpm": 4,
   "xtpm": 6.11,
   "fgm": 12,
   "xfgm": 16.8,
   "fga": 35
  },
  "RayJ Dennis": {
   "gp": 11,
   "tpm": 4,
   "xtpm": 7.47,
   "fgm": 18,
   "xfgm": 23.59,
   "fga": 52
  },
  "Rayan Rupert": {
   "gp": 6,
   "tpm": 1,
   "xtpm": 2.87,
   "fgm": 6,
   "xfgm": 6.37,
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
   "gp": 28,
   "tpm": 54,
   "xtpm": 55.11,
   "fgm": 85,
   "xfgm": 88.49,
   "fga": 219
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
   "gp": 25,
   "tpm": 0,
   "xtpm": 0.37,
   "fgm": 61,
   "xfgm": 58.97,
   "fga": 95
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
   "gp": 19,
   "tpm": 13,
   "xtpm": 13.3,
   "fgm": 22,
   "xfgm": 20.75,
   "fga": 50
  },
  "Ronald Holland II": {
   "gp": 29,
   "tpm": 18,
   "xtpm": 21.59,
   "fgm": 73,
   "xfgm": 85.23,
   "fga": 170
  },
  "Royce O'Neale": {
   "gp": 20,
   "tpm": 26,
   "xtpm": 28.08,
   "fgm": 32,
   "xfgm": 33.33,
   "fga": 87
  },
  "Rudy Gobert": {
   "gp": 32,
   "tpm": 0,
   "xtpm": 1.41,
   "fgm": 116,
   "xfgm": 131.59,
   "fga": 213
  },
  "Rui Hachimura": {
   "gp": 25,
   "tpm": 57,
   "xtpm": 49.2,
   "fgm": 130,
   "xfgm": 128.8,
   "fga": 290
  },
  "Ryan Conwell": {
   "gp": 30,
   "tpm": 56,
   "xtpm": 53.93,
   "fgm": 76,
   "xfgm": 78.63,
   "fga": 197
  },
  "Ryan Dunn": {
   "gp": 32,
   "tpm": 20,
   "xtpm": 18.79,
   "fgm": 57,
   "xfgm": 56.25,
   "fga": 115
  },
  "Ryan Kalkbrenner": {
   "gp": 30,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 61,
   "xfgm": 54.56,
   "fga": 88
  },
  "Ryan Nembhard": {
   "gp": 16,
   "tpm": 5,
   "xtpm": 7.43,
   "fgm": 20,
   "xfgm": 23.49,
   "fga": 54
  },
  "Ryan Rollins": {
   "gp": 31,
   "tpm": 55,
   "xtpm": 55.95,
   "fgm": 150,
   "xfgm": 165.65,
   "fga": 361
  },
  "Saddiq Bey": {
   "gp": 34,
   "tpm": 69,
   "xtpm": 71.8,
   "fgm": 166,
   "xfgm": 173.32,
   "fga": 396
  },
  "Sam Hauser": {
   "gp": 32,
   "tpm": 70,
   "xtpm": 58.82,
   "fgm": 88,
   "xfgm": 77.06,
   "fga": 199
  },
  "Sam Merrill": {
   "gp": 27,
   "tpm": 59,
   "xtpm": 51.24,
   "fgm": 83,
   "xfgm": 75.2,
   "fga": 186
  },
  "Sandro Mamukelashvili": {
   "gp": 32,
   "tpm": 35,
   "xtpm": 37.07,
   "fgm": 93,
   "xfgm": 99.02,
   "fga": 215
  },
  "Santi Aldama": {
   "gp": 21,
   "tpm": 20,
   "xtpm": 20.37,
   "fgm": 59,
   "xfgm": 53.18,
   "fga": 117
  },
  "Scoot Henderson": {
   "gp": 32,
   "tpm": 52,
   "xtpm": 62.79,
   "fgm": 121,
   "xfgm": 145.63,
   "fga": 331
  },
  "Scottie Barnes": {
   "gp": 20,
   "tpm": 18,
   "xtpm": 22.48,
   "fgm": 224,
   "xfgm": 209.35,
   "fga": 442
  },
  "Scotty Pippen Jr.": {
   "gp": 15,
   "tpm": 13,
   "xtpm": 13.85,
   "fgm": 44,
   "xfgm": 43.6,
   "fga": 94
  },
  "Sergio de Larrea": {
   "gp": 6,
   "tpm": 3,
   "xtpm": 2.14,
   "fgm": 10,
   "xfgm": 8.84,
   "fga": 21
  },
  "Shai Gilgeous-Alexander": {
   "gp": 30,
   "tpm": 65,
   "xtpm": 63.37,
   "fgm": 326,
   "xfgm": 318.13,
   "fga": 702
  },
  "Sidy Cissoko": {
   "gp": 32,
   "tpm": 40,
   "xtpm": 43.9,
   "fgm": 73,
   "xfgm": 81.08,
   "fga": 182
  },
  "Simone Fontecchio": {
   "gp": 16,
   "tpm": 11,
   "xtpm": 12.18,
   "fgm": 20,
   "xfgm": 20.03,
   "fga": 47
  },
  "Sion James": {
   "gp": 30,
   "tpm": 25,
   "xtpm": 33.69,
   "fgm": 52,
   "xfgm": 61.08,
   "fga": 142
  },
  "Spencer Jones": {
   "gp": 13,
   "tpm": 9,
   "xtpm": 8.31,
   "fgm": 16,
   "xfgm": 15.75,
   "fga": 35
  },
  "Stephen Curry": {
   "gp": 19,
   "tpm": 91,
   "xtpm": 70.27,
   "fgm": 158,
   "xfgm": 130.68,
   "fga": 319
  },
  "Stephon Castle": {
   "gp": 33,
   "tpm": 79,
   "xtpm": 73.53,
   "fgm": 201,
   "xfgm": 209.72,
   "fga": 467
  },
  "Steven Adams": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 17,
   "xfgm": 19.93,
   "fga": 33
  },
  "Svi Mykhailiuk": {
   "gp": 28,
   "tpm": 46,
   "xtpm": 42.1,
   "fgm": 66,
   "xfgm": 66.31,
   "fga": 166
  },
  "T.J. McConnell": {
   "gp": 18,
   "tpm": 1,
   "xtpm": 1.77,
   "fgm": 62,
   "xfgm": 61.27,
   "fga": 130
  },
  "Tacko Fall": {
   "gp": 13,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 12,
   "xfgm": 8.76,
   "fga": 14
  },
  "Tari Eason": {
   "gp": 31,
   "tpm": 39,
   "xtpm": 36.73,
   "fgm": 131,
   "xfgm": 128.83,
   "fga": 259
  },
  "Tarris Reed Jr.": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.35,
   "fgm": 22,
   "xfgm": 23.8,
   "fga": 43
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
   "gp": 29,
   "tpm": 27,
   "xtpm": 27.19,
   "fgm": 88,
   "xfgm": 84.78,
   "fga": 172
  },
  "Terance Mann": {
   "gp": 15,
   "tpm": 4,
   "xtpm": 5.03,
   "fgm": 9,
   "xfgm": 9.78,
   "fga": 23
  },
  "Terrence Shannon Jr": {
   "gp": 23,
   "tpm": 35,
   "xtpm": 30.37,
   "fgm": 102,
   "xfgm": 101.45,
   "fga": 212
  },
  "Thomas Bryant": {
   "gp": 24,
   "tpm": 25,
   "xtpm": 25.29,
   "fgm": 55,
   "xfgm": 54.12,
   "fga": 119
  },
  "Tidjane Salaün": {
   "gp": 27,
   "tpm": 35,
   "xtpm": 26.46,
   "fgm": 50,
   "xfgm": 41.79,
   "fga": 99
  },
  "Tim Hardaway Jr.": {
   "gp": 17,
   "tpm": 17,
   "xtpm": 23.87,
   "fgm": 28,
   "xfgm": 38.38,
   "fga": 95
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
   "gp": 7,
   "tpm": 8,
   "xtpm": 7.13,
   "fgm": 25,
   "xfgm": 26.32,
   "fga": 56
  },
  "Tolu Smith": {
   "gp": 19,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 24,
   "xfgm": 25.17,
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
   "gp": 32,
   "tpm": 99,
   "xtpm": 90.05,
   "fgm": 160,
   "xfgm": 155.93,
   "fga": 367
  },
  "Trae Young": {
   "gp": 33,
   "tpm": 78,
   "xtpm": 77.32,
   "fgm": 163,
   "xfgm": 170.32,
   "fga": 415
  },
  "Trayce Jackson-Davis": {
   "gp": 15,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 21,
   "xfgm": 18.62,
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
   "gp": 30,
   "tpm": 46,
   "xtpm": 50.83,
   "fgm": 91,
   "xfgm": 94.22,
   "fga": 238
  },
  "Tre Jones": {
   "gp": 31,
   "tpm": 9,
   "xtpm": 14.58,
   "fgm": 140,
   "xfgm": 147.36,
   "fga": 274
  },
  "Tre Mann": {
   "gp": 15,
   "tpm": 3,
   "xtpm": 3.56,
   "fgm": 6,
   "xfgm": 7.93,
   "fga": 17
  },
  "Trendon Watford": {
   "gp": 20,
   "tpm": 10,
   "xtpm": 8.21,
   "fgm": 32,
   "xfgm": 32.26,
   "fga": 62
  },
  "Trevon Brazile": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 16.44,
   "fgm": 60,
   "xfgm": 52.12,
   "fga": 103
  },
  "Trey Lyles": {
   "gp": 34,
   "tpm": 45,
   "xtpm": 43.75,
   "fgm": 88,
   "xfgm": 84.8,
   "fga": 190
  },
  "Trey Murphy III": {
   "gp": 23,
   "tpm": 61,
   "xtpm": 57.22,
   "fgm": 126,
   "xfgm": 120.81,
   "fga": 275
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
   "gp": 29,
   "tpm": 95,
   "xtpm": 82.2,
   "fgm": 148,
   "xfgm": 128.69,
   "fga": 318
  },
  "Ty Jerome": {
   "gp": 19,
   "tpm": 44,
   "xtpm": 47.12,
   "fgm": 152,
   "xfgm": 138.33,
   "fga": 334
  },
  "Tyler Bilodeau": {
   "gp": 7,
   "tpm": 11,
   "xtpm": 8.17,
   "fgm": 13,
   "xfgm": 11.39,
   "fga": 29
  },
  "Tyler Herro": {
   "gp": 27,
   "tpm": 80,
   "xtpm": 70.66,
   "fgm": 193,
   "xfgm": 194.53,
   "fga": 440
  },
  "Tyler Kolek": {
   "gp": 27,
   "tpm": 14,
   "xtpm": 17.43,
   "fgm": 38,
   "xfgm": 43.52,
   "fga": 97
  },
  "Tyler Nickel": {
   "gp": 4,
   "tpm": 1,
   "xtpm": 1.41,
   "fgm": 2,
   "xfgm": 2.07,
   "fga": 5
  },
  "Tyreke Key": {
   "gp": 1,
   "tpm": 0,
   "xtpm": 0.71,
   "fgm": 0,
   "xfgm": 1.36,
   "fga": 3
  },
  "Tyrese Haliburton": {
   "gp": 8,
   "tpm": 22,
   "xtpm": 18.14,
   "fgm": 56,
   "xfgm": 47.63,
   "fga": 112
  },
  "Tyrese Maxey": {
   "gp": 31,
   "tpm": 67,
   "xtpm": 74.16,
   "fgm": 252,
   "xfgm": 251.79,
   "fga": 541
  },
  "Tyrese Proctor": {
   "gp": 28,
   "tpm": 31,
   "xtpm": 28.49,
   "fgm": 72,
   "xfgm": 70.42,
   "fga": 161
  },
  "Tyus Jones": {
   "gp": 23,
   "tpm": 4,
   "xtpm": 6.72,
   "fgm": 13,
   "xfgm": 18.25,
   "fga": 43
  },
  "VJ Edgecombe": {
   "gp": 31,
   "tpm": 50,
   "xtpm": 51.3,
   "fgm": 161,
   "xfgm": 171.87,
   "fga": 360
  },
  "Victor Wembanyama": {
   "gp": 30,
   "tpm": 63,
   "xtpm": 66.56,
   "fgm": 342,
   "xfgm": 324.48,
   "fga": 655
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
   "gp": 31,
   "tpm": 1,
   "xtpm": 0.73,
   "fgm": 157,
   "xfgm": 148.25,
   "fga": 236
  },
  "Walter Clayton Jr.": {
   "gp": 29,
   "tpm": 35,
   "xtpm": 32.28,
   "fgm": 66,
   "xfgm": 63.76,
   "fga": 152
  },
  "Wendell Carter Jr.": {
   "gp": 30,
   "tpm": 29,
   "xtpm": 30.23,
   "fgm": 130,
   "xfgm": 120.14,
   "fga": 242
  },
  "Will Richard": {
   "gp": 30,
   "tpm": 25,
   "xtpm": 25.42,
   "fgm": 60,
   "xfgm": 60.87,
   "fga": 132
  },
  "Will Riley": {
   "gp": 30,
   "tpm": 21,
   "xtpm": 18.94,
   "fgm": 62,
   "xfgm": 58.85,
   "fga": 123
  },
  "Yang Hansen": {
   "gp": 14,
   "tpm": 5,
   "xtpm": 3.89,
   "fgm": 13,
   "xfgm": 12.22,
   "fga": 26
  },
  "Yanic Konan Niederhäuser": {
   "gp": 10,
   "tpm": 1,
   "xtpm": 1.79,
   "fgm": 23,
   "xfgm": 23.62,
   "fga": 42
  },
  "Yaxel Lendeborg": {
   "gp": 33,
   "tpm": 57,
   "xtpm": 60.72,
   "fgm": 220,
   "xfgm": 226.32,
   "fga": 484
  },
  "Yves Missi": {
   "gp": 22,
   "tpm": 0,
   "xtpm": 0.0,
   "fgm": 48,
   "xfgm": 65.03,
   "fga": 107
  },
  "Zaccharie Risacher": {
   "gp": 30,
   "tpm": 30,
   "xtpm": 37.02,
   "fgm": 118,
   "xfgm": 118.98,
   "fga": 244
  },
  "Zach Collins": {
   "gp": 19,
   "tpm": 11,
   "xtpm": 10.69,
   "fgm": 29,
   "xfgm": 32.96,
   "fga": 69
  },
  "Zach Edey": {
   "gp": 28,
   "tpm": 2,
   "xtpm": 0.71,
   "fgm": 97,
   "xfgm": 92.94,
   "fga": 161
  },
  "Zach LaVine": {
   "gp": 23,
   "tpm": 62,
   "xtpm": 55.41,
   "fgm": 153,
   "xfgm": 134.25,
   "fga": 313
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
   "gp": 8,
   "tpm": 1,
   "xtpm": 0.71,
   "fgm": 4,
   "xfgm": 5.24,
   "fga": 10
  },
  "Ziaire Williams": {
   "gp": 29,
   "tpm": 47,
   "xtpm": 38.92,
   "fgm": 89,
   "xfgm": 76.06,
   "fga": 174
  },
  "Zion Williamson": {
   "gp": 30,
   "tpm": 15,
   "xtpm": 11.73,
   "fgm": 244,
   "xfgm": 245.41,
   "fga": 425
  },
  "Zuby Ejiofor": {
   "gp": 25,
   "tpm": 18,
   "xtpm": 18.25,
   "fgm": 57,
   "xfgm": 59.37,
   "fga": 117
  },
  "Zyon Pullin": {
   "gp": 19,
   "tpm": 4,
   "xtpm": 3.93,
   "fgm": 34,
   "xfgm": 29.82,
   "fga": 63
  }
 }
};
