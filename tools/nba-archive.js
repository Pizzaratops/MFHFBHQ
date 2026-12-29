// ============================================================
//  League History für 9-Cat-Ligen (Taco Tuesday), 28.12.2026
// ============================================================
//  Gegenstück zu tools/nfl-archive.js + nfl-league.js, aber für Kategorien statt Punkte.
//  Daten: history-archive.js (Spiele, Wochensummen, Draft, Transaktionen) und history-lineups.js
//  (Stats je Spieler und Woche, lädt nur bei Bedarf). Beide schreibt leagues/tthq/scripts/sync-espn-archive.js.
//  Team = ESPN-Team-ID über alle Umbenennungen hinweg, wie in league.finalPlaces und auf „Historie & Archiv“.
//
//  Drei Maße, überall gleich:
//  - Bilanz:  gewonnene Kategorien (danach geht die Tabelle), nicht Matchups
//  - Stärke:  Kategorien, die ein Team in einer Woche im Schnitt gegen jedes andere Team geholt hätte (0 bis 9).
//             Glück = echte Kategorien minus diese erwarteten
//  - Extra-Kategorien (EK): so viele Kategorien brachte ein Spieler mehr als ein typischer Waiver-Spieler
//             mit gleich vielen Spielen. Rechnung siehe values()
//  Prüfen: node scripts/check-nba-wrapped.js
//  Reiter 🎁 Wrapped: tools/nba-wrapped.js
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.nbaArchive = (function () {
  const N = () => MFHFB.nba;
  const CATS = ['PTS', 'REB', 'AST', 'STL', 'BLK', '3PM', 'FG%', 'FT%', 'TO'];
  const CNAME = { PTS: 'Punkte', REB: 'Rebounds', AST: 'Assists', STL: 'Steals', BLK: 'Blocks', '3PM': 'Dreier', 'FG%': 'Wurfquote', 'FT%': 'Freiwurfquote', TO: 'Ballverluste' };
  const POS = { 1: 'PG', 2: 'SG', 3: 'SF', 4: 'PF', 5: 'C' };
  // Summen [GP, PTS, REB, AST, STL, BLK, TO, 3PM, FGM, FGA, FTM, FTA] → Werte in der Reihenfolge von CATS
  const vals = t => [t[1], t[2], t[3], t[4], t[5], t[7], t[9] ? t[8] / t[9] : 0, t[11] ? t[10] / t[11] : 0, t[6]];
  const beats = (a, b, i) => (Math.abs(a[i] - b[i]) < 1e-9 ? 0.5 : (a[i] > b[i]) === (i !== 8) ? 1 : 0);
  const sum = a => a.reduce((x, y) => x + y, 0), avg = a => (a.length ? sum(a) / a.length : 0);
  const fmt = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d + 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const sgn = (x, d = 1) => (x >= 0 ? '+' : '−') + fmt(Math.abs(x), d);
  const pct = r => (r.w + r.t / 2) / Math.max(1, r.w + r.l + r.t);
  const p1 = x => fmt(x * 100) + ' %';
  const rec = r => [r.w, r.l, ...(r.t ? [r.t] : [])].join('\u2060-\u2060'); // Wortverbinder: Bilanz bricht nicht um
  const catFmt = (i, v) => (i === 6 || i === 7 ? fmt(v * 100) + ' %' : fmt(v, 0));
  const tally = l => ({ w: l.filter(g => g.res === 'w').length, l: l.filter(g => g.res === 'l').length, t: l.filter(g => g.res === 't').length });
  const lab = y => `${y - 1}/${String(y).slice(-2)}`, keyOfYear = y => `${y - 1}-${String(y).slice(-2)}`;

  // ---------- Modell ----------
  const cache = new WeakMap();
  function model(ctx) {
    const { data } = ctx, A = data.HISTORY_ARCHIVE; if (!A) return null;
    if (cache.has(A)) return cache.get(A);
    const cur = new Map(N().leagueTeams(data, true).map(t => [t.id, t])), fr = {}, seasons = {};
    const years = Object.keys(A.seasons).map(Number).sort((a, b) => a - b);
    years.forEach(y => {
      const S = A.seasons[y], T = {}, reg = S.settings.regWeeks;
      S.teams.forEach(s => {
        const f = fr[s.hub] || (fr[s.hub] = { id: s.hub, names: {}, ts: [], t: cur.get(s.hub) });
        f.names[y] = s.name;
        T[s.id] = { tid: s.id, s, f, y, name: s.name, seed: s.seed, final: s.final, games: [], reg: [], po: [] }; f.ts.push(T[s.id]);
      });
      S.games.forEach(g => {
        const [w, h, a, x, l, t, kind, win] = g; if (kind === 'cons' || !T[h] || !T[a] || (kind === 'reg' && w > reg)) return;
        [[h, a, x, l, win === 1 ? 'w' : win === 2 ? 'l' : 't'], [a, h, l, x, win === 2 ? 'w' : win === 1 ? 'l' : 't']].forEach(([m, o, cw, cl, res]) => {
          const q = { y, w, kind, me: T[m], op: T[o], cw, cl, ct: t, d: cw - cl, res, mine: vals(S.cat[w][m]), theirs: vals(S.cat[w][o]), sums: S.cat[w][m] };
          T[m].games.push(q); T[m][kind].push(q);
        });
      });
      const teams = Object.values(T).filter(t => t.reg.length), weeks = {};
      teams.forEach(t => { ['games', 'reg', 'po'].forEach(k => t[k].sort((a, b) => a.w - b.w)); t.reg.forEach(g => (weeks[g.w] = weeks[g.w] || []).push(g)); });
      // Stärke der Woche: gegen alle, nicht nur gegen den einen Gegner
      Object.values(weeks).forEach(l => {
        l.forEach(g => { const o = l.filter(x => x !== g); g.x = o.length ? sum(o.map(x => sum(CATS.map((_, i) => beats(g.mine, x.mine, i))))) / o.length : 4.5; });
        l.forEach(g => { g.rank = 1 + l.filter(x => x.x > g.x + 1e-9).length; g.n = l.length; });
      });
      teams.forEach(t => {
        t.empty = t.games.every(g => !g.sums[0]); // stand in der Tabelle, hatte aber nie einen Spieler (2021/22)
        t.rec = { w: sum(t.reg.map(g => g.cw)), l: sum(t.reg.map(g => g.cl)), t: sum(t.reg.map(g => g.ct)) };
        t.mu = tally(t.reg); t.x = avg(t.reg.map(g => g.x)); t.luck = t.rec.w + t.rec.t / 2 - sum(t.reg.map(g => g.x));
        // Je Kategorie: Bilanz gegen die echten Gegner
        t.cat = CATS.map((_, i) => { const r = { w: 0, l: 0, t: 0 }; t.reg.forEach(g => { r[g.mine[i] === g.theirs[i] || Math.abs(g.mine[i] - g.theirs[i]) < 1e-9 ? 't' : beats(g.mine, g.theirs, i) ? 'w' : 'l']++; }); return r; });
        t.per = CATS.map((_, i) => avg(t.reg.map(g => g.mine[i])));
      });
      teams.sort((a, b) => a.seed - b.seed);
      seasons[y] = { y, lab: lab(y), S, T, teams, weeks, reg, live: !!S.live, rebuilt: !!S.rebuilt, n: teams.length, played: Math.max(0, ...Object.keys(weeks).map(Number)), regDone: Math.max(0, ...Object.keys(weeks).map(Number)) >= reg };
    });
    // Buchungen nach dem Finale (Woche 0) zählen zur nächsten Saison, vor dem ersten Spieltag
    years.forEach((y, i) => { const old = i ? A.seasons[years[i - 1]].tx.filter(x => !x[3]).map(x => [...x.slice(0, 3), 1, ...x.slice(4)]) : []; seasons[y].tx = old.concat(A.seasons[y].tx.filter(x => x[3])); });
    Object.values(fr).forEach(f => {
      const last = f.names[Math.max(...Object.keys(f.names).map(Number))];
      f.label = (f.t && f.t.name) || last; f.color = (f.t && f.t.color) || '#7f8ea8'; f.owner = (f.t && f.t.owner) || ''; f.active = !!f.t && !f.t.inactive;
      // Seit wann führt der heutige Besitzer das Team? (gleiches ESPN-Konto)
      const ts = f.ts.slice().sort((a, b) => b.y - a.y); let i = 0; while (i + 1 < ts.length && ts[i + 1].s.o === ts[0].s.o) i++; f.since = ts[i].y; f.changed = i + 1 < ts.length;
      // Wechsel mitten in der Saison: ownerSince in teams-rosters.js geht vor
      if (f.t && f.t.ownerSince) { f.since = f.t.ownerSince; f.changed = ts.some(t => t.y < f.since); }
    });
    handTrades(data, years, seasons, fr);
    const list = Object.values(fr).sort((a, b) => a.label.localeCompare(b.label, 'de'));
    const M = { A, years, seasons, fr, list, done: years.filter(y => !seasons[y].live), liveY: years.find(y => seasons[y].live) || null, all: years.flatMap(y => seasons[y].teams) };
    cache.set(A, M);
    return M;
  }

  // Von Hand erfasste Trades (Seite Trade History und history-trades.js): Sie kennen die Picks und Trades, die ESPN
  // vergisst. Hier nur einheitlich machen, trades() ordnet sie den Buchungen zu.
  function handTrades(data, years, seasons, fr) {
    const MON = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'], low = s => String(s || '').toLowerCase().trim();
    const hub = {}; Object.values(fr).forEach(f => [f.label, ...Object.values(f.names)].forEach(n => { hub[low(n)] = f.id; }));
    const ids = {}; years.forEach(y => Object.entries(seasons[y].S.p).forEach(([id, p]) => { ids[N().key(p[0])] = +id; }));
    const out = [];
    (data.TRADE_HISTORY_BASE || []).forEach(x => {
      const [mo, yr] = low(x.date).split(' '), m = MON.indexOf(mo); if (m < 0) return;
      const own = l => { const p = l.find(i => !i.isPick && i.ownerName); return p ? hub[low(p.ownerName)] : null; };
      const side = l => ({ hub: own(l), orig: (l.find(i => i.isPick) || {}).origName, pl: l.filter(i => !i.isPick).map(i => i.name), pk: l.filter(i => i.isPick).map(i => [`${i.year} R${i.round}`, hub[low(i.origName)]]) });
      out.push({ at: x.id > 1e12 ? x.id : Date.UTC(+yr, m, 15), s: [side(x.sideA), side(x.sideB)] });
    });
    (data.HISTORY_TRADES || []).forEach(x => out.push({ at: Date.parse(x.date), label: x.label, multi: !!x.gets, undone: x.undone ? Date.parse(x.undone) : 0, s: (x.gets || [x.a, x.b]).map(q => ({ hub: hub[low(q.team)], pl: q.players || [], pk: (q.picks || []).map(p => (Array.isArray(p) ? [p[0], hub[low(p[1])]] : [p, hub[low(q.team)]])) })) }));
    out.forEach(x => {
      x.s.forEach(q => { q.all = q.pl.map(n => [n, ids[N().key(n)]]); q.ids = q.all.map(p => p[1]).filter(Boolean); });
      const d = new Date(x.at), y = d.getUTCFullYear() + (d.getUTCMonth() > 2 ? 1 : 0); if (seasons[y]) (seasons[y].hand = seasons[y].hand || []).push(x);
    });
  }

  // ---------- Spielerwerte (Extra-Kategorien) ----------
  //  Ein Stat-Unterschied von einer Standardabweichung (Wochensummen der Teams) dreht in einem Duell rund
  //  0,28 Kategorien (Normalverteilung, zwei Teams: φ(0)/√2). Quoten zählen mit ihrem Volumen, Ballverluste negativ.
  //  Davon ab geht der Schnitt pro Spiel aller Spieler außerhalb der besten 13 je Team (Waiver-Niveau).
  const K = 0.2821;
  const vcache = new WeakMap();
  function values(m, L) {
    if (vcache.has(L)) return vcache.get(L);
    const out = {};
    m.years.filter(y => L.seasons[y]).forEach(y => {
      const Y = m.seasons[y], S = Y.S, rows = Object.values(S.cat).flatMap(o => Object.values(o)), fg = sum(rows.map(r => r[8])) / sum(rows.map(r => r[9])), ft = sum(rows.map(r => r[10])) / sum(rows.map(r => r[11]));
      const parts = r => [r[1], r[2], r[3], r[4], r[5], r[7], r[8] - fg * r[9], r[10] - ft * r[11], -r[6]];
      // Streuung zwischen den Teams derselben Woche (doppelte Wochen verzerren sonst)
      const vars = CATS.map(() => []);
      Object.values(S.cat).forEach(o => { const P = Object.values(o).map(parts); if (P.length > 2) CATS.forEach((_, i) => { const a = avg(P.map(p => p[i])); vars[i].push(sum(P.map(p => (p[i] - a) ** 2)) / (P.length - 1)); }); });
      const sd = vars.map(v => Math.sqrt(avg(v)) || 1), raw = r => sum(parts(r).map((x, i) => x / sd[i])) * K;
      const W = {}, tot = {}; // W[Woche][Team] = [{ id, gp, r, v }]
      Object.entries(L.seasons[y].w).forEach(([w, o]) => { W[w] = {}; Object.entries(o).forEach(([t, flat]) => { const l = []; for (let i = 0; i < flat.length; i += 13) l.push({ id: flat[i], gp: flat[i + 1], r: flat.slice(i + 1, i + 13) }); W[w][t] = l; l.forEach(p => { p.v = raw(p.r); const q = tot[p.id] || (tot[p.id] = { v: 0, gp: 0 }); q.v += p.v; q.gp += p.gp; }); }); });
      const all = Object.values(tot), mean = sum(all.map(q => q.v)) / sum(all.map(q => q.gp));
      const rest = all.sort((a, b) => (b.v - mean * b.gp) - (a.v - mean * a.gp)).slice(13 * Y.n), base = rest.length > 20 ? sum(rest.map(q => q.v)) / sum(rest.map(q => q.gp)) : mean * 0.6;
      const own = {}; // own[Team][Spieler] = Beitrag in der Hauptrunde
      Object.entries(W).forEach(([w, o]) => Object.entries(o).forEach(([t, l]) => l.forEach(p => {
        p.v -= base * p.gp; p.w = +w;
        if (+w > Y.reg) return;
        const q = (own[t] = own[t] || {}), z = q[p.id] || (q[p.id] = { id: p.id, v: 0, gp: 0, r: Array(12).fill(0), weeks: [] });
        z.v += p.v; z.gp += p.gp; z.weeks.push(p); p.r.forEach((x, i) => { z.r[i] += x; });
      })));
      const player = id => { const p = S.p[id] || (m.years.map(q => m.seasons[q].S.p[id]).find(Boolean)) || [`Spieler ${id}`, 0, '']; return { id: +id, name: p[0], pos: POS[p[1]] || '', nba: p[2] }; };
      out[y] = { W, own, D: L.seasons[y].d, player, base, sd,
        // Beitrag eines Spielers für ein Team ab einer Woche (Hauptrunde)
        from: (tid, id, w0) => sum(((own[tid] || {})[id] || { weeks: [] }).weeks.filter(p => p.w >= w0).map(p => p.v)),
        gpFrom: (tid, id, w0) => sum(((own[tid] || {})[id] || { weeks: [] }).weeks.filter(p => p.w >= w0).map(p => p.gp)) };
    });
    vcache.set(L, out);
    return out;
  }

  // Trades einer Saison. Buchungen derselben zwei Teams binnen einer Stunde sind ein Trade (der Commish bucht
  // größere Trades in Teilen). Picks kennt ESPN nicht, sie kommen aus
  // den von Hand erfassten Trades (t.pk). Eine leere Seite ohne Eintrag heißt „Picks“.
  function trades(Y) {
    if (Y.tr) return Y.tr;
    const out = [];
    Y.tx.filter(x => x[1] === 'TRADE_ACCEPT').forEach(x => {
      const it = x[4].filter(i => i[1] === 'TRADE' && Y.T[i[2]] && Y.T[i[3]]); if (!it.length) return;
      const ids = [...new Set(it.flatMap(i => [i[2], i[3]]))]; if (ids.length !== 2) return;
      const k = ids.slice().sort((a, b) => a - b).join('-'), old = out.find(o => o.k === k && Math.abs(o.at - x[0]) < 36e5);
      const t = old || { k, at: x[0], w: x[3] || 0, y: Y.y, ids, got: { [ids[0]]: [], [ids[1]]: [] } };
      it.forEach(i => { const back = t.got[i[2]].indexOf(i[0]); if (back >= 0) t.got[i[2]].splice(back, 1); else if (!t.got[i[3]].includes(i[0])) t.got[i[3]].push(i[0]); });
      if (!old) out.push(t);
    });
    const near = (a, b) => Math.abs(a - b) < 40 * 864e5, tidOf = h => (Y.teams.find(t => t.f.id === h) || {}).tid, name = (p, from) => p[0] + (p[1] && p[1] !== from ? ` (${(Y.teams.find(t => t.f.id === p[1]) || { name: 'anderes Team' }).name})` : '');
    const filler = [], weekAt = at => (Y.tx.filter(q => q[0] && q[0] <= at).sort((a, b) => b[0] - a[0])[0] || [0, 0, 0, 1])[3];
    (Y.hand || []).forEach(x => {
      if (x.multi) { // Drei-Team-Trade: Listen = was jedes Team BEKAM. ESPN bucht ihn in Teilen, die fallen dafür weg
        const ids = x.s.map(q => tidOf(q.hub)), pl = x.s.flatMap(q => q.ids); if (ids.some(i => !i)) return;
        for (let i = out.length - 1; i >= 0; i--) if (near(out[i].at, x.at) && out[i].ids.every(z => ids.includes(z)) && out[i].ids.some(z => out[i].got[z].some(p => pl.includes(p)))) out.splice(i, 1);
        out.push({ k: ids.join('-'), at: x.at, w: weekAt(x.at), y: Y.y, ids, multi: true, hand: true, label: x.label, got: Object.fromEntries(x.s.map((q, i) => [ids[i], q.ids])), pk: Object.fromEntries(x.s.map((q, i) => [ids[i], [...q.pk.map(p => name(p, p[1])), ...q.all.filter(p => !p[1]).map(p => p[0])]])) });
        return;
      }
      const [A, B] = x.s, all = [...A.ids, ...B.ids];
      // Gleicher Trade: beide bekannten Teams passen, mindestens ein Spieler ging denselben Weg
      let t = out.filter(o => near(o.at, x.at) && o.ids.some(i => o.got[i].some(id => all.includes(id))) && x.s.every(q => !q.hub || o.ids.includes(tidOf(q.hub)))).sort((a, b) => Math.abs(a.at - x.at) - Math.abs(b.at - x.at))[0];
      const known = x.s.map(q => tidOf(q.hub)), tid = known.map((k, i) => k || (t ? t.ids.find(z => z !== known[1 - i]) : tidOf((x.s[i].pk[0] || [])[1]))); if (!tid[0] || !tid[1] || tid[0] === tid[1]) return;
      if (!t) { t = { k: tid.slice().sort((a, b) => a - b).join('-'), at: x.at, w: weekAt(x.at), y: Y.y, ids: tid, got: { [tid[0]]: B.ids, [tid[1]]: A.ids }, hand: true, label: x.label }; out.push(t); }
      // Nur Picks notiert, bei ESPN aber ein Spieler? Dann war er Platzhalter, weil ESPN keine Picks kann
      x.s.forEach((q, i) => { if (!q.pl.length && q.pk.length) { filler.push(...t.got[tid[1 - i]]); t.got[tid[1 - i]] = []; } });
      // Rückgängig gemacht: Die Rückbuchung ist kein eigener Trade
      if (x.undone) { t.undone = true; const r = out.findIndex(o => o !== t && o.k === t.k && Math.abs(o.at - x.undone) < 2 * 864e5 && o.ids.some(i => o.got[i].some(id => all.includes(id)))); if (r >= 0) out.splice(r, 1); }
      t.pk = t.pk || { [tid[0]]: [], [tid[1]]: [] };
      x.s.forEach((q, i) => q.pk.forEach(p => { const n = name(p, (Y.T[tid[i]] || { f: {} }).f.id), l = t.pk[tid[1 - i]]; if (!l.includes(n)) l.push(n); }));
      // Notierte Spieler, die bei ESPN im Trade fehlen (Taxi Squad)
      x.s.forEach((q, i) => q.all.forEach(([n, id]) => { if (!id || !t.ids.some(z => t.got[z].includes(id))) t.pk[tid[1 - i]].push(n); }));
    });
    // Platzhalter, die danach allein zurückgingen, sind kein eigener Trade
    const back = t => !t.pk && t.ids.flatMap(i => t.got[i]).length === 1 && filler.includes(t.ids.flatMap(i => t.got[i])[0]);
    return (Y.tr = out.filter(t => !back(t) && t.ids.some(i => t.got[i].length || (t.pk && t.pk[i].length))));
  }
  // Woche, ab der ein Zugang zählt: Buchungen vor Saisonstart ab Woche 1, sonst ab der Folgewoche
  const startW = (Y, t) => (t.w ? (t.w === 1 && t.at < firstDay(Y) ? 1 : t.w + 1) : 1);
  const firstDay = Y => Date.UTC(Y.y - 1, 9, 20); // rund um den Saisonstart Ende Oktober
  const pickTxt = p => (/^(20\d\d|zweimal|#)/.test(p) ? `Pick ${p}` : p); // sonst ein Spieler aus dem Taxi Squad
  function tradeNet(Y, V, t, tid) {
    const o = t.ids.find(x => x !== tid), w0 = startW(Y, t), val = (team, l) => sum(l.map(id => V.from(team, id, w0)));
    if (t.multi) return { t, me: Y.T[tid], other: Y.T[o], others: t.ids.filter(x => x !== tid).map(x => Y.T[x]), got: t.got[tid], gave: [], gotP: t.pk[tid], gaveP: [], inn: 0, out: 0, net: 0, w0, both: false };
    const inn = val(tid, t.got[tid]), out = val(o, t.got[o]);
    return { t, me: Y.T[tid], other: Y.T[o], others: [Y.T[o]], got: t.got[tid], gave: t.got[o], gotP: t.pk ? t.pk[tid] : [], gaveP: t.pk ? t.pk[o] : [], inn, out, net: inn - out, w0, both: !t.undone && t.got[tid].length > 0 && t.got[o].length > 0 };
  }
  // Zugänge vom Waiver: erste Aufnahme je Spieler und Team
  function adds(Y, tid) {
    if (!Y.ad) { Y.ad = {}; Y.tx.filter(x => x[1] !== 'TRADE_ACCEPT').forEach(x => x[4].forEach(i => { if (i[1] === 'ADD' && Y.T[i[3]]) (Y.ad[i[3]] = Y.ad[i[3]] || []).push({ id: i[0], w: x[3] || 1 }); })); }
    return Y.ad[tid] || [];
  }
  function pickups(Y, V, tid) {
    const first = {}; adds(Y, tid).forEach(a => { if (!first[a.id] || a.w < first[a.id]) first[a.id] = a.w; });
    return Object.entries(first).map(([id, w]) => ({ id: +id, w, v: V.from(tid, id, w), gp: V.gpFrom(tid, id, w) })).filter(p => p.gp).sort((a, b) => b.v - a.v);
  }
  // Draft-Klasse: neue Spieler (ohne Keeper) und was sie ihrem Team in dieser Saison brachten.
  // Die Reihenfolge stimmt nur 2025/26 (in ESPN gedraftet). Sonst wurde außerhalb gedraftet und nachgetragen.
  function draftOf(Y, V) {
    const D = Y.S.draft.filter(p => !p[4]); if (D.length < 10) return null;
    const cls = D.filter(p => Y.T[p[2]]).map(p => ({ pk: p[0], rd: p[1], tid: p[2], id: p[3], v: V.from(p[2], p[3], 1), gp: V.gpFrom(p[2], p[3], 1) }));
    const teams = Y.teams.map(t => { const l = cls.filter(p => p.tid === t.tid).sort((a, b) => b.v - a.v); return { t, l, v: sum(l.map(p => p.v)) }; }).filter(x => x.l.length).sort((a, b) => b.v - a.v);
    const G = ['A+', 'A', 'A−', 'B+', 'B', 'B−', 'C+', 'C', 'C−', 'D+', 'D', 'D−'];
    teams.forEach((x, i) => { x.rank = i + 1; x.grade = i === teams.length - 1 ? 'F' : G[Math.min(11, Math.floor(i / Math.max(1, teams.length - 1) * 12))]; });
    return { cls: cls.sort((a, b) => b.v - a.v), teams, order: Y.y === 2026 };
  }

  // ---------- Bausteine ----------
  const e = s => MFHFB.ui.esc(s);
  const dot = f => `<span class="hx-av" style="background:${e(f.color)}">${e(N().initials(f.label))}</span>`;
  const cell = (f, sub) => `<span class="team-cell">${dot(f)}<span class="team-name">${e(f.label)}${sub ? `<small class="muted ah-sub">${sub}</small>` : ''}</span></span>`;
  const inY = t => `${dot(t.f)} ${e(t.name)}`;
  const table = (cls, heads, rows) => `<div class="table-wrap"><table class="table compact ${cls}"><thead><tr>${heads.map(([h, tip, c]) => `<th${c === '' ? '' : ` class="${c || 'num'}"`} title="${e(tip)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const td = (v, sort, cls = '') => `<td class="num ${cls}"${sort != null ? ` data-sort-value="${sort}"` : ''}>${v}</td>`;
  const seg = (name, cur, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" class="seg-btn${String(v) === String(cur) ? ' active' : ''}" data-hx="${name}:${v}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
  const note = t => `<div class="page-sub explain" style="margin:6px 0 10px">${t}</div>`;
  const REBUILT = m => (m.years.some(y => m.seasons[y].rebuilt) ? ` 2021/22 hat ESPN die Kategorien nie gewertet, die Ergebnisse sind aus den Spielerstats nachgerechnet. Teams, die nie einen Spieler hatten (Dreschvitz Beerdrinkers 2021/22), bleiben bei Rekorden außen vor.` : '');
  const wk = g => `${lab(g.y)} W${g.w}${g.kind === 'po' ? ' (Playoffs)' : ''}`;
  const seasonPick = (m, st, key, withAll = true) => { const v = st[key] != null && (st[key] === 'alle' ? withAll : m.seasons[st[key]]) ? st[key] : withAll ? 'alle' : m.years[m.years.length - 1]; return { v, bar: seg(key, v, [...(withAll ? [['alle', 'Alle']] : []), ...m.years.map(y => [y, lab(y)])]) }; };

  // ---------- Übersicht ----------
  function overview(ctx, m, st) {
    const done = m.done.map(y => m.seasons[y]), at = (Y, n) => Y.teams.find(t => t.final === n);
    const titles = m.list.map(f => ({ f, l: f.ts.filter(t => t.final === 1) })).filter(x => x.l.length).sort((a, b) => b.l.length - a.l.length || Math.max(...b.l.map(t => t.y)) - Math.max(...a.l.map(t => t.y)));
    const nm = t => (t ? `${e(t.name)}${t.name.toLowerCase() !== t.f.label.toLowerCase() ? ` <small class="muted">→ ${e(t.f.label)}</small>` : ''}` : '—');
    const mode = st.ov === 'seed' ? 'seed' : 'final', sel = (st.sel || []).filter(id => m.fr[id]).slice(0, 3);
    const ys = mode === 'seed' ? m.years : m.done, sorted = m.list.slice().sort((a, b) => avg(a.ts.filter(t => t[mode]).map(t => t[mode])) - avg(b.ts.filter(t => t[mode]).map(t => t[mode])));
    return `<div class="lg-titles">${titles.map(({ f, l }) => `<div class="lg-title-card"><span class="lg-trophies">${'🏆'.repeat(l.length)}</span><b>${e(f.label)}</b><small>${l.map(t => `${lab(t.y)}${t.name.toLowerCase() !== f.label.toLowerCase() ? ` <i>(als ${e(t.name)})</i>` : ''}`).join(', ')}</small></div>`).join('')}</div>
      ${table('lg-hist', [['Saison', 'Saison', ''], ['🥇 Champion', 'Sieger der Playoffs', ''], ['🥈 Vize', 'Verlierer des Finales', ''], ['🥉 Dritter', 'Endplatz 3', ''], ['Hauptrunde', 'Bestes Team der Hauptrunde nach Kategorien', '']], done.slice().reverse().map(Y => `<tr><td class="strong"><a href="${ctx.href('archive', keyOfYear(Y.y))}" title="Endstand und Kader ${Y.lab}">${Y.lab}</a></td><td class="strong">${nm(at(Y, 1))}</td><td>${nm(at(Y, 2))}</td><td>${nm(at(Y, 3))}</td><td>${nm(Y.teams[0])} <small class="muted">${rec(Y.teams[0].rec)}</small></td></tr>`))}
      <h2 class="group-title">📈 Platzierungen über die Jahre</h2>
      ${seg('ov', mode, [['final', 'Nach den Playoffs'], ['seed', 'Nach der Hauptrunde']])}
      ${note(`Umbenannte Teams stehen in einer Zeile.${mode === 'seed' && m.liveY ? ` ${lab(m.liveY)}: Stand nach Woche ${m.seasons[m.liveY].played}.` : ''}${REBUILT(m)} Kader und Endstände: auf eine Saison oben tippen.`)}
      <div class="pick-row" aria-label="Teams hervorheben (bis zu 3)">${sorted.map(f => { const k = sel.indexOf(String(f.id)); return `<button type="button" class="pick${k > -1 ? ' on ' + MFHFB.charts.SEL[k] : ''}" data-hxsel="${f.id}" aria-pressed="${k > -1}"><span style="display:inline">${e(f.label)}</span></button>`; }).join('')}</div>
      <div class="card bump-card"><div class="bump-wrap" data-bump></div><div class="bump-tip" hidden></div></div>
      ${table('ah-grid', [['Team', 'Heutiger Teamname', ''], ...ys.map(y => [lab(y), 'Platz, Tooltip in der Zelle: Teamname und Bilanz']), ['Ø', 'Durchschnittlicher Platz']], sorted.map(f => `<tr><td>${cell(f, e(f.owner))}</td>${ys.map(y => { const t = f.ts.find(x => x.y === y), v = t && t[mode]; return v ? `<td class="num ${v === 1 ? 'ah-gold' : v === 2 ? 'ah-silver' : v === 3 ? 'ah-bronze' : v === m.seasons[y].n ? 'ah-spoon' : ''}" title="${e(t.name)} · Hauptrunde Platz ${t.seed}, ${rec(t.rec)}">${v === 1 && mode === 'final' ? '🏆' : v}</td>` : '<td class="num muted">–</td>'; }).join('')}${td(fmt(avg(f.ts.filter(t => t[mode]).map(t => t[mode]))), null, 'strong')}</tr>`))}`;
  }
  function overviewMount(root, ctx, m, st) {
    const wrap = root.querySelector('[data-bump]'); if (!wrap) return;
    const mode = st.ov === 'seed' ? 'seed' : 'final', ys = mode === 'seed' ? m.years : m.done, sel = (st.sel || []).filter(id => m.fr[id]).slice(0, 3);
    const rows = m.list.map(f => { const at = y => f.ts.find(t => t.y === y); return { id: String(f.id), name: f.label, ranks: ys.map(y => (at(y) ? at(y)[mode] : null)), tips: ys.map(y => (at(y) ? `${at(y).name} · ${lab(y)}: Platz ${at(y)[mode]} · ${rec(at(y).rec)}` : '')) }; });
    MFHFB.charts.responsive(wrap, w => MFHFB.charts.bump({ cols: ys.map(lab), rows, sel, width: w, maxRank: 12, label: 'Platzierungen je Team' }));
    MFHFB.charts.bumpInteract(wrap, root.querySelector('.bump-tip'), id => { const b = root.querySelector(`[data-hxsel="${CSS.escape(id)}"]`); if (b) b.click(); });
  }

  // ---------- Ewige Tabelle ----------
  function careerRow(m, f) {
    const G = f.ts.flatMap(t => t.reg), P = f.ts.flatMap(t => t.po), done = f.ts.filter(t => t.final);
    const r = { w: sum(f.ts.map(t => t.rec.w)), l: sum(f.ts.map(t => t.rec.l)), t: sum(f.ts.map(t => t.rec.t)) };
    return { f, G, P, rec: r, mu: tally(G), po: tally(P), x: avg(G.map(g => g.x)), luck: sum(f.ts.map(t => t.luck)), apps: f.ts.filter(t => m.seasons[t.y].regDone && t.seed <= m.seasons[t.y].S.settings.playoffTeams).length, finals: done.filter(t => t.final <= 2).length, titles: done.filter(t => t.final === 1).map(t => t.y), spoons: f.ts.filter(t => m.seasons[t.y].regDone && t.seed === m.seasons[t.y].n).map(t => t.y) };
  }
  function alltime(ctx, m) {
    const rows = m.list.map(f => careerRow(m, f)).filter(r => r.G.length).sort((a, b) => pct(b.rec) - pct(a.rec));
    return `${note(`Alle Hauptrunden ${lab(m.years[0])} bis ${lab(m.years[m.years.length - 1])}${m.liveY ? ' (läuft)' : ''}, je Team über alle Namen hinweg, auch wenn der Manager gewechselt hat (dann steht dabei, seit wann der heutige da ist). Es zählen gewonnene Kategorien, wie in unserer Tabelle. <b>Stärke</b> = Kategorien pro Woche gegen alle anderen Teams zugleich, 4,5 ist Durchschnitt. <b>Glück</b> = echte minus erwartete Kategorien.${REBUILT(m)}`)}
      ${table('ah-table', [['#', 'Rang nach Quote'], ['Team', 'Heutiger Teamname und Manager', ''], ['S', 'Saisons'], ['Kategorien', 'Gewonnen, verloren, unentschieden (Hauptrunde)'], ['Quote', 'Anteil gewonnener Kategorien, Unentschieden zählen halb'], ['Matchups', 'Wochenduelle, Hauptrunde'], ['Stärke', 'Ø Kategorien pro Woche, wenn man gegen jedes andere Team gespielt hätte'], ['Glück', 'Echte Kategorien minus erwartete'], ['PO', 'Playoff-Teilnahmen'], ['PO-Duelle', 'Siege und Niederlagen in Playoff-Duellen, ohne Platzierungsspiele'], ['Finals', 'Finalteilnahmen'], ['🏆', 'Meisterschaften'], ['🥄', 'Letzter Platz der Hauptrunde']],
        rows.map((r, i) => `<tr>${td(i + 1)}<td>${cell(r.f, `${e(r.f.owner)}${r.f.changed ? `, seit ${lab(r.f.since)}` : ''}`)}</td>${td(r.f.ts.length)}${td(rec(r.rec), r.rec.w)}${td(p1(pct(r.rec)), pct(r.rec), 'strong')}${td(rec(r.mu), pct(r.mu))}${td(fmt(r.x, 2), r.x)}${td(sgn(r.luck), r.luck, r.luck >= 0 ? 'up' : 'down')}${td(r.apps)}${td(rec(r.po), r.po.w)}${td(r.finals)}<td class="num" data-sort-value="${r.titles.length}" title="${r.titles.map(lab).join(', ')}">${'🏆'.repeat(r.titles.length)}</td><td class="num" data-sort-value="${r.spoons.length}" title="${r.spoons.map(lab).join(', ')}">${r.spoons.length || ''}</td></tr>`))}`;
  }

  // ---------- Rekorde ----------
  function streaks(m, typ) {
    const out = [];
    m.list.forEach(f => { let c = []; const G = f.ts.filter(t => !t.empty).sort((a, b) => a.y - b.y).flatMap(t => t.reg); G.forEach((g, i) => { if (g.res === typ) c.push(g); if (g.res !== typ || i === G.length - 1) { if (c.length > 2) out.push({ f, n: c.length, a: c[0], b: c[c.length - 1], open: g.res === typ && !!m.liveY }); c = []; } }); });
    return out.sort((a, b) => b.n - a.n);
  }
  const lineTxt = r => [`${r[0]} PTS`, `${r[1]} REB`, `${r[2]} AST`, ...(r[3] > 2 ? [`${r[3]} STL`] : []), ...(r[4] > 2 ? [`${r[4]} BLK`] : []), ...(r[6] > 4 ? [`${r[6]} 3PM`] : [])].join(' · ');
  // Einzelspiele aus den Tageswerten: [Spieltag, ID, PTS, REB, …], bestes je Team und Woche
  function dayGames(m, V, idx) {
    return m.years.flatMap(y => Object.entries(V[y].D).flatMap(([w, o]) => Object.entries(o).filter(([t, x]) => x[idx] && m.seasons[y].T[t]).map(([t, x]) => { const r = x[idx].slice(2), sd = V[y].sd; return { y, w: +w, t: m.seasons[y].T[t], p: V[y].player(x[idx][1]), r, v: K * ((r[0] / sd[0]) + r[1] / sd[1] + r[2] / sd[2] + r[3] / sd[3] + r[4] / sd[4] + r[6] / sd[5] + (r[7] - 0.47 * r[8]) / sd[6] + (r[9] - 0.78 * r[10]) / sd[7] - r[5] / sd[8]) - V[y].base }; }))).sort((a, b) => b.v - a.v);
  }
  function records(ctx, m, st, V) {
    const all = m.all.filter(t => !t.empty), G = all.flatMap(t => t.games), R = all.flatMap(t => t.reg), top = (l, n = 10) => l.slice(0, n);
    const tbl = (title, tip, l, f) => `<div class="card ah-rec"><h3 title="${e(tip)}">${title}</h3><table class="table compact"><tbody>${l.map((x, i) => `<tr><td class="num muted">${i + 1}</td>${f(x)}</tr>`).join('')}</tbody></table></div>`;
    const r3 = (a, b, c) => `<td>${a}</td><td class="num strong">${b}</td><td class="muted">${c}</td>`;
    const vs = g => `${inY(g.me)} <small class="muted">vs ${e(g.op.name)}</small>`;
    const catRec = CATS.map((c, i) => { const s = G.slice().sort((a, b) => b.mine[i] - a.mine[i]), lo = s[s.length - 1], hi = s[0], [b, w] = i === 8 ? [lo, hi] : [hi, lo]; return `<tr><td class="strong">${c}</td><td class="num strong up">${catFmt(i, b.mine[i])}</td><td>${inY(b.me)} <small class="muted">${wk(b)}</small></td><td class="num down">${catFmt(i, w.mine[i])}</td><td>${inY(w.me)} <small class="muted">${wk(w)}</small></td></tr>`; }).join('');
    const nine = {}; G.filter(g => g.cw === 9).forEach(g => { nine[g.me.f.id] = (nine[g.me.f.id] || 0) + 1; });
    const ss = m.done.flatMap(y => m.seasons[y].teams), pw = m.years.flatMap(y => Object.entries(V[y].W).flatMap(([w, o]) => Object.entries(o).filter(([t]) => m.seasons[y].T[t]).flatMap(([t, l]) => l.map(p => ({ ...p, y, w: +w, t: m.seasons[y].T[t], p: V[y].player(p.id) }))))).sort((a, b) => b.v - a.v);
    const single = dayGames(m, V, 3), td3 = {}; m.years.forEach(y => Object.values(V[y].D).forEach(o => Object.entries(o).forEach(([t, x]) => { const q = m.seasons[y].T[t]; if (q && x[2]) td3[q.f.id] = (td3[q.f.id] || 0) + x[2]; })));
    const count = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ f: m.fr[id], n }));
    return `${note(`Hauptrunde und Playoffs, ohne Platzierungsspiele. <b>Stärke</b> = Ø Kategorien gegen alle anderen Teams derselben Woche. <b>Extra-Kategorien</b> = was ein Spieler mehr brachte als ein typischer Waiver-Spieler (geschätzt).${REBUILT(m)}`)}
      <h2 class="group-title">🏀 Kategorien-Rekorde einer Woche</h2>
      <div class="table-wrap"><table class="table compact"><thead><tr><th title="Kategorie">Kat.</th><th class="num" title="Bester Wert eines Teams in einer Woche">Bestwert</th><th title="Team und Woche">Team</th><th class="num" title="Schwächster Wert eines Teams in einer Woche">Tiefpunkt</th><th title="Team und Woche">Team</th></tr></thead><tbody>${catRec}</tbody></table></div>
      <div class="ah-recs">
      ${tbl('🔥 Stärkste Wochen', 'Höchste Stärke einer Woche, Hauptrunde', top(R.slice().sort((a, b) => b.x - a.x)), g => r3(inY(g.me), fmt(g.x, 2), wk(g)))}
      ${tbl('🧊 Schwächste Wochen', 'Niedrigste Stärke einer Woche, Hauptrunde', top(R.slice().sort((a, b) => a.x - b.x)), g => r3(inY(g.me), fmt(g.x, 2), wk(g)))}
      ${tbl('🧹 Meiste 9:0-Siege', 'Alle neun Kategorien gewonnen', top(count(nine)), x => r3(cell(x.f), x.n, x.n === 1 ? 'Sweep' : 'Sweeps'))}
      ${tbl('😭 Stark und trotzdem verloren', 'Verlorene Wochenduelle mit der höchsten Stärke', top(R.filter(g => g.res === 'l').sort((a, b) => b.x - a.x)), g => r3(vs(g), fmt(g.x, 2), `${wk(g)} · ${g.cw}:${g.cl}`))}
      ${tbl('🍀 Schwach und trotzdem gewonnen', 'Gewonnene Wochenduelle mit der niedrigsten Stärke', top(R.filter(g => g.res === 'w').sort((a, b) => a.x - b.x)), g => r3(vs(g), fmt(g.x, 2), `${wk(g)} · ${g.cw}:${g.cl}`))}
      ${tbl('👑 Beste Hauptrunden', 'Beste Quote gewonnener Kategorien', top(ss.slice().sort((a, b) => pct(b.rec) - pct(a.rec))), t => r3(inY(t), rec(t.rec), `${lab(t.y)}${t.final === 1 ? ' · 🏆' : ` · Endplatz ${t.final}`}`))}
      ${tbl('⚡ Beste Einzelspiele', 'Bestes Spiel eines aufgestellten Spielers, eines je Team und Woche', top(single), s => r3(`${e(s.p.name)} <small class="muted">${e(s.t.name)}<br>${lineTxt(s.r)}</small>`, sgn(s.v), `${lab(s.y)} W${s.w}`))}
      ${tbl('🚀 Beste Spieler-Wochen', 'Extra-Kategorien eines Spielers in einer Woche', top(pw), s => r3(`${e(s.p.name)} <small class="muted">${e(s.t.name)}<br>${lineTxt(s.r.slice(1))}</small>`, sgn(s.v), `${lab(s.y)} W${s.w} · ${s.gp} Sp.`))}
      ${tbl('📈 Längste Siegesserien', 'Gewonnene Wochenduelle in Folge, Hauptrunde, auch über Saisongrenzen', top(streaks(m, 'w'), 5), s => r3(cell(s.f), s.n, `${wk(s.a)} bis ${wk(s.b)}${s.open ? ' <b>(läuft)</b>' : ''}`))}
      ${tbl('🕳️ Längste Niederlagenserien', 'Verlorene Wochenduelle in Folge, Hauptrunde, auch über Saisongrenzen', top(streaks(m, 'l'), 5), s => r3(cell(s.f), s.n, `${wk(s.a)} bis ${wk(s.b)}${s.open ? ' <b>(läuft)</b>' : ''}`))}
      ${tbl('🎩 Triple-Doubles', 'Triple-Doubles von aufgestellten Spielern', top(count(td3), 12), x => r3(cell(x.f), x.n, 'aufgestellt'))}
      </div>`;
  }

  // ---------- Hall of Shame ----------
  // Um wie viel eine Kategorie verloren ging: nächster denkbarer Stat-Unterschied
  const hair = g => CATS.map((c, i) => ({ c, i, d: Math.abs(g.mine[i] - g.theirs[i]), lost: !beats(g.mine, g.theirs, i) })).filter(x => x.lost && x.d > 1e-9 && (x.i > 5 && x.i < 8 ? x.d < 0.001 : x.d <= 1));
  function shame(ctx, m) {
    const rows = m.list.map(f => {
      const G = f.ts.filter(t => !t.empty).flatMap(t => t.reg), r = careerRow(m, f);
      return { f, n: G.length, low: G.filter(g => g.rank === g.n).length, high: G.filter(g => g.rank === 1).length, swept: G.filter(g => g.cl === 9).length, bad: G.filter(g => g.cl >= 8).length, luck: G.filter(g => g.res === 'l' && g.rank <= 3).length, hair: sum(G.map(g => hair(g).length)), turn: G.filter(g => g.res === 'l' && g.d >= -2 && hair(g).length).length, spoons: r.spoons };
    }).filter(r => r.n).sort((a, b) => b.low / b.n - a.low / a.n);
    const c = (v, n) => td(`${v} <small class="muted">(${p1(v / n)})</small>`, v / n);
    const near = m.all.flatMap(t => t.games).filter(g => g.res === 'l' && g.d >= -1 && hair(g).length).map(g => ({ g, h: hair(g)[0] })).sort((a, b) => b.g.y - a.g.y || b.g.w - a.g.w).slice(0, 15);
    const how = h => (h.i > 5 && h.i < 8 ? `${CNAME[h.c]} um ${fmt(h.d * 100, 2)} Prozentpunkte` : `${CNAME[h.c]} um einen`);
    return `${note(`Nur Hauptrunde. <b>Wochen-Letzter</b> nach Stärke, also gegen alle Teams gerechnet. <b>Pech</b> = Duell verloren, obwohl unter den drei stärksten Teams der Woche. <b>Haaresbreite</b> = Kategorien, die um einen einzigen Zähler (bei Quoten weniger als 0,1 Prozentpunkte) verloren gingen.`)}
      ${table('', [['Team', 'Heutiger Teamname', ''], ['Wochen', 'Gespielte Wochen'], ['🧊 Wochen-Letzter', 'Schwächstes Team der Woche'], ['🔥 Wochen-Bester', 'Stärkstes Team der Woche'], ['🧹 0:9', 'Ohne eine einzige gewonnene Kategorie'], ['💥 Klatschen', 'Mindestens acht Kategorien verloren'], ['😭 Pech', 'Verloren, obwohl unter den drei Stärksten'], ['💇 Haaresbreite', 'Kategorien, die um einen Zähler verloren gingen'], ['🥄 Letzter', 'Saisons als Letzter der Hauptrunde']], rows.map(r => `<tr><td>${cell(r.f)}</td>${td(r.n)}${c(r.low, r.n)}${c(r.high, r.n)}${td(r.swept)}${td(r.bad)}${td(r.luck)}${td(r.hair)}${td(r.spoons.map(lab).join(', '), r.spoons.length)}</tr>`))}
      <h2 class="group-title">💔 Ein Wurf hätte gereicht</h2>${note('Duelle, die mit einer Kategorie Unterschied verloren gingen, während eine Kategorie um Haaresbreite kippte. Die letzten 15.')}
      ${table('', [['Wann', 'Saison und Woche', ''], ['Verlierer', 'Team, das verlor', ''], ['Ergebnis', 'Kategorien'], ['Gegner', 'Sieger des Duells', ''], ['Woran es lag', 'Die knappste verlorene Kategorie', '']], near.map(({ g, h }) => `<tr><td>${wk(g)}</td><td>${inY(g.me)}</td>${td(`${g.cw}:${g.cl}${g.ct ? ':' + g.ct : ''}`)}<td>${inY(g.op)}</td><td>${how(h)}</td></tr>`))}`;
  }

  // ---------- Kategorien-Profil ----------
  function profile(ctx, m, st) {
    const P = seasonPick(m, st, 'pfY'), rows = m.list.map(f => { const ts = f.ts.filter(t => t.reg.length && (P.v === 'alle' || t.y === +P.v)); if (!ts.length) return null; const c = CATS.map((_, i) => ({ w: sum(ts.map(t => t.cat[i].w)), l: sum(ts.map(t => t.cat[i].l)), t: sum(ts.map(t => t.cat[i].t)) })); return { f, c, all: pct({ w: sum(c.map(x => x.w)), l: sum(c.map(x => x.l)), t: sum(c.map(x => x.t)) }) }; }).filter(Boolean).sort((a, b) => b.all - a.all);
    const best = r => CATS[r.c.map(pct).indexOf(Math.max(...r.c.map(pct)))], weak = r => CATS[r.c.map(pct).indexOf(Math.min(...r.c.map(pct)))];
    return `<div class="ah-toolbar">${P.bar}</div>${note('So oft gewann jedes Team eine Kategorie gegen seinen Gegner der Woche (Hauptrunde). Grün = über 50 %. Dunkelrote Felder sind oft Absicht: Wer eine Kategorie aufgibt (Punt), wird in den anderen stärker.')}
      ${table('ah-h2h', [['Team', 'Heutiger Teamname', ''], ...CATS.map(c => [c, `Siegquote in der Kategorie ${CNAME[c]}`]), ['Gesamt', 'Quote über alle Kategorien'], ['Stärke', 'Beste Kategorie', ''], ['Schwäche', 'Schwächste Kategorie', '']], rows.map(r => `<tr><td>${cell(r.f)}</td>${r.c.map((x, i) => `<td class="num ${pct(x) > 0.5 ? 'ah-w' : pct(x) < 0.5 ? 'ah-l' : ''}" style="--p:${Math.min(1, Math.abs(pct(x) - 0.5) * 2.2)}" title="${CNAME[CATS[i]]}: ${rec(x)}" data-sort-value="${pct(x)}">${Math.round(pct(x) * 100)} %</td>`).join('')}${td(p1(r.all), r.all, 'strong')}<td>${best(r)}</td><td>${weak(r)}</td></tr>`))}`;
  }

  // ---------- H2H ----------
  function h2h(ctx, m, st) {
    const po = st.h2hPo === '1', R = {};
    m.all.forEach(t => (po ? t.games : t.reg).forEach(g => { const k = g.me.f.id + '|' + g.op.f.id, r = R[k] || (R[k] = { w: 0, l: 0, t: 0, c: { w: 0, l: 0, t: 0 } }); r[g.res]++; r.c.w += g.cw; r.c.l += g.cl; r.c.t += g.ct; }));
    const fs = m.list.filter(f => f.active), q = r => pct(r.c);
    const fav = fs.map(a => { const o = fs.filter(b => b !== a && R[a.id + '|' + b.id]).map(b => ({ b, r: R[a.id + '|' + b.id] })).filter(x => x.r.w + x.r.l + x.r.t >= 4).sort((x, y) => q(y.r) - q(x.r)); if (!o.length) return ''; const s = x => `${dot(x.b)} ${e(x.b.label)} <b>${rec(x.r.c)}</b>`; return `<tr><td>${cell(a)}</td><td>${s(o[0])}</td><td>${s(o[o.length - 1])}</td></tr>`; });
    return `<div class="ah-toolbar">${seg('h2hPo', po ? 1 : 0, [[0, 'Nur Hauptrunde'], [1, 'Mit Playoffs']])}</div>${note(`Zeile gegen Spalte, alle Jahre: gewonnene Matchups, Farbe nach Kategorien. Im Tooltip steht die Kategorien-Bilanz.${REBUILT(m)}`)}
      ${table('ah-h2h', [['', 'Team', ''], ...fs.map(b => [dot(b), b.label])], fs.map(a => `<tr><td>${cell(a)}</td>${fs.map(b => { if (a === b) return '<td class="ah-self"></td>'; const r = R[a.id + '|' + b.id]; if (!r) return '<td class="num muted">–</td>'; return `<td class="num ${q(r) > 0.5 ? 'ah-w' : q(r) < 0.5 ? 'ah-l' : ''}" style="--p:${Math.min(1, Math.abs(q(r) - 0.5) * 3)}" title="${e(a.label)} gegen ${e(b.label)}: Kategorien ${rec(r.c)}" data-sort-value="${q(r)}">${rec(r)}</td>`; }).join('')}</tr>`))}
      <h2 class="group-title">❤️ Lieblings- und 😱 Angstgegner</h2>${note('Nach Kategorien, mindestens vier Duelle.')}
      ${table('', [['Team', 'Heutiger Teamname', ''], ['❤️ Lieblingsgegner', 'Beste Kategorien-Bilanz', ''], ['😱 Angstgegner', 'Schlechteste Kategorien-Bilanz', '']], fav)}`;
  }

  // ---------- Was wäre wenn ----------
  // Spielplan eines anderen Teams: Bilanz mit den eigenen Wochen gegen dessen Gegner
  function swap(a, b) {
    const r = { w: 0, l: 0, t: 0 };
    a.reg.forEach(g => { const o = b.reg.find(x => x.w === g.w); if (!o) return; const op = o.op === a ? b : o.op, og = op.reg.find(x => x.w === g.w); if (!og) return; CATS.forEach((_, i) => { const v = beats(g.mine, og.mine, i); r[v === 1 ? 'w' : v ? 't' : 'l']++; }); });
    return r;
  }
  function whatif(ctx, m, st) {
    const P = seasonPick(m, st, 'wiY', false), Y = m.seasons[P.v], T = Y.teams, drop = CATS.indexOf(st.wiC || 'TO');
    const without = T.map(t => ({ t, r: t.cat.reduce((a, c, i) => (i === drop ? a : { w: a.w + c.w, l: a.l + c.l, t: a.t + c.t }), { w: 0, l: 0, t: 0 }) })).sort((a, b) => pct(b.r) - pct(a.r));
    const byMu = T.slice().sort((a, b) => pct(b.mu) - pct(a.mu) || pct(b.rec) - pct(a.rec)), byX = T.slice().sort((a, b) => b.x - a.x);
    const delta = (from, to) => { const d = from - to; return `<td class="num ${d > 0 ? 'up' : d < 0 ? 'down' : 'muted'}" data-sort-value="${d}">${d > 0 ? '▲' + d : d < 0 ? '▼' + -d : '–'}</td>`; };
    const sw = T.map(a => T.map(b => (a === b ? a.rec : swap(a, b))));
    return `<div class="ah-toolbar">${P.bar}</div>
      <h2 class="group-title">🏁 Drei Tabellen im Vergleich</h2>${note('Unsere Tabelle zählt jede Kategorie. Viele Ligen zählen nur das gewonnene Duell. „Gegen alle“ nimmt den Spielplan ganz heraus: jede Woche gegen jedes Team.')}
      ${table('', [['Team', 'Name in dieser Saison', ''], ['Platz', 'Echter Platz nach der Hauptrunde'], ['Kategorien', 'Echte Bilanz'], ['Nur Matchups', 'Platz, wenn nur das gewonnene Duell zählte'], ['±', 'Gewonnene oder verlorene Plätze'], ['Gegen alle', 'Platz ohne Spielplan-Glück'], ['±', 'Gewonnene oder verlorene Plätze'], ['Glück', 'Echte minus erwartete Kategorien']], T.map(t => { const a = byMu.indexOf(t) + 1, b = byX.indexOf(t) + 1; return `<tr><td>${inY(t)}</td>${td(t.seed, null, 'strong')}${td(rec(t.rec), pct(t.rec))}${td(`${a}. <small class="muted">${rec(t.mu)}</small>`, a)}${delta(t.seed, a)}${td(`${b}. <small class="muted">${fmt(t.x, 2)}</small>`, b)}${delta(t.seed, b)}${td(sgn(t.luck), t.luck, t.luck >= 0 ? 'up' : 'down')}</tr>`; }))}
      <h2 class="group-title">✂️ Tabelle ohne eine Kategorie</h2>
      <div class="ah-toolbar">${seg('wiC', CATS[drop], CATS.map(c => [c, c]))}</div>
      ${table('', [['#', 'Neuer Platz'], ['Team', 'Name in dieser Saison', ''], [`Ohne ${CATS[drop]}`, 'Bilanz der übrigen acht Kategorien'], ['±', 'Plätze gegenüber der echten Tabelle'], [CATS[drop], 'Bilanz in der gestrichenen Kategorie']], without.map((x, i) => `<tr>${td(i + 1)}<td>${inY(x.t)}</td>${td(rec(x.r), pct(x.r))}${delta(x.t.seed, i + 1)}${td(rec(x.t.cat[drop]), pct(x.t.cat[drop]))}</tr>`))}
      <h2 class="group-title">🔀 Spielpläne getauscht</h2>${note('Zeile = Team mit seinen echten Stats, Spalte = Spielplan des anderen Teams. Zahl = gewonnene Kategorien, Unentschieden zählen halb.')}
      ${table('ah-swap ah-h2h', [['Spielplan von →', 'Team', ''], ...T.map(t => [dot(t.f), t.name]), ['Spanne', 'Wenigste bis meiste Kategorien']], T.map((a, i) => { const v = sw[i].map(r => r.w + r.t / 2), own = v[i]; return `<tr><td>${inY(a)}</td>${v.map((x, k) => `<td class="num ${k === i ? 'ah-diag' : x > own + 3 ? 'ah-up' : x < own - 3 ? 'ah-down' : ''}" title="${e(a.name)} mit dem Spielplan von ${e(T[k].name)}: ${rec(sw[i][k])}">${fmt(x, 0)}</td>`).join('')}${td(`${fmt(Math.min(...v), 0)} bis ${fmt(Math.max(...v), 0)}`, Math.max(...v) - Math.min(...v))}</tr>`; }))}`;
  }

  // ---------- Draft ----------
  function draft(ctx, m, st, V) {
    const P = seasonPick(m, st, 'drY', false), Y = m.seasons[P.v], D = draftOf(Y, V[P.v]), pl = id => V[P.v].player(id);
    const all = m.years.flatMap(y => { const d = draftOf(m.seasons[y], V[y]); return d ? d.cls.slice(0, 12).map(p => ({ ...p, y, t: m.seasons[y].T[p.tid], p: V[y].player(p.id) })) : []; }).sort((a, b) => b.v - a.v).slice(0, 15);
    return `<div class="ah-toolbar">${P.bar}</div>${note(`Neue Spieler im Draft (ohne Keeper) und was sie ihrem Team in derselben Hauptrunde brachten, in Extra-Kategorien gegenüber einem Waiver-Spieler.${Y.live ? ` Stand Woche ${Y.played}.` : ''}${P.v === 2026 || (D && D.order) ? '' : ' Gedraftet wurde außerhalb von ESPN, deshalb fehlt die echte Pick-Reihenfolge.'} Rookies brauchen oft ein, zwei Jahre, das zählt hier nicht mit.`)}
      ${D ? table('', [['Note', 'A+ bis F, nur nach Rang in der Liga'], ['Team', 'Name in dieser Saison', ''], ['Extra-Kategorien', 'Summe aller neuen Spieler'], ['Neue', 'Neu gedraftete Spieler'], ['Beste Picks', 'Die drei wertvollsten neuen Spieler', '']], D.teams.map(x => `<tr>${td(x.grade, x.rank, 'strong')}<td>${inY(x.t)}</td>${td(sgn(x.v), x.v)}${td(x.l.length)}<td>${x.l.filter(p => p.gp).slice(0, 3).map(p => `${e(pl(p.id).name)} <small class="muted">${D.order ? `Pick ${p.pk}, ` : ''}${sgn(p.v)}</small>`).join(' · ') || '<span class="muted">noch ohne Einsatz</span>'}</td></tr>`)) : '<p class="muted">Kein Draft überliefert.</p>'}
      <h2 class="group-title">💎 Beste Draft-Picks aller Jahre</h2>
      ${table('', [['#', 'Rang'], ['Spieler', 'Neu gedrafteter Spieler', ''], ['Team', 'Team im Draftjahr', ''], ['Saison', 'Saison nach dem Draft', ''], ['Extra-Kategorien', 'Beitrag in der Hauptrunde für dieses Team']], all.map((p, i) => `<tr>${td(i + 1)}<td class="strong">${e(p.p.name)}</td><td>${inY(p.t)}</td><td>${lab(p.y)}</td>${td(sgn(p.v), p.v)}</tr>`))}`;
  }

  // ---------- Trades & Waiver ----------
  function moves(ctx, m, st, V) {
    const P = seasonPick(m, st, 'mvY'), ys = P.v === 'alle' ? m.years : [+P.v], pn = (y, l, pk) => (l.length || pk.length ? [...l.map(id => e(V[y].player(id).name)), ...pk.map(p => `<span class="muted">${e(pickTxt(p))}</span>`)].join(', ') : '<i>Picks</i>');
    const TR = ys.flatMap(y => trades(m.seasons[y]).map(t => ({ y, t, s: t.ids.map(id => tradeNet(m.seasons[y], V[y], t, id)) })));
    const rows = m.list.map(f => { const ts = f.ts.filter(t => ys.includes(t.y)); if (!ts.length) return null; const mine = TR.flatMap(x => x.s).filter(s => s.me.f === f), both = mine.filter(s => s.both), ad = ts.flatMap(t => adds(m.seasons[t.y], t.tid)), pu = ts.flatMap(t => pickups(m.seasons[t.y], V[t.y], t.tid).map(p => ({ ...p, y: t.y }))); return { f, n: mine.length, won: both.filter(s => s.net > 0).length, both: both.length, net: sum(both.map(s => s.net)), ad: ad.length, pv: sum(pu.filter(p => p.v > 0).map(p => p.v)), best: pu[0] }; }).filter(Boolean).sort((a, b) => b.net - a.net);
    const list = TR.map(x => ({ ...x, win: x.s.slice().sort((a, b) => b.net - a.net)[0] })), clear = list.filter(x => x.win.both).sort((a, b) => b.win.net - a.win.net).slice(0, 12);
    const pair = {}; TR.forEach(x => { const l = x.s.map(s => s.me.f.id).sort((a, b) => a - b); l.forEach((a, i) => l.slice(i + 1).forEach(b => { pair[`${a}|${b}`] = (pair[`${a}|${b}`] || 0) + 1; })); });
    const often = {}; TR.forEach(x => x.t.ids.forEach(i => x.t.got[i].forEach(id => { const o = often[id] || (often[id] = { n: 0, y: x.y }); o.n++; o.y = x.y; })));
    const ups = ys.flatMap(y => m.seasons[y].teams.flatMap(t => pickups(m.seasons[y], V[y], t.tid).slice(0, 5).map(p => ({ ...p, y, t })))).sort((a, b) => b.v - a.v).slice(0, 12);
    return `<div class="ah-toolbar">${P.bar}</div>${note(`Gezählt wird, was die Spieler nach dem Wechsel in derselben Hauptrunde brachten, in Extra-Kategorien. <b>Picks kennt ESPN nicht.</b> Wo wir sie selbst notiert haben, stehen sie dabei, gewertet werden nur die Spieler. Trades ohne Spieler auf einer Seite, Drei-Team-Trades und rückgängig gemachte Trades zählen mit, bekommen aber keine Bilanz. Aus der Zeit als 5-Keeper-Liga sind die Runden umgerechnet: Der damalige R6 steht hier als R1. Bei Trades für die Zukunft sagt die Zahl wenig aus.${ys.includes(2022) ? ' Für 2021/22 hat ESPN weder Trades noch Adds gespeichert.' : ''}`)}
      ${table('', [['Team', 'Heutiger Teamname', ''], ['Trades', 'Anzahl Trades mit anderen Teams'], ['Gewonnen', 'Trades Spieler gegen Spieler mit mehr Ertrag als die Gegenseite'], ['Trade-Netto', 'Extra-Kategorien bekommen minus abgegeben, nur Spieler gegen Spieler'], ['Adds', 'Spieler vom Waiver oder als Free Agent geholt'], ['Ertrag Adds', 'Extra-Kategorien aller Zugänge mit positivem Beitrag'], ['Bester Zugang', 'Wertvollster Spieler vom Waiver', '']], rows.map(r => `<tr><td>${cell(r.f)}</td>${td(r.n)}${td(`${r.won} von ${r.both}`, r.won / Math.max(1, r.both))}${td(sgn(r.net), r.net, r.net >= 0 ? 'up' : 'down')}${td(r.ad)}${td(fmt(r.pv), r.pv)}<td>${r.best ? `${e(V[r.best.y].player(r.best.id).name)} <small class="muted">${lab(r.best.y)}, ${sgn(r.best.v)}</small>` : '–'}</td></tr>`))}
      ${clear.length ? `<h2 class="group-title">🦊 Einseitigste Trades</h2>${table('', [['Wann', 'Saison und Woche', ''], ['Gewinner', 'Team mit mehr Ertrag', ''], ['bekam', 'Spieler', ''], ['Verlierer', 'Team mit weniger Ertrag', ''], ['bekam', 'Spieler', ''], ['Netto', 'Extra-Kategorien Unterschied']], clear.map(x => `<tr><td>${lab(x.y)} ${x.win.w0 > 1 ? 'W' + x.t.w : 'vor Saison'}</td><td>${inY(x.win.me)}</td><td>${pn(x.y, x.win.got, x.win.gotP)}</td><td>${inY(x.win.other)}</td><td>${pn(x.y, x.win.gave, x.win.gaveP)}</td>${td(sgn(x.win.net), x.win.net, 'strong')}</tr>`))}` : ''}
      ${TR.some(x => x.t.pk) || P.v !== 'alle' ? `<h2 class="group-title">📒 ${P.v === 'alle' ? 'Trades mit notierten Picks' : 'Alle Trades der Saison'}</h2>${table('', [['Wann', 'Datum', ''], ['Team', 'Erstes Team', ''], ['bekam', 'Spieler und Picks', ''], ['Team', 'Zweites Team', ''], ['bekam', 'Spieler und Picks', '']], TR.filter(x => P.v !== 'alle' || (x.t.pk && x.t.ids.some(i => x.t.pk[i].length))).sort((a, b) => b.t.at - a.t.at).map(x => `<tr><td>${x.t.label ? e(x.t.label) : new Date(x.t.at).toLocaleDateString('de-DE', { month: 'short', year: 'numeric', timeZone: 'UTC' })}${x.t.undone ? '<br><small class="muted">rückgängig</small>' : ''}</td>${x.s.slice(0, 2).map(s => `<td>${inY(s.me)}</td><td>${pn(x.y, s.got, s.gotP)}</td>`).join('')}</tr>${x.s.slice(2).map(s => `<tr><td class="muted">dazu</td><td>${inY(s.me)}</td><td>${pn(x.y, s.got, s.gotP)}</td><td></td><td></td></tr>`).join('')}`))}` : ''}
      <div class="ah-recs"><div class="card ah-rec"><h3 title="Zugänge mit dem meisten Ertrag danach">🛒 Beste Waiver-Griffe</h3><table class="table compact"><tbody>${ups.map((p, i) => `<tr><td class="num muted">${i + 1}</td><td>${e(V[p.y].player(p.id).name)} <small class="muted">${lab(p.y)} W${p.w}</small></td><td>${inY(p.t)}</td><td class="num strong">${sgn(p.v)}</td></tr>`).join('')}</tbody></table></div>
      <div class="card ah-rec"><h3 title="Paare mit den meisten gemeinsamen Trades">🤝 Häufigste Trade-Partner</h3><table class="table compact"><tbody>${Object.entries(pair).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => { const [a, b] = k.split('|'); return `<tr><td>${dot(m.fr[a])} ${e(m.fr[a].label)}<br>${dot(m.fr[b])} ${e(m.fr[b].label)}</td><td class="num strong">${n}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="card ah-rec"><h3 title="Spieler, die am häufigsten den Besitzer wechselten">🧳 Wanderpokale</h3><table class="table compact"><tbody>${Object.entries(often).sort((a, b) => b[1].n - a[1].n).slice(0, 10).map(([id, o]) => `<tr><td>${e(V[o.y].player(id).name)}</td><td class="num strong">${o.n}</td><td class="muted">Trades</td></tr>`).join('')}</tbody></table></div></div>`;
  }

  // ---------- Aufstellung ----------
  function bench(ctx, m, st, V) {
    const P = seasonPick(m, st, 'bkY'), ys = P.v === 'alle' ? m.years : [+P.v];
    const rows = m.list.map(f => { const r = { f, s: 0, b: 0, w: 0, td: 0 }; f.ts.filter(t => ys.includes(t.y) && !t.empty).forEach(t => Object.entries(V[t.y].D).filter(([w]) => +w <= m.seasons[t.y].reg).forEach(([, o]) => { const x = o[t.tid]; if (x) { r.s += x[0]; r.b += x[1]; r.td += x[2]; r.w++; } })); return r.w ? r : null; }).filter(Boolean).sort((a, b) => b.s / b.w - a.s / a.w);
    const best = dayGames({ ...m, years: ys }, V, 4).slice(0, 15);
    return `<div class="ah-toolbar">${P.bar}</div>${note('Wie viele Spiele kamen in die Wertung, und welche blieben auf der Bank? An vollen Tagen passt nicht jeder in die Aufstellung, ein paar Bankspiele hat also jeder. Verletztenplätze zählen nicht mit. Nur Hauptrunde.')}
      ${table('', [['Team', 'Heutiger Teamname', ''], ['Spiele / Woche', 'Gewertete Spiele pro Woche'], ['Bank / Woche', 'Spiele pro Woche, die auf der Bank verfielen'], ['Genutzt', 'Anteil der Spiele, die gewertet wurden'], ['🎩', 'Triple-Doubles in der Aufstellung']], rows.map(r => `<tr><td>${cell(r.f)}</td>${td(fmt(r.s / r.w), r.s / r.w, 'strong')}${td(fmt(r.b / r.w), r.b / r.w)}${td(p1(r.s / Math.max(1, r.s + r.b)), r.s / Math.max(1, r.s + r.b))}${td(r.td)}</tr>`))}
      <h2 class="group-title">🪑 Beste Spiele auf der Bank</h2>
      ${table('', [['#', 'Rang'], ['Spieler', 'Spieler auf der Bank', ''], ['Stats', 'Statline des Spiels', 'hx-line'], ['Team', 'Team, das ihn draußen ließ', ''], ['Wann', 'Saison und Woche', '']], best.map((s, i) => `<tr>${td(i + 1)}<td class="strong">${e(s.p.name)}</td><td>${lineTxt(s.r)}</td><td>${inY(s.t)}</td><td class="muted">${lab(s.y)} W${s.w}</td></tr>`))}`;
  }

  // ---------- Seite ----------
  const TABS = [
    { id: 'overview', label: '🏛️ Übersicht', fn: overview, mount: overviewMount },
    { id: 'alltime', label: '🏆 Ewige Tabelle', fn: alltime },
    { id: 'records', label: '📊 Rekorde', fn: records, lu: true },
    { id: 'shame', label: '🤡 Hall of Shame', fn: shame },
    { id: 'profile', label: '📈 Kategorien', fn: profile },
    { id: 'h2h', label: '⚔️ H2H', fn: h2h },
    { id: 'whatif', label: '🔀 Was wäre wenn', fn: whatif },
    { id: 'draft', label: '📋 Draft', fn: draft, lu: true },
    { id: 'moves', label: '🔄 Trades & Waiver', fn: moves, lu: true },
    { id: 'bench', label: '🪑 Aufstellung', fn: bench, lu: true },
  ];
  const state = ctx => ctx.store.getJSON('history', {}) || {};
  const tabOf = ctx => { const want = (ctx.params || [])[0] || state(ctx).tab; return TABS.find(t => t.id === want) || TABS[0]; };
  async function render(ctx) {
    N().init(ctx.data);
    const m = model(ctx); if (!m || !m.years.length) return ctx.ui.empty('Noch keine Historie', 'Das Archiv kommt mit dem nächsten Abruf (mittwochs).', '🏛️');
    const tab = tabOf(ctx), st = state(ctx);
    let body;
    if (tab.lu) {
      const L = (await MFHFB.data.load(ctx.league, ['?history-lineups'])).HISTORY_LINEUPS;
      body = L ? await tab.fn(ctx, m, st, values(m, L)) : ctx.ui.empty('Aufstellungen fehlen', 'Sie kommen mit dem nächsten Archiv-Abruf (mittwochs).', '🏛️');
    } else body = tab.fn(ctx, m, st);
    return `<div class="page-head"><h1 class="page-title display">🏛️ League History</h1>
      <div class="page-sub">ESPN-Archiv ${lab(m.years[0])} bis ${lab(m.years[m.years.length - 1])}${m.liveY ? ' (läuft)' : ''}</div></div>
      <div class="ah-tabs seg" role="tablist">${TABS.map(t => `<button type="button" class="seg-btn${t === tab ? ' active' : ''}" data-htab="${t.id}">${t.label}</button>`).join('')}</div><div class="ah-body">${body}</div>`;
  }
  function mount(root, ctx) {
    const m = model(ctx); if (!m) return;
    const save = patch => { ctx.store.setJSON('history', { ...state(ctx), ...patch }); ctx.refresh(); };
    root.querySelectorAll('[data-htab]').forEach(b => b.addEventListener('click', () => { if (ctx.params.length) { ctx.params = []; window.history.replaceState(null, '', ctx.href('leaguehistory')); } save({ tab: b.dataset.htab }); }));
    root.querySelectorAll('[data-hx]').forEach(b => b.addEventListener('click', () => { const i = b.dataset.hx.indexOf(':'); save({ [b.dataset.hx.slice(0, i)]: b.dataset.hx.slice(i + 1) }); }));
    root.querySelectorAll('[data-hxsel]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.hxsel, s = (state(ctx).sel || []).map(String); save({ sel: s.includes(id) ? s.filter(x => x !== id) : [...s, id].slice(-3) }); }));
    const tab = tabOf(ctx); if (tab.mount) tab.mount(root, ctx, m, state(ctx));
    if (MFHFB.nflArchive && tab.id !== 'wrapped') MFHFB.nflArchive.annotate(root); // Erklärungen auch per Tippen
  }
  MFHFB.pages.register({
    id: 'leaguehistory', section: 'league', label: 'League History', icon: '🏛️', applies: { sport: ['nba'] }, when: l => !!l.historyArchive,
    data: ['teams', '?rosters-live', 'history-archive', '?trade-history', '?history-trades'], title: () => 'League History', render, mount,
  });
  return { CATS, CNAME, model, values, trades, tradeNet, pickTxt, adds, pickups, draftOf, dayGames, careerRow, hair, swap, beats, catFmt, lineTxt, tally, pct, rec, lab, keyOfYear, TABS, render };
})();
