#!/usr/bin/env node
// Rollen-Abhängigkeiten für den US-Manager: Welche Spieler punkten gerade nur deshalb so viel (oder so wenig),
// weil ein Mitspieler fehlt bzw. gerade zurückgekommen ist?
//
// Quelle: Tages-CSVs sports/nba/scripts/data/daily-9cat_nba_YYYY-MM-DD.csv (Top ~100 je Tag, ab Saisonstart)
// plus volle Boxscores der letzten 14 Tage (sports/nba/data/livescores-boxscores.js) und die Verletzungsliste
// (sports/nba/data/injuries.js).
//
// Zwei Fälle:
//  1) Mitspieler ist aktuell OUT (Rückkehr bekannt): Split „vor seinem Ausfall“ vs. „seit seinem Ausfall“
//     (Stichtag = Meldedatum der Verletzung). Beispiel: Buzelis mit/ohne Caleb Wilson.
//  2) Mitspieler ist gerade zurück (fehlte in den Boxscores der letzten 14 Tage ≥ 3 Teamspiele, hat zuletzt wieder
//     gespielt): Split „ohne ihn“ (seine Fehlspiele) vs. „mit ihm“ (übrige Spiele). Beispiel: Grimes ohne/mit Reaves.
// Markiert wird ein Spieler, wenn sich FP/G um ≥ 3 und Minuten um ≥ 3 unterscheiden (je ≥ 3 Spiele pro Seite).
//
// Ausgabe: leagues/usm/data/usm-roles.js → const USM_ROLES = { updated, players: { "Vorname Nachname": [ … ] } }

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const DIR = path.join(ROOT, 'sports/nba/scripts/data');
const OUT = path.join(ROOT, 'leagues/usm/data/usm-roles.js');

