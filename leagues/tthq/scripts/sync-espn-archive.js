#!/usr/bin/env node
// ============================================================
//  Saison-Archiv Taco Tuesday (28.12.2026): League History + Season Wrapped
// ============================================================
//  Holt je Saison Teams, Spielplan, Draft, Transaktionen und für jeden Spieltag die Aufstellungen.
//  Schreibt data/history-archive.js (HISTORY_ARCHIVE, leicht) und data/history-lineups.js
//  (HISTORY_LINEUPS, Stats je Spieler und Woche). Workflow „TTHQ Archiv-Sync“ (mittwochs), lokal
//  nicht möglich, wenn ESPN gesperrt ist.
//
//  - Fertige Saisons bleiben, wie sie sind. Fehlende und die aktuelle werden geholt (auch nach dem Finale,
//    wegen der Trades im Sommer).
//    FIRST_SEASON/LAST_SEASON lädt diese Jahre neu.
//  - Gezählt wird, was in der aktiven Aufstellung stand (rosterForMatchupPeriod). Die Kategorien
//    rechnet das Skript daraus selbst und vergleicht sie mit ESPN. Weicht zu viel ab: Abbruch.
//  - Saison 2022 (2021/22): ESPN hat die Kategorien nie gewertet (überall 0-0-9). Bilanz, Sieger und
//    Setzplätze sind dort aus den Spielerstats nachgerechnet, Endplätze stehen in rankFinal.
//  - Taxi Squads (ESPN-Teams ohne Zuordnung in js/espn-sync.js) zählen nicht. Spiele gegen sie
//    (nur 2022 möglich) stehen im Archiv mit Gegner 0.
//  Keine Abhängigkeiten.
// ============================================================
'use strict';
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', 'data');
const evalFile = (f, n) => (fs.existsSync(f) ? new Function(`${fs.readFileSync(f, 'utf8')};return ${n};`)() : null);
const CFG = evalFile(path.join(__dirname, '..', 'js', 'espn-sync.js'), '{ ESPN_LEAGUE_ID, ESPN_SEASON, ESPN_TO_TT_TEAM, ESPN_NBA_MAP }'.replace(/^/, '(') + ')');
const LEAGUE = CFG.ESPN_LEAGUE_ID, CUR = CFG.ESPN_SEASON, HUB = CFG.ESPN_TO_TT_TEAM, FIRST = 2022;
const OUT = path.join(DATA, 'history-archive.js'), OUT_LU = path.join(DATA, 'history-lineups.js');
const COOKIE = process.env.ESPN_S2 ? `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` : '';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function get(y, query, filter) {
  const url = `https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/${y}/segments/0/leagues/${LEAGUE}?${query}`;
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'mfhfb-hq-bot', Accept: 'application/json', ...(COOKIE ? { Cookie: COOKIE } : {}), ...(filter ? { 'X-Fantasy-Filter': JSON.stringify(filter) } : {}) } });
      if (r.ok) return await r.json();
      if (r.status === 404) return null;
      console.warn(`HTTP ${r.status} ${y} ${query}`);
    } catch (e) { console.warn(`${e.message} ${y} ${query}`); }
    await sleep(1500 * (i + 1));
  }
  throw new Error(`ESPN antwortet nicht: ${y} ${query}`);
}
// ESPN-Konto nur als Prüfsumme: erkennt denselben Besitzer wieder, ohne das Konto zu speichern
const ownerKey = k => (k ? require('crypto').createHash('sha256').update(LEAGUE + k).digest('hex').slice(0, 12) : '');
async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

// Reihenfolge der Stats je Spieler und Woche: [Spieler, Spiele, PTS, REB, AST, STL, BLK, TO, 3PM, FGM, FGA, FTM, FTA]
const IDS = [42, 0, 6, 3, 2, 1, 11, 17, 13, 14, 15, 16];
const line = st => IDS.map(i => Math.round(Number(st[i]) || 0));
// Neun Kategorien aus den Summen, größer = besser (TO negativ)
const cats = t => [t[1], t[2], t[3], t[4], t[5], t[7], t[9] ? t[8] / t[9] : 0, t[11] ? t[10] / t[11] : 0, -t[6]];
const duel = (a, b) => { const x = cats(a), y = cats(b), r = [0, 0, 0]; x.forEach((v, i) => { r[Math.abs(v - y[i]) < 1e-9 ? 2 : v > y[i] ? 0 : 1]++; }); return r; };
// Grober Wert eines einzelnen Spiels, nur um das beste Spiel einer Woche zu finden
const gameVal = l => l[1] / 6 + l[2] / 2.6 + l[3] / 2 + l[4] / 0.95 + l[5] / 0.85 + l[7] / 1.35 - l[6] / 1.4 + (l[8] - 0.47 * l[9]) / 1.3 + (l[10] - 0.78 * l[11]) / 0.9;

