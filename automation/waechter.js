#!/usr/bin/env node
// ============================================================
//  WÄCHTER (seit 22.12.2026): Die Ligen laufen ohne Aufsicht
// ============================================================
//  Foodball, DOPE, Taco Tuesday, Funkytown, Banana Boat Crew und US-Manager.
//  Startet nach jedem NBA-Sync (rund stündlich) und zusätzlich nach eigenem
//  Zeitplan (.github/workflows/waechter.yml). Jeder Lauf prüft:
//    1. Läufe    Ist der letzte erfolgreiche Lauf jedes Workflows jung genug?
//    2. Daten    Sind die Dateien lesbar, vollständig und auf dem Stand der Woche?
//    3. Website  Ist der letzte Stand veröffentlicht?
//    4. Takt     Startet cron-job.org noch zur vollen Stunde?
//    5. Einträge Liegt ein „✍️ Eintragen“ des Commish noch unbearbeitet im Repo?
//  Was hängt, startet er neu (höchstens MAX_RESTARTS je Workflow und Tag).
//  Erst wenn das nicht hilft oder nur ein Mensch helfen kann (ESPN-Anmeldung,
//  Token), öffnet er EIN Issue im Repo mit Anleitung. GitHub schickt dazu eine
//  Mail. Ist alles wieder in Ordnung, schließt er es selbst.
//  Mit Secret NTFY_TOPIC kommt die Meldung zusätzlich aufs Handy.
//
//  Der Stand liegt als status.json im Branch „status“ (ein einziger Commit, wird
//  jedes Mal ersetzt). So entstehen keine Commits auf main und keine zusätzlichen
//  Veröffentlichungen. Die Seite „Unter der Haube“ liest ihn (core/flow.js).
//
//  Weitere Liga aufnehmen: Eintrag in JOBS, bei Bedarf Prüfungen in dataChecks().
//
//  Usage: node automation/waechter.js
//    WAECHTER_DRY=1          liest echt, startet und meldet nichts
//    WAECHTER_TESTMELDUNG=1  schickt nur eine Testmeldung (Issue auf und wieder zu, ntfy)
//    WAECHTER_FIXTURE=x.json GitHub-Antworten aus einer Datei (Test), NOW=… Uhrzeit
// ============================================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const NBA_SEASON = require('../sports/nba/season.js');

const HUB = process.env.WAECHTER_HUB || path.join(__dirname, '..');
const REPO = process.env.GITHUB_REPOSITORY || 'Pizzaratops/MFHFBHQ';
const OWNER = REPO.split('/')[0], API = `repos/${REPO}`;
const FX = process.env.WAECHTER_FIXTURE ? JSON.parse(fs.readFileSync(process.env.WAECHTER_FIXTURE, 'utf8')) : null;
const DRY = !!FX || process.env.WAECHTER_DRY === '1';
const NOW = process.env.NOW ? new Date(process.env.NOW) : new Date();
const H = 3600e3, DAY = 24 * H;
const MAX_RESTARTS = 4, RESTART_GAP = 50 * 60e3; // je Workflow in 24 Stunden · Mindestabstand

// Workflow → Name, Rhythmus, ab wann (Stunden seit dem letzten Erfolg) neu gestartet bzw. gemeldet wird
//  due   Wochentag (0 = So) und Stunde in Berlin: Die Stunden zählen ab dem ersten Termin, der seit dem letzten Erfolg verpasst wurde
//  via   Kette in einem größeren Workflow: part = Name des Jobs darin, der zählt
//  plan  Fahrplan für „Als Nächstes“ im Flow-Chart (core/flow.js). Muss zum Job „fanout“ in nba-sync.yml passen:
//        bh/uh = Stunden in Berlin/UTC, bd = Berliner Wochentage (1 = Mo), ud = UTC-Wochentage (0 = So),
//        even = jede gerade UTC-Stunde, min = Minuten danach, {} = jede Stunde
//  nur   'usm' = zählt nur, solange der US-Manager läuft (usmSeason), sonst ist Pause
const LIVE_PLAN = [{ even: 1 }, { ud: [0, 5, 6], uh: [17] }], EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
const JOBS = {
  'bwp-live': { name: 'Foodball Live', every: 'alle 2 Stunden', plan: LIVE_PLAN, late: 3.5, alarm: 12, leagues: ['bwp'], what: 'Kader, Trades, Projektionen und Status Report' },
  'bwp-sync': { name: 'Foodball Sync', every: '9 und 21 Uhr', plan: [{ bh: [9, 21] }], late: 14, alarm: 30, leagues: ['bwp'], what: 'Ergebnisse, Spielerstatistiken, Max PF und Fantasy Power Score' },
  'dope-sync': { name: 'DOPE Sync', every: 'alle 2 Stunden', plan: LIVE_PLAN, late: 3.5, alarm: 12, leagues: ['dope'], what: 'Kader, Trades, Picks, Ergebnisse, Statistiken und Projektionen' },
  'nfl-sync': { name: 'NFL Sync', every: '9 und 21 Uhr', plan: [{ bh: [9, 21] }, { bd: [2], bh: [7] }], late: 14, alarm: 48, leagues: ['bwp', 'dope'], what: 'NFL Teams, Matchup Advantage, Opportunity Radar und Player DNA' },
  'nfl-trade-values': { name: 'Trade-Werte', every: 'dienstags', plan: [{ bd: [2], bh: [8] }], late: 7 * 24 + 6, alarm: 9 * 24, leagues: ['bwp', 'dope'], what: 'Trade Analyzer und Dynasty Board' },
  'nfl-college-scouting': { name: 'College Scouting', every: 'täglich 10 Uhr', plan: [{ bh: [10] }], late: 28, alarm: 96, leagues: ['bwp', 'dope'], what: 'College Scouting und Konsens-Board' },
  'bwp-archive': { name: 'Foodball Archiv', every: 'mittwochs', plan: [{ bd: [3], bh: [11] }], late: 8 * 24, alarm: 15 * 24, leagues: ['bwp'], what: 'League History' },
  'dope-archive': { name: 'DOPE Archiv', every: 'mittwochs', plan: [{ bd: [3], bh: [11] }], late: 8 * 24, alarm: 15 * 24, leagues: ['dope'], what: 'League History' },
  'tthq-archive': { name: 'Taco Tuesday Archiv', every: 'mittwochs', plan: [{ bd: [3], bh: [11] }], late: 8 * 24, alarm: 15 * 24, leagues: ['tthq'], what: 'League History' },
  'aufstellung-mail': { name: 'Aufstellungs-Mail', every: 'dienstags 10 Uhr und donnerstags 18:30 Uhr', plan: [{ bd: [2], bh: [10] }, { bd: [4], bh: [18], min: 30 }], due: [[2, 10], [4, 18]], late: 1, alarm: 24, leagues: ['bwp', 'dope'], what: 'Mail bei Lücken in der Aufstellung', until: 'So lange kommt keine Mail.' },
  // Basketball (seit 23.12.2026). Der NBA Sync läuft jede Stunde: erst der Sport-Teil, dann die Ligen
  'nba-sync': { name: 'NBA Sync', every: 'stündlich', plan: [{}], late: 3, alarm: 12, leagues: ['tthq', 'funkytown', 'bbc', 'usm'], via: 'nba-sync', part: 'sport', inputs: { fanout: 'false' }, what: 'Box Scores, Saison-Stats, Rollen und Live Projections' },
  'tthq-sync': { name: 'Taco Tuesday Sync', every: 'stündlich', plan: [{}], late: 3, alarm: 12, leagues: ['tthq'], via: 'nba-sync', part: 'tthq / sync', what: 'Kader, Trades, Picks, Ergebnisse und Auswertungen' },
  'funkytown-sync': { name: 'Funkytown Sync', every: 'stündlich', plan: [{}], late: 3, alarm: 12, leagues: ['funkytown'], via: 'nba-sync', part: 'funkytown / sync', what: 'Kader, Ergebnisse, Team Analytics und Best Available' },
  'bbc-sync': { name: 'Banana Boat Crew Sync', every: 'stündlich', plan: [{}], late: 3, alarm: 12, leagues: ['bbc'], via: 'nba-sync', part: 'bbc / sync', what: 'Kader, Matchups, Transaktionen und Fantasy-Punkte' },
  'usm-sync': { name: 'US-Manager Sync', every: 'täglich 12:35 Uhr und sonntags 22:20 Uhr', plan: [{ bh: [12], min: 35 }, { bd: [7], bh: [22], min: 20 }], due: [...EVERY_DAY.map(d => [d, 12]), [0, 22]], late: 1.6, alarm: 26, leagues: ['usm'], nur: 'usm', what: 'Kader, Rangliste, Gehälter, Spielplan und Rollen', todo: 'usm' },
  'tthq-hashtag': { name: 'Hashtag-Rangliste', every: 'montags', plan: [{ bd: [1], bh: [11] }], late: 7 * 24 + 12, alarm: 10 * 24, leagues: ['tthq'], what: 'Dynasty-Rangliste von Hashtag Basketball' },
  'nba-rosters': { name: 'NBA-Kader', every: '12 Uhr', plan: [{ bh: [12] }], late: 28, alarm: 5 * 24, leagues: ['tthq', 'funkytown'], what: 'NBA-Teams der Spieler, Rookies und Sophomores' },
  'nba-openrapm': { name: 'OpenRAPM', every: '14 und 20 Uhr', plan: [{ bh: [14, 20] }], late: 28, alarm: 5 * 24, leagues: ['tthq'], what: 'Impact-Werte in den Dynasty Rankings' },
  'nba-prospect-board': { name: 'NBA Prospect Board', every: 'dienstags', plan: [{ bd: [2], bh: [10] }], late: 8 * 24, alarm: 11 * 24, leagues: ['tthq'], what: 'Konsens-Board und Statistiken internationaler Talente' },
};
const LEAGUES = { bwp: { name: 'Foodball', teams: 12, live: 'bwp-live', scores: 'bwp-sync' }, dope: { name: 'DOPE', teams: 14, live: 'dope-sync', scores: 'dope-sync' } }; // Football
const NAMES = { bwp: 'Foodball', dope: 'DOPE', tthq: 'Taco Tuesday', funkytown: 'Funkytown', bbc: 'Banana Boat Crew', usm: 'US-Manager' }, ALL = Object.keys(NAMES);
const list = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l[l.length - 1]}` : l[0] || '');

// ---------- kleine Helfer ----------
const fmt = d => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(d)) + ' Uhr';
const day = d => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long' }).format(new Date(d));
const ago = d => { const h = (NOW - new Date(d)) / H; return h < 1 ? `${Math.max(1, Math.round(h * 60))} Minuten` : h < 48 ? `${Math.round(h)} Stunden` : `${Math.round(h / 24)} Tagen`; };
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const load = (file, name) => new Function(`${fs.readFileSync(path.join(HUB, file), 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)();
// Uhrzeit in einer Zeitzone → Date (sommerzeitsicher)
function zoned(day, time, timeZone) {
  const [y, m, d] = day.split('-').map(Number), [hh, mm] = time.split(':').map(Number), guess = Date.UTC(y, m - 1, d, hh, mm);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(guess)).map(x => [x.type, Number(x.value)]));
  return new Date(2 * guess - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute));
}

