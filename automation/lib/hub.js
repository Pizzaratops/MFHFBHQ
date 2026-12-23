// ============================================================
//  Gemeinsames für Skripte in automation/ (seit 23.12.2026)
// ============================================================
//  load()   Datendatei des Hubs lesen (const NAME = …)
//  site()   Rechenlogik der Website in Node nutzen (Tabelle, Playoff-Baum):
//           lädt core/pages.js und tools/nfl-scenarios.js in eine leere
//           Browser-Attrappe. So rechnen Skript und Seite immer gleich.
//  gh()     GitHub-API über die gh-CLI (Token aus GH_TOKEN)
//  push()   Handy-Push über ntfy, nur mit Secret NTFY_TOPIC
// ============================================================

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const HUB = process.env.HUB_ROOT || path.join(__dirname, '..', '..');
const REPO = process.env.GITHUB_REPOSITORY || 'Pizzaratops/MFHFBHQ', OWNER = REPO.split('/')[0];
const SITE = `https://${OWNER.toLowerCase()}.github.io/${REPO.split('/')[1]}/#/`;

const load = (file, name) => {
  const f = path.join(HUB, file);
  return fs.existsSync(f) ? new Function(`${fs.readFileSync(f, 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)() : null;
};

function site() {
  const noop = () => {}, el = { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], getAttribute: () => null, setAttribute: noop, style: {}, classList: { add: noop, remove: noop, toggle: noop } };
  const w = { console, Intl, Date, Math, JSON, setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop, addEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop }), localStorage: { getItem: () => null, setItem: noop, removeItem: noop }, location: { hash: '' }, navigator: {}, MFHFB: {} };
  w.window = w; w.document = { ...el, body: el, documentElement: el, createElement: () => ({ ...el }) };
  vm.createContext(w);
  ['core/pages.js', 'tools/nfl-scenarios.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(HUB, f), 'utf8'), w, { filename: f }));
  return w.MFHFB;
}

const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function gh(url, { method = 'GET', body = null } = {}) {
  for (let i = 1; ; i++) {
    try {
      const out = execFileSync('gh', ['api', '-X', method, `repos/${REPO}${url}`, ...(body ? ['--input', '-'] : [])], { input: body ? JSON.stringify(body) : undefined, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64e6 });
      return out.trim() ? JSON.parse(out) : {};
    } catch (e) {
      const msg = `${e.stderr || e.message}`.trim().split('\n')[0], code = Number((msg.match(/HTTP (\d+)/) || [])[1] || 0);
      if (i === 3 || (code >= 400 && code < 500 && code !== 429)) throw new Error(`${method} ${url}: ${msg}`);
      sleep(3000 * i);
    }
  }
}

function push(title, message, click) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;
  try { execFileSync('curl', ['-sS', '--max-time', '20', '-H', 'content-type: application/json', '--data-binary', '@-', 'https://ntfy.sh/'], { input: JSON.stringify({ topic, title, message, priority: 4, ...(click ? { click } : {}) }), stdio: ['pipe', 'ignore', 'pipe'] }); }
  catch (e) { console.log('ntfy nicht erreichbar.'); }
}

// Uhrzeit in einer Zeitzone → Date (sommerzeitsicher)
function zoned(day, time, timeZone) {
  const [y, m, d] = day.split('-').map(Number), [hh, mm] = time.split(':').map(Number), guess = Date.UTC(y, m - 1, d, hh, mm);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(guess)).map(x => [x.type, Number(x.value)]));
  return new Date(2 * guess - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute));
}

module.exports = { HUB, REPO, OWNER, SITE, load, site, gh, push, zoned };