async function buildSeason(y, owners) {
  const d = await get(y, 'view=mSettings&view=mTeam&view=mMatchupScore&view=mDraftDetail&view=mStatus');
  if (!d || !d.teams) { console.log(y, 'nicht verfügbar'); return null; }
  const st = d.settings, sch = st.scheduleSettings, real = id => HUB[id] != null;
  const T = d.teams.filter(t => real(t.id)), unscored = y < CUR && !d.schedule.some(m => { const c = (m.home || {}).cumulativeScore || {}; return c.wins || c.losses; });
  const live = !unscored && !T.every(t => t.rankCalculatedFinal > 0), cur = d.status.currentMatchupPeriod;
  const LU = { w: {}, d: {} }, players = {}, dayWeek = {}, sums = {}, official = {}, bySc = {}, squad = {};
  const want = w => (live ? w < cur : true);

  // Jeder Spieltag: Woche, Aufstellung, Tagesstats. Am letzten Tag einer Woche stehen dort auch die Wochensummen.
  const last = live ? d.status.latestScoringPeriod : Math.min(d.status.finalScoringPeriod || 175, 175);
  const days = Array.from({ length: last }, (_, i) => i + 1);
  await pool(days, 10, async sc => {
    const b = await get(y, `view=mBoxscore&view=mMatchupScore&scoringPeriodId=${sc}`);
    const ms = b.schedule.filter(m => (m.home || {}).rosterForCurrentScoringPeriod || (m.away || {}).rosterForCurrentScoringPeriod);
    if (!ms.length) return;
    const w = ms[0].matchupPeriodId; dayWeek[sc] = w; squad[sc] = {};
    ms.flatMap(m => [m.home, m.away]).filter(Boolean).forEach(s => ((s.rosterForCurrentScoringPeriod || {}).entries || []).forEach(e => { squad[sc][e.playerId] = s.teamId; }));
    bySc[sc] = ms.flatMap(m => [m.home, m.away]).filter(s => s && real(s.teamId)).map(s => {
      const conv = (e, day) => {
        const pl = (e.playerPoolEntry || {}).player || {};
        if (pl.fullName) players[e.playerId] = [pl.fullName, pl.defaultPositionId || 0, CFG.ESPN_NBA_MAP[pl.proTeamId] || ''];
        const x = (pl.stats || []).find(q => q.statSourceId === 0 && (day ? q.scoringPeriodId === sc && q.statSplitTypeId !== 0 : q.statSplitTypeId === 5 && !q.scoringPeriodId));
        return { id: e.playerId, slot: e.lineupSlotId, l: x && x.stats ? line(x.stats) : null };
      };
      return { t: s.teamId, week: ((s.rosterForMatchupPeriod || {}).entries || []).map(e => conv(e)).filter(e => e.l && e.l[0]), day: ((s.rosterForCurrentScoringPeriod || {}).entries || []).map(e => conv(e, true)).filter(e => e.l && e.l[0]), score: ((s.cumulativeScore || {}).scoreByStat) || null };
    });
  });
  const lastDay = {}; Object.entries(dayWeek).forEach(([sc, w]) => { lastDay[w] = Math.max(lastDay[w] || 0, +sc); });
  Object.entries(lastDay).filter(([w]) => want(+w)).forEach(([w, sc]) => {
    LU.w[w] = {}; sums[w] = {};
    bySc[sc].forEach(s => {
      LU.w[w][s.t] = s.week.flatMap(e => [e.id, ...e.l]);
      sums[w][s.t] = IDS.map((_, i) => s.week.reduce((a, e) => a + e.l[i], 0));
      if (s.score) (official[w] = official[w] || {})[s.t] = s.score;
    });
  });
  // Tageswerte: bestes gestartetes Spiel, bestes Spiel auf der Bank, Spiele gestartet/Bank, Triple-Doubles
  Object.keys(bySc).map(Number).sort((a, b) => a - b).forEach(sc => {
    const w = dayWeek[sc]; if (!want(w)) return;
    bySc[sc].forEach(s => {
      const x = ((LU.d[w] = LU.d[w] || {})[s.t] = LU.d[w][s.t] || { s: 0, b: 0, td: 0, top: null, bench: null });
      s.day.forEach(e => {
        const on = e.slot < 12, k = on ? 'top' : e.slot === 12 ? 'bench' : null; if (!k) return;
        x[on ? 's' : 'b']++;
        if (on && [1, 2, 3, 4, 5].filter(i => e.l[i] >= 10).length > 2) x.td++;
        const v = gameVal(e.l); if (!x[k] || v > x[k].v) x[k] = { v, a: [sc, e.id, ...e.l.slice(1)] };
      });
    });
  });
  Object.values(LU.d).forEach(o => Object.keys(o).forEach(t => { const x = o[t]; o[t] = [x.s, x.b, x.td, x.top && x.top.a, x.bench && x.bench.a]; }));

  // Spielplan. kind: reg | po (Kampf um den Titel) | cons (Platzierungsspiele)
  let checked = 0, off = 0, skipped = 0;
  const games = [];
  d.schedule.forEach(m => {
    const w = m.matchupPeriodId, h = m.home, a = m.away; if (!h || !a || !want(w) || !sums[w]) return;
    const A = real(h.teamId), B = real(a.teamId); if (!A && !B) return;
    const kind = !m.playoffTierType || m.playoffTierType === 'NONE' ? 'reg' : m.playoffTierType === 'WINNERS_BRACKET' ? 'po' : 'cons';
    let r = A && B && sums[w][h.teamId] && sums[w][a.teamId] ? duel(sums[w][h.teamId], sums[w][a.teamId]) : null;
    let win = m.winner === 'HOME' ? 1 : m.winner === 'AWAY' ? 2 : 0;
    if (!unscored) {
      if (m.winner === 'UNDECIDED') return;
      const c = h.cumulativeScore || {}, o = [c.wins || 0, c.losses || 0, c.ties || 0];
      if (r) { checked++; if (o.join() !== r.join()) { off++; console.log(`  ${y} W${w} ${h.teamId}-${a.teamId}: ESPN ${o.join('-')}, gerechnet ${r.join('-')}`); } }
      r = o;
    } else if (r) win = r[0] > r[1] ? 1 : r[0] < r[1] ? 2 : 0;
    if (!r) skipped++;
    if (r) games.push([w, A ? h.teamId : 0, B ? a.teamId : 0, ...r, kind, win]);
  });
  if (off > Math.max(3, checked * 0.05)) throw new Error(`${y}: ${off} von ${checked} Spielen weichen von ESPN ab`);
  // Summen je Team und Woche: ESPNs eigene Zahlen, sonst gerechnet (Spiele kennt nur die Rechnung)
  const cat = {}; let diff = 0;
  Object.entries(sums).forEach(([w, o]) => { cat[w] = {}; Object.entries(o).forEach(([t, v]) => { const e = !unscored && (official[w] || {})[t]; cat[w][t] = v.map((x, i) => { const z = i && e && e[IDS[i]] ? Math.round(e[IDS[i]].score) : x; if (z !== x) diff++; return z; }); }); });

  const tot = {}; T.forEach(t => { tot[t.id] = { w: 0, l: 0, t: 0 }; });
  games.filter(g => g[6] === 'reg' && g[0] <= sch.matchupPeriodCount).forEach(g => { [[g[1], g[3], g[4]], [g[2], g[4], g[3]]].forEach(([id, a, b]) => { if (tot[id]) { tot[id].w += a; tot[id].l += b; tot[id].t += g[5]; } }); });
  const teams = T.map(t => {
    const o = (t.record || {}).overall || {}, r = unscored || live ? tot[t.id] : { w: o.wins, l: o.losses, t: o.ties }, k = t.primaryOwner || (t.owners || [])[0] || '';
    if (k && !owners.includes(k)) owners.push(k);
    const c = t.transactionCounter || {};
    return { id: t.id, hub: HUB[t.id], name: (t.name || '').replace(/\s+/g, ' ').trim(), o: owners.indexOf(k), seed: live || unscored ? null : t.playoffSeed, final: live ? null : unscored ? t.rankFinal : t.rankCalculatedFinal, ...r, adds: c.acquisitions || 0, trades: c.trades || 0 };
  });
  if (live || unscored) { const p = r => (r.w + r.t / 2) / Math.max(1, r.w + r.l + r.t); teams.slice().sort((a, b) => p(b) - p(a) || b.w - a.w).forEach((t, i) => { t.seed = i + 1; }); }
  // Endplätze ohne Taxi Squads neu durchzählen
  if (!live) teams.slice().sort((a, b) => a.final - b.final).forEach((t, i) => { t.final = i + 1; });

  // Transaktionen aller Spieltage
  const tx = [], seen = new Set(), kinds = {};
  await pool(days, 10, async sc => {
    const t = await get(y, `view=mTransactions2&scoringPeriodId=${sc}`);
    ((t && t.transactions) || []).forEach(x => {
      kinds[`${x.type}/${x.status}`] = (kinds[`${x.type}/${x.status}`] || 0) + 1;
      if (!/^(FREEAGENT|WAIVER|TRADE_ACCEPT)$/.test(x.type) || x.status !== 'EXECUTED' || seen.has(x.id)) return; seen.add(x.id);
      const items = (x.items || []).filter(i => /^(ADD|DROP|TRADE)$/.test(i.type)).map(i => [i.playerId, i.type, i.fromTeamId || 0, i.toTeamId || 0]);
      if (x.type === 'TRADE_ACCEPT' && process.env.DEBUG_TRADES) console.log(`   ${y} Tag ${sc}`, items.map(i => i.join(' ')).join(', '));
      if (items.length) tx.push([x.processDate || x.proposedDate || 0, x.type, x.teamId || 0, dayWeek[sc] || 0, items, sc]);
    });
  });
  // Buchungen nach dem Finale legt ESPN auf einen Tag mitten in der Saison. Der Spieltag kommt dann aus dem Datum.
  // Woche 0 = nach dem Finale, zählt zur nächsten Saison (tools/nba-archive.js).
  const offs = tx.filter(x => x[0] && x[5] > 1).map(x => x[0] / 864e5 - x[5]).sort((a, b) => a - b), day0 = offs.length ? offs[Math.floor(offs.length / 2)] : null;
  if (day0) tx.forEach(x => { const n = Math.round(x[0] / 864e5 - day0); if (x[0] && n - x[5] > 5) { x[5] = n; x[3] = dayWeek[n] || 0; } });
  // ESPN vergisst Trades (vor allem ältere) und hat für 2021/22 gar keine Transaktionen. Deshalb zusätzlich der
  // Vergleich der Kader von Tag zu Tag: Wer direkt von Team A zu Team B wechselt, ohne dass ESPN dazu etwas bucht,
  // wurde getradet. Ohne Buchungen (2021/22) zählt das nur, wenn in beide Richtungen Spieler gingen.
  const scs = Object.keys(squad).map(Number).sort((a, b) => a - b), booked = !!tx.length, found = [];
  scs.slice(1).forEach((sc, i) => {
    const A = squad[scs[i]], B = squad[sc], mv = {};
    Object.entries(B).forEach(([p, to]) => {
      const id = +p, from = A[p]; if (from === to) return;
      const near = tx.some(x => x[4].some(q => q[0] === id && q[3] === to) && Math.abs((x[5] || 0) - sc) <= 3);
      if (near) return;
      if (from) { if (real(from) && real(to)) { const k = [from, to].sort((a, b) => a - b).join('-'); (mv[k] = mv[k] || []).push([id, 'TRADE', from, to]); } }
      else if (!booked && real(to)) found.push([0, 'FREEAGENT', to, dayWeek[sc], [[id, 'ADD', 0, to]], sc]);
    });
    Object.values(mv).forEach(l => {
      if (booked || new Set(l.map(q => q[3])).size === 2) { found.push([0, 'TRADE_ACCEPT', l[0][2], dayWeek[sc], l, sc]); console.log(`   Trade aus Kadern: ${y} Tag ${sc} W${dayWeek[sc]} ` + l.map(q => `${(players[q[0]] || [q[0]])[0]} ${q[2]}→${q[3]}`).join(', ')); }
    });
  });
  if (day0) found.forEach(x => { x[0] = Math.round((day0 + x[5]) * 864e5); });
  tx.push(...found);
  tx.sort((a, b) => a[5] - b[5] || a[0] - b[0]);
  const draft = ((d.draftDetail || {}).picks || []).filter(p => real(p.teamId) && p.playerId > 0).map(p => [p.overallPickNumber, p.roundId, p.teamId, p.playerId, p.keeper ? 1 : 0]);
  // Namen, die in keiner Aufstellung standen (gedraftet oder getradet, nie gespielt)
  const miss = [...new Set(draft.map(p => p[3]).concat(tx.flatMap(x => x[4].map(i => i[0]))))].filter(id => id > 0 && !players[id]);
  for (let i = 0; i < miss.length; i += 50) {
    const k = await get(y, 'view=kona_playercard', { players: { filterIds: { value: miss.slice(i, i + 50) }, filterStatsForTopScoringPeriodIds: { value: 1, additionalValue: [`00${y}`] } } }).catch(() => null);
    ((k && k.players) || []).forEach(e => { const p = e.player || {}; if (p.fullName) players[p.id] = [p.fullName, p.defaultPositionId || 0, CFG.ESPN_NBA_MAP[p.proTeamId] || '']; });
  }
  console.log(`${y}${live ? ' (live)' : ''}: ${teams.length} Teams, Wochen ${Object.keys(LU.w).length}, Spiele ${games.length} (${checked} geprüft, ${off} anders, ${diff} Stats anders, ${skipped} ohne Wertung), Draft ${draft.length}, Tx ${tx.length}, ohne Namen ${miss.filter(id => !players[id]).length}`);
  console.log('   ', JSON.stringify(kinds));
  console.log('   ', teams.map(t => `${t.name} ${t.w}-${t.l}-${t.t} P${t.seed}/${t.final} o${t.o} trades ${t.trades}/${tx.filter(x => x[1] === 'TRADE_ACCEPT' && x[4].some(i => i[2] === t.id || i[3] === t.id)).length}`).join(' | '));
  const S = { ...(live ? { live: true } : {}), ...(unscored ? { rebuilt: true } : {}), settings: { regWeeks: sch.matchupPeriodCount, playoffTeams: sch.playoffTeamCount }, teams, games, cat, draft, tx, p: players };
  return { S, LU };
}

