#!/usr/bin/env node
'use strict';
// ============================================================
//  Rookie Big Board: Profil je Spieler (Stärken, Schwächen, Archetyp, NBA-Projektion)
// ============================================================
//  Liest  sports/nba/data/draft2027.js                      (Beyaz' Rangliste, import-big-board.js)
//         sports/cbb/scripts/model/nba-statline-model.json  (train-nba-statline.py, lokal/jährlich)
//         sports/cbb/scripts/model/prospect-model.json      (NBA-DNA und Draft-Chance wie im College Scouting)
//         Barttorvik (TORVIK_DIR vom CBB Sync, sonst Repo-Cache), sports/nba/data/intl-stats.js
//  Schreibt sports/cbb/data/bigboard-profiles.js → BIG_BOARD_PROFILES
//  Läuft im CBB Sync direkt nach build-college-prospects.js. Keine npm-Abhängigkeiten.
//
//  Anders als college-prospects.js sind hier ALLE Spieler vom Board drin, auch mit kleiner Draft-Chance.
//  Ist Barttorvik beim ersten Lauf nach einem neuen Board nicht erreichbar, rechnet es mit dem Repo-Cache (meta.cache),
//  der Lauf am nächsten Tag ersetzt das.
//  Wer diese Saison noch nicht gespielt hat, bekommt sein Profil aus der Vorsaison (old: true).
//  Ohne College-Spiel in beiden Saisons (Europa, Verletzte) gibt es keine Projektion: Für andere Ligen ist die
//  Übersetzung nicht geprüft.
// ============================================================
const fs = require('fs');
const path = require('path');
const B = require('./build-college-prospects.js');
const { keyOf, load, SPORT_DATA } = require('../../nba/scripts/lib/names.js');