// GitHub-API über die gh-CLI (auf den Runnern vorinstalliert, Token aus GH_TOKEN)
function gh(url, { method = 'GET', body = null, optional = false } = {}) {
  if (FX && method === 'GET') { const v = FX[url]; if (v === undefined && !optional) throw new Error(`Fixture fehlt: ${url}`); return v === undefined ? null : v; }
  if (DRY && method !== 'GET') { console.log(`   [Test] ${method} ${url} ${body ? JSON.stringify(body).slice(0, 300) : ''}`); return { sha: 'test', number: 0 }; }
  for (let i = 1; ; i++) {
    try {
      const out = execFileSync('gh', ['api', '-X', method, url, ...(body ? ['--input', '-'] : [])], { input: body ? JSON.stringify(body) : undefined, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64e6 });
      return out.trim() ? JSON.parse(out) : {};
    } catch (e) {
      const msg = `${e.stderr || e.message}`.trim().split('\n')[0], code = Number((msg.match(/HTTP (\d+)/) || [])[1] || 0);
      if (optional && (code === 404 || code === 422)) return null;
      if (i === 3 || (code >= 400 && code < 500 && code !== 429)) throw new Error(`${method} ${url}: ${msg}`);
      sleep(3000 * i);
    }
  }
}

// ---------- 1. Läufe ----------
// Termine der letzten acht Tage bei festen Zeiten, z. B. [[2, 10], [4, 18]] = Di 10 Uhr, Do 18 Uhr (ältester zuerst)
function dues(list) {
  const berlin = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(d), at = [];
  for (let i = 0; i < 8; i++) { const day = berlin(NOW - i * DAY), wd = new Date(`${day}T12:00:00Z`).getUTCDay(); list.filter(x => x[0] === wd).forEach(x => at.push(zoned(day, `${x[1]}:00`, 'Europe/Berlin'))); }
  return at.filter(d => d <= NOW).sort((a, b) => a - b);
}
// Letzter Erfolg einer Kette in einem größeren Workflow. Viele geplante NBA-Läufe enden nach Sekunden
// (falsches Zeitfenster), dann hat die Kette nicht gearbeitet: Die zählen weder als Erfolg noch als Fehler.
const seen = {};
function chain(key, part) {
  const C = seen[key] || (seen[key] = { runs: (gh(`${API}/actions/workflows/${key}.yml/runs?per_page=100`) || {}).workflow_runs || [], jobs: {} });
  const full = C.runs.filter(r => r.status === 'completed' && !['cancelled', 'skipped'].includes(r.conclusion) && new Date(r.updated_at) - new Date(r.run_started_at || r.created_at) > 40e3).slice(0, 30);
  let last = null, good = null;
  for (const r of full) {
    const jobs = C.jobs[r.id] || (C.jobs[r.id] = (gh(`${API}/actions/runs/${r.id}/jobs?per_page=50`) || {}).jobs || []);
    const j = jobs.find(x => x.name === part);
    if (!j || ['skipped', 'cancelled'].includes(j.conclusion)) continue;
    const x = { conclusion: j.conclusion, run_started_at: r.run_started_at || r.created_at, created_at: r.created_at, html_url: j.html_url };
    if (!last) last = x;
    if (j.conclusion === 'success') { good = x; break; }
  }
  return { last, good, running: C.runs.find(r => r.status !== 'completed' && NOW - new Date(r.created_at) < 3 * H) || null, newest: full[0] || null, oldest: good || !last ? null : full[full.length - 1] };
}
function readJobs() {
  const jobs = {}, at = r => new Date(r.run_started_at || r.created_at);
  for (const [key, J] of Object.entries(JOBS)) {
    const base = `${API}/actions/workflows/${key}.yml/runs`, own = J.via !== key; // eine Kette kann auch einzeln gelaufen sein (Neustart)
    const runs = own ? (gh(`${base}?per_page=15`) || {}).workflow_runs || [] : [], K = J.via ? chain(J.via, J.part) : null;
    let good = runs.find(r => r.conclusion === 'success') || (K ? null : ((gh(`${base}?status=success&per_page=1`, { optional: true }) || {}).workflow_runs || [])[0]) || null;
    let last = runs.find(r => r.status === 'completed' && !['cancelled', 'skipped'].includes(r.conclusion)) || null;
    let running = runs.find(r => r.status !== 'completed' && NOW - new Date(r.created_at) < 3 * H) || null;
    if (K) {
      if (K.good && (!good || at(K.good) > at(good))) good = K.good;
      if (K.last && (!last || at(K.last) > at(last))) last = K.last;
      running = running || K.running;
    }
    // Kette seit vielen Läufen rot: Der letzte Erfolg liegt vor dem ältesten Lauf, der hier angesehen wurde
    if (K && K.oldest && good && at(good) < at(K.oldest)) good = null;
    const ok = good ? good.run_started_at || good.created_at : null, age = ok ? (NOW - new Date(ok)) / H : K && K.oldest ? (NOW - at(K.oldest)) / H : Infinity;
    // Was jede Stunde läuft, darf einmal danebengehen
    const failed = !!last && last.conclusion !== 'success' && (!K || age > 1.4), missed = J.due ? dues(J.due).find(d => !ok || d > new Date(ok)) : null, behind = !J.due ? age : missed ? (NOW - missed) / H : 0;
    const pause = J.nur === 'usm' && !usmSeason();
    // läuft ohnehin jede Stunde: ein Neustart lohnt nur, wenn der Takt ausbleibt
    const soon = !!K && !!K.newest && NOW - at(K.newest) < 75 * 60e3;
    jobs[key] = { ...J, ok, age, failed, running: !!running, soon, url: failed ? last.html_url : null, state: !pause && (failed || behind > J.late) ? (behind > J.alarm ? 'alarm' : 'late') : 'ok' };
  }
  return jobs;
}

// ---------- 2. Daten ----------
//  NFL-Kalender aus dem Spielplan: letzter Kickoff je Woche → bis wann müssen die Zahlen da sein?
function calendar() {
  let MA = null;
  try { MA = load('sports/nfl/data/matchup-advantage.js', 'MATCHUP_ADVANTAGE'); } catch (e) { /* meldet syntaxChecks */ }
  if (!MA || !MA.schedule) return { season: null, weeks: {}, done: () => 0, week: null, MA };
  const weeks = {};
  Object.keys(MA.schedule).map(Number).forEach(w => {
    const at = MA.schedule[w].filter(g => g.day).map(g => zoned(g.day, g.time || '13:00', 'America/New_York')).sort((a, b) => a - b);
    if (at.length) weeks[w] = { first: at[0], last: at[at.length - 1] };
  });
  const keys = Object.keys(weeks).map(Number).sort((a, b) => a - b);
  // letzte Woche, deren letzter Kickoff mindestens h Stunden her ist
  const done = h => keys.filter(w => NOW - weeks[w].last >= h * H).pop() || 0;
  return { season: Number(MA.season), weeks, done, week: keys.find(w => NOW < weeks[w].last.getTime() + 5 * H) || null, MA };
}

// Jede Datendatei muss sich laden lassen (kaputte Datei = leere Seite)
function syntaxChecks() {
  const out = [];
  for (const [dir, job, leagues] of [['leagues/bwp/data', 'bwp-sync', ['bwp']], ['leagues/dope/data', 'dope-sync', ['dope']], ['sports/nfl/data', 'nfl-sync', ['bwp', 'dope']], ['leagues/tthq/data', 'tthq-sync', ['tthq']],
    ['leagues/funkytown/data', 'funkytown-sync', ['funkytown']], ['leagues/bbc/data', 'bbc-sync', ['bbc']], ['leagues/usm/data', 'usm-sync', ['usm']], ['sports/nba/data', 'nba-sync', ['tthq', 'funkytown', 'bbc', 'usm']]]) {
    fs.readdirSync(path.join(HUB, dir)).filter(f => f.endsWith('.js')).forEach(f => {
      try { new Function(fs.readFileSync(path.join(HUB, dir, f), 'utf8')); }
      catch (e) { out.push({ key: `datei-${dir.split('/')[1]}-${f}`, job, leagues, grace: 2, title: `Datei ${f} ist beschädigt`, text: `${dir}/${f} lässt sich nicht laden (${e.message}). Seiten, die sie brauchen, bleiben leer.` }); }
    });
  }
  return out;
}

