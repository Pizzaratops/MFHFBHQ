#!/usr/bin/env node
// ============================================================
//  COLLEGE RECRUITING SYNC — HS-Jahrgang + Recruiting-Rating
// ============================================================
//  Holt die Recruiting-Klassen von CollegeFootballData.com
//  (/recruiting/players, HighSchool + JUCO) für die Skill-Positionen und
//  schreibt sports/nfl/data/college-recruiting.js -> COLLEGE_RECRUITING.
//
//  Wofür (17.11.2026):
//   1. Draft-Berechtigung: NFL-Regel = 3 Jahre nach dem High-School-
//      Abschluss. Recruiting-Jahrgang Y (HighSchool) -> berechtigt ab Draft
//      Y + 3. Vorher wurde das College-Jahr aus der ersten FBS-Saison mit
//      Mindest-Volumen geschätzt -> Spieler mit wenig Einsatz als Freshman
//      (z. B. Charlie Becker) galten fälschlich als nicht berechtigt.
//   2. Modell-Feature: Recruiting-Rating (Stars/Rating) als Talent-Prior für
//      das Draft-Range-Modell (build-prospect-draft-model.py).
//
//  Cache: abgeschlossene Jahrgänge werden aus der bestehenden Datei
//  übernommen; neu geholt werden fehlende Jahrgänge und die jüngsten drei,
//  dienstags (je 2 Abrufe, Kontingent siehe lib/cfbd.js). Klappt ein
//  Jahrgang nicht, bleibt sein alter Stand (bis 23.12.2026 fiel er dann ganz
//  weg). Braucht CFBD_API_KEY (Repo-Secret).
//
//  Ausgabe: COLLEGE_RECRUITING = { meta, byId: { athleteId: rec }, noId: [rec] }
//    rec = { n: Name, y: Jahrgang, t: 'HS'|'JUCO', p: Position, s: Stars,
//            r: Rating (0–1), k: nationaler Rang, c: College (committedTo) }
//  Spieler ohne athleteId (ältere Jahrgänge) landen in noId und werden über
//  Name + College zugeordnet.
// ============================================================

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cfbdGet: cfbd, budget, quotaReset, mayFetch } = require('./lib/cfbd');

const OUT = path.join(__dirname, '..', 'data', 'college-recruiting.js');
const API_KEY = (process.env.CFBD_API_KEY || '').trim();
const FIRST_CLASS = 2009; // Jahrgang 2009 = Spieler, die ab 2013 noch im College stehen können
const POS = new Set(['WR', 'RB', 'TE', 'QB', 'PRO', 'DUAL', 'ATH', 'APB', 'FB']);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function currentSeason() {
  const now = new Date();
  return now.getUTCMonth() + 1 >= 7 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
}

const cfbdGet = q => cfbd(q, API_KEY);

function loadCache() {
  if (!fs.existsSync(OUT)) return null;
  try {
    const sb = {}; vm.createContext(sb);
    vm.runInContext(fs.readFileSync(OUT, 'utf8') + '\nthis.D = COLLEGE_RECRUITING;', sb);
    return sb.D || null;
  } catch (e) { return null; }
}

const r3 = x => (x == null ? null : Math.round(x * 1e4) / 1e4);
function compact(x, type) {
  return { n: x.name, y: x.year, t: type, p: x.position, s: x.stars ?? null, r: r3(x.rating), k: x.ranking ?? null, c: x.committedTo || null };
}

