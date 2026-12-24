#!/usr/bin/env node
'use strict';
// ============================================================
//  SAISON-STATISTIK ZUM AUFHEBEN: data/last-season-stats-<saison>.js
// ============================================================
//  Seit 23.12.2026. Bis 2025/26 kam diese Datei einmal im Jahr von Hand aus einem Export
//  von Basketball Monster (convert-bbm-last-season.py), ab 2026/27 rechnen wir sie selbst:
//  aus allen Tages-Box-Scores der Regular Season, sobald die vorbei ist (Mitte April, vier
//  Tage ohne neues Spiel). Danach bleibt sie stehen.
//
//  Gleiches Format wie bisher, auch die Skala der z-Werte: verglichen wird mit den besten
//  240 Spielern. So rechnen die Exporte (nachgerechnet an 2015/16, 2022/23 und 2024/25:
//  Mittel und Streuung passen bei 236 bis 246 Spielern).
//
//  Genutzt von: Cat Web (alle Saisons), Matchup-Planer (Vorsaison), Waiver-Boards
//  (Signal „lastSeason“), Power Score, build-experience.js (Rookies), OpenRAPM.
//
//  Usage: node sports/nba/scripts/build-last-season-stats.js
//         --season=2026 --out=… = auch eine laufende Saison rechnen (Test)      NOW=…
// ============================================================

const fs = require('fs');
const path = require('path');
const NBA = require('../season.js');
const { parseCsv } = require('./aggregate-core');
const { load, keyOf, SPORT_DATA } = require('./lib/names');

const RAW = process.env.DYN_RAW || path.join(__dirname, 'data'), POOL = 240, MIN_GAMES = 15, DAY = 864e5;
const arg = n => (process.argv.find(a => a.startsWith(`--${n}=`)) || '').split('=')[1];
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();

const days = fs.readdirSync(RAW).map(f => (f.match(/^daily-9cat_nba_(\d{4}-\d{2}-\d{2})\.csv$/) || [])[1]).filter(Boolean).sort();
const year = Number(arg('season')) || (days.length ? NBA.of(days[days.length - 1]) : 0), mine = days.filter(d => NBA.of(d) === year), last = mine[mine.length - 1] || '';
const tag = NBA.tag(year), OUT = arg('out') || path.join(SPORT_DATA, `last-season-stats-${tag}.js`);
if (!arg('season')) {
  if (last < `${year + 1}-04-05` || now - new Date(`${last}T12:00:00Z`) < 4 * DAY) { console.log(`Saison ${NBA.name(year)} läuft noch (letzter Spieltag ${last || '–'}).`); process.exit(0); }
  if (fs.existsSync(OUT)) { console.log(`Statistik ${NBA.name(year)} liegt schon vor.`); process.exit(0); }
}

// ---------- Summen je Spieler ----------
const COLS = { min: 'MIN', pts: 'PTS', reb: 'REB', ast: 'AST', stl: 'STL', blk: 'BLK', to: 'TO', tpm: '3PM', fgm: 'FGM', fga: 'FGA', ftm: 'FTM', fta: 'FTA' };
const sum = new Map();
mine.forEach(d => parseCsv(fs.readFileSync(path.join(RAW, `daily-9cat_nba_${d}.csv`), 'utf8')).forEach(r => {
  if (!sum.has(r.Name)) sum.set(r.Name, { name: r.Name, games: 0, ...Object.fromEntries(Object.keys(COLS).map(k => [k, 0])) });
  const p = sum.get(r.Name); p.team = r.Team; p.games++;
  Object.entries(COLS).forEach(([k, c]) => { p[k] += Number(r[c]) || 0; });
}));
const P = [...sum.values()];
if (P.length < 300) { console.error(`Abbruch: nur ${P.length} Spieler für ${NBA.name(year)}.`); process.exit(1); }

