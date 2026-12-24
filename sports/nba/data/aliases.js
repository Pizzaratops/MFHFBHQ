// ============================================================
//  ALIAS-LISTE NBA — andere Schreibweise: übliche Schreibweise
// ============================================================
//  Hier steht nur, was die allgemeine Regel (core/names.js) nicht selbst löst. Akzente, Punkte, Apostrophe, Bindestriche,
//  Zusätze (Jr., Sr., II bis V) und Kurzformen wie Alexandre/Alex, Cameron/Cam, Nicolas/Nic, Herbert/Herb braucht es hier NICHT.
//  Groß/klein, Akzente und Zusätze sind in beiden Spalten egal. Prüfen: node core/names-test.js
//
// ============================================================
const NAME_FIRST_ALIASES = {
  // Spitznamen
  'carlton carrington': 'bub carrington',
  'elijah harkless': 'ej harkless',
  'gregory jackson': 'gg jackson',
  'guillermo hernangomez': 'willy hernangomez',
  'ishmail wainright': 'ish wainright',
  'jeenathan williams': 'nate williams',
  'kenyon martin jr': 'kj martin',
  'lu dort': 'luguentz dort',
  'maurice wagner': 'moe wagner',
  'mohamed bamba': 'mo bamba',
  'moritz wagner': 'moe wagner',
  'nahshon hyland': 'bones hyland',
  'patrick mills': 'patty mills',
  'sviatoslav mykhailiuk': 'svi mykhailiuk',
  'brandon boston': 'bj boston',
  'dlo': 'dangelo russell',

  // Zusätzlicher oder fehlender Namensteil, andere Reihenfolge
  'cui yongxi': 'yongxi cui',
  'david jones': 'david jones garcia',
  'hansen yang': 'yang hansen',
  'omax prosper': 'olivier-maxence prosper',
  'o-max prosper': 'olivier-maxence prosper',
  'yanic niederhauser': 'yanic konan niederhauser',

  // Andere Umschrift, Tippfehler der Quellen
  'd angelo russell': 'dangelo russell',
  'dennis schroeder': 'dennis schroder',
  'guershon yabusele': 'guerschon yabusele',
  'jakob poltl': 'jakob poeltl',
  'maleek thomas': 'meleek thomas',
  'naequan tomlin': 'naeqwan tomlin',
  'nikola djurisic': 'nikola durisic',
  'scottie pippen jr': 'scotty pippen jr',
  'yanic konan niederhaeuser': 'yanic konan niederhauser',

  // Draft-Prospects (Konsens-Board, Barttorvik, Mock Drafts)
  'arfan diane': 'arafan diane',
  'davis fogel': 'davis fogle',
  'joseph tugler': 'jojo tugler',
  'klark riethauser': 'klark reithauser',
  'malach moreno': 'malachi moreno',
  'marcis ponder': 'marcus ponder',
  'milon momcilovic': 'milan momcilovic',
  'neo avdalas': 'neoklis avdalas',
  'nik khamenia': 'nikolas khamenia',
};

// Zwei verschiedene Spieler, die sich ähnlich schreiben: nie von selbst zusammenlegen.
// Mouhamadou Gueye (geb. 1998) ist nicht Mouhamed Gueye (ATL, geb. 2002), der Alias stand hier vom 15.10. bis 24.12.2026.
const NAME_APART = ['Mouhamadou Gueye', 'Kai Jones', 'Jalen McDaniels'];

// Von sports/nba/scripts/check-names.js selbst gefunden (gleiches NBA-Team, ähnlicher Name, sonst niemand in Frage)
const NAME_AUTO_ALIASES = {
  "bogolijub markovic": "bogoljub markovic", // basketball.de, 24.12.2026
};
