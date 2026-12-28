// ============================================================
//  DOPE-Archiv aus Sleeper (22.12.2026)
// ============================================================
//  Baut data/history-archive.js (HISTORY_ARCHIVE) im selben Format wie
//  das Foodball-Archiv aus ESPN (leagues/bwp/scripts/sync-espn-archive.js),
//  damit League History → Ewige Tabelle, Rekorde, H2H, Draft, Lineup-IQ,
//  Trades & Waiver auch für DOPE funktionieren.
//
//  Quelle: öffentliche Sleeper-API, alle Saisons der Liga über die Kette
//  previous_league_id (DOPE: ab 2026). 2024 und 2025 liefen auf ESPN und
//  kommen aus data/espn-seasons.js (import-espn-seasons.js). Eine laufende Saison wird mit "live: true" geschrieben
//  (Endplatz erst nach dem Finale).
//
//  Läuft nur in GitHub Actions (Sandbox erreicht Sleeper nicht):
//  Workflow "DOPE Archiv-Sync". Keine Secrets nötig.
//
//  Unterschiede zu ESPN:
//  - Team-ID = Sleeper roster_id, Manager = Sleeper user_id.
//  - w/l/t der Teams = nur Head-to-Head; das Median-Spiel steht separat in
//    mw/ml (Sleepers Tabelle zählt beides).
//  - Wochenpunkte der Spieler: aus den Matchups (exakt), sonst aus den
//    Sleeper-Stats mit den Liga-Scoring-Settings gerechnet.
//  - Projektionen: Sleeper-Wochenprojektionen, mit Liga-Scoring gerechnet.
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sfetch = require('./lib/sleeper-fetch.js');
const core = require('./lib/sleeper-core.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'data', 'history-archive.js');
const OUT_LU = path.join(ROOT, 'data', 'history-lineups.js'); // komplette Aufstellungen je Woche (Season Wrapped)
const { getJson } = sfetch;
const API = process.env.SLEEPER_API || sfetch.API, API2 = process.env.SLEEPER_API2 || sfetch.API2; // zum Testen: https://sleeper.com/v1 und https://sleeper.com
const POSQ = ['QB', 'RB', 'WR', 'TE', 'K', 'DEF'].map(p => `position[]=${p}`).join('&');
const POS_ID = { QB: 1, RB: 2, WR: 3, TE: 4, K: 5, DEF: 16, 'D/ST': 16 };
// Sleeper-Slot → ESPN-Slot-ID (für settings.slots, das UI rechnet damit)
const SLOT_ID = { QB: 0, RB: 2, WR: 4, TE: 6, FLEX: 23, SUPER_FLEX: 7, WRRB_FLEX: 3, REC_FLEX: 5, K: 17, DEF: 16, BN: 20, IR: 21 };
const ELIG = {
  QB: ['QB'], RB: ['RB'], WR: ['WR'], TE: ['TE'], K: ['K'], DEF: ['DEF'],
  FLEX: ['RB', 'WR', 'TE'], SUPER_FLEX: ['QB', 'RB', 'WR', 'TE'], WRRB_FLEX: ['RB', 'WR'], REC_FLEX: ['WR', 'TE'],
};
const FLEX_LAST = ['WRRB_FLEX', 'REC_FLEX', 'FLEX', 'SUPER_FLEX'];
const r2 = x => Math.round((x || 0) * 100) / 100;

function load(file, names) {
  if (!fs.existsSync(file)) return {};
  const sb = {}; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(file, 'utf8') + '\n' + names.map(n => `this.${n} = typeof ${n} !== 'undefined' ? ${n} : undefined;`).join('\n'), sb);
  return sb;
}

// Sleeper kennt die ESPN-ID vieler jüngerer Spieler nicht, die Aufstellungen aus Foodball schon (für die Fotos im Wrapped)
const nameKey = require('../../../sports/nfl/names.js').key;
const espnByName = {};
Object.values((load(path.join(ROOT, '..', 'bwp', 'data', 'history-lineups.js'), ['HISTORY_LINEUPS']).HISTORY_LINEUPS || { seasons: {} }).seasons)
  .forEach(S => Object.entries(S.p).forEach(([id, p]) => { if (Number(id) > 0) espnByName[nameKey(p[0]) + p[1]] = Number(id); }));

