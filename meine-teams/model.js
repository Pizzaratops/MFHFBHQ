// ============================================================
//  Meine Teams — Rechenlogik (läuft im Browser und in Node)
// ============================================================
//  Macht aus den Datendateien des Hubs zwei Listen je Person: die
//  NFL-Teams, die noch in den Playoffs sind, und die NBA-Teams. Dazu je
//  Team, wer in welcher Nacht spielt: ich gegen den Gegner.
//  Prüfen: node meine-teams/check.js (mit den echten Daten im Repo)
// ============================================================

(function (root, make) {
  if (typeof module !== 'undefined' && module.exports) module.exports = make();
  else { root.MFHFB = root.MFHFB || {}; root.MFHFB.meineTeams = make(); }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const HOUR = 3600000, DAY = 24 * HOUR;

  // Wer sieht was? key = owner im Status Report. nba: Team-ID je Liga.
  const PEOPLE = [
    { key: 'Bear Down', emoji: '🐻', slug: 'bear-down', bwp: 'bear-witch-project', dope: 'milchreis',
      nba: { tthq: 1, funkytown: 1, bbc: 2, worldcup: 1, nbafo: ['PHI', 'UT'], usm: true } },
    { key: 'TeamBeermode', emoji: '🍺', slug: 'teambeermode', bwp: 'team-beermode', dope: 'teambeermode',
      nba: { bbc: 12 } },
  ];

  const FOODBALL = '91260355';
  const SHORT = { 'Dynasty of Pretend Experts (real)': 'DOPE' };
  const TAG = { 1: 'F', 2: 'HF', 3: 'VF', 4: 'AF' };
  const ROUND = { 1: 'Finale', 2: 'Halbfinale', 3: 'Viertelfinale', 4: 'Achtelfinale' };

  // ---------- Namen ----------
  const ABBR = { PHX: 'PHO', NOP: 'NOR', UTAH: 'UTA', UT: 'UTA', GS: 'GSW', NY: 'NYK', SA: 'SAS', BRK: 'BKN' };
  const nbaClub = x => (x === 'WSH' ? 'WAS' : ABBR[x] || x);
  const nflClub = x => (x === 'WAS' ? 'WSH' : x === 'LA' ? 'LAR' : x);
  const NICK = Object.fromEntries('Hawks ATL Nets BKN Celtics BOS Hornets CHA Bulls CHI Cavaliers CLE Mavericks DAL Nuggets DEN Pistons DET Warriors GSW Rockets HOU Pacers IND Clippers LAC Lakers LAL Grizzlies MEM Heat MIA Bucks MIL Timberwolves MIN Pelicans NOR Knicks NYK Thunder OKC Magic ORL 76ers PHI Suns PHO Blazers POR Kings SAC Spurs SAS Raptors TOR Jazz UTA Wizards WAS'.match(/\S+ \S+/g).map(x => x.split(' ')));
  const plain = n => String(n).normalize('NFD').replace(/[\u0300-\u036f.'’]/g, '').replace(/ (Jr|Sr|II|III|IV)$/i, '').toLowerCase();
  const slim = r => String(r || '').replace(/-0$/, '');

  // ---------- Wer spielt wann ----------
  // Eine „Nacht“ trägt das Datum in den USA. Sie wechselt um 10 Uhr morgens
  // hiesiger Zeit: Um 1 Uhr nachts läuft noch der Abend von gestern.
  const isoDay = (ms, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
  const nightOf = (now, tz) => isoDay(now - 10 * HOUR, tz);
  const addDays = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * DAY).toISOString().slice(0, 10);
  // Uhrzeit in New York → Zeitpunkt (Sommer- und Winterzeit)
  function fromNewYork(day, time) {
    const utc = Date.parse(`${day}T${time}:00Z`);
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(utc).map(x => [x.type, x.value]));
    return utc + (utc - Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute));
  }
  // games[Nacht][Team] = { vs, home, at }
  function nflGames(MA) {
    const out = {};
    Object.values((MA && MA.schedule) || {}).flat().forEach(g => {
      if (!g.day) return;
      const at = fromNewYork(g.day, g.time || '13:00'), d = out[g.day] = out[g.day] || {}, h = nflClub(g.home), a = nflClub(g.away);
      d[h] = { vs: a, home: true, at }; d[a] = { vs: h, home: false, at };
    });
    return out;
  }
  function nbaGames(S) {
    const out = {}, day = {};
    Object.entries((S && S.spDate) || {}).forEach(([sp, iso]) => { day[sp] = isoDay(Date.parse(iso), 'America/New_York'); });
    Object.entries((S && S.byTeam) || {}).forEach(([team, plays]) => Object.entries(plays).forEach(([sp, [vs, home]]) => {
      if (day[sp]) (out[day[sp]] = out[day[sp]] || {})[nbaClub(team)] = { vs: nbaClub(vs), home: !!home, at: null };
    }));
    return out;
  }
  // Spieler: { name, team, q } — q = fraglich. Wer sicher fehlt, ist nicht dabei.
  const OUT_NFL = ['O', 'D', 'IR', 'SUSP', 'PUP', 'NFI'];
  const nflSquad = list => (list || []).filter(p => p.isStarter && !OUT_NFL.includes(p.status)).map(p => ({ name: p.name, team: nflClub(p.nfl), q: p.status === 'Q' }));
  const nflTuples = list => (list || []).map(([name, pos, nfl, status]) => ({ name, pos, nfl, status, isStarter: true }));
  const nbaSquad = (list, hurt) => (list || []).filter(p => p.inj !== 'OUT' && p.status !== 'IR' && p.slot !== 'IR' && !['OUT', 'OFS'].includes(hurt[plain(p.name)]))
    .map(p => ({ name: p.name, team: nbaClub(p.team), q: !!(p.inj || hurt[plain(p.name)]) }));
  const playing = (squad, games, night) => (squad || []).filter(p => games[night] && games[night][p.team]).map(p => ({ ...p, game: games[night][p.team] }))
    .sort((a, b) => (a.game.at || 0) - (b.game.at || 0));

  // ---------- NFL ----------
  function lineupCheck(check, teamId) { // Foodball: dort gilt die Tabelle des Hubs, nicht die von ESPN
    const i = check && Array.isArray(check.teams) ? check.teams.indexOf(teamId) : -1;
    if (i < 0 || !check.round) return null;
    const left = Number(Object.keys(ROUND).find(k => ROUND[k] === check.round)) || null;
    return left === 1 && i > 1 ? { state: 'p3', round: 'Spiel um Platz 3', week: check.week } : { state: 'drin', round: check.round, left, week: check.week };
  }
  function nfl(person, D) {
    const rows = [], done = [];
    ((D.report && D.report.leagues) || []).filter(l => l.owner === person.key).forEach(l => {
      const id = l.id.split('-').pop(), starters = (l.players || []).filter(p => p.isStarter), out = starters.filter(p => p.flag);
      const proj = starters.reduce((s, p) => s + (p.projPoints || 0), 0);
      const row = {
        id: l.id, sport: 'nfl', name: SHORT[l.leagueName] || l.leagueName.trim() + (l.platform === 'sleeper' && l.leagueName.trim() === 'Foodball' ? ' (Sleeper)' : ''), team: (l.teamName || '').trim(), record: slim(l.record),
        proj: proj > 5 ? proj : null, out: out.map(p => p.name), mine: nflSquad(l.players), theirs: null, stale: !!l.stale,
        url: l.platform === 'espn' ? `https://fantasy.espn.com/football/league?leagueId=${id}` : `https://sleeper.com/leagues/${id}/matchup`,
      };
      let po = l.po;
      if (id === FOODBALL) {
        const c = lineupCheck(D.bwpCheck, person.bwp);
        if (D.bwpCheck && D.bwpCheck.round) po = c ? { ...(po && po.state === c.state ? po : {}), ...c } : { state: 'raus' };
        const g = c && (((D.bwpSchedule || {})[D.bwpCheck.season] || {})[c.week] || []).find(x => x.home === person.bwp || x.away === person.bwp);
        const foe = g && (g.home === person.bwp ? g.away : g.home);
        if (foe) { po.opp = ((D.bwpTeams || []).find(t => t.id === foe) || {}).name || po.opp; row.theirs = nflSquad((D.bwpRosters || {})[foe]); }
        row.url = '../#/bwp';
      } else if (id === '1312799736218017792') row.url = '../#/dope';
      if (l.out) { done.push({ name: row.name, why: typeof l.out === 'number' ? `raus in Woche ${l.out}` : 'raus', rank: l.rank || null }); return; }
      if (po === undefined) { // Stand vor dem ersten Lauf mit Playoff-Daten: nur, wer mehr gewonnen als verloren hat
        const [w, v] = String(l.record).split('-').map(Number);
        if (w > v) rows.push({ ...row, tag: 'PO', sub: `Bilanz ${row.record}`, sort: 5 });
        return;
      }
      if (!po || po.idle) return;
      if (po.state === 'raus') { done.push({ name: row.name, why: 'raus', rank: null }); return; }
      if (po.oppStarters && !row.theirs) row.theirs = nflSquad(nflTuples(po.oppStarters));
      const tag = po.state === 'sieg' ? '1.' : po.state === 'p3' ? 'P3' : po.state === 'guillotine' ? '✓' : TAG[po.left] || 'PO';
      const sub = po.state === 'sieg' ? 'Champion!' : po.state === 'guillotine' ? `Noch dabei${po.alive ? `, ${po.alive} von ${po.of} übrig` : ''}` : po.state === 'bye' ? 'Freilos' : po.opp ? `gegen ${po.opp}` : 'Gegner steht noch nicht fest';
      rows.push({ ...row, po, tag, sub, round: po.round || null, rival: po.opp || null, solo: po.state === 'guillotine' ? 'Guillotine: Alle gegen alle, kein einzelner Gegner.' : po.state === 'sieg' ? 'Saison gewonnen.' : null,
        sleeper: po.rid && po.orid ? { league: id, week: po.week, me: po.rid, opp: po.orid } : null,
        sort: { sieg: 0, drin: 1, bye: 1, guillotine: 3, p3: 4 }[po.state] + (row.name === 'DOPE' ? -0.5 : 0) });
    });
    rows.sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name));
    const check = D.dopeCheck || D.bwpCheck || {};
    const inRace = rows.filter(r => r.po && ['drin', 'bye'].includes(r.po.state) && r.po.left);
    return { rows, done, week: (inRace[0] && inRace[0].po.week) || check.week || null, left: inRace.length ? Math.min(...inRace.map(r => r.po.left)) : null, kick: check.main || null };
  }

  // ---------- NBA ----------
  const rate = ([w, l, t]) => (w + (t || 0) / 2) / Math.max(1, w + l + (t || 0));
  const recOf = r => String(r).split('-').map(Number);
  const other = (g, me) => (g.home === me ? g.away : g.home);
  function category(key, name, me, W, rosters, names, hurt, url) { // Tabelle zählt nach Kategorien
    const sum = {}, add = (t, a, b, c) => { const s = sum[t] = sum[t] || [0, 0, 0]; s[0] += a; s[1] += b; s[2] += c; };
    Object.entries(W.matchups).forEach(([n, list]) => { if (+n < W.current) list.forEach(g => { add(g.home, g.hw, g.hl, g.ht); add(g.away, g.hl, g.hw, g.ht); }); });
    const mine = sum[me], g = (W.matchups[W.current] || []).find(x => x.home === me || x.away === me);
    return nbaRow(key, name, {
      rank: mine ? 1 + Object.values(sum).filter(s => rate(s) > rate(mine)).length : null, of: names.length, record: mine ? slim(mine.join('-')) : 'Saisonstart',
      score: g ? (g.home === me ? [g.hw, g.hl] : [g.hl, g.hw]) : null, unit: 'Kategorien', rival: g ? nameOf(names, other(g, me)) : null,
      mine: nbaSquad(rosters[me], hurt), theirs: g ? nbaSquad(rosters[other(g, me)], hurt) : null, url,
    });
  }
  const nameOf = (names, id) => String((names.find(n => n.id === id) || {}).name || '').trim() || null;
  const nbaRow = (id, name, o) => ({ id, sport: 'nba', name, tag: o.rank ? `${o.rank}.` : '–', sub: [o.record, o.asOf ? `Stand ${o.asOf}` : o.rival ? `gegen ${o.rival}` : null].filter(Boolean).join(' · '), ...o });

  function nba(person, D) {
    const rows = [], mine = person.nba, hurt = {}, failed = [];
    Object.entries((D.injuries && D.injuries.players) || {}).forEach(([n, x]) => { hurt[plain(n)] = x[2]; });
    const add = (name, fn) => { try { const r = fn(); rows.push(...(Array.isArray(r) ? r : [r])); } catch (e) { failed.push(name); } };
    if (mine.tthq) add('Taco Tuesday', () => category('tthq', 'Taco Tuesday', mine.tthq, D.tthqWeek, D.tthqRosters, D.tthqTeams, hurt, '../#/tthq'));
    if (mine.funkytown) add('Funkytown', () => category('funkytown', 'Funkytown', mine.funkytown, D.funkyWeek, D.funkyRosters, D.funkyTeams, hurt, '../#/funkytown'));
    if (mine.bbc) add('Banana Boat', () => {
      const me = D.bbcTeams.find(t => t.id === mine.bbc), I = D.bbcInfo, g = I.matchups.find(x => x.p === I.currentPeriod && (x.home === me.id || x.away === me.id));
      return nbaRow('bbc', 'Banana Boat Crew', { rank: me.seed, of: D.bbcTeams.length, record: slim(me.record), score: g ? (g.home === me.id ? [g.hp, g.ap] : [g.ap, g.hp]) : null, unit: 'Punkte',
        rival: g ? nameOf(D.bbcTeams, other(g, me.id)) : null, mine: nbaSquad(D.bbcRosters[me.id], hurt), theirs: g ? nbaSquad(D.bbcRosters[other(g, me.id)], hurt) : null, url: '../#/bbc' });
    });
    if (mine.worldcup) add('World Cup', () => {
      const T = D.wcTeams, me = T.find(t => t.id === mine.worldcup), W = D.wcWeek, g = (W.matchups[W.current] || []).find(x => x.home === me.id || x.away === me.id);
      return nbaRow('worldcup', 'World Cup', { rank: 1 + T.filter(t => rate(recOf(t.record)) > rate(recOf(me.record))).length, of: T.length, record: slim(me.record), score: g ? (g.home === me.id ? [g.hw, g.hl] : [g.hl, g.hw]) : null, unit: 'Kategorien',
        rival: g ? nameOf(T, other(g, me.id)) : null, mine: nbaSquad(D.wcRosters[me.id], hurt), theirs: g ? nbaSquad(D.wcRosters[other(g, me.id)], hurt) : null, url: '../#/worldcup' });
    });
    if (mine.nbafo) add('NBA Front Office', () => {
      const F = D.nbafo, club = {}, day = String(F.updated), asOf = `${day.slice(8, 10)}.${day.slice(5, 7)}.`;
      Object.entries(D.nbaRosters.teams).forEach(([t, list]) => list.forEach(p => { club[plain(p.n)] = t; }));
      return mine.nbafo.map(abbr => {
        const s = F.standings.find(x => x.abbr === abbr);
        return nbaRow('nbafo-' + abbr, 'NBAFO ' + s.name.split(' ').pop(), { rank: s.rank, of: F.standings.length, record: slim(s.record), asOf, solo: `Jede Woche alle gegen alle, kein einzelner Gegner. Kader vom ${asOf}`,
          mine: nbaSquad(F.rosters[abbr].filter(p => p.status === 'ACTIVE').map(p => ({ name: p.name, team: club[plain(p.name)] })), hurt), url: 'https://pizzaratops.github.io/NBA-Front-Office/' });
      });
    });
    if (mine.usm) add('US-Manager', () => {
      const U = D.usm, squad = U.players.map(p => ({ name: p.name.split(', ').reverse().join(' '), team: NICK[p.team.split(' ').pop()] }));
      return nbaRow('usm', 'US-Manager', { rank: U.me.rank, of: U.managers, record: `${Math.round(U.me.pts).toLocaleString('de-DE')} Punkte`, solo: 'Gesamtwertung, kein einzelner Gegner.', mine: nbaSquad(squad, hurt), url: '../#/usm' });
    });
    return { rows, failed };
  }

  // Die nächsten Nächte eines Teams mit Anzahl je Seite: [{ night, me, opp }]
  const nights = (row, games, first, n = 7) => Array.from({ length: n }, (_, i) => addDays(first, i)).map(night => ({ night, me: playing(row.mine, games, night), opp: row.theirs ? playing(row.theirs, games, night) : null }))
    .filter((x, i) => i === 0 || x.me.length || (x.opp && x.opp.length));

  return { PEOPLE, ROUND, nfl, nba, nights, nightOf, addDays, nflGames, nbaGames, fromNewYork, playing };
});
