// ============================================================
//  Tool (NBA, Fantrax World Cup): Playoff-Planer (seit 24.12.2026)
// ============================================================
//  #/worldcup/wcplan
//
//  Eine Woche, ein Gegner: Wer hat mehr Spiele, welche Kategorien kippen, an
//  welchen Tagen sind Plätze frei, und welche freien Spieler bringen am meisten?
//
//  Rechenweg (je Team und Woche)
//   1. Spiele: NBA-Spielplan (USM_SCHEDULE, US-Tage). Laufende Woche: nur Spiele, die noch
//      nicht begonnen haben, dazu der echte Zwischenstand aus WEEK_STATS.
//   2. Einsatz-Wahrscheinlichkeit: gesund 93 %, bis fünf Wochen voraus sinkend auf 86 %. Verletzt gemeldet: ab dem ESPN-Datum nach der
//      gemessenen Rückkehr-Kurve (RET). ESPN-Daten sind Best Case: Nur 38 % sind am genannten
//      Tag zurück, 67 % binnen einer Woche. Wer diese Saison noch gar nicht gespielt hat: 11 %
//      und 25 % (Grundlage: ESPN-Liste 10.11.–24.12.2026).
//   3. Aufstellung je Tag: 10 Plätze (PG SG G SF PF F C + 3 Flex) nach Projektion besetzt,
//      höchstens 14 Spieler ohne IR.
//   4. Kategorien: Erwartungswert und Streuung aus LIVE_PROJECTIONS. Streuung von Spiel zu Spiel
//      (VAR) aus 7.511 Einzelspielen dieser Saison, dazu Unsicherheit über das Niveau (LEV).
//      Siegchance = Normalverteilung der Differenz.
//  Rückblick W4–W8 (gleiche Annahmen, volle Simulation): 270 Kategorien, 74 % richtig getippt,
//  gesagt 85 % → eingetroffen 86 %, gesagt 65 % → 65 %.
//
//  Limit: 4 Adds je Kalenderwoche (Mo–So, US-Zeit). Steht nicht in der API, ergibt sich aus den
//  Moves aller Teams seit 08.11.2026 (WC_MOVES: 13-mal genau 4, nie mehr). Claims laufen täglich gegen 15 Uhr
//  deutscher Zeit durch (9 Uhr US-Ostküste), der Spieler zählt noch am selben Abend.
//
//  Daten: teams, rosters-live, player-pool, moves, fantasy-schedule, week-stats (Fantrax-Sync, stündlich),
//  usm-schedule (NBA-Spielplan, täglich), sport:live-projections, sport:injuries (stündlich).
//  Modell ohne DOM: MFHFB.wcPlan (Test: node leagues/worldcup/scripts/test-plan.js).
// ============================================================

