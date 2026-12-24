#!/usr/bin/env node
'use strict';
// ============================================================
//  SAISONWECHSEL BASKETBALL (Taco Tuesday, Funkytown, Banana Boat Crew)
// ============================================================
//  Seit 23.12.2026 automatisch, Gegenstück zu sports/nfl/scripts/roll-season.js.
//  Läuft als erster Schritt in tthq-sync.yml, funkytown-sync.yml und bbc-sync.yml:
//
//  1. ENDSTAND (ab März): Sobald ESPN nach dem Finale allen Teams einen Endplatz gibt
//     (rankCalculatedFinal), kommen Endplatz, Bilanz und Kader in data/season-history.js.
//     Geprüft an Taco Tuesday 2025/26: ESPNs Endplätze stimmen bei allen 12 Teams mit
//     den von Beyaz bestätigten überein.
//  2. UMSTELLEN: Liga-ID bleibt gleich, nur die Saison zählt weiter (ESPN_SEASON in
//     leagues/<liga>/js/espn-sync.js). Vorher antwortet ESPN mit 404.
//       Taco Tuesday  ab Juni, sobald die Liga verlängert ist und die Kader da sind (≥ 100 Spieler)
//       Funkytown     ab August, auch mit leeren Kadern (Vorbereitung der Auktion)
//       Banana Boat   erst zum Draft; bis dahin bleibt die alte Saison stehen und der
//                     Draft-Termin steht in data/next-season.js (Countdown auf der Startseite)
//  3. NEUE TEAMS (Funkytown, August bis Oktober): Ein Team, das der Hub noch nicht kennt,
//     bekommt die nächste freie Team-ID (ESPN_TO_TT_TEAM). Name und Kader kommen aus ESPN.
//
//  Tabelle, Wochen und Royal Rumble der alten Saison bleiben sichtbar, bis in der neuen
//  gespielt ist. Darauf achten die einzelnen Skripte und Seiten.
//
//  Usage: node sports/nba/scripts/roll-season.js tthq|funkytown|bbc
//         ROLL_FIXTURE=urls.json (Test: { "<url>": <JSON oder Statuszahl> }) · ROLL_HUB=… · NOW=…
// ============================================================

const fs = require('fs');
const path = require('path');
const NBA = require('../season.js');

const HUB = process.env.ROLL_HUB || path.join(__dirname, '..', '..', '..');
const FIX = process.env.ROLL_FIXTURE ? JSON.parse(fs.readFileSync(process.env.ROLL_FIXTURE, 'utf8')) : null;
const now = process.env.NOW ? new Date(process.env.NOW) : new Date(), today = now.toISOString().slice(0, 10), DAY = 864e5;
const COOKIE = process.env.ESPN_S2 ? { cookie: `espn_s2=${process.env.ESPN_S2}${process.env.SWID ? `; SWID=${process.env.SWID}` : ''}` } : {};
const LEAGUES = {
  tthq: { name: 'Taco Tuesday', from: '06-01', teams: 12, players: 100 },
  funkytown: { name: 'Funkytown', from: '08-01', teams: 8, players: 0, newTeams: true },
  bbc: { name: 'Banana Boat Crew', from: '08-01', teams: 8, players: 0, atDraft: true },
};

const lg = process.argv[2], L = LEAGUES[lg], DATA = path.join(HUB, 'leagues', lg || '', 'data'), CONFIG = path.join(HUB, 'leagues', lg || '', 'js', 'espn-sync.js');
const load = (file, names) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')}\n;return {${names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`).join(',')}};`)() : {});

// → JSON oder null (gibt es noch nicht); andere Fehler nach drei Versuchen
async function get(url) {
  if (FIX) { const v = FIX[url]; return v && typeof v === 'object' ? v : null; }
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...COOKIE } }).catch(e => ({ status: 0, statusText: e.message }));
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    if (i === 3) throw new Error(`HTTP ${res.status} ${res.statusText || ''} für ${url}`);
    await new Promise(r => setTimeout(r, 2500 * i));
  }
}
const leagueUrl = (season, id, views) => `https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/${season}/segments/0/leagues/${id}?${views.map(v => `view=${v}`).join('&')}`;
const teamName = t => (t.name || `${t.location || ''} ${t.nickname || ''}`).replace(/\s+/g, ' ').trim() || `Team ${t.id}`;
const record = t => { const o = (t.record && t.record.overall) || {}; return `${o.wins || 0}-${o.losses || 0}-${o.ties || 0}`; };
const count = teams => teams.reduce((n, t) => n + (((t.roster || {}).entries) || []).length, 0);

