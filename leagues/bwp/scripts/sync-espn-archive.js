// ============================================================
//  Foodball-Archiv: alle abgeschlossenen ESPN-Saisons (12.12.2026)
// ============================================================
//  Holt je Saison Teams/Manager, Spielplan + Ergebnisse, Draft (inkl.
//  Keeper), Wochen-Aufstellungen (mit Projektionen), Transaktionen und
//  Saisonpunkte der gedrafteten Spieler. Daraus wird kompakt
//  data/history-archive.js (HISTORY_ARCHIVE) gebaut: Rohdaten für
//  Ewige Tabelle, H2H, Draft-Historie und Lineup-IQ.
//  Läuft nur in GitHub Actions (Sandbox erreicht ESPN nicht):
//  Workflow "BWP Archiv-Sync". Secrets ESPN_S2 + SWID (private Liga).
//  Saisons < 2019 liefert ESPN nur über /leagueHistory – wird versucht.
//  Keine externen Dependencies.
//
//  Seit 22.12.2026 selbstständig: Ohne FIRST_SEASON/LAST_SEASON schaut das Skript
//  nur, ob eine abgeschlossene Saison fehlt (ESPN hat dann für jedes Team einen
//  Endplatz), und ergänzt sie. Vorhandene Saisons bleiben, wie sie sind.
//  Saison 2026: W1/W2 kennt ESPN seit dem Draft-Reset nicht, sie kommen aus
//  data/frozen-weeks-2026.js, Setzplätze und Bilanz aus der Tabelle des Hubs.
//
//  Seit 28.12.2026 zusätzlich data/history-lineups.js (HISTORY_LINEUPS) für das
//  Season Wrapped: komplette Aufstellungen je Woche und Team. Die laufende Saison
//  steht dort als "live" im Format des Archivs und wird bei jedem Lauf erneuert.
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const LEAGUE = Number(process.env.ESPN_ARCHIVE_LEAGUE || 91260355); // andere Liga nur über leagues/dope/scripts/import-espn-seasons.js
const DATA = path.join(__dirname, '..', 'data');
const evalFile = (file, name) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')};return ${name};`)() : null);
const CUR = evalFile(path.join(__dirname, '..', 'js', 'espn-sync.js'), 'ESPN_SEASON');
const HUB_ID = evalFile(path.join(__dirname, '..', 'js', 'espn-sync.js'), 'ESPN_TO_TEAM_ID_OVERRIDE'); // ESPN-Team-ID → Hub-Team
const RANGE = process.env.FIRST_SEASON || process.env.LAST_SEASON ? [Number(process.env.FIRST_SEASON || 2018), Number(process.env.LAST_SEASON || CUR)] : null;
const OUT = path.join(__dirname, '..', 'data', 'history-archive.js');
const OUT_LU = path.join(__dirname, '..', 'data', 'history-lineups.js');
const COOKIE = process.env.ESPN_S2 ? `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` : '';
const BASE = 'https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl';

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, headers = {}) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: Object.assign({ 'User-Agent': 'mfhfb-hq-bot', Cookie: COOKIE, Accept: 'application/json' }, headers) });
    if (r.status === 404 || r.status === 400) { await sleep(250); return null; }
    if (r.ok) { await sleep(250); return r.json(); }
    console.warn('HTTP', r.status, url); await sleep(1500 * (i + 1));
  }
  return null;
}
// Normale Saison-URL, sonst leagueHistory (ältere Saisons) → einheitlich ein Objekt
async function season(y, query, headers) {
  const a = await get(`${BASE}/seasons/${y}/segments/0/leagues/${LEAGUE}?${query}`, headers);
  if (a) return a;
  const b = await get(`${BASE}/leagueHistory/${LEAGUE}?seasonId=${y}&${query}`, headers);
  return Array.isArray(b) ? b[0] || null : b;
}

