// ============================================================
//  Teamakten prüfen — node teamakten/check.js
// ============================================================
//  Meldet vergessene Felder, unbekannte Begriffe und veraltete ?v=-Nummern
//  in index.html. Mit „--fix“ werden die Nummern gleich eingetragen.
// ============================================================
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = __dirname, errors = [], bad = m => errors.push(m);
globalThis.window = globalThis;
require('./data.js');
const D = MFHFB.teamakten, all = JSON.stringify(D);

for (const m of all.matchAll(/\[\[([A-Za-zÄÖÜ][^\]|"]*)/g)) if (!D.terms[m[1]]) bad(`Begriff ohne Erklärung: ${m[1]}`);
if (new Set(D.teams.map(t => t.key)).size !== D.teams.length) bad('Team doppelt');
for (const t of D.teams) {
  for (const f of ['key', 'abbr', 'name', 'nick', 'record', 'record25', 'coach', 'c', 'cDark', 'lead']) if (!t[f]) bad(`${t.key}: ${f} fehlt`);
  if (t.keys.length !== 3) bad(`${t.key}: genau drei Kernpunkte, nicht ${t.keys.length}`);
  t.claims.forEach((c, i) => { if (!c.say || !c.now || !c.so || !['ja', 'teils', 'nein', 'offen'].includes(c.gilt)) bad(`${t.key}: Aussage ${i + 1} unvollständig`); });
  if (t.ranks.length !== D.metrics.length) bad(`${t.key}: ${t.ranks.length} Plätze für ${D.metrics.length} Bereiche`);
  t.ranks.forEach((r, i) => { if (r.length !== 4 || ![r[0], r[2]].every(x => Number.isInteger(x) && x >= 1 && x <= 32)) bad(`${t.key}: Platz ${D.metrics[i]} ungültig`); });
}
for (const g of D.games) for (const k of g.teams) if (!D.teams.some(t => t.key === k)) bad(`Spiel „${g.title}“: Team ${k} gibt es nicht`);
const file = path.join(dir, 'index.html');
let html = fs.readFileSync(file, 'utf8');
for (const f of ['style.css', 'data.js', 'app.js']) {
  const v = crypto.createHash('sha1').update(fs.readFileSync(path.join(dir, f))).digest('hex').slice(0, 8);
  const re = new RegExp(f.replace('.', '\\.') + '\\?v=([0-9a-f]+)');
  if ((html.match(re) || [])[1] === v) continue;
  if (process.argv.includes('--fix')) html = html.replace(re, `${f}?v=${v}`); else bad(`index.html: ${f}?v=${v} eintragen (oder --fix)`);
}
if (process.argv.includes('--fix')) fs.writeFileSync(file, html);
if (errors.length) { console.error('❌ ' + errors.join('\n❌ ')); process.exit(1); }
console.log(`✅ Teamakten: ${D.teams.length} Teams, ${D.teams.reduce((s, t) => s + t.claims.length, 0)} Aussagen, Stand ${D.stand}`);