(function () {
  const C = ['pts', 'reb', 'ast', 'stl', 'blk', 'tpm', 'tov', 'fgm', 'fga', 'ftm', 'fta'];
  // Varianz je Spiel = a·Mittel + b·Mittel²
  const VAR = { pts: [3.904, -0.061], reb: [1.278, 0.0044], ast: [1.176, 0.0074], stl: [1.124, -0.0411], blk: [1.012, 0.0912], tpm: [1.223, -0.0453], tov: [1.028, -0.0159], fgm: [1.549, -0.0649], fga: [1.71, -0.0376], ftm: [1.858, 0.0191], fta: [2.149, -0.0094] };
  // Unsicherheit über das Niveau eines Spielers (Anteil), diese Woche / in vier Wochen
  const LEV0 = { pts: 0.12, reb: 0.03, ast: 0.2, stl: 0.03, blk: 0.18, tpm: 0.2, tov: 0.14, fgm: 0.14, fga: 0.14, ftm: 0.21, fta: 0.21 };
  const LEV4 = { pts: 0.2, reb: 0.14, ast: 0.33, stl: 0.08, blk: 0.31, tpm: 0.26, tov: 0.26, fgm: 0.22, fga: 0.22, ftm: 0.32, fta: 0.32 };
  const CATS = [['fg', 'FG%'], ['ft', 'FT%'], ['tpm', '3PM'], ['pts', 'PTS'], ['reb', 'REB'], ['ast', 'AST'], ['stl', 'STL'], ['blk', 'BLK'], ['tov', 'TO']];
  const SLOTS = ['PG', 'SG', 'G', 'SF', 'PF', 'F', 'C', 'Flx', 'Flx', 'Flx'];
  const LAG = [0, 2, 4, 7, 10, 14, 21, 28];
  const RET = { yes: [0.38, 0.48, 0.58, 0.67, 0.73, 0.81, 0.9, 0.93], no: [0.11, 0.13, 0.18, 0.25, 0.31, 0.34, 0.38, 0.4] };
  const ROSTER = 14, IR = 2, ADDS = 4, DAY = 864e5;
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

  const etFmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' });
  const etDay = ms => etFmt.format(new Date(ms));
  const noon = d => Date.parse(d + 'T12:00:00Z');
  const addDays = (d, n) => new Date(noon(d) + n * DAY).toISOString().slice(0, 10);
  const wd = d => WD[new Date(noon(d)).getUTCDay()];
  const phi = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };
  const interp = (curve, lag) => { if (lag >= 28) return curve[7]; let i = 1; while (LAG[i] < lag) i++; return lag <= 0 ? curve[0] : curve[i - 1] + (curve[i] - curve[i - 1]) * (lag - LAG[i - 1]) / (LAG[i] - LAG[i - 1]); };

  // ---------- Modell ----------
  // o: { data, key(name), canon(team), now (ms) }
  function model(o) {
    const { data, key, canon, now } = o;
    const today = etDay(now);
    const LP = {}; Object.entries(data.LIVE_PROJECTIONS || {}).forEach(([n, v]) => { const k = key(n); if (!LP[k]) LP[k] = v; });
    const INJ = {}; Object.entries((data.NBA_INJURIES || {}).players || {}).forEach(([n, v]) => { INJ[key(n)] = v; });
    const games = {}; // Team → [[US-Tag, Tip-off]]
    ((data.USM_SCHEDULE || {}).games || []).forEach(g => {
      const [t, a, h] = g.split(' ');
      const ms = Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)), d = etDay(ms);
      [a, h].forEach(x => { (games[canon(x)] = games[canon(x)] || []).push([d, ms]); });
    });
    const P = (data.WC_SCHEDULE || {}).periods || [];
    const elig = {}; (data.WC_PLAYER_POOL || []).forEach(p => { elig[p[0]] = p[4]; });

    function player(p, id) {
      const k = key(p.name), v = LP[k];
      return {
        id, name: p.name, k, team: canon(p.team), pos: p.pos, ir: p.status === 'IR', mu: v || null, z: v ? v.z : -99, inj: INJ[k] || null,
        elig: String(p.elig || elig[id] || 'Flx').split(',').map(s => s.trim()), played: !!(v && v.gamesPlayed > 0),
      };
    }
    const rosters = {}, owned = new Set();
    Object.entries(data.ROSTERS_LIVE || {}).forEach(([t, r]) => { rosters[t] = r.map(p => { owned.add(p.fx); return player(p, p.fx); }); });
    // frei = steht in keinem Kader der Division (der Fantrax-Status „T“ gilt für die ganze Conference)
    const free = (data.WC_PLAYER_POOL || []).filter(p => p[2] !== '(N/A)' && !owned.has(p[0])).map(p => player({ name: p[1], team: p[2], pos: p[3], elig: p[4] }, p[0])).filter(p => p.mu);

    // Gesunde spielen heute zu 93 %, je weiter weg der Tag, desto mehr Zeit für neue Verletzungen (nach fünf Wochen 86 %)
    const fit = d => Math.max(0.85, 0.93 - 0.002 * Math.max(0, (noon(d) - noon(today)) / DAY));
    // Wie wahrscheinlich steht er am Tag d auf dem Feld?
    function pPlay(p, d) {
      const i = p.inj;
      if (!p.mu) return 0;
      if (!i) return p.played ? fit(d) : 0;
      if (i[2] === 'OFS' || (i[2] === 'OUT' && !i[3])) return 0;
      if (i[2] === 'OUT' || i[2] === 'SUSP') { const lag = Math.round((noon(d) - noon(i[3])) / DAY); return lag < 0 ? 0 : fit(d) * interp(p.played ? RET.yes : RET.no, lag); }
      return d <= (i[3] || today) ? 0.52 : 0.85; // Day-to-day: 52 % spielen das nächste Spiel
    }
    const longOut = (p, d) => !!p.inj && (p.inj[2] === 'OFS' || p.inj[2] === 'OUT') && pPlay(p, d) < 0.5;
    // Tage einer Periode mit den noch offenen Spielen
    const daysOf = per => { const out = []; for (let d = per.start; d < per.end; d = addDays(d, 1)) out.push(d); return out; };
    const gameOn = (p, d) => (games[p.team] || []).some(g => g[0] === d && g[1] > now);

    // Wer passt in die 14? Reihenfolge nach Wert (r, sonst z). Verletzte belegen einen Platz nur zu dem Anteil,
    // zu dem sie schon zurück sind, bis dahin stehen sie auf IR (höchstens 2). Ergebnis: Spieler → Anteil im Kader
    const back = (p, d) => { const i = p.inj; if (!i || (i[2] !== 'OUT' && i[2] !== 'OFS')) return 1; if (i[2] === 'OFS' || !i[3]) return 0; const lag = Math.round((noon(d) - noon(i[3])) / DAY); return lag < 0 ? 0 : interp(p.played ? RET.yes : RET.no, lag); };
    function seats(list, d) {
      const act = list.filter(x => (!x.from || d >= x.from) && (!x.to || d <= x.to)), cap = list.cap || ROSTER, val = x => (x.r != null ? x.r : x.p.z);
      let used = 0, ir = IR; const out = new Map();
      act.map(x => ({ x, b: back(x.p, d) })).sort((m, n) => val(n.x) - val(m.x)).forEach(({ x, b }) => {
        const occ = 1 - Math.min(ir, 1 - b); ir -= 1 - occ; // was nicht auf IR passt, kostet einen Platz
        const k = Math.max(0, Math.min(1, cap - used)); out.set(x, occ > 0 ? Math.min(1, k / Math.min(1, occ) || 0) : 1); used += Math.min(occ, k);
      });
      return out;
    }
    // Aufstellung eines Tages: [[Spieler, Gewicht]] und Zahl der freien Plätze
    function lineup(list, d) {
      const c = []; seats(list, d).forEach((k, x) => { const w = k * (gameOn(x.p, d) ? pPlay(x.p, d) : 0); if (w > 0.02) c.push({ x, w }); });
      c.sort((m, n) => n.x.p.z - m.x.p.z);
      const own = SLOTS.map(() => -1);
      const fits = (i, s) => SLOTS[s] === 'Flx' || c[i].x.p.elig.includes(SLOTS[s]);
      const tryp = (i, seen) => { for (let s = 0; s < 10; s++) if (!seen[s] && fits(i, s)) { seen[s] = 1; if (own[s] < 0 || tryp(own[s], seen)) { own[s] = i; return true; } } return false; };
      let absent = 1; const out = [];
      c.forEach((y, i) => { if (tryp(i, [])) { out.push([y.x, y.w]); absent *= y.w; } else out.push([y.x, y.w * (1 - absent) * 0.7]); });
      return { use: out, games: c.filter(y => y.w >= 0.3).length, open: own.filter(s => s < 0).length };
    }

    // Wochensumme eines Teams: Mittel, Varianz, Kovarianz der Wurfzahlen, Einsätze
    function totals(list, per, baseStats) {
      const M = {}, V = {}; C.forEach(c => { M[c] = 0; V[c] = 0; });
      let cf = 0, ct = 0, gp = 0; const n = new Map(), days = [], miss = new Map();
      daysOf(per).forEach(d => { const L = lineup(list, d); days.push({ d, games: L.games, open: L.open, past: d < today }); L.use.forEach(([x, w0]) => { const w = w0 * (list.eff || 1); n.set(x, (n.get(x) || 0) + w); miss.set(x, (miss.get(x) || 0) + w * (1 - w)); gp += w; }); });
      const lead = Math.min(1, Math.max(0, (noon(per.start) - now) / (28 * DAY)));
      const lev = c => Math.sqrt(LEV0[c] ** 2 + (LEV4[c] ** 2 - LEV0[c] ** 2) * lead);
      n.forEach((k, x) => {
        const m = x.p.mu, sd = {}, lv = {}, q = Math.sqrt(1.6 * miss.get(x)); // Ausfälle kommen in Serien → 1,6-fach
        C.forEach(c => { const a = +m[c] || 0; sd[c] = Math.sqrt(k * Math.max(0.02 * a, VAR[c][0] * a + VAR[c][1] * a * a)); lv[c] = k * a * lev(c); M[c] += k * a; V[c] += sd[c] ** 2 + lv[c] ** 2 + (q * a) ** 2; });
        cf += 0.76 * sd.fgm * sd.fga + 0.97 * lv.fgm * lv.fga + q * q * m.fgm * m.fga;
        ct += 0.93 * sd.ftm * sd.fta + 0.985 * lv.ftm * lv.fta + q * q * m.ftm * m.fta;
      });
      if (baseStats) { C.forEach(c => { M[c] += baseStats[c] || 0; }); gp += baseStats.gp || 0; }
      const ratio = (a, b, cov) => { if (!M[b]) return [0, 1]; const r = M[a] / M[b]; return [r, Math.max(1e-7, (V[a] - 2 * r * cov + r * r * V[b]) / (M[b] * M[b]))]; };
      const fg = ratio('fgm', 'fga', cf), ft = ratio('ftm', 'fta', ct);
      return { m: { ...M, fg: fg[0], ft: ft[0] }, v: { ...V, fg: fg[1], ft: ft[1] }, gp, n, days };
    }
    function versus(A, B) {
      const cats = {}; let sum = 0;
      CATS.forEach(([c]) => { const s = Math.sqrt(A.v[c] + B.v[c]) || 1e-9, z = (A.m[c] - B.m[c]) / s * (c === 'tov' ? -1 : 1); cats[c] = phi(z); sum += cats[c]; });
      return { cats, sum, win: winProb(Object.values(cats)) };
    }
    // Chance, mehr Kategorien zu holen (Gleichstand halb). Kategorien hängen zusammen (mehr Spiele = mehr von allem), deshalb etwas näher an 50 % (Abgleich mit der vollen Simulation)
    function winProb(ps) {
      let D = [1]; ps.forEach(p => { const E = new Array(D.length + 1).fill(0); D.forEach((x, i) => { E[i] += x * (1 - p); E[i + 1] += x * p; }); D = E; });
      const w = D.reduce((s, x, i) => s + (i > ps.length / 2 ? x : 0), 0);
      return w <= 0 ? 0 : w >= 1 ? 1 : 1 / (1 + ((1 - w) / w) ** 0.87);
    }
    // Wer seine Aufstellung nicht pflegt, holt nur einen Teil der Einsätze (Vergleich mit dem Median der letzten drei fertigen Wochen)
    const eff = {}, WP = (data.WEEK_STATS || {}).periods || {}, done = P.filter(p => p.end <= today && WP[p.n]).slice(-3);
    Object.keys(rosters).forEach(t => {
      const q = done.map(p => { const all = Object.values(WP[p.n]).map(x => x.gp || 0).sort((a, b) => a - b); return ((WP[p.n][t] || {}).gp || 0) / (all[all.length >> 1] || 1); });
      const r = q.length ? q.reduce((a, b) => a + b, 0) / q.length : 1; eff[t] = r < 0.75 ? r : 1;
    });
    // Verbrauchte Adds eines Teams in einer Woche (Mo–So, US-Tage)
    const usedAdds = (t, per) => (data.WC_MOVES || []).reduce((n, m) => { const d = etDay(Date.parse(m[0])); return n + (m[1] === t && d >= per.start && d < per.end ? m[2].length : 0); }, 0);
    const wrap = (r, t) => { const l = r.map(p => ({ p })); l.eff = t ? eff[t] || 1 : 1; return l; };
    const live = (per, t) => (today >= per.start && today < per.end ? ((data.WEEK_STATS || {}).periods || {})[per.n] || {} : {})[t] || null;
    // mehrere mögliche Gegner: Kategorie-Chancen mitteln
    function against(A, Bs) {
      const rs = Bs.map(B => versus(A, B)), cats = {};
      CATS.forEach(([c]) => { cats[c] = rs.reduce((s, r) => s + r.cats[c], 0) / rs.length; });
      return { cats, sum: rs.reduce((s, r) => s + r.sum, 0) / rs.length, win: rs.reduce((s, r) => s + r.win, 0) / rs.length };
    }

    // Beste Folge mit k Adds auf einem Kaderplatz. val(p, d) = Kategorien, die ein Einsatz an diesem Tag bringt
    function chain(cand, days, k, val) {
      let st = new Map([['|0', { v: 0, s: [], h: null, u: 0 }]]);
      days.forEach(d => {
        const nx = new Map(), best = [], put = (h, u, v, s) => { const id = (h ? h.id : '') + '|' + u, c = nx.get(id); if (!c || v > c.v) nx.set(id, { v, s, h, u }); };
        st.forEach(x => { if (!best[x.u] || x.v > best[x.u].v) best[x.u] = x; });
        st.forEach(x => put(x.h, x.u, x.v + (x.h ? val(x.h, d) : 0), x.s));
        best.forEach(x => { if (x && x.u < k) cand.forEach(p => { const v = val(p, d); if (v > 0 && !x.s.some(q => q.p === p)) put(p, x.u + 1, x.v + v, x.s.concat([{ p, d }])); }); });
        st = nx;
      });
      let b = null; st.forEach(x => { if (!b || x.v > b.v + 1e-9) b = x; });
      return b ? b.s : [];
    }

    return { P, today, rosters, free, player, pPlay, longOut, daysOf, gameOn, seats, lineup, totals, versus, against, wrap, live, usedAdds, chain, games, now };
  }

  // ---------- Auswertung für eine Woche ----------
  function plan(M, o) {
    const { me, per, opps, adds } = o;
    const Bs = opps.map(t => M.totals(M.wrap(M.rosters[t] || [], t), per, M.live(per, t)));
    const base = M.live(per, me), all = M.wrap(M.rosters[me] || []);
    const T = (list, cap) => { const l = list.slice(); l.cap = cap; return M.totals(l, per, base); };
    // ab wann kann ein Claim noch spielen? Heute vor 9 Uhr US-Ostküste → heute, sonst morgen
    const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', hour: '2-digit', hour12: false }).format(new Date(M.now)));
    const first = h < 9 ? M.today : addDays(M.today, 1);
    const days = M.daysOf(per).filter(d => d >= first), d0 = days[0] || per.start;
    // Wert der eigenen Spieler (alle zusammen, ohne Kadergrenze): Was fehlt ohne ihn? Das ist auch die Reihenfolge beim Droppen
    const U = T(all, 99), RU = M.against(U, Bs);
    const own = all.map(x => ({ p: x.p, use: U.n.get(x) || 0, loss: RU.sum - M.against(T(all.filter(y => y !== x), 99), Bs).sum }));
    if (o.ownOnly) return { own };
    all.forEach((x, i) => { x.r = o.value && o.value.has(x.p.id) ? o.value.get(x.p.id).loss : own[i].loss; });
    const A = T(all), R = M.against(A, Bs), add = (p, from, to) => ({ p, from, to, r: 1e3 });
    // Wer fällt raus, wenn die 14 voll sind (ohne und mit einem Neuen)?
    const outAt = list => { const S = M.seats(list, d0); return all.filter(x => S.get(x) < 0.5 && !M.longOut(x.p, d0)).sort((a, b) => b.r - a.r).map(x => x.p); };
    const cut = outAt(all), last = all.filter(x => !cut.includes(x.p) && !M.longOut(x.p, d0)).sort((a, b) => a.r - b.r)[0];
    const slot = outAt(all.concat([add({ ...(M.free[0] || {}), inj: null }, d0)])).filter(p => !cut.includes(p))[0] || (last && last.p) || null;
    // freie Spieler: Was bringt er ab dem nächsten Claim, wenn dafür der Entbehrlichste geht?
    const cand = M.free.filter(p => days.some(d => M.gameOn(p, d) && M.pPlay(p, d) > 0)).sort((a, b) => b.z - a.z).slice(0, 170).map(p => {
      const x = add(p, d0), t = T(all.concat([x])), r = M.against(t, Bs);
      return { p, use: t.n.get(x) || 0, gain: r.sum - R.sum, dcat: CATS.map(([c]) => [c, r.cats[c] - R.cats[c]]) };
    }).filter(x => x.use > 0.2).sort((a, b) => b.gain - a.gain);
    // Folge auf diesem einen Platz
    let seq = [], seqT = null;
    if (days.length && adds > 0) {
      const R0 = M.against(T(all, ROSTER - 1), Bs), one = new Map(), open = {};
      cand.slice(0, 90).forEach(c => { if (c.use > 0) one.set(c.p, Math.max(0, (c.gain + R.sum - R0.sum) / c.use)); });
      const rest = all.slice(); rest.cap = ROSTER - 1; days.forEach(d => { open[d] = M.lineup(rest, d).open >= 1 ? 1 : 0.35; });
      seq = M.chain([...one.keys()], days, adds, (p, d) => { const w = M.gameOn(p, d) ? M.pPlay(p, d) : 0; return w < 0.5 ? 0 : one.get(p) * w * open[d]; });
      if (seq.length) { const t = T(all.concat(seq.map((s, i) => add(s.p, s.d, seq[i + 1] ? addDays(seq[i + 1].d, -1) : null)))), r = M.against(t, Bs); seqT = { gp: t.gp - A.gp, sum: r.sum - R.sum, win: r.win }; }
    }
    return { A, Bs, R, own, cand, cut, slot, seq, seqT, days, first };
  }

  // Wert jedes eigenen Spielers über alle noch offenen Playoff-Wochen. Danach richtet sich, wer geht:
  // Eine einzelne Woche taugt dafür nicht (Woche 10: Portland spielt nur zweimal, Clingan bleibt trotzdem).
  function playoffValue(M, me, opps, weeks) {
    const V = new Map();
    weeks.forEach(per => plan(M, { me, per, opps, adds: 0, ownOnly: true }).own.forEach(x => { const o = V.get(x.p.id) || { loss: 0, use: {} }; o.loss += x.loss; o.use[per.n] = x.use; V.set(x.p.id, o); }));
    return V;
  }

  const api = { model, plan, playoffValue, CATS, ADDS, etDay, addDays, wd };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  window.MFHFB = window.MFHFB || {}; MFHFB.wcPlan = api;

  // ---------- Seite ----------
  const N = () => MFHFB.nba;
  const fmtD = d => d.slice(8, 10) + '.' + d.slice(5, 7) + '.';
  const de = (x, n = 1) => Number(x).toFixed(n).replace('.', ',');
  const sgn = (x, n = 1) => (x >= 0 ? '+' : '−') + de(Math.abs(x), n);
  const pct = x => Math.round(100 * x) + ' %';
  const cls = p => (p >= 0.6 ? 'good' : p <= 0.4 ? 'bad' : 'even');
  const DEF = { n: null, opp: null, adds: null };
  const state = ctx => ({ ...DEF, ...ctx.store.getJSON('wcplan', {}) });
  let cache = { data: null, slot: 0, M: null, own: new Map(), fa: new Map() };

  function getModel(ctx) {
    const nba = N(), slot = Math.floor(Date.now() / 6e5); // alle 10 Minuten neu (begonnene Spiele fallen raus)
    if (cache.data !== ctx.data || cache.slot !== slot) cache = { data: ctx.data, slot, M: model({ data: ctx.data, key: nba.key, canon: nba.canonTeam, now: Date.now() }), own: new Map(), fa: new Map() };
    return cache.M;
  }
  const roundName = (ctx, n) => { const lr = (ctx.data.WC_SCHEDULE || {}).lastRegular || 11; return n > lr ? ['Runde 1', 'Halbfinale', 'Finale'][n - lr - 1] || 'Playoffs' : null; };

  function render(ctx) {
    const { data, ui, league } = ctx, e = ui.esc, nba = N(); nba.init(data);
    if (!data.USM_SCHEDULE || !data.LIVE_PROJECTIONS || !data.ROSTERS_LIVE || !(data.WC_SCHEDULE || {}).periods) return ui.empty('Noch keine Daten', 'Kader, Spielplan oder Projektionen fehlen gerade.', '🎯');
    const M = getModel(ctx), st = state(ctx), me = league.myTeam, byId = {}; (data.TEAMS || []).forEach(t => { byId[t.id] = t; });
    const P = M.P.filter(p => p.end > M.today);
    if (!P.length) return ui.empty('Saison vorbei', 'Alle Wochen der Division sind gespielt.', '🏁');
    const per = P.find(p => p.n === st.n) || P[0];
    const top = ((data.TEAM_RECORDS_LIVE || {}).standings || []).filter(s => s.rank <= ((data.WC_SCHEDULE || {}).playoffTeams || 8) && s.id !== me).map(s => s.id);
    const mu = per.matchups.find(m => m.includes(me)), fixed = mu ? (mu[0] === me ? mu[1] : mu[0]) : null;
    const pick = st.opp && byId[st.opp] && st.opp !== me ? st.opp : null, opps = pick ? [pick] : fixed ? [fixed] : top;
    const used = M.usedAdds(me, per), free = Math.max(0, ADDS - used), adds = st.adds == null ? free : st.adds;
    const lr = (data.WC_SCHEDULE || {}).lastRegular || 11, poW = P.filter(p => p.n > lr);
    if (!cache.own.size && poW.length) {
      cache.own = playoffValue(M, me, top, poW); cache.fa = new Map();
      poW.forEach(p => plan(M, { me, per: p, opps: top, adds: 0, value: cache.own }).cand.forEach(x => cache.fa.set(x.p.id, (cache.fa.get(x.p.id) || 0) + x.gain)));
    }
    const keep = [...cache.fa || []].sort((a, b) => b[1] - a[1]).slice(0, 5).filter(x => x[1] > 0.02).map(x => M.free.find(p => p.id === x[0]));
    const R = plan(M, { me, per, opps, adds, value: cache.own });
    const oppName = opps.length === 1 ? byId[opps[0]].name : `Ø der ${opps.length} anderen Top-8-Teams`;
    const now = M.today >= per.start && M.today < per.end, rn = roundName(ctx, per.n);
    const avgB = f => R.Bs.reduce((s, b) => s + f(b), 0) / R.Bs.length;
    const stat = (v, l, sub, tip) => `<div class="stat" title="${e(tip)}"><div class="stat-label">${l}</div><div class="stat-value display">${v}</div><div class="stat-sub muted small">${sub}</div></div>`;
    const val = (c, x) => (c === 'fg' || c === 'ft' ? de(100 * x, 1) + ' %' : de(x, 0));

    const injTag = p => { const i = p.inj; if (!i) return ''; const out = i[2] === 'OUT' || i[2] === 'OFS'; return ` <span class="nba-inj ${out ? 'out' : 'dtd'}" title="${e(`${i[1]} · ${i[4] || ''}${i[3] ? ' · ESPN rechnet mit ' + fmtD(i[3]) : ''}`)}">${i[2] === 'OFS' ? 'SAISONAUS' : out ? 'OUT' : 'DTD'}</span>`; };
    const dayChips = p => M.daysOf(per).filter(d => M.gameOn(p, d)).map(d => { const D = R.A.days.find(x => x.d === d); return `<span class="wcp-d${D && D.open < 1 ? ' full' : ''}" title="${fmtD(d)}${D && D.open < 1 ? ' · deine Aufstellung ist da schon voll' : ''}">${wd(d)}</span>`; }).join('');
    const catTags = list => list.slice().sort((a, b) => b[1] - a[1]).filter(x => x[1] >= 0.012).slice(0, 3).map(([c]) => (CATS.find(k => k[0] === c) || [])[1]).join(', ');

    const chips = P.map(p => `<button type="button" class="wcp-week${p.n === per.n ? ' active' : ''}" data-n="${p.n}">${p.n > lr ? '🏆 ' + roundName(ctx, p.n) : 'Woche ' + p.n}<small>${fmtD(p.start)}–${fmtD(addDays(p.end, -1))}</small></button>`).join('');
    const seqHtml = R.seq.length ? `<ol class="wcp-seq">${R.seq.map((s, i) => `<li><b>${wd(s.d)} ${fmtD(s.d)}</b> <span class="strong">${e(s.p.name)}</span> <span class="muted">${e(s.p.team)}</span>${injTag(s.p)} <span class="muted small">für ${e(i ? R.seq[i - 1].p.name : (R.slot || {}).name || '')} · spielt ${M.daysOf(per).filter(d => d >= s.d && (!R.seq[i + 1] || d < R.seq[i + 1].d) && M.gameOn(s.p, d)).map(wd).join(', ')}</span></li>`).join('')}</ol>
        <p class="small wcp-sum">Bringt <b>${sgn(R.seqT.gp)} Einsätze</b> und <b>${sgn(R.seqT.sum, 2)} Kategorien</b>, Siegchance ${pct(R.R.win)} → <b>${pct(R.seqT.win)}</b>. Claim jeweils bis 15 Uhr am genannten Tag.</p>` : `<p class="muted small" style="padding:10px 14px">${R.days.length ? (adds ? 'Kein Add bringt hier etwas.' : 'Für diese Woche sind alle Adds verbraucht.') : 'In dieser Woche spielt kein neuer Claim mehr mit.'}</p>`;

    const ownRows = R.own.map(x => ({ ...x, po: cache.own.get(x.p.id) || { loss: 0, use: {} } })).sort((a, b) => a.po.loss - b.po.loss || a.loss - b.loss);
    return `<div class="page-head"><h1 class="page-title display">🎯 Playoff-Planer</h1>
        <div class="page-sub">Mehr Einsätze, mehr Kategorien: Wer spielt wann, wo ist Platz, wen holen? · Kader und Projektionen stündlich neu</div></div>
      <div class="wcp-weeks">${chips}</div>
      <div class="controls">
        <select class="tr-select" data-opp aria-label="Gegner"><option value="">${fixed ? 'Gegner laut Spielplan: ' + e(byId[fixed].name) : 'Ø der anderen Top-8-Teams'}</option>${(data.TEAMS || []).filter(t => t.id !== me).map(t => `<option value="${t.id}"${pick === t.id ? ' selected' : ''}>gegen ${e(t.name)}</option>`).join('')}</select>
        <select class="tr-select" data-adds aria-label="Freie Adds"><option value="">${free ? `${free} Add${free > 1 ? 's' : ''} frei` : 'keine Adds mehr'}${used ? ` (${used} genutzt)` : ''}</option>${[4, 3, 2, 1].map(n => `<option value="${n}"${st.adds === n ? ' selected' : ''}>rechne mit ${n} Add${n > 1 ? 's' : ''}</option>`).join('')}</select>
      </div>
      <div class="stat-row wcp-stats">
        ${stat(pct(R.R.win), 'Siegchance', e(rn || 'Woche ' + per.n) + ' gegen ' + e(oppName), 'Chance, mehr Kategorien zu gewinnen als der Gegner. Bei Gleichstand kommt in den Playoffs der bessere Seed weiter (hier halb gezählt).')}
        ${stat(de(R.R.sum), 'Kategorien', 'von 9 erwartet', 'Summe der neun Kategorie-Chancen')}
        ${stat(de(R.A.gp, 0) + ' : ' + de(avgB(b => b.gp), 0), 'Einsätze', 'du : Gegner', 'Erwartete Einsätze in der Woche, mit Ausfall-Risiko und vollen Tagen' + (now ? ', inklusive der schon gespielten' : ''))}
      </div>
      <div class="wcp-cats">${CATS.map(([c, l]) => `<div class="wcp-cat ${cls(R.R.cats[c])}" title="Du ${val(c, R.A.m[c])} · Gegner ${val(c, avgB(b => b.m[c]))}"><b>${l}</b><span>${pct(R.R.cats[c])}</span><small>${val(c, R.A.m[c])} : ${val(c, avgB(b => b.m[c]))}</small></div>`).join('')}</div>
      <h2 class="group-title">📆 Deine Spieler mit Spiel <span>10 Plätze pro Tag</span></h2>
      <div class="wcp-days">${R.A.days.map(x => `<div class="wcp-day${x.past ? ' past' : x.open >= 3 ? ' open' : x.open < 1 ? ' full' : ''}"><small>${wd(x.d)} ${fmtD(x.d)}</small><b>${x.past ? '✓' : x.games}</b><small>${x.past ? 'gespielt' : x.open ? x.open + ' frei' : 'voll'}</small></div>`).join('')}</div>
      <h2 class="group-title">🔁 Beste Folge mit ${adds} Add${adds === 1 ? '' : 's'} <span>${R.slot ? 'auf dem Platz von ' + e(R.slot.name) : ''}</span></h2>
      <div class="card">${seqHtml}${R.cut.length ? `<p class="muted small" style="padding:0 14px 10px">Sind deine IR-Spieler zurück, hast du ${R.cut.length + 14} Spieler für 14 Plätze. Gerechnet ohne ${R.cut.map(p => e(p.name)).join(' und ')}.</p>` : ''}</div>
      ${keep.length ? `<p class="small wcp-keep">📌 <b>Zum Behalten</b> (bringen über alle Playoff-Wochen am meisten): ${keep.map(p => `<b>${e(p.name)}</b> <span class="muted">${e(p.team)} ${sgn(cache.fa.get(p.id), 2)}</span>${injTag(p)}`).join(' · ')}</p>` : ''}
      <h2 class="group-title">🆓 Beste freie Spieler für diese Woche</h2>
      <div class="table-wrap"><table class="table compact"><thead><tr><th class="num">#</th><th>Spieler</th><th>Tage</th><th class="num" title="Kategorien mehr in dieser Woche, wenn er ab dem nächsten Claim den Platz des Entbehrlichsten bekommt">+Kat.</th><th class="num" title="Kategorien mehr in allen Playoff-Wochen zusammen, wenn du ihn behältst und dafür den Entbehrlichsten droppst">Playoffs</th><th class="num" title="Einsätze, die wirklich zählen: Ausfall-Risiko und volle Tage abgezogen">Eins.</th><th title="Wo er am meisten hilft">hilft bei</th></tr></thead>
        <tbody>${R.cand.slice(0, 25).map((x, i) => `<tr><td class="num rank">${i + 1}</td><td><span class="strong">${e(x.p.name)}</span> <span class="muted small">${e(x.p.team)} · ${e(x.p.elig.filter(s => !['G', 'F', 'Flx'].includes(s)).join('/'))}</span>${injTag(x.p)}</td><td style="white-space:nowrap">${dayChips(x.p)}</td><td class="num strong ${x.gain >= 0 ? 'up' : 'down'}">${sgn(x.gain, 2)}</td><td class="num">${cache.fa.has(x.p.id) ? sgn(cache.fa.get(x.p.id), 2) : '–'}</td><td class="num">${de(x.use)}</td><td class="muted small">${catTags(x.dcat)}</td></tr>`).join('') || `<tr><td colspan="7" class="muted">In dieser Woche spielt kein neuer Claim mehr mit.</td></tr>`}</tbody></table></div>
      <h2 class="group-title">🧍 Dein Kader <span>oben = am ehesten entbehrlich</span></h2>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>Spieler</th><th class="num" title="Kategorien, die dir in allen Playoff-Wochen zusammen ohne ihn fehlen (gegen den Schnitt der Top 8)">Wert Playoffs</th><th class="num" title="Kategorien, die dir in der gewählten Woche ohne ihn fehlen">${rn ? e(rn) : 'Woche ' + per.n}</th>${poW.map(p => `<th class="num" title="NBA-Spiele seines Teams: ${e(roundName(ctx, p.n))}">${['R1', 'HF', 'Fin.'][p.n - lr - 1] || p.n}</th>`).join('')}</tr></thead>
        <tbody>${ownRows.map(x => `<tr><td><span class="strong">${e(x.p.name)}</span> <span class="muted small">${e(x.p.team)}</span>${injTag(x.p)}</td><td class="num strong">${de(x.po.loss, 2)}</td><td class="num">${de(x.loss, 2)}</td>${poW.map(p => { const g = (M.games[x.p.team] || []).filter(q => q[0] >= p.start && q[0] < p.end).length; return `<td class="num${g >= 4 ? ' up' : g <= 2 ? ' down' : ''}">${g}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="muted small explain">So wird gerechnet: Spielplan × Projektion × Chance, dass er spielt. An jedem Tag stellt der Planer die besten zehn auf. ESPN-Rückkehrdaten gelten als Best Case, denn nur 38 % der Verletzten waren diese Saison am genannten Tag zurück, 67 % binnen einer Woche. Im Rückblick auf Woche 4 bis 8 lag das Modell bei 74 % der Kategorien richtig, und wo es 85 % sagte, traf es in 86 % zu. Das Limit von 4 Adds pro Woche (Mo–So) stammt aus den bisherigen Moves aller Teams, nicht aus den Liga-Einstellungen. Claims laufen täglich gegen 15 Uhr durch.</p>`;
  }

  function mount(root, ctx) {
    const save = patch => { ctx.store.setJSON('wcplan', { ...state(ctx), ...patch }); ctx.refresh(); };
    root.querySelectorAll('.wcp-week').forEach(b => b.addEventListener('click', () => save({ n: Number(b.dataset.n), opp: null, adds: null })));
    const o = root.querySelector('[data-opp]'); if (o) o.addEventListener('change', () => save({ opp: o.value ? Number(o.value) : null }));
    const a = root.querySelector('[data-adds]'); if (a) a.addEventListener('change', () => save({ adds: a.value ? Number(a.value) : null }));
  }

  MFHFB.pages.register({
    id: 'wcplan', section: 'matchups', label: 'Playoff-Planer', icon: '🎯', applies: { sport: ['nba'] }, when: l => l.key === 'worldcup',
    data: ['teams', 'rosters-live', 'player-pool', 'fantasy-schedule', '?week-stats', '?moves', '?usm-schedule', '?sport:aliases', '?sport:live-projections', '?sport:injuries'],
    render, mount,
  });
})();