function dataChecks(cal) {
  const out = [], facts = {};
  // ok: Prüfung bestanden? · grace: Stunden, bis aus dem Hinweis eine Meldung wird
  // at: von wann die Daten sind, wenn das etwas anderes ist als der letzte Lauf · next: wann es weitergeht
  const check = (key, ok, fact, { at, next, ...p }) => { facts[key] = { ok: !!ok, text: fact, at: at || undefined, next: next || undefined }; if (!ok) out.push({ key, grace: 24, ...p }); };
  const safe = (key, fn) => { try { fn(); } catch (e) { console.log(`   Prüfung ${key} übersprungen: ${e.message}`); } };
  const inSeason = cal.season && cal.weeks[1] && NOW > cal.weeks[1].first.getTime() - 14 * DAY && NOW < cal.weeks[Math.max(...Object.keys(cal.weeks).map(Number))].last.getTime() + 1 * DAY;

  // Mittwoch 10 Uhr vor dem ersten Kickoff der Woche: Ab da laufen Vorab-Stand und Aufstellungs-Check
  const wednesday = w => { const day = new Date(cal.weeks[w].first.getTime() - 6 * H); day.setUTCDate(day.getUTCDate() - (day.getUTCDay() - 3 + 7) % 7); return zoned(day.toISOString().slice(0, 10), '10:00', 'Europe/Berlin'); };

  for (const [lg, L] of Object.entries(LEAGUES)) {
    const D = (f, n) => load(`leagues/${lg}/data/${f}.js`, n), leagues = [lg], k = s => `${lg}-${s}`;
    safe(k('kader'), () => {
      const R = D('rosters-live', 'ROSTERS_LIVE') || {}, n = Object.keys(R).length, players = Object.values(R).reduce((s, r) => s + r.length, 0);
      // außerhalb der Saison sind bei ESPN nach dem Keeper Lock wenige Spieler normal
      check(k('kader'), n === L.teams && (!inSeason || players >= n * 12), `${players} Spieler, ${n} Teams`, { job: L.live, leagues, title: `${L.name}: Kader unvollständig`, text: `Nur ${players} Spieler in ${n} von ${L.teams} Teams.` });
    });
    safe(k('ergebnisse'), () => {
      const SCHED = (D('schedule', 'SCHEDULE') || {})[cal.season] || {}, SCORES = (D('weekly-scores', 'WEEKLY_SCORES') || {})[cal.season] || {};
      const w = Math.min(cal.done(12), Math.max(0, ...Object.keys(SCHED).map(Number))); // 12 h nach Monday Night
      if (!w) { facts[k('ergebnisse')] = { ok: true, text: 'wartet auf Woche 1' }; return; }
      const late = (name, title, ok) => check(k(name), ok, `Woche ${w}`, { job: L.scores, leagues, title: `${L.name}: ${title} fehlen für Woche ${w}`, text: `Woche ${w} ist seit ${ago(cal.weeks[w].last)} gespielt, die ${title} sind noch nicht da.` });
      late('ergebnisse', 'Ergebnisse', (SCORES[w] || []).length > 0);
      const ST = D('player-stats', 'PLAYER_SEASON_STATS') || {};
      late('statistik', 'Spielerstatistiken', Number(ST.season) === cal.season && (ST.players || []).filter(p => p.weeklyPoints && p.weeklyPoints[w] != null).length >= 150);
      const MX = D('max-pf', 'MAX_PF') || {};
      late('maxpf', 'Max-PF-Werte', Number(MX.season) === cal.season && Object.values((MX.weeks || {})[w] || {}).some(x => x.max > 0));
      const FP = D('fantasy-power-score', 'FANTASY_POWER_SCORE') || {};
      late('power', 'Fantasy Power Scores', Number(FP.season) === cal.season && !!(FP.weeks || {})[w]);
    });
    safe(k('projektionen'), () => {
      const P = D('projections', 'PLAYER_PROJECTIONS') || {}, n = (P.players || []).length;
      if (!inSeason) { facts[k('projektionen')] = { ok: true, text: `${n} Spieler` }; return; }
      const want = Object.keys(cal.weeks).map(Number).find(w => NOW < cal.weeks[w].last.getTime() + 16 * H) || cal.week; // 16 h nach Monday Night gilt die nächste Woche
      const fresh = NOW - new Date(P.updated) < 30 * H, right = Number(P.season) === cal.season && P.week >= want;
      check(k('projektionen'), n >= 400 && fresh && right, `Woche ${P.week}, ${n} Spieler`, { job: L.live, leagues, title: `${L.name}: Projektionen veraltet`, text: `Stand ${fmt(P.updated)}, Woche ${P.week} (erwartet: Woche ${want}), ${n} Spieler. Betroffen sind Matchups, Siegchancen, Kadercheck und Simulationen.` });
      if ((P.errors || []).length) check(k('quellen'), false, P.errors.join(' · '), { job: null, leagues, grace: 72, title: `${L.name}: eine Projektionsquelle fehlt`, text: `${P.errors.join(' · ')}. Gerechnet wird so lange mit der anderen Quelle.` });
    });
    safe(k('snapshot'), () => {
      const SCHED = (D('schedule', 'SCHEDULE') || {})[cal.season] || {}, w = cal.week;
      if (!w || !(SCHED[w] || []).length) return;
      const open = wednesday(w), SN = ((D('matchup-snapshots', 'MATCHUP_SNAPSHOTS') || {})[cal.season] || {})[w];
      if (NOW < open.getTime() + 3.5 * H || NOW > cal.weeks[w].first) { facts[k('snapshot')] = { ok: true, text: SN ? `Woche ${w}` : `Woche ${w} ab ${fmt(open)}` }; return; }
      check(k('snapshot'), SN && Object.keys(SN).length > 0, `Woche ${w}`, { job: L.live, leagues, grace: 12, title: `${L.name}: Projektion für Woche ${w} nicht gesichert`, text: `Bis zum Kickoff (${fmt(cal.weeks[w].first)}) muss der Vorab-Stand gespeichert sein, sonst fehlt „Projektion gegen Ergebnis“ für Woche ${w}.` });
    });
  }
  // Ab August muss die neue Saison da sein (sports/nfl/scripts/roll-season.js stellt um, sobald die Liga verlängert ist)
  for (const [lg, file, name, app] of [['bwp', 'espn-sync', 'ESPN_SEASON', 'ESPN'], ['dope', 'league-config', 'LEAGUE_SEASON', 'Sleeper']]) safe(`${lg}-saison`, () => {
    const shown = load(`leagues/${lg}/js/${file}.js`, name), year = NOW.getUTCFullYear(), ok = shown >= year || NOW.getUTCMonth() < 7;
    check(`${lg}-saison`, ok, `Saison ${shown}`, renew(LEAGUES[lg].name, year, app, [lg], 7 * 24));
  });
  for (const [lg, L] of Object.entries(LEAGUES)) safe(`${lg}-aufstellung`, () => {
    const key = `${lg}-aufstellung`, w = cal.week, A = load(`leagues/${lg}/data/lineup-check.js`, 'LINEUP_CHECK') || {};
    if (!w || !inSeason) { facts[key] = { ok: true, text: 'Pause bis zum Saisonstart' }; return; }
    if (NOW < wednesday(w).getTime() + 3.5 * H) { facts[key] = { ok: true, text: `Woche ${w} ab ${fmt(wednesday(w))}` }; return; }
    const n = (A.issues || []).filter(x => x.type !== 'wackelt' && !x.ok).length;
    check(key, A.week === w && NOW - new Date(A.checked) < 6 * H, `Woche ${w}, ${n ? `${n} offen` : 'alles komplett'}`, { job: L.live, leagues: [lg], grace: 12, title: `${L.name}: Aufstellungs-Check steht`, text: `Letzter Check ${A.checked ? fmt(A.checked) : 'unbekannt'}, Woche ${A.week || '?'} (erwartet: Woche ${w}). Leere Plätze, Bye oder Out fallen so nicht auf.` });
  });
  safe('bwp-report', () => {
    const S = load('leagues/bwp/data/status-report.js', 'STATUS_REPORT_DATA') || {}, stale = (S.leagues || []).filter(l => l.stale);
    if (!inSeason) { facts['bwp-report'] = { ok: true, text: 'Pause bis zum Saisonstart' }; return; }
    check('bwp-report', NOW - new Date(S.generatedAt) < 10 * H, `${(S.leagues || []).length} Ligen`, { job: 'bwp-live', leagues: ['bwp'], title: 'Status Report veraltet', text: `Letzter Stand ${fmt(S.generatedAt)}.` });
    if (stale.length) check('bwp-report-ligen', false, `${stale.length} ohne Antwort`, { job: null, leagues: ['bwp'], grace: 96, title: 'Status Report: einzelne Ligen ohne neue Daten', text: `${stale.map(l => `„${l.leagueName}“ (${l.owner})`).join(', ')}: ESPN oder Sleeper liefert nichts Neues, die Seite zeigt den letzten Stand.`, todo: 'report' });
  });
  // sportweite NFL-Daten: nflverse liefert die letzte Woche meist bis Dienstagabend
  safe('nfl', () => {
    const N = (f, n) => load(`sports/nfl/data/${f}.js`, n), S = cal.season, w = cal.done(40), leagues = ['bwp', 'dope'];
    const nfl = (key, title, have) => check(key, !w || have >= w, w ? `Woche ${have}` : 'wartet auf Woche 1', { job: 'nfl-sync', leagues, grace: 48, title: `${title} hängt bei Woche ${have}`, text: `Woche ${w} ist seit ${w ? ago(cal.weeks[w].last) : ''} gespielt, die Daten stehen noch bei Woche ${have}.` });
    const top = o => Math.max(0, ...Object.keys(o || {}).map(Number));
    nfl('nfl-power', 'NFL Power Score', top(((N('nfl-power-score', 'NFL_POWER_SCORE') || {})[S] || {}).weeks));
    nfl('nfl-tabelle', 'NFL-Tabelle', top((N('nfl-power-rankings', 'NFL_STANDINGS') || {})[S]));
    nfl('nfl-advantage', 'Matchup Advantage', Number(cal.MA.statSeason) === S ? cal.MA.throughWeek || 0 : 0);
    const O = N('opportunity', 'OPPORTUNITY') || {}; nfl('nfl-opportunity', 'Opportunity Radar', Number(O.season) === S ? O.lastWeek || 0 : 0);
    const wk = (f, n) => { const x = N(f, n) || {}; return Number(((x.seasons || {})[S] || {}).weeks) || 0; };
    nfl('nfl-airyards', 'Air Yards', wk('air-yards', 'AIR_YARDS'));
    nfl('nfl-dna', 'Player DNA', wk('player-dna', 'PLAYER_DNA'));
    nfl('nfl-style', 'Player Style', wk('player-style', 'PLAYER_STYLE'));
  });
  safe('nfl-namen', () => names(check, 'nfl-namen', load('sports/nfl/data/name-check.js', 'NAME_CHECK'), ['bwp', 'dope']));
  safe('nfl-werte', () => {
    const M = load('sports/nfl/data/trade-values.js', 'TRADE_VALUES_META') || {}, n = (load('sports/nfl/data/trade-values.js', 'TRADE_VALUES') || []).length;
    check('nfl-werte', NOW - new Date(M.updated) < 8.5 * DAY && n >= 300, `${n} Spieler, ${(M.sources || []).length} Quellen`, { job: 'nfl-trade-values', leagues: ['bwp', 'dope'], grace: 48, title: 'Trade-Werte veraltet', text: `Letzter Stand ${fmt(M.updated)}, ${n} Spieler.` });
  });
  safe('nfl-konsens', () => {
    // asof = Tag der letzten Änderung; außerhalb von September bis April bewegt sich das Board nicht
    const B = load('sports/nfl/data/prospect-board.js', 'PROSPECT_BOARD') || {}, m = NOW.getUTCMonth() + 1;
    check('nfl-konsens', (m > 4 && m < 9) || NOW - new Date(B.asof) < 35 * DAY, `Draft-Board vom ${String(B.asof).split('-').reverse().join('.')}`, { job: null, leagues: ['bwp', 'dope'], grace: 96, title: 'Konsens-Board steht still', text: `Letzte Änderung am ${String(B.asof).split('-').reverse().join('.')}. Die übrigen College-Daten sind davon nicht betroffen.` });
  });
  safe('nfl-college', () => {
    // Laufende College-Zahlen: solange gespielt wird, jeden Tag. Die Quelle erlaubt 1.000 Abrufe im Monat (lib/cfbd.js)
    const M = (load('sports/nfl/data/college-scouting.js', 'COLLEGE_SCOUTING') || {}).meta || {}, { playing } = require('../sports/nfl/scripts/lib/cfbd'), leagues = ['bwp', 'dope'], stand = `Zahlen vom ${fmt(M.lastSync)}`;
    if (M.quotaUntil && NOW < new Date(M.quotaUntil)) {
      check('nfl-college', false, `${stand}, weiter am ${day(M.quotaUntil)}`, { job: null, leagues, grace: Infinity, at: M.lastSync, next: M.quotaUntil, title: 'College-Zahlen pausieren', text: `Die Abrufe bei der Quelle sind für diesen Monat aufgebraucht. Der erste Lauf am ${day(M.quotaUntil)} holt alles nach, zu tun ist nichts.` });
      return;
    }
    const tue = new Date(NOW); while (new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', weekday: 'short' }).format(tue) !== 'Tue' || (+tue === +NOW && NOW.getUTCHours() >= 9)) tue.setUTCDate(tue.getUTCDate() + 1);
    check('nfl-college', !playing(NOW) || NOW - new Date(M.lastSync) < 50 * H, stand, { next: playing(NOW) ? undefined : `${tue.toISOString().slice(0, 10)}T00:00:00.000Z`, job: 'nfl-college-scouting', leagues, grace: 48, at: M.lastSync, title: 'College-Zahlen veraltet', text: `Letzter Abruf ${fmt(M.lastSync)}, sonst jeden Tag um 10 Uhr.` });
  });
  safe('nfl-modelle', () => {
    // Comps, Draft Range und Rookie-Kurve lernen im täglichen College-Lauf von selbst dazu, sobald ein Jahrgang fertig ist
    const open = require('../sports/nfl/scripts/college-models').due(NOW, HUB), late = open.filter(d => NOW - new Date(d.since) > 10 * DAY), names = l => l.map(d => d.title).join(', ');
    check('nfl-modelle', !late.length, late.length ? `überfällig: ${names(late)}` : open.length ? `wird gerechnet: ${names(open)}` : 'aktuell', { job: null, leagues: ['bwp', 'dope'], title: 'College Scouting: Modelle ohne neuen Jahrgang',
      text: `${names(late)} sollte${late.length > 1 ? 'n' : ''} seit ${late.length ? ago(late[0].since) : ''} neu gerechnet sein. Die Seite nimmt so lange den alten Stand, die laufenden College-Zahlen sind davon nicht betroffen.`,
      url: `https://github.com/${REPO}/actions/workflows/nfl-college-scouting.yml`, urlText: 'Läufe ansehen' });
  });
  nbaChecks(check, safe);
  return { problems: out, facts, inSeason: !!inSeason };
}

// sports/nba/scripts/check-names.js, sports/nfl/scripts/check-names.js: Schreibweisen, die vielleicht denselben Spieler meinen. Nur ein Hinweis, keine Mail
function names(check, key, data, leagues) {
  const o = (data || {}).open || [];
  check(key, !o.length, o.length ? `${o.length} unklar` : 'alle zugeordnet', { job: null, leagues, grace: Infinity, title: o.length === 1 ? 'Ein Spielername ist unklar' : `${o.length} Spielernamen sind unklar`, text: `${o.slice(0, 4).map(x => `${x.name} (${x.quelle}) könnte ${x.vielleicht.join(' oder ')} sein`).join('. ')}. Solange fehlen dort Werte. Zum Klären reicht ein Satz in einem Claude-Chat.` });
}

// Spielzeit der NBA (Hauptrunde). Rund um das All-Star-Wochenende kommen ein paar Tage keine Spiele (gap)
function nbaSeason() {
  const m = NOW.getUTCMonth() + 1, d = NOW.getUTCDate();
  return { m, d, on: m >= 11 || m <= 3 || (m === 10 && d >= 26) || (m === 4 && d <= 10), gap: m === 2 && d >= 11 && d <= 24 ? 6 : 0 };
}

// Der US-Manager beginnt jeden Herbst neu. Solange die Startgehälter der neuen Saison fehlen (usm-base.js), ist hier Pause
function usmSeason() {
  const { m, on } = nbaSeason();
  try { return on && load('leagues/usm/data/usm-base.js', 'USM_BASE').date >= `${NOW.getUTCFullYear() - (m < 8 ? 1 : 0)}-08-01`; } catch (e) { return on; }
}

// Meldung, wenn eine Liga noch nicht für die neue Saison verlängert ist: Das kann nur ihr LM
const renew = (name, season, app, leagues, grace) => ({ job: null, leagues, grace, title: `${name}: Liga ist noch nicht für ${season} verlängert`, text: `Bei ${app} gibt es die Liga für ${season} noch nicht, der Hub zeigt deshalb weiter die alte Saison. Sobald sie verlängert ist, stellt er sich innerhalb einer Stunde von selbst um.`, todo: 'verlaengern' });

// Basketball: erst die NBA-Daten für alle, dann die einzelnen Ligen
function nbaChecks(check, safe) {
  const data = lg => (f, n) => load(`leagues/${lg}/data/${f}.js`, n), NB = (f, n) => load(`sports/nba/data/${f}.js`, n), CAT9 = ['tthq', 'funkytown'], NBA = [...CAT9, 'bbc', 'usm'];
  const head = f => fs.readFileSync(path.join(HUB, f), 'utf8').slice(0, 3000), top = o => Object.keys(o || {}).sort().pop() || '', sum = o => Object.values(o || {}).reduce((x, l) => x + l.length, 0);
  const at = day => new Date(`${day}T12:00:00Z`), old = d => (NOW - new Date(d)) / DAY, de = d => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit' }).format(new Date(d));
  const { m, d, on, gap } = nbaSeason();
  let last = ''; // letzter Spieltag in den Daten

  // ----- NBA-Daten -----
  safe('nba-kader', () => {
    // Irgendein Spieler hat fast jeden Tag Geburtstag oder wechselt. Steht die Datei länger, speichert der Lauf nicht (so passiert vom 29.10. bis 23.12.2026)
    const R = NB('nba-rosters', 'NBA_ROSTERS') || {}, n = sum(R.teams);
    check('nba-kader', n >= 350 && old(R.updated) < 6, `${n} Spieler, Stand ${de(R.updated)}`, { job: 'nba-rosters', leagues: CAT9, grace: 72, title: 'NBA-Kader veraltet', text: `${n} Spieler, Stand ${day(new Date(R.updated))}. Betroffen sind die NBA-Teams in den Dynasty Rankings und im Waiver.` });
  });
  safe('nba-namen', () => names(check, 'nba-namen', NB('name-check', 'NAME_CHECK'), NBA));
  safe('nba-boxscores', () => { // Tageswerte und die ausführlichen Box Scores entstehen in zwei Schritten, der ältere Stand zählt
    last = top((NB('livescores-daily', 'LIVESCORES_DAILY') || {}).nba);
    const full = top((NB('livescores-boxscores', 'LIVESCORES_BOXSCORES') || {}).nba), have = full < last ? full : last;
    check('nba-boxscores', !on || old(at(have)) < 2.6 + gap, on ? `Spiele bis ${de(at(have))}` : 'Pause bis zum Saisonstart', { job: 'nba-sync', leagues: NBA, grace: 48, title: 'Box Scores fehlen', text: `Der letzte Spieltag in den Daten ist der ${have ? day(at(have)) : '–'}. Betroffen sind alle Statistiken, Rankings und Live Projections.` });
  });
  safe('nba-saison', () => {
    const have = top(((NB('livescores-season', 'LIVESCORES_SEASON') || {}).season || {}).nba);
    check('nba-saison', !on || !last || at(last) - at(have) < 1.5 * DAY, on ? `Stand ${de(at(have))}` : 'Saison abgeschlossen', { job: 'nba-sync', leagues: CAT9, grace: 36, title: 'Saison-Stats hängen', text: `Box Scores gibt es bis ${de(at(last))}, die Saison-Stats enden am ${day(at(have))}.` });
  });
  safe('nba-live', () => {
    const f = 'sports/nba/data/live-projections.js', built = (head(f).match(/Zuletzt gebaut: (\d{4}-\d\d-\d\d)/) || [])[1], n = Object.keys(NB('live-projections', 'LIVE_PROJECTIONS') || {}).length;
    check('nba-live', (!on || old(at(built)) < 2.6 + gap) && n >= 350, `${n} Spieler`, { job: 'nba-sync', leagues: NBA, grace: 36, title: 'Live Projections veraltet', text: `Zuletzt gerechnet am ${built ? de(at(built)) : 'unbekannt'}, ${n} Spieler. Betroffen ist alles, was in die Zukunft schaut: Planer, Waiver, Trades und Team Analytics.` });
  });
  safe('nba-projektionen', () => {
    // BBM und Hashtag brauchen ein Login, das Update macht Claude sonntags über den Browser. Erst nach zwei verpassten Sonntagen kommt eine Mail
    const iso = (head('sports/nba/data/projections-consensus.js').match(/Quellen-Update (\d{4}-\d\d-\d\d)/) || [])[1], when = `${iso}T19:40:00Z`;
    check('nba-projektionen', !on || old(when) < 8.5, `Stand ${de(when)}`, { job: null, leagues: NBA, grace: 7 * 24, at: when, title: 'Wochen-Update der Projektionen fehlt', text: `Basketball Monster und Hashtag stehen auf dem ${day(when)}. Das Update macht Claude sonntags über den Browser am PC. So lange zählen die alten Projektionen, die Spiele der Saison fließen weiter jeden Tag ein.`, todo: 'projektionen' });
  });
  safe('nba-pbp', () => {
    const M = (NB('pbp-insights', 'PBP_INSIGHTS') || {}).meta || {};
    check('nba-pbp', !on || !last || at(last) - at(M.through) < 4.5 * DAY, `Spiele bis ${de(at(M.through))}`, { job: null, leagues: [...CAT9, 'bbc'], grace: Infinity, at: M.assetUpdated && new Date(M.assetUpdated).toISOString(), title: 'Play-by-Play macht Pause', text: `Ramiro Bentes hat seit dem ${day(at(M.through))} keine neuen Spiele veröffentlicht. Rollen, Profiteure und Team-Profile bleiben so lange auf diesem Stand, zu tun ist nichts.` });
  });
  safe('nba-teams', () => {
    // Endet die jüngste Woche vor mehr als vier Tagen, stimmt die Zuordnung der Wochen nicht (so passiert vom 8.11. bis 23.12.2026)
    const P = NB('nba-power-rankings', 'NBA_POWER_RANKINGS') || {}, w = (P.weeks || []).slice(-1)[0] || {};
    check('nba-teams', !on || m === 4 || (old(P.generatedAt) < 2.2 && old(at(w.throughDate)) < 4.5 + gap), `${w.label || '–'}, bis ${w.throughDate ? de(at(w.throughDate)) : '–'}`, { job: null, leagues: [...CAT9, 'bbc'], grace: 72, at: P.generatedAt, title: 'NBA-Teams veraltet', text: `Bilanz und Ratings reichen nur bis ${w.throughDate ? de(at(w.throughDate)) : 'unbekannt'}, gerechnet am ${fmt(P.generatedAt)}.` });
  });
  safe('nba-verletzte', () => { // geschrieben wird nur, wenn sich etwas ändert, in der Saison mehrmals am Tag
    const I = NB('injuries', 'NBA_INJURIES') || {}, n = Object.keys(I.players || {}).length;
    check('nba-verletzte', !on || (n >= 20 && old(I.updated) < 2.6 + gap), `${n} Spieler, Stand ${de(I.updated)}`, { job: 'nba-sync', leagues: ['usm'], grace: 48, title: 'Verletzungsliste steht still', text: `Letzte Änderung am ${day(new Date(I.updated))}, ${n} Spieler. Betroffen sind Gehälter, Plan und Trade-Finder.` });
  });
  safe('nba-board', () => {
    const B = NB('prospect-board-nba', 'PROSPECT_BOARD_NBA') || {}, bad = Object.values(B.sources || {}).filter(x => x && x.stale).length;
    check('nba-board', (m > 6 && m < 11) || old(at(B.asof)) < 17, `Board vom ${de(at(B.asof))}${bad ? `, ${bad} Quellen ohne neuen Stand` : ''}`, { job: 'nba-prospect-board', leagues: ['tthq'], grace: 96, title: 'Konsens-Board der Prospects steht still', text: `Letzte Änderung am ${de(at(B.asof))}, sonst jeden Dienstag.` });
  });
  safe('nba-college', () => {
    const M = (load('sports/cbb/data/college-prospects.js', 'COLLEGE_PROSPECTS') || {}).meta || {}, when = M.statsAt || M.built, season = m >= 11 || m <= 3;
    check('nba-college', !season || (m === 11 && d < 12) || old(when) < 2.6, `Statistiken vom ${de(when)}`, { job: null, leagues: ['tthq'], grace: Infinity, at: when, title: 'College-Statistiken machen Pause', text: `Barttorvik antwortet seit dem ${day(when)} nicht. Prospects und Draft Range bleiben so lange auf diesem Stand, zu tun ist nichts.` });
  });

  // ----- Taco Tuesday und Funkytown (neun Kategorien, gleiche Skripte) -----
  for (const [lg, teams, min] of [['tthq', 12, 200], ['funkytown', 8, 110]]) { // Funkytown schwankt zwischen 10 und 12 Teams
    const D = data(lg), name = NAMES[lg], job = `${lg}-sync`, leagues = [lg];
    safe(`${lg}-kader`, () => {
      // Antwortet ESPN nicht, bleibt der Lauf trotzdem grün: Dann verrät nur der Zeitstempel, dass die Kader stehen
      const R = D('rosters-live', 'ROSTERS_LIVE') || {}, n = Object.keys(R).length, players = sum(R), when = (head(`leagues/${lg}/data/rosters-live.js`).match(/Zuletzt synchronisiert: (\S+)/) || [])[1], full = n >= teams && (!on || players >= min);
      check(`${lg}-kader`, full && old(when) < 0.5, `${players} Spieler, ${n} Teams`, { job, leagues, grace: full ? 12 : 24, at: when, title: `${name}: Kader ${full ? 'veraltet' : 'unvollständig'}`, text: full ? `Der letzte Abruf bei ESPN hat am ${fmt(when)} geklappt.` : `Nur ${players} Spieler in ${n} von ${teams} Teams.` });
    });
    safe(`${lg}-ergebnisse`, () => {
      const W = D('week-stats', 'WEEK_STATS') || {}, M = (D('season-matchups', 'SEASON_MATCHUPS') || []).find(x => x.current) || {}, have = Math.max(0, ...Object.keys(M.weeks || {}).map(Number)), want = Math.max(0, (W.current || 1) - 1);
      if (!on) { check(`${lg}-ergebnisse`, true, 'Pause bis zum Saisonstart', {}); return; }
      check(`${lg}-ergebnisse`, have >= Math.min(want, M.regularSeasonWeeks || want) && old(W.updated) < 1.3, `Woche ${W.current}`, { job, leagues, grace: 36, title: `${name}: Ergebnisse hängen`, text: `Es läuft Woche ${W.current}, in der Tabelle steht Woche ${have}. Wochen-Stats vom ${fmt(W.updated)}.` });
    });
    safe(`${lg}-waiver`, () => {
      const f = `leagues/${lg}/data/best-available-board.js`, when = (head(f).match(/Zuletzt aktualisiert: (\d{4}-\d\d-\d\d)/) || [])[1];
      check(`${lg}-waiver`, old(at(when)) < 2.1, `Stand ${de(at(when))}`, { job, leagues, grace: 36, title: `${name}: Best Available veraltet`, text: `Zuletzt gerechnet am ${day(at(when))}. Betroffen sind Waiver und Cat Web.` });
    });
  }
  safe('tthq-dynasty', () => { // dreimal pro Saison im TTHQ-Sync (leagues/tthq/scripts/dynasty-ranks.js). next bleibt stehen, bis gemischt ist
    const M = data('tthq')('rankings', 'DYNASTY_META') || {}, due = new Date(`${M.next}T08:00:00Z`);
    check('tthq-dynasty', (NOW - due) / DAY < 1.5, `${M.label}, gemischt am ${de(at(M.date))}`, { job: null, leagues: ['tthq'], grace: 5 * 24, at: at(M.date).toISOString(), next: due.toISOString(), title: 'Dynasty-Ränge nicht neu gemischt', text: `Fällig war der ${day(due)}, die Liste steht noch auf dem ${day(at(M.date))}. Der Grund steht im TTHQ-Sync, Schritt „Dynasty-Ränge“. Meist antwortet Hashtag Basketball nicht, oder eine Liste passt nicht zur letzten.` });
  });
  safe('tthq-listen', () => { // nur Info: von wann sind die drei Listen?
    const L = JSON.parse(fs.readFileSync(path.join(HUB, 'leagues/tthq/data/dynasty-state.json'), 'utf8')).lists;
    const when = s => de(at(s)) + (old(at(s)) > 300 ? s.slice(0, 4) : '');
    check('tthq-listen', true, `Hashtag ${when(data('tthq')('hashtag', 'HASHTAG_META').date)}, Matt ${when(L.matt.date)}, MFHFB ${when(L.mfhfb.date)}`, {});
  });

  // ----- Banana Boat Crew (Points) -----
  const BB = data('bbc'), bbc = { job: 'bbc-sync', leagues: ['bbc'] };
  safe('bbc-kader', () => {
    const R = BB('rosters-live', 'ROSTERS_LIVE') || {}, I = BB('league-info', 'LEAGUE_INFO') || {}, n = Object.keys(R).length, players = sum(R), full = n >= 8 && (!on || players >= n * 9);
    check('bbc-kader', full && old(I.syncedAt) < 0.5, `${players} Spieler, ${n} Teams`, { ...bbc, grace: full ? 12 : 24, at: I.syncedAt, title: `Banana Boat Crew: Kader ${full ? 'veraltet' : 'unvollständig'}`, text: full ? `Der letzte Abruf bei ESPN hat am ${fmt(I.syncedAt)} geklappt.` : `Nur ${players} Spieler in ${n} Teams.` });
  });
  safe('bbc-ergebnisse', () => {
    const I = BB('league-info', 'LEAGUE_INFO') || {}, W = BB('week-stats', 'WEEK_STATS') || {}, M = I.matchups || [], want = Math.max(0, (I.currentPeriod || 1) - 1);
    if (!on) { check('bbc-ergebnisse', true, 'Pause bis zum Saisonstart', {}); return; }
    const have = Math.max(0, ...M.filter(x => x.winner && x.winner !== 'UNDECIDED').map(x => x.p));
    check('bbc-ergebnisse', have >= want && old(W.updated) < 1.3, `Woche ${I.currentPeriod}`, { ...bbc, grace: 36, title: 'Banana Boat Crew: Ergebnisse hängen', text: `Es läuft Woche ${I.currentPeriod}, entschieden ist Woche ${have}. Wochen-Stats vom ${fmt(W.updated)}.` });
  });
  safe('bbc-punkte', () => {
    const M = (BB('points', 'POINTS') || {}).meta || {};
    check('bbc-punkte', !on || (M.players >= 350 && (!last || at(last) - at(M.through) < 1.5 * DAY)), on ? `${M.players} Spieler, Spiele bis ${de(at(M.through))}` : 'Pause bis zum Saisonstart', { ...bbc, grace: 36, title: 'Banana Boat Crew: Fantasy-Punkte hängen', text: `Box Scores gibt es bis ${last ? de(at(last)) : '–'}, die Fantasy-Punkte enden am ${M.through ? day(at(M.through)) : '–'}. Betroffen sind Rankings, Waiver, Planer und Trade Analyzer.` });
  });

  // ----- Saisonwechsel: Endstand gesichert, Liga für die neue Saison verlängert? (sports/nba/scripts/roll-season.js) -----
  const Y = NBA_SEASON.of(NOW), md = NOW.toISOString().slice(5, 10), sname = NBA_SEASON.name(Y);
  for (const lg of [...CAT9, 'bbc']) safe(`${lg}-saison`, () => {
    const D = data(lg), shown = (D('rosters-live', 'TEAM_RECORDS_LIVE') || {}).season, key = `${lg}-saison`, now = shown ? `Saison ${NBA_SEASON.name(shown - 1)}` : 'Saison unbekannt';
    if (md >= '04-14' && md < '08-01') { // Finale ist Ende März
      const end = (D('season-history', 'SEASON_HISTORY') || []).find(x => x.key === NBA_SEASON.tag(Y));
      check(key, end, end ? `Endstand ${sname} gesichert` : now, { job: `${lg}-sync`, leagues: [lg], grace: 14 * 24, title: `${NAMES[lg]}: Endstand ${sname} fehlt`, text: 'ESPN hat nach dem Finale noch keine Endplätze gemeldet. Spätestens beim Umstellen auf die neue Saison wird er nach der Setzliste geschätzt.' });
      return;
    }
    const next = lg === 'bbc' && md < '10-25' ? D('next-season', 'NEXT_SEASON') : null; // hier wird erst zum Draft umgestellt
    const ok = md < '08-01' || shown >= NBA_SEASON.espn(Y) || !!next;
    check(key, ok || md < '09-15', next ? `${now}, Draft ${next.date ? de(next.date) : 'noch ohne Termin'}` : ok ? now : `${now}, wartet auf ESPN`, renew(NAMES[lg], sname, 'ESPN', [lg], 5 * 24));
  });
  safe('nba-vorsaison', () => { // Mitte April entsteht die Statistik der ganzen Saison (build-last-season-stats.js)
    const y = NBA_SEASON.finished(NOW)[0], f = `last-season-stats-${NBA_SEASON.tag(y)}.js`;
    check('nba-vorsaison', fs.existsSync(path.join(HUB, 'sports/nba/data', f)), `Statistik ${NBA_SEASON.name(y)}`, { job: 'nba-sync', leagues: CAT9, grace: 72, title: `Statistik der Saison ${NBA_SEASON.name(y)} fehlt`, text: 'Sie entsteht Mitte April aus allen Box Scores (Schritt „Saison-Statistik“ im NBA Sync). Betroffen sind Cat Web, Matchup-Planer und die Rookie-Erkennung.' });
  });

  // ----- US-Manager (basketball.de rechnet täglich um 12 Uhr ab, sonntags um 22 Uhr kommen die neuen Gehälter) -----
  const US = data('usm'), usm = { job: 'usm-sync', leagues: ['usm'], todo: 'usm' }, berlin = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(d), back = n => berlin(NOW - n * DAY);
  const passed = (iso, time) => NOW >= zoned(iso, time, 'Europe/Berlin'), play = usmSeason(), pause = key => check(key, true, 'Pause bis zum Saisonstart', {});
  safe('usm-stand', () => {
    if (!play) { pause('usm-stand'); return; }
    const L = US('usm-live', 'USM_LIVE') || {}, want = passed(back(0), '13:40') ? back(0) : back(1);
    check('usm-stand', L.date >= want && (L.players || []).length >= 12, `Spieltag ${de(at(L.gameday))}`, { ...usm, at: L.updated, title: 'US-Manager: Kader und Rangliste veraltet', text: `Letzter Stand vom ${fmt(L.updated)}. basketball.de rechnet jeden Tag um 12 Uhr ab. Betroffen sind Übersicht, Plan und Mein Team.` });
  });
  safe('usm-gehaelter', () => {
    if (!play || m === 10 || (m === 11 && d < 23)) { pause('usm-gehaelter'); return; } // erste neue Gehälter Mitte November
    const S = US('usm-snapshots', 'USM_SNAPSHOTS') || [], have = (S[S.length - 1] || {}).date || '';
    let sun = 0; while (at(back(sun)).getUTCDay()) sun++;
    if (!passed(berlin(at(back(sun)).getTime() + DAY), '13:40')) sun += 7; // Reserve ist der Montagslauf um 12:35 Uhr
    check('usm-gehaelter', have >= back(sun), `Preise vom ${de(at(have))}`, { ...usm, at: have ? at(have).toISOString() : undefined, title: 'US-Manager: neue Gehälter fehlen', text: `Die Gehälter stehen auf dem ${day(at(have))}, neue gab es am ${day(at(back(sun)))} um 22 Uhr. Betroffen sind Gehälter, Plan und Trade-Finder.` });
  });
  safe('usm-spielplan', () => {
    const P = US('usm-schedule', 'USM_SCHEDULE') || {}, R = US('usm-roles', 'USM_ROLES') || {}, when = new Date(Math.min(at(P.fetched), new Date(R.updated)));
    check('usm-spielplan', !play || old(when) < 2.6, `Stand ${de(when)}`, { ...usm, grace: 48, at: old(when) > 1.5 ? when.toISOString() : undefined, title: 'US-Manager: Spielplan oder Rollen veraltet', text: `Spielplan vom ${de(at(P.fetched))}, Rollen vom ${de(R.updated)}, sonst jeden Tag. Betroffen sind Plan und Trade-Finder.` });
  });
  safe('usm-perfekt', () => { // montags, mit den Spielen bis Sonntag
    const P = US('usm-hindsight', 'USM_HINDSIGHT') || {};
    check('usm-perfekt', !play || m === 10 || old(at(P.through)) < 9.5, `Spiele bis ${de(at(P.through))}`, { ...usm, grace: 72, at: P.updated, title: 'US-Manager: Perfekter Verlauf veraltet', text: `Gerechnet mit den Spielen bis ${de(at(P.through))}, sonst jeden Montag.` });
  });
}

// ---------- 3. Website ----------
// Liegt der älteste noch nicht veröffentlichte Commit länger als 75 Minuten zurück?
function siteCheck() {
  const deps = gh(`${API}/deployments?environment=github-pages&per_page=15`, { optional: true }) || [];
  const live = deps.find(d => ((gh(`${API}/deployments/${d.id}/statuses?per_page=10`, { optional: true }) || []).some(s => s.state === 'success')));
  if (!live) return { ok: null, problem: null };
  const cmp = gh(`${API}/compare/${live.sha}...main`, { optional: true }), first = cmp && (cmp.commits || [])[0];
  const since = first && first.commit.committer.date, lag = since ? NOW - new Date(since) : 0;
  return { ok: live.created_at, problem: lag > 75 * 60e3 ? { key: 'website', job: 'pages', leagues: ALL, grace: 4, title: 'Website wird nicht veröffentlicht', text: `Die Daten im Repo sind neuer als die Website, seit ${ago(since)} kam keine Veröffentlichung durch.` } : null };
}

// ---------- 4. Takt ----------
function clockCheck() {
  // Neustarts des Wächters selbst (github-actions[bot]) zählen nicht als Lebenszeichen von cron-job.org
  const r = ((gh(`${API}/actions/workflows/nba-sync.yml/runs?event=workflow_dispatch&per_page=10`, { optional: true }) || {}).workflow_runs || []).find(x => ((x.triggering_actor || x.actor || {}).login || '') !== 'github-actions[bot]');
  const last = r ? r.created_at : null, h = last ? (NOW - new Date(last)) / H : Infinity;
  return { last, ok: h < 3.2, problem: h < 3.2 ? null : { key: 'takt', job: null, leagues: ALL, grace: 4, title: 'Der Taktgeber steht', text: `cron-job.org hat seit ${last ? ago(last) : 'langem'} keinen Lauf mehr gestartet. Meist ist der GitHub-Token abgelaufen. ${list(Object.values(NAMES))} laufen weiter, nur unpünktlicher: Überfällige Läufe startet der Wächter selbst.` } };
}

// ---------- 5. Einträge ----------
// Normal übernimmt eintragen.yml ein Issue in einer Minute. Liegt eins länger offen, holt ein Neustart es nach.
function entryCheck() {
  const open = (gh(`${API}/issues?state=open&creator=${OWNER}&per_page=50`, { optional: true }) || [])
    .filter(i => !i.pull_request && String(i.title).startsWith('✍') && NOW - new Date(i.created_at) > 20 * 60e3).sort((a, b) => a.number - b.number);
  const n = open.length, names = open.slice(0, 3).map(i => `#${i.number} „${i.title.replace(/^✍\uFE0F?\s*/, '')}“`).join(', ');
  return { fact: { ok: !n, text: n ? `${n} offen` : 'nichts offen' }, problem: n ? { key: 'eintraege', job: 'eintragen', leagues: ['bwp', 'dope'], grace: 6, title: n === 1 ? 'Ein Eintrag wartet' : `${n} Einträge warten`, text: `Noch nicht übernommen: ${names}${n > 3 ? ' …' : ''}. Der älteste liegt seit ${ago(open[0].created_at)} da.`, url: open[0].html_url, urlText: 'Zum Eintrag' } : null };
}

// ESPN-Anmeldung direkt testen (nur wenn bei einer privaten ESPN-Liga etwas hängt): true | false | null = ESPN antwortet nicht
async function espnLogin() {
  if (FX) return FX.espnLogin === undefined ? true : FX.espnLogin;
  if (!process.env.ESPN_S2 || !process.env.SWID) return process.env.GITHUB_ACTIONS ? false : null;
  const { espnSeason, espnCookie, BWP_LEAGUE } = require('../sports/nfl/scripts/lib/espn-ffl');
  const season = load('leagues/bwp/js/espn-sync.js', 'ESPN_SEASON');
  for (let i = 1; i <= 3; i++) {
    const res = await fetch(`${espnSeason(season)}/leagues/${BWP_LEAGUE}?view=mStatus`, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...espnCookie() } }).catch(() => ({ status: 0 }));
    if (res.ok) return true;
    if (res.status === 401 || res.status === 403) return false;
    sleep(3000 * i);
  }
  return null;
}

