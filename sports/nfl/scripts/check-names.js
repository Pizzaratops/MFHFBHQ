#!/usr/bin/env node
'use strict';
// ============================================================
//  NAMENSPRÜFUNG NFL — findet neue Schreibweisen, bevor sie Schaden machen (seit 24.12.2026 im NFL Sync)
// ============================================================
//  Vergleicht jede Quelle mit den Spielern beider Ligen (Foodball = ESPN, DOPE = Sleeper). Fehlt dort jemand und steht
//  dafür ein Unbekannter mit gleichem Nachnamen, gleichem Team und gleicher Position, ist es dieselbe Person.
//    - eindeutig → sports/nfl/data/aliases.js, NAME_AUTO_ALIASES, gilt ab sofort auf allen Seiten
//    - unsicher (Brown, Johnson, Williams … mit ganz anderem Vornamen) → sports/nfl/data/name-check.js, zeigt der Wächter
//  Lag sie daneben: Zeile aus NAME_AUTO_ALIASES löschen und den Namen in NAME_APART eintragen.
//  Gegenprobe am 24.12.2026 ohne Liste und mit der alten Regel: Knight, Palmer, Hibner, Ogletree, Tinsley, kein falscher.
//
//  Usage: node sports/nfl/scripts/check-names.js [--probe]   (--probe: nur anzeigen)
// ============================================================

const path = require('path');
const NAMES = require('../../../core/names.js');
const { read, distance, saveAliases, saveOpen, report } = require('../../../core/names-check.js');

const HUB = path.join(__dirname, '..', '..', '..'), DATA = process.env.NFL_DATA || path.join(__dirname, '..', 'data');
const ALIAS_FILE = path.join(DATA, 'aliases.js');
const key = NAMES.keyer({ ...read(ALIAS_FILE, 'NAME_AUTO_ALIASES'), ...read(ALIAS_FILE, 'NAME_FIRST_ALIASES') });
const apart = new Set((read(ALIAS_FILE, 'NAME_APART') || []).map(NAMES.plain));
const CANON = { WAS: 'WSH', LA: 'LAR', JAC: 'JAX', ARZ: 'ARI', GBP: 'GB', KCC: 'KC', LVR: 'LV', NEP: 'NE', NOS: 'NO', SFO: 'SF', TBB: 'TB' };
const team = t => { const u = String(t || '').toUpperCase(); return CANON[u] || u; }, pos = p => String(p || '').split('/')[0].toUpperCase();
const POS = ['QB', 'RB', 'WR', 'TE'], lastOf = k => k.slice(k.lastIndexOf(' ') + 1);
const row = (name, p, t) => ({ name, pos: pos(p), team: team(t), key: key(name) });
const skill = l => l.filter(r => r.name && POS.includes(r.pos));

// Spieler einer Liga: Kader und alle mit Punkten
const league = lg => skill(Object.values(read(path.join(HUB, `leagues/${lg}/data/rosters-live.js`), 'ROSTERS_LIVE') || {}).flat()
  .concat((read(path.join(HUB, `leagues/${lg}/data/player-stats.js`), 'PLAYER_SEASON_STATS') || {}).players || []).map(p => row(p.name, p.pos, p.nfl || p.team)));
const data = (f, n) => read(path.join(DATA, f), n);
const DNA = () => { const D = data('player-dna.js', 'PLAYER_DNA') || {}, S = (D.seasons || {})[D.current] || {}; return ['players', 'early'].flatMap(g => Object.entries(S[g] || {}).flatMap(([p, l]) => l.map(x => row(x.n, p, x.t)))); };
const SOURCES = {
  'Trade-Werte': () => (data('trade-values.js', 'TRADE_VALUES') || []).map(p => row(p.name, p.pos, p.team)),
  'Dynasty Board': () => (data('dynasty-board.js', 'DYNASTY_BOARD') || []).map(p => row(p.name, p.pos, p.team)),
  'Opportunity Radar': () => ((data('opportunity.js', 'OPPORTUNITY') || {}).players || []).map(p => row(p.n, p.pos, p.t)),
  'Player DNA': DNA,
};