// ---------- 1. Endstand ----------
const HISTORY = path.join(DATA, 'season-history.js');
const history = () => load(HISTORY, ['SEASON_HISTORY']).SEASON_HISTORY || [];
async function finalStandings(cfg, espnSeason, force) {
  const start = espnSeason - 1, tag = NBA.tag(start), have = history().find(s => s.key === tag);
  // Zwei Wochen lang einmal am Tag nachsehen: ESPN korrigiert Statistiken, damit kann sich ein Ergebnis noch drehen
  if (have && !(have.saved && now - new Date(have.saved) < 14 * DAY && have.saved < today && now.getUTCHours() === 10)) return `Endstand ${NBA.name(start)} ist gesichert.`;
  if (!force && today < `${espnSeason}-03-01`) return `Saison ${NBA.name(start)} läuft.`;
  const d = await get(leagueUrl(espnSeason, cfg.ESPN_LEAGUE_ID, ['mTeam', 'mSettings', 'mStatus'])), map = cfg.ESPN_TO_TT_TEAM;
  // Taxi Squads und andere Platzhalter (ohne Zuordnung und ohne Bilanz) zählen nicht mit
  const teams = ((d && d.teams) || []).filter(t => !map || map[t.id] !== undefined || record(t) !== '0-0-0');
  if (!teams.length) return `ESPN liefert für ${NBA.name(start)} keine Teams.`;
  const official = teams.every(t => t.rankCalculatedFinal > 0);
  if (!official && !force) return `Saison ${NBA.name(start)}: noch keine Endplätze bei ESPN.`;
  const share = t => { const o = (t.record && t.record.overall) || {}, n = (o.wins || 0) + (o.losses || 0) + (o.ties || 0); return n ? ((o.wins || 0) + (o.ties || 0) / 2) / n : 0; };
  teams.sort(official ? (a, b) => a.rankCalculatedFinal - b.rankCalculatedFinal : (a, b) => (a.playoffSeed || 99) - (b.playoffSeed || 99) || share(b) - share(a));
  const live = load(path.join(DATA, 'rosters-live.js'), ['ROSTERS_LIVE', 'TEAM_RECORDS_LIVE']), rosters = {};
  const sameSeason = (live.TEAM_RECORDS_LIVE || {}).season === espnSeason; // nach dem Umstellen gehören die Kader schon zur neuen Saison
  const standings = teams.map((t, i) => {
    const id = map ? (map[t.id] === undefined ? null : map[t.id]) : t.id, key = id == null ? `x_${t.id}` : String(id), points = (((t.record || {}).overall) || {}).pointsFor;
    if (sameSeason && live.ROSTERS_LIVE[id] && live.ROSTERS_LIVE[id].length) rosters[key] = live.ROSTERS_LIVE[id].map(p => ({ ...(p.slot ? { slot: p.slot } : {}), name: p.name, team: p.team, pos: p.pos }));
    return { place: i + 1, ...(official ? {} : { estimated: true }), name: teamName(t), teamId: id, record: record(t), ...(points ? { points: Math.round(points * 10) / 10 } : {}), rosterKey: key };
  });
  if (have) {
    if (JSON.stringify(have.standings) === JSON.stringify(standings)) return `Endstand ${NBA.name(start)} ist gesichert und stimmt noch.`;
    Object.keys(rosters).forEach(k => delete rosters[k]); Object.assign(rosters, have.rosters); // Kader bleiben wie am Tag des Finales
  }
  const list = [{ key: tag, espnSeason, label: `Saison ${NBA.name(start)}`, saved: have ? have.saved : today, standings, rosters }, ...history().filter(s => s.key !== tag)].sort((a, b) => b.espnSeason - a.espnSeason);
  fs.writeFileSync(HISTORY, `// ============================================================
//  SEASON_HISTORY — Endstand je Saison (Platz nach den Playoffs, Bilanz, Kader)
// ============================================================
//  AUTO-GENERIERT: Nach dem Finale trägt sports/nba/scripts/roll-season.js die Saison
//  ein.${lg === 'funkytown' ? ' Ältere Saisons kommen aus scripts/fetch-espn-standings.js.' : lg === 'tthq' ? ' Ältere Saisons liegen in season-<saison>.js.' : ''} Nicht von Hand editieren.
//  "estimated:true": ESPN hat keinen offiziellen Endplatz berechnet, Reihenfolge nach
//  Playoff-Setzliste bzw. Bilanz. teamId null = Team gibt es heute nicht mehr.
//  Gelesen von tools/nba-standings.js, nba-quick.js und nba-points.js.
//  Zuletzt geschrieben: ${now.toISOString()}
// ============================================================

const SEASON_HISTORY = ${JSON.stringify(list, null, 1)};
`, 'utf8');
  return `✅ ${L.name}: Endstand ${NBA.name(start)} ${have ? 'korrigiert' : 'gesichert'} (${standings.length} Teams${official ? '' : ', geschätzt'}, Sieger ${standings[0].name}).`;
}