const r2 = x => Math.round(x * 100) / 100;
const FLEX_ORDER = [23, 7, 3, 5]; // FLEX, OP, RB/WR, WR/TE zuletzt füllen
const ACT = (pl, y, w) => { const s = (pl.stats || []).find(s => s.statSourceId === 0 && s.statSplitTypeId === 1 && s.scoringPeriodId === w && s.seasonId === y); return s ? s.appliedTotal || 0 : null; };
const PRJ = (pl, y, w) => { const s = (pl.stats || []).find(s => s.statSourceId === 1 && s.statSplitTypeId === 1 && s.scoringPeriodId === w && s.seasonId === y); return s ? s.appliedTotal || 0 : null; };

// Beste Aufstellung: feste Slots zuerst, Flex-Slots danach (bei verschachtelten Flex-Slots optimal)
function bestLineup(players, slotCounts, key) {
  const slots = [];
  Object.entries(slotCounts).forEach(([id, n]) => { id = +id; if (id === 20 || id === 21 || !n) return; for (let i = 0; i < n; i++) slots.push(id); });
  slots.sort((a, b) => (FLEX_ORDER.indexOf(a) - FLEX_ORDER.indexOf(b)) || a - b);
  const used = new Set(), pick = [];
  slots.forEach(s => {
    let best = null;
    players.forEach(p => { if (!used.has(p.id) && p.elig.includes(s) && (!best || p[key] > best[key])) best = p; });
    if (best) { used.add(best.id); pick.push({ slot: s, p: best }); }
  });
  return pick;
}

// Saison 2026: Wochen vor dem Draft-Reset ergänzen, Bilanz und Setzplätze aus der Hub-Tabelle
function applyFrozen(S, y, LU) {
  const F = evalFile(path.join(DATA, `frozen-weeks-${y}.js`), `FROZEN_WEEKS_${y}`);
  if (!F) return;
  const espnId = Object.fromEntries(Object.entries(HUB_ID).map(([e, h]) => [h, Number(e)]));
  const pts = (w, id) => (F.scores[w].find(x => x.teamId === id) || {}).points || 0;
  const extra = F.weeks.flatMap(w => F.schedule[w].map(m => { const a = pts(w, m.home), b = pts(w, m.away); return [Number(w), espnId[m.home], espnId[m.away], a, b, 'NONE', a > b ? 'HOME' : a < b ? 'AWAY' : 'TIE']; }));
  S.games = extra.concat(S.games.filter(g => !F.weeks.map(Number).includes(g[0])));
  // Rekonstruierte Aufstellungen und Kaderbewegungen dieser Wochen
  const FL = evalFile(path.join(DATA, `frozen-lineups-${y}.js`), `FROZEN_LINEUPS_${y}`);
  if (FL) {
    F.weeks.forEach(w => {
      LU.w[w] = Object.fromEntries(Object.entries(FL.weeks[w]).map(([h, v]) => [espnId[h], v]));
      (FL.moves[w] || []).forEach(([h, type, pid]) => S.tx.push([0, 'FREEAGENT', espnId[h], Number(w), [type === 'ADD' ? [pid, 'ADD', 0, espnId[h]] : [pid, 'DROP', espnId[h], 0]]]));
    });
    if ((FL.draft || []).length) S.draft = FL.draft.map(([pk, rd, h, pid, kp]) => [pk, rd, espnId[h], pid, kp]);
    Object.entries(FL.players).forEach(([id, p]) => { LU.p[id] = LU.p[id] || p; S.players[id] = S.players[id] || p; });
  }
  // Tabelle mit derselben Funktion wie die Seite (core/pages.js), Tiebreak direkter Vergleich
  const M = {}, any = new Proxy(() => any, { get: () => any }); // Browser-Objekte, die das Skript beim Laden anfasst
  new Function('window', 'MFHFB', 'document', fs.readFileSync(path.join(DATA, '..', '..', '..', 'core', 'pages.js'), 'utf8'))(new Proxy({ MFHFB: M }, { get: (t, k) => (k in t ? t[k] : any) }), M, any);
  M.ui.standings(evalFile(path.join(DATA, 'weekly-scores.js'), 'WEEKLY_SCORES'), y, S.settings.regWeeks, 'h2h').forEach((r, i) => {
    const t = S.teams.find(t => t.id === espnId[r.teamId]);
    if (t) Object.assign(t, { seed: i + 1, w: r.wins, l: r.losses, t: r.ties, pf: r2(r.pf), pa: r2(r.pa) });
  });
}

