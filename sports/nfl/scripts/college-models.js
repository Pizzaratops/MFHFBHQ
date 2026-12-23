#!/usr/bin/env node
// ============================================================
//  COLLEGE-MODELLE — rechnen sich einmal im Jahr selbst neu (23.12.2026)
// ============================================================
//  Drei Modelle stecken hinter dem College Scouting. Jedes lernt einmal im Jahr
//  einen Jahrgang dazu, sobald dessen Daten komplett sind:
//    comps  🏈 NFL Comps        ab 15. Januar (NFL-Saison fertig)      build-prospect-comp.py
//    range  📈 Draft Range      nach dem NFL Draft (nflverse hat ihn)  build-prospect-draft-model.py
//    kurve  Rookie-Draft-Kurve  ab 5. August (Rookie-Ranglisten)       build-rookie-draft-curve.py
//
//  Läuft im täglichen Workflow „NFL College Scouting Sync“ und tut an 362 Tagen
//  nichts. Die laufenden College-Zahlen (sync-college-scouting.js) sind davon
//  unabhängig und kommen weiter jeden Tag.
//
//  Vor dem Übernehmen wird das neue Modell mit dem alten verglichen (GATE). Ist es
//  unvollständig oder deutlich schlechter, bleibt das alte stehen, und morgen folgt
//  der nächste Versuch. Hilft das zehn Tage lang nicht, meldet sich der Wächter
//  (automation/waechter.js, Prüfung nfl-modelle).
//
//  Usage: node college-models.js              → was ist fällig? (leer = nichts)
//         node college-models.js run [alle]   → Fälliges bzw. alle drei rechnen
//         NOW=2027-01-20 … (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const HUB = path.join(__dirname, '..', '..', '..');
const POS = ['WR', 'RB', 'TE', 'QB'];
const load = (hub, file, name) => new Function(`${fs.readFileSync(path.join(hub, 'sports/nfl/data', file), 'utf8')};return ${name};`)();
const from = (now, month, day) => now.getUTCMonth() + 1 > month || (now.getUTCMonth() + 1 === month && now.getUTCDate() >= day);
const f2 = v => (v == null ? '–' : v.toFixed(2).replace('.', ','));

// Letzter NFL Draft in den Daten (rund 80 QB/RB/WR/TE je Jahrgang)
function lastDraft(hub) {
  const n = {};
  Object.values(load(hub, 'nfl-draft-athletic-profiles.js', 'NFL_DRAFT_ATHLETIC_PROFILES')).flat().forEach(p => { n[p.draftYear] = (n[p.draftYear] || 0) + 1; });
  return Math.max(...Object.keys(n).map(Number).filter(y => n[y] >= 60));
}

// GATE: Um so viel darf ein Gütewert höchstens fallen. Gemessen an den letzten Jahrgängen
// (Modelle mit altem Stand nachgerechnet): Comps höchstens −0,07, Draft-AUC −0,03, Pick-Reihenfolge −0,07.
const drop = (label, a, b, max) => (b == null || Number.isNaN(b) ? `${label} fehlt` : a != null && b < a - max ? `${label} fällt von ${f2(a)} auf ${f2(b)}` : null);

