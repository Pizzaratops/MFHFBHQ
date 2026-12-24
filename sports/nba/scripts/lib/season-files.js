'use strict';
// ============================================================
//  DATEIEN DER LAUFENDEN UND DER LETZTEN SAISON
// ============================================================
//  Für die Waiver-Boards (leagues/*/scripts/build-best-available-board.js) und den Power
//  Score. Bis 23.12.2026 standen dort feste Dateinamen („2025-26“), die jeden Sommer von
//  Hand geändert werden mussten. Test mit anderem Datum: NOW=2027-11-10.
// ============================================================

const path = require('path');
const NBA = require('../../season.js');
const { load, keyOf, SPORT_DATA } = require('./names');

const YEAR = NBA.of(process.env.NOW || undefined), file = f => path.join(SPORT_DATA, f);
const CANON = { NOP: 'NOR', NO: 'NOR', PHX: 'PHO', WSH: 'WAS', GS: 'GSW', SA: 'SAS', NY: 'NYK', UTAH: 'UTA', BRK: 'BKN' };
const canon = a => CANON[String(a || '').toUpperCase()] || String(a || '').toUpperCase();

// Statistik der Vorsaison, Zeilen wie LAST_SEASON_STATS_…
function lastStats() {
  const tag = NBA.tag(YEAR - 1), name = `LAST_SEASON_STATS_${tag.replace('-', '_')}`;
  return load(file(`last-season-stats-${tag}.js`), [name])[name] || [];
}
// Rolling-Archiv einer Saison: [{ name, eosRank, … }]
function archive(year) {
  const name = year === 2025 ? 'ROLLING_RANKINGS' : `ROLLING_RANKINGS_${year}`;
  return load(file(year === 2025 ? 'rolling-rankings.js' : `rolling-rankings-${NBA.tag(year)}.js`), [name])[name] || [];
}
// 'rookie' | 'sophomore' | 'veteran' je Spieler
function experience() {
  const E = load(file('experience.js'), ['EXPERIENCE']).EXPERIENCE || { rookies: [], sophomores: [] }, r = new Set(E.rookies.map(keyOf)), s = new Set(E.sophomores.map(keyOf));
  return name => { const k = keyOf(name); return r.has(k) ? 'rookie' : s.has(k) ? 'sophomore' : 'veteran'; };
}
// NBA-Kader laut ESPN: Schlüssel → { name, team, pos, age, dob }
function rosters() {
  const m = new Map();
  Object.entries((load(file('nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || { teams: {} }).teams).forEach(([t, l]) => l.forEach(p => m.set(keyOf(p.n), { name: p.n, team: canon(t), pos: p.pos || '', age: p.age || null, dob: p.dob || null })));
  return m;
}
// NBA-Team von heute: laut ESPN-Kader, sonst das Team der letzten drei Wochen, sonst FA. (name, bisher) → Team
function teamNow() {
  const R = rosters(), played = new Map(), S = ((load(file('livescores-season.js'), ['LIVESCORES_SEASON']).LIVESCORES_SEASON || {}).season || {}).nba || {}, last = Object.keys(S).sort().pop();
  if (R.size < 350) return (name, was) => was; // Abruf unvollständig: alles bleibt, wie es war
  if (last && new Date(process.env.NOW || Date.now()) - Date.parse(`${last}T12:00:00Z`) < 21 * 864e5) S[last].players.forEach(p => played.set(keyOf(p.name), canon(p.team)));
  return name => { const k = keyOf(name), r = R.get(k); return r ? r.team : played.get(k) || 'FA'; };
}
// Gehört ein Stichtag zur laufenden Saison? (im Herbst stehen in den Aggregaten noch die Tage der alten)
const isCurrent = day => NBA.of(day) === YEAR;

module.exports = { YEAR, NBA, lastStats, archive, experience, rosters, teamNow, isCurrent, canon, keyOf };
