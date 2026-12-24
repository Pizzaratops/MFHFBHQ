// ============================================================
//  NAMEN FOOTBALL — ein Schlüssel für alle Quellen (Browser und Node), seit 24.12.2026
// ============================================================
//  Sleeper, ESPN, nflverse und die Trade-Seiten schreiben denselben Spieler verschieden: Marvin Harrison / Harrison Jr.,
//  Ken / Kenneth Walker III, Josh / Joshua Palmer. Regel: core/names.js. ALIASES: was sie nicht selbst löst.
//  key(name) → Schlüssel ohne Leerzeichen · search(q) → passt(text …) für Suchfelder
//  Nicht für alte Draft-Jahrgänge und College (siehe core/names.js).
// ============================================================

(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('../../core/names.js'));
  else root.MFHFB.nflNames = make(root.MFHFB.names);
})(typeof window !== 'undefined' ? window : globalThis, function (NAMES) {
  const ALIASES = {
    'andrew ogletree': 'drew ogletree',
    'chatarius atwell': 'tutu atwell',
    'dwayne eskridge': 'dee eskridge',
    'eli mitchell': 'elijah mitchell',
    'hollywood brown': 'marquise brown',
    'nathaniel dell': 'tank dell',
    'phillip walker': 'pj walker',
    'pop douglas': 'demario douglas',
    'bam knight': 'zonovan knight',
  };
  const keyOf = NAMES.keyer(ALIASES);
  const key = s => keyOf(s).replace(/[^a-z0-9]/g, '');
  return { key, search: q => NAMES.search(q, keyOf), ALIASES };
});
