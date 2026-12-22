#!/usr/bin/env node
// ============================================================
//  CHECK TRADE VALUES — trade-values.js gegen echte Trades prüfen
// ============================================================
//  Holt echte 1QB-Dynasty-Trades (Sleeper, Datenbank von Dynasty Daddy) und
//  misst, wie gut der Mix und jede einzelne Quelle sie treffen. Nur Ausgabe,
//  schreibt nichts. Damit wurden am 22.12.2026 Quellen, Gewichte und der
//  Kaderplatz-Abzug SPOT in sync-trade-values.js gewählt.
//
//  Lesen: „Abweichung“ = Unterschied beider Seiten (Median, kleiner = besser).
//  „1:2“ = wie viel weniger die Seite mit einem Teil gegen zwei Teile wert ist
//  (Median, 0 = Pakete gehen auf; stark negativ → SPOT erhöhen). „Ränge“ =
//  Abstand beider Seiten in 1-für-1-Trades. DD und FantasyCalc rechnen ihre Werte
//  selbst aus solchen Trades, sind hier also leicht im Vorteil.
//
//  Usage:  node sports/nfl/scripts/check-trade-values.js [Seiten à 100 = 30] [Tage = 30]
//          TRADES_JSON=datei.json  (lokal ohne Netz)
//  Workflow: „NFL Trade Values (Quellen-Mix)“ manuell mit Haken bei „check“.
// ============================================================

const fs = require('fs');
const path = require('path');
const D = new Function(fs.readFileSync(path.join(__dirname, '..', 'data', 'trade-values.js'), 'utf8') + ';return { meta: TRADE_VALUES_META, list: TRADE_VALUES, tiers: PICK_TIERS, src: PICK_SRC };')();
const [, , PAGES = 30, DAYS = 30] = process.argv;
const MIN = 800; // Trades, bei denen es um weniger geht, sagen nichts aus

async function loadTrades() {
  if (process.env.TRADES_JSON) return JSON.parse(fs.readFileSync(process.env.TRADES_JSON, 'utf8')).flatMap(p => p.trades);
  const out = [], endDate = new Date(), startDate = new Date(Date.now() - DAYS * 864e5);
  for (let page = 1; page <= Number(PAGES); page++) {
    const body = { sideA: [], sideB: [], isSuperflex: [false], starters: [7, 8, 9, 10, 11], teams: [10, 12, 14], leagueType: 'Dynasty', ppr: [0.5, 1], tep: [0], maxAssetCount: 8, startDate, endDate, page, pageLength: 100, isBestball: [false] };
    const r = await fetch('https://dynasty-daddy.com/api/v1/trade/search', { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'MFHFB-HQ/1.0 (+https://github.com/Pizzaratops/MFHFBHQ)' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`Trades Seite ${page}: HTTP ${r.status}`);
    const t = (await r.json()).trades || [];
    out.push(...t);
    if (t.length < 100) break;
    await new Promise(x => setTimeout(x, 700));
  }
  return out;
}

const byId = new Map(D.list.map(p => [p.id, p]));
// Wert eines Teils: i = Nummer der Quelle, ohne i der Mix (Picks ohne Platz = Mid)
const value = (key, i) => {
  const m = String(key).match(/^(\d{4})(early|mid|late)(1st|2nd|3rd|4th)pi$/);
  if (m) { const t = (((i == null ? D.tiers : D.src)[m[3]] || {})[m[1]] || {})[m[2]]; return (i == null ? t : (t || [])[i]) || null; }
  const p = byId.get(String(key)); return p ? (i == null ? p.avg : p.src[i]) || null : null;
};
const median = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN; };

(async () => {
  const sum = (side, i) => side.reduce((s, k) => { const v = value(k, i); return s == null || v == null ? null : s + v; }, 0);
  const trades = (await loadTrades()).filter(t => t.tep === 0 && t.sidea.length && t.sideb.length)
    .filter(t => { const a = sum(t.sidea), b = sum(t.sideb); return a != null && b != null && Math.max(a, b) >= MIN; });
  console.log(`${trades.length} Trades (${trades.map(t => t.transaction_date.slice(0, 10)).sort()[0]} bis ${trades.map(t => t.transaction_date.slice(0, 10)).sort().pop()}), Werte vom ${D.meta.updated.slice(0, 10)}\n`);
  console.log(`${'Quelle'.padEnd(18)}${'Trades'.padStart(7)}${'Abweichung'.padStart(12)}${'≤ 25 %'.padStart(9)}${'1:2'.padStart(7)}${'1:3'.padStart(7)}${'2:3'.padStart(7)}${'Ränge'.padStart(8)}`);
  [{ name: 'MIX', i: null }, ...D.meta.sources.map((s, i) => ({ name: s.name + (s.frozen ? ' ❄' : ''), i }))].forEach(({ name, i }) => {
    const all = [...D.list.map(p => (i == null ? p.avg : p.src[i])).filter(Boolean)].sort((a, b) => b - a);
    const rank = v => { let lo = 0, hi = all.length; while (lo < hi) { const m = (lo + hi) >> 1; if (all[m] > v) lo = m + 1; else hi = m; } return lo + 1; };
    const dev = [], one = [], pk = { '1:2': [], '1:3': [], '2:3': [] };
    trades.forEach(t => {
      const a = sum(t.sidea, i), b = sum(t.sideb, i); if (!a || !b) return;
      dev.push(Math.abs(a - b) / Math.max(a, b));
      const [few, many] = t.sidea.length <= t.sideb.length ? [t.sidea, t.sideb] : [t.sideb, t.sidea], k = `${few.length}:${many.length}`;
      if (pk[k]) pk[k].push(sum(few, i) / sum(many, i) - 1);
      if (k === '1:1') one.push(Math.abs(rank(a) - rank(b)));
    });
    const pct = x => (Number.isFinite(x) ? `${Math.round(x * 100)} %` : '–');
    console.log(`${name.padEnd(18)}${String(dev.length).padStart(7)}${pct(median(dev)).padStart(12)}${pct(dev.filter(x => x <= 0.25).length / dev.length).padStart(9)}${Object.values(pk).map(x => pct(median(x)).padStart(7)).join('')}${String(median(one)).padStart(8)}`);
  });
})().catch(e => { console.error(e.message); process.exit(1); });
