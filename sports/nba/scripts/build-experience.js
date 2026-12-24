#!/usr/bin/env node
'use strict';
// ============================================================
//  ERFAHRUNG: Wer ist Rookie, wer Sophomore?
// ============================================================
//  Bis 23.12.2026 zwei feste Namenslisten (Draft-Jahrgänge 2025 und 2026), die im Sommer
//  2027 falsch geworden wären. Jetzt zählt, wer schon in der NBA gespielt hat:
//    Rookie     noch kein Spiel in einer früheren Regular Season, auf einem NBA-Kader,
//               im letzten Draft gewählt oder in dieser Saison dabei
//    Sophomore  das erste Mal in der Saison davor
//  Damit stimmen auch Fälle, die der Jahrgang nicht kennt: 2025 gedraftet, aber die ganze
//  Saison verletzt (Thomas Sorber) = Rookie, ungedraftete Neulinge ebenso.
//  ESPNs „experience“ hilft nur gegen Altfälle ohne NBA-Spiel (dort > 1).
//
//  Ausgabe: sports/nba/data/experience.js   Läuft täglich nach den NBA-Kadern (nba-rosters.yml).
//  Usage:   node sports/nba/scripts/build-experience.js      NOW=… (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const NBA = require('../season.js');
const { load, keyOf, SPORT_DATA } = require('./lib/names');

const OUT = path.join(SPORT_DATA, 'experience.js'), now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const year = NBA.of(now), current = NBA.tag(year), before = NBA.tag(year - 1);

// Saisons je Spieler
const played = new Map();
fs.readdirSync(SPORT_DATA).map(f => (f.match(/^last-season-stats-(\d{4}-\d{2})\.js$/) || [])[1]).filter(t => t && t < current).forEach(tag => {
  const name = `LAST_SEASON_STATS_${tag.replace('-', '_')}`;
  (load(path.join(SPORT_DATA, `last-season-stats-${tag}.js`), [name])[name] || []).forEach(p => {
    if (!(p.games > 0)) return;
    const k = keyOf(p.name); if (!played.has(k)) played.set(k, []); played.get(k).push(tag);
  });
});
if (played.size < 1000) { console.error(`Abbruch: nur ${played.size} Spieler in den Saison-Dateien.`); process.exit(1); }

// Wer ist gerade dabei?
const pool = new Map(), add = (name, exp) => { const k = keyOf(name); if (name && !pool.has(k)) pool.set(k, { name, exp }); };
Object.values((load(path.join(SPORT_DATA, 'nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || { teams: {} }).teams).flat().forEach(p => add(p.n, p.exp));
const D = load(path.join(SPORT_DATA, 'nba-draft.js'), ['NBA_DRAFT']).NBA_DRAFT || {}, last = Math.max(0, ...Object.keys(D).map(Number));
(D[last] || []).filter(p => p.pick).forEach(p => add(p.name, 0));
const S = ((load(path.join(SPORT_DATA, 'livescores-season.js'), ['LIVESCORES_SEASON']).LIVESCORES_SEASON || {}).season || {}).nba || {}, day = Object.keys(S).sort().pop();
if (day && NBA.of(day) === year) S[day].players.forEach(p => add(p.name, null));
// Neulinge der letzten Saison ohne Kaderplatz: Auch sie stehen auf Boards. Bis 26, wer später kommt, hat meist schon früher in der NBA gespielt
const prev = `LAST_SEASON_STATS_${before.replace('-', '_')}`;
if (fs.existsSync(path.join(SPORT_DATA, `last-season-stats-${before}.js`))) (load(path.join(SPORT_DATA, `last-season-stats-${before}.js`), [prev])[prev] || []).filter(p => p.games > 0 && p.age <= 26).forEach(p => add(p.name, null));
if (pool.size < 350) { console.error(`Abbruch: nur ${pool.size} Spieler auf den Kadern.`); process.exit(1); }

const rookies = [], sophomores = [];
pool.forEach((p, k) => {
  const s = played.get(k) || [];
  if (!s.length) { if (!(p.exp > 1)) rookies.push(p.name); } else if (s.length === 1 && s[0] === before) sophomores.push(p.name);
});
const body = JSON.stringify({ season: current, rookies: rookies.sort(), sophomores: sophomores.sort() });
if (fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8').includes(body)) { console.log(`Erfahrung ${current}: unverändert (${rookies.length} Rookies, ${sophomores.length} Sophomores).`); process.exit(0); }
fs.writeFileSync(OUT, `// ============================================================
//  EXPERIENCE — Rookies und Sophomores der Saison (AUTO-GENERIERT von
//  sports/nba/scripts/build-experience.js, alle anderen sind Veteranen)
// ============================================================

const EXPERIENCE = ${body};
`, 'utf8');
console.log(`Erfahrung ${current}: ${rookies.length} Rookies, ${sophomores.length} Sophomores.`);