function load(file, name) {
  const s = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const ctx = {};
  new Function('ctx', s.replace(/^const (\w+)/mg, 'ctx.$1'))(ctx);
  return ctx[name];
}
const norm = n => n.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.'’]/g, '').replace(/\s+(jr|sr|ii|iii|iv)$/i, '').toLowerCase().trim();
const TEAM = { SA: 'SAS', NY: 'NYK', GS: 'GSW', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', PHO: 'PHX' };
const team = t => TEAM[t] || t;
const fpOf = r => r.PTS + r.REB + 1.5 * r.AST + 2 * r.STL + 2 * r.BLK - 2 * r.TO - 0.5 * (r.FGA - r.FGM) - 0.5 * (r.FTA - r.FTM);

// --- Spiele je Spieler aus den CSVs
const games = new Map(); // norm(name) -> [{d, team, min, fp, name}]
const teamDates = new Map(); // team -> Set(d)
for (const f of fs.readdirSync(DIR).filter(f => /^daily-9cat_nba_\d{4}-\d\d-\d\d\.csv$/.test(f)).sort()) {
  const d = f.slice(15, 25);
  const lines = fs.readFileSync(path.join(DIR, f), 'utf8').trim().split('\n');
  const h = lines[0].split(',');
  for (const l of lines.slice(1)) {
    const c = l.match(/("[^"]*"|[^,]+)/g); if (!c) continue;
    const o = {}; h.forEach((k, i) => { o[k] = (c[i] || '').replace(/"/g, ''); });
    const r = { name: o.Name, team: team(o.Team), min: +o.MIN };
    if (!(r.min > 0)) continue;
    for (const k of ['PTS', 'REB', 'AST', 'STL', 'BLK', 'TO', 'FGM', 'FGA', 'FTM', 'FTA']) r[k] = +o[k] || 0;
    const k = norm(r.name);
    if (!games.has(k)) games.set(k, []);
    games.get(k).push({ d, team: r.team, min: r.min, fp: fpOf(r), name: r.name });
    if (!teamDates.has(r.team)) teamDates.set(r.team, new Set());
    teamDates.get(r.team).add(d);
  }
}

// --- volle Boxscores (letzte 14 Tage): wer hat in welchem Teamspiel gespielt?
const box = (load('sports/nba/data/livescores-boxscores.js', 'LIVESCORES_BOXSCORES') || {}).nba || {};
const played = new Map(); // team -> Map(d -> Set(norm name))
for (const [d, day] of Object.entries(box)) {
  for (const g of (day.games || [])) {
    if (!g.completed) continue;
    for (const side of [g.away, g.home]) {
      if (!side || !side.players || !side.players.length) continue;
      const t = team(side.abbr);
      if (!played.has(t)) played.set(t, new Map());
      const set = new Set(side.players.filter(p => {
        const m = p.min ?? p.MIN ?? p.minutes;
        return m == null ? true : parseFloat(m) > 0;
      }).map(p => norm(p.name || p.athlete || '')));
      played.get(t).set(d, set);
    }
  }
}

const inj = (load('sports/nba/data/injuries.js', 'NBA_INJURIES') || {}).players || {};
const avg = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const stat = a => ({ g: a.length, min: +avg(a.map(x => x.min)).toFixed(1), fpg: +avg(a.map(x => x.fp)).toFixed(1) });
const seasonFpg = k => { const g = games.get(k) || []; return g.length ? avg(g.map(x => x.fp)) : 0; };

// Mitspieler-Kandidaten: (a) aktuell Out mit Rückkehrdatum, (b) gerade zurück
const mates = []; // {key, name, team, kind, from, ret, missed:Set(d)}
for (const [name, v] of Object.entries(inj)) {
  const [t, status, , ret, , , since] = v;
  if (!/out/i.test(status || '') || !since) continue;
  const k = norm(name);
  if (seasonFpg(k) < 15) continue; // nur Mitspieler, die selbst eine echte Rolle haben
  mates.push({ key: k, name, team: team(t), kind: 'out', from: since, ret: ret || null, status });
}
for (const [t, byDay] of played) {
  const days = [...byDay.keys()].sort();
  if (days.length < 5) continue;
  const last2 = days.slice(-2);
  const roster = new Set(); byDay.forEach(s => s.forEach(n => roster.add(n)));
  for (const k of roster) {
    if (seasonFpg(k) < 15) continue;
    const missed = days.filter(d => !byDay.get(d).has(k));
    const back = last2.some(d => byDay.get(d).has(k));
    if (missed.length >= 3 && back && !mates.some(m => m.key === k)) {
      const g = (games.get(k) || [])[0];
      mates.push({ key: k, name: g ? g.name : k, team: t, kind: 'back', missed: new Set(missed) });
    }
  }
}

const players = {};
for (const m of mates) {
  for (const [k, gl] of games) {
    if (k === m.key) continue;
    const own = gl.filter(g => g.team === m.team);
    if (own.length < 6) continue;
    let withM, without;
    if (m.kind === 'out') {
      withM = own.filter(g => g.d < m.from);
      without = own.filter(g => g.d >= m.from);
    } else {
      without = own.filter(g => m.missed.has(g.d));
      withM = own.filter(g => !m.missed.has(g.d));
    }
    if (withM.length < 3 || without.length < 3) continue;
    const a = stat(withM), b = stat(without);
    const dFp = b.fpg - a.fpg, dMin = b.min - a.min;
    if (Math.abs(dFp) < 3 || Math.abs(dMin) < 3 || Math.sign(dFp) !== Math.sign(dMin)) continue;
    const name = own[own.length - 1].name;
    (players[name] = players[name] || []).push({
      mate: m.name, kind: m.kind, status: m.status || null, ret: m.ret || null,
      with: a, without: b,
    });
  }
}

const out = `// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.\n`
  + `// kind 'out' = Mitspieler fehlt aktuell (Split vor/seit Ausfall), 'back' = Mitspieler ist gerade zurück (Split ohne/mit).\n`
  + `const USM_ROLES = ${JSON.stringify({ updated: new Date().toISOString(), players }, null, 1)};\n`;
fs.writeFileSync(OUT, out);
const n = Object.keys(players).length;
console.log(`USM_ROLES: ${n} Spieler markiert (${mates.length} Mitspieler geprüft)`);
for (const [p, l] of Object.entries(players).slice(0, 60)) for (const r of l) console.log(`  ${p}: ${r.kind === 'out' ? 'ohne' : 'mit Rückkehr von'} ${r.mate} — mit ${r.with.fpg} FP/G (${r.with.min} min, ${r.with.g} Sp.) · ohne ${r.without.fpg} (${r.without.min} min, ${r.without.g} Sp.)`);