// ---------- Anleitungen ----------
const TODO = {
  'espn-login': [
    'Am PC auf https://fantasy.espn.com einloggen.',
    'F12 drücken → „Application“ (Firefox: „Web-Speicher“) → Cookies → fantasy.espn.com.',
    'Die Werte von `espn_s2` und `SWID` kopieren (SWID mit den geschweiften Klammern).',
    `https://github.com/${REPO}/settings/secrets/actions öffnen, bei \`ESPN_S2\` und \`SWID\` auf den Stift gehen, neuen Wert einfügen, speichern.`,
    'Fertig. Der Wächter merkt es beim nächsten Lauf und holt alles nach. Die Werte bitte nirgends sonst eintragen, auch nicht hier.',
  ],
  takt: [
    'https://github.com/settings/tokens öffnen und den Token für cron-job.org verlängern („Regenerate“).',
    'Bei https://console.cron-job.org den Job für den NBA Sync öffnen und im Header „Authorization“ den alten Token ersetzen.',
    'Dort „Testlauf“ starten. Kommt HTTP 204 zurück, läuft der Takt wieder. Den Token bitte nirgends sonst eintragen, auch nicht hier.',
  ],
  verlaengern: ['Die Liga in der App öffnen. Dem LM bzw. Commish bieten ESPN („Reactivate League“) und Sleeper („Renew League“) dort an, sie für die neue Saison zu verlängern.', 'Fertig. Der Hub merkt es von selbst und stellt sich um.', 'Geht die Liga nicht weiter? Dann kurz in einen Claude-Chat im Projekt MFHFBHQ schreiben, damit diese Prüfung rausfällt.'],
  eintraege: ['Den Lauf „Eintragen (Foodball + DOPE)“ auf ' + `https://github.com/${REPO}/actions/workflows/eintragen.yml` + ' ansehen, dort steht der Grund.', 'Eilt es nicht: Der Wächter versucht es einmal am Tag weiter.'],
  usm: ['Den Link oben öffnen und im Lauf auf den roten Schritt schauen (ohne Link: ' + `https://github.com/${REPO}/actions/workflows/usm-sync.yml` + ').', `Steht dort „Falsche Logindaten“: Passwort bei basketball.de prüfen und auf https://github.com/${REPO}/settings/secrets/actions die Secrets \`USM_USER\` und \`USM_PASS\` erneuern.`, 'Sonst hat basketball.de meist die Seite umgebaut. Dann diesen Text in einen Claude-Chat im Projekt MFHFBHQ kopieren.'],
  report: ['Hat jemand sein Team dort noch? Wenn nicht, kann die Liga aus `leagues/bwp/js/status-report-config.js` raus.', 'Bei Ligen von TeamBeermode sind oft seine Cookies abgelaufen: Secrets `ESPN_S2_FELIX` und `SWID_FELIX` erneuern.'],
  projektionen: ['Am PC die Claude-App öffnen, im Projekt MFHFBHQ einen neuen Chat starten und schreiben: „Mach bitte das Projections-Update (BBM + Hashtag) aus sports/nba/README.md“.', 'Eilt es nicht: Die Seiten laufen mit dem letzten Stand weiter.'],
  code: ['Hier hilft meist nur ein Blick ins Skript, oft hat die Quelle ihr Format geändert.', 'Am schnellsten: diesen Text in einen Claude-Chat im Projekt MFHFBHQ kopieren.'],
};

