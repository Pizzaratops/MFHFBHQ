// ============================================================
//  BASKETBALL-SAISON — eine Stelle für Seiten und Skripte
// ============================================================
//  Ein Jahr meint hier immer das Startjahr: 2026 = Saison 2026/27. ESPN zählt nach
//  dem Endjahr (2027), dafür gibt es espn().
//
//  Kalender: Die neue Saison zählt ab dem 1. August (wie scripts/aggregate-core.js),
//  die Regular Season läuft vom späten Oktober bis Mitte April.
//
//  Welche Saison eine LIGA gerade zeigt, steht nicht hier, sondern in
//  leagues/<liga>/js/espn-sync.js. Das stellt scripts/roll-season.js um, sobald die
//  Liga bei ESPN für die neue Saison da ist.
//
//  Browser: MFHFB.nbaSeason (index.html lädt die Datei vor nba.js)
//  Skripte: require('…/sports/nba/season.js')
// ============================================================

(function (root) {
  const two = y => String((y + 1) % 100).padStart(2, '0');
  const iso = d => (typeof d === 'string' ? d.slice(0, 10) : new Date(d == null ? Date.now() : d).toISOString().slice(0, 10));
  const FIRST = 2025; // ab hier führen wir die Zahlen selbst, ältere Saisons sind feste Dateien

  const S = {
    of(day) { const s = iso(day); return Number(s.slice(0, 4)) - (Number(s.slice(5, 7)) >= 8 ? 0 : 1); },
    tag: y => `${y}-${two(y)}`,                          // 2026-27 (Dateinamen)
    name: y => `${y}/${two(y)}`,                         // 2026/27 (Anzeige)
    short: y => `${String(y).slice(2)}/${two(y)}`,       // 26/27
    espn: y => y + 1,                                    // 2027
    // Läuft bzw. lief die Regular Season dieser Saison schon? (Archiv „Rolling Rankings“ ab der ersten Woche)
    started: (y, day) => iso(day) >= `${y}-10-20`,
    // Statistik der ganzen Saison liegt vor (last-season-stats-<saison>.js entsteht Mitte April)
    done: (y, day) => iso(day) >= `${y + 1}-05-01`,
    // letzte Saison vor der laufenden: im Januar 2027 = 2025/26, im September 2027 = 2026/27
    last: day => S.of(day) - 1,
    // Saisons mit Wochenverlauf bzw. fertiger Statistik, neueste zuerst
    archive: day => S.range(y => S.started(y, day), day),
    finished: day => S.range(y => S.done(y, day), day),
    range(ok, day) { const out = []; for (let y = S.of(day); y >= FIRST; y--) if (ok(y)) out.push(y); return out; },
  };

  if (typeof module === 'object' && module.exports) module.exports = S;
  else (root.MFHFB = root.MFHFB || {}).nbaSeason = S;
})(typeof window !== 'undefined' ? window : globalThis);
