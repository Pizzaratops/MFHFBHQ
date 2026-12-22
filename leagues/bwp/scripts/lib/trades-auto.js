// ============================================================
//  Trades automatisch erkennen (Foodball / ESPN), seit 22.12.2026
// ============================================================
//  ESPN zeigt in den Transaktionen nur Trades mit dem eigenen Team. Im Kader steht
//  aber bei JEDEM Spieler, wie und wann er kam (acquisitionType „TRADE“ +
//  acquisitionDate). Gleicher Zeitpunkt = ein Trade. Wer abgegeben hat, ergibt sich
//  aus dem letzten Stand von rosters-live.js, ersatzweise aus dem zweiten Team.
//
//  Ergebnis: data/trades-auto.js → TRADES_AUTO. Die Seite „Trade History“ zeigt sie
//  zusammen mit dem Hand-Ledger data/trades.js. Steht derselbe Trade dort (gleiche
//  Teams, gemeinsamer Spieler, höchstens 10 Tage Abstand), gilt der Eintrag von Hand.
//  Picks ab dem nächsten Jahr führt ESPN nicht → die müssen weiter ins Hand-Ledger.
// ============================================================
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', '..', 'data', 'trades-auto.js');
const key = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');
const read = (file, name) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)() : null);

// espnTeams = data.teams aus mRoster, idOf = ESPN-Team-ID → unsere ID, week = scoringPeriodId
function updateAutoTrades({ espnTeams, idOf, week, file = FILE, oldRosters }) {
  const known = read(file, 'TRADES_AUTO') || [], ids = new Set(known.map(t => t.id));
  const old = oldRosters || read(path.join(path.dirname(file), 'rosters-live.js'), 'ROSTERS_LIVE') || {};
  const owner = new Map(); Object.entries(old).forEach(([id, l]) => l.forEach(p => owner.set(key(p.name), id)));
  const groups = new Map();
  espnTeams.forEach(t => ((t.roster || {}).entries || []).forEach(e => {
    const name = ((e.playerPoolEntry || {}).player || {}).fullName;
    if (e.acquisitionType !== 'TRADE' || !e.acquisitionDate || !name || !idOf(t)) return;
    const id = new Date(e.acquisitionDate).toISOString();
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push({ name, to: idOf(t) });
  }));
  const fresh = [];
  groups.forEach((list, id) => {
    if (ids.has(id)) return;
    const tos = [...new Set(list.map(x => x.to))];
    list.forEach(x => { const o = owner.get(key(x.name)); x.from = o && o !== x.to ? o : tos.length === 2 ? tos.find(t => t !== x.to) : null; });
    const teams = [...new Set(list.flatMap(x => [x.from, x.to]).filter(Boolean))];
    if (teams.length < 2) { console.warn(`⚠️ Trade ${id}: Gegenseite unbekannt (${list.map(x => x.name).join(', ')} → ${tos.join(', ')})`); return; }
    fresh.push({ id, date: new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date(id)), week, sides: teams.map(team => ({ team, gives: list.filter(x => x.from === team).map(x => x.name) })) });
  });
  if (!fresh.length) return [];
  const all = known.concat(fresh).sort((a, b) => b.id.localeCompare(a.id));
  fs.writeFileSync(file, `// ============================================================
//  TRADES_AUTO — Trades, automatisch aus den ESPN-Kadern erkannt
// ============================================================
//  AUTO-GENERIERT von scripts/sync-espn-rosters.js (scripts/lib/trades-auto.js).
//  Neue Trades kommen dazu, vorhandene bleiben. Künftige Picks führt ESPN nicht,
//  die stehen im Hand-Ledger data/trades.js.
// ============================================================

const TRADES_AUTO = [
${all.map(t => '  ' + JSON.stringify(t)).join(',\n')}
];
`, 'utf8');
  return fresh;
}
module.exports = { updateAutoTrades };