(async () => {
  console.log(`Wächter ${fmt(NOW)}${DRY ? ' (Test)' : ''}`);
  if (process.env.WAECHTER_TESTMELDUNG === '1') return testMessage();
  const prev = gh(`${API}/contents/status.json?ref=status`, { optional: true });
  let old = {}; try { old = prev && prev.content ? JSON.parse(Buffer.from(prev.content, 'base64').toString('utf8')) : {}; } catch (e) { /* neu anfangen */ }
  const before = Object.fromEntries((old.problems || []).map(p => [p.key, p]));
  const restarts = {}; Object.entries(old.restarts || {}).forEach(([k, l]) => { const x = l.filter(t => NOW - new Date(t) < DAY); if (x.length) restarts[k] = x; });

  const jobs = readJobs(), cal = calendar(), data = dataChecks(cal), site = siteCheck(), clock = clockCheck(), entries = entryCheck();
  data.facts.eintraege = entries.fact;
  let problems = [...syntaxChecks(), ...data.problems, site.problem, clock.problem, entries.problem].filter(Boolean);
  Object.entries(jobs).filter(([, j]) => j.state !== 'ok').forEach(([key, j]) => problems.push({
    key: `lauf-${key}`, job: key, leagues: j.leagues, alarm: j.state === 'alarm', url: j.url, grace: Infinity,
    title: j.failed ? `${j.name} schlägt fehl` : `${j.name} ist überfällig`,
    text: `${j.what}: letzter erfolgreicher Lauf ${j.ok ? `${fmt(j.ok)} (vor ${ago(j.ok)})` : Number.isFinite(j.age) ? `vor über ${Math.floor(j.age)} Stunden` : 'unbekannt'}, sonst ${j.every}. ${j.until || 'Die Seite zeigt so lange den letzten Stand.'}`, todo: j.todo,
  }));

  // Eine Ursache, eine Meldung: Fehlt der Lauf selbst, ist alles, was er liefern sollte, nur eine Folge davon
  problems = problems.filter(p => /^(lauf|datei)-/.test(p.key) || !jobs[p.job] || jobs[p.job].state === 'ok');

  // ESPN-Anmeldung (Foodball und Banana Boat Crew sind privat): nur prüfen, wenn dort etwas hängt oder sie zuletzt abgelaufen war
  const PRIVATE = ['bwp-live', 'bwp-sync', 'bwp-archive', 'bbc-sync'], bwpTrouble = problems.some(p => PRIVATE.includes(p.job));
  const login = bwpTrouble || before['espn-login'] ? await espnLogin() : true;
  if (login === false) {
    // eine Ursache, eine Meldung: die Folgefehler fallen weg
    problems = problems.filter(p => !PRIVATE.includes(p.job));
    problems.unshift({ key: 'espn-login', job: null, leagues: ['bwp', 'bbc'], grace: 0, title: 'ESPN-Anmeldung abgelaufen', text: 'ESPN lehnt die hinterlegte Anmeldung ab. Foodball und Banana Boat Crew bekommen deshalb keine neuen Kader, Ergebnisse und Statistiken, auch der Status Report ist betroffen. Alle anderen Ligen laufen weiter.' });
  }

  // Neustarts
  const started = [], want = new Set(problems.map(p => p.job).filter(Boolean));
  if (before['espn-login'] && login === true) { want.add('bwp-live'); want.add('bwp-sync'); } // wieder angemeldet: sofort nachholen
  for (const key of want) {
    const done = restarts[key] || [], lastStart = done.length ? NOW - new Date(done[done.length - 1]) : Infinity;
    if (key !== 'pages' && jobs[key] && jobs[key].running) { console.log(`${key}: läuft gerade, kein Neustart.`); continue; }
    if (jobs[key] && jobs[key].via && jobs[key].via !== key && want.has(jobs[key].via)) continue; // kommt mit dem großen Lauf
    if (jobs[key] && jobs[key].soon) { console.log(`${key}: läuft jede Stunde, der nächste Lauf holt es nach.`); continue; }
    const mine = problems.filter(p => p.job === key), known = mine.length && mine.every(p => before[p.key] && before[p.key].level === 'alarm'); // schon gemeldet: nur noch ein Versuch am Tag
    if (done.length >= (known ? 1 : MAX_RESTARTS) || lastStart < RESTART_GAP) { console.log(`${key}: schon ${done.length} Neustarts in 24 Stunden, warte.`); continue; }
    try {
      if (key === 'pages') gh(`${API}/pages/builds`, { method: 'POST' }); else gh(`${API}/actions/workflows/${key}.yml/dispatches`, { method: 'POST', body: { ref: 'main', ...(jobs[key] && jobs[key].inputs ? { inputs: jobs[key].inputs } : {}) } });
      (restarts[key] = done).push(NOW.toISOString()); started.push(key);
      if (jobs[key]) jobs[key].running = true;
      console.log(`→ ${key} neu gestartet`);
      if (!DRY) sleep(20e3); // Pushs nicht gleichzeitig
    } catch (e) { console.log(`::warning::${key} ließ sich nicht starten: ${e.message}`); }
  }

  problems = problems.map(p => {
    const since = before[p.key] ? before[p.key].since : NOW.toISOString(), alarm = p.alarm || (NOW - new Date(since)) / H >= p.grace;
    return { key: p.key, level: alarm ? 'alarm' : 'hinweis', leagues: p.leagues, title: p.title, text: p.text, since, job: p.job || undefined, url: p.url || undefined, urlText: p.urlText, todo: p.todo || (TODO[p.key] ? p.key : 'code') };
  });
  problems.forEach(p => console.log(`${p.level === 'alarm' ? '🔴' : '🟡'} ${p.title} (seit ${fmt(p.since)}): ${p.text}`));
  if (!problems.length) console.log(`🟢 Alles in Ordnung: ${Object.keys(jobs).length} Workflows, ${Object.keys(data.facts).length} Datenprüfungen, Website und Takt.`);

  report(problems.filter(p => p.level === 'alarm'), old.issue);
  save({
    checked: NOW.toISOString(), season: cal.season, week: cal.week, inSeason: data.inSeason, clock: clock.last, site: site.ok,
    jobs: Object.fromEntries(Object.entries(jobs).map(([k, j]) => [k, { name: j.name, every: j.every, plan: j.plan, ok: j.ok, state: j.state, running: j.running || undefined }])),
    data: data.facts, problems, restarts, started, issue: old.issue,
  });
})().catch(e => { console.error(`::error::Wächter abgebrochen: ${e.message}`); process.exit(1); });

