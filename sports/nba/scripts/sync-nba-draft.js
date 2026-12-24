#!/usr/bin/env node
'use strict';
// ============================================================
//  NBA-DRAFT: wer wurde wann von wem gewählt (seit 23.12.2026 automatisch)
// ============================================================
//  Läuft täglich mit den NBA-Kadern (nba-rosters.yml). Ab dem Draft Ende Juni holt es die
//  Picks des Jahres von ESPN, dazu den Platz im Konsens-Board vom Tag vor dem Draft
//  (prospect-board-nba.js) und die Prospects, die leer ausgingen. Ist ein Jahr vollständig,
//  bleibt es stehen. Der Jahrgang 2026 stammt von Tankathon und aus Beyaz' Prospect Database.
//
//  Ausgabe: sports/nba/data/nba-draft.js
//    NBA_DRAFT = { 2026: [{ name, pick, team, pos, board }, …] }   pick/team null = nicht gewählt
//  Gelesen von build-postdraft-board.js, build-experience.js, Live Draft und Prospect Database.
//
//  Usage: node sports/nba/scripts/sync-nba-draft.js     NOW=… · DRAFT_FIXTURE=antwort.json (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const { load, keyOf, SPORT_DATA } = require('./lib/names');

const OUT = path.join(SPORT_DATA, 'nba-draft.js'), MIN = 50, KEEP = 4;
const now = process.env.NOW ? new Date(process.env.NOW) : new Date(), today = now.toISOString().slice(0, 10), year = Number(today.slice(0, 4));
const PRO = { 1: 'ATL', 2: 'BOS', 3: 'NOR', 4: 'CHI', 5: 'CLE', 6: 'DAL', 7: 'DEN', 8: 'DET', 9: 'GSW', 10: 'HOU', 11: 'IND', 12: 'LAC', 13: 'LAL', 14: 'MIA', 15: 'MIL', 16: 'MIN', 17: 'BKN', 18: 'NYK', 19: 'ORL', 20: 'PHI', 21: 'PHO', 22: 'POR', 23: 'SAC', 24: 'SAS', 25: 'OKC', 26: 'UTA', 27: 'WAS', 28: 'TOR', 29: 'MEM', 30: 'CHA' };
const POS = { 3: 'G', 7: 'F', 9: 'C' };

async function espn(y) {
  if (process.env.DRAFT_FIXTURE) return JSON.parse(fs.readFileSync(process.env.DRAFT_FIXTURE, 'utf8'));
  const url = `https://site.web.api.espn.com/apis/site/v2/sports/basketball/nba/draft?season=${y}`;
  for (let i = 1; ; i++) {
    const r = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot' } }).catch(e => ({ ok: false, status: e.message }));
    if (r.ok) return r.json();
    if (i === 3) throw new Error(`HTTP ${r.status} für ${url}`);
    await new Promise(res => setTimeout(res, 3000 * i));
  }
}

(async () => {
  const all = load(OUT, ['NBA_DRAFT']).NBA_DRAFT || {};
  if (today < `${year}-06-20` || (all[year] || []).filter(p => p.pick).length >= MIN) { console.log(`NBA-Draft: nichts zu tun, vorhanden ${Object.keys(all).join(', ')}.`); return; }
  const picks = ((await espn(year)).picks || []).filter(p => p.status === 'SELECTION_MADE' && p.athlete && p.overall);
  if (picks.length < MIN) { console.log(`NBA-Draft ${year}: erst ${picks.length} Picks.`); return; }
  const B = load(path.join(SPORT_DATA, 'prospect-board-nba.js'), ['PROSPECT_BOARD_NBA']).PROSPECT_BOARD_NBA, board = (B && B.draft === year && B.players) || [];
  const rank = new Map(board.map(p => [keyOf(p.name), p])), chosen = new Set(picks.map(p => keyOf(p.athlete.displayName)));
  all[year] = picks.sort((a, b) => a.overall - b.overall).map(p => {
    const name = p.athlete.displayName, b = rank.get(keyOf(name)) || {};
    return { name, pick: p.overall, team: PRO[p.teamId] || null, pos: b.pos || POS[(p.athlete.position || {}).id] || '', board: b.rank || null };
  }).concat(board.filter(p => !chosen.has(keyOf(p.name)) && p.rank <= 80).map(p => ({ name: p.name, pick: null, team: null, pos: p.pos || '', board: p.rank })));
  write(all);
  console.log(`✅ NBA-Draft ${year}: ${picks.length} Picks, ${all[year].length - picks.length} Prospects ohne Pick.`);
})().catch(e => { console.error(`::error::NBA-Draft: ${e.message}`); process.exit(1); });

function write(all) {
  const years = Object.keys(all).map(Number).sort((a, b) => b - a).slice(0, KEEP);
  fs.writeFileSync(OUT, `// ============================================================
//  NBA_DRAFT — Picks je Jahrgang (AUTO-GENERIERT von sports/nba/scripts/sync-nba-draft.js)
// ============================================================
//  pick/team null = nicht gewählt · board = Platz im Big Board vor dem Draft
// ============================================================

const NBA_DRAFT = {
${years.map(y => `${y}: [\n${all[y].map(p => '  ' + JSON.stringify(p)).join(',\n')}\n]`).join(',\n')}
};
`, 'utf8');
}