async function loadPlayers() {
  const cache = process.env.SLEEPER_PLAYERS_CACHE_PATH;
  if (cache && fs.existsSync(cache)) { try { return JSON.parse(fs.readFileSync(cache, 'utf8')); } catch (e) { /* neu */ } }
  console.log('Lade players/nfl (~5MB) ...');
  const slim = sfetch.slimPlayers(await getJson(`${API}/players/nfl`));
  if (cache) fs.writeFileSync(cache, JSON.stringify(slim));
  return slim;
}

// Beste Aufstellung: feste Slots zuerst, Flex-Slots zuletzt
function bestLineup(ps, slots, key) {
  const order = slots.slice().sort((a, b) => FLEX_LAST.indexOf(a) - FLEX_LAST.indexOf(b));
  const used = new Set(); let sum = 0;
  order.forEach(s => {
    let best = null;
    ps.forEach(p => { if (!used.has(p.id) && (ELIG[s] || []).includes(p.pos) && (!best || p[key] > best[key])) best = p; });
    if (best) { used.add(best.id); sum += best.act; }
  });
  return sum;
}

async function season(leagueId, players, teamsHub) {
  const [league, users, rosters, wb, lb, drafts] = await Promise.all([
    getJson(`${API}/league/${leagueId}`), getJson(`${API}/league/${leagueId}/users`), getJson(`${API}/league/${leagueId}/rosters`),
    getJson(`${API}/league/${leagueId}/winners_bracket`).catch(() => []), getJson(`${API}/league/${leagueId}/losers_bracket`).catch(() => []),
    getJson(`${API}/league/${leagueId}/drafts`).catch(() => []),
  ]);
  const y = Number(league.season);
  const st = league.settings || {};
  const scoring = league.scoring_settings || {};
  const pws = st.playoff_week_start || 15;
  const reg = pws - 1;
  const lastLeg = Math.min(st.last_scored_leg || 0, 18);
  const live = league.status !== 'complete';
  console.log(`${y}: "${league.name}" (${leagueId}), Status ${league.status}, gewertet bis W${lastLeg}`);

  const managers = {};
  users.forEach(u => { managers[u.user_id] = { first: u.display_name || '', last: '' }; });
  const teamName = {};
  rosters.forEach(r => {
    const u = users.find(x => x.user_id === r.owner_id) || {};
    teamName[r.roster_id] = ((u.metadata || {}).team_name || u.display_name || `Team ${r.roster_id}`).trim();
  });

  // Slots
  const rp = league.roster_positions || [];
  const starterSlots = rp.filter(s => s !== 'BN' && s !== 'IR' && s !== 'TAXI');
  const slots = {}; rp.forEach(s => { const id = SLOT_ID[s]; if (id != null) slots[id] = (slots[id] || 0) + 1; });

  const pinfo = {};
  const P = id => {
    if (pinfo[id]) return pinfo[id];
    const d = core.describePlayer(id, players[id]);
    const pos = d.pos === 'D/ST' ? 'DEF' : d.pos;
    return (pinfo[id] = { name: d.name, pos, posId: POS_ID[pos] || 0, team: d.nfl, espn: (players[id] || {}).espn_id || espnByName[nameKey(d.name) + (POS_ID[pos] || 0)] || 0 });
  };

  const S = {
    name: league.name || '', live,
    settings: { teams: rosters.length, regWeeks: reg, playoffTeams: st.playoff_teams || 0, keepers: 0, slots, tiebreak: 'POINTS_FOR', median: !!st.league_average_match },
    teams: [], games: [], draft: [], players: {}, season: {}, weeks: {}, events: { starts: [], benches: [] }, tx: [],
  };

  // ---- Matchups, Wochen-Aufstellungen ----
  const LU = { w: {}, p: {} };
  const wkPts = {}; // pid -> {w: pts} aus Matchups
  const pickNames = {}; // pick:<jahr>-<runde>-<roster> -> Anzeigename
  const h2h = {}; rosters.forEach(r => { h2h[r.roster_id] = { w: 0, l: 0, t: 0 }; });
  const bracketKind = (w, a, b) => {
    const r = w - pws + 1;
    const hit = (list) => (list || []).find(g => g.r === r && ((g.t1 === a && g.t2 === b) || (g.t1 === b && g.t2 === a)));
    const g = hit(wb);
    if (g) return g.p && g.p >= 5 ? 'WINNERS_CONSOLATION_LADDER' : 'WINNERS_BRACKET';
    return 'LOSERS_CONSOLATION_LADDER';
  };
  for (let w = 1; w <= lastLeg; w++) {
    const [ms, stats, proj] = await Promise.all([
      getJson(`${API}/league/${leagueId}/matchups/${w}`).catch(() => []),
      getJson(`${API2}/stats/nfl/${y}/${w}?season_type=regular&${POSQ}`).catch(() => []),
      getJson(`${API2}/projections/nfl/${y}/${w}?season_type=regular&${POSQ}`).catch(() => []),
    ]);
    const statPts = {}; (stats || []).forEach(r => { statPts[r.player_id] = r2(core.scorePoints(r.stats, scoring)); });
    const prjPts = {}; (proj || []).forEach(r => { prjPts[r.player_id] = r2(core.scorePoints(r.stats, scoring)); });
    S._stat = S._stat || {}; S._stat[w] = statPts;
    const byM = {};
    (ms || []).forEach(m => { if (m.matchup_id != null) (byM[m.matchup_id] = byM[m.matchup_id] || []).push(m); });
    const wk = S.weeks[w] = {}, lw = LU.w[w] = {};
    Object.values(byM).forEach(pair => {
      if (pair.length !== 2) return;
      const [a, b] = pair;
      const kind = w <= reg ? 'NONE' : bracketKind(w, a.roster_id, b.roster_id);
      const pa = r2(a.points), pb = r2(b.points);
      S.games.push([w, a.roster_id, b.roster_id, pa, pb, kind, pa > pb ? 'HOME' : pa < pb ? 'AWAY' : 'TIE']);
      if (kind === 'NONE') {
        if (pa > pb) { h2h[a.roster_id].w++; h2h[b.roster_id].l++; } else if (pa < pb) { h2h[b.roster_id].w++; h2h[a.roster_id].l++; } else { h2h[a.roster_id].t++; h2h[b.roster_id].t++; }
      }
      [[a, pb], [b, pa]].forEach(([m, opp]) => {
        const pp = m.players_points || {};
        Object.entries(pp).forEach(([pid, v]) => { (wkPts[pid] = wkPts[pid] || {})[w] = r2(v); });
        const startIds = (m.starters || []);
        const ps = (m.players || []).map(id => ({ id, pos: P(id).pos, act: pp[id] != null ? pp[id] : (statPts[id] || 0), prj: prjPts[id] || 0 }));
        const starters = startIds.map((id, i) => ({ ...(ps.find(p => p.id === id) || { id, pos: P(id).pos, act: 0, prj: prjPts[id] || 0 }), slot: starterSlots[i] })).filter(p => p.id && p.id !== '0');
        const bench = ps.filter(p => !startIds.includes(p.id));
        lw[m.roster_id] = [starters, bench].map(l => l.flatMap(p => { const q = P(p.id); LU.p[p.id] = [q.name, q.posId, q.team, q.espn]; return [p.id, r2(p.act)]; }));
        const act = r2(m.points);
        const opt = r2(bestLineup(ps, starterSlots, 'act'));
        // Projektions-Bestaufstellung: Auswahl nach Projektion, gezählt die echten Punkte
        const order = starterSlots.slice().sort((x, z) => FLEX_LAST.indexOf(x) - FLEX_LAST.indexOf(z));
        const used = new Set(); let projPick = 0;
        order.forEach(s => { let best = null; ps.forEach(p => { if (!used.has(p.id) && (ELIG[s] || []).includes(p.pos) && (!best || p.prj > best.prj)) best = p; }); if (best) { used.add(best.id); projPick += best.act; } });
        const projStart = starters.reduce((s, p) => s + p.prj, 0);
        wk[m.roster_id] = [act, Math.max(opt, act), r2(projPick), r2(projStart), r2(opp), r2(bench.reduce((s, p) => s + p.act, 0))];
        starters.forEach(p => { if (p.prj > 0 && p.act - p.prj >= 15) S.events.starts.push([w, m.roster_id, p.id, r2(p.act), r2(p.prj)]); });
        bench.forEach(bp => {
          const cand = starters.filter(s => (ELIG[s.slot] || []).includes(bp.pos));
          if (!cand.length) return;
          const worst = cand.reduce((x, c) => c.act < x.act ? c : x);
          if (bp.act - worst.act >= 15) S.events.benches.push([w, m.roster_id, bp.id, r2(bp.act), worst.id, r2(worst.act)]);
        });
      });
    });
    // Transaktionen dieser Woche
    const txs = await getJson(`${API}/league/${leagueId}/transactions/${w}`).catch(() => []);
    (txs || []).filter(x => x.status === 'complete' && x.type !== 'commissioner').forEach(x => {
      const adds = x.adds || {}, drops = x.drops || {};
      let type, items;
      if (x.type === 'trade') {
        type = 'TRADE_ACCEPT';
        items = Object.entries(adds).map(([pid, to]) => [pid, 'TRADE', drops[pid] || 0, to]);
        // Picks als eigene Items (Wert 0), damit Pick-Trades mitzählen
        (x.draft_picks || []).forEach(dp => {
          const id = `pick:${dp.season}-${dp.round}-${dp.roster_id}`;
          const via = dp.roster_id !== dp.previous_owner_id ? ` (via ${teamName[dp.roster_id] || dp.roster_id})` : '';
          pickNames[id] = `${dp.season} ${core.ROUND_LABELS ? (core.ROUND_LABELS[dp.round - 1] || dp.round + '.') : dp.round + '.'}${via}`;
          items.push([id, 'TRADE', dp.previous_owner_id || 0, dp.owner_id]);
        });
      } else {
        type = x.type === 'waiver' ? 'WAIVER' : x.type === 'free_agent' ? 'FREEAGENT' : String(x.type || '').toUpperCase();
        items = Object.entries(adds).map(([pid, to]) => [pid, 'ADD', 0, to]).concat(Object.entries(drops).map(([pid, from]) => [pid, 'DROP', from, 0]));
      }
      if (items.length) S.tx.push([x.status_updated || x.created || 0, type, (x.roster_ids || [])[0] || 0, w, items]);
    });
  }
  S.events.starts = S.events.starts.sort((a, b) => (b[3] - b[4]) - (a[3] - a[4])).slice(0, 40);
  S.events.benches = S.events.benches.sort((a, b) => (b[3] - b[5]) - (a[3] - a[5])).slice(0, 40);

  // ---- Teams, Seeds, Endplätze ----
  const sorted = rosters.slice().sort((a, b) => ((b.settings.wins || 0) - (a.settings.wins || 0)) || ((b.settings.fpts || 0) + (b.settings.fpts_decimal || 0) / 100 - (a.settings.fpts || 0) - (a.settings.fpts_decimal || 0) / 100));
  const seed = {}; sorted.forEach((r, i) => { seed[r.roster_id] = i + 1; });
  const final = {};
  (wb || []).forEach(g => { if (g.p && g.w && g.l) { final[g.w] = g.p; final[g.l] = g.p + 1; } });
  const poTeams = st.playoff_teams || 0;
  const bracketDone = (wb || []).some(g => g.p === 1 && g.w);
  if (bracketDone) sorted.forEach(r => { if (seed[r.roster_id] > poTeams && final[r.roster_id] == null) final[r.roster_id] = seed[r.roster_id]; });
  S.live = live && !bracketDone;
  S.teams = rosters.map(r => {
    const s = r.settings || {};
    const h = h2h[r.roster_id];
    return {
      id: r.roster_id, name: teamName[r.roster_id], abbrev: '', owners: [r.owner_id].concat(r.co_owners || []).filter(Boolean), owner: r.owner_id,
      seed: seed[r.roster_id], final: final[r.roster_id] || null,
      w: h.w, l: h.l, t: h.t, mw: Math.max(0, (s.wins || 0) - h.w), ml: Math.max(0, (s.losses || 0) - h.l),
      pf: r2((s.fpts || 0) + (s.fpts_decimal || 0) / 100), pa: r2((s.fpts_against || 0) + (s.fpts_against_decimal || 0) / 100),
    };
  });

  // ---- Draft (Hauptdraft der Saison) ----
  // Größter abgeschlossener Draft (DOPE 2026: Startup über 20 Runden statt Rookie Draft)
  const size = d => ((d.settings || {}).rounds || 0) * ((d.settings || {}).teams || 0);
  drafts.forEach(d => console.log(`  Draft ${d.draft_id}: ${d.type} ${d.status} ${(d.settings || {}).rounds}x${(d.settings || {}).teams} season ${d.season}`));
  const cands = drafts.filter(d => d.status === 'complete').sort((a, b) => size(b) - size(a));
  for (const d of cands) {
    const picks = await getJson(`${API}/draft/${d.draft_id}/picks`).catch(() => []);
    console.log(`  Draft ${d.draft_id}: ${(picks || []).length} Picks`);
    if (!(picks || []).length) continue;
    S.draft = picks.map(p => [p.pick_no, p.round, p.roster_id, p.player_id, p.is_keeper ? 1 : 0]);
    S.draftType = d.type || '';
    break;
  }

  // ---- Saisonpunkte: gedraftete + per Trade/Waiver bewegte Spieler ----
  const ids = new Set(S.draft.map(p => p[3]));
  S.tx.forEach(x => x[4].forEach(i => { if (!String(i[0]).startsWith('pick:')) ids.add(i[0]); }));
  ids.forEach(pid => {
    const wkly = {};
    for (let w = 1; w <= lastLeg; w++) {
      const v = (wkPts[pid] || {})[w] != null ? wkPts[pid][w] : (S._stat[w] || {})[pid];
      if (v != null) wkly[w] = r2(v);
    }
    const tot = Object.values(wkly).reduce((a, b) => a + b, 0);
    S.season[pid] = [Object.keys(wkly).length ? r2(tot) : null, wkly];
  });
  delete S._stat;

  // ---- Spielernamen nur für vorkommende Spieler ----
  const need = new Set(ids);
  S.events.starts.forEach(e => need.add(e[2])); S.events.benches.forEach(e => { need.add(e[2]); need.add(e[4]); });
  need.forEach(id => { const p = P(id); S.players[id] = [p.name, p.posId, p.team]; });
  Object.entries(pickNames).forEach(([id, n]) => { S.players[id] = [n, 0, '']; });

  console.log(`${y}: Spiele ${S.games.length}, Wochen ${Object.keys(S.weeks).length}, Draft ${S.draft.length}, Tx ${S.tx.length}, live ${S.live}`);
  return { y, S, LU, managers, rosters, prev: league.previous_league_id && league.previous_league_id !== '0' ? league.previous_league_id : null };
}

