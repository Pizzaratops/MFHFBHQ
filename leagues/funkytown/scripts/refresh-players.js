#!/usr/bin/env node
'use strict';
// ============================================================
//  PLAYER_DB aktuell halten: NBA-Team nach den ESPN-Kadern, neue Spieler dazu
// ============================================================
//  Seit 23.12.2026 im Funkytown-Sync. Vorher stand das Verzeichnis (data/players.js) seit
//  September still: 110 Spieler liefen auf dem Waiver-Board und den NBA-Team-Seiten unter
//  ihrem alten Team (z. B. LeBron James LAL statt PHI). In Taco Tuesday macht dasselbe
//  dynasty-ranks.js. Wer auf keinem NBA-Kader steht und zuletzt nicht gespielt hat, ist FA.
//
//  Usage: node leagues/funkytown/scripts/refresh-players.js
// ============================================================

const fs = require('fs');
const path = require('path');
const { rosters, teamNow, keyOf } = require('../../../sports/nba/scripts/lib/season-files');
const { load } = require('../../../sports/nba/scripts/lib/names');

const FILE = path.join(__dirname, '..', 'data', 'players.js'), POS = { G: 'PG/SG', F: 'SF/PF' };
const src = fs.readFileSync(FILE, 'utf8'), start = src.indexOf('const PLAYER_DB = ['), DB = load(FILE, ['PLAYER_DB']).PLAYER_DB, R = rosters();
if (start < 0 || !DB || DB.length < 300) { console.error('players.js ist nicht lesbar.'); process.exit(1); }
if (R.size < 350) { console.log(`NBA-Kader unvollständig (${R.size} Spieler), Teams bleiben.`); process.exit(0); }

const teamOf = teamNow(), moved = [], seen = new Set();
const rows = DB.map(([name, team, pos, dob]) => {
  const k = keyOf(name), r = R.get(k), now = teamOf(name, team); seen.add(k);
  if (now !== team) moved.push(`${name} ${team} → ${now}`);
  return [name, now, pos || (r ? POS[r.pos] || r.pos : ''), dob || (r && r.dob) || null];
});
// Dieselbe Person unter zwei Schreibweisen („Bub“ und „Carlton Carrington“): Es bleibt die von ESPN, sonst die mit NBA-Team
const best = new Map(), score = p => (((R.get(keyOf(p[0])) || {}).name === p[0]) ? 2 : 0) + (p[1] !== 'FA' ? 1 : 0);
rows.forEach(p => { const k = keyOf(p[0]), had = best.get(k); if (!had || score(p) > score(had)) best.set(k, p); });
const twice = rows.length - best.size;
const added = [...R.entries()].filter(([k]) => !seen.has(k)).map(([, r]) => [r.name, r.team, POS[r.pos] || r.pos, r.dob]);
const all = [...best.values()].concat(added).sort((a, b) => a[0].localeCompare(b[0], 'en'));
if (JSON.stringify(all) === JSON.stringify(DB)) { console.log(`Spielerverzeichnis aktuell (${DB.length}).`); process.exit(0); }
fs.writeFileSync(FILE, `${src.slice(0, start)}const PLAYER_DB = [\n${all.map(p => '  ' + JSON.stringify(p)).join(',\n')}\n];\n`, 'utf8');
console.log(`Spielerverzeichnis: ${moved.length} Teams aktualisiert${moved.length ? ` (${moved.slice(0, 10).join(', ')}${moved.length > 10 ? ' …' : ''})` : ''}, ${added.length} neue Spieler${twice ? `, ${twice} Doppelte entfernt` : ''}.`);