// Eine Saison komplett abrufen → { S: Archivformat, LU: Aufstellungen }
async function buildSeason(y, out) {
  const playerNames = {};
  const d = await season(y, 'view=mSettings&view=mTeam&view=mRoster&view=mMatchupScore&view=mDraftDetail&view=mStandings&view=mNav');
  if (!d || !d.teams) { console.log(y, 'nicht verfügbar'); return null; }
  console.log(y, 'Teams', d.teams.length);
  (d.members || []).forEach(m => { out.managers[m.id] = { first: (m.firstName || '').trim(), last: (m.lastName || '').trim().slice(0, 1) }; });
  const st = d.settings || {};
  const sch = st.scheduleSettings || {};
  const slotCounts = (st.rosterSettings || {}).lineupSlotCounts || {};
  // Liga-Scoring: falls ESPN keine appliedTotal liefert, selbst rechnen
  const scoring = {};
  (((st.scoringSettings || {}).scoringItems) || []).forEach(i => { scoring[i.statId] = i.points; });
  const pts = s => s.appliedTotal != null ? s.appliedTotal : Object.entries(s.stats || {}).reduce((a, [id, v]) => a + (scoring[id] || 0) * v, 0);
  const S = {
    name: st.name || '',
    settings: {
      teams: d.teams.length, regWeeks: sch.matchupPeriodCount, playoffTeams: sch.playoffTeamCount,
      keepers: ((st.draftSettings || {}).keeperCount) || 0, slots: slotCounts,
      tiebreak: sch.playoffSeedingRule || '',
    },
    teams: d.teams.map(t => ({
      id: t.id, name: ((t.name || ((t.location || '') + ' ' + (t.nickname || ''))) || '').replace(/\s+/g, ' ').trim(), abbrev: t.abbrev,
      owners: t.owners || [], owner: t.primaryOwner || (t.owners || [])[0] || null,
      seed: t.playoffSeed, final: t.rankCalculatedFinal || t.rankFinal || null,
      w: ((t.record || {}).overall || {}).wins, l: ((t.record || {}).overall || {}).losses, t: ((t.record || {}).overall || {}).ties,
      pf: r2(((t.record || {}).overall || {}).pointsFor || 0), pa: r2(((t.record || {}).overall || {}).pointsAgainst || 0),
    })),
    games: (d.schedule || []).filter(m => m.home && m.away).map(m => [m.matchupPeriodId, m.home.teamId, m.away.teamId, r2(m.home.totalPoints || 0), r2(m.away.totalPoints || 0), m.playoffTierType || 'NONE', m.winner || '']),
    draft: (((d.draftDetail || {}).picks) || []).map(p => [p.overallPickNumber, p.roundId, p.teamId, p.playerId, p.keeper ? 1 : 0]),
    players: {}, season: {}, weeks: {}, events: { starts: [], benches: [] }, tx: [],
  };
  const LU = { w: {}, p: {} };
  const done = d.teams.every(t => t.rankCalculatedFinal > 0);
  if (!done) { // laufende Saison: nur entschiedene Spiele, Endplätze erst nach dem Finale
    S.live = true;
    S.games = S.games.filter(g => g[6] && g[6] !== 'UNDECIDED');
    S.teams.forEach(t => { t.final = null; });
  }
  // Wochen-Aufstellungen
  const lastWeek = Math.max(0, ...S.games.filter(g => g[3] || g[4]).map(g => g[0]));
  for (let w = 1; w <= lastWeek; w++) {
    const b = await season(y, `view=mBoxscore&view=mMatchupScore&scoringPeriodId=${w}`);
    if (!b) continue;
    const wk = S.weeks[w] = {}, lw = LU.w[w] = {};
    (b.schedule || []).filter(m => m.matchupPeriodId === w).forEach(m => {
      [m.home, m.away].forEach((side, i) => {
        if (!side || !side.rosterForCurrentScoringPeriod) return;
        const opp = i ? m.home : m.away;
        const ps = side.rosterForCurrentScoringPeriod.entries.map(e => {
          const pl = (e.playerPoolEntry || {}).player || {};
          playerNames[e.playerId] = [pl.fullName || String(e.playerId), pl.defaultPositionId || 0, pl.proTeamId || 0];
          return { id: e.playerId, slot: e.lineupSlotId, elig: pl.eligibleSlots || [], act: ACT(pl, y, w) ?? (e.playerPoolEntry || {}).appliedStatTotal ?? 0, prj: PRJ(pl, y, w) ?? 0 };
        });
        const starters = ps.filter(p => p.slot !== 20 && p.slot !== 21);
        const actual = r2(starters.reduce((s, p) => s + p.act, 0));
        const opt = bestLineup(ps, slotCounts, 'act');
        const optimal = r2(opt.reduce((s, x) => s + x.p.act, 0));
        const byProj = bestLineup(ps, slotCounts, 'prj');
        const projPick = r2(byProj.reduce((s, x) => s + x.p.act, 0));
        const projStart = r2(starters.reduce((s, p) => s + p.prj, 0));
        // [Punkte, Optimal, Punkte der Projektions-Bestaufstellung, Projektion der eigenen Aufstellung, Gegner, Bankpunkte]
        wk[side.teamId] = [actual, optimal, projPick, projStart, r2((opp && opp.totalPoints) || 0), r2(ps.filter(p => p.slot === 20).reduce((s, p) => s + p.act, 0))];
        lw[side.teamId] = [starters, ps.filter(p => p.slot === 20)].map(l => l.flatMap(p => { LU.p[p.id] = playerNames[p.id]; return [p.id, r2(p.act)]; }));
        // Lucky Start: Starter weit über Projektion
        starters.forEach(p => { if (p.prj > 0 && p.act - p.prj >= 15) S.events.starts.push([w, side.teamId, p.id, r2(p.act), r2(p.prj)]); });
        // Bitterste Bank: Bankspieler, der den schwächsten passenden Starter ersetzt hätte
        ps.filter(p => p.slot === 20).forEach(bp => {
          const cand = starters.filter(s => bp.elig.includes(s.slot));
          if (!cand.length) return;
          const worst = cand.reduce((a, c) => c.act < a.act ? c : a);
          if (bp.act - worst.act >= 15) S.events.benches.push([w, side.teamId, bp.id, r2(bp.act), worst.id, r2(worst.act)]);
        });
      });
    });
    // Transaktionen dieser Woche
    const t = await season(y, `view=mTransactions2&scoringPeriodId=${w}`);
    ((t && t.transactions) || []).filter(x => x.status === 'EXECUTED' && x.type !== 'ROSTER' && x.type !== 'FUTURE_ROSTER' && x.type !== 'DRAFT').forEach(x => {
      const items = (x.items || []).filter(i => i.type !== 'LINEUP').map(i => [i.playerId, i.type, i.fromTeamId || 0, i.toTeamId || 0]);
      if (items.length) S.tx.push([x.processDate || x.proposedDate || 0, x.type, x.teamId || 0, w, items]);
    });
  }
  S.events.starts = S.events.starts.sort((a, b) => (b[3] - b[4]) - (a[3] - a[4])).slice(0, 40);
  S.events.benches = S.events.benches.sort((a, b) => (b[3] - b[5]) - (a[3] - a[5])).slice(0, 40);
  // Saisonpunkte aller gedrafteten Spieler (Draft-Bewertung, Shadow Best Ball)
  // Gedraftete + per Trade/Waiver bewegte Spieler (Trade- und Waiver-Bilanz)
  const ids = [...new Set(S.draft.map(p => p[3]).concat(S.tx.flatMap(x => x[4].map(i => i[0]))))];
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    // Mehrere Varianten (ESPN antwortet je nach Saison/Filter mit 400)
    const filters = [
      { players: { filterIds: { value: chunk }, limit: chunk.length, filterStatsForTopScoringPeriodIds: { value: 18, additionalValue: ['00' + y, '10' + y] } } },
      { players: { filterIds: { value: chunk }, limit: chunk.length } },
    ];
    let k = null;
    for (const f of filters) {
      for (const u of [`${BASE}/seasons/${y}/segments/0/leagues/${LEAGUE}?view=kona_player_info`, `${BASE}/seasons/${y}/players?view=kona_player_info&scoringPeriodId=0`]) {
        k = await get(u, { 'X-Fantasy-Filter': JSON.stringify(f) });
        if (k && ((k.players && k.players.length) || (Array.isArray(k) && k.length))) break;
        k = null;
      }
      if (k) break;
    }
    if (Array.isArray(k)) k = { players: k.map(p => ({ player: p })) };
    const want = new Set(chunk);
    ((k && k.players) || []).forEach(e => {
      const pl = e.player || {};
      if (!want.has(pl.id)) return; // ESPN ignoriert filterIds teils und liefert alle Spieler
      playerNames[pl.id] = playerNames[pl.id] || [pl.fullName, pl.defaultPositionId, pl.proTeamId];
      const tot = (pl.stats || []).find(s => s.statSourceId === 0 && s.statSplitTypeId === 0 && s.seasonId === y);
      const wkly = {};
      (pl.stats || []).filter(s => s.statSourceId === 0 && s.statSplitTypeId === 1 && s.seasonId === y).forEach(s => { wkly[s.scoringPeriodId] = r2(pts(s)); });
      S.season[pl.id] = [tot ? r2(pts(tot)) : null, wkly];
    });
  }
  // Spielernamen nur für Spieler, die im Archiv vorkommen
  const need = new Set(ids);
  S.events.starts.forEach(e => need.add(e[2])); S.events.benches.forEach(e => { need.add(e[2]); need.add(e[4]); });
  S.tx.forEach(x => x[4].forEach(i => need.add(i[0])));
  need.forEach(id => { if (playerNames[id]) S.players[id] = playerNames[id]; });
  applyFrozen(S, y, LU);
  console.log(y, 'Wochen', Object.keys(S.weeks).length, 'Draft', S.draft.length, 'Saisonwerte', Object.keys(S.season).length, 'Tx', S.tx.length);
  return { S, LU };
}