// ---------- Meldung: ein Issue, das sich selbst pflegt ----------
function report(alarms, info) {
  const open = (gh(`${API}/issues?labels=waechter&state=open&per_page=5`, { optional: true }) || []).find(i => !i.pull_request);
  if (!alarms.length) {
    if (!open) return;
    gh(`${API}/issues/${open.number}/comments`, { method: 'POST', body: { body: `✅ Alles läuft wieder (${fmt(NOW)}).` } });
    gh(`${API}/issues/${open.number}`, { method: 'PATCH', body: { state: 'closed', state_reason: 'completed' } });
    push('✅ Alles läuft wieder', 'Alle Ligen bekommen wieder neue Daten.');
    return;
  }
  const names = list([...new Set(alarms.flatMap(p => p.leagues))].map(l => NAMES[l]));
  const title = `🔔 ${alarms[0].title}${alarms.length > 1 ? ` und ${alarms.length - 1} weitere${alarms.length === 2 ? 's Problem' : ' Probleme'}` : ''}`;
  const keys = `<!-- ${alarms.map(p => p.key).sort().join(' ')} -->`;
  const steps = t => TODO[t].map((s, i) => `${i + 1}. ${s}`).join('\n');
  const body = [
    `@${OWNER} hier kommt der Wächter allein nicht weiter (${names}).`,
    ...alarms.map(p => `### ${p.title}\n${p.text}\n\nSeit ${fmt(p.since)}.${p.url ? ` [${p.urlText || 'Letzter fehlgeschlagener Lauf'}](${p.url})` : ''}\n\n**Was zu tun ist**\n${steps(p.todo)}`),
    `---\nAutomatisch vom Wächter, Stand ${fmt(NOW)}. Das Issue schließt sich von selbst, sobald alles läuft.`, keys,
  ].join('\n\n');
  if (!open) {
    gh(`${API}/labels`, { method: 'POST', body: { name: 'waechter', color: 'd97706', description: 'Automatische Meldungen des Wächters' }, optional: true });
    const i = gh(`${API}/issues`, { method: 'POST', body: { title, body, labels: ['waechter'] } });
    console.log(`Issue #${i.number} geöffnet.`);
    push(title, `${alarms[0].text}\n\nAnleitung im Issue #${i.number}.`, `https://github.com/${REPO}/issues/${i.number}`);
    return;
  }
  const known = (open.body.match(/<!-- ([^>]*) -->\s*$/) || [])[1] || '', fresh = alarms.filter(p => !known.split(' ').includes(p.key));
  gh(`${API}/issues/${open.number}`, { method: 'PATCH', body: { title, body } });
  if (fresh.length) {
    gh(`${API}/issues/${open.number}/comments`, { method: 'POST', body: { body: `Neu dazugekommen: ${fresh.map(p => p.title).join(', ')}.` } });
    push(title, fresh.map(p => p.text).join('\n'), `https://github.com/${REPO}/issues/${open.number}`);
  }
}

