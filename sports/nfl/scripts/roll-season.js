#!/usr/bin/env node
// ============================================================
//  SAISONWECHSEL (Foodball + DOPE), seit 22.12.2026 automatisch
// ============================================================
//  Läuft als erster Schritt in bwp-live.yml und dope-sync.yml. Gibt es die Liga
//  schon für die nächste Saison, stellt das Skript die eine Stelle um, aus der
//  alle Sync-Skripte Saison und Liga-ID lesen:
//    Foodball: leagues/bwp/js/espn-sync.js      ESPN_SEASON
//    DOPE:     leagues/dope/js/league-config.js SLEEPER_LEAGUE_ID, LEAGUE_SEASON
//
//  Foodball (ESPN): gleiche Liga-ID, neue Saison. Antwortet erst, wenn die Liga
//    im Frühjahr aktiviert wurde (2026: 8. April), vorher HTTP 404.
//  DOPE (Sleeper): „Renew“ legt eine NEUE Liga an, die auf die alte zeigt
//    (previous_league_id). Gesucht wird in den Ligen aller Manager.
//
//  Umgestellt wird nur, wenn die neue Liga vollständig ist: alle Teams da und
//  mindestens 100 Spieler in den Kadern. Sonst bleibt alles, wie es ist.
//  Tabelle, Playoffs, Max PF und Statistiken der alten Saison bleiben stehen, bis
//  in der neuen Woche 1 gespielt ist (darauf achten die einzelnen Skripte).
//
//  Usage: node sports/nfl/scripts/roll-season.js bwp|dope
//         ROLL_FIXTURE=urls.json (Test: { "<url>": <JSON oder Statuszahl> }) · NOW=…
// ============================================================

const fs = require('fs');
const path = require('path');
const { espnSeason, espnCookie, BWP_LEAGUE } = require('./lib/espn-ffl');

const HUB = process.env.ROLL_HUB || path.join(__dirname, '..', '..', '..');
const FIX = process.env.ROLL_FIXTURE ? JSON.parse(fs.readFileSync(process.env.ROLL_FIXTURE, 'utf8')) : null;
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const lg = process.argv[2], MIN_PLAYERS = 100;

// → JSON oder null (gibt es noch nicht); andere Fehler nach drei Versuchen
async function get(url, headers = {}) {
  if (FIX) { const v = FIX[url]; return v && typeof v === 'object' ? v : null; }
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...headers } }).catch(e => ({ status: 0, statusText: e.message }));
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    if (i === 3) throw new Error(`HTTP ${res.status} ${res.statusText || ''} für ${url}`);
    await new Promise(r => setTimeout(r, 2500 * i));
  }
}
const evalFile = (file, names) => new Function(`${fs.readFileSync(file, 'utf8')};return {${names.join(',')}};`)();
function rewrite(file, pairs) {
  let s = fs.readFileSync(file, 'utf8');
  pairs.forEach(([re, to]) => { if (!re.test(s)) throw new Error(`${path.basename(file)}: Stelle nicht gefunden (${re})`); s = s.replace(re, to); });
  fs.writeFileSync(file, s, 'utf8');
}

async function bwp() {
  const file = path.join(HUB, 'leagues', 'bwp', 'js', 'espn-sync.js'), { ESPN_SEASON: cur } = evalFile(file, ['ESPN_SEASON']), next = cur + 1;
  if (now < new Date(`${next}-02-01`)) return `Saison ${cur} läuft, nächste Prüfung ab Februar ${next}.`;
  const d = await get(`${espnSeason(next)}/leagues/${BWP_LEAGUE}?view=mRoster&view=mTeam`, espnCookie());
  if (!d) return `ESPN-Liga für ${next} ist noch nicht aktiviert.`;
  const teams = d.teams || [], players = teams.reduce((n, t) => n + (((t.roster || {}).entries) || []).length, 0);
  const have = evalFile(path.join(HUB, 'leagues', 'bwp', 'data', 'teams.js'), ['LEAGUE_TEAMS']).LEAGUE_TEAMS.length;
  if (teams.length < have || players < MIN_PLAYERS) return `ESPN-Liga ${next} ist da, aber noch leer (${teams.length} Teams, ${players} Spieler).`;
  rewrite(file, [[/const ESPN_SEASON\s*=\s*\d{4};/, `const ESPN_SEASON    = ${next};`]]);
  return `✅ Foodball umgestellt auf Saison ${next} (${teams.length} Teams, ${players} Spieler).`;
}

async function dope() {
  const file = path.join(HUB, 'leagues', 'dope', 'js', 'league-config.js'), { SLEEPER_LEAGUE_ID: id, LEAGUE_SEASON: cur } = evalFile(file, ['SLEEPER_LEAGUE_ID', 'LEAGUE_SEASON']), next = cur + 1;
  if (now < new Date(`${next}-01-05`)) return `Saison ${cur} läuft, nächste Prüfung ab Januar ${next}.`;
  const S = 'https://api.sleeper.app/v1', teams = evalFile(path.join(HUB, 'leagues', 'dope', 'data', 'teams.js'), ['LEAGUE_TEAMS']).LEAGUE_TEAMS;
  for (const t of teams.filter(t => t.userId)) {
    const L = ((await get(`${S}/user/${t.userId}/leagues/nfl/${next}`)) || []).find(l => l.previous_league_id === id);
    if (!L) continue;
    const rosters = (await get(`${S}/league/${L.league_id}/rosters`)) || [], players = rosters.reduce((n, r) => n + (r.players || []).length, 0);
    if (rosters.length < teams.length || players < MIN_PLAYERS) return `Neue Sleeper-Liga ${L.league_id} ist da, aber noch leer (${rosters.length} Teams, ${players} Spieler).`;
    rewrite(file, [[/const SLEEPER_LEAGUE_ID\s*=\s*"\d+";/, `const SLEEPER_LEAGUE_ID = "${L.league_id}";`], [/const LEAGUE_SEASON\s*=\s*\d{4};/, `const LEAGUE_SEASON = ${next};`]]);
    return `✅ DOPE umgestellt auf Saison ${next}, neue Liga-ID ${L.league_id} (${rosters.length} Teams, ${players} Spieler).`;
  }
  return `Noch keine Sleeper-Liga für ${next} mit Vorgänger ${id}.`;
}

(async () => {
  if (!['bwp', 'dope'].includes(lg)) { console.error('Usage: roll-season.js bwp|dope'); process.exit(1); }
  console.log(await (lg === 'bwp' ? bwp() : dope()));
})().catch(e => { console.error(`❌ Saisonwechsel ${lg}: ${e.message}`); process.exit(1); });