const MODELS = {
  comps: {
    title: 'NFL Comps', file: 'prospect-comp.js', name: 'PROSPECT_COMP', script: 'build-prospect-comp.py', env: 'NFL_DONE',
    have: m => m.nflSeason || Math.max(...m.pool.WR.map(p => p.dy)), want: now => now.getUTCFullYear() - (from(now, 1, 15) ? 1 : 2), since: w => `${w + 1}-01-15`,
    gate: (a, b) => POS.flatMap(p => [b.pool[p].length < a.pool[p].length ? `${p}: nur ${b.pool[p].length} statt ${a.pool[p].length} Spieler` : null, drop(`${p}: Güte`, a.backtest[p].rhoNew, (b.backtest[p] || {}).rhoNew, .12)]),
    show: m => POS.map(p => `${p} ${m.pool[p].length} Spieler, Güte ${f2(m.backtest[p].rhoNew)}`).join(' · '),
  },
  range: {
    title: 'Draft Range', file: 'prospect-draft-model.js', name: 'PROSPECT_DRAFT_MODEL', script: 'build-prospect-draft-model.py', env: 'LAST_DRAFT',
    have: m => m.lastDraft || m.trainedThrough + 2, want: (now, hub) => lastDraft(hub), since: w => `${w}-05-15`,
    // Merkmale müssen gleich bleiben: Die Seite baut sie im Browser nach
    gate: (a, b) => POS.flatMap(p => [JSON.stringify(a.pos[p].features) !== JSON.stringify(b.pos[p].features) ? `${p}: andere Merkmale` : null, b.pos[p].n < a.pos[p].n * .97 ? `${p}: nur ${b.pos[p].n} statt ${a.pos[p].n} Spieler` : null,
      drop(`${p}: Draft-Chance`, a.backtest[p].aucDrafted, b.backtest[p].aucDrafted, .06), drop(`${p}: Pick-Reihenfolge`, a.backtest[p].spearmanPick, b.backtest[p].spearmanPick, .15)]),
    show: m => POS.map(p => `${p} ${m.pos[p].n} Spieler, Draft-Chance ${f2(m.backtest[p].aucDrafted)}, Pick ${f2(m.backtest[p].spearmanPick)}`).join(' · '),
  },
  kurve: {
    title: 'Rookie-Draft-Kurve', file: 'rookie-draft-curve.js', name: 'ROOKIE_DRAFT_CURVE', script: 'build-rookie-draft-curve.py', env: 'ROOKIE_CLASS',
    have: m => Math.max(...m.years), want: now => now.getUTCFullYear() - (from(now, 8, 5) ? 0 : 1), since: w => `${w}-08-05`,
    gate: (a, b) => ['pos', 'posSF'].flatMap(k => POS.flatMap(p => [b[k][p].n < a[k][p].n ? `${k} ${p}: weniger Spieler` : null, Math.abs(b[k][p].b - a[k][p].b) > .25 ? `${k} ${p}: Steigung springt von ${f2(a[k][p].b)} auf ${f2(b[k][p].b)}` : null, drop(`${k} ${p}: R²`, a[k][p].r2, b[k][p].r2, .1)])),
    show: m => `Jahrgänge ${m.years[0]}–${m.years[m.years.length - 1]}, ` + POS.map(p => `${p} R² ${f2(m.pos[p].r2)}`).join(' · '),
  },
};

// Welche Modelle warten auf einen neuen Jahrgang? → [{ key, title, have, want, since }]
function due(now = new Date(), hub = HUB) {
  return Object.entries(MODELS).map(([key, M]) => { const want = M.want(now, hub); return { key, title: M.title, have: M.have(load(hub, M.file, M.name)), want, since: M.since(want) }; }).filter(d => d.have < d.want);
}

function run(keys, now) {
  const failed = [], lines = [];
  for (const key of keys) {
    const M = MODELS[key], file = path.join(HUB, 'sports/nfl/data', M.file), old = fs.readFileSync(file, 'utf8'), a = load(HUB, M.file, M.name), want = M.want(now, HUB);
    console.log(`\n=== ${M.title}: Stand ${M.have(a)} → ${want} ===`);
    const r = spawnSync('python3', [path.join(__dirname, M.script)], { cwd: HUB, stdio: 'inherit', env: { ...process.env, [M.env]: String(want) } });
    let bad = [];
    if (r.status !== 0) bad = [`${M.script} ist gescheitert, siehe oben`];
    else {
      try {
        const b = load(HUB, M.file, M.name);
        if (M.have(b) !== want) bad.push(`Stand ${M.have(b)} statt ${want}`);
        bad.push(...M.gate(a, b).filter(Boolean));
        if (!bad.length) { lines.push(`✅ ${M.title} (Stand ${want}): ${M.show(b)}`); lines.push(`   vorher: ${M.show(a)}`); }
      } catch (e) { bad.push(e.message); }
    }
    if (bad.length) { fs.writeFileSync(file, old, 'utf8'); failed.push(key); lines.push(`❌ ${M.title}: ${bad.join('; ')}. Der alte Stand bleibt.`); }
  }
  console.log(`\n${lines.join('\n')}`);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## College-Modelle\n\n${lines.map(l => `- ${l.trim()}`).join('\n')}\n`);
  if (failed.length) { console.log(`::error title=College-Modelle::${failed.map(k => MODELS[k].title).join(', ')} nicht übernommen`); process.exitCode = 1; }
}

if (require.main === module) {
  const now = process.env.NOW ? new Date(process.env.NOW) : new Date(), [cmd, all] = process.argv.slice(2);
  const list = all === 'alle' ? Object.keys(MODELS) : due(now).map(d => d.key);
  if (cmd === 'run') run(list, now); else if (list.length) console.log(list.join(' '));
}
module.exports = { due };