function testMessage() {
  gh(`${API}/labels`, { method: 'POST', body: { name: 'waechter-test', color: '9ca3af', description: 'Testmeldung des Wächters' }, optional: true });
  const i = gh(`${API}/issues`, { method: 'POST', body: { title: '🔔 Testmeldung des Wächters', labels: ['waechter-test'], body: `@${OWNER} so meldet sich der Wächter, wenn ${list(Object.values(NAMES))} keine neuen Daten mehr bekommen und ein Neustart nicht hilft. Dann steht hier, was los ist und was zu tun ist.\n\nDas war nur ein Test, es ist nichts zu tun.` } });
  gh(`${API}/issues/${i.number}`, { method: 'PATCH', body: { state: 'closed', state_reason: 'completed' } });
  push('Testmeldung des Wächters', 'So meldet er sich, wenn etwas klemmt. Es ist nichts zu tun.', `https://github.com/${REPO}/issues/${i.number}`);
  console.log(`Testmeldung verschickt (Issue #${i.number})${process.env.NTFY_TOPIC ? ' und ntfy' : ', ntfy ist nicht eingerichtet'}.`);
}

function push(title, message, click) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic || DRY) return;
  try { execFileSync('curl', ['-sS', '--max-time', '20', '-H', 'content-type: application/json', '--data-binary', '@-', 'https://ntfy.sh/'], { input: JSON.stringify({ topic, title, message, priority: 4, ...(click ? { click } : {}) }), stdio: ['pipe', 'ignore', 'pipe'] }); }
  catch (e) { console.log('ntfy nicht erreichbar.'); }
}

