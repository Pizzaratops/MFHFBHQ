// ============================================================
//  NAMEN FOOTBALL — ein Schlüssel für alle Quellen (Browser und Node), seit 24.12.2026
// ============================================================
//  Sleeper, ESPN, nflverse und die Trade-Seiten schreiben denselben Spieler verschieden: Marvin Harrison / Harrison Jr.,
//  Ken / Kenneth Walker III, Josh / Joshua Palmer. Regel: core/names.js, Spitznamen: data/aliases.js.
//  key(name) → Schlüssel ohne Leerzeichen · search(q) → passt(text …) für Suchfelder
//  Die Alias-Liste lädt js/hub.js mit jeder NFL-Seite und setzt sie über aliases(data), Node liest sie selbst.
//  Nicht für alte Draft-Jahrgänge und College (siehe core/names.js).
// ============================================================

(function (root, make) {
  if (typeof module === 'object' && module.exports) {
    const { read } = require('../../core/names-check.js'), file = require('path').join(__dirname, 'data', 'aliases.js');
    const api = make(require('../../core/names.js'));
    api.aliases({ NAME_FIRST_ALIASES: read(file, 'NAME_FIRST_ALIASES'), NAME_AUTO_ALIASES: read(file, 'NAME_AUTO_ALIASES') });
    module.exports = api;
  } else root.MFHFB.nflNames = make(root.MFHFB.names);
})(typeof window !== 'undefined' ? window : globalThis, function (NAMES) {
  let src = null, words = NAMES.keyer({}), memo = new Map(); // words: Schlüssel mit Leerzeichen
  function aliases(data) {
    const list = data && data.NAME_FIRST_ALIASES;
    if (!list || list === src) return;
    src = list; words = NAMES.keyer({ ...data.NAME_AUTO_ALIASES, ...list }); memo = new Map();
  }
  const key = s => { let k = memo.get(s); if (k === undefined) { k = words(s).replace(/[^a-z0-9]/g, ''); memo.set(s, k); } return k; };
  return { key, aliases, words: s => words(s), search: q => NAMES.search(q, words) };
});
