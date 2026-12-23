// ============================================================
//  FIRST DOWN — NFL-Teamprofile für „Spiele der Woche“ (26.11.2026)
// ============================================================
//  Quellen (frei):
//   - nflverse play-by-play {season}  (EPA, Run/Pass, Down/Distance,
//     Shotgun, Air Yards, Lauf-Richtung/-Lücke, Sacks, INTs)
//   - FTN charting {season} via nflverse (Play-Action, Screen,
//     Pass Rusher, Box) — CC-BY-SA 4.0, Nennung „FTN Data via nflverse“
//   - nflverse schedules/games.csv (Spielplan, Ergebnisse, Head Coaches)
//   - nflverse teams_colors_logos.csv (nur Name + Farben, keine Logos)
//  Ausgabe: first-down/data/nfl-week.js (FD_NFL)
//   - teams/league/games: NFL-Woche und Quiz (seit 26.11.2026)
//   - liga: Zahlen für „NFL aktuell“ auf den Lernseiten (liga.js, seit 23.12.2026)
//  Ohne npm-Dependencies. Lokal testbar mit LOCAL_DIR=/pfad (pbp.csv.gz,
//  ftn.csv, games.csv, teams.csv).
// ============================================================
const https = require('https');
const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const SEASON = +(process.env.SEASON || new Date().getFullYear() - (new Date().getMonth() < 2 ? 1 : 0));
const REL = 'https://github.com/nflverse/nflverse-data/releases/download';
const URLS = {
  pbp: `${REL}/pbp/play_by_play_${SEASON}.csv.gz`,
  ftn: `${REL}/ftn_charting/ftn_charting_${SEASON}.csv`,
  games: `${REL}/schedules/games.csv`,
  teams: `${REL}/teams/teams_colors_logos.csv`,
};
const LOCAL = { pbp: 'pbp.csv.gz', ftn: 'ftn.csv', games: 'games.csv', teams: 'teams.csv' };
const OUT = path.join(__dirname, '../../../first-down/data/nfl-week.js');

function getBuf(url, n = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'mfhfb-hq-bot' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && n < 5) { res.resume(); return getBuf(res.headers.location, n + 1).then(resolve, reject); }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error(`HTTP ${res.statusCode} für ${url}`)); }
      const chunks = []; res.on('data', c => chunks.push(c)); res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}
async function load(key) {
  if (process.env.LOCAL_DIR) return fs.readFileSync(path.join(process.env.LOCAL_DIR, LOCAL[key]));
  let last;
  for (let i = 0; i < 4; i++) { try { return await getBuf(URLS[key]); } catch (e) { last = e; await new Promise(r => setTimeout(r, [2000, 5000, 10000, 0][i])); } }
  throw last;
}

// CSV zeilenweise, nur benötigte Spalten (spart Speicher bei 370 Spalten)
function splitLine(line) {
  if (line.indexOf('"') < 0) return line.split(',');
  const out = []; let f = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c;
  }
  out.push(f); return out;
}
function readCsv(text, cols) {
  const lines = text.split(/\r?\n/);
  const head = splitLine(lines[0]);
  const idx = cols.map(c => head.indexOf(c));
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i]) continue;
    const r = splitLine(lines[i]), o = {};
    cols.forEach((c, k) => { o[c] = idx[k] >= 0 ? r[idx[k]] : ''; });
    rows.push(o);
  }
  return rows;
}
const num = v => (v === '' || v === 'NA' || v == null ? null : +v);
const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null;
const r4 = v => v == null || isNaN(v) ? null : Math.round(v * 10000) / 10000; // vier Stellen: Die Seiten zeigen ganze Prozent, bei drei Stellen würde doppelt gerundet