async function run() {
  const old = evalFile(OUT, 'HISTORY_ARCHIVE') || { managers: {}, seasons: {}, missing: [] };
  let years = RANGE ? Array.from({ length: RANGE[1] - RANGE[0] + 1 }, (_, i) => RANGE[0] + i) : [CUR - 1, CUR].filter(y => !old.seasons[y]);
  if (!RANGE) {
    const ready = [];
    for (const y of years) { const d = await season(y, 'view=mTeam&view=mStatus'); const T = (d && d.teams) || []; if (T.length && T.every(t => t.rankCalculatedFinal > 0)) ready.push(y); else console.log(`Saison ${y}: noch nicht abgeschlossen.`); }
    years = ready;
  }
  const out = { syncedAt: new Date().toISOString(), league: LEAGUE, managers: { ...old.managers }, seasons: { ...old.seasons }, missing: (old.missing || []).filter(y => !years.includes(y)) };
  // Aufstellungen: fertige Saisons bleiben, fehlende und die laufende Saison werden geholt
  const lu = evalFile(OUT_LU, 'HISTORY_LINEUPS') || { seasons: {} };
  lu.live = {};
  let changed = false;
  for (const y of years) {
    const r = await buildSeason(y, out);
    if (!r) { out.missing.push(y); continue; }
    if (r.S.live) { lu.live[y] = r.S; lu.seasons[y] = r.LU; continue; }
    out.seasons[y] = r.S; lu.seasons[y] = r.LU; changed = true;
  }
  for (const y of [...Object.keys(out.seasons).map(Number), CUR]) {
    if (lu.live[y] || (lu.seasons[y] && out.seasons[y] && !(lu.seasons[y].live))) continue;
    const r = await buildSeason(y, out);
    if (!r) continue;
    lu.seasons[y] = r.LU;
    if (r.S.live) lu.live[y] = r.S;
  }
  Object.keys(lu.seasons).forEach(y => { if (lu.live[y]) lu.seasons[y].live = true; else delete lu.seasons[y].live; });
  lu.syncedAt = new Date().toISOString();
  fs.writeFileSync(OUT_LU, `// ============================================================\n//  HISTORY_LINEUPS — automatisch aus ESPN (scripts/sync-espn-archive.js), für das Season Wrapped\n//  seasons[Jahr].w[Woche][Team] = [Starter, Bank], je [Spieler, Punkte, Spieler, Punkte, …] · p[Spieler] = [Name, Position, NFL-Team]\n//  live[Jahr] = laufende Saison im Format von HISTORY_ARCHIVE. Nicht von Hand editieren.\n// ============================================================\nconst HISTORY_LINEUPS = ${JSON.stringify(lu)};\n`);
  console.log('geschrieben', OUT_LU, Math.round(fs.statSync(OUT_LU).size / 1024) + ' KB', 'Saisons', Object.keys(lu.seasons).join(), 'live', Object.keys(lu.live).join());
  if (!changed) { console.log('Archiv unverändert.'); return; }
  // Aktuelle Zuordnung Manager → Hub-Team (aus der laufenden Saison)
  const cur = await season(CUR, 'view=mTeam');
  const teamsSrc = fs.readFileSync(path.join(__dirname, '..', 'data', 'teams.js'), 'utf8');
  const sb = {}; vm.createContext(sb); vm.runInContext(teamsSrc + '\nthis.T = LEAGUE_TEAMS;', sb);
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  out.current = {};
  ((cur && cur.teams) || []).forEach(t => {
    const hub = sb.T.find(h => h.id === HUB_ID[t.id]) || sb.T.find(h => norm(h.name) === norm(t.name || ((t.location || '') + (t.nickname || ''))));
    (t.owners || []).forEach(o => { out.current[o] = hub ? hub.id : null; });
  });
  ((cur && cur.members) || []).forEach(m => { out.managers[m.id] = { first: (m.firstName || '').trim(), last: (m.lastName || '').trim().slice(0, 1) }; });

  const header = `// ============================================================\n//  HISTORY_ARCHIVE — automatisch aus ESPN (scripts/sync-espn-archive.js)\n//  Abgeschlossene Foodball-Saisons ${Object.keys(out.seasons)[0]}–${Object.keys(out.seasons).pop()}. Nicht von Hand editieren.\n//  games: [Woche, Heim-Team, Gast-Team, Heim-Pkt, Gast-Pkt, Playoff-Tier, Sieger]\n//  draft: [Pick, Runde, Team, Spieler, Keeper]\n//  weeks[w][team]: [Punkte, Optimal, Optimal-nach-Projektion (echte Pkt), Projektion eigene Aufstellung, Gegner, Bank]\n// ============================================================\n`;
  fs.writeFileSync(OUT, header + 'const HISTORY_ARCHIVE = ' + JSON.stringify(out) + ';\n');
  console.log('geschrieben', OUT, Math.round(fs.statSync(OUT).size / 1024) + ' KB', 'fehlend', out.missing);
}
if (require.main === module) run().catch(e => { console.error(e); process.exit(1); });
module.exports = { buildSeason };
