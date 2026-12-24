// ============================================================
//  Playoff-Stand eines Teams (Status Report → Seite „Meine Teams“)
// ============================================================
//  Reine Rechenlogik ohne Netz, damit sie sich mit
//  `node meine-teams/check.js` prüfen lässt.
//
//  Ergebnis `po` je Liga (null = es laufen keine Playoffs):
//    { week, state, round, left, opp, oppRecord, oppStarters, rid, orid, alive, of }
//    state: 'drin' (Titelrennen) · 'p3' (Spiel um Platz 3) · 'sieg' (Champion) ·
//           'raus' · 'bye' (Freilos) · 'guillotine' (noch dabei, kein Gegner)
//    left:  Siege bis zum Titel (Finale = 1)
//    oppStarters: [Name, Pos, NFL-Team, Status] – nur wenn die Liga bei der
//                 Plattform öffentlich ist. Kader aus privaten Ligen von
//                 Leuten, die hier nicht mitmachen, landen nicht im Repo.
//    rid / orid: Sleeper-Roster-IDs (für die Live-Punkte im Browser)
// ============================================================

const ROUND = { 1: 'Finale', 2: 'Halbfinale', 3: 'Viertelfinale', 4: 'Achtelfinale' };
const roundName = left => ROUND[left] || 'Playoffs';

// data: ESPN-Antwort mit mTeam + mMatchupScore + mRoster + mSettings
function espnPlayoffs(data, myId, mapPlayer) {
  const teams = data.teams || [], me = teams.find(t => t.id === myId);
  const week = Number(data.scoringPeriodId) || 0, sched = (data.settings && data.settings.scheduleSettings) || {};
  // Guillotine: jede Woche fliegt ein Team, es gibt keinen Turnierbaum
  if (teams.some(t => t.eliminated)) {
    const alive = teams.filter(t => !t.eliminated).length;
    return { week, state: me && me.eliminated ? 'raus' : alive === 1 ? 'sieg' : 'guillotine', alive, of: teams.length };
  }
  const bracket = (data.schedule || []).filter(m => m.playoffTierType === 'WINNERS_BRACKET');
  const start = Number(sched.matchupPeriodCount) + 1, size = Number(sched.playoffTeamCount);
  const period = Number(data.status && data.status.currentMatchupPeriod) || week;
  if (!bracket.length || !start || !size || period < start) return null;
  const last = start + Math.ceil(Math.log2(size)) - 1; // Endspiel-Woche
  const sideOf = m => (m.home && m.home.teamId === myId ? 'home' : m.away && m.away.teamId === myId ? 'away' : null);
  const mine = bracket.filter(sideOf).sort((a, b) => a.matchupPeriodId - b.matchupPeriodId).pop();
  if (!mine) return { week, state: 'raus' };
  const side = sideOf(mine), other = mine[side === 'home' ? 'away' : 'home'], left = last - mine.matchupPeriodId + 1;
  const decided = mine.winner === 'HOME' || mine.winner === 'AWAY', won = mine.winner === side.toUpperCase();
  if (decided && !won) return { week, state: 'raus' };
  if (decided && left <= 1) return { week, state: 'sieg' };
  if (!other || other.teamId == null) return { week, state: 'bye', round: roundName(left), left };
  // Runde gewonnen, der nächste Gegner steht noch nicht im Plan
  if (decided) return { week, state: 'drin', round: roundName(left - 1), left: left - 1, opp: null };
  const foe = teams.find(t => t.id === other.teamId) || {}, o = (foe.record && foe.record.overall) || {};
  const po = { week, state: 'drin', round: roundName(left), left, opp: String(foe.name || '').trim() || null, oppRecord: o.wins == null ? null : `${o.wins}-${o.losses}-${o.ties || 0}` };
  if (data.settings.isPublic === true && mapPlayer) po.oppStarters = squad(((foe.roster && foe.roster.entries) || []).map(mapPlayer));
  return po;
}

// bracket: Sleeper winners_bracket · names: { roster_id: Teamname } · starters: roster_id → [Spieler]
function sleeperPlayoffs(bracket, week, myId, names, records, starters) {
  if (!Array.isArray(bracket) || !bracket.length) return null;
  const last = Math.max(...bracket.map(g => g.r));
  const mine = bracket.filter(g => g.t1 === myId || g.t2 === myId).sort((a, b) => a.r - b.r).pop();
  if (!mine) return { week, state: 'raus' };
  if (mine.p && mine.p > 3) return { week, state: 'raus' };
  const left = last - mine.r + 1, orid = mine.t1 === myId ? mine.t2 : mine.t1;
  if (mine.w != null) {
    if (mine.w !== myId || mine.p === 3) return { week, state: 'raus' };
    if (mine.p === 1) return { week, state: 'sieg' };
    return { week, state: 'drin', round: roundName(left - 1), left: left - 1, opp: null, rid: myId };
  }
  const base = mine.p === 3 ? { week, state: 'p3', round: 'Spiel um Platz 3' } : { week, state: 'drin', round: roundName(left), left };
  if (orid == null) return { ...base, opp: null, rid: myId };
  return { ...base, opp: names[orid] || null, oppRecord: records[orid] || null, oppStarters: squad(starters(orid)), rid: myId, orid };
}

const squad = players => (players || []).filter(p => p && p.isStarter).map(p => [p.name, p.pos, p.nfl, p.status || null]);

module.exports = { espnPlayoffs, sleeperPlayoffs };
