#!/usr/bin/env node
// ============================================================
//  LIVE-PROJEKTIONEN (NFL) — eine Rechnung für beide Football-Ligen
// ============================================================
//  Schreibt leagues/<liga>/data/projections.js (PLAYER_PROJECTIONS). Das ist die
//  EINE Stelle, aus der alle Seiten ihre Erwartung nehmen: Matchups, Playoffs,
//  Spieler, Kader-Check, Trade Analyzer, Teams und die Mittwochs-Snapshots.
//
//  Je Spieler:
//    wk[w]  Erwartung für Woche w = Mittel aus Sleeper (Rotowire) und ESPN, im
//           Scoring der Liga. Bye, Ausfall, nicht gelistet = 0.
//    base   Vorsaison-Projektion pro Spiel (Sleeper-Saisonprojektion / 17)
//    live   aktuelles Niveau pro Spiel = ½ Form + ½ Wochenprojektionen
//             Form = base + (Ø bisher − base) · Spiele / (Spiele + K)
//             Wochenprojektionen = Schnitt aus dieser und den letzten zwei Wochen
//    out    1 = für keine restliche Woche bis zum Finale projiziert (IR, Saisonende)
//
//  Geprüft am 22.12.2026 an der Saison 2026, W3–W15:
//   - Eine Woche (1.746 Spieler-Wochen, RMSE): Mittel beider Quellen 7,32 ·
//     Sleeper 7,33 · ESPN 7,38 · Form allein 7,66 · Vorsaison 8,15.
//   - Rest der Saison pro Spiel (2.098 Fälle): ½ + ½ 3,55 · Form 3,63 ·
//     Vorsaison allein (so rechnete DOPE bisher) 4,11. K je Position ist dabei
//     der beste Wert; „letzte 3 Spiele“ zusätzlich bringt nichts.
//   - Hat nur eine Quelle einen Wert, spielte der Spieler oft nicht (Ø 3,7 statt
//     11,5 Punkte) → fehlende Quelle zählt als 0.
//
//  Fällt eine Quelle aus, zählt die andere allein (Exit 2 → Mail). Fallen beide
//  aus, bleibt die Datei unverändert. Nach der Saison: nur noch Form, keine Wochen.
//
//  Usage: node sports/nfl/scripts/sync-projections.js bwp|dope
//         PROJ_FIXTURE=urls.json  (lokaler Test: { "<url>": "<datei>" })
// ============================================================

const fs = require('fs');
const path = require('path');

const HUB = path.join(__dirname, '..', '..', '..');
const { scorePoints } = require(path.join(HUB, 'leagues', 'dope', 'scripts', 'lib', 'sleeper-core.js'));
const { espnSeason, bwpScoring, TEAM } = require('./lib/espn-ffl');
const FIX = process.env.PROJ_FIXTURE ? JSON.parse(fs.readFileSync(process.env.PROJ_FIXTURE, 'utf8')) : null;

const GAMES = 17, FINAL_WEEK = 17, LAST_WEEK = 18;
const K = { QB: 12, RB: 3, WR: 6, TE: 12, K: 10, DST: 10 };
const BASE = { QB: 8, RB: 3.5, WR: 3.5, TE: 3, K: 7, DST: 6 }; // Spieler ohne Vorsaison-Projektion
const PPR = { pass_yd: 0.04, pass_td: 4, pass_int: -2, pass_2pt: 2, rush_yd: 0.1, rush_td: 6, rush_2pt: 2, rec: 1, rec_yd: 0.1, rec_td: 6, rec_2pt: 2, fum_lost: -2, fum_rec_td: 6 }; // = ESPN-Standard „PPR“
const ESPN_POS = { 1: 'QB', 2: 'RB', 3: 'WR', 4: 'TE', 5: 'K', 16: 'DST' };
const S1 = 'https://api.sleeper.app/v1', S2 = 'https://api.sleeper.com';
const POSQ = ['QB', 'RB', 'WR', 'TE', 'K', 'DEF'].map(p => `position[]=${p}`).join('&');

