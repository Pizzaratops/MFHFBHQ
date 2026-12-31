// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.
// kind 'out' = Mitspieler fehlt aktuell, 'back' = Mitspieler ist gerade zurück; with/without = Spiele mit/ohne ihn.
// pf = Fouls je Minute je Spieler (Schlüssel aus core/names.js), pfBase = Schnitt je Position.
const USM_ROLES = {
 "updated": "2026-12-31T11:35:43.492Z",
 "players": {
  "Jared McCain": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 3,
     "min": 20.3,
     "fpg": 6.4
    },
    "without": {
     "g": 30,
     "min": 30.1,
     "fpg": 17.5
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
     "g": 30,
     "min": 30.1,
     "fpg": 17.5
    }
   }
  ],
  "Isaiah Hartenstein": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 3,
     "min": 22.3,
     "fpg": 12.8
    },
    "without": {
     "g": 27,
     "min": 28.1,
     "fpg": 22.4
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
     "fpg": 12.8
    },
    "without": {
     "g": 27,
     "min": 28.1,
     "fpg": 22.4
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
     "g": 7,
     "min": 32,
     "fpg": 28.8
    }
   }
  ],
  "Kenrich Williams": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 3,
     "min": 6.7,
     "fpg": 4.4
    },
    "without": {
     "g": 30,
     "min": 25.1,
     "fpg": 14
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
     "g": 30,
     "min": 25.1,
     "fpg": 14
    }
   }
  ],
  "Aday Mara": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 3,
     "min": 13,
     "fpg": 5.7
    },
    "without": {
     "g": 25,
     "min": 26.1,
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
     "g": 25,
     "min": 26.1,
     "fpg": 22.5
    }
   },
   {
    "mate": "Isaiah Hartenstein",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 23.9,
     "fpg": 19.5
    },
    "without": {
     "g": 3,
     "min": 31,
     "fpg": 30.6
    }
   }
  ],
  "Bennett Stirtz": [
   {
    "mate": "Chet Holmgren",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 3,
     "min": 4.7,
     "fpg": 1
    },
    "without": {
     "g": 30,
     "min": 22.7,
     "fpg": 12.8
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
     "g": 30,
     "min": 22.7,
     "fpg": 12.8
    }
   },
   {
    "mate": "Isaiah Hartenstein",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 30,
     "min": 20.4,
     "fpg": 11.2
    },
    "without": {
     "g": 3,
     "min": 28,
     "fpg": 17.4
    }
   }
  ],
  "Adem Bona": [
   {
    "mate": "Joel Embiid",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 16,
     "min": 11.8,
     "fpg": 5.8
    },
    "without": {
     "g": 10,
     "min": 19.9,
     "fpg": 13.5
    }
   },
   {
    "mate": "LeBron James",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 13.2,
     "fpg": 7.2
    },
    "without": {
     "g": 7,
     "min": 19.7,
     "fpg": 13.1
    }
   }
  ],
  "Isaiah Joe": [
   {
    "mate": "Cade Cunningham",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-10",
    "with": {
     "g": 5,
     "min": 17,
     "fpg": 10.4
    },
    "without": {
     "g": 17,
     "min": 30,
     "fpg": 20.7
    }
   },
   {
    "mate": "Paul Reed",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 17,
     "min": 25.6,
     "fpg": 17.2
    },
    "without": {
     "g": 5,
     "min": 32,
     "fpg": 22.2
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
  "Sam Hauser": [
   {
    "mate": "Payton Pritchard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 31,
     "min": 19.6,
     "fpg": 9.9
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
     "g": 30,
     "min": 19.2,
     "fpg": 10.3
    },
    "without": {
     "g": 3,
     "min": 28.7,
     "fpg": 24.4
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
     "g": 10,
     "min": 9.6,
     "fpg": 8.8
    },
    "without": {
     "g": 3,
     "min": 17.7,
     "fpg": 14.1
    }
   }
  ],
  "Cam Spencer": [
   {
    "mate": "Ty Jerome",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
    "with": {
     "g": 19,
     "min": 22.6,
     "fpg": 18.1
    },
    "without": {
     "g": 16,
     "min": 31.8,
     "fpg": 27.1
    }
   }
  ],
  "LaMelo Ball": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-18",
    "with": {
     "g": 4,
     "min": 25,
     "fpg": 17.8
    },
    "without": {
     "g": 23,
     "min": 30.6,
     "fpg": 23.6
    }
   }
  ],
  "Ayo Dosunmu": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-18",
    "with": {
     "g": 4,
     "min": 26.3,
     "fpg": 15.5
    },
    "without": {
     "g": 30,
     "min": 34.2,
     "fpg": 22.3
    }
   },
   {
    "mate": "Terrence Shannon Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
    "with": {
     "g": 23,
     "min": 31.7,
     "fpg": 19.3
    },
    "without": {
     "g": 11,
     "min": 36.5,
     "fpg": 26.1
    }
   }
  ],
  "Bones Hyland": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-18",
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
   }
  ],
  "Trey Lyles": [
   {
    "mate": "Anthony Edwards",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-18",
    "with": {
     "g": 4,
     "min": 14,
     "fpg": 7.3
    },
    "without": {
     "g": 30,
     "min": 22,
     "fpg": 12.5
    }
   }
  ],
  "Toumani Camara": [
   {
    "mate": "Damian Lillard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 30.4,
     "fpg": 13.7
    },
    "without": {
     "g": 14,
     "min": 35.5,
     "fpg": 20.1
    }
   }
  ],
  "Scoot Henderson": [
   {
    "mate": "Damian Lillard",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 19,
     "min": 22.7,
     "fpg": 7
    },
    "without": {
     "g": 14,
     "min": 28.4,
     "fpg": 14.8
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
     "g": 24,
     "min": 27.3,
     "fpg": 13.1
    },
    "without": {
     "g": 7,
     "min": 36.3,
     "fpg": 22.7
    }
   }
  ],
  "Dennis Schroder": [
   {
    "mate": "Moussa Diabate",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 18,
     "min": 24.3,
     "fpg": 10.6
    },
    "without": {
     "g": 3,
     "min": 31,
     "fpg": 24
    }
   },
   {
    "mate": "Coby White",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 10,
     "min": 18.5,
     "fpg": 9.2
    },
    "without": {
     "g": 4,
     "min": 29.5,
     "fpg": 18.9
    }
   }
  ],
  "Ryan Rollins": [
   {
    "mate": "Tyler Herro",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 25,
     "min": 24.8,
     "fpg": 14.9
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
    "ret": "2027-01-05",
    "with": {
     "g": 22,
     "min": 24,
     "fpg": 13.7
    },
    "without": {
     "g": 9,
     "min": 31.6,
     "fpg": 25.3
    }
   }
  ],
  "Ousmane Dieng": [
   {
    "mate": "Tyler Herro",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 17,
     "min": 16.1,
     "fpg": 8.8
    },
    "without": {
     "g": 6,
     "min": 24,
     "fpg": 14.8
    }
   },
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
    "with": {
     "g": 14,
     "min": 14.3,
     "fpg": 6.1
    },
    "without": {
     "g": 9,
     "min": 24.1,
     "fpg": 16.9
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
     "g": 13,
     "min": 21.8,
     "fpg": 13
    }
   },
   {
    "mate": "Kyle Kuzma",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 17,
     "min": 16.4,
     "fpg": 8.3
    },
    "without": {
     "g": 6,
     "min": 23,
     "fpg": 16.3
    }
   }
  ],
  "Kel'el Ware": [
   {
    "mate": "Tyler Herro",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 28,
     "min": 22.9,
     "fpg": 17.6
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
    "ret": "2027-01-05",
    "with": {
     "g": 24,
     "min": 20.9,
     "fpg": 16.2
    },
    "without": {
     "g": 10,
     "min": 31.3,
     "fpg": 27.4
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
     "g": 15,
     "min": 29.9,
     "fpg": 23.4
    }
   }
  ],
  "Jamal Shead": [
   {
    "mate": "Scottie Barnes",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
    "with": {
     "g": 20,
     "min": 21.1,
     "fpg": 11.5
    },
    "without": {
     "g": 13,
     "min": 28.1,
     "fpg": 17.1
    }
   }
  ],
  "Luguentz Dort": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 19,
     "min": 23.4,
     "fpg": 10.5
    },
    "without": {
     "g": 11,
     "min": 30.3,
     "fpg": 16.1
    }
   }
  ],
  "Kingston Flemings": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 18,
     "min": 24.1,
     "fpg": 12.1
    },
    "without": {
     "g": 10,
     "min": 30.7,
     "fpg": 19.5
    }
   },
   {
    "mate": "Aaron Wiggins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 22,
     "min": 25,
     "fpg": 13
    },
    "without": {
     "g": 6,
     "min": 31.7,
     "fpg": 21
    }
   }
  ],
  "Zuby Ejiofor": [
   {
    "mate": "Jalen Johnson",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 15,
     "min": 14.2,
     "fpg": 7.3
    },
    "without": {
     "g": 11,
     "min": 19.8,
     "fpg": 14.1
    }
   },
   {
    "mate": "Aaron Wiggins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 20,
     "min": 14.9,
     "fpg": 9
    },
    "without": {
     "g": 6,
     "min": 22,
     "fpg": 14.3
    }
   }
  ],
  "Brayden Burries": [
   {
    "mate": "Jaime Jaquez Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
    "with": {
     "g": 24,
     "min": 23.2,
     "fpg": 16.3
    },
    "without": {
     "g": 10,
     "min": 30.5,
     "fpg": 22
    }
   },
   {
    "mate": "Kyle Kuzma",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 26,
     "min": 24.1,
     "fpg": 16.4
    },
    "without": {
     "g": 8,
     "min": 29.5,
     "fpg": 23.2
    }
   },
   {
    "mate": "Ryan Rollins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 31,
     "min": 24.9,
     "fpg": 17.1
    },
    "without": {
     "g": 3,
     "min": 30.3,
     "fpg": 26.3
    }
   }
  ],
  "Caleb Wilson": [
   {
    "mate": "Jalen Smith",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-04",
    "with": {
     "g": 10,
     "min": 30.7,
     "fpg": 21.4
    },
    "without": {
     "g": 3,
     "min": 21,
     "fpg": 7.6
    }
   }
  ],
  "Leonard Miller": [
   {
    "mate": "Jalen Smith",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-04",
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
  "Nic Claxton": [
   {
    "mate": "Jalen Smith",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-04",
    "with": {
     "g": 15,
     "min": 19.9,
     "fpg": 13.4
    },
    "without": {
     "g": 8,
     "min": 27.8,
     "fpg": 19.8
    }
   }
  ],
  "Alex Sarr": [
   {
    "mate": "Kyshawn George",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 30,
     "min": 26.5,
     "fpg": 17.4
    },
    "without": {
     "g": 3,
     "min": 31.7,
     "fpg": 27.2
    }
   }
  ],
  "Baba Miller": [
   {
    "mate": "Darius Garland",
    "kind": "out",
    "status": "Out",
    "ret": "2026-12-31",
    "with": {
     "g": 22,
     "min": 11.6,
     "fpg": 8.3
    },
    "without": {
     "g": 3,
     "min": 24,
     "fpg": 14.7
    }
   }
  ],
  "Goga Bitadze": [
   {
    "mate": "Franz Wagner",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-03",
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
    "ret": "2027-01-03",
    "with": {
     "g": 20,
     "min": 12.4,
     "fpg": 7
    },
    "without": {
     "g": 9,
     "min": 24.3,
     "fpg": 18.8
    }
   }
  ],
  "Santi Aldama": [
   {
    "mate": "Kyrie Irving",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 14,
     "min": 14.7,
     "fpg": 8.3
    },
    "without": {
     "g": 8,
     "min": 24,
     "fpg": 15.7
    }
   },
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-04",
    "with": {
     "g": 13,
     "min": 14.8,
     "fpg": 8.8
    },
    "without": {
     "g": 9,
     "min": 22.8,
     "fpg": 14.3
    }
   }
  ],
  "Kasparas Jakucionis": [
   {
    "mate": "Kyle Kuzma",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 20,
     "min": 16.6,
     "fpg": 10.1
    },
    "without": {
     "g": 3,
     "min": 21.7,
     "fpg": 21.8
    }
   },
   {
    "mate": "Ryan Rollins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 20,
     "min": 16.4,
     "fpg": 9.2
    },
    "without": {
     "g": 3,
     "min": 23,
     "fpg": 27.7
    }
   }
  ],
  "Tyler Herro": [
   {
    "mate": "Ryan Rollins",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-01",
    "with": {
     "g": 25,
     "min": 32.3,
     "fpg": 23.7
    },
    "without": {
     "g": 3,
     "min": 26.7,
     "fpg": 13.1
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
     "g": 15,
     "min": 13,
     "fpg": 5.9
    },
    "without": {
     "g": 14,
     "min": 27.6,
     "fpg": 13.5
    }
   }
  ],
  "Christian Braun": [
   {
    "mate": "Rui Hachimura",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 3,
     "min": 23.3,
     "fpg": 9.2
    },
    "without": {
     "g": 3,
     "min": 28.3,
     "fpg": 18.4
    }
   }
  ],
  "Julian Strawther": [
   {
    "mate": "Rui Hachimura",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-02",
    "with": {
     "g": 3,
     "min": 15.7,
     "fpg": 10.9
    },
    "without": {
     "g": 3,
     "min": 25.3,
     "fpg": 15.9
    }
   }
  ],
  "Kyrie Irving": [
   {
    "mate": "P.J. Washington",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-04",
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
    "ret": "2027-01-04",
    "with": {
     "g": 21,
     "min": 18,
     "fpg": 8.9
    },
    "without": {
     "g": 9,
     "min": 25.7,
     "fpg": 18.5
    }
   }
  ],
  "Joan Beringer": [
   {
    "mate": "Terrence Shannon Jr.",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-05",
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
  "Isaac Okoro": [
   {
    "mate": "Caleb Wilson",
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 13,
     "min": 19.8,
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
    "kind": "back",
    "status": null,
    "ret": null,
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
    "kind": "back",
    "status": null,
    "ret": null,
    "with": {
     "g": 11,
     "min": 15.1,
     "fpg": 8.1
    },
    "without": {
     "g": 20,
     "min": 21.8,
     "fpg": 16.9
    }
   }
  ],
  "Grayson Allen": [
   {
    "mate": "Coby White",
    "kind": "out",
    "status": "Out",
    "ret": "2027-01-07",
    "with": {
     "g": 17,
     "min": 28,
     "fpg": 16.4
    },
    "without": {
     "g": 3,
     "min": 32,
     "fpg": 21.5
    }
   }
  ]
 },
 "pfBase": {
  "G": 0.0822,
  "F": 0.0878,
  "C": 0.1042
 },
 "pf": {"precious achiuwa":0.0952,"darius acuff":0.0651,"steven adams":0.1049,"bam adebayo":0.0691,"santi aldama":0.095,"nickeil alexander walker":0.0842,"grayson allen":0.0704,"jarrett allen":0.0693,"jose alvarado":0.0988,"nate ament":0.0995,"christian anderson":0.0744,"kyle anderson":0.1021,"giannis antetokounmpo":0.0886,"og anunoby":0.0899,"deni avdija":0.0779,"deandre ayton":0.1015,"marvin bagley":0.1073,"ace bailey":0.0846,"lamelo ball":0.1079,"mo bamba":0.1034,"paolo banchero":0.0854,"desmond bane":0.0878,"dominick barlow":0.1053,"harrison barnes":0.061,"scottie barnes":0.0874,"rj barrett":0.0833,"charles bassey":0.1252,"jamison battle":0.0849,"joan beringer":0.0937,"saddiq bey":0.0566,"tyler bilodeau":0.0897,"goga bitadze":0.1219,"nate bittle":0.1263,"anthony black":0.0866,"leaky black":0.1081,"bogdan bogdanovic":0.094,"adem bona":0.1386,"devin booker":0.0761,"cam boozer":0.0813,"jamaree bouyea":0.0661,"tony bradley":0.1022,"christian braun":0.0803,"trevon brazile":0.0885,"mikal bridges":0.0653,"miles bridges":0.0775,"dillon brooks":0.1024,"mikel brown":0.0816,"jaylen brown":0.0789,"kobe brown":0.0897,"jalen brunson":0.0636,"carter bryant":0.1101,"thomas bryant":0.102,"brayden burries":0.0905,"matas buzelis":0.0919,"jamal cain":0.0925,"kentavious caldwell pope":0.0822,"toumani camara":0.0887,"clint capela":0.1033,"dylan cardwell":0.1304,"branden carlson":0.1019,"cam carr":0.0851,"bub carrington":0.0895,"wendell carter":0.1052,"jevon carter":0.0863,"alex caruso":0.0733,"stephon castle":0.0784,"chris cenac":0.097,"julian champagnie":0.0791,"justin champagnie":0.0865,"cam christie":0.0726,"max christie":0.0758,"moussa cisse":0.0859,"sidy cissoko":0.1016,"jaylen clark":0.0867,"jordan clarkson":0.1151,"nic claxton":0.0983,"walter clayton":0.0882,"nique clifford":0.1004,"donovan clingan":0.1124,"noah clowney":0.1066,"isaiah collier":0.1011,"john collins":0.1046,"zach collins":0.1197,"mike conley":0.0883,"ryan conwell":0.1006,"bilal coulibaly":0.11,"cedric coward":0.084,"isaiah crawford":0.0901,"lj cryer":0.0784,"cade cunningham":0.076,"steph curry":0.055,"tristan da silva":0.0686,"pacome dadiet":0.0996,"dyson daniels":0.0837,"anthony davis":0.0719,"sergio de larrea":0.084,"demar derozan":0.0839,"egor demin":0.0904,"rayj dennis":0.1056,"moussa diabate":0.083,"alpha diallo":0.0889,"mohamed diawara":0.1074,"gradey dick":0.0993,"ousmane dieng":0.1014,"josh dix":0.0806,"luka doncic":0.0858,"luguentz dort":0.0953,"ayo dosunmu":0.0856,"andre drummond":0.1154,"kris dunn":0.0896,"ryan dunn":0.0691,"kevin durant":0.0612,"aj dybantsa":0.069,"tari eason":0.087,"zach edey":0.1433,"vj edgecombe":0.0829,"anthony edwards":0.0751,"justin edwards":0.0829,"zuby ejiofor":0.0936,"keon ellis":0.0868,"joel embiid":0.0777,"noa essengue":0.1586,"tacko fall":0.1333,"jeremiah fears":0.0952,"kyle filipowski":0.1196,"cooper flagg":0.0713,"rasheer fleming":0.0904,"kingston flemings":0.0986,"simone fontecchio":0.106,"deaaron fox":0.0736,"dan gafford":0.1014,"myron gardner":0.0843,"darius garland":0.0609,"luka garza":0.1304,"keyonte george":0.0742,"kyshawn george":0.0968,"paul george":0.0916,"josh giddey":0.0589,"shai gilgeous alexander":0.0648,"collin gillespie":0.0709,"jakobi gillespie":0.0871,"rudy gobert":0.085,"hugo gonzalez":0.0843,"jordan goodwin":0.0916,"aaron gordon":0.0881,"jerami grant":0.0741,"allen graves":0.0978,"aj green":0.0945,"draymond green":0.0907,"jalen green":0.0608,"javonte green":0.0915,"josh green":0.0913,"quentin grimes":0.0661,"rui hachimura":0.0697,"tyrese haliburton":0.0577,"tim hardaway":0.0704,"james harden":0.0613,"ej harkless":0.096,"ron harper":0.0916,"dylan harper":0.0642,"tobias harris":0.0913,"josh hart":0.09,"isaiah hartenstein":0.097,"sam hauser":0.0733,"jordan hawkins":0.0631,"jaxson hayes":0.1142,"scoot henderson":0.1099,"taylor hendricks":0.0879,"tyler herro":0.0514,"mario hezonja":0.0933,"buddy hield":0.0896,"jrue holiday":0.0647,"ron holland":0.1114,"chet holmgren":0.0804,"bryce hopkins":0.0938,"al horford":0.0803,"kevin huerter":0.0736,"jay huff":0.1041,"deandre hunter":0.0859,"bones hyland":0.0811,"oso ighodaro":0.1227,"graham ike":0.1205,"brandon ingram":0.0703,"kyrie irving":0.0696,"jaren jackson":0.1208,"gg jackson":0.0945,"isaiah jackson":0.1495,"quenton jackson":0.0967,"trayce jackson davis":0.0843,"kasparas jakucionis":0.099,"lebron james":0.0628,"sion james":0.0889,"jaime jaquez":0.076,"daniss jenkins":0.0804,"ty jerome":0.0605,"isaiah joe":0.0717,"morez johnson":0.1252,"cam johnson":0.0709,"jalen johnson":0.0788,"keldon johnson":0.0866,"tre johnson":0.0916,"nikola jokic":0.0829,"derrick jones":0.0681,"herb jones":0.1267,"spencer jones":0.0995,"tre jones":0.0585,"tyus jones":0.0658,"deandre jordan":0.1001,"nikola jovic":0.081,"ryan kalkbrenner":0.0988,"alex karaban":0.0911,"luke kennard":0.08,"jayson kent":0.0829,"walker kessler":0.0945,"corey kispert":0.067,"dalton knecht":0.0892,"tyler kolek":0.0946,"luke kornet":0.0955,"vit krejci":0.0932,"jonathan kuminga":0.0897,"kyle kuzma":0.0776,"jake laravia":0.1071,"zach lavine":0.0767,"jock landale":0.1066,"chaz lanier":0.0791,"pelle larsson":0.0877,"caris levert":0.0776,"yaxel lendeborg":0.0837,"malevy leons":0.0957,"damian lillard":0.0544,"brook lopez":0.1006,"trey lyles":0.0644,"khaman maluach":0.1283,"sandro mamukelashvili":0.0842,"terrence mann":0.1069,"aday mara":0.0904,"lauri markkanen":0.0705,"naji marshall":0.0777,"alijah martin":0.0926,"caleb martin":0.0898,"jahmai mashack":0.0976,"bennedict mathurin":0.0811,"karlo matkovic":0.107,"tyrese maxey":0.0671,"miles mcbride":0.085,"jared mccain":0.0755,"cj mccollum":0.0802,"tj mcconnell":0.0652,"jaden mcdaniels":0.1036,"bryce mcgowens":0.1029,"jordan mclaughlin":0.0767,"liam mcneeley":0.091,"deanthony melton":0.0928,"sam merrill":0.1097,"khris middleton":0.1036,"baba miller":0.1088,"brandon miller":0.0901,"leonard miller":0.1123,"yves missi":0.1021,"ajay mitchell":0.0942,"davion mitchell":0.0744,"donovan mitchell":0.0809,"evan mobley":0.0761,"jonathan mogbo":0.0953,"malik monk":0.0756,"alex morales":0.0929,"ja morant":0.0726,"trey murphy":0.0749,"dejounte murray":0.0715,"jamal murray":0.0628,"keegan murray":0.0685,"kris murray":0.0854,"collin murray boyles":0.1084,"svi mykhailiuk":0.0807,"larry nance":0.0988,"pete nance":0.0912,"grant nelson":0.1055,"andrew nembhard":0.0737,"ryan nembhard":0.1051,"aaron nesmith":0.0992,"georges niang":0.0888,"yanic konan niederhauser":0.1372,"jusuf nurkic":0.1252,"royce oneale":0.0773,"josh okogie":0.0955,"onyeka okongwu":0.0963,"ebuka okorie":0.0835,"isaac okoro":0.0889,"norchad omier":0.1218,"kelly oubre":0.0894,"gary payton":0.0916,"koa peat":0.1031,"micah peavy":0.0924,"darryn peterson":0.092,"labaron philon":0.0742,"jalen pickett":0.0734,"jaron pierre":0.0961,"scotty pippen":0.1029,"daeqwon plowden":0.0837,"brandin podziemski":0.074,"jakob poeltl":0.128,"jordan poole":0.1184,"kevin porter":0.0997,"mike porter":0.0728,"craig porter":0.0852,"bobby portis":0.0982,"quinten post":0.125,"micah potter":0.0946,"norman powell":0.0804,"payton pritchard":0.0681,"tyrese proctor":0.0978,"olivier maxence prosper":0.1024,"zyon pullin":0.0772,"derik queen":0.0951,"neemias queta":0.1189,"immanuel quickley":0.0712,"julius randle":0.0895,"maxime raynaud":0.1189,"austin reaves":0.0658,"tarris reed":0.1469,"paul reed":0.1096,"naz reid":0.085,"will richard":0.0895,"jase richardson":0.0845,"will riley":0.0907,"zaccharie risacher":0.0918,"duncan robinson":0.0838,"mitch robinson":0.1167,"ryan rollins":0.0971,"domantas sabonis":0.1105,"tidjane salaun":0.1015,"kobe sanders":0.0855,"gui santos":0.0822,"alex sarr":0.0951,"marcus sasser":0.0884,"baylor scheierman":0.0877,"dennis schroder":0.0829,"jaylin sellers":0.0929,"alperen sengun":0.099,"brice sensabaugh":0.0764,"collin sexton":0.1081,"landry shamet":0.0634,"terrence shannon":0.0779,"emanuel sharp":0.1499,"dayron sharpe":0.1201,"jamal shead":0.098,"reed sheppard":0.0772,"pascal siakam":0.0677,"anfernee simons":0.0802,"jericho sims":0.107,"jalen slawson":0.0955,"javon small":0.0795,"marcus smart":0.1005,"tolu smith":0.1127,"jabari smith":0.0776,"braden smith":0.0841,"dru smith":0.1008,"jalen smith":0.1044,"malachi smith":0.0808,"cam spencer":0.0687,"hannes steinbach":0.0766,"isaiah stewart":0.1286,"bennett stirtz":0.0776,"julian strawther":0.1136,"max strus":0.0843,"jalen suggs":0.0997,"dailyn swain":0.0869,"jaesean tate":0.0922,"jayson tatum":0.054,"adou thiero":0.0961,"cam thomas":0.0791,"meleek thomas":0.0996,"amen thompson":0.0723,"ausar thompson":0.0915,"klay thompson":0.0738,"bruce thornton":0.084,"matisse thybulle":0.0747,"nikola topic":0.0947,"obi toppin":0.064,"karl anthony towns":0.1073,"nolan traore":0.0811,"gary trent":0.0911,"oscar tshiebwe":0.0998,"myles turner":0.122,"jaylon tyson":0.1129,"fred vanvleet":0.0787,"jarred vanderbilt":0.1103,"devin vassell":0.0579,"gabe vincent":0.1012,"nikola vucevic":0.091,"dean wade":0.0701,"keaton wagler":0.1004,"franz wagner":0.0745,"moe wagner":0.119,"jabari walker":0.0951,"jarace walker":0.0811,"jordan walsh":0.1111,"jakobe walter":0.0872,"kelel ware":0.1052,"pj washington":0.0826,"trendon watford":0.1173,"peyton watson":0.0892,"jaylen wells":0.0878,"victor wembanyama":0.0789,"blake wesley":0.0848,"coby white":0.0797,"derrick white":0.0622,"aaron wiggins":0.0705,"andrew wiggins":0.0693,"rob williams":0.0947,"brandon williams":0.0825,"cody williams":0.0876,"grant williams":0.0896,"jalen williams":0.0877,"jaylin williams":0.0736,"kenrich williams":0.0744,"pat williams":0.0867,"ziaire williams":0.1074,"zion williamson":0.0938,"caleb wilson":0.0832,"james wiseman":0.128,"danny wolf":0.1115,"yang hansen":0.1101,"trae young":0.0616,"chris youngblood":0.1103,"ivica zubac":0.0856}
};
