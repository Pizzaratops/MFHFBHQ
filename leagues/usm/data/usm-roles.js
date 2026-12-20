// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.
// kind 'out' = Mitspieler fehlt aktuell (Split vor/seit Ausfall), 'back' = Mitspieler ist gerade zurück (Split ohne/mit).
const USM_ROLES = {
 "updated": "2026-12-20T16:18:38.721Z",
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
     "g": 17,
     "min": 30.3,
     "fpg": 26.4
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
     "g": 24,
     "min": 34.6,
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
     "g": 23,
     "min": 19.8,
     "fpg": 19
    }
   },
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 16.6,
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
     "g": 24,
     "min": 21.7,
     "fpg": 13.1
    }
   },
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 26,
     "min": 19.7,
     "fpg": 12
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
     "g": 10,
     "min": 17.3,
     "fpg": 9.3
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
     "g": 5,
     "min": 20.8,
     "fpg": 15.1
    }
   },
   {
    "mate": "Jalen Duren",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 13,
     "min": 5.9,
     "fpg": 3.8
    },
    "without": {
     "g": 4,
     "min": 22,
     "fpg": 17.5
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
     "g": 5,
     "min": 16.2,
     "fpg": 8.6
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
     "g": 4,
     "min": 15.5,
     "fpg": 10.1
    }
   }
  ],
  "Isaac Okoro": [
   {
    "mate": "Caleb Wilson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 25,
     "min": 25,
     "fpg": 12.1
    },
    "without": {
     "g": 3,
     "min": 28.3,
     "fpg": 16.8
    }
   }
  ],
  "Patrick Williams": [
   {
    "mate": "Caleb Wilson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 18,
     "min": 19.5,
     "fpg": 9.4
    },
    "without": {
     "g": 3,
     "min": 24.3,
     "fpg": 18.2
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
     "g": 22,
     "min": 29.6,
     "fpg": 17.5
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
     "g": 20,
     "min": 27.4,
     "fpg": 22.4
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
     "g": 22,
     "min": 25,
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
     "g": 17,
     "min": 25.9,
     "fpg": 23.6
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
     "g": 6,
     "min": 27,
     "fpg": 25.1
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
     "g": 22,
     "min": 21.5,
     "fpg": 13.9
    }
   }
  ],
  "Ja Morant": [
   {
    "mate": "Damian Lillard",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 10,
     "min": 29.1,
     "fpg": 19.4
    },
    "without": {
     "g": 3,
     "min": 36.3,
     "fpg": 32
    }
   }
  ],
  "Sidy Cissoko": [
   {
    "mate": "Damian Lillard",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 25,
     "min": 25.7,
     "fpg": 13.4
    },
    "without": {
     "g": 3,
     "min": 21.7,
     "fpg": 9.8
    }
   }
  ],
  "Jayson Kent": [
   {
    "mate": "Damian Lillard",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 14,
     "min": 12.1,
     "fpg": 4.5
    },
    "without": {
     "g": 3,
     "min": 26,
     "fpg": 11.5
    }
   },
   {
    "mate": "Jrue Holiday",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 13,
     "min": 11.8,
     "fpg": 4.3
    },
    "without": {
     "g": 4,
     "min": 23.5,
     "fpg": 10.3
    }
   }
  ],
  "Tarris Reed Jr.": [
   {
    "mate": "De'Aaron Fox",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-06",
    "with": {
     "g": 16,
     "min": 7.1,
     "fpg": 3.7
    },
    "without": {
     "g": 3,
     "min": 13.3,
     "fpg": 7.3
    }
   }
  ],
  "Jordan McLaughlin": [
   {
    "mate": "De'Aaron Fox",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-06",
    "with": {
     "g": 19,
     "min": 10.5,
     "fpg": 6.5
    },
    "without": {
     "g": 3,
     "min": 14.7,
     "fpg": 9.7
    }
   }
  ],
  "Wendell Carter Jr.": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 23,
     "min": 32.2,
     "fpg": 21.9
    },
    "without": {
     "g": 3,
     "min": 27.3,
     "fpg": 14
    }
   }
  ],
  "Jalen Suggs": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 15,
     "min": 28.1,
     "fpg": 15.8
    },
    "without": {
     "g": 4,
     "min": 31.3,
     "fpg": 31.1
    }
   },
   {
    "mate": "Paolo Banchero",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 16,
     "min": 28.3,
     "fpg": 17.5
    },
    "without": {
     "g": 3,
     "min": 31.3,
     "fpg": 27.5
    }
   }
  ],
  "Goga Bitadze": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 21,
     "min": 17,
     "fpg": 11.7
    },
    "without": {
     "g": 4,
     "min": 29.3,
     "fpg": 21.5
    }
   },
   {
    "mate": "Paolo Banchero",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 22,
     "min": 17.5,
     "fpg": 12.6
    },
    "without": {
     "g": 3,
     "min": 29.7,
     "fpg": 18.5
    }
   }
  ],
  "Nikola Vucevic": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 20,
     "min": 12.4,
     "fpg": 7.5
    },
    "without": {
     "g": 4,
     "min": 22.3,
     "fpg": 16.3
    }
   },
   {
    "mate": "Paolo Banchero",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-23",
    "with": {
     "g": 21,
     "min": 12.5,
     "fpg": 7.7
    },
    "without": {
     "g": 3,
     "min": 25.3,
     "fpg": 18.2
    }
   }
  ],
  "Kingston Flemings": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 20,
     "min": 24.1,
     "fpg": 13.6
    },
    "without": {
     "g": 3,
     "min": 34,
     "fpg": 20.5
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
     "g": 23,
     "min": 23.2,
     "fpg": 11.3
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
     "g": 24,
     "min": 33.5,
     "fpg": 25.2
    }
   }
  ],
  "Bub Carrington": [
   {
    "mate": "Justin Champagnie",
    "kind": "out",
    "status": "Out",
    "ret": "2027-02-25",
    "with": {
     "g": 4,
     "min": 19.8,
     "fpg": 9.3
    },
    "without": {
     "g": 18,
     "min": 13.9,
     "fpg": 6.2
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
     "g": 24,
     "min": 34.3,
     "fpg": 24.6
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
     "g": 22,
     "min": 18,
     "fpg": 7.2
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
     "g": 22,
     "min": 13,
     "fpg": 6.4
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
     "g": 8,
     "min": 18.6,
     "fpg": 12.4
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
     "g": 8,
     "min": 21.1,
     "fpg": 13.8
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
     "g": 8,
     "min": 30.3,
     "fpg": 26.2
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
     "g": 8,
     "min": 21.6,
     "fpg": 11.1
    }
   },
   {
    "mate": "Kyle Kuzma",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 9,
     "min": 17.4,
     "fpg": 9.1
    },
    "without": {
     "g": 3,
     "min": 28.3,
     "fpg": 13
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
     "g": 12,
     "min": 28.3,
     "fpg": 26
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
     "g": 12,
     "min": 26.3,
     "fpg": 15.1
    }
   },
   {
    "mate": "Trey Murphy III",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 22.4,
     "fpg": 12.2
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
     "g": 12,
     "min": 29.2,
     "fpg": 19.9
    }
   },
   {
    "mate": "Trey Murphy III",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 20,
     "min": 25.4,
     "fpg": 14.9
    },
    "without": {
     "g": 3,
     "min": 31.3,
     "fpg": 25.7
    }
   }
  ],
  "Moritz Wagner": [
   {
    "mate": "Nolan Traore",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-27",
    "with": {
     "g": 15,
     "min": 18.1,
     "fpg": 13.5
    },
    "without": {
     "g": 3,
     "min": 8,
     "fpg": 3.7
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
  "Cooper Flagg": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 23,
     "min": 34.6,
     "fpg": 37.5
    },
    "without": {
     "g": 3,
     "min": 37.7,
     "fpg": 52.2
    }
   }
  ],
  "Naji Marshall": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 21,
     "min": 22.6,
     "fpg": 14.4
    },
    "without": {
     "g": 3,
     "min": 25.7,
     "fpg": 19.2
    }
   }
  ],
  "Zaccharie Risacher": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 24,
     "min": 23.9,
     "fpg": 14.5
    },
    "without": {
     "g": 3,
     "min": 27,
     "fpg": 19.5
    }
   }
  ],
  "Max Christie": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 21,
     "min": 17,
     "fpg": 8.4
    },
    "without": {
     "g": 3,
     "min": 9.3,
     "fpg": 2
    }
   }
  ],
  "Morez Johnson Jr.": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 23,
     "min": 18,
     "fpg": 10.6
    },
    "without": {
     "g": 3,
     "min": 24.3,
     "fpg": 21.8
    }
   }
  ],
  "Santi Aldama": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 15,
     "min": 14.5,
     "fpg": 8.9
    },
    "without": {
     "g": 3,
     "min": 26.3,
     "fpg": 20.5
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
     "g": 4,
     "min": 23.5,
     "fpg": 18.6
    }
   }
  ],
  "Jaylen Wells": [
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
    "with": {
     "g": 25,
     "min": 26.2,
     "fpg": 14.4
    },
    "without": {
     "g": 4,
     "min": 22.8,
     "fpg": 8.8
    }
   }
  ],
  "Cam Spencer": [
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
     "g": 4,
     "min": 30.8,
     "fpg": 29.4
    }
   }
  ],
  "Tyler Herro": [
   {
    "mate": "Kyle Kuzma",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 23,
     "min": 32,
     "fpg": 25.5
    },
    "without": {
     "g": 3,
     "min": 29,
     "fpg": 9.2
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
     "g": 25,
     "min": 17,
     "fpg": 7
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
     "g": 26,
     "min": 20,
     "fpg": 13.9
    },
    "without": {
     "g": 3,
     "min": 29.3,
     "fpg": 24
    }
   }
  ],
  "Cam Thomas": [
   {
    "mate": "Jaren Jackson Jr.",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 5,
     "min": 17.2,
     "fpg": 16.5
    },
    "without": {
     "g": 3,
     "min": 13.7,
     "fpg": 11.2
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
     "g": 24,
     "min": 29.8,
     "fpg": 19.6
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
     "g": 11,
     "min": 9.3,
     "fpg": 5.9
    },
    "without": {
     "g": 3,
     "min": 17,
     "fpg": 17.5
    }
   }
  ],
  "Walker Kessler": [
   {
    "mate": "Luka Doncic",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 31.7,
     "fpg": 27.4
    },
    "without": {
     "g": 3,
     "min": 34.7,
     "fpg": 31.7
    }
   }
  ],
  "Quentin Grimes": [
   {
    "mate": "Luka Doncic",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 23,
     "min": 28.4,
     "fpg": 15.3
    },
    "without": {
     "g": 3,
     "min": 38.7,
     "fpg": 26.5
    }
   }
  ],
  "Jake LaRavia": [
   {
    "mate": "Luka Doncic",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 26.1,
     "fpg": 13.5
    },
    "without": {
     "g": 3,
     "min": 30,
     "fpg": 21.2
    }
   }
  ],
  "Nikola Jokic": [
   {
    "mate": "Rui Hachimura",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 21,
     "min": 37,
     "fpg": 41
    },
    "without": {
     "g": 5,
     "min": 34,
     "fpg": 34.9
    }
   },
   {
    "mate": "Derrick Jones Jr.",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 21,
     "min": 37,
     "fpg": 41
    },
    "without": {
     "g": 5,
     "min": 34,
     "fpg": 34.9
    }
   }
  ],
  "Trevon Brazile": [
   {
    "mate": "Rui Hachimura",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 20,
     "min": 17,
     "fpg": 10.3
    },
    "without": {
     "g": 5,
     "min": 22,
     "fpg": 14.8
    }
   },
   {
    "mate": "Derrick Jones Jr.",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 20,
     "min": 17,
     "fpg": 10.3
    },
    "without": {
     "g": 5,
     "min": 22,
     "fpg": 14.8
    }
   }
  ],
  "Jamal Shead": [
   {
    "mate": "Collin Murray-Boyles",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 23.7,
     "fpg": 15.8
    },
    "without": {
     "g": 3,
     "min": 19.3,
     "fpg": 9.2
    }
   }
  ],
  "Sam Hauser": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 26,
     "min": 20.4,
     "fpg": 11.6
    },
    "without": {
     "g": 3,
     "min": 28.7,
     "fpg": 19.7
    }
   }
  ],
  "Baylor Scheierman": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 18.9,
     "fpg": 10.7
    },
    "without": {
     "g": 3,
     "min": 28.7,
     "fpg": 25.7
    }
   }
  ],
  "Jordan Walsh": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 14.6,
     "fpg": 8.1
    },
    "without": {
     "g": 3,
     "min": 18.7,
     "fpg": 11.5
    }
   }
  ],
  "Mike Conley": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 9,
     "min": 9.9,
     "fpg": 9.9
    },
    "without": {
     "g": 3,
     "min": 17.7,
     "fpg": 14.8
    }
   }
  ],
  "Ron Harper Jr.": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 15,
     "min": 7.7,
     "fpg": 2.7
    },
    "without": {
     "g": 3,
     "min": 16.7,
     "fpg": 9.8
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
     "g": 12,
     "min": 10.5,
     "fpg": 5.6
    },
    "without": {
     "g": 3,
     "min": 5.7,
     "fpg": 2
    }
   }
  ],
  "Toumani Camara": [
   {
    "mate": "Jrue Holiday",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 31.3,
     "fpg": 16.6
    },
    "without": {
     "g": 4,
     "min": 35.3,
     "fpg": 19.6
    }
   }
  ],
  "Chris Youngblood": [
   {
    "mate": "Jrue Holiday",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 8,
     "min": 12.1,
     "fpg": 5.6
    },
    "without": {
     "g": 3,
     "min": 5.7,
     "fpg": -0.7
    }
   }
  ]
 }
};
