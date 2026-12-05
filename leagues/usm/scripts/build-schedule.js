#!/usr/bin/env node
// Spielplan-Update für den US-Manager: holt die NBA-Spiele der nächsten Wochen von der ESPN-Scoreboard-API
// und ersetzt damit die Einträge dieser Tage in leagues/usm/data/usm-schedule.js.
// Grund: Der Spielplan vom 20.10. kannte die NBA-Cup-Wochen (04.–11.12.) nicht; Sprung-Radar und
// „Spiele bis zum Stichtag“ brauchen aber jedes angesetzte Spiel. Läuft täglich im USM-Sync.
// Aufruf: node build-schedule.js [Tage zurück=2] [Tage voraus=28]
const fs = require('fs');
const path = require('path');
const FILE = path.resolve(__dirname, '../data/usm-schedule.js');
const BACK = +(process.argv[2] || 2), AHEAD = +(process.argv[3] || 28);
const TEAM = { SA: 'SAS', NY: 'NYK', GS: 'GSW', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', PHO: 'PHX' };
const team = t => TEAM[t] || t;
const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');

(async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  const head = src.slice(0, src.indexOf('const USM_SCHEDULE'));
  const S = new Function(src + ';return USM_SCHEDULE;')();
  const known = new Set(S.games.flatMap(g => g.split(' ').slice(1)));
  const fetched = new Map(); // ESPN-Datum (US) → Spiele
  const now = Date.now();
  for (let i = -BACK; i <= AHEAD; i++) {
    const d = ymd(new Date(now + i * 864e5));
    try {
      const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=${d}&limit=40`);
      if (!r.ok) { console.warn('ESPN', d, r.status); continue; }
      const j = await r.json(), list = [];
      for (const ev of j.events || []) {
        const c = ev.competitions && ev.competitions[0]; if (!c) continue;
        const a = c.competitors.find(x => x.homeAway === 'away'), h = c.competitors.find(x => x.homeAway === 'home');
        const A = team(a.team.abbreviation), H = team(h.team.abbreviation);
        if (!known.has(A) || !known.has(H)) continue; // All-Star/Ausstellungsspiele
        const t = new Date(ev.date);
        list.push(`${ymd(t)}${t.toISOString().slice(11, 16).replace(':', '')} ${A} ${H}`);
      }
      fetched.set(d, list);
    } catch (e) { console.warn('ESPN', d, e.message); }
  }
  if (!fetched.size) { console.log('Keine Daten – Spielplan unverändert'); return; }
  // Ersetzen: Ein ESPN-Tag (US) deckt UTC-Zeiten vom Tag 15:00 bis Folgetag ~08:00 ab.
  // Alte Einträge entfernen, deren Paarung in den abgerufenen Tagen vorkommt oder deren UTC-Zeit im Fenster liegt.
  const days = [...fetched.keys()].sort();
  const next = d => ymd(new Date(Date.parse(d.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3T00:00:00Z')) + 864e5));
  const wins = days.map(d => [d + '1200', next(d) + '1200']); // nur erfolgreich abgerufene Tage ersetzen
  const fresh = [...fetched.values()].flat();
  const keep = S.games.filter(g => { const t = g.slice(0, 12); return !wins.some(([a, b]) => t >= a && t < b); });
  const games = [...new Set([...keep, ...fresh])].sort();
  const added = fresh.filter(g => !S.games.includes(g)).length, removed = S.games.filter(g => !games.includes(g)).length;
  const out = { fetched: new Date().toISOString().slice(0, 10), games };
  const hdr = head.replace('abgerufen 20.10.2026.', 'abgerufen 20.10.2026, laufend aktualisiert (build-schedule.js).');
  fs.writeFileSync(FILE, hdr + 'const USM_SCHEDULE = ' + JSON.stringify(out) + ';\n');
  console.log(`Spielplan: ${fresh.length} Spiele aus ESPN (${days[0]}–${days[days.length - 1]}), +${added} neu, −${removed} ersetzt, gesamt ${games.length}`);
})();
