'use strict';
// ============================================================
//  NAMENSPRÜFUNG, gemeinsamer Teil (nur Node): Ähnlichkeit und Schreiben der beiden Dateien
//  Benutzt von sports/nba/scripts/check-names.js und sports/nfl/scripts/check-names.js
// ============================================================

const fs = require('fs');

const read = (file, name) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)() : null);

// Wie viele Buchstaben sind anders?
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// safe: Map(andere Schreibweise → { to, name, target: { name }, label }) nach NAME_AUTO_ALIASES in aliases.js. Zurück: was neu ist
function saveAliases(file, safe) {
  const auto = { ...read(file, 'NAME_AUTO_ALIASES') }, fresh = [...safe.entries()].filter(([from, v]) => auto[from] !== v.to);
  if (!fresh.length) return fresh;
  fresh.forEach(([from, v]) => { auto[from] = v.to; });
  const src = fs.readFileSync(file, 'utf8'), head = 'const NAME_AUTO_ALIASES = {', i = src.indexOf(head), j = src.indexOf('};', i);
  if (i < 0 || j < 0) throw new Error(`${file}: NAME_AUTO_ALIASES nicht gefunden`);
  const q = x => JSON.stringify(x), notes = Object.fromEntries((src.slice(i, j).match(/^ {2}"[^"]+": .*$/gm) || []).map(l => [JSON.parse(l.match(/"[^"]+"/)[0]), l]));
  const day = new Date().toISOString().slice(0, 10).split('-').reverse().join('.');
  const lines = Object.keys(auto).sort().map(from => (notes[from] && !fresh.some(([x]) => x === from) ? notes[from] : `  ${q(from)}: ${q(auto[from])}, // ${(safe.get(from) || {}).label || ''}, ${day}`));
  fs.writeFileSync(file, `${src.slice(0, i)}${head}\n${lines.join('\n')}\n${src.slice(j)}`, 'utf8');
  return fresh;
}

// open: [{ quelle, name, team, vielleicht: [Name (Team)] }] nach name-check.js, daraus liest der Wächter
function saveOpen(file, open, by) {
  const list = open.sort((a, b) => a.quelle.localeCompare(b.quelle) || a.name.localeCompare(b.name));
  if (JSON.stringify((read(file, 'NAME_CHECK') || {}).open || null) === JSON.stringify(list)) return;
  fs.writeFileSync(file, `// AUTO-GENERIERT von ${by}: Namen, die vielleicht denselben Spieler meinen. Nicht von Hand editieren.\nconst NAME_CHECK = ${JSON.stringify({ open: list }, null, 1)};\n`, 'utf8');
}

const report = (fresh, open) => `Namensprüfung: ${fresh.length ? `neu zugeordnet: ${fresh.map(([, v]) => `${v.name} = ${v.target.name}`).join(', ')}` : 'keine neuen Schreibweisen'}${open.length ? `, unklar: ${open.map(o => `${o.name} (${o.quelle})`).join(', ')}` : ''}.`;

module.exports = { read, distance, saveAliases, saveOpen, report };