// ---------- z-Werte gegen die besten 240 ----------
const CATS = ['pts', 'tpm', 'reb', 'ast', 'stl', 'blk', 'fgImpact', 'ftImpact', 'to'];
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
P.forEach(p => { p.pg = Object.fromEntries(Object.keys(COLS).map(k => [k, p[k] / p.games])); });
const enough = P.filter(p => p.games >= Math.min(MIN_GAMES, mine.length / 4));
let pool = enough.slice().sort((a, b) => b.min - a.min).slice(0, POOL);
for (let i = 0; i < 30; i++) {
  const fg = pool.reduce((x, p) => x + p.fgm, 0) / pool.reduce((x, p) => x + p.fga, 0), ft = pool.reduce((x, p) => x + p.ftm, 0) / pool.reduce((x, p) => x + p.fta, 0);
  P.forEach(p => { p.pg.fgImpact = p.pg.fgm - fg * p.pg.fga; p.pg.ftImpact = p.pg.ftm - ft * p.pg.fta; });
  const ref = Object.fromEntries(CATS.map(c => { const v = pool.map(p => p.pg[c]), m = mean(v); return [c, { m, sd: Math.sqrt(mean(v.map(x => (x - m) ** 2))) || 1 }]; }));
  P.forEach(p => { p.z = Object.fromEntries(CATS.map(c => [c, (c === 'to' ? -1 : 1) * (p.pg[c] - ref[c].m) / ref[c].sd])); p.composite = CATS.reduce((x, c) => x + p.z[c], 0); });
  const next = enough.slice().sort((a, b) => b.composite - a.composite).slice(0, POOL), same = new Set(pool);
  const stable = next.every(p => same.has(p)); pool = next;
  if (stable) break;
}

// ---------- Stammdaten: Alter aus den NBA-Kadern, Position aus den Fantasy-Positionen, sonst wie im Vorjahr ----------
const info = new Map(), prevName = `LAST_SEASON_STATS_${NBA.tag(year - 1).replace('-', '_')}`;
(load(path.join(SPORT_DATA, `last-season-stats-${NBA.tag(year - 1)}.js`), [prevName])[prevName] || []).forEach(p => info.set(keyOf(p.name), { pos: p.pos, age: p.age ? p.age + 1 : null }));
Object.values((load(path.join(SPORT_DATA, 'nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || { teams: {} }).teams).flat().forEach(p => { const k = keyOf(p.n), i = info.get(k) || {}; info.set(k, { pos: i.pos || p.pos, age: p.dob ? (now - new Date(p.dob)) / (365.25 * DAY) : i.age || p.age }); });
Object.entries(load(path.join(__dirname, '..', '..', '..', 'leagues', 'bbc', 'data', 'players.js'), ['ESPN_PLAYERS']).ESPN_PLAYERS || {}).forEach(([n, p]) => { const k = keyOf(n); if (p.pos) info.set(k, { ...(info.get(k) || {}), pos: p.pos }); });

const r = (v, d) => Number((v || 0).toFixed(d)), q = JSON.stringify;
const lines = P.sort((a, b) => b.pg.pts - a.pg.pts).map(p => {
  const i = info.get(keyOf(p.name)) || {}, g = p.pg;
  return `  { name: ${q(p.name)}, team: ${q(p.team)}, pos: ${q(i.pos || null)}, ${i.age ? `age: ${r(i.age, 1)}, ` : ''}games: ${p.games}, min: ${r(g.min, 1)}, pts: ${r(g.pts, 1)}, reb: ${r(g.reb, 1)}, ast: ${r(g.ast, 1)}, stl: ${r(g.stl, 2)}, blk: ${r(g.blk, 2)}, tpm: ${r(g.tpm, 1)}, to: ${r(g.to, 1)}, `
    + `fgPct: ${r(p.fga ? 100 * p.fgm / p.fga : 0, 1)}, ftPct: ${r(p.fta ? 100 * p.ftm / p.fta : 0, 1)}, zScores: { ${CATS.map(c => `${c}: ${r(p.z[c], 2)}`).join(', ')} }, composite: ${r(p.composite, 2)} }`;
});
fs.writeFileSync(OUT, `// ============================================================
//  LAST SEASON STATS ${tag} — ganze Regular Season, pro Spiel
// ============================================================
//  AUTO-GENERIERT von sports/nba/scripts/build-last-season-stats.js aus unseren Tages-Box-Scores
//  (${mine[0]} bis ${last}, ${mine.length} Spieltage, ${P.length} Spieler). Format und z-Skala wie die
//  älteren Dateien (Basketball Monster): Vergleich mit den besten ${POOL} Spielern.
// ============================================================

const LAST_SEASON_STATS_${tag.replace('-', '_')} = [
${lines.join(',\n')}
];
`, 'utf8');
console.log(`✅ Statistik ${NBA.name(year)}: ${P.length} Spieler, ${mine.length} Spieltage → ${path.basename(OUT)}`);
