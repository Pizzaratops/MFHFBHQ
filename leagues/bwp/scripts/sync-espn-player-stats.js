#!/usr/bin/env node
// ============================================================
//  ESPN PLAYER STATS (Foodball) — echte Wochenpunkte aller Spieler
// ============================================================
//  Schreibt data/player-stats.js (PLAYER_SEASON_STATS): Punkte je Woche im
//  Scoring der Liga, für alle Spieler, auch für freie.
//
//  Seit 22.12.2026 über view=kona_player_info mit dem Filter
//  filterStatsForTopScoringPeriodIds (value 18 = alle Wochen). Vorher kamen die
//  Werte aus den Wochen-Boxscores. Folgen damals:
//   - nur Wochen, in denen ein Spieler auf einem Kader stand (Cam Ward 5 statt 14)
//   - Bye und Ausfall zählten als Spiel mit 0 Punkten (Gibbs Ø 25,5 statt 29,5)
//  Jetzt zählt nur, wer gespielt hat: ESPN liefert dann Einzelwerte in „stats“,
//  bei Bye oder Ausfall fehlt der Eintrag oder „stats“ ist leer.
//  W1 und W2 sind auf Spieler-Ebene trotz ESPN-Draft-Reset (23.09.) vorhanden.
//
//  Usage: node scripts/sync-espn-player-stats.js   (STATS_FIXTURE=datei.json für lokale Tests)
// ============================================================

const fs = require('fs');
const path = require('path');
const { espnSeason, espnCookie, TEAM, BWP_LEAGUE } = require('../../../sports/nfl/scripts/lib/espn-ffl');

const ROOT = path.join(__dirname, '..');
const OUT = process.env.STATS_OUT || path.join(ROOT, 'data', 'player-stats.js');
const POS = { 1: 'QB', 2: 'RB', 3: 'WR', 4: 'TE', 5: 'K', 16: 'DST' };
const r1 = v => Math.round(v * 10) / 10;
const SEASON = new Function(`${fs.readFileSync(path.join(ROOT, 'js', 'espn-sync.js'), 'utf8')};return ESPN_SEASON;`)();

async function fetchPlayers() {
  if (process.env.STATS_FIXTURE) return JSON.parse(fs.readFileSync(process.env.STATS_FIXTURE, 'utf8')).players;
  const filter = { players: { limit: 1200, sortPercOwned: { sortPriority: 1, sortAsc: false }, filterStatsForTopScoringPeriodIds: { value: 18, additionalValue: [`00${SEASON}`] } } };
  const res = await fetch(`${espnSeason(SEASON)}/leagues/${BWP_LEAGUE}?view=kona_player_info`, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...espnCookie(), 'x-fantasy-filter': JSON.stringify(filter) } });
  if (!res.ok) throw new Error(`HTTP ${res.status}${res.status === 401 || res.status === 403 ? ' (Liga privat? ESPN_S2/SWID prüfen)' : ''}`);
  return (await res.json()).players || [];
}

(async () => {
  const rows = (await fetchPlayers()).map(x => x.player || x);
  const players = rows.map(p => {
    if (!p.fullName || !POS[p.defaultPositionId]) return null;
    const weeklyPoints = {};
    (p.stats || []).filter(s => s.statSourceId === 0 && s.statSplitTypeId === 1 && s.seasonId === SEASON && Object.keys(s.stats || {}).length)
      .sort((a, b) => a.scoringPeriodId - b.scoringPeriodId).forEach(s => { weeklyPoints[s.scoringPeriodId] = r1(s.appliedTotal || 0); });
    const vals = Object.values(weeklyPoints), total = vals.reduce((a, b) => a + b, 0);
    return vals.length ? { name: p.fullName, team: TEAM[p.proTeamId] || 'FA', pos: POS[p.defaultPositionId], weeklyPoints, gamesPlayed: vals.length, totalPoints: r1(total), avgPoints: r1(total / vals.length) } : null;
  }).filter(Boolean).sort((a, b) => b.totalPoints - a.totalPoints);

  if (!players.length) { console.log(`Saison ${SEASON}: noch keine Spiele, Datei bleibt.`); return; }
  if (rows.length < 400) throw new Error(`nur ${rows.length} Spieler von ESPN, nichts geschrieben`);
  const body = JSON.stringify({ season: SEASON, players });
  if (fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8').includes(body)) { console.log(`${players.length} Spieler, unverändert.`); return; }
  fs.writeFileSync(OUT, `// ============================================================
//  PLAYER_SEASON_STATS — echte Punkte je Woche (Liga-Scoring)
// ============================================================
//  AUTO-GENERIERT von scripts/sync-espn-player-stats.js, zuletzt geändert
//  ${new Date().toISOString()}. Alle Spieler, auch freie. Nur Wochen mit
//  Einsatz: Bye und Ausfall zählen nicht als Spiel.
// ============================================================

const PLAYER_SEASON_STATS = ${body};
`, 'utf8');
  console.log(`${players.length} Spieler geschrieben (Saison ${SEASON}).`);
})().catch(e => { console.error('❌ ESPN Player Stats:', e.message); process.exit(1); });