const lg = process.argv[2];
if (!['bwp', 'dope'].includes(lg)) { console.error('Usage: sync-projections.js bwp|dope'); process.exit(1); }
const DATA = path.join(HUB, 'leagues', lg, 'data'), OUT = process.env.PROJ_OUT || path.join(DATA, 'projections.js');

const r1 = v => Math.round(v * 10) / 10;
const mean = l => l.reduce((a, b) => a + b, 0) / l.length;
const load = (file, name) => { try { return new Function(`${fs.readFileSync(file, 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)(); } catch (_) { return null; } };
const normKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');
const lastName = s => normKey(String(s || '').replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/gi, '').trim().split(/\s+/).slice(1).join(' ') || s);
// Zweite Schreibweise desselben Spielers: gleicher Vornamen-Anfang (Kenny/Kenneth, Chig/Chigoziem) oder bekannter Spitzname
const NICK = { zonovan: 'bam', marquise: 'hollywood', nathaniel: 'tank' };
const firstName = s => { const f = normKey(String(s || '').trim().split(/\s+/)[0]); return NICK[f] || f; };
const sameFirst = (a, b) => { const x = firstName(a), y = firstName(b); return x === y || (x.length >= 3 && y.length >= 3 && x.slice(0, 3) === y.slice(0, 3)); };
const canonTeam = t => ({ WAS: 'WSH', JAC: 'JAX', LA: 'LAR' }[t] || t || 'FA');

async function getJson(url, headers = {}) {
  if (FIX) { if (!FIX[url]) throw new Error('nicht in PROJ_FIXTURE: ' + url.slice(0, 140)); return JSON.parse(fs.readFileSync(FIX[url], 'utf8')); }
  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...headers } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) { if (i === 3) throw new Error(`${url.slice(0, 120)}: ${e.message}`); await new Promise(r => setTimeout(r, 2500 * i)); }
  }
}

// Sleeper: [{ name, pos, team, pts (Liga-Scoring), ppr (Standard-PPR) }]
const sleeperRows = (list, scoring) => (Array.isArray(list) ? list : []).map(x => {
  const p = x.player || {}, dst = p.position === 'DEF', pos = dst ? 'DST' : p.position;
  if (!K[pos] || !x.stats) return null;
  return { name: dst ? `${p.last_name} D/ST` : `${p.first_name} ${p.last_name}`, pos, team: canonTeam(x.team || p.team), pts: (pos === 'K' || dst) && lg === 'bwp' ? x.stats.pts_ppr || 0 : scorePoints(x.stats, scoring), ppr: scorePoints(x.stats, PPR) };
}).filter(Boolean);

(async () => {
  const errors = [];
  const state = await getJson(`${S1}/state/nfl`);
  const running = state.season_type === 'regular' && state.week >= 1 && state.week <= LAST_WEEK;
  const season = Number(state.season), week = running ? Number(state.week) : null;
  const prev = load(OUT, 'PLAYER_PROJECTIONS') || { players: [] };
  const scoring = lg === 'dope' ? (load(path.join(DATA, 'league-info.js'), 'LEAGUE_INFO') || {}).scoring : await bwpScoring(getJson, season).catch(e => { errors.push(`Scoring: ${e.message}`); return PPR; });
  if (!scoring) throw new Error('Liga-Scoring fehlt');

  // ---------- Quellen ----------
  const P = new Map(); // Position|Namensschlüssel → Eintrag
  const byLast = new Map(); // Position|Team|Nachname → Einträge, für zweite Schreibweisen
  const entry = (name, pos, team) => {
    const k = `${pos}|${normKey(name)}`; let x = P.get(k);
    if (!x && team !== 'FA') { const c = byLast.get(`${pos}|${team}|${lastName(name)}`); const hit = c && [...c].filter(y => sameFirst(y.name, name)); if (hit && hit.length === 1) x = hit[0]; }
    if (!x) { x = { name, pos, team, s: {}, e: {} }; P.set(k, x); }
    if (team && team !== 'FA') { x.team = team; const l = `${pos}|${team}|${lastName(name)}`; if (!byLast.has(l)) byLast.set(l, new Set()); byLast.get(l).add(x); }
    return x;
  };
  // Zuerst die Schreibweisen der Liga (Kader, Statistiken), damit alle Seiten denselben Namen haben
  const stats = ((load(path.join(DATA, 'player-stats.js'), 'PLAYER_SEASON_STATS') || {}));
  const sameSeason = Number(stats.season) === season;
  const posOf = p => { const k = String(p || '').split('/')[0].toUpperCase(); return k === 'D' || k === 'DEF' ? 'DST' : k; };
  Object.values(load(path.join(DATA, 'rosters-live.js'), 'ROSTERS_LIVE') || {}).flat().forEach(p => { if (K[posOf(p.pos)]) entry(p.name, posOf(p.pos), canonTeam(p.nfl || p.team)); });
  (stats.players || []).forEach(p => { if (!K[posOf(p.pos)]) return; const x = entry(p.name, posOf(p.pos), canonTeam(p.team)); if (sameSeason) { x.avg = p.avgPoints; x.gp = p.gamesPlayed; } });

  const weeks = running ? Array.from({ length: LAST_WEEK - week + 1 }, (_, i) => week + i) : [];
  let baseOk = 0;
  try {
    const rows = sleeperRows(await getJson(`${S2}/projections/nfl/${season}?season_type=regular&${POSQ}`), scoring).filter(r => r.pts > 0);
    if (rows.length >= 200) rows.forEach(r => { entry(r.name, r.pos, r.team).base = r.pts / GAMES; baseOk++; });
  } catch (e) { errors.push(`Sleeper Saison: ${e.message}`); }
  if (!baseOk) prev.players.forEach(p => { if (p.base != null && Number(prev.season) === season) entry(p.name, posOf(p.pos), canonTeam(p.team)).base = p.base; }); // letzter Stand

  const sOk = new Set(), eOk = new Set();
  for (const w of [week - 2, week - 1, ...weeks].filter(w => running && w >= 1)) {
    try {
      const rows = sleeperRows(await getJson(`${S2}/projections/nfl/${season}/${w}?season_type=regular&${POSQ}`), scoring);
      if (rows.filter(r => r.pts > 1).length < 120) throw new Error('zu wenige Spieler');
      rows.forEach(r => { entry(r.name, r.pos, r.team).s[w] = r; }); sOk.add(w);
    } catch (e) { errors.push(`Sleeper W${w}: ${e.message}`); }
  }
  if (running) {
    try {
      // leaguedefaults/3 = ESPN-Standard PPR: öffentlich, alle Wochen, und für Foodball identisch mit den
      // Werten der Liga (715 Spieler verglichen, 0,00 Abweichung). „11“ + Saison + Woche = Wochenprojektion.
      const url = `${espnSeason(season)}/leaguedefaults/3?view=kona_player_info&scoringPeriodId=${week}`;
      const filter = { players: { limit: 1000, sortPercOwned: { sortPriority: 1, sortAsc: false }, filterStatsForTopScoringPeriodIds: { value: 1, additionalValue: weeks.map(w => `11${season}${w}`) } } };
      const list = (await getJson(url, { 'x-fantasy-filter': JSON.stringify(filter) })).players || [];
      list.forEach(row => {
        const p = row.player || row, pos = ESPN_POS[p.defaultPositionId]; if (!pos || !p.fullName) return;
        const st = (p.stats || []).filter(s => s.statSourceId === 1 && s.statSplitTypeId === 1 && s.seasonId === season && weeks.includes(s.scoringPeriodId));
        if (!st.length) return;
        const x = entry(p.fullName, pos, TEAM[p.proTeamId] || 'FA');
        st.forEach(s => { x.e[s.scoringPeriodId] = s.appliedTotal || 0; });
      });
      weeks.forEach(w => { const n = [...P.values()].filter(x => x.e[w] > 1).length; if (n >= 120) eOk.add(w); else errors.push(`ESPN W${w}: nur ${n} Spieler`); });
    } catch (e) { errors.push(`ESPN: ${e.message}`); }
    if (!sOk.has(week) && !eOk.has(week)) throw new Error(`keine Wochenprojektion für W${week} (${errors.slice(0, 3).join(' · ')}${errors.length > 3 ? ` … +${errors.length - 3}` : ''})`);
  } else if (!baseOk && !(sameSeason && prev.players.length)) {
    // Neue Saison, aber noch keine Vorsaison-Projektionen (Februar bis Frühsommer): Stand bleibt
    console.log(`${lg}: Saison ${season} noch ohne Projektionen, Datei bleibt.`); return;
  }

  // ---------- Rechnen ----------
  const own = lg === 'bwp' ? 'e' : 's'; // K und D/ST: nur die Quelle mit dem passenden Scoring (Foodball = ESPN, DOPE = Sleeper)
  const weekValue = (x, w) => {
    const s = x.s[w], hasS = sOk.has(w), hasE = eOk.has(w);
    const sv = s ? s.pts : 0, ev = x.e[w] ? x.e[w] + (s && x.pos !== 'K' && x.pos !== 'DST' ? s.pts - s.ppr : 0) : 0; // ESPN-PPR auf das Liga-Scoring umrechnen
    if (x.pos === 'K' || x.pos === 'DST') return (own === 'e' ? hasE : !hasS) ? ev : sv;
    return hasS && hasE ? (sv + ev) / 2 : hasS ? sv : ev;
  };
  const players = [...P.values()].map(x => {
    const wk = {}; weeks.forEach(w => { if (sOk.has(w) || eOk.has(w)) wk[w] = r1(Math.max(0, weekValue(x, w))); });
    const b = x.base != null ? x.base : BASE[x.pos], g = x.gp || 0;
    const form = g ? b + (x.avg - b) * g / (g + K[x.pos]) : b;
    const recent = (running ? [wk[week], x.s[week - 1] && x.s[week - 1].pts, x.s[week - 2] && x.s[week - 2].pts] : []).filter(v => v > 0);
    const live = recent.length ? (form + mean(recent)) / 2 : form;
    const rest = weeks.filter(w => w <= FINAL_WEEK), out = rest.length && !rest.some(w => wk[w] > 0);
    if (x.base == null && !g && !Object.values(wk).some(v => v > 0)) return null; // nichts bekannt
    return { name: x.name, team: x.team || 'FA', pos: x.pos, projectedPoints: x.base != null ? r1(x.base * GAMES) : null, base: x.base != null ? r1(x.base) : null, live: r1(Math.max(0, live)), wk, ...(out ? { out: 1 } : {}) };
  }).filter(Boolean).sort((a, b) => b.live - a.live);
  if (players.length < 300) throw new Error(`nur ${players.length} Spieler, nichts geschrieben`);

  const body = { season, week, weeks, sources: { sleeper: [...sOk].filter(w => w >= (week || 0)), espn: [...eOk] }, errors, players };
  const same = JSON.stringify({ ...prev, updated: undefined }) === JSON.stringify({ ...body, updated: undefined });
  if (same) { console.log(`${lg}: ${players.length} Spieler, unverändert.`); } else {
    fs.writeFileSync(OUT, `// ============================================================
//  PLAYER_PROJECTIONS — Live-Projektionen im Scoring der Liga
// ============================================================
//  AUTO-GENERIERT von sports/nfl/scripts/sync-projections.js (Rechnung und
//  Backtest stehen dort im Kopf). Zuletzt geändert: ${new Date().toISOString()}
//
//  wk[woche] = Erwartung für diese Woche (Mittel aus Sleeper und ESPN; Bye oder
//  Ausfall = 0), live = aktuelles Niveau pro Spiel, base = Vorsaison-Projektion
//  pro Spiel, projectedPoints = Vorsaison-Projektion ganze Saison, out = 1:
//  fällt für den Rest der Fantasy-Saison aus.
// ============================================================

const PLAYER_PROJECTIONS = ${JSON.stringify({ updated: new Date().toISOString(), ...body })};
`, 'utf8');
    console.log(`${lg}: ${players.length} Spieler geschrieben, Saison ${season}${running ? `, Woche ${week}` : ' (keine laufende Saison)'}; Sleeper W${[...sOk].join('/')}, ESPN W${[...eOk].join('/') || '–'}.`);
  }
  if (errors.length) { console.error('⚠️ ' + errors.join('\n⚠️ ')); process.exitCode = 2; }
})().catch(e => { console.error(`❌ Projektionen ${lg}: ${e.message}`); process.exit(1); });
