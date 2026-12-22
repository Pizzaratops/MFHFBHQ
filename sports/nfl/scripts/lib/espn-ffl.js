// ============================================================
//  ESPN Fantasy Football — gemeinsame Bausteine der Sync-Skripte
// ============================================================
const espnSeason = y => `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${y}/segments/0`;
const BWP_LEAGUE = 91260355;

// Private Ligen brauchen die beiden Cookies aus den GitHub-Secrets
const espnCookie = () => (process.env.ESPN_S2 && process.env.SWID ? { Cookie: `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` } : {});

// proTeamId → Kürzel
const TEAM = {
  0: 'FA', 1: 'ATL', 2: 'BUF', 3: 'CHI', 4: 'CIN', 5: 'CLE', 6: 'DAL', 7: 'DEN', 8: 'DET', 9: 'GB', 10: 'TEN', 11: 'IND', 12: 'KC', 13: 'LV', 14: 'LAR',
  15: 'MIA', 16: 'MIN', 17: 'NE', 18: 'NO', 19: 'NYG', 20: 'NYJ', 21: 'PHI', 22: 'ARI', 23: 'PIT', 24: 'LAC', 25: 'SF', 26: 'SEA', 27: 'TB', 28: 'WSH',
  29: 'CAR', 30: 'JAX', 33: 'BAL', 34: 'HOU',
};

// ESPN-statId → Sleeper-Feld (nur was QB/RB/WR/TE betrifft)
const STAT = { 3: 'pass_yd', 4: 'pass_td', 19: 'pass_2pt', 20: 'pass_int', 24: 'rush_yd', 25: 'rush_td', 26: 'rush_2pt', 42: 'rec_yd', 43: 'rec_td', 44: 'rec_2pt', 53: 'rec', 63: 'fum_rec_td', 72: 'fum_lost' };

// Scoring der Foodball-Liga aus den ESPN-Einstellungen, in Sleeper-Feldern
async function bwpScoring(getJson, season) {
  const d = await getJson(`${espnSeason(season)}/leagues/${BWP_LEAGUE}?view=mSettings`, espnCookie());
  const out = {};
  d.settings.scoringSettings.scoringItems.forEach(i => { if (STAT[i.statId]) out[STAT[i.statId]] = i.points; });
  if (!out.rec_yd || !out.pass_yd) throw new Error('ESPN-Scoring unvollständig');
  return out;
}

module.exports = { espnSeason, espnCookie, bwpScoring, TEAM, STAT, BWP_LEAGUE };