// ---------- 2. Umstellen ----------
const NEXT = path.join(DATA, 'next-season.js');
const writeNext = info => fs.writeFileSync(NEXT, `// AUTO-GENERIERT von sports/nba/scripts/roll-season.js: Ist die Liga bei ESPN schon für die nächste Saison
// verlängert, steht hier der Draft (Countdown auf der Startseite). Bis dahin zeigt der Hub die alte Saison.
const NEXT_SEASON = ${JSON.stringify(info)};
`, 'utf8');
async function roll(cfg) {
  const cur = cfg.ESPN_SEASON, next = cur + 1, label = NBA.name(cur);
  if (today < `${cur}-${L.from}`) return `Nächste Saison: Prüfung ab ${L.from.slice(3)}.${L.from.slice(0, 2)}.${cur}.`;
  const d = await get(leagueUrl(next, cfg.ESPN_LEAGUE_ID, ['mTeam', 'mRoster', 'mSettings', 'mStatus', 'mDraftDetail']));
  if (!d) return `Bei ESPN gibt es die Liga für ${label} noch nicht (dort „Reactivate League“).`;
  const teams = d.teams || [], players = count(teams), draft = d.draftDetail || {}, set = (d.settings || {}).draftSettings || {};
  if (teams.length < L.teams || players < L.players) return `ESPN-Liga ${label} ist da, aber noch leer (${teams.length} Teams, ${players} Spieler).`;
  if (L.atDraft && !draft.drafted && !draft.inProgress && !(set.date && set.date - now < DAY)) {
    const info = { season: next, date: set.date ? new Date(set.date).toISOString() : null, type: set.type || null, budget: set.type === 'AUCTION' ? set.auctionBudget || null : null, teams: teams.length };
    if (JSON.stringify(load(NEXT, ['NEXT_SEASON']).NEXT_SEASON) !== JSON.stringify(info)) writeNext(info);
    return `ESPN-Liga ${label} ist da, umgestellt wird zum Draft (${info.date || 'Termin steht noch nicht fest'}).`;
  }
  // Ohne Endstand nicht weiter: notfalls nach Setzliste geschätzt
  console.log(await finalStandings(cfg, cur, true));
  const s = fs.readFileSync(CONFIG, 'utf8'), re = /const ESPN_SEASON\s*=\s*\d{4};/;
  if (!re.test(s)) throw new Error('ESPN_SEASON in espn-sync.js nicht gefunden');
  fs.writeFileSync(CONFIG, s.replace(re, `const ESPN_SEASON    = ${next};`), 'utf8');
  if (load(NEXT, ['NEXT_SEASON']).NEXT_SEASON) writeNext(null);
  return `✅ ${L.name} umgestellt auf Saison ${label} (${teams.length} Teams, ${players} Spieler).`;
}

// ---------- 3. Neue Teams ----------
async function newTeams(cfg) {
  const season = load(CONFIG, ['ESPN_SEASON']).ESPN_SEASON, month = today.slice(5, 7);
  if (!L.newTeams || month < '08' || month > '10' || season !== NBA.espn(NBA.of(today))) return null;
  const d = await get(leagueUrl(season, cfg.ESPN_LEAGUE_ID, ['mTeam'])), fresh = ((d && d.teams) || []).filter(t => cfg.ESPN_TO_TT_TEAM[t.id] === undefined);
  if (!fresh.length) return null;
  let s = fs.readFileSync(CONFIG, 'utf8'), id = Math.max(...Object.values(cfg.ESPN_TO_TT_TEAM));
  const m = s.match(/const ESPN_TO_TT_TEAM = \{[\s\S]*?\n\};/);
  if (!m) throw new Error('ESPN_TO_TT_TEAM in espn-sync.js nicht gefunden');
  const lines = fresh.map(t => `  ${t.id}: ${++id}, // ${teamName(t).replace(/[\r\n]/g, ' ')} (neu seit ${today}, automatisch ergänzt)`);
  s = s.replace(m[0], m[0].replace(/\n\};$/, `\n${lines.join('\n')}\n};`));
  fs.writeFileSync(CONFIG, s, 'utf8');
  return `✅ ${L.name}: ${fresh.length === 1 ? 'neues Team' : 'neue Teams'} ${fresh.map(teamName).join(', ')}.`;
}

(async () => {
  if (!L) { console.error('Usage: roll-season.js tthq|funkytown|bbc'); process.exit(1); }
  const cfg = load(CONFIG, ['ESPN_LEAGUE_ID', 'ESPN_SEASON', 'ESPN_TO_TT_TEAM']);
  if (!cfg.ESPN_SEASON) throw new Error(`${path.relative(HUB, CONFIG)} ist nicht lesbar`);
  for (const msg of [await finalStandings(cfg, cfg.ESPN_SEASON, false), await roll(cfg), await newTeams(cfg)]) if (msg) console.log(msg.startsWith('✅') ? `::notice title=Saisonwechsel::${msg}` : msg);
})().catch(e => { console.error(`❌ Saisonwechsel ${lg}: ${e.message}`); process.exit(1); });
