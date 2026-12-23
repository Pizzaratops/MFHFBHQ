#!/usr/bin/env node
'use strict';
// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung (seit 16.10.2026)
// ============================================================
//  Der Dynasty-Rang (data/rankings.js) bleibt unangetastet. Dieses Script rechnet
//  daneben einen „Live-Rang“: Wie spielt ein Spieler im Vergleich zu dem, was die
//  Rangliste schon weiß? Formel und Herleitung: lib/dynasty-form.js
//
//    Live-Rang = Dynasty-Rang · e^(−x),  x = Form heute − Form am Tag des Mischens
//    (höchstens ±35 % des Rangs)
//
//  Seit 23.12.2026 zählt nur die Form SEIT dem letzten Mischen (DYNASTY_META.date).
//  Die Listen enthalten alles bis dahin schon, sonst stünde es doppelt im Trade-Wert.
//  Nach dem Mischen zum Saisonbeginn ist das die ganze Saison, nach dem Mischen am
//  Saisonende bleibt die Liste bis zum nächsten Saisonstart leer.
//
//  Nur SIGNIFIKANTE Bewegungen landen in der Datei: ≥ 8 Spiele,
//  |x| ≥ 0.08 und mindestens 2 Plätze (bzw. 6 % des Rangs).
//
//  Verwendet in: Dynasty Rankings (Spalte „Live“), Trade Analyzer und
//  Trade Finder (Schalter „Live-Form“, Standard an).
//
//  Output: data/dynasty-live.js — DYNASTY_LIVE (Array) + DYNASTY_LIVE_META. Zum Saisonstart
//          einmal sports/nba/data/snapshots/projections-<saison>-opening-night.js.
//  Usage:  node scripts/build-dynasty-live.js
// ============================================================

const fs = require('fs');
const path = require('path');
const F = require('./lib/dynasty-form.js');
const { DATA, readRanks } = require('./lib/dynasty-files.js');

const OUT = path.join(DATA, 'dynasty-live.js');
const MIN_SHIFT = 0.08, MIN_PCT = 0.06;

F.freezeExpectation(new Date(process.env.DYN_NOW || Date.now()).toISOString().slice(0, 10));
const { DYNASTY_PLAYERS, DYNASTY_META } = readRanks(), since = DYNASTY_META.date;
const S = ((F.load(path.join(F.SPORT_DATA, 'livescores-season.js'), ['LIVESCORES_SEASON']).LIVESCORES_SEASON || {}).season || {}).nba || {};
const date = Object.keys(S).sort().pop() || null;
const dob = new Map();
DYNASTY_PLAYERS.forEach(p => { const k = F.keyOf(p[1]); if (!dob.has(k)) dob.set(k, p[4]); });
const dobOf = k => dob.get(k) || null;

const entries = [];
let meta = { mode: 'offseason', date, pool: 0, since: null };
if (date && Array.isArray(S[date].players) && (date > since || DYNASTY_META.phase === 'mid')) {
  const NOW = F.formFromEntry(S[date], date, dobOf);
  // Was die gemischten Listen schon enthalten (leer, wenn vor dieser Saison gemischt wurde)
  const MIX = F.seasonOf(since) === F.seasonOf(date) ? F.formOn(since, dobOf) : new Map();
  const mixed = [...MIX.values()].some(v => v.games >= F.MIN_GAMES);
  meta = { mode: 'season', date, pool: NOW.size, expectation: F.expectation(F.seasonOf(date)).source, since: mixed ? since : null };
  DYNASTY_PLAYERS.forEach(([baseRank, name]) => {
    const k = F.keyOf(name), p = NOW.get(k), was = MIX.get(k);
    if (!p || p.games < F.MIN_GAMES) return;
    const x = F.clamp(p.x - (was ? was.x : 0), -F.MAX_SHIFT, F.MAX_SHIFT);
    const liveRank = Math.max(1, Math.round(baseRank * Math.exp(-x))), delta = baseRank - liveRank;
    if (Math.abs(x) < MIN_SHIFT || Math.abs(delta) < Math.max(2, Math.round(baseRank * MIN_PCT))) return;
    entries.push({ name, baseRank, liveRank, delta, games: p.games, expRank: p.expRank, seasonRank: p.seasonRank, shift: Math.round(x * 100) / 100,
      ...(mixed ? { mixRank: was && was.games >= F.MIN_GAMES ? was.seasonRank : null, mixGames: was ? was.games : 0 } : {}) });
  });
}

const now = new Date().toISOString().slice(0, 10);
const out = `// ============================================================
//  DYNASTY LIVE — Saison-Form gegen Erwartung
// ============================================================
//  AUTO-GENERIERT von scripts/build-dynasty-live.js (tthq-sync).
//  Nicht von Hand editieren. Zuletzt aktualisiert: ${now}
//  Stand der Saisondaten: ${meta.mode === 'season' ? date : '— (keine laufende Saison)'}
//
//  Nur signifikante Bewegungen (≥ ${F.MIN_GAMES} Spiele, |shift| ≥ ${MIN_SHIFT}) seit dem letzten
//  Mischen der Rangliste (${since}). liveRank ersetzt im Trade Analyzer/Finder
//  den Dynasty-Rang, wenn „Live-Form“ eingeschaltet ist (Standard).
//
//  Shape: { name, baseRank, liveRank, delta, games, expRank, seasonRank, shift, source }
//  delta > 0 = besser als erwartet (Rang steigt), delta < 0 = schlechter.
//  expRank/seasonRank = Rang im gemeinsamen Pool (Projection vs. Saison).
//  Nach einem Mischen in der Saison zusätzlich mixRank/mixGames: Saison-Rang und
//  Spiele am Tag des Mischens (DYNASTY_LIVE_META.since).
// ============================================================

const DYNASTY_LIVE_META = ${JSON.stringify(meta)};

const DYNASTY_LIVE = [
${entries.map(e => `  { ${Object.entries({ ...e, source: 'season' }).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(', ')} }`).join(',\n')}
];
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out, 'utf8');
console.log(`${OUT} aktualisiert: ${entries.length} Spieler mit signifikanter Live-Bewegung (${meta.mode === 'season' ? `Saison bis ${date}, Pool ${meta.pool}${meta.since ? `, seit dem Mischen am ${meta.since}` : ''}` : 'keine laufende Saison → leer'}).`);
