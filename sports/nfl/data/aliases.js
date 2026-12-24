// ============================================================
//  ALIAS-LISTE NFL — andere Schreibweise: übliche Schreibweise
// ============================================================
//  Hier steht nur, was die allgemeine Regel (core/names.js) nicht selbst löst, also Spitznamen. Jr./Sr./II bis V, Punkte,
//  Apostrophe und Kurzformen wie Kenneth/Ken, Joshua/Josh, Cameron/Cam braucht es hier NICHT.
//  Lesen: sports/nfl/names.js. Prüfen: node core/names-test.js
// ============================================================
const NAME_FIRST_ALIASES = {
  'andrew ogletree': 'drew ogletree',
  'bam knight': 'zonovan knight',
  'chatarius atwell': 'tutu atwell',
  'dwayne eskridge': 'dee eskridge',
  'eli mitchell': 'elijah mitchell',
  'hollywood brown': 'marquise brown',
  'nathaniel dell': 'tank dell',
  'phillip walker': 'pj walker',
  'pop douglas': 'demario douglas',
};

// Zwei verschiedene Spieler, die sich ähnlich schreiben: nie von selbst zusammenlegen
const NAME_APART = [];

// Von sports/nfl/scripts/check-names.js selbst gefunden (gleiches Team, gleiche Position, gleicher Nachname, sonst niemand in Frage)
const NAME_AUTO_ALIASES = {};