// Eine Quelle gegen eine Liga: base = Spieler der Liga, rows = Zeilen der Quelle
function compare(label, base, rows, safe, open) {
  const known = new Set(base.map(p => p.key)), here = new Set(rows.map(r => r.key)), count = {};
  known.forEach(k => { const l = lastOf(k); count[l] = (count[l] || 0) + 1; });
  const missing = [...new Map(base.filter(p => !here.has(p.key)).map(p => [p.key, p])).values()], strangers = [...new Map(rows.filter(r => !known.has(r.key) && !apart.has(NAMES.plain(r.name))).map(r => [r.key, r])).values()];
  const fits = (a, b) => a.team && a.team !== 'FA' && a.team === b.team && a.pos === b.pos && (lastOf(a.key) === lastOf(b.key) || (Math.min(a.key.length, b.key.length) > 8 && distance(a.key.replace(/ /g, ''), b.key.replace(/ /g, '')) <= 2));
  strangers.forEach(s => {
    const hits = missing.filter(p => fits(s, p)); if (!hits.length) return;
    const alone = hits.length === 1 && strangers.filter(x => fits(x, hits[0])).length === 1, p = hits[0];
    if (alone && ((count[lastOf(p.key)] || 0) < 3 || s.key.slice(0, 2) === p.key.slice(0, 2) || lastOf(s.key) !== lastOf(p.key))) safe.push({ a: s.key, b: p.key, name: s.name, target: p, label });
    else open.push({ quelle: label, name: s.name, team: s.team, vielleicht: hits.map(h => `${h.name} (${h.team})`) });
  });
}
module.exports = { compare, league, SOURCES, row, key };
if (require.main !== module) return; // für den Test (core/names-test.js)

const LEAGUES = { bwp: league('bwp'), dope: league('dope') }, pairs = [], open = [];
Object.entries(LEAGUES).forEach(([lg, base]) => {
  if (base.length < 200) { console.log(`${lg}: nur ${base.length} Spieler, keine Prüfung.`); return; } // zwischen den Saisons
  const all = { ...SOURCES, Projektionen: () => ((read(path.join(HUB, `leagues/${lg}/data/projections.js`), 'PLAYER_PROJECTIONS') || {}).players || []).map(p => row(p.name, p.pos, p.team)) };
  Object.entries(all).forEach(([label, get]) => { const rows = skill(get()); if (rows.length >= 100) compare(label, base, rows, pairs, open); });
});
// ESPN und Sleeper können sich selbst uneins sein: Eine Schreibweise gewinnt (die von Sleeper), sonst zeigten zwei Aliase aufeinander
const dope = new Set(LEAGUES.dope.map(p => p.key)), safe = new Map();
pairs.forEach(x => { const [from, to] = dope.has(x.a) && !dope.has(x.b) ? [x.b, x.a] : [x.a, x.b]; if (!safe.has(from) && !safe.has(to)) safe.set(from, { to, name: x.name, target: x.target, label: x.label }); });
const left = [...new Map(open.filter(o => !safe.has(key(o.name))).map(o => [`${o.quelle}|${o.name}`, o])).values()];

if (process.argv.includes('--probe')) {
  safe.forEach((v, from) => console.log(`  sicher   ${v.label}: ${v.name} = ${v.target.name} (${v.target.pos} ${v.target.team}) → ${from}: ${v.to}`));
  left.forEach(o => console.log(`  unsicher ${o.quelle}: ${o.name} (${o.team}) ~ ${o.vielleicht.join(', ')}`));
  console.log(`${LEAGUES.bwp.length} + ${LEAGUES.dope.length} Spieler geprüft.`);
  process.exit(0);
}
const fresh = saveAliases(ALIAS_FILE, safe);
saveOpen(path.join(DATA, 'name-check.js'), left, 'sports/nfl/scripts/check-names.js');
console.log(report(fresh, left));