(async () => {
  // Von März bis Anfang September gibt es für die neue Saison noch keine Daten: alte Datei behalten, nicht als Fehler melden
  const pbpBuf = await load('pbp').catch(e => { if (/HTTP 404/.test(e.message)) { console.log(`Noch keine Play-by-Play-Daten für ${SEASON}: Datei bleibt unverändert.`); process.exit(0); } throw e; });
  const [ftnBuf, gamesBuf, teamsBuf] = await Promise.all([load('ftn').catch(e => { console.warn('FTN fehlt:', e.message); return Buffer.from(''); }), load('games'), load('teams')]);
  const pbp = readCsv(zlib.gunzipSync(pbpBuf).toString('utf8'), ['game_id', 'play_id', 'season_type', 'week', 'game_date', 'posteam', 'defteam', 'down', 'ydstogo', 'play_type', 'pass', 'rush', 'sack', 'interception', 'epa', 'success', 'wp', 'shotgun', 'air_yards', 'run_location', 'run_gap', 'two_point_attempt', 'qb_spike', 'qb_kneel',
    'yards_gained', 'yards_after_catch', 'complete_pass', 'third_down_converted', 'third_down_failed', 'fourth_down_converted', 'fourth_down_failed', 'rushing_yards', 'receiving_yards', 'passing_yards',
    ...['passer', 'receiver', 'rusher', 'interception', 'sack', 'half_sack_1', 'half_sack_2', 'pass_defense_1', 'pass_defense_2'].flatMap(k => [k + '_player_id', k + '_player_name'])]);
  let ftnRows = [];
  try { ftnRows = readCsv(ftnBuf.toString('utf8'), ['nflverse_game_id', 'nflverse_play_id', 'week', 'is_play_action', 'is_screen_pass', 'n_pass_rushers', 'n_defense_box', 'n_offense_backfield', 'qb_location', 'is_motion', 'read_thrown']); } catch (e) { console.warn('FTN fehlt:', e.message); }
  const ftn = new Map(ftnRows.map(r => [r.nflverse_game_id + '|' + r.nflverse_play_id, r]));
  const games = readCsv(gamesBuf.toString('utf8'), ['game_id', 'season', 'game_type', 'week', 'gameday', 'gametime', 'away_team', 'home_team', 'away_score', 'home_score', 'away_coach', 'home_coach', 'stadium', 'roof']).filter(g => +g.season === SEASON);
  const teamsMeta = readCsv(teamsBuf.toString('utf8'), ['team_abbr', 'team_name', 'team_nick', 'team_color', 'team_color2', 'team_conf', 'team_division']);

  const T = {};
  const team = k => (T[k] = T[k] || { o: { sit: { normal: [0, 0], short: [0, 0], long: [0, 0] }, runIn: 0, runOut: 0, ucIn: 0, inAll: 0, gunRun: 0, runs: 0, dropbacks: 0, sacks: 0, ints: 0, att: 0, pa: 0, screen: 0, ftnAtt: 0, depth: { quick: 0, mid: 0, deep: 0 }, epaRun: [], epaPass: [], sucRun: [], sucPass: [] },
    d: { epaRun: [], epaPass: [], dropbacks: 0, sacks: 0, ftnDb: 0, blitz: 0, ftnPlays: 0, box8: 0 } });
  const L = { epaRun: [], epaPass: [], sacks: 0, dropbacks: 0, ints: 0, att: 0, runs: 0, plays: 0, pass: 0, blitz: 0, ftnDb: 0, box8: 0, ftnPlays: 0, pa: 0, screen: 0, ftnAtt: 0 };
  // Zahlen für die Lernseiten: X[Schlüssel][Team] = [Summe, Anzahl], '*' = ganze Liga. PL: Saisonsummen je Spieler (nur Regular Season)
  const X = {}, PL = {}, played = {}, yes = v => v === 'TRUE' || v === '1';
  const add = (key, k, v) => { const m = X[key] = X[key] || {}; for (const t of [k, '*']) { const a = m[t] = m[t] || [0, 0]; a[0] += +v; a[1]++; } };
  const credit = (key, p, who, v, side) => { const id = p[who + '_player_id']; if (p.season_type !== 'REG' || !id || id === 'NA' || !v) return; const m = PL[key] = PL[key] || {}, a = m[id] = m[id] || { v: 0 }; a.v += v; a.name = p[who + '_player_name']; a.team = p[side]; };
  let asof = '';
  for (const p of pbp) {
    if (p.season_type !== 'REG' && p.season_type !== 'POST') continue;
    // Wie in der offiziellen Statistik: alle Spielzüge, auch Garbage Time, Knien und Scrambles
    if (p.posteam && p.posteam !== 'NA' && p.two_point_attempt !== '1') {
      for (const t of [p.posteam, p.defteam]) if (t && t !== 'NA') (played[t] = played[t] || new Set()).add(p.game_id);
      if (num(p.rushing_yards) != null) add('rushYds', p.posteam, p.rushing_yards);
      if (p.third_down_converted === '1' || p.third_down_failed === '1') { add('third', p.defteam, p.third_down_converted); if (+p.ydstogo >= 4 && +p.ydstogo <= 6) add('third46', p.posteam, p.third_down_converted); }
      credit('pass', p, 'passer', num(p.passing_yards), 'posteam'); credit('rush', p, 'rusher', num(p.rushing_yards), 'posteam'); credit('rec', p, 'receiver', num(p.receiving_yards), 'posteam');
      if (p.interception === '1') { add('int', p.defteam, 1); credit('ints', p, 'interception', 1, 'defteam'); }
      if (p.sack === '1') { credit('sacks', p, 'sack', 1, 'defteam'); credit('sacks', p, 'half_sack_1', 0.5, 'defteam'); credit('sacks', p, 'half_sack_2', 0.5, 'defteam'); }
      credit('pd', p, 'pass_defense_1', 1, 'defteam'); credit('pd', p, 'pass_defense_2', 1, 'defteam');
    }
    const isPass = p.pass === '1', isRun = p.rush === '1' && !isPass;
    if (!isPass && !isRun) continue;
    if (p.two_point_attempt === '1' || p.qb_spike === '1' || p.qb_kneel === '1') continue;
    const down = num(p.down), togo = num(p.ydstogo), wp = num(p.wp), epa = num(p.epa), air = num(p.air_yards);
    if (isRun && down >= 3 && togo <= 2) { const ok = p.third_down_converted === '1' || p.fourth_down_converted === '1'; if (ok || p.third_down_failed === '1' || p.fourth_down_failed === '1') add('short', p.posteam, ok); }
    if (isRun && p.run_gap === 'end') add('wide', p.posteam, num(p.yards_gained) || 0);
    if (isPass && p.sack !== '1' && air != null) {
      const got = p.complete_pass === '1';
      add('compD', p.defteam, got); if (air >= 20) add('deepD', p.defteam, got);
      if (got && num(p.yards_after_catch) != null) add('yac', p.posteam, p.yards_after_catch);
      if (got && num(p.yards_gained) >= 20) { add('big', p.posteam, 1); add('bigD', p.defteam, 1); }
    }
    if (!down || epa == null) continue;
    if (wp != null && (wp < 0.05 || wp > 0.95)) continue; // Garbage Time raus
    if (p.game_date > asof) asof = p.game_date;
    const o = team(p.posteam).o, d = team(p.defteam).d;
    const sit = togo <= 2 ? 'short' : (down >= 2 && togo >= 7) ? 'long' : 'normal';
    o.sit[sit][isPass ? 1 : 0]++;
    L.plays++; if (isPass) L.pass++;
    const f = ftn.get(p.game_id + '|' + p.play_id);
    if (down === 1 && togo === 10) add('run10', p.posteam, isRun);
    if (down === 3 && togo >= 7) add('run7', p.posteam, isRun);
    if (f) { add('back2', p.posteam, num(f.n_offense_backfield) >= 2); add('under', p.posteam, f.qb_location === 'U'); add('motion', p.posteam, yes(f.is_motion)); }
    // Volle Box nur bei 1st und 2nd Down (Kurzdistanz bei 3rd/4th würde den Wert verfälschen). Bis 23.12.2026 zählten im Nenner alle Downs mit, die Quote war dadurch zu klein.
    if (f && down <= 2) { d.ftnPlays++; L.ftnPlays++; if (num(f.n_defense_box) >= 8) { d.box8++; L.box8++; } }
    if (isRun) {
      o.runs++; L.runs++;
      const inside = p.run_location === 'middle' || p.run_gap === 'guard';
      if (inside) { o.runIn++; o.inAll++; if (p.shotgun === '0') o.ucIn++; } else if (p.run_location) o.runOut++;
      if (inside || p.run_location) { add('inside', p.posteam, inside); add('outside', p.posteam, !inside); }
      if (p.shotgun === '1') o.gunRun++;
      o.epaRun.push(epa); o.sucRun.push(+p.success || 0); d.epaRun.push(epa); L.epaRun.push(epa);
    } else {
      o.dropbacks++; d.dropbacks++; L.dropbacks++;
      o.epaPass.push(epa); o.sucPass.push(+p.success || 0); d.epaPass.push(epa); L.epaPass.push(epa);
      if (p.sack === '1') { o.sacks++; d.sacks++; L.sacks++; }
      if (f) { d.ftnDb++; L.ftnDb++; if (num(f.n_pass_rushers) >= 5) { d.blitz++; L.blitz++; } }
      add('passO', p.posteam, epa); add('passD', p.defteam, epa); add('sack', p.defteam, p.sack === '1');
      if (f) {
        const n = num(f.n_pass_rushers); add('blitz', p.defteam, n >= 5); add('six', p.defteam, n >= 6);
        if (n >= 5) add('blitzEpa', p.defteam, epa); else if (n >= 1) add('four', p.defteam, p.sack === '1');
        if (yes(f.is_play_action)) add('paEpa', p.posteam, epa);
      }
      if (p.sack !== '1' && air != null) {
        o.att++; L.att++; if (p.interception === '1') { o.ints++; L.ints++; }
        let scr = false;
        if (f) { o.ftnAtt++; L.ftnAtt++; if (f.is_play_action === 'TRUE' || f.is_play_action === '1') { o.pa++; L.pa++; } if (f.is_screen_pass === 'TRUE' || f.is_screen_pass === '1') { o.screen++; L.screen++; scr = true; } }
        if (!scr) o.depth[air <= 5 ? 'quick' : air <= 15 ? 'mid' : 'deep']++;
        add('inter', p.posteam, air >= 10 && air <= 19); add('deep', p.posteam, air >= 20);
        if (f) { add('pa', p.posteam, yes(f.is_play_action)); add('screen', p.posteam, scr); add('quick', p.posteam, !scr && air <= 7); if (['1', '2', 'CHK', 'SD'].includes(f.read_thrown)) add('read1', p.posteam, f.read_thrown === '1'); }
      }
    }
  }
  const lg = {
    epaRun: r4(mean(L.epaRun)), epaPass: r4(mean(L.epaPass)), sackRate: r4(L.sacks / L.dropbacks), intRate: r4(L.ints / L.att), passRate: r4(L.pass / L.plays),
    blitz: r4(L.ftnDb ? L.blitz / L.ftnDb : null), box8: r4(L.ftnPlays ? L.box8 / L.ftnPlays : null), pa: r4(L.ftnAtt ? L.pa / L.ftnAtt : null), screen: r4(L.ftnAtt ? L.screen / L.ftnAtt : null),
  };
  // Bilanzen + aktueller Coach aus dem Spielplan
  const rec = {}, coach = {};
  games.filter(g => g.game_type === 'REG').sort((a, b) => a.gameday.localeCompare(b.gameday)).forEach(g => {
    [g.away_team, g.home_team].forEach(t => { rec[t] = rec[t] || [0, 0, 0]; });
    coach[g.away_team] = g.away_coach; coach[g.home_team] = g.home_coach;
    if (g.away_score === '' || g.away_score === 'NA') return;
    const a = +g.away_score, h = +g.home_score;
    if (a > h) { rec[g.away_team][0]++; rec[g.home_team][1]++; } else if (h > a) { rec[g.home_team][0]++; rec[g.away_team][1]++; } else { rec[g.away_team][2]++; rec[g.home_team][2]++; }
  });
  const meta = Object.fromEntries(teamsMeta.map(m => [m.team_abbr, m]));
  const out = {};
  Object.keys(T).sort().forEach(k => {
    const { o, d } = T[k], m = meta[k] || {};
    const rate = s => { const [r, p] = o.sit[s]; return r + p ? r4(p / (r + p)) : null; };
    const dep = o.depth.quick + o.depth.mid + o.depth.deep;
    out[k] = {
      name: m.team_name || k, nick: m.team_nick || k, color: m.team_color || '#444444', color2: m.team_color2 || '#cccccc', conf: m.team_conf || '', div: m.team_division || '',
      coach: coach[k] || '', record: rec[k] || [0, 0, 0],
      off: {
        passRate: { normal: rate('normal'), short: rate('short'), long: rate('long') },
        insideRun: r4((o.runIn) / Math.max(1, o.runIn + o.runOut)), ucInside: r4(o.ucIn / Math.max(1, o.inAll)), gunRun: r4(o.gunRun / Math.max(1, o.runs)),
        pa: o.ftnAtt ? r4(o.pa / o.ftnAtt) : null, screen: o.ftnAtt ? r4(o.screen / o.ftnAtt) : null,
        depth: { quick: r4(o.depth.quick / Math.max(1, dep)), mid: r4(o.depth.mid / Math.max(1, dep)), deep: r4(o.depth.deep / Math.max(1, dep)) },
        epaRun: r4(mean(o.epaRun)), epaPass: r4(mean(o.epaPass)), sucRun: r4(mean(o.sucRun)), sucPass: r4(mean(o.sucPass)),
        sackRate: r4(o.sacks / Math.max(1, o.dropbacks)), intRate: r4(o.ints / Math.max(1, o.att)), plays: o.runs + o.dropbacks,
      },
      def: {
        epaRun: r4(mean(d.epaRun)), epaPass: r4(mean(d.epaPass)), sackRate: r4(d.sacks / Math.max(1, d.dropbacks)),
        blitz: d.ftnDb ? r4(d.blitz / d.ftnDb) : null, box8: d.ftnPlays ? r4(d.box8 / d.ftnPlays) : null,
      },
    };
  });
  // „NFL aktuell“ (liga.js): je Schlüssel Liga-Schnitt und Wert je Team. Unter der Mindestzahl bleibt das Team weg, damit im September nichts Zufälliges oben steht.
  const MIN = { run10: 40, run7: 25, inside: 40, outside: 40, wide: 15, short: 8, back2: 100, under: 100, motion: 100, passO: 60, passD: 60, sack: 60, blitz: 60, six: 60, blitzEpa: 20, four: 50, paEpa: 25, pa: 60, screen: 60, quick: 60, inter: 60, deep: 60, read1: 50, third: 25, third46: 12, yac: 40, compD: 60, deepD: 10, box8: 50 };
  const PER_GAME = ['rushYds', 'big', 'bigD'], TOTAL = ['int'], teamsOf = Object.keys(out), nGames = k => (played[k] ? played[k].size : 0), liga = {};
  X.box8 = { '*': [L.box8, L.ftnPlays] }; teamsOf.forEach(k => { X.box8[k] = [T[k].d.box8, T[k].d.ftnPlays]; });
  Object.keys(X).sort().forEach(key => {
    const m = X[key], v = {}, perGame = PER_GAME.includes(key), total = TOTAL.includes(key);
    teamsOf.forEach(k => { const a = m[k] || [0, 0]; if (perGame || total) { if (nGames(k) >= 3) v[k] = total ? a[0] : r4(a[0] / nGames(k)); } else if (a[1] >= MIN[key]) v[k] = r4(a[0] / a[1]); });
    const all = m['*'], g = teamsOf.reduce((n, k) => n + nGames(k), 0);
    liga[key] = { avg: r4(perGame ? all[0] / g : total ? all[0] / teamsOf.length : all[0] / all[1]), v };
  });
  // Beste Spieler: top = Ligaspitze [Name, Team, Wert], v = Bester je Team [Namen, Wert] (Gleichstand: alle Namen). Wer das Team gewechselt hat, zählt mit der ganzen Saison beim neuen Team.
  const short = n => n.replace(/^(\w+\.)(?=\S)/, '$1 '), best = {};
  Object.keys(PL).sort().forEach(key => {
    const list = Object.values(PL[key]).filter(a => T[a.team]).sort((a, b) => b.v - a.v || a.name.localeCompare(b.name)), v = {};
    list.forEach(a => { const b = v[a.team]; if (!b) v[a.team] = [[short(a.name)], a.v]; else if (b[1] === a.v) b[0].push(short(a.name)); });
    best[key] = { top: list.slice(0, 5).map(a => [short(a.name), a.team, a.v]), v };
  });
  // Ränge (1 = Ligaspitze in dieser Kategorie)
  const rankBy = (get, desc) => { const ks = Object.keys(out).filter(k => get(out[k]) != null).sort((a, b) => desc ? get(out[b]) - get(out[a]) : get(out[a]) - get(out[b])); ks.forEach((k, i) => { (out[k].rank = out[k].rank || {})[get.key] = i + 1; }); };
  const R = (key, get, desc) => { get.key = key; rankBy(get, desc); };
  R('oRunEpa', t => t.off.epaRun, true); R('oPassEpa', t => t.off.epaPass, true); R('passRate', t => t.off.passRate.normal, true); R('pa', t => t.off.pa, true); R('screen', t => t.off.screen, true); R('deep', t => t.off.depth.deep, true);
  R('oSack', t => t.off.sackRate, false); R('dRunEpa', t => t.def.epaRun, false); R('dPassEpa', t => t.def.epaPass, false); R('dSack', t => t.def.sackRate, true); R('blitz', t => t.def.blitz, true); R('box8', t => t.def.box8, true);

  // Aktuelle Woche = früheste Woche mit noch nicht gespielten Spielen, seit 22.12.2026 auch in den Playoffs
  const ROUND = { WC: 'Wild Card Round', DIV: 'Divisional Round', CON: 'Conference Championships', SB: 'Super Bowl' };
  const all = games.filter(g => (g.game_type === 'REG' || ROUND[g.game_type]) && T[g.away_team] && T[g.home_team]); // ohne Platzhalter wie „TBD“
  const open = all.filter(g => g.away_score === '' || g.away_score === 'NA').map(g => +g.week);
  const week = open.length ? Math.min(...open) : Math.max(...all.map(g => +g.week));
  const wkGames = all.filter(g => +g.week === week).sort((a, b) => (a.gameday + a.gametime).localeCompare(b.gameday + b.gametime)), round = (wkGames[0] && ROUND[wkGames[0].game_type]) || null;
  const wk = wkGames.map(g => ({ id: g.game_id, day: g.gameday, time: g.gametime, away: g.away_team, home: g.home_team, as: num(g.away_score), hs: num(g.home_score), stadium: g.stadium, roof: g.roof }));
  const data = { season: SEASON, week, round, asof, built: new Date().toISOString(), league: lg, ftnWeek: ftnRows.reduce((m, r) => Math.max(m, +r.week || 0), 0), teams: out, games: wk, liga, best,
    source: 'nflverse play-by-play + schedules (nflverse), FTN Data via nflverse (CC-BY-SA 4.0)' };
  // Nur schreiben, wenn sich außer dem Zeitstempel etwas geändert hat (der Job läuft mehrmals am Tag)
  const core = t => t.replace(/"built":"[^"]*",/, ''), body = JSON.stringify(data);
  if (fs.existsSync(OUT) && core(fs.readFileSync(OUT, 'utf8')).includes(core(body))) { console.log(`Keine neuen Daten (${round || 'Woche ' + week}, Stand ${asof}).`); return; }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `// Automatisch erzeugt von sports/nfl/scripts/build-fd-profiles.js — nicht von Hand ändern.\n// Quellen: ${data.source}\nconst FD_NFL = ${body};\nif (typeof module !== 'undefined') module.exports = FD_NFL;\n`);
  console.log(`FD-Profile ${SEASON}: ${Object.keys(out).length} Teams, ${round || 'Woche ' + week} (${wk.length} Spiele), Stand ${asof}, FTN-Plays ${ftnRows.length}`);
})().catch(e => { console.error(e); process.exit(1); });