async function run() {
  const A = evalFile(OUT, 'HISTORY_ARCHIVE') || { seasons: {} }, L = evalFile(OUT_LU, 'HISTORY_LINEUPS') || { seasons: {} };
  const a = Number(process.env.FIRST_SEASON) || 0, b = Number(process.env.LAST_SEASON) || CUR, owners = A.owners || [];
  const years = Array.from({ length: CUR - FIRST + 1 }, (_, i) => FIRST + i).filter(y => (a ? y >= a && y <= b : y === CUR || !A.seasons[y] || A.seasons[y].live));
  // Besitzer nur als laufende Nummer: Gleiche Nummer = gleiches ESPN-Konto. Konten stehen nicht im Repo.
  for (const y of years) { const r = await buildSeason(y, owners); if (r && Object.keys(r.LU.w).length) { A.seasons[y] = r.S; L.seasons[y] = r.LU; } }
  A.syncedAt = L.syncedAt = new Date().toISOString(); A.league = LEAGUE;
  A.owners = owners;
  fs.writeFileSync(OUT, `// ============================================================
//  HISTORY_ARCHIVE — automatisch aus ESPN (scripts/sync-espn-archive.js), nicht von Hand editieren
//  games: [Woche, Heim, Gast, Kat. gewonnen, verloren, unentschieden (Sicht Heim), reg|po|cons, Sieger 1/2/0]
//  cat[Woche][Team]: [GP, PTS, REB, AST, STL, BLK, TO, 3PM, FGM, FGA, FTM, FTA] · Teams = ESPN-IDs, hub = Hub-ID
//  draft: [Pick, Runde, Team, Spieler, Keeper] · tx: [Zeit, Art, Team, Woche, [[Spieler, Art, von, nach]], Spieltag], Woche 0 = nach dem Finale
//  rebuilt = Bilanz aus Spielerstats nachgerechnet (2021/22) · live = läuft noch
// ============================================================
const HISTORY_ARCHIVE = ${JSON.stringify(A)};\n`);
  fs.writeFileSync(OUT_LU, `// ============================================================
//  HISTORY_LINEUPS — automatisch aus ESPN (scripts/sync-espn-archive.js), für Season Wrapped und Trades
//  seasons[Jahr].w[Woche][Team] = flach je Spieler: ID, GP, PTS, REB, AST, STL, BLK, TO, 3PM, FGM, FGA, FTM, FTA (nur aktive Aufstellung)
//  seasons[Jahr].d[Woche][Team] = [Spiele gestartet, Spiele auf der Bank, Triple-Doubles, bestes Spiel, bestes Bankspiel], Spiel = [Spieltag, ID, PTS, …]
// ============================================================
const HISTORY_LINEUPS = ${JSON.stringify(L)};\n`);
  [OUT, OUT_LU].forEach(f => console.log(path.basename(f), Math.round(fs.statSync(f).size / 1024) + ' KB'));
}
run().catch(e => { console.error(e); process.exit(1); });
