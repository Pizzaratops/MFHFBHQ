// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.
// kind 'out' = Mitspieler fehlt aktuell (Split vor/seit Ausfall), 'back' = Mitspieler ist gerade zurück (Split ohne/mit).
const USM_ROLES = {
 "updated": "2026-12-18T16:29:34.646Z",
 "players": {
  "LaMelo Ball": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 5,
     "min": 25.6,
     "fpg": 17.1
    },
    "without": {
     "g": 16,
     "min": 30.2,
     "fpg": 26.1
    }
   }
  ],
  "Ayo Dosunmu": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 5,
     "min": 27.4,
     "fpg": 19.5
    },
    "without": {
     "g": 23,
     "min": 34.4,
     "fpg": 24.5
    }
   }
  ],
  "Bones Hyland": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 5,
     "min": 9.6,
     "fpg": 7.2
    },
    "without": {
     "g": 22,
     "min": 19.8,
     "fpg": 19.1
    }
   },
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 16.5,
     "fpg": 16
    },
    "without": {
     "g": 3,
     "min": 29,
     "fpg": 23.8
    }
   }
  ],
  "Trey Lyles": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 5,
     "min": 15.6,
     "fpg": 9.1
    },
    "without": {
     "g": 23,
     "min": 21.9,
     "fpg": 13.2
    }
   },
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 19.8,
     "fpg": 12.1
    },
    "without": {
     "g": 3,
     "min": 29.3,
     "fpg": 15.7
    }
   }
  ],
  "Jaylen Clark": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 4,
     "min": 4.5,
     "fpg": 3.5
    },
    "without": {
     "g": 9,
     "min": 18,
     "fpg": 9.5
    }
   }
  ],
  "Tolu Smith": [
   {
    "mate": "Cade Cunningham",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 12,
     "min": 5.1,
     "fpg": 3.7
    },
    "without": {
     "g": 4,
     "min": 21.5,
     "fpg": 16
    }
   },
   {
    "mate": "Jalen Duren",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 12,
     "min": 6.1,
     "fpg": 4.2
    },
    "without": {
     "g": 4,
     "min": 18.5,
     "fpg": 14.5
    }
   }
  ],
  "Ebuka Okorie": [
   {
    "mate": "Cade Cunningham",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 5,
     "min": 4.2,
     "fpg": 2.3
    },
    "without": {
     "g": 4,
     "min": 17.3,
     "fpg": 7.9
    }
   },
   {
    "mate": "Jalen Duren",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 6,
     "min": 6.7,
     "fpg": 2.3
    },
    "without": {
     "g": 3,
     "min": 16.7,
     "fpg": 9.7
    }
   }
  ],
  "Ty Jerome": [
   {
    "mate": "Cameron Boozer",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 12,
     "min": 30.3,
     "fpg": 27.7
    },
    "without": {
     "g": 7,
     "min": 27.1,
     "fpg": 20.4
    }
   }
  ],
  "Cam Spencer": [
   {
    "mate": "Cameron Boozer",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 17,
     "min": 22.9,
     "fpg": 20.2
    },
    "without": {
     "g": 11,
     "min": 29,
     "fpg": 25.3
    }
   },
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
    "with": {
     "g": 25,
     "min": 24.5,
     "fpg": 21.3
    },
    "without": {
     "g": 3,
     "min": 32,
     "fpg": 30
    }
   }
  ],
  "Kris Murray": [
   {
    "mate": "Cameron Boozer",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 13,
     "min": 10.2,
     "fpg": 5.1
    },
    "without": {
     "g": 11,
     "min": 29.2,
     "fpg": 16.8
    }
   },
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
    "with": {
     "g": 21,
     "min": 17.6,
     "fpg": 9.6
    },
    "without": {
     "g": 3,
     "min": 28.3,
     "fpg": 16.7
    }
   }
  ],
  "Javon Small": [
   {
    "mate": "Cameron Boozer",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-21",
    "with": {
     "g": 9,
     "min": 22.2,
     "fpg": 16.8
    },
    "without": {
     "g": 11,
     "min": 15.3,
     "fpg": 13.5
    }
   }
  ],
  "Jared McCain": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 5,
     "min": 24,
     "fpg": 10.5
    },
    "without": {
     "g": 21,
     "min": 29.5,
     "fpg": 17.1
    }
   }
  ],
  "Isaiah Hartenstein": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 5,
     "min": 23.8,
     "fpg": 19
    },
    "without": {
     "g": 19,
     "min": 27.3,
     "fpg": 22.5
    }
   }
  ],
  "Kenrich Williams": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 5,
     "min": 12.2,
     "fpg": 6.3
    },
    "without": {
     "g": 21,
     "min": 24.8,
     "fpg": 15.5
    }
   }
  ],
  "Aday Mara": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 5,
     "min": 16,
     "fpg": 9
    },
    "without": {
     "g": 16,
     "min": 25.9,
     "fpg": 24.6
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 16,
     "min": 22.4,
     "fpg": 18.4
    },
    "without": {
     "g": 5,
     "min": 27.2,
     "fpg": 28.6
    }
   }
  ],
  "Bennett Stirtz": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 5,
     "min": 13.4,
     "fpg": 3.5
    },
    "without": {
     "g": 21,
     "min": 21.3,
     "fpg": 14.1
    }
   }
  ],
  "Josh Dix": [
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 8,
     "min": 19,
     "fpg": 6.3
    },
    "without": {
     "g": 3,
     "min": 8,
     "fpg": 2
    }
   }
  ],
  "Bilal Coulibaly": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 4,
     "min": 27.3,
     "fpg": 14.5
    },
    "without": {
     "g": 22,
     "min": 23.4,
     "fpg": 11.2
    }
   }
  ],
  "Trae Young": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 4,
     "min": 36.8,
     "fpg": 33.3
    },
    "without": {
     "g": 23,
     "min": 33.6,
     "fpg": 25.3
    }
   }
  ],
  "Kyshawn George": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 4,
     "min": 30,
     "fpg": 18.6
    },
    "without": {
     "g": 23,
     "min": 34.3,
     "fpg": 24.3
    }
   }
  ],
  "Tre Johnson": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 4,
     "min": 22.8,
     "fpg": 12.5
    },
    "without": {
     "g": 21,
     "min": 18,
     "fpg": 7.1
    }
   }
  ],
  "Will Riley": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 3,
     "min": 3.3,
     "fpg": -0.2
    },
    "without": {
     "g": 21,
     "min": 12.3,
     "fpg": 5.9
    }
   }
  ],
  "AJ Green": [
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 19,
     "min": 15.3,
     "fpg": 6.3
    },
    "without": {
     "g": 7,
     "min": 18.3,
     "fpg": 12.6
    }
   }
  ],
  "Ousmane Dieng": [
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 11,
     "min": 13.7,
     "fpg": 8.5
    },
    "without": {
     "g": 7,
     "min": 21.6,
     "fpg": 14.8
    }
   }
  ],
  "Kel'el Ware": [
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 21,
     "min": 19.8,
     "fpg": 17.1
    },
    "without": {
     "g": 7,
     "min": 29.4,
     "fpg": 25.8
    }
   }
  ],
  "Pete Nance": [
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 4,
     "min": 17.3,
     "fpg": 8
    },
    "without": {
     "g": 7,
     "min": 22.4,
     "fpg": 11.9
    }
   }
  ],
  "Day'Ron Sharpe": [
   {
    "mate": "Nolan Traore",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-27",
    "with": {
     "g": 15,
     "min": 23.8,
     "fpg": 20.8
    },
    "without": {
     "g": 11,
     "min": 28.4,
     "fpg": 25.6
    }
   }
  ],
  "Noah Clowney": [
   {
    "mate": "Nolan Traore",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-27",
    "with": {
     "g": 15,
     "min": 21.1,
     "fpg": 11
    },
    "without": {
     "g": 11,
     "min": 26.3,
     "fpg": 15.2
    }
   },
   {
    "mate": "Trey Murphy III",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 23,
     "min": 22.2,
     "fpg": 12.1
    },
    "without": {
     "g": 3,
     "min": 32,
     "fpg": 18.2
    }
   }
  ],
  "Mikel Brown Jr.": [
   {
    "mate": "Nolan Traore",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-27",
    "with": {
     "g": 11,
     "min": 22.9,
     "fpg": 12.5
    },
    "without": {
     "g": 11,
     "min": 28.9,
     "fpg": 20
    }
   },
   {
    "mate": "Trey Murphy III",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 25.1,
     "fpg": 14.7
    },
    "without": {
     "g": 3,
     "min": 31.3,
     "fpg": 25.7
    }
   }
  ],
  "Terance Mann": [
   {
    "mate": "Nolan Traore",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-27",
    "with": {
     "g": 8,
     "min": 13.8,
     "fpg": 4.4
    },
    "without": {
     "g": 4,
     "min": 4.3,
     "fpg": 1.4
    }
   }
  ],
  "Tyrese Haliburton": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 5,
     "min": 29.6,
     "fpg": 32.9
    },
    "without": {
     "g": 3,
     "min": 22,
     "fpg": 26
    }
   }
  ],
  "Ivica Zubac": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 17,
     "min": 25,
     "fpg": 18.8
    },
    "without": {
     "g": 5,
     "min": 28.8,
     "fpg": 27.2
    }
   }
  ],
  "Pascal Siakam": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 21,
     "min": 32,
     "fpg": 27.5
    },
    "without": {
     "g": 5,
     "min": 28.4,
     "fpg": 23.2
    }
   }
  ],
  "Jarace Walker": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 19,
     "min": 17.6,
     "fpg": 10.1
    },
    "without": {
     "g": 3,
     "min": 6.3,
     "fpg": 3.2
    }
   }
  ],
  "Jay Huff": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 17,
     "min": 15.4,
     "fpg": 9.9
    },
    "without": {
     "g": 5,
     "min": 8.2,
     "fpg": 6
    }
   }
  ],
  "Braden Smith": [
   {
    "mate": "Quenton Jackson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 13,
     "min": 17.2,
     "fpg": 11.2
    },
    "without": {
     "g": 3,
     "min": 6.3,
     "fpg": 1.5
    }
   }
  ],
  "Zach Edey": [
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
    "with": {
     "g": 19,
     "min": 20,
     "fpg": 15.6
    },
    "without": {
     "g": 3,
     "min": 25,
     "fpg": 20
    }
   }
  ],
  "Cedric Coward": [
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
    "with": {
     "g": 24,
     "min": 29.1,
     "fpg": 24.5
    },
    "without": {
     "g": 3,
     "min": 33,
     "fpg": 40.8
    }
   }
  ],
  "Jabari Walker": [
   {
    "mate": "Jaylen Brown",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 15.7,
     "fpg": 11
    },
    "without": {
     "g": 4,
     "min": 9.3,
     "fpg": 4
    }
   }
  ],
  "Chaz Lanier": [
   {
    "mate": "Jalen Duren",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 11,
     "min": 11.3,
     "fpg": 6.1
    },
    "without": {
     "g": 3,
     "min": 5.3,
     "fpg": 1
    }
   }
  ],
  "Josh Okogie": [
   {
    "mate": "Jaren Jackson Jr.",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 17.1,
     "fpg": 6.8
    },
    "without": {
     "g": 3,
     "min": 11,
     "fpg": 2.5
    }
   }
  ],
  "Brice Sensabaugh": [
   {
    "mate": "Jaren Jackson Jr.",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 20,
     "fpg": 13.7
    },
    "without": {
     "g": 3,
     "min": 29.3,
     "fpg": 24
    }
   }
  ],
  "Rudy Gobert": [
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 23,
     "min": 29.3,
     "fpg": 19.7
    },
    "without": {
     "g": 3,
     "min": 34.3,
     "fpg": 23.5
    }
   }
  ],
  "Zyon Pullin": [
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 10,
     "min": 9.9,
     "fpg": 6.3
    },
    "without": {
     "g": 3,
     "min": 17,
     "fpg": 17.5
    }
   }
  ]
 }
};
