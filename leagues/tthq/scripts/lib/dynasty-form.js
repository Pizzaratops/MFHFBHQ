'use strict';
// ============================================================
//  SAISON-FORM GEGEN ERWARTUNG (gemeinsam für Live-Rang und Mischen)
// ============================================================
//  Genutzt von build-dynasty-live.js (Spalte „Live“, Trade-Werte) und
//  dynasty-ranks.js (Listen vor dem Mischen auf denselben Tag bringen).
//  Formel seit 16.10.2026 unverändert, am 23.12.2026 hierher gezogen:
//
//    erwartet    = Rang nach der Projection zum Saisonstart (eingefroren in
//                  sports/nba/data/snapshots/projections-<saison>-opening-night.js),
//                  9-Cat-z über den Snapshot-Pool. Fehlt der Snapshot der Saison,
//                  zählt die aktuelle Consensus, nie der Snapshot einer anderen Saison.
//    tatsächlich = Rang nach der ganzen Saison bis zum Stichtag, 9-Cat-z pro Spiel
//    beide Ränge nur innerhalb der Spieler, die in beiden Listen stehen.
//
//    Abweichung  r = ln((erwartet + 10) / (tatsächlich + 10))
//    Stichprobe  s = Spiele / (Spiele + 20)       (20 Spiele = halbes Gewicht)
//    Alter       a = 1.0 (≤22) · 0.85 (23–25) · 0.7 (26–28) · 0.55 (29–31) · 0.45 (32+);
//                    abwärts bei 30+ mindestens 0.7 (Altersabbau ist echt)
//    Verschiebung x = clamp(0.45 · s · a · r, −0.35, +0.35), erst ab 8 Spielen
//    Rang mit Form  = Rang · e^(−x)
//
//  Geprüft am 23.12.2026 an echten Listen: Hashtag bewegte sich vom 27.10. bis 1.12.
//  im Verhältnis 0,94 zu x (Top 100). Vom 7.11. bis 1.12. passt die Bewegung zur NEUEN
//  Form seit dem 7.11. (0,83), nicht zur ganzen (0,58). Eine Liste enthält die Form also
//  bis zu ihrem Datum. Ältere Listen kommen mit x 7–10 % näher an die Dezember-Liste.
// ============================================================

const fs = require('fs');
const path = require('path');

const SPORT = path.join(__dirname, '..', '..', '..', '..', 'sports', 'nba');
const SPORT_DATA = process.env.DYN_SPORT_DATA || path.join(SPORT, 'data');
const RAW = process.env.DYN_RAW || path.join(SPORT, 'scripts', 'data');

