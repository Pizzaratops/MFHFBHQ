#!/usr/bin/env node
// ============================================================
//  DRAFT BOARD + KEEPER (Foodball) ab 2027 automatisch aus ESPN
// ============================================================
//  Schreibt data/draft.js (gleiche Namen wie bei DOPE: DRAFT_SEASON, DRAFT_ORDER,
//  DRAFT_TEAMS, DRAFT_RESULTS …). Daraus lesen Draft Board, Keeper, Future Picks,
//  Trade Analyzer und die Countdowns auf der Startseite.
//
//  2026 ist von Hand gepflegt (data/draft2026.js, Kopie in draft.js) und wird hier
//  nie angefasst. Ab der nächsten Saison (Umstellung: roll-season.js):
//   1) Vor dem Draft: Draft-Tag und Keeper Lock aus den ESPN-Einstellungen, die
//      Keeper erst NACH dem Keeper Lock (vorher soll niemand die Wahl der anderen sehen).
//   2) Nach dem Draft: komplettes Board. Danach bleibt die Datei stehen, auch wenn
//      ESPN den Draft verliert (am 23.09.2026 passiert).
//
//  Usage: node scripts/sync-espn-draft.js   (DRAFT_FIXTURE, DRAFT_OUT, NOW für Tests)
// ============================================================
const fs = require('fs');
const path = require('path');
const { espnSeason, espnCookie, TEAM, BWP_LEAGUE } = require('../../../sports/nfl/scripts/lib/espn-ffl');

const ROOT = path.join(__dirname, '..'), OUT = process.env.DRAFT_OUT || path.join(ROOT, 'data', 'draft.js');
const FIX = process.env.DRAFT_FIXTURE ? JSON.parse(fs.readFileSync(process.env.DRAFT_FIXTURE, 'utf8')) : null;
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const evalFile = (f, n) => (fs.existsSync(f) ? new Function(`${fs.readFileSync(f, 'utf8')};return typeof ${n} !== 'undefined' ? ${n} : null;`)() : null);
const conf = path.join(ROOT, 'js', 'espn-sync.js'), SEASON = FIX ? FIX.season : evalFile(conf, 'ESPN_SEASON'), HUB_ID = evalFile(conf, 'ESPN_TO_TEAM_ID_OVERRIDE');
const POS = { 1: 'QB', 2: 'RB', 3: 'WR', 4: 'TE', 5: 'K', 16: 'D/ST' };

async function get(query, filter) {
  if (FIX) return filter ? FIX.players : FIX.league;
  const res = await fetch(`${espnSeason(SEASON)}/leagues/${BWP_LEAGUE}?${query}`, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...espnCookie(), ...(filter ? { 'x-fantasy-filter': JSON.stringify(filter) } : {}) } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

(async () => {
  if (SEASON <= 2026) { console.log('Draft 2026 ist von Hand gepflegt.'); return; }
  if (evalFile(OUT, 'DRAFT_SEASON') === SEASON && evalFile(OUT, 'DRAFT_STATUS') === 'complete') { console.log(`Draft ${SEASON} steht, Datei bleibt.`); return; }
  const d = await get('view=mDraftDetail&view=mSettings&view=mTeam');
  const S = (d.settings || {}).draftSettings || {}, picks = ((d.draftDetail || {}).picks) || [], hub = evalFile(path.join(ROOT, 'data', 'teams.js'), 'LEAGUE_TEAMS');
  const nameOf = id => (hub.find(t => t.id === HUB_ID[id]) || {}).name || `Team ${id}`;
  const real = p => p.playerId > 0 || p.playerId < -16000; // D/ST haben negative IDs, -1 = leer
  const done = !!(d.draftDetail || {}).drafted && picks.length > 0 && picks.filter(real).length >= picks.length * 0.95;
  const lock = S.keeperDeadlineDate ? new Date(S.keeperDeadlineDate) : null, locked = lock && now > lock;

  // Namen nur laden, wenn Spieler gezeigt werden
  const P = {};
  if (done || locked) ((await get('view=kona_player_info', { players: { limit: 1500, sortPercOwned: { sortPriority: 1, sortAsc: false } } })).players || []).forEach(x => { const p = x.player || x; P[p.id] = { name: p.fullName, nfl: TEAM[p.proTeamId] || 'FA', pos: POS[p.defaultPositionId] || '?' }; });
  const player = id => P[id] || { name: `Spieler ${id}`, nfl: '', pos: '?' };

  const rounds = Math.max(0, ...picks.map(p => p.roundId)) || Object.entries(((d.settings || {}).rosterSettings || {}).lineupSlotCounts || {}).filter(([s]) => s !== '21').reduce((n, x) => n + x[1], 0);
  const order = (S.pickOrder || []).map(nameOf), results = {}, keepers = {};
  if (done) picks.slice().sort((a, b) => a.overallPickNumber - b.overallPickNumber).forEach(p => {
    const team = nameOf(p.teamId), x = player(p.playerId);
    (results[p.roundId] = results[p.roundId] || [])[p.roundPickNumber - 1] = { team, ...x };
    if (p.keeper) (keepers[team] = keepers[team] || []).push(x);
  });
  else if (locked) (d.teams || []).forEach(t => { keepers[nameOf(t.id)] = (((t.draftStrategy || {}).keeperPlayerIds) || []).map(player); });
  const iso = ms => (ms ? new Date(ms).toISOString() : null);
  const J = v => JSON.stringify(v, null, 1);
  const body = `const DRAFT_SEASON = ${SEASON};
const DRAFT_STATUS = ${J(done ? 'complete' : 'pre_draft')};
const DRAFT_TYPE = ${J(S.type === 'SNAKE' ? 'snake' : 'linear')};
const TOTAL_DRAFT_ROUNDS = ${rounds};
const MAX_KEEPERS = ${S.keeperCount || 10};
const KEEPER_LOCK_DATE = ${J(iso(S.keeperDeadlineDate))};
const DRAFT_DATE = ${J(iso(S.date))};
const DRAFT_ORDER = ${J(order)};
const DRAFT_TEAMS = ${J(hub.map(t => ({ team: t.name, keepers: keepers[t.name] || [] })))};
const DRAFT_RESULTS = ${J(results)};
`;
  if (fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8').endsWith(body)) { console.log(`Draft ${SEASON}: unverändert.`); return; }
  fs.writeFileSync(OUT, `// ============================================================
//  DRAFT ${SEASON} (Foodball) — Reihenfolge, Keeper, Ergebnisse
// ============================================================
//  AUTO-GENERIERT von scripts/sync-espn-draft.js. Sobald DRAFT_STATUS
//  „complete“ ist, wird die Datei nicht mehr angefasst.
// ============================================================

${body}`, 'utf8');
  console.log(`Draft ${SEASON}: ${done ? `${picks.length} Picks übernommen` : `noch nicht gelaufen${locked ? ', Keeper übernommen' : ''}`}.`);
})().catch(e => { console.error('❌ ESPN Draft:', e.message); process.exit(1); });