// ---------- Stand in den Branch „status“ (ein Commit ohne Vorgänger, ersetzt den alten) ----------
function save(status) {
  const json = JSON.stringify(status, null, 1);
  if (DRY) { const f = process.env.WAECHTER_OUT; if (f) fs.writeFileSync(f, json); console.log(`   [Test] status.json, ${json.length} Zeichen`); return; }
  const blob = c => gh(`${API}/git/blobs`, { method: 'POST', body: { content: c, encoding: 'utf-8' } }).sha;
  const tree = gh(`${API}/git/trees`, { method: 'POST', body: { tree: [
    { path: 'status.json', mode: '100644', type: 'blob', sha: blob(json) },
    { path: 'README.md', mode: '100644', type: 'blob', sha: blob('Stand des Wächters (automation/waechter.js auf main). Wird bei jedem Lauf ersetzt, nicht von Hand ändern.\n') },
  ] } }).sha;
  const commit = gh(`${API}/git/commits`, { method: 'POST', body: { message: `Wächter ${status.checked}`, tree, parents: [] } }).sha;
  if (gh(`${API}/git/ref/heads/status`, { optional: true })) gh(`${API}/git/refs/heads/status`, { method: 'PATCH', body: { sha: commit, force: true } });
  else gh(`${API}/git/refs`, { method: 'POST', body: { ref: 'refs/heads/status', sha: commit } });
  console.log('Stand gespeichert (Branch status).');
}