const K = 0.45, HALF_GAMES = 20, MAX_SHIFT = 0.35, RANK_PAD = 10, MIN_GAMES = 8;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Browser-Datendatei lesen, fehlende Namen werden null
function load(file, names) {
  if (!fs.existsSync(file)) return Object.fromEntries(names.map(n => [n, null]));
  return new Function(`${fs.readFileSync(file, 'utf8')}\n;return {${names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`).join(',')}};`)();
}

// Namensschlüssel über Beyaz' Alias-Liste. Ausnahme: Der Alias „Mouhamadou → Mouhamed Gueye“
// wirft zwei Spieler zusammen (Free Agent, geb. 1998, und Hawks, geb. 2002).
const A = load(path.join(SPORT_DATA, 'aliases.js'), ['NAME_ALIASES', 'normalizeName']);
const KEEP_APART = new Set(['mouhamadou gueye']);
function keyOf(raw) {
  const lower = String(raw || '').toLowerCase().trim();
  return KEEP_APART.has(lower) ? lower : A.normalizeName((A.NAME_ALIASES || {})[lower] || raw);
}

// „2026-27“: die Saison, zu der ein Tag gehört (Sommer zählt zur alten Saison, wie in aggregate-core.js ab 1. August neu)
function seasonOf(date) {
  const y = Number(date.slice(0, 4)) - (Number(date.slice(5, 7)) >= 8 ? 0 : 1);
  return `${y}-${String(y + 1).slice(2)}`;
}

const cache = {}, CONSENSUS = path.join(SPORT_DATA, 'projections-consensus.js');
const snapshotFile = season => path.join(SPORT_DATA, 'snapshots', `projections-${season}-opening-night.js`);
function expectation(season) {
  if (cache[season]) return cache[season];
  const file = snapshotFile(season);
  let players = null, source = `snapshots/${path.basename(file)}`;
  if (fs.existsSync(file)) {
    const name = (fs.readFileSync(file, 'utf8').match(/const\s+(PROJECTIONS_SNAPSHOT_\w+)\s*=\s*\{/) || [])[1];
    players = name && (load(file, [name])[name] || {}).players;
  }
  if (!players || !Object.keys(players).length) { players = load(CONSENSUS, ['PROJECTIONS_CONSENSUS']).PROJECTIONS_CONSENSUS || {}; source = 'projections-consensus.js'; }
  return (cache[season] = { z: expectedZ(players), source, n: Object.keys(players).length });
}

// 9-Cat-z der Projection je Spieler
function expectedZ(players) {
  const list = Object.entries(players).filter(([, p]) => p && (p.pts || p.reb || p.ast));
  const sum = k => list.reduce((s, [, p]) => s + (p[k] || 0), 0);
  const fgP = sum('fga') > 0 ? sum('fgm') / sum('fga') : 0, ftP = sum('fta') > 0 ? sum('ftm') / sum('fta') : 0;
  const val = (p, k) => (k === 'fgi' ? (p.fga > 0 ? (p.fgm / p.fga - fgP) * p.fga : 0)
    : k === 'fti' ? (p.fta > 0 ? (p.ftm / p.fta - ftP) * p.fta : 0) : (p[k] || 0));
  const CATS = [['pts'], ['reb'], ['ast'], ['stl'], ['blk'], ['tpm'], ['fgi'], ['fti'], ['tov', true]];
  const st = CATS.map(([k]) => {
    const v = list.map(([, p]) => val(p, k)), m = v.reduce((a, b) => a + b, 0) / (v.length || 1);
    return { m, sd: Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / (v.length || 1)) };
  });
  const out = new Map();
  list.forEach(([n, p]) => {
    let z = 0;
    CATS.forEach(([k, inv], i) => { const { m, sd } = st[i]; const x = sd > 0 ? (val(p, k) - m) / sd : 0; z += inv ? -x : x; });
    out.set(keyOf(n), z);
  });
  return out;
}

function ageFactor(age, down) {
  if (age == null) return 0.7;
  const f = age <= 22.99 ? 1.0 : age < 26 ? 0.85 : age < 29 ? 0.7 : age < 32 ? 0.55 : 0.45;
  return down && age >= 30 ? Math.max(f, 0.7) : f;
}

// Form aller Spieler aus einem Saison-Eintrag (livescores-season.js oder buildEntry)
//   dobOf(key) → „YYYY-MM-DD“ | null  ·  → Map(key → { name, games, expRank, seasonRank, x })
function formFromEntry(entry, date, dobOf) {
  const EXP = expectation(seasonOf(date)).z, ref = new Date(`${date}T12:00:00Z`), out = new Map();
  const act = entry.players.map(p => ({ key: keyOf(p.name), name: p.name, team: p.team, games: p.games || 0, z: p.composite })).filter(p => EXP.has(p.key));
  const expRank = new Map(act.slice().sort((a, b) => EXP.get(b.key) - EXP.get(a.key)).map((p, i) => [p.key, i + 1]));
  const actRank = new Map(act.slice().sort((a, b) => b.z - a.z).map((p, i) => [p.key, i + 1]));
  act.forEach(p => {
    const er = expRank.get(p.key), ar = actRank.get(p.key), dob = dobOf(p.key), t = dob ? new Date(`${dob}T12:00:00Z`) : NaN;
    const age = Number.isNaN(Number(t)) ? null : (ref - t) / (365.25 * 864e5);
    const r = Math.log((er + RANK_PAD) / (ar + RANK_PAD));
    const x = p.games < MIN_GAMES ? 0 : clamp(K * (p.games / (p.games + HALF_GAMES)) * ageFactor(age, r < 0) * r, -MAX_SHIFT, MAX_SHIFT);
    out.set(p.key, { name: p.name, games: p.games, expRank: er, seasonRank: ar, x });
  });
  return out;
}

// Spieltage der Hauptrunde, die als Roh-CSV vorliegen (400 Tage, prune-raw-data.js)
let days = null;
const gameDays = () => (days = days || (fs.existsSync(RAW) ? fs.readdirSync(RAW).map(f => (f.match(/^daily-9cat_nba_(\d{4}-\d{2}-\d{2})\.csv$/) || [])[1]).filter(Boolean).sort() : []));
const seasonDays = season => gameDays().filter(d => seasonOf(d) === season);

// Form am Ende eines beliebigen Tages, aus den Rohdaten nachgerechnet. Leer vor dem Saisonstart.
const forms = {};
function formOn(date, dobOf) {
  const last = seasonDays(seasonOf(date)).filter(d => d <= date).pop();
  if (!last) return new Map();
  if (!forms[last]) {
    const { buildEntry } = require(path.join(SPORT, 'scripts', 'convert-aggregate-to-livescores.js'));
    const entry = buildEntry({ period: 'season', league: 'nba', endDate: last, dir: RAW, minMpg: 0 });
    forms[last] = entry ? formFromEntry(entry, last, dobOf) : new Map();
  }
  return forms[last];
}

// Erwartung der neuen Saison einmal einfrieren, sobald die ersten Spiele da sind. Die Consensus ändert sich nur
// sonntags, am Morgen nach dem ersten Spieltag steht dort also noch der Stand vor der Saison.
function freezeExpectation(today) {
  const season = seasonOf(today), D = seasonDays(season), file = snapshotFile(season);
  if (!D.length || D.length > 5 || fs.existsSync(file)) return;
  const updated = (fs.readFileSync(CONSENSUS, 'utf8').match(/Quellen-Update (\d{4}-\d\d-\d\d)/) || [])[1] || '', players = load(CONSENSUS, ['PROJECTIONS_CONSENSUS']).PROJECTIONS_CONSENSUS || {}, n = Object.keys(players).length;
  if (updated < `${season.slice(0, 4)}-09-01` || n < 300) { console.log(`::warning::Projektionen für ${season} fehlen noch (Stand ${updated || '?'}, ${n} Spieler), die Live-Form hat keine feste Erwartung.`); return; }
  const meta = { season, taken: new Date().toISOString(), label: `Saisonstart (erster Spieltag ${D[0]})`, sources: `projections-consensus.js, Quellen-Update ${updated}`, players: n, note: 'Pro-Spiel-Werte. Eingefroren, nicht überschreiben.' };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `// ============================================================