async function main() {
  if (!API_KEY) { console.error('FEHLER: CFBD_API_KEY ist nicht gesetzt.'); process.exit(1); }
  const cur = currentSeason();
  const cache = loadCache();
  const done = new Set(cache && cache.meta && cache.meta.classes || []);
  const old = (cache && cache.meta) || {}, now = new Date(), want = [];
  for (let y = FIRST_CLASS; y <= cur + 1; y++) want.push(y);
  const missing = want.some(y => !done.has(y)), paused = !!old.quotaUntil && now < new Date(old.quotaUntil);
  if (!paused && !missing && !mayFetch(old, true, now)) { console.log(`Recruiting schon geholt (${old.lastSync}), nächster Abruf dienstags.`); return; }
  const need = 2 * want.filter(y => !done.has(y) || y >= cur - 1).length, { left, reset } = await budget(API_KEY);
  if (left == null ? paused : left < need) { console.log(`Kontingent der Quelle aufgebraucht, Recruiting folgt ab ${reset || old.quotaUntil || quotaReset(null, now)}. Der alte Stand bleibt.`); return; }
  // Je Jahrgang entweder komplett neu oder komplett der alte Stand
  const byClass = {};
  if (cache) {
    Object.entries(cache.byId || {}).forEach(([id, rec]) => { (byClass[rec.y] = byClass[rec.y] || []).push([id, rec]); });
    (cache.noId || []).forEach(rec => { (byClass[rec.y] = byClass[rec.y] || []).push([null, rec]); });
  }
  let quotaUntil = null, fetched = 0, failed = 0;
  for (const y of want) {
    if (done.has(y) && y < cur - 1) continue;
    if (quotaUntil) { failed++; continue; }
    try {
      const fresh = [];
      for (const [cls, type] of [['HighSchool', 'HS'], ['JUCO', 'JUCO']]) {
        const list = await cfbdGet(`/recruiting/players?year=${y}&classification=${cls}`), skill = list.filter(x => POS.has(x.position));
        skill.forEach(x => fresh.push([x.athleteId != null && x.athleteId !== '' ? String(x.athleteId) : null, compact(x, type)]));
        console.log(`${y} ${cls}: ${list.length} Recruits, ${skill.length} Skill-Positionen`);
        await sleep(400);
      }
      if (byClass[y] && fresh.length < byClass[y].length / 2) throw new Error(`nur ${fresh.length} statt ${byClass[y].length} Spieler`);
      byClass[y] = fresh; done.add(y); fetched++;
    } catch (e) {
      failed++;
      if (e.quota) quotaUntil = quotaReset(reset, now);
      console.log(`${y}: ${e.message}${byClass[y] ? ', der alte Stand bleibt' : ''}`);
    }
  }
  if (quotaUntil) console.log(`::warning title=Recruiting::Monatskontingent aufgebraucht, nächster Abruf ab ${quotaUntil}.`);
  // HS-Eintrag hat Vorrang vor JUCO (bestimmt die Draft-Berechtigung)
  const byId = {}, noId = [], classes = want.filter(y => done.has(y));
  classes.forEach(y => (byClass[y] || []).forEach(([id, rec]) => { if (id == null) noId.push(rec); else if (!byId[id] || (byId[id].t === 'JUCO' && rec.t === 'HS')) byId[id] = rec; }));
  const out = {
    meta: { lastSync: fetched && !failed ? now.toISOString() : old.lastSync || null, ...(quotaUntil ? { quotaUntil } : {}), classes, source: 'CollegeFootballData.com /recruiting/players (HighSchool + JUCO)' },
    byId, noId,
  };
  const body = `// ============================================================
//  COLLEGE_RECRUITING — Recruiting-Jahrgang + Rating (Skill-Positionen)
// ============================================================
//  AUTO-GENERIERT von sports/nfl/scripts/sync-college-recruiting.js.
//  Nicht von Hand editieren. Verwendung: Draft-Berechtigung (HS-Jahrgang
//  + 3) und Talent-Prior im Draft-Range-Modell.
//  rec = { n Name, y Jahrgang, t HS|JUCO, p Position, s Stars, r Rating,
//          k nationaler Rang, c College }
// ============================================================

const COLLEGE_RECRUITING = ${JSON.stringify(out)};
`;
  fs.writeFileSync(OUT, body, 'utf8');
  console.log(`\n✅ ${OUT}: ${Object.keys(byId).length} mit athleteId, ${noId.length} ohne (${Math.round(body.length / 1024)} KB)`);
}

main().catch(e => { console.error('❌', e.message); process.exit(1); });
