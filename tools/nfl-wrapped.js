// ============================================================
//  Season Wrapped (League History → 🎁 Wrapped), 28.12.2026
// ============================================================
//  Saisonrückblick je Team als Karten, dazu „Alle Saisons“ über die ganze Liga-Geschichte.
//  Vorbilder: Sleepers Wrapped (Aufbau der Karten) und Dynasty Daddys Fantasy Wrapped
//  (NFL-Stack, Glücksbringer, Trades, Liga-Momente). Gilt für jede NFL-Liga mit Archiv.
//
//  Daten:  HISTORY_ARCHIVE (Spiele, Draft, Transaktionen) + HISTORY_LINEUPS (komplette Aufstellungen,
//          laufende Saison unter live) aus denselben Archiv-Workflows. Wird erst beim Öffnen des Reiters geladen.
//  Regeln: Saisonkarten zählen die Hauptrunde (Bilanz, Punkte, Glück, MVP). Der direkte Vergleich und
//          „Alle Saisons“ zählen Playoffs mit, Platzierungsspiele nirgends. Steht so auch auf den Karten.
//  Link:   #/<liga>/leaguehistory/wrapped/<jahr|alle>/<team-id>
//  Prüfen: node scripts/check-wrapped.js
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.nflWrapped = (function () {
  const AR = MFHFB.nflArchive;
  const CLOSE = 10, BLOWOUT = 50;
  const POSN = ['QB', 'RB', 'WR', 'TE', 'K', 'D/ST'];
  const FLEXPOS = { 23: ['RB', 'WR', 'TE'], 7: ['QB', 'RB', 'WR', 'TE'], 3: ['RB', 'WR'], 5: ['WR', 'TE'] };
  const ESPN_NFL = { 1: 'ATL', 2: 'BUF', 3: 'CHI', 4: 'CIN', 5: 'CLE', 6: 'DAL', 7: 'DEN', 8: 'DET', 9: 'GB', 10: 'TEN', 11: 'IND', 12: 'KC', 13: 'LV', 14: 'LAR', 15: 'MIA', 16: 'MIN', 17: 'NE', 18: 'NO', 19: 'NYG', 20: 'NYJ', 21: 'PHI', 22: 'ARI', 23: 'PIT', 24: 'LAC', 25: 'SF', 26: 'SEA', 27: 'TB', 28: 'WSH', 29: 'CAR', 30: 'JAX', 33: 'BAL', 34: 'HOU' };
  const FILES = ['?history-lineups', '?trades', '?trades-auto', '?rosters-live', '?player-stats', '?sport:trade-values'];

  // ---------- Kleine Helfer ----------
  const sum = a => a.reduce((x, y) => x + y, 0), avg = a => (a.length ? sum(a) / a.length : 0);
  const sd = a => { const m = avg(a); return a.length < 2 ? 0 : Math.sqrt(sum(a.map(x => (x - m) ** 2)) / (a.length - 1)); };
  const max = (a, f) => a.reduce((b, x) => (b == null || f(x) > f(b) ? x : b), null), min = (a, f) => max(a, x => -f(x));
  const de = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d + 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const plus = (x, d = 1) => (x >= 0 ? '+' : '−') + de(Math.abs(x), d);
  const rec = r => [r.w, r.l, ...(r.t ? [r.t] : [])].join('\u2060-\u2060'); // Wortverbinder: Bilanz bricht nicht um
  const pct = r => (r.w + r.t / 2) / Math.max(1, r.w + r.l + r.t);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const mal = n => (n === 0 ? 'nie' : n === 1 ? 'einmal' : n === 2 ? 'zweimal' : n === 3 ? 'dreimal' : `${n}-mal`);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const add = (o, k, v) => { o[k] = (o[k] || 0) + v; };
  const kindOf = g => (g[5] === 'NONE' ? 'reg' : g[5] === 'WINNERS_BRACKET' ? 'po' : 'cons');
  const list = flat => { const o = []; for (let i = 0; i < (flat || []).length; i += 2) o.push({ id: flat[i], pts: flat[i + 1] }); return o; };
  const rankOf = (rows, val, me) => 1 + rows.filter(r => val(r) > val(me) + 1e-9).length;
  const last = n => { const p = String(n).replace(/ (Jr\.?|Sr\.?|II|III|IV|V)$/, '').split(' '); return / D\/ST$/.test(n) ? n : p.slice(1).join(' ') || n; };

  // ---------- Modell einer Saison ----------
  const cache = new WeakMap();
  function base(ctx, m) {
    const { data } = ctx, L = data.HISTORY_LINEUPS;
    if (!L) return null;
    if (cache.has(L)) return cache.get(L);
    const A = m.A, S = y => A.seasons[y] || (L.live || {})[y];
    const years = [...new Set([...Object.keys(A.seasons), ...Object.keys(L.live || {})])].map(Number).filter(y => S(y) && L.seasons[y]).sort((a, b) => a - b);
    const B = { m, L, years, S, seasons: {}, data, league: ctx.league };
    years.forEach(y => { B.seasons[y] = season(B, y); });
    cache.set(L, B);
    return B;
  }
  // Name, Emoji und Hub-ID eines Managers (Franchise über alle Teamnamen hinweg)
  function franchise(B, id, y) {
    const f = B.m.mgr[id] || {}, S = y && B.S(y), t = S && S.teams.find(x => x.owner === id);
    return { id, hub: f.cur || null, active: !!f.active, emoji: f.emoji || '🏈', label: f.label || (t && t.name) || '?', name: (t && t.name) || f.label || '?' };
  }
  const isSleeper = (B, S) => !S.source && /Sleeper/.test(B.m.A.source || '');
  const slotList = S => Object.entries(S.settings.slots || {}).flatMap(([s, n]) => (['20', '21'].includes(s) ? [] : Array(n).fill(+s)));
  const FIX = { 0: 'QB', 2: 'RB', 4: 'WR', 6: 'TE', 17: 'K', 16: 'D/ST' };
  function bestLineup(B, y, ps) {
    const S = B.S(y), slots = slotList(S), used = new Set(); let t = 0;
    slots.sort((a, b) => (FLEXPOS[a] || [0]).length - (FLEXPOS[b] || [0]).length).forEach(s => {
      const ok = FLEXPOS[s] || [FIX[s]];
      const b = max(ps.filter(p => !used.has(p) && ok.includes(p.pos)), p => p.pts);
      if (b) { used.add(b); t += b.pts; }
    });
    return t;
  }

  function season(B, y) {
    const S = B.S(y), LU = B.L.seasons[y], own = {}; S.teams.forEach(t => { own[t.id] = t; });
    const P = {}; // Spieler dieser Saison
    const player = id => P[id] || (P[id] = (() => {
      const p = LU.p[id] || (S.players || {})[id] || [String(id), 0, ''];
      const nfl = typeof p[2] === 'number' ? ESPN_NFL[p[2]] || '' : p[2] === 'FA' ? '' : p[2];
      const slp = isSleeper(B, S), espn = slp ? p[3] || 0 : Number(id);
      return { id, name: p[0], pos: AR.POS[p[1]] || '?', nfl, espn, sleeper: slp ? id : 0 };
    })());
    const lineup = (w, tid) => { const v = (LU.w[w] || {})[tid]; if (!v) return null; const f = l => list(l).map(x => ({ ...x, pos: player(x.id).pos })); return { start: f(v[0]), bench: f(v[1]) }; };
    const reg = S.settings.regWeeks;
    const T = {};
    S.teams.forEach(t => { T[t.id] = { tid: t.id, t, m: t.owner, f: franchise(B, t.owner, y), games: [], reg: [], po: [] }; });
    S.games.forEach(g => {
      const kind = kindOf(g);
      if (kind === 'cons' || (g[3] === 0 && g[4] === 0) || !T[g[1]] || !T[g[2]] || (kind === 'reg' && g[0] > reg)) return;
      [[1, 2, 3, 4], [2, 1, 4, 3]].forEach(([a, b, pa, pb]) => {
        const r = { y, w: g[0], kind, me: T[g[a]], op: T[g[b]], pf: g[pa], pa: g[pb], d: g[pa] - g[pb], lu: lineup(g[0], g[a]), olu: lineup(g[0], g[b]) };
        r.res = r.d > 0 ? 'w' : r.d < 0 ? 'l' : 't';
        T[g[a]].games.push(r); T[g[a]][kind].push(r);
      });
    });
    const teams = Object.values(T).filter(t => t.reg.length);
    teams.forEach(t => ['games', 'reg', 'po'].forEach(k => t[k].sort((a, b) => a.w - b.w)));
    // Woche für Woche: Rang, All-Play, Median
    const weeks = {}; teams.forEach(t => t.reg.forEach(g => (weeks[g.w] = weeks[g.w] || []).push(g)));
    Object.values(weeks).forEach(l => {
      const s = l.map(g => g.pf).sort((a, b) => a - b), md = (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2;
      l.forEach(g => { g.rank = 1 + l.filter(x => x.pf > g.pf).length; g.n = l.length; g.median = md; g.xw = (l.filter(x => x.pf < g.pf).length + (l.filter(x => x.pf === g.pf).length - 1) / 2) / Math.max(1, l.length - 1); });
    });
    // Kaderbewegungen
    const tx = S.tx || [], adds = {}, trades = tradesOf(B, y, S, T, player);
    tx.forEach(x => { if (/^(FREEAGENT|WAIVER)/.test(x[1])) x[4].forEach(i => { if (i[1] === 'ADD' && T[i[3]]) (adds[i[3]] = adds[i[3]] || []).push({ id: i[0], w: x[3] }); }); });
    // Punkte, die ein Spieler ab einer Woche in der Startelf eines Teams holte (Hauptrunde)
    const startPts = (tid, id, from = 0) => sum(T[tid].reg.filter(g => g.w >= from && g.lu).map(g => (g.lu.start.find(p => String(p.id) === String(id)) || { pts: 0 }).pts));

    teams.forEach(t => {
      const G = t.reg, C = r => G.filter(g => g.res === r).length;
      t.h2h = { w: C('w'), l: C('l'), t: C('t') };
      t.median = S.settings.median ? { w: t.t.mw, l: t.t.ml, t: 0 } : null; // so, wie die Plattform es gezählt hat
      t.rec = t.median ? { w: t.h2h.w + t.median.w, l: t.h2h.l + t.median.l, t: t.h2h.t + t.median.t } : t.h2h;
      t.seed = t.t.seed; t.final = t.t.final;
      t.pf = sum(G.map(g => g.pf)); t.pa = sum(G.map(g => g.pa)); t.xw = sum(G.map(g => g.xw)); t.luck = t.h2h.w + t.h2h.t / 2 - t.xw;
      t.sd = sd(G.map(g => g.pf)); t.best = max(G, g => g.pf); t.worst = min(G, g => g.pf);
      t.close = G.filter(g => Math.abs(g.d) < CLOSE); t.crash = G.filter(g => g.d <= -BLOWOUT); t.smash = G.filter(g => g.d >= BLOWOUT);
      const run = r => { let c = 0, b = 0; G.forEach(g => { c = g.res === r ? c + 1 : 0; b = Math.max(b, c); }); return b; };
      t.winRun = run('w'); t.lossRun = run('l');
      const h = Math.floor(G.length / 2), half = l => ({ w: l.filter(g => g.res === 'w').length, l: l.filter(g => g.res === 'l').length, t: l.filter(g => g.res === 't').length });
      t.h1 = half(G.slice(0, h)); t.h2 = half(G.slice(h));
      // Spieler: Startelf-Punkte, Einsätze, Bank
      t.pl = {}; t.pos = {}; t.nfl = {}; t.left = 0; t.act = 0; t.opt = 0; t.perfect = 0; t.tops = [];
      G.forEach(g => {
        if (!g.lu) return;
        const o = Math.max(g.pf, bestLineup(B, y, [...g.lu.start, ...g.lu.bench])); g.opt = o; t.act += g.pf; t.opt += o; t.left += o - g.pf; if (o - g.pf < 0.06) t.perfect++;
        g.lu.start.forEach(p => { const x = t.pl[p.id] || (t.pl[p.id] = { ...player(p.id), pts: 0, n: 0, games: [] }); x.pts += p.pts; x.n++; x.games.push(g); add(t.pos, p.pos, p.pts); if (x.nfl) add(t.nfl, x.nfl, p.pts); });
        const top = max(g.lu.start, p => p.pts); if (top) t.tops.push({ g, p: player(top.id), pts: top.pts });
      });
      t.lw = G.filter(g => g.lu).length;
      t.players = Object.values(t.pl).sort((a, b) => b.pts - a.pts);
      t.mvp = t.players[0] || null;
      t.adds = adds[t.tid] || []; t.trades = trades.filter(x => x.sides[t.tid]);
      t.moves = t.adds.length + t.trades.length;
      t.eff = t.opt ? t.act / t.opt : 0;
    });
    teams.sort((a, b) => a.seed - b.seed);
    const Y = { y, S, LU, T, teams, player, startPts, trades, weeks, live: !!S.live, n: teams.length, played: Math.max(...Object.keys(weeks).map(Number)), regDone: Math.max(...Object.keys(weeks).map(Number)) >= reg };
    Y.draft = draftOf(Y);
    Y.awards = awards(Y);
    return Y;
  }

  // Trades: aus den Transaktionen. Foodball 2026: aus dem Trade-Ledger des Hubs, denn die Trades vor dem
  // Saisonstart kennt ESPN dort nicht, und nach dem Draft-Reset wurden Kader von Hand nachgebaut.
  function tradesOf(B, y, S, T, player) {
    const LU = B.L.seasons[y];
    if (!isSleeper(B, S) && y >= 2026 && B.data.TRADES && MFHFB.trade && MFHFB.trade.all) {
      const key = MFHFB.nflNames.key, byName = {}, hub = {};
      [S.players || {}, LU.p].forEach(o => Object.entries(o).forEach(([id, p]) => { byName[key(p[0])] = id; }));
      (B.data.LEAGUE_TEAMS || []).forEach(h => { const t = Object.values(T).find(x => x.f.hub === h.id); if (t) hub[h.name] = t.tid; });
      return MFHFB.trade.all(B.data, y).filter(t => t.season === y && t.sides.length === 2).map(t => {
        const [a, b] = t.sides, ta = hub[a.team], tb = hub[b.team]; if (!ta || !tb) return null;
        const it = g => ({ id: byName[key(g)] || null, name: g });
        return { w: t.week || 0, sides: { [ta]: b.gives.map(it), [tb]: a.gives.map(it) } };
      }).filter(Boolean);
    }
    return (S.tx || []).filter(x => x[1] === 'TRADE_ACCEPT').map(x => {
      const sides = {}; x[4].filter(i => i[1] === 'TRADE' && T[i[3]]).forEach(i => { (sides[i[3]] = sides[i[3]] || []).push({ id: String(i[0]).startsWith('pick:') ? null : i[0], name: ((S.players || {})[i[0]] || [player(i[0]).name])[0] }); if (T[i[2]] && !sides[i[2]]) sides[i[2]] = []; });
      return Object.keys(sides).length === 2 ? { w: x[3], sides } : null;
    }).filter(Boolean);
  }
  // Nur Spieler, keine Picks. ESPN verschweigt Picks bei alten Trades, dann steht die Gegenseite leer da.
  const pure = l => l.length > 0 && l.every(i => i.id);
  // Bilanz eines Trades aus Sicht eines Teams: Startelf-Punkte danach, bekommen gegen abgegeben
  function tradeNet(Y, tr, tid) {
    const other = Object.keys(tr.sides).find(x => String(x) !== String(tid)), val = (l, to) => sum(l.map(i => (i.id ? Y.startPts(to, i.id, tr.w ? tr.w + 1 : 0) : 0)));
    const inn = val(tr.sides[tid], tid), out = val(tr.sides[other], other);
    return { tr, other: Y.T[other], got: tr.sides[tid], gave: tr.sides[other], inn, out, net: inn - out, noGot: pure(tr.sides[tid]), noGave: pure(tr.sides[other]) };
  }

  // Draft: gleiche Bewertung wie im Reiter „Draft“ (Punkte gegen den Schnitt der Position in derselben Runde)
  function draftOf(Y) {
    const S = Y.S, D = (S.draft || []).filter(p => !p[4]);
    if (D.length < 10) return null;
    const pts = Object.fromEntries(D.map(p => [p[3], [((S.season || {})[p[3]] || [0])[0] || 0, {}]]));
    const v = AR.pickValues({ seasons: { [Y.y]: { ...S, season: pts } } }, [Y.y]);
    if (!v.length) return null;
    const cls = D.map(p => ({ pk: p[0], rd: p[1], tid: p[2], id: p[3], pts: pts[p[3]][0] })).sort((a, b) => a.pk - b.pk);
    cls.forEach((p, i) => { p.nr = i + 1; p.val = (v.find(x => x.pid === p.id) || {}).val; });
    cls.slice().sort((a, b) => b.pts - a.pts).forEach((p, i) => { p.fin = i + 1; });
    const teams = Y.teams.map(t => { const picks = cls.filter(p => p.tid === t.tid && p.val != null); return { t, picks, val: sum(picks.map(p => p.val)) }; }).filter(x => x.picks.length).sort((a, b) => b.val - a.val);
    const G = ['A+', 'A', 'A−', 'B+', 'B', 'B−', 'C+', 'C', 'C−', 'D+', 'D', 'D−'];
    teams.forEach((x, i) => { x.rank = i + 1; x.grade = i === teams.length - 1 ? 'F' : G[Math.min(G.length - 1, Math.floor(i / Math.max(1, teams.length - 1) * G.length))]; });
    const early = cls.filter(p => p.rd <= 2), ev = cls.filter(p => p.val != null);
    const bust = min(early.filter(p => p.val != null), p => p.val);
    return { cls, teams, steal: max(ev.filter(p => p.rd > 1), p => p.val), bust, best: max(cls, p => p.pts),
      away: bust ? max(cls.filter(p => p.nr > bust.nr && p.nr <= bust.nr + Y.n && Y.player(p.id).pos === Y.player(bust.id).pos), p => p.pts) : null };
  }

  // Jahrbuch: jedes Team bekommt genau einen Titel, und zwar den, der es am stärksten von der Liga abhebt
  const AW = [
    ['😬', 'Nervenbündel', t => t.close.length, t => plural(t.close.length, 'enges Spiel', 'enge Spiele'), t => `${plural(t.close.length, 'Spiel', 'Spiele')} mit weniger als ${CLOSE} Punkten Unterschied. Schlecht für den Blutdruck.`, t => t.close.length > 1],
    ['🔥', 'Lauf seines Lebens', t => t.winRun, t => `${t.winRun} Siege in Folge`, t => `${t.winRun} Siege am Stück, da wollte niemand gegen dieses Team spielen.`, t => t.winRun > 2],
    ['💼', 'Dealmaker', t => t.trades.length, t => plural(t.trades.length, 'Trade', 'Trades'), t => `${plural(t.trades.length, 'Trade', 'Trades')} in einer Saison. Das Telefon stand nie still.`, t => t.trades.length > 1],
    ['🤔', 'Grübler', t => t.left / Math.max(1, t.lw), t => `${de(t.left, 0)} Punkte liegen gelassen`, t => `${de(t.left, 0)} Punkte mehr wären mit der besten Aufstellung drin gewesen.`, t => t.left > 0],
    ['😴', 'Autopilot', t => -t.moves, t => (t.moves ? `Nur ${plural(t.moves, 'Move', 'Moves')}` : 'Kein einziger Move'), t => `${t.moves ? `Nur ${plural(t.moves, 'Kaderbewegung', 'Kaderbewegungen')}` : 'Keine einzige Kaderbewegung'} in der ganzen Saison. Läuft auch so.`, () => true],
    ['🎸', 'Ein-Mann-Show', t => (t.mvp ? t.mvp.pts / Math.max(1, t.act) : 0), t => `${de(t.mvp.pts / t.act * 100, 0)} % von ${last(t.mvp.name)}`, t => `${de(t.mvp.pts / t.act * 100, 0)} % aller Punkte kamen von ${t.mvp.name}.`, t => !!t.mvp],
    ['🌅', 'Spätzünder', t => pct(t.h2) - pct(t.h1), t => `Erst ${rec(t.h1)}, dann ${rec(t.h2)}`, t => `Erste Hälfte ${rec(t.h1)}, zweite Hälfte ${rec(t.h2)}.`, t => pct(t.h2) - pct(t.h1) > 0.2],
    ['🐇', 'Frühstarter', t => pct(t.h1) - pct(t.h2), t => `Erst ${rec(t.h1)}, dann ${rec(t.h2)}`, t => `Stark losgelaufen mit ${rec(t.h1)}, danach ${rec(t.h2)}.`, t => pct(t.h1) - pct(t.h2) > 0.2],
    ['🚪', 'Drehtür', t => t.players.length, t => `${t.players.length} verschiedene Starter`, t => `${t.players.length} verschiedene Spieler standen in der Startelf.`, () => true],
    ['🎢', 'Achterbahn', t => t.sd, t => `${de(t.worst.pf, 0)} bis ${de(t.best.pf, 0)} Punkte`, t => `Alles dabei: von ${de(t.worst.pf)} bis ${de(t.best.pf)} Punkte.`, () => true],
    ['⏱️', 'Metronom', t => -t.sd, t => `±${de(t.sd)} Punkte Schwankung`, t => `Woche für Woche fast gleich: nur ±${de(t.sd)} Punkte Schwankung.`, () => true],
    ['🤕', 'Crashtest-Dummy', t => t.crash.length, t => plural(t.crash.length, 'Klatsche', 'Klatschen'), t => `${plural(t.crash.length, 'Niederlage', 'Niederlagen')} mit ${BLOWOUT} oder mehr Punkten Rückstand.`, t => t.crash.length > 0],
    ['🔨', 'Abrissbirne', t => t.smash.length, t => plural(t.smash.length, 'Kantersieg', 'Kantersiege'), t => `${plural(t.smash.length, 'Sieg', 'Siege')} mit ${BLOWOUT} oder mehr Punkten Vorsprung.`, t => t.smash.length > 0],
    ['📉', 'Freier Fall', t => t.lossRun, t => `${t.lossRun} Pleiten in Folge`, t => `${t.lossRun} Niederlagen am Stück. Tief durchatmen.`, t => t.lossRun > 2],
    ['🍀', 'Glückspilz', t => t.luck, t => `${plus(t.luck)} Siege durch Glück`, t => `Die Punkte hätten für ${de(t.xw)} Siege gereicht, geworden sind es ${t.h2h.w}.`, t => t.luck > 0.5],
    ['🌧️', 'Pechvogel', t => -t.luck, t => `${plus(t.luck)} Siege durch Pech`, t => `Die Punkte hätten für ${de(t.xw)} Siege gereicht, geworden sind es nur ${t.h2h.w}.`, t => t.luck < -0.5],
    ['🚀', 'Punktemaschine', t => t.pf, t => `${de(t.pf / t.reg.length)} Punkte im Schnitt`, t => `${de(t.pf / t.reg.length)} Punkte pro Woche, das war Offensive pur.`, () => true],
    ['🎯', 'Zielscheibe', t => t.pa, t => `${de(t.pa / t.reg.length)} Gegenpunkte im Schnitt`, t => `Die Gegner holten im Schnitt ${de(t.pa / t.reg.length)} Punkte. Alle hatten ihren besten Tag gegen dieses Team.`, () => true],
    ['🧠', 'Aufstellungs-Profi', t => t.eff, t => `${de(t.eff * 100)} % Effizienz`, t => `${de(t.eff * 100)} % der möglichen Punkte aufgestellt.`, t => t.eff > 0],
    ['🛒', 'Schnäppchenjäger', t => t.adds.length, t => plural(t.adds.length, 'Waiver-Move', 'Waiver-Moves'), t => `${plural(t.adds.length, 'Spieler', 'Spieler')} vom Waiver geholt.`, t => t.adds.length > 3],
    ['🌱', 'Aufbaujahr', t => -t.pf, t => `Bilanz ${rec(t.rec)}`, t => `${rec(t.rec)}. Der nächste Draft wird dafür umso schöner.`, () => true],
    ['🦶', 'Kicker-Flüsterer', t => (t.pos.K || 0), t => `${de(t.pos.K || 0, 0)} Punkte vom Kicker`, t => `${de(t.pos.K || 0, 0)} Punkte kamen vom Kicker. Handwerk hat goldenen Boden.`, t => (t.pos.K || 0) > 0],
  ];
  function awards(Y) {
    const c = [];
    AW.forEach((a, i) => { const v = Y.teams.map(a[2]), m = avg(v), s = sd(v) || 1; Y.teams.forEach((t, k) => { if (a[5](t)) c.push({ t, i, z: (v[k] - m) / s }); }); });
    c.sort((a, b) => b.z - a.z);
    const out = {}, used = new Set();
    c.forEach(x => { if (out[x.t.tid] || used.has(x.i)) return; used.add(x.i); const a = AW[x.i]; out[x.t.tid] = { icon: a[0], name: a[1], short: a[3](x.t), text: a[4](x.t) }; });
    Y.teams.forEach(t => { if (!out[t.tid]) out[t.tid] = { icon: '🏈', name: 'Teamplayer', short: `Bilanz ${rec(t.rec)}`, text: 'Hat die Liga am Laufen gehalten.' }; });
    return out;
  }

  // ---------- Bausteine ----------
  const e = s => MFHFB.ui.esc(s);
  const ini = n => String(n).split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
  function photo(p, cls = '') {
    const dst = p.pos === 'D/ST';
    const abbr = String(p.nfl || '').toLowerCase();
    const src = dst ? (abbr ? `https://a.espncdn.com/combiner/i?img=/i/teamlogos/nfl/500/${abbr}.png&w=160&h=160` : '')
      : p.espn > 0 ? `https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/${p.espn}.png&w=220&h=160`
        : p.sleeper ? `https://sleepercdn.com/content/nfl/players/thumb/${encodeURIComponent(p.sleeper)}.jpg` : '';
    return `<span class="wr-ph ${dst ? 'dst ' : ''}${cls}"><i>${e(dst ? p.nfl : ini(p.name))}</i>${src ? `<img src="${e(src)}" alt="" loading="lazy" crossorigin="anonymous">` : ''}</span>`;
  }
  const ava = (f, cls = '') => `<span class="wr-av ${cls}" aria-hidden="true">${e(f.emoji)}</span>`;
  const meta = p => [p.pos, p.nfl].filter(Boolean).join(' · ');
  const card = (cls, share, kicker, title, body, foot = '') => `<section class="wr-card ${cls}" data-share="${e(share)}" data-share-width="460">
    <div class="wr-kick">${kicker}</div><h2 class="wr-h">${title}</h2>${body}${foot ? `<p class="wr-foot">${foot}</p>` : ''}</section>`;
  const tiles = l => `<div class="wr-tiles">${l.map(([v, t]) => `<div><b>${v}</b><small>${t}</small></div>`).join('')}</div>`;
  const row = (left, tag, name, sub, val, note, cls = '', on = false) => `<div class="wr-row${on ? ' on' : ''}">${left}<div class="wr-mid">${tag ? `<small class="wr-tag ${cls}">${tag}</small>` : ''}<b>${name}</b>${sub ? `<small>${sub}</small>` : ''}</div><div class="wr-val"><b class="${cls}">${val}</b>${note ? `<small>${note}</small>` : ''}</div></div>`;
  const ranks = (l, n) => `<div class="wr-ranks">${l.map(([name, r, note]) => `<div title="${e(note || '')}"><span>${name}</span><i><u class="${r > n / 2 ? 'low' : ''}" style="width:${Math.round((n - r + 1) / n * 100)}%"></u></i><b>${r}.</b></div>`).join('')}</div>`;
  const wk = g => (g.kind === 'po' ? `Playoffs W${g.w}` : `Woche ${g.w}`);

  // ---------- Saisonkarten ----------
  function cHero(Y, t) {
    const top = t.players.slice(0, 5), o = [3, 1, 0, 2, 4].map(i => top[i]).filter(Boolean), aw = Y.awards[t.tid], n = Y.n;
    const fin = t.final === 1 ? ' · 🏆 Champion' : t.final ? ` · Endplatz ${t.final}` : '';
    return card('c-cyan wr-hero', `${t.f.name} · Season Wrapped ${Y.y}`, `${Y.y} Season Wrapped${Y.regDone ? '' : ` · Stand Woche ${Y.played}`}`, `${rec(t.rec)} und Platz ${t.seed}`, `
      <div class="wr-who">${ava(t.f)}<div><b>${e(t.f.name)}</b><small>Hauptrunde${t.median ? `, davon ${rec(t.h2h)} im Duell und ${rec(t.median)} gegen den Median` : ''}${fin}</small></div></div>
      <div class="wr-five">${o.map(p => photo(p, p === top[0] ? 'big' : top.indexOf(p) < 3 ? 'mid' : '')).join('')}</div>
      <div class="wr-type"><span class="wr-emo" aria-hidden="true">${aw.icon}</span><small>Saison-Typ</small><b>${aw.name}</b><p>${e(aw.text)}</p></div>
      ${tiles([[de(t.pf, 0), 'Punkte'], [de(t.best.pf), `Bestwert · Woche ${t.best.w}`], [t.winRun, 'Siege in Folge']])}
      <div class="wr-sub">Rang von ${n}</div>
      ${ranks([['Punkte', rankOf(Y.teams, x => x.pf, t), 'Meiste Punkte der Hauptrunde'], ['Glück', rankOf(Y.teams, x => x.luck, t), 'Echte Siege minus erwartete Siege'], ['Konstanz', rankOf(Y.teams, x => -x.sd, t), 'Kleinste Schwankung der Wochenpunkte'], ['Aufstellung', rankOf(Y.teams, x => x.eff, t), 'Punkte im Verhältnis zur bestmöglichen Aufstellung'], ['Kaderbewegungen', rankOf(Y.teams, x => x.moves, t), 'Waiver und Trades']], n)}`,
    `Nach Punkten verdient: ${de(t.xw)} Siege${t.median ? ' im Duell' : ''}. Geholt: ${t.h2h.w}.`);
  }
  function cCourse(Y, t) {
    const G = t.games, hi = Math.max(...G.map(g => Math.max(g.pf, g.pa))), tops = t.reg.filter(g => g.rank === 1).length, lows = t.reg.filter(g => g.rank === g.n).length;
    const title = tops ? `${cap(mal(tops))} das beste Team der Woche` : `Beste Woche: Platz ${min(t.reg, g => g.rank).rank} von ${t.reg[0].n}`;
    const po = t.po, poTxt = po.length ? `<div class="wr-sub">Playoffs</div>${po.map(g => row(ava(g.op.f, 's'), g.res === 'w' ? 'Weiter' : 'Verloren', e(g.op.f.name), `Woche ${g.w}`, `${de(g.pf, 2)}`, `zu ${de(g.pa, 2)}`, g.res === 'w' ? 'up' : 'down')).join('')}` : '';
    return card('c-blue', `${t.f.name} · Saisonverlauf ${Y.y}`, 'Woche für Woche', title, `
      <div class="wr-bars" style="--n:${G.length}">${G.map(g => `<div class="${g.res}${g.kind === 'po' ? ' po' : ''}" title="Woche ${g.w}: ${de(g.pf, 2)} zu ${de(g.pa, 2)} gegen ${e(g.op.f.name)}"><span><small>${de(g.pf, 0)}</small><i style="height:${Math.round(g.pf / hi * 110)}px"></i><u style="bottom:${Math.round(g.pa / hi * 110)}px"></u></span><em>${g.w}</em></div>`).join('')}</div>
      <div class="wr-leg"><span class="w">Sieg</span><span class="l">Niederlage</span><span class="o">Punkte des Gegners</span></div>${poTxt}`,
    `${cap(mal(tops))} Wochenbester, ${mal(lows)} Wochenletzter.`);
  }
  function cTops(Y, t) {
    if (!t.tops.length) return '';
    const c = {}; t.tops.forEach(x => add(c, x.p.id, 1)); const id = max(Object.keys(c), k => c[k] * 1000 + (t.pl[k] || { pts: 0 }).pts), hi = max(t.tops, x => x.pts);
    return card('c-orange', `${t.f.name} · Topscorer ${Y.y}`, 'Topscorer jeder Woche', `${e(last(Y.player(id).name))} führte das Team ${mal(c[id])} an`, `
      <div class="wr-grid4">${t.tops.map(x => `<div title="${e(x.p.name)}">${photo(x.p, x.g.res === 'w' ? 'win' : 'loss')}<b class="${x === hi ? 'hot' : ''}">${de(x.pts)}</b><small>${e(last(x.p.name))}</small><small>Woche ${x.g.w}</small></div>`).join('')}</div>`, 'Grüner Ring: gewonnen. Roter Ring: verloren.');
  }
  function cMvps(Y, t) {
    const l = Y.teams.filter(x => x.mvp).map(x => ({ t: x, p: x.mvp })).sort((a, b) => b.p.pts - a.p.pts), hi = l[0].p.pts, r = l.findIndex(x => x.t === t) + 1;
    return card('c-lime', `MVP jedes Teams ${Y.y}`, 'Der MVP jedes Teams', `${e(last(t.mvp.name))} ist MVP Nummer ${r} von ${l.length}`, `<div class="wr-mvps">${l.map((x, i) => `<div class="${x.t === t ? 'on' : ''}"><u style="width:${Math.round(x.p.pts / hi * 92)}%"></u><strong>${i + 1}</strong>${photo(x.p, 'xs')}<div><b>${e(x.p.name)}</b><small>${e(x.t.f.name)} · ${x.p.pos}</small></div><em>${de(x.p.pts)}</em></div>`).join('')}</div>`, 'Punkte in der Startelf des Teams, Hauptrunde.');
  }
  function closeRows(l, year) {
    return l.map(g => row(ava(g.op.f, 's'), `${g.res === 'w' ? 'Gerade so' : g.res === 'l' ? 'Herzschmerz' : 'Unentschieden'} · ${year ? g.y + ' ' : ''}${wk(g)}`, e(g.op.f.name), '', g.res === 't' ? 'Remis' : `${g.res === 'w' ? '+' : '−'}${de(Math.abs(g.d), 2)}`, `${de(g.pf, 2)} zu ${de(g.pa, 2)}`, g.res === 'l' ? 'down' : 'up')).join('');
  }
  const duel = (g, kick) => `<div class="wr-duel"><small>${kick}</small><div>${[[g.me, g.pf], [g.op, g.pa]].map(([x, p], i) => `<div class="${i ? 'lose' : ''}">${ava(x.f, 'l')}<b>${e(x.f.name)}</b><strong>${de(p, 2)}</strong></div>`).join(`<div class="wr-by"><small>Vorsprung</small><b>${de(Math.abs(g.d), 2)}</b></div>`)}</div></div>`;
  function cClose(Y, t) {
    const all = Y.teams.flatMap(x => x.reg.filter(g => g.res === 'w')), c = min(all, g => g.d), l = t.close.slice().sort((a, b) => Math.abs(a.d) - Math.abs(b.d));
    const r = { w: l.filter(g => g.res === 'w').length, l: l.filter(g => g.res === 'l').length, t: l.filter(g => g.res === 't').length }, near = min(t.reg, g => Math.abs(g.d));
    const mine = c.me === t || c.op === t;
    return card('c-pink', `${t.f.name} · Enge Spiele ${Y.y}`, 'Bis zur letzten Sekunde', l.length ? `${rec(r)} in engen Spielen` : 'Kein einziges enges Spiel', `${duel(c, `Engstes Spiel der Liga · Woche ${c.w}`)}
      <div class="wr-sub">${l.length ? `Entschieden mit weniger als ${CLOSE} Punkten` : 'Das engste Spiel'}</div>${closeRows(l.length ? l.slice(0, 6) : [near])}`,
    mine ? `Das engste Spiel der Saison, und ${c.me === t ? 'es ging gut aus' : 'es ging schief'}.` : l.length > 6 ? `Und ${l.length - 6} weitere.` : '');
  }
  function podium(l, t, year) {
    const it = (x, i) => `<div class="p${i + 1}"><span class="wr-crown">${['🥇', '🥈', '🥉'][i]}</span>${ava(x.me.f, i ? '' : 'l')}<b class="${x.me.m === t ? 'me' : ''}">${e(x.me.f.name)}</b><strong>${de(x.pf, 2)}</strong><small>${year ? `${x.y} W${x.w}` : wk(x)}</small><i>${i + 1}</i></div>`;
    return `<div class="wr-pod">${[1, 0, 2].filter(i => l[i]).map(i => it(l[i], i)).join('')}</div>${l.slice(3).map((x, i) => row(ava(x.me.f, 's'), `Platz ${i + 4} · ${year ? x.y + ' ' : ''}${wk(x)}`, e(x.me.f.name), '', de(x.pf, 2), 'Punkte', '', x.me.m === t)).join('')}`;
  }
  function cScores(Y, t) {
    const l = Y.teams.flatMap(x => x.reg).sort((a, b) => b.pf - a.pf), five = l.slice(0, 5), n = five.filter(g => g.me === t).length;
    return card('c-orange', `Höchste Scores ${Y.y}`, 'Höchste Scores der Saison', `${e(l[0].me.f.name)} holt ${de(l[0].pf, 2)} in Woche ${l[0].w}`, podium(five, t.m), n ? `${n === 1 ? 'Einer davon ist' : `${n} davon sind`} von ${e(t.f.name)}.` : `Bester Wert von ${e(t.f.name)}: Platz ${l.indexOf(t.best) + 1} der Saison.`);
  }
  // Direkter Vergleich über alle Saisons bis einschließlich y, mit Playoffs
  function versus(B, id, y) {
    const o = {}, all = [];
    B.years.filter(x => x <= y).forEach(x => B.seasons[x].teams.filter(t => t.m === id).forEach(t => t.games.forEach(g => { all.push(g); const r = o[g.op.m] || (o[g.op.m] = { id: g.op.m, w: 0, l: 0, t: 0, d: 0 }); r[g.res]++; r.d += g.d; })));
    return { list: Object.values(o), all, tot: { w: all.filter(g => g.res === 'w').length, l: all.filter(g => g.res === 'l').length, t: all.filter(g => g.res === 't').length } };
  }
  function cVersus(B, id, y, onlyActive) {
    const V = versus(B, id, y), f = r => franchise(B, r.id);
    const l = V.list.map(r => ({ ...r, f: f(r), p: pct(r) })).filter(r => !onlyActive || r.f.active);
    const g = (cls, name, icon, a) => (a.length ? `<div class="wr-own ${cls}"><span class="wr-emo" aria-hidden="true">${icon}</span><small>${name}</small><div class="wr-grid4">${a.map(r => `<div>${ava(r.f)}<small class="nm">${e(r.f.label)}</small><b>${rec(r)}</b></div>`).join('')}</div></div>` : '');
    const F = B.years.find(x => B.seasons[x].teams.some(t => t.m === id));
    return card('c-pink', `${franchise(B, id).label} · Direkter Vergleich`, F < y ? `Alle Duelle seit ${F}` : `Alle Duelle ${F}`, `${rec(V.tot)} gegen den Rest der Liga`, `
      ${g('own', 'Im Griff', '👑', l.filter(r => r.p > 0.5).sort((a, b) => b.p - a.p || b.w - a.w))}${g('even', 'Ausgeglichen', '🤝', l.filter(r => r.p === 0.5))}${g('they', 'Angstgegner', '😭', l.filter(r => r.p < 0.5).sort((a, b) => a.p - b.p || b.l - a.l))}`,
    `Mit Playoffs, ohne Platzierungsspiele${B.S(y).settings.median ? ' und ohne Median-Spiele' : ''}.${onlyActive && V.list.length > l.length ? ' Gezeigt werden nur aktuelle Teams, die Bilanz oben zählt alle Gegner.' : ''}`);
  }
  function cPos(Y, t) {
    const l = POSN.filter(p => Y.teams.some(x => x.pos[p])).map(p => ({ p, v: t.pos[p] || 0, hi: Math.max(...Y.teams.map(x => x.pos[p] || 0)), av: avg(Y.teams.map(x => x.pos[p] || 0)), r: rankOf(Y.teams, x => x.pos[p] || 0, t) }));
    const b = min(l, x => x.r - x.v / 1e5), w = max(l, x => x.r + x.v / 1e5), n = ['QB', 'RB', 'WR', 'TE', 'K', 'D/ST'], full = { QB: 'Quarterback', RB: 'Running Back', WR: 'Receiver', TE: 'Tight End', K: 'Kicker', 'D/ST': 'Defense' };
    return card('c-blue', `${t.f.name} · Positionen ${Y.y}`, 'Stärken und Schwächen', b.r === w.r ? 'Überall gleich stark' : `Stärkste Position: ${full[b.p]}`, `<div class="wr-pos">${l.map(x => `<div><strong class="pos-${n.indexOf(x.p)}">${x.p}</strong><i><u class="${x.r > Y.n / 2 ? 'low' : ''}" style="width:${Math.round(x.v / x.hi * 100)}%"></u><s style="left:${Math.round(x.av / x.hi * 100)}%"></s></i><span><b>${de(x.v, 0)}</b><small>Platz ${x.r}</small></span></div>`).join('')}</div>
      <div class="wr-leg"><span class="o">Schnitt der Liga</span></div>`, b.r === w.r ? '' : `Punkte aus der Startelf. Luft nach oben: ${full[w.p]} (Platz ${w.r} von ${Y.n}).`);
  }
  function moveData(Y, t) {
    const own = new Set((Y.S.draft || []).filter(p => p[2] === t.tid).map(p => String(p[3]))), seen = {};
    t.adds.forEach(a => { const k = String(a.id); if (own.has(k)) return; if (!seen[k] || a.w < seen[k].w) seen[k] = a; });
    const picks = Object.values(seen).map(a => ({ ...a, p: Y.player(a.id), pts: Y.startPts(t.tid, a.id, a.w), n: ((t.pl[a.id] || {}).games || []).filter(g => g.w >= a.w).length })).filter(a => a.pts > 0).sort((a, b) => b.pts - a.pts);
    return { picks, trades: t.trades.map(x => tradeNet(Y, x, t.tid)).sort((a, b) => b.net - a.net) };
  }
  const names = l => e(l.map(i => i.name).slice(0, 3).join(', ') + (l.length > 3 ? ` und ${l.length - 3} mehr` : '')) || 'nichts';
  const tradeRow = (Y, x, tag, cls) => row(ava(x.other.f, 's'), tag, names(x.got), `für ${names(x.gave)} · ${e(x.other.f.name)}`, plus(x.net, 0), x.tr.w ? `ab Woche ${x.tr.w + 1}` : 'vor der Saison', cls);
  function cMoves(Y, t) {
    const M = moveData(Y, t), tr = M.trades, val = tr.filter(x => x.inn || x.out), good = val.filter(x => x.noGave && x.net > 0), poor = val.filter(x => x.noGot && x.net < 0);
    if (!M.picks.length && !val.length) return '';
    const b = good[0], w = poor[poor.length - 1];
    return card('c-lime', `${t.f.name} · Waiver und Trades ${Y.y}`, 'Waiver und Trades', M.picks.length ? `${e(last(M.picks[0].p.name))} war der beste Griff vom Waiver` : `${plural(tr.length, 'Trade', 'Trades')} in dieser Saison`, `
      ${tiles([[t.adds.length, 'Adds'], [t.trades.length, 'Trades'], [de(sum(M.picks.map(p => p.pts)), 0), 'Punkte aus Adds']])}
      ${M.picks.length ? `<div class="wr-sub">Beste Pickups</div>${M.picks.slice(0, 3).map(p => row(photo(p.p, 's'), '', e(p.p.name), `${meta(p.p)} · geholt in Woche ${p.w}`, de(p.pts), plural(p.n, 'Start', 'Starts'))).join('')}` : ''}
      ${b || w ? `<div class="wr-sub">Trades</div>${b ? tradeRow(Y, b, 'Bester Trade', 'up') : ''}${w ? tradeRow(Y, w, 'Teuerster Trade', 'down') : ''}` : ''}`,
    'Gezählt werden Punkte in der Startelf nach dem Wechsel, Hauptrunde. Bester und teuerster Trade nur, wenn die Gegenseite aus Spielern bestand (ohne Draft-Picks).');
  }
  function cDraft(Y, t) {
    const D = Y.draft; if (!D) return '';
    const win = D.teams[0], lose = D.teams[D.teams.length - 1], me = D.teams.find(x => x.t === t), T = p => Y.T[p.tid], P = p => Y.player(p.id);
    const cup = (x, c, g) => `<div class="${c}"><span class="wr-cup">${g}<b>${x.grade}</b></span><b>${e(x.t.f.name)}</b><div>${x.picks.slice().sort((a, b) => (c === 'win' ? b.val - a.val : a.val - b.val)).slice(0, 3).map(p => photo(P(p), 's')).join('')}</div><small>${plus(x.val, 0)} Punkte gegen Erwartung</small></div>`;
    const r = (p, tag, cls, v, note) => (p ? row(photo(P(p), 's'), tag, e(P(p).name), e(T(p).f.name), v, note, cls, T(p) === t) : '');
    const mb = me && max(me.picks, p => p.val);
    return card('c-cyan', `Draft-Zeugnis ${Y.y}`, `Draft-Zeugnis ${Y.y}`, `${e(win.t.f.name)} gewinnt den Draft`, `<div class="wr-cups">${cup(win, 'win', '🏆')}${cup(lose, 'lose', '🚽')}</div>
      ${r(D.steal, 'Steal des Drafts', 'up', `${D.steal.nr}. → ${D.steal.fin}.`, 'gezogen → nach Punkten')}
      ${r(D.bust, 'Bust des Drafts', 'down', `${D.bust.nr}. → ${D.bust.fin}.`, 'gezogen → nach Punkten')}
      ${r(D.best, 'Klassenbester', 'gold', de(D.best.pts), 'Punkte')}
      ${D.away && D.away.pts > D.bust.pts ? row(photo(P(D.away), 's'), 'Der, der durchrutschte', e(P(D.away).name), `${e(T(D.bust).f.name)} nahm ${e(last(P(D.bust).name))}`, plus(D.away.pts - D.bust.pts), 'Punkte mehr', 'down', T(D.bust) === t) : ''}
      ${mb && mb !== D.steal ? r(mb, 'Bester Pick dieses Teams', 'gold', `Pick ${mb.pk}`, `${de(mb.pts)} Punkte`) : ''}`,
    `${me ? `${e(t.f.name)}: Platz ${me.rank} von ${D.teams.length}, Note ${me.grade}. ` : ''}Ohne Keeper. Gemessen am Schnitt der Position in derselben Runde.`);
  }
  // Ausblick: nur für die neueste Saison, mit Trade-Werten und aktuellem Kader
  function cOutlook(B, Y, t) {
    const d = B.data, R = d.ROSTERS_LIVE, V = Object.values(d).find(x => Array.isArray(x) && x[0] && x[0].avg != null && x[0].age != null && x[0].posRank != null);
    if (!R || !V || !t.f.hub || !R[t.f.hub]) return '';
    const key = MFHFB.nflNames.key, val = {}; V.forEach(p => { if (['QB', 'RB', 'WR', 'TE'].includes(p.pos)) val[key(p.name)] = p; });
    const ps = {}, cnt = {}; ((d.PLAYER_SEASON_STATS || {}).players || []).slice().sort((a, b) => b.totalPoints - a.totalPoints).forEach(p => { cnt[p.pos] = (cnt[p.pos] || 0) + 1; ps[key(p.name)] = { pts: p.totalPoints, rk: p.pos + cnt[p.pos] }; });
    const ids = {}; Object.entries(Y.LU.p).forEach(([id, p]) => { ids[key(p[0])] = id; });
    const of = hub => { const l = R[hub].map(p => val[key(p.name)]).filter(Boolean).sort((a, b) => b.avg - a.avg), c = l.slice(0, 9); return { hub, l, tot: sum(l.map(p => p.avg)), age: sum(c.map(p => p.age * p.avg)) / Math.max(1, sum(c.map(p => p.avg))) }; };
    const all = Object.keys(R).map(of).filter(x => x.l.length), me = all.find(x => x.hub === t.f.hub); if (!me) return '';
    const n = all.length, rv = rankOf(all, x => x.tot, me), ra = rankOf(all, x => -x.age, me), rs = rankOf(Y.teams, x => x.pf, t), now = rs <= n / 2, rich = rv <= n / 2, young = ra <= n / 2;
    const [h, txt] = now && rich && young ? ['Das Fenster steht weit offen', 'Stark, wertvoll und jung. Die anderen dürfen sich Sorgen machen.'] : now && rich ? ['Das Fenster ist jetzt', 'Viel Qualität, aber der Kern wird nicht jünger. Jetzt angreifen.'] : now ? ['Ein letzter Anlauf', 'Es funktioniert noch, aber der Kader verliert an Wert. All in oder verkaufen.'] : rich && young ? ['Die Zukunft gehört diesem Team', 'Diese Saison war Anlauf. Der Kader ist jung und wertvoll.'] : rich ? ['Besser als die Tabelle', 'Der Kader ist mehr wert, als die Punkte zeigen.'] : young ? ['Geduld zahlt sich aus', 'Junger Kern, aber es fehlt noch an Substanz. Picks sammeln.'] : ['Zeit für den Umbau', 'Wenig Punkte und ein älterer Kern. Ein Neuanfang könnte helfen.'];
    const OLD = { QB: 34, RB: 27, WR: 29, TE: 30 }, yg = me.l.filter(p => p.age && p.age <= 25).slice(0, 4), old = me.l.filter(p => p.age >= OLD[p.pos]).slice(0, 2);
    const r = p => { const k = key(p.name), s = ps[k], pl = ids[k] ? Y.player(ids[k]) : { name: p.name, pos: p.pos, nfl: p.team, sleeper: p.id }; return row(photo(pl, 's'), '', e(p.name), `${p.pos} · ${e(p.team || '')} · ${Math.floor(p.age)} Jahre`, s ? de(s.pts) : '–', s ? s.rk : 'ohne Punkte'); };
    return card('c-cyan', `${t.f.name} · Ausblick`, 'Der Blick nach vorn', h, `${tiles([[`${rv}.`, `Kaderwert von ${n}`], [`${rs}.`, 'nach Punkten'], [de(me.age), 'Alter des Kerns']])}
      ${yg.length ? `<div class="wr-sub">Junger Kern · ${ra}. jüngster der Liga</div>${yg.map(r).join('')}` : ''}${old.length ? `<div class="wr-sub">Die Uhr tickt</div>${old.map(r).join('')}` : ''}`, `${txt} Werte aus dem Quellen-Mix des Hubs, ohne Draft-Picks.`);
  }
  function cYearbook(Y, t) {
    return card('c-gold', `Jahrbuch ${Y.y}`, 'Das Jahrbuch', `Jahrgang ${Y.y}`, `<div class="wr-book">${Y.teams.slice().sort((a, b) => (b === t) - (a === t)).map(x => { const a = Y.awards[x.tid]; return `<div class="${x === t ? 'on' : ''}"><span>${ava(x.f, 'l')}<i>${a.icon}</i></span><b>${a.name}</b><strong>${e(a.short)}</strong><small>${e(x.f.name)}</small></div>`; }).join('')}</div>`);
  }

  // ---------- Fun Facts & Gun Facts ----------
  const fact = (icon, title, text) => ({ icon, title, text });
  const facts = l => `<div class="wr-facts">${l.filter(Boolean).map(f => `<div><span aria-hidden="true">${f.icon}</span><div><b>${f.title}</b><p>${f.text}</p></div></div>`).join('')}</div>`;
  const nemesis = G => max(G.filter(g => g.olu).flatMap(g => g.olu.start.map(p => ({ g, ...p }))), x => x.pts);
  // Glücksbringer: beste Bilanz mit einem Spieler in der Startelf, verglichen mit den Spielen ohne ihn
  function charm(t) {
    const G = t.reg.filter(g => g.lu), need = Math.max(3, Math.floor(G.length / 4)), R = l => ({ w: l.filter(g => g.res === 'w').length, l: l.filter(g => g.res === 'l').length, t: l.filter(g => g.res === 't').length });
    return max(t.players.filter(p => !['K', 'D/ST'].includes(p.pos) && p.n >= need && G.length - p.n >= 2).map(p => { const a = R(p.games), b = R(G.filter(g => !p.games.includes(g))); return { p, a, b, d: pct(a) - pct(b) }; }).filter(x => x.d > 0), x => x.d + x.p.n / 100);
  }
  // Teuerster Bankfehler: ein einzelner Tausch, der eine Niederlage gedreht hätte, sonst der größte Unterschied
  function benchFail(Y, t) {
    const c = [];
    t.reg.filter(g => g.lu && g.res === 'l').forEach(g => g.lu.bench.forEach(b => {
      const s = min(g.lu.start.filter(x => x.pos === b.pos), x => x.pts); if (s && b.pts > s.pts) c.push({ g, b, s, d: b.pts - s.pts, flip: b.pts - s.pts > -g.d });
    }));
    return max(c, x => (x.flip ? 1000 : 0) + x.d);
  }
  function swapSchedule(Y, t) {
    const oppOf = (x, w) => { const g = x.reg.find(q => q.w === w); return g && g.op; }, sc = (x, w) => (x.reg.find(q => q.w === w) || {}).pf;
    return Y.teams.filter(x => x !== t).map(x => { const r = { x, w: 0, l: 0, t: 0 }; t.reg.forEach(g => { let o = oppOf(x, g.w); if (!o) return; if (o === t) o = x; const v = sc(o, g.w); if (v == null) return; r[g.pf > v ? 'w' : g.pf < v ? 'l' : 't']++; }); return r; });
  }
  function cFacts(Y, t) {
    const pn = id => e(Y.player(id).name), G = t.reg, n = nemesis(G), ch = charm(t), bf = benchFail(Y, t), sw = swapSchedule(Y, t), hi = max(sw, x => pct(x)), lo = min(sw, x => pct(x));
    const st = Object.entries(t.nfl).sort((a, b) => b[1] - a[1])[0], loyal = t.players.filter(p => p.n === t.lw && t.lw === G.length), wins = G.filter(g => g.res === 'w'), loss = G.filter(g => g.res === 'l'), cheap = min(wins, g => g.pf), sad = max(loss, g => g.pf);
    const pr = { w: 0, l: 0, t: 0 }; G.filter(g => g.opt).forEach(g => { pr[g.opt > g.pa ? 'w' : g.opt < g.pa ? 'l' : 't']++; });
    const up = max(wins.filter(g => t.seed - g.op.seed > 2), g => t.seed - g.op.seed), K = t.pos.K || 0, TE = t.pos.TE || 0;
    return card('c-gold wr-wide', `${t.f.name} · Fun Facts ${Y.y}`, 'Fun Facts & Gun Facts', ch ? `Glücksbringer: ${e(ch.p.name)}` : 'Was sonst noch auffiel', facts([
      ch && fact('🧿', 'Glücksbringer', `Mit ${e(ch.p.name)} in der Startelf ${rec(ch.a)}, ohne ${rec(ch.b)}.`),
      n && fact('👹', 'Albtraum-Gegner', `${pn(n.id)} holte in Woche ${n.g.w} für ${e(n.g.op.f.name)} ${de(n.pts)} Punkte gegen dieses Team.`),
      bf && fact('🪑', bf.flip ? 'Der Sieg saß auf der Bank' : 'Bitterste Bank', `Woche ${bf.g.w}: ${pn(bf.b.id)} (${de(bf.b.pts)}) blieb draußen, ${pn(bf.s.id)} (${de(bf.s.pts)}) spielte. ${bf.flip ? `Verloren mit ${de(-bf.g.d, 2)} Punkten Unterschied.` : 'Gereicht hätte es trotzdem nicht.'}`),
      t.lw && fact('🔮', 'Die perfekte Saison', `Immer die beste Aufstellung gewählt: ${rec(pr)} statt ${rec(t.h2h)}${t.lw < G.length ? ` (aus ${t.lw} Wochen)` : ''}. ${t.perfect ? `Perfekt aufgestellt war das Team ${mal(t.perfect)}.` : 'Eine perfekte Woche war nicht dabei.'}`),
      hi && fact('🔀', 'Anderer Spielplan', `Mit den Gegnern von ${e(hi.x.f.name)} wären es ${rec(hi)}, mit denen von ${e(lo.x.f.name)} ${rec(lo)}.`),
      st && fact('🏟️', 'Lieblingsteam', `${de(st[1] / t.act * 100, 0)} % der Punkte kamen von Spielern der ${e(NFL[st[0]] || st[0])}.`),
      loyal.length && fact('🛡️', 'Immer da', `${e(loyal.slice(0, 3).map(p => p.name).join(', '))} ${loyal.length === 1 ? 'stand' : 'standen'} jede Woche in der Startelf.`),
      sad && fact('😭', 'Umsonst geglänzt', `${de(sad.pf, 2)} Punkte in Woche ${sad.w}, Platz ${sad.rank} der Liga, und trotzdem gegen ${e(sad.op.f.name)} verloren.`),
      cheap && fact('🍀', 'Billigster Sieg', `${de(cheap.pf, 2)} Punkte reichten in Woche ${cheap.w} gegen ${e(cheap.op.f.name)}.`),
      up && fact('🪓', 'Favoritenschreck', `Als Nummer ${t.seed} die Nummer ${up.op.seed} geschlagen: ${e(up.op.f.name)} in Woche ${up.w}.`),
      K > TE && TE > 0 && fact('🦶', 'Kick it', `Der Kicker holte mehr Punkte (${de(K, 0)}) als die Tight Ends (${de(TE, 0)}).`),
      fact('🧮', 'Umgerechnet', `${de(t.left, 0)} Punkte auf der Bank vergessen. Das sind ${de(t.left / (t.pf / G.length))} komplette Spieltage.`),
    ]), 'Alles aus der Hauptrunde.');
  }
  const NFL = { ARI: 'Cardinals', ATL: 'Falcons', BAL: 'Ravens', BUF: 'Bills', CAR: 'Panthers', CHI: 'Bears', CIN: 'Bengals', CLE: 'Browns', DAL: 'Cowboys', DEN: 'Broncos', DET: 'Lions', GB: 'Packers', HOU: 'Texans', IND: 'Colts', JAX: 'Jaguars', KC: 'Chiefs', LAC: 'Chargers', LAR: 'Rams', LV: 'Raiders', MIA: 'Dolphins', MIN: 'Vikings', NE: 'Patriots', NO: 'Saints', NYG: 'Giants', NYJ: 'Jets', PHI: 'Eagles', PIT: 'Steelers', SEA: 'Seahawks', SF: '49ers', TB: 'Buccaneers', TEN: 'Titans', WAS: 'Commanders', WSH: 'Commanders' };
  function cLeague(Y, t) {
    const W = Y.teams.flatMap(x => x.reg.filter(g => g.res === 'w')), big = max(W, g => g.d), up = max(W.filter(g => g.me.seed > g.op.seed), g => (g.me.seed - g.op.seed) * 100 + g.d);
    const ad = {}; Y.teams.forEach(x => x.adds.forEach(a => add(ad, a.id, 1))); const mostAdd = max(Object.keys(ad), k => ad[k]);
    const tr = max(Y.trades.flatMap(x => Object.keys(x.sides).map(s => ({ me: Y.T[s], ...tradeNet(Y, x, s) }))).filter(x => x.noGave), x => x.net), lucky = max(Y.teams, x => x.luck), un = min(Y.teams, x => x.luck), busy = max(Y.teams, x => x.moves);
    return card('c-blue', `Liga-Momente ${Y.y}`, 'Das war die Liga', `${de(sum(Y.teams.map(x => x.pf)), 0)} Punkte, ${sum(Y.teams.map(x => x.adds.length))} Adds, ${plural(Y.trades.length, 'Trade', 'Trades')}`, facts([
      fact('💥', 'Höchster Sieg', `${e(big.me.f.name)} schlägt ${e(big.op.f.name)} in Woche ${big.w} mit ${de(big.pf, 2)} zu ${de(big.pa, 2)}.`),
      up && fact('🪓', 'Größte Überraschung', `Nummer ${up.me.seed} ${e(up.me.f.name)} schlägt Nummer ${up.op.seed} ${e(up.op.f.name)} in Woche ${up.w}.`),
      tr && tr.net > 0 && fact('🦊', 'Coup des Jahres', `${e(tr.me.f.name)} holt ${names(tr.got)} von ${e(tr.other.f.name)} für ${names(tr.gave)}: ${plus(tr.net, 0)} Startelf-Punkte.`),
      fact('🍀', 'Glück und Pech', `Am meisten Glück hatte ${e(lucky.f.name)} (${plus(lucky.luck)} Siege), am meisten Pech ${e(un.f.name)} (${plus(un.luck)}).`),
      mostAdd && fact('🧳', 'Wanderpokal', `${e(Y.player(mostAdd).name)} wurde ${mal(ad[mostAdd])} vom Waiver geholt.`),
      busy.moves > 0 && fact('📞', 'Aktivstes Team', `${e(busy.f.name)} mit ${plural(busy.moves, 'Kaderbewegung', 'Kaderbewegungen')}.`),
    ]));
  }

  // ---------- Alle Saisons ----------
  function career(B, id) {
    const ts = B.years.flatMap(y => B.seasons[y].teams.filter(t => t.m === id).map(t => ({ Y: B.seasons[y], t })));
    if (!ts.length) return null;
    const G = ts.flatMap(x => x.t.reg), PO = ts.flatMap(x => x.t.po), c = (l, r) => l.filter(g => g.res === r).length, pl = {};
    // Spieler über Jahre zusammenführen: Name + Position, denn ESPN und Sleeper haben verschiedene IDs
    ts.forEach(({ Y, t }) => t.games.forEach(g => g.lu && g.lu.start.forEach(p => { const q = Y.player(p.id), k = MFHFB.nflNames.key(q.name) + q.pos, x = pl[k] || (pl[k] = { ...q, pts: 0, n: 0, ys: new Set() }); Object.assign(x, { nfl: q.nfl || x.nfl, espn: x.espn || q.espn }); add(x.st = x.st || {}, q.nfl || '', p.pts); x.pts += p.pts; x.n++; x.ys.add(Y.y); if (!x.best || p.pts > x.best.pts) x.best = { pts: p.pts, g }; })));
    let run = 0, best = 0; G.forEach(g => { run = g.res === 'w' ? run + 1 : 0; best = Math.max(best, run); });
    const fin = ts.filter(x => x.t.final);
    return { id, f: franchise(B, id), ts, G, PO, rec: { w: c(G, 'w'), l: c(G, 'l'), t: c(G, 't') }, po: { w: c(PO, 'w'), l: c(PO, 'l'), t: c(PO, 't') }, pf: sum(G.map(g => g.pf)), run: best, luck: sum(ts.map(x => x.t.luck)), sd: avg(ts.map(x => x.t.sd)), left: sum(ts.map(x => x.t.left)), act: sum(ts.map(x => x.t.act)), opt: sum(ts.map(x => x.t.opt)), moves: sum(ts.map(x => x.t.moves)), titles: fin.filter(x => x.t.final === 1).map(x => x.Y.y), players: Object.values(pl).sort((a, b) => b.pts - a.pts), best: max(G, g => g.pf), poApps: ts.filter(x => x.t.seed <= x.Y.S.settings.playoffTeams && x.Y.regDone).length };
  }
  function allCards(B, id) {
    const C = career(B, id), all = [...new Set(B.years.flatMap(y => B.seasons[y].teams.map(t => t.m)))].map(x => career(B, x)), act = all.filter(x => x.f.active), pool = C.f.active ? act : all, n = pool.length;
    const lastY = B.years[B.years.length - 1], top = C.players.slice(0, 5), o = [3, 1, 0, 2, 4].map(i => top[i]).filter(Boolean), nm = e(C.f.label), per = x => x.pf / x.G.length;
    // Weicht von der manuellen Historie ab? Titel vor dem Archiv (Foodball 2018) stehen nur dort
    const old = (B.data.LEAGUE_HISTORY || []).filter(h => h.year < B.years[0] && C.f.active && (h.champion === C.f.label));
    const T = [...old.map(h => h.year), ...C.titles];
    const hero = card('c-cyan wr-hero', `${C.f.label} · Wrapped aller Saisons`, `${C.ts[0].Y.y} bis ${C.ts[C.ts.length - 1].Y.y} · alle Saisons`, T.length ? `${T.length === 1 ? 'Ein Titel' : `${T.length} Titel`}, ${C.rec.w} Siege` : `${C.rec.w} Siege in ${plural(C.ts.length, 'Saison', 'Saisons')}`, `
      <div class="wr-who">${ava(C.f)}<div><b>${nm}</b><small>${rec(C.rec)} in der Hauptrunde, ${rec(C.po)} in den Playoffs${T.length ? ` · 🏆 ${T.join(', ')}` : ''}</small></div></div>
      <div class="wr-five">${o.map(p => photo(p, p === top[0] ? 'big' : top.indexOf(p) < 3 ? 'mid' : '')).join('')}</div>
      ${tiles([[de(C.pf, 0), 'Punkte'], [de(C.best.pf), `Bestwert · ${C.best.y} W${C.best.w}`], [C.run, 'Siege in Folge']])}
      <div class="wr-sub">Rang von ${n}${C.f.active ? ' aktuellen Teams' : ''}</div>
      ${ranks([['Siegquote', rankOf(pool, x => pct(x.rec), C)], ['Punkte pro Spiel', rankOf(pool, per, C)], ['Glück', rankOf(pool, x => x.luck, C)], ['Konstanz', rankOf(pool, x => -x.sd, C)], ['Aufstellung', rankOf(pool, x => x.act / Math.max(1, x.opt), C)], ['Bewegungen pro Saison', rankOf(pool, x => x.moves / x.ts.length, C)]], n)}`, `${plural(C.poApps, 'Playoff-Teilnahme', 'Playoff-Teilnahmen')} in ${plural(C.ts.length, 'Saison', 'Saisons')}.`);
    const line = card('c-gold', `${C.f.label} · Alle Jahre`, 'Alle Jahre auf einen Blick', `Beste Hauptrunde: ${rec(max(C.ts, x => pct(x.t.rec)).t.rec)} im Jahr ${max(C.ts, x => pct(x.t.rec)).Y.y}`, C.ts.slice().reverse().map(({ Y, t }) => { const a = Y.awards[t.tid]; return row(`<span class="wr-yr">${Y.y}</span>`, `${a.icon} ${a.name}`, e(t.f.name), e(a.short), t.final === 1 ? '🏆' : t.final ? `${t.final}.` : '⏳', `${rec(t.rec)} · Platz ${t.seed}`); }).join(''), 'Rechts der Endplatz nach den Playoffs, darunter Bilanz und Platz der Hauptrunde.');
    const L = C.players.slice(0, 8), hi = L[0] ? L[0].pts : 1;
    const legends = L.length ? card('c-lime', `${C.f.label} · Legenden`, 'Die Legenden des Teams', `${e(L[0].name)} ist der beste Spieler der Teamgeschichte`, `<div class="wr-mvps">${L.map((p, i) => `<div class="${i ? '' : 'on'}"><u style="width:${Math.round(p.pts / hi * 88)}%"></u><strong>${i + 1}</strong>${photo(p, 'xs')}<div><b>${e(p.name)}</b><small>${p.pos} · ${plural(p.n, 'Start', 'Starts')} · ${[...p.ys].length > 1 ? `${Math.min(...p.ys)}–${Math.max(...p.ys)}` : [...p.ys][0]}</small></div><em>${de(p.pts, 0)}</em></div>`).join('')}</div>`, 'Punkte in der Startelf, mit Playoffs.') : '';
    const best = B.years.flatMap(y => B.seasons[y].teams.flatMap(t => t.games)).sort((a, b) => b.pf - a.pf), five = best.slice(0, 5), mine = max([...C.G, ...C.PO], g => g.pf);
    const scores = card('c-orange', 'Höchste Scores aller Zeiten', `Rekorde seit ${B.years[0]}`, `${de(five[0].pf, 2)} Punkte sind der Rekord`, podium(five, id, true), `Bestwert von ${nm}: ${de(mine.pf, 2)} (${mine.y} W${mine.w}), Platz ${best.indexOf(mine) + 1} der Liga-Geschichte. Mit Playoffs.`);
    const cl = [...C.G, ...C.PO].filter(g => Math.abs(g.d) < CLOSE).sort((a, b) => Math.abs(a.d) - Math.abs(b.d)), cr = { w: cl.filter(g => g.res === 'w').length, l: cl.filter(g => g.res === 'l').length, t: cl.filter(g => g.res === 't').length };
    const near = cl.length ? card('c-pink', `${C.f.label} · Enge Spiele`, 'Bis zur letzten Sekunde', `${rec(cr)} in engen Spielen`, `<div class="wr-sub">Die fünf engsten</div>${closeRows(cl.slice(0, 5), true)}`, `Weniger als ${CLOSE} Punkte Unterschied, mit Playoffs.`) : '';
    const mv = act.map(c => ({ c, s: max(c.ts.filter(x => x.t.mvp), x => x.t.mvp.pts / x.t.lw) })).filter(x => x.s).sort((a, b) => b.s.t.mvp.pts - a.s.t.mvp.pts), mh = mv.length ? mv[0].s.t.mvp.pts : 1;
    const mvps = mv.length > 1 ? card('c-lime', 'Beste Einzelsaison jedes Teams', 'Beste Einzelsaison jedes Teams', `${e(mv[0].s.t.mvp.name)} ${mv[0].s.Y.y} ist das Maß der Dinge`, `<div class="wr-mvps">${mv.map((x, i) => `<div class="${x.c.id === id ? 'on' : ''}"><u style="width:${Math.round(x.s.t.mvp.pts / mh * 92)}%"></u><strong>${i + 1}</strong>${photo(x.s.t.mvp, 'xs')}<div><b>${e(x.s.t.mvp.name)} ${x.s.Y.y}</b><small>${e(x.c.f.label)} · ${x.s.t.mvp.pos}</small></div><em>${de(x.s.t.mvp.pts)}</em></div>`).join('')}</div>`, 'Punkte in der Startelf, Hauptrunde. Die Saison mit dem besten Schnitt je Team.') : '';
    // Fun Facts über alle Jahre
    const GG = [...C.G, ...C.PO], N = nemesis(GG), np = {}; GG.forEach(g => g.olu && g.olu.start.forEach(p => { const q = B.seasons[g.y].player(p.id), k = MFHFB.nflNames.key(q.name) + q.pos, x = np[k] || (np[k] = { id: p.id, pts: 0, n: 0, y: g.y }); x.pts += p.pts; x.n++; x.y = g.y; x.id = p.id; })); const nt = max(Object.values(np).filter(x => !/^(D\/ST|K)$/.test(B.seasons[x.y].player(x.id).pos)), x => x.pts);
    const loyal = max(C.players.filter(p => !['K', 'D/ST'].includes(p.pos)), p => p.n), wk1 = C.players.filter(p => p.best).reduce((b, p) => (!b || p.best.pts > b.best.pts ? p : b), null), stack = {}; C.players.forEach(p => Object.entries(p.st).forEach(([k, v]) => { if (k) add(stack, k === 'WAS' ? 'WSH' : k, v); })); const st = Object.entries(stack).sort((a, b) => b[1] - a[1])[0];
    const drafts = C.ts.map(x => ({ Y: x.Y, d: x.Y.draft && x.Y.draft.teams.find(q => q.t === x.t) })).filter(x => x.d), picks = drafts.flatMap(x => x.d.picks.map(p => ({ ...p, Y: x.Y }))), bp = max(picks, p => p.val), wp = min(picks, p => p.val);
    const ups = C.ts.flatMap(x => moveData(x.Y, x.t).picks.map(p => ({ ...p, y: x.Y.y }))), pu = max(ups, p => p.pts), trs = C.ts.flatMap(x => moveData(x.Y, x.t).trades.map(q => ({ ...q, y: x.Y.y }))), bt = max(trs.filter(x => x.noGave), x => x.net), part = {}; trs.forEach(x => add(part, x.other.m, 1)); const pt = max(Object.keys(part), k => part[k]);
    const big = max(GG, g => g.d), bad = min(GG, g => g.d), pp = (Y, pid) => e(Y.player(pid).name);
    const ff = card('c-gold wr-wide', `${C.f.label} · Fun Facts aller Saisons`, 'Fun Facts & Gun Facts', loyal ? `${e(loyal.name)} stand ${loyal.n}-mal in der Startelf` : 'Was sonst noch auffiel', facts([
      wk1 && fact('⚡', 'Bestes Einzelspiel', `${e(wk1.name)} mit ${de(wk1.best.pts)} Punkten (${wk1.best.g.y} W${wk1.best.g.w} gegen ${e(wk1.best.g.op.f.name)}).`),
      nt && fact('👹', 'Dauer-Albtraum', `${pp(B.seasons[nt.y], nt.id)} holte ${de(nt.pts, 0)} Punkte in ${plural(nt.n, 'Spiel', 'Spielen')} gegen dieses Team.`),
      N && fact('🎬', 'Schlimmster Auftritt', `${pp(B.seasons[N.g.y], N.id)} legte ${N.g.y} in Woche ${N.g.w} für ${e(N.g.op.f.name)} ${de(N.pts)} Punkte auf.`),
      bp && fact('💎', 'Bester Draft-Pick', `${pp(bp.Y, bp.id)} (${bp.Y.y}, Pick ${bp.pk}): ${plus(bp.val, 0)} Punkte gegen Erwartung.`),
      wp && fact('💀', 'Schlechtester Draft-Pick', `${pp(wp.Y, wp.id)} (${wp.Y.y}, Pick ${wp.pk}): ${plus(wp.val, 0)} Punkte gegen Erwartung.`),
      pu && fact('🛒', 'Bester Waiver-Griff', `${e(pu.p.name)} (${pu.y}, geholt in Woche ${pu.w}): ${de(pu.pts)} Punkte in der Startelf.`),
      bt && bt.net > 0 && fact('🦊', 'Bester Trade', `${bt.y}: ${names(bt.got)} von ${e(bt.other.f.name)} für ${names(bt.gave)}, ${plus(bt.net, 0)} Startelf-Punkte.`),
      pt && fact('🤝', 'Liebster Trade-Partner', `${e(franchise(B, pt).label)} mit ${plural(part[pt], 'Trade', 'Trades')}.`),
      big && big.d > 0 && fact('💥', 'Höchster Sieg', `${de(big.pf, 2)} zu ${de(big.pa, 2)} gegen ${e(big.op.f.name)} (${big.y} W${big.w}).`),
      bad && bad.d < 0 && fact('🤕', 'Höchste Niederlage', `${de(bad.pf, 2)} zu ${de(bad.pa, 2)} gegen ${e(bad.op.f.name)} (${bad.y} W${bad.w}).`),
      st && fact('🏟️', 'Lieblingsteam', `${de(st[1] / sum(C.players.map(p => p.pts)) * 100, 0)} % aller Punkte kamen von Spielern der ${e(NFL[st[0]] || st[0])}.`),
      fact('🧮', 'Umgerechnet', `${de(C.left, 0)} Punkte auf der Bank vergessen. Das sind ${de(C.left / per(C))} komplette Spieltage.`),
    ]), 'Mit Playoffs, nur Waiver, Trades und Bank zählen die Hauptrunde.');
    return [hero, line, cVersus(B, id, lastY, true), legends, scores, near, mvps, ff];
  }

  // ---------- Seite ----------
  const stateOf = ctx => {
    const p = ctx.params || [], s = ctx.store.getJSON('wrapped', {});
    return p[0] === 'wrapped' ? { y: p[1] || s.y, team: p[2] || s.team } : s;
  };
  function resolve(ctx, B) {
    const s = stateOf(ctx), all = s.y === 'alle' && B.years.length > 1, y = all ? 'alle' : B.years.includes(+s.y) ? +s.y : B.years[B.years.length - 1];
    const seen = new Set(), ids = (all ? B.years.slice().reverse() : [y]).flatMap(x => B.seasons[x].teams.map(t => t.m)).filter(x => !seen.has(x) && seen.add(x));
    const fs = ids.map(id => franchise(B, id, all ? null : y)).map(f => ({ ...f, key: f.hub || f.id })).sort((a, b) => b.active - a.active || a.name.localeCompare(b.name, 'de'));
    const mine = ctx.league.myTeam || 'milchreis';
    return { all, y, fs, f: fs.find(f => f.key === s.team) || fs.find(f => f.key === mine) || fs[0] };
  }
  function render(ctx, m) {
    return MFHFB.data.load(ctx.league, ['teams', '?history-archive', ...FILES]).then(more => {
      const c = { ...ctx, data: { ...ctx.data, ...more } }, B = base(c, m), ui = ctx.ui;
      if (!B || !B.years.length) return ui.empty('Noch kein Wrapped', 'Die Aufstellungen kommen mit dem nächsten Archiv-Abruf (mittwochs).', '🎁');
      const R = resolve(ctx, B), { fs, f, y } = R;
      const seg = [...B.years.map(x => [x, x]), ...(B.years.length > 1 ? [['alle', '🌍 Alle Saisons']] : [])].map(([k, l]) => `<button type="button" class="seg-btn${k === y ? ' active' : ''}" data-wry="${k}" aria-pressed="${k === y}">${l}</button>`).join('');
      let cards;
      if (R.all) cards = allCards(B, f.id);
      else {
        const Y = B.seasons[y], t = Y.teams.find(x => x.m === f.id);
        cards = [cHero(Y, t), cCourse(Y, t), cTops(Y, t), t.mvp ? cMvps(Y, t) : '', cClose(Y, t), cScores(Y, t), cVersus(B, f.id, y, false), cPos(Y, t), cMoves(Y, t), cDraft(Y, t), y === B.years[B.years.length - 1] ? cOutlook(B, Y, t) : '', cYearbook(Y, t), cLeague(Y, t), cFacts(Y, t)];
      }
      return `<div class="wr"><div class="wr-ctl"><div class="seg wr-years" role="group" aria-label="Saison">${seg}</div>
        <div class="pick-row" role="group" aria-label="Team">${fs.map(x => `<button type="button" class="pick${x === f ? ' on sel-1' : ''}" data-wrt="${e(x.key)}" aria-pressed="${x === f}">${e(x.emoji)}<span>${e(x.name)}</span></button>`).join('')}</div>
        ${B.years.length === 1 ? `<div class="page-sub">„Alle Saisons“ kommt dazu, sobald eine zweite Saison im Archiv ist.</div>` : ''}</div>
        <div class="wr-cards">${cards.filter(Boolean).join('')}</div></div>`;
    });
  }
  function mount(root, ctx) {
    const go = patch => {
      const cur = root.querySelector('[data-wry].active'), tm = root.querySelector('[data-wrt].on'), s = { y: cur ? cur.dataset.wry : '', team: tm ? tm.dataset.wrt : '', ...patch };
      ctx.store.setJSON('wrapped', s); ctx.params = ['wrapped', s.y, s.team];
      history.replaceState(null, '', ctx.href('leaguehistory', ...ctx.params)); ctx.refresh();
    };
    root.querySelectorAll('[data-wry]').forEach(b => b.addEventListener('click', () => go({ y: b.dataset.wry })));
    root.querySelectorAll('[data-wrt]').forEach(b => b.addEventListener('click', () => go({ team: b.dataset.wrt })));
    // Kein Foto vorhanden: Initialen bleiben stehen
    root.querySelectorAll('.wr-ph img').forEach(i => { const bad = () => i.remove(); i.addEventListener('error', bad); if (i.complete && !i.naturalWidth && i.src && i.loading !== 'lazy') bad(); });
  }

  AR.TABS.unshift({ id: 'wrapped', label: '🎁 Wrapped', fn: render, mount });
  // Bausteine ohne Football-Bezug, genutzt von tools/nba-wrapped.js
  const bits = { sum, avg, sd, max, min, de, plus, rec, pct, cap, mal, plural, add, rankOf, last, ini, card, tiles, row, ranks, fact, facts };
  return { base, season, career, versus, allCards, render, bits };
})();
