// Vorbereitung Saisonwechsel Basketball (23.12.2026): nur Aufbau und Endplätze, keine Namen von Managern
const B = 'https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons', C = process.env.ESPN_S2 ? { cookie: `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` } : {};
const get = async (u, h = {}) => { const r = await fetch(u, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...h } }).catch(e => ({ status: 0, ok: false, e: e.message })); let j = null; try { j = r.ok ? await r.json() : null; } catch (e) { /* leer */ } return [r.status, j]; };
const show = (l, v) => console.log(l, JSON.stringify(v));
for (const [lg, id] of [['tthq', 44361109], ['funkytown', 15679], ['bbc', 1761634032]]) {
  for (const y of [2026, 2027, 2028]) {
    const [s, d] = await get(`${B}/${y}/segments/0/leagues/${id}?view=mTeam&view=mSettings&view=mStatus&view=mDraftDetail&view=mRoster`, C);
    console.log(`\n== ${lg} ${y}: HTTP ${s}`);
    if (!d) continue;
    show('ränge', (d.teams || []).map(t => [t.id, t.rankCalculatedFinal, t.playoffSeed, (t.record && t.record.overall ? `${t.record.overall.wins}-${t.record.overall.losses}-${t.record.overall.ties}` : ''), ((t.roster || {}).entries || []).length, ((t.draftStrategy || {}).keeperPlayerIds || []).length]));
    const st = d.status || {}; show('status', { act: st.activatedDate && new Date(st.activatedDate).toISOString(), active: st.isActive, exp: st.isExpired, cur: st.currentMatchupPeriod, first: st.firstScoringPeriod, final: st.finalScoringPeriod, latest: st.latestScoringPeriod, upd: st.standingsUpdateDate && new Date(st.standingsUpdateDate).toISOString() });
    const ds = (d.settings || {}).draftSettings || {}; show('draft', { ...ds, date: ds.date && new Date(ds.date).toISOString(), keeperDeadlineDate: ds.keeperDeadlineDate && new Date(ds.keeperDeadlineDate).toISOString() });
    const dd = d.draftDetail || {}; show('detail', { drafted: dd.drafted, prog: dd.inProgress, done: dd.completeDate && new Date(dd.completeDate).toISOString(), n: (dd.picks || []).length, keeper: (dd.picks || []).filter(p => p.keeper).length, erster: (dd.picks || [])[0] });
  }
}
for (const u of ['https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/seasons/2026/draft/rounds?limit=5', 'https://site.web.api.espn.com/apis/site/v2/sports/basketball/nba/draft?season=2026', 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/draft?season=2026', 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/seasons/2027/draft']) {
  const [s, d] = await get(u); console.log(`\n== ${u}: ${s}`); console.log(JSON.stringify(d).slice(0, 2200));
}