const YEAR = 2027;
const OUT = process.env.BB_OUT || path.join(B.ROOT, 'sports', 'cbb', 'data', 'bigboard-profiles.js');
const S = JSON.parse(fs.readFileSync(path.join(__dirname, 'model', 'nba-statline-model.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(B.MODEL, 'utf8'));
const COUNT = ['pts', 'tpm', 'reb', 'ast', 'stl', 'blk', 'to'];
// Board-Name → Barttorvik-Name, wo die gemeinsame Namensregel nicht reicht
const ALIAS = { 'Kam Taylor': 'Kameron Taylor', 'Asim Đulović': 'Asim Djulovic' };

// ---------- Schulen: „Michigan State“ (Board) = „Michigan St.“ (Barttorvik) ----------
const SCHOOL = { uconn: 'connecticut', miami: 'miamifl', centralflorida: 'ucf' };
const schoolKey = s => { const k = String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\bstate\b/g, 'st').replace(/[^a-z]/g, ''); return SCHOOL[k] || k; };

const lin = (v, m) => m.icpt + m.feats.reduce((s, f, i) => s + ((v[f] - m.mean[i]) / m.scale[i]) * m.coef[i], 0);
// Perzentil in einer Quantil-Tabelle
const pctl = (q, x) => { if (x <= q[0]) return 0; for (let i = 1; i < q.length; i++) if (x <= q[i]) return (i - 1 + (q[i] > q[i - 1] ? (x - q[i - 1]) / (q[i] - q[i - 1]) : 1)) / (q.length - 1); return 1; };

// ---------- NBA-Projektion + Archetyp ----------
function rng(seedStr) { let a = 0; for (const c of String(seedStr)) a = (a * 31 + c.charCodeAt(0)) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function project(v0, bucket, seed) {
  const v = { ...v0, isG: bucket === 'G' ? 1 : 0, isB: bucket === 'B' ? 1 : 0 };
  const rel = {}; Object.entries(S.models).forEach(([c, m]) => { rel[c] = lin(v, m); });
  COUNT.forEach(c => { rel[c] = Math.max(0, rel[c]); });
  const p36 = {}, pct = {};
  COUNT.forEach(c => { p36[c] = +(rel[c] * S.level[c]).toFixed(2); });
  ['fgPct', 'ftPct'].forEach(c => { p36[c] = +Math.min(95, rel[c] + S.level[c]).toFixed(1); });
  COUNT.concat('fgPct', 'ftPct').forEach(c => { const x = pctl(S.ref[c], rel[c]); pct[c] = Math.round(100 * (c === 'to' ? 1 - x : x)); }); // immer: hoch = gut
  const mpg = Math.min(36, Math.max(12, rel.mpg));
  // Archetyp: Projektion + gezogene echte Modellfehler → Anteil je Gruppe
  const A = S.arch, z = A.feats.map((f, i) => ((A.rooted.includes(f) ? Math.sqrt(rel[f]) : rel[f]) - A.mu[i]) / A.sd[i]);
  const n = A.keys.map(() => 0), rnd = rng(seed), N = 1000;
  for (let k = 0; k < N; k++) {
    const e = A.res[Math.floor(rnd() * A.res.length)]; let best = 0, bd = Infinity;
    A.centers.forEach((c, j) => { let d = 0; for (let i = 0; i < z.length; i++) d += (z[i] + e[i] - c[i]) ** 2; if (d < bd) { bd = d; best = j; } });
    n[best]++;
  }
  const arch = n.map((x, i) => [A.keys[i], Math.round(100 * x / N)]).sort((a, b) => b[1] - a[1]).slice(0, 3).filter(x => x[1] >= 10);
  const cats = Object.entries(pct).sort((a, b) => b[1] - a[1]);
  return { mpg: +mpg.toFixed(1), p36, pct, up: cats.filter(x => x[1] >= 100 * S.hi).map(x => x[0]), down: cats.filter(x => x[1] <= 100 * S.lo).reverse().map(x => x[0]), arch };
}

// ---------- Stärken/Schwächen heute (College), gegen spätere Draftees derselben Rolle ----------
// [Merkmal, Stärke, Schwäche, Anzeige]; null = zählt in diese Richtung nicht
const pc1 = x => `${Math.round(x)} %`, frac = x => `${Math.round(100 * x)} %`, one = x => x.toFixed(1).replace('.', ',');
const ft = x => `${Math.floor(x / 12)}'${Math.round(x % 12)}`;
const TRAIT = [
  ['pts40', 'Scoring', 'Wenig Scoring', x => `${one(x * 0.9)} Pkt/36`],
  ['ts', 'Effizienz', 'Wenig effizient', x => `TS ${pc1(x)}`],
  ['rimPct', 'Abschluss am Ring', 'Schwach am Ring', frac],
  ['tpm40', 'Dreier-Volumen', 'Kaum Dreier', x => `${one(x * 0.9)} 3PM/36`],
  ['tpPct', 'Gute Dreierquote', 'Schwache Dreierquote', frac],
  ['ftPct', 'Gute Freiwurfquote', 'Schwache Freiwurfquote', frac],
  ['ftr', 'Zieht Fouls', 'Zieht kaum Fouls', x => `FW-Rate ${Math.round(x)}`],
  ['astPct', 'Playmaking', 'Wenig Playmaking', x => `AST ${pc1(x)}`],
  ['toPct', 'Viele Ballverluste', 'Passt auf den Ball auf', x => `TO ${pc1(x)}`, true],
  ['orbPct', 'Offensiv-Rebounds', null, x => `ORB ${pc1(x)}`],
  ['drbPct', 'Defensiv-Rebounds', 'Wenig Defensiv-Rebounds', x => `DRB ${pc1(x)}`],
  ['stlPct', 'Steals', 'Wenig Steals', x => `STL ${one(x)} %`],
  ['blkPct', 'Blocks', 'Wenig Blocks', x => `BLK ${one(x)} %`],
  ['dbpm', 'Defense', 'Schwache Defense', x => `Def. BPM ${x >= 0 ? '+' : '−'}${one(Math.abs(x))}`],
  ['htIn', 'Groß für seine Rolle', 'Klein für seine Rolle', ft],
  ['age', 'Alt für den Draft', 'Jung', x => `${one(x)} J. am Draft-Tag`, true],
];
const MAXT = 5;
// Angezeigter Wert: laufende Saison plus halbe Vorsaison, wie im Profil, aber ohne den Zug zum Schnitt bei kleinen Mengen
const SHOT = { tpPct: ['tpm', 'tpa'], ftPct: ['ftm', 'fta'], rimPct: ['rimM', 'rimA'] };
function shown(f, r, p) {
  if (SHOT[f]) { const [m, a] = SHOT[f], n = r[a] + (p ? 0.5 * p[a] : 0); return n >= 10 ? (r[m] + (p ? 0.5 * p[m] : 0)) / n : NaN; }
  const w1 = r.min, w0 = p ? 0.5 * p.min : 0;
  if (!w0 || isNaN(p[f])) return r[f];
  return !w1 || isNaN(r[f]) ? p[f] : (w1 * r[f] + w0 * p[f]) / (w1 + w0);
}
function traits(v, r, p, bucket) {
  const T = S.traits[bucket], out = { up: [], down: [] };
  TRAIT.forEach(([f, hi, lo, fmt, inv]) => {
    if (f === 'age' && !r.realDob) return;                 // nur mit echtem Geburtsdatum
    if (f === 'blkPct' && bucket === 'G') return;          // bei Guards kein Thema
    const raw = f === 'age' ? v.age : f === 'htIn' ? r.htIn : shown(f, r, p);
    if (raw == null || isNaN(raw)) return;
    const q = x => (inv ? 1 - pctl(T[f], x) : pctl(T[f], x)), good = q(v[f]), own = q(raw), label = inv ? [lo, hi] : [hi, lo];
    // Nur wenn die vorsichtige Schätzung UND der Wert selbst in dieselbe Richtung zeigen
    if (good >= 0.75 && own >= 0.6 && label[0]) out.up.push([label[0], fmt(raw), Math.round(100 * good)]);
    if (good <= 0.25 && own <= 0.4 && label[1]) out.down.push([label[1], fmt(raw), Math.round(100 * good)]);
  });
  out.up.sort((a, b) => b[2] - a[2]); out.down.sort((a, b) => a[2] - b[2]);
  return { up: out.up.slice(0, MAXT), down: out.down.slice(0, MAXT) };
}

const POS = { 'Pure PG': 'PG', 'Scoring PG': 'PG', 'Combo G': 'PG/SG', 'Wing G': 'SG/SF', 'Wing F': 'SF/PF', 'Stretch 4': 'PF', 'PF/C': 'PF/C', C: 'C' };
// College-Zahlen pro 36 Min. zum Vergleich. TO gibt Barttorvik nur als Anteil an → aus Usage und rund 68 Ballbesitzen je Spiel
function college36(x) {
  const k = 0.9, fga = x.twoPa + x.tpa, r1 = (y, d = 1) => (isNaN(y) ? null : +y.toFixed(d));
  return { pts: r1(k * x.pts40), tpm: r1(k * x.tpm40), reb: r1(k * x.reb40), ast: r1(k * x.ast40), stl: r1(k * x.stl40), blk: r1(k * x.blk40),
    to: r1(k * 0.68 * x.usg * x.toPct / 100), fgPct: fga ? r1(100 * (x.twoPm + x.tpm) / fga) : null, ftPct: x.fta ? r1(100 * x.ftm / x.fta) : null };
}

function main() {
  const V = `DRAFT_${YEAR}`, { [V]: BOARD, BIG_BOARD_META: META } = load(path.join(SPORT_DATA, `draft${YEAR}.js`), [V, 'BIG_BOARD_META']);
  if (!BOARD || !BOARD.length) { console.error(`draft${YEAR}.js ohne Board.`); process.exit(1); }
  const had = load(OUT, ['BIG_BOARD_PROFILES']).BIG_BOARD_PROFILES;
  const CUR = +process.env.CBB_SEASON || YEAR, tmp = process.env.TORVIK_DIR, fresh = !!tmp && fs.existsSync(path.join(tmp, `torvik_${CUR}.csv.gz`));
  // Barttorvik gerade nicht erreichbar und das Board unverändert: den letzten guten Stand behalten
  if (tmp && !fresh && had && had.meta.statsAt && had.meta.board === META.asof) { console.log(`::warning title=Big Board::Barttorvik nicht erreichbar, der Stand vom ${had.meta.statsAt.slice(0, 10)} bleibt.`); return; }
  const cur = B.loadYear(CUR, M), prev = B.loadYear(CUR - 1, M);
  B.addConfStr(cur, prev);
  const group = L => L.reduce((m, r) => { const k = keyOf(r.name); (m.get(k) || m.set(k, []).get(k)).push(r); return m; }, new Map());
  const cBy = group(cur), pBy = group(prev), prevPid = new Map(prev.map(r => [r.pid, r]));
  const INTL = (load(path.join(SPORT_DATA, 'intl-stats.js'), ['INTL_STATS']).INTL_STATS || {}).players || {};
  const CP = load(path.join(B.ROOT, 'sports', 'cbb', 'data', 'college-prospects.js'), ['COLLEGE_PROSPECTS']).COLLEGE_PROSPECTS, inCs = new Set(((CP || {}).p || []).map(x => String(x.id)));
  const out = {}, none = [], old = [], school = [];

  BOARD.forEach(b => {
    const k = keyOf(ALIAS[b.name] || b.name), same = r => schoolKey(r.team) === schoolKey(b.school), okey = keyOf(b.name);
    let r = (cBy.get(k) || []).find(x => same(x) && x.gp > 0) || null, p = r ? prevPid.get(r.pid) || null : null, isOld = false;
    if (!r) {
      // Noch kein Spiel in dieser Saison: Vorsaison, bei gleicher Schule oder wenn der Name eindeutig ist (Wechsel)
      const c = pBy.get(k) || []; p = c.find(same) || (c.length === 1 && !(cBy.get(k) || []).length ? c[0] : null);
      if (!p) { const others = cBy.get(k) || []; if (others.length) school.push(`${b.name} (${b.school}) ≠ ${others.map(x => x.team).join(', ')}`); }
      if (p) { isOld = true; old.push(b.name); const CL = ['Fr', 'So', 'Jr', 'Sr'], c2 = CL[Math.min(3, CL.indexOf(p.cls) + 1)]; r = { ...p, gp: 0, min: 0, cls: c2, clsN: B.CLS[c2], ageReal: p.ageReal + 1, bpm: NaN }; }
    }
    if (!r) {
      none.push(b.name);
      const it = INTL[okey.replace(/ /g, '')]; out[okey] = it ? { intl: it } : {}; return;
    }
    const v = B.profile(r, p, M), pr = project(v, r.bucket, r.pid), dn = B.dnaOf(v, M, r.min), d = B.draft(v, M, r.min);
    const src = r.min >= 100 || !p ? r : p, U = B.uncertainty(v, r, p, M, r.pid + ':' + CUR);
    out[okey] = {
      id: r.pid, ...(inCs.has(String(r.pid)) ? { cs: true } : {}), cl: r.cls, ht: r.raw.ht || null, role: r.role, b: r.bucket, pos: POS[r.role] || null, age: r.realDob && r.ageReal > 17 && r.ageReal < 28 ? +r.ageReal.toFixed(1) : null,
      min: [Math.round(r.min), p ? Math.round(p.min) : 0], gp: Math.round(r.gp), ...(isOld ? { old: true } : {}),
      c36: college36(src), c36y: src === r && !isOld ? CUR : CUR - 1, s: [Math.round(src.gp), +src.mpg.toFixed(1), +src.pts.toFixed(1), +(src.oreb + src.dreb).toFixed(1), +src.ast.toFixed(1)],
      now: traits(v, r, p, r.bucket), nba: pr,
      rot: dn.rot, fan: dn.fan, dr: +d.p.toFixed(3), ...(U ? { ci: { rot: U.rot, fan: U.fan } } : {}),
    };
  });
  const bt = {}; Object.entries(S.backtest).forEach(([c, x]) => { bt[c] = { r: x.r, hi: x.hi, lo: x.lo, err: S.models[c].err }; });
  const meta = { built: new Date().toISOString(), statsAt: fresh ? new Date().toISOString() : null, ...(fresh ? {} : { cache: true }), season: CUR, board: META.asof, n: S.n, nTest: S.nTest, years: S.years, level: S.level, levelSeason: S.levelSeason,
    reliableMin: M.dna.reliableMin, bt, arch: S.arch.backtest, examples: S.arch.examples, nTraits: S.nTraits };
  fs.writeFileSync(OUT, `// ============================================================
//  BIG_BOARD_PROFILES — Profile zum Rookie Big Board (AUTO-GENERIERT von
//  sports/cbb/scripts/build-bigboard-profiles.js, täglich im CBB Sync). Nicht von Hand ändern.
//  p[Namensschlüssel] = { id Barttorvik, cs (steht im College Scouting), cl, ht, role, b Gruppe, pos, age (Draft-Tag), min [Saison, Vorsaison], gp,
//    old (noch kein Spiel in dieser Saison), c36 College pro 36 Min. aus Saison c36y, s [GP, MIN, PTS, REB, AST],
//    now { up/down: [Text, Wert, Perzentil gegen spätere Draftees derselben Rolle] },
//    nba { mpg, p36, pct (Perzentil gegen NBA-Rotationsspieler, hoch = gut), up/down Kategorien, arch [[Gruppe, %]] } falls er es schafft,
//    rot/fan Chance auf NBA-Rotation / Fantasy-Top-150, dr Draft-Chance, ci 80-%-Spannen } · { intl } oder {} ohne College-Daten
// ============================================================
const BIG_BOARD_PROFILES = ${JSON.stringify({ meta, p: out })};
`);
  const n = Object.values(out).filter(x => x.nba).length;
  console.log(`${path.relative(B.ROOT, OUT)}: ${n} von ${BOARD.length} mit Projektion, ${old.length} davon nur aus der Vorsaison (${old.join(', ')}).`);
  if (none.length) console.log(`Ohne College-Daten: ${none.join(', ')}`);
  if (school.length) console.log(`::warning title=Big Board::Andere Schule als auf dem Board: ${school.join('; ')}`);
}
if (require.main === module) main();
module.exports = { project, S };
