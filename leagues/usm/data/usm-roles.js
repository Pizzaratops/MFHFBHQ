// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.
// kind 'out' = Mitspieler fehlt aktuell, 'back' = Mitspieler ist gerade zurück; with/without = Spiele mit/ohne ihn.
// pf = Fouls je Minute je Spieler (Schlüssel aus core/names.js), pfBase = Schnitt je Position.
const USM_ROLES = {
 "updated": "2026-12-24T17:55:29.143Z",
 "players": {
  "Jared McCain": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 3,
     "min": 20.3,
     "fpg": 6.4
    },
    "without": {
     "g": 27,
     "min": 29.8,
     "fpg": 16.6
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 3,
     "min": 20.3,
     "fpg": 6.4
    },
    "without": {
     "g": 27,
     "min": 29.8,
     "fpg": 16.6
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
     "g": 3,
     "min": 22.3,
     "fpg": 12.7
    },
    "without": {
     "g": 25,
     "min": 27.8,
     "fpg": 22.1
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 3,
     "min": 22.3,
     "fpg": 12.7
    },
    "without": {
     "g": 25,
     "min": 27.8,
     "fpg": 22.1
    }
   },
   {
    "mate": "Ajay Mitchell",
    "kind": "out",
    "status": "Out",
    "ret": "2027-10-01",
    "with": {
     "g": 23,
     "min": 26.2,
     "fpg": 19.2
    },
    "without": {
     "g": 5,
     "min": 32,
     "fpg": 29.9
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
     "g": 3,
     "min": 6.7,
     "fpg": 4.4
    },
    "without": {
     "g": 27,
     "min": 25.1,
     "fpg": 14.5
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 3,
     "min": 6.7,
     "fpg": 4.4
    },
    "without": {
     "g": 27,
     "min": 25.1,
     "fpg": 14.5
    }
   },
   {
    "mate": "Ajay Mitchell",
    "kind": "out",
    "status": "Out",
    "ret": "2027-10-01",
    "with": {
     "g": 25,
     "min": 22,
     "fpg": 12.6
    },
    "without": {
     "g": 5,
     "min": 29.4,
     "fpg": 18.3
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
     "g": 3,
     "min": 13,
     "fpg": 5.7
    },
    "without": {
     "g": 22,
     "min": 25.8,
     "fpg": 22.5
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 3,
     "min": 13,
     "fpg": 5.7
    },
    "without": {
     "g": 22,
     "min": 25.8,
     "fpg": 22.5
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
     "g": 3,
     "min": 4.7,
     "fpg": 1
    },
    "without": {
     "g": 27,
     "min": 22.4,
     "fpg": 12.7
    }
   },
   {
    "mate": "Jalen Williams",
    "kind": "out",
    "status": "Out",
    "ret": "2027-03-02",
    "with": {
     "g": 3,
     "min": 4.7,
     "fpg": 1
    },
    "without": {
     "g": 27,
     "min": 22.4,
     "fpg": 12.7
    }
   }
  ],
  "Adem Bona": [
   {
    "mate": "Joel Embiid",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 14,
     "min": 11.2,
     "fpg": 4.6
    },
    "without": {
     "g": 8,
     "min": 20.4,
     "fpg": 14.6
    }
   },
   {
    "mate": "LeBron James",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-25",
    "with": {
     "g": 17,
     "min": 12.6,
     "fpg": 6.3
    },
    "without": {
     "g": 5,
     "min": 21,
     "fpg": 14.9
    }
   }
  ],
  "Dominick Barlow": [
   {
    "mate": "Joel Embiid",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 8,
     "min": 19.1,
     "fpg": 15.6
    },
    "without": {
     "g": 4,
     "min": 14.8,
     "fpg": 9.2
    }
   }
  ],
  "Isaiah Joe": [
   {
    "mate": "Cade Cunningham",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 5,
     "min": 17,
     "fpg": 10.4
    },
    "without": {
     "g": 14,
     "min": 29.6,
     "fpg": 19.4
    }
   },
   {
    "mate": "Paul Reed",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 14,
     "min": 24.3,
     "fpg": 15.2
    },
    "without": {
     "g": 5,
     "min": 32,
     "fpg": 22.1
    }
   }
  ],
  "Keldon Johnson": [
   {
    "mate": "De'Aaron Fox",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-06",
    "with": {
     "g": 22,
     "min": 22.5,
     "fpg": 12.2
    },
    "without": {
     "g": 3,
     "min": 29.3,
     "fpg": 17.4
    }
   }
  ],
  "Dean Wade": [
   {
    "mate": "LeBron James",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-25",
    "with": {
     "g": 13,
     "min": 24.7,
     "fpg": 9.6
    },
    "without": {
     "g": 5,
     "min": 29.4,
     "fpg": 17.5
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
     "g": 28,
     "min": 20,
     "fpg": 10.4
    },
    "without": {
     "g": 3,
     "min": 28.7,
     "fpg": 18.6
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
     "g": 27,
     "min": 19.2,
     "fpg": 9.9
    },
    "without": {
     "g": 3,
     "min": 28.7,
     "fpg": 24.4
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
     "g": 19,
     "min": 22.6,
     "fpg": 18.1
    },
    "without": {
     "g": 13,
     "min": 31.5,
     "fpg": 27.2
    }
   }
  ],
  "LaMelo Ball": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-28",
    "with": {
     "g": 4,
     "min": 25,
     "fpg": 17.7
    },
    "without": {
     "g": 20,
     "min": 30.4,
     "fpg": 24.3
    }
   },
   {
    "mate": "Terrence Shannon Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-25",
    "with": {
     "g": 17,
     "min": 28.1,
     "fpg": 21.5
    },
    "without": {
     "g": 7,
     "min": 33,
     "fpg": 27.4
    }
   }
  ],
  "Ayo Dosunmu": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-28",
    "with": {
     "g": 4,
     "min": 26.3,
     "fpg": 15.5
    },
    "without": {
     "g": 27,
     "min": 34.2,
     "fpg": 22.4
    }
   },
   {
    "mate": "Terrence Shannon Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-25",
    "with": {
     "g": 23,
     "min": 31.7,
     "fpg": 19.3
    },
    "without": {
     "g": 8,
     "min": 37.4,
     "fpg": 28
    }
   }
  ],
  "Bones Hyland": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-28",
    "with": {
     "g": 4,
     "min": 8,
     "fpg": 5.4
    },
    "without": {
     "g": 25,
     "min": 19.6,
     "fpg": 17.9
    }
   },
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 22,
     "min": 15.3,
     "fpg": 14.1
    },
    "without": {
     "g": 7,
     "min": 26.6,
     "fpg": 22.6
    }
   }
  ],
  "Toumani Camara": [
   {
    "mate": "Damian Lillard",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 18,
     "min": 30,
     "fpg": 13.6
    },
    "without": {
     "g": 12,
     "min": 35.4,
     "fpg": 19.4
    }
   }
  ],
  "Scoot Henderson": [
   {
    "mate": "Damian Lillard",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 18,
     "min": 23.2,
     "fpg": 7.3
    },
    "without": {
     "g": 12,
     "min": 29.6,
     "fpg": 15.7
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
     "min": 27.2,
     "fpg": 12.7
    },
    "without": {
     "g": 5,
     "min": 37.2,
     "fpg": 23.6
    }
   }
  ],
  "Ryan Kalkbrenner": [
   {
    "mate": "Moussa Diabate",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 24,
     "min": 16.8,
     "fpg": 11.5
    },
    "without": {
     "g": 4,
     "min": 28.3,
     "fpg": 18.8
    }
   }
  ],
  "Joan Beringer": [
   {
    "mate": "LaMelo Ball",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 20,
     "min": 16.5,
     "fpg": 11.7
    },
    "without": {
     "g": 5,
     "min": 21.8,
     "fpg": 19.9
    }
   },
   {
    "mate": "Terrence Shannon Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-25",
    "with": {
     "g": 21,
     "min": 18.9,
     "fpg": 14.4
    },
    "without": {
     "g": 4,
     "min": 10.5,
     "fpg": 7.8
    }
   }
  ],
  "Derik Queen": [
   {
    "mate": "Zion Williamson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 28,
     "min": 20.9,
     "fpg": 16.6
    },
    "without": {
     "g": 4,
     "min": 28,
     "fpg": 22.9
    }
   }
  ],
  "Ryan Rollins": [
   {
    "mate": "Tyler Herro",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 24,
     "min": 24.8,
     "fpg": 15
    },
    "without": {
     "g": 6,
     "min": 32.3,
     "fpg": 26
    }
   },
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 22,
     "min": 24,
     "fpg": 13.7
    },
    "without": {
     "g": 8,
     "min": 32.4,
     "fpg": 27
    }
   }
  ],
  "Ousmane Dieng": [
   {
    "mate": "Tyler Herro",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 16,
     "min": 15.6,
     "fpg": 8.7
    },
    "without": {
     "g": 6,
     "min": 24,
     "fpg": 14.7
    }
   },
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 14,
     "min": 14.3,
     "fpg": 6.1
    },
    "without": {
     "g": 8,
     "min": 24.3,
     "fpg": 17.7
    }
   },
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 10,
     "min": 13.3,
     "fpg": 6.9
    },
    "without": {
     "g": 12,
     "min": 21.8,
     "fpg": 13.2
    }
   },
   {
    "mate": "Kyle Kuzma",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 17,
     "min": 16.4,
     "fpg": 8.2
    },
    "without": {
     "g": 5,
     "min": 23,
     "fpg": 17.5
    }
   }
  ],
  "Kel'el Ware": [
   {
    "mate": "Tyler Herro",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 26,
     "min": 22.1,
     "fpg": 17.4
    },
    "without": {
     "g": 6,
     "min": 29,
     "fpg": 28.2
    }
   },
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 24,
     "min": 20.9,
     "fpg": 16.2
    },
    "without": {
     "g": 8,
     "min": 30.8,
     "fpg": 29.1
    }
   },
   {
    "mate": "Myles Turner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-12",
    "with": {
     "g": 19,
     "min": 19.3,
     "fpg": 16.4
    },
    "without": {
     "g": 13,
     "min": 29.3,
     "fpg": 23.8
    }
   }
  ],
  "Jamal Shead": [
   {
    "mate": "Scottie Barnes",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-28",
    "with": {
     "g": 20,
     "min": 21.1,
     "fpg": 11.4
    },
    "without": {
     "g": 10,
     "min": 28.9,
     "fpg": 18.9
    }
   }
  ],
  "Luguentz Dort": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 19,
     "min": 23.4,
     "fpg": 10.5
    },
    "without": {
     "g": 8,
     "min": 31,
     "fpg": 18.4
    }
   },
   {
    "mate": "Aaron Wiggins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-10",
    "with": {
     "g": 24,
     "min": 25,
     "fpg": 11.7
    },
    "without": {
     "g": 3,
     "min": 30.7,
     "fpg": 22
    }
   }
  ],
  "Kingston Flemings": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 18,
     "min": 24.1,
     "fpg": 12.1
    },
    "without": {
     "g": 7,
     "min": 30.3,
     "fpg": 17.8
    }
   },
   {
    "mate": "Aaron Wiggins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-10",
    "with": {
     "g": 22,
     "min": 25,
     "fpg": 13
    },
    "without": {
     "g": 3,
     "min": 31.7,
     "fpg": 18.8
    }
   }
  ],
  "Brayden Burries": [
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-27",
    "with": {
     "g": 24,
     "min": 23.2,
     "fpg": 16.3
    },
    "without": {
     "g": 8,
     "min": 30.5,
     "fpg": 21.6
    }
   },
   {
    "mate": "Kyle Kuzma",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 26,
     "min": 24.1,
     "fpg": 16.4
    },
    "without": {
     "g": 6,
     "min": 29.2,
     "fpg": 23
    }
   }
  ],
  "Zuby Ejiofor": [
   {
    "mate": "Aaron Wiggins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-10",
    "with": {
     "g": 20,
     "min": 14.9,
     "fpg": 9
    },
    "without": {
     "g": 3,
     "min": 19,
     "fpg": 15.1
    }
   }
  ],
  "Leonard Miller": [
   {
    "mate": "Jalen Smith",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 14,
     "min": 12.8,
     "fpg": 7.4
    },
    "without": {
     "g": 4,
     "min": 16.8,
     "fpg": 15.2
    }
   }
  ],
  "Allen Graves": [
   {
    "mate": "Collin Murray-Boyles",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 24,
     "min": 19.7,
     "fpg": 8.4
    },
    "without": {
     "g": 6,
     "min": 23.8,
     "fpg": 15.4
    }
   }
  ],
  "Jakob Poeltl": [
   {
    "mate": "Collin Murray-Boyles",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 24.3,
     "fpg": 16.4
    },
    "without": {
     "g": 6,
     "min": 30.8,
     "fpg": 22.5
    }
   }
  ],
  "Goga Bitadze": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 21,
     "min": 17,
     "fpg": 10.7
    },
    "without": {
     "g": 4,
     "min": 29.3,
     "fpg": 19.7
    }
   }
  ],
  "Nikola Vucevic": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 20,
     "min": 12.4,
     "fpg": 7
    },
    "without": {
     "g": 6,
     "min": 23.3,
     "fpg": 19.2
    }
   }
  ],
  "Santi Aldama": [
   {
    "mate": "Kyrie Irving",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 14,
     "min": 14.7,
     "fpg": 8.3
    },
    "without": {
     "g": 6,
     "min": 22.3,
     "fpg": 14.1
    }
   }
  ],
  "Collin Murray-Boyles": [
   {
    "mate": "Jakob Poeltl",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 19,
     "min": 23.7,
     "fpg": 16.5
    },
    "without": {
     "g": 5,
     "min": 27.8,
     "fpg": 27.5
    }
   }
  ],
  "Kris Murray": [
   {
    "mate": "Cameron Boozer",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 14,
     "min": 12.2,
     "fpg": 5.9
    },
    "without": {
     "g": 14,
     "min": 27.6,
     "fpg": 13.5
    }
   }
  ],
  "Zaccharie Risacher": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 22,
     "min": 23.5,
     "fpg": 12.9
    },
    "without": {
     "g": 7,
     "min": 28.9,
     "fpg": 19
    }
   }
  ],
  "Kyrie Irving": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 17,
     "min": 31.4,
     "fpg": 25.5
    },
    "without": {
     "g": 3,
     "min": 27.3,
     "fpg": 19.5
    }
   }
  ],
  "Morez Johnson Jr.": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-29",
    "with": {
     "g": 21,
     "min": 18,
     "fpg": 8.8
    },
    "without": {
     "g": 7,
     "min": 24.9,
     "fpg": 19.7
    }
   }
  ],
  "Isaac Okoro": [
   {
    "mate": "Caleb Wilson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 10,
     "min": 19.1,
     "fpg": 6.4
    },
    "without": {
     "g": 20,
     "min": 28.3,
     "fpg": 13.7
    }
   }
  ],
  "Jaylin Sellers": [
   {
    "mate": "Caleb Wilson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 6,
     "min": 7.8,
     "fpg": 5.1
    },
    "without": {
     "g": 3,
     "min": 23,
     "fpg": 19.3
    }
   }
  ],
  "Buddy Hield": [
   {
    "mate": "Caleb Wilson",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-26",
    "with": {
     "g": 8,
     "min": 13,
     "fpg": 7.2
    },
    "without": {
     "g": 20,
     "min": 21.8,
     "fpg": 16.9
    }
   }
  ]
 },
 "pfBase": {
  "G": 0.0824,
  "F": 0.0882,
  "C": 0.1039
 },
 "pf": {"precious achiuwa":0.0954,"darius acuff":0.0641,"steven adams":0.1078,"bam adebayo":0.0666,"santi aldama":0.1025,"nickeil alexander walker":0.0803,"grayson allen":0.0705,"jarrett allen":0.0721,"jose alvarado":0.0966,"nate ament":0.1021,"christian anderson":0.0828,"kyle anderson":0.1004,"giannis antetokounmpo":0.0863,"og anunoby":0.0891,"deni avdija":0.0768,"deandre ayton":0.0984,"marvin bagley":0.112,"ace bailey":0.0834,"lamelo ball":0.111,"mo bamba":0.1032,"paolo banchero":0.0857,"desmond bane":0.0896,"dominick barlow":0.0979,"harrison barnes":0.062,"scottie barnes":0.0875,"rj barrett":0.0795,"charles bassey":0.1243,"jamison battle":0.0875,"joan beringer":0.0936,"saddiq bey":0.0564,"goga bitadze":0.1218,"anthony black":0.0902,"leaky black":0.1092,"bogdan bogdanovic":0.0944,"adem bona":0.1357,"devin booker":0.0729,"cam boozer":0.0814,"jamaree bouyea":0.0687,"tony bradley":0.102,"christian braun":0.0789,"trevon brazile":0.0886,"mikal bridges":0.0658,"miles bridges":0.0794,"dillon brooks":0.1025,"mikel brown":0.0821,"jaylen brown":0.079,"kobe brown":0.09,"jalen brunson":0.0659,"carter bryant":0.1046,"thomas bryant":0.1023,"brayden burries":0.0898,"matas buzelis":0.0896,"jamal cain":0.0939,"kentavious caldwell pope":0.08,"toumani camara":0.0926,"clint capela":0.1031,"dylan cardwell":0.1282,"branden carlson":0.1042,"bub carrington":0.0895,"wendell carter":0.1053,"jevon carter":0.0886,"alex caruso":0.0764,"stephon castle":0.0774,"chris cenac":0.0986,"julian champagnie":0.0827,"justin champagnie":0.0868,"max christie":0.0798,"moussa cisse":0.0888,"sidy cissoko":0.099,"jaylen clark":0.0931,"jordan clarkson":0.1123,"nic claxton":0.093,"walter clayton":0.0911,"nique clifford":0.1038,"donovan clingan":0.11,"noah clowney":0.1045,"isaiah collier":0.1021,"john collins":0.1042,"zach collins":0.1165,"mike conley":0.0899,"ryan conwell":0.0942,"bilal coulibaly":0.1109,"cedric coward":0.0842,"isaiah crawford":0.0914,"lj cryer":0.0768,"cade cunningham":0.0761,"steph curry":0.0569,"tristan da silva":0.0699,"pacome dadiet":0.1001,"dyson daniels":0.0817,"anthony davis":0.0721,"demar derozan":0.0865,"egor demin":0.0946,"rayj dennis":0.0995,"moussa diabate":0.0829,"alpha diallo":0.0927,"mohamed diawara":0.1077,"gradey dick":0.098,"ousmane dieng":0.1063,"josh dix":0.0831,"luka doncic":0.0842,"luguentz dort":0.1004,"ayo dosunmu":0.0842,"andre drummond":0.1156,"kris dunn":0.0863,"ryan dunn":0.0657,"kevin durant":0.0604,"aj dybantsa":0.0718,"tari eason":0.0875,"zach edey":0.1366,"vj edgecombe":0.0846,"anthony edwards":0.0752,"justin edwards":0.0829,"zuby ejiofor":0.0963,"keon ellis":0.088,"joel embiid":0.0777,"noa essengue":0.1543,"tacko fall":0.1238,"jeremiah fears":0.0954,"kyle filipowski":0.1194,"cooper flagg":0.0741,"rasheer fleming":0.0869,"kingston flemings":0.0998,"simone fontecchio":0.1067,"deaaron fox":0.0737,"dan gafford":0.1068,"myron gardner":0.0932,"darius garland":0.0614,"luka garza":0.1317,"keyonte george":0.0745,"kyshawn george":0.0992,"paul george":0.0959,"josh giddey":0.0583,"shai gilgeous alexander":0.0633,"collin gillespie":0.0719,"jakobi gillespie":0.0935,"rudy gobert":0.0888,"hugo gonzalez":0.0863,"jordan goodwin":0.0914,"aaron gordon":0.0891,"jerami grant":0.0781,"allen graves":0.1026,"aj green":0.0971,"draymond green":0.088,"jalen green":0.0641,"javonte green":0.0908,"josh green":0.0914,"quentin grimes":0.067,"rui hachimura":0.0654,"tyrese haliburton":0.0578,"tim hardaway":0.0713,"james harden":0.0617,"ej harkless":0.0991,"ron harper":0.089,"dylan harper":0.0667,"tobias harris":0.0846,"josh hart":0.086,"isaiah hartenstein":0.0985,"sam hauser":0.0737,"jordan hawkins":0.0641,"jaxson hayes":0.1122,"scoot henderson":0.1103,"taylor hendricks":0.0841,"tyler herro":0.0514,"mario hezonja":0.0935,"buddy hield":0.0902,"jrue holiday":0.0648,"ron holland":0.1124,"chet holmgren":0.0807,"bryce hopkins":0.0914,"al horford":0.0816,"kevin huerter":0.0744,"jay huff":0.1066,"deandre hunter":0.0838,"bones hyland":0.0806,"oso ighodaro":0.1234,"graham ike":0.1188,"brandon ingram":0.0741,"kyrie irving":0.0696,"jaren jackson":0.1125,"gg jackson":0.0947,"isaiah jackson":0.1497,"quenton jackson":0.0968,"trayce jackson davis":0.0846,"kasparas jakucionis":0.0991,"lebron james":0.0641,"sion james":0.0908,"jaime jaquez":0.0761,"daniss jenkins":0.0809,"ty jerome":0.0606,"isaiah joe":0.0734,"morez johnson":0.1298,"cam johnson":0.0691,"chaney johnson":0.1122,"jalen johnson":0.0789,"keldon johnson":0.0867,"tre johnson":0.0897,"nikola jokic":0.0827,"derrick jones":0.0692,"herb jones":0.1269,"spencer jones":0.0979,"tre jones":0.063,"tyus jones":0.067,"deandre jordan":0.0994,"nikola jovic":0.0909,"ryan kalkbrenner":0.1002,"alex karaban":0.0914,"luke kennard":0.0737,"jayson kent":0.0816,"walker kessler":0.0946,"corey kispert":0.0689,"dalton knecht":0.0936,"tyler kolek":0.088,"luke kornet":0.1007,"vit krejci":0.0933,"jonathan kuminga":0.0906,"kyle kuzma":0.0792,"jake laravia":0.1106,"zach lavine":0.0745,"jock landale":0.1046,"chaz lanier":0.0806,"pelle larsson":0.0873,"caris levert":0.0777,"yaxel lendeborg":0.0868,"malevy leons":0.0943,"damian lillard":0.0544,"brook lopez":0.1031,"trey lyles":0.065,"khaman maluach":0.1264,"sandro mamukelashvili":0.0776,"terrence mann":0.1071,"aday mara":0.0912,"lauri markkanen":0.0754,"naji marshall":0.0792,"alijah martin":0.0941,"caleb martin":0.0885,"jahmai mashack":0.0977,"bennedict mathurin":0.0812,"karlo matkovic":0.1072,"tyrese maxey":0.0679,"miles mcbride":0.0851,"jared mccain":0.0779,"cj mccollum":0.0803,"tj mcconnell":0.0682,"jaden mcdaniels":0.102,"bryce mcgowens":0.1044,"jordan mclaughlin":0.0775,"liam mcneeley":0.0914,"deanthony melton":0.0929,"sam merrill":0.1156,"khris middleton":0.1031,"baba miller":0.1081,"brandon miller":0.0944,"leonard miller":0.1131,"yves missi":0.1035,"ajay mitchell":0.0943,"davion mitchell":0.0731,"donovan mitchell":0.0806,"evan mobley":0.0777,"jonathan mogbo":0.0956,"malik monk":0.0799,"alex morales":0.0922,"ja morant":0.0753,"trey murphy":0.0712,"dejounte murray":0.0729,"jamal murray":0.0636,"keegan murray":0.0687,"kris murray":0.086,"collin murray boyles":0.1115,"svi mykhailiuk":0.0827,"larry nance":0.0983,"pete nance":0.0809,"grant nelson":0.0964,"andrew nembhard":0.0774,"ryan nembhard":0.1041,"aaron nesmith":0.0976,"georges niang":0.0875,"yanic konan niederhauser":0.1284,"jusuf nurkic":0.1253,"royce oneale":0.0776,"josh okogie":0.0956,"onyeka okongwu":0.0976,"ebuka okorie":0.0783,"isaac okoro":0.0895,"norchad omier":0.1206,"kelly oubre":0.0912,"gary payton":0.0897,"koa peat":0.1035,"micah peavy":0.0889,"darryn peterson":0.092,"labaron philon":0.0739,"jaron pierre":0.0964,"scotty pippen":0.0975,"daeqwon plowden":0.0815,"brandin podziemski":0.0746,"jakob poeltl":0.1301,"jordan poole":0.1169,"kevin porter":0.0951,"mike porter":0.0735,"craig porter":0.0818,"bobby portis":0.0927,"quinten post":0.1248,"micah potter":0.0966,"norman powell":0.0771,"payton pritchard":0.0681,"tyrese proctor":0.0979,"olivier maxence prosper":0.1048,"zyon pullin":0.0811,"derik queen":0.0943,"neemias queta":0.1216,"immanuel quickley":0.0699,"julius randle":0.0911,"maxime raynaud":0.1137,"austin reaves":0.0672,"tarris reed":0.1457,"paul reed":0.1067,"naz reid":0.0843,"will richard":0.0902,"jase richardson":0.0846,"will riley":0.09,"zaccharie risacher":0.0917,"duncan robinson":0.082,"mitch robinson":0.1131,"ryan rollins":0.097,"domantas sabonis":0.1099,"tidjane salaun":0.1004,"kobe sanders":0.076,"gui santos":0.0843,"alex sarr":0.0926,"marcus sasser":0.0868,"baylor scheierman":0.0876,"dennis schroder":0.0835,"jaylin sellers":0.0904,"alperen sengun":0.1016,"brice sensabaugh":0.077,"collin sexton":0.1054,"landry shamet":0.0634,"terrence shannon":0.0743,"emanuel sharp":0.1474,"dayron sharpe":0.1175,"jamal shead":0.1003,"reed sheppard":0.0764,"pascal siakam":0.0682,"anfernee simons":0.0821,"jericho sims":0.1043,"jalen slawson":0.0956,"javon small":0.0781,"marcus smart":0.1017,"tolu smith":0.1064,"jabari smith":0.0777,"braden smith":0.0842,"dru smith":0.1057,"jalen smith":0.1046,"malachi smith":0.0821,"cam spencer":0.0685,"hannes steinbach":0.0777,"isaiah stewart":0.1295,"bennett stirtz":0.0791,"julian strawther":0.11,"max strus":0.0898,"jalen suggs":0.099,"dailyn swain":0.089,"jaesean tate":0.0937,"jayson tatum":0.0555,"adou thiero":0.0876,"cam thomas":0.0768,"meleek thomas":0.103,"amen thompson":0.0717,"ausar thompson":0.0917,"klay thompson":0.0773,"bruce thornton":0.0826,"matisse thybulle":0.0768,"nikola topic":0.0973,"obi toppin":0.0652,"karl anthony towns":0.1087,"nolan traore":0.0812,"gary trent":0.0928,"oscar tshiebwe":0.1002,"myles turner":0.1219,"jaylon tyson":0.1131,"fred vanvleet":0.0797,"jarred vanderbilt":0.1105,"devin vassell":0.058,"gabe vincent":0.1038,"nikola vucevic":0.088,"dean wade":0.0738,"keaton wagler":0.098,"franz wagner":0.0747,"moe wagner":0.1152,"jabari walker":0.0936,"jarace walker":0.0817,"jordan walsh":0.1124,"jakobe walter":0.0879,"kelel ware":0.1062,"pj washington":0.0827,"trendon watford":0.1136,"peyton watson":0.0905,"jaylen wells":0.0856,"victor wembanyama":0.0776,"coby white":0.0761,"derrick white":0.062,"aaron wiggins":0.0706,"andrew wiggins":0.0803,"rob williams":0.0935,"brandon williams":0.0877,"cody williams":0.0877,"grant williams":0.0906,"jalen williams":0.0879,"jaylin williams":0.0739,"kenrich williams":0.075,"pat williams":0.0863,"ziaire williams":0.108,"zion williamson":0.0934,"caleb wilson":0.0831,"james wiseman":0.1254,"danny wolf":0.1063,"yang hansen":0.1124,"trae young":0.0595,"chris youngblood":0.1104,"ivica zubac":0.0826}
};