async function run() {
  const cfg = load(path.join(ROOT, 'js', 'league-config.js'), ['SLEEPER_LEAGUE_ID']);
  const hub = load(path.join(ROOT, 'data', 'teams.js'), ['LEAGUE_TEAMS']).LEAGUE_TEAMS || [];
  let id = process.env.SLEEPER_LEAGUE_ID || cfg.SLEEPER_LEAGUE_ID;
  const players = await loadPlayers();
  const out = { syncedAt: new Date().toISOString(), league: id, source: 'Sleeper', managers: {}, seasons: {}, missing: [], current: {} };
  // Frühere Sleeper-Ligen, die nicht über previous_league_id verknüpft sind.
  // DOPE 2025 auf Sleeper (1217065444419043328, „Game of Phones“) ist NICHT
  // drin: dort wurde kaum aufgestellt (Ø 12–23 Pkt/Woche), gespielt wurde
  // 2025 woanders. Bei Bedarf über EXTRA_LEAGUES (Workflow-Eingabe) zuschalten.
  const EXTRA = [].concat(String(process.env.EXTRA_LEAGUES || '').split(',').filter(Boolean));
  const lu = { seasons: {}, live: {} };
  const queue = [id, ...EXTRA]; const seen = new Set();
  let first = true;
  while (queue.length) {
    id = queue.shift();
    if (!id || seen.has(id)) continue; seen.add(id);
    const r = await season(id, players, hub);
    if (out.seasons[r.y]) { console.log(`${r.y} doppelt, übersprungen`); continue; }
    out.seasons[r.y] = r.S; lu.seasons[r.y] = r.LU;
    if (r.prev) queue.unshift(r.prev);
    Object.assign(out.managers, r.managers, out.managers);
    if (first) {
      // Aktuelle Zuordnung Manager → Hub-Team (über Sleeper user_id)
      r.rosters.forEach(ro => {
        const t = hub.find(h => h.userId === ro.owner_id) || hub.find(h => h.rosterId === ro.roster_id);
        [ro.owner_id].concat(ro.co_owners || []).filter(Boolean).forEach(o => { out.current[o] = t ? t.id : null; });
      });
      first = false;
    }
  }
  // Saisons vor Sleeper (ESPN 2024/2025, scripts/import-espn-seasons.js)
  const E = load(path.join(ROOT, 'data', 'espn-seasons.js'), ['ESPN_SEASONS']).ESPN_SEASONS;
  if (E) Object.keys(E.seasons).forEach(y => { if (!out.seasons[y]) { out.seasons[y] = E.seasons[y]; lu.seasons[y] = E.lineups[y]; } });
  if (E) out.source = 'ESPN/Sleeper';
  const ys = Object.keys(out.seasons).sort();
  const header = `// ============================================================\n//  HISTORY_ARCHIVE — automatisch aus Sleeper (scripts/sync-sleeper-archive.js)\n//  DOPE-Saisons ${ys[0]}–${ys[ys.length - 1]}. Nicht von Hand editieren.\n//  games: [Woche, Team A, Team B, Pkt A, Pkt B, Playoff-Tier, Sieger]\n//  draft: [Pick, Runde, Team, Spieler, Keeper]\n//  weeks[w][team]: [Punkte, Optimal, Optimal-nach-Projektion (echte Pkt), Projektion eigene Aufstellung, Gegner, Bank]\n//  teams: w/l/t = nur Head-to-Head, mw/ml = Median-Spiel\n// ============================================================\n`;
  fs.writeFileSync(OUT, header + 'const HISTORY_ARCHIVE = ' + JSON.stringify(out) + ';\n');
  lu.syncedAt = out.syncedAt;
  fs.writeFileSync(OUT_LU, `// ============================================================\n//  HISTORY_LINEUPS — automatisch aus Sleeper (scripts/sync-sleeper-archive.js), für das Season Wrapped\n//  seasons[Jahr].w[Woche][Team] = [Starter, Bank], je [Spieler, Punkte, Spieler, Punkte, …] · p[Spieler] = [Name, Position, NFL-Team, ESPN-ID]\n//  Nicht von Hand editieren.\n// ============================================================\nconst HISTORY_LINEUPS = ${JSON.stringify(lu)};\n`);
  console.log('geschrieben', OUT, Math.round(fs.statSync(OUT).size / 1024) + ' KB');
}
run().catch(e => { console.error(e); process.exit(1); });
