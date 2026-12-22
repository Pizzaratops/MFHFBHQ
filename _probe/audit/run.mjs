// Einmalige Probe (22.12.2026): Rohdaten für Live-Projektionen, Saisonwechsel und Playoff-Spielplan
import fs from 'fs'; import zlib from 'zlib';
const D = '_probe/audit/', sleep = ms => new Promise(r => setTimeout(r, ms)), log = [];
const save = (n, o) => { const s = JSON.stringify(o); fs.writeFileSync(D + n + '.json.gz', zlib.gzipSync(s, { level: 9 })); log.push(`${n}: ${(s.length / 1024).toFixed(0)} KB`); };
const ck = process.env.ESPN_S2 ? { Cookie: `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` } : {};
async function get(url, headers = {}) { try { const r = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...headers } }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} log.push(`${r.status} ${url.slice(0, 150)} ${t.length}`); return { status: r.status, json: j, text: t }; } catch (e) { log.push('ERR ' + url.slice(0, 120) + ' ' + e.message); return { status: 0 }; } }
const E = y => `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${y}/segments/0/leagues/91260355`;
const slim = p => ({ id: p.id, n: p.fullName, pos: p.defaultPositionId, tm: p.proTeamId, inj: p.injuryStatus, own: p.ownership && p.ownership.percentOwned, st: (p.stats || []).map(s => [s.seasonId, s.statSourceId, s.statSplitTypeId, s.scoringPeriodId, s.appliedTotal, Object.keys(s.stats || {}).length, s.appliedAverage ?? null]) });
// 1) ESPN: alle Spieler mit allen Wochen
for (const [name, view] of [['info', 'kona_player_info'], ['card', 'kona_playercard']]) {
  const f = { players: { limit: 1100, sortPercOwned: { sortPriority: 1, sortAsc: false }, filterStatsForTopScoringPeriodIds: { value: 18, additionalValue: ['002026', '102026', '002025', '102025'] } } };
  const r = await get(`${E(2026)}?view=${view}&scoringPeriodId=16`, { ...ck, 'x-fantasy-filter': JSON.stringify(f) });
  if (r.json) { const l = (r.json.players || []).map(x => slim(x.player || x)); save('espn-' + name, l); if (r.json.players && r.json.players[0]) save('espn-' + name + '-roh', r.json.players.slice(0, 2)); }
  await sleep(500);
}
// 2) ESPN: Liga 2027 schon da? Transaktionen ohne Wochenangabe, Einstellungen
{ const r = await get(`${E(2027)}?view=mSettings&view=mStatus&view=mTeam`, ck); save('espn-2027', { status: r.status, text: (r.text || '').slice(0, 1500) }); }
{ const r = await get(`${E(2026)}?view=mSettings&view=mStatus`, ck); if (r.json) save('espn-settings', { settings: r.json.settings, status: r.json.status, scoringPeriodId: r.json.scoringPeriodId }); }
{ const r = await get(`${E(2026)}?view=mTransactions2`, ck); save('espn-tx', { status: r.status, n: r.json && (r.json.transactions || []).length, types: r.json && (r.json.transactions || []).reduce((o, t) => { o[t.type + '/' + t.status] = (o[t.type + '/' + t.status] || 0) + 1; return o; }, {}) }); }
// 3) Sleeper
const S = 'https://api.sleeper.app/v1', S2 = 'https://api.sleeper.com', L = '1312799736218017792', P = ['QB', 'RB', 'WR', 'TE', 'K', 'DEF'].map(p => 'position[]=' + p).join('&');
const lg = await get(`${S}/league/${L}`), us = await get(`${S}/league/${L}/users`), st = await get(`${S}/state/nfl`);
save('sl-league', { league: lg.json, users: (us.json || []).map(u => ({ user_id: u.user_id, display_name: u.display_name, is_owner: u.is_owner })), state: st.json });
const own = (us.json || []).filter(u => u.is_owner).map(u => u.user_id).concat((us.json || []).slice(0, 2).map(u => u.user_id));
const fut = {}; for (const u of [...new Set(own)].slice(0, 3)) for (const y of [2026, 2027]) { const r = await get(`${S}/user/${u}/leagues/nfl/${y}`); fut[u + '/' + y] = (r.json || []).map(x => ({ id: x.league_id, name: x.name, prev: x.previous_league_id, status: x.status, season: x.season })); }
save('sl-leagues', fut);
for (const w of [14, 15, 16, 17]) { const r = await get(`${S}/league/${L}/matchups/${w}`); save('sl-matchups-' + w, (r.json || []).map(m => ({ r: m.roster_id, m: m.matchup_id, p: m.points, s: (m.starters || []).length }))); }
for (const b of ['winners_bracket', 'losers_bracket']) { const r = await get(`${S}/league/${L}/${b}`); save('sl-' + b, r.json); }
const row = x => ({ id: x.player_id, n: x.player ? `${x.player.first_name} ${x.player.last_name}` : '', pos: x.player && x.player.position, tm: x.team, opp: x.opponent, inj: x.player && x.player.injury_status, s: Object.fromEntries(Object.entries(x.stats || {}).filter(([k, v]) => v && !/^(adp|pos_|rank)/.test(k))) });
for (let w = 1; w <= 18; w++) { const r = await get(`${S2}/projections/nfl/2026/${w}?season_type=regular&${P}`); save('sl-proj-' + w, (r.json || []).filter(x => x.stats && Object.keys(x.stats).length).map(row).filter(x => (x.s.pts_ppr || 0) !== 0 || x.pos === 'DEF' || x.pos === 'K')); await sleep(200); }
for (let w = 1; w <= 15; w++) { const r = await get(`${S2}/stats/nfl/2026/${w}?season_type=regular&${P}`); save('sl-stat-' + w, (r.json || []).filter(x => x.stats && (x.stats.gp || x.stats.gms_active)).map(x => ({ id: x.player_id, n: x.player ? `${x.player.first_name} ${x.player.last_name}` : '', pos: x.player && x.player.position, tm: x.team, gp: x.stats.gp || 0, act: x.stats.gms_active || 0, snp: x.stats.off_snp || 0, ppr: x.stats.pts_ppr ?? null, std: x.stats }))); await sleep(200); }
{ const r = await get(`${S2}/projections/nfl/2026?season_type=regular&${P}`); save('sl-proj-season', (r.json || []).filter(x => x.stats && x.stats.pts_ppr).map(x => ({ id: x.player_id, n: x.player ? `${x.player.first_name} ${x.player.last_name}` : '', pos: x.player && x.player.position, tm: x.team, ppr: x.stats.pts_ppr, gp: x.stats.gp, upd: x.updated_at || x.last_modified || null }))); }
fs.writeFileSync(D + 'log.txt', log.join('\n')); console.log(log.join('\n'));