//  PROJECTIONS-SNAPSHOT ${season} · Saisonstart (eingefroren)
// ============================================================
//  Automatisch angelegt von leagues/tthq/scripts/lib/dynasty-form.js, als die ersten
//  Spiele da waren. Erwartung für die Live-Form der ganzen Saison. NICHT verändern.
// ============================================================

const PROJECTIONS_SNAPSHOT_${season.replace('-', '_')} = {
"meta": ${JSON.stringify(meta)},
"players": {
${Object.entries(players).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}
}
};
`, 'utf8');
  console.log(`Erwartung für ${season} eingefroren: ${n} Spieler, Projektionen vom ${updated}.`);
}

// Neue Form zwischen zwei Tagen (auch über einen Sommer hinweg): Map(key → x)
function formBetween(from, to, dobOf) {
  const out = new Map(), add = (m, sign) => m.forEach((v, k) => out.set(k, (out.get(k) || 0) + sign * v.x));
  if (from >= to) return out;
  const seasons = [...new Set(gameDays().map(seasonOf))].filter(s => s >= seasonOf(from) && s <= seasonOf(to));
  seasons.forEach(s => {
    const D = seasonDays(s);
    add(formOn(s === seasonOf(to) ? to : D[D.length - 1], dobOf), 1);
    if (s === seasonOf(from)) add(formOn(from, dobOf), -1);
  });
  return out;
}

module.exports = { load, keyOf, seasonOf, expectation, freezeExpectation, formFromEntry, formOn, formBetween, gameDays, seasonDays, clamp, MAX_SHIFT, MIN_GAMES, SPORT_DATA };
